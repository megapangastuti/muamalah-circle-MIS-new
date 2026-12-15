// REC-01 — focused diagnostic harness: runtime lifecycle of the four addEventListener registration sites added by
// MCFITUR-46 (f9c2784), which raise the app.js static count from 88 to 92 (AE-POLLING-LIFECYCLE expects reference + 1):
//   S1  mc46Clash   ["date","time","duration","platform"].forEach(nm=>f[nm]&&f[nm].addEventListener("change",chk))
//   S2  mc46Form    f.pstart.addEventListener("change",…)
//   S3  mc46Form    M("[data-mc46b]",f).forEach(i=>i.addEventListener("input",…))
//   S4  mc46Detail  M(".modal-b a[href^='#/proyek/']").forEach(a=>a.addEventListener("click",()=>q()))
// Revision 2 (REC-01 harness correction): runs on the markup-backed minidom (alat-uji/rec01/minidom.mjs). Elements exist
// only when the markup rendered by the REAL application functions contains them; the real DOM helpers c / M and the
// real modal helpers _ / q are used. The Zoom meeting form is produced by the real caller path
// mc46Add → submit → mcPjRForm → mc46Clash(c("#mf")), not by a hand-made form.
// Offline only: mocked fetch, no browser, no network, no worker artifact, no production service.
// MEASURE lines are observations (no pass/fail); PASS/FAIL lines are invariants listed in docs/REC-01-DEVELOPMENT-RECOVERY.md.
const USAGE = `usage: node alat-uji/rec01/test-listener-lifecycle.mjs [--fragment FILE | --app DECODED_APP_JS] [--json OUT.json]
  --fragment FILE  Fn fragment to decode (default: src/legacy/11-asset-Fn-app-js.js)
  --app FILE       an already decoded app.js instead of the fragment
  --json FILE      write a machine-readable result file
exit code: 0 = all checks PASS, 1 = at least one FAIL, 2 = usage error / harness error`;
import { S, parseArgs, loadAppJs, count, J, NET, deferred, router, reporter } from "./lib.mjs";
import { appEnv } from "./appenv.mjs";

const opts = parseArgs(process.argv.slice(2), USAGE);
let app;
try { app = loadAppJs(opts); } catch (e) { console.error("harness error: " + e.message); process.exit(2); }
const js = app.js;
const R = reporter("REC-01 listener lifecycle (MCFITUR-46 registration sites) — revision 2, minidom");
console.log(`source: ${app.source}  decoded sha256: ${app.decodedSha256}`);

const SITES = {
  S1: '["date","time","duration","platform"].forEach(nm=>f[nm]&&f[nm].addEventListener("change",chk))',
  S2: 'f.pstart.addEventListener("change",()=>{',
  S3: 'M("[data-mc46b]",f).forEach(i=>i.addEventListener("input",()=>{',
  S4: `M(".modal-b a[href^='#/proyek/']").forEach(a=>a.addEventListener("click",()=>q()))`,
};
const STALE_GUARD = "if(my!==seq)return;";
const FIELDS = ["date", "time", "duration", "platform"];
const BENTROK = /^GET \/api\/mc46\/bentrok\?/;
const PROJECT = { id: "pj1", name: "Proyek A", members: [{ email: "anggota@example.test", name: "Anggota A", role: "PIC" }] };
const CAN = [{ id: "pj1", name: "Proyek A", members: 1, noEmail: [] }];
// harness-provided (not application code): session state, today's date (G), the cached Notion schema helper (ha →
// unavailable, so the division list stays empty) and the loading skeleton (R).
const me = (letter = "P") => ({ me: { letter, features: { zoom: true, google: true }, user: { email: "pic@example.test", name: "PIC Uji" }, allDivisions: [] }, cache: new Map(), prefs: { pins: [] } });
const BASE_EXTRA = () => ({ $: me(), ha: async () => null, G: () => "2026-12-20", R: () => "" });

// Zoom meeting form through the real caller path; `bentrok` answers GET mc46/bentrok, `clash` = mc46Clash variant
function meetingEnv(bentrok, clash = "mc46Clash") {
  const f = router([[/^GET \/api\/projects\/pj1$/, () => J(PROJECT)], [/^GET \/api\/members$/, () => J({ members: [] })], [BENTROK, bentrok]]);
  const sb = appEnv(js, f, { extra: BASE_EXTRA(), fns: ["mcPjRForm", "mc49Cats", "mc49Rank", "mc46Add", clash] });
  const open = async () => {
    sb.fn.mc46Add(CAN, {});
    const a = sb.$q("#mc46a");
    if (!a) throw new Error("mc46Add did not render #mc46a");
    await a.dispatch("submit"); await S.flush();
    const mf = sb.$q("#mf");
    if (!mf) throw new Error("mcPjRForm did not render #mf");
    return mf;
  };
  return { sb, f, open, n: () => f.count(BENTROK), box: (mf) => mf.querySelector("#mc46cl") };
}
const NOCLASH = () => J({ ok: true, clash: false, with: [] });

try {
  // =====================================================================
  R.section("Static registration sites");
  R.measure("ST0", "addEventListener( occurrences in app.js (static, not runtime listeners)", count(js, "addEventListener("));
  for (const [id, s] of Object.entries(SITES)) R.ok(count(js, s) === 1, "ST-" + id, `registration site ${id} present exactly once`, s.slice(0, 70));
  const clashSrc = S.extractFn(js, "mc46Clash"), detSrc = S.extractFn(js, "mc46Detail"), modalSrc = S.extractFn(js, "_");
  R.ok(!/setInterval|setTimeout|requestAnimationFrame/.test(clashSrc + detSrc), "ST5", "mc46Clash / mc46Detail create no timers (no background requests after the modal closes)");
  R.ok(/^function _\([^)]*\)\{q\(\);/.test(modalSrc), "ST6", "modal opener _() calls q() first: previous modal (and its listeners) is removed before a new one is built");
  const callers = []; for (let i = js.indexOf('mc46Clash(c("#mf"))'); i >= 0; i = js.indexOf('mc46Clash(c("#mf"))', i + 1)) callers.push(S.enclosingFn(js, i).name);
  R.measure("ST7", "mc46Clash call sites (enclosing function) — each runs after `await mcPjRForm(…)` built a new #mf", callers);
  R.ok(callers.length === 2 && count(js, 'await mcPjRForm(t,id);mc46Clash(c("#mf"))') === 2, "ST8", "mc46Clash is only invoked right after a fresh meeting form is rendered (2 callers)");

  // =====================================================================
  R.section("S1 Zoom schedule conflict check — real path mc46Add → mcPjRForm → mc46Clash");
  {
    const t = meetingEnv(NOCLASH); const mf = await t.open();
    const per = FIELDS.map((n) => (mf[n] ? mf[n].listenerCount("change") : -1));
    R.ok(per.every((x) => x === 1) && t.n() === 1 && !!t.box(mf), "L1", "first render: exactly one change listener per field (4 runtime listeners), one initial check request, warning box inserted", `listeners=${per} requests=${t.n()}`);
    const perField = [];
    for (const n of FIELDS) { const b = t.n(); await mf[n].dispatch("change"); await S.flush(); perField.push(t.n() - b); }
    R.ok(perField.every((x) => x === 1), "L2", "one individual field change = exactly one GET mc46/bentrok (no duplicate handler)", `per field ${perField}`);
  }
  {
    const t = meetingEnv(NOCLASH); const mf = await t.open(); const b = t.n();
    const ps = []; for (let i = 0; i < 5; i++) { mf.time.value = `09:${String(i * 5).padStart(2, "0")}`; ps.push(mf.time.dispatch("change")); }
    await Promise.all(ps); await S.flush();
    R.measure("L3", "requests for 5 rapid consecutive changes (no debounce present → one per change)", t.n() - b);
    R.ok(t.n() - b <= 5, "L3b", "rapid changes: no amplification (requests ≤ change events)", `${t.n() - b} for 5 changes`);
    const b2 = t.n(); await mf.date.dispatch("change"); await mf.date.dispatch("change"); await S.flush();
    R.measure("L3c", "requests for 2 change events with identical values (fresh:true bypasses the 15 s GET cache)", t.n() - b2);
  }
  {
    const t = meetingEnv(NOCLASH); const forms = [];
    for (let i = 0; i < 3; i++) forms.push(await t.open());
    const cur = forms[2], b = t.n(); await cur.time.dispatch("change"); await S.flush();
    const detached = forms.slice(0, 2).every((f) => !t.sb.D.body.contains(f)) && t.sb.D.body.contains(cur);
    const perForm = forms.map((f) => FIELDS.map((n) => f[n].listenerCount("change")).join(""));
    R.ok(detached && t.sb.D.document.querySelectorAll("#mf").length === 1 && perForm.every((p) => p === "1111") && t.n() - b === 1, "L4", "3 openings → previous forms removed from the document, one #mf left, 4 listeners per form, one change on the open form = 1 request (no accumulation)", `perForm=${perForm} requests=${t.n() - b} detached=${detached}`);
    R.measure("L4b", "listeners still referenced by the 2 closed (detached) forms — unreachable for user events, no timer keeps them alive", forms.slice(0, 2).reduce((n, f) => n + FIELDS.reduce((m, k) => m + f[k].listenerCount("change"), 0), 0));
  }
  {
    // hypothetical: the app never calls mc46Clash twice on one form (ST8); documents the hazard if it ever did
    const t = meetingEnv(NOCLASH); const mf = await t.open();
    t.sb.fn.mc46Clash(mf); await S.flush(); const b = t.n();
    await mf.date.dispatch("change"); await S.flush();
    R.measure("L5", "if mc46Clash ran twice on one form: listeners per field / requests per change / warning boxes", { listeners: mf.date.listenerCount("change"), requestsPerChange: t.n() - b, boxes: mf.querySelectorAll("#mc46cl").length });
  }
  // L6: older request answers last with clash:true, newer answers first with clash:false → box must stay empty
  const staleRun = async (variant) => {
    const ds = [];
    const t = meetingEnv(() => { const d = deferred(); ds.push(d); return d.p; }, variant);
    const mf = await t.open();
    if (ds.length !== 1) throw new Error(`expected 1 initial check, got ${ds.length}`);
    ds[0].res(NOCLASH()); await S.flush();
    mf.time.value = "10:00"; const p1 = mf.time.dispatch("change"); await S.flush();
    mf.time.value = "11:00"; const p2 = mf.time.dispatch("change"); await S.flush();
    if (ds.length !== 3) throw new Error(`expected 3 checks, got ${ds.length}`);
    ds[2].res(NOCLASH()); await S.flush();
    ds[1].res(J({ ok: true, clash: true, with: [{ title: "Rapat lama", projectName: "Proyek X" }] })); await p1; await p2; await S.flush();
    const box = t.box(mf);
    if (!box) throw new Error("warning box #mc46cl not rendered by mc46Clash");
    return box.innerHTML;
  };
  {
    const html = await staleRun("mc46Clash");
    R.ok(html === "", "L6", "stale response (older request answers last) is ignored: warning reflects the latest field values", `box=${JSON.stringify(html.slice(0, 40))}`);
    const mutant = clashSrc.replace(STALE_GUARD, "");
    const mh = mutant === clashSrc ? null : await staleRun({ name: "mc46Clash", src: mutant });
    R.ok(mh !== null && mh.includes("Jadwal Zoom bentrok"), "L6-M", "mutation: removing the sequence guard makes L6 fail (stale warning shown)", mh === null ? "mutation not applied" : `mutant box=${JSON.stringify(mh.slice(0, 40))}`);
  }
  {
    // L7 switching to a non-Zoom platform clears the warning; an empty date sends nothing
    const t = meetingEnv(() => J({ ok: true, clash: true, with: [{ title: "Rapat lain", projectName: "Proyek B" }] }));
    const mf = await t.open(); const warned = t.box(mf).innerHTML.includes("Jadwal Zoom bentrok"); const b = t.n();
    mf.platform.value = "offline"; await mf.platform.dispatch("change"); await S.flush(); const cleared = t.box(mf).innerHTML === "";
    mf.platform.value = "zoom"; mf.date.value = ""; await mf.date.dispatch("change"); await S.flush();
    R.ok(warned && cleared && t.n() - b === 0 && t.box(mf).innerHTML === "", "L7", "non-Zoom platform or empty date: no request, warning cleared", `warnedFirst=${warned} clearedOnOffline=${cleared} requests=${t.n() - b}`);
  }
  {
    // L8 network failure of the check (GET): ft() policy = one bounded retry
    const t = meetingEnv(NET); const mf = await t.open(); t.sb.elapse(); await S.flush();
    R.measure("L8", "fetch attempts for one check under network failure (ft GET policy)", t.n());
    R.ok(t.n() <= 2 && t.box(mf).innerHTML === "", "L8b", "network failure: at most one bounded retry, warning cleared, no retry loop", `attempts=${t.n()}`);
  }
  {
    // L9 session change while the check is pending
    const ds = []; const t = meetingEnv(() => { const d = deferred(); ds.push(d); return d.p; });
    const mf = await t.open(); t.sb.fn.__bumpGen();
    ds[0].res(J({ ok: true, clash: true, with: [{ title: "Rapat sesi lama" }] })); await S.flush();
    R.ok(t.box(mf).innerHTML === "", "L9", "session changed while pending (mc31Gen++): old-session answer is not rendered", `box=${JSON.stringify(t.box(mf).innerHTML.slice(0, 40))}`);
  }
  {
    // L10 closing the modal (real q()) stops all requests
    const t = meetingEnv(NOCLASH); const mf = await t.open(); const b = t.n();
    t.sb.fn.q(); t.sb.elapse(); await S.flush();
    R.ok(t.n() === b && !t.sb.D.body.contains(mf) && t.sb.$q(".modal-bg") === null, "L10", "after the modal is closed no further request is made (no timers) and the form is detached", `extra=${t.n() - b}`);
  }

  // =====================================================================
  R.section("S2+S3 SPPA form — real mc46Form");
  {
    const f = router([[/./, () => J({ ok: true })]]);
    const sb = appEnv(js, f, { extra: { ...BASE_EXTRA(), mc46Sppa: async () => {} }, fns: ["mc46Form"] });
    const d = { sumberCols: ["Kas", "Donasi"], biayaCols: ["Konsumsi"], jenis: ["Kajian"], divisions: ["Media"] };
    const forms = [];
    for (let i = 0; i < 3; i++) { sb.fn.mc46Form(d, null); forms.push(sb.$q("#mc46f")); }
    const per = forms.map((fm) => ({ change: fm.pstart.listenerCount("change"), inputs: fm.querySelectorAll("[data-mc46b]").length, input: fm.querySelectorAll("[data-mc46b]").reduce((n, x) => n + x.listenerCount("input"), 0) }));
    const detached = forms.slice(0, 2).every((fm) => !sb.D.body.contains(fm));
    R.ok(forms.every(Boolean) && detached && per.every((p) => p.change === 1 && p.inputs === 3 && p.input === 3), "L11", "each opening registers 1 pstart change listener + 1 input listener per rendered budget field on its own new form; previous forms detached", JSON.stringify(per));
    const fm = forms[2], amount = fm.querySelector('[data-mc46b="s"]');
    fm.pstart.value = "2026-03"; await fm.pstart.dispatch("change");
    amount.value = "1500000"; await amount.dispatch("input"); await S.flush();
    const total = fm.querySelector('[data-mc46t="s"]').textContent;
    R.ok(fm.year.value === "2026" && fm.pend.value === "2026-03" && amount.value === (1500000).toLocaleString("id-ID") && total === "Rp" + (1500000).toLocaleString("id-ID"), "L12", "pstart change fills year / end month; input reformats the amount and updates the total (behaviour intact)", `year=${fm.year.value} pend=${fm.pend.value} amount=${amount.value} total=${total}`);
    R.ok(f.calls.length === 0, "L13", "S2/S3 listeners trigger no network request", `requests=${f.calls.length}`);
  }

  // =====================================================================
  R.section("S4 calendar event detail — real mc46Detail");
  {
    const f = router([[/./, () => J({})]]);
    const sb = appEnv(js, f, { extra: BASE_EXTRA(), fns: ["mc46Detail", "mc46When", "mc46Wib"] });
    const ev = { id: "e1", projectId: "pj1", projectName: "Proyek A", title: "Rapat", kind: "rapat", start: "2099-01-01T02:00:00Z", end: "2099-01-01T03:00:00Z", canManage: true };
    const links = [];
    for (let i = 0; i < 3; i++) { sb.fn.mc46Detail(ev, () => ["#eee", "#111"]); links.push(sb.$q(".modal-b a[href^='#/proyek/']")); }
    const inDoc = sb.D.document.querySelectorAll(".modal-b a[href^='#/proyek/']");
    R.ok(links.every(Boolean) && inDoc.length === 1 && inDoc[0] === links[2] && links.every((a) => a.listenerCount("click") === 1), "L14", "each detail opening adds exactly one click listener to its own new link; only the newest link is in the document", JSON.stringify(links.map((a) => a && a.listenerCount("click"))));
    await links[2].dispatch("click"); await S.flush();
    R.ok(sb.$q(".modal-bg") === null && f.calls.length === 0, "L15", "link click closes the modal (real q) and sends no request", `modalOpen=${!!sb.$q(".modal-bg")} requests=${f.calls.length}`);
  }
} catch (e) {
  R.ok(false, "HARNESS", "harness error (anchor drift or sandbox failure)", e.stack.split("\n").slice(0, 3).join(" | "));
}
R.finish({ suite: "REC-01-listener-lifecycle", revision: 2, source: app.source, decodedSha256: app.decodedSha256 }, opts.json);
