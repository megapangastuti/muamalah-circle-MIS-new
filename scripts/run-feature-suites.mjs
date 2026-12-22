// REC-02A — mandatory feature regression suites (CI step after the Engineering Gate; owner decision 2026-12-15).
//
// usage (any working directory):  node scripts/run-feature-suites.mjs      (= npm run test:features)
//
// Runs an EXPLICIT inventory of focused feature suites (no directory discovery) sequentially with the current Node
// binary, against the generated artifact of the preceding successful `node scripts/verify-all.mjs --track all` run.
// It never builds: the artifact must already exist and is checked first (fail closed):
//   - alat-uji/mcfitur34/work/verify-all.json: full mode, track all, ok, 0 FAIL / 0 NOT RUN, artifact identity recorded;
//   - dist/worker.js sha256/size = the identity recorded by that run;
//   - dist/worker.js.provenance.json valid for those bytes and for the CURRENT src/legacy fragments (not stale).
// After every suite the artifact and its provenance must be byte-identical to the checked identity.
// A suite fails on: missing file, spawn error, timeout, termination by a signal, or a non-zero exit code. Every suite runs
// (no early stop, no retry, no skip); the exit code is 1 if any suite or precondition fails. Suite output is passed
// through unchanged. Not part of the 15-stage Engineering Gate contract (scripts/source-policy.mjs MANDATORY_STEPS).
//
// Coverage note: alat-uji/rec01/test-volunteer-report.mjs and alat-uji/rec01/test-listener-lifecycle.mjs are not listed:
// both already run inside the mandatory gate (A4 → alat-uji/mcfitur34/active-equivalents.mjs: AE-CLIENT-PATCHES via
// rec01-vrep-behavior.mjs, AE-POLLING-LIFECYCLE via MC46_LISTENER_HARNESS).
// Node.js built-in modules only.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { sourceIdentity, readProvenance, validateProvenance, provenancePath } from "./source-policy.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SUITES = Object.freeze([
  "alat-uji/rec02a/test-attendance-sessions.mjs",
  "alat-uji/rec02a/test-qr-decoder.mjs",
  "alat-uji/mcfitur44/test-feedback-ui.mjs",
  "alat-uji/mcfitur45/test-struktur-per-proyek.mjs",
  "alat-uji/mcfitur46/test-sppa-kalender.mjs",
  "alat-uji/mcfitur47/test-lembar-kerja-relawan.mjs",
  "alat-uji/mcfitur48/test-drive-proyek.mjs",
  "alat-uji/mcfitur49/test-peserta-rapat-proyek.mjs",
  "alat-uji/mcfitur50/test-rapat-proyek-relawan.mjs",
  "alat-uji/mcfitur51/test-tab-event.mjs",
  "alat-uji/mcfitur52/test-tiket-aturan.mjs",
  "alat-uji/mcfitur56/test-salin-event.mjs",
  "alat-uji/mcfitur57/test-auto-akun-notion.mjs",
  "alat-uji/mcfitur58/test-kalender-konten.mjs",
  "alat-uji/rec01/test-sppa-submit.mjs",
  "alat-uji/rec01/test-sppa-backend.mjs",
  "alat-uji/rec01/test-mc52-prerequisite-read.mjs",
  // SEC-04 (owner approval 16-12-2026, "Setuju keduanya"): 18th mandatory suite — docs/SEC-04-STALE-SESSION-IDENTITY.md
  "alat-uji/sec04/test-stale-session-identity.mjs",
  // MCFITUR-59 AP-D (owner approval 16-12-2026, PR #83 correction batch): 19th mandatory suite — content assignment,
  // delete/restore boundaries, stale-session assignment refusal, /api/me compatibility, Repliz removal
  "alat-uji/mcfitur59/test-konten-assign.mjs",
  // SEC-05 (owner authorization 16-12-2026, PR #84): 20th mandatory suite — access list unreadable: writes and
  // Koordinator-level requests fail closed (503) — docs/SEC-05-ACCESS-LIST-FAIL-CLOSED.md
  "alat-uji/sec05/test-access-list-fail-closed.mjs",
  // MCFITUR-61 AP-D (owner approval 17-12-2026 in the session, "ya semua", PR #87): 21st mandatory suite — standard
  // notulensi format, invitation number, prefilled attendance — docs/MCFITUR-61-FORMAT-NOTULENSI.md
  "alat-uji/mcfitur61/test-format-notulensi.mjs",
  // MCFITUR-62 AP-D (owner approval 17-12-2026 in the session: the owner accepted every recommended option): 22nd
  // mandatory suite — notulensi read/written on the website, notulen appointment, photo upload —
  // docs/MCFITUR-62-NOTULENSI-WEBSITE.md
  "alat-uji/mcfitur62/test-notulensi-web.mjs",
  // CI-04B (owner approval 20-12-2026, CI-04A assessment): 23rd–28th mandatory suites — recently integrated features and
  // the published-projects public endpoint / MOD-01C module, previously run by no CI job.
  // MCFITUR-64: Kalender & Konten Sosmed menu placement per role (runs with --mutants, see SUITE_ARGS)
  "alat-uji/mcfitur64/test-menu-konten.mjs",
  // MCFITUR-65: re-ticked content assignees notified again, "Mati" e-mail text (runs with --mutants, see SUITE_ARGS)
  "alat-uji/mcfitur65/test-notifikasi.mjs",
  // MCFITUR-47 revision 5: Rapot & Apresiasi only for Koordinator; slim leaderboard rows for every other role
  "alat-uji/mcfitur47/test-rapot-peringkat.mjs",
  // MCFITUR-43: daily check-in / check-out popup
  "alat-uji/mcfitur43/test-checkin-popup.mjs",
  // published projects: GET /api/public/landing behaviour, public field allowlist, cache (built artifact)
  "alat-uji/published-projects/test-landing-projection.mjs",
  // MOD-01C: the extracted projection module src/legacy/24-published-projects-projection.js, called directly
  "alat-uji/published-projects/test-project-landing-items.mjs",
  // SEC-06A: authorization evidence freshness and fail-closed behavior.
  "alat-uji/sec06/test-access-list-freshness.mjs",
  // SEC-06A (owner approval 20-12-2026): dispatcher 401/503 and handler 403 layers, freshness boundaries and session
  // recovery on the intact Worker fetch interface.
  "alat-uji/sec06/test-authorization-layers.mjs",
]);
// Extra arguments for a registered suite. "--mutants" runs the suite's normal checks AND its mutation checks in the same
// process, so each suite still runs exactly once. Keys must be registered suites.
export const SUITE_ARGS = Object.freeze({
  "alat-uji/mcfitur64/test-menu-konten.mjs": Object.freeze(["--mutants"]),
  "alat-uji/mcfitur65/test-notifikasi.mjs": Object.freeze(["--mutants"]),
});
export const SUITE_TIMEOUT_MS = 20 * 60e3;
// environment overrides that would point a suite at another artifact or registry (same list verify-all clears)
export const CLEARED_ENV = ["MC34_DIST", "MC34_RESOURCE_BASELINE", "MC34_KNOWN_ISSUES", "MC34_GZIP_LOG", "MC34_GZIP_CONTEXT", "MC34_LEGACY_REGISTRY", "MC34_PROVENANCE", "MC34_SUITE", "MC36_MUTANT", "MC36_POLLING_OUT"];

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

// ---------- artifact identity ----------
export function artifactIdentity(root) {
  const dist = path.join(root, "dist", "worker.js"), prov = provenancePath(dist);
  if (!fs.existsSync(dist)) return null;
  const bytes = fs.readFileSync(dist);
  return { bytes, sha256: sha(bytes), size: bytes.length, provenanceSha256: fs.existsSync(prov) ? sha(fs.readFileSync(prov)) : null };
}

// Preconditions. Returns { errors: [...], identity }. Never builds, never writes.
export function checkArtifact(root, { readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8")), identity = artifactIdentity, provenance = readProvenance, source = sourceIdentity } = {}) {
  const errors = [], reportFile = path.join(root, "alat-uji", "mcfitur34", "work", "verify-all.json");
  let report = null;
  try { report = readJson(reportFile); } catch (e) { errors.push(`verify-all report unreadable or missing (${path.relative(root, reportFile)}): run node scripts/verify-all.mjs --track all first — ${e.message}`); }
  if (report) {
    if (report.ok !== true) errors.push("verify-all report is not a successful run (ok !== true)");
    if (report.mode !== "full" || report.track !== "all") errors.push(`verify-all report is ${report.mode}/${report.track}, full/all required`);
    if (!report.summary || report.summary.fail !== 0 || report.summary.notRun !== 0) errors.push("verify-all report has failed or not-run steps");
    if (!report.artifact || !/^[0-9a-f]{64}$/.test(String(report.artifact.sha256 || ""))) errors.push("verify-all report records no artifact identity");
  }
  const id = identity(root);
  if (!id) errors.push("generated artifact dist/worker.js missing (this runner never builds)");
  else if (report && report.artifact) {
    if (id.sha256 !== report.artifact.sha256 || id.size !== report.artifact.bytes) errors.push(`dist/worker.js ${id.sha256.slice(0, 12)}…/${id.size} ≠ artifact verified by verify-all ${String(report.artifact.sha256).slice(0, 12)}…/${report.artifact.bytes} (stale or substituted)`);
    if (report.artifact.provenanceSha256 && id.provenanceSha256 !== report.artifact.provenanceSha256) errors.push("provenance record differs from the one verified by verify-all");
  }
  if (id) {
    const p = provenance(path.join(root, "dist", "worker.js"));
    if (p.error) errors.push(p.error);
    else {
      let src = null;
      try { src = source(path.join(root, "src", "legacy")); } catch (e) { errors.push("current source identity unreadable: " + e.message); }
      if (src) for (const e of validateProvenance(p.record, id.bytes, src)) errors.push(e);
    }
  }
  return { errors, identity: id };
}

// ---------- suite execution ----------
// One result per suite: { suite, ok, reason }. Classification is fail-closed: only a clean exit 0 without error/signal
// passes.
export function classify(suite, r) {
  if (!r) return { suite, ok: false, reason: "no process result" };
  if (r.error) return { suite, ok: false, reason: `spawn error: ${r.error.code || r.error.message}` };
  if (r.signal) return { suite, ok: false, reason: `terminated by signal ${r.signal}` };
  if (r.status !== 0) return { suite, ok: false, reason: `exit code ${r.status}` };
  return { suite, ok: true, reason: "exit 0" };
}

export function runSuites(suites, { root = ROOT, exists = fs.existsSync, spawn = spawnSync, env = process.env, log = console.log, afterEach = () => null, args = SUITE_ARGS } = {}) {
  if (!Array.isArray(suites) || !suites.length) throw new Error("empty suite inventory");
  const childEnv = { ...env };
  for (const k of CLEARED_ENV) delete childEnv[k];
  const results = [];
  for (const suite of suites) {
    const file = path.join(root, suite);
    const extra = Object.hasOwn(args, suite) ? args[suite] : [];
    log(`\n=== ${suite}${extra.length ? " " + extra.join(" ") : ""}`);
    if (!exists(file)) { results.push({ suite, ok: false, reason: "suite file missing" }); log(`FAIL  ${suite}: suite file missing`); continue; }
    const res = classify(suite, spawn(process.execPath, [file, ...extra], { cwd: root, env: childEnv, stdio: "inherit", timeout: SUITE_TIMEOUT_MS }));
    const drift = afterEach(suite);
    if (drift) { res.ok = false; res.reason += `; ${drift}`; }
    results.push(res);
    log(`${res.ok ? "PASS" : "FAIL"}  ${suite}: ${res.reason}`);
  }
  return results;
}

export function summarize(results, preErrors = []) {
  const failed = results.filter((r) => !r.ok);
  return { ok: preErrors.length === 0 && results.length > 0 && failed.length === 0, passed: results.length - failed.length, failed: failed.length, total: results.length, preErrors };
}

function main() {
  console.log(`feature suites: ${SUITES.length} (explicit inventory), node ${process.version}`);
  const pre = checkArtifact(ROOT);
  if (pre.errors.length) {
    for (const e of pre.errors) console.log("FAIL  precondition: " + e);
    console.log(`\nFAIL  feature suites not run: ${pre.errors.length} precondition error(s)`);
    process.exit(1);
  }
  console.log(`artifact dist/worker.js ${pre.identity.sha256} (${pre.identity.size} bytes), verified by verify-all, provenance fresh`);
  const afterEach = () => {
    const now = artifactIdentity(ROOT);
    return !now || now.sha256 !== pre.identity.sha256 || now.provenanceSha256 !== pre.identity.provenanceSha256 ? "artifact or provenance changed during the suite" : null;
  };
  const results = runSuites(SUITES, { afterEach });
  const s = summarize(results);
  console.log("\n--- feature suite summary");
  for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.suite}  (${r.reason})`);
  console.log(`\n${s.ok ? "PASS" : "FAIL"}  feature suites: ${s.passed} PASS, ${s.failed} FAIL of ${s.total}`);
  process.exit(s.ok ? 0 : 1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (e) { console.error("FAIL  feature suite runner error: " + (e && e.stack || e)); process.exit(1); }
}
