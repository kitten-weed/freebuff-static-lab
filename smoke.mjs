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
  if (!html.includes("<title>freebuff</title>")) fail("index missing marker (title)");
  if (!html.includes('id="cta"')) fail("index missing marker (cta)");
  if (!html.includes("./vendor/three.min.js")) fail("index missing three.js script tag");
  ok("index 200 + freebuff promo markers");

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
  ok("404 fallback (self-contained)");
} catch (e) {
  fail(e.message);
}
server.kill();
console.log("All smoke checks passed.");
