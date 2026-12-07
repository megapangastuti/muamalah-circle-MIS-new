// MCFITUR-32 F0 — negative-path tests of the identity-build tooling (extract-artifact, build, verify-artifact).
// usage (any working directory, inside a clone of this repository):  node scripts/tests/identity-build.test.mjs
// - Runs only in isolated temporary fixtures under the OS temp folder (removed afterwards).
// - Each fixture is a copy of scripts/ plus the PINNED historical src/legacy/ tree exported from Git (Engineering Gate,
//   Track H: independent of the working-tree fragments), with its own dist/ built from those copies, so the real
//   src/legacy/ fragments, the real dist/worker.js and the historical release artifacts are never modified
//   (checked at the end). A missing real dist/ is fine.
// - Reads the baseline blob from this repository's Git object database (read-only). No network.
// - Exit code 1 on any failure. Node.js built-in modules only.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const GIT_DIR = execFileSync("git", ["-C", ROOT, "rev-parse", "--absolute-git-dir"], { encoding: "utf8" }).trim();
const X = await import(pathToFileURL(path.join(ROOT, "scripts", "extract-artifact.mjs")).href);
const P = await import(pathToFileURL(path.join(ROOT, "scripts", "source-policy.mjs")).href);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur32-neg-"));
let pass = 0, fail = 0;
const ok = (c, label, info = "") => { c ? pass++ : fail++; console.log(`${c ? "PASS" : "FAIL"}  ${label}${info ? "  — " + info : ""}`); };
const run = (args, cwd = TMP) => spawnSync(process.execPath, args, { encoding: "utf8", cwd });
// fingerprint of everything this test must never modify
const realState = () => {
  const dir = path.join(ROOT, "src", "legacy");
  const dist = path.join(ROOT, "dist", "worker.js");
  const rel = ["worker-v2-MCFITUR-31.js", "worker-v2-MCFITUR-30.js"].map((f) => sha(fs.readFileSync(path.join(ROOT, f)))).join(",");
  return sha(Buffer.concat(fs.readdirSync(dir).sort().map((n) => Buffer.concat([Buffer.from(n), fs.readFileSync(path.join(dir, n))])))) + ":" + (fs.existsSync(dist) ? sha(fs.readFileSync(dist)) : "no-dist") + ":" + rel;
};
const before = realState();
let n = 0;
// Engineering Gate (Track H): the fragments come from the PINNED historical tree in Git (scripts/source-policy.mjs
// HISTORICAL_SOURCE), never from the mutable working-tree src/legacy/, so these identity tests stay valid after approved
// active-source changes. scripts/ is the current tooling under test.
function fixture() {
  const F = path.join(TMP, `fix-${++n}`);
  fs.cpSync(path.join(ROOT, "scripts"), path.join(F, "scripts"), { recursive: true });
  P.exportHistoricalSource(F, ["--git-dir=" + GIT_DIR]);
  const b = run([path.join(F, "scripts/build.mjs")]);
  if (b.status !== 0) throw new Error(`fixture build failed: ${b.stderr}`);
  return F;
}
const manifestOf = (F) => JSON.parse(fs.readFileSync(path.join(F, "src/legacy/manifest.json"), "utf8"));
const writeManifest = (F, m) => fs.writeFileSync(path.join(F, "src/legacy/manifest.json"), JSON.stringify(m, null, 2) + "\n");

try {
  const canonical = execFileSync("git", ["--git-dir=" + GIT_DIR, "cat-file", "blob", X.BASELINE.blob], { maxBuffer: 1 << 26 });
  console.log("== Extraction anchors (pure planFragments on modified copies of the canonical bytes)");
  const errOf = (fn) => { try { fn(); return null; } catch (e) { return e.errors ? e.errors.join(" | ") : e.message; } };
  ok(errOf(() => X.planFragments(canonical)) === null, "control: unmodified canonical bytes split cleanly into " + X.BOUNDARIES.length + " fragments");
  const s = canonical.toString("latin1");
  const missing = Buffer.from(s.replace("\nvar Hc = {\n", "\nvar Hc  = {\n"), "latin1");
  let e = errOf(() => X.planFragments(missing));
  ok(!!e && /29-default-handler-Hc\.js: anchor must match exactly one complete line, found 0/.test(e), "missing anchor → extraction fails, names the fragment", e);
  const dup = Buffer.from(s.replace("\nvar mcKoor = {\n", "\nvar Hc = {\nvar mcKoor = {\n"), "latin1");
  e = errOf(() => X.planFragments(dup));
  ok(!!e && /29-default-handler-Hc\.js: anchor must match exactly one complete line, found 2/.test(e), "duplicated anchor → extraction fails (found 2)", e);
  const swapped = [...X.BOUNDARIES]; [swapped[20], swapped[21]] = [swapped[21], swapped[20]];
  e = errOf(() => X.planFragments(canonical, swapped));
  ok(!!e && /is not after/.test(e), "out-of-order anchors → extraction fails (ordering enforced)", e);
  e = errOf(() => X.planFragments(canonical, [...X.BOUNDARIES.slice(0, 5), { file: "../evil.js", anchor: "x" }]));
  ok(!!e && /unsafe or invalid fragment name/.test(e), "unsafe fragment name in the boundary list → rejected", e);
  e = errOf(() => X.planFragments(canonical, [X.BOUNDARIES[0], { ...X.BOUNDARIES[1], file: X.BOUNDARIES[0].file.toUpperCase().replace(".JS", ".js") }]));
  ok(!!e && /duplicate fragment name/.test(e), "duplicate fragment name (case-insensitive) → rejected", e);
  e = errOf(() => X.planFragments(canonical, X.BOUNDARIES.slice(1)));
  ok(!!e && /must start at byte 0/.test(e), "boundary list not starting at byte 0 (gap at the start) → rejected", e);

  console.log("\n== extract-artifact.mjs refuses to overwrite");
  const existing = path.join(TMP, "existing-out"); fs.mkdirSync(existing); fs.writeFileSync(path.join(existing, "keep.txt"), "keep");
  let r = run([path.join(ROOT, "scripts", "extract-artifact.mjs"), "--out", existing]);
  ok(r.status === 1 && /refusing to overwrite/.test(r.stderr) && fs.readdirSync(existing).join() === "keep.txt", "--out to an existing directory → exit 1, directory untouched", r.stderr.split("\n")[1]?.trim());

  console.log("\n== build.mjs failure modes (fixtures)");
  let F = fixture(); const dist0 = fs.readFileSync(path.join(F, "dist/worker.js"));
  fs.rmSync(path.join(F, "src/legacy/20-notifications-Q.js"));
  r = run([path.join(F, "scripts/build.mjs")]);
  ok(r.status === 1 && /fragment 20-notifications-Q\.js: missing/.test(r.stderr), "missing fragment → build fails, names the fragment", r.stderr.split("\n")[1]?.trim());
  ok(fs.readFileSync(path.join(F, "dist/worker.js")).equals(dist0) && !fs.readdirSync(path.join(F, "dist")).some((x) => x.includes(".tmp-")), "failed build leaves the previous dist/worker.js untouched and no partial/temporary file");
  F = fixture(); let m = manifestOf(F); m.build.fragments.splice(3, 0, m.build.fragments[2]); writeManifest(F, m);
  r = run([path.join(F, "scripts/build.mjs")]);
  ok(r.status === 1 && /duplicate entry 03-notion-database-ids\.js/.test(r.stderr), "duplicate manifest entry → build fails", r.stderr.split("\n")[1]?.trim());
  for (const bad of ["../worker-v2-MCFITUR-31.js", "sub/01-header.js", "C:\\x\\01-header.js", "/etc/01-header.js", "manifest.json", ""]) {
    F = fixture(); m = manifestOf(F); m.build.fragments[0] = bad; writeManifest(F, m);
    r = run([path.join(F, "scripts/build.mjs")]);
    ok(r.status === 1 && /unsafe or invalid path/.test(r.stderr), `invalid manifest path ${JSON.stringify(bad)} → build fails`);
  }
  F = fixture(); m = manifestOf(F); m.format = "other/9"; writeManifest(F, m);
  r = run([path.join(F, "scripts/build.mjs")]);
  ok(r.status === 1 && /unsupported manifest format/.test(r.stderr), "unknown manifest format → build fails");
  F = fixture();
  r = run([path.join(F, "scripts/build.mjs"), "--out", path.join(F, "src/legacy/01-header.js")]);
  ok(r.status === 1 && /must not point inside src/.test(r.stderr), "--out inside src/ → refused (build never writes fragments)");
  r = run([path.join(F, "scripts/build.mjs"), "--out", path.join(F, "worker-v2-MCFITUR-31.js")]);
  ok(r.status === 1 && /historical release artifact/.test(r.stderr) && !fs.existsSync(path.join(F, "worker-v2-MCFITUR-31.js")), "--out named like a release artifact → refused");

  console.log("\n== Legitimate fragment edit: build allowed, identity verification detects it");
  F = fixture();
  const frag = path.join(F, "src/legacy/30-legacy-mckoor.js");
  fs.writeFileSync(frag, Buffer.concat([fs.readFileSync(frag), Buffer.from("// local edit (fixture only)\n")]));
  r = run([path.join(F, "scripts/build.mjs")]);
  let out = null; try { out = JSON.parse(r.stdout); } catch {}
  ok(r.status === 0 && out && out.sha256 !== X.BASELINE.sha256 && out.bytes === X.BASELINE.size + 29, "edited fragment → normal build succeeds with a new checksum", out ? `${out.sha256.slice(0, 16)} / ${out.bytes} B` : r.stderr);
  r = run([path.join(F, "scripts/verify-artifact.mjs"), "--git-dir", GIT_DIR]);
  ok(r.status === 1 && /FAIL {2}byte-for-byte equal/.test(r.stdout) && /FAIL {2}every fragment equals its baseline size and sha256 {2}— differs: 30-legacy-mckoor\.js/.test(r.stdout) && /PASS {2}ES module syntax valid/.test(r.stdout),
    "identity verification fails on the edited build, names the changed fragment, syntax still valid", (r.stdout.match(/\d+ passed, \d+ failed/) || [""])[0]);

  console.log("\n== Generated artifact differs from the expected identity");
  F = fixture();
  const d = path.join(F, "dist/worker.js"); const b = fs.readFileSync(d); b[700000] ^= 0x01; fs.writeFileSync(d, b);
  r = run([path.join(F, "scripts/verify-artifact.mjs"), "--git-dir", GIT_DIR]);
  ok(r.status === 1 && /FAIL {2}byte-for-byte equal to the canonical baseline blob {2}— first difference at byte 700000/.test(r.stdout) && /FAIL {2}full sha256 equals the baseline/.test(r.stdout) && /FAIL {2}rebuilt output equals the verified artifact/.test(r.stdout),
    "tampered dist/worker.js (1 bit) → verification fails: byte diff located, sha256 mismatch, stale-artifact check", (r.stdout.match(/\d+ passed, \d+ failed/) || [""])[0]);
  F = fixture(); fs.appendFileSync(path.join(F, "dist/worker.js"), "\n");
  r = run([path.join(F, "scripts/verify-artifact.mjs"), "--git-dir", GIT_DIR]);
  ok(r.status === 1 && /FAIL {2}size is exactly 1362976 bytes {2}— 1362977/.test(r.stdout), "artifact with one extra byte → size check fails");
  F = fixture(); fs.writeFileSync(path.join(F, "dist/worker.js"), fs.readFileSync(path.join(F, "dist/worker.js")).toString("latin1").replace(/\n/g, "\r\n"), "latin1");
  r = run([path.join(F, "scripts/verify-artifact.mjs"), "--git-dir", GIT_DIR]);
  ok(r.status === 1 && /FAIL {2}LF only/.test(r.stdout), "CRLF-converted artifact → LF check fails");
  F = fixture(); fs.rmSync(path.join(F, "dist/worker.js"));
  r = run([path.join(F, "scripts/verify-artifact.mjs"), "--git-dir", GIT_DIR]);
  ok(r.status === 1 && /not found — run: node scripts\/build\.mjs/.test(r.stdout), "missing dist/worker.js → verification fails with build instruction");
} catch (e) {
  ok(false, "negative run aborted", e.stack || e.message);
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
}
ok(realState() === before, "real src/legacy/, dist/worker.js and release artifacts unchanged by the negative-path run");
console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
