# static-preview skill
How to preview this rig: `npm start` (http://localhost:8080), `npm test` for smoke.
Live copy: `node sites/build.mjs`, then deploy `sites-build/deploy.json` to Freebuff Sites (https://static-lab-hwxyxq.freebuff.site). Pages mirrors the same files on push to `main` but is blocked by a billing lock; PR preview is an Actions artifact `preview-<sha>`.
