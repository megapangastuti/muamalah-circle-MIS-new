// REC-02A — unit tests for scripts/run-feature-suites.mjs failure handling (no real suite, artifact or child process:
// spawn, file existence, artifact identity, provenance and report reading are injected fakes).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SUITES, CLEARED_ENV, ROOT, classify, runSuites, summarize, checkArtifact } from '../run-feature-suites.mjs';
import { provenanceRecord } from '../source-policy.mjs';

const quiet = () => {};
const ok = () => ({ status: 0, signal: null });
const run = (suites, o = {}) => runSuites(suites, { root: '/repo', exists: () => true, spawn: ok, log: quiet, ...o });

test('inventory: the 23 approved suites, explicit, unique, present in the repository', () => {
  assert.equal(SUITES.length, 23);
  assert.equal(new Set(SUITES).size, 23);
  assert.ok(SUITES.includes('alat-uji/sec05/test-access-list-fail-closed.mjs'));
  assert.ok(SUITES.includes('alat-uji/sec06/test-access-list-freshness.mjs'));
  assert.ok(SUITES.includes('alat-uji/mcfitur61/test-format-notulensi.mjs'));
  assert.ok(SUITES.includes('alat-uji/mcfitur62/test-notulensi-web.mjs'));
  assert.ok(Object.isFrozen(SUITES));
  for (const s of ['alat-uji/rec02a/test-attendance-sessions.mjs', 'alat-uji/rec02a/test-qr-decoder.mjs', 'alat-uji/mcfitur52/test-tiket-aturan.mjs', 'alat-uji/rec01/test-mc52-prerequisite-read.mjs', 'alat-uji/sec04/test-stale-session-identity.mjs', 'alat-uji/mcfitur56/test-salin-event.mjs', 'alat-uji/mcfitur57/test-auto-akun-notion.mjs', 'alat-uji/mcfitur58/test-kalender-konten.mjs', 'alat-uji/mcfitur59/test-konten-assign.mjs']) assert.ok(SUITES.includes(s), s);
  for (const s of SUITES) assert.ok(fs.existsSync(path.join(ROOT, s)), `missing: ${s}`);
  // already covered by the mandatory gate (A4 active equivalents), deliberately not duplicated here
  assert.ok(!SUITES.includes('alat-uji/rec01/test-volunteer-report.mjs') && !SUITES.includes('alat-uji/rec01/test-listener-lifecycle.mjs'));
});

test('classify: only a clean exit 0 passes', () => {
  assert.equal(classify('s', { status: 0, signal: null }).ok, true);
  assert.equal(classify('s', { status: 1, signal: null }).ok, false);
  assert.equal(classify('s', { status: null, signal: 'SIGTERM' }).ok, false);
  assert.equal(classify('s', { status: 0, signal: null, error: Object.assign(new Error('x'), { code: 'ETIMEDOUT' }) }).ok, false);
  assert.equal(classify('s', { status: null, signal: null }).ok, false);
  assert.equal(classify('s', undefined).ok, false);
});

test('all suites pass → summary ok', () => {
  const r = run(['a.mjs', 'b.mjs']);
  assert.deepEqual(r.map((x) => x.ok), [true, true]);
  assert.equal(summarize(r).ok, true);
});

test('non-zero exit fails, and every later suite still runs (no early stop, no retry)', () => {
  const calls = [];
  const r = run(['a.mjs', 'b.mjs', 'c.mjs'], { spawn: (cmd, args) => { calls.push(path.basename(args[0])); return { status: calls.length === 1 ? 3 : 0, signal: null }; } });
  assert.deepEqual(calls, ['a.mjs', 'b.mjs', 'c.mjs']);
  assert.equal(r[0].ok, false);
  assert.match(r[0].reason, /exit code 3/);
  const s = summarize(r);
  assert.equal(s.ok, false);
  assert.equal(s.failed, 1);
});

test('signal, spawn error and timeout fail closed', () => {
  const r = run(['sig.mjs', 'err.mjs', 'tmo.mjs'], {
    spawn: (cmd, args) => ({ 'sig.mjs': { status: null, signal: 'SIGKILL' }, 'err.mjs': { status: null, signal: null, error: Object.assign(new Error('spawn'), { code: 'ENOENT' }) }, 'tmo.mjs': { status: null, signal: 'SIGTERM', error: Object.assign(new Error('t'), { code: 'ETIMEDOUT' }) } })[path.basename(args[0])],
  });
  assert.deepEqual(r.map((x) => x.ok), [false, false, false]);
  assert.match(r[0].reason, /signal SIGKILL/);
  assert.match(r[1].reason, /ENOENT/);
  assert.match(r[2].reason, /ETIMEDOUT/);
});

test('missing suite file fails without spawning it', () => {
  const calls = [];
  const r = run(['gone.mjs', 'here.mjs'], { exists: (f) => !f.endsWith('gone.mjs'), spawn: (cmd, args) => (calls.push(path.basename(args[0])), ok()) });
  assert.deepEqual(calls, ['here.mjs']);
  assert.equal(r[0].ok, false);
  assert.match(r[0].reason, /missing/);
  assert.equal(summarize(r).ok, false);
});

test('artifact drift after a passing suite fails that suite', () => {
  const r = run(['a.mjs', 'b.mjs'], { afterEach: (s) => (s === 'b.mjs' ? 'artifact or provenance changed during the suite' : null) });
  assert.deepEqual(r.map((x) => x.ok), [true, false]);
  assert.match(r[1].reason, /changed during the suite/);
});

test('suites run with the current Node binary, from the repository root, artifact overrides cleared', () => {
  let seen;
  run(['a.mjs'], { env: { PATH: 'x', MC34_DIST: '/other/worker.js', MC36_MUTANT: '1' }, spawn: (cmd, args, o) => (seen = { cmd, args, o }, ok()) });
  assert.equal(seen.cmd, process.execPath);
  assert.equal(seen.args[0], path.join('/repo', 'a.mjs'));
  assert.equal(seen.o.cwd, '/repo');
  assert.equal(seen.o.stdio, 'inherit');
  assert.ok(seen.o.timeout > 0);
  for (const k of CLEARED_ENV) assert.ok(!(k in seen.o.env), k);
  assert.equal(seen.o.env.PATH, 'x');
});

test('empty inventory and precondition errors never pass', () => {
  assert.throws(() => run([]));
  assert.equal(summarize([]).ok, false);
  assert.equal(summarize([{ suite: 'a', ok: true }], ['x']).ok, false);
});

// ---------- preconditions (artifact of the successful verify-all run, fresh provenance) ----------
const bytes = Buffer.from('worker');
const digest = crypto.createHash('sha256').update(bytes).digest('hex');
const SRC = { manifestSha256: 'm'.repeat(64), fragments: 40, fragmentsDigest: 'f'.repeat(64) };
const id = { bytes, sha256: digest, size: bytes.length, provenanceSha256: 'p'.repeat(64) };
const report = { ok: true, mode: 'full', track: 'all', summary: { pass: 15, fail: 0, notRun: 0, notApplicable: 1 }, artifact: { sha256: digest, bytes: bytes.length, provenanceSha256: 'p'.repeat(64) } };
const pre = (o = {}) => checkArtifact('/repo', { readJson: () => report, identity: () => id, provenance: () => ({ record: provenanceRecord(bytes, SRC) }), source: () => SRC, ...o }).errors;

test('preconditions: consistent verified artifact passes', () => {
  assert.deepEqual(pre(), []);
});

test('preconditions: missing, failed, partial or identity-less verify-all report fails', () => {
  assert.match(pre({ readJson: () => { throw new Error('ENOENT'); } }).join(' '), /verify-all report unreadable or missing/);
  assert.match(pre({ readJson: () => ({ ...report, ok: false }) }).join(' '), /not a successful run/);
  assert.match(pre({ readJson: () => ({ ...report, mode: 'quick' }) }).join(' '), /full\/all required/);
  assert.match(pre({ readJson: () => ({ ...report, track: 'A' }) }).join(' '), /full\/all required/);
  assert.match(pre({ readJson: () => ({ ...report, summary: { ...report.summary, notRun: 1 } }) }).join(' '), /failed or not-run/);
  assert.match(pre({ readJson: () => ({ ...report, artifact: null }) }).join(' '), /no artifact identity/);
});

test('preconditions: missing, substituted or stale artifact fails (never rebuilds)', () => {
  assert.match(pre({ identity: () => null }).join(' '), /missing \(this runner never builds\)/);
  assert.match(pre({ readJson: () => ({ ...report, artifact: { ...report.artifact, sha256: '0'.repeat(64) } }) }).join(' '), /stale or substituted/);
  assert.match(pre({ identity: () => ({ ...id, provenanceSha256: 'q'.repeat(64) }) }).join(' '), /provenance record differs/);
  assert.match(pre({ provenance: () => ({ error: 'provenance record missing: worker.js.provenance.json' }) }).join(' '), /provenance record missing/);
  assert.match(pre({ source: () => ({ ...SRC, fragmentsDigest: 'e'.repeat(64) }) }).join(' '), /stale artifact/);
});
