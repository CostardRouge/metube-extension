// What each setting changes, shown where it happens: a page of thumbnails, the
// video being watched, the right-click menu, the browser's toolbar and tabs.
// The buttons and the menu are the real ones (content/quick-button.js,
// lib/menu.js), over made-up videos; nothing is sent from here.

import { CORNERS } from '../lib/config.js';
import { KINDS, downloadFor, kindTitle } from '../lib/formats.js';
import { formatPercent, t } from '../lib/i18n.js';
import { buildMenuItems } from '../lib/menu.js';
import { picture } from './art.js';

const { create } = globalThis.MeTubeQuickButton;

const VIDEOS = {
  watched: { art: 'mountains', time: '24:18', name: () => t('demoWatched'), by: () => t('demoWatchedBy') },
  first: { art: 'saturn', time: '31:27', name: () => t('demoFirst'), by: () => t('demoFirstBy') },
  second: { art: 'synth', time: '18:42', name: () => t('demoSecond'), by: () => t('demoSecondBy') },
  third: { art: 'rice', time: '9:05', name: () => t('demoThird'), by: () => t('demoThirdBy') },
  fourth: { art: 'boat', time: '42:11', name: () => t('demoFourth'), by: () => t('demoFourthBy') },
};

// Where each made-up video stands. Clicking a button plays its download out.
const START = { second: { phase: 'active', percent: 64 }, third: { phase: 'finished' } };
const phases = structuredClone(START);
const timers = {};

function h(tag, properties = {}, ...children) {
  const { dataset, html, ...rest } = properties;
  const node = Object.assign(document.createElement(tag), rest);
  Object.assign(node.dataset, dataset);
  if (html) node.innerHTML = html;
  node.append(...children.filter((child) => child !== null && child !== undefined));
  return node;
}

function image(video, ...over) {
  const box = h('div', { className: 'image', html: picture(video.art) });
  box.append(...over.filter(Boolean));
  return box;
}

/** The scenes, redrawn from the settings; `change(path, value)` saves one from a click on a preview. */
export function createPreviews(change) {
  const place = Object.fromEntries(
    ['thumbs', 'player', 'menu', 'icon', 'title', 'server'].map((name) => [
      name,
      document.getElementById(`preview-${name}`),
    ]),
  );
  let settings = null;
  let shortcut = '';

  function pretend(name) {
    clearInterval(timers[name]);
    phases[name] = { phase: 'sending' };
    let percent = 0;
    timers[name] = setInterval(() => {
      percent += 7;
      phases[name] = percent >= 100 ? { phase: 'finished' } : { phase: 'active', percent };
      if (percent >= 100) clearInterval(timers[name]);
      for (const { button, video } of buttons) if (video === name) button.update(view(video));
      renderTitle();
    }, 260);
    for (const { button, video } of buttons) if (video === name) button.update(view(video));
  }

  const view = (video) => ({
    ...(phases[video] ?? { phase: 'idle' }),
    short: downloadFor(settings, 'video').short,
    choices: KINDS.map((kind) => ({ kind, title: kindTitle(settings, kind) })).filter(({ title }) => title),
  });

  let buttons = [];
  function quick(video, className = '') {
    const button = create({
      className,
      onPick: () => pretend(video),
      // Seen: the made-up video starts over.
      onPlay: () => {
        delete phases[video];
        for (const other of buttons) if (other.video === video) other.button.update(view(video));
      },
    });
    button.update(view(video));
    buttons.push({ button, video });
    return button.host;
  }

  function videoCard(name, { corners = false, always = false } = {}) {
    const video = VIDEOS[name];
    const { thumbs } = settings;
    const over = [h('span', { className: 'duration' }, video.time)];
    if (thumbs.enabled) {
      over.push(h('span', { className: 'spot', dataset: { corner: thumbs.corner } }, quick(name, `at-${thumbs.corner}`)));
      if (corners) {
        const labels = { tl: t('cornerTl'), tr: t('cornerTr'), bl: t('cornerBl'), br: t('cornerBr') };
        for (const corner of CORNERS.filter((key) => key !== thumbs.corner)) {
          const target = h('button', {
            type: 'button',
            className: 'spot corner',
            dataset: { corner },
            title: labels[corner],
            ariaLabel: labels[corner],
          });
          target.addEventListener('click', () => change('thumbs.corner', corner));
          over.push(target);
        }
      }
    }
    const waits = thumbs.when === 'hover' && !always && !phases[name];
    return h(
      'div',
      { className: `video ${waits ? 'on-hover' : ''}`.trim() },
      image(video, ...over),
      h('p', { className: 'name' }, video.name()),
      h('small', {}, video.by()),
    );
  }

  function renderThumbs() {
    place.thumbs.replaceChildren(
      h(
        'div',
        { className: 'scene' },
        h(
          'div',
          { className: 'videos' },
          videoCard('first', { corners: true, always: true }),
          videoCard('second'),
          videoCard('third'),
          videoCard('fourth'),
        ),
      ),
      h('p', { className: 'muted' }, t('captionThumbs')),
    );
  }

  function renderPlayer() {
    const { watched } = VIDEOS;
    const ending = settings.endScreen
      ? h(
          'div',
          { className: 'ending' },
          t('previewEnding'),
          h('span', {}, h('i', {}, t('delete')), h('i', {}, t('previewKeep'))),
        )
      : null;
    const icon = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${path}</svg>`;
    const controls = h('div', { className: 'controls', html: icon('<path d="M8 5l11 7-11 7z" fill="currentColor"/>') });
    controls.append(h('span', {}, '8:14 / 24:18'), h('span', { className: 'grow' }));
    if (settings.playerButton === 'bar') controls.append(quick('watched', 'player'));
    controls.insertAdjacentHTML(
      'beforeend',
      icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 14h5M15 14h2"/>') +
        icon('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    );
    place.player.replaceChildren(
      h(
        'div',
        { className: 'scene' },
        image(watched, controls, ending),
        h(
          'div',
          { className: 'under' },
          h('p', { className: 'name' }, watched.name()),
          h('small', { className: 'grow' }, watched.by()),
          settings.playerButton === 'under' ? quick('watched', 'pill') : null,
          h('span', { className: 'pill' }, t('previewLike')),
          h('span', { className: 'pill' }, t('previewShare')),
        ),
      ),
    );
  }

  function renderMenu() {
    // A right-click on a video page: what Chrome would show there.
    const items = buildMenuItems(settings, { shortcut }).filter((item) => item.contexts.includes('page'));
    const row = (item) =>
      item.type === 'separator'
        ? h('li', { className: 'line' })
        : h('li', {}, h('span', {}, item.title), items.some((child) => child.parentId === item.id) ? '›' : null);
    const own = h('li', { className: 'on' });
    own.append(h('img', { src: '../icons/icon-16.png', alt: '', width: 15, height: 15 }), h('span', {}, 'MeTube'), '›');
    const browser = h(
      'ul',
      { className: 'menu' },
      h('li', {}, h('span', {}, t('previewBack'))),
      h('li', {}, h('span', {}, t('previewReload'))),
      h('li', { className: 'line' }),
      settings.menu.enabled ? own : null,
      h('li', {}, h('span', {}, t('previewInspect'))),
    );
    const sub = settings.menu.enabled
      ? h('ul', { className: 'menu sub' }, ...items.filter((item) => item.parentId === 'root').map(row))
      : null;
    place.menu.replaceChildren(
      h(
        'div',
        { className: 'scene' },
        h('div', { className: 'videos' }, image(VIDEOS.fourth), image(VIDEOS.second)),
        h('div', { className: 'menus' }, browser, sub),
      ),
      h('p', { className: 'muted' }, t('captionMenu')),
    );
  }

  const strip = (title, other) =>
    h(
      'div',
      { className: 'strip' },
      h('div', {}, h('i'), h('span', {}, title)),
      h('div', {}, h('i'), h('span', {}, other)),
    );

  function renderIcon() {
    const { watched } = VIDEOS;
    const downloads = settings.iconClick === 'download';
    const video = downloadFor(settings, 'video').label;
    const badge = h('b', {}, h('img', { src: '../icons/icon-128.png', alt: '', width: 26, height: 26 }));
    if (downloads) badge.append(h('em', {}, '1'));
    const opened = downloads
      ? h('div', { className: 'sent' }, h('strong', {}, t('notifySent')), h('br'), `${watched.name()} · ${video}`)
      : h(
          'div',
          { className: 'window' },
          h('header', {}, 'MeTube'),
          h(
            'div',
            {},
            h('div', { className: 'now' }, image(watched), h('span', {}, watched.name())),
            h('span', { className: 'main' }, t('popupDownload', video)),
            h(
              'div',
              { className: 'three' },
              h('span', {}, downloadFor(settings, 'audio').short),
              h('span', {}, t('subtitles')),
              h('span', {}, t('playHere')),
            ),
          ),
        );
    place.icon.replaceChildren(
      h(
        'div',
        { className: 'scene browser' },
        strip(watched.name(), t('previewMail')),
        h('div', { className: 'toolbar' }, h('span', { className: 'url' }, 'youtube.com/watch?v=…'), badge),
        h('div', { className: 'page' }, opened),
      ),
    );
    document.getElementById('icon-help').textContent = downloads ? t('iconDownloadHint') : t('iconPopupHint');
  }

  function renderTitle() {
    const name = VIDEOS.watched.name();
    const { phase, percent } = phases.watched ?? {};
    const mark = `↓ ${formatPercent(phase === 'active' ? percent : 42)} · `;
    place.title.replaceChildren(
      h(
        'div',
        { className: 'scene big' },
        h('p', { className: 'soft' }, t('previewDuring')),
        strip(`${settings.tabTitle ? mark : ''}${name}`, t('previewMail')),
        h('p', { className: 'soft' }, t('previewAfter')),
        strip(`${settings.tabTitle ? '✓ ' : ''}${name}`, t('previewMail')),
      ),
    );
  }

  return {
    render(next, nextShortcut = shortcut) {
      settings = next;
      shortcut = nextShortcut;
      for (const { button } of buttons) button.remove();
      buttons = [];
      renderThumbs();
      renderPlayer();
      renderMenu();
      renderIcon();
      renderTitle();
    },
    /** @param {{state: 'ok'|'off'|'busy', title: string, lines?: string[]}} server */
    renderServer({ state, title, lines = [] }) {
      const panel = h('div', { className: 'server', dataset: { state } }, h('strong', {}, title));
      panel.setAttribute('role', 'status');
      panel.append(...lines.map((line) => h('p', {}, line)));
      place.server.replaceChildren(panel);
    },
  };
}
