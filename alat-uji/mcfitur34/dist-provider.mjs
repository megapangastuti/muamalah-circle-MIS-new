// MCFITUR-34 — TRANSITIONAL test adapter (preload): runs the unchanged MCFITUR-31 suites against the GENERATED artifact.
//
// usage (normally via run-legacy.mjs --mode dist):
//   MC34_DIST=<dist/worker.js> MC34_PROVENANCE=<log.jsonl> MC34_SUITE=<name> node --import ./alat-uji/mcfitur34/dist-provider.mjs <suite>
//
// The historical suites obtain their "after" worker by calling build() of alat-uji/mcfitur31/build.js (CommonJS), which
// rebuilds MCFITUR-31 from worker-v2-MCFITUR-30.js. This preload loads that same CommonJS module instance (shared
// require cache) and wraps its exported build():
//   * default build (no options)            -> copies the exact bytes of the generated artifact (MC34_DIST) to `out`;
//   * historical variants (one flag each)   -> unchanged historical build (noT2b = T5, noT2c = T2b, presence = flag ON);
//   * anything else (unknown option, combination, unexpected source path) -> throws. There is NO silent fallback to the
//     historical default build.
// Metadata (bytes, sha256) is computed from the bytes actually written. `stage` (Engineering Gate) is derived ONLY from
// validated artifact provenance: the record scripts/build.mjs writes next to the artifact (<artifact>.provenance.json)
// must exist, describe exactly the copied bytes (sha256 + size) and carry the MCFITUR-31 fragment lineage whose stage
// equals build.js STAGE; otherwise stage = null (never fabricated). The artifact's header text is NOT used any more (the
// header is application content and may change legitimately). Whether the record also matches the current src/legacy/
// is verified separately by scripts/verify-artifact.mjs --track active.
// Every intercepted call is appended to MC34_PROVENANCE (one JSON line). Nothing is written to dist/, src/ or build.js.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { readProvenance, validateProvenance } from "../../scripts/source-policy.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const BUILD_JS = path.join(ROOT, "alat-uji", "mcfitur31", "build.js");
const fail = (msg) => { throw new Error("[mc34 dist-provider] " + msg); };

const DIST = process.env.MC34_DIST ? path.resolve(process.env.MC34_DIST) : fail("MC34_DIST is not set (path of the generated artifact)");
const LOG = process.env.MC34_PROVENANCE ? path.resolve(process.env.MC34_PROVENANCE) : fail("MC34_PROVENANCE is not set");
const SUITE = process.env.MC34_SUITE || path.basename(process.argv[1] || "unknown");
if (!fs.existsSync(DIST)) fail(`generated artifact not found: ${DIST}`);

let B;
try { B = createRequire(import.meta.url)(BUILD_JS); } catch (e) { fail(`historical build module cannot be loaded: ${e.message}`); }
if (!B || typeof B.build !== "function" || typeof B.SRC !== "string" || typeof B.STAGE !== "string") fail("historical build module has an unexpected shape (build/SRC/STAGE)");
if (B.__mc34Provider) fail("shim installed twice");

const historicalBuild = B.build;
// Inventory of option objects used by the suites (test.mjs, test-t3/t4/t5, test-t2b, test-t2c, baseline):
const VARIANTS = { noT2b: "historical T5 variant", noT2c: "historical T2b variant", presence: "historical presence-ON variant" };
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const record = (o) => fs.appendFileSync(LOG, JSON.stringify({ suite: SUITE, pid: process.pid, ...o }) + "\n");

function classify(opts) {
  if (opts === undefined) return "default";
  if (opts === null || typeof opts !== "object" || Array.isArray(opts)) fail(`unsupported build options: ${JSON.stringify(opts)}`);
  const keys = Object.keys(opts);
  if (keys.length === 0) return "default";
  if (keys.length !== 1 || !(keys[0] in VARIANTS) || opts[keys[0]] !== true) fail(`unsupported or ambiguous build options: ${JSON.stringify(opts)}`);
  return keys[0];
}

function providedBuild(src = B.SRC, out = B.TMP_OUT, opts) {
  if (path.resolve(src) !== path.resolve(B.SRC)) fail(`unexpected source path: ${src}`);
  const kind = classify(opts);
  if (kind !== "default") {
    const r = historicalBuild(src, out, opts);
    record({ requestedSrc: path.basename(src), requestedOpts: opts, provider: "historical", variant: VARIANTS[kind], bytes: r.bytes, sha256: r.sha256, classification: "historical-variant" });
    return r;
  }
  if (!fs.existsSync(DIST)) fail(`generated artifact disappeared: ${DIST}`);
  const bytes = fs.readFileSync(DIST);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, bytes);
  const written = fs.readFileSync(out);
  if (!written.equals(bytes)) fail("copy of the generated artifact is not byte-identical");
  const p = readProvenance(DIST);
  const provenanceErrors = p.error ? [p.error] : validateProvenance(p.record, written);
  const stage = !provenanceErrors.length && p.record.lineage.stage === B.STAGE ? B.STAGE : null;
  const r = { out, stage, bytes: written.length, sha256: sha(written) };
  record({ requestedSrc: path.basename(src), requestedOpts: opts ?? null, provider: "generated", artifact: path.relative(ROOT, DIST).split(path.sep).join("/"), bytes: r.bytes, sha256: r.sha256, stageDerivedFromProvenance: stage, provenanceErrors, classification: "generated-artifact (suites append test-only exports when loading: instrumented-derived)" });
  return r;
}

B.build = providedBuild;
Object.defineProperty(B, "__mc34Provider", { value: { dist: DIST, log: LOG }, enumerable: false });
if (B.build !== providedBuild) fail("shim could not be installed on the build module exports");
record({ event: "installed", buildModule: path.relative(ROOT, BUILD_JS).split(path.sep).join("/"), artifact: path.relative(ROOT, DIST).split(path.sep).join("/") });
