#!/bin/zsh
# Starts Apex Hour from a small local web server, which the browser needs before it will load car model files.
cd "$(dirname "$0")"
PORT=8765
(sleep 1; open "http://localhost:$PORT/index.html") &
exec python3 -m http.server $PORT
