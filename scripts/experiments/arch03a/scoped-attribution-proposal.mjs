// REVIEW ONLY: not imported by any active verification gate.
import fs from 'node:fs';
import crypto from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';

const BASE = '4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277';
const CANDIDATE = 'a2a591f9ffc1cc2a0c7b79aa68f0356da06f136f4a4a9854656936ef6f26cce2';
const COMMIT = 'c988caf12ffa6b06ebb30388ffddcaa3ab91b54e';
const LINE = 'let b = await ys(mcCreateJsonReader(a.MC_KV ? (key) => a.MC_KV.get(key) : null)).catch(() => []),';
const REQUIRED = ['valid', 'missing', 'binding', 'empty', 'malformed', 'failure', 'null', 'false', 'zero', 'string'];
const sha = x => crypto.createHash('sha256').update(x).digest('hex');
export function evidenceErrors(child, runId, baselineHash, candidateHash) {
  const errors = [];
  if (!child || child.status !== 0 || child.error || child.signal) errors.push('subprocess failed');
  let e;
  try { e = JSON.parse(String(child?.stdout || '').trim()); } catch { return [...errors, 'evidence missing or malformed']; }
  if (!runId || e.suite !== 'arch03a-landing-http/1' || e.runId !== runId || e.baselineSha256 !== baselineHash || e.candidateSha256 !== candidateHash || e.ok !== true) errors.push('identity');
  const rows = Array.isArray(e.results) ? e.results : [];
  if (rows.length !== REQUIRED.length || new Set(rows.map(r => r?.id)).size !== REQUIRED.length || REQUIRED.some(id => !rows.some(r => r?.id === id))) errors.push('scenario IDs');
  for (const r of rows) {
    const failure = r?.id === 'failure', isNull = r?.id === 'null', noBinding = r?.id === 'binding';
    const get = r?.operations?.get, put = r?.operations?.put;
    const expectedNetwork = { notion:8, 'notion GET /blocks/:id/children':1, youtube:1, 'notion POST /data_sources/:id/query':6, 'notion GET /users':1 };
    if (r?.ok !== true || r.status !== 200 || r.unexpected !== 0 || r.lpReads !== (noBinding ? 0 : failure ? 2 : 1) ||
        get?.attempt !== (noBinding ? 0 : failure ? 11 : isNull ? 9 : 10) || get?.ok !== (noBinding ? 0 : failure || isNull ? 9 : 10) || get?.fail !== (failure ? 2 : 0) ||
        put?.attempt !== (noBinding ? 0 : 1) || put?.ok !== (noBinding ? 0 : 1) || put?.fail !== 0 ||
        Object.keys(r.network || {}).length !== Object.keys(expectedNetwork).length || Object.entries(expectedNetwork).some(([k,v]) => r.network?.[k] !== v) ||
        ['getWithMetadata', 'delete', 'list'].some(k => r.operations?.[k]?.attempt !== 0 || r.operations?.[k]?.ok !== 0 || r.operations?.[k]?.fail !== 0)) errors.push('scenario/resource ' + r?.id);
  }
  return errors;
}
export function reconstructBaseline() {
  const show = name => execFileSync('git', ['show', `${COMMIT}:src/legacy/${name}`], {maxBuffer: 8*1024*1024});
  const manifest = JSON.parse(show('manifest.json').toString('utf8'));
  const names = manifest?.build?.fragments;
  if (!Array.isArray(names) || names.length !== 39 || new Set(names.map(n => String(n).toLowerCase())).size !== names.length || names.some(n => typeof n !== 'string' || !/^[0-9]{2}-[A-Za-z0-9][A-Za-z0-9.-]*\.js$/.test(n))) throw Error('baseline manifest invalid');
  const bytes = Buffer.concat(names.map(show));
  if (bytes.length !== 1374848 || sha(bytes) !== BASE) throw Error('baseline identity invalid');
  return bytes;
}
export function proposedCheck({ baseline, candidate, reference, runId, sourceCheck }) {
  const b = fs.readFileSync(candidate), ref = fs.readFileSync(reference, 'utf8');
  const text = b.toString('utf8'), issues = [];
  // Pin the entire reviewed candidate: dead code, changed key/fallback and relocated sites cannot be attributed.
  if (sha(b) !== CANDIDATE) issues.push('artifact identity');
  if (sha(ref) !== '6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0') issues.push('historical reference identity');
  const begin = text.indexOf('\nasync function oo(a, e, i) {'), end = text.indexOf('\nasync function ot(', begin);
  if (begin < 0 || end < 0 || text.split(LINE).length !== 2 || !text.slice(begin, end).includes(LINE)) issues.push('wiring');
  if (typeof sourceCheck !== 'function') issues.push('existing source validator missing');
  if (issues.length) return { ok:false, issues };
  let a;
  try { a = baseline ? fs.readFileSync(baseline) : reconstructBaseline(); }
  catch { return {ok:false, issues:['baseline missing or invalid']}; }
  if (a.length !== 1374848 || sha(a) !== BASE) return {ok:false, issues:['baseline identity']};
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'arch03a-baseline-'));
  let child;
  try {
    const file = path.join(tmp, 'baseline.js');
    fs.writeFileSync(file, a, {flag:'wx'});
    child = spawnSync(process.execPath, ['alat-uji/mcfitur34/arch03a-landing-compare.mjs', file, candidate], { env:{...process.env, MC_ARCH03A_RUN_ID:runId || ''}, encoding:'utf8', timeout:120000, maxBuffer:2*1024*1024 });
  } finally { fs.rmSync(tmp, {recursive:true, force:true}); }
  issues.push(...evidenceErrors(child, runId, sha(a), sha(b)));
  const masked = text.replace(LINE, LINE.replace('a.MC_KV.get(key)', 'a.MC_KV["get"](key)'));
  const legacy = sourceCheck(masked, ref);
  if (!legacy.ok) issues.push(legacy.info);
  return { ok:issues.length === 0, issues, subprocessStatus:child.status, evidence:child.stdout };
}
