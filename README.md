# Hertz DAW & `.hzfx` Marketplace — LES Industries: Audio Enterprise Department

Official website and `.hzfx` plugin marketplace for **Hertz DAW** — engineered by **LES Industries: Audio Enterprise Department**.

> **Beta Status:** Direct APK downloads have been removed while we prepare the official public Beta rollout for Android & iOS. Join the official Discord server for rollout announcements, devlogs, and `.hzfx` plugin drops: **https://discord.gg/qsxU8dGppy**

## Pages
- `index.html` — Home, 20s Official Teaser & Live Feature Video Reels, Monochrome OLED UI tour, and interactive browser drum pads
- `features.html` — The DAW tour, 3 looping UI motion reels, Titanium Phone Mockup gallery, live `Synt HZ` knob synth & 9 stock HZ plugins
- `hzfx.html` — **"How We Did `.hzfx`"** engineering breakdown, PC VST3 → Mobile `.hzfx` pipeline, interactive v2 archive explorer & 6-step builder guide
- `marketplace.html` — `.hzfx` Marketplace with all 12 verified plugins + `+` drag-and-drop uploader
- `profile.html` — Editable creator profile (cover, avatar, bio, links, My `.hzfx` Plugins, Saved Favorites, Security)
- `creators.html` — Hertz Hub creator paths, technical rules & `hzpack` CLI
- `download.html` — **Beta Rolling Out Soon** hub & Discord rollout updates

## Local Preview
```bash
node server.js
# Open http://localhost:5173
```

## Deploy to Netlify
- **From GitHub:** Connect this repository in Netlify (Build command: leave empty, Publish directory: `.`). `_headers`, `_redirects`, and `netlify.toml` are configured.
- **After deploying:** Add your Netlify domain to **Firebase Console → Authentication → Settings → Authorized domains** (`hertz-fb-ch`) so Google Sign-In works live.

## Community & Contact
- **Official Discord:** https://discord.gg/qsxU8dGppy
- **Business & Beta Inquiries:** [lesindusties@gmail.com](mailto:lesindusties@gmail.com) *(yes, `lesindusties` without the "r" — not `lesindustries@gmail.com`! Locked for 12 months and too much is already built on this account to migrate — a lil woopsie from LES hehe)*
