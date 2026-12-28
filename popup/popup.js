import { loadSettings } from '../lib/config.js';
import { downloadFor } from '../lib/formats.js';
import { formatPercent, localizePage, t, tn } from '../lib/i18n.js';
import { normalizeUrl, parseYouTubeUrl, watchVideoId } from '../lib/youtube.js';

const $ = (id) => document.getElementById(id);
const els = {
  setup: $('setup'),
  setupBtn: $('setup-btn'),
  openOptions: $('open-options'),
  openMetube: $('open-metube'),
  notice: $('notice'),
  noticeText: $('notice-text'),
  noticeClose: $('notice-close'),
  thumb: $('thumb'),
  pageTitle: $('page-title'),
  pageUrl: $('page-url'),
  pageState: $('page-state'),
  sendVideo: $('send-video'),
  sendVideoLabel: $('send-video-label'),
  sendAudio: $('send-audio'),
  sendAudioLabel: $('send-audio-label'),
  sendSubtitles: $('send-subtitles'),
  playPage: $('play-page'),
  queue: $('queue'),
  linksToggle: $('links-toggle'),
  linksAction: $('links-action'),
  linksBody: $('links-body'),
  count: $('count'),
  selected: $('selected'),
  selectAll: $('select-all'),
  selectNone: $('select-none'),
  list: $('list'),
  audioOnly: $('audio-only'),
  audioOnlyLabel: $('audio-only-label'),
  sendSelected: $('send-selected'),
};
const SEND_BUTTONS = [els.sendVideo, els.sendAudio, els.sendSubtitles];
const QUEUE_MS = 2000;

const state = {
  settings: null,
  tab: null,
  pageUrl: null,
  videoId: null,
  items: [],
  busy: false,
  lastClicked: -1,
};

// Injected into the active tab: lists candidate links with the best title
// the DOM offers. Parsing/normalizing happens back in the popup.
function scanPage() {
  const clean = (value) => (value || '').replace(/\s+/g, ' ').trim();
  const links = [];
  for (const a of document.querySelectorAll('a[href]')) {
    const href = a.href;
    if (typeof href !== 'string' || !/youtu\.?be/i.test(href)) continue;
    const titleAttr = clean(a.getAttribute('title'));
    const text = clean(a.textContent);
    const aria = clean(a.getAttribute('aria-label'));
    let title = '';
    let score = 0;
    if (titleAttr) {
      [title, score] = [titleAttr, 3];
    } else if (text && /\p{L}/u.test(text) && !a.querySelector('img')) {
      // Thumbnail links only contain a duration/badges: skip their text.
      [title, score] = [text, 2];
    } else if (aria) {
      [title, score] = [aria, 1];
    }
    links.push({ href, title: title.slice(0, 300), score });
  }
  for (const frame of document.querySelectorAll('iframe[src]')) {
    if (/youtube(?:-nocookie)?\.com\/embed\//i.test(frame.src)) {
      const title = clean(frame.title);
      links.push({ href: frame.src, title, score: title ? 2 : 0 });
    }
  }
  return { links };
}

function displayUrl(url) {
  try {
    const u = new URL(url);
    return `${u.host.replace(/^www\./, '')}${u.pathname}${u.search}`;
  } catch {
    return url;
  }
}

function cleanPageTitle(title, url) {
  if (!parseYouTubeUrl(url)) return title;
  // "↓ 42 % · (3) Some video - YouTube" → "Some video"
  return title.replace(/^(?:↓ [^·]{1,8} · |✓ )/, '').replace(/^\(\d+\+?\)\s*/, '').replace(/\s+-\s+YouTube(?: Music)?$/, '');
}

function showNotice(text, kind = '') {
  els.notice.className = `notice ${kind}`.trim();
  els.noticeText.textContent = text;
  els.notice.hidden = false;
}

function checkboxes() {
  return [...els.list.querySelectorAll('input[type="checkbox"]')];
}

function updateControls() {
  const configured = Boolean(state.settings?.baseUrl);
  const boxes = checkboxes();
  const checked = boxes.filter((box) => box.checked).length;

  for (const button of SEND_BUTTONS) button.disabled = state.busy || !configured || !state.pageUrl;
  if (configured && !downloadFor(state.settings, 'subtitles')) els.sendSubtitles.disabled = true;
  els.playPage.disabled = !configured || !watchVideoId(state.tab?.url);
  els.sendSelected.disabled = state.busy || !configured || checked === 0;
  els.selectAll.disabled = state.busy || boxes.length === 0 || checked === boxes.length;
  els.selectNone.disabled = state.busy || checked === 0;
  els.selected.textContent = checked ? tn('popupSelectedCount', checked) : '';
  if (!state.busy) els.sendSelected.textContent = checked ? tn('popupSendCount', checked) : t('popupSendSelected');
}

function renderFormats() {
  const { settings } = state;
  els.sendVideoLabel.textContent = t('popupDownload', downloadFor(settings, 'video').label);
  els.sendAudioLabel.textContent = downloadFor(settings, 'audio').short;
  els.audioOnlyLabel.textContent = t('popupAudioOnly', downloadFor(settings, 'audio').short);
  els.sendSubtitles.title = downloadFor(settings, 'subtitles')?.label ?? t('errNoLanguages');
}

function renderCurrentPage() {
  const { tab } = state;
  const link = tab?.url ? parseYouTubeUrl(tab.url) : null;
  state.pageUrl = tab?.url ? normalizeUrl(tab.url) : null;
  state.videoId = link && link.kind !== 'playlist' ? link.id : null;
  els.pageTitle.textContent = tab?.title ? cleanPageTitle(tab.title, tab.url) : t('popupUntitled');
  els.pageTitle.title = els.pageTitle.textContent;
  els.pageUrl.textContent = state.pageUrl ? displayUrl(state.pageUrl) : t('popupCantSend');
  els.pageUrl.title = state.pageUrl ?? '';
  if (state.videoId) {
    els.thumb.addEventListener('load', () => {
      els.thumb.hidden = false;
    });
    els.thumb.referrerPolicy = 'no-referrer';
    els.thumb.src = `https://i.ytimg.com/vi/${state.videoId}/mqdefault.jpg`;
  }
}

// ---------------------------------------------------------------------------
// What MeTube is working on, refreshed while the popup is open

function renderJob({ title, text, percent }) {
  const row = document.createElement('div');
  row.className = 'job';
  const name = document.createElement('span');
  name.className = 'title';
  name.textContent = title;
  name.title = title;
  const value = document.createElement('b');
  value.textContent = percent === null ? '…' : formatPercent(Math.floor(percent));
  value.title = text;
  const track = document.createElement('div');
  track.className = 'track';
  const bar = document.createElement('i');
  bar.style.width = `${percent ?? 0}%`;
  track.append(bar);
  row.append(name, value, track);
  return row;
}

async function followQueue() {
  const res = await chrome.runtime.sendMessage({ type: 'queue', videoId: state.videoId }).catch(() => null);
  if (res?.ok) {
    const { items, more, current } = res;
    els.queue.replaceChildren(...items.map(renderJob));
    if (more) {
      const rest = document.createElement('div');
      rest.className = 'muted';
      rest.textContent = tn('popupQueueMore', more);
      els.queue.append(rest);
    }
    els.queue.hidden = items.length === 0;
    const inMeTube = current?.state === 'finished';
    els.pageState.hidden = !inMeTube;
    els.pageState.textContent = inMeTube ? t('popupInMeTube') : '';
  }
  // A server that doesn't answer isn't asked again and again.
  setTimeout(followQueue, res?.ok ? QUEUE_MS : QUEUE_MS * 10);
}

async function playInOverlay() {
  const res = await chrome.runtime
    .sendMessage({ type: 'overlay:toggle', tabId: state.tab.id })
    .catch((err) => ({ ok: false, error: err.message }));
  if (res?.ok) window.close();
  else showNotice(res?.error ?? t('errNoAnswer'), 'error');
}

function tagFor(item) {
  if (item.kind === 'playlist') return [t('tagPlaylist'), t('tagPlaylistTitle')];
  if (item.kind === 'short') return [t('tagShort'), t('tagShortTitle')];
  if (item.list) return [t('tagInPlaylist'), t('tagInPlaylistTitle')];
  return null;
}

function renderItem(item, index) {
  const li = document.createElement('li');
  li.className = 'item';
  li.dataset.url = item.url;

  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.dataset.index = String(index);

  const meta = document.createElement('div');
  meta.className = 'item-meta';
  const title = document.createElement('div');
  title.className = 'title';
  title.textContent = item.title || displayUrl(item.url);
  title.title = title.textContent;

  const sub = document.createElement('div');
  sub.className = 'item-sub';
  const tag = tagFor(item);
  if (tag) {
    const tagEl = document.createElement('span');
    tagEl.className = 'tag';
    [tagEl.textContent, tagEl.title] = tag;
    sub.append(tagEl);
  }
  const url = document.createElement('span');
  url.className = 'url muted';
  url.textContent = displayUrl(item.url);
  url.title = item.url;
  sub.append(url);
  meta.append(title, sub);

  const status = document.createElement('span');
  status.className = 'status';

  label.append(box, meta, status);
  li.append(label);
  return li;
}

function renderList(emptyMessage) {
  const { items } = state;
  els.list.replaceChildren(...items.map(renderItem));
  els.linksToggle.disabled = items.length === 0;
  if (!items.length) els.count.textContent = emptyMessage;
  else els.count.textContent = state.videoId ? tn('popupOtherCount', items.length) : tn('popupLinkCount', items.length);
  // Without a video of its own, the page's list is what the popup is for.
  if (items.length && !state.videoId) toggleList(true);
  updateControls();
}

function toggleList(open = els.linksBody.hidden) {
  els.linksBody.hidden = !open;
  els.linksToggle.setAttribute('aria-expanded', String(open));
  els.linksAction.textContent = open ? t('popupHide') : t('popupChoose');
}

function collectLinks(rawLinks) {
  const byKey = new Map();
  for (const { href, title, score } of rawLinks) {
    const link = parseYouTubeUrl(href);
    if (!link) continue;
    const existing = byKey.get(link.key);
    if (!existing) byKey.set(link.key, { ...link, title, score });
    else if (score > existing.score) Object.assign(existing, { title, score });
  }
  // The page's own video has the big button.
  return [...byKey.values()].filter((link) => link.kind === 'playlist' || link.id !== state.videoId);
}

async function scan() {
  const { tab } = state;
  if (!tab?.id || !/^https?:/.test(tab.url ?? '')) {
    renderList(t('popupCantScan'));
    return;
  }
  try {
    const [injection] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: scanPage });
    state.items = collectLinks(injection?.result?.links ?? []);
    renderList(t('popupNoYouTubeLinks'));
  } catch (err) {
    renderList(t('popupScanFailed', err.message));
  }
}

function setBusy(busy, button) {
  state.busy = busy;
  if (button) button.setAttribute('aria-busy', String(busy));
  const label = button?.querySelector('span') ?? button;
  if (busy && button) {
    button.dataset.label = label.textContent;
    label.textContent = t('popupSending');
  } else if (button?.dataset.label) {
    label.textContent = button.dataset.label;
  }
  updateControls();
}

/** One result per link: subtitles make one request per language. */
function perLink(results) {
  const byUrl = new Map();
  for (const result of results) if (!byUrl.has(result.url) || !result.ok) byUrl.set(result.url, result);
  return [...byUrl.values()];
}

function markResults(results) {
  const byUrl = new Map(results.map((r) => [r.url, r]));
  for (const li of els.list.children) {
    const result = byUrl.get(li.dataset.url);
    if (!result) continue;
    const box = li.querySelector('input');
    const status = li.querySelector('.status');
    li.classList.toggle('sent', result.ok);
    li.classList.toggle('failed', !result.ok);
    status.textContent = result.ok ? '✓' : '✕';
    status.title = result.ok ? t('popupSent') : result.error;
    if (result.ok) box.checked = false;
  }
}

async function send(urls, button, kind) {
  els.notice.hidden = true;
  setBusy(true, button);
  let response;
  try {
    response = await chrome.runtime.sendMessage({ type: 'send', urls, kind, tabId: state.tab?.id });
  } catch (err) {
    response = { ok: false, error: err.message };
  }
  setBusy(false, button);

  if (!response || response.ok === false) {
    showNotice(response?.error ?? t('errNoAnswer'), 'error');
    return;
  }
  const results = perLink(response.results);
  markResults(results);
  updateControls();

  const failed = results.filter((r) => !r.ok);
  if (!failed.length) {
    showNotice(tn('popupSentCount', results.length), 'ok');
  } else {
    const prefix = results.length === 1 ? t('popupNotSent') : t('countFailed', failed.length, results.length);
    showNotice(t('withReason', prefix, failed[0].error), 'error');
    failureSeen();
  }
}

// The error is on screen now: clear the red badge.
function failureSeen() {
  chrome.action.setBadgeText({ text: '' });
  chrome.runtime.sendMessage({ type: 'popup:seen' }).catch(() => {});
}

async function showLastFailure() {
  if ((await chrome.action.getBadgeText({})) !== '!') {
    // Opened from the icon's menu, or from a click: the icon goes back to its setting.
    chrome.runtime.sendMessage({ type: 'popup:seen' }).catch(() => {});
    return;
  }
  const { lastResult } = await chrome.storage.session.get('lastResult');
  if (lastResult?.failed?.length) {
    const { failed, total } = lastResult;
    const prefix = total === 1 ? t('popupLastFailed') : t('popupLastCountFailed', failed.length, total);
    showNotice(t('withReason', prefix, failed[0].error), 'error');
  }
  failureSeen();
}

function openOptions() {
  chrome.runtime.openOptionsPage();
  window.close();
}

function wireEvents() {
  els.openOptions.addEventListener('click', openOptions);
  els.setupBtn.addEventListener('click', openOptions);
  els.openMetube.addEventListener('click', () => {
    chrome.tabs.create({ url: `${state.settings.baseUrl}/` });
    window.close();
  });
  els.noticeClose.addEventListener('click', () => {
    els.notice.hidden = true;
  });
  els.linksToggle.addEventListener('click', () => toggleList());

  els.selectAll.addEventListener('click', () => {
    for (const box of checkboxes()) box.checked = true;
    updateControls();
  });
  els.selectNone.addEventListener('click', () => {
    for (const box of checkboxes()) box.checked = false;
    updateControls();
  });

  // Shift-click selects a range.
  els.list.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    const index = Number(event.target.dataset.index);
    if (event.shiftKey && state.lastClicked >= 0) {
      const boxes = checkboxes();
      const [from, to] = [Math.min(index, state.lastClicked), Math.max(index, state.lastClicked)];
      for (let i = from; i <= to; i++) boxes[i].checked = event.target.checked;
    }
    state.lastClicked = index;
    updateControls();
  });

  for (const button of SEND_BUTTONS) {
    button.addEventListener('click', () => send([state.pageUrl], button, button.dataset.kind));
  }
  els.playPage.addEventListener('click', playInOverlay);
  els.sendSelected.addEventListener('click', () => {
    const urls = checkboxes()
      .filter((box) => box.checked)
      .map((box) => state.items[Number(box.dataset.index)].url);
    send(urls, els.sendSelected, els.audioOnly.checked ? 'audio' : 'video');
  });
}

async function init() {
  localizePage();
  wireEvents();
  // In a window of its own (sw/icon.js), the tab is named in the address.
  const tabId = Number(new URLSearchParams(location.search).get('tab'));
  const [settings, tab] = await Promise.all([
    loadSettings(),
    tabId
      ? chrome.tabs.get(tabId).catch(() => null)
      : chrome.tabs.query({ active: true, currentWindow: true }).then(([active]) => active),
  ]);
  state.settings = settings;
  state.tab = tab;

  els.setup.hidden = Boolean(settings.baseUrl);
  els.openMetube.hidden = !settings.baseUrl;
  renderFormats();
  renderCurrentPage();
  updateControls();
  if (settings.baseUrl) followQueue();
  await showLastFailure();
  await scan();
}

init();
