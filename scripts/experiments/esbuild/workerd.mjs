// Run the existing local-dev gate and guard around the exact experimental bytes.
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { createRequire } from 'node:module';
import * as D from '../../../alat-uji/local-dev/dev.mjs';
import { createAppMocks } from '../../../alat-uji/local-dev/mocks.mjs';
import { analyzeModule } from '../../../alat-uji/local-dev/prepare.mjs';
import { inputs, out, root, hash, testInputs } from './phase3-common.mjs';

const { experimental } = inputs();
for (const name of ['CLOUDFLARE_API_TOKEN', 'CF_API_TOKEN', 'CLOUDFLARE_API_KEY', 'CF_API_KEY']) if (process.env[name]) throw Error('Cloudflare credential environment variable is set: ' + name);
fs.mkdirSync(path.join(out, 'workerd-runtime'), { recursive: true });
const require = createRequire(path.join(root, 'alat-uji/local-dev/package.json'));
const { convertV4MiniflareOptions } = require('miniflare');
const entry = fs.readFileSync(path.join(root, 'alat-uji/local-dev/entry.mjs'), 'utf8');
const compat = await analyzeModule(experimental.toString('utf8'));
if (compat.length) throw Error('Local parser rejected artifact: ' + compat.join('; '));
const port = await new Promise((resolve, reject) => {
  const s = net.createServer();
  s.once('error', reject);
  s.listen(0, D.LOOPBACK_HOST, () => { const p = s.address().port; s.close(e => e ? reject(e) : resolve(p)); });
});
const tokens = { probeToken: D.newToken(), reportToken: D.newToken(), selfTestToken: D.newToken() };
const events = [], mocks = createAppMocks();
const bindings = {
  LOCAL_PROBE_TOKEN: tokens.probeToken,
  LOCAL_DEV_INFO: { phase: 2, mode: 'app', sha256: hash(experimental), bytes: experimental.length, identities: D.identityMenu() },
  SESSION_SECRET: 'local-dev-mcfitur41-synthetic-secret-0123456789',
  NOTION_TOKEN: 'local-dev-notion-token', GOOGLE_CLIENT_ID: 'local-dev-google-client-id', GOOGLE_CLIENT_SECRET: 'local-dev-google-client-secret',
  ZOOM_ACCOUNT_ID: 'local-dev-zoom-account', ZOOM_CLIENT_ID: 'local-dev-zoom-client', ZOOM_CLIENT_SECRET: 'local-dev-zoom-secret',
  PUBLIC_URL: `http://127.0.0.1:${port}`,
};
const opts = convertV4MiniflareOptions({
  host: D.LOOPBACK_HOST, port, cf: false, enableDevRegistry: false, telemetry: { enabled: false }, unsafeLocalExplorer: false, logRequests: false, resourceTmpPath: path.join(out, 'workerd-runtime'),
  workers: [
    { name: D.ENTRY_WORKER, modulesRoot: out, modules: [{ type: 'ESModule', path: path.join(out, 'entry.mjs'), contents: entry }, { type: 'ESModule', path: path.join(out, '.build/worker.mjs'), contents: experimental.toString('utf8') }], compatibilityDate: D.LOCAL_COMPATIBILITY_DATE, compatibilityFlags: [...D.LOCAL_COMPATIBILITY_FLAGS], bindings, kvNamespaces: { MC_KV: D.LOCAL_KV_ID }, outboundService: D.GUARD_WORKER },
    { name: D.GUARD_WORKER, modules: true, script: D.GUARD_WORKER_SOURCE, compatibilityDate: D.LOCAL_COMPATIBILITY_DATE, compatibilityFlags: [...D.LOCAL_COMPATIBILITY_FLAGS], bindings: { REPORT_TOKEN: tokens.reportToken, SELF_TEST_TOKEN: tokens.selfTestToken }, serviceBindings: { POLICY: D.createPolicyHandler({ mocks: mocks.mocks, reportToken: tokens.reportToken, onEvent: e => events.push(e) }) }, outboundService: D.createGuardOutboundDeny(e => events.push(e)) },
  ],
});
opts.enableDevRegistry = false;
opts.unsafeLocalExplorer = false;
for (const worker of opts.workers) worker.dev.unsafeRegisterWorker = false;
D.assertRuntimeOptions(opts);
let runtime, canaries;
try {
  runtime = await D.startRuntime(opts);
  const { mf, url } = runtime;
  const closed = await mf.dispatchFetch(new URL('/', url));
  if (closed.status !== 503) throw Error('Application gate was open before preflight');
  canaries = await D.startCanaries();
  const failures = await D.runIsolationPreflight({ mf, url, ...tokens, events, canaries });
  if (failures.length || canaries.hits.http || canaries.hits.tcp) throw Error('Isolation preflight failed: ' + failures.join('; '));
  await canaries.close(); canaries = null;
  const opened = await D.probe(mf, url, tokens.probeToken, '/__dev/gate/open');
  if (opened.gate !== 'open') throw Error('Gate did not open after preflight');
  const eventStart = events.length;
  const seed = await D.seedIfEmpty({ mf, url, probeToken: tokens.probeToken });
  if (!seed.seeded) throw Error('Synthetic KV did not start empty');
  const statuses = {};
  for (const route of ['/', '/app.js', '/app.css', '/logo.png', '/manifest.webmanifest', '/api/me']) {
    const r = await mf.dispatchFetch(new URL(route, url));
    statuses[route] = r.status;
    await r.arrayBuffer();
    if (r.status !== (route === '/api/me' ? 401 : 200)) throw Error('Unexpected workerd status: ' + route + ' ' + r.status);
  }
  const unexpected = events.slice(eventStart).filter(e => e.kind !== 'mocked');
  if (unexpected.length) throw Error('Unexpected denied or failed application outbound request after preflight');
  const report = { format: 'mcfitur-41-workerd/1', result: 'PASS', node: process.version, testInputs: testInputs(), artifact: hash(experimental), compatibilityDate: D.LOCAL_COMPATIBILITY_DATE, preflight: 'PASS', statuses, syntheticSeed: true, guardEvents: events.length, unexpectedApplicationEgress: unexpected.length, limitation: 'Local workerd only; no production config, browser, scheduled handler or complete egress proof' };
  fs.writeFileSync(path.join(out, 'phase3-workerd.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
} finally {
  if (canaries) await canaries.close();
  if (runtime) await runtime.mf.dispose();
}
