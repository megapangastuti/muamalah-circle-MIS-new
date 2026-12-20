// MCFITUR-58 / REC-02D — Kalender & Konten Sosmed (divisi Media): artifact-level tests of the FINAL permission policy.
//
// Owner decisions REC-02D (16 Des 2026), replacing the broad policy of the original PR #68 suite:
//   O-1 Pembina Media: read/create only (unchanged).        O-2 PIC Media: read/create/edit (unchanged), no delete/restore.
//   O-3 Staff Media: read/create (unchanged) + edit of an allowlisted set of Content properties; never Assignee or
//       Nama Member; no delete/restore.                      O-4 Volunteer Media: unchanged (no new write, no new route).
//   O-5 Topics relation: DEFERRED (not allowlisted, see docs/REC-02D-PR68-INTEGRATION.md).
//   O-6 the new Staff permission requires an identity verified from the access list in the same request (mcAclOk);
//       the stale-session fallback of Ei() (access list unreadable) never grants it. Koordinator rules unchanged.
// Runs the real dist/worker.js request handler against an in-process Notion mock (one fresh isolate per case). No
// production, no real Notion, Google, Zoom, email or push; every identity is synthetic.
// Mutants (temporary artifact copies / decoded-Fn copies, never dist/ or src/) count as detected only when exactly one
// anchor matches, the control passes, the intended assertion fails, and no exception or unrelated assertion fails.
// Requires a built artifact (node scripts/build.mjs). Run: node alat-uji/mcfitur58/test-kalender-konten.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";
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
const DS = {
  access: "42a66c05-68f8-81bb-9ace-000b18e88535",
  content: "dbc66c05-68f8-829d-b1a6-8728a27584d4",
  topics: "1e266c05-68f8-82c8-8064-07cb086f96c8",
  other: "99999999-0000-4000-8000-000000000099",
};
const ROW = {
  c: "58000000-0000-4000-8000-000000000001",
  t: "58000000-0000-4000-8000-000000000002",
  x: "58000000-0000-4000-8000-000000000003",
  t2: "58000000-0000-4000-8000-000000000004",
};
const UID = { a: "aaaaaaaa-0000-4000-8000-000000000001", b: "aaaaaaaa-0000-4000-8000-000000000002" };
const u = (n, level, divisi, extra = {}) => ({ email: `mc58.${n}@example.test`, name: `Pengguna Uji ${n}`, level, divisi, rowId: `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`, ...extra });
const KO = u(1, "Koordinator", "Koordinator"), PIC = u(2, "PIC", "Media"), ST = u(3, "Staff", "Media"), VO = u(4, "Volunteer", "Media"),
  PB = u(5, "Pembina", "Media"), SP = u(6, "Staff", "Program");
const PEOPLE = [KO, PIC, ST, VO, PB, SP];

const opt = (...n) => ({ options: n.map((name) => ({ name, color: "default" })) });
const CONTENT_SCHEMA = () => ({
  "Content Title": { id: "title", type: "title", title: {} },
  Caption: { id: "p_cap", type: "rich_text", rich_text: {} },
  "Content Type": { id: "p_ctype", type: "select", select: opt("Story", "Reels", "Feed", "Carousel") },
  Type: { id: "p_type", type: "multi_select", multi_select: opt("Video", "Short", "Photos") },
  Platform: { id: "p_plat", type: "multi_select", multi_select: opt("Instagram", "TikTok", "YouTube", "X") },
  "Publish Date": { id: "p_date", type: "date", date: {} },
  Status: { id: "p_status", type: "status", status: opt("Idea", "Scripting", "Editing", "Published") },
  Template: { id: "p_tpl", type: "select", select: opt("Hijau judul atas", "Putih judul atas") },
  Topics: { id: "p_topics", type: "relation", relation: { data_source_id: DS.topics } },
  "Link Content Final": { id: "p_final", type: "url", url: {} },
  "Link Bahan Konten": { id: "p_bahan", type: "url", url: {} },
  Assignee: { id: "p_assignee", type: "people", people: {} },
  "Nama Member": { id: "p_member", type: "select", select: opt("Ust. Uji Satu", "Ust. Uji Dua") },
  "Created time": { id: "p_created", type: "created_time", created_time: {} },
  "Next Status": { id: "p_next", type: "button", button: {} },
});
const rt = (t) => (t ? [{ type: "text", plain_text: t, text: { content: t } }] : []);
const contentProps = () => ({
  "Content Title": { id: "title", type: "title", title: rt("Konten uji") },
  Caption: { id: "p_cap", type: "rich_text", rich_text: rt("Caption lama") },
  "Content Type": { id: "p_ctype", type: "select", select: { name: "Reels" } },
  Type: { id: "p_type", type: "multi_select", multi_select: [{ name: "Video" }] },
  Platform: { id: "p_plat", type: "multi_select", multi_select: [{ name: "Instagram" }, { name: "TikTok" }] },
  "Publish Date": { id: "p_date", type: "date", date: { start: "2026-12-20T10:00:00.000+07:00", end: null } },
  Status: { id: "p_status", type: "status", status: { name: "Idea" } },
  Template: { id: "p_tpl", type: "select", select: { name: "Hijau judul atas" } },
  Topics: { id: "p_topics", type: "relation", relation: [{ id: ROW.t }] },
  "Link Content Final": { id: "p_final", type: "url", url: null },
  "Link Bahan Konten": { id: "p_bahan", type: "url", url: "https://bahan.example.test/1" },
  Assignee: { id: "p_assignee", type: "people", people: [{ object: "user", id: UID.a, name: "Anggota A", person: { email: "a@example.test" } }] },
  "Nama Member": { id: "p_member", type: "select", select: { name: "Ust. Uji Satu" } },
  "Created time": { id: "p_created", type: "created_time", created_time: "2026-12-01T00:00:00.000Z" },
  "Next Status": { id: "p_next", type: "button", button: {} },
});
// the values the generic edit form ke()/Ra() submits for the current row (types in `he`: no people/relation/button)
const FORM_CURRENT = () => ({
  "Content Title": "Konten uji", Caption: "Caption lama", "Content Type": "Reels", Type: ["Video"], Platform: ["TikTok", "Instagram"],
  "Publish Date": "2026-12-20T10:00:00+07:00", Status: "Idea", Template: "Hijau judul atas", "Link Content Final": "",
  "Link Bahan Konten": "https://bahan.example.test/1", "Nama Member": "Ust. Uji Satu",
});
const page = (id, ds, properties) => ({ object: "page", id, url: "", created_time: "2026-12-01T00:00:00.000Z", last_edited_time: "2026-12-01T00:00:00.000Z", parent: { type: "data_source_id", data_source_id: ds }, properties });
const accessRow = (p) => ({
  object: "page", id: p.rowId, url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z",
  properties: {
    Nama: { type: "title", title: rt(p.name) },
    Email: { type: "email", email: p.email },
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
    if (norm(id) === norm(DS.access)) return W.accessFault ? J({ object: "error", status: 400, code: "validation_error", message: "mock access-list failure" }, 400) : J(list(W.people.map(accessRow)));
    return J(list(Object.values(W.pages).filter((pg) => norm(pg.parent.data_source_id) === norm(id))));
  }
  if (method === "GET" && /^\/v1\/data_sources\/[^/]+$/.test(p)) {
    const s = W.schemas[norm(id)];
    return s ? J({ object: "data_source", id, title: rt("DB uji"), parent: { type: "workspace", workspace: true }, properties: s }) : J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
  }
  if (method === "POST" && p === "/v1/pages") return J(page("58000000-0000-4000-8000-0000000000ff", body?.parent?.data_source_id || DS.content, {}));
  if (/^\/v1\/pages\/[^/]+$/.test(p)) {
    const pg = Object.values(W.pages).find((x) => norm(x.id) === norm(id));
    return pg ? J(pg) : J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
  }
  if (/^\/v1\/(blocks|users|databases)/.test(p)) return J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
  W.unmodelled.push(method + " " + p);
  return J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
};
const pageReads = () => W.log.filter((l) => l.method === "GET" && /^\/v1\/pages\//.test(l.p)).length;
const writes = () => W.log.filter((l) => (l.method === "PATCH" && /^\/v1\/pages\//.test(l.p)) || (l.method === "POST" && l.p === "/v1/pages"));
const accessQueries = () => W.log.filter((l) => l.method === "POST" && norm(l.p.split("/")[3]) === norm(DS.access)).length;
const notionOther = () => W.log.filter((l) => !(l.method === "POST" && norm(l.p.split("/")[3]) === norm(DS.access))).length;
const writtenKeys = (w) => Object.keys((w && w.body && w.body.properties) || {}).sort().join(",");

// ---------------------------------------------------------------- runner
const EXC = "case completed without an exception";
let isoN = 0, failures = 0, scenarios = 0;
const session = (p, extra = {}) => ({ email: p.email, name: p.name, level: p.level, divisi: p.divisi, ...extra });
async function runCase(mod, id, world, body) {
  const iso = await mod(id);
  W = { people: PEOPLE, accessFault: false, log: [], unexpected: [], unmodelled: [], ...world };
  W.pages = { c: page(ROW.c, DS.content, contentProps()), t: page(ROW.t, DS.topics, { Name: { id: "title", type: "title", title: rt("Topik uji") } }), x: page(ROW.x, DS.other, { Name: { id: "title", type: "title", title: rt("Lain") } }), ...(world.pages || {}) };
  W.schemas = { [norm(DS.content)]: CONTENT_SCHEMA(), [norm(DS.topics)]: { Name: { id: "title", type: "title", title: {} } }, [norm(DS.other)]: { Name: { id: "title", type: "title", title: {} } }, ...(world.schemas || {}) };
  const env = F.newEnv(F.createKV({}));
  const checks = [];
  const ck = (ok, label, info = "") => (checks.push({ ok: !!ok, label, info: String(info) }), !!ok);
  const call = async (who, method, p, b, extra) => F.call(iso, env, method, p, { cookie: await F.sessionCookie(session(who, extra)), ...(b !== undefined ? { body: b } : {}) });
  const api = {
    ck,
    reset: () => { W.log.length = 0; },
    patch: (who, row, values, extra) => call(who, "PATCH", `/api/rows/${row}`, { values }, extra),
    del: (who, row, extra) => call(who, "DELETE", `/api/rows/${row}`, undefined, extra),
    restore: (who, row) => call(who, "POST", `/api/rows/${row}/restore`, {}),
    db: (who, ds, extra) => call(who, "GET", `/api/db/${ds}?all=1`, undefined, extra),
    create: (who, values) => call(who, "POST", `/api/db/${DS.content}/rows`, { values }),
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
const denied = (r) => r.status === 403;
const HANYA = /Hanya Koordinator\/PIC yang bisa mengubah data/;
const SEC05 = /Daftar akses sedang tidak bisa dibaca/;

// Labels referenced by the mutation section (renaming an assertion cannot silently break detection).
const L = {
  staffNoDelete: "Staff Media cannot delete (trash) a Content row",
  staffNoRestore: "Staff Media cannot restore a Content row",
  topicsDenied: "Staff Media cannot edit a Topics row",
  memberChange: "Staff change of Nama Member is rejected with 403",
  memberNoWrite: "no Notion write after the rejected Nama Member change",
  mixedAtomic: "mixed allowed + forbidden change rejected before any write",
  unknownProp: "unknown property rejected with 403, no write",
  typeMismatch: "allowlisted name with another schema type is rejected even when unchanged",
  formUnchanged: "full edit form with unchanged Nama Member succeeds",
  formOmits: "only the changed allowed property is written (restricted and unchanged fields omitted)",
  noop: "no-op update writes nothing",
  nonMediaNoRead: "non-Media Staff: refused before any page read",
  pembinaFlag: "Pembina Media: canEdit false, no field lock (no new permission)",
  volunteerFlag: "Volunteer Media: canEdit false (no new permission)",
  staleNoRead: "stale-session fallback: Staff refused before any page read",
  staleFlag: "stale-session fallback: canEdit false on Content",
  stalePatch: "stale-session fallback: Staff edit refused with 403",
  claimedMarker: "client-claimed verification fields are ignored (403)",
  sec05Patch: "SEC-05: stale-session write refused with 503 before any page read or write",
  sec05Read: "SEC-05: stale-session read still served, canEdit false",
  sec05Claimed: "SEC-05: client-claimed verification fields are ignored (503, no write)",
  allowedWrite: "allowed properties written by schema property id",
};

// ---------------------------------------------------------------- cases
const CASES = {
  "flags-matrix": [{}, async ({ ck, db }) => {
    const f = async (who) => { const r = await db(who, DS.content); return { s: r.status, e: r.json?.canEdit, d: r.json?.canDelete, w: r.json?.canWrite, lock: r.json?.mc58Lock }; };
    const k = await f(KO), p = await f(PIC), s = await f(ST), v = await f(VO), b = await f(PB), o = await f(SP);
    ck(k.s === 200 && k.w && k.e && k.d && k.lock === undefined, "Koordinator: read/create/edit/delete (unchanged)", JSON.stringify(k));
    ck(p.s === 200 && p.w && p.e && p.d === false && p.lock === undefined, "PIC Media: read/create/edit, no delete (unchanged)", JSON.stringify(p));
    ck(s.s === 200 && s.w && s.e === true && s.d === false, "Staff Media: canEdit true, canDelete false", JSON.stringify(s));
    ck(JSON.stringify(s.lock) === JSON.stringify(["Topics", "Assignee", "Nama Member"]), "Staff Media: field lock = Topics, Assignee, Nama Member (read-only types excluded)", JSON.stringify(s.lock));
    ck(v.s === 200 && v.w && v.e === false && v.d === false && v.lock === undefined, L.volunteerFlag, JSON.stringify(v));
    ck(b.s === 200 && b.w && b.e === false && b.d === false && b.lock === undefined, L.pembinaFlag, JSON.stringify(b));
    ck(o.s === 403, "non-Media Staff: Content not readable (unchanged)", JSON.stringify(o));
    const t = await db(ST, DS.topics);
    ck(t.status === 200 && t.json?.canEdit === false && t.json?.canDelete === false && t.json?.mc58Lock === undefined, "Staff Media on Topics: no edit, no delete (unchanged)", st(t) + JSON.stringify({ e: t.json?.canEdit, d: t.json?.canDelete }));
  }],
  "create-preserved": [{}, async ({ ck, create, reset }) => {
    for (const [who, label] of [[ST, "Staff"], [VO, "Volunteer"], [PB, "Pembina"]]) {
      reset();
      const r = await create(who, { "Content Title": "Baru", Status: "Idea", "Nama Member": "Ust. Uji Dua", Assignee: [UID.b] });
      const w = writes();
      ck(r.status === 200 && w.length === 1 && w[0].method === "POST" && writtenKeys(w[0]).includes("p_member") && writtenKeys(w[0]).includes("p_assignee"), `${label} Media: existing create (including create-time Assignee / Nama Member) preserved`, st(r) + " " + writtenKeys(w[0]));
    }
    reset();
    const o = await create(SP, { "Content Title": "Baru" });
    ck(denied(o) && writes().length === 0, "non-Media Staff cannot create Content (unchanged)", st(o));
  }],
  "staff-allowed-update": [{}, async ({ ck, patch, reset }) => {
    reset();
    const r = await patch(ST, ROW.c, { "Content Title": "Judul baru", Caption: "Caption baru", "Content Type": "Feed", Type: ["Short"], Platform: ["YouTube"], "Publish Date": "2026-12-22", Status: "Editing", Template: "Putih judul atas", "Link Content Final": "https://final.example.test/1", "Link Bahan Konten": "https://bahan.example.test/2" });
    const w = writes();
    ck(r.status === 200 && r.json?.ok === true && r.json?.row?.id, "Staff Media edits allowlisted properties", st(r));
    ck(w.length === 1 && writtenKeys(w[0]) === "p_bahan,p_cap,p_ctype,p_date,p_final,p_plat,p_status,p_tpl,p_type,title", L.allowedWrite, w.map(writtenKeys).join(" | "));
    ck(pageReads() === 1, "one page read (reused for authorization, validation and the response)", pageReads());
  }],
  "staff-status": [{}, async ({ ck, patch, reset }) => {
    reset();
    const r = await patch(ST, ROW.c, { Status: "Editing" });
    const w = writes();
    ck(r.status === 200 && w.length === 1 && writtenKeys(w[0]) === "p_status" && w[0].body.properties.p_status.status.name === "Editing", "board quick status: one PATCH with Status only", st(r) + " " + w.map(writtenKeys).join("|"));
  }],
  "staff-form-unchanged-restricted": [{}, async ({ ck, patch, reset }) => {
    reset();
    const r = await patch(ST, ROW.c, { ...FORM_CURRENT(), Status: "Scripting" });
    const w = writes();
    ck(r.status === 200, L.formUnchanged, st(r));
    ck(w.length === 1 && writtenKeys(w[0]) === "p_status", L.formOmits, w.map(writtenKeys).join(" | "));
  }],
  "staff-restricted-change": [{}, async ({ ck, patch, reset }) => {
    reset();
    const m = await patch(ST, ROW.c, { ...FORM_CURRENT(), "Nama Member": "Ust. Uji Dua" });
    ck(denied(m), L.memberChange, st(m));
    ck(writes().length === 0, L.memberNoWrite, writes().length);
    reset();
    const a = await patch(ST, ROW.c, { Assignee: [UID.b] });
    ck(denied(a) && writes().length === 0, "Staff change of Assignee is rejected with 403, no write", st(a));
    reset();
    const t = await patch(ST, ROW.c, { Topics: [ROW.t2] });
    ck(denied(t) && writes().length === 0, "Topics relation change is rejected (O-5 deferred), no write", st(t));
    reset();
    const same = await patch(ST, ROW.c, { Assignee: [UID.a], Topics: [ROW.t], Status: "Editing" });
    ck(same.status === 200 && writes().length === 1 && writtenKeys(writes()[0]) === "p_status", "unchanged Assignee / Topics are dropped, never forwarded", st(same) + " " + writes().map(writtenKeys).join("|"));
  }],
  "staff-mixed-atomic": [{}, async ({ ck, patch, reset }) => {
    reset();
    const r = await patch(ST, ROW.c, { Status: "Editing", Caption: "Caption baru", "Nama Member": "Ust. Uji Dua" });
    ck(denied(r) && writes().length === 0, L.mixedAtomic, st(r) + " writes=" + writes().length);
  }],
  "staff-unknown-readonly": [{}, async ({ ck, patch, reset }) => {
    reset();
    const r = await patch(ST, ROW.c, { Status: "Editing", "Kolom Palsu": "x" });
    ck(denied(r) && writes().length === 0, L.unknownProp, st(r));
    reset();
    const p = await patch(ST, ROW.c, { constructor: "x", toString: "y" });
    ck(denied(p) && writes().length === 0, "prototype-like property names are unknown properties (403, no write)", st(p));
    reset();
    const ro = await patch(ST, ROW.c, { "Created time": "2020-01-01T00:00:00Z", "Next Status": "x" });
    ck(ro.status === 200 && writes().length === 0, "read-only properties are never written", st(ro) + " writes=" + writes().length);
  }],
  "schema-drift": [{ schemas: { [norm(DS.content)]: { ...CONTENT_SCHEMA(), Template: { id: "p_tpl", type: "rich_text", rich_text: {} }, "Link Content Final (lainnya)": { id: "p_more", type: "rich_text", rich_text: {} } } },
    pages: { c: page(ROW.c, DS.content, { ...contentProps(), Template: { id: "p_tpl", type: "rich_text", rich_text: rt("Hijau judul atas") }, "Link Content Final (lainnya)": { id: "p_more", type: "rich_text", rich_text: [] } }) } },
  async ({ ck, patch, db, reset }) => {
    const g = await db(ST, DS.content);
    ck(g.status === 200 && (g.json?.mc58Lock || []).includes("Template") && (g.json?.mc58Lock || []).includes("Link Content Final (lainnya)"), "field lock lists the type-mismatched and the not-allowlisted properties", JSON.stringify(g.json?.mc58Lock));
    reset();
    const t = await patch(ST, ROW.c, { Template: "Hijau judul atas", Status: "Editing" });
    ck(denied(t) && writes().length === 0, L.typeMismatch, st(t));
    reset();
    const more = await patch(ST, ROW.c, { "Link Content Final (lainnya)": "", Status: "Editing" });
    ck(more.status === 200 && writtenKeys(writes()[0]) === "p_status", "unchanged not-allowlisted property dropped", st(more));
    reset();
    const ch = await patch(ST, ROW.c, { "Link Content Final (lainnya)": "https://x.example.test/2" });
    ck(denied(ch) && writes().length === 0, "changed not-allowlisted property rejected (owner approval needed for the (lainnya) columns)", st(ch));
  }],
  "staff-noop": [{}, async ({ ck, patch, reset }) => {
    reset();
    const r = await patch(ST, ROW.c, FORM_CURRENT());
    ck(r.status === 200 && r.json?.ok === true && r.json?.row?.id && writes().length === 0, L.noop, st(r) + " writes=" + writes().length);
  }],
  "pic-koordinator-unchanged": [{}, async ({ ck, patch, reset }) => {
    for (const [who, label] of [[PIC, "PIC Media"], [KO, "Koordinator"]]) {
      reset();
      const r = await patch(who, ROW.c, { "Nama Member": "Ust. Uji Dua", Status: "Editing" });
      ck(r.status === 200 && writes().length === 1 && writtenKeys(writes()[0]) === "p_member,p_status", `${label}: may change Nama Member (existing behavior, not filtered)`, st(r));
      reset();
      const n = await patch(who, ROW.c, FORM_CURRENT());
      ck(n.status === 200 && writes().length === 1, `${label}: existing PATCH contract unchanged (form saved as submitted)`, st(n) + " writes=" + writes().length);
    }
  }],
  "other-databases": [{}, async ({ ck, patch, reset }) => {
    reset();
    const t = await patch(ST, ROW.t, { Name: "x" });
    ck(denied(t) && HANYA.test(t.json?.error || "") && writes().length === 0, L.topicsDenied, st(t));
    reset();
    const x = await patch(ST, ROW.x, { Name: "x" });
    ck(denied(x) && HANYA.test(x.json?.error || "") && writes().length === 0, "Staff Media cannot edit a row of an unrelated database", st(x));
  }],
  "delete-restore": [{}, async ({ ck, del, restore, reset }) => {
    reset();
    const d = await del(ST, ROW.c);
    ck(denied(d) && writes().length === 0, L.staffNoDelete, st(d));
    reset();
    const r = await restore(ST, ROW.c);
    ck(denied(r) && writes().length === 0, L.staffNoRestore, st(r));
    for (const [who, label] of [[PIC, "PIC Media"], [VO, "Volunteer Media"], [PB, "Pembina Media"], [SP, "non-Media Staff"]]) {
      reset();
      const a = await del(who, ROW.c), b = await restore(who, ROW.c);
      ck(denied(a) && denied(b) && writes().length === 0, `${label}: no delete / restore (unchanged)`, `${st(a)} / ${st(b)}`);
    }
    reset();
    const k = await del(KO, ROW.c);
    ck(k.status === 200 && writes().length === 1 && writes()[0].body.in_trash === true, "Koordinator trashes (unchanged)", st(k));
    reset();
    const kr = await restore(KO, ROW.c);
    ck(kr.status === 200 && kr.json?.restored === true && writes()[0]?.body?.in_trash === false, "Koordinator restores (unchanged)", st(kr));
  }],
  "early-rejection": [{}, async ({ ck, patch, reset }) => {
    reset();
    const o = await patch(SP, ROW.c, { Status: "Editing" });
    ck(denied(o) && HANYA.test(o.json?.error || "") && notionOther() === 0, L.nonMediaNoRead, `${st(o)} other=${notionOther()}`);
    for (const [who, label] of [[VO, "Volunteer Media"], [PB, "Pembina Media"]]) {
      reset();
      const r = await patch(who, ROW.c, { Status: "Editing" });
      ck(denied(r) && HANYA.test(r.json?.error || "") && notionOther() === 0, `${label}: edit refused before any page read (unchanged)`, `${st(r)} other=${notionOther()}`);
    }
  }],
  "verified-cache": [{}, async ({ ck, patch, reset }) => {
    reset();
    const a = await patch(ST, ROW.c, { Status: "Editing" }), b = await patch(ST, ROW.c, { Status: "Scripting" });
    ck(a.status === 200 && b.status === 200 && accessQueries() === 1, "verification also holds for a valid cached access list (one access-list query for two requests)", `${st(a)} / ${st(b)} q=${accessQueries()}`);
  }],
  "stale-session-fallback": [{ accessFault: true }, async ({ ck, patch, db, reset }) => {
    const claim = { divKey: "media" };
    reset();
    const r = await patch(ST, ROW.c, { Status: "Editing" }, claim);
    ck(denied(r) && HANYA.test(r.json?.error || ""), L.stalePatch, st(r));
    ck(notionOther() === 0, L.staleNoRead, notionOther());
    const g = await db(ST, DS.content, claim);
    ck(g.status === 200 && g.json?.canEdit === false && g.json?.mc58Lock === undefined, L.staleFlag, st(g) + JSON.stringify({ e: g.json?.canEdit }));
    reset();
    const c = await patch(ST, ROW.c, { Status: "Editing" }, { ...claim, verified: true, mcAclOk: true, aclVerified: true, mc58: true });
    ck(denied(c) && writes().length === 0, L.claimedMarker, st(c));
  }],
  // SEC-05 (outer layer, exact artifact): the /api dispatcher refuses the same writes with 503 before any route runs;
  // reads keep the previous behaviour. The REC-02D case above checks the inner layer on INNER_BASE (gate neutralized).
  "stale-session-fallback-sec05": [{ accessFault: true }, async ({ ck, patch, db, reset }) => {
    const claim = { divKey: "media" };
    reset();
    const r = await patch(ST, ROW.c, { Status: "Editing" }, claim);
    ck(r.status === 503 && SEC05.test(r.json?.error || "") && notionOther() === 0 && writes().length === 0, L.sec05Patch, `${st(r)} other=${notionOther()}`);
    const g = await db(ST, DS.content, claim);
    ck(g.status === 200 && g.json?.canEdit === false, L.sec05Read, st(g));
    reset();
    const c = await patch(ST, ROW.c, { Status: "Editing" }, { ...claim, verified: true, mcAclOk: true, mcAclVerified: true, aclVerified: true });
    ck(c.status === 503 && notionOther() === 0 && writes().length === 0, L.sec05Claimed, st(c));
  }],
  "revoked-or-moved": [{ people: [KO, { ...ST, active: false }, { ...VO, divisi: "Program", level: "Staff" }] }, async ({ ck, patch, reset }) => {
    reset();
    const r = await patch(ST, ROW.c, { Status: "Editing" });
    ck(r.status === 401 && notionOther() === 0, "inactive account: 401 before any page read", `${st(r)} other=${notionOther()}`);
    reset();
    const m = await patch({ ...VO, level: "Staff" }, ROW.c, { Status: "Editing" }, { divKey: "media", divisi: "Media" });
    ck(denied(m) && notionOther() === 0, "user moved out of Media (session still claims Media): refused, no page read", `${st(m)} other=${notionOther()}`);
  }],
};

// ---------------------------------------------------------------- frontend (static checks on the decoded Fn)
const FE = {
  nav: "menu only for Koordinator or non-Volunteer users whose trusted divKey is media (no divisions[] fallback)",
  lockCall: "edit form locks the server-provided restricted fields (edit only, not create)",
  escape: "quick status select escapes option values",
};
function frontendChecks(app) {
  const has = (s) => app.includes(s);
  const fn = (name) => { const i = app.indexOf("function " + name + "("), j = app.indexOf("\nfunction ", i + 1); return i < 0 ? "" : app.slice(i, j < 0 ? i + 4000 : j); };
  const block = (() => { const i = app.indexOf("/* ===== MCFITUR-58"), j = app.indexOf("\n/* =====", i + 10); return i < 0 ? "" : app.slice(i, j < 0 ? undefined : j); })();
  return [
    [app.length > 0, "Fn decoded"],
    [has('l==="kerja"&&n.get("m")==="konten"?location.replace("#/konten"):l==="konten"?await mc58Page(n):l==="kerja"?await kd():'), "route #/konten + redirect of #/kerja?m=konten"],
    [has('di=["v","proyek","rapat","feedback","akun","volunteer","akses-request"]'), "Volunteer route allowlist unchanged (no #/konten for letter V)"],
    [fn("mc58Nav").includes('return!!m&&(m.letter==="K"||m.letter!=="V"&&m.user?.divKey==="media")}') && !fn("mc58Nav").includes("divisions"), FE.nav],
    [has('mc58Nav()&&t.push({g:"Utama",href:"#/konten",ico:"\\u{1F4C5}",t:"Kalender & Konten Sosmed"})'), "sidebar menu Kalender & Konten Sosmed"],
    [!has('["konten","\\u{1F4C5} Kalender & Social Media Content"]'), "no content-calendar tab left in any Lembar Kerja"],
    [has('e==="konten"&&a==="media")await ce(d)'), "division page tab Social Media Content preserved"],
    [has("${e.canEdit?mc58Sel(A,d):\"\"}") && has("mc58Bind(a,v)") && has('method:"PATCH",body:{values:{Status:s.value}}'), "quick status select only when the server reports canEdit"],
    [fn("mc58Sel").includes("${r(cur)}") && fn("mc58Sel").includes("${r(o)}") && fn("mc58Sel").includes('${k(row.id)}'), FE.escape],
    [has('Pe(c("#rf"),$.me.user.divKey||""),mc58Lock(c("#rf"),a,e),mc58Links(c("#rf"),a),') && fn("mc58Lock").includes("if(!f||!row||!db||!Array.isArray(db.mc58Lock)") && fn("mc58Lock").includes("i.disabled=!0"), FE.lockCall],
    [fn("mc58Links").includes("if(!w||!hc||hc.disabled)return;"), "extra-links editor not offered for a locked (lainnya) field"],
    [has("mc58Show(e,I,v)") && has("data-sh58") && has("#/konten?id="), "detail: copy-link button with #/konten?id= deep link"],
    // MCFITUR-59 AP-E1 (MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16): the Repliz scheduling button (gs) was
    // removed with the whole Repliz integration (owner decision D4), so "Repliz scheduling takes the extra final links"
    // can no longer hold; this replacement requires that no Repliz scheduling path is left.
    [!has("Jadwalkan via Repliz") && !has("repliz/call") && !has("async function gs("), "Repliz scheduling removed (MCFITUR-59)"],
    [block.length > 0 && !/setInterval|setTimeout|requestAnimationFrame|localStorage|addEventListener/.test(block), "no timers, polling, storage or addEventListener in the MCFITUR-58 block"],
    [(block.match(/\bT\(/g) || []).length === 1, "exactly one request call site in the MCFITUR-58 block (status PATCH)", (block.match(/\bT\(/g) || []).length],
    [/\{v:"58",date:"13 Des 2026",items:\[[^]*?Kalender & Konten Sosmed[^]*?Assignee<\/b> dan <b>Nama Member<\/b> diubah oleh Koordinator\/PIC; menghapus konten tetap oleh Koordinator/.test(app) && app.indexOf('{v:"58"') > app.indexOf('{v:"56"'), "\"Yang baru\" v58 after v56 describes the final permissions"],
    [has('"konten": ["U07", "Kalender & Konten Sosmed"]') && has('"kerja": ["U02", "Lembar Kerja Saya"]'), "feature id [MC-U07] for the new page, [MC-U02] preserved"],
  ].map(([ok, label, info]) => ({ ok: !!ok, label, info: info === undefined ? "" : String(info) }));
}

// ---------------------------------------------------------------- run on the exact artifact (controls)
const exactIso = (name) => artifact.reload(`${name}-${++isoN}`);
// SEC-05 layer isolation: cases listed here exercise the REC-02D inner guard, which the SEC-05 dispatcher gate now
// shadows. They (and their mutants) run on a copy of the artifact where ONLY that gate is neutralized; their assertions
// are unchanged. The gate itself is covered on the exact artifact ("stale-session-fallback-sec05", alat-uji/sec05).
// SEC-06A: the gate call also receives the strict access-list evidence; neutralizing it removes both dispatcher checks.
const GATE_FROM = "let aclStop = mcAclGate(a, l, strictAcl);", GATE_TO = "let aclStop = null;";
const INNER_CASES = new Set(["stale-session-fallback"]);
const gateOcc = TEXT.split(GATE_FROM).length - 1;
const INNER_TEXT = TEXT.replace(GATE_FROM, () => GATE_TO);
const innerPath = path.join(tmpDir(), "worker-mc58-inner-base.mjs");
fs.writeFileSync(innerPath, INNER_TEXT);
const innerIso = (n) => import(pathToFileURL(innerPath).href + `?iso=${n}-${++isoN}`);
const baseIso = (id) => (INNER_CASES.has(id) ? innerIso : exactIso);
report({ id: "inner-base-gate-anchor", checks: [{ ok: gateOcc === 1, label: "SEC-05 gate anchor occurs exactly once in the artifact", info: gateOcc }] });
const control = {};
for (const [id, [world, body]] of Object.entries(CASES)) { const r = await runCase(baseIso(id), id, world, body); control[id] = r; report(r); }
const feControl = frontendChecks(APP);
report({ id: "frontend", checks: feControl });
{
  const zo = fs.readFileSync(path.join(ROOT, "src", "legacy", "33-mc6-control-center.js"), "utf8");
  const ctx = {};
  const pick = (name) => { const i = APP.indexOf("function " + name + "("), j = APP.indexOf("\nfunction ", i + 1); return APP.slice(i, j); };
  vm.runInNewContext(pick("mc58Split") + ";this.sp=mc58Split;", ctx);
  report({ id: "helpers-version", checks: [
    { ok: JSON.stringify(ctx.sp("https://a.test/1\nhttps://b.test/2  https://c.test/3")) === '["https://a.test/1","https://b.test/2","https://c.test/3"]', label: "newline / space separated links" },
    { ok: JSON.stringify(ctx.sp("")) === "[]" && JSON.stringify(ctx.sp(undefined)) === "[]" && JSON.stringify(ctx.sp(null)) === "[]", label: "empty values give no links" },
    // AP-E (REC-02D-AP-E-OWNER-APPROVAL-2026-12-16): forward-compatible; a malformed label ("MCFITUR-58x") does not match
    { ok: Number((zo.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 58, label: "Pusat Kendali version label = MCFITUR-58 or later" },
  ] });
}

// ---------------------------------------------------------------- mutants
// [name, anchor, replacement, [[case, label, alsoAllowedLabels[]]]] — runtime mutants patch a temporary copy of dist/worker.js.
const MUTANTS = [
  ["qi-grants-media-delete", "    : te(a)\n      ? !0\n      : a.level !== \"PIC\"", "    : te(a) || (a.divKey === \"media\" && i === x(mcMedC))\n      ? !0\n      : a.level !== \"PIC\"", [["delete-restore", L.staffNoDelete, [L.staffNoRestore, "PIC Media: no delete / restore (unchanged)", "Volunteer Media: no delete / restore (unchanged)", "Pembina Media: no delete / restore (unchanged)"]]]],
  ["content-check-accepts-topics", "mcAclOk.has(a) && !!e && x(e) === x(mcMedC);", "mcAclOk.has(a) && !!e && [mcMedC, mcMedT].map(x).includes(x(e));", [["other-databases", L.topicsDenied, []]]],
  ["allowlist-filter-bypassed", "(b = mc58Filter(c.properties, J(mcPg).props, b))", "(b = b)", [["staff-restricted-change", L.memberChange, [L.memberNoWrite, "Staff change of Assignee is rejected with 403, no write", "Topics relation change is rejected (O-5 deferred), no write", "unchanged Assignee / Topics are dropped, never forwarded"]], ["staff-mixed-atomic", L.mixedAtomic, []]]],
  ["type-check-removed", "    if (Object.prototype.hasOwnProperty.call(mc58Allow, n) && mc58Allow[n] !== u.type) ae(\"Jenis kolom tidak sesuai\");\n", "", [["schema-drift", L.typeMismatch, []]]],
  ["unknown-property-accepted", "    if (!u) ae(\"Kolom tidak dikenal\");", "    if (!u) continue;", [["staff-unknown-readonly", L.unknownProp, ["prototype-like property names are unknown properties (403, no write)"]]]],
  ["restricted-unchanged-rejected", "    o || ae(\"Kolom ini hanya bisa diubah Koordinator/PIC\");", "    ae(\"Kolom ini hanya bisa diubah Koordinator/PIC\");", [["staff-form-unchanged-restricted", L.formUnchanged, [L.formOmits]]]],
  ["allowed-unchanged-forwarded", "      o || (t[n] = s);\n      continue;", "      t[n] = s;\n      continue;", [["staff-form-unchanged-restricted", L.formOmits, []], ["staff-noop", L.noop, []]]],
  ["noop-still-writes", "!Object.keys(b).length)) return V({ ok: !0, row: J(mcPg) });", "!1)) return V({ ok: !0, row: J(mcPg) });", [["staff-noop", L.noop, []]]],
  ["write-before-validation", "if (mcSt && ((b = mc58Filter(", "if (mcSt && (await n.updatePage(m, Z(c.properties, b)), (b = mc58Filter(", [["staff-mixed-atomic", L.mixedAtomic, []]]],
  ["non-media-page-read", "let mcPg = t.level === \"Staff\" && t.divKey === \"media\" && mcAclOk.has(t) ? await n.getPage(m) : null,", "let mcPg = t.level === \"Staff\" && mcAclOk.has(t) ? await n.getPage(m) : null,", [["early-rejection", L.nonMediaNoRead, []]]],
  ["pembina-granted", "return !!a && a.level === \"Staff\" && a.divKey === \"media\"", "return !!a && [\"Staff\", \"Pembina\"].includes(a.level) && a.divKey === \"media\"", [["flags-matrix", L.pembinaFlag, []]]],
  ["volunteer-granted", "return !!a && a.level === \"Staff\" && a.divKey === \"media\"", "return !!a && [\"Staff\", \"Volunteer\"].includes(a.level) && a.divKey === \"media\"", [["flags-matrix", L.volunteerFlag, []]]],
  ["marker-on-fallback", "  } catch {\n    return a;\n  }\n  let u = s.find((o) => o.email === a.email && o.active);", "  } catch {\n    return (mcAclOk.add(a), a);\n  }\n  let u = s.find((o) => o.email === a.email && o.active);", [["stale-session-fallback", L.stalePatch, [L.staleNoRead, L.staleFlag, L.claimedMarker]]]],
  ["patch-guard-without-marker", "t.divKey === \"media\" && mcAclOk.has(t) ? await n.getPage(m) : null,", "t.divKey === \"media\" ? await n.getPage(m) : null,", [["stale-session-fallback", L.staleNoRead, []]]],
  ["staff-check-without-marker", "a.divKey === \"media\" && mcAclOk.has(a) && !!e", "a.divKey === \"media\" && !!e", [["stale-session-fallback", L.staleFlag, []]]],
  ["restore-bypasses-qi", "(!g || !qi(t, g)) && ae(\"Anda tidak punya izin menghapus data ini\")", "!g && ae(\"Anda tidak punya izin menghapus data ini\")", [["delete-restore", L.staffNoDelete, [L.staffNoRestore, "PIC Media: no delete / restore (unchanged)", "Volunteer Media: no delete / restore (unchanged)", "Pembina Media: no delete / restore (unchanged)", "non-Media Staff: no delete / restore (unchanged)"]]]],
];
// frontend mutants: applied to a copy of the decoded Fn text; same detection rule on frontendChecks()
const FE_MUTANTS = [
  ["nav-trusts-divisions", 'm.letter==="K"||m.letter!=="V"&&m.user?.divKey==="media")}', 'm.letter==="K"||m.user?.divKey==="media"||(m.divisions||[]).some(s=>s.key==="media"))}', FE.nav],
  ["lock-call-removed", 'mc58Lock(c("#rf"),a,e),mc58Links(c("#rf"),a),', 'mc58Links(c("#rf"),a),', FE.lockCall],
  ["status-option-unescaped", '${opts.map(o=>`<option ${o===cur?"selected":""}>${r(o)}</option>`)', '${opts.map(o=>`<option ${o===cur?"selected":""}>${o}</option>`)', FE.escape],
];
const pick = (r, label) => r.checks.filter((c) => c.label === label);
for (const [name, from, to, targets] of MUTANTS) {
  const occurrences = TEXT.split(from).length - 1;
  const checks = [{ ok: occurrences === 1, label: "mutation anchor occurs exactly once in the artifact", info: occurrences }];
  if (occurrences === 1) {
    const p = path.join(tmpDir(), `worker-mut-mc58-${name}.mjs`), pIn = path.join(tmpDir(), `worker-mut-mc58-${name}-inner.mjs`);
    fs.writeFileSync(p, TEXT.replace(from, () => to));
    fs.writeFileSync(pIn, INNER_TEXT.replace(from, () => to));
    for (const [c, label, allowed] of targets) {
      const mutIso = (n) => import(pathToFileURL(INNER_CASES.has(c) ? pIn : p).href + `?iso=${n}-${++isoN}`);
      const ctl = pick(control[c], label), ctlOk = ctl.length === 1 && ctl[0].ok && control[c].checks.every((x) => x.ok);
      checks.push({ ok: ctlOk, label: `control: ${c} passes on the exact artifact, including "${label}"`, info: ctlOk ? "" : "control not passing" });
      const r = await runCase(mutIso, c, CASES[c][0], CASES[c][1]);
      const m = pick(r, label), fatal = r.checks.some((x) => !x.ok && x.label === EXC);
      const unrelated = r.checks.filter((x) => !x.ok && x.label !== label && !allowed.includes(x.label)).map((x) => x.label);
      const detected = m.length === 1 && !m[0].ok && !fatal && unrelated.length === 0;
      checks.push({ ok: detected, label: `mutant fails the intended assertion of ${c}`, info: detected ? "" : `NOT DETECTED${fatal ? " (exception)" : ""}${unrelated.length ? " (unrelated failures: " + unrelated.join("; ") + ")" : ""}` });
    }
  }
  report({ id: "mutant-" + name, checks });
}
for (const [name, from, to, label] of FE_MUTANTS) {
  const occurrences = APP.split(from).length - 1;
  const checks = [{ ok: occurrences === 1, label: "mutation anchor occurs exactly once in the decoded Fn", info: occurrences }];
  if (occurrences === 1) {
    const ctl = pick({ checks: feControl }, label), ctlOk = ctl.length === 1 && ctl[0].ok && feControl.every((x) => x.ok);
    checks.push({ ok: ctlOk, label: `control: frontend passes, including "${label}"` });
    const r = frontendChecks(APP.replace(from, () => to));
    const m = pick({ checks: r }, label), unrelated = r.filter((x) => !x.ok && x.label !== label).map((x) => x.label);
    const detected = m.length === 1 && !m[0].ok && unrelated.length === 0;
    checks.push({ ok: detected, label: "mutant fails the intended frontend assertion", info: detected ? "" : `NOT DETECTED${unrelated.length ? " (unrelated failures: " + unrelated.join("; ") + ")" : ""}` });
  }
  report({ id: "mutant-fe-" + name, checks });
}

console.log(`\nMCFITUR-58 kalender konten: ${scenarios - failures}/${scenarios} PASS`);
process.exit(failures ? 1 : 0);
