// CI-03A / CI-03A.1 — offline tests for candidate evidence validation (synthetic records only; no build, no network).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, FORMAT, TRUST, ROUNDS, EVIDENCE_FILE, MAX_EVIDENCE_BYTES, BUILD_TOOL_FILES, INVENTORY_PATHSPECS, TOOLING_PATHSPECS, compareRecords, validateRecord, integrationErrors, pinStatusOf, loadPlatformEvidence, comparison, renderSummary, digestFiles, buildInputPaths, buildInputDigest, buildInputs, sourceInventory, LEGACY_DIR, inventoryPaths, plainText } from './candidate-evidence.mjs';
import { discoverBuildInputs, sourceIdentity, provenanceRecord, validateProvenance, MANIFEST_FORMAT, PUBLISHED_PROJECTS_MODULE } from '../../source-policy.mjs';

const pins = { production: { sha256: '1'.repeat(64), bytes: 1000 }, experimental: { sha256: '2'.repeat(64), bytes: 900 } };
const ctx = { runId: '12345', runAttempt: 2, event: 'pull_request', kind: 'pull-request-merge', headSha: 'a'.repeat(40), baseSha: 'b'.repeat(40), integrationCommit: 'c'.repeat(40), integrationTree: 'd'.repeat(40), node: 'v24.14.0', esbuild: '0.28.2', buildInputs: { digest: 'e'.repeat(64), files: 48 }, sourceInventory: { digest: '8'.repeat(64), files: 120 }, source: { manifestSha256: 'f'.repeat(64), fragments: 38, fragmentsDigest: '0'.repeat(64) }, lockfileSha256: '9'.repeat(64) };
const artifacts = { worker: { sha256: '3'.repeat(64), bytes: 1001 }, esbuild: { sha256: '4'.repeat(64), bytes: 901 } };
const make = (platform) => ({
  format: FORMAT, trust: TRUST,
  run: { id: ctx.runId, attempt: ctx.runAttempt, event: ctx.event },
  git: { kind: ctx.kind, headSha: ctx.headSha, baseSha: ctx.baseSha, integrationCommit: ctx.integrationCommit, integrationTree: ctx.integrationTree, sourceTree: ctx.integrationTree },
  platform: { os: platform, arch: 'x64', image: platform === 'linux' ? 'ubuntu24/20261201.1' : 'win25/20261201.1' },
  toolchain: { node: ctx.node, esbuild: ctx.esbuild, esbuildLocked: ctx.esbuild },
  buildInputs: structuredClone(ctx.buildInputs), sourceInventory: structuredClone(ctx.sourceInventory), source: structuredClone(ctx.source), lockfileSha256: ctx.lockfileSha256,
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
rejected('mismatched source inventory digest', 'mismatched source inventory digest', (r) => { r[1].sourceInventory.digest = '0'.repeat(64); });
rejected('mismatched source inventory count', 'mismatched source inventory digest', (r) => { r[0].sourceInventory.files--; });
rejected('unexpected sourceInventory field', 'unexpected field(s) in sourceInventory', (r) => { r[0].sourceInventory.paths = []; });
rejected('source identity field added only by the candidate', 'mismatched source identity', (r) => { r[0].source.modulesDigest = '1'.repeat(64); });
ok('source identity may gain module fields when sourceIdentity() reports them', () => {
  const c = structuredClone(ctx); c.source.modulesDigest = '1'.repeat(64);
  const records = structuredClone([linux, windows]); for (const x of records) x.source.modulesDigest = c.source.modulesDigest;
  assert.deepEqual(compareRecords(records, c, pins), []);
});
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

// F1 — input discovery: deterministic, normalized, build dependencies distinguished from the supplementary inventory.
ok('digest is order-independent and path-normalized', () => {
  const h = (p) => p.length.toString(16).padStart(64, '0');
  const a = digestFiles(['src/b.js', 'src/a.js', 'scripts/build.mjs'], h);
  assert.deepEqual(digestFiles(['scripts/build.mjs', 'src/a.js', 'src/b.js'], h), a);
  assert.equal(a.files, 3);
  assert.notEqual(digestFiles(['src/a.js', 'src/b.js'], h).digest, a.digest);
  for (const bad of ['src\\a.js', '/src/a.js', 'C:/src/a.js', 'src/../a.js', 'src//a.js', './src/a.js', '']) assert.throws(() => digestFiles([bad], h), /unsafe input path/, bad);
  assert.throws(() => digestFiles(['src/a.js', 'src/a.js'], h), /duplicate/);
});
const lsFiles = (specs) => execFileSync('git', ['ls-files', '-z', '--', ...specs], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\0').filter(Boolean);
// MOD-01C integration — build inputs come only from the authoritative discoverBuildInputs().
const fakeDiscovery = (fragments) => ({ manifest: { path: 'src/legacy/manifest.json', bytes: Buffer.from('{}') }, fragments: fragments.map(([name, text]) => ({ name, path: 'src/legacy/' + name, bytes: Buffer.from(text) })) });
const MODULE_PATH = 'src/legacy/' + PUBLISHED_PROJECTS_MODULE;
ok('build inputs are the discovery result plus the build tools (no second manifest parser)', () => {
  const paths = buildInputPaths(fakeDiscovery([['01-header.js', 'a'], ['02-body.js', 'b']]));
  assert.deepEqual(paths.slice(0, 3), ['src/legacy/manifest.json', 'src/legacy/01-header.js', 'src/legacy/02-body.js']);
  for (const t of BUILD_TOOL_FILES) assert(paths.includes(t), t);
  assert(BUILD_TOOL_FILES.includes('scripts/verify-artifact.mjs'), 'freshness verification is a build tool');
  for (const bad of [null, {}, { manifest: { path: 'src/legacy/manifest.json' }, fragments: [] }, { manifest: {}, fragments: [{ path: 'x' }] }, { manifest: { path: 'm' }, fragments: [{}] }]) assert.throws(() => buildInputPaths(bad), /unexpected build input discovery result/);
  const src = fs.readFileSync(path.join(ROOT, 'scripts/experiments/esbuild/candidate-evidence.mjs'), 'utf8');
  assert(/import \{ discoverBuildInputs, sourceIdentity \} from '\.\.\/\.\.\/source-policy\.mjs';/.test(src), 'imports the authoritative discovery');
  assert(!/build\?\.fragments|SAFE_FRAGMENT/.test(src), 'no competing manifest parsing or fragment validation');
});
ok('build input digest hashes the exact bytes discovery handed to the build', () => {
  const tools = (p) => Buffer.from('tool:' + p);
  const a = buildInputDigest(fakeDiscovery([['01-a.js', 'one'], ['24-m.js', 'module v1']]), tools);
  const b = buildInputDigest(fakeDiscovery([['01-a.js', 'one'], ['24-m.js', 'module v2']]), tools);
  assert.equal(a.files, 2 + 1 + BUILD_TOOL_FILES.length);
  assert.notEqual(a.digest, b.digest, 'a module-only change changes buildInputs');
  assert.deepEqual(buildInputDigest(fakeDiscovery([['01-a.js', 'one'], ['24-m.js', 'module v1']]), tools), a, 'deterministic');
  assert.throws(() => buildInputDigest(fakeDiscovery([['01-a.js', 'x'], ['01-a.js', 'x']]), tools), /duplicate input path/);
});
ok('this checkout: the extracted projection module is an actual build input and in the source inventory', () => {
  const discovered = discoverBuildInputs(LEGACY_DIR);
  const paths = buildInputPaths(discovered);
  assert(discovered.fragments.some((f) => f.path === MODULE_PATH), 'discovery lists the module');
  assert(paths.includes(MODULE_PATH), 'buildInputs includes the module');
  assert(lsFiles(INVENTORY_PATHSPECS).includes(MODULE_PATH), 'sourceInventory includes the module');
  assert(!MODULE_PATH.startsWith('src/backend/'), 'module stays in src/legacy/ in this milestone');
  assert.equal(buildInputs().files, paths.length);
  assert.deepEqual(sourceIdentity(LEGACY_DIR), discovered.source, 'source identity is the discovery identity');
  assert(sourceInventory().files >= paths.length);
});
ok('both build paths and the freshness check consume the same discovery', () => {
  for (const f of ['scripts/build.mjs', 'scripts/experiments/esbuild/build.mjs']) assert(/discoverBuildInputs\(/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), f);
  assert(/sourceIdentity|discoverBuildInputs/.test(fs.readFileSync(path.join(ROOT, 'scripts/verify-artifact.mjs'), 'utf8')), 'verify-artifact.mjs');
});
ok('workflow trigger covers module-only changes', () => {
  const wf = fs.readFileSync(path.join(ROOT, '.github/workflows/esbuild-candidate-evidence.yml'), 'utf8');
  assert(/^\s+- "src\/\*\*"$/m.test(wf), 'src/** trigger');
  assert(MODULE_PATH.startsWith('src/'));
});
ok('module change, missing, invalid, duplicate and untracked inputs fail closed', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ci03a-mod01c-'));
  try {
    const write = (fragments) => fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ format: MANIFEST_FORMAT, build: { fragments } }));
    fs.writeFileSync(path.join(dir, '01-a.js'), 'const a = 1;\n');
    fs.writeFileSync(path.join(dir, '24-m.js'), 'export function m() { return 1; }\n');
    write(['01-a.js', '24-m.js']);
    const before = discoverBuildInputs(dir);
    const record = provenanceRecord(Buffer.from('artifact'), before.source);
    assert.deepEqual(validateProvenance(record, Buffer.from('artifact'), before.source), []);
    fs.writeFileSync(path.join(dir, '24-m.js'), 'export function m() { return 2; }\n');
    const after = discoverBuildInputs(dir);
    assert.notEqual(after.source.fragmentsDigest, before.source.fragmentsDigest, 'module change changes source identity');
    assert(validateProvenance(record, Buffer.from('artifact'), after.source).some((e) => /stale artifact/.test(e)), 'stale provenance is rejected');
    const e = make('linux'); e.source = before.source;
    assert(validateRecord(e, { ...ctx, source: after.source }, pins).includes('mismatched source identity'), 'stale source identity is rejected');
    write(['01-a.js', '99-missing.js']); assert.throws(() => buildInputPaths(discoverBuildInputs(dir)), /missing/);
    write(['01-a.js', '../x.js']); assert.throws(() => buildInputPaths(discoverBuildInputs(dir)), /unsafe or invalid path/);
    write(['01-a.js', '01-A.js']); assert.throws(() => buildInputPaths(discoverBuildInputs(dir)), /duplicate entry/);
    write([]); assert.throws(() => buildInputPaths(discoverBuildInputs(dir)), /non-empty array/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  const paths = buildInputPaths(fakeDiscovery([['01-a.js', 'a'], ['24-m.js', 'm']]));
  assert.deepEqual(inventoryPaths([...paths, 'src/legacy/README.md'], paths), [...paths, 'src/legacy/README.md']);
  assert.throws(() => inventoryPaths(paths.filter((p) => p !== 'src/legacy/24-m.js'), paths), /build input not tracked: src\/legacy\/24-m.js/);
});
ok('inventory pathspecs cover all of src/, nested scripts and dependency config (this checkout)', () => {
  const inventory = lsFiles(INVENTORY_PATHSPECS);
  for (const p of lsFiles(['src'])) assert(inventory.includes(p), p);
  for (const p of ['scripts/build.mjs', 'scripts/source-policy.mjs', 'scripts/experiments/esbuild/build.mjs', 'scripts/experiments/esbuild/candidate-evidence.mjs', 'package.json', '.gitattributes', 'alat-uji/local-dev/package.json', 'alat-uji/local-dev/package-lock.json', '.github/workflows/esbuild-candidate-evidence.yml']) assert(inventory.includes(p), p);
  assert(!inventory.some((p) => p.endsWith('.md') && p.startsWith('scripts/')), 'documentation is not an input');
  assert(!inventory.some((p) => p.startsWith('docs/')));
});
// F2 — tooling and dependency configuration changes are reported.
ok('tooling warning covers lockfiles, package.json, .gitattributes and dependency config', () => {
  for (const p of ['alat-uji/local-dev/package-lock.json', 'alat-uji/local-dev/package.json', 'package.json', 'package-lock.json', '.gitattributes', '.npmrc', '.nvmrc', '.node-version', 'alat-uji/local-dev/.npmrc', 'scripts/*.mjs', '.github/workflows/esbuild-candidate-evidence.yml']) assert(TOOLING_PATHSPECS.includes(p), p);
  const tooling = lsFiles(TOOLING_PATHSPECS);
  for (const p of ['alat-uji/local-dev/package-lock.json', 'alat-uji/local-dev/package.json', '.gitattributes', 'package.json', 'scripts/build.mjs', 'scripts/experiments/esbuild/build.mjs', 'scripts/experiments/esbuild/candidate-evidence.test.mjs']) assert(tooling.includes(p), p);
  assert(!tooling.some((p) => p.startsWith('src/')), 'application source is not tooling');
  for (const p of TOOLING_PATHSPECS) assert(INVENTORY_PATHSPECS.includes(p), 'tooling is part of the inventory: ' + p);
});
// F3 — untrusted text cannot add Markdown links, HTML or table cells; diagnostics stay readable.
ok('plain text keeps diagnostics and neutralizes Markdown, HTML and tables', () => {
  const diagnostic = 'stale base SHA: merge commit base parent differs from the pull request base SHA; record 0: format (' + 'a'.repeat(40) + ')';
  assert.equal(plainText(diagnostic), diagnostic);
  const hostile = 'x [click](https://evil.example) <img src=x onerror=alert(1)> | cell | `code` ![i](u)\n## heading';
  const clean = plainText(hostile);
  assert.doesNotMatch(clean, /[[\]<>|`!#\n]/);
  assert.equal(plainText('a'.repeat(5000)).length, 2000);
});
rejected('hostile field name is neutralized', 'unexpected field(s) in record: ?click?', (r) => { r[0]['[click](https://evil.example)<b>|'] = 1; });
ok('hostile field names never reach the error text verbatim', () => {
  const r = structuredClone([linux, windows]); r[0]['[a](http://e)<i>|`'] = 1;
  for (const e of compareRecords(r, ctx, pins)) assert.doesNotMatch(e, /[[\]<>|`]/, e);
});
ok('summary neutralizes candidate-controlled tooling paths', () => {
  const c = comparison([linux, windows], ['scripts/x.mjs', 'scripts/[a](https:/e.example)<b>|`.mjs']);
  const line = renderSummary(c).split('\n').find((l) => l.includes('Warning'));
  assert.match(line, /scripts\/x\.mjs/);
  assert.doesNotMatch(line.replace(/`[^`]*`/g, (m) => m.slice(1, -1)), /[[\]<>|]/);
  assert.equal((line.match(/`/g) || []).length, 4, 'one code span per path');
});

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
