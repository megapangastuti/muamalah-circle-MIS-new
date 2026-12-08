// MCFITUR-36 — validation of the focused polling evidence (alat-uji/mcfitur36/work/polling-results.json), part of the
// mandatory step A5. Same architecture as A10 / A11 (alat-uji/mcfitur35a/evidence.mjs, alat-uji/mcfitur36p0a/evidence.mjs).
// Used by alat-uji/mcfitur34/test-regression.mjs (A5 scenario FE-visibility-polling), by scripts/verify-all.mjs (A5) and by
// the negative tests in scripts/tests/transition.test.mjs (T5.7). Returns a list of errors; an empty list means the
// evidence is complete, passing, from this run and for this artifact. Missing, failed, stale (other run id), foreign (other
// artifact, or a decoded working copy instead of the generated artifact), malformed or incomplete evidence (fewer
// scenarios / checks than expected, a required scenario or mutant missing, skipped scenarios, scenarios without checks,
// surviving mutants) is rejected. A skipped or not-run scenario is never counted as PASS.
export const POLLING_SUITE = "mcfitur36/test-polling";
// every focused scenario and every mutation-detection case is required by id (none may be dropped silently)
export const POLLING_SCENARIOS = Object.freeze(Array.from({ length: 25 }, (_, i) => "S" + String(i + 1).padStart(2, "0")));
export const POLLING_MUTANTS = Object.freeze(["MU1-no-hidden-guard", "MU2-no-single-flight", "MU3-no-post-await-check", "MU4-no-resume", "MU5-no-min-spacing", "MU6-no-session-generation"]);
export const POLLING_EXPECT = Object.freeze({ scenarios: POLLING_SCENARIOS.length, checks: 48, mutants: POLLING_MUTANTS.length });

export function pollingEvidenceErrors(j, { runId, artifactSha256, expect = POLLING_EXPECT, scenarioIds = POLLING_SCENARIOS, mutantIds = POLLING_MUTANTS }) {
  const errs = [];
  if (!j || typeof j !== "object" || Array.isArray(j)) return ["MCFITUR-36 polling evidence missing or not a JSON object"];
  if (j.suite !== POLLING_SUITE) errs.push(`unexpected suite ${JSON.stringify(j.suite)}`);
  if (!runId || j.runId !== runId) errs.push(`stale evidence: run id ${JSON.stringify(j.runId)} is not this run`);
  if (j.source !== "artifact") errs.push(`evidence source ${JSON.stringify(j.source)}: only the generated artifact counts (not a decoded working copy)`);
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
  const missing = scenarioIds.filter((id) => !ids.has(id));
  if (missing.length) errs.push(`required scenario(s) missing: ${missing.slice(0, 5).join(", ")}`);
  const m = j.mutation || {}, rows = Array.isArray(m.rows) ? m.rows : [];
  if (m.total !== expect.mutants || m.killed !== expect.mutants || rows.length !== expect.mutants) errs.push(`mutation tests: ${m.killed}/${m.total} killed (${rows.length} records), expected ${expect.mutants}/${expect.mutants}`);
  if (rows.some((x) => !x || x.ok !== true || !Array.isArray(x.failedScenarios) || !x.failedScenarios.length)) errs.push("mutation record(s) not killed or malformed");
  const mids = new Set(rows.map((x) => x && x.id));
  if (mids.size !== rows.length) errs.push("duplicate mutation ids");
  const mMissing = mutantIds.filter((id) => !mids.has(id));
  if (mMissing.length) errs.push(`required mutant(s) missing: ${mMissing.join(", ")}`);
  return errs;
}
