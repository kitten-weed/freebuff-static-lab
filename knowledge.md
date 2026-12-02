# knowledge.md — freebuff-static-lab

Project context for Freebuff/Codebuff (`/init` convention). Freebuff reads this on every run.

## What this is
Zero-build static rig for testing GitHub Pages + local serve. Root `index.html` is the Freebuff terminal-altar promo page (Three.js r128, vendored at `vendor/three.min.js` — no CDN) with a CTA to freebuff.com. Also served: `api/health.json` probe, `404.html` fallback, `favicon.ico`, `styles.css` (404 page only). `app.js` is the retired test-rig probe; the root page no longer loads it.

## Run / verify (always do this after edits)
- `npm start` → http://localhost:8080
- `npm test` → boots `serve.cjs` on :8123, asserts index 200 + promo markers, `vendor/three.min.js` served as JS at its full on-disk size, `favicon.ico` 200, `api/health.json` `{status:"ok"}`, 404 fallback

## Deploy
- **Freebuff Sites (live)**: `node sites/build.mjs`, then deploy `.sites-build/deploy.json` with the Sites tool. Production: https://static-lab-hwxyxq.freebuff.site. The package is generated, not committed.
- **GitHub Pages**: push to `main` → `.github/workflows/pages.yml` stamps `api/health.json.sha`, uploads `./` as the Pages artifact, deploys. Source must be **GitHub Actions** in Settings → Pages. Runs currently fail before starting: GitHub reports *"The job was not started because your account is locked due to a billing issue."* Resolve billing, then re-run the workflow; the site will move to Pages.

## Conventions
- No framework, no build step, no secrets in tree. Keep `api/` PII-free (the Pages artifact is public).
- Root `index.html` is the user's promo page — keep it byte-faithful unless asked. `npm test` pins its title, CTA and script tag, so update `smoke.mjs` whenever the page changes.
- Trust: repo `.agents/` + `mcp.json` need consent — interactive prompt on `freebuff`, or `freebuff --trust-agents` / `CODEBUFF_TRUST_AGENT_DIRS=1` in CI.
