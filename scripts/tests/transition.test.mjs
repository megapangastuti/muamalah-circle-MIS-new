// Engineering Gate — transition tests (Track A step A9). Node built-ins only.
// usage: node scripts/tests/transition.test.mjs        (inside a clone of this repository; needs dist/worker.js)
//
// Every experiment runs in an isolated temporary fixture under the OS temp folder (removed afterwards). Fixtures are
// built from scripts/ + the PINNED historical fragment tree from Git; the real src/legacy/, dist/, the historical release
// artifacts and the registries are never modified (fingerprinted at the end). Temporary fixture repositories use their own
// isolated Git configuration (no user configuration is read). No network.
//
// Groups: T1 source/provenance · T2 Track H independence · T3 Track A acceptance and rejection (dist compatibility,
// equivalents, functional / authorization / resource regressions) · T4 release eligibility · T5 failure propagation and
// gzip-adapter isolation.
//
// Gzip adapter: this process is an ACTIVE verification process and never loads the historical gzip OS-byte adapter. Only
// explicitly identified historical subprocesses receive it, exactly like verify-all.mjs H1: the Track H runs of T2.1/T2.2
// (their hash bridge spawns the pinned historical build.js, whose gzip header OS byte is 10 on Windows and 3 on Linux) and
// T5.3. Each gets a subprocess-only NODE_OPTIONS preload, its own temporary provenance log and context, and its provenance
// is verified (pinned build module, exactly one historical Fn compression, output OS byte 10).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const GIT_DIR = execFileSync("git", ["-C", ROOT, "rev-parse", "--absolute-git-dir"], { encoding: "utf8" }).trim();
const P = await import(pathToFileURL(path.join(ROOT, "scripts", "source-policy.mjs")).href);
const X = await import(pathToFileURL(path.join(ROOT, "scripts", "extract-artifact.mjs")).href);
const AE = await import(pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur34", "active-equivalents.mjs")).href);
const GZ = await import(pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur34", "gzip-os-adapter.mjs")).href); // helpers only (no ?install)
const B = createRequire(import.meta.url)(path.join(ROOT, "alat-uji", "mcfitur31", "build.js"));
const REG = JSON.parse(fs.readFileSync(path.join(ROOT, "alat-uji", "mcfitur34", "historical-only.json"), "utf8"));
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "gate-transition-"));
const GITCFG = path.join(TMP, "isolated.gitconfig");
fs.writeFileSync(GITCFG, "");
const GIT_ENV = { ...process.env, GIT_CONFIG_GLOBAL: GITCFG, GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "transition-fixture", GIT_AUTHOR_EMAIL: "fixture@fixture.invalid", GIT_COMMITTER_NAME: "transition-fixture", GIT_COMMITTER_EMAIL: "fixture@fixture.invalid" };
let pass = 0, fail = 0;
const ok = (c, label, info = "") => { c ? pass++ : fail++; console.log(`${c ? "PASS" : "FAIL"}  ${label}${info !== "" ? "  — " + String(info).slice(0, 300) : ""}`); };
const section = (t) => console.log(`\n== ${t}`);
const node = (args, { cwd = ROOT, env = {} } = {}) => { const r = spawnSync(process.execPath, args, { cwd, env: { ...process.env, ...env }, encoding: "utf8", maxBuffer: 256 * 1024 * 1024, timeout: 20 * 60e3 }); return { code: r.status, out: (r.stdout || "") + (r.stderr || "") }; };
const gitIn = (F, a) => execFileSync("git", ["-C", F, ...a], { env: GIT_ENV, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const last = (s, re) => (s.split("\n").filter((l) => re.test(l)).pop() || s.trim().split("\n").pop() || "").trim();
const replaceOnce = (s, a, b) => { if (s.split(a).length !== 2) throw new Error("fixture anchor not unique: " + a.slice(0, 60)); return s.replace(a, b); };
for (const k of ["MC34_DIST", "MC34_RESOURCE_BASELINE", "MC34_KNOWN_ISSUES", "MC34_LEGACY_REGISTRY", "MC34_PROVENANCE", "MC34_SUITE", "MC34_GZIP_LOG", "MC34_GZIP_CONTEXT"]) delete process.env[k];
// the parent stays an active process: refuse to run with the historical adapter preloaded globally
if ((process.env.NODE_OPTIONS || "").includes("gzip-os-adapter")) { console.error("FAIL  NODE_OPTIONS loads the historical gzip adapter: transition tests are an active verification process"); process.exit(2); }
const PARENT_NODE_OPTIONS = process.env.NODE_OPTIONS || "";
const GZIP_IMPORT = "--import=" + pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur34", "gzip-os-adapter.mjs")).href + "?install";
const GZ_RUN = `transition-${process.pid}-${Date.now()}`;
// subprocess-only adapter environment (same pattern as verify-all.mjs withGzipAdapter); the parent environment is untouched
const historicalGzipEnv = (context) => {
  const log = path.join(TMP, `gzip-${context}.jsonl`);
  return { log, env: { NODE_OPTIONS: [PARENT_NODE_OPTIONS.trim(), GZIP_IMPORT].filter(Boolean).join(" "), MC34_GZIP_LOG: log, MC34_GZIP_CONTEXT: "transition:" + context, MC34_RUN_ID: GZ_RUN } };
};

// what must never change
const realState = () => {
  const files = ["worker-v2-MCFITUR-30.js", "worker-v2-MCFITUR-31.js", "dist/worker.js", "dist/worker.js.provenance.json", "alat-uji/mcfitur34/historical-only.json", "alat-uji/mcfitur34/resource-baseline.json", "alat-uji/mcfitur34/known-issues.json"];
  const dir = path.join(ROOT, "src", "legacy");
  return sha(Buffer.concat([...files.map((f) => Buffer.from(f + (fs.existsSync(path.join(ROOT, f)) ? sha(fs.readFileSync(path.join(ROOT, f))) : "-"))), ...fs.readdirSync(dir).sort().map((n) => Buffer.concat([Buffer.from(n), fs.readFileSync(path.join(dir, n))]))]));
};
const before = realState();

let n = 0;
const HIST_INPUTS = ["worker-v2-MCFITUR-30.js", "worker-v2-MCFITUR-31.js", "alat-uji/mcfitur31/build.js", "alat-uji/mcfitur31/t3-client.patch.txt", "alat-uji/mcfitur31/t4-client.patch.txt", "alat-uji/mcfitur31/t5-client.patch.txt"];
// fixture: scripts/ + pinned historical src/legacy/ + historical build inputs (+ optional harness, activation, git repo)
function fixture({ harness = false, activate = false, repo = false } = {}) {
  const F = path.join(TMP, `fx-${++n}`);
  fs.cpSync(path.join(ROOT, "scripts"), path.join(F, "scripts"), { recursive: true });
  P.exportHistoricalSource(F, ["--git-dir=" + GIT_DIR]);
  for (const f of HIST_INPUTS) { fs.mkdirSync(path.dirname(path.join(F, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(F, f)); }
  if (harness) fs.cpSync(path.join(ROOT, "alat-uji", "mcfitur34"), path.join(F, "alat-uji", "mcfitur34"), { recursive: true, filter: (s) => !/[\\/]work([\\/]|$)/.test(path.relative(path.join(ROOT, "alat-uji", "mcfitur34"), s)) });
  if (activate) { const p = path.join(F, "scripts", "source-policy.mjs"); fs.writeFileSync(p, replaceOnce(fs.readFileSync(p, "utf8"), "  active: false,", "  active: true, // FIXTURE ONLY (transition test)")); }
  fs.writeFileSync(path.join(F, ".gitignore"), "dist/\nalat-uji/mcfitur34/work/\n");
  if (repo) { gitIn(F, ["init", "-q"]); gitIn(F, ["add", "-A"]); gitIn(F, ["commit", "-q", "--no-verify", "-m", "fixture"]); }
  return F;
}
const frag = (F, name) => path.join(F, "src", "legacy", name);
const editFrag = (F, name, f) => fs.writeFileSync(frag(F, name), f(fs.readFileSync(frag(F, name), "utf8")));
const build = (F, out) => node([path.join(F, "scripts", "build.mjs"), ...(out ? ["--out", out] : [])], { cwd: F });
const distOf = (F) => path.join(F, "dist", "worker.js");
const verify = (F, track) => node([path.join(F, "scripts", "verify-artifact.mjs"), "--track", track, "--git-dir", GIT_DIR], { cwd: F });
const summaryOf = (out) => (out.match(/(\d+) passed, (\d+) failed/g) || [""]).pop();
// Track H in a fixture = an explicitly identified historical subprocess: runs with the adapter; provenance is verified
const verifyHistorical = (F, context) => {
  const g = historicalGzipEnv(context);
  const r = node([path.join(F, "scripts", "verify-artifact.mjs"), "--track", "historical", "--git-dir", GIT_DIR], { cwd: F, env: g.env });
  const entries = GZ.readGzipLog(g.log);
  const gz = GZ.verifyGzipProvenance(entries, { expected: 1, runId: GZ_RUN });
  const events = entries.filter((e) => e.event === "historical-gzip");
  return { ...r, gz, events, failLines: r.out.split("\n").filter((l) => /^FAIL {2}/.test(l)).map((l) => l.replace(/ {2}— .*$/, "").slice(6).trim()), gzInfo: `gzip ${gz.summary.events} event(s), OS ${gz.summary.originalOs.join("/") || "-"} -> ${[...new Set(events.map((e) => e.resultOs))].join("/") || "-"}${gz.errs.length ? " ✗ " + gz.errs.join("; ") : ""}` };
};
const gzipProvenanceOk = (h) => h.gz.errs.length === 0 && h.events.length === 1 && h.events.every((e) => e.resultOs === 10 && e.context === h.events[0].context);

try {
  // ======================================================================= T1
  section("T1 source and provenance");
  const F0 = fixture();
  let r = build(F0);
  const canonBytes = fs.existsSync(distOf(F0)) ? fs.readFileSync(distOf(F0)) : Buffer.alloc(0);
  const prov0 = P.readProvenance(distOf(F0));
  ok(r.code === 0 && sha(canonBytes) === X.BASELINE.sha256 && canonBytes.length === X.BASELINE.size && !prov0.error && !P.validateProvenance(prov0.record, canonBytes, P.sourceIdentity(path.join(F0, "src", "legacy"))).length,
    "T1.1 unchanged (pinned) active source builds the canonical artifact with a valid provenance record", sha(canonBytes).slice(0, 16));
  r = verify(F0, "active");
  ok(r.code === 0 && /22 passed, 0 failed .*\(canonical\)/.test(r.out), "T1.2 Track A verification of the unchanged source passes (canonical)", summaryOf(r.out));

  // harmless change (comment line appended to a server fragment): new hash, Track A still passes
  const F1 = fixture();
  editFrag(F1, "22-legacy-ms.js", (s) => s + "// transition fixture: harmless comment\n");
  r = build(F1);
  const harmless = fs.readFileSync(distOf(F1));
  ok(r.code === 0 && sha(harmless) !== X.BASELINE.sha256 && harmless.length === X.BASELINE.size + 40, "T1.3 harmless source change → normal build, different hash", sha(harmless).slice(0, 16));
  r = verify(F1, "active");
  ok(r.code === 0 && /22 passed, 0 failed .*\(not canonical\)/.test(r.out), "T1.4 harmless change passes Track A artifact verification without the MCFITUR-31 hash", summaryOf(r.out));
  r = node([path.join(F1, "scripts", "verify-artifact.mjs"), "--git-dir", GIT_DIR], { cwd: F1 });
  ok(r.code === 1 && /FAIL {2}byte-for-byte equal to the canonical baseline blob/.test(r.out), "T1.5 the pre-activation identity gate (MCFITUR-32 identity mode) still rejects it until G5", summaryOf(r.out));

  // stale / substituted / invalid provenance
  const F2 = fixture(); build(F2);
  editFrag(F2, "22-legacy-ms.js", (s) => s + "// edited after the build\n");
  r = verify(F2, "active");
  ok(r.code === 1 && /FAIL {2}rebuilt output equals the verified artifact/.test(r.out) && /fragment digest ≠ current src\/legacy\/ fragments \(stale artifact\)/.test(r.out), "T1.6 stale artifact (source edited after the build) → freshness and provenance fail", summaryOf(r.out));
  const F3 = fixture(); build(F3); fs.rmSync(P.provenancePath(distOf(F3)));
  r = verify(F3, "active");
  ok(r.code === 1 && /FAIL {2}provenance record present and readable {2}— provenance record missing/.test(r.out), "T1.7 missing provenance record → Track A fails", summaryOf(r.out));
  const F4 = fixture(); build(F4);
  { const p = P.provenancePath(distOf(F4)); const j = JSON.parse(fs.readFileSync(p, "utf8")); j.source.fragmentsDigest = "0".repeat(64); fs.writeFileSync(p, JSON.stringify(j, null, 1) + "\n"); }
  r = verify(F4, "active");
  ok(r.code === 1 && /provenance fragment digest ≠ current/.test(r.out), "T1.8 tampered provenance record (forged source digest) → rejected", summaryOf(r.out));
  const F5 = fixture(); build(F5);
  { const d = distOf(F5); const b = fs.readFileSync(d); b[700000] ^= 0x01; fs.writeFileSync(d, b); }
  r = verify(F5, "active");
  ok(r.code === 1 && /stale or substituted artifact/.test(r.out) && /FAIL {2}rebuilt output equals the verified artifact/.test(r.out), "T1.9 substituted artifact (bytes changed, record kept) → rejected", summaryOf(r.out));

  // ======================================================================= T2
  section("T2 Track H independence and historical protection");
  const f1Before = [sha(fs.readFileSync(distOf(F1))), sha(fs.readFileSync(P.provenancePath(distOf(F1)))), P.sourceIdentity(path.join(F1, "src", "legacy")).fragmentsDigest].join();
  const h1 = verifyHistorical(F1, "t2.1-track-h");
  const f1After = [sha(fs.readFileSync(distOf(F1))), sha(fs.readFileSync(P.provenancePath(distOf(F1)))), P.sourceIdentity(path.join(F1, "src", "legacy")).fragmentsDigest].join();
  ok(h1.code === 0 && /^17 passed, 0 failed/m.test(h1.out) && h1.failLines.length === 0
    && /^PASS {2}reconstructed artifact == canonical baseline blob \(byte-for-byte\)/m.test(h1.out) && /^PASS {2}harness artifact == canonical baseline \(byte-for-byte\)/m.test(h1.out)
    && new RegExp(`^PASS {2}harness artifact sha256 and size equal the baseline {2}— ${X.BASELINE.sha256} / ${X.BASELINE.size}`, "m").test(h1.out)
    && gzipProvenanceOk(h1) && f1Before === f1After,
    "T2.1 Track H passes unchanged on a fixture whose active source was changed (pinned Git tree; canonical identity; historical gzip provenance valid, 1 event, output OS 10; fixture source and active artifact untouched)", `${summaryOf(h1.out)}; ${h1.gzInfo}`);
  const F6 = fixture();
  { const p = frag(F6, "manifest.json"); const m = JSON.parse(fs.readFileSync(p, "utf8")); m.baseline.sha256 = sha(Buffer.from("other")); fs.writeFileSync(p, JSON.stringify(m, null, 2) + "\n"); }
  const h2 = verifyHistorical(F6, "t2.2-track-h");
  const T22_EXPECTED = ["immutable: working-tree manifest baseline section is unchanged from the pinned historical manifest", "manifest baseline metadata equals the fixed baseline constants"];
  ok(h2.code === 1 && /^15 passed, 2 failed/m.test(h2.out) && JSON.stringify([...h2.failLines].sort()) === JSON.stringify([...T22_EXPECTED].sort())
    && /^PASS {2}harness artifact == canonical baseline \(byte-for-byte\)/m.test(h2.out) && gzipProvenanceOk(h2),
    "T2.2 edited historical baseline metadata → Track H fails with exactly the two immutability failures (no other failure accepted; bridge still canonical; historical gzip provenance valid)", `${summaryOf(h2.out)}; failed: ${h2.failLines.join(" | ")}; ${h2.gzInfo}`);
  r = build(F0, path.join(F0, "worker-v2-MCFITUR-32.js"));
  ok(r.code === 1 && !fs.existsSync(path.join(F0, "worker-v2-MCFITUR-32.js")), "T2.3 the build refuses release-snapshot names (snapshots only via release.mjs)");
  r = build(F0, frag(F0, "01-header.js"));
  ok(r.code === 1 && /must not point inside src/.test(r.out), "T2.4 a generated artifact cannot replace authoritative source (--out inside src/ refused)");

  // ======================================================================= T3
  section("T3 Track A acceptance and rejection");
  // dist compatibility on the harmless-change artifact: undeclared divergence fails, declared + re-verified passes
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "dist", "--dist", distOf(F1), "--suites", "test-t4"]);
  ok(r.code === 1 && /the two builds differ ONLY in the flag line.*undeclared divergence — REVIEW REQUIRED/.test(r.out) && /PASS {2}Track A equivalents 8\/8/.test(r.out), "T3.1 harmless change: the historical comparison HC21 diverges; undeclared → FAIL (review required)", last(r.out, /undeclared|dist mode total/));
  const reg = structuredClone(REG);
  reg.declaredDivergences = [{ suite: "test-t4", pattern: "^the two builds differ ONLY in the flag line", reason: "transition fixture: harmless server comment", approval: "transition-test-fixture" }];
  const regFile = path.join(TMP, "registry-declared.json"); fs.writeFileSync(regFile, JSON.stringify(reg));
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "dist", "--dist", distOf(F1), "--suites", "test-t4"], { env: { MC34_LEGACY_REGISTRY: regFile } });
  ok(r.code === 0 && /PASS {2}\[historical re-verification\] test-t4 +80\/0\/2/.test(r.out) && /PASS {2}\[dist\] test-t4 +79\/1\/2 \(1 declared divergence\)/.test(r.out) && /= 79 passed \+ 1 DECLARED DIVERGENCE/.test(r.out), "T3.2 declared divergence: re-verified against the historical fixture (80/0/2), equivalent passing → accepted and reported separately (79 passed + 1 declared)", last(r.out, /dist mode total/));

  // classification rules (pure)
  const ctx = (over = {}) => ({ registry: reg, canonical: false, equivalents: { "AE-PRESENCE-FLAG": { ok: true }, "AE-ASSET-Fn": { ok: true } }, historicalPassing: new Set(["test-t4\0^the two builds differ ONLY in the flag line"]), distPassing: () => true, suitePassing: () => true, ...over });
  const L = "the two builds differ ONLY in the flag line (re-enable = change one line)";
  const c = {
    accepted: AE.classifyFailure("test-t4", L, ctx()).accepted,
    canonical: AE.classifyFailure("test-t4", L, ctx({ canonical: true })).reason,
    notReverified: AE.classifyFailure("test-t4", L, ctx({ historicalPassing: new Set() })).reason,
    equivalentFails: AE.classifyFailure("test-t4", L, ctx({ equivalents: { "AE-PRESENCE-FLAG": { ok: false, info: "x" } } })).reason,
    undeclared: AE.classifyFailure("test-t4", L, ctx({ registry: REG })).reason,
    unapproved: AE.classifyFailure("test-t4", L, ctx({ registry: { ...reg, declaredDivergences: [{ ...reg.declaredDivergences[0], approval: "" }] } })).reason,
    variantPin: AE.classifyFailure("test-t2c", "build variant { noT2b: true } = accepted T5", ctx()).reason,
    trivial: AE.classifyFailure("test-t4", "26. build is deterministic (2 builds, identical sha256)", ctx()).reason,
    unregistered: AE.classifyFailure("test-t4", "11. notification badges computed as before", ctx()).reason,
  };
  ok(c.accepted === true && /canonical/.test(c.canonical) && /historical fixture/.test(c.notReverified) && /AE-PRESENCE-FLAG not passing/.test(c.equivalentFails) && /undeclared/.test(c.undeclared) && /unapproved.*missing approval/.test(c.unapproved), "T3.3 a divergence is rejected when the artifact is canonical, not re-verified historically, its equivalent fails, it is undeclared, or its declaration lacks approval", JSON.stringify(c).slice(0, 300));
  ok(/may never diverge/.test(c.variantPin) && /may never diverge/.test(c.trivial) && /unregistered/.test(c.unregistered), "T3.4 variant pins, trivial checks and unregistered assertions can never be accepted as divergences");

  // equivalents on manipulated artifacts (temporary copies of the canonical fixture artifact)
  const mk = (name, bytes) => { const f = path.join(TMP, "eq", name, "worker.js"); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, bytes); return f; };
  const withProv = (f) => { fs.writeFileSync(P.provenancePath(f), JSON.stringify(P.provenanceRecord(fs.readFileSync(f), { manifestSha256: "x", fragments: 36, fragmentsDigest: "x" }))); return f; };
  const lines0 = canonBytes.toString("utf8").split("\n");
  const fnChanged = (() => { const l = lines0.slice(); B.writeBlob(l, "Fn", B.readBlob(l, "Fn") + "\n/* transition fixture */\n"); return Buffer.from(l.join("\n")); })();
  const fnFile = withProv(mk("fn", fnChanged));
  const fnDigest = sha(Buffer.from(B.readBlob(fnChanged.toString("utf8").split("\n"), "Fn"), "utf8"));
  const fnDecl = { suite: "test-t3", pattern: REG.assertions.find((a) => a.id === "HC07").pattern, reason: "transition fixture: reviewed frontend change", approval: "transition-test-fixture", reviewedAssets: { Fn: fnDigest } };
  const e1 = AE.evaluateEquivalents(fnFile, REG, []).results, e2 = AE.evaluateEquivalents(fnFile, REG, [fnDecl]).results;
  const e2u = AE.evaluateEquivalents(fnFile, REG, [{ ...fnDecl, approval: undefined }, { reviewedAssets: { Fn: fnDigest } }]).results;
  ok(!e1["AE-ASSET-Fn"].ok && /REVIEW REQUIRED/.test(e1["AE-ASSET-Fn"].info) && e2["AE-ASSET-Fn"].ok && !e2u["AE-ASSET-Fn"].ok && e1["AE-CLIENT-PATCHES"].ok, "T3.5 frontend change: AE-ASSET-Fn requires review; passes only with the reviewed digest in an approved declaration (unapproved or incomplete declarations are ignored)", e1["AE-ASSET-Fn"].info);
  const firstTo = B.loadClientPatches(path.join(ROOT, "alat-uji", "mcfitur31", "t3-client.patch.txt")).find((p) => B.readBlob(lines0, "Fn").includes(p.to));
  const reverted = (() => { const l = lines0.slice(); B.writeBlob(l, "Fn", B.readBlob(l, "Fn").replace(firstTo.to, firstTo.from)); return Buffer.from(l.join("\n")); })();
  const e3 = AE.evaluateEquivalents(withProv(mk("rev", reverted)), REG, []).results;
  ok(!e3["AE-CLIENT-PATCHES"].ok && /reverted/.test(e3["AE-CLIENT-PATCHES"].info), "T3.6 a reverted reviewed client fix is detected (AE-CLIENT-PATCHES)", e3["AE-CLIENT-PATCHES"].info);
  const presenceOn = Buffer.from(replaceOnce(canonBytes.toString("utf8"), "\nvar MC31_PRESENCE = !1;\n", "\nvar MC31_PRESENCE = !0;\n"));
  const critical = Buffer.from(replaceOnce(canonBytes.toString("utf8"), "\nexport { Hc as default", '\nasync function gateFixture(e) { return M(e, "proj:x", null); }\nexport { Hc as default'));
  const e4 = AE.evaluateEquivalents(withProv(mk("pres", presenceOn)), REG, []).results, e5 = AE.evaluateEquivalents(withProv(mk("crit", critical)), REG, []).results, e6 = AE.evaluateEquivalents(mk("noprov", canonBytes), REG, []).results;
  ok(!e4["AE-PRESENCE-FLAG"].ok && !e5["AE-CRITICAL-READS"].ok && !e6["AE-LINEAGE"].ok, "T3.7 presence switch, reverted strict critical read and missing provenance are detected by their equivalents", [e4["AE-PRESENCE-FLAG"].info, e5["AE-CRITICAL-READS"].info, e6["AE-LINEAGE"].info].join(" | "));
  const e7 = AE.evaluateEquivalents(withProv(mk("canon", canonBytes)), REG, []).results;
  ok(Object.keys(AE.EQUIVALENTS).every((k) => e7[k]?.ok), "T3.8 all 8 equivalents pass on the canonical artifact", Object.keys(e7).length);

  // declaration validation: missing / invalid / unapproved declarations are rejected (never inferred from a hash change)
  const good = reg.declaredDivergences[0];
  const badDecls = {
    notArray: { ...REG, declaredDivergences: {} },
    missingReason: { ...REG, declaredDivergences: [{ ...good, reason: " " }] },
    missingApproval: { ...REG, declaredDivergences: [{ ...good, approval: undefined }] },
    personalApproval: { ...REG, declaredDivergences: [{ ...good, approval: "someone@example.invalid" }] },
    unregisteredPattern: { ...REG, declaredDivergences: [{ ...good, pattern: "^the two builds differ" }] },
    variantPin: { ...REG, declaredDivergences: [{ ...good, suite: "test-t2c", pattern: REG.assertions.find((a) => a.id === "HC19").pattern }] },
    trivial: { ...REG, declaredDivergences: [{ ...good, pattern: REG.assertions.find((a) => a.id === "HC12").pattern }] },
    unknownSuite: { ...REG, declaredDivergences: [{ ...good, suite: "test-x" }] },
    unknownField: { ...REG, declaredDivergences: [{ ...good, autoApproved: true }] },
    badDigest: { ...REG, declaredDivergences: [{ ...good, reviewedAssets: { Fn: "abc" } }] },
    duplicate: { ...REG, declaredDivergences: [good, good] },
  };
  const vd = Object.fromEntries(Object.entries(badDecls).map(([k, r]) => [k, AE.validateDeclarations(r).errors.length > 0]));
  ok(Object.values(vd).every(Boolean) && AE.validateDeclarations(reg).errors.length === 0 && AE.validateDeclarations(REG).errors.length === 0, "T3.14 invalid declarations are rejected (not an array, missing reason/approval, personal data, unregistered pattern, variant pin, trivial, unknown suite/field, bad digest, duplicate); the real registry (empty) and a complete declaration are valid", JSON.stringify(vd));
  const regBad = structuredClone(REG);
  regBad.declaredDivergences = [{ ...good, approval: "" }, { suite: "test-t4", pattern: REG.assertions.find((a) => a.id === "HC22").pattern, reason: "transition fixture: stale", approval: "transition-test-fixture" }];
  const regBadFile = path.join(TMP, "registry-bad.json"); fs.writeFileSync(regBadFile, JSON.stringify(regBad));
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "dist", "--dist", distOf(F0), "--suites", "test-t4"], { env: { MC34_LEGACY_REGISTRY: regBadFile } });
  ok(r.code === 1 && /FAIL {2}divergence declaration — declaredDivergences\[0\]: missing approval/.test(r.out) && /FAIL {2}divergence declaration — stale declaration/.test(r.out) && /PASS {2}\[dist\] test-t4 +80\/0\/2/.test(r.out), "T3.15 run-legacy fails on an unapproved declaration and on a stale declaration (canonical artifact, nothing diverging) even though every check passed", last(r.out, /dist mode total/));

  // genuine regressions introduced through the SOURCE fail (functional, authorization, resources)
  const F7 = fixture(); editFrag(F7, "17-mc19-confirm-forum-survey.js", (s) => replaceOnce(s, "\nvar MC31_PRESENCE = !1;\n", "\nvar MC31_PRESENCE = !0;\n")); build(F7);
  r = verify(F7, "active");
  ok(r.code === 0, "T3.9 behaviour-changing source still yields a valid, fresh artifact (Track A artifact checks alone do not judge behaviour)", summaryOf(r.out));
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "test-regression.mjs")], { env: { MC34_DIST: distOf(F7) } });
  ok(r.code === 1 && /FAIL\s+\[C\] PRESENCE-disabled/.test(r.out), "T3.10 functional regression from a source change (presence re-enabled) fails the regression suite", last(r.out, /PRESENCE|scenarios PASS/));
  const bl = JSON.parse(fs.readFileSync(path.join(ROOT, "alat-uji", "mcfitur34", "resource-baseline.json"), "utf8"));
  const blOnly = structuredClone(bl); blOnly.scenarios = { "poll-ping": bl.scenarios["poll-ping"] };
  const blFile = path.join(TMP, "baseline-poll-ping.json"); fs.writeFileSync(blFile, JSON.stringify(blOnly));
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "test-resources.mjs")], { env: { MC34_DIST: distOf(F7), MC34_RESOURCE_BASELINE: blFile } });
  ok(r.code === 1 && /kvWrites=(?!0\[)\d[\d.]*\[FAIL vs 0\]/.test(r.out), "T3.11 resource regression from the same source change fails the exact resource contract (poll-ping KV writes)", last(r.out, /poll-ping/));
  const F8 = fixture(); editFrag(F8, "14-legacy-t.js", (s) => replaceOnce(s, "\nvar rs = (a, e, i) => i(e) || a.members.some((t) => re(t.email) === re(e.email)),\n", "\nvar rs = (a, e, i) => !0, // fixture: project membership check removed\n")); build(F8);
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "test-regression.mjs")], { env: { MC34_DIST: distOf(F8) } });
  ok(r.code === 1 && /FAIL\s+\[C\] AUTHZ/.test(r.out), "T3.12 authorization regression from a source change (project membership check removed) fails the authorization regression (AUTHZ)", (r.out.match(/FAIL\s+\[C\][^\n]*/g) || []).slice(0, 3).join(" | ") || last(r.out, /scenarios PASS/));
  const ki = JSON.parse(fs.readFileSync(path.join(ROOT, "alat-uji", "mcfitur34", "known-issues.json"), "utf8"));
  const kiOne = structuredClone(ki); kiOne.entries = { "KI-04": ki.entries["KI-04"] }; kiOne.entries["KI-04"].expected.persisted = 2;
  const kiFile = path.join(TMP, "ki.json"); fs.writeFileSync(kiFile, JSON.stringify(kiOne));
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "test-known-issues.mjs")], { env: { MC34_DIST: distOf(F1), MC34_KNOWN_ISSUES: kiFile } });
  ok(r.code === 1 && /BEHAVIOR CHANGED — REVIEW REQUIRED/.test(r.out), "T3.13 a known-issue behaviour change on an active (non-canonical) artifact requires review (non-zero, never PASS)", last(r.out, /KI-04|review required/i));

  // ======================================================================= T4
  section("T4 release eligibility (scripts/release.mjs, fixture repositories only)");
  const REQUIRED = ["H1", "H2", "H3", "H4", "A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "P1"];
  const evidence = (F, over = {}) => {
    const d = distOf(F), b = fs.readFileSync(d);
    const ev = { runId: "fixture", track: "all", mode: "full", ok: true, inputsUnchanged: true, isolationErrors: [], sourceState: { commit: gitIn(F, ["rev-parse", "HEAD"]), tree: gitIn(F, ["rev-parse", "HEAD^{tree}"]), clean: true, changes: 0 }, artifact: { sha256: sha(b), bytes: b.length, provenanceSha256: sha(fs.readFileSync(P.provenancePath(d))), source: P.sourceIdentity(path.join(F, "src", "legacy")) }, steps: REQUIRED.map((id) => ({ id, status: "PASS" })) };
    const out = typeof over === "function" ? over(ev) || ev : { ...ev, ...over };
    const f = path.join(F, "alat-uji", "mcfitur34", "work", "verify-all.json"); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(out));
  };
  const release = (F, args) => node([path.join(F, "scripts", "release.mjs"), ...args], { cwd: F, env: GIT_ENV });
  const R = fixture({ activate: true, repo: true });
  editFrag(R, "22-legacy-ms.js", (s) => s + "// approved fixture change\n"); gitIn(R, ["commit", "-qam", "fixture change"]); build(R); evidence(R);
  r = release(R, ["--id", "32", "--check"]);
  ok(r.code === 0 && /"eligible": true/.test(r.out), "T4.1 verified, clean, matching evidence → eligible (--check writes nothing)", last(r.out, /eligible|REFUSED|-/));
  r = release(R, ["--id", "32"]);
  const snap = path.join(R, "worker-v2-MCFITUR-32.js");
  let rec = null; try { rec = JSON.parse(r.out.slice(r.out.indexOf("{"))); } catch {}
  ok(r.code === 0 && fs.existsSync(snap) && fs.readFileSync(snap).equals(fs.readFileSync(distOf(R))) && rec?.sha256 === sha(fs.readFileSync(snap)) && rec?.rollbackTo === "worker-v2-MCFITUR-31.js" && /NOT DEPLOYED/.test(rec?.deployment || "") && !fs.readdirSync(R).some((f) => /tmp-release/.test(f)),
    "T4.2 snapshot created byte-for-byte with its release record (source commit, sha256, evidence, rollback reference); nothing deployed", rec ? `${rec.snapshot} ${rec.sha256.slice(0, 12)} commit ${String(rec.sourceCommit).slice(0, 7)}` : r.out.slice(-200));
  const snapSha = fs.existsSync(snap) ? sha(fs.readFileSync(snap)) : "";
  r = release(R, ["--id", "32"]);
  ok(r.code === 1 && /already exists/.test(r.out) && sha(fs.readFileSync(snap)) === snapSha, "T4.3 existing release snapshot is never overwritten", last(r.out, /exists/));
  const bad = ["../32", "032", "abc", "32.js", "-5", "31", ""];
  const badRes = bad.map((id) => release(R, ["--id", id, "--check"])).map((x) => x.code === 1 && /invalid release id|not greater than|already exists/.test(x.out));
  ok(badRes.every(Boolean) && !fs.readdirSync(R).some((f) => /^worker-v2-MCFITUR-(?!30|31|32)/.test(f)), "T4.4 invalid or unsafe release ids (path, leading zero, text, extension, sign, not newer, empty) → refused", JSON.stringify(badRes));
  const refused = (label, prep, re) => { const F = fixture({ activate: true, repo: true }); build(F); evidence(F); prep(F); const x = release(F, ["--id", "33", "--check"]); ok(x.code === 1 && re.test(x.out) && !fs.existsSync(path.join(F, "worker-v2-MCFITUR-33.js")), label, last(x.out, re)); };
  refused("T4.5 stale evidence (new commit after verification) → refused", (F) => { fs.appendFileSync(path.join(F, "scripts", "README.txt"), "x\n"); gitIn(F, ["add", "-A"]); gitIn(F, ["commit", "-qm", "later"]); }, /stale verification evidence: produced at commit/);
  refused("T4.6 dirty working tree → refused", (F) => fs.appendFileSync(frag(F, "22-legacy-ms.js"), "// uncommitted\n"), /working tree is not clean/);
  refused("T4.7 artifact substitution after verification → refused", (F) => { const d = distOf(F); const b = fs.readFileSync(d); b[1000] ^= 1; fs.writeFileSync(d, b); }, /artifact substitution/);
  refused("T4.8 incomplete verification (--track active only, quick mode, a step NOT RUN) → refused", (F) => evidence(F, (ev) => { ev.track = "active"; ev.mode = "quick"; ev.steps[2].status = "NOT RUN"; }), /covers --track active[\s\S]*quick run[\s\S]*missing or not passing: H3/);
  refused("T4.9 failed verification or changed harness inputs → refused", (F) => evidence(F, { ok: false, inputsUnchanged: false }), /not a successful run[\s\S]*changed harness inputs/);
  refused("T4.10 provenance record replaced after verification → refused", (F) => { const p = P.provenancePath(distOf(F)); fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace('"builder"', '"builder" ')); }, /provenance record differs from the one the evidence recorded/);
  refused("T4.11 missing evidence → refused", (F) => fs.rmSync(path.join(F, "alat-uji", "mcfitur34", "work", "verify-all.json")), /verification evidence missing/);
  const Rp = fixture({ repo: true }); build(Rp); evidence(Rp);
  r = release(Rp, ["--id", "32"]);
  ok(r.code === 1 && /source-of-truth transition not activated/.test(r.out) && !fs.existsSync(path.join(Rp, "worker-v2-MCFITUR-32.js")), "T4.12 before G5 activation the real policy refuses every release snapshot", last(r.out, /not activated/));

  // ======================================================================= T5
  section("T5 failure propagation and adapter isolation");
  r = node([path.join(ROOT, "scripts", "verify-all.mjs"), "--track", "bogus"]);
  ok(r.code === 2 && /usage/.test(r.out), "T5.1 unknown verification track → non-zero exit (usage)");
  const Fv = fixture({ harness: true }); fs.rmSync(frag(Fv, "20-notifications-Q.js"));
  r = node([path.join(Fv, "scripts", "verify-all.mjs"), "--track", "active"], { cwd: Fv });
  ok(r.code === 1 && /FAIL +A1 /.test(r.out) && /NOT RUN +A2 /.test(r.out) && /FAIL {2}track active: 0 PASS, 1 FAIL, 8 NOT RUN/.test(r.out), "T5.2 a failing mandatory step propagates: build failure → dependent steps NOT RUN → non-zero exit", last(r.out, /track active:/));
  const gzLog = path.join(TMP, "iso.gzip.jsonl");
  const adapter = pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur34", "gzip-os-adapter.mjs")).href + "?install";
  const outIso = path.join(TMP, "iso", "worker.js");
  r = node(["--import", adapter, path.join(F0, "scripts", "build.mjs"), "--out", outIso], { cwd: F0, env: { MC34_GZIP_LOG: gzLog, MC34_GZIP_CONTEXT: "transition:isolation" } });
  const iso = fs.existsSync(gzLog) ? fs.readFileSync(gzLog, "utf8").trim().split("\n").map((l) => JSON.parse(l)) : [];
  // only the explicitly identified historical subprocesses (T2.1, T2.2) wrote adapter provenance; the parent never loaded it
  const gzLogs = fs.readdirSync(TMP).filter((f) => /^gzip-.*\.jsonl$/.test(f)).sort();
  const parentClean = !(process.env.NODE_OPTIONS || "").includes("gzip-os-adapter") && process.env.NODE_OPTIONS === (PARENT_NODE_OPTIONS || undefined) && !process.env.MC34_GZIP_LOG;
  // missing or invalid historical provenance is rejected (no log, foreign run, unauthorized output OS byte)
  const h1Entries = GZ.readGzipLog(path.join(TMP, "gzip-t2.1-track-h.jsonl"));
  const provRejects = [
    GZ.verifyGzipProvenance([], { expected: 1, runId: GZ_RUN }).errs.length > 0,
    GZ.verifyGzipProvenance(h1Entries, { expected: 1, runId: "another-run" }).errs.length > 0,
    GZ.verifyGzipProvenance(h1Entries.map((e) => (e.event === "historical-gzip" ? { ...e, resultOs: 3 } : e)), { expected: 1, runId: GZ_RUN }).errs.length > 0,
    GZ.verifyGzipProvenance(h1Entries, { expected: 2, runId: GZ_RUN }).errs.length > 0,
  ];
  ok(r.code === 0 && sha(fs.readFileSync(outIso)) === X.BASELINE.sha256 && iso.some((e) => e.event === "installed") && !iso.some((e) => e.event === "historical-gzip")
    && parentClean && JSON.stringify(gzLogs) === JSON.stringify(["gzip-t2.1-track-h.jsonl", "gzip-t2.2-track-h.jsonl"]) && provRejects.every(Boolean),
    "T5.3 gzip adapter isolation: never touches the active build even when loaded (0 historical-gzip events, identical artifact); parent process never loaded it; only the identified historical subprocesses (T2.1, T2.2) wrote provenance; missing/foreign/invalid provenance rejected",
    `${iso.length} log events; adapter logs: ${gzLogs.join(", ")}; provenance rejections ${JSON.stringify(provRejects)}`);
} catch (e) {
  ok(false, "transition test aborted", e.stack || e.message);
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}
ok(realState() === before, "real src/legacy/, dist/, historical release artifacts and registries unchanged by the transition tests");
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
