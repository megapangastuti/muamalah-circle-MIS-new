// MCFITUR-35A — validation of the step A10 evidence (alat-uji/mcfitur35a/work/notif-integrity-results.json).
// Used by scripts/verify-all.mjs (A10) and by the negative tests in scripts/tests/transition.test.mjs (T5.5).
// Returns a list of errors; an empty list means the evidence is complete, passing, from this run and for this artifact.
// Missing, failed, stale (other run id), foreign (other artifact) or incomplete evidence (fewer scenarios / checks /
// resource assertions than expected, skipped scenarios, scenarios without checks) is rejected. Never counts a skipped or
// not-run scenario as PASS.
// MCFITUR-37A: expect.requiredIds (optional) lists scenario ids that must be present and passing (the digest delivery
// reliability section F2, its mutation check MUT-37A-mutants, C06 and C07); evidence without them is rejected.
export const DIGEST_37A_REQUIRED = Object.freeze(["R01-success-deliver-then-clean","R02-gmail-total-failure-then-retry","R03-gmail-partial-rejection-isolated","R04-ambiguous-batch-fallback-residual","R05-ambiguous-single-kept","R06-ze-result-undefined (instrumented)","R06-ze-result-sent-not-integer (instrumented)","R06-ze-result-failed-missing (instrumented)","R06-ze-result-failed-unknown-recipient (instrumented)","R06-ze-result-count-mismatch (instrumented)","R06-ze-result-negative-sent (instrumented)","R06-ze-result-throws (instrumented)","R06-ze-result-failed-entry-without-to (instrumented)","R06-ze-result-failed-null-entry (instrumented)","R06-ze-result-failed-duplicate-count-mismatch (instrumented)","R06d-ze-duplicate-failed-entry (instrumented)","R07-delete-failure-at-0","R07-delete-failure-at-6","R07-delete-failure-at-13","R08-cleanup-reread-failure","R09-index-write-failure","R10-index-reread-failure","R11-index-malformed-at-reread","R12-concurrent-enqueue-before-reread","R13-residual-race-reread-to-delete","R14-new-index-recipient-during-processing","R15-forum-message-during-delivery","R16-global-off-explicit-suppression","R16b-global-off-reported-as-not-sent","R17a-missing-config-gmail-failure-kept","R17b-unreadable-config-not-suppression","R17c-google-auth-failure-kept","R18-personal-off-existing-behaviour","R18b-personal-off-not-counted-as-sent","R18c-invalid-address-existing-behaviour","R19-ttl-refresh","R20a-empty-index","R20b-empty-and-missing-digest","R21-rendering-preserved","R22-interruption-after-delivery","R23-repeated-run-no-duplicate","R24-overlapping-runs-residual","MUT-37A-mutants","C06-cron-index-write-failure","C07-cron-digest-delete-failure"]);
export function notifIntegrityEvidenceErrors(j, { runId, artifactSha256, expect }) {
  const errs = [];
  if (!j || typeof j !== "object" || Array.isArray(j)) return ["MCFITUR-35A evidence missing or not a JSON object"];
  if (j.suite !== "mcfitur35a/test-notif-integrity") errs.push(`unexpected suite ${JSON.stringify(j.suite)}`);
  if (!runId || j.runId !== runId) errs.push(`stale evidence: run id ${JSON.stringify(j.runId)} is not this run`);
  if (!artifactSha256 || j.artifact?.sha256 !== artifactSha256) errs.push(`evidence for another artifact (${String(j.artifact?.sha256).slice(0, 12)}…)`);
  if (j.ok !== true) errs.push("evidence does not record a successful run (ok !== true)");
  const s = j.summary || {}, r = j.resources || {};
  for (const [k, v] of Object.entries({ scenarios: expect.scenarios, pass: expect.scenarios, fail: 0, checks: expect.checks, failedChecks: 0 })) if (s[k] !== v) errs.push(`summary.${k} = ${s[k]}, expected ${v}`);
  for (const [k, v] of Object.entries({ workloads: expect.resourceWorkloads, assertions: expect.resourceAssertions, failed: 0 })) if (r[k] !== v) errs.push(`resources.${k} = ${r[k]}, expected ${v}`);
  const res = Array.isArray(j.results) ? j.results : [];
  if (res.length !== expect.scenarios) errs.push(`${res.length} scenario records, expected ${expect.scenarios}`);
  const notPassing = res.filter((x) => x.ok !== true || !Array.isArray(x.checks) || !x.checks.length || x.checks.some((c) => c.ok !== true));
  if (notPassing.length) errs.push(`scenario(s) failed, skipped or without checks: ${notPassing.map((x) => x.id).slice(0, 5).join(", ")}`);
  if (res.reduce((n, x) => n + (Array.isArray(x.checks) ? x.checks.length : 0), 0) !== expect.checks) errs.push("check records do not add up to the expected check count");
  const ids = new Set(res.map((x) => x.id));
  if (ids.size !== res.length) errs.push("duplicate scenario ids");
  const missingIds = (expect.requiredIds || []).filter((id) => !res.some((x) => x.id === id && x.ok === true));
  if (missingIds.length) errs.push(`required scenario(s) missing or not passing: ${missingIds.slice(0, 5).join(", ")}`);
  const rows = Array.isArray(r.rows) ? r.rows : [];
  if (rows.length !== expect.resourceAssertions || rows.some((x) => x.ok !== true)) errs.push("resource assertion records missing or not passing");
  return errs;
}
