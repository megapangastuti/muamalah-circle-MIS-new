// MCFITUR-34 — resource consumption regression of the GENERATED artifact (category E, exact artifact).
// Re-runs representative MCFITUR-33 scenarios with the same fixtures and setup and compares the operation counts with
// resource-baseline.json (exact / budget / characterized — see that file). Every scenario also asserts its business
// outcome, so a LOWER count can only pass when the operation still completed with all its side effects.
//
// usage: node alat-uji/mcfitur34/test-resources.mjs
//   env MC34_DIST=<file>               other generated artifact (negative-path tests)
//   env MC34_RESOURCE_BASELINE=<file>  other baseline file (negative-path tests)
import fs from "node:fs";
import path from "node:path";
import { F, HERE, loadArtifact, scenario, warmup, members, GOOGLE, notifs, proj, nmail, projSeed, writeResult, fmt } from "./lib.mjs";

const t0 = performance.now();
const baselineFile = process.env.MC34_RESOURCE_BASELINE ? path.resolve(process.env.MC34_RESOURCE_BASELINE) : path.join(HERE, "resource-baseline.json");
if (!fs.existsSync(baselineFile)) { console.error("FAIL  resource baseline file missing: " + path.basename(baselineFile)); process.exit(1); }
const BL = JSON.parse(fs.readFileSync(baselineFile, "utf8"));
const A = await loadArtifact();
const mod = A.mod;
await warmup(mod);

const M28 = members(28), R27 = M28.slice(1), SENDER = M28[0], VOL = M28[3];
const chatP = `/api/projects/${F.PID}/chat`;
const post = async (sc, who = SENDER, body = { text: "Pesan uji" }) => sc.call("POST", chatP, { cookie: await sc.as(who), body });
const SUBS = await Promise.all(Array.from({ length: 12 }, (_, i) => F.pushSub(200 + i)));

// ---------------------------------------------------------------- scenario catalog (same setup as MCFITUR-33)
const forumN = (n, k = 1, gapMs = 60e3, extraSeed = {}) => [members(n), projSeed(members(n), extraSeed), async (sc, ck) => {
  const ms = members(n);
  for (let i = 0; i < k; i++) { if (i) F.advance(gapMs); const r = await post(sc, ms[0], { text: "Pesan uji " + i }); ck(r.status === 200 && r.json?.ok, `message ${i + 1}: 200 ok`); }
  ck(proj(sc.kv).chat.length === k, `${k} message(s) persisted`);
  ck(ms.slice(1).every((u) => notifs(sc.kv, u).length === Math.min(60, k + (extraSeed["notif:" + u.email]?.length || 0))), "every other member notified for every message");
}];
const pollCost = (p, method, intervalMs) => [M28, projSeed(M28), async (sc, ck) => {
  const c = await sc.as(VOL);
  const first = await sc.call(method, p, { cookie: c, body: method === "POST" ? {} : undefined });
  ck(first.status === 200, "first request 200");
  const k0 = sc.kv.stats.ops.get.ok + sc.kv.stats.ops.getWithMetadata.ok, w0 = sc.kv.stats.ops.put.ok;
  let okAll = true;
  for (let i = 0; i < 6; i++) { F.advance(intervalMs); okAll = (await sc.call(method, p, { cookie: c })).status === 200 && okAll; }
  ck(okAll, "6 polls 200");
  return { perPoll: { kvReads: (sc.kv.stats.ops.get.ok + sc.kv.stats.ops.getWithMetadata.ok - k0) / 6, kvWrites: (sc.kv.stats.ops.put.ok - w0) / 6 } };
}];
const half = R27.filter((_, i) => i % 2 === 0);
const pushSeed = {};
R27.slice(0, 9).forEach((u, i) => { pushSeed["push:" + u.email] = i === 0 ? [SUBS[1], SUBS[2]] : [SUBS[3 + i]]; });
const CAT = {
  "forum1/1": forumN(1), "forum1/5": forumN(5), "forum1/10": forumN(10), "forum1/28": forumN(28), "forum1/50": forumN(50), "forum1/100": forumN(100),
  "forum10/28": forumN(28, 10), "burst10/28": forumN(28, 10, 5e3),
  "history60/28": forumN(28, 1, 0, Object.fromEntries(R27.map((u) => ["notif:" + u.email, F.notifHistory(60)]))),
  "taskCreate1/28": [M28, projSeed(M28), async (sc, ck) => {
    const r = await sc.call("POST", `/api/projects/${F.PID}/tasks`, { cookie: await sc.as(SENDER), body: { title: "Tugas baru", assignees: [M28[1].email], deadline: "2026-12-20" } });
    ck(r.status === 200 && proj(sc.kv).tasks.length === 2 && notifs(sc.kv, M28[1]).length === 1, "task persisted, assignee notified");
  }],
  "taskStatus/28": [M28, projSeed(M28), async (sc, ck) => {
    const r = await sc.call("PATCH", `/api/projects/${F.PID}/tasks/t0001`, { cookie: await sc.as(SENDER), body: { status: "Selesai" } });
    ck(r.status === 200 && proj(sc.kv).tasks[0].status === "Selesai" && proj(sc.kv).tasks[0].completedAt, "status + completedAt persisted");
  }],
  "google/28": [M28, projSeed(M28, GOOGLE), async (sc, ck) => { await post(sc); ck(R27.every((u) => notifs(sc.kv, u).length === 1), "27 in-app notifications"); }],
  "google10/28": [M28, projSeed(M28, GOOGLE), async (sc, ck) => { for (let i = 0; i < 10; i++) { if (i) F.advance(60e3); await post(sc, SENDER, { text: "m" + i }); } ck(R27.every((u) => notifs(sc.kv, u).length === 10), "270 in-app notifications"); }],
  "digestHalf/28": [M28, projSeed(M28, { ...GOOGLE, ...nmail(half, "harian") }), async (sc, ck) => { await post(sc); ck(half.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1), "14 digest entries"); }],
  "digestAll/28": [M28, projSeed(M28, { ...GOOGLE, ...nmail(R27, "harian") }), async (sc, ck) => { await post(sc); ck(R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1), "27 digest entries"); }],
  "digestAll10/28": [M28, projSeed(M28, { ...GOOGLE, ...nmail(R27, "harian") }), async (sc, ck) => { for (let i = 0; i < 10; i++) { if (i) F.advance(60e3); await post(sc, SENDER, { text: "m" + i }); } ck(R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 10), "270 digest entries"); }],
  "mixed/28": [M28, projSeed(M28, { ...GOOGLE, ...pushSeed, ["pushpref:" + R27[2].email]: { all: false, off: [] }, ["pushpref:" + R27[3].email]: { all: true, off: ["info"] }, ...nmail(R27.slice(9, 12), "mati"), ...nmail(R27.slice(12, 15), "harian") }), async (sc, ck) => {
    const expired = SUBS[4].endpoint;
    sc.net.pushStatus = (p) => (("https://push.example.test" + p) === expired ? 410 : 201);
    await post(sc);
    ck(R27.every((u) => notifs(sc.kv, u).length === 1) && (sc.kv.json("push:" + R27[1].email) || []).length === 0, "27 in-app notifications, expired subscription pruned");
  }],
  "mailed/28": [M28, projSeed(M28, GOOGLE), async (sc, ck) => {
    const r = await sc.call("POST", "/api/tasks/x0001/share-email", { cookie: await sc.as(SENDER), body: { to: [...R27, SENDER].map((u) => u.email), title: "Tugas dibagikan" } });
    ck(r.status === 200 && R27.every((u) => notifs(sc.kv, u).length === 1), "share-email: 27 in-app notifications");
  }],
  "globalOff/28": [M28, projSeed(M28, { ...GOOGLE, notifcfg: { mode: "mati" } }), async (sc, ck) => { await post(sc); ck(R27.every((u) => notifs(sc.kv, u).length === 1), "27 in-app notifications"); }],
  "anon": [M28, projSeed(M28), async (sc, ck) => {
    const st = [];
    for (const p of ["/", "/app.css", "/app.js", "/logo.png", "/manifest.webmanifest", "/sw.js", "/favicon.svg"]) st.push((await sc.call("GET", p)).status);
    ck(st.every((s) => s === 200) && (await sc.call("GET", "/api/me")).status === 401, "7 public assets 200, /api/me 401");
  }],
  "dashVol": [M28, projSeed(M28), async (sc, ck) => dashboard(sc, ck, VOL)],
  "dashKoor": [M28, projSeed(M28), async (sc, ck) => dashboard(sc, ck, F.KOOR)],
  "openProject": [[...M28, F.user(999)], projSeed(M28), async (sc, ck) => {
    const r = await sc.call("GET", `/api/projects/${F.PID}`, { cookie: await sc.as(VOL) });
    const d = await sc.call("GET", `/api/projects/${F.PID}`, { cookie: await sc.as(F.user(999)) });
    ck(r.status === 200 && r.json?.members?.length === 28 && d.status === 403, "member 200 with 28 members; non-member 403");
  }],
  "poll-ping": pollCost("/api/mc19/ping?r=%23%2F", "GET", 60e3),
  "poll-notif": pollCost("/api/notif", "GET", 120e3),
  "poll-fread": pollCost(`/api/mc19/fread/${F.PID}`, "GET", 45e3),
  "poll-harih": pollCost(`/api/projects/${F.PID}`, "GET", 20e3),
  "cronHourly": cron("0 * * * *", {}),
  "cronHourlyGoogle": cron("0 * * * *", GOOGLE),
  "cronDaily": cron("0 0 * * *", {}),
  "cronDailyDigest": cron("0 0 * * *", { ...GOOGLE, digestidx: half.map((u) => u.email), ...Object.fromEntries(half.map((u) => ["digest:" + u.email, [{ t: "x", title: "a", body: "b", link: "#/" }, { t: "x", title: "c", body: "d", link: "#/" }]])) }, (sc, ck) => ck(half.every((u) => !sc.kv.store.has("digest:" + u.email)) && (sc.kv.json("digestidx") || []).length === 0, "digests delivered, deleted, index reset")),
};
async function dashboard(sc, ck, who) {
  const c = await sc.as(who), r = {};
  for (const p of ["/api/me", "/api/dashboard", "/api/notif", "/api/mc19/ping?r=%23%2F", "/api/prefs", "/api/agenda?division=all"]) r[p] = await sc.call("GET", p, { cookie: c });
  ck(Object.values(r).every((x) => x.status === 200) && r["/api/me"].json?.user?.email === who.email && r["/api/dashboard"].json?.mine && Array.isArray(r["/api/notif"].json?.items), "6 dashboard requests 200 with their structures");
}
function cron(expr, extra, more) {
  return [M28, projSeed(M28, extra), async (sc, ck) => { const r = await sc.cron(expr); ck(r.waitUntil === 1 && r.bgRejected === 0, "scheduled handler completed without rejection"); if (more) more(sc, ck); }];
}

// ---------------------------------------------------------------- evaluate
const missing = Object.keys(BL.scenarios).filter((k) => !CAT[k]);
if (missing.length) { console.error("FAIL  baseline scenarios without a definition: " + missing.join(", ")); process.exit(1); }
const rows = [];
for (const [id, def] of Object.entries(BL.scenarios)) {
  const [people, seed, body] = CAT[id];
  const r = await scenario(id, people, seed, body, { mod });
  const obs = def.perPoll ? { ...r.observed?.perPoll } : r.metrics;
  const asserts = [];
  for (const [metric, [kind, value, why]] of Object.entries(def.metrics)) {
    const v = obs?.[metric];
    let status;
    if (typeof v !== "number") status = "FAIL";
    else if (kind === "exact") status = v === value ? "PASS" : "FAIL";
    else if (kind === "budget") status = v > value ? "FAIL" : v < value ? "PASS (IMPROVED)" : "PASS";
    else if (kind === "characterized") status = v === value ? "PASS (CHARACTERIZED)" : "BASELINE CHANGED — REVIEW REQUIRED";
    else status = "FAIL";
    // a lower count only passes when the scenario's business outcome is intact
    if (!r.ok && status.startsWith("PASS")) status = "FAIL";
    asserts.push({ metric, kind, baseline: value, observed: v, status, rationale: BL.rationale[why] || why });
  }
  rows.push({ id, source: def.source, functionalOk: r.ok, functionalChecks: r.checks, unexpectedNetwork: r.metrics.unexpectedNetwork, asserts, observed: r.metrics });
}

// ---------------------------------------------------------------- report
let fails = 0, reviews = 0, improved = 0;
for (const row of rows) {
  const bad = row.asserts.filter((a) => a.status === "FAIL"), rev = row.asserts.filter((a) => a.status.startsWith("BASELINE"));
  fails += bad.length + (row.functionalOk ? 0 : 1); reviews += rev.length; improved += row.asserts.filter((a) => a.status === "PASS (IMPROVED)").length;
  const head = !row.functionalOk || bad.length ? "FAIL" : rev.length ? "REVIEW" : "PASS";
  console.log(fmt(head, `${row.id.padEnd(17)} ` + row.asserts.map((a) => `${a.metric}=${a.observed}${a.status === "PASS" || a.status === "PASS (CHARACTERIZED)" ? "" : "[" + a.status + " vs " + a.baseline + "]"}(${a.kind[0]})`).join(" ")));
  for (const c of row.functionalChecks.filter((c) => !c.ok)) console.log("           ✗ " + c.label + (c.info ? "  — " + c.info : ""));
}
const byKind = (k) => rows.flatMap((r) => r.asserts).filter((a) => a.kind === k).length;
const file = writeResult("resource-results", {
  suite: "test-resources", artifact: A.meta, baselineFile: path.basename(baselineFile),
  summary: { scenarios: rows.length, assertions: rows.reduce((a, r) => a + r.asserts.length, 0), exact: byKind("exact"), budget: byKind("budget"), characterized: byKind("characterized"), failed: fails, reviewRequired: reviews, improved },
  elapsedMs: Math.round(performance.now() - t0), rows,
});
console.log(`\nresource assertions: ${byKind("exact")} exact, ${byKind("budget")} budget, ${byKind("characterized")} characterized — FAIL ${fails}, BASELINE CHANGED — REVIEW REQUIRED ${reviews}, improved ${improved} → ${file}`);
process.exit(fails || reviews ? 1 : 0);
