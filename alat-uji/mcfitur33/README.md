# alat-uji/mcfitur33 — offline quota measurement (MCFITUR-33)

Measurement tools only. Nothing here is part of the build or the deployed Worker.
Full findings: `docs/MCFITUR-33-QUOTA-MEASUREMENT.md`.

## Files

| File | Purpose |
|---|---|
| `fixtures.mjs` | Deterministic clock/random/UUID, counting mock KV (get/getWithMetadata/put/delete/list: attempted/ok/failed, per key category, payload bytes, fault injection, barrier hooks), counting Cache API mock, network router (Notion, Google token/Gmail/Calendar/Drive, Zoom, Web Push) that **rejects every other host**, synthetic users (`@example.test`), sessions, project/notification/push fixtures. |
| `measure-quota.mjs` | Harness. Loads the exact `dist/worker.js` (byte-identical temp copy) through its real `fetch()`/`scheduled()` handlers; runs user scenarios, the notification fan-out matrix (1/5/10/28/50/100 members), 28-member variants A–G, notification-history growth, failure/quota injection, controlled concurrency (two simulated isolates with deterministic barriers), and the frontend polling simulation (original `app.js` functions in `../mcfitur31/fnsandbox.mjs` with virtual timers). |
| `workload-model.mjs` | Configurable daily model (low / expected / high, 28 volunteers). Uses measured per-action costs from `work/quota-results.json`; all volumes and limits are labelled assumptions. |
| `work/` | Generated results (git-ignored by `.gitignore` in this folder). |

## Commands (from `notion-setup/`)

```bash
node scripts/build.mjs                                   # generate dist/worker.js (identity build)
node alat-uji/mcfitur33/measure-quota.mjs                # → work/quota-results.json (+ console summary)
node alat-uji/mcfitur33/measure-quota.mjs --repro        # run twice in child processes, compare deterministic output
node alat-uji/mcfitur33/workload-model.mjs               # → work/workload-model.json (+ table)
node alat-uji/mcfitur33/workload-model.mjs --config my.json   # override assumptions/limits (deep merge)
```

Exit code 1 if `dist/worker.js` is missing/not canonical, an integrity check fails, or unexpected network access occurs.

## What the numbers mean

* **KV counts** are calls that reach the raw mock binding = estimated billable operations. The Worker's own isolate
  cache (`Ui`) answers some reads before that; application-level calls are reported separately from an **instrumented
  copy** (exact bytes + one appended line `export { Ht as __mcHt };`, temp folder only, labelled in the results).
* **Not Cloudflare billing data.** Node.js does not reproduce isolates, eventual consistency, CPU limits or billing.
* Each scenario starts one simulated week later so all TTL caches in the shared module are stale; the VAPID key
  (isolate-permanent) is warmed once. A child-process cold-module run checks that this gives identical counts.
* Notion/Google/Zoom/push answers are synthetic. Data-dependent calls on empty datasets are lower bounds.
* Frontend results are **simulated** (original functions, fake DOM, virtual timers), not measured browser traffic.
* Statuses: `MEASURED` (all business checks passed), `NOT VERIFIED` (a check failed), `NOT MEASURED` (with reason),
  `SIMULATED`, `STATIC`.

## Safety

Offline only; no credentials (fake secrets); synthetic data; temp folder removed; `dist/worker.js`, `src/legacy/`,
`scripts/` and `alat-uji/mcfitur31/` fingerprinted before and after each run. Node.js built-in modules only.
