// On every YouTube page (manifest content_scripts): the quick download button
// on video thumbnails and on the video being watched, and a download's
// progress in the tab's title.
//
// Robustness rule: videos are found by their links (an <a> to /watch or
// /shorts around a picture) and buttons float in a layer of their own above
// the page, so nothing depends on YouTube's markup and nothing of it is
// changed. The one exception is the button in the player's control bar or
// under the video, which has to be put among YouTube's own: when that place
// isn't found, it floats on the video's corner instead.
//
// This script only knows what sw/pages.js tells it: labels and progress, never
// MeTube's address nor a credential.

(() => {
  const KEY = '__metubeQuickPage';
  window[KEY]?.stop();
  // Left by a copy of the extension that was since updated or reloaded.
  for (const old of document.querySelectorAll('metube-quick, metube-quick-layer')) old.remove();

  const { create, corner, formatPercent, t, useMessages } = globalThis.MeTubeQuickButton;
  const { videoIdOf, watchedId, isThumbnail, phaseOf, titleProgress, withoutMark } = globalThis.MeTubePageModel;

  const LINKS = 'a[href*="/watch?v="], a[href*="/shorts/"]';
  // The only two places of YouTube's own markup this script knows.
  const PLAYER_SPOTS = { bar: '.ytp-right-controls', under: '#top-level-buttons-computed' };
  const SPOT_PATIENCE = 4000;
  const FOLLOW_MS = 1500;
  const IDLE_MS = 60000;
  const DONE_SHOWN_MS = 6000;
  // MeTube answers once a video is queued; past this, a started one that
  // never showed up isn't waited for anymore.
  const LOST_MS = 45000;
  const noHover = matchMedia('(hover: none)').matches;

  let config = null;
  let layer = null;
  let hovered = null;
  let player = null;
  let playerWaitsSince = 0;
  let done = 0;
  let asking = false;
  let lastAsked = 0;
  let stopped = false;

  /** @type {Map<HTMLAnchorElement, {id: string, button: object|null}>} */
  const thumbs = new Map();
  // By video ID: MeTube's state, what just happened here, and what was started
  // from this tab (when).
  const videos = new Map();
  const local = new Map();
  const started = new Map();
  const asked = new Set();

  // -------------------------------------------------------------------------
  // Talking to the service worker

  // An updated or removed extension leaves this script behind, unable to talk.
  const alive = () => Boolean(chrome.runtime?.id);

  async function ask(type, payload = {}) {
    if (!alive()) {
      stop();
      return null;
    }
    try {
      return await chrome.runtime.sendMessage({ type, ...payload });
    } catch (err) {
      if (!alive()) stop();
      return { ok: false, error: err.message };
    }
  }

  function setLocal(id, value, ms) {
    local.set(id, value);
    if (ms) {
      setTimeout(() => {
        if (local.get(id) !== value) return;
        local.delete(id);
        paint();
      }, ms);
    }
    paint();
  }

  async function pick(id, kind) {
    setLocal(id, { phase: 'sending' });
    const res = await ask('page:send', { videoId: id, kind });
    if (!res) return;
    if (!res.ok) return setLocal(id, { phase: 'error', error: res.error }, 9000);
    // Subtitles alone leave nothing to follow or to play.
    if (kind === 'subtitles') return setLocal(id, { phase: 'sent' }, 4000);
    local.delete(id);
    videos.set(id, { state: 'active', percent: null });
    started.set(id, Date.now());
    paint();
    refresh(true);
  }

  async function play(id) {
    const res = await ask('page:play', { videoId: id });
    if (res && !res.ok) setLocal(id, { phase: 'error', error: res.error }, 9000);
  }

  const running = (id) => ['active', 'pending'].includes(videos.get(id)?.state);

  function idsInView() {
    const ids = new Set([...thumbs.values()].map((thumb) => thumb.id));
    const watched = watchedId(location.href);
    if (watched) ids.add(watched);
    for (const id of started.keys()) ids.add(id);
    return [...ids];
  }

  async function refresh(fresh = false) {
    if (asking || !config) return;
    const ids = idsInView();
    if (!ids.length) return;
    asking = true;
    const res = await ask('page:status', { ids, fresh });
    asking = false;
    lastAsked = Date.now();
    for (const id of ids) asked.add(id);
    if (!res?.ok) return;
    for (const id of ids) {
      const next = res.videos[id];
      const at = started.get(id);
      if (at && next?.state === 'finished') {
        started.delete(id);
        done = Date.now();
      } else if (at && next?.state === 'error') {
        started.delete(id);
        setLocal(id, { phase: 'error', error: next.error || t('overlayDownloadFailed') }, 9000);
      } else if (at && !next) {
        if (Date.now() - at < LOST_MS) continue;
        started.delete(id);
      }
      if (next) videos.set(id, next);
      else videos.delete(id);
    }
    paint();
  }

  // -------------------------------------------------------------------------
  // Thumbnails

  /** The page's thumbnails in or near the window. */
  function scan() {
    const watched = watchedId(location.href);
    const seen = new Set();
    if (config?.thumbs.enabled) {
      for (const link of document.querySelectorAll(LINKS)) {
        const id = videoIdOf(link.href);
        // Links back to the video being watched are its chapters.
        if (!id || id === watched || !link.querySelector('img')) continue;
        const box = link.getBoundingClientRect();
        if (!isThumbnail(box) || box.bottom < -300 || box.top > window.innerHeight + 300) continue;
        seen.add(link);
        const known = thumbs.get(link);
        if (known) known.id = id;
        else thumbs.set(link, { id, button: null });
      }
    }
    for (const [link, thumb] of thumbs) {
      if (seen.has(link)) continue;
      thumb.button?.remove();
      thumbs.delete(link);
      if (hovered === link) hovered = null;
    }
    placePlayer(watched);
    paint();
    if (idsInView().some((id) => !asked.has(id))) refresh();
  }

  function view(id, compact = false) {
    return { ...phaseOf(videos.get(id), local.get(id)), short: config.short, choices: config.choices, compact };
  }

  function buttonFor(id, className) {
    const holder = { id };
    const button = create({
      className,
      onPick: (kind) => pick(holder.id, kind),
      onPlay: () => play(holder.id),
    });
    return Object.assign(button, { holder });
  }

  function paint() {
    if (!config || stopped) return;
    const always = config.thumbs.when === 'always' || noHover;
    for (const [link, thumb] of thumbs) {
      const { id } = thumb;
      const idle = !local.has(id) && !['active', 'pending', 'finished'].includes(videos.get(id)?.state);
      const shown = always || !idle || link === hovered || thumb.button?.menuOpen;
      if (!shown) {
        if (thumb.button) thumb.button.host.hidden = true;
        continue;
      }
      if (!thumb.button) {
        thumb.button = buttonFor(id, '');
        thumb.button.host.style.cssText = 'position:absolute;display:block;pointer-events:auto';
        layer.append(thumb.button.host);
      }
      thumb.button.holder.id = id;
      place(link, thumb);
    }
    if (player) {
      player.holder.id = watchedId(location.href) ?? player.holder.id;
      player.update(view(player.holder.id));
    }
    paintTitle();
  }

  /**
   * The rounded picture inside a thumbnail's link, whose corner the button
   * fills: the first box around the image that has a rounding of its own.
   */
  function pictureOf(link) {
    for (let el = link.querySelector('img'); el; el = el === link ? null : el.parentElement) {
      const box = el.getBoundingClientRect();
      const radius = getComputedStyle(el).borderTopLeftRadius;
      if (radius.endsWith('px') && Number.parseFloat(radius) > 0 && isThumbnail(box)) return { box, radius };
    }
    const box = link.getBoundingClientRect();
    return { box, radius: box.width < 200 ? '8px' : '12px' };
  }

  function place(link, { id, button }) {
    const { box, radius } = pictureOf(link);
    const { host } = button;
    const small = box.width < 200;
    host.hidden = false;
    host.style.setProperty('--picture', radius);
    button.setClass(`${small ? 'small ' : ''}at-${config.thumbs.corner}`);
    button.update(view(id, small));
    const [left, top] = corner(box, host.getBoundingClientRect(), config.thumbs.corner);
    host.style.left = `${left + window.scrollX}px`;
    host.style.top = `${top + window.scrollY}px`;
    // Cut off by a scrolling list, or covered by a menu: the thumbnail isn't
    // where the button would be.
    const [x, y] = [left + 6, top + 6];
    if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight || button.menuOpen) return;
    host.hidden = !document.elementsFromPoint(x, y).includes(link);
  }

  // YouTube covers a hovered thumbnail with its own preview: look through the
  // pile of elements under the pointer rather than at the top one.
  let pointer = null;
  function onPointerMove(event) {
    if (event.pointerType === 'touch') return;
    const waiting = pointer;
    pointer = { x: event.clientX, y: event.clientY, own: event.composedPath().includes(layer) };
    if (!waiting) requestAnimationFrame(findHovered);
  }
  function findHovered() {
    const at = pointer;
    pointer = null;
    if (!at || at.own || !config?.thumbs.enabled) return;
    const next = document.elementsFromPoint(at.x, at.y).find((element) => thumbs.has(element)) ?? null;
    if (next === hovered) return;
    hovered = next;
    paint();
  }
  function onPointerLeave() {
    if (!hovered) return;
    hovered = null;
    paint();
  }

  // -------------------------------------------------------------------------
  // The video being watched

  function placePlayer(watched) {
    const where = config?.playerButton ?? 'none';
    if (where === 'none' || !watched) {
      player?.remove();
      player = null;
      playerWaitsSince = 0;
      return;
    }
    const spot = document.querySelector(PLAYER_SPOTS[where]);
    if (spot) {
      playerWaitsSince = 0;
      if (player?.host.parentNode === spot) return;
      player?.remove();
      player = buttonFor(watched, where === 'bar' ? 'player' : 'pill');
      player.host.style.cssText =
        where === 'bar'
          ? 'display:inline-flex;align-items:center;align-self:center;height:100%;margin:0 8px;vertical-align:top'
          : 'display:inline-flex;align-items:center;margin-right:8px';
      spot.prepend(player.host);
      return;
    }
    // YouTube builds its player after the page: give it time.
    playerWaitsSince ||= Date.now();
    const video = document.querySelector('video');
    if (!video || Date.now() - playerWaitsSince < SPOT_PATIENCE) return;
    if (player?.host.parentNode !== layer) {
      player?.remove();
      player = buttonFor(watched, '');
      player.host.style.cssText = 'position:absolute;display:block;pointer-events:auto';
      layer.append(player.host);
    }
    const box = video.getBoundingClientRect();
    player.host.style.left = `${box.left + window.scrollX + 12}px`;
    player.host.style.top = `${box.top + window.scrollY + 12}px`;
  }

  // -------------------------------------------------------------------------
  // The tab's title: "↓ 42 % · Title", then "✓ Title" until it has been seen

  let ownTitle = null;
  let pageTitle = '';

  function titleMark() {
    if (!config?.tabTitle) return '';
    const progress = titleProgress(
      videos.get(watchedId(location.href)),
      [...started.keys()].map((id) => videos.get(id)),
    );
    if (progress) return `↓ ${progress.percent === null ? '…' : formatPercent(progress.percent)} · `;
    return done ? '✓ ' : '';
  }

  function paintTitle() {
    const mark = titleMark();
    // YouTube changed it since (another video, a notification count): start from that.
    if (document.title !== ownTitle) pageTitle = withoutMark(document.title);
    if (!mark) {
      if (ownTitle !== null) document.title = pageTitle;
      ownTitle = null;
      return;
    }
    if (document.title !== `${mark}${pageTitle}`) document.title = `${mark}${pageTitle}`;
    ownTitle = document.title;
  }

  // -------------------------------------------------------------------------
  // When to do all this

  let scanTimer = 0;
  function scheduleScan() {
    scanTimer ||= setTimeout(() => {
      scanTimer = 0;
      if (!stopped) scan();
    }, 250);
  }

  let painting = false;
  function onScroll() {
    scheduleScan();
    if (painting) return;
    painting = true;
    requestAnimationFrame(() => {
      painting = false;
      paint();
    });
  }

  let seenSince = 0;
  function tick() {
    if (!alive()) return stop();
    const visible = document.visibilityState === 'visible';
    if (done) {
      // "✓" stays until the tab has been in front for a moment.
      seenSince = visible ? seenSince || Date.now() : 0;
      if (seenSince && Date.now() - Math.max(seenSince, done) > DONE_SHOWN_MS) {
        done = 0;
        seenSince = 0;
      }
    }
    const watched = watchedId(location.href);
    const following = started.size > 0 || running(watched) || [...thumbs.values()].some(({ id }) => running(id));
    const every = following ? FOLLOW_MS : IDLE_MS;
    if ((visible || following) && Date.now() - lastAsked >= every) refresh(following);
    if (visible) scheduleScan();
    paintTitle();
  }

  function onMessage(message) {
    if (message?.type === 'metube:config') {
      config = message.config;
      useMessages(config.messages);
      for (const thumb of thumbs.values()) thumb.button?.remove();
      thumbs.clear();
      player?.remove();
      player = null;
      scan();
    } else if (message?.type === 'metube:changed') {
      for (const id of message.ids) {
        asked.delete(id);
        if (message.kind === 'deleted') {
          videos.delete(id);
          started.delete(id);
        } else if (message.here && message.kind !== 'subtitles' && !started.has(id)) {
          started.set(id, Date.now());
        }
      }
      paint();
      refresh(true);
    }
  }

  const observer = new MutationObserver((records) => {
    if (records.some((record) => !layer.contains(record.target))) scheduleScan();
  });
  let ticking = 0;

  function stop() {
    if (stopped) return;
    stopped = true;
    clearInterval(ticking);
    clearTimeout(scanTimer);
    observer.disconnect();
    document.removeEventListener('pointermove', onPointerMove, true);
    document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('scroll', onScroll, true);
    window.removeEventListener('resize', onScroll);
    if (ownTitle !== null && document.title === ownTitle) document.title = pageTitle;
    player?.remove();
    layer?.remove();
  }

  async function start() {
    const res = await ask('page:config');
    if (!res?.ok || stopped) return;
    config = res.config;
    useMessages(config.messages);
    layer = document.createElement('metube-quick-layer');
    // Over the page's content, under YouTube's header (2020) and its menus.
    layer.style.cssText =
      'all:initial;position:absolute;top:0;left:0;width:0;height:0;z-index:2000;pointer-events:none;display:block';
    document.documentElement.append(layer);
    chrome.runtime.onMessage.addListener(onMessage);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['href'],
    });
    document.addEventListener('pointermove', onPointerMove, { capture: true, passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    ticking = setInterval(tick, 1000);
    scan();
  }

  window[KEY] = { stop };
  start();
})();
