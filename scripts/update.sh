#!/usr/bin/env bash
# Updates an extension loaded unpacked to the latest GitHub Release of its repository.
#
#   scripts/update.sh <the extension's folder> [owner/repository]
#
# Or without a copy of this repository:
#   curl -fsSL https://raw.githubusercontent.com/CostardRouge/metube-extension/main/scripts/update.sh | bash -s -- <folder>
#
# The folder is the one Chrome loads. It keeps its place, so the extension keeps its settings. Works on macOS and Linux
# with what they come with (bash, curl, unzip). Then reload the extension on chrome://extensions, or restart Chrome.
set -euo pipefail

fail() { echo "update.sh: $1" >&2; exit 1; }
# The first value of a key in a manifest.json, without needing a JSON tool.
value() { sed -n 's/^[[:space:]{]*"'"$1"'"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$2" | head -n 1; }

main() {
  local dir=${1:-} repo=${2:-CostardRouge/metube-extension}
  [ -n "$dir" ] || fail "give the extension's folder, e.g. update.sh ~/metube-sender"
  [ -f "$dir/manifest.json" ] || fail "no manifest.json in $dir: give the folder that Chrome loads"
  [ ! -e "$dir/.git" ] || fail "$dir is a clone: update it with git pull"
  dir=$(cd "$dir" && pwd)

  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT

  local url
  curl -fsSL "https://api.github.com/repos/$repo/releases/latest" -o "$tmp/release.json" || fail "can't read the latest release of $repo"
  url=$(grep -o '"browser_download_url": *"[^"]*\.zip"' "$tmp/release.json" | head -n 1 | cut -d '"' -f 4) || true
  [ -n "$url" ] || fail "the latest release of $repo has no zip"
  curl -fsSL "$url" -o "$tmp/new.zip" || fail "can't download $url"

  # The checksum published beside the zip, when there is one.
  if grep -q "\"$url.sha256\"" "$tmp/release.json"; then
    local expected actual
    expected=$(curl -fsSL "$url.sha256" | cut -d ' ' -f 1)
    actual=$( (shasum -a 256 "$tmp/new.zip" 2>/dev/null || sha256sum "$tmp/new.zip") | cut -d ' ' -f 1)
    [ "$expected" = "$actual" ] || fail "the download doesn't match its checksum: nothing was changed"
  fi

  unzip -q "$tmp/new.zip" -d "$tmp/new"
  [ -f "$tmp/new/manifest.json" ] || fail "no manifest.json in the zip: nothing was changed"
  local key
  for key in name short_name; do
    [ "$(value $key "$dir/manifest.json")" = "$(value $key "$tmp/new/manifest.json")" ] ||
      fail "$dir holds another extension than $repo: nothing was changed"
  done

  local old new entry
  old=$(value version "$dir/manifest.json")
  new=$(value version "$tmp/new/manifest.json")
  if [ "$old" = "$new" ]; then echo "Already at $new."; return; fi

  # Only what the release brings is replaced; the manifest goes last, so an interrupted update can be run again.
  for entry in "$tmp/new"/*; do
    entry=${entry##*/}
    [ "$entry" != manifest.json ] || continue
    rm -rf "${dir:?}/$entry"
    cp -R "$tmp/new/$entry" "$dir/$entry"
  done
  cp "$tmp/new/manifest.json" "$dir/manifest.json"
  echo "Updated from $old to $new. Reload the extension on chrome://extensions (the round arrow on its card)."
}

# Read whole before it runs: a download cut short does nothing.
main "$@"
