// MCFITUR-35A — validation of the step A10 evidence (alat-uji/mcfitur35a/work/notif-integrity-results.json).
// Used by scripts/verify-all.mjs (A10) and by the negative tests in scripts/tests/transition.test.mjs (T5.5).
// Returns a list of errors; an empty list means the evidence is complete, passing, from this run and for this artifact.
// Missing, failed, stale (other run id), foreign (other artifact) or incomplete evidence (fewer scenarios / checks /
// resource assertions than expected, skipped scenarios, scenarios without checks) is rejected. Never counts a skipped or
// not-run scenario as PASS.
// MCFITUR-37A: expect.requiredIds (optional) lists scenario ids that must be present and passing (the digest delivery
// reliability section F2, its mutation check MUT-37A-mutants, C06 and C07); evidence without them is rejected.
export const DIGEST_37A_REQUIRED = Object.freeze(["R01-success-deliver-then-clean","R02-gmail-total-failure-then-retry","R03-gmail-partial-rejection-isolated","R04-ambiguous-batch-fallback-residual","R05-ambiguous-single-kept","R06-ze-result-undefined (instrumented)","R06-ze-result-sent-not-integer (instrumented)","R06-ze-result-failed-missing (instrumented)","R06-ze-result-failed-unknown-recipient (instrumented)","R06-ze-result-count-mismatch (instrumented)","R06-ze-result-negative-sent (instrumented)","R06-ze-result-throws (instrumented)","R06-ze-result-failed-entry-without-to (instrumented)","R06-ze-result-failed-null-entry (instrumented)","R06-ze-result-failed-duplicate-count-mismatch (instrumented)","R06d-ze-duplicate-failed-entry (instrumented)","R07-delete-failure-at-0","R07-delete-failure-at-6","R07-delete-failure-at-13","R08-cleanup-reread-failure","R09-index-write-failure","R10-index-reread-failure","R11-index-malformed-at-reread","R12-concurrent-enqueue-before-reread","R13-residual-race-reread-to-delete","R14-new-index-recipient-during-processing","R15-forum-message-during-delivery","R16-global-off-explicit-suppression","R16b-global-off-reported-as-not-sent","R17a-missing-config-gmail-failure-kept","R17b-unreadable-config-not-suppression","R17c-google-auth-failure-kept","R18-personal-off-existing-behaviour","R18b-personal-off-not-counted-as-sent","R18c-invalid-address-existing-behaviour","R19-ttl-refresh","R20a-empty-index","R20b-empty-and-missing-digest","R21-rendering-preserved","R22-interruption-after-delivery","R23-repeated-run-no-duplicate","R24-overlapping-runs-residual","MUT-37A-mutants","C06-cron-index-write-failure","C07-cron-digest-delete-failure"]);
// MCFITUR-37 (Alt 1, owner-approved): Gmail delivery-path scenarios and their mutation check, required in A10 evidence
export const EMAIL_37_REQUIRED = Object.freeze(["E01-normal-1","E01-normal-3","E01-normal-4","E01-normal-28","E01-normal-41","E02-partial-rejection","E03-token-failure-28","E04-token-failure-3","E05-batch-401-no-fallback","E06-batch-403-no-fallback","E07-batch-429-fallback-preserved","E08-single-429-stops-loop","E09-batch-503-fallback-preserved","E10-single-5xx-continues","E11-single-401-stops-loop","E12-ambiguous-batch-still-resent","E13-global-off","E14-person-off-all","E15-invalid-address-dropped","E16-all-invalid-no-token","E17-caller-Qn-token-failure-digests-kept","E18-caller-forum-langsung-token-failure","E19-privacy-no-address-or-content-in-logs","MUT-37-mutants"]);
export const EMAIL_37_PHASE3_REQUIRED = Object.freeze(["E01-normal-5", "E01-normal-40", "E01-normal-80", "E20-global-auth-first-batch", "E21-global-authz-first-batch", "E22-global-after-success", "E23-unknown-batch-403", "E24-global-rate-limit", "E25-recipient-403", "E26-unknown-403", "E27-unknown-429", "E28-recipient-429", "E29-Qn-global-failure-keeps-digests", "E30-shared-google-helper-errors"]);
export const EMAIL_37_PHASE31_REQUIRED = Object.freeze(["E31-single-refresh", "E31-batch-refresh", "E31-refresh-fails", "E31-before-threshold"]);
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

// REL-01: validate subprocess and evidence; the caller must supply this run and artifact.
export const REL01_REQUIRED = Object.freeze(["read-one","read-all","read-missing","read-empty","read-already","read-absent-id","read-read-rejected","read-malformed","read-non-array","read-put-rejected","read-ambiguous-put","read-unauthenticated","read-recipient-isolation","seen-one","seen-all","seen-missing","seen-empty","seen-already","seen-absent-id","seen-read-rejected","seen-malformed","seen-non-array","seen-put-rejected","seen-ambiguous-put","seen-unauthenticated","seen-recipient-isolation"]);
export function rel01EvidenceErrors(processResult, runId, sha256) {
  const errors = [];
  if (!processResult || processResult.status !== 0 || processResult.error || processResult.signal) errors.push("child failed");
  let evidence;
  try { evidence = JSON.parse(String(processResult?.stdout || "").trim().split(/\r?\n/).at(-1)); }
  catch { return [...errors, "missing or malformed output"]; }
  if (!evidence || evidence.suite !== "REL-01" || !runId || evidence.runId !== runId || !sha256 || evidence.artifactSha256 !== sha256 || evidence.scenarios !== 26 || evidence.failures !== 0 || evidence.ok !== true) errors.push("invalid identity or summary");
  const rows = Array.isArray(evidence?.results) ? evidence.results : [];
  if (rows.length !== 26 || new Set(rows.map(x => x?.id)).size !== 26 || rows.some(x => !x || x.ok !== true) || REL01_REQUIRED.some(id => !rows.some(x => x.id === id && x.ok === true))) errors.push("invalid scenario records");
  return errors;
}
