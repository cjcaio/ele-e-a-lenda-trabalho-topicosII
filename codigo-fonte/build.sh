#!/bin/sh
set -e
npx esbuild src/main.js --bundle --format=iife --target=es2019 --outfile=dist/game.js --log-level=warning
cp index.html dist/index.html
echo built $(wc -c < dist/game.js) bytes
