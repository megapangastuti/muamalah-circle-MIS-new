// MCFITUR-34 — negative-path verification: proves that the MCFITUR-34 checks actually FAIL (non-zero exit, explicit
// message) when they should. Every manipulated input lives in a temporary directory; dist/, src/, build.js, the legacy
// suites, the baselines and the registries in the repository are never modified.
//
// usage: node alat-uji/mcfitur34/test-negative.mjs                  all cases (N01–N30 + gzip adapter A01–A13)
//        node alat-uji/mcfitur34/test-negative.mjs --only original  N01–N30 (Engineering Gate Track A; needs dist/worker.js)
//        node alat-uji/mcfitur34/test-negative.mjs --only adapter   A01–A13 (Track H: historical build inputs and synthetic
//                                                                    gzip fixtures only; never reads dist/ or src/)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import zlib from "node:zlib";
import { verifyProvenance, readSuiteResult } from "./run-legacy.mjs";
import { normalizeHistoricalGzip, verifyGzipProvenance, readGzipLog } from "./gzip-os-adapter.mjs"; // pure functions only (no "?install")
const HT_ANCHOR = "  Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0 };"; // same anchor as lib.mjs ANCHORS.Ht (lib is not imported here: it installs the test clock)

const t0 = performance.now();
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const DIST = path.join(ROOT, "dist", "worker.js");
const ONLY = (() => { const i = process.argv.indexOf("--only"); return i >= 0 ? process.argv[i + 1] : "all"; })();
if (!["all", "original", "adapter"].includes(ONLY)) { console.error("usage: test-negative.mjs [--only original|adapter]"); process.exit(2); }
const RUN_ORIGINAL = ONLY !== "adapter", RUN_ADAPTER = ONLY !== "original";
if (RUN_ORIGINAL && !fs.existsSync(DIST)) { console.error("FAIL  dist/worker.js missing — run node scripts/build.mjs first"); process.exit(1); }
const BYTES = RUN_ORIGINAL ? fs.readFileSync(DIST) : null;
const { BASELINE } = await import(pathToFileURL(path.join(ROOT, "scripts", "extract-artifact.mjs")).href); // fixed MCFITUR-31 identity
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const T = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur34-neg-"));
process.on("exit", () => fs.rmSync(T, { recursive: true, force: true }));
const PROVIDER = pathToFileURL(path.join(HERE, "dist-provider.mjs")).href;
const GZIP_ADAPTER = pathToFileURL(path.join(HERE, "gzip-os-adapter.mjs")).href + "?install"; // historical build.js gzip OS-byte compatibility
const gzEnv = (name) => ({ MC34_GZIP_LOG: path.join(T, name + ".gzip.jsonl"), MC34_GZIP_CONTEXT: "negative:" + name });
const BUILD_JS = path.join(ROOT, "alat-uji", "mcfitur31", "build.js");
const node = (args, env = {}, cwd = ROOT) => {
  const r = spawnSync(process.execPath, args, { cwd, env: { ...process.env, ...env }, encoding: "utf8", maxBuffer: 128 * 1024 * 1024, timeout: 10 * 60e3 });
  return { code: r.status, out: (r.stdout || "") + (r.stderr || "") };
};
const tmpFile = (name, content) => { const p = path.join(T, name); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content); return p; };
const replaceOnce = (buf, a, b) => { const s = buf.toString("utf8"); if (s.split(a).length !== 2) throw new Error("manipulation anchor not unique: " + a); return Buffer.from(s.replace(a, b)); };
const cases = [];
const expect = (id, group, description, ok, evidence) => { cases.push({ id, group, description, ok: !!ok, evidence: String(evidence).slice(0, 300) }); console.log(`${ok ? "PASS" : "FAIL"}  ${id.padEnd(5)} ${description}${ok ? "" : "\n      evidence: " + String(evidence).slice(0, 400)}`); };
const last = (s, re) => (s.split("\n").filter((l) => re.test(l)).pop() || s.trim().split("\n").pop() || "").trim();

if (RUN_ORIGINAL) {
// ------------------------------------------------------------------ artifact / shim
{
  const missing = path.join(T, "does-not-exist.js");
  let r = node([path.join(HERE, "test-regression.mjs")], { MC34_DIST: missing });
  expect("N01", "artifact", "regression suite with a missing artifact exits non-zero", r.code !== 0 && /not found|missing|ENOENT/i.test(r.out), last(r.out, /missing|not found|ENOENT/i));
  r = node([path.join(HERE, "run-legacy.mjs"), "--mode", "dist", "--dist", missing, "--suites", "test-t3"]);
  expect("N02", "artifact", "dist-compatibility runner with a missing artifact exits non-zero", r.code !== 0 && /generated artifact missing/.test(r.out), last(r.out, /missing/));
  r = node(["--import", PROVIDER, "-e", "1"], { MC34_DIST: missing, MC34_PROVENANCE: path.join(T, "p0.jsonl") });
  expect("N03", "shim", "dist-provider refuses to install without the artifact (no silent fallback)", r.code !== 0 && /\[mc34 dist-provider\] generated artifact not found/.test(r.out), last(r.out, /dist-provider/));
  r = node(["--import", PROVIDER, "-e", "1"], { MC34_DIST: DIST, MC34_PROVENANCE: "" });
  expect("N04", "shim", "dist-provider refuses to install without a provenance log", r.code !== 0 && /MC34_PROVENANCE is not set/.test(r.out), last(r.out, /dist-provider/));
}
{
  // option / source-path inventory, historical variant stays historical, synthetic artifact is selected
  const synthetic = tmpFile("synthetic.js", Buffer.concat([BYTES, Buffer.from("\n// mc34 synthetic marker\n")]));
  const prov = path.join(T, "p1.jsonl");
  const probe = tmpFile("probe-shim.cjs", `
const B = require(${JSON.stringify(BUILD_JS)});
const path = require("path"), out = (n) => path.join(${JSON.stringify(T)}, n);
const res = {};
const tryB = (k, f) => { try { const r = f(); res[k] = { ok: true, sha256: r.sha256, stage: r.stage, bytes: r.bytes }; } catch (e) { res[k] = { ok: false, error: e.message }; } };
tryB("unknownOption", () => B.build(undefined, out("a.js"), { foo: true }));
tryB("ambiguous", () => B.build(undefined, out("b.js"), { noT2b: true, noT2c: true }));
tryB("falseFlag", () => B.build(undefined, out("c.js"), { noT2b: false }));
tryB("otherSource", () => B.build(${JSON.stringify(path.join(ROOT, "worker-v2-MCFITUR-31.js"))}, out("d.js")));
tryB("variantT5", () => B.build(undefined, out("e.js"), { noT2b: true }));
tryB("default", () => B.build(undefined, out("f.js")));
console.log("RESULT " + JSON.stringify(res));
`);
  // the probe builds the historical T5 variant with build.js -> gzip OS-byte adapter (no effect on the shim cases)
  const r = node(["--import", GZIP_ADAPTER, "--import", PROVIDER, probe], { MC34_DIST: synthetic, MC34_PROVENANCE: prov, MC34_SUITE: "negative", ...gzEnv("probe-shim") });
  const res = JSON.parse((r.out.match(/^RESULT (.*)$/m) || [, "{}"])[1]);
  const log = fs.existsSync(prov) ? fs.readFileSync(prov, "utf8").trim().split("\n").map((l) => JSON.parse(l)) : [];
  const rej = (k) => res[k] && !res[k].ok && /\[mc34 dist-provider\] (unsupported|unexpected)/.test(res[k].error);
  expect("N05", "shim", "unknown build option rejected", rej("unknownOption"), JSON.stringify(res.unknownOption));
  expect("N06", "shim", "ambiguous option combination rejected", rej("ambiguous"), JSON.stringify(res.ambiguous));
  expect("N07", "shim", "variant flag set to false rejected (not silently treated as default)", rej("falseFlag"), JSON.stringify(res.falseFlag));
  expect("N08", "shim", "unexpected source path rejected", rej("otherSource"), JSON.stringify(res.otherSource));
  expect("N09", "shim", "historical variant { noT2b: true } stays historical (accepted T5 52c357dc…, provider historical)", res.variantT5?.ok && res.variantT5.sha256.startsWith("52c357dc") && log.some((e) => e.provider === "historical" && e.sha256 === res.variantT5.sha256), JSON.stringify(res.variantT5));
  // Engineering Gate: the stage comes only from validated provenance (<artifact>.provenance.json); the synthetic copy has none
  expect("N10", "shim", "distinguishable synthetic artifact is what the default build returns (sha of the synthetic bytes); without valid provenance the stage is null (not fabricated)", res.default?.ok && res.default.sha256 === sha(fs.readFileSync(synthetic)) && res.default.sha256 !== sha(BYTES) && res.default.stage === null && log.some((e) => e.provider === "generated" && e.sha256 === sha(fs.readFileSync(synthetic)) && e.stageDerivedFromProvenance === null && /provenance record missing/.test((e.provenanceErrors || []).join())), JSON.stringify(res.default));
  const hdr = tmpFile("other-header.js", Buffer.concat([Buffer.from("/* some other header */\n"), BYTES]));
  if (fs.existsSync(DIST + ".provenance.json")) fs.copyFileSync(DIST + ".provenance.json", hdr + ".provenance.json"); // a real record, but of OTHER bytes
  const p2 = path.join(T, "p2.jsonl");
  const r2 = node(["--import", PROVIDER, "-e", `const B=require(${JSON.stringify(BUILD_JS)});console.log("STAGE "+JSON.stringify(B.build(undefined, ${JSON.stringify(path.join(T, "g.js"))}).stage))`], { MC34_DIST: hdr, MC34_PROVENANCE: p2 });
  const l2 = fs.existsSync(p2) ? fs.readFileSync(p2, "utf8").trim().split("\n").map((l) => JSON.parse(l)).filter((e) => e.provider) : [];
  expect("N11", "shim", "invalid provenance rejected: foreign-header artifact with a provenance record of other bytes → stage null (never the pinned 'T2c')", /STAGE null/.test(r2.out) && fs.existsSync(hdr + ".provenance.json") && l2.some((e) => /stale or substituted/.test((e.provenanceErrors || []).join())), last(r2.out, /STAGE/) + " " + JSON.stringify(l2.map((e) => e.provenanceErrors)));
}
{
  // missing / ineffective shim detected by the runner's provenance verification
  const errsNone = verifyProvenance([], { generated: 2, historical: 0 }, sha(BYTES));
  expect("N12", "shim", "provenance check fails when the shim was never installed", errsNone.some((e) => /not installed/.test(e)), errsNone.join("; "));
  const errsIneff = verifyProvenance([{ event: "installed" }], { generated: 2, historical: 0 }, sha(BYTES));
  expect("N13", "shim", "provenance check fails when the shim was installed but never used (ineffective)", errsIneff.some((e) => /generated-artifact builds: 0, expected 2/.test(e)), errsIneff.join("; "));
  const errsHist = verifyProvenance([{ event: "installed" }, { provider: "historical", sha256: sha(BYTES) }], { generated: 0, historical: 1 }, sha(BYTES));
  expect("N14", "shim", "provenance check fails when a historical variant returned the generated bytes", errsHist.some((e) => /historical variant returned the generated/.test(e)), errsHist.join("; "));
  // real child run of an unchanged legacy suite WITHOUT the preload → no provenance records → must be detected
  const prov = path.join(T, "p3.jsonl");
  const r = node([path.join(ROOT, "alat-uji", "mcfitur31", "test-t3.mjs")], { MC34_DIST: DIST, MC34_PROVENANCE: prov });
  const entries = fs.existsSync(prov) ? fs.readFileSync(prov, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
  const errs = verifyProvenance(entries, { generated: 2, historical: 0 }, sha(BYTES));
  expect("N15", "shim", "legacy suite run without the preload (suite itself passes) is rejected by provenance verification", r.code === 0 && errs.length >= 2, `suite exit ${r.code}; ${errs.join("; ")}`);
}
// ------------------------------------------------------------------ results files
{
  const missing = path.join(T, "no-results.json");
  let msg = ""; try { readSuiteResult(missing, Date.now()); } catch (e) { msg = e.message; }
  expect("N16", "results", "missing legacy result file rejected", /result file missing/.test(msg), msg);
  const stale = tmpFile("stale.json", JSON.stringify({ summary: { passed: 1, failed: 0, skipped: 0 } }));
  msg = ""; try { readSuiteResult(stale, fs.statSync(stale).mtimeMs + 1000); } catch (e) { msg = e.message; }
  expect("N17", "results", "stale legacy result file (older than the run) rejected", /stale result file/.test(msg), msg);
  const bad = tmpFile("bad.json", JSON.stringify({ summary: { passed: "x", failed: 0 } }));
  msg = ""; try { readSuiteResult(bad, 0); } catch (e) { msg = e.message; }
  expect("N18", "results", "invalid/incomplete legacy result summary rejected", /invalid summary/.test(msg), msg);
}
// ------------------------------------------------------------------ instrumentation anchors
{
  const probe = tmpFile("probe-anchor.mjs", `
import fs from "node:fs";
import { instrument, ANCHORS } from ${JSON.stringify(pathToFileURL(path.join(HERE, "lib.mjs")).href)};
const b = fs.readFileSync(process.argv[2]); const s = b.toString("utf8"); const out = {};
if (ANCHORS.Ht !== ${JSON.stringify(HT_ANCHOR)}) throw new Error("anchor constant drift");
try { instrument(Buffer.from(s.replace(ANCHORS.Ht, ANCHORS.Ht.replace("hit: 0", "hit:0"))), ["Ht"]); out.missing = "accepted"; } catch (e) { out.missing = e.message; }
try { instrument(Buffer.concat([b, Buffer.from(String.fromCharCode(10) + ANCHORS.Ht + String.fromCharCode(10))]), ["Ht"]); out.ambiguous = "accepted"; } catch (e) { out.ambiguous = e.message; }
try { instrument(b, ["Nope"]); out.undefinedName = "accepted"; } catch (e) { out.undefinedName = e.message; }
console.log("RESULT " + JSON.stringify(out));
`);
  const ra = node([probe, DIST], { MC34_DIST: DIST });
  const ar = JSON.parse((ra.out.match(/^RESULT (.*)$/m) || [, "{}"])[1]);
  expect("N19", "instrumentation", "instrumentation refuses a missing anchor", /anchor for Ht missing/.test(ar.missing), ar.missing || ra.out.slice(-300));
  expect("N20", "instrumentation", "instrumentation refuses an ambiguous anchor and an undefined binding", /ambiguous \(2×\)/.test(ar.ambiguous) && /no anchor defined/.test(ar.undefinedName), JSON.stringify(ar));
  const broken = tmpFile("broken-anchor.js", replaceOnce(BYTES, HT_ANCHOR, HT_ANCHOR.replace("hit: 0", "hit:0")));
  const r = node([path.join(HERE, "test-regression.mjs")], { MC34_DIST: broken });
  expect("N21", "instrumentation", "regression suite on an artifact with a broken instrumentation anchor exits non-zero", r.code !== 0 && /anchor for Ht missing/.test(r.out), last(r.out, /anchor/));
}
// ------------------------------------------------------------------ failing assertions / resources / known issues
{
  const presenceOn = tmpFile("presence-on.js", replaceOnce(BYTES, "var MC31_PRESENCE = !1;", "var MC31_PRESENCE = !0;"));
  let r = node([path.join(HERE, "test-regression.mjs")], { MC34_DIST: presenceOn });
  expect("N22", "assertion", "behaviour change (presence enabled) makes the functional regression fail", r.code === 1 && /FAIL\s+\[C\] PRESENCE-disabled/.test(r.out), last(r.out, /PRESENCE|scenarios PASS/));
  const bl = JSON.parse(fs.readFileSync(path.join(HERE, "resource-baseline.json"), "utf8"));
  const only = (ids, mut) => { const c = structuredClone(bl); c.scenarios = Object.fromEntries(ids.map((k) => [k, c.scenarios[k]])); mut(c); return tmpFile(`baseline-${ids.join("-").replace(/\W/g, "_")}.json`, JSON.stringify(c)); };
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_DIST: presenceOn, MC34_RESOURCE_BASELINE: only(["poll-ping"], () => {}) });
  expect("N23", "resources", "exact contract: presence-enabled ping writes are a FAIL (poll-ping kvWrites exact 0)", r.code === 1 && /kvWrites=(?!0\[)\d[\d.]*\[FAIL vs 0\]/.test(r.out), last(r.out, /poll-ping/));
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_RESOURCE_BASELINE: only(["forum1/28"], (c) => { c.scenarios["forum1/28"].metrics.kvReads[1] = 50; }) });
  expect("N24", "resources", "resource increase above a budget is a FAIL (kvReads 59 > budget 50)", r.code === 1 && /kvReads=59\[FAIL vs 50\]/.test(r.out), last(r.out, /forum1\/28/));
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_RESOURCE_BASELINE: only(["forum1/28"], (c) => { c.scenarios["forum1/28"].metrics.kvWrites[1] = 27; c.scenarios["forum1/28"].metrics.kvReads[1] = 70; }) });
  expect("N25", "resources", "changed characterized count → BASELINE CHANGED — REVIEW REQUIRED (non-zero); lower than budget → IMPROVED", r.code === 1 && /kvWrites=28\[BASELINE CHANGED — REVIEW REQUIRED vs 27\]/.test(r.out) && /kvReads=59\[PASS \(IMPROVED\) vs 70\]/.test(r.out), last(r.out, /forum1\/28/));
  r = node([path.join(HERE, "test-resources.mjs")], { MC34_RESOURCE_BASELINE: path.join(T, "no-baseline.json") });
  expect("N26", "fixture", "missing resource baseline file exits non-zero", r.code !== 0 && /resource baseline file missing/.test(r.out), last(r.out, /missing/));
  const ki = JSON.parse(fs.readFileSync(path.join(HERE, "known-issues.json"), "utf8"));
  const kiOnly = (id, mut) => { const c = structuredClone(ki); c.entries = { [id]: c.entries[id] }; mut(c.entries[id]); return tmpFile(`ki-${id}.json`, JSON.stringify(c)); };
  r = node([path.join(HERE, "test-known-issues.mjs")], { MC34_KNOWN_ISSUES: kiOnly("KI-04", (e) => { e.expected.persisted = 2; }) });
  expect("N27", "known-issues", "unexpected known-issue behaviour → BEHAVIOR CHANGED — REVIEW REQUIRED (non-zero), never PASS", r.code === 1 && /BEHAVIOR CHANGED — REVIEW REQUIRED/.test(r.out) && !/KNOWN ISSUE REPRODUCED\]/.test(r.out.split("\n").find((l) => /KI-04/.test(l)) || ""), last(r.out, /KI-04|review required/));
  r = node([path.join(HERE, "test-known-issues.mjs")], { MC34_KNOWN_ISSUES: path.join(T, "no-registry.json") });
  expect("N28", "fixture", "missing known-issue registry exits non-zero", r.code !== 0 && /registry missing/.test(r.out), last(r.out, /missing/));
}
// ------------------------------------------------------------------ missing fixture + unexpected network
{
  const snap = path.join(T, "snap");
  for (const d of ["mcfitur34", "mcfitur33", "mcfitur31"]) fs.cpSync(path.join(ROOT, "alat-uji", d), path.join(snap, "alat-uji", d), { recursive: true, filter: (s) => !/[\\/]work([\\/]|$)/.test(path.relative(path.join(ROOT, "alat-uji", d), s)) });
  fs.rmSync(path.join(snap, "alat-uji", "mcfitur33", "fixtures.mjs"));
  const r = node([path.join(snap, "alat-uji", "mcfitur34", "test-regression.mjs")], { MC34_DIST: DIST }, snap);
  expect("N29", "fixture", "missing MCFITUR-33 fixture module makes the suite fail (no fallback)", r.code !== 0 && /fixtures\.mjs/.test(r.out) && /ERR_MODULE_NOT_FOUND|Cannot find module/.test(r.out), last(r.out, /fixtures/));
  const probe = tmpFile("probe-net.mjs", `
import { loadArtifact, scenario, members, projSeed } from ${JSON.stringify(pathToFileURL(path.join(HERE, "lib.mjs")).href)};
const A = await loadArtifact(); const ms = members(2);
const r = await scenario("net", ms, projSeed(ms), async () => { try { await fetch("https://unexpected.example.invalid/x"); } catch {} }, { mod: A.mod });
console.log("RESULT " + JSON.stringify({ ok: r.ok, unexpected: r.metrics.unexpectedNetwork, failed: r.checks.filter((c) => !c.ok).map((c) => c.label) }));
`);
  const rn = node([probe], { MC34_DIST: DIST });
  const res = JSON.parse((rn.out.match(/^RESULT (.*)$/m) || [, "{}"])[1]);
  expect("N30", "network", "unexpected network access fails the scenario even when the caller swallows the error", res.ok === false && res.unexpected === 1 && res.failed?.some((l) => /unexpected network/.test(l)), JSON.stringify(res));
}
} // RUN_ORIGINAL
// ------------------------------------------------------------------ gzip OS-byte compatibility adapter (A01–A13)
// Synthetic gzip fixtures and temporary copies of the historical build inputs only. "Simulated Unix" = a test-only preload
// that sets the OS byte of every gzipSync result to 3, as zlib does on Linux; it is NOT a Linux runtime.
if (RUN_ADAPTER) {
console.log("\n-- gzip OS-byte compatibility adapter");
  const throwsAdapter = (f, re) => { try { f(); return "accepted"; } catch (e) { return /^\[mc34 gzip-os-adapter\]/.test(e.message) && re.test(e.message) ? true : e.message; } };
  const text = Buffer.from(Array.from({ length: 3000 }, (_, i) => `line ${i} ${"abcdefghij".slice(0, i % 10)} ${i * 7919 % 1000}`).join("\n"));
  const native = zlib.gzipSync(text, { level: 9 });
  const withOs = (gz, os) => { const b = Buffer.from(gz); b[9] = os; return b; };
  const gz3 = withOs(native, 3), gz10 = withOs(native, 10);
  const r3 = normalizeHistoricalGzip(gz3, text), r10 = normalizeHistoricalGzip(gz10, text);
  expect("A01", "gzip-adapter", "valid OS 3 header is normalized to OS 10", r3.normalized && r3.originalOs === 3 && r3.buffer[9] === 10 && r3.buffer.equals(gz10), JSON.stringify({ normalized: r3.normalized, os: r3.buffer[9] }));
  expect("A02", "gzip-adapter", "valid OS 10 header stays byte-identical (not reported as a modification)", !r10.normalized && r10.buffer.equals(gz10), JSON.stringify({ normalized: r10.normalized }));
  const osRes = [0, 7, 11, 255].map((os) => throwsAdapter(() => normalizeHistoricalGzip(withOs(native, os), text), /unexpected gzip OS byte/));
  expect("A03", "gzip-adapter", "unexpected OS values (0, 7, 11, 255) are rejected", osRes.every((x) => x === true), JSON.stringify(osRes));
  const hdrMut = { magic: [1, 0x8c], method: [2, 7], flags: [3, 0x08], mtime: [4, 1], xfl: [8, 4] };
  const hdrRes = Object.fromEntries(Object.entries(hdrMut).map(([k, [i, v]]) => { const b = Buffer.from(gz3); b[i] = v; return [k, throwsAdapter(() => normalizeHistoricalGzip(b, text), /unexpected gzip header/)]; }));
  expect("A04", "gzip-adapter", "unexpected header metadata (magic, method, flags, mtime, XFL) is rejected", Object.values(hdrRes).every((x) => x === true), JSON.stringify(hdrRes));
  const crcBad = Buffer.from(gz3); crcBad[crcBad.length - 5] ^= 0xff;
  const badRes = { truncated: throwsAdapter(() => normalizeHistoricalGzip(gz3.subarray(0, gz3.length - 4), text), /invalid or truncated|trailer/), short: throwsAdapter(() => normalizeHistoricalGzip(gz3.subarray(0, 12)), /truncated/), crc: throwsAdapter(() => normalizeHistoricalGzip(crcBad, text), /invalid or truncated/), notBuffer: throwsAdapter(() => normalizeHistoricalGzip("H4sI"), /not a Buffer/), wrongInput: throwsAdapter(() => normalizeHistoricalGzip(gz3, Buffer.from("other")), /differs from the compression input/) };
  expect("A05", "gzip-adapter", "invalid, truncated or corrupted gzip data (and a mismatching input) is rejected", Object.values(badRes).every((x) => x === true), JSON.stringify(badRes));
  const changed = []; for (let i = 0; i < gz3.length; i++) if (gz3[i] !== r3.buffer[i]) changed.push(i);
  expect("A06", "gzip-adapter", "only the OS byte (offset 9) changes", r3.buffer.length === gz3.length && changed.length === 1 && changed[0] === 9, JSON.stringify(changed));
  expect("A07", "gzip-adapter", "compressed payload, CRC and size trailer stay identical", r3.buffer.subarray(10).equals(gz3.subarray(10)) && r3.buffer.subarray(0, 9).equals(gz3.subarray(0, 9)), `${gz3.length} bytes`);
  expect("A08", "gzip-adapter", "decompressed content stays identical", zlib.gunzipSync(r3.buffer).equals(text) && zlib.gunzipSync(gz3).equals(text), `${text.length} bytes`);

  // child processes: simulated-Unix preload (test-only) + the adapter, historical inputs copied to a temp workspace
  const SIM = pathToFileURL(tmpFile("sim-unix-gzip.mjs", `import zlib from "node:zlib";\nconst real = zlib.gzipSync;\nzlib.gzipSync = function simulatedUnixGzip(b, o) { const out = real.apply(this, arguments); if (out[9] === 10) out[9] = 3; return out; };\n`)).href;
  const SIM_PAYLOAD = pathToFileURL(tmpFile("sim-unix-other-payload.mjs", `import zlib from "node:zlib";\nconst real = zlib.gzipSync;\nzlib.gzipSync = function otherPayloadGzip(b, o) { const out = real.call(this, b, { ...o, memLevel: 9, windowBits: 14 }); out[9] = 3; return out; };\n`)).href;
  const WS = path.join(T, "hist-ws");
  for (const f of ["worker-v2-MCFITUR-30.js", "alat-uji/mcfitur31/build.js", "alat-uji/mcfitur31/t3-client.patch.txt", "alat-uji/mcfitur31/t4-client.patch.txt", "alat-uji/mcfitur31/t5-client.patch.txt"]) { fs.mkdirSync(path.dirname(path.join(WS, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(WS, f)); }
  const buildProbe = tmpFile("probe-hist-build.cjs", `
const path = require("path"); const B = require(${JSON.stringify(path.join(WS, "alat-uji", "mcfitur31", "build.js"))});
const out = (n) => path.join(${JSON.stringify(WS)}, "out", n + ".js"); const res = {};
for (const v of process.argv.slice(2)) { const o = v === "default" ? undefined : { [v]: true }; try { const r = B.build(B.SRC, out(v), o); res[v] = { sha256: r.sha256, bytes: r.bytes }; } catch (e) { res[v] = { error: e.message }; } }
console.log("RESULT " + JSON.stringify(res));
`);
  const runProbe = (name, imports, args, extraEnv = {}) => {
    const env = imports.includes(GZIP_ADAPTER) ? gzEnv(name) : {};
    const rr = node([...imports.flatMap((u) => ["--import", u]), ...args], { ...env, ...extraEnv });
    return { code: rr.code, out: rr.out, res: JSON.parse((rr.out.match(/^RESULT (.*)$/m) || [, "{}"])[1]), log: env.MC34_GZIP_LOG ? readGzipLog(env.MC34_GZIP_LOG) : [] };
  };

  // A09: unrelated gzip operations — a direct call and a writeBlob in a module that is not the pinned build.js
  const fake = tmpFile("fake/alat-uji/mcfitur31/build.js", `const zlib = require("zlib");\nfunction writeBlob(t) { return zlib.gzipSync(Buffer.from(t), { level: 9 }); }\nmodule.exports = { writeBlob };\n`);
  const unrel = tmpFile("probe-unrelated.cjs", `const zlib = require("zlib"); const F = require(${JSON.stringify(fake)});\nconsole.log("RESULT " + JSON.stringify({ direct: zlib.gzipSync(Buffer.from("x".repeat(100)), { level: 9 })[9], fakeWriteBlob: F.writeBlob("y".repeat(100))[9] }));\n`);
  const u = runProbe("A09", [SIM, GZIP_ADAPTER], [unrel]);
  const uEv = u.log.filter((e) => e.event === "passthrough");
  expect("A09", "gzip-adapter", "unrelated gzip operations are not normalized (direct call, writeBlob in an unpinned module)", u.code === 0 && u.res.direct === 3 && u.res.fakeWriteBlob === 3 && !u.log.some((e) => e.event === "historical-gzip") && uEv.length === 2 && uEv.some((e) => /unpinned/.test(e.reason)), JSON.stringify({ res: u.res, passthrough: uEv.map((e) => e.reason) }));

  // A10: missing / ineffective integration
  const noLog = node(["--import", GZIP_ADAPTER, "-e", "1"], { MC34_GZIP_LOG: "", MC34_GZIP_CONTEXT: "negative:A10" });
  const ev = { event: "historical-gzip", runId: "R", buildModuleSha256: "761a78f980a0254300ce09f7be4c6666689d546571304614956d7ed7fb33e99c", originalOs: 3, resultOs: 10, normalized: true, originalSha256: "a", normalizedSha256: "b" };
  const chk = {
    notInstalled: verifyGzipProvenance([], { expected: 1 }).errs.some((e) => /not installed/.test(e)),
    ineffective: verifyGzipProvenance([{ event: "installed" }], { expected: 1 }).errs.some((e) => /: 0, expected 1/.test(e)),
    otherRun: verifyGzipProvenance([{ event: "installed" }, ev], { expected: 1, runId: "S" }).errs.some((e) => /another run/.test(e)),
    inconsistent: verifyGzipProvenance([{ event: "installed" }, { ...ev, normalized: false }], { expected: 1, runId: "R" }).errs.length > 0,
    noLogEnv: noLog.code !== 0 && /MC34_GZIP_LOG is not set/.test(noLog.out),
  };
  const nb = runProbe("A10", [SIM], [buildProbe, "noT2b"]);
  expect("A10", "gzip-adapter", "missing or ineffective adapter integration is detected (and without it a Unix header breaks the T5 pin)", Object.values(chk).every(Boolean) && nb.res.noT2b?.sha256 && !nb.res.noT2b.sha256.startsWith("52c357dc"), JSON.stringify({ ...chk, withoutAdapterT5: nb.res.noT2b?.sha256?.slice(0, 12) }));

  // A11: duplicate installation (two module instances + NODE_OPTIONS) creates no nested wrapper
  const dupProbe = tmpFile("probe-dup.cjs", `const zlib = require("zlib"); const m = zlib.gzipSync[Symbol.for("mc34.gzipOsAdapter")];\nzlib.gzipSync(Buffer.from("z"), { level: 9 });\nconsole.log("RESULT " + JSON.stringify({ wrapped: !!m, originalIsWrapper: !!(m && m.original[Symbol.for("mc34.gzipOsAdapter")]) }));\n`);
  const d = runProbe("A11", [GZIP_ADAPTER, GZIP_ADAPTER + "&second"], [dupProbe], { NODE_OPTIONS: "--import=" + GZIP_ADAPTER + "&third" });
  const dc = (k) => d.log.filter((e) => e.event === k).length;
  expect("A11", "gzip-adapter", "duplicate adapter installation does not create nested wrappers", d.code === 0 && d.res.wrapped && d.res.originalIsWrapper === false && dc("installed") === 1 && dc("already-installed") === 2 && dc("passthrough") === 1, JSON.stringify({ res: d.res, installed: dc("installed"), already: dc("already-installed"), calls: dc("passthrough") }));

  // A12: a genuine payload difference is not concealed
  const otherPayload = withOs(zlib.gzipSync(text, { level: 9, memLevel: 9, windowBits: 14 }), 3);
  const rOther = normalizeHistoricalGzip(otherPayload, text);
  const flipped = Buffer.from(gz3); flipped[40] ^= 0x01;
  const pd = runProbe("A12", [SIM_PAYLOAD, GZIP_ADAPTER], [buildProbe, "default"]);
  const pEv = pd.log.filter((e) => e.event === "historical-gzip");
  const canonSha = BASELINE.sha256; // fixed constant (Track H never reads the working-tree src/legacy/)
  const a12 = { syntheticDiffers: !rOther.buffer.equals(gz10) && rOther.buffer.subarray(0, 10).equals(gz10.subarray(0, 10)), corruptedRejected: throwsAdapter(() => normalizeHistoricalGzip(flipped, text), /invalid or truncated|differs/) === true, buildSha: pd.res.default?.sha256?.slice(0, 12), buildStillDiffers: !!pd.res.default?.sha256 && pd.res.default.sha256 !== canonSha, normalizedEvents: pEv.filter((e) => e.normalized).length };
  expect("A12", "gzip-adapter", "a genuine compressed-payload difference is not concealed by the OS-byte normalization", a12.syntheticDiffers && a12.corruptedRejected && a12.buildStillDiffers && a12.normalizedEvents === 1, JSON.stringify(a12));

  // A13: simulated Unix header end-to-end on copies of the real historical build inputs (default, T5, T2b)
  const t2c = fs.readFileSync(path.join(ROOT, "alat-uji", "mcfitur31", "test-t2c.mjs"), "utf8"); // pinned variant hashes, read from the unchanged suite
  const PIN = { default: canonSha, noT2b: (t2c.match(/T5: "([0-9a-f]{64})"/) || [])[1], noT2c: (t2c.match(/T2b: "([0-9a-f]{64})"/) || [])[1] };
  const HOSTED_DEFAULT = "6879bd610a0fd70dbbb4649307e7b6d3642c7fdf81a408071d2800f4310fc47d"; // GitHub-hosted Linux build.js output (first CI run, owner-provided)
  const withA = runProbe("A13", [SIM, GZIP_ADAPTER], [buildProbe, "default", "noT2b", "noT2c"]);
  const without = runProbe("A13-off", [SIM], [buildProbe, "default"]);
  const hEv = withA.log.filter((e) => e.event === "historical-gzip");
  const a13 = Object.fromEntries(Object.keys(PIN).map((k) => [k, withA.res[k]?.sha256?.slice(0, 12)]));
  expect("A13", "gzip-adapter", "simulated Unix header: adapter restores canonical 6ef74713…, T5 52c357dc…, T2b b68a05af…; without it the default build equals the hosted 6879bd61…",
    PIN.noT2b && PIN.noT2c && Object.keys(PIN).every((k) => withA.res[k]?.sha256 === PIN[k]) && hEv.length === 3 && hEv.every((e) => e.originalOs === 3 && e.normalized) && without.res.default?.sha256 === HOSTED_DEFAULT,
    JSON.stringify({ withAdapter: a13, withoutAdapter: without.res.default?.sha256?.slice(0, 12), events: hEv.length }));
}

const orig = cases.filter((c) => c.id.startsWith("N")), adapter = cases.filter((c) => c.id.startsWith("A"));
const failed = cases.filter((c) => !c.ok);
const summary = { only: ONLY, cases: orig.length, passed: orig.filter((c) => c.ok).length, failed: orig.filter((c) => !c.ok).length, adapterCases: adapter.length, adapterPassed: adapter.filter((c) => c.ok).length, adapterFailed: adapter.filter((c) => !c.ok).length };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
const RESULT = ONLY === "all" ? "negative-results.json" : `negative-results-${ONLY}.json`;
fs.writeFileSync(path.join(HERE, "work", RESULT), JSON.stringify({ runId: process.env.MC34_RUN_ID || "standalone-" + process.pid, wallClock: new Date().toISOString(), suite: "test-negative", summary, elapsedMs: Math.round(performance.now() - t0), cases }, null, 1));
console.log(`\n${summary.passed}/${summary.cases} original negative-path cases behave as required (each manipulated input was rejected); gzip adapter ${summary.adapterPassed}/${summary.adapterCases} → alat-uji/mcfitur34/work/${RESULT}`);
process.exit(failed.length ? 1 : 0);
