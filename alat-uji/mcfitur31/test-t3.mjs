// MCFITUR-31 T3 (F2c) — frontend runtime tests. Offline only, mocked fetch / KV / DOM; no browser, no production service.
// The real, unmodified functions of app.js (blob Fn) are cut out of MCFITUR-30 and of the T3 build and executed in node:vm
// (see fnsandbox.mjs). Every mutation call site changed by T3 is driven through its real event handler.
// A few scenarios go end-to-end: the frontend's ft() talks to the real T3 worker handler with a failing mock KV.
// usage (from notion-setup/): node alat-uji/mcfitur31/test-t3.mjs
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
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-t3-"));
const v30Hash0 = sha(fs.readFileSync(B.SRC));

// ---------- responses ----------
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const HTML = (status) => new Response("<html><body>502 Bad Gateway</body></html>", { status, headers: { "content-type": "text/html" } });
const NET = () => { throw new TypeError("Failed to fetch"); };
function deferred() { let res; const p = new Promise((r) => (res = r)); return { p, res }; }
// fetch router for the sandbox: [regex on "METHOD /path", handler]
function router(routes) {
  const calls = [];
  const f = async (url, init = {}) => {
    const method = String(init.method || "GET").toUpperCase(), p = String(url);
    calls.push({ method, p, body: init.body });
    // a fixture may hand back the same Response object for every call: serve a fresh clone (the original stays unread)
    for (const [re, h] of routes) if (re.test(`${method} ${p}`)) { const r = await h({ method, p, init }); return r instanceof Response ? r.clone() : r; }
    return J({});
  };
  f.calls = calls;
  f.count = (re) => calls.filter((c) => re.test(`${c.method} ${c.p}`)).length;
  return f;
}
const evt = (target) => ({ preventDefault() {}, target, currentTarget: target });
const btn = (props = {}) => S.makeEl("button", { className: "btn btn-primary", innerHTML: "Kirim", ...props });

let v30js, t3js, built;
try {
  // =====================================================================
  section("Build integrity (T1+T2+F15+T3)");
  const o1 = path.join(TMP, "b1", "w.js"), o2 = path.join(TMP, "b2", "w.js");
  const b1 = B.build(B.SRC, o1), b2 = B.build(B.SRC, o2);
  ok(b1.sha256 === b2.sha256, "build is deterministic (2 builds, identical sha256)", b1.sha256.slice(0, 16));
  report.metrics.build = { bytes: b1.bytes, sha256: b1.sha256, stage: b1.stage };
  built = fs.readFileSync(o1, "utf8");
  const v30Lines = fs.readFileSync(B.SRC, "utf8").split(/\r?\n/), tLines = built.split(/\r?\n/);
  v30js = B.readBlob(v30Lines, "Fn");
  t3js = B.readBlob(tLines, "Fn");
  for (const blob of ["Jn", "zn", "Hn"]) ok(B.readBlob(v30Lines, blob) === B.readBlob(tLines, blob), `frontend blob ${blob} byte-identical to MCFITUR-30`);
  ok(t3js === B.patchClient(v30js) && B.patchClient(v30js) === B.patchClientT5(B.patchClientT4(B.patchClientT3(v30js))), "app.js (Fn) = MCFITUR-30 app.js + exactly the T3 patches + the T4 presence-card patch + the T5 lifecycle patches (nothing else changed)", `${B.loadClientPatches().length} T3 patches`);
  let parses = true;
  try { new vm.Script(t3js); } catch (e) { parses = false; }
  ok(parses, "extracted frontend JavaScript (T3 app.js) parses");
  const chk = spawnSync(process.execPath, ["--check", o1], { encoding: "utf8" });
  ok(chk.status === 0, "worker JavaScript syntax (node --check)", chk.stderr.slice(0, 200));
  ok(t3js.includes("function mc31Out(){if(mc31Ended)return!1;"), "F4 session cleanup present only in its approved T5 form (mc31Out, replaces the old draft-marker check)");
  for (const m of ["mc31OnlineRead", "mc31AssetV", "mc31GTok", "mc31Watch", 'Request("https://mc-cache.local/mc19-online']) ok(!built.includes(m), `unapproved/deferred patch absent: ${m}`);
  const cnt = (s, re) => (s.match(re) || []).length;
  const timers = { setInterval: [cnt(v30js, /setInterval\(/g), cnt(t3js, /setInterval\(/g)], setTimeout: [cnt(v30js, /setTimeout\(/g), cnt(t3js, /setTimeout\(/g)], fetch: [cnt(v30js, /\bfetch\(/g), cnt(t3js, /\bfetch\(/g)], T: [cnt(v30js, /[^\w$.]T\(/g), cnt(t3js, /[^\w$.]T\(/g)], F: [cnt(v30js, /[^\w$.]F\(\)/g), cnt(t3js, /[^\w$.]F\(\)/g)] };
  report.metrics.callCounts = timers;
  ok(timers.setInterval[0] === timers.setInterval[1] && timers.setTimeout[0] === timers.setTimeout[1], "no new timers / polling (setInterval & setTimeout counts unchanged)", JSON.stringify({ setInterval: timers.setInterval, setTimeout: timers.setTimeout }));
  ok(timers.fetch[0] === timers.fetch[1] && timers.T[0] === timers.T[1], "no new request call sites (fetch( and T( counts unchanged)", JSON.stringify({ fetch: timers.fetch, T: timers.T }));
  ok(t3js.includes('setInterval(()=>document.visibilityState==="visible"&&we(),12e4)') && t3js.includes("mc19_online") === v30js.includes("mc19_online"), "notification polling and presence code untouched (T4/T5/F5 not included)");

  // ---------- binding helpers ----------
  const common = (js) => {
    const qe = js.match(/class qe extends Error\{\}/)[0];
    const da = js.match(/const Da=new Map,As=\/\^\([^)]*\)\/;/)[0];
    const parts = [qe, da, S.extractFn(js, "T"), S.extractFn(js, "ft"), S.extractFn(js, "y"), S.extractFn(js, "K")];
    if (js.includes("const mc31Unk=")) {
      const a = js.indexOf("const mc31Unk="), j = S.extractFn(js, "mc31Join"), b = js.indexOf(j) + j.length;
      parts.push(js.slice(a, b));
    }
    // T5 session-lifecycle helpers (mc31Gen / mc31Out …) used by ft() of the active build
    if (js.includes("let mc31Gen=")) parts.push(js.slice(js.indexOf("let mc31Gen="), js.indexOf("\n/* MCFITUR-31 T3 (F2c)")));
    return parts;
  };
  const BASE = { v30: common(v30js), t3: common(t3js) };
  const SRC = { v30: v30js, t3: t3js };
  const fnCache = new Map();
  const fnSrc = (ver, name) => { const k = ver + ":" + name; if (!fnCache.has(k)) fnCache.set(k, S.extractFn(SRC[ver], name)); return fnCache.get(k); };
  // new sandbox with the given fetch + stubs; returns bound functions
  function sandbox(ver, fetchImpl, extra = {}, fns = []) {
    const sb = S.makeEnv({ fetch: fetchImpl, q() { sb.log.q++; }, ...extra });
    const names = ["T", "ft", "y", "K", ...(ver === "t3" ? ["mc31Note", "mc31Warn", "mc31Fail", "mc31Text", "mc31Hold", "mc31Join"] : []), ...fns];
    sb.fn = S.bind(sb, [...BASE[ver], ...fns.map((n) => fnSrc(ver, n))], names);
    return sb;
  }
  const notes = (sb) => sb.toastTexts(); // still visible (after time passed)
  const hasText = (sb, s) => notes(sb).some((t) => t.text.includes(s)); // still visible
  const everText = (sb, s) => sb.log.toasts.some((t) => t.text.includes(s)); // shown at some point
  const successToast = (sb, s) => sb.log.toasts.some((t) => t.cls === "toast " && t.text.includes(s));
  const noWarn = (sb) => !sb.log.toasts.some((t) => t.cls !== "toast "); // no error/warning/notice at all

  // =====================================================================
  section("T3 · shared API helper ft()/T(): response categories (v30 vs T3)");
  async function apiCall(ver, resp, method = "POST") {
    const f = router([[/./, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f);
    let r, e;
    try { r = await sb.fn.T("projects", method === "GET" ? {} : { method, body: { a: 1 } }); } catch (x) { e = x; }
    return { r, e, sb, f };
  }
  {
    const a = await apiCall("v30", J({ ok: true, id: "p1" })), b = await apiCall("t3", J({ ok: true, id: "p1" }));
    ok(JSON.stringify(a.r) === JSON.stringify(b.r) && !b.e, "A. complete success: identical result", JSON.stringify(b.r));
    const c = await apiCall("t3", J({ error: B.STRICT_MSG }, 503));
    ok(c.e && c.e.status === 503 && c.e.message === B.STRICT_MSG && !c.e.partial && !c.e.unknown && c.f.calls.length === 1, "B. HTTP 503 complete failure → rejected, not partial/unknown, not retried");
    const d30 = await apiCall("v30", J({ error: B.PARTIAL_MSG, partial: true }, 503)), d = await apiCall("t3", J({ error: B.PARTIAL_MSG, partial: true }, 503));
    ok(d.e && d.e.partial === true && d.e.status === 503 && d.e.message === B.PARTIAL_MSG && d.f.calls.length === 1, "C. HTTP 503 partial:true → error flagged partial, not retried", `v30 flag=${d30.e && d30.e.partial}`);
    const n30 = await apiCall("v30", NET), n = await apiCall("t3", NET);
    ok(/Coba lagi/.test(n30.e.message), "BUG in MCFITUR-30: network failure on a mutation says 'klik Coba lagi' (blind retry, outcome unknown)", n30.e.message);
    ok(n.e && n.e.unknown === true && n.e.message === B.UNKNOWN_MSG && n.f.calls.length === 1, "E. network failure / timeout on a mutation → UNKNOWN outcome, no retry, no 'try again' advice");
    const m30 = await apiCall("v30", () => new Response("<html>oops</html>", { status: 200 })), m = await apiCall("t3", () => new Response("<html>oops</html>", { status: 200 }));
    ok(!m30.e && m30.r && m30.r.error, "BUG in MCFITUR-30: unreadable 200 body on a mutation is returned as SUCCESS", JSON.stringify(m30.r));
    ok(m.e && m.e.unknown === true, "E. malformed 200 response on a mutation → UNKNOWN outcome (never success)");
    const g502 = await apiCall("t3", HTML(502));
    ok(g502.e && g502.e.unknown === true && g502.f.calls.length === 1, "E. 502/504 HTML (gateway timeout) on a mutation → UNKNOWN, not retried");
    const e500 = await apiCall("t3", J({ error: "Notion sedang sibuk" }, 500)), e500v = await apiCall("v30", J({ error: "Notion sedang sibuk" }, 500));
    ok(e500.e.unknown === true && e500.e.message === e500v.e.message, "unexpected 500 on a mutation → flagged unknown; message text unchanged for all other screens");
    const v400 = await apiCall("t3", J({ error: "Nama proyek wajib diisi" }, 400)), v400v = await apiCall("v30", J({ error: "Nama proyek wajib diisi" }, 400));
    ok(v400.e.message === v400v.e.message && v400.e.status === 400 && !v400.e.unknown && !v400.e.partial, "validation error (400): identical message, not partial/unknown");
    const u401 = await apiCall("t3", J({ error: "Silakan masuk" }, 401)), u401v = await apiCall("v30", J({ error: "Silakan masuk" }, 401));
    ok(u401.e.message === u401v.e.message && u401.sb.log.Ti === 1 && u401v.sb.log.Ti === 1, "401 (expired / invalid session): identical behaviour (landing re-render, 'Sesi berakhir')");
    const f403 = await apiCall("t3", J({ error: "Hanya Koordinator" }, 403)), f403v = await apiCall("v30", J({ error: "Hanya Koordinator" }, 403));
    ok(f403.e.message === f403v.e.message && !f403.e.unknown, "403 (authorization): identical message, not flagged");
    let gn = 0;
    const gNet30 = await apiCall("v30", () => (gn++, NET()), "GET"), gn30 = gn; gn = 0;
    const gNet = await apiCall("t3", () => (gn++, NET()), "GET");
    ok(gNet.e.message === gNet30.e.message && gn === 2 && gn30 === 2 && !gNet.e.unknown, "GET (reads) unchanged: network error retried once, same message", `attempts v30=${gn30} T3=${gn}`);
    const gBad = await apiCall("t3", () => new Response("x", { status: 200 }), "GET"), gBad30 = await apiCall("v30", () => new Response("x", { status: 200 }), "GET");
    ok(JSON.stringify(gBad.r) === JSON.stringify(gBad30.r), "GET with unreadable body: unchanged");
  }

  // =====================================================================
  section("T3 · shared UI helpers (persistent notice, warnings, lock)");
  {
    const sb = sandbox("t3", router([]));
    sb.fn.y("Tersimpan", "");
    const n = sb.fn.mc31Note(B.PARTIAL_MSG);
    sb.elapse();
    ok(!hasText(sb, "Tersimpan") && hasText(sb, B.PARTIAL_MSG), "ordinary toast auto-hides; partial/unknown notice stays until closed");
    ok(n.attrs.role === "alert" && n.children[0].attrs["aria-label"] === "Tutup pesan", "notice is announced (role=alert) and has an accessible close button");
    n.children[0].onclick();
    ok(!hasText(sb, B.PARTIAL_MSG), "close button removes the notice");
    sb.fn.mc31Note('<img src=x onerror="alert(1)">');
    ok(notes(sb)[0].text.startsWith("<img") && sb.toasts.children[0].innerHTML === "", "notice text is rendered as text (no HTML injection)");
    ok(sb.fn.mc31Warn({ ok: true }) === false && sb.fn.mc31Warn({ ok: true, warnings: [B.RESTORE_WARN] }) === true && hasText(sb, B.RESTORE_WARN), "warnings[] → separate 'gold' notice; none → nothing");
    const b1 = btn({ disabled: true }), b2 = btn({ disabled: true }), b3 = btn({ disabled: true });
    sb.fn.K(b1, true);
    const e1 = new Error(B.STRICT_MSG);
    ok(sb.fn.mc31Fail(e1, b1) === false && b1.disabled === false, "complete failure → error toast, button re-enabled (safe to correct & retry)");
    const e2 = Object.assign(new Error(B.PARTIAL_MSG), { partial: true });
    ok(sb.fn.mc31Fail(e2, b2) === true && b2.disabled === true && /jangan kirim ulang/.test(b2.textContent), "partial → button stays disabled with 'jangan kirim ulang'", b2.textContent);
    const e3 = Object.assign(new Error("Notion sedang sibuk"), { unknown: true });
    ok(sb.fn.mc31Fail(e3, b3) === true && b3.disabled === true && sb.fn.mc31Text(e3).startsWith(B.UNKNOWN_MSG) && sb.fn.mc31Text(e3).includes("Notion sedang sibuk"), "unknown → locked; message explains the result is not confirmed (+ server detail)");
  }

  // ---------- site fixtures ----------
  const FORM = (fields = {}) => S.makeEl("form", { __fields: fields, ...Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, S.makeEl("input", { value: v })])) });

  // =====================================================================
  section("T3 · create project (ni) — POST /api/projects");
  async function createProject(ver, resp, opts = {}) {
    const f = router([[/^GET \/api\/members/, () => J({ members: [] })], [/^GET \/api\/pengajuan/, () => J({ items: {} })], [/^POST \/api\/projects$/, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f, { _: () => S.makeEl("div") }, ["ni"]);
    await sb.fn.ni(true, {});
    const form = FORM({ name: "Proyek Uji", goal: "", start: "", end: "" });
    form.proposal = S.makeEl("select", { value: "", selectedOptions: [] });
    form.tplk = S.makeEl("input", { value: "kosong" });
    form.jenis = S.makeEl("input", { value: "internal" });
    const b = sb.el("button.btn-primary", { innerHTML: "Buat proyek" });
    const run = () => sb.reg.get("#pjf").onsubmit(evt(form));
    const p1 = run();
    const busy = b.disabled;
    const p2 = opts.double ? run() : null;
    if (opts.hold) return { sb, f, b, busy, form };
    await p1; await p2; await S.flush();
    const p3 = opts.again ? run() : null; await p3; await S.flush();
    sb.elapse();
    return { sb, f, b, busy, form, posts: f.count(/^POST \/api\/projects$/) };
  }
  {
    const s = await createProject("t3", J({ ok: true, id: "pnew" }));
    ok(s.busy && successToast(s.sb, "Proyek dibuat") && noWarn(s.sb) && s.sb.env.location.hash === "#/proyek/pnew" && s.sb.log.q === 1, "1. success: loading state, success toast, modal closed, navigates to the new project (unchanged)");
    const c = await createProject("t3", J({ error: B.STRICT_MSG }, 503), { again: true });
    ok(c.b.disabled === false && c.sb.log.q === 0 && c.sb.env.location.hash === "#/" && c.form.name.value === "Proyek Uji" && c.posts === 2, "2. 503 complete failure: error shown, button re-enabled, modal + typed data kept, manual retry possible", JSON.stringify({ dis: c.b.disabled, q: c.sb.log.q, hash: c.sb.env.location.hash, name: c.form.name.value, posts: c.posts }));
    const p30 = await createProject("v30", J({ error: B.PARTIAL_MSG, partial: true }, 503), { again: true });
    ok(p30.b.disabled === false && p30.posts === 2, "BUG in MCFITUR-30: after a partial failure the button is re-enabled; a second click creates a duplicate project", `POSTs=${p30.posts}`);
    const p = await createProject("t3", J({ error: B.PARTIAL_MSG, partial: true }, 503), { again: true });
    ok(p.b.disabled === true && p.posts === 1 && hasText(p.sb, B.PARTIAL_MSG) && !successToast(p.sb, "Proyek dibuat") && p.sb.log.q === 0, "3. 503 partial: persistent warning (survives auto-hide), button locked, re-submit ignored (1 POST), no success");
    const n = await createProject("t3", NET, { again: true });
    ok(n.b.disabled === true && n.posts === 1 && hasText(n.sb, B.UNKNOWN_MSG) && n.form.name.value === "Proyek Uji", "6. network timeout: 'result not confirmed' notice, no auto-retry, re-submit blocked, data kept in the form");
    const m = await createProject("t3", () => new Response("garbled", { status: 200 }));
    ok(m.b.disabled === true && hasText(m.sb, B.UNKNOWN_MSG) && m.sb.env.location.hash === "#/", "7. malformed 200 response: no success, no navigation, unknown-outcome notice");
    const d = deferred();
    const h = await createProject("t3", () => d.p, { double: true, hold: true });
    await S.flush();
    ok(h.busy && h.b.disabled && /spinner/.test(h.b.innerHTML) && h.f.count(/^POST \/api\/projects$/) === 1, "8./9. double submit while in flight → 1 request; button disabled with spinner during the request");
    d.res(J({ error: B.STRICT_MSG }, 503)); await S.flush();
    ok(h.b.disabled === false && h.b.innerHTML === "Buat proyek", "9. loading state ends on failure: label restored, control re-enabled");
    const v = await createProject("t3", J({ error: "Nama proyek wajib diisi" }, 400));
    ok(v.b.disabled === false && everText(v.sb, "Nama proyek wajib diisi") && !hasText(v.sb, "Nama proyek wajib diisi"), "23. validation error: normal error toast (auto-hides) and button re-enabled, as before");
  }

  // =====================================================================
  section("T3 · project restore (qr) and delete (vi) — /api/proyek36/web/<id>/restore|delete");
  const LIST = { isK: true, canCreateNotion: false, web: [], notion: [], trash: [{ id: "pw1", name: "Proyek Lama", deletedAt: "2026-12-01T00:00:00Z" }], opts: {} };
  async function restore(ver, resp, extra = {}) {
    const f = router([[/^GET \/api\/proyek36/, () => J(LIST)], [/^POST \/api\/proyek36\/web\/pw1\/restore$/, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f, extra, ["qr"]);
    const b = btn({ dataset: { prs: "pw1" }, innerHTML: "Pulihkan" });
    sb.list("[data-prs]", [b]);
    await sb.fn.qr(undefined, new URLSearchParams());
    let thrown = null;
    await Promise.resolve(b.onclick()).catch((x) => (thrown = x));
    await S.flush();
    const again = b.disabled ? null : await Promise.resolve(b.onclick()).catch(() => {});
    await S.flush(); sb.elapse();
    return { sb, f, b, thrown, posts: f.count(/restore$/) };
  }
  {
    const s = await restore("t3", J({ ok: true }));
    ok(successToast(s.sb, "Proyek dipulihkan") && s.sb.log.F === 1 && noWarn(s.sb), "1. restore success: toast + one refresh, no warning (unchanged)");
    const w30 = await restore("v30", J({ ok: true, warnings: [B.RESTORE_WARN] })), w = await restore("t3", J({ ok: true, warnings: [B.RESTORE_WARN] }));
    ok(!everText(w30.sb, B.RESTORE_WARN), "BUG in MCFITUR-30: restore warnings are ignored");
    ok(successToast(w.sb, "Proyek dipulihkan") && hasText(w.sb, B.RESTORE_WARN) && w.sb.log.F === 1, "4./17. HTTP 200 + warnings: success shown AND the warning shown separately (persists), one refresh");
    const p30 = await restore("v30", J({ error: B.RESTORE_PARTIAL_MSG, partial: true }, 503)), p = await restore("t3", J({ error: B.RESTORE_PARTIAL_MSG, partial: true }, 503));
    ok(p30.sb.log.F === 0 && !hasText(p30.sb, B.RESTORE_PARTIAL_MSG), "MCFITUR-30: partial restore message auto-hides, list not refreshed");
    ok(hasText(p.sb, B.RESTORE_PARTIAL_MSG) && p.sb.log.F === 1 && p.posts === 1, "13. partial restore: persistent notice + exactly ONE refresh, no automatic repeat");
    // stale refresh: list re-rendered again with the project still in the trash → the notice is still there
    await p.sb.fn.qr(undefined, new URLSearchParams()); p.sb.elapse();
    ok(hasText(p.sb, B.RESTORE_PARTIAL_MSG), "15. stale refresh (project still listed in Sampah): warning preserved, not treated as proof of failure");
    const rf = await restore("t3", J({ ok: true, warnings: [B.RESTORE_WARN] }), { F() { throw new Error("refresh failed"); } });
    ok(hasText(rf.sb, B.RESTORE_WARN) && rf.posts === 1, "14. refresh failure after a warned restore: warning preserved, restore not repeated");
    const c = await restore("t3", J({ error: B.STRICT_MSG }, 503));
    ok(c.b.disabled === false && c.sb.log.F === 0 && c.posts === 2, "restore complete failure: error, button re-enabled (restore is idempotent, manual retry allowed)", JSON.stringify({ dis: c.b.disabled, F: c.sb.log.F, posts: c.posts }));
  }
  async function del(ver, resp) {
    const f = router([[/^POST \/api\/proyek36\/web\/pw1\/delete$/, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f, { ca: async () => true, Ye() {} }, ["vi"]);
    await sb.fn.vi("web:pw1", [{ source: "web", id: "pw1", name: "Proyek Lama" }]);
    await S.flush(); sb.elapse();
    return { sb, f };
  }
  {
    const s = await del("t3", J({ ok: true }));
    ok(s.sb.env.location.hash === "#/proyek" && s.sb.log.F === 1 && successToast(s.sb, "dipindah ke Sampah") && noWarn(s.sb), "delete success: toast, back to the list + refresh (unchanged)");
    const p30 = await del("v30", J({ error: B.DELETE_PARTIAL_MSG, partial: true }, 503)), p = await del("t3", J({ error: B.DELETE_PARTIAL_MSG, partial: true }, 503));
    ok(!hasText(p30.sb, B.DELETE_PARTIAL_MSG) && p30.sb.log.F === 0, "MCFITUR-30: partial delete shown as a 7-second error, list not refreshed");
    ok(hasText(p.sb, B.DELETE_PARTIAL_MSG) && p.sb.log.F === 1 && p.sb.env.location.hash === "#/proyek" && p.f.calls.length === 1 && !everText(p.sb, "dipindah ke Sampah"), "16. partial delete: persistent notice, no success toast, one refresh, no automatic repeat");
    const c = await del("t3", J({ error: B.STRICT_MSG }, 503));
    ok(c.sb.log.F === 0 && c.sb.env.location.hash === "#/" && c.f.calls.length === 1, "16. delete complete failure: error, project not removed from the view, no refresh");
  }

  // =====================================================================
  section("T3 · invitation link reset (mcPjInvite) — POST /api/projects/<id>/invite {reset:true}");
  async function invReset(ver, resp) {
    const f = router([[/^POST \/api\/projects\/pw1\/invite$/, typeof resp === "function" ? resp : () => resp]]);
    const modal = S.makeEl("div");
    const sb = sandbox(ver, f, { _: () => modal, ca: async () => true }, ["mcPjInvite", "mcPjInvUrl"]);
    const t = { name: "Proyek Uji", canEdit: true, invite: { token: "tokold", on: true, approve: false, role: "Anggota" }, joinReq: [], members: [] };
    await sb.fn.mcPjInvite(t, "pw1");
    await sb.reg.get("#shrs").onclick(); await S.flush(); sb.elapse();
    return { sb, f, t, modal };
  }
  {
    const s = await invReset("t3", J({ ok: true, invite: { token: "toknew", on: true } }));
    ok(s.t.invite.token === "toknew" && s.modal.innerHTML.includes("/gabung/toknew"), "reset success: new link shown (unchanged)");
    const c = await invReset("t3", J({ error: B.STRICT_MSG }, 503));
    ok(c.t.invite.token === "tokold" && c.modal.innerHTML.includes("/gabung/tokold") && c.f.calls.length === 1, "reset failure: the old (still valid, T2) link stays displayed; no retry");
    const n = await invReset("t3", NET);
    ok(n.t.invite.token === "tokold" && hasText(n.sb, B.UNKNOWN_MSG), "reset unknown outcome: old link displayed + persistent 'reload to check' notice");
  }

  // =====================================================================
  section("T3 · registration decision (dd) — POST /api/daftar/<id>/decide (warnings / joinFailed)");
  const DAFTAR = { items: [{ id: "d1", status: "Menunggu", as: "relawan", name: "Relawan Uji", email: "relawan5@example.test", wa: "0812", programs: [{ id: "pjA", name: "Proyek A" }, { id: "pjB", name: "Proyek B" }] }] };
  async function approve(ver, resp) {
    const f = router([[/^GET \/api\/daftar/, () => J(DAFTAR)], [/^GET \/api\/anggota/, () => J({ items: [] })], [/^POST \/api\/daftar\/d1\/decide$/, typeof resp === "function" ? resp : () => resp]]);
    let opts;
    const sb = sandbox(ver, f, { je: (l, x, o) => (opts = o), cd: async () => "Diterima.", mc19CfMount() {} }, ["dd"]);
    sb.list("[data-dok]", [btn({ dataset: { dok: "d1" } })]);
    sb.list("[data-dno]", [btn({ dataset: { dno: "d1" } })]);
    await sb.fn.dd();
    await sb.lists.get("[data-dok]")[0].onclick();
    await opts.done(); await S.flush(); sb.elapse();
    return { sb, f, decides: f.count(/decide$/) };
  }
  {
    const s = await approve("t3", J({ ok: true, item: { id: "d1", status: "Diterima" } }));
    ok(noWarn(s.sb) && s.sb.log.F === 1 && s.decides === 1, "1. approval success: no warning, one refresh (unchanged)");
    const res = { ok: true, item: { id: "d1", status: "Diterima" }, warnings: [B.JOIN_WARN], joinFailed: ["pjB"] };
    const w30 = await approve("v30", J(res)), w = await approve("t3", J(res));
    ok(noWarn(w30.sb), "BUG in MCFITUR-30: warnings / joinFailed ignored — coordinator sees plain success");
    const txt = notes(w.sb).map((x) => x.text).join(" | ");
    ok(hasText(w.sb, B.JOIN_WARN) && txt.includes("Proyek B") && !txt.includes("Proyek A") && w.decides === 1 && w.sb.log.F === 1, "5./18. HTTP 200 + joinFailed: decision saved + membership incomplete shown separately, names the project, no automatic re-approval", txt.slice(0, 120));
    const j = await approve("t3", J({ ok: true, item: {}, joinFailed: ["pjZ"] }));
    ok(hasText(j.sb, "belum berhasil ditambahkan") && hasText(j.sb, "1 proyek"), "joinFailed without warnings text → fallback message (unknown project id → count only)");
    const c = await approve("t3", J({ error: B.STRICT_MSG }, 503));
    ok(everText(c.sb, B.STRICT_MSG) && !hasText(c.sb, B.STRICT_MSG) && c.decides === 1 && c.sb.log.F === 1, "approval complete failure: error toast (auto-hides), list refreshed, not repeated");
  }
  {
    // rejection form: loading state + double submit
    const d = deferred();
    const f = router([[/^GET \/api\/daftar/, () => J(DAFTAR)], [/^POST \/api\/daftar\/d1\/decide$/, () => d.p]]);
    const sb = sandbox("t3", f, { _: () => S.makeEl("div"), mc19CfMount() {} }, ["dd"]);
    sb.list("[data-dok]", []); sb.list("[data-dno]", [btn({ dataset: { dno: "d1" } })]);
    await sb.fn.dd();
    sb.lists.get("[data-dno]")[0].onclick();
    const b = sb.el("button.btn-danger", { innerHTML: "Tolak" });
    const form = FORM({}); form.reason = S.makeEl("textarea", { value: "Kuota relawan penuh" });
    const r1 = sb.reg.get("#dno37").onsubmit(evt(form)), r2 = sb.reg.get("#dno37").onsubmit(evt(form));
    await S.flush();
    ok(f.count(/decide$/) === 1 && b.disabled, "8. rejection: second submit while in flight ignored (1 request), button disabled");
    d.res(J({ error: B.STRICT_MSG }, 503)); await r1; await r2; await S.flush();
    ok(b.disabled === false && form.reason.value === "Kuota relawan penuh", "rejection failure: button re-enabled, typed reason kept");
  }

  // =====================================================================
  section("T3 · page-access decision (td) — POST /api/aksesreq/<id>/decide");
  const AKS = { isK: true, items: [{ id: "a1", status: "Menunggu", key: "keuangan", label: "Keuangan", name: "Relawan Uji", email: "relawan5@example.test" }] };
  async function akDecide(ver, resp, approveIt = true) {
    const f = router([[/^GET \/api\/aksesreq/, () => J(AKS)], [/^POST \/api\/aksesreq\/a1\/decide$/, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f, { _: () => S.makeEl("div") }, ["td"]);
    sb.list("[data-akok]", [btn({ dataset: { akok: "a1" } })]); sb.list("[data-akno]", [btn({ dataset: { akno: "a1" } })]);
    await sb.fn.td(new URLSearchParams());
    sb.lists.get(approveIt ? "[data-akok]" : "[data-akno]")[0].onclick();
    const b = sb.el("button:not([data-close])", { innerHTML: "Setujui & beri akses" });
    const form = FORM({}); form.reason = S.makeEl("textarea", { value: "Untuk laporan Desember" }); form.until = S.makeEl("input", { value: "" });
    await sb.reg.get("#akd36").onsubmit(evt(form));
    await S.flush();
    const second = b.disabled ? "blocked" : await sb.reg.get("#akd36").onsubmit(evt(form));
    await S.flush(); sb.elapse();
    return { sb, f, b, form, posts: f.count(/decide$/) };
  }
  {
    const s = await akDecide("t3", J({ ok: true }));
    ok(s.sb.log.q === 1 && s.sb.log.F === 1, "1. access approval success: modal closed + refresh (unchanged)");
    const p30 = await akDecide("v30", J({ error: B.ACCESS_PARTIAL_MSG, partial: true }, 503));
    ok(p30.b.disabled === false && p30.posts === 2, "MCFITUR-30: after a partial approval the approve button is active again (re-approval attempt; refused by the server since T2)", `POSTs=${p30.posts}`);
    const p = await akDecide("t3", J({ error: B.ACCESS_PARTIAL_MSG, partial: true }, 503));
    ok(hasText(p.sb, B.ACCESS_PARTIAL_MSG) && hasText(p.sb, "Hak Akses") && !everText(p.sb, "Akses diberikan") && p.posts === 1 && p.sb.log.q === 1 && p.sb.log.F === 1, "19. partial approval: persistent notice 'decision saved, access NOT applied → menu Hak Akses', never 'Akses diberikan', no repeat, list refreshed");
    const c = await akDecide("t3", J({ error: B.STRICT_MSG }, 503));
    ok(c.b.disabled === false && c.sb.log.q === 0 && c.form.reason.value === "Untuk laporan Desember", "access decision complete failure: error, button re-enabled, modal + reason kept", JSON.stringify({ dis: c.b.disabled, q: c.sb.log.q, reason: c.form.reason.value, posts: c.posts }));
    const n = await akDecide("t3", NET);
    ok(n.b.disabled === true && n.sb.log.q === 0 && n.posts === 1 && hasText(n.sb, B.UNKNOWN_MSG), "access decision unknown outcome: modal kept, button locked, no repeat");
    const fb = await akDecide("t3", J({ error: "Hanya Koordinator" }, 403));
    ok(fb.b.disabled === false && !everText(fb.sb, "Hak Akses"), "24. 403 (not a coordinator): plain error, no admin recovery guidance shown");
  }

  // =====================================================================
  section("T3 · account-request decision (Ee) — POST /api/akun/<id>/setujui|tolak|…");
  const AKUN = { isK: true, isOp: false, items: [], all: [], mine: [], members: [], operators: [], koordinator: [], me: { name: "Koordinator Uji" }, accounts: [] };
  async function akunDecide(ver, resp) {
    const f = router([[/^GET \/api\/akun/, () => J(AKUN)], [/^POST \/api\/akun\/r1\/setujui$/, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f, { xa: async () => "Silakan dipakai", ca: async () => true }, ["Ee"]);
    const b = btn({ dataset: { ak: "setujui", id: "r1" }, innerHTML: "Setujui" });
    sb.list("[data-ak]", [b]);
    await sb.fn.Ee();
    const p1 = b.onclick(), p2 = b.onclick();
    await p1; await p2; await S.flush();
    const p3 = b.disabled ? null : b.onclick(); await p3; await S.flush(); sb.elapse();
    return { sb, f, b, posts: f.count(/setujui$/), gets: f.count(/^GET \/api\/akun/) };
  }
  {
    const s = await akunDecide("t3", J({ ok: true, item: {} }));
    ok(s.posts === 1 && s.gets === 2, "account decision success: one request even on double click, list re-rendered once", `POST=${s.posts} GET=${s.gets}`);
    const c = await akunDecide("t3", J({ error: B.STRICT_MSG }, 503));
    ok(c.b.disabled === false && c.posts === 2, "20. account approval failure (T2: nothing saved, nothing notified): error, button re-enabled, manual retry possible");
    const n30 = await akunDecide("v30", NET), n = await akunDecide("t3", NET);
    ok(n30.posts >= 2, "MCFITUR-30: unknown outcome, decision can be clicked again (possible duplicate notification)", `POSTs=${n30.posts}`);
    ok(n.b.disabled === true && n.posts === 1 && hasText(n.sb, B.UNKNOWN_MSG), "account decision unknown outcome: locked, notice, no repeat");
    // cancelling the note dialog must not leave the button locked and must not send anything
    const fx = router([[/^GET \/api\/akun/, () => J(AKUN)], [/^POST/, () => J({ ok: true })]]);
    const sx = sandbox("t3", fx, { xa: async () => null, ca: async () => false }, ["Ee"]);
    const bx = btn({ dataset: { ak: "setujui", id: "r1" }, innerHTML: "Setujui" }), cx = btn({ dataset: { ak: "cabut", id: "r1" }, innerHTML: "Akses dicabut" });
    sx.list("[data-ak]", [bx, cx]);
    await sx.fn.Ee(); await bx.onclick(); await cx.onclick(); await S.flush();
    ok(bx.disabled === false && cx.disabled === false && fx.count(/^POST/) === 0, "account decision: cancelling the note / confirm dialog re-enables the button, nothing sent");
  }

  // =====================================================================
  section("T3 · record → index submissions: account request (hr), page-access request (ad), volunteer report (Ar)");
  async function submitForm(ver, fnName, call, formSel, fields, route, resp) {
    const f = router([[route, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f, { _: () => S.makeEl("div"), le: async () => false, G: () => "2026-12-07", B: () => "", mt: () => "" }, [fnName]);
    await call(sb.fn[fnName], sb);
    const form = sb.reg.get(formSel); // the real handler was attached to this element by the page function
    form.__fields = fields;
    for (const [k, v] of Object.entries(fields)) form[k] = S.makeEl("input", { value: v, checked: false });
    const b = sb.el("button.btn-primary", { innerHTML: "Kirim" });
    const run = () => form.onsubmit(evt(form));
    await run(); await S.flush();
    const again = b.disabled ? null : run(); await again; await S.flush(); sb.elapse();
    return { sb, f, b, posts: f.count(route), form };
  }
  const SITES = [
    ["hr", (fn) => fn({ koordinator: [{ name: "Koordinator Uji", wa: "0812" }], me: { name: "Relawan", divisi: "Volunteer", level: "Volunteer" }, accounts: [] }), "#ak31form", { account: "Canva", dari: "2026-12-07", sampai: "2026-12-08", tujuan: "Desain poster", sudah: "" }, /^POST \/api\/akun$/, B.PARTIAL_MSG, "account request"],
    ["ad", (fn) => fn("keuangan", "Keuangan"), "#ak36f", { purpose: "Perlu melihat laporan bulan ini", need: "", until: "" }, /^POST \/api\/aksesreq$/, B.PARTIAL_MSG, "page-access request"],
    ["Ar", async (fn, sb) => { fn("laporan", { isLead: false, reports: [], projects: [{ name: "Proyek A", percent: 0 }] }, () => {}, false); await sb.reg.get("#vrep33").onclick(); }, "#vrf", { project: "Proyek A", periode: "Minggu 1", done: "Membuat poster", next: "", kendala: "", percent: "50", link: "" }, /^POST \/api\/vol\/report$/, B.PARTIAL_MSG, "volunteer report"],
  ];
  for (const [fnName, call, sel, fields, route, msg, label] of SITES) {
    // REC-01 proposal D2: a site whose page structure no longer exists in the evaluated build (e.g. the volunteer-report
    // modal #vrep33 that MCFITUR-47 replaced) must not abort the whole suite when it fails before the site's first assertion. The same four assertions are still emitted
    // — as FAILs carrying the exception — so nothing is skipped or silently accepted; all later sections keep running.
    const siteLabels = [`${label}: partial → T3 locks the button (1 POST, persistent notice); MCFITUR-30 allowed a duplicate (? POSTs)`, `${label}: complete failure → button re-enabled (manual retry)`, `${label}: unknown outcome → locked, notice`, `${label}: success unchanged (confirmation shown, no warning notices)`];
    let started = false;
    try {
    const p30 = await submitForm("v30", fnName, call, sel, fields, route, J({ error: msg, partial: true }, 503));
    const p = await submitForm("t3", fnName, call, sel, fields, route, J({ error: msg, partial: true }, 503));
    started = true;
    ok(p30.posts === 2 && p.posts === 1 && p.b.disabled && hasText(p.sb, msg), `${label}: partial → T3 locks the button (1 POST, persistent notice); MCFITUR-30 allowed a duplicate (${p30.posts} POSTs)`);
    const c = await submitForm("t3", fnName, call, sel, fields, route, J({ error: B.STRICT_MSG }, 503));
    ok(c.posts === 2 && c.b.disabled === false, `${label}: complete failure → button re-enabled (manual retry)`);
    const n = await submitForm("t3", fnName, call, sel, fields, route, NET);
    ok(n.posts === 1 && n.b.disabled && hasText(n.sb, B.UNKNOWN_MSG), `${label}: unknown outcome → locked, notice`);
    const s = await submitForm("t3", fnName, call, sel, fields, route, J({ ok: true, item: { id: "x", account: "Canva" }, koordinator: [] }));
    ok(s.posts === 1 && noWarn(s.sb) && s.sb.log.toasts.length + s.sb.log.q > 0, `${label}: success unchanged (confirmation shown, no warning notices)`);
    } catch (e) {
      if (started) throw e; // a failure after the first assertion is a genuine crash, reported as before
      for (const l of siteLabels) ok(false, l, "site could not run on this build: " + String((e && e.message) || e).slice(0, 160));
    }
  }

  // =====================================================================
  section("T3 · public registration (Al) — POST /api/public/daftar");
  async function daftar(ver, resp, opts = {}) {
    const f = router([[/^POST \/api\/public\/daftar$/, typeof resp === "function" ? resp : () => resp]]);
    const modal = S.makeEl("div");
    const sb = sandbox(ver, f, { _: () => modal }, ["Al"]);
    sb.fn.Al();
    const fields = { as: "relawan", name: "Calon Relawan", email: "calon@example.test", wa: "081234", motivasi: "Ingin membantu" };
    const form = FORM(fields);
    const b = sb.el("button.btn-primary", { innerHTML: "Kirim pendaftaran" });
    const run = () => sb.reg.get("#lpd37").onsubmit(evt(form));
    const r1 = run(), r2 = opts.double ? run() : null;
    await S.flush();
    if (opts.hold) return { sb, f, b, modal, form };
    await r1; await r2; await S.flush();
    const again = b.disabled ? null : run(); await again; await S.flush(); sb.elapse();
    return { sb, f, b, modal, form, posts: f.count(/daftar$/), success: modal.innerHTML.includes("Pendaftaran terkirim") };
  }
  {
    const s = await daftar("t3", J({ ok: true }));
    ok(s.success && s.posts === 1, "1. registration success: thank-you screen (unchanged)");
    const c = await daftar("t3", J({ error: B.STRICT_MSG }, 503));
    ok(!c.success && c.b.disabled === false && c.form.name.value === "Calon Relawan" && c.posts === 2, "21. 503 complete failure: no success screen, error shown, entered data kept, button re-enabled");
    const p30 = await daftar("v30", J({ error: B.PARTIAL_MSG, partial: true }, 503)), p = await daftar("t3", J({ error: B.PARTIAL_MSG, partial: true }, 503));
    ok(p30.posts === 2, "BUG in MCFITUR-30: partial registration → button re-enabled → duplicate registration", `POSTs=${p30.posts}`);
    ok(!p.success && p.posts === 1 && p.b.disabled && hasText(p.sb, B.PARTIAL_MSG), "21. partial registration: no success screen, persistent 'already saved, do not resend', resubmission blocked");
    const n30 = await daftar("v30", NET), n = await daftar("t3", NET);
    ok(n30.b.disabled === false && n.posts === 1 && n.b.disabled && hasText(n.sb, B.UNKNOWN_MSG) && n.form.email.value === "calon@example.test", "6. network failure: unknown-outcome notice, blocked resubmission, form data kept (MCFITUR-30 re-enabled the button)");
    const e = await daftar("t3", J({ error: "Internal error" }, 500));
    ok(e.posts === 1 && e.b.disabled && hasText(e.sb, B.UNKNOWN_MSG), "500 after the record may be saved (F16 path, not fixed here): reported as unknown, no blind resend");
    const m30 = await daftar("v30", () => new Response("", { status: 200 })), m = await daftar("t3", () => new Response("", { status: 200 }));
    ok(m30.success && !m.success && hasText(m.sb, B.UNKNOWN_MSG), "7. malformed 200: MCFITUR-30 showed the success screen; T3 reports an unconfirmed result");
    const v = await daftar("t3", J({ error: "Nomor WhatsApp tidak valid" }, 400)), r = await daftar("t3", J({ error: "Terlalu banyak pendaftaran dari jaringan ini hari ini" }, 429));
    ok(v.b.disabled === false && r.b.disabled === false && !v.success && !r.success && r.posts === 2, "23. validation (400) and rate limit (429) unchanged: error toast, form re-enabled, anti-abuse limit still enforced server-side");
    const d = deferred();
    const h = await daftar("t3", () => d.p, { double: true, hold: true });
    ok(h.f.count(/daftar$/) === 1 && h.b.disabled, "8. double submit while in flight → 1 request");
    d.res(J({ ok: true })); await S.flush();
  }

  // =====================================================================
  section("T3 · project forum post (mcPjForum) — POST /api/projects/<id>/chat");
  async function forum(ver, resp) {
    const f = router([[/^POST \/api\/projects\/pw1\/chat$/, typeof resp === "function" ? resp : () => resp]]);
    const sb = sandbox(ver, f, { mc19S: { att: [] } }, ["mcPjForum"]);
    const u = S.makeEl("div");
    const form = sb.el("#pjcf");
    form.text = S.makeEl("textarea", { value: "Halo tim, poster sudah jadi" });
    const b = sb.el("button.btn-primary", { innerHTML: "Kirim" });
    sb.fn.mcPjForum(u, { me: "koordinator1@example.test", members: [], chat: [], name: "Proyek" }, "pw1");
    await form.onsubmit(evt(form)); await S.flush();
    const again = b.disabled ? null : form.onsubmit(evt(form)); await again; await S.flush(); sb.elapse();
    return { sb, f, b, ta: form.text, posts: f.count(/chat$/) };
  }
  {
    const s = await forum("t3", J({ ok: true }));
    ok(s.sb.log.F >= 1, "forum success: view refreshed (unchanged)");
    const c30 = await forum("v30", J({ error: B.STRICT_MSG }, 503)), c = await forum("t3", J({ error: B.STRICT_MSG }, 503));
    ok(c30.sb.log.F >= 1, "MCFITUR-30: failed post still re-renders the forum (typed message is lost)");
    ok(c.sb.log.F === 0 && c.ta.value === "Halo tim, poster sudah jadi" && c.b.disabled === false, "12. forum post failure: no re-render, typed message kept, button re-enabled");
    const n = await forum("t3", NET);
    ok(n.posts === 1 && n.b.disabled && hasText(n.sb, B.UNKNOWN_MSG), "forum unknown outcome: no duplicate post, notice");
  }

  // =====================================================================
  section("T3 · end-to-end: frontend ft() → real T3 worker handler (mock KV failing)");
  {
    // the worker build answers the sandbox's fetch; Notion access list is mocked for the worker as in test.mjs
    const wf = path.join(TMP, "w3.mjs");
    fs.writeFileSync(wf, built + "\nexport { Vn as __sign, Qt as __cookie, Ea as __Ea };\n");
    const KOOR = { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" };
    const REL = { email: "relawan5@example.test", name: "Relawan 5", level: "Volunteer", divisi: "Volunteer" };
    const row = (u, i) => ({ object: "page", id: `00000000-0000-0000-0000-${String(i).padStart(12, "0")}`, properties: { Nama: { type: "title", title: [{ plain_text: u.name }] }, Email: { type: "email", email: u.email }, Level: { type: "select", select: { name: u.level } }, Divisi: { type: "select", select: { name: u.divisi } }, Aktif: { type: "checkbox", checkbox: true }, "Peran Khusus": { type: "multi_select", multi_select: [] }, WhatsApp: { type: "phone_number", phone_number: "0812" } } });
    const realFetch = globalThis.fetch;
    globalThis.fetch = async (input, init = {}) => {
      const url = String((input && input.url) || input);
      if (/api\.notion\.com\/v1\/data_sources\/[^/]+\/query$/.test(url)) return J({ object: "list", results: [row(KOOR, 1), row(REL, 2)], has_more: false, next_cursor: null });
      if (/api\.notion\.com/.test(url)) return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
      throw new TypeError("network disabled in offline test");
    };
    const W = await import(pathToFileURL(wf).href);
    const SECRET = "offline-test-secret-0123456789abcdef";
    function kvMock(seed, failPut) {
      const st = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
      return { st, puts: [], async get(k, t) { const v = st.get(k) ?? null; return v !== null && (t === "json" || t?.type === "json") ? JSON.parse(v) : v; }, async put(k, v) { if (failPut && failPut.test(k)) throw new Error("KV PUT failed (simulated)"); this.puts.push(k); st.set(k, String(v)); }, async delete(k) { st.delete(k); }, async list() { return { keys: [], list_complete: true }; }, async getWithMetadata(k) { return { value: st.get(k) ?? null, metadata: null }; } };
    }
    const e2eLog = [];
    const logResp = async (p, what) => { const r = await p; e2eLog.push(`${what} → ${r.status} ${(await r.clone().text()).slice(0, 300)}`); return r; };
    const toWorker = (kv, user) => async (url, init = {}) => {
      const cookie = `${W.__cookie}=${await W.__sign(SECRET, { ...user, exp: Date.now() + 3600e3 })}`;
      const headers = { ...(init.headers || {}), Cookie: cookie, "CF-Connecting-IP": "203.0.113.9" };
      const quiet = [console.log, console.error]; console.log = console.error = () => {};
      try { return await logResp(W.default.fetch(new Request("https://dash.example.test" + url, { method: init.method || "GET", headers, body: init.body }), { MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-test-token" }, { waitUntil() {}, passThroughOnException() {} }), `${init.method || "GET"} ${url}`); }
      finally { [console.log, console.error] = quiet; }
    };
    try {
      // (a) create project, projidx write fails → partial UI
      W.__Ea.clear();
      const kvA = kvMock({ projidx: [] }, /^projidx$/);
      const sbA = sandbox("t3", toWorker(kvA, KOOR), { _: () => S.makeEl("div") }, ["ni"]);
      const fA = sbA.env.fetch;
      sbA.env.fetch = (u, i) => (/^\/api\/(members|pengajuan)/.test(u) ? J({ members: [], items: {} }) : fA(u, i));
      await sbA.fn.ni(true, {});
      const form = FORM({ name: "Proyek E2E", goal: "", start: "", end: "" });
      form.proposal = S.makeEl("select", { value: "", selectedOptions: [] }); form.tplk = S.makeEl("input", { value: "kosong" }); form.jenis = S.makeEl("input", { value: "internal" });
      const bA = sbA.el("button.btn-primary", { innerHTML: "Buat proyek" });
      await sbA.reg.get("#pjf").onsubmit(evt(form)); await S.flush(); sbA.elapse();
      const saved = [...kvA.st.keys()].filter((k) => k.startsWith("proj:"));
      ok(saved.length === 1 && bA.disabled && hasText(sbA, B.PARTIAL_MSG) && sbA.env.location.hash === "#/", "E2E create project with failing projidx: record kept (1 proj:), UI shows the partial warning, button locked, no navigation");
      // (b) registration approval with failing project write → warnings + joinFailed shown
      W.__Ea.clear();
      const kvB = kvMock({ "daftar:d1": { id: "d1", status: "Menunggu", as: "relawan", name: "Relawan 5", email: REL.email, wa: "0812", programs: [{ id: "pjB", name: "Proyek B" }] }, daftaridx: ["d1"], "proj:pjB": { id: "pjB", name: "Proyek B", jenis: "relawan", owner: KOOR.email, members: [{ email: KOOR.email, name: "Koordinator Uji", role: "Ketua" }], tasks: [] }, projidx: ["pjB"] }, /^proj:pjB$/);
      let opts;
      const sbB = sandbox("t3", toWorker(kvB, KOOR), { je: (l, x, o) => (opts = o), cd: async () => "Diterima.", mc19CfMount() {} }, ["dd"]);
      sbB.list("[data-dok]", [btn({ dataset: { dok: "d1" } })]); sbB.list("[data-dno]", []);
      const fB = sbB.env.fetch;
      sbB.env.fetch = (u, i) => (/^\/api\/anggota/.test(u) ? J({ items: [] }) : fB(u, i));
      await sbB.fn.dd(); await sbB.lists.get("[data-dok]")[0].onclick(); await opts.done(); await S.flush(); sbB.elapse();
      ok(JSON.parse(kvB.st.get("daftar:d1")).status !== "Menunggu" && hasText(sbB, B.JOIN_WARN) && hasText(sbB, "Proyek B"), "E2E registration approval with failing project write: decision saved, UI shows 'membership incomplete: Proyek B'", JSON.stringify({ st: JSON.parse(kvB.st.get("daftar:d1")).status, notices: sbB.log.toasts.length }));
      // (c) page-access approval, access_cfg write fails → partial UI, no access granted
      W.__Ea.clear();
      const kvC = kvMock({ "aksesreq:a1": { id: "a1", status: "Menunggu", key: "keuangan", label: "Keuangan", name: REL.name, email: REL.email, created: "2026-12-06T00:00:00Z" }, aksesreqidx: ["a1"] }, /^access_cfg$/);
      const sbC = sandbox("t3", toWorker(kvC, KOOR), { _: () => S.makeEl("div") }, ["td"]);
      sbC.list("[data-akok]", [btn({ dataset: { akok: "a1" } })]); sbC.list("[data-akno]", []);
      await sbC.fn.td(new URLSearchParams());
      sbC.lists.get("[data-akok]")[0].onclick();
      const bC = sbC.el("button:not([data-close])", { innerHTML: "Setujui & beri akses" });
      const fC = FORM({}); fC.reason = S.makeEl("textarea", { value: "Untuk laporan Desember" }); fC.until = S.makeEl("input", { value: "" });
      await sbC.reg.get("#akd36").onsubmit(evt(fC)); await S.flush(); sbC.elapse();
      ok(!kvC.st.has("access_cfg") && hasText(sbC, B.ACCESS_PARTIAL_MSG) && !everText(sbC, "Akses diberikan"), "E2E page-access approval with failing access_cfg: no access granted, UI says so (no false 'Akses diberikan')");
      // (d) unauthorized user cannot use the decision endpoint (authorization unchanged)
      W.__Ea.clear();
      const kvD = kvMock({ "aksesreq:a1": { id: "a1", status: "Menunggu", key: "keuangan", label: "Keuangan", name: REL.name, email: REL.email }, aksesreqidx: ["a1"] }, null);
      const sbD = sandbox("t3", toWorker(kvD, REL), {}, []);
      let eD; try { await sbD.fn.T("aksesreq/a1/decide", { method: "POST", body: { approve: true, reason: "x".repeat(6) } }); } catch (x) { eD = x; }
      ok(eD && (eD.status === 403 || eD.status === 400) && !eD.partial && !eD.unknown && !kvD.st.has("access_cfg"), "24. E2E volunteer calling the coordinator decision endpoint: rejected by the server, not flagged partial/unknown", `status=${eD && eD.status}`);
    } finally {
      globalThis.fetch = realFetch;
    }
  }
} catch (e) {
  ok(false, "test run completed without crashing", (e && e.stack) || String(e));
} finally {
  const v30Hash1 = sha(fs.readFileSync(B.SRC));
  ok(v30Hash0 === v30Hash1, "worker-v2-MCFITUR-30.js unchanged by the test run (sha256 before = after)", v30Hash1.slice(0, 16));
  for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info); // T7B isolation guard (replaces the obsolete "no RC in repo" check)
  report.metrics.v30sha256 = v30Hash1;
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-build"), { recursive: true, force: true });
}

report.skipped = [
  ["volunteer report, relawan dashboard view (gt, T3-14)", "same helper and same patch shape as the tested modal (Ar, T3-15); the enclosing 20 KB page function is not driven in the sandbox — covered by the patch-equality check and a manual browser test"],
  ["/gabung/<token> join page", "unchanged in T3: server-rendered, already disables the button and only reports success on {joined}; join is idempotent (T1/T2 tests)"],
  ["real browser rendering (toast look, focus, screen reader)", "no browser in the offline harness — manual browser checklist in docs/PROGRESS.md"],
];
report.manual = [
  "Buat proyek, kirim laporan, ajukan akses, request akun, daftar publik: klik ganda cepat → hanya 1 data",
  "Tampilan toast peringatan (kuning) dan pesan persisten + tombol ✕ di desktop & HP",
  "Pulihkan proyek dari Sampah → muncul di daftar; Hapus → muncul di Sampah",
  "Pendaftaran: Terima relawan dengan program → tidak ada peringatan pada kondisi normal",
  "Form /s/<id>: kirim catatan (sukses) dan tombol tidak bisa diklik dua kali",
  "F18 (ditunda): ganti link acara proyek → link lama mati, link baru berfungsi (perilaku v30, dicatat)",
];
console.log("\nSKIPPED / MANUAL:");
for (const [t, why] of report.skipped) console.log(`SKIP  ${t} — ${why}`);
report.summary = { passed: pass, failed: fail, skipped: report.skipped.length };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "t3-results.json"), JSON.stringify(report, null, 1));
console.log(`\n${pass} passed, ${fail} failed, ${report.skipped.length} skipped → alat-uji/mcfitur31/work/t3-results.json`);
process.exit(fail ? 1 : 0);
