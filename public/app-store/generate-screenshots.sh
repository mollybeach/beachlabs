#!/usr/bin/env bash
# Generate Mac App Store screenshot sizes from PNGs in web/public/.
# Apple accepts 1280×800, 1440×900, 2560×1600, or 2880×1800 (16:10).
# Uses center crop (no letterbox bars) so exports fill the frame edge-to-edge.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SIZES=("1280:800" "1440:900" "2560:1600" "2880:1800")

read_height() {
  sips -g pixelHeight "$1" 2>/dev/null | awk '/pixelHeight:/ { print $2 }'
}

read_width() {
  sips -g pixelWidth "$1" 2>/dev/null | awk '/pixelWidth:/ { print $2 }'
}

export_size() {
  local src="$1" out="$2" w="$3" h="$4"
  local tmp scaled_h scaled_w

  tmp="$(mktemp "/tmp/ghost-export.XXXXXX.png")"
  sips --resampleWidth "$w" "$src" --out "$tmp" >/dev/null
  scaled_h="$(read_height "$tmp")"
  if (( scaled_h < h )); then
    sips --resampleHeight "$h" "$src" --out "$tmp" >/dev/null
  fi
  sips --cropToHeightWidth "$h" "$w" "$tmp" --out "$out" >/dev/null
  rm -f "$tmp"
}

shopt -s nullglob
sources=("$ROOT"/*.png)
if ((${#sources[@]} == 0)); then
  echo "No PNG files in $ROOT"
  exit 1
fi

for src in "${sources[@]}"; do
  name="$(basename "$src" .png)"
  echo "→ $name"
  for spec in "${SIZES[@]}"; do
    w="${spec%%:*}"
    h="${spec##*:}"
    dir="$ROOT/app-store/${w}x${h}"
    mkdir -p "$dir"
    out="$dir/${name}.png"
    export_size "$src" "$out" "$w" "$h"
    scaled_w="$(read_width "$out")"
    scaled_h="$(read_height "$out")"
    echo "   ${scaled_w}×${scaled_h} → app-store/${w}x${h}/${name}.png"
  done
done

echo "Done."
