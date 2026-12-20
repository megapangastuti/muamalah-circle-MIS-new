import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, scenario, tmpDir } from "../mcfitur34/lib.mjs";

const baselineFile = process.argv[2];
assert.ok(baselineFile, "usage: node alat-uji/frontend/test-html-source-parity.mjs <baseline-worker>");
const baselineCopy = path.join(tmpDir(), "baseline.mjs");
fs.copyFileSync(baselineFile, baselineCopy);
const baseline = await import(pathToFileURL(baselineCopy).href);
const candidate = await loadArtifact();
const html = fs.readFileSync(new URL("../../src/frontend/index.html", import.meta.url), "utf8");

async function observe(mod) {
  return scenario("HTML shell and linked assets", [], {}, async (sc) => {
    const cookie = await sc.as(F.KOOR);
    const observations = [];
    for (const [route, session] of [
      ["/"], ["/index.html"], ["/", cookie], ["/index.html", cookie],
      ["/app.css"], ["/app.js"], ["/favicon.png"],
    ]) {
      const response = await sc.call("GET", route, { cookie: session });
      assert.equal(response.status, 200, route);
      if (route === "/" || route === "/index.html") {
        assert.equal(response.text, html, route);
        assert.equal(response.headers.get("content-type"), "text/html; charset=utf-8");
        assert.equal(response.headers.get("cache-control"), "no-cache");
      }
      observations.push({ route, status: response.status, headers: [...response.headers], body: response.text });
    }
    return observations;
  }, { mod });
}

const reference = await observe(baseline);
const actual = await observe(candidate.mod);
for (const result of [reference, actual]) assert.ok(result.ok, JSON.stringify(result.checks));
assert.deepEqual(actual.observed, reference.observed);
assert.deepEqual(actual.metrics, reference.metrics);
console.log("PASS HTML and linked assets: 7 baseline/candidate requests; identical status, headers, bodies and metrics");
console.log(actual.metrics);
