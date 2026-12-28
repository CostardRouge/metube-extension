// A click on the extension's icon: opens the popup, or downloads the tab's
// video straight away (the popup then stays in the icon's right-click menu).

import { loadSettings } from '../lib/config.js';
import { t } from '../lib/i18n.js';
import { normalizeUrl } from '../lib/youtube.js';
import { POPUP_PAGE, reportNothing } from './feedback.js';
import { sendDownloads } from './send.js';

/** Give the icon its popup, or none: without one, a click fires action.onClicked. */
export async function syncIcon() {
  const { iconClick } = await loadSettings();
  await chrome.action.setPopup({ popup: iconClick === 'download' ? '' : POPUP_PAGE });
}

export async function onIconClicked(tab) {
  const url = normalizeUrl(tab?.url);
  if (!url) return reportNothing(t('errNotDownloadable'));
  const results = await sendDownloads([url], { tabId: tab.id });
  if (results.some((r) => r.code === 'config')) chrome.runtime.openOptionsPage();
}

/** Open the popup from a menu entry; in a small window where Chrome can't. */
export async function openPopup(tab) {
  try {
    await chrome.action.setPopup({ popup: POPUP_PAGE });
    await chrome.action.openPopup();
  } catch {
    // chrome.action.openPopup() needs Chrome 127, and some browsers lack it.
    await chrome.windows.create({
      url: chrome.runtime.getURL(`${POPUP_PAGE}?tab=${tab?.id ?? ''}`),
      type: 'popup',
      width: 400,
      height: 600,
    });
    await syncIcon();
  }
}
