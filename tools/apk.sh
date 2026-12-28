#!/usr/bin/env bash
# APK de Mazmorra Final sin Gradle. Variables: ANDROID_BT (build-tools), ANDROID_JAR (android.jar 35),
# MAZMORRA_KS (llave .p12, NUNCA en el repositorio) y MAZMORRA_KS_PASS. Canal: bash tools/apk.sh [web|pago]
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd); BT=${ANDROID_BT:?Falta ANDROID_BT}; JAR=${ANDROID_JAR:?Falta ANDROID_JAR}; KS=${MAZMORRA_KS:?Falta MAZMORRA_KS}
V=$(node -p "require('$R/package.json').version"); CODE=${MAZMORRA_CODE:-$(node -p "const [a,b,c]='$V'.split('.').map(Number);a*10000+b*100+c")}
C=${1:-web}; PKG=com.infinitetree.mazmorrafinal; S=""; [ "$C" = pago ] && { PKG=$PKG.completo; S=-Completo; }
B=$R/dist/apk-build$S; rm -rf "$B"; mkdir -p "$B/gen" "$B/classes" "$B/dex" "$B/assets"; SAL="$R/dist/MazmorraFinal$S-$V.apk"
node "$R/tools/build.mjs" --canal=$([ "$C" = pago ] && echo pago || echo escritorio) --salida="$B/assets/index.html"
"$BT/aapt2" compile --dir "$R/android/res" -o "$B/res.zip"
"$BT/aapt2" link -o "$B/base.apk" -I "$JAR" --manifest "$R/android/AndroidManifest.xml" --rename-manifest-package "$PKG" --java "$B/gen" --min-sdk-version 24 --target-sdk-version 35 --version-code "$CODE" --version-name "$V" -A "$B/assets" "$B/res.zip" --auto-add-overlay
javac --release 11 -encoding UTF-8 -nowarn -cp "$JAR" -d "$B/classes" $(find "$R/android/java" "$B/gen" -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$B/dex" $(find "$B/classes" -name '*.class')
(cd "$B/dex" && zip -q -j ../base.apk classes.dex); "$BT/zipalign" -f 4 "$B/base.apk" "$B/alineada.apk"
"$BT/apksigner" sign --ks "$KS" --ks-pass env:MAZMORRA_KS_PASS --ks-key-alias mazmorra --out "$SAL" "$B/alineada.apk"
"$BT/apksigner" verify --verbose "$SAL" | head -4; rm -rf "$B" "$SAL.idsig"; ls -la "$SAL"
