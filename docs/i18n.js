// The site's languages, and the English texts. English lives in index.html (site.js captures it from the data-i18n
// elements); `en` below only holds the strings that JavaScript builds itself. Every other language is a file of its
// own, docs/lang/<code>.js, with every key, loaded when it is chosen. tests/site.test.mjs checks that they all match.

/** Code (BCP 47, and the name of the files) to the name its speakers give it, in the order of the menu. */
export const LANGUAGES = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  'pt-BR': 'Português (Brasil)',
  ja: '日本語',
  'zh-CN': '简体中文',
};

/** The site's language for a list of the reader's own, best first: "de-AT" reads "de", "pt-PT" reads "pt-BR". */
export function pickLanguage(wanted) {
  for (const code of wanted) {
    const [base, ...rest] = code.toLowerCase().split('-');
    // Traditional Chinese is another script: its readers get their next language, or English.
    if (base === 'zh' && rest.some((part) => ['hant', 'tw', 'hk', 'mo'].includes(part))) continue;
    const found = Object.keys(LANGUAGES).find((lang) => lang.toLowerCase().split('-')[0] === base);
    if (found) return found;
  }
  return 'en';
}

export const en = {
  heroDownloadVersion: 'Download v$1 (zip)',
  heroNoteVersion: 'Free and open source. Latest release published on $1, with its SHA-256 checksum.',
  menuVideo1080: 'Video · 1080p · MP4',
  menuAudioM4a: 'Audio · M4A',
  menuSubsFrEn: 'Subtitles · French + English',
  menuPlay: 'Play here',
  menuMore: 'Other qualities',
  menuVideoBest: 'Video · Best quality · MP4',
  menuVideo4k: 'Video · 2160p (4K) · MP4',
  menuVideo720: 'Video · 720p · MP4',
  menuAudioMp3: 'Audio · MP3 · 320 kbps',
  menuAudioFlac: 'Audio · FLAC · lossless',
  menuSubsFr: 'Subtitles · French',
  menuSubsEn: 'Subtitles · English',
  menuSettings: 'MeTube settings…',
  menuOpen: 'Open MeTube',
  audienceOff: 'This copy of the page does not count visits.',
  audienceSignal:
    'Your browser asks not to be tracked (Do Not Track or Global Privacy Control): the counter is not loaded, your visits are not counted.',
  audienceNoStorage:
    'Your visits are counted, anonymously. This browser keeps no site data, so the switch cannot be kept: send Do Not Track or Global Privacy Control to stop counting.',
  audienceDeclined: 'Your visits are not counted in this browser: the counter is not loaded.',
  audienceCounted: 'Your visits are counted, anonymously, in this browser.',
  audienceStop: 'Stop counting my visits',
  audienceResume: 'Count my visits again',
};
