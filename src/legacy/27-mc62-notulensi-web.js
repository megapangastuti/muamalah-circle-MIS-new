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
    number = (/No\. Undangan: (\S+)/.exec(ket) || [])[1] || "";
  return { title: mc62Plain(titleProp?.title), labels, number, created: p.created_time || "" };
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
      let m = /([0-9a-f]{32})(?:\?|$)/i.exec(String(r.notulensiUrl || "").replace(/-/g, ""));
      m && projOf.set(m[1].toLowerCase(), mc62Id(p.id));
    }
  let divLabel = t.level !== "Volunteer" && t.divKey ? Fe[t.divKey]?.notulensi : null,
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
        division: mc62DivFromLabels(x.labels),
        project: x.project,
        projectName: x.project ? names[x.project] || "" : "",
        cancelled: /^\[DIBATALKAN\]/.test(x.title),
      }));
  return { ok: !0, items, divisions: ee.map((d) => ({ key: d.key, name: d.name || d.key })) };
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
  (page.in_trash || page.archived) && r.bad("Notulensi ini sudah dihapus di Notion");
  let info = mc62PageInfo(page),
    divKey = meta?.division || mc62DivFromLabels(info.labels),
    projectId = meta?.project || null,
    rights = mc62Rights(t, meta, divKey, await mc62ProjectRole(e, t, projectId, r));
  rights.view || r.deny("Notulensi ini hanya untuk anggota divisi/proyeknya, peserta rapat, dan Koordinator");
  return { meta, page, info, divKey, projectId, rights };
}
async function mc62Read(e, t, n, id, r) {
  // always fresh: getChildren is cached per isolate for 60 s and a stale read would make the next save conflict
  let L = await mc62Load(e, t, n, id, r, !1),
    m = await mc62Model(n, id, !0),
    out = {
      ok: !0,
      id,
      title: L.info.title,
      number: L.info.number,
      division: L.divKey,
      project: L.projectId ? mc62Id(L.projectId) : null,
      projectName: L.meta?.projectName || "",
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
    meta = L.meta || {
      v: 1,
      title: mc62Str(L.info.title, 200),
      date: "",
      division: L.divKey || null,
      project: L.projectId || null,
      projectName: null,
      chair: { email: "", name: "" },
      attendees: [],
      notulen: [],
    },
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
    if (idRaw && !sub && a.method === "GET") return V(await mc62Read(e, t, n, id, r));
    if (idRaw && sub === "calon" && a.method === "GET") return V(await mc62Candidates(e, t, n, id, r));
    if (idRaw && sub === "foto" && a.method === "POST") return V(await mc62Photo(a, e, t, n, id, r));
    if (idRaw && !sub && a.method === "POST") {
      let body = await a.json().catch(() => ({}));
      if (body.action === "save") return V(await mc62Save(e, t, n, id, body, r));
      if (body.action === "notulen") return V(await mc62Assign(e, t, n, id, body, r));
      r.bad("Aksi tidak dikenal");
    }
  } catch (x) {
    if (x && x.mc62Body) return V(x.mc62Body, x.status);
    throw x;
  }
  return null;
}
