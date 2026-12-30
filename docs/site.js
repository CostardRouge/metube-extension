// MeTube Sender website: language switch, the captures, the menu demo,
// install tabs, copy buttons and the latest-release lookup. Plain ES module.

import { counting, optedOut, privacySignal, setOptedOut, siteStorage, startAudience } from './audience.js';
import { LANGUAGES, en, pickLanguage } from './i18n.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ i18n */

// English is what the HTML contains: capture it once, so every language comes
// from the same place and switching back never needs a reload.
const ATTRS = ['title', 'aria-label', 'content', 'alt'];
const strings = { en: { ...en } };

for (const el of $$('[data-i18n]')) strings.en[el.dataset.i18n] ??= el.innerHTML;
for (const attr of ATTRS) {
  const key = `data-i18n-${attr}`;
  for (const el of $$(`[${key}]`)) strings.en[el.getAttribute(key)] ??= el.getAttribute(attr);
}

let lang = 'en';
let asked = 'en';

export function t(key) {
  return strings[lang][key] ?? strings.en[key] ?? key;
}

async function applyLanguage(next) {
  asked = next;
  try {
    strings[next] ??= (await import(`./lang/${next}.js`)).default;
  } catch {
    // Offline, for example: the page stays in the language it has.
    next = lang;
  }
  // Another language may have been asked for while this one loaded.
  if (asked === next || !strings[asked]) render(next);
}

function render(next) {
  lang = next;
  document.documentElement.lang = lang;
  $('#lang').value = lang;
  for (const el of $$('[data-i18n]')) {
    const value = strings[lang][el.dataset.i18n];
    if (value != null) el.innerHTML = value;
  }
  for (const attr of ATTRS) {
    const key = `data-i18n-${attr}`;
    for (const el of $$(`[${key}]`)) {
      const value = strings[lang][el.getAttribute(key)];
      if (value != null) el.setAttribute(attr, value);
    }
  }
  renderShots();
  renderMenu();
  renderRelease();
  renderAudience();
}

// The reader's own choice: kept, and written in the address so that a copied link opens in it.
function chooseLanguage(next) {
  try {
    localStorage.setItem('lang', next);
  } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  history.replaceState(null, '', url);
  applyLanguage(next);
}

function initialLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem('lang');
  } catch {}
  const fromUrl = new URLSearchParams(location.search).get('lang');
  return pickLanguage([fromUrl, saved, ...(navigator.languages ?? [])].filter(Boolean));
}

for (const [code, name] of Object.entries(LANGUAGES)) {
  const option = new Option(name, code);
  option.lang = code;
  $('#lang').append(option);
}
$('#lang').addEventListener('change', (event) => chooseLanguage(event.target.value));

/* --------------------------------------------------------- latest release */

const RELEASES_API = 'https://api.github.com/repos/CostardRouge/metube-extension/releases/latest';
let release = null;

function renderRelease() {
  if (!release) return;
  $('#download-label').textContent = t('heroDownloadVersion').replace('$1', release.version);
  $('#download').href = release.url;
  if (release.date) {
    const date = new Intl.DateTimeFormat(lang, { dateStyle: 'long' }).format(release.date);
    $('#release-note').innerHTML = t('heroNoteVersion').replace('$1', date);
  }
}

async function loadRelease() {
  try {
    const res = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return;
    const data = await res.json();
    const zip = (data.assets || []).find((a) => a.name.endsWith('.zip'));
    release = {
      version: data.tag_name.replace(/^v/, ''),
      url: zip?.browser_download_url || data.html_url,
      date: data.published_at ? new Date(data.published_at) : null,
    };
    renderRelease();
  } catch {
    /* Offline or rate-limited: the button keeps its releases/latest link. */
  }
}

/* ------------------------------------------------------- audience switch */

// The switch in the legal notice sets or clears Umami's own opt-out key; the
// checks mirror the loader's in audience.js, which reads the same key.
function renderAudience() {
  const state = $('#audience-state');
  const toggle = $('#audience-toggle');
  const storage = siteStorage();
  toggle.hidden = true;
  if (!counting()) state.textContent = t('audienceOff');
  else if (privacySignal()) state.textContent = t('audienceSignal');
  else if (!storage) state.textContent = t('audienceNoStorage');
  else if (optedOut(storage)) {
    state.textContent = t('audienceDeclined');
    toggle.textContent = t('audienceResume');
    toggle.hidden = false;
  } else {
    state.textContent = t('audienceCounted');
    toggle.textContent = t('audienceStop');
    toggle.hidden = false;
  }
}

$('#audience-toggle').addEventListener('click', () => {
  const off = !optedOut();
  setOptedOut(off);
  if (!off) startAudience();
  renderAudience();
});

/* ----------------------------------------------------------- copy buttons */

for (const btn of $$('.copy')) {
  btn.addEventListener('click', async () => {
    const code = $('code', btn.parentElement);
    try {
      await navigator.clipboard.writeText(code.innerText);
      btn.classList.add('done');
      setTimeout(() => btn.classList.remove('done'), 1600);
    } catch {}
  });
}

/* ----------------------------------------------------------- menu demo */

// The one menu the extension builds (lib/menu.js), with its default formats.
function menuModel() {
  const items = (...labels) => labels.map((label) => ({ label }));
  return [
    ...items(t('menuVideo1080'), t('menuAudioM4a'), t('menuSubsFrEn')),
    {
      label: t('menuMore'),
      open: true,
      sub: [
        ...items(t('menuVideoBest'), t('menuVideo4k'), t('menuVideo720')),
        'sep',
        ...items(t('menuAudioMp3'), t('menuAudioFlac')),
        'sep',
        ...items(t('menuSubsFr'), t('menuSubsEn')),
      ],
    },
    'sep',
    { label: t('menuPlay'), hint: 'Alt+Shift+M' },
    'sep',
    ...items(t('menuOpen'), t('menuSettings')),
  ];
}

function buildMenu(items) {
  const menu = document.createElement('div');
  menu.className = 'm';
  for (const item of items) {
    if (item === 'sep') {
      menu.insertAdjacentHTML('beforeend', '<div class="m-sep"></div>');
      continue;
    }
    const el = document.createElement('div');
    el.className = `m-item${item.sub ? ' has-sub' : ''}${item.open ? ' open' : ''}`;
    el.textContent = item.label;
    if (item.hint) {
      const hint = document.createElement('span');
      hint.className = 'hint';
      hint.textContent = item.hint;
      el.append(hint);
    }
    if (item.sub) {
      el.append(buildMenu(item.sub));
      el.tabIndex = 0;
      const open = () => {
        for (const sib of $$(':scope > .m-item.open', menu)) sib.classList.remove('open');
        el.classList.add('open');
        fitSubmenus();
      };
      el.addEventListener('mouseenter', open);
      el.addEventListener('focus', open);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el.classList.toggle('open');
        fitSubmenus();
      });
    }
    menu.append(el);
  }
  return menu;
}

// Submenus open to the right; when that leaves the stage, they open to the left.
function fitSubmenus() {
  const limit = document.documentElement.clientWidth - 8;
  const stage = $('.menu-stage').getBoundingClientRect();
  for (const sub of $$('.m-item.open > .m', $('#menu-render'))) {
    sub.classList.remove('flip');
    if (getComputedStyle(sub).position !== 'absolute') continue;
    const r = sub.getBoundingClientRect();
    if (r.right > limit && r.left - stage.left > 40) sub.classList.add('flip');
  }
}

function renderMenu() {
  const root = $('#menu-render');
  root.replaceChildren();
  // The "MeTube ›" entry of Chrome's menu, and its submenu beside it in normal
  // flow, so the stage grows with it. Deeper submenus float (.m .m).
  const rootMenu = document.createElement('div');
  rootMenu.className = 'm';
  rootMenu.innerHTML = '<div class="m-item root has-sub open"><img src="icon.svg" alt="" width="14" height="14" />MeTube</div>';
  root.append(rootMenu, buildMenu(menuModel()));
  fitSubmenus();
}

// The stage's width settles after fonts load or a scrollbar appears: refit then too.
new ResizeObserver(fitSubmenus).observe($('.menu-stage'));

/* ---------------------------------------------------- captures and demo */

// Every capture exists in every language, docs/shots/<lang>/<name>.webp.
const demo = $('#demo');
const demoToggle = $('#demo-toggle');
let demoWanted = !reduceMotion; // until the reader pauses it
let demoSeen = false;

function renderShots() {
  document.documentElement.style.setProperty('--home', `url('shots/${lang}/home.webp')`);
  for (const img of $$('[data-shot]')) img.src = `shots/${lang}/${img.dataset.shot}.webp`;
  if (demo.getAttribute('src') !== `shots/${lang}/demo.mp4`) {
    demo.poster = `shots/${lang}/demo.webp`;
    demo.src = `shots/${lang}/demo.mp4`;
  }
  playDemo();
}

function playDemo() {
  if (demoWanted && demoSeen) demo.play().catch(() => {});
  else demo.pause();
}

demoToggle.addEventListener('click', () => {
  demoWanted = demo.paused;
  playDemo();
});
for (const type of ['play', 'pause']) demo.addEventListener(type, () => demoToggle.classList.toggle('playing', !demo.paused));
new IntersectionObserver(
  ([entry]) => {
    demoSeen = entry.isIntersecting;
    playDemo();
  },
  { threshold: 0.2 },
).observe(demo);

for (const button of $$('#set-pick button')) {
  button.addEventListener('click', () => {
    for (const other of $$('#set-pick button')) other.setAttribute('aria-pressed', String(other === button));
    $('#set-shot').dataset.shot = `set-${button.dataset.set}`;
    renderShots();
  });
}

/* -------------------------------------------------- section in the menu */

const navLinks = $$('.nav a');
const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
const spy = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      for (const a of navLinks) a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`);
    }
  },
  { rootMargin: '-40% 0px -55% 0px' },
);
for (const s of sections) spy.observe(s);

/* ---------------------------------------------------------------- init */

applyLanguage(initialLanguage());
loadRelease();
