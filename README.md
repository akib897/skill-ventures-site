# Skill Ventures — landing page

Static site, no build step. Open `index.html` or serve the folder.

- `index.html` — the landing page (pipeline layout, after the Skill Videos "post pipeline" section)
- `assets/js/orgs.js` — **all organization data and brand colours** (add or edit a brand here)
- `assets/js/pipeline.js`, `assets/css/pipeline.css` — the landing page's behaviour and styles
- `concept-ecosystem.html` (+ `site.js`, `site.css`) — the earlier multi-section concept, kept as a backup
- `assets/fonts/` — Archivo (variable) and JetBrains Mono, self-hosted
- `logos/`, `samples/` — organization logos and work samples
- `Universe.html`, `Home.html` — earlier design directions, kept for reference

## Adding an organization
Append one object to `orgs` in `assets/js/orgs.js` (name, url, services, logo, colours, media).
The pipeline columns and footer update from it; `art` picks the column's line animation and `readout` its status chip.
Colours marked `provisional: true` were not verified against a brand asset.
