import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { assembleBuildFragment, discoverBuildInputs, provenanceRecord, validateProvenance } from "../source-policy.mjs";
import { buildInputDigest, buildInputPaths } from "../experiments/esbuild/candidate-evidence.mjs";

const htmlPath = "src/frontend/index.html";
const legacy = fileURLToPath(new URL("../../src/legacy/", import.meta.url));
const declared = discoverBuildInputs(legacy);

test("HTML source owns the Jn slot and packages deterministically without changing decoded bytes", () => {
  const html = declared.fragments.find(({ path }) => path === htmlPath);
  assert.equal(html.name, "09-asset-Jn-index-html.js");
  assert.equal(declared.fragments[8], html);
  const packed = assembleBuildFragment(html);
  assert.deepEqual(assembleBuildFragment(html), packed);
  const match = /^    "([A-Za-z0-9+/=]+)",$/m.exec(packed.toString());
  assert.ok(match);
  const gzip = Buffer.from(match[1], "base64");
  assert.deepEqual(gzip.subarray(0, 10), Buffer.from([31, 139, 8, 0, 0, 0, 0, 0, 2, 3]));
  assert.deepEqual(gunzipSync(gzip), html.bytes);
  assert.equal(buildInputPaths(declared).filter((entry) => entry === htmlPath).length, 1);
  assert.ok(!buildInputPaths(declared).includes("src/legacy/" + html.name));
});

test("changing only HTML invalidates provenance and missing HTML cannot fall back to a stale fragment", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "arch01b1-input-"));
  const fragments = path.join(root, "legacy");
  const frontend = path.join(root, "frontend");
  const manifest = path.join(fragments, "manifest.json");
  const input = path.join(frontend, "index.html");
  const stale = path.join(fragments, "09-asset-Jn-index-html.js");
  fs.mkdirSync(fragments);
  fs.mkdirSync(frontend);
  t.after(() => {
    for (const file of [manifest, input, stale]) fs.rmSync(file, { force: true });
    for (const dir of [frontend, fragments, root]) fs.rmdirSync(dir);
  });
  fs.writeFileSync(manifest, JSON.stringify({ format: "mcfitur-legacy-fragments/1", build: { fragments: [htmlPath] } }));
  fs.writeFileSync(stale, 'var Jn = "stale";');
  fs.writeFileSync(input, "<!doctype html>\n<p>A</p>\n");
  const before = discoverBuildInputs(fragments);
  const artifact = assembleBuildFragment(before.fragments[0]);
  const record = provenanceRecord(artifact, before.source);
  fs.writeFileSync(input, "<!doctype html>\n<p>B</p>\n");
  const after = discoverBuildInputs(fragments);
  assert.notEqual(before.source.fragmentsDigest, after.source.fragmentsDigest);
  const buildDigest = (discovered) => buildInputDigest(discovered, () => Buffer.from("unchanged tooling"));
  assert.notDeepEqual(buildDigest(before), buildDigest(after));
  assert.notDeepEqual(assembleBuildFragment(after.fragments[0]), artifact);
  assert.match(validateProvenance(record, artifact, after.source).join(" "), /stale artifact/);
  fs.unlinkSync(input);
  assert.throws(() => discoverBuildInputs(fragments), /src\/frontend\/index\.html: missing/);
});
