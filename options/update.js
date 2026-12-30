// The "Update" button: when GitHub has a newer release, its files are written
// into the folder Chrome loads the extension from, which the user picks once,
// then the extension restarts. No permission is needed: GitHub lets any page
// read a public repository, and the browser itself asks for the folder.

import { formatPercent, t } from '../lib/i18n.js';
import {
  LATEST_URL,
  blobSha,
  fileUrl,
  isNewer,
  isPackaged,
  notesUrl,
  packagedEntries,
  packagedFiles,
  planUpdate,
  treeUrl,
  versionOf,
} from '../lib/update.js';

const $ = (id) => document.getElementById(id);
const PROBE = 'metube-sender-update.txt';
const DOWNLOADS = 8;

// ---------------------------------------------------------------------------
// The folder, remembered from one update to the next (only IndexedDB can hold it)

function folderStore(mode, use) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('update', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('folder');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const request = use(open.result.transaction('folder', mode).objectStore('folder'));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.transaction.oncomplete = () => open.result.close();
    };
  });
}
const savedFolder = () => folderStore('readonly', (store) => store.get('extension'));
const saveFolder = (folder) => folderStore('readwrite', (store) => store.put(folder, 'extension'));
const forgetFolder = () => folderStore('readwrite', (store) => store.delete('extension'));

async function has(folder, name) {
  for await (const entry of folder.keys()) if (entry === name) return true;
  return false;
}

async function writeFile(folder, path, content) {
  const names = path.split('/');
  const file = names.pop();
  let parent = folder;
  for (const name of names) parent = await parent.getDirectoryHandle(name, { create: true });
  const stream = await (await parent.getFileHandle(file, { create: true })).createWritable();
  await stream.write(content);
  await stream.close();
}

async function removeFile(folder, path) {
  const names = path.split('/');
  const file = names.pop();
  let parent = folder;
  for (const name of names) parent = await parent.getDirectoryHandle(name);
  await parent.removeEntry(file);
}

/** Is it the folder Chrome runs this extension from? A file put there must be served by the extension. */
async function isOwnFolder(folder) {
  if (!(await has(folder, 'manifest.json'))) return false;
  const token = crypto.randomUUID();
  await writeFile(folder, PROBE, token);
  try {
    const response = await fetch(chrome.runtime.getURL(PROBE), { cache: 'no-store' });
    return (await response.text()) === token;
  } catch {
    return false;
  } finally {
    await folder.removeEntry(PROBE);
  }
}

/** The files of the folder that an update may replace, with their hashes. */
async function currentFiles(folder, entries) {
  const files = new Map();
  const tops = new Set(entries.map((entry) => entry.split('/')[0]));
  const visit = async (directory, prefix) => {
    for await (const [name, handle] of directory.entries()) {
      const path = prefix + name;
      if (!prefix && !tops.has(name)) continue;
      if (handle.kind === 'directory') await visit(handle, `${path}/`);
      else if (isPackaged(path, entries)) files.set(path, await blobSha(await (await handle.getFile()).arrayBuffer()));
    }
  };
  await visit(folder, '');
  return files;
}

// ---------------------------------------------------------------------------
// GitHub

async function get(url) {
  const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache' });
  if (!response.ok) throw new Error(`GitHub: ${response.status}`);
  return response;
}

/** Everything is downloaded and checked before the first file is written. */
async function download(version, paths, wanted, onProgress) {
  const contents = new Map();
  const queue = [...paths];
  let failed = false;
  const next = async () => {
    for (let path = queue.shift(); path && !failed; path = queue.shift()) {
      const bytes = await (await get(fileUrl(version, path))).arrayBuffer();
      if ((await blobSha(bytes)) !== wanted.get(path)) throw new Error(path);
      contents.set(path, bytes);
      // The others may still be on their way when one fails: they no longer count.
      if (!failed) onProgress((100 * contents.size) / paths.length);
    }
  };
  try {
    await Promise.all(Array.from({ length: DOWNLOADS }, next));
  } catch (err) {
    failed = true;
    throw err;
  }
  return contents;
}

// ---------------------------------------------------------------------------

function show(text, { hint = '', error = false, version = null, button = false } = {}) {
  $('update').hidden = false;
  $('update').classList.toggle('error', error);
  $('update-text').textContent = text;
  $('update-hint').textContent = hint;
  $('update-notes').hidden = !version;
  if (version) $('update-notes').href = notesUrl(version);
  $('update-button').hidden = !button;
}

/** The folder, with the right to write in it; null when the user changes their mind. */
async function askFolder(saved) {
  try {
    if (!saved) return await showDirectoryPicker({ id: 'extension', mode: 'readwrite' });
    return (await saved.requestPermission({ mode: 'readwrite' })) === 'granted' ? saved : null;
  } catch (err) {
    if (err.name === 'AbortError') return null;
    throw err;
  }
}

async function update(version, folder) {
  const [tree, script] = await Promise.all([
    get(treeUrl(version)).then((response) => response.json()),
    get(fileUrl(version, 'scripts/build.sh')).then((response) => response.text()),
  ]);
  const entries = packagedEntries(script);
  const wanted = packagedFiles(tree, entries);
  const { write, remove } = planUpdate(await currentFiles(folder, entries), wanted);
  const contents = await download(version, write, wanted, (percent) =>
    show(t('updWorking', version, formatPercent(percent)), { version }),
  );
  if (JSON.parse(new TextDecoder().decode(contents.get('manifest.json'))).version !== version) {
    throw new Error('manifest.json');
  }
  // The manifest is the last of the list, once nothing old is left.
  for (const path of write.slice(0, -1)) await writeFile(folder, path, contents.get(path));
  for (const path of remove) await removeFile(folder, path);
  await writeFile(folder, 'manifest.json', contents.get('manifest.json'));
}

/** Shows the button when a newer release exists; says nothing when GitHub doesn't answer. */
export async function wireUpdate() {
  const installed = chrome.runtime.getManifest().version;
  const { updated } = await chrome.storage.local.get('updated');
  if (updated) {
    await chrome.storage.local.remove('updated');
    if (updated === installed) show(t('updDone', installed), { version: installed });
  }

  const release = await get(LATEST_URL).then((response) => response.json()).catch(() => null);
  const version = versionOf(release?.tag_name);
  if (!version) return;
  if (!isNewer(version, installed)) {
    $('up-to-date').hidden = false;
    return;
  }

  // Without the folder picker (Brave turns it off), the release's page has the zip.
  const possible = 'showDirectoryPicker' in window;
  let folder = possible ? await savedFolder().catch(() => null) : null;
  const offer = (hint = '', error = false) =>
    show(t('updAvailable', version), { hint: hint || (folder || !possible ? '' : t('updPick')), error, version, button: possible });
  offer();

  $('update-button').addEventListener('click', async () => {
    $('update-button').disabled = true;
    try {
      // First, while the click still counts as the user's.
      const picked = await askFolder(folder);
      if (!picked) return offer();
      if (await has(picked, '.git')) return offer(t('updClone'), true);
      if (!(await isOwnFolder(picked))) {
        folder = null;
        await forgetFolder();
        return offer(t('updWrongFolder'), true);
      }
      folder = picked;
      await saveFolder(picked);
      show(t('updWorking', version, formatPercent(0)), { version });
      await update(version, picked);
      // The restart closes this page; background.js opens it again.
      await chrome.storage.local.set({ updated: version });
      chrome.runtime.reload();
    } catch (err) {
      console.error(err);
      // The folder was moved or deleted since: ask for it again.
      if (err.name === 'NotFoundError') {
        folder = null;
        await forgetFolder();
        offer(t('updWrongFolder'), true);
      } else offer(t('updFailed', err.message), true);
    } finally {
      $('update-button').disabled = false;
    }
  });
}
