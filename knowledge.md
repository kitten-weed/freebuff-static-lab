# knowledge.md — freebuff-static-lab

Project context for Freebuff/Codebuff (`/init` convention). Freebuff reads this on every run.

## What this is
Zero-build static rig. Root `index.html` is the Freebuff terminal-altar promo page (Three.js r128, vendored at `vendor/three.min.js` — no CDN) with a CTA to freebuff.com. Its head carries the community-listing metadata: title, description, canonical, Open Graph / Twitter card pointing at the production host, the `icon.svg` + PNG icon set, and `site.webmanifest`. `og.png` (1200×630) is the share card; `social-preview.png` (1280×640) is the file to upload as the GitHub repo social preview. Also served: a self-contained `404.html` and the `api/health.json` probe (used by Pages). The old test-rig landing page, `app.js` and `styles.css` are retired — see git history.

## Run / verify (always do this after edits)
- `npm start` → http://localhost:8080
- `npm test` → boots `serve.cjs` on :8123 and checks the listing title/description/canonical/OG/ratgames link, relative icon wiring, the ICO and 180×180 PNG signatures, the manifest content-type (`application/manifest+json`) and relative icons, `og.png` at 1200×630, `vendor/three.min.js` served as JS at its full on-disk size, `api/health.json` `{status:"ok"}`, and the branded self-contained 404.

## Deploy
- **Freebuff Sites (live, canonical)**: `node sites/build.mjs`, then deploy `sites-build/deploy.json` with the Sites tool. Production: https://kittenw33d.freebuff.site. The package is `index.html`, `404.html`, `vendor/three.min.js`, the icon set (`favicon.ico`, `icon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), `site.webmanifest`, `og.png`, `social-preview.png` plus a generated worker — no `api/`, and it is generated, never committed.
- **GitHub Pages**: push to `main` → `.github/workflows/pages.yml` stamps `api/health.json.sha`, uploads `./` as the Pages artifact, deploys. Source must be **GitHub Actions** in Settings → Pages. Runs currently fail before starting: GitHub reports *"The job was not started because your account is locked due to a billing issue."* Resolve billing, then re-run the workflow; Pages then mirrors the same page. Icon/manifest links are relative and the 404 links to the Sites canonical so the subpath mirror works; canonical and OG URLs stay absolute on the Sites host.

## Conventions
- No framework, no build step, no secrets in tree. Keep `api/` PII-free (the Pages artifact is public).
- Root `index.html` is the user's promo page. The header dot is a deliberately quiet link to kitten-weed's ratgames site; leave it subtle. `npm test` pins the listing title, description, canonical, OG image, ratgames link, icons, manifest and CTA, so update `smoke.mjs` whenever any of those change.
- Site assets are committed binaries (generated once with a local Pillow script that is deliberately not part of the zero-dep build). Keep `og.png` at 1200×630 and `social-preview.png` at 1280×640. The `?v=3` token on icons and the OG image is an edge-cache buster: bump it in `index.html` and `site.webmanifest` when replacing the art.
- Trust: repo `.agents/` + `mcp.json` need consent — interactive prompt on `freebuff`, or `freebuff --trust-agents` / `CODEBUFF_TRUST_AGENT_DIRS=1` in CI.
