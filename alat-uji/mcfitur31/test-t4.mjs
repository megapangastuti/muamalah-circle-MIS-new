// MCFITUR-31 T4 (F1 option A: online presence disabled) — runtime tests. Offline only: mock KV with per-key counters,
// mocked Notion access list, mocked Cache API, every other host blocked. Fictitious users (@example.test), fake secrets.
// Real handlers: worker default.fetch / default.scheduled of MCFITUR-30, the T4 build (MC31_PRESENCE = !1) and the
// T4 build with the flag switched on (MC31_PRESENCE = !0). Real frontend consumers (mc19Ping, mc19OnDraw) run in node:vm.
// usage (from notion-setup/): node alat-uji/mcfitur31/test-t4.mjs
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
const report = { checks: [], metrics: {}, skipped: [], manual: [] };
const ok = (cond, label, info = "") => {
  cond ? pass++ : fail++;
  report.checks.push({ ok: !!cond, label, info });
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}${info ? "  — " + info : ""}`);
};
const section = (t) => console.log(`\n== ${t}`);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-t4-"));
const v30Hash0 = sha(fs.readFileSync(B.SRC));

// ---------- clock, network, Cache API ----------
const T0 = Date.parse("2026-12-07T02:00:00Z"); // Monday 09:00 WIB (onboarding)
let NOW = T0;
const realNow = Date.now;
Date.now = () => NOW;
const KOOR = { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" };
const VOLS = Array.from({ length: 40 }, (_, i) => ({ email: `relawan${i}@example.test`, name: `Relawan ${i}`, level: "Volunteer", divisi: "Volunteer" }));
const OUTSIDER = { email: "bukan-anggota@example.test", name: "Orang Luar", level: "Volunteer", divisi: "Volunteer" };
const row = (u, i) => ({ object: "page", id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`, properties: { Nama: { type: "title", title: [{ plain_text: u.name }] }, Email: { type: "email", email: u.email }, Level: { type: "select", select: { name: u.level } }, Divisi: { type: "select", select: { name: u.divisi } }, Aktif: { type: "checkbox", checkbox: true }, "Peran Khusus": { type: "multi_select", multi_select: [] }, WhatsApp: { type: "phone_number", phone_number: "0812" } } });
const ROWS = [KOOR, ...VOLS].map(row);
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const net = { notion: 0, blocked: 0 };
globalThis.fetch = async (input, init = {}) => {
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
// a Zoom meeting that is running now (shown to everybody: no attendee list) → exercises the 40-minute Zoom warning
const ZOOM_NOW = [{ id: "ev1", title: "Rapat Onboarding", start: new Date(T0 - 10 * 6e4).toISOString(), end: new Date(T0 + 50 * 6e4).toISOString(), link: "https://example.zoom.us/j/1", by: "", att: [] }];

// ---------- mock KV with per-key counters ----------
const PK = "mc19_online";
function mockKV(seed = {}) {
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  const kv = {
    gets: 0, puts: 0, deletes: 0, lists: 0, g: {}, p: {}, d: {}, listPrefixes: [],
    async get(k, t) { kv.gets++; kv.g[k] = (kv.g[k] || 0) + 1; const v = store.has(k) ? store.get(k) : null; const ty = typeof t === "string" ? t : t?.type; return v !== null && ty === "json" ? JSON.parse(v) : v; },
    async put(k, v) { kv.puts++; kv.p[k] = (kv.p[k] || 0) + 1; store.set(k, String(v)); },
    async delete(k) { kv.deletes++; kv.d[k] = (kv.d[k] || 0) + 1; store.delete(k); },
    async list(o = {}) { kv.lists++; kv.listPrefixes.push(o.prefix || ""); return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { kv.gets++; kv.g[k] = (kv.g[k] || 0) + 1; return { value: store.get(k) ?? null, metadata: null }; },
    raw(k) { return store.has(k) ? store.get(k) : null; },
    store,
  };
  return kv;
}
const presenceOps = (kv) => ({ get: kv.g[PK] || 0, put: kv.p[PK] || 0, del: kv.d[PK] || 0, list: kv.listPrefixes.filter((p) => PK.startsWith(p)).length });
const totals = (kv) => ({ gets: kv.gets, puts: kv.puts, deletes: kv.deletes, lists: kv.lists, presence: presenceOps(kv), nonPresence: { gets: kv.gets - (kv.g[PK] || 0), puts: kv.puts - (kv.p[PK] || 0), deletes: kv.deletes - (kv.d[PK] || 0) } });

// ---------- worker modules ----------
const SECRET = "offline-test-secret-0123456789abcdef";
const ENV = (kv) => ({ MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" });
async function load(file, tag) {
  const f = path.join(TMP, `${tag}.mjs`);
  fs.writeFileSync(f, fs.readFileSync(file, "utf8") + "\nexport { Vn as __sign, Qt as __cookie, Ea as __Ea };\n");
  return import(pathToFileURL(f).href);
}
const quiet = async (fn) => { const l = console.log, e = console.error, w = console.warn; console.log = console.error = console.warn = () => {}; try { return await fn(); } finally { console.log = l; console.error = e; console.warn = w; } };
async function call(mod, kv, method, p, user, cookie) {
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} };
  const headers = { "X-MC": "1", "CF-Connecting-IP": "203.0.113.7" };
  if (cookie) headers.Cookie = cookie;
  else if (user) headers.Cookie = `${mod.__cookie}=${await mod.__sign(SECRET, { ...user, exp: NOW + 12 * 3600e3 })}`;
  const res = await quiet(() => mod.default.fetch(new Request("https://dash.example.test" + p, { method, headers }), ENV(kv), ctx));
  await Promise.all(pending);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, json, text };
}
const ping = (mod, kv, user, route = "#/") => call(mod, kv, "GET", "/api/mc19/ping?r=" + encodeURIComponent(route), user);
const strip = (j) => { if (!j) return j; const { online, presenceOff, ...rest } = j; return rest; };

// seeds: notifications (badges), operator list (isOp), Zoom plan basic (40-minute warning), an EXISTING presence record
const oldPresence = (at) => ({ "lama@example.test": { n: "Pengguna Lama", lv: "Volunteer", d: "", at: new Date(at).toISOString(), r: "#/", s: new Date(at - 5 * 6e4).toISOString() } });
const seed = (presenceAt = NOW - 6e4) => ({
  ["notif:" + VOLS[1].email]: [{ id: "n1", read: false, link: "#/proyek/pj1?tab=forum", title: "Pesan forum" }, { id: "n2", read: false, link: "#/kerja", title: "Tugas" }, { id: "n3", read: true, link: "#/kerja", title: "Lama" }],
  ["notif:" + KOOR.email]: [{ id: "n4", read: false, link: "#/pendaftaran", title: "Pendaftar baru" }],
  kendali_ops: { emails: [VOLS[3].email] },
  mc19_zoom: { mode: "basic" },
  [PK]: oldPresence(presenceAt),
});
const resetAll = (...mods) => { for (const m of mods) m.__Ea.clear(); cacheStore.clear(); cacheStore.set("https://mc-cache.local/mc19-zoomnow", JSON.stringify(ZOOM_NOW)); };

// usage simulation: every user pings once per simulated minute (T0 baseline: ping 60 s, route fixed or changing)
async function workload(mod, users, minutes, { nav = false, kv = null, compare = null } = {}) {
  kv = kv || mockKV(seed());
  const n0 = { ...net };
  let requests = 0, bad = 0;
  const responses = [];
  for (let m = 0; m < minutes; m++) {
    for (const u of users) {
      const route = nav ? (m % 2 ? "#/proyek/pj1" : "#/kerja") : "#/";
      const r = await ping(mod, kv, u, route);
      requests++;
      if (r.status !== 200) bad++;
      if (compare) responses.push(r.json);
    }
    NOW += 6e4;
  }
  return { kv, requests, bad, ops: totals(kv), notion: net.notion - n0.notion, blocked: net.blocked - n0.blocked, responses };
}

let v30, t4, t4on, built, builtOn;
try {
  // =====================================================================
  section("Build integrity (T1+T2+F15+T3+T4)");
  const o1 = path.join(TMP, "b1", "w.js"), o2 = path.join(TMP, "b2", "w.js"), o3 = path.join(TMP, "b3", "w.js");
  const b1 = B.build(B.SRC, o1), b2 = B.build(B.SRC, o2), b3 = B.build(B.SRC, o3, { presence: true });
  ok(b1.sha256 === b2.sha256, "26. build is deterministic (2 builds, identical sha256)", b1.sha256.slice(0, 16));
  ok(B.STAGE === "T2c", "active build stage is T2c (cumulative T1+T2+T3+T4+T5+T2b+T2c, T4 included)");
  report.metrics.build = { bytes: b1.bytes, sha256: b1.sha256, presenceOnSha256: b3.sha256 };
  built = fs.readFileSync(o1, "utf8"); builtOn = fs.readFileSync(o3, "utf8");
  for (const [f, label] of [[o1, "presence off (default)"], [o3, "presence on (flag)"]]) {
    const chk = spawnSync(process.execPath, ["--check", f], { encoding: "utf8" });
    ok(chk.status === 0, `24. worker JavaScript syntax (node --check), ${label}`, chk.stderr.slice(0, 200));
  }
  ok(/\nvar MC31_PRESENCE = !1;\n/.test(built) && /\nvar MC31_PRESENCE = !0;\n/.test(builtOn), "default MCFITUR-31 build: MC31_PRESENCE = !1; flag build: !0");
  const dl = built.split("\n").filter((l, i) => l !== builtOn.split("\n")[i]);
  ok(built.split("\n").length === builtOn.split("\n").length && dl.length === 1 && /MC31_PRESENCE = !1/.test(dl[0]), "the two builds differ ONLY in the flag line (re-enable = change one line)", `${dl.length} line(s) differ`);
  const v30Lines = fs.readFileSync(B.SRC, "utf8").split(/\r?\n/), tLines = built.split(/\r?\n/);
  const v30js = B.readBlob(v30Lines, "Fn"), t4js = B.readBlob(tLines, "Fn");
  for (const blob of ["Jn", "zn", "Hn"]) ok(B.readBlob(v30Lines, blob) === B.readBlob(tLines, blob), `frontend blob ${blob} byte-identical to MCFITUR-30`);
  ok(t4js === B.patchClientT5(B.patchClientT4(B.patchClientT3(v30js))), "app.js (Fn) = MCFITUR-30 + T3 patches + the single T4 patch + the T5 lifecycle patches, nothing else");
  ok(B.readBlob(builtOn.split(/\r?\n/), "Fn") === t4js, "app.js identical in both flag positions (the switch is server-side only)");
  let parses = true; try { new vm.Script(t4js); } catch { parses = false; }
  ok(parses, "25. extracted frontend JavaScript (T4 app.js) parses");
  ok(t4js.includes("function mc31Out(){if(mc31Ended)return!1;"), "F4 session cleanup present only in its approved T5 form (mc31Out, replaces the old draft-marker check)");
  for (const m of ["mc31OnlineRead", "mc31AssetV", "mc31GTok", "mc31Watch", "caches.default.put(new Request(\"https://mc-cache.local/mc19-online"]) ok(!built.includes(m), `unapproved/deferred patch absent: ${m}`);
  ok(built.includes("            n &&\n            n.v === i &&\n") && built.includes("          if (n && _a() - n.at < Ri) return (Ht.hit++, n.v);\n"), "Ui() KV cache / write-skip for NON-strict keys unchanged (T2b only adds the strict-key bypass, checked in test-t2b)");
  ok(built.includes("mc31Partial") && built.includes("mc31SeenFail") && built.includes("mc31ShareFail") && t4js.includes("mc31Fail("), "T1/T2/F15/T3 code present in the T4 build");
  const cnt = (s, re) => (s.match(re) || []).length;
  const timers = { setInterval: [cnt(v30js, /setInterval\(/g), cnt(t4js, /setInterval\(/g)], setTimeout: [cnt(v30js, /setTimeout\(/g), cnt(t4js, /setTimeout\(/g)], fetch: [cnt(v30js, /\bfetch\(/g), cnt(t4js, /\bfetch\(/g)], T: [cnt(v30js, /[^\w$.]T\(/g), cnt(t4js, /[^\w$.]T\(/g)] };
  report.metrics.callCounts = timers;
  ok(timers.setInterval[0] === timers.setInterval[1] && timers.setTimeout[0] === timers.setTimeout[1] && timers.fetch[0] === timers.fetch[1] && timers.T[0] === timers.T[1], "22./23. no new timers, polling or request call sites in app.js", JSON.stringify(timers));
  for (const s of ["mc19S.timer=setInterval(mc19Ping,6e4)", 'setInterval(()=>document.visibilityState==="visible"&&we(),12e4)', "Date.now()-mc19S.last>2e4&&mc19Ping()"]) ok(v30js.includes(s) && t4js.includes(s), `23. polling unchanged: ${s.slice(0, 48)}…`);

  v30 = await load(B.SRC, "v30");
  t4 = await load(o1, "t4");
  t4on = await load(o3, "t4on");

  // =====================================================================
  section("Ping handler: disabled presence (single user) and response compatibility");
  {
    resetAll(v30, t4); NOW = T0;
    const kA = mockKV(seed()), kB = mockKV(seed());
    const a = await ping(v30, kA, VOLS[1]), b = await ping(t4, kB, VOLS[1]);
    ok(a.status === 200 && b.status === 200, "ping 200 on both builds");
    ok(JSON.stringify(Object.keys(b.json)) === JSON.stringify([...Object.keys(a.json), "presenceOff"]) && b.json.presenceOff === true, "16. ping response: every MCFITUR-30 field kept (same order) + additive presenceOff:true", Object.keys(b.json).join(","));
    ok(Array.isArray(b.json.online) && b.json.online.length === 0, "online stays an array (old consumers keep working) but carries no presence data");
    ok(a.json.online.some((o) => o.email === "lama@example.test") && !JSON.stringify(b.json).includes("lama@example.test"), "10. an existing, recent presence record is NOT exposed while disabled (MCFITUR-30 shows it)");
    ok(JSON.stringify(strip(a.json)) === JSON.stringify(strip(b.json)), "badges, survey, zoom, isK, isOp identical to MCFITUR-30");
    ok(b.json.badges.unread === 2 && b.json.badges.menu["#/kerja"] === 1 && b.json.badges.proj.pj1.tabs.forum === 1, "11. notification badges computed as before", JSON.stringify(b.json.badges));
    ok(b.json.survey && b.json.survey.period && Array.isArray(b.json.survey.questions), "12. weekly survey still delivered by the ping", b.json.survey && b.json.survey.period);
    ok(b.json.zoom.plan === "basic" && b.json.zoom.now.length === 1 && b.json.zoom.now[0].id === "ev1", "13. Zoom 40-minute reminder data still delivered by the ping");
    const p = presenceOps(kB);
    ok(p.get === 0 && p.put === 0 && p.del === 0 && p.list === 0, "1./6./7./8. single user: 0 reads, 0 writes, 0 deletes, 0 lists of mc19_online", JSON.stringify(p));
    ok(kB.raw(PK) === JSON.stringify(oldPresence(T0 - 6e4)), "9. existing mc19_online value byte-identical (not deleted, reset or migrated)");
    const ops30 = totals(kA), ops4 = totals(kB);
    ok(ops4.nonPresence.gets === ops30.nonPresence.gets && ops4.nonPresence.puts === ops30.nonPresence.puts && ops4.nonPresence.deletes === ops30.nonPresence.deletes, "non-presence KV operations identical to MCFITUR-30", `v30 ${ops30.gets}g/${ops30.puts}p · T4 ${ops4.gets}g/${ops4.puts}p`);
    // isK / isOp
    resetAll(v30, t4);
    const k1 = await ping(v30, mockKV(seed()), KOOR), k2 = await ping(t4, mockKV(seed()), KOOR);
    const o1_ = await ping(v30, mockKV(seed()), VOLS[3]), o2_ = await ping(t4, mockKV(seed()), VOLS[3]);
    const n1 = await ping(v30, mockKV(seed()), VOLS[5]), n2 = await ping(t4, mockKV(seed()), VOLS[5]);
    ok(k2.json.isK === true && o2_.json.isOp === true && n2.json.isK === false && n2.json.isOp === false && k1.json.isK === k2.json.isK && o1_.json.isOp === o2_.json.isOp && n1.json.isOp === n2.json.isOp, "14. isK / isOp identical (coordinator, operator, volunteer)");
    ok(JSON.stringify(strip(k1.json)) === JSON.stringify(strip(k2.json)) && k2.json.presenceOff === true && k2.json.online.length === 0, "coordinator view: same fields, no presence list (route details not exposed either)");
    // authentication / authorization
    resetAll(v30, t4);
    const kv = mockKV(seed());
    const u1 = await call(v30, mockKV(seed()), "GET", "/api/mc19/ping?r=%23%2F"), u2 = await call(t4, kv, "GET", "/api/mc19/ping?r=%23%2F");
    const x1 = await ping(v30, mockKV(seed()), OUTSIDER), x2 = await ping(t4, kv, OUTSIDER);
    const e1 = await call(v30, mockKV(seed()), "GET", "/api/mc19/ping?r=%23%2F", null, `${v30.__cookie}=${await v30.__sign(SECRET, { ...VOLS[1], exp: NOW - 6e4 })}`);
    const e2 = await call(t4, kv, "GET", "/api/mc19/ping?r=%23%2F", null, `${t4.__cookie}=${await t4.__sign(SECRET, { ...VOLS[1], exp: NOW - 6e4 })}`);
    const f1 = await call(v30, mockKV(seed()), "GET", "/api/mc19/ping?r=%23%2F", null, `${v30.__cookie}=rusak.palsu`), f2 = await call(t4, kv, "GET", "/api/mc19/ping?r=%23%2F", null, `${t4.__cookie}=rusak.palsu`);
    ok(u1.status === u2.status && u1.text === u2.text && u2.status === 401, "15. no session → identical 401", `status=${u2.status}`);
    ok(x1.status === x2.status && x1.text === x2.text && x2.status >= 400, "15. user not in the access list → identical refusal", `status=${x2.status}`);
    ok(e1.status === e2.status && e1.text === e2.text && f1.status === f2.status && f1.text === f2.text, "15. expired / forged session → identical response", `expired=${e2.status} forged=${f2.status}`);
    ok(presenceOps(kv).get + presenceOps(kv).put + presenceOps(kv).del === 0, "15. refused requests touch no presence storage");
  }

  // =====================================================================
  section("Usage simulation (same assumptions as the T0 baseline: ping every 60 s)");
  const SCEN = [
    ["2. 28 users × 60 min, route fixed", VOLS.slice(0, 28), 60, false],
    ["3./4. 40 users × 60 min, route fixed (T0 baseline workload)", VOLS, 60, false],
    ["5. 40 users × 60 min, page changes every minute", VOLS, 60, true],
  ];
  report.metrics.workload = {};
  for (const [label, users, minutes, nav] of SCEN) {
    resetAll(v30, t4); NOW = T0;
    const a = await workload(v30, users, minutes, { nav, compare: true });
    resetAll(v30, t4); NOW = T0;
    const b = await workload(t4, users, minutes, { nav, compare: true });
    report.metrics.workload[label] = { requests: [a.requests, b.requests], v30: a.ops, t4: b.ops, notion: [a.notion, b.notion], blockedExternal: [a.blocked, b.blocked] };
    const pa = a.ops.presence, pb = b.ops.presence;
    ok(b.bad === 0 && a.bad === 0, `${label}: all ${b.requests} pings answered 200`);
    ok(pb.get === 0 && pb.put === 0 && pb.del === 0 && pb.list === 0, `${label}: mc19_online 0 reads / 0 writes / 0 deletes (MCFITUR-30: ${pa.get} reads / ${pa.put} writes)`);
    ok(b.ops.nonPresence.gets === a.ops.nonPresence.gets && b.ops.nonPresence.puts === a.ops.nonPresence.puts && b.ops.nonPresence.deletes === a.ops.nonPresence.deletes, `${label}: non-presence KV operations unchanged`, `v30 ${a.ops.nonPresence.gets}g/${a.ops.nonPresence.puts}p · T4 ${b.ops.nonPresence.gets}g/${b.ops.nonPresence.puts}p`);
    ok(a.requests === b.requests && a.notion === b.notion && a.blocked === b.blocked, `${label}: Worker requests ${b.requests} = ${a.requests} (no reduction claimed), Notion ${b.notion} = ${a.notion}, other external 0`, `blocked=${b.blocked}`);
    const same = a.responses.every((r, i) => JSON.stringify(strip(r)) === JSON.stringify(strip(b.responses[i])));
    ok(same && b.responses.every((r) => r.presenceOff === true && r.online.length === 0), `${label}: every ping identical to MCFITUR-30 apart from presence (badges / survey / zoom / isK / isOp)`);
    ok(b.kv.raw(PK) === JSON.stringify(oldPresence(T0 - 6e4)), `${label}: existing mc19_online value untouched`);
    console.log(`      KV total v30 ${a.ops.gets} reads / ${a.ops.puts} writes / ${a.ops.deletes} deletes  →  T4 ${b.ops.gets} / ${b.ops.puts} / ${b.ops.deletes}`);
  }

  // =====================================================================
  section("Scheduled jobs and other call sites");
  {
    const cron = async (mod, kv, c) => {
      const pending = [];
      const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} };
      await quiet(async () => { await mod.default.scheduled({ cron: c, scheduledTime: NOW }, ENV(kv), ctx); await Promise.race([Promise.all(pending), new Promise((r) => setTimeout(r, 20000))]); });
    };
    for (const c of ["0 * * * *", "0 0 * * *"]) {
      resetAll(v30, t4); NOW = T0;
      const kA = mockKV(seed()), kB = mockKV(seed());
      await cron(v30, kA, c); await cron(t4, kB, c);
      const pa = presenceOps(kA), pb = presenceOps(kB);
      ok(pa.get + pa.put + pa.del + pa.list === 0 && pb.get + pb.put + pb.del + pb.list === 0 && kB.raw(PK) === JSON.stringify(oldPresence(T0 - 6e4)), `21. cron "${c}": no presence access (MCFITUR-30 and T4), key untouched`, `kv ops v30 ${kA.gets}g/${kA.puts}p · T4 ${kB.gets}g/${kB.puts}p`);
    }
    ok(!/mc19Online\(/.test(built.replace(/async function mc19Online\(/, "").replace(/mc19Online\(e, real, route, !u\.viewAs\)/, "")), "21. mc19Online has exactly one caller (the ping handler); the guard sits inside mc19Online itself");
    const code = built.split("\n").filter((l) => !/^\s*(\/\*|Re-enable:)/.test(l)).join("\n"); // without the T4 comment lines
    ok((code.match(/"mc19_online"/g) || []).length === 2 && code.includes('M(e, "mc19_online", {})') && code.includes('U(e, "mc19_online", on, 2 * 86400)') && !/MC_KV\.(?:get|put|delete|list)\(\s*"mc19_online"/.test(code), "21. 'mc19_online' is only referenced inside mc19Online (1 read, 1 write), never directly");
  }

  // =====================================================================
  section("Re-enable through the flag (MC31_PRESENCE = !0)");
  {
    // 19. flag on = MCFITUR-30 behaviour, request for request (same responses, same KV operations of every kind).
    // Both sides use FRESH module instances (= fresh isolates): module-level state such as the 30 s mcKApply schedule
    // must not carry over from earlier sections, where the mock clock already ran ahead.
    const v30fresh = await load(B.SRC, "v30fresh");
    resetAll(v30fresh, t4on); NOW = T0;
    const a = await workload(v30fresh, VOLS.slice(0, 28), 30, { nav: true, compare: true });
    resetAll(v30fresh, t4on); NOW = T0;
    const b = await workload(t4on, VOLS.slice(0, 28), 30, { nav: true, compare: true });
    const same = a.responses.every((r, i) => JSON.stringify(r) === JSON.stringify(b.responses[i]));
    ok(same && b.responses.every((r) => !("presenceOff" in r)), "19. flag on: every ping response identical to MCFITUR-30 (presence list included, no presenceOff field)");
    ok(JSON.stringify(a.ops) === JSON.stringify(b.ops) && a.kv.raw(PK) === b.kv.raw(PK), "19. flag on: identical KV operation counts and identical stored presence value", `mc19_online ${b.ops.presence.get} reads / ${b.ops.presence.put} writes · v30 ${JSON.stringify(a.ops)} · on ${JSON.stringify(b.ops)}`);
    // 20. switching on after a period with presence off: no migration, existing semantics
    resetAll(t4, t4on); NOW = T0;
    const kv = mockKV(seed(T0 - 6e4));
    await workload(t4, VOLS.slice(0, 5), 10, { kv });                 // 10 min with presence off: key untouched
    const before = kv.raw(PK);
    const r1 = await ping(t4on, kv, VOLS[0]);                         // flag switched on (new deployment)
    const parsed = JSON.parse(kv.raw(PK));
    ok(before === JSON.stringify(oldPresence(T0 - 6e4)) && r1.status === 200 && !r1.json.presenceOff && r1.json.online.some((o) => o.email === VOLS[0].email), "20. re-enabled on the existing key without migration: presence works at the first ping");
    ok(!r1.json.online.some((o) => o.email === "lama@example.test") && parsed["lama@example.test"], "20. the old record (11 min old) is hidden by the existing 5-minute window, kept until the existing 1-hour cleanup");
    NOW += 55 * 6e4;
    const r2 = await ping(t4on, kv, VOLS[0]);
    ok(r2.status === 200 && !JSON.parse(kv.raw(PK))["lama@example.test"], "20. the existing 1-hour cleanup removes the stale record on a later write (unchanged semantics)");
  }

  // =====================================================================
  section("Frontend: presence card (real mc19OnDraw / mc19Ping from app.js)");
  {
    const SRC = { v30: v30js, t4: t4js };
    const common = (js) => {
      const qe = js.match(/class qe extends Error\{\}/)[0];
      const da = js.match(/const Da=new Map,As=\/\^\([^)]*\)\/;/)[0];
      const parts = [qe, da, S.extractFn(js, "T"), S.extractFn(js, "ft"), S.extractFn(js, "y"), S.extractFn(js, "K")];
      if (js.includes("const mc31Unk=")) { const a0 = js.indexOf("const mc31Unk="), j = S.extractFn(js, "mc31Join"); parts.push(js.slice(a0, js.indexOf(j) + j.length)); }
      // T5 session-lifecycle helpers (mc31Gen / mc31Halt …) used by ft() and mc19Ping() of the active build
      if (js.includes("let mc31Gen=")) parts.push(js.slice(js.indexOf("let mc31Gen="), js.indexOf("\n/* MCFITUR-31 T3 (F2c)")));
      return parts;
    };
    const card = (ver, pingResp) => {
      const sb = S.makeEnv({ mc19S: { ping: pingResp } });
      const el = sb.el("#mc19on");
      const f = S.bind(sb, [S.extractFn(SRC[ver], "mc19OnDraw")], ["mc19OnDraw"]);
      f.mc19OnDraw();
      return el.innerHTML;
    };
    resetAll(v30, t4); NOW = T0;
    const off = (await ping(t4, mockKV(seed()), VOLS[1])).json, on = (await ping(v30, mockKV(seed()), VOLS[1])).json;
    const hOff = card("t4", off);
    ok(hOff.includes(B.PRESENCE_OFF_MSG) && hOff.includes("Sedang online") && hOff.includes('class="card-h"'), "17. presence-disabled card: same card, title kept, text 'Fitur status online dinonaktifkan sementara.'");
    ok(!/b-green|mc19-dot|mc19-on|Belum ada yang online|>0</.test(hOff), "18. no '0 online' count, no green status dot, no empty list, no 'Belum ada yang online'");
    ok(card("t4", on) === card("v30", on), "with presence on (no presenceOff) the card renders exactly as in MCFITUR-30");
    const stale = card("v30", off);
    report.metrics.transitionalOldAppJs = /Belum ada yang online/.test(stale);
    ok(/Belum ada yang online/.test(stale), "characterization: an OLD cached app.js (≤5 min after deployment) would show 'Belum ada yang online' — documented, manual check");
    // E2E: real mc19Ping → T(…) → real T4 worker handler → card, badges, Zoom banner, survey
    const e2e = async (ver, mod) => {
      resetAll(mod); NOW = T0;
      const kv = mockKV(seed());
      const calls = { bd: 0, nav: 0, zoom: null, survey: null, requests: 0 };
      const cookie = `${mod.__cookie}=${await mod.__sign(SECRET, { ...VOLS[1], exp: NOW + 12 * 3600e3 })}`;
      const sb = S.makeEnv({
        mc19S: {}, mc19BdApply() { calls.bd++; }, mc19ObsNav() { calls.nav++; }, mc19ZBanner(z) { calls.zoom = z; }, mc19SvShow(s) { calls.survey = s; },
        fetch: async (u, init = {}) => { calls.requests++; const pending = []; const r = await quiet(() => mod.default.fetch(new Request("https://dash.example.test" + u, { method: init.method || "GET", headers: { ...(init.headers || {}), Cookie: cookie, "CF-Connecting-IP": "203.0.113.7" } }), ENV(kv), { waitUntil: (x) => pending.push(x), passThroughOnException() {} })); await Promise.all(pending); return r; },
      });
      const el = sb.el("#mc19on");
      const f = S.bind(sb, [...common(SRC[ver]), S.extractFn(SRC[ver], "mc19OnDraw"), S.extractFn(SRC[ver], "mc19Ping")], ["mc19Ping"]);
      await f.mc19Ping();
      return { html: el.innerHTML, calls, kv, ping: sb.env.mc19S.ping };
    };
    const E30 = await e2e("v30", v30), E4 = await e2e("t4", t4);
    ok(E4.html.includes(B.PRESENCE_OFF_MSG) && E4.calls.requests === 1 && E30.calls.requests === 1, "E2E mc19Ping → T4 worker: card shows the notice; still exactly 1 request per ping (no extra request to learn the flag)");
    ok(E4.calls.bd === 1 && E4.calls.nav === 1 && JSON.stringify(E4.calls.zoom) === JSON.stringify(E30.calls.zoom) && E4.calls.zoom.length === 1 && JSON.stringify(E4.calls.survey) === JSON.stringify(E30.calls.survey) && E4.calls.survey && JSON.stringify(E4.ping.badges) === JSON.stringify(E30.ping.badges), "E2E: badges applied, Zoom banner and weekly survey receive the same data as MCFITUR-30");
    ok(presenceOps(E4.kv).get + presenceOps(E4.kv).put === 0 && presenceOps(E30.kv).get > 0, "E2E: no presence KV access with T4 (MCFITUR-30 reads it)");
  }
} catch (e) {
  ok(false, "test run completed without crashing", (e && e.stack) || String(e));
} finally {
  Date.now = realNow;
  const v30Hash1 = sha(fs.readFileSync(B.SRC));
  ok(v30Hash0 === v30Hash1, "worker-v2-MCFITUR-30.js unchanged by the test run (sha256 before = after)", v30Hash1.slice(0, 16));
  for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info); // T7B isolation guard (replaces the obsolete "no RC in repo" check)
  report.metrics.v30sha256 = v30Hash1;
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-build"), { recursive: true, force: true });
}

report.skipped = [
  ["real browser rendering of the disabled card (desktop / mobile)", "no browser in the offline harness — manual checklist in docs/PROGRESS.md"],
  ["KV eventual consistency between locations", "not modelled by the mock; irrelevant while presence performs no KV operation"],
];
console.log("\nSKIPPED / MANUAL:");
for (const [t, why] of report.skipped) console.log(`SKIP  ${t} — ${why}`);
report.summary = { passed: pass, failed: fail, skipped: report.skipped.length };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "t4-results.json"), JSON.stringify(report, null, 1));
console.log(`\n${pass} passed, ${fail} failed, ${report.skipped.length} skipped → alat-uji/mcfitur31/work/t4-results.json`);
process.exit(fail ? 1 : 0);
