// MCFITUR-35A — shared resource workloads (mock KV / network only). Used by measure-resources.mjs (measurement),
// test-notif-integrity.mjs (mandatory exact resource assertions, step A10) and runtime-reads.mjs (runtime part of the
// Track A equivalent AE-NOTIF-READS). Every workload runs through the exported fetch()/scheduled() handlers of the artifact.
import { F, scenario, members, GOOGLE, projSeed, nmail } from "../mcfitur34/lib.mjs";

const M28 = members(28), R27 = M28.slice(1), S = M28[0];
const hist = () => Object.fromEntries(R27.map((u) => ["notif:" + u.email, F.notifHistory(30)]));
const oldDigest = () => Object.fromEntries(R27.map((u) => ["digest:" + u.email, [{ t: "2026-11-30T00:00:00.000Z", title: "lama", body: "", link: "#/" }]]));
const cronSeed = () => projSeed(M28, { ...GOOGLE, digestidx: R27.slice(0, 14).map((u) => u.email), ...Object.fromEntries(R27.slice(0, 14).map((u) => ["digest:" + u.email, [{ t: "x", title: "a", body: "", link: "#/" }]])) });

// Date-dependent daily-cron jobs unrelated to digests (monthly award on the 1st, monthly-report reminder on the 15th–21st,
// end-of-month peak) are avoided: pinned cron runs are moved to the 4th–10th (WIB). The mock clock restarts with every
// scenario while the Worker's module-level isolate KV cache (Ea) survives across scenarios of one process; an entry cached
// by a later mock instant would look "fresh" to an earlier one. Pinned runs are therefore strictly monotonic: each starts
// at least 3 days after the previous pinned run (a scenario advances its own clock by at most 2 days after pinning).
// Test-harness artefact only: in production Date.now() never goes backwards.
let highWater = 0;
const dayWib = () => new Date(F.clock.now + 7 * 36e5).getUTCDate();
export const pinDay = () => {
  if (F.clock.now < highWater) F.advance(highWater - F.clock.now);
  while (dayWib() < 4 || dayWib() > 10) F.advance(86400e3);
  highWater = F.clock.now + 3 * 86400e3;
};

// [id, seed(), action(sc, mod), kv faults]
export const WORKLOADS = [
  ["forum28-success", () => projSeed(M28, hist()), "post"],
  ["forum28-google-langsung", () => projSeed(M28, { ...GOOGLE, ...hist() }), "post"],
  ["forum28-digest-harian", () => projSeed(M28, { ...GOOGLE, ...nmail(R27, "harian") }), "post"],
  ["notif-read-failure", () => projSeed(M28, hist()), "post", { get: (k) => /^notif:/.test(k) }],
  ["notif-partial-write-F3", () => projSeed(M28, hist()), "post", { put: (k, n) => n > 14 }],
  ["digest-read-failure", () => projSeed(M28, { ...GOOGLE, ...nmail(R27, "harian"), ...oldDigest(), digestidx: R27.map((u) => u.email) }), "post", { get: (k) => /^digest/.test(k) }],
  ["digest-write-failure", () => projSeed(M28, { ...GOOGLE, ...nmail(R27, "harian") }), "post", { put: (k) => /^digest/.test(k) }],
  ["cron-digest-14-success", cronSeed, "cron"],
  ["cron-digest-14-two-read-failures", cronSeed, "cron", { get: (key) => key === "digest:" + R27[2].email || key === "digest:" + R27[9].email }],
];

const kvOps = (kv) => {
  const o = {};
  for (const l of kv.stats.log) { const k = `${l.op} ${l.cat}${l.ok ? "" : " FAIL"}`; o[k] = (o[k] || 0) + 1; }
  return Object.fromEntries(Object.entries(o).sort());
};
// external calls that the change could affect (Notion calls are covered by the MCFITUR-34 resource baseline, A6)
const NET_KEYS = ["gmail messages", "google gmail batch", "google gmail send", "google token refresh_token", "push send"];

// Runs the named workloads (default: all) on `mod`. Returns { id: { status, totals, kv, net, maxGetsPerKey, retryDelays } }.
export async function runWorkloads(mod, ids) {
  const out = {};
  for (const [id, seed, action, faults] of WORKLOADS) {
    if (ids && !ids.includes(id)) continue;
    const r = await scenario("RES-" + id, M28, seed(), async (sc) => {
      let res;
      if (action === "post") res = await F.call(mod, sc.env, "POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(S), body: { text: "Pesan uji" }, counters: sc.counters });
      else { pinDay(); res = await sc.cron("0 0 * * *"); }
      const s = sc.kv.stats;
      return {
        status: res.status ?? null,
        totals: { get: s.ops.get.attempt, put: s.ops.put.attempt, putOk: s.ops.put.ok, delete: s.ops.delete.attempt },
        kv: kvOps(sc.kv),
        net: Object.fromEntries(NET_KEYS.map((k) => [k, sc.net.n[k] || 0])),
        // a retry would read the same notification/digest key more than once within one request
        maxGetsPerKey: Math.max(0, ...s.log.filter((l) => l.op === "get" && /^(notif:|digest)/.test(l.cat)).reduce((m, l) => m.set(l.key, (m.get(l.key) || 0) + 1), new Map()).values()),
        retryDelays: F.clock.timers.filter((t) => t >= 200).length,
      };
    }, { mod, kvOpts: faults ? { faults } : undefined });
    out[id] = { ...r.observed, scenarioOk: r.ok, failedChecks: r.checks.filter((c) => !c.ok).map((c) => c.label) };
  }
  return out;
}

// Compares measured workloads with the reviewed expectations. Returns a list of { id, label, ok, info }.
export function compareWorkloads(measured, expected) {
  const rows = [];
  for (const [id, exp] of Object.entries(expected)) {
    const m = measured[id];
    if (!m) { rows.push({ id, label: "workload executed", ok: false, info: "missing" }); continue; }
    rows.push({ id, label: "scenario ran without unexpected network access", ok: m.scenarioOk === true, info: m.failedChecks.join("; ") });
    for (const k of ["status", "totals", "kv", "net", "maxGetsPerKey", "retryDelays"]) {
      if (!(k in exp)) continue;
      const ok = JSON.stringify(m[k]) === JSON.stringify(exp[k]);
      rows.push({ id, label: k, ok, info: ok ? "" : `expected ${JSON.stringify(exp[k])}, measured ${JSON.stringify(m[k])}` });
    }
  }
  return rows;
}
