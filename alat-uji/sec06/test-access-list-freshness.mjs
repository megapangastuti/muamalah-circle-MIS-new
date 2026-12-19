// SEC-06 — stale authorization cache (docs/SECURITY-BACKLOG-SEC-01-03.md, SEC-06; fix: docs/SEC-06-ACCESS-LIST-FRESHNESS.md)
//
// Before SEC-06 every /api request could use an access list up to 120 s old (per isolate), and a read that was in flight
// during an access change could store the old list again. Decision 19-12-2026: writes and Koordinator-level requests use a
// list at most 30 s old; plain reads by other levels and the usage counter keep the 120 s cache. Age is counted from the
// start of the Notion read. A failed stricter read answers 503 (SEC-05 gate).
//
// Offline only: synthetic people, a Notion mock (no other host allowed), a deterministic clock, session cookies signed by
// the test harness. Each case runs in fresh isolates of the generated artifact (dist/worker.js). Each mutant must fail the
// intended assertion while the controls pass on the exact artifact.
// Run: node alat-uji/sec06/test-access-list-freshness.mjs
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, tmpDir } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact();
const TEXT = artifact.bytes.toString("utf8");
const DS = { access: "42a66c05-68f8-81bb-9ace-000b18e88535", board: "42a66c05-68f8-81ee-b5a6-000b310c0079" };
const norm = (s) => String(s || "").replace(/-/g, "").toLowerCase();
const uid = (n) => `aaaaaaaa-0000-4000-8000-${String(n).padStart(12, "0")}`;
const rid = (n) => `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const tid = (n) => `bbbbbbbb-0000-4000-8000-${String(n).padStart(12, "0")}`;

// ---------------------------------------------------------------- synthetic people
const S1 = { email: "staff.s1@example.test", name: "Staff Satu", level: "Staff", rowId: rid(1), notionId: uid(1) };
const KO = { email: "koor.k1@example.test", name: "Koordinator Satu", level: "Koordinator", rowId: rid(2), notionId: uid(2) };
const AD = { email: "admin.env@example.test", name: "Admin Env", level: "Koordinator" }; // ADMIN_EMAILS only, no access row
const MSG = /Daftar akses sedang tidak bisa dibaca/;

const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const list = (results) => ({ object: "list", results, has_more: false, next_cursor: null });
const accessRow = (r) => ({
  object: "page", id: r.rowId, url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z",
  properties: {
    Nama: { type: "title", title: [{ plain_text: r.name }] },
    Email: { type: "email", email: r.email },
    "Email Notion": { type: "email", email: null },
    "Akun Notion": { type: "people", people: r.notionId ? [{ object: "user", id: r.notionId }] : [] },
    Level: { type: "select", select: { name: r.level } },
    Divisi: { type: "select", select: { name: "Media" } },
    Aktif: { type: "checkbox", checkbox: r.active !== false },
    "Peran Khusus": { type: "multi_select", multi_select: [] },
    WhatsApp: { type: "phone_number", phone_number: "081200000000" },
  },
});
const task = (n, assignees) => ({
  object: "page", id: tid(n), url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z",
  parent: { type: "data_source_id", data_source_id: DS.board },
  properties: {
    Name: { type: "title", title: [{ plain_text: "Tugas uji " + n }] },
    Status: { type: "status", status: { name: "Not started" } },
    Assign: { type: "people", people: assignees.map(([id, email]) => ({ object: "user", id, type: "person", name: "Anggota", person: { email } })) },
  },
});
const SCHEMA = {
  Name: { type: "title" }, Status: { type: "status", status: { options: [{ name: "Not started" }, { name: "Done" }] } },
  Keterangan: { type: "rich_text" }, Assign: { type: "people" },
};

// ---------------------------------------------------------------- Notion mock (one world per case)
let W = null;
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String((input && input.url) || input));
  const method = (init.method || (input && input.method) || "GET").toUpperCase(), p = url.pathname;
  if (url.host !== "api.notion.com") { W.unexpected.push(url.host); throw new TypeError("network disabled (unexpected host)"); }
  W.log.push({ method, p });
  if (method === "POST" && /\/data_sources\/[^/]+\/query$/.test(p)) {
    const ds = norm(p.split("/")[3]), filter = JSON.parse(init.body || "{}").filter;
    if (ds === norm(DS.access)) {
      if (W.accessFault) return J({ object: "error", status: 503, code: "service_unavailable", message: "mock: access list unavailable" }, 503);
      const body = list(W.rows.map(accessRow)), hold = W.hold; // the answer is fixed when the query arrives
      if (hold) { W.hold = null; hold.arrived(); await hold.gate; }
      return J(body);
    }
    if (ds === norm(DS.board)) {
      if (!filter) return J(list(W.tasks));
      const who = filter.people && filter.people.contains;
      if (!filter.property || !who) return J(list(W.tasks));
      return J(list(W.tasks.filter((t) => (t.properties[filter.property]?.people || []).some((u) => norm(u.id) === norm(who)))));
    }
    return J(list([]));
  }
  if (method === "GET" && /^\/v1\/data_sources\/[^/]+$/.test(p)) return J({ object: "data_source", id: p.split("/")[3], properties: SCHEMA });
  if (method === "GET" && /^\/v1\/users/.test(p)) return J(list([]));
  if (/^\/v1\/pages\//.test(p)) {
    const pg = W.tasks.find((t) => norm(t.id) === norm(p.split("/")[3]));
    if (!pg) return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
    if (method === "PATCH") W.writes++;
    return J(pg);
  }
  return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
};
const accessQueries = () => W.log.filter((l) => l.method === "POST" && norm(l.p.split("/")[3]) === norm(DS.access)).length;
// holds the next access-list query: await h.seen, then h.release()
const holdNext = () => {
  const h = {};
  h.seen = new Promise((r) => (h.arrived = r));
  h.gate = new Promise((r) => (h.release = r));
  return (W.hold = h);
};

// ---------------------------------------------------------------- runner
let isoN = 0, failures = 0, scenarios = 0;
const session = (u, extra = {}) => ({ email: u.email, name: u.name, level: u.level, divisi: "Media", notionEmail: "", notionId: u.notionId || "", ...extra });
async function runCase(mod, id, world, body) {
  const iso = await mod(id), iso2 = await mod(id); // two isolates: separate module state, one Notion world
  W = { rows: [S1, KO], tasks: [task(1, [[S1.notionId, S1.email]])], accessFault: false, hold: null, log: [], unexpected: [], writes: 0, ...world };
  const env = { ...F.newEnv(F.createKV({})), ADMIN_EMAILS: AD.email };
  const checks = [];
  const ck = (ok, label, info = "") => (checks.push({ ok: !!ok, label, info: String(info) }), !!ok);
  const req = async (u, method, p, o = {}) => F.call(o.second ? iso2 : iso, env, method, p, { cookie: await F.sessionCookie(session(u, o.claim)), ...(o.body !== undefined ? { body: o.body } : {}), headers: o.headers || {} });
  const api = {
    ck,
    fault: (on) => { W.accessFault = on; },
    reset: () => { W.log.length = 0; W.writes = 0; },
    patchTask: (u, n, o = {}) => req(u, "PATCH", "/api/tasks/" + norm(tid(n)), { body: { status: "Done" }, ...o }),
    mine: (u, o = {}) => req(u, "GET", "/api/tasks/mine", o),
    usageGet: (u, o = {}) => req(u, "GET", "/api/usage?days=1", o),
    refresh: (u, o = {}) => req(u, "POST", "/api/settings/refresh", { body: {}, ...o }),
    usagePost: (u, o = {}) => req(u, "POST", "/api/usage", { body: { views: { dashboard: 1 } }, ...o }),
  };
  await F.quiet(async () => {
    try { await body(api); } catch (e) { ck(false, EXC, (e && (e.stack || e.message)) || e); }
  });
  ck(W.unexpected.length === 0, "no network access outside the Notion mock", W.unexpected.join(","));
  return { id, checks };
}
const report = (r) => {
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${r.id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const st = (r) => `${r.status} ${(r.json && r.json.error) || ""}`;
const refused = (r) => r.status === 503 && MSG.test((r.json && r.json.error) || "") && r.headers.get("Retry-After") === "30";

// ---------------------------------------------------------------- cases
const EXC = "case completed without an exception";
const B = { second: true };
const off = (u) => ({ ...u, active: false });
const L = {
  write: "31 s after a deactivation in Notion, a write is refused (401) in both isolates",
  noWrite: "the refused writes changed no page",
  koor: "31 s after a demotion in Notion, a Koordinator-level read is refused (403) in both isolates",
  readCached: "plain Staff read 31 s later still uses the 120 s cache (no extra Notion query)",
  readEnd: "plain Staff read is refused (401) once the 120 s cache has expired",
  telemetry: "usage counter 31 s later still uses the 120 s cache (no extra Notion query)",
  oneQuery: "reads, writes and Koordinator requests within 30 s share one access-list query",
  failWrite: "stricter read fails: write refused with 503 although a 31 s old list is cached",
  failKoor: "stricter read fails: Koordinator-level read refused with 503",
  failClaim: "stricter read fails: a Koordinator whose session still says Staff gets 503, not the session level",
  failAdmin: "stricter read fails: ADMIN_EMAILS user gets 503 (no marker left over from the first check)",
  failRead: "a failed stricter read keeps the cached list for plain reads (200, no extra query)",
  race: "a read that started before an access change is not stored after the change (next read 401)",
  newer: "an older read that finishes late does not replace a newer list (next read 401, no extra query)",
  age: "list age counts from the start of the Notion read (a 40 s read is not fresh for a write)",
};
const CASES = {
  "revoked-write-window": [{}, async ({ ck, mine, patchTask }) => {
    ck((await mine(S1)).status === 200 && (await mine(S1, B)).status === 200, "both isolates warmed while active");
    W.rows = [off(S1), KO]; // edited directly in Notion: no isolate is told
    F.advance(29e3);
    ck((await patchTask(S1, 1)).status === 200, "up to 30 s: the cached list is still accepted (approved window)");
    F.advance(2e3);
    W.writes = 0;
    const a = await patchTask(S1, 1), b = await patchTask(S1, 1, B);
    ck(a.status === 401 && b.status === 401, L.write, `${st(a)} / ${st(b)}`);
    ck(W.writes === 0, L.noWrite, W.writes);
  }],
  "demoted-koordinator-window": [{}, async ({ ck, usageGet }) => {
    ck((await usageGet(KO)).status === 200 && (await usageGet(KO, B)).status === 200, "both isolates warmed as Koordinator");
    W.rows = [S1, { ...KO, level: "Staff" }];
    F.advance(31e3);
    const a = await usageGet(KO), b = await usageGet(KO, B);
    ck(a.status === 403 && b.status === 403, L.koor, `${st(a)} / ${st(b)}`);
  }],
  "plain-read-window": [{}, async ({ ck, mine, usagePost }) => {
    ck((await mine(S1)).status === 200, "cache warmed");
    W.rows = [off(S1), KO];
    F.advance(31e3);
    const r = await mine(S1);
    ck(r.status === 200 && accessQueries() === 1, L.readCached, `${st(r)} q=${accessQueries()}`);
    const t = await usagePost(S1);
    ck(t.status === 200 && accessQueries() === 1, L.telemetry, `${st(t)} q=${accessQueries()}`);
    F.advance(90e3);
    const e = await mine(S1);
    ck(e.status === 401, L.readEnd, st(e));
  }],
  "resource-within-window": [{}, async ({ ck, mine, patchTask, usageGet, usagePost }) => {
    const out = [await mine(S1), await usageGet(KO), await patchTask(S1, 1), await usagePost(S1)];
    F.advance(29e3);
    out.push(await usageGet(KO), await patchTask(S1, 1), await mine(S1));
    ck(out.every((r) => r.status === 200) && accessQueries() === 1, L.oneQuery, `${out.map((r) => r.status)} q=${accessQueries()}`);
  }],
  "strict-read-fails": [{}, async ({ ck, mine, patchTask, usageGet, fault }) => {
    ck((await mine(S1)).status === 200, "cache warmed");
    F.advance(31e3);
    fault(true);
    W.writes = 0;
    const w = await patchTask(S1, 1);
    ck(refused(w) && W.writes === 0, L.failWrite, st(w));
    const k = await usageGet(KO);
    ck(refused(k), L.failKoor, st(k));
    const c = await mine(KO, { claim: { level: "Staff" } });
    ck(refused(c), L.failClaim, st(c));
    const d = await usageGet(AD);
    ck(refused(d), L.failAdmin, st(d));
    const q = accessQueries(), r = await mine(S1);
    ck(r.status === 200 && accessQueries() === q, L.failRead, `${st(r)} q+${accessQueries() - q}`);
  }],
  "in-flight-during-change": [{}, async ({ ck, mine, refresh }) => {
    const h = holdNext(), slow = mine(S1);
    await h.seen; // the query has read the old rows
    W.rows = [off(S1), KO];
    ck((await refresh(KO)).status === 200, "Koordinator clears the cache while the old read is in flight");
    h.release();
    ck((await slow).status === 200, "the request that started before the change completes");
    const r = await mine(S1);
    ck(r.status === 401, L.race, st(r));
  }],
  "older-read-finishes-late": [{}, async ({ ck, mine }) => {
    const h = holdNext(), slow = mine(S1);
    await h.seen;
    W.rows = [off(S1), KO];
    F.advance(1e3);
    ck((await mine(KO)).status === 200, "a newer read is stored first");
    h.release();
    await slow;
    const q = accessQueries(), r = await mine(S1);
    ck(r.status === 401 && accessQueries() === q, L.newer, `${st(r)} q+${accessQueries() - q}`);
  }],
  "slow-read-age": [{}, async ({ ck, mine, patchTask }) => {
    const h = holdNext(), slow = mine(S1);
    await h.seen;
    W.rows = [off(S1), KO];
    F.advance(40e3);
    h.release();
    ck((await slow).status === 200, "slow read completes");
    const r = await patchTask(S1, 1);
    ck(r.status === 401, L.age, st(r));
  }],
};

// ---------------------------------------------------------------- run on the exact artifact (controls)
const exactIso = (name) => artifact.reload(`${name}-${++isoN}`);
const control = {};
for (const [id, [world, body]] of Object.entries(CASES)) { const r = await runCase(exactIso, id, world, body); control[id] = r; report(r); }

// ---------------------------------------------------------------- mutants
// [name, anchor, replacement, [[case, label]]]
const MUTANTS = [
  ["no-age-limit", "<= maxAge * 1e3) return c;", "<= 120 * 1e3) return c;", [["revoked-write-window", L.write], ["demoted-koordinator-window", L.koor], ["strict-read-fails", L.failWrite]]],
  ["write-not-strict", "return Ei(m, e, () => read(MC_ACL_STRICT), t);", "return Ei(m, e, () => read(), t);", [["revoked-write-window", L.write]]],
  ["koordinator-not-strict", "if (telemetry || !l || l.level", "return l; if (telemetry || !l || l.level", [["demoted-koordinator-window", L.koor], ["strict-read-fails", L.failKoor]]],
  ["strict-for-all-reads", "let l = await Ei(m, e, () => read(), t);", "let l = await Ei(m, e, () => read(MC_ACL_STRICT), t);", [["plain-read-window", L.readCached]]],
  ["telemetry-strict", "let telemetry = path === \"/api/usage\" && a.method === \"POST\";", "let telemetry = !1;", [["plain-read-window", L.telemetry]]],
  ["session-level-fallback", "mcAclVerified.has(k) ? k : { ...l };", "mcAclVerified.has(k) ? k : k;", [["strict-read-fails", L.failClaim]]],
  ["marker-left-over", "let k = await Ei({ ...m }, e,", "let k = await Ei(m, e,", [["strict-read-fails", L.failAdmin]]],
  ["epoch-ignored", "epoch === mcAclEpoch && left > 0", "left > 0", [["in-flight-during-change", L.race]]],
  ["older-overwrites-newer", "!(cur && mcAclAt.get(cur) > at) && ", "", [["older-read-finishes-late", L.newer]]],
  ["age-from-read-end", "mcAclAt.set(v, at);", "mcAclAt.set(v, Date.now());", [["slow-read-age", L.age]]],
];
const pick = (r, label) => r.checks.filter((c) => c.label === label);
for (const [name, from, to, targets] of MUTANTS) {
  const occurrences = TEXT.split(from).length - 1;
  const checks = [{ ok: occurrences === 1, label: "mutation anchor occurs exactly once in the artifact", info: occurrences }];
  if (occurrences === 1) {
    const p = path.join(tmpDir(), `worker-mut-sec06-${name}.mjs`);
    fs.writeFileSync(p, TEXT.replace(from, () => to));
    const mutIso = (n) => import(pathToFileURL(p).href + `?iso=${n}-${++isoN}`);
    for (const [c, label] of targets) {
      const ctl = pick(control[c], label), ctlOk = ctl.length === 1 && ctl[0].ok && control[c].checks.every((x) => x.ok);
      checks.push({ ok: ctlOk, label: `control: ${c} passes on the exact artifact, including "${label}"` });
      const r = await runCase(mutIso, c, CASES[c][0], CASES[c][1]);
      const m = pick(r, label), fatal = r.checks.some((x) => !x.ok && x.label === EXC);
      checks.push({ ok: m.length === 1 && !m[0].ok && !fatal, label: `mutant fails "${label}"`, info: m.length === 1 && !m[0].ok ? "" : "NOT DETECTED" });
    }
  }
  report({ id: "mutant-" + name, checks });
}

console.log(`\nSEC-06: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
