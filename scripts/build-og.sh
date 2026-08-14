#!/usr/bin/env bash
# Renders scripts/og.html to public/og.png (1200x630 social preview card).
set -euo pipefail
cd "$(dirname "$0")/.."

for c in \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "/Applications/Google Chrome Dev.app/Contents/MacOS/Google Chrome Dev" \
  "/Applications/Chromium.app/Contents/MacOS/Chromium" \
  "google-chrome" "chromium" "chromium-browser"; do
  if [ -x "$c" ] || command -v "$c" >/dev/null 2>&1; then CHROME="$c"; break; fi
done

if [ -z "${CHROME:-}" ]; then
  echo "No Chrome/Chromium found. Open scripts/og.html and screenshot it at 1200x630."
  exit 1
fi

"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1200,630 --virtual-time-budget=8000 \
  --screenshot=public/og.png scripts/og.html 2>/dev/null

echo "Wrote public/og.png"
