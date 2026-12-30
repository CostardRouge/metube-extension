// The settings page: the preferred formats, then one tab per place where the
// extension acts, each with its preview. Every change is saved at once; only
// the connection has a button, because the browser asks for permission there.

import { loadSettings, normalizeSettings, parseBaseUrl, protectionOf, saveSettings } from '../lib/config.js';
import { AUDIO_CHOICES, VIDEO_CHOICES, VIDEO_FORMATS, parseSubtitleLangs } from '../lib/formats.js';
import { LANGUAGES, browserLanguage, localizePage, pageMessages, t } from '../lib/i18n.js';
import { createPreviews } from './preview.js';
import { wireUpdate } from './update.js';

const $ = (id) => document.getElementById(id);
const all = (selector) => [...document.querySelectorAll(selector)];

const CREDENTIALS = { basic: ['username', 'password'], access: ['accessClientId', 'accessClientSecret'] };

let settings = null;

// ---------------------------------------------------------------------------
// Settings by path ("thumbs.corner"), saved as soon as they change

const read = (path) => path.split('.').reduce((value, key) => value[key], settings);

function patched(path, value) {
  const next = structuredClone(settings);
  const keys = path.split('.');
  const last = keys.pop();
  keys.reduce((object, key) => object[key], next)[last] = value;
  return normalizeSettings(next);
}

let savedTimer = 0;
async function save(next) {
  settings = next;
  render();
  try {
    await saveSettings(next);
    $('saved').textContent = t('optSaved');
  } catch (err) {
    $('saved').textContent = t('optSaveFailed', err.message);
  }
  clearTimeout(savedTimer);
  savedTimer = setTimeout(() => {
    $('saved').textContent = '';
  }, 2500);
}

const change = (path, value) => save(patched(path, value));
const previews = createPreviews(change);

function render() {
  for (const control of all('[data-bind]')) {
    const value = read(control.dataset.bind);
    if (control.type === 'checkbox') control.checked = value;
    else if (control.type === 'radio') control.checked = control.value === value;
    else control.value = value;
  }
  for (const group of all('[data-needs]')) group.disabled = !read(group.dataset.needs);
  previews.render(settings);
}

function wireSettings() {
  const fill = (id, choices, label) =>
    $(id).replaceChildren(...choices.map((choice) => new Option(label(choice), choice.key)));
  fill('videoQuality', VIDEO_CHOICES, (choice) => choice.label);
  fill('videoFormat', VIDEO_FORMATS, (choice) => choice.label);
  fill('audioFormat', AUDIO_CHOICES, (choice) => choice.label);

  const auto = new Option(t('optLanguageAuto', LANGUAGES[browserLanguage()]), 'auto');
  const languages = Object.entries(LANGUAGES).map(([code, name]) => Object.assign(new Option(name, code), { lang: code }));
  $('language').replaceChildren(auto, ...languages);

  for (const control of all('[data-bind]')) {
    control.addEventListener('change', () =>
      change(control.dataset.bind, control.type === 'checkbox' ? control.checked : control.value),
    );
  }

  // The two free texts say what they need while they are being typed in.
  const hint = $('formats-hint');
  const show = (text, error = false) => {
    hint.textContent = text;
    hint.classList.toggle('error', error);
    hint.hidden = !text;
  };
  const langs = $('subtitleLangs');
  // An error stays until it is fixed.
  const explain = (text) => {
    if (!hint.classList.contains('error')) show(text);
  };
  langs.addEventListener('focus', () => explain(t('optSubtitleLangsHint')));
  langs.addEventListener('change', () => {
    const { langs: valid, invalid } = parseSubtitleLangs(langs.value);
    if (invalid.length) return show(t('optBadLangs', invalid.join(', ')), true);
    langs.value = valid.join(', ');
    show('');
    change('subtitleLangs', valid.join(','));
  });
  const folder = $('folder');
  folder.addEventListener('focus', () => explain(t('optFolderHint')));
  folder.addEventListener('change', () => change('folder', folder.value));
  for (const input of [langs, folder]) {
    input.addEventListener('blur', () => explain(''));
  }
}

// ---------------------------------------------------------------------------
// Tabs: the address keeps the one that is open (#player), so a reload stays there

const tabs = all('[role="tab"]');
const nameOf = (tab) => tab.id.slice('tab-'.length);

function openTab(name, { focus = false } = {}) {
  const current = tabs.find((tab) => nameOf(tab) === name) ?? tabs[0];
  for (const tab of tabs) {
    const selected = tab === current;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    $(tab.getAttribute('aria-controls')).hidden = !selected;
  }
  if (focus) current.focus();
  current.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  history.replaceState(null, '', `#${nameOf(current)}`);
}

function wireTabs() {
  for (const tab of tabs) {
    tab.addEventListener('click', () => openTab(nameOf(tab)));
    tab.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(tab);
      const to = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      openTab(nameOf(tabs[to]), { focus: true });
    });
  }
  window.addEventListener('hashchange', () => openTab(location.hash.slice(1)));
}

// ---------------------------------------------------------------------------
// Connection

function showServer(state, chip, title, lines) {
  $('chip').dataset.state = state;
  $('chip').textContent = chip;
  previews.renderServer({ state, title, lines });
}

function showProtection(protection) {
  for (const radio of all('[name="protection"]')) radio.checked = radio.value === protection;
  for (const block of all('[data-protection]')) block.hidden = block.dataset.protection !== protection;
}

/** The connection as typed: only the chosen protection's credentials are kept. */
function readConnection(baseUrl) {
  const protection = document.querySelector('[name="protection"]:checked')?.value ?? 'none';
  const connection = { baseUrl };
  for (const [name, fields] of Object.entries(CREDENTIALS)) {
    for (const field of fields) {
      const { value } = $(field);
      connection[field] = name === protection ? (field === 'password' ? value : value.trim()) : '';
    }
  }
  return connection;
}

/** What to know about a plain-HTTP server, if it is one. */
function httpWarning(origin, connection) {
  const plain = origin.startsWith('http:') && !/^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|$)/.test(origin);
  if (!plain) return [];
  return [connection.password || connection.accessClientSecret ? t('optHttpCredentials') : t('optHttp')];
}

async function testConnection(connection) {
  const { host, origin } = new URL(connection.baseUrl);
  showServer('busy', t('optConnecting', host), t('optConnecting', host));
  const res = await chrome.runtime
    .sendMessage({ type: 'test', settings: connection })
    .catch((err) => ({ ok: false, error: err.message }));
  if (!res?.ok) {
    showServer('off', t('chipOff', host), t('optNoAnswer'), [res?.error ?? t('errNoAnswer')]);
    return;
  }
  const versions = [res.version && `MeTube ${res.version}`, res.ytdlp && `yt-dlp ${res.ytdlp}`].filter(Boolean);
  showServer('ok', t('chipOk', host), t('optAnswers'), [
    [t('optConnectedTo', host), ...versions].join(' · '),
    ...httpWarning(origin, connection),
  ]);
}

// When the host changes, give back access to the previous one.
async function dropPreviousPermission(previousBaseUrl, newPattern) {
  if (!previousBaseUrl) return;
  try {
    const { originPattern } = parseBaseUrl(previousBaseUrl);
    if (originPattern !== newPattern) await chrome.permissions.remove({ origins: [originPattern] });
  } catch {
    // Already removed, or not removable.
  }
}

async function connect(permission, parsed) {
  $('connect').disabled = true;
  try {
    const granted = await permission.catch((err) => {
      console.warn('Permission request failed:', err);
      return false;
    });
    const previous = settings.baseUrl;
    const connection = readConnection(parsed.baseUrl);
    $('baseUrl').value = connection.baseUrl;
    await save(normalizeSettings({ ...settings, ...connection }));
    if (!granted) {
      showServer('off', t('chipDenied'), t('optDeniedTitle'), [t('optDenied', parsed.origin)]);
      return;
    }
    await dropPreviousPermission(previous, parsed.originPattern);
    await testConnection(connection);
  } finally {
    $('connect').disabled = false;
  }
}

function wireConnection() {
  for (const radio of all('[name="protection"]')) radio.addEventListener('change', () => showProtection(radio.value));
  $('chip').addEventListener('click', () => {
    openTab('server');
    if (!settings.baseUrl) $('baseUrl').focus();
  });
  $('connection').addEventListener('submit', (event) => {
    event.preventDefault();
    let parsed;
    try {
      parsed = parseBaseUrl($('baseUrl').value);
    } catch (err) {
      showServer('off', t('chipNone'), t('optNotConnected'), [err.message]);
      $('baseUrl').focus();
      return;
    }
    // Needs the user's click: called before anything is awaited.
    connect(chrome.permissions.request({ origins: [parsed.originPattern] }), parsed);
  });
}

async function renderConnection() {
  $('baseUrl').value = settings.baseUrl;
  for (const field of Object.values(CREDENTIALS).flat()) $(field).value = settings[field];
  showProtection(protectionOf(settings));
  if (!settings.baseUrl) {
    showServer('off', t('chipNone'), t('optNotConnected'), [t('optNotConnectedHint')]);
    return;
  }
  try {
    const { origin, originPattern } = parseBaseUrl(settings.baseUrl);
    if (await chrome.permissions.contains({ origins: [originPattern] })) await testConnection(settings);
    else showServer('off', t('chipDenied'), t('optDeniedTitle'), [t('optNotGranted', origin)]);
  } catch (err) {
    showServer('off', t('chipNone'), t('optNotConnected'), [err.message]);
  }
}

// ---------------------------------------------------------------------------

async function renderShortcut() {
  const commands = (await chrome.commands?.getAll()) ?? [];
  const shortcut = commands.find((command) => command.name === 'toggle-overlay')?.shortcut ?? '';
  $('shortcut').textContent = shortcut || t('optShortcutNotSet');
  previews.render(settings, shortcut);
}

async function init() {
  settings = await loadSettings();
  localizePage();
  globalThis.MeTubeQuickButton.useMessages(pageMessages());
  const { language } = settings;
  // The manifest's version: package.json's in a clone, the release's in its zip (scripts/build.sh writes it).
  $('version').textContent = t('optVersion', chrome.runtime.getManifest().version);
  wireSettings();
  wireTabs();
  wireConnection();
  $('subtitleLangs').value = settings.subtitleLangs.split(',').join(', ');
  $('folder').value = settings.folder;
  render();
  openTab(location.hash.slice(1) || (settings.baseUrl ? 'thumbs' : 'server'));
  if (!settings.baseUrl) $('baseUrl').focus();

  $('change-shortcut').addEventListener('click', () => chrome.tabs.create({ url: 'chrome://extensions/shortcuts' }));
  // Pick up a shortcut changed in the other tab.
  window.addEventListener('focus', renderShortcut);
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.settings) return;
    const next = normalizeSettings(changes.settings.newValue);
    // Every text of the page changes, whichever page chose the language: start again.
    if (next.language !== language) return location.reload();
    // Another settings page, open elsewhere, saved something.
    if (JSON.stringify(next) === JSON.stringify(settings)) return;
    settings = next;
    render();
  });
  await Promise.all([renderShortcut(), renderConnection(), wireUpdate()]);
}

init();
