// REC-01 — focused diagnostic harness: volunteer report submission (POST /api/vol/report).
// Offline only: real, unmodified app.js code (decoded from src/legacy/11-asset-Fn-app-js.js) runs in node:vm with a
// mocked fetch and fake DOM (alat-uji/mcfitur31/fnsandbox.mjs). No browser, no network, no worker artifact, no production.
//
// Part A  reachability  — which UI paths can actually send POST vol/report (real gt() / Ar() executed).
// Part B  behaviour     — the real #vrf submit handler text, bound to the real T/ft/K/y/mc31* helpers.
// Part C  mutation      — mutants of that handler must be detected by Part B (busy guard removed; unlock after
//                          partial/unknown).
// NOTE: Part B exercises the handler code as written. Part A decides whether a user can reach it. Both are reported
//       separately; a PASS in Part B is NOT evidence that the path is reachable in the UI.
const USAGE = `usage: node alat-uji/rec01/test-volunteer-report.mjs [--fragment FILE | --app DECODED_APP_JS] [--json OUT.json]
  --fragment FILE  Fn fragment to decode (default: src/legacy/11-asset-Fn-app-js.js)
  --app FILE       an already decoded app.js (e.g. tmp/asset-fn/app.js) instead of the fragment
  --json FILE      write a machine-readable result file
exit code: 0 = all checks PASS, 1 = at least one FAIL, 2 = usage error / harness error`;
import { S, parseArgs, loadAppJs, count, uniqueSlice, J, HTML, NET, deferred, router, commonParts, COMMON_NAMES, reporter } from "./lib.mjs";

const opts = parseArgs(process.argv.slice(2), USAGE);
let app;
try { app = loadAppJs(opts); } catch (e) { console.error("harness error: " + e.message); process.exit(2); }
const js = app.js;
const R = reporter("REC-01 volunteer report submission");
console.log(`source: ${app.source}  decoded sha256: ${app.decodedSha256}`);

const HANDLER_START = 'c("#vrf").onsubmit=async b=>{';
const HANDLER_END = "}catch(w){mc31Fail(w,f)}}";
const BUSY = "if(mc31Busy(f))return;";
const FAIL_CALL = "catch(w){mc31Fail(w,f)}";
const EARLY = 'if(a==="laporan"||a==="kelola")return Ar(a,n,l,u);';
const PARTIAL = "REC01 partial: record saved, index not updated";

try {
  // =====================================================================
  R.section("A. Static inventory of vol/report call sites");
  const sites = [];
  for (let i = js.indexOf("vol/report"); i >= 0; i = js.indexOf("vol/report", i + 1)) {
    const fn = S.enclosingFn(js, i);
    const m = /method:"([A-Z]+)"/.exec(js.slice(i, i + 40));
    sites.push({ offset: i, fn: fn.name, method: m ? m[1] : "GET", afterEarlyReturnInGt: fn.name === "gt" && fn.code.indexOf(EARLY) >= 0 && fn.at + fn.code.indexOf(EARLY) < i });
  }
  R.measure("A0", "vol/report call sites (function, method, located after gt's early return)", sites.map((s) => `${s.fn}:${s.method}:${s.afterEarlyReturnInGt}`));
  const posts = sites.filter((s) => s.method === "POST");
  R.ok(posts.length === 1, "A1", "exactly one POST vol/report call site exists in app.js", `${posts.length} POST site(s)`);
  R.ok(count(js, 'id="vrep33"') === 0 && count(js, "vrep33") === 0, "A2", "old modal opener #vrep33 is absent (removed by MCFITUR-47)");
  R.ok(count(js, 'id="vrf"') === 1 && count(js, HANDLER_START) === 1, "A3", "exactly one #vrf form template and one #vrf submit handler remain");
  R.ok(posts.every((s) => s.afterEarlyReturnInGt), "A4", "every POST vol/report site is inside gt() after its early return to Ar() for a==='laporan'");

  // =====================================================================
  R.section("A. Runtime reachability: real gt() and Ar()");
  const gtSrc = S.extractFn(js, "gt"), arSrc = S.extractFn(js, "Ar");
  const reach = async (sub) => {
    const f = router([[/./, () => J({})]]);
    const calls = { Ar: [], mc47Laporan: 0 };
    const main = S.makeEl("main");
    const data = { reports: [], projects: [{ name: "Proyek A", percent: 10 }], isManager: false, isLead: false, me: { name: "Relawan Uji" } };
    const sb = S.makeEnv({
      fetch: f, x: () => main, R: () => "", W: (e) => String(e && e.message), mt: () => "2026-12-01",
      Pr: async () => ({ d: data, tasks: [], mine: [] }),
      Ar: (...a) => { calls.Ar.push(a[0]); return "AR"; },
      $: { me: { user: { name: "Relawan Uji", email: "relawan@example.test" }, letter: "V" }, cache: new Map(), prefs: { pins: [] } },
    });
    const fn = S.bind(sb, [gtSrc], ["gt"]);
    const out = await fn.gt(sub);
    return { out, calls, html: main.innerHTML, fetches: f.calls.length };
  };
  const rl = await reach("laporan");
  R.ok(rl.out === "AR" && rl.calls.Ar.length === 1 && rl.calls.Ar[0] === "laporan", "A5", "#/v/laporan → real gt('laporan') returns Ar('laporan', …) immediately", JSON.stringify(rl.calls.Ar));
  R.ok(!rl.html.includes('id="vrf"') && rl.fetches === 0, "A6", "gt('laporan') never renders the inline #vrf form and sends no request itself", `fetches=${rl.fetches}`);
  {
    const f = router([[/./, () => J({})]]);
    let delegated = 0;
    const sb = S.makeEnv({ fetch: f, mc47Laporan: () => (delegated++, "MC47") });
    const fn = S.bind(sb, [arSrc], ["Ar"]);
    const out = fn.Ar("laporan", { isManager: false, reports: [] }, () => {}, false);
    R.ok(out === "MC47" && delegated === 1 && f.calls.length === 0, "A7", "real Ar('laporan') delegates to mc47Laporan (check-in history / monthly recap / archive), no POST");
  }
  {
    const s47 = ["mc47Laporan"].map((n) => S.extractFn(js, n)).join("");
    const mc47all = js.slice(js.indexOf("/* ===== MCFITUR-47:"));
    R.ok(!s47.includes("vol/report") && !/method:"POST"/.test(s47), "A8", "mc47Laporan itself contains no vol/report call and no POST");
    R.measure("A9", "vol/report occurrences inside the MCFITUR-47 block", count(mc47all, "vol/report"));
  }

  // =====================================================================
  R.section("B. Behaviour of the real #vrf submit handler (dormant code, see Part A)");
  const handler = uniqueSlice(js, HANDLER_START, HANDLER_END);
  const base = commonParts(js);
  const suite = async (handlerSrc) => {
    const res = [];
    const chk = (id, cond, info = "") => res.push({ id, ok: !!cond, info });
    // one sandbox per scenario; `respond` decides the mock answer of POST vol/report
    const setup = (respond) => {
      const f = router([[/^POST \/api\/vol\/report$/, respond]]);
      const sb = S.makeEnv({ fetch: f });
      sb.fn = S.bind(sb, [...base, `function __install(l){${handlerSrc}}`], [...COMMON_NAMES, "__install"]);
      const form = sb.el("#vrf");
      form.__fields = { project: "Proyek A", periode: "Minggu 1", done: "Membuat poster", next: "", kendala: "", percent: "50", link: "" };
      const btn = sb.el("button.btn-primary", { className: "btn btn-primary", innerHTML: "Kirim laporan" });
      let refresh = 0;
      sb.fn.__install(() => { refresh++; });
      const submit = () => form.onsubmit({ preventDefault() {}, target: form, currentTarget: form });
      const posts = () => f.count(/^POST \/api\/vol\/report$/);
      const texts = () => sb.toastTexts().map((t) => t.cls + "|" + t.text);
      const ever = (s) => sb.log.toasts.some((t) => t.text.includes(s));
      return { sb, f, form, btn, submit, posts, texts, ever, refresh: () => refresh };
    };
    const unk = (sb) => sb.fn.mc31Unk;
    // B1 success
    { const t = setup(() => J({ ok: true, item: { id: "vr1" } })); await t.submit(); await S.flush(); t.sb.elapse();
      chk("B1", t.posts() === 1 && t.ever("Laporan terkirim") && t.refresh() === 1 && !t.sb.log.toasts.some((x) => x.cls !== "toast "), `posts=${t.posts()} refresh=${t.refresh()}`); }
    // B2 rapid duplicate (two submits in the same tick)
    { const d = deferred(); const t = setup(() => d.p); const p1 = t.submit(), p2 = t.submit(); await S.flush();
      const during = t.posts(); d.res(J({ ok: true })); await p1; await p2; await S.flush();
      chk("B2", during === 1 && t.posts() === 1, `posts during=${during} after=${t.posts()}`); }
    // B3 concurrent (second submit while the first request is still pending)
    { const d = deferred(); const t = setup(() => d.p); const p1 = t.submit(); await S.flush(); const locked = t.btn.disabled;
      const p2 = t.submit(); await S.flush(); const during = t.posts(); d.res(J({ ok: true })); await p1; await p2; await S.flush();
      chk("B3", locked && during === 1 && t.posts() === 1, `locked=${locked} posts=${t.posts()}`); }
    // B4 explicit complete failure (503 strict, nothing saved) → error, unlocked, manual retry possible
    { const t = setup(() => J({ error: "Gagal menyimpan, tidak ada yang tersimpan" }, 503)); await t.submit(); await S.flush();
      const unlocked = t.btn.disabled === false, err = t.sb.log.toasts.some((x) => x.cls === "toast err");
      await t.submit(); await S.flush();
      chk("B4", unlocked && err && t.posts() === 2, `unlocked=${unlocked} errToast=${err} posts after manual retry=${t.posts()}`); }
    // B5 validation error (400) → unlocked, no lock-out
    { const t = setup(() => J({ error: "Yang sudah dikerjakan wajib diisi" }, 400)); await t.submit(); await S.flush();
      chk("B5", t.btn.disabled === false && t.posts() === 1 && t.ever("wajib diisi"), `disabled=${t.btn.disabled}`); }
    // B6 partial success (503 partial:true) → stays locked, persistent notice, resubmit ignored
    { const t = setup(() => J({ error: PARTIAL, partial: true }, 503)); await t.submit(); await S.flush(); t.sb.elapse();
      const persistent = t.texts().some((x) => x.includes(PARTIAL));
      await t.submit(); await S.flush();
      chk("B6", t.btn.disabled === true && persistent && t.posts() === 1 && t.refresh() === 0, `disabled=${t.btn.disabled} persistentNotice=${persistent} posts=${t.posts()}`); }
    // B7 network failure → unknown outcome: locked, unknown notice, no resend
    { const t = setup(NET); await t.submit(); await S.flush(); t.sb.elapse();
      const notice = t.texts().some((x) => x.includes(unk(t.sb).slice(0, 40)));
      await t.submit(); await S.flush();
      chk("B7", t.btn.disabled === true && notice && t.posts() === 1, `disabled=${t.btn.disabled} unknownNotice=${notice} posts=${t.posts()}`); }
    // B8 unknown response: gateway HTML 502 and malformed 200
    for (const [id, resp] of [["B8a", () => HTML(502)], ["B8b", () => new Response("", { status: 200 })]]) {
      const t = setup(resp); await t.submit(); await S.flush(); t.sb.elapse();
      const notice = t.texts().some((x) => x.includes(unk(t.sb).slice(0, 40)));
      await t.submit(); await S.flush();
      chk(id, t.btn.disabled === true && notice && t.posts() === 1 && !t.ever("Laporan terkirim"), `disabled=${t.btn.disabled} notice=${notice} posts=${t.posts()}`);
    }
    // B9 no automatic retry: one fetch per accepted submission, none added by timers
    { let all = 0; for (const r of [NET, () => HTML(502), () => J({ error: "x" }, 503), () => J({ error: PARTIAL, partial: true }, 503)]) {
        const t = setup(r); await t.submit(); await S.flush(); t.sb.elapse(); t.sb.elapse(); await S.flush(); all += t.f.calls.length; }
      chk("B9", all === 4, `fetch calls for 4 failing single submissions = ${all}`); }
    return res;
  };
  const LABELS = {
    B1: "success: 1 POST, success toast, page refreshed once, no warning", B2: "rapid duplicate submit (same tick): 1 POST",
    B3: "concurrent submit while pending: button locked, 1 POST", B4: "explicit failure (503, nothing saved): error toast, button re-enabled, manual retry = 2nd POST",
    B5: "validation error (400): message shown, button re-enabled", B6: "partial success (503 partial:true): button stays locked, persistent notice, resubmit ignored",
    B7: "network failure: unknown-outcome notice, locked, no resend", B8a: "gateway 502 HTML: unknown outcome, locked, no success toast",
    B8b: "malformed 200: unknown outcome, locked, no success toast", B9: "no automatic retry (exactly one fetch per failing submission)",
  };
  const orig = await suite(handler);
  for (const r of orig) R.ok(r.ok, r.id, LABELS[r.id], r.info);

  // =====================================================================
  R.section("C. Mutation tests (the Part B suite must detect each mutant)");
  const mutants = [
    ["M1", "busy guard removed", handler.replace(BUSY, ""), ["B2", "B3"]],
    ["M2", "old failure handling (always unlock: y(err)+K(f,false))", handler.replace(FAIL_CALL, 'catch(w){y(w.message,"err"),K(f,!1)}'), ["B6", "B7"]],
    ["M3", "unlock after partial/unknown (mc31Fail then K(f,false))", handler.replace(FAIL_CALL, "catch(w){mc31Fail(w,f),K(f,!1)}"), ["B6", "B7"]],
  ];
  for (const [id, label, src, mustFail] of mutants) {
    if (src === handler) { R.ok(false, id, `mutant '${label}' could not be applied (anchor missing)`); continue; }
    const r = await suite(src);
    const failed = r.filter((x) => !x.ok).map((x) => x.id);
    R.ok(mustFail.every((m) => failed.includes(m)), id, `mutant '${label}' is killed (expected failing: ${mustFail.join(", ")})`, `failing in mutant: ${failed.join(", ") || "none"}`);
  }
} catch (e) {
  R.ok(false, "HARNESS", "harness error (anchor drift or sandbox failure)", e.stack.split("\n").slice(0, 3).join(" | "));
}
R.finish({ suite: "REC-01-volunteer-report", source: app.source, decodedSha256: app.decodedSha256 }, opts.json);
