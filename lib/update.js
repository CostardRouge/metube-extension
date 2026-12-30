// Updating from a GitHub release: which version is the latest, which files it
// brings and whether they are the right ones. Pure; options/update.js does it.

export const REPO = 'CostardRouge/metube-extension';
export const LATEST_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
export const treeUrl = (version) => `https://api.github.com/repos/${REPO}/git/trees/v${version}?recursive=1`;
export const fileUrl = (version, path) =>
  `https://raw.githubusercontent.com/${REPO}/v${version}/${path.split('/').map(encodeURIComponent).join('/')}`;
export const notesUrl = (version) => `https://github.com/${REPO}/releases/tag/v${version}`;

/** "v5.4.0" → "5.4.0"; null for anything else than a release's tag. */
export function versionOf(tag) {
  return /^v(\d+\.\d+\.\d+)$/.exec(tag ?? '')?.[1] ?? null;
}

/** Is version `a` newer than `b`? */
export function isNewer(a, b) {
  const [left, right] = [a, b].map((version) => version.split('.').map(Number));
  for (let i = 0; i < Math.max(left.length, right.length); i += 1) {
    const difference = (left[i] ?? 0) - (right[i] ?? 0);
    if (difference) return difference > 0;
  }
  return false;
}

/** What a release's zip holds, as its own scripts/build.sh lists it (FILES). */
export function packagedEntries(buildScript) {
  const entries = /^FILES=\((.*)\)$/m.exec(buildScript)?.[1].trim().split(/\s+/) ?? [];
  if (!entries.includes('manifest.json')) throw new Error('scripts/build.sh: FILES');
  return entries;
}

/** Is `path` one of these entries, inside one of them, or matched by "icons/*.png"? */
export function isPackaged(path, entries) {
  return entries.some((entry) => {
    const [before, after] = entry.split('*');
    if (after === undefined) return path === entry || path.startsWith(`${entry}/`);
    const name = path.slice(before.length);
    return path.startsWith(before) && name.endsWith(after) && !name.includes('/');
  });
}

/** The release's files, from GitHub's tree: path → git's own hash of the content. */
export function packagedFiles(tree, entries) {
  if (tree.truncated) throw new Error('GitHub: truncated tree');
  const files = tree.tree.filter(({ type, path }) => type === 'blob' && isPackaged(path, entries));
  return new Map(files.map(({ path, sha }) => [path, sha]));
}

/** Git's hash of a file's content, the one GitHub's tree gives. */
export async function blobSha(bytes) {
  const head = new TextEncoder().encode(`blob ${bytes.byteLength}\0`);
  const blob = new Uint8Array(head.length + bytes.byteLength);
  blob.set(head);
  blob.set(new Uint8Array(bytes), head.length);
  const digest = await crypto.subtle.digest('SHA-1', blob);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * From the folder's files to the release's: what to write and what to remove.
 * The manifest is written last: until then the folder still says the previous
 * version, so an update cut short can be run again.
 */
export function planUpdate(current, wanted) {
  const write = [...wanted.keys()].filter((path) => current.get(path) !== wanted.get(path) && path !== 'manifest.json');
  return { write: [...write, 'manifest.json'], remove: [...current.keys()].filter((path) => !wanted.has(path)) };
}
