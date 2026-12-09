# Saiuditi Rout · research site

## Put it online (GitHub Pages)
1. Create a public repo named `YOUR-USERNAME.github.io`.
2. Upload everything in this folder (keep `lib/` and `fonts/`).
3. Settings → Pages → Deploy from branch → `main` / root → Save.

## Edit (all in content.js)
- PROFILE (bio, email, links), PROJECTS (case files), PAPERS, AWARDS, EXTRAS (sketchbook),
  VIDEOS (YouTube IDs or mp4s in /videos), TRACKS (mp3s in /music), PHOTOS (/photos + city).
- Project visual: drop an image/GIF/MP4 in /projects, set `visual:"projects/name.png"`.
- Replace the placeholder images in /photos and /videos.

## Versions
Toggle in the top-right: atlas · sketch · zine, plus ☾ light/dark.
Pick one as the default by changing `setStyle(st||'atlas')` in app.js,
or link a version directly: `?style=sketch&mode=dark`.

Preview locally: `python3 -m http.server` in this folder → http://localhost:8000
