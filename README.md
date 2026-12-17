# ANANT — 3D Universe Explorer

ANANT is a responsive, installable web application for exploring a supported set of Solar System objects, selected deep-sky objects and Earth locations in a shared 3D interface. It is an evolving research prototype, not a complete Universe map or a substitute for scientific catalogues.

## Open ANANT on a phone

The intended public app URL is **https://sv5759336-sys.github.io/anant-universe-explorer/**. GitHub Pages must first be enabled by the repository owner in **Settings → Pages → Build and deployment → Source: GitHub Actions**. The GitHub integration used for this project could not change that setting. After enabling Pages, rerun **Deploy ANANT to GitHub Pages**.

- **Android:** open the HTTPS link in Chrome, then choose **Install app** from the browser menu.
- **iPhone/iPad:** open it in Safari, tap **Share**, then **Add to Home Screen**.

The app shell is cached for offline reopening after its first successful load. Live catalogues, AI, imagery and map tiles need internet.

## Run locally

Requires Python 3 and a modern browser:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Hosted Three.js, CesiumJS, textures, fonts and remote data services require internet access. If Three.js cannot load, ANANT uses a local interactive projection fallback; that fallback is not the full WebGL experience.

## Included features

- Responsive phone/desktop layout, PWA installation support, offline app-shell caching and downloadable JSON/PNG exports.
- Three.js Solar System/deep-sky scene with selection, search, camera controls and source-linked object profiles.
- CesiumJS 3D Earth globe with OpenStreetMap raster tiles and Photon/OpenStreetMap place search/reverse lookup. There is no 2D map mode, terrain or street-level imagery.
- Offline place lookup for Pune, Akluj, Maharashtra and India; other Earth locations require the Photon place service.
- Major-body surface textures loaded from the [Solar System Scope texture catalogue](https://www.solarsystemscope.com/textures/) when reachable; procedural visuals are used as fallback.
- On-demand JPL Horizons vectors for supported planets and the Moon. The displayed timestamp and data source are shown; requests can fail, and scene scale/visual placements remain illustrative.
- CelesTrak station-group TLE data propagated with satellite.js when reachable. This is not a comprehensive satellite catalogue; TLE accuracy degrades with age.
- Best-effort object searches through the NASA Exoplanet Archive, JPL Small-Body Database, SIMBAD and Photon. Results depend on each service and are not an exhaustive synchronized catalogue.
- NASA Astronomy Picture of the Day and links to official NASA, ISRO and ESA sources.
- Gemini generative answers when a user supplies an API key in Settings; the key is stored in browser local storage and sent directly from the browser to Google. Without a key, or after a Gemini 429/503 response, ANANT can attempt a WebGPU on-device model. Its first download is large and availability depends on the device/browser.
- Local navigation commands such as “take me to Mars” and “show the Moon”.

## Scientific and service limitations

- This app does not contain every known celestial body. Catalogues are curated and live search is best-effort.
- JPL vectors and TLE propagation are real data when successfully fetched; the rendered scale, fallback orbital motion and many object placements are illustrative, not a fully calibrated astronomical simulator.
- Earth imagery is OpenStreetMap raster tiles on an ellipsoid. There is no terrain, satellite imagery layer, street view or Apple/Google Maps imagery.
- Surface textures are third-party assets and are not guaranteed to be authentic mission photographs or accurate scientific maps. See the [Solar System Scope texture catalogue](https://www.solarsystemscope.com/textures/) for its asset and license details.
- Gemini and local-model answers can be incomplete or wrong. Verify research claims using the linked primary sources. ANANT does not promise that generated answers are current or scientifically validated.
- API availability, quotas, browser CORS rules, licensing and terms can change. No paid dependency or API is required or bundled; Gemini requires the user's own key and is subject to Google's terms and quotas.
- A GitHub Pages URL is not usable until Pages is enabled and a deployment succeeds.

## Main files

- `index.html` — application structure and PWA metadata
- `app.js` — rendering, object profiles, search, APIs and assistant
- `style.css` — responsive visual design
- `sw.js` — app-shell service worker
- `manifest.webmanifest`, `icon.svg` — installation assets
