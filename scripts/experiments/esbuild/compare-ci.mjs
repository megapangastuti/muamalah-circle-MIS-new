import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { ROOT, compare, identities, fileHash } from './evidence.mjs';

try {
  const files = process.argv.slice(2);
  if (files.length !== 2 || files[0] === files[1]) throw Error('Provide exactly two distinct evidence files');
  const runId = process.env.GITHUB_RUN_ID || process.env.MC42_RUN_ID;
  const attempt = Number(process.env.GITHUB_RUN_ATTEMPT || process.env.MC42_RUN_ATTEMPT);
  if (!runId || !Number.isInteger(attempt) || attempt < 1) throw Error('Expected workflow run ID and attempt are required');
  const git = args => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
  const context = { runId, attempt, commit: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), lockfileSha256: fileHash('alat-uji/local-dev/package-lock.json'), identities: identities() };
  const records = files.map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
  const errors = compare(records, context);
  if (errors.length) throw Error(errors.join('; '));
  console.log('PASS matching Windows and Linux evidence for run', runId, 'attempt', attempt);
} catch (e) { console.error('FAIL comparison:', e.message); process.exitCode = 1; }
