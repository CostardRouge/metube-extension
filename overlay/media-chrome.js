// Media Chrome (vendored ES modules, see vendor/media-chrome/README.md), with
// its own labels (Play, Mute, Captions…) in the extension's language. The
// language is set before the elements are defined, so they render in it.

import { loadSettings } from '../lib/config.js';
import { uiLanguage } from '../lib/i18n.js';
import { setLanguage } from '../vendor/media-chrome/utils/i18n.js';

// Media Chrome's own translations, and ours (overlay/lang/) for the languages it lacks.
const LABELS = {
  de: '../vendor/media-chrome/lang/de.js',
  es: '../vendor/media-chrome/lang/es.js',
  fr: '../vendor/media-chrome/lang/fr.js',
  it: './lang/it.js',
  ja: './lang/ja.js',
  'pt-BR': '../vendor/media-chrome/lang/pt.js',
  'zh-CN': '../vendor/media-chrome/lang/zh-CN.js',
};

// Reading the settings sets the language they choose.
await loadSettings();
const language = uiLanguage();
setLanguage(language);
if (LABELS[language]) await import(LABELS[language]);
await import('../vendor/media-chrome/index.js');
await import('../vendor/media-chrome/menu/index.js');
