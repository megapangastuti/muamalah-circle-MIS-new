import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { proposedCheck, evidenceErrors, reconstructBaseline } from './scoped-attribution-proposal.mjs';
import { notifReadsSource } from '../../../alat-uji/mcfitur34/active-equivalents.mjs';

const baseline = 'tmp/arch03a-baseline/worker.js', candidate = 'dist/worker.js', reference = 'worker-v2-MCFITUR-31.js';
const runId = 'arch03a-integration-123';
const params = { baseline, candidate, reference, runId, sourceCheck:notifReadsSource };
const result = proposedCheck(params);
const child = {status: result.subprocessStatus, stdout: result.evidence};
const e = JSON.parse(child.stdout);
const check = p => evidenceErrors(p, runId, e.baselineSha256, e.candidateSha256);
test('actual candidate and subprocess evidence accepted', () => { assert.equal(result.ok, true, result.issues.join('; ')); assert.equal(child.status, 0); assert.deepEqual(check(child), []); });
test('wrong, stale, missing, duplicate and invalid resource evidence rejected', () => {
  const variants = [
    {...e, runId:'wrong'}, {...e, candidateSha256:'0'.repeat(64)}, {...e, baselineSha256:'0'.repeat(64)},
    {...e, results:e.results.slice(1)}, {...e, results:[...e.results.slice(0,-1), e.results[0]]},
    {...e, results:e.results.map((r,i) => i ? r : {...r, lpReads:2})},
  ];
  for (const v of variants) assert.ok(check({status:0, stdout:JSON.stringify(v)}).length);
  const failedChild = spawnSync(process.execPath, ['-e', 'process.stdout.write(process.env.ARCH03A_FAKE); process.exit(1)'], {env:{...process.env,ARCH03A_FAKE:child.stdout},encoding:'utf8'});
  assert.equal(failedChild.status, 1);
  assert.ok(check(failedChild).length, 'failed subprocess with apparent success');
  assert.ok(check({status:0, stdout:''}).length, 'missing evidence');
  assert.ok(check({status:0, stdout:'{broken'}).length, 'malformed evidence');
  assert.ok(evidenceErrors(child, 'different-run', e.baselineSha256, e.candidateSha256).length, 'stale run');
});
test('mutated production artifacts cannot receive attribution', () => {
  const text = fs.readFileSync(candidate, 'utf8');
  const line = 'let b = await ys(mcCreateJsonReader(a.MC_KV ? (key) => a.MC_KV.get(key) : null)).catch(() => []),';
  const mutants = [
    text + '\n// a.MC_KV.get(key)\n',
    text.replace(line, 'let b = [],') + '\n// ' + line + '\n',
    text.replace(line, 'let b = [],\n        /* ' + line + ' */'),
    text.replace('let raw = await readRaw(key);', 'await readRaw(key); let raw = await readRaw(key);'),
    text.replace('readJson("lp_proj", { items: [] })', 'readJson("wrong", { items: [] })'),
    text.replace('readJson("lp_proj", { items: [] })', 'readJson("lp_proj", null)'),
  ];
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'arch03a-mut-'));
  try {
    for (let i=0; i<mutants.length; i++) {
      assert.notEqual(mutants[i], text, `mutant ${i} applies`);
      const p = path.join(dir, `${i}.js`); fs.writeFileSync(p, mutants[i]);
      assert.equal(proposedCheck({...params, candidate:p}).ok, false, `mutant ${i} rejected`);
    }
  } finally { fs.rmSync(dir, {recursive:true, force:true}); }
});
test('real comparison subprocess rejects wrong key artifact', () => {
  const text = fs.readFileSync(candidate, 'utf8');
  const mutant = text.replace('readJson("lp_proj", { items: [] })', 'readJson("wrong", { items: [] })');
  assert.notEqual(mutant, text);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'arch03a-child-'));
  try {
    const p = path.join(dir, 'mutant.js'); fs.writeFileSync(p, mutant);
    const childRun = spawnSync(process.execPath, ['alat-uji/mcfitur34/arch03a-landing-compare.mjs', baseline, p], {env:{...process.env,MC_ARCH03A_RUN_ID:runId},encoding:'utf8',timeout:120000});
    assert.notEqual(childRun.status, 0);
  } finally { fs.rmSync(dir, {recursive:true, force:true}); }
});
test('pinned Git baseline reconstruction and invalid baseline fail closed', () => {
  assert.deepEqual(reconstructBaseline(), fs.readFileSync(baseline));
  const rebuilt = proposedCheck({...params, baseline:undefined});
  assert.equal(rebuilt.ok, true, rebuilt.issues.join('; '));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'arch03a-baseline-mut-'));
  try {
    const wrong = path.join(dir, 'wrong.js'); fs.writeFileSync(wrong, 'wrong');
    assert.equal(proposedCheck({...params, baseline:wrong}).ok, false);
    assert.equal(proposedCheck({...params, baseline:path.join(dir,'missing.js')}).ok, false);
  } finally { fs.rmSync(dir, {recursive:true, force:true}); }
});
