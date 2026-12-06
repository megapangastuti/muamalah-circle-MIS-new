// ==== DRAFT TESTS — REFERENCE ONLY (deferred / rejected features), paired with build.draft.js ====
// Do not run directly in the repo: it writes worker-v2-MCFITUR-31.js next to the source worker.
// Use run-draft-isolated.mjs. Active T1 tests live in test.mjs.
// MCFITUR-31 tests: builds worker-v2-MCFITUR-31.js, then compares it with MCFITUR-30 using mocks only.
// No network, no production KV/Notion/Google/Zoom. usage (from repo root): node alat-uji/mcfitur31/test.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".."));
const B = require("./build.js");

let pass = 0, fail = 0;
const ok = (cond, label, info = "") => {
  cond ? pass++ : fail++;
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}${info ? "  — " + info : ""}`);
};

// ---------- build ----------
const built = B.build();
console.log(`build: ${built.out}  version=${built.version}  size=${(built.bytes / 1024).toFixed(0)} KB\n`);

// ---------- mocks ----------
let NOW = Date.parse("2026-12-07T08:00:00Z");
const realNow = Date.now;
Date.now = () => NOW;

function mockKV(seed = {}, opts = {}) {
  const store = new Map(Object.entries(seed));
  const kv = {
    gets: 0, puts: 0, putKeys: {},
    async get(k) { kv.gets++; return store.has(k) ? store.get(k) : null; },
    async put(k, v) {
      if (opts.failPut) throw new Error("KV put failed: 429 Too Many Requests");
      kv.puts++; kv.putKeys[k] = (kv.putKeys[k] || 0) + 1; store.set(k, v);
    },
    async delete(k) { store.delete(k); },
    async list() { return { keys: [...store.keys()].map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { return { value: store.get(k) ?? null, metadata: null }; },
    store,
  };
  return kv;
}
function mockCaches() {
  const m = new Map();
  const c = {
    ops: 0,
    async match(req) { c.ops++; const v = m.get(typeof req === "string" ? req : req.url); return v ? new Response(v.body, { headers: v.headers }) : undefined; },
    async put(req, res) { c.ops++; m.set(typeof req === "string" ? req : req.url, { body: await res.text(), headers: Object.fromEntries(res.headers) }); },
  };
  return c;
}

async function load(file, exportsList, tag) {
  const dir = path.join(os.tmpdir(), "mcfitur31-test");
  fs.mkdirSync(dir, { recursive: true });
  const tmp = path.join(dir, `${tag}-${realNow()}.mjs`);
  fs.writeFileSync(tmp, fs.readFileSync(file, "utf8") + `\nexport { ${exportsList} };\n`);
  return import(pathToFileURL(tmp).href);
}

const common = "mc19Online as __online, U as __U, Da as __Da, Ui as __Ui";
const v30 = await load("worker-v2-MCFITUR-30.js", common, "v30");
const v31 = await load("worker-v2-MCFITUR-31.js", common + ", mc31GTok as __g, mc31AssetV as __v", "v31");
ok(true, "both workers import as ES modules (syntax OK)");

// ---------- frontend ----------
{
  const lines = fs.readFileSync(built.out, "utf8").split(/\r?\n/);
  const app = B.readBlob(lines, "Fn"), html = B.readBlob(lines, "Jn");
  let syntax = true;
  try { new vm.Script(app); } catch (e) { syntax = false; console.log(e.message); }
  ok(syntax, "app.js (Fn) still parses");
  ok(!/\$\.notifTimer=setInterval/.test(app), "F5 separate /api/notif timer removed");
  ok(/mc19S\.timer=setTimeout\(\(\)=>\{mc19Ping\(\);mc19S\.timer&&loop\(\)\},12e4\+/.test(app), "F5 ping every 2 min + jitter");
  ok(app.includes("j.badges.unread!==$.lastUnread&&we()"), "F5 bell list refreshed when unread count changes");
  ok(app.includes("if(t.status===401)throw mc31Out(),"), "F4 401 stops timers");
  ok(app.includes('||document.hidden)return;try{const n=await T("projects/"+a') && app.includes("},6e4)}"), "F6 Hari H: visible tab only, 60 s");
  ok(app.includes("if(document.hidden)return;mc19Reads(u,t,a,!1)},9e4)"), "F6 forum reads: visible tab only, 90 s");
  ok(html.includes(`/app.js?v=${built.version}`) && html.includes(`/app.css?v=${built.version}`), "F7 index.html uses versioned asset URLs");
  for (const id of ["[MC-", "mc19Ping", "mc19BdApply", "mc24Lp"]) ok(app.includes(id), `identifier still present: ${id}`);
}

// ---------- F1: presence writes, 40 users x 60 minutes ----------
async function simulatePresence(mod, intervalMs) {
  const raw = mockKV();
  globalThis.caches = { default: mockCaches() };
  const env = { MC_KV: mod.__Ui(raw) };
  const users = Array.from({ length: 40 }, (_, i) => ({ email: `user${i}@example.test`, name: `User ${i}`, level: "Relawan", divisi: "Volunteer" }));
  const start = NOW, end = start + 60 * 6e4;
  const events = [];
  users.forEach((u, i) => { for (let t = start + i * 1500; t < end; t += intervalMs) events.push([t, u]); });
  events.sort((a, b) => a[0] - b[0]);
  let last = [];
  for (const [t, u] of events) { NOW = t; last = await mod.__online(env, u, "#/", true); }
  NOW = start;
  return { puts: raw.puts, presencePuts: raw.putKeys["mc19_online"] || 0, online: last.length, cacheOps: globalThis.caches.default.ops, pings: events.length };
}
{
  const a = await simulatePresence(v30, 6e4);
  const b = await simulatePresence(v31, 13e4);
  console.log(`      v30: ${a.pings} ping, ${a.presencePuts} KV put mc19_online | v31: ${b.pings} ping, ${b.puts} KV put, ${b.cacheOps} cache ops`);
  ok(a.presencePuts > 500, "F1 baseline reproduced: v30 writes KV for presence", `${a.presencePuts} puts/hour`);
  ok(b.puts === 0, "F1 v31 presence writes 0 KV", `${b.puts} puts`);
  ok(b.online === 40, "F1 v31 still lists all 40 online users", `${b.online}`);
  ok(b.pings < a.pings * 0.5, "F5 ping requests cut by more than half", `${a.pings} → ${b.pings}`);
}
{
  // 5-minute online window and 1-hour cleanup still behave as before
  globalThis.caches = { default: mockCaches() };
  const env = { MC_KV: v31.__Ui(mockKV()) };
  const u1 = { email: "a@example.test", name: "A", level: "Relawan" }, u2 = { email: "b@example.test", name: "B", level: "Relawan" };
  await v31.__online(env, u1, "#/", true);
  NOW += 6 * 6e4;
  const L = await v31.__online(env, u2, "#/", true);
  ok(L.length === 1 && L[0].name === "B", "F1 user silent > 5 min drops from the online list");
  const V = await v31.__online(env, { email: "c@example.test", name: "C", level: "Relawan" }, "#/", false);
  ok(V.every((x) => x.name !== "C"), "F1 view-as (write=false) does not mark the viewer online");
  NOW = Date.parse("2026-12-07T08:00:00Z");
}

// ---------- F2: failed project writes are reported ----------
{
  const env = { MC_KV: mockKV({}, { failPut: true }) };
  let e30 = null, e31 = null, eN = null;
  await v30.__U(env, "proj:abc", { x: 1 }).catch((e) => (e30 = e));
  await v31.__U(env, "proj:abc", { x: 1 }).catch((e) => (e31 = e));
  ok(e30 === null, "F2 baseline reproduced: v30 swallows a failed proj:* write");
  ok(e31 && e31.status === 503, "F2 v31 failed proj:* write → error 503", e31?.message?.slice(0, 60));
  for (const k of ["projidx", "projinv:tok"]) {
    let e = null; await v31.__U(env, k, 1).catch((x) => (e = x));
    ok(e && e.status === 503, `F2 v31 failed ${k} write → error 503`);
  }
  await v31.__U(env, "notif:a@example.test", []).catch((e) => (eN = e));
  ok(eN === null, "F2 non-critical keys (notif, usage, ...) keep the old behaviour");
}

// ---------- F8: Google token refresh ----------
async function tokenRun(mod, mode) {
  let tokenCalls = 0, driveStatus = 200;
  globalThis.fetch = async (url) => {
    url = String(url);
    if (url.startsWith("https://oauth2.googleapis.com/token")) {
      tokenCalls++; await new Promise((r) => setTimeout(r, 5));
      return new Response(JSON.stringify({ access_token: "tok" + tokenCalls, expires_in: 3600 }), { status: 200, headers: { "content-type": "application/json" } });
    }
    if (url.includes("googleapis.com/drive")) return new Response(JSON.stringify(driveStatus === 200 ? { files: [] } : { error: { message: "Invalid Credentials" } }), { status: driveStatus, headers: { "content-type": "application/json" } });
    throw new Error("unexpected fetch " + url);
  };
  if (mod.__g) Object.assign(mod.__g, { rt: "", tok: "", exp: 0, p: null, prt: "" });
  const env = { MC_KV: mockKV({ google_refresh_token: "fake-refresh" }), GOOGLE_CLIENT_ID: "x", GOOGLE_CLIENT_SECRET: "y" };
  if (mode === "seq") { for (let i = 0; i < 5; i++) await mod.__Da(env).token(); }
  if (mode === "par") await Promise.all(Array.from({ length: 5 }, () => mod.__Da(env).token()));
  if (mode === "401") {
    await mod.__Da(env).token();
    driveStatus = 401;
    const g = mod.__Da(env);
    await g.driveSearch("name='x'").catch(() => {});
    driveStatus = 200;
    await mod.__Da(env).token();
  }
  if (mode === "rotate") {
    await mod.__Da(env).token();
    env.MC_KV.store.set("google_refresh_token", "fake-refresh-2");
    await mod.__Da(env).token();
  }
  if (mode === "expire") {
    await mod.__Da(env).token();
    NOW += 3600e3; await mod.__Da(env).token(); NOW = Date.parse("2026-12-07T08:00:00Z");
  }
  return tokenCalls;
}
{
  const s30 = await tokenRun(v30, "seq"), s31 = await tokenRun(v31, "seq");
  ok(s30 === 5 && s31 === 1, "F8 5 requests → token refresh", `v30=${s30}, v31=${s31}`);
  const p31 = await tokenRun(v31, "par");
  ok(p31 === 1, "F8 5 parallel requests share one refresh", `v31=${p31}`);
  const r31 = await tokenRun(v31, "401");
  ok(r31 === 2, "F8 Google 401 drops the cached token", `refreshes=${r31}`);
  const k31 = await tokenRun(v31, "rotate");
  ok(k31 === 2, "F8 reconnecting Google (new refresh token) is picked up immediately", `refreshes=${k31}`);
  const x31 = await tokenRun(v31, "expire");
  ok(x31 === 2, "F8 expired token is refreshed", `refreshes=${x31}`);
}

// ---------- F7: static assets & cache headers through the real fetch handler ----------
async function hit(mod, url) {
  const raw = mockKV();
  const env = { MC_KV: raw };
  globalThis.caches = { default: mockCaches() };
  const res = await mod.default.fetch(new Request(url), env, { waitUntil() {}, passThroughOnException() {} });
  const body = await res.text();
  return { status: res.status, cc: res.headers.get("cache-control"), ct: res.headers.get("content-type"), kvGets: raw.gets, body };
}
{
  const V = v31.__v;
  ok(V === built.version, "F7 server version constant matches index.html");
  const js30 = await hit(v30, "https://dash.example.test/app.js");
  const jsV = await hit(v31, `https://dash.example.test/app.js?v=${V}`);
  const jsN = await hit(v31, "https://dash.example.test/app.js");
  const cssV = await hit(v31, `https://dash.example.test/app.css?v=${V}`);
  const logo30 = await hit(v30, "https://dash.example.test/logo.png");
  const logo31 = await hit(v31, "https://dash.example.test/logo.png");
  const idx = await hit(v31, "https://dash.example.test/");
  ok(jsV.status === 200 && /immutable/.test(jsV.cc), "F7 /app.js?v=<current> cached 1 year", jsV.cc);
  ok(cssV.status === 200 && /immutable/.test(cssV.cc), "F7 /app.css?v=<current> cached 1 year", cssV.cc);
  ok(jsN.cc === "public, max-age=300", "F7 /app.js without version keeps 5-minute cache", jsN.cc);
  ok(jsV.body === (await hit(v31, "https://dash.example.test/app.js")).body && jsV.body.length > 1e6, "F7 app.js served in full", `${jsV.body.length} chars`);
  ok(js30.kvGets > 0 && jsV.kvGets === 0 && logo31.kvGets === 0, "F7 static files skip the config reload (KV reads)", `v30 app.js=${js30.kvGets}, v31 app.js=${jsV.kvGets}, v30 logo=${logo30.kvGets}, v31 logo=${logo31.kvGets}`);
  ok(idx.status === 200 && idx.cc === "no-cache" && idx.body.includes(`app.js?v=${V}`), "F7 index.html no-cache + versioned script");
  const n30 = await hit(v30, "https://dash.example.test/api/notif");
  const n31 = await hit(v31, "https://dash.example.test/api/notif");
  ok(n30.status === n31.status, "API contract: /api/notif without a session gives the same status", `v30=${n30.status}, v31=${n31.status}`);
}

console.log(`\n${pass} passed, ${fail} failed`);
Date.now = realNow;
process.exit(fail ? 1 : 0);
