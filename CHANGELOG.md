# Changelog

What each release of MeTube Sender brings to the people who use it. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html); `.github/workflows/release.yml` turns each section into a
tag and a GitHub Release once it reaches `main`, with the extension's zip attached (COMMON-PROJECT-SPEC C13). Written
in English, like the code, though the extension speaks other languages. Codenames are birds, in alphabetical order.

1.0.0 to 4.0.0 were added after the fact. They are the four releases first published as `v1` to `v4`, with Chrome's
one-number versions: the same commits and the same numbers Chrome showed (`4` is `4.0.0` to Chrome).

## [Unreleased]

## [5.4.0] - 2026-12-30 — Lark

### Added

- The settings say when a new version is out, and an **Update** button installs it: choose the extension's folder the
  first time, and the extension replaces its files and restarts, settings kept. No new permission.
- One command updates the extension's folder to the latest release, on macOS and Linux: it downloads it, checks it and
  replaces the files. The README and the website give it.

## [5.3.0] - 2026-12-30 — Kestrel

### Added

- Six more languages: German, Spanish, Italian, Brazilian Portuguese, Japanese and Simplified Chinese, beside English and
  French, in the whole extension and on its website.
- The settings choose the extension's language, with the globe at the top of the page. By default it still follows Chrome.

## [5.2.0] - 2026-12-30 — Jay

### Added

- A GitHub icon at the top of the popup and of the settings opens the project's page, and the foot of the settings links
  to all the versions: with no store to update the extension, that is where a new one is found.

### Removed

- The website and the README cover Chrome only: what they said about Arc is gone.

## [5.1.0] - 2026-12-29 — Ibis

### Changed

- A new icon, an arrow that is also a play button, and a new accent colour: coral on black and light grey, in place of
  the yellow, everywhere in the extension.
- The download button sits right in the thumbnail's corner and takes its rounding there; its light outline and the
  coloured edge of its menu are gone. On the video you are watching, it is rounded like YouTube's own buttons.
- A new player: the picture takes the whole window, with its title, a timeline across it and large round buttons, which
  leave it when you stop moving the mouse. Ten seconds back and forward, the speed and the subtitles each have their own
  button. The line of keyboard shortcuts under the picture is gone; the shortcuts work as before. Its text no longer
  shows in English for an instant.
- The player opens without the thin edge and the shadow that glowed around the picture.
- A new website: the extension as it really looks, in captures and a short recording of a video sent, followed and
  played, in the look of the extension itself. It credits MeTube and its author, alexta69, where it shows how to set
  the server up, in its legal notice and at its foot.

## [5.0.0] - 2026-12-28 — Heron

### Added

- A download button on YouTube's videos: hover a thumbnail and click it, and the video goes to MeTube in your format;
  its arrow offers the audio and the subtitles. It then shows the progress, and becomes "Play" once MeTube has the
  video, to watch it right there. The video you are watching has the same button, in its control bar or under it.
- The YouTube tab's title shows a download's progress, then that it is done, so you can follow it from another tab.
- A click on the extension's icon can download the tab's video at once instead of opening the popup.
- FLAC and WAV can be your usual audio format.

### Changed

- A new look, yellow and black, for the settings, the popup and the player.
- New settings page: your formats at the top, then one tab per place where the extension acts (thumbnails, player,
  right-click, icon, browser tab, connection), each with a live preview. Everything is saved as you change it; Connect
  replaces Save and Test connection.
- One set of formats for everything: the buttons, the popup, the right-click menu and the shortcut. Settings from
  earlier versions are carried over.
- The popup starts with the current video (download, audio, subtitles, play), shows what MeTube is working on, and
  keeps the page's other videos in a list to open.
- One right-click menu: your formats first, everything else under "Other qualities".

### Removed

- The menu's three layouts, its choice of places and its choice of listed qualities; subtitles in VTT or TXT (they are
  SRT now); the 240p and "Worst" qualities (360p takes their place); audio as the default kind of download (it has its
  own button and entries).

## [4.3.0] - 2026-11-20 — Gannet

### Added

- A MeTube behind Cloudflare Access works again: the settings take a Cloudflare Access service token (client ID and
  secret), sent with every request and with the player's video, since the extension cannot sign in on Access's page.
  The README says how to create the token and the *Service Auth* policy that accepts it.
- The website counts its visits anonymously, with the publisher's self-hosted Umami: no cookie, nothing that names
  you. It loads nothing when your browser sends Do Not Track or Global Privacy Control, and a switch in its legal
  notice turns counting off. The extension itself still measures nothing.

### Fixed

- When a sign-in page answers in MeTube's place (Cloudflare Access, Authelia…), the extension now says so instead of
  "Can't reach … (Failed to fetch)".

## [4.2.0] - 2026-10-22 — Finch

### Added

- The website carries its full icon set and a web manifest: saved to a phone's home screen, it shows the MeTube
  Sender icon instead of a screenshot of the page.
- The website ends with a legal notice: who publishes it, who hosts it, what it measures (nothing) and under which
  licences the extension and the page are published.
- The website publishes an `llms.txt`: a plain-text summary of the extension, how to install it and the permissions
  it asks, with links to each section of the site, the releases and the source, for AI assistants and search tools.

### Changed

- The website serves its font itself instead of loading it from Google Fonts: opening the page no longer contacts a
  third party.

## [4.1.0] - 2026-10-17 — Egret

### Added

- The settings page shows the version you are running, so you can tell which release is loaded.
- The extension is open source under the MIT license, and the license ships in the release zip.

### Fixed

- Opening the player no longer makes Chrome log a warning about fullscreen on the YouTube page.

## [4.0.0] - 2026-10-01 — Dove
<!-- commit: 6d99e18a656b65afe067ecef51bd987705c3f3f7 -->

### Added

- A French version: menus, popup, settings, player, notifications and errors follow the browser's language, French or
  English, with numbers, sizes and subtitle language names written the French way.
- Double-click the picture in the player to enter or leave fullscreen, like on YouTube.
- A website, in English and French, with the install guide for Chrome and Arc, the documentation, the MeTube server
  setup and an animated demo: <https://costardrouge.github.io/metube-extension/>.

## [3.0.0] - 2026-09-30 — Cardinal
<!-- commit: 8299f43169c02cb0f4a949deb61afcba2b967b60 -->

### Added

- A right-click menu you can shape: one MeTube entry with video qualities, audio formats and subtitle-only downloads,
  in three layouts (defaults in one click with the rest under "More…", flat, or one submenu per block), previewed live
  in the settings.
- A menu on the extension's icon: play here, download the tab's video, audio or subtitles, open MeTube, settings.
- Delete a download from the player, with the trash button or the Delete key, after a confirmation.
- An end screen when a video finishes: delete it, watch it again, or keep it.

## [2.0.0] - 2026-09-29 — Bluebird
<!-- commit: c0671a645c3e5152a0cd5be91998e99a794ae912 -->

### Added

- Watch MeTube's copy right on YouTube: Alt+Shift+M, or Play in the popup, opens a player over the video page. It
  resumes where you were, shows the progress of a download still running, and adds the video to MeTube if it is not
  there yet.
- The player has speeds from 0.5× to 2×, subtitles, picture-in-picture, fullscreen and keyboard shortcuts.
- A setting for the subtitle languages the player looks for.

## [1.0.0] - 2026-09-29 — Albatross
<!-- commit: e48d717c64d2d22e64ffec394b83c785d2d14205 -->

### Added

- Send YouTube videos, shorts and playlists to your self-hosted MeTube from the right-click menu: a link, the YouTube
  links in a selection, or the page, with an "Audio only" choice.
- A popup that lists the YouTube videos on the current tab, to tick and send in one go.
- A settings page: your MeTube's address, its login if it sits behind basic auth, the default type, format, quality
  and folder, and a button to test the connection.
- A badge and optional notifications say whether a send worked, with a clear reason when it did not.
- Works in Chrome and Arc, installed from the release zip.
