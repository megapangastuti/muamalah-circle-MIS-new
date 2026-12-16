// Engineering Gate — transition tests (Track A step A9). Node built-ins only.
// usage: node scripts/tests/transition.test.mjs        (inside a clone of this repository; needs dist/worker.js)
//
// Every experiment runs in an isolated temporary fixture under the OS temp folder (removed afterwards). Fixtures are
// built from scripts/ + the PINNED historical fragment tree from Git; the real src/legacy/, dist/, the historical release
// artifacts and the registries are never modified (fingerprinted at the end). Temporary fixture repositories use their own
// isolated Git configuration (no user configuration is read). No network.
//
// Groups: T1 source/provenance · T2 Track H independence · T3 Track A acceptance and rejection (dist compatibility,
// equivalents, functional / authorization / resource regressions) · T4 release eligibility (incl. T4.13/T4.14: P1 policy,
// malformed evidence, NOT APPLICABLE only for P1; mandatory A10 and A11) · T5 failure propagation, gzip-adapter isolation,
// (T5.4) P1 classification by verify-all, (T5.5) A10, (T5.6) A11 and (T5.7) A5 MCFITUR-36 polling evidence validation. Fixtures set their source-of-truth policy explicitly where a test depends on it, so the
// tests hold before and after the G5 activation of the real scripts/source-policy.mjs.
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
// Fixture source-of-truth policy setter: sets SOURCE_OF_TRUTH.active in the FIXTURE copy of scripts/source-policy.mjs only
// (never the real file), in either direction. Exactly one policy line must match before and after the replacement.
const POLICY_LINE = /^ {2}active: (?:true|false),.*$/gm;
function setFixturePolicy(F, active) {
  if (typeof active !== "boolean") throw new Error("fixture policy must be a boolean");
  const p = path.join(F, "scripts", "source-policy.mjs");
  const s = fs.readFileSync(p, "utf8");
  const n = (s.match(POLICY_LINE) || []).length;
  if (n !== 1) throw new Error(`fixture policy anchor matched ${n} line(s), expected exactly 1`);
  const want = `  active: ${active}, // FIXTURE ONLY (transition test)`;
  const out = s.replace(POLICY_LINE, want);
  if ((out.match(POLICY_LINE) || []).length !== 1 || out.split(want).length !== 2) throw new Error("fixture policy replacement not applied exactly once");
  fs.writeFileSync(p, out);
}
// fixture: scripts/ + pinned historical src/legacy/ + historical build inputs (+ optional harness, explicit policy, git repo)
// policy: "active" | "inactive" | undefined (= the policy of the real scripts/source-policy.mjs, for policy-independent tests)
function fixture({ harness = false, policy, repo = false } = {}) {
  if (policy !== undefined && policy !== "active" && policy !== "inactive") throw new Error(`unknown fixture policy ${JSON.stringify(policy)}`);
  const F = path.join(TMP, `fx-${++n}`);
  fs.cpSync(path.join(ROOT, "scripts"), path.join(F, "scripts"), { recursive: true });
  P.exportHistoricalSource(F, ["--git-dir=" + GIT_DIR]);
  for (const f of HIST_INPUTS) { fs.mkdirSync(path.dirname(path.join(F, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(F, f)); }
  if (harness) for (const h of ["mcfitur34", "mcfitur35a", "mcfitur36p0a", "mcfitur36"]) fs.cpSync(path.join(ROOT, "alat-uji", h), path.join(F, "alat-uji", h), { recursive: true, filter: (s) => !/[\\/]work([\\/]|$)/.test(path.relative(path.join(ROOT, "alat-uji", h), s)) });
  if (policy !== undefined) setFixturePolicy(F, policy === "active");
  fs.writeFileSync(path.join(F, ".gitignore"), "dist/\nalat-uji/mcfitur34/work/\nalat-uji/mcfitur35a/work/\nalat-uji/mcfitur36p0a/work/\nalat-uji/mcfitur36/work/\n");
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
  // the real registry may declare approved divergences (MCFITUR-35A: HC21, HC23, HC24); the undeclared cases use an explicit
  // registry copy without declarations so they never depend on the real approvals
  const REG0 = { ...structuredClone(REG), declaredDivergences: [] };
  const reg0File = path.join(TMP, "registry-undeclared.json"); fs.writeFileSync(reg0File, JSON.stringify(REG0));
  const NEQ = Object.keys(AE.EQUIVALENTS).length;
  r = node([path.join(ROOT, "alat-uji", "mcfitur34", "run-legacy.mjs"), "--mode", "dist", "--dist", distOf(F1), "--suites", "test-t4"], { env: { MC34_LEGACY_REGISTRY: reg0File } });
  ok(r.code === 1 && /the two builds differ ONLY in the flag line.*undeclared divergence — REVIEW REQUIRED/.test(r.out) && new RegExp(`PASS {2}Track A equivalents ${NEQ}/${NEQ}`).test(r.out), "T3.1 harmless change: the historical comparison HC21 diverges; undeclared → FAIL (review required)", last(r.out, /undeclared|dist mode total/));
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
    undeclared: AE.classifyFailure("test-t4", L, ctx({ registry: REG0 })).reason,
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
  // T3.6b: exercise the actual client-patches integration using the candidate and temporary mutation.
  {
    const f = path.join(ROOT, "dist", "worker.js"), seen = "g31===mc31Gen&&seq===mc19S.relSeenSeq";
    if (!fs.existsSync(f)) ok(false, "T3.6b REL-01 artifact required");
    else {
      const bytes = fs.readFileSync(f), ls = bytes.toString("utf8").split("\n"), js = B.readBlob(ls, "Fn");
      const n = js.split(seen).length - 1;
      let mutant = null;
      if (n === 1) { B.writeBlob(ls, "Fn", js.replace(seen, "seq===mc19S.relSeenSeq")); mutant = mk("seen-mutant", Buffer.from(ls.join("\n"))); }
      const evaluate = (file, runner) => AE.evaluateEquivalents(file, REG, [], runner).results["AE-CLIENT-PATCHES"];
      let mutantProof;
      // REC-01 K1: AE-CLIENT-PATCHES' second evidence subprocess (T3-15, rec01-vrep-behavior.mjs) runs through the same runner after
      // T5-7b; only the T5-7b subprocess result is captured, every subprocess is still really executed and returned unchanged
      const capturingRunner = (cmd, args, o) => { const r = spawnSync(cmd, args, o); if (/rel01-seen-behavior\.mjs$/.test(args[0])) { try { mutantProof = JSON.parse(r.stdout); } catch {} } return r; };
      const good = evaluate(f), bad = mutant && evaluate(mutant, capturingRunner);
      const hash = sha(bytes), proof = JSON.stringify({ suite:"REL-01-T5-7b", artifactSha256:hash, ok:true, normal:[], mutant:["old-session: response updated badge"] });
      // REC-01: one runner serves both evidence subprocesses; the fake replaces only the T5-7b proof
      const fake = output => (cmd, args, o) => (/rel01-seen-behavior\.mjs$/.test(args[0]) ? { status:0, stdout:output } : spawnSync(cmd, args, o));
      const invalid = ["", "{", "{}", JSON.stringify({ suite:"REL-01-T5-7b", artifactSha256:hash, ok:true, normal:[], mutant:[] })].map(out => evaluate(f, fake(out)));
      ok(n === 1 && good.ok && bad && !bad.ok && mutantProof?.normal?.includes("old-session: response updated badge") && invalid.every(x => !x.ok) && evaluate(f, fake(proof)).ok,
        "T3.6b actual T5-7b equivalent rejects generation mutant and invalid subprocess evidence",
        JSON.stringify({ good, bad, invalid }).slice(0, 1000));
    }
  }
  // T3.6c (REC-01): T3-15a/b behavioural evidence — the candidate passes; busy-guard, unlock and reachability
  // mutants of the remaining #vrf handler and missing, malformed, stale or mismatched evidence are rejected.
  {
    const f = path.join(ROOT, "dist", "worker.js");
    if (!fs.existsSync(f)) ok(false, "T3.6c REC-01 artifact required");
    else {
      const bytes = fs.readFileSync(f), base = bytes.toString("utf8").split("\n"), js = B.readBlob(base, "Fn");
      const H0 = 'c("#vrf").onsubmit=async b=>{', H1 = "}catch(w){mc31Fail(w,f)}}", GT = 'if(a==="laporan"||a==="kelola")return Ar(a,n,l,u);';
      const at = js.indexOf(H0), end = js.indexOf(H1, at), handler = at >= 0 && end > at ? js.slice(at, end + H1.length) : null;
      const once = (s) => js.split(s).length === 2;
      const mut = (name, edit) => { const l = base.slice(); B.writeBlob(l, "Fn", edit(js)); return mk("vrep-" + name, Buffer.from(l.join("\n"))); };
      const evalV = (file, runner = spawnSync) => AE.evaluateEquivalents(file, REG, [], runner).results["AE-CLIENT-PATCHES"];
      const ready = !!handler && once(H0) && once(GT) && handler.includes("if(mc31Busy(f))return;");
      const muts = ready ? {
        guard: mut("guard", (s) => s.replace(handler, handler.replace("if(mc31Busy(f))return;", ""))),
        unlock: mut("unlock", (s) => s.replace(handler, handler.replace("catch(w){mc31Fail(w,f)}", 'catch(w){y(w.message,"err"),K(f,!1)}'))),
        reachable: mut("reachable", (s) => s.replace(GT, 'if(a==="kelola")return Ar(a,n,l,u);')),
      } : {};
      const good = evalV(f), bad = Object.fromEntries(Object.entries(muts).map(([k, file]) => [k, evalV(file)]));
      const hash = sha(bytes), fnSha = sha(Buffer.from(js, "utf8"));
      const valid = { suite: "REC-01-T3-15", artifactSha256: hash, decodedFnSha256: fnSha, harnessDecodedSha256: fnSha, harnessSha256: "f".repeat(64), ok: true, passed: AE.VREP_REQUIRED, failed: [], postSites: 1 };
      const fakeV = (out) => (cmd, args, o) => (/rec01-vrep-behavior\.mjs$/.test(args[0]) ? { status: 0, stdout: out } : spawnSync(cmd, args, o));
      const invalid = ["", "{", "{}", { ...valid, artifactSha256: "0".repeat(64) }, { ...valid, decodedFnSha256: "0".repeat(64) }, { ...valid, ok: false },
        { ...valid, failed: ["M1"] }, { ...valid, passed: AE.VREP_REQUIRED.filter((x) => x !== "M2") }, { ...valid, postSites: 2 }, { ...valid, suite: "REL-01-T5-7b" }
        , { ...valid, harnessSha256: undefined }, { ...valid, harnessSha256: "XYZ" }]
        .map((o) => evalV(f, fakeV(typeof o === "string" ? o : JSON.stringify(o))));
      ok(ready && good.ok && Object.keys(bad).length === 3 && Object.values(bad).every((x) => !x.ok && /T3-15/.test(x.info)) && invalid.every((x) => !x.ok) && evalV(f, fakeV(JSON.stringify(valid))).ok,
        "T3.6c actual T3-15 equivalent accepts the candidate and rejects guard / unlock / reachability mutants and missing, malformed, stale or mismatched evidence",
        JSON.stringify({ good, bad, invalid: invalid.map((x) => x.ok) }).slice(0, 1000));
    }
  }
  // T3.6d (REC-01): AE-POLLING-LIFECYCLE accepts the candidate (exactly the four reviewed MCFITUR-46 listener sites) and
  // rejects a duplicated site, a removed site and the removal of the stale-response guard of the clash check.
  {
    const f = path.join(ROOT, "dist", "worker.js");
    if (!fs.existsSync(f)) ok(false, "T3.6d REC-01 artifact required");
    else {
      const base = fs.readFileSync(f, "utf8").split("\n"), js = B.readBlob(base, "Fn");
      // syntax-preserving mutants: S0 is a complete expression (duplicated with the comma operator); in S2 the
      // registration is turned into removeEventListener (one listener fewer, code still valid)
      const S0 = AE.MC46_SITES[0], S2 = AE.MC46_SITES[2], G = "if(my!==seq)return;";
      const once = (s) => js.split(s).length === 2;
      const mut = (name, edit) => { const l = base.slice(); B.writeBlob(l, "Fn", edit(js)); return mk("lsn-" + name, Buffer.from(l.join("\n"))); };
      const evalP = (file) => AE.evaluateEquivalents(file, REG, []).results["AE-POLLING-LIFECYCLE"];
      const ready = once(S0) && once(S2) && js.includes(G);
      const good = evalP(f);
      const bad = ready ? {
        duplicated: evalP(mut("dup", (s) => s.replace(S0, S0 + "," + S0))),
        removed: evalP(mut("rm", (s) => s.replace(S2, S2.replace("addEventListener(", "removeEventListener(")))),
        stale: evalP(mut("stale", (s) => s.split(G).join(""))),
      } : {};
      ok(ready && good.ok && Object.keys(bad).length === 3 && Object.values(bad).every((x) => !x.ok && /MCFITUR-46/.test(x.info)),
        "T3.6d MCFITUR-46 listener sites: candidate accepted; duplicated, removed and stale-guard mutants rejected",
        JSON.stringify({ good, bad }).slice(0, 1000));
    }
  }
  // T3.6e (REC-01): AE-CLIENT-CALLSITES accepts the candidate with the human-approved, candidate-bound manifest.
  // (1) digest binding, through the real equivalent: a changed Fn without a re-reviewed manifest is rejected with BINDING.
  // (2) call-site semantics, separately: the manifest is re-bound (test only) to each mutant's Fn digest so that only the
  //     semantic check can reject; every mutant must be rejected for its specific reason and without any BINDING error.
  // (3) manifest integrity: empty, unapproved, stale and digest-inconsistent manifests are rejected for their reason.
  {
    const f = path.join(ROOT, "dist", "worker.js"), mf = path.join(ROOT, "alat-uji", "rec01", "proposal-d-callsites.json");
    if (!fs.existsSync(f) || !fs.existsSync(mf)) ok(false, "T3.6e REC-01 artifact and approved call-site manifest required");
    else {
      const D = await import(pathToFileURL(path.join(ROOT, "alat-uji", "rec01", "proposal-d-callsites.mjs")).href);
      const base = fs.readFileSync(f, "utf8").split("\n"), js = B.readBlob(base, "Fn"), man = JSON.parse(fs.readFileSync(mf, "utf8"));
      const rFn = B.readBlob(fs.readFileSync(path.join(ROOT, REG.activeReference.file), "utf8").split("\n"), "Fn");
      const once = (a, b, s = js) => (s.split(a).length === 2 ? s.replace(a, b) : null);
      const evalC = (file) => AE.evaluateEquivalents(file, REG, []).results["AE-CLIENT-CALLSITES"];
      const good = evalC(f);
      // (1) binding — real equivalent, unbound mutant
      const lb = base.slice(); B.writeBlob(lb, "Fn", js + "\n;void 0;");
      const bound = evalC(mk("cs-bind", Buffer.from(lb.join("\n"))));
      const bindOk = !bound.ok && /BINDING: manifest\.candidateFn/.test(bound.info);
      // (2) semantics — re-bound manifest, specific reason, no BINDING error
      const KC = 'T("kendali/checkin",{fresh:!0})', rel = once(KC, "null");
      const sem = {
        interval: [js + "\n;setInterval(()=>0,1e3);", /^COUNT: setInterval\(/],
        intervalDuration: [once("setInterval(mc19Ping,6e4)", "setInterval(mc19Ping,6e3)"), /^UNREVIEWED: setInterval .*mc19Ping,6e3/],
        fetchEndpoint: [once('fetch("/api/public/daftar-opsi")', 'fetch("/api/public/daftar-opsi2")'), /^UNREVIEWED: fetch .*daftar-opsi2/],
        endpoint: [once(KC, 'T("kendali/checkout",{fresh:!0})'), /^UNREVIEWED: T .*"kendali\/checkout"/],
        method: [once('T("kendali/checkin",{method:"PUT"', 'T("kendali/checkin",{method:"POST"'), /^UNREVIEWED: T .*POST "kendali\/checkin"/],
        prefix: [once('T(`projects/${a}/acara`,{method:"POST",body:{newToken:!0}})', 'T(`projects/${a}/akses`,{method:"POST",body:{newToken:!0}})'), /^UNREVIEWED: T .*\/akses`/],
        relocated: [rel && once("function mcSData(){", "function mcSData(){void 0&&" + KC + ";", rel), /^UNREVIEWED: T .* in mcSData/],
      };
      const semRes = Object.fromEntries(Object.entries(sem).map(([k, [m, re]]) => {
        if (!m) return [k, "mutant not built"];
        const errs = D.callSiteErrors(m, rFn, { ...man, candidateFn: D.sha(m) });
        return [k, errs.some((e) => re.test(e)) && !errs.some((e) => /^BINDING:/.test(e)) ? true : errs.slice(0, 2).join(" | ") || "not rejected"];
      }));
      // (3) manifest integrity
      const e0 = man.sites[0];
      const badMan = {
        empty: [{ ...man, sites: [] }, /^ENTRY: .*missing or empty/],
        unapproved: [{ ...man, sites: [{ ...e0, approval: "" }, ...man.sites.slice(1)] }, /^APPROVAL: /],
        stale: [{ ...man, sites: [...man.sites, { ...e0, guard: e0.guard + "x", sha256: D.identity(e0.kind, e0.owner, e0.guard + "x", e0.expression) }] }, /^STALE: /],
        digest: [{ ...man, sites: [{ ...e0, expression: e0.expression + " " }, ...man.sites.slice(1)] }, /^ENTRY: .*digest does not match/],
      };
      const manRes = Object.fromEntries(Object.entries(badMan).map(([k, [m, re]]) => [k, D.callSiteErrors(js, rFn, m).some((e) => re.test(e))]));
      // (4) K2: only the verified pinned reference Fn itself is accepted without a manifest (the real equivalent on the
      //     canonical artifact is covered by T3.8); a modified Fn, an invalid reference or the candidate are not
      const k2 = { canonical: D.isPinnedReferenceFn(rFn, rFn), modified: !D.isPinnedReferenceFn(rFn + ";", rFn), invalidRef: !D.isPinnedReferenceFn(rFn + " ", rFn + " "), tamperedRef: !D.isPinnedReferenceFn(rFn, rFn + " "), candidate: !D.isPinnedReferenceFn(js, rFn) };
      ok(good.ok && bindOk && Object.values(semRes).every((x) => x === true) && Object.values(manRes).every(Boolean) && Object.values(k2).every(Boolean),
        "T3.6e reviewed call sites: candidate accepted; unbound Fn change rejected (BINDING); interval / fetch / T same-count replacements, new interval, same-prefix and relocation rejected for their specific reason; empty, unapproved, stale and digest-inconsistent manifests rejected; only the verified pinned reference Fn is exempt from the manifest",
        JSON.stringify({ good, bound, semRes, manRes, k2 }).slice(0, 1000));
    }
  }
  const presenceOn = Buffer.from(replaceOnce(canonBytes.toString("utf8"), "\nvar MC31_PRESENCE = !1;\n", "\nvar MC31_PRESENCE = !0;\n"));
  const critical = Buffer.from(replaceOnce(canonBytes.toString("utf8"), "\nexport { Hc as default", '\nasync function gateFixture(e) { return M(e, "proj:x", null); }\nexport { Hc as default'));
  const e4 = AE.evaluateEquivalents(withProv(mk("pres", presenceOn)), REG, []).results, e5 = AE.evaluateEquivalents(withProv(mk("crit", critical)), REG, []).results, e6 = AE.evaluateEquivalents(mk("noprov", canonBytes), REG, []).results;
  ok(!e4["AE-PRESENCE-FLAG"].ok && !e5["AE-CRITICAL-READS"].ok && !e6["AE-LINEAGE"].ok, "T3.7 presence switch, reverted strict critical read and missing provenance are detected by their equivalents", [e4["AE-PRESENCE-FLAG"].info, e5["AE-CRITICAL-READS"].info, e6["AE-LINEAGE"].info].join(" | "));
  const e7 = AE.evaluateEquivalents(withProv(mk("canon", canonBytes)), REG, []).results;
  ok(Object.keys(AE.EQUIVALENTS).every((k) => e7[k]?.ok), `T3.8 all ${NEQ} equivalents pass on the canonical artifact`, Object.keys(AE.EQUIVALENTS).filter((k) => !e7[k]?.ok).map((k) => `${k}: ${e7[k]?.info}`).join(" | ") || Object.keys(e7).length);

  // T3.16 — AE-NOTIF-READS (MCFITUR-35A, HC24) rejects an extra raw read, a delay, a retry, a runtime duplicate read, a
  // changed strict-key rule and a missing strict delegation (temporary copies of the real active artifact dist/worker.js)
  const activeDist = path.join(ROOT, "dist", "worker.js");
  if (fs.existsSync(activeDist)) {
    const act = fs.readFileSync(activeDist, "utf8");
    const ref = fs.readFileSync(path.join(ROOT, REG.activeReference.file), "utf8");
    const nrFunction = ref.match(/^async function nr\(a, e\) \{[\s\S]*?^}/m)?.[0];
    if (!nrFunction) throw new Error("T3.16 reference nr fixture is missing");
    const addFunction = (s, fn) => replaceOnce(s, "\nexport { Hc as default", `\n${fn}\nexport { Hc as default`);
    const renamedNr = (s) => addFunction(s, replaceOnce(nrFunction, "function nr(", "function nrRenamed("));
    const reformattedNr = (s) => addFunction(s, replaceOnce(nrFunction, "nr(a, e) {", "nr(a,e){"));
    const seenRead = 'let j = await e.MC_KV.get("seen:" + f.email);';
    const removeSeenRead = (s) => replaceOnce(s, seenRead, "let j = null;");
    const READER_TRY = 'async function mc35ReadList(a, e) {\n  let t, v;\n  try {\n    t = await a.MC_KV.get(e);\n  } catch {\n    return { ok: !1, why: "read" };\n  }';
    const muts = {
      extraRawRead: (s) => replaceOnce(s, "\nexport { Hc as default", '\nasync function nrFixture(e) { return e.MC_KV.get("x"); }\nexport { Hc as default'),
      delayInReader: (s) => replaceOnce(s, "async function mc35ReadList(a, e) {\n  let t, v;\n", "async function mc35ReadList(a, e) {\n  let t, v;\n  await new Promise((r) => setTimeout(r, 50));\n"),
      retryInReader: (s) => replaceOnce(s, READER_TRY, 'async function mc35ReadList(a, e) {\n  let t, v;\n  try {\n    t = await a.MC_KV.get(e);\n  } catch {\n    try { t = await a.MC_KV.get(e); } catch { return { ok: !1, why: "read" }; }\n  }'),
      duplicateReadInQ: (s) => replaceOnce(s, "        r = await mc35ReadList(a, s);\n", "        r = (await mc35ReadList(a, s), await mc35ReadList(a, s));\n"),
      strictRuleChanged: (s) => replaceOnce(s, "  mc31StrictKeyRe = /^(?:(?:proj|projinv|", "  mc31StrictKeyRe = /^(?:(?:proj|projinvx|"),
      noStrictDelegation: (s) => replaceOnce(s, "if (mc31IsStrictKey(e)) return (await U(a, e, i, t), !0);", "if (!1) return (await U(a, e, i, t), !0);"),
      // MCFITUR-59 proposal: only the listed reference function may take its raw read with it; any other removal still fails
      unattributedReadRemoved: removeSeenRead,
      // MCFITUR-59 AP-E2 proposal (independent review): the removed function is gone but its exact read line survives in
      // another (renamed / relocated) function — the read did not disappear, so the -1 credit must not make it pass
      relocatedRemovedRead: (s) => replaceOnce(s, "\nexport { Hc as default", '\nasync function nrRelocated(a, e) {\n  let i = (a.MC_KV && JSON.parse((await a.MC_KV.get("access_cfg")) || "null")) || {};\n  return i;\n}\nexport { Hc as default'),
    };
    // MCFITUR-37A (MCFITUR-37A-PHASE-3-OWNER-APPROVAL): mutants of the approved Qn (only when the active artifact has it)
    const QN_REREAD = '      r = (await k.get("digest:" + n)) ?? null;\n';
    const has37a = act.includes(QN_REREAD);
    if (has37a) Object.assign(muts, {
      qnThirdReread: (s) => replaceOnce(s, QN_REREAD, QN_REREAD + '      await k.get("digest:" + n);\n'),
      qnExtraRawGet: (s) => replaceOnce(s, QN_REREAD, '      r = (await k.get("digest:" + n)) ?? (await a.MC_KV.get("digest:" + n)) ?? null;\n'),
      qnDelay: (s) => replaceOnce(s, QN_REREAD, QN_REREAD + "      await new Promise((z) => setTimeout(z, 50));\n"),
      rawReadOutsideQn: (s) => replaceOnce(s, "\nexport { Hc as default", '\nasync function nrFixture2(e) { return e.MC_KV.raw.get("x"); }\nexport { Hc as default'),
    });
    const sourceMutants = {
      renamedNrRetained: renamedNr,
      reformattedNrRetained: reformattedNr,
      renamedNrPlusUnrelatedRemoval: (s) => removeSeenRead(renamedNr(s)),
      reformattedNrPlusUnrelatedRemoval: (s) => removeSeenRead(reformattedNr(s)),
      sameCountRewrittenRead: (s) => addFunction(removeSeenRead(s), 'async function nrRewritten(a) { return a.MC_KV.get(("access_cfg")); }'),
      otherAccessCfgReadRemoved: (s) => addFunction(replaceOnce(s,
        'let v = JSON.parse((await e.MC_KV.get("access_cfg")) || "{}"),', 'let v = {},'),
      'async function nrReplacement(a) { return a.MC_KV.get("access_cfg"); }'),
      duplicateExistingRead: (s) => replaceOnce(s, seenRead, `${seenRead}\n        {\n          ${seenRead}\n        }`),
      whitespaceInKeyChanged: (s) => replaceOnce(s, seenRead, seenRead.replace('"seen:"', '"seen: "')),
      commentReadDecoy: (s) => replaceOnce(s, seenRead, `/*\n        ${seenRead}\n        */ let j = null;`),
      stringReadDecoy: (s) => replaceOnce(s, seenRead, `let j = '${seenRead}';`),
      fakeDeclarationInComment: (s) => addFunction(s, 'async function nrComment(a) {\n/*\nasync function Fo(a, e, i) {\n*/\n  return a.MC_KV.get("access_cfg");\n}'),
      spacedGet: (s) => addFunction(s, 'async function nrSpaced(a) { return a.MC_KV /* trivia */ . get("access_cfg"); }'),
      optionalGet: (s) => addFunction(s, 'async function nrOptional(a) { return a.MC_KV?.get("access_cfg"); }'),
      computedGet: (s) => addFunction(s, 'async function nrComputed(a) { return a.MC_KV["get"]("access_cfg"); }'),
      aliasedGet: (s) => addFunction(s, 'async function nrAlias(a) { const kv = a.MC_KV; return kv.get("access_cfg"); }'),
      destructuredGet: (s) => addFunction(s, 'async function nrDestructured(a) { const { MC_KV: kv } = a; return kv.get("access_cfg"); }'),
      readerReadSubstitution: (s) => replaceOnce(s, READER_TRY, replaceOnce(READER_TRY, 'get(e)', 'get("access_cfg")')),
    };
    const nr = {};
    for (const [k, f] of Object.entries(muts)) {
      const mutated = f(act), file = mk("nr-" + k, Buffer.from(mutated));
      const res = AE.evaluateEquivalents(file, REG, []).results["AE-NOTIF-READS"];
      const source = AE.notifReadsSource(mutated, ref);
      nr[k] = { rejected: res?.ok === false, info: res?.info || "", source };
    }
    for (const [k, mutate] of Object.entries(sourceMutants)) {
      const source = AE.notifReadsSource(mutate(act), ref);
      nr[k] = { rejected: source.ok === false, info: source.info, source };
    }
    const pos = AE.evaluateEquivalents(activeDist, REG, []).results["AE-NOTIF-READS"];
    const refControl = AE.removedReadCredit(ref, ref);
    const activeControl = AE.removedReadCredit(act, ref);
    const literalControl = addFunction(act, 'function nrLiteralControl() { /* function nr() {} */ return "async function Fo(a,e,i){"; }');
    const positive = pos?.ok === true && AE.notifReadsSource(ref, ref).ok && refControl.credit === 0 &&
      refControl.errs.length === 0 && activeControl.credit === 1 && activeControl.errs.length === 0 &&
      /attributed removal in nr/.test(pos.info) && AE.notifReadsSource(literalControl, ref).ok;
    const allRejected = Object.values(nr).every((x) => x.rejected);
    // the duplicate read keeps every source count unchanged: only the runtime part can (and must) reject it
    const runtimeOnly = nr.duplicateReadInQ.source.ok === true && /runtime: .*(unchanged|at most once)/.test(nr.duplicateReadInQ.info);
    // MCFITUR-37A mutants: rejected by the source profile for the specific reason (not only by the hash pin)
    const QN_WHY = { qnThirdReread: /exactly 2 approved k\.get re-reads \(found 3\)/, qnExtraRawGet: /exactly 1 a\.MC_KV\.get \(found 2\)/, qnDelay: /Qn contains a delay \/ retry construct/, rawReadOutsideQn: /raw KV access \(\.raw\) outside Qn/ };
    const qnReasons = !has37a || Object.entries(QN_WHY).every(([k, re]) => nr[k].source.ok === false && re.test(nr[k].source.info) && /Qn differs from the approved|outside Qn/.test(nr[k].source.info));
    const seenMissing = /reference read missing in Fo: .*"seen:"/;
    const why = {
      extraRawRead: [/unexpected read in nrFixture:/],
      delayInReader: [/mc35ReadList contains a loop \/ retry \/ delay construct/],
      retryInReader: [/calls not attributable to mc35ReadList.*\(\+2 in mc35ReadList/, /unexpected read in mc35ReadList: try/],
      strictRuleChanged: [/strict-key rule or its cache bypass changed/],
      noStrictDelegation: [/mc35Put does not delegate strict keys/],
      unattributedReadRemoved: [seenMissing],
      relocatedRemovedRead: [/unexpected read in nrRelocated:/],
      renamedNrRetained: [/unexpected read in nrRenamed:/],
      reformattedNrRetained: [/retained reference function nr has a changed declaration/],
      renamedNrPlusUnrelatedRemoval: [seenMissing, /unexpected read in nrRenamed:/],
      reformattedNrPlusUnrelatedRemoval: [seenMissing, /retained reference function nr has a changed declaration/],
      sameCountRewrittenRead: [seenMissing, /unexpected read in nrRewritten:.*get\(\("access_cfg"\)\)/],
      otherAccessCfgReadRemoved: [/reference read missing in Fo: .*"access_cfg"/, /unexpected read in nrReplacement:/],
      duplicateExistingRead: [/unexpected read in Fo: .*"seen:"/],
      whitespaceInKeyChanged: [seenMissing, /unexpected read in Fo: .*"seen: "/],
      commentReadDecoy: [/code sites disagree with the literal raw-read count/],
      stringReadDecoy: [/code sites disagree with the literal raw-read count/],
      fakeDeclarationInComment: [/unexpected read in nrComment:/],
      spacedGet: [/noncanonical direct read in nrSpaced/],
      optionalGet: [/unexpected read in nrOptional:/],
      computedGet: [/computed property on MC_KV/],
      aliasedGet: [/unexpected MC_KV binding use in nrAlias:/],
      destructuredGet: [/unexpected MC_KV binding use in nrDestructured:/],
      readerReadSubstitution: [/unexpected read in mc35ReadList: .*"access_cfg"/],
    };
    const reasonFailures = Object.entries(why).filter(([k, patterns]) =>
      nr[k].source.ok || !patterns.every((re) => re.test(nr[k].source.info)));
    const noE2Credit = ["unattributedReadRemoved", "relocatedRemovedRead", ...Object.keys(sourceMutants)]
      .every((k) => !nr[k].source.info.includes("attributed removal in nr:"));
    const negatives = allRejected && runtimeOnly && qnReasons && noE2Credit && reasonFailures.length === 0;
    ok(positive && negatives,
      "T3.16 AE-NOTIF-READS: canonical and active artifacts pass; rejects invalid read attribution, extra reads, delay/retry, runtime duplicates and strict-key regressions" + (has37a ? "; preserves the four MCFITUR-37A Qn checks" : ""),
      positive && negatives ? `${Object.keys(nr).length}/${Object.keys(nr).length} rejected for the asserted reasons; three source controls pass; active: ${pos.info}` :
        JSON.stringify({ positive, runtimeOnly, qnReasons, noE2Credit, reasonFailures: reasonFailures.map(([k]) => [k, nr[k].source.info]),
          accepted: Object.entries(nr).filter(([, result]) => !result.rejected).map(([k]) => k), active: pos }));
  } else ok(false, "T3.16 AE-NOTIF-READS negative tests need dist/worker.js (run node scripts/build.mjs)");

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
  ok(Object.values(vd).every(Boolean) && AE.validateDeclarations(reg).errors.length === 0 && AE.validateDeclarations(REG).errors.length === 0, "T3.14 invalid declarations are rejected (not an array, missing reason/approval, personal data, unregistered pattern, variant pin, trivial, unknown suite/field, bad digest, duplicate); the real registry (with its approved declarations) and a complete declaration are valid", JSON.stringify(vd));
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
  // Evidence as verify-all.mjs --track all records it under the fixture's policy: every MANDATORY_STEPS entry (H1–H4, A1–A11) PASS; P1 PASS before
  // activation, NOT APPLICABLE (with reason, never PASS) after activation; sourceOfTruth.active = the policy.
  const evidenceFile = (F) => path.join(F, "alat-uji", "mcfitur34", "work", "verify-all.json");
  const writeEvidence = (F, value) => { const f = evidenceFile(F); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(value)); };
  const evidence = (F, over = {}, { active = true } = {}) => {
    const d = distOf(F), b = fs.readFileSync(d);
    const p1 = active ? { id: P.POLICY_STEP, status: P.STEP_STATUS.NOT_APPLICABLE, reason: P.POLICY_STEP_NOT_APPLICABLE_REASON } : { id: P.POLICY_STEP, status: P.STEP_STATUS.PASS };
    const ev = { runId: "fixture", track: "all", mode: "full", ok: true, inputsUnchanged: true, isolationErrors: [], sourceOfTruth: { active }, sourceState: { commit: gitIn(F, ["rev-parse", "HEAD"]), tree: gitIn(F, ["rev-parse", "HEAD^{tree}"]), clean: true, changes: 0 }, artifact: { sha256: sha(b), bytes: b.length, provenanceSha256: sha(fs.readFileSync(P.provenancePath(d))), source: P.sourceIdentity(path.join(F, "src", "legacy")) }, steps: [...P.MANDATORY_STEPS.map((id) => ({ id, status: P.STEP_STATUS.PASS })), p1] };
    const out = typeof over === "function" ? over(ev) || ev : { ...ev, ...over };
    writeEvidence(F, out);
  };
  const release = (F, args) => node([path.join(F, "scripts", "release.mjs"), ...args], { cwd: F, env: GIT_ENV });
  // a refusal must be a controlled REFUSED report (exit 1, nothing written), never an uncaught exception
  const controlledRefusal = (x, re) => x.code === 1 && /release: REFUSED — nothing was written/.test(x.out) && re.test(x.out) && !/TypeError|ReferenceError|SyntaxError|\n\s+at /.test(x.out);
  const R = fixture({ policy: "active", repo: true });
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
  const refused = (label, prep, re) => { const F = fixture({ policy: "active", repo: true }); build(F); evidence(F); prep(F); const x = release(F, ["--id", "33", "--check"]); ok(x.code === 1 && re.test(x.out) && !fs.existsSync(path.join(F, "worker-v2-MCFITUR-33.js")), label, last(x.out, re)); };
  refused("T4.5 stale evidence (new commit after verification) → refused", (F) => { fs.appendFileSync(path.join(F, "scripts", "README.txt"), "x\n"); gitIn(F, ["add", "-A"]); gitIn(F, ["commit", "-qm", "later"]); }, /stale verification evidence: produced at commit/);
  refused("T4.6 dirty working tree → refused", (F) => fs.appendFileSync(frag(F, "22-legacy-ms.js"), "// uncommitted\n"), /working tree is not clean/);
  refused("T4.7 artifact substitution after verification → refused", (F) => { const d = distOf(F); const b = fs.readFileSync(d); b[1000] ^= 1; fs.writeFileSync(d, b); }, /artifact substitution/);
  refused("T4.8 incomplete verification (--track active only, quick mode, a step NOT RUN) → refused", (F) => evidence(F, (ev) => { ev.track = "active"; ev.mode = "quick"; ev.steps[2].status = "NOT RUN"; }), /covers --track active[\s\S]*quick run[\s\S]*missing or not passing: H3/);
  refused("T4.9 failed verification or changed harness inputs → refused", (F) => evidence(F, { ok: false, inputsUnchanged: false }), /not a successful run[\s\S]*changed harness inputs/);
  refused("T4.10 provenance record replaced after verification → refused", (F) => { const p = P.provenancePath(distOf(F)); fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace('"builder"', '"builder" ')); }, /provenance record differs from the one the evidence recorded/);
  refused("T4.11 missing evidence → refused", (F) => fs.rmSync(path.join(F, "alat-uji", "mcfitur34", "work", "verify-all.json")), /verification evidence missing/);
  // pre-activation refusal stays tested after G5: the fixture policy is set to inactive explicitly (never inherited)
  const Rp = fixture({ repo: true, policy: "inactive" }); build(Rp); evidence(Rp, {}, { active: false });
  r = release(Rp, ["--id", "32"]);
  ok(r.code === 1 && /source-of-truth transition not activated/.test(r.out) && !fs.existsSync(path.join(Rp, "worker-v2-MCFITUR-32.js")), "T4.12 before G5 activation the real policy refuses every release snapshot", last(r.out, /not activated/));

  // T4.13 — P1 policy and malformed evidence: every case is a controlled refusal (exit 1, nothing written, no exception);
  // valid evidence on the same fixture is eligible before and after the cases (each refusal is caused by its own defect)
  const RX = fixture({ policy: "active", repo: true }); build(RX);
  const x13 = (label, write, re) => { write(); const x = release(RX, ["--id", "33", "--check"]); return { label, ok: controlledRefusal(x, re) && !fs.existsSync(path.join(RX, "worker-v2-MCFITUR-33.js")), info: last(x.out, re) }; };
  const withSteps = (f) => (ev) => { ev.steps = f(ev.steps); return ev; };
  evidence(RX); const pos13a = release(RX, ["--id", "33", "--check"]);
  const c13 = [
    x13("P1 PASS after activation", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "P1" ? { id: "P1", status: "PASS" } : x)))), /P1 recorded as PASS under the activated policy/),
    x13("P1 missing", () => evidence(RX, withSteps((s) => s.filter((x) => x.id !== "P1"))), /P1 \(pre-activation identity gate\) missing from the evidence/),
    x13("P1 FAIL after activation", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "P1" ? { id: "P1", status: "FAIL" } : x)))), /P1 status "FAIL" under the activated policy, expected NOT APPLICABLE/),
    x13("policy evidence active=false", () => evidence(RX, (ev) => { ev.sourceOfTruth = { active: false }; }), /inconsistent source-of-truth policy evidence/),
    x13("policy evidence missing", () => evidence(RX, (ev) => { delete ev.sourceOfTruth; }), /inconsistent source-of-truth policy evidence/),
    x13("policy evidence mistyped (\"true\")", () => evidence(RX, (ev) => { ev.sourceOfTruth = { active: "true" }; }), /inconsistent source-of-truth policy evidence/),
    x13("null evidence", () => writeEvidence(RX, null), /verification evidence is not a JSON object/),
    x13("array evidence", () => writeEvidence(RX, [{ ok: true }]), /verification evidence is not a JSON object/),
    x13("number evidence", () => writeEvidence(RX, 42), /verification evidence is not a JSON object/),
    x13("string evidence", () => writeEvidence(RX, "ok"), /verification evidence is not a JSON object/),
    x13("boolean evidence", () => writeEvidence(RX, true), /verification evidence is not a JSON object/),
    x13("isolationErrors missing", () => evidence(RX, (ev) => { delete ev.isolationErrors; }), /isolation errors \(or the record is missing or malformed\)/),
    x13("isolationErrors number", () => evidence(RX, { isolationErrors: 1 }), /isolation errors \(or the record is missing or malformed\)/),
    x13("isolationErrors string", () => evidence(RX, { isolationErrors: "none" }), /isolation errors \(or the record is missing or malformed\)/),
    x13("steps missing", () => evidence(RX, (ev) => { delete ev.steps; }), /verification evidence steps missing or not an array/),
    x13("steps object", () => evidence(RX, { steps: { H1: "PASS" } }), /verification evidence steps missing or not an array/),
    x13("steps string", () => evidence(RX, { steps: "all PASS" }), /verification evidence steps missing or not an array/),
    x13("step entries null/primitive", () => evidence(RX, withSteps((s) => [...s, null, 7, "PASS"])), /invalid step status value\(s\)/),
  ];
  evidence(RX); const pos13b = release(RX, ["--id", "33", "--check"]);
  // pre-activation counterpart: P1 recorded as NOT APPLICABLE before activation is rejected for its own reason
  const RpNa = fixture({ policy: "inactive", repo: true }); build(RpNa);
  evidence(RpNa, withSteps((s) => s.map((x) => (x.id === "P1" ? { id: "P1", status: "NOT APPLICABLE", reason: "fixture" } : x))), { active: false });
  const xPre = release(RpNa, ["--id", "33", "--check"]);
  c13.push({ label: "P1 NOT APPLICABLE before activation", ok: controlledRefusal(xPre, /P1 recorded as NOT APPLICABLE before activation/) && /source-of-truth transition not activated/.test(xPre.out), info: last(xPre.out, /NOT APPLICABLE before activation/) });
  const bad13 = c13.filter((c) => !c.ok);
  ok(pos13a.code === 0 && pos13b.code === 0 && /"eligible": true/.test(pos13b.out) && bad13.length === 0,
    `T4.13 P1 policy and malformed evidence → refused (${c13.length} cases: P1 PASS / missing / FAIL after activation, P1 NOT APPLICABLE before activation, inconsistent / missing / mistyped policy evidence, null / array / primitive evidence, missing or mistyped isolationErrors, missing or mistyped steps, null or primitive step entries); valid evidence stays eligible`,
    bad13.length ? "failed: " + bad13.map((c) => `${c.label} (${c.info})`).join("; ") : `${c13.length}/${c13.length} refused`);

  // T4.14 — no other stage may be NOT APPLICABLE; malformed stage records are refused
  const c14 = [
    x13("A5 NOT APPLICABLE", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A5" ? { id: "A5", status: "NOT APPLICABLE", reason: "fixture" } : x)))), /NOT APPLICABLE is allowed only for P1 under the activated policy, not for mandatory step\(s\): A5/),
    x13("H2 NOT APPLICABLE", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "H2" ? { id: "H2", status: "NOT APPLICABLE", reason: "fixture" } : x)))), /not for mandatory step\(s\): H2/),
    x13("mandatory stage A7 missing", () => evidence(RX, withSteps((s) => s.filter((x) => x.id !== "A7"))), /mandatory verification steps missing or not passing: A7/),
    x13("duplicate stage H1", () => evidence(RX, withSteps((s) => [...s, { id: "H1", status: "PASS" }])), /duplicate verification step id\(s\): H1/),
    x13("unexpected stage X9", () => evidence(RX, withSteps((s) => [...s, { id: "X9", status: "PASS" }])), /unexpected verification step id\(s\): X9/),
    x13("invalid status value", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A2" ? { id: "A2", status: "OK" } : x)))), /invalid step status value\(s\): A2="OK"/),
    x13("stage NOT RUN", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A9" ? { id: "A9", status: "NOT RUN" } : x)))), /missing or not passing: A9[\s\S]*failed or not-run steps/),
    // MCFITUR-35A: the notification-integrity stage A10 is mandatory for release eligibility
    x13("MCFITUR-35A stage A10 missing", () => evidence(RX, withSteps((s) => s.filter((x) => x.id !== "A10"))), /mandatory verification steps missing or not passing: A10/),
    x13("MCFITUR-35A stage A10 FAIL", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A10" ? { id: "A10", status: "FAIL" } : x)))), /missing or not passing: A10/),
    x13("MCFITUR-35A stage A10 NOT RUN", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A10" ? { id: "A10", status: "NOT RUN" } : x)))), /missing or not passing: A10/),
    x13("MCFITUR-35A stage A10 NOT APPLICABLE", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A10" ? { id: "A10", status: "NOT APPLICABLE", reason: "fixture" } : x)))), /not for mandatory step\(s\): A10/),
    // MCFITUR-36-P0A: the runtime-configuration-integrity stage A11 is mandatory for release eligibility
    x13("MCFITUR-36-P0A stage A11 missing", () => evidence(RX, withSteps((s) => s.filter((x) => x.id !== "A11"))), /mandatory verification steps missing or not passing: A11/),
    x13("MCFITUR-36-P0A stage A11 FAIL", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A11" ? { id: "A11", status: "FAIL" } : x)))), /missing or not passing: A11/),
    x13("MCFITUR-36-P0A stage A11 NOT RUN", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A11" ? { id: "A11", status: "NOT RUN" } : x)))), /missing or not passing: A11/),
    x13("MCFITUR-36-P0A stage A11 NOT APPLICABLE", () => evidence(RX, withSteps((s) => s.map((x) => (x.id === "A11" ? { id: "A11", status: "NOT APPLICABLE", reason: "fixture" } : x)))), /not for mandatory step\(s\): A11/),
    x13("MCFITUR-36-P0A stage A11 duplicated", () => evidence(RX, withSteps((s) => [...s, { id: "A11", status: "PASS" }])), /duplicate verification step id\(s\): A11/),
  ];
  evidence(RX); const pos14 = release(RX, ["--id", "33", "--check"]);
  const bad14 = c14.filter((c) => !c.ok);
  ok(pos14.code === 0 && bad14.length === 0,
    `T4.14 NOT APPLICABLE only for P1: any other mandatory stage marked NOT APPLICABLE, a missing, duplicate, unexpected, invalid-status or NOT RUN stage → refused (${c14.length} cases); valid evidence stays eligible`,
    bad14.length ? "failed: " + bad14.map((c) => `${c.label} (${c.info})`).join("; ") : `${c14.length}/${c14.length} refused`);

  // ======================================================================= T5
  section("T5 failure propagation and adapter isolation");
  r = node([path.join(ROOT, "scripts", "verify-all.mjs"), "--track", "bogus"]);
  ok(r.code === 2 && /usage/.test(r.out), "T5.1 unknown verification track → non-zero exit (usage)");
  const Fv = fixture({ harness: true }); fs.rmSync(frag(Fv, "20-notifications-Q.js"));
  r = node([path.join(Fv, "scripts", "verify-all.mjs"), "--track", "active"], { cwd: Fv });
  ok(r.code === 1 && /FAIL +A1 /.test(r.out) && /NOT RUN +A2 /.test(r.out) && new RegExp(`FAIL {2}track active: 0 PASS, 1 FAIL, ${P.MANDATORY_STEPS.filter((x) => /^A/.test(x)).length - 1} NOT RUN`).test(r.out), "T5.2 a failing mandatory step propagates: build failure → dependent steps NOT RUN → non-zero exit", last(r.out, /track active:/));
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

  // T5.4 — verify-all --track all classifies P1 by policy in its output, JSON evidence and exit code (fixtures with a
  // failing build, so the run is short and must fail): activated → P1 NOT APPLICABLE with reason, never PASS, not counted
  // as PASS; inactive → P1 is a real step (here NOT RUN after the failed build), never NOT APPLICABLE.
  const runGate = (policy) => {
    const F = fixture({ harness: true, policy }); fs.rmSync(frag(F, "20-notifications-Q.js"));
    const x = node([path.join(F, "scripts", "verify-all.mjs"), "--track", "all"], { cwd: F });
    let j = null; try { j = JSON.parse(fs.readFileSync(path.join(F, "alat-uji", "mcfitur34", "work", "verify-all.json"), "utf8")); } catch {}
    const m = x.out.match(/^(PASS|FAIL) {2}track all: (\d+) PASS, (\d+) FAIL, (\d+) NOT RUN, (\d+) NOT APPLICABLE/m);
    const p1 = j?.steps?.filter((s) => s.id === "P1") || [];
    const passCount = j?.steps?.filter((s) => s.status === "PASS").length;
    return { x, j, m, p1, passCount };
  };
  const ga = runGate("active"), gi = runGate("inactive");
  const activeOk = ga.x.code === 1 && /^NOT APPLICABLE {2}P1 {2}pre-activation identity gate — source-of-truth transition activated \(G5\)/m.test(ga.x.out) && !/^PASS +P1 /m.test(ga.x.out)
    && ga.m && ga.m[1] === "FAIL" && ga.m[5] === "1" && ga.j && ga.j.ok === false && ga.j.sourceOfTruth?.active === true
    && ga.p1.length === 1 && ga.p1[0].status === "NOT APPLICABLE" && typeof ga.p1[0].reason === "string" && ga.p1[0].reason.length > 0
    && ga.j.summary?.notApplicable === 1 && ga.j.summary?.pass === ga.passCount && +ga.m[2] === ga.passCount
    && Array.isArray(ga.j.policyErrors) && ga.j.policyErrors.some((e) => /mandatory verification steps missing or not passing/.test(e)) && !ga.j.policyErrors.some((e) => /P1/.test(e));
  const inactiveOk = gi.x.code === 1 && !/^NOT APPLICABLE /m.test(gi.x.out) && gi.m && gi.m[1] === "FAIL" && gi.m[5] === "0"
    && gi.j && gi.j.ok === false && gi.j.sourceOfTruth?.active === false && gi.p1.length === 1 && gi.p1[0].status === "NOT RUN" && gi.j.summary?.notApplicable === 0;
  ok(activeOk && inactiveOk,
    "T5.4 verify-all --track all: activated policy → P1 NOT APPLICABLE with reason in output and JSON, never PASS, counted separately (summary and JSON agree), failures still exit non-zero; inactive policy → P1 is a real step, never NOT APPLICABLE",
    `active: ${ga.m ? ga.m[0] : "no summary"} (P1 ${ga.p1.map((s) => s.status).join("/")}); inactive: ${gi.m ? gi.m[0] : "no summary"} (P1 ${gi.p1.map((s) => s.status).join("/")})`);

  // T5.5 — A10 evidence validation (alat-uji/mcfitur35a/evidence.mjs, used by verify-all): missing, failed, stale, foreign
  // or incomplete MCFITUR-35A evidence is rejected; skipped or not-run scenarios never count as PASS
  {
    const EV = await import(pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur35a", "evidence.mjs")).href);
    const exp = { scenarios: 2, checks: 3, resourceWorkloads: 1, resourceAssertions: 2 };
    const good = () => ({ suite: "mcfitur35a/test-notif-integrity", runId: "run-1", artifact: { sha256: "a".repeat(64) }, ok: true, summary: { scenarios: 2, pass: 2, fail: 0, checks: 3, failedChecks: 0 }, resources: { workloads: 1, assertions: 2, failed: 0, rows: [{ ok: true }, { ok: true }] }, results: [{ id: "N01", ok: true, checks: [{ ok: true }, { ok: true }] }, { id: "C01", ok: true, checks: [{ ok: true }] }] });
    const v = (j) => EV.notifIntegrityEvidenceErrors(j, { runId: "run-1", artifactSha256: "a".repeat(64), expect: exp });
    const mut = (f) => { const j = good(); f(j); return j; };
    const cases = {
      missing: v(null), array: v([good()]),
      failedRun: v(mut((j) => { j.ok = false; j.summary.pass = 1; j.summary.fail = 1; j.results[1].ok = false; })),
      failedCheckOnly: v(mut((j) => { j.results[0].checks[1].ok = false; })),
      stale: v(mut((j) => { j.runId = "run-0"; })), noRunId: v(mut((j) => { delete j.runId; })),
      otherArtifact: v(mut((j) => { j.artifact.sha256 = "b".repeat(64); })),
      fewerScenarios: v(mut((j) => { j.results.pop(); j.summary.scenarios = 1; j.summary.pass = 1; j.summary.checks = 2; })),
      skippedScenario: v(mut((j) => { j.results[1] = { id: "C01", ok: true, skipped: true, checks: [] }; })),
      resourcesMissing: v(mut((j) => { delete j.resources; })),
      resourceFailed: v(mut((j) => { j.resources.failed = 1; j.resources.rows[1].ok = false; })),
      resourceRowsMissing: v(mut((j) => { j.resources.rows = []; })),
      duplicateIds: v(mut((j) => { j.results[1].id = "N01"; })),
      // MCFITUR-37A: required scenario records (digest reliability section, mutation check) missing or not passing
      requiredIdMissing: EV.notifIntegrityEvidenceErrors(good(), { runId: "run-1", artifactSha256: "a".repeat(64), expect: { ...exp, requiredIds: ["N01", "MUT-37A-mutants"] } }),
      requiredIdFailing: EV.notifIntegrityEvidenceErrors(mut((j) => { j.results[1].ok = false; }), { runId: "run-1", artifactSha256: "a".repeat(64), expect: { ...exp, requiredIds: ["C01"] } }),
    };
    const accepted = Object.entries(cases).filter(([, e]) => !e.length).map(([k]) => k);
    const withIds = EV.notifIntegrityEvidenceErrors(good(), { runId: "run-1", artifactSha256: "a".repeat(64), expect: { ...exp, requiredIds: ["N01", "C01"] } });
    ok(v(good()).length === 0 && withIds.length === 0 && accepted.length === 0,
      `T5.5 MCFITUR-35A evidence (A10): complete passing evidence accepted; missing, failed, stale, foreign, incomplete, skipped or resource-less evidence rejected (${Object.keys(cases).length} cases)`,
      accepted.length ? "accepted: " + accepted.join(", ") : `${Object.keys(cases).length}/${Object.keys(cases).length} rejected; valid: ${JSON.stringify(v(good()))}`);
  }
  // REL-01 evidence negative cases share A9 transition infrastructure.
  {
    const EV = await import(pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur35a", "evidence.mjs")).href);
    const good = () => ({ status: 0, stdout: JSON.stringify({ suite: "REL-01", runId: "run-1", artifactSha256: "a".repeat(64), scenarios: 26, failures: 0, ok: true, results: EV.REL01_REQUIRED.map(id => ({ id, ok: true })) }) });
    const check = x => EV.rel01EvidenceErrors(x, "run-1", "a".repeat(64));
    const mutate = f => { const p = good(), j = JSON.parse(p.stdout); f(j); p.stdout = JSON.stringify(j); return p; };
    const cases = [null, { status: 0, stdout: "" }, { status: 0, stdout: "{" }, { ...good(), status: 1 }, { ...good(), error: new Error("spawn") }, { ...good(), signal: "SIGTERM" }, mutate(j => j.artifactSha256 = "b".repeat(64)), mutate(j => j.runId = "stale"), mutate(j => j.scenarios = 25), mutate(j => j.results[0].id = "missing"), mutate(j => j.results[0].ok = false), mutate(j => j.failures = 1), mutate(j => j.ok = false)];
    ok(check(good()).length === 0 && cases.every(x => check(x).length > 0), "T5.5b REL-01 rejects missing, malformed, stale, foreign, failed, incomplete and child-error evidence");
  }
  // T5.6 — A11 evidence validation (alat-uji/mcfitur36p0a/evidence.mjs, used by verify-all): missing, malformed, failed,
  // stale, foreign or incomplete MCFITUR-36-P0A evidence is rejected; skipped scenarios and surviving or missing mutants
  // never count as PASS
  {
    const EV = await import(pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur36p0a", "evidence.mjs")).href);
    const exp = { scenarios: 2, checks: 3, mutants: 2 };
    const good = () => ({ suite: EV.RUNTIME_CONFIG_SUITE, runId: "run-1", artifact: { sha256: "a".repeat(64) }, ok: true, summary: { scenarios: 2, pass: 2, fail: 0, checks: 3, failedChecks: 0 }, mutation: { total: 2, killed: 2, rows: [{ id: "MU1", ok: true }, { id: "MU2", ok: true }] }, results: [{ id: "FB01", ok: true, checks: [{ ok: true }, { ok: true }] }, { id: "HA01", ok: true, checks: [{ ok: true }] }] });
    const v = (j) => EV.runtimeConfigEvidenceErrors(j, { runId: "run-1", artifactSha256: "a".repeat(64), expect: exp });
    const mut = (f) => { const j = good(); f(j); return j; };
    const cases = {
      missing: v(null), array: v([good()]), primitive: v("PASS"),
      otherSuite: v(mut((j) => { j.suite = "mcfitur35a/test-notif-integrity"; })),
      failedRun: v(mut((j) => { j.ok = false; j.summary.pass = 1; j.summary.fail = 1; j.results[1].ok = false; })),
      failedCheckOnly: v(mut((j) => { j.results[0].checks[1].ok = false; })),
      stale: v(mut((j) => { j.runId = "run-0"; })), noRunId: v(mut((j) => { delete j.runId; })),
      otherArtifact: v(mut((j) => { j.artifact.sha256 = "b".repeat(64); })), noArtifact: v(mut((j) => { delete j.artifact; })),
      fewerScenarios: v(mut((j) => { j.results.pop(); j.summary.scenarios = 1; j.summary.pass = 1; j.summary.checks = 2; })),
      summaryMissing: v(mut((j) => { delete j.summary; })), resultsMissing: v(mut((j) => { delete j.results; })),
      skippedScenario: v(mut((j) => { j.results[1] = { id: "HA01", ok: true, skipped: true, checks: [{ ok: true }] }; })),
      emptyChecks: v(mut((j) => { j.results[1] = { id: "HA01", ok: true, checks: [] }; })),
      duplicateIds: v(mut((j) => { j.results[1].id = "FB01"; })),
      mutationMissing: v(mut((j) => { delete j.mutation; })),
      mutantSurvived: v(mut((j) => { j.mutation.killed = 1; j.mutation.rows[1].ok = false; })),
      mutantRowsMissing: v(mut((j) => { j.mutation.rows = []; })),
      fewerMutants: v(mut((j) => { j.mutation.total = 1; j.mutation.killed = 1; j.mutation.rows.pop(); })),
    };
    const accepted = Object.entries(cases).filter(([, e]) => !e.length).map(([k]) => k);
    ok(v(good()).length === 0 && accepted.length === 0,
      `T5.6 MCFITUR-36-P0A evidence (A11): complete passing evidence accepted; missing, malformed, failed, stale, foreign, incomplete, skipped or mutation-less evidence rejected (${Object.keys(cases).length} cases)`,
      accepted.length ? "accepted: " + accepted.join(", ") : `${Object.keys(cases).length}/${Object.keys(cases).length} rejected; valid: ${JSON.stringify(v(good()))}`);
  }
  // T5.7 — MCFITUR-36 focused polling evidence (alat-uji/mcfitur36/evidence.mjs, mandatory part of A5): missing, malformed,
  // failed, incomplete, skipped, stale, foreign or working-copy evidence is rejected; every required scenario and mutant is
  // required by id; surviving or missing mutants never count as PASS
  {
    const EV = await import(pathToFileURL(path.join(ROOT, "alat-uji", "mcfitur36", "evidence.mjs")).href);
    const exp = { scenarios: 2, checks: 3, mutants: 2 }, scenarioIds = ["S01", "S02"], mutantIds = ["MU1", "MU2"];
    const good = () => ({ suite: EV.POLLING_SUITE, runId: "run-1", source: "artifact", artifact: { sha256: "a".repeat(64) }, ok: true, summary: { scenarios: 2, pass: 2, fail: 0, checks: 3, failedChecks: 0 }, mutation: { total: 2, killed: 2, rows: [{ id: "MU1", ok: true, failedScenarios: ["S01"] }, { id: "MU2", ok: true, failedScenarios: ["S02"] }] }, results: [{ id: "S01", ok: true, checks: [{ ok: true }, { ok: true }] }, { id: "S02", ok: true, checks: [{ ok: true }] }] });
    const v = (j) => EV.pollingEvidenceErrors(j, { runId: "run-1", artifactSha256: "a".repeat(64), expect: exp, scenarioIds, mutantIds });
    const mut = (f) => { const j = good(); f(j); return j; };
    const cases = {
      missing: v(null), array: v([good()]), primitive: v("PASS"),
      otherSuite: v(mut((j) => { j.suite = "mcfitur36p0a/test-alert-recipients"; })),
      failedRun: v(mut((j) => { j.ok = false; j.summary.pass = 1; j.summary.fail = 1; j.results[1].ok = false; })),
      failedCheckOnly: v(mut((j) => { j.results[0].checks[1].ok = false; })),
      stale: v(mut((j) => { j.runId = "run-0"; })), noRunId: v(mut((j) => { delete j.runId; })),
      otherArtifact: v(mut((j) => { j.artifact.sha256 = "b".repeat(64); })), noArtifact: v(mut((j) => { delete j.artifact; })),
      workingCopy: v(mut((j) => { j.source = "decoded-working-copy"; })),
      fewerScenarios: v(mut((j) => { j.results.pop(); j.summary.scenarios = 1; j.summary.pass = 1; j.summary.checks = 2; })),
      requiredScenarioRenamed: v(mut((j) => { j.results[1].id = "S99"; })),
      summaryMissing: v(mut((j) => { delete j.summary; })), resultsMissing: v(mut((j) => { delete j.results; })),
      skippedScenario: v(mut((j) => { j.results[1] = { id: "S02", ok: true, skipped: true, checks: [{ ok: true }] }; })),
      emptyChecks: v(mut((j) => { j.results[1] = { id: "S02", ok: true, checks: [] }; })),
      duplicateIds: v(mut((j) => { j.results[1].id = "S01"; })),
      mutationMissing: v(mut((j) => { delete j.mutation; })),
      mutantSurvived: v(mut((j) => { j.mutation.killed = 1; j.mutation.rows[1].ok = false; })),
      mutantWithoutDetectingScenario: v(mut((j) => { j.mutation.rows[1].failedScenarios = []; })),
      mutantRowsMissing: v(mut((j) => { j.mutation.rows = []; })),
      requiredMutantRenamed: v(mut((j) => { j.mutation.rows[1].id = "MU9"; })),
      fewerMutants: v(mut((j) => { j.mutation.total = 1; j.mutation.killed = 1; j.mutation.rows.pop(); })),
    };
    const accepted = Object.entries(cases).filter(([, e]) => !e.length).map(([k]) => k);
    const real = EV.POLLING_EXPECT.scenarios === EV.POLLING_SCENARIOS.length && EV.POLLING_EXPECT.mutants === EV.POLLING_MUTANTS.length && EV.POLLING_SCENARIOS.length === 25 && EV.POLLING_MUTANTS.length === 6 && EV.POLLING_EXPECT.checks === 48;
    ok(v(good()).length === 0 && accepted.length === 0 && real,
      `T5.7 MCFITUR-36 polling evidence (A5): complete passing evidence accepted; missing, malformed, failed, stale, foreign, working-copy, incomplete, skipped or mutation-less evidence rejected (${Object.keys(cases).length} cases); required 25 scenarios / 48 checks / 6 mutants`,
      accepted.length ? "accepted: " + accepted.join(", ") : `${Object.keys(cases).length}/${Object.keys(cases).length} rejected; valid: ${JSON.stringify(v(good()))}; required set ok: ${real}`);
  }
} catch (e) {
  ok(false, "transition test aborted", e.stack || e.message);
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}
ok(realState() === before, "real src/legacy/, dist/, historical release artifacts and registries unchanged by the transition tests");
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
