// Run with: node --test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { normalizeSettings } from '../lib/config.js';
import { useMessages } from '../lib/i18n.js';
import { MENU_DEFAULTS, TOOLBAR_LIMIT, buildMenuItems, normalizeMenu, parseMenuItemId } from '../lib/menu.js';

useMessages(JSON.parse(readFileSync(new URL('../_locales/en/messages.json', import.meta.url), 'utf8')));

const build = (raw = {}, options = {}) => buildMenuItems(normalizeSettings(raw), options);
const byId = (items) => Object.fromEntries(items.map((item) => [item.id, item]));
const childrenOf = (items, parentId) => items.filter((item) => item.parentId === parentId && item.type !== 'separator');
const titles = (items) => items.map((item) => item.title);

test('normalizeMenu fills gaps, and carries over the menu of older versions', () => {
  assert.deepEqual(normalizeMenu(undefined), MENU_DEFAULTS);
  const old = {
    layout: 'flat',
    video: { enabled: true, qualities: ['720'], oneClick: '720' },
    audio: { enabled: false },
    player: false,
    contexts: { page: true, link: false, selection: false, video: false },
  };
  assert.deepEqual(normalizeMenu(old), { enabled: true, video: true, audio: false, subtitles: true, play: false });
  const nowhere = { contexts: { page: false, link: false, selection: false, video: false } };
  assert.equal(normalizeMenu(nowhere).enabled, false, 'shown nowhere: the menu was off');
});

test('the preferred formats in one click, the rest one level down', () => {
  const items = build({}, { shortcut: 'Alt+Shift+M' });
  const ids = items.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length, 'ids are unique');
  assert.deepEqual(titles(childrenOf(items, 'root')), [
    'FOR EACH YOUTUBE LINK IN THE SELECTION',
    'Video · 1080p · MP4',
    'Audio · M4A',
    'Subtitles · French + English',
    'Other qualities',
    'Play here (Alt+Shift+M)',
    'Open MeTube',
    'MeTube settings…',
  ]);
  const more = childrenOf(items, 'more').map((item) => item.id);
  assert.ok(more.includes('video:720') && more.includes('audio:mp3-320') && more.includes('subtitles:fr'));
  assert.ok(!more.includes('video:1080') && !more.includes('audio:m4a'), 'not twice');

  const item = byId(items);
  assert.deepEqual(item['hdr-selection'].contexts, ['selection']);
  assert.equal(item['hdr-selection'].enabled, false);
  assert.deepEqual(item.play.contexts, ['page', 'video']);
  assert.ok(item.play.documentUrlPatterns.includes('https://www.youtube.com/watch*'));
  for (const { parentId } of items) if (parentId) assert.ok(item[parentId], parentId);
});

test('what is turned off leaves the menu, and only the menu', () => {
  const few = build({ menu: { audio: false, subtitles: false, play: false } });
  assert.deepEqual(
    childrenOf(few, 'root').map((item) => item.id),
    ['hdr-selection', 'video:1080', 'more', 'open', 'settings'],
  );
  assert.ok(childrenOf(few, 'more').every((item) => item.id.startsWith('video:')));

  const off = build({ menu: { enabled: false } });
  assert.ok(off.length > 0 && off.every((item) => item.contexts[0] === 'action'), "the icon's menu stays");

  const noLangs = build({ subtitleLangs: '' });
  assert.ok(!noLangs.some((item) => item.id.includes('subtitles')));
  const oneLang = build({ subtitleLangs: 'fr' });
  assert.ok(!oneLang.some((item) => item.id === 'subtitles:fr'), 'one language: the entry above says it all');
});

test("the icon's menu: at most 6 entries, and a way to the popup when a click downloads", () => {
  const toolbar = (raw) => build(raw).filter((item) => item.contexts.includes('action'));
  for (const items of [toolbar(), toolbar({ iconClick: 'download' })]) {
    assert.ok(items.length <= TOOLBAR_LIMIT);
    assert.ok(items.every((item) => item.id.startsWith('tb|') && !item.parentId));
  }
  assert.deepEqual(titles(toolbar()), [
    'Play here',
    'Video · 1080p · MP4',
    'Audio · M4A',
    'Subtitles · French + English',
    'Open MeTube',
    'MeTube settings…',
  ]);
  assert.equal(toolbar({ iconClick: 'download' })[1].id, 'tb|popup');
});

test('item ids say what a click does', () => {
  assert.deepEqual(parseMenuItemId('tb|video:1080'), { toolbar: true, action: 'video', value: '1080' });
  assert.deepEqual(parseMenuItemId('subtitles:*'), { toolbar: false, action: 'subtitles', value: '*' });
  assert.deepEqual(parseMenuItemId('settings'), { toolbar: false, action: 'settings', value: null });
});
