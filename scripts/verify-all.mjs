// MCFITUR-34 — unified verification runner (Node built-ins only). Engineering Gate: two separated tracks + release policy.
//
//   node scripts/verify-all.mjs                      = --track all: the mandatory gate (CI). Track H, Track A and the
//                                                     release policy (P1), in one run with one run id.
//   node scripts/verify-all.mjs --track historical   Track H only (immutable MCFITUR-31 baseline; never reads dist/ or the
//                                                     working-tree src/legacy/ fragments)
//   node scripts/verify-all.mjs --track active       Track A only (the CURRENT generated artifact; no MCFITUR-31 hash required)
//   node scripts/verify-all.mjs --quick              developer loop: omits H3, H4, A8 and A9 (slow suites). Never a gate;
//                                                     the summary says QUICK MODE and release.mjs refuses its evidence.
//
// Track H — historical baseline verification
//   H1 historical artifact verification (verify-artifact.mjs --track historical: fixed baseline, reconstruction from the
//      pinned Git fragment tree, baseline-metadata immutability, build.js hash bridge with the gzip adapter, 17 checks)
//   H2 identity negative paths (scripts/tests/identity-build.test.mjs on pinned-tree fixtures, 27 checks)
//   H3 historical legacy mode (7 unchanged suites, 666/0/23)
//   H4 gzip compatibility adapter negative paths (test-negative.mjs --only adapter, 13 cases)
// Track A — active development verification (artifact identity recorded once and verified at every step)
//   A1 build dist/worker.js once (+ dist/worker.js.provenance.json); records sha256/size; canonical identity NOT required
//   A2 active artifact verification (verify-artifact.mjs --track active: encoding, syntax/exports, no network on load,
//      assets, source structure, validated provenance, determinism, freshness; 22 checks)
//   A3 generated-artifact smoke test (alat-uji/mcfitur31/test-dist.mjs, 31 checks)
//   A4 dist-compatibility legacy mode (5 mixed suites, 587 checks executed: 567 passed + declared divergences, 0 failed,
//      20 skipped; Track A equivalents 10/10; declared divergences only through approved registry entries)
//   A5 functional regression (test-regression.mjs; since MCFITUR-36 it includes the mandatory focused polling verification
//      alat-uji/mcfitur36/test-polling.mjs, evidence validated by alat-uji/mcfitur36/evidence.mjs — no separate stage)
//   A6 resource regression (test-resources.mjs)
//   A7 known-issue characterization (test-known-issues.mjs)   A8 original negative paths (test-negative.mjs --only original)
//   A9 transition tests (scripts/tests/transition.test.mjs: provenance, staleness, release eligibility, isolation)
//   A10 MCFITUR-35A notification integrity (alat-uji/mcfitur35a/test-notif-integrity.mjs: focused correctness scenarios and
//      exact resource assertions in one process; evidence validated by alat-uji/mcfitur35a/evidence.mjs; since MCFITUR-37A
//      it includes the digest delivery reliability scenarios and their mutation check — no separate stage)
//   A11 MCFITUR-36-P0A runtime configuration integrity (alat-uji/mcfitur36p0a/test-alert-recipients.mjs: MC_ALERT_EMAILS
//      recipient semantics, authorization isolation, resource and former-hardcoded-list equivalence, mutation protection;
//      evidence validated by alat-uji/mcfitur36p0a/evidence.mjs)
// Release policy (--track all only)
//   P1 pre-activation identity gate: while SOURCE_OF_TRUTH.active is false (scripts/source-policy.mjs) the generated
//      artifact must still equal the MCFITUR-31 canonical identity (verify-artifact.mjs --bridge, MCFITUR-32 identity mode,
//      34 checks). After the G5 activation P1 is recorded as NOT APPLICABLE with its reason: never run, never counted as
//      PASS. The canonical identity stays enforced by Track H. Pre-activation gate: every mandatory step + P1 PASS.
//      Activated gate: every mandatory step PASS (MANDATORY_STEPS in source-policy.mjs: H1–H4, A1–A10 since MCFITUR-35A, A1–A11 since MCFITUR-36-P0A)
//      + P1 NOT APPLICABLE. NOT APPLICABLE is allowed for P1 only (evaluateGateSteps in source-policy.mjs,
//      shared with scripts/release.mjs).
// A full --track all run is successful only if its step records satisfy evaluateGateSteps for the current policy.
// A step FAILS on a non-zero exit, a missing/stale/invalid result file (run id or mtime), counts different from EXPECT,
// unexpected network access, or an artifact sha256 that differs from the one recorded in A1. Repository inputs of the
// harness are fingerprinted before and after (no hash printed). The summary records commit and working-tree state, so
// scripts/release.mjs can bind release eligibility to this evidence.
//
// Gzip adapter isolation: H1 and P1 run with the gzip OS-byte compatibility adapter in NODE_OPTIONS (their bridge spawns the
// unchanged historical build.js); H3, H4, A4 and A8 load it explicitly only for processes that run the historical build.js.
// A1, A2, A3, A5, A6, A7 and A9 never load it in their own process (an active step with the adapter in NODE_OPTIONS fails
// the run). A9 passes it explicitly, with its own provenance log, only to the historical Track H subprocesses of T2.1/T2.2
// and to the isolation experiment T5.3, and verifies that provenance. The adapter only rewrites the gzip OS byte of the
// pinned historical build.js and never touches the active artifact (alat-uji/mcfitur34/gzip-os-adapter.mjs).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { verifyGzipProvenance, readGzipLog } from "../alat-uji/mcfitur34/gzip-os-adapter.mjs";
import { rel01EvidenceErrors, notifIntegrityEvidenceErrors, DIGEST_37A_REQUIRED, EMAIL_37_REQUIRED, EMAIL_37_PHASE3_REQUIRED, EMAIL_37_PHASE31_REQUIRED } from "../alat-uji/mcfitur35a/evidence.mjs";
import { runtimeConfigEvidenceErrors } from "../alat-uji/mcfitur36p0a/evidence.mjs";
import { pollingEvidenceErrors, POLLING_EXPECT } from "../alat-uji/mcfitur36/evidence.mjs";
import { SOURCE_OF_TRUTH, sourceIdentity, provenancePath, STEP_STATUS, POLICY_STEP, POLICY_STEP_NOT_APPLICABLE_REASON, evaluateGateSteps } from "./source-policy.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W34 = path.join(ROOT, "alat-uji", "mcfitur34", "work");
const argv = process.argv.slice(2);
const QUICK = argv.includes("--quick");
const TRACK = (() => { const i = argv.indexOf("--track"); return i >= 0 ? argv[i + 1] : "all"; })();
if (!["all", "historical", "active"].includes(TRACK)) { console.error("usage: verify-all.mjs [--track historical|active|all] [--quick]"); process.exit(2); }
const RUN_H = TRACK !== "active", RUN_A = TRACK !== "historical", RUN_P = TRACK === "all";
const RUN_ID = `${new Date().toISOString().replace(/[:.]/g, "")}-${process.pid}`;
const CANON = { bytes: 1362976, sha256: "6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0" };
// Expected counts. A change here is a reviewed change (never automatic).
// exact number of transition tests (scripts/tests/transition.test.mjs); T3.16 and T5.5 added by MCFITUR-35A, T5.6 by
// MCFITUR-36-P0A, T5.7 by MCFITUR-36 (A5 polling evidence)
const TRANSITION_PASS = 56; // REC-01: + T3.6c (T3-15a/b behavioural equivalent, proposal A) + T3.6d (MCFITUR-46 listener sites, proposal B) + T3.6e (reviewed call sites, proposal D)
const EXPECT = {
  historicalArtifact: [17, 0], identityNeg: [27, 0], historical: [666, 0, 23], adapter: { cases: 0, failed: 0, adapterCases: 13, adapterFailed: 0 },
  activeArtifact: [22, 0], testDist: [31, 0, 0], dist: { executed: 587, passedPlusDeclared: 567, failed: 0, skipped: 20 }, equivalents: 11, // REC-01 proposal D: + AE-CLIENT-CALLSITES
  // MCFITUR-36: + FE-polling hidden counts for forum and Hari H (4 checks) + scenario FE-visibility-polling (33 checks: exit,
  // evidence, 25 focused scenarios, 6 mutants), whose evidence is validated separately below (POLLING_EXPECT)
  regression: { scenarios: 34, failed: 0, checks: 156, checksFailed: 0, exact: 31, instrumented: 1, frontend: 2 },
  resources: { scenarios: 31, assertions: 101, exact: 14, budget: 58, characterized: 29, failed: 0, reviewRequired: 0 },
  // MCFITUR-35A lifecycle (known-issues.json): KI-01 resolved (RESOLVED — VERIFIED, correctness evidence A10), KI-02 and
  // KI-03 partially mitigated (still open, reproduced); MCFITUR-36: CH-01 resolved in simulation, browser check pending
  // (RESOLVED — SIMULATION VERIFIED (BROWSER PENDING), not counted as resolvedVerified); the other 6 unchanged
  knownIssues: { entries: 10, reproduced: 8, partiallyMitigated: 2, resolvedVerified: 1, resolvedPendingBrowser: 1, reviewRequired: 0, failed: 0 },
  negative: { cases: 30, failed: 0, adapterCases: 0, adapterFailed: 0 },
  transition: [TRANSITION_PASS, 0],
  // MCFITUR-37A: + 42 digest delivery reliability scenarios (161 checks; Phase 2: 36/140, Phase 3 contract review: +6/+21)
  // + MUT-37A-mutants (10 checks: validated approved Qn profile + 9 mutants); C07 active expectation replaced (same scenario
  // count, 6 checks as before)
  // MCFITUR-37 (Alt 1): + 23 Gmail delivery-path scenarios E01–E19 (85 checks) + MUT-37-mutants (6 mutants)
  notifIntegrity: { scenarios: 137, checks: 571, resourceWorkloads: 9, resourceAssertions: 63, requiredIds: ["REL01-read-json", "REL01-read-shape", "REL01-read-put-failure", "REL01-seen-json", "REL01-seen-shape", "REL01-seen-put-failure", ...DIGEST_37A_REQUIRED, ...EMAIL_37_REQUIRED, ...EMAIL_37_PHASE3_REQUIRED, ...EMAIL_37_PHASE31_REQUIRED] },
  // MCFITUR-36-P0A (A11): 32 scenarios / 172 checks (recipients, health alerts, channels, authorization, resources,
  // static) + 9 scenarios / 36 checks (former-hardcoded-list equivalence); 4 mutants, all must be killed
  runtimeConfig: { scenarios: 41, checks: 208, mutants: 4 },
  policyIdentity: [34, 0],
  bridgeHistoricalGzip: 1, // build.js runs once per bridge -> exactly one historical Fn compression through the adapter
};
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const env = { ...process.env, MC34_RUN_ID: RUN_ID };
for (const k of ["MC34_DIST", "MC34_RESOURCE_BASELINE", "MC34_KNOWN_ISSUES", "MC34_GZIP_LOG", "MC34_GZIP_CONTEXT", "MC34_LEGACY_REGISTRY", "MC34_PROVENANCE", "MC34_SUITE", "MC36_MUTANT", "MC36_POLLING_OUT"]) delete env[k];
const GZIP_IMPORT = "--import=" + pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur34", "gzip-os-adapter.mjs")).href + "?install"; // file URL: no spaces
if ((process.env.NODE_OPTIONS || "").includes("gzip-os-adapter")) { console.error("FAIL  NODE_OPTIONS already loads the gzip adapter: it must be added per historical step only"); process.exit(2); }
const GZIP_DIR = path.join(W34, "gzip-provenance", RUN_ID); // run-specific, git-ignored
const withGzipAdapter = (context) => {
  const log = path.join(GZIP_DIR, context + ".jsonl");
  const prev = (process.env.NODE_OPTIONS || "").trim();
  return { log, env: { NODE_OPTIONS: [prev, GZIP_IMPORT].filter(Boolean).join(" "), MC34_GZIP_LOG: log, MC34_GZIP_CONTEXT: context } };
};
const DIST = path.join(ROOT, "dist", "worker.js");

// fingerprint of harness inputs that no step may modify (historical artifacts, legacy suites, MCFITUR-33/34 sources, src/, scripts/)
function fingerprint() {
  const h = crypto.createHash("sha256"), files = [];
  const walk = (d) => { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== "work" && e.name !== "node_modules") walk(p); } else files.push(p); } };
  for (const f of fs.readdirSync(ROOT)) if (/^worker.*\.js$/.test(f)) files.push(path.join(ROOT, f));
  ["src", "alat-uji/mcfitur31", "alat-uji/mcfitur33", "alat-uji/mcfitur34", "alat-uji/mcfitur35a", "alat-uji/mcfitur36p0a", "alat-uji/mcfitur36", "scripts"].forEach((d) => walk(path.join(ROOT, d)));
  files.sort().forEach((f) => h.update(path.relative(ROOT, f) + "\0" + sha(fs.readFileSync(f)) + "\n"));
  return { count: files.length, digest: h.digest("hex") };
}
// commit + working-tree state (release eligibility evidence); never fails the run by itself
function sourceState() {
  try {
    const g = (a) => execFileSync("git", ["-C", ROOT, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
    const changes = g(["status", "--porcelain=v1", "--untracked-files=all"]).split("\n").filter(Boolean);
    return { commit: g(["rev-parse", "HEAD"]), tree: g(["rev-parse", "HEAD^{tree}"]), clean: changes.length === 0, changes: changes.length };
  } catch (e) { return { commit: null, clean: false, error: e.message.split("\n")[0] }; }
}

// artifact identity recorded once (A1) and verified around every later step that may read it
let ART = null;
const artifactNow = () => {
  if (!fs.existsSync(DIST)) return null;
  const prov = provenancePath(DIST);
  return { sha256: sha(fs.readFileSync(DIST)), bytes: fs.statSync(DIST).size, provenanceSha256: fs.existsSync(prov) ? sha(fs.readFileSync(prov)) : null };
};
const steps = [];
// Diagnostics only (no effect on pass/fail): the top-level failed assertions of a failing subprocess, i.e. lines that START
// with "FAIL" (every harness prints its own verdicts at column 0). Indented FAIL lines (nested output of intentional
// negative-path experiments, per-suite detail) are counted, not listed. Bounded to 50 lines of 300 characters.
const FAIL_LINES_MAX = 50;
function failureLines(out) {
  const all = out.split(/\r?\n/);
  const top = all.filter((l) => /^FAIL\b/.test(l));
  const nested = all.filter((l) => /^\s+FAIL\b/.test(l)).length;
  const lines = top.slice(0, FAIL_LINES_MAX).map((l) => {
    const m = l.match(/^FAIL\s+(\[[^\]]+\]\s+\S+|T\d+\.\d+|[A-Z]{1,2}\d{2}\b)/);
    const text = l.length > 300 ? l.slice(0, 300) + " …" : l;
    return m ? `[${m[1]}] ${text}` : text;
  });
  return { total: top.length, lines, omitted: Math.max(0, top.length - FAIL_LINES_MAX), nested };
}
function step(id, track, name, args, check, { skip, extraEnv, readsArtifact = false } = {}) {
  if (skip) { steps.push({ id, track, name, status: "NOT RUN", reason: skip }); console.log(`NOT RUN  ${id.padEnd(3)} ${name} — ${skip}`); return; }
  const startedAt = Date.now() - 1, t = performance.now();
  const errors = [];
  const sameArtifact = () => { const a = artifactNow(); return !!a && a.sha256 === ART.sha256 && a.provenanceSha256 === ART.provenanceSha256; };
  if (readsArtifact && ART && !sameArtifact()) errors.push("artifact or provenance changed since A1 (before the step)");
  const r = spawnSync(process.execPath, args, { cwd: ROOT, env: extraEnv ? { ...env, ...extraEnv } : env, encoding: "utf8", maxBuffer: 512 * 1024 * 1024, timeout: 30 * 60e3 });
  const out = (r.stdout || "") + (r.stderr || "");
  const rec = { id, track, name, command: "node " + args.map((a) => path.isAbsolute(a) ? path.relative(ROOT, a).split(path.sep).join("/") : a).join(" "), gzipAdapter: !!extraEnv?.NODE_OPTIONS?.includes("gzip-os-adapter"), exit: r.status, durationMs: Math.round(performance.now() - t), errors };
  if (r.status !== 0) rec.errors.push(`exit code ${r.status}${r.signal ? " (" + r.signal + ")" : ""}`);
  try { Object.assign(rec, check(out, startedAt) || {}); } catch (e) { rec.errors.push(e.message); }
  if (readsArtifact && ART && !sameArtifact()) rec.errors.push("artifact or provenance changed during the step");
  rec.status = rec.errors.length ? "FAIL" : "PASS";
  if (rec.errors.length) { rec.failedAssertions = failureLines(out); rec.outputTail = out.trim().split("\n").slice(-15).join("\n"); }
  steps.push(rec);
  console.log(`${rec.status.padEnd(8)} ${id.padEnd(3)} ${name}  (${(rec.durationMs / 1000).toFixed(1)} s)${rec.detail ? "  " + rec.detail : ""}`);
  for (const e of rec.errors) console.log("            ✗ " + e);
  if (rec.errors.length) {
    const fa = rec.failedAssertions;
    console.log(`            failed assertions reported by the subprocess (top-level FAIL lines): ${fa.total}${fa.omitted ? ` — showing ${fa.lines.length}, ${fa.omitted} more omitted` : ""}${fa.nested ? `; ${fa.nested} indented/nested FAIL line(s) not listed` : ""}`);
    for (const l of fa.lines) console.log("            ! " + l);
    console.log("            output tail (last 15 lines):");
    console.log(rec.outputTail.split("\n").map((l) => "            | " + l).join("\n"));
  }
}
const lastLine = (out, re) => { const m = out.split("\n").map((l) => l.trim()).filter((l) => re.test(l)).pop(); if (!m) throw new Error("final summary line not found"); return m.match(re); };
function freshJson(file, startedAt, needRunId = true) {
  if (!fs.existsSync(file)) throw new Error("result file missing: " + path.relative(ROOT, file));
  if (!(fs.statSync(file).mtimeMs > startedAt)) throw new Error("stale result file: " + path.relative(ROOT, file));
  const j = JSON.parse(fs.readFileSync(file, "utf8"));
  if (needRunId && j.runId !== RUN_ID) throw new Error(`result file from another run (runId ${j.runId}): ${path.relative(ROOT, file)}`);
  return j;
}
const same = (label, got, exp) => { for (const [k, v] of Object.entries(exp)) if (got?.[k] !== v) throw new Error(`${label}: ${k} = ${got?.[k]}, expected ${v} (unexpected count)`); };
const pf = (label, exp) => (out) => { const m = lastLine(out, /^(\d+) passed, (\d+) failed/); same(label, { p: +m[1], f: +m[2] }, { p: exp[0], f: exp[1] }); return { detail: `${m[1]}/${+m[1] + +m[2]}` }; };
const artifactSha = (label, got) => { if (!ART) throw new Error("no artifact identity recorded (A1 failed)"); if (got !== ART.sha256) throw new Error(`${label} ran on artifact ${String(got).slice(0, 12)}…, not the recorded ${ART.sha256.slice(0, 12)}…`); };

const t0 = performance.now();
const before = fingerprint();
const state = sourceState();
console.log(`verify-all  track ${TRACK}  run ${RUN_ID}  ${QUICK ? "QUICK MODE (not a gate)" : "FULL"}  node ${process.version}  source of truth: ${SOURCE_OF_TRUTH.active ? "src/legacy/ (activated)" : "historical MCFITUR-31 artifact (pre-activation)"}\n`);
fs.mkdirSync(GZIP_DIR, { recursive: true });
const quickSkip = QUICK ? "omitted in --quick" : undefined;

// ============================================================ Track H
if (RUN_H) {
  console.log("-- Track H: historical baseline verification");
  const g = withGzipAdapter("track-h-bridge");
  step("H1", "historical", "historical artifact verification (pinned source + bridge)", [path.join(ROOT, "scripts", "verify-artifact.mjs"), "--track", "historical"], (out) => {
    const r = pf("historical artifact", EXPECT.historicalArtifact)(out);
    const gz = verifyGzipProvenance(readGzipLog(g.log), { expected: EXPECT.bridgeHistoricalGzip, runId: RUN_ID });
    if (gz.errs.length) throw new Error("gzip adapter: " + gz.errs.join("; "));
    return { detail: `${r.detail}; historical gzip OS ${gz.summary.originalOs.join("/")} -> 10 (${gz.summary.normalized ? "normalized" : "unchanged"})`, gzip: gz.summary };
  }, { extraEnv: g.env });
  step("H2", "historical", "identity negative-path tests (pinned-tree fixtures)", [path.join(ROOT, "scripts", "tests", "identity-build.test.mjs")], pf("identity-neg", EXPECT.identityNeg));
  step("H3", "historical", "historical legacy mode", [path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "historical"], (out, s) => {
    const j = freshJson(path.join(W34, "legacy-historical.json"), s);
    if (!j.ok) throw new Error("historical legacy runner reported failure");
    if (j.totals.join(",") !== EXPECT.historical.join(",")) throw new Error(`historical totals ${j.totals.join("/")} ≠ ${EXPECT.historical.join("/")}`);
    const want = ["baseline", "test", "test-t3", "test-t4", "test-t5", "test-t2b", "test-t2c"];
    for (const w of want) if (!j.suites.find((x) => x.suite === w && x.ok)) throw new Error(`suite missing or failed: ${w}`);
    if (j.suites.length !== want.length) throw new Error(`unexpected number of suites: ${j.suites.length}`);
    return { detail: `${j.totals.join("/")} (passed/failed/skipped), ${want.length} suites`, totals: j.totals };
  }, { skip: quickSkip });
  step("H4", "historical", "gzip adapter negative paths", [path.join(ROOT, "alat-uji", "mcfitur34", "test-negative.mjs"), "--only", "adapter"], (out, s) => {
    const j = freshJson(path.join(W34, "negative-results-adapter.json"), s);
    same("adapter", j.summary, EXPECT.adapter);
    return { detail: `${j.summary.adapterPassed}/${j.summary.adapterCases} gzip-adapter cases`, summary: j.summary };
  }, { skip: quickSkip });
}

// ============================================================ Track A
if (RUN_A) {
  console.log("-- Track A: active development verification");
  step("A1", "active", "build dist/worker.js once (+ provenance)", [path.join(ROOT, "scripts", "build.mjs")], (out) => {
    const j = JSON.parse(out.slice(out.indexOf("{")));
    const a = artifactNow();
    if (!a || j.sha256 !== a.sha256 || j.bytes !== a.bytes || !a.provenanceSha256) throw new Error("build output, artifact bytes and provenance record are inconsistent");
    ART = { ...a, canonical: a.sha256 === CANON.sha256 && a.bytes === CANON.bytes, source: sourceIdentity(path.join(ROOT, "src", "legacy")) };
    return { detail: `${a.bytes} bytes, sha256 ${a.sha256.slice(0, 12)}… (${ART.canonical ? "canonical" : "NOT canonical"}), provenance recorded`, artifact: ART };
  });
  const needBuild = ART ? undefined : "build failed";
  step("A2", "active", "active artifact verification (provenance, freshness, determinism)", [path.join(ROOT, "scripts", "verify-artifact.mjs"), "--track", "active"], pf("active artifact", EXPECT.activeArtifact), { skip: needBuild, readsArtifact: true });
  step("A3", "active", "generated-artifact smoke test (test-dist)", [path.join(ROOT, "alat-uji", "mcfitur31", "test-dist.mjs")], (out, s) => {
    const m = lastLine(out, /^(\d+) passed, (\d+) failed, (\d+) skipped/);
    const j = freshJson(path.join(ROOT, "alat-uji", "mcfitur31", "work", "dist-results.json"), s, false);
    artifactSha("test-dist", j.artifact?.sha256);
    same("test-dist", { a: +m[1], b: +m[2], c: +m[3] }, { a: EXPECT.testDist[0], b: EXPECT.testDist[1], c: EXPECT.testDist[2] });
    return { detail: `${m[1]}/${m[2]}/${m[3]}` };
  }, { skip: needBuild, readsArtifact: true });
  step("A4", "active", "dist-compatibility legacy mode", [path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "dist"], (out, s) => {
    const j = freshJson(path.join(W34, "legacy-dist.json"), s);
    artifactSha("dist mode", j.artifact?.sha256);
    if (!j.ok) throw new Error("dist legacy runner reported failure");
    const a = j.accounting || {};
    if (!(a.executed === EXPECT.dist.executed && a.passed + a.declaredDivergences === EXPECT.dist.passedPlusDeclared && a.failed === EXPECT.dist.failed && a.skipped === EXPECT.dist.skipped)) throw new Error(`dist accounting ${JSON.stringify(a)} ≠ ${JSON.stringify(EXPECT.dist)}`);
    if (a.declaredDivergences && ART.canonical) throw new Error("declared divergences reported for the canonical artifact");
    const eq = Object.values(j.activeEquivalents?.results || {});
    if (eq.length !== EXPECT.equivalents || !eq.every((v) => v.ok)) throw new Error(`Track A equivalents ${eq.filter((v) => v.ok).length}/${eq.length}, expected ${EXPECT.equivalents}`);
    const want = ["test", "test-t3", "test-t4", "test-t5", "test-t2c"];
    for (const w of want) if (!j.suites.find((x) => x.suite === w && x.ok)) throw new Error(`suite missing or failed: ${w}`);
    if (j.suites.length !== want.length) throw new Error(`unexpected number of suites: ${j.suites.length}`);
    return { detail: `${a.passed} passed + ${a.declaredDivergences} declared divergence / ${a.failed} failed / ${a.skipped} skipped, equivalents ${eq.length}/${eq.length}`, accounting: a, declaredDivergences: j.declaredDivergences };
  }, { skip: needBuild, readsArtifact: true });
  step("A5", "active", "functional regression (generated artifact)", [path.join(ROOT, "alat-uji", "mcfitur34", "test-regression.mjs")], (out, s) => {
    const j = freshJson(path.join(W34, "regression-results.json"), s);
    artifactSha("regression", j.artifact?.sha256);
    same("regression", j.summary, EXPECT.regression);
    const net = j.results.reduce((a, r) => a + (r.metrics?.unexpectedNetwork || 0), 0);
    if (net) throw new Error(`unexpected network access: ${net}`);
    if (j.unhandledRejections) throw new Error(`unhandled rejections: ${j.unhandledRejections}`);
    // MCFITUR-36 focused polling verification (mandatory part of A5): fresh, complete, passing evidence for THIS artifact
    const pj = freshJson(path.join(ROOT, "alat-uji", "mcfitur36", "work", "polling-results.json"), s);
    const perr = pollingEvidenceErrors(pj, { runId: RUN_ID, artifactSha256: ART.sha256, expect: POLLING_EXPECT });
    if (perr.length) throw new Error("MCFITUR-36 polling evidence rejected: " + perr.join("; "));
    if (!j.results.some((r) => r.id === "FE-visibility-polling" && r.ok)) throw new Error("scenario FE-visibility-polling missing or failed");
    return { detail: `${j.summary.passed}/${j.summary.scenarios} scenarios, ${j.summary.checks} checks, unexpected network 0; MCFITUR-36 polling ${pj.summary.pass}/${pj.summary.scenarios} scenarios, ${pj.summary.checks} checks, mutants ${pj.mutation.killed}/${pj.mutation.total}`, summary: { ...j.summary, polling: { ...pj.summary, mutantsKilled: pj.mutation.killed, mutants: pj.mutation.total } } };
  }, { skip: needBuild, readsArtifact: true });
  step("A6", "active", "resource regression", [path.join(ROOT, "alat-uji", "mcfitur34", "test-resources.mjs")], (out, s) => {
    const j = freshJson(path.join(W34, "resource-results.json"), s);
    artifactSha("resources", j.artifact?.sha256);
    same("resources", j.summary, EXPECT.resources);
    const net = j.rows.reduce((a, r) => a + (r.unexpectedNetwork || 0), 0);
    if (net) throw new Error(`unexpected network access: ${net}`);
    return { detail: `${j.summary.assertions} assertions (${j.summary.exact} exact, ${j.summary.budget} budget, ${j.summary.characterized} characterized), improved ${j.summary.improved}`, summary: j.summary };
  }, { skip: needBuild, readsArtifact: true });
  step("A7", "active", "known-issue characterization", [path.join(ROOT, "alat-uji", "mcfitur34", "test-known-issues.mjs")], (out, s) => {
    const j = freshJson(path.join(W34, "known-issue-results.json"), s);
    artifactSha("known issues", j.artifact?.sha256);
    same("known-issues", j.summary, EXPECT.knownIssues);
    return { detail: `${j.summary.reproduced}/${j.summary.entries} KNOWN ISSUE REPRODUCED (not correctness passes; ${j.summary.partiallyMitigated} partially mitigated), ${j.summary.resolvedVerified} RESOLVED — VERIFIED, ${j.summary.resolvedPendingBrowser} RESOLVED — SIMULATION VERIFIED (BROWSER PENDING)`, summary: j.summary };
  }, { skip: needBuild, readsArtifact: true });
  step("A8", "active", "original negative-path verification", [path.join(ROOT, "alat-uji", "mcfitur34", "test-negative.mjs"), "--only", "original"], (out, s) => {
    const j = freshJson(path.join(W34, "negative-results-original.json"), s);
    same("negative", j.summary, EXPECT.negative);
    return { detail: `${j.summary.passed}/${j.summary.cases} original cases`, summary: j.summary };
  }, { skip: quickSkip || needBuild, readsArtifact: true });
  step("A9", "active", "transition tests (Engineering Gate)", [path.join(ROOT, "scripts", "tests", "transition.test.mjs")], pf("transition", EXPECT.transition), { skip: quickSkip || needBuild, readsArtifact: true });
  step("A10", "active", "MCFITUR-35A notification integrity (focused correctness + exact resources)", [path.join(ROOT, "alat-uji", "mcfitur35a", "test-notif-integrity.mjs")], (out, s) => {
    const j = freshJson(path.join(ROOT, "alat-uji", "mcfitur35a", "work", "notif-integrity-results.json"), s);
    if (!ART) throw new Error("no artifact identity recorded (A1 failed)");
    const errs = notifIntegrityEvidenceErrors(j, { runId: RUN_ID, artifactSha256: ART.sha256, expect: EXPECT.notifIntegrity });
    if (errs.length) throw new Error("MCFITUR-35A evidence rejected: " + errs.join("; "));
    const rel = spawnSync(process.execPath, [path.join(ROOT, "alat-uji", "mcfitur35a", "rel01-read-integrity.mjs")], { cwd: ROOT, env, encoding: "utf8", maxBuffer: 512 * 1024 * 1024, timeout: 30 * 60e3 });
    const relErrors = rel01EvidenceErrors(rel, RUN_ID, ART.sha256);
    if (relErrors.length) throw new Error("REL-01 evidence rejected: " + relErrors.join("; "));
    return { detail: `${j.summary.pass}/${j.summary.scenarios} scenarios, ${j.summary.checks} checks, ${j.resources.assertions} resource assertions; REL-01 26/26`, summary: { ...j.summary, resourceAssertions: j.resources.assertions, rel01: { scenarios: 26, pass: 26, failures: 0, artifactSha256: ART.sha256 } } };
  }, { skip: needBuild, readsArtifact: true });
  step("A11", "active", "MCFITUR-36-P0A runtime configuration integrity (MC_ALERT_EMAILS recipients, authorization, equivalence, mutants)", [path.join(ROOT, "alat-uji", "mcfitur36p0a", "test-alert-recipients.mjs")], (out, s) => {
    const j = freshJson(path.join(ROOT, "alat-uji", "mcfitur36p0a", "work", "runtime-config-results.json"), s);
    if (!ART) throw new Error("no artifact identity recorded (A1 failed)");
    const errs = runtimeConfigEvidenceErrors(j, { runId: RUN_ID, artifactSha256: ART.sha256, expect: EXPECT.runtimeConfig });
    if (errs.length) throw new Error("MCFITUR-36-P0A evidence rejected: " + errs.join("; "));
    return { detail: `${j.summary.pass}/${j.summary.scenarios} scenarios, ${j.summary.checks} checks, mutants killed ${j.mutation.killed}/${j.mutation.total}`, summary: { ...j.summary, mutantsKilled: j.mutation.killed, mutants: j.mutation.total } };
  }, { skip: needBuild, readsArtifact: true });
}

// ============================================================ release policy
if (RUN_P) {
  console.log("-- Release policy");
  if (SOURCE_OF_TRUTH.active) {
    // explicit classification, never a PASS: P1 is not run and is not counted as a passed step
    steps.push({ id: POLICY_STEP, track: "policy", name: "pre-activation identity gate", status: STEP_STATUS.NOT_APPLICABLE, reason: POLICY_STEP_NOT_APPLICABLE_REASON });
    console.log(`NOT APPLICABLE  ${POLICY_STEP}  pre-activation identity gate — ${POLICY_STEP_NOT_APPLICABLE_REASON}`);
  } else {
    const g = withGzipAdapter("policy-bridge");
    step("P1", "policy", "pre-activation identity gate (generated artifact == MCFITUR-31; MCFITUR-32 identity mode + bridge)", [path.join(ROOT, "scripts", "verify-artifact.mjs"), "--bridge"], (out) => {
      const r = pf("identity", EXPECT.policyIdentity)(out);
      const gz = verifyGzipProvenance(readGzipLog(g.log), { expected: EXPECT.bridgeHistoricalGzip, runId: RUN_ID });
      if (gz.errs.length) throw new Error("gzip adapter: " + gz.errs.join("; "));
      return { detail: `${r.detail} (release policy until G5)`, gzip: gz.summary };
    }, { skip: RUN_A && !ART ? "build failed" : undefined, extraEnv: g.env, readsArtifact: true });
  }
}

const after = fingerprint();
const inputsUnchanged = before.digest === after.digest && before.count === after.count;
if (!inputsUnchanged) console.log("FAIL     harness inputs changed during the run (historical artifacts, src/, scripts/ or alat-uji sources)");
const isolationErrors = steps.filter((s) => s.track === "active" && s.gzipAdapter).map((s) => `${s.id} ran with the gzip adapter in NODE_OPTIONS`);
for (const e of isolationErrors) console.log("FAIL     " + e);
const failed = steps.filter((s) => s.status === STEP_STATUS.FAIL);
const notRun = steps.filter((s) => s.status === STEP_STATUS.NOT_RUN);
const passed = steps.filter((s) => s.status === STEP_STATUS.PASS);
const notApplicable = steps.filter((s) => s.status === STEP_STATUS.NOT_APPLICABLE);
// policy check: the full gate is evaluated by the shared rule set; partial runs (one track or --quick) may never mark a
// step NOT APPLICABLE except P1 under the activated policy, and never record P1 as PASS under the activated policy
const policyErrors = (() => {
  if (RUN_P && !QUICK) return evaluateGateSteps(steps, { active: SOURCE_OF_TRUTH.active });
  const errs = [];
  const badNa = notApplicable.filter((s) => !(s.id === POLICY_STEP && SOURCE_OF_TRUTH.active)).map((s) => s.id);
  if (badNa.length) errs.push(`NOT APPLICABLE is allowed only for ${POLICY_STEP} under the activated policy: ${badNa.join(", ")}`);
  if (SOURCE_OF_TRUTH.active && steps.some((s) => s.id === POLICY_STEP && s.status === STEP_STATUS.PASS)) errs.push(`${POLICY_STEP} recorded as PASS under the activated policy`);
  return errs;
})();
for (const e of policyErrors) console.log("FAIL     policy: " + e);
const endState = sourceState();
const report = {
  runId: RUN_ID, track: TRACK, mode: QUICK ? "quick" : "full", node: process.version, platform: process.platform, wallClock: new Date().toISOString(), durationMs: Math.round(performance.now() - t0),
  sourceOfTruth: { active: SOURCE_OF_TRUTH.active, authoritative: SOURCE_OF_TRUTH.authoritative },
  sourceState: state, artifact: ART, inputsUnchanged, inputFiles: before.count, isolationErrors, steps,
  summary: { pass: passed.length, fail: failed.length, notRun: notRun.length, notApplicable: notApplicable.length }, policyErrors,
  ok: failed.length === 0 && inputsUnchanged && !isolationErrors.length && (QUICK || notRun.length === 0) && endState.commit === state.commit && policyErrors.length === 0,
};
if (endState.commit !== state.commit) console.log("FAIL     HEAD changed during the run");
fs.mkdirSync(W34, { recursive: true });
fs.writeFileSync(path.join(W34, "verify-all.json"), JSON.stringify(report, null, 1));
console.log(`\n${report.ok ? "PASS" : "FAIL"}  track ${TRACK}: ${passed.length} PASS, ${failed.length} FAIL, ${notRun.length} NOT RUN, ${notApplicable.length} NOT APPLICABLE —${(report.durationMs / 1000).toFixed(1)} s${QUICK ? "  [QUICK MODE: not a gate]" : ""} → alat-uji/mcfitur34/work/verify-all.json`);
process.exit(report.ok ? 0 : 1);
