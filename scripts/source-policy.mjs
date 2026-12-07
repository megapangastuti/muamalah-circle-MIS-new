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
// SOURCE_OF_TRUTH.active stays false until the owner explicitly approves G5 (activation). While it is false:
//   - the historical release artifact worker-v2-MCFITUR-31.js remains the authoritative release reference;
//   - verify-all --track all keeps the MCFITUR-32 identity gate (generated artifact == MCFITUR-31 canonical);
//   - scripts/release.mjs refuses to create a release snapshot.
// Changing this value is a reviewed change made only in G5.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

export const SOURCE_OF_TRUTH = Object.freeze({
  active: false,
  authoritative: "worker-v2-MCFITUR-31.js (historical MCFITUR-31 release artifact)",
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

export const PROVENANCE_FORMAT = "mcfitur-artifact-provenance/1";
export const MANIFEST_FORMAT = "mcfitur-legacy-fragments/1";
// Lineage of the active fragment source: the cumulative MCFITUR-31 build stage it was extracted from.
export const LINEAGE = Object.freeze({ base: "MCFITUR-31", stage: "T2c", source: MANIFEST_FORMAT });

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
export const sha256 = sha;
export const provenancePath = (artifact) => artifact + ".provenance.json";

// Identity of a fragment source directory: manifest digest + ordered fragment digest. Throws on unreadable input.
export function sourceIdentity(fragmentDir) {
  const manifestBytes = fs.readFileSync(path.join(fragmentDir, "manifest.json"));
  const m = JSON.parse(manifestBytes.toString("utf8"));
  const list = (m.build && m.build.fragments) || [];
  const h = crypto.createHash("sha256");
  for (const f of list) h.update(`${f}\0${sha(fs.readFileSync(path.join(fragmentDir, f)))}\n`);
  return { manifestSha256: sha(manifestBytes), fragments: list.length, fragmentsDigest: h.digest("hex") };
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
