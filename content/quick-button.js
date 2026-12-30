// The quick download button: what YouTube's thumbnails and player get
// (content/youtube.js), and what the settings page previews (options/).
// A classic script, since content scripts can't be modules: it leaves
// `MeTubeQuickButton` on globalThis.
//
// Everything is drawn in a closed shadow root, with elements built one by one:
// the page's CSS can't restyle it, and no HTML is parsed on YouTube.

(() => {
  // The settings' language when they choose one (lib/i18n.js pageMessages); the browser's otherwise.
  let messages = null;
  const t = (key, ...substitutions) =>
    messages?.[key]?.replace(/\$(\d)/g, (_, n) => substitutions[n - 1] ?? '') ?? chrome.i18n.getMessage(key, substitutions);

  const CSS = `
:host { all: initial; }
:host([hidden]) { display: none !important; }
* { box-sizing: border-box; }
.q {
  position: relative; display: inline-flex; vertical-align: middle;
  color: #141414; font: 700 14px/1 Archivo, Roboto, system-ui, sans-serif;
  --h: 36px; --tl: var(--round); --tr: var(--round); --bl: var(--round); --br: var(--round); --round: 12px;
}
.q.small { --h: 28px; font-size: 13px; }
.q.player { --h: 30px; font-size: 13px; }
.q.pill { --round: 18px; }
/* Set into a thumbnail's corner: round there, like the picture (--picture, set by the page), straight elsewhere. */
.q.at-tl, .q.at-tr, .q.at-bl { --round: 0px; }
.q.at-tl { --tl: var(--picture, 12px); }
.q.at-tr { --tr: var(--picture, 12px); }
.q.at-bl { --bl: var(--picture, 12px); }
/* Against the right edge, above the duration: no corner of the picture there. */
.q.at-br { --round: 0px; --tl: var(--picture, 12px); --bl: var(--picture, 12px); }
button { font: inherit; color: inherit; margin: 0; border: 0; padding: 0; background: none; cursor: pointer; }
button:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
.go, .car {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: var(--h);
  background: #ff7a52; white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.go { padding: 0 10px 0 11px; border-radius: var(--tl) 0 0 var(--bl); }
.go:only-of-type { padding-right: 14px; border-radius: var(--tl) var(--tr) var(--br) var(--bl); }
.car { width: 30px; border-radius: 0 var(--tr) var(--br) 0; border-left: 1px solid rgba(20, 20, 20, .35); }
.go:hover, .car:hover { background: #ff9877; }
.go[aria-disabled=true] { cursor: default; background: #ff7a52; }
.go.bad { background: #141414; color: #ffffff; }
svg { display: block; flex: none; width: 19px; height: 19px; }
.car svg { width: 12px; height: 12px; }
.ring circle { fill: none; stroke: currentColor; stroke-width: 3; }
.ring.wait { animation: turn 1s linear infinite; }
@keyframes turn { to { transform: rotate(360deg); } }
.pop {
  position: fixed; inset: auto; margin: 0; z-index: 9; min-width: 210px; max-width: 320px; padding: 6px;
  border: 0; border-radius: 12px; background: #282828; color: #f4f4f4; box-shadow: 0 8px 28px rgba(0, 0, 0, .5);
  font: 500 15px/1.35 Archivo, Roboto, system-ui, sans-serif;
}
.pop:not([popover]):not(.open) { display: none; }
.pop button { display: flex; gap: 10px; align-items: center; width: 100%; min-height: 40px; padding: 4px 10px; border-radius: 8px; text-align: left; }
.pop button:hover, .pop button:focus-visible { background: #ff7a52; color: #141414; outline: none; }
.pop svg { width: 18px; height: 18px; }
.pop.text { padding: 11px 14px; font-size: 14px; }
@media (prefers-reduced-motion: reduce) { .ring.wait { animation-duration: 3s; } }
`;

  const SVG = 'http://www.w3.org/2000/svg';
  // [element, attributes] of each icon, in a 24×24 box.
  const ICONS = {
    video: [['path', { d: 'M12 4v11M7 10.5l5 5 5-5M5 20h14' }]],
    audio: [
      ['path', { d: 'M9 18V5l11-2v13' }],
      ['circle', { cx: 6.5, cy: 18, r: 2.5 }],
      ['circle', { cx: 17.5, cy: 16, r: 2.5 }],
    ],
    subtitles: [
      ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
      ['path', { d: 'M7 14h5M15 14h2' }],
    ],
    play: [['path', { d: 'M8 5l11 7-11 7z', fill: 'currentColor' }]],
    more: [['path', { d: 'M5 9l7 7 7-7' }]],
    done: [['path', { d: 'M5 12.5l5 5L19 7' }]],
    error: [['path', { d: 'M12 5v9M12 18.5v.5' }]],
  };

  function svg(shapes, attributes = {}) {
    const root = document.createElementNS(SVG, 'svg');
    const base = {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 2.4,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      ...attributes,
    };
    for (const [name, value] of Object.entries(base)) root.setAttribute(name, value);
    for (const [tag, shape] of shapes) {
      const el = document.createElementNS(SVG, tag);
      for (const [name, value] of Object.entries(shape)) el.setAttribute(name, value);
      root.append(el);
    }
    return root;
  }

  // percent: null when MeTube doesn't know it yet.
  function ring(percent) {
    const circle = { cx: 12, cy: 12, r: 9 };
    const length = 2 * Math.PI * circle.r;
    const shown = percent === null ? 25 : percent;
    return svg(
      [
        ['circle', { ...circle, opacity: 0.3 }],
        [
          'circle',
          { ...circle, 'stroke-dasharray': `${(shown / 100) * length} ${length}`, transform: 'rotate(-90 12 12)' },
        ],
      ],
      { class: percent === null ? 'ring wait' : 'ring' },
    );
  }

  function formatPercent(value) {
    return new Intl.NumberFormat(t('language') || 'en', { style: 'percent' }).format(Math.floor(value) / 100);
  }

  function el(tag, properties = {}, ...children) {
    const node = Object.assign(document.createElement(tag), properties);
    node.append(...children);
    return node;
  }

  /**
   * One button. `update()` redraws it only when something changed.
   * @param {{className?: string, onPick: (kind: string) => void, onPlay: () => void}} options
   *   onPick: "video", "audio" or "subtitles" was asked for.
   */
  function create({ className = '', onPick, onPlay }) {
    const host = document.createElement('metube-quick');
    const shadow = host.attachShadow({ mode: 'closed' });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    shadow.adoptedStyleSheets = [sheet];
    const box = el('span', { className: `q ${className}`.trim() });
    shadow.append(box);

    let drawn = '';
    let view = {};
    // The same video can be on the page several times: only the button that was
    // clicked explains a failure.
    let clicked = false;
    const pick = (kind) => {
      clicked = true;
      onPick(kind);
    };
    let pop = null;
    let popTimer = 0;

    // What happens in the button stays there: YouTube's own handlers (open the
    // video, pause the player, shortcuts) never see it.
    for (const type of ['click', 'dblclick', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'keydown', 'keyup']) {
      host.addEventListener(type, (event) => event.stopPropagation());
    }

    function closePop() {
      clearTimeout(popTimer);
      if (!pop) return;
      pop.remove();
      pop = null;
      box.querySelector('.car')?.setAttribute('aria-expanded', 'false');
      window.removeEventListener('pointerdown', onOutside, true);
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('scroll', closePop, true);
    }
    function onOutside(event) {
      if (!event.composedPath().includes(host)) closePop();
    }
    function onKey(event) {
      if (event.key !== 'Escape') return;
      event.stopImmediatePropagation();
      closePop();
    }

    // In the browser's top layer when it has one (Chrome 114): nothing on the
    // page can clip or cover it, the player's control bar and fullscreen included.
    function openPop(content, name) {
      closePop();
      pop = el('div', { className: `pop ${name}` }, ...content);
      if ('popover' in pop) pop.setAttribute('popover', 'manual');
      box.append(pop);
      if (pop.showPopover) pop.showPopover();
      else pop.classList.add('open');
      const anchor = box.getBoundingClientRect();
      const { width, height } = pop.getBoundingClientRect();
      const below = anchor.bottom + 8;
      const top = below + height <= window.innerHeight ? below : Math.max(8, anchor.top - height - 8);
      pop.style.top = `${top}px`;
      pop.style.left = `${Math.max(8, Math.min(anchor.left, window.innerWidth - width - 8))}px`;
      window.addEventListener('pointerdown', onOutside, true);
      window.addEventListener('keydown', onKey, true);
      window.addEventListener('scroll', closePop, true);
    }

    function openMenu() {
      const entry = (icon, title, action) => {
        const button = el('button', { type: 'button' }, svg(ICONS[icon]), title);
        button.addEventListener('click', () => {
          closePop();
          action();
        });
        return button;
      };
      const entries = view.choices.map(({ kind, title }) => entry(kind, title, () => pick(kind)));
      entries.push(entry('play', t('playHere'), onPlay));
      openPop(entries, 'menu');
      box.querySelector('.car')?.setAttribute('aria-expanded', 'true');
      entries[0].focus();
    }

    function draw() {
      const { phase, percent = null, short, choices, compact } = view;
      const videoTitle = choices.find((choice) => choice.kind === 'video')?.title ?? '';
      const states = {
        idle: [svg(ICONS.video), short, t('quickDownload', videoTitle), () => pick('video')],
        sending: [ring(null), '…', t('popupSending'), null],
        active: [
          ring(percent),
          percent === null ? '…' : formatPercent(percent),
          percent === null ? t('progressQueued') : t('progressDownloadingPercent', formatPercent(percent)),
          null,
        ],
        finished: [svg(ICONS.play), t('popupPlay'), t('quickPlay'), onPlay],
        sent: [svg(ICONS.done), t('popupSent'), t('notifySent'), null],
        error: [svg(ICONS.error), t('popupNotSent'), view.error || t('popupNotSent'), () => pick('video')],
      };
      const [icon, text, title, action] = states[phase] ?? states.idle;
      const go = el('button', { type: 'button', className: `go ${phase === 'error' ? 'bad' : ''}`.trim(), title }, icon, text);
      go.setAttribute('aria-label', title);
      if (action) go.addEventListener('click', action);
      else go.setAttribute('aria-disabled', 'true');
      closePop();
      box.replaceChildren(go);
      if ((phase === 'idle' || phase === 'error') && !compact) {
        const car = el('button', { type: 'button', className: 'car', title: t('quickMore') }, svg(ICONS.more));
        car.setAttribute('aria-label', t('quickMore'));
        car.setAttribute('aria-expanded', 'false');
        car.addEventListener('click', () => (pop ? closePop() : openMenu()));
        box.append(car);
      }
      if (phase === 'error' && view.error && clicked) say(view.error);
      if (phase === 'error' || phase === 'finished') clicked = false;
    }

    /** A message under the button, gone after a few seconds. */
    function say(message) {
      if (!host.isConnected || host.hidden) return;
      const note = el('div', {}, message);
      note.setAttribute('role', 'alert');
      openPop([note], 'text');
      popTimer = setTimeout(closePop, 8000);
    }

    return {
      host,
      /** @param {{phase: string, percent?: number|null, error?: string, short: string, choices: object[], compact?: boolean}} next */
      update(next) {
        const key = JSON.stringify(next);
        if (key === drawn) return;
        drawn = key;
        view = next;
        draw();
      },
      get menuOpen() {
        return Boolean(pop);
      },
      setClass(name) {
        box.className = `q ${name}`.trim();
      },
      remove() {
        closePop();
        host.remove();
      },
    };
  }

  /**
   * Where a button goes on a thumbnail, from its box: [left, top]. It fills
   * the corner, whose rounding it takes (its "at-…" class).
   * Bottom right sits above the duration YouTube writes there.
   */
  function corner(box, size, name) {
    const left = name.endsWith('l') ? box.left : box.right - size.width;
    const lift = name === 'br' ? 34 : 0;
    const top = name.startsWith('t') ? box.top : box.bottom - size.height - lift;
    return [left, top];
  }

  globalThis.MeTubeQuickButton = {
    create,
    corner,
    formatPercent,
    t,
    useMessages(next) {
      messages = next ?? null;
    },
  };
})();
