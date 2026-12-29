// Run with: node --test
// content/page-model.js is a classic script (content scripts can't be
// modules): importing it leaves its functions on globalThis.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import '../content/page-model.js';
import '../content/quick-button.js';

const { videoIdOf, watchedId, isThumbnail, phaseOf, titleProgress, withoutMark } = globalThis.MeTubePageModel;
const ID = 'dQw4w9WgXcQ';

test('video IDs come from watch and Shorts addresses only', () => {
  for (const href of [
    `/watch?v=${ID}`,
    `https://www.youtube.com/watch?v=${ID}&list=PL1&index=2`,
    `https://m.youtube.com/watch?v=${ID}`,
    `/shorts/${ID}?feature=share`,
  ]) {
    assert.equal(videoIdOf(href), ID, href);
  }
  for (const href of ['/watch', '/watch?v=short', '/playlist?list=PL1', `https://example.com/watch?v=${ID}`, 'http://[', '']) {
    assert.equal(videoIdOf(href), null, href);
  }
  assert.equal(watchedId(`https://www.youtube.com/watch?v=${ID}`), ID);
  assert.equal(watchedId(`https://www.youtube.com/shorts/${ID}`), null);
});

test('the button fills the corner it is set to, above the duration at the bottom right', () => {
  const { corner } = globalThis.MeTubeQuickButton;
  const box = { left: 100, top: 50, right: 420, bottom: 230 };
  const size = { width: 110, height: 36 };
  assert.deepEqual(corner(box, size, 'tl'), [100, 50]);
  assert.deepEqual(corner(box, size, 'tr'), [310, 50]);
  assert.deepEqual(corner(box, size, 'bl'), [100, 194]);
  assert.deepEqual(corner(box, size, 'br'), [310, 160]);
});

test('avatars and text links are not thumbnails', () => {
  assert.equal(isThumbnail({ width: 168, height: 94 }), true);
  assert.equal(isThumbnail({ width: 48, height: 48 }), false);
  assert.equal(isThumbnail({ width: 400, height: 20 }), false);
});

test('what a button shows', () => {
  assert.deepEqual(phaseOf(undefined, undefined), { phase: 'idle' });
  assert.deepEqual(phaseOf({ state: 'active', percent: 42 }), { phase: 'active', percent: 42 });
  assert.deepEqual(phaseOf({ state: 'pending', percent: null }), { phase: 'active', percent: null });
  assert.deepEqual(phaseOf({ state: 'finished' }), { phase: 'finished' });
  assert.deepEqual(phaseOf({ state: 'error' }), { phase: 'idle' }, 'an old failure: it can be asked again');
  assert.deepEqual(phaseOf({ state: 'finished' }, { phase: 'error', error: 'No' }), { phase: 'error', error: 'No' });
});

test("the tab's title follows the watched video, else what was started from it", () => {
  const active = (percent) => ({ state: 'active', percent });
  assert.equal(titleProgress(undefined, []), null);
  assert.equal(titleProgress({ state: 'finished' }, []), null);
  assert.deepEqual(titleProgress(active(10), [active(90)]), { percent: 10 });
  assert.deepEqual(titleProgress(undefined, [active(20), active(60), undefined]), { percent: 40 });
  assert.deepEqual(titleProgress(undefined, [active(null)]), { percent: null });
});

test('a mark left in a title comes off, and nothing else does', () => {
  assert.equal(withoutMark('↓ 42\u00a0% · Song - YouTube'), 'Song - YouTube');
  assert.equal(withoutMark('↓ … · Song'), 'Song');
  assert.equal(withoutMark('✓ Song'), 'Song');
  assert.equal(withoutMark('Song · part 2 ✓'), 'Song · part 2 ✓');
});
