#!/bin/sh
# Abre o jogo. --no-sandbox evita erro em distribuições que bloqueiam o sandbox do Chromium;
# o jogo só carrega arquivos locais.
cd "$(dirname "$0")"
exec ./Ele-e-a-Lenda --no-sandbox "$@"
