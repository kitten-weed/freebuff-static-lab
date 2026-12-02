# freebuff — the $0 coding agent

A low-poly WebGL terminal altar for [freebuff](https://freebuff.com/), live at **https://kittenw33d.freebuff.site**, with a Freebuff community listing submitted by the author. Zero-build: plain HTML, one vendored Three.js file, no dependencies.

![freebuff terminal altar](og.png)

This repo also carries the GitHub Pages + Freebuff Sites test rig (Student Pack): push to `main` → Pages URL. Freebuff edits here locally or via Cloud.

## Live page

The root page is the Freebuff terminal-altar promo (`index.html` + vendored `vendor/three.min.js`, r128). It is live at **https://kittenw33d.freebuff.site** (Freebuff Sites), and its community listing has been submitted. The public feed may show it only after review; the listing fields themselves live in the Sites Publish panel.

Share metadata is wired for the listing: `og.png` (1200×630 OG/Twitter card), `icon.svg` + `favicon.ico` + `apple-touch-icon.png` + 192/512 PNG icons, and `site.webmanifest`. `social-preview.png` (1280×640) is ready for the GitHub repo's **Settings → Social preview**.

```bash
node sites/build.mjs    # assembles sites-build/ for the Sites deploy
```

GitHub Pages mirrors the same files on push to `main` via `pages.yml`; those runs are currently blocked by a billing lock on the account.

## Quick start

```bash
cd ~/Desktop/freebuff-static-lab
npm start          # http://localhost:8080
npm test           # smoke: metadata, icons, manifest, three.js, api, 404
```

Freebuff:

```bash
npm install -g freebuff
freebuff           # reads knowledge.md + AGENTS.md, edits, runs npm test
freebuff --trust-agents  # CI / non-interactive (repo .agents + mcp.json)
```

## Pages wiring (2 clicks after push)

1. Push repo to GitHub (commands in `PUSH.md`), then **Settings → Pages → Source: GitHub Actions**.
2. Push to `main` → workflow `pages.yml` deploys `./` (with `GITHUB_SHA` stamped into `api/health.json`). URL: `https://<user>.github.io/freebuff-static-lab/`.
3. **Enforce HTTPS** in Pages settings once DNS settles. Custom domain: copy `CNAME.example` → `CNAME`, add domain in Pages settings.

## Live listing

Public page: **https://freebuff.com/community/p/01a2350c-fb47-75c7-afbe-abc502f78834**

As of 2026-12-02 the auto-generated listing still reads **“freebuff referral landing page”**, with the blurb *“A single-screen 3D animated “freebuff” logo with a rotating tagline and a referral link out to freebuff.com. There is nothing to play or use here.”*, category **Business**, and tags `referral`, `landing-page`, `shader`, `animation`. Those fields live on the listing record, not in this repo: update them in the Sites **Publish** panel with the copy below. The site's head metadata does not rewrite an existing listing.

## Listing copy

Use this in the Freebuff Sites **Publish → Community listing** panel (or wherever the listing fields are editable):

- **Title:** `freebuff — the $0 coding agent`
- **Description:** `A low-poly WebGL terminal altar for freebuff — the coding agent that edits your repo, runs the tests and ships, paid for by ads instead of your card. Click the pedestal, keep your secrets local, and code for $0.`
- **Category:** Tools (choose Creative instead if you want to present it as a 3D art piece)
- **Tags:** `freebuff`, `coding-agent`, `threejs`, `webgl`, `terminal`

### GitHub repo About (copy/paste)

- **Description:** `A low-poly WebGL terminal altar for freebuff — the $0 coding agent.`
- **Website:** `https://kittenw33d.freebuff.site/`
- **Topics:** `freebuff`, `coding-agent`, `threejs`, `webgl`, `static-site`, `promo`
- **Social preview:** repo **Settings → Social preview** → upload `social-preview.png` (1280×640). GitHub does not expose social-preview uploads through its API, so this one is a browser step.

The repo name (`freebuff-static-lab`) is deliberately left alone: renaming it changes the Pages and clone URLs. The README title and About panel carry the product name instead.

### Handoff checklist

- [ ] Replace the four live-listing fields with the copy above.
- [ ] Set the GitHub **About** description, website and topics; upload `social-preview.png` as the social preview.
- [ ] Re-open the public listing and confirm the new title and blurb.

## What's inside (bells)

| Bell | File |
|---|---|
| Pages deploy (artifact, no branch) | `.github/workflows/pages.yml` |
| CI smoke on every push/PR | `.github/workflows/ci.yml` |
| PR preview artifact | `ci.yml` upload-artifact |
| Local zero-dep server | `serve.cjs` |
| Smoke test | `smoke.mjs` |
| Share card | `og.png`, `social-preview.png` |
| Icons + install metadata | `icon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` |
| Freebuff context | `knowledge.md`, `AGENTS.md`, `.agents/mcp.json` |
| Codespaces (Student Pro) | `.devcontainer/devcontainer.json` |
| Dependabot + security | `.github/dependabot.yml`, `SECURITY.md` |
| Templates | PR template, bug/feature forms |

## Student Pack to claim (already verified)

- **GitHub Pro**: private repos + Pages on private + protected branches — automatic.
- **Codespaces Pro allowance**: this repo has a devcontainer, just open in Codespaces.
- **Copilot Student**: free with AI credits — check current allowance on activation.
- **Domains**: 1× `.me` (Namecheap) + 1× 25+ TLDs (Name.com) + 1× `.TECH` — point one at Pages via `CNAME`.
- **DigitalOcean $200/yr**: separate static/VM hosting if Pages limits pinch. **Azure $100**: no card needed.
- Claim page: `https://education.github.com/pack/offers`.
