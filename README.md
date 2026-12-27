# Sri Pada — The Sacred Ascent

A mobile-first bilingual Sri Pada experience whose main action opens an authentic third-party 360° panoramic walkthrough of the Hatton–Nallathanniya route.

## Features

- Main experience: an in-page 360° panoramic route tour hosted by HikingTrailView, captured on 19 March 2018; users scroll to the tour, drag to look and follow green arrows uphill (yellow arrows lead down). A direct open-in-new-tab link is provided in case the host blocks embedding.
- Desktop keyboard and mouse controls (W/A/S/D or arrow keys; mouse to look).
- Mobile touch movement and look controls.
- Sinhala / English interface toggle.
- The original experimental Three.js/photo-scene code is retained in the repository but is not required to load or launch the authentic 360° tour.
- Ambient wind sound and a summit bell generated locally with the Web Audio API.
- Route progression, altitude estimate, landmark guide, full-screen mode and photo attribution panel.
- No backend, account, or API key required.
- Lightweight transparent Three.js atmosphere and a visible startup fallback if WebGL/CDN loading fails.

## Open the site

**https://nightowl-vpn.github.io/-sripada-immersive/**

## GitHub Pages deployment

Pages should be configured to use **GitHub Actions** under repository **Settings → Pages → Build and deployment → Source**.

The repository includes the official-style deployment workflow at `.github/workflows/static.yml`. It deploys the static site automatically on pushes to `main`, or can be started manually from **Actions → Deploy static content to Pages → Run workflow**.

The repository contains a static site. No build command or package installation is required.

## Controls

- Desktop: click **Begin the ascent**, then use **W/A/S/D** or arrow keys to walk. Move the mouse to look around. Press **Esc** to release the mouse.
- Mobile: tap **Begin the ascent** (or tap the hero text area) to enter the photo-immersive journey. Hold a D-pad arrow to walk continuously, or tap once for a short step. Drag the right look pad or any open landscape area to look around. The D-pad has a release grace period so very short taps still move.
- Use the sound button to enable or disable ambient audio.
- Use the language button to switch between Sinhala and English.

## Project files

- `index.html` — page structure, interface and image references.
- `styles.css` — responsive visual design and mobile layout.
- `app.js` — Three.js scene, movement, controls, audio and language switching.
- `CREDITS.md` — photo attribution and licence references.
- `.github/workflows/static.yml` — automatic GitHub Pages deployment.

## Important accuracy note

This is an interactive photographic simulation, not a photogrammetric scan, live 360° capture, true free-roaming 3D replica or surveyed navigation system. Real photographs are cross-faded and given parallax, cloud, mist and dawn-light effects as the user progresses. Route movement and displayed altitude/progress are illustrative estimates, not surveyed measurements or GPS directions. Use current official/local trail guidance for a real pilgrimage.

For a more photorealistic next phase, add licensed 360° panoramas, trail-level photography, a georeferenced terrain heightmap, accurate landmark locations and photogrammetry/3D scans where permissions allow.

## External dependencies

The 360° route is hosted by HikingTrailView and embedded by reference; the original content and panorama viewer remain on the host's servers. The host states that the panoramic tour was captured on 19 March 2018. It is a sequence of recorded panorama viewpoints, not continuous video or a live 3D reconstruction. If embedding is blocked by the host or browser, use the direct link shown in the tour header. The landing page and tour launcher do not require WebGL or Three.js.
