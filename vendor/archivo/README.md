# Archivo (vendored)

The typeface of the extension's pages (settings, popup, player): the Latin subset of
[Archivo](https://github.com/Omnibus-Type/Archivo), variable in weight and width, unmodified, under the
SIL Open Font License 1.1 (see `LICENSE`).

- `archivo-latin.woff2` is `files/archivo-latin-standard-normal.woff2` of the npm package
  `@fontsource-variable/archivo` 6.0.1, declared in `ui/base.css`.
- It ships with the extension rather than being loaded from a font service: the extension loads nothing
  from the network but MeTube and the current video's thumbnail. On YouTube's own pages the buttons use
  the page's font, so no file of the extension is exposed to them.

To update: `npm pack @fontsource-variable/archivo@<version>`, copy that file and `LICENSE`, and bump the
version here.
