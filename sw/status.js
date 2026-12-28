// MeTube's history, read once for everyone who asks at about the same time:
// each open YouTube page, the popup and the player all want it.

import { getHistory } from '../lib/metube.js';

// A page that only marks what is already in MeTube can live with this age.
const MAX_AGE = 15000;
// Followers of a running download ask every 2 seconds.
const FRESH_AGE = 1000;
// After a failure (server down, network…), pages wait before trying again.
const ERROR_AGE = 30000;

let last = null;

export function forgetHistory() {
  last = null;
}

/** GET /history, or the answer from a moment ago. `fresh`: at most a second old. */
export function recentHistory(settings, { fresh = false } = {}) {
  const key = settings.baseUrl;
  const age = last ? Date.now() - last.at : Number.POSITIVE_INFINITY;
  const maxAge = fresh ? FRESH_AGE : last?.failed ? ERROR_AGE : MAX_AGE;
  if (last?.key === key && age < maxAge) return last.answer;
  const entry = { key, at: Date.now(), failed: false, answer: getHistory(settings) };
  entry.answer.catch(() => {
    entry.failed = true;
  });
  last = entry;
  return entry.answer;
}
