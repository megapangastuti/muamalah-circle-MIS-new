// MCFITUR-34 — historical gzip OS-byte compatibility adapter (TEST INFRASTRUCTURE ONLY).
//
// Why: alat-uji/mcfitur31/build.js re-packs the frontend blob Fn with zlib.gzipSync(text, { level: 9 }). zlib writes
// the gzip header OS byte from a compile-time constant: 10 on Windows, 3 on Unix. The canonical MCFITUR-31 artifact
// (sha256 6ef74713…) was built on Windows, so its Fn header carries OS 10. On Linux the historical build differs from the
// canonical artifact in exactly that byte (2 base64 characters); payload, CRC and size are identical. Evidence:
// docs/MCFITUR-34-GENERATED-ARTIFACT-REGRESSION.md §9a.
//
// What: wraps zlib.gzipSync and, ONLY for the historical compression call (caller = function writeBlob in a file whose
// sha256 equals the pinned historical build.js), calls the original gzipSync with the unchanged input and options, then
// validates the result and sets the OS byte 3 -> 10 (10 stays 10). Nothing else is changed: no mtime, flags, payload,
// CRC or size normalization, and never substituted bytes. Every other gzipSync call passes through untouched.
//
// Activation (explicit, no silent fallback):
//   node --import "<file URL of this module>?install" ...      requires MC34_GZIP_LOG (JSONL provenance file) and
//                                                              MC34_GZIP_CONTEXT (label of the historical build context)
// Importing this module WITHOUT "?install" only exposes the pure functions below (used by the runners and tests).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

export const HISTORICAL_BUILD_SHA256 = "761a78f980a0254300ce09f7be4c6666689d546571304614956d7ed7fb33e99c"; // alat-uji/mcfitur31/build.js (LF, as committed)
export const AUTHORIZED_CALLER = "writeBlob";
export const EXPECTED_HEADER = Buffer.from([0x1f, 0x8b, 0x08, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02]); // magic, CM deflate, FLG 0, MTIME 0, XFL 2 (level 9)
export const OS_UNIX = 3, OS_WINDOWS = 10;
const MARK = Symbol.for("mc34.gzipOsAdapter");
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const fail = (msg) => { throw new Error("[mc34 gzip-os-adapter] " + msg); };

// Pure: validate one historical gzip stream and normalize its OS byte. `input` (optional) must equal the decompressed data.
export function normalizeHistoricalGzip(gz, input) {
  if (!Buffer.isBuffer(gz)) fail("compressed output is not a Buffer");
  if (gz.length < 18) fail(`truncated gzip stream (${gz.length} bytes)`);
  const hdr = gz.subarray(0, 9);
  if (!hdr.equals(EXPECTED_HEADER)) fail(`unexpected gzip header ${hdr.toString("hex")} (expected ${EXPECTED_HEADER.toString("hex")})`);
  const originalOs = gz[9];
  if (originalOs !== OS_UNIX && originalOs !== OS_WINDOWS) fail(`unexpected gzip OS byte ${originalOs} (only ${OS_UNIX} or ${OS_WINDOWS} are accepted)`);
  let raw;
  try { raw = zlib.gunzipSync(gz); } catch (e) { fail(`invalid or truncated gzip stream: ${e.message}`); }
  if (gz.readUInt32LE(gz.length - 4) !== (raw.length >>> 0)) fail("gzip trailer size does not match the decompressed length");
  if (input !== undefined && !raw.equals(Buffer.isBuffer(input) ? input : Buffer.from(input))) fail("decompressed data differs from the compression input");
  if (originalOs === OS_WINDOWS) return { buffer: gz, originalOs, resultOs: OS_WINDOWS, normalized: false };
  const out = Buffer.from(gz);
  out[9] = OS_WINDOWS;
  for (let i = 0; i < gz.length; i++) if (i !== 9 && out[i] !== gz[i]) fail(`byte ${i} changed during normalization`);
  return { buffer: out, originalOs, resultOs: OS_WINDOWS, normalized: true };
}

// Pure: check a provenance log of one historical build context.
export function verifyGzipProvenance(entries, { expected, runId } = {}) {
  const errs = [];
  if (!entries.some((e) => e.event === "installed")) errs.push("gzip OS adapter not installed (no 'installed' record)");
  const ev = entries.filter((e) => e.event === "historical-gzip");
  if (Number.isInteger(expected) && ev.length !== expected) errs.push(`historical gzip operations through the adapter: ${ev.length}, expected ${expected}`);
  for (const e of ev) {
    if (runId !== undefined && e.runId !== runId) errs.push(`gzip provenance from another run (${e.runId})`);
    if (e.buildModuleSha256 !== HISTORICAL_BUILD_SHA256) errs.push("gzip event from an unpinned build module");
    if (![OS_UNIX, OS_WINDOWS].includes(e.originalOs) || e.resultOs !== OS_WINDOWS) errs.push(`gzip OS ${e.originalOs} -> ${e.resultOs} is not an authorized normalization`);
    if (e.normalized !== (e.originalOs === OS_UNIX)) errs.push("gzip 'normalized' flag inconsistent with the original OS byte");
    if (e.normalized ? e.originalSha256 === e.normalizedSha256 : e.originalSha256 !== e.normalizedSha256) errs.push("gzip sha256 before/after inconsistent with the normalization flag");
  }
  const summary = { installed: entries.filter((e) => e.event === "installed").length, events: ev.length, normalized: ev.filter((e) => e.normalized).length, unchanged: ev.filter((e) => !e.normalized).length, originalOs: [...new Set(ev.map((e) => e.originalOs))].sort((a, b) => a - b) };
  return { errs, summary };
}

export const readGzipLog = (file) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);

function install() {
  const LOG = process.env.MC34_GZIP_LOG ? path.resolve(process.env.MC34_GZIP_LOG) : fail("MC34_GZIP_LOG is not set (provenance file of this historical build context)");
  const CONTEXT = process.env.MC34_GZIP_CONTEXT || fail("MC34_GZIP_CONTEXT is not set (label of the historical build context)");
  const runId = process.env.MC34_RUN_ID || "standalone";
  const env = { platform: process.platform, node: process.version, zlib: process.versions.zlib };
  const record = (o) => fs.appendFileSync(LOG, JSON.stringify({ context: CONTEXT, runId, pid: process.pid, ...o }) + "\n");
  if (typeof zlib.gzipSync !== "function") fail("zlib.gzipSync is not a function");
  if (zlib.gzipSync[MARK]) { record({ event: "already-installed", ...env }); return; } // no nested wrapper
  const original = zlib.gzipSync;
  const shaCache = new Map();
  const fileSha = (f) => { if (!shaCache.has(f)) { try { shaCache.set(f, sha(fs.readFileSync(f))); } catch { shaCache.set(f, null); } } return shaCache.get(f); };
  function caller() {
    const prep = Error.prepareStackTrace, lim = Error.stackTraceLimit;
    try {
      Error.stackTraceLimit = 2; Error.prepareStackTrace = (_, cs) => cs;
      const o = {}; Error.captureStackTrace(o, gzipSync);
      const f = o.stack && o.stack[0];
      if (!f) return null;
      let file = f.getFileName() || "";
      if (file.startsWith("file:")) file = fileURLToPath(file);
      return { file, fn: f.getFunctionName() };
    } finally { Error.prepareStackTrace = prep; Error.stackTraceLimit = lim; }
  }
  function gzipSync(buffer, options) {
    const c = caller();
    const callerSha = c && c.fn === AUTHORIZED_CALLER && c.file ? fileSha(c.file) : null;
    if (callerSha !== HISTORICAL_BUILD_SHA256) {
      record({ event: "passthrough", caller: c ? `${path.basename(c.file || "?")}#${c.fn || "?"}` : "?", reason: c && c.fn === AUTHORIZED_CALLER ? "writeBlob in an unpinned module" : "not the historical compression call" });
      return original.apply(this, arguments);
    }
    // authorized historical compression path: strict inputs, original compression, OS byte only
    if (arguments.length !== 2 || !options || typeof options !== "object" || Object.keys(options).length !== 1 || options.level !== 9) fail(`unexpected gzipSync options on the historical path: ${JSON.stringify(options)}`);
    if (!Buffer.isBuffer(buffer)) fail("historical gzipSync input is not a Buffer");
    const out = original.call(this, buffer, options);
    const r = normalizeHistoricalGzip(out, buffer);
    record({ event: "historical-gzip", ...env, buildModuleSha256: callerSha, buildModule: path.basename(c.file), originalOs: r.originalOs, resultOs: r.resultOs, normalized: r.normalized, compressedBytes: out.length, originalSha256: sha(out), normalizedSha256: sha(r.buffer) });
    return r.buffer;
  }
  Object.defineProperty(gzipSync, MARK, { value: { original, log: LOG, context: CONTEXT } });
  zlib.gzipSync = gzipSync;
  if (zlib.gzipSync !== gzipSync) fail("wrapper could not be installed on zlib.gzipSync");
  record({ event: "installed", ...env });
}

if (new URL(import.meta.url).searchParams.has("install")) install();
