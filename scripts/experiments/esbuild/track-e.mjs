// Owner-run experimental subset. Never builds, changes dist, or writes production reports.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { ROOT, EXPECTED, sha, identities } from './evidence.mjs';
import { inputs } from './phase3-common.mjs';

const dir = path.join(ROOT, 'tmp/esbuild-poc/regression');
const id = crypto.randomBytes(16).toString('hex');
const target = path.join(dir, id);
const artifact = p => { const b = fs.readFileSync(p); return { sha256: sha(b), bytes: b.length }; };
const production = path.join(ROOT, 'dist/worker.js');
const experimental = path.join(ROOT, 'tmp/esbuild-poc/worker.mjs');
const evidenceRoot = path.join(ROOT, 'alat-uji/mcfitur34/work');
function snapshot(dirPath) {
  if (!fs.existsSync(dirPath)) return null;
  const all = [];
  function visit(p) {
    for (const e of fs.readdirSync(p, { withFileTypes: true }).sort((a,b) => a.name.localeCompare(b.name))) {
      const q = path.join(p, e.name);
      if (e.isSymbolicLink()) throw Error('Symlink in production evidence directory');
      if (e.isDirectory()) visit(q);
      else if (e.isFile()) all.push([path.relative(dirPath, q), artifact(q)]);
      else throw Error('Unexpected production evidence entry');
    }
  }
  visit(dirPath); return all;
}
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
let record;
try {
  fs.mkdirSync(target, { recursive: true });
  const start = new Date().toISOString();
  if (process.version !== EXPECTED.node) throw Error('Node version mismatch');
  inputs(); // checks source and both provenance records; no builds
  const before = { production: artifact(production), experimental: artifact(experimental), evidence: snapshot(evidenceRoot), inputs: identities(), commit: git('rev-parse','HEAD'), tree: git('rev-parse','HEAD^{tree}') };
  if (!same(before.production, EXPECTED.production) || !same(before.experimental, EXPECTED.experimental)) throw Error('Artifact identity mismatch');
  const files = ['scripts/experiments/esbuild/track-e.mjs','scripts/experiments/esbuild/track-e-smoke.mjs','alat-uji/mcfitur33/fixtures.mjs'];
  const hashes = () => files.map(p => [p, artifact(path.join(ROOT,p))]);
  const testInputs = hashes();
  const child = spawnSync(process.execPath, [path.join(ROOT, files[1]), experimental], { cwd: ROOT, encoding: 'utf8', timeout: 120000, env: { ...process.env, NODE_OPTIONS: '' } });
  const exitCode = Number.isInteger(child.status) ? child.status : null;
  const lines = (child.stdout || '').trim().split(/\r?\n/);
  let result; try { result = JSON.parse(lines.at(-1)); } catch { throw Error('Missing or invalid subprocess evidence'); }
  if (child.error || child.signal || exitCode !== 0 || result.suite !== 'E-smoke' || result.assertions !== 5 || result.scenarios !== 1 || result.unexpectedNetwork !== 0) throw Error('Failed or incomplete smoke subprocess');
  if (!same(before.production, artifact(production)) || !same(before.experimental, artifact(experimental)) || !same(before.evidence, snapshot(evidenceRoot)) || !same(before.inputs, identities()) || !same(testInputs, hashes()) || before.commit !== git('rev-parse','HEAD') || before.tree !== git('rev-parse','HEAD^{tree}')) throw Error('Artifact, production evidence, inputs, or checkout changed during run');
  record = { format: 'mcfitur-42b-subset/1', runId: id, started: start, completed: new Date().toISOString(), git: { commit: before.commit, tree: before.tree }, identities: before.inputs, testInputs, artifacts: { production: before.production, experimental: before.experimental }, suites: [{ ...result, exitCode, status: 'PASS', classification: 'independent experimental smoke' }], knownIssues: 'NOT VERIFIED', fullRegression: 'NOT VERIFIED', limitations: ['No production suite equivalence is claimed', 'Mock fetch guard does not prove operating-system network isolation'] };
  fs.writeFileSync(path.join(target,'evidence.json'), JSON.stringify(record,null,2)+'\n', { flag: 'wx' });
  console.log('SUBSET PASS; FULL REGRESSION NOT VERIFIED:', path.relative(ROOT,target));
} catch (error) {
  try { fs.writeFileSync(path.join(target,'failure.json'), JSON.stringify({ runId:id, completed:new Date().toISOString(), error:String(error.message), fullRegression:'NOT VERIFIED' },null,2)+'\n', { flag:'wx' }); } catch {}
  console.error('FAIL Track E subset:', error.message);
  process.exitCode = 1;
}
