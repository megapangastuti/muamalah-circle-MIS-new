// REL-01 offline candidate. Requires a previously built artifact; never uses production.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, instrument, tmpDir, scenario, warmup, members, projSeed } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod, people = members(5), recipient = people[2];
const key = "notif:" + recipient.email, route = "#/kerja";
await warmup(mod);
let failures = 0, scenarios = 0;
const results = [];
const item = (id, read = false) => ({ id, read, link: route, title: "fixture" });
const seed = (value) => projSeed(people, value === undefined ? {} : { [key]: value });
const endpoints = [
  ["read", "/api/notif/read", { ids: ["one"] }, { all: true }],
  ["seen", "/api/mc19/seen", { route }, { route }],
];
const count = (sc, op) => sc.kv.stats.log.filter((x) => x.op === op && x.cat === "notif:*").length;
const run = async (id, data, body, opts = {}) => {
  const r = await scenario(id, people, data, body, { mod, kvOpts: opts });
  scenarios++;
  results.push({ id, ok: r.ok });
  for (const c of r.checks) if (!c.ok) { failures++; console.error("FAIL", id, c.label, c.info); }
};
for (const [name, endpoint, one, all] of endpoints) {
  const invoke = async (sc, body = one) => sc.call("POST", endpoint, { cookie: await sc.as(recipient), body });
  for (const [label, value, body, changed] of [
    ["one", [item("one"), { ...item("other"), link: "#/lain" }], one, 1],
    ["all", [item("one"), item("two")], all, name === "read" ? 2 : 2],
    ["missing", undefined, one, 0],
    ["empty", [], one, 0],
    ["already", [item("one", true)], one, 0],
    ["absent-id", [item("other")], name === "read" ? one : { route: "#/tidak-ada" }, 0],
  ]) {
    await run(name + "-" + label, seed(value), async (sc, ck) => {
      const ttl = [], original = sc.kv.put.bind(sc.kv);
      sc.kv.put = async (k, v, options) => { if (k === key) ttl.push(options?.expirationTtl); return original(k, v, options); };
      const response = await invoke(sc, body);
      ck(response.status === 200 && response.json.ok === true, "valid request succeeds");
      const saved = sc.kv.json(key) || [];
      ck(saved.filter((x) => x.read).length === (label === "already" ? 1 : changed), "expected read state");
      ck(count(sc, "get") === 1, "one underlying notification read for cold cache");
      ck(count(sc, "put") === (changed ? 1 : 0), "at most one write; no writes for no-op");
      ck(!changed || ttl.length === 1 && ttl[0] === 60 * 86400, "TTL preserved");
    });
  }
  for (const [label, raw, fault, expected] of [
    ["read-rejected", [item("one")], { get: (k) => k === key }, 503],
    ["malformed", "{broken", {}, 500],
    ["non-array", { wrong: true }, {}, 500],
    ["put-rejected", [item("one")], { put: (k) => k === key }, 503],
  ]) {
    await run(name + "-" + label, seed(raw), async (sc, ck) => {
      const before = sc.kv.store.get(key), r = await invoke(sc);
      ck(r.status === expected && r.json.ok !== true, "failure is reported");
      ck(sc.kv.store.get(key) === before, "bytes unchanged in this explicit rejection fixture");
      ck(label === "put-rejected" || count(sc, "put") === 0, "failed or invalid read never writes");
      ck(!JSON.stringify(r.json).includes(key) && !JSON.stringify(r.json).includes(recipient.email), "no private key or email in response");
    }, { faults: fault });
  }
  await run(name + "-ambiguous-put", seed([item("one")]), async (sc, ck) => {
    const original = sc.kv.put.bind(sc.kv);
    sc.kv.put = async (k, value, options) => { await original(k, value, options); if (k === key) throw Error("synthetic timeout"); };
    const r = await invoke(sc);
    ck(r.status === 503 && r.json.ok !== true, "ambiguous write is not reported successful");
    ck(sc.kv.json(key)[0].read === true, "fixture persisted before rejecting");
    ck(!/tidak ada perubahan|tidak tersimpan/i.test(JSON.stringify(r.json)), "response does not claim no persistence");
  });
  await run(name + "-unauthenticated", seed([item("one")]), async (sc, ck) => {
    const r = await sc.call("POST", endpoint, { body: one });
    ck(r.status === 401 && count(sc, "put") === 0, "authentication retained");
  });
  await run(name + "-recipient-isolation",
    projSeed(people, { [key]: [item("one")], ["notif:" + people[3].email]: [item("one")] }), async (sc, ck) => {
      const otherKey = "notif:" + people[3].email, before = sc.kv.store.get(otherKey);
      const r = await invoke(sc);
      ck(r.status === 200 && sc.kv.store.get(otherKey) === before, "operation only affects authenticated recipient");
    });
}
// Optional characterization: a fixed result does not fail correctness.
if (process.argv.includes("--characterize")) {
const otherMod = await artifact.reload("rel01-race");
let arrived = 0, release;
const gate = new Promise((resolve) => { release = resolve; });
const hooks = { async afterGet(k) { if (k !== key || arrived >= 2) return; if (++arrived === 2) release(); await Promise.race([gate, F.realSleep(3000)]); } };
const characterization = await scenario("fanout-vs-read-characterization", people, seed([item("one")]), async (sc, ck) => {
  const envB = F.newEnv(sc.kv);
  const [read, post] = await Promise.all([
    F.call(mod, sc.env, "POST", "/api/notif/read", { cookie: await F.sessionCookie(recipient), body: { all: true }, counters: sc.counters }),
    F.call(otherMod, envB, "POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(people[0]), body: { text: "synthetic race" }, counters: sc.counters }),
  ]);
  const current = sc.kv.json(key) || [];
  ck(arrived === 2 && read.status === 200 && post.status === 200, "both requests read before writing and report success");
  return { preserved: current.some((x) => x.id === "one" && x.read) && current.some((x) => x.id !== "one") };
}, { mod, kvOpts: { hooks } });
const classification = !characterization.ok ? "NOT VERIFIED" : characterization.observed?.preserved ? "RESOLVED IN TESTED INTERLEAVING" : "REPRODUCED";
console.log(JSON.stringify({ characterization: "fanout-vs-read", classification, artifactSha256: artifact.meta.sha256 }));
}
// Missing binding is tested directly because normal authentication itself requires configuration.
const { buffer } = instrument(artifact.bytes, ["mcRelNotifRead"], { mcRelNotifRead: "async function mcRelNotifRead(env, key) {" });
const instrumentedPath = path.join(tmpDir(), "rel01-instrumented.mjs");
fs.writeFileSync(instrumentedPath, buffer);
const instrumented = await import(pathToFileURL(instrumentedPath).href);
try { await instrumented.__mc34mcRelNotifRead({}, key); failures++; console.error("FAIL missing-binding"); }
catch (e) { if (e.status !== 503) { failures++; console.error("FAIL missing-binding-status"); } }
console.log(JSON.stringify({ suite: "REL-01", runId: process.env.MC34_RUN_ID || null, artifactSha256: artifact.meta.sha256, scenarios, results, failures, ok: failures === 0 }));
process.exitCode = failures ? 1 : 0;
