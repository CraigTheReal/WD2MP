#!/usr/bin/env bash
# Build the WD2MP launcher demo and copy it to docs/preview/ (the website's client preview).
# Usage: ./update-preview.sh [path-to-launcher]   (default: ../WD2MP/launcher)
set -euo pipefail
cd "$(dirname "$0")"
src="${1:-../WD2MP/launcher}"
tools_node="$(ls -d "$src"/../.tools/node*/bin 2>/dev/null | head -1 || true)"
[ -n "$tools_node" ] && export PATH="$(cd "$tools_node" && pwd):$PATH"
(cd "$src" && npm ci --no-audit --no-fund >/dev/null && npm run build)
rm -rf docs/preview
cp -r "$src/dist" docs/preview
find docs/preview -name '*.map' -delete
echo "Client preview updated: $(du -sh docs/preview | cut -f1)"
