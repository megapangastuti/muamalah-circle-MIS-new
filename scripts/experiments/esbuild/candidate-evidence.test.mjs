// CI-03A — offline tests for candidate evidence validation (synthetic records only; no build, no network).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { FORMAT, TRUST, ROUNDS, EVIDENCE_FILE, MAX_EVIDENCE_BYTES, compareRecords, validateRecord, integrationErrors, pinStatusOf, loadPlatformEvidence, comparison, renderSummary } from './candidate-evidence.mjs';

const pins = { production: { sha256: '1'.repeat(64), bytes: 1000 }, experimental: { sha256: '2'.repeat(64), bytes: 900 } };
const ctx = { runId: '12345', runAttempt: 2, event: 'pull_request', kind: 'pull-request-merge', headSha: 'a'.repeat(40), baseSha: 'b'.repeat(40), integrationCommit: 'c'.repeat(40), integrationTree: 'd'.repeat(40), node: 'v24.14.0', esbuild: '0.28.2', buildInputs: { digest: 'e'.repeat(64), files: 48 }, source: { manifestSha256: 'f'.repeat(64), fragments: 38, fragmentsDigest: '0'.repeat(64) }, lockfileSha256: '9'.repeat(64) };
const artifacts = { worker: { sha256: '3'.repeat(64), bytes: 1001 }, esbuild: { sha256: '4'.repeat(64), bytes: 901 } };
const make = (platform) => ({
  format: FORMAT, trust: TRUST,
  run: { id: ctx.runId, attempt: ctx.runAttempt, event: ctx.event },
  git: { kind: ctx.kind, headSha: ctx.headSha, baseSha: ctx.baseSha, integrationCommit: ctx.integrationCommit, integrationTree: ctx.integrationTree, sourceTree: ctx.integrationTree },
  platform: { os: platform, arch: 'x64', image: platform === 'linux' ? 'ubuntu24/20261201.1' : 'win25/20261201.1' },
  toolchain: { node: ctx.node, esbuild: ctx.esbuild, esbuildLocked: ctx.esbuild },
  buildInputs: structuredClone(ctx.buildInputs), source: structuredClone(ctx.source), lockfileSha256: ctx.lockfileSha256,
  artifacts: structuredClone(artifacts), rounds: Array.from({ length: ROUNDS }, () => structuredClone(artifacts)), deterministic: true,
  pinStatus: { worker: 'differ', esbuild: 'differ' },
});
const linux = make('linux'), windows = make('win32');
let passed = 0;
const ok = (name, fn) => { fn(); passed++; console.log('PASS', name); };

ok('valid matching Linux and Windows evidence', () => {
  assert.deepEqual(validateRecord(linux, ctx, pins), []);
  assert.deepEqual(compareRecords([linux, windows], ctx, pins), []);
  assert.deepEqual(compareRecords([windows, linux], ctx, pins), []);
});

// Each case must be rejected, and the error must name the expected reason.
const rejected = (name, expected, mutate, context = ctx) => ok(name, () => {
  const records = structuredClone([linux, windows]);
  const c = structuredClone(context);
  const result = mutate(records, c) || records;
  const errors = compareRecords(result, c, pins);
  assert(errors.some((e) => e.includes(expected)), `${name}: expected "${expected}" in ${JSON.stringify(errors)}`);
});
rejected('stale base SHA', 'stale or malformed base SHA', (r, c) => { c.baseSha = '5'.repeat(40); });
rejected('stale head SHA', 'stale or malformed head SHA', (r, c) => { c.headSha = '6'.repeat(40); });
rejected('mismatched integration tree', 'mismatched integration tree', (r, c) => { c.integrationTree = '7'.repeat(40); });
rejected('mismatched source tree', 'mismatched source tree', (r) => { r[1].git.sourceTree = '8'.repeat(40); });
rejected('mismatched build input digest', 'mismatched build input digest', (r) => { r[0].buildInputs.digest = '0'.repeat(64); });
rejected('mismatched build input count', 'mismatched build input digest', (r) => { r[0].buildInputs.files++; });
rejected('mismatched source identity', 'mismatched source identity', (r) => { r[0].source.fragments++; });
rejected('mismatched lockfile digest', 'mismatched lockfile digest', (r) => { r[1].lockfileSha256 = '0'.repeat(64); });
rejected('mismatched toolchain: Node', 'mismatched toolchain: Node', (r) => { r[0].toolchain.node = 'v24.11.1'; });
rejected('mismatched toolchain: esbuild', 'mismatched toolchain: esbuild', (r) => { r[1].toolchain.esbuild = '0.27.0'; });
rejected('installed esbuild differs from lockfile', 'mismatched toolchain: esbuild', (r) => { r[0].toolchain.esbuildLocked = '0.27.0'; });
rejected('missing platform evidence', 'missing platform evidence', (r) => [r[0]]);
rejected('no platform evidence', 'missing platform evidence', () => []);
rejected('duplicate platform evidence', 'duplicate or missing platform evidence', (r) => [r[0], structuredClone(r[0])]);
rejected('three platform records', 'exactly two platform records', (r) => [...r, structuredClone(r[0])]);
rejected('cross-platform artifact mismatch', 'cross-platform artifact mismatch: esbuild sha256', (r) => { for (const x of [r[1].artifacts, ...r[1].rounds]) x.esbuild.sha256 = '5'.repeat(64); });
rejected('cross-platform size mismatch', 'cross-platform size mismatch: worker bytes', (r) => { for (const x of [r[0].artifacts, ...r[0].rounds]) x.worker.bytes++; });
rejected('repeated-build nondeterminism', 'repeated-build nondeterminism: worker', (r) => { r[0].rounds[1].worker.sha256 = '5'.repeat(64); });
rejected('nondeterministic size', 'repeated-build nondeterminism: esbuild', (r) => { r[1].rounds[0].esbuild.bytes++; });
rejected('single build round', 'exactly 2 clean builds', (r) => { r[0].rounds.pop(); });
rejected('not marked deterministic', 'not marked deterministic', (r) => { r[0].deterministic = 'true'; });
rejected('different workflow run IDs', 'different or malformed workflow run ID', (r) => { r[1].run.id = '12344'; });
rejected('stale run ID on both platforms', 'different or malformed workflow run ID', (r, c) => { c.runId = '99999'; });
rejected('different workflow run attempts', 'different or malformed workflow run attempt', (r) => { r[0].run.attempt = 1; });
rejected('different workflow event', 'workflow event', (r) => { r[0].run.event = 'workflow_dispatch'; });
rejected('wrong format', 'format', (r) => { r[0].format = 'mcfitur-42a-evidence/1'; });
rejected('missing trust marker', 'trust marker', (r) => { r[0].trust = 'approved'; });
rejected('head built instead of merge', 'must be built from the merge commit', (r, c) => { for (const x of r) x.git.integrationCommit = x.git.headSha; c.integrationCommit = c.headSha; });
rejected('pin status forged', 'pin status inconsistent', (r) => { r[0].pinStatus.worker = 'match'; });
rejected('unsupported platform', 'platform or architecture', (r) => { r[0].platform.arch = 'arm64'; });
rejected('malformed runner image', 'malformed runner image', (r) => { r[0].platform.image = 'x`|<script>'; });

// Malformed metadata.
for (const [name, value] of [['null record', null], ['array record', []], ['string record', '{}']]) rejected('malformed metadata: ' + name, 'malformed record', (r) => { r[0] = value; });
rejected('malformed metadata: empty object', 'missing field(s) in record', (r) => { r[0] = {}; });
rejected('malformed metadata: missing field', 'missing field(s) in record: rounds', (r) => { delete r[0].rounds; });
rejected('malformed metadata: hex case', 'stale or malformed head SHA', (r, c) => { for (const x of r) x.git.headSha = x.git.headSha.toUpperCase(); c.headSha = c.headSha.toUpperCase(); });
rejected('malformed metadata: artifact bytes', 'malformed artifacts.worker', (r) => { r[0].artifacts.worker.bytes = '1001'; });
rejected('malformed metadata: artifact hash', 'malformed artifacts.esbuild', (r) => { r[0].artifacts.esbuild.sha256 = 'zz'; });
rejected('malformed metadata: nested null', 'malformed git', (r) => { r[0].git = null; });
rejected('malformed metadata: rounds not array', 'malformed rounds', (r) => { r[0].rounds = {}; });

// Untrusted or unexpected fields, at every level.
rejected('unexpected top-level field', 'unexpected field(s) in record', (r) => { r[0].approved = true; });
rejected('unexpected run field', 'unexpected field(s) in run', (r) => { r[1].run.approvedBy = 'maintainer'; });
rejected('unexpected git field', 'unexpected field(s) in git', (r) => { r[0].git.trusted = true; });
rejected('unexpected artifact field', 'unexpected field(s) in artifacts.worker', (r) => { r[0].artifacts.worker.approved = true; });
rejected('unexpected round field', 'unexpected field(s) in rounds[1]', (r) => { r[0].rounds[1].extra = structuredClone(artifacts.worker); });
rejected('unexpected pinStatus field', 'unexpected field(s) in pinStatus', (r) => { r[0].pinStatus.approved = 'match'; });
rejected('prototype key', 'unexpected field(s) in record', (r) => { r[0] = JSON.parse(JSON.stringify(r[0]).replace('{', '{"__proto__":{"x":1},')); });

ok('pin status reflects the approved pins', () => {
  assert.deepEqual(pinStatusOf(artifacts, pins), { worker: 'differ', esbuild: 'differ' });
  assert.deepEqual(pinStatusOf({ worker: pins.production, esbuild: { ...pins.experimental, bytes: 1 } }, pins), { worker: 'match', esbuild: 'differ' });
});

ok('integration identity checks', () => {
  const base = { kind: 'pull-request-merge', parents: [ctx.baseSha, ctx.headSha], integrationCommit: ctx.integrationCommit, expectedCommit: ctx.integrationCommit, headSha: ctx.headSha, baseSha: ctx.baseSha };
  assert.deepEqual(integrationErrors(base), []);
  assert.match(integrationErrors({ ...base, baseSha: '5'.repeat(40) }).join(), /stale base SHA/);
  assert.match(integrationErrors({ ...base, headSha: '5'.repeat(40) }).join(), /stale head SHA/);
  assert.match(integrationErrors({ ...base, parents: [ctx.headSha] }).join(), /two-parent merge/);
  assert.match(integrationErrors({ ...base, expectedCommit: '5'.repeat(40) }).join(), /GITHUB_SHA/);
  const ref = { kind: 'ref', parents: ['5'.repeat(40)], integrationCommit: ctx.headSha, expectedCommit: ctx.headSha, headSha: ctx.headSha, baseSha: null };
  assert.deepEqual(integrationErrors(ref), []);
  assert.match(integrationErrors({ ...ref, baseSha: ctx.baseSha }).join(), /ref checkout/);
  assert.match(integrationErrors({ ...ref, kind: 'push' }).join(), /unknown integration kind/);
});

ok('download layout is strict', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ci03a-test-'));
  try {
    const put = (dir, record, name = EVIDENCE_FILE) => { fs.mkdirSync(path.join(root, dir), { recursive: true }); fs.writeFileSync(path.join(root, dir, name), typeof record === 'string' ? record : JSON.stringify(record)); };
    const L = 'ci03a-12345-2-linux', W = 'ci03a-12345-2-windows';
    put(L, linux);
    assert.throws(() => loadPlatformEvidence(root, '12345', 2), /missing, duplicate or unexpected/);
    put(W, windows);
    assert.deepEqual(loadPlatformEvidence(root, '12345', 2), [linux, windows]);
    assert.throws(() => loadPlatformEvidence(root, '12345', 1), /missing, duplicate or unexpected/, 'other attempt');
    assert.throws(() => loadPlatformEvidence(root, '12346', 2), /missing, duplicate or unexpected/, 'other run');
    put(W, 'x', 'extra.json');
    assert.throws(() => loadPlatformEvidence(root, '12345', 2), /expected only/);
    fs.rmSync(path.join(root, W, 'extra.json'));
    put('ci03a-12345-2-macos', linux);
    assert.throws(() => loadPlatformEvidence(root, '12345', 2), /missing, duplicate or unexpected/);
    fs.rmSync(path.join(root, 'ci03a-12345-2-macos'), { recursive: true });
    put(W, linux);
    assert.throws(() => loadPlatformEvidence(root, '12345', 2), /does not match its artifact name/);
    put(W, '{not json');
    assert.throws(() => loadPlatformEvidence(root, '12345', 2), /malformed JSON/);
    put(W, ' '.repeat(MAX_EVIDENCE_BYTES + 1));
    assert.throws(() => loadPlatformEvidence(root, '12345', 2), /too large/);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

ok('comparison summary is explicit about trust', () => {
  const c = comparison([linux, windows], ['scripts/build.mjs']);
  assert.equal(c.result, 'PASS');
  assert.equal(c.trust, 'candidate-consistency-only');
  const text = renderSummary(c);
  assert.match(text, /Not an approval/);
  assert.match(text, /Approved pins differ/);
  assert.match(text, /modifies the evidence tooling/);
  assert.doesNotMatch(renderSummary({ ...c, pinStatus: { worker: 'match', esbuild: 'match' }, toolingChangedByCandidate: [] }), /Approved pins differ|modifies the evidence tooling/);
});

console.log(`PASS CI-03A candidate evidence tests (${passed} cases)`);
