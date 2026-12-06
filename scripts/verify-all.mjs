// MCFITUR-34 — unified verification runner (Node built-ins only).
//
//   node scripts/verify-all.mjs            full gate (all steps below)
//   node scripts/verify-all.mjs --quick    developer loop: OMITS step 5 (historical legacy mode, 7 suites) and step 10
//                                          (negative-path verification). Never a gate; the summary says QUICK MODE.
//
// Steps (one shared run id, build once):
//   1 build dist/worker.js (scripts/build.mjs) — must equal the canonical identity (1,362,976 bytes, sha256 6ef74713…)
//   2 identity + hash bridge (scripts/verify-artifact.mjs --bridge, 34 checks)
//   3 identity negative paths (scripts/tests/identity-build.test.mjs, 27 checks)
//   4 generated-artifact smoke test (alat-uji/mcfitur31/test-dist.mjs, 31 checks)
//   5 historical legacy mode (7 unchanged suites, 666/0/23)
//   6 dist-compatibility legacy mode (5 mixed suites through the dist-provider shim, 567/0/20)
//   7 functional regression on the generated artifact (test-regression.mjs)
//   8 resource regression (test-resources.mjs)
//   9 known-issue characterization (test-known-issues.mjs)
//  10 negative-path verification (test-negative.mjs)
// A step FAILS on a non-zero exit, a missing/stale/invalid result file (run id or mtime), counts different from EXPECT,
// or unexpected network access. Repository inputs of the harness are fingerprinted before and after (no hash printed).
//
// Cross-platform historical builds: step 2 runs with the gzip OS-byte compatibility adapter added to NODE_OPTIONS (the
// bridge spawns the unchanged build.js from scripts/verify-artifact.mjs, which is not modified); steps 5, 6 and 10 load
// the adapter explicitly in their historical build processes only. Steps 1, 3, 4, 7, 8 and 9 run without it. The adapter
// changes only the gzip OS byte (3 -> 10) of the historical build.js Fn compression (alat-uji/mcfitur34/gzip-os-adapter.mjs).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { verifyGzipProvenance, readGzipLog } from "../alat-uji/mcfitur34/gzip-os-adapter.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W34 = path.join(ROOT, "alat-uji", "mcfitur34", "work");
const QUICK = process.argv.includes("--quick");
const RUN_ID = `${new Date().toISOString().replace(/[:.]/g, "")}-${process.pid}`;
const CANON = { bytes: 1362976, sha256: "6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0" };
// Expected counts. A change here is a reviewed change (never automatic).
const EXPECT = {
  bridge: [34, 0], identityNeg: [27, 0], testDist: [31, 0, 0],
  historical: [666, 0, 23], dist: [567, 0, 20],
  regression: { scenarios: 33, failed: 0, checks: 119, checksFailed: 0, exact: 31, instrumented: 1, frontend: 1 },
  resources: { scenarios: 31, assertions: 101, exact: 14, budget: 58, characterized: 29, failed: 0, reviewRequired: 0 },
  knownIssues: { entries: 10, reproduced: 10, reviewRequired: 0, failed: 0 },
  negative: { cases: 30, failed: 0, adapterCases: 13, adapterFailed: 0 },
  bridgeHistoricalGzip: 1, // build.js runs once in the bridge -> exactly one historical Fn compression through the adapter
};
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const env = { ...process.env, MC34_RUN_ID: RUN_ID };
delete env.MC34_DIST; delete env.MC34_RESOURCE_BASELINE; delete env.MC34_KNOWN_ISSUES; delete env.MC34_GZIP_LOG; delete env.MC34_GZIP_CONTEXT;
const GZIP_IMPORT = "--import=" + pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur34", "gzip-os-adapter.mjs")).href + "?install"; // file URL: no spaces
const GZIP_DIR = path.join(W34, "gzip-provenance", RUN_ID); // run-specific, git-ignored
const withGzipAdapter = (context) => {
  const log = path.join(GZIP_DIR, context + ".jsonl");
  const prev = (process.env.NODE_OPTIONS || "").trim(); // existing NODE_OPTIONS are kept; the import is never added twice
  return { log, env: { NODE_OPTIONS: prev.includes(GZIP_IMPORT) ? prev : [prev, GZIP_IMPORT].filter(Boolean).join(" "), MC34_GZIP_LOG: log, MC34_GZIP_CONTEXT: context } };
};

// fingerprint of harness inputs that no step may modify (historical artifacts, legacy suites, MCFITUR-33/34 sources, src/)
function fingerprint() {
  const h = crypto.createHash("sha256"), files = [];
  const walk = (d) => { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== "work" && e.name !== "node_modules") walk(p); } else files.push(p); } };
  for (const f of fs.readdirSync(ROOT)) if (/^worker.*\.js$/.test(f)) files.push(path.join(ROOT, f));
  ["src", "alat-uji/mcfitur31", "alat-uji/mcfitur33", "alat-uji/mcfitur34", "scripts"].forEach((d) => walk(path.join(ROOT, d)));
  files.sort().forEach((f) => h.update(path.relative(ROOT, f) + "\0" + sha(fs.readFileSync(f)) + "\n"));
  return { count: files.length, digest: h.digest("hex") };
}

const steps = [];
function step(n, name, args, check, { skip, extraEnv } = {}) {
  if (skip) { steps.push({ n, name, status: "NOT RUN", reason: skip }); console.log(`NOT RUN  ${String(n).padStart(2)} ${name} — ${skip}`); return; }
  const startedAt = Date.now() - 1, t = performance.now();
  const r = spawnSync(process.execPath, args, { cwd: ROOT, env: extraEnv ? { ...env, ...extraEnv } : env, encoding: "utf8", maxBuffer: 512 * 1024 * 1024, timeout: 30 * 60e3 });
  const out = (r.stdout || "") + (r.stderr || "");
  const rec = { n, name, command: "node " + args.map((a) => path.isAbsolute(a) ? path.relative(ROOT, a).split(path.sep).join("/") : a).join(" "), exit: r.status, durationMs: Math.round(performance.now() - t), errors: [] };
  if (r.status !== 0) rec.errors.push(`exit code ${r.status}${r.signal ? " (" + r.signal + ")" : ""}`);
  try { Object.assign(rec, check(out, startedAt) || {}); } catch (e) { rec.errors.push(e.message); }
  rec.status = rec.errors.length ? "FAIL" : "PASS";
  if (rec.errors.length) rec.outputTail = out.trim().split("\n").slice(-15).join("\n");
  steps.push(rec);
  console.log(`${rec.status.padEnd(8)} ${String(n).padStart(2)} ${name}  (${(rec.durationMs / 1000).toFixed(1)} s)${rec.detail ? "  " + rec.detail : ""}`);
  for (const e of rec.errors) console.log("            ✗ " + e);
  if (rec.errors.length) console.log(rec.outputTail.split("\n").map((l) => "            | " + l).join("\n"));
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

const t0 = performance.now();
const before = fingerprint();
console.log(`MCFITUR-34 verify-all  run ${RUN_ID}  ${QUICK ? "QUICK MODE (not a gate)" : "FULL"}  node ${process.version}\n`);

step(1, "build dist/worker.js once", [path.join(ROOT, "scripts", "build.mjs")], (out) => {
  const j = JSON.parse(out.slice(out.indexOf("{")));
  const b = fs.readFileSync(path.join(ROOT, "dist", "worker.js"));
  if (b.length !== CANON.bytes || sha(b) !== CANON.sha256 || j.sha256 !== CANON.sha256) throw new Error("generated artifact is not the canonical identity");
  return { detail: `${b.length} bytes, sha256 ${CANON.sha256.slice(0, 12)}… (canonical)` };
});
const buildOk = steps[0].status === "PASS";
const needBuild = buildOk ? undefined : "build failed";
fs.mkdirSync(GZIP_DIR, { recursive: true });
const bridgeGzip = withGzipAdapter("bridge");
step(2, "identity + hash bridge", [path.join(ROOT, "scripts", "verify-artifact.mjs"), "--bridge"], (out) => {
  const m = lastLine(out, /^(\d+) passed, (\d+) failed/);
  same("bridge", { p: +m[1], f: +m[2] }, { p: EXPECT.bridge[0], f: EXPECT.bridge[1] });
  const g = verifyGzipProvenance(readGzipLog(bridgeGzip.log), { expected: EXPECT.bridgeHistoricalGzip, runId: RUN_ID });
  if (g.errs.length) throw new Error("gzip adapter: " + g.errs.join("; "));
  return { detail: `${m[1]}/${+m[1] + +m[2]}; historical gzip OS ${g.summary.originalOs.join("/")} -> 10 (${g.summary.normalized ? "normalized" : "unchanged"})`, gzip: g.summary };
}, { skip: needBuild, extraEnv: bridgeGzip.env });
step(3, "identity negative-path tests", [path.join(ROOT, "scripts", "tests", "identity-build.test.mjs")], (out) => { const m = lastLine(out, /^(\d+) passed, (\d+) failed/); same("identity-neg", { p: +m[1], f: +m[2] }, { p: EXPECT.identityNeg[0], f: EXPECT.identityNeg[1] }); return { detail: `${m[1]}/${+m[1] + +m[2]}` }; });
step(4, "generated-artifact smoke test (test-dist)", [path.join(ROOT, "alat-uji", "mcfitur31", "test-dist.mjs")], (out, s) => {
  const m = lastLine(out, /^(\d+) passed, (\d+) failed, (\d+) skipped/);
  freshJson(path.join(ROOT, "alat-uji", "mcfitur31", "work", "dist-results.json"), s, false);
  same("test-dist", { a: +m[1], b: +m[2], c: +m[3] }, { a: EXPECT.testDist[0], b: EXPECT.testDist[1], c: EXPECT.testDist[2] });
  return { detail: `${m[1]}/${m[2]}/${m[3]}` };
}, { skip: needBuild });
const legacy = (mode) => (out, s) => {
  const j = freshJson(path.join(W34, `legacy-${mode}.json`), s);
  if (!j.ok) throw new Error(`${mode} legacy runner reported failure`);
  const exp = EXPECT[mode];
  if (j.totals.join(",") !== exp.join(",")) throw new Error(`${mode} totals ${j.totals.join("/")} ≠ ${exp.join("/")}`);
  const suites = Object.fromEntries(j.suites.map((x) => [x.suite, x]));
  const want = mode === "historical" ? ["baseline", "test", "test-t3", "test-t4", "test-t5", "test-t2b", "test-t2c"] : ["test", "test-t3", "test-t4", "test-t5", "test-t2c"];
  for (const w of want) if (!suites[w] || !suites[w].ok) throw new Error(`suite missing or failed: ${w}`);
  if (j.suites.length !== want.length) throw new Error(`unexpected number of suites: ${j.suites.length}`);
  return { detail: `${j.totals.join("/")} (passed/failed/skipped), ${want.length} suites`, totals: j.totals };
};
step(5, "historical legacy mode", [path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "historical"], legacy("historical"), { skip: QUICK ? "omitted in --quick" : undefined });
step(6, "dist-compatibility legacy mode", [path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "dist"], legacy("dist"), { skip: needBuild });
step(7, "functional regression (generated artifact)", [path.join(ROOT, "alat-uji", "mcfitur34", "test-regression.mjs")], (out, s) => {
  const j = freshJson(path.join(W34, "regression-results.json"), s);
  if (!j.artifact?.canonical) throw new Error("regression did not run on the canonical generated artifact");
  same("regression", j.summary, EXPECT.regression);
  const net = j.results.reduce((a, r) => a + (r.metrics?.unexpectedNetwork || 0), 0);
  if (net) throw new Error(`unexpected network access: ${net}`);
  if (j.unhandledRejections) throw new Error(`unhandled rejections: ${j.unhandledRejections}`);
  return { detail: `${j.summary.passed}/${j.summary.scenarios} scenarios, ${j.summary.checks} checks`, summary: j.summary };
}, { skip: needBuild });
step(8, "resource regression", [path.join(ROOT, "alat-uji", "mcfitur34", "test-resources.mjs")], (out, s) => {
  const j = freshJson(path.join(W34, "resource-results.json"), s);
  same("resources", j.summary, EXPECT.resources);
  const net = j.rows.reduce((a, r) => a + (r.unexpectedNetwork || 0), 0);
  if (net) throw new Error(`unexpected network access: ${net}`);
  return { detail: `${j.summary.assertions} assertions (${j.summary.exact} exact, ${j.summary.budget} budget, ${j.summary.characterized} characterized), improved ${j.summary.improved}`, summary: j.summary };
}, { skip: needBuild });
step(9, "known-issue characterization", [path.join(ROOT, "alat-uji", "mcfitur34", "test-known-issues.mjs")], (out, s) => {
  const j = freshJson(path.join(W34, "known-issue-results.json"), s);
  same("known-issues", j.summary, EXPECT.knownIssues);
  return { detail: `${j.summary.reproduced}/${j.summary.entries} KNOWN ISSUE REPRODUCED (not correctness passes)`, summary: j.summary };
}, { skip: needBuild });
step(10, "negative-path verification", [path.join(ROOT, "alat-uji", "mcfitur34", "test-negative.mjs")], (out, s) => {
  const j = freshJson(path.join(W34, "negative-results.json"), s);
  same("negative", j.summary, EXPECT.negative);
  return { detail: `${j.summary.passed}/${j.summary.cases} original cases + ${j.summary.adapterPassed}/${j.summary.adapterCases} gzip-adapter cases`, summary: j.summary };
}, { skip: QUICK ? "omitted in --quick" : needBuild });

const after = fingerprint();
const inputsUnchanged = before.digest === after.digest && before.count === after.count;
if (!inputsUnchanged) console.log("FAIL     harness inputs changed during the run (historical artifacts, src/, scripts/ or alat-uji sources)");
const failed = steps.filter((s) => s.status === "FAIL");
const report = { runId: RUN_ID, mode: QUICK ? "quick" : "full", node: process.version, platform: process.platform, wallClock: new Date().toISOString(), durationMs: Math.round(performance.now() - t0), inputsUnchanged, inputFiles: before.count, steps, ok: failed.length === 0 && inputsUnchanged };
fs.mkdirSync(W34, { recursive: true });
fs.writeFileSync(path.join(W34, "verify-all.json"), JSON.stringify(report, null, 1));
console.log(`\n${report.ok ? "PASS" : "FAIL"}  ${steps.filter((s) => s.status === "PASS").length} PASS, ${failed.length} FAIL, ${steps.filter((s) => s.status === "NOT RUN").length} NOT RUN — ${(report.durationMs / 1000).toFixed(1)} s${QUICK ? "  [QUICK MODE: not a gate]" : ""} → alat-uji/mcfitur34/work/verify-all.json`);
process.exit(report.ok ? 0 : 1);
