// MCFITUR-33 — offline quota measurement harness (measurement only; no fixes, no application changes).
//
// usage (from notion-setup/, after `node scripts/build.mjs`):
//   node alat-uji/mcfitur33/measure-quota.mjs            full run → alat-uji/mcfitur33/work/quota-results.json
//   node alat-uji/mcfitur33/measure-quota.mjs --repro    full run twice in child processes, compare deterministic output
//   (internal) --child-cold   one scenario in a fresh process (true cold module) — used to validate the reset method
//   (internal) --stdout       print the results JSON instead of writing work/
//
// What is measured:
//   * EXACT artifact: dist/worker.js copied byte-for-byte to an OS temp folder (only so Node loads it as an ES module)
//     and driven through its real exported fetch()/scheduled() handlers. KV counts are calls that reach the RAW mock
//     binding = what Cloudflare would see (the Worker's own isolate cache Ui answers some reads before that).
//   * INSTRUMENTED copy (separate, labelled): the same bytes + one appended line `export { Ht as __mcHt };` so the
//     Worker's internal Ui counters (cache hits, skipped writes) can be read. Used only for the "application-level KV
//     calls" table; its raw counts are asserted equal to the exact artifact's.
//   * Frontend: app.js (asset Fn) decoded from the verified artifact; original functions and interval statements run in
//     the existing fnsandbox (fake DOM, virtual timers). Reported as SIMULATED frontend behaviour, not browser traffic.
// Offline only. Synthetic users (example.test). Unknown hosts fail the run. Node.js built-in modules only.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as F from "./fixtures.mjs";
import * as S from "../mcfitur31/fnsandbox.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const DIST = path.join(ROOT, "dist", "worker.js");
const CANON = { sha256: "6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0", bytes: 1362976 };
const ARGV = process.argv.slice(2);
const MODE = ARGV.includes("--repro") ? "repro" : ARGV.includes("--child-cold") ? "child" : "main";
const TO_STDOUT = ARGV.includes("--stdout") || MODE === "child";
const BASE = Date.parse("2026-12-07T02:00:00Z"); // Monday 09:00 WIB
const WEEK = 7 * 864e5;

// ============================================================ reproducibility mode
if (MODE === "repro") {
  const runs = [1, 2].map(() => spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--stdout"], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024, cwd: ROOT }));
  const det = (r) => { const j = JSON.parse(r.stdout); delete j.meta.elapsedMs; return JSON.stringify(j); };
  const okRun = runs.every((r) => r.status === 0);
  const same = okRun && det(runs[0]) === det(runs[1]);
  console.log(`${okRun ? "PASS" : "FAIL"}  two independent harness runs exited 0`);
  console.log(`${same ? "PASS" : "FAIL"}  deterministic results identical across runs  — sha256 ${okRun ? F.sha(det(runs[0])).slice(0, 16) + " / " + F.sha(det(runs[1])).slice(0, 16) : "n/a"}`);
  if (!okRun) runs.forEach((r, i) => console.log(`run ${i + 1} stderr:`, (r.stderr || "").slice(0, 800)));
  process.exit(okRun && same ? 0 : 1);
}

// ============================================================ integrity (before)
const fingerprintDir = (dir, skip = () => false) => {
  const out = [];
  const walk = (d) => { for (const n of fs.readdirSync(d).sort()) { const p = path.join(d, n); if (skip(p)) continue; fs.statSync(p).isDirectory() ? walk(p) : out.push(path.relative(ROOT, p).split(path.sep).join("/") + ":" + F.sha(fs.readFileSync(p))); } };
  walk(dir);
  return F.sha(out.join("\n"));
};
const snapshotRepo = () => ({
  dist: fs.existsSync(DIST) ? { sha256: F.sha(fs.readFileSync(DIST)), bytes: fs.statSync(DIST).size } : null,
  legacy: fingerprintDir(path.join(ROOT, "src", "legacy")),
  tests31: fingerprintDir(path.join(ROOT, "alat-uji", "mcfitur31"), (p) => /[\\/]work$/.test(p)),
  scripts: fingerprintDir(path.join(ROOT, "scripts")),
});
const R0 = snapshotRepo();
const out = { meta: {}, integrity: [], scenarios: [], fanout: [], fanoutFits: [], variants28: [], history: [], failures: [], concurrency: [], appLevel: [], coldModule: null, frontend: null, idle: [], network: {} };
const chk = (arr, ok, label, info = "") => { arr.push({ ok: !!ok, label, info: String(info) }); return !!ok; };
if (!chk(out.integrity, R0.dist && R0.dist.sha256 === CANON.sha256 && R0.dist.bytes === CANON.bytes, "before: dist/worker.js equals the canonical MCFITUR-31 artifact (sha256 + size)", R0.dist ? `${R0.dist.sha256.slice(0, 16)}… ${R0.dist.bytes} B` : "missing — run node scripts/build.mjs")) {
  console.error("FAIL  dist/worker.js is missing or not canonical — measurement aborted (mandatory verification).");
  process.exit(1);
}

// ============================================================ runtime + modules
F.installRuntime();
const net = F.createNet();
globalThis.fetch = net.fetch;
let caches = F.createCaches();
globalThis.caches = { default: caches.default };
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur33-"));
const bytes = fs.readFileSync(DIST);
const EXACT = path.join(TMP, "worker.mjs");
const INSTR = path.join(TMP, "worker-instrumented.mjs");
const SUFFIX = "\nexport { Ht as __mcHt };\n";
fs.writeFileSync(EXACT, bytes);
fs.writeFileSync(INSTR, Buffer.concat([bytes, Buffer.from(SUFFIX)]));
chk(out.integrity, F.sha(fs.readFileSync(EXACT)) === CANON.sha256, "temporary exact copy is byte-identical to dist/worker.js (no bytes added)");
chk(out.integrity, fs.readFileSync(INSTR).subarray(0, bytes.length).equals(bytes) && fs.statSync(INSTR).size === bytes.length + SUFFIX.length, "instrumented copy = exact bytes + one appended export line only (separate file, labelled)");
const mod = await import(pathToFileURL(EXACT).href);
const t0 = performance.now();

// ============================================================ scenario runner
let idx = 0;
const members = (n) => Array.from({ length: n }, (_, i) => F.user(i + 1));
const GOOGLE = { google_refresh_token: "offline-refresh-token", google_account: { name: "Akun Komunitas Uji" } };
const SUBS = await Promise.all(Array.from({ length: 40 }, (_, i) => F.pushSub(i)));
const unhandled = [];
process.on("unhandledRejection", (e) => unhandled.push(String((e && e.message) || e).slice(0, 160)));
function newScenario(people, seed, kvOpts) {
  idx++;
  F.resetRuntime(new Date(BASE + idx * WEEK).toISOString()); // every scenario starts one week later: all TTL caches in the isolate are stale
  net.n = {}; net.people = [F.KOOR, ...people]; net.notionFault = null; net.pushStatus = () => 201; net.gmailFail = false; net.notionRetries = 0; net.notionPages = 0; net.gmailMessages = 0;
  net.unexpectedAtStart = net.unexpected.length;
  caches = F.createCaches();
  globalThis.caches = { default: caches.default };
  const kv = F.createKV(seed, kvOpts || undefined);
  return { kv, env: F.newEnv(kv), counters: { fetch: 0, scheduled: 0 }, statuses: [], logs: [] };
}
function metrics(sc) {
  const s = sc.kv.stats;
  const n = { ...net.n };
  const sum = (re) => Object.entries(n).filter(([k]) => re.test(k)).reduce((a, [, v]) => a + v, 0);
  const cat = {};
  for (const [c, v] of Object.entries(s.cat)) cat[c] = Object.fromEntries(Object.entries(v).filter(([, x]) => x));
  const repeated = {};
  for (const [k, c] of s.keyGets) if (c > 1) { const kc = F.keyCat(k); repeated[kc] = Math.max(repeated[kc] || 0, c); }
  return {
    worker: { fetch: sc.counters.fetch, scheduled: sc.counters.scheduled, statuses: sc.statuses, bgRejected: sc.bgRejected || 0 },
    kv: {
      ops: s.ops,
      estBillable: { reads: s.ops.get.ok + s.ops.getWithMetadata.ok, writes: s.ops.put.ok, deletes: s.ops.delete.ok, lists: s.ops.list.ok },
      failed: s.ops.get.fail + s.ops.getWithMetadata.fail + s.ops.put.fail + s.ops.delete.fail + s.ops.list.fail,
      byCategory: cat, repeatedReadMaxByCategory: repeated, bytesPut: s.bytesPut,
    },
    cache: caches.st,
    external: {
      notion: n.notion || 0, notionByEndpoint: Object.fromEntries(Object.entries(n).filter(([k]) => k.startsWith("notion "))), notionRetries: net.notionRetries, notionPaginationPages: net.notionPages,
      googleToken: sum(/^google token/), googleApi: sum(/^google (calendar|drive|other|gmail send|gmail batch|userinfo)/), gmailBatchRequests: n["google gmail batch"] || 0, gmailMessages: n["gmail messages"] || 0,
      zoomToken: n["zoom token"] || 0, zoomApi: n["zoom api"] || 0, pushRequests: n["push send"] || 0,
    },
    retryDelaysRequested: F.clock.timers.filter((t) => t >= 200).length,
    unexpectedNetwork: net.unexpected.length - net.unexpectedAtStart,
    workerLogLines: { total: sc.logs.length, kvPutFailed: sc.logs.filter((l) => /KV put gagal/.test(l)).length },
  };
}
async function run(list, id, title, people, seed, body, { kvOpts, mod: m = mod } = {}) {
  const sc = newScenario(people, seed, kvOpts);
  const checks = [];
  const ck = (ok, label, info = "") => chk(checks, ok, label, info);
  sc.call = async (method, p, o = {}) => {
    const r = await F.call(m, sc.env, method, p, { ...o, counters: sc.counters });
    sc.statuses.push(r.status);
    sc.bgRejected = (sc.bgRejected || 0) + r.bgRejected;
    return r;
  };
  sc.cron = async (cron) => { const r = await F.scheduled(m, sc.env, cron, sc.counters); sc.bgRejected = (sc.bgRejected || 0) + r.bgRejected; return r; };
  let extra;
  const q = await F.quiet(async () => {
    try { extra = await body(sc, ck); } catch (e) { ck(false, "scenario completed without an exception", e.stack || e.message); }
  });
  sc.logs = q.lines;
  const mt = metrics(sc);
  ck(mt.unexpectedNetwork === 0, "no unexpected network access", mt.unexpectedNetwork);
  const rec = { id, title, status: checks.every((c) => c.ok) ? "MEASURED" : "NOT VERIFIED", checks, metrics: mt, ...(extra || {}) };
  list.push(rec);
  return { rec, sc };
}
const notifs = (kv, u) => kv.json("notif:" + String(u.email || u).toLowerCase()) || [];
const proj = (kv) => kv.json("proj:" + F.PID);
const google = (on) => (on ? GOOGLE : {});

// ============================================================ child cold-module mode
const forum28 = async (list, id, m = mod) => {
  const ms = members(28);
  return run(list, id, "forum message, 28 members, Google disconnected, no push", ms, { ["proj:" + F.PID]: F.project(ms), projidx: [F.PID] }, async (sc, ck) => {
    const r = await sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(ms[0]), body: { text: "Pesan uji" } });
    ck(r.status === 200 && r.json?.ok, "HTTP 200 ok:true");
    ck(proj(sc.kv).chat.length === 1, "message persisted in proj:*");
    ck(ms.slice(1).every((u) => notifs(sc.kv, u).length === 1) && notifs(sc.kv, ms[0]).length === 0, "27 recipients notified once, sender excluded");
  }, { mod: m });
};
if (MODE === "child") {
  // fresh process: the module below is imported for the first time → true cold isolate state (no warm-up)
  const cold = mod; // first use of the module in this fresh process
  const list = [];
  await forum28(list, "cold", cold);
  process.stdout.write(JSON.stringify(list[0]));
  fs.rmSync(TMP, { recursive: true, force: true });
  process.exit(0);
}

// ============================================================ warm-up (isolate-permanent caches, see report)
// The Worker keeps its Web Push VAPID key in a module variable for the lifetime of the isolate (first push in a cold
// isolate: +1 KV get of "vapid", +1 put if it does not exist yet). Warm it once so per-scenario push counts are stable;
// the true cold-module cost is measured separately (--child-cold).
{
  const ms = members(2);
  await run([], "warmup", "warm-up push key", ms, { ["proj:" + F.PID]: F.project(ms), ["push:" + ms[1].email]: [SUBS[0]] }, async (sc) => sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(ms[0]), body: { text: "warm" } }));
}

// ============================================================ Phase 4 — notification fan-out matrix
const SIZES = [1, 5, 10, 28, 50, 100];
const ACTIONS = {
  forum1: { label: "one forum message", recipients: (n) => n - 1 },
  forum10: { label: "ten sequential forum messages (60 s apart, same isolate)", recipients: (n) => 10 * (n - 1) },
  mentionAll: { label: "forum message tagging all members", recipients: (n) => n - 1 },
  reply: { label: "forum reply to a member's message", recipients: (n) => n - 1 },
  taskCreate1: { label: "task created with 1 other assignee", recipients: (n) => (n > 1 ? 1 : 0) },
  taskCreateAll: { label: "task created assigning every member (capped at 30 by mcPjAsg)", recipients: (n) => Math.min(30, n) - 1 },
  taskStatus: { label: "task status update (no assignee change)", recipients: () => 0 },
  taskReassign: { label: "task re-assigned to 1 new member", recipients: (n) => (n > 1 ? 1 : 0) },
};
async function fanout(list, size, action, { googleOn = false, mod: m = mod, tagSuffix = "" } = {}) {
  const ms = members(size);
  const chatSeed = action === "reply" && size > 1 ? [{ id: "c0001", at: "2026-12-01T00:00:00Z", name: ms[1].name, email: ms[1].email, text: "Pesan awal" }] : [];
  const seed = { ["proj:" + F.PID]: F.project(ms, { chat: chatSeed }), projidx: [F.PID], ...google(googleOn) };
  const expR = ACTIONS[action].recipients(size);
  return run(list, `${action}/${size}${googleOn ? "/google" : ""}${tagSuffix}`, ACTIONS[action].label, ms, seed, async (sc, ck) => {
    const ckS = await F.sessionCookie(ms[0]);
    const before = proj(sc.kv);
    let r;
    if (action === "forum1" || action === "forum10") {
      const k = action === "forum1" ? 1 : 10;
      for (let i = 0; i < k; i++) {
        if (i) F.advance(60e3);
        r = await sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: ckS, body: { text: "Pesan uji " + i } });
        ck(r.status === 200 && r.json?.ok, `message ${i + 1}: HTTP 200 ok:true`);
      }
      ck(proj(sc.kv).chat.length === k, `${k} message(s) persisted`);
      ck(ms.slice(1).every((u) => notifs(sc.kv, u).length === k), `every other member has exactly ${k} notification(s)`);
    } else if (action === "mentionAll") {
      r = await sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: ckS, body: { text: "@semua", all: true } });
      ck(r.status === 200 && proj(sc.kv).chat[0]?.all === true, "HTTP 200, message flagged all");
      ck(ms.slice(1).every((u) => notifs(sc.kv, u).length === 1 && /menandai semua/.test(notifs(sc.kv, u)[0].title)), "each other member: 1 'menandai semua' notification (no duplicate from the 'rest' call)");
    } else if (action === "reply") {
      r = await sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: ckS, body: { text: "Balasan", replyTo: size > 1 ? "c0001" : undefined } });
      ck(r.status === 200 && proj(sc.kv).chat.length === chatSeed.length + 1, "HTTP 200, reply persisted");
      if (size > 1) ck(/membalas/.test(notifs(sc.kv, ms[1])[0]?.title || "") && notifs(sc.kv, ms[1]).length === 1, "replied-to author: exactly 1 'membalas' notification");
      ck(ms.slice(2).every((u) => notifs(sc.kv, u).length === 1), "all other members: exactly 1 notification");
    } else if (action === "taskCreate1" || action === "taskCreateAll") {
      const as = action === "taskCreate1" ? (size > 1 ? [ms[1].email] : []) : ms.map((u) => u.email);
      r = await sc.call("POST", `/api/projects/${F.PID}/tasks`, { cookie: ckS, body: { title: "Tugas baru", assignees: as, deadline: "2026-12-20" } });
      const t = r.json?.task;
      ck(r.status === 200 && t && proj(sc.kv).tasks.length === before.tasks.length + 1, "HTTP 200, task persisted");
      const notified = ms.filter((u) => notifs(sc.kv, u).length).length;
      ck(notified === expR, "notified assignees = expected (creator excluded, cap 30)", `${notified}/${expR}`);
    } else if (action === "taskStatus") {
      r = await sc.call("PATCH", `/api/projects/${F.PID}/tasks/t0001`, { cookie: ckS, body: { status: "Selesai" } });
      const t = proj(sc.kv).tasks[0];
      ck(r.status === 200 && t.status === "Selesai" && t.completedAt, "HTTP 200, status + completedAt persisted");
      ck(ms.every((u) => notifs(sc.kv, u).length === 0), "no notification produced by a status-only update");
    } else if (action === "taskReassign") {
      r = await sc.call("PATCH", `/api/projects/${F.PID}/tasks/t0001`, { cookie: ckS, body: { assignees: size > 1 ? [ms[1].email] : [] } });
      ck(r.status === 200 && JSON.stringify(proj(sc.kv).tasks[0].assignees) === JSON.stringify(size > 1 ? [ms[1].email] : []), "HTTP 200, assignees persisted");
      ck(ms.filter((u) => notifs(sc.kv, u).length).length === expR, "only the newly assigned member notified");
    }
    const got = ms.reduce((a, u) => a + notifs(sc.kv, u).length, 0);
    ck(got === expR, "total notifications written = expected recipients", `${got}/${expR}`);
    return { size, action, googleOn, recipients: expR };
  }, { mod: m });
}
for (const googleOn of [false, true])
  for (const size of SIZES)
    for (const action of Object.keys(ACTIONS)) await fanout(out.fanout, size, action, { googleOn });

// linear fit: cost = fixed + perRecipient × recipients (least squares over the six sizes); exact when residual = 0
const metricOf = {
  kvReads: (m) => m.kv.estBillable.reads, kvWrites: (m) => m.kv.estBillable.writes,
  notifReads: (m) => m.kv.byCategory["notif:*"]?.get || 0, notifWrites: (m) => m.kv.byCategory["notif:*"]?.put || 0,
  pushReads: (m) => m.kv.byCategory["push:*"]?.get || 0, nmailReads: (m) => m.kv.byCategory["nmail:*"]?.get || 0,
  projReads: (m) => m.kv.byCategory["proj:*"]?.get || 0, projWrites: (m) => m.kv.byCategory["proj:*"]?.put || 0,
  notion: (m) => m.external.notion, googleToken: (m) => m.external.googleToken, gmailMessages: (m) => m.external.gmailMessages, gmailBatches: (m) => m.external.gmailBatchRequests,
};
for (const googleOn of [false, true])
  for (const action of Object.keys(ACTIONS)) {
    const rows = out.fanout.filter((r) => r.action === action && r.googleOn === googleOn && r.status === "MEASURED");
    const fit = { action, googleOn, measuredSizes: rows.map((r) => r.size) };
    for (const [k, f] of Object.entries(metricOf)) {
      const xs = rows.map((r) => r.recipients), ys = rows.map((r) => f(r.metrics));
      const n = xs.length, mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
      const sxx = xs.reduce((a, x) => a + (x - mx) ** 2, 0);
      const b = sxx ? xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / sxx : 0, a = my - b * mx;
      const resid = Math.max(...ys.map((y, i) => Math.abs(y - (a + b * xs[i]))));
      fit[k] = { fixed: +a.toFixed(3), perRecipient: +b.toFixed(3), maxResidual: +resid.toFixed(3), values: ys };
    }
    out.fanoutFits.push(fit);
  }

// ============================================================ Phase 4 — 28-member variants A–G
const M28 = members(28), R27 = M28.slice(1), SENDER = M28[0];
const baseSeed = (extra = {}) => ({ ["proj:" + F.PID]: F.project(M28), projidx: [F.PID], ...extra });
const forumPost = async (sc, body = { text: "Pesan uji" }, who = SENDER) => sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(who), body });
const nmail = (list, mode) => Object.fromEntries(list.map((u) => ["nmail:" + u.email, { mode }]));
const V = out.variants28;
await run(V, "A", "Google disconnected, no push subscriptions", M28, baseSeed(), async (sc, ck) => {
  const r = await forumPost(sc);
  ck(r.status === 200 && R27.every((u) => notifs(sc.kv, u).length === 1), "HTTP 200, 27 recipients notified");
  return { recipients: 27, emailEligible: 0, digest: 0, push: 0 };
});
await run(V, "B", "Google connected, no daily-digest recipients (default mode 'langsung' = immediate email)", M28, baseSeed(google(true)), async (sc, ck) => {
  const r = await forumPost(sc);
  ck(r.status === 200 && R27.every((u) => notifs(sc.kv, u).length === 1), "HTTP 200, 27 in-app notifications");
  ck(net.gmailMessages === 27, "27 immediate emails sent (mocked Gmail)", net.gmailMessages);
  return { recipients: 27, emailEligible: 27, digest: 0, push: 0 };
});
const HALF = R27.filter((_, i) => i % 2 === 0); // 14 of 27
await run(V, "C", "Google connected, ~50% daily-digest recipients (14 of 27 'harian')", M28, baseSeed({ ...google(true), ...nmail(HALF, "harian") }), async (sc, ck) => {
  const r = await forumPost(sc);
  ck(r.status === 200, "HTTP 200");
  ck(HALF.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1) && (sc.kv.json("digestidx") || []).length === 14, "14 digest entries + digestidx with 14 addresses");
  ck(net.gmailMessages === 13, "13 immediate emails for the others", net.gmailMessages);
  return { recipients: 27, emailEligible: 13, digest: 14, push: 0 };
});
await run(V, "D", "Google connected, all 27 recipients on daily digest", M28, baseSeed({ ...google(true), ...nmail(R27, "harian") }), async (sc, ck) => {
  const r = await forumPost(sc);
  ck(r.status === 200 && R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1), "HTTP 200, 27 digest entries");
  ck(net.gmailMessages === 0, "no immediate email", net.gmailMessages);
  return { recipients: 27, emailEligible: 0, digest: 27, push: 0 };
});
{
  // E: mixed push subscriptions and preferences
  const pushSeed = {};
  R27.slice(0, 9).forEach((u, i) => { pushSeed["push:" + u.email] = i === 0 ? [SUBS[1], SUBS[2]] : [SUBS[3 + i]]; });
  const expired = SUBS[4].endpoint; // R27[1]'s only device answers 410 → pruned
  const prefs = { ["pushpref:" + R27[2].email]: { all: false, off: [] }, ["pushpref:" + R27[3].email]: { all: true, off: ["info"] } };
  await run(V, "E", "mixed: 9 recipients with push (one with 2 devices, one expired 410, two opted out), 3 email 'mati', 3 'harian', rest immediate", M28,
    baseSeed({ ...google(true), ...pushSeed, ...prefs, ...nmail(R27.slice(9, 12), "mati"), ...nmail(R27.slice(12, 15), "harian") }), async (sc, ck) => {
      net.pushStatus = (p) => (("https://push.example.test" + p) === expired ? 410 : 201);
      const r = await forumPost(sc);
      ck(r.status === 200 && R27.every((u) => notifs(sc.kv, u).length === 1), "HTTP 200, 27 in-app notifications");
      ck(net.n["push send"] === 8, "8 push requests (2+1+5 devices; 2 opted-out recipients skipped)", net.n["push send"]);
      ck((sc.kv.json("push:" + R27[1].email) || []).length === 0, "expired (410) subscription pruned");
      ck(net.gmailMessages === 21 && R27.slice(12, 15).every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1), "21 immediate emails, 3 digest entries, 3 'mati' skipped", net.gmailMessages);
      return { recipients: 27, emailEligible: 21, digest: 3, push: 8 };
    });
}
{
  // F: duplicate recipients and sender exclusion (duplicate member rows, upper-case variant, sender + outsider in mentions)
  const r1 = R27[0], outsider = F.user(999);
  const p = F.project(M28);
  p.members.push({ email: r1.email.toUpperCase(), name: r1.name, role: "Anggota" }, { email: r1.email, name: r1.name, role: "Anggota" });
  await run(V, "F", "duplicate recipients and sender exclusion", M28, { ["proj:" + F.PID]: p, projidx: [F.PID] }, async (sc, ck) => {
    const r = await forumPost(sc, { text: "Halo", mentions: [r1.email, r1.email.toUpperCase(), r1.email, SENDER.email, outsider.email] });
    ck(r.status === 200, "HTTP 200");
    ck(notifs(sc.kv, r1).length === 1 && /menandai Anda/.test(notifs(sc.kv, r1)[0].title), "mentioned member: exactly 1 notification although listed 3× and present as 3 member rows");
    ck(R27.slice(1).every((u) => notifs(sc.kv, u).length === 1), "every other member: exactly 1 notification");
    ck(notifs(sc.kv, SENDER).length === 0 && notifs(sc.kv, outsider).length === 0, "sender and non-member outsider: none");
    ck((sc.kv.stats.cat["notif:*"]?.put || 0) === 27, "27 notif writes (dedup by lower-cased address)", sc.kv.stats.cat["notif:*"]?.put);
    return { recipients: 27, emailEligible: 0, digest: 0, push: 0 };
  });
}
await run(V, "G1", "__mailed path: task share-email (ve → Q with __mailed, Google connected) to 27 + sender", M28, baseSeed(google(true)), async (sc, ck) => {
  const r = await sc.call("POST", "/api/tasks/x0001/share-email", { cookie: await F.sessionCookie(SENDER), body: { to: [...R27, SENDER].map((u) => u.email), title: "Tugas dibagikan" } });
  ck(r.status === 200 && r.json?.sent === 28, "HTTP 200 sent:28 (response counts the raw list)");
  ck(R27.every((u) => notifs(sc.kv, u).length === 1) && notifs(sc.kv, SENDER).length === 0, "27 in-app notifications, sender excluded");
  ck(net.gmailMessages === 27, "27 emails from ve() (Xn skipped by __mailed: no duplicate email)", net.gmailMessages);
  ck(!(sc.kv.stats.cat["notifcfg"]?.get > 2), "preference lookups only via Ze's per-person check");
  return { recipients: 27, emailEligible: 27, digest: 0, push: 0 };
});
await run(V, "G2", "global email switch notifcfg.mode = 'mati' (Google connected)", M28, baseSeed({ ...google(true), notifcfg: { mode: "mati" } }), async (sc, ck) => {
  const r = await forumPost(sc);
  ck(r.status === 200 && R27.every((u) => notifs(sc.kv, u).length === 1), "HTTP 200, 27 in-app notifications");
  ck(net.gmailMessages === 0, "no email", net.gmailMessages);
  return { recipients: 27, emailEligible: 0, digest: 0, push: 0 };
});
await run(V, "B10", "variant B, ten sequential messages 60 s apart", M28, baseSeed(google(true)), async (sc, ck) => {
  for (let i = 0; i < 10; i++) { if (i) F.advance(60e3); await forumPost(sc, { text: "m" + i }); }
  ck(R27.every((u) => notifs(sc.kv, u).length === 10) && net.gmailMessages === 270, "270 in-app notifications + 270 emails", net.gmailMessages);
  return { recipients: 270, emailEligible: 270, digest: 0, push: 0 };
});
await run(V, "D10", "variant D, ten sequential messages 60 s apart (digest index already populated after message 1)", M28, baseSeed({ ...google(true), ...nmail(R27, "harian") }), async (sc, ck) => {
  for (let i = 0; i < 10; i++) { if (i) F.advance(60e3); await forumPost(sc, { text: "m" + i }); }
  ck(R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 10) && net.gmailMessages === 0, "270 digest entries, no immediate email");
  return { recipients: 270, emailEligible: 0, digest: 270, push: 0 };
});
await run(V, "A10burst", "variant A, ten messages 5 s apart (isolate read cache warm)", M28, baseSeed(), async (sc, ck) => {
  for (let i = 0; i < 10; i++) { if (i) F.advance(5e3); await forumPost(sc, { text: "m" + i }); }
  ck(R27.every((u) => notifs(sc.kv, u).length === 10), "270 notifications");
  return { recipients: 270, emailEligible: 0, digest: 0, push: 0 };
});

// notification history: truncation and payload growth
for (const h of [0, 30, 59, 60]) {
  const hist = Object.fromEntries(R27.map((u) => ["notif:" + u.email, F.notifHistory(h)]));
  await run(out.history, `hist${h}`, `forum message, 28 members, ${h} existing entries per recipient`, M28, baseSeed(hist), async (sc, ck) => {
    await forumPost(sc);
    const L = notifs(sc.kv, R27[0]);
    ck(L.length === Math.min(60, h + 1) && !L[0].read, "list length = min(60, h+1), newest first", L.length);
    if (h === 60) ck(!L.some((x) => x.id === "h59") && L.some((x) => x.id === "h58"), "oldest entry dropped at the 60-item cap");
    const sizes = sc.kv.stats.putSizes["notif:*"] || [];
    return { existing: h, resultingLength: L.length, notifPutBytesAvg: Math.round(sizes.reduce((a, b) => a + b, 0) / (sizes.length || 1)), notifPutBytesTotal: sizes.reduce((a, b) => a + b, 0) };
  });
}

// ============================================================ Phase 5 — failures and quota exhaustion
const FA = out.failures;
const hist30 = () => Object.fromEntries(R27.map((u) => ["notif:" + u.email, F.notifHistory(30)]));
const failAfter = (k, re = /./) => ({ faults: { put: (key, n) => re.test(key) && n > k } });
async function failCase(id, title, seed, kvOpts, prep, { action = "forum" } = {}) {
  return run(FA, id, title, M28, seed, async (sc, ck) => {
    if (prep) prep(sc);
    const r = action === "forum" ? await forumPost(sc) : await action(sc);
    const p = proj(sc.kv);
    const persisted = !!p?.chat?.length;
    const notifOk = sc.kv.stats.cat["notif:*"]?.put || 0;
    const notifAttempt = sc.kv.stats.log.filter((l) => l.op === "put" && l.cat === "notif:*").length;
    const lossy = R27.filter((u) => { const L = notifs(sc.kv, u); return seed["notif:" + u.email] && L.length < 30; }).length;
    ck(true, "observed");
    return {
      observed: {
        httpStatus: r.status, error: r.json?.error ? String(r.json.error).slice(0, 120) : null, primarySucceeded: persisted,
        notifAttempted: notifAttempt, notifSucceeded: notifOk, notifFailed: notifAttempt - notifOk, partialDelivery: notifOk > 0 && notifOk < notifAttempt,
        recipientsWithHistoryLoss: lossy, visibleToUser: r.status >= 400, retryWouldDuplicatePrimary: persisted && r.status >= 400,
      },
    };
  }, { kvOpts });
}
await failCase("F1", "write quota exhausted before the primary project write", baseSeed(hist30()), failAfter(0));
await failCase("F2", "write quota exhausted right after the primary project write (before the first recipient)", baseSeed(hist30()), failAfter(1));
await failCase("F3", "write quota exhausted in the middle of fan-out (after 13 recipients)", baseSeed(hist30()), failAfter(14));
await failCase("F4", "write quota exhausted near the final recipient (last one fails)", baseSeed(hist30()), failAfter(27));
await failCase("F5", "digest writes fail (variant D, puts to digest:*/digestidx throw)", baseSeed({ ...google(true), ...nmail(R27, "harian") }), { faults: { put: (k) => /^digest/.test(k) } });
{
  const pushSeed = Object.fromEntries(R27.slice(0, 9).map((u, i) => ["push:" + u.email, [SUBS[10 + i]]]));
  await failCase("F6a", "push service answers 500 for every device", baseSeed(pushSeed), null, () => { net.pushStatus = () => 500; });
  await failCase("F6b", "push service answers 410 for every device (all subscriptions pruned)", baseSeed(pushSeed), null, () => { net.pushStatus = () => 410; });
}
await failCase("F7", "read quota exhausted for notif:* only (gets throw), writes allowed — existing history 30", baseSeed(hist30()), { faults: { get: (k) => /^notif:/.test(k) } });
await failCase("F8", "read quota exhausted for all keys", baseSeed(hist30()), { faults: { get: () => true } });
await failCase("F9", "Gmail send fails (variant B)", baseSeed(google(true)), null, () => { net.gmailFail = true; });
await failCase("F9b", "Gmail batch fails, Google connected, 4 recipients (project of 5)", { ...baseSeed(google(true)), ["proj:" + F.PID]: F.project(M28.slice(0, 5)) }, null, () => { net.gmailFail = true; });
// Notion failures on the access-list lookup (cold Notion cache) during authentication of the same request
for (const [id, title, fault] of [
  ["N1", "Notion 429 twice, then OK (Retry-After 1)", (cat, n) => (/query/.test(cat) && n <= 2 ? { status: 429, retry: true, headers: { "Retry-After": "1" } } : null)],
  ["N2", "Notion 429 persistent", (cat) => (/query/.test(cat) ? { status: 429, retry: true } : null)],
  ["N3", "Notion 503 persistent", (cat) => (/query/.test(cat) ? { status: 503, retry: true } : null)],
  ["N4", "Notion 500 on the activity-log write (POST /pages) only", (cat) => (/POST \/pages/.test(cat) ? { status: 500 } : null)],
]) await failCase(id, title, baseSeed(), null, () => { net.notionFault = fault; });

for (const r of FA) r.observed && (r.observed.workerLoggedPutFailures = r.metrics.workerLogLines.kvPutFailed, r.observed.gmailApiRequests = r.metrics.external.googleApi, r.observed.gmailMessagesAttempted = r.metrics.external.gmailMessages);
// ============================================================ Phase 5 — controlled concurrency (two simulated isolates)
const modB = await import(pathToFileURL(EXACT).href + "?isolate=B");
function barrier(target, n = 2) {
  let arrived = 0, release;
  const gate = new Promise((r) => (release = r));
  return {
    reached: () => arrived >= n,
    hooks: {
      async afterGet(k) {
        if (!target.test(k) || arrived >= n) return;
        arrived++;
        if (arrived >= n) release();
        await Promise.race([gate, F.realSleep(3000)]);
      },
    },
  };
}
async function race(id, title, people, seed, target, a, b, expect) {
  const br = barrier(target);
  return run(out.concurrency, id, title, people, seed, async (sc, ck) => {
    const envB = F.newEnv(sc.kv);
    const [ra, rb] = await Promise.all([a(sc, sc.env, mod), b(sc, envB, modB)]);
    ck(br.reached(), "barrier reached: both requests read the shared key before either wrote");
    const res = expect(sc.kv);
    return { observed: { statuses: [ra.status, rb.status], ...res }, note: "Two module instances = two simulated isolates sharing one strongly consistent mock KV; real KV is eventually consistent, which can only widen these windows." };
  }, { kvOpts: { hooks: br.hooks } });
}
const callOn = async (m, env, method, p, who, body) => F.call(m, env, method, p, { cookie: await F.sessionCookie(who), body });
{
  const ms = members(5);
  const seed = { ["proj:" + F.PID]: F.project(ms, { tasks: [{ id: "t0001", title: "A", status: "Belum mulai", assignees: [] }, { id: "t0002", title: "B", status: "Belum mulai", assignees: [] }] }), projidx: [F.PID] };
  await race("C1", "two forum messages in the same project", ms, seed, /^proj:/,
    (sc, env, m) => callOn(m, env, "POST", `/api/projects/${F.PID}/chat`, ms[0], { text: "dari A" }),
    (sc, env, m) => callOn(m, env, "POST", `/api/projects/${F.PID}/chat`, ms[1], { text: "dari B" }),
    (kv) => ({ expectedMessages: 2, persistedMessages: proj(kv).chat.length, lostUpdate: proj(kv).chat.length < 2, expectedNotifications: 8, persistedNotifications: ms.reduce((a, u) => a + notifs(kv, u).length, 0) }));
  await race("C2", "two task status updates (different tasks) in the same project", ms, seed, /^proj:/,
    (sc, env, m) => callOn(m, env, "PATCH", `/api/projects/${F.PID}/tasks/t0001`, ms[0], { status: "Selesai" }),
    (sc, env, m) => callOn(m, env, "PATCH", `/api/projects/${F.PID}/tasks/t0002`, ms[1], { status: "Review" }),
    (kv) => { const t = proj(kv).tasks; const kept = (t[0].status === "Selesai") + (t[1].status === "Review"); return { expectedUpdates: 2, persistedUpdates: kept, lostUpdate: kept < 2 }; });
  await race("C4", "forum message + task update (different sub-collections of one project document)", ms, seed, /^proj:/,
    (sc, env, m) => callOn(m, env, "POST", `/api/projects/${F.PID}/chat`, ms[0], { text: "chat" }),
    (sc, env, m) => callOn(m, env, "PATCH", `/api/projects/${F.PID}/tasks/t0001`, ms[1], { status: "Selesai" }),
    (kv) => { const p = proj(kv); const kept = (p.chat.length === 1) + (p.tasks[0].status === "Selesai"); return { expectedChanges: 2, persistedChanges: kept, lostUpdate: kept < 2 }; });
  // same recipient notified by two projects at once
  const rcp = ms[2], P2 = "pjuji0000002";
  const p2 = { ...F.project(ms), id: P2 };
  await race("C3", "two notifications for the same recipient (two projects, concurrent)", ms, { ...seed, ["proj:" + P2]: p2, projidx: [F.PID, P2] }, new RegExp("^notif:" + rcp.email.replace(/[.]/g, "\\.") + "$"),
    (sc, env, m) => callOn(m, env, "POST", `/api/projects/${F.PID}/chat`, ms[0], { text: "P1" }),
    (sc, env, m) => callOn(m, env, "POST", `/api/projects/${P2}/chat`, ms[1], { text: "P2" }),
    (kv) => ({ expectedRecipientNotifications: 2, persistedRecipientNotifications: notifs(kv, rcp).length, lostUpdate: notifs(kv, rcp).length < 2 }));
  // sequential control: same two operations, no overlap
  await run(out.concurrency, "C0", "sequential control (no overlap): chat + task update", ms, seed, async (sc, ck) => {
    await callOn(mod, sc.env, "POST", `/api/projects/${F.PID}/chat`, ms[0], { text: "chat" });
    await callOn(modB, F.newEnv(sc.kv), "PATCH", `/api/projects/${F.PID}/tasks/t0001`, ms[1], { status: "Selesai" });
    const p = proj(sc.kv);
    ck(p.chat.length === 1 && p.tasks[0].status === "Selesai", "both changes persisted without overlap");
    return { observed: { lostUpdate: !(p.chat.length === 1 && p.tasks[0].status === "Selesai") } };
  });
}

// ============================================================ Phase 3 — user activity scenarios
const SC = out.scenarios;
const VOL = M28[3];
const seed28 = (extra = {}) => baseSeed({ ...extra });
const notMeasured = (id, title, why) => SC.push({ id, title, status: "NOT MEASURED", reason: why });
await run(SC, "S01", "open the application without a session (page + static assets + /api/me)", M28, seed28(), async (sc, ck) => {
  const st = [];
  for (const p of ["/", "/app.css", "/app.js", "/logo.png", "/manifest.webmanifest", "/sw.js", "/favicon.svg"]) st.push((await sc.call("GET", p)).status);
  const me = await sc.call("GET", "/api/me");
  ck(st.every((s) => s === 200) && me.status === 401, "7 public assets 200, /api/me 401", st.join(","));
  ck(sc.kv.stats.ops.put.ok === 0, "no KV write without a session");
});
notMeasured("S02", "authentication callback with mocked OAuth", "BLOCKED: a probe script driving the mocked OAuth login/callback flow was refused by the cc-plugin-privacy restriction during this session; per instructions it was not worked around. Needs an authorized manual owner/developer action (see report).");
const dashboard = async (sc, who) => {
  const ck0 = await F.sessionCookie(who), r = {};
  for (const p of ["/api/me", "/api/dashboard", "/api/notif", "/api/mc19/ping?r=%23%2F", "/api/prefs", "/api/agenda?division=all"]) r[p] = await sc.call("GET", p, { cookie: ck0 });
  return r;
};
for (const [id, who, label] of [["S03v", VOL, "Volunteer"], ["S03k", F.KOOR, "Koordinator"]]) {
  await run(SC, id + "-cold", `open the dashboard (${label}), cold isolate caches`, M28, seed28(), async (sc, ck) => {
    const r = await dashboard(sc, who);
    ck(Object.values(r).every((x) => x.status === 200), "6 dashboard requests 200");
    ck(r["/api/me"].json?.user?.email === who.email && r["/api/dashboard"].json?.mine && Array.isArray(r["/api/notif"].json?.items) && r["/api/mc19/ping?r=%23%2F"].json?.badges, "response structures (user, mine, items, badges)");
    ck(r["/api/mc19/ping?r=%23%2F"].json?.presenceOff === true, "presence disabled flag returned (MC31_PRESENCE = false)");
  });
  await run(SC, id + "-warm", `open the dashboard (${label}) again 10 s later in the same isolate (warm)`, M28, seed28(), async (sc, ck) => {
    await F.quiet(() => dashboard(sc, who));
    const k0 = structuredClone(sc.kv.stats.ops), n0 = net.n.notion || 0, f0 = sc.counters.fetch;
    F.advance(10e3);
    const r = await dashboard(sc, who);
    ck(Object.values(r).every((x) => x.status === 200), "6 requests 200");
    return { warmDelta: { fetch: sc.counters.fetch - f0, kvReads: sc.kv.stats.ops.get.ok - k0.get.ok, kvWrites: sc.kv.stats.ops.put.ok - k0.put.ok, notion: (net.n.notion || 0) - n0 } };
  });
}
await run(SC, "S04", "open an existing project (Volunteer member)", [...M28, F.user(999)], seed28(), async (sc, ck) => {
  const r = await sc.call("GET", `/api/projects/${F.PID}`, { cookie: await F.sessionCookie(VOL) });
  ck(r.status === 200 && r.json?.members?.length === 28 && Array.isArray(r.json?.tasks), "HTTP 200 with 28 members and tasks");
  const d = await sc.call("GET", `/api/projects/${F.PID}`, { cookie: await F.sessionCookie(F.user(999)) });
  ck(d.status === 403, "non-member denied (403)", d.status);
});
SC.push({ id: "S05", title: "open the project member list", status: "NOT MEASURED", reason: "No separate request: the member list is rendered from the S04 payload (static analysis of app.js: projects/:id/members is only called with POST for mutations). Cost = S04." });
SC.push({ id: "S06", title: "open task management", status: "NOT MEASURED", reason: "No separate request: tasks are part of the S04 payload (static analysis). Cost = S04." });
await run(SC, "S07", "create a task (1 other assignee)", M28, seed28(), async (sc, ck) => {
  const r = await sc.call("POST", `/api/projects/${F.PID}/tasks`, { cookie: await F.sessionCookie(VOL), body: { title: "T", assignees: [M28[5].email] } });
  ck(r.status === 200 && notifs(sc.kv, M28[5]).length === 1, "HTTP 200, assignee notified");
});
await run(SC, "S08", "update task status", M28, seed28(), async (sc, ck) => {
  const r = await sc.call("PATCH", `/api/projects/${F.PID}/tasks/t0001`, { cookie: await F.sessionCookie(VOL), body: { status: "Sedang dikerjakan" } });
  ck(r.status === 200 && proj(sc.kv).tasks[0].status === "Sedang dikerjakan", "HTTP 200, status persisted");
});
await run(SC, "S09", "open the forum (project payload + mark-read POST fread)", M28, seed28(), async (sc, ck) => {
  const c = await F.sessionCookie(VOL);
  const a = await sc.call("GET", `/api/projects/${F.PID}`, { cookie: c });
  const b = await sc.call("POST", `/api/mc19/fread/${F.PID}`, { cookie: c, body: {} });
  ck(a.status === 200 && b.status === 200 && b.json?.read?.[VOL.email], "HTTP 200, read marker stored for the user");
});
await run(SC, "S10", "send a forum message (28 members)", M28, seed28(), async (sc, ck) => { const r = await forumPost(sc, { text: "x" }, VOL); ck(r.status === 200 && proj(sc.kv).chat.length === 1, "HTTP 200, persisted"); });
await run(SC, "S11", "reply to a forum message (28 members)", M28, { ...seed28(), ["proj:" + F.PID]: F.project(M28, { chat: [{ id: "c0001", at: "2026-12-01T00:00:00Z", name: M28[1].name, email: M28[1].email, text: "awal" }] }) }, async (sc, ck) => {
  const r = await forumPost(sc, { text: "balas", replyTo: "c0001" }, VOL);
  ck(r.status === 200 && proj(sc.kv).chat[1]?.replyTo?.id === "c0001", "HTTP 200, reply linked");
});
await run(SC, "S12", "open notifications (30 items)", M28, seed28({ ["notif:" + VOL.email]: F.notifHistory(30).map((x, i) => ({ ...x, read: i > 4 })) }), async (sc, ck) => {
  const r = await sc.call("GET", "/api/notif", { cookie: await F.sessionCookie(VOL) });
  ck(r.status === 200 && r.json?.items?.length === 30 && r.json.unread === 5, "HTTP 200, 30 items, 5 unread");
});
await run(SC, "S13", "mark all notifications read", M28, seed28({ ["notif:" + VOL.email]: F.notifHistory(30).map((x, i) => ({ ...x, read: i > 4 })) }), async (sc, ck) => {
  const r = await sc.call("POST", "/api/notif/read", { cookie: await F.sessionCookie(VOL), body: { all: true } });
  ck(r.status === 200 && r.json?.unread === 0 && notifs(sc.kv, VOL).every((x) => x.read), "HTTP 200, all read persisted");
});
await run(SC, "S14", "meeting information (agenda; Google disconnected)", M28, seed28(), async (sc, ck) => {
  const r = await sc.call("GET", "/api/agenda?division=all", { cookie: await F.sessionCookie(VOL) });
  ck(r.status === 200 && r.json?.connected === false, "HTTP 200 connected:false");
  return { limitation: "With Google connected the agenda reads Google Calendar; calendar data paths are not exercised (empty mocked calendar)." };
});
await run(SC, "S15", "survey information (ping carries the due survey; Koordinator config)", M28, seed28(), async (sc, ck) => {
  const v = await sc.call("GET", "/api/mc19/ping?r=%23%2F", { cookie: await F.sessionCookie(VOL) });
  const k = await sc.call("GET", "/api/mc19/survei/cfg", { cookie: await F.sessionCookie(F.KOOR) });
  ck(v.status === 200 && v.json?.survey && k.status === 200 && k.json?.cfg, "survey due in ping (Volunteer); config (Koordinator)");
});
SC.push({ id: "S16", title: "session refresh", status: "NOT MEASURED", reason: "No refresh mechanism exists: the session cookie is a signed 12-hour token (exp checked on each request, no renewal endpoint). After expiry the user logs in again (S02 path, not measured)." });
await run(SC, "S17", "logout", M28, seed28(), async (sc, ck) => {
  const r = await sc.call("GET", "/auth/logout", { cookie: await F.sessionCookie(VOL) });
  ck(r.status === 302 && /Max-Age=0/.test(r.headers.get("set-cookie") || ""), "302 and session cookie cleared");
  ck(sc.kv.stats.ops.put.ok === 0, "no KV write (reads come from the per-request config refresh mcKApply)");
});
// steady-state polling costs (same isolate, real intervals)
const pollCost = async (id, title, p, method, intervalMs, n = 6) => run(SC, id, title, M28, seed28(), async (sc, ck) => {
  const c = await F.sessionCookie(VOL);
  await F.quiet(() => sc.call(method, p, { cookie: c, body: method === "POST" ? {} : undefined }));
  const k0 = structuredClone(sc.kv.stats.ops), n0 = net.n.notion || 0;
  let okAll = true;
  for (let i = 0; i < n; i++) { F.advance(intervalMs); okAll = (await sc.call(method, p, { cookie: c, body: method === "POST" ? {} : undefined })).status === 200 && okAll; }
  ck(okAll, `${n} polls 200`);
  return { perPollSteadyState: { kvReads: (sc.kv.stats.ops.get.ok - k0.get.ok) / n, kvWrites: (sc.kv.stats.ops.put.ok - k0.put.ok) / n, notion: ((net.n.notion || 0) - n0) / n } };
});
await pollCost("P-ping", "presence/badge ping every 60 s (steady state)", "/api/mc19/ping?r=%23%2F", "GET", 60e3);
await pollCost("P-notif", "notification poll every 120 s (steady state)", "/api/notif", "GET", 120e3);
await pollCost("P-fread", "forum read-marker poll every 45 s (steady state)", `/api/mc19/fread/${F.PID}`, "GET", 45e3);
await pollCost("P-harih", "Hari H project refresh every 20 s (steady state)", `/api/projects/${F.PID}`, "GET", 20e3);
// scheduled jobs
for (const [id, cron, gOn, extra] of [
  ["S20-hourly", "0 * * * *", false, {}], ["S20-hourly-google", "0 * * * *", true, {}],
  ["S20-daily", "0 0 * * *", false, {}], ["S20-daily-google-digest14", "0 0 * * *", true, { digestidx: HALF.map((u) => u.email), ...Object.fromEntries(HALF.map((u) => ["digest:" + u.email, [{ t: "x", title: "a", body: "b", link: "#/" }, { t: "x", title: "c", body: "d", link: "#/" }]])) }],
]) {
  await run(SC, id, `scheduled ${cron}${gOn ? " (Google connected)" : ""}${extra.digestidx ? " with 14 pending digests" : ""}`, M28, seed28({ ...google(gOn), ...extra }), async (sc, ck) => {
    const r = await sc.cron(cron);
    ck(r.waitUntil === 1 && r.bgRejected === 0, "handler completed via waitUntil without rejection");
    if (extra.digestidx) ck(net.gmailMessages === 14 && HALF.every((u) => !sc.kv.store.has("digest:" + u.email)) && (sc.kv.json("digestidx") || []).length === 0, "14 digest emails sent, digests deleted, index reset", net.gmailMessages);
    return { limitation: "Cron bodies that depend on Notion/Calendar data run against empty mocked datasets; their data-dependent API calls are a lower bound." };
  });
}

// ============================================================ app-level KV calls (instrumented copy, labelled)
{
  const inst = await import(pathToFileURL(INSTR).href);
  for (const [id, fn] of [
    ["forum1/28", (m) => fanout([], 28, "forum1", { mod: m })], ["forum10/28", (m) => fanout([], 28, "forum10", { mod: m })],
    ["forum1/28/google", (m) => fanout([], 28, "forum1", { googleOn: true, mod: m })],
  ]) {
    const H = inst.__mcHt, h0 = { ...H };
    const { rec } = await fn(inst);
    const d = Object.fromEntries(Object.keys(h0).map((k) => [k, H[k] - h0[k]]));
    const exact = out.fanout.find((r) => r.id === id);
    out.appLevel.push({
      id, status: rec.status, raw: rec.metrics.kv.estBillable, uiCounters: d,
      appLevelGets: d.hit + d.miss, appLevelPutsString: d.write + d.skipWrite,
      rawEqualsExactArtifact: !!exact && JSON.stringify(exact.metrics.kv.ops) === JSON.stringify(rec.metrics.kv.ops),
    });
  }
}

// ============================================================ cold module (child process) vs in-process reset
{
  const ch = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--child-cold"], { encoding: "utf8", cwd: ROOT, maxBuffer: 64 * 1024 * 1024 });
  let cold = null;
  try { cold = JSON.parse(ch.stdout); } catch {}
  const inproc = out.fanout.find((r) => r.id === "forum1/28");
  out.coldModule = cold && {
    status: cold.status, cold: cold.metrics.kv.ops, inProcessReset: inproc.metrics.kv.ops,
    coldNotion: cold.metrics.external.notion, inProcessNotion: inproc.metrics.external.notion,
    identical: JSON.stringify(cold.metrics.kv.ops) === JSON.stringify(inproc.metrics.kv.ops) && cold.metrics.external.notion === inproc.metrics.external.notion,
  };
  chk(out.integrity, !!cold && cold.status === "MEASURED", "child-process cold-module run completed", ch.status);
}

// ============================================================ Phase 2/9 — frontend polling (decoded from the verified artifact)
{
  const lines = bytes.toString("utf8").split("\n");
  const st = lines.indexOf("  Fn = ["), parts = [];
  for (let k = st + 1; !/^\s*\]\.join\(""\)[,;]$/.test(lines[k]); k++) parts.push(JSON.parse(lines[k].trim().replace(/,$/, "")));
  const js = zlib.gunzipSync(Buffer.from(parts.join(""), "base64")).toString("utf8");
  const fe = { source: { decodedFrom: "dist/worker.js asset Fn", bytes: Buffer.byteLength(js), sha256: F.sha(js) }, inventory: [], simulation: [], checks: [] };
  const has = (s) => js.split(s).length - 1;
  const snippet = (start, end) => { const a = js.indexOf(start); if (a < 0 || js.indexOf(start, a + 1) >= 0) throw new Error("anchor not unique: " + start.slice(0, 40)); const b = js.indexOf(end, a); return js.slice(a, b + end.length); };
  // static inventory (anchors must exist exactly as written; otherwise the row is NOT VERIFIED)
  const inv = [
    ["notifications", "notif", "120 s", 'setInterval(()=>document.visibilityState==="visible"&&we(),12e4)', "after login (we() immediately, then mc31NotifStart)", "mc31Stop (logout / session end)", "skips while hidden (interval keeps running)", "all pages", "session cookie"],
    ["presence/badges/zoom/survey ping", "mc19/ping", "60 s", "mc19S.timer=setInterval(mc19Ping,6e4)", "mc19Start after first render (immediate ping)", "mc31Stop", "skips while hidden after the first ping; on becoming visible pings if >20 s since last", "all pages", "session cookie"],
    ["forum read markers", "mc19/fread/:pid", "45 s", "mc19S.rdT=setInterval(()=>{if(!document.body.contains(u)||!c(\"#pjc\",u))return clearInterval(mc19S.rdT);mc19Reads(u,t,a,!1)},45e3)", "project forum view (immediate POST mark-read)", "forum element removed, or mc31Stop", "none — continues while hidden", "project forum tab", "session cookie + project membership"],
    ["Hari H live refresh", "projects/:pid (full project payload)", "20 s", "window.__mcXpoll=setInterval(async()=>{if(!document.body.contains(u)||!/tab=harih/.test(location.hash)){clearInterval(window.__mcXpoll);return}if(c(\".modal-bg\"))return;", "Hari H tab", "leaving the tab, or mc31Stop", "none — continues while hidden (skips while a modal is open)", "project tab=harih", "session cookie + project membership"],
    ["usage beacon", "POST /api/usage", "event", 'document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")', "tab hidden with ≥25 buffered page views", "—", "fires on hide", "all pages", "session cookie"],
  ];
  for (const [name, endpoint, interval, anchor, start, stop, vis, scope, auth] of inv) {
    const n = has(anchor);
    fe.inventory.push({ name, endpoint, interval, start, stop, visibility: vis, scope, auth, anchorFound: n === 1, status: n === 1 ? "STATIC (anchor verified)" : "NOT VERIFIED" });
  }
  fe.inventory.push({ name: "non-network timers", endpoint: "none", interval: "1 s / 300–2800 ms", start: "event countdowns (__evTick31), landing rotators, mc_join redirect, QR loop", stop: "DOM removal / bounded counters", visibility: "n/a", scope: "various", auth: "—", anchorFound: has("window.__evTick31||(window.__evTick31=setInterval(") === 1, status: "STATIC" });
  fe.inventory.push({ name: "client GET de-duplication", endpoint: "T()", interval: "15 s memo", start: "non-fresh GET", stop: "cleared on any non-GET", visibility: "n/a", scope: "all", auth: "—", anchorFound: has("if(s&&Date.now()-s.t<15e3)return s.p") === 1, status: "STATIC", note: "notif/usage/me/hira/auth/logout and {fresh:true} calls bypass it; all four pollers bypass it" });
  fe.inventory.push({ name: "service worker", endpoint: "/sw.js", interval: "—", start: "push permission", stop: "—", visibility: "n/a", scope: "push only", auth: "—", anchorFound: true, status: "STATIC", note: "fetch handler is a no-op (no caching); only push + notificationclick" });
  fe.checks.push({ ok: has("mc31Halt=!0;mc31Gen++;Da.clear();clearInterval($.notifTimer)") === 1 && has("clearInterval(window.__mcXpoll)") >= 2 && has("clearInterval(mc19S.timer);clearInterval(mc19S.rdT)") === 1, label: "mc31Stop clears the notif, ping, forum and Hari H timers (static)" });
  fe.checks.push({ ok: has("var MC31_PRESENCE") === 0 && has("presenceOff") >= 1, label: "frontend honours presenceOff (presence list hidden); backend MC31_PRESENCE = false → ping writes no presence key" });

  // simulation with the original functions under virtual timers
  const vt = () => {
    let now = 0, id = 0;
    const iv = new Map();
    return {
      now: () => now, count: () => iv.size,
      setInterval: (fn, ms) => (iv.set(++id, { fn, ms, next: now + ms }), id),
      clearInterval: (i) => { iv.delete(i); },
      async runUntil(T, onTick) {
        for (;;) {
          let best = null;
          for (const [k, v] of iv) if (!best || v.next < best[1].next) best = [k, v];
          if (!best || best[1].next > T) break;
          now = best[1].next; best[1].next += best[1].ms;
          if (onTick) onTick(now);
          await best[1].fn(); await S.flush(5);
        }
        now = T;
      },
    };
  };
  const simulate = async (mech, minutes, visibility) => {
    const t = vt(), reqs = [];
    const doc = { visibilityState: "visible", hidden: false, body: { contains: () => true }, addEventListener: (ty, fn) => { if (ty === "visibilitychange") doc.vis = fn; }, querySelector: () => null, createElement: (x) => S.makeEl(x) };
    const sb = S.makeEnv({
      document: doc, setInterval: t.setInterval, clearInterval: t.clearInterval, clearTimeout() {},
      T: async (p, o = {}) => { reqs.push({ at: t.now(), p: String(p).replace(/\?.*$/, ""), m: o.method || "GET" }); return { read: {}, unread: 0, x: {} }; },
      c: (sel) => (sel === ".modal-bg" ? null : S.makeEl("auto")),
      location: { hash: "#/proyek/pj?tab=harih", search: "", origin: "https://dash.example.test", href: "" },
      mc31Halt: false, mc31Gen: 1, mc19S: { timer: null, busy: 0, ping: null, last: 0, vis: 0 },
      window: { addEventListener() {}, removeEventListener() {} },
    });
    const setVis = (v) => { doc.visibilityState = v ? "visible" : "hidden"; doc.hidden = !v; if (doc.vis) doc.vis(); };
    let start, starts = 0;
    if (mech === "notif") {
      const f = S.bind(sb, [S.extractFn(js, "we"), S.extractFn(js, "mc31NotifStart")], ["we", "mc31NotifStart"]);
      start = async () => { starts++; await f.we(); f.mc31NotifStart(); };
    } else if (mech === "ping") {
      const f = S.bind(sb, [S.extractFn(js, "mc19Ping"), S.extractFn(js, "mc19Start")], ["mc19Start"]);
      start = async () => { starts++; f.mc19Start(); await S.flush(5); };
    } else if (mech === "forum") {
      const body = snippet("mc19Reads(u,t,a,!0);clearInterval(mc19S.rdT);mc19S.rdT=setInterval(", ",45e3)");
      const f = S.bind(sb, [S.extractFn(js, "mc19Reads"), `function __forumStart(u,t,a){${body}}`], ["__forumStart"]);
      start = async () => { starts++; f.__forumStart(S.makeEl("div"), { chat: [], members: [] }, "pj"); await S.flush(5); };
    } else if (mech === "harih") {
      const body = snippet("clearInterval(window.__mcXpoll);window.__mcXpoll=setInterval(", "},2e4)");
      const f = S.bind(sb, [`function __harihStart(u,t,a,go){${body}}`], ["__harihStart"]);
      start = async () => { starts++; f.__harihStart(S.makeEl("div"), { x: {} }, "pj", () => {}); };
    }
    await start();
    const active = t.count();
    if (visibility === "hidden") setVis(false);
    if (visibility === "hidden-then-visible") { setVis(false); await t.runUntil(minutes * 30e3); setVis(true); await S.flush(5); }
    await t.runUntil(minutes * 60e3);
    const counted = reqs.length;
    await start(); // second start: duplicate-timer protection check (requests after this point are not counted)
    const activeAfterDoubleStart = t.count();
    reqs.length = counted;
    void active;
    return { mechanism: mech, minutes, visibility, requests: reqs.length, byEndpoint: reqs.reduce((a, r) => ((a[r.m + " " + r.p] = (a[r.m + " " + r.p] || 0) + 1), a), {}), activeTimersAfterDoubleStart: activeAfterDoubleStart, startsInvoked: starts };
  };
  for (const mech of ["notif", "ping", "forum", "harih"])
    for (const minutes of [30, 60])
      for (const vis of ["visible", "hidden", "hidden-then-visible"]) {
        try { fe.simulation.push({ ...(await simulate(mech, minutes, vis)), status: "SIMULATED" }); }
        catch (e) { fe.simulation.push({ mechanism: mech, minutes, visibility: vis, status: "NOT VERIFIED", error: String(e.message).slice(0, 200) }); }
      }
  out.frontend = fe;

  // idle activity (S18/S19): simulated request counts × measured steady-state backend cost per request
  const cost = Object.fromEntries(["P-ping", "P-notif", "P-fread", "P-harih"].map((id) => [id, SC.find((s) => s.id === id)?.perPollSteadyState]));
  const map = { notif: "P-notif", ping: "P-ping", forum: "P-fread", harih: "P-harih" };
  for (const minutes of [30, 60])
    for (const [label, mechs] of [["dashboard tab", ["notif", "ping"]], ["project forum tab", ["notif", "ping", "forum"]], ["Hari H tab", ["notif", "ping", "harih"]]])
      for (const vis of ["visible", "hidden"]) {
        const sims = mechs.map((m) => fe.simulation.find((s) => s.mechanism === m && s.minutes === minutes && s.visibility === vis));
        if (sims.some((s) => !s || s.status !== "SIMULATED")) { out.idle.push({ minutes, page: label, visibility: vis, status: "NOT VERIFIED" }); continue; }
        // a POST mark-read on the first forum call is a write; the steady-state GET cost is used for the rest
        const t2 = sims.reduce((a, s, i) => { const c = cost[map[mechs[i]]]; return { requests: a.requests + s.requests, kvReads: a.kvReads + s.requests * c.kvReads, kvWrites: a.kvWrites + s.requests * c.kvWrites, notion: a.notion + s.requests * c.notion }; }, { requests: 0, kvReads: 0, kvWrites: 0, notion: 0 });
        out.idle.push({ id: minutes === 30 ? "S18" : "S19", minutes, page: label, visibility: vis, status: "SIMULATED × MEASURED", workerInvocations: t2.requests, kvReads: +t2.kvReads.toFixed(1), kvWrites: +t2.kvWrites.toFixed(1), notion: +t2.notion.toFixed(1) });
      }
}

// ============================================================ wrap-up
out.network = { unexpectedTotal: net.unexpected.length, hosts: [...new Set(net.unexpected)] };
out.meta.unhandledRejections = Object.entries(unhandled.reduce((a, m) => ((a[m] = (a[m] || 0) + 1), a), {})).map(([m, n]) => ({ message: m, count: n }));
chk(out.integrity, net.unexpected.length === 0, "no unexpected network access in the whole run", net.unexpected.length);
fs.rmSync(TMP, { recursive: true, force: true });
chk(out.integrity, !fs.existsSync(TMP), "temporary folder removed");
const R1 = snapshotRepo();
chk(out.integrity, JSON.stringify(R1.dist) === JSON.stringify(R0.dist), "after: dist/worker.js unchanged (sha256 + size)");
chk(out.integrity, R1.legacy === R0.legacy, "after: src/legacy fragments unchanged");
chk(out.integrity, R1.tests31 === R0.tests31, "after: existing alat-uji/mcfitur31 tests unchanged (work/ excluded)");
chk(out.integrity, R1.scripts === R0.scripts, "after: scripts/ unchanged");
const unhandledSaved = out.meta.unhandledRejections;
const all = [...out.scenarios, ...out.fanout, ...out.variants28, ...out.history, ...out.failures, ...out.concurrency];
out.meta = {
  tool: "alat-uji/mcfitur33/measure-quota.mjs", node: process.version.split(".")[0], artifact: { sha256: R0.dist.sha256, bytes: R0.dist.bytes },
  scenarioCount: all.length, measured: all.filter((s) => s.status === "MEASURED").length, notVerified: all.filter((s) => s.status === "NOT VERIFIED").map((s) => s.id), notMeasured: all.filter((s) => s.status === "NOT MEASURED").map((s) => s.id),
  unhandledRejections: unhandledSaved, integrityPass: out.integrity.every((c) => c.ok), elapsedMs: Math.round(performance.now() - t0),
  notes: [
    "KV counts = calls reaching the raw mock binding (estimated billable). Not Cloudflare billing data.",
    "Each scenario starts one simulated week later so every TTL cache inside the shared module is stale; the VAPID key is warmed once (isolate-permanent). A child-process cold-module run validates this reset.",
    "Notion/Google/Zoom/push responses are synthetic; data-dependent calls on empty datasets are lower bounds.",
  ],
};
const json = JSON.stringify(out, null, 1);
if (TO_STDOUT) process.stdout.write(json);
else {
  fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
  fs.writeFileSync(path.join(HERE, "work", "quota-results.json"), json);
  // console summary
  const p = (s) => console.log(s);
  p("== Integrity"); out.integrity.forEach((c) => p(`${c.ok ? "PASS" : "FAIL"}  ${c.label}${c.info ? "  — " + c.info : ""}`));
  p(`\n== Scenarios: ${out.meta.measured} MEASURED, NOT VERIFIED: ${out.meta.notVerified.join(", ") || "none"}, NOT MEASURED: ${out.meta.notMeasured.join(", ")}`);
  p("\n== Fan-out fits (estimated billable KV, Google disconnected / connected)");
  for (const f of out.fanoutFits.filter((x) => ["forum1", "taskCreateAll", "reply"].includes(x.action))) p(`${f.action.padEnd(14)} google=${f.googleOn ? "on " : "off"}  writes = ${f.kvWrites.fixed} + ${f.kvWrites.perRecipient}·r (resid ${f.kvWrites.maxResidual})   reads = ${f.kvReads.fixed} + ${f.kvReads.perRecipient}·r (resid ${f.kvReads.maxResidual})   gmail = ${f.gmailMessages.perRecipient}·r`);
  p(`\n→ alat-uji/mcfitur33/work/quota-results.json  (${out.meta.elapsedMs} ms)`);
}
process.exitCode = out.integrity.every((c) => c.ok) ? 0 : 1;
