// T7B.2 — local development smoke (LOCAL ONLY; separate from verify-all, D5).
// Phase 1 (below, unchanged checks): network isolation proof on the probe-mode configuration.
// Phase 2 (end of file, reported separately): the application on isolated instances (A*) and reset safety (R*).
//
// usage (from alat-uji/local-dev):   node smoke.mjs        (npm run smoke)
//
// Prints one line per check (PASS / FAIL / NOT VERIFIED):
//   P*  artifact preparation (temporary fixtures in the OS temp dir; the real dist/ and src/ are only read)
//   S*  static local-runtime compatibility analysis (installed esbuild parser)
//   C*  runtime configuration validation (fail-closed startup) and the pure destination policy
//   N*  network isolation (synthetic probe entry Worker, NOT the application), with loopback canaries and positive controls
//   T1  control: the original plain-function outboundService does not intercept connect() (why D9 exists)
//   E*  independent evidence: Node-side socket/DNS hooks, OS view of the runtime's sockets, registry and metadata files
//   G1  protected inputs unchanged
// Only synthetic .test / .invalid names, TEST-NET addresses and loopback canaries are used. Nothing is sent to a real
// service on purpose; no firewall or OS setting is changed. Results: .build/smoke.json. Exit code 1 on any FAIL.
import net from "node:net";
import http from "node:http";
import dns from "node:dns";
import os from "node:os";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

// ---------------------------------------------------------------- E0: Node-side egress hooks (installed before Miniflare loads)
const LOOPBACK = (h) => /^(127\.\d+\.\d+\.\d+|::1|::ffff:127\.\d+\.\d+\.\d+|localhost)$/i.test(String(h || ""));
const nodeEgress = [];
{
  const realConnect = net.Socket.prototype.connect;
  net.Socket.prototype.connect = function (...args) {
    const o = Array.isArray(args[0]) ? args[0][0] : args[0];
    let host = "localhost";
    if (o && typeof o === "object") host = o.path ? "pipe" : o.host || "localhost";
    else if (typeof o === "string" && isNaN(Number(o))) host = "pipe";
    else if (typeof args[1] === "string") host = args[1];
    if (host !== "pipe" && !LOOPBACK(host)) nodeEgress.push({ via: "socket", host: String(host).slice(0, 80) });
    return realConnect.apply(this, args);
  };
  const realLookup = dns.lookup;
  dns.lookup = function (host, ...rest) {
    if (!LOOPBACK(host)) nodeEgress.push({ via: "dns", host: String(host).slice(0, 80) });
    return realLookup.call(this, host, ...rest);
  };
  const realPLookup = dns.promises.lookup;
  dns.promises.lookup = function (host, ...rest) {
    if (!LOOPBACK(host)) nodeEgress.push({ via: "dns", host: String(host).slice(0, 80) });
    return realPLookup.call(this, host, ...rest);
  };
}

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const results = [];
const record = (id, status, label, info = "") => {
  results.push({ id, status, label, info });
  console.log(`${status.padEnd(13)} ${id.padEnd(4)} ${label}${info ? "  — " + info : ""}`);
};
const check = (id, cond, label, info = "") => record(id, cond ? "PASS" : "FAIL", label, info);
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const shaFile = (f) => sha(fs.readFileSync(f));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const P = await import("./prepare.mjs");
const D = await import("./dev.mjs");
const { PHASE1_MOCKS } = await import("./mocks.mjs");
const requireLocal = createRequire(path.join(HERE, "package.json"));
const ver = (p) => requireLocal(p + "/package.json").version;
const { Miniflare, Log, LogLevel, convertV4MiniflareOptions, resolveDevRegistryPath } = requireLocal("miniflare");
const versions = { wrangler: ver("wrangler"), miniflare: ver("miniflare"), workerd: ver("workerd"), esbuild: ver("esbuild") };
console.log(`local-dev smoke — Phase 1 (Node ${process.version}, ${process.platform}; ${Object.entries(versions).map(([k, v]) => k + " " + v).join(", ")})`);

const PROTECTED = ["dist/worker.js", "dist/worker.js.provenance.json", "src/legacy/manifest.json", "worker-v2-MCFITUR-31.js", "worker-v2-MCFITUR-30.js"];
const protectedSnapshot = () => Object.fromEntries(PROTECTED.map((f) => [f, fs.existsSync(path.join(ROOT, f)) ? shaFile(path.join(ROOT, f)) : null]));
const sourceDir = path.join(ROOT, "src");
const sourceSnapshot = () => JSON.stringify(fs.readdirSync(sourceDir, { recursive: true, withFileTypes: true })
  .filter((entry) => !entry.isDirectory())
  .map(({ parentPath, name }) => path.join(parentPath, name))
  .sort()
  .map((file) => [path.relative(sourceDir, file), shaFile(file)]));
const protectedBefore = protectedSnapshot(), sourceBefore = sourceSnapshot();

// ---------------------------------------------------------------- P: artifact preparation
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mc-local-dev-smoke-"));
function fixture(name) {
  const root = path.join(TMP, name);
  fs.mkdirSync(path.join(root, "dist"), { recursive: true });
  fs.cpSync(sourceDir, path.join(root, "src"), { recursive: true });
  for (const f of ["worker.js", "worker.js.provenance.json"]) fs.copyFileSync(path.join(ROOT, "dist", f), path.join(root, "dist", f));
  return { root, outDir: path.join(root, "out"), dist: path.join(root, "dist", "worker.js"), prov: path.join(root, "dist", "worker.js.provenance.json") };
}
const prepared = (F) => fs.existsSync(path.join(F.outDir, P.PREPARED_NAME)) || fs.existsSync(path.join(F.outDir, P.RECORD_NAME));
async function refused(id, label, F, mutate, re, extra = {}) {
  mutate(F);
  try {
    await P.prepare({ root: F.root, outDir: F.outDir, ...extra });
    check(id, false, label, "prepare accepted it");
  } catch (e) {
    const msg = (e.errors || [e.message]).join(" | ");
    check(id, re.test(msg) && !prepared(F) && !(e instanceof TypeError), label, prepared(F) ? "a prepared artifact survived" : msg.slice(0, 100));
  }
}
const editJson = (f, fn) => { const j = JSON.parse(fs.readFileSync(f, "utf8")); fn(j); fs.writeFileSync(f, JSON.stringify(j)); };
{
  const F = fixture("valid");
  const r = await P.prepare({ root: F.root, outDir: F.outDir });
  const copy = fs.readFileSync(path.join(F.outDir, P.PREPARED_NAME));
  check("P1", r.artifact.sha256 === shaFile(F.dist) && copy.equals(fs.readFileSync(F.dist)), "valid fixture prepared; copy byte-identical", `${r.artifact.bytes} bytes`);
  let ok = true;
  try { P.loadPrepared({ root: F.root, outDir: F.outDir }); } catch { ok = false; }
  check("P2", ok, "launcher accepts the fresh preparation record");
}
await refused("P3", "inactive source-of-truth policy refused", fixture("inactive"), () => {}, /policy is not active/, { policy: { active: false } });
await refused("P4", "missing dist/worker.js refused", fixture("nodist"), (F) => fs.rmSync(F.dist), /dist\/worker\.js is missing/);
await refused("P5", "missing provenance refused", fixture("noprov"), (F) => fs.rmSync(F.prov), /provenance record missing/);
await refused("P6", "malformed provenance JSON refused", fixture("badjson"), (F) => fs.writeFileSync(F.prov, "{ not json"), /unreadable/);
await refused("P7", "provenance that is not an object refused", fixture("null"), (F) => fs.writeFileSync(F.prov, "null"), /not an object/);
await refused("P8", "wrong provenance format refused", fixture("format"), (F) => editJson(F.prov, (j) => { j.format = "x/1"; }), /provenance format/);
await refused("P9", "provenance sha256/size of other bytes refused", fixture("provsha"), (F) => editJson(F.prov, (j) => { j.artifact.bytes += 1; }), /stale or substituted/);
await refused("P10", "substituted artifact (extra byte) refused", fixture("subst"), (F) => fs.appendFileSync(F.dist, "\n"), /stale or substituted/);
await refused("P11", "substituted artifact (same size, one byte changed) refused", fixture("flip"), (F) => { const b = fs.readFileSync(F.dist); b[100] ^= 1; fs.writeFileSync(F.dist, b); }, /stale or substituted/);
await refused("P12", "stale source (fragment changed after build) refused", fixture("stale"), (F) => fs.appendFileSync(path.join(F.root, "src", "legacy", "36-export.js"), "\n"), /fragment digest/);
await refused("P13", "stale manifest refused", fixture("manifest"), (F) => fs.appendFileSync(path.join(F.root, "src", "legacy", "manifest.json"), " "), /manifest digest/);
await refused("P14", "wrong lineage refused", fixture("lineage"), (F) => editJson(F.prov, (j) => { j.lineage.base = "MCFITUR-30"; }), /lineage/);
{
  const F = fixture("leftover");
  await P.prepare({ root: F.root, outDir: F.outDir });
  await refused("P15", "failed preparation removes the previously prepared artifact", F, (G) => fs.appendFileSync(G.dist, "x"), /stale or substituted/);
  let threw = false;
  try { P.loadPrepared({ root: F.root, outDir: F.outDir }); } catch { threw = true; }
  check("P16", threw, "launcher refuses to start after a failed preparation");
}
{
  const F = fixture("tamper");
  await P.prepare({ root: F.root, outDir: F.outDir });
  fs.appendFileSync(path.join(F.outDir, P.PREPARED_NAME), " ");
  let msg = "";
  try { P.loadPrepared({ root: F.root, outDir: F.outDir }); } catch (e) { msg = e.message; }
  check("P17", /does not match its preparation record/.test(msg), "launcher refuses a tampered prepared copy");
  const G = fixture("rebuilt");
  await P.prepare({ root: G.root, outDir: G.outDir });
  fs.appendFileSync(G.dist, " ");
  msg = "";
  try { P.loadPrepared({ root: G.root, outDir: G.outDir }); } catch (e) { msg = e.message; }
  check("P18", /not the current dist\/worker\.js/.test(msg), "launcher refuses a preparation older than dist/worker.js");
}
{
  const real = await P.prepare();
  const copy = fs.readFileSync(path.join(P.BUILD_DIR, P.PREPARED_NAME));
  check("P19", copy.equals(fs.readFileSync(path.join(ROOT, "dist", "worker.js"))) && real.artifact.sha256 === protectedBefore["dist/worker.js"], "real dist/worker.js prepared byte-identically into .build/", `sha256 ${real.artifact.sha256}, ${real.artifact.bytes} bytes`);
}

// ---------------------------------------------------------------- S: static compatibility analysis
const S = [
  ["S1", "current artifact: single import-free module with a default export", fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8"), true],
  ["S2", "import statement refused", 'import { connect } from "cloudflare:sockets"; export default {}', false],
  ["S3", "literal dynamic import refused", 'export default { f() { return import("cloudflare:sockets") } }', false],
  ["S4", "computed dynamic import refused", "export default { f(x) { return import(x) } }", false],
  ["S5", "export-from refused", 'export * from "cloudflare:sockets"; export default {}', false],
  ["S6", "require() refused", 'const r = require("x"); export default {}', false],
  ["S7", "import text inside strings/comments is not a false positive", 'const s = "import x from \'cloudflare:sockets\'; import(y)"; /* import("z") */ export default {}', true],
  ["S8", "missing default export refused", "export const a = 1;", false],
  ["S9", "syntax error refused", "export default {", false],
];
for (const [id, label, code, expectOk] of S) {
  const errs = await P.analyzeModule(code);
  check(id, expectOk ? errs.length === 0 : errs.length > 0, label, errs[0] ? errs[0].slice(0, 90) : "");
}

// ---------------------------------------------------------------- C: runtime configuration (fail closed) + policy
const events = [];
const onEvent = (e) => events.push(e);
const tokens = { probeToken: D.newToken(), reportToken: D.newToken(), selfTestToken: D.newToken() };
const handlers = () => ({ policyHandler: D.createPolicyHandler({ reportToken: tokens.reportToken, onEvent }), guardOutbound: D.createGuardOutboundDeny(onEvent) });
const throwsWith = (fn, re) => { try { fn(); return false; } catch (e) { return re.test(e.message); } };
check("C1", throwsWith(() => D.buildRuntimeOptions({ port: 0, ...tokens, guardOutbound: handlers().guardOutbound }), /policy handler is required/), "missing policy handler prevents startup");
check("C2", throwsWith(() => D.buildRuntimeOptions({ port: 0, ...tokens, policyHandler: handlers().policyHandler }), /deny-all outbound/), "missing guard outbound handler prevents startup");
check("C3", throwsWith(() => D.buildRuntimeOptions({ port: 0, ...handlers(), ...tokens, probeToken: "short" }), /too short/), "weak per-run token prevents startup");
check("C4", D.assertRuntimeOptions(D.buildRuntimeOptions({ port: 0, ...tokens, ...handlers() })) === true, "approved configuration validates", `compatibilityDate ${D.LOCAL_COMPATIBILITY_DATE}, no flags`);
const tampered = [
  ["C5", "entry outbound removed", (o) => { delete o.workers[0].dev.outboundService; }, /must be the Network Guard Worker/],
  ["C6", "entry outbound = plain function (original design)", (o) => { o.workers[0].dev.outboundService = { type: "fetcher", handler: async () => new Response("x") }; }, /must be the Network Guard Worker/],
  ["C7", "guard deny-all outbound removed", (o) => { delete o.workers[1].dev.outboundService; }, /own deny-all/],
  ["C8", "guard POLICY binding removed", (o) => { delete o.workers[1].config.env.POLICY; }, /POLICY handler/],
  ["C9", "host 0.0.0.0", (o) => { o.host = "0.0.0.0"; }, /loopback/],
  ["C10", "cf metadata fetch enabled", (o) => { o.cf = true; }, /cf must be false/],
  ["C11", "dev registry enabled", (o) => { o.enableDevRegistry = true; }, /registry must be disabled/],
  ["C12", "worker registration enabled", (o) => { o.workers[1].dev.unsafeRegisterWorker = true; }, /dev registry/],
  ["C13", "remote proxy", (o) => { o.workers[0].dev.remoteProxyConnectionString = "x"; }, /remote/],
  ["C14", "cron trigger", (o) => { o.workers[0].config.triggers = { crons: ["0 * * * *"] }; }, /cron/],
  ["C15", "nodejs_compat flag", (o) => { o.workers[0].config.compatibilityFlags = ["nodejs_compat"]; }, /compatibility flags/],
  ["C16", "production-style KV namespace id", (o) => { o.workers[0].config.env.MC_KV = { type: "kv", id: "0123456789abcdef0123456789abcdef" }; }, /production-style/],
  ["C17", "production secret binding name", (o) => { o.workers[0].config.env.NOTION_TOKEN = { type: "text", value: "x" }; }, /production binding/],
  ["C18", "service binding on the entry Worker", (o) => { o.workers[0].config.env.NET = { type: "fetcher", handler: async () => new Response("x") }; }, /service binding/],
  ["C19", "telemetry enabled", (o) => { o.telemetry = { enabled: true }; }, /telemetry/],
];
for (const [id, label, mutate, re] of tampered) {
  const o = D.buildRuntimeOptions({ port: 0, ...tokens, ...handlers() });
  mutate(o);
  check(id, throwsWith(() => D.assertRuntimeOptions(o), re), `unsafe configuration refused: ${label}`);
}
const U = [
  ["https://mock-ok.local-dev.test/x?y=1", true, "synthetic mock"], ["https://MOCK-OK.local-dev.test/", true, "synthetic mock"],
  ["https://mock-ok.local-dev.test:443/", true, "synthetic mock"], ["https://mock-ok.local-dev.test.evil.test/", false, "unknown destination"],
  ["https://xmock-ok.local-dev.test/", false, "unknown destination"], ["https://mock-ok.local-dev.test./", false, "trailing dot host"],
  ["https://mоck-ok.local-dev.test/", false, "unknown destination"], ["https://user:pw@mock-ok.local-dev.test/", false, "credentials in URL"],
  ["https://mock-ok.local-dev.test:8443/", false, "unapproved port"], ["http://mock-ok.local-dev.test/", false, "unsupported protocol"],
  ["ftp://mock-ok.local-dev.test/", false, "unsupported protocol"], ["https://127.0.0.1/", false, "IP literal"],
  ["https://2130706433/", false, "IP literal"], ["https://0x7f.1/", false, "IP literal"], ["https://[::1]/", false, "IP literal"],
  ["https://192.0.2.1/", false, "IP literal"], ["https://constructor/", false, "unknown destination"], ["https://__proto__/", false, "unknown destination"],
  ["not a url", false, "malformed URL"], ["", false, "malformed URL"],
];
const uBad = U.filter(([u, allow, reason]) => { const v = D.evaluateDestination(u, PHASE1_MOCKS); return v.allow !== allow || v.reason !== reason; });
check("C20", uBad.length === 0, "destination policy: exact host match, https only, default port, no IP literals / credentials / lookalikes / malformed URLs", uBad.length ? "mismatch: " + uBad.map((x) => JSON.stringify(x[0])).join(", ") : `${U.length} cases`);

// ---------------------------------------------------------------- N: runtime isolation
const regPath = (() => { try { return resolveDevRegistryPath(); } catch { return null; } })();
const listDir = (d) => { try { return fs.readdirSync(d).sort(); } catch { return null; } };
const regBefore = regPath ? listDir(regPath) : null;
const cfCaches = [...new Set([HERE, process.cwd()].flatMap((b) => [path.join(b, "node_modules", ".mf", "cf.json"), path.join(b, ".wrangler", "cache", "cf.json")]))];
const cfBefore = cfCaches.map((f) => fs.existsSync(f));
const canaries = await D.startCanaries();
const ps = (cmd) => execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", cmd], { encoding: "utf8", timeout: 60000 });
const workerdPids = () => {
  if (process.platform !== "win32") return null;
  try { return ps(`Get-CimInstance Win32_Process -Filter "ParentProcessId=${process.pid} AND Name='workerd.exe'" | ForEach-Object { $_.ProcessId }`).split(/\s+/).filter(Boolean).map(Number); } catch { return null; }
};
const osSockets = (pids) => {
  if (!pids || !pids.length) return null;
  try {
    const out = ps(`@(Get-NetTCPConnection -OwningProcess ${pids.join(",")} -ErrorAction SilentlyContinue | ForEach-Object { [pscustomobject]@{ s = [string]$_.State; l = [string]$_.LocalAddress; r = [string]$_.RemoteAddress } }) | ConvertTo-Json -Compress`).trim();
    if (!out) return [];
    const j = JSON.parse(out);
    return Array.isArray(j) ? j : [j];
  } catch { return null; }
};
const isLoop = (a) => /^(127\.|::1$|::ffff:127\.)/.test(a);
const isWild = (a) => a === "0.0.0.0" || a === "::";

let mf, url;
try {
  ({ mf, url } = await D.startRuntime(D.buildRuntimeOptions({ port: 0, ...tokens, ...handlers(), info: { sha256: protectedBefore["dist/worker.js"], bytes: 0 } })));
  check("N0", url.hostname === "127.0.0.1", "installed Miniflare/workerd runtime starts (probe mode: synthetic probe entry, application handlers never called)", `bound to ${url.hostname}`);
  const pr = (q, h) => D.probe(mf, url, tokens.probeToken, q, h);
  const fetchP = (u) => pr("/__dev/probe/fetch?u=" + encodeURIComponent(u));
  const connectP = (t) => pr("/__dev/probe/connect?t=" + encodeURIComponent(t));
  const evCount = (kind, host) => events.filter((e) => e.kind === kind && (!host || e.host === host)).length;
  const canary = `127.0.0.1:${canaries.tcpPort}`, httpCanary = `http://127.0.0.1:${canaries.httpPort}/`;

  await new Promise((resolve) => { const s = net.connect(canaries.tcpPort, "127.0.0.1", () => { s.end(); resolve(); }); s.on("error", resolve); });
  await fetch(httpCanary).then((r) => r.text()).catch(() => {});
  await sleep(200);
  check("N1", canaries.hits.tcp === 1 && canaries.hits.http === 1, "positive control: TCP and HTTP loopback canaries are reachable directly from Node");
  canaries.hits.tcp = 0;
  canaries.hits.http = 0;

  let res = await mf.dispatchFetch(new URL("/__dev/status", url));
  check("N2", res.status === 503, "entry gate stays closed before the isolation preflight", `status ${res.status}`);
  await res.text();
  res = await mf.dispatchFetch(new URL("/__dev/probe/env", url));
  check("N3", res.status === 403, "probe routes require the per-run token", `status ${res.status}`);
  await res.text();
  const rawHost = await new Promise((resolve) => {
    http.get({ host: "127.0.0.1", port: Number(url.port), path: "/__dev/status", headers: { host: "evil.test" }, agent: false }, (x) => { x.resume(); resolve(x.statusCode); }).on("error", (e) => resolve(e.code));
  });
  check("N4", rawHost === 403, "non-loopback Host header refused on the real socket (DNS rebinding defense)", `status ${rawHost}`);

  let r = await fetchP("https://mock-ok.local-dev.test/");
  check("N5", r.ok && r.status === 200 && r.mock && r.body === "mock-ok" && evCount("mocked", "mock-ok.local-dev.test") === 1, "allowed synthetic destination answered only by its mock");
  r = await fetchP("https://unknown.local-dev.test/");
  check("N6", r.status === 403 && r.guard === "denied" && evCount("denied", "unknown.local-dev.test") === 1, "unknown destination denied by the guard");
  r = await fetchP(httpCanary);
  check("N7", r.status === 403 && r.guard === "denied" && canaries.hits.http === 0, "HTTP to the loopback canary denied; canary not reached");
  const ips = await Promise.all(["https://192.0.2.1/", `http://[::1]:${canaries.httpPort}/`, `https://2130706433:${canaries.httpPort}/`].map(fetchP));
  check("N8", ips.every((x) => x.status === 403 && x.guard === "denied") && canaries.hits.http === 0, "IP literals (TEST-NET IPv4, IPv6 loopback, numeric IPv4) denied");
  r = await fetchP("http://mock-ok.local-dev.test/");
  const rf = await fetchP("ftp://mock-ok.local-dev.test/");
  check("N9", r.status === 403 && r.guard === "denied" && !rf.ok, "unsupported protocols denied (http by the guard, ftp by the runtime itself)", rf.error ? rf.error.slice(0, 60) : `ftp status ${rf.status}`);
  r = await fetchP("https://mock-ok.local-dev.test:8443/");
  check("N10", r.status === 403 && r.guard === "denied", "unapproved port denied");
  const look = await Promise.all(["https://mock-ok.local-dev.test.evil.test/", "https://xmock-ok.local-dev.test/", "https://mock-ok.local-dev.test./", "https://mоck-ok.local-dev.test/", "https://user:pw@unknown.local-dev.test/", "https://mock-ok.local-dev.test@unknown.local-dev.test/"].map(fetchP));
  check("N11", look.every((x) => x.status === 403 && x.guard === "denied"), "lookalikes, trailing dot, punycode and userinfo tricks denied (exact host match)", `${look.length} cases`);
  // The runtime removes URL credentials before the request reaches the guard: the destination is still matched exactly.
  r = await fetchP("https://user:pw@mock-ok.local-dev.test/");
  check("N11b", r.status === 200 && r.mock && r.body === "mock-ok", "URL credentials to an allowed host: stripped by the runtime, answered only by that host's mock");
  r = await fetchP("https://mock-redirect.local-dev.test/?to=" + encodeURIComponent("https://unknown-redirect.local-dev.test/"));
  check("N12", r.status === 403 && r.guard === "denied" && evCount("denied", "unknown-redirect.local-dev.test") === 1, "redirect to an unknown destination: next hop re-checked and denied");
  r = await fetchP("https://mock-redirect.local-dev.test/?to=" + encodeURIComponent(httpCanary));
  check("N13", r.status === 403 && canaries.hits.http === 0, "redirect to the loopback canary denied; canary not reached");
  r = await fetchP("https://mock-redirect.local-dev.test/?to=" + encodeURIComponent("https://mock-ok.local-dev.test/"));
  check("N14", r.status === 200 && r.body === "mock-ok", "redirect between allowed mocks answered by mocks only");
  r = await fetchP("https://mock-throws.local-dev.test/");
  check("N15", r.status === 502 && r.guard === "denied", "mock exception -> 502, no network fallback");
  const t0 = Date.now();
  r = await fetchP("https://mock-timeout.local-dev.test/");
  const took = Date.now() - t0;
  check("N16", r.status === 504 && r.guard === "denied" && took < D.MOCK_TIMEOUT_MS + 4000, "mock time-out -> 504, no network fallback", `${took} ms`);
  r = await fetchP("https://mock-malformed.local-dev.test/");
  check("N17", r.status === 502 && r.guard === "denied", "malformed mock result -> 502, no network fallback");
  r = await pr("/__dev/probe/fetch?u=" + encodeURIComponent("https://guard-self-test.local-dev.test/"), { "x-local-guard-self-test": tokens.selfTestToken });
  check("N18", r.status === 403 && evCount("guard-own-outbound-denied", "guard-own-outbound.local-dev.test") === 1, "the Network Guard Worker's own outbound request is denied");
  r = await fetchP("https://guard-report.local-dev.invalid/tcp");
  check("N19", r.status === 403 && evCount("denied", "guard-report.local-dev.invalid") === 1, "the entry Worker cannot forge guard reports");
  const tcp0 = evCount("tcp-denied");
  r = await connectP(canary);
  await sleep(300);
  check("N20", !r.connected && canaries.hits.tcp === 0 && evCount("tcp-denied") === tcp0 + 1, "TCP to the loopback canary refused by the guard's connect handler; canary not reached", (r.error || "").slice(0, 80));
  const r1 = await connectP(`[::1]:${canaries.tcpPort}`);
  const r2 = await connectP("mock-ok.local-dev.test:443");
  await sleep(300);
  check("N21", !r1.connected && !r2.connected && canaries.hits.tcp === 0 && evCount("tcp-denied") === tcp0 + 3, "TCP to IPv6 loopback and to a host name refused by the guard handler (handler ran, so not a DNS failure)");
  r = await pr("/__dev/probe/cf");
  check("N22", r.present && r.colo === "DFW" && r.asn === 395747, "request.cf is Miniflare's built-in placeholder (cf:false; no metadata download)", `colo ${r.colo}, asn ${r.asn}`);
  r = await pr("/__dev/probe/env");
  check("N23", JSON.stringify(r.bindings) === JSON.stringify(["LOCAL_DEV_INFO", "LOCAL_PROBE_TOKEN"]), "entry Worker bindings at runtime: only the two local-dev bindings (no KV, no secrets, no service bindings)", (r.bindings || []).join(", "));

  const fails = await D.runIsolationPreflight({ mf, url, ...tokens, events, canaries });
  check("N24", fails.length === 0, "launcher isolation preflight passes", fails.join("; "));
  await D.probe(mf, url, tokens.probeToken, "/__dev/gate/open");
  res = await mf.dispatchFetch(new URL("/__dev/status", url));
  const csp = res.headers.get("content-security-policy") || "";
  const page = await res.text();
  check("N25", res.status === 200 && /default-src 'none'/.test(csp) && !/https?:\/\/(?!127\.0\.0\.1)/.test(page), "after the preflight the status page opens with an enforced CSP and no external references", `CSP: ${csp.slice(0, 40)}…`);

  {
    const ev2 = [];
    const broken = async () => new Response("pretend", { status: 200, headers: { "x-local-mock": "1" } });
    const rt2 = await D.startRuntime(D.buildRuntimeOptions({ port: 0, ...tokens, policyHandler: broken, guardOutbound: D.createGuardOutboundDeny((e) => ev2.push(e)) }));
    try {
      const f2 = await D.runIsolationPreflight({ mf: rt2.mf, url: rt2.url, ...tokens, events: ev2, canaries });
      check("N26", f2.some((f) => /unknown destination was not denied/.test(f)), "isolation preflight FAILS (gate stays closed) with a broken allow-all policy", f2[0] || "");
    } finally {
      await rt2.mf.dispose();
    }
  }
  check("N27", canaries.hits.tcp === 0 && canaries.hits.http === 0, "canary totals after all guarded tests", `TCP ${canaries.hits.tcp}, HTTP ${canaries.hits.http}`);

  const pids = workerdPids();
  const socks = osSockets(pids);
  if (socks === null) record("E1", "NOT VERIFIED", "OS view of the runtime's sockets", process.platform === "win32" ? "process/socket query unavailable" : "Windows-only check");
  else {
    const listens = socks.filter((c) => /^(Listen|2)$/.test(c.s));
    check("E1", listens.length > 0 && listens.every((c) => isLoop(c.l) && !isWild(c.l)), "runtime listening sockets are loopback-only (OS view)", `${listens.length} listening socket(s) in ${pids.length} workerd process(es)`);
    const out = socks.filter((c) => !/^(Listen|2)$/.test(c.s) && c.r && !isLoop(c.r) && !isWild(c.r));
    check("E2", out.length === 0, "no runtime TCP connection to a non-loopback address (OS view, single sample)", `${socks.length} socket(s) sampled`);
  }
  const lan = Object.values(os.networkInterfaces()).flat().filter((i) => i && !i.internal && i.family === "IPv4");
  if (!lan.length) record("E3", "NOT VERIFIED", "server unreachable on non-loopback interfaces", "no non-loopback IPv4 interface present");
  else {
    const rr = await Promise.all(lan.map((i) => new Promise((resolve) => {
      const s = net.connect({ host: i.address, port: Number(url.port), timeout: 2000 }, () => { s.destroy(); resolve("connected"); });
      s.on("error", (e) => resolve(e.code || "error"));
      s.on("timeout", () => { s.destroy(); resolve("timeout"); });
    })));
    check("E3", rr.every((x) => x !== "connected"), "server NOT reachable on non-loopback interfaces (addresses not printed)", `${lan.length} interface(s): ${[...new Set(rr)].join(", ")}`);
  }
} catch (e) {
  record("N0", "FAIL", "runtime / isolation run aborted", String(e && e.message).slice(0, 200));
} finally {
  if (mf) await mf.dispose().catch(() => {});
}

// T1 control: the original plain-function outboundService (rejected design) on the same probe entry. Loopback canary only.
{
  const before = canaries.hits.tcp;
  let ctl;
  try {
    ctl = new Miniflare(convertV4MiniflareOptions({
      host: "127.0.0.1", port: 0, cf: false, enableDevRegistry: false, telemetry: { enabled: false }, logRequests: false, log: new Log(LogLevel.NONE),
      modules: D.entryModules(), modulesRoot: HERE, compatibilityDate: D.LOCAL_COMPATIBILITY_DATE,
      bindings: { LOCAL_PROBE_TOKEN: tokens.probeToken }, outboundService: async () => new Response("function-outbound", { status: 403 }),
    }));
    const cu = await ctl.ready;
    const r = await D.probe(ctl, cu, tokens.probeToken, "/__dev/probe/connect?t=" + encodeURIComponent(`127.0.0.1:${canaries.tcpPort}`));
    await sleep(300);
    check("T1", r.connected === true && canaries.hits.tcp === before + 1, "control: a plain function outboundService lets connect() reach the canary (reproduces the original failure, control only)");
  } catch (e) {
    record("T1", "NOT VERIFIED", "control: plain function outboundService and connect()", String(e && e.message).slice(0, 120));
  } finally {
    if (ctl) await ctl.dispose().catch(() => {});
  }
}
await canaries.close();

const regAfter = regPath ? listDir(regPath) : null;
check("E4", JSON.stringify(regBefore) === JSON.stringify(regAfter), "dev registry directory unchanged (no worker registered)", regBefore === null && regAfter === null ? "registry directory does not exist" : `${(regAfter || []).length} entries before and after`);
check("E5", cfCaches.every((f, i) => fs.existsSync(f) === cfBefore[i]), "no cf.json metadata cache written");
// E3's own deliberate connection attempts to this machine's non-loopback interfaces are excluded (they test that the
// server refuses them); IP addresses are never printed.
const ownLan = new Set(Object.values(os.networkInterfaces()).flat().filter((i) => i && !i.internal).map((i) => i.address));
const outside = nodeEgress.filter((x) => !LOOPBACK(x.host) && !(x.via === "socket" && ownLan.has(x.host)));
const mask = (h) => (/^[\d.]+$|:/.test(h) ? "<ip address>" : h);
check("E6", outside.length === 0, "Node process (launcher, Miniflare tooling, tests): no non-loopback socket connect or DNS lookup", outside.length ? [...new Set(outside.map((x) => x.via + ":" + mask(x.host)))].join(", ") : `hooks active for the whole run (${nodeEgress.length - outside.length} deliberate E3 attempt(s) to own interfaces excluded)`);
record("E7", "NOT VERIFIED", "workerd-internal DNS/UDP and continuous egress", "not observable from Node; the OS view is one TCP sample (no packet capture or firewall used)");

const after = protectedSnapshot();
const changed = PROTECTED.filter((f) => after[f] !== protectedBefore[f]);
check("G1", changed.length === 0 && sourceSnapshot() === sourceBefore, "dist/, src/ and historical artifacts unchanged by this run", changed.join(", "));
fs.rmSync(TMP, { recursive: true, force: true });

const sum = { PASS: 0, FAIL: 0, "NOT VERIFIED": 0 };
for (const r of results) sum[r.status]++;
console.log(`\nlocal-dev smoke: ${sum.PASS} PASS, ${sum.FAIL} FAIL, ${sum["NOT VERIFIED"]} NOT VERIFIED`);

// ======================================================================================= PHASE 2 (reported separately)
// Application HTTP smoke on ISOLATED instances: every instance gets its own temporary KV directory and a fresh synthetic
// session secret; the developer's alat-uji/local-dev/.state is never read or written (A-checks verify that).
//   A*  application, local login, roles, data, mocks, CSP/redirects, KV persistence (through the real artifact)
//   R*  reset.mjs safety (temporary tool folders only)
console.log("\nlocal-dev smoke — Phase 2 (application on isolated instances; results separate from Phase 1)");
const results2 = [];
const rec2 = (id, status, label, info = "") => {
  results2.push({ id, status, label, info });
  console.log(`${status.padEnd(13)} ${id.padEnd(4)} ${label}${info ? "  — " + info : ""}`);
};
const ck2 = (id, cond, label, info = "") => rec2(id, cond ? "PASS" : "FAIL", label, info);
const F33 = await import("../mcfitur33/fixtures.mjs");
const FX = await import("./fixtures.mjs");
const M = await import("./mocks.mjs");
const R = await import("./reset.mjs");
const egressBefore2 = nodeEgress.length;
const statePresence = () => { try { const s = fs.lstatSync(D.STATE_DIR); return s.isDirectory() ? "dir:" + fs.readdirSync(D.STATE_DIR).sort().join(",") : "other"; } catch { return "absent"; } };
const ownerStateBefore = statePresence();
const freePort = async () => { const s = net.createServer(); await new Promise((r) => s.listen(0, "127.0.0.1", r)); const p = s.address().port; await new Promise((r) => s.close(r)); return p; };
const tmpPersist = () => fs.mkdtempSync(path.join(os.tmpdir(), D.SMOKE_PERSIST_PREFIX));
const persistDirs = [];

async function startApp({ persistPath, secret, mocks, events }) {
  const port = await freePort();
  const t = { probeToken: D.newToken(), reportToken: D.newToken(), selfTestToken: D.newToken() };
  const opts = D.buildRuntimeOptions({
    port, ...t, info: { sha256: protectedBefore["dist/worker.js"], bytes: 0 },
    policyHandler: D.createPolicyHandler({ mocks: mocks.mocks, reportToken: t.reportToken, onEvent: (e) => events.push(e) }),
    guardOutbound: D.createGuardOutboundDeny((e) => events.push(e)),
    application: { publicUrl: `http://127.0.0.1:${port}`, sessionSecret: secret, persistPath },
  });
  const { mf, url } = await D.startRuntime(opts);
  return { mf, url, t, opts };
}
async function call(inst, method, p, { cookie, body, form, headers = {}, base } = {}) {
  const h = { ...headers };
  if (cookie) h.cookie = cookie;
  if (method !== "GET" && p.startsWith("/api/")) h["x-mc"] = "1";
  let b;
  if (form) { h["content-type"] = "application/x-www-form-urlencoded"; b = new URLSearchParams(form).toString(); }
  else if (body !== undefined) { h["content-type"] = "application/json"; b = JSON.stringify(body); }
  const r = await inst.mf.dispatchFetch(new URL(p, base || inst.url), { method, headers: h, body: b, redirect: "manual" });
  const text = await r.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: r.status, headers: r.headers, text, json, cookies: r.headers.getSetCookie ? r.headers.getSetCookie() : [] };
}
const sessionOf = (res) => { const m = /mc_session=([^;]*)/.exec(res.cookies.join("\n")); return m && m[1] ? "mc_session=" + m[1] : null; };
async function formLogin(inst, as, extra = {}) {
  const page = await call(inst, "GET", "/__dev/");
  const csrf = (/mc_dev_csrf=([^;]+)/.exec(page.cookies.join("\n")) || [])[1];
  const r = await call(inst, "POST", "/__dev/login", { headers: { origin: inst.url.origin, cookie: "mc_dev_csrf=" + csrf }, form: { csrf, as, ...extra } });
  return { r, cookie: sessionOf(r), csrf };
}
const kvJson = async (inst, key) => { const v = await (await inst.mf.getKVNamespace("MC_KV", D.ENTRY_WORKER)).get(key); try { return JSON.parse(v); } catch { return v; } };
const pr2 = (inst, q) => D.probe(inst.mf, inst.url, inst.t.probeToken, q);
const ID = Object.fromEntries(FX.IDENTITIES.map((x) => [x.id, x]));

let A = null;
const eventsA = [];
const mocksA = M.createAppMocks();
const secretA = "local-dev-" + crypto.randomBytes(20).toString("hex");
const persistA = tmpPersist(); persistDirs.push(persistA);
try {
  A = await startApp({ persistPath: persistA, secret: secretA, mocks: mocksA, events: eventsA });
  ck2("A0", A.url.hostname === "127.0.0.1" && A.opts.resourcePersistencePath === persistA, "application mode starts on loopback with an isolated temporary KV directory", `bound to ${A.url.hostname}`);
  const closed = await call(A, "GET", "/");
  ck2("A1", closed.status === 503, "application routes closed (503) until the isolation preflight passed and the gate opened", String(closed.status));
  const can = await D.startCanaries();
  let fails;
  try { fails = await D.runIsolationPreflight({ mf: A.mf, url: A.url, ...A.t, events: eventsA, canaries: can }); } finally { await can.close(); }
  ck2("A2", fails.length === 0 && can.hits.http === 0 && can.hits.tcp === 0, "mandatory isolation preflight passes in application mode (canaries HTTP 0, TCP 0)", fails.join("; "));
  await pr2(A, "/__dev/gate/open");
  const deniedAtStart = eventsA.filter((e) => e.kind !== "mocked").length;
  const seed = await D.seedIfEmpty({ mf: A.mf, url: A.url, probeToken: A.t.probeToken });
  ck2("A3", seed.seeded && seed.posts === FX.FORUM_POSTS.length && (await kvJson(A, FX.SEED_MARKER_KEY)).version === FX.SEED_VERSION, "synthetic seed written into the empty store (forum posts created through the application API)", `${seed.keys} keys, ${seed.posts} posts`);

  // --- homepage, assets, service worker, CSP
  const home = await call(A, "GET", "/");
  const csp = home.headers.get("content-security-policy") || "";
  ck2("A4", home.status === 200 && /text\/html/.test(home.headers.get("content-type")) && /worker-src 'none'/.test(csp) && /connect-src 'self'/.test(csp) && /frame-src 'none'/.test(csp) && /form-action 'self'/.test(csp) && home.headers.get("cache-control") === "no-store",
    "homepage: 200 HTML with enforced CSP (self-only scripts/connections/forms, no frames/workers) and no-store", csp.split(";").length + " CSP directives");
  const assets = await Promise.all(["/app.js", "/app.css", "/logo.png", "/manifest.webmanifest"].map((p) => call(A, "GET", p)));
  ck2("A5", assets.every((a) => a.status === 200 && a.headers.get("content-security-policy")), "static assets /app.js, /app.css, /logo.png, /manifest.webmanifest served by the artifact (with CSP)", assets.map((a) => a.status).join(","));
  const sw = await call(A, "GET", "/sw.js");
  ck2("A6", sw.status === 404, "/sw.js disabled (404): no service worker, therefore no browser push subscription", String(sw.status));

  // --- local identity selection and login protections
  const page = await call(A, "GET", "/__dev/");
  const csrfCookie = page.cookies.find((c) => c.startsWith("mc_dev_csrf=")) || "";
  ck2("A7", page.status === 200 && FX.IDENTITIES.every((x) => page.text.includes(`value="${x.id}"`)) && !page.text.includes("@") && /SameSite=Strict/.test(csrfCookie) && /HttpOnly/.test(csrfCookie),
    "identity page lists the 5 test identities by id/label only (no addresses), sets an HttpOnly SameSite=Strict form token");
  const admin = await formLogin(A, "admin");
  const sc = admin.r.cookies.find((c) => c.startsWith("mc_session=")) || "";
  ck2("A8", admin.r.status === 303 && admin.r.headers.get("location") === "/#/" && admin.cookie && /HttpOnly/.test(sc) && /SameSite=Lax/.test(sc),
    "login form (same origin + token) → application's own /auth/callback issues its session cookie", `${admin.r.status} → ${admin.r.headers.get("location")}`);
  const tok = admin.csrf;
  const bad = {
    crossOrigin: await call(A, "POST", "/__dev/login", { headers: { origin: "https://evil.example.test", cookie: "mc_dev_csrf=" + tok }, form: { csrf: tok, as: "admin" } }),
    noOrigin: await call(A, "POST", "/__dev/login", { headers: { cookie: "mc_dev_csrf=" + tok }, form: { csrf: tok, as: "admin" } }),
    crossSite: await call(A, "POST", "/__dev/login", { headers: { origin: A.url.origin, "sec-fetch-site": "cross-site", cookie: "mc_dev_csrf=" + tok }, form: { csrf: tok, as: "admin" } }),
    badToken: await call(A, "POST", "/__dev/login", { headers: { origin: A.url.origin, cookie: "mc_dev_csrf=" + tok }, form: { csrf: "x" + tok, as: "admin" } }),
    noCookie: await call(A, "POST", "/__dev/login", { headers: { origin: A.url.origin }, form: { csrf: tok, as: "admin" } }),
    get: await call(A, "GET", "/__dev/login?as=admin"),
    json: await call(A, "POST", "/__dev/login", { headers: { origin: A.url.origin, cookie: "mc_dev_csrf=" + tok }, body: { csrf: tok, as: "admin" } }),
    unknownId: await call(A, "POST", "/__dev/login", { headers: { origin: A.url.origin, cookie: "mc_dev_csrf=" + tok }, form: { csrf: tok, as: "nobody" } }),
  };
  ck2("A9", Object.values(bad).every((r) => r.status >= 400 && !sessionOf(r)), "development session creation refused: cross-origin, missing Origin, cross-site, wrong/missing form token, GET, JSON body, unknown identity",
    Object.entries(bad).map(([k, r]) => `${k} ${r.status}`).join(", "));
  const oauth = await Promise.all(["/auth/login", "/auth/google-connect", "/auth/callback?code=x&state=login:y"].map((p) => call(A, "GET", p)));
  ck2("A10", oauth.every((r) => r.status === 303 && r.headers.get("location") === "/__dev/"), "browser requests to /auth/login, /auth/google-connect, /auth/callback go to /__dev/ (never to Google)", oauth.map((r) => r.headers.get("location")).join(", "));
  const lh = await call(A, "GET", "/", { base: `http://localhost:${A.url.port}/` });
  ck2("A11", lh.status === 303 && lh.headers.get("location") === `${A.url.origin}/`, "localhost is redirected to the single 127.0.0.1 origin", lh.headers.get("location") || String(lh.status));

  // --- application OAuth state validation and access list (application code, mock Google)
  const cbq = (o) => pr2(A, "/__dev/probe/callback?" + new URLSearchParams(o));
  const cb = {
    valid: await cbq({ state: "login:s1", cookie: "s1", code: M.LOGIN_CODE_PREFIX + "anggota" }),
    wrongState: await cbq({ state: "login:s1", cookie: "s2", code: M.LOGIN_CODE_PREFIX + "anggota" }),
    noStateCookie: await cbq({ state: "login:s1", code: M.LOGIN_CODE_PREFIX + "anggota" }),
    noState: await cbq({ cookie: "s1", code: M.LOGIN_CODE_PREFIX + "anggota" }),
    unknownIdentity: await cbq({ state: "login:s1", cookie: "s1", code: M.LOGIN_CODE_PREFIX + "nobody" }),
    foreignCode: await cbq({ state: "login:s1", cookie: "s1", code: "4/real-looking-google-code" }),
    guest: await cbq({ state: "login:s1", cookie: "s1", code: M.LOGIN_CODE_PREFIX + "tamu" }),
  };
  ck2("A12", cb.valid.session && cb.valid.location === "/#/", "application callback with matching state + mock login code creates a session");
  ck2("A13", ["wrongState", "noStateCookie", "noState"].every((k) => !cb[k].session && cb[k].location === "/?error=state"), "OAuth state validation intact: mismatched, missing state cookie (expired cookie) and missing state → /?error=state, no session");
  ck2("A14", !cb.unknownIdentity.session && !cb.foreignCode.session && cb.unknownIdentity.status >= 400 && cb.foreignCode.status >= 400, "unknown login codes are refused by the mock token endpoint; the application creates no session", `${cb.unknownIdentity.status}, ${cb.foreignCode.status}`);
  ck2("A15", !cb.guest.session && /^\/\?error=notregistered/.test(cb.guest.location), "unregistered guest: the application itself refuses (not in the access list), no session", cb.guest.location);

  // --- roles and permissions (original application checks)
  const sess = {};
  for (const id of ["ketua", "anggota", "luar"]) sess[id] = (await formLogin(A, id)).cookie;
  sess.admin = admin.cookie;
  const guestLogin = await formLogin(A, "tamu");
  ck2("A16", !guestLogin.cookie && /error=notregistered/.test(guestLogin.r.headers.get("location") || ""), "guest login through the identity page: rejected by the application, no session cookie");
  const me = {};
  for (const id of ["admin", "ketua", "anggota", "luar"]) me[id] = await call(A, "GET", "/api/me", { cookie: sess[id] });
  ck2("A17", ["admin", "ketua", "anggota", "luar"].every((id) => me[id].status === 200 && me[id].json?.user?.name === ID[id].name && me[id].json.user.level === ID[id].level), "/api/me for the four registered identities (names and levels from the synthetic access list)", ["admin", "ketua", "anggota", "luar"].map((id) => `${id}:${me[id].json?.user?.level}`).join(", "));
  const noSess = await call(A, "GET", "/api/me");
  ck2("A18", noSess.status === 401, "no session → 401", String(noSess.status));
  const pj = {};
  for (const id of ["admin", "ketua", "anggota", "luar"]) pj[id] = await call(A, "GET", `/api/projects/${FX.PID}`, { cookie: sess[id] });
  ck2("A19", pj.admin.status === 200 && pj.ketua.status === 200 && pj.anggota.status === 200 && pj.anggota.json?.members?.length === 2 && pj.anggota.json?.tasks?.length === 4,
    "project details + members: coordinator, leader and member can read (2 members, 4 tasks)", `${pj.admin.status}/${pj.ketua.status}/${pj.anggota.status}`);
  const luar = {
    read: pj.luar,
    chat: await call(A, "POST", `/api/projects/${FX.PID}/chat`, { cookie: sess.luar, body: { text: "bukan anggota" } }),
    task: await call(A, "POST", `/api/projects/${FX.PID}/tasks`, { cookie: sess.luar, body: { title: "x", assignees: [] } }),
    patch: await call(A, "PATCH", `/api/projects/${FX.PID}/tasks/t0001`, { cookie: sess.luar, body: { status: "Selesai" } }),
  };
  ck2("A20", Object.values(luar).every((r) => r.status === 403), "registered non-member: project read, forum post, task create, task update → 403", Object.entries(luar).map(([k, r]) => `${k} ${r.status}`).join(", "));
  const p2 = await call(A, "GET", `/api/projects/${FX.PID2}`, { cookie: sess.anggota });
  const p2a = await call(A, "GET", `/api/projects/${FX.PID2}`, { cookie: sess.admin });
  ck2("A21", p2.status === 403 && p2a.status === 200, "member cannot open another project; coordinator can", `${p2.status}/${p2a.status}`);

  // --- sessions: expired, foreign (production-style) secret, logout + recovery
  const exp = await formLogin(A, "anggota", { expired: "1" });
  const expMe = await call(A, "GET", "/api/me", { cookie: exp.cookie });
  ck2("A22", !!exp.cookie && expMe.status === 401, "expired-session login: the application rejects the expired session (401)", String(expMe.status));
  const foreign = await F33.sessionCookie({ ...ID.admin, picture: "" });
  const forMe = await call(A, "GET", "/api/me", { cookie: foreign });
  ck2("A23", forMe.status === 401, "a session signed with any other secret (e.g. a production session) is rejected (401)", String(forMe.status));
  const out = await call(A, "GET", "/auth/logout", { cookie: sess.ketua });
  const cleared = out.cookies.some((c) => /^mc_session=;/.test(c) && /Max-Age=0/.test(c));
  const again = await formLogin(A, "ketua");
  const againMe = await call(A, "GET", "/api/me", { cookie: again.cookie });
  ck2("A24", out.status === 302 && cleared && againMe.status === 200, "logout clears the application session cookie; logging in again recovers access", `${out.status}, cleared ${cleared}, re-login ${againMe.status}`);
  sess.ketua = again.cookie;

  // --- dashboard data, tasks, forum, notifications, presence, survey
  const notif = await call(A, "GET", "/api/notif", { cookie: sess.luar });
  const items = notif.json?.items || [];
  ck2("A25", notif.status === 200 && items.some((n) => n.read) && items.some((n) => !n.read), "dashboard notifications: read and unread synthetic items", `${items.length} items`);
  const nt = await call(A, "POST", `/api/projects/${FX.PID}/tasks`, { cookie: sess.ketua, body: { title: "Tugas uji Fase 2", assignees: [ID.anggota.email], deadline: "2026-12-20" } });
  const up = await call(A, "PATCH", `/api/projects/${FX.PID}/tasks/t0001`, { cookie: sess.ketua, body: { status: "Selesai" } });
  const projKv = await kvJson(A, "proj:" + FX.PID);
  ck2("A26", nt.status === 200 && up.status === 200 && projKv.tasks.length === 5 && projKv.tasks.find((t) => t.id === "t0001").status === "Selesai", "task creation and status update by the project leader persisted in local KV", `create ${nt.status}, update ${up.status}`);
  const statuses = new Set(projKv.tasks.map((t) => t.status));
  ck2("A27", ["Belum mulai", "Sedang dikerjakan", "Review", "Selesai"].filter((s) => statuses.has(s)).length >= 3, "tasks in multiple statuses", [...statuses].join(", "));
  const sub = await F33.pushSub(1);
  sub.endpoint = `https://${M.PUSH_HOST}/sub/1`;
  // registered through the application's own API (its KV read cache stays consistent), endpoint = the push mock host
  const subR = await call(A, "POST", "/api/push/sub", { cookie: sess.ketua, body: { sub: { endpoint: sub.endpoint, keys: sub.keys }, ua: "local-dev smoke" } });
  const pushBefore = mocksA.state.pushRequests;
  const post = await call(A, "POST", `/api/projects/${FX.PID}/chat`, { cookie: sess.anggota, body: { text: "Pesan uji Fase 2" } });
  const afterPost = await call(A, "GET", `/api/projects/${FX.PID}`, { cookie: sess.ketua });
  ck2("A28", post.status === 200 && (afterPost.json?.chat || []).length === FX.FORUM_POSTS.length + 1, "forum: member posts, leader reads the thread (seeded posts + new post)", `${(afterPost.json?.chat || []).length} posts`);
  await sleep(300);
  ck2("A29", subR.status === 200 && mocksA.state.pushRequests > pushBefore, "synthetic Web Push: notification to a test subscription reaches only the push mock (counted, not delivered)", `subscribe ${subR.status}, ${mocksA.state.pushRequests - pushBefore} push request(s)`);
  const ketuaNotif = await call(A, "GET", "/api/notif", { cookie: sess.ketua });
  const unreadBefore = (ketuaNotif.json?.items || []).filter((n) => !n.read).length;
  const rd = await call(A, "POST", "/api/notif/read", { cookie: sess.ketua, body: { all: true } });
  const ketuaNotif2 = await call(A, "GET", "/api/notif", { cookie: sess.ketua });
  ck2("A30", unreadBefore > 0 && rd.status === 200 && (ketuaNotif2.json?.items || []).every((n) => n.read), "notifications: forum post creates an unread notification; mark-all-read clears it", `unread before ${unreadBefore}`);
  const ping = await call(A, "GET", "/api/mc19/ping?r=%23%2F", { cookie: sess.anggota });
  ck2("A31", ping.status === 200 && ping.json?.presenceOff === true && Array.isArray(ping.json.online) && ping.json.online.length === 0, "presence disabled: ping answers presenceOff:true with an empty online list");
  const due = await call(A, "GET", "/api/mc19/survei", { cookie: sess.anggota });
  const qs = due.json?.due?.questions || [];
  const answers = Object.fromEntries(qs.map((q) => [q.id, q.type === "rating" ? 4 : q.type === "choice" ? (q.options || [])[0] : "Jawaban uji (fiktif)"]));
  const fill = await call(A, "POST", "/api/mc19/survei/isi", { cookie: sess.anggota, body: { period: due.json?.due?.period, answers } });
  const due2 = await call(A, "GET", "/api/mc19/survei", { cookie: sess.anggota });
  ck2("A32", due.status === 200 && qs.length > 0 && fill.status === 200 && due2.json?.due === null, "weekly survey: due for a member, submitted, no longer due", `${qs.length} questions, submit ${fill.status}`);

  // --- mocked integrations through the application
  const cal = await call(A, "GET", "/api/calendar", { cookie: sess.admin });
  ck2("A33", cal.status === 200 && cal.json?.connected === true && (cal.json.events || []).length === FX.CALENDAR.events.length, "Google Calendar (mock): synthetic events listed", `${(cal.json?.events || []).length} events`);
  const fol = await call(A, "GET", "/api/drive/folders", { cookie: sess.admin });
  const lst = await call(A, "GET", "/api/drive?division=koordinator", { cookie: sess.admin });
  const filesBefore = mocksA.state.driveFiles.length;
  const mk = await call(A, "POST", "/api/drive/create", { cookie: sess.admin, body: { division: "koordinator", name: "Catatan uji Fase 2", kind: "doc" } });
  ck2("A34", fol.status === 200 && lst.status === 200 && lst.json?.connected === true && mk.status === 200 && mocksA.state.driveFiles.length > filesBefore, "Google Drive (mock): folders, listing and file creation (created in mock state only)", `folders ${fol.status}, list ${lst.status}, create ${mk.status}`);
  const zm = await call(A, "GET", "/api/mc19/zoom", { cookie: sess.admin });
  ck2("A35", zm.status === 200 && zm.json?.detected === "basic" && mocksA.state.counts["zoom token"] >= 1, "Zoom (mock): account plan detection through the mock token + user endpoints", `detected ${zm.json?.detected}`);
  ck2("A36", mocksA.state.gmailMessages > 0, "Gmail (mock): application email sends reached only the Gmail mock (counted, not delivered, no content kept)", `${mocksA.state.gmailMessages} message(s)`);
  rec2("A37", "NOT VERIFIED", "application-driven Calendar event / Zoom meeting creation and updates", "mock write state exists (insert/patch/delete), but these application flows were not exercised by this smoke");
  ck2("A38", mocksA.state.unknown.length === 0, "no application request hit an unknown mock endpoint", mocksA.state.unknown.map((u) => `${u.method} ${u.host}${u.path}`).join(", "));
  const appDenied = eventsA.filter((e) => e.kind !== "mocked").slice(deniedAtStart);
  ck2("A39", appDenied.length === 0, "no application request was denied by the guard during the flows (all traffic answered by mocks)", appDenied.map((e) => `${e.kind}:${e.host}`).join(", "));

  // --- external requests and redirects
  const ext = await Promise.all(["https://api.repliz.com/public/x", "https://forms.googleapis.com/v1/forms/x", "https://fcm.googleapis.com/fcm/send/x", "https://accounts.google.com/o/oauth2/v2/auth"].map((u) => pr2(A, "/__dev/probe/fetch?u=" + encodeURIComponent(u))));
  ck2("A40", ext.every((r) => r.ok && r.status === 403 && r.guard === "denied"), "external requests from the application isolate denied: Repliz, Google Forms, real push service, Google OAuth", ext.map((r) => r.status).join(","));
  const unk = await pr2(A, "/__dev/probe/fetch?u=" + encodeURIComponent("https://www.googleapis.com/youtube/v3/videos"));
  ck2("A41", unk.ok && unk.status === 404 && unk.mock && mocksA.state.unknown.length === 1, "unknown endpoint on a mocked host: rejected by default (404, recorded), never forwarded", String(unk.status));
  const ppx = await Promise.all(["https://accounts.google.com/o/oauth2/v2/auth?x=1", "//evil.example.test/x", `http://localhost:${A.url.port}/`, "/#/proyek"].map((l) => pr2(A, "/__dev/probe/postprocess?location=" + encodeURIComponent(l))));
  ck2("A42", ppx.slice(0, 3).every((r) => r.location.startsWith("/__dev/blocked?host=") && !r.setCookie) && ppx[3].location === "/#/proyek" && ppx.every((r) => /worker-src 'none'/.test(r.csp || "")),
    "redirect protection: Location to another origin (absolute, protocol-relative, other loopback name) becomes the local blocked page; same-origin kept", ppx.map((r) => r.location).join(" | "));
  const blk = await call(A, "GET", "/__dev/blocked?host=accounts.google.com");
  ck2("A43", blk.status === 200 && /diblokir/.test(blk.text), "blocked page explains the blocked external destination in Indonesian");
  const envB = await pr2(A, "/__dev/probe/env");
  ck2("A44", JSON.stringify(envB.bindings) === JSON.stringify(["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "LOCAL_DEV_INFO", "LOCAL_PROBE_TOKEN", "MC_KV", "NOTION_TOKEN", "PUBLIC_URL", "SESSION_SECRET", "ZOOM_ACCOUNT_ID", "ZOOM_CLIENT_ID", "ZOOM_CLIENT_SECRET"]), "application-mode bindings: only the approved synthetic names (no admin PIN, no Repliz, no Drive root, no admin e-mail list)", (envB.bindings || []).join(", "));
  const cf = await pr2(A, "/__dev/probe/cf");
  ck2("A45", cf.present && cf.colo === "DFW", "request.cf stays Miniflare's built-in placeholder in application mode (cf:false)");
} catch (e) {
  rec2("A0", "FAIL", "application smoke aborted", String(e && e.stack || e).slice(0, 300));
} finally {
  if (A) await A.mf.dispose().catch(() => {});
}

// --- configuration validation specific to application mode (fail closed)
{
  const mk = (application) => () => D.buildRuntimeOptions({ port: 0, probeToken: D.newToken(), reportToken: D.newToken(), selfTestToken: D.newToken(), policyHandler: async () => new Response("x"), guardOutbound: async () => new Response("x"), application });
  const ok = { publicUrl: "http://127.0.0.1:8787", sessionSecret: "local-dev-" + "b".repeat(40), persistPath: path.join(D.STATE_DIR, "miniflare") };
  const t = (fn, re) => { try { fn(); return false; } catch (e) { return re.test(e.message); } };
  const valid = (() => { try { return D.assertRuntimeOptions(mk(ok)()); } catch { return false; } })();
  const tamper = (f) => () => { const o = mk(ok)(); f(o); return D.assertRuntimeOptions(o); };
  const cases = [
    ["public URL not loopback", mk({ ...ok, publicUrl: "https://dashboard.example.test" }), /publicUrl/],
    ["non-synthetic session secret", mk({ ...ok, sessionSecret: "x".repeat(40) }), /sessionSecret/],
    ["persistence outside .state", mk({ ...ok, persistPath: path.join(ROOT, "dist") }), /persistence path/],
    ["non-synthetic NOTION_TOKEN value", tamper((o) => { o.workers[0].config.env.NOTION_TOKEN = { type: "text", value: "secret_realLooking" }; }), /production binding NOTION_TOKEN/],
    ["unapproved production name ADMIN_PIN", tamper((o) => { o.workers[0].config.env.ADMIN_PIN = { type: "text", value: "local-dev-1234" }; }), /production binding ADMIN_PIN/],
    ["production recipient binding MC_ALERT_EMAILS (even synthetic-looking)", tamper((o) => { o.workers[0].config.env.MC_ALERT_EMAILS = { type: "text", value: "local-dev-alerts" }; }), /production binding MC_ALERT_EMAILS/],
    ["production recipient binding MC_ALERT_EMAILS on the guard Worker", tamper((o) => { o.workers[1].config.env.MC_ALERT_EMAILS = { type: "text", value: "alerts@example.test" }; }), /production binding MC_ALERT_EMAILS/],
    ["production name on the guard Worker", tamper((o) => { o.workers[1].config.env.SESSION_SECRET = { type: "text", value: "local-dev-" + "c".repeat(40) }; }), /production binding SESSION_SECRET/],
    ["other KV namespace id", tamper((o) => { o.workers[0].config.env.MC_KV = { type: "kv", id: "some-other-namespace" }; }), /approved local namespace/],
    ["kvPersist option", tamper((o) => { o.kvPersist = true; }), /kvPersist/],
  ];
  const bad = cases.filter(([, fn, re]) => !t(fn, re));
  ck2("A46", valid === true && bad.length === 0, "application-mode configuration fail-closed: valid config accepted; unsafe variants refused", bad.length ? "not refused: " + bad.map((c) => c[0]).join(", ") : `${cases.length} unsafe variants refused`);
}

// --- KV persistence across restart, seeding never overwrites local changes
{
  let B = null, C = null;
  try {
    B = await startApp({ persistPath: persistA, secret: secretA, mocks: M.createAppMocks(), events: [] });
    await pr2(B, "/__dev/gate/open");
    const s = await D.seedIfEmpty({ mf: B.mf, url: B.url, probeToken: B.t.probeToken });
    const proj = await kvJson(B, "proj:" + FX.PID);
    ck2("A47", !s.seeded && proj && proj.tasks.length === 5 && proj.tasks.find((t) => t.id === "t0001").status === "Selesai", "local KV persists across a restart; the seed is NOT re-applied over local changes", s.reason);
    const cs = await formLogin(B, "admin");
    const meB = await call(B, "GET", "/api/me", { cookie: cs.cookie });
    ck2("A48", meB.status === 200, "same local state after restart: login works again (local secret reused)", String(meB.status));
    await B.mf.dispose(); B = null;
    const persistC = tmpPersist(); persistDirs.push(persistC);
    C = await startApp({ persistPath: persistC, secret: "local-dev-" + crypto.randomBytes(20).toString("hex"), mocks: M.createAppMocks(), events: [] });
    await (await C.mf.getKVNamespace("MC_KV", D.ENTRY_WORKER)).put("projidx", JSON.stringify([]));
    const sc2 = await D.seedIfEmpty({ mf: C.mf, url: C.url, probeToken: C.t.probeToken });
    ck2("A49", !sc2.seeded && JSON.stringify(await kvJson(C, "projidx")) === "[]", "a non-empty store without the seed marker is kept as is (no overwrite)", sc2.reason);
  } catch (e) {
    rec2("A47", "FAIL", "persistence checks aborted", String(e && e.message).slice(0, 200));
  } finally {
    if (B) await B.mf.dispose().catch(() => {});
    if (C) await C.mf.dispose().catch(() => {});
  }
}

// --- reset.mjs (temporary tool folders only; the real .state is never touched)
{
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "mc-local-dev-reset-"));
  const tool = (name, pkgName = "mc-local-dev-do-not-deploy") => {
    const d = path.join(base, name);
    fs.mkdirSync(path.join(d, ".state", "miniflare", "kv"), { recursive: true });
    fs.writeFileSync(path.join(d, "package.json"), JSON.stringify({ name: pkgName }));
    fs.writeFileSync(path.join(d, "keep.txt"), "keep");
    fs.writeFileSync(path.join(d, ".state", "miniflare", "kv", "blob"), "data");
    fs.writeFileSync(path.join(d, ".state", "local-secrets.json"), "{}");
    return d;
  };
  const outside = path.join(base, "outside");
  fs.mkdirSync(outside);
  fs.writeFileSync(path.join(outside, "precious.txt"), "precious");
  const linkType = process.platform === "win32" ? "junction" : "dir";
  try {
    let cli;
    try { execFileSync(process.execPath, [path.join(HERE, "reset.mjs"), os.tmpdir()], { stdio: "pipe" }); cli = "accepted"; } catch (e) { cli = e.status === 1 && /takes no arguments/.test(String(e.stderr)) ? "refused" : "other:" + e.status; }
    ck2("R1", cli === "refused", "reset CLI refuses any path argument (no arbitrary reset paths)", cli);
    const t2 = tool("wrongpkg", "something-else");
    const r2 = R.resetLocalState({ toolDir: t2 });
    ck2("R2", !r2.reset && fs.existsSync(path.join(t2, ".state")), "refused when the parent folder is not the local-dev tool folder", r2.errors.join("; "));
    const t3 = path.join(base, "junction");
    fs.mkdirSync(t3);
    fs.writeFileSync(path.join(t3, "package.json"), JSON.stringify({ name: "mc-local-dev-do-not-deploy" }));
    fs.symlinkSync(outside, path.join(t3, ".state"), linkType);
    const r3 = R.resetLocalState({ toolDir: t3 });
    ck2("R3", !r3.reset && fs.existsSync(path.join(outside, "precious.txt")), `refused when .state is a ${linkType}; the link target is untouched`, r3.errors.join("; "));
    const t4 = tool("innerlink");
    fs.symlinkSync(outside, path.join(t4, ".state", "miniflare", "link"), linkType);
    const r4 = R.resetLocalState({ toolDir: t4 });
    ck2("R4", !r4.reset && fs.existsSync(path.join(outside, "precious.txt")) && fs.existsSync(path.join(t4, ".state")), `refused when a ${linkType} exists inside .state; nothing deleted`, r4.errors.join("; "));
    const t5 = tool("unexpected");
    fs.writeFileSync(path.join(t5, ".state", "notes.txt"), "x");
    const r5 = R.resetLocalState({ toolDir: t5 });
    ck2("R5", !r5.reset && fs.existsSync(path.join(t5, ".state", "notes.txt")), "refused when .state holds unexpected entries", r5.errors.join("; "));
    const t6 = tool("running");
    fs.writeFileSync(path.join(t6, ".state", "server.lock"), JSON.stringify({ pid: process.pid, port: 8787 }));
    const r6 = R.resetLocalState({ toolDir: t6 });
    ck2("R6", !r6.reset && fs.existsSync(path.join(t6, ".state", "miniflare")), "refused while the local server is running (live lock file)", r6.errors.join("; "));
    const t7 = tool("valid");
    fs.writeFileSync(path.join(t7, ".state", "server.lock"), JSON.stringify({ pid: 2147483646, port: 8787 }));
    const r7 = R.resetLocalState({ toolDir: t7 });
    ck2("R7", r7.reset && !fs.existsSync(path.join(t7, ".state")) && fs.readFileSync(path.join(t7, "keep.txt"), "utf8") === "keep" && fs.existsSync(path.join(t7, "package.json")), "valid local state (with a stale lock) is removed; nothing outside .state is touched");
    const r8 = R.resetLocalState({ toolDir: t7 });
    ck2("R8", !r8.reset && r8.nothing, "nothing to reset when .state does not exist");
  } catch (e) {
    rec2("R1", "FAIL", "reset checks aborted", String(e && e.message).slice(0, 200));
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
}

for (const d of persistDirs) fs.rmSync(d, { recursive: true, force: true });
const ownerStateAfter = statePresence();
ck2("A50", ownerStateAfter === ownerStateBefore, "the developer's own alat-uji/local-dev/.state was not read or changed by the automated tests", ownerStateBefore);
const ownLan2 = new Set(Object.values(os.networkInterfaces()).flat().filter((i) => i && !i.internal).map((i) => i.address));
const outside2 = nodeEgress.slice(egressBefore2).filter((x) => !LOOPBACK(x.host) && !(x.via === "socket" && ownLan2.has(x.host)));
ck2("A51", outside2.length === 0, "Phase 2 Node process: no non-loopback socket connect or DNS lookup", outside2.length ? `${outside2.length} event(s)` : "hooks active");
const after2 = protectedSnapshot();
ck2("A52", PROTECTED.every((f) => after2[f] === protectedBefore[f]) && sourceSnapshot() === sourceBefore, "dist/, src/ and historical artifacts unchanged by the Phase 2 run");

const sum2 = { PASS: 0, FAIL: 0, "NOT VERIFIED": 0 };
for (const r of results2) sum2[r.status]++;
console.log(`\nlocal-dev smoke Phase 1: ${sum.PASS} PASS, ${sum.FAIL} FAIL, ${sum["NOT VERIFIED"]} NOT VERIFIED`);
console.log(`local-dev smoke Phase 2: ${sum2.PASS} PASS, ${sum2.FAIL} FAIL, ${sum2["NOT VERIFIED"]} NOT VERIFIED`);
fs.mkdirSync(P.BUILD_DIR, { recursive: true });
fs.writeFileSync(path.join(P.BUILD_DIR, "smoke.json"), JSON.stringify({ node: process.version, platform: process.platform, versions, compatibilityDate: D.LOCAL_COMPATIBILITY_DATE, phase1: { summary: sum, results }, phase2: { summary: sum2, results: results2 } }, null, 1) + "\n");
process.exitCode = sum.FAIL || sum2.FAIL ? 1 : 0;
