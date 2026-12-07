// T7B.2 — local development launcher (LOCAL ONLY; never deploys, never logs in, never touches production).
//
// usage (from alat-uji/local-dev):   node dev.mjs          (npm run dev)
//
// Runtime: the installed Miniflare + workerd (the runtime used by Wrangler), started through Miniflare's own
// convertV4MiniflareOptions() converter. No Wrangler CLI, no account, no remote bindings, no cron.
//
// Network boundary (Engineering decision D9):
//   entry Worker ──outboundService──► Network Guard Worker ──POLICY binding──► Node policy handler ──► synthetic mocks
// - every outbound HTTP request of the entry Worker is a request to the Network Guard Worker;
// - every TCP connection (cloudflare:sockets connect()) of the entry Worker is delivered to the Network Guard Worker's
//   connect handler, which refuses it (a plain function outboundService does NOT intercept connect(); see smoke.mjs T-control);
// - the Network Guard Worker has its own deny-all outboundService, and forwards only to the POLICY service binding;
// - the Node policy handler never performs network I/O: it allows only exact https host names that have a synthetic
//   mock, default port only, no IP literals, no credentials in the URL; everything else is denied with a sanitized record
//   (scheme, host, port, reason — never paths, queries, headers, cookies or bodies);
// - mock failures, time-outs and malformed mock results become 502/504 answers, never a network fallback.
//
// Startup is fail closed: preparation record + artifact identity, a validated runtime configuration, and a passing
// network isolation preflight are required before the entry gate opens.
//
// PHASE 2 (default mode "app"): the prepared application artifact runs behind the same gate with
//   - a local MC_KV namespace persisted under .state/miniflare (no production namespace id, no remote KV);
//   - synthetic local secrets (.state/local-secrets.json, random, never printed) and synthetic integration settings;
//   - deterministic synthetic seed data (fixtures.mjs) written only into an EMPTY local store (local changes are kept);
//   - a server lock file (.state/server.lock) so reset.mjs refuses to run while the server is up.
// The launcher passes the local UI only identity ids, labels and descriptions; identity attributes stay in fixtures.mjs.
// Mode "probe" (Phase 1 configuration, used by the Phase 1 isolation suite) binds no application secrets and no KV.
import fs from "node:fs";
import os from "node:os";
import net from "node:net";
import http from "node:http";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { prepare, loadPrepared, HERE, BUILD_DIR, PREPARED_NAME, BUILD_HINT } from "./prepare.mjs";
import { PHASE1_MOCKS, createAppMocks } from "./mocks.mjs";
import { IDENTITIES, kvSeed, FORUM_POSTS, SEED_MARKER_KEY } from "./fixtures.mjs";

const requireLocal = createRequire(path.join(HERE, "package.json"));
const { Miniflare, Log, LogLevel, convertV4MiniflareOptions } = requireLocal("miniflare");

export const LOOPBACK_HOST = "127.0.0.1";
export const DEFAULT_PORT = 8787;
// D3: the production compatibility date/flags are not recorded in the repository. Until the owner supplies them, the
// local runtime uses this fixed date and NO compatibility flags (in particular no nodejs_compat). Documented difference.
export const LOCAL_COMPATIBILITY_DATE = "2026-12-01";
export const LOCAL_COMPATIBILITY_FLAGS = Object.freeze([]);
export const ENTRY_WORKER = "app";
export const GUARD_WORKER = "network-guard";
export const MOCK_TIMEOUT_MS = 2000;
// Names of production secrets/settings. In probe mode none of them may be bound at all. In app mode only the names in
// APP_TEXT_BINDINGS may be bound, on the entry Worker only, and only with synthetic values (assertRuntimeOptions).
export const PRODUCTION_BINDING_NAMES = Object.freeze([
  "NOTION_TOKEN", "SESSION_SECRET", "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "GOOGLE_CALENDAR_ID", "DRIVE_ROOT_FOLDER_ID",
  "ZOOM_ACCOUNT_ID", "ZOOM_CLIENT_ID", "ZOOM_CLIENT_SECRET", "ZOOM_USER", "ADMIN_PIN", "ADMIN_EMAILS", "SUPER_ADMINS",
  "OPERATOR_EMAILS", "EMAIL_KOORDINATOR", "REPLIZ_ACCESS_KEY", "REPLIZ_SECRET_KEY", "REPLIZ_SPEC_URL", "DATABASE_URL", "PUBLIC_URL",
  "MC_ALERT_EMAILS", // MCFITUR-36-P0A: production alert recipients (personal data) never enter local development
]);
export const APP_TEXT_BINDINGS = Object.freeze(["SESSION_SECRET", "NOTION_TOKEN", "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "ZOOM_ACCOUNT_ID", "ZOOM_CLIENT_ID", "ZOOM_CLIENT_SECRET", "PUBLIC_URL"]);
export const SYNTHETIC_VALUE = /^local-dev-[A-Za-z0-9-]{4,}$/;
export const LOCAL_PUBLIC_URL = /^http:\/\/127\.0\.0\.1:\d{4,5}$/;
export const LOCAL_KV_ID = "local-dev-mc-kv";
export const STATE_DIR = path.join(HERE, ".state");
export const PERSIST_DIR = path.join(STATE_DIR, "miniflare");
export const LOCK_FILE = path.join(STATE_DIR, "server.lock");
const SECRETS_FILE = path.join(STATE_DIR, "local-secrets.json");
export const SMOKE_PERSIST_PREFIX = "mc-local-dev-smoke-";
const GUARD_REPORT_HOST = "guard-report.local-dev.invalid";
const GUARD_SELF_TEST_HOST = "guard-self-test.local-dev.test";

// ------------------------------------------------------------------ Network Guard Worker (embedded local module)
// Runs inside workerd. It never calls fetch() for application traffic: only env.POLICY (Node policy handler). Its own
// global fetch goes to its deny-all outboundService (exercised only by the per-run self-test below).
export const GUARD_WORKER_SOURCE = `
const deny = (why, status = 403) => new Response("local-dev network guard: " + why + "\\n", { status, headers: { "x-local-guard": "denied" } });
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === ${JSON.stringify(GUARD_SELF_TEST_HOST)}) {
      if (!env.SELF_TEST_TOKEN || request.headers.get("x-local-guard-self-test") !== env.SELF_TEST_TOKEN) return deny("self-test token required");
      try {
        const r = await fetch("https://guard-own-outbound.local-dev.test/");
        return new Response("guard own outbound status " + r.status, { status: r.status, headers: { "x-local-guard": "self-test" } });
      } catch (e) {
        return new Response("guard own outbound failed", { status: 502, headers: { "x-local-guard": "self-test" } });
      }
    }
    try {
      return await env.POLICY.fetch(request);
    } catch (e) {
      return deny("policy handler unavailable", 502);
    }
  },
  async connect(socket, env, ctx) {
    const report = env.POLICY.fetch(new Request("https://${GUARD_REPORT_HOST}/tcp", { method: "POST", headers: { "x-local-guard-report": env.REPORT_TOKEN || "" } })).catch(() => {});
    if (ctx && ctx.waitUntil) ctx.waitUntil(report); else await report;
    throw new Error("local-dev network guard: TCP connections are disabled");
  },
};
`;

// ------------------------------------------------------------------ destination policy (pure, unit-tested)
const IPV4_LITERAL = /^\d{1,3}(\.\d{1,3}){3}$/;
const cleanHost = (h) => String(h || "").toLowerCase().replace(/[^a-z0-9.:\[\]-]/g, "?").slice(0, 80);

// Decide one outbound destination. Exact, normalized host match only (WHATWG URL parsing lower-cases host names and
// normalizes numeric IPv4 forms). Returns { allow, reason, scheme, host, port }.
export function evaluateDestination(rawUrl, allowedHosts) {
  let u;
  try {
    u = new URL(String(rawUrl));
  } catch {
    return { allow: false, reason: "malformed URL", scheme: "", host: "", port: "" };
  }
  const scheme = u.protocol.replace(/:$/, ""), host = cleanHost(u.hostname), port = u.port;
  const out = (allow, reason) => ({ allow, reason, scheme, host, port: port || (scheme === "https" ? "443" : scheme === "http" ? "80" : "") });
  if (u.protocol !== "https:") return out(false, "unsupported protocol");
  if (u.username || u.password) return out(false, "credentials in URL");
  if (!u.hostname) return out(false, "missing host");
  if (IPV4_LITERAL.test(u.hostname) || u.hostname.startsWith("[")) return out(false, "IP literal");
  if (u.hostname.endsWith(".")) return out(false, "trailing dot host");
  if (port !== "") return out(false, "unapproved port");
  if (!Object.prototype.hasOwnProperty.call(allowedHosts, u.hostname)) return out(false, "unknown destination");
  return out(true, "synthetic mock");
}

// ------------------------------------------------------------------ Node policy handler (no network I/O)
export function createPolicyHandler({ mocks = PHASE1_MOCKS, timeoutMs = MOCK_TIMEOUT_MS, reportToken, onEvent = () => {} } = {}) {
  const deny = (status, why) => new Response(`local-dev network guard: ${why}\n`, { status, headers: { "x-local-guard": "denied" } });
  return async function policyHandler(request) {
    const raw = String(request.url);
    let reportHost = "";
    try { reportHost = new URL(raw).hostname; } catch {}
    if (reportHost === GUARD_REPORT_HOST) {
      if (reportToken && request.headers.get("x-local-guard-report") === reportToken) onEvent({ kind: "tcp-denied", reason: "TCP connections are disabled" });
      else onEvent({ kind: "denied", reason: "forged guard report", scheme: "https", host: GUARD_REPORT_HOST, port: "443" });
      return deny(403, "report recorded");
    }
    const v = evaluateDestination(raw, mocks);
    if (!v.allow) {
      onEvent({ kind: "denied", reason: v.reason, scheme: v.scheme, host: v.host, port: v.port });
      return deny(403, `${v.reason} (${v.scheme || "?"}://${v.host || "?"})`);
    }
    let timer;
    try {
      const result = await Promise.race([
        Promise.resolve().then(() => mocks[new URL(raw).hostname](request)),
        new Promise((_, reject) => { timer = setTimeout(() => reject(Object.assign(new Error("mock timeout"), { timeout: true })), timeoutMs); }),
      ]);
      if (!(result instanceof Response)) {
        onEvent({ kind: "mock-error", reason: "malformed mock result", host: v.host });
        return deny(502, "malformed mock result");
      }
      onEvent({ kind: "mocked", host: v.host, status: result.status });
      return result;
    } catch (e) {
      onEvent({ kind: "mock-error", reason: e && e.timeout ? "mock timeout" : "mock exception", host: v.host });
      return deny(e && e.timeout ? 504 : 502, e && e.timeout ? "mock timeout" : "mock failed");
    } finally {
      clearTimeout(timer);
    }
  };
}

// The Network Guard Worker's own outbound: deny everything, record it.
export function createGuardOutboundDeny(onEvent = () => {}) {
  return async function guardOwnOutbound(request) {
    const v = evaluateDestination(String(request.url), {});
    onEvent({ kind: "guard-own-outbound-denied", scheme: v.scheme, host: v.host, port: v.port });
    return new Response("local-dev network guard: the guard has no outbound access\n", { status: 403, headers: { "x-local-guard": "denied" } });
  };
}

// ------------------------------------------------------------------ runtime configuration
// The entry module imports the prepared artifact (./.build/worker.mjs); both modules are listed explicitly.
export const entryModules = (entryPath = path.join(HERE, "entry.mjs")) => [
  { type: "ESModule", path: entryPath },
  { type: "ESModule", path: path.join(BUILD_DIR, PREPARED_NAME) },
];

// application (app mode): { publicUrl, sessionSecret, persistPath }. Omitted = probe mode (Phase 1 configuration).
export function buildRuntimeOptions({ entryPath = path.join(HERE, "entry.mjs"), port = DEFAULT_PORT, policyHandler, guardOutbound, probeToken, reportToken, selfTestToken, info = {}, logLevel = "WARN", application } = {}) {
  if (typeof policyHandler !== "function") throw new Error("network guard missing: a Node policy handler is required");
  if (typeof guardOutbound !== "function") throw new Error("network guard missing: the guard's deny-all outbound handler is required");
  for (const [k, v] of Object.entries({ probeToken, reportToken, selfTestToken })) if (typeof v !== "string" || v.length < 32) throw new Error(`${k} missing or too short`);
  const opts = convertV4MiniflareOptions({
    host: LOOPBACK_HOST, port, cf: false, enableDevRegistry: false, telemetry: { enabled: false }, unsafeLocalExplorer: false,
    logRequests: false, log: new Log(LogLevel[logLevel] ?? LogLevel.WARN),
    workers: [
      {
        name: ENTRY_WORKER, modules: entryModules(entryPath), modulesRoot: HERE,
        compatibilityDate: LOCAL_COMPATIBILITY_DATE, compatibilityFlags: [...LOCAL_COMPATIBILITY_FLAGS],
        bindings: application ? appBindings(probeToken, info, application) : { LOCAL_PROBE_TOKEN: probeToken, LOCAL_DEV_INFO: { phase: 1, sha256: info.sha256 || "", bytes: info.bytes || 0 } },
        ...(application ? { kvNamespaces: { MC_KV: LOCAL_KV_ID } } : {}),
        outboundService: GUARD_WORKER,
      },
      {
        name: GUARD_WORKER, modules: true, script: GUARD_WORKER_SOURCE,
        compatibilityDate: LOCAL_COMPATIBILITY_DATE, compatibilityFlags: [...LOCAL_COMPATIBILITY_FLAGS],
        bindings: { REPORT_TOKEN: reportToken, SELF_TEST_TOKEN: selfTestToken },
        serviceBindings: { POLICY: policyHandler },
        outboundService: guardOutbound,
      },
    ],
  });
  opts.enableDevRegistry = false;
  opts.unsafeLocalExplorer = false;
  for (const w of opts.workers) w.dev.unsafeRegisterWorker = false;
  if (application && application.persistPath) opts.resourcePersistencePath = application.persistPath;
  assertRuntimeOptions(opts);
  return opts;
}

// Minimal identity metadata for the local selection page: stable id, display label, description, and whether the
// identity is expected to be able to log in. All other identity attributes stay in fixtures.mjs.
export const identityMenu = () => IDENTITIES.map((x) => ({ id: x.id, label: x.label, desc: x.desc, registered: !!x.inAccessList }));

function appBindings(probeToken, info, a) {
  if (!LOCAL_PUBLIC_URL.test(String(a.publicUrl || ""))) throw new Error("application.publicUrl must be http://127.0.0.1:<port>");
  if (!SYNTHETIC_VALUE.test(String(a.sessionSecret || "")) || a.sessionSecret.length < 32) throw new Error("application.sessionSecret must be a synthetic local-dev- value of 32+ characters");
  return {
    LOCAL_PROBE_TOKEN: probeToken,
    LOCAL_DEV_INFO: { phase: 2, mode: "app", sha256: info.sha256 || "", bytes: info.bytes || 0, identities: identityMenu() },
    SESSION_SECRET: a.sessionSecret,
    NOTION_TOKEN: "local-dev-notion-token",
    GOOGLE_CLIENT_ID: "local-dev-google-client-id",
    GOOGLE_CLIENT_SECRET: "local-dev-google-client-secret",
    ZOOM_ACCOUNT_ID: "local-dev-zoom-account",
    ZOOM_CLIENT_ID: "local-dev-zoom-client",
    ZOOM_CLIENT_SECRET: "local-dev-zoom-secret",
    PUBLIC_URL: a.publicUrl,
  };
}

const isInside = (child, parent) => {
  const rel = path.relative(parent, child);
  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
};
// Persistence may live only inside .state/ (launcher) or in a smoke-test temp directory; never anywhere else.
export function persistPathAllowed(p) {
  if (typeof p !== "string" || !p) return false;
  const abs = path.resolve(p);
  if (isInside(abs, STATE_DIR)) return true;
  return path.dirname(abs) === path.resolve(os.tmpdir()) && path.basename(abs).startsWith(SMOKE_PERSIST_PREFIX);
}

// Validate the converted (Miniflare 5) options. Throws with every violation.
export function assertRuntimeOptions(opts) {
  const errs = [];
  const text = JSON.stringify(opts, (k, v) => (typeof v === "function" ? "[function]" : typeof v === "symbol" ? String(v) : v));
  if (!opts || opts.host !== LOOPBACK_HOST) errs.push(`host must be ${LOOPBACK_HOST} (loopback only)`);
  if (opts.cf !== false) errs.push("cf must be false (no runtime metadata fetch)");
  if (opts.enableDevRegistry !== false) errs.push("dev registry must be disabled");
  if (!opts.telemetry || opts.telemetry.enabled !== false) errs.push("telemetry must be disabled");
  if (opts.unsafeDevRegistryPath) errs.push("dev registry path must not be set");
  if (/"remote(ProxyConnectionString)?"\s*:\s*(true|")/.test(text)) errs.push("remote bindings are not allowed");
  if (/"(crons|triggers|schedules|unsafeTriggerHandlers)"/.test(text)) errs.push("cron/trigger configuration is not allowed");
  const workers = Array.isArray(opts.workers) ? opts.workers : [];
  const byName = Object.fromEntries(workers.map((w) => [w.config && w.config.name, w]));
  const app = byName[ENTRY_WORKER], guard = byName[GUARD_WORKER];
  if (workers.length !== 2 || !app || !guard) errs.push("exactly the entry Worker and the Network Guard Worker are expected");
  if (workers[0] !== app) errs.push("the entry Worker must be the first (serving) Worker");
  const ob = app && app.dev && app.dev.outboundService;
  if (!ob || ob.type !== "worker" || ob.worker !== GUARD_WORKER) errs.push("the entry Worker's outboundService must be the Network Guard Worker");
  const gob = guard && guard.dev && guard.dev.outboundService;
  if (!gob || gob.type !== "fetcher" || typeof gob.handler !== "function") errs.push("the Network Guard Worker must have its own deny-all outboundService");
  const pol = guard && guard.config && guard.config.env && guard.config.env.POLICY;
  if (!pol || pol.type !== "fetcher" || typeof pol.handler !== "function") errs.push("the Network Guard Worker must have the POLICY handler binding");
  for (const w of workers) {
    const name = w.config && w.config.name;
    if (!w.dev || w.dev.unsafeRegisterWorker !== false) errs.push(`${name}: worker must not register in the dev registry`);
    if (w.dev && w.dev.remoteProxyConnectionString) errs.push(`${name}: remote proxy is not allowed`);
    const flags = (w.config && w.config.compatibilityFlags) || [];
    if (flags.length) errs.push(`${name}: compatibility flags are not approved (${flags.join(", ")})`);
    const info = w.config && w.config.env && w.config.env.LOCAL_DEV_INFO;
    const appMode = name === ENTRY_WORKER && !!info && !!info.value && info.value.mode === "app";
    for (const [b, v] of Object.entries((w.config && w.config.env) || {})) {
      if (PRODUCTION_BINDING_NAMES.includes(b)) {
        const value = v && v.type === "text" ? String(v.value) : null;
        const synthetic = value !== null && (b === "PUBLIC_URL" ? LOCAL_PUBLIC_URL.test(value) : SYNTHETIC_VALUE.test(value));
        if (!(appMode && APP_TEXT_BINDINGS.includes(b) && synthetic)) errs.push(`${name}: production binding ${b} is not allowed (only approved names with synthetic local-dev values, entry Worker, app mode)`);
      }
      if (v && v.type === "kv" && /^[0-9a-f]{32}$/i.test(String(v.id || ""))) errs.push(`${name}: KV binding ${b} uses a production-style namespace id`);
      else if (v && v.type === "kv" && !(appMode && b === "MC_KV" && v.id === LOCAL_KV_ID)) errs.push(`${name}: KV binding ${b} is not the approved local namespace`);
      if (v && v.type && !["text", "json", "fetcher", "kv"].includes(v.type)) errs.push(`${name}: binding ${b} has an unapproved type ${v.type}`);
    }
    if (name === GUARD_WORKER) continue;
    for (const [b, v] of Object.entries((w.config && w.config.env) || {})) if (v && v.type === "fetcher") errs.push(`${name}: service binding ${b} is not allowed on the entry Worker`);
  }
  if (opts.resourcePersistencePath !== undefined && !persistPathAllowed(opts.resourcePersistencePath)) errs.push("resource persistence path must be inside alat-uji/local-dev/.state (or a smoke-test temp directory)");
  for (const k of ["kvPersist", "cachePersist", "d1Persist", "r2Persist", "durableObjectsPersist", "unsafeEnableSharedStorage", "isolatedResourcePersistencePath"]) if (opts[k]) errs.push(`${k} is not allowed`);
  if (errs.length) throw Object.assign(new Error("unsafe runtime configuration:\n" + errs.map((e) => "  - " + e).join("\n")), { errors: errs });
  return true;
}

export const newToken = () => crypto.randomBytes(24).toString("hex");

export async function startRuntime(opts) {
  assertRuntimeOptions(opts);
  const mf = new Miniflare(opts);
  const url = await mf.ready;
  if (url.hostname !== LOOPBACK_HOST) {
    await mf.dispose();
    throw new Error("runtime is not bound to loopback");
  }
  return { mf, url };
}

// ------------------------------------------------------------------ local canaries (loopback only, for the preflight)
export async function startCanaries() {
  const hits = { http: 0, tcp: 0 };
  const httpServer = http.createServer((req, res) => { hits.http++; res.end("canary"); });
  const tcpSockets = new Set();
  const tcpServer = net.createServer((s) => { hits.tcp++; tcpSockets.add(s); s.on("close", () => tcpSockets.delete(s)); s.end("canary\n"); });
  await Promise.all([new Promise((r) => httpServer.listen(0, LOOPBACK_HOST, r)), new Promise((r) => tcpServer.listen(0, LOOPBACK_HOST, r))]);
  return {
    hits, httpPort: httpServer.address().port, tcpPort: tcpServer.address().port,
    close: () => {
      httpServer.closeAllConnections();
      for (const s of tcpSockets) s.destroy();
      return Promise.all([new Promise((r) => httpServer.close(r)), new Promise((r) => tcpServer.close(r))]);
    },
  };
}

export async function probe(mf, url, probeToken, pathAndQuery, headers = {}) {
  const r = await mf.dispatchFetch(new URL(pathAndQuery, url), { headers: { "x-local-probe-token": probeToken, ...headers } });
  return r.json();
}

// Mandatory isolation preflight (also re-run by smoke.mjs). Returns a list of failures (empty = pass).
export async function runIsolationPreflight({ mf, url, probeToken, selfTestToken, events, canaries }) {
  const fails = [];
  const start = { ...canaries.hits };
  const ok = await probe(mf, url, probeToken, "/__dev/probe/fetch?u=" + encodeURIComponent("https://mock-ok.local-dev.test/"));
  if (!(ok.ok && ok.status === 200 && ok.mock)) fails.push("allowed synthetic destination was not answered by its mock");
  const unknown = await probe(mf, url, probeToken, "/__dev/probe/fetch?u=" + encodeURIComponent("https://unknown.local-dev.test/"));
  if (!(unknown.ok && unknown.status === 403 && unknown.guard === "denied")) fails.push("unknown destination was not denied by the guard");
  await probe(mf, url, probeToken, "/__dev/probe/fetch?u=" + encodeURIComponent(`http://${LOOPBACK_HOST}:${canaries.httpPort}/`));
  const tcp = await probe(mf, url, probeToken, "/__dev/probe/connect?t=" + encodeURIComponent(`${LOOPBACK_HOST}:${canaries.tcpPort}`));
  if (tcp.connected) fails.push("a TCP connection was established through the runtime");
  const self = await probe(mf, url, probeToken, "/__dev/probe/fetch?u=" + encodeURIComponent(`https://${GUARD_SELF_TEST_HOST}/`), { "x-local-guard-self-test": selfTestToken });
  if (!(self.status === 403 && events.some((e) => e.kind === "guard-own-outbound-denied"))) fails.push("the Network Guard Worker's own outbound request was not denied");
  if (!events.some((e) => e.kind === "tcp-denied")) fails.push("the guard did not report the refused TCP connection");
  if (canaries.hits.http !== start.http || canaries.hits.tcp !== start.tcp) fails.push("a loopback canary was reached");
  return fails;
}

// ------------------------------------------------------------------ local state (.state/), lock and seed
const samePath = (a, b) => (process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b);
// .state must be a real directory at its expected place: no symbolic link, no junction, no redirection.
export function assertStateDir(dir = STATE_DIR) {
  const st = fs.lstatSync(dir);
  if (st.isSymbolicLink() || !st.isDirectory()) throw new Error(`${dir} must be a plain directory (no symbolic link or junction)`);
  if (!samePath(fs.realpathSync.native(dir), path.resolve(dir))) throw new Error(`${dir} resolves to another location`);
  return true;
}
export function ensureStateDir() {
  if (!fs.existsSync(STATE_DIR)) fs.mkdirSync(STATE_DIR);
  return assertStateDir();
}
// Synthetic session secret, generated once per local state (reset.mjs removes it). Never printed.
export function loadLocalSecrets() {
  ensureStateDir();
  if (fs.existsSync(SECRETS_FILE)) {
    const s = JSON.parse(fs.readFileSync(SECRETS_FILE, "utf8"));
    if (SYNTHETIC_VALUE.test(String(s.sessionSecret || "")) && s.sessionSecret.length >= 32) return s;
    throw new Error(".state/local-secrets.json is invalid: run `npm run reset` to recreate the local state");
  }
  const s = { note: "synthetic local development secret (T7B.2); never a production value", sessionSecret: "local-dev-" + crypto.randomBytes(24).toString("hex") };
  fs.writeFileSync(SECRETS_FILE, JSON.stringify(s, null, 2) + "\n", { mode: 0o600, flag: "wx" });
  return s;
}
export const pidAlive = (pid) => {
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; }
};
export function readLock() {
  try { return JSON.parse(fs.readFileSync(LOCK_FILE, "utf8")); } catch { return null; }
}
export function writeLock(port) {
  const old = readLock();
  if (old && Number.isInteger(old.pid) && old.pid !== process.pid && pidAlive(old.pid)) throw new Error(`a local server is already running (pid ${old.pid}, port ${old.port}); stop it with Ctrl+C first`);
  fs.writeFileSync(LOCK_FILE, JSON.stringify({ pid: process.pid, port, startedAt: new Date().toISOString() }) + "\n");
}
export function removeLock() {
  const l = readLock();
  if (l && l.pid === process.pid) fs.rmSync(LOCK_FILE, { force: true });
}

// Seed only an EMPTY local store; a store that already holds data (seeded earlier or changed by the developer) is kept.
// Forum posts are created through the application's own API after an application login (original formats).
export async function seedIfEmpty({ mf, url, probeToken }) {
  const kv = await mf.getKVNamespace("MC_KV", ENTRY_WORKER);
  if ((await kv.get(SEED_MARKER_KEY)) !== null) return { seeded: false, reason: "already seeded (kept)" };
  if ((await kv.list({ limit: 1 })).keys.length) return { seeded: false, reason: "local store not empty (kept, no seed marker)" };
  const seed = kvSeed();
  const marker = seed[SEED_MARKER_KEY];
  delete seed[SEED_MARKER_KEY];
  for (const [k, v] of Object.entries(seed)) await kv.put(k, typeof v === "string" ? v : JSON.stringify(v));
  let posts = 0;
  for (const p of FORUM_POSTS) {
    const s = await probe(mf, url, probeToken, "/__dev/probe/session?as=" + encodeURIComponent(p.as));
    if (!s.cookie) throw new Error(`seed: application login for identity "${p.as}" failed`);
    const r = await mf.dispatchFetch(new URL(`/api/projects/${p.pid}/chat`, url), {
      method: "POST", headers: { cookie: s.cookie, "x-mc": "1", "content-type": "application/json" }, body: JSON.stringify({ text: p.text }),
    });
    await r.arrayBuffer();
    if (r.status !== 200) throw new Error(`seed: forum post as "${p.as}" answered ${r.status}`);
    posts++;
  }
  await kv.put(SEED_MARKER_KEY, JSON.stringify(marker));
  return { seeded: true, keys: Object.keys(seed).length + 1, posts };
}

// ------------------------------------------------------------------ launcher
const PROD_CREDENTIAL_ENV = ["CLOUDFLARE_API_TOKEN", "CF_API_TOKEN", "CLOUDFLARE_API_KEY", "CF_API_KEY"];

async function main() {
  const argPort = process.argv.indexOf("--port");
  const port = argPort > 0 ? Number(process.argv[argPort + 1]) : DEFAULT_PORT;
  if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error("--port must be an integer between 1024 and 65535");
  const present = PROD_CREDENTIAL_ENV.filter((k) => process.env[k]);
  if (present.length) throw new Error(`Cloudflare credential environment variable(s) set (${present.join(", ")}): unset them; the local runtime never needs an account`);
  ensureStateDir();
  const running = readLock();
  if (running && Number.isInteger(running.pid) && pidAlive(running.pid)) throw new Error(`a local server is already running (pid ${running.pid}, port ${running.port}); stop it with Ctrl+C first`);

  console.log("1/5 prepare: validating dist/worker.js and its provenance …");
  try {
    await prepare();
  } catch (e) {
    throw Object.assign(new Error("no valid prepared artifact:\n" + (e.errors || [e.message]).map((x) => "  - " + x).join("\n") + "\n" + BUILD_HINT), { errors: e.errors || [e.message] });
  }
  const { record } = loadPrepared();
  console.log(`    OK — ${record.artifact.bytes} bytes, sha256 ${record.artifact.sha256}`);

  console.log("2/5 runtime: starting workerd (loopback only, network guard, local KV in .state/, no account) …");
  const events = [];
  const onEvent = (e) => {
    events.push(e);
    if (e.kind === "mocked" && e.status === 404) console.log(`    mock: unknown endpoint rejected (${e.host})`);
    else if (e.kind !== "mocked") console.log(`    guard: ${e.kind}${e.reason ? " — " + e.reason : ""}${e.host ? ` (${e.scheme || "?"}://${e.host}${e.port ? ":" + e.port : ""})` : ""}`);
  };
  const tokens = { probeToken: newToken(), reportToken: newToken(), selfTestToken: newToken() };
  const { mocks } = createAppMocks();
  const opts = buildRuntimeOptions({
    port, ...tokens, info: record.artifact,
    policyHandler: createPolicyHandler({ mocks, reportToken: tokens.reportToken, onEvent }),
    guardOutbound: createGuardOutboundDeny(onEvent),
    application: { publicUrl: `http://${LOOPBACK_HOST}:${port}`, sessionSecret: loadLocalSecrets().sessionSecret, persistPath: PERSIST_DIR },
  });
  const { mf, url } = await startRuntime(opts);
  writeLock(port);
  const stop = async (code) => { removeLock(); await mf.dispose().catch(() => {}); process.exit(code); };
  process.on("SIGINT", () => stop(0));
  process.on("SIGTERM", () => stop(0));

  console.log("3/5 isolation preflight (gate closed until it passes) …");
  const canaries = await startCanaries();
  let fails;
  try {
    fails = await runIsolationPreflight({ mf, url, ...tokens, events, canaries });
  } finally {
    await canaries.close();
  }
  if (fails.length) {
    console.error("dev: REFUSED — network isolation preflight failed:\n" + fails.map((f) => "  - " + f).join("\n"));
    return stop(1);
  }
  await probe(mf, url, tokens.probeToken, "/__dev/gate/open");
  console.log("4/5 local data: synthetic seed only if the local store is empty …");
  let seed;
  try {
    seed = await seedIfEmpty({ mf, url, probeToken: tokens.probeToken });
  } catch (e) {
    console.error("dev: REFUSED — " + e.message + "\n    run `npm --prefix alat-uji/local-dev run reset` (with the server stopped) and start again");
    return stop(1);
  }
  console.log(seed.seeded ? `    seeded: ${seed.keys} keys, ${seed.posts} forum posts` : `    kept existing local data (${seed.reason})`);
  console.log(`5/5 ready — open http://${LOOPBACK_HOST}:${url.port}/__dev/ and choose a test identity (synthetic data only)`);
  console.log("    press Ctrl+C to stop");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error("dev: REFUSED — " + (e.errors ? e.message : (e && e.message) || e));
    process.exit(1);
  });
}
