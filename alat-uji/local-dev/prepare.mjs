// T7B.2 — prepare the generated Worker artifact for the LOCAL development runtime (never deployed, never a release).
//
// usage (from alat-uji/local-dev):   node prepare.mjs
//
// What it does, in this order (fail closed: any error = nothing eligible to start):
//   1. removes any previously prepared artifact and preparation record, so a failed run never leaves an old copy that
//      the launcher could start;
//   2. requires the activated source-of-truth policy (SOURCE_OF_TRUTH.active, Engineering Gate G5);
//   3. reads dist/worker.js and its provenance record and validates them with the shared helpers in
//      scripts/source-policy.mjs: format, builder, sha256 + byte size, MCFITUR-31 fragment lineage and the CURRENT
//      src/legacy/ identity (rejects missing/malformed provenance, stale and substituted artifacts);
//   4. checks local-runtime compatibility with the installed esbuild parser (defense in depth, not network isolation):
//      the local runtime currently expects a single-file ES module with a default export and no module imports, so
//      import/export-from statements, require() calls and dynamic import() (also with a computed specifier) are refused.
//      This is a constraint of the current local runtime only, not an architectural rule for the application source;
//   5. copies the bytes unchanged to .build/worker.mjs (temp file + rename), re-reads and re-hashes the copy, and only
//      then writes .build/prepare.json. The launcher requires both and re-checks the copy's sha256 before starting.
//
// Never writes to src/, dist/, historical artifacts or release snapshots; only to .build/ in this folder.
// Node.js built-ins + scripts/source-policy.mjs + the already installed esbuild (parser only, no bundling output used).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { SOURCE_OF_TRUTH, readProvenance, validateProvenance, sourceIdentity, sha256 } from "../../scripts/source-policy.mjs";

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(HERE, "..", "..");
export const BUILD_DIR = path.join(HERE, ".build");
export const PREPARED_NAME = "worker.mjs";
export const RECORD_NAME = "prepare.json";
export const RECORD_FORMAT = "mc-local-dev-prepare/1";
// Shown with every refusal: a missing or stale artifact is fixed by rebuilding from the repository root.
export const BUILD_HINT =
  "Cara memperbaiki: buka terminal di folder utama repo (notion-setup), jalankan `node scripts/build.mjs`, lalu ulangi perintah ini.\n" +
  "(How to fix: from the repository root run `node scripts/build.mjs`, then retry.)";

const requireLocal = createRequire(path.join(HERE, "package.json"));

class PrepareError extends Error {
  constructor(errors) {
    super(errors.join("\n"));
    this.errors = errors;
  }
}

// Static local-runtime compatibility check. Returns a list of errors (empty = compatible).
export async function analyzeModule(code) {
  let esbuild;
  try {
    esbuild = requireLocal("esbuild");
  } catch {
    return ["local-runtime compatibility check unavailable: the installed esbuild parser cannot be loaded (run npm ci in alat-uji/local-dev)"];
  }
  const errs = [];
  let result;
  try {
    result = await esbuild.build({
      stdin: { contents: code, loader: "js", sourcefile: "artifact.mjs" },
      bundle: true, write: false, metafile: true, format: "esm", platform: "neutral", logLevel: "silent",
      plugins: [{ name: "mark-every-import-external", setup(b) { b.onResolve({ filter: /.*/ }, (a) => ({ path: a.path, external: true })); } }],
    });
  } catch (e) {
    return [`artifact is not a parsable ES module: ${String(e.message).split("\n")[0]}`];
  }
  const input = Object.values(result.metafile.inputs)[0] || { imports: [] };
  const output = Object.values(result.metafile.outputs)[0] || { exports: [] };
  const imports = input.imports.map((i) => `${i.kind} ${JSON.stringify(i.path)}`);
  if (imports.length) errs.push(`artifact imports modules (${imports.slice(0, 5).join(", ")}${imports.length > 5 ? ", …" : ""}); the local runtime accepts a single import-free module only`);
  if (!output.exports.includes("default")) errs.push("artifact has no default export (Worker handler)");
  // A computed dynamic import (import(x)) is not listed in the metafile; detect it by lowering dynamic import: the
  // output changes only when the module contains a real import() expression (strings and comments are unaffected).
  const plain = await esbuild.transform(code, { loader: "js", format: "esm", logLevel: "silent" });
  const lowered = await esbuild.transform(code, { loader: "js", format: "esm", logLevel: "silent", supported: { "dynamic-import": false } });
  if (plain.code !== lowered.code) errs.push("artifact contains a dynamic import() expression; the local runtime accepts a single import-free module only");
  return errs;
}

function removePrepared(outDir) {
  // Record first: without a record the launcher refuses to start even if a stale copy survived a crash.
  for (const f of [RECORD_NAME, PREPARED_NAME]) fs.rmSync(path.join(outDir, f), { force: true });
}

// options: { root, outDir, policy } — root/outDir/policy exist for the negative tests (temporary fixtures); the CLI
// always uses the repository root, .build/ and the real SOURCE_OF_TRUTH.
export async function prepare({ root = REPO_ROOT, outDir = BUILD_DIR, policy = SOURCE_OF_TRUTH } = {}) {
  fs.mkdirSync(outDir, { recursive: true });
  removePrepared(outDir);
  if (!policy || policy.active !== true) throw new PrepareError(["source-of-truth policy is not active (Engineering Gate G5): local development runs only from the activated src/legacy/ source"]);
  const artifact = path.join(root, "dist", "worker.js");
  if (!fs.existsSync(artifact)) throw new PrepareError(["dist/worker.js is missing: run node scripts/build.mjs first"]);
  const bytes = fs.readFileSync(artifact);
  const prov = readProvenance(artifact);
  if (prov.error) throw new PrepareError([prov.error + " (run node scripts/build.mjs)"]);
  let source;
  try {
    source = sourceIdentity(path.join(root, "src", "legacy"));
  } catch (e) {
    throw new PrepareError([`cannot read the current src/legacy/ source identity: ${e.code || e.message}`]);
  }
  const errs = validateProvenance(prov.record, bytes, source);
  if (errs.length) throw new PrepareError(errs.map((e) => e + " — rebuild with node scripts/build.mjs"));
  const compat = await analyzeModule(bytes.toString("utf8"));
  if (compat.length) throw new PrepareError(compat);

  const digest = sha256(bytes);
  const dest = path.join(outDir, PREPARED_NAME);
  const tmp = `${dest}.tmp-${process.pid}`;
  try {
    fs.writeFileSync(tmp, bytes, { flag: "wx" });
    fs.renameSync(tmp, dest);
  } catch (e) {
    fs.rmSync(tmp, { force: true });
    throw e;
  }
  const copy = fs.readFileSync(dest);
  if (copy.length !== bytes.length || sha256(copy) !== digest) {
    removePrepared(outDir);
    throw new PrepareError(["prepared copy differs from dist/worker.js (copy verification failed)"]);
  }
  const record = {
    format: RECORD_FORMAT,
    purpose: "LOCAL DEVELOPMENT ONLY — never deploy, never a release snapshot",
    artifact: { file: PREPARED_NAME, from: "dist/worker.js", bytes: bytes.length, sha256: digest },
    provenance: { format: prov.record.format, lineage: prov.record.lineage, source: { manifestSha256: source.manifestSha256, fragments: source.fragments, fragmentsDigest: source.fragmentsDigest } },
    policy: { active: true },
    compatibility: { singleModule: true, imports: 0, defaultExport: true },
  };
  fs.writeFileSync(path.join(outDir, RECORD_NAME), JSON.stringify(record, null, 1) + "\n");
  return record;
}

// Used by the launcher: the prepared copy must exist, match its record, and the record must describe the current
// dist/worker.js. Returns { record, file } or throws.
export function loadPrepared({ root = REPO_ROOT, outDir = BUILD_DIR } = {}) {
  const recFile = path.join(outDir, RECORD_NAME), file = path.join(outDir, PREPARED_NAME);
  let record;
  try {
    record = JSON.parse(fs.readFileSync(recFile, "utf8"));
  } catch {
    throw new PrepareError(["no valid preparation record: run node prepare.mjs"]);
  }
  if (!record || record.format !== RECORD_FORMAT || !record.artifact) throw new PrepareError(["preparation record has an unexpected format: run node prepare.mjs"]);
  if (!fs.existsSync(file)) throw new PrepareError(["prepared artifact missing: run node prepare.mjs"]);
  const copy = fs.readFileSync(file);
  if (copy.length !== record.artifact.bytes || sha256(copy) !== record.artifact.sha256) throw new PrepareError(["prepared artifact does not match its preparation record: run node prepare.mjs"]);
  const dist = path.join(root, "dist", "worker.js");
  if (!fs.existsSync(dist) || sha256(fs.readFileSync(dist)) !== record.artifact.sha256) throw new PrepareError(["prepared artifact is not the current dist/worker.js (rebuilt since preparation): run node prepare.mjs"]);
  return { record, file };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const r = await prepare();
    console.log(`prepare: OK — .build/${PREPARED_NAME} = dist/worker.js (${r.artifact.bytes} bytes, sha256 ${r.artifact.sha256})`);
  } catch (e) {
    console.error("prepare: REFUSED — no prepared artifact is available\n" + (e.errors ? e.errors.map((x) => "  - " + x).join("\n") : e.stack || e.message) + "\n" + BUILD_HINT);
    process.exitCode = 1;
  }
}
