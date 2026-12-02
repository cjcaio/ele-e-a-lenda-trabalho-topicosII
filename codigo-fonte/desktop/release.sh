#!/bin/sh
# Gera os arquivos do Release: Ele-e-a-Lenda-Windows.zip e Ele-e-a-Lenda-Linux.tar.gz
# Pré-requisito: app/game.js e app/index.html copiados da versão navegador; npm install.
set -e
cd "$(dirname "$0")"
rm -rf out
npx @electron/packager . "Ele-e-a-Lenda" --platform=win32,linux --arch=x64 --out=out --overwrite --asar \
  --icon=build/icon.ico --executable-name=Ele-e-a-Lenda --app-copyright="Caio Jorge da Cunha Queiroz" \
  --win32metadata.ProductName="Ele É a Lenda" --win32metadata.FileDescription="Ele É a Lenda" \
  --win32metadata.CompanyName="Caio Jorge da Cunha Queiroz" \
  --ignore="^/out" --ignore="^/leia-me" --ignore="^/release.sh" --ignore="^/build/icon.ico"
cd out
for d in Ele-e-a-Lenda-win32-x64 Ele-e-a-Lenda-linux-x64; do
  (cd "$d/locales" && ls | grep -vE '^(pt-BR|pt-PT|en-US)\.pak$' | xargs rm -f)
done
mv Ele-e-a-Lenda-win32-x64 Ele-e-a-Lenda-Windows
mv Ele-e-a-Lenda-linux-x64 Ele-e-a-Lenda-Linux
cp ../leia-me/Windows.txt Ele-e-a-Lenda-Windows/LEIA-ME.txt
cp ../leia-me/Linux.txt Ele-e-a-Lenda-Linux/LEIA-ME.txt
cp ../leia-me/jogar.sh Ele-e-a-Lenda-Linux/jogar.sh && chmod +x Ele-e-a-Lenda-Linux/jogar.sh
rm -f Ele-e-a-Lenda-Windows.zip Ele-e-a-Lenda-Linux.tar.gz
python3 -c "import shutil; shutil.make_archive('Ele-e-a-Lenda-Windows', 'zip', '.', 'Ele-e-a-Lenda-Windows')"
tar -czf Ele-e-a-Lenda-Linux.tar.gz Ele-e-a-Lenda-Linux
ls -la Ele-e-a-Lenda-Windows.zip Ele-e-a-Lenda-Linux.tar.gz
