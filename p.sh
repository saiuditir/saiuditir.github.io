#!/bin/bash
cd "$(dirname "$0")"
f=$(ls -t ~/Downloads/*.{jpg,jpeg,JPG,JPEG,png,PNG,heic,HEIC} 2>/dev/null | head -1)
[ -n "$f" ] || { echo "No photo in Downloads"; exit 1; }
./addphoto.sh "$f" "$1" "${2:-$1}" && mv "$f" ~/.Trash/
