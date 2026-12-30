# metrOS — Project Notes & Roadmap

> Custom console OS/launcher for **Cosmos** (Raspberry Pi + projector + HDMI fallback), built by **CyberSlayerCorpz / CSC Game Studios**.

## Implemented So Far
- **Electron Shell (`main.js` + `preload.js`):**
  - Fullscreen, menu-bar-free console window (`1280×720` fullscreen).
  - Secure IPC bridge (`contextBridge.exposeInMainWorld("metrOS", ...)`).
- **Dynamic App Discovery (`system/user/apps/<id>/app.json`):**
  - `main.js` scans `system/user/apps/` on startup via `ipcMain.handle("get-apps")`.
  - No hardcoded apps in `index.html`.
- **PS4-Inspired UI (`index.html`, `style.css`, `app.js`):**
  - Local offline fonts (`Google Sans`, `Grenze Gotisch`, `Playfair Display`, `Lora`) in `system/UI/fonts/`.
  - Live 24-hour clock (`#clock-header`).
  - `VANTA.FOG` animated teal WebGL background (with `three@0.134.0`).
  - Snappy GSAP arrow-key navigation (`←` / `→`, `0.14s`, `expo.out`).
  - Local UI click SFX (`./system/sounds/ux/click/default.wav`; `modern`, `sci-fi`, `tonal` also included).
- **Dynamic Cover Images & Card Sizing:**
  - Reads `cover` (e.g. `opengraphimage.png`) and `dimensions` (`{ width, height }`) from `app.json` to render crisp cards matching each app's aspect ratio.
- **Game / App Launching (IPC):**
  - Pressing `Enter` launches the app's `exec` via `child_process.spawn`, hides `metrOS`, and restores/focuses `metrOS` on exit.

## Planned / Master Roadmap
- **v0.2-dev — Dual App Runner (`main.js`):**
  - Keep launching inside `metrOS/main.js` (no separate daemon).
  - `"type": "native"` (default): `spawn(exec, args)` + hide/restore `metrOS`.
  - `"type": "web"`: fullscreen child `BrowserWindow` with `url` + optional `userAgent` (`Esc` closes back to rail). First target: **YouTube TV** (`youtube.com/tv` + Tizen UA).
  - DRM streaming (**Netflix**, **Amazon Prime**): launch via system Chrome/Chromium `--kiosk --app=<url>` as `"type": "native"` for Widevine DRM support.
- **v0.3 — `metroHub` App Store:**
  - Static curated `store.json` hosted on GitHub Pages or Vercel (\$0, zero backend).
  - Web apps install by downloading `app.json` + cover into `system/user/apps/<id>/`; native apps (Jellyfin, Kodi, RetroArch, Moonlight) run their installer and write `app.json`.
- **PS4 Orbis OS Audit Added:** Function Area + Content Area split, Game Info Panel (`↓`), Quick Menu sidebar (`Q` / `Home`), Folders (2×2 preview), Library tile (far right), Notifications Center, per-game ambient music, Storage & Devices settings, and optional Capture Gallery. (Skipping PSN/Trophies/Store/Party Chat.)
- **Phase 1 — Foundation Polish:**
  - Fix escaped commas in font URLs, add `backgroundColor: "#070d0f"` + `ready-to-show` (eliminate white startup flash), CSS `:root` theme tokens, safe `try/catch` in `scanApps()`, subtitle truncation (`...`), `Roblox`/missing-cover gradient + monogram fallback, `tabular-nums` clock, `user-select: none`.
- **Phase 2 — PS4 Home Layout:**
  - Horizontal rail uses `flex-shrink: 0` so cards **never squish** — they keep their real `app.json` width and scroll smoothly right/left with GSAP.
  - Floating top utility bar (logo, `metroWand` pill, Wi-Fi, Volume, Display, Settings, Power, Clock).
  - Dynamic Hero Stage (debounced `0.4s` backdrop crossfade, `logo` support, metadata chips, `START` pill).
  - Bottom contextual hint bar (dynamic Keyboard vs. Gamepad glyphs).
  - Horizontal rail auto-scroll, `↑/↓` navigation to top bar, and `+ Add App` tile.
- **Phase 3 — Unified Input & Audio:**
  - Gamepad API support (D-pad + Left Stick radial deadzone `0.25` + `350ms/120ms` repeat delay).
  - Distinct SFX slots (`navigate`, `confirm`, `back`, `error`, `launch`, `boot`) + sound pack switcher (`default`, `modern`, `sci-fi`, `tonal`).
  - Auto-hiding mouse cursor (`cursor: none` after `2–3s` idle).
- **Phase 4 — Settings & Personalization (`system/config/settings.json`):**
  - Preset themes & customizable wallpapers (Vanta Fog presets, image picker + dim/blur slider).
  - Clock `12h/24h`, Reduced Motion mode, Overscan Safe Area slider (`0%–10%`), Audio/Display controls.
- **Phase 5 — Library Management:**
  - Manual **Add App** native file picker + `app.json` generator.
  - **App Options** menu (Launch, Pin, Edit, Reveal Folder, Remove with confirmation).
  - `lastPlayed` / `playtime` tracking in `system/user/data/library.json`, launch loading transition, and error toasts.
- **Phase 6 — Ecosystem & Raspberry Pi Kiosk Boot:**
  - `metroLink` status bridge (`metroWand` connected/battery pill + toast notifications).
  - Linux/Pi controls (`nmcli` Wi-Fi, ALSA/PipeWire audio, **Projector / HDMI** switch, Reboot/Shutdown).
  - Idle dim/screensaver, pause `VANTA.FOG` while apps run, Raspberry Pi OS Lite kiosk auto-boot + boot splash.
