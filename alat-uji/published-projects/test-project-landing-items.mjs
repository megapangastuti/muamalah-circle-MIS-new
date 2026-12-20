import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, scenario, tmpDir } from "../mcfitur34/lib.mjs";
import { projectLandingItems as projectItems } from "../../src/legacy/24-published-projects-projection.js";

const projectLandingItems = (projects, overrides, todayWib) => projectItems(projects, overrides, todayWib, {
  fe: (value, limit) => String(value ?? "").trim().slice(0, limit),
  mc24Pub: (item) => item.jenis === "relawan" || (!item.jenis && item.vol === true),
});
const fields = ["end", "icon", "id", "jenis", "link", "recruit", "start", "status", "team", "text", "title"];
const project = (id, values = {}) => ({ id, name: "Project " + id, ...values });
const day = "2027-01-02";

const projects = Object.freeze([
  Object.freeze(project("today", { start: "2027-01-02T11:00:00+07:00", jenis: "relawan" })),
  Object.freeze(project("legacy", { vol: true, goal: "Fallback", members: Object.freeze([{ name: "Fixture" }]), fixtureLocalNote: "omitted" })),
  Object.freeze(project("next", { start: "2027-01-03" })),
  Object.freeze(project("ended", { status: "Selesai", jenis: "relawan" })),
  Object.freeze(project("hidden", { lpShow: false })),
  Object.freeze(project("archived", { status: "Diarsipkan" })),
  Object.freeze(project("removed", { deletedAt: day })),
  null,
]);
const overrides = Object.freeze([
  Object.freeze({ key: "web:legacy", title: "Selected title", text: "Selected text", link: "https://public.example.test/" }),
  Object.freeze({ key: "web:legacy", title: "Duplicate override", link: "https://unused.example.test/" }),
  Object.freeze({ key: "web:today", title: "", link: "mailto:ignored@example.test" }),
]);

const before = JSON.stringify([projects, overrides]);
const rows = projectLandingItems(projects, overrides, day);
assert.equal(JSON.stringify([projects, overrides]), before, "projection does not mutate caller input");
assert.deepEqual(rows.map(({ id }) => id), ["today", "legacy", "next", "ended"]);
assert.deepEqual(rows.map(({ status }) => status), ["berjalan", "berjalan", "segera", "selesai"]);
assert.deepEqual(rows.map(({ recruit }) => recruit), [true, true, false, false]);
assert.deepEqual(rows[1], {
  id: "legacy", title: "Selected title", text: "Selected text", icon: "\u{1F64B}", status: "berjalan",
  jenis: "relawan", start: "", end: "", link: "https://public.example.test/", recruit: true, team: 1,
});
assert.equal(rows[0].title, "Project today");
assert.equal(rows[0].link, "");
assert.equal(projectLandingItems(projects, overrides, "2027-01-01").find(({ id }) => id === "today").status, "segera");
assert.deepEqual(projectLandingItems([], [], day), []);
const tied = Array.from({ length: 43 }, (_, index) => project(String(index), { start: day }));
assert.deepEqual(projectLandingItems(tied, [], day).map(({ id }) => id), tied.slice(0, 40).map(({ id }) => id));
for (const row of rows) assert.deepEqual(Object.keys(row).sort(), fields);
console.log("PASS pure projection: historical records, eligibility, overrides, defaults, WIB boundary, caps, ties, allowlist and inputs");

if (process.argv[2]) {
  const artifact = await loadArtifact();
  const baselineCopy = path.join(tmpDir(), "baseline.mjs");
  fs.copyFileSync(process.argv[2], baselineCopy);
  const baseline = await import(pathToFileURL(baselineCopy).href);
  const mockFetch = globalThis.fetch;
  globalThis.fetch = (input, init) => {
    const url = new URL(input.url || String(input));
    return url.hostname === "www.youtube.com" ? Promise.resolve(new Response(null, { status: 404 })) : mockFetch(input, init);
  };

  const cases = [
    ["curated and historical", {
      projidx: projects.filter(Boolean).map(({ id }) => id),
      ...Object.fromEntries(projects.filter(Boolean).map((item) => ["proj:" + item.id, item])),
      lp_proj: { items: overrides },
    }],
    ["missing and malformed", { projidx: ["absent", "corrupt"], "proj:corrupt": "{", lp_proj: "{" }],
    ["empty", { projidx: [], lp_proj: { items: [] } }],
  ];
  for (const [index, [name, seed]] of cases.entries()) {
    const measure = (mod) => scenario(name, [], seed, async (sc) => {
      F.resetRuntime(new Date(Date.UTC(2027, 0, 1 + index * 7, 17)).toISOString());
      const observe = async (method, route, opts) => {
        const response = await sc.call(method, route, opts);
        return { status: response.status, body: response.json, cache: response.headers.get("cache-control") };
      };
      const cold = await observe("GET", "/api/public/landing");
      const warm = await observe("GET", "/api/public/landing");
      const write = await observe("PUT", "/api/lpproj", {
        cookie: await sc.as(F.KOOR), body: { items: [{ key: "fixture", title: "Curated fixture", show: true }] },
      });
      const refreshed = await observe("GET", "/api/public/landing");
      assert.equal(cold.status, 200);
      assert.equal(write.status, 200);
      assert.equal(refreshed.status, 200);
      return { cold, warm, write, refreshed };
    }, { mod });

    const reference = await measure(baseline);
    const candidate = await measure(artifact.mod);
    for (const result of [reference, candidate]) {
      assert.ok(result.ok, JSON.stringify(result.checks.filter(({ ok }) => !ok)));
    }
    assert.deepEqual(candidate.observed, reference.observed, name + " HTTP status, fields, values, ordering and cache");
    assert.deepEqual(candidate.metrics, reference.metrics, name + " resource equivalence");
    const { fetch, kvReads, kvWrites, kvDeletes, notion } = candidate.metrics;
    console.log("PASS baseline parity", name, { fetch, kvReads, kvWrites, kvDeletes, notion });
  }
}
