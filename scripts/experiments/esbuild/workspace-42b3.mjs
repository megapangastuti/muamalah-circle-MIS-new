// Preparation only. This module does not execute application code or regression suites.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { EXPECTED, sha } from './evidence.mjs';
import { inputs, root } from './phase3-common.mjs';

export const FILES = Object.freeze([
  'alat-uji/mcfitur31/fnsandbox.mjs',
  'alat-uji/mcfitur33/fixtures.mjs',
  'alat-uji/mcfitur34/frontend.mjs',
  'alat-uji/mcfitur34/historical-only.json',
  'alat-uji/mcfitur34/known-issues.json',
  'alat-uji/mcfitur34/lib.mjs',
  'alat-uji/mcfitur34/resource-baseline.json',
  'alat-uji/mcfitur34/test-known-issues.mjs',
  'alat-uji/mcfitur34/test-resources.mjs',
]);
const digest = b => ({ sha256: sha(b), bytes: b.length });
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
export function relativeName(name) {
  if (typeof name !== 'string' || !name || path.isAbsolute(name) || name.includes('\\') || name.split('/').some(x => !x || x === '.' || x === '..') || name.includes(':')) throw Error('unsafe relative path');
  return name;
}
// lstat each component: do not follow reparse points/symlinks, and reject linked files.
export function checkedPath(base, relative, kind = 'file') {
  relativeName(relative);
  let p = path.resolve(base);
  const baseStat = fs.lstatSync(p);
  if (baseStat.isSymbolicLink() || !baseStat.isDirectory()) throw Error('unsafe base directory');
  const parts = relative.split('/');
  for (let i = 0; i < parts.length; i++) {
    p = path.join(p, parts[i]);
    const s = fs.lstatSync(p);
    if (s.isSymbolicLink()) throw Error('symlink or junction refused');
    if (i < parts.length - 1 && !s.isDirectory()) throw Error('unsafe path component');
    if (i === parts.length - 1 && kind === 'file' && (!s.isFile() || s.nlink !== 1)) throw Error('input must be an unlinked regular file');
  }
  return p;
}
export function validateInventory(baseline, registry) {
  const scenarios = Object.keys(baseline?.scenarios || {});
  const metrics = Object.values(baseline?.scenarios || {}).flatMap(x => Object.values(x.metrics || {}));
  const kinds = Object.fromEntries(['exact','budget','characterized'].map(k => [k, metrics.filter(v => v[0] === k).length]));
  const known = Object.keys(registry?.entries || {});
  if (scenarios.length !== 31 || metrics.length !== 101 || !same(kinds, { exact:14, budget:58, characterized:29 }) || known.length !== 10) throw Error('unexpected baseline or registry inventory');
  return { scenarios, assertions: metrics.length, kinds, knownIssues: known };
}
export function prepare() {
  if (process.version !== EXPECTED.node) throw Error('Node version mismatch');
  const verified = inputs();
  if (!same(digest(verified.production), EXPECTED.production) || !same(digest(verified.experimental), EXPECTED.experimental)) throw Error('artifact identity mismatch');
  const original = FILES.map(name => ({ path:name, ...digest(fs.readFileSync(checkedPath(root,name))) }));
  const inventory = validateInventory(JSON.parse(fs.readFileSync(checkedPath(root, FILES[6]))), JSON.parse(fs.readFileSync(checkedPath(root, FILES[4]))));
  // All ancestors must already exist; no recursive creation through an unknown reparse point.
  const parent = checkedPath(root, 'tmp/esbuild-poc/regression', 'directory');
  if (!fs.lstatSync(parent).isDirectory()) throw Error('workspace parent is not a directory');
  const id = crypto.randomBytes(16).toString('hex');
  const run = path.join(parent,id);
  fs.mkdirSync(run);
  const workspace = path.join(run,'workspace'); fs.mkdirSync(workspace);
  for (const item of original) {
    const source = checkedPath(root,item.path);
    const parts = item.path.split('/'); let dest = workspace;
    for (const part of parts.slice(0,-1)) {
      dest = path.join(dest,part);
      if (!fs.existsSync(dest)) fs.mkdirSync(dest);
      const s = fs.lstatSync(dest); if (s.isSymbolicLink() || !s.isDirectory()) throw Error('unsafe workspace component');
    }
    const target = path.join(dest,parts.at(-1));
    fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
    const info = fs.lstatSync(target);
    if (!info.isFile() || info.isSymbolicLink() || info.nlink !== 1 || !same(item, { path:item.path, ...digest(fs.readFileSync(target)) })) throw Error('copied input mismatch');
  }
  const copy = path.join(workspace,'experimental-worker.mjs');
  fs.writeFileSync(copy, verified.experimental, { flag:'wx' });
  if (fs.lstatSync(copy).nlink !== 1 || !same(digest(fs.readFileSync(copy)),EXPECTED.experimental)) throw Error('copied artifact mismatch');
  const git = (...a) => execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
  const manifest = { format:'mcfitur-42b3-preparation/1', runId:id, timestamp:new Date().toISOString(), git:{commit:git('rev-parse','HEAD'),tree:git('rev-parse','HEAD^{tree}')}, originalInputs:original, copiedInputs:original.map(x => ({...x})), production:digest(verified.production), experimental:digest(verified.experimental), inventory, execution:'BLOCKED', reasons:['OS-level network isolation not established or independently verified','A7 Fn decoder requires an exact source line absent from the experimental artifact'], fullRegression:'NOT VERIFIED' };
  fs.writeFileSync(path.join(run,'preparation.json'),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
  return run;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { console.error('PREPARED ONLY; A6/A7 execution BLOCKED:',prepare()); process.exitCode = 1; }
  catch (e) { console.error('FAIL workspace preparation:',e.message); process.exitCode = 1; }
}
