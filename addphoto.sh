#!/bin/bash
set -e
cd "$(dirname "$0")"
f="$1"; city="$2"; cap="$3"
[ -f "$f" ] || { echo "File not found: $f"; exit 1; }
case "$city" in Germany|Japan|Ireland|Bangalore|Bhubaneswar|Chennai|Milan|"Abu Dhabi") ;; *) echo "Bad city"; exit 1;; esac
slug=$(echo "$city" | tr 'A-Z ' 'a-z-')
n=1; while [ -e "photos/$slug-$n.jpg" ]; do n=$((n+1)); done
out="photos/$slug-$n.jpg"
sips -s format jpeg -Z 1600 "$f" --out "$out" >/dev/null
cap=${cap//\"/\'}
perl -i -pe "s|^const PHOTOS = \[\n|const PHOTOS = [\n  { src:\"$out\", cap:\"$cap\", city:\"$city\" },\n|" content.js
echo "Added $out ($city: $cap)"
