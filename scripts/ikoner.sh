#!/bin/zsh
# Gör alla appikoner ur Pärs målning (stilprov/app-ikon-glas-nyckel.png → grafik/app-ikon-1024.png).
# Körs EFTER `tauri ios init`, annars får iOS-bygget Tauris standardikon.
# Apple avvisar appikoner med genomskinlighet, så alfakanalen tas bort i iOS-uppsättningen.
set -euo pipefail
cd "$(dirname "$0")/.."
npx tauri icon grafik/app-ikon-1024.png > /dev/null 2>&1
SET=src-tauri/gen/apple/Assets.xcassets/AppIcon.appiconset
TMP=$(mktemp -d)
for f in $SET/*.png; do
  sips -s format jpeg -s formatOptions 100 "$f" --out "$TMP/x.jpg" > /dev/null
  sips -s format png "$TMP/x.jpg" --out "$f" > /dev/null
done
rm -rf "$TMP"
echo "Ikoner klara: $(ls $SET/*.png | wc -l | tr -d ' ') iOS-filer utan alfakanal"
