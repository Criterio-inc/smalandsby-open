#!/bin/zsh
# Bygger Smålandsby för iOS-simulatorn, installerar och startar appen.
#   ./scripts/ios-sim.sh                         den simulator som är igång
#   SIM=<udid eller namn> ./scripts/ios-sim.sh   en annan simulator
set -euo pipefail
cd "$(dirname "$0")/.."
SIM=${SIM:-booted}
APP="src-tauri/gen/apple/build/arm64-sim/Smalandsby.app"
# Tauri döper om appen på slutet och klarar inte att den redan finns
rm -rf src-tauri/gen/apple/build/arm64-sim src-tauri/gen/apple/build/smalandsby_iOS.xcarchive
npx tauri ios build --debug --target aarch64-sim
xcrun simctl terminate "$SIM" se.criteroconsulting.smalandsby 2>/dev/null || true
xcrun simctl install "$SIM" "$APP"
xcrun simctl launch "$SIM" se.criteroconsulting.smalandsby
