// MCFITUR-36-P0A — validation of the step A11 evidence (alat-uji/mcfitur36p0a/work/runtime-config-results.json).
// Same architecture as A10 (alat-uji/mcfitur35a/evidence.mjs). Used by scripts/verify-all.mjs (A11) and by the negative
// tests in scripts/tests/transition.test.mjs (T5.6). Returns a list of errors; an empty list means the evidence is
// complete, passing, from this run and for this artifact. Missing, failed, stale (other run id), foreign (other artifact),
// malformed or incomplete evidence (fewer scenarios / checks than expected, skipped scenarios, scenarios without checks,
// missing or surviving mutation tests) is rejected. A skipped or not-run scenario is never counted as PASS.
export const RUNTIME_CONFIG_SUITE = "mcfitur36p0a/test-alert-recipients";

export function runtimeConfigEvidenceErrors(j, { runId, artifactSha256, expect }) {
  const errs = [];
  if (!j || typeof j !== "object" || Array.isArray(j)) return ["MCFITUR-36-P0A evidence missing or not a JSON object"];
  if (j.suite !== RUNTIME_CONFIG_SUITE) errs.push(`unexpected suite ${JSON.stringify(j.suite)}`);
  if (!runId || j.runId !== runId) errs.push(`stale evidence: run id ${JSON.stringify(j.runId)} is not this run`);
  if (!artifactSha256 || j.artifact?.sha256 !== artifactSha256) errs.push(`evidence for another artifact (${String(j.artifact?.sha256).slice(0, 12)}…)`);
  if (j.ok !== true) errs.push("evidence does not record a successful run (ok !== true)");
  const s = j.summary || {};
  for (const [k, v] of Object.entries({ scenarios: expect.scenarios, pass: expect.scenarios, fail: 0, checks: expect.checks, failedChecks: 0 })) if (s[k] !== v) errs.push(`summary.${k} = ${s[k]}, expected ${v}`);
  const res = Array.isArray(j.results) ? j.results : [];
  if (res.length !== expect.scenarios) errs.push(`${res.length} scenario records, expected ${expect.scenarios}`);
  const notPassing = res.filter((x) => !x || x.ok !== true || x.skipped || !Array.isArray(x.checks) || !x.checks.length || x.checks.some((c) => !c || c.ok !== true));
  if (notPassing.length) errs.push(`scenario(s) failed, skipped or without checks: ${notPassing.map((x) => x && x.id).slice(0, 5).join(", ")}`);
  if (res.reduce((n, x) => n + (x && Array.isArray(x.checks) ? x.checks.length : 0), 0) !== expect.checks) errs.push("check records do not add up to the expected check count");
  const ids = new Set(res.map((x) => x && x.id));
  if (ids.size !== res.length) errs.push("duplicate scenario ids");
  const m = j.mutation || {}, rows = Array.isArray(m.rows) ? m.rows : [];
  if (m.total !== expect.mutants || m.killed !== expect.mutants || rows.length !== expect.mutants) errs.push(`mutation tests: ${m.killed}/${m.total} killed (${rows.length} records), expected ${expect.mutants}/${expect.mutants}`);
  if (rows.some((x) => !x || x.ok !== true)) errs.push("mutation record(s) not killed or malformed");
  if (new Set(rows.map((x) => x && x.id)).size !== rows.length) errs.push("duplicate mutation ids");
  return errs;
}
