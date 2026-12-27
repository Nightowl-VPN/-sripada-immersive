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

## Open the site

Once GitHub Pages is enabled and the deployment has completed:

**https://nightowl-vpn.github.io/-sripada-immersive/**

## Enable GitHub Pages (one-time setup)

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. The repository already contains a deployment workflow at `.github/workflows/deploy.yml`. After selecting GitHub Actions, open the **Actions** tab and rerun the latest **Deploy Sri Pada to GitHub Pages** workflow (or push another commit).
4. When the workflow succeeds, open the live URL shown in the Pages settings.

The repository contains a static site. No build command or package installation is required.

## Controls

- Desktop: click **Begin the ascent**, then use **W/A/S/D** or arrow keys to walk. Move the mouse to look around. Press **Esc** to release the mouse.
- Mobile: use the directional pad to walk and drag the look control to turn.
- Use the sound button to enable or disable ambient audio.
- Use the language button to switch between Sinhala and English.

## Project files

- `index.html` — page structure, interface and image references.
- `styles.css` — responsive visual design and mobile layout.
- `app.js` — Three.js scene, movement, controls, audio and language switching.
- `CREDITS.md` — photo attribution and licence references.

## Important accuracy note

This is an experimental digital interpretation, not a photogrammetric scan or a surveyed replica of Sri Pada. The mountain, path, stairs, shelters and summit structures are procedurally modelled. The represented Hatton–Nallathanniya route is illustrative; this site is not a navigation tool, GPS guide, official pilgrimage resource, or substitute for current local safety advice. Terrain, route geometry, landmarks and displayed altitude/progress are not surveyed measurements.

For a more photorealistic next phase, add licensed 360° panoramas, trail-level photography, a georeferenced terrain heightmap, accurate landmark locations and photogrammetry/3D scans where permissions allow.

## External dependencies

Three.js and its PointerLockControls module are loaded from jsDelivr at runtime. Google Fonts are loaded from Google Fonts. Wikimedia Commons images are loaded from their file endpoints. An internet connection is required for these external resources.
