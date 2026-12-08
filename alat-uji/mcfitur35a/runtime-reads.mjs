// MCFITUR-35A — runtime part of the Track A equivalent AE-NOTIF-READS (spawned by alat-uji/mcfitur34/active-equivalents.mjs).
// Runs the artifact given in MC34_DIST through the shared workloads (mock KV / network only) and verifies:
//   - successful paths (forum 28 members, daily-digest fan-out, daily digest cron): KV get/put/delete totals and the
//     per-category KV map equal the reviewed expectations (= the preflight measurements on the canonical artifact);
//   - failure paths (notification / digest read failure): every notification/digest key is read at most once per request
//     and no retry delay is scheduled (no retry, no backoff);
//   - no workload schedules a retry delay.
// The checks hold for the canonical MCFITUR-31 artifact and for the approved MCFITUR-35A artifact alike.
// MCFITUR-37A (MCFITUR-37A-PHASE-3-OWNER-APPROVAL): when digestProfile() validates the reviewed MCFITUR-37A Qn, the daily
// digest cron uses the reviewed "mcfitur37a" expectations, and the override itself is checked against the base: KV writes,
// deletes and network (Gmail, token) identical; the only extra reads are one digest re-read per deleted digest plus one index
// re-read. An invalid MCFITUR-37A Qn fails; pre-MCFITUR-37A artifacts use the unchanged base expectations.
// Prints exactly one JSON line { ok, checks: [{ label, ok, info }] } as its last output line; exit 0 = all checks ok.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { F, loadArtifact, warmup } from "../mcfitur34/lib.mjs";
import { runWorkloads } from "./workloads.mjs";
import { digestProfile } from "./digest-profile.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RES = JSON.parse(fs.readFileSync(path.join(HERE, "resource-expectations.json"), "utf8"));
const EXP = RES.workloads;
const DIGEST_CRON = "cron-digest-14-success";
const SUCCESS = ["forum28-success", "forum28-digest-harian", "cron-digest-14-success"];
const FAILURE = ["notif-read-failure", "digest-read-failure"];
const checks = [];
const ck = (ok, label, info = "") => checks.push({ ok: !!ok, label, info: String(info) });
try {
  const A = await loadArtifact();
  const dp = digestProfile(fs.readFileSync(process.env.MC34_DIST ? path.resolve(process.env.MC34_DIST) : path.join(HERE, "..", "..", "dist", "worker.js"), "utf8"));
  const exp = { ...EXP };
  if (dp.profile === "mc37a") {
    ck(dp.ok, "MCFITUR-37A Qn matches the approved profile", dp.ok ? dp.info : dp.errs.join("; "));
    const b = EXP[DIGEST_CRON], o = RES.mcfitur37a?.workloads?.[DIGEST_CRON];
    const same = (k) => JSON.stringify(o?.[k]) === JSON.stringify(b[k]);
    const kvDiff = o ? Object.keys({ ...b.kv, ...o.kv }).filter((k) => b.kv[k] !== o.kv[k]).sort() : ["missing"];
    const extraOk = !!o && o.totals.get - b.totals.get === b.totals.delete + 1 && o.kv["get digest:*"] - b.kv["get digest:*"] === b.totals.delete && o.kv["get digestidx"] - b.kv["get digestidx"] === 1;
    ck(o && extraOk && same("net") && ["put", "putOk", "delete"].every((k) => o.totals[k] === b.totals[k]) && JSON.stringify(kvDiff) === JSON.stringify(["get digest:*", "get digestidx"]) && o.retryDelays === 0,
      `${DIGEST_CRON}: reviewed MCFITUR-37A expectation = base + 1 re-read per deleted digest + 1 index re-read; writes, deletes, Gmail unchanged`, o ? `get ${b.totals.get}→${o.totals.get}, differing kv ${kvDiff.join(",")}` : "mcfitur37a expectation missing");
    if (o) exp[DIGEST_CRON] = o;
  }
  await F.quiet(async () => {
    await warmup(A.mod);
    const m = await runWorkloads(A.mod, [...SUCCESS, ...FAILURE]);
    for (const id of SUCCESS) {
      ck(m[id]?.scenarioOk, `${id}: ran without unexpected network access`, (m[id]?.failedChecks || []).join("; "));
      for (const k of ["totals", "kv"]) ck(JSON.stringify(m[id]?.[k]) === JSON.stringify(exp[id][k]), `${id}: successful-path KV ${k} unchanged`, JSON.stringify(m[id]?.[k]));
    }
    if (dp.profile === "mc37a") ck(JSON.stringify(m[DIGEST_CRON]?.net) === JSON.stringify(exp[DIGEST_CRON].net), `${DIGEST_CRON}: MCFITUR-37A Gmail / token / push requests unchanged`, JSON.stringify(m[DIGEST_CRON]?.net));
    for (const id of FAILURE) ck(m[id]?.scenarioOk && m[id].maxGetsPerKey === 1, `${id}: each key read at most once (no retry)`, m[id]?.maxGetsPerKey);
    for (const id of [...SUCCESS, ...FAILURE]) ck(m[id]?.retryDelays === 0, `${id}: no retry delay scheduled`, m[id]?.retryDelays);
  });
} catch (e) {
  ck(false, "runtime check ran", e.message);
}
const ok = checks.length > 0 && checks.every((c) => c.ok);
console.log(JSON.stringify({ ok, checks }));
process.exit(ok ? 0 : 1);
