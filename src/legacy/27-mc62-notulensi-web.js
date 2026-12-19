// ===== MCFITUR-62: notulensi (meeting minutes) read, written and documented entirely on the website =====
// Owner decisions 17-12-2026: view = own division / own projects / meeting invitees, Koordinator and Pembina see all;
// write = the meeting chair (creator), notulen appointed by the chair, and Koordinator; photos are uploaded to the
// notulensi page in Notion (max 5 MB). Notion stays the store ("Notulensi Rapat", Ee): no new database, property or
// select option. Access metadata of a notulensi lives in KV "ntl:<pageId>" (written once when the notulensi is created,
// and when the chair appoints notulen). The website never deletes Notion content: removed discussion rows are cleared,
// uploaded photos stay.
//   GET  /api/notulensi                 list visible to the user
//   GET  /api/notulensi/:id             structured read (+ canEdit / canAssign)
//   POST /api/notulensi/:id             { action: "save", hash, pembahasan, kesimpulan, hadir, tidak }
//                                       { action: "notulen", emails }
//   GET  /api/notulensi/:id/calon       accounts to pick notulen from (assign right only)
//   POST /api/notulensi/:id/foto        multipart: file (image, <= 5 MB), caption
// MCFITUR-63 (owner 20-12-2026): notulensi opened from a project follow exactly the same rules; categories.
//                                       { action: "kategori", category } (assign right)
//   POST /api/notulensi/kategori        { action: "add" | "rename" | "remove", id, name } (Koordinator only)
// KV "ntlcat": [{ id, name }] = extra categories. A category is a label only: it never grants or removes access.
var MC62_MAX_ROWS = 60,
  MC62_MAX_PEOPLE = 200,
  MC62_MAX_PHOTO = 5 * 1024 * 1024,
  MC62_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"],
  MC62_HEADINGS = { pembahasan: "Pembahasan", kesimpulan: "Kesimpulan/Catatan Tambahan", kehadiran: "Kehadiran Peserta Rapat", dokumentasi: "Dokumentasi Rapat" };
var mc62Low = (s) => String(s || "").trim().toLowerCase(),
  mc62Id = (s) => String(s || "").replace(/-/g, "").toLowerCase(),
  mc62Str = (s, n) => String(s == null ? "" : s).slice(0, n);
// Access metadata written when a notulensi is created (fragments 27 and 31).
async function mc62SaveMeta(e, pageId, m) {
  let meta = {
    v: 1,
    title: mc62Str(m.title, 200),
    date: mc62Str(m.date, 10),
    division: m.division || null,
    project: m.project || null,
    projectName: m.project ? mc62Str(m.projectName, 200) : null,
    chair: { email: mc62Low(m.chairEmail), name: mc62Str(m.chairName, 120) },
    attendees: [...new Set((m.attendees || []).map(mc62Low).filter(Boolean))].slice(0, MC62_MAX_PEOPLE),
    notulen: [],
  };
  return mc62WriteMeta(e, mc62Id(pageId), meta);
}
async function mc62WriteMeta(e, id, meta) {
  let metadataSaved = !!id && await mc35Put(e, "ntl:" + id, [meta]);
  return { metadataSaved, indexSaved: metadataSaved && await mc62IndexPut(e, id, meta) };
}
function mc62Incomplete(result) {
  let partial = !!(result.pageCreated || result.metadataSaved);
  return {
    ok: !1,
    partial,
    error: result.pageCreated
      ? "Halaman notulensi sudah dibuat, tetapi akses, daftar, atau tautan rapat belum lengkap. Jangan buat ulang. Muat ulang dan hubungi Koordinator bila diperlukan."
      : partial
        ? "Penugasan notulen sudah tersimpan, tetapi daftar notulensi belum diperbarui. Jangan kirim ulang. Muat ulang dan hubungi Koordinator bila diperlukan."
        : "Penugasan notulen belum dapat dikonfirmasi. Daftar belum diperbarui. Muat ulang untuk memeriksa sebelum mencoba lagi.",
    ...result,
  };
}
// Listing index "ntlidx": [{ id, p: project, a: [chair, notulen, attendees] }], newest last, max MC62_INDEX_MAX entries.
// Derived data only (the per-page "ntl:<id>" record stays authoritative for access checks). A failed or unreadable
// read skips the update instead of writing a shortened index.
var MC62_INDEX_MAX = 300;
function mc62IndexEntry(id, meta) {
  return {
    id,
    p: meta.project ? mc62Id(meta.project) : null,
    ...(meta.cat ? { c: meta.cat } : {}),
    a: [...new Set([meta.chair?.email, ...(meta.notulen || []), ...(meta.attendees || [])].filter(Boolean))].slice(0, 60),
  };
}
async function mc62IndexPut(e, id, meta) {
  if (!e.MC_KV) return !1;
  let got = await mc35ReadList(e, "ntlidx"); // existing observable list read: failed get / bad JSON / bad shape → ok false
  if (!got.ok) return !1;
  let list = [...got.v.filter((x) => x && x.id !== id), mc62IndexEntry(id, meta)].slice(-MC62_INDEX_MAX);
  return mc35Put(e, "ntlidx", list);
}
// "ntl:<id>" holds a one-element list [meta] so the existing observable list read (mc35ReadList) can tell a missing
// record from a failed read. Strict on the write paths: a KV failure must not be mistaken for "no metadata" (that
// would drop the chair and the appointments when the record is written back).
async function mc62GetMeta(e, pageId, strict) {
  if (!e.MC_KV) return null;
  let got = await mc35ReadList(e, "ntl:" + mc62Id(pageId)),
    v = got.ok ? got.v[0] : null;
  if (!got.ok && strict) throw new ze(503, "Data notulensi belum bisa dibaca. Tidak ada perubahan yang disimpan. Coba lagi sebentar.");
  return v && typeof v == "object" && !Array.isArray(v) ? v : null;
}
// Division key from the "Divisi/Event" labels of a page (Fe[div].notulensi), or null.
function mc62DivFromLabels(labels) {
  for (let d of ee) if ((labels || []).includes(Fe[d.key]?.notulensi)) return d.key;
  return null;
}
function mc62IsAll(t) {
  return te(t) || Mo(t);
}
// rights: { view, edit, assign }. meta may be null (notulensi created before MCFITUR-62).
// MCFITUR-62b (owner 17-12-2026): the division PIC manages the notulensi of their division; a project's owner,
// a member whose project role is PIC / Ketua / PJ / Leader, or one given the "rapat" capability manages
// that project's notulensi. proj is { member, manage } (a boolean is read as membership only).
function mc62Rights(t, meta, divKey, proj) {
  let me = mc62Low(t.email),
    member = !!(proj && (proj === !0 || proj.member)),
    projManage = !!(proj && proj.manage),
    divPic = !!divKey && t.divKey === divKey && t.level === "PIC",
    chair = !!meta && meta.chair?.email && meta.chair.email === me,
    notulen = !!meta && (meta.notulen || []).includes(me),
    manage = te(t) || divPic || projManage,
    edit = manage || chair || notulen,
    view =
      edit ||
      mc62IsAll(t) ||
      (!!divKey && t.divKey === divKey && t.level !== "Volunteer") ||
      member ||
      (!!meta && (meta.attendees || []).includes(me));
  return { view, edit, assign: manage || chair };
}
var MC62_PJ_LEAD = /\b(pic|ketua|pj|leader|penanggung jawab)\b/i;
async function mc62ProjectRole(e, t, projectId, r) {
  if (!projectId) return { member: !1, manage: !1 };
  let p = await mcPjGet(e, projectId, r).catch(() => null);
  if (!p || !rs(p, t, te)) return { member: !1, manage: !1 };
  let lead = Nt(p, t, te) || (p.members || []).some((x) => re(x.email) === re(t.email) && MC62_PJ_LEAD.test(x.role || ""));
  return { member: !0, manage: !!(lead || mcPjCan(p, t, { isK: te }, "rapat")) };
}
function mc62Plain(rich) {
  return (rich || []).map((x) => x.plain_text ?? x.text?.content ?? "").join("");
}
function mc62PageInfo(p) {
  let props = p.properties || {},
    titleProp = Object.values(props).find((x) => x && x.type === "title"),
    ket = mc62Plain(props.Keterangan?.rich_text),
    labels = (props["Divisi/Event"]?.multi_select || []).map((x) => x.name),
    number = (/No\. Undangan: (\S+)/.exec(ket) || [])[1] || "",
    title = mc62Plain(titleProp?.title),
    created = p.created_time || "",
    // MCFITUR-63: the meeting date. Titles end with it and are rewritten when a meeting is rescheduled.
    date = (/ \u2014 (\d{4}-\d{2}-\d{2})$/.exec(title) || [])[1] || String(props.Tanggal?.date?.start || "").slice(0, 10) || created;
  return { title, labels, number, created, date };
}
// ---------------------------------------------------------------- MCFITUR-63: project link, categories, generic routes
// Page id at the END of a Notion link: the title slug in front of it may end with a date or with other hex characters.
function mc63UrlId(url) {
  return ((/([0-9a-f]{32})\/?$/i.exec(String(url || "").split(/[?#]/)[0].replace(/-/g, "")) || [])[1] || "").toLowerCase();
}
// Project whose meeting list links to this notulensi (notulensi without access metadata, created before MCFITUR-62).
async function mc63ProjectOf(e, id) {
  return (await Fr(e)).find((p) => (p.rapat || []).some((x) => mc63UrlId(x.notulensiUrl) === id)) || null;
}
// A project keeps the link of the first notulensi of a meeting. When that page was cancelled and the notulensi created
// again, the meeting record (meet:<calendar id>) knows the valid one. Read only after the linked page turns out trashed.
async function mc63Reissued(e, id) {
  for (let p of await Fr(e))
    for (let q of p.rapat || [])
      if (q.calId && mc63UrlId(q.notulensiUrl) === id) return mc62Id((await M(e, "meet:" + q.calId, null))?.notulensiId);
  return "";
}
// Generic page/block routes must not serve notulensi: their per-notulensi access check lives in mc62Load.
async function mc63NoBypass(t, n, id, kind) {
  if (mc62IsAll(t)) return;
  let chain = await Bo(n, id, kind);
  if (chain.includes(x(Ee)) || (kind === "block" && chain.length < 2)) throw new ze(403, "Buka notulensi lewat menu Notulensi");
}
var MC63_KINDS = { divisi: "Divisi", proyek: "Proyek", koordinator: "Koordinator", umum: "Umum" },
  MC63_MAX_CATS = 30;
// Automatic category. Meetings without a division carry the KOOR invitation code (MCFITUR-61).
function mc63Kind(x) {
  return x.project
    ? "proyek"
    : x.division
      ? "divisi"
      : x.labels.includes("Koordinator") || /\/UND\/KOOR\//.test(x.number) || x.cat === "koordinator"
        ? "koordinator"
        : "umum";
}
async function mc63Cats(e) {
  let v = await M(e, "ntlcat", []);
  return (Array.isArray(v) ? v : []).filter((c) => c && c.id && c.name).map((c) => ({ id: c.id, name: c.name }));
}
async function mc63EditCats(e, t, body, r) {
  te(t) || r.deny("Hanya Koordinator yang bisa mengatur daftar kategori");
  let got = await mc35ReadList(e, "ntlcat");
  got.ok || r.json({ ok: !1, error: "Daftar kategori belum bisa dibaca. Tidak ada perubahan yang disimpan. Coba lagi sebentar." }, 503);
  let list = got.v.slice(),
    name = mc62Str(body.name, 40).replace(/\s+/g, " ").trim(),
    at = list.findIndex((c) => c.id === body.id);
  if (body.action === "add" || body.action === "rename") {
    name || r.bad("Nama kategori wajib diisi");
    (Object.values(MC63_KINDS).some((k) => mc62Low(k) === mc62Low(name)) || list.some((c, i) => i !== (body.action === "add" ? -1 : at) && mc62Low(c.name) === mc62Low(name))) &&
      r.bad("Kategori dengan nama itu sudah ada");
  }
  if (body.action === "add") {
    list.length < MC63_MAX_CATS || r.bad("Maksimal " + MC63_MAX_CATS + " kategori tambahan");
    list.push({ id: "k" + nt(), name });
  } else {
    (body.action === "rename" || body.action === "remove") || r.bad("Aksi tidak dikenal");
    at >= 0 || r.bad("Kategori tidak ditemukan");
    body.action === "rename" ? (list[at] = { ...list[at], name }) : list.splice(at, 1);
  }
  (await mc35Put(e, "ntlcat", list)) || r.json({ ok: !1, error: "Daftar kategori belum tersimpan. Muat ulang lalu coba lagi." }, 503);
  return { ok: !0, categories: list };
}
// Metadata for a notulensi that has none yet: no known chair, so nobody gains rights from it.
function mc63BaseMeta(L) {
  return {
    v: 1,
    title: mc62Str(L.info.title, 200),
    date: "",
    division: L.divKey || null,
    project: L.projectId || null,
    projectName: L.projectName || null,
    chair: { email: "", name: "" },
    attendees: [],
    notulen: [],
  };
}
async function mc63SetCat(e, t, n, id, body, r) {
  let L = await mc62Load(e, t, n, id, r, !0);
  L.rights.assign || r.deny("Hanya ketua rapat, PIC divisi, pimpinan proyek, atau Koordinator yang bisa memilih kategori");
  let cat = mc62Str(body.category, 40),
    general = !L.projectId && !L.divKey;
  !cat || (cat === "koordinator" && general) || (await mc63Cats(e)).some((c) => c.id === cat) || r.bad("Kategori tidak dikenal. Muat ulang lalu pilih lagi.");
  let meta = { ...(L.meta || mc63BaseMeta(L)), project: L.projectId || null, projectName: L.projectName || null };
  cat ? (meta.cat = cat) : delete meta.cat;
  let w = await mc62WriteMeta(e, id, meta);
  w.indexSaved ||
    r.json({ ok: !1, partial: w.metadataSaved, error: w.metadataSaved ? "Kategori tersimpan, tetapi daftar notulensi belum diperbarui. Pilih lagi sebentar lagi." : "Kategori belum tersimpan. Coba lagi sebentar." }, 503);
  return { ok: !0, category: cat, kind: mc63Kind({ project: L.projectId, division: L.divKey, labels: L.info.labels, number: L.info.number, cat }) };
}
// ---------------------------------------------------------------- list
async function mc62List(e, t, n) {
  let all = await n.cached("mc62:list", 120, async () => {
      let { results } = await n.query(Ee, { sorts: [{ timestamp: "created_time", direction: "descending" }], all: !0 });
      return (results || []).filter((p) => !p.in_trash && !p.archived).map((p) => ({ id: mc62Id(p.id), ...mc62PageInfo(p) }));
    }),
    everyone = mc62IsAll(t),
    me = mc62Low(t.email),
    idx = await M(e, "ntlidx", []),
    byId = new Map((Array.isArray(idx) ? idx : []).filter((x) => x && x.id).map((x) => [x.id, x])),
    projects = await Fr(e),
    names = Object.fromEntries(projects.map((p) => [mc62Id(p.id), p.name || "Proyek"])),
    mine = new Set(everyone ? [] : projects.filter((p) => rs(p, t, te)).map((p) => mc62Id(p.id))),
    // project meetings created from a project page keep their notulensi link in the project record (mcPjRapatSave)
    projOf = new Map();
  for (let p of projects)
    for (let r of p.rapat || []) {
      let m = mc63UrlId(r.notulensiUrl);
      m && projOf.set(m, mc62Id(p.id));
    }
  let divLabel = t.level !== "Volunteer" && t.divKey ? Fe[t.divKey]?.notulensi : null,
    cats = await mc63Cats(e),
    catIds = new Set(cats.map((c) => c.id)),
    items = all
      .map((x) => ({ ...x, project: byId.get(x.id)?.p || projOf.get(x.id) || null }))
      .filter(
        (x) =>
          everyone ||
          (divLabel && x.labels.includes(divLabel)) ||
          (x.project && mine.has(x.project)) ||
          (byId.get(x.id)?.a || []).includes(me),
      )
      .map((x) => ({
        id: x.id,
        title: x.title,
        number: x.number,
        created: x.created,
        date: x.date,
        label: x.labels.find((l) => !ee.some((d) => Fe[d.key]?.notulensi === l)) || "",
        kind: mc63Kind({ ...x, division: mc62DivFromLabels(x.labels), cat: byId.get(x.id)?.c }),
        category: catIds.has(byId.get(x.id)?.c) ? byId.get(x.id).c : "",
        division: mc62DivFromLabels(x.labels),
        project: x.project,
        projectName: x.project ? names[x.project] || "" : "",
        cancelled: /^\[DIBATALKAN\]/.test(x.title),
      }));
  return { ok: !0, items, divisions: ee.map((d) => ({ key: d.key, name: d.name || d.key })), kinds: MC63_KINDS, categories: cats, canManageCategories: te(t) };
}
// ---------------------------------------------------------------- structured read
// Finds the MCFITUR-61 sections. Returns null for a page in another (older, free-form) layout.
function mc62Sections(children) {
  let tables = [],
    head = {},
    photos = [],
    cur = "header";
  for (let b of children || []) {
    if (b.type === "heading_3" || b.type === "heading_2") {
      let txt = mc62Plain(b[b.type].rich_text).trim(),
        k = Object.keys(MC62_HEADINGS).find((x) => MC62_HEADINGS[x] === txt);
      k && (cur = k);
      continue;
    }
    b.type === "table" && !head[cur] && ((head[cur] = b.id), tables.push(cur));
    if (b.type === "image" && cur === "dokumentasi") {
      let im = b.image || {};
      photos.push({ id: b.id, url: im.file?.url || im.external?.url || "", caption: mc62Plain(im.caption) });
    }
  }
  return ["header", "pembahasan", "kesimpulan", "kehadiran"].every((k) => head[k]) ? { tables: head, photos } : null;
}
var mc62Cells = (row) => (row.table_row?.cells || []).map(mc62Plain);
async function mc62ReadRows(n, tableId, fresh) {
  fresh && n.clearCache("children:" + x(tableId));
  return (await n.getChildren(tableId)).filter((b) => b.type === "table_row").map((b) => ({ id: b.id, cells: mc62Cells(b) }));
}
async function mc62Model(n, pageId, fresh) {
  fresh && n.clearCache("children:" + x(pageId));
  let kids = await n.getChildren(pageId),
    s = mc62Sections(kids);
  if (!s) return { format: "legacy" };
  let [hdr, pb, ks, kh] = await Promise.all(["header", "pembahasan", "kesimpulan", "kehadiran"].map((k) => mc62ReadRows(n, s.tables[k], fresh))),
    field = (label) => {
      for (let r of hdr) for (let c of r.cells) if (c.startsWith(label + " :")) return c.slice(label.length + 2).trim();
      return "";
    },
    model = {
      format: "mc61",
      tables: s.tables,
      header: {
        nama: field("Nama Rapat"),
        nomor: field("Nomor Undangan Rapat"),
        tanggal: field("Hari & Tanggal"),
        tempat: field("Tempat & Lokasi"),
        agenda: field("Agenda Rapat"),
        ketua: field("Ketua Rapat"),
      },
      pembahasan: pb.slice(1),
      kesimpulan: ks[1] || null,
      kehadiran: kh.slice(1),
      photos: s.photos,
    };
  model.hash = mc62Hash(model);
  return model;
}
// Content fingerprint used for conflict detection (Notion's last_edited_time has only minute precision).
function mc62Hash(m) {
  let s = JSON.stringify([m.pembahasan.map((r) => r.cells), m.kesimpulan?.cells || [], m.kehadiran.map((r) => r.cells)]),
    h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return h.toString(16) + ":" + s.length;
}
function mc62Public(m) {
  if (m.format !== "mc61") return m;
  let att = m.kehadiran.map((r) => r.cells);
  return {
    format: "mc61",
    hash: m.hash,
    header: m.header,
    pembahasan: m.pembahasan.map((r) => r.cells).filter((c) => c.slice(1).some((x) => x.trim())),
    kesimpulan: m.kesimpulan?.cells?.[0] || "",
    hadir: att.map((c) => c[0] || "").filter((x) => x.trim()),
    tidak: att.map((c) => c[1] || "").filter((x) => x.trim()),
    photos: m.photos.map((p) => ({ url: p.url, caption: p.caption })),
  };
}
// Loads page + metadata and resolves the caller's rights; denies before reading the page content.
async function mc62Load(e, t, n, id, r, strict) {
  /^[0-9a-f]{32}$/.test(id) || r.bad("ID notulensi tidak valid");
  let meta = await mc62GetMeta(e, id, strict),
    page = await n.getPage(id).catch((x) => {
      throw new ze(x?.status === 404 ? 404 : 502, x?.status === 404 ? "Notulensi tidak ditemukan" : "Notulensi belum bisa dibuka dari Notion. Coba lagi sebentar.");
    });
  mc62Id(page.parent?.data_source_id) === mc62Id(Ee) || r.bad("Halaman ini bukan notulensi");
  if (page.in_trash || page.archived) throw Object.assign(new ze(400, "Notulensi ini sudah dihapus di Notion"), { mc63Trashed: !0 });
  let info = mc62PageInfo(page),
    divKey = meta?.division || mc62DivFromLabels(info.labels),
    // MCFITUR-63: notulensi without a recorded chair (created before MCFITUR-62) take their project from the meeting list
    linked = !meta?.project && !meta?.chair?.email ? await mc63ProjectOf(e, id) : null,
    projectId = meta?.project || linked?.id || null,
    projectName = meta?.projectName || linked?.name || "",
    rights = mc62Rights(t, meta, divKey, await mc62ProjectRole(e, t, projectId, r));
  rights.view || r.deny("Notulensi ini hanya untuk anggota divisi/proyeknya, peserta rapat, dan Koordinator");
  return { meta, page, info, divKey, projectId, projectName, rights };
}
async function mc62Read(e, t, n, id, r) {
  // always fresh: getChildren is cached per isolate for 60 s and a stale read would make the next save conflict
  let L = await mc62Load(e, t, n, id, r, !1).catch(async (x) => {
      let next = x?.mc63Trashed ? await mc63Reissued(e, id) : "";
      if (!next || next === id) throw x;
      return mc62Load(e, t, n, (id = next), r, !1); // full access check on the valid notulensi
    }),
    m = await mc62Model(n, id, !0),
    cats = await mc63Cats(e),
    out = {
      ok: !0,
      id,
      title: L.info.title,
      number: L.info.number,
      division: L.divKey,
      project: L.projectId ? mc62Id(L.projectId) : null,
      projectName: L.projectName,
      kind: mc63Kind({ project: L.projectId, division: L.divKey, labels: L.info.labels, number: L.info.number, cat: L.meta?.cat }),
      category: L.meta?.cat === "koordinator" || cats.some((c) => c.id === L.meta?.cat) ? L.meta.cat : "",
      categories: L.rights.assign ? cats : [],
      chair: L.meta?.chair || null,
      notulen: (L.meta?.notulen || []).slice(),
      notulenNames: await mc62Names(n, L.meta?.notulen),
      canEdit: L.rights.edit && m.format === "mc61",
      canAssign: L.rights.assign,
      ...mc62Public(m),
    };
  m.format === "legacy" && (out.blocks = await Re(n, id).catch(() => []));
  return out;
}
// ---------------------------------------------------------------- save
function mc62Text(s) {
  let v = mc62Str(s, 1900);
  return v ? [{ type: "text", text: { content: v } }] : [];
}
async function mc62SetRows(n, tableId, width, existing, wanted, opt) {
  let ops = 0;
  for (let i = 0; i < existing.length; i++) {
    let want = wanted[i] || Array.from({ length: width }, (_, j) => (opt.keepNo && j === 0 ? existing[i].cells[0] : ""));
    if (JSON.stringify(want) === JSON.stringify(existing[i].cells)) continue;
    await n.call("PATCH", `/blocks/${mc62Id(existing[i].id)}`, { table_row: { cells: want.map(mc62Text) } }, 0, { retryAmbiguousWrites: !1 });
    ops++;
  }
  let extra = wanted.slice(existing.length);
  extra.length &&
    (await n.appendChildren(
      tableId,
      extra.map((c) => ({ object: "block", type: "table_row", table_row: { cells: c.map(mc62Text) } })),
      { retryAmbiguousWrites: !1 },
    ),
    ops++);
  return ops;
}
function mc62CleanList(list, max, len) {
  return (Array.isArray(list) ? list : []).map((x) => mc62Str(x, len).trim()).filter(Boolean).slice(0, max);
}
async function mc62Save(e, t, n, id, body, r) {
  let L = await mc62Load(e, t, n, id, r, !0);
  L.rights.edit || r.deny("Hanya notulen yang ditunjuk, ketua rapat, PIC divisi, pimpinan proyek, atau Koordinator yang bisa menulis notulensi");
  let m = await mc62Model(n, id, !0);
  m.format === "mc61" || r.bad("Notulensi lama (format bebas) hanya bisa dilihat, tidak bisa diubah dari website");
  body.hash === m.hash ||
    r.json({ ok: !1, conflict: !0, error: "Notulensi baru saja diubah orang lain. Muat ulang untuk melihat versi terbaru, lalu ulangi perubahan Anda." }, 409);
  let rows = (Array.isArray(body.pembahasan) ? body.pembahasan : [])
      .slice(0, MC62_MAX_ROWS)
      .map((c) => Array.from({ length: 5 }, (_, j) => mc62Str(Array.isArray(c) ? c[j] : "", 1900).trim()))
      .filter((c) => c.slice(1).some(Boolean))
      .map((c, i) => [String(i + 1), ...c.slice(1)]),
    hadir = mc62CleanList(body.hadir, MC62_MAX_PEOPLE, 120),
    tidak = mc62CleanList(body.tidak, MC62_MAX_PEOPLE, 120),
    att = Array.from({ length: Math.max(hadir.length, tidak.length, 1) }, (_, i) => [hadir[i] || "", tidak[i] || ""]),
    ops = 0;
  ops += await mc62SetRows(n, m.tables.pembahasan, 5, m.pembahasan, rows, { keepNo: !0 });
  m.kesimpulan &&
    (ops += await mc62SetRows(n, m.tables.kesimpulan, 1, [m.kesimpulan], [[mc62Str(body.kesimpulan, 1900).trim()]], {}));
  ops += await mc62SetRows(n, m.tables.kehadiran, 2, m.kehadiran, att, {});
  ["pembahasan", "kesimpulan", "kehadiran"].forEach((k) => n.clearCache("children:" + x(m.tables[k])));
  let fresh = await mc62Model(n, id, !0);
  return { ok: !0, changed: ops, ...mc62Public(fresh), canEdit: !0, canAssign: L.rights.assign };
}
// ---------------------------------------------------------------- notulen appointment
// MCFITUR-62c (owner 17-12-2026): notulen are picked from a list of accounts instead of typed emails.
// Groups: the project team (project notulensi), then every division, then members without a division.
// Display names for notulen emails (the member list is cached 120 s by ke); unknown accounts keep their email.
async function mc62Names(n, emails) {
  if (!emails || !emails.length) return [];
  let all = await ke(n).catch(() => []),
    byEmail = new Map(all.map((g) => [mc62Low(g.email), g.name]));
  return emails.map((x) => byEmail.get(x) || x);
}
async function mc62Candidates(e, t, n, id, r) {
  let L = await mc62Load(e, t, n, id, r, !1);
  L.rights.assign || r.deny("Hanya ketua rapat, PIC divisi, pimpinan proyek, atau Koordinator yang bisa menunjuk notulen");
  let all = (await ke(n)).filter((g) => g.active && we(g.email)),
    byEmail = new Map(all.map((g) => [mc62Low(g.email), g])),
    person = (g, note) => ({ email: mc62Low(g.email), name: mc62Str(g.name || g.email, 120), note: mc62Str(note || "", 80) }),
    groups = [];
  if (L.projectId) {
    let p = await mcPjGet(e, L.projectId, r).catch(() => null),
      people = [];
    for (let m of (p && p.members) || []) {
      let g = byEmail.get(mc62Low(m.email));
      g && !people.some((x) => x.email === mc62Low(g.email)) && people.push(person(g, m.role || g.divisi));
    }
    people.length && groups.push({ label: "Tim proyek" + (p?.name ? ": " + mc62Str(p.name, 80) : ""), people });
  }
  for (let d of ee) {
    let people = all.filter((g) => Xe(g.divisi)?.key === d.key).map((g) => person(g, g.level));
    people.length && groups.push({ label: "Divisi " + (d.name || d.key), people });
  }
  let rest = all.filter((g) => !Xe(g.divisi)?.key).map((g) => person(g, g.level));
  rest.length && groups.push({ label: "Koordinator & lainnya", people: rest });
  return { ok: !0, groups, selected: (L.meta?.notulen || []).slice(0, 20) };
}
async function mc62Assign(e, t, n, id, body, r) {
  let L = await mc62Load(e, t, n, id, r, !0);
  L.rights.assign || r.deny("Hanya ketua rapat, PIC divisi, pimpinan proyek, atau Koordinator yang bisa menunjuk notulen");
  let emails = [...new Set((Array.isArray(body.emails) ? body.emails : []).map(mc62Low).filter(we))].slice(0, 20),
    meta = { ...(L.meta || mc63BaseMeta(L)), project: L.projectId || null, projectName: L.projectName || null },
    added = emails.filter((x) => !(meta.notulen || []).includes(x));
  meta.notulen = emails;
  let result = await mc62WriteMeta(e, id, meta);
  if (!result.indexSaved) r.json(mc62Incomplete({ ...result, ...(result.metadataSaved ? { notulen: emails } : {}), notified: 0 }), 503);
  added.length &&
    (await Q(e, added, {
      kind: "info",
      title: `✍️ Anda ditunjuk sebagai notulen: ${mc62Str(L.info.title, 120)}`,
      body: `Ditunjuk oleh ${t.name}. Tulis notulensinya langsung di website.`,
      link: "#/notulensi?id=" + id,
    }).catch(() => {}));
  return { ok: !0, notulen: emails, notulenNames: await mc62Names(n, emails), notified: added.length };
}
// ---------------------------------------------------------------- photo upload (Notion file upload API)
async function mc62Photo(a, e, t, n, id, r) {
  let L = await mc62Load(e, t, n, id, r, !0);
  L.rights.edit || r.deny("Hanya notulen, ketua rapat, PIC divisi, pimpinan proyek, atau Koordinator yang bisa mengunggah dokumentasi");
  let m = await mc62Model(n, id, !0);
  m.format === "mc61" || r.bad("Notulensi lama (format bebas) tidak bisa diberi foto dari website");
  let form = await a.formData().catch(() => null),
    file = form && form.get("file");
  (file && typeof file == "object" && file.size > 0) || r.bad("Pilih foto yang akan diunggah");
  MC62_PHOTO_TYPES.includes(file.type) || r.bad("Format foto harus JPG, PNG, WEBP, atau GIF");
  file.size <= MC62_MAX_PHOTO || r.bad("Ukuran foto maksimal 5 MB");
  e.NOTION_TOKEN || r.bad("NOTION_TOKEN belum diisi di Cloudflare");
  let name = mc62Str(file.name || "dokumentasi", 100).replace(/[^\w.\- ]/g, "_") || "dokumentasi",
    caption = mc62Str(form.get("caption") || "", 300).trim(),
    up = await n.call("POST", "/file_uploads", { mode: "single_part", filename: name, content_type: file.type }, 0, { retryAmbiguousWrites: !1 }),
    fd = new FormData();
  fd.append("file", file, name);
  let res = await fetch(up.upload_url || `${mr}/file_uploads/${up.id}/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${e.NOTION_TOKEN}`, "Notion-Version": nn },
    body: fd,
  }).catch(() => null);
  (res && res.ok) || r.json({ ok: !1, error: "Foto gagal dikirim ke Notion. Coba lagi." }, 502);
  await n.appendChildren(
    id,
    [{ object: "block", type: "image", image: { type: "file_upload", file_upload: { id: up.id }, caption: mc62Text(caption) } }],
    { retryAmbiguousWrites: !1 },
  );
  n.clearCache("children:" + x(id));
  return { ok: !0, uploaded: name };
}
// ---------------------------------------------------------------- router (dispatched from fragment 31)
async function mc62Api(a, e, t, n, o, y) {
  let [, idRaw, sub] = o,
    id = mc62Id(idRaw),
    r = {
      bad: y.bad,
      deny: y.deny,
      json: (body, status) => {
        let x = new ze(status, body.error || "");
        throw ((x.mc62Body = body), x);
      },
      HttpError: y.HttpError,
    };
  try {
    if (!idRaw && a.method === "GET") return V(await mc62List(e, t, n));
    if (idRaw === "kategori" && !sub && a.method === "POST") return V(await mc63EditCats(e, t, await a.json().catch(() => ({})), r));
    if (idRaw && !sub && a.method === "GET") return V(await mc62Read(e, t, n, id, r));
    if (idRaw && sub === "calon" && a.method === "GET") return V(await mc62Candidates(e, t, n, id, r));
    if (idRaw && sub === "foto" && a.method === "POST") return V(await mc62Photo(a, e, t, n, id, r));
    if (idRaw && !sub && a.method === "POST") {
      let body = await a.json().catch(() => ({}));
      if (body.action === "save") return V(await mc62Save(e, t, n, id, body, r));
      if (body.action === "notulen") return V(await mc62Assign(e, t, n, id, body, r));
      if (body.action === "kategori") return V(await mc63SetCat(e, t, n, id, body, r));
      r.bad("Aksi tidak dikenal");
    }
  } catch (x) {
    if (x && x.mc62Body) return V(x.mc62Body, x.status);
    throw x;
  }
  return null;
}
