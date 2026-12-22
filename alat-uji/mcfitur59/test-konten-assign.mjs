// MCFITUR-59 — Kalender & Konten Sosmed: content assignment (POST /api/konten/<id>/assign), its notifications, the
// removal of the Repliz integration and the frontend wiring (Caption / Brief, Dokumen & Link Tugas, card actions).
//
// Owner decisions (16 Des 2026):
//   D1 only VERIFIED Koordinator and VERIFIED PIC Media assign (REC-02D unchanged: Media Staff never changes Assignee);
//   D2 (final, owner 16-12-2026) pickable = active PIC / Staff of the MEDIA division only; cross-division assignment is not
//      approved; never volunteers, Pembina or Koordinator rows. The picker reads GET /api/konten/kandidat (name, email,
//      level, divisi only — no WhatsApp), with the same authorization as the assignment;
//   replacement semantics: the client sends the Assignee ids it showed (base); a changed Assignee → 409, no write;
//   notifications only after the confirmed write; a failure never undoes it, is never retried and is reported as a count;
//   D3 documents & links are stored in a new Text column "Dokumen & Link Tugas" (added by the owner in Notion);
//   D4 Repliz is removed from the code entirely (route, /api/me flag, frontend module and scheduling button).
//   D5 (PIC Media / Media Staff delete + restore) was NOT approved (owner review of PR #83, 16 Des 2026): the
//      REC-02D delete/restore rules stay unchanged — only the Koordinator trashes / restores Content rows.
// Corrections PF-1..PF-3 (owner authorization for the PR #83 correction batch):
//   PF-1 /api/me keeps its "repliz" field (always false, no KV read) for API compatibility;
//   PF-2 no new delete / restore rights (see D5);
//   PF-3 assignment requires an assigner verified from the access list in the same request (mcAclOk): a stale session
//        (access-list read failure) is refused for Koordinator and PIC Media alike.
//   PF-4 document links pass through the existing URL allowlist Z() and attribute escaping k() (behavioural tests below).
// Staff Media document editing stays read-only (row-level assignee check would need a REC-02D lock/allowlist redesign).
// Runs the real dist/worker.js request handler against an in-process Notion mock (one fresh isolate per case). No
// production, no real Notion, Google, Zoom, email or push; every identity is synthetic.
// Requires a built artifact (node scripts/build.mjs). Run: node alat-uji/mcfitur59/test-konten-assign.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import vm from "node:vm";
import { F, ROOT, loadArtifact, tmpDir } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact();
const TEXT = artifact.bytes.toString("utf8");
const decodeFn = (src) => {
  const fm = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  return fm ? zlib.gunzipSync(Buffer.from(fm[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";
};
const APP = decodeFn(TEXT);

// ---------------------------------------------------------------- synthetic world
const norm = (s) => String(s || "").replace(/-/g, "").toLowerCase();
const DS = { access: "42a66c05-68f8-81bb-9ace-000b18e88535", content: "dbc66c05-68f8-829d-b1a6-8728a27584d4", other: "99999999-0000-4000-8000-000000000099" };
const ROW = { c: "59000000-0000-4000-8000-000000000001", x: "59000000-0000-4000-8000-000000000003" };
const nid = (n) => `bbbbbbbb-0000-4000-8000-${String(n).padStart(12, "0")}`;
const u = (n, level, divisi, extra = {}) => ({ email: `mc59.${n}@example.test`, name: `Pengguna Uji ${n}`, level, divisi, notionId: nid(n), rowId: `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`, ...extra });
const KO = u(1, "Koordinator", "Koordinator"), PIC = u(2, "PIC", "Media"), ST = u(3, "Staff", "Media"), VO = u(4, "Volunteer", "Media"),
  SP = u(6, "Staff", "Program"), PP = u(7, "PIC", "Program"), IN = u(8, "Staff", "Program", { active: false }),
  NL = u(9, "Staff", "Komunitas", { notionId: "" }), NU = u(10, "PIC", "Komunitas", { notionId: "", notionEmail: "mc59.ws10@example.test" }), PB = u(11, "Pembina", "Media"),
  SM2 = u(12, "Staff", "Media"), NLM = u(13, "Staff", "Media", { notionId: "" }), NUM = u(14, "PIC", "Media", { notionId: "", notionEmail: "mc59.ws14@example.test" }),
  INM = u(15, "Staff", "Media", { active: false });
const PEOPLE = [KO, PIC, ST, VO, SP, PP, IN, NL, NU, PB, SM2, NLM, NUM, INM];
const USERS = [
  { object: "user", type: "person", id: nid(10), name: "Pengguna Uji 10", person: { email: "mc59.ws10@example.test" } },
  { object: "user", type: "person", id: nid(14), name: "Pengguna Uji 14", person: { email: "mc59.ws14@example.test" } },
];

const rt = (t) => (t ? [{ type: "text", plain_text: t, text: { content: t } }] : []);
const CONTENT_SCHEMA = () => ({
  "Content Title": { id: "title", type: "title", title: {} },
  Caption: { id: "p_cap", type: "rich_text", rich_text: {} },
  Assignee: { id: "p_assignee", type: "people", people: {} },
  "Dokumen & Link Tugas": { id: "p_docs", type: "rich_text", rich_text: {} },
});
const person = (p) => ({ object: "user", id: p.notionId, name: p.name, person: { email: p.email } });
const contentProps = (assigned = []) => ({
  "Content Title": { id: "title", type: "title", title: rt("Konten uji 59") },
  Caption: { id: "p_cap", type: "rich_text", rich_text: rt("Brief lama") },
  Assignee: { id: "p_assignee", type: "people", people: assigned },
  "Dokumen & Link Tugas": { id: "p_docs", type: "rich_text", rich_text: [] },
});
const page = (id, ds, properties) => ({ object: "page", id, url: "", created_time: "2026-12-01T00:00:00.000Z", last_edited_time: "2026-12-01T00:00:00.000Z", parent: { type: "data_source_id", data_source_id: ds }, properties });
const accessRow = (p) => ({
  object: "page", id: p.rowId, url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z",
  properties: {
    Nama: { type: "title", title: rt(p.name) },
    Email: { type: "email", email: p.email },
    "Email Notion": { type: "email", email: p.notionEmail || null },
    "Akun Notion": { type: "people", people: p.notionId ? [{ object: "user", id: p.notionId, name: p.name }] : [] },
    Level: { type: "select", select: { name: p.level } },
    Divisi: { type: "select", select: { name: p.divisi } },
    Aktif: { type: "checkbox", checkbox: p.active !== false },
    "Peran Khusus": { type: "multi_select", multi_select: [] },
    WhatsApp: { type: "phone_number", phone_number: "081200000000" },
  },
});

// ---------------------------------------------------------------- Notion mock (one world per case)
let W = null;
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const list = (results) => ({ object: "list", results, has_more: false, next_cursor: null });
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String((input && input.url) || input));
  const method = (init.method || (input && input.method) || "GET").toUpperCase(), p = url.pathname;
  if (url.host !== "api.notion.com") { W.unexpected.push(url.host); throw new TypeError("network disabled (unexpected host)"); }
  const body = init.body ? JSON.parse(init.body) : null;
  W.log.push({ method, p, body });
  const id = p.split("/")[3];
  if (method === "POST" && /^\/v1\/data_sources\/[^/]+\/query$/.test(p)) {
    if (norm(id) === norm(DS.access)) return W.aclFail ? J({ object: "error", status: 503, code: "service_unavailable", message: "mock" }, 503) : J(list(W.people.map(accessRow)));
    return J(list(Object.values(W.pages).filter((pg) => norm(pg.parent.data_source_id) === norm(id))));
  }
  if (method === "GET" && /^\/v1\/data_sources\/[^/]+$/.test(p)) {
    return norm(id) === norm(DS.content) ? J({ object: "data_source", id, title: rt("Content"), parent: { type: "workspace", workspace: true }, properties: CONTENT_SCHEMA() }) : J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
  }
  if (method === "GET" && p.startsWith("/v1/users")) return J(list(W.users));
  if (/^\/v1\/pages\/[^/]+$/.test(p)) {
    const pg = Object.values(W.pages).find((x) => norm(x.id) === norm(id));
    if (!pg) return J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
    if (method === "PATCH" && body?.properties?.Assignee) {
      const ids = body.properties.Assignee.people.map((q) => q.id);
      pg.properties.Assignee.people = ids.map((i) => { const who = PEOPLE.find((z) => norm(z.notionId) === norm(i)) || { notionId: i, name: "?", email: null }; return person(who); });
    }
    return J(pg);
  }
  W.unmodelled.push(method + " " + p);
  return J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
};
const curIds = (row) => ((Object.values(W.pages).find((p) => norm(p.id) === norm(row))?.properties?.Assignee?.people) || []).map((q) => q.id);
const writes = () => W.log.filter((l) => (l.method === "PATCH" && /^\/v1\/pages\//.test(l.p)) || (l.method === "POST" && l.p === "/v1/pages"));
const pageReads = () => W.log.filter((l) => l.method === "GET" && /^\/v1\/pages\//.test(l.p)).length;
const usersCalls = () => W.log.filter((l) => l.method === "GET" && l.p.startsWith("/v1/users")).length;
const writtenIds = () => { const w = writes(); return w.length === 1 ? (w[0].body?.properties?.Assignee?.people || []).map((q) => q.id).sort().join(",") : `(${w.length} writes)`; };

// ---------------------------------------------------------------- runner
const EXC = "case completed without an exception";
let isoN = 0, failures = 0, scenarios = 0;
// like the real login cookie (the No() user object), the session carries divKey; a verified request replaces it from the
// access row (Ei), a stale session (access list unreadable) keeps the cookie values
const session = (p) => ({ email: p.email, name: p.name, level: p.level, divisi: p.divisi, divKey: String(p.divisi).toLowerCase() });
async function runCase(mod, id, world, body) {
  const iso = await mod(id);
  W = { people: PEOPLE, users: USERS, log: [], unexpected: [], unmodelled: [], ...world };
  W.pages = { c: page(ROW.c, DS.content, contentProps(world.assigned || [])), x: page(ROW.x, DS.other, { Name: { id: "title", type: "title", title: rt("Lain") } }) };
  const kv = F.createKV({}, world.kvFaults ? { faults: world.kvFaults } : undefined);
  const env = F.newEnv(kv);
  const checks = [];
  const ck = (ok, label, info = "") => (checks.push({ ok: !!ok, label, info: String(info) }), !!ok);
  const call = async (who, method, p, b, headers) => F.call(iso, env, method, p, { cookie: await F.sessionCookie(session(who)), ...(headers ? { headers } : {}), ...(b !== undefined ? { body: b } : {}) });
  const notif = (p) => { const v = kv.store.get("notif:" + p.email); return v ? JSON.parse(v) : []; };
  const api = {
    ck, notif, reset: () => { W.log.length = 0; },
    // base = the Assignee ids the form showed; default: the current value (a freshly opened form); null: omitted
    assign: (who, row, emails, base) => call(who, "POST", `/api/konten/${row}/assign`, base === null ? { emails } : { emails, base: base === undefined ? curIds(row) : base }),
    candidates: (who) => call(who, "GET", "/api/konten/kandidat"),
    get: (who, p) => call(who, "GET", p),
    del: (who, row) => call(who, "DELETE", `/api/rows/${row}`),
    restore: (who, row) => call(who, "POST", `/api/rows/${row}/restore`, {}),
    viewAs: (who, as, method, p, edit) => call(who, method, p, undefined, { "X-View-As": as.email, ...(edit ? { "X-View-As-Edit": "1" } : {}) }),
  };
  const q = await F.quiet(async () => {
    try { await body(api); } catch (e) { ck(false, EXC, (e && (e.stack || e.message)) || e); }
  });
  ck(W.unexpected.length === 0, "no network access outside the Notion mock", W.unexpected.join(","));
  return { id, checks, logs: q.lines };
}
const report = (r) => {
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${r.id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const st = (r) => `${r.status} ${(r.json && r.json.error) || ""}`;
const sorted = (...p) => p.map((z) => z.notionId).sort().join(",");

const L = {
  koorWrite: "Koordinator assigns Media PIC/Staff: one write with exactly their Notion ids",
  koorNotif: "every newly assigned person (not the assigner) gets one in-app notification linking to the content",
  staffDenied: "Media Staff cannot assign (403) and nothing is read or written",
  otherPicDenied: "PIC of another division cannot assign (403), no write",
  volunteerRejected: "a volunteer cannot be assigned (400), no write",
  pembinaRejected: "a Pembina / Koordinator row cannot be assigned (400), no write",
  inactiveRejected: "an inactive member cannot be assigned (400), no write",
  missingNotion: "member without Akun Notion and no workspace match: 400 naming Akun Notion, no write",
  onlyNew: "only newly assigned people are notified (already assigned: none)",
  nonContent: "a row outside the Content data source is refused (403), no write",
  picMediaNoDelete: "PIC Media: no canDelete on Content, cannot trash or restore a Content row (403), no write (REC-02D unchanged)",
  otherPicNoDelete: "PIC of another division: no canDelete, cannot trash a Content row (403), no write",
  staffNoDelete: "Media Staff: no canDelete on Content, cannot trash or restore a Content row (403), no write (REC-02D unchanged)",
  viewAsStaff: "Koordinator viewing as Media Staff sees the Staff's real Content rights (canEdit true, canDelete false)",
  viewAsReadOnly: "view-as without 'Boleh mengubah' cannot trash (refused, no write)",
  viewAsNoDelete: "view-as Media Staff with 'Boleh mengubah' still cannot trash (Staff has no delete right), no write",
  staleKoor: "stale Koordinator session (access list unreadable) cannot assign (403), no page read, no write",
  stalePic: "stale PIC Media session (access list unreadable) cannot assign (403), no page read, no write",
  meCompat: "/api/me keeps the repliz field, always false (API compatibility, PF-1)",
  notifFail: "notification write failure after the assignment: assignment saved once (200), no retry, failure reported as a count (notifyFailed)",
  crossDivision: "PIC / Staff of another division cannot be assigned (400), no write",
  candKoor: "Koordinator: candidate list = active PIC/Staff of Media only, fields name/email/level/divisi only (no WhatsApp)",
  candDenied: "Media Staff, PIC of another division and volunteers cannot read the candidate list (403)",
  staleBase: "stale form (Assignee changed since it was opened) → 409, no write",
  raceSecond: "two forms opened together: the second save is refused (409) and the first assignment is kept",
  baseMissing: "assignment without the base Assignee ids → 400, no write",
  staleCand: "stale session cannot read the candidate list (403)",
  sec05Koor: "SEC-05: stale Koordinator assign refused with 503 before any page read or write",
  sec05Pic: "SEC-05: stale PIC Media assign refused with 503 before any page read or write",
  sec05CandKoor: "SEC-05: stale Koordinator candidate list refused with 503 (Koordinator-level request), no page read",
  sec05CandPic: "SEC-05: stale PIC Media candidate list still refused by the MCFITUR-59 guard (403; plain non-Koordinator read passes the gate by design), no page read",
  volunteerNoDelete: "Media Volunteer: no canDelete, cannot trash a Content row (403), no write",
};

const CASES = {
  // "Lihat sebagai" (X-View-As) must show a Media Staff member's real Content rights; writes still need X-View-As-Edit
  "view-as-staff": [{ assigned: [] }, async ({ ck, viewAs, reset }) => {
    reset();
    const r = await viewAs(KO, ST, "GET", `/api/db/${DS.content}?all=1`);
    ck(r.status === 200 && r.json?.canEdit === true && r.json?.canDelete === false, L.viewAsStaff, `${st(r)} e=${r.json?.canEdit} d=${r.json?.canDelete}`);
    reset();
    const ro = await viewAs(KO, ST, "DELETE", `/api/rows/${ROW.c}`);
    ck(ro.status >= 400 && writes().length === 0, L.viewAsReadOnly, st(ro));
    reset();
    const ed = await viewAs(KO, ST, "DELETE", `/api/rows/${ROW.c}`, true);
    ck(ed.status === 403 && writes().length === 0, L.viewAsNoDelete, st(ed));
  }],
  // D5 not approved: REC-02D delete / restore rules unchanged — only the Koordinator trashes / restores Content rows
  "delete-permission": [{ assigned: [] }, async ({ ck, get, del, restore, reset }) => {
    const flag = async (who) => (await get(who, `/api/db/${DS.content}?all=1`)).json?.canDelete;
    reset();
    const pf = await flag(PIC), d = await del(PIC, ROW.c), r = await restore(PIC, ROW.c);
    ck(pf === false && d.status === 403 && r.status === 403 && writes().length === 0, L.picMediaNoDelete, `${pf} ${st(d)} ${st(r)} writes=${writes().length}`);
    reset();
    const of = await flag(PP), od = await del(PP, ROW.c);
    ck(of !== true && od.status === 403 && writes().length === 0, L.otherPicNoDelete, `${of} ${st(od)}`);
    reset();
    const sf = await flag(ST), sd = await del(ST, ROW.c), sr = await restore(ST, ROW.c);
    ck(sf === false && sd.status === 403 && sr.status === 403 && writes().length === 0, L.staffNoDelete, `${sf} ${st(sd)} ${st(sr)} writes=${writes().length}`);
    reset();
    const vf = await flag(VO), vd = await del(VO, ROW.c);
    ck(vf !== true && vd.status === 403 && writes().length === 0, L.volunteerNoDelete, `${vf} ${st(vd)}`);
    reset();
    const kd = await del(KO, ROW.c);
    ck(kd.status === 200 && writes().length === 1, "Koordinator still trashes a Content row (unchanged)", st(kd));
    reset();
    const kr = await restore(KO, ROW.c);
    ck(kr.status === 200 && writes().length === 1 && writes()[0].body?.in_trash === false, "Koordinator still restores a Content row (unchanged)", st(kr));
  }],
  // PF-3: the assigner must be verified from the access list in this request; with the list unreadable, Ei() falls back
  // to the session — that unverified identity must never assign, whatever level the cookie claims
  "stale-session": [{ assigned: [], aclFail: true }, async ({ ck, assign, candidates, reset }) => {
    reset();
    const k = await assign(KO, ROW.c, [ST.email]);
    ck(k.status === 403 && pageReads() === 0 && writes().length === 0, L.staleKoor, st(k) + ` reads=${pageReads()}`);
    reset();
    const p = await assign(PIC, ROW.c, [ST.email]);
    ck(p.status === 403 && pageReads() === 0 && writes().length === 0, L.stalePic, st(p) + ` reads=${pageReads()}`);
    const c = await candidates(KO), c2 = await candidates(PIC);
    ck(c.status === 403 && c2.status === 403, L.staleCand, st(c) + " / " + st(c2));
  }],
  // SEC-05 (outer layer, exact artifact): the /api dispatcher gate refuses writes and Koordinator-level requests with 503
  // before any route runs. "stale-session" above checks the inner MCFITUR-59 guard on INNER_BASE (gate neutralized).
  "stale-session-sec05": [{ assigned: [], aclFail: true }, async ({ ck, assign, candidates, reset }) => {
    const SEC05 = /Daftar akses sedang tidak bisa dibaca/, gated = (r) => r.status === 503 && SEC05.test(r.json?.error || "");
    reset();
    const k = await assign(KO, ROW.c, [ST.email]);
    ck(gated(k) && pageReads() === 0 && writes().length === 0, L.sec05Koor, st(k) + ` reads=${pageReads()}`);
    reset();
    const p = await assign(PIC, ROW.c, [ST.email]);
    ck(gated(p) && pageReads() === 0 && writes().length === 0, L.sec05Pic, st(p) + ` reads=${pageReads()}`);
    reset();
    const c = await candidates(KO);
    ck(gated(c) && pageReads() === 0 && writes().length === 0, L.sec05CandKoor, st(c) + ` reads=${pageReads()}`);
    reset();
    const c2 = await candidates(PIC);
    ck(c2.status === 403 && pageReads() === 0 && writes().length === 0, L.sec05CandPic, st(c2) + ` reads=${pageReads()}`);
  }],
  // notifications are written after the single Assignee update: a failing notification store must not fail or repeat it
  "notif-failure": [{ assigned: [], kvFaults: { put: (k) => String(k).startsWith("notif:") } }, async ({ ck, assign, reset }) => {
    reset();
    const r = await assign(KO, ROW.c, [ST.email]);
    ck(r.status === 200 && writes().length === 1 && writtenIds() === sorted(ST) && r.json?.notifyFailed === 1 && r.json?.notified === 0, L.notifFail, st(r) + " " + writtenIds() + ` notified=${r.json?.notified} failed=${r.json?.notifyFailed}`);
  }],
  "candidates": [{ assigned: [] }, async ({ ck, candidates, reset }) => {
    reset();
    const k = await candidates(KO), p = await candidates(PIC);
    const em = (r) => (r.json?.members || []).map((m) => m.email).sort().join(","), want = [PIC, ST, SM2, NLM, NUM].map((z) => z.email).sort().join(",");
    const keysOk = (k.json?.members || []).length > 0 && (k.json?.members || []).every((m) => Object.keys(m).sort().join(",") === "divisi,email,level,name");
    ck(k.status === 200 && em(k) === want && keysOk && writes().length === 0 && pageReads() === 0, L.candKoor, st(k) + " " + em(k));
    ck(p.status === 200 && em(p) === want, "PIC Media gets the same candidate list", st(p));
    const s1 = await candidates(ST), s2 = await candidates(PP), s3 = await candidates(VO);
    ck(s1.status === 403 && s2.status === 403 && s3.status === 403, L.candDenied, [s1, s2, s3].map(st).join(" / "));
  }],
  "concurrency": [{ assigned: [person(PIC)] }, async ({ ck, assign, reset, notif }) => {
    reset();
    const s0 = await assign(KO, ROW.c, [PIC.email, ST.email], []);
    ck(s0.status === 409 && writes().length === 0, L.staleBase, st(s0));
    reset();
    const m = await assign(KO, ROW.c, [ST.email], null);
    ck(m.status === 400 && writes().length === 0, L.baseMissing, st(m));
    reset();
    const opened = [PIC.notionId];
    const a = await assign(KO, ROW.c, [PIC.email, ST.email], opened), b = await assign(PIC, ROW.c, [PIC.email, SM2.email], opened);
    ck(a.status === 200 && b.status === 409 && writes().length === 1 && curIds(ROW.c).sort().join(",") === sorted(PIC, ST) && notif(SM2).length === 0, L.raceSecond, `${st(a)} / ${st(b)} now=${curIds(ROW.c).length}`);
  }],
  "koordinator-assign": [{ assigned: [] }, async ({ ck, assign, reset, notif }) => {
    reset();
    const r = await assign(KO, ROW.c, [PIC.email, ST.email.toUpperCase(), SM2.email, SM2.email]);
    ck(r.status === 200 && r.json?.ok === true && r.json?.row?.id && r.json?.notifyFailed === 0, "Koordinator assignment succeeds", st(r));
    ck(writtenIds() === sorted(PIC, ST, SM2), L.koorWrite, writtenIds());
    ck(pageReads() === 1 && usersCalls() === 0, "1 page read, no users listing when every member has Akun Notion", `${pageReads()}/${usersCalls()}`);
    const n = [PIC, ST, SM2].map((p) => notif(p));
    ck(n.every((x) => x.length === 1 && /Tugas konten untuk Anda/.test(x[0].title) && x[0].link.startsWith("#/konten?id=") && norm(x[0].link.slice(12)) === norm(ROW.c) && /Pengguna Uji 1/.test(x[0].body)) && notif(KO).length === 0 && r.json?.notified === 3, L.koorNotif, JSON.stringify(n[0]) + " notified=" + r.json?.notified);
  }],
  "pic-media-assign": [{ assigned: [] }, async ({ ck, assign, reset, notif }) => {
    reset();
    const r = await assign(PIC, ROW.c, [ST.email, SM2.email]);
    ck(r.status === 200 && writtenIds() === sorted(ST, SM2), "PIC Media assigns two Media Staff", st(r) + " " + writtenIds());
    ck(notif(ST).length === 1 && notif(SM2).length === 1, "both get a notification", `${notif(ST).length}/${notif(SM2).length}`);
  }],
  "permission": [{ assigned: [] }, async ({ ck, assign, reset }) => {
    reset();
    const s = await assign(ST, ROW.c, [SM2.email]);
    ck(s.status === 403 && writes().length === 0 && pageReads() === 0, L.staffDenied, st(s) + ` reads=${pageReads()}`);
    reset();
    const p = await assign(PP, ROW.c, [SM2.email]);
    ck(p.status === 403 && writes().length === 0, L.otherPicDenied, st(p));
    reset();
    const v = await assign(VO, ROW.c, [SM2.email]);
    ck(v.status === 403 && writes().length === 0, "a volunteer cannot assign (403)", st(v));
  }],
  "target-rules": [{ assigned: [] }, async ({ ck, assign, reset }) => {
    reset();
    const v = await assign(KO, ROW.c, [ST.email, VO.email]);
    ck(v.status === 400 && writes().length === 0, L.volunteerRejected, st(v));
    reset();
    const xs = await assign(KO, ROW.c, [ST.email, SP.email]), xp = await assign(PIC, ROW.c, [PP.email]);
    ck(xs.status === 400 && xp.status === 400 && writes().length === 0, L.crossDivision, st(xs) + " / " + st(xp));
    reset();
    const b = await assign(KO, ROW.c, [PB.email]);
    const k = await assign(KO, ROW.c, [KO.email]);
    ck(b.status === 400 && k.status === 400 && writes().length === 0, L.pembinaRejected, st(b) + " / " + st(k));
    reset();
    const i = await assign(KO, ROW.c, [INM.email]);
    ck(i.status === 400 && writes().length === 0, L.inactiveRejected, st(i));
    reset();
    const x = await assign(KO, ROW.c, ["orang.luar@example.test"]);
    ck(x.status === 400 && writes().length === 0, "an e-mail outside the access list is rejected (400), no write", st(x));
  }],
  "notion-account": [{ assigned: [] }, async ({ ck, assign, reset }) => {
    reset();
    const m = await assign(KO, ROW.c, [ST.email, NLM.email]);
    ck(m.status === 400 && /Akun Notion/.test(m.json?.error || "") && /Pengguna Uji 13/.test(m.json?.error || "") && writes().length === 0, L.missingNotion, st(m));
    const u1 = usersCalls();
    const w = await assign(KO, ROW.c, [NUM.email]);
    ck(w.status === 200 && writes().length === 1 && writes()[0].body?.properties?.Assignee?.people?.[0]?.id === nid(14) && u1 === 1 && usersCalls() <= 2, "member without Akun Notion resolved through the (cached) workspace users list (by Email Notion)", st(w) + ` users=${u1}/${usersCalls()}`);
  }],
  "notify-only-new": [{ assigned: [person(PIC)] }, async ({ ck, assign, reset, notif }) => {
    reset();
    const r = await assign(KO, ROW.c, [PIC.email, ST.email]);
    ck(r.status === 200 && writtenIds() === sorted(PIC, ST), "existing + new assignee written", st(r) + " " + writtenIds());
    ck(notif(PIC).length === 0 && notif(ST).length === 1 && r.json?.notified === 1, L.onlyNew, `${notif(PIC).length}/${notif(ST).length} notified=${r.json?.notified}`);
    reset();
    const c = await assign(KO, ROW.c, []);
    ck(c.status === 200 && writtenIds() === "" && c.json?.notified === 0, "empty selection clears the assignment without notifications", st(c) + " " + writtenIds());
  }],
  "non-content": [{ assigned: [] }, async ({ ck, assign, reset }) => {
    reset();
    const r = await assign(KO, ROW.x, [ST.email]);
    ck(r.status === 403 && writes().length === 0, L.nonContent, st(r));
  }],
  "repliz-removed": [{ assigned: [] }, async ({ ck, get, reset }) => {
    reset();
    const r = await get(KO, "/api/repliz/status");
    ck(!(r.status === 200 && r.json && "configured" in r.json), "GET /api/repliz/status is no longer served", st(r));
    const m = await get(ST, "/api/me");
    ck(m.status === 200 && m.json && m.json.repliz === false, L.meCompat, st(m) + " repliz=" + (m.json ? JSON.stringify(m.json.repliz) : ""));
    const mk = await get(KO, "/api/me");
    ck(mk.status === 200 && mk.json?.repliz === false, "/api/me repliz is false for the Koordinator too", st(mk) + " repliz=" + JSON.stringify(mk.json?.repliz));
  }],
};

// ---------------------------------------------------------------- frontend (decoded Fn)
function frontendChecks(app) {
  const has = (s) => app.includes(s);
  const fn = (name) => { const i = app.indexOf("function " + name + "("), j = app.indexOf("\nfunction ", i + 1); return i < 0 ? "" : app.slice(i, j < 0 ? i + 4000 : j); };
  const block = (() => { const i = app.indexOf("/* ===== MCFITUR-59"), j = app.indexOf("\n/* =====", i + 10); return i < 0 ? "" : app.slice(i, j < 0 ? undefined : j); })();
  return [
    [app.length > 0, "Fn decoded"],
    [!/Jadwalkan via Repliz|repliz\/call|repliz\/spec|async function gs\(|async function _r\(/.test(app), "Repliz frontend module and scheduling button removed"],
    [has('l==="repliz"?mc23Moved(l):') && has('"repliz": ["K04", "Repliz · Media Sosial"]'), "#/repliz shows the removed notice; feature code K04 preserved"],
    [has('mc58Links(c("#rf"),a),mc59Form(c("#rf"),a,e),') && fn("mc59Form").includes("if(!f||!mc59IsC(db))return;"), "form hook only for the Content database"],
    [fn("mc59Form").includes('"Caption / Brief"') && fn("mc59Form").includes('[data-field="Template"]') && fn("mc59Form").includes('style.display="none"'), "Caption renamed to Caption / Brief, Template hidden in the form"],
    [fn("mc59Pick").includes("if(!mc59Can())return;") && fn("mc59Can").includes('u.level==="PIC"&&u.divKey==="media"') && !fn("mc59Can").includes("Staff"), "assignment picker only for Koordinator and PIC Media"],
    [fn("mc59Pick").includes('["PIC","Staff"].includes(m.level)') && fn("mc59Pick").includes("data-all") && fn("mc59Pick").includes("data-q") && fn("mc59Pick").includes("data-s"), "picker: PIC/Staff only, search, sort, select all"],
    [fn("mc59Pick").includes('T("konten/kandidat")') && !fn("mc59Pick").includes('T("members")'), "picker reads the data-minimised candidate endpoint, not /api/members"],
    [fn("mc59Pick").includes("Pilihan ini <b>menggantikan</b> seluruh daftar penugasan") && fn("mc59Pick").includes('base:cur.map(p=>String(p.id||""))'), "picker states replacement semantics and keeps the Assignee ids it showed (base)"],
    [fn("mc59After").includes('if(now.join(",")===st.init&&!again.length)return;') && fn("mc59After").includes("konten/${N(id)}/assign") && fn("mc59After").includes("body:{emails:now,base:st.base,again}"), "assignment request only when the selection changed or someone was unticked and ticked again (MCFITUR-65), with the base Assignee ids"],
    [fn("mc59After").includes("j.notifyFailed?"), "notification failures are shown to the assigner (count only)"],
    [fn("mc59DocsHtml").includes('href="${k(Z(l.url))}"') && !fn("mc59DocsHtml").includes('href="${k(l.url)}"'), "document links pass through Z() (URL allowlist) and k() (attribute escaping)"],
    [has("var sv59=await T(") && has("await mc59After(l.target,sv59,e);"), "assignment sent after the save, with the saved row id"],
    [fn("mc59Docs").includes("if(hc.disabled)") && fn("mc59Docs").includes('T("upload",{method:"POST",form:fd})'), "documents editor (upload through the existing Drive endpoint) and read-only view for locked fields"],
    [fn("mc59Acts").includes("db.canDelete?") && fn("mc59Acts").includes("db.canEdit?") && has('${mc59Acts(e,A)}') && has("mc59Bind(a,e,v)"), "card actions Kelola / Bagikan / Hapus, Hapus only with canDelete"],
    [fn("mc59Bind").split("ev.stopPropagation()").length === 4, "card buttons do not open the detail panel"],
    [has("wt(db,row,reload);mc59Detail();") && fn("mc59Detail").includes('t==="Template"'), "detail panel hides Template and shows documents as links"],
    [fn("mc59DocsHtml").includes("${k(Z(l.url))}") && fn("mc59DocsHtml").includes("${r(l.title||mcPjHost(l.url))}") && fn("mc59Pick").includes("${r(m.name)}") && fn("mc59Pick").includes('${k(m.email)}'), "user data escaped in the new HTML"],
    [block.length > 0 && !/setInterval|setTimeout|requestAnimationFrame|localStorage|addEventListener/.test(block), "no timers, polling, storage or addEventListener in the MCFITUR-59 block"],
    [(block.match(/\bT\(/g) || []).length === 3, "exactly three request call sites in the MCFITUR-59 block (members, upload, assign)", (block.match(/\bT\(/g) || []).length],
    [/\{v:"59",date:"16 Des 2026",items:\[[^]*?Caption \/ Brief[^]*?menugaskan konten[^]*?Repliz/.test(app) && app.indexOf('{v:"59"') > app.indexOf('{v:"58"'), "\"Yang baru\" v59 after v58"],
    // PF-2: the visible text must match the backend (no new delete rights): delete stays Koordinator-only
    [/\{v:"59",date:"16 Des 2026",items:\[[^\]]*?<b>Hapus<\/b> \(Hapus khusus Koordinator\)/.test(app), "\"Yang baru\" v59 states that Hapus is Koordinator-only (consistent with qi())"],
  ].map(([ok, label, info]) => ({ ok: !!ok, label, info: info === undefined ? "" : String(info) }));
}

// ---------------------------------------------------------------- run on the exact artifact (controls)
const exactIso = (name) => artifact.reload(`${name}-${++isoN}`);
// SEC-05 layer isolation (same pattern as alat-uji/mcfitur58): cases in INNER_CASES exercise the MCFITUR-59 inner guard,
// which the SEC-05 dispatcher gate now shadows. They (and their mutants) run on a TEST-ONLY copy of the artifact where
// ONLY that gate call is neutralized; their assertions are unchanged. The production artifact and source are never
// modified. The gate itself is covered on the exact artifact ("stale-session-sec05", alat-uji/sec05).
// Fail closed: if the gate anchor does not occur exactly once, no inner copy is written and inner cases throw.
// SEC-06A: the gate call also receives the strict access-list evidence; neutralizing it removes both dispatcher checks.
const GATE_FROM = "let aclStop = mcAclGate(a, l, strictAcl);", GATE_TO = "let aclStop = null;";
const INNER_CASES = new Set(["stale-session"]);
const gateOcc = TEXT.split(GATE_FROM).length - 1, gateToOcc = TEXT.split(GATE_TO).length - 1;
const INNER_TEXT = gateOcc === 1 ? TEXT.replace(GATE_FROM, () => GATE_TO) : null;
const innerOk = !!INNER_TEXT && INNER_TEXT.length === TEXT.length - (GATE_FROM.length - GATE_TO.length) && INNER_TEXT.split(GATE_FROM).length === 1 && INNER_TEXT.split(GATE_TO).length - 1 === gateToOcc + 1;
let innerPath = null;
if (innerOk) { innerPath = path.join(tmpDir(), "worker-mc59-inner-base.mjs"); fs.writeFileSync(innerPath, INNER_TEXT); }
const loadInner = (file, n) => { if (!file) throw new Error("SEC-05 gate anchor not found exactly once: inner-layer cases cannot run"); return import(pathToFileURL(file).href + `?iso=${n}-${++isoN}`); };
const innerIso = (n) => loadInner(innerPath, n);
const baseIso = (id) => (INNER_CASES.has(id) ? innerIso : exactIso);
report({ id: "inner-base-gate-anchor", checks: [{ ok: innerOk, label: "SEC-05 gate anchor occurs exactly once and the test-only copy differs only by that call", info: `occurrences=${gateOcc}` }] });
const control = {};
for (const [id, [world, body]] of Object.entries(CASES)) { const r = await runCase(baseIso(id), id, world, body); control[id] = r; report(r); }
const feControl = frontendChecks(APP);
report({ id: "frontend", checks: feControl });

// ---------------------------------------------------------------- PF-4: document link URL security (behavioural)
// The real helpers are cut out of the decoded Fn (r / k = HTML escaping, Z = URL allowlist, MCPJ_DOC, mcPjHost, mcPjGuess,
// mc59Parse, mc59DocsHtml) and evaluated in an isolated vm context; nothing is re-implemented here.
function docsHarness(app) {
  const cut = (re, label) => { const m = re.exec(app); if (!m) throw new Error("helper not found: " + label); return m[0]; };
  // a top-level function: from its declaration to the next top-level declaration / comment line
  const line = (name) => { const i = app.indexOf("\nfunction " + name + "("); if (i < 0) throw new Error("function not found: " + name); const n = /\n(?:async function |function |const |let |var |\/\*)/g; n.lastIndex = i + 1; const m = n.exec(app); return app.slice(i + 1, m ? m.index : undefined); };
  const src = [
    "var " + cut(/r=a=>String\(a\?\?""\)\.replace\(\/\[&<>"'\]\/g,e=>\(\{[^}]*\}\)\[e\]\)/, "r") + ";var k=r;",
    "var " + cut(/Z=a=>\/\^\(https\?:\|mailto:\|tel:\|#\|\\\/\)\/i\.test\(String\(a\|\|""\)\.trim\(\)\)\?String\(a\)\.trim\(\):"#"/, "Z") + ";",
    "var " + cut(/MCPJ_DOC=\[\[[^]*?\]\]/, "MCPJ_DOC") + ";",
    line("mcPjHost"), line("mcPjGuess"), line("mc59Parse"), line("mc59DocsHtml"),
  ].join("\n");
  const ctx = vm.createContext({ URL, String, RegExp });
  vm.runInContext(src + "\nthis.H={html:mc59DocsHtml,parse:mc59Parse};", ctx, { timeout: 2000 });
  return ctx.H;
}
function urlChecks(app) {
  let H;
  try { H = docsHarness(app); } catch (e) { return [{ ok: false, label: "document link helpers extracted from the decoded Fn", info: e.message }]; }
  const one = (url, title = "Dok") => H.html([{ title, url, jenis: "desain" }]);
  const href = (h) => ((/<a href="([^"]*)"/.exec(h) || [])[1]);
  const cases = [
    ["valid https URL kept (attribute-escaped)", href(one("https://drive.google.com/file/d/1?a=1&b=2")) === "https://drive.google.com/file/d/1?a=1&amp;b=2"],
    ["javascript: URL neutralised to #", href(one("javascript:alert(1)")) === "#"],
    ["data: URL neutralised to #", href(one("data:text/html,<script>alert(1)</script>")) === "#"],
    ["mixed-case JaVaScRiPt: neutralised; HTTPS:// kept", href(one("JaVaScRiPt:alert(1)")) === "#" && href(one("HTTPS://Example.com/x")) === "HTTPS://Example.com/x"],
    ["vbscript: neutralised", href(one("vbscript:msgbox(1)")) === "#"],
    ["leading whitespace / control characters: javascript neutralised, https trimmed", href(one("   javascript:alert(1)")) === "#" && href(one("\u0001javascript:alert(1)")) === "#" && href(one("\tjava\nscript:alert(1)")) === "#" && href(one("  https://ok.example/x  ")) === "https://ok.example/x"],
    ["malformed URLs neutralised", href(one("http//x")) === "#" && href(one("::::")) === "#" && href(one("drive.google.com/x")) === "#"],
    ["HTML attribute injection escaped (no new attribute)", !one('https://x.example/" onmouseover="alert(1)').includes('" onmouseover') && one('https://x.example/" onmouseover="alert(1)').includes("&quot; onmouseover=&quot;")],
    ["title HTML escaped", !one("https://x.example/", "<img src=x onerror=alert(1)>").includes("<img") ],
    ["stored value (Notion text) parsed and sanitised: 'judul | javascript:… | jenis' → #", href(H.html(H.parse("Desain | javascript:alert(1) | desain"))) === "#"],
    ["existing valid document rendering unchanged (title, icon, target, rel)", (() => { const h = H.html(H.parse("Poster final | https://www.canva.com/design/abc | desain")); return href(h) === "https://www.canva.com/design/abc" && h.includes('target="_blank" rel="noopener"') && h.includes("🎨 Poster final ↗"); })()],
    ["empty list renders the placeholder", H.html([]) === '<span class="faint">—</span>'],
  ];
  return cases.map(([label, ok]) => ({ ok: !!ok, label }));
}
const urlControl = urlChecks(APP);
report({ id: "docs-url-security", checks: urlControl });
{
  // mutant: URL validation removed from mc59DocsHtml → the behavioural URL checks must fail
  const from = 'return`<a href="${k(Z(l.url))}" target="_blank" rel="noopener">${d[1]}', n = APP.split(from).length - 1;
  const mut = n === 1 ? urlChecks(APP.replace(from, () => 'return`<a href="${k(l.url)}" target="_blank" rel="noopener">${d[1]}')) : [];
  const killed = mut.filter((c) => !c.ok).map((c) => c.label);
  report({ id: "mutant-docs-url-unsanitised", checks: [
    { ok: n === 1, label: "mutation anchor occurs exactly once in the decoded Fn", info: n },
    { ok: urlControl.every((c) => c.ok), label: "control: docs-url-security passes on the exact Fn" },
    { ok: killed.includes("javascript: URL neutralised to #") && killed.includes("data: URL neutralised to #"), label: "mutant fails the javascript: / data: URL checks", info: killed.join("; ") },
  ] });
}
{
  const zo = fs.readFileSync(path.join(ROOT, "src", "legacy", "33-mc6-control-center.js"), "utf8");
  report({ id: "version", checks: [{ ok: Number((zo.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 59, label: "Pusat Kendali version label = MCFITUR-59 or later" }] });
}

// ---------------------------------------------------------------- mutants (temporary artifact copies only)
const MUTANTS = [
  ["staff-may-assign", 'return !!a && mcAclOk.has(a) && (te(a) || (a.level === "PIC" && a.divKey === "media"));', 'return !!a && mcAclOk.has(a) && (te(a) || (["PIC", "Staff"].includes(a.level) && a.divKey === "media"));', [["permission", L.staffDenied, []]]],
  ["any-pic-may-assign", 'return !!a && mcAclOk.has(a) && (te(a) || (a.level === "PIC" && a.divKey === "media"));', 'return !!a && mcAclOk.has(a) && (te(a) || a.level === "PIC");', [["permission", L.otherPicDenied, []]]],
  // PF-3 mutants: the marker dropped for everyone, or only for the Koordinator branch
  ["assign-without-marker", 'return !!a && mcAclOk.has(a) && (te(a) || (a.level === "PIC" && a.divKey === "media"));', 'return !!a && (te(a) || (a.level === "PIC" && a.divKey === "media"));', [["stale-session", L.staleKoor, [L.stalePic, L.staleCand]]]],
  ["koor-branch-unverified", 'return !!a && mcAclOk.has(a) && (te(a) || (a.level === "PIC" && a.divKey === "media"));', 'return !!a && (te(a) || (a.level === "PIC" && a.divKey === "media" && mcAclOk.has(a)));', [["stale-session", L.staleKoor, [L.staleCand]]]],
  ["pic-branch-unverified", 'return !!a && mcAclOk.has(a) && (te(a) || (a.level === "PIC" && a.divKey === "media"));', 'return !!a && ((te(a) && mcAclOk.has(a)) || (a.level === "PIC" && a.divKey === "media"));', [["stale-session", L.stalePic, [L.staleCand]]]],
  ["volunteers-pickable", '["PIC", "Staff"].includes(r.level)', '["PIC", "Staff", "Volunteer"].includes(r.level)', [["target-rules", L.volunteerRejected, []]]],
  ["inactive-pickable", '(r) => r.active && r.email && ["PIC", "Staff"]', '(r) => r.email && ["PIC", "Staff"]', [["target-rules", L.inactiveRejected, []]]],
  ["notify-everyone", "added = pick.filter((p) => !prev.has(x(p.id)) || again.has(p.em));", "added = pick;", [["notify-only-new", L.onlyNew, []]]],
  // PF-2 mutants: re-introducing the rejected D5 delete / restore expansion must be detected
  ["pic-media-deletes", " || i === x(Ce)\n          ? !0", " || i === x(Ce) || (a.divKey === \"media\" && i === x(mcMedC))\n          ? !0", [["delete-permission", L.picMediaNoDelete, []]]],
  ["any-pic-deletes-content", " || i === x(Ce)\n          ? !0", " || i === x(Ce) || i === x(mcMedC)\n          ? !0", [["delete-permission", L.picMediaNoDelete, [L.otherPicNoDelete]]]],
  ["staff-media-deletes", "    : te(a)\n      ? !0\n      : a.level !== \"PIC\"", "    : te(a) || mc58Staff(a, i)\n      ? !0\n      : a.level !== \"PIC\"", [["delete-permission", L.staffNoDelete, []], ["view-as-staff", L.viewAsStaff, [L.viewAsNoDelete]]]],
  ["any-media-level-deletes", "    : te(a)\n      ? !0\n      : a.level !== \"PIC\"", "    : te(a) || (a.divKey === \"media\" && i === x(mcMedC))\n      ? !0\n      : a.level !== \"PIC\"", [["delete-permission", L.picMediaNoDelete, [L.staffNoDelete, L.volunteerNoDelete]]]],
  ["view-as-drops-marker", "  mcAclOk.has(m) && mcAclOk.add(v);", "", [["view-as-staff", L.viewAsStaff, []]]],
  ["me-drops-repliz-field", '      repliz: !1, //', '      //', [["repliz-removed", L.meCompat, ["/api/me repliz is false for the Koordinator too"]]]],
  ["cross-division-pickable", ' && Xe(r.divisi)?.key === "media",', ",", [["target-rules", L.crossDivision, []], ["candidates", L.candKoor, ["PIC Media gets the same candidate list"]]]],
  ["candidates-without-auth", '  mc59CanAssign(t) || ae("Penugasan konten hanya oleh Koordinator atau PIC Media");\n  return V({\n    members:', "  return V({\n    members:", [["candidates", L.candDenied, []], ["stale-session", L.staleCand, []]]],
  ["no-base-check", "(prev.size === base.size && [...prev].every((v) => base.has(v))) ||", "!0 ||", [["concurrency", L.staleBase, [L.raceSecond]]]],
  ["notify-failure-hidden", "notifyFailed: Math.max(0, want2 - ok)", "notifyFailed: 0", [["notif-failure", L.notifFail, []]]],
  ["any-database", 'x(pg.parent?.data_source_id || "") === x(mcMedC) || ae(', '!0 || ae(', [["non-content", L.nonContent, []]]],
  // SEC-05 integration: dropping the dispatcher gate must be detected on the exact artifact
  ["sec05-gate-removed", GATE_FROM, GATE_TO, [["stale-session-sec05", L.sec05Koor, [L.sec05Pic, L.sec05CandKoor]]]],
];
const pick = (r, label) => r.checks.filter((c) => c.label === label);
for (const [name, from, to, targets] of MUTANTS) {
  const occurrences = TEXT.split(from).length - 1;
  const checks = [{ ok: occurrences === 1, label: "mutation anchor occurs exactly once in the artifact", info: occurrences }];
  if (occurrences === 1) {
    const p = path.join(tmpDir(), `worker-mut-mc59-${name}.mjs`);
    fs.writeFileSync(p, TEXT.replace(from, () => to));
    // inner-layer targets get the same mutation applied to the test-only copy (anchor must occur exactly once there too)
    let pIn = null;
    if (INNER_TEXT && targets.some(([c]) => INNER_CASES.has(c))) {
      const inOcc = INNER_TEXT.split(from).length - 1;
      checks.push({ ok: inOcc === 1, label: "mutation anchor occurs exactly once in the test-only inner copy", info: inOcc });
      if (inOcc === 1) { pIn = path.join(tmpDir(), `worker-mut-mc59-${name}-inner.mjs`); fs.writeFileSync(pIn, INNER_TEXT.replace(from, () => to)); }
    }
    for (const [c, label, allowed] of targets) {
      const mutIso = INNER_CASES.has(c) ? (n) => loadInner(pIn, n) : (n) => import(pathToFileURL(p).href + `?iso=${n}-${++isoN}`);
      const ctl = pick(control[c], label), ctlOk = ctl.length === 1 && ctl[0].ok && control[c].checks.every((x) => x.ok);
      checks.push({ ok: ctlOk, label: `control: ${c} passes on the exact artifact, including "${label}"` });
      const r = await runCase(mutIso, c, CASES[c][0], CASES[c][1]);
      const m = pick(r, label), fatal = r.checks.some((x) => !x.ok && x.label === EXC);
      const unrelated = r.checks.filter((x) => !x.ok && x.label !== label && !allowed.includes(x.label)).map((x) => x.label);
      const detected = m.length === 1 && !m[0].ok && !fatal && unrelated.length === 0;
      checks.push({ ok: detected, label: `mutant fails the intended assertion of ${c}`, info: detected ? "" : `NOT DETECTED${fatal ? " (exception)" : ""}${unrelated.length ? " (unrelated failures: " + unrelated.join("; ") + ")" : ""}` });
    }
  }
  report({ id: "mutant-" + name, checks });
}

console.log(`\nMCFITUR-59 konten assign: ${scenarios - failures}/${scenarios} PASS`);
process.exit(failures ? 1 : 0);
