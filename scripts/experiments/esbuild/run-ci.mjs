// Owner/CI-run only. Fixed report paths are protected by an exclusive local lock.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { ROOT, EXPECTED, SCENARIOS, fileHash, identities, sha, validate } from './evidence.mjs';
import { testInputs } from './phase3-common.mjs';

const out = path.join(ROOT, 'tmp/esbuild-poc');
fs.mkdirSync(out, { recursive: true });
const lock = path.join(out, 'mc42a.lock');
const fd = fs.openSync(lock, 'wx');
let evidence;
try {
  const reports = ['phase3-differential.json', 'phase3-workerd.json', 'mc42a-evidence.json', 'mc42a-failure.json'];
  for (const name of reports) fs.rmSync(path.join(out, name), { force: true });
  const nonce = crypto.randomBytes(16).toString('hex');
  const runId = process.env.GITHUB_RUN_ID || 'local-' + nonce;
  const attempt = Number(process.env.GITHUB_RUN_ATTEMPT || '1');
  const git = args => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
  const commit = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']);
  const require = createRequire(path.join(ROOT, 'alat-uji/local-dev/package.json'));
  const esbuild = require('esbuild').version;
  const lockfileSha256 = fileHash('alat-uji/local-dev/package-lock.json');
  const lockfile = JSON.parse(fs.readFileSync(path.join(ROOT, 'alat-uji/local-dev/package-lock.json')));
  if (lockfile.packages['node_modules/esbuild'].version !== EXPECTED.esbuild || esbuild !== EXPECTED.esbuild || process.version !== EXPECTED.node) throw Error('Node/esbuild version mismatch');
  const context = { runId, attempt, commit, tree, lockfileSha256, identities: identities() };
  const inputSnapshot = JSON.stringify(context.identities);
  evidence = { format: 'mcfitur-42a-evidence/1', runId, attempt, nonce, started: new Date().toISOString(), git: { commit, tree }, platform: process.platform, arch: process.arch, node: process.version, esbuild, lockfileSha256, identities: context.identities, steps: [], results: {}, artifacts: {} };
  const commands = [
    ['production-build', 'scripts/build.mjs'], ['experimental-build', 'scripts/experiments/esbuild/build.mjs'],
    ['initial-verification', 'scripts/experiments/esbuild/verify.mjs'], ['differential', 'scripts/experiments/esbuild/differential.mjs'],
    ['workerd', 'scripts/experiments/esbuild/workerd.mjs'], ['evidence-tests', 'scripts/experiments/esbuild/evidence.test.mjs'],
  ];
  for (const [id, script] of commands) {
    const result = spawnSync(process.execPath, [script], { cwd: ROOT, stdio: 'inherit', env: process.env, timeout: 12 * 60 * 1000 });
    const code = Number.isInteger(result.status) ? result.status : null;
    evidence.steps.push({ id, exitCode: code, status: code === 0 && !result.error && !result.signal ? 'PASS' : 'FAIL' });
    if (code !== 0 || result.error || result.signal) throw Error(`subprocess ${id} failed: exit ${code}, signal ${result.signal || 'none'}`);
  }
  const read = name => JSON.parse(fs.readFileSync(path.join(out, name), 'utf8'));
  const diff = read('phase3-differential.json'), workerd = read('phase3-workerd.json');
  const artifact = p => { const b = fs.readFileSync(path.join(ROOT, p)); return { sha256: sha(b), bytes: b.length }; };
  evidence.artifacts = { production: artifact('dist/worker.js'), experimental: artifact('tmp/esbuild-poc/worker.mjs') };
  if (diff.format !== 'mcfitur-41-phase3-differential/1' || workerd.format !== 'mcfitur-41-workerd/1' || diff.artifacts?.production !== evidence.artifacts.production.sha256 || diff.artifacts?.experimental !== evidence.artifacts.experimental.sha256 || workerd.artifact !== evidence.artifacts.experimental.sha256 || diff.node !== process.version || workerd.node !== process.version) throw Error('Missing or mismatched phase 3 reports');
  for (const report of [diff, workerd]) {
    if (JSON.stringify(report.testInputs) !== JSON.stringify(testInputs())) throw Error('Report input identity mismatch');
  }
  if (!Array.isArray(diff.results) || diff.results.length !== SCENARIOS.length || diff.results.some((r, i) => r.id !== SCENARIOS[i] || r.status !== 'PASS')) throw Error('Differential scenarios failed or incomplete');
  evidence.results = { initial: 'PASS', differential: diff.result, workerd: workerd.result, scenarios: diff.results.map(r => r.id), runtime: { preflight: workerd.preflight, syntheticSeed: workerd.syntheticSeed, unexpectedApplicationEgress: workerd.unexpectedApplicationEgress, statuses: workerd.statuses } };
  evidence.completed = new Date().toISOString();
  if (JSON.stringify(identities()) !== inputSnapshot || git(['rev-parse', 'HEAD']) !== commit || git(['rev-parse', 'HEAD^{tree}']) !== tree) throw Error('Inputs or checkout changed during run');
  const errors = validate(evidence, context);
  if (errors.length) throw Error('Evidence rejected: ' + errors.join(', '));
  fs.writeFileSync(path.join(out, 'mc42a-evidence.json'), JSON.stringify(evidence, null, 2) + '\n');
  console.log('PASS MCFITUR-42A evidence', runId, 'attempt', attempt, process.platform);
} catch (error) {
  if (evidence) { evidence.completed = new Date().toISOString(); evidence.failure = String(error.message); fs.writeFileSync(path.join(out, 'mc42a-failure.json'), JSON.stringify(evidence, null, 2) + '\n'); }
  console.error('FAIL MCFITUR-42A:', error.message);
  process.exitCode = 1;
} finally {
  fs.closeSync(fd);
  fs.rmSync(lock, { force: true });
}
