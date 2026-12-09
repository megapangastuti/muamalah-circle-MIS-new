// Differential tests on exact artifact bytes, using the existing synthetic fixture only.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as F from '../../../alat-uji/mcfitur33/fixtures.mjs';
import { inputs, out, hash, testInputs } from './phase3-common.mjs';

const { production, experimental } = inputs();
fs.mkdirSync(out, { recursive: true });
const files = [path.join(out, 'phase3-production.mjs'), path.join(out, 'phase3-experimental.mjs')];
fs.writeFileSync(files[0], production);
fs.writeFileSync(files[1], experimental);
F.installRuntime();
const people = Array.from({ length: 5 }, (_, i) => F.user(i + 1));
const outsider = F.user(999);
const projectKey = 'proj:' + F.PID;
const baseSeed = () => ({ [projectKey]: F.project(people), projidx: [F.PID] });
const google = { google_refresh_token: 'offline-refresh-token', google_account: { name: 'Akun Komunitas Uji' } };
const digestSeed = () => ({ ...baseSeed(), ...google, digestidx: people.slice(1).map(u => u.email), ...Object.fromEntries(people.slice(1).map(u => ['digest:' + u.email, [{ t: '2026-11-30T00:00:00.000Z', title: 'Uji', body: '', link: '#/' }]])) });
const tests = [
  { id: 'anonymous', actions: [['GET', '/api/me'], ['GET', `/api/projects/${F.PID}`], ['POST', `/api/projects/${F.PID}/chat`, null, { text: 'uji' }]], statuses: [401, 401, 401] },
  { id: 'invalid-expired-session', actions: [['GET', '/api/me', 'tampered'], ['GET', '/api/me', 'expired']], statuses: [401, 401] },
  { id: 'project-permission', actions: [['GET', `/api/projects/${F.PID}`, 1], ['GET', `/api/projects/${F.PID}`, 'outsider'], ['POST', `/api/projects/${F.PID}/tasks`, 'outsider', { title: 'uji' }]], statuses: [200, 403, 403] },
  { id: 'task-project', actions: [['GET', `/api/projects/${F.PID}`, 0], ['POST', `/api/projects/${F.PID}/tasks`, 0, { title: 'Tugas sintetis', assignees: [] }], ['GET', `/api/projects/${F.PID}`, 0]] },
  { id: 'forum-notification-history', seed: () => ({ ...baseSeed(), ['notif:' + people[1].email]: F.notifHistory(30) }), actions: [['POST', `/api/projects/${F.PID}/chat`, 0, { text: 'Pesan sintetis', mentions: [people[1].email] }], ['GET', '/api/notif', 1]] },
  { id: 'strict-kv-read-failure', faults: { get: k => /^notif:/.test(k) }, seed: () => ({ ...baseSeed(), ['notif:' + people[1].email]: F.notifHistory(30) }), actions: [['POST', `/api/projects/${F.PID}/chat`, 0, { text: 'Uji gagal baca' }]] },
  { id: 'strict-kv-write-failure', faults: { put: k => /^proj:/.test(k) }, actions: [['POST', `/api/projects/${F.PID}/chat`, 0, { text: 'Uji gagal tulis' }]] },
  { id: 'digest-queue', seed: () => ({ ...baseSeed(), ...google, ...Object.fromEntries(people.slice(1).map(u => ['nmail:' + u.email, { mode: 'harian' }])) }), actions: [['POST', `/api/projects/${F.PID}/chat`, 0, { text: 'Digest sintetis' }]] },
  { id: 'daily-digest-success', seed: digestSeed, cron: '0 0 * * *' },
  { id: 'daily-digest-gmail-failure', seed: digestSeed, cron: '0 0 * * *', gmailFailure: 500 },
  { id: 'daily-digest-gmail-quota', seed: digestSeed, cron: '0 0 * * *', gmailFailure: 429 },
  { id: 'daily-digest-gmail-token-recovery', seed: digestSeed, cron: '0 0 * * *', gmailFirst401: true },
  { id: 'hourly-cron', cron: '0 * * * *' },
];

async function execute(test, file, tag) {
  F.resetRuntime('2026-12-07T02:00:00.000Z');
  let uuid = 0;
  globalThis.crypto.randomUUID = () => `00000000-0000-4000-8000-${(++uuid).toString(16).padStart(12, '0')}`;
  const network = F.createNet();
  network.people = [F.KOOR, ...people, outsider];
  const calls = [];
  let gmailRequests = 0;
  globalThis.fetch = async (req, init = {}) => {
    const url = String(req?.url || req);
    const method = String(init.method || req?.method || 'GET').toUpperCase();
    const body = init.body == null ? (req instanceof Request && !['GET', 'HEAD'].includes(method) ? await req.clone().text() : '') : String(init.body);
    const headers = [...new Headers(init.headers || req?.headers || {}).entries()];
    calls.push({ url, method, headers, body });
    const gmail = /^(gmail\.googleapis\.com|www\.googleapis\.com)$/.test(new URL(url).host) && /gmail/.test(new URL(url).pathname);
    if (gmail) gmailRequests++;
    if (gmail && (test.gmailFailure || (test.gmailFirst401 && gmailRequests === 1))) return new Response(JSON.stringify({ error: { message: 'synthetic failure' } }), { status: test.gmailFailure || 401, headers: { 'content-type': 'application/json' } });
    return network.fetch(req, init);
  };
  globalThis.caches = { default: F.createCaches().default };
  const kv = F.createKV((test.seed || baseSeed)(), { faults: test.faults || {} });
  const env = F.newEnv(kv);
  const mod = await import(pathToFileURL(file).href + '?case=' + tag);
  const observations = [];
  const run = await F.quiet(async () => {
    for (const [method, route, actor, body] of test.actions || []) {
      let cookie;
      if (actor === 'expired') { cookie = await F.sessionCookie(people[0]); F.advance(12 * 3600e3 + 60000); }
      else if (actor === 'tampered') { cookie = (await F.sessionCookie(people[0])) + 'bad'; }
      else if (actor === 'outsider') cookie = await F.sessionCookie(outsider);
      else if (typeof actor === 'number') cookie = await F.sessionCookie(people[actor]);
      const r = await F.call(mod, env, method, route, { cookie, body });
      observations.push({ status: r.status, text: r.text, headers: [...r.headers], waitUntil: r.waitUntil, bgRejected: r.bgRejected });
    }
    if (test.cron) observations.push(await F.scheduled(mod, env, test.cron));
  });
  assert.equal(network.unexpected.length, 0, 'unexpected network destination');
  if (test.id.startsWith('daily-digest-')) assert(gmailRequests > 0, 'digest scenario did not reach the synthetic Gmail endpoint');
  if (test.gmailFirst401) assert(gmailRequests > 1, 'token-recovery scenario did not retry Gmail');
  if (test.id === 'strict-kv-read-failure') assert.equal(kv.store.get('notif:' + people[1].email), JSON.stringify(F.notifHistory(30)), 'notification history must survive a read failure');
  if (test.id === 'strict-kv-write-failure') assert(kv.stats.ops.put.fail > 0, 'scenario did not exercise KV write failure');
  if (test.gmailFailure) assert.equal(JSON.parse(kv.store.get('digestidx')).length, people.length - 1, 'failed delivery must retain digest recipients');
  if (test.statuses) assert.deepEqual(observations.map(x => x.status), test.statuses, 'baseline business assertion');
  return { observations, store: [...kv.store.entries()].sort(([a], [b]) => a.localeCompare(b)), kv: { ops: kv.stats.ops, log: kv.stats.log }, calls, network: network.n, timers: F.clock.timers, logs: run.lines };
}

const results = [];
for (const test of tests) {
  try {
    const before = await execute(test, files[0], 'prod-' + test.id);
    const after = await execute(test, files[1], 'poc-' + test.id);
    assert.deepEqual(after, before);
    results.push({ id: test.id, status: 'PASS', responseCount: before.observations.length, calls: before.calls.length, kvOperations: before.kv.log.length });
    console.log('PASS', test.id);
  } catch (e) {
    results.push({ id: test.id, status: 'FAIL', detail: String(e.message).slice(0, 1000) });
    console.error('FAIL', test.id, String(e.message).slice(0, 500));
  }
}
const report = { format: 'mcfitur-41-phase3-differential/1', node: process.version, testInputs: testInputs(), artifacts: { production: hash(production), experimental: hash(experimental) }, result: results.every(r => r.status === 'PASS') ? 'PASS' : 'FAIL', results, limitation: 'Equality does not establish correctness; known issues remain separate.' };
fs.writeFileSync(path.join(out, 'phase3-differential.json'), JSON.stringify(report, null, 2) + '\n');
if (report.result !== 'PASS') process.exitCode = 1;
