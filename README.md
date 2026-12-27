# Sri Pada — The Sacred Ascent

A mobile-friendly, bilingual 3D browser experience inspired by the Sri Pada pilgrimage in Sri Lanka.

## Features

- First-person 3D ascent with a procedurally modelled mountain environment, forest, stairway, handrails, rest shelters, mist and summit scene.
- Desktop keyboard and mouse controls (W/A/S/D or arrow keys; mouse to look).
- Mobile touch movement and look controls.
- Sinhala / English interface toggle.
- Journey progress, illustrative altitude indicator and route guide.
- Ambient wind sound and a summit bell generated locally with the Web Audio API.
- Photographic references from Wikimedia Commons, with attribution links in the interface and in `CREDITS.md`.
- No backend, account, or API key required.
- Optimized instanced geometry for lighter mobile rendering and a visible startup fallback if WebGL/CDN loading fails.

## Open the site

**https://nightowl-vpn.github.io/-sripada-immersive/**

## GitHub Pages deployment

Pages should be configured to use **GitHub Actions** under repository **Settings → Pages → Build and deployment → Source**.

The repository includes the official-style deployment workflow at `.github/workflows/static.yml`. It deploys the static site automatically on pushes to `main`, or can be started manually from **Actions → Deploy static content to Pages → Run workflow**.

The repository contains a static site. No build command or package installation is required.

## Controls

- Desktop: click **Begin the ascent**, then use **W/A/S/D** or arrow keys to walk. Move the mouse to look around. Press **Esc** to release the mouse.
- Mobile: tap **Begin the ascent** (or tap the hero text area) to enter the 3D journey. Use the directional pad to walk and drag the look control to turn.
- Use the sound button to enable or disable ambient audio.
- Use the language button to switch between Sinhala and English.

## Project files

- `index.html` — page structure, interface and image references.
- `styles.css` — responsive visual design and mobile layout.
- `app.js` — Three.js scene, movement, controls, audio and language switching.
- `CREDITS.md` — photo attribution and licence references.
- `.github/workflows/static.yml` — automatic GitHub Pages deployment.

## Important accuracy note

This is an experimental digital interpretation, not a photogrammetric scan or a surveyed replica of Sri Pada. The mountain, path, stairs, shelters and summit structures are procedurally modelled. The represented Hatton–Nallathanniya route is illustrative; this site is not a navigation tool, GPS guide, official pilgrimage resource, or substitute for current local safety advice. Terrain, route geometry, landmarks and displayed altitude/progress are not surveyed measurements.

For a more photorealistic next phase, add licensed 360° panoramas, trail-level photography, a georeferenced terrain heightmap, accurate landmark locations and photogrammetry/3D scans where permissions allow.

## External dependencies

Three.js is loaded from a primary and two fallback CDN sources at runtime. Google Fonts are loaded from Google Fonts. Wikimedia Commons images are loaded from their file endpoints. An internet connection is required for these external resources.
