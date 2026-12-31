// ===== MCFITUR-69: Relasi Donatur & Sponsor [MC-K06] — two Notion databases read and written on the website =====
// Owner request 30-12-2026. View, add and edit = Koordinator, Bendahara, PIC and Staff of Finance & Business Development
// (mt, the same rule as Keuangan). Delete (Notion trash) = mt without Staff (qs).
// Every export needs its own approval (owner 30-12-2026: "setiap ekspor itu harus minta izin"), also for a Koordinator.
//   GET    /api/relasi/:kind?q&page&size  one page of rows (never the whole table)   kind = donatur | sponsor
//   POST   /api/relasi/setup            create (or find again) the two databases in Notion (Koordinator only)
//   POST   /api/relasi/:kind            add      PATCH /api/relasi/:kind/:id   change the sent fields only
//   DELETE /api/relasi/:kind/:id        move to the Notion trash
//   POST   /api/relasi/:kind/:id/logo   multipart: file (image, <= 5 MB)
//   POST   /api/relasi/:kind/impor      { rows } at most MC69_IMPORT per request (Workers Free: 50 subrequests)
//   GET    /api/relasi/izin             export requests: all for an approver, else the caller's own
//   POST   /api/relasi/izin             { kind, alasan } ask      POST /api/relasi/izin/:id  { setuju } decide
//   POST   /api/relasi/:kind/ekspor     { izin } all rows, once per approved request
// KV "mc69_db": { donatur, sponsor } = data source ids. It only points to the databases; Notion holds all the data.
// KV "mc69_izin": the last 100 export requests (who asked, who decided, when it was used).
// KV "mc69_pakai:<request id>": written once when an approval is used. Its own key, so a simultaneous write of the shared
// mc69_izin list (last write wins) cannot make a used approval valid again.
var MC69_PARENT = "42a66c05-68f8-81a6-a66a-f55651fa9123", // Notion page "Pengajuan & Keuangan"
  MC69_KINDS = { donatur: { title: "Database Donatur", icon: "\u{1F49D}" }, sponsor: { title: "Database Sponsor", icon: "\u{1F91D}" } },
  MC69_STATUS = ["Belum dihubungi", "Sudah dihubungi", "Tertarik", "Sudah memberi", "Menolak"],
  MC69_SOURCES = ["Eksternal", "AKBS"],
  // field -> [Notion property, type, max length, required]
  MC69_FIELDS = {
    owner: ["Nama Lengkap Owner", "title", 120, !0],
    usaha: ["Nama Usaha", "rich_text", 160, !0],
    bidang: ["Bidang Usaha", "rich_text", 120, !0],
    hp: ["No. HP / WhatsApp", "phone_number", 30],
    provinsi: ["Provinsi", "rich_text", 60, !0],
    kota: ["Kabupaten / Kota", "rich_text", 80, !0],
    sumber: ["Sumber", "select", 60, !0],
    kelas: ["Kelas CORe ISEC", "rich_text", 80],
    status: ["Status Kontak", "select", 30],
    pj: ["Penanggung Jawab", "rich_text", 120],
  },
  MC69_LOGO = "Logo Usaha",
  MC69_IMPORT = 20,
  MC69_SIZES = [10, 25, 50];
// Who may approve an export: every Koordinator (owner 30-12-2026).
var mc69Approver = (t) => te(t) && !t.viewAs;
var mc69Id = (s) => String(s || "").replace(/-/g, "").toLowerCase();
function mc69Schema() {
  let props = { [MC69_LOGO]: { files: {} } };
  for (let [name, type] of Object.values(MC69_FIELDS)) props[name] = { [type]: {} };
  props[MC69_FIELDS.sumber[0]] = { select: { options: MC69_SOURCES.map((name) => ({ name })) } };
  props[MC69_FIELDS.status[0]] = { select: { options: MC69_STATUS.map((name) => ({ name })) } };
  return props;
}
// Validates the sent fields and converts them to Notion properties. partial = only the sent fields are checked.
function mc69Props(body, partial) {
  let out = {},
    v = {};
  for (let k of Object.keys(MC69_FIELDS)) {
    if (partial && !Object.prototype.hasOwnProperty.call(body, k)) continue;
    let [name, , max, req] = MC69_FIELDS[k];
    v[k] = String(body[k] ?? "").replace(/\s+/g, " ").trim();
    v[k].length > max && se(`${name} maksimal ${max} huruf`);
    req && !v[k] && se(`${name} wajib diisi`);
  }
  if (v.hp) {
    let n = v.hp.replace(/\D/g, "").length;
    (/^[+\d][\d\s().-]*$/.test(v.hp) && n >= 8 && n <= 15) || se("Nomor HP tidak valid. Contoh: 0812 3456 7890");
  }
  "sumber" in v && (v.sumber = v.sumber.replace(/,/g, " ").replace(/\s+/g, " ").trim()) === "" && se("Sumber wajib diisi");
  v.sumber && v.sumber.toLowerCase() === "eksternal" && ((v.sumber = "Eksternal"), (v.kelas = ""));
  "status" in v && !v.status && (v.status = MC69_STATUS[0]);
  v.status && !MC69_STATUS.includes(v.status) && se("Status kontak tidak dikenal");
  for (let [k, val] of Object.entries(v)) {
    let [name, type] = MC69_FIELDS[k];
    out[name] =
      type === "select"
        ? { select: { name: val } }
        : type === "phone_number"
          ? { phone_number: val || null }
          : { [type]: val ? [{ type: "text", text: { content: val } }] : [] };
  }
  return out;
}
function mc69Row(page) {
  let p = J(page).props,
    row = { id: mc69Id(page.id), created: page.created_time || "", logo: (p[MC69_LOGO] || [])[0]?.url || "" };
  for (let k of Object.keys(MC69_FIELDS)) row[k] = String(p[MC69_FIELDS[k][0]] ?? "");
  return row;
}
// Strict: a failed KV read must not look like "not prepared yet".
async function mc69Dbs(e) {
  if (!e.MC_KV) se("Penyimpanan Cloudflare KV (MC_KV) belum terpasang.");
  let got = await mc35ReadList(e, "mc69_db");
  if (!got.ok) throw new ze(503, "Pengaturan database belum bisa dibaca. Coba lagi sebentar.");
  return got.v[0] || {};
}
// Finds a database with the exact title under the parent page before creating one, so pressing the button twice (or a
// lost KV record) links the existing database instead of making a second one.
async function mc69Setup(e, n) {
  let dbs = await mc69Dbs(e);
  n.clearCache("children:" + x(MC69_PARENT));
  let kids = await n.getChildren(MC69_PARENT),
    out = {};
  for (let kind of Object.keys(MC69_KINDS)) {
    if (dbs[kind]) {
      out[kind] = dbs[kind];
      continue;
    }
    let { title, icon } = MC69_KINDS[kind],
      old = kids.find((b) => b.type === "child_database" && b.child_database?.title === title),
      db = old
        ? await n.call("GET", `/databases/${x(old.id)}`)
        : await n.call(
            "POST",
            "/databases",
            {
              parent: { type: "page_id", page_id: MC69_PARENT },
              icon: { type: "emoji", emoji: icon },
              title: [{ type: "text", text: { content: title } }],
              initial_data_source: { properties: mc69Schema() },
            },
            0,
            { retryAmbiguousWrites: !1 },
          ),
      id = db.data_sources?.[0]?.id;
    if (!id) throw new ze(502, `${title} belum bisa disiapkan di Notion. Coba lagi sebentar.`);
    if (old) {
      let have = (await n.call("GET", `/data_sources/${x(id)}`)).properties || {},
        missing = Object.entries(mc69Schema()).filter(([name, def]) => have[name]?.type !== Object.keys(def)[0]).map(([name]) => name);
      missing.length && se(`${title} sudah ada di Notion, tetapi kolom ini belum sesuai: ${missing.join(", ")}`);
    }
    out[kind] = mc69Id(id);
  }
  if (!(await mc35Put(e, "mc69_db", [out]))) throw new ze(503, "Database sudah ada di Notion, tetapi sambungannya belum tersimpan. Tekan tombolnya sekali lagi.");
  return { ok: !0 };
}
// All rows, newest first. Notion returns at most 1,000 per n.query call.
async function mc69All(n, ds) {
  let rows = [],
    cursor;
  for (let i = 0; i < 3; i++) {
    let got = await n.query(ds, { all: !0, cursor, sorts: [{ timestamp: "created_time", direction: "descending" }] });
    rows.push(...got.results.filter((p) => !p.in_trash && !p.archived).map(mc69Row));
    if (!(cursor = got.next_cursor)) return { rows, more: !1 };
  }
  return { rows, more: !0 };
}
var mc69Clear = (n, ds) => (n.clearCache("mc69:" + mc69Id(ds)), n.clearCache("ds:" + x(ds)));
async function mc69List(t, n, kind, ds, qp) {
  let base = { ok: !0, kind, statuses: MC69_STATUS, sources: MC69_SOURCES, canSetup: te(t), canDelete: qs(t), approver: mc69Approver(t) };
  if (!ds) return { ...base, ready: !1, rows: [], total: 0, all: 0, page: 1, pages: 1 };
  qp.get("fresh") === "1" && mc69Clear(n, ds);
  let [{ rows, more }, schema] = await Promise.all([n.cached("mc69:" + mc69Id(ds), 60, () => mc69All(n, ds)), n.getDataSource(ds)]),
    q = String(qp.get("q") || "").trim().toLowerCase().slice(0, 100),
    hits = q ? rows.filter((r) => Object.keys(MC69_FIELDS).some((k) => r[k].toLowerCase().includes(q))) : rows,
    size = MC69_SIZES.includes(Number(qp.get("size"))) ? Number(qp.get("size")) : MC69_SIZES[0],
    pages = Math.max(1, Math.ceil(hits.length / size)),
    page = Math.min(pages, Math.max(1, Math.floor(Number(qp.get("page"))) || 1)),
    options = (schema.properties?.[MC69_FIELDS.sumber[0]]?.select?.options || []).map((o) => o.name);
  return {
    ...base,
    ready: !0,
    rows: hits.slice((page - 1) * size, page * size),
    total: hits.length,
    all: rows.length,
    page,
    pages,
    size,
    more,
    sources: [...new Set([...MC69_SOURCES, ...options])],
    pjs: [...new Set(rows.map((r) => r.pj).filter(Boolean))].sort((a, b) => a.localeCompare(b, "id")).slice(0, 100),
  };
}
// ---------------------------------------------------------------- import
var mc69Key = (r) => [r.owner, r.usaha].map((v) => String(v || "").replace(/\s+/g, " ").trim().toLowerCase()).join("|");
async function mc69Import(n, ds, body) {
  let list = Array.isArray(body.rows) ? body.rows : [];
  (list.length && list.length <= MC69_IMPORT) || se(`Kirim 1 sampai ${MC69_IMPORT} baris sekali impor`);
  let have = new Set((await mc69All(n, ds)).rows.map(mc69Key)),
    out = { ok: !0, added: 0, skipped: 0, errors: [] };
  for (let row of list) {
    let no = Number(row?.no) || 0;
    try {
      let props = mc69Props(row || {});
      if (have.has(mc69Key(row))) {
        out.skipped++;
        continue;
      }
      await n.createPage(ds, props, null, { retryAmbiguousWrites: !1 });
      (have.add(mc69Key(row)), out.added++);
    } catch (err) {
      out.errors.push({ no, msg: String(err?.message || err).slice(0, 160) });
    }
  }
  return (mc69Clear(n, ds), out);
}
// ---------------------------------------------------------------- export permission
async function mc69Requests(e) {
  let got = await mc35ReadList(e, "mc69_izin");
  if (!got.ok) throw new ze(503, "Daftar izin ekspor belum bisa dibaca. Coba lagi sebentar.");
  return got.v;
}
async function mc69SaveRequests(e, list) {
  if (!(await mc35Put(e, "mc69_izin", list.slice(0, 100)))) throw new ze(503, "Izin ekspor belum tersimpan. Coba lagi sebentar.");
}
async function mc69Izin(a, e, t, n, id) {
  let list = await mc69Requests(e),
    me = ye(t.email),
    now = new Date().toISOString();
  if (a.method === "GET" && !id)
    return { ok: !0, approver: mc69Approver(t), me, requests: list.filter((r) => mc69Approver(t) || r.email === me).slice(0, 50) };
  if (a.method !== "POST") return null;
  t.viewAs && ae("Matikan Lihat sebagai dulu. Izin ekspor hanya untuk akun Anda sendiri.");
  let b = (await a.json().catch(() => null)) || {};
  if (!id) {
    Object.prototype.hasOwnProperty.call(MC69_KINDS, String(b.kind)) || se("Pilih tabel yang akan diekspor");
    let why = String(b.alasan || "").replace(/\s+/g, " ").trim().slice(0, 300);
    why || se("Tulis alasan ekspor");
    list.some((r) => r.email === me && r.kind === b.kind && ["menunggu", "disetujui"].includes(r.status)) &&
      se("Permintaan Anda untuk tabel ini masih ada. Tunggu keputusannya, atau pakai izin yang sudah disetujui.");
    let req = { id: crypto.randomUUID().replace(/-/g, ""), kind: b.kind, email: me, name: String(t.name || me).slice(0, 120), why, at: now, status: "menunggu" };
    await mc69SaveRequests(e, [req, ...list]);
    let to = (await ke(n).catch(() => [])).filter((g) => g.active && mc69Approver(g)).map((g) => g.email);
    await Q(e, to, {
      kind: "info",
      title: `\u{1F4E4} ${req.name} minta izin ekspor ${MC69_KINDS[b.kind].title}`,
      body: `Alasan: ${why}`,
      link: `#/relasi?tab=${b.kind}`,
      exclude: me,
    }).catch(() => {});
    return { ok: !0, request: req };
  }
  mc69Approver(t) || ae("Hanya Koordinator yang bisa memberi izin ekspor");
  typeof b.setuju == "boolean" || se("Keputusan tidak dikenal");
  let req = list.find((r) => r.id === id) || se("Permintaan tidak ditemukan");
  req.status === "menunggu" || se("Permintaan ini sudah diputuskan");
  Object.assign(req, { status: b.setuju ? "disetujui" : "ditolak", by: String(t.name || me).slice(0, 120), byEmail: me, decidedAt: now });
  await mc69SaveRequests(e, list);
  await Q(e, [req.email], {
    kind: "info",
    title: b.setuju ? `\u2705 Izin ekspor ${MC69_KINDS[req.kind].title} disetujui` : `\u274C Izin ekspor ${MC69_KINDS[req.kind].title} ditolak`,
    body: b.setuju ? "Izin ini hanya untuk satu kali ekspor." : `Diputuskan oleh ${req.by}.`,
    link: `#/relasi?tab=${req.kind}`,
    exclude: me,
  }).catch(() => {});
  return { ok: !0, request: req };
}
// Export is switched off on the server (maintainer decision 01-01-2027): KV has no atomic write, so it cannot guarantee that
// an approval is used only once. Switch on only when the claim in mc69Export is an atomic D1 write.
var MC69_EXPORT = !1;
var mc69ExportOn = () => MC69_EXPORT || ae("Ekspor dinonaktifkan sementara sampai izin sekali pakai bisa dijamin aman. Data tetap bisa dilihat di tabel.");
// Approvals being exported, or already exported, by this isolate: two simultaneous requests cannot share one approval here.
// KV has no atomic write, so two isolates within the KV propagation time (about 60 s) can still both pass.
var mc69Claimed = new Set();
// The approval is marked as used before the rows leave the server; a failed Notion read does not use it up.
async function mc69Export(e, t, n, kind, ds, body) {
  t.viewAs && ae("Matikan Lihat sebagai dulu. Izin ekspor hanya untuk akun Anda sendiri.");
  let id = String(body.izin || ""),
    mine = (r) => r.id === id && r.email === ye(t.email) && r.kind === kind && r.status === "disetujui",
    denied = "Ekspor perlu izin Koordinator. Satu izin hanya untuk satu kali ekspor.";
  (await mc69Requests(e)).some(mine) || ae(denied);
  mc69Claimed.has(id) && ae(denied);
  mc69Claimed.add(id);
  let done = !1;
  try {
    let mark = await mc35ReadList(e, "mc69_pakai:" + id);
    if (!mark.ok) throw new ze(503, "Izin ekspor belum bisa diperiksa. Coba lagi sebentar.");
    let [used] = mark.v,
      data = used ? null : await mc69All(n, ds),
      list = await mc69Requests(e),
      req = list.find(mine) || ae(denied),
      use = used || { usedAt: new Date().toISOString(), count: data.rows.length };
    if (!used && !(await mc35Put(e, "mc69_pakai:" + id, [use]))) throw new ze(503, "Izin ekspor belum tersimpan. Coba lagi sebentar.");
    // Also repairs a list in which a simultaneous write brought the approval back.
    Object.assign(req, { status: "dipakai", usedAt: use.usedAt, count: use.count });
    await mc69SaveRequests(e, list);
    used && ae(denied);
    done = !0;
    return { ok: !0, ...data };
  } finally {
    done || mc69Claimed.delete(id);
  }
}
// The generic database view (#/db/<id>) has its own export button, so these two databases are not opened there. This holds
// for every level: an() also accepts a database whose parent page in Notion is open to the user.
async function mc69NoBypass(e, t, id) {
  if (!e.MC_KV) return;
  let dbs = await mc69Dbs(e);
  Object.values(dbs).some((v) => mc69Id(v) === mc69Id(id)) && ae("Buka data ini lewat menu Relasi Donatur & Sponsor");
}
// The page must belong to this database: the id comes from the browser.
async function mc69Own(n, id, ds) {
  /^[0-9a-f]{32}$/.test(id) || se("ID data tidak valid");
  let page = await n.getPage(id).catch((err) => {
    throw new ze(err?.status === 404 ? 404 : 502, err?.status === 404 ? "Data tidak ditemukan" : "Notion belum bisa dihubungi. Coba lagi sebentar.");
  });
  mc69Id(page.parent?.data_source_id) === mc69Id(ds) || ae("Data ini bukan bagian dari database ini");
  (page.in_trash || page.archived) && se("Data ini sudah dihapus");
}
async function mc69Logo(a, e, n, id) {
  let form = await a.formData().catch(() => null),
    file = form && form.get("file");
  (file && typeof file == "object" && file.size > 0) || se("Pilih logo yang akan diunggah");
  MC62_PHOTO_TYPES.includes(file.type) || se("Format logo harus JPG, PNG, WEBP, atau GIF");
  file.size <= MC62_MAX_PHOTO || se("Ukuran logo maksimal 5 MB");
  let name = String(file.name || "logo").slice(-100).replace(/[^\w.\- ]/g, "_"),
    up = await n.call("POST", "/file_uploads", { mode: "single_part", filename: name, content_type: file.type }, 0, { retryAmbiguousWrites: !1 }),
    fd = new FormData();
  fd.append("file", file, name);
  let res = await fetch(`${mr}/file_uploads/${up.id}/send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${e.NOTION_TOKEN}`, "Notion-Version": nn },
    body: fd,
  }).catch(() => null);
  if (!res || !res.ok) throw new ze(502, "Logo gagal dikirim ke Notion. Coba lagi.");
  return n.updatePage(id, { [MC69_LOGO]: { files: [{ type: "file_upload", file_upload: { id: up.id }, name }] } });
}
async function mc69Api(a, e, i, t, n, o) {
  let [, kind, idRaw, sub] = o,
    id = mc69Id(idRaw),
    m = a.method;
  mt(t) || ae("Relasi Donatur & Sponsor khusus Koordinator, Bendahara, dan divisi Finance & Business Development");
  if (kind === "setup" && !idRaw && m === "POST") return (te(t) || ae("Hanya Koordinator yang bisa menyiapkan database"), V(await mc69Setup(e, n)));
  if (kind === "izin") {
    mc69ExportOn();
    let d = sub ? null : await mc69Izin(a, e, t, n, id);
    return d && V(d);
  }
  if (!Object.prototype.hasOwnProperty.call(MC69_KINDS, kind || "")) return null;
  let ds = (await mc69Dbs(e))[kind];
  if (!idRaw && m === "GET") return V(await mc69List(t, n, kind, ds, i.searchParams));
  ds || se("Database belum disiapkan. Minta Koordinator membuka halaman ini dan menekan tombol Siapkan database.");
  let body = async () => {
    let b = await a.json().catch(() => null);
    return b && typeof b == "object" && !Array.isArray(b) ? b : se("Data tidak terbaca");
  };
  if (idRaw === "impor" && !sub && m === "POST") return V(await mc69Import(n, ds, await body()));
  if (idRaw === "ekspor" && !sub && m === "POST") return (mc69ExportOn(), V(await mc69Export(e, t, n, kind, ds, await body())));
  if (!idRaw && m === "POST") {
    let row = mc69Row(await n.createPage(ds, mc69Props(await body()), null, { retryAmbiguousWrites: !1 }));
    return (mc69Clear(n, ds), V({ ok: !0, row }));
  }
  if (!idRaw) return null;
  if (sub === "logo" && m === "POST") {
    await mc69Own(n, id, ds);
    let row = mc69Row(await mc69Logo(a, e, n, id));
    return (mc69Clear(n, ds), V({ ok: !0, row }));
  }
  if (sub) return null;
  if (m === "PATCH") {
    let props = mc69Props(await body(), !0);
    Object.keys(props).length || se("Tidak ada perubahan");
    await mc69Own(n, id, ds);
    let row = mc69Row(await n.updatePage(id, props));
    return (mc69Clear(n, ds), V({ ok: !0, row }));
  }
  if (m === "DELETE") {
    qs(t) || ae("Hapus data khusus Koordinator, Bendahara, dan PIC Finance");
    await mc69Own(n, id, ds);
    return (await n.trashPage(id), mc69Clear(n, ds), V({ ok: !0 }));
  }
  return null;
}
