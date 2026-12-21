#!/usr/bin/env bash
# Renders the README visuals with headless Chrome:
#   docs/assets/src/header.html         -> docs/assets/header.png          (2560 x 720)
#   docs/assets/src/social-preview.html -> docs/assets/social-preview.png  (1280 x 640)
# No network needed: system fonts (San Francisco on a Mac), shared motif in motif.css and motif.js.
# Usage: docs/assets/src/render-visuals.sh        (CHROME=/path/to/chrome for another browser)
set -euo pipefail

CHROME=${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}
assets=$(cd "$(dirname "$0")/.." && pwd)

if [ ! -x "$CHROME" ] && ! command -v "$CHROME" >/dev/null 2>&1; then
  echo "ko: Chrome not found: $CHROME (set CHROME=...)" >&2
  exit 1
fi

# Throwaway profile: the user's Chrome profile is left alone.
profile=$(mktemp -d "${TMPDIR:-/tmp}/render-visuals.XXXXXX")
trap 'rm -rf "$profile"' EXIT

NOSANDBOX=""; [ "$(id -u)" = 0 ] && NOSANDBOX=--no-sandbox  # root in a container
shot() { # removes the old PNG first, so that a failed render cannot pass for a new one
  # shot <source> <png> <width> <height> <scale> [extra flag]
  rm -f "$assets/$2"
  "$CHROME" ${NOSANDBOX:+"$NOSANDBOX"} --headless --disable-gpu --hide-scrollbars --user-data-dir="$profile" \
    --force-device-scale-factor="$5" --window-size="$3,$4" --virtual-time-budget=5000 ${6:+"$6"} \
    --screenshot="$assets/$2" "file://$assets/$1" >/dev/null 2>&1 || true
  [ -s "$assets/$2" ] || { echo "ko: $2 not rendered" >&2; exit 1; }
  echo "ok: $2"
}

shot src/header.html header.png 1280 360 2
shot src/social-preview.html social-preview.png 1280 640 1
