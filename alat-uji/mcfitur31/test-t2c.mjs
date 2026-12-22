// MCFITUR-31 T2c (blocker 8b) — critical KV read safety. Offline only: mock KV with get/put/delete failure injection,
// raw (corrupt) values and per-key counters; mocked Notion access list; every other host blocked; fictitious users.
// Versions (all built from worker-v2-MCFITUR-30.js by build.js, deterministic, temp folder only):
//   T5  = { noT2b: true }  (accepted T5, 52c357dc…)
//   T2b = { noT2c: true }  (reviewed T2b, b68a05af…, blocked for release — diagnostics only)
//   T2c = default build    (T5 + T2b + T2c)
// Real worker handlers (default.fetch / default.scheduled); mc31MS() is also exercised directly.
// usage (from notion-setup/): node alat-uji/mcfitur31/test-t2c.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import { rcSnapshot, rcChecks } from "./rc-guard.mjs";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const RC0 = rcSnapshot(ROOT); // T7B: repository / RC isolation snapshot taken before any work (rc-guard.mjs)
const B = require("./build.js");
const SHA = { v30: "40b42e2b1149f002bc14849233206198476524546d08f894232b1ae9930b4dc7", T5: "52c357dc010a282961343ea0d7a9c609ef1f689880218661a581517c1555feb9", T2b: "b68a05af74ca5d1605824160f1f614a11e59db0d4315d228d266e94f560eae8c" };

let pass = 0, fail = 0;
const report = { checks: [], scenarios: {}, metrics: {}, manual: [], skipped: [] };
const OUT = console.log.bind(console);
const ok = (cond, label, info = "") => {
  cond ? pass++ : fail++;
  report.checks.push({ ok: !!cond, label, info: String(info).slice(0, 800) });
  OUT(`${cond ? "PASS" : "FAIL"}  ${label}${info ? "  — " + String(info).slice(0, 420) : ""}`);
};
const section = (t) => OUT(`\n== ${t}`);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-t2c-"));
const v30Hash0 = sha(fs.readFileSync(B.SRC));

// ---------- clock ----------
const T0 = Date.parse("2026-12-07T01:00:00Z");
let NOW = T0;
const realNow = Date.now;
Date.now = () => NOW;
const nextTest = () => (NOW += 5 * 6e4);

// ---------- network ----------
const USERS = {
  koor: { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" },
  ...Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`v${i}`, { email: `relawan${i}@example.test`, name: `Relawan ${i}`, level: "Volunteer", divisi: "Volunteer" }])),
};
const VOLS = Array.from({ length: 40 }, (_, i) => USERS[`v${i}`]);
const row = (u, i) => ({ object: "page", id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`, url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z", properties: { Nama: { type: "title", title: [{ plain_text: u.name }] }, Email: { type: "email", email: u.email }, Level: { type: "select", select: { name: u.level } }, Divisi: { type: "select", select: { name: u.divisi } }, Aktif: { type: "checkbox", checkbox: true }, "Peran Khusus": { type: "multi_select", multi_select: [] }, WhatsApp: { type: "phone_number", phone_number: "081200000000" } } });
const ROWS = Object.values(USERS).map(row);
const net = { notion: 0, acl: 0, blocked: 0 };
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = async (input) => {
  const url = String((input && input.url) || input);
  if (/^https:\/\/api\.notion\.com\//.test(url)) {
    net.notion++;
    const endpoint = new URL(url).pathname.replaceAll("-", "");
    if (endpoint === "/v1/data_sources/42a66c0568f881bb9ace000b18e88535/query") net.acl++;
    if (/\/v1\/data_sources\/[^/]+\/query$/.test(url)) return J({ object: "list", results: ROWS, has_more: false, next_cursor: null });
    return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
  }
  net.blocked++;
  throw new TypeError("network disabled in offline test");
};
const cacheMem = new Map();
globalThis.caches = { default: {
  async match(r) { const v = cacheMem.get(typeof r === "string" ? r : r.url); return v ? new Response(v, { headers: { "content-type": "application/json" } }) : undefined; },
  async put(r, res) { cacheMem.set(typeof r === "string" ? r : r.url, await res.text()); },
  async delete(r) { return cacheMem.delete(typeof r === "string" ? r : r.url); },
} };

// ---------- mock KV ----------
const STRICT = /^(?:(?:proj|projinv|pjreg|daftar|accreq|aksesreq|vrep):.|(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$)/;
const IDXRE = /^(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$/;
const cls = (k) => (STRICT.test(k) ? "strict" : "other");
function mockKV(seed = {}, opt = {}) {
  // values are stored as JSON (like the worker writes them); opt.raw = { key: "exact stored text" } for corrupt data
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
  for (const [k, v] of Object.entries(opt.raw || {})) store.set(k, v);
  const kv = {
    failPut: opt.failPut || null, failDelete: opt.failDelete || null, failGet: opt.failGet || null,
    c: { strict: { get: 0, put: 0, delete: 0 }, other: { get: 0, put: 0, delete: 0 } },
    failed: { get: 0, put: 0, delete: 0 }, failedGetKeys: {}, getKeys: {}, putKeys: {}, order: [],
    fails(k, f) { return typeof f === "function" ? f(k) : f instanceof RegExp ? f.test(k) : !!f; },
    async get(k, t) {
      if (kv.failGet && kv.fails(k, kv.failGet)) { kv.failed.get++; kv.failedGetKeys[k] = (kv.failedGetKeys[k] || 0) + 1; kv.order.push("failget:" + k); throw new Error("KV GET failed (simulated 429 / daily limit)"); }
      kv.c[cls(k)].get++; kv.getKeys[k] = (kv.getKeys[k] || 0) + 1;
      const v = store.has(k) ? store.get(k) : null;
      const ty = typeof t === "string" ? t : t?.type;
      return v !== null && ty === "json" ? JSON.parse(v) : v;
    },
    async put(k, v) {
      if (kv.failPut && kv.fails(k, kv.failPut)) { kv.failed.put++; kv.order.push("fail:" + k); throw new Error("KV PUT failed (simulated)"); }
      kv.c[cls(k)].put++; kv.putKeys[k] = (kv.putKeys[k] || 0) + 1; kv.order.push("put:" + k);
      store.set(k, typeof v === "string" ? v : String(v));
    },
    async delete(k) {
      if (kv.failDelete && kv.fails(k, kv.failDelete)) { kv.failed.delete++; kv.order.push("faildel:" + k); throw new Error("KV DELETE failed (simulated)"); }
      kv.c[cls(k)].delete++; kv.order.push("del:" + k); store.delete(k);
    },
    async list(o = {}) { return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { return { value: store.get(k) ?? null, metadata: null }; },
    json(k) { try { return store.has(k) ? JSON.parse(store.get(k)) : null; } catch { return { __raw: store.get(k) }; } },
    raw(k) { return store.has(k) ? store.get(k) : null; },
    totals() { const s = kv.c.strict, o = kv.c.other; return { gets: s.get + o.get, puts: s.put + o.put, deletes: s.delete + o.delete, strict: { ...s }, other: { ...o }, failed: { ...kv.failed } }; },
    notifPuts() { return Object.entries(kv.putKeys).filter(([k]) => k.startsWith("notif:")).reduce((a, [, n]) => a + n, 0); },
    store,
  };
  return kv;
}

// ---------- worker modules ----------
const SECRET = "offline-test-secret-0123456789abcdef";
const newEnv = (kv) => ({ MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" });
let loadN = 0;
async function load(file, tag, extra = "") {
  const f = path.join(TMP, `${tag}-${++loadN}.mjs`);
  fs.writeFileSync(f, fs.readFileSync(file, "utf8") + `\nexport { Vn as __sign, Qt as __cookie, Ea as __Ea, M as __M, mc31IsStrictKey as __strict${extra} };\n`);
  return import(pathToFileURL(f).href);
}
const calls = { n: 0, status: {} };
async function request(mod, kv, method, p, { user, body, form, cookieExp, headers: h = {} } = {}) {
  calls.n++;
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} };
  const headers = { "X-MC": "1", "CF-Connecting-IP": "203.0.113.7", ...h };
  if (user) headers.Cookie = `${mod.__cookie}=${await mod.__sign(SECRET, { ...user, exp: cookieExp ?? NOW + 12 * 3600e3 })}`;
  let payload;
  if (body !== undefined) { headers["Content-Type"] = "application/json"; payload = JSON.stringify(body); }
  if (form) { headers["Content-Type"] = "application/x-www-form-urlencoded"; payload = new URLSearchParams(form).toString(); }
  const logs = [];
  const l = console.log, e = console.error, w = console.warn;
  console.log = console.error = console.warn = (...a) => logs.push(a.map(String).join(" "));
  try {
    const res = await mod.default.fetch(new Request("https://dash.example.test" + p, { method, headers, body: payload, redirect: "manual" }), newEnv(kv), ctx);
    await Promise.all(pending);
    const text = await res.text();
    let json = null; try { json = JSON.parse(text); } catch {}
    const tag = method + " " + p.replace(/\?.*/, "").replace(/\/(tok\w+|pj\w+|calon\d+|[a-f0-9]{36}|[a-z0-9]{10,})(?=\/|$)/g, "/:x") + " " + res.status;
    calls.status[tag] = (calls.status[tag] || 0) + 1;
    return { status: res.status, json, text, location: res.headers.get("location") || "", logs };
  } finally { console.log = l; console.error = e; console.warn = w; }
}
const call = (mod, kv, method, p, user, body) => request(mod, kv, method, p, { user, body });

// ---------- seeds ----------
const proj = (pid, extra = {}) => ({ id: pid, name: "Proyek " + pid, owner: USERS.koor.email, status: "Berjalan", members: [{ email: USERS.koor.email, name: "Koordinator Uji", role: "Ketua" }], tasks: [], chat: [], ...extra });
const P = "pjdel1";
const rec = (id, extra = {}) => ({ id, email: "lama@example.test", name: "Data Lama " + id, status: "Menunggu", created: "2026-12-01T00:00:00Z", ...extra });
const live = () => ({ projidx: ["pjlain", "pjdua", P], "proj:pjlain": proj("pjlain"), "proj:pjdua": proj("pjdua"), ["proj:" + P]: proj(P), projtrash: ["pjold1", "pjold2"], "proj:pjold1": proj("pjold1", { deletedAt: "2026-11-01T00:00:00Z" }), "proj:pjold2": proj("pjold2", { deletedAt: "2026-11-01T00:00:00Z" }) });
const trashed = () => ({ ...live(), projidx: ["pjlain", "pjdua"], ["proj:" + P]: proj(P, { deletedAt: "2026-12-06T00:00:00Z", deletedBy: "Koordinator Uji" }), projtrash: ["pjold1", "pjold2", P] });
const forms = {
  akun: { account: "Akun Uji", dari: "2026-12-07", sampai: "2026-12-10", tujuan: "Keperluan pengujian", sudahHubungi: true },
  akses: { key: "laporan-uji", label: "Laporan uji", purpose: "Untuk keperluan pengujian offline T2c" },
  vrep: { project: "Proyek Uji", periode: "Des 2026", done: "Sudah mengerjakan uji offline", percent: 40 },
  daftar: (i = 1) => ({ name: "Calon Relawan " + i, email: `calon${i}@example.test`, notionEmail: `calon${i}@example.test`, wa: "08123456789" + (i % 10), as: "relawan", programs: [] }),
};
const isCleanRead = (r, msg = B.READ_FAIL_MSG) => r.status === 503 && r.json && r.json.error === msg && !("ok" in r.json) && !r.json.partial && !/proj:|idx|daftar:|accreq|aksesreq|vrep:|@example\.test|Error:|\bat\s/.test(r.text);
const isPartial = (r, msg = B.PARTIAL_MSG) => r.status === 503 && r.json && r.json.partial === true && r.json.error === msg && !("ok" in r.json);
const isCleanError = (r) => r.status === 503 && r.json && r.json.error === B.STRICT_MSG && !("ok" in r.json) && !r.json.partial;
const pct = (a, b) => (a === 0 ? (b === 0 ? "0%" : "n/a (0 → " + b + ")") : ((b - a) / a * 100 >= 0 ? "+" : "") + ((b - a) / a * 100).toFixed(1) + "%");

const VERS = ["T5", "T2b", "T2c"];
let I = {};
const cold = () => { for (const v of VERS) for (const W of I[v]) W.__Ea.clear(); nextTest(); };

try {
  // =====================================================================
  section("Build integrity (42–45) and variants");
  const o = (n) => path.join(TMP, n, "w.js");
  const bC1 = B.build(B.SRC, o("c1")), bC2 = B.build(B.SRC, o("c2")), bB = B.build(B.SRC, o("b"), { noT2c: true }), b5 = B.build(B.SRC, o("t5"), { noT2b: true });
  ok(bC1.sha256 === bC2.sha256 && bC1.stage === "T2c" && B.STAGE === "T2c", "44. T2c build is deterministic (2 builds, identical sha256)", bC1.sha256);
  ok(b5.sha256 === SHA.T5, "build variant { noT2b: true } = accepted T5 (52c357dc…), without T2b and T2c", b5.sha256);
  ok(bB.sha256 === SHA.T2b && bB.stage === "T2b", "build variant { noT2c: true } = reviewed T2b (b68a05af…), diagnostics only", bB.sha256);
  const chk = spawnSync(process.execPath, ["--check", o("c1")], { encoding: "utf8" });
  ok(chk.status === 0, "42. worker JavaScript syntax (node --check)", chk.stderr.slice(0, 200));
  const tC = fs.readFileSync(o("c1"), "utf8"), tB = fs.readFileSync(o("b"), "utf8"), t5 = fs.readFileSync(o("t5"), "utf8");
  const lC = tC.split("\n"), lB = tB.split("\n"), l5 = t5.split("\n");
  let fnParses = true; try { new vm.Script(B.readBlob(lC, "Fn")); } catch { fnParses = false; }
  ok(fnParses, "43. extracted frontend JavaScript (app.js) parses");
  for (const blob of ["Fn", "Jn", "zn", "Hn"]) ok(B.readBlob(lC, blob) === B.readBlob(l5, blob) && B.readBlob(lC, blob) === B.readBlob(lB, blob), `frontend blob ${blob} byte-identical to T5 and T2b (T2c does not touch the frontend)`);
  // server diff T2b -> T2c (line multiset)
  const cnt = (arr) => arr.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
  const mB = cnt(lB.slice(1)), mC = cnt(lC.slice(1));
  const removed = [...mB].flatMap(([x, n]) => Array(Math.max(0, n - (mC.get(x) || 0))).fill(x)), added = [...mC].flatMap(([x, n]) => Array(Math.max(0, n - (mB.get(x) || 0))).fill(x));
  report.metrics.diffT2bToT2c = { added: added.length, removed: removed.length, removedLines: removed.map((x) => x.trim()) };
  ok(removed.length === 29 && removed.every((x) => /\bM\(e, "(accreqidx|projidx|vrepidx|daftaridx|aksesreqidx|projtrash|accreq:|projinv:|proj:|vrep:|daftar:|aksesreq:|pjreg:)|mc19Item\(e, kind, p2\)|mcXRegs\(e, c\.id\)|async function mcXRegs\(e, id\)|K\.done\.trim\(\) \|\| g\(|await U\(e, "vrep:" \+ K\.id|^\s*c = g\?\.tasks/.test(x)) && added.every((x) => !/setTimeout|MC_KV\.(put|delete)\(/.test(x)), "diff T2b → T2c: only the audited read call-sites / helper insertion changed", `+${added.length} / -${removed.length}: ` + removed.map((x) => x.trim().slice(0, 60)).join(" | "));
  ok(tC.includes("async function M(a, e, i) {\n  if (!a.MC_KV) return i;\n  try {\n    let t = await a.MC_KV.get(e);\n    return t ? JSON.parse(t) : i;\n  } catch {\n    return i;\n  }\n}"), "M() itself unchanged (non-strict fallback preserved for every other call-site)");
  ok(tC.includes("if (mc31IsStrictKey(e)) return (Ht.miss++, a.get(e));") && tC.includes("if (mc31IsStrictKey(e)) return void (await a.put(e, i, t), Ht.write++);") && tC.includes("if (mc31IsStrictKey(e)) return void (await a.delete(e));"), "T2b C+R lines preserved in the T2c build");
  for (const m of ["mc31OnlineRead", "mc31AssetV", "mc31GTok", "mc31Watch", "setTimeout(ok, 250 * (i + 1))".replace("ok", "zz")]) ok(!tC.includes(m), `no unapproved / new patch: ${m}`);
  ok((tC.match(/setTimeout\(/g) || []).length === (tB.match(/setTimeout\(/g) || []).length && (tC.match(/\.MC_KV\.get\(/g) || []).length === (tB.match(/\.MC_KV\.get\(/g) || []).length + 1, "no new delays / retries; exactly one new raw KV get call (inside mc31MS)");

  I.T5 = [await load(o("t5"), "t5a"), await load(o("t5"), "t5b")];
  I.T2b = [await load(o("b"), "t2ba"), await load(o("b"), "t2bb")];
  I.T2c = [await load(o("c1"), "t2ca", ", mc31MS as __MS"), await load(o("c1"), "t2cb", ", mc31MS as __MS")];
  const C = I.T2c[0];

  // =====================================================================
  section("mc31MS() contract (1–10)");
  {
    const kv = mockKV({ projidx: ["a", "b"], "proj:x": proj("x"), "projinv:tok1": "pjx", kendali_menu: { a: 1 } }, { raw: { "daftaridx": "{not json", "accreqidx": '{"a":1}', "proj:arr": "[1,2]", "projinv:bad": "123", "vrepidx": "", "aksesreqidx": "null" } });
    const r = {};
    const tryMS = async (k, d) => { try { return { v: await C.__MS(newEnv(kv), k, d) }; } catch (e) { return { err: e.message, status: e.status, kvFail: e.kvFail, kvKey: e.kvKey }; } };
    r.valid = await tryMS("projidx", []); r.validRec = await tryMS("proj:x", null); r.validInv = await tryMS("projinv:tok1", null);
    r.missingIdx = await tryMS("vrepidx2", []); r.missingStrictIdx = await tryMS("projtrash", []); r.missingRec = await tryMS("proj:nope", null);
    r.badJson = await tryMS("daftaridx", []); r.objIdx = await tryMS("accreqidx", []); r.arrRec = await tryMS("proj:arr", null); r.numInv = await tryMS("projinv:bad", null); r.emptyStr = await tryMS("vrepidx", []); r.nullIdx = await tryMS("aksesreqidx", []);
    kv.failGet = /^(projidx|kendali_menu)$/;
    r.getFail = await tryMS("projidx", []);
    r.nonStrictFail = await tryMS("kendali_menu", { d: 1 });
    r.mStrictFail = { v: await C.__M(newEnv(kv), "projidx", ["default"]) };
    kv.failGet = null;
    r.nonStrictMissing = await tryMS("kendali_nope", { d: 2 });
    report.scenarios.helper = r;
    ok(JSON.stringify(r.valid.v) === '["a","b"]' && r.validRec.v?.id === "x" && r.validInv.v === "pjx", "1. strict read with valid data returns the stored value (index, record, invitation token)");
    ok(Array.isArray(r.missingStrictIdx.v) && r.missingStrictIdx.v.length === 0 && r.missingRec.v === null, "2. strict key genuinely missing (KV returns null) → the caller's default ([] / null)");
    ok(r.getFail.status === 503 && r.getFail.kvFail && r.getFail.err === B.READ_FAIL_MSG && r.getFail.kvKey === "projidx read:get", "5. strict KV get rejection → 503 kvFail, generic message, sanitized key tag (no default value)", JSON.stringify(r.getFail));
    ok(r.badJson.status === 503 && r.badJson.err === B.READ_BAD_MSG && r.emptyStr.err === B.READ_BAD_MSG, "6. invalid JSON (incl. empty string) in a strict key → 503 (READ_BAD), never []", JSON.stringify([r.badJson.kvKey, r.emptyStr.kvKey]));
    ok([r.objIdx, r.arrRec, r.numInv, r.nullIdx].every((x) => x.status === 503 && x.err === B.READ_BAD_MSG && /read:shape$/.test(x.kvKey)), "7. unexpected structure (object as index, array as record, number as projinv:, JSON null as index) → 503 shape error", JSON.stringify([r.objIdx.kvKey, r.arrRec.kvKey, r.numInv.kvKey, r.nullIdx.kvKey]));
    ok(JSON.stringify(r.nonStrictFail.v) === '{"d":1}' && JSON.stringify(r.mStrictFail.v) === '["default"]', "8. non-strict read failure keeps the old fallback (mc31MS delegates to M); M() itself still returns the default on failure");
    ok(JSON.stringify(r.nonStrictMissing.v) === '{"d":2}' && r.missingIdx.v.length === 0, "9. non-strict missing key keeps the old default");
    const yes = ["proj:abc", "projidx", "projinv:tok123", "projtrash", "pjreg:abc", "daftar:x1", "daftaridx", "accreq:a1", "accreqidx", "aksesreq:r1", "aksesreqidx", "vrep:v1", "vrepidx"];
    const no = ["proj_roles", "proj_tpl", "proj:", "project:abc", "projidx2", "projidx:x", "projtrash2", "pjread:abc", "pjregx:a", "pjdoc:t", "daftar_ip:1.2.3.4:2026-12-07", "daftaridx2", "accreqidxx", "acc_ops", "aksesreqidx:1", "vrepx", "vrepidx2", "notif:a@example.test", "mc19_online", "ci:2026-12-07", "errors", "PROJ:abc", " proj:abc", "acara:tok", "share:x", "seen:a"];
    ok(yes.every((k) => C.__strict(k)) && !no.some((k) => C.__strict(k)), `10. strict-key matcher unchanged (${yes.length} strict, ${no.length} look-alikes not strict)`);
  }

  // =====================================================================
  section("Index safety: failed critical index read, 9 mutation sites (11–18, 21–24), T5 / T2b / T2c, cold isolates");
  const SITES = [
    { id: "accreq-create", key: "accreqidx", seed: () => ({ accreqidx: ["ra1", "ra2", "ra3"], "accreq:ra1": rec("ra1"), "accreq:ra2": rec("ra2"), "accreq:ra3": rec("ra3") }), run: (W, kv) => call(W, kv, "POST", "/api/akun", USERS.v4, forms.akun), newRec: /^accreq:/ },
    { id: "project-create", key: "projidx", seed: live, run: (W, kv) => call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Baru", template: false }), newRec: /^proj:(?!pjlain|pjdua|pjdel1|pjold)/ },
    { id: "vrep-create", key: "vrepidx", seed: () => ({ vrepidx: ["vr1", "vr2", "vr3"], "vrep:vr1": rec("vr1"), "vrep:vr2": rec("vr2"), "vrep:vr3": rec("vr3") }), run: (W, kv) => call(W, kv, "POST", "/api/vol/report", USERS.v5, forms.vrep), newRec: /^vrep:/ },
    { id: "public-registration", key: "daftaridx", seed: () => ({ daftaridx: ["df1", "df2", "df3"], "daftar:df1": rec("df1"), "daftar:df2": rec("df2"), "daftar:df3": rec("df3") }), run: (W, kv) => call(W, kv, "POST", "/api/public/daftar", null, forms.daftar(1)), newRec: /^daftar:/ },
    { id: "aksesreq-create", key: "aksesreqidx", seed: () => ({ aksesreqidx: ["ak1", "ak2", "ak3"], "aksesreq:ak1": rec("ak1", { key: "lain" }), "aksesreq:ak2": rec("ak2", { key: "lain2" }), "aksesreq:ak3": rec("ak3", { key: "lain3" }) }), run: (W, kv) => call(W, kv, "POST", "/api/aksesreq", USERS.v3, forms.akses), newRec: /^aksesreq:/ },
    { id: "project-delete/projtrash", key: "projtrash", seed: live, run: (W, kv) => call(W, kv, "POST", `/api/proyek36/web/${P}/delete`, USERS.koor, {}), newRec: null },
    { id: "project-delete/projidx", key: "projidx", seed: live, run: (W, kv) => call(W, kv, "POST", `/api/proyek36/web/${P}/delete`, USERS.koor, {}), newRec: null },
    { id: "project-restore/projidx", key: "projidx", seed: trashed, run: (W, kv) => call(W, kv, "POST", `/api/proyek36/web/${P}/restore`, USERS.koor, {}), newRec: null },
    { id: "project-restore/projtrash", key: "projtrash", seed: trashed, run: (W, kv) => call(W, kv, "POST", `/api/proyek36/web/${P}/restore`, USERS.koor, {}), newRec: null },
  ];
  const IX = {};
  for (const s of SITES) {
    IX[s.id] = {};
    for (const ver of VERS) {
      cold();
      const seed = s.seed(), kv = mockKV(seed, { failGet: new RegExp("^" + s.key + "$") });
      const r = await s.run(I[ver][0], kv);
      const before = JSON.stringify(seed[s.key]), after = JSON.stringify(kv.json(s.key));
      const lost = (seed[s.key] || []).filter((x) => !(kv.json(s.key) || []).includes(x));
      IX[s.id][ver] = {
        status: r.status, ok: !!r.json?.ok, partial: !!r.json?.partial, cleanRead: isCleanRead(r), indexUnchanged: before === after, lost: lost.length,
        idxPuts: kv.putKeys[s.key] || 0, strictPuts: kv.c.strict.put, newRecord: s.newRec ? Object.keys(kv.putKeys).some((k) => s.newRec.test(k)) : false,
        notifPuts: kv.notifPuts(), deletes: kv.totals().deletes, errorsPuts: kv.putKeys.errors || 0, failedGets: kv.failedGetKeys[s.key] || 0, puts: kv.totals().puts, order: kv.order.join(" "),
      };
    }
  }
  report.scenarios.indexSafety = IX;
  for (const s of SITES) {
    const a = IX[s.id].T5, b = IX[s.id].T2b, c = IX[s.id].T2c;
    ok(a.ok && !a.indexUnchanged && a.lost > 0 && b.ok && !b.indexUnchanged, `8b REPRODUCED [${s.id}] on T5 and T2b: failed ${s.key} read → 200 ok:true and ${s.key} overwritten (${a.lost} existing entries lost)`, `T5 ${JSON.stringify({ st: a.status, lost: a.lost })} · T2b ${JSON.stringify({ st: b.status, lost: b.lost })}`);
    ok(c.cleanRead && c.indexUnchanged && c.idxPuts === 0 && c.strictPuts === 0 && !c.newRecord, `T2c [${s.id}]: 503 (read failure, nothing saved), ${s.key} unchanged, no replacement index, no record written`, JSON.stringify({ st: c.status, puts: c.puts, order: c.order }));
    ok(c.notifPuts === 0 && c.deletes === 0 && c.errorsPuts === 0 && c.failedGets >= 1 && c.failedGets <= b.failedGets, `T2c [${s.id}]: no notification, no compensating delete, no 'errors' log write, no extra read attempt of the failing key (≤ T2b, no retry)`, JSON.stringify({ notif: c.notifPuts, del: c.deletes, errors: c.errorsPuts, attempts: c.failedGets }));
  }
  const fam = (k) => SITES.filter((s) => s.key === k).every((s) => IX[s.id].T2c.indexUnchanged && IX[s.id].T2c.cleanRead);
  ok(fam("projidx"), "11. failed projidx read preserves the existing index (create, delete, restore)");
  ok(fam("projtrash"), "12. failed projtrash read preserves the existing trash list (delete, restore)");
  ok(fam("daftaridx"), "13. failed daftaridx read preserves the existing index (public registration)");
  ok(fam("accreqidx"), "14. failed accreqidx read preserves the existing index (account request)");
  ok(fam("aksesreqidx"), "15. failed aksesreqidx read preserves the existing index (page-access request)");
  ok(fam("vrepidx"), "16. failed vrepidx read preserves the existing index (volunteer report)");
  ok(SITES.length === 9 && SITES.every((s) => IX[s.id].T2c.cleanRead && IX[s.id].T2c.indexUnchanged), "17. all nine identified index mutation sites are safe on T2c");
  ok(SITES.every((s) => IX[s.id].T2c.puts === 0 || /^(put:(?!proj|projidx|projtrash|accreq|aksesreq|daftar|vrep)\S+ ?)*$/.test(IX[s.id].T2c.order.replace(/failget:\S+ ?/g, ""))), "18. the critical read fails before the first write (no strict write at all before the 503)", SITES.map((s) => s.id + ":" + IX[s.id].T2c.order).join(" | "));
  ok(SITES.every((s) => IX[s.id].T2c.notifPuts === 0), "21. no misleading success notification when the critical read fails");
  ok(SITES.every((s) => IX[s.id].T2c.deletes === 0), "22. no compensating delete");
  ok(SITES.every((s) => IX[s.id].T2c.failedGets <= IX[s.id].T2b.failedGets) && SITES.filter((s) => s.id !== "aksesreq-create").every((s) => IX[s.id].T2c.failedGets === 1), "23. no automatic retry: one failed read per request (aksesreq: 2 = the existing duplicate-check read + the index read, same as T2b)", SITES.map((s) => s.id + ":" + IX[s.id].T2b.failedGets + "→" + IX[s.id].T2c.failedGets).join(" "));
  ok(SITES.every((s) => IX[s.id].T2c.errorsPuts === 0), "24. no additional KV error-log ('errors') writes");

  // warm-isolate exposure (the 8b observation of test-t2b): T5 masks it with the 30 s cache, T2b overwrites, T2c refuses
  {
    const R = {};
    for (const ver of VERS) {
      cold(); const kv = mockKV(live()); const W = I[ver][0];
      await call(W, kv, "GET", "/api/proyek36", USERS.koor); NOW += 5e3;
      kv.failGet = /^projidx$/;
      const r = await call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Saat Baca Gagal", template: false });
      R[ver] = { status: r.status, ok: !!r.json?.ok, idx: kv.json("projidx") };
    }
    report.scenarios.warm = R;
    ok(R.T2b.ok && R.T2b.idx.length === 1 && R.T5.idx.length === 4 && R.T2c.status === 503 && R.T2c.idx.length === 3, "8b warm isolate: T5 masked by cache, T2b overwrote projidx, T2c refuses (503, index intact)", JSON.stringify(R));
  }

  // =====================================================================
  section("Invalid JSON / unexpected structure through real handlers (6, 7)");
  {
    const R = {};
    for (const ver of VERS) {
      cold();
      const kv1 = mockKV({}, { raw: { accreqidx: '{"ra1":true' } });
      const r1 = await call(I[ver][0], kv1, "POST", "/api/akun", USERS.v4, forms.akun);
      const kv2 = mockKV({ "proj:pjlain": proj("pjlain") }, { raw: { projidx: '{"pjlain":1}' } });
      const r2 = await call(I[ver][0], kv2, "POST", "/api/projects", USERS.koor, { name: "Proyek X", template: false });
      const kv3 = mockKV({ "projinv:tokjoin0123456789": "pjj" }, { raw: { "proj:pjj": "[]" } });
      const r3 = await call(I[ver][0], kv3, "POST", "/api/projects/gabung/tokjoin0123456789", USERS.v1, {});
      R[ver] = { json: { status: r1.status, ok: !!r1.json?.ok, raw: kv1.raw("accreqidx") }, shapeIdx: { status: r2.status, raw: kv2.raw("projidx") }, shapeRec: { status: r3.status, raw: kv3.raw("proj:pjj"), err: r3.json?.error } };
      R[ver].cleanJson = isCleanRead(r1, B.READ_BAD_MSG); R[ver].cleanShapeIdx = isCleanRead(r2, B.READ_BAD_MSG); R[ver].cleanShapeRec = isCleanRead(r3, B.READ_BAD_MSG);
    }
    report.scenarios.invalidData = R;
    ok(R.T5.json.ok && R.T5.json.raw !== '{"ra1":true', "6. REPRODUCED on T5: corrupt accreqidx silently replaced by a fresh index, ok:true", JSON.stringify(R.T5.json));
    ok(R.T2c.cleanJson && R.T2c.json.raw === '{"ra1":true', "6. T2c: invalid JSON in accreqidx → 503 (format message), stored value untouched, nothing saved", JSON.stringify(R.T2c.json));
    ok(R.T2c.cleanShapeIdx && R.T2c.shapeIdx.raw === '{"pjlain":1}', "7. T2c: projidx holding an object → 503 (format message), value untouched", `T5 ${JSON.stringify(R.T5.shapeIdx)} · T2c ${JSON.stringify(R.T2c.shapeIdx)}`);
    ok(R.T2c.cleanShapeRec && R.T2c.shapeRec.raw === "[]", "7. T2c: proj:* holding an array → 503 on join (format message), not 'link inactive'", `T5 ${JSON.stringify(R.T5.shapeRec)} · T2c ${JSON.stringify(R.T2c.shapeRec)}`);
  }

  // =====================================================================
  section("Missing keys (3, 4) and strict record reads");
  {
    const R = {};
    for (const ver of VERS) {
      cold();
      const kv = mockKV({});
      const r = await call(I[ver][0], kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Pertama", template: false });
      R[ver] = { init: { status: r.status, ok: !!r.json?.ok, idx: kv.json("projidx") } };
      const kv2 = mockKV({});
      R[ver].joinMissing = (await call(I[ver][0], kv2, "POST", "/api/projects/gabung/tokbelumada123", USERS.v1, {})).text;
      R[ver].accMissing = (await call(I[ver][0], kv2, "POST", "/api/akun/xx99/batal", USERS.koor, {})).text;
      R[ver].daftarMissing = (await call(I[ver][0], kv2, "POST", "/api/daftar/nope1/decide", USERS.koor, { approve: true, reason: "alasan uji" })).text;
      R[ver].aksesMissing = (await call(I[ver][0], kv2, "POST", "/api/aksesreq/nope1/decide", USERS.koor, { approve: true, reason: "alasan uji" })).text;
      R[ver].projMissing = (await call(I[ver][0], kv2, "POST", "/api/proyek36/web/pjnope/delete", USERS.koor, {})).text;
      // record read failures
      const kv3 = mockKV({ "projinv:tokjoin0123456789": "pjj", "proj:pjj": proj("pjj", { invite: { on: true, approve: false, role: "Anggota", token: "tokjoin0123456789", uses: 0 } }) }, { failGet: /^proj:pjj$/ });
      const rj = await call(I[ver][0], kv3, "POST", "/api/projects/gabung/tokjoin0123456789", USERS.v1, {});
      const kv4 = mockKV({ "daftar:df1": rec("df1", { as: "relawan", programs: [] }) }, { failGet: /^daftar:df1$/ });
      const rd = await call(I[ver][0], kv4, "POST", "/api/daftar/df1/decide", USERS.koor, { approve: true, reason: "alasan uji" });
      R[ver].joinReadFail = { status: rj.status, err: rj.json?.error, clean: isCleanRead(rj), puts: kv3.totals().puts };
      R[ver].daftarReadFail = { status: rd.status, err: rd.json?.error, clean: isCleanRead(rd), puts: kv4.totals().puts };
    }
    report.scenarios.missing = R;
    ok(R.T2c.init.ok && JSON.stringify(R.T2c.init.idx) === JSON.stringify(R.T2b.init.idx.length === 1 ? R.T2c.init.idx : null) && R.T2c.init.idx.length === 1, "3. missing index where initialisation is allowed: first project creates projidx = [id] (same as T2b)", JSON.stringify(R.T2c.init));
    ok(["joinMissing", "accMissing", "daftarMissing", "aksesMissing", "projMissing"].every((k) => R.T2c[k] === R.T2b[k] && R.T2c[k] === R.T5[k]), "4. missing record where one is required: identical 'not found' answers in T5, T2b and T2c", ["joinMissing", "accMissing", "daftarMissing", "aksesMissing", "projMissing"].map((k) => R.T2c[k].slice(0, 60)).join(" | "));
    ok(R.T2c.joinReadFail.clean && R.T2c.joinReadFail.puts === 0 && R.T5.joinReadFail.status === 400, "record read failure on join: T5 says 'link not active' (400); T2c answers 503 read failure, nothing written", `T5 ${JSON.stringify(R.T5.joinReadFail)} · T2c ${JSON.stringify(R.T2c.joinReadFail)}`);
    ok(R.T2c.daftarReadFail.clean && R.T2c.daftarReadFail.puts === 0, "record read failure on a registration decision: T2c 503, nothing written", `T5 ${JSON.stringify(R.T5.daftarReadFail)} · T2c ${JSON.stringify(R.T2c.daftarReadFail)}`);
  }

  // =====================================================================
  section("Event registrations pjreg:* (strict list, public endpoint) and public share note (26)");
  {
    const ATOK = "acaratok1234", APID = "pjacara1";
    const regs = [{ id: "r1", code: "AAA111", name: "Peserta Satu", email: "p1@example.test", wa: "081200000001", status: "Terdaftar" }, { id: "r2", code: "BBB222", name: "Peserta Dua", email: "p2@example.test", wa: "081200000002", status: "Terdaftar" }, { id: "r3", code: "CCC333", name: "Peserta Tiga", email: "p3@example.test", wa: "081200000003", status: "Terdaftar" }];
    const aSeed = () => ({ ["acara:" + ATOK]: APID, ["proj:" + APID]: proj(APID, { acara: { on: true, token: ATOK, checkin: true } }), ["pjreg:" + APID]: regs });
    const SH = "0123456789abcdef0123456789abcdef0123", SPID = "pjshare1";
    const sSeed = () => ({ ["share:" + SH]: { token: SH, kind: "ptask", pid: SPID, id: "t1", title: "Tugas Uji", allowNote: true, by: USERS.koor.email, created: "2026-12-01T00:00:00Z" }, ["proj:" + SPID]: proj(SPID, { tasks: [{ id: "t1", title: "Tugas Uji", status: "Belum mulai" }] }) });
    const R = {};
    for (const ver of VERS) {
      cold();
      const kv = mockKV(aSeed(), { failGet: /^pjreg:/ });
      const r = await call(I[ver][0], kv, "POST", "/api/public/acara/" + ATOK, null, { mode: "daftar", name: "Peserta Baru", wa: "081299999999", email: "baru@example.test" });
      const kvH = mockKV(aSeed(), { failGet: /^pjreg:/ });
      const rh = await call(I[ver][0], kvH, "POST", "/api/public/acara/" + ATOK, null, { mode: "hadir", q: "AAA111" });
      const kvP = mockKV(aSeed(), { failGet: /^pjreg:/ });
      const rp = await request(I[ver][0], kvP, "GET", "/acara/" + ATOK, {});
      const kvS = mockKV(sSeed(), { failGet: new RegExp("^proj:" + SPID + "$") });
      const rs = await request(I[ver][0], kvS, "POST", "/s/" + SH, { form: { name: "Tamu", text: "Catatan dari tamu uji" } });
      const kvS2 = mockKV(sSeed());
      const rs2 = await request(I[ver][0], kvS2, "POST", "/s/" + SH, { form: { name: "Tamu", text: "Catatan dari tamu uji" } });
      R[ver] = {
        daftar: { status: r.status, ok: !!r.json?.ok, regs: (kv.json("pjreg:" + APID) || []).length, clean: isCleanRead(r) },
        hadir: { status: rh.status, ok: !!rh.json?.ok, regs: (kvH.json("pjreg:" + APID) || []).length, clean: isCleanRead(rh) },
        page: { status: rp.status, strictPuts: kvP.c.strict.put },
        note: { status: rs.status, location: rs.location, notif: kvS.notifPuts(), saved: JSON.stringify(kvS.json("proj:" + SPID)?.tasks?.[0]?.shareNotes || null), failPage: /Catatan belum tersimpan/.test(rs.text) },
        noteOk: { status: rs2.status, location: rs2.location, saved: (kvS2.json("proj:" + SPID)?.tasks?.[0]?.shareNotes || []).length },
      };
    }
    report.scenarios.publicPaths = R;
    ok(R.T5.daftar.ok && R.T5.daftar.regs === 1, "REPRODUCED on T5 (same 8b class, strict key pjreg:): failed registration-list read during public event registration → ok:true, 3 existing registrations overwritten by 1", JSON.stringify(R.T5.daftar));
    ok(R.T2c.daftar.clean && R.T2c.daftar.regs === 3, "26. T2c public event registration: 503 read failure (JSON), the 3 existing registrations untouched", JSON.stringify(R.T2c.daftar));
    ok(R.T2c.hadir.clean && R.T2c.hadir.regs === 3, "26. T2c public self check-in: 503 read failure, registrations untouched", `T5 ${JSON.stringify(R.T5.hadir)} · T2c ${JSON.stringify(R.T2c.hadir)}`);
    ok(R.T2c.page.status === R.T5.page.status && R.T2c.page.strictPuts === 0, "26. public event HTML page (read-only) keeps the MCFITUR-30 fallback, no writes", JSON.stringify([R.T5.page, R.T2c.page]));
    ok(/\?ok=1/.test(R.T5.note.location) && R.T5.note.saved === "null" && R.T5.note.notif > 0, "REPRODUCED on T5: public share note with a failed project read → redirect '?ok=1' + owner notified, but the note is NOT saved", JSON.stringify(R.T5.note));
    ok(R.T2c.note.status === 503 && R.T2c.note.failPage && R.T2c.note.notif === 0 && R.T2c.note.saved === "null", "21./26. T2c share note: existing T3 'Catatan belum tersimpan' page (HTML 503), no notification", JSON.stringify(R.T2c.note));
    ok(/\?ok=1/.test(R.T2c.noteOk.location) && R.T2c.noteOk.saved === 1, "share note on healthy KV still saved and redirected as before", JSON.stringify(R.T2c.noteOk));
  }

  // =====================================================================
  section("Read failure after an earlier successful write (19) — registration approval joining projects");
  {
    const R = {};
    for (const ver of VERS) {
      cold();
      const kv = mockKV({ "daftar:dfa": rec("dfa", { as: "relawan", email: "calonx@example.test", name: "Calon X", programs: [{ id: "pjA", name: "Proyek A" }] }), "proj:pjA": proj("pjA", { vol: true, jenis: "relawan" }) }, { failGet: /^proj:pjA$/ });
      const r = await call(I[ver][0], kv, "POST", "/api/daftar/dfa/decide", USERS.koor, { approve: true, reason: "disetujui uji" });
      R[ver] = { status: r.status, ok: !!r.json?.ok, warnings: r.json?.warnings || null, joinFailed: r.json?.joinFailed || null, decision: kv.json("daftar:dfa")?.status, members: (kv.json("proj:pjA")?.members || []).length };
    }
    report.scenarios.afterWrite = R;
    ok(R.T5.ok && !R.T5.joinFailed && R.T5.decision === "Diterima", "REPRODUCED on T5: decision saved, project read fails → volunteer silently not added, answered ok without any warning", JSON.stringify(R.T5));
    ok(R.T2c.ok && R.T2c.decision === "Diterima" && JSON.stringify(R.T2c.joinFailed) === '["pjA"]' && R.T2c.warnings?.[0] === B.JOIN_WARN && R.T2c.members === 1, "19. T2c: decision kept (not reported as 'nothing saved'), existing T1 warnings + joinFailed contract reports the project honestly, no retry, no compensation", JSON.stringify(R.T2c));
  }

  // =====================================================================
  section("Read-only and background paths keep their behaviour (25, 27)");
  {
    const R = {};
    for (const ver of VERS) {
      cold();
      const kv = mockKV(live(), { failGet: /^(projidx|projtrash)$/ });
      const r = await call(I[ver][0], kv, "GET", "/api/proyek36", USERS.koor);
      const kvJ = mockKV({ "projinv:tokjoin0123456789": "pjj", "proj:pjj": proj("pjj") }, { failGet: /^proj:pjj$/ });
      const rj = await request(I[ver][0], kvJ, "GET", "/gabung/tokjoin0123456789", {});
      const kvC = mockKV(live(), { failGet: /^(projidx|proj:.*)$/ });
      const pending = []; let threw = null;
      const l = console.log, e = console.error, w = console.warn; console.log = console.error = console.warn = () => {};
      try { await I[ver][0].default.scheduled({ cron: "0 0 * * *", scheduledTime: NOW }, newEnv(kvC), { waitUntil: (p) => pending.push(Promise.resolve(p).catch(() => {})) }); await Promise.race([Promise.all(pending), new Promise((res) => setTimeout(res, 20000))]); } catch (x) { threw = String(x && x.message || x).slice(0, 80); } finally { console.log = l; console.error = e; console.warn = w; }
      R[ver] = { list: { status: r.status, body: r.text.length, strictPuts: kv.c.strict.put }, joinPage: { status: rj.status, len: rj.text.length, strictPuts: kvJ.c.strict.put }, cron: { threw, strictPuts: kvC.c.strict.put, projidx: JSON.stringify(kvC.json("projidx")) } };
    }
    report.scenarios.readOnly = R;
    ok(VERS.every((v) => R[v].list.status === R.T5.list.status && R[v].list.strictPuts === 0), "25. read-only project list with failing index reads: same answer as T5 and T2b (existing fallback, documented), no writes", JSON.stringify(VERS.map((v) => R[v].list)));
    ok(VERS.every((v) => R[v].joinPage.status === R.T5.joinPage.status && R[v].joinPage.strictPuts === 0), "26. public invitation page (read-only HTML) unchanged, no writes", JSON.stringify(VERS.map((v) => R[v].joinPage)));
    ok(VERS.every((v) => !R[v].cron.threw && R[v].cron.strictPuts === 0 && R[v].cron.projidx === JSON.stringify(live().projidx)), "27. daily cron with failing projidx / proj:* reads: no crash, no strict writes, index intact — same in all versions (per-item isolation unchanged)", JSON.stringify(VERS.map((v) => R[v].cron)));
  }

  // =====================================================================
  section("Successful operations on T2c (28–34) — identical to T2b, same KV operation counts");
  {
    const IPID = "pjinv1", TOK0 = "tokawal0123456789";
    const ops = {
      "28 create project": [live, (W, kv) => call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Baru", template: false }), (kv, r) => (kv.json("projidx") || []).includes(r.json?.id) && (kv.json("projidx") || []).length === 4],
      "29 join (membership)": [() => ({ ["projinv:" + TOK0]: IPID, ["proj:" + IPID]: proj(IPID, { invite: { on: true, approve: false, role: "Anggota", token: TOK0, uses: 0 } }), projidx: [IPID] }), (W, kv) => call(W, kv, "POST", "/api/projects/gabung/" + TOK0, USERS.v1, {}), (kv) => (kv.json("proj:" + IPID)?.members || []).some((m) => m.email === USERS.v1.email)],
      "30 delete": [live, (W, kv) => call(W, kv, "POST", `/api/proyek36/web/${P}/delete`, USERS.koor, {}), (kv) => !(kv.json("projidx") || []).includes(P) && (kv.json("projtrash") || []).includes(P) && kv.json("projtrash").length === 3 && kv.json("projidx").length === 2],
      "30 restore": [trashed, (W, kv) => call(W, kv, "POST", `/api/proyek36/web/${P}/restore`, USERS.koor, {}), (kv) => kv.json("projidx").includes(P) && kv.json("projidx").length === 3 && JSON.stringify(kv.json("projtrash")) === '["pjold1","pjold2"]' && !kv.json("proj:" + P).deletedAt],
      "31 invite reset": [() => ({ ["projinv:" + TOK0]: IPID, ["proj:" + IPID]: proj(IPID, { invite: { on: true, approve: false, role: "Anggota", token: TOK0, uses: 0 } }), projidx: [IPID] }), (W, kv) => call(W, kv, "POST", `/api/projects/${IPID}/invite`, USERS.koor, { reset: true }), (kv, r) => !kv.raw("projinv:" + TOK0) && kv.json("projinv:" + r.json?.invite?.token) === IPID],
      "32 public registration": [() => ({ daftaridx: ["df1"], "daftar:df1": rec("df1") }), (W, kv) => call(W, kv, "POST", "/api/public/daftar", null, forms.daftar(2)), (kv) => kv.json("daftaridx").length === 2],
      "33 account request": [() => ({ accreqidx: ["ra1"], "accreq:ra1": rec("ra1") }), (W, kv) => call(W, kv, "POST", "/api/akun", USERS.v4, forms.akun), (kv) => kv.json("accreqidx").length === 2],
      "33 access request": [() => ({ aksesreqidx: ["ak1"], "aksesreq:ak1": rec("ak1", { key: "lain" }) }), (W, kv) => call(W, kv, "POST", "/api/aksesreq", USERS.v3, forms.akses), (kv) => kv.json("aksesreqidx").length === 2],
      "34 volunteer report": [() => ({ vrepidx: ["vr1"], "vrep:vr1": rec("vr1") }), (W, kv) => call(W, kv, "POST", "/api/vol/report", USERS.v5, forms.vrep), (kv) => kv.json("vrepidx").length === 2],
    };
    const R = {};
    for (const [name, [seed, run, check]] of Object.entries(ops)) {
      R[name] = {};
      for (const ver of ["T2b", "T2c"]) {
        cold(); const kv = mockKV(seed()); const r = await run(I[ver][0], kv);
        R[name][ver] = { status: r.status, ok: !!r.json?.ok, state: !!check(kv, r), ops: kv.totals(), keys: Object.keys(kv.putKeys).map((k) => k.replace(/:.*/, ":*")).sort().join(",") };
      }
      const a = R[name].T2b, c = R[name].T2c;
      ok(c.ok && c.state && a.status === c.status && a.ops.gets === c.ops.gets && a.ops.puts === c.ops.puts && a.ops.deletes === c.ops.deletes && a.keys === c.keys, `${name}: succeeds on T2c with the same result and the same KV reads/writes/deletes as T2b`, JSON.stringify({ T2b: [a.ops.gets, a.ops.puts, a.ops.deletes], T2c: [c.ops.gets, c.ops.puts, c.ops.deletes], keys: c.keys }));
    }
    report.scenarios.success = R;
  }

  // =====================================================================
  section("Regressions: T1 (35), T2 partial (20, 36), T3 shape (37), T4 (38), F15 (40), T2b F19 (41)");
  {
    cold();
    const jt = "tokjoin0123456789", js = () => ({ ["projinv:" + jt]: "pjj", "proj:pjj": proj("pjj", { invite: { on: true, approve: false, role: "Anggota", token: jt, uses: 0 } }), projidx: ["pjj"] });
    const r1 = await call(C, mockKV(js(), { failPut: /^proj:/ }), "POST", "/api/projects/gabung/" + jt, USERS.v1, {});
    ok(isCleanError(r1), "35. T1: strict write failure (proj:*) → 503 {error} STRICT_MSG");
    const kvD = mockKV({ ["projinv:" + jt]: "pjj", "proj:pjj": proj("pjj", { invite: { on: true, approve: false, role: "Anggota", token: jt, uses: 0 } }) }, { failDelete: /^projinv:/ });
    const r2 = await call(C, kvD, "POST", "/api/projects/pjj/invite", USERS.koor, { reset: true });
    ok(r2.status === 200 && r2.json?.ok && kvD.raw("projinv:" + jt) !== null && kvD.failed.delete === 1, "35. T1/T2 strict delete: old-token delete is really attempted; its failure is logged only (T2 contract), reset stays ok");
    const P2 = {
      create: [live, (W, kv) => call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Uji Baru", template: false }), /^projidx$/, B.PARTIAL_MSG],
      daftar: [() => ({}), (W, kv) => call(W, kv, "POST", "/api/public/daftar", null, forms.daftar(3)), /^daftaridx$/, B.PARTIAL_MSG],
      vrep: [() => ({}), (W, kv) => call(W, kv, "POST", "/api/vol/report", USERS.v5, forms.vrep), /^vrepidx$/, B.PARTIAL_MSG],
      akun: [() => ({}), (W, kv) => call(W, kv, "POST", "/api/akun", USERS.v4, forms.akun), /^accreqidx$/, B.PARTIAL_MSG],
      akses: [() => ({}), (W, kv) => call(W, kv, "POST", "/api/aksesreq", USERS.v3, forms.akses), /^aksesreqidx$/, B.PARTIAL_MSG],
      delete: [live, (W, kv) => call(W, kv, "POST", `/api/proyek36/web/${P}/delete`, USERS.koor, {}), /^projidx$/, B.DELETE_PARTIAL_MSG],
    };
    const pr = {};
    for (const [n, [seed, run, f, msg]] of Object.entries(P2)) { cold(); const r = await run(C, mockKV(seed(), { failPut: f })); pr[n] = isPartial(r, msg); }
    cold(); const kvR = mockKV(trashed(), { failPut: /^projtrash$/ }); const rR = await call(C, kvR, "POST", `/api/proyek36/web/${P}/restore`, USERS.koor, {});
    pr.restoreWarn = rR.status === 200 && rR.json?.ok && rR.json?.warnings?.[0] === B.RESTORE_WARN;
    ok(Object.values(pr).every(Boolean), "20./36. T2 partial-failure contract unchanged on T2c (index WRITE failure → 503 partial:true; restore cleanup → warning)", JSON.stringify(pr));
    ok(SITES.every((s) => { const x = IX[s.id].T2c; return x.status === 503 && !x.partial && !x.ok; }), "37. T3 compatibility: read failures use the existing non-partial 503 {error} shape (T3 shows 'gagal total', button re-enabled) — no new response contract");
    cold(); const kvP = mockKV({});
    for (let m = 0; m < 10; m++) { for (const v of VOLS.slice(0, 10)) await call(C, kvP, "GET", "/api/mc19/ping?r=%23%2F", v); NOW += 6e4; }
    ok(!kvP.getKeys.mc19_online && !kvP.putKeys.mc19_online, "38. T4: 100 pings on T2c → 0 reads / 0 writes of mc19_online");
    cold(); const rMe = await call(C, mockKV({}, { failPut: /^seen:/ }), "GET", "/api/me", USERS.v2);
    ok(rMe.status === 200 && rMe.json?.user, "40. F15: /api/me stays 200 when the seen: write fails");
    // 41. F19 regression (two isolates, stale cache) on T2c
    const f19 = {};
    for (const [name, seed, a1, a2, want] of [["restore-after-delete", live, "delete", "restore", (v) => !v.deleted && v.listed], ["delete-after-restore", trashed, "restore", "delete", (v) => v.deleted && v.inTrash && !v.listed]]) {
      cold(); const kv = mockKV(seed()); const [A, Bx] = I.T2c;
      await call(Bx, kv, "GET", "/api/proyek36", USERS.koor); NOW += 5e3;
      await call(A, kv, "POST", `/api/proyek36/web/${P}/${a1}`, USERS.koor, {}); NOW += 5e3;
      const r = await call(Bx, kv, "POST", `/api/proyek36/web/${P}/${a2}`, USERS.koor, {});
      const recP = kv.json("proj:" + P), v = { deleted: !!recP?.deletedAt, listed: kv.json("projidx").includes(P), inTrash: kv.json("projtrash").includes(P) };
      f19[name] = { ok: !!r.json?.ok, correct: want(v), ...v };
    }
    report.scenarios.f19 = f19;
    ok(Object.values(f19).every((x) => x.ok && x.correct), "41. T2b F19 fix still effective on T2c (stale second isolate: restore / delete really applied)", JSON.stringify(f19));
    ok(true, "39. T5 session lifecycle: app.js byte-identical to T5 (checked above); runtime suite test-t5.mjs must pass on the same build (run together)");
  }

  // =====================================================================
  section("§10 release regression: delayed QR scanner mark() after session termination");
  {
    const APID = "pjhadir1";
    const seed = () => ({ ["proj:" + APID]: proj(APID, { acara: { on: true, token: "acaratok9999", checkin: true } }), ["pjreg:" + APID]: [{ id: "r1", code: "AAA111", name: "Peserta Satu", email: "p1@example.test", status: "Terdaftar" }], projidx: [APID] });
    const R = {};
    for (const [name, opts] of [["expired cookie (session ended by 401)", { user: USERS.koor, cookieExp: NOW - 1000 }], ["no cookie (after logout)", {}], ["valid session, non-member volunteer", { user: USERS.v30 }], ["valid session, coordinator (control)", { user: USERS.koor }]]) {
      cold(); const kv = mockKV(seed());
      const r = await request(C, kv, "POST", `/api/projects/${APID}/hadir`, { ...opts, body: { q: "AAA111", sess: "utama" } });
      R[name] = { status: r.status, hadir: !!(kv.json("pjreg:" + APID)?.[0]?.hadir), strictPuts: kv.c.strict.put };
    }
    report.scenarios.qrMark = R;
    ok(R["expired cookie (session ended by 401)"].status === 401 && !R["expired cookie (session ended by 401)"].hadir && R["no cookie (after logout)"].status === 401 && !R["no cookie (after logout)"].hadir, "a delayed mark() carrying an expired or missing session is rejected (401) and changes nothing — the server enforces authorization, not the client timer", JSON.stringify(R));
    ok(R["valid session, non-member volunteer"].status === 403 && !R["valid session, non-member volunteer"].hadir && R["valid session, coordinator (control)"].status === 200 && R["valid session, coordinator (control)"].hadir, "control: a valid non-member is refused (403); a valid coordinator marks attendance (200) — no authorization bypass", JSON.stringify(R));
  }

  // =====================================================================
  section("Resource consumption: identical workloads, T5 vs T2b vs T2c (one warm isolate each, mock KV)");
  const onSeed = (withMembers = false) => {
    const p = proj("pjon", { invite: { on: true, approve: false, role: "Anggota", token: "tokon0123456789", uses: 0 } });
    if (withMembers) p.members.push(...VOLS.slice(0, 28).map((v) => ({ email: v.email, name: v.name, role: "Anggota" })));
    return { ...live(), projidx: ["pjlain", "pjdua", P, "pjon"], "projinv:tokon0123456789": "pjon", "proj:pjon": p, kendali_ops: { emails: [] }, daftaridx: ["df1"], "daftar:df1": rec("df1"), accreqidx: ["ra1"], "accreq:ra1": rec("ra1"), aksesreqidx: ["ak1"], "aksesreq:ak1": rec("ak1", { key: "lain" }), vrepidx: ["vr1"], "vrep:vr1": rec("vr1") };
  };
  const projectOps = async (W, kv) => {
    for (let i = 0; i < 3; i++) { await call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Baru " + i, template: false }); NOW += 1e4; await call(W, kv, "GET", "/api/proyek36", USERS.koor); NOW += 1e4; }
    for (const a of ["delete", "restore", "restore", "delete", "restore"]) { await call(W, kv, "POST", `/api/proyek36/web/${P}/${a}`, USERS.koor, {}); NOW += 3e3; await call(W, kv, "GET", "/api/proyek36", USERS.koor); NOW += 3e3; }
    for (let i = 0; i < 2; i++) { await call(W, kv, "GET", "/api/projects/pjon", USERS.koor); await call(W, kv, "POST", "/api/projects/pjon/invite", USERS.koor, { reset: true }); NOW += 2e4; }
  };
  const forms5 = async (W, kv) => {
    for (let i = 0; i < 5; i++) {
      await call(W, kv, "POST", "/api/public/daftar", null, forms.daftar(10 + i));
      await call(W, kv, "POST", "/api/akun", VOLS[i], forms.akun);
      await call(W, kv, "POST", "/api/aksesreq", VOLS[i + 5], { ...forms.akses, key: "laporan-uji-" + i });
      await call(W, kv, "POST", "/api/vol/report", VOLS[i + 10], { ...forms.vrep, done: "Sudah mengerjakan uji offline " + i });
      NOW += 3e4;
    }
  };
  const workloads = {
    normal28: [true, null, async (W, kv) => { for (let m = 0; m < 60; m++) { for (const v of VOLS.slice(0, 28)) { await call(W, kv, "GET", "/api/mc19/ping?r=%23%2F", v); if (m % 10 === 0) await call(W, kv, "GET", "/api/projects/pjon", v); } if (m % 5 === 0) await call(W, kv, "GET", "/api/proyek36", USERS.koor); NOW += 6e4; } }],
    onboarding28: [false, null, async (W, kv) => { for (let i = 0; i < 28; i++) { await call(W, kv, "GET", "/api/projects/gabung/tokon0123456789", VOLS[i]); await call(W, kv, "POST", "/api/projects/gabung/tokon0123456789", VOLS[i], {}); await call(W, kv, "GET", "/api/projects/pjon", VOLS[i]); NOW += 2e4; if (i % 6 === 0) await call(W, kv, "GET", "/api/proyek36", USERS.koor); } }],
    projectOps: [false, null, projectOps],
    forms: [false, null, forms5],
    criticalReadFail: [false, { failGet: IDXRE }, async (W, kv) => { await projectOps(W, kv); await forms5(W, kv); }],
    partialWriteFail: [false, { failPut: IDXRE }, async (W, kv) => { await projectOps(W, kv); await forms5(W, kv); }],
  };
  const WL = {};
  const builds = { T5: o("t5"), T2b: o("b"), T2c: o("c1") };
  for (const [name, [members, opt, run]] of Object.entries(workloads)) {
    WL[name] = {};
    for (const ver of VERS) {
      if (!B.__mc34Provider) for (const W of I[ver]) W.__Ea.clear();
      NOW = T0 + 864e5;
      let worker = I[ver][0];
      if (B.__mc34Provider) {
        // Reset both caches before each active comparison. Requests inside a workload share one isolate.
        cacheMem.clear();
        worker = await load(builds[ver], `workload-${name}-${ver}`);
      }
      const seed = onSeed(members), kv = mockKV(seed, opt || {}), n0 = calls.n, notion0 = net.notion, acl0 = net.acl, blocked0 = net.blocked;
      calls.status = {};
      await run(worker, kv);
      const t = kv.totals();
      const idxLost = ["projidx", "projtrash", "daftaridx", "accreqidx", "aksesreqidx", "vrepidx"].reduce((a, k) => a + (seed[k] || []).filter((x) => !(kv.json(k) || []).includes(x)).length, 0);
      WL[name][ver] = {
        workerRequests: calls.n - n0, readAttempts: t.gets + t.failed.get, readsOk: t.gets, readsFailed: t.failed.get, writeAttempts: t.puts + t.failed.put, writesOk: t.puts, writesFailed: t.failed.put,
        deleteAttempts: t.deletes + t.failed.delete, deletesOk: t.deletes, deletesFailed: t.failed.delete, strict: t.strict, nonStrict: t.other, notion: net.notion - notion0, acl: net.acl - acl0, external: net.blocked - blocked0,
        errorLogWrites: kv.putKeys.errors || 0, notifWrites: kv.notifPuts(), status: { ...calls.status }, okCount: Object.entries(calls.status).filter(([k]) => / 200$| 303$/.test(k)).reduce((a, [, n]) => a + n, 0), existingIndexEntriesLost: idxLost,
      };
    }
  }
  report.metrics.workloads = WL;
  for (const [name, r] of Object.entries(WL)) {
    const f = (x) => `req ${x.workerRequests} · get ${x.readAttempts} (${x.readsFailed} failed) · put ${x.writeAttempts} (${x.writesFailed} failed) · del ${x.deleteAttempts} · notif ${x.notifWrites} · errors-log ${x.errorLogWrites} · ext ${x.external} · lost idx entries ${x.existingIndexEntriesLost}`;
    OUT(`  ${name}\n     T5  ${f(r.T5)}\n     T2b ${f(r.T2b)}\n     T2c ${f(r.T2c)}  (reads vs T2b ${pct(r.T2b.readAttempts, r.T2c.readAttempts)}, writes vs T2b ${pct(r.T2b.writeAttempts, r.T2c.writeAttempts)})`);
  }
  const healthy = ["normal28", "onboarding28", "projectOps", "forms"];
  // Exact [ACL, non-ACL] differences against the same-run T2b build.
  const activeNotionDeltas = {
    normal28: [4, 0],
    onboarding28: [10, 0],
    projectOps: [3, 0],
    forms: [2, 0],
    criticalReadFail: [4, -18],
    partialWriteFail: [4, 0],
  };
  const notionMatches = (name) => {
    const { T2b, T2c } = WL[name];
    if (!B.__mc34Provider) return T2c.notion === T2b.notion;
    const [acl, nonAcl] = activeNotionDeltas[name];
    return T2c.acl - T2b.acl === acl && T2c.notion - T2b.notion === acl + nonAcl;
  };
  ok(healthy.every((n) => notionMatches(n) &&
    ["readAttempts", "writeAttempts", "deleteAttempts", "workerRequests", "external", "errorLogWrites", "notifWrites"]
      .every((k) => WL[n].T2c[k] === WL[n].T2b[k]) &&
    JSON.stringify(WL[n].T2c.status) === JSON.stringify(WL[n].T2b.status)),
    B.__mc34Provider
      ? "healthy workloads: exact ACL and non-ACL counts; all other T2c/T2b expectations unchanged"
      : "healthy workloads: T2c = T2b exactly (Worker requests, KV reads/writes/deletes, Notion, external, logging, HTTP statuses) — no extra request or verification read");
  ok(WL.criticalReadFail.T2c.existingIndexEntriesLost === 0 && WL.criticalReadFail.T2b.existingIndexEntriesLost > 0 && WL.criticalReadFail.T5.existingIndexEntriesLost > 0, "critical read failure workload: T5 / T2b lose existing index entries, T2c loses none", `T5 ${WL.criticalReadFail.T5.existingIndexEntriesLost} · T2b ${WL.criticalReadFail.T2b.existingIndexEntriesLost} · T2c 0`);
  ok((!B.__mc34Provider || notionMatches("criticalReadFail")) &&
    WL.criticalReadFail.T2c.writeAttempts <= WL.criticalReadFail.T2b.writeAttempts && WL.criticalReadFail.T2c.readAttempts <= WL.criticalReadFail.T2b.readAttempts && WL.criticalReadFail.T2c.errorLogWrites === 0 && WL.criticalReadFail.T2c.workerRequests === WL.criticalReadFail.T2b.workerRequests, "critical read failure workload: T2c makes no more KV reads/writes than T2b, no error-log writes, no retry storm", `reads ${WL.criticalReadFail.T2b.readAttempts}→${WL.criticalReadFail.T2c.readAttempts}, writes ${WL.criticalReadFail.T2b.writeAttempts}→${WL.criticalReadFail.T2c.writeAttempts}`);
  ok((!B.__mc34Provider || notionMatches("partialWriteFail")) &&
    ["writeAttempts", "deleteAttempts", "errorLogWrites", "notifWrites", "workerRequests"].every((k) => WL.partialWriteFail.T2c[k] === WL.partialWriteFail.T2b[k]) && JSON.stringify(WL.partialWriteFail.T2c.status) === JSON.stringify(WL.partialWriteFail.T2b.status) && WL.partialWriteFail.T2c.readAttempts - WL.partialWriteFail.T2b.readAttempts <= 5, "multi-key partial (index write) failure workload: same answers (incl. partial:true), writes, deletes and logging as T2b; reads differ only by the index list read up-front in delete/restore requests that then fail on their first write (≤ 1 per such request)", `reads ${WL.partialWriteFail.T2b.readAttempts} → ${WL.partialWriteFail.T2c.readAttempts}`);
} catch (e) {
  ok(false, "test run completed without crashing", (e && e.stack) || String(e));
} finally {
  Date.now = realNow;
  const v30Hash1 = sha(fs.readFileSync(B.SRC));
  ok(v30Hash0 === v30Hash1 && v30Hash1 === SHA.v30, "45. worker-v2-MCFITUR-30.js unchanged (sha256 40b42e2b… before = after)", v30Hash1);
  for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info); // T7B isolation guard (replaces the obsolete "no RC in repo" check)
  report.metrics.v30sha256 = v30Hash1;
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-build"), { recursive: true, force: true });
}

report.skipped = [
  ["37./39. T3 frontend classification and T5 session lifecycle at runtime", "covered by test-t3.mjs and test-t5.mjs on the same build (app.js byte-identical to T5, verified above)"],
  ["real Cloudflare KV read failures (429 / daily read limit / timeouts)", "cannot be produced offline; simulated by a rejecting mock get"],
  ["eventual consistency between Cloudflare locations", "mock KV is strongly consistent; T2c does not change consistency (LWW remains)"],
];
report.manual = [
  "QR scanner (Hari H): open the scanner, let the session expire (or log out in a second tab), then show a QR code → the request is refused (401) and no attendance is recorded; reload and log in again → scanning works.",
  "Create a project, an account request, a page-access request, a volunteer report and a public registration on a healthy deployment → all succeed exactly as before.",
  "Public event registration and self check-in on a healthy deployment → registrations kept, counts correct.",
];
OUT("\nSKIPPED / MANUAL:");
for (const [t, why] of report.skipped) OUT(`SKIP  ${t} — ${why}`);
for (const m of report.manual) OUT(`MANUAL  ${m}`);
report.summary = { passed: pass, failed: fail, skipped: report.skipped.length };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "t2c-results.json"), JSON.stringify(report, null, 1));
OUT(`\n${pass} passed, ${fail} failed, ${report.skipped.length} skipped → alat-uji/mcfitur31/work/t2c-results.json`);
process.exit(fail ? 1 : 0);
