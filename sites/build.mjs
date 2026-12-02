// Assemble the Freebuff Sites deploy package: node sites/build.mjs
// Output: sites-build/{deploy.json,worker.js,public/} — generated, never committed.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "sites-build");
const PUBLIC = join(OUT, "public");
const ASSETS = ["index.html", "404.html", "styles.css", "favicon.ico"];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(PUBLIC, "vendor"), { recursive: true });
mkdirSync(join(PUBLIC, "api"), { recursive: true });
for (const file of ASSETS) cpSync(join(ROOT, file), join(PUBLIC, file));
cpSync(join(ROOT, "vendor/three.min.js"), join(PUBLIC, "vendor/three.min.js"));
cpSync(join(ROOT, "api/health.json"), join(PUBLIC, "api/health.json"));

writeFileSync(
  join(OUT, "worker.js"),
  `// Serves the static build and falls back to the rig's 404 page.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404 || url.pathname.startsWith("/api/")) return asset;
    const notFound = await env.ASSETS.fetch(new URL("/404.html", url));
    return new Response(notFound.body, { status: 404, headers: notFound.headers });
  },
};
`,
);
writeFileSync(
  join(OUT, "deploy.json"),
  JSON.stringify(
    {
      entrypoint: "worker.js",
      compatibilityDate: "2026-12-02",
      modules: [{ name: "worker.js", type: "esm", path: "./worker.js" }],
      assetsDirectory: "./public",
    },
    null,
    2,
  ) + "\n",
);

console.log("built sites-build/ — deploy it with sites-build/deploy.json");
