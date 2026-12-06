// MCFITUR-32 F0 — identity verification of a generated Worker artifact against the FIXED MCFITUR-31 release baseline.
//
// usage (any working directory; build first with `node scripts/build.mjs`):
//   node scripts/verify-artifact.mjs                    verify dist/worker.js
//   node scripts/verify-artifact.mjs --bridge           + hash bridge: run the existing alat-uji/mcfitur31/build.js in an
//                                                       isolated temp workspace and compare its output with dist and the baseline
//   node scripts/verify-artifact.mjs --artifact FILE    verify another file
//   node scripts/verify-artifact.mjs --builds N         number of independent determinism builds (default 3, minimum 3)
//   node scripts/verify-artifact.mjs --git-dir DIR      read the baseline blob from another .git directory (test fixtures)
//
// This is the identity check, kept separate from the normal build. It is expected to FAIL as soon as a fragment is
// legitimately edited; that is the point: it proves whether a build is still byte-identical to the release baseline.
// The hash bridge is an identity-build verification mechanism only. It is NOT a permanent replacement for regression
// testing on the generated artifact (the existing suites still rebuild from MCFITUR-30 via build.js).
// Writes only to the OS temp folder (removed afterwards). No network. Node.js built-in modules only.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import zlib from "node:zlib";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { BASELINE, ROOT, sha256 } from "./extract-artifact.mjs";

const LEGACY_DIR = path.join(ROOT, "src", "legacy");
const MANIFEST = path.join(LEGACY_DIR, "manifest.json");
const EXPORT_LINE = "export { Hc as default, dr as runReminders };";
const GZIP_ASSETS = ["Jn", "zn", "Fn", "Hn"];
const ASSET_OPEN = { Jn: "var Jn = [", zn: "  zn = [", Fn: "  Fn = [", gi: "  gi = [", Hn: "  Hn = [" };

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const ARTIFACT = path.resolve(opt("--artifact") || path.join(ROOT, "dist", "worker.js"));
const BUILDS = Math.max(3, Number(opt("--builds")) || 3);
const GIT_DIR = opt("--git-dir");
const BRIDGE = args.includes("--bridge");

let pass = 0, fail = 0;
const results = [];
const check = (ok, label, info = "") => {
  ok ? pass++ : fail++;
  results.push({ ok: !!ok, label, info });
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${info !== "" ? "  — " + info : ""}`);
  return !!ok;
};
const section = (t) => console.log(`\n== ${t}`);
const git = (a) => execFileSync("git", [...(GIT_DIR ? ["--git-dir=" + GIT_DIR] : ["-C", ROOT]), ...a], { maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
const firstDiff = (a, b) => { const n = Math.min(a.length, b.length); for (let i = 0; i < n; i++) if (a[i] !== b[i]) return i; return a.length === b.length ? -1 : n; };
const lineOf = (buf, off) => { let l = 1; for (let i = 0; i < off && i < buf.length; i++) if (buf[i] === 0x0a) l++; return l; };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur32-verify-"));

// ---------- embedded assets ----------
function assetBase64(lines, name) {
  const start = lines.indexOf(ASSET_OPEN[name]);
  if (start < 0 || lines.indexOf(ASSET_OPEN[name], start + 1) >= 0) throw new Error(`asset ${name}: opening line not found exactly once`);
  const parts = [];
  for (let k = start + 1; k < lines.length; k++) {
    if (/^\s*\]\.join\(""\)[,;]$/.test(lines[k])) return { b64: parts.join(""), chunks: parts.length, line: start + 1 };
    if (!/^\s*"[A-Za-z0-9+/=]*",?$/.test(lines[k])) throw new Error(`asset ${name}: unexpected line ${k + 1}`);
    parts.push(JSON.parse(lines[k].trim().replace(/,$/, "")));
  }
  throw new Error(`asset ${name}: closing ].join("") not found`);
}
function pngInfo(buf) {
  const SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!buf.subarray(0, 8).equals(SIG)) throw new Error("PNG signature missing");
  let off = 8, chunks = [], crcOk = true, width = 0, height = 0;
  while (off < buf.length) {
    if (off + 12 > buf.length) throw new Error("truncated PNG chunk");
    const len = buf.readUInt32BE(off), type = buf.toString("latin1", off + 4, off + 8);
    if (off + 12 + len > buf.length) throw new Error(`PNG chunk ${type} overruns the file`);
    const crc = buf.readUInt32BE(off + 8 + len);
    if (typeof zlib.crc32 === "function" && zlib.crc32(buf.subarray(off + 4, off + 8 + len)) >>> 0 !== crc) crcOk = false;
    if (type === "IHDR") { width = buf.readUInt32BE(off + 8); height = buf.readUInt32BE(off + 12); }
    chunks.push(type);
    off += 12 + len;
    if (type === "IEND") break;
  }
  return { chunks, crcOk, crcChecked: typeof zlib.crc32 === "function", width, height, trailing: buf.length - off };
}

try {
  // =====================================================================
  section("Baseline (fixed commit, canonical Git blob)");
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const mb = manifest.baseline || {};
  check(mb.commit === BASELINE.commit && mb.path === BASELINE.path && mb.blob === BASELINE.blob && mb.sha256 === BASELINE.sha256 && mb.size === BASELINE.size,
    "manifest baseline metadata equals the fixed baseline constants", `${BASELINE.commit.slice(0, 7)}:${BASELINE.path}`);
  const blobId = git(["rev-parse", "--verify", "--quiet", `${BASELINE.commit}:${BASELINE.path}`]).toString().trim();
  check(blobId === BASELINE.blob, "baseline blob id resolved from the fixed commit (not HEAD)", blobId);
  const canonical = git(["cat-file", "blob", BASELINE.blob]);
  check(canonical.length === BASELINE.size && sha256(canonical) === BASELINE.sha256, "canonical blob sha256 and size equal the documented release identity", `${sha256(canonical)} / ${canonical.length} bytes`);

  // =====================================================================
  section(`Artifact identity (${path.relative(ROOT, ARTIFACT).split(path.sep).join("/") || ARTIFACT})`);
  if (!fs.existsSync(ARTIFACT)) throw new Error(`artifact ${ARTIFACT} not found — run: node scripts/build.mjs`);
  const art = fs.readFileSync(ARTIFACT);
  const artSha = sha256(art);
  const d = firstDiff(art, canonical);
  check(d === -1, "byte-for-byte equal to the canonical baseline blob", d === -1 ? "identical" : `first difference at byte ${d} (line ${lineOf(art, d)})`);
  check(artSha === BASELINE.sha256, "full sha256 equals the baseline", artSha);
  check(art.length === BASELINE.size, `size is exactly ${BASELINE.size} bytes`, String(art.length));

  // =====================================================================
  section("Encoding and line endings");
  check(!art.includes(0x0d), "LF only (no CR bytes)", `${art.reduce((n, c) => n + (c === 0x0a ? 1 : 0), 0)} LF`);
  check(!(art[0] === 0xef && art[1] === 0xbb && art[2] === 0xbf), "no UTF-8 BOM (same as baseline)");
  let utf8 = true;
  try { new TextDecoder("utf-8", { fatal: true }).decode(art); } catch { utf8 = false; }
  check(utf8, "valid UTF-8 (original encoding)");
  check((art[art.length - 1] === 0x0a) === (canonical[canonical.length - 1] === 0x0a), "final-newline state equals the baseline", art[art.length - 1] === 0x0a ? "ends with \\n" : "no final newline");

  // =====================================================================
  section("Syntax and exports (isolated temporary .mjs copy)");
  const mjs = path.join(TMP, "worker.mjs");
  fs.writeFileSync(mjs, art);
  check(sha256(fs.readFileSync(mjs)) === artSha, "temporary .mjs copy is byte-identical to the artifact");
  const chk = spawnSync(process.execPath, ["--check", mjs], { encoding: "utf8" });
  check(chk.status === 0, "ES module syntax valid (node --check on the .mjs copy)", chk.status === 0 ? "" : chk.stderr.split("\n").slice(0, 3).join(" | "));
  const text = art.toString("utf8");
  const lines = text.split("\n");
  const last = lines[lines.length - 1] === "" ? lines[lines.length - 2] : lines[lines.length - 1];
  check(last === EXPORT_LINE, "export statement preserved as the final statement", last);
  const probe = path.join(TMP, "probe.mjs");
  fs.writeFileSync(probe, `const net = []; globalThis.fetch = async (u) => { net.push(String((u && u.url) || u)); throw new TypeError("network disabled"); };
const m = await import(process.argv[2]);
console.log(JSON.stringify({ keys: Object.keys(m).sort(), fetch: typeof m.default?.fetch, scheduled: typeof m.default?.scheduled, runReminders: typeof m.runReminders, net }));\n`);
  const pr = spawnSync(process.execPath, [probe, pathToFileURL(mjs).href], { encoding: "utf8" });
  let ex = null;
  try { ex = JSON.parse(pr.stdout.trim().split("\n").pop()); } catch {}
  check(!!ex && JSON.stringify(ex.keys) === JSON.stringify(["default", "runReminders"]), "module loads; exports are exactly default + runReminders", ex ? ex.keys.join(", ") : (pr.stderr || "").slice(0, 200));
  check(!!ex && ex.fetch === "function" && ex.scheduled === "function", "default export has fetch() and scheduled() handlers");
  check(!!ex && ex.runReminders === "function", "runReminders export is a function");
  check(!!ex && ex.net.length === 0, "loading the module makes no network request", ex ? String(ex.net.length) : "");

  // =====================================================================
  section("Embedded assets");
  for (const name of GZIP_ASSETS) {
    try {
      const { b64, chunks } = assetBase64(lines, name);
      const gz = Buffer.from(b64, "base64");
      const okB64 = gz.toString("base64") === b64;
      const raw = zlib.gunzipSync(gz);
      new TextDecoder("utf-8", { fatal: true }).decode(raw);
      const s = raw.toString("utf8");
      let kind = "";
      if (name === "Jn") kind = /<html[\s>]/i.test(s) ? "HTML document" : "";
      if (name === "zn") kind = /\{[^}]*:[^}]*\}/.test(s) ? "CSS rules" : "";
      if (name === "Fn") { new vm.Script(s, { filename: "app.js" }); kind = "classic script, compiles"; }
      if (name === "Hn") kind = s.length ? "UTF-8 text" : "";
      check(okB64 && gz[0] === 0x1f && gz[1] === 0x8b && !!kind, `asset ${name}: valid base64, gzip decompresses, ${kind || "content check failed"}`, `${chunks} chunks, ${gz.length} B gzip -> ${raw.length} B, sha256 ${sha256(raw).slice(0, 16)}`);
    } catch (e) {
      check(false, `asset ${name}: valid base64 + gzip`, e.message);
    }
  }
  try {
    const { b64, chunks } = assetBase64(lines, "gi");
    const png = Buffer.from(b64, "base64");
    const info = pngInfo(png);
    check(png.toString("base64") === b64 && !(png[0] === 0x1f && png[1] === 0x8b) && info.chunks[0] === "IHDR" && info.chunks[info.chunks.length - 1] === "IEND" && info.crcOk && info.trailing === 0,
      "asset gi: raw PNG (not gzip), signature, IHDR..IEND, chunk CRCs valid, no trailing bytes",
      `${chunks} chunks, ${png.length} B, ${info.width}x${info.height}, ${info.chunks.length} PNG chunks${info.crcChecked ? "" : " (CRC not checked: zlib.crc32 unavailable)"}`);
  } catch (e) {
    check(false, "asset gi: raw PNG", e.message);
  }

  // =====================================================================
  section("Fragment integrity (baseline metadata)");
  const order = (manifest.build && manifest.build.fragments) || [];
  check(JSON.stringify(order) === JSON.stringify((mb.fragments || []).map((f) => f.file)), "build order equals the baseline fragment order", `${order.length} fragments`);
  const changed = [];
  for (const f of mb.fragments || []) {
    const p = path.join(LEGACY_DIR, f.file);
    const cur = fs.existsSync(p) ? fs.readFileSync(p) : null;
    if (!cur || cur.length !== f.bytes || sha256(cur) !== f.sha256) changed.push(`${f.file}${cur ? "" : " (missing)"}`);
  }
  check(!changed.length, "every fragment equals its baseline size and sha256", changed.length ? "differs: " + changed.join(", ") : `${(mb.fragments || []).length}/${(mb.fragments || []).length}`);
  check((mb.fragments || []).reduce((n, f) => n + f.bytes, 0) === BASELINE.size, "baseline fragment sizes sum to the artifact size");

  // =====================================================================
  section(`Determinism (${BUILDS} independent builds, separate processes)`);
  const hashes = [];
  for (let i = 1; i <= BUILDS; i++) {
    const out = path.join(TMP, `build-${i}`, "worker.js");
    const r = spawnSync(process.execPath, [path.join(ROOT, "scripts", "build.mjs"), "--out", out], { encoding: "utf8" });
    hashes.push(r.status === 0 && fs.existsSync(out) ? sha256(fs.readFileSync(out)) : `build ${i} failed: ${(r.stderr || "").trim().slice(0, 120)}`);
  }
  check(hashes.every((h) => h === hashes[0]), `${BUILDS} builds produce identical bytes`, hashes.map((h) => h.slice(0, 16)).join(" "));
  check(hashes[0] === artSha, "rebuilt output equals the verified artifact (artifact is not stale)", hashes[0].slice(0, 16));

  // =====================================================================
  if (BRIDGE) {
    section("Hash bridge (existing alat-uji/mcfitur31/build.js, isolated temp workspace)");
    const W = path.join(TMP, "bridge");
    const files = ["worker-v2-MCFITUR-30.js", "alat-uji/mcfitur31/build.js", "alat-uji/mcfitur31/t3-client.patch.txt", "alat-uji/mcfitur31/t4-client.patch.txt", "alat-uji/mcfitur31/t5-client.patch.txt"];
    const before = Object.fromEntries(files.map((f) => [f, sha256(fs.readFileSync(path.join(ROOT, f)))]));
    for (const f of files) { fs.mkdirSync(path.dirname(path.join(W, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(W, f)); }
    check(sha256(fs.readFileSync(path.join(W, "worker-v2-MCFITUR-30.js"))) === "40b42e2b1149f002bc14849233206198476524546d08f894232b1ae9930b4dc7", "isolated workspace holds MCFITUR-30 (sha256 40b42e2b…) and the build.js inputs", `${files.length} files copied`);
    const outFile = path.join(W, "out", "worker-v2-MCFITUR-31.js");
    const r = spawnSync(process.execPath, [path.join(W, "alat-uji", "mcfitur31", "build.js"), outFile], { encoding: "utf8", cwd: W });
    let rep = null;
    try { rep = JSON.parse(r.stdout); } catch {}
    const produced = rep && rep.out ? path.resolve(rep.out) : null;
    check(r.status === 0 && produced === outFile && fs.existsSync(outFile), "existing build.js ran in the temp workspace; produced artifact identified", produced ? `stage ${rep.stage}, ${path.relative(W, produced).split(path.sep).join("/")}` : (r.stderr || "").slice(0, 200));
    if (produced && fs.existsSync(outFile)) {
      const legacy = fs.readFileSync(outFile);
      check(sha256(legacy) === BASELINE.sha256 && legacy.length === BASELINE.size, "harness artifact sha256 and size equal the baseline", `${sha256(legacy)} / ${legacy.length}`);
      check(legacy.equals(canonical), "harness artifact == canonical baseline (byte-for-byte)");
      check(legacy.equals(art), "harness artifact == generated artifact (byte-for-byte)");
      check(rep.sha256 === sha256(legacy) && rep.bytes === legacy.length, "build.js self-reported sha256/size match the file it wrote");
    }
    const after = Object.fromEntries(files.map((f) => [f, sha256(fs.readFileSync(path.join(ROOT, f)))]));
    check(JSON.stringify(before) === JSON.stringify(after), "repository inputs of build.js unchanged by the bridge run");
  }
} catch (e) {
  check(false, "verification aborted", e.message);
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}

console.log(`\n${pass} passed, ${fail} failed${fail ? "" : " — artifact is identical to the MCFITUR-31 release baseline"}`);
process.exitCode = fail ? 1 : 0;
