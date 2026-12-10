// Offline baseline-versus-candidate measurement; each artifact gets a separate module instance and mock state.
import { F, loadArtifact, scenario, members, projSeed } from "../mcfitur34/lib.mjs";

const [baselinePath, candidatePath] = process.argv.slice(2);
if (!baselinePath || !candidatePath) throw Error("usage: node rel01-resource-compare.mjs <baseline-artifact> <candidate-artifact>");
const inputs = [];
for (const [label, filename] of [["baseline", baselinePath], ["candidate", candidatePath]]) {
  process.env.MC34_DIST = filename;
  const loaded = await loadArtifact();
  inputs.push({ label, meta: loaded.meta, mod: await loaded.reload("rel01-resource-" + label) });
}
const users = members(5), who = users[2], key = "notif:" + who.email;
const item = (id, read) => ({ id, read, link: "#/kerja", title: "fixture", body: "" });
const cases = [
  ["read-change", "/api/notif/read", { ids: ["n1"] }, [item("n1", false)]],
  ["read-noop", "/api/notif/read", { ids: ["missing"] }, [item("n1", false)]],
  ["seen-change", "/api/mc19/seen", { route: "#/kerja" }, [item("n1", false)]],
  ["seen-noop", "/api/mc19/seen", { route: "#/lain" }, [item("n1", false)]],
];
const results = [];
for (const [id, endpoint, body, items] of cases) for (const input of inputs) {
  const result = await scenario(id + "-" + input.label, users, projSeed(users, { [key]: items }), async (sc, ck) => {
    const cookie = await F.sessionCookie(who);
    const response = await sc.call("POST", endpoint, { cookie, body });
    ck(response.status === 200 && response.json?.ok === true, "equivalent successful request");
    return { status: response.status, notificationKV: { reads: sc.kv.stats.cat["notif:*"]?.get || 0, writes: sc.kv.stats.cat["notif:*"]?.put || 0 },
      // Includes authentication and other request overhead; same fixtures and inputs on both sides.
      totalKV: Object.fromEntries(Object.entries(sc.kv.stats.ops).map(([op, v]) => [op, { ...v }])),
      network: { ...sc.net.n } };
  }, { mod: input.mod });
  results.push({ id, label: input.label, ok: result.ok, checks: result.checks, metrics: result.metrics, observed: result.observed });
}
const comparisons = cases.map(([id]) => {
  const a = results.find((r) => r.id === id && r.label === "baseline");
  const b = results.find((r) => r.id === id && r.label === "candidate");
  const network = (r, name) => r.observed?.network?.[name] || 0;
  const other = (r) => Object.entries(r.observed?.network || {}).filter(([name]) => name !== "notion").reduce((sum, [, value]) => sum + value, 0);
  return { id, notionDelta: network(b, "notion") - network(a, "notion"), otherNetworkDelta: other(b) - other(a),
    notifReadDelta: b.observed?.notificationKV.reads - a.observed?.notificationKV.reads,
    notifWriteDelta: b.observed?.notificationKV.writes - a.observed?.notificationKV.writes };
});
const ok = results.every((r) => r.ok) && comparisons.every((c) => c.notionDelta === 0 && c.otherNetworkDelta === 0 && c.notifReadDelta === 0 && c.notifWriteDelta === 0);
console.log(JSON.stringify({ suite: "REL-01-resource-comparison", artifacts: inputs.map(({ label, meta }) => ({ label, ...meta })), cases: results, comparisons, ok }, null, 2));
process.exitCode = ok ? 0 : 1;
