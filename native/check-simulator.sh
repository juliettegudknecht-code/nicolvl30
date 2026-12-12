#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
npm ci --no-audit --no-fund
npm run sync
device=$(xcrun simctl list devices available -j | python3 -c 'import json,sys;print(next(d["udid"] for group in reversed(list(json.load(sys.stdin)["devices"].values())) for d in group if d["name"].startswith("iPhone")))')
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release -destination "id=$device" -derivedDataPath build CODE_SIGNING_ALLOWED=NO build
xcrun simctl bootstatus "$device" -b
xcrun simctl install "$device" build/Build/Products/Release-iphonesimulator/App.app
xcrun simctl launch "$device" com.juliettegudknecht.nicolvl30
for attempt in {1..8}; do
  sleep 4
  xcrun simctl io "$device" screenshot build/welcome.png
  if xcrun swift verify-welcome.swift build/welcome.png; then exit 0; fi
done
exit 1
