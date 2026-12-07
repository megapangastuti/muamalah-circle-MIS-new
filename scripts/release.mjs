// Engineering Gate (G4) — create an approved immutable release snapshot from a VERIFIED active artifact (Node built-ins only).
//
// usage (from a clean checkout, after `node scripts/verify-all.mjs` passed on the same commit):
//   node scripts/release.mjs --id <n> --check   validate release eligibility only; writes nothing
//   node scripts/release.mjs --id <n>           validate, then copy dist/worker.js to worker-v2-MCFITUR-<n>.js and print the
//                                               release record (for docs/RELEASE_NOTES_MCFITUR<n>.md)
//
// Release eligibility is bound to the verification evidence alat-uji/mcfitur34/work/verify-all.json:
//   - the source-of-truth transition is activated (scripts/source-policy.mjs SOURCE_OF_TRUTH.active; G5). Before that the
//     utility refuses to create a snapshot (--check still reports every other finding);
//   - evidence: a JSON object; full mode, --track all, ok, harness inputs unchanged, no adapter-isolation error, produced
//     under the SAME source-of-truth policy as the current one, and step records that satisfy evaluateGateSteps
//     (scripts/source-policy.mjs, the rule set verify-all.mjs uses): every MANDATORY_STEPS entry (H1–H4, A1–A11) PASS exactly
//     once; P1 = NOT APPLICABLE
//     under the activated policy (never PASS; all mandatory steps PASS + 1 NOT APPLICABLE) or PASS before activation; no duplicate,
//     unexpected or invalid step records; NOT APPLICABLE for no other step;
//   - source state: the evidence was produced on a clean working tree at the CURRENT HEAD, and the working tree is still clean;
//   - artifact: dist/worker.js is a regular file whose sha256/size equal the evidence; its provenance record is the one the
//     evidence recorded and it matches the current src/legacy/ (no stale or substituted artifact);
//   - release id: a plain decimal number greater than every existing worker-v2-MCFITUR-<n>.js; the target must not exist.
// The snapshot is written to a temporary file, verified byte-for-byte, then linked into place without overwriting
// (fails if the target appeared meanwhile) and verified again. Historical artifacts and the MCFITUR-31 baseline metadata
// are never modified. This utility never deploys: deployment stays the manual Cloudflare procedure
// (docs/RELEASE_CHECKLIST.md, section H). Three things are kept apart: the latest generated artifact (dist/worker.js),
// the latest immutable release snapshot (worker-v2-MCFITUR-<n>.js) and the version actually deployed on Cloudflare
// (recorded by the owner in the release notes after an approved deployment). A snapshot is never assumed to be deployed.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { SOURCE_OF_TRUTH, sourceIdentity, readProvenance, validateProvenance, provenancePath, evaluateGateSteps } from "./source-policy.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist", "worker.js");
const EVIDENCE = path.join(ROOT, "alat-uji", "mcfitur34", "work", "verify-all.json");
const SNAPSHOT = /^worker-v2-MCFITUR-(\d+)\.js$/;
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

class ReleaseError extends Error { constructor(errors) { super(errors.join("\n")); this.errors = errors; } }

export function parseId(raw) {
  if (typeof raw !== "string" || !/^[1-9][0-9]{0,3}$/.test(raw)) throw new ReleaseError([`invalid release id ${JSON.stringify(raw)}: a plain decimal number without sign, path or leading zero is required (e.g. 32)`]);
  return Number(raw);
}
const existingSnapshots = () => fs.readdirSync(ROOT).map((f) => f.match(SNAPSHOT)).filter(Boolean).map((m) => ({ file: m[0], n: Number(m[1]) })).sort((a, b) => a.n - b.n);
function git(args) { return execFileSync("git", ["-C", ROOT, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim(); }

// Returns { errors, facts }. Pure with respect to the repository: reads only.
export function eligibility(id) {
  const errors = [], facts = {};
  if (!SOURCE_OF_TRUTH.active) errors.push(`source-of-truth transition not activated (${SOURCE_OF_TRUTH.pending}); the authoritative release reference is still ${SOURCE_OF_TRUTH.authoritative}`);
  // release id and target
  const snaps = existingSnapshots();
  const highest = snaps.length ? snaps[snaps.length - 1] : null;
  facts.previous = highest;
  const target = path.join(ROOT, `worker-v2-MCFITUR-${id}.js`);
  facts.target = target;
  if (path.dirname(target) !== ROOT) errors.push("release target escapes the repository root");
  if (fs.existsSync(target)) errors.push(`release snapshot ${path.basename(target)} already exists (snapshots are immutable; never overwritten)`);
  if (highest && id <= highest.n) errors.push(`release id ${id} is not greater than the latest snapshot ${highest.file}`);
  // evidence
  let ev = null;
  if (!fs.existsSync(EVIDENCE)) errors.push("verification evidence missing: run node scripts/verify-all.mjs");
  else { try { ev = JSON.parse(fs.readFileSync(EVIDENCE, "utf8")); if (!ev || typeof ev !== "object" || Array.isArray(ev)) { errors.push("verification evidence is not a JSON object"); ev = null; } } catch (e) { errors.push("verification evidence unreadable: " + e.message); } }
  if (ev) {
    facts.evidence = { runId: ev.runId, wallClock: ev.wallClock, node: ev.node, platform: ev.platform, track: ev.track, mode: ev.mode };
    if (ev.ok !== true) errors.push("verification evidence is not a successful run");
    if (ev.track !== "all") errors.push(`verification evidence covers --track ${ev.track}, not the full mandatory gate (--track all)`);
    if (ev.mode !== "full") errors.push(`verification evidence is a ${ev.mode} run (incomplete), not a full run`);
    if (typeof ev.sourceOfTruth?.active !== "boolean" || ev.sourceOfTruth.active !== SOURCE_OF_TRUTH.active) errors.push(`inconsistent source-of-truth policy evidence: the evidence was produced with sourceOfTruth.active = ${JSON.stringify(ev.sourceOfTruth?.active)}, the current policy is ${SOURCE_OF_TRUTH.active}`);
    errors.push(...evaluateGateSteps(ev.steps, { active: SOURCE_OF_TRUTH.active }));
    if (ev.inputsUnchanged !== true) errors.push("verification evidence reports changed harness inputs");
    if (!Array.isArray(ev.isolationErrors) || ev.isolationErrors.length) errors.push("verification evidence reports gzip-adapter isolation errors (or the record is missing or malformed)");
    if (!ev.sourceState?.clean) errors.push("verification was not run on a clean working tree (explicitly validated source state required)");
    // source state now
    let head = null, changes = null;
    try { head = git(["rev-parse", "HEAD"]); changes = git(["status", "--porcelain=v1", "--untracked-files=all"]).split("\n").filter(Boolean).length; } catch (e) { errors.push("git state unavailable: " + e.message.split("\n")[0]); }
    facts.source = { commit: head, tree: ev.sourceState?.tree || null };
    if (head && ev.sourceState?.commit !== head) errors.push(`stale verification evidence: produced at commit ${String(ev.sourceState?.commit).slice(0, 12)}, HEAD is ${head.slice(0, 12)}`);
    if (changes) errors.push(`working tree is not clean (${changes} change(s)); commit or remove them and verify again`);
    // artifact
    const st = fs.existsSync(DIST) ? fs.lstatSync(DIST) : null;
    if (!st || !st.isFile()) errors.push("dist/worker.js missing or not a regular file");
    else {
      const bytes = fs.readFileSync(DIST);
      facts.artifact = { bytes: bytes.length, sha256: sha(bytes) };
      if (!ev.artifact || ev.artifact.sha256 !== facts.artifact.sha256 || ev.artifact.bytes !== bytes.length) errors.push("artifact substitution: dist/worker.js is not the artifact the evidence verified");
      const provFile = provenancePath(DIST);
      const provSha = fs.existsSync(provFile) ? sha(fs.readFileSync(provFile)) : null;
      if (!ev.artifact || provSha !== ev.artifact.provenanceSha256) errors.push("provenance record differs from the one the evidence recorded");
      const p = readProvenance(DIST);
      let source = null;
      try { source = sourceIdentity(path.join(ROOT, "src", "legacy")); } catch (e) { errors.push("current source identity unavailable: " + e.message); }
      const perr = p.error ? [p.error] : validateProvenance(p.record, bytes, source);
      if (perr.length) errors.push("invalid provenance: " + perr.join("; "));
      if (source && ev.artifact?.source && (ev.artifact.source.fragmentsDigest !== source.fragmentsDigest || ev.artifact.source.manifestSha256 !== source.manifestSha256)) errors.push("stale verification evidence: src/legacy/ changed after verification");
      facts.provenance = p.record || null;
    }
  }
  return { errors, facts };
}

export function createSnapshot(id) {
  const { errors, facts } = eligibility(id);
  if (errors.length) throw new ReleaseError(errors);
  const bytes = fs.readFileSync(DIST);
  if (sha(bytes) !== facts.artifact.sha256) throw new ReleaseError(["artifact changed during the release"]);
  const tmp = path.join(ROOT, `.${path.basename(facts.target)}.tmp-release-${process.pid}`);
  try {
    fs.writeFileSync(tmp, bytes, { flag: "wx" });
    if (!fs.readFileSync(tmp).equals(bytes)) throw new ReleaseError(["temporary snapshot copy is not byte-identical"]);
    fs.linkSync(tmp, facts.target); // never overwrites: fails with EEXIST
  } finally {
    fs.rmSync(tmp, { force: true });
  }
  const written = fs.readFileSync(facts.target);
  if (!written.equals(bytes) || sha(written) !== facts.artifact.sha256) throw new ReleaseError([`snapshot ${path.basename(facts.target)} is not byte-identical to the verified artifact — do not use it`]);
  return {
    release: `MCFITUR-${id}`, snapshot: path.basename(facts.target), sha256: facts.artifact.sha256, bytes: facts.artifact.bytes,
    sourceCommit: facts.source.commit, sourceTree: facts.source.tree, fragmentsDigest: facts.provenance.source.fragmentsDigest, manifestSha256: facts.provenance.source.manifestSha256,
    verification: facts.evidence, rollbackTo: facts.previous ? facts.previous.file : null,
    deployment: "NOT DEPLOYED — manual Cloudflare deployment requires explicit owner approval (docs/RELEASE_CHECKLIST.md section H)",
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const i = args.indexOf("--id");
  try {
    const unknown = args.filter((a, k) => !(a === "--id" || a === "--check" || k === i + 1));
    if (unknown.length) throw new ReleaseError([`unknown argument(s): ${unknown.join(" ")} (usage: release.mjs --id <n> [--check])`]);
    const id = parseId(i >= 0 ? args[i + 1] : undefined);
    if (args.includes("--check")) {
      const { errors, facts } = eligibility(id);
      if (errors.length) throw new ReleaseError(errors);
      console.log(JSON.stringify({ eligible: true, release: `MCFITUR-${id}`, artifact: facts.artifact, source: facts.source, verification: facts.evidence }, null, 1));
    } else {
      console.log(JSON.stringify(createSnapshot(id), null, 1));
    }
  } catch (e) {
    console.error("release: REFUSED — nothing was written\n" + (e.errors ? e.errors.map((x) => "  - " + x).join("\n") : e.stack || e.message));
    process.exitCode = 1;
  }
}
