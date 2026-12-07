// MCFITUR-35A — validation of the step A10 evidence (alat-uji/mcfitur35a/work/notif-integrity-results.json).
// Used by scripts/verify-all.mjs (A10) and by the negative tests in scripts/tests/transition.test.mjs (T5.5).
// Returns a list of errors; an empty list means the evidence is complete, passing, from this run and for this artifact.
// Missing, failed, stale (other run id), foreign (other artifact) or incomplete evidence (fewer scenarios / checks /
// resource assertions than expected, skipped scenarios, scenarios without checks) is rejected. Never counts a skipped or
// not-run scenario as PASS.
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
  const rows = Array.isArray(r.rows) ? r.rows : [];
  if (rows.length !== expect.resourceAssertions || rows.some((x) => x.ok !== true)) errs.push("resource assertion records missing or not passing");
  return errs;
}
