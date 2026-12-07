// MCFITUR-35A — runtime part of the Track A equivalent AE-NOTIF-READS (spawned by alat-uji/mcfitur34/active-equivalents.mjs).
// Runs the artifact given in MC34_DIST through the shared workloads (mock KV / network only) and verifies:
//   - successful paths (forum 28 members, daily-digest fan-out, daily digest cron): KV get/put/delete totals and the
//     per-category KV map equal the reviewed expectations (= the preflight measurements on the canonical artifact);
//   - failure paths (notification / digest read failure): every notification/digest key is read at most once per request
//     and no retry delay is scheduled (no retry, no backoff);
//   - no workload schedules a retry delay.
// The checks hold for the canonical MCFITUR-31 artifact and for the approved MCFITUR-35A artifact alike.
// Prints exactly one JSON line { ok, checks: [{ label, ok, info }] } as its last output line; exit 0 = all checks ok.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { F, loadArtifact, warmup } from "../mcfitur34/lib.mjs";
import { runWorkloads } from "./workloads.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const EXP = JSON.parse(fs.readFileSync(path.join(HERE, "resource-expectations.json"), "utf8")).workloads;
const SUCCESS = ["forum28-success", "forum28-digest-harian", "cron-digest-14-success"];
const FAILURE = ["notif-read-failure", "digest-read-failure"];
const checks = [];
const ck = (ok, label, info = "") => checks.push({ ok: !!ok, label, info: String(info) });
try {
  const A = await loadArtifact();
  await F.quiet(async () => {
    await warmup(A.mod);
    const m = await runWorkloads(A.mod, [...SUCCESS, ...FAILURE]);
    for (const id of SUCCESS) {
      ck(m[id]?.scenarioOk, `${id}: ran without unexpected network access`, (m[id]?.failedChecks || []).join("; "));
      for (const k of ["totals", "kv"]) ck(JSON.stringify(m[id]?.[k]) === JSON.stringify(EXP[id][k]), `${id}: successful-path KV ${k} unchanged`, JSON.stringify(m[id]?.[k]));
    }
    for (const id of FAILURE) ck(m[id]?.scenarioOk && m[id].maxGetsPerKey === 1, `${id}: each key read at most once (no retry)`, m[id]?.maxGetsPerKey);
    for (const id of [...SUCCESS, ...FAILURE]) ck(m[id]?.retryDelays === 0, `${id}: no retry delay scheduled`, m[id]?.retryDelays);
  });
} catch (e) {
  ck(false, "runtime check ran", e.message);
}
const ok = checks.length > 0 && checks.every((c) => c.ok);
console.log(JSON.stringify({ ok, checks }));
process.exit(ok ? 0 : 1);
