// Owner-run, offline experiment checks. This is not the production gate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { assemble, outputDir, save, sha, provenanceErrors } from './build.mjs';

try {
  const first = await assemble();
  const second = await assemble();
  assert.deepEqual(first.bytes, second.bytes, 'bundle must be deterministic');
  assert.deepEqual(first.provenance, second.provenance, 'provenance must be deterministic');
  assert.deepEqual([...first.provenance.bundle.exports].sort(), ['default', 'runReminders']);
  assert.deepEqual(first.provenance.bundle.externalImports, []);
  assert(first.provenance.bundle.inputs.some(s => s.includes('mc-pj-url')), 'module must be bundled');
  assert(first.entry.startsWith('import { mcPjU }'), 'static import is required');
  assert(!first.entry.includes('function mcPjU('), 'helper must come from module');
  assert.equal(first.module, 'export ' + fs.readFileSync(path.join('src/legacy', first.provenance.transform.fragment), 'utf8'));
  assert.equal(first.provenance.artifact.sha256, sha(first.bytes));
  assert.notEqual(first.provenance.artifact.sha256, sha(Buffer.concat([first.bytes, Buffer.from('tamper')])));
  assert.equal(first.provenance.transform.entrySha256, sha(first.entry));
  assert.equal(first.provenance.transform.moduleSha256, sha(first.module));
  save(first);
  const record = JSON.parse(fs.readFileSync(path.join(outputDir, 'provenance.json')));
  assert.deepEqual(record, first.provenance);
  assert.deepEqual(provenanceErrors(record, first), []);
  const tampered = structuredClone(record);
  tampered.inputs[0].sha256 = 'invalid';
  assert(provenanceErrors(tampered, first).length > 0, 'tampered source identity must fail');
  tampered.inputs[0].sha256 = record.inputs[0].sha256;
  tampered.options.target = 'invalid';
  assert(provenanceErrors(tampered, first).length > 0, 'tampered configuration must fail');
  const module = await import(pathToFileURL(path.join(outputDir, 'mc-pj-url.mjs')).href);
  for (const [input, expected] of [['', ''], ['example.com/path', 'https://example.com/path'], [' https://example.com/x ', 'https://example.com/x'], ['ftp://example.com', ''], ['https://no spaces', '']]) assert.equal(module.mcPjU(input), expected);
  assert.equal(module.mcPjU('https://example.com/' + 'x'.repeat(900)).length, 800);
  // Every external network request fails; requests and KV state are synthetic.
  globalThis.fetch = async () => { throw Error('Network disabled by PoC verification'); };
  const cache = { async match() {}, async put() {}, async delete() { return false; } };
  globalThis.caches = { default: cache };
  const baselinePath = path.join(outputDir, 'production-baseline.mjs');
  fs.writeFileSync(baselinePath, first.baseline);
  const baseline = await import(pathToFileURL(baselinePath).href);
  const experiment = await import(pathToFileURL(path.join(outputDir, 'worker.mjs')).href);
  assert.deepEqual(Object.keys(experiment).sort(), Object.keys(baseline).sort());
  for (const name of ['fetch', 'scheduled']) assert.equal(typeof experiment.default[name], typeof baseline.default[name]);
  assert.equal(typeof experiment.runReminders, 'function');
  // Instrumented copies expose the embedded compressed values for byte-for-byte
  // comparison; they are never the experimental delivery artifact.
  const assetBuild = await assemble({ inspectAssets: true });
  const inspectionBaseline = path.join(outputDir, 'asset-baseline.mjs');
  const inspectionBundle = path.join(outputDir, 'asset-bundle.mjs');
  fs.writeFileSync(inspectionBaseline, Buffer.concat([first.baseline, Buffer.from('\nexport { Jn, zn, Fn, gi, Hn };\n')]));
  fs.writeFileSync(inspectionBundle, assetBuild.bytes);
  const originalAssets = await import(pathToFileURL(inspectionBaseline).href);
  const bundledAssets = await import(pathToFileURL(inspectionBundle).href);
  for (const name of ['Jn', 'zn', 'Fn', 'gi', 'Hn']) assert.deepEqual(bundledAssets[name], originalAssets[name], 'embedded asset mismatch: ' + name);
  const makeEnv = () => ({ MC_KV: { async get() { return null; }, async put() {}, async delete() {}, async list() { return { keys: [], list_complete: true }; } } });
  for (const url of ['/', '/app.css', '/app.js', '/logo.png', '/favicon.ico', '/sw.js', '/manifest.webmanifest', '/privasi', '/api/nonexistent']) {
    const results = [];
    for (const worker of [baseline, experiment]) {
      const pending = [];
      const response = await worker.default.fetch(new Request('https://example.test' + url), makeEnv(), { waitUntil(p) { pending.push(Promise.resolve(p)); } });
      await Promise.allSettled(pending);
      results.push({ status: response.status, headers: [...response.headers], body: Buffer.from(await response.arrayBuffer()) });
    }
    assert.deepEqual(results[1], results[0], 'runtime/asset mismatch: ' + url);
  }
  for (const worker of [baseline, experiment]) {
    const pending = [];
    await worker.default.scheduled({ cron: '0 * * * *' }, makeEnv(), { waitUntil(p) { pending.push(Promise.resolve(p)); } });
    assert.equal(pending.length, 1, 'scheduled handler must register one background task');
    await Promise.allSettled(pending);
  }
  // Imported module is side-effect free. The assembled entry keeps every other
  // fragment byte-for-byte and in manifest order, independently of bundling.
  const helper = Buffer.from(fs.readFileSync('src/legacy/15-mcpj-url.js'));
  const helperOffset = first.baseline.indexOf(helper);
  assert(helperOffset >= 0);
  const withoutHelper = Buffer.concat([first.baseline.subarray(0, helperOffset), first.baseline.subarray(helperOffset + helper.length)]);
  assert.deepEqual(Buffer.from(first.entry.slice(first.entry.indexOf('\n') + 1)), withoutHelper);
  console.log(JSON.stringify({ result: 'PASS', artifact: first.provenance.artifact, production: first.provenance.production, checks: 'determinism, provenance, static module, exports, ordered assembly, offline routes and assets' }, null, 2));
} catch (error) { console.error('Experimental verification FAILED:', error); process.exitCode = 1; }
