// Localized strings, from _locales/<folder>/messages.json. chrome.i18n follows
// the browser's language (English by default) and can't be told another one:
// when the settings choose a language, its file is read here instead. What the
// manifest shows (name, description, shortcut) always follows the browser.
// Outside the extension (unit tests), messages can be provided directly.

/** Code (BCP 47) to the name its speakers give it, in the order of the menu. docs/i18n.js has the same list. */
export const LANGUAGES = Object.freeze({
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  'pt-BR': 'Português (Brasil)',
  ja: '日本語',
  'zh-CN': '简体中文',
});

/** "pt" also serves Portugal: Chrome finds _locales/pt from pt-BR and pt-PT alike. */
export const localeFolder = (code) => (code === 'pt-BR' ? 'pt' : code.replace('-', '_'));

let provided = null;
let chosen = null;

/**
 * Use the language of the settings: "auto" (the browser's) or a code of LANGUAGES.
 * loadSettings() calls it, so messages are right once the settings are read.
 */
export async function useLanguage(language) {
  if (!Object.hasOwn(LANGUAGES, language)) {
    chosen = null;
    return;
  }
  if (chosen?.language === language) return;
  try {
    const res = await fetch(chrome.runtime.getURL(`_locales/${localeFolder(language)}/messages.json`));
    chosen = { language, messages: await res.json() };
  } catch (err) {
    console.warn(`Could not read the messages in ${language}:`, err);
    chosen = null;
  }
}

/** The language "auto" gives in this browser. */
export function browserLanguage() {
  return globalThis.chrome?.i18n?.getMessage?.('language') || 'en';
}

/** What content/quick-button.js and the scripts on YouTube say. */
export const PAGE_MESSAGES = [
  'language',
  'notifySent',
  'overlayDownloadFailed',
  'playHere',
  'playerName',
  'popupNotSent',
  'popupPlay',
  'popupSending',
  'popupSent',
  'progressDownloadingPercent',
  'progressQueued',
  'quickDownload',
  'quickMore',
  'quickPlay',
];

/** Those texts in the chosen language, for scripts that can't read them; null when the browser's own will do. */
export function pageMessages() {
  return chosen && Object.fromEntries(PAGE_MESSAGES.map((key) => [key, chosen.messages[key]?.message ?? '']));
}

/** Tests: use these messages (a messages.json object) instead of chrome.i18n; null to stop. */
export function useMessages(messages) {
  provided = messages && { messages };
}

/**
 * The language of the messages in use, e.g. "fr": numbers and language names
 * are formatted in it, so a page never mixes two languages (a Dutch browser
 * gets the English messages, and English formatting).
 */
export function uiLanguage() {
  return lookup('language', []) || 'en';
}

function lookup(key, substitutions) {
  const own = provided ?? chosen;
  if (own) {
    const entry = own.messages[key];
    if (!entry) return '';
    // Same rules as chrome.i18n.getMessage: $1…$9, and $$ for a literal $.
    return entry.message.replace(/\$(\$|\d)/g, (_, c) => (c === '$' ? '$' : (substitutions[Number(c) - 1] ?? '')));
  }
  return globalThis.chrome?.i18n?.getMessage?.(key, substitutions) ?? '';
}

/**
 * The message for `key`, with $1…$9 replaced by the substitutions.
 * A missing message shows its key, so it's easy to spot.
 */
export function t(key, ...substitutions) {
  return lookup(key, substitutions.map(String)) || key;
}

/**
 * Plural form: uses `${key}_one`, `${key}_other`… as the language's rules
 * pick (French: 0 and 1 are singular). $1 is the formatted count.
 */
export function tn(key, count, ...substitutions) {
  const category = new Intl.PluralRules(uiLanguage()).select(count);
  const args = [formatNumber(count), ...substitutions];
  return lookup(`${key}_${category}`, args.map(String)) || t(`${key}_other`, ...args);
}

/** 1.25 → "1.3" or "1,3" depending on the language. */
export function formatNumber(value, fractionDigits = 0) {
  return new Intl.NumberFormat(uiLanguage(), {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** 42 → "42%" or "42 %" depending on the language. */
export function formatPercent(value) {
  return new Intl.NumberFormat(uiLanguage(), { style: 'percent', maximumFractionDigits: 0 }).format(value / 100);
}

/** "fr" → "French" (English UI) or "Français" (French UI). */
export function languageName(code) {
  try {
    const name = new Intl.DisplayNames([uiLanguage(), 'en'], { type: 'language' }).of(code) ?? code;
    return name.charAt(0).toLocaleUpperCase(uiLanguage()) + name.slice(1);
  } catch {
    return code;
  }
}

/**
 * Translate a page's static text: data-i18n (text), data-i18n-html (our own
 * messages with <code>/<b> markup), and data-i18n-title / -placeholder /
 * -aria-label attributes.
 */
export function localizePage(root = document) {
  if (root === document) {
    document.documentElement.lang = uiLanguage();
    // The page stays hidden until then, so its English texts never flash (ui/base.css).
    document.documentElement.classList.remove('untranslated');
  }
  for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  // Trusted: the messages come from the extension's own _locales files.
  for (const el of root.querySelectorAll('[data-i18n-html]')) el.innerHTML = t(el.dataset.i18nHtml);
  for (const attr of ['title', 'placeholder', 'aria-label']) {
    for (const el of root.querySelectorAll(`[data-i18n-${attr}]`)) {
      el.setAttribute(attr, t(el.getAttribute(`data-i18n-${attr}`)));
    }
  }
}
