#!/usr/bin/env bash
# Redraws the website's captures (docs/shots/, docs/og.png) from the extension as it is in this repository.
#
#   scripts/site-shots/shoot.sh [work folder]
#
# Run by hand after a change to what the extension shows, look at the result, commit the files. Needs Node with
# Playwright and its Chromium (NODE_PATH may point to a global install), ffmpeg, openssl, Python with Pillow,
# cwebp and img2webp (for the README's pictures, readme.sh), and a Chinese and a Japanese font (fonts-noto-cjk).
# The browser runs the real extension; the YouTube page and the MeTube it talks to are stand-ins (servers.mjs).
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
docs=$here/../../docs
export WORK=${1:-$(mktemp -d)}
mkdir -p "$WORK/out"
WORK=$(cd "$WORK" && pwd)
cd "$WORK"
export NODE_PATH=${NODE_PATH:-$(npm root -g)}

# Once per work folder: a certificate, YouTube's typeface, and Spring (Blender, CC BY) as WebM, which Chromium plays.
[ -f cert.pem ] || openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 30 -subj /CN=localhost 2>/dev/null
[ -f roboto.woff2 ] || { npm pack --silent @fontsource-variable/roboto >/dev/null && tar xzf fontsource-variable-roboto-*.tgz && cp package/files/roboto-latin-wght-normal.woff2 roboto.woff2; }
if [ ! -f spring.webm ]; then
  curl -fsS -o spring.mp4 https://video.blender.org/object-storage/web_videos/3d95fb3d-c866-42c8-9db1-fe82f48ccb95-720.mp4
  ffmpeg -v error -y -i spring.mp4 -vf scale=1280:-2 -c:v libvpx-vp9 -b:v 2500k -deadline realtime -cpu-used 8 -row-mt 1 -g 48 -c:a libopus -b:a 64k tmp.webm
  mv tmp.webm spring.webm
fi

# Every language of the site (docs/i18n.js), or the ones asked for: LANGS="ja zh-CN" scripts/site-shots/shoot.sh …
langs=${LANGS:-en de es fr it pt-BR ja zh-CN}

# Two languages at a time, and the recordings on their own: a busy machine drops their frames.
port=9400
in_pairs() {
  local pids=()
  for lang in $langs; do
    "$1" & pids+=($!)
    port=$((port + 20))
    if [ ${#pids[@]} -eq 2 ]; then for pid in "${pids[@]}"; do wait "$pid"; done; pids=(); fi
  done
  for pid in "${pids[@]}"; do wait "$pid"; done
}
still() { node "$here/shoot.mjs" "$lang" $port; }
film() { node "$here/film.mjs" "$lang" $port; }
cut() { python3 "$here/cut.py" "$lang"; }
in_pairs still
in_pairs film
in_pairs cut

webp() { ffmpeg -v error -y -i "out/$lang-$1.png" -vf "$2" -c:v libwebp -quality "${3:-82}" -compression_level 6 "$docs/shots/$lang/$1.webp"; }
for lang in $langs; do
  mkdir -p "$docs/shots/$lang"
  webp home scale=1800:-2 80
  webp watch crop=1800:1060:760:400
  webp popup scale=760:-1 86
  webp player scale=1800:-2 80
  webp end crop=1500:760:530:470,scale=1200:-2
  for tab in thumbs player menu icon title server; do webp set-$tab scale=1770:-2 80; done
  webp ext crop=2000:960:0:0,scale=1600:-2
  cp "out/$lang-demo.mp4" "$docs/shots/$lang/demo.mp4"
  ffmpeg -v error -y -ss 2.1 -i "out/$lang-demo.mp4" -frames:v 1 -c:v libwebp -quality 82 "$docs/shots/$lang/demo.webp"
done
node "$here/og.mjs"
"$here/readme.sh"
echo "captures written to docs/shots, work files kept in $WORK"
