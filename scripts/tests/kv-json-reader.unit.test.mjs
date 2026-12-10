import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = path => fs.readFileSync(new URL('../../src/legacy/' + path, import.meta.url), 'utf8');
const adapterSource = read('19-kv-json-reader.js');
const feature = read('23-legacy-ls.js');
const start = feature.indexOf('  fe = (a, e) =>');
const end = feature.indexOf(',\n  Yr =', start);
const ysStart = feature.indexOf('async function ys(readJson) {');
assert.ok(start >= 0 && end > start && ysStart >= 0);
const { factory, ys } = vm.runInNewContext(`${adapterSource}\nvar ${feature.slice(start, end).trim()};\n${feature.slice(ysStart)}\n({ factory: mcCreateJsonReader, ys })`, { JSON, String });

for (const [name, raw, expected] of [
  ['object', '{"a":1}', { a: 1 }], ['array', '[1,2]', [1, 2]],
  ['null', 'null', null], ['false', 'false', false], ['zero', '0', 0], ['empty JSON string', '""', ''],
]) {
  test(`reader preserves ${name}`, async () => {
    const keys = [];
    const result = await factory(async key => { keys.push(key); return raw; })('key', {});
    assert.deepEqual(result, expected);
    assert.deepEqual(keys, ['key']);
  });
}

for (const [name, source] of [['missing', async () => null], ['empty', async () => ''], ['malformed', async () => '{bad'], ['rejected', async () => { throw Error('mock'); }]]) {
  test(`reader uses same fallback for ${name}`, async () => {
    const fallback = {};
    let calls = 0;
    assert.equal(await factory(async key => { calls++; assert.equal(key, 'key'); return source(); })('key', fallback), fallback);
    assert.equal(calls, 1);
  });
}

test('missing binding and independent bound readers', async () => {
  const fallback = {};
  assert.equal(await factory(null)('key', fallback), fallback);
  const makeKv = value => ({ value, calls: 0, async get(key) { assert.equal(key, 'key'); this.calls++; return this.value; } });
  const one = makeKv('1'), two = makeKv('2');
  const first = factory(key => one.get(key)), second = factory(key => two.get(key));
  assert.equal(await first('key', fallback), 1);
  assert.equal(await second('key', fallback), 2);
  assert.equal(one.calls, 1); assert.equal(two.calls, 1);
});

test('duplicate read mutant is detected by invocation count', async () => {
  const anchor = 'let raw = await readRaw(key);';
  assert.equal(adapterSource.split(anchor).length, 2);
  const mutant = adapterSource.replace(anchor, 'await readRaw(key); let raw = await readRaw(key);');
  const mutantFactory = vm.runInNewContext(`${mutant}\nmcCreateJsonReader`, { JSON });
  let calls = 0;
  await mutantFactory(async () => { calls++; return '{}'; })('key', {});
  assert.equal(calls, 2, 'the one-read contract detects this mutant');
});

test('landing project visibility, sort, formatting and limit', async () => {
  const items = Array.from({ length: 14 }, (_, i) => ({ show: true, order: 14 - i, title: ` Item ${i} `, status: i === 13 ? 'segera' : 'other', link: i === 13 ? 'https://example.test' : 'javascript:bad' }));
  items.push({ show: false, title: 'hidden' }, { show: true, title: '' });
  const result = await ys(factory(async key => { assert.equal(key, 'lp_proj'); return JSON.stringify({ items }); }));
  assert.equal(result.length, 12);
  assert.equal(result[0].title, 'Item 13');
  assert.equal(result[0].status, 'segera');
  assert.equal(result[0].link, 'https://example.test');
  assert.equal(result[1].link, '');
  assert.equal(result[0].icon, '✨');
  assert.ok(result.every(x => x.fromProject === true && x.title !== 'hidden'));
});

test('landing caller fallback retains null error and read fallback behavior', async () => {
  const run = raw => ys(factory(async () => raw));
  await assert.rejects(run('null'), error => error?.name === 'TypeError');
  assert.deepEqual(JSON.parse(JSON.stringify(await run('null').catch(() => []))), []);
  for (const raw of [null, '', '{bad', 'false', '0', '""'])
    assert.deepEqual(JSON.parse(JSON.stringify(await run(raw))), []);
});
