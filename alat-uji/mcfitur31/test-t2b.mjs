// MCFITUR-31 T2b (F19, approach C+R) — critical KV cache safety. Offline only: mock KV with failure injection and
// per-key / per-class counters, mocked Notion access list, mocked Cache API, every other host blocked, fictitious users.
// "T5"  = the accepted T5 build (build(..., { noT2b: true }), sha256 52c357dc…), i.e. Ui() of MCFITUR-30.
// "T2b" = the active build (T5 + patchServerT2b). Two module instances of the same build = two isolates (own Ea cache).
// Real worker handlers (default.fetch) are used for every API scenario; Ui() is also exercised directly for the
// low-level get / put / delete contract.
// usage (from notion-setup/): node alat-uji/mcfitur31/test-t2b.mjs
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
const T5_SHA = "52c357dc010a282961343ea0d7a9c609ef1f689880218661a581517c1555feb9";

let pass = 0, fail = 0;
const report = { checks: [], scenarios: {}, metrics: {}, review: {}, skipped: [] };
const OUT = console.log.bind(console);
const ok = (cond, label, info = "") => {
  cond ? pass++ : fail++;
  report.checks.push({ ok: !!cond, label, info: String(info).slice(0, 600) });
  OUT(`${cond ? "PASS" : "FAIL"}  ${label}${info ? "  — " + String(info).slice(0, 400) : ""}`);
};
const section = (t) => OUT(`\n== ${t}`);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-t2b-"));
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
const net = { notion: 0, blocked: 0 };
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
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
const cacheMem = new Map();
globalThis.caches = { default: {
  async match(r) { const v = cacheMem.get(typeof r === "string" ? r : r.url); return v ? new Response(v, { headers: { "content-type": "application/json" } }) : undefined; },
  async put(r, res) { cacheMem.set(typeof r === "string" ? r : r.url, await res.text()); },
  async delete(r) { return cacheMem.delete(typeof r === "string" ? r : r.url); },
} };

// ---------- mock KV: failure injection, counters per key and per class (strict / non-strict), same-key write timing ----------
const STRICT = /^(?:(?:proj|projinv|pjreg|daftar|accreq|aksesreq|vrep):.|(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$)/;
const cls = (k) => (STRICT.test(k) ? "strict" : "other");
function mockKV(seed = {}, opt = {}) {
  // values are stored as JSON (like the worker writes them); opt.raw keeps plain strings for the direct Ui() tests
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, opt.raw && typeof v === "string" ? v : JSON.stringify(v)]));
  const kv = {
    failPut: opt.failPut || null, failDelete: opt.failDelete || null, failGet: opt.failGet || null, gate: null,
    c: { strict: { get: 0, put: 0, delete: 0 }, other: { get: 0, put: 0, delete: 0 } },
    failed: { get: 0, put: 0, delete: 0 }, putAt: {}, getKeys: {}, putKeys: {}, order: [],
    fails(k, f) { return typeof f === "function" ? f(k) : f instanceof RegExp ? f.test(k) : !!f; },
    async get(k, t) {
      if (kv.gate && kv.gate.key === k) await kv.gate.wait();
      if (kv.failGet && kv.fails(k, kv.failGet)) { kv.failed.get++; throw new Error("KV GET failed (simulated)"); }
      kv.c[cls(k)].get++; kv.getKeys[k] = (kv.getKeys[k] || 0) + 1;
      const v = store.has(k) ? store.get(k) : null;
      const ty = typeof t === "string" ? t : t?.type;
      return v !== null && ty === "json" ? JSON.parse(v) : v;
    },
    async put(k, v) {
      if (kv.failPut && kv.fails(k, kv.failPut)) { kv.failed.put++; kv.order.push("fail:" + k); throw new Error("KV PUT failed (simulated 429 / daily limit)"); }
      kv.c[cls(k)].put++; kv.putKeys[k] = (kv.putKeys[k] || 0) + 1; (kv.putAt[k] = kv.putAt[k] || []).push(NOW); kv.order.push("put:" + k);
      store.set(k, typeof v === "string" ? v : String(v));
    },
    async delete(k) {
      if (kv.failDelete && kv.fails(k, kv.failDelete)) { kv.failed.delete++; kv.order.push("faildel:" + k); throw new Error("KV DELETE failed (simulated)"); }
      kv.c[cls(k)].delete++; kv.order.push("del:" + k); store.delete(k);
    },
    async list(o = {}) { return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true }; },
    async getWithMetadata(k) { return { value: store.get(k) ?? null, metadata: null }; },
    json(k) { return store.has(k) ? JSON.parse(store.get(k)) : null; },
    keys(prefix) { return [...store.keys()].filter((k) => k.startsWith(prefix)); },
    totals() { const s = kv.c.strict, o = kv.c.other; return { gets: s.get + o.get, puts: s.put + o.put, deletes: s.delete + o.delete, strict: { ...s }, other: { ...o }, failed: { ...kv.failed } }; },
    store,
  };
  return kv;
}
// two concurrent requests both read `key` before either writes (deterministic interleaving)
function gateFor(kv, key, n = 2) {
  const waiting = [];
  kv.gate = { key, wait: () => new Promise((res) => { waiting.push(res); if (waiting.length >= n) { kv.gate = null; waiting.forEach((r) => r()); } else setTimeout(() => { if (kv.gate) { kv.gate = null; waiting.forEach((r) => r()); } }, 200); }) };
}

// ---------- worker modules ----------
const SECRET = "offline-test-secret-0123456789abcdef";
const newEnv = (kv) => ({ MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" });
let loadN = 0;
async function load(file, tag) {
  const f = path.join(TMP, `${tag}-${++loadN}.mjs`);
  fs.writeFileSync(f, fs.readFileSync(file, "utf8") + "\nexport { Vn as __sign, Qt as __cookie, Ea as __Ea, Ui as __Ui, mc31IsStrictKey as __strict };\n");
  return import(pathToFileURL(f).href);
}
const calls = { n: 0, status: {} };
async function call(mod, kv, method, p, user, body, extraHeaders = {}) {
  calls.n++;
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x).catch(() => {})), passThroughOnException() {} };
  const headers = { "X-MC": "1", "CF-Connecting-IP": "203.0.113.7", ...extraHeaders };
  if (user) headers.Cookie = `${mod.__cookie}=${await mod.__sign(SECRET, { ...user, exp: NOW + 12 * 3600e3 })}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const l = console.log, e = console.error, w = console.warn;
  console.log = console.error = console.warn = () => {};
  try {
    const res = await mod.default.fetch(new Request("https://dash.example.test" + p, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }), newEnv(kv), ctx);
    await Promise.all(pending);
    const text = await res.text();
    let json = null; try { json = JSON.parse(text); } catch {}
    const tag = method + " " + p.replace(/\?.*/, "").replace(/\/(tok\w+|pj\w+|calon\d+)/g, "/:x") + " " + res.status;
    calls.status[tag] = (calls.status[tag] || 0) + 1;
    return { status: res.status, json, text };
  } finally { console.log = l; console.error = e; console.warn = w; }
}

// ---------- seeds / helpers ----------
const proj = (pid, extra = {}) => ({ id: pid, name: "Proyek " + pid, owner: USERS.koor.email, status: "Berjalan", members: [{ email: USERS.koor.email, name: "Koordinator Uji", role: "Ketua" }], tasks: [], chat: [], ...extra });
const P = "pjdel1";
const live = () => ({ projidx: ["pjlain", P], "proj:pjlain": proj("pjlain"), ["proj:" + P]: proj(P), projtrash: [] });
const trashed = () => ({ projidx: ["pjlain"], "proj:pjlain": proj("pjlain"), ["proj:" + P]: proj(P, { deletedAt: "2026-12-06T00:00:00Z", deletedBy: "Koordinator Uji" }), projtrash: [P] });
const vis = (kv) => {
  const rec = kv.json("proj:" + P), idx = kv.json("projidx") || [], tr = kv.json("projtrash") || [];
  const listed = idx.includes(P), inTrash = tr.includes(P) && !!rec?.deletedAt;
  return { deleted: !!rec?.deletedAt, listed, inTrash, reachable: listed || inTrash, consistent: rec?.deletedAt ? !listed && inTrash : listed && !tr.includes(P), idxCount: idx.filter((x) => x === P).length, trashCount: tr.filter((x) => x === P).length };
};
const list = (W, kv) => call(W, kv, "GET", "/api/proyek36", USERS.koor);
const act = (W, kv, a) => call(W, kv, "POST", `/api/proyek36/web/${P}/${a}`, USERS.koor, {});
const noLeak = (r) => !/\bat\s.+\(|Error:|proj:|daftar:|vrep:|accreq:|aksesreq:|stack|@example\.test/i.test(r.text);
const isCleanError = (r) => r.status === 503 && r.json && r.json.error === B.STRICT_MSG && !("ok" in r.json) && !r.json.partial && noLeak(r);
const isPartial = (r, msg = B.PARTIAL_MSG) => r.status === 503 && r.json && r.json.partial === true && r.json.error === msg && !("ok" in r.json) && noLeak(r);
const pct = (a, b) => (a === 0 ? (b === 0 ? "0%" : "n/a (0 → " + b + ")") : ((b - a) / a * 100 >= 0 ? "+" : "") + ((b - a) / a * 100).toFixed(1) + "%");

let I = {}; // I.T5 = [isolate1, isolate2], I.T2b = [...]
const VERS = ["T5", "T2b"];
const fresh = () => { for (const v of VERS) for (const W of I[v]) W.__Ea.clear(); nextTest(); };

try {
  // =====================================================================
  section("Build integrity");
  const o1 = path.join(TMP, "b1", "w.js"), o2 = path.join(TMP, "b2", "w.js"), o5 = path.join(TMP, "b5", "w.js");
  const b1 = B.build(B.SRC, o1, { noT2c: true }), b2 = B.build(B.SRC, o2, { noT2c: true }), b5 = B.build(B.SRC, o5, { noT2b: true }); // T2b evidence suite: the T2b-only diagnostic build (T2c is tested by test-t2c.mjs)
  ok(b1.sha256 === b2.sha256, "31. T2b build is deterministic (2 builds, identical sha256)", b1.sha256);
  ok(b5.sha256 === T5_SHA, "T5 baseline used for comparison = the accepted T5 build (sha256 52c357dc…)", b5.sha256);
  ok(B.STAGE === "T2c" && b1.stage === "T2b" && b1.sha256 === "b68a05af74ca5d1605824160f1f614a11e59db0d4315d228d266e94f560eae8c", "T2b-only diagnostic build ({ noT2c: true }) = the reviewed T2b build (sha256 b68a05af…); active stage is T2c");
  const chk = spawnSync(process.execPath, ["--check", o1], { encoding: "utf8" });
  ok(chk.status === 0, "30. worker JavaScript syntax (node --check)", chk.stderr.slice(0, 200));
  const t2b = fs.readFileSync(o1, "utf8"), t5 = fs.readFileSync(o5, "utf8");
  const l2 = t2b.split("\n"), l5 = t5.split("\n");
  let fnParses = true; try { new vm.Script(B.readBlob(l2, "Fn")); } catch { fnParses = false; }
  ok(fnParses, "30. extracted frontend JavaScript (app.js) parses");
  for (const blob of ["Fn", "Jn", "zn", "Hn"]) ok(B.readBlob(l2, blob) === B.readBlob(l5, blob), `frontend blob ${blob} byte-identical to the T5 baseline (T2b does not touch the frontend)`);
  // exact server diff: only the three Ui() lines (plus the header comment)
  const body2 = l2.slice(1), body5 = l5.slice(1);
  const added = body2.filter((x) => !body5.includes(x)), removed = body5.filter((x) => !body2.includes(x));
  report.metrics.diff = { added: added.map((x) => x.trim()), removed };
  ok(removed.length === 0 && added.length === 3 && added.every((x) => /mc31IsStrictKey\(e\)/.test(x)) && body2.length === body5.length + 3, "diff vs T5: exactly 3 lines added inside Ui() (get / put / delete strict bypass), nothing removed", added.map((x) => x.trim().slice(0, 70)).join(" | "));
  ok(t2b.includes("            n &&\n            n.v === i &&\n") && t2b.includes("          if (n && _a() - n.at < Ri) return (Ht.hit++, n.v);\n") && t2b.includes("(i && i.v === null && _a() - i.at < Ri) || (await a.delete(e), Bi(e, null, _a()));"), "non-strict Ui() code (read cache, write-skip, delete-skip) unchanged");
  for (const m of ["mc31OnlineRead", "mc31AssetV", "mc31GTok", "mc31Watch", 'Request("https://mc-cache.local/mc19-online']) ok(!t2b.includes(m), `unapproved/deferred patch absent: ${m}`);
  ok(/\nvar MC31_PRESENCE = !1;\n/.test(t2b) && t2b.includes("mc31Partial") && t2b.includes("mc31SeenFail") && B.readBlob(l2, "Fn").includes("function mc31Out(){"), "T1/T2/F15/T3/T4/T5 code present");

  I.T5 = [await load(o5, "t5a"), await load(o5, "t5b")];
  I.T2b = [await load(o1, "t2ba"), await load(o1, "t2bb")];
  ok(I.T2b[0].__strict === undefined || typeof I.T2b[0].__strict === "function", "worker modules import (ES module syntax OK)");

  // =====================================================================
  section("22. Strict-key boundary matching (same T1 matcher, through Ui())");
  {
    const yes = ["proj:abc", "projidx", "projinv:tok123", "projtrash", "pjreg:abc", "daftar:x1", "daftaridx", "accreq:a1", "accreqidx", "aksesreq:r1", "aksesreqidx", "vrep:v1", "vrepidx"];
    const no = ["proj_roles", "proj_tpl", "proj:", "project:abc", "projidx2", "projidx:x", "projtrash2", "pjread:abc", "pjregx:a", "pjdoc:t", "pjfiles:a", "daftar_ip:1.2.3.4:2026-12-07", "daftaridx2", "accreqidxx", "acc_ops", "aksesreqidx:1", "vrepx", "vrepidx2", "notif:a@example.test", "mc19_online", "ci:2026-12-07", "errors", "PROJ:abc", " proj:abc", "use:2026-12-07", "seen:a", "push:a", "landing_cache_v3", "acara:tok"];
    const W = I.T2b[0];
    const badYes = yes.filter((k) => !W.__strict(k)), badNo = no.filter((k) => W.__strict(k));
    ok(!badYes.length && !badNo.length, `matcher: ${yes.length} approved keys strict, ${no.length} look-alike keys not strict`, badYes.concat(badNo).join(","));
    // behaviour: strict keys always reach KV on get; non-strict keys are served from the isolate cache on the 2nd get
    W.__Ea.clear();
    const kv = mockKV(Object.fromEntries([...yes, ...no].map((k) => [k, "v"])), { raw: true });
    const U = W.__Ui(kv);
    for (const k of [...yes, ...no]) { await U.get(k); await U.get(k); }
    const wrongStrict = yes.filter((k) => kv.getKeys[k] !== 2), wrongOther = no.filter((k) => kv.getKeys[k] !== 1);
    ok(!wrongStrict.length, "every strict key: 2 gets → 2 KV reads (no isolate read cache)", wrongStrict.join(","));
    ok(!wrongOther.length, "every look-alike non-strict key: 2 gets → 1 KV read (read cache preserved)", wrongOther.join(","));
  }

  // =====================================================================
  section("Ui() contract, strict vs non-strict (direct, both versions)");
  const uiCase = async (ver, fn) => { const W = I[ver][0]; W.__Ea.clear(); nextTest(); return fn(W); };
  const UI = {};
  for (const ver of VERS) {
    UI[ver] = {};
    // 4. strict write with a value equal to the (stale) cached value
    UI[ver].eqWrite = await uiCase(ver, async (W) => {
      const kv = mockKV({ "proj:x": "A" }, { raw: true }); const U = W.__Ui(kv);
      await U.get("proj:x"); kv.store.set("proj:x", "B"); // another isolate changed it
      NOW += 5e3; await U.put("proj:x", "A");
      return { stored: kv.store.get("proj:x"), puts: kv.c.strict.put };
    });
    // 5. strict delete while the cache says the key is absent
    UI[ver].absentDel = await uiCase(ver, async (W) => {
      const kv = mockKV({}, { raw: true }); const U = W.__Ui(kv);
      await U.get("projinv:tok1"); kv.store.set("projinv:tok1", "pjX"); // created elsewhere after our read
      NOW += 5e3; await U.delete("projinv:tok1");
      return { stillThere: kv.store.has("projinv:tok1"), deletes: kv.c.strict.delete };
    });
    // stale read of a strict key
    UI[ver].staleRead = await uiCase(ver, async (W) => {
      const kv = mockKV({ "proj:x": "A" }, { raw: true }); const U = W.__Ui(kv);
      await U.get("proj:x"); kv.store.set("proj:x", "B"); NOW += 5e3;
      return { read: await U.get("proj:x") };
    });
    // 6. / 23. strict write failure: error propagates, cache not updated as if it had succeeded
    UI[ver].putFail = await uiCase(ver, async (W) => {
      const kv = mockKV({ "proj:x": "A" }, { raw: true }); const U = W.__Ui(kv);
      await U.get("proj:x"); kv.failPut = /^proj:/;
      let err = null; await U.put("proj:x", "NEW").catch((e) => (err = e));
      kv.failPut = null;
      return { threw: !!err, readAfter: await U.get("proj:x"), cacheHasNew: W.__Ea.get("proj:x")?.v === "NEW" };
    });
    // 7. strict delete failure
    UI[ver].delFail = await uiCase(ver, async (W) => {
      const kv = mockKV({ "projinv:t": "pj" }, { failDelete: /^projinv:/, raw: true }); const U = W.__Ui(kv);
      await U.get("projinv:t");
      let err = null; await U.delete("projinv:t").catch((e) => (err = e));
      kv.failDelete = null;
      return { threw: !!err, readAfter: await U.get("projinv:t"), cacheSaysAbsent: W.__Ea.get("projinv:t")?.v === null };
    });
    // 8. strict read failure
    UI[ver].getFail = await uiCase(ver, async (W) => {
      const kv = mockKV({ "proj:x": "A" }, { raw: true }); const U = W.__Ui(kv);
      await U.get("proj:x"); kv.failGet = /^proj:/; NOW += 5e3;
      let err = null, v; try { v = await U.get("proj:x"); } catch (e) { err = e; }
      return { threw: !!err, servedFromCache: v === "A" };
    });
    // 19. / 20. / 21. non-strict optimisations
    UI[ver].nonStrict = await uiCase(ver, async (W) => {
      const kv = mockKV({ "notif:a@example.test": "[]" }, { raw: true }); const U = W.__Ui(kv);
      await U.get("notif:a@example.test"); await U.get("notif:a@example.test");
      await U.put("kendali_menu", "M"); await U.put("kendali_menu", "M");
      await U.get("seen:zz"); await U.delete("seen:zz");
      return { reads: kv.getKeys["notif:a@example.test"], puts: kv.putKeys["kendali_menu"], deletes: kv.c.other.delete };
    });
    // 23. non-strict failure: existing behaviour (error propagates, cache not updated)
    UI[ver].nonStrictFail = await uiCase(ver, async (W) => {
      const kv = mockKV({ "kendali_menu": "OLD" }, { failPut: /^kendali_menu$/, raw: true }); const U = W.__Ui(kv);
      let err = null; await U.put("kendali_menu", "NEW").catch((e) => (err = e));
      return { threw: !!err, cacheHasNew: W.__Ea.get("kendali_menu")?.v === "NEW" };
    });
  }
  report.scenarios.ui = UI;
  ok(UI.T5.eqWrite.stored === "B" && UI.T5.eqWrite.puts === 0, "4. REPRODUCED on T5: strict write equal to a stale cached value is skipped (KV keeps another isolate's value)", JSON.stringify(UI.T5.eqWrite));
  ok(UI.T2b.eqWrite.stored === "A" && UI.T2b.eqWrite.puts === 1, "4. T2b: the strict write is performed (1 KV put)", JSON.stringify(UI.T2b.eqWrite));
  ok(UI.T5.absentDel.stillThere && UI.T5.absentDel.deletes === 0, "5. REPRODUCED on T5: strict delete skipped because the cache says 'absent' (key still exists)", JSON.stringify(UI.T5.absentDel));
  ok(!UI.T2b.absentDel.stillThere && UI.T2b.absentDel.deletes === 1, "5. T2b: the strict delete is performed", JSON.stringify(UI.T2b.absentDel));
  ok(UI.T5.staleRead.read === "A" && UI.T2b.staleRead.read === "B", "stale strict read: T5 returns the isolate-cached value, T2b reads KV", `T5=${UI.T5.staleRead.read} T2b=${UI.T2b.staleRead.read}`);
  ok(UI.T2b.putFail.threw && UI.T2b.putFail.readAfter === "A" && !UI.T2b.putFail.cacheHasNew, "6./23. T2b strict write failure: error propagates, later read returns the real KV value, cache never shows the failed value", JSON.stringify(UI.T2b.putFail));
  ok(UI.T2b.delFail.threw && UI.T2b.delFail.readAfter === "pj" && !UI.T2b.delFail.cacheSaysAbsent, "7./23. T2b strict delete failure: error propagates, key still readable, cache does not claim 'absent'", JSON.stringify(UI.T2b.delFail));
  ok(UI.T5.getFail.servedFromCache && !UI.T5.getFail.threw, "8. characterization T5: a failing strict read is hidden by the 30 s isolate cache", JSON.stringify(UI.T5.getFail));
  ok(UI.T2b.getFail.threw && !UI.T2b.getFail.servedFromCache, "8. T2b: a failing strict read surfaces as an error (no stale fallback)", JSON.stringify(UI.T2b.getFail));
  ok(JSON.stringify(UI.T5.nonStrict) === JSON.stringify(UI.T2b.nonStrict) && UI.T2b.nonStrict.reads === 1 && UI.T2b.nonStrict.puts === 1 && UI.T2b.nonStrict.deletes === 0, "19./20./21. non-strict: read cache (2 gets → 1 read), write dedup (2 identical puts → 1 write), delete skip (cached absent → 0 deletes) identical to T5", JSON.stringify(UI.T2b.nonStrict));
  ok(JSON.stringify(UI.T5.nonStrictFail) === JSON.stringify(UI.T2b.nonStrictFail) && UI.T2b.nonStrictFail.threw && !UI.T2b.nonStrictFail.cacheHasNew, "23. non-strict write failure: behaviour identical to T5 (error propagates, cache not updated)", JSON.stringify(UI.T2b.nonStrictFail));

  // =====================================================================
  section("F19 regression: two isolates with stale caches (real handlers)");
  const two = async (ver, seed, run) => { fresh(); const kv = mockKV(seed()); const [A, Bi] = I[ver]; const r = await run(A, Bi, kv); return { r, v: vis(kv), kv }; };
  const SC = {
    // 1. isolate B saw the project live, A deletes it, B restores 5 s later
    s1: (A, Bi, kv) => (async () => { await list(Bi, kv); NOW += 5e3; await act(A, kv, "delete"); NOW += 5e3; return act(Bi, kv, "restore"); })(),
    // 2. stale projidx / projtrash only: B's proj:* entry is dropped from its cache before the restore
    s2: (A, Bi, kv) => (async () => { await list(Bi, kv); Bi.__Ea.delete("proj:" + P); NOW += 5e3; await act(A, kv, "delete"); NOW += 5e3; return act(Bi, kv, "restore"); })(),
    // 3. B saw it in the trash, A restores it, B deletes it 5 s later
    s3: (A, Bi, kv) => (async () => { await list(Bi, kv); NOW += 5e3; await act(A, kv, "restore"); NOW += 5e3; return act(Bi, kv, "delete"); })(),
    // S3 of the investigation: restore 40 s later (outside the 30 s read cache, inside the 10 min write-skip window)
    s40: (A, Bi, kv) => (async () => { await list(Bi, kv); NOW += 5e3; await act(A, kv, "delete"); NOW += 40e3; return act(Bi, kv, "restore"); })(),
  };
  const want = { s1: { deleted: false, listed: true }, s2: { deleted: false, listed: true }, s3: { deleted: true, inTrash: true }, s40: { deleted: false, listed: true } };
  const seedOf = { s1: live, s2: live, s3: trashed, s40: live };
  const F19 = {};
  for (const s of Object.keys(SC)) {
    F19[s] = {};
    for (const ver of VERS) {
      const { r, v } = await two(ver, seedOf[s], SC[s]);
      const correct = Object.entries(want[s]).every(([a, b]) => v[a] === b) && v.consistent;
      F19[s][ver] = { status: r.status, ok: !!r.json?.ok, correct, falseSuccess: !!r.json?.ok && !correct, ...v };
    }
  }
  report.scenarios.f19 = F19;
  ok(F19.s1.T5.falseSuccess, "1. F19 REPRODUCED on T5: stale isolate restores → 200 ok:true but the project stays deleted / in the trash", JSON.stringify(F19.s1.T5));
  ok(F19.s1.T2b.correct && F19.s1.T2b.ok && !F19.s1.T2b.falseSuccess, "1. T2b: the same restore really restores the project (listed, not deleted, consistent)", JSON.stringify(F19.s1.T2b));
  ok(F19.s2.T2b.correct && !F19.s2.T2b.falseSuccess, "2. T2b: restore with stale projidx / projtrash caches is correct", `T5=${JSON.stringify(F19.s2.T5)} · T2b=${JSON.stringify(F19.s2.T2b)}`);
  ok(F19.s3.T5.falseSuccess, "3. F19 REPRODUCED on T5: stale isolate deletes → 200 ok:true but the project is not in the trash state", JSON.stringify(F19.s3.T5));
  ok(F19.s3.T2b.correct && !F19.s3.T2b.falseSuccess, "3. T2b: the same delete is correct (deleted, in trash, not listed)", JSON.stringify(F19.s3.T2b));
  ok(F19.s40.T2b.correct && F19.s40.T5.correct, "17. restore 40 s later (outside the read cache): correct in both versions", `T5=${F19.s40.T5.correct} T2b=${F19.s40.T2b.correct}`);
  ok(Object.values(F19).every((x) => !x.T2b.falseSuccess), "17. T2b: no false success in any two-isolate stale-cache scenario");

  // 17 / 18. last-write-wins stays (visible limitation): B lists, A creates Q, B deletes P with a stale projidx
  {
    const lww = {};
    for (const ver of VERS) {
      fresh(); const kv = mockKV(live()); const [A, Bi] = I[ver];
      await list(Bi, kv); NOW += 5e3;
      const c = await call(A, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Baru", template: false });
      const qid = c.json?.id; NOW += 5e3;
      await act(Bi, kv, "delete");
      lww[ver] = { newProjectListed: (kv.json("projidx") || []).includes(qid), newRecordExists: !!(qid && kv.json("proj:" + qid)) };
    }
    report.scenarios.lwwStaleIndex = lww;
    ok(!lww.T5.newProjectListed && lww.T2b.newProjectListed, "17. stale projidx within 30 s: T5 drops the new project from the index; T2b keeps it (mock KV is strongly consistent — real KV still eventual)", JSON.stringify(lww));
    // truly concurrent read-modify-write: two joins read proj:* before either writes → last write wins in BOTH versions
    const race = {};
    for (const ver of VERS) {
      fresh(); const tok = "tokrace0123456789", pid = "pjrace";
      const kv = mockKV({ ["projinv:" + tok]: pid, ["proj:" + pid]: proj(pid, { invite: { on: true, approve: false, role: "Anggota", token: tok, uses: 0 } }), projidx: [pid] });
      gateFor(kv, "proj:" + pid, 2);
      const [A, Bi] = I[ver];
      const rs = await Promise.all([call(A, kv, "POST", `/api/projects/gabung/${tok}`, USERS.v11, {}), call(Bi, kv, "POST", `/api/projects/gabung/${tok}`, USERS.v12, {})]);
      const m = (kv.json("proj:" + pid)?.members || []).map((x) => x.email);
      race[ver] = { statuses: rs.map((r) => r.status), bothOk: rs.every((r) => r.json?.ok || r.json?.joined), kept: [USERS.v11.email, USERS.v12.email].filter((e) => m.includes(e)).length };
    }
    report.scenarios.concurrentJoin = race;
    ok(race.T2b.kept < 2 && race.T5.kept < 2, "18. LIMITATION kept visible: two simultaneous joins both answered OK, one member lost in T5 AND T2b (KV has no compare-and-swap; F3 → T6 operational mitigation)", JSON.stringify(race));
  }

  // =====================================================================
  section("16. Repeated sequential delete / restore in one warm isolate (cache NOT cleared between calls)");
  {
    const seq = ["delete", "restore", "restore", "delete", "delete", "restore", "delete", "restore"];
    const R = {};
    for (const ver of VERS) {
      fresh(); const kv = mockKV(live()); const W = I[ver][0];
      const states = [];
      for (const a of seq) { const r = await act(W, kv, a); NOW += 3e3; const v = vis(kv); states.push({ a, status: r.status, ok: !!r.json?.ok, consistent: v.consistent, deleted: v.deleted, idx: v.idxCount, trash: v.trashCount }); await list(W, kv); NOW += 3e3; }
      R[ver] = { states, ops: kv.totals() };
    }
    report.scenarios.sequential = R;
    const goodT2b = R.T2b.states.every((s, i) => s.ok && s.consistent && s.idx <= 1 && s.trash <= 1 && s.deleted === (seq[i] === "delete"));
    ok(goodT2b, "16. T2b: every step consistent, single index / trash entry, idempotent repeats", JSON.stringify(R.T2b.states.map((s) => `${s.a}:${s.consistent ? "ok" : "BAD"}`)));
    ok(true, "16. T5 characterization recorded", JSON.stringify(R.T5.states.map((s) => `${s.a}:${s.consistent ? "ok" : "BAD"}`)));
  }

  // =====================================================================
  section("Handler-level strict failures, partial failures (T1 / T2 contracts unchanged)");
  const one = async (ver, seed, opt, run) => { fresh(); const kv = mockKV(typeof seed === "function" ? seed() : seed, opt); const r = await run(I[ver][0], kv); return { r, kv }; };
  const joinSeed = (pid, tok) => ({ ["projinv:" + tok]: pid, ["proj:" + pid]: proj(pid, { invite: { on: true, approve: false, role: "Anggota", token: tok, uses: 0 } }), projidx: [pid] });
  const H = {};
  for (const ver of VERS) {
    H[ver] = {};
    H[ver].joinOk = await one(ver, joinSeed("pjj", "tokjoin0123456789"), {}, (W, kv) => call(W, kv, "POST", "/api/projects/gabung/tokjoin0123456789", USERS.v1, {}));
    H[ver].joinFail = await one(ver, joinSeed("pjj", "tokjoin0123456789"), { failPut: /^proj:/ }, (W, kv) => call(W, kv, "POST", "/api/projects/gabung/tokjoin0123456789", USERS.v1, {}));
    H[ver].joinGetFail = await one(ver, joinSeed("pjj", "tokjoin0123456789"), { failGet: /^proj:/ }, (W, kv) => call(W, kv, "POST", "/api/projects/gabung/tokjoin0123456789", USERS.v1, {}));
    H[ver].createIdx = await one(ver, { projidx: ["lama1"], "proj:lama1": proj("lama1") }, { failPut: /^projidx$/ }, (W, kv) => call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Uji Baru", template: false }));
    H[ver].daftarIdx = await one(ver, {}, { failPut: /^daftaridx$/ }, (W, kv) => call(W, kv, "POST", "/api/public/daftar", null, { name: "Calon Relawan", email: "calon1@example.test", notionEmail: "calon1@example.test", wa: "081234567890", as: "relawan", programs: [] }));
    H[ver].vrepIdx = await one(ver, {}, { failPut: /^vrepidx$/ }, (W, kv) => call(W, kv, "POST", "/api/vol/report", USERS.v5, { project: "Proyek Uji", periode: "Des 2026", done: "Sudah mengerjakan uji offline", percent: 40 }));
    H[ver].accIdx = await one(ver, {}, { failPut: /^accreqidx$/ }, (W, kv) => call(W, kv, "POST", "/api/akun", USERS.v4, { account: "Akun Uji", dari: "2026-12-07", sampai: "2026-12-10", tujuan: "Keperluan pengujian", sudahHubungi: true }));
    H[ver].aksesIdx = await one(ver, {}, { failPut: /^aksesreqidx$/ }, (W, kv) => call(W, kv, "POST", "/api/aksesreq", USERS.v3, { key: "laporan-uji", label: "Laporan uji", purpose: "Untuk keperluan pengujian offline T1" }));
    H[ver].delIdx = await one(ver, live, { failPut: /^projidx$/ }, (W, kv) => act(W, kv, "delete"));
    H[ver].seenFail = await one(ver, {}, { failPut: /^seen:/ }, (W, kv) => call(W, kv, "GET", "/api/me", USERS.v2));
  }
  report.scenarios.handlers = Object.fromEntries(VERS.map((v) => [v, Object.fromEntries(Object.entries(H[v]).map(([k, x]) => [k, { status: x.r.status, body: x.r.json && Object.keys(x.r.json) }]))]));
  const same = (k) => H.T5[k].r.status === H.T2b[k].r.status && H.T5[k].r.text === H.T2b[k].r.text;
  ok(H.T2b.joinOk.r.status === 200 && (H.T2b.joinOk.kv.json("proj:pjj")?.members || []).some((m) => m.email === USERS.v1.email) && same("joinOk"), "healthy join: 200, member stored, response identical to T5");
  ok(isCleanError(H.T2b.joinFail.r) && same("joinFail"), "24. T1 strict error contract: proj:* write fails → 503 {error} (identical to T5)");
  ok(!H.T2b.joinGetFail.r.json?.ok && !H.T2b.joinGetFail.r.json?.joined && H.T2b.joinGetFail.r.status === H.T5.joinGetFail.r.status && !H.T2b.joinGetFail.kv.putKeys["proj:pjj"], "8. strict read failure in the join handler → no ok:true, nothing written, same status as T5 (M() reports the failed read as 'link not valid' — pre-existing)", `T5 ${H.T5.joinGetFail.r.status} · T2b ${H.T2b.joinGetFail.r.status}`);
  ok(isPartial(H.T2b.createIdx.r) && same("createIdx"), "9./25. project creation, projidx fails → 503 partial:true (identical to T5)");
  ok(isPartial(H.T2b.daftarIdx.r) && same("daftarIdx"), "10./25. public registration, daftaridx fails → 503 partial:true (identical to T5)");
  ok(isPartial(H.T2b.vrepIdx.r) && same("vrepIdx"), "11./25. volunteer report, vrepidx fails → 503 partial:true (identical to T5)");
  ok(isPartial(H.T2b.accIdx.r) && same("accIdx"), "12./25. account request, accreqidx fails → 503 partial:true (identical to T5)");
  ok(isPartial(H.T2b.aksesIdx.r) && same("aksesIdx"), "13./25. page-access request, aksesreqidx fails → 503 partial:true (identical to T5)");
  ok(isPartial(H.T2b.delIdx.r, B.DELETE_PARTIAL_MSG) && same("delIdx"), "25. project delete, projidx fails → partial:true (identical to T5)");
  ok(H.T2b.seenFail.r.status === 200 && H.T5.seenFail.r.status === 200 && JSON.stringify(Object.keys(H.T2b.seenFail.r.json)) === JSON.stringify(Object.keys(H.T5.seenFail.r.json)), "29. F15: /api/me stays 200 when the seen: write fails (same status and fields as T5)");
  // 8b. read failure on a strict key inside a read-modify-write: M() (unchanged since MCFITUR-30) turns a failed KV read
  //     into its default value. Measured cold (no cache) and warm (the isolate read the key < 30 s before).
  const RF = {};
  for (const ver of VERS) {
    RF[ver] = {};
    for (const warm of [false, true]) {
      fresh(); const kv = mockKV({ projidx: ["lama1", "lama2"], "proj:lama1": proj("lama1"), "proj:lama2": proj("lama2") }); const W = I[ver][0];
      if (warm) { await list(W, kv); NOW += 5e3; }
      kv.failGet = /^projidx$/;
      const r = await call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Saat Baca Gagal", template: false });
      kv.failGet = null;
      const idx = kv.json("projidx") || [];
      RF[ver][warm ? "warm" : "cold"] = { status: r.status, ok: !!r.json?.ok, idx, lostFromIndex: ["lama1", "lama2"].filter((x) => !idx.includes(x)) };
    }
  }
  report.scenarios.readFailureRMW = RF;
  ok(RF.T5.cold.lostFromIndex.length === RF.T2b.cold.lostFromIndex.length && RF.T5.cold.status === RF.T2b.cold.status, "8b. strict read failure, cold isolate: identical outcome in T5 and T2b (pre-existing M() behaviour)", JSON.stringify({ T5: RF.T5.cold, T2b: RF.T2b.cold }));
  report.risks = report.risks || [];
  const exposure = RF.T5.warm.lostFromIndex.length === 0 && RF.T2b.warm.lostFromIndex.length === 2 && RF.T2b.warm.ok;
  if (exposure) report.risks.push("8b: strict read failure inside a read-modify-write is turned into an empty default by M(); the handler then overwrites the index (projidx) and answers ok:true. Pre-existing in MCFITUR-30/T5 for cold isolates; T2b removes the 30 s cache that masked it in warm isolates → more exposure. Needs a separate, approved fix (M() must not default on a failed strict read).");
  ok(exposure, "8b. RISK CONFIRMED (release blocker for review): warm isolate — T5's 30 s cache masked the failed projidx read (index kept); T2b reads KV, M() returns [] and the index is overwritten while answering ok:true", JSON.stringify({ T5: RF.T5.warm, T2b: RF.T2b.warm }));

  // =====================================================================
  section("14. / 15. Invitation token reset and old-token validation");
  {
    const IPID = "pjinv1", TOK0 = "tokawal0123456789";
    const invSeed = () => ({ ["projinv:" + TOK0]: IPID, ["proj:" + IPID]: proj(IPID, { invite: { on: true, approve: false, role: "Anggota", token: TOK0, uses: 0 } }), projidx: [IPID] });
    const valid = async (W, kv, tok) => { const r = await call(W, kv, "GET", `/api/projects/gabung/${tok}`, USERS.v20); return r.status === 200 && r.json?.id === IPID; };
    const R = {};
    for (const ver of VERS) {
      R[ver] = {};
      for (const [name, opt] of [["healthy", {}], ["newTokFail", { failPut: /^projinv:/ }], ["projFail", { failPut: /^proj:/ }], ["oldDelFail", { failDelete: /^projinv:/ }]]) {
        fresh(); const kv = mockKV(invSeed(), opt); const W = I[ver][0];
        // warm isolate: the coordinator looked at the project and the old link before resetting
        await call(W, kv, "GET", `/api/projects/${IPID}`, USERS.koor); await valid(W, kv, TOK0);
        const r = await call(W, kv, "POST", `/api/projects/${IPID}/invite`, USERS.koor, { reset: true });
        kv.failPut = kv.failDelete = null;
        const newTok = r.json?.invite?.token || null;
        R[ver][name] = { status: r.status, ok: !!r.json?.ok, oldValid: await valid(W, kv, TOK0), newValid: newTok ? await valid(W, kv, newTok) : false, oldKeyExists: kv.store.has("projinv:" + TOK0), order: kv.order.join(" ") };
      }
    }
    report.scenarios.invite = R;
    ok(R.T2b.healthy.ok && R.T2b.healthy.newValid && !R.T2b.healthy.oldValid && !R.T2b.healthy.oldKeyExists, "14. reset (warm isolate): new link valid, old link rejected, old key removed", JSON.stringify(R.T2b.healthy));
    ok(isCleanErrorLike(R.T2b.newTokFail) && R.T2b.newTokFail.oldValid, "14. new-token write fails → 503, old link keeps working (T2 order preserved)", JSON.stringify(R.T2b.newTokFail));
    ok(isCleanErrorLike(R.T2b.projFail) && R.T2b.projFail.oldValid, "14. project write fails → 503, old link keeps working", JSON.stringify(R.T2b.projFail));
    ok(R.T2b.oldDelFail.ok && R.T2b.oldDelFail.newValid && !R.T2b.oldDelFail.oldValid && R.T2b.oldDelFail.oldKeyExists, "7./15. old-token delete fails → ok (T2 contract: logged only), new link valid, old link rejected by the project record although the key remains", JSON.stringify(R.T2b.oldDelFail));
    ok(["healthy", "newTokFail", "projFail", "oldDelFail"].every((k) => R.T5[k].oldValid === R.T2b[k].oldValid && R.T5[k].newValid === R.T2b[k].newValid && R.T5[k].status === R.T2b[k].status), "14./15. invitation outcomes identical to T5 in all four cases");
  }
  function isCleanErrorLike(x) { return x.status === 503 && !x.ok; }

  // =====================================================================
  section("27. T4: zero presence KV operations (T2b build)");
  {
    fresh(); const kv = mockKV({ mc19_online: { "x@example.test": { at: new Date(NOW).toISOString() } } });
    for (let m = 0; m < 10; m++) { for (const v of VOLS.slice(0, 10)) await call(I.T2b[0], kv, "GET", "/api/mc19/ping?r=%23%2F", v); NOW += 6e4; }
    ok(!kv.getKeys.mc19_online && !kv.putKeys.mc19_online, "27. 100 pings on T2b: 0 reads / 0 writes of mc19_online");
  }

  // =====================================================================
  section("§8 read-only review of two T5 limitations (app.js unchanged by T2b)");
  {
    const js = B.readBlob(l2, "Fn");
    // A. a session switch inside the same page is not possible: boot fd() runs once, every login is a full navigation
    const fdCalls = (js.match(/(?<!function )(?<![\w$.])fd\(\)/g) || []).length;
    const loginLinks = (js.match(/href="\/auth\/login"/g) || []).length;
    const otherLogin = /location(?:\.href)?\s*=\s*["'`]\/auth\/login|fetch\(["'`]\/auth\/login/.test(js);
    ok(fdCalls === 1 && js.includes('window.addEventListener("hashchange",F),fd()})();') && loginLinks >= 4 && !otherLogin, "A. session B can only start after a full page load: fd() is called once (boot IIFE); every login entry point is an <a href=\"/auth/login\"> navigation", `fd() calls=${fdCalls}, login links=${loginLinks}`);
    // A (runtime). a stale NON-GET response still reaches its caller with its real outcome (T5 design, honest T3 result)
    const parts = [js.match(/class qe extends Error\{\}/)[0], js.match(/const Da=new Map,As=\/\^\([^)]*\)\/;/)[0]];
    const a0 = js.indexOf("const mc31Unk="), jn = S.extractFn(js, "mc31Join");
    parts.push(js.slice(a0, js.indexOf(jn) + jn.length));
    parts.push(js.slice(js.indexOf("let mc31Gen="), js.indexOf("\n/* MCFITUR-31 T3 (F2c)")));
    for (const n of ["y", "T", "ft", "Ti", "we"]) parts.push(S.extractFn(js, n));
    const timers = [];
    let gate = null, fetches = [];
    const sb = S.makeEnv({
      setTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; }, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
      $: { me: { user: USERS.v1 }, cache: new Map() }, mc19S: { ping: null, att: [], timer: null, zclosed: {}, last: 0 }, mc19Obs: null,
      $l() { sb.env.landing = (sb.env.landing || 0) + 1; }, mc24Lp() {}, mc24Api() {}, location: { hash: "#/" },
      fetch: (u, init = {}) => { fetches.push({ u, m: init.method || "GET" }); return gate ? gate(u, init) : Promise.resolve(J({ ok: true })); },
    });
    const f = S.bind(sb, parts, ["T", "ft", "mc31Out", "mc31Begin", "mc31Stop"]);
    let release; gate = () => new Promise((res) => (release = () => res(J({ ok: true, item: { id: "x" } }))));
    const pPost = f.T("tasks/abc", { method: "POST", body: { status: "Selesai" } });
    await S.flush();
    f.mc31Out(); f.mc31Begin(); // session A ends, session B starts in the same realm (not reachable in the real app)
    release(); const res = await pPost.catch((e) => ({ err: e.message }));
    report.review.staleMutation = res;
    ok(res && res.ok === true, "A. (documented T5 behaviour) a mutation started in session A returns its real result to its own caller even after B starts — no UI/state is changed by ft() itself", JSON.stringify(res));
    // B. delayed callbacks: ft's single GET retry after a network error still issues one request after session end, result discarded
    gate = null; fetches = []; timers.length = 0; f.mc31Begin();
    let first = true;
    gate = () => (first ? ((first = false), Promise.reject(new TypeError("Failed to fetch"))) : Promise.resolve(J({ data: "A" })));
    const pGet = f.T("dashboard", { fresh: !0 });
    await S.flush();
    f.mc31Out(); // session ends while the retry timer is pending
    const before = fetches.length;
    for (const t of timers.splice(0)) t.fn();
    const g = await pGet.then((x) => ({ value: x }), (e) => ({ err: e.message }));
    report.review.delayedRetry = { requestsBeforeTimer: before, requestsAfterTimer: fetches.length, result: g };
    ok(before === 1 && fetches.length === 2 && g.err && /Sesi berakhir/.test(g.err), "B. ft GET retry timer scheduled before the session ended still sends 1 request; its response is discarded ('Sesi berakhir'), no UI update, no polling restart", JSON.stringify(report.review.delayedRetry));
    // B. other delayed callbacks (static classification)
    const searchTO = /i=setTimeout\(async\(\)=>\{try\{const o=await T\("search\?q="/.test(js);
    const guarded = ["mc23Push", "mc23WhatsNew", "mc23Crumbs", "mc19After", "F"].filter((n) => { const i = js.search(new RegExp(`function ${n}\\(`)); return i >= 0 && js.slice(i, i + 120).includes("!$.me"); });
    report.review.delayedStatic = { searchDebounceIssuesRequest: searchTO, guardedByMe: guarded };
    ok(searchTO && guarded.length === 5, "B. static: search debounce (≤1 request, answered 401 → ignored) still issues a request; mc23Push / mc23WhatsNew / mc23Crumbs / mc19After / F are prevented by the $.me check", JSON.stringify(report.review.delayedStatic));
  }

  // =====================================================================
  section("Resource consumption: identical workloads, T5 vs T2b (one warm isolate each, mock KV)");
  const WL = {};
  const workloads = {
    // normal authenticated usage, 28 volunteers, 60 min: ping every 60 s, open the project every 10 min; coordinator lists projects every 5 min
    normal28: async (W, kv) => {
      for (let m = 0; m < 60; m++) {
        for (const v of VOLS.slice(0, 28)) { await call(W, kv, "GET", "/api/mc19/ping?r=%23%2F", v); if (m % 10 === 0) await call(W, kv, "GET", "/api/projects/pjon", v); }
        if (m % 5 === 0) await list(W, kv);
        NOW += 6e4;
      }
    },
    // onboarding: 28 volunteers join through the invitation link 20 s apart, each opens the project; coordinator lists every 2 min
    onboarding28: async (W, kv) => {
      for (let i = 0; i < 28; i++) {
        await call(W, kv, "GET", "/api/projects/gabung/tokon0123456789", VOLS[i]);
        await call(W, kv, "POST", "/api/projects/gabung/tokon0123456789", VOLS[i], {});
        await call(W, kv, "GET", "/api/projects/pjon", VOLS[i]);
        NOW += 2e4;
        if (i % 6 === 0) await list(W, kv);
      }
    },
    // project operations by the coordinator + public / volunteer forms (each repeated)
    projectOps: async (W, kv) => {
      for (let i = 0; i < 3; i++) { await call(W, kv, "POST", "/api/projects", USERS.koor, { name: "Proyek Baru " + i, template: false }); NOW += 1e4; await list(W, kv); NOW += 1e4; }
      for (const a of ["delete", "restore", "restore", "delete", "restore"]) { await act(W, kv, a); NOW += 3e3; await list(W, kv); NOW += 3e3; }
      for (let i = 0; i < 2; i++) { await call(W, kv, "GET", "/api/projects/pjon", USERS.koor); await call(W, kv, "POST", "/api/projects/pjon/invite", USERS.koor, { reset: true }); NOW += 2e4; }
      for (let i = 0; i < 5; i++) {
        await call(W, kv, "POST", "/api/public/daftar", null, { name: "Calon " + i, email: `calon${i}@example.test`, notionEmail: `calon${i}@example.test`, wa: "08123456789" + i, as: "relawan", programs: [] });
        await call(W, kv, "POST", "/api/akun", VOLS[i], { account: "Akun Uji", dari: "2026-12-07", sampai: "2026-12-10", tujuan: "Keperluan pengujian", sudahHubungi: true });
        await call(W, kv, "POST", "/api/aksesreq", VOLS[i + 5], { key: "laporan-uji-" + i, label: "Laporan uji", purpose: "Untuk keperluan pengujian offline T2b" });
        await call(W, kv, "POST", "/api/vol/report", VOLS[i + 10], { project: "Proyek Uji", periode: "Des 2026", done: "Sudah mengerjakan uji offline " + i, percent: 40 });
        NOW += 3e4;
      }
    },
    // identical repeated writes: double restore / double delete, re-join by an existing member, repeated identical project list
    repeated: async (W, kv) => {
      for (const a of ["restore", "restore", "restore", "delete", "delete", "delete"]) { await act(W, kv, a); NOW += 2e3; }
      for (let i = 0; i < 5; i++) { await call(W, kv, "POST", "/api/projects/gabung/tokon0123456789", VOLS[0], {}); NOW += 2e3; }
    },
    // the 40-user ping workload of T4 (60 min)
    ping40: async (W, kv) => { for (let m = 0; m < 60; m++) { for (const v of VOLS) await call(W, kv, "GET", "/api/mc19/ping?r=%23%2F", v); NOW += 6e4; } },
  };
  const onSeed = (withMembers = false) => {
    const p = proj("pjon", { invite: { on: true, approve: false, role: "Anggota", token: "tokon0123456789", uses: 0 } });
    if (withMembers) p.members.push(...VOLS.slice(0, 28).map((v) => ({ email: v.email, name: v.name, role: "Anggota" })));
    return { ...live(), projidx: ["pjlain", P, "pjon"], ["projinv:tokon0123456789"]: "pjon", "proj:pjon": p, kendali_ops: { emails: [] } };
  };
  for (const [name, run] of Object.entries(workloads)) {
    WL[name] = {};
    for (const ver of VERS) {
      for (const W of I[ver]) W.__Ea.clear();
      NOW = T0 + 864e5; // same start time for both versions
      const kv = mockKV(onSeed(name === "normal28")), n0 = calls.n, notion0 = net.notion, blocked0 = net.blocked;
      calls.status = {};
      await run(I[ver][0], kv);
      const statuses = { ...calls.status };
      const t = kv.totals();
      // same-key write frequency: max writes to one key within any 1 s and any 60 s window
      let max1s = { key: "", n: 0 }, max60s = { key: "", n: 0 };
      for (const [k, ts] of Object.entries(kv.putAt)) for (let i = 0; i < ts.length; i++) {
        const a = ts.filter((x) => x >= ts[i] && x < ts[i] + 1000).length, b = ts.filter((x) => x >= ts[i] && x < ts[i] + 6e4).length;
        if (a > max1s.n) max1s = { key: k.replace(/:.*/, ":*"), n: a };
        if (b > max60s.n) max60s = { key: k.replace(/:.*/, ":*"), n: b };
      }
      WL[name][ver] = { workerRequests: calls.n - n0, kvReads: t.gets, kvWrites: t.puts, kvDeletes: t.deletes, strict: t.strict, nonStrict: t.other, notion: net.notion - notion0, externalBlocked: net.blocked - blocked0, sameKeyMaxPer1s: max1s, sameKeyMaxPer60s: max60s, final: vis(kv), statuses, members: (kv.json("proj:pjon")?.members || []).length };
    }
  }
  // failed KV operations: the projectOps workload with every strict write failing (quota exhausted)
  WL.projectOpsQuota = {};
  for (const ver of VERS) {
    for (const W of I[ver]) W.__Ea.clear();
    NOW = T0 + 2 * 864e5;
    const kv = mockKV(onSeed(), { failPut: STRICT }), n0 = calls.n;
    await workloads.projectOps(I[ver][0], kv);
    const t = kv.totals();
    WL.projectOpsQuota[ver] = { workerRequests: calls.n - n0, kvReads: t.gets, kvWrites: t.puts, kvDeletes: t.deletes, failedWriteAttempts: t.failed.put, strict: t.strict, nonStrict: t.other, errorsKeyWrites: kv.putKeys.errors || 0 };
  }
  report.metrics.workloads = WL;
  for (const [name, r] of Object.entries(WL)) {
    const a = r.T5, b = r.T2b;
    OUT(`  ${name.padEnd(16)} requests ${a.workerRequests}→${b.workerRequests} · reads ${a.kvReads}→${b.kvReads} (${pct(a.kvReads, b.kvReads)}) · writes ${a.kvWrites}→${b.kvWrites} (${pct(a.kvWrites, b.kvWrites)}) · deletes ${a.kvDeletes}→${b.kvDeletes} · strict r/w/d ${a.strict.get}/${a.strict.put}/${a.strict.delete}→${b.strict.get}/${b.strict.put}/${b.strict.delete} · non-strict r/w/d ${a.nonStrict.get}/${a.nonStrict.put}/${a.nonStrict.delete}→${b.nonStrict.get}/${b.nonStrict.put}/${b.nonStrict.delete}${a.failedWriteAttempts !== undefined ? ` · failed write attempts ${a.failedWriteAttempts}→${b.failedWriteAttempts}` : ""}${a.sameKeyMaxPer1s ? ` · same-key max/1s ${a.sameKeyMaxPer1s.n}→${b.sameKeyMaxPer1s.n} (${b.sameKeyMaxPer1s.key}), max/60s ${a.sameKeyMaxPer60s.n}→${b.sameKeyMaxPer60s.n}` : ""}`);
  }
  const all = Object.values(WL);
  for (const n of ["normal28", "onboarding28", "projectOps", "repeated", "ping40"]) OUT(`  statuses ${n}: T5 ${JSON.stringify(WL[n].T5.statuses)} | T2b same=${JSON.stringify(WL[n].T5.statuses) === JSON.stringify(WL[n].T2b.statuses)}`);
  ok(["normal28", "onboarding28", "projectOps", "repeated", "ping40"].every((n) => JSON.stringify(WL[n].T5.statuses) === JSON.stringify(WL[n].T2b.statuses)), "identical HTTP status mix in every healthy workload (same behaviour, only KV cost differs)");
  ok(WL.onboarding28.T5.members === 29 && WL.onboarding28.T2b.members === 29, "onboarding workload is valid: 28 volunteers joined (29 members incl. coordinator) in both versions", `T5=${WL.onboarding28.T5.members} T2b=${WL.onboarding28.T2b.members}`);
  ok(all.every((r) => r.T5.workerRequests === r.T2b.workerRequests), "identical Worker requests in every workload (T2b adds no request)");
  ok(Object.entries(WL).filter(([n]) => n !== "projectOpsQuota").every(([, r]) => r.T5.notion === r.T2b.notion && r.T2b.externalBlocked === 0 && r.T5.externalBlocked === 0), "no extra Notion / external requests; no request to any other host");
  ok(all.every((r) => r.T5.nonStrict.put === r.T2b.nonStrict.put && r.T5.nonStrict.delete === r.T2b.nonStrict.delete), "non-strict KV writes and deletes identical in every workload");
  ok(all.every((r) => r.T2b.strict.put >= r.T5.strict.put && r.T2b.strict.get >= r.T5.strict.get), "strict-key operations only increase where T5 served them from the isolate cache / skipped them");
  ok(WL.projectOpsQuota.T2b.failedWriteAttempts - WL.projectOpsQuota.T5.failedWriteAttempts <= 3 && WL.projectOpsQuota.T2b.errorsKeyWrites === 0, "quota exhausted: no retry storm (failed write attempts T5 → T2b differ by at most the previously skipped writes), no 'errors' writes", `${WL.projectOpsQuota.T5.failedWriteAttempts} → ${WL.projectOpsQuota.T2b.failedWriteAttempts}`);
  ok(Object.entries(WL).filter(([n]) => n !== "projectOpsQuota").every(([, r]) => r.T2b.sameKeyMaxPer1s.n <= 1 || r.T2b.sameKeyMaxPer1s.n === r.T5.sameKeyMaxPer1s.n), "same-key writes per second: T2b never exceeds Cloudflare's 1 write/s/key where T5 did not (mock time)", JSON.stringify(Object.fromEntries(Object.entries(WL).filter(([n]) => n !== "projectOpsQuota").map(([n, r]) => [n, [r.T5.sameKeyMaxPer1s, r.T2b.sameKeyMaxPer1s]]))));
  const rd = (n) => (WL[n].T2b.kvReads - WL[n].T5.kvReads) / Math.max(1, WL[n].T5.kvReads);
  report.metrics.readIncrease = Object.fromEntries(Object.keys(WL).map((n) => [n, pct(WL[n].T5.kvReads, WL[n].T2b.kvReads)]));
  report.metrics.writeIncrease = Object.fromEntries(Object.keys(WL).map((n) => [n, pct(WL[n].T5.kvWrites, WL[n].T2b.kvWrites)]));
  ok(["normal28", "ping40"].every((n) => rd(n) < 0.15), "material-regression check: KV reads in the normal / 40-user workloads rise by less than 15 %", JSON.stringify(report.metrics.readIncrease));
} catch (e) {
  ok(false, "test run completed without crashing", (e && e.stack) || String(e));
} finally {
  Date.now = realNow;
  const v30Hash1 = sha(fs.readFileSync(B.SRC));
  ok(v30Hash0 === v30Hash1, "worker-v2-MCFITUR-30.js unchanged by the test run (sha256 before = after)", v30Hash1);
  for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info); // T7B isolation guard (replaces the obsolete "no RC in repo" check)
  report.metrics.v30sha256 = v30Hash1;
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-build"), { recursive: true, force: true });
}

report.skipped = [
  ["26. / 28. T3 frontend failure handling and T5 session lifecycle", "covered by test-t3.mjs and test-t5.mjs (app.js byte-identical to T5, verified above); run them together with this suite"],
  ["real Cloudflare KV eventual consistency (±60 s between locations)", "cannot be simulated offline; the mock KV is strongly consistent — results for two isolates are an upper bound for T2b correctness"],
  ["production KV read/write volume after T2b", "only measurable in the Cloudflare dashboard after an approved deployment"],
];
OUT("\nSKIPPED / MANUAL:");
for (const [t, why] of report.skipped) OUT(`SKIP  ${t} — ${why}`);
report.summary = { passed: pass, failed: fail, skipped: report.skipped.length };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "t2b-results.json"), JSON.stringify(report, null, 1));
OUT(`\n${pass} passed, ${fail} failed, ${report.skipped.length} skipped → alat-uji/mcfitur31/work/t2b-results.json`);
process.exit(fail ? 1 : 0);
