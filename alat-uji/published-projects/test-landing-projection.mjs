import assert from "node:assert/strict";
import { F, loadArtifact, scenario } from "../mcfitur34/lib.mjs";

const { mod, reload } = await loadArtifact();
const mockFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const url = new URL(input.url || String(input));
  return url.hostname === "www.youtube.com" ? Promise.resolve(new Response(null, { status: 404 })) : mockFetch(input, init);
};
const publicRoute = "/api/public/landing";
const projectFields = ["end", "icon", "id", "jenis", "link", "recruit", "start", "status", "team", "text", "title"];
const programFields = ["date", "fromProject", "icon", "link", "status", "text", "title"];
const publicProject = (id, values = {}) => ({ id, name: "Project " + id, members: [], ...values });
const projectSeed = (projects) => Object.fromEntries([
  ["projidx", projects.map(({ id }) => id)],
  ...projects.map((project) => ["proj:" + project.id, project]),
]);
const program = (id, values = {}) => ({ key: id, title: "Program " + id, show: true, ...values });
async function landing(sc, opts, isolate) {
  const response = await sc.call("GET", publicRoute, opts, isolate);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "public, max-age=60");
  assert.match(response.headers.get("content-type"), /^application\/json\b/i);
  assert.ok(Array.isArray(response.json.projects), "landing exposes the project list");
  assert.ok(Array.isArray(response.json.programs), "landing exposes the program list");
  return response.json;
}
async function check(name, seed, body, options) {
  const result = await scenario(name, [], seed, body, { mod, ...options });
  for (const assertion of result.checks) {
    if (!assertion.ok) console.error(assertion.label, assertion.info);
  }
  assert.equal(result.ok, true, name);
  console.log(JSON.stringify({ name, ...result.observed }));
}

const projects = [
  publicProject("old", { vol: true, start: "2026-01-02", members: [{ name: "Fixture Person" }], notes: "private fixture" }),
  publicProject("current", { jenis: "relawan", start: "2026-02-02", recruit: false }),
  publicProject("upcoming", { lpStatus: "segera", start: "2027-03-01" }),
  publicProject("finished", { jenis: "relawan", status: "Selesai", recruit: true }),
  publicProject("hidden", { lpShow: false }),
  publicProject("cancelled", { status: "Batal" }),
  publicProject("archived", { status: "Arsip" }),
  publicProject("deleted", { deletedAt: "2026-01-01" }),
  publicProject("untitled", { name: "" }),
];
await check("projection and curation", {
  ...projectSeed(projects), lp_proj: { items: [
    program("id1", { order: 1, date: "2027-03-15", status: "segera" }),
    program("id2", { order: 0, date: "2027-03-18", status: "selesai" }),
    program("id3", { order: 1, date: "2027-03-14", link: "mailto:fixture@example.test" }),
    program("hidden", { order: -1, show: false }),
    { key: "web:old", show: false, title: "Selected title", text: "Selected description", link: "https://public.example.test/" },
  ] },
}, async (sc) => {
  const data = await landing(sc);
  assert.deepEqual(data.projects.map(({ id }) => id), ["current", "old", "upcoming", "finished"]);
  for (const item of data.projects) assert.deepEqual(Object.keys(item).sort(), projectFields);
  assert.deepEqual(data.projects[1], {
    id: "old", title: "Selected title", text: "Selected description", icon: "\u{1F64B}", status: "berjalan",
    jenis: "relawan", start: "2026-01-02", end: "", link: "https://public.example.test/", recruit: true, team: 1,
  });
  assert.equal(data.projects[0].recruit, false);
  assert.equal(data.projects[3].recruit, false);
  const curated = data.programs.filter(({ fromProject }) => fromProject);
  assert.deepEqual(curated.map(({ title }) => title), ["Program id2", "Program id3", "Program id1"]);
  assert.equal(curated[0].status, "berjalan");
  assert.equal(curated[1].link, "");
  for (const item of curated) assert.deepEqual(Object.keys(item).sort(), programFields);
  return { projected: data.projects.length, curated: curated.length };
});

const many = Array.from({ length: 44 }, (_, index) => publicProject("p" + index, {
  start: "2026-01-" + String(1 + Math.floor(index / 2)).padStart(2, "0"),
}));
await check("bounded and stable ordering", {
  ...projectSeed(many), lp_proj: { items: Array.from({ length: 16 }, (_, index) => program("p" + index, { order: 15 - index })) },
}, async (sc) => {
  const data = await landing(sc);
  assert.deepEqual(data.projects.map(({ id }) => id), Array.from({ length: 20 }, (_, rank) => [(21 - rank) * 2, (21 - rank) * 2 + 1]).flat().map((index) => "p" + index));
  assert.deepEqual(data.programs.filter(({ fromProject }) => fromProject).map(({ title }) => title),
    Array.from({ length: 12 }, (_, index) => "Program p" + (15 - index)));
  return { projects: 40, curated: 12 };
});

for (const [name, seed, fault] of [
  ["empty", { projidx: [], lp_proj: { items: [] } }],
  ["missing", {}],
  ["malformed", { projidx: "{", lp_proj: "{" }],
  ["unavailable index", { projidx: ["gone"] }, (key) => key === "projidx" || key === "lp_proj"],
]) {
  await check(name, seed, async (sc) => {
    const data = await landing(sc);
    assert.deepEqual(data.projects, []);
    assert.ok(data.programs.length > 0 && data.programs.every(({ fromProject }) => !fromProject), "default programs remain available");
  }, fault ? { kvOpts: { faults: { get: fault } } } : undefined);
}

await check("skips missing project rows", {
  ...projectSeed([publicProject("existing")]), projidx: ["gone", "existing", "malformed"], "proj:malformed": "{",
}, async (sc) => {
  const data = await landing(sc);
  assert.deepEqual(data.projects.map(({ id }) => id), ["existing"]);
});

const independent = await reload("landing-cache-kv-hit");
await check("cache and invalidation through program settings", {
  ...projectSeed([publicProject("example")]), lp_proj: { items: [program("first")] },
}, async (sc) => {
  const count = (key) => sc.kv.stats.keyGets.get(key) || 0;
  const saved = () => sc.kv.stats.keyPuts.get("landing_cache_v3") || 0;
  const beforeNotion = sc.net.n.notion || 0;
  const cold = await landing(sc);
  const coldNotion = (sc.net.n.notion || 0) - beforeNotion;
  assert.ok(cold.programs.some(({ title }) => title === "Program first"));
  const coldProjectReads = count("proj:example");
  assert.equal(coldProjectReads, 3, "landing reads the project for agenda, statistics and projection");
  assert.equal(saved(), 1);
  assert.deepEqual(await landing(sc), cold);
  assert.equal(count("proj:example"), coldProjectReads, "memory hit skips project storage");
  assert.equal(count("landing_cache_v3"), 1, "memory hit skips landing KV snapshot");
  assert.equal(sc.net.n.notion || 0, beforeNotion + coldNotion, "memory hit skips Notion");
  assert.deepEqual(await landing(sc, { env: F.newEnv(sc.kv) }, independent), cold);
  assert.equal(count("landing_cache_v3"), 2, "cold isolate reads saved KV snapshot");
  assert.equal(count("proj:example"), coldProjectReads, "KV snapshot skips project storage");
  assert.equal(sc.net.n.notion || 0, beforeNotion + coldNotion, "KV snapshot skips Notion");
  F.advance(60_000);
  assert.deepEqual(await landing(sc), cold);
  assert.equal(count("landing_cache_v3"), 3, "expired memory cache refreshes from KV");
  assert.equal(count("proj:example"), coldProjectReads, "an available snapshot avoids rebuilding after memory expiry");

  const save = await sc.call("PUT", "/api/lpproj", {
    cookie: await sc.as(F.KOOR), body: { items: [program("second", { date: "2027-01-01" })] },
  });
  assert.equal(save.status, 200);
  assert.equal(sc.kv.stats.ops.delete.ok, 1, "settings change invalidates the KV snapshot");
  const refreshed = await landing(sc);
  assert.ok(refreshed.programs.some(({ title }) => title === "Program second"));
  assert.ok(!refreshed.programs.some(({ title }) => title === "Program first"));
  assert.equal(count("proj:example"), coldProjectReads * 2, "invalidation rebuilds projection");
  assert.equal(saved(), 2, "new landing snapshot stored");
  return { coldNotion, projectReads: count("proj:example"), snapshotReads: count("landing_cache_v3"), snapshotWrites: saved() };
});
