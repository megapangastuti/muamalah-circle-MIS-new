// CI-03A / CI-03A.1 — candidate artifact evidence (supplementary; see CI-03A.md).
//
// Generates and compares *candidate* identities of the two generated artifacts for a pull request:
//   worker  = dist/worker.js built by scripts/build.mjs           (pinned as EXPECTED.production in evidence.mjs)
//   esbuild = experimental bundle from build.mjs assemble()       (pinned as EXPECTED.experimental in evidence.mjs)
// Candidate evidence is consistency evidence only. It never approves, never modifies the approved pins, never
// writes to Git and never deploys. The approved pins are only READ, to report whether a reviewed pin update is needed.
//
// usage (repository root):
//   node scripts/experiments/esbuild/candidate-evidence.mjs generate        -> tmp/ci-03a/candidate-evidence.json
//   node scripts/experiments/esbuild/candidate-evidence.mjs compare <dir>   -> tmp/ci-03a/candidate-comparison.json
// <dir> must contain exactly ci03a-<run>-<attempt>-linux/ and ci03a-<run>-<attempt>-windows/, each holding only
// candidate-evidence.json (the layout produced by actions/download-artifact in the same workflow run and attempt).
// Node.js built-ins only. No time, host or absolute path information is recorded.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { discoverBuildInputs, sourceIdentity } from '../../source-policy.mjs';
import { EXPECTED as APPROVED_PINS } from './evidence.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
// /2 (CI-03A.1): adds sourceInventory (every tracked file under src/ and the build/dependency configuration) next to
// buildInputs (the files the current build actually reads).
export const FORMAT = 'ci-03a-candidate-evidence/2';
export const COMPARISON_FORMAT = 'ci-03a-candidate-comparison/2';
export const TRUST = 'candidate-consistency-only';
export const ROUNDS = 2;
export const OUT_DIR = path.join(ROOT, 'tmp/ci-03a');
export const EVIDENCE_FILE = 'candidate-evidence.json';
export const MAX_EVIDENCE_BYTES = 64 * 1024;
const LOCKFILE = 'alat-uji/local-dev/package-lock.json';
export const LEGACY_DIR = path.join(ROOT, 'src/legacy');
// buildInputs: the files the build actually reads. Application sources come only from the authoritative
// discoverBuildInputs() in scripts/source-policy.mjs (MOD-01C), which scripts/build.mjs, assemble() and the freshness
// check also use: src/legacy/manifest.json and the fragments of its build section, in manifest order, validated there.
// No second manifest parser lives here. The tools below are the scripts and toolchain files those builds run with.
export const BUILD_TOOL_FILES = Object.freeze(['.gitattributes', 'scripts/build.mjs', 'scripts/source-policy.mjs', 'scripts/verify-artifact.mjs', 'scripts/experiments/esbuild/build.mjs', 'scripts/experiments/esbuild/evidence.mjs', 'scripts/experiments/esbuild/candidate-evidence.mjs', '.github/workflows/esbuild-candidate-evidence.yml', 'alat-uji/local-dev/package.json', LOCKFILE]);
// sourceInventory: supplementary — every tracked file matched by these Git pathspecs ('*' also matches '/'): all of src/
// (legacy fragments, future backend/frontend modules), every script module, and the dependency and line-ending
// configuration. It does not depend on a manifest, so an added module changes it even before the build reads it.
// Keep in step with on.pull_request.paths in the workflow.
export const DEPENDENCY_CONFIG = Object.freeze(['.gitattributes', '.npmrc', '.nvmrc', '.node-version', 'package.json', 'package-lock.json', 'alat-uji/local-dev/package.json', LOCKFILE, 'alat-uji/local-dev/.npmrc']);
export const INVENTORY_PATHSPECS = Object.freeze(['src', 'scripts/*.mjs', '.github/workflows/esbuild-candidate-evidence.yml', ...DEPENDENCY_CONFIG]);
// A candidate change to these means the evidence is reported by modified tooling or a modified dependency set.
export const TOOLING_PATHSPECS = Object.freeze(['scripts/*.mjs', '.github/workflows/esbuild-candidate-evidence.yml', ...DEPENDENCY_CONFIG]);
export const PLATFORM_DIRS = Object.freeze({ linux: 'linux', windows: 'win32' });

const HEX40 = /^[0-9a-f]{40}$/, HEX64 = /^[0-9a-f]{64}$/;
const KEYS = {
  record: ['format', 'trust', 'run', 'git', 'platform', 'toolchain', 'buildInputs', 'sourceInventory', 'source', 'lockfileSha256', 'artifacts', 'rounds', 'deterministic', 'pinStatus'],
  run: ['id', 'attempt', 'event'],
  git: ['kind', 'headSha', 'baseSha', 'integrationCommit', 'integrationTree', 'sourceTree'],
  platform: ['os', 'arch', 'image'],
  toolchain: ['node', 'esbuild', 'esbuildLocked'],
  buildInputs: ['digest', 'files'],
  sourceInventory: ['digest', 'files'],
  pair: ['worker', 'esbuild'],
  artifact: ['sha256', 'bytes'],
};

export const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v) && Object.getPrototypeOf(v) === Object.prototype;
const read = (rel) => fs.readFileSync(path.join(ROOT, rel));
// Candidate-controlled names and messages are reduced to a plain character set before they reach logs or Markdown.
const safeName = (k) => String(k).replace(/[^A-Za-z0-9_$-]/g, '?').slice(0, 40);
export const plainText = (s, max = 2000) => String(s).replace(/[^A-Za-z0-9 .,:;=/'"()_+-]/g, '?').slice(0, max);

// ---------------------------------------------------------------- pure validation (unit-tested)

// Exact field set: rejects missing, unexpected and non-plain values (candidate metadata is untrusted).
function exact(value, keys, label, errors) {
  if (!isObject(value)) { errors.push(`malformed ${label}: expected an object`); return false; }
  const extra = Object.keys(value).filter((k) => !keys.includes(k));
  const missing = keys.filter((k) => !Object.hasOwn(value, k));
  if (extra.length) errors.push(`unexpected field(s) in ${label}: ${extra.map(safeName).join(', ')}`);
  if (missing.length) errors.push(`missing field(s) in ${label}: ${missing.join(', ')}`);
  return !extra.length && !missing.length;
}

function artifactOk(a, label, errors) {
  if (!exact(a, KEYS.artifact, label, errors)) return false;
  if (typeof a.sha256 === 'string' && HEX64.test(a.sha256) && Number.isSafeInteger(a.bytes) && a.bytes > 0) return true;
  errors.push(`malformed ${label}: sha256/bytes`);
  return false;
}
function pairOk(p, label, errors) {
  if (!exact(p, KEYS.pair, label, errors)) return false;
  const worker = artifactOk(p.worker, label + '.worker', errors);
  const esbuild = artifactOk(p.esbuild, label + '.esbuild', errors);
  return worker && esbuild;
}

export function pinStatusOf(artifacts, pins = APPROVED_PINS) {
  const status = (a, pin) => (a.sha256 === pin.sha256 && a.bytes === pin.bytes ? 'match' : 'differ');
  return { worker: status(artifacts.worker, pins.production), esbuild: status(artifacts.esbuild, pins.experimental) };
}

// Checks that the checked-out commit is the integration the workflow event describes.
export function integrationErrors({ kind, parents, integrationCommit, expectedCommit, headSha, baseSha }) {
  const errors = [];
  if (integrationCommit !== expectedCommit) errors.push('checked-out commit differs from the workflow commit (GITHUB_SHA)');
  if (kind === 'pull-request-merge') {
    if (!Array.isArray(parents) || parents.length !== 2) errors.push('pull request checkout is not a two-parent merge commit');
    else {
      if (parents[0] !== baseSha) errors.push('stale base SHA: merge commit base parent differs from the pull request base SHA');
      if (parents[1] !== headSha) errors.push('stale head SHA: merge commit head parent differs from the pull request head SHA');
    }
  } else if (kind === 'ref') {
    if (integrationCommit !== headSha || baseSha !== null) errors.push('ref checkout must be the head commit without a base');
  } else errors.push('unknown integration kind');
  return errors;
}

export function validateRecord(e, ctx, pins = APPROVED_PINS) {
  const errors = [];
  const fail = (condition, message) => { if (!condition) errors.push(message); };
  if (!exact(e, KEYS.record, 'record', errors)) return errors;
  fail(e.format === FORMAT, 'format');
  fail(e.trust === TRUST, 'trust marker');
  if (exact(e.run, KEYS.run, 'run', errors)) {
    fail(typeof e.run.id === 'string' && /^(local|[0-9]{1,20})$/.test(e.run.id) && e.run.id === ctx.runId, 'different or malformed workflow run ID');
    fail(Number.isSafeInteger(e.run.attempt) && e.run.attempt > 0 && e.run.attempt === ctx.runAttempt, 'different or malformed workflow run attempt');
    fail(e.run.event === ctx.event, 'workflow event');
  }
  if (exact(e.git, KEYS.git, 'git', errors)) {
    const g = e.git;
    fail(g.kind === ctx.kind && ['pull-request-merge', 'ref'].includes(g.kind), 'integration kind');
    fail(HEX40.test(g.headSha) && g.headSha === ctx.headSha, 'stale or malformed head SHA');
    fail((g.baseSha === null || HEX40.test(g.baseSha)) && g.baseSha === ctx.baseSha, 'stale or malformed base SHA');
    fail(HEX40.test(g.integrationCommit) && g.integrationCommit === ctx.integrationCommit, 'integration commit');
    fail(HEX40.test(g.integrationTree) && g.integrationTree === ctx.integrationTree, 'mismatched integration tree');
    fail(HEX40.test(g.sourceTree) && g.sourceTree === g.integrationTree, 'mismatched source tree: built working tree differs from the integration tree');
    fail(g.kind !== 'pull-request-merge' || g.integrationCommit !== g.headSha, 'pull request evidence must be built from the merge commit, not the head');
  }
  if (exact(e.platform, KEYS.platform, 'platform', errors)) {
    fail(['linux', 'win32'].includes(e.platform.os) && e.platform.arch === 'x64', 'platform or architecture');
    fail(e.platform.image === null || (typeof e.platform.image === 'string' && /^[A-Za-z0-9._/-]{1,64}$/.test(e.platform.image)), 'malformed runner image');
  }
  if (exact(e.toolchain, KEYS.toolchain, 'toolchain', errors)) {
    fail(typeof e.toolchain.node === 'string' && /^v\d+\.\d+\.\d+$/.test(e.toolchain.node) && e.toolchain.node === ctx.node, 'mismatched toolchain: Node');
    fail(e.toolchain.esbuild === e.toolchain.esbuildLocked && e.toolchain.esbuild === ctx.esbuild && /^\d+\.\d+\.\d+$/.test(ctx.esbuild || ''), 'mismatched toolchain: esbuild');
  }
  if (exact(e.buildInputs, KEYS.buildInputs, 'buildInputs', errors)) fail(HEX64.test(e.buildInputs.digest) && e.buildInputs.digest === ctx.buildInputs.digest && e.buildInputs.files === ctx.buildInputs.files, 'mismatched build input digest');
  if (exact(e.sourceInventory, KEYS.sourceInventory, 'sourceInventory', errors)) fail(HEX64.test(e.sourceInventory.digest) && e.sourceInventory.digest === ctx.sourceInventory.digest && e.sourceInventory.files === ctx.sourceInventory.files, 'mismatched source inventory digest');
  // sourceIdentity() belongs to the build (it may gain fields for modules); the record must equal the value computed here.
  fail(isObject(e.source) && equal(e.source, ctx.source), 'mismatched source identity');
  fail(typeof e.lockfileSha256 === 'string' && HEX64.test(e.lockfileSha256) && e.lockfileSha256 === ctx.lockfileSha256, 'mismatched lockfile digest');
  const artifactsOk = pairOk(e.artifacts, 'artifacts', errors);
  if (!Array.isArray(e.rounds) || e.rounds.length !== ROUNDS) errors.push(`malformed rounds: exactly ${ROUNDS} clean builds required`);
  else if (e.rounds.every((r, i) => pairOk(r, `rounds[${i}]`, errors)) && artifactsOk) {
    for (const kind of KEYS.pair) if (!e.rounds.every((r) => equal(r[kind], e.artifacts[kind]))) errors.push(`repeated-build nondeterminism: ${kind}`);
  }
  fail(e.deterministic === true, 'record not marked deterministic');
  if (exact(e.pinStatus, KEYS.pair, 'pinStatus', errors) && artifactsOk) fail(equal(e.pinStatus, pinStatusOf(e.artifacts, pins)), 'pin status inconsistent with the approved pins');
  return errors;
}

export function compareRecords(records, ctx, pins = APPROVED_PINS) {
  if (!Array.isArray(records) || records.length !== 2) return ['missing platform evidence: exactly two platform records required'];
  const errors = [];
  records.forEach((e, i) => errors.push(...validateRecord(e, ctx, pins).map((x) => `${isObject(e?.platform) && ['linux', 'win32'].includes(e.platform.os) ? e.platform.os : 'record ' + i}: ${x}`)));
  const platforms = records.map((e) => e?.platform?.os).sort();
  if (!equal(platforms, ['linux', 'win32'])) errors.push('duplicate or missing platform evidence: exactly one Linux and one Windows record required');
  for (const key of ['run', 'git', 'toolchain', 'buildInputs', 'sourceInventory', 'source', 'lockfileSha256']) if (!equal(records[0]?.[key], records[1]?.[key])) errors.push('platform mismatch: ' + key);
  for (const kind of KEYS.pair) {
    const [a, b] = records.map((e) => e?.artifacts?.[kind]);
    if (a?.sha256 !== b?.sha256) errors.push(`cross-platform artifact mismatch: ${kind} sha256`);
    if (a?.bytes !== b?.bytes) errors.push(`cross-platform size mismatch: ${kind} bytes`);
  }
  return errors;
}

// Reads exactly the two expected per-platform files; rejects extra, missing, oversized and non-regular entries.
export function loadPlatformEvidence(dir, runId, runAttempt) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const expected = Object.keys(PLATFORM_DIRS).map((p) => `ci03a-${runId}-${runAttempt}-${p}`);
  if (entries.length !== expected.length || !expected.every((n) => entries.some((d) => d.name === n && d.isDirectory()))) throw Error(`missing, duplicate or unexpected platform evidence (expected ${expected.join(', ')})`);
  return expected.map((name, i) => {
    const files = fs.readdirSync(path.join(dir, name), { withFileTypes: true });
    if (files.length !== 1 || files[0].name !== EVIDENCE_FILE || !files[0].isFile()) throw Error(`${name}: expected only ${EVIDENCE_FILE}`);
    const file = path.join(dir, name, EVIDENCE_FILE);
    if (fs.statSync(file).size > MAX_EVIDENCE_BYTES) throw Error(`${name}: evidence file too large`);
    let record;
    try { record = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { throw Error(`${name}: malformed JSON`); }
    const os = Object.values(PLATFORM_DIRS)[i];
    if (record?.platform?.os !== os) throw Error(`${name}: record platform does not match its artifact name`);
    return record;
  });
}

export function comparison(records, toolingChanged) {
  const [r] = records;
  return { format: COMPARISON_FORMAT, trust: TRUST, result: 'PASS', run: r.run, git: r.git, toolchain: { node: r.toolchain.node, esbuild: r.toolchain.esbuild }, buildInputs: r.buildInputs, sourceInventory: r.sourceInventory, source: r.source, lockfileSha256: r.lockfileSha256, artifacts: r.artifacts, pinStatus: r.pinStatus, platforms: records.map((e) => ({ os: e.platform.os, image: e.platform.image })), toolingChangedByCandidate: toolingChanged };
}

// Markdown for the Actions step summary; every interpolated value was validated against a strict pattern first.
export function renderSummary(c) {
  const needsPins = c.pinStatus.worker === 'differ' || c.pinStatus.esbuild === 'differ';
  const lines = [
    '## CI-03A candidate artifact evidence', '',
    '> Candidate consistency evidence only. Not an approval, not an approved pin and not a deployment authorization.', '',
    '| Field | Value |', '|---|---|',
    `| Workflow run / attempt | ${c.run.id} / ${c.run.attempt} (${c.run.event}) |`,
    `| Integration | ${c.git.kind}: commit \`${c.git.integrationCommit}\`, tree \`${c.git.integrationTree}\` |`,
    `| Head / base | \`${c.git.headSha}\` / ${c.git.baseSha ? '`' + c.git.baseSha + '`' : '—'} |`,
    `| Build inputs (read by the build) | \`${c.buildInputs.digest}\` (${c.buildInputs.files} files) |`,
    `| Source inventory (tracked src/, scripts, dependency config) | \`${c.sourceInventory.digest}\` (${c.sourceInventory.files} files) |`,
    `| Lockfile | \`${c.lockfileSha256}\` |`,
    `| Toolchain | Node ${c.toolchain.node}, esbuild ${c.toolchain.esbuild} |`,
    `| Worker (\`dist/worker.js\`) | \`${c.artifacts.worker.sha256}\` (${c.artifacts.worker.bytes} bytes) — approved pin: **${c.pinStatus.worker}** |`,
    `| esbuild bundle | \`${c.artifacts.esbuild.sha256}\` (${c.artifacts.esbuild.bytes} bytes) — approved pin: **${c.pinStatus.esbuild}** |`,
    '', `Linux and Windows each built ${ROUNDS} times from clean outputs; all builds are identical.`, '',
  ];
  if (needsPins) lines.push('**Approved pins differ.** A maintainer must review this candidate and prepare a separate, reviewed pin update (`EXPECTED.production` / `EXPECTED.experimental` in `scripts/experiments/esbuild/evidence.mjs`). This workflow never changes pins.', '');
  if (c.toolingChangedByCandidate === null) lines.push('Tooling change check: not applicable (no pull request base).');
  else if (c.toolingChangedByCandidate.length) lines.push(`**Warning: this candidate modifies the evidence tooling or dependency configuration** (${c.toolingChangedByCandidate.map((p) => '`' + plainText(p, 200) + '`').join(', ')}). The evidence is self-reported by the modified tooling; review that diff before relying on it.`);
  else lines.push('Tooling change check: the candidate does not modify the evidence tooling.');
  return lines.join('\n') + '\n';
}

// ---------------------------------------------------------------- collection (impure)

const git = (args, env) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', env: env || process.env, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 }).trim();

// Pure: repository-relative '/' paths only, unique, sorted by UTF-16 code units (same on every platform); the digest is
// SHA-256 over 'path\0sha256(bytes)\n'.
export function digestFiles(paths, hashOf) {
  const files = [...new Set(paths)].sort();
  if (files.length !== paths.length) throw Error('duplicate input path');
  for (const p of files) if (typeof p !== 'string' || !p || p.startsWith('/') || /^[A-Za-z]:/.test(p) || p.includes('\\') || p.split('/').some((s) => s === '' || s === '.' || s === '..')) throw Error('unsafe input path: ' + plainText(p, 200));
  const digest = crypto.createHash('sha256');
  for (const p of files) digest.update(`${p}\0${hashOf(p)}\n`);
  return { digest: digest.digest('hex'), files: files.length };
}

// Pure: the files the build reads — the manifest and fragment paths of a discoverBuildInputs() result, then the tools.
export function buildInputPaths(discovered) {
  const { manifest, fragments } = discovered || {};
  if (typeof manifest?.path !== 'string' || !Array.isArray(fragments) || !fragments.length || fragments.some((f) => typeof f?.path !== 'string')) throw Error('unexpected build input discovery result');
  return [manifest.path, ...fragments.map((f) => f.path), ...BUILD_TOOL_FILES];
}

// Pure: build input digest. Source inputs are hashed from the exact bytes discovery handed to the build; tools from disk.
export function buildInputDigest(discovered, readFile) {
  const bytes = new Map([[discovered.manifest.path, discovered.manifest.bytes], ...discovered.fragments.map((f) => [f.path, f.bytes])]);
  return digestFiles(buildInputPaths(discovered), (p) => sha(bytes.has(p) ? bytes.get(p) : readFile(p)));
}

// Pure: every build input must also be a tracked inventory file, otherwise the build reads something Git does not track.
export function inventoryPaths(tracked, buildPaths) {
  const missing = buildPaths.filter((p) => !tracked.includes(p));
  if (missing.length) throw Error('build input not tracked: ' + missing.map((p) => plainText(p, 200)).join(', '));
  return tracked;
}

export function buildInputs() {
  return buildInputDigest(discoverBuildInputs(LEGACY_DIR), read);
}

// Tracked paths come from Git (an added module is found without being registered here); bytes are read from disk, and
// untracked or modified files are rejected separately by the working-tree check.
export function sourceInventory() {
  const tracked = git(['ls-files', '-z', '--', ...INVENTORY_PATHSPECS]).split('\0').filter(Boolean);
  return digestFiles(inventoryPaths(tracked, buildInputPaths(discoverBuildInputs(LEGACY_DIR))), (p) => sha(read(p)));
}

// Tree hash of the files actually on disk (tracked and untracked, ignored files excluded), via a temporary index;
// the repository index, refs and working tree are not changed.
export function workingTreeHash() {
  const index = path.join(os.tmpdir(), `ci03a-index-${process.pid}-${crypto.randomBytes(6).toString('hex')}`);
  const env = { ...process.env, GIT_INDEX_FILE: index };
  try {
    git(['read-tree', 'HEAD'], env);
    git(['add', '--all', '--', '.'], env);
    return git(['write-tree'], env);
  } finally { fs.rmSync(index, { force: true }); }
}

function esbuildVersions() {
  const lock = JSON.parse(read(LOCKFILE).toString('utf8'));
  const locked = lock?.packages?.['node_modules/esbuild']?.version;
  let installed = null;
  try { installed = JSON.parse(fs.readFileSync(path.join(ROOT, 'alat-uji/local-dev/node_modules/esbuild/package.json'), 'utf8')).version; } catch { /* not installed (compare job) */ }
  return { locked, installed };
}

export function collectContext({ requireInstalledEsbuild }) {
  const env = process.env;
  const event = env.GITHUB_EVENT_NAME || 'local';
  if (!/^[a-z_]{1,40}$/.test(event)) throw Error('malformed GITHUB_EVENT_NAME');
  const runId = env.GITHUB_RUN_ID || 'local';
  const runAttempt = Number(env.GITHUB_RUN_ATTEMPT || '1');
  if (!/^(local|[0-9]{1,20})$/.test(runId) || !Number.isSafeInteger(runAttempt) || runAttempt < 1) throw Error('malformed workflow run ID or attempt');
  const integrationCommit = git(['rev-parse', 'HEAD']);
  const integrationTree = git(['rev-parse', 'HEAD^{tree}']);
  const parents = git(['cat-file', 'commit', 'HEAD']).split('\n').filter((l) => l.startsWith('parent ')).map((l) => l.slice(7));
  const kind = event === 'pull_request' ? 'pull-request-merge' : 'ref';
  const headSha = env.CI03A_HEAD_SHA || integrationCommit;
  const baseSha = kind === 'pull-request-merge' ? env.CI03A_BASE_SHA || '' : null;
  for (const v of [integrationCommit, integrationTree, headSha, ...(baseSha === null ? [] : [baseSha])]) if (!HEX40.test(v)) throw Error('malformed commit or tree identity');
  const errors = integrationErrors({ kind, parents, integrationCommit, expectedCommit: env.GITHUB_SHA || integrationCommit, headSha, baseSha });
  if (errors.length) throw Error(errors.join('; '));
  const versions = esbuildVersions();
  if (!versions.locked || (requireInstalledEsbuild && versions.installed !== versions.locked)) throw Error(`installed esbuild ${versions.installed} differs from the lockfile ${versions.locked}`);
  return { runId, runAttempt, event, kind, headSha, baseSha, integrationCommit, integrationTree, parents, node: process.version, esbuild: versions.locked, buildInputs: buildInputs(), sourceInventory: sourceInventory(), source: sourceIdentity(path.join(ROOT, 'src/legacy')), lockfileSha256: sha(read(LOCKFILE)) };
}

const identity = (file) => { const b = fs.readFileSync(file); return { sha256: sha(b), bytes: b.length }; };
const runNode = (args, label) => {
  const r = spawnSync(process.execPath, args, { cwd: ROOT, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8', timeout: 10 * 60 * 1000 });
  if (r.status !== 0 || r.error || r.signal) throw Error(`${label} failed: exit ${r.status}, signal ${r.signal || 'none'}${r.error ? ', ' + r.error.message : ''}`);
};

function cleanBuildRound(n) {
  const dist = path.join(ROOT, 'dist/worker.js');
  for (const f of [dist, dist + '.provenance.json']) fs.rmSync(f, { force: true });
  const roundDir = path.join(OUT_DIR, `round-${n}`);
  fs.rmSync(roundDir, { recursive: true, force: true });
  runNode(['scripts/build.mjs'], `round ${n} worker build`);
  const worker = identity(dist);
  runNode([fileURLToPath(import.meta.url), 'esbuild-round', String(n)], `round ${n} esbuild build`);
  if (!equal(identity(dist), worker)) throw Error(`round ${n}: dist/worker.js changed during the esbuild build`);
  return { worker, esbuild: identity(path.join(roundDir, 'esbuild-worker.mjs')) };
}

function generate() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const lock = path.join(OUT_DIR, 'ci03a.lock');
  const fd = fs.openSync(lock, 'wx');
  const outFile = path.join(OUT_DIR, EVIDENCE_FILE);
  try {
    fs.rmSync(outFile, { force: true });
    const ctx = collectContext({ requireInstalledEsbuild: true });
    const before = workingTreeHash();
    if (before !== ctx.integrationTree) throw Error('mismatched source tree: working tree differs from the checked-out commit before building');
    const rounds = [];
    for (let n = 1; n <= ROUNDS; n++) rounds.push(cleanBuildRound(n));
    if (workingTreeHash() !== before || !equal(buildInputs(), ctx.buildInputs) || !equal(sourceInventory(), ctx.sourceInventory)) throw Error('build inputs or working tree changed during the run');
    const artifacts = rounds[0];
    const record = {
      format: FORMAT, trust: TRUST,
      run: { id: ctx.runId, attempt: ctx.runAttempt, event: ctx.event },
      git: { kind: ctx.kind, headSha: ctx.headSha, baseSha: ctx.baseSha, integrationCommit: ctx.integrationCommit, integrationTree: ctx.integrationTree, sourceTree: before },
      platform: { os: process.platform, arch: process.arch, image: process.env.ImageOS && process.env.ImageVersion ? `${process.env.ImageOS}/${process.env.ImageVersion}` : null },
      toolchain: { node: process.version, esbuild: ctx.esbuild, esbuildLocked: ctx.esbuild },
      buildInputs: ctx.buildInputs, sourceInventory: ctx.sourceInventory, source: ctx.source, lockfileSha256: ctx.lockfileSha256,
      artifacts, rounds, deterministic: rounds.every((r) => equal(r, artifacts)),
      pinStatus: pinStatusOf(artifacts),
    };
    const errors = validateRecord(record, ctx);
    if (errors.length) { console.error(JSON.stringify({ rounds }, null, 1)); throw Error(errors.join('; ')); }
    fs.writeFileSync(outFile, JSON.stringify(record, null, 1) + '\n');
    console.log(JSON.stringify(record, null, 1));
    console.log(`PASS CI-03A candidate evidence (${process.platform}); worker pin: ${record.pinStatus.worker}, esbuild pin: ${record.pinStatus.esbuild}`);
  } finally {
    fs.closeSync(fd);
    fs.rmSync(lock, { force: true });
  }
}

function compareCommand(dir) {
  if (!dir) throw Error('usage: compare <download-dir>');
  const ctx = collectContext({ requireInstalledEsbuild: false });
  if (workingTreeHash() !== ctx.integrationTree) throw Error('compare checkout differs from its commit');
  const records = loadPlatformEvidence(path.resolve(dir), ctx.runId, ctx.runAttempt);
  const errors = compareRecords(records, ctx);
  if (errors.length) throw Error(errors.join('; '));
  // parents[0] is the pull request base (verified by collectContext); fetch-depth 2 makes its tree available.
  const toolingChanged = ctx.kind === 'pull-request-merge' ? git(['diff', '--name-only', ctx.parents[0], ctx.integrationCommit, '--', ...TOOLING_PATHSPECS]).split('\n').filter(Boolean) : null;
  const result = comparison(records, toolingChanged);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'candidate-comparison.json'), JSON.stringify(result, null, 1) + '\n');
  const summary = renderSummary(result);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  console.log(summary);
  console.log(`PASS CI-03A matching Linux and Windows candidate evidence, run ${ctx.runId} attempt ${ctx.runAttempt}`);
}

// Child process of generate(): one esbuild build in a fresh process, written only under tmp/ci-03a/round-<n>/.
async function esbuildRound(n) {
  if (!['1', '2'].includes(n)) throw Error('invalid round');
  const { assemble } = await import('./build.mjs');
  const result = await assemble();
  const dir = path.join(OUT_DIR, `round-${n}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'esbuild-worker.mjs'), result.bytes, { flag: 'wx' });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, arg] = process.argv.slice(2);
  try {
    if (command === 'generate') generate();
    else if (command === 'compare') compareCommand(arg);
    else if (command === 'esbuild-round') await esbuildRound(arg);
    else throw Error('usage: candidate-evidence.mjs generate | compare <download-dir>');
  } catch (error) {
    const message = `FAIL CI-03A ${plainText(command || '', 40)}: ${plainText(error.message, 8000)}`;
    console.error(message);
    if (process.env.GITHUB_STEP_SUMMARY && command !== 'esbuild-round') fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## CI-03A candidate evidence\n\n**FAIL** (${process.platform}): ${plainText(error.message)}\n`);
    process.exitCode = 1;
  }
}
