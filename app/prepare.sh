#!/bin/sh
# Copies the game into the app project. Run from the app folder.
set -e
rm -rf www && mkdir -p www assets
for f in index.html privacy.html capacitor.js native.js art.js art2.js art3.js places.js music.js words.js words2.js voice.js voice-worker.js dialects.js skills.js talk.js config.js ai.js brain.js move.css games.js game.js intro.js manifest.webmanifest fonts icons voice; do cp -r "../$f" www/; done
cp ../icons/icon-1024.png assets/icon-only.png
cp ../icons/icon-1024.png assets/icon-foreground.png
cp ../icons/icon-1024.png assets/icon-background.png
