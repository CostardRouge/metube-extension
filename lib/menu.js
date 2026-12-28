// The right-click menus: their settings, and the chrome.contextMenus items
// built from them. Pure functions (no chrome.* calls), shared by the service
// worker, the settings page's preview and the tests.

import { AUDIO_CHOICES, VIDEO_CHOICES, downloadFor, kindTitle, parseSubtitleLangs } from './formats.js';
import { languageName, t } from './i18n.js';

export const MENU_DEFAULTS = Object.freeze({ enabled: true, video: true, audio: true, subtitles: true, play: true });

const CONTEXTS = ['page', 'link', 'selection', 'video'];
const WATCH_PAGES = ['https://www.youtube.com/watch*', 'https://m.youtube.com/watch*'];
// Chrome's limit for top-level items in the extension icon's menu.
export const TOOLBAR_LIMIT = 6;

/**
 * A complete, valid menu settings object, whatever was stored: up to 4.3 a
 * block was {enabled, …}, the player "player", and the menu was off when it
 * appeared nowhere.
 */
export function normalizeMenu(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const flag = (value, fallback = true) =>
    typeof value === 'boolean' ? value : typeof value?.enabled === 'boolean' ? value.enabled : fallback;
  const shown = r.contexts ? CONTEXTS.some((key) => r.contexts[key] !== false) : true;
  return {
    enabled: flag(r.enabled, shown),
    video: flag(r.video),
    audio: flag(r.audio),
    subtitles: flag(r.subtitles),
    play: flag(r.play, flag(r.player)),
  };
}

/**
 * The items to pass to chrome.contextMenus.create(), in order.
 * Item ids encode the action: "video:1080", "audio:mp3-320", "subtitles:fr",
 * "subtitles:*" (every language), "play", "open", "settings", "popup"; the
 * extension icon's entries carry a "tb|" prefix. Other ids are structural.
 * @param {object} settings  normalized settings
 * @param {{shortcut?: string}} [options] the player's keyboard shortcut, shown in its entry
 */
export function buildMenuItems(settings, { shortcut = '' } = {}) {
  const { menu } = settings;
  const { langs } = parseSubtitleLangs(settings.subtitleLangs);
  const withShortcut = (title) => (shortcut ? `${title} (${shortcut})` : title);
  const ids = {
    video: `video:${settings.videoQuality}`,
    audio: `audio:${settings.audioFormat}`,
    subtitles: 'subtitles:*',
  };
  const items = [];

  if (menu.enabled) {
    let separators = 0;
    const item = (id, title, extra = {}) => items.push({ id, title, parentId: 'root', contexts: CONTEXTS, ...extra });
    const sep = (parentId = 'root', contexts = CONTEXTS) =>
      items.push({ id: `sep-${++separators}`, type: 'separator', parentId, contexts });

    items.push({ id: 'root', title: t('menuRoot'), contexts: CONTEXTS });
    item('hdr-selection', t('menuSelectionHeader'), { enabled: false, contexts: ['selection'] });
    sep('root', ['selection']);

    // The preferred formats in one click…
    if (menu.video) item(ids.video, kindTitle(settings, 'video'));
    if (menu.audio) item(ids.audio, kindTitle(settings, 'audio'));
    if (menu.subtitles && langs.length) item(ids.subtitles, kindTitle(settings, 'subtitles'));

    // …and every other choice one level down.
    const others = [];
    const more = (kind, choices, title) => {
      if (choices.length) others.push(choices.map((key) => [`${kind}:${key}`, title(key)]));
    };
    const label = (kind) => (key) => downloadFor(settings, kind, key).label;
    if (menu.video)
      more('video', VIDEO_CHOICES.map((c) => c.key).filter((key) => key !== settings.videoQuality), label('video'));
    if (menu.audio)
      more('audio', AUDIO_CHOICES.map((c) => c.key).filter((key) => key !== settings.audioFormat), label('audio'));
    if (menu.subtitles && langs.length > 1)
      more('subtitles', langs, (lang) => t('titleSubtitles', languageName(lang)));
    if (others.length) {
      item('more', t('menuMore'));
      others.forEach((group, index) => {
        if (index) sep('more');
        for (const [id, title] of group) item(id, title, { parentId: 'more' });
      });
    }

    // The player works on the current YouTube video page only.
    if (menu.play) {
      const extra = { contexts: ['page', 'video'], documentUrlPatterns: WATCH_PAGES };
      items.push({ id: 'sep-play', type: 'separator', parentId: 'root', ...extra });
      item('play', withShortcut(t('playHere')), extra);
    }
    if (menu.video || menu.audio || (menu.subtitles && langs.length)) sep();
    item('open', t('menuOpen'));
    item('settings', t('menuSettings'));
  }

  // The icon's own menu acts on the current tab. When a click on the icon
  // downloads the video, that entry gives its place to the popup.
  const toolbar = [['play', withShortcut(t('playHere'))]];
  toolbar.push(
    settings.iconClick === 'download' ? ['popup', t('toolbarPopup')] : [ids.video, kindTitle(settings, 'video')],
  );
  toolbar.push([ids.audio, kindTitle(settings, 'audio')]);
  if (langs.length) toolbar.push([ids.subtitles, kindTitle(settings, 'subtitles')]);
  toolbar.push(['open', t('menuOpen')], ['settings', t('menuSettings')]);
  for (const [id, title] of toolbar.slice(0, TOOLBAR_LIMIT)) items.push({ id: `tb|${id}`, title, contexts: ['action'] });
  return items;
}

/** "tb|video:1080" → {toolbar: true, action: "video", value: "1080"} */
export function parseMenuItemId(id) {
  let rest = String(id);
  const toolbar = rest.startsWith('tb|');
  if (toolbar) rest = rest.slice(3);
  const [action, value = null] = rest.split(':');
  return { toolbar, action, value };
}
