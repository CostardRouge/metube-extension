// Sending URLs to MeTube, with badge/notification feedback.

import { loadSettings, parseBaseUrl } from '../lib/config.js';
import { KINDS, downloadFor, kindTitle } from '../lib/formats.js';
import { t } from '../lib/i18n.js';
import { MeTubeError, addDownload, getVersion } from '../lib/metube.js';
import { normalizeUrl } from '../lib/youtube.js';
import { announce } from './broadcast.js';
import { BADGE_COLORS, report, reportNothing, setBadge } from './feedback.js';
import { requireSettings } from './settings.js';

const CONCURRENCY = 3;

function failure(url, err) {
  return { url, ok: false, error: err?.message ?? String(err), code: err?.code ?? 'unknown' };
}

/**
 * Queue downloads in MeTube, then report through the badge, a notification and
 * the open YouTube pages.
 * @param {string[]} urls  Already normalized.
 * @param {{kind?: 'video'|'audio'|'subtitles', value?: string|null, tabId?: number|null}} [what]
 *   value: one format instead of the preferred one (see downloadFor);
 *   tabId: the tab it was asked from, whose title shows the progress.
 * @returns {Promise<{url: string, ok: boolean, error?: string, code?: string}[]>}
 *   One result per request: several per URL for subtitles, one per language.
 */
export async function sendDownloads(urls, { kind = 'video', value = null, tabId = null } = {}) {
  const wanted = await loadSettings();
  const download = downloadFor(wanted, kind, value);
  if (!download) {
    const error = t('errNoLanguages');
    await reportNothing(error);
    return urls.map((url) => ({ url, ok: false, error, code: 'languages' }));
  }
  const label = kindTitle(wanted, kind, value);
  setBadge('…', BADGE_COLORS.busy);

  let settings;
  try {
    settings = await requireSettings();
  } catch (err) {
    const results = urls.map((url) => failure(url, err));
    await report(results, { label });
    return results;
  }

  const { folder } = settings;
  const jobs = urls.flatMap((url) => download.downloads.map((options) => ({ url, options: { folder, ...options } })));
  const results = new Array(jobs.length);
  let fatal = null;
  let next = 0;

  // Small worker pool; once an error is known to affect every request
  // (bad credentials, host down…) the remaining ones are not attempted.
  async function worker() {
    while (next < jobs.length) {
      const index = next++;
      const { url, options } = jobs[index];
      if (fatal) {
        results[index] = failure(url, fatal);
        continue;
      }
      try {
        await addDownload(settings, url, options);
        results[index] = { url, ok: true };
      } catch (err) {
        if (err instanceof MeTubeError && err.fatal) fatal = err;
        results[index] = failure(url, err);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, worker));

  await report(results, { label });
  announce(
    results.filter((r) => r.ok).map((r) => r.url),
    { tabId, kind },
  );
  return results;
}

// Message handlers for the popup and the settings page.
export const SEND_HANDLERS = {
  async send({ urls, kind, tabId }) {
    const clean = [...new Set((Array.isArray(urls) ? urls : []).map(normalizeUrl).filter(Boolean))];
    if (!clean.length) {
      await reportNothing(t('errNothingToSend'));
      return { results: [] };
    }
    return { results: await sendDownloads(clean, { kind: KINDS.includes(kind) ? kind : 'video', tabId }) };
  },

  // Uses the values currently in the settings form, saved or not.
  async test({ settings }) {
    const { baseUrl, origin, originPattern } = parseBaseUrl(settings?.baseUrl);
    if (!(await chrome.permissions.contains({ origins: [originPattern] }))) {
      throw new MeTubeError('permission', t('errNoAccess', origin));
    }
    const info = await getVersion({
      baseUrl,
      username: String(settings.username ?? ''),
      password: String(settings.password ?? ''),
      accessClientId: String(settings.accessClientId ?? ''),
      accessClientSecret: String(settings.accessClientSecret ?? ''),
    });
    return { ok: true, version: info?.version ?? null, ytdlp: info?.['yt-dlp'] ?? null };
  },
};
