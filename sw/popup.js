// What the popup asks: MeTube's queue, and where the tab's video stands.

import { queuedItems, videoStates } from '../lib/history.js';
import { syncIcon } from './icon.js';
import { requireSettings } from './settings.js';
import { recentHistory } from './status.js';

const SHOWN = 4;

export const POPUP_HANDLERS = {
  /** The popup showed the last failure: a click on the icon may download again. */
  async 'popup:seen'() {
    await syncIcon();
    return { ok: true };
  },

  async queue({ videoId }) {
    const history = await recentHistory(await requireSettings(), { fresh: true });
    const items = queuedItems(history);
    return {
      ok: true,
      items: items.slice(0, SHOWN),
      more: Math.max(0, items.length - SHOWN),
      current: videoId ? (videoStates(history, [videoId])[videoId] ?? null) : null,
    };
  },
};
