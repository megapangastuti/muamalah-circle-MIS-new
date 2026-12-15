// REC-01 — MAINTAINER verification of the inactive validator proposals A + B against the REAL artifacts:
// the evaluated worker (default dist/worker.js) and the pinned historical reference (historical-only.json activeReference,
// today worker-v2-MCFITUR-31.js). Claude could not run this step (privacy control on worker artifacts); it was written and
// syntax-checked only. Nothing active is modified: the proposal diffs are applied to temporary copies next to the active
// validator (removed on exit). The proposal's subprocess name is kept (the staged copy ends with "rec01-vrep-behavior.mjs").
//
// It reports, from the real files:
//   R1  reference sha256 = pinned, and the reference Fn contains both T3-15 results and none of the four MCFITUR-46 sites
//   R2  listener registrations in the reference (expected 87) and in the artifact (expected 92 = 87 + 1 + 4)
//   R3  fresh T3-15 proof from rec01-vrep-behavior.mjs on the artifact (ok, postSites 1, harnessSha256)
//   E1  ACTIVE validator:   AE-CLIENT-PATCHES / AE-POLLING-LIFECYCLE / AE-ASSET-Fn (expected: FAIL / FAIL / FAIL)
//   E2  PROPOSED validator: AE-CLIENT-PATCHES / AE-POLLING-LIFECYCLE must PASS; AE-ASSET-Fn still FAIL until the owner
//       approves the reviewed digest (expected failure, not a defect)
// usage: node alat-uji/rec01/verify-proposals-on-artifacts.mjs [--artifact FILE] [--json OUT.json]
// exit 0 = proposals verified on the real artifacts (E2 client patches + polling PASS); 1 = not verified; 2 = harness error
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { ROOT } from "./lib.mjs";
import { decodeAppJs } from "../mcfitur34/frontend.mjs";

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const ARTIFACT = path.resolve(arg("--artifact", path.join(ROOT, "dist", "worker.js"))), JSON_OUT = arg("--json", null);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const cnt = (t, s) => t.split(s).length - 1;
const M34 = path.join(ROOT, "alat-uji", "mcfitur34"), AE_REL = "alat-uji/mcfitur34/active-equivalents.mjs";
const DIFFS = ["A-ae-client-patches-t3-15.diff", "B-ae-polling-lifecycle.diff"].map((f) => path.join(ROOT, "docs", "rec01-proposals", f));
const tag = `${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
const stage = fs.mkdtempSync(path.join(os.tmpdir(), "rec01-verify-"));
const tmpAE = path.join(M34, `.rec01-staged-${tag}-active-equivalents.mjs`), tmpVrep = path.join(M34, `.rec01-staged-${tag}-rec01-vrep-behavior.mjs`);
const cleanup = () => { for (const f of [tmpAE, tmpVrep]) try { fs.rmSync(f, { force: true }); } catch {} try { fs.rmSync(stage, { recursive: true, force: true }); } catch {} };
process.on("exit", cleanup);
const results = [];
const check = (id, ok, label, info = "") => { results.push({ id, ok: !!ok, label, info }); console.log(`${ok ? "PASS" : "FAIL"}  [${id}] ${label}${info ? "  — " + info : ""}`); };
const note = (id, label, info) => { results.push({ id, ok: null, label, info }); console.log(`NOTE  [${id}] ${label}  — ${info}`); };

try {
  console.log(`# REC-01 proposals A + B on the real artifacts\nartifact: ${path.relative(ROOT, ARTIFACT)}`);
  const REG = JSON.parse(fs.readFileSync(path.join(M34, "historical-only.json"), "utf8"));
  const art = fs.readFileSync(ARTIFACT), ref = fs.readFileSync(path.join(ROOT, REG.activeReference.file));
  const aFn = decodeAppJs(art), rFn = decodeAppJs(ref);
  console.log(`artifact sha256 ${sha(art)} (${art.length} bytes), decoded Fn ${sha(Buffer.from(aFn, "utf8"))}`);
  console.log(`reference ${REG.activeReference.file} sha256 ${sha(ref)}`);

  // stage the proposals (git apply on a temporary copy, LF preserved)
  fs.mkdirSync(path.join(stage, "alat-uji", "mcfitur34"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, AE_REL), path.join(stage, AE_REL));
  for (const d of DIFFS) { const r = spawnSync("git", ["-c", "core.autocrlf=false", "apply", "-p1", d], { cwd: stage, encoding: "utf8" }); if (r.status !== 0) throw new Error(`proposal does not apply: ${path.basename(d)} ${r.stderr}`); }
  fs.writeFileSync(tmpAE, fs.readFileSync(path.join(stage, AE_REL), "utf8").replace('path.join(HERE, "rec01-vrep-behavior.mjs")', `path.join(HERE, ${JSON.stringify(path.basename(tmpVrep))})`));
  fs.copyFileSync(path.join(stage, "alat-uji", "mcfitur34", "rec01-vrep-behavior.mjs"), tmpVrep);
  const ACTIVE = await import(pathToFileURL(path.join(ROOT, AE_REL)).href);
  const P = await import(pathToFileURL(tmpAE).href);

  // R1 / R2 — historical reference facts read from the real snapshot
  const B31 = P.loadBuildModule();
  const t3 = B31.loadClientPatches(path.join(ROOT, "alat-uji", "mcfitur31", "t3-client.patch.txt")).filter((p) => P.VREP_LABEL.test(p.label));
  check("R1a", sha(ref) === REG.activeReference.sha256, "reference snapshot sha256 = pinned activeReference");
  check("R1b", t3.length === 2 && t3.every((p) => cnt(rFn, p.to) >= 1), "reference Fn contains both T3-15 results (historical exact-string path applies to it)");
  check("R1c", P.MC46_SITES.every((s) => cnt(rFn, s) === 0), "reference Fn contains none of the four MCFITUR-46 registration sites");
  check("R1d", t3.every((p) => !aFn.includes(p.to) && !aFn.includes(p.from)), "artifact Fn: neither T3-15 result nor unprotected original → behavioural path");
  const nR = cnt(rFn, "addEventListener("), nA = cnt(aFn, "addEventListener(");
  check("R2a", nR === 87, "reference listener registrations = 87 (inferred earlier from the fragment history; confirmed here from the real snapshot)", `nR=${nR}`);
  check("R2b", nA === nR + 1 + 4 && P.MC46_SITES.every((s) => cnt(aFn, s) === 1), "artifact = reference + 1 (mc36Resume) + 4 MCFITUR-46 sites, each once", `nA=${nA}`);
  const lc = P.listenerCountErrors(aFn, rFn);
  check("R2c", !lc.errs.length && lc.extra === 4, "listenerCountErrors(real artifact, real reference) accepts", lc.errs.join("; "));

  // R3 — fresh proof on the real artifact via the proposal's subprocess
  const pr = spawnSync(process.execPath, [tmpVrep, ARTIFACT], { cwd: ROOT, encoding: "utf8", timeout: 120000 });
  let proof = null; try { proof = JSON.parse(String(pr.stdout || "").trim()); } catch {}
  const pe = P.vrepProofErrors(pr, sha(art), sha(Buffer.from(aFn, "utf8")));
  check("R3", pe.length === 0, "fresh T3-15 proof from the real artifact accepted", proof ? `ok=${proof.ok} postSites=${proof.postSites} passed=${proof.passed?.length} harness=${String(proof.harnessSha256).slice(0, 12)} errors=${pe.join(",")}` : `no proof (exit ${pr.status}) ${String(pr.stderr).slice(0, 200)}`);

  // E1 / E2 — full equivalents with the active and the proposed validator
  const decls = P.validateDeclarations(REG);
  check("E0", decls.errors.length === 0, "existing declaredDivergences valid (unchanged registry)", decls.errors.join("; "));
  const ids = ["AE-ASSET-Fn", "AE-CLIENT-PATCHES", "AE-POLLING-LIFECYCLE"];
  const e1 = ACTIVE.evaluateEquivalents(ARTIFACT, REG, ACTIVE.validateDeclarations(REG).valid).results;
  for (const id of ids) note("E1 " + id, `ACTIVE validator (expected FAIL before activation/approval)`, `${e1[id]?.ok ? "PASS" : "FAIL"}: ${String(e1[id]?.info).slice(0, 220)}`);
  const e2 = P.evaluateEquivalents(ARTIFACT, REG, decls.valid).results;
  check("E2a", e2["AE-CLIENT-PATCHES"]?.ok === true, "PROPOSED AE-CLIENT-PATCHES passes on the real artifact and reference", String(e2["AE-CLIENT-PATCHES"]?.info).slice(0, 300));
  check("E2b", e2["AE-POLLING-LIFECYCLE"]?.ok === true, "PROPOSED AE-POLLING-LIFECYCLE passes on the real artifact and reference", String(e2["AE-POLLING-LIFECYCLE"]?.info).slice(0, 300));
  note("E2c AE-ASSET-Fn", "expected FAIL until the owner approves reviewedAssets.Fn (docs/rec01-approvals/)", `${e2["AE-ASSET-Fn"]?.ok ? "PASS" : "FAIL"}: ${String(e2["AE-ASSET-Fn"]?.info).slice(0, 200)}`);
  const others = Object.entries(e2).filter(([k, v]) => !ids.includes(k) && !v.ok).map(([k, v]) => `${k}: ${String(v.info).slice(0, 120)}`);
  note("E2d", "other equivalents failing under the proposed validator (must be empty or individually explained)", others.join(" | ") || "none");
} catch (e) {
  check("HARNESS", false, "harness error", (e.stack || String(e)).split("\n").slice(0, 3).join(" | "));
} finally { cleanup(); }
const fails = results.filter((r) => r.ok === false);
console.log(`\nRESULT: ${results.filter((r) => r.ok === true).length} PASS / ${fails.length} FAIL (NOTE lines are informational)`);
if (JSON_OUT) fs.writeFileSync(path.resolve(JSON_OUT), JSON.stringify({ suite: "REC-01-proposals-on-artifacts", artifact: path.relative(ROOT, ARTIFACT), results }, null, 2) + "\n");
process.exitCode = results.some((r) => r.id === "HARNESS") ? 2 : fails.length ? 1 : 0;
