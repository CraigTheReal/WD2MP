#!/usr/bin/env bash
# Cache busting for GitHub Pages (max-age=600): stamp CSS/JS links in docs/index.html with a content hash.
set -euo pipefail
cd "$(dirname "$0")/docs"
for f in assets/style.css assets/app.js; do
  h=$(sha1sum "$f" | cut -c1-8)
  sed -i -E "s#(${f//./\\.})(\?v=[0-9a-f]+)?\"#\1?v=${h}\"#" index.html
done
grep -oE 'assets/(style\.css|app\.js)\?v=[0-9a-f]+' index.html
