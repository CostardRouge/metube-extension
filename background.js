// Service worker entry point: registers every listener at startup. The work
// lives in sw/: menus, sending, feedback, the overlay player and the auth
// rule for its media requests. All MeTube requests go through here.

import { syncAuthRule } from './sw/auth-rule.js';
import { loadSettings } from './lib/config.js';
import { onNotificationClicked } from './sw/feedback.js';
import { onIconClicked, syncIcon } from './sw/icon.js';
import { createMenus, onMenuClicked } from './sw/menus.js';
import { OVERLAY_HANDLERS, onCommand } from './sw/overlay.js';
import { PAGE_HANDLERS, adoptOpenPages, isYouTubePage, pushConfig } from './sw/pages.js';
import { POPUP_HANDLERS } from './sw/popup.js';
import { SEND_HANDLERS } from './sw/send.js';

function logError(err) {
  console.error(err);
}

// The settings hold the credentials: only the extension's own pages read them,
// never its scripts on YouTube.
chrome.storage.local.setAccessLevel?.({ accessLevel: 'TRUSTED_CONTEXTS' })?.catch(logError);

/** What is built from the settings: the menus, the player's auth rule, the icon's click. */
function applySettings() {
  createMenus().catch(logError);
  syncAuthRule().catch(logError);
  syncIcon().catch(logError);
}

/** The settings' Update button restarted the extension, which closed the page: it says how it went. */
async function reopenAfterUpdate() {
  const { updated } = await chrome.storage.local.get('updated');
  if (updated) await chrome.runtime.openOptionsPage();
}

chrome.runtime.onInstalled.addListener(({ reason }) => {
  applySettings();
  adoptOpenPages().catch(logError);
  if (reason === chrome.runtime.OnInstalledReason.INSTALL) chrome.runtime.openOptionsPage();
  else reopenAfterUpdate().catch(logError);
});
chrome.runtime.onStartup.addListener(applySettings);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes.settings) return;
  applySettings();
  pushConfig().catch(logError);
});

/** Reading the settings also sets the language of whatever is said next. */
const inLanguage = (handle) => (...args) => {
  loadSettings()
    .then(() => handle(...args))
    .catch(logError);
};
chrome.contextMenus.onClicked.addListener(inLanguage(onMenuClicked));
chrome.action.onClicked.addListener(inLanguage(onIconClicked));
chrome.commands.onCommand.addListener(inLanguage(onCommand));
chrome.notifications?.onClicked?.addListener(onNotificationClicked);

const HANDLERS = { ...SEND_HANDLERS, ...OVERLAY_HANDLERS, ...POPUP_HANDLERS };

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (sender.id !== chrome.runtime.id) return false;
  // The extension's own pages may ask anything; its script on YouTube only
  // what sw/pages.js answers.
  const own = sender.url?.startsWith(chrome.runtime.getURL(''));
  const handlers = own ? HANDLERS : isYouTubePage(sender) ? PAGE_HANDLERS : {};
  if (!Object.hasOwn(handlers, message?.type)) return false;
  loadSettings()
    .then(() => handlers[message.type](message, sender))
    .then(sendResponse, (err) => sendResponse({ ok: false, error: err?.message ?? String(err), code: err?.code }));
  return true;
});
