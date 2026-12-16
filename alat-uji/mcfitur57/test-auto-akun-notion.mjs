// MCFITUR-57 / REC-02C — offline tests: guest Notion account matching through Task Board assignees.
// Requires a built artifact (node scripts/build.mjs). Runs the real dist/worker.js request handler (GET /api/tasks/mine and
// the authorization-sensitive PATCH /api/tasks/:id) against a synthetic in-process Notion mock. No production, no real
// Notion, Google, Zoom, email or push; every identity below is synthetic.
//
// Owner decision D1 (REC-02C, 16 Des 2026): guest-only, never for workspace members or Koordinator; manual "Akun Notion"
// stays authoritative; ambiguous or unverifiable matches need manual linking. The Notion API offers no conditional update,
// so the match is transient (per request) and is never written back to Akses Website.
//
// The original PR #67 suite extracted source snippets; it is replaced by artifact-level cases. Its seven assertions map to:
//   1 "guest resolved from Task Board"                -> guest-unique-match (kept)
//   2 "Akun Notion written once"                      -> SUPERSEDED by D1/C1: no automatic write (guest-unique-match)
//   3 "linked account returns existing id"            -> existing-manual-account (kept)
//   4 "member resolved via /users, no Task Board load" -> workspace-member (kept; the write part is superseded by D1)
//   5 "Koordinator skips guest fallback"              -> koordinator (kept)
//   6 "unmatched guest returns null without writing"  -> unmatched-guest (kept)
//   7 "write-back failure still returns id"           -> SUPERSEDED: no write is attempted (write-faults-no-write)
// Mutants (applied to a temporary copy of the artifact, never to dist/ or src/) must each be detected by their intended
// assertion against a passing control.
// REC-02C correction batch (16 Des 2026, after the owner's 24/31 run): the mock now honours the Task Board people filter;
// Task Board queries are attributed (full = guest-identity load, filtered = baseline endpoint query); "changed-identity"
// was replaced by "current-row-identity-wins" + "stale-session-email" (Ei() rebuilds the user from the current access row);
// revocation cases were added; the privacy assertion is precise (see docs/REC-02C-PR67-INTEGRATION.md §11).
// Run: node alat-uji/mcfitur57/test-auto-akun-notion.mjs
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
const G1 = { email: "relawan.g1@example.test", name: "Relawan Satu", level: "Volunteer", rowId: rid(1) };
const G2 = { email: "relawan.g2@example.test", name: "Relawan Dua", level: "Volunteer", rowId: rid(2) };
const KO = { email: "koordinator.k1@example.test", name: "Koordinator Uji", level: "Koordinator", rowId: rid(3) };
const MB = { email: "anggota.m1@example.test", name: "Anggota Workspace", level: "Staff", rowId: rid(4) };
const OT = { email: "orang.lain@example.test", name: "Orang Lain", level: "Volunteer", rowId: rid(5) };
const ID = { g1: uid(1), g2: uid(2), ko: uid(3), mb: uid(4), other: uid(5), manual: uid(6), guestx: uid(7) };

const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const list = (results) => ({ object: "list", results, has_more: false, next_cursor: null });
const accessRow = (r) => ({
  object: "page", id: r.rowId, url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z",
  properties: {
    Nama: { type: "title", title: [{ plain_text: r.name }] },
    Email: { type: "email", email: r.email },
    "Email Notion": { type: "email", email: r.notionEmail || null },
    "Akun Notion": { type: "people", people: r.notionId ? [{ object: "user", id: r.notionId }] : [] },
    Level: { type: "select", select: { name: r.level } },
    Divisi: { type: "select", select: { name: r.level === "Koordinator" ? "Koordinator" : "Volunteer" } },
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
    Assign: { type: "people", people: assignees.map(([id, email]) => ({ object: "user", id, type: "person", name: "Relawan", person: { email } })) },
  },
});
const SCHEMA = {
  Name: { type: "title" }, Status: { type: "status", status: { options: [{ name: "Not started" }, { name: "Done" }] } },
  Keterangan: { type: "rich_text" }, Assign: { type: "people" },
};


// ---------------------------------------------------------------- Notion mock (one world per case)
// REC-02C fix: the mock honours the Task Board people filter exactly as Notion does (a filtered query returns only the pages
// whose people property contains the given user id). Every Task Board query is classified:
//   full     = unfiltered load (Ba(): the MCFITUR-57 guest-identity lookup; GET /api/tasks/mine never loads it otherwise)
//   filtered = "Assign contains <id>" (or(): endpoint-required for every linked account, identical to the 862bd87 baseline)
const PROJECTS = "42a66c05-68f8-81d5-acba-000bb767b3e2", TEAM = "42a66c05-68f8-810d-85ff-000b5a4c36a8";
let W = null;
// REC-02C single-flight fix: deterministic overlap barrier, used only by "concurrent-requests". Each request first awaits
// WebCrypto (the test's HMAC sign and the Worker's crypto.subtle.verify in Gn()), which completes on the thread pool at
// different real times, while every mock response resolves at once; without a barrier request 1 finished Ba() and filled the
// "vol-notion" cache before request 2 reached the guest lookup, so even the mutant without single-flight loaded only once.
// Both gates open on request EVENTS, never on a sleep:
//   gate 1 (start): every Notion response is held until all N requests have issued their access-list query, i.e. all N have
//     passed the session check and stand at the same point inside the isolate (the cache cannot fill while responses wait);
//   gate 2 (guest load): the full (unfiltered) Task Board response is held until N full loads have been requested (no
//     single-flight) or the isolate is quiescent: no new Notion request for QUIET consecutive event-loop turns (single-flight:
//     the other N-1 requests wait on the shared promise and send nothing, so the original can never deadlock here).
// A wall-clock guard only prevents a hang; if it fires, sync.guardFired fails the case and is never accepted as detection.
const QUIET = 200, GUARD_MS = 10000;
function makeSync(n, w) {
  const s = { n, accessArrivals: 0, fullArrivals: 0, open1: false, released2: false, armed1: false, guardFired: false, reason: "", gate1: [], gate2: [] };
  const open1 = () => { if (!s.open1) { s.open1 = true; s.gate1.splice(0).forEach((r) => r()); } };
  const open2 = (why) => { if (!s.released2) { s.released2 = true; s.reason = why; s.gate2.splice(0).forEach((r) => r()); } };
  const watchQuiet = async () => {
    const t0 = performance.now();
    let last = w.log.length, still = 0;
    while (!s.released2) {
      await new Promise((r) => setImmediate(r));
      if (w.log.length !== last) { last = w.log.length; still = 0; } else if (++still >= QUIET) open2("quiescent");
      if (!s.released2 && performance.now() - t0 > GUARD_MS) { s.guardFired = true; open2("guard"); }
    }
  };
  s.hold = async (isAccess, isFullBoard) => {
    if (!s.open1) {
      if (!s.armed1) { s.armed1 = true; F.realSleep(GUARD_MS).then(() => { if (!s.open1) { s.guardFired = true; open1(); } }); }
      if (isAccess) s.accessArrivals++;
      if (s.accessArrivals >= s.n) open1();
      else await new Promise((r) => s.gate1.push(r));
    }
    if (isFullBoard && !s.released2) {
      if (++s.fullArrivals >= s.n) return open2("arrivals");
      if (s.fullArrivals === 1) watchQuiet();
      await new Promise((r) => s.gate2.push(r));
    }
  };
  return s;
}
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String((input && input.url) || input));
  const method = (init.method || (input && input.method) || "GET").toUpperCase(), p = url.pathname;
  if (url.host !== "api.notion.com") { W.unexpected.push(url.host); throw new TypeError("network disabled (unexpected host)"); }
  const entry = { method, p, kind: "" };
  W.log.push(entry);
  if (W.sync) {
    const q = method === "POST" && /\/data_sources\/[^/]+\/query$/.test(p) ? norm(p.split("/")[3]) : "";
    await W.sync.hold(q === norm(DS.access), q === norm(DS.board) && !JSON.parse(init.body || "{}").filter);
  }
  if (W.fault) { const f = W.fault(method, p); if (f === "throw") throw new TypeError("mock transport failure"); if (f) return f; }
  if (method === "POST" && /\/data_sources\/[^/]+\/query$/.test(p)) {
    const ds = norm(p.split("/")[3]), filter = JSON.parse(init.body || "{}").filter;
    if (ds === norm(DS.access)) return J(list(W.rows.map(accessRow)));
    if (ds === norm(DS.board)) {
      if (!filter) return (entry.kind = "full"), J(list(W.tasks));
      const who = filter.people && filter.people.contains;
      if (!filter.property || !who) { W.unsupported.push(JSON.stringify(filter)); return J({ object: "error", status: 400, code: "validation_error", message: "mock: unsupported filter" }, 400); }
      entry.kind = "filtered";
      return J(list(W.tasks.filter((t) => (t.properties[filter.property]?.people || []).some((u) => norm(u.id) === norm(who)))));
    }
    if (ds === norm(PROJECTS) || ds === norm(TEAM)) entry.kind = filter ? "" : "full";
    return J(list([]));
  }
  if (method === "GET" && /^\/v1\/data_sources\/[^/]+$/.test(p)) return J({ object: "data_source", id: p.split("/")[3], properties: SCHEMA });
  if (method === "GET" && /^\/v1\/users/.test(p)) return J(list(W.members.map(([id, email]) => ({ object: "user", id, type: "person", name: "Anggota", person: { email } }))));
  if (/^\/v1\/pages\//.test(p)) {
    const pg = W.tasks.find((t) => norm(t.id) === norm(p.split("/")[3]));
    if (!pg) return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
    return J(pg);
  }
  return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
};
const queries = (ds, kind) => W.log.filter((l) => l.method === "POST" && norm(l.p.split("/")[3]) === norm(ds) && /\/query$/.test(l.p) && (kind === undefined || l.kind === kind)).length;
const guestLoads = () => queries(DS.board, "full"); // incremental MCFITUR-57 cost (one Ba(): + 1 projects + 1 team query)
const endpointBoard = () => queries(DS.board, "filtered"); // baseline endpoint work for a linked account
const rowWrites = () => W.log.filter((l) => l.method !== "GET" && /^\/v1\/pages\//.test(l.p) && W.rows.some((r) => norm(r.rowId) === norm(l.p.split("/")[3]))).length;
const usersCalls = () => W.log.filter((l) => l.method === "GET" && /^\/v1\/users/.test(l.p)).length;

// ---------------------------------------------------------------- runner
let isoN = 0, failures = 0, scenarios = 0;
const session = (u) => ({ email: u.email, name: u.name, level: u.level, divisi: u.level === "Koordinator" ? "Koordinator" : "Volunteer", notionEmail: u.sessionNotionEmail ?? u.notionEmail ?? "", notionId: u.sessionNotionId || "" });
async function runCase(mod, id, world, body) {
  const iso = await mod(id);
  W = { rows: [], tasks: [], members: [], fault: null, log: [], unexpected: [], unsupported: [], ...world, sync: null };
  if (world.sync) W.sync = makeSync(world.sync, W);
  const env = F.newEnv(F.createKV({}));
  const checks = [];
  const ck = (ok, label, info = "") => (checks.push({ ok: !!ok, label, info: String(info) }), !!ok);
  const as = async (u) => F.sessionCookie(session(u));
  const mine = async (u) => F.call(iso, env, "GET", "/api/tasks/mine", { cookie: await as(u) });
  const patch = async (u, n) => F.call(iso, env, "PATCH", "/api/tasks/" + norm(tid(n)), { cookie: await as(u), body: { status: "Done" } });
  const q = await F.quiet(async () => {
    try { await body({ ck, mine, patch, iso, env }); } catch (e) { ck(false, EXC, (e && (e.stack || e.message)) || e); }
  });
  ck(W.unexpected.length === 0, "no network access outside the Notion mock", W.unexpected.join(","));
  ck(W.unsupported.length === 0, "every Task Board filter is modelled by the mock", W.unsupported.join(" | "));
  if (W.sync) ck(!W.sync.guardFired, SYNC_GUARD, W.sync.reason);
  return { id, checks, logs: q.lines };
}
const report = (r) => {
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${r.id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const linked = (r) => r.status === 200 && r.json && r.json.linked === true;
const unlinked = (r) => r.status === 200 && r.json && r.json.linked === false;
const row = (u, extra = {}) => ({ ...u, ...extra });
const taskIds = (r) => ((r.json && r.json.tasks) || []).map((t) => norm(t.id));

// ---------------------------------------------------------------- cases (each runs in a fresh isolate)
// Labels used by the mutation section are referenced through L.* so a renamed assertion cannot silently break detection.
const EXC = "case completed without an exception";
const SYNC_GUARD = "overlap barrier opened by request events (arrivals or quiescence), not by the hang guard";
const L = {
  guest: "guest resolved from Task Board (original assertion 1)",
  noWrite: "no automatic write to Akses Website (supersedes original assertion 2)",
  noWriteFault: "no write is attempted, so there is nothing to retry or cool down",
  noWriteThrow: "no account-link write exists, so no ambiguous outcome and no automatic retry",
  koor: "Koordinator not found by /users stays unlinked (original assertion 5)",
  ambig: "one email assigned under two Notion ids -> no match (manual linking)",
  member: "guest-only: a candidate that is a workspace member under another email is rejected",
  precedence: "/users result is kept; the guest fallback never overrides it",
  stale: "stale session Email Notion (cleared by the administrator) never matches another account's Notion id",
  owner: "candidate id already linked to another website account -> no match",
  flight: "one guest-identity Task Board load for five concurrent requests in one isolate",
};
const CASES = {
  "guest-unique-match": [{ rows: [row(G1), row(KO)], tasks: [task(1, [[ID.g1, G1.email]]), task(2, [[ID.other, OT.email]])] }, async ({ ck, mine, patch }) => {
    const r = await mine(G1);
    ck(linked(r), L.guest);
    ck(guestLoads() === 1 && queries(PROJECTS, "full") === 1 && queries(TEAM, "full") === 1, "incremental cost: exactly one Ba() load (projects + team + Task Board)", `${guestLoads()}/${queries(PROJECTS, "full")}/${queries(TEAM, "full")}`);
    ck(endpointBoard() === 1, "endpoint-required filtered Task Board query, same as for a manually linked account", endpointBoard());
    ck(JSON.stringify(taskIds(r)) === JSON.stringify([norm(tid(1))]), "only the guest's own task is listed", taskIds(r));
    ck((await patch(G1, 2)).status === 403, "matched guest still cannot update someone else's task");
    ck((await patch(G1, 1)).status === 200, "matched guest may update their own Task Board task");
    ck(rowWrites() === 0, L.noWrite, rowWrites());
  }],
  "existing-manual-account": [{ rows: [row(G1, { notionId: ID.manual })], tasks: [task(1, [[ID.g1, G1.email]]), task(3, [[ID.manual, "manual@example.test"]])] }, async ({ ck, mine, patch }) => {
    ck(linked(await mine(G1)), "manual Akun Notion keeps the account linked (original assertion 3)");
    ck(guestLoads() === 0 && usersCalls() === 0, "no identity lookup when an account is already linked", `${guestLoads()}/${usersCalls()}`);
    ck(endpointBoard() === 1, "baseline endpoint query only (filtered by the manual id)", endpointBoard());
    ck((await patch(G1, 3)).status === 200 && (await patch(G1, 1)).status === 403, "manual Akun Notion is authoritative over a Task Board match");
    ck(rowWrites() === 0, "no write", rowWrites());
  }],
  "workspace-member": [{ rows: [row(MB)], members: [[ID.mb, MB.email]], tasks: [task(4, [[ID.mb, MB.email]])] }, async ({ ck, mine, patch }) => {
    ck(linked(await mine(MB)), "workspace member resolved via /users (original assertion 4)");
    ck(guestLoads() === 0, "no guest-identity Task Board load for a workspace member", guestLoads());
    ck((await patch(MB, 4)).status === 200, "member may update their task");
    ck(rowWrites() === 0, "D1: no persistent write for workspace members", rowWrites());
  }],
  koordinator: [{ rows: [row(KO)], tasks: [task(5, [[ID.ko, KO.email]])] }, async ({ ck, mine }) => {
    ck(unlinked(await mine(KO)), L.koor);
    ck(guestLoads() === 0 && rowWrites() === 0, "Koordinator skips the guest fallback and writes nothing", `${guestLoads()}/${rowWrites()}`);
  }],
  "unmatched-guest": [{ rows: [row(G1)], tasks: [task(2, [[ID.other, OT.email]])] }, async ({ ck, mine }) => {
    ck(unlinked(await mine(G1)), "unmatched guest stays unlinked (original assertion 6)");
    for (let k = 0; k < 4; k++) await mine(G1);
    ck(guestLoads() === 1, "five lookups for an unmatched guest reuse one Ba() load (bounded, no retry storm)", guestLoads());
    ck(endpointBoard() === 0, "no Task Board query for an unlinked account (baseline)", endpointBoard());
    ck(rowWrites() === 0, "no write", rowWrites());
  }],
  "write-faults-no-write": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])], fault: (m) => (m === "PATCH" ? J({ object: "error", status: 503, code: "service_unavailable", message: "mock" }, 503) : null) }, async ({ ck, mine }) => {
    ck(linked(await mine(G1)), "guest still matched while every Notion write would fail (supersedes original assertion 7)");
    ck(rowWrites() === 0, L.noWriteFault, rowWrites());
  }],
  "ambiguous-write-never-attempted": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])], fault: (m) => (m === "PATCH" ? "throw" : null) }, async ({ ck, mine }) => {
    await mine(G1); await mine(G1);
    ck(rowWrites() === 0, L.noWriteThrow, rowWrites());
  }],
  "manual-link-after-cache-refresh": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]]), task(3, [[ID.manual, "manual@example.test"]])] }, async ({ ck, mine, patch }) => {
    ck(linked(await mine(G1)), "transient guest match before the manual link");
    W.rows = [row(G1, { notionId: ID.manual })]; // the administrator links the account manually in Notion
    F.advance(121e3);
    ck((await patch(G1, 3)).status === 200 && (await patch(G1, 1)).status === 403, "after the access-list cache refresh the new manual link wins");
    ck(rowWrites() === 0, "the manual link is never overwritten (no write at all)", rowWrites());
  }],
  "access-read-failure": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])], fault: (m, p) => (m === "POST" && p.includes(DS.access) ? J({ object: "error", status: 500, code: "internal_server_error", message: "mock" }, 500) : null) }, async ({ ck, mine }) => {
    const r = await mine(G1);
    ck(r.status !== 200 || r.json.linked === false, "access list unreadable -> no guest match (fail closed)", r.status);
    ck(guestLoads() === 0 && rowWrites() === 0, "no guest lookup and no write", `${guestLoads()}/${rowWrites()}`);
  }],
  "access-read-malformed": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])], fault: (m, p) => (m === "POST" && p.includes(DS.access) ? J({ object: "list", results: [{ object: "page", id: "x" }], has_more: false }) : null) }, async ({ ck, mine }) => {
    const r = await mine(G1);
    ck(r.status !== 200 || r.json.linked === false, "malformed access rows -> no guest match (fail closed)", r.status);
    ck(rowWrites() === 0, "no write", rowWrites());
  }],
  // REC-02C correction: every /api request rebuilds the user from the CURRENT access row (Ei(): notionEmail = row value, or
  // the session value only when the row field is empty). The old fixture expected the session value to win; it does not.
  "current-row-identity-wins": [{ rows: [row(G1, { notionEmail: "baru.g1@example.test" })], tasks: [task(1, [[ID.other, "lama.g1@example.test"]]), task(6, [[ID.g1, "baru.g1@example.test"]])] }, async ({ ck, mine, patch }) => {
    ck(linked(await mine({ ...G1, sessionNotionEmail: "lama.g1@example.test" })), "the administrator's current Email Notion is used, not the session copy");
    const s = { ...G1, sessionNotionEmail: "lama.g1@example.test" };
    ck((await patch(s, 1)).status === 403, "the old (session) identity grants no task permission");
    ck((await patch(s, 6)).status === 200, "the current identity's own task can be updated");
  }],
  // The administrator CLEARED Email Notion and gave that address to another website account; the session still carries it.
  // SEC-04 (docs/SEC-04-STALE-SESSION-IDENTITY.md): Ei() now takes Email Notion from the current access row, so the stale
  // value reaches Fa() only through the SEC-05 fallback (access list unreadable in Ei(), readable again a moment later in
  // Fa() — a transient Notion failure). The world models exactly that path: the first access-list read and its two automatic
  // retries in the Notion client fail, the next read succeeds. There the REC-02C identity re-check is still what stops the
  // match. Assertions unchanged (reviewed change).
  "stale-session-email": [{ rows: [row(G1), row(OT, { notionEmail: "lama.g1@example.test" })], tasks: [task(1, [[ID.other, "lama.g1@example.test"]]), task(12, [[ID.g1, G1.email]])], fault: ((n = 0) => (m, p) => (m === "POST" && norm(p.split("/")[3]) === norm(DS.access) && n++ < 3 ? J({ object: "error", status: 503, code: "service_unavailable", message: "mock: transient" }, 503) : null))() }, async ({ ck, mine, patch }) => {
    const s = { ...G1, sessionNotionEmail: "lama.g1@example.test" };
    ck(unlinked(await mine(s)), L.stale);
    ck((await patch(s, 1)).status === 403, "no permission on the other account's task");
    ck(rowWrites() === 0, "no write", rowWrites());
  }],
  "ambiguous-email": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]]), task(7, [[ID.guestx, G1.email]])] }, async ({ ck, mine, patch }) => {
    ck(unlinked(await mine(G1)), L.ambig);
    ck((await patch(G1, 1)).status === 403 && (await patch(G1, 7)).status === 403, "no task permission from an ambiguous candidate");
  }],
  "conflicting-ownership": [{ rows: [row(G1), row(OT, { notionId: ID.g1 })], tasks: [task(1, [[ID.g1, G1.email]])] }, async ({ ck, mine, patch }) => {
    ck(unlinked(await mine(G1)), L.owner);
    ck((await patch(G1, 1)).status === 403, "no task permission from a conflicting candidate");
  }],
  "duplicate-account-claim": [{ rows: [row(G1), row(OT, { notionEmail: G1.email })], tasks: [task(1, [[ID.g1, G1.email]])] }, async ({ ck, mine }) => {
    ck(unlinked(await mine(G1)), "two website accounts claim the same Notion email -> no match");
  }],
  "two-users-isolation": [{ rows: [row(G1), row(G2)], tasks: [task(1, [[ID.g1, G1.email]]), task(8, [[ID.g2, G2.email]])] }, async ({ ck, mine, patch }) => {
    const a = await mine(G1), b = await mine(G2);
    ck(linked(a) && linked(b), "both guests matched in one isolate");
    ck(JSON.stringify(taskIds(a)) === JSON.stringify([norm(tid(1))]) && JSON.stringify(taskIds(b)) === JSON.stringify([norm(tid(8))]), "each guest reads only their own task");
    ck((await patch(G2, 1)).status === 403 && (await patch(G1, 8)).status === 403, "neither guest may update the other's task");
    ck((await patch(G1, 1)).status === 200 && (await patch(G2, 8)).status === 200, "each guest may update their own task");
  }],
  "email-normalization": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, "  RELAWAN.G1@Example.TEST "]])] }, async ({ ck, mine }) => {
    ck(linked(await mine(G1)), "trim + lowercase, same rule as the access list");
  }],
  "admin-notion-email": [{ rows: [row(G1, { notionEmail: "akun.notion.g1@example.test" })], tasks: [task(1, [[ID.g1, "akun.notion.g1@example.test"]]), task(9, [[ID.other, G1.email]])] }, async ({ ck, mine, patch }) => {
    ck(linked(await mine(G1)), "administrator-configured Email Notion is used for the match");
    ck((await patch(G1, 1)).status === 200 && (await patch(G1, 9)).status === 403, "the login email is not used when an Email Notion is configured");
  }],
  "member-candidate-rejected": [{ rows: [row(G1)], members: [[ID.g1, "nama.lain@example.test"]], tasks: [task(1, [[ID.g1, G1.email]])] }, async ({ ck, mine }) => {
    ck(unlinked(await mine(G1)), L.member);
  }],
  "users-unverifiable": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])], fault: (m, p) => (p.startsWith("/v1/users") ? J({ object: "error", status: 500, code: "internal_server_error", message: "mock" }, 500) : null) }, async ({ ck, mine }) => {
    ck(unlinked(await mine(G1)), "member list unavailable -> guest status unverifiable -> no match");
  }],
  "member-precedence": [{ rows: [row(MB)], members: [[ID.mb, MB.email]], tasks: [task(4, [[ID.mb, "x@example.test"]]), task(10, [[ID.guestx, MB.email]])] }, async ({ ck, mine, patch }) => {
    ck(linked(await mine(MB)), "member linked");
    ck((await patch(MB, 4)).status === 200 && (await patch(MB, 10)).status === 403, L.precedence);
  }],
  // sync: 5 -> deterministic overlap barrier (makeSync): all five requests are inside the isolate before any Notion response,
  // and the guest Task Board load is held until either five loads were requested or the isolate is quiescent.
  "concurrent-requests": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])], sync: 5 }, async ({ ck, mine }) => {
    const rs = await Promise.all([1, 2, 3, 4, 5].map(() => mine(G1)));
    ck(rs.every(linked), "five concurrent requests all matched");
    ck(W.sync.accessArrivals === 5, "all five requests overlapped inside the isolate (one held access-list query each)", W.sync.accessArrivals);
    ck(guestLoads() === 1, L.flight, `${guestLoads()} (gate 2: ${W.sync.reason})`);
    ck(endpointBoard() === 5, "endpoint-required filtered query once per request (baseline behaviour)", endpointBoard());
    ck(rowWrites() === 0, "no write", rowWrites());
  }],
  "cache-lifecycle": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])] }, async ({ ck, mine, patch }) => {
    await mine(G1); await mine(G1);
    ck(guestLoads() === 1, "identity map reused while the Task Board cache lives", guestLoads());
    ck((await patch(G1, 1)).status === 200, "task update (clears the Task Board cache)");
    ck(linked(await mine(G1)) && guestLoads() === 2, "map rebuilt together with the Task Board cache (no stale or missing map)", guestLoads());
    F.advance(121e3);
    ck(linked(await mine(G1)) && guestLoads() === 3, "after expiry: one reload, still matched", guestLoads());
  }],
  "revoked-inactive": [{ rows: [row(G1, { active: false })], tasks: [task(1, [[ID.g1, G1.email]])] }, async ({ ck, mine, patch }) => {
    ck((await mine(G1)).status === 401 && (await patch(G1, 1)).status === 401, "inactive account: no task read or write (401)");
    ck(guestLoads() === 0, "no guest lookup for a revoked account", guestLoads());
  }],
  "revoked-removed": [{ rows: [row(OT)], tasks: [task(1, [[ID.g1, G1.email]])] }, async ({ ck, mine, patch }) => {
    ck((await mine(G1)).status === 401 && (await patch(G1, 1)).status === 401, "removed account: no task read or write (401)");
  }],
  "revoked-after-cache-refresh": [{ rows: [row(G1)], tasks: [task(1, [[ID.g1, G1.email]])] }, async ({ ck, mine, patch }) => {
    ck(linked(await mine(G1)), "active guest matched");
    W.rows = [row(G1, { active: false })]; // the administrator deactivates the account
    F.advance(121e3); // access-list isolate cache (120 s, existing behaviour) expires
    ck((await mine(G1)).status === 401 && (await patch(G1, 1)).status === 401, "after the access-list refresh the revoked guest has no access");
  }],
  // Precise privacy rule (REC-02C correction; baseline evidence in docs/REC-02C-PR67-INTEGRATION.md §11): the response lists
  // only tasks the user is assigned to. Co-assignees of the user's own task (id, name, email, avatar) are an EXISTING field of
  // the 862bd87 response for every linked account (SEC-03 backlog), so they may appear; nothing else may.
  "no-personal-data-exposure": [{ rows: [row(G1), row(G2), row(OT)], tasks: [task(1, [[ID.g1, G1.email]]), task(8, [[ID.g2, G2.email]]), task(11, [[ID.g1, G1.email], [ID.g2, G2.email]]), task(13, [[ID.other, OT.email]])] }, async ({ ck, mine }) => {
    const r = await mine(G1);
    ck(linked(r), "matched");
    ck(JSON.stringify(Object.keys(r.json || {}).sort()) === JSON.stringify(["linked", "statusOptions", "tasks", "unassigned"]), "response shape unchanged", Object.keys(r.json || {}));
    const ids = taskIds(r).sort();
    ck(JSON.stringify(ids) === JSON.stringify([norm(tid(1)), norm(tid(11))].sort()), "only tasks assigned to the user are returned", ids);
    ck((r.json.tasks || []).every((t) => (t.assignees || []).some((a) => norm(a.id) === norm(ID.g1))), "every returned task names the user as assignee");
    const leaks = [OT.email, ID.other, norm(tid(8)), norm(tid(13)), "mc57", "ambiguous"].filter((s) => r.text.includes(s));
    ck(leaks.length === 0, "no data from tasks the user is not assigned to, no guest-map internals", leaks.join(","));
    const g2 = (r.json.tasks || []).filter((t) => (t.assignees || []).some((a) => a.email === G2.email)).map((t) => norm(t.id));
    ck(JSON.stringify(g2) === JSON.stringify([norm(tid(11))]), "another user's email appears only as co-assignee of the user's own task (existing field)", g2);
  }],
};

// ---------------------------------------------------------------- run on the exact artifact (controls)
const exactIso = (name) => artifact.reload(`${name}-${++isoN}`);
const control = {};
for (const [id, [world, body]] of Object.entries(CASES)) { const r = await runCase(exactIso, id, world, body); control[id] = r; report(r); }

// ---------------------------------------------------------------- mutants (temporary artifact copies only)
// REC-02C fix: a mutant counts as detected only when its INTENDED assertion passes on the exact artifact (control) and fails
// on the mutant. A failing control, a missing label or a failure of some other assertion is never accepted as detection.
const MUTANTS = [
  ["missing-koordinator-exclusion", "if (te(a) || !i || te(i) || !i.active) return null;", "if (!i || !i.active) return null;", [["koordinator", L.koor]]],
  ["missing-ambiguity-rejection", "o === void 0 ? m.set(k, v) : o !== v && m.set(k, MC57_AMBIG);", "o === void 0 && m.set(k, v);", [["ambiguous-email", L.ambig]]],
  ["missing-guest-only-member-check", "if (!Array.isArray(us) || us.some((u) => u && x(u.id) === v)) return null;", "if (!Array.isArray(us)) return null;", [["member-candidate-rejected", L.member]]],
  ["missing-guest-only-precedence", "id || (id = await mc57GuestId(e, a, rows, i, em).catch(() => null));", "id = (await mc57GuestId(e, a, rows, i, em).catch(() => null)) || id;", [["member-precedence", L.precedence]]],
  ["missing-identity-recheck", "if (!k || le(i.notionEmail || i.email) !== k) return null;", "if (!k) return null;", [["stale-session-email", L.stale]]],
  ["missing-ownership-conflict-check", "if (rows.some((r) => r !== i && r.notionId && x(r.notionId) === v)) return null;", "", [["conflicting-ownership", L.owner]]],
  // Fresh-read guard, failure cooldown and ambiguous-write retry protection guard a write path that REC-02C does not ship
  // (owner option C); this mutant re-introduces an unguarded write and must be caught by the zero-write assertions.
  ["reintroduced-persistent-write", "// guests only; unverifiable -> no match\n  return v;", "// guests only; unverifiable -> no match\n  await e.updatePage(i.id, { \"Akun Notion\": { people: [{ id: v }] } }).catch(() => null);\n  return v;", [["guest-unique-match", L.noWrite], ["write-faults-no-write", L.noWriteFault], ["ambiguous-write-never-attempted", L.noWriteThrow]]],
  ["missing-single-flight", "mc57Pending || (mc57Pending = Ba(e)", "(mc57Pending = Ba(e)", [["concurrent-requests", L.flight, "strict"]]],
];
const pick = (r, label) => r.checks.filter((c) => c.label === label);
for (const [name, from, to, targets] of MUTANTS) {
  const occurrences = TEXT.split(from).length - 1;
  const checks = [{ ok: occurrences === 1, label: "mutation anchor occurs exactly once in the artifact", info: occurrences }];
  if (occurrences === 1) {
    const p = path.join(tmpDir(), `worker-mut-mc57-${name}.mjs`);
    fs.writeFileSync(p, TEXT.replace(from, to));
    const mutIso = (n) => import(pathToFileURL(p).href + `?iso=${n}-${++isoN}`);
    for (const [c, label, strict] of targets) {
      const ctl = pick(control[c], label), ctlOk = ctl.length === 1 && ctl[0].ok && control[c].checks.every((x) => x.ok);
      checks.push({ ok: ctlOk, label: `control: ${c} passes on the exact artifact, including "${label}"`, info: ctlOk ? "" : "control not passing" });
      const r = await runCase(mutIso, c, CASES[c][0], CASES[c][1]);
      // A timeout (hang guard) or an exception is never detection; a strict target also requires every other assertion of
      // the case to pass on the mutant, so only the intended resource assertion can be the reason.
      const m = pick(r, label), fatal = r.checks.some((x) => !x.ok && (x.label === EXC || x.label === SYNC_GUARD));
      const unrelated = strict ? r.checks.filter((x) => !x.ok && x.label !== label).map((x) => x.label) : [];
      const detected = m.length === 1 && !m[0].ok && !fatal && unrelated.length === 0;
      checks.push({ ok: detected, label: `mutant fails the intended assertion of ${c}`, info: detected ? (m[0].info || "") : `NOT DETECTED${fatal ? " (exception or hang guard)" : ""}${unrelated.length ? " (unrelated failures: " + unrelated.join("; ") + ")" : ""}` });
    }
  }
  report({ id: "mutant-" + name, checks });
}

console.log(`\nMCFITUR-57: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
