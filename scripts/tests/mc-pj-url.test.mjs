import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export async function testMcPjUrl() {
  const { mcPjU } = await import(pathToFileURL(path.join(root, "src/features/projects/domain/mc-pj-url.mjs")));
  const snapshot = fs.readFileSync(path.join(root, "worker-v2-MCFITUR-31.js"), "utf8");
  const start = snapshot.indexOf("function mcPjU(u) {\n"), end = snapshot.indexOf("function mcPjL(h, t) {", start);
  assert.ok(start >= 0 && end > start);
  const original = snapshot.slice(start, end);
  const historical = vm.runInNewContext(original + "\nmcPjU");
  const cases = [
    [undefined, ""], [null, ""], [false, ""], [0, ""], ["  ", ""],
    [" https://example.com/a ", "https://example.com/a"], ["HTTP://example.com", "HTTP://example.com"],
    ["example.com/a", "https://example.com/a"], ["//example.com/a", "https://example.com/a"],
    ["ftp://example.com", ""], ["https://localhost", ""], [true, ""], [42, ""],
    [{ toString: () => "example.com" }, "https://example.com"],
    ["mailto:user@example.com", "https://mailto:user@example.com"],
  ];
  for (const n of [799, 800, 801]) { const value = "https://example.com/" + "a".repeat(n - 20); cases.push([value, value.slice(0, 800)]); }
  for (const [value, expected] of cases) { assert.equal(mcPjU(value), expected); assert.equal(mcPjU(value), historical(value)); }
  const bad = { toString() { throw new Error("conversion"); } };
  assert.throws(() => mcPjU(bad), /conversion/); assert.throws(() => historical(bad), /conversion/);
  const legacy = fs.readFileSync(path.join(root, "src/legacy/15-mcpj-project-helpers.js"), "utf8");
  const fn = legacy.slice(0, legacy.indexOf("function mcPjAsg"));
  const link = vm.runInNewContext(fn + "\nmcPjL", { mcPjU, nt: () => "id", Ra: () => "time" });
  assert.equal(link({ url: "example.com" }, {}).url, "https://example.com");
  assert.equal(link({ url: "ftp://example.com" }, {}), null);
  const projectHandler = fs.readFileSync(path.join(root, "src/legacy/18-legacy-os.js"), "utf8");
  const validator = projectHandler.match(/U2 = \(v\) => \{[\s\S]*?\n      \};/);
  assert.ok(validator);
  const normalize = vm.runInNewContext("let " + validator[0] + " U2", { mcPjU, r: { bad: (message) => { throw new Error(message); } } });
  assert.equal(normalize(" example.com "), "https://example.com");
  assert.equal(normalize(" "), "");
  assert.throws(() => normalize("ftp://example.com"), /Link tidak valid/);
  const dashboard = fs.readFileSync(path.join(root, "src/legacy/26-legacy-Ss.js"), "utf8");
  const expression = dashboard.match(/url: (mcPjU\(s0\.pubUrl\) \|\| ""),/);
  assert.ok(expression);
  assert.equal(vm.runInNewContext(expression[1], { mcPjU, s0: { pubUrl: "example.com" } }), "https://example.com");
  assert.equal(vm.runInNewContext(expression[1], { mcPjU, s0: { pubUrl: "ftp://example.com" } }), "");
  const P = await import(pathToFileURL(path.join(root, "scripts/source-policy.mjs")));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mc-pj-url-"));
  try {
    fs.cpSync(path.join(root, "src"), path.join(dir, "src"), { recursive: true });
    fs.cpSync(path.join(root, "scripts"), path.join(dir, "scripts"), { recursive: true });
    const legacyDir = path.join(dir, "src/legacy"), manifestFile = path.join(legacyDir, "manifest.json");
    const originalManifest = JSON.parse(fs.readFileSync(manifestFile));
    const identity = P.sourceIdentity(legacyDir);
    assert.equal(identity.module.emittedSha256, "a0fc5c2412eba3e0474a003c420c250fa06065f5a89b27bba6a2dff60d127d8f");
    const build = (name) => spawnSync(process.execPath, [path.join(dir, "scripts/build.mjs"), "--out", path.join(dir, name)], { encoding: "utf8" });
    assert.equal(build("one.js").status, 0); assert.equal(build("two.js").status, 0);
    const output = fs.readFileSync(path.join(dir, "one.js"));
    assert.equal(P.sha256(output), "2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e");
    assert.equal(output.length, 1373610); assert.ok(output.equals(fs.readFileSync(path.join(dir, "two.js"))));
    const record = JSON.parse(fs.readFileSync(path.join(dir, "one.js.provenance.json")));
    assert.deepEqual(P.validateProvenance(record, output, identity), []);
    assert.deepEqual(record, JSON.parse(fs.readFileSync(path.join(dir, "two.js.provenance.json"))));
    const altered = structuredClone(record); altered.source.module.emittedBytes++;
    assert.ok(P.validateProvenance(altered, output, identity).length);
    fs.appendFileSync(path.join(dir, "scripts/build.mjs"), "\n// fixture change\n");
    assert.notEqual(P.sourceIdentity(legacyDir).fragmentsDigest, identity.fragmentsDigest);
    assert.ok(P.validateProvenance(record, output, P.sourceIdentity(legacyDir)).length);
    const mutate = (fn) => { const m = structuredClone(originalManifest); fn(m); fs.writeFileSync(manifestFile, JSON.stringify(m)); assert.throws(() => P.sourceIdentity(legacyDir)); assert.notEqual(build("invalid.js").status, 0); };
    mutate((m) => m.build.fragments.splice(1, 0, "@mc-pj-url-v1"));
    mutate((m) => { m.build.fragments[m.build.fragments.indexOf("@mc-pj-url-v1")] = "../bad.js"; });
    mutate((m) => { const i = m.build.fragments.indexOf("@mc-pj-url-v1"); [m.build.fragments[i], m.build.fragments[i + 1]] = [m.build.fragments[i + 1], m.build.fragments[i]]; });
    mutate((m) => { m.build.moduleBridge = "bad"; });
    fs.writeFileSync(manifestFile, JSON.stringify(originalManifest));
    const moduleFile = path.join(dir, "src/features/projects/domain/mc-pj-url.mjs");
    fs.appendFileSync(moduleFile, "\nexport const extra = 1;\n"); assert.throws(() => P.sourceIdentity(legacyDir));
    fs.rmSync(moduleFile); assert.throws(() => P.sourceIdentity(legacyDir));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await testMcPjUrl();
  console.log("mcPjU characterization and bridge checks passed");
}
