// Run with: node --test
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

import { DEFAULTS } from '../lib/config.js';
import { AUDIO_CHOICES, KINDS, VIDEO_CHOICES, VIDEO_FORMATS, kindTitle } from '../lib/formats.js';
import { describeProgress, formatSize } from '../lib/history.js';
import { LANGUAGES, PAGE_MESSAGES, formatNumber, languageName, localeFolder, t, tn, useLanguage, useMessages } from '../lib/i18n.js';
import { buildMenuItems } from '../lib/menu.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const locales = Object.fromEntries(
  readdirSync(new URL('_locales/', root)).map((lang) => [lang, JSON.parse(read(`_locales/${lang}/messages.json`))]),
);
const { en, fr } = locales;

// Every file the extension loads that may use messages.
const SOURCES = ['manifest.json', 'background.js'];
for (const dir of ['lib', 'sw', 'content', 'overlay', 'options', 'popup']) {
  for (const file of readdirSync(new URL(`${dir}/`, root))) {
    if (/\.(js|html)$/.test(file)) SOURCES.push(`${dir}/${file}`);
  }
}
const source = Object.fromEntries(SOURCES.map((file) => [file, read(file)]));
const all = Object.values(source).join('\n');

// No-break spaces vary with the ICU version: compare Intl output without them.
const plain = (text) => text.replace(/[\u00a0\u202f]/g, ' ');
const placeholders = (message) => [...message.matchAll(/\$(\d)/g)].map((m) => m[1]).sort();
const tags = (message) => [...message.matchAll(/<\/?([a-z]+)/g)].map((m) => m[0]).sort();

test('English is the default locale, and every language of the settings has its messages', () => {
  assert.equal(JSON.parse(read('manifest.json')).default_locale, 'en');
  assert.deepEqual(Object.keys(locales).sort(), Object.keys(LANGUAGES).map(localeFolder).sort());
  for (const code of Object.keys(LANGUAGES)) assert.equal(locales[localeFolder(code)].language.message, code);
});

test('the player has labels in every language', () => {
  const loader = read('overlay/media-chrome.js');
  for (const code of Object.keys(LANGUAGES).filter((lang) => lang !== 'en')) {
    const [, file] = loader.match(new RegExp(`^  '?${code}'?: '(.+)',$`, 'm')) ?? [];
    assert.ok(file, code);
    const labels = (path) => [...read(path).matchAll(/^ {2}(?:"([^"]+)"|'([^']+)'|(\w+)):/gm)].map((m) => m[1] ?? m[2] ?? m[3]);
    assert.deepEqual(labels(`overlay/${file}`), labels('vendor/media-chrome/lang/fr.js'), code);
  }
});

test('scripts on YouTube are given every message they use', () => {
  const used = ['quick-button', 'youtube', 'overlay-host'].flatMap((name) =>
    [...source[`content/${name}.js`].matchAll(/\bt\('([A-Za-z0-9_]+)'/g)].map((m) => m[1]),
  );
  assert.deepEqual([...new Set(used)].sort(), [...PAGE_MESSAGES].sort());
});

test('every locale has the same keys, placeholders and markup as English', () => {
  for (const [lang, messages] of Object.entries(locales)) {
    assert.deepEqual(Object.keys(messages).sort(), Object.keys(en).sort(), lang);
    for (const [key, { message }] of Object.entries(messages)) {
      assert.ok(message, `${lang}: ${key} is empty`);
      assert.deepEqual(placeholders(message), placeholders(en[key].message), `${lang}: ${key} placeholders`);
      assert.deepEqual(tags(message), tags(en[key].message), `${lang}: ${key} markup`);
    }
  }
});

test('message names and texts are valid for chrome.i18n', () => {
  for (const [lang, messages] of Object.entries(locales)) {
    for (const [key, { message }] of Object.entries(messages)) {
      assert.match(key, /^[A-Za-z0-9_]+$/, `${lang}: ${key}`);
      // "$name$" is a named placeholder: chrome.i18n rejects undefined ones.
      assert.doesNotMatch(message, /\$[A-Za-z0-9_@]+\$/, `${lang}: ${key}`);
    }
  }
});

test('every message used by the code exists, and every message is used', () => {
  const used = new Set();
  for (const [file, text] of Object.entries(source)) {
    const found = [
      ...text.matchAll(/\bt\(\s*'([A-Za-z0-9_]+)'/g),
      ...text.matchAll(/data-i18n(?:-[a-z-]+)?="([A-Za-z0-9_]+)"/g),
      ...text.matchAll(/__MSG_([A-Za-z0-9_]+)__/g),
      ...text.matchAll(/getMessage\('([A-Za-z0-9_]+)'/g),
    ].map((m) => m[1]);
    for (const key of found) {
      assert.ok(en[key], `${file}: "${key}" is not in _locales/en/messages.json`);
      used.add(key);
    }
    for (const [, key] of text.matchAll(/\btn\(\s*'([A-Za-z0-9_]+)'/g)) {
      for (const form of ['one', 'other']) assert.ok(en[`${key}_${form}`], `${file}: "${key}_${form}" is missing`);
      used.add(`${key}_one`).add(`${key}_other`);
    }
  }
  // Keys passed around as values (menu labels, captions…) appear quoted.
  const unused = Object.keys(en).filter((key) => !used.has(key) && !all.includes(`'${key}'`));
  assert.deepEqual(unused, [], 'unused messages');
});

test('format and menu labels are all translated (no key shows through)', () => {
  useMessages(en);
  const labels = [
    ...[...VIDEO_CHOICES, ...AUDIO_CHOICES].flatMap((c) => [c.label, c.short]),
    ...VIDEO_FORMATS.map((c) => c.label),
    ...KINDS.map((kind) => kindTitle(DEFAULTS, kind)),
    ...buildMenuItems(DEFAULTS).flatMap((item) => item.title ?? []),
  ];
  for (const label of labels) assert.doesNotMatch(label, /^[a-z]+[A-Z]\w*$/, label);
});

test('French: messages, plurals, numbers, sizes and language names', () => {
  useMessages(fr);
  try {
    assert.equal(t('menuOpen'), 'Ouvrir MeTube');
    assert.equal(t('withReason', 'Non envoyé', 'erreur'), 'Non envoyé\u00a0: erreur');
    assert.equal(tn('popupLinkCount', 1), '1 lien YouTube');
    assert.equal(tn('popupLinkCount', 0), '0 lien YouTube', 'French: 0 is singular');
    assert.equal(tn('popupLinkCount', 2), '2 liens YouTube');
    assert.equal(plain(tn('popupLinkCount', 1_000_000)), '1 000 000 liens YouTube', '"many" falls back to "other"');
    assert.equal(formatNumber(1.25, 1), '1,3');
    assert.equal(formatSize(1_234_567_890), '1,2\u00a0Go');
    assert.equal(formatSize(734_003_200), '734\u00a0Mo');
    assert.equal(languageName('en'), 'Anglais');
    assert.equal(AUDIO_CHOICES.find((c) => c.key === 'mp3-320').label, 'MP3 · 320\u00a0kbit/s');
    assert.equal(
      plain(describeProgress({ status: 'downloading', percent: 42.7, speed: 3_100_000, eta: 80 }).text),
      'Téléchargement 42 % · 3,1 Mo/s · encore 1:20',
    );
    const title = (id) => buildMenuItems(DEFAULTS).find((item) => item.id === id).title;
    assert.equal(title('video:1080'), 'Vidéo · 1080p · MP4');
    assert.equal(title('subtitles:*'), 'Sous-titres · Français + Anglais');
  } finally {
    useMessages(en);
  }
});

test('the language of the settings replaces the browser’s, and "auto" gives it back', async () => {
  const chromeBefore = globalThis.chrome;
  const fetchBefore = globalThis.fetch;
  globalThis.chrome = {
    i18n: { getMessage: (key) => en[key]?.message ?? '' },
    runtime: { getURL: (path) => path },
  };
  globalThis.fetch = async (path) => ({ json: async () => JSON.parse(read(path)) });
  useMessages(null);
  try {
    await useLanguage('pt-BR');
    assert.equal(t('menuOpen'), locales.pt.menuOpen.message);
    await useLanguage('auto');
    assert.equal(t('menuOpen'), en.menuOpen.message);
    await useLanguage('constructor');
    assert.equal(t('menuOpen'), en.menuOpen.message, 'an unknown language is the browser’s');
  } finally {
    globalThis.chrome = chromeBefore;
    globalThis.fetch = fetchBefore;
    useMessages(en);
  }
});

test('missing messages show their key', () => {
  useMessages({});
  try {
    assert.equal(t('nope'), 'nope');
  } finally {
    useMessages(en);
  }
});
