// T0 — baseline characterization of worker-v2-MCFITUR-30.js (production).
// Offline only: mocked KV / Cache API, network disabled (every fetch throws), no NOTION_TOKEN,
// no Google/Zoom credentials. Nothing is written to the repository except
// alat-uji/mcfitur31/work/baseline-results.json (git-ignored).
// usage (from notion-setup/): node alat-uji/mcfitur31/baseline.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import { rcSnapshot, rcChecks } from "./rc-guard.mjs";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const RC0 = rcSnapshot(ROOT); // T7B: repository / RC isolation snapshot taken before any work (rc-guard.mjs)
const SRC = path.join(ROOT, "worker-v2-MCFITUR-30.js");
const B = require("./build.js"); // used only for readBlob() and the in-memory determinism check

const results = { source: path.basename(SRC), sha256: "", node: process.version, checks: [], metrics: {}, limitations: [] };
const check = (name, cond, info = "") => {
  results.checks.push({ name, ok: !!cond, info });
  console.log(`${cond ? "OK  " : "FAIL"}  ${name}${info ? "  — " + info : ""}`);
};

// ---------- clock ----------
const T0 = Date.parse("2026-12-07T01:00:00Z"); // Monday 08:00 WIB
let NOW = T0;
const realNow = Date.now;
Date.now = () => NOW;

// ---------- network disabled ----------
const netLog = [];
globalThis.fetch = async (u) => {
  netLog.push(String((u && u.url) || u).replace(/\?.*$/, ""));
  throw new TypeError("network disabled in offline test");
};

// ---------- mocks ----------
function mockKV(seed = {}, opts = {}) {
  // the worker stores every value as JSON (U → JSON.stringify), so seeds are JSON-encoded too
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
  const fails = (k) => (typeof opts.failPut === "function" ? opts.failPut(k) : opts.failPut instanceof RegExp ? opts.failPut.test(k) : !!opts.failPut);
  const kv = {
    gets: 0, puts: 0, deletes: 0, lists: 0, failedPuts: 0,
    getKeys: {}, putKeys: {}, failedKeys: {},
    async get(k, t) {
      kv.gets++; kv.getKeys[k] = (kv.getKeys[k] || 0) + 1;
      const v = store.has(k) ? store.get(k) : null;
      const type = typeof t === "string" ? t : t?.type;
      return v !== null && type === "json" ? JSON.parse(v) : v;
    },
    async put(k, v) {
      if (fails(k)) { kv.failedPuts++; kv.failedKeys[k] = (kv.failedKeys[k] || 0) + 1; throw new Error("KV PUT failed (simulated 429)"); }
      kv.puts++; kv.putKeys[k] = (kv.putKeys[k] || 0) + 1; store.set(k, typeof v === "string" ? v : String(v));
    },
    async delete(k) { kv.deletes++; store.delete(k); },
    async list(o = {}) { kv.lists++; return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { return { value: store.get(k) ?? null, metadata: null }; },
    json(k) { return store.has(k) ? JSON.parse(store.get(k)) : null; },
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
    async delete(req) { c.ops++; return m.delete(typeof req === "string" ? req : req.url); },
  };
  return c;
}
globalThis.caches = { default: mockCaches() };

// ---------- load v30 as isolated module instances ----------
const EXPORTS = "mc19Online as __online, U as __U, Va as __Va, Ui as __Ui, Vn as __sign, Qt as __cookie, Ea as __Ea";
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-baseline-"));
async function loadIsolate(tag) {
  const f = path.join(TMP, `v30-${tag}.mjs`);
  fs.writeFileSync(f, fs.readFileSync(SRC, "utf8") + `\nexport { ${EXPORTS} };\n`);
  return import(pathToFileURL(f).href);
}

const SECRET = "offline-test-secret-0123456789abcdef";
const newEnv = (kv) => ({ MC_KV: kv, SESSION_SECRET: SECRET });
async function cookieFor(mod, user) {
  const tok = await mod.__sign(SECRET, { ...user, exp: NOW + 12 * 3600e3 });
  return `${mod.__cookie}=${tok}`;
}
async function call(mod, env, method, p, user, body) {
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} };
  const headers = { "X-MC": "1" };
  if (user) headers.Cookie = await cookieFor(mod, user);
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const res = await mod.default.fetch(new Request("https://dash.example.test" + p, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }), env, ctx);
  await Promise.all(pending);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, json, text: text.slice(0, 300) };
}

const user = (i, level = "Volunteer") => ({ email: `relawan${i}@example.test`, name: `Relawan ${i}`, level, divisi: "Volunteer" });
const projectSeed = (pid, tok) => ({
  ["projinv:" + tok]: pid,
  ["proj:" + pid]: {
    id: pid, name: "Proyek Uji " + pid, owner: "ketua@example.test", status: "Berjalan",
    members: [{ email: "ketua@example.test", name: "Ketua", role: "Ketua" }],
    invite: { on: true, approve: false, role: "Anggota", token: tok, uses: 0 },
    tasks: [], chat: [],
  },
  projidx: [pid],
});
const memberEmails = (kv, pid) => (kv.json("proj:" + pid)?.members || []).map((m) => m.email);

try {
  results.sha256 = crypto.createHash("sha256").update(fs.readFileSync(SRC)).digest("hex");
  const A = await loadIsolate("a");
  const Bv = await loadIsolate("b");
  check("worker MCFITUR-30 imports as an ES module (syntax OK)", typeof A.default?.fetch === "function");

  // ---------- frontend (Fn) ----------
  {
    const lines = fs.readFileSync(SRC, "utf8").split(/\r?\n/);
    const app = B.readBlob(lines, "Fn");
    let ok = true;
    try { new vm.Script(app); } catch (e) { ok = false; results.limitations.push("Fn syntax: " + e.message); }
    check("frontend app.js (Fn) parses", ok, `${(app.length / 1024).toFixed(0)} KB`);
    // Inventory only (string search). Runtime timer behaviour is tested in T5, not here.
    const inv = {
      setInterval: (app.match(/setInterval\(/g) || []).length,
      setTimeout: (app.match(/setTimeout\(/g) || []).length,
      notifTimer: app.includes("$.notifTimer=setInterval("),
      pingTimer: app.includes("mc19S.timer=setInterval(mc19Ping,6e4)"),
      hariH20s: /,2e4\)\}/.test(app),
      forumReads45s: app.includes("mc19S.rdT=setInterval("),
      on401_rendersLanding: app.includes("if(t.status===401)throw $.me=null,Ti(),"),
      notifTimerClearedOn401: /status===401\)throw[^;]{0,80}clearInterval\(\$\.notifTimer\)/.test(app),
    };
    results.metrics.frontendTimerInventory = inv;
    check("F4 baseline (string inventory): 401 renders landing and does not clear $.notifTimer", inv.on401_rendersLanding && !inv.notifTimerClearedOn401, JSON.stringify(inv));
  }

  // ---------- F1: presence KV usage, 40 users x 60 minutes (direct mc19Online) ----------
  {
    A.__Ea.clear();
    const raw = mockKV();
    const env = { MC_KV: A.__Ui(raw) };
    const users = Array.from({ length: 40 }, (_, i) => user(i));
    const start = NOW, end = start + 60 * 6e4, ev = [];
    users.forEach((u, i) => { for (let t = start + i * 1500; t < end; t += 6e4) ev.push([t, u]); });
    ev.sort((a, b) => a[0] - b[0]);
    let last = [];
    for (const [t, u] of ev) { NOW = t; last = await A.__online(env, u, "#/", true); }
    NOW = T0;
    const m = { pings: ev.length, kvPutsMc19Online: raw.putKeys.mc19_online || 0, kvGetsMc19Online: raw.getKeys.mc19_online || 0, onlineListed: last.length };
    m.putsPerActiveUserHour = +(m.kvPutsMc19Online / 40).toFixed(1);
    results.metrics.presence40x60 = m;
    check("F1 REPRODUCED: presence writes KV mc19_online", m.kvPutsMc19Online > 0, JSON.stringify(m));
  }
  {
    // route changes (navigation) add writes: 1 user, 60 min, a new route every ping
    A.__Ea.clear();
    const raw = mockKV();
    const env = { MC_KV: A.__Ui(raw) };
    for (let i = 0; i < 60; i++) { NOW = T0 + i * 6e4; await A.__online(env, user(99), "#/r" + (i % 5), true); }
    NOW = T0;
    results.metrics.presenceNavigating1x60 = { pings: 60, kvPutsMc19Online: raw.putKeys.mc19_online || 0 };
    check("F1 presence with navigation every minute", true, JSON.stringify(results.metrics.presenceNavigating1x60));
  }

  // ---------- ping through the real fetch handler ----------
  {
    A.__Ea.clear();
    const raw = mockKV();
    const env = newEnv(raw);
    const r1 = await call(A, env, "GET", "/api/mc19/ping?r=%23%2F", user(1));
    const ops = [];
    for (let i = 1; i <= 10; i++) {
      NOW = T0 + i * 6e4;
      const g0 = raw.gets, p0 = raw.puts;
      const r = await call(A, env, "GET", "/api/mc19/ping?r=%23%2F", user(1));
      ops.push({ status: r.status, gets: raw.gets - g0, puts: raw.puts - p0 });
    }
    NOW = T0;
    results.metrics.pingHandler = {
      firstStatus: r1.status,
      responseKeys: r1.json ? Object.keys(r1.json).sort() : null,
      badgesKeys: r1.json?.badges ? Object.keys(r1.json.badges).sort() : null,
      zoomKeys: r1.json?.zoom ? Object.keys(r1.json.zoom).sort() : null,
      next10: ops,
      putKeys: raw.putKeys,
      rawGetsTotal: raw.gets,
    };
    check("ping endpoint answers through the handler", r1.status === 200, `status=${r1.status} keys=${JSON.stringify(results.metrics.pingHandler.responseKeys)}`);
    r1.status === 200 || results.limitations.push("ping via handler: " + r1.text);
  }

  // ---------- F2: join via invite link through the real handler ----------
  {
    A.__Ea.clear();
    const kv = mockKV(projectSeed("pjctl01", "tokctl0123456789"));
    const r = await call(A, newEnv(kv), "POST", "/api/projects/gabung/tokctl0123456789", user(1), {});
    const saved = memberEmails(kv, "pjctl01").includes(user(1).email);
    results.metrics.joinControl = { status: r.status, body: r.json, persisted: saved, putKeys: kv.putKeys };
    check("control: join with healthy KV → 200 and member persisted", r.status === 200 && saved, `status=${r.status}`);
    r.status === 200 || results.limitations.push("join control: " + r.text);
  }
  {
    A.__Ea.clear();
    const kv = mockKV(projectSeed("pjf2a01", "tokf2a0123456789"), { failPut: /^proj:/ });
    const r = await call(A, newEnv(kv), "POST", "/api/projects/gabung/tokf2a0123456789", user(2), {});
    const saved = memberEmails(kv, "pjf2a01").includes(user(2).email);
    results.metrics.joinFailProj = { status: r.status, body: r.json, persisted: saved, failedKeys: kv.failedKeys };
    check("F2 REPRODUCED: proj:* write fails, API still answers ok:true, member NOT persisted", r.status === 200 && r.json?.ok === true && !saved, `status=${r.status} ok=${r.json?.ok} persisted=${saved}`);
  }
  {
    // all KV writes fail (daily write quota exhausted)
    A.__Ea.clear();
    const kv = mockKV(projectSeed("pjf2b01", "tokf2b0123456789"), { failPut: true });
    const r = await call(A, newEnv(kv), "POST", "/api/projects/gabung/tokf2b0123456789", user(3), {});
    results.metrics.joinFailAll = { status: r.status, ok: r.json?.ok, persisted: memberEmails(kv, "pjf2b01").includes(user(3).email), failedKeys: kv.failedKeys };
    check("F2 REPRODUCED (quota exhausted): ok:true with nothing saved", r.json?.ok === true && !results.metrics.joinFailAll.persisted, JSON.stringify(results.metrics.joinFailAll));
  }
  {
    // U() directly: swallowed error on critical keys
    const kv = mockKV({}, { failPut: true });
    let thrown = null;
    for (const k of ["proj:x", "projidx", "projinv:t", "pjreg:x", "daftar:x", "aksesreq:x", "accreq:x", "vrep:x"]) await A.__U({ MC_KV: kv }, k, { a: 1 }).catch((e) => (thrown = e));
    check("F2 REPRODUCED: U() swallows failed writes for every critical key", thrown === null, `failedPuts=${kv.failedPuts}`);
  }

  // ---------- Va(): error log write per 5xx ----------
  {
    const kv = mockKV();
    await A.__Va({ MC_KV: kv }, "/api/x", "boom");
    results.metrics.vaPerCall = { gets: kv.getKeys.errors || 0, puts: kv.putKeys.errors || 0 };
    check("Va(): 1 KV read + 1 KV write to shared key 'errors' per 5xx", kv.getKeys.errors === 1 && kv.putKeys.errors === 1, JSON.stringify(results.metrics.vaPerCall));
    const kf = mockKV({}, { failPut: true });
    let t = null;
    await A.__Va({ MC_KV: kf }, "/api/x", "boom").catch((e) => (t = e));
    check("Va(): swallows its own KV failure (no throw)", t === null, `failedPuts=${kf.failedPuts}`);
  }

  // ---------- F3: concurrent project membership mutations ----------
  {
    // (a) two isolates: B cached the project (30 s read cache), A adds user 11, then B adds user 12 → lost update
    A.__Ea.clear(); Bv.__Ea.clear();
    const kv = mockKV(projectSeed("pjf3a01", "tokf3a0123456789"));
    const envA = newEnv(kv), envB = newEnv(kv);
    await call(Bv, envB, "GET", "/api/projects/gabung/tokf3a0123456789", user(12));
    NOW = T0 + 5e3;
    const ra = await call(A, envA, "POST", "/api/projects/gabung/tokf3a0123456789", user(11), {});
    NOW = T0 + 15e3;
    const rb = await call(Bv, envB, "POST", "/api/projects/gabung/tokf3a0123456789", user(12), {});
    NOW = T0;
    const mem = memberEmails(kv, "pjf3a01");
    results.metrics.concurrencyTwoIsolates = { statusA: ra.status, statusB: rb.status, okA: ra.json?.ok, okB: rb.json?.ok, members: mem.length, has11: mem.includes(user(11).email), has12: mem.includes(user(12).email) };
    check("F3 REPRODUCED: two isolates within 30 s → one of two joins lost while both got ok:true", ra.json?.ok && rb.json?.ok && !(mem.includes(user(11).email) && mem.includes(user(12).email)), JSON.stringify(results.metrics.concurrencyTwoIsolates));
  }
  {
    // (b) 5 parallel joins in one isolate
    A.__Ea.clear();
    const kv = mockKV(projectSeed("pjf3b01", "tokf3b0123456789"));
    const env = newEnv(kv);
    const rs = await Promise.all([21, 22, 23, 24, 25].map((i) => call(A, env, "POST", "/api/projects/gabung/tokf3b0123456789", user(i), {})));
    const mem = memberEmails(kv, "pjf3b01");
    const joined = [21, 22, 23, 24, 25].filter((i) => mem.includes(user(i).email)).length;
    results.metrics.concurrencyParallel5 = { okResponses: rs.filter((r) => r.json?.ok).length, persisted: joined, projPuts: kv.putKeys["proj:pjf3b01"] || 0 };
    check("F3 characterization: 5 parallel joins in one isolate", true, JSON.stringify(results.metrics.concurrencyParallel5));
  }

  // ---------- network ----------
  results.metrics.networkAttemptsBlocked = netLog.length;
  results.metrics.networkHosts = [...new Set(netLog.map((u) => { try { return new URL(u).host; } catch { return u.slice(0, 40); } }))];
  check("no real network access (all attempts blocked by the mock)", true, `${netLog.length} attempts blocked`);

  // ---------- draft build determinism (in memory → OS temp only, never the repo) ----------
  {
    const o1 = path.join(TMP, "draft1.js"), o2 = path.join(TMP, "draft2.js");
    const b1 = B.build(SRC, o1), b2 = B.build(SRC, o2);
    const h = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
    results.metrics.draftBuild = { version1: b1.version, version2: b2.version, same: h(o1) === h(o2), bytes: b1.bytes };
    check("active build.js (T1 since 6 Dec; T0 = draft) is deterministic (2 builds, same hash) — output kept in OS temp only", h(o1) === h(o2), JSON.stringify(results.metrics.draftBuild));
    for (const c of rcChecks(RC0)) check(c.label, c.pass, c.info); // T7B isolation guard (replaces the obsolete "repo has no worker-v2-MCFITUR-31.js")
  }
} catch (e) {
  check("baseline run completed without crashing", false, (e && e.stack) || String(e));
} finally {
  Date.now = realNow;
  fs.rmSync(TMP, { recursive: true, force: true });
}

results.limitations.push(
  "Real KV eventual consistency (up to ~60 s across locations) is not simulated; only the 30 s per-isolate read cache.",
  "Frontend timer/401 behaviour is only inventoried by string search here; runtime tests come with T5.",
  "Notion/Google/Zoom are unavailable by design (no token, network disabled).",
);
const failed = results.checks.filter((c) => !c.ok).length;
results.summary = { total: results.checks.length, failed };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "baseline-results.json"), JSON.stringify(results, null, 1));
console.log(`\n${results.checks.length - failed}/${results.checks.length} checks as expected → alat-uji/mcfitur31/work/baseline-results.json`);
process.exit(failed ? 1 : 0);
