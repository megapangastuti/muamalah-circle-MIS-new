// MCFITUR-32 F0 — extract ordered legacy source fragments from the FIXED canonical MCFITUR-31 baseline in Git.
//
// usage (any working directory):
//   node scripts/extract-artifact.mjs            extract into src/legacy/ (refuses if src/legacy/ already exists)
//   node scripts/extract-artifact.mjs --check    compare the existing src/legacy/ with a fresh extraction; writes nothing
//   node scripts/extract-artifact.mjs --out DIR  extract into DIR instead (DIR must not exist), e.g. for a review copy
//
// Rules:
// - The input is always the canonical blob of a fixed commit (BASELINE), never HEAD and never the working-tree file.
// - Byte-safe: the blob is split at line starts only; no decoding, re-encoding, trimming or newline normalisation.
// - Every anchor must match exactly one complete line; anchors must be ordered; fragments must cover the whole artifact.
// - All validation happens before anything is written. Output is written to a temporary sibling folder, verified,
//   then renamed into place, so a failed run never leaves a partial src/legacy/.
// - Existing fragments are never overwritten or regenerated. The build (scripts/build.mjs) never runs this script.
// Node.js built-in modules only.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const LEGACY_DIR = path.join(ROOT, "src", "legacy");
export const MANIFEST_NAME = "manifest.json";
export const MANIFEST_FORMAT = "mcfitur-legacy-fragments/1";

// The release baseline. Fixed values: never derived from HEAD or from the working tree.
export const BASELINE = Object.freeze({
  commit: "3e86fa36e81b5a8989497fe70a67c33894088113",
  path: "worker-v2-MCFITUR-31.js",
  blob: "32db6869d5b5c465a03dc7da0f9a69a8922a6f64",
  sha256: "6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0",
  size: 1362976,
});

// Ordered fragment boundaries. Each anchor is the exact, complete first line of its fragment (column 0 of a top-level
// statement, a top-level section comment, or — for the five embedded assets — the line that opens the array element
// inside the shared `var Jn = [...], zn = [...], Fn = [...], gi = [...], Hn = [...];` statement).
// Line numbers are informational (baseline line numbers); the anchors are what is validated.
export const BOUNDARIES = Object.freeze([
  { file: "01-header.js", line: 1, anchor: "/* MCFITUR-31 — Release Candidate / Ready for Manual Testing (not production-ready). Base: worker-v2-MCFITUR-30.js + F2a strict KV writes + F2b partial-failure handling + F15 + F2c frontend error handling + F1 presence disabled (MC31_PRESENCE) + F4 session lifecycle + F19 strict-key KV cache bypass + 8b strict critical KV reads on write paths. */" },
  { file: "02-config-constants.js", line: 4, anchor: 'var nn = "2025-09-03",' },
  { file: "03-notion-database-ids.js", line: 260, anchor: 'var Ee = "42a66c05-68f8-814f-a840-000b0b87f646",' },
  { file: "04-notion-api-client.js", line: 616, anchor: 'var mr = "https://api.notion.com/v1",' },
  { file: "05-mc30-email-switch.js", line: 1097, anchor: "/* ===== MCFITUR-30: saklar email notifikasi dipatuhi semua jalur ===== */" },
  { file: "06-legacy-de.js", line: 1151, anchor: "var de = [" },
  { file: "07-legacy-W.js", line: 1639, anchor: "var W = (a, e, i = 2e3) =>" },
  { file: "08-legacy-fn-object.js", line: 2140, anchor: "var fn = {" },
  { file: "09-asset-Jn-index-html.js", line: 3005, anchor: "var Jn = [" },
  { file: "10-asset-zn-css.js", line: 3008, anchor: "  zn = [" },
  { file: "11-asset-Fn-app-js.js", line: 3027, anchor: "  Fn = [" },
  { file: "12-asset-gi-png.js", line: 3275, anchor: "  gi = [" },
  { file: "13-asset-Hn-knowledge.js", line: 3289, anchor: "  Hn = [" },
  { file: "14-legacy-t.js", line: 3309, anchor: 'var $t = ["langsung", "harian", "mati"];' },
  { file: "15-mcpj-project-helpers.js", line: 3997, anchor: "function mcPjU(u) {" },
  { file: "16-mc18-project-workpackage.js", line: 4323, anchor: "/* MCFITUR-18 — Paket kerja proyek: Persiapan, Peserta & Presensi, Hari H, Penutupan, Sertifikat */" },
  { file: "17-mc19-confirm-forum-survey.js", line: 4909, anchor: "/* MCFITUR-19 — konfirmasi Email/WA, forum (lampiran & dibaca), Zoom 40 menit, survei pekanan, badge, siapa online */" },
  { file: "18-legacy-os.js", line: 5442, anchor: "async function os(a, e, i, t, n, s, u, o, r) {" },
  { file: "19-legacy-ye-mc31-kv.js", line: 6262, anchor: "var ye = (a) =>" },
  { file: "20-notifications-Q.js", line: 6386, anchor: "async function Q(a, e, i) {" },
  { file: "21-mc20-agenda-delete-sync.js", line: 6493, anchor: "/* ===== MCFITUR-20: hapus agenda/rapat (PIC, Pembina, Staff berizin) + sinkron hapus Web <-> Zoom <-> Google Calendar + pengingat Email/WA ===== */" },
  { file: "22-legacy-ms.js", line: 6796, anchor: "async function ms(a, e, i, t, n, s, u, o, r) {" },
  { file: "23-legacy-ls.js", line: 8255, anchor: "function ls(a) {" },
  { file: "24-mc23-mc27-sections.js", line: 9043, anchor: "/* ===== MCFITUR-23: divisi MC, opsi pendaftaran, pengisi acara ===== */" },
  { file: "25-mc28-project-docs.js", line: 9268, anchor: "// ===== MCFITUR-28: Dokumen & link proyek — folder, lampiran file tugas, bagikan folder lewat link =====" },
  { file: "26-legacy-Ss.js", line: 9497, anchor: "async function Ss(a, e, i, t) {" },
  { file: "27-legacy-mc-lbdef.js", line: 10818, anchor: 'var MC_LBDEF = ["PIC", "Staff", "Volunteer"];' },
  { file: "28-legacy-zs.js", line: 11885, anchor: "async function zs(a, e, i, t, n, s, u) {" },
  { file: "29-default-handler-Hc.js", line: 13258, anchor: "var Hc = {" },
  { file: "30-legacy-mckoor.js", line: 13799, anchor: "var mcKoor = {" },
  { file: "31-legacy-Zo.js", line: 14066, anchor: "async function Zo(a, e, i, t, n, s, u, o) {" },
  { file: "32-reminders-dr.js", line: 15672, anchor: "async function dr(a, { dryRun: e = !1, force: i = !1 } = {}) {" },
  { file: "33-mc6-control-center.js", line: 15904, anchor: "// ===== MCFITUR-6: Pusat Kendali (tahap 1) =====" },
  { file: "34-mc6b-admin-page.js", line: 16263, anchor: "// ===== MCFITUR-6b: Pusat Kendali mandiri di /admin (login PIN) =====" },
  { file: "35-mc8-welcome-popup.js", line: 16740, anchor: "/* ---- MCFITUR-8: pop-up Sambutan, Visi & Misi ---- */" },
  { file: "36-export.js", line: 16790, anchor: "export { Hc as default, dr as runReminders };" },
]);

export const SAFE_FRAGMENT_NAME = /^[0-9]{2}-[A-Za-z0-9][A-Za-z0-9.-]*\.js$/;
export const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

export class ExtractError extends Error {
  constructor(errors) {
    super(errors.join("\n"));
    this.errors = errors;
  }
}

// Read the canonical artifact bytes from the fixed baseline commit. Fails if the blob id does not match BASELINE.
export function readBaselineFromGit(root = ROOT, baseline = BASELINE) {
  const git = (args) => execFileSync("git", ["-C", root, ...args], { maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
  let blob;
  try {
    blob = git(["rev-parse", "--verify", "--quiet", `${baseline.commit}:${baseline.path}`]).toString().trim();
  } catch {
    throw new ExtractError([`baseline ${baseline.commit}:${baseline.path} not found in the Git object database`]);
  }
  if (blob !== baseline.blob) throw new ExtractError([`baseline blob id mismatch: expected ${baseline.blob}, got ${blob}`]);
  return git(["cat-file", "blob", blob]);
}

// Identity of the canonical input (size + sha256). Returns a list of errors (empty = OK).
export function identityErrors(buf, baseline = BASELINE) {
  const errors = [];
  if (buf.length !== baseline.size) errors.push(`size ${buf.length} != expected ${baseline.size}`);
  const h = sha256(buf);
  if (h !== baseline.sha256) errors.push(`sha256 ${h} != expected ${baseline.sha256}`);
  return errors;
}

// Byte offsets at which each line starts.
export function lineStarts(buf) {
  const starts = [0];
  for (let i = 0; i < buf.length; i++) if (buf[i] === 0x0a && i + 1 < buf.length) starts.push(i + 1);
  return starts;
}

// Validate the boundary list itself (names, uniqueness, anchors).
export function boundaryListErrors(boundaries) {
  const errors = [];
  if (!Array.isArray(boundaries) || !boundaries.length) return ["boundary list is empty"];
  const seen = new Set();
  boundaries.forEach((b, i) => {
    if (!b || typeof b.file !== "string" || !SAFE_FRAGMENT_NAME.test(b.file)) errors.push(`boundary ${i + 1}: unsafe or invalid fragment name ${JSON.stringify(b && b.file)}`);
    else if (seen.has(b.file.toLowerCase())) errors.push(`boundary ${i + 1}: duplicate fragment name ${b.file}`);
    else seen.add(b.file.toLowerCase());
    if (!b || typeof b.anchor !== "string" || !b.anchor.length || /[\r\n]/.test(b.anchor)) errors.push(`boundary ${i + 1}: anchor must be a non-empty single line`);
  });
  return errors;
}

// Split `buf` at the anchors. Pure function: throws ExtractError listing every problem, writes nothing.
export function planFragments(buf, boundaries = BOUNDARIES) {
  const errors = boundaryListErrors(boundaries);
  if (errors.length) throw new ExtractError(errors);
  const starts = lineStarts(buf);
  // end of line k, excluding its "\n" (the last line may or may not end with "\n")
  const lineEnd = (k) => (k + 1 < starts.length ? starts[k + 1] - 1 : buf.length && buf[buf.length - 1] === 0x0a ? buf.length - 1 : buf.length);
  const found = boundaries.map((b) => {
    const a = Buffer.from(b.anchor, "utf8");
    const hits = [];
    for (let k = 0; k < starts.length; k++) {
      const s = starts[k], e = lineEnd(k);
      if (e - s === a.length && buf.compare(a, 0, a.length, s, e) === 0) hits.push(k);
    }
    if (hits.length !== 1) errors.push(`${b.file}: anchor must match exactly one complete line, found ${hits.length}: ${JSON.stringify(b.anchor.slice(0, 80))}`);
    return hits.length === 1 ? { ...b, lineIndex: hits[0], offset: starts[hits[0]] } : null;
  });
  if (errors.length) throw new ExtractError(errors);
  if (found[0].offset !== 0) errors.push(`${found[0].file}: first fragment must start at byte 0 (starts at line ${found[0].lineIndex + 1})`);
  for (let i = 1; i < found.length; i++)
    if (found[i].offset <= found[i - 1].offset) errors.push(`${found[i].file}: anchor at line ${found[i].lineIndex + 1} is not after ${found[i - 1].file} (line ${found[i - 1].lineIndex + 1})`);
  if (errors.length) throw new ExtractError(errors);
  const fragments = found.map((f, i) => {
    const end = i + 1 < found.length ? found[i + 1].offset : buf.length;
    const bytes = buf.subarray(f.offset, end);
    const endLine = i + 1 < found.length ? found[i + 1].lineIndex : starts.length;
    return { file: f.file, anchor: f.anchor, startLine: f.lineIndex + 1, endLine, offset: f.offset, bytes: bytes.length, sha256: sha256(bytes), buf: bytes };
  });
  fragments.forEach((f) => { if (!f.bytes) errors.push(`${f.file}: empty fragment`); });
  if (!Buffer.concat(fragments.map((f) => f.buf)).equals(buf)) errors.push("fragments do not reproduce the artifact exactly (coverage/overlap error)");
  if (errors.length) throw new ExtractError(errors);
  return fragments;
}

// Deterministic manifest: no timestamps, no absolute paths, no environment values.
export function makeManifest(fragments, buf, baseline = BASELINE) {
  const lines = buf.reduce((n, c) => n + (c === 0x0a ? 1 : 0), 0);
  return {
    format: MANIFEST_FORMAT,
    description: "Ordered legacy source fragments of the MCFITUR-31 Worker. Fragments are build inputs that are concatenated byte-for-byte; they are NOT independent ES modules. The historical release artifact remains the authoritative release baseline.",
    build: {
      purpose: "Normal build input (scripts/build.mjs reads only this section).",
      fragmentDir: "src/legacy",
      output: "dist/worker.js",
      fragments: fragments.map((f) => f.file),
    },
    baseline: {
      purpose: "Identity-verification metadata only (scripts/verify-artifact.mjs). Not a build requirement: fragments may be edited legitimately, after which identity verification reports the difference.",
      commit: baseline.commit,
      path: baseline.path,
      blob: baseline.blob,
      sha256: baseline.sha256,
      size: baseline.size,
      lines,
      lineEnding: "LF",
      finalNewline: buf[buf.length - 1] === 0x0a,
      fragments: fragments.map((f) => ({ file: f.file, startLine: f.startLine, endLine: f.endLine, anchor: f.anchor, bytes: f.bytes, sha256: f.sha256 })),
    },
  };
}

export const manifestBytes = (m) => Buffer.from(JSON.stringify(m, null, 2) + "\n", "utf8");

// Write fragments + manifest into a NEW directory (must not exist), atomically via a temporary sibling.
export function writeFragments(outDir, fragments, manifest) {
  if (fs.existsSync(outDir)) throw new ExtractError([`${outDir} already exists; refusing to overwrite existing fragments (use --check to compare)`]);
  const tmp = `${outDir}.tmp-extract-${process.pid}`;
  if (fs.existsSync(tmp)) throw new ExtractError([`temporary folder ${tmp} already exists; remove it first`]);
  fs.mkdirSync(path.dirname(outDir), { recursive: true });
  fs.mkdirSync(tmp);
  try {
    for (const f of fragments) fs.writeFileSync(path.join(tmp, f.file), f.buf, { flag: "wx" });
    fs.writeFileSync(path.join(tmp, MANIFEST_NAME), manifestBytes(manifest), { flag: "wx" });
    for (const f of fragments) if (sha256(fs.readFileSync(path.join(tmp, f.file))) !== f.sha256) throw new ExtractError([`post-write mismatch: ${f.file}`]);
    fs.renameSync(tmp, outDir);
  } catch (e) {
    fs.rmSync(tmp, { recursive: true, force: true });
    throw e;
  }
}

// Compare an existing fragment directory with a fresh plan. Returns { ok, rows }.
export function compareFragments(dir, fragments, manifest) {
  const rows = fragments.map((f) => {
    const p = path.join(dir, f.file);
    if (!fs.existsSync(p)) return { file: f.file, status: "missing" };
    const cur = fs.readFileSync(p);
    return { file: f.file, status: cur.equals(f.buf) ? "identical" : "differs", bytes: cur.length, baselineBytes: f.bytes };
  });
  const mp = path.join(dir, MANIFEST_NAME);
  rows.push({ file: MANIFEST_NAME, status: !fs.existsSync(mp) ? "missing" : fs.readFileSync(mp).equals(manifestBytes(manifest)) ? "identical" : "differs" });
  const expected = new Set([...fragments.map((f) => f.file), MANIFEST_NAME]);
  if (fs.existsSync(dir)) for (const n of fs.readdirSync(dir).sort()) if (!expected.has(n)) rows.push({ file: n, status: "extra" });
  return { ok: rows.every((r) => r.status === "identical"), rows };
}

function main(argv) {
  const check = argv.includes("--check");
  const oi = argv.indexOf("--out");
  const outDir = oi >= 0 ? path.resolve(argv[oi + 1] || "") : LEGACY_DIR;
  if (oi >= 0 && !argv[oi + 1]) throw new ExtractError(["--out requires a directory"]);
  const buf = readBaselineFromGit();
  const idErr = identityErrors(buf);
  if (idErr.length) throw new ExtractError(["canonical baseline does not match the documented identity:", ...idErr]);
  const fragments = planFragments(buf);
  const manifest = makeManifest(fragments, buf);
  const rel = path.relative(ROOT, outDir).split(path.sep).join("/") || ".";
  if (check) {
    const { ok, rows } = compareFragments(outDir, fragments, manifest);
    for (const r of rows) console.log(`${r.status.padEnd(9)} ${r.file}`);
    console.log(ok ? `check: ${rel} is identical to the extraction of ${BASELINE.commit.slice(0, 7)}:${BASELINE.path}` : `check: ${rel} differs from the baseline extraction (nothing was written)`);
    return ok ? 0 : 1;
  }
  writeFragments(outDir, fragments, manifest);
  console.log(JSON.stringify({ baseline: `${BASELINE.commit}:${BASELINE.path}`, blob: BASELINE.blob, sha256: BASELINE.sha256, size: BASELINE.size, out: rel, fragments: fragments.length }, null, 1));
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    console.error("extract-artifact: FAILED — nothing was written\n" + (e.errors ? e.errors.map((x) => "  - " + x).join("\n") : e.stack || e.message));
    process.exitCode = 1;
  }
}
