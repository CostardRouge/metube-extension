// The formats MeTube is asked for: the catalog of choices, the user's
// preferred ones (one set of settings, used by every button, menu entry and
// shortcut), and the /add options they turn into. Pure functions.

import { languageName, t } from './i18n.js';

// Labels are getters: they are translated when read, not when this module loads.

const videoChoice = (key) => ({
  key,
  get label() {
    return key === 'best' ? t('qualityBestLong') : key === '2160' ? t('quality4k', key) : `${key}p`;
  },
  get short() {
    return key === 'best' ? t('qualityMax') : `${key}p`;
  },
});

export const VIDEO_CHOICES = ['best', '2160', '1440', '1080', '720', '480', '360'].map(videoChoice);

const FORMAT_NAMES = { m4a: 'M4A', mp3: 'MP3', opus: 'Opus', flac: 'FLAC', wav: 'WAV' };

const audioChoice = (key, format, quality, detailKey) => ({
  key,
  format,
  quality,
  get label() {
    const detail = detailKey ? t(detailKey) : quality === 'best' ? t('audioBest') : t('kbps', quality);
    return `${FORMAT_NAMES[format]} · ${detail}`;
  },
  get short() {
    return quality === 'best' ? FORMAT_NAMES[format] : `${FORMAT_NAMES[format]} ${quality}`;
  },
});

// Format/quality pairs MeTube's /add accepts for audio.
export const AUDIO_CHOICES = [
  audioChoice('m4a', 'm4a', 'best'),
  audioChoice('m4a-192', 'm4a', '192'),
  audioChoice('mp3-320', 'mp3', '320'),
  audioChoice('mp3-192', 'mp3', '192'),
  audioChoice('mp3-128', 'mp3', '128'),
  audioChoice('opus', 'opus', 'best'),
  audioChoice('flac', 'flac', 'best', 'audioLossless'),
  audioChoice('wav', 'wav', 'best', 'audioUncompressed'),
];

export const VIDEO_FORMATS = [
  { key: 'mp4', label: 'MP4' },
  {
    key: 'any',
    get label() {
      return t('formatAnyLong');
    },
  },
];

export const FORMAT_DEFAULTS = Object.freeze({ videoQuality: '1080', videoFormat: 'mp4', audioFormat: 'm4a' });

/** What a click can download. */
export const KINDS = ['video', 'audio', 'subtitles'];

const keysOf = (list) => list.map((item) => item.key);
const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

// MeTube's own rule for subtitle languages.
const LANG_RE = /^[A-Za-z0-9][A-Za-z0-9-]{0,34}$/;

/**
 * Parse "fr, en,pt-BR" into ["fr", "en", "pt-BR"] (valid, unique, in order).
 * @returns {{langs: string[], invalid: string[]}}
 */
export function parseSubtitleLangs(text) {
  const langs = [];
  const invalid = [];
  for (const part of String(text ?? '').split(/[\s,;+]+/)) {
    if (!part) continue;
    if (!LANG_RE.test(part)) invalid.push(part);
    else if (!langs.includes(part)) langs.push(part);
  }
  return { langs, invalid };
}

/**
 * The preferred formats, whatever was stored. Up to 4.3 they were set in two
 * places: the popup's defaults (type, quality, format: "best, any" unless
 * changed) and the right-click menu's one-click choices. A default the user
 * had changed wins; otherwise the menu's choice does.
 */
export function normalizeFormats(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const old = { quality: r.menu?.video?.oneClick, format: r.menu?.video?.format, audio: r.menu?.audio?.oneClick };
  if (r.downloadType === 'audio') {
    const same = (c) => c.format === r.format && c.quality === r.quality;
    old.audio = (AUDIO_CHOICES.find(same) ?? AUDIO_CHOICES.find((c) => c.format === r.format))?.key ?? old.audio;
  } else if (r.quality && !(r.quality === 'best' && r.format === 'any')) {
    // 240p and "worst" are no longer offered: the smallest choice left stands in.
    old.quality = ['240', 'worst'].includes(r.quality) ? '360' : r.quality;
    old.format = r.format;
  }
  const D = FORMAT_DEFAULTS;
  const qualities = keysOf(VIDEO_CHOICES);
  const formats = keysOf(VIDEO_FORMATS);
  const audio = keysOf(AUDIO_CHOICES);
  return {
    videoQuality: pick(r.videoQuality, qualities, pick(old.quality, qualities, D.videoQuality)),
    videoFormat: pick(r.videoFormat, formats, pick(old.format, formats, D.videoFormat)),
    audioFormat: pick(r.audioFormat, audio, pick(old.audio, audio, D.audioFormat)),
  };
}

const videoTitle = (choice, settings) => `${choice.label}${settings.videoFormat === 'mp4' ? ' · MP4' : ''}`;

/**
 * What to ask MeTube for one kind of download, and how to name it.
 * @param {object} settings  normalized settings
 * @param {'video'|'audio'|'subtitles'} kind
 * @param {string|null} [value]  A video quality, an audio choice or a subtitle
 *   language; the preferred ones when left out ("*": every language).
 * @returns {{label: string, short: string, downloads: object[]}|null}
 *   downloads: one set of /add options per request (one per language).
 *   null: unknown choice, or no subtitle language set.
 */
export function downloadFor(settings, kind, value = null) {
  if (kind === 'video') {
    const choice = VIDEO_CHOICES.find((c) => c.key === (value ?? settings.videoQuality));
    if (!choice) return null;
    return {
      label: videoTitle(choice, settings),
      short: choice.short,
      downloads: [{ downloadType: 'video', format: settings.videoFormat, quality: choice.key }],
    };
  }
  if (kind === 'audio') {
    const choice = AUDIO_CHOICES.find((c) => c.key === (value ?? settings.audioFormat));
    if (!choice) return null;
    return {
      label: value ? choice.label : choice.short,
      short: choice.short,
      downloads: [{ downloadType: 'audio', format: choice.format, quality: choice.quality }],
    };
  }
  if (kind === 'subtitles') {
    const all = parseSubtitleLangs(settings.subtitleLangs).langs;
    const langs = value && value !== '*' ? [value] : all;
    if (!langs.length) return null;
    return {
      label: langs.map(languageName).join(' + '),
      short: langs.join(' + '),
      downloads: langs.map((lang) => ({
        downloadType: 'captions',
        format: 'srt',
        quality: 'best',
        subtitleLanguage: lang,
        // Hand-made subtitles when there are some, else YouTube's automatic ones.
        subtitleMode: 'prefer_manual',
      })),
    };
  }
  return null;
}

/** "Video · 1080p · MP4", "Audio · M4A", "Subtitles · French + English". */
export function kindTitle(settings, kind, value = null) {
  const download = downloadFor(settings, kind, value);
  if (!download) return '';
  if (kind === 'video') return t('titleVideo', download.label);
  return kind === 'audio' ? t('titleAudio', download.label) : t('titleSubtitles', download.label);
}
