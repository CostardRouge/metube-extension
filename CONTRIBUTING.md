# Working on MeTube Sender

It's plain JavaScript, HTML and CSS with no build step: load the folder as-is. Its one library,
[Media Chrome](https://github.com/muxinc/media-chrome) for the player, and its font, Archivo, are
included in `vendor/` (Manifest V3 doesn't allow loading code from the internet).

## Development

```
manifest.json
background.js            service worker entry: registers listeners, routes messages
sw/menus.js              right-click menus: built from the settings, click handling
sw/send.js               sending links to MeTube
sw/status.js             what MeTube is doing with a video: queued, progress, playable
sw/pages.js              answers the buttons on YouTube's pages
sw/broadcast.js          tells the YouTube tabs what changed
sw/popup.js, sw/icon.js  answers the popup; what a click on the icon does
sw/feedback.js           badge, notifications, last result
sw/overlay.js            opening the player; its lookup/add/probe/subtitle/delete requests
sw/auth-rule.js          declarativeNetRequest rule adding Authorization to the player's media
sw/settings.js           settings check shared by the above
lib/config.js            settings, defaults, and carrying older versions' settings over
lib/formats.js           the formats: catalog, your choices, the /add options they become
lib/i18n.js              messages (chrome.i18n), plurals, number and language name formatting
lib/menu.js              the chrome.contextMenus items, built from the settings
lib/metube.js            MeTube API client (/add, /delete, /history, /version, files), errors
lib/history.js           finding a video in /history; file and subtitle URLs
lib/youtube.js           YouTube URL detection and normalization
content/youtube.js       on YouTube: places the buttons, follows downloads, the tab's title
content/quick-button.js  the button itself, with its menu (also used by the settings' preview)
content/page-model.js    its pure logic: video IDs, states, titles
content/overlay-host.js  injected into YouTube on demand: the overlay iframe, pause, navigation
overlay/                 the player page shown in that iframe
vendor/media-chrome/     Media Chrome 4.19.3 (MIT), unmodified ES modules, see its README
_locales/                the messages, one folder per language (English by default)
vendor/archivo/          the Archivo font (SIL Open Font License), see its README
popup/                   toolbar popup: current video, queue, the page's other videos
options/                 settings page: tabs, live previews (preview.js, art.js), the Update button (update.js)
ui/base.css              shared look, light (popup, settings) and dark (player)
icons/                   icon.svg source and PNG sizes
tests/                   unit tests: URL handling, history matching, settings, menus, YouTube page logic, messages, the manifest, the website
docs/                    the website (GitHub Pages): index.html, site.css, site.js, i18n.js, llms.txt, shots/
scripts/build.sh       packages the extension into dist/metube-sender-<version>.zip
scripts/update.sh      updates a folder loaded in Chrome to the latest release
scripts/icons.mjs      draws the PNG icons (icons/ and docs/) from their SVG sources (sharp, installed on the spot)
scripts/site-shots/    takes the website's captures and demo video from the running extension, and the README's pictures
CHANGELOG.md           what each release brings; package.json holds the version (no dependencies)
.github/release.mjs    checks CHANGELOG.md against the version, makes the tags and releases
.github/workflows/     CI (tests + build), release, the website's deployment, and the project's register report
CLAUDE.md, MEMORY.md     instructions and long-term memory for coding agents (topic files in memory/)
```

Lint, run the tests (Node 22 or newer; `.nvmrc` says 26, what CI uses; no dependencies to
install — the linter is fetched by `npx`), then build the zip:

```sh
npx --yes @biomejs/biome@2.5.15 lint .   # Biome's recommended rules, see biome.json
node --test
scripts/build.sh          # version from manifest.json (the same as package.json's)
scripts/build.sh 1.2.0    # or a given version, written into the zip's manifest.json
```

The **CI** workflow runs all three on every pull request and every push to `main`. The zip it
builds is attached to the workflow run for 14 days, so you can try a change before it's released.

## Website

`docs/` holds the project's website: one page in the extension's eight languages, with the install guide, the
documentation, real captures of the extension, a recording of it running, and a legal notice. Like the extension, it's plain HTML, CSS and
JavaScript with no build step. To preview it, serve the folder with any static server (ES modules
don't load from `file://`):

```sh
python3 -m http.server -d docs 8000   # then open http://localhost:8000/?lang=fr
```

English texts live in `docs/index.html` (`data-i18n` attributes), the other languages in `docs/lang/<code>.js`;
`tests/site.test.mjs` checks that they all match. `docs/llms.txt` is a hand-written, plain-text
summary of the extension for AI assistants ([llmstxt.org](https://llmstxt.org)), linking the
page's sections, the releases and the repository; the same test checks its shape and that every
link it gives lands on a section, a file or a page that exists, so rename a section there too. The page's icons (`docs/*.png` and
`docs/manifest.webmanifest`) are drawn from `docs/icon.svg`, `icon-apple.svg` and
`icon-maskable.svg` by `scripts/icons.mjs` (`npm i --no-save sharp && node scripts/icons.mjs`);
after changing a source, run it and commit the PNGs — the tests check their sizes. The page's font,
Archivo, the extension's own, is served from `docs/fonts/` (one variable woff2 file with its SIL Open Font
License), so a visit loads nothing from a font service.

The captures (`docs/shots/<language>/`, and `docs/og.png`) are taken by `scripts/site-shots/shoot.sh`: it
runs the extension of this repository in Chromium, in every language, against a stand-in YouTube page and a
stand-in MeTube, both local. Run it after a change to what the extension shows, look at the result and commit it
(it needs Playwright, ffmpeg, openssl, Python with Pillow, and Chinese and Japanese fonts; none is a dependency). The videos on the captures are
[Blender's open films](https://video.blender.org), under Creative Commons Attribution, credited in the page's legal
notice.

The page counts its visits — never the extension — with the
owner's self-hosted Umami at `insight.steevepommier.com` (`docs/audience.js`, the one home of the site's id): no
cookie, no event, only on `costardrouge.github.io`, and nothing is loaded for a browser that sends Do Not Track or
Global Privacy Control or that switched counting off with the button in the legal notice (Umami's own
`umami.disabled` key). An empty `websiteId` in that file turns measurement off; `tests/audience.test.mjs` holds the
legal notice to the code. The **Pages** workflow deploys `docs/` whenever
it changes on `main` (its first run turns GitHub Pages on for the repository, with **GitHub
Actions** as the source). The site lives at <https://costardrouge.github.io/metube-extension/>.

## Releasing

The version lives in `package.json` (and the same in `manifest.json`, which the tests check), in
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). [`CHANGELOG.md`](CHANGELOG.md) says
what each release brings; every pull request that changes what users get adds its lines under
`## [Unreleased]`.

A release is a pull request of its own: it moves those lines under a new
`## [x.y.z] - YYYY-MM-DD — Codename` heading (a bird, in alphabetical order) and sets the same
version in `package.json` and `manifest.json`. Check it before pushing:

```sh
node .github/release.mjs check
```

Once it's merged, the **Release** workflow tags the merge commit `vx.y.z`, publishes a GitHub
release whose notes are that changelog section, then builds `metube-sender-x.y.z.zip` from the
tag and attaches it with its SHA-256 checksum. Merging a pull request that doesn't change the
version publishes nothing. On every pull request, the same workflow refuses a changelog that
disagrees with `package.json` or breaks its shape.

Don't push tags or draft releases by hand: nothing would hold them to the changelog, and a tag
pushed by hand no longer builds anything. If a run fails, fix the cause on `main`, then use **Run
workflow** on the Release workflow: it publishes what is missing and attaches the zips that are
missing, without touching what already exists.

Chrome accepts 1 to 4 numbers separated by dots, so a pre-release such as `1.2.0-beta` can't be
an extension version. The releases `v1` to `v4` came before this scheme; the changelog lists them
as 1.0.0 to 4.0.0, the same builds.

## Adding a language

The texts live in `_locales/<language>/messages.json`. To add a language, copy `_locales/en/` to its code
(`nl`, `zh_TW`…), translate the `message` values, and add it to `LANGUAGES` in `lib/i18n.js` and to the player's labels in
`overlay/media-chrome.js`: Media Chrome's own when it has them (`vendor/media-chrome/lang/`), ours in `overlay/lang/`
otherwise. The website has the same languages (`docs/i18n.js`, `docs/lang/`). The tests check that every language has the
same messages, placeholders and markup. Corrections from native speakers are welcome, as an issue or a pull request.
