// Isolated, synthetic smoke only; this is not the full production regression suite.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import * as F from '../../../alat-uji/mcfitur33/fixtures.mjs';

F.installRuntime();
F.resetRuntime('2026-12-07T02:00:00.000Z');
const network = F.createNet();
globalThis.fetch = network.fetch;
globalThis.caches = { default: F.createCaches().default };
const worker = await import(pathToFileURL(process.argv[2]).href);
assert.equal(typeof worker.default?.fetch, 'function');
assert.equal(typeof worker.default?.scheduled, 'function');
assert.equal(typeof worker.runReminders, 'function');
const env = F.newEnv(F.createKV({}));
const response = await F.call(worker, env, 'GET', '/api/me');
assert.equal(response.status, 401);
assert.equal(network.unexpected.length, 0);
console.log(JSON.stringify({ suite: 'E-smoke', assertions: 5, scenarios: 1, unexpectedNetwork: 0 }));
