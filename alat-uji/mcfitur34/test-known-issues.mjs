// MCFITUR-34 — known-issue characterization of the GENERATED artifact (category F, exact artifact; CH-01 simulated).
// Reproduces each registry entry (known-issues.json) and classifies the observation:
//   KNOWN ISSUE REPRODUCED                  observation = registry 'expected' (the defect still exists; NOT a correctness pass)
//   BEHAVIOR CHANGED — REVIEW REQUIRED      any other observation, including the correct behaviour (possible fix) → exit 1
//   FAIL                                    scenario could not run, precondition failed, or unexpected network access → exit 1
//
// Lifecycle (MCFITUR-35A, approval MCFITUR-35A-PHASE-3-OWNER-APPROVAL; see the registry "about"):
//   canonical artifact (sha256 = activeReference of historical-only.json): the observation is compared with
//     'historicalExpected' when present (historical reproduction), otherwise with 'expected';
//   active artifact: the observation is compared with 'expected' and, when the entry has 'mitigationExpected', the
//     mitigation observation (server-side summary / preservation) must match it too. Entries with lifecycle
//     'partially-mitigated' stay open: KNOWN ISSUE REPRODUCED (partially mitigated). An entry with lifecycle 'resolved' is
//     RESOLVED — VERIFIED only when observation and mitigation match AND the correctness rule holds; anything else is
//     BEHAVIOR CHANGED — REVIEW REQUIRED. Its correctness evidence (mandatory step A10) is listed in the result.
//   MCFITUR-36 (approval MCFITUR-36-PHASE-3-RECONSTRUCTION-OWNER-APPROVAL): lifecycle 'resolved-pending-browser' is for an
//     entry whose removal criteria need a simulation AND a browser check (CH-01). On the active artifact it is reported as
//     RESOLVED — SIMULATION VERIFIED (BROWSER PENDING) only when the observation equals 'expected' and the correctness rule
//     holds; it is NOT counted as RESOLVED — VERIFIED (nor as reproduced) and needs 'browserVerification' (the pending
//     manual check). Promoting it to 'resolved' after the browser check is a separate reviewed registry change.
//
// usage: node alat-uji/mcfitur34/test-known-issues.mjs
//   env MC34_DIST=<file> · env MC34_KNOWN_ISSUES=<file> (negative-path tests)
import fs from "node:fs";
import path from "node:path";
import { F, HERE, loadArtifact, scenario, warmup, members, GOOGLE, notifs, proj, nmail, projSeed, writeResult, fmt } from "./lib.mjs";
import { decodeAppJs, simulate } from "./frontend.mjs";

const t0 = performance.now();
const regFile = process.env.MC34_KNOWN_ISSUES ? path.resolve(process.env.MC34_KNOWN_ISSUES) : path.join(HERE, "known-issues.json");
if (!fs.existsSync(regFile)) { console.error("FAIL  known-issue registry missing: " + path.basename(regFile)); process.exit(1); }
const REG = JSON.parse(fs.readFileSync(regFile, "utf8")).entries;
const A = await loadArtifact();
const REFERENCE_SHA = JSON.parse(fs.readFileSync(path.join(HERE, "historical-only.json"), "utf8")).activeReference.sha256;
const CANONICAL = A.meta.sha256 === REFERENCE_SHA;
const LIFECYCLES = new Set(["open", "partially-mitigated", "resolved", "resolved-pending-browser"]);
const PENDING = "RESOLVED — SIMULATION VERIFIED (BROWSER PENDING)";
const badLife = Object.entries(REG).filter(([, e]) => (e.lifecycle !== undefined && !LIFECYCLES.has(e.lifecycle)) || (e.lifecycle && e.lifecycle !== "open" && (!e.historicalExpected || !e.approval || !Array.isArray(e.correctnessEvidence) || !e.correctnessEvidence.length)) || (e.lifecycle === "resolved" && !e.mitigationExpected) || (e.lifecycle === "resolved-pending-browser" && (typeof e.browserVerification !== "string" || !e.browserVerification.trim()))).map(([k]) => k);
if (badLife.length) { console.error("FAIL  invalid lifecycle record (unknown lifecycle, or mitigated/resolved without historicalExpected, approval, correctnessEvidence; resolved without mitigationExpected; resolved-pending-browser without browserVerification): " + badLife.join(", ")); process.exit(1); }
// MCFITUR-35A aggregate PII-free server-side summary (one log line per notification fan-out)
const SUM_RE = /^MCFITUR-35A notifikasi tidak lengkap: (\{.*\})$/;
const summariesOf = (s) => (s.logs || []).map((l) => String(l).match(SUM_RE)).filter(Boolean).map((m) => JSON.parse(m[1]));
const mod = A.mod, modB = await A.reload("B");
await warmup(mod);

const M28 = members(28), R27 = M28.slice(1), SENDER = M28[0];
const hist30 = () => Object.fromEntries(R27.map((u) => ["notif:" + u.email, F.notifHistory(30)]));
const base = (extra = {}) => projSeed(M28, extra);
const failAfter = (k) => ({ faults: { put: (key, n) => n > k } });
const post = async (sc, pid = F.PID, who = SENDER, text = "Pesan uji", m = mod, env) => F.call(m, env || sc.env, "POST", `/api/projects/${pid}/chat`, { cookie: await F.sessionCookie(who), body: { text }, counters: sc.counters });
const notifPut = (kv) => { const att = kv.stats.log.filter((l) => l.op === "put" && l.cat === "notif:*"); return { notifAttempted: att.length, notifSucceeded: att.filter((l) => l.ok).length, notifFailed: att.filter((l) => !l.ok).length }; };

// ---------------------------------------------------------------- reproductions: each returns the observation object
const R = {};
R["KI-01"] = () => run("KI-01", M28, base(hist30()), async (sc, ck) => {
  const r = await post(sc);
  ck(proj(sc.kv).chat.length === 1, "precondition: primary write succeeded");
  const lens = R27.map((u) => notifs(sc.kv, u).length);
  sc.mit = { notifWrites: sc.kv.stats.log.filter((l) => l.op === "put" && l.cat === "notif:*").length };
  return { httpStatus: r.status, recipientsWithHistoryLoss: lens.filter((n) => n < 30).length, historyLengthAfter: Math.max(...lens) };
}, { faults: { get: (k) => /^notif:/.test(k) } }).then((s) => { const x = summariesOf(s).filter((o) => o.scope === "notif"); s.mitigation = { reportedTotal: x.reduce((a, o) => a + (o.total || 0), 0), reportedReadFail: x.reduce((a, o) => a + (o.readFail || 0), 0), notifWrites: s.mit?.notifWrites ?? null }; return s; });
R["KI-02"] = async () => {
  const out = {}, all = [], mit = {};
  for (const [id, k] of [["F2", 1], ["F3", 14], ["F4", 27]]) {
    const s = await run("KI-02/" + id, M28, base(hist30()), async (sc, ck) => {
      const r = await post(sc);
      ck(proj(sc.kv).chat.length === 1, "precondition: primary write succeeded");
      const n = notifPut(sc.kv);
      return { httpStatus: r.status, notifSucceeded: n.notifSucceeded, notifFailed: n.notifFailed };
    }, failAfter(k));
    out[id] = s.observed; all.push(s);
    const x = summariesOf(s).filter((o) => o.scope === "notif");
    mit[id] = { reportedOk: x.length === 1 ? x[0].ok : null, reportedWriteFail: x.length === 1 ? x[0].writeFail : null };
  }
  return { observed: out, mitigation: mit, checks: all.flatMap((s) => s.checks), ok: all.every((s) => s.ok) };
};
R["KI-03"] = () => run("KI-03", M28, base({ ...GOOGLE, ...nmail(R27, "harian") }), async (sc, ck) => {
  const r = await post(sc);
  ck(proj(sc.kv).chat.length === 1, "precondition: primary write succeeded");
  sc.mit = { digestIdxOps: sc.kv.stats.log.filter((l) => l.cat === "digestidx").length };
  return { httpStatus: r.status, notifSucceeded: notifPut(sc.kv).notifSucceeded, digestEntries: R27.filter((u) => (sc.kv.json("digest:" + u.email) || []).length).length, failedDigestPuts: sc.kv.stats.log.filter((l) => l.op === "put" && !l.ok && /^digest/.test(l.cat)).length };
}, { faults: { put: (k) => /^digest/.test(k) } }).then((s) => { const x = summariesOf(s).filter((o) => o.scope === "notif"); s.mitigation = { reportedDigestWriteFail: x.reduce((a, o) => a + (o.digestWriteFail || 0), 0), digestIdxOps: s.mit?.digestIdxOps ?? null }; return s; });

// controlled concurrency: two module instances (two simulated isolates) + barrier after the shared read
function barrier(target, n = 2) {
  let arrived = 0, release;
  const gate = new Promise((r) => (release = r));
  return { reached: () => arrived >= n, hooks: { async afterGet(k) { if (!target.test(k) || arrived >= n) return; arrived++; if (arrived >= n) release(); await Promise.race([gate, F.realSleep(3000)]); } } };
}
const M5 = members(5);
const raceSeed = { ["proj:" + F.PID]: F.project(M5, { tasks: [{ id: "t0001", title: "A", status: "Belum mulai", assignees: [] }, { id: "t0002", title: "B", status: "Belum mulai", assignees: [] }] }), projidx: [F.PID] };
const callOn = async (sc, m, env, method, p, who, body) => F.call(m, env, method, p, { cookie: await F.sessionCookie(who), body, counters: sc.counters });
function race(id, seed, target, a, b, persisted) {
  const br = barrier(target);
  return run(id, M5, seed, async (sc, ck) => {
    const envB = F.newEnv(sc.kv);
    const [ra, rb] = await Promise.all([a(sc, mod, sc.env), b(sc, modB, envB)]);
    ck(br.reached(), "precondition: barrier reached (both requests read the shared key before either wrote)");
    return { statuses: [ra.status, rb.status], persisted: persisted(sc.kv), expectedPersisted: 2 };
  }, { hooks: br.hooks });
}
R["KI-04"] = () => race("KI-04", raceSeed, /^proj:/,
  (sc, m, env) => callOn(sc, m, env, "POST", `/api/projects/${F.PID}/chat`, M5[0], { text: "dari A" }),
  (sc, m, env) => callOn(sc, m, env, "POST", `/api/projects/${F.PID}/chat`, M5[1], { text: "dari B" }),
  (kv) => proj(kv).chat.length);
R["KI-05"] = () => race("KI-05", raceSeed, /^proj:/,
  (sc, m, env) => callOn(sc, m, env, "PATCH", `/api/projects/${F.PID}/tasks/t0001`, M5[0], { status: "Selesai" }),
  (sc, m, env) => callOn(sc, m, env, "PATCH", `/api/projects/${F.PID}/tasks/t0002`, M5[1], { status: "Review" }),
  (kv) => (proj(kv).tasks[0].status === "Selesai") + (proj(kv).tasks[1].status === "Review"));
{
  const rcp = M5[2], P2 = "pjuji0000002";
  R["KI-06"] = () => race("KI-06", { ...raceSeed, ["proj:" + P2]: { ...F.project(M5), id: P2 }, projidx: [F.PID, P2] }, new RegExp("^notif:" + rcp.email.replace(/[.]/g, "\\.") + "$"),
    (sc, m, env) => callOn(sc, m, env, "POST", `/api/projects/${F.PID}/chat`, M5[0], { text: "P1" }),
    (sc, m, env) => callOn(sc, m, env, "POST", `/api/projects/${P2}/chat`, M5[1], { text: "P2" }),
    (kv) => notifs(kv, rcp).length);
}
R["KI-07"] = () => race("KI-07", raceSeed, /^proj:/,
  (sc, m, env) => callOn(sc, m, env, "POST", `/api/projects/${F.PID}/chat`, M5[0], { text: "chat" }),
  (sc, m, env) => callOn(sc, m, env, "PATCH", `/api/projects/${F.PID}/tasks/t0001`, M5[1], { status: "Selesai" }),
  (kv) => (proj(kv).chat.length === 1) + (proj(kv).tasks[0].status === "Selesai"));
R["KI-08"] = () => run("KI-08", M28, base(GOOGLE), async (sc, ck) => {
  sc.net.gmailFail = true;
  const r = await post(sc);
  ck(proj(sc.kv).chat.length === 1, "precondition: primary write succeeded");
  const m = sc.metricsNow();
  return { httpStatus: r.status, notifSucceeded: notifPut(sc.kv).notifSucceeded, gmailRequests: (sc.net.n["google gmail batch"] || 0) + (sc.net.n["google gmail send"] || 0), gmailMessagesAttempted: m.gmailMessages };
});
R["KI-09"] = () => run("KI-09", M28, base(), async (sc, ck) => {
  sc.net.notionFault = (cat) => (/query/.test(cat) ? { status: 429, retry: true } : null);
  const q = () => Object.entries(sc.net.n).filter(([k]) => /^notion POST .*\/query$/.test(k)).reduce((a, [, v]) => a + v, 0);
  const r = await post(sc);
  const first = sc.net.n.notion || 0, delays = F.clock.timers.filter((t) => t >= 200).length, q1 = q();
  // SEC-05 (owner option B, 16-12-2026): with the access list unreadable the write is refused (503), nothing persisted.
  ck(r.status === 503 && proj(sc.kv).chat.length === 0, "precondition: first message refused by SEC-05 (503, not persisted)");
  F.advance(10e3);
  await post(sc, F.PID, SENDER, "kedua");
  ck(proj(sc.kv).chat.length === 0, "precondition: second message refused by SEC-05 (not persisted)");
  return { httpStatus: r.status, notionFirst: first, retryDelaysFirst: delays, notionSecondQueries: q() - q1 };
});
R["CH-01"] = async () => {
  const js = decodeAppJs(A.bytes), o = {};
  for (const [k, mech] of [["forumHidden", "forum"], ["harihHidden", "harih"], ["notifHidden", "notif"], ["pingHidden", "ping"]]) o[k] = (await simulate(js, mech, 60, "hidden")).requests;
  return { observed: o, checks: [], ok: true, category: "G (simulated)" };
};

async function run(id, people, seed, body, kvOpts) {
  let scRef = null;
  const wrapped = (sc, ck) => { scRef = sc; return body(sc, ck); };
  const res = await runInner(id, people, seed, wrapped, kvOpts);
  if (scRef && scRef.mit) res.mit = scRef.mit;
  return res;
}
async function runInner(id, people, seed, body, kvOpts) {
  return scenario(id, people, seed, async (sc, ck) => { sc.metricsNow = () => ({ gmailMessages: sc.net.n["gmail messages"] || 0 }); return body(sc, ck); }, { mod, kvOpts, extraMods: { B: modB } });
}

// ---------------------------------------------------------------- evaluate against the registry
const deepEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const correct = {
  "KI-01": (o) => o.recipientsWithHistoryLoss === 0,
  "KI-02": (o) => ["F2", "F3", "F4"].every((k) => o[k] && (o[k].notifFailed === 0 || o[k].httpStatus >= 400)),
  "KI-03": (o) => o.digestEntries === 27 || o.httpStatus >= 400,
  "KI-04": (o) => o.persisted === 2, "KI-05": (o) => o.persisted === 2, "KI-06": (o) => o.persisted === 2, "KI-07": (o) => o.persisted === 2,
  "KI-08": (o) => o.gmailRequests <= 2,
  "KI-09": (o) => o.notionSecondQueries <= 1,
  "CH-01": (o) => o.forumHidden <= 2 && o.harihHidden <= 2,
};
const missingDef = Object.keys(REG).filter((k) => !R[k] || !correct[k]);
if (missingDef.length) { console.error("FAIL  registry entries without a reproduction: " + missingDef.join(", ")); process.exit(1); }
const rows = [];
for (const [id, e] of Object.entries(REG)) {
  let s;
  try { s = await R[id](); } catch (err) { s = { ok: false, checks: [{ ok: false, label: "reproduction ran", info: err.message }], observed: null }; }
  const lifecycle = e.lifecycle || "open";
  const historical = CANONICAL && !!e.historicalExpected;
  const expected = historical ? e.historicalExpected : e.expected;
  const mitigationRequired = !CANONICAL && !!e.mitigationExpected;
  const mitigationOk = !mitigationRequired || deepEq(s.mitigation ?? null, e.mitigationExpected);
  const isCorrect = !!(s.observed && correct[id](s.observed));
  let status;
  if (!s.ok || !s.observed) status = "FAIL";
  else if (!deepEq(s.observed, expected) || !mitigationOk) status = "BEHAVIOR CHANGED — REVIEW REQUIRED";
  else if (!historical && lifecycle === "resolved") status = isCorrect ? "RESOLVED — VERIFIED" : "BEHAVIOR CHANGED — REVIEW REQUIRED";
  else if (!historical && lifecycle === "resolved-pending-browser") status = isCorrect ? PENDING : "BEHAVIOR CHANGED — REVIEW REQUIRED";
  else status = "KNOWN ISSUE REPRODUCED";
  rows.push({ id, title: e.title, source: e.source, ticket: e.ticket, classification: e.classification, category: s.category || "F (exact artifact)", lifecycle, comparedWith: historical ? "historicalExpected (canonical artifact)" : "expected (active artifact)", status, possiblyFixed: isCorrect, expected, observed: s.observed, historicalExpected: e.historicalExpected, mitigationExpected: mitigationRequired ? e.mitigationExpected : undefined, mitigationObserved: mitigationRequired ? s.mitigation ?? null : undefined, correctnessEvidence: e.correctnessEvidence, browserVerification: e.browserVerification, failedChecks: (s.checks || []).filter((c) => !c.ok) });
}
for (const r of rows) {
  const tag = r.status === "KNOWN ISSUE REPRODUCED" ? "KNOWN" : r.status === "RESOLVED — VERIFIED" ? "RESOLVED" : r.status === PENDING ? "PENDING" : r.status === "FAIL" ? "FAIL" : "REVIEW";
  const note = r.status === "KNOWN ISSUE REPRODUCED" && r.lifecycle === "partially-mitigated" ? " (partially mitigated — still open; mitigation verified)" : r.status === "RESOLVED — VERIFIED" ? ` (correctness evidence: ${(r.correctnessEvidence || []).join("; ")})` : r.status === PENDING ? ` (simulation evidence: ${(r.correctnessEvidence || []).join("; ")}; browser check: ${r.browserVerification})` : r.possiblyFixed && r.status !== "KNOWN ISSUE REPRODUCED" ? " (correct behaviour observed — possible fix)" : "";
  console.log(fmt(tag, `${r.id} ${r.title}  [${r.status}]${note}`));
  if (r.historicalExpected && !CANONICAL) console.log(`           historical (canonical MCFITUR-31) ${JSON.stringify(r.historicalExpected)} — preserved; compared only when this suite runs on the canonical artifact (not in this run)`);
  if (r.status !== "KNOWN ISSUE REPRODUCED" && r.status !== "RESOLVED — VERIFIED" && r.status !== PENDING) console.log(`           expected ${JSON.stringify(r.expected)}\n           observed ${JSON.stringify(r.observed)}${r.mitigationExpected ? `\n           mitigation expected ${JSON.stringify(r.mitigationExpected)} observed ${JSON.stringify(r.mitigationObserved)}` : ""}`);
  for (const c of r.failedChecks) console.log("           ✗ " + c.label + (c.info ? "  — " + c.info : ""));
}
const cnt = (s) => rows.filter((r) => r.status === s).length;
const file = writeResult("known-issue-results", { suite: "test-known-issues", artifact: A.meta, registry: path.basename(regFile), canonical: CANONICAL, summary: { entries: rows.length, reproduced: cnt("KNOWN ISSUE REPRODUCED"), partiallyMitigated: rows.filter((r) => r.status === "KNOWN ISSUE REPRODUCED" && r.lifecycle === "partially-mitigated").length, resolvedVerified: cnt("RESOLVED — VERIFIED"), resolvedPendingBrowser: cnt(PENDING), reviewRequired: cnt("BEHAVIOR CHANGED — REVIEW REQUIRED"), failed: cnt("FAIL") }, elapsedMs: Math.round(performance.now() - t0), rows });
console.log(`\n${cnt("KNOWN ISSUE REPRODUCED")}/${rows.length} KNOWN ISSUE REPRODUCED (not correctness passes), ${cnt("RESOLVED — VERIFIED")} RESOLVED — VERIFIED, ${cnt(PENDING)} ${PENDING}, ${cnt("BEHAVIOR CHANGED — REVIEW REQUIRED")} review required, ${cnt("FAIL")} FAIL [${CANONICAL ? "canonical artifact: historical expectations" : "active artifact"}] → ${file}`);
process.exit(cnt("KNOWN ISSUE REPRODUCED") + cnt("RESOLVED — VERIFIED") + cnt(PENDING) === rows.length ? 0 : 1);
