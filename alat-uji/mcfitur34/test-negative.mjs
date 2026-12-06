// MCFITUR-34 — negative-path verification: proves that the MCFITUR-34 checks actually FAIL (non-zero exit, explicit
// message) when they should. Every manipulated input lives in a temporary directory; dist/, src/, build.js, the legacy
// suites, the baselines and the registries in the repository are never modified.
//
// usage: node alat-uji/mcfitur34/test-negative.mjs        (requires dist/worker.js = canonical generated artifact)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { verifyProvenance, readSuiteResult } from "./run-legacy.mjs";
const HT_ANCHOR = "  Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0 };"; // same anchor as lib.mjs ANCHORS.Ht (lib is not imported here: it installs the test clock)

const t0 = performance.now();
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const DIST = path.join(ROOT, "dist", "worker.js");
if (!fs.existsSync(DIST)) { console.error("FAIL  dist/worker.js missing — run node scripts/build.mjs first"); process.exit(1); }
const BYTES = fs.readFileSync(DIST);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const T = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur34-neg-"));
process.on("exit", () => fs.rmSync(T, { recursive: true, force: true }));
const PROVIDER = pathToFileURL(path.join(HERE, "dist-provider.mjs")).href;
const BUILD_JS = path.join(ROOT, "alat-uji", "mcfitur31", "build.js");
const node = (args, env = {}, cwd = ROOT) => {
  const r = spawnSync(process.execPath, args, { cwd, env: { ...process.env, ...env }, encoding: "utf8", maxBuffer: 128 * 1024 * 1024, timeout: 10 * 60e3 });
  return { code: r.status, out: (r.stdout || "") + (r.stderr || "") };
};
const tmpFile = (name, content) => { const p = path.join(T, name); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content); return p; };
const replaceOnce = (buf, a, b) => { const s = buf.toString("utf8"); if (s.split(a).length !== 2) throw new Error("manipulation anchor not unique: " + a); return Buffer.from(s.replace(a, b)); };
const cases = [];
const expect = (id, group, description, ok, evidence) => { cases.push({ id, group, description, ok: !!ok, evidence: String(evidence).slice(0, 300) }); console.log(`${ok ? "PASS" : "FAIL"}  ${id.padEnd(5)} ${description}${ok ? "" : "\n      evidence: " + String(evidence).slice(0, 400)}`); };
const last = (s, re) => (s.split("\n").filter((l) => re.test(l)).pop() || s.trim().split("\n").pop() || "").trim();

// ------------------------------------------------------------------ artifact / shim
{
  const missing = path.join(T, "does-not-exist.js");
  let r = node([path.join(HERE, "test-regression.mjs")], { MC34_DIST: missing });
  expect("N01", "artifact", "regression suite with a missing artifact exits non-zero", r.code !== 0 && /not found|missing|ENOENT/i.test(r.out), last(r.out, /missing|not found|ENOENT/i));
  r = node([path.join(HERE, "run-legacy.mjs"), "--mode", "dist", "--dist", missing, "--suites", "test-t3"]);
  expect("N02", "artifact", "dist-compatibility runner with a missing artifact exits non-zero", r.code !== 0 && /generated artifact missing/.test(r.out), last(r.out, /missing/));
  r = node(["--import", PROVIDER, "-e", "1"], { MC34_DIST: missing, MC34_PROVENANCE: path.join(T, "p0.jsonl") });
  expect("N03", "shim", "dist-provider refuses to install without the artifact (no silent fallback)", r.code !== 0 && /\[mc34 dist-provider\] generated artifact not found/.test(r.out), last(r.out, /dist-provider/));
  r = node(["--import", PROVIDER, "-e", "1"], { MC34_DIST: DIST, MC34_PROVENANCE: "" });
  expect("N04", "shim", "dist-provider refuses to install without a provenance log", r.code !== 0 && /MC34_PROVENANCE is not set/.test(r.out), last(r.out, /dist-provider/));
}
{
  // option / source-path inventory, historical variant stays historical, synthetic artifact is selected
  const synthetic = tmpFile("synthetic.js", Buffer.concat([BYTES, Buffer.from("\n// mc34 synthetic marker\n")]));
  const prov = path.join(T, "p1.jsonl");
  const probe = tmpFile("probe-shim.cjs", `
const B = require(${JSON.stringify(BUILD_JS)});
const path = require("path"), out = (n) => path.join(${JSON.stringify(T)}, n);
const res = {};
const tryB = (k, f) => { try { const r = f(); res[k] = { ok: true, sha256: r.sha256, stage: r.stage, bytes: r.bytes }; } catch (e) { res[k] = { ok: false, error: e.message }; } };
tryB("unknownOption", () => B.build(undefined, out("a.js"), { foo: true }));
tryB("ambiguous", () => B.build(undefined, out("b.js"), { noT2b: true, noT2c: true }));
tryB("falseFlag", () => B.build(undefined, out("c.js"), { noT2b: false }));
tryB("otherSource", () => B.build(${JSON.stringify(path.join(ROOT, "worker-v2-MCFITUR-31.js"))}, out("d.js")));
tryB("variantT5", () => B.build(undefined, out("e.js"), { noT2b: true }));
tryB("default", () => B.build(undefined, out("f.js")));
console.log("RESULT " + JSON.stringify(res));
`);
  const r = node(["--import", PROVIDER, probe], { MC34_DIST: synthetic, MC34_PROVENANCE: prov, MC34_SUITE: "negative" });
  const res = JSON.parse((r.out.match(/^RESULT (.*)$/m) || [, "{}"])[1]);
  const log = fs.existsSync(prov) ? fs.readFileSync(prov, "utf8").trim().split("\n").map((l) => JSON.parse(l)) : [];
  const rej = (k) => res[k] && !res[k].ok && /\[mc34 dist-provider\] (unsupported|unexpected)/.test(res[k].error);
  expect("N05", "shim", "unknown build option rejected", rej("unknownOption"), JSON.stringify(res.unknownOption));
  expect("N06", "shim", "ambiguous option combination rejected", rej("ambiguous"), JSON.stringify(res.ambiguous));
  expect("N07", "shim", "variant flag set to false rejected (not silently treated as default)", rej("falseFlag"), JSON.stringify(res.falseFlag));
  expect("N08", "shim", "unexpected source path rejected", rej("otherSource"), JSON.stringify(res.otherSource));
  expect("N09", "shim", "historical variant { noT2b: true } stays historical (accepted T5 52c357dc…, provider historical)", res.variantT5?.ok && res.variantT5.sha256.startsWith("52c357dc") && log.some((e) => e.provider === "historical" && e.sha256 === res.variantT5.sha256), JSON.stringify(res.variantT5));
  expect("N10", "shim", "distinguishable synthetic artifact is what the default build returns (sha of the synthetic bytes, stage not fabricated)", res.default?.ok && res.default.sha256 === sha(fs.readFileSync(synthetic)) && res.default.sha256 !== sha(BYTES) && res.default.stage === "T2c" && log.some((e) => e.provider === "generated" && e.sha256 === sha(fs.readFileSync(synthetic))), JSON.stringify(res.default));
  const hdr = tmpFile("other-header.js", Buffer.concat([Buffer.from("/* some other header */\n"), BYTES]));
  const p2 = path.join(T, "p2.jsonl");
  const r2 = node(["--import", PROVIDER, "-e", `const B=require(${JSON.stringify(BUILD_JS)});console.log("STAGE "+JSON.stringify(B.build(undefined, ${JSON.stringify(path.join(T, "g.js"))}).stage))`], { MC34_DIST: hdr, MC34_PROVENANCE: p2 });
  expect("N11", "shim", "stage is derived from the artifact header: foreign header → null (never the pinned 'T2c')", /STAGE null/.test(r2.out), last(r2.out, /STAGE/));
}
{
  // missing / ineffective shim detected by the runner's provenance verification
  const errsNone = verifyProvenance([], { generated: 2, historical: 0 }, sha(BYTES));
  expect("N12", "shim", "provenance check fails when the shim was never installed", errsNone.some((e) => /not installed/.test(e)), errsNone.join("; "));
  const errsIneff = verifyProvenance([{ event: "installed" }], { generated: 2, historical: 0 }, sha(BYTES));
  expect("N13", "shim", "provenance check fails when the shim was installed but never used (ineffective)", errsIneff.some((e) => /generated-artifact builds: 0, expected 2/.test(e)), errsIneff.join("; "));
  const errsHist = verifyProvenance([{ event: "installed" }, { provider: "historical", sha256: sha(BYTES) }], { generated: 0, historical: 1 }, sha(BYTES));
  expect("N14", "shim", "provenance check fails when a historical variant returned the generated bytes", errsHist.some((e) => /historical variant returned the generated/.test(e)), errsHist.join("; "));
  // real child run of an unchanged legacy suite WITHOUT the preload → no provenance records → must be detected
  const prov = path.join(T, "p3.jsonl");
  const r = node([path.join(ROOT, "alat-uji", "mcfitur31", "test-t3.mjs")], { MC34_DIST: DIST, MC34_PROVENANCE: prov });
  const entries = fs.existsSync(prov) ? fs.readFileSync(prov, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
  const errs = verifyProvenance(entries, { generated: 2, historical: 0 }, sha(BYTES));
  expect("N15", "shim", "legacy suite run without the preload (suite itself passes) is rejected by provenance verification", r.code === 0 && errs.length >= 2, `suite exit ${r.code}; ${errs.join("; ")}`);
}
// ------------------------------------------------------------------ results files
{
  const missing = path.join(T, "no-results.json");
  let msg = ""; try { readSuiteResult(missing, Date.now()); } catch (e) { msg = e.message; }
  expect("N16", "results", "missing legacy result file rejected", /result file missing/.test(msg), msg);
  const stale = tmpFile("stale.json", JSON.stringify({ summary: { passed: 1, failed: 0, skipped: 0 } }));
  msg = ""; try { readSuiteResult(stale, fs.statSync(stale).mtimeMs + 1000); } catch (e) { msg = e.message; }
  expect("N17", "results", "stale legacy result file (older than the run) rejected", /stale result file/.test(msg), msg);
  const bad = tmpFile("bad.json", JSON.stringify({ summary: { passed: "x", failed: 0 } }));
  msg = ""; try { readSuiteResult(bad, 0); } catch (e) { msg = e.message; }
  expect("N18", "results", "invalid/incomplete legacy result summary rejected", /invalid summary/.test(msg), msg);
}
// ------------------------------------------------------------------ instrumentation anchors
{
  const probe = tmpFile("probe-anchor.mjs", `
import fs from "node:fs";
import { instrument, ANCHORS } from ${JSON.stringify(pathToFileURL(path.join(HERE, "lib.mjs")).href)};
const b = fs.readFileSync(process.argv[2]); const s = b.toString("utf8"); const out = {};
if (ANCHORS.Ht !== ${JSON.stringify(HT_ANCHOR)}) throw new Error("anchor constant drift");
try { instrument(Buffer.from(s.replace(ANCHORS.Ht, ANCHORS.Ht.replace("hit: 0", "hit:0"))), ["Ht"]); out.missing = "accepted"; } catch (e) { out.missing = e.message; }
try { instrument(Buffer.concat([b, Buffer.from(String.fromCharCode(10) + ANCHORS.Ht + String.fromCharCode(10))]), ["Ht"]); out.ambiguous = "accepted"; } catch (e) { out.ambiguous = e.message; }
try { instrument(b, ["Nope"]); out.undefinedName = "accepted"; } catch (e) { out.undefinedName = e.message; }
console.log("RESULT " + JSON.stringify(out));
`);
  const ra = node([probe, DIST], { MC34_DIST: DIST });
  const ar = JSON.parse((ra.out.match(/^RESULT (.*)$/m) || [, "{}"])[1]);
  expect("N19", "instrumentation", "instrumentation refuses a missing anchor", /anchor for Ht missing/.test(ar.missing), ar.missing || ra.out.slice(-300));
  expect("N20", "instrumentation", "instrumentation refuses an ambiguous anchor and an undefined binding", /ambiguous \(2×\)/.test(ar.ambiguous) && /no anchor defined/.test(ar.undefinedName), JSON.stringify(ar));
  const broken = tmpFile("broken-anchor.js", replaceOnce(BYTES, HT_ANCHOR, HT_ANCHOR.replace("hit: 0", "hit:0")));
  const r = node([path.join(HERE, "test-regression.mjs")], { MC34_DIST: broken });
  expect("N21", "instrumentation", "regression suite on an artifact with a broken instrumentation anchor exits non-zero", r.code !== 0 && /anchor for Ht missing/.test(r.out), last(r.out, /anchor/));
}
// ------------------------------------------------------------------ failing assertions / resources / known issues
{
  const presenceOn = tmpFile("presence-on.js", replaceOnce(BYTES, "var MC31_PRESENCE = !1;", "var MC31_PRESENCE = !0;"));
  let r = node([path.join(HERE, "test-regression.mjs")], { MC34_DIST: presenceOn });
  expect("N22", "assertion", "behaviour change (presence enabled) makes the functional regression fail", r.code === 1 && /FAIL\s+\[C\] PRESENCE-disabled/.test(r.out), last(r.out, /PRESENCE|scenarios PASS/));
  const bl = JSON.parse(fs.readFileSync(path.join(HERE, "resource-baseline.json"), "utf8"));
  const only = (ids, mut) => { const c = structuredClone(bl); c.scenarios = Object.fromEntries(ids.map((k) => [k, c.scenarios[k]])); mut(c); return tmpFile(`baseline-${ids.join("-").replace(/\W/g, "_")}.json`, JSON.stringify(c)); };
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_DIST: presenceOn, MC34_RESOURCE_BASELINE: only(["poll-ping"], () => {}) });
  expect("N23", "resources", "exact contract: presence-enabled ping writes are a FAIL (poll-ping kvWrites exact 0)", r.code === 1 && /kvWrites=(?!0\[)\d[\d.]*\[FAIL vs 0\]/.test(r.out), last(r.out, /poll-ping/));
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_RESOURCE_BASELINE: only(["forum1/28"], (c) => { c.scenarios["forum1/28"].metrics.kvReads[1] = 50; }) });
  expect("N24", "resources", "resource increase above a budget is a FAIL (kvReads 59 > budget 50)", r.code === 1 && /kvReads=59\[FAIL vs 50\]/.test(r.out), last(r.out, /forum1\/28/));
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_RESOURCE_BASELINE: only(["forum1/28"], (c) => { c.scenarios["forum1/28"].metrics.kvWrites[1] = 27; c.scenarios["forum1/28"].metrics.kvReads[1] = 70; }) });
  expect("N25", "resources", "changed characterized count → BASELINE CHANGED — REVIEW REQUIRED (non-zero); lower than budget → IMPROVED", r.code === 1 && /kvWrites=28\[BASELINE CHANGED — REVIEW REQUIRED vs 27\]/.test(r.out) && /kvReads=59\[PASS \(IMPROVED\) vs 70\]/.test(r.out), last(r.out, /forum1\/28/));
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_RESOURCE_BASELINE: path.join(T, "no-baseline.json") });
  expect("N26", "fixture", "missing resource baseline file exits non-zero", r.code !== 0 && /resource baseline file missing/.test(r.out), last(r.out, /missing/));
  const ki = JSON.parse(fs.readFileSync(path.join(HERE, "known-issues.json"), "utf8"));
  const kiOnly = (id, mut) => { const c = structuredClone(ki); c.entries = { [id]: c.entries[id] }; mut(c.entries[id]); return tmpFile(`ki-${id}.json`, JSON.stringify(c)); };
  r = node([path.join(HERE, "test-known-issues.mjs")], { MC34_KNOWN_ISSUES: kiOnly("KI-04", (e) => { e.expected.persisted = 2; }) });
  expect("N27", "known-issues", "unexpected known-issue behaviour → BEHAVIOR CHANGED — REVIEW REQUIRED (non-zero), never PASS", r.code === 1 && /BEHAVIOR CHANGED — REVIEW REQUIRED/.test(r.out) && !/KNOWN ISSUE REPRODUCED\]/.test(r.out.split("\n").find((l) => /KI-04/.test(l)) || ""), last(r.out, /KI-04|review required/));
  r = node([path.join(HERE, "test-known-issues.mjs")], { MC34_KNOWN_ISSUES: path.join(T, "no-registry.json") });
  expect("N28", "fixture", "missing known-issue registry exits non-zero", r.code !== 0 && /registry missing/.test(r.out), last(r.out, /missing/));
}
// ------------------------------------------------------------------ missing fixture + unexpected network
{
  const snap = path.join(T, "snap");
  for (const d of ["mcfitur34", "mcfitur33", "mcfitur31"]) fs.cpSync(path.join(ROOT, "alat-uji", d), path.join(snap, "alat-uji", d), { recursive: true, filter: (s) => !/[\\/]work([\\/]|$)/.test(path.relative(path.join(ROOT, "alat-uji", d), s)) });
  fs.rmSync(path.join(snap, "alat-uji", "mcfitur33", "fixtures.mjs"));
  const r = node([path.join(snap, "alat-uji", "mcfitur34", "test-regression.mjs")], { MC34_DIST: DIST }, snap);
  expect("N29", "fixture", "missing MCFITUR-33 fixture module makes the suite fail (no fallback)", r.code !== 0 && /fixtures\.mjs/.test(r.out) && /ERR_MODULE_NOT_FOUND|Cannot find module/.test(r.out), last(r.out, /fixtures/));
  const probe = tmpFile("probe-net.mjs", `
import { loadArtifact, scenario, members, projSeed } from ${JSON.stringify(pathToFileURL(path.join(HERE, "lib.mjs")).href)};
const A = await loadArtifact(); const ms = members(2);
const r = await scenario("net", ms, projSeed(ms), async () => { try { await fetch("https://unexpected.example.invalid/x"); } catch {} }, { mod: A.mod });
console.log("RESULT " + JSON.stringify({ ok: r.ok, unexpected: r.metrics.unexpectedNetwork, failed: r.checks.filter((c) => !c.ok).map((c) => c.label) }));
`);
  const rn = node([probe], { MC34_DIST: DIST });
  const res = JSON.parse((rn.out.match(/^RESULT (.*)$/m) || [, "{}"])[1]);
  expect("N30", "network", "unexpected network access fails the scenario even when the caller swallows the error", res.ok === false && res.unexpected === 1 && res.failed?.some((l) => /unexpected network/.test(l)), JSON.stringify(res));
}

const failed = cases.filter((c) => !c.ok);
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "negative-results.json"), JSON.stringify({ runId: process.env.MC34_RUN_ID || "standalone-" + process.pid, wallClock: new Date().toISOString(), suite: "test-negative", summary: { cases: cases.length, passed: cases.length - failed.length, failed: failed.length }, elapsedMs: Math.round(performance.now() - t0), cases }, null, 1));
console.log(`\n${cases.length - failed.length}/${cases.length} negative-path cases behave as required (each manipulated input was rejected) → alat-uji/mcfitur34/work/negative-results.json`);
process.exit(failed.length ? 1 : 0);
