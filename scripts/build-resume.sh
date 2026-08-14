#!/usr/bin/env bash
# Prints resume/resume.html to public/Boornima_SP_Frontend_Developer.pdf using
# whichever Chrome is installed. If none is found, use the browser instead:
# open resume/resume.html, then File > Print > Save as PDF (headers/footers off).
set -euo pipefail

cd "$(dirname "$0")/.."

OUT="public/Boornima_SP_Frontend_Developer.pdf"
SRC="resume/resume.html"

CANDIDATES=(
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  "/Applications/Google Chrome Dev.app/Contents/MacOS/Google Chrome Dev"
  "/Applications/Chromium.app/Contents/MacOS/Chromium"
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
  "google-chrome"
  "chromium"
  "chromium-browser"
)

CHROME=""
for c in "${CANDIDATES[@]}"; do
  if [ -x "$c" ] || command -v "$c" >/dev/null 2>&1; then
    CHROME="$c"
    break
  fi
done

if [ -z "$CHROME" ]; then
  echo "No Chrome/Chromium found."
  echo "Open $SRC in your browser and use File > Print > Save as PDF instead."
  exit 1
fi

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$OUT" "$SRC" 2>/dev/null

echo "Wrote $OUT"
echo "Check it is still one page and that the text is selectable."
