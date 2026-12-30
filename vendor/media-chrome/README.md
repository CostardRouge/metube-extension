# Media Chrome (vendored)

- Package: [media-chrome](https://www.npmjs.com/package/media-chrome) 4.19.3, MIT license (see `LICENSE`).
- Files: the package's ES modules (`dist/`), unmodified except that their source-map comments are
  removed. Only the files reachable from the entry points the player uses are kept:
  - `index.js` (the elements),
  - `menu/index.js` (the settings, captions and speed menus),
  - `lang/de.js`, `es.js`, `fr.js`, `pt.js`, `zh-CN.js` (the translations of Media Chrome's own labels). It has none in
    Italian nor Japanese: `overlay/lang/` holds ours.
- No bare imports, no dependencies, and nothing is loaded remotely, as Manifest V3 requires.
- `overlay/media-chrome.js` loads it in the extension's language.

To update: `npm pack media-chrome@<version>`, then copy the files reachable from those entry
points (follow the relative `import`s), drop the `//# sourceMappingURL` lines, and bump the
version here.
