#!/usr/bin/env bash
# Arma Mazmorra Final para Windows, Mac (Intel y Apple) y Linux con Go. Dos librerías libres, fijadas en escritorio/go.sum.
#   bash tools/escritorio.sh          → edición normal (descargas gratis de la página)
#   bash tools/escritorio.sh pago     → edición de pago (Steam, Epic, Microsoft, Amazon): todo abierto y sin anuncios
# RSRC (opcional): programa github.com/akavel/rsrc, para ponerle el ícono al .exe.
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R"
ED=${1:-normal}; V=$(node -p "require('./package.json').version"); S=$([ "$ED" = pago ] && echo "-Completo" || echo "")
D=dist/escritorio$S; rm -rf "$D"; mkdir -p "$D/obra"; cp escritorio/go.mod escritorio/go.sum escritorio/*.go "$D/obra/"
node tools/build.mjs --canal=$([ "$ED" = pago ] && echo pago || echo escritorio) --salida="$D/obra/index.html"
python3 tools/iconos_escritorio.py web "$D/obra"
export CGO_ENABLED=0; G="go build -trimpath -buildvcs=false"
cd "$D/obra"
if [ -n "${RSRC:-}" ]; then "$RSRC" -ico mazmorra.ico -o mazmorra_windows_amd64.syso; fi
GOOS=windows GOARCH=amd64 $G -ldflags "-s -w -H windowsgui" -o w/MazmorraFinal.exe .
GOOS=darwin GOARCH=amd64 $G -ldflags "-s -w" -o m-amd64 . ; GOOS=darwin GOARCH=arm64 $G -ldflags "-s -w" -o m-arm64 .
GOOS=linux GOARCH=amd64 $G -ldflags "-s -w" -o MazmorraFinal-l .
# Windows: un solo programa
(cd w && zip -q9 "../../MazmorraFinal$S-$V-Windows.zip" MazmorraFinal.exe)
# Mac: aplicación universal
A="Mazmorra Final.app/Contents"; mkdir -p "$A/MacOS" "$A/Resources"
python3 "$R/tools/iconos_escritorio.py" --universal m-amd64 m-arm64 "$A/MacOS/MazmorraFinal"; chmod +x "$A/MacOS/MazmorraFinal"; cp mazmorra.icns "$A/Resources/"
cat > "$A/Info.plist" <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleName</key><string>Mazmorra Final</string><key>CFBundleDisplayName</key><string>Mazmorra Final</string>
<key>CFBundleIdentifier</key><string>com.infinitetree.mazmorrafinal</string><key>CFBundleExecutable</key><string>MazmorraFinal</string>
<key>CFBundleIconFile</key><string>mazmorra</string><key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>$V</string><key>CFBundleVersion</key><string>$V</string>
<key>LSMinimumSystemVersion</key><string>11.0</string><key>LSApplicationCategoryType</key><string>public.app-category.role-playing-games</string>
<key>NSHumanReadableCopyright</key><string>© 2026 OneZero · Infinite Tree</string>
</dict></plist>
P
zip -qry9 "../MazmorraFinal$S-$V-Mac.zip" "Mazmorra Final.app"
# Linux: programa, ícono e instalador del acceso directo
mkdir -p MazmorraFinal; cp MazmorraFinal-l MazmorraFinal/MazmorraFinal; cp "$R/web/icono-512.png" MazmorraFinal/mazmorra-final.png
cat > MazmorraFinal/instalar.sh <<'P'
#!/bin/sh
# Pone Mazmorra Final en el menú de aplicaciones (solo para tu usuario). No necesita permisos de administrador.
set -e
A=$(cd "$(dirname "$0")" && pwd); D="${XDG_DATA_HOME:-$HOME/.local/share}"
mkdir -p "$D/mazmorra-final" "$D/applications"
cp "$A/MazmorraFinal" "$A/mazmorra-final.png" "$D/mazmorra-final/"; chmod +x "$D/mazmorra-final/MazmorraFinal"
printf '[Desktop Entry]\nType=Application\nName=Mazmorra Final\nExec="%s"\nIcon=%s\nCategories=Game;RolePlaying;\nStartupWMClass=MazmorraFinal\n' "$D/mazmorra-final/MazmorraFinal" "$D/mazmorra-final/mazmorra-final.png" > "$D/applications/mazmorra-final.desktop"
echo "Listo: busca Mazmorra Final en tu menú."
P
chmod +x MazmorraFinal/MazmorraFinal MazmorraFinal/instalar.sh
tar -czf "../MazmorraFinal$S-$V-Linux.tar.gz" MazmorraFinal
cd "$R"; rm -rf "$D/obra"; ls -la "$D"
