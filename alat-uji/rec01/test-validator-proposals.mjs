// REC-01 — executable negative / mutation tests for the INACTIVE validator proposals A (T3-15a/b) and B (MCFITUR-46
// listener sites). Nothing active is modified: the two proposal diffs (docs/rec01-proposals/*.diff) are applied to a
// temporary copy of alat-uji/mcfitur34/active-equivalents.mjs; the proposed module is imported from a temporary file
// next to the active one (so its relative imports resolve) and removed again on exit.
//
// What runs here (no worker artifact is read; the frontend under test is decoded from the Fn fragment):
//   P   proposal integrity: base file = HEAD, A / B / A+B apply cleanly, harness inventory present
//   A   t315Errors decision paths (real T3-15 patch texts), proofFromApp on the real candidate and on a mutant,
//       vrepProofErrors on valid and on 15 malformed / stale / incomplete / mismatched proofs
//   B   listenerCountErrors on the candidate vs a derived reference, duplicated / unrelated / removed / count-only
//       mutants, runtime evidence on the candidate and with the stale-response guard removed, invalid evidence
// What does NOT run here (privacy control: worker artifacts are not opened by this session): the subprocess
// rec01-vrep-behavior.mjs on a built worker, and pollingLifecycle()/evaluateEquivalents() against the pinned reference.
// Those are covered by the maintainer commands in docs/REC-01-DEVELOPMENT-RECOVERY.md.
const USAGE = `usage: node alat-uji/rec01/test-validator-proposals.mjs [--fragment FILE] [--json OUT.json]
exit code: 0 = all checks PASS, 1 = at least one FAIL, 2 = usage error / harness error`;
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { parseArgs, loadAppJs, count, reporter, ROOT } from "./lib.mjs";

const opts = parseArgs(process.argv.slice(2), USAGE);
let app;
try { app = loadAppJs(opts); } catch (e) { console.error("harness error: " + e.message); process.exit(2); }
const R = reporter("REC-01 validator proposals A + B — inactive, applied to temporary copies only");
console.log(`frontend: ${app.source}  decoded sha256: ${app.decodedSha256}`);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const AE_REL = "alat-uji/mcfitur34/active-equivalents.mjs";
const DIFF_A = path.join(ROOT, "docs", "rec01-proposals", "A-ae-client-patches-t3-15.diff");
const DIFF_B = path.join(ROOT, "docs", "rec01-proposals", "B-ae-polling-lifecycle.diff");
const HARNESS = ["alat-uji/rec01/lib.mjs", "alat-uji/rec01/appenv.mjs", "alat-uji/rec01/minidom.mjs", "alat-uji/rec01/test-volunteer-report.mjs", "alat-uji/rec01/test-listener-lifecycle.mjs", "alat-uji/mcfitur31/fnsandbox.mjs"];

const stage = fs.mkdtempSync(path.join(os.tmpdir(), "rec01-proposals-"));
const tag = `${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
const tmpAE = path.join(ROOT, "alat-uji", "mcfitur34", `.rec01-proposed-ae-${tag}.mjs`);
const tmpVrep = path.join(ROOT, "alat-uji", "mcfitur34", `.rec01-proposed-vrep-${tag}.mjs`);
const cleanup = () => { for (const f of [tmpAE, tmpVrep]) try { fs.rmSync(f, { force: true }); } catch {} try { fs.rmSync(stage, { recursive: true, force: true }); } catch {} };
process.on("exit", cleanup);

function applyTo(dir, diffs) {
  fs.mkdirSync(path.join(dir, "alat-uji", "mcfitur34"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, AE_REL), path.join(dir, AE_REL));
  for (const d of diffs) {
    const r = spawnSync("git", ["-c", "core.autocrlf=false", "apply", "-p1", d], { cwd: dir, encoding: "utf8" });
    if (r.status !== 0) return (r.stderr || "").trim() || `git apply exit ${r.status}`;
  }
  return "";
}

try {
  // ---------------------------------------------------------------- P: proposal integrity
  R.section("P — proposal integrity (temporary copies; the active validator is untouched)");
  const head = spawnSync("git", ["show", `HEAD:${AE_REL}`], { cwd: ROOT, encoding: "buffer", maxBuffer: 16 << 20 });
  const live = fs.readFileSync(path.join(ROOT, AE_REL));
  R.ok(head.status === 0 && Buffer.compare(head.stdout, live) === 0, "P1", "active-equivalents.mjs in the working tree = HEAD (validator not activated)", `sha ${sha(live).slice(0, 12)}`);
  const eA = applyTo(path.join(stage, "a"), [DIFF_A]), eB = applyTo(path.join(stage, "b"), [DIFF_B]), eAB = applyTo(path.join(stage, "ab"), [DIFF_A, DIFF_B]);
  R.ok(!eA, "P2", "proposal A applies cleanly to the current validator", eA);
  R.ok(!eB, "P3", "proposal B applies cleanly to the current validator", eB);
  R.ok(!eAB, "P4", "proposals A then B apply together (independent hunks)", eAB);
  const missing = HARNESS.filter((f) => !fs.existsSync(path.join(ROOT, f)));
  R.ok(!missing.length, "P5", "every harness file the proposals execute exists", missing.join(", "));
  const tracked = spawnSync("git", ["ls-files", "--", ...HARNESS], { cwd: ROOT, encoding: "utf8" }).stdout.trim().split(/\r?\n/).filter(Boolean);
  R.measure("P6", "harness files tracked by Git (all must be committed with the proposals for a clean-checkout run)", { tracked, untracked: HARNESS.filter((f) => !tracked.includes(f)) });
  if (eAB) throw new Error("proposals do not apply; remaining checks skipped");
  fs.copyFileSync(path.join(stage, "ab", AE_REL), tmpAE);
  fs.copyFileSync(path.join(stage, "ab", "alat-uji", "mcfitur34", "rec01-vrep-behavior.mjs"), tmpVrep);
  const P = await import(pathToFileURL(tmpAE).href);
  const V = await import(pathToFileURL(tmpVrep).href);
  const aeText = fs.readFileSync(tmpAE, "utf8");

  // ---------------------------------------------------------------- A: T3-15a/b
  R.section("A — T3-15a/b exact-string path preserved, behavioural path fail-closed");
  const B31 = P.loadBuildModule();
  const t3 = B31.loadClientPatches(path.join(ROOT, "alat-uji", "mcfitur31", "t3-client.patch.txt")).filter((p) => P.VREP_LABEL.test(p.label));
  R.ok(t3.length === 2 && t3.every((p) => p.from && p.to && p.from !== p.to), "A0", "the two real T3-15 patches (from/to) are loaded from t3-client.patch.txt", t3.map((p) => p.label).join(" | "));
  R.ok(/!VREP_LABEL\.test\(p\.label\) && !aFn\.includes\(p\.to\)/.test(aeText) && aeText.includes("lost.push(...t315Errors(vrepPatches, aFn, () =>"), "A0b", "evaluateEquivalents routes T3-15 only through t315Errors; every other patch keeps the exact-string check");
  let calls = 0; const run = (errs) => () => { calls++; return errs; };
  calls = 0; R.ok(P.t315Errors(t3, "x" + t3[0].to + "y" + t3[1].to, run(["never"])).length === 0 && calls === 0, "PA1", "canonical: both reviewed results present → pass without evidence (historical exact-string path)");
  R.ok(P.t315Errors([t3[0]], "", run([])).join() === "T3-15 reference missing or ambiguous", "PA2", "reference with one T3-15 patch only → fail");
  R.ok(P.t315Errors([...t3, t3[0]], "", run([])).length === 1, "PA2b", "reference with three T3-15 patches (ambiguous) → fail");
  calls = 0; R.ok(P.t315Errors(t3, "q" + t3[0].from, run([])).join() === "T3-15 unprotected original text present" && calls === 0, "PA3", "unprotected original text present → fail without consulting evidence");
  calls = 0; R.ok(P.t315Errors(t3, t3[0].to + t3[1].from, run([])).length === 1 && calls === 0, "PA3b", "one result kept, the other original unprotected → fail");
  calls = 0; R.ok(P.t315Errors(t3, "neither", run([])).length === 0 && calls === 1, "PA4", "neither text present → exactly one fresh evidence run; valid evidence passes");
  R.ok(/behavioral evidence missing or invalid \(stale\)/.test(P.t315Errors(t3, "neither", run(["stale"])).join()), "PA5", "neither text present + invalid evidence → fail (reason carried)");
  R.ok(!t3.some((p) => app.js.includes(p.to) || app.js.includes(p.from)), "PA6", "the REC-01 candidate Fn contains neither T3-15 text → it is judged on the behavioural path");

  const FAKE_ART = "a".repeat(64), fnSha = sha(Buffer.from(app.js, "utf8"));
  const proof = V.proofFromApp(app.js, FAKE_ART);
  const asResult = (p, extra = {}) => ({ status: 0, stdout: JSON.stringify(p) + "\n", ...extra });
  const pe = P.vrepProofErrors(asResult(proof), FAKE_ART, fnSha);
  R.ok(proof.ok === true && proof.postSites === 1 && /^[0-9a-f]{64}$/.test(proof.harnessSha256) && pe.length === 0, "PA7", "fresh proof on the real candidate Fn: ok, one POST site, harness sha256 recorded, accepted", `passed=${proof.passed?.length} failed=${proof.failed} postSites=${proof.postSites} errors=${pe.join(",")} harness=${String(proof.harnessSha256).slice(0, 12)}`);
  R.ok(proof.harnessSha256 === V.harnessSha256() && V.HARNESS_FILES.every((f) => HARNESS.includes(f)), "PA7b", "harness sha256 covers exactly the executed harness files (audit only, not compared with a pin)");
  const extraPost = app.js + ';function __rec01Extra(){return T("vol/report",{method:"POST",body:{}})}';
  const mp = V.proofFromApp(extraPost, FAKE_ART), mpe = P.vrepProofErrors(asResult(mp, { status: mp.ok ? 0 : 1 }), FAKE_ART, sha(Buffer.from(extraPost, "utf8")));
  R.ok(mp.ok === false && mpe.length > 0, "PA8", "mutant: an additional POST vol/report submission path → proof rejected", `postSites=${mp.postSites} errors=${mpe.join(",")}`);
  R.ok(P.vrepProofErrors(asResult(proof), FAKE_ART, sha(Buffer.from(extraPost, "utf8"))).length > 0, "PA9", "proof of one Fn presented for another Fn (stale evidence) → rejected");

  const bad = {
    "N1 stdout not JSON": { status: 0, stdout: "not json" },
    "N2 subprocess exit 1": asResult(proof, { status: 1 }),
    "N3 subprocess killed by signal": asResult(proof, { signal: "SIGTERM" }),
    "N4 wrong suite": asResult({ ...proof, suite: "REL-01-T5-7b" }),
    "N5 artifact sha256 of another artifact": asResult({ ...proof, artifactSha256: "b".repeat(64) }),
    "N6 decoded Fn sha256 mismatch": asResult({ ...proof, decodedFnSha256: "c".repeat(64) }),
    "N7 harness decoded another Fn": asResult({ ...proof, harnessDecodedSha256: "d".repeat(64) }),
    "N8 harness sha256 missing": asResult({ ...proof, harnessSha256: undefined }),
    "N9 harness sha256 malformed": asResult({ ...proof, harnessSha256: "XYZ" }),
    "N10 ok false": asResult({ ...proof, ok: false }),
    "N11 a failing check": asResult({ ...proof, failed: ["B4"] }),
    "N12 required check B8b missing": asResult({ ...proof, passed: proof.passed.filter((x) => x !== "B8b") }),
    "N13 two POST sites": asResult({ ...proof, postSites: 2 }),
    "N14 POST sites unknown": asResult({ ...proof, postSites: null }),
    "N15 failed is not a list": asResult({ ...proof, failed: "none" }),
    "N16 empty result": { status: 0, stdout: "" },
  };
  const accepted = Object.entries(bad).filter(([, r]) => !P.vrepProofErrors(r, FAKE_ART, fnSha).length).map(([k]) => k);
  R.ok(accepted.length === 0, "PA10", `all ${Object.keys(bad).length} malformed / stale / incomplete / mismatched proofs rejected`, accepted.length ? "accepted: " + accepted.join("; ") : "");

  // ---------------------------------------------------------------- B: MCFITUR-46 listener sites
  R.section("B — MCFITUR-46 listener sites: all four + runtime evidence; not a bare count change");
  const SITES = P.MC46_SITES, RESUME = 'document.addEventListener("visibilitychange",mc36Resume)';
  const aFn = app.js;
  R.ok(SITES.length === 4 && SITES.every((s) => count(aFn, s) === 1) && count(aFn, RESUME) === 1, "B0", "candidate Fn: each MCFITUR-46 site and the mc36Resume listener exactly once");
  // derived reference: the candidate without the four MCFITUR-46 sites and without the MCFITUR-36 resume listener
  // (the pinned MCFITUR-31 reference itself is not opened here; see the maintainer commands)
  let rFn = aFn; for (const s of [...SITES, RESUME]) rFn = rFn.replace(s, "0");
  const lc = (a, r = rFn) => P.listenerCountErrors(a, r);
  const pos = lc(aFn);
  R.ok(!pos.errs.length && pos.extra === 4 && pos.nA === pos.nR + 5, "PB1", "candidate vs derived reference: accepted (reference + 1 resume + 4 MCFITUR-46 sites)", `nA=${pos.nA} nR=${pos.nR} errs=${pos.errs.join(";")}`);
  const neg = {
    PB2: ["duplicated MCFITUR-46 registration", aFn + ";" + SITES[0]],
    PB3: ["unrelated listener added", aFn + ';window.addEventListener("resize",()=>0)'],
    PB4: ["one MCFITUR-46 registration removed", aFn.replace(SITES[1], "0")],
    PB5: ["MCFITUR-46 sites replaced by four unrelated listeners (count unchanged)", SITES.reduce((t, s, i) => t.replace(s, `window.addEventListener("x${i}",()=>0)`), aFn)],
    PB6: ["reference registration lost, compensated by an unrelated one", (() => { const i = aFn.indexOf('addEventListener("keydown"') >= 0 ? aFn.indexOf('addEventListener("keydown"') : aFn.indexOf("addEventListener(") ; return aFn.slice(0, i) + "addEventListenerX(" + aFn.slice(i + 17) + ';window.addEventListener("x",()=>0)'; })()],
    PB7: ["mc36Resume listener removed, unrelated added", aFn.replace(RESUME, '0;window.addEventListener("y",()=>0)')],
  };
  for (const [id, [what, text]] of Object.entries(neg)) { const r = lc(text); R.ok(r.errs.length > 0, id, `${what} → rejected`, r.errs.join("; ").slice(0, 160)); }
  { const r = lc(aFn + ";" + SITES[2], rFn + ";" + SITES[2]); R.ok(r.errs.some((e) => /absent from the reference/.test(e)), "PB8", "an MCFITUR-46 site already in the reference → rejected", r.errs.join("; ").slice(0, 160)); }
  { let a0 = aFn; for (const s of SITES) a0 = a0.replace(s, "0"); const r = lc(a0); R.ok(!r.errs.length && r.extra === 0, "PB9", "artifact without MCFITUR-46 sites keeps the unchanged MCFITUR-36 rule (reference + 1)", r.errs.join(";")); }
  R.ok(/const \{ errs, extra \} = listenerCountErrors\(aFn, rFn\);\n  if \(extra\) errs\.push\(\.\.\.mc46ListenerRuntime\(aFn\)/.test(aeText) && aeText.includes('const script = path.join(ROOT, "alat-uji", "mcfitur36", "test-polling.mjs");'), "PB10", "pollingLifecycle uses listenerCountErrors, requires runtime evidence whenever the sites are present, and keeps the MCFITUR-36 runtime run");

  const rt = P.mc46ListenerRuntime(aFn);
  R.ok(rt.length === 0, "PB11", "fresh runtime evidence on the candidate Fn accepted", rt.join("; "));
  R.ok(count(aFn, "if(my!==seq)return;") === 1, "PB12a", "stale-response guard present exactly once in the candidate");
  const noGuard = aFn.replace("if(my!==seq)return;", "");
  const sg = lc(noGuard), rg = P.mc46ListenerRuntime(noGuard);
  R.ok(!sg.errs.length && rg.some((e) => /L6/.test(e)), "PB12", "mutant: stale-response guard removed → listener counts unchanged, runtime evidence rejects it (L6)", `static=${sg.errs.length} runtime=${rg.join("; ").slice(0, 140)}`);

  const good = { suite: "REC-01-listener-lifecycle", decodedSha256: fnSha, pass: P.MC46_LISTENER_REQUIRED.length, fail: 0, checks: P.MC46_LISTENER_REQUIRED.map((id) => ({ id, ok: true })) };
  R.ok(P.mc46ListenerEvidenceErrors(good, fnSha).length === 0, "PB13", "well-formed evidence accepted (control)");
  const badE = {
    "E1 no evidence": null,
    "E2 wrong suite": { ...good, suite: "REC-01-volunteer-report" },
    "E3 evidence of another Fn": { ...good, decodedSha256: "e".repeat(64) },
    "E4 fail count 1": { ...good, fail: 1 },
    "E5 a failing check": { ...good, checks: good.checks.map((c) => (c.id === "L9" ? { ...c, ok: false } : c)) },
    "E6 mutant check L6-M missing": { ...good, pass: good.pass - 1, checks: good.checks.filter((c) => c.id !== "L6-M") },
    "E7 checks missing": { ...good, checks: undefined },
    "E8 pass count inconsistent": { ...good, pass: 99 },
  };
  const acceptedE = Object.entries(badE).filter(([, j]) => !P.mc46ListenerEvidenceErrors(j, fnSha).length).map(([k]) => k);
  R.ok(acceptedE.length === 0, "PB14", `all ${Object.keys(badE).length} invalid listener evidences rejected`, acceptedE.length ? "accepted: " + acceptedE.join("; ") : "");
} catch (e) {
  R.ok(false, "HARNESS", "harness error", (e.stack || String(e)).split("\n").slice(0, 3).join(" | "));
} finally {
  cleanup();
}
R.finish({ suite: "REC-01-validator-proposals", decodedSha256: app.decodedSha256, diffA: sha(fs.readFileSync(DIFF_A)), diffB: sha(fs.readFileSync(DIFF_B)) }, opts.json);
