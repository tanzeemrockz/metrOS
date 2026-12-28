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
  - Local offline fonts (`Google Sans`, `Grenze Gotisch`, `Playfair Display`, `Lora`).
  - Live 24-hour clock (`#clock-header`).
  - `VANTA.FOG` animated teal WebGL background (with `three@0.134.0`).
  - Snappy GSAP arrow-key navigation (`←` / `→`, `0.14s`, `expo.out`).
  - Local UI click SFX (`./system/sounds/ux/click/default.wav`).

- **Dynamic Cover Images & Card Sizing:**
  - Reads `cover` (e.g. `opengraphimage.png`) and `dimensions` (`{ width, height }`) from `app.json` to render crisp cards matching each app's aspect ratio.

- **Game / App Launching (IPC):**
  - Pressing `Enter` launches the app's `exec` via `child_process.spawn`, hides `metrOS`, and restores/focuses `metrOS` on exit.

## Planned / In Progress
- **Manual App Import:**
  - File picker / UI flow so users can add apps without editing folders manually.
- **Floating PS4 Top Bar & Status Icons:**
  - Clean floating bar with `metroWand` connected status, Wi-Fi, Audio, and Clock.
- **System Controls:**
  - Display output switching (**Projector / HDMI**), Audio, Wi-Fi, Power (Sleep / Reboot / Shutdown).
- **Customizable Wallpapers & Themes:**
  - Configurable under the **Settings** menu (switch color palettes, fog/wave colors, or custom background wallpapers).
- **Subtitle Truncation (`...`):**
  - Automatically shorten overly long app subtitles with an ellipsis (`...`) so cards stay clean and uniform.
- **`metroLink` Integration:**
  - Live status & spell/controller coordination with `metroWand` and the left-hand controller.
- **Raspberry Pi Kiosk Boot:**
  - Raspberry Pi OS Lite + auto-login directly into fullscreen `metrOS`.
