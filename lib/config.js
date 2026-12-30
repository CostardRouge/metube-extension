// Settings, their defaults and their storage, shared by every extension page
// and the service worker.

import { FORMAT_DEFAULTS, normalizeFormats, parseSubtitleLangs } from './formats.js';
import { LANGUAGES, t, useLanguage } from './i18n.js';
import { MENU_DEFAULTS, normalizeMenu } from './menu.js';

export const DEFAULTS = Object.freeze({
  // Connection
  baseUrl: '',
  username: '',
  password: '',
  // Cloudflare Access service token, for a MeTube behind Access.
  accessClientId: '',
  accessClientSecret: '',
  // Preferred formats, used everywhere: see lib/formats.js.
  ...FORMAT_DEFAULTS,
  // Comma-separated yt-dlp language codes: downloaded, and looked for by the player.
  subtitleLangs: 'fr,en',
  folder: '',
  // The download button on YouTube's thumbnails.
  thumbs: Object.freeze({ enabled: true, corner: 'tl', when: 'hover' }),
  // The same button on the video being watched: in the control bar, under the video, or none.
  playerButton: 'bar',
  // Offer to delete the file from MeTube when a video ends in the player.
  endScreen: true,
  // Right-click menu: see lib/menu.js.
  menu: MENU_DEFAULTS,
  // A click on the extension's icon: open the popup, or download the tab's video.
  iconClick: 'popup',
  // Show a download's progress in the YouTube tab's title.
  tabTitle: true,
  // "auto" (the browser's), or a code of lib/i18n.js's LANGUAGES.
  language: 'auto',
});

export const CORNERS = ['tl', 'tr', 'bl', 'br'];
const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);
const bool = (value, fallback) => (typeof value === 'boolean' ? value : fallback);
const text = (value) => (typeof value === 'string' ? value : '');

/**
 * Complete, valid settings, whatever was stored: by this version, by an older
 * one (whose settings are carried over), or nothing.
 * @returns {typeof DEFAULTS}
 */
export function normalizeSettings(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const D = DEFAULTS;
  return {
    baseUrl: text(r.baseUrl),
    username: text(r.username),
    password: text(r.password),
    accessClientId: text(r.accessClientId),
    accessClientSecret: text(r.accessClientSecret),
    ...normalizeFormats(r),
    subtitleLangs: parseSubtitleLangs(r.subtitleLangs ?? D.subtitleLangs).langs.join(','),
    folder: text(r.folder).trim(),
    thumbs: {
      enabled: bool(r.thumbs?.enabled, D.thumbs.enabled),
      corner: pick(r.thumbs?.corner, CORNERS, D.thumbs.corner),
      when: pick(r.thumbs?.when, ['hover', 'always'], D.thumbs.when),
    },
    playerButton: pick(r.playerButton, ['bar', 'under', 'none'], D.playerButton),
    endScreen: bool(r.endScreen, D.endScreen),
    menu: normalizeMenu(r.menu),
    iconClick: pick(r.iconClick, ['popup', 'download'], D.iconClick),
    tabTitle: bool(r.tabTitle, D.tabTitle),
    language: pick(r.language, ['auto', ...Object.keys(LANGUAGES)], D.language),
  };
}

/** What protects MeTube, from the credentials that are filled in. */
export function protectionOf(settings) {
  if (settings.accessClientId || settings.accessClientSecret) return 'access';
  return settings.username || settings.password ? 'basic' : 'none';
}

/** The saved settings, once the messages are in their language. */
export async function loadSettings() {
  const { settings: saved } = await chrome.storage.local.get('settings');
  const settings = normalizeSettings(saved);
  await useLanguage(settings.language);
  return settings;
}

export function saveSettings(settings) {
  return chrome.storage.local.set({ settings: normalizeSettings(settings) });
}

/**
 * Validate the MeTube base URL typed by the user.
 * Accepts "metube.example.com" (assumes https) and keeps any path prefix
 * (MeTube's URL_PREFIX), without the trailing slash.
 * @returns {{baseUrl: string, origin: string, originPattern: string}}
 * @throws {Error} with a user-facing message.
 */
export function parseBaseUrl(raw) {
  let value = String(raw ?? '').trim();
  if (!value) throw new Error(t('errUrlMissing'));
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = `https://${value}`;
  let u;
  try {
    u = new URL(value);
  } catch {
    throw new Error(t('errUrlInvalid', raw));
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') {
    throw new Error(t('errUrlScheme'));
  }
  if (u.username || u.password) {
    throw new Error(t('errUrlCredentials'));
  }
  u.search = '';
  u.hash = '';
  return {
    baseUrl: u.href.replace(/\/+$/, ''),
    origin: u.origin,
    // Match patterns without a port match every port on that host.
    originPattern: `${u.protocol}//${u.hostname}/*`,
  };
}
