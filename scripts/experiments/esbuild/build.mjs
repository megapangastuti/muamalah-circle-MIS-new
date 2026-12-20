// Isolated MCFITUR-41 experiment; never writes the production artifact.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { assembleFragment, discoverBuildInputs, validateProvenance } from '../../source-policy.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const outputDir = path.join(root, 'tmp/esbuild-poc');
export const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const read = name => fs.readFileSync(path.join(root, name));
const fragment = '15-mcpj-url.js';
const reviewedHelperSha256 = 'a0fc5c2412eba3e0474a003c420c250fa06065f5a89b27bba6a2dff60d127d8f';
const options = Object.freeze({ bundle: true, format: 'esm', platform: 'neutral', target: 'esnext', minify: false, treeShaking: false, legalComments: 'inline', charset: 'utf8', sourcemap: false, write: false, metafile: true });
const require = createRequire(path.join(root, 'alat-uji/local-dev/package.json'));

export async function assemble({ inspectAssets = false } = {}) {
  const { manifest, fragments, source } = discoverBuildInputs(path.join(root, 'src/legacy'));
  const index = fragments.findIndex(({ name }) => name === fragment);
  if (index < 0) throw Error('Missing reviewed mcPjU fragment');
  const parts = fragments.map(({ name, bytes }) => assembleFragment(name, bytes));
  const helper = parts[index].toString('utf8');
  if (sha(parts[index]) !== reviewedHelperSha256 || !/^function mcPjU\(u\) \{[\s\S]*\}\r?\n$/.test(helper) || helper.includes('export ')) throw Error('Unexpected mcPjU fragment: review purity and transformation before proceeding');
  const module = 'export ' + helper;
  const entry = 'import { mcPjU } from "mcfitur-poc:mc-pj-url";\n' + Buffer.concat(parts.filter((_, i) => i !== index)).toString('utf8') + (inspectAssets ? '\nexport { Jn, zn, Fn, gi, Hn };\n' : '');
  const baseline = Buffer.concat(parts);
  const dist = read('dist/worker.js');
  const prodProvenance = JSON.parse(read('dist/worker.js.provenance.json'));
  const errors = validateProvenance(prodProvenance, dist, source);
  if (errors.length || !baseline.equals(dist)) throw Error('Production baseline is stale or differs from active sources: ' + errors.join('; '));
  const esbuild = require('esbuild');
  const lock = JSON.parse(read('alat-uji/local-dev/package-lock.json'));
  if (esbuild.version !== '0.28.2' || lock.packages['node_modules/esbuild'].version !== esbuild.version) throw Error('Expected lockfile-pinned esbuild 0.28.2');
  const result = await esbuild.build({ ...options, stdin: { contents: entry, sourcefile: 'legacy-entry.mjs', resolveDir: root, loader: 'js' }, plugins: [{ name: 'poc-module', setup(build) { build.onResolve({ filter: /^mcfitur-poc:mc-pj-url$/ }, () => ({ path: 'mc-pj-url', namespace: 'poc' })); build.onLoad({ filter: /.*/, namespace: 'poc' }, () => ({ contents: module, loader: 'js' })); } }] });
  if (result.outputFiles.length !== 1 || Object.values(result.metafile.outputs).some(o => o.imports.length)) throw Error('Output must be one self-contained Worker without external imports');
  const bytes = Buffer.from(result.outputFiles[0].contents);
  let firstDifference = 0;
  while (firstDifference < Math.min(bytes.length, dist.length) && bytes[firstDifference] === dist[firstDifference]) firstDifference++;
  if (firstDifference === bytes.length && firstDifference === dist.length) firstDifference = null;
  const tooling = ['alat-uji/local-dev/package.json', 'alat-uji/local-dev/package-lock.json', 'scripts/experiments/esbuild/build.mjs', 'scripts/experiments/esbuild/verify.mjs', 'scripts/source-policy.mjs'];
  const inputs = [manifest, ...fragments, ...tooling.map(p => ({ path: p, bytes: read(p) }))];
  const provenance = { format: 'mcfitur-41-esbuild-poc/1', source, inputs: inputs.map(({ path: p, bytes: raw }) => ({ path: p, bytes: raw.length, sha256: sha(raw) })), transform: { rule: 'prefix-export-and-replace-one-fragment-with-static-import/1', fragment, position: index, moduleSha256: sha(module), entrySha256: sha(entry) }, tools: { node: process.version, esbuild: esbuild.version, lockfileSha256: sha(read('alat-uji/local-dev/package-lock.json')) }, options, artifact: { bytes: bytes.length, sha256: sha(bytes) }, production: { bytes: dist.length, sha256: sha(dist), identical: bytes.equals(dist), byteDelta: bytes.length - dist.length, firstDifference, provenanceSha256: sha(read('dist/worker.js.provenance.json')) }, bundle: { inputs: Object.keys(result.metafile.inputs).sort(), exports: Object.values(result.metafile.outputs)[0].exports, externalImports: [] } };
  return { bytes, entry, module, provenance, baseline };
}

export function save(result) {
  fs.mkdirSync(outputDir, { recursive: true });
  for (const [name, data] of [['worker.mjs', result.bytes], ['legacy-entry.mjs', result.entry], ['mc-pj-url.mjs', result.module], ['provenance.json', JSON.stringify(result.provenance, null, 2) + '\n']]) fs.writeFileSync(path.join(outputDir, name), data);
}

export function provenanceErrors(record, result) {
  const errors = [];
  if (JSON.stringify(record) !== JSON.stringify(result.provenance)) errors.push('provenance does not match current sources, tooling, options or output');
  if (record?.artifact?.sha256 !== sha(result.bytes) || record?.artifact?.bytes !== result.bytes.length) errors.push('artifact identity mismatch');
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { const result = await assemble(); save(result); console.log(JSON.stringify(result.provenance, null, 2)); }
  catch (error) { console.error('Experimental build failed:', error); process.exitCode = 1; }
}
