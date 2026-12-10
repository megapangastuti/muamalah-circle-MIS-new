import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createFallbackJsonReader } from './kv-read-poc.mjs';

const legacySource = fs.readFileSync(new URL('../../../src/legacy/19-legacy-ye-mc31-kv.js', import.meta.url), 'utf8');
const start = legacySource.indexOf('async function M(a, e, i) {');
const end = legacySource.indexOf('\n/* MCFITUR-31 T2c', start);
assert.ok(start >= 0 && end > start, 'legacy reference must exist');
const legacy = vm.runInNewContext(`(${legacySource.slice(start, end)})`, { JSON });

for (const [name, raw, fails] of [
  ['object', '{"value":7}', false],
  ['array', '[1,2]', false],
  ['JSON null', 'null', false],
  ['JSON false', 'false', false],
  ['missing', null, false],
  ['empty', '', false],
  ['malformed', '{bad', false],
  ['rejected read', null, true],
]) {
  test(`matches legacy fallback read: ${name}`, async () => {
    const calls = [];
    const readRaw = async key => { calls.push(key); if (fails) throw Error('mock failure'); return raw; };
    const fallback = { marker: 'synthetic' };
    const actual = await createFallbackJsonReader({ readRaw })('example', fallback);
    const expected = await legacy({ MC_KV: { get: readRaw } }, 'example', fallback);
    assert.deepEqual(actual, expected);
    assert.deepEqual(calls, ['example', 'example']);
  });
}

test('missing binding returns the same fallback without a read', async () => {
  const fallback = { marker: 'synthetic' };
  assert.equal(await createFallbackJsonReader()('example', fallback), fallback);
  assert.equal(await legacy({}, 'example', fallback), fallback);
});
