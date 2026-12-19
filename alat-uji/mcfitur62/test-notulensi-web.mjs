// MCFITUR-62 — offline tests: notulensi read, written and documented on the website (GET/POST /api/notulensi...).
// Part 1 evaluates src/legacy/27-mc62-notulensi-web.js (+ the MCFITUR-61 page layout) with an in-memory Notion and KV.
// Part 2 runs the built artifact with the MCFITUR-33/34 mocks plus a scripted in-memory Notion page store. No
// production, no real Notion, Google, Zoom, email or push.
// Run: node scripts/build.mjs && node alat-uji/mcfitur62/test-notulensi-web.mjs
// Mutants: MC62_MUTANT=<name> applies one deliberate fault to the fragment source in Part 1;
// node alat-uji/mcfitur62/test-notulensi-web.mjs --mutants runs every mutant and expects each to be detected.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parseFragment } from "../../scripts/asset-fn.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const FRAG = path.join(ROOT, "src/legacy/27-mc62-notulensi-web.js");
const FRAG61 = path.join(ROOT, "src/legacy/27-mc61-notulensi-format.js");
const EE = "42a66c05-68f8-814f-a840-000b0b87f646";
const hex = (s) => String(s || "").replace(/-/g, "").toLowerCase();

const MUTANTS = {
  "chair-cannot-edit": ["edit = manage || chair || notulen", "edit = manage || notulen"],
  "notulen-cannot-edit": ["edit = manage || chair || notulen", "edit = manage || chair"],
  "anyone-edits": ["edit = manage || chair || notulen", "edit = !0"],
  "notulen-can-assign": ["assign: manage || chair }", "assign: manage || chair || notulen }"],
  "pic-any-division": ['divPic = !!divKey && t.divKey === divKey && t.level === "PIC"', 'divPic = t.level === "PIC"'],
  "staff-manages-division": ['t.level === "PIC",', 't.level !== "Volunteer",'],
  "lead-role-ignored": ["MC62_PJ_LEAD.test(x.role", "/^$/.test(x.role"],
  "project-member-manages": ["return { member: !0, manage: !!(lead", "return { member: !0, manage: !0 || !!(lead"],
  "volunteer-sees-division": ['t.divKey === divKey && t.level !== "Volunteer"', "t.divKey === divKey"],
  "attendee-blind": ["(meta.attendees || []).includes(me)", "!1"],
  "pembina-blind": ["return te(t) || Mo(t);", "return te(t);"],
  "no-conflict-check": ["body.hash === m.hash ||", "!0 ||"],
  "renumber-off": ["[String(i + 1), ...c.slice(1)]", "c"],
  "empty-rows-kept": [".filter((c) => c.slice(1).some(Boolean))", ""],
  "cleared-rows-kept": ["let want = wanted[i] || Array", "if (!wanted[i]) continue;\n    let want = wanted[i] || Array"],
  "save-before-deny": ['L.rights.edit || r.deny("Hanya notulen yang ditunjuk', '0 && r.deny("Hanya notulen yang ditunjuk'],
  "legacy-editable": ['m.format === "mc61" || r.bad("Notulensi lama (format bebas) hanya', '!0 || r.bad("Notulensi lama (format bebas) hanya'],
  "photo-size": ["file.size <= MC62_MAX_PHOTO ||", "!0 ||"],
  "photo-type": ["MC62_PHOTO_TYPES.includes(file.type) ||", "!0 ||"],
  "no-notify": ["added.length &&\n    (await Q(", "0 &&\n    (await Q("],
  "notify-everyone": ["added = emails.filter((x) => !(meta.notulen || []).includes(x));", "added = emails;"],
  "index-read-fail-overwrites": ["if (!got.ok) return !1;", "if (!got.ok) got = { v: [] };"],
  "meta-read-not-strict": ["if (!got.ok && strict) throw", "if (0 && strict) throw"],
  "list-leaks": ["everyone ||\n          (divLabel", "!0 ||\n          (divLabel"],
  "picker-no-deny": ['L.rights.assign || r.deny("Hanya ketua rapat, PIC divisi, pimpinan proyek, atau Koordinator yang bisa menunjuk notulen");\n  let all', '0 && r.deny("x");\n  let all'],
  "picker-inactive": ["(await ke(n)).filter((g) => g.active && we(g.email))", "(await ke(n)).filter((g) => we(g.email))"],
  // MCFITUR-63
  "url-first-hex": ["/([0-9a-f]{32})\\/?$/i", "/([0-9a-f]{32})/i"],
  "project-link-ignored": ["linked = !meta?.project && !meta?.chair?.email ? await mc63ProjectOf(e, id) : null", "linked = null"],
  "bypass-open": ["if (mc62IsAll(t)) return;", "return;"],
  "category-anyone": ['L.rights.assign || r.deny("Hanya ketua rapat, PIC divisi, pimpinan proyek, atau Koordinator yang bisa memilih kategori")', "0"],
  "category-list-anyone": ['te(t) || r.deny("Hanya Koordinator yang bisa mengatur daftar kategori")', "0"],
  "category-list-overwrites": ['got.ok || r.json({ ok: !1, error: "Daftar kategori belum bisa dibaca', '0 && r.json({ ok: !1, error: "Daftar kategori belum bisa dibaca'],
  "category-unknown": ['r.bad("Kategori tidak dikenal. Muat ulang lalu pilih lagi.")', "0"],
  "reissued-ignored": ["if (!next || next === id) throw x;", "throw x;"],
  "wrong-database": ['mc62Id(page.parent?.data_source_id) === mc62Id(Ee) ||', "!0 ||"],
};

if (process.argv.includes("--mutants")) {
  let missed = 0;
  for (const name of Object.keys(MUTANTS)) {
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--unit-only"], { env: { ...process.env, MC62_MUTANT: name }, encoding: "utf8" });
    const killed = r.status === 1; // 2 = anchor missing (counted as SURVIVED so a stale anchor is noticed)
    missed += killed ? 0 : 1;
    console.log(`${killed ? "KILLED " : "SURVIVED"}  mutant ${name}`);
  }
  console.log(`\nmutants: ${Object.keys(MUTANTS).length - missed}/${Object.keys(MUTANTS).length} detected`);
  process.exit(missed ? 1 : 0);
}

let failures = 0, total = 0;
const ck = (ok, label, info = "") => {
  total++;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${!ok && info !== "" ? "  — " + info : ""}`);
  return ok;
};

// ------------------------------------------------------------------ shared in-memory Notion page store
// Blocks are stored as Notion returns them (rich_text with text.content and plain_text); tables keep their rows as
// child blocks, like the real API after page creation.
function makeStore() {
  const blocks = new Map(), pages = new Map();
  let seq = 0;
  const nid = () => (0xb000000 + seq++).toString(16).padStart(32, "b");
  const rt = (arr) => (arr || []).map((t) => ({ ...t, plain_text: t.text?.content ?? t.plain_text ?? "" }));
  const st = { blocks, pages, patches: 0, appends: 0, uploads: [], childReads: 0 };
  st.insert = (parent, list) => {
    for (const b of list) {
      const id = nid(), rec = { id, type: b.type, data: JSON.parse(JSON.stringify(b[b.type] || {})), children: [] };
      if (b.type === "table") {
        const rows = rec.data.children || [];
        delete rec.data.children;
        blocks.set(id, rec);
        st.insert(id, rows);
      } else blocks.set(id, rec);
      if (rec.data.rich_text) rec.data.rich_text = rt(rec.data.rich_text);
      if (rec.type === "table_row") rec.data.cells = rec.data.cells.map(rt);
      if (rec.data.caption) rec.data.caption = rt(rec.data.caption);
      if (rec.type === "image" && rec.data.type === "file_upload") rec.data = { type: "file", file: { url: "https://files.example.test/" + rec.data.file_upload.id }, caption: rec.data.caption || [] };
      (pages.get(parent)?.children || blocks.get(parent).children).push(id);
    }
  };
  st.addPage = (id, { title, labels = [], ket = "", body = [], trashed = false, ds = EE }) => {
    pages.set(id, { id, title, labels, ket, trashed, ds, children: [], created: new Date(Date.UTC(2027, 0, 1) + pages.size * 6e4).toISOString() });
    st.insert(id, body);
  };
  st.pageJson = (id) => {
    const p = pages.get(id);
    return p && {
      object: "page", id, url: "https://www.notion.so/" + id, in_trash: p.trashed, created_time: p.created,
      parent: { type: "data_source_id", data_source_id: p.ds, database_id: "db" },
      properties: {
        Nama: { type: "title", title: [{ plain_text: p.title }] },
        Keterangan: { type: "rich_text", rich_text: [{ plain_text: p.ket }] },
        "Divisi/Event": { type: "multi_select", multi_select: p.labels.map((name) => ({ name })) },
      },
    };
  };
  st.childJson = (id) => {
    st.childReads++;
    const ids = pages.get(id)?.children || blocks.get(id)?.children;
    return ids && ids.map((c) => { const b = blocks.get(c); return { object: "block", id: c, type: b.type, has_children: b.children.length > 0, [b.type]: b.data }; });
  };
  st.patch = (id, body) => {
    const b = blocks.get(id);
    if (!b || !body.table_row) return false;
    b.data.cells = body.table_row.cells.map(rt);
    st.patches++;
    return true;
  };
  st.append = (id, children) => { st.appends++; st.insert(id, children); };
  st.cells = (tableIdx, pageId) => {
    const t = pages.get(pageId).children.map((c) => blocks.get(c)).filter((b) => b.type === "table")[tableIdx];
    return t.children.map((c) => blocks.get(c).data.cells.map((x) => x.map((y) => y.plain_text).join("")));
  };
  return st;
}

// ------------------------------------------------------------------ Part 1: fragment unit tests
let src = fs.readFileSync(FRAG, "utf8");
const mutant = process.env.MC62_MUTANT;
if (mutant) {
  const [a, b] = MUTANTS[mutant] || [];
  if (!a || !src.includes(a)) { console.error("unknown mutant or anchor missing: " + mutant); process.exit(2); }
  src = src.replace(a, b);
}
class HttpError extends Error { constructor(s, m) { super(m); this.status = s; } }
const kvStore = new Map(), notified = [], projects = new Map();
let kvFailGet = false, ntSeq = 0;
const ctx = vm.createContext({
  Ee: EE, ze: HttpError, console,
  te: (u) => u.level === "Koordinator",
  Mo: (u) => u.level === "Pembina",
  ee: [{ key: "media", name: "Media" }, { key: "finance", name: "Finance" }],
  Fe: { media: { notulensi: "Media" }, finance: { notulensi: "Finance & Business Development" } },
  we: (a) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(a || "")),
  x: (a) => { const e = hex(a); return e.length !== 32 ? String(a || "") : `${e.slice(0, 8)}-${e.slice(8, 12)}-${e.slice(12, 16)}-${e.slice(16, 20)}-${e.slice(20)}`; },
  mc35Put: async (e, k, v) => { kvStore.set(k, JSON.stringify(v)); return true; },
  M: async (e, k, d) => (kvStore.has(k) ? JSON.parse(kvStore.get(k)) : d),
  Q: async (e, to, msg) => { notified.push({ to, msg }); },
  V: (o, s = 200) => ({ status: s, body: o }),
  Fr: async () => [...projects.values()],
  rs: (p, u, isK) => isK(u) || p.members.some((m) => m.email === u.email),
  mcPjGet: async (e, id) => projects.get(id) || null,
  re: (a) => String(a || "").trim().toLowerCase(),
  ke: async () => [
    { name: "Ketua Rapat", email: "ketua@example.test", level: "Staff", divisi: "Media", active: true },
    { name: "Staf Media", email: "staf.media@example.test", level: "Staff", divisi: "Media", active: true },
    { name: "Notulen", email: "notulen@example.test", level: "Staff", divisi: "Finance", active: true },
    { name: "Panitia", email: "panitia@example.test", level: "Volunteer", divisi: "", active: true },
    { name: "Leader", email: "leader@example.test", level: "Volunteer", divisi: "", active: true },
    { name: "Nonaktif", email: "off@example.test", level: "Staff", divisi: "Media", active: false },
    { name: "Koordinator", email: "koor@example.test", level: "Koordinator", divisi: "", active: true },
  ],
  Xe: (d) => ({ Media: { key: "media" }, Finance: { key: "finance" } })[d] || null,
  Nt: (p, u, isK) => isK(u) || String(p.owner || "").toLowerCase() === u.email,
  mcPjCan: (p, u, r, cap) => ((p.access || {})[u.email] || []).includes(cap),
  Re: async () => [{ type: "paragraph", text: "legacy" }],
  nt: () => "n" + ++ntSeq,
  Bo: async (n, id) => (st.pages.has(hex(id)) ? [ctx.x(id), ctx.x(st.pages.get(hex(id)).ds)] : [ctx.x(id)]),
  mr: "https://api.notion.test/v1", nn: "2025-09-03",
});
// same contract as fragment 19 mc35ReadList (missing → ok [], failed get / bad JSON / not an array → ok false)
ctx.mc35ReadList = async (e, k) => {
  let t;
  try { t = await e.MC_KV.get(k); } catch { return { ok: false, why: "read" }; }
  if (t == null) return { ok: true, v: [] };
  let v;
  try { v = JSON.parse(t); } catch { return { ok: false, why: "json" }; }
  return Array.isArray(v) ? { ok: true, v } : { ok: false, why: "shape" };
};
const ENV = { NOTION_TOKEN: "offline", MC_KV: { get: async (k) => { if (kvFailGet) throw new Error("kv down"); return kvStore.has(k) ? kvStore.get(k) : null; } } };
try {
  vm.runInContext(fs.readFileSync(FRAG61, "utf8") + "\n" + src + "\n;globalThis.__t = { mc62Candidates, mc62Names, mc62SaveMeta, mc62Rights, mc62Sections, mc62List, mc62Read, mc62Save, mc62Assign, mc62Photo, mc62Hash, mc62IndexPut, mc61Blocks, mc63UrlId, mc63NoBypass, mc63EditCats, mc63SetCat };", ctx);
} catch (er) {
  console.log("FAIL  fragment loads — " + er.message);
  process.exit(1);
}
const T = ctx.__t;

const st = makeStore();
const notion = {
  getPage: async (id) => { const p = st.pageJson(hex(id)); if (!p) throw Object.assign(new Error("nf"), { status: 404 }); return p; },
  getChildren: async (id) => st.childJson(hex(id)) || [],
  call: async (method, p, body) => {
    if (method === "PATCH" && /^\/blocks\/[0-9a-f]{32}$/.test(p)) { st.patch(p.slice(8), body); return {}; }
    if (method === "POST" && p === "/file_uploads") { st.uploads.push(body); return { id: "fu" + st.uploads.length, upload_url: "https://api.notion.test/v1/file_uploads/fu/send" }; }
    throw new Error("unexpected call " + method + " " + p);
  },
  appendChildren: async (id, children) => st.append(hex(id), children),
  query: async () => ({ results: [...st.pages.keys()].reverse().map(st.pageJson).filter((p) => !p.in_trash) }),
  cached: async (k, ttl, fn) => fn(),
  clearCache: () => {},
};
const r = {
  bad: (m) => { throw new HttpError(400, m); },
  deny: (m) => { throw new HttpError(403, m); },
  json: (body, status) => { const e = new HttpError(status, body.error); e.mc62Body = body; throw e; },
};
const attempt = async (fn) => { try { return { ok: true, v: await fn() }; } catch (er) { return { ok: false, status: er.status, msg: er.message, body: er.mc62Body }; } };

const koor = { email: "koor@example.test", name: "Koordinator", level: "Koordinator" };
const chair = { email: "ketua@example.test", name: "Ketua Rapat", level: "Staff", divKey: "media" };
const notulen = { email: "notulen@example.test", name: "Notulen", level: "Staff", divKey: "finance" };
const mediaStaff = { email: "staf.media@example.test", name: "Staf Media", level: "Staff", divKey: "media" };
const mediaVol = { email: "vol.media@example.test", name: "Relawan Media", level: "Volunteer", divKey: "media" };
const guest = { email: "tamu@example.test", name: "Tamu", level: "Staff", divKey: "finance" };
const stranger = { email: "orang@example.test", name: "Orang Lain", level: "Staff", divKey: "finance" };
const pembina = { email: "pembina@example.test", name: "Pembina", level: "Pembina" };
const projMember = { email: "panitia@example.test", name: "Panitia", level: "Volunteer", divKey: null };

const body61 = (attendees = ["Ketua Rapat", "Tamu"]) => T.mc61Blocks({ title: "Rapat Media", number: "001/UND/MED/MC/I/2027", dateLabel: "Senin", location: "Zoom", agenda: "Evaluasi", chair: "Ketua Rapat", attendees });
const P1 = "a1".repeat(16), P2 = "a2".repeat(16), PLEG = "a3".repeat(16), PPRJ = "a4".repeat(16), POTHER = "a5".repeat(16);
st.addPage(P1, { title: "Rapat Media — 2027-01-04", labels: ["Media"], ket: "No. Undangan: 001/UND/MED/MC/I/2027\nJadwal", body: body61() });
st.addPage(P2, { title: "Rapat Finance — 2027-01-05", labels: ["Finance & Business Development"], ket: "Jadwal", body: body61([]) });
st.addPage(PLEG, { title: "Rapat lama", labels: ["Media"], body: [{ object: "block", type: "paragraph", paragraph: { rich_text: [{ type: "text", text: { content: "catatan bebas" } }] } }] });
st.addPage(PPRJ, { title: "Rapat Panitia", labels: [], body: body61([]) });
st.addPage(POTHER, { title: "Bukan notulensi", labels: [], ds: "11111111-1111-1111-1111-111111111111", body: body61([]) });
projects.set("pj1", { id: "pj1", name: "Pesantren Kilat", owner: "pemilik@example.test", members: [{ email: projMember.email }, { email: "leader@example.test", role: "Leader Acara" }, { email: "pj@example.test", role: "PJ Konsumsi" }, { email: "pemilik@example.test" }, { email: "akses@example.test" }], access: { "akses@example.test": ["rapat"] }, rapat: [] });

await T.mc62SaveMeta(ENV, P1, { title: "Rapat Media", date: "2027-01-04", division: "media", chairEmail: "Ketua@Example.test", chairName: "Ketua Rapat", attendees: ["tamu@example.test", "", "TAMU@example.test"] });
await T.mc62SaveMeta(ENV, PPRJ, { title: "Rapat Panitia", division: null, project: "pj1", projectName: "Pesantren Kilat", chairEmail: koor.email, chairName: koor.name, attendees: [] });
const meta1 = JSON.parse(kvStore.get("ntl:" + P1))[0];
ck(meta1.chair.email === "ketua@example.test" && JSON.stringify(meta1.attendees) === '["tamu@example.test"]' && meta1.notulen.length === 0, "metadata: chair lower-cased, attendees de-duplicated, no notulen yet", JSON.stringify(meta1));
ck(JSON.parse(kvStore.get("ntlidx")).length === 2, "metadata write also updates the listing index");

// rights matrix
const R = (u, meta, div, pm) => JSON.stringify(T.mc62Rights(u, meta, div, pm));
ck(R(koor, null, null, false) === '{"view":true,"edit":true,"assign":true}', "Koordinator: view, edit, assign (even without metadata)");
ck(R(chair, meta1, "media", false) === '{"view":true,"edit":true,"assign":true}', "chair: view, edit, assign");
ck(R(notulen, { ...meta1, notulen: [notulen.email] }, "media", false) === '{"view":true,"edit":true,"assign":false}', "appointed notulen: view + edit, cannot appoint");
ck(R(mediaStaff, meta1, "media", false) === '{"view":true,"edit":false,"assign":false}', "division member: view only");
ck(R(mediaVol, meta1, "media", false) === '{"view":false,"edit":false,"assign":false}', "volunteer of the division without invitation: no access");
ck(R(guest, meta1, "media", false) === '{"view":true,"edit":false,"assign":false}', "meeting invitee from another division: view only");
ck(R(stranger, meta1, "media", false) === '{"view":false,"edit":false,"assign":false}', "unrelated member: no access");
ck(R(pembina, meta1, "media", false) === '{"view":true,"edit":false,"assign":false}', "Pembina: view all, no edit");
ck(R(projMember, null, null, true) === '{"view":true,"edit":false,"assign":false}', "project member: view project notulensi");
// MCFITUR-62b: division PIC and project leads manage
const mediaPic = { email: "pic.media@example.test", name: "PIC Media", level: "PIC", divKey: "media" };
const financePic = { email: "pic.fin@example.test", name: "PIC Finance", level: "PIC", divKey: "finance" };
ck(R(mediaPic, null, "media", false) === '{"view":true,"edit":true,"assign":true}', "division PIC: manages own-division notulensi (even without metadata)");
ck(R(financePic, meta1, "media", false) === '{"view":false,"edit":false,"assign":false}', "PIC of another division: no access");
ck(R(mediaPic, null, null, false) === '{"view":false,"edit":false,"assign":false}', "division PIC: no rights on a page without division");
ck(R(projMember, null, null, { member: true, manage: true }) === '{"view":true,"edit":true,"assign":true}', "project lead: manages project notulensi");
ck(R(projMember, null, null, { member: true, manage: false }) === '{"view":true,"edit":false,"assign":false}', "project member object: view only");

// structured read
const rd = await attempt(() => T.mc62Read(ENV, chair, notion, P1, r));
ck(rd.ok && rd.v.format === "mc61" && rd.v.header.nomor === "001/UND/MED/MC/I/2027" && rd.v.header.ketua === "Ketua Rapat", "read: header fields parsed from the MCFITUR-61 table", JSON.stringify(rd.v?.header || rd.msg));
ck(rd.ok && rd.v.pembahasan.length === 0 && JSON.stringify(rd.v.hadir) === '["Ketua Rapat","Tamu"]' && rd.v.tidak.length === 0, "read: empty discussion rows hidden, prefilled Hadir names", JSON.stringify(rd.v && [rd.v.pembahasan, rd.v.hadir]));
ck(rd.ok && rd.v.canEdit === true && rd.v.canAssign === true && typeof rd.v.hash === "string", "read: chair gets canEdit/canAssign and a content hash");
const rdS = await attempt(() => T.mc62Read(ENV, stranger, notion, P1, r));
ck(!rdS.ok && rdS.status === 403, "read: unrelated member denied", rdS.status);
const rdV = await attempt(() => T.mc62Read(ENV, mediaStaff, notion, P1, r));
ck(rdV.ok && rdV.v.canEdit === false && rdV.v.canAssign === false, "read: division member sees it read-only");
const rdL = await attempt(() => T.mc62Read(ENV, mediaStaff, notion, PLEG, r));
ck(rdL.ok && rdL.v.format === "legacy" && rdL.v.canEdit === false && Array.isArray(rdL.v.blocks), "read: free-form (pre-MCFITUR-61) page → legacy view, not editable", JSON.stringify(rdL.v || rdL.msg).slice(0, 120));
const rdO = await attempt(() => T.mc62Read(ENV, koor, notion, POTHER, r));
ck(!rdO.ok && rdO.status === 400, "read: a page outside the Notulensi database is refused", rdO.status);
const rdBad = await attempt(() => T.mc62Read(ENV, koor, notion, "../x", r));
ck(!rdBad.ok && rdBad.status === 400, "read: invalid id refused");
const rdP = await attempt(() => T.mc62Read(ENV, projMember, notion, PPRJ, r));
ck(rdP.ok && rdP.v.projectName === "Pesantren Kilat", "read: project member reads the project notulensi", rdP.msg || "");
ck(rdP.ok && rdP.v.canEdit === false && rdP.v.canAssign === false, "read: plain project member cannot edit");
for (const [em, why] of [["leader@example.test", "role Leader Acara"], ["pj@example.test", "role PJ Konsumsi"], ["pemilik@example.test", "project owner"], ["akses@example.test", "rapat capability"]]) {
  const x = await attempt(() => T.mc62Read(ENV, { email: em, name: em, level: "Volunteer", divKey: null }, notion, PPRJ, r));
  ck(x.ok && x.v.canEdit === true && x.v.canAssign === true, "read: project lead manages (" + why + ")", x.msg || "");
}
const rdPic = await attempt(() => T.mc62Read(ENV, mediaPic, notion, P1, r));
// MCFITUR-62c: notulen picker
const cand = await attempt(() => T.mc62Candidates(ENV, chair, notion, P1, r));
const labels = cand.ok ? cand.v.groups.map((g) => g.label) : [];
ck(cand.ok && JSON.stringify(labels) === '["Divisi Media","Divisi Finance","Koordinator & lainnya"]', "picker: accounts grouped per division, then the rest", JSON.stringify(labels) + (cand.msg || ""));
ck(cand.ok && !cand.v.groups.flatMap((g) => g.people).some((p) => p.email === "off@example.test"), "picker: inactive accounts are not offered");
ck(cand.ok && cand.v.groups[0].people.some((p) => p.name === "Staf Media" && p.email === "staf.media@example.test"), "picker: entries carry the name to show and the account to save");
const candP = await attempt(() => T.mc62Candidates(ENV, koor, notion, PPRJ, r));
ck(candP.ok && candP.v.groups[0].label === "Tim proyek: Pesantren Kilat" && candP.v.groups[0].people.some((p) => p.email === "leader@example.test" && p.note === "Leader Acara"), "picker: project notulensi lists the project team first, with roles", JSON.stringify(candP.v?.groups?.[0] || candP.msg));
const candS = await attempt(() => T.mc62Candidates(ENV, mediaStaff, notion, P1, r));
ck(!candS.ok && candS.status === 403, "picker: only those who may appoint notulen get the list", candS.status);
const nm = await T.mc62Names(notion, ["staf.media@example.test", "x@example.test"]);
ck(JSON.stringify(nm) === '["Staf Media","x@example.test"]', "names: notulen shown by account name, unknown kept as is", JSON.stringify(nm));
ck(rdPic.ok && rdPic.v.canEdit === true && rdPic.v.canAssign === true, "read: division PIC manages a division notulensi", rdPic.msg || "");

// save
const before = { patches: st.patches, appends: st.appends };
const sv1 = await attempt(() => T.mc62Save(ENV, notulen, notion, P1, { hash: rd.v.hash, pembahasan: [["x", "Evaluasi konten", "Buat jadwal", "10 Jan", "Ketua"]], kesimpulan: "OK", hadir: ["Ketua Rapat"], tidak: ["Tamu"] }, r));
ck(!sv1.ok && sv1.status === 403 && st.patches === before.patches, "save: notulen not yet appointed → denied, nothing written", sv1.status);
const as1 = await attempt(() => T.mc62Assign(ENV, mediaStaff, notion, P1, { emails: [notulen.email] }, r));
ck(!as1.ok && as1.status === 403, "assign: division member cannot appoint notulen");
const as2 = await attempt(() => T.mc62Assign(ENV, chair, notion, P1, { emails: ["NOTULEN@example.test", "bukan-email", notulen.email] }, r));
ck(as2.ok && JSON.stringify(as2.v.notulen) === '["notulen@example.test"]' && as2.v.notified === 1, "assign: chair appoints a notulen (valid, de-duplicated emails)", JSON.stringify(as2.v || as2.msg));
ck(notified.length === 1 && JSON.stringify(notified[0].to) === '["notulen@example.test"]' && /#\/notulensi\?id=/.test(notified[0].msg.link), "assign: the new notulen is notified with a website link", JSON.stringify(notified));
const as3 = await attempt(() => T.mc62Assign(ENV, chair, notion, P1, { emails: [notulen.email] }, r));
ck(as3.ok && as3.v.notified === 0 && notified.length === 1, "assign: re-saving the same list notifies nobody again");
const as4 = await attempt(() => T.mc62Assign(ENV, { ...notulen }, notion, P1, { emails: [stranger.email] }, r));
ck(!as4.ok && as4.status === 403, "assign: an appointed notulen cannot appoint others");
const idx = JSON.parse(kvStore.get("ntlidx")).find((e) => e.id === P1);
ck(idx && idx.a.includes(notulen.email) && idx.a.includes(chair.email), "assign: listing index updated with the notulen", JSON.stringify(idx));

const sv2 = await attempt(() => T.mc62Save(ENV, notulen, notion, P1, { hash: rd.v.hash, pembahasan: [["x", "Evaluasi konten", "Buat jadwal", "10 Jan", "Ketua"], ["", "", "", "", ""], ["9", "Anggaran", "", "", ""]], kesimpulan: "Sepakat", hadir: ["Ketua Rapat", "Notulen"], tidak: ["Tamu"] }, r));
ck(sv2.ok && sv2.v.changed > 0, "save: appointed notulen saves", sv2.msg || "");
const pb = st.cells(1, P1);
ck(JSON.stringify(pb.slice(1, 3)) === JSON.stringify([["1", "Evaluasi konten", "Buat jadwal", "10 Jan", "Ketua"], ["2", "Anggaran", "", "", ""]]), "save: rows written, empty rows dropped, numbering rewritten", JSON.stringify(pb));
ck(JSON.stringify(pb.slice(3)) === JSON.stringify([["3", "", "", "", ""], ["4", "", "", "", ""]]), "save: unused template rows stay empty with their number", JSON.stringify(pb.slice(3)));
ck(JSON.stringify(st.cells(2, P1)) === '[["Catatan Tambahan/Simpulan"],["Sepakat"]]', "save: kesimpulan written under the header row", JSON.stringify(st.cells(2, P1)));
ck(JSON.stringify(st.cells(3, P1)) === '[["Hadir","Tidak Hadir"],["Ketua Rapat","Tamu"],["Notulen",""]]', "save: attendance written in two columns", JSON.stringify(st.cells(3, P1)));
ck(JSON.stringify(st.cells(0, P1)[2]) === JSON.stringify(["Agenda Rapat : Evaluasi", "Ketua Rapat : Ketua Rapat"]), "save: header table untouched");
const sv3 = await attempt(() => T.mc62Save(ENV, chair, notion, P1, { hash: rd.v.hash, pembahasan: [], kesimpulan: "", hadir: [], tidak: [] }, r));
ck(!sv3.ok && sv3.status === 409 && sv3.body?.conflict === true, "save: stale hash → 409 conflict, nothing overwritten", sv3.status);
ck(st.cells(2, P1)[1][0] === "Sepakat", "save: content after a conflict is unchanged");
const p0 = st.patches;
const sv4 = await attempt(() => T.mc62Save(ENV, chair, notion, P1, { hash: sv2.v.hash, pembahasan: [["", "Anggaran", "", "", ""]], kesimpulan: "Sepakat", hadir: ["Ketua Rapat", "Notulen"], tidak: ["Tamu"] }, r));
ck(sv4.ok && JSON.stringify(st.cells(1, P1).slice(1, 3)) === JSON.stringify([["1", "Anggaran", "", "", ""], ["2", "", "", "", ""]]), "save: a removed row is cleared (the website never deletes blocks)", JSON.stringify(st.cells(1, P1)));
ck(st.patches - p0 === 2, "save: only changed rows are patched", st.patches - p0);
const big = Array.from({ length: 7 }, (_, i) => ["", "Poin " + i, "", "", ""]);
const sv5 = await attempt(() => T.mc62Save(ENV, koor, notion, P1, { hash: sv4.v.hash, pembahasan: big, kesimpulan: "Sepakat", hadir: ["Ketua Rapat", "Notulen"], tidak: ["Tamu"] }, r));
ck(sv5.ok && st.cells(1, P1).length === 8 && st.cells(1, P1)[7][0] === "7", "save: more rows than the template → rows appended", JSON.stringify(st.cells(1, P1).length));
const sv6 = await attempt(() => T.mc62Save(ENV, mediaStaff, notion, P1, { hash: sv5.v?.hash, pembahasan: [], hadir: [], tidak: [] }, r));
ck(!sv6.ok && sv6.status === 403, "save: division member (read-only) denied");
const sv7 = await attempt(() => T.mc62Save(ENV, koor, notion, PLEG, { hash: "x" }, r));
ck(!sv7.ok && sv7.status === 400, "save: legacy free-form page cannot be edited");
kvFailGet = true;
const sv8 = await attempt(() => T.mc62Save(ENV, notulen, notion, P1, { hash: sv5.v?.hash, pembahasan: [], hadir: [], tidak: [] }, r));
const lenIdx = JSON.parse(kvStore.get("ntlidx")).length;
await T.mc62IndexPut(ENV, "ff".repeat(16), { chair: {}, notulen: [], attendees: [] });
kvFailGet = false;
ck(!sv8.ok && sv8.status === 503, "save: KV read failure is not mistaken for 'no notulen appointed' (503)", sv8.status);
ck(JSON.parse(kvStore.get("ntlidx")).length === lenIdx, "index: unreadable index is not overwritten with a shortened list");
const savedIdx = kvStore.get("ntlidx");
kvStore.set("ntlidx", JSON.stringify({ broken: true }));
await T.mc62IndexPut(ENV, "fe".repeat(16), { chair: {}, notulen: [], attendees: [] });
ck(kvStore.get("ntlidx") === JSON.stringify({ broken: true }), "index: unexpected structure is left alone, not replaced");
kvStore.set("ntlidx", savedIdx);

// photo
const form = (file, caption = "") => ({ formData: async () => ({ get: (k) => (k === "file" ? file : caption) }) });
const img = (type, size) => ({ type, size, name: "foto rapat.jpg" });
ctx.fetch = async () => ({ ok: true });
ctx.FormData = class { append() {} };
const ph1 = await attempt(() => T.mc62Photo(form(img("image/jpeg", 6 * 1024 * 1024)), ENV, koor, notion, P1, r));
ck(!ph1.ok && ph1.status === 400 && st.uploads.length === 0, "photo: over 5 MB refused before any upload", ph1.msg);
const ph2 = await attempt(() => T.mc62Photo(form(img("application/pdf", 1000)), ENV, koor, notion, P1, r));
ck(!ph2.ok && ph2.status === 400 && st.uploads.length === 0, "photo: non-image refused", ph2.msg);
const ph3 = await attempt(() => T.mc62Photo(form(img("image/png", 1000)), ENV, mediaStaff, notion, P1, r));
ck(!ph3.ok && ph3.status === 403, "photo: read-only member denied");
const ph4 = await attempt(() => T.mc62Photo(form(img("image/png", 2000), "Foto bersama"), ENV, notulen, notion, P1, r));
const rd2 = await attempt(() => T.mc62Read(ENV, koor, notion, P1, r));
ck(ph4.ok && st.uploads.length === 1 && rd2.v.photos.length === 1 && rd2.v.photos[0].caption === "Foto bersama", "photo: notulen uploads, image appended under Dokumentasi Rapat", JSON.stringify(rd2.v?.photos));

// list
const ids = async (u) => (await T.mc62List(ENV, u, notion)).items.map((i) => i.id).sort().join(",");
ck((await ids(koor)) === [P1, P2, PLEG, PPRJ, POTHER].sort().join(","), "list: Koordinator sees every notulensi");
ck((await ids(mediaStaff)) === [P1, PLEG].sort().join(","), "list: division member sees the division's notulensi only", await ids(mediaStaff));
ck((await ids(mediaVol)) === "", "list: volunteer without invitation sees nothing of the division");
ck((await ids(guest)) === [P1, P2].sort().join(","), "list: invitee sees the meeting they were invited to (plus their own division)", await ids(guest));
ck((await ids(notulen)).includes(P1) && (await ids(notulen)).includes(P2), "list: appointed notulen sees it (and their own division)", await ids(notulen));
ck((await ids(projMember)) === PPRJ, "list: project member sees the project notulensi", await ids(projMember));
ck((await ids(stranger)) === P2, "list: unrelated member sees only their own division", await ids(stranger));
const lk = (await T.mc62List(ENV, koor, notion)).items.find((i) => i.id === PPRJ);
ck(lk.project === "pj1" && lk.projectName === "Pesantren Kilat" && (await T.mc62List(ENV, koor, notion)).items.find((i) => i.id === P1).number === "001/UND/MED/MC/I/2027", "list: project name and invitation number shown", JSON.stringify(lk));

// ------------------------------------------------------------------ MCFITUR-63: project notulensi, categories, bypass
const OLD = "b1".repeat(16), GONE = "b2".repeat(16), NEXT = "b3".repeat(16), KR = "b4".repeat(16);
const link = (id, title = "Rapat-Panitia-2026-12-17-") => "https://www.notion.so/" + title + id;
ck(T.mc63UrlId(link(OLD)) === OLD && T.mc63UrlId(link(OLD, "Rapat-Media-")) === OLD && T.mc63UrlId(link(OLD) + "?pvs=4") === OLD && T.mc63UrlId(OLD) === OLD && T.mc63UrlId("") === "", "link: page id taken from the end, also after a title ending with a date", T.mc63UrlId(link(OLD)));
st.addPage(OLD, { title: "Rapat Panitia \u2014 2026-12-17", labels: [], body: body61([]) });
st.addPage(GONE, { title: "Rapat Batal \u2014 2026-12-09", labels: [], body: body61([]), trashed: true });
st.addPage(NEXT, { title: "Rapat Batal \u2014 2026-12-09", labels: [], body: body61([]) });
st.addPage(KR, { title: "Rapat Inti \u2014 2026-12-20", labels: ["Koordinator"], ket: "No. Undangan: 001/UND/KOOR/MC/XII/2026", body: body61([]) });
projects.get("pj1").rapat = [{ id: "r1", calId: "cal1", notulensiUrl: link(OLD) }, { id: "r2", calId: "cal2", notulensiUrl: link(GONE) }];
const asLead = { email: "leader@example.test", name: "Leader", level: "Volunteer", divKey: null };
const get = (u, id) => attempt(() => T.mc62Read(ENV, u, notion, id, r));
for (const [u, want, edit, why] of [[koor, true, true, "Koordinator"], [pembina, true, false, "Pembina"], [projMember, true, false, "volunteer in the project"], [asLead, true, true, "project leader"], [stranger, false, false, "member outside the project"], [mediaVol, false, false, "volunteer outside the project"]]) {
  const x = await get(u, OLD), listed = (await ids(u)).includes(OLD);
  ck(x.ok === want && listed === want && (want ? x.v.canEdit === edit && x.v.canAssign === edit && x.v.projectName === "Pesantren Kilat" : x.status === 403), `project notulensi without metadata: ${why} → ${want ? "opens" : "denied"}, list and open agree`, JSON.stringify([x.ok, x.status, x.v?.canEdit, listed]));
}
const asg = await attempt(() => T.mc62Assign(ENV, asLead, notion, OLD, { emails: ["panitia@example.test"] }, r));
const oldMeta = JSON.parse(kvStore.get("ntl:" + OLD) || "[{}]")[0];
ck(asg.ok && oldMeta.project === "pj1" && oldMeta.projectName === "Pesantren Kilat" && (await get(projMember, OLD)).v?.canEdit === true, "project leader appoints a notulen on an older notulensi; the project is recorded", JSON.stringify(oldMeta));
kvStore.set("meet:cal2", JSON.stringify({ notulensiId: ctx.x(NEXT) }));
const re1 = await get(projMember, GONE), re2 = await get(stranger, GONE);
ck(re1.ok === false && re1.status === 403 && re2.status === 403, "recreated notulensi: the access check runs on the valid page", JSON.stringify([re1.status, re2.status]));
const re3 = await get(koor, GONE);
ck(re3.ok && re3.v.id === NEXT, "recreated notulensi: the old project link opens the valid page", JSON.stringify(re3.v?.id || re3.msg));
kvStore.delete("meet:cal2");
const re4 = await get(koor, GONE);
ck(!re4.ok && re4.status === 400, "deleted notulensi without a replacement stays closed", re4.status);

// generic page/block routes
for (const [u, kind, id, want] of [[mediaStaff, "page", P2, 403], [mediaPic, "page", P2, 403], [mediaStaff, "block", P2, 403], [mediaStaff, "block", "cc".repeat(16), 403], [mediaStaff, "page", POTHER, 0], [koor, "page", P2, 0], [pembina, "page", P2, 0]]) {
  const x = await attempt(() => T.mc63NoBypass(u, notion, id, kind));
  ck(want ? !x.ok && x.status === want : x.ok, `generic ${kind} route: ${u.name} on ${id === POTHER ? "another page" : id === P2 ? "a notulensi" : "an unresolved block"} → ${want || "allowed"}`, x.status);
}

// categories
const cat = (u, b) => attempt(() => T.mc63EditCats(ENV, u, b, r));
ck((await cat(mediaPic, { action: "add", name: "Evaluasi" })).status === 403 && !kvStore.has("ntlcat"), "category list: only Koordinator may change it");
const c1 = await cat(koor, { action: "add", name: "  Evaluasi   Event " });
ck(c1.ok && c1.v.categories[0].name === "Evaluasi Event", "category list: Koordinator adds a category", JSON.stringify(c1.v));
ck((await cat(koor, { action: "add", name: "evaluasi event" })).status === 400 && (await cat(koor, { action: "add", name: "Koordinator" })).status === 400 && (await cat(koor, { action: "add", name: " " })).status === 400, "category list: duplicate, built-in and empty names refused");
const cid = c1.v.categories[0].id, catsBefore = kvStore.get("ntlcat");
kvFailGet = true;
const c2 = await cat(koor, { action: "add", name: "Lain" });
kvFailGet = false;
ck(!c2.ok && c2.status === 503 && kvStore.get("ntlcat") === catsBefore, "category list: unreadable list is never overwritten", c2.status);
const setCat = (u, id, category) => attempt(() => T.mc63SetCat(ENV, u, notion, id, { category }, r));
ck((await setCat(mediaStaff, P1, cid)).status === 403 && (await setCat(stranger, P1, cid)).status === 403, "category: read-only and unrelated members cannot choose it");
ck((await setCat(mediaPic, P1, "tidak-ada")).status === 400 && (await setCat(mediaPic, P1, "koordinator")).status === 400, "category: unknown id, and Koordinator on a division notulensi, refused");
const s1 = await setCat(mediaPic, P1, cid), m1 = JSON.parse(kvStore.get("ntl:" + P1))[0];
ck(s1.ok && m1.cat === cid && m1.chair.email === "ketua@example.test" && m1.notulen.includes(notulen.email), "category: division PIC sets it, chair and notulen kept", JSON.stringify(s1.msg || m1));
const item = async (id) => (await T.mc62List(ENV, koor, notion)).items.find((i) => i.id === id);
const [iP1, iKR, iOLD, iP2] = [await item(P1), await item(KR), await item(OLD), await item(P2)];
ck(iP1.category === cid && iP1.kind === "divisi" && iKR.kind === "koordinator" && iOLD.kind === "proyek" && iP2.category === "", "list: automatic kind and chosen category", JSON.stringify([iP1, iKR.kind, iOLD.kind]));
ck(iOLD.date === "2026-12-17" && iOLD.created.startsWith("2027"), "list: meeting date, not the creation date", iOLD.date);
ck(!(await ids(stranger)).includes(P1) && !(await ids(mediaStaff)).includes(KR) && (await get(mediaStaff, KR)).status === 403, "category grants no access; Koordinator notulensi closed to division members");
await cat(koor, { action: "rename", id: cid, name: "Evaluasi" });
ck((await T.mc62List(ENV, koor, notion)).categories[0].name === "Evaluasi", "category list: rename");
await cat(koor, { action: "remove", id: cid });
ck((await item(P1)).category === "" && (await get(koor, P1)).v.category === "", "category list: removing a category returns its notulensi to the automatic one");

console.log(`\nunit: ${total - failures}/${total} PASS`);
if (process.argv.includes("--unit-only")) process.exit(failures ? 1 : 0);

// ------------------------------------------------------------------ Part 2: built artifact
console.log("\n— Part 2: built artifact (offline mocks) —");
const { F, loadArtifact, scenario, warmup } = await import("../mcfitur34/lib.mjs");
const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const S = makeStore();
const baseFetch = globalThis.fetch;
const JR = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const net2 = { created: [], requests: 0 };
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String((input && input.url) || input));
  const method = (init.method || "GET").toUpperCase(), p = url.pathname;
  if (url.host === "api.notion.com") {
    net2.requests++;
    let m;
    if (method === "GET" && /^\/v1\/data_sources\//.test(p) && hex(p).includes(hex(EE)))
      return JR({ object: "data_source", id: EE, properties: { Nama: { type: "title" }, Tanggal: { type: "date" }, Keterangan: { type: "rich_text" }, "Divisi/Event": { type: "multi_select", multi_select: { options: [] } } } });
    if (method === "POST" && /\/query$/.test(p) && hex(p).includes(hex(EE))) {
      const body = JSON.parse(init.body || "{}");
      if (body.filter) return JR({ object: "list", results: [], has_more: false, next_cursor: null }); // MCFITUR-61 numbering query
      return JR({ object: "list", results: [...S.pages.keys()].reverse().map(S.pageJson), has_more: false, next_cursor: null });
    }
    if (method === "POST" && p === "/v1/pages") {
      const body = JSON.parse(init.body || "{}");
      if (hex(body.parent?.data_source_id) === hex(EE)) {
        const id = "c" + String(net2.created.length).padStart(31, "0");
        S.addPage(id, { title: "Rapat baru", labels: (body.properties?.["Divisi/Event"]?.multi_select || []).map((x) => x.name), body: body.children || [] });
        net2.created.push(id);
        return JR({ object: "page", id, url: "https://www.notion.so/" + id, properties: {} });
      }
    }
    if (method === "GET" && (m = /^\/v1\/pages\/([0-9a-f-]{32,36})$/.exec(p))) {
      const pg = S.pageJson(hex(m[1]));
      if (pg) return JR(pg);
    }
    if (method === "GET" && (m = /^\/v1\/blocks\/([0-9a-f-]{32,36})\/children$/.exec(p))) {
      const kids = S.childJson(hex(m[1]));
      if (kids) return JR({ object: "list", results: kids, has_more: false, next_cursor: null });
    }
    if (method === "PATCH" && (m = /^\/v1\/blocks\/([0-9a-f-]{32,36})$/.exec(p)) && S.blocks.has(hex(m[1]))) {
      S.patch(hex(m[1]), JSON.parse(init.body || "{}"));
      return JR({ object: "block", id: m[1] });
    }
    if (method === "PATCH" && (m = /^\/v1\/blocks\/([0-9a-f-]{32,36})\/children$/.exec(p)) && (S.pages.has(hex(m[1])) || S.blocks.has(hex(m[1])))) {
      S.append(hex(m[1]), JSON.parse(init.body || "{}").children || []);
      return JR({ object: "list", results: [] });
    }
    if (method === "POST" && p === "/v1/file_uploads") {
      S.uploads.push(JSON.parse(init.body || "{}"));
      return JR({ object: "file_upload", id: "fu" + S.uploads.length, upload_url: "https://api.notion.com/v1/file_uploads/fu" + S.uploads.length + "/send" });
    }
    if (method === "POST" && /^\/v1\/file_uploads\/[^/]+\/send$/.test(p)) return JR({ object: "file_upload", status: "uploaded" });
  }
  return baseFetch(input, init);
};

const koorA = F.KOOR, picA = F.user(2, "PIC", "Media"), staffA = F.user(3, "Staff", "Media"), volA = F.user(4);
const people = [picA, staffA, volA];
const lay = () => T.mc61Blocks({ title: "Rapat Media", number: "002/UND/MED/MC/I/2027", dateLabel: "Senin", location: "Zoom", agenda: "Evaluasi", chair: "Relawan Uji 2", attendees: ["Relawan Uji 3"] });
let scenarios = 0, scenFail = 0, pageSeq = 0;
const newPage = (labels = ["Media"]) => { const id = "d" + String(++pageSeq).padStart(31, "0"); S.addPage(id, { title: "Rapat Media — 2027-01-0" + pageSeq, labels, ket: "No. Undangan: 002/UND/MED/MC/I/2027", body: lay() }); return id; };
const metaFor = (id, extra = {}) => ({ ["ntl:" + id]: [{ v: 1, title: "Rapat Media", date: "2027-01-04", division: "media", project: null, projectName: null, chair: { email: picA.email, name: picA.name }, attendees: [volA.email], notulen: [], ...extra }] });
const run = async (id, seed, body, kvOpts) => {
  const res = await scenario(id, people, seed, body, { mod, kvOpts });
  scenarios++;
  const bad = res.checks.filter((c) => !c.ok);
  scenFail += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${res.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
  if (res.observed) console.log("        " + JSON.stringify(res.observed));
};

const A1 = newPage();
await run("read-chair-and-invitee", metaFor(A1), async (sc, ck2) => {
  const r1 = await sc.call("GET", "/api/notulensi/" + A1, { cookie: await sc.as(picA) });
  ck2(r1.status === 200 && r1.json?.format === "mc61" && r1.json.canEdit === true && r1.json.canAssign === true, "chair reads with edit and assign rights", r1.status + " " + r1.text.slice(0, 160));
  ck2(r1.json?.header?.nomor === "002/UND/MED/MC/I/2027" && JSON.stringify(r1.json?.hadir) === '["Relawan Uji 3"]', "structured content returned", JSON.stringify(r1.json?.header));
  ck2(!/notion\.so/.test(r1.text), "response carries no Notion link");
  const r2 = await sc.call("GET", "/api/notulensi/" + A1, { cookie: await sc.as(volA) });
  ck2(r2.status === 200 && r2.json?.canEdit === false, "invited volunteer reads read-only", r2.status);
});

const A2 = newPage(["Finance & Business Development"]);
await run("read-denied-unrelated", metaFor(A2, { division: "finance", attendees: [] }), async (sc, ck2) => {
  const r1 = await sc.call("GET", "/api/notulensi/" + A2, { cookie: await sc.as(volA) });
  ck2(r1.status === 403, "volunteer outside the meeting and division is denied", r1.status);
});

const A3 = newPage();
await run("appoint-and-write", metaFor(A3), async (sc, ck2) => {
  const s0 = await sc.call("POST", "/api/notulensi/" + A3, { cookie: await sc.as(staffA), body: { action: "save", hash: "x" } });
  ck2(s0.status === 403, "division staff cannot write before being appointed", s0.status);
  const a1 = await sc.call("POST", "/api/notulensi/" + A3, { cookie: await sc.as(picA), body: { action: "notulen", emails: [staffA.email] } });
  ck2(a1.status === 200 && a1.json?.notified === 1, "chair appoints the notulen", a1.status + " " + a1.text.slice(0, 160));
  ck2((sc.kv.json("notif:" + staffA.email) || []).some((n) => /notulen/i.test(n.title) && /#\/notulensi\?id=/.test(n.link)), "notulen receives an in-app notification with the website link");
  const rd0 = await sc.call("GET", "/api/notulensi/" + A3, { cookie: await sc.as(staffA) });
  ck2(rd0.json?.canEdit === true && rd0.json?.canAssign === false, "appointed notulen may edit, not appoint", JSON.stringify([rd0.json?.canEdit, rd0.json?.canAssign]));
  const s1 = await sc.call("POST", "/api/notulensi/" + A3, { cookie: await sc.as(staffA), body: { action: "save", hash: rd0.json?.hash, pembahasan: [["", "Evaluasi", "Jadwal ulang", "Jumat", "PIC"]], kesimpulan: "Lanjut", hadir: ["Relawan Uji 3"], tidak: [] } });
  ck2(s1.status === 200 && JSON.stringify(s1.json?.pembahasan) === JSON.stringify([["1", "Evaluasi", "Jadwal ulang", "Jumat", "PIC"]]) && s1.json?.kesimpulan === "Lanjut", "notulen saves the minutes on the website", s1.status + " " + s1.text.slice(0, 200));
  const s2 = await sc.call("POST", "/api/notulensi/" + A3, { cookie: await sc.as(picA), body: { action: "save", hash: rd0.json?.hash, pembahasan: [], hadir: [], tidak: [] } });
  ck2(s2.status === 409 && s2.json?.conflict === true, "second writer with a stale version gets a conflict", s2.status + " " + s2.text.slice(0, 160));
  ck2(S.cells(2, A3)[1][0] === "Lanjut", "content kept after the conflict");
});

const A4 = newPage();
await run("photo-upload", metaFor(A4), async (sc, ck2) => {
  const fd = new FormData();
  fd.append("file", new File([new Uint8Array(1200)], "rapat.png", { type: "image/png" }));
  fd.append("caption", "Foto bersama");
  const u0 = S.uploads.length;
  // multipart request built here: the shared F.call helper only sends JSON bodies
  const res = await mod.default.fetch(new Request(F.ORIGIN + `/api/notulensi/${A4}/foto`, { method: "POST", headers: { Cookie: await sc.as(picA), "X-MC": "1", "CF-Connecting-IP": "203.0.113.7" }, body: fd }), sc.env, { waitUntil() {}, passThroughOnException() {} });
  const r1 = { status: res.status, text: await res.text() };
  ck2(r1.status === 200 && S.uploads.length === u0 + 1 && S.uploads.at(-1).content_type === "image/png", "chair uploads a photo through the Notion file upload API", r1.status + " " + r1.text.slice(0, 160));
  const rd = await sc.call("GET", "/api/notulensi/" + A4, { cookie: await sc.as(volA) });
  ck2(rd.json?.photos?.length === 1 && rd.json.photos[0].caption === "Foto bersama", "photo visible in the website view", JSON.stringify(rd.json?.photos));
});

await run("list-scoped", metaFor(A1), async (sc, ck2) => {
  const k = await sc.call("GET", "/api/notulensi", { cookie: await sc.as(koorA) });
  const v = await sc.call("GET", "/api/notulensi", { cookie: await sc.as(volA) });
  ck2(k.status === 200 && k.json?.items?.length === S.pages.size, "Koordinator lists every notulensi", `${k.status} ${k.json?.items?.length}/${S.pages.size}`);
  ck2(v.status === 200 && Array.isArray(v.json?.items) && !v.json.items.some((i) => i.id === A2), "volunteer list excludes other divisions", JSON.stringify(v.json?.items?.map((i) => i.id)));
});

await run("create-meeting-saves-access-metadata", {}, async (sc, ck2) => {
  const r1 = await sc.call("POST", "/api/meetings", { cookie: await sc.as(picA), body: { values: { title: "Rapat Konten", date: "2027-02-10", time: "19:30", duration: 60, platform: "offline", location: "Sekretariat", agenda: "Konten", divisi: "media", attendees: [volA.email] } } });
  const id = hex(r1.json?.notulensi?.id);
  const meta = (sc.kv.json("ntl:" + id) || [])[0];
  ck2(r1.status === 200 && meta && meta.chair.email === picA.email && meta.division === "media" && meta.attendees.includes(volA.email), "new meeting stores chair, division and invitees for the website notulensi", r1.status + " " + JSON.stringify(meta));
  ck2((sc.kv.json("ntlidx") || []).some((e) => e.id === id), "listing index updated");
});

for (const [label, failMetadata, failIndex, authorized] of [
  ["complete", false, false, true],
  ["metadata-failure", true, false, true],
  ["index-failure", false, true, true],
  ["both-unavailable", true, true, true],
  ["unauthorized", false, false, false],
]) {
  const id = newPage(), metadataKey = "ntl:" + id;
  const seed = { ...metaFor(id), ntlidx: [{ id, p: null, a: [picA.email] }] };
  await run("appointment-write-result-" + label, seed, async (sc, ck2) => {
    const before = net2.requests;
    const response = await sc.call("POST", "/api/notulensi/" + id, {
      cookie: await sc.as(authorized ? picA : staffA), body: { action: "notulen", emails: [volA.email] },
    });
    const complete = authorized && !failMetadata && !failIndex;
    const partial = authorized && !failMetadata && failIndex;
    const attempted = (k) => sc.kv.stats.log.filter((entry) => entry.op === "put" && entry.key === F.tag(k)).length;
    ck2(response.status === (complete ? 200 : authorized ? 503 : 403), "status reflects confirmed storage outcome", response.status);
    if (authorized && !complete) {
      ck2(response.json?.ok === false && response.json?.partial === partial &&
        response.json?.metadataSaved === !failMetadata && response.json?.indexSaved === false &&
        response.json?.notified === 0, "incomplete response identifies confirmed writes");
    }
    ck2(attempted(metadataKey) === Number(authorized) && attempted("ntlidx") === Number(authorized && !failMetadata),
      "attempts each storage write at most once and skips index after primary failure");
    ck2((sc.kv.json(metadataKey)[0].notulen.includes(volA.email)) === (complete || partial),
      "stored assignment reflects the actual primary result");
    ck2(sc.kv.json("ntlidx")[0].a.includes(volA.email) === complete, "index changes only after its successful write");
    ck2(Boolean(sc.kv.json("notif:" + volA.email)?.length) === complete, "appointment notification only after both writes");
    if (!authorized) ck2(sc.kv.stats.ops.put.attempt === 0, "denied assignment performs no KV writes");
    return { notion: net2.requests - before, kvReads: sc.kv.stats.ops.get.attempt, kvWrites: sc.kv.stats.ops.put.attempt };
  }, { faults: { put: (key) => (key === metadataKey && failMetadata) || (key === "ntlidx" && failIndex) } });
}

const meeting = { title: "Rapat Uji", date: "2027-02-10", time: "19:30", duration: 60, platform: "offline",
  location: "Ruang Uji", division: "media", by: picA.email, byName: picA.name, attendees: [volA.email] };
for (const existing of [false, true]) {
  await run("creation-partial-" + (existing ? "existing-meeting" : "new-meeting"), { "meet:fixture": meeting }, async (sc, ck2) => {
    const before = net2.created.length;
    const response = await sc.call("POST", existing ? "/api/meetings/fixture/notulensi" : "/api/meetings", {
      cookie: await sc.as(picA), body: existing ? { action: "create" } :
        { values: { ...meeting, divisi: "media" } },
    });
    const id = response.json?.notulensiId || response.json?.notulensi?.id;
    ck2(response.status === 503 && response.json?.ok === false && response.json?.partial === true &&
      response.json?.pageCreated === true && response.json?.metadataSaved === true &&
      response.json?.indexSaved === false, "Notion creation reported as partial when index write fails", response.status);
    ck2(id && S.pages.has(hex(id)) && net2.created.length === before + 1, "created page is preserved and identified");
    if (existing) ck2(sc.kv.json("meet:fixture")?.notulensiId === id, "existing meeting retains created page reference");
    ck2(!sc.kv.json("notif:" + volA.email)?.length, "incomplete operation sends no app success notification");
  }, { faults: { put: (key) => key === "ntlidx" } });
}

// MCFITUR-63: every role through the real routes
const staffF = F.user(6, "Staff", "Program"), pembinaA = F.user(7, "Pembina", "");
people.push(staffF, pembinaA);
const PJ = newPage([]), FIN = newPage(["Finance & Business Development"]);
const pjUrl = "https://www.notion.so/Rapat-Smart-Muamalah-Class-2026-12-17-" + PJ;
const fnText = parseFragment(fs.readFileSync(path.join(ROOT, "src/legacy/11-asset-Fn-app-js.js"))).decoded.toString("utf8");
const fnLine = (name) => fnText.split("\n").find((l) => l.startsWith("function " + name + "(")) || "";
const ui = new Function("mc62Div", ["mc62IdOf", "mc63Name", "mc63Apply"].map(fnLine).join("\n") + ";return{mc62IdOf,mc63Name,mc63Apply}")((d) => ({ media: "Media", finance: "Finance" })[d] || "");
await run("project-button-opens-notulensi", { projidx: ["pjuji"], "proj:pjuji": { id: "pjuji", name: "Smart Muamalah Class", owner: koorA.email, members: [{ email: volA.email, name: volA.name }], rapat: [{ id: "r1", calId: "c1", title: "Rapat", notulensiUrl: pjUrl, attendees: [] }], tasks: [], chat: [], links: [] } }, async (sc, ck2) => {
  const open = async (u, p) => sc.call("GET", p, { cookie: await sc.as(u) });
  const viaProject = await open(koorA, "/api/notulensi/" + ui.mc62IdOf(pjUrl));
  const viaMenu = await open(koorA, "/api/notulensi/" + PJ);
  ck2(viaProject.status === 200 && viaProject.text === viaMenu.text, "project button and menu return the same notulensi and rights", viaProject.status + " " + viaProject.text.slice(0, 120));
  for (const [u, status] of [[volA, 200], [pembinaA, 200], [staffF, 403], [picA, 403]])
    ck2((await open(u, "/api/notulensi/" + PJ)).status === status, `project notulensi: ${u.level} ${u.email} → ${status}`);
  ck2((await open(staffA, "/api/notulensi/" + FIN)).status === 403, "other division denied");
  const DS = "/api/db/" + EE;
  for (const u of [staffA, picA, volA]) {
    ck2((await open(u, "/api/page/" + FIN)).status === 403, `generic page route closed for ${u.level}`);
    const d = await open(u, DS), sch = await open(u, DS + "?schema=1");
    ck2(u === volA ? d.status === 403 : d.status === 200 && d.json.rows.length === 0 && d.json.canWrite === false && d.json.schema.some((x) => x.name === "Divisi/Event") && sch.json.rows.length === 0, `generic database route: ${u.level} gets no rows (PIC/Staff keep the column options)`, d.status + " " + d.text.slice(0, 120));
    ck2((await sc.call("PATCH", "/api/rows/" + FIN, { cookie: await sc.as(u), body: { values: { Nama: "x" } } })).status === 403, `generic row edit closed for ${u.level}`);
    ck2((await sc.call("POST", DS + "/rows", { cookie: await sc.as(u), body: { values: { Nama: "x" } } })).status === 403, `generic row creation closed for ${u.level}`);
  }
  ck2((await open(pembinaA, "/api/page/" + FIN)).status === 200 && (await open(koorA, DS)).json?.rows?.length > 0, "Pembina and Koordinator keep the generic routes");
  const deny = await sc.call("POST", "/api/notulensi/kategori", { cookie: await sc.as(picA), body: { action: "add", name: "X" } });
  const add = await sc.call("POST", "/api/notulensi/kategori", { cookie: await sc.as(koorA), body: { action: "add", name: "Evaluasi" } });
  ck2(deny.status === 403 && add.status === 200 && (sc.kv.json("ntlcat") || []).length === 1, "category list: Koordinator only", deny.status + " " + add.text.slice(0, 120));
});
for (const [title, why] of [["Rapat-Smart-Muamalah-Class-2026-12-17-", "title ending with a date"], ["Rapat-Media-", "title ending with hex letters"], ["", "no title"]])
  ck(ui.mc62IdOf("https://www.notion.so/" + title + PJ) === PJ, "UI: page id from a project link, " + why);
ck(ui.mc62IdOf(PJ) === PJ && ui.mc62IdOf("bukan") === "" && ui.mc62IdOf(null) === "", "UI: plain id kept, anything else ignored");
{
  const base = { q: "", sort: "baru" }, rows = [
    { id: "1", title: "Rapat B \u2014 2026-12-17", date: "2026-12-17", division: "media", kind: "divisi", category: "k1", number: "001/UND/MED" },
    { id: "2", title: "[DIBATALKAN] Rapat A \u2014 2026-12-09", date: "2026-12-09", project: "p", projectName: "Smart", kind: "proyek", category: "", cancelled: true },
    { id: "3", title: "Rapat 10 \u2014 2026-12-20", date: "2026-12-20", kind: "koordinator", category: "" },
  ], pick = (f) => ui.mc63Apply(rows, { ...base, ...f }).map((x) => x.id).join("");
  ck(pick({}) === "312" && pick({ sort: "lama" }) === "213" && pick({ sort: "az" }) === "321" && pick({ sort: "za" }) === "123", "UI: sorting by meeting date and title", [pick({}), pick({ sort: "lama" }), pick({ sort: "az" }), pick({ sort: "za" })].join());
  ck(pick({ div: "media" }) === "1" && pick({ pj: "p" }) === "2" && pick({ cat: "koordinator" }) === "3" && pick({ cat: "k1" }) === "1" && pick({ st: "batal" }) === "2" && pick({ st: "aktif" }) === "31" && pick({ from: "2026-12-10", to: "2026-12-17" }) === "1" && pick({ q: "smart" }) === "2" && pick({ q: "und/med" }) === "1", "UI: search and every filter");
  ck(ui.mc63Name(rows[1]) === "Rapat A", "UI: title shown without the date suffix and the cancelled prefix", ui.mc63Name(rows[1]));
}

const fn = parseFragment(fs.readFileSync(path.join(ROOT, "src/legacy/11-asset-Fn-app-js.js"))).decoded.toString("utf8");
const clientStart = fn.indexOf("async function ft("), clientEnd = fn.indexOf("async function ha(", clientStart);
let browserPosts = 0;
const client = vm.createContext({
  mc24Api() {}, mc31Gen: 0, qe: Error, sessionStorage: { getItem: () => null },
  fetch: async () => { browserPosts++; return JR({ ok: false, error: "Partial fixture", partial: true }, 503); },
});
vm.runInContext(fn.slice(clientStart, clientEnd), client);
const rejected = await attempt(() => client.ft("notulensi/fixture", { method: "POST" }));
ck(!rejected.ok && rejected.status === 503 && rejected.msg === "Partial fixture" && browserPosts === 1,
  "browser POST rejects partial response with its message and never automatically retries");

globalThis.fetch = baseFetch;
console.log(`\nunit: ${total - failures}/${total} PASS · scenarios: ${scenarios - scenFail}/${scenarios} PASS`);
process.exit(failures || scenFail ? 1 : 0);
