import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { gunzipSync } from "node:zlib";
import { F, loadArtifact, scenario, tmpDir } from "../mcfitur34/lib.mjs";
import { sha256 } from "../../scripts/source-policy.mjs";

const baselinePath = process.argv[2];
assert.ok(baselinePath, "usage: node alat-uji/frontend/test-css-source-parity.mjs <baseline-worker>");
const baseline = fs.readFileSync(baselinePath);
assert.equal(sha256(baseline), "85aa7b56774e5df36d8b1a92e538427cca879db992ed4a2f8dbffac248e3a606");
const active = await loadArtifact();
const candidate = active.bytes;
const znPattern = /^  zn = \[\n(?:  "[A-Za-z0-9+/=]+",?\n)+\]\.join\(""\),\n/gm;
function declaration(bytes) {
  const matches = [...bytes.toString("utf8").matchAll(znPattern)];
  assert.equal(matches.length, 1, "expected exactly one zn declaration");
  return matches[0][0];
}
const originalZn = declaration(baseline);
const candidateZn = declaration(candidate);
assert.deepEqual(Buffer.from(candidate.toString("utf8").replace(candidateZn, () => originalZn)), baseline);
const baselineCss = gunzipSync(Buffer.from([...originalZn.matchAll(/"([A-Za-z0-9+/=]+)"/g)].map(match => match[1]).join(""), "base64"));
assert.equal(baselineCss.length, 118748);
assert.equal(sha256(baselineCss), "0ec96bd9cb72cee86ba3fd1175728e9970172f7663d730d09d16ef4246d22b37");
assert.deepEqual(fs.readFileSync(new URL("../../src/frontend/styles/app.css", import.meta.url)), baselineCss);
const baselineCopy = path.join(tmpDir(), "css-baseline.mjs");
fs.writeFileSync(baselineCopy, baseline);
const reference = await import(pathToFileURL(baselineCopy).href);
async function observe(mod) {
  const bodies = [];
  const instrumented = { default: {
    ...mod.default,
    async fetch(...args) {
      const response = await mod.default.fetch(...args);
      bodies.push(Buffer.from(await response.clone().arrayBuffer()));
      return response;
    },
  } };
  return scenario("CSS extraction HTTP parity", [], {}, async sc => {
    const cookie = await sc.as(F.KOOR);
    const routes = [
      ["/app.css"], ["/app.css?probe=1"], ["/"], ["/index.html"],
      ["/", cookie], ["/index.html", cookie], ["/app.js"], ["/sw.js"],
    ];
    const observations = [];
    for (const [route, session] of routes) {
      const response = await sc.call("GET", route, { cookie: session });
      const body = bodies.at(-1);
      assert.equal(response.status, 200, route);
      if (route.startsWith("/app.css")) {
        assert.deepEqual(body, baselineCss);
        assert.equal(response.headers.get("content-type"), "text/css; charset=utf-8");
        assert.equal(response.headers.get("cache-control"), "public, max-age=300");
      }
      observations.push({ route, headers: [...response.headers], status: response.status, body });
    }
    return observations;
  }, { mod: instrumented });
}
const before = await observe(reference);
const after = await observe(active.mod);
for (const result of [before, after]) assert.ok(result.ok, JSON.stringify(result.checks));
assert.deepEqual(after.observed, before.observed);
assert.deepEqual(after.metrics, before.metrics);
console.log("PASS: 8 offline requests match the independent baseline; Worker bytes outside zn are identical.");
