#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
DEVICE="${IOS_SIMULATOR_ID:-58F8E64D-69EF-4A2B-AA94-3C028E849E7D}"
OUTPUT="${1:-/private/var/folders/bz/v_3f4kxx7glb405cbpx2xv780000gn/T/opencode/cloud-off-ios.png}"

xcrun simctl launch booted app.cloudoff.mobile >/dev/null
sleep 8
xcrun simctl io "$DEVICE" screenshot "$OUTPUT" >/dev/null

python3 - "$OUTPUT" <<'PY'
from PIL import Image
import sys

image = Image.open(sys.argv[1]).convert('RGB')
pixels = list(image.getdata())
non_white = sum(1 for red, green, blue in pixels if min(red, green, blue) < 235)
ratio = non_white / len(pixels)
print(f'iOS visible-content ratio: {ratio:.3f}')
if ratio < 0.02:
    raise SystemExit('iOS UI is blank or still on a white splash screen.')
PY
