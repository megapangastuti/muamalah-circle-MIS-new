// Engineering Gate — shared source-of-truth policy, historical source pin and artifact provenance (Node built-ins only).
//
// Three identities are kept apart:
//   A. immutable MCFITUR-31 historical baseline  -> BASELINE in scripts/extract-artifact.mjs + HISTORICAL_SOURCE below
//      (fixed Git commit/tree; never derived from HEAD or from the working tree; never overwritten by a new build);
//   B. current active development artifact      -> dist/worker.js + dist/worker.js.provenance.json (generated, git-ignored,
//      written by scripts/build.mjs; validated against the current src/legacy/ by scripts/verify-artifact.mjs --track active);
//   C. approved immutable release snapshot      -> worker-v2-MCFITUR-<n>.js, created only by scripts/release.mjs from a
//      verified active artifact, plus its release record in the release notes.
//
// SOURCE_OF_TRUTH.active = true since the owner-approved Engineering Gate G5 activation (2026-12-07):
//   - src/legacy/ is the authoritative development source; the historical MCFITUR-31 artifact stays an immutable baseline
//     locked by Track H (BASELINE / HISTORICAL_SOURCE never change);
//   - verify-all --track all records P1 (MCFITUR-32 identity gate) as NOT APPLICABLE, never as PASS: every mandatory step PASS + 1 NOT
//     APPLICABLE (evaluateGateSteps below);
//   - scripts/release.mjs may create a snapshot, only from complete successful post-activation evidence.
// Before G5 (active = false) worker-v2-MCFITUR-31.js was the authoritative release reference, P1 had to PASS (14 PASS)
// and release.mjs refused every snapshot. Changing this value is always a reviewed change.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

export const SOURCE_OF_TRUTH = Object.freeze({
  active: true,
  // derived from `active`, so a fixture that sets the policy inactive still reports the pre-activation reference
  get authoritative() { return this.active ? "src/legacy/ (ordered manifest and fragments) + approved mcPjU module" : "worker-v2-MCFITUR-31.js (historical MCFITUR-31 release artifact)"; },
  pending: "G5 — explicit owner activation of src/legacy/ as the authoritative development source",
});

// The fragment tree exactly as extracted from the MCFITUR-31 baseline (MCFITUR-32, commit d8b5970). Track H reconstructs
// the historical artifact from THIS tree in Git, never from the mutable working-tree src/legacy/.
export const HISTORICAL_SOURCE = Object.freeze({
  commit: "d8b59708417d5a96c2929a80ebd82c4c11c2b489",
  path: "src/legacy",
  tree: "0b89b5461d69e2c305451fc351aaec2449912b94",
  files: 37, // 36 fragments + manifest.json
});

// Mandatory gate steps of `verify-all.mjs --track all` (full mode). One rule set, shared by verify-all.mjs (summary, JSON
// evidence, overall result, exit code) and release.mjs (release eligibility):
//   - H1–H4 and A1–A11 are mandatory under every policy and must PASS (A10 = MCFITUR-35A notification integrity, added
//     under MCFITUR-35A-PHASE-3-OWNER-APPROVAL; A11 = MCFITUR-36-P0A runtime configuration integrity, added under the
//     approved MCFITUR-36-P0A regression integration);
//   - P1 (pre-activation identity gate) must PASS while SOURCE_OF_TRUTH.active is false; once activated (G5) it is recorded
//     as NOT APPLICABLE, with a reason, and is never counted as PASS;
//   - NOT APPLICABLE is allowed for P1 only, and only under the activated policy.
export const STEP_STATUS = Object.freeze({ PASS: "PASS", FAIL: "FAIL", NOT_RUN: "NOT RUN", NOT_APPLICABLE: "NOT APPLICABLE" });
export const MANDATORY_STEPS = Object.freeze(["H1", "H2", "H3", "H4", "A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11"]);
export const POLICY_STEP = "P1";
export const POLICY_STEP_NOT_APPLICABLE_REASON = "source-of-truth transition activated (G5): the pre-activation identity gate no longer applies; the MCFITUR-31 canonical identity remains enforced by Track H (H1 reconstruction from the pinned tree, H2, H3)";

// Validate the step records of a full --track all gate against a source-of-truth policy. Returns a list of errors (empty = valid).
export function evaluateGateSteps(steps, { active }) {
  if (!Array.isArray(steps)) return ["verification evidence steps missing or not an array"];
  const errs = [];
  const known = new Set([...MANDATORY_STEPS, POLICY_STEP]);
  const statuses = new Set(Object.values(STEP_STATUS));
  const ids = steps.map((s) => (s && typeof s.id === "string" ? s.id : "(no id)"));
  const dup = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dup.length) errs.push(`duplicate verification step id(s): ${dup.join(", ")}`);
  const unexpected = [...new Set(ids.filter((id) => !known.has(id)))];
  if (unexpected.length) errs.push(`unexpected verification step id(s): ${unexpected.join(", ")}`);
  const invalid = steps.filter((s) => !s || !statuses.has(s.status)).map((s) => `${s?.id ?? "(no id)"}=${JSON.stringify(s?.status)}`);
  if (invalid.length) errs.push(`invalid step status value(s): ${invalid.join(", ")}`);
  const byId = (id) => steps.filter((s) => s && s.id === id);
  const missing = MANDATORY_STEPS.filter((id) => { const m = byId(id); return m.length !== 1 || m[0].status !== STEP_STATUS.PASS; });
  if (missing.length) errs.push(`mandatory verification steps missing or not passing: ${missing.join(", ")}`);
  const naMandatory = MANDATORY_STEPS.filter((id) => byId(id).some((s) => s.status === STEP_STATUS.NOT_APPLICABLE));
  if (naMandatory.length) errs.push(`NOT APPLICABLE is allowed only for ${POLICY_STEP} under the activated policy, not for mandatory step(s): ${naMandatory.join(", ")}`);
  if (steps.some((s) => s && (s.status === STEP_STATUS.FAIL || s.status === STEP_STATUS.NOT_RUN))) errs.push("verification evidence contains failed or not-run steps");
  const p1 = byId(POLICY_STEP);
  if (!p1.length) errs.push(`${POLICY_STEP} (pre-activation identity gate) missing from the evidence`);
  else if (p1.length === 1) {
    const st = p1[0].status;
    if (active) {
      if (st === STEP_STATUS.PASS) errs.push(`${POLICY_STEP} recorded as PASS under the activated policy: after G5 it must be NOT APPLICABLE and is never counted as PASS`);
      else if (st !== STEP_STATUS.NOT_APPLICABLE) errs.push(`${POLICY_STEP} status ${JSON.stringify(st)} under the activated policy, expected NOT APPLICABLE`);
    } else {
      if (st === STEP_STATUS.NOT_APPLICABLE) errs.push(`${POLICY_STEP} recorded as NOT APPLICABLE before activation: the pre-activation identity gate must PASS`);
      else if (st !== STEP_STATUS.PASS) errs.push(`${POLICY_STEP} status ${JSON.stringify(st)} before activation, expected PASS`);
    }
  }
  return errs;
}

export const PROVENANCE_FORMAT = "mcfitur-artifact-provenance/1";
export const MANIFEST_FORMAT = "mcfitur-legacy-fragments/1";
// Lineage of the active fragment source: the cumulative MCFITUR-31 build stage it was extracted from.
export const LINEAGE = Object.freeze({ base: "MCFITUR-31", stage: "T2c", source: MANIFEST_FORMAT });

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
export const sha256 = sha;
export const provenancePath = (artifact) => artifact + ".provenance.json";

// The only supported transitional input. The fixed emitted hash deliberately
// requires review before this bridge can accept a different function body.
const MODULE_MARKER = "@mc-pj-url-v1";
const MODULE_PATH = "src/features/projects/domain/mc-pj-url.mjs";
const MODULE_HASH = "a0fc5c2412eba3e0474a003c420c250fa06065f5a89b27bba6a2dff60d127d8f";
export function transitionalInputs(fragmentDir, manifest) {
  const list = manifest?.build?.fragments;
  if (!Array.isArray(list) || !list.length) throw new Error("manifest build.fragments must be a non-empty array");
  const indexes = list.flatMap((v, i) => v === MODULE_MARKER ? [i] : []);
  const transitional = indexes.length > 0 || Object.hasOwn(manifest.build, "moduleBridge");
  if (!transitional) {
    if (list.includes("15-mcpj-project-helpers.js") && !list.includes("15-mcpj-url.js")) {
      const helper = fs.readFileSync(path.join(fragmentDir, "15-mcpj-project-helpers.js"), "utf8");
      if (!helper.startsWith("function mcPjU(u) {\n")) throw new Error("missing mcPjU module bridge or historical definition");
    }
    return null;
  }
  if (manifest.build.moduleBridge !== "mc-pj-url-export-prefix/1" || indexes.length !== 1) throw new Error("invalid transitional module bridge");
  const seen = new Set();
  for (const entry of list) {
    if (typeof entry !== "string" || (entry !== MODULE_MARKER && !/^[0-9]{2}-[A-Za-z0-9][A-Za-z0-9.-]*\.js$/.test(entry))) throw new Error("invalid transitional input path");
    const key = entry.toLowerCase();
    if (seen.has(key)) throw new Error("duplicate transitional input");
    seen.add(key);
  }
  const pos = indexes[0];
  if (list[pos - 1] !== "14-legacy-t.js" || list[pos + 1] !== "15-mcpj-project-helpers.js" || list.includes("15-mcpj-url.js")) throw new Error("invalid module integration position");
  const root = path.resolve(fragmentDir, "../..");
  const file = path.join(root, ...MODULE_PATH.split("/"));
  const raw = fs.readFileSync(file);
  const prefix = Buffer.from("export ");
  if (!raw.subarray(0, prefix.length).equals(prefix) || sha(raw.subarray(prefix.length)) !== MODULE_HASH) throw new Error("unsupported mcPjU module structure or contents");
  const emitted = raw.subarray(prefix.length);
  const toolFiles = ["scripts/build.mjs", "scripts/source-policy.mjs", "scripts/verify-artifact.mjs", "scripts/verify-all.mjs"];
  const tooling = toolFiles.map((p) => ({ path: p, sha256: sha(fs.readFileSync(path.join(root, ...p.split("/")))) }));
  return { pos, raw, emitted, info: { path: MODULE_PATH, sourceBytes: raw.length, sourceSha256: sha(raw), emittedBytes: emitted.length, emittedSha256: sha(emitted), transform: manifest.build.moduleBridge, position: pos, tooling } };
}

// Identity of a fragment source directory: manifest digest + ordered fragment digest. Throws on unreadable input.
export function sourceIdentity(fragmentDir) {
  const manifestBytes = fs.readFileSync(path.join(fragmentDir, "manifest.json"));
  const m = JSON.parse(manifestBytes.toString("utf8"));
  const list = (m.build && m.build.fragments) || [];
  const bridge = transitionalInputs(fragmentDir, m);
  const h = crypto.createHash("sha256");
  for (const f of list) h.update(`${f}\0${sha(f === MODULE_MARKER ? bridge.raw : fs.readFileSync(path.join(fragmentDir, f)))}\n`);
  if (bridge) h.update(JSON.stringify(bridge.info));
  return { manifestSha256: sha(manifestBytes), fragments: list.length, fragmentsDigest: h.digest("hex"), ...(bridge ? { module: bridge.info } : {}) };
}

// Provenance record written next to a generated artifact. Deterministic: no time, host or path information.
export function provenanceRecord(bytes, source) {
  return {
    format: PROVENANCE_FORMAT,
    builder: "scripts/build.mjs",
    artifact: { bytes: bytes.length, sha256: sha(bytes) },
    source: { manifest: "src/legacy/manifest.json", ...source },
    lineage: { ...LINEAGE },
  };
}

export function readProvenance(artifact) {
  const p = provenancePath(artifact);
  if (!fs.existsSync(p)) return { error: `provenance record missing: ${path.basename(p)}` };
  try { return { record: JSON.parse(fs.readFileSync(p, "utf8")) }; } catch (e) { return { error: `provenance record unreadable: ${e.message}` }; }
}

// Validate a provenance record against the artifact bytes and (optionally) the current source identity.
// Returns a list of errors (empty = valid).
export function validateProvenance(record, bytes, source) {
  const errs = [];
  if (!record || typeof record !== "object") return ["provenance record missing or not an object"];
  if (record.format !== PROVENANCE_FORMAT) errs.push(`provenance format ${JSON.stringify(record.format)} ≠ ${PROVENANCE_FORMAT}`);
  if (record.builder !== "scripts/build.mjs") errs.push(`provenance builder ${JSON.stringify(record.builder)} ≠ scripts/build.mjs`);
  if (!record.artifact || record.artifact.sha256 !== sha(bytes) || record.artifact.bytes !== bytes.length) errs.push("provenance artifact sha256/size do not match the artifact bytes (stale or substituted artifact)");
  if (!record.lineage || record.lineage.base !== LINEAGE.base || record.lineage.stage !== LINEAGE.stage || record.lineage.source !== LINEAGE.source) errs.push("provenance lineage is not the MCFITUR-31 fragment lineage");
  if (source) {
    const s = record.source || {};
    if (s.manifestSha256 !== source.manifestSha256) errs.push("provenance manifest digest ≠ current src/legacy/manifest.json (stale artifact)");
    if (s.fragmentsDigest !== source.fragmentsDigest || s.fragments !== source.fragments) errs.push("provenance fragment digest ≠ current src/legacy/ fragments (stale artifact)");
    if (JSON.stringify(s.module) !== JSON.stringify(source.module)) errs.push("provenance module metadata differs from current authoritative source");
  }
  return errs;
}

// Export the pinned historical fragment tree from Git into dest/src/legacy (dest must not contain src/legacy yet).
// gitArgs: e.g. ["-C", repoRoot] or ["--git-dir=" + gitDir]. Verifies the tree id before writing anything.
export function exportHistoricalSource(dest, gitArgs) {
  const git = (a, opts = {}) => execFileSync("git", [...gitArgs, ...a], { maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"], ...opts });
  const tree = git(["rev-parse", "--verify", "--quiet", `${HISTORICAL_SOURCE.commit}:${HISTORICAL_SOURCE.path}`]).toString().trim();
  if (tree !== HISTORICAL_SOURCE.tree) throw new Error(`pinned historical source tree ${tree || "(missing)"} ≠ ${HISTORICAL_SOURCE.tree}`);
  const entries = git(["ls-tree", "-z", HISTORICAL_SOURCE.tree]).toString().split("\0").filter(Boolean).map((l) => {
    const [meta, name] = l.split("\t");
    const [mode, type, id] = meta.split(" ");
    return { mode, type, id, name };
  });
  if (entries.length !== HISTORICAL_SOURCE.files || entries.some((e) => e.type !== "blob" || !/^[0-9A-Za-z][0-9A-Za-z.-]*\.(js|json)$/.test(e.name))) throw new Error("pinned historical source tree has an unexpected shape");
  const out = path.join(dest, "src", "legacy");
  if (fs.existsSync(out)) throw new Error(`refusing to overwrite ${out}`);
  fs.mkdirSync(out, { recursive: true });
  for (const e of entries) fs.writeFileSync(path.join(out, e.name), git(["cat-file", "blob", e.id]));
  return { dir: out, files: entries.length };
}
