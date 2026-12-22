// SEC-05 — access list fail-open (docs/SECURITY-BACKLOG-SEC-01-03.md, SEC-05; fix: docs/SEC-05-ACCESS-LIST-FAIL-CLOSED.md)
//
// Before SEC-05, Ei() (fragment 26) returned the session as-is when the access list could not be read
// (`catch { return a; }`), so a deactivated or demoted account kept its old level for every /api request during a Notion
// outage. Owner decision 16-12-2026 (option B): fail closed for writes and Koordinator-level requests; plain reads by
// other levels keep the previous behaviour. Ei() marks the user object (mcAclVerified) only when the access decision was
// made from an access list obtained in this request (fresh or valid cache), including the ADMIN_EMAILS fallback; the /api
// dispatcher (fragment 29, mcAclGate) answers 503 otherwise.
//
// Offline only: synthetic people, a Notion mock (no other host allowed), session cookies signed by the test harness.
// Each case runs in a fresh isolate of the generated artifact (dist/worker.js). Each mutant must fail the intended
// assertion while the controls pass on the exact artifact.
// Run: node alat-uji/sec05/test-access-list-fail-closed.mjs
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
      return W.accessFault
        ? J({ object: "error", status: 503, code: "service_unavailable", message: "mock: access list unavailable" }, 503)
        : J(list(W.rows.map(accessRow)));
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
const otherNotion = () => W.log.length - accessQueries();

// ---------------------------------------------------------------- runner
let isoN = 0, failures = 0, scenarios = 0;
const session = (u, extra = {}) => ({ email: u.email, name: u.name, level: u.level, divisi: "Media", notionEmail: "", notionId: u.notionId || "", ...extra });
async function runCase(mod, id, world, body) {
  const iso = await mod(id);
  W = { rows: [S1, KO], tasks: [task(1, [[S1.notionId, S1.email]])], accessFault: false, log: [], unexpected: [], writes: 0, ...world };
  const env = { ...F.newEnv(F.createKV({})), ADMIN_EMAILS: AD.email };
  const checks = [];
  const ck = (ok, label, info = "") => (checks.push({ ok: !!ok, label, info: String(info) }), !!ok);
  const req = async (u, method, p, o = {}) => F.call(iso, env, method, p, { cookie: await F.sessionCookie(session(u, o.claim)), ...(o.body !== undefined ? { body: o.body } : {}), headers: o.headers || {} });
  const api = {
    ck,
    fault: (on) => { W.accessFault = on; },
    reset: () => { W.log.length = 0; W.writes = 0; },
    patchTask: (u, n, o = {}) => req(u, "PATCH", "/api/tasks/" + norm(tid(n)), { body: { status: "Done" }, ...o }),
    mine: (u, o = {}) => req(u, "GET", "/api/tasks/mine", o),
    usageGet: (u, o = {}) => req(u, "GET", "/api/usage?days=1", o),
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
const L = {
  write: "access list unreadable: Staff write refused with 503 before any route runs (no page read or write)",
  usageWrite: "access list unreadable: telemetry POST refused with 503",
  staffRead: "access list unreadable: plain Staff read keeps the previous behaviour (200)",
  koorRead: "access list unreadable: Koordinator-level read on session claims refused with 503",
  viewAs: "access list unreadable: Koordinator \"Lihat sebagai\" read refused with 503",
  claimed: "client-claimed verification fields and headers are ignored (503, no write)",
  cached: "valid cached access list counts as verified: write allowed during the outage",
  adminRead: "ADMIN_EMAILS fallback after a successful read is verified: Koordinator-level read allowed",
  adminWrite: "ADMIN_EMAILS fallback after a successful read is verified: write allowed",
};
const CASES = {
  // Control: access list readable -> unchanged behaviour.
  "readable-control": [{}, async ({ ck, patchTask, mine, usageGet, usagePost }) => {
    ck((await patchTask(S1, 1)).status === 200, "Staff may update its own task");
    ck((await mine(S1)).status === 200, "Staff read 200");
    const u = await usageGet(KO);
    ck(u.status === 200, "Koordinator usage read 200", st(u));
    ck((await usagePost(S1)).status === 200, "telemetry POST 200");
  }],
  "fault-staff-write": [{ accessFault: true }, async ({ ck, patchTask, usagePost, reset }) => {
    reset();
    const r = await patchTask(S1, 1);
    ck(refused(r) && otherNotion() === 0 && W.writes === 0, L.write, `${st(r)} other=${otherNotion()} writes=${W.writes}`);
    ck(refused(await usagePost(S1)), L.usageWrite);
  }],
  "fault-staff-read": [{ accessFault: true }, async ({ ck, mine }) => {
    const r = await mine(S1);
    ck(r.status === 200, L.staffRead, st(r));
  }],
  "fault-koordinator-read": [{ accessFault: true }, async ({ ck, usageGet, mine, reset }) => {
    reset();
    const r = await usageGet(KO);
    ck(refused(r) && otherNotion() === 0, L.koorRead, st(r));
    const v = await mine(KO, { headers: { "X-View-As": S1.email } });
    ck(refused(v), L.viewAs, st(v));
  }],
  "fault-claimed-marker": [{ accessFault: true }, async ({ ck, patchTask, reset }) => {
    reset();
    const r = await patchTask(S1, 1, { claim: { mcAclVerified: true, mcAclOk: true, verified: true, aclVerified: true }, headers: { "X-View-As-Edit": "1", "X-MC-Verified": "1" } });
    ck(refused(r) && W.writes === 0, L.claimed, st(r));
  }],
  "fault-after-valid-cache": [{}, async ({ ck, fault, mine, patchTask }) => {
    ck((await mine(S1)).status === 200, "cache warmed by a read");
    fault(true);
    const r = await patchTask(S1, 1);
    ck(r.status === 200 && accessQueries() === 1, L.cached, `${st(r)} q=${accessQueries()}`);
  }],
  "admin-emails-fallback": [{}, async ({ ck, usageGet, usagePost }) => {
    const g = await usageGet(AD);
    ck(g.status === 200, L.adminRead, st(g));
    const p = await usagePost(AD);
    ck(p.status === 200, L.adminWrite, st(p));
  }],
  // Deactivation still wins over everything (baseline behaviour, unchanged).
  "inactive-row": [{ rows: [{ ...S1, active: false }, KO] }, async ({ ck, patchTask, mine }) => {
    ck((await patchTask(S1, 1)).status === 401 && (await mine(S1)).status === 401, "inactive account: 401 (unchanged)");
  }],
};

// ---------------------------------------------------------------- run on the exact artifact (controls)
const exactIso = (name) => artifact.reload(`${name}-${++isoN}`);
const control = {};
for (const [id, [world, body]] of Object.entries(CASES)) { const r = await runCase(exactIso, id, world, body); control[id] = r; report(r); }

// ---------------------------------------------------------------- mutants
// [name, anchor, replacement, [[case, label]]]
const MUTANTS = [
  ["gate-removed", "let aclStop = mcAclGate(a, l, strictAcl);", "let aclStop = null;", [["fault-staff-write", L.write], ["fault-koordinator-read", L.koorRead], ["fault-claimed-marker", L.claimed]]],
  ["marker-on-fallback", "  } catch {\n    return a;\n  }", "  } catch {\n    return (mcAclVerified.add(a), a);\n  }", [["fault-staff-write", L.write], ["fault-koordinator-read", L.koorRead]]],
  ["koordinator-read-exempt", "(a.method === \"GET\" && l.level !== \"Koordinator\")", "a.method === \"GET\"", [["fault-koordinator-read", L.koorRead]]],
  ["reads-fail-closed-too", "(a.method === \"GET\" && l.level !== \"Koordinator\")", "!1", [["fault-staff-read", L.staffRead]]],
  ["admin-fallback-unmarked", "n.includes(a.email) ? (mcAclVerified.add(a), a) : null", "n.includes(a.email) ? a : null", [["admin-emails-fallback", L.adminWrite]]],
  ["cache-not-verified", "return (mcAclOk.add(v), mcAclVerified.add(v), v);", "return (mcAclOk.add(v), v);", [["fault-after-valid-cache", L.cached]]],
];
const pick = (r, label) => r.checks.filter((c) => c.label === label);
for (const [name, from, to, targets] of MUTANTS) {
  const occurrences = TEXT.split(from).length - 1;
  const checks = [{ ok: occurrences === 1, label: "mutation anchor occurs exactly once in the artifact", info: occurrences }];
  if (occurrences === 1) {
    const p = path.join(tmpDir(), `worker-mut-sec05-${name}.mjs`);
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

console.log(`\nSEC-05: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
