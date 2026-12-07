// MCFITUR-36-P0B — transitional editing utility for the compressed frontend asset Fn (app.js).
//
// usage (any working directory):
//   node scripts/asset-fn.mjs inspect          sanitized metadata of the authoritative Fn fragment (never prints contents)
//   node scripts/asset-fn.mjs decode           decode Fn into the Git-ignored working copy tmp/asset-fn/app.js
//   node scripts/asset-fn.mjs digest           sha256 of the authoritative decoded Fn and of the working copy
//   node scripts/asset-fn.mjs encode --check   validate the working copy; report whether the fragment would change
//   node scripts/asset-fn.mjs encode --write   encode the working copy into the authoritative fragment (explicit)
// options (tests / synthetic fixtures): --fragment FILE, --work DIR
//
// Rules:
// - The fragment is parsed as text and never evaluated. Decoding is strict (exact framing, canonical base64, a single
//   gzip member without trailing data, UTF-8 that round-trips byte-exactly).
// - The decoded digest is sha256 of the decompressed bytes = the digest used by reviewedAssets.Fn
//   (alat-uji/mcfitur34/active-equivalents.mjs hashes Buffer.from(decoded utf8 text), identical for round-tripping UTF-8).
// - decode never overwrites an existing working copy; it records the source identity in tmp/asset-fn/source.json.
// - encode rejects a stale working copy (fragment changed since decode) and invalid JavaScript (compiled, never run).
// - An unchanged working copy keeps the existing fragment bytes exactly (no recompression).
// - A changed working copy is compressed deterministically: gzip level 9, windowBits 15, memLevel 8, default strategy,
//   fixed header (mtime 0, XFL 2, OS 0x0a as in the existing fragment), base64 in the fragment's existing chunk width,
//   indentation and footer. The output is re-decoded and compared before anything is written; writes go through a
//   temporary file + rename. Only the Fn fragment (or an explicit fixture outside the repository) may be written.
// Node.js built-in modules only. Supported toolchain: see docs/MCFITUR-36-P0B-FRONTEND-ASSET-TOOLING.md.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DEFAULT_FRAGMENT = path.join(ROOT, "src", "legacy", "11-asset-Fn-app-js.js");
export const DEFAULT_WORK = path.join(ROOT, "tmp", "asset-fn");
export const ASSET = "Fn";
export const STATE_FORMAT = "mcfitur-asset-fn-workcopy/1";
export const GZIP_OPTIONS = Object.freeze({ level: 9, windowBits: 15, memLevel: 8, strategy: zlib.constants.Z_DEFAULT_STRATEGY });
export const GZIP_HEADER = Object.freeze({ mtime: 0, xfl: 2, os: 0x0a });
const WORK_FILE = "app.js";
const STATE_FILE = "source.json";

export const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

export class AssetError extends Error {}
const fail = (msg) => { throw new AssetError(msg); };

// ---------- strict fragment parsing (text only, never evaluated) ----------
const HEADER_RE = new RegExp(`^(\\s*)${ASSET} = \\[$`);
const CHUNK_RE = /^(\s*)"([A-Za-z0-9+/=]+)"(,?)$/;
const FOOTER_RE = /^\]\.join\(""\)([,;]?)$/;
const B64_RE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

export function parseFragment(bytes) {
  if (!Buffer.isBuffer(bytes)) fail("fragment: bytes expected");
  const text = bytes.toString("utf8");
  if (!Buffer.from(text, "utf8").equals(bytes)) fail("fragment: not valid UTF-8");
  if (text.includes("\r")) fail("fragment: CR characters found (LF line endings required)");
  if (!text.endsWith("\n")) fail("fragment: missing final newline");
  const lines = text.slice(0, -1).split("\n");
  if (lines.length < 3) fail("fragment: too few lines");
  const h = HEADER_RE.exec(lines[0]);
  if (!h) fail(`fragment: first line is not the '${ASSET} = [' declaration`);
  const f = FOOTER_RE.exec(lines[lines.length - 1]);
  if (!f) fail("fragment: last line is not the '].join(\"\")' footer");
  const chunkLines = lines.slice(1, -1);
  const chunks = [];
  let indent = null;
  chunkLines.forEach((l, i) => {
    const m = CHUNK_RE.exec(l);
    if (!m) fail(`fragment: line ${i + 2} is not a quoted base64 chunk`);
    if (indent === null) indent = m[1];
    else if (m[1] !== indent) fail(`fragment: line ${i + 2} has inconsistent indentation`);
    const isLast = i === chunkLines.length - 1;
    if (!isLast && m[3] !== ",") fail(`fragment: line ${i + 2} is missing the separating comma`);
    if (isLast && m[3] === ",") fail(`fragment: line ${i + 2} has a trailing comma after the last chunk`);
    chunks.push(m[2]);
  });
  const width = chunks[0].length;
  chunks.forEach((c, i) => {
    if (i < chunks.length - 1 && c.length !== width) fail(`fragment: chunk ${i + 1} width ${c.length} ≠ ${width}`);
    if (i === chunks.length - 1 && c.length > width) fail("fragment: last chunk wider than the chunk width");
  });
  const b64 = chunks.join("");
  if (b64.length % 4 !== 0 || !B64_RE.test(b64)) fail("base64: invalid alphabet, padding or length");
  const compressed = Buffer.from(b64, "base64");
  if (compressed.toString("base64") !== b64) fail("base64: not canonical");
  const gzip = parseGzip(compressed);
  return { format: { declIndent: h[1], chunkIndent: indent, width, footer: lines[lines.length - 1], chunks: chunks.length, lastChunk: chunks[chunks.length - 1].length }, b64, compressed, gzip, decoded: gzip.decoded };
}

// Single gzip member, no optional header fields, no trailing data, CRC/ISIZE checked; decoded bytes must be UTF-8 that
// round-trips exactly (the reviewedAssets digest is computed over the UTF-8 text).
export function parseGzip(buf) {
  if (buf.length < 18 || buf[0] !== 0x1f || buf[1] !== 0x8b) fail("gzip: bad magic");
  if (buf[2] !== 8) fail("gzip: compression method is not deflate");
  const flags = buf[3];
  if (flags !== 0) fail(`gzip: unsupported header flags 0x${flags.toString(16)} (FTEXT/FHCRC/FEXTRA/FNAME/FCOMMENT not allowed)`);
  const header = { mtime: buf.readUInt32LE(4), xfl: buf[8], os: buf[9], flags };
  let inflated;
  try { inflated = zlib.inflateRawSync(buf.subarray(10), { info: true }); } catch (e) { fail("gzip: invalid deflate stream (" + e.code + ")"); }
  const decoded = inflated.buffer, consumed = inflated.engine.bytesWritten;
  if (10 + consumed + 8 !== buf.length) fail("gzip: trailing data or truncated trailer (exactly one member required)");
  const crc = buf.readUInt32LE(10 + consumed), isize = buf.readUInt32LE(14 + consumed);
  if (crc !== zlib.crc32(decoded)) fail("gzip: CRC32 mismatch");
  if (isize !== (decoded.length >>> 0)) fail("gzip: ISIZE mismatch");
  checkUtf8(decoded, "decoded asset");
  return { header, decoded, crc32: crc };
}

function checkUtf8(bytes, label) {
  if (!Buffer.from(bytes.toString("utf8"), "utf8").equals(bytes)) fail(`${label}: not byte-exact UTF-8`);
}

// ---------- deterministic encoding ----------
export function compress(decoded) {
  const gz = Buffer.from(zlib.gzipSync(decoded, GZIP_OPTIONS));
  gz.writeUInt32LE(GZIP_HEADER.mtime, 4);
  gz[8] = GZIP_HEADER.xfl;
  gz[9] = GZIP_HEADER.os;
  return gz;
}

export function renderFragment(compressed, format) {
  const b64 = compressed.toString("base64");
  const parts = [];
  for (let i = 0; i < b64.length; i += format.width) parts.push(b64.slice(i, i + format.width));
  const body = parts.map((p, i) => format.chunkIndent + JSON.stringify(p) + (i < parts.length - 1 ? "," : ""));
  return Buffer.from([format.declIndent + `${ASSET} = [`, ...body, format.footer].join("\n") + "\n", "utf8");
}

export function checkSyntax(bytes, filename = "app.js") {
  try { new vm.Script(bytes.toString("utf8"), { filename }); } catch (e) { fail(`JavaScript syntax error: ${e.message}`); }
}

// Encode edited bytes against the current fragment. Unchanged bytes keep the current fragment bytes exactly.
export function encodeAgainst(fragmentBytes, edited) {
  const src = parseFragment(fragmentBytes);
  checkUtf8(edited, "working copy");
  checkSyntax(edited);
  if (edited.equals(src.decoded)) return { changed: false, fragment: fragmentBytes, compressed: src.compressed, decodedSha256: sha256(edited) };
  const out = renderFragment(compress(edited), src.format);
  const again = renderFragment(compress(edited), src.format);
  if (!out.equals(again)) fail("determinism: repeated encoding produced different bytes");
  const back = parseFragment(out);
  if (!back.decoded.equals(edited)) fail("round trip: re-decoded bytes differ from the working copy");
  return { changed: true, fragment: out, compressed: back.compressed, decodedSha256: sha256(edited) };
}

// ---------- paths, working copy state ----------
const inside = (p, dir) => { const r = path.relative(dir, p); return r === "" || (!!r && !r.startsWith("..") && !path.isAbsolute(r)); };

export function resolvePaths({ fragment, work } = {}) {
  const frag = path.resolve(fragment || DEFAULT_FRAGMENT);
  const wdir = path.resolve(work || DEFAULT_WORK);
  // inside the repository only the authoritative Fn fragment may be read or written, and only the Git-ignored
  // tmp/asset-fn directory may hold the working copy; fixtures must live outside the repository.
  if (inside(frag, ROOT) && frag !== DEFAULT_FRAGMENT) fail(`unsafe fragment path: only ${path.relative(ROOT, DEFAULT_FRAGMENT)} is allowed inside the repository`);
  if (inside(wdir, ROOT) && !inside(wdir, DEFAULT_WORK)) fail(`unsafe working directory: inside the repository only ${path.relative(ROOT, DEFAULT_WORK)} is allowed (Git-ignored)`);
  if (inside(frag, wdir)) fail("unsafe paths: the fragment may not live inside the working directory");
  return { fragment: frag, work: wdir, workFile: path.join(wdir, WORK_FILE), stateFile: path.join(wdir, STATE_FILE) };
}

function readState(p) {
  if (!fs.existsSync(p.stateFile)) fail(`no source identity record (${STATE_FILE}); run decode first`);
  let s;
  try { s = JSON.parse(fs.readFileSync(p.stateFile, "utf8")); } catch { fail("source identity record is not valid JSON"); }
  if (!s || s.format !== STATE_FORMAT || !/^[0-9a-f]{64}$/.test(s.fragmentSha256 || "") || !/^[0-9a-f]{64}$/.test(s.decodedSha256 || "")) fail("source identity record is invalid");
  return s;
}

function writeAtomic(file, bytes) {
  const tmp = `${file}.tmp-${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
  try {
    fs.writeFileSync(tmp, bytes, { flag: "wx" });
    fs.renameSync(tmp, file);
  } catch (e) {
    try { fs.rmSync(tmp, { force: true }); } catch {}
    throw e;
  }
}

const stateRecord = (p, fragBytes, src) => JSON.stringify({
  format: STATE_FORMAT,
  asset: ASSET,
  fragment: inside(p.fragment, ROOT) ? path.relative(ROOT, p.fragment).split(path.sep).join("/") : "(external fixture)",
  fragmentSha256: sha256(fragBytes),
  compressedSha256: sha256(src.compressed),
  decodedSha256: sha256(src.decoded),
  decodedBytes: src.decoded.length,
}, null, 2) + "\n";

// ---------- commands ----------
export function inspect(opts) {
  const p = resolvePaths(opts);
  const bytes = fs.readFileSync(p.fragment);
  const s = parseFragment(bytes);
  return {
    asset: ASSET,
    fragmentBytes: bytes.length,
    fragmentSha256: sha256(bytes),
    base64: { chars: s.b64.length, chunks: s.format.chunks, chunkWidth: s.format.width, lastChunk: s.format.lastChunk, declIndent: s.format.declIndent.length, chunkIndent: s.format.chunkIndent.length, footer: s.format.footer },
    compressedBytes: s.compressed.length,
    compressedSha256: sha256(s.compressed),
    gzip: { ...s.gzip.header, crc32: s.gzip.crc32.toString(16).padStart(8, "0") },
    decodedBytes: s.decoded.length,
    decodedSha256: sha256(s.decoded),
  };
}

export function decode(opts) {
  const p = resolvePaths(opts);
  const bytes = fs.readFileSync(p.fragment);
  const s = parseFragment(bytes);
  if (fs.existsSync(p.workFile) || fs.existsSync(p.stateFile)) fail(`working copy already exists in ${p.work}: refusing to overwrite (review or move it first)`);
  fs.mkdirSync(p.work, { recursive: true });
  fs.writeFileSync(p.workFile, s.decoded, { flag: "wx" });
  fs.writeFileSync(p.stateFile, stateRecord(p, bytes, s), { flag: "wx" });
  return { workFile: p.workFile, decodedSha256: sha256(s.decoded), decodedBytes: s.decoded.length, fragmentSha256: sha256(bytes) };
}

export function digest(opts) {
  const p = resolvePaths(opts);
  const s = parseFragment(fs.readFileSync(p.fragment));
  const out = { authoritativeDecodedSha256: sha256(s.decoded), authoritativeDecodedBytes: s.decoded.length, workingCopySha256: null };
  if (fs.existsSync(p.workFile)) {
    const w = fs.readFileSync(p.workFile);
    out.workingCopySha256 = sha256(w);
    out.workingCopyBytes = w.length;
    out.workingCopyEdited = !w.equals(s.decoded);
  }
  return out;
}

export function encode(opts, { write = false } = {}) {
  const p = resolvePaths(opts);
  const state = readState(p);
  if (!fs.existsSync(p.workFile)) fail(`working copy ${WORK_FILE} missing; run decode first`);
  const fragBytes = fs.readFileSync(p.fragment);
  if (sha256(fragBytes) !== state.fragmentSha256) fail("stale working copy: the fragment changed since decode (identity mismatch); decode again and re-apply the edit");
  const edited = fs.readFileSync(p.workFile);
  const r = encodeAgainst(fragBytes, edited);
  const res = { changed: r.changed, written: false, workingCopySha256: r.decodedSha256, fragmentSha256Before: sha256(fragBytes), fragmentSha256After: sha256(r.fragment), compressedSha256: sha256(r.compressed), compressedBytes: r.compressed.length };
  if (write && r.changed) {
    // re-check identity immediately before replacing (unrelated concurrent change → refuse)
    if (sha256(fs.readFileSync(p.fragment)) !== state.fragmentSha256) fail("stale working copy: the fragment changed during encoding");
    writeAtomic(p.fragment, r.fragment);
    const after = fs.readFileSync(p.fragment);
    const back = parseFragment(after);
    if (!after.equals(r.fragment) || !back.decoded.equals(edited)) fail("post-write verification failed: written fragment does not decode to the working copy");
    writeAtomic(p.stateFile, stateRecord(p, after, back));
    res.written = true;
  }
  return res;
}

// ---------- CLI ----------
function parseArgs(argv) {
  const opts = {}, flags = new Set(), rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--fragment" || a === "--work") { if (i + 1 >= argv.length) fail(`${a} requires a value`); opts[a.slice(2)] = argv[++i]; }
    else if (a === "--check" || a === "--write") flags.add(a.slice(2));
    else if (a.startsWith("-")) fail(`unknown option ${a}`);
    else rest.push(a);
  }
  if (rest.length !== 1) fail("usage: node scripts/asset-fn.mjs inspect|decode|digest|encode --check|encode --write [--fragment FILE] [--work DIR]");
  return { cmd: rest[0], opts, flags };
}

function main(argv) {
  const { cmd, opts, flags } = parseArgs(argv);
  const show = (o) => console.log(JSON.stringify(o, null, 1));
  if (cmd !== "encode" && flags.size) fail(`--check/--write apply to encode only`);
  if (cmd === "inspect") return show(inspect(opts));
  if (cmd === "decode") { const r = decode(opts); return show({ ...r, workFile: path.relative(process.cwd(), r.workFile) || r.workFile, note: "working copy written; contents not printed" }); }
  if (cmd === "digest") return show(digest(opts));
  if (cmd === "encode") {
    if (flags.size !== 1) fail("encode requires exactly one of --check or --write");
    const write = flags.has("write");
    const r = encode(opts, { write });
    return show({ mode: write ? "write" : "check", ...r, result: r.changed ? (r.written ? "fragment updated" : "fragment WOULD change") : "unchanged: existing fragment bytes preserved" });
  }
  fail(`unknown command '${cmd}'`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (e) { console.error("asset-fn: " + (e instanceof AssetError ? e.message : e.stack || e.message)); process.exitCode = 1; }
}
