#!/bin/bash
set -e
cd "$(dirname "$0")"
f=$(ls -t ~/Downloads/*.{mp3,MP3,m4a,M4A,mp4,MP4,wav,WAV,aac,AAC} 2>/dev/null | head -1)
[ -n "$f" ] || { echo "No audio file in Downloads"; exit 1; }
ext="${f##*.}"; ext=$(echo "$ext" | tr 'A-Z' 'a-z'); [ "$ext" = "mp4" ] && ext="m4a"
mkdir -p music
n=1; while ls music/song-$n.* >/dev/null 2>&1; do n=$((n+1)); done
out="music/song-$n.$ext"
cp "$f" "$out"
t="${1:-Song $n}"; t=${t//\"/\'}
perl -i -pe "\$in=1 if /^const TRACKS = \[/; if(\$in && /^\];/){print qq(  { title:\"$t\", file:\"$out\" },\n); \$in=0}" content.js
mv "$f" ~/.Trash/
echo "Added $out ($t)"
