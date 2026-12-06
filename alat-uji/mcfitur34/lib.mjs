// MCFITUR-34 — shared helpers for the generated-artifact suites (test tool only, never shipped).
// Reuses the MCFITUR-33 fixtures unchanged (alat-uji/mcfitur33/fixtures.mjs). Node.js built-in modules only.
//
//   * loadArtifact(): copies the generated artifact byte-for-byte into an OS temp folder (only so Node loads it as an ES
//     module) — EXACT. instrument(): separate temp copy = exact bytes + one appended export line, after checking that
//     every exported binding's anchor occurs exactly once — INSTRUMENTED (labelled; never written to dist/ or src/).
//   * scenario(): fresh mock KV / Cache API / network per scenario, deterministic clock (+1 simulated week per scenario
//     so isolate TTL caches are stale, exactly as in MCFITUR-33), business checks, metrics, unexpected-network gate.
//   * writeResult(): result JSON tagged with the verification run id (stale-result protection in verify-all.mjs).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as F from "../mcfitur33/fixtures.mjs";

export { F };
export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, "..", "..");
export const CANON = { sha256: "6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0", bytes: 1362976 };
export const RUN_ID = process.env.MC34_RUN_ID || "standalone-" + process.pid;
const BASE = Date.parse("2026-12-07T02:00:00Z"); // Monday 09:00 WIB (same base as MCFITUR-33)
const WEEK = 7 * 864e5;

// ---------------------------------------------------------------- artifact
export function artifactPath() {
  const p = process.env.MC34_DIST ? path.resolve(process.env.MC34_DIST) : path.join(ROOT, "dist", "worker.js");
  if (!fs.existsSync(p)) throw new Error(`generated artifact not found: ${path.relative(ROOT, p) || p} — run: node scripts/build.mjs`);
  return p;
}
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur34-"));
process.on("exit", () => { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch {} });
export const tmpDir = () => TMP;

export async function loadArtifact() {
  const src = artifactPath();
  const bytes = fs.readFileSync(src);
  const exact = path.join(TMP, "worker.mjs");
  fs.writeFileSync(exact, bytes);
  if (!fs.readFileSync(exact).equals(bytes)) throw new Error("temporary exact copy differs from the generated artifact");
  const mod = await import(pathToFileURL(exact).href);
  const meta = { path: path.relative(ROOT, src).split(path.sep).join("/"), bytes: bytes.length, sha256: F.sha(bytes), canonical: F.sha(bytes) === CANON.sha256 && bytes.length === CANON.bytes };
  return { mod, bytes, meta, exactPath: exact, reload: (tagName) => import(pathToFileURL(exact).href + "?isolate=" + tagName) };
}

// Instrumentation anchors: binding name -> line that must occur EXACTLY once in the artifact.
export const ANCHORS = { Ht: "  Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0 };" };
export function instrument(bytes, names, anchors = ANCHORS) {
  const text = bytes.toString("utf8");
  for (const n of names) {
    const a = anchors[n];
    if (!a) throw new Error(`instrumentation: no anchor defined for ${n}`);
    const count = text.split(a).length - 1;
    if (count !== 1) throw new Error(`instrumentation anchor for ${n} ${count === 0 ? "missing" : "ambiguous (" + count + "×)"}`);
  }
  const suffix = `\nexport { ${names.map((n) => `${n} as __mc34${n}`).join(", ")} };\n`;
  const out = Buffer.concat([bytes, Buffer.from(suffix)]);
  if (!out.subarray(0, bytes.length).equals(bytes)) throw new Error("instrumented copy does not start with the exact artifact bytes");
  return { buffer: out, suffix };
}
export async function loadInstrumented(bytes, names) {
  const { buffer, suffix } = instrument(bytes, names);
  const p = path.join(TMP, `worker-instrumented-${names.join("-")}.mjs`);
  fs.writeFileSync(p, buffer);
  return { mod: await import(pathToFileURL(p).href), suffix };
}

// ---------------------------------------------------------------- runtime + scenarios
const RealDate = globalThis.Date; // captured before the deterministic clock is installed (wall clock for result files)
F.installRuntime();
export const net = F.createNet();
globalThis.fetch = net.fetch;
let caches = F.createCaches();
globalThis.caches = { default: caches.default };
const unhandled = [];
process.on("unhandledRejection", (e) => unhandled.push(String((e && e.message) || e).slice(0, 160)));
export const unhandledRejections = () => unhandled.slice();

let idx = 0;
export const members = (n) => Array.from({ length: n }, (_, i) => F.user(i + 1));
export const GOOGLE = { google_refresh_token: "offline-refresh-token", google_account: { name: "Akun Komunitas Uji" } };
export const notifs = (kv, u) => kv.json("notif:" + String(u.email || u).toLowerCase()) || [];
export const proj = (kv, pid = F.PID) => kv.json("proj:" + pid);
export const nmail = (list, mode) => Object.fromEntries(list.map((u) => ["nmail:" + u.email, { mode }]));
export const projSeed = (ms, extra = {}, projExtra = {}) => ({ ["proj:" + F.PID]: F.project(ms, projExtra), projidx: [F.PID], ...extra });

export function metrics(sc) {
  const s = sc.kv.stats, n = { ...net.n };
  const sum = (re) => Object.entries(n).filter(([k]) => re.test(k)).reduce((a, [, v]) => a + v, 0);
  return {
    fetch: sc.counters.fetch, scheduled: sc.counters.scheduled,
    kvReads: s.ops.get.ok + s.ops.getWithMetadata.ok, kvWrites: s.ops.put.ok, kvDeletes: s.ops.delete.ok, kvLists: s.ops.list.ok,
    kvFailed: s.ops.get.fail + s.ops.getWithMetadata.fail + s.ops.put.fail + s.ops.delete.fail + s.ops.list.fail,
    notifWrites: s.cat["notif:*"]?.put || 0, projWrites: s.cat["proj:*"]?.put || 0,
    cacheOps: caches.st.match + caches.st.put + caches.st.delete,
    notion: n.notion || 0, googleToken: sum(/^google token/), googleApi: sum(/^google (calendar|drive|other|gmail send|gmail batch|userinfo)/),
    gmailMessages: n["gmail messages"] || 0, zoomToken: n["zoom token"] || 0, zoomApi: n["zoom api"] || 0, push: n["push send"] || 0,
    retryDelays: F.clock.timers.filter((t) => t >= 200).length,
    unexpectedNetwork: net.unexpected.length - sc.unexpectedAtStart,
  };
}

// Runs one isolated scenario. body(sc, ck) performs requests and business checks; returns optional observations.
export async function scenario(id, people, seed, body, { kvOpts, mod, extraMods = {} } = {}) {
  if (!mod) throw new Error("scenario(): module required");
  idx++;
  F.resetRuntime(new Date(BASE + idx * WEEK).toISOString());
  Object.assign(net, { n: {}, people: [F.KOOR, ...people], notionFault: null, pushStatus: () => 201, gmailFail: false, notionRetries: 0, notionPages: 0, gmailMessages: 0 });
  caches = F.createCaches();
  globalThis.caches = { default: caches.default };
  const kv = F.createKV(seed, kvOpts || undefined);
  const sc = { id, kv, env: F.newEnv(kv), counters: { fetch: 0, scheduled: 0 }, statuses: [], bgRejected: 0, unexpectedAtStart: net.unexpected.length, net, extraMods };
  const checks = [];
  const ck = (ok, label, info = "") => { checks.push({ ok: !!ok, label, info: String(info) }); return !!ok; };
  sc.call = async (method, p, o = {}, m = mod) => {
    const r = await F.call(m, o.env || sc.env, method, p, { ...o, counters: sc.counters });
    sc.statuses.push(r.status);
    sc.bgRejected += r.bgRejected;
    return r;
  };
  sc.as = async (who) => F.sessionCookie(who);
  sc.cron = async (cron) => { const r = await F.scheduled(mod, sc.env, cron, sc.counters); sc.bgRejected += r.bgRejected; return r; };
  let observed;
  const q = await F.quiet(async () => {
    try { observed = await body(sc, ck); } catch (e) { ck(false, "scenario completed without an exception", (e && (e.stack || e.message)) || e); }
  });
  const m = metrics(sc);
  ck(m.unexpectedNetwork === 0, "no unexpected network access (counted independently of application error handling)", m.unexpectedNetwork);
  return { id, ok: checks.every((c) => c.ok), checks, metrics: m, observed: observed || null, logs: q.lines };
}

// Warm the isolate-permanent Web Push VAPID key once (identical to MCFITUR-33), so push counts are per-scenario.
export async function warmup(mod) {
  const ms = members(2);
  const sub = await F.pushSub(0);
  await scenario("warmup", ms, { ...projSeed(ms), ["push:" + ms[1].email]: [sub] }, async (sc) => sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: await sc.as(ms[0]), body: { text: "warm" } }), { mod });
}

// ---------------------------------------------------------------- results
export function writeResult(name, data) {
  const dir = path.join(HERE, "work");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, name + ".json");
  fs.writeFileSync(file, JSON.stringify({ runId: RUN_ID, wallClock: new RealDate(RealDate.now()).toISOString(), ...data }, null, 1));
  return path.relative(ROOT, file).split(path.sep).join("/");
}

export const fmt = (status, label, info = "") => `${status.padEnd(10)} ${label}${info !== "" && info !== undefined ? "  — " + info : ""}`;
