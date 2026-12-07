// MCFITUR-36-P0B — focused tests for scripts/asset-fn.mjs (node:test, Node.js built-ins only).
// usage: node --test scripts/tests/asset-fn.test.mjs
// Synthetic fixtures live in the OS temp folder. The real Fn fragment is only read (inspect, digest, in-memory no-op
// encode, decode/check into an OS temp working directory); it is never written. The test asserts that src/legacy/,
// dist/ and the historical snapshots are unchanged afterwards.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import * as A from "../asset-fn.mjs";

const ROOT = A.ROOT;
const CLI = path.join(ROOT, "scripts", "asset-fn.mjs");
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const repoState = () => {
  const dir = path.join(ROOT, "src", "legacy");
  const files = ["dist/worker.js", "dist/worker.js.provenance.json", "worker-v2-MCFITUR-30.js", "worker-v2-MCFITUR-31.js"];
  return sha(Buffer.concat([...files.map((f) => Buffer.from(f + (fs.existsSync(path.join(ROOT, f)) ? sha(fs.readFileSync(path.join(ROOT, f))) : "-"))),
    ...fs.readdirSync(dir).sort().map((n) => Buffer.concat([Buffer.from(n), fs.readFileSync(path.join(dir, n))]))]));
};
const before = repoState();
const tmpRoots = [];
const mkTmp = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), "asset-fn-test-")); tmpRoots.push(d); return d; };
test.after(() => { for (const d of tmpRoots) fs.rmSync(d, { recursive: true, force: true }); });

// synthetic app.js: non-ASCII UTF-8, CRLF inside a string, no final newline (bytes must survive exactly)
const SRC = Buffer.from('var a = 1;\nfunction f(x) { return x * 2 + "é—✓\\r\\n"; }\r\n' + "// filler ".repeat(400) + "\nvar z = f(a)", "utf8");
const FORMAT = { declIndent: "  ", chunkIndent: "  ", width: 64, footer: '].join(""),' };
const fixtureFragment = (src = SRC, gz = A.compress(src)) => A.renderFragment(gz, FORMAT);
const setup = (fragBytes = fixtureFragment()) => {
  const d = mkTmp();
  const fragment = path.join(d, "11-asset-Fn-app-js.js"), work = path.join(d, "work");
  fs.writeFileSync(fragment, fragBytes);
  return { d, fragment, work, opts: { fragment, work }, workFile: path.join(work, "app.js"), stateFile: path.join(work, "source.json") };
};
const cli = (...args) => spawnSync(process.execPath, [CLI, ...args], { encoding: "utf8" });
const throws = (fn, re) => assert.throws(fn, (e) => e instanceof A.AssetError && re.test(e.message), String(re));
const replaceText = (buf, from, to) => Buffer.from(buf.toString("utf8").replace(from, to), "utf8");
const listing = (d) => fs.readdirSync(d, { recursive: true }).sort().map((n) => { const p = path.join(d, n); return n + (fs.statSync(p).isFile() ? ":" + sha(fs.readFileSync(p)) : "/"); });

test("valid fragment decodes to the exact source bytes and records the source identity", () => {
  const f = setup();
  const r = A.decode(f.opts);
  assert.ok(fs.readFileSync(f.workFile).equals(SRC));
  const st = JSON.parse(fs.readFileSync(f.stateFile, "utf8"));
  assert.equal(st.format, A.STATE_FORMAT);
  assert.equal(st.fragmentSha256, sha(fs.readFileSync(f.fragment)));
  assert.equal(st.decodedSha256, sha(SRC));
  assert.equal(r.decodedSha256, sha(SRC));
  assert.ok(fixtureFragment().toString().split("\n").length > 4, "fixture spans several base64 chunks");
});

test("invalid fragment structure is rejected", () => {
  const good = fixtureFragment();
  const lines = good.toString().split("\n");
  throws(() => A.parseFragment(replaceText(good, "Fn = [", "Gn = [")), /declaration/);
  throws(() => A.parseFragment(replaceText(good, '].join("")', "].join()")), /footer/);
  throws(() => A.parseFragment(Buffer.from(good.toString().replace(/\n/g, "\r\n"))), /CR/);
  throws(() => A.parseFragment(good.subarray(0, good.length - 1)), /final newline/);
  throws(() => A.parseFragment(Buffer.from([lines[0], 'var x = "AAAA",', ...lines.slice(2)].join("\n"))), /quoted base64 chunk/);
  throws(() => A.parseFragment(Buffer.from([lines[0], lines[1].slice(0, -3) + '",', ...lines.slice(2)].join("\n"))), /width/);
  throws(() => A.parseFragment(Buffer.from([lines[0], lines[1].slice(0, -1), ...lines.slice(2)].join("\n"))), /comma/);
  const last = lines.length - 3;
  throws(() => A.parseFragment(Buffer.from([...lines.slice(0, last), lines[last] + ",", ...lines.slice(last + 1)].join("\n"))), /trailing comma/);
  throws(() => A.parseFragment(Buffer.from([lines[0], " " + lines[1], ...lines.slice(2)].join("\n"))), /indentation/);
  throws(() => A.parseFragment(Buffer.concat([good.subarray(0, 20), Buffer.from([0xff]), good.subarray(20)])), /UTF-8/);
});

test("invalid base64 is rejected", () => {
  const frag = (b64) => Buffer.from(`  Fn = [\n  ${JSON.stringify(b64)}\n].join(""),\n`);
  throws(() => A.parseFragment(frag("AB=CDEFG")), /base64/);
  throws(() => A.parseFragment(frag("ABC")), /base64/);
  throws(() => A.parseFragment(frag("QR==")), /not canonical/);
});

test("invalid gzip is rejected", () => {
  const gz = A.compress(SRC);
  const frag = (b) => A.renderFragment(b, FORMAT);
  const mod = (fn) => { const b = Buffer.from(gz); fn(b); return frag(b); };
  throws(() => A.parseFragment(mod((b) => { b[0] = 0x1e; })), /magic/);
  throws(() => A.parseFragment(mod((b) => { b[2] = 7; })), /deflate/);
  throws(() => A.parseFragment(mod((b) => { b[3] = 0x08; })), /flags/);
  throws(() => A.parseFragment(mod((b) => { b[12] ^= 0xff; b[13] ^= 0xff; b[20] ^= 0xff; })), /deflate|CRC|ISIZE|trailing|UTF-8/);
  throws(() => A.parseFragment(mod((b) => { b[b.length - 8] ^= 0x01; })), /CRC32/);
  throws(() => A.parseFragment(mod((b) => { b[b.length - 1] ^= 0x01; })), /ISIZE/);
  throws(() => A.parseFragment(frag(Buffer.concat([gz, gz]))), /trailing data/);
  throws(() => A.parseFragment(frag(gz.subarray(0, gz.length - 4))), /trailing|truncated|deflate/);
  throws(() => A.parseFragment(frag(A.compress(Buffer.from([0x61, 0xc3, 0x28])))), /UTF-8/);
});

test("digest = sha256 of decoded bytes; authoritative and working-copy digests are distinguished", () => {
  const f = setup();
  let d = A.digest(f.opts);
  assert.equal(d.authoritativeDecodedSha256, sha(SRC));
  assert.equal(d.workingCopySha256, null);
  A.decode(f.opts);
  d = A.digest(f.opts);
  assert.equal(d.workingCopySha256, sha(SRC));
  assert.equal(d.workingCopyEdited, false);
  fs.appendFileSync(f.workFile, "\nvar y = 2;");
  d = A.digest(f.opts);
  assert.equal(d.authoritativeDecodedSha256, sha(SRC));
  assert.equal(d.workingCopySha256, sha(fs.readFileSync(f.workFile)));
  assert.equal(d.workingCopyEdited, true);
});

test("round trip preserves bytes exactly; an unchanged asset keeps the existing fragment bytes (no recompression)", () => {
  const gzOther = Buffer.from(zlib.gzipSync(SRC, { level: 1 })); // different deflate bytes and OS byte than the tool emits
  gzOther[9] = 3;
  const f = setup(A.renderFragment(gzOther, FORMAT));
  const frag0 = fs.readFileSync(f.fragment);
  A.decode(f.opts);
  assert.ok(fs.readFileSync(f.workFile).equals(SRC));
  const r = A.encode(f.opts, { write: true });
  assert.equal(r.changed, false);
  assert.equal(r.written, false);
  assert.ok(fs.readFileSync(f.fragment).equals(frag0), "fragment bytes untouched");
  const c = cli("encode", "--check", "--fragment", f.fragment, "--work", f.work);
  assert.equal(c.status, 0, c.stderr);
  assert.match(c.stdout, /unchanged: existing fragment bytes preserved/);
});

test("a changed asset encodes deterministically (separate processes, fixed gzip header) and round-trips", () => {
  const edited = Buffer.concat([SRC, Buffer.from("\nvar added = 'ü';\n")]);
  const outs = [0, 1].map(() => {
    const f = setup();
    A.decode(f.opts);
    fs.writeFileSync(f.workFile, edited);
    const r = cli("encode", "--write", "--fragment", f.fragment, "--work", f.work);
    assert.equal(r.status, 0, r.stderr);
    return fs.readFileSync(f.fragment);
  });
  assert.ok(outs[0].equals(outs[1]), "identical fragment bytes across runs");
  const p = A.parseFragment(outs[0]);
  assert.ok(p.decoded.equals(edited));
  assert.deepEqual({ mtime: p.gzip.header.mtime, xfl: p.gzip.header.xfl, os: p.gzip.header.os, flags: p.gzip.header.flags }, { mtime: 0, xfl: 2, os: 0x0a, flags: 0 });
  assert.equal(p.format.width, FORMAT.width);
  assert.equal(p.format.footer, FORMAT.footer);
});

test("invalid JavaScript is rejected and leaves the fragment and state unchanged (check and write)", () => {
  const f = setup();
  A.decode(f.opts);
  const frag0 = fs.readFileSync(f.fragment), st0 = fs.readFileSync(f.stateFile);
  fs.writeFileSync(f.workFile, Buffer.concat([SRC, Buffer.from("\nfunction (")]));
  throws(() => A.encode(f.opts, { write: false }), /syntax/);
  throws(() => A.encode(f.opts, { write: true }), /syntax/);
  const r = cli("encode", "--write", "--fragment", f.fragment, "--work", f.work);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /syntax/);
  assert.ok(fs.readFileSync(f.fragment).equals(frag0));
  assert.ok(fs.readFileSync(f.stateFile).equals(st0));
  fs.writeFileSync(f.workFile, Buffer.from([0x76, 0x61, 0x72, 0x20, 0xff]));
  throws(() => A.encode(f.opts, { write: true }), /UTF-8/);
  assert.ok(fs.readFileSync(f.fragment).equals(frag0));
});

test("decode never overwrites an existing (edited) working copy", () => {
  const f = setup();
  A.decode(f.opts);
  fs.writeFileSync(f.workFile, "var edited = true;");
  const st0 = fs.readFileSync(f.stateFile);
  throws(() => A.decode(f.opts), /already exists/);
  const r = cli("decode", "--fragment", f.fragment, "--work", f.work);
  assert.equal(r.status, 1);
  assert.equal(fs.readFileSync(f.workFile, "utf8"), "var edited = true;");
  assert.ok(fs.readFileSync(f.stateFile).equals(st0));
  fs.rmSync(f.stateFile);
  throws(() => A.decode(f.opts), /already exists/, "working copy without state is still protected");
});

test("a stale working copy (fragment changed since decode) is rejected", () => {
  const f = setup();
  A.decode(f.opts);
  fs.appendFileSync(f.workFile, "\nvar y = 1;");
  const newer = fixtureFragment(Buffer.concat([SRC, Buffer.from("\nvar other = 3;")]));
  fs.writeFileSync(f.fragment, newer);
  throws(() => A.encode(f.opts, { write: false }), /stale/);
  throws(() => A.encode(f.opts, { write: true }), /stale/);
  assert.ok(fs.readFileSync(f.fragment).equals(newer), "concurrent change preserved");
  fs.writeFileSync(f.stateFile, "{}");
  throws(() => A.encode(f.opts, { write: true }), /identity record is invalid/);
  fs.rmSync(f.stateFile);
  throws(() => A.encode(f.opts, { write: true }), /run decode first/);
});

test("check mode reports the change but modifies nothing", () => {
  const f = setup();
  A.decode(f.opts);
  fs.appendFileSync(f.workFile, "\nvar y = 1;");
  const before = listing(f.d);
  const r = A.encode(f.opts, { write: false });
  assert.equal(r.changed, true);
  assert.equal(r.written, false);
  assert.notEqual(r.fragmentSha256After, r.fragmentSha256Before);
  const c = cli("encode", "--check", "--fragment", f.fragment, "--work", f.work);
  assert.equal(c.status, 0, c.stderr);
  assert.match(c.stdout, /fragment WOULD change/);
  assert.deepEqual(listing(f.d), before);
});

test("write mode updates only the intended fixture fragment and its identity record, without temp leftovers", () => {
  const f = setup();
  const sibling = path.join(f.d, "10-asset-zn-css.js");
  fs.writeFileSync(sibling, "untouched");
  A.decode(f.opts);
  fs.appendFileSync(f.workFile, "\nvar y = 1;");
  const edited = fs.readFileSync(f.workFile);
  const r = A.encode(f.opts, { write: true });
  assert.equal(r.written, true);
  assert.ok(A.parseFragment(fs.readFileSync(f.fragment)).decoded.equals(edited));
  assert.equal(fs.readFileSync(sibling, "utf8"), "untouched");
  assert.deepEqual(fs.readdirSync(f.d).sort(), ["10-asset-zn-css.js", "11-asset-Fn-app-js.js", "work"]);
  assert.deepEqual(fs.readdirSync(f.work).sort(), ["app.js", "source.json"]);
  const st = JSON.parse(fs.readFileSync(f.stateFile, "utf8"));
  assert.equal(st.fragmentSha256, sha(fs.readFileSync(f.fragment)), "identity advanced to the written fragment");
  assert.equal(A.encode(f.opts, { write: false }).changed, false, "second run is a no-op");
});

test("unsafe paths and arguments are rejected", () => {
  const f = setup();
  throws(() => A.resolvePaths({ fragment: path.join(ROOT, "src", "legacy", "10-asset-zn-css.js"), work: f.work }), /unsafe fragment/);
  throws(() => A.resolvePaths({ fragment: path.join(ROOT, "dist", "worker.js"), work: f.work }), /unsafe fragment/);
  throws(() => A.resolvePaths({ fragment: path.join(ROOT, "worker-v2-MCFITUR-31.js"), work: f.work }), /unsafe fragment/);
  throws(() => A.resolvePaths({ fragment: f.fragment, work: path.join(ROOT, "src", "legacy") }), /unsafe working directory/);
  throws(() => A.resolvePaths({ fragment: f.fragment, work: path.join(ROOT, "scripts") }), /unsafe working directory/);
  throws(() => A.resolvePaths({ fragment: f.fragment, work: path.join(ROOT, "tmp", "asset-fn", "..", "..", "dist") }), /unsafe working directory/);
  throws(() => A.resolvePaths({ fragment: f.fragment, work: f.d }), /inside the working directory/);
  for (const args of [[], ["bogus"], ["encode"], ["encode", "--check", "--write"], ["decode", "--write"], ["inspect", "--fragment"], ["inspect", "--force"]]) {
    const r = cli(...args, ...(args.includes("--fragment") ? [] : ["--fragment", f.fragment, "--work", f.work]));
    assert.equal(r.status, 1, args.join(" "));
  }
  assert.ok(!fs.existsSync(f.work), "no working copy created by rejected commands");
});

test("default working copy location is Git-ignored and outside tracked source", () => {
  assert.equal(path.relative(ROOT, A.DEFAULT_WORK).split(path.sep).join("/"), "tmp/asset-fn");
  const r = spawnSync("git", ["check-ignore", "--no-index", "tmp/asset-fn/app.js", "tmp/asset-fn/source.json"], { cwd: ROOT, encoding: "utf8" });
  assert.equal(r.status, 0, "tmp/asset-fn/* must be ignored by .gitignore");
  assert.equal(r.stdout.trim().split(/\r?\n/).length, 2, "both working-copy files ignored");
});

test("real Fn: strict decode, reviewedAssets-compatible digest, no-op encode (read-only)", () => {
  const info = A.inspect({});
  assert.match(info.decodedSha256, /^[0-9a-f]{64}$/);
  assert.deepEqual([info.gzip.mtime, info.gzip.flags, info.gzip.os], [0, 0, 0x0a]);
  const frag = fs.readFileSync(A.DEFAULT_FRAGMENT);
  const p = A.parseFragment(frag);
  assert.equal(sha(Buffer.from(p.decoded.toString("utf8"), "utf8")), info.decodedSha256, "same digest as active-equivalents (UTF-8 text)");
  A.checkSyntax(p.decoded);
  const r = A.encodeAgainst(frag, p.decoded);
  assert.equal(r.changed, false);
  assert.ok(r.fragment.equals(frag));
  assert.ok(A.compress(p.decoded).equals(p.compressed), "supported toolchain reproduces the existing compressed bytes");
  const work = path.join(mkTmp(), "work");
  assert.equal(cli("decode", "--work", work).status, 0);
  const c = cli("encode", "--check", "--work", work);
  assert.equal(c.status, 0, c.stderr);
  assert.match(c.stdout, /unchanged/);
});

test("repository source, dist and historical snapshots are unchanged by the suite", () => {
  assert.equal(repoState(), before);
});
