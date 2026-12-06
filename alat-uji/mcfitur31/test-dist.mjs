// MCFITUR-32 F0 — direct smoke test of the GENERATED artifact dist/worker.js (built from src/legacy by scripts/build.mjs).
// Unlike the eight MCFITUR-31 suites, this test does NOT rebuild from MCFITUR-30: it loads the exact bytes of dist/worker.js
// (copied unchanged into an isolated temporary .mjs file, only so Node loads it as an ES module; no export line is added).
// Offline only: mock KV, mock Cache API, mocked Notion data-source query (fictitious @example.test users), fake secrets.
// Any request to any other host is recorded and fails the test. No Notion/Google/Zoom/Cloudflare/production access.
// This suite supplements the existing regression harness; it does not replace it.
// usage (from notion-setup/):  node scripts/build.mjs && node alat-uji/mcfitur31/test-dist.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { pathToFileURL, fileURLToPath } from "node:url";
import { rcSnapshot, rcChecks } from "./rc-guard.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const RC0 = rcSnapshot(ROOT); // repository / RC isolation snapshot taken before any work (rc-guard.mjs)
const DIST = path.join(ROOT, "dist", "worker.js");

let pass = 0, fail = 0;
const report = { artifact: {}, checks: [], network: {}, notExercised: [] };
const ok = (cond, label, info = "") => {
  cond ? pass++ : fail++;
  report.checks.push({ ok: !!cond, label, info });
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}${info !== "" ? "  — " + info : ""}`);
};
const section = (t) => console.log(`\n== ${t}`);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

if (!fs.existsSync(DIST)) {
  console.error("dist/worker.js not found — run: node scripts/build.mjs");
  process.exit(1);
}

// ---------- network: Notion data-source query mocked; every other host is unexpected ----------
const USERS = {
  koor: { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" },
  vol: { email: "relawan1@example.test", name: "Relawan Uji", level: "Volunteer", divisi: "Volunteer" },
};
const notionRow = (u, i) => ({
  object: "page", id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`, url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z",
  properties: {
    Nama: { type: "title", title: [{ plain_text: u.name }] },
    Email: { type: "email", email: u.email },
    Level: { type: "select", select: { name: u.level } },
    Divisi: { type: "select", select: { name: u.divisi } },
    Aktif: { type: "checkbox", checkbox: true },
    "Peran Khusus": { type: "multi_select", multi_select: [] },
    WhatsApp: { type: "phone_number", phone_number: "081200000000" },
  },
});
const ROWS = Object.values(USERS).map(notionRow);
const net = { notion: 0, unexpected: [] };
globalThis.fetch = async (input, init = {}) => {
  const url = String((input && input.url) || input);
  let host = "?";
  try { host = new URL(url).host; } catch {}
  if (host === "api.notion.com") {
    net.notion++;
    const method = (init.method || (input && input.method) || "GET").toUpperCase();
    if (method === "POST" && /\/v1\/data_sources\/[^/]+\/query$/.test(new URL(url).pathname))
      return new Response(JSON.stringify({ object: "list", results: ROWS, has_more: false, next_cursor: null }), { status: 200, headers: { "content-type": "application/json" } });
    return new Response(JSON.stringify({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }), { status: 404, headers: { "content-type": "application/json" } });
  }
  net.unexpected.push(host);
  throw new TypeError("network disabled in offline test");
};
function mockCaches() {
  const m = new Map();
  return {
    async match(req) { const v = m.get(typeof req === "string" ? req : req.url); return v ? new Response(v.body, { headers: v.headers }) : undefined; },
    async put(req, res) { m.set(typeof req === "string" ? req : req.url, { body: await res.text(), headers: Object.fromEntries(res.headers) }); },
    async delete(req) { return m.delete(typeof req === "string" ? req : req.url); },
  };
}
globalThis.caches = { default: mockCaches() };

function mockKV(seed = {}) {
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
  const kv = {
    puts: [], deletes: [],
    async get(k, t) { const v = store.has(k) ? store.get(k) : null; const type = typeof t === "string" ? t : t?.type; return v !== null && type === "json" ? JSON.parse(v) : v; },
    async put(k, v) { kv.puts.push(k); store.set(k, typeof v === "string" ? v : String(v)); },
    async delete(k) { kv.deletes.push(k); store.delete(k); },
    async list(o = {}) { return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { return { value: store.get(k) ?? null, metadata: null }; },
    store,
  };
  return kv;
}
const SECRET = "offline-test-secret-0123456789abcdef";
const newEnv = (kv = mockKV()) => ({ MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" });

// Session cookie in the worker's documented format: base64url(JSON payload) + "." + base64url(HMAC-SHA256(secret, part 1)).
const b64url = (buf) => Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function session(user, secret = SECRET) {
  const body = b64url(Buffer.from(JSON.stringify({ ...user, exp: Date.now() + 12 * 3600e3 })));
  const key = await crypto.webcrypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return body + "." + b64url(await crypto.webcrypto.subtle.sign("HMAC", key, new TextEncoder().encode(body)));
}

async function call(mod, env, method, p, { cookie, headers = {}, body } = {}) {
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x)), passThroughOnException() {} };
  const h = { "CF-Connecting-IP": "203.0.113.7", ...headers };
  if (cookie) h.Cookie = cookie;
  if (body !== undefined) h["Content-Type"] = "application/json";
  const res = await mod.default.fetch(new Request("https://dash.example.test" + p, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body), redirect: "manual" }), env, ctx);
  const settled = await Promise.allSettled(pending);
  const buf = Buffer.from(await res.arrayBuffer());
  let json = null;
  try { json = JSON.parse(buf.toString("utf8")); } catch {}
  return { status: res.status, headers: res.headers, buf, text: buf.toString("utf8"), json, rejected: settled.filter((s) => s.status === "rejected").length };
}
const quiet = async (fn) => {
  const l = console.log, e = console.error, w = console.warn, lines = [];
  console.log = console.error = console.warn = (...a) => lines.push(a.map(String).join(" "));
  try { return { r: await fn(), lines }; } finally { console.log = l; console.error = e; console.warn = w; }
};

// Embedded assets, decoded from the artifact bytes themselves (expected response bodies).
function asset(lines, open) {
  const s = lines.indexOf(open), parts = [];
  for (let k = s + 1; !/^\s*\]\.join\(""\)[,;]$/.test(lines[k]); k++) parts.push(JSON.parse(lines[k].trim().replace(/,$/, "")));
  return Buffer.from(parts.join(""), "base64");
}

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur32-dist-"));
try {
  // =====================================================================
  section("Artifact under test");
  const bytes = fs.readFileSync(DIST);
  const distSha0 = sha(bytes);
  report.artifact = { path: "dist/worker.js", bytes: bytes.length, sha256: distSha0 };
  let baselineSha = null;
  try { baselineSha = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "legacy", "manifest.json"), "utf8")).baseline.sha256; } catch {}
  console.log(`dist/worker.js: ${bytes.length} bytes, sha256 ${distSha0}${baselineSha ? (distSha0 === baselineSha ? " (= MCFITUR-31 baseline)" : " (differs from the MCFITUR-31 baseline; identity is checked by scripts/verify-artifact.mjs)") : ""}`);
  const MJS = path.join(TMP, "worker.mjs");
  fs.writeFileSync(MJS, bytes);
  ok(sha(fs.readFileSync(MJS)) === distSha0, "temporary .mjs copy is byte-identical to dist/worker.js (no bytes added)");
  const lines = bytes.toString("utf8").split("\n");
  const html = zlib.gunzipSync(asset(lines, "var Jn = [")), css = zlib.gunzipSync(asset(lines, "  zn = [")), appjs = zlib.gunzipSync(asset(lines, "  Fn = [")), png = asset(lines, "  gi = [");

  // =====================================================================
  section("Module loading and exports");
  const mod = await import(pathToFileURL(MJS).href);
  ok(JSON.stringify(Object.keys(mod).sort()) === JSON.stringify(["default", "runReminders"]), "exports are exactly default + runReminders", Object.keys(mod).sort().join(", "));
  ok(typeof mod.default?.fetch === "function" && typeof mod.default?.scheduled === "function", "default export is a Worker with fetch() and scheduled()");
  ok(typeof mod.runReminders === "function", "runReminders export is a function");

  // =====================================================================
  section("Public and static routes (embedded assets)");
  let env = newEnv();
  let r = await call(mod, env, "GET", "/");
  ok(r.status === 200 && /^text\/html/.test(r.headers.get("content-type")) && r.headers.get("cache-control") === "no-cache" && r.buf.equals(html), "GET / → 200 HTML, body = decompressed Jn, no-cache", `${r.buf.length} B`);
  r = await call(mod, env, "GET", "/app.css");
  ok(r.status === 200 && /^text\/css/.test(r.headers.get("content-type")) && r.buf.equals(css), "GET /app.css → 200 CSS, body = decompressed zn", `${r.buf.length} B`);
  r = await call(mod, env, "GET", "/app.js");
  let compiles = true;
  try { new vm.Script(r.text, { filename: "app.js" }); } catch { compiles = false; }
  ok(r.status === 200 && /^application\/javascript/.test(r.headers.get("content-type")) && r.buf.equals(appjs) && compiles, "GET /app.js → 200 JS, body = decompressed Fn, compiles", `${r.buf.length} B`);
  r = await call(mod, env, "GET", "/logo.png");
  ok(r.status === 200 && r.headers.get("content-type") === "image/png" && r.buf.equals(png) && r.buf.subarray(1, 4).toString() === "PNG", "GET /logo.png → 200 image/png, body = raw gi bytes", `${r.buf.length} B`);
  r = await call(mod, env, "GET", "/sw.js");
  ok(r.status === 200 && r.headers.get("service-worker-allowed") === "/" && r.text.includes('addEventListener("push"'), "GET /sw.js → 200 service worker, Service-Worker-Allowed: /");
  r = await call(mod, env, "GET", "/manifest.webmanifest");
  ok(r.status === 200 && r.json && r.json.name === "Muamalah Circle MIS" && r.json.start_url === "/", "GET /manifest.webmanifest → 200 JSON manifest");
  r = await call(mod, env, "GET", "/favicon.svg");
  ok(r.status === 200 && r.headers.get("content-type") === "image/svg+xml" && r.text.startsWith("<svg"), "GET /favicon.svg → 200 SVG");
  r = await call(mod, env, "GET", "/privasi");
  ok(r.status === 200 && /^text\/html/.test(r.headers.get("content-type")) && r.text.includes("Kebijakan Privasi"), "GET /privasi → 200 public HTML page");
  r = await call(mod, env, "GET", "/halaman-tidak-ada");
  ok(r.status === 302 && r.headers.get("location") === "/", "GET unknown non-API path → 302 to /");

  // =====================================================================
  section("Authentication and access control (/api)");
  // the worker wraps env.MC_KV with its own cache layer (Ui), so keep a reference to the raw mock for assertions
  const authKV = mockKV();
  env = newEnv(authKV);
  r = await call(mod, env, "GET", "/api/me");
  ok(r.status === 401 && r.json?.error === "Silakan masuk terlebih dahulu", "GET /api/me without session → 401");
  const koorCookie = "mc_session=" + (await session(USERS.koor));
  const forged = "mc_session=" + (await session(USERS.koor, "a-different-secret-0123456789abcd"));
  r = await call(mod, env, "GET", "/api/me", { cookie: forged });
  ok(r.status === 401, "GET /api/me with a session signed by another secret → 401 (signature enforced)");
  r = await call(mod, env, "POST", "/api/me", { cookie: koorCookie, body: {} });
  ok(r.status === 400 && r.json?.error === "Permintaan tidak valid", "POST /api/* with a valid session but without X-MC header → 400");
  const n0 = net.notion;
  r = await call(mod, env, "GET", "/api/me", { cookie: koorCookie });
  ok(r.status === 200 && r.json?.user?.email === USERS.koor.email && r.json?.realK === true, "GET /api/me with a valid Koordinator session → 200, user resolved from the (mocked) access list", `${net.notion - n0} mocked Notion call(s)`);
  const volCookie = "mc_session=" + (await session(USERS.vol));
  r = await call(mod, env, "PUT", "/api/access-cfg", { cookie: volCookie, headers: { "X-MC": "1" }, body: { hide: {} } });
  ok(r.status === 403 && r.json?.error === "Khusus Koordinator / super admin" && !authKV.store.has("access_cfg") && !authKV.puts.includes("access_cfg"), "PUT /api/access-cfg as Volunteer → 403, nothing written");

  // =====================================================================
  section("Admin page (/admin, PIN-protected)");
  env = newEnv();
  r = await call(mod, env, "GET", "/admin");
  ok(r.status === 200 && /^text\/html/.test(r.headers.get("content-type") || ""), "GET /admin → 200 admin login page (HTML)");
  r = await call(mod, env, "POST", "/api/admin/login", { body: { pin: "000000" } });
  ok(r.status === 403 && r.json?.error === "Permintaan ditolak", "POST /api/admin/login without X-MC → 403");
  r = await call(mod, env, "GET", "/api/admin/session");
  ok(r.status === 200 && r.json?.ok === false && r.json?.configured === false, "GET /api/admin/session without PIN configured → ok:false, configured:false");
  r = await call(mod, env, "GET", "/api/admin/kendali");
  ok(r.status === 401 && r.json?.login === true, "GET /api/admin/* without admin session → 401 (login required)");

  // =====================================================================
  section("Scheduled handler and runReminders (mocked)");
  for (const cron of ["0 * * * *", "0 0 * * *"]) {
    const cronKV = mockKV();
    env = newEnv(cronKV);
    const pending = [];
    const u0 = net.unexpected.length;
    const q = await quiet(async () => {
      await mod.default.scheduled({ cron, scheduledTime: Date.now() }, env, { waitUntil: (x) => pending.push(Promise.resolve(x)) });
      return Promise.allSettled(pending);
    });
    const settled = q.r;
    ok(pending.length === 1 && settled.every((s) => s.status === "fulfilled") && net.unexpected.length === u0, `scheduled("${cron}") completes via waitUntil without rejection or non-Notion network access`, `${q.lines.length} log line(s), KV puts: ${[...new Set(cronKV.puts)].join(", ") || "none"}`);
  }
  env = newEnv();
  const rr = await quiet(() => mod.runReminders(env, { dryRun: true }));
  ok(rr.r && rr.r.skipped === "Akun Google komunitas belum terhubung", "runReminders(env, { dryRun: true }) without a connected Google account → skipped", JSON.stringify(rr.r));
  report.notExercised.push(
    "Google OAuth / Drive / Calendar / Gmail and Zoom flows (no connected account in the mocks; not exercised here)",
    "Notion writes and data-heavy dashboard endpoints (not exercised here; the existing suites test selected KV-backed paths on the build.js artifact)",
    "Browser rendering of app.js (no browser in this offline test)",
  );

  // =====================================================================
  section("Network and isolation");
  report.network = { notionMocked: net.notion, unexpected: net.unexpected };
  ok(net.unexpected.length === 0, "no request to any host other than the mocked Notion API", net.unexpected.length ? [...new Set(net.unexpected)].join(", ") : `${net.notion} mocked Notion call(s)`);
  ok(sha(fs.readFileSync(DIST)) === distSha0, "dist/worker.js unchanged by the test run");
} catch (e) {
  ok(false, "test aborted", e.stack || e.message);
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}
for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info);

fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
report.summary = { passed: pass, failed: fail, skipped: 0 };
fs.writeFileSync(path.join(HERE, "work", "dist-results.json"), JSON.stringify(report, null, 1));
console.log("\nNOT EXERCISED (by design, see report):");
for (const n of report.notExercised) console.log("  - " + n);
console.log(`\n${pass} passed, ${fail} failed, 0 skipped → alat-uji/mcfitur31/work/dist-results.json`);
process.exitCode = fail ? 1 : 0;
