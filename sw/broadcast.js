// Telling the open YouTube pages (content/youtube.js) that something changed.

import { parseYouTubeUrl } from '../lib/youtube.js';
import { forgetHistory } from './status.js';

/** Where the extension's script runs: the manifest's content_scripts matches. */
export const PAGES = ['https://www.youtube.com/*', 'https://m.youtube.com/*'];

/** Tell every open YouTube page; a page without the script doesn't answer. */
export async function broadcast(messageFor) {
  const tabs = await chrome.tabs.query({ url: PAGES });
  await Promise.all(tabs.map((tab) => chrome.tabs.sendMessage(tab.id, messageFor(tab)).catch(() => {})));
}

/**
 * These videos' downloads changed: pages look at them again.
 * @param {string[]} urls
 * @param {{tabId?: number|null, kind?: string}} [about] tabId: the tab it was
 *   asked from; kind: what was downloaded, or "deleted".
 */
export function announce(urls, { tabId = null, kind = 'video' } = {}) {
  forgetHistory();
  const links = urls.map((url) => parseYouTubeUrl(url)).filter((link) => link && link.kind !== 'playlist');
  const ids = [...new Set(links.map((link) => link.id))];
  if (!ids.length) return;
  broadcast((tab) => ({ type: 'metube:changed', ids, kind, here: tab.id === tabId })).catch((err) =>
    console.warn('YouTube pages not told:', err),
  );
}
