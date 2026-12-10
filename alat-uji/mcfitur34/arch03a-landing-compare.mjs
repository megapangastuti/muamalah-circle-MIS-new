// Focused synthetic HTTP comparison; pass independently built baseline and candidate Workers.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as F from '../mcfitur33/fixtures.mjs';

const [baseline, candidate] = process.argv.slice(2);
if (!baseline || !candidate) throw Error('Provide baseline and candidate Worker paths');
const runId = process.env.MC_ARCH03A_RUN_ID;
if (!runId || !/^[A-Za-z0-9-]{1,100}$/.test(runId)) throw Error('MC_ARCH03A_RUN_ID required');
const sha = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const artifactIdentity = { baselineSha256: sha(baseline), candidateSha256: sha(candidate) };
const results = [];
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'arch03a-http-'));
F.installRuntime();
const net = F.createNet();
globalThis.fetch = async (input, init) => {
  const url = new URL(String(input?.url || input));
  if (url.host === 'www.youtube.com') {
    net.n.youtube = (net.n.youtube || 0) + 1;
    return new Response('', { status: 404 });
  }
  return net.fetch(input, init);
};
let seq = 0;
async function run(file, name, raw) {
  F.resetRuntime('2026-12-07T02:00:00.000Z');
  globalThis.caches = { default: F.createCaches().default };
  Object.assign(net, { n: {}, people: [F.KOOR], notionFault: null, unexpected: [] });
  const seed = {};
  if (raw !== undefined) seed.lp_proj = raw;
  let lpReads = 0;
  const kv = F.createKV(seed, { hooks: { beforeGet: k => { if (k === 'lp_proj') lpReads++; } }, faults: { get: k => name === 'failure' && k === 'lp_proj' } });
  const fileCopy = path.join(dir, `worker-${seq++}.mjs`);
  fs.copyFileSync(file, fileCopy);
  const mod = await import(pathToFileURL(fileCopy).href);
  const env = F.newEnv(kv);
  if (name === 'binding') delete env.MC_KV;
  const response = await F.quiet(() => F.call(mod, env, 'GET', '/api/public/landing'));
  const r = response.r;
  return { status: r.status, body: r.json, operations: kv.stats.ops, lpReads, network: {...net.n}, unexpected: net.unexpected.length };
}
try {
  const valid = JSON.stringify({items:[{show:true,title:'Z',order:2},{show:true,title:'Alpha',order:1},{show:false,title:'Hidden'}]});
  for (const [name, raw] of [['valid',valid],['missing',undefined],['binding',undefined],['empty',''],['malformed','{bad'],['failure',undefined],['null','null'],['false','false'],['zero','0'],['string','""']]) {
    const a = await run(baseline,name,raw), b = await run(candidate,name,raw);
    assert.deepEqual(b, a, name);
    assert.equal(a.status, 200, name);
    assert.equal(a.unexpected, 0, name);
    // The landing response also calls mc26Proj; failed gets are not cached by Ui.
    assert.equal(a.lpReads, name === 'binding' ? 0 : name === 'failure' ? 2 : 1, name + ' lp_proj get');
    if (name === 'valid') assert.deepEqual(a.body.programs.slice(0, 2).map(x => x.title), ['Alpha', 'Z']);
    else assert.ok(!a.body.programs.some(x => x.title === 'Alpha' || x.title === 'Z'));
    results.push({id:name, ok:true, status:a.status, lpReads:a.lpReads, operations:a.operations, network:a.network, unexpected:a.unexpected});
  }
  assert.deepEqual(artifactIdentity, { baselineSha256: sha(baseline), candidateSha256: sha(candidate) }, 'artifact changed during run');
  console.log(JSON.stringify({suite:'arch03a-landing-http/1', runId, ...artifactIdentity, ok:true, results}));
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
