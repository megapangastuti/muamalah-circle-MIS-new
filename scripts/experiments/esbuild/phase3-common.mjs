import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { sourceIdentity, validateProvenance } from '../../source-policy.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const out = path.join(root, 'tmp/esbuild-poc');
export const hash = b => crypto.createHash('sha256').update(b).digest('hex');
export function testInputs() {
  return ['scripts/experiments/esbuild/phase3-common.mjs', 'scripts/experiments/esbuild/differential.mjs', 'scripts/experiments/esbuild/workerd.mjs', 'alat-uji/mcfitur33/fixtures.mjs', 'alat-uji/local-dev/dev.mjs', 'alat-uji/local-dev/entry.mjs', 'alat-uji/local-dev/mocks.mjs', 'alat-uji/local-dev/prepare.mjs', 'alat-uji/local-dev/fixtures.mjs', 'alat-uji/local-dev/package-lock.json'].map(p => ({ path: p, sha256: hash(fs.readFileSync(path.join(root, p))) }));
}
export function inputs() {
  const production = fs.readFileSync(path.join(root, 'dist/worker.js'));
  const experimental = fs.readFileSync(path.join(out, 'worker.mjs'));
  const p = JSON.parse(fs.readFileSync(path.join(out, 'provenance.json')));
  const prod = JSON.parse(fs.readFileSync(path.join(root, 'dist/worker.js.provenance.json')));
  const source = sourceIdentity(path.join(root, 'src/legacy'));
  if (validateProvenance(prod, production, source).length || JSON.stringify(p.source) !== JSON.stringify(source)) throw Error('Source or production provenance is stale');
  if (p.format !== 'mcfitur-41-esbuild-poc/1' || p.artifact.sha256 !== hash(experimental) || p.artifact.bytes !== experimental.length || p.production.sha256 !== hash(production) || p.production.bytes !== production.length) throw Error('Experimental artifact or production baseline does not match provenance');
  for (const i of p.inputs) {
    if (!i.path || path.isAbsolute(i.path) || i.path.split('/').includes('..')) throw Error('Unsafe provenance path');
    const b = fs.readFileSync(path.join(root, i.path));
    if (b.length !== i.bytes || hash(b) !== i.sha256) throw Error('Stale experimental input: ' + i.path);
  }
  return { production, experimental, provenance: p };
}
