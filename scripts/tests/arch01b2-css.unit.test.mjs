import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { crc32, gunzipSync } from "node:zlib";
import { assembleBuildFragment, discoverBuildInputs, provenanceRecord, validateProvenance } from "../source-policy.mjs";

const cssPath = "src/frontend/styles/app.css";
const slot = "10-asset-zn-css.js";

test("CSS assembly preserves source bytes and uses deterministic legacy serialization", () => {
  const input = discoverBuildInputs("src/legacy").fragments.find(fragment => fragment.name === slot);
  assert.equal(input.path, cssPath);
  const declaration = assembleBuildFragment(input);
  assert.deepEqual(assembleBuildFragment(input), declaration);
  const lines = declaration.toString("utf8").split("\n");
  assert.equal(lines.shift(), "  zn = [");
  assert.equal(lines.pop(), "");
  assert.equal(lines.pop(), '].join(""),');
  const chunks = lines.map((line, index) => {
    const last = index === lines.length - 1;
    const match = line.match(last ? /^  "([A-Za-z0-9+/=]{1,2000})"$/ : /^  "([A-Za-z0-9+/=]{2000})",$/);
    assert.ok(match);
    return match[1];
  });
  const gzip = Buffer.from(chunks.join(""), "base64");
  assert.equal(gzip.subarray(0, 10).toString("hex"), "1f8b08000000000002ff");
  assert.equal(gzip.readUInt32LE(gzip.length - 8), crc32(input.bytes));
  assert.equal(gzip.readUInt32LE(gzip.length - 4), input.bytes.length);
  assert.deepEqual(gunzipSync(gzip), input.bytes);
});

test("CSS discovery rejects invalid inputs and invalidates provenance on edit", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "arch01b2-"));
  try {
    const legacy = path.join(root, "src/legacy");
    const css = path.join(root, cssPath);
    fs.mkdirSync(legacy, { recursive: true });
    fs.mkdirSync(path.dirname(css), { recursive: true });
    const manifestPath = path.join(legacy, "manifest.json");
    const manifest = JSON.parse(fs.readFileSync("src/legacy/manifest.json"));
    function setInputs(fragments) {
      fs.writeFileSync(manifestPath, JSON.stringify({ ...manifest, build: { fragments } }));
    }
    setInputs([cssPath]);
    assert.throws(() => discoverBuildInputs(legacy), /app\.css: missing/);
    for (const bytes of [Buffer.alloc(0), Buffer.from([0xff])]) {
      fs.writeFileSync(css, bytes);
      assert.throws(() => discoverBuildInputs(legacy), /non-empty UTF-8/);
    }
    fs.writeFileSync(css, "a { color: red; }\n");
    const first = discoverBuildInputs(legacy);
    const artifact = assembleBuildFragment(first.fragments[0]);
    const provenance = provenanceRecord(artifact, first.source);
    assert.deepEqual(validateProvenance(provenance, artifact, first.source), []);
    fs.writeFileSync(css, "a { color: red; } ");
    const second = discoverBuildInputs(legacy);
    assert.equal(first.source.manifestSha256, second.source.manifestSha256);
    assert.notEqual(first.source.fragmentsDigest, second.source.fragmentsDigest);
    assert.ok(validateProvenance(provenance, artifact, second.source).length > 0);
    setInputs([cssPath, slot]);
    assert.throws(() => discoverBuildInputs(legacy), /duplicate entry/);
    setInputs(["../frontend/styles/app.css"]);
    assert.throws(() => discoverBuildInputs(legacy), /unsafe or invalid path/);
  } finally {
    fs.rmSync(root, { recursive: true });
  }
});
