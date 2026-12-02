# Skill Ventures — landing page

Static site, no build step. Open `index.html` or serve the folder.

- `index.html` — page structure and copy
- `assets/js/orgs.js` — **all organization data and brand colours** (add or edit a brand here)
- `assets/js/site.js` — rendering and interactions
- `assets/css/site.css` — styles; group tokens are at the top under `:root`
- `assets/fonts/` — Archivo (variable) and JetBrains Mono, self-hosted
- `logos/`, `samples/` — organization logos and work samples
- `Universe.html`, `Home.html` — earlier design directions, kept for reference

## Adding an organization
Append one object to `orgs` in `assets/js/orgs.js` (name, url, services, logo, colours, media).
The hero, showcase, ecosystem map, contact links and footer all update from it.
Colours marked `provisional: true` were not verified against a brand asset.
