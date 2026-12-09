// MCFITUR-32 F0 — normal build: concatenate the ordered legacy source fragments into dist/worker.js.
//
// usage (any working directory):
//   node scripts/build.mjs               -> dist/worker.js
//   node scripts/build.mjs --out FILE    -> FILE (e.g. a temp path for determinism checks)
//
// The build:
// - reads the ordered manifest and its legacy fragments, plus the one explicitly approved module bridge if present;
// - concatenates emitted bytes (no separators, newline changes, formatting or minification);
// - writes the result through a temporary file + rename, so a failed build never leaves a partial artifact;
// - never reads the historical release artifact, never uses Git, never runs extraction, never writes to src/;
// - writes a deterministic provenance record next to the artifact (<out>.provenance.json, e.g.
//   dist/worker.js.provenance.json): artifact sha256/size, manifest digest, ordered fragment digest and the fragment
//   lineage. Any previous record is removed BEFORE the artifact is replaced, so a failed or interrupted build never
//   leaves a record that describes other bytes. Validation: scripts/verify-artifact.mjs --track active (Engineering Gate).
// Identity with the release baseline is checked separately by scripts/verify-artifact.mjs.
// Node.js built-in modules only.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { provenancePath, provenanceRecord, MANIFEST_FORMAT, sourceIdentity, transitionalInputs } from "./source-policy.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FRAGMENT_DIR = path.join(ROOT, "src", "legacy");
const MANIFEST = path.join(FRAGMENT_DIR, "manifest.json");
const DEFAULT_OUT = path.join(ROOT, "dist", "worker.js");
const FORMAT = MANIFEST_FORMAT; // "mcfitur-legacy-fragments/1"
const SAFE_NAME = /^[0-9]{2}-[A-Za-z0-9][A-Za-z0-9.-]*\.js$/;

class BuildError extends Error {
  constructor(errors) {
    super(errors.join("\n"));
    this.errors = errors;
  }
}

function readManifest() {
  let text;
  try {
    text = fs.readFileSync(MANIFEST, "utf8");
  } catch (e) {
    throw new BuildError([`cannot read ${path.relative(ROOT, MANIFEST)}: ${e.code || e.message}`]);
  }
  let m;
  try {
    m = JSON.parse(text);
  } catch (e) {
    throw new BuildError([`manifest is not valid JSON: ${e.message}`]);
  }
  if (!m || m.format !== FORMAT) throw new BuildError([`unsupported manifest format ${JSON.stringify(m && m.format)} (expected ${FORMAT})`]);
  return { m, sha256: crypto.createHash("sha256").update(text, "utf8").digest("hex") };
}

// Validate the ordered fragment list: non-empty, plain safe file names, no duplicates (case-insensitive for Windows).
function fragmentList(m) {
  const list = m.build && m.build.fragments;
  if (!Array.isArray(list) || !list.length) throw new BuildError(["manifest build.fragments must be a non-empty array"]);
  const errors = [], seen = new Set();
  list.forEach((f, i) => {
    if (f === "@mc-pj-url-v1" && m.build.moduleBridge === "mc-pj-url-export-prefix/1") {
      if (seen.has(f)) errors.push(`fragment ${i + 1}: duplicate entry ${f}`);
      else seen.add(f);
    } else if (typeof f !== "string" || !SAFE_NAME.test(f)) errors.push(`fragment ${i + 1}: unsafe or invalid path ${JSON.stringify(f)} (expected a plain name like 01-header.js)`);
    else if (seen.has(f.toLowerCase())) errors.push(`fragment ${i + 1}: duplicate entry ${f}`);
    else seen.add(f.toLowerCase());
  });
  if (errors.length) throw new BuildError(errors);
  return list;
}

function resolveOut(argv) {
  const i = argv.indexOf("--out");
  if (i < 0) return DEFAULT_OUT;
  if (!argv[i + 1]) throw new BuildError(["--out requires a file path"]);
  const out = path.resolve(argv[i + 1]);
  const rel = path.relative(path.join(ROOT, "src"), out);
  if (!rel.startsWith("..") && !path.isAbsolute(rel)) throw new BuildError(["--out must not point inside src/ (the build never writes source fragments)"]);
  if (/^worker-v2-MCFITUR-.*\.js$/i.test(path.basename(out)) || /^worker-rapi-sebelum-/i.test(path.basename(out)))
    throw new BuildError(["--out must not overwrite a historical release artifact or backup name"]);
  return out;
}

export function build(argv = []) {
  const out = resolveOut(argv);
  const manifest = readManifest();
  const list = fragmentList(manifest.m);
  const bridge = transitionalInputs(FRAGMENT_DIR, manifest.m);
  const errors = [], parts = [];
  for (const f of list) {
    try {
      parts.push(f === "@mc-pj-url-v1" ? bridge.emitted : fs.readFileSync(path.join(FRAGMENT_DIR, f)));
    } catch (e) {
      errors.push(`fragment ${f}: ${e.code === "ENOENT" ? "missing" : "unreadable (" + (e.code || e.message) + ")"}`);
    }
  }
  if (errors.length) throw new BuildError(errors);
  const bytes = Buffer.concat(parts);
  const record = provenanceRecord(bytes, sourceIdentity(FRAGMENT_DIR));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const prov = provenancePath(out);
  fs.rmSync(prov, { force: true }); // never leave a record that describes other bytes
  const writeAtomic = (file, data) => {
    const tmp = `${file}.tmp-build-${process.pid}`;
    try {
      fs.writeFileSync(tmp, data, { flag: "wx" });
      fs.renameSync(tmp, file);
    } catch (e) {
      fs.rmSync(tmp, { force: true });
      throw e;
    }
  };
  writeAtomic(out, bytes);
  writeAtomic(prov, JSON.stringify(record, null, 1) + "\n");
  const relOf = (p) => { const r = path.relative(ROOT, p).split(path.sep).join("/"); return r.startsWith("..") ? p : r; };
  return { output: relOf(out), fragments: list.length, bytes: bytes.length, sha256: record.artifact.sha256, provenance: relOf(prov) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(build(process.argv.slice(2)), null, 1));
  } catch (e) {
    console.error("build: FAILED — no artifact was written\n" + (e.errors ? e.errors.map((x) => "  - " + x).join("\n") : e.stack || e.message));
    process.exitCode = 1;
  }
}
