// REC-01 — SPPA draft proposal submission safety, FRONTEND (mc46Form → POST /api/mc46/sppa, PATCH /api/mc46/sppa/<id>).
// Revision 2 (REC-01 implementation batch): the seven diagnostic risks of revision 1 (P2, P3, P6, P7, P8, P8b, P8c) are now
// enforced invariants (PASS/FAIL), plus mutation cases proving the checks detect a removed protection.
// Real, unmodified mc46Form, _ / q, c / M, T / ft / K / y / mc31* run on the markup-backed minidom with a MOCKED fetch.
// This is FRONTEND MOCK EVIDENCE: server responses are synthetic and follow the REC-01 backend outcome contract
// (src/legacy/24-mc46-sppa-calendar.js). The real backend handlers are exercised by test-sppa-backend.mjs.
// Offline only: no browser, no network, no worker artifact, no Notion, no production service. Not a browser UAT.
const USAGE = `usage: node alat-uji/rec01/test-sppa-submit.mjs [--fragment FILE | --app DECODED_APP_JS] [--json OUT.json]
  --fragment FILE  Fn fragment to decode (default: src/legacy/11-asset-Fn-app-js.js)
  --app FILE       an already decoded app.js instead of the fragment
  --json FILE      write a machine-readable result file
exit code: 0 = all checks PASS, 1 = at least one FAIL, 2 = usage error / harness error`;
import { S, parseArgs, loadAppJs, count, J, HTML, NET, deferred, router, reporter } from "./lib.mjs";
import { appEnv } from "./appenv.mjs";

const opts = parseArgs(process.argv.slice(2), USAGE);
let app;
try { app = loadAppJs(opts); } catch (e) { console.error("harness error: " + e.message); process.exit(2); }
const js = app.js;
const R = reporter("REC-01 SPPA submission safety — frontend (mc46Form, mocked server) — revision 2");
console.log(`source: ${app.source}  decoded sha256: ${app.decodedSha256}`);

const WRITE = /^(POST|PATCH) \/api\/mc46\/sppa(\/[0-9a-f]{32})?$/;
const ROW_ID = "0123456789abcdef0123456789abcdef";
const D = { sumberCols: ["Kas", "Donasi"], biayaCols: ["Konsumsi"], jenis: ["Kajian"], divisions: ["Media"] };
const ROW = { id: ROW_ID, name: "Program Lama", year: 2026, periode: { start: "2026-03-01", end: "2026-04-30" }, sumber: { Kas: 100000 }, biaya: { Konsumsi: 100000 }, jenis: ["Kajian"], divisi: "Media" };
// protections added by REC-01 (each must occur exactly once in the real handler; the mutants remove one each)
const GUARD = "if(mc31Busy(btn))return;";
const SHAPE = "if(!res||res.ok!==!0||!res.program)throw mc31UnkErr();";
const MAPUNK = "err&&err.data&&err.data.unknown===!0&&!err.partial&&(err.unknown=!0);";
const FAIL = "mc31Fail(err,btn)";
// synthetic server answers following the REC-01 backend contract
const OK = () => J({ ok: true, program: { id: ROW_ID } });
const PARTIAL = () => J({ error: "Data program sudah tersimpan di Notion, tetapi isi proposal gagal ditambahkan. Jangan kirim ulang: muat ulang halaman dan periksa isi proposal di Notion.", partial: true, outcome: "partial", stage: "sections", sections: "failed" }, 400);
const PARTIAL_UNK = () => J({ error: "Data program sudah tersimpan di Notion, tetapi penambahan isi proposal belum bisa dipastikan. Jangan kirim ulang: muat ulang halaman dan periksa isi proposal di Notion.", partial: true, unknown: true, outcome: "partial", stage: "sections", sections: "unknown" }, 502);
const UNKNOWN = () => J({ error: "Hasil penyimpanan ke Notion belum bisa dipastikan. Data mungkin sudah tersimpan. Jangan kirim ulang dulu: muat ulang halaman Program Kerja dan periksa datanya.", unknown: true, outcome: "unknown", stage: "create" }, 502);

const src = S.extractFn(js, "mc46Form");

function setup(variantSrc, respond, { edit = false } = {}) {
  const f = router([[WRITE, respond]]);
  let refresh = 0;
  const sb = appEnv(js, f, {
    extra: { $: { me: { letter: "K", user: { email: "koordinator@example.test", name: "Koordinator Uji" } }, cache: new Map(), prefs: { pins: [] } }, mc46Sppa: async () => { refresh++; } },
    fns: [{ name: "mc46Form", src: variantSrc }],
  });
  sb.fn.mc46Form(D, edit ? ROW : null);
  const fm = sb.$q("#mc46f");
  if (!fm) throw new Error("mc46Form did not render #mc46f");
  fm.name.value = edit ? "Program Lama" : "Program Uji";
  fm.pstart.value = "2026-03"; fm.pend.value = "2026-04";
  fm.querySelector("[data-mc46s]").value = "Isi latar belakang uji";
  const btn = fm.querySelector("button.btn-primary");
  const toasts = () => sb.toastsNow();
  return {
    sb, f, fm, btn,
    submit: () => fm.dispatch("submit"),
    writes: () => f.count(WRITE),
    bodies: () => f.calls.filter((c) => WRITE.test(`${c.method} ${c.p}`)).map((c) => JSON.parse(c.body)),
    toast: (s) => toasts().some((t) => t.text.includes(s)),
    // persistent note (mc31Note: role=alert + close button) still present after every toast timer has elapsed
    persistent: (s) => { sb.elapse(); return toasts().some((t) => t.text.includes(s) && t.text.includes("✕")); },
    refresh: () => refresh,
    modalOpen: () => !!sb.$q(".modal-bg"),
  };
}

// a held (partial / unknown) outcome: locked button with the hold label, persistent note, user resubmit sends nothing
async function held(t, noteText, label) {
  const locked = t.btn.disabled === true, text = t.btn.textContent;
  const note = t.persistent(noteText);
  const before = t.writes(); await t.submit(); await S.flush();
  const ok = locked && text === label && note && t.writes() === before && t.modalOpen() && !t.toast("tersimpan ✓") && t.refresh() === 0;
  return { ok, info: `locked=${locked} label=${JSON.stringify(text)} persistentNote=${note} writes=${before}→${t.writes()} modalOpen=${t.modalOpen()}` };
}
const SAVED = "Sudah tersimpan — jangan kirim ulang", CHECK = "Periksa dulu sebelum mengirim ulang";

async function checks(variantSrc) {
  const r = {};
  // P1 success POST / P1b success PATCH: existing messages, modal closing and list refresh preserved
  { const t = setup(variantSrc, OK); await t.submit(); await S.flush(); const b = t.bodies()[0] || {};
    r.P1 = { ok: t.writes() === 1 && t.f.calls[0].method === "POST" && t.toast("Draft proposal tersimpan ✓") && !t.modalOpen() && t.refresh() === 1 && b.name === "Program Uji" && b.sections?.length === 1, info: `writes=${t.writes()} modalOpen=${t.modalOpen()} refresh=${t.refresh()}` }; }
  { const t = setup(variantSrc, OK, { edit: true }); await t.submit(); await S.flush();
    r.P1b = { ok: t.writes() === 1 && t.f.calls[0].method === "PATCH" && t.f.calls[0].p === "/api/mc46/sppa/" + ROW_ID && t.toast("Perubahan tersimpan ✓") && !t.modalOpen() && t.refresh() === 1, info: `${t.f.calls[0]?.method} ${t.f.calls[0]?.p} refresh=${t.refresh()}` }; }
  // P2 rapid duplicate submit events in the same tick
  { const d = deferred(); const t = setup(variantSrc, () => d.p); const a = t.submit(), b = t.submit(); await S.flush();
    const during = t.writes(); d.res(OK()); await a; await b; await S.flush();
    r.P2 = { ok: during === 1 && t.writes() === 1 && t.refresh() === 1, info: `writes during=${during} after=${t.writes()}` }; }
  // P3 second submit while the first is pending (+ button locked while pending)
  { const d = deferred(); const t = setup(variantSrc, () => d.p); const a = t.submit(); await S.flush(); const locked = t.btn.disabled;
    const b = t.submit(); await S.flush(); const w = t.writes(); d.res(OK()); await a; await b; await S.flush();
    r.P3lock = { ok: locked === true, info: `button disabled while pending=${locked}` };
    r.P3 = { ok: w === 1 && t.writes() === 1, info: `writes=${w}` }; }
  // P4 validation error (400, nothing written): unlocked, error toast, intentional manual retry possible
  { const t = setup(variantSrc, () => J({ error: "Nama program wajib diisi" }, 400)); await t.submit(); await S.flush();
    const unlocked = t.btn.disabled === false, toast = t.toast("wajib diisi"); await t.submit(); await S.flush();
    r.P4 = { ok: unlocked && toast && t.writes() === 2, info: `unlocked=${unlocked} toast=${toast} writes after manual retry=${t.writes()}` }; }
  // P5 confirmed upstream rejection (429, not written): unlocked, manual retry possible
  { const t = setup(variantSrc, () => J({ error: "Notion sedang sibuk. Tunggu beberapa detik lalu klik Coba lagi." }, 429)); await t.submit(); await S.flush();
    const unlocked = t.btn.disabled === false; await t.submit(); await S.flush();
    r.P5 = { ok: unlocked && t.writes() === 2, info: `unlocked=${unlocked} writes after manual retry=${t.writes()}` }; }
  // P6 PATCH partial (properties saved, sections append refused) / P6u partial with an ambiguous append
  { const t = setup(variantSrc, PARTIAL, { edit: true }); await t.submit(); await S.flush(); r.P6 = await held(t, "Data program sudah tersimpan", SAVED); }
  { const t = setup(variantSrc, PARTIAL_UNK, { edit: true }); await t.submit(); await S.flush(); r.P6u = await held(t, "penambahan isi proposal belum bisa dipastikan", SAVED); }
  // P7 network failure (unknown outcome)
  { const t = setup(variantSrc, NET); await t.submit(); await S.flush(); r.P7 = await held(t, t.sb.fn.mc31Unk.slice(0, 40), CHECK); }
  // P8 HTTP 500 / P8b gateway 502 HTML / P8c malformed (non-JSON) 200 / P8d JSON 200 without {ok:true, program}
  for (const [id, resp] of [["P8", () => J({ error: "Internal error" }, 500)], ["P8b", () => HTML(502)], ["P8c", () => new Response("", { status: 200 })], ["P8d", () => J({})]]) {
    const t = setup(variantSrc, resp); await t.submit(); await S.flush(); r[id] = await held(t, t.sb.fn.mc31Unk.slice(0, 40), CHECK);
  }
  // P10 backend-flagged unknown outcome (502 JSON, unknown:true): held, backend message shown
  { const t = setup(variantSrc, UNKNOWN); await t.submit(); await S.flush(); r.P10 = await held(t, "belum bisa dipastikan", CHECK); }
  // P9 no automatic retry: exactly one write per submission for every failure type, after all timers elapsed
  { const per = [];
    for (const resp of [NET, () => HTML(502), () => J({ error: "x" }, 500), () => J({ error: "x" }, 429), () => J({}), PARTIAL, PARTIAL_UNK, UNKNOWN]) {
      const t = setup(variantSrc, resp); await t.submit(); await S.flush(); t.sb.elapse(); await S.flush(); t.sb.elapse(); await S.flush(); per.push(t.writes()); }
    r.P9 = { ok: per.every((n) => n === 1), info: `writes per failing submission = ${per}` }; }
  return r;
}

const LABEL = {
  P1: "success POST: 1 write, existing success toast, modal closed, list refreshed once",
  P1b: "success PATCH: PATCH /api/mc46/sppa/<id>, existing success toast, modal closed, list refreshed once",
  P2: "rapid duplicate submit events (same tick) → exactly 1 write",
  P3lock: "button is disabled while the write is pending",
  P3: "submit while the first write is pending → exactly 1 write",
  P4: "400 validation (nothing written) → unlocked, error toast, intentional manual retry allowed",
  P5: "429 confirmed rejection (nothing written) → unlocked, manual retry allowed",
  P6: "PATCH partial (properties saved, sections refused) → locked 'Sudah tersimpan', persistent note, no resend",
  P6u: "PATCH partial with ambiguous section append → locked, persistent note, no resend",
  P7: "network failure (unknown) → locked 'Periksa dulu', persistent unknown note, no resend",
  P8: "HTTP 500 (unknown) → locked, persistent note, no resend",
  P8b: "gateway 502 HTML (unknown) → locked, persistent note, no resend",
  P8c: "malformed non-JSON 200 (unknown) → locked, no success toast, no resend",
  P8d: "JSON 200 without {ok:true, program} → not treated as success: locked, unknown note, no refresh",
  P10: "backend-flagged unknown (502 JSON unknown:true) → locked, persistent note, no resend",
  P9: "no automatic retry: one write per failing submission (8 failure types)",
};
const MUTANTS = [
  { id: "FM1", what: "busy guard removed", from: GUARD, to: "", targets: ["P2", "P3"] },
  { id: "FM2", what: "unlock after partial / unknown (mc31Fail replaced by the old unlock + toast)", from: FAIL, to: 'K(btn,!1),y(err.message,"err")', targets: ["P6", "P6u", "P7", "P8", "P8b", "P8c", "P8d", "P10"] },
  { id: "FM3", what: "backend unknown marker ignored", from: MAPUNK, to: "", targets: ["P10"] },
  { id: "FM4", what: "malformed success accepted as success", from: SHAPE, to: "", targets: ["P8d"] },
];

try {
  R.section("Anchors (static)");
  R.ok(/f\.onsubmit=async ev=>\{ev\.preventDefault\(\);/.test(src) && [GUARD, SHAPE, MAPUNK, FAIL].every((s) => count(src, s) === 1) && !src.includes('catch(err){K(btn,!1);y(err.message,"err")}'), "A1", "mc46Form submit handler carries the REC-01 protections exactly once (busy guard, success shape check, unknown marker, mc31Fail) and no longer the unconditional unlock");
  const at = (s) => src.indexOf(s);
  R.ok(at(GUARD) >= 0 && at(SHAPE) >= 0 && at(GUARD) < at("K(btn,!0)") && at(SHAPE) < at("K(btn,!1);q()"), "A2", "guard runs before the lock; success shape is checked before unlock / modal close / success toast");

  R.section("Current implementation (real mc46Form, mocked server)");
  const cur = await checks(src);
  for (const id of Object.keys(LABEL)) R.ok(!!cur[id]?.ok, id, LABEL[id], cur[id]?.info);

  R.section("Mutation cases (harness-local variants of the real handler; each must be detected)");
  for (const m of MUTANTS) {
    const v = src.replace(m.from, m.to);
    if (v === src) { R.ok(false, m.id, `${m.what}: mutation applied`, "anchor not found"); continue; }
    const r = await checks(v);
    const caught = m.targets.filter((id) => !r[id]?.ok);
    R.ok(caught.length > 0, m.id, `${m.what} → detected by ${m.targets.join("/")}`, `failing under mutant: ${caught.join(",") || "none"}`);
  }
} catch (e) {
  R.ok(false, "HARNESS", "harness error (anchor drift or sandbox failure)", e.stack.split("\n").slice(0, 3).join(" | "));
}
R.finish({ suite: "REC-01-sppa-submit", revision: 2, evidence: "frontend-mock", source: app.source, decodedSha256: app.decodedSha256 }, opts.json);
