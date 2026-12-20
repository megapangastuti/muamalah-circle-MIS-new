// MCFITUR-32 F0 — normal build: concatenate the ordered legacy source fragments into dist/worker.js.
//
// usage (any working directory):
//   node scripts/build.mjs               -> dist/worker.js
//   node scripts/build.mjs --out FILE    -> FILE (e.g. a temp path for determinism checks)
//
// The build:
// - reads ONLY src/legacy/manifest.json ("build" section) and the fragment files it lists, in that order;
// - concatenates fragment bytes, removing the standalone projection's export for Worker assembly;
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
import { fileURLToPath } from "node:url";
import { assembleFragment, discoverBuildInputs, provenancePath, provenanceRecord } from "./source-policy.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FRAGMENT_DIR = path.join(ROOT, "src", "legacy");
const DEFAULT_OUT = path.join(ROOT, "dist", "worker.js");

class BuildError extends Error {
  constructor(errors) {
    super(errors.join("\n"));
    this.errors = errors;
  }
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
  const { fragments, source } = discoverBuildInputs(FRAGMENT_DIR);
  const bytes = Buffer.concat(fragments.map(({ name, bytes }) => assembleFragment(name, bytes)));
  const record = provenanceRecord(bytes, source);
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
  return { output: relOf(out), fragments: fragments.length, bytes: bytes.length, sha256: record.artifact.sha256, provenance: relOf(prov) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(build(process.argv.slice(2)), null, 1));
  } catch (e) {
    console.error("build: FAILED — no artifact was written\n" + (e.errors ? e.errors.map((x) => "  - " + x).join("\n") : e.stack || e.message));
    process.exitCode = 1;
  }
}
