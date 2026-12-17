PROJECT ANANT (अनंत) — 3D Universe Explorer

This is one responsive browser application. See README.md for full setup, phone-install steps, data-source details and limitations.

RUN LOCALLY
1. Extract the project ZIP.
2. Install Python 3 if it is not already available.
3. Open a terminal in this folder and run:
   python3 -m http.server 8000
4. Open http://localhost:8000 in a modern browser.
5. Internet is required for hosted 3D libraries, map tiles, textures, live data and AI services.

OPEN ON A PHONE
- Intended public HTTPS app: https://sv5759336-sys.github.io/anant-universe-explorer/
- The repository owner must enable GitHub Pages in Settings > Pages > Build and deployment > Source: GitHub Actions, then run the Deploy ANANT to GitHub Pages workflow.
- Android: open the HTTPS app in Chrome and choose Install app.
- iPhone/iPad: open the app in Safari, tap Share, then Add to Home Screen.

IMPORTANT LIMITS
- This is a research prototype with partial object coverage, not a complete Universe map.
- JPL Horizons and CelesTrak station data are fetched live when available; the on-screen spatial scale is illustrative.
- Pune, Akluj, Maharashtra and India have bundled approximate location coordinates; other place searches need the live Photon service.
- Earth uses a 3D ellipsoid with OpenStreetMap raster tiles. There is no 2D map, terrain, satellite imagery layer or street view.
- Gemini requires the user's own API key. A local WebGPU model may be used as fallback, with a large first download.
- AI output and third-party data may be incomplete or unavailable. Verify scientific claims at the linked sources.
- No paid dependency or API is bundled. No paid service should be added without permission.
