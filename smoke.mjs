// Smoke test: boot serve.cjs on an ephemeral port, assert 200s + JSON probe.
import { spawn } from "child_process";
import { statSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const HERE = dirname(fileURLToPath(import.meta.url));
const PORT = 8123;
const server = spawn("node", [join(HERE, "serve.cjs")], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ["ignore", "pipe", "pipe"],
});

const fail = (msg) => {
  console.error("SMOKE FAIL:", msg);
  server.kill();
  process.exit(1);
};
const ok = (msg) => console.log("SMOKE OK:", msg);

await new Promise((r) => setTimeout(r, 800));
try {
  const index = await fetch(`http://localhost:${PORT}/`);
  if (index.status !== 200) fail(`index -> ${index.status}`);
  const html = await index.text();
  if (!html.includes("<title>freebuff — the $0 coding agent</title>"))
    fail("index missing the listing title");
  if (!html.includes('name="description"')) fail("index missing meta description");
  if (html.includes('name="robots"')) fail("index still tells crawlers to stay away");
  if (!html.includes('rel="canonical" href="https://kittenw33d.freebuff.site/"'))
    fail("index missing canonical URL");
  if (!html.includes('property="og:image" content="https://kittenw33d.freebuff.site/og.png?v=2"'))
    fail("index missing absolute og:image");
  if (!html.includes('name="twitter:card" content="summary_large_image"'))
    fail("index missing twitter card");
  if (!html.includes('href="https://kitten-weed.github.io/ratgames/"'))
    fail("index lost the ratgames link");
  for (const href of ["/icon.svg?v=2", "/apple-touch-icon.png?v=2", "/site.webmanifest?v=2"])
    if (!html.includes(href)) fail(`index missing icon wiring (${href})`);
  if (!html.includes('id="cta"')) fail("index missing marker (cta)");
  if (!html.includes("./vendor/three.min.js")) fail("index missing three.js script tag");
  ok("index 200 + freebuff promo and listing metadata");

  const three = await fetch(`http://localhost:${PORT}/vendor/three.min.js`);
  if (three.status !== 200) fail(`vendor/three.min.js -> ${three.status}`);
  const type = three.headers.get("content-type") || "";
  if (!type.includes("javascript")) fail(`three.min.js content-type "${type}"`);
  const lib = await three.text();
  const onDisk = statSync(join(HERE, "vendor/three.min.js")).size;
  if (Buffer.byteLength(lib) !== onDisk)
    fail(`three.min.js served ${Buffer.byteLength(lib)} of ${onDisk} bytes`);
  if (!lib.includes("Three.js Authors")) fail("three.min.js missing license header");
  ok(`vendor/three.min.js served whole (${onDisk} bytes)`);

  const icon = await fetch(`http://localhost:${PORT}/favicon.ico`);
  if (icon.status !== 200) fail(`favicon.ico -> ${icon.status}`);
  ok("favicon.ico 200");

  const svg = await fetch(`http://localhost:${PORT}/icon.svg`);
  if (svg.status !== 200) fail(`icon.svg -> ${svg.status}`);
  const svgType = svg.headers.get("content-type") || "";
  if (!svgType.includes("svg")) fail(`icon.svg content-type "${svgType}"`);
  ok("icon.svg 200");

  const touch = await fetch(`http://localhost:${PORT}/apple-touch-icon.png`);
  if (touch.status !== 200) fail(`apple-touch-icon.png -> ${touch.status}`);
  ok("apple-touch-icon.png 200");

  const manifest = await fetch(`http://localhost:${PORT}/site.webmanifest`);
  if (manifest.status !== 200) fail(`site.webmanifest -> ${manifest.status}`);
  const app = await manifest.json();
  if (!String(app.name).startsWith("freebuff")) fail("manifest name is not freebuff");
  if (!Array.isArray(app.icons) || app.icons.length < 2) fail("manifest is missing icons");
  ok("site.webmanifest 200 + named icons");

  const og = await fetch(`http://localhost:${PORT}/og.png`);
  if (og.status !== 200) fail(`og.png -> ${og.status}`);
  const ogType = og.headers.get("content-type") || "";
  if (!ogType.includes("image/png")) fail(`og.png content-type "${ogType}"`);
  const png = Buffer.from(await og.arrayBuffer());
  if (png.length < 24 || png.toString("hex", 0, 8) !== "89504e470d0a1a0a")
    fail("og.png is not a PNG");
  const ogW = png.readUInt32BE(16);
  const ogH = png.readUInt32BE(20);
  if (ogW !== 1200 || ogH !== 630) fail(`og.png is ${ogW}x${ogH}, want 1200x630`);
  ok("og.png 200 + 1200x630 PNG");

  const card = await fetch(`http://localhost:${PORT}/social-preview.png`);
  if (card.status !== 200) fail(`social-preview.png -> ${card.status}`);
  ok("social-preview.png 200");

  const api = await fetch(`http://localhost:${PORT}/api/health.json`);
  if (api.status !== 200) fail(`api -> ${api.status}`);
  const data = await api.json();
  if (data.status !== "ok") fail("api.status != ok");
  ok("api/health.json ok");

  const missing = await fetch(`http://localhost:${PORT}/nope-${Date.now()}`);
  if (missing.status !== 404) fail(`404 probe -> ${missing.status}`);
  const notFound = await missing.text();
  if (!notFound.includes("<style>")) fail("404 page is not self-contained (no inline style)");
  if (notFound.includes("styles.css")) fail("404 page depends on an external stylesheet");
  if (!notFound.includes("<title>404 — freebuff</title>")) fail("404 page title is not branded");
  ok("404 fallback (self-contained, branded)");
} catch (e) {
  fail(e.message);
}
server.kill();
console.log("All smoke checks passed.");
