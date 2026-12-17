# ANANT — 3D Universe Explorer

ANANT is a responsive, installable web app for exploring a curated set of astronomical objects in an interactive 3D scene.

## Open ANANT on a phone

The intended public app URL is **https://sv5759336-sys.github.io/anant-universe-explorer/**. The repository owner must first enable Pages in **Settings → Pages → Build and deployment → Source: GitHub Actions**. The first automatic deployment could not enable that setting because this session's GitHub integration lacks Pages-settings permission. After enabling it, rerun the **Deploy ANANT to GitHub Pages** workflow.

- **Android:** open the link in Chrome, then choose **Install app** from the browser menu.
- **iPhone/iPad:** open the link in Safari, tap **Share**, then **Add to Home Screen**.
- The app shell can reopen offline after its first successful load. NASA APOD and other external sources still require internet.

## Run locally

Requires Python 3 and a modern browser:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. For browser installation, use the public HTTPS address above; most mobile browsers do not allow service workers on plain HTTP LAN addresses.

## Included

- Responsive phone/desktop layout and installable PWA manifest.
- 3D Solar System and deep-sky scenes, object selection, source-linked facts, search and assistant navigation commands.
- Downloadable object records (JSON) and current 3D scene renders (PNG).
- NASA Astronomy Picture of the Day when the public API is reachable.
- Offline app-shell cache and an interactive projection fallback if the Three.js CDN cannot load.

## Scientific scope

Object artwork is generated procedurally in the browser, not real or AI-generated scientific imagery. Scene scale, deep-sky positions and orbital animation are illustrative, not ephemerides. The catalogue is a small curated sample. This release does not provide a connected generative-AI model, complete live catalogues, live satellite tracking or full-resolution planetary terrain. Unknown or unavailable information is not filled in.

No paid API, account or dependency is required. Internet access is needed for hosted fonts, the Three.js CDN and live NASA content.
