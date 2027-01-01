# MeTube Sender: the guide

Everything the extension does and every setting, in detail. For a quick look, start with the [README](README.md);
the same guide, in eight languages and with pictures, is on the
[website](https://costardrouge.github.io/metube-extension/#install).

- [Features](#features)
- [Install](#install), [keyboard shortcut](#keyboard-shortcut), [updating](#updating)
- [Configure](#configure)
- [Right-click menu](#right-click-menu)
- [Player on YouTube](#player-on-youtube), [deleting a video](#deleting-a-video)
- [MeTube server setup](#metube-server-setup-for-the-player), [Cloudflare Access](#metube-behind-cloudflare-access)
- [How MeTube treats some links](#how-metube-treats-some-links)
- [Troubleshooting](#troubleshooting)
- [Permissions](#permissions)
- [Languages](#languages)

## Features

- **Download button on YouTube's videos**: hover a thumbnail (home, search, channels, suggested
  videos…) and click the coral button: the video goes to MeTube in your format. The arrow beside
  it offers the other qualities, audio and subtitles. The button then shows the progress, and
  becomes **Play** once MeTube has the video. The video you're watching has the same button in its
  control bar (or under it, see [Configure](#configure)).
- **Progress in the tab's title**: `↓ 42% · …` while a download runs, `✓ …` when it's done, so you
  can follow it from another tab. The original title comes back afterwards.
- **Popup** (toolbar button): the current video with **Download**, audio, subtitles and **Play
  here**; what MeTube is working on; and the other YouTube videos, shorts and playlists linked from
  the page, embedded players included: **Choose** opens the list, where you tick the ones to send
  (**All**/**None**, or shift-click to select a range). A setting makes a click on the icon
  download at once instead of opening the popup.
- **Right-click menu** (one **MeTube** entry), on any site: a link, the page (or a YouTube player
  embedded in it), or every YouTube link in a text selection. See
  [Right-click menu](#right-click-menu).
- **Extension icon menu**: right-click the toolbar icon to play, download (video, audio,
  subtitles) or open MeTube for the current tab, or reach the settings.
- **Feedback**: the toolbar badge shows how many links were sent. A red **!** means something
  failed; open the popup to see why. When the browser displays notifications, you also get one.
- **Clean URLs**: YouTube links are cut down to `v`, `list` and `t`, so tracking parameters such
  as `si`, `pp`, `feature` and `index` are removed. `youtu.be/…`, `m.youtube.com`, `/live/…` and
  `/embed/…` links become the standard `https://www.youtube.com/watch?v=…` form. Links from other
  sites are sent unchanged, since MeTube supports everything yt-dlp does.
- **Player on YouTube**: **Play** on a thumbnail, or **Alt+Shift+M** on a video page, plays MeTube's
  copy in an overlay; delete it from MeTube once watched. See
  [Player on YouTube](#player-on-youtube).
- **Eight languages**: English, German, Spanish, French, Italian, Brazilian Portuguese, Japanese and Simplified
  Chinese. The extension follows the browser, or the language chosen in its settings. See [Languages](#languages).

## Install

First, download `metube-sender-<version>.zip` from the latest
[release](https://github.com/CostardRouge/metube-extension/releases/latest) and unzip it into a
folder you'll keep. To run the unreleased code instead, clone this repository.

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the folder that contains `manifest.json`.
4. The settings page opens. Configure it as described in [Configure](#configure).
5. Optional: click the puzzle icon in the toolbar and pin **MeTube Sender** so its badge is always
   visible.

### Keyboard shortcut

The player's shortcut is **Alt+Shift+M** (**Option+Shift+M** on a Mac). To change it, or to set it
if another extension already uses that key, open `chrome://extensions/shortcuts` and edit **Play
the current YouTube video from MeTube**.

The **Player** tab of the settings shows the current shortcut, and its **Change** button opens that page.

### Updating

The settings page says when a new version is out. Click **Update**: the first time, Chrome asks for the
extension's folder (the one you loaded) and for the right to edit it. The extension downloads the files
that changed, checks each one, replaces them and restarts, with your settings. The next times,
the folder is remembered and only Chrome's question remains (**Allow on every visit** ends it).

By hand, unzip the new release into the same folder, replacing its files (or pull the new code), then
click the reload icon on the extension's card in `chrome://extensions`. Don't load it from a
different folder: the browser would install it as a second extension, without your settings.

On macOS or Linux, one command does it too. Put your folder's path at the end, then click the reload icon:

```bash
curl -fsSL https://raw.githubusercontent.com/CostardRouge/metube-extension/main/scripts/update.sh | bash -s -- ~/metube-sender
```

The button and the command both leave the folder untouched when it holds another extension or is a clone of this repository.
Chrome updates by itself only what comes from its store or from a company's policy, so a click is always needed.

The GitHub icon, at the top of the popup and of the settings, opens this repository, and the foot of
the settings shows your version and links to all the [releases](https://github.com/CostardRouge/metube-extension/releases).

## Configure

The settings page has your formats at the top, then one tab per place where the extension acts, each
with a live preview. Everything is saved as you change it; only the connection has a button.

**Your formats**, used by every button, menu entry and shortcut:

| Setting | Description |
| --- | --- |
| **Video** | Quality: Best, 2160p, 1440p, 1080p, 720p, 480p or 360p. Format: MP4 or any. |
| **Audio** | M4A (best, or 192 kbps), MP3 (320, 192 or 128 kbps), Opus, FLAC or WAV. |
| **Subtitles** | Language codes, comma-separated (default `fr, en`). The same ones are downloaded and looked for by the player, so they must match the `subtitleslangs` MeTube downloads (see below). |
| **Folder** | Optional sub-folder of MeTube's download directory. MeTube must run with `CUSTOM_DIRS=true`, plus `CREATE_CUSTOM_DIRS=true` if the folder doesn't exist yet. |

**The tabs**:

| Tab | What it sets |
| --- | --- |
| **Thumbnails** | The button on thumbnails: on or off, which corner, on hover or always. A video on its way or already in MeTube always shows it. |
| **Player** | The button on the video you're watching: in the control bar, under the video, or none. The player's shortcut. **Offer to delete at the end**, on by default: see [Deleting a video](#deleting-a-video). |
| **Right-click** | Whether **MeTube** is in the right-click menu, and what it offers: video, audio, subtitles, **Play here**. |
| **Icon** | What a click on the extension's icon does: open the popup, or download the tab's video at once. |
| **Browser tab** | Progress in the YouTube tab's title, on or off. |
| **Connection** | **MeTube address**, e.g. `https://metube.example.com`. If MeTube runs under a path prefix (`URL_PREFIX`), include it: `https://example.com/metube`. |
| | **Protection: Password**: a username and password, sent as `Authorization: Basic …` with every request, e.g. for Traefik `basicAuth`. |
| | **Protection: Cloudflare Access**: a service token's client ID and secret, sent as `CF-Access-Client-Id` and `CF-Access-Client-Secret` with every request. See [MeTube behind Cloudflare Access](#metube-behind-cloudflare-access). |

When you click **Connect**, the browser asks for permission to access your MeTube host. Click
**Allow**: without it the extension can't reach MeTube. The page then shows the MeTube and yt-dlp
versions it finds, or what went wrong.

All settings, including the password and the Access client secret, are stored in this browser's
extension storage (`chrome.storage.local`). They are never sent anywhere except to your MeTube host.

The foot of the settings page shows the extension's version, to tell which release is loaded
(see the [changelog](CHANGELOG.md)).

## Right-click menu

Right-click a link, a page, selected text, or a YouTube video (second right-click on the player:
the first one opens YouTube's own menu, which extensions can't change). The **MeTube** entry offers
your formats in one click, and everything else one level down:

```
MeTube ›  Video · 1080p · MP4                    ← your formats
          Audio · M4A
          Subtitles · French + English
          Other qualities  › every other video quality, audio format, and each language
          ─────────────
          Play here (Alt+Shift+M)                ← on YouTube video pages
          ─────────────
          Open MeTube
          MeTube settings…
```

The **Right-click** tab of the settings turns each kind on or off, and shows the result. Chrome
places the MeTube entry itself (near **Inspect**): no extension can put it at the very top of the
page menu. The extension icon's menu is the one place where its entries come first.

**Subtitle files.** The subtitles entry asks MeTube for the subtitle files alone, in SRT (`captions`
downloads, one per language): hand-made subtitles when the video has some, YouTube's automatic ones otherwise.

## Player on YouTube

Click **Play** on a thumbnail of a video MeTube already has, or press the shortcut on a
`youtube.com/watch?v=…` page; **Play here** is also in the popup and the right-click menu. The overlay:

1. Pauses YouTube's player and notes where you were.
2. Looks the video up in MeTube's history, by video ID.
3. Then, depending on what it finds:
   - **Already downloaded**: plays the file. If you had watched more than 5 seconds on YouTube,
     it starts from there.
   - **Queued or downloading**: shows the progress (refreshed every 2 seconds) and starts
     playing when the download finishes.
   - **Not in MeTube**: adds it in your format, then shows the progress.
   - **Failed in MeTube**: shows MeTube's error, with **Try again**.

The picture fills the window; the title, the timeline and the buttons sit on it and leave with the
mouse. The buttons: 10 seconds back or forward, play/pause, volume, speed (0.5× to 2×), subtitles
when the video has some, picture-in-picture and fullscreen. Keyboard: **Space** or **K** play/pause, **←/→**
seek 5 seconds, **F** fullscreen, **C** subtitles on/off, **M** mute, **Del** delete, **Esc** close.
Double-click the picture to enter or leave fullscreen, like on YouTube.

Esc (or the shortcut again, or a click outside the video) closes the overlay. YouTube stays paused.
The overlay also closes when you navigate to another page.

The overlay only reads the page's address and the first `<video>` element (to pause it and read
its position). It doesn't depend on YouTube's page structure, so YouTube redesigns shouldn't break
it. The download button finds thumbnails by their links to videos, not by YouTube's own names; only
its place on the player relies on two of YouTube's elements, and when they're missing the button
floats over the video's corner instead. If there's no `<video>` on the page, the overlay still opens and plays from the beginning.

### Deleting a video

The player is for watching a video once, while YouTube streaming is out of reach. Once watched,
the file can go:

- **Trash button** (top right) or **Del**: a confirmation shows the title, quality, size and
  subtitles. **Cancel** is selected, so Enter never deletes by accident.
- **When the video ends** (unless **Offer to delete at the end** is off), the player asks: **Delete
  from MeTube**, **Watch again**, or **Keep and close**. Nothing is deleted without a click.

After deleting, the extension checks whether the file is really gone from the server and says so.
MeTube only erases files when it's set up for it: see below.

### MeTube server setup for the player

**Subtitles.** MeTube only writes subtitle files if yt-dlp is told to. Add this to MeTube's
environment, with the same languages as in the extension's settings:

```
YTDL_OPTIONS={"writesubtitles": true, "writeautomaticsub": true, "subtitleslangs": ["fr","en"], "subtitlesformat": "vtt"}
```

yt-dlp then saves `<video name>.<lang>.vtt` next to each video. For each configured language,
the player loads the matching file if it exists and skips it otherwise. Only videos downloaded
after this change have subtitles.

**HTTPS.** YouTube is an HTTPS page, and browsers won't load `http://` video inside it. MeTube
must be reachable over `https://`, for example through Traefik with a certificate. `localhost`
is the only exception.

**Default download URLs.** The player expects MeTube's standard file URLs:
`{MeTube URL}/download/…`, or `/audio_download/…` for audio-only downloads. If you changed
`PUBLIC_HOST_URL` to serve files from elsewhere, the player won't find them.

**Deleting files.** MeTube's default (`DELETE_FILE_ON_TRASHCAN=false`) only removes the entry
from its list and keeps the file. For the player's delete button to erase files, add:

```
DELETE_FILE_ON_TRASHCAN=ask
```

(`true` also works, but then MeTube's own trash button always erases files too.) With the
default, the player tells you the file was kept.

**One entry per video.** MeTube keeps one history entry per video URL. Downloading the audio or
the subtitles of a video that's already downloaded replaces its entry in MeTube's list (the
video file stays on disk). The player then no longer finds the video and would download it
again. For subtitles to watch with, prefer `YTDL_OPTIONS` above; use the menu's subtitles entry
to get the files themselves.

**Formats.** The browser must be able to play the file. MP4 (H.264/AAC) and WebM play everywhere.
If you get *can't play this file*, set the video format to **MP4** in the extension's
settings.

### MeTube behind Cloudflare Access

Cloudflare Access answers a request without a valid Access session with a redirect to its sign-in
page. A browser tab follows it and you sign in; the extension's requests can't, so they fail (the
extension says *redirected the request*). Give the extension a **service token** instead:

1. In Cloudflare Zero Trust, **Access controls → Service credentials → Service Tokens → Create
   Service Token**. Name it after the extension (e.g. `metube-sender`), pick a duration (a year, then
   renew it). Copy the **Client ID** and the **Client Secret**: the secret is shown only once.
2. Open MeTube's Access application → **Policies → Add a policy**: Action **Service Auth**, Include
   **Service Token** = the token above. Keep the policies that let you sign in from a tab. An
   *Allow* policy does not accept a service token: it has to be *Service Auth*.
3. In the extension's settings, tab **Connection**, choose **Cloudflare Access** and paste them into
   **Client ID** and **Client secret**, then click **Connect**.

The token opens that one Access application and nothing else, and it is revocable from the same
page. Treat it like a password: whoever holds it can add and delete downloads in your MeTube.
Don't replace it with a *Bypass* policy on MeTube's API paths: that would open `/add` to anyone.

### How the video gets past basic auth

A `<video>` element can't send an `Authorization` header (nor a service token). The extension adds
them with a `declarativeNetRequest` rule, which it rebuilds whenever the settings change. The rule is
limited to:

- `GET` requests for media,
- started by the extension's own player,
- to your MeTube URL.

Requests made by YouTube, or by any other site, never get your credentials. So a web page can't
use them to add or delete downloads in your MeTube. Every other request, including `/history`,
`/add` and the subtitle files, is sent by the service worker.

## How MeTube treats some links

- **`t=` timestamps**: current MeTube versions turn a `t` parameter into the start of a clip, so
  `watch?v=…&t=90` downloads from 1:30 onward. To get the whole video, send a link without `t`.
- **Videos opened from a playlist** (`watch?v=…&list=…`): the popup tags these **In playlist**.
  Whether MeTube downloads only that video or the whole playlist depends on its *strict playlist
  mode* setting (`DEFAULT_OPTION_PLAYLIST_STRICT_MODE`).
- Private lists that need your YouTube login are ignored: Watch later (`WL`), Liked videos (`LL`)
  and Liked music (`LM`).

## Troubleshooting

| Message | What to do |
| --- | --- |
| *Authentication failed (401)* | Check the username and password in the settings. |
| *Can't reach host* | The URL is wrong, the server is down, or it's unreachable from this machine (VPN, DNS, TLS certificate). |
| *Not found (404)* | The URL is missing MeTube's path prefix, or points to the wrong service. |
| *MeTube rejected the request (400): …* | MeTube refused the options; the reason comes from MeTube. Example: a folder was set but `CUSTOM_DIRS` is off. |
| *redirected the request* | A sign-in page is in front of MeTube. Behind Cloudflare Access, set a service token (see [MeTube behind Cloudflare Access](#metube-behind-cloudflare-access)); otherwise check the URL starts with `https://`. |
| *did not answer with JSON* | Something other than MeTube answered, such as a login page from Authelia or Authentik, or a proxy error page. Basic auth and a Cloudflare Access service token are the only login methods this extension supports. |
| *not allowed to access …* | Open the settings, tab **Connection**, and click **Connect**, then **Allow**. If no prompt appears, go to the extension's **Details** page → **Site access** and add your MeTube site. |
| Popup: *This page can't be scanned* | Browser pages (`chrome://`, the Web Store) can't be read by extensions. On a normal web page, **Download** still sends the page itself. |
| Player: *MeTube couldn't download this video* | MeTube's own error is shown below it (private, age-restricted, removed…). **Try again** re-adds the video. |
| Player: *the file isn't on the server anymore* | The download was deleted from disk but is still in MeTube's history. **Download again** re-adds it. |
| Player: *won't load http:// video* | Serve MeTube over HTTPS (see [MeTube server setup](#metube-server-setup-for-the-player)). |
| Player: *can't play this file* | The browser doesn't support the file's format. Set the video format to **MP4** in the settings. |
| Player: no subtitles | Check `YTDL_OPTIONS` (above), and that the languages match. Videos downloaded before the change have none. |
| Player: *the server kept the file* | MeTube removed the entry but not the file: run it with `DELETE_FILE_ON_TRASHCAN=ask` (see [Deleting files](#metube-server-setup-for-the-player)). |
| A menu entry is missing | Check the **Right-click** tab in the settings. Subtitles need at least one language in **Your formats**. |
| No button on YouTube's videos | Reload the YouTube page. Then check the **Thumbnails** and **Player** tabs in the settings, and that the extension may run on YouTube (**Details** → **Site access**). |
| The shortcut does nothing | Another extension may use it: set a different one (see [Keyboard shortcut](#keyboard-shortcut)). It only works on `youtube.com/watch?v=…` pages. |

## Permissions

| Permission | Why |
| --- | --- |
| `contextMenus` | The right-click menus, including the extension icon's. |
| `storage` | Saving settings, and remembering the last error for the popup. |
| `scripting` + `activeTab` | Reading the current tab's links, and opening the player on it, only after you click something of the extension or press the shortcut. |
| `notifications` | Result notifications, when the browser shows them. |
| `declarativeNetRequestWithHostAccess` | The rule that adds your credentials to the player's video requests (see above). Unlike `declarativeNetRequest`, it only acts on hosts you granted, and adds no install warning. |
| `https://*.youtube.com/*` | The download button on YouTube's videos and the progress in the tab's title, on every YouTube page (a content script); reading its links, and opening the player there. |
| Your MeTube host (optional, requested on Connect) | Sending requests to MeTube. Every call to MeTube is made by the background service worker, never by the pages you visit. |

The player page (`overlay/overlay.html`) is the only file YouTube pages can load from the extension
(`web_accessible_resources`). YouTube's pages never receive your MeTube address or credentials: the
button asks the service worker, and gets back labels and percentages. The popup shows the current
video's thumbnail, loaded from YouTube's image server. The settings page asks GitHub's API for the latest
release when it opens, and downloads its files when you click **Update**: GitHub sees your IP address, nothing of your settings. The shortcut is declared under `commands` in the manifest, which isn't
a permission.

## Languages

The extension speaks eight languages: English, German, Spanish, French, Italian, Brazilian Portuguese, Japanese and
Simplified Chinese. By default it follows the browser; the globe at the top of the settings chooses another one, for the popup, the settings, the menus, the player (Media Chrome's own labels included),
the buttons on YouTube, notifications and error messages. Numbers and sizes are written the local way (`1.2 GB`,
`1,2 Go`), and subtitle languages get their names in that language (`French`, `Français`). A browser in any other
language gets English.

What Chrome itself shows follows Chrome's language only: the extension's name and description on `chrome://extensions`, the
icon's tooltip, and the shortcut's name.

To add a language or correct one, see [CONTRIBUTING.md](CONTRIBUTING.md#adding-a-language).
