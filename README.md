# Skill Ventures — landing page

Static site, no build step. Open `index.html` or serve the folder.

- `index.html` — the landing page
- `assets/js/orgs.js` — **all organization data and brand colours** (add or edit a brand here)
- `assets/js/ventures.js`, `assets/css/ventures.css` — the landing page behaviour and styles
- `concept-ecosystem.html` (+ `site.js`, `site.css`) — the earlier multi-section concept, kept as a backup
- `assets/fonts/` — Archivo (variable) and JetBrains Mono, self-hosted
- `logos/`, `samples/` — organization logos and work samples
- `Universe.html`, `Home.html` — earlier design directions, kept for reference

## Adding an organization
Append one object to `orgs` in `assets/js/orgs.js` (name, url, services, logo, colours, media).
The organization columns and footer update from it; `line`, `svc`, `stats` and `work` are what each open column shows (taken from the galaxy version).
Brand colours come from each organization's logo or website theme (AULEEK: black and white, from auleek.com).
