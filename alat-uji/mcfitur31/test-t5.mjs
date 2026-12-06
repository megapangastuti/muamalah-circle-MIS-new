// MCFITUR-31 T5 (F4: session & polling lifecycle) — runtime tests. Offline only: fake clock (no real waiting), mock KV with
// per-key counters, mocked Notion access list, mocked Cache API, every other host blocked, fictitious users, fake secrets.
// Real code: app.js functions fd / ft / T / Ti / we / mc19Ping / mc19Start / mc19After / mc19OnDraw / y + the T3 and T5
// helper blocks are cut out of app.js and run in node:vm; their API calls go to the REAL worker handler (default.fetch)
// of the active build. "before" = app.js of the T4 build (T1+T2+T3+T4, lifecycle code = MCFITUR-30), "after" = T5.
// Stubbed (rendering only): the landing renderer $l (counts renders + issues its real /api/public/landing request),
// the shell renderer Bs (runs rl's real tail: first we() + notification timer start), router F (runs real mc19After).
// usage (from notion-setup/): node alat-uji/mcfitur31/test-t5.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import { rcSnapshot, rcChecks } from "./rc-guard.mjs";
import * as S from "./fnsandbox.mjs";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const RC0 = rcSnapshot(ROOT); // T7B: repository / RC isolation snapshot taken before any work (rc-guard.mjs)
const B = require("./build.js");

let pass = 0, fail = 0;
const report = { checks: [], metrics: {}, skipped: [] };
const OUT = console.log.bind(console); // test output never goes through the (temporarily silenced) console.log
const ok = (cond, label, info = "") => {
  cond ? pass++ : fail++;
  report.checks.push({ ok: !!cond, label, info: String(info).slice(0, 400) });
  OUT(`${cond ? "PASS" : "FAIL"}  ${label}${info ? "  — " + String(info).slice(0, 300) : ""}`);
};
const section = (t) => OUT(`\n== ${t}`);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-t5-"));
const v30Hash0 = sha(fs.readFileSync(B.SRC));
const realNow = Date.now;

// ---------- one fake clock shared by the frontend sandbox and the worker (session expiry, KV isolate cache) ----------
const T0 = Date.parse("2026-12-07T02:00:00Z"); // Monday 09:00 WIB
let CLK = null;
Date.now = () => (CLK ? CLK.now : realNow());
const flush = async (n = 8) => { for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r)); };
function makeClock() {
  const c = { now: T0, id: 0, timers: new Map(), created: [], settle: async () => {} };
  c.setTimeout = (fn, ms = 0) => { const id = ++c.id; c.timers.set(id, { fn, at: c.now + Math.max(0, Number(ms) || 0), every: 0 }); return id; };
  c.setInterval = (fn, ms) => { const id = ++c.id; c.timers.set(id, { fn, at: c.now + ms, every: ms }); c.created.push(ms); return id; };
  c.clear = (id) => { c.timers.delete(id); };
  c.intervals = () => [...c.timers.values()].filter((t) => t.every).map((t) => t.every).sort((a, b) => a - b);
  c.advance = async (ms) => {
    const end = c.now + ms;
    await c.settle();
    for (;;) {
      let best = null, bid = 0;
      for (const [id, t] of c.timers) if (t.at <= end && (!best || t.at < best.at)) { best = t; bid = id; }
      if (!best) break;
      c.now = best.at;
      if (best.every) best.at += best.every; else c.timers.delete(bid);
      try { best.fn(); } catch {}
      await c.settle();
    }
    c.now = end;
    await c.settle();
  };
  return c;
}

// ---------- network / Notion / Cache API (same mocks as T4) ----------
const KOOR = { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" };
const VOLS = Array.from({ length: 40 }, (_, i) => ({ email: `relawan${i}@example.test`, name: `Relawan ${i}`, level: "Volunteer", divisi: "Volunteer" }));
const OUTSIDER = { email: "bukan-anggota@example.test", name: "Orang Luar", level: "Volunteer", divisi: "Volunteer" };
const row = (u, i) => ({ object: "page", id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`, properties: { Nama: { type: "title", title: [{ plain_text: u.name }] }, Email: { type: "email", email: u.email }, Level: { type: "select", select: { name: u.level } }, Divisi: { type: "select", select: { name: u.divisi } }, Aktif: { type: "checkbox", checkbox: true }, "Peran Khusus": { type: "multi_select", multi_select: [] }, WhatsApp: { type: "phone_number", phone_number: "0812" } } });
const ROWS = [KOOR, ...VOLS].map(row);
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const net = { notion: 0, blocked: 0 };
globalThis.fetch = async (input) => {
  const url = String((input && input.url) || input);
  if (/^https:\/\/api\.notion\.com\//.test(url)) {
    net.notion++;
    if (/\/v1\/data_sources\/[^/]+\/query$/.test(url)) return J({ object: "list", results: ROWS, has_more: false, next_cursor: null });
    return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
  }
  net.blocked++;
  throw new TypeError("network disabled in offline test");
};
const cacheStore = new Map();
globalThis.caches = { default: {
  async match(r) { const v = cacheStore.get(typeof r === "string" ? r : r.url); return v ? new Response(v, { headers: { "content-type": "application/json" } }) : undefined; },
  async put(r, res) { cacheStore.set(typeof r === "string" ? r : r.url, await res.text()); },
  async delete(r) { return cacheStore.delete(typeof r === "string" ? r : r.url); },
} };
const zoomNow = () => [{ id: "ev1", title: "Rapat Onboarding", start: new Date(T0 - 32 * 6e4).toISOString(), end: new Date(T0 + 50 * 6e4).toISOString(), link: "https://example.zoom.us/j/1", by: "", att: [] }];

const PK = "mc19_online";
function mockKV(seed = {}) {
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  const kv = {
    gets: 0, puts: 0, deletes: 0, g: {}, p: {}, d: {},
    async get(k, t) { kv.gets++; kv.g[k] = (kv.g[k] || 0) + 1; const v = store.has(k) ? store.get(k) : null; const ty = typeof t === "string" ? t : t?.type; return v !== null && ty === "json" ? JSON.parse(v) : v; },
    async put(k, v) { kv.puts++; kv.p[k] = (kv.p[k] || 0) + 1; store.set(k, String(v)); },
    async delete(k) { kv.deletes++; kv.d[k] = (kv.d[k] || 0) + 1; store.delete(k); },
    async list(o = {}) { return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { kv.gets++; return { value: store.get(k) ?? null, metadata: null }; },
    raw(k) { return store.has(k) ? store.get(k) : null; },
    store,
  };
  return kv;
}
const USER = VOLS[1];
const seed = () => ({
  ["notif:" + USER.email]: [{ id: "n1", read: false, link: "#/proyek/pj1?tab=forum", title: "Pesan forum" }, { id: "n2", read: false, link: "#/kerja", title: "Tugas" }],
  kendali_ops: { emails: [VOLS[3].email] },
  mc19_zoom: { mode: "basic" },
  [PK]: { "lama@example.test": { n: "Pengguna Lama", lv: "Volunteer", d: "", at: new Date(T0 - 6e4).toISOString(), r: "#/", s: new Date(T0 - 5 * 6e4).toISOString() } },
});

// ---------- worker ----------
const SECRET = "offline-test-secret-0123456789abcdef";
const ENV = (kv) => ({ MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" });
let loadN = 0;
async function loadWorker(file) {
  CLK = makeClock(); // module-level state of every worker instance starts at the same fake time
  const f = path.join(TMP, `w${++loadN}.mjs`);
  fs.writeFileSync(f, fs.readFileSync(file, "utf8") + "\nexport { Vn as __sign, Qt as __cookie };\n");
  return import(pathToFileURL(f).href);
}
// worker logs are silenced while worker code runs; reference-counted because many requests run concurrently
const REAL_CONSOLE = { log: console.log, error: console.error, warn: console.warn };
let quietDepth = 0;
const quiet = async (fn) => {
  if (quietDepth++ === 0) console.log = console.error = console.warn = () => {};
  try { return await fn(); } finally { if (--quietDepth === 0) Object.assign(console, REAL_CONSOLE); }
};

// ---------- frontend sources ----------
const v30Lines = fs.readFileSync(B.SRC, "utf8").split(/\r?\n/);
const v30js = B.readBlob(v30Lines, "Fn");
const SRCJS = { before: B.patchClientT4(B.patchClientT3(v30js)), after: B.patchClient(v30js) };
function parts(js) {
  const p = [js.match(/class qe extends Error\{\}/)[0], js.match(/const Da=new Map,As=\/\^\([^)]*\)\/;/)[0]];
  const a0 = js.indexOf("const mc31Unk="), j = S.extractFn(js, "mc31Join");
  p.push(js.slice(a0, js.indexOf(j) + j.length));
  const t5 = js.indexOf("let mc31Gen=");
  if (t5 >= 0) p.push(js.slice(t5, js.indexOf("\n/* MCFITUR-31 T3 (F2c)")));
  for (const n of ["y", "T", "ft", "Ti", "we", "mc19Ping", "mc19Start", "mc19After", "mc19OnDraw", "fd"]) p.push(S.extractFn(js, n));
  // rl's real tail (first notification load + notification timer start), run by the Bs stub
  const tail = js.match(/we\(\),(?:mc31NotifStart\(\)|clearInterval\(\$\.notifTimer\),\$\.notifTimer=setInterval\(\(\)=>document\.visibilityState==="visible"&&we\(\),12e4\))\}function Dt\(/)[0];
  p.push(`function rlTail(){${tail.slice(0, tail.lastIndexOf("}function Dt("))}}`);
  return p;
}
const NAMES = ["fd", "ft", "T", "Ti", "we", "mc19Ping", "mc19Start", "mc19After", "y"];

// ---------- one browser tab ----------
async function makeApp(ver, workerMod, { user = USER, kvSeed = seed() } = {}) {
  const clk = makeClock(); CLK = clk;
  resetCaches();
  const kv = mockKV(kvSeed);
  const n0 = { ...net };
  const log = { req: [], landingRenders: 0, zoom: [], survey: [], bd: 0, listeners: {}, pingInflight: 0, maxPing: 0, pingStarts: [] };
  const cookieFor = async (u, expMs) => `${workerMod.__cookie}=${await workerMod.__sign(SECRET, { ...u, exp: clk.now + expMs })}`;
  const st = { cookie: await cookieFor(user, 12 * 3600e3), holds: [], overrides: [], computing: new Set() };
  const docListeners = [];
  const route = async (url, init) => {
    for (const o of st.overrides) if (o.match(url, init)) return o.res(url, init);
    if (url === "/api/public/landing") return J({});
    if (url === "/api/dashboard") return J({ waiting: [] });
    const headers = { ...(init.headers || {}), "CF-Connecting-IP": "203.0.113.7" };
    if (st.cookie) headers.Cookie = st.cookie;
    const pending = [];
    const res = await quiet(() => workerMod.default.fetch(new Request("https://dash.example.test" + url, { method: init.method || "GET", headers, body: init.body }), ENV(kv), { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} }));
    await Promise.all(pending);
    return res;
  };
  const Dt = class extends Date { constructor(...a) { if (a.length) super(...a); else super(clk.now); } static now() { return clk.now; } };
  const sb = S.makeEnv({
    Date: Dt,
    setTimeout: clk.setTimeout, setInterval: clk.setInterval, clearTimeout: clk.clear, clearInterval: clk.clear,
    document: {
      hidden: false, visibilityState: "visible", body: S.makeEl("body"), createElement: (t) => S.makeEl(t), querySelector: () => null,
      addEventListener(type, fn, cap) { (log.listeners[type] = (log.listeners[type] || 0) + 1); docListeners.push({ type, fn, cap }); },
      removeEventListener(type, fn) { const i = docListeners.findIndex((l) => l.type === type && l.fn === fn); if (i >= 0) { docListeners.splice(i, 1); log.listeners[type]--; } },
    },
    window: { addEventListener() {}, removeEventListener() {}, open() {} },
    location: { hash: "#/", origin: "https://dash.example.test", search: "", href: "" },
    $: { me: null, route: "", dashboard: null, cache: new Map() },
    mc19S: { ping: null, att: [], timer: null, zclosed: {}, last: 0 },
    mc19Obs: null,
    console: { warn() {}, log() {}, error() {} },
    $l() { log.landingRenders++; sb.env.fetch("/api/public/landing").then((r) => r.json()).catch(() => {}); return "landing"; },
    mc24Lp() {}, mc24Api() {}, mc19Css() {}, mc19BdApply() { log.bd++; }, mc19ObsNav() {}, mc19OnMount() {}, mc19ZForm() {},
    mc19ZBanner(z) { log.zoom.push(JSON.stringify(z)); }, mc19SvShow(s) { log.survey.push(JSON.stringify(s)); },
    Bs() { f.rlTail(); }, Io() {}, zo() {}, lr() {}, pr() {}, Zr() {}, md() {}, Kr() {},
    F() { if (!sb.env.$.me) return; f.mc19After(""); },
    Ji() {},
    fetch(url, init = {}) {
      const isPing = url.startsWith("/api/mc19/ping");
      const entry = { url, method: init.method || "GET", t: clk.now, status: null, gen: null };
      log.req.push(entry);
      if (isPing) { log.pingInflight++; log.maxPing = Math.max(log.maxPing, log.pingInflight); log.pingStarts.push(clk.now); }
      const hold = st.holds.find((h) => h.left > 0 && h.match(url));
      if (hold) hold.left--;
      const comp = (async () => route(url, init))();
      st.computing.add(comp);
      return (async () => {
        try {
          let res;
          try { res = await comp; } finally { st.computing.delete(comp); }
          entry.status = res.status;
          if (hold) await hold.p;
          return res;
        } finally { if (isPing) log.pingInflight--; }
      })();
    },
  });
  sb.el("#mc19on");
  const f = S.bind(sb, parts(SRCJS[ver]), [...NAMES, "rlTail"]);
  clk.settle = async () => { for (let k = 0; k < 6; k++) { await Promise.allSettled([...st.computing]); await flush(6); } };
  const app = {
    ver, clk, kv, log, st, f, sb, env: sb.env, docListeners,
    async login(u = user) { st.cookie = await cookieFor(u, 12 * 3600e3); await f.fd(); await clk.settle(); },
    async expire() { st.cookie = await cookieFor(user, -6e4); },
    hold(prefix, n = 1) { let release; const p = new Promise((r) => (release = r)); const h = { match: (u) => u.startsWith(prefix), left: n, p, release }; st.holds.push(h); return h; },
    override(match, res) { st.overrides.push({ match, res }); },
    async fire(type) { for (const l of [...docListeners].filter((x) => x.type === type)) l.fn(type === "click" ? app.lastClick : {}); await clk.settle(); },
    async clickLogout(mods = {}) { app.lastClick = { target: { closest: (s) => (s === 'a[href="/auth/logout"]' ? {} : null) }, button: 0, ...mods }; await app.fire("click"); },
    metrics() {
      const r = log.req;
      const presence = { get: kv.g[PK] || 0, put: kv.p[PK] || 0, del: kv.d[PK] || 0 };
      return {
        workerRequests: r.length, r401: r.filter((x) => x.status === 401).length, landingRequests: r.filter((x) => x.url === "/api/public/landing").length,
        landingRenders: log.landingRenders, pingRequests: r.filter((x) => x.url.startsWith("/api/mc19/ping")).length, notifRequests: r.filter((x) => x.url === "/api/notif").length,
        maxConcurrentPing: log.maxPing, activeIntervals: clk.intervals().length, intervals: clk.intervals(),
        kvReads: kv.gets, kvWrites: kv.puts, kvDeletes: kv.deletes, presence, notion: net.notion - n0.notion, externalBlocked: net.blocked - n0.blocked,
      };
    },
  };
  return app;
}
function diffKeys(a, b) {
  const out = {};
  for (const [lab, x, y] of [["get", a.g, b.g], ["put", a.p, b.p], ["del", a.d, b.d]]) for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) if ((x[k] || 0) !== (y[k] || 0)) out[lab + " " + k] = [x[k] || 0, y[k] || 0];
  return out;
}
// every simulated tab starts against a cold isolate: also drop the worker's process-global Google-connection cache
function resetCaches() { delete globalThis.__mcGConn; cacheStore.clear(); cacheStore.set("https://mc-cache.local/mc19-zoomnow", JSON.stringify(zoomNow())); }

let workerFile, WK;
const both = async (fn) => { const out = {}; for (const ver of ["before", "after"]) { const mod = await loadWorker(workerFile); out[ver] = await fn(ver, mod); } return out; };

try {
  // =====================================================================
  section("Build integrity (T1+T2+F15+T3+T4+T5)");
  const o1 = path.join(TMP, "b1", "w.js"), o2 = path.join(TMP, "b2", "w.js");
  const b1 = B.build(B.SRC, o1), b2 = B.build(B.SRC, o2);
  workerFile = o1;
  ok(b1.sha256 === b2.sha256, "42. build is deterministic (2 builds, identical sha256)", b1.sha256.slice(0, 16));
  ok(B.STAGE === "T2c", "active build stage is T2c (cumulative T1+T2+T3+T4+T5+T2b+T2c; T5 app.js unchanged by T2b/T2c)");
  report.metrics.build = { bytes: b1.bytes, sha256: b1.sha256 };
  const chk = spawnSync(process.execPath, ["--check", o1], { encoding: "utf8" });
  ok(chk.status === 0, "40. worker JavaScript syntax (node --check)", chk.stderr.slice(0, 200));
  const built = fs.readFileSync(o1, "utf8"), bl = built.split(/\r?\n/);
  const fnNow = B.readBlob(bl, "Fn");
  let parses = true; try { new vm.Script(fnNow); } catch { parses = false; }
  ok(parses, "41. extracted frontend JavaScript (T5 app.js) parses");
  ok(fnNow === SRCJS.after && fnNow === B.patchClientT5(SRCJS.before), "app.js = MCFITUR-30 + T3 + T4 + exactly the T5 patches", `${B.loadClientPatches(path.join(HERE, "t5-client.patch.txt")).length} T5 patches`);
  for (const blob of ["Jn", "zn", "Hn"]) ok(B.readBlob(v30Lines, blob) === B.readBlob(bl, blob), `frontend blob ${blob} byte-identical to MCFITUR-30`);
  {
    // server side unchanged by T5: put the same placeholder into the Fn blob of the T5 build and of a T4-equivalent build
    const t5 = bl.slice(), t4 = bl.slice();
    B.writeBlob(t4, "Fn", SRCJS.before);
    const t4Fn = B.readBlob(t4, "Fn");
    B.writeBlob(t5, "Fn", "placeholder"); B.writeBlob(t4, "Fn", "placeholder");
    ok(t4Fn === SRCJS.before && t5.slice(1).join("\n") === t4.slice(1).join("\n"), "38. T5 changes app.js only: all worker server code identical to the T4 build (authentication, session duration, authorization untouched)");
  }
  for (const m of ["mc31Out", "mc31Gen", "mc31Halt", "mc31NotifStart"]) ok(fnNow.includes(m), `T5 lifecycle code present: ${m}`);
  for (const m of ["mc31OnlineRead", "mc31AssetV", "mc31GTok", "mc31Watch", 'Request("https://mc-cache.local/mc19-online']) ok(!built.includes(m), `unapproved/deferred patch absent: ${m}`);
  ok(built.includes("            n &&\n            n.v === i &&\n") && built.includes("          if (n && _a() - n.at < Ri) return (Ht.hit++, n.v);\n"), "Ui() KV cache / write-skip for NON-strict keys unchanged (T2b only adds the strict-key bypass, checked in test-t2b)");
  ok(/\nvar MC31_PRESENCE = !1;\n/.test(built) && built.includes("mc31Partial") && built.includes("mc31ShareFail") && fnNow.includes("mc31Fail(") && fnNow.includes("p.presenceOff"), "T1/T2/F15/T3/T4 code present, MC31_PRESENCE still OFF by default");
  const cnt = (s, re) => (s.match(re) || []).length;
  const calls = Object.fromEntries([["setInterval", /setInterval\(/g], ["setTimeout", /setTimeout\(/g], ["fetch", /\bfetch\(/g], ["T", /[^\w$.]T\(/g], ["addEventListener", /addEventListener\(/g]].map(([k, re]) => [k, [cnt(v30js, re), cnt(fnNow, re)]]));
  report.metrics.callCounts = calls;
  ok(calls.setInterval[0] === calls.setInterval[1] && calls.setTimeout[0] === calls.setTimeout[1] && calls.fetch[0] === calls.fetch[1] && calls.T[0] === calls.T[1], "39. no new timers, polling or request call sites (setInterval/setTimeout/fetch/T counts identical to MCFITUR-30)", JSON.stringify(calls));
  ok(calls.addEventListener[1] === calls.addEventListener[0] + 1, "exactly one new event listener in app.js (the logout-link click, registered once at load)", JSON.stringify(calls.addEventListener));
  for (const s of ["mc19S.timer=setInterval(mc19Ping,6e4)", '$.notifTimer=setInterval(()=>document.visibilityState==="visible"&&we(),12e4)', "window.__mcXpoll=setInterval(", "},2e4)", "mc19Reads(u,t,a,!1)},45e3)", "Date.now()-mc19S.last>2e4&&mc19Ping()"]) ok(v30js.includes(s) && fnNow.includes(s), `39. interval unchanged: ${s.slice(0, 60)}`);

  // =====================================================================
  section("Normal authenticated use (login, 60 min, tab visible)");
  const N = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod);
    await app.login();
    const afterLogin = { intervals: app.clk.intervals(), listeners: { ...app.log.listeners } };
    await app.clk.advance(60 * 6e4);
    return { app, afterLogin, m: app.metrics(), ping: JSON.stringify(app.env.mc19S.ping), card: app.sb.reg.get("#mc19on")?.innerHTML };
  });
  report.metrics.normal60 = { before: N.before.m, after: N.after.m };
  ok(N.after.app.env.$.me && N.after.m.r401 === 0, "1. normal login: session started, no 401");
  ok(JSON.stringify(N.after.afterLogin.intervals) === JSON.stringify([60000, 120000]), "2. exactly one ping timer (60 s) and one notification timer (120 s) after login", JSON.stringify(N.after.afterLogin.intervals));
  ok(N.before.m.workerRequests === N.after.m.workerRequests && N.before.m.pingRequests === N.after.m.pingRequests && N.before.m.notifRequests === N.after.m.notifRequests, "normal use: identical Worker requests (no extra request)", `before ${N.before.m.workerRequests} (ping ${N.before.m.pingRequests}, notif ${N.before.m.notifRequests}) · after ${N.after.m.workerRequests}`);
  ok(N.before.m.kvReads === N.after.m.kvReads && N.before.m.kvWrites === N.after.m.kvWrites && N.before.m.kvDeletes === N.after.m.kvDeletes, "normal use: identical KV reads / writes / deletes", `before ${N.before.m.kvReads}r/${N.before.m.kvWrites}w/${N.before.m.kvDeletes}d · after ${N.after.m.kvReads}r/${N.after.m.kvWrites}w/${N.after.m.kvDeletes}d · ${JSON.stringify(diffKeys(N.before.app.kv, N.after.app.kv))}`);
  ok(N.after.m.maxConcurrentPing === 1 && N.after.m.pingRequests === 61, "normal use: 61 pings in 60 min (unchanged cadence), never overlapping", `max concurrent ${N.after.m.maxConcurrentPing}`);
  ok(N.before.ping === N.after.ping && JSON.parse(N.after.ping).badges.unread === 2, "33. notification badges identical to the T4 build", JSON.stringify(JSON.parse(N.after.ping).badges));
  ok(N.before.app.log.survey.join() === N.after.app.log.survey.join() && N.after.app.log.survey.length > 0, "34. weekly survey delivered identically", `${N.after.app.log.survey.length} survey hand-offs`);
  ok(N.before.app.log.zoom.join() === N.after.app.log.zoom.join() && N.after.app.log.zoom.some((z) => z.includes("ev1")), "35. Zoom 40-minute reminder data delivered identically");
  ok(JSON.parse(N.after.ping).presenceOff === true && JSON.parse(N.after.ping).online.length === 0, "36. T4 presenceOff still delivered by the ping (MC31_PRESENCE default OFF)");
  ok(N.after.m.presence.get + N.after.m.presence.put + N.after.m.presence.del === 0 && N.before.m.presence.get + N.before.m.presence.put === 0, "37. presence KV operations stay zero", JSON.stringify(N.after.m.presence));
  ok(N.after.m.externalBlocked === 0, "no external request other than the mocked Notion access list", `notion=${N.after.m.notion}`);

  {
    // 3. repeated polling initialization inside one active session (router hook on every navigation, shell re-render, tab focus)
    const app = await makeApp("after", await loadWorker(workerFile));
    await app.login();
    const r0 = app.log.req.length;
    for (let k = 0; k < 5; k++) { app.env.F(); app.f.mc19After(""); app.f.mc19Start(); app.f.rlTail(); }
    await app.clk.settle();
    const iv = app.clk.intervals(), extra = app.log.req.slice(r0).map((r) => r.url.split("?")[0]);
    ok(JSON.stringify(iv) === JSON.stringify([60000, 120000]) && app.log.listeners.visibilitychange === 1 && !extra.includes("/api/mc19/ping"), "3. repeated initialization (5× router hook + mc19Start + shell timer start) keeps exactly one ping and one notification timer, one focus listener, no extra ping", `intervals=${JSON.stringify(iv)} extra requests=${JSON.stringify(extra)}`);
  }

  // =====================================================================
  section("Expired session with the tab left open (60 min)");
  const E = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod);
    await app.login(); await app.clk.advance(5 * 6e4);
    const before = app.metrics();
    await app.expire(); await app.clk.advance(60 * 6e4);
    const m = app.metrics();
    return { app, delta: Object.fromEntries(["workerRequests", "r401", "landingRequests", "landingRenders", "pingRequests", "notifRequests", "kvReads", "kvWrites"].map((k) => [k, m[k] - before[k]])), m };
  });
  report.metrics.expired60 = { before: { ...E.before.delta, activeIntervals: E.before.m.activeIntervals }, after: { ...E.after.delta, activeIntervals: E.after.m.activeIntervals } };
  ok(E.after.delta.r401 === 1 && E.after.delta.landingRenders === 1 && E.after.delta.landingRequests === 1, "4./7. after: first authenticated 401 ends the session — landing rendered once, 1 landing request", JSON.stringify(E.after.delta));
  ok(E.after.m.activeIntervals === 0 && E.after.delta.workerRequests === 2, "8. after: all authenticated polling stopped (0 intervals); 60 min costs 2 requests (the 401 + landing)", `intervals=${E.after.m.activeIntervals}`);
  ok(E.before.delta.r401 >= 25 && E.before.delta.landingRenders >= 25, "BUG in MCFITUR-30/T4: expired tab keeps polling /api/notif → 401 → landing re-render every 2 min", JSON.stringify(E.before.delta));
  ok(E.after.delta.kvReads <= E.before.delta.kvReads, "expired tab: KV reads not higher than before", `before ${E.before.delta.kvReads} · after ${E.after.delta.kvReads}`);

  // =====================================================================
  section("Several authenticated 401s at the same time");
  const P = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod, { user: OUTSIDER });
    // OUTSIDER = valid signature but not in the access list → real worker 401 "Akun Anda sudah tidak aktif" on every call
    app.env.$.me = { user: OUTSIDER, letter: "V" };
    const toasts0 = app.sb.log.toasts.length;
    const all = [app.f.T("notif"), app.f.T("tasks"), app.f.T("mc19/ping?r=%23%2F", { fresh: !0 }), app.f.T("projects/abc/forum", { method: "POST", body: { text: "x" } })];
    const res = await Promise.allSettled(all); await app.clk.settle();
    const toasts = app.sb.log.toasts.slice(toasts0).filter((t) => /tidak aktif/.test(t.text));
    return { app, res, toasts, m: app.metrics() };
  });
  report.metrics.parallel401 = { before: { renders: P.before.m.landingRenders, landingRequests: P.before.m.landingRequests, toasts: P.before.toasts.length }, after: { renders: P.after.m.landingRenders, landingRequests: P.after.m.landingRequests, toasts: P.after.toasts.length } };
  ok(P.after.m.r401 === 4 && P.after.res.every((r) => r.status === "rejected" && /Sesi berakhir/.test(r.reason.message)), "5. four simultaneous 401s: every caller receives 'Sesi berakhir'");
  ok(P.after.m.landingRenders === 1 && P.after.m.landingRequests === 1 && P.after.toasts.length === 1, "6./7. cleanup runs once: landing rendered once, 1 landing request, 'tidak aktif' message once", JSON.stringify(report.metrics.parallel401.after));
  ok(P.before.m.landingRenders === 4, "BUG in MCFITUR-30/T4: 4 parallel 401s render the landing 4×", JSON.stringify(report.metrics.parallel401.before));
  ok(P.after.app.env.$.me === null, "session state cleared ($.me = null)");

  // =====================================================================
  section("Explicit logout (click on 'Keluar') and failed logout navigation");
  const L = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod);
    await app.login(); await app.clk.advance(2 * 6e4);
    const r0 = app.log.req.length;
    await app.clickLogout();
    const immediately = app.clk.intervals().length;
    // the navigation to /auth/logout never happens (offline / blocked): the page stays
    await app.clk.advance(30 * 6e4);
    app.env.F(); app.f.mc19After(""); app.f.mc19Start(); app.env.document.hidden = false; await app.fire("visibilitychange");
    await app.clk.advance(5 * 6e4);
    const reqs = app.log.req.slice(r0);
    // a later 401 (e.g. cookie cleared by a logout in another tab) still shows the landing exactly once
    await app.expire(); await app.f.T("notif").catch(() => {}); await app.f.T("tasks").catch(() => {}); await app.clk.settle();
    return { app, immediately, reqs, after401: app.metrics() };
  });
  report.metrics.logout = { before: { intervalsAfterClick: L.before.immediately, requests35min: L.before.reqs.length }, after: { intervalsAfterClick: L.after.immediately, requests35min: L.after.reqs.length } };
  ok(L.after.immediately === 0, "11. explicit logout click stops all authenticated timers immediately", `before: ${L.before.immediately} timers still running`);
  ok(L.after.reqs.length === 0, "12. failed logout navigation: no polling restarts (router hook, mc19Start, tab focus) — 0 requests in 35 min", `before: ${L.before.reqs.length} requests`);
  ok(L.after.after401.landingRenders === 1, "12. after a failed logout a later 401 still shows the landing exactly once");
  {
    const app = await makeApp("after", await loadWorker(workerFile));
    await app.login(); await app.clickLogout({ ctrlKey: true });
    ok(app.clk.intervals().length === 2, "Ctrl/⌘-click on 'Keluar' (opens a new tab) does not stop this tab");
  }

  // =====================================================================
  section("Repeated login / session end cycles in the same page (stronger than reality: real login reloads the page)");
  const C = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod);
    const seen = [];
    for (let k = 0; k < 5; k++) {
      await app.login(); await app.clk.advance(3 * 6e4);
      seen.push(app.clk.intervals().length);
      await app.expire(); await app.clk.advance(3 * 6e4);
    }
    await app.login(); await app.clk.advance(5 * 6e4);
    return { app, seen, final: app.clk.intervals(), listeners: { ...app.log.listeners }, m: app.metrics() };
  });
  report.metrics.cycles = { before: { intervalsPerCycle: C.before.seen, final: C.before.final, listeners: C.before.listeners, maxPing: C.before.m.maxConcurrentPing }, after: { intervalsPerCycle: C.after.seen, final: C.after.final, listeners: C.after.listeners, maxPing: C.after.m.maxConcurrentPing } };
  ok(C.after.seen.every((n) => n === 2) && JSON.stringify(C.after.final) === JSON.stringify([60000, 120000]), "13./14./15. re-login starts exactly one ping + one notification timer each time; no accumulation over 5 cycles", JSON.stringify(C.after.seen));
  ok(C.after.listeners.visibilitychange === 1 && C.after.listeners.click === 1, "16. no accumulated event listeners (1 visibilitychange, 1 logout click)", JSON.stringify(C.after.listeners));
  ok(C.after.m.maxConcurrentPing === 1, "cycles: never more than one ping in flight");
  ok(JSON.stringify(C.before.final) !== JSON.stringify([60000, 120000]) || C.before.m.r401 > C.after.m.r401, "characterization MCFITUR-30/T4: ping timer never stopped after session end (re-login reuses it, 401s keep coming)", JSON.stringify(report.metrics.cycles.before));
  ok(C.after.m.r401 === 5, "after: one 401 per session end (5 cycles → 5)", `before ${C.before.m.r401}`);

  // =====================================================================
  section("Slow ping (server answers after 5 minutes) and overlapping triggers");
  const SL = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod);
    await app.login();
    const h = app.hold("/api/mc19/ping", 99);
    const p0 = app.log.pingStarts.length;
    await app.clk.advance(5 * 6e4);                   // 5 ticks
    app.env.mc19S.last = 0; await app.fire("visibilitychange"); // tab focus during the slow ping
    const startedWhileSlow = app.log.pingStarts.length - p0;
    const maxSlow = app.log.maxPing;
    h.release(); await app.clk.settle();
    const p1 = app.log.pingStarts.length;
    await app.clk.advance(30e3);                     // half a tick: no catch-up burst
    const catchUp = app.log.pingStarts.length - p1;
    app.st.holds = [];
    await app.clk.advance(60e3);
    return { app, startedWhileSlow, maxSlow, catchUp, nextTick: app.log.pingStarts.length - p1 };
  });
  report.metrics.slowPing = { before: { pingsStartedDuring5min: SL.before.startedWhileSlow, maxConcurrent: SL.before.maxSlow }, after: { pingsStartedDuring5min: SL.after.startedWhileSlow, maxConcurrent: SL.after.maxSlow } };
  ok(SL.after.maxSlow === 1 && SL.after.startedWhileSlow === 1, "17./18. slow ping: only the slow ping itself was started; the other 4 ticks and the tab focus were skipped (max 1 concurrent)", `after: ${SL.after.startedWhileSlow} extra, max ${SL.after.maxSlow} · before: ${SL.before.startedWhileSlow} extra pings, max ${SL.before.maxSlow} concurrent`);
  ok(SL.after.catchUp === 0 && SL.after.nextTick === 1, "20. no queued catch-up pings after the slow ping returns; next regular tick pings once");
  {
    const app = await makeApp("after", await loadWorker(workerFile));
    await app.login();
    app.override((u) => u.startsWith("/api/mc19/ping"), () => { throw new TypeError("Failed to fetch"); });
    await app.clk.advance(6e4);  // tick → ping fails (network) → the existing single GET retry is scheduled 700 ms later
    const busyDuringRetry = !!app.env.mc19S.busy;
    await app.clk.advance(1000); // retry fails too → ping ends with an error
    const busyAfterFail = app.env.mc19S.busy;
    app.st.overrides = [];
    const n0 = app.log.pingStarts.length;
    await app.clk.advance(59e3); // next regular tick
    ok(busyDuringRetry && !busyAfterFail && app.log.pingStarts.length - n0 === 1 && app.env.$.me, "19. ping guard held during the existing retry, released after the network failure; next tick pings normally; no logout", `busy=${busyAfterFail} pings=${app.log.pingStarts.length - n0} me=${!!app.env.$.me}`);
  }

  // =====================================================================
  section("Stale responses: logout / re-login while old requests are still in flight");
  const R = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod);
    await app.login(); await app.clk.advance(30e3);
    // session A: one ping and one notification request are slow
    const hp = app.hold("/api/mc19/ping", 1), hn = app.hold("/api/notif", 1);
    app.f.mc19Ping();                                  // A ping (200, A data) held  — note: before-version has no single-flight
    await app.clk.settle();
    await app.expire();
    app.f.we();                                        // A notif → 401, held
    await app.clk.settle();
    await app.f.T("tasks").catch(() => {});            // A gets 401 now → session A ends
    await app.clk.settle();
    const meAfterEnd = app.env.$.me, renders1 = app.log.landingRenders;
    // 21. old successful response arriving after logout (before re-login)
    const pingBefore = app.env.mc19S.ping;
    hp.release(); await app.clk.settle();
    const pingAfterOld = app.env.mc19S.ping;
    // re-login = session B, with different notification data (B has 0 unread)
    app.kv.store.set("notif:" + USER.email, JSON.stringify([]));
    await app.clk.advance(31e3);                        // worker isolate KV read cache (30 s) expires
    const hpB = app.hold("/api/mc19/ping", 1);           // B's first ping stays in flight for a while
    await app.login();
    const gB = app.env.mc19S.busy;
    // 23. old 401 from session A arrives during session B
    hn.release(); await app.clk.settle();
    const meB = !!app.env.$.me, rendersB = app.log.landingRenders, intervalsB = app.clk.intervals();
    const pStarts = app.log.pingStarts.length;
    await app.clk.advance(6e4);                         // tick while B's first ping is still in flight
    const extraB = app.log.pingStarts.length - pStarts;
    hpB.release(); await app.clk.settle();
    return { app, meAfterEnd, renders1, pingBefore, pingAfterOld, meB, rendersB, intervalsB, gB, extraB, finalPing: app.env.mc19S.ping };
  });
  ok(R.after.meAfterEnd === null && R.after.renders1 === 1, "session A ended by its first 401 (landing once)");
  ok(R.after.pingAfterOld === null, "21. old successful ping arriving after the session ended is discarded (no stale badges / survey / Zoom)", `before: ${R.before.pingAfterOld ? "applied stale data" : "—"}`);
  ok(R.after.meB && R.after.rendersB === 1 && JSON.stringify(R.after.intervalsB) === JSON.stringify([60000, 120000]), "23. old 401 from session A arriving during session B is ignored: B stays signed in, timers running, no landing", `before: signedIn=${R.before.meB} landingRenders=${R.before.rendersB}`);
  ok(!R.before.meB, "BUG characterization (MCFITUR-30/T4): the delayed 401 of session A logs session B out");
  ok(R.after.extraB === 0, "24. old ping's finally block does not release session B's in-flight guard (no overlapping B ping)");
  ok(R.after.finalPing && JSON.parse(JSON.stringify(R.after.finalPing)).badges.unread === 0, "22. session B shows only its own data (0 unread), never session A's (2 unread)");
  {
    // 22b. old successful response arriving after re-login (A's ping held across the re-login)
    const app = await makeApp("after", await loadWorker(workerFile));
    await app.login(); await app.clk.advance(30e3);
    const h = app.hold("/api/mc19/ping", 1);
    app.env.mc19S.busy = 0; app.f.mc19Ping(); await app.clk.settle(); // A ping with A data (2 unread) held
    await app.expire(); await app.f.T("tasks").catch(() => {}); await app.clk.settle();
    app.kv.store.set("notif:" + USER.email, JSON.stringify([]));
    await app.clk.advance(31e3);                        // worker isolate KV read cache (30 s) expires
    await app.login();
    const bPing = JSON.stringify(app.env.mc19S.ping);
    const zoomN = app.log.zoom.length, svN = app.log.survey.length;
    h.release(); await app.clk.settle();
    ok(JSON.stringify(app.env.mc19S.ping) === bPing && JSON.parse(bPing).badges.unread === 0 && app.log.zoom.length === zoomN && app.log.survey.length === svN, "22. old successful ping (session A) arriving after re-login does not touch session B's badges, survey or Zoom banner");
  }
  {
    // 25. old callbacks trying to restart polling after the session ended
    const app = await makeApp("after", await loadWorker(workerFile));
    await app.login(); await app.expire(); await app.f.T("tasks").catch(() => {}); await app.clk.settle();
    const r0 = app.log.req.length;
    app.f.mc19Start(); app.f.mc19After(""); app.env.F(); app.f.rlTail && app.env.$.me && app.f.rlTail();
    app.env.mc19S.last = 0; await app.fire("visibilitychange");
    await app.clk.advance(10 * 6e4);
    ok(app.clk.intervals().length === 0 && app.log.req.length === r0, "25. old callbacks (mc19Start, router hook, tab focus) cannot restart polling after the session ended", `intervals=${app.clk.intervals().length}, requests=${app.log.req.length - r0}`);
  }

  // =====================================================================
  section("Other timers: authenticated delayed work cancelled, public / UI timers untouched");
  {
    const app = await makeApp("after", await loadWorker(workerFile));
    await app.login();
    const E2 = app.env, C2 = app.clk;
    // authenticated polling that real renderers start (Hari H 20 s, forum read marks 45 s, Zoom banner countdown 1 s)
    E2.window.__mcXpoll = C2.setInterval(() => app.f.T("projects/pj1", { fresh: !0 }).catch(() => {}), 2e4);
    E2.mc19S.rdT = C2.setInterval(() => app.f.T("projects/pj1/reads").catch(() => {}), 45e3);
    E2.mc19S.zt = C2.setInterval(() => {}, 1e3);
    // a one-shot authenticated delayed call (like mc23After / md) still pending when the session ends
    C2.setTimeout(() => app.f.T("akun", { fresh: !0 }).catch(() => {}), 1500);
    // public / landing / UI-only timers
    E2.$.lpTimer = C2.setInterval(() => {}, 1e3); E2.$.lpRot = C2.setInterval(() => {}, 2600); E2.window.__evTick31 = C2.setInterval(() => {}, 3e4);
    const joinIv = C2.setInterval(() => {}, 1e3);
    await app.expire(); await app.f.T("tasks").catch(() => {}); await app.clk.settle();
    const left = C2.intervals();
    const renders = app.log.landingRenders;
    await C2.advance(2 * 6e4);
    ok(!C2.timers.has(E2.window.__mcXpoll) && E2.window.__mcXpoll === null && E2.mc19S.rdT === null && E2.mc19S.zt === null, "8. Hari H poll, forum read poll and Zoom countdown cleared at session end");
    ok(JSON.stringify(left) === JSON.stringify([1000, 1000, 2600, 30000]) && C2.timers.has(joinIv), "10. public / landing / UI-only timers keep running (landing countdown, word rotation, agenda tick, invite redirect)", JSON.stringify(left));
    ok(app.log.landingRenders === renders && renders === 1, "9. a pending authenticated delayed call that fires after session end is safely ignored (401 → no second landing)");
  }

  // =====================================================================
  section("Error classes that must NOT end the session (T3 semantics preserved)");
  {
    const app = await makeApp("after", await loadWorker(workerFile));
    await app.login();
    const me0 = app.env.$.me, iv0 = app.clk.intervals().length;
    const stillIn = () => app.env.$.me === me0 && app.clk.intervals().length === iv0 && app.log.landingRenders === 0;
    app.override((u) => u === "/api/page/x403", () => J({ error: "Tidak punya akses" }, 403));
    const e403 = await app.f.T("page/x403").catch((e) => e);
    ok(e403.status === 403 && e403.message === "Tidak punya akses" && stillIn(), "26. HTTP 403 → error shown, session kept");
    app.override((u) => u === "/api/page/x429", () => J({ error: "Terlalu banyak" }, 429));
    const p429 = app.f.T("page/x429").catch((e) => e); await app.clk.advance(1000);
    const e429 = await p429;
    ok(e429.status === 429 && stillIn(), "27. HTTP 429 → existing single GET retry, then error; session kept", `requests=${app.log.req.filter((r) => r.url === "/api/page/x429").length}`);
    app.override((u) => u === "/api/projects/x503", () => J({ error: "Gagal menyimpan" }, 503));
    const e503 = await app.f.T("projects/x503", { method: "POST", body: {} }).catch((e) => e);
    ok(e503.status === 503 && !e503.partial && !e503.unknown && stillIn(), "28. HTTP 503 complete failure → T3 error (not partial, not unknown), session kept");
    app.override((u) => u === "/api/projects/xpart", () => J({ error: "Sudah tersimpan sebagian", partial: true }, 503));
    const ePart = await app.f.T("projects/xpart", { method: "POST", body: {} }).catch((e) => e);
    ok(ePart.partial === true && stillIn(), "29. partial:true → T3 partial error, session kept");
    app.override((u) => u.startsWith("/api/net/"), () => { throw new TypeError("Failed to fetch"); });
    const pg = app.f.T("net/a").catch((e) => e); await app.clk.advance(1000);
    const eNetGet = await pg, eNetPost = await app.f.T("net/b", { method: "POST", body: {} }).catch((e) => e);
    ok(/Koneksi internet terputus/.test(eNetGet.message) && eNetPost.unknown === true && stillIn(), "30. network failure → connection error (GET) / unknown outcome (POST), never 'session expired'");
    app.override((u) => u === "/api/public/pin", () => J({ error: "PIN salah" }, 401));
    const ePub = await app.f.T("public/pin").catch((e) => e);
    ok(ePub.message === "PIN salah" && ePub.status === 401 && stillIn(), "31. a 401 from a public endpoint does not end the signed-in session");
  }
  {
    const before = await makeApp("before", await loadWorker(workerFile));
    await before.login();
    before.override((u) => u === "/api/public/pin", () => J({ error: "PIN salah" }, 401));
    await before.f.T("public/pin").catch(() => {});
    ok(before.env.$.me === null && before.log.landingRenders === 1, "characterization MCFITUR-30/T4: any 401 (even public/*) logged the user out");
  }

  // =====================================================================
  section("Login errors and anonymous visitors");
  const A = await both(async (ver, mod) => {
    const app = await makeApp(ver, mod);
    app.st.cookie = null;                       // not signed in
    await app.f.fd(); await app.clk.settle();
    const r1 = app.log.landingRenders;
    await app.f.T("notif").catch(() => {}); await app.f.T("tasks").catch(() => {}); await app.clk.settle();
    return { r1, r2: app.log.landingRenders, intervals: app.clk.intervals().length, me: app.env.$.me, req: app.log.req.map((r) => r.url + " " + r.status) };
  });
  ok(A.after.r1 === 1 && A.after.me === null && A.after.intervals === 0, "32. anonymous boot (/api/me 401): landing once, no session, no timers (login page with ?error= is rendered by the unchanged landing)");
  ok(A.after.r2 === 1 && A.before.r2 === 3, "32. later 401s on the landing do not re-render it (before: re-rendered each time)", `before ${A.before.r2} · after ${A.after.r2}`);
  {
    const app = await makeApp("after", await loadWorker(workerFile), { user: OUTSIDER });
    await app.login(OUTSIDER);
    ok(app.env.$.me === null && app.log.landingRenders === 1 && app.clk.intervals().length === 0, "38. a user missing from the access list is refused by the real worker at boot: landing, no polling");
  }
} catch (e) {
  ok(false, "test run completed without crashing", (e && e.stack) || String(e));
} finally {
  CLK = null;
  Date.now = realNow;
  const v30Hash1 = sha(fs.readFileSync(B.SRC));
  ok(v30Hash0 === v30Hash1, "worker-v2-MCFITUR-30.js unchanged by the test run (sha256 before = after)", v30Hash1.slice(0, 16));
  for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info); // T7B isolation guard (replaces the obsolete "no RC in repo" check)
  report.metrics.v30sha256 = v30Hash1;
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-build"), { recursive: true, force: true });
}

report.skipped = [
  ["real browser: OAuth login → Beranda → logout → login again (full page navigations)", "no browser in the offline harness — manual checklist in docs/PROGRESS.md (T5)"],
  ["real browser: session expiry after 12 h with the tab open; mobile background tab", "cannot be simulated without a browser — manual checklist"],
  ["timers started by large renderers (Hari H, forum, live countdown) run with their real render code", "renderers not executed in the sandbox; their handles are cleared by mc31Stop (tested) and their own body checks are unchanged"],
];
console.log("\nSKIPPED / MANUAL:");
for (const [t, why] of report.skipped) console.log(`SKIP  ${t} — ${why}`);
report.summary = { passed: pass, failed: fail, skipped: report.skipped.length };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "t5-results.json"), JSON.stringify(report, null, 1));
console.log(`\n${pass} passed, ${fail} failed, ${report.skipped.length} skipped → alat-uji/mcfitur31/work/t5-results.json`);
process.exit(fail ? 1 : 0);
