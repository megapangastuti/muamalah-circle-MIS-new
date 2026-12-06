// MCFITUR-31 · F19 READ-ONLY investigation — offline measurement of the KV wrapper Ui() (per-isolate read cache
// + "skip identical write"). Nothing here is part of the build: variants are throw-away copies in the OS temp dir,
// used only to compare correctness and KV cost. Mock KV, mocked Notion, no network, no production service.
// usage (from notion-setup/): node alat-uji/mcfitur31/f19-measure.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const B = require("./build.js");
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const v30Hash0 = sha(fs.readFileSync(B.SRC));
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-f19-"));

// ---------- clock + network ----------
let NOW = Date.parse("2026-12-07T02:00:00Z");
const realNow = Date.now;
Date.now = () => NOW;
const KOOR = { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" };
const VOLS = Array.from({ length: 28 }, (_, i) => ({ email: `relawan${i}@example.test`, name: `Relawan ${i}`, level: "Volunteer", divisi: "Volunteer" }));
const row = (u, i) => ({ object: "page", id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`, properties: { Nama: { type: "title", title: [{ plain_text: u.name }] }, Email: { type: "email", email: u.email }, Level: { type: "select", select: { name: u.level } }, Divisi: { type: "select", select: { name: u.divisi } }, Aktif: { type: "checkbox", checkbox: true }, "Peran Khusus": { type: "multi_select", multi_select: [] }, WhatsApp: { type: "phone_number", phone_number: "0812" } } });
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = async (input) => {
  const url = String((input && input.url) || input);
  if (/api\.notion\.com\/v1\/data_sources\/[^/]+\/query$/.test(url)) return J({ object: "list", results: [KOOR, ...VOLS].map(row), has_more: false, next_cursor: null });
  if (/api\.notion\.com/.test(url)) return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
  throw new TypeError("network disabled in offline measurement");
};
const mem = new Map();
globalThis.caches = { default: { async match(r) { const v = mem.get(typeof r === "string" ? r : r.url); return v ? new Response(v) : undefined; }, async put(r, res) { mem.set(typeof r === "string" ? r : r.url, await res.text()); }, async delete(r) { return mem.delete(typeof r === "string" ? r : r.url); } } };

// ---------- mock KV (counts real KV operations, i.e. what Cloudflare would bill) ----------
function mockKV(seed = {}) {
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
  const kv = {
    gets: 0, puts: 0, deletes: 0, putKeys: {}, getKeys: {},
    async get(k, t) { kv.gets++; kv.getKeys[k] = (kv.getKeys[k] || 0) + 1; const v = store.has(k) ? store.get(k) : null; const ty = typeof t === "string" ? t : t?.type; return v !== null && ty === "json" ? JSON.parse(v) : v; },
    async put(k, v) { kv.puts++; kv.putKeys[k] = (kv.putKeys[k] || 0) + 1; store.set(k, String(v)); },
    async delete(k) { kv.deletes++; store.delete(k); },
    async list(o = {}) { return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { return { value: store.get(k) ?? null, metadata: null }; },
    json(k) { return store.has(k) ? JSON.parse(store.get(k)) : null; },
  };
  return kv;
}

// ---------- variants of Ui() (temp copies only) ----------
const STRICT = String.raw`/^(?:(?:proj|projinv|pjreg|daftar|accreq|aksesreq|vrep):.|(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$)/`;
const CRIT = String.raw`/^(?:projidx|projtrash)$/`; // keys written by delete / restore
const PUT_ANCHOR = "            n &&\n            n.v === i &&\n";
const GET_ANCHOR = "          if (n && _a() - n.at < Ri) return (Ht.hit++, n.v);\n";
const SKIP_ANCHOR = "            Ht.skipWrite++;\n";
const VARIANTS = {
  D: { label: "D · current behaviour (MCFITUR-30 Ui, unchanged)", put: null, get: null },
  A: { label: "A · no write-skip for the delete/restore keys (projidx, projtrash)", put: CRIT, get: null },
  B: { label: "B · explicit force-write at the delete/restore call sites (modelled: same keys as A, only on those writes)", put: CRIT, get: null },
  C: { label: "C · no write-skip for every strict key", put: STRICT, get: null },
  "A+R": { label: "A+R · A plus no 30 s read cache for projidx/projtrash (read KV directly)", put: CRIT, get: CRIT },
  "C+R": { label: "C+R · C plus no 30 s read cache for strict keys", put: STRICT, get: STRICT },
};
function variantSource(base, v) {
  const count = (s) => base.split(s).length - 1;
  for (const a of [PUT_ANCHOR, GET_ANCHOR, SKIP_ANCHOR]) if (count(a) !== 1) throw new Error("Ui() anchor not unique: " + JSON.stringify(a.slice(0, 40)));
  let s = base.replace(SKIP_ANCHOR, "            (Ht.skipWrite++, (Ht.byKey[e.replace(/:.*/s, ':*')] = (Ht.byKey[e.replace(/:.*/s, ':*')] || 0) + 1));\n");
  s = s.replace("Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0 };", "Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0, byKey: {} };");
  if (v.put) s = s.replace(PUT_ANCHOR, `            n &&\n            !${v.put}.test(e) &&\n            n.v === i &&\n`);
  if (v.get) s = s.replace(GET_ANCHOR, `          if (n && !${v.get}.test(e) && _a() - n.at < Ri) return (Ht.hit++, n.v);\n`);
  return s + "\nexport { Vn as __sign, Qt as __cookie, Ea as __Ea, Ht as __Ht };\n";
}
async function loadIsolate(src, tag) {
  const f = path.join(TMP, `${tag}.mjs`);
  fs.writeFileSync(f, src);
  return import(pathToFileURL(f).href); // a separate module instance = a separate isolate (own Ea cache)
}

const SECRET = "offline-test-secret-0123456789abcdef";
async function call(W, kv, method, p, user, body) {
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} };
  const headers = { "X-MC": "1", "CF-Connecting-IP": "203.0.113.7", Cookie: `${W.__cookie}=${await W.__sign(SECRET, { ...user, exp: NOW + 12 * 3600e3 })}` };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const l = console.log, e = console.error; console.log = console.error = () => {};
  try {
    const r = await W.default.fetch(new Request("https://dash.example.test" + p, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }), { MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" }, ctx);
    await Promise.all(pending);
    const t = await r.text(); let json = null; try { json = JSON.parse(t); } catch {}
    return { status: r.status, json };
  } finally { console.log = l; console.error = e; }
}

// ---------- seeds / state ----------
const P = "pjdel1", Q = "pjbaru1";
const proj = (pid, extra = {}) => ({ id: pid, name: "Proyek " + pid, owner: KOOR.email, status: "Berjalan", members: [{ email: KOOR.email, name: "Koordinator Uji", role: "Ketua" }], tasks: [], chat: [], ...extra });
const live = () => ({ projidx: ["pjlain", P], "proj:pjlain": proj("pjlain"), ["proj:" + P]: proj(P), projtrash: [] });
const trashed = () => ({ projidx: ["pjlain"], "proj:pjlain": proj("pjlain"), ["proj:" + P]: proj(P, { deletedAt: "2026-12-06T00:00:00Z", deletedBy: "Koordinator Uji" }), projtrash: [P] });
const vis = (kv) => {
  const rec = kv.json("proj:" + P), idx = kv.json("projidx") || [], tr = kv.json("projtrash") || [];
  const listed = idx.includes(P), inTrash = tr.includes(P) && !!rec?.deletedAt;
  return { deleted: !!rec?.deletedAt, listed, inTrash, reachable: listed || inTrash, consistent: rec?.deletedAt ? !listed && inTrash : listed && !tr.includes(P) };
};

const out = { variants: {}, scenarios: {}, workload: {}, notes: [] };
try {
  const tmpBuild = path.join(TMP, "w.js");
  B.build(B.SRC, tmpBuild, { noT2b: true }); // the investigation compares Ui() variants on the T5 baseline (before T2b)
  const base = fs.readFileSync(tmpBuild, "utf8");
  const iso = {};
  for (const [k, v] of Object.entries(VARIANTS)) {
    const src = variantSource(base, v);
    iso[k] = [await loadIsolate(src, `${k.replace("+", "p")}-1`), await loadIsolate(src, `${k.replace("+", "p")}-2`)];
    out.variants[k] = v.label;
  }
  const reset = (k) => { for (const W of iso[k]) { W.__Ea.clear(); Object.assign(W.__Ht, { hit: 0, miss: 0, skipWrite: 0, write: 0, byKey: {} }); } NOW += 15 * 6e4; };
  const list = (W, kv) => call(W, kv, "GET", "/api/proyek36", KOOR);
  const act = (W, kv, a) => call(W, kv, "POST", `/api/proyek36/web/${P}/${a}`, KOOR, {});

  // S1 — the F19 report: isolate 2 last saw the project live, isolate 1 deletes it, isolate 2 restores it 10 s later
  // S2 — mirror: isolate 2 last saw it in the trash, isolate 1 restores, isolate 2 deletes it 10 s later
  // S3 — same as S1 but the restore comes 40 s later (outside the 30 s read cache, inside the 10 min skip window)
  // S4 — last-write-wins: isolate 2 lists, isolate 1 creates a new project Q, isolate 2 deletes P 10 s later (stale projidx)
  const scen = {
    S1: async (k) => { const kv = mockKV(live()); const [I1, I2] = iso[k]; await list(I2, kv); NOW += 5e3; await act(I1, kv, "delete"); NOW += 5e3; const r = await act(I2, kv, "restore"); return { kv, r, want: { deleted: false, listed: true } }; },
    S2: async (k) => { const kv = mockKV(trashed()); const [I1, I2] = iso[k]; await list(I2, kv); NOW += 5e3; await act(I1, kv, "restore"); NOW += 5e3; const r = await act(I2, kv, "delete"); return { kv, r, want: { deleted: true, inTrash: true } }; },
    S3: async (k) => { const kv = mockKV(live()); const [I1, I2] = iso[k]; await list(I2, kv); NOW += 5e3; await act(I1, kv, "delete"); NOW += 40e3; const r = await act(I2, kv, "restore"); return { kv, r, want: { deleted: false, listed: true } }; },
    S4: async (k) => {
      const kv = mockKV(live()); const [I1, I2] = iso[k]; await list(I2, kv); NOW += 5e3;
      const c = await call(I1, kv, "POST", "/api/projects", KOOR, { name: "Proyek Baru", goal: "", start: "", end: "", jenis: "internal", members: [] });
      const qid = c.json?.id; NOW += 5e3;
      const r = await act(I2, kv, "delete");
      return { kv, r, want: { deleted: true, inTrash: true }, extra: { newProjectStillListed: (kv.json("projidx") || []).includes(qid), newProjectRecordExists: !!(qid && kv.json("proj:" + qid)) } };
    },
  };
  for (const [s, fn] of Object.entries(scen)) {
    out.scenarios[s] = {};
    for (const k of Object.keys(VARIANTS)) {
      reset(k);
      const { kv, r, want, extra } = await fn(k);
      const v = vis(kv);
      const correct = Object.entries(want).every(([a, b]) => v[a] === b) && v.consistent;
      const skips = iso[k].reduce((n, W) => n + W.__Ht.skipWrite, 0);
      out.scenarios[s][k] = { httpStatus: r.status, ok: !!r.json?.ok, ...v, correct, falseSuccess: !!r.json?.ok && !correct, skippedWrites: skips, ...(extra || {}) };
    }
  }

  // Workload — one isolate, healthy storage, realistic onboarding hour (all KV ops counted, cache NOT cleared between requests):
  // coordinator: list projects ×6, delete + restore ×2 (incl. an accidental 2nd restore), 28 volunteers: ping every 60 s for 30 min
  const workload = async (k) => {
    reset(k);
    const W = iso[k][0], kv = mockKV(live());
    for (let i = 0; i < 6; i++) { await list(W, kv); NOW += 2e3; }
    for (const a of ["delete", "restore", "restore", "delete", "restore"]) { await act(W, kv, a); NOW += 3e3; await list(W, kv); NOW += 3e3; }
    const p0 = kv.puts, g0 = kv.gets;
    for (let m = 0; m < 30; m++) { for (const v of VOLS) await call(W, kv, "GET", "/api/mc19/ping?r=%23%2F", v); NOW += 6e4; }
    return { kvGets: kv.gets, kvPuts: kv.puts, pingGets: kv.gets - g0, pingPuts: kv.puts - p0, projectPuts: (kv.putKeys.projidx || 0) + (kv.putKeys.projtrash || 0) + (kv.putKeys["proj:" + P] || 0), skippedWrites: W.__Ht.skipWrite, skippedByKey: W.__Ht.byKey, cacheHits: W.__Ht.hit, cacheMisses: W.__Ht.miss };
  };
  for (const k of Object.keys(VARIANTS)) out.workload[k] = await workload(k);
} finally {
  Date.now = realNow;
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-build"), { recursive: true, force: true });
}
out.v30Unchanged = sha(fs.readFileSync(B.SRC)) === v30Hash0;

// ---------- report ----------
console.log("Variants:"); for (const [k, v] of Object.entries(out.variants)) console.log(`  ${k.padEnd(4)} ${v}`);
for (const [s, rows] of Object.entries(out.scenarios)) {
  console.log(`\n${s}`);
  for (const [k, r] of Object.entries(rows)) console.log(`  ${k.padEnd(4)} http=${r.httpStatus} ok=${r.ok} correct=${r.correct} falseSuccess=${r.falseSuccess} deleted=${r.deleted} listed=${r.listed} inTrash=${r.inTrash} reachable=${r.reachable} skips=${r.skippedWrites}${"newProjectStillListed" in r ? ` newProjectStillListed=${r.newProjectStillListed} newRecordExists=${r.newProjectRecordExists}` : ""}`);
}
console.log("\nWorkload (1 isolate, 1 h onboarding slice: 6 lists, 5 delete/restore, 28 volunteers × 30 pings):");
for (const [k, r] of Object.entries(out.workload)) console.log(`  ${k.padEnd(4)} KV gets=${r.kvGets} puts=${r.kvPuts} (project keys ${r.projectPuts}, ping puts ${r.pingPuts}, ping gets ${r.pingGets}) skipped=${r.skippedWrites} ${JSON.stringify(r.skippedByKey)} cache hit/miss=${r.cacheHits}/${r.cacheMisses}`);
console.log(`\nworker-v2-MCFITUR-30.js unchanged: ${out.v30Unchanged}`);
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "f19-results.json"), JSON.stringify(out, null, 1));
console.log("→ alat-uji/mcfitur31/work/f19-results.json");
process.exit(out.v30Unchanged ? 0 : 1);
