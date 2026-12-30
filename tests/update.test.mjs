// Run with: node --test
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { blobSha, fileUrl, isNewer, isPackaged, packagedEntries, packagedFiles, planUpdate, versionOf } from '../lib/update.js';

const root = new URL('../', import.meta.url);
const build = readFileSync(new URL('scripts/build.sh', root), 'utf8');

test('versions compare as numbers, and only a release tag is one', () => {
  assert.ok(isNewer('5.10.0', '5.9.3'));
  assert.ok(isNewer('6.0.0', '5.9.9'));
  assert.ok(!isNewer('5.3.0', '5.3.0'));
  assert.ok(!isNewer('5.3.0', '5.4.0'));
  assert.equal(versionOf('v5.4.0'), '5.4.0');
  for (const tag of ['v4', '5.4.0', 'v5.4.0-beta', 'v5.4.0/../x', undefined]) assert.equal(versionOf(tag), null);
});

test("an update brings what scripts/build.sh packages, and nothing of the repository's own", () => {
  const entries = packagedEntries(build);
  for (const path of ['manifest.json', 'LICENSE', 'background.js', 'sw/send.js', '_locales/fr/messages.json', 'icons/icon-16.png']) {
    assert.ok(isPackaged(path, entries), path);
  }
  for (const path of ['icons/icon.svg', 'icons/old/icon.png', 'docs/index.html', 'package.json', 'swim.js', 'tests/update.test.mjs']) {
    assert.ok(!isPackaged(path, entries), path);
  }
  assert.throws(() => packagedEntries('#!/bin/sh'));
});

test("a file's hash is git's", async () => {
  const expected = execFileSync('git', ['hash-object', 'LICENSE'], { cwd: root, encoding: 'utf8' }).trim();
  assert.equal(await blobSha(readFileSync(new URL('LICENSE', root))), expected);
});

test('only what changed is written, what the release dropped goes, the manifest is last', () => {
  const tree = {
    truncated: false,
    tree: [
      { type: 'blob', path: 'manifest.json', sha: 'm2' },
      { type: 'tree', path: 'sw', sha: 't' },
      { type: 'blob', path: 'sw/new.js', sha: 'n' },
      { type: 'blob', path: 'sw/same.js', sha: 's' },
      { type: 'blob', path: 'README.md', sha: 'r' },
    ],
  };
  const wanted = packagedFiles(tree, ['manifest.json', 'sw']);
  assert.deepEqual([...wanted.keys()], ['manifest.json', 'sw/new.js', 'sw/same.js']);
  const current = new Map([['manifest.json', 'm1'], ['sw/same.js', 's'], ['sw/old.js', 'o']]);
  assert.deepEqual(planUpdate(current, wanted), { write: ['sw/new.js', 'manifest.json'], remove: ['sw/old.js'] });
  assert.throws(() => packagedFiles({ ...tree, truncated: true }, ['sw']));
});

test('file addresses carry the tag and are escaped', () => {
  assert.equal(
    fileUrl('5.4.0', 'vendor/a b/x#.js'),
    'https://raw.githubusercontent.com/CostardRouge/metube-extension/v5.4.0/vendor/a%20b/x%23.js',
  );
});
