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

// ---------- MOD-02B: characterization of the current read path (docs/MOD-02B-PUBLISHED-PROJECTS-CONTRACT.md) ----------
// Pins what /api/public/landing does today, before the ProjectCatalogReader / LandingCurationReader extraction (MOD-02C).
// The KV mock logs every call that reaches the raw binding (after the Worker's isolate read cache), keyed by a pseudonymous
// tag; only the Published Projects keys are named here, every other key is reported by its category.
const trackedKeys = ["landing_cache_v3", "lp_proj", "projidx", "proj:a", "proj:b"];
const keyNames = new Map(trackedKeys.map((key) => [F.tag(key), key]));
const kvLog = (sc, from) => sc.kv.stats.log.slice(from).map(({ op, key, cat, ok }) => `${op}:${keyNames.get(key) || cat}${ok ? "" : "!"}`);
const tracked = (entries) => entries.filter((entry) => trackedKeys.includes(entry.replace(/^\w+:|!$/g, "")));
const pair = () => projectSeed([publicProject("a"), publicProject("b")]);
// requests that only read per-request configuration before the landing cache is consulted (not Published Projects data)
const configReads = ["get:kendali_db", "get:admin_div", "get:admin_remind"];

const coldIsolate = await reload("mod02b-cold"), snapshotIsolate = await reload("mod02b-snapshot");
await check("MOD-02B cold build, memory hit and KV snapshot hit: exact KV operations", { ...pair(), lp_proj: { items: [] } }, async (sc) => {
  const notion0 = sc.net.n.notion || 0, fetch0 = sc.counters.fetch;
  let mark = sc.kv.stats.log.length;
  const cold = await landing(sc, {}, coldIsolate);
  const coldLog = kvLog(sc, mark);
  assert.deepEqual(cold.projects.map(({ id }) => id), ["a", "b"]);
  // verified: three sections read the project catalog (agenda, statistics, projection); projidx and proj:* are strict keys,
  // so the isolate read cache never answers them. lp_proj is read by programs (ys) and again by mc26Proj; the second
  // logical read is answered by the isolate read cache (30 s), so only one get reaches KV.
  assert.deepEqual(tracked(coldLog), [
    "get:landing_cache_v3",
    "get:projidx", "get:proj:a", "get:proj:b",
    "get:projidx", "get:proj:a", "get:proj:b",
    "get:lp_proj",
    "get:projidx", "get:proj:a", "get:proj:b",
    "put:landing_cache_v3",
  ]);
  assert.deepEqual(coldLog, [...configReads, "get:landing_cache_v3", "get:landing_cfg",
    "get:projidx", "get:proj:a", "get:proj:b", "get:projidx", "get:proj:a", "get:proj:b",
    "get:lp_proj", "get:photos", "get:projidx", "get:proj:a", "get:proj:b", "put:landing_cache_v3"], "whole cold build: 16 gets, 1 put");
  assert.equal(coldLog.filter((entry) => entry.startsWith("delete:") || entry.startsWith("list:")).length, 0);
  const coldNotion = (sc.net.n.notion || 0) - notion0;
  assert.equal(coldNotion, 8, "cold build Notion requests (agenda, statistics, team sections; none for the project list)");

  mark = sc.kv.stats.log.length;
  await landing(sc, {}, coldIsolate);
  assert.deepEqual(kvLog(sc, mark), [], "memory hit (same isolate, < 60 s): no KV operation at all");

  mark = sc.kv.stats.log.length;
  const fromSnapshot = await landing(sc, { env: F.newEnv(sc.kv) }, snapshotIsolate);
  assert.deepEqual(fromSnapshot.projects, cold.projects);
  assert.deepEqual(kvLog(sc, mark), [...configReads, "get:landing_cache_v3"], "KV snapshot hit: no project or curation read");
  assert.equal((sc.net.n.notion || 0) - notion0, coldNotion, "memory and snapshot hits make no Notion request");
  return { coldGets: coldLog.filter((entry) => entry.startsWith("get:")).length, coldPuts: 1, coldNotion, coldFetch: sc.counters.fetch - fetch0 };
});

const emptyIsolate = await reload("mod02b-empty");
await check("MOD-02B empty catalog: index read, no row read, snapshot still written", { projidx: [], lp_proj: { items: [] } }, async (sc) => {
  const mark = sc.kv.stats.log.length;
  const data = await landing(sc, {}, emptyIsolate);
  assert.deepEqual(data.projects, []);
  assert.deepEqual(tracked(kvLog(sc, mark)), ["get:landing_cache_v3", "get:projidx", "get:projidx", "get:lp_proj", "get:projidx", "put:landing_cache_v3"]);
});

const rowIsolate = await reload("mod02b-row-fault");
await check("MOD-02B tolerant row read: a failing proj:<id> get drops only that project", pair(), async (sc) => {
  const mark = sc.kv.stats.log.length;
  const data = await landing(sc, {}, rowIsolate);
  assert.deepEqual(data.projects.map(({ id }) => id), ["a"]);
  assert.ok(tracked(kvLog(sc, mark)).includes("get:proj:b!"), "the failed read is attempted, then treated as missing");
}, { kvOpts: { faults: { get: (key) => key === "proj:b" } } });

// Recorded defect D-1 (current behaviour, NOT a requirement): a failed catalog index read is indistinguishable from an
// empty catalog, and the resulting landing (projects: []) is stored as the shared KV snapshot, so other isolates serve
// the empty list after the fault has cleared. Changing this is a behaviour change that needs separate approval; this
// assertion is expected to change together with that fix.
let indexFault = true;
const faultIsolate = await reload("mod02b-index-fault"), afterIsolate = await reload("mod02b-after-fault");
await check("MOD-02B recorded defect D-1: index read failure is cached as an empty project list", pair(), async (sc) => {
  let mark = sc.kv.stats.log.length;
  const failed = await landing(sc, {}, faultIsolate);
  assert.deepEqual(failed.projects, []);
  assert.deepEqual(tracked(kvLog(sc, mark)), ["get:landing_cache_v3", "get:projidx!", "get:projidx!", "get:lp_proj", "get:projidx!", "put:landing_cache_v3"]);
  indexFault = false;
  mark = sc.kv.stats.log.length;
  const after = await landing(sc, { env: F.newEnv(sc.kv) }, afterIsolate);
  assert.deepEqual(after.projects, [], "the empty snapshot is served after the fault cleared");
  assert.deepEqual(kvLog(sc, mark), [...configReads, "get:landing_cache_v3"]);
  return { defect: "D-1" };
}, { kvOpts: { faults: { get: (key) => indexFault && key === "projidx" } } });

// WIB date boundary through the public route: todayWib = UTC + 7 h, compared with the first 10 characters of start.
for (const [at, expected] of [["2027-03-01T16:59:59.000Z", "segera"], ["2027-03-01T17:00:00.000Z", "berjalan"]]) {
  const isolate = await reload("mod02b-wib-" + expected);
  await check("MOD-02B WIB boundary " + at, projectSeed([publicProject("wib", { start: "2027-03-02T09:00:00+07:00" })]), async (sc) => {
    F.resetRuntime(at);
    const data = await landing(sc, {}, isolate);
    assert.deepEqual(data.projects.map(({ id, status, start }) => ({ id, status, start })), [{ id: "wib", status: expected, start: "2027-03-02" }]);
  });
}
