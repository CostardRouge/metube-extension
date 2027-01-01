#!/usr/bin/env bash
# Draws the README's own pictures (.github/readme/) from the website's English recording (docs/shots/en/demo.mp4):
# the recording as an animated WebP, since GitHub plays no video file of a repository inside a README, and the
# three steps (click, wait, watch).
#
#   scripts/site-shots/readme.sh
#
# shoot.sh runs it after taking the captures. If the recording's timing changes, set the moments below again and
# look at the result. Needs ffmpeg, cwebp and img2webp (the "webp" package).
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
film=$root/docs/shots/en/demo.mp4
out=$root/.github/readme
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$out"

ffmpeg -v error -i "$film" -vf fps=12,scale=960:-2:flags=lanczos "$work/f-%04d.png"
img2webp -loop 0 -lossy -q 55 -m 6 -d 83 "$work"/f-*.png -o "$out/demo.webp" >/dev/null

# name, second in the recording, crop (width:height:x:y): the first thumbnail, then the player.
step() {
  ffmpeg -v error -ss "$2" -i "$film" -frames:v 1 -vf "crop=$3,scale=800:-2:flags=lanczos" "$work/$1.png"
  cwebp -quiet -q 84 "$work/$1.png" -o "$out/$1.webp"
}
step step-click 2.3 984:562:236:296
step step-wait 4.6 984:562:236:296
step step-watch 11 1600:914:0:86
