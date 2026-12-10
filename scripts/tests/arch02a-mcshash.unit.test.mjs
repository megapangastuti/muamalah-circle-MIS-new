import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../../src/legacy/35-mc8-hash.js', import.meta.url), 'utf8');
const mcSHash = vm.runInNewContext(`${source}\nmcSHash`);

// Values captured from the original function at baseline 7bf7ffa.
for (const [input, expected] of [
  ['', '45h'],
  ['hello', '2y0dev'],
  ['Muamalah Circle', '67jh2f'],
  ['سلام 🌙', '6df9at'],
]) {
  test(`matches baseline for ${JSON.stringify(input)}`, () => {
    assert.equal(mcSHash(input), expected);
    assert.equal(mcSHash(input), mcSHash(input));
  });
}
