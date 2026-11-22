# Hertz DAW & `.hzfx` Marketplace — by Spades

Official website and `.hzfx` plugin marketplace for **Hertz DAW (Beta Program)** by **Spades**.

## Pages
- `index.html` — Home & interactive browser drum pads
- `features.html` — The DAW tour, live synth knob demo & 9 native HZ plugins
- `hzfx.html` — Simplified `.hzfx` format guide, interactive archive explorer & 6-step builder guide
- `marketplace.html` — `.hzfx` Marketplace with all 12 extracted plugins + `+` drag-and-drop uploader
- `profile.html` — Editable creator profile (cover, avatar, bio, links, My `.hzfx` Plugins, Saved Favorites, Security)
- `creators.html` — Hertz Hub creator paths, technical rules & `hzpack` CLI
- `download.html` — Hertz Beta Program & Android APK download

## Local Preview
```bash
node server.js
# Open http://localhost:5173
```

## Deploy to Netlify
- **From GitHub:** Connect this repository in Netlify (Build command: leave empty, Publish directory: `.`). `_headers`, `_redirects`, and `netlify.toml` are already configured.
- **After deploying:** Add your Netlify domain (e.g. `your-site.netlify.app`) to **Firebase Console → Authentication → Settings → Authorized domains** (`hertz-fb-ch`) so Google Sign-In works live.

## Hosting the Beta APK (157 MB)
Because `Hertz-Beta.apk` exceeds GitHub's 100 MB file limit, upload `downloads/Hertz-Beta.apk` to **GitHub Releases** (free up to 2 GB per file) and set `INSTALL_URL` in `js/main.js` to:
```
https://github.com/<your-username>/<your-repo>/releases/latest/download/Hertz-Beta.apk
```

## Contact
Business & Beta inquiries: [spades.gm.ch@gmail.com](mailto:spades.gm.ch@gmail.com)
