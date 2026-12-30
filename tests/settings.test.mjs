// Run with: node --test
// The settings: their defaults, what is carried over from older versions, and
// the downloads the preferred formats turn into.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { DEFAULTS, normalizeSettings, protectionOf } from '../lib/config.js';
import { downloadFor, kindTitle, parseSubtitleLangs } from '../lib/formats.js';
import { useMessages } from '../lib/i18n.js';
import { pageConfig } from '../sw/pages.js';

useMessages(JSON.parse(readFileSync(new URL('../_locales/en/messages.json', import.meta.url), 'utf8')));

test('nothing stored, or anything: complete and valid settings', () => {
  assert.deepEqual(normalizeSettings(undefined), DEFAULTS);
  const odd = normalizeSettings({
    baseUrl: 3,
    thumbs: { corner: 'middle', enabled: 'yes' },
    playerButton: 'top',
    iconClick: null,
    videoQuality: '9999',
    subtitleLangs: 'fr, !!, en',
  });
  assert.deepEqual(odd, { ...DEFAULTS, subtitleLangs: 'fr,en' });
  assert.deepEqual(normalizeSettings(odd), odd, 'stable');
});

test('settings of version 4.3 are carried over', () => {
  const connection = { baseUrl: 'https://metube.example.com', username: 'me', password: ' s p ' };
  const untouched = normalizeSettings({
    ...connection,
    downloadType: 'video',
    quality: 'best',
    format: 'any',
    menu: { video: { enabled: true, oneClick: '720', format: 'any' }, audio: { enabled: true, oneClick: 'mp3-320' } },
    endScreen: false,
  });
  assert.equal(untouched.password, ' s p ', 'a password is kept as it is');
  assert.equal(untouched.endScreen, false);
  assert.deepEqual(
    [untouched.videoQuality, untouched.videoFormat, untouched.audioFormat],
    ['720', 'any', 'mp3-320'],
    "defaults never touched: the menu's one-click choices",
  );

  const chosen = normalizeSettings({ downloadType: 'video', quality: '1440', format: 'mp4', menu: { video: { oneClick: '720' } } });
  assert.equal(chosen.videoQuality, '1440', 'a default that was changed wins');
  assert.equal(normalizeSettings({ quality: 'worst', format: 'mp4' }).videoQuality, '360');
  assert.equal(normalizeSettings({ downloadType: 'audio', format: 'mp3', quality: '192' }).audioFormat, 'mp3-192');
});

test('one protection at a time, read from the fields that are filled in', () => {
  assert.equal(protectionOf(DEFAULTS), 'none');
  assert.equal(protectionOf({ ...DEFAULTS, username: 'me' }), 'basic');
  assert.equal(protectionOf({ ...DEFAULTS, username: 'me', accessClientId: 'x.access' }), 'access');
});

test('formats turn into MeTube /add options', () => {
  const settings = normalizeSettings({});
  assert.deepEqual(downloadFor(settings, 'video'), {
    label: '1080p · MP4',
    short: '1080p',
    downloads: [{ downloadType: 'video', format: 'mp4', quality: '1080' }],
  });
  assert.deepEqual(downloadFor(settings, 'video', '720').downloads[0].quality, '720');
  assert.deepEqual(downloadFor(settings, 'audio', 'mp3-320').downloads, [
    { downloadType: 'audio', format: 'mp3', quality: '320' },
  ]);
  assert.deepEqual(
    downloadFor(settings, 'subtitles', '*').downloads.map((d) => [d.downloadType, d.format, d.subtitleLanguage, d.subtitleMode]),
    [
      ['captions', 'srt', 'fr', 'prefer_manual'],
      ['captions', 'srt', 'en', 'prefer_manual'],
    ],
  );
  assert.equal(downloadFor(settings, 'subtitles', 'en').downloads.length, 1);
  assert.equal(downloadFor(settings, 'video', '9999'), null);
  assert.equal(downloadFor({ ...settings, subtitleLangs: '' }, 'subtitles'), null);
  assert.equal(downloadFor(settings, 'open'), null);
  assert.equal(kindTitle({ ...settings, videoFormat: 'any', videoQuality: 'best' }, 'video'), 'Video · Best quality');
});

test('subtitle languages are parsed, whatever separates them', () => {
  assert.deepEqual(parseSubtitleLangs('fr, en;pt-BR + fr'), { langs: ['fr', 'en', 'pt-BR'], invalid: [] });
  assert.deepEqual(parseSubtitleLangs('fr, français'), { langs: ['fr'], invalid: ['français'] });
});

test('a YouTube page is told nothing about the server', () => {
  const secrets = {
    baseUrl: 'https://metube.example.com',
    username: 'user-secret',
    password: 'pass-secret',
    accessClientId: 'id-secret',
    accessClientSecret: 'token-secret',
    folder: 'folder-secret',
  };
  const config = pageConfig(normalizeSettings(secrets));
  assert.doesNotMatch(JSON.stringify(config), /secret|example\.com/);
  assert.deepEqual(Object.keys(config).sort(), ['choices', 'messages', 'playerButton', 'short', 'tabTitle', 'thumbs']);
  assert.deepEqual(
    config.choices.map((choice) => choice.kind),
    ['video', 'audio', 'subtitles'],
  );
});
