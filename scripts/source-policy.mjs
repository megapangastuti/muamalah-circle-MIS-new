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
import { constants as zlibConstants, gzipSync } from "node:zlib";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

export const SOURCE_OF_TRUTH = Object.freeze({
  active: true,
  // derived from `active`, so a fixture that sets the policy inactive still reports the pre-activation reference
  get authoritative() { return this.active ? "src/legacy/ (ordered fragments + manifest build section; activated in Engineering Gate G5)" : "worker-v2-MCFITUR-31.js (historical MCFITUR-31 release artifact)"; },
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
export const PUBLISHED_PROJECTS_MODULE = "24-published-projects-projection.js";
export const PUBLISHED_PROJECTS_SOURCE = "24-published-projects-source.js";

// Fragments that are standalone ES modules (importable by tests), with their exact exported function names. The
// self-contained Worker already owns the enclosing module, so assembly removes "export " from each listed declaration.
// Each name must be declared exactly once as "export function <name>(" or "export async function <name>(" at the start
// of a line; afterwards no line of the fragment may start with an import or export statement. Anything else fails
// closed. Fragments not listed are returned unchanged (byte-identical).
export const ES_MODULE_FRAGMENTS = Object.freeze({
  [PUBLISHED_PROJECTS_MODULE]: Object.freeze(["projectLandingItems"]),
  [PUBLISHED_PROJECTS_SOURCE]: Object.freeze(["createKvProjectCatalog", "createKvLandingCuration", "buildPublishedProjects"]),
});

export function assembleFragment(file, bytes) {
  if (!Object.hasOwn(ES_MODULE_FRAGMENTS, file)) return bytes;
  let source = bytes.toString("utf8");
  for (const name of ES_MODULE_FRAGMENTS[file]) {
    const forms = [`\nexport function ${name}(`, `\nexport async function ${name}(`];
    const found = forms.filter((form) => source.includes(form));
    if (found.length !== 1 || source.split(found[0]).length !== 2) throw new Error(`Invalid export of ${name} in ${file}: exactly one "export [async] function ${name}(" declaration required`);
    source = source.replace(found[0], found[0].replace("\nexport ", "\n"));
  }
  if (/(^|\n)[ \t]*(export|import)\b/.test(source)) throw new Error(`Unsupported import or export in ${file}`);
  return Buffer.from(source);
}

const HTML_SOURCE = "src/frontend/index.html";
const HTML_FRAGMENT = "09-asset-Jn-index-html.js";


const CSS_SOURCE = "src/frontend/styles/app.css";
const CSS_FRAGMENT = "10-asset-zn-css.js";
const CSS_GZIP_HEADER = Buffer.from("1f8b08000000000002ff", "hex");

function validateCssSource(bytes) {
  if (bytes.length === 0 || !Buffer.from(bytes.toString("utf8"), "utf8").equals(bytes)) {
    throw new Error("fragment src/frontend/styles/app.css: expected non-empty UTF-8");
  }
}

function assembleCss(bytes) {
  validateCssSource(bytes);
  const gzip = gzipSync(bytes, {
    level: 9,
    windowBits: 15,
    memLevel: 8,
    strategy: zlibConstants.Z_DEFAULT_STRATEGY,
  });
  // Require the expected layout before normalizing the host-dependent gzip OS marker.
  if (!gzip.subarray(0, 9).equals(CSS_GZIP_HEADER.subarray(0, 9))) {
    throw new Error("unexpected CSS gzip header");
  }
  gzip[9] = CSS_GZIP_HEADER[9];
  const chunks = gzip.toString("base64").match(/.{1,2000}/g);
  return Buffer.from('  zn = [\n' + chunks.map(chunk => '  "' + chunk + '"').join(',\n') + '\n].join(""),\n');
}

export function assembleBuildFragment({ name, path: sourcePath, bytes }) {
  if (sourcePath === CSS_SOURCE) return assembleCss(bytes);
  if (sourcePath !== HTML_SOURCE) return assembleFragment(name, bytes);
  const gzip = gzipSync(bytes, { level: 9 });
  // Match the original Jn gzip OS marker (Unix), independently of the build host.
  gzip[9] = 3;
  return Buffer.from('var Jn = [\n    "' + gzip.toString("base64") + '",\n  ].join(""),\n');
}

// Authoritative ordered Worker inputs. Paths are repository-relative even for an isolated historical fragment directory.
export function discoverBuildInputs(fragmentDir) {
  const manifestPath = "src/legacy/manifest.json";
  const manifestBytes = fs.readFileSync(path.join(fragmentDir, "manifest.json"));
  let manifest;
  try { manifest = JSON.parse(manifestBytes.toString("utf8")); }
  catch (error) { throw new Error(`manifest is not valid JSON: ${error.message}`); }
  if (manifest?.format !== MANIFEST_FORMAT) throw new Error(`unsupported manifest format ${JSON.stringify(manifest?.format)}`);
  const list = manifest.build?.fragments;
  if (!Array.isArray(list) || !list.length) throw new Error("manifest build.fragments must be a non-empty array");
  const seen = new Set();
  const h = crypto.createHash("sha256");
  const fragments = list.map((input, index) => {
    const html = input === HTML_SOURCE;
    const css = input === CSS_SOURCE;
    const name = html ? HTML_FRAGMENT : css ? CSS_FRAGMENT : input;
    if (typeof name !== "string" || !/^[0-9]{2}-[A-Za-z0-9][A-Za-z0-9.-]*\.js$/.test(name))
      throw new Error(`fragment ${index + 1}: unsafe or invalid path ${JSON.stringify(name)}`);
    const key = name.toLowerCase();
    if (seen.has(key)) throw new Error(`fragment ${index + 1}: duplicate entry ${name}`);
    seen.add(key);
    let bytes;
    const frontend = html || css;
    const sourcePath = frontend ? input : "src/legacy/" + name;
    const diskPath = frontend ? path.join(fragmentDir, "..", sourcePath.slice("src/".length)) : path.join(fragmentDir, name);
    try { bytes = fs.readFileSync(diskPath); }
    catch (error) { throw new Error(`fragment ${frontend ? sourcePath : name}: ${error.code === "ENOENT" ? "missing" : "unreadable (" + (error.code || error.message) + ")"}`); }
    if (css) validateCssSource(bytes);
    h.update(`${frontend ? sourcePath : name}\0${sha(bytes)}\n`);
    return { name, path: sourcePath, bytes };
  });
  return {
    manifest: { path: manifestPath, bytes: manifestBytes },
    fragments,
    source: { manifestSha256: sha(manifestBytes), fragments: fragments.length, fragmentsDigest: h.digest("hex") },
  };
}

export function sourceIdentity(fragmentDir) {
  return discoverBuildInputs(fragmentDir).source;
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
