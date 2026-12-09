import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { sourceIdentity } from '../../source-policy.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const EXPECTED = Object.freeze({ node: 'v24.14.0', esbuild: '0.28.2', production: { sha256: '2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e', bytes: 1373610 }, experimental: { sha256: '944e47ea6ecccd8427219754c80ff5ab2d78bdab54c3d05ef02ec593f4dcd191', bytes: 1323347 } });
export const SCENARIOS = Object.freeze(['anonymous', 'invalid-expired-session', 'project-permission', 'task-project', 'forum-notification-history', 'strict-kv-read-failure', 'strict-kv-write-failure', 'digest-queue', 'daily-digest-success', 'daily-digest-gmail-failure', 'daily-digest-gmail-quota', 'daily-digest-gmail-token-recovery', 'hourly-cron']);
export const STEPS = Object.freeze(['production-build', 'experimental-build', 'initial-verification', 'differential', 'workerd', 'evidence-tests']);
const TEST_FILES = ['.github/workflows/esbuild-experimental.yml', 'scripts/build.mjs', 'scripts/source-policy.mjs', 'scripts/experiments/esbuild/build.mjs', 'scripts/experiments/esbuild/verify.mjs', 'scripts/experiments/esbuild/phase3-common.mjs', 'scripts/experiments/esbuild/differential.mjs', 'scripts/experiments/esbuild/workerd.mjs', 'scripts/experiments/esbuild/evidence.mjs', 'scripts/experiments/esbuild/run-ci.mjs', 'scripts/experiments/esbuild/compare-ci.mjs', 'scripts/experiments/esbuild/evidence.test.mjs', 'alat-uji/mcfitur33/fixtures.mjs', 'alat-uji/local-dev/dev.mjs', 'alat-uji/local-dev/entry.mjs', 'alat-uji/local-dev/mocks.mjs', 'alat-uji/local-dev/prepare.mjs', 'alat-uji/local-dev/fixtures.mjs', 'alat-uji/local-dev/package.json', 'alat-uji/local-dev/package-lock.json'];
export const sha = b => crypto.createHash('sha256').update(b).digest('hex');
export const fileHash = p => sha(fs.readFileSync(path.join(ROOT, p)));
export const identities = () => ({ source: sourceIdentity(path.join(ROOT, 'src/legacy')), testInputs: TEST_FILES.map(p => ({ path: p, sha256: fileHash(p) })) });
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const iso = s => typeof s === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(s) && !Number.isNaN(Date.parse(s));

export function validate(e, context) {
  const errors = [];
  const fail = (condition, message) => { if (!condition) errors.push(message); };
  fail(e && e.format === 'mcfitur-42a-evidence/1', 'format');
  if (!e || typeof e !== 'object') return errors;
  fail(typeof e.runId === 'string' && e.runId === context.runId && /^[A-Za-z0-9-]+$/.test(e.runId), 'run ID');
  fail(Number.isInteger(e.attempt) && e.attempt > 0 && e.attempt === context.attempt, 'attempt');
  fail(typeof e.nonce === 'string' && /^[0-9a-f]{32}$/.test(e.nonce), 'nonce');
  fail(iso(e.started) && iso(e.completed) && Date.parse(e.started) <= Date.parse(e.completed), 'timestamps');
  fail(e.git?.commit === context.commit && e.git?.tree === context.tree && /^[0-9a-f]{40}$/.test(context.commit || '') && /^[0-9a-f]{40}$/.test(context.tree || ''), 'Git identity');
  fail(['win32', 'linux'].includes(e.platform) && e.arch === 'x64', 'platform or architecture');
  fail(e.node === EXPECTED.node && e.esbuild === EXPECTED.esbuild, 'tool versions');
  fail(e.lockfileSha256 === context.lockfileSha256, 'lockfile identity');
  fail(equal(e.identities, context.identities), 'source or test-input identity');
  fail(equal(e.artifacts?.production, EXPECTED.production) && equal(e.artifacts?.experimental, EXPECTED.experimental), 'artifact identity');
  fail(Array.isArray(e.steps) && e.steps.length === STEPS.length && STEPS.every((id, i) => e.steps[i]?.id === id && e.steps[i]?.exitCode === 0 && e.steps[i]?.status === 'PASS'), 'steps missing, duplicated, out of order or failed');
  fail(e.results?.initial === 'PASS' && e.results?.differential === 'PASS' && e.results?.workerd === 'PASS', 'verification result');
  fail(Array.isArray(e.results?.scenarios) && equal(e.results.scenarios, SCENARIOS), 'differential scenarios');
  const w = e.results?.runtime;
  fail(w?.preflight === 'PASS' && w?.syntheticSeed === true && w?.unexpectedApplicationEgress === 0, 'workerd preflight, seed or egress');
  fail(equal(w?.statuses, { '/': 200, '/app.js': 200, '/app.css': 200, '/logo.png': 200, '/manifest.webmanifest': 200, '/api/me': 401 }), 'workerd routes');
  return errors;
}

export function compare(records, context) {
  const errors = [];
  if (!Array.isArray(records) || records.length !== 2) return ['exactly two platform records required'];
  for (const e of records) errors.push(...validate(e, context).map(x => `${e?.platform || '?'}: ${x}`));
  const platforms = records.map(e => e?.platform).sort();
  if (!equal(platforms, ['linux', 'win32'])) errors.push('exactly one Linux and one Windows result required');
  if (records[0]?.nonce === records[1]?.nonce) errors.push('platform runs must have distinct nonces');
  for (const key of ['identities', 'node', 'esbuild', 'lockfileSha256', 'artifacts', 'git']) if (!equal(records[0]?.[key], records[1]?.[key])) errors.push('platform mismatch: ' + key);
  return errors;
}
