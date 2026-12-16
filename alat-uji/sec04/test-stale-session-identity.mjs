// SEC-04 — stale session identity (docs/SECURITY-BACKLOG-SEC-01-03.md, SEC-04; fix: docs/SEC-04-STALE-SESSION-IDENTITY.md)
//
// Ei() (fragment 26) rebuilds the request user from the CURRENT access-list row. Before SEC-04 it kept the session's
// notionId / notionEmail whenever the row field was empty (`u.notionId || a.notionId`), so a link the administrator had
// cleared ("Akun Notion" / "Email Notion") stayed in force until the user logged in again. After SEC-04 the access row is
// authoritative for both fields: an empty row field means "not linked" for this request.
//
// Offline only: synthetic people, a Notion mock (no other host allowed), session cookies signed by the test harness.
// Each case runs in a fresh isolate of the generated artifact (dist/worker.js). A mutant that restores the old fallback
// must fail the intended assertions of the stale-* cases while their controls pass on the exact artifact.
// Run: node alat-uji/sec04/test-stale-session-identity.mjs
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
const S1 = { email: "staff.s1@example.test", name: "Staff Satu", level: "Staff", rowId: rid(1) };
const OT = { email: "orang.lain@example.test", name: "Orang Lain", level: "Staff", rowId: rid(2) };
const ID = { s1: uid(1), old: uid(2), other: uid(3), fresh: uid(4) };
const OLD_NOTION_EMAIL = "akun.lama@example.test"; // address that now belongs to someone else's workspace account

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
    if (ds === norm(DS.access)) return J(list(W.rows.map(accessRow)));
    if (ds === norm(DS.board)) {
      if (!filter) return J(list(W.tasks));
      const who = filter.people && filter.people.contains;
      if (!filter.property || !who) { W.unsupported.push(JSON.stringify(filter)); return J({ object: "error", status: 400, code: "validation_error", message: "mock: unsupported filter" }, 400); }
      return J(list(W.tasks.filter((t) => (t.properties[filter.property]?.people || []).some((u) => norm(u.id) === norm(who)))));
    }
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
const usersCalls = () => W.log.filter((l) => l.method === "GET" && /^\/v1\/users/.test(l.p)).length;
const boardQueries = () => W.log.filter((l) => l.method === "POST" && norm(l.p.split("/")[3]) === norm(DS.board)).length;

// ---------------------------------------------------------------- runner
let isoN = 0, failures = 0, scenarios = 0;
// The session carries what the access row held at LOGIN (No(), fragment 28); sessionNotion* model a link cleared since.
const session = (u) => ({ email: u.email, name: u.name, level: u.level, divisi: "Media", notionEmail: u.sessionNotionEmail ?? "", notionId: u.sessionNotionId ?? "" });
async function runCase(mod, id, world, body) {
  const iso = await mod(id);
  W = { rows: [], tasks: [], members: [], log: [], unexpected: [], unsupported: [], ...world };
  const env = F.newEnv(F.createKV({}));
  const checks = [];
  const ck = (ok, label, info = "") => (checks.push({ ok: !!ok, label, info: String(info) }), !!ok);
  const as = async (u) => F.sessionCookie(session(u));
  const mine = async (u) => F.call(iso, env, "GET", "/api/tasks/mine", { cookie: await as(u) });
  const patch = async (u, n) => F.call(iso, env, "PATCH", "/api/tasks/" + norm(tid(n)), { cookie: await as(u), body: { status: "Done" } });
  await F.quiet(async () => {
    try { await body({ ck, mine, patch }); } catch (e) { ck(false, EXC, (e && (e.stack || e.message)) || e); }
  });
  ck(W.unexpected.length === 0, "no network access outside the Notion mock", W.unexpected.join(","));
  ck(W.unsupported.length === 0, "every Task Board filter is modelled by the mock", W.unsupported.join(" | "));
  return { id, checks };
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
const taskIds = (r) => ((r.json && r.json.tasks) || []).map((t) => norm(t.id));
const row = (u, extra = {}) => ({ ...u, ...extra });

// ---------------------------------------------------------------- cases
const EXC = "case completed without an exception";
const L = {
  idList: "cleared Akun Notion: tasks/mine no longer lists the tasks of the old Notion id",
  idPatch: "cleared Akun Notion: PATCH tasks on the old Notion id's task is refused (403)",
  emUsers: "cleared Email Notion: /users is not matched with the old address (no access to another member's task)",
  emPatch: "cleared Email Notion: PATCH tasks on the other member's task is refused (403)",
};
const CASES = {
  // Control: the link is still in the access row -> identical behaviour to the baseline.
  "linked-row-control": [{ rows: [row(S1, { notionId: ID.s1 })], tasks: [task(1, [[ID.s1, S1.email]]), task(2, [[ID.other, OT.email]])] }, async ({ ck, mine, patch }) => {
    const r = await mine({ ...S1, sessionNotionId: ID.s1 });
    ck(linked(r) && JSON.stringify(taskIds(r)) === JSON.stringify([norm(tid(1))]), "linked account lists its own task", taskIds(r));
    ck((await patch({ ...S1, sessionNotionId: ID.s1 }, 1)).status === 200, "linked account may update its own task");
    ck((await patch({ ...S1, sessionNotionId: ID.s1 }, 2)).status === 403, "and not someone else's task");
    ck(usersCalls() === 0, "no /users lookup for a linked account", usersCalls());
  }],
  // Control: the administrator re-linked the account; the current row id wins over the session id (baseline behaviour too).
  "relinked-row-wins": [{ rows: [row(S1, { notionId: ID.fresh })], tasks: [task(3, [[ID.old, OLD_NOTION_EMAIL]]), task(4, [[ID.fresh, S1.email]])] }, async ({ ck, mine, patch }) => {
    const s = { ...S1, sessionNotionId: ID.old };
    ck(JSON.stringify(taskIds(await mine(s))) === JSON.stringify([norm(tid(4))]), "the current Akun Notion is used, not the session id");
    ck((await patch(s, 4)).status === 200 && (await patch(s, 3)).status === 403, "ownership follows the current row");
  }],
  // SEC-04: the administrator CLEARED Akun Notion; the session still carries the old id.
  "stale-notion-id": [{ rows: [row(S1)], tasks: [task(3, [[ID.old, OLD_NOTION_EMAIL]])] }, async ({ ck, mine, patch }) => {
    const s = { ...S1, sessionNotionId: ID.old };
    const r = await mine(s);
    ck(r.status === 200 && !taskIds(r).includes(norm(tid(3))), L.idList, taskIds(r));
    ck(unlinked(r), "the account is reported as not linked", r.json && r.json.linked);
    ck((await patch(s, 3)).status === 403, L.idPatch);
  }],
  // SEC-04: the administrator CLEARED Email Notion and the old address is now another workspace member's account.
  "stale-notion-email": [{ rows: [row(S1), row(OT)], members: [[ID.other, OLD_NOTION_EMAIL]], tasks: [task(5, [[ID.other, OLD_NOTION_EMAIL]])] }, async ({ ck, mine, patch }) => {
    const s = { ...S1, sessionNotionEmail: OLD_NOTION_EMAIL };
    const r = await mine(s);
    ck(r.status === 200 && !taskIds(r).includes(norm(tid(5))), L.emUsers, taskIds(r));
    ck((await patch(s, 5)).status === 403, L.emPatch);
  }],
  // Both fields cleared at once; resource use stays bounded (no extra Notion requests per request).
  "stale-both-bounded": [{ rows: [row(S1)], members: [[ID.other, OLD_NOTION_EMAIL]], tasks: [task(3, [[ID.old, OLD_NOTION_EMAIL]]), task(5, [[ID.other, OLD_NOTION_EMAIL]])] }, async ({ ck, mine, patch }) => {
    const s = { ...S1, sessionNotionId: ID.old, sessionNotionEmail: OLD_NOTION_EMAIL };
    const r = await mine(s);
    ck(r.status === 200 && taskIds(r).length === 0, "no task of the old id or the old address is listed", taskIds(r));
    ck((await patch(s, 3)).status === 403 && (await patch(s, 5)).status === 403, "no task of the old id or address can be updated");
    ck(usersCalls() <= 1, "at most one (cached) /users lookup for the whole case", usersCalls());
    ck(boardQueries() <= 2, "Task Board reads bounded (guest-identity load only, no filtered query for an unlinked account)", boardQueries());
  }],
  // Deactivation still wins over everything (baseline behaviour, unchanged).
  "inactive-row": [{ rows: [row(S1, { active: false, notionId: ID.s1 })], tasks: [task(1, [[ID.s1, S1.email]])] }, async ({ ck, mine, patch }) => {
    const s = { ...S1, sessionNotionId: ID.s1 };
    ck((await mine(s)).status === 401 && (await patch(s, 1)).status === 401, "inactive account: no task read or write (401)");
  }],
};

// ---------------------------------------------------------------- run on the exact artifact (controls)
const exactIso = (name) => artifact.reload(`${name}-${++isoN}`);
const control = {};
for (const [id, [world, body]] of Object.entries(CASES)) { const r = await runCase(exactIso, id, world, body); control[id] = r; report(r); }

// ---------------------------------------------------------------- mutant: restore the pre-SEC-04 session fallback
const FIXED = 'notionId: u.notionId || "",\n      notionEmail: u.notionEmail || "",';
const OLD = 'notionId: u.notionId || a.notionId || "",\n      notionEmail: u.notionEmail || a.notionEmail || "",';
const TARGETS = [["stale-notion-id", L.idList], ["stale-notion-id", L.idPatch], ["stale-notion-email", L.emUsers], ["stale-notion-email", L.emPatch]];
{
  const occurrences = TEXT.split(FIXED).length - 1;
  const checks = [{ ok: occurrences === 1, label: "mutation anchor occurs exactly once in the artifact", info: occurrences }];
  if (occurrences === 1) {
    const p = path.join(tmpDir(), "worker-mut-sec04-session-fallback.mjs");
    fs.writeFileSync(p, TEXT.replace(FIXED, OLD));
    const mutIso = (n) => import(pathToFileURL(p).href + `?iso=${n}-${++isoN}`);
    const runs = {};
    for (const [c, label] of TARGETS) {
      const pick = (r) => r.checks.filter((x) => x.label === label);
      const ctl = pick(control[c]), ctlOk = ctl.length === 1 && ctl[0].ok && control[c].checks.every((x) => x.ok);
      checks.push({ ok: ctlOk, label: `control: ${c} passes on the exact artifact, including "${label}"` });
      runs[c] = runs[c] || (await runCase(mutIso, c, CASES[c][0], CASES[c][1]));
      const m = pick(runs[c]), fatal = runs[c].checks.some((x) => !x.ok && x.label === EXC);
      checks.push({ ok: m.length === 1 && !m[0].ok && !fatal, label: `mutant fails "${label}"`, info: m.length === 1 && !m[0].ok ? "" : "NOT DETECTED" });
    }
  }
  report({ id: "mutant-session-fallback-restored", checks });
}

console.log(`\nSEC-04: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
