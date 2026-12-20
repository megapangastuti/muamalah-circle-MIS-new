// MOD-02C — unit tests for the Published Projects read ports, KV adapters, orchestration and the ES module fragment
// assembly (node:test, Node.js built-ins only, synthetic data; no artifact, KV or network).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createKvProjectCatalog, createKvLandingCuration, buildPublishedProjects } from '../../src/legacy/24-published-projects-source.js';
import { assembleFragment, discoverBuildInputs, ES_MODULE_FRAGMENTS, PUBLISHED_PROJECTS_MODULE, PUBLISHED_PROJECTS_SOURCE } from '../source-policy.mjs';
import { buildInputPaths } from '../experiments/esbuild/candidate-evidence.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LEGACY = path.join(ROOT, 'src', 'legacy');

// A KV-like store behind the legacy tolerant reader M(): missing → fallback, unparsable → fallback, failing → fallback.
function tolerantStore(raw, { fail = () => false } = {}) {
  const log = [];
  const readJson = async (key, fallback) => {
    log.push(key);
    if (fail(key)) return fallback;
    const value = raw[key];
    if (value === undefined) return fallback;
    try { return JSON.parse(value); } catch { return fallback; }
  };
  return { readJson, log };
}
const json = (value) => JSON.stringify(value);

test('catalog: projidx then proj:<id> in index order; rows dropped when missing, corrupt or unreadable', async () => {
  const { readJson, log } = tolerantStore({
    projidx: json(['a', 'gone', 'bad', 'down', 'b']), 'proj:a': json({ id: 'a' }), 'proj:bad': '{', 'proj:down': json({ id: 'down' }), 'proj:b': json({ id: 'b' }),
  }, { fail: (key) => key === 'proj:down' });
  assert.deepEqual(await createKvProjectCatalog(readJson).listProjects(), [{ id: 'a' }, { id: 'b' }]);
  assert.deepEqual(log, ['projidx', 'proj:a', 'proj:gone', 'proj:bad', 'proj:down', 'proj:b']);
});

test('catalog: missing, corrupt or unreadable index is an empty catalog with no row read', async () => {
  for (const [raw, fail] of [[{}, undefined], [{ projidx: '{' }, undefined], [{ projidx: json(['a']) }, (key) => key === 'projidx']]) {
    const { readJson, log } = tolerantStore(raw, { fail });
    assert.deepEqual(await createKvProjectCatalog(readJson).listProjects(), []);
    assert.deepEqual(log, ['projidx']);
  }
});

test('catalog: row reads are issued in parallel, before any of them resolves (as Fr)', async () => {
  const issued = [], pending = [];
  const readJson = (key, fallback) => {
    issued.push(key);
    if (key === 'projidx') return Promise.resolve(['a', 'b', 'c']);
    return new Promise((resolve) => pending.push(() => resolve({ id: key.slice(5) })));
  };
  const result = createKvProjectCatalog(readJson).listProjects();
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(issued, ['projidx', 'proj:a', 'proj:b', 'proj:c']);
  pending.reverse().forEach((resolve) => resolve());
  assert.deepEqual((await result).map(({ id }) => id), ['a', 'b', 'c'], 'result keeps index order');
});

test('catalog: a non-array index value rejects, exactly like Fr (the caller turns it into [])', async () => {
  const { readJson } = tolerantStore({ projidx: json({ a: 1 }) });
  await assert.rejects(createKvProjectCatalog(readJson).listProjects(), TypeError);
});

test('curation: one lp_proj read; items, missing items, missing or corrupt key; stored null rejects as before', async () => {
  for (const [raw, expected] of [[{ lp_proj: json({ items: [{ key: 'web:a' }] }) }, [{ key: 'web:a' }]], [{ lp_proj: json({}) }, []], [{}, []], [{ lp_proj: '{' }, []]]) {
    const { readJson, log } = tolerantStore(raw);
    assert.deepEqual(await createKvLandingCuration(readJson).listProjectOverrides(), expected);
    assert.deepEqual(log, ['lp_proj']);
  }
  const { readJson } = tolerantStore({ lp_proj: 'null' });
  await assert.rejects(createKvLandingCuration(readJson).listProjectOverrides(), TypeError);
});

test('orchestration: curation, then catalog, then the clock, then the projection with the WIB date', async () => {
  const order = [];
  const result = await buildPublishedProjects({
    curation: { listProjectOverrides: async () => (order.push('curation'), ['o']) },
    catalog: { listProjects: async () => (order.push('catalog'), ['p']) },
    now: () => (order.push('clock'), Date.UTC(2027, 2, 1, 17)),
    project: (projects, overrides, todayWib) => (order.push('project'), { projects, overrides, todayWib }),
  });
  assert.deepEqual(order, ['curation', 'catalog', 'clock', 'project']);
  assert.deepEqual(result, { projects: ['p'], overrides: ['o'], todayWib: '2027-03-02' });
});

test('orchestration: WIB boundary is UTC+7 at 17:00Z', async () => {
  const day = async (ms) => buildPublishedProjects({
    curation: { listProjectOverrides: async () => [] }, catalog: { listProjects: async () => [] }, now: () => ms, project: (p, o, todayWib) => todayWib,
  });
  assert.equal(await day(Date.parse('2027-03-01T16:59:59.999Z')), '2027-03-01');
  assert.equal(await day(Date.parse('2027-03-01T17:00:00.000Z')), '2027-03-02');
});

test('orchestration: a failing read rejects without calling the projection (the legacy catch stays in the caller)', async () => {
  let projected = false;
  await assert.rejects(buildPublishedProjects({
    curation: { listProjectOverrides: async () => [] }, catalog: { listProjects: async () => { throw new Error('read'); } },
    now: () => 0, project: () => { projected = true; },
  }), /read/);
  assert.equal(projected, false);
});

// ---------- ES module fragment assembly ----------
const asm = (file, text) => assembleFragment(file, Buffer.from(text)).toString('utf8');
const SRC = PUBLISHED_PROJECTS_SOURCE;
const sourceText = (body) => '// header\n' + body;
const valid = sourceText('export function createKvProjectCatalog(r) {}\nexport function createKvLandingCuration(r) {}\nexport async function buildPublishedProjects(d) {}\n');

test('assembly: allowlist is explicit and frozen; unlisted fragments are returned unchanged', () => {
  assert.ok(Object.isFrozen(ES_MODULE_FRAGMENTS));
  assert.deepEqual(Object.keys(ES_MODULE_FRAGMENTS).sort(), [PUBLISHED_PROJECTS_MODULE, PUBLISHED_PROJECTS_SOURCE].sort());
  for (const names of Object.values(ES_MODULE_FRAGMENTS)) assert.ok(Object.isFrozen(names));
  const bytes = Buffer.from('\nexport function x() {}\n');
  assert.equal(assembleFragment('24-mc23-mc27-sections.js', bytes), bytes, 'same Buffer, untouched');
});

test('assembly: synchronous and asynchronous function exports lose only the export keyword', () => {
  assert.equal(asm(SRC, valid), sourceText('function createKvProjectCatalog(r) {}\nfunction createKvLandingCuration(r) {}\nasync function buildPublishedProjects(d) {}\n'));
});

test('assembly: missing, duplicated or wrongly placed declarations fail closed', () => {
  assert.throws(() => asm(SRC, valid.replace('export function createKvLandingCuration', 'function createKvLandingCuration')), /Invalid export of createKvLandingCuration/);
  assert.throws(() => asm(SRC, valid + 'export function createKvProjectCatalog(r) {}\n'), /Invalid export of createKvProjectCatalog/);
  assert.throws(() => asm(SRC, valid + 'export async function createKvProjectCatalog(r) {}\n'), /Invalid export of createKvProjectCatalog/);
  assert.throws(() => asm(SRC, valid.replace('// header\n', '')), /Invalid export of createKvProjectCatalog/, 'a declaration on the first line has no line start marker');
});

test('assembly: unsupported export forms and imports fail closed', () => {
  for (const extra of ['export const x = 1;', 'export default function () {}', 'export { createKvProjectCatalog };', '  export function other() {}', 'import fs from "node:fs";', 'import "node:fs";', '\timport("x");']) {
    assert.throws(() => asm(SRC, valid + extra + '\n'), /Unsupported import or export/, extra);
  }
});

test('assembly: the real ES module fragments assemble to plain scripts with no export or import', () => {
  for (const file of Object.keys(ES_MODULE_FRAGMENTS)) {
    const text = assembleFragment(file, fs.readFileSync(path.join(LEGACY, file))).toString('utf8');
    assert.ok(!/(^|\n)[ \t]*(export|import)\b/.test(text), file);
    new vm.Script(text, { filename: file });
    for (const name of ES_MODULE_FRAGMENTS[file]) assert.match(text, new RegExp(`\\n(async )?function ${name}\\(`), name);
  }
});

test('build inputs: discovery, Worker assembly order and candidate evidence include the new module', () => {
  const discovered = discoverBuildInputs(LEGACY);
  const names = discovered.fragments.map(({ name }) => name);
  const at = (name) => names.indexOf(name);
  assert.ok(at(PUBLISHED_PROJECTS_SOURCE) > at(PUBLISHED_PROJECTS_MODULE) && at(PUBLISHED_PROJECTS_SOURCE) < at('24-mc23-mc27-sections.js'), 'source module between the projection and its caller');
  assert.ok(buildInputPaths(discovered).includes('src/legacy/' + PUBLISHED_PROJECTS_SOURCE));
  const wiring = fs.readFileSync(path.join(LEGACY, '24-mc23-mc27-sections.js'), 'utf8');
  const body = wiring.slice(wiring.indexOf('async function mc26Proj('), wiring.indexOf('async function mc26LpSet('));
  for (const call of ['buildPublishedProjects(', 'createKvProjectCatalog(readJson)', 'createKvLandingCuration(readJson)', 'projectLandingItems(projects, overrides, todayWib, { fe, mc24Pub })']) assert.ok(body.includes(call), call);
  assert.ok(!/\bFr\(|"lp_proj"|Date\.now\(\) \+/.test(body.replace('now: () => Date.now(),', '')), 'mc26Proj holds no read or date logic of its own');
});
