<div align="center">

<a href="https://costardrouge.github.io/metube-extension/"><img src="docs/icon.svg" width="88" alt=""></a>

# MeTube Sender

**A download button on every YouTube video.**<br>
One click sends it to your own [MeTube](https://github.com/alexta69/metube) server. Then you watch it there, without leaving YouTube.

[**Download**](https://github.com/CostardRouge/metube-extension/releases/latest) · [**Install**](#install) · [**Website, in 8 languages**](https://costardrouge.github.io/metube-extension/) · [**Full guide**](GUIDE.md)

<a href="https://costardrouge.github.io/metube-extension/"><img src=".github/readme/demo.webp" width="860" alt="Recording of the extension: a click on a thumbnail's button, the progress on it, then the video playing in the extension's player"></a>

</div>

## What is it for?

[MeTube](https://github.com/alexta69/metube) is a small server you run at home that downloads and keeps videos.
Normally you copy a link, open MeTube, paste it, and go back to YouTube.

**MeTube Sender is a Chrome extension that removes all of that.** The button is already on the video.

<table>
  <tr>
    <td width="33%"><img src=".github/readme/step-click.webp" alt="A YouTube thumbnail with the coral 1080p download button"></td>
    <td width="33%"><img src=".github/readme/step-wait.webp" alt="The same button, now showing 42%"></td>
    <td width="33%"><img src=".github/readme/step-watch.webp" alt="The video playing from MeTube, over YouTube"></td>
  </tr>
  <tr>
    <td valign="top"><b>1. Click.</b> The video goes to MeTube, in the quality you chose.</td>
    <td valign="top"><b>2. Wait.</b> The button shows the progress, then turns into <b>Play</b>.</td>
    <td valign="top"><b>3. Watch.</b> MeTube's copy plays right there, on top of YouTube.</td>
  </tr>
</table>

You need **Chrome** and **a MeTube server of your own**. The extension is free and open source.

## What you get

### Pick another format when you want one

The arrow beside the button offers audio, subtitles and the other qualities. It's on the thumbnails and on
the video you're watching.

<img src="docs/shots/en/watch.webp" width="860" alt="A YouTube video page: the coral 1080p button in the player's bar, with its menu open on video, audio, subtitles and Play here">

### Watch, then clean up

The player has subtitles, speed, picture-in-picture and keyboard shortcuts. At the end, it offers to delete the
video from MeTube. Nothing is deleted without your click.

<img src="docs/shots/en/end.webp" width="640" alt="End of the video: delete it from MeTube, watch it again, or keep it">

### Send a whole page at once

Click the extension's icon to see every YouTube video, short and playlist linked from the page. Tick the ones you
want and send them together.

<img src="docs/shots/en/popup.webp" width="340" alt="The extension's popup: the current video, a download at 64%, and the page's other videos to tick">

### And also

- **Right-click** any YouTube link, on any site, to send it.
- **Follow a download from another tab**: the progress is in the YouTube tab's title.
- **Clean links**: tracking parameters are removed before sending.
- **Eight languages**: English, German, Spanish, French, Italian, Brazilian Portuguese, Japanese and Simplified Chinese.

## Install

It isn't in the Chrome Web Store, so you load it yourself, once:

1. Download `metube-sender-<version>.zip` from the
   [latest release](https://github.com/CostardRouge/metube-extension/releases/latest) and unzip it into a folder you'll keep.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose that folder.
4. The settings open. Enter your MeTube address, click **Connect**, then **Allow**.

That's it: open YouTube and hover a video. Later, the settings say when a new version is out, and their
**Update** button installs it ([how updating works](GUIDE.md#updating)).

<img src="docs/shots/en/set-thumbs.webp" width="860" alt="The settings page: your formats at the top, one tab per place where the extension acts, and a live preview">

### On your MeTube server

Sending works with any MeTube. The player needs it to be reachable over **HTTPS**, and two optional lines in its
environment add subtitles and let the delete button really erase files:

```
YTDL_OPTIONS={"writesubtitles": true, "writeautomaticsub": true, "subtitleslangs": ["fr","en"], "subtitlesformat": "vtt"}
DELETE_FILE_ON_TRASHCAN=ask
```

MeTube behind a password or Cloudflare Access works too. See the
[server setup](GUIDE.md#metube-server-setup-for-the-player).

## Your data stays yours

Your settings and password stay in your browser and go only to your MeTube. YouTube never sees them, and the
extension measures nothing. [Every permission, and why it's asked](GUIDE.md#permissions).

## Go further

- [**Guide**](GUIDE.md): every feature and setting, in detail
- [**Troubleshooting**](GUIDE.md#troubleshooting): what each message means, and what to do
- [**Changelog**](CHANGELOG.md): what each release brings
- [**Contributing**](CONTRIBUTING.md): the code, the tests, the website, a new language
- [**Issues**](https://github.com/CostardRouge/metube-extension/issues): a question or a bug

## Credits

[MeTube](https://github.com/alexta69/metube), the server that downloads and keeps the videos, is the
project of [alexta69](https://github.com/alexta69) and its contributors, under the AGPL-3.0 license.
This extension is a separate tool that adds to it, and is not part of that project.

The pictures show the real extension on a reconstruction of YouTube. The films in them are
[Blender's open films](https://video.blender.org), © Blender Foundation and Blender Studio, under Creative Commons
Attribution, shown as stills and short extracts, cropped.

[MIT license](LICENSE). Media Chrome, in `vendor/media-chrome/`, keeps its own MIT license; the Archivo
font, in `vendor/archivo/`, its SIL Open Font License.
