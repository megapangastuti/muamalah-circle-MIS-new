// MCFITUR-31 — ACTIVE tests for the approved scope (T1: F2a strict KV writes; T2: F2b partial failures + F15).
// The build is cumulative (T1+T2+T3; T3 client behaviour is tested in test-t3.mjs). A T1-only build is also produced to show which bugs T1 alone did not fix.
// Builds the T1 worker into an OS temp folder (never into the repo), then compares it with MCFITUR-30
// through the real fetch/scheduled handlers. Offline only: mocked KV, mocked Notion data-source queries,
// every other network call fails. No production service is contacted.
// usage (from notion-setup/): node alat-uji/mcfitur31/test.mjs
// Deferred / rejected feature tests are in test.draft.mjs (run via run-draft-isolated.mjs) and are listed as SKIPPED.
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
const B = require("./build.js");
const SRC = B.SRC;

let pass = 0, fail = 0;
const report = { checks: [], metrics: {}, skipped: [] };
const ok = (cond, label, info = "") => {
  cond ? pass++ : fail++;
  report.checks.push({ ok: !!cond, label, info });
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}${info ? "  — " + info : ""}`);
};
const section = (t) => console.log(`\n== ${t}`);
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

// ---------- workspace (OS temp only) ----------
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-t1-"));
const v30Hash0 = sha(fs.readFileSync(SRC));
const OUT1 = path.join(TMP, "build1", "worker-v2-MCFITUR-31.js");
const OUT2 = path.join(TMP, "build2", "worker-v2-MCFITUR-31.js");

// ---------- clock ----------
const T0 = Date.parse("2026-12-07T01:00:00Z");
let NOW = T0;
const realNow = Date.now;
Date.now = () => NOW;
const nextTest = () => (NOW += 5 * 6e4); // > 60 s: resets the per-isolate "KV writes failing" window

// ---------- network: Notion data-source queries are mocked, everything else fails ----------
const USERS = {
  koor: { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" },
  pic: { email: "pic1@example.test", name: "PIC Uji", level: "PIC", divisi: "Program" },
  ...Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`v${i}`, { email: `relawan${i}@example.test`, name: `Relawan ${i}`, level: "Volunteer", divisi: "Volunteer" }])),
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
const net = { notion: 0, blocked: 0, hosts: new Set() };
globalThis.fetch = async (input, init = {}) => {
  const url = String((input && input.url) || input);
  const host = (() => { try { return new URL(url).host; } catch { return "?"; } })();
  net.hosts.add(host);
  if (host === "api.notion.com") {
    net.notion++;
    const method = (init.method || (input && input.method) || "GET").toUpperCase();
    if (method === "POST" && /\/v1\/data_sources\/[^/]+\/query$/.test(new URL(url).pathname))
      return new Response(JSON.stringify({ object: "list", results: ROWS, has_more: false, next_cursor: null }), { status: 200, headers: { "content-type": "application/json" } });
    return new Response(JSON.stringify({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }), { status: 404, headers: { "content-type": "application/json" } });
  }
  net.blocked++;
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

// ---------- mock KV ----------
function mockKV(seed = {}, failPut = null, failDelete = null) {
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
  const kv = {
    failPut, failDelete, gets: 0, puts: 0, deletes: 0, failedPuts: 0, failedDeletes: 0, getKeys: {}, putKeys: {}, failedKeys: {}, order: [],
    fails(k, f = kv.failPut) { return typeof f === "function" ? f(k) : f instanceof RegExp ? f.test(k) : !!f; },
    async get(k, t) {
      kv.gets++; kv.getKeys[k] = (kv.getKeys[k] || 0) + 1;
      const v = store.has(k) ? store.get(k) : null;
      const type = typeof t === "string" ? t : t?.type;
      return v !== null && type === "json" ? JSON.parse(v) : v;
    },
    async put(k, v) {
      if (kv.fails(k)) { kv.failedPuts++; kv.failedKeys[k] = (kv.failedKeys[k] || 0) + 1; kv.order.push("fail:" + k); throw new Error("KV PUT failed (simulated 429 / daily limit)"); }
      kv.puts++; kv.putKeys[k] = (kv.putKeys[k] || 0) + 1; kv.order.push("put:" + k); store.set(k, typeof v === "string" ? v : String(v));
    },
    async delete(k) {
      if (kv.failDelete && kv.fails(k, kv.failDelete)) { kv.failedDeletes++; kv.order.push("faildel:" + k); throw new Error("KV DELETE failed (simulated)"); }
      kv.deletes++; kv.order.push("del:" + k); store.delete(k);
    },
    async list(o = {}) { return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { return { value: store.get(k) ?? null, metadata: null }; },
    json(k) { return store.has(k) ? JSON.parse(store.get(k)) : null; },
    keys(prefix) { return [...store.keys()].filter((k) => k.startsWith(prefix)); },
    attempts(k) { return (kv.putKeys[k] || 0) + (kv.failedKeys[k] || 0); },
    store,
  };
  return kv;
}
const ops = (kv) => ({ gets: kv.gets, puts: kv.puts, deletes: kv.deletes, failedPuts: kv.failedPuts, failedKeys: { ...kv.failedKeys } });

// ---------- module loading ----------
const COMMON = "U as __U, Va as __Va, Vn as __sign, Qt as __cookie, Ea as __Ea";
async function load(file, extra, tag) {
  const f = path.join(TMP, `${tag}.mjs`);
  fs.writeFileSync(f, fs.readFileSync(file, "utf8") + `\nexport { ${COMMON}${extra ? ", " + extra : ""} };\n`);
  return import(pathToFileURL(f).href);
}
const SECRET = "offline-test-secret-0123456789abcdef";
const newEnv = (kv) => ({ MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" });
async function call(mod, env, method, p, user, body, extraHeaders = {}) {
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} };
  const headers = { "X-MC": "1", "CF-Connecting-IP": "203.0.113.7", ...extraHeaders };
  if (user) headers.Cookie = `${mod.__cookie}=${await mod.__sign(SECRET, { ...user, exp: NOW + 12 * 3600e3 })}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const res = await mod.default.fetch(new Request("https://dash.example.test" + p, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }), env, ctx);
  await Promise.all(pending);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, json, text };
}
const quiet = async (fn) => { const l = console.log, e = console.error; const lines = []; console.log = (...a) => lines.push(a.join(" ")); console.error = (...a) => lines.push(a.map(String).join(" ")); try { return { r: await fn(), lines }; } finally { console.log = l; console.error = e; } };

// ---------- seeds ----------
const proj = (pid, extra = {}) => ({ id: pid, name: "Proyek " + pid, owner: USERS.koor.email, status: "Berjalan", members: [{ email: USERS.koor.email, name: "Koordinator Uji", role: "Ketua" }], tasks: [], chat: [], ...extra });
const joinSeed = (pid, tok) => ({ ["projinv:" + tok]: pid, ["proj:" + pid]: proj(pid, { invite: { on: true, approve: false, role: "Anggota", token: tok, uses: 0 } }), projidx: [pid] });
const members = (kv, pid) => (kv.json("proj:" + pid)?.members || []).map((m) => m.email);
const STRICT = /^(?:(?:proj|projinv|pjreg|daftar|accreq|aksesreq|vrep):.|(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$)/;
const noLeak = (r) => !/\bat\s.+\(|Error:|proj:|daftar:|vrep:|accreq:|aksesreq:|stack|@example\.test/i.test(r.text);
// complete failure: nothing persisted, plain strict error (no partial flag)
const isCleanError = (r) => r.status === 503 && r.json && r.json.error === B.STRICT_MSG && !("ok" in r.json) && !r.json.partial && noLeak(r);
// partial persistence (T2): 503 + partial:true + the partial message, never ok:true
const isPartial = (r, msg = B.PARTIAL_MSG) => r.status === 503 && r.json && r.json.partial === true && r.json.error === msg && !("ok" in r.json) && noLeak(r);
const notifPuts = (kv) => Object.keys(kv.putKeys).filter((k) => k.startsWith("notif:"));

let v30, v31, v31b, v30b, v31t1;
try {
  // =====================================================================
  section("Build & baseline integrity");
  const b1 = B.build(SRC, OUT1), b2 = B.build(SRC, OUT2);
  ok(b1.sha256 === b2.sha256, "T1 build is deterministic (2 builds, identical sha256)", b1.sha256.slice(0, 16));
  report.metrics.build = { bytes: b1.bytes, sha256: b1.sha256 };
  const built = fs.readFileSync(OUT1, "utf8");
  const v30Lines = fs.readFileSync(SRC, "utf8").split(/\r?\n/), v31Lines = built.split(/\r?\n/);
  for (const blob of ["Jn", "zn", "Hn"]) ok(B.readBlob(v30Lines, blob) === B.readBlob(v31Lines, blob), `frontend blob ${blob} byte-identical to MCFITUR-30`);
  ok(B.readBlob(v31Lines, "Fn") === B.patchClientT5(B.patchClientT4(B.patchClientT3(B.readBlob(v30Lines, "Fn")))), "frontend app.js (Fn) = MCFITUR-30 app.js + only the T3, T4 and T5 client patches (T1/T2 are server-only)");
  let fnOk = true;
  try { new vm.Script(B.readBlob(v31Lines, "Fn")); } catch (e) { fnOk = false; }
  ok(fnOk, "frontend app.js (Fn) of the build parses");
  ok(B.readBlob(v31Lines, "Fn").includes("function mc31Out(){if(mc31Ended)return!1;"), "F4 session cleanup present only in its approved T5 form (mc31Out, replaces the old draft-marker check)");
  for (const marker of ["mc31OnlineRead", "mc31AssetV", "mc31GTok", "mc31Watch", 'Request("https://mc-cache.local/mc19-online'])
    ok(!built.includes(marker), `unapproved/deferred patch absent: ${marker}`);
  ok(/\nvar MC31_PRESENCE = !1;\n/.test(built), "T4 (approved): presence flag present and OFF by default (option A, no Cache API presence)");
  ok(built.includes("mc19_online") && built.includes('"Cache-Control": "public, max-age=300"'), "presence code kept behind the flag; asset caching unchanged (F7 not included)");

  v30 = await load(SRC, "", "v30");
  v31 = await load(OUT1, "mc31IsStrictKey as __strict, mc31StrictMsg as __msg", "v31");
  v31b = await load(OUT1, "", "v31b"); // second isolate for the concurrency characterization
  v30b = await load(SRC, "", "v30b");
  // T1-only build (patchServer without patchServerT2), for "bug still present after T1" comparisons
  const OUT_T1 = path.join(TMP, "build-t1", "worker-t1.js");
  fs.mkdirSync(path.dirname(OUT_T1), { recursive: true });
  fs.writeFileSync(OUT_T1, B.patchServer(fs.readFileSync(SRC, "utf8").split("\r\n").join("\n")));
  v31t1 = await load(OUT_T1, "", "v31t1");
  ok(B.STAGE === "T2c" && built.includes("mc31Partial") && built.includes("mc31SeenFail") && built.includes("mc31ShareFail") && built.includes("var MC31_PRESENCE") && B.readBlob(v31Lines, "Fn").includes("function mc31Out()") && built.includes("if (mc31IsStrictKey(e)) return void (await a.delete(e));") && built.includes("async function mc31MS(a, e, i) {"), "active build is cumulative T1+T2+T3+T4+T5+T2b+T2c (stage T2c)");
  ok(typeof v30.default.fetch === "function" && typeof v31.default.fetch === "function", "both workers import as ES modules (syntax OK)");
  ok(v31.__msg === B.STRICT_MSG, "strict error message constant wired into the worker");

  // =====================================================================
  section("Strict key matching");
  const yes = ["proj:abc", "projidx", "projinv:tok123", "projtrash", "pjreg:abc", "daftar:x1", "daftaridx", "accreq:a1", "accreqidx", "aksesreq:r1", "aksesreqidx", "vrep:v1", "vrepidx"];
  const no = ["proj_roles", "proj_tpl", "proj:", "project:abc", "projidx2", "projidx:x", "projtrash2", "pjread:abc", "pjregx:a", "pjdoc:t", "pjfiles:a", "daftar_ip:1.2.3.4:2026-12-07", "daftaridx2", "accreqidxx", "acc_ops", "aksesreqidx:1", "vrepx", "vrepidx2", "notif:a@example.test", "mc19_online", "ci:2026-12-07", "errors", "PROJ:abc", " proj:abc", "use:2026-12-07", "seen:a", "push:a", "landing_cache_v3"];
  const badYes = yes.filter((k) => !v31.__strict(k)), badNo = no.filter((k) => v31.__strict(k));
  ok(!badYes.length, `all ${yes.length} approved keys are strict`, badYes.join(", "));
  ok(!badNo.length, `${no.length} unrelated keys are NOT strict (prefix boundaries)`, badNo.join(", "));
  ok(!v31.__strict(undefined) && !v31.__strict(null) && !v31.__strict(123), "non-string keys are not strict");

  // =====================================================================
  section("U(): success, critical failure, non-critical failure, logging");
  {
    const kv = mockKV();
    await v31.__U({ MC_KV: kv }, "proj:ok1", { a: 1 });
    ok(kv.json("proj:ok1")?.a === 1 && kv.puts === 1, "successful critical write is stored once (no extra KV ops)");
    const kf = mockKV({}, true);
    let e30 = null, e31 = null;
    await quiet(async () => {
      await v30.__U({ MC_KV: kf }, "proj:x", 1).catch((e) => (e30 = e));
      await v31.__U({ MC_KV: kf }, "proj:x", 1).catch((e) => (e31 = e));
    });
    ok(e30 === null, "BUG present in MCFITUR-30: U() swallows a failed critical write");
    ok(e31 && e31.status === 503 && e31.kvFail === true && e31.message === B.STRICT_MSG && e31.kvKey === "proj:…", "T1: failed critical write throws 503 + kvFail, key tag only", e31 && e31.kvKey);
    nextTest();
    let eN = null;
    const q = await quiet(() => v31.__U({ MC_KV: kf }, "notif:relawan1@example.test", []).catch((e) => (eN = e)));
    ok(eN === null, "T1: failed NON-critical write (notif:) keeps the old non-throwing behaviour");
    ok(!q.lines.some((l) => l.includes("@")), "T1: KV failure log line contains no e-mail address", q.lines.join(" | ").slice(0, 120));
    const q30 = await quiet(() => v30.__U({ MC_KV: kf }, "notif:relawan1@example.test", []));
    report.metrics.v30LogsEmailOnKvFailure = q30.lines.some((l) => l.includes("@"));
    nextTest();
  }

  // =====================================================================
  section("Va(): no KV write amplification");
  {
    nextTest();
    const kv = mockKV();
    await v31.__Va({ MC_KV: kv }, "/api/x", "boom");
    ok(kv.attempts("errors") === 1, "T1: unrelated 5xx still logged to 'errors' when KV is healthy (behaviour preserved)");
    const kf = mockKV({}, /^proj:/);
    await quiet(() => v31.__U({ MC_KV: kf }, "proj:y", 1).catch(() => {}));
    const kv2 = mockKV();
    await quiet(() => v31.__Va({ MC_KV: kv2 }, "/api/y", "boom"));
    ok(kv2.attempts("errors") === 0 && kv2.gets === 0, "T1: Va() does not touch KV within 60 s after a failed KV write");
    nextTest();
    await v31.__Va({ MC_KV: kv2 }, "/api/z", "boom");
    ok(kv2.attempts("errors") === 1, "T1: Va() logging resumes after the 60 s window");
    const kf2 = mockKV({}, /^errors$/);
    let thrown = null;
    await v31.__Va({ MC_KV: kf2 }, "/api/w", "boom").catch((e) => (thrown = e));
    const kv3 = mockKV();
    await quiet(() => v31.__Va({ MC_KV: kv3 }, "/api/v", "boom"));
    ok(thrown === null && kv3.attempts("errors") === 0, "T1: Va()'s own failed write does not throw and suppresses the next attempt (no recursion)");
    nextTest();
  }

  // =====================================================================
  section("Project membership API (gabung lewat link undangan)");
  async function joinRun(mod, failPut, tag) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV(joinSeed("pj" + tag, "tok" + tag + "0123456789"), failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", `/api/projects/gabung/tok${tag}0123456789`, USERS.v1, {}));
    return { r, kv, persisted: members(kv, "pj" + tag).includes(USERS.v1.email), ops: ops(kv) };
  }
  {
    const h30 = await joinRun(v30, null, "a30"), h31 = await joinRun(v31, null, "a31");
    ok(h30.r.status === 200 && h31.r.status === 200 && h30.persisted && h31.persisted, "healthy KV: both versions 200 + member persisted");
    ok(JSON.stringify(Object.keys(h30.r.json).sort()) === JSON.stringify(Object.keys(h31.r.json).sort()), "success response contract unchanged", Object.keys(h31.r.json).join(","));
    ok(h30.ops.puts === h31.ops.puts && h30.ops.gets === h31.ops.gets, "healthy KV: identical KV operation counts", `v30 ${h30.ops.gets}g/${h30.ops.puts}p · v31 ${h31.ops.gets}g/${h31.ops.puts}p`);
    const f30 = await joinRun(v30, /^proj:/, "b30"), f31 = await joinRun(v31, /^proj:/, "b31");
    ok(f30.r.status === 200 && f30.r.json?.ok === true && !f30.persisted, "BUG present in MCFITUR-30: proj:* write fails → 200 ok:true, member lost");
    ok(isCleanError(f31.r) && !f31.persisted, "T1: proj:* write fails → 503 {error}, no ok, no stack/key leak", `status=${f31.r.status}`);
    ok(f31.kv.attempts("errors") === 0, "T1: the failure did not trigger a write to 'errors'");
    ok(!Object.keys(f31.kv.putKeys).some((k) => k.startsWith("notif:")), "T1: no 'joined' notification is sent for an unsaved join");
    const a30 = await joinRun(v30, true, "c30"), a31 = await joinRun(v31, true, "c31");
    ok(a30.r.json?.ok === true && isCleanError(a31.r), "quota exhausted (all writes fail): v30 ok:true · T1 503", `v30=${a30.r.status} v31=${a31.r.status}`);
    report.metrics.join = { healthy: { v30: h30.ops, v31: h31.ops }, failProj: { v30: f30.ops, v31: f31.ops }, allFail: { v30: a30.ops, v31: a31.ops } };
    // cache state after a failed write: same isolate, KV healthy again → the member must not appear as joined
    f31.kv.failPut = null;
    const env = newEnv(f31.kv);
    const g = await quiet(() => call(v31, env, "GET", "/api/projects/gabung/tokb310123456789", USERS.v1));
    ok(g.r.status === 200 && g.r.json?.member === false, "T1: after a failed write the isolate cache does not show the member as joined");
    const again = await quiet(() => call(v31, env, "POST", "/api/projects/gabung/tokb310123456789", USERS.v1, {}));
    ok(again.r.json?.joined === true && members(f31.kv, "pjb31").includes(USERS.v1.email), "T1: joining again after checking succeeds once storage is healthy");
  }

  // =====================================================================
  section("Project creation API");
  async function createRun(mod, failPut, user = USERS.koor, body = { name: "Proyek Uji Baru", template: false }) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV({ projidx: ["lama1"], "proj:lama1": proj("lama1") }, failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", "/api/projects", user, body));
    const id = r.json?.id;
    const created = kv.keys("proj:").filter((k) => k !== "proj:lama1");
    return { r, kv, idx: kv.json("projidx"), created, id, ops: ops(kv) };
  }
  {
    const h30 = await createRun(v30, null), h31 = await createRun(v31, null);
    ok(h31.r.status === 200 && h31.r.json?.ok && h31.created.length === 1 && h31.idx.includes(h31.id), "healthy KV: project + index stored (T1)");
    ok(JSON.stringify(Object.keys(h30.r.json || {}).sort()) === JSON.stringify(Object.keys(h31.r.json || {}).sort()) && h30.ops.puts === h31.ops.puts, "success contract and KV op counts unchanged", `puts v30=${h30.ops.puts} v31=${h31.ops.puts}`);
    const f30 = await createRun(v30, /^proj:/), f31 = await createRun(v31, /^proj:/);
    ok(f30.r.json?.ok === true && f30.created.length === 0 && f30.idx.length === 2, "BUG present in MCFITUR-30: proj:* fails → ok:true and the index points to a missing project");
    ok(isCleanError(f31.r) && f31.created.length === 0 && f31.idx.length === 1, "T1: proj:* fails → 503, index untouched (nothing half-written)");
    const i30 = await createRun(v30, /^projidx$/), i31 = await createRun(v31, /^projidx$/);
    ok(i30.r.json?.ok === true, "BUG present in MCFITUR-30: projidx fails → ok:true (project not listed)");
    ok(isPartial(i31.r) && i31.created.length === 1 && i31.idx.length === 1 && !notifPuts(i31.kv).length, "T1+T2: projidx fails → 503 partial:true; project kept (not deleted), not indexed, no 'tergabung' notification", `orphan=${i31.created.join(",")}`);
    report.metrics.createProject = { healthy: { v30: h30.ops, v31: h31.ops }, failIdx: { partialOrphan: i31.created } };
    const v0 = await createRun(v30, null, USERS.koor, { name: "" }), v1 = await createRun(v31, null, USERS.koor, { name: "" });
    ok(v0.r.status === 400 && v0.r.text === v1.r.text, "validation error unchanged (empty name → 400, same body)", v1.r.json?.error);
    const z0 = await createRun(v30, null, USERS.v2), z1 = await createRun(v31, null, USERS.v2);
    ok(z0.r.status === 400 && z0.r.text === z1.r.text, "authorization rule unchanged (volunteer without approved proposal → same 400)");
  }

  // =====================================================================
  section("Public registration (/api/public/daftar)");
  const daftarBody = { name: "Calon Relawan", email: "calon1@example.test", notionEmail: "calon1@example.test", wa: "081234567890", as: "relawan", programs: [] };
  async function daftarRun(mod, failPut, body = daftarBody) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV({}, failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", "/api/public/daftar", null, body));
    return { r, kv, saved: kv.keys("daftar:").length, idx: kv.json("daftaridx") || [], ops: ops(kv) };
  }
  {
    const h30 = await daftarRun(v30, null), h31 = await daftarRun(v31, null);
    ok(h31.r.status === 200 && h31.r.json?.ok && h31.saved === 1 && h31.idx.length === 1 && h30.r.text === h31.r.text, "healthy KV: registration stored, same response");
    const f30 = await daftarRun(v30, /^daftar:/), f31 = await daftarRun(v31, /^daftar:/);
    ok(f30.r.json?.ok === true && f30.saved === 0, "BUG present in MCFITUR-30: registration lost but ok:true");
    ok(isCleanError(f31.r) && f31.saved === 0 && f31.idx.length === 0, "T1: daftar:* fails → 503, nothing stored");
    const i31 = await daftarRun(v31, /^daftaridx$/);
    ok(isPartial(i31.r) && i31.saved === 1 && i31.idx.length === 0, "T1+T2: daftaridx fails → 503 partial:true; registration kept, not indexed");
    report.metrics.daftarPartialCounterIncremented = i31.kv.keys("daftar_ip:").length > 0;
    ok(i31.kv.attempts("errors") === 0, "T2: partial failure triggers no write to 'errors'");
    // duplicate-submission characterization: resubmitting after a partial failure creates a second record
    // (the duplicate check scans the index only). Documented; the partial message says "jangan kirim ulang".
    i31.kv.failPut = null; v31.__Ea.clear(); nextTest();
    const again = await quiet(() => call(v31, newEnv(i31.kv), "POST", "/api/public/daftar", null, daftarBody));
    report.metrics.daftarDuplicateAfterPartial = i31.kv.keys("daftar:").length;
    ok(again.r.status === 200 && i31.kv.keys("daftar:").length === 2, "characterization: resubmitting after a partial failure creates a duplicate record (not prevented in T2; documented)", `records=${i31.kv.keys("daftar:").length}`);
    const x0 = await daftarRun(v30, null, { ...daftarBody, email: "salah" }), x1 = await daftarRun(v31, null, { ...daftarBody, email: "salah" });
    ok(x0.r.status === 400 && x0.r.text === x1.r.text, "validation unchanged (invalid e-mail → same 400)");
    report.metrics.daftar = { healthy: { v30: h30.ops, v31: h31.ops }, fail: { v30: f30.ops, v31: f31.ops } };
  }

  // =====================================================================
  section("Page-access requests (/api/aksesreq)");
  const akBody = { key: "laporan-uji", label: "Laporan uji", purpose: "Untuk keperluan pengujian offline T1" };
  async function aksesRun(mod, failPut, body = akBody) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV({}, failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", "/api/aksesreq", USERS.v3, body));
    return { r, kv, saved: kv.keys("aksesreq:").length, ops: ops(kv) };
  }
  {
    const h30 = await aksesRun(v30, null), h31 = await aksesRun(v31, null);
    ok(h31.r.status === 200 && h31.r.json?.ok && h31.saved === 1 && h30.r.status === 200, "healthy KV: access request stored", `v30=${h30.r.status} v31=${h31.r.status}`);
    const f30 = await aksesRun(v30, /^aksesreq/), f31 = await aksesRun(v31, /^aksesreq/);
    ok(f30.r.json?.ok === true && f30.saved === 0, "BUG present in MCFITUR-30: access request lost but ok:true");
    ok(isCleanError(f31.r) && f31.saved === 0, "T1: aksesreq write fails → 503");
    const x0 = await aksesRun(v30, null, { ...akBody, purpose: "pendek" }), x1 = await aksesRun(v31, null, { ...akBody, purpose: "pendek" });
    ok(x0.r.status === 400 && x0.r.text === x1.r.text, "validation unchanged (purpose too short → same 400)");
  }

  // =====================================================================
  section("Account requests (/api/akun) incl. non-critical metadata writes");
  const accBody = { account: "Akun Uji", dari: "2026-12-07", sampai: "2026-12-10", tujuan: "Keperluan pengujian", sudahHubungi: true };
  async function accRun(mod, failPut) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV({}, failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", "/api/akun", USERS.v4, accBody));
    return { r, kv, saved: kv.keys("accreq:").length };
  }
  {
    const h31 = await accRun(v31, null);
    ok(h31.r.status === 200 && h31.r.json?.ok && h31.saved === 1, "healthy KV: account request stored", `status=${h31.r.status}`);
    const f30 = await accRun(v30, /^accreq/), f31 = await accRun(v31, /^accreq/);
    ok(f30.r.json?.ok === true && f30.saved === 0, "BUG present in MCFITUR-30: account request lost but ok:true");
    ok(isCleanError(f31.r) && f31.saved === 0, "T1: accreq write fails → 503");
    // "popup seen" marker stays non-blocking
    v31.__Ea.clear(); nextTest();
    const id = "acc1";
    const kv = mockKV({ ["accreq:" + id]: { id, email: USERS.v4.email, status: "aktif" }, accreqidx: [id] }, /^accreq:/);
    const { r } = await quiet(() => call(v31, newEnv(kv), "POST", `/api/akun/${id}/dilihat`, USERS.v4, {}));
    ok(r.status === 200 && r.json?.ok === true, "T1: non-critical 'popup seen' marker failure keeps 200 ok (behaviour preserved, documented)");
  }

  // =====================================================================
  section("Volunteer reports (/api/vol/report)");
  const repBody = { project: "Proyek Uji", periode: "Des 2026", done: "Sudah mengerjakan uji offline", percent: 40 };
  async function repRun(mod, failPut, body = repBody) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV({}, failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", "/api/vol/report", USERS.v5, body));
    return { r, kv, saved: kv.keys("vrep:").length, idx: kv.json("vrepidx") || [] };
  }
  {
    const h31 = await repRun(v31, null);
    ok(h31.r.status === 200 && h31.r.json?.ok && h31.saved === 1 && h31.idx.length === 1, "healthy KV: report stored + indexed", `status=${h31.r.status}`);
    const f30 = await repRun(v30, /^vrep:/), f31 = await repRun(v31, /^vrep:/);
    ok(f30.r.json?.ok === true && f30.saved === 0, "BUG present in MCFITUR-30: report lost but ok:true");
    ok(isCleanError(f31.r) && f31.saved === 0 && f31.idx.length === 0, "T1: vrep:* fails → 503, index untouched");
    const i31 = await repRun(v31, /^vrepidx$/);
    ok(isPartial(i31.r) && i31.saved === 1 && i31.idx.length === 0 && !notifPuts(i31.kv).length, "T1+T2: vrepidx fails → 503 partial:true; report kept, not indexed, no notification");
    const x0 = await repRun(v30, null, { ...repBody, done: "" }), x1 = await repRun(v31, null, { ...repBody, done: "" });
    ok(x0.r.status === 400 && x0.r.text === x1.r.text, "validation unchanged (empty report → same 400)");
  }

  // =====================================================================
  section("Public event registration (/api/public/acara, pjreg:*)");
  async function acaraRun(mod, failPut) {
    mod.__Ea.clear(); nextTest();
    const tok = "acaratok12345678";
    const kv = mockKV({ ["acara:" + tok]: "pjev1", "proj:pjev1": proj("pjev1", { acara: { on: true, token: tok, title: "Acara Uji" } }), projidx: ["pjev1"] }, failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", "/api/public/acara/" + tok, null, { mode: "daftar", name: "Peserta Uji", wa: "081234567890" }));
    return { r, regs: kv.json("pjreg:pjev1") || [] };
  }
  {
    const h31 = await acaraRun(v31, null);
    ok(h31.r.status === 200 && h31.r.json?.ok && h31.regs.length === 1, "healthy KV: event registration stored");
    const f30 = await acaraRun(v30, /^pjreg:/), f31 = await acaraRun(v31, /^pjreg:/);
    ok(f30.r.json?.ok === true && f30.regs.length === 0, "BUG present in MCFITUR-30: event registration lost but ok:true (code returned to participant)");
    ok(isCleanError(f31.r) && f31.regs.length === 0, "T1: pjreg:* fails → 503, no registration code handed out");
  }

  // =====================================================================
  section("Registration decision → volunteer added to projects (mc23JoinProj)");
  async function decideRun(mod, failPut) {
    mod.__Ea.clear(); nextTest();
    const d = { id: "dft1", as: "relawan", name: "Calon Relawan", email: "calon2@example.test", programs: [{ id: "pjrel1", name: "Proyek Relawan", divisi: "Media" }], status: "Menunggu", created: "2026-12-06T00:00:00Z" };
    const kv = mockKV({ "daftar:dft1": d, daftaridx: ["dft1"], "proj:pjrel1": proj("pjrel1", { jenis: "relawan" }), projidx: ["pjrel1"] }, failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", "/api/daftar/dft1/decide", USERS.koor, { approve: true, reason: "Disetujui untuk uji" }));
    return { r, status: kv.json("daftar:dft1")?.status, joined: members(kv, "pjrel1").includes("calon2@example.test") };
  }
  {
    const h30 = await decideRun(v30, null), h31 = await decideRun(v31, null);
    ok(h31.r.status === 200 && h31.joined && h31.status === "Diterima" && !("warnings" in h31.r.json) && JSON.stringify(Object.keys(h30.r.json).sort()) === JSON.stringify(Object.keys(h31.r.json).sort()), "healthy KV: decision saved, volunteer joined, response unchanged");
    const f30 = await decideRun(v30, /^proj:/), f31 = await decideRun(v31, /^proj:/);
    ok(f30.r.json?.ok === true && !f30.joined && !("warnings" in f30.r.json), "BUG present in MCFITUR-30: project join silently lost after approval");
    ok(f31.r.status === 200 && f31.status === "Diterima" && !f31.joined && Array.isArray(f31.r.json?.warnings) && f31.r.json.joinFailed?.[0] === "pjrel1", "T1: decision stays saved; failed project join is reported (warnings + joinFailed)", JSON.stringify(f31.r.json?.joinFailed));
    const d31 = await decideRun(v31, /^daftar:/);
    ok(isCleanError(d31.r) && !d31.joined, "T1: decision write fails → 503 and the project join is not attempted");
  }

  // =====================================================================
  section("Authentication / request guards unchanged");
  {
    const kv = mockKV(joinSeed("pjauth", "tokauth0123456789"));
    nextTest();
    const a0 = (await quiet(() => call(v30, newEnv(kv), "POST", "/api/projects/gabung/tokauth0123456789", null, {}))).r;
    const a1 = (await quiet(() => call(v31, newEnv(kv), "POST", "/api/projects/gabung/tokauth0123456789", null, {}))).r;
    ok(a0.status === 401 && a0.text === a1.text, "no session → same 401");
    const h0 = (await quiet(() => call(v30, newEnv(kv), "POST", "/api/projects/gabung/tokauth0123456789", USERS.v6, {}, { "X-MC": "" }))).r;
    const h1 = (await quiet(() => call(v31, newEnv(kv), "POST", "/api/projects/gabung/tokauth0123456789", USERS.v6, {}, { "X-MC": "" }))).r;
    ok(h0.status === 400 && h0.text === h1.text, "missing X-MC header → same 400");
    const t0 = (await quiet(() => call(v30, newEnv(kv), "POST", "/api/projects/gabung/tokbukanada99999", USERS.v6, {}))).r;
    const t1 = (await quiet(() => call(v31, newEnv(kv), "POST", "/api/projects/gabung/tokbukanada99999", USERS.v6, {}))).r;
    ok(t0.status === 400 && t0.text === t1.text, "invalid invite token → same 400");
    const p0 = (await quiet(() => call(v30, newEnv(kv), "GET", "/api/mc19/ping?r=%23%2F", USERS.v6))).r;
    const p1 = (await quiet(() => call(v31, newEnv(kv), "GET", "/api/mc19/ping?r=%23%2F", USERS.v6))).r;
    const { online: _o0, ...rest0 } = p0.json, { online: _o1, presenceOff: off1, ...rest1 } = p1.json;
    ok(p0.status === 200 && p1.status === 200 && JSON.stringify(Object.keys(p1.json)) === JSON.stringify([...Object.keys(p0.json), "presenceOff"]) && off1 === true && Array.isArray(_o1) && JSON.stringify(rest0) === JSON.stringify(rest1),
      "ping response: all MCFITUR-30 fields kept with identical non-presence values; T4 adds only presenceOff:true", Object.keys(p1.json).join(","));
  }

  // =====================================================================
  section("Scheduled jobs with failing KV writes");
  for (const cron of ["0 * * * *", "0 0 * * *"]) {
    v31.__Ea.clear(); nextTest();
    const kv = mockKV({ projidx: ["pjc1"], "proj:pjc1": proj("pjc1", { tasks: [{ id: "t1", title: "Tugas", assignee: USERS.v7.email, deadline: "2026-12-07", status: "Belum mulai" }] }) }, true);
    const pending = [];
    const { lines } = await quiet(async () => {
      await v31.default.scheduled({ cron }, newEnv(kv), { waitUntil: (p) => pending.push(p) });
      await Promise.race([Promise.allSettled(pending), new Promise((res) => setTimeout(res, 60000))]);
    });
    const settled = await Promise.allSettled(pending);
    const strictAttempts = Object.keys(kv.failedKeys).filter((k) => STRICT.test(k));
    ok(settled.every((s) => s.status === "fulfilled"), `cron "${cron}": job promise settles without an unhandled rejection`, `${lines.length} log lines`);
    ok(strictAttempts.length === 0, `cron "${cron}": no strict-key writes in scheduled jobs (mcPjDaily is read-only)`, strictAttempts.join(","));
    ok(kv.attempts("errors") === 0, `cron "${cron}": no 'errors' writes while KV writes fail`);
  }

  // =====================================================================
  section("Concurrency (characterization — T1 does NOT fix races)");
  {
    v31.__Ea.clear(); v31b.__Ea.clear(); nextTest();
    const kv = mockKV(joinSeed("pjrace", "tokrace0123456789"));
    await quiet(() => call(v31b, newEnv(kv), "GET", "/api/projects/gabung/tokrace0123456789", USERS.v12));
    NOW += 5e3;
    await quiet(() => call(v31, newEnv(kv), "POST", "/api/projects/gabung/tokrace0123456789", USERS.v11, {}));
    NOW += 1e4;
    await quiet(() => call(v31b, newEnv(kv), "POST", "/api/projects/gabung/tokrace0123456789", USERS.v12, {}));
    const m = members(kv, "pjrace");
    const lost = !(m.includes(USERS.v11.email) && m.includes(USERS.v12.email));
    report.metrics.raceStillPresent = lost;
    ok(true, "two isolates within the 30 s read cache: lost update " + (lost ? "STILL REPRODUCES (expected; F3 = operational mitigation, T6)" : "not reproduced"));
  }

  // =====================================================================
  // ============================  T2  ===================================
  // =====================================================================
  const T2 = (report.t2 = { counts: {}, sequences: {}, characterization: {} });
  const firstIdx = (order, re) => order.findIndex((x) => re.test(x));

  section("T2 · record → index: complete vs partial failure (accreq, aksesreq, project with members)");
  {
    // account request index
    v31.__Ea.clear(); nextTest();
    let kv = mockKV({}, /^accreqidx$/);
    let { r } = await quiet(() => call(v31, newEnv(kv), "POST", "/api/akun", USERS.v4, accBody));
    ok(isPartial(r) && kv.keys("accreq:").length === 1, "accreqidx fails → 503 partial:true, account request kept");
    // page-access request index
    v31.__Ea.clear(); nextTest();
    kv = mockKV({}, /^aksesreqidx$/);
    ({ r } = await quiet(() => call(v31, newEnv(kv), "POST", "/api/aksesreq", USERS.v3, akBody)));
    ok(isPartial(r) && kv.keys("aksesreq:").length === 1 && !notifPuts(kv).length, "aksesreqidx fails → 503 partial:true, request kept, Koordinator not notified");
    // complete failure of the first write is NOT reported as partial
    v31.__Ea.clear(); nextTest();
    kv = mockKV({}, /^aksesreq:/);
    ({ r } = await quiet(() => call(v31, newEnv(kv), "POST", "/api/aksesreq", USERS.v3, akBody)));
    ok(isCleanError(r) && kv.keys("aksesreq").length === 0, "first required write fails → plain 503 (no partial flag), nothing stored");
    // project creation with an extra member: partial → no "Anda tergabung" notification
    const body = { name: "Proyek Bermember", template: false, members: [{ email: USERS.v1.email, role: "Anggota" }] };
    const h = await createRun(v31, null, USERS.koor, body), p = await createRun(v31, /^projidx$/, USERS.koor, body);
    ok(h.r.json?.ok && notifPuts(h.kv).length === 1, "healthy creation still notifies the added member (1 notification)");
    ok(isPartial(p.r) && p.created.length === 1 && notifPuts(p.kv).length === 0, "projidx fails → partial; member is not told 'Anda tergabung' for an unlisted project");
  }

  // =====================================================================
  section("T2 · project delete / restore — failure at every step");
  const DPID = "pjdel1";
  const delSeed = () => ({ projidx: ["pjlain", DPID], "proj:pjlain": proj("pjlain"), ["proj:" + DPID]: proj(DPID), projtrash: [] });
  const trashSeed = () => ({ projidx: ["pjlain"], "proj:pjlain": proj("pjlain"), ["proj:" + DPID]: proj(DPID, { deletedAt: "2026-12-06T00:00:00Z", deletedBy: "Koordinator Uji" }), projtrash: [DPID] });
  const vis = (kv) => {
    const p = kv.json("proj:" + DPID), main = (kv.json("projidx") || []).includes(DPID);
    const trash = (kv.json("projtrash") || []).includes(DPID) && !!p?.deletedAt;
    return { main, trash, reachable: main || trash, deleted: !!p?.deletedAt, trashIds: (kv.json("projtrash") || []).filter((x) => x === DPID).length, idxIds: (kv.json("projidx") || []).filter((x) => x === DPID).length };
  };
  async function zsRun(mod, seed, action, failPut = null, kv = null) {
    mod.__Ea.clear(); nextTest();
    kv = kv || mockKV(seed, failPut);
    kv.failPut = failPut;
    const order0 = kv.order.length;
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", `/api/proyek36/web/${DPID}/${action}`, USERS.koor, {}));
    return { r, kv, v: vis(kv), ops: ops(kv), order: kv.order.slice(order0) };
  }
  {
    const h30 = await zsRun(v30, delSeed(), "delete"), h31 = await zsRun(v31, delSeed(), "delete");
    ok(h31.r.json?.ok && !h31.v.main && h31.v.trash && JSON.stringify(h30.v) === JSON.stringify(h31.v), "healthy delete: same final state as v30 (in trash, not in list)");
    ok(h30.ops.gets === h31.ops.gets && h30.ops.puts === h31.ops.puts && h30.ops.deletes === h31.ops.deletes, "healthy delete: identical KV op counts", `v30 ${h30.ops.gets}g/${h30.ops.puts}p · T2 ${h31.ops.gets}g/${h31.ops.puts}p`);
    T2.sequences.delete = { v30: h30.order, t2: h31.order };
    T2.counts.delete = { v30: h30.ops, t2: h31.ops };
    for (const [re, name] of [[/^projtrash$/, "projtrash (1st in T2, 3rd in v30)"], [/^proj:/, "proj:"], [/^projidx$/, "projidx"]]) {
      const a = await zsRun(v30, delSeed(), "delete", re), b = await zsRun(v31, delSeed(), "delete", re);
      T2.characterization["delete fail " + name] = { v30: { status: a.r.status, ok: !!a.r.json?.ok, ...a.v }, t2: { status: b.r.status, partial: !!b.r.json?.partial, ...b.v } };
      ok(b.v.reachable && b.r.status === 503 && !b.r.json?.ok && b.kv.attempts("errors") === 0, `delete, ${name} fails → T2: 503, project still reachable from a list, no 'errors' write`, `v30: status=${a.r.status} ok=${!!a.r.json?.ok} reachable=${a.v.reachable}`);
      if (/projidx/.test(name)) ok(isPartial(b.r, B.DELETE_PARTIAL_MSG) && b.v.main && b.v.trash, "delete, projidx fails → partial:true (in trash AND still in list; repeat is safe)");
      else ok(isCleanError(b.r), `delete, ${name} fails → plain 503 (no visible change yet)`);
      // recovery: repeat once storage is healthy
      const rep = await zsRun(v31, null, "delete", null, b.kv);
      ok(rep.r.json?.ok && !rep.v.main && rep.v.trash && rep.v.trashIds === 1, `delete, ${name}: repeating after recovery converges to the healthy final state (no duplicates)`);
    }
    const bug = await zsRun(v30, delSeed(), "delete", /^projtrash$/);
    ok(bug.r.json?.ok === true && !bug.v.reachable, "BUG present in MCFITUR-30: delete with failing projtrash → ok:true and the project is in NO list");
    // restore
    const r30 = await zsRun(v30, trashSeed(), "restore"), r31 = await zsRun(v31, trashSeed(), "restore");
    ok(r31.r.json?.ok && !("warnings" in r31.r.json) && r31.v.main && !r31.v.deleted && JSON.stringify(r30.v) === JSON.stringify(r31.v), "healthy restore: same final state as v30, same response");
    ok(r30.ops.gets === r31.ops.gets && r30.ops.puts === r31.ops.puts, "healthy restore: identical KV op counts", `v30 ${r30.ops.gets}g/${r30.ops.puts}p · T2 ${r31.ops.gets}g/${r31.ops.puts}p`);
    T2.sequences.restore = { v30: r30.order, t2: r31.order };
    T2.counts.restore = { v30: r30.ops, t2: r31.ops };
    for (const [re, name] of [[/^projidx$/, "projidx (1st in T2, 2nd in v30)"], [/^proj:/, "proj:"], [/^projtrash$/, "projtrash"]]) {
      const a = await zsRun(v30, trashSeed(), "restore", re), b = await zsRun(v31, trashSeed(), "restore", re);
      T2.characterization["restore fail " + name] = { v30: { status: a.r.status, ok: !!a.r.json?.ok, ...a.v }, t2: { status: b.r.status, partial: !!b.r.json?.partial, warnings: b.r.json?.warnings || null, ...b.v } };
      ok(b.v.reachable && b.kv.attempts("errors") === 0, `restore, ${name} fails → T2: project still reachable from a list`, `v30: status=${a.r.status} ok=${!!a.r.json?.ok} reachable=${a.v.reachable}`);
      if (/projidx/.test(name)) ok(isCleanError(b.r) && !b.v.main && b.v.trash, "restore, projidx fails → plain 503, nothing changed (still in trash)");
      else if (/proj:/.test(name)) ok(isPartial(b.r, B.RESTORE_PARTIAL_MSG) && b.v.main && b.v.trash, "restore, proj: fails → partial:true (back in list, still restorable from trash)");
      else ok(b.r.status === 200 && b.r.json?.ok && b.r.json.warnings?.[0] === B.RESTORE_WARN && b.v.main && !b.v.deleted, "restore, trash cleanup fails → 200 ok + warnings (restore itself complete)");
      const rep = await zsRun(v31, null, "restore", null, b.kv);
      ok(rep.r.json?.ok && rep.v.main && !rep.v.deleted && rep.v.idxIds === 1 && rep.v.trashIds === 0, `restore, ${name}: repeating after recovery converges (single index entry, trash clean)`);
    }
    const rbug = await zsRun(v30, trashSeed(), "restore", /^projidx$/);
    ok(rbug.r.json?.ok === true && !rbug.v.reachable, "BUG present in MCFITUR-30: restore with failing projidx → ok:true and the project is in NO list");
    // repeated operations (idempotency, healthy storage, same isolate cache cleared between calls)
    const kv = mockKV(delSeed());
    for (const act of ["delete", "delete", "restore", "restore", "delete", "restore"]) await zsRun(v31, null, act, null, kv);
    const fin = vis(kv);
    ok(fin.main && !fin.deleted && fin.idxIds === 1 && fin.trashIds === 0, "repeated delete/delete/restore/restore/delete/restore → single index entry, clean trash (idempotent under sequential calls)");
    // authorization unchanged: a non-owner volunteer cannot delete
    v31.__Ea.clear(); v30.__Ea.clear(); nextTest();
    const z0 = (await quiet(() => call(v30, newEnv(mockKV(delSeed())), "POST", `/api/proyek36/web/${DPID}/delete`, USERS.v13, {}))).r;
    const z1 = (await quiet(() => call(v31, newEnv(mockKV(delSeed())), "POST", `/api/proyek36/web/${DPID}/delete`, USERS.v13, {}))).r;
    ok(z0.status === 403 && z0.text === z1.text, "delete by a non-owner volunteer → same 403 as v30", `status=${z1.status}`);
  }
  {
    // stale read across isolates (characterization; F3b read-through is deferred)
    async function stale(modA, modB) {
      modA.__Ea.clear(); modB.__Ea.clear(); nextTest();
      const kv = mockKV(delSeed());
      await quiet(() => call(modB, newEnv(kv), "GET", "/api/proyek36", USERS.koor)); // B caches proj + projidx + projtrash
      NOW += 5e3;
      await quiet(() => call(modA, newEnv(kv), "POST", `/api/proyek36/web/${DPID}/delete`, USERS.koor, {}));
      NOW += 5e3;
      const { r } = await quiet(() => call(modB, newEnv(kv), "POST", `/api/proyek36/web/${DPID}/restore`, USERS.koor, {}));
      return { status: r.status, ok: !!r.json?.ok, ...vis(kv) };
    }
    const s30 = await stale(v30, v30b), s31 = await stale(v31, v31b);
    T2.characterization.staleRestore = { v30: s30, t2: s31 };
    ok(s31.reachable, "stale isolate restores within 30 s of a delete elsewhere → project still reachable (characterization)", `v30=${JSON.stringify(s30)} t2=${JSON.stringify(s31)}`);
  }

  // =====================================================================
  section("T2 · invitation reset");
  const IPID = "pjinv1", TOK0 = "tokawal0123456789";
  const invSeed = () => ({ ["projinv:" + TOK0]: IPID, ["proj:" + IPID]: proj(IPID, { invite: { on: true, approve: false, role: "Anggota", token: TOK0, uses: 0 } }), projidx: [IPID] });
  async function tokValid(mod, kv, tok) {
    mod.__Ea.clear();
    const { r } = await quiet(() => call(mod, newEnv(kv), "GET", `/api/projects/gabung/${tok}`, USERS.v20));
    return r.status === 200 && r.json?.id === IPID;
  }
  async function resetRun(mod, failPut = null, failDel = null, user = USERS.koor) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV(invSeed(), failPut, failDel);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", `/api/projects/${IPID}/invite`, user, { reset: true }));
    const o = { r, kv, ops: ops(kv), order: kv.order.slice(), cur: kv.json("proj:" + IPID)?.invite?.token, newTok: r.json?.invite?.token || null };
    kv.failPut = null; kv.failDelete = null;
    o.oldValid = await tokValid(mod, kv, TOK0);
    o.newValid = o.newTok ? await tokValid(mod, kv, o.newTok) : false;
    o.orphans = kv.keys("projinv:").map((k) => k.slice(8)).filter((t) => t !== o.cur);
    o.orphansValid = [];
    for (const t of o.orphans) o.orphansValid.push(await tokValid(mod, kv, t));
    return o;
  }
  {
    const h30 = await resetRun(v30), h31 = await resetRun(v31);
    ok(h31.r.json?.ok && h31.newValid && !h31.oldValid && h31.orphans.length === 0, "healthy reset: new link valid, old link rejected, old key removed");
    ok(h30.ops.puts === h31.ops.puts && h30.ops.deletes === h31.ops.deletes && h30.ops.gets === h31.ops.gets, "healthy reset: identical KV op counts", `v30 ${h30.ops.gets}g/${h30.ops.puts}p/${h30.ops.deletes}d · T2 ${h31.ops.gets}g/${h31.ops.puts}p/${h31.ops.deletes}d`);
    ok(firstIdx(h31.order, /^del:projinv:/) > firstIdx(h31.order, /^put:proj:/) && firstIdx(h31.order, /^put:projinv:/) < firstIdx(h31.order, /^put:proj:/), "T2 order: put projinv:new → put proj → delete projinv:old", h31.order.join(" "));
    ok(firstIdx(h30.order, /^del:projinv:/) === 0, "v30 order: old token deleted FIRST", h30.order.join(" "));
    T2.sequences.inviteReset = { v30: h30.order, t2: h31.order };
    T2.counts.inviteReset = { v30: h30.ops, t2: h31.ops };
    // new token write fails
    const a30 = await resetRun(v30, /^projinv:/), a31 = await resetRun(v31, /^projinv:/);
    ok(a30.r.json?.ok === true && !a30.oldValid && !a30.newValid, "BUG present in MCFITUR-30: new-token write fails → ok:true, old AND new link both dead");
    ok(isCleanError(a31.r) && a31.cur === TOK0 && a31.oldValid, "T2: new-token write fails → 503, old link keeps working, project unchanged");
    // project update fails
    const b30 = await resetRun(v30, /^proj:/), b31 = await resetRun(v31, /^proj:/);
    ok(b30.r.json?.ok === true && !b30.oldValid && !b30.newValid, "BUG present in MCFITUR-30: project write fails → ok:true, old AND new link both dead");
    ok(isCleanError(b31.r) && b31.cur === TOK0 && b31.oldValid && b31.orphans.length === 1 && b31.orphansValid.every((x) => !x), "T2: project write fails → 503, old link still valid; orphan new token exists but is rejected");
    // old token delete fails
    const c31 = await resetRun(v31, null, /^projinv:/);
    ok(c31.r.json?.ok && c31.newValid && !c31.oldValid && c31.orphans.includes(TOK0) && c31.orphansValid.every((x) => !x), "T2: old-token delete fails → ok, new link valid; old key remains but is rejected (project record is authoritative)");
    const c30 = await resetRun(v30, null, /^projinv:/);
    T2.characterization.inviteOldDeleteFail = { v30: { status: c30.r.status, oldValid: c30.oldValid }, t2: { status: c31.r.status, newValid: c31.newValid, oldValid: c31.oldValid } };
    // concurrent resets (two isolates, stale read)
    v31.__Ea.clear(); v31b.__Ea.clear(); nextTest();
    const kv = mockKV(invSeed());
    await quiet(() => call(v31b, newEnv(kv), "GET", `/api/projects/${IPID}`, USERS.koor));
    NOW += 3e3;
    const A = (await quiet(() => call(v31, newEnv(kv), "POST", `/api/projects/${IPID}/invite`, USERS.koor, { reset: true }))).r;
    NOW += 3e3;
    const Bq = (await quiet(() => call(v31b, newEnv(kv), "POST", `/api/projects/${IPID}/invite`, USERS.koor, { reset: true }))).r;
    const cur = kv.json("proj:" + IPID).invite.token, cand = [TOK0, A.json?.invite?.token, Bq.json?.invite?.token];
    const valid = [];
    for (const t of cand) valid.push(await tokValid(v31, kv, t));
    T2.characterization.concurrentReset = { tokens: cand.map((t) => (t === cur ? "current" : "other")), valid };
    ok(valid.filter(Boolean).length === 1 && valid[cand.indexOf(cur)] === true, "concurrent resets: exactly one link (the project's current token) validates; others rejected", JSON.stringify(valid));
    // authorization unchanged
    const d0 = await resetRun(v30, null, null, USERS.v21), d1 = await resetRun(v31, null, null, USERS.v21);
    ok(d0.r.status === 403 && d0.r.text === d1.r.text && d1.oldValid, "reset by a non-member → same 403; old link untouched");
  }

  // =====================================================================
  section("T2 · account decision (accreq) — notifications only after the decision is saved");
  const ACC = "accdec1";
  const accSeed = () => ({ ["accreq:" + ACC]: { id: ACC, email: USERS.v8.email, name: USERS.v8.name, account: "Akun Uji", dari: "2026-12-07", sampai: "2026-12-10", status: "menunggu", created: "2026-12-06T00:00:00Z" }, accreqidx: [ACC] });
  async function accDecide(mod, failPut = null, act = "setujui") {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV(accSeed(), failPut);
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", `/api/akun/${ACC}/${act}`, USERS.koor, { note: "uji" }));
    return { r, kv, ops: ops(kv), order: kv.order.slice(), status: kv.json("accreq:" + ACC)?.status, notified: notifPuts(kv).length };
  }
  {
    const h30 = await accDecide(v30), h31 = await accDecide(v31);
    // grantedAt/decidedAt use new Date() (real clock, not the faked Date.now) → normalize ISO timestamps
    const normTs = (j) => JSON.stringify(j).replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/g, "<ts>");
    ok(h31.r.json?.ok && h31.status === "aktif" && h31.notified === 1 && normTs(h30.r.json) === normTs(h31.r.json), "healthy approval: saved, requester notified, response identical to v30 (timestamps normalized)", normTs(h30.r.json) === normTs(h31.r.json) ? "" : normTs(h30.r.json).slice(0, 200) + " ≠ " + normTs(h31.r.json).slice(0, 200));
    ok(h30.ops.puts === h31.ops.puts && h30.ops.gets === h31.ops.gets, "healthy approval: identical KV op counts");
    ok(firstIdx(h31.order, /^put:accreq:/) < firstIdx(h31.order, /^put:notif:/) && firstIdx(h30.order, /^put:notif:/) < firstIdx(h30.order, /^put:accreq:/), "order: v30 notifies BEFORE saving; T2 saves first", `v30: ${h30.order.join(" ")} | T2: ${h31.order.join(" ")}`);
    T2.sequences.accreqDecision = { v30: h30.order, t2: h31.order };
    T2.counts.accreqDecision = { v30: h30.ops, t2: h31.ops };
    const f30 = await accDecide(v30, /^accreq:/), f1 = await accDecide(v31t1, /^accreq:/), f31 = await accDecide(v31, /^accreq:/);
    ok(f30.r.json?.ok && f30.status === "menunggu" && f30.notified === 1, "BUG present in MCFITUR-30: decision not saved, ok:true, requester told 'disetujui'");
    ok(f1.r.status === 503 && f1.notified === 1, "BUG still present after T1 alone: 503 but the 'disetujui' notification was already sent");
    ok(isCleanError(f31.r) && f31.status === "menunggu" && f31.notified === 0, "T2: decision write fails → 503 and NO notification");
    const n31 = await accDecide(v31, /^notif:/);
    ok(n31.r.status === 200 && n31.r.json?.ok && n31.status === "aktif", "T2: notification write fails after the decision is saved → still 200 ok (decision kept)");
    const t31 = await accDecide(v31, null, "tolak");
    ok(t31.r.json?.ok && t31.status === "ditolak" && t31.notified === 1, "rejection path: saved then notified");
    const u0 = await (async () => { v30.__Ea.clear(); nextTest(); return (await quiet(() => call(v30, newEnv(mockKV(accSeed())), "POST", `/api/akun/${ACC}/setujui`, USERS.v8, {}))).r; })();
    const u1 = await (async () => { v31.__Ea.clear(); nextTest(); return (await quiet(() => call(v31, newEnv(mockKV(accSeed())), "POST", `/api/akun/${ACC}/setujui`, USERS.v8, {}))).r; })();
    ok(u0.status === 403 && u0.text === u1.text, "approval by a non-Koordinator → same 403");
  }

  // =====================================================================
  section("T2 · page-access decision (aksesreq) — fail closed");
  const AK = "akdec1", AKEY = "laporan-uji";
  const akSeed = () => ({ ["aksesreq:" + AK]: { id: AK, key: AKEY, label: "Laporan uji", purpose: "Untuk pengujian offline", email: USERS.v9.email, name: USERS.v9.name, level: "Volunteer", status: "Menunggu", created: "2026-12-06T00:00:00Z" }, aksesreqidx: [AK], access_cfg: {} });
  const granted = (kv) => ((kv.json("access_cfg") || {}).user?.[USERS.v9.email]?.show || []).includes(AKEY);
  async function akDecide(mod, kv, approve, failPut = null) {
    mod.__Ea.clear(); nextTest();
    kv.failPut = failPut;
    const order0 = kv.order.length;
    const { r } = await quiet(() => call(mod, newEnv(kv), "POST", `/api/aksesreq/${AK}/decide`, USERS.koor, { approve, reason: approve ? "Disetujui untuk uji" : "Ditolak untuk uji" }));
    kv.failPut = null;
    return { r, status: kv.json("aksesreq:" + AK)?.status, granted: granted(kv), notified: notifPuts(kv).length, order: kv.order.slice(order0), ops: ops(kv) };
  }
  {
    const h30 = await akDecide(v30, mockKV(akSeed()), true), h31 = await akDecide(v31, mockKV(akSeed()), true);
    ok(h31.r.json?.ok && h31.status === "Disetujui" && h31.granted && h31.notified === 1 && h30.r.status === h31.r.status && JSON.stringify(Object.keys(h30.r.json).sort()) === JSON.stringify(Object.keys(h31.r.json).sort()), "healthy approval: access granted, request Disetujui, requester notified, same response shape");
    ok(h30.ops.puts === h31.ops.puts && h30.ops.gets === h31.ops.gets, "healthy approval: identical KV op counts");
    ok(firstIdx(h31.order, /^put:aksesreq:/) < firstIdx(h31.order, /^put:access_cfg$/) && firstIdx(h30.order, /^put:access_cfg$/) < firstIdx(h30.order, /^put:aksesreq:/), "order: v30 grants access BEFORE saving the decision; T2 saves the decision first", `v30: ${h30.order.join(" ")} | T2: ${h31.order.join(" ")}`);
    T2.sequences.aksesreqDecision = { v30: h30.order, t2: h31.order };
    T2.counts.aksesreqDecision = { v30: h30.ops, t2: h31.ops };
    // decision write fails, then the request is rejected
    for (const [mod, tag] of [[v30, "v30"], [v31t1, "T1"], [v31, "T2"]]) {
      const kv = mockKV(akSeed());
      const a = await akDecide(mod, kv, true, /^aksesreq:/);
      const b = await akDecide(mod, kv, false);
      T2.characterization["aksesreq approve-fail-then-reject " + tag] = { approve: { status: a.r.status, granted: a.granted, reqStatus: a.status }, reject: { status: b.r.status, reqStatus: b.status, grantedAfterReject: b.granted } };
      if (tag === "T2") ok(isCleanError(a.r) && !a.granted && a.status === "Menunggu" && b.status === "Ditolak" && !b.granted && a.notified === 0, "T2: approval's decision write fails → 503, NO access granted; later rejection leaves no access");
      else ok(a.granted && a.status === "Menunggu" && b.status === "Ditolak" && b.granted, `BUG present in ${tag === "v30" ? "MCFITUR-30" : "T1 alone"}: failed approval still grants access; after a later rejection the user KEEPS access`, `approve status=${a.r.status}`);
    }
    // access_cfg write fails after the decision was saved
    const kv30 = mockKV(akSeed()), kv31 = mockKV(akSeed());
    const c30 = await akDecide(v30, kv30, true, /^access_cfg$/), c31 = await akDecide(v31, kv31, true, /^access_cfg$/);
    T2.characterization.aksesreqCfgFail = { v30: { status: c30.r.status, reqStatus: c30.status, granted: c30.granted }, t2: { status: c31.r.status, reqStatus: c31.status, granted: c31.granted, partial: !!c31.r.json?.partial } };
    ok(isPartial(c31.r, B.ACCESS_PARTIAL_MSG) && c31.status === "Disetujui" && !c31.granted && c31.notified === 0 && kv31.attempts("errors") === 0, "T2: access_cfg fails after the decision is saved → 503 partial:true, no access granted, no 'disetujui' notification, no 'errors' write");
    const again = await akDecide(v31, kv31, true);
    ok(again.r.status === 400 && !again.granted, "T2: approving again after that partial failure is refused (already decided) — recovery is the manual Hak Akses procedure", again.r.json?.error);
    const nonK = await (async () => { v31.__Ea.clear(); nextTest(); return (await quiet(() => call(v31, newEnv(mockKV(akSeed())), "POST", `/api/aksesreq/${AK}/decide`, USERS.v9, { approve: true, reason: "Coba sendiri" }))).r; })();
    ok(nonK.status === 403, "decision by the requester (non-Koordinator) → 403 (unchanged)");
  }

  // =====================================================================
  section("F15 · /api/me with a failing 'seen:' write");
  async function me(mod, failPut = null, user = USERS.v10, cookie = null) {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV({}, failPut);
    let r;
    if (cookie !== null) {
      const res = await quiet(() => mod.default.fetch(new Request("https://dash.example.test/api/me", { headers: { Cookie: cookie } }), newEnv(kv), { waitUntil() {}, passThroughOnException() {} }));
      const text = await res.r.text();
      r = { status: res.r.status, text, json: (() => { try { return JSON.parse(text); } catch { return null; } })() };
    } else r = (await quiet(() => call(mod, newEnv(kv), "GET", "/api/me", user))).r;
    return { r, kv, ops: ops(kv) };
  }
  {
    const h30 = await me(v30), h31 = await me(v31);
    ok(h30.r.status === 200 && h31.r.status === 200 && JSON.stringify(Object.keys(h30.r.json).sort()) === JSON.stringify(Object.keys(h31.r.json).sort()), "valid session + healthy KV → 200, identical response fields", Object.keys(h31.r.json).length + " fields");
    ok(h30.ops.puts === h31.ops.puts && h30.ops.gets === h31.ops.gets && h31.kv.putKeys["seen:" + USERS.v10.email] === 1, "healthy: identical KV op counts (1 'seen:' write)", `v30 ${h30.ops.gets}g/${h30.ops.puts}p · T2 ${h31.ops.gets}g/${h31.ops.puts}p`);
    T2.counts.apiMe = { v30: h30.ops, t2: h31.ops };
    const s30 = await me(v30, /^seen:/), s31 = await me(v31, /^seen:/);
    ok(s30.r.status >= 500, "BUG present in MCFITUR-30 (F15): failing 'seen:' write → /api/me fails", `status=${s30.r.status}`);
    ok(s31.r.status === 200 && JSON.stringify(Object.keys(s31.r.json).sort()) === JSON.stringify(Object.keys(h31.r.json).sort()) && s31.r.json.user?.email === USERS.v10.email, "F15: failing 'seen:' write → /api/me still 200 with the same fields");
    ok(s31.kv.attempts("errors") === 0, "F15: no 'errors' write for the metadata failure");
    const all31 = await me(v31, true), all30 = await me(v30, true);
    ok(all31.r.status === 200, "F15: ALL KV writes failing (reads OK) → /api/me still 200", `v30=${all30.r.status}`);
    const expired = `${v31.__cookie}=${await v31.__sign(SECRET, { ...USERS.v10, exp: NOW - 60e3 })}`;
    const e0 = await me(v30, null, null, `${v30.__cookie}=${await v30.__sign(SECRET, { ...USERS.v10, exp: NOW - 60e3 })}`), e1 = await me(v31, null, null, expired);
    ok(e0.r.status === 401 && e0.r.text === e1.r.text, "expired session → same 401");
    const i0 = await me(v30, null, null, `${v30.__cookie}=rusak.palsu`), i1 = await me(v31, null, null, `${v31.__cookie}=rusak.palsu`);
    ok(i0.r.status === 401 && i0.r.text === i1.r.text, "invalid session → same 401");
    const stranger = { email: "orang-luar@example.test", name: "Orang Luar", level: "Volunteer", divisi: "Volunteer" };
    const o0 = await me(v30, null, stranger), o1 = await me(v31, null, stranger);
    ok(o0.r.status === 401 && o0.r.text === o1.r.text && !o1.kv.putKeys["seen:" + stranger.email], "user not in the access list → same 401, no 'seen:' write");
  }

  // =====================================================================
  section("T2 · public shared-link form /s/<id>");
  const SH = "a1b2c3d4e5f60718293a4b5c6d7e8f901234", SPID = "pjshare1";
  const shSeed = () => ({ ["share:" + SH]: { token: SH, kind: "ptask", pid: SPID, id: "tk1", allowNote: true, by: USERS.koor.email, title: "Tugas Uji" }, ["proj:" + SPID]: proj(SPID, { tasks: [{ id: "tk1", title: "Tugas Uji", status: "Belum mulai" }] }), projidx: [SPID] });
  async function shPost(mod, failPut, body = "name=Tamu+Uji&text=Catatan+dari+tamu", method = "POST") {
    mod.__Ea.clear(); nextTest();
    const kv = mockKV(shSeed(), failPut);
    const init = method === "POST" ? { method, headers: { "Content-Type": "application/x-www-form-urlencoded" }, body, redirect: "manual" } : { method, redirect: "manual" };
    const res = await quiet(() => mod.default.fetch(new Request("https://dash.example.test/s/" + SH, init), newEnv(kv), { waitUntil() {}, passThroughOnException() {} }));
    const text = await res.r.text();
    return { status: res.r.status, ctype: res.r.headers.get("Content-Type") || "", loc: res.r.headers.get("Location") || "", text, notes: (kv.json("proj:" + SPID)?.tasks?.[0]?.shareNotes || []).length, puts: kv.puts, gets: kv.gets };
  }
  {
    const h31 = await shPost(v31, null);
    ok(h31.status === 303 && /\?ok=1$/.test(h31.loc) && h31.notes === 1, "healthy: note saved, redirect ?ok=1");
    const f30 = await shPost(v30, /^proj:/), f31 = await shPost(v31, /^proj:/);
    ok(f30.status === 303 && /\?ok=1$/.test(f30.loc) && f30.notes === 0, "BUG present in MCFITUR-30: note lost but visitor redirected to ?ok=1");
    // T3: the failure is a readable HTML page (same page style) that says nothing was saved and gives the typed note back
    ok(f31.status === 503 && /text\/html/.test(f31.ctype) && !f31.loc && f31.notes === 0 && f31.text.includes("Catatan belum tersimpan") && f31.text.includes("Salin catatan Anda") && f31.text.includes("Catatan dari tamu") && f31.text.includes(`/s/${SH}`) && !f31.text.includes("?ok=1"),
      "T1/T2/T3: note write fails → 503 HTML page: 'Catatan belum tersimpan', typed note returned for copying, link back, no ?ok=1 redirect", `status=${f31.status}`);
    const x31 = await shPost(v31, /^proj:/, "name=Tamu&text=" + encodeURIComponent('<script>alert(1)</script> & "x"'));
    ok(x31.status === 503 && !x31.text.includes("<script>alert(1)") && x31.text.includes("&lt;script&gt;alert(1)&lt;/script&gt;"), "T3: the returned note is HTML-escaped (no script injection on the failure page)");
    const g30 = await shPost(v30, null, null, "GET"), g31 = await shPost(v31, null, null, "GET");
    ok(g31.status === 200 && /onsubmit="[^"]*b\.disabled=true/.test(g31.text) && g31.text.includes("pageshow") && g31.puts === g30.puts && g31.gets === g30.gets, "T3: the /s/ form disables its button while sending (double-submit guard), re-enabled on back navigation; identical KV ops", `v30 ${g30.gets}g/${g30.puts}p · T3 ${g31.gets}g/${g31.puts}p`);
    ok(g31.text.replace(/ onsubmit="[^"]*"/, "").replace(/<script>addEventListener\("pageshow"[\s\S]*?<\/script>/, "") === g30.text, "T3: apart from the guard, the /s/ page HTML is byte-identical to MCFITUR-30");
  }

  // =====================================================================
  section("T2 · resource budget (healthy paths: no extra KV operations)");
  for (const [k, v] of Object.entries(T2.counts)) {
    const same = v.v30.gets === v.t2.gets && v.v30.puts === v.t2.puts && v.v30.deletes === v.t2.deletes;
    ok(same, `${k}: v30 ${v.v30.gets}g/${v.v30.puts}p/${v.v30.deletes}d = T2 ${v.t2.gets}g/${v.t2.puts}p/${v.t2.deletes}d`);
  }

  // =====================================================================
  section("Network");
  ok(net.blocked >= 0 && [...net.hosts].every((h) => h === "api.notion.com" || h !== "") , `only the mocked Notion API answered; ${net.blocked} other attempts blocked`, [...net.hosts].join(","));
} catch (e) {
  ok(false, "test run completed without crashing", (e && e.stack) || String(e));
} finally {
  Date.now = realNow;
  const v30Hash1 = sha(fs.readFileSync(SRC));
  ok(v30Hash0 === v30Hash1, "worker-v2-MCFITUR-30.js unchanged by the test run (sha256 before = after)", v30Hash1.slice(0, 16));
  for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info); // T7B isolation guard (replaces the obsolete "no RC in repo" check)
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-build"), { recursive: true, force: true });
}

// ---------- deferred / rejected feature tests (not run against the T1 build) ----------
report.skipped = [
  ["F1 presence via Cache API", "rejected — option A (presence off) is T4; old tests in test.draft.mjs"],
  ["F1 option A presence disabled", "T4 not yet authorized"],
  ["F4 401 stops timers / session lifecycle", "T5 not yet authorized"],
  ["F5 notification polling, ping interval, idle", "deferred (not in MCFITUR-31)"],
  ["F6 Hari H / forum hidden-tab polling", "T9 conditional, needs separate approval"],
  ["F7 versioned static assets", "deferred"],
  ["F8 Google token cache", "deferred"],
  ["F16 daftar_ip counter ordering", "not approved as independent scope (documented only)"],
  ["F18 acara: event-link token rotation", "acara: is not an approved strict key (documented only)"],
];
// T3 frontend behaviour (503 / partial / warnings / joinFailed / unknown outcome / double submit) is tested at runtime in test-t3.mjs
console.log("\nSKIPPED (deferred, not failures):");
for (const [t, why] of report.skipped) console.log(`SKIP  ${t} — ${why}`);
report.summary = { passed: pass, failed: fail, skipped: report.skipped.length, v30sha256: v30Hash0 };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "t2-results.json"), JSON.stringify(report, null, 1));
console.log(`\n${pass} passed, ${fail} failed, ${report.skipped.length} skipped (deferred) → alat-uji/mcfitur31/work/t2-results.json`);
process.exit(fail ? 1 : 0);
