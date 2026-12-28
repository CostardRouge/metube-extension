// Run with: node --test
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('manifest.json', root), 'utf8'));

test('version is valid for Chrome: 1 to 4 integers (0-65535), no leading zeros', () => {
  assert.match(manifest.version, /^(0|[1-9]\d*)(\.(0|[1-9]\d*)){0,3}$/);
  for (const part of manifest.version.split('.')) {
    assert.ok(Number(part) <= 65535, manifest.version);
  }
});

test("manifest.json carries package.json's version, the one CHANGELOG.md releases", () => {
  const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
  assert.equal(manifest.version, pkg.version);
  // Semantic Versioning without a pre-release: Chrome refuses "1.2.0-beta".
  assert.match(pkg.version, /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
});

test('files referenced by the manifest exist', () => {
  const files = [
    manifest.background.service_worker,
    manifest.action.default_popup,
    manifest.options_ui.page,
    ...Object.values(manifest.icons),
    ...Object.values(manifest.action.default_icon),
    ...manifest.web_accessible_resources.flatMap((entry) => entry.resources),
    ...manifest.content_scripts.flatMap((entry) => entry.js),
    // Injected with chrome.scripting, so not listed in the manifest itself.
    'content/overlay-host.js',
    'vendor/media-chrome/index.js',
    'vendor/media-chrome/lang/fr.js',
    // Loaded by ui/base.css.
    'vendor/archivo/archivo-latin.woff2',
  ];
  for (const file of files) {
    assert.ok(existsSync(new URL(file, root)), file);
  }
});

test('the overlay page is only exposed to YouTube', () => {
  for (const entry of manifest.web_accessible_resources) {
    assert.deepEqual(entry.matches, ['https://*.youtube.com/*']);
  }
});

test('the quick button runs on YouTube only, and asks for no new permission', () => {
  const [entry, ...others] = manifest.content_scripts;
  assert.deepEqual(others, []);
  for (const pattern of entry.matches) assert.match(pattern, /^https:\/\/(www|m)\.youtube\.com\/\*$/);
  assert.deepEqual([...manifest.permissions].sort(), [
    'activeTab',
    'contextMenus',
    'declarativeNetRequestWithHostAccess',
    'notifications',
    'scripting',
    'storage',
  ]);
});

test('build script packages every folder the extension loads from', () => {
  const build = readFileSync(new URL('scripts/build.sh', root), 'utf8');
  const files = build.match(/^FILES=\((.*)\)$/m)[1].split(/\s+/);
  for (const dir of ['_locales', 'sw', 'lib', 'content', 'overlay', 'vendor', 'options', 'popup', 'ui']) {
    assert.ok(files.includes(dir), `scripts/build.sh FILES is missing ${dir}`);
  }
});
