// The YouTube pages the extension is on (content/youtube.js): what they may
// ask, and what they are told. They are the web's side of the fence: a page
// gets labels and progress, never an address, a file URL or a credential, and
// it can only name a video by its ID.

import { loadSettings } from '../lib/config.js';
import { KINDS, downloadFor, kindTitle } from '../lib/formats.js';
import { pageMessages } from '../lib/i18n.js';
import { videoStates } from '../lib/history.js';
import { PAGES, broadcast } from './broadcast.js';
import { playVideo } from './overlay.js';
import { sendDownloads } from './send.js';
import { requireSettings } from './settings.js';
import { recentHistory } from './status.js';

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const MAX_IDS = 300;

/** What the buttons show and where, without anything about the server. */
export function pageConfig(settings) {
  const { thumbs, playerButton, tabTitle } = settings;
  return {
    thumbs,
    playerButton,
    tabTitle,
    messages: pageMessages(),
    short: downloadFor(settings, 'video').short,
    choices: KINDS.map((kind) => ({ kind, title: kindTitle(settings, kind) })).filter(({ title }) => title),
  };
}

export async function pushConfig() {
  const config = pageConfig(await loadSettings());
  await broadcast(() => ({ type: 'metube:config', config }));
}

/**
 * Chrome only runs content scripts in pages opened after an install or an
 * update: put this version's in the YouTube pages that are already open.
 */
export async function adoptOpenPages() {
  const { js } = chrome.runtime.getManifest().content_scripts[0];
  const tabs = await chrome.tabs.query({ url: PAGES });
  await Promise.all(
    tabs.map((tab) => chrome.scripting.executeScript({ target: { tabId: tab.id }, files: js }).catch(() => {})),
  );
}

export function isYouTubePage(sender) {
  if (!sender.tab || sender.frameId !== 0) return false;
  return PAGES.some((pattern) => sender.url?.startsWith(pattern.slice(0, -1)));
}

export const PAGE_HANDLERS = {
  async 'page:config'() {
    return { ok: true, config: pageConfig(await loadSettings()) };
  },

  async 'page:status'({ ids, fresh }) {
    const wanted = (Array.isArray(ids) ? ids : []).filter((id) => VIDEO_ID_RE.test(String(id))).slice(0, MAX_IDS);
    if (!wanted.length) return { ok: true, videos: {} };
    const settings = await requireSettings();
    return { ok: true, videos: videoStates(await recentHistory(settings, { fresh: Boolean(fresh) }), wanted) };
  },

  async 'page:send'({ videoId, kind }, sender) {
    if (!VIDEO_ID_RE.test(String(videoId)) || !KINDS.includes(kind)) return { ok: false, error: '' };
    const results = await sendDownloads([`https://www.youtube.com/watch?v=${videoId}`], { kind, tabId: sender.tab.id });
    const failed = results.find((r) => !r.ok);
    if (failed?.code === 'config') chrome.runtime.openOptionsPage();
    return failed ? { ok: false, error: failed.error, code: failed.code } : { ok: true };
  },

  async 'page:play'({ videoId }, sender) {
    return playVideo(sender.tab.id, String(videoId));
  },
};
