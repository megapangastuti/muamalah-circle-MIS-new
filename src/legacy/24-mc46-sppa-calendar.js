/* ===== MCFITUR-46: Program Kerja (SPPA) + Kalender Kegiatan — API server =====
   GET   /api/mc46/sppa            daftar program SPPA (bukan Volunteer)
   POST  /api/mc46/sppa            buat draft proposal (PIC / Koordinator) -> status Draft
   PATCH /api/mc46/sppa/:id        ubah draft (hanya status Draft/Revisi; Koordinator atau PIC divisinya)
   GET   /api/mc46/kalender        kegiatan proyek (rapat + sesi acara) yang boleh dilihat pengguna
   GET   /api/mc46/bentrok         cek jadwal Zoom bentrok sebelum menyimpan kegiatan
   Kalender hanya membaca data proyek yang sudah tersimpan: tidak memanggil Zoom atau Google.
   Menambah kegiatan memakai alur rapat proyek yang sudah ada (POST /api/projects/:id/rapat). */
var MC46_SPPA_DS = "43366c05-68f8-81fa-b89b-000bfe352cd3";
var MC46_SRC = [
  "Dana Internal Komunitas",
  "Donasi Panitia / Pengurus",
  "Pendaftaran Peserta",
  "Sponsorship",
  "Donasi",
  "Subsidi Pusat",
  "Subsidi Jurusan (HMJ)",
  "Jasa Iklan Produk / Jasa Pihak Eksternal",
  "Dana Usaha",
];
var MC46_COST = ["Akomodasi", "Konsumsi", "Acara", "Perlengkapan", "Pembicara", "Sponsorship", "Dana Usaha", "Dana Darurat"];
var MC46_JENIS = ["Webinar", "Group Call", "Group Chat", "Event", "Seminar"];
var MC46_EDITABLE = ["Draft", "Revisi"];
var MC46_SPPA_TTL = 120;
var MC46_CAL_TTL = 60;
var mc46Low = (x) => String(x || "").trim().toLowerCase();
var mc46Str = (x, n) => String(x ?? "").trim().slice(0, n);
var mc46IsDate = (x) => /^\d{4}-\d{2}-\d{2}$/.test(String(x || ""));
function mc46Money(x) {
  if (x === null || x === void 0 || x === "") return null;
  /* rupiah: titik/koma adalah pemisah ribuan, bukan desimal ("Rp 300.000" = 300000) */
  let raw = String(x).trim();
  if (typeof x != "number" && (/-/.test(raw) || !/\d/.test(raw))) return NaN;
  let n = typeof x == "number" ? x : Number(raw.replace(/[^0-9]/g, ""));
  return Number.isFinite(n) && n >= 0 && n <= 1e12 ? Math.round(n) : NaN;
}
function mc46DivName(key) {
  let d = ee.find((x) => x.key === key);
  return d ? "Divisi " + d.name : "";
}
function mc46CanCreate(u) {
  return te(u) || u.level === "PIC";
}
function mc46CanEdit(u, row) {
  if (!MC46_EDITABLE.includes(row.status)) return !1;
  if (te(u)) return !0;
  return u.level === "PIC" && !!row.divisi && row.divisi === mc46DivName(u.divKey);
}
function mc46Row(page) {
  let p = J(page),
    v = p.props,
    num = (k) => (typeof v[k] == "number" ? v[k] : null),
    sumber = {},
    biaya = {};
  for (let k of MC46_SRC) sumber[k] = num("Sumber: " + k);
  for (let k of MC46_COST) biaya[k] = num("Biaya: " + k);
  let total = (o) => Object.values(o).reduce((a, b) => a + (b || 0), 0);
  return {
    id: p.id,
    url: p.url,
    sppaId: v["ID SPPA"] || "",
    name: p.title,
    year: num("Tahun"),
    area: v["Area Komunitas"] || "",
    divisi: v["Divisi PIC"] || "",
    bulan: v["Bulan Pelaksanaan"] || "",
    periode: v.Periode || null,
    status: v.Status || "Draft",
    statusKegiatan: v["Status Kegiatan"] || "",
    jenis: v["Jenis Kegiatan"] || [],
    target: v["Target Peserta"] || "",
    panitia: num("Jumlah Panitia"),
    level: v.Level || "",
    lokasi: v["Lokasi Kegiatan"] || "",
    durasi: v.Durasi || "",
    sumber,
    biaya,
    totalSumber: total(sumber),
    totalBiaya: total(biaya),
    proposalUrl: v["Link Proposal"] || "",
    keterangan: v.Keterangan || "",
    edited: p.edited,
  };
}
/* Mengubah isian form menjadi nilai kolom Notion. Melempar pesan error bila ada isian tidak valid. */
function mc46Values(body, u, isNew) {
  let out = {},
    bad = (m) => {
      throw new Error(m);
    };
  if (isNew || body.name !== void 0) {
    let n = mc46Str(body.name, 200);
    n || bad("Nama program wajib diisi");
    out["Nama Program"] = n;
  }
  if (body.year !== void 0) {
    let y = parseInt(body.year);
    (y >= 2020 && y <= 2100) || bad("Tahun tidak valid");
    out.Tahun = y;
  }
  for (let [k, col, n] of [
    ["area", "Area Komunitas", 120],
    ["bulan", "Bulan Pelaksanaan", 120],
    ["target", "Target Peserta", 120],
    ["lokasi", "Lokasi Kegiatan", 300],
    ["durasi", "Durasi", 60],
    ["keterangan", "Keterangan", 2e3],
  ])
    body[k] !== void 0 && (out[col] = mc46Str(body[k], n));
  if (body.periode !== void 0) {
    let s = body.periode?.start,
      e = body.periode?.end;
    if (!s) out.Periode = null;
    else {
      (mc46IsDate(s) && (!e || (mc46IsDate(e) && e >= s))) || bad("Periode tidak valid");
      out.Periode = { start: s, end: e || null };
    }
  }
  if (body.jenis !== void 0) {
    let j = (Array.isArray(body.jenis) ? body.jenis : []).map((x) => mc46Str(x, 60)).filter(Boolean);
    j.every((x) => MC46_JENIS.includes(x)) || bad("Jenis kegiatan tidak dikenal");
    out["Jenis Kegiatan"] = j;
  }
  if (body.level !== void 0) {
    let l = mc46Str(body.level, 30);
    (!l || ["Nasional", "Wilayah"].includes(l)) || bad("Level tidak dikenal");
    out.Level = l;
  }
  if (body.statusKegiatan !== void 0) {
    let s = mc46Str(body.statusKegiatan, 30);
    (!s || ["Rutin", "New Initiative"].includes(s)) || bad("Status kegiatan tidak dikenal");
    out["Status Kegiatan"] = s;
  }
  if (body.panitia !== void 0) {
    let p = body.panitia === "" || body.panitia === null ? null : parseInt(body.panitia);
    (p === null || (p >= 0 && p <= 1e5)) || bad("Jumlah panitia tidak valid");
    out["Jumlah Panitia"] = p;
  }
  if (body.proposalUrl !== void 0) {
    let l = mc46Str(body.proposalUrl, 500);
    (!l || /^https:\/\//.test(l)) || bad("Link proposal harus diawali https://");
    out["Link Proposal"] = l;
  }
  for (let [group, cols, prefix] of [
    [body.sumber, MC46_SRC, "Sumber: "],
    [body.biaya, MC46_COST, "Biaya: "],
  ]) {
    if (group === void 0) continue;
    (group && typeof group == "object" && !Array.isArray(group)) || bad("Rincian anggaran tidak valid");
    for (let [k, x] of Object.entries(group)) {
      cols.includes(k) || bad("Pos anggaran tidak dikenal: " + mc46Str(k, 60));
      let m = mc46Money(x);
      Number.isNaN(m) && bad("Nominal tidak valid: " + k);
      out[prefix + k] = m;
    }
  }
  /* Divisi: PIC hanya untuk divisinya sendiri; Koordinator boleh memilih */
  if (te(u)) {
    if (body.divisi !== void 0) {
      let d = mc46Str(body.divisi, 80);
      (!d || ee.some((x) => "Divisi " + x.name === d)) || bad("Divisi tidak dikenal");
      out["Divisi PIC"] = d;
    }
  } else if (isNew) out["Divisi PIC"] = mc46DivName(u.divKey);
  return out;
}
/* Isi proposal (bagian-bagian template) disimpan sebagai isi halaman Notion */
function mc46Blocks(sections) {
  let rich = (t) => [{ type: "text", text: { content: t } }],
    out = [];
  for (let s of (Array.isArray(sections) ? sections : []).slice(0, 12)) {
    let title = mc46Str(s?.title, 120),
      text = mc46Str(s?.text, 6e3);
    if (!title && !text) continue;
    title && out.push({ object: "block", type: "heading_2", heading_2: { rich_text: rich(title) } });
    for (let para of text.split(/\n{2,}/).filter((x) => x.trim()))
      for (let i = 0; i < para.length; i += 1900)
        out.push({ object: "block", type: "paragraph", paragraph: { rich_text: rich(para.slice(i, i + 1900)) } });
  }
  return out.slice(0, 90);
}
function mc46NotionError(err) {
  /* REC-01: a 401 from Notion means the website integration token was refused — not the user's session. Never forward it as
     HTTP 401 (the frontend would end the user's session); no upstream detail in the message. */
  if (err?.status === 401)
    return V({ error: "Integrasi Notion website sedang bermasalah. Hubungi admin website; data belum tersimpan." }, 503);
  if (err?.status === 404 || err?.status === 403)
    return V({ error: "Database Program Kerja (SPPA) belum bisa dibuka website. Pastikan database ini dibagikan ke integrasi website di Notion." }, 503);
  return V({ error: err?.message || "Notion tidak dapat dihubungi, coba lagi sebentar" }, err?.status >= 400 && err?.status < 600 ? err.status : 502);
}
/* REC-01: outcome classification of SPPA Notion writes (no extra Notion request, no rollback, not exactly-once).
   Every SPPA write uses MC46_WRITE_POLICY: the shared client never repeats it after an attempt with an unknown effect, and
   repeats it only after a confirmed rate-limit rejection. So the final answer describes the whole attempt sequence:
   earlier attempts (if any) were all confirmed, unapplied 429 rejections.
   - rejected: the final attempt got a parseable Notion error object with a 4xx other than 409 (429 only with code
     "rate_limited") → this request was refused; no earlier attempt can have applied it.
   - anything else (transport failure, 5xx, 409, unreadable error, malformed success body) may have been applied →
     "unknown".
   - PATCH = updatePage then appendChildren: a confirmed update followed by a failed or ambiguous append is "partial".
   - a confirmed write whose success response cannot be built is reported as saved ("partial", stage "response"), never
     as a failure that would invite a resend. */
var MC46_WRITE_POLICY = Object.freeze({ retryAmbiguousWrites: !1 });
function mc46WriteRejected(err) {
  return (
    err instanceof oa &&
    err.status >= 400 && err.status < 500 && err.status !== 409 && err.body?.object === "error" &&
    (err.status !== 429 || err.body.code === "rate_limited")
  );
}
function mc46IsPage(p) {
  return !!(p && p.object === "page" && typeof p.id === "string" && p.id && p.properties && typeof p.properties === "object");
}
function mc46WriteStatus(err) {
  let s = err?.status;
  return s === 401 || s === 403 || s === 404 ? 503 : s >= 400 && s < 600 ? s : 502;
}
function mc46WriteUnknown(err, stage) {
  return V(
    {
      error: "Hasil penyimpanan ke Notion belum bisa dipastikan. Data mungkin sudah tersimpan. Jangan kirim ulang dulu: muat ulang halaman Program Kerja dan periksa datanya.",
      unknown: !0,
      outcome: "unknown",
      stage,
    },
    mc46WriteStatus(err),
  );
}
function mc46WritePartial(err, ambiguous) {
  return V(
    {
      error: ambiguous
        ? "Data program sudah tersimpan di Notion, tetapi penambahan isi proposal belum bisa dipastikan. Jangan kirim ulang: muat ulang halaman dan periksa isi proposal di Notion."
        : "Data program sudah tersimpan di Notion, tetapi isi proposal gagal ditambahkan. Jangan kirim ulang: muat ulang halaman dan periksa isi proposal di Notion.",
      partial: !0,
      outcome: "partial",
      stage: "sections",
      sections: ambiguous ? "unknown" : "failed",
      ...(ambiguous ? { unknown: !0 } : {}),
    },
    mc46WriteStatus(err),
  );
}
function mc46WriteSaved(stage) {
  return V({ error: "Data sudah tersimpan di Notion, tetapi tampilan belum bisa diperbarui. Jangan kirim ulang: muat ulang halaman Program Kerja.", partial: !0, outcome: "partial", stage }, 502);
}
async function mc46SppaApi(a, u, notion, id) {
  if (u.level === "Volunteer") return V({ error: "Program Kerja hanya untuk pengurus" }, 403);
  try {
    if (a.method === "GET" && !id) {
      let rows = await notion.cached("mc46:sppa", MC46_SPPA_TTL, async () => {
        let { results } = await notion.query(MC46_SPPA_DS, {
          all: !0,
          sorts: [{ property: "Periode", direction: "ascending" }],
        });
        return results.map(mc46Row);
      });
      return V({
        ok: !0,
        programs: rows.map((r) => ({ ...r, canEdit: mc46CanEdit(u, r) })),
        canCreate: mc46CanCreate(u),
        divisions: ee.map((x) => "Divisi " + x.name),
        sumberCols: MC46_SRC,
        biayaCols: MC46_COST,
        jenis: MC46_JENIS,
      });
    }
    if (a.method === "POST" && !id) {
      if (!mc46CanCreate(u)) return V({ error: "Draft proposal hanya bisa dibuat PIC atau Koordinator" }, 403);
      let body = await a.json().catch(() => ({})),
        vals;
      try {
        vals = mc46Values(body, u, !0);
      } catch (e) {
        return V({ error: e.message }, 400);
      }
      vals.Status = "Draft";
      vals.Keterangan = vals.Keterangan || `Draft dibuat lewat website oleh ${mc46Str(u.name, 80)}.`;
      let ds = await notion.getDataSource(MC46_SPPA_DS),
        props = Z(ds.properties, vals),
        blocks = mc46Blocks(body.sections),
        page;
      try {
        page = await notion.createPage(MC46_SPPA_DS, props, blocks, MC46_WRITE_POLICY);
      } catch (err) {
        if (mc46WriteRejected(err)) return mc46NotionError(err);
        notion.clearCache("mc46:");
        return mc46WriteUnknown(err, "create");
      }
      notion.clearCache("mc46:");
      if (!mc46IsPage(page)) return mc46WriteUnknown(null, "create");
      let created;
      try {
        created = mc46Row(page);
      } catch {
        return mc46WriteSaved("response");
      }
      return V({ ok: !0, program: created });
    }
    if (a.method === "PATCH" && id) {
      if (!/^[0-9a-f-]{32,36}$/i.test(id)) return V({ error: "ID program tidak valid" }, 400);
      let page = await notion.getPage(id);
      if (mc46Low(page.parent?.data_source_id).replace(/-/g, "") !== MC46_SPPA_DS.replace(/-/g, ""))
        return V({ error: "Program tidak ditemukan" }, 404);
      let cur = mc46Row(page);
      if (!mc46CanEdit(u, cur))
        return V({ error: "Hanya draft (status Draft/Revisi) yang bisa diubah, oleh Koordinator atau PIC divisinya" }, 403);
      let body = await a.json().catch(() => ({})),
        vals;
      try {
        vals = mc46Values(body, u, !1);
      } catch (e) {
        return V({ error: e.message }, 400);
      }
      let ds = await notion.getDataSource(MC46_SPPA_DS),
        props = Z(ds.properties, vals),
        blocks = Array.isArray(body.sections) && body.sections.length ? mc46Blocks(body.sections) : null,
        updated,
        appended;
      try {
        updated = await notion.updatePage(id, props, MC46_WRITE_POLICY);
      } catch (err) {
        if (mc46WriteRejected(err)) return mc46NotionError(err);
        notion.clearCache("mc46:");
        return mc46WriteUnknown(err, "update");
      }
      if (!mc46IsPage(updated)) {
        notion.clearCache("mc46:");
        return mc46WriteUnknown(null, "update");
      }
      if (blocks) {
        try {
          appended = await notion.appendChildren(id, blocks, MC46_WRITE_POLICY);
        } catch (err) {
          notion.clearCache("mc46:");
          return mc46WritePartial(err, !mc46WriteRejected(err));
        }
        if (!(appended && appended.object === "list" && Array.isArray(appended.results))) {
          notion.clearCache("mc46:");
          return mc46WritePartial(null, !0);
        }
      }
      notion.clearCache("mc46:");
      let program;
      try {
        program = mc46Row(updated);
      } catch {
        return mc46WriteSaved("response");
      }
      return V({ ok: !0, program });
    }
    return V({ error: "Metode tidak didukung" }, 405);
  } catch (err) {
    return mc46NotionError(err);
  }
}
/* ---------- Kalender Kegiatan ---------- */
function mc46IsZoom(x) {
  return x.pkey === "zoom" || /zoom/i.test(x.platform || "") || /zoom\.us\//.test(x.link || x.joinUrl || x.url || "");
}
function mc46Events(p, u) {
  let out = [],
    ctx = { isK: te },
    canManage = mcPjCan(p, u, ctx, "rapat");
  for (let x of mcPjRapatView(p, u, ctx)) {
    if (!x || x.status === "Dibatalkan" || !x.start) continue;
    out.push({
      id: "r:" + p.id + ":" + x.id,
      kind: "rapat",
      projectId: p.id,
      projectName: p.name || "Proyek",
      title: x.title || "Rapat",
      start: x.start,
      end: x.end || x.start,
      platform: x.platform || "",
      zoom: mc46IsZoom(x),
      link: x.hidden ? "" : x.link || "",
      place: x.location || "",
      // MCFITUR-50: the meeting agenda is visible to every project member; the link stays hidden for non-invitees
      agenda: mc46Str(x.agenda, 1000),
      invited: (x.attendees || []).length,
      status: x.status || "Terjadwal",
      hidden: !!x.hidden,
      canManage,
    });
  }
  for (let s of p.live || []) {
    if (!s || s.status === "Dibatalkan" || !s.date) continue;
    let d = String(s.date),
      allDay = d.length <= 10,
      start = allDay ? d : `${d.slice(0, 16)}:00+07:00`,
      end = allDay ? d : new Date(new Date(start).getTime() + (Number(s.duration) || 60) * 6e4).toISOString();
    out.push({
      id: "s:" + p.id + ":" + s.id,
      kind: "sesi",
      projectId: p.id,
      projectName: p.name || "Proyek",
      title: s.title || p.name || "Sesi",
      start,
      end,
      allDay,
      platform: s.platform || s.mode || "",
      zoom: mc46IsZoom(s),
      link: s.joinUrl || s.url || "",
      place: [s.venue, s.room, s.address].filter(Boolean).join(", "),
      invited: (p.members || []).length,
      status: s.status || "Terjadwal",
      hidden: !1,
      canManage: Nt(p, u, te),
    });
  }
  return out;
}
var mc46Overlap = (a, b) => !a.allDay && !b.allDay && new Date(a.start) < new Date(b.end) && new Date(b.start) < new Date(a.end);
function mc46ActiveProjects(ps) {
  return ps.filter((p) => p && !p.deleted && !p.deletedAt && !p.trashed);
}
async function mc46KalenderApi(a, e, url, u, notion) {
  if (a.method !== "GET") return V({ error: "Metode tidak didukung" }, 405);
  let month = String(url.searchParams.get("month") || "");
  /^\d{4}-\d{2}$/.test(month) || (month = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 7));
  let [yy, mm] = month.split("-").map(Number),
    from = new Date(Date.UTC(yy, mm - 1, 1) - 7 * 864e5).toISOString().slice(0, 10),
    to = new Date(Date.UTC(yy, mm, 1) + 7 * 864e5).toISOString().slice(0, 10),
    build = async () => {
      let all = mc46ActiveProjects(await Fr(e)),
        mine = all.filter((p) => rs(p, u, te)),
        zoomAll = all.flatMap((p) => mc46Events(p, { ...u, level: "Koordinator" })).filter((x) => x.zoom),
        events = mine
          .flatMap((p) => mc46Events(p, u))
          .filter((x) => String(x.start).slice(0, 10) <= to && String(x.end).slice(0, 10) >= from)
          .map((x) => ({ ...x, clash: x.zoom && zoomAll.some((y) => y.id !== x.id && mc46Overlap(x, y)) }))
          .sort((x, y) => String(x.start).localeCompare(String(y.start)));
      return {
        ok: !0,
        month,
        events,
        projects: mine.map((p) => ({
          id: p.id,
          name: p.name || "Proyek",
          canAdd: rs(p, u, te) && mcPjCan(p, u, { isK: te }, "rapat"),
          members: (p.members || []).length,
          noEmail: (p.members || []).filter((m) => !m.email || /@luar$/.test(m.email)).map((m) => mc46Str(m.name || m.email, 80)),
        })),
      };
    };
  let key = "mc46:kal:" + mc46Low(u.email) + ":" + month;
  // fresh=1 (after adding an event) replaces this user's cached month, so later normal reads are not stale
  if (url.searchParams.get("fresh") === "1") notion.clearCache(key);
  return V(await notion.cached(key, MC46_CAL_TTL, build));
}
async function mc46BentrokApi(e, url, u) {
  let start = String(url.searchParams.get("start") || ""),
    end = String(url.searchParams.get("end") || "");
  if (Number.isNaN(Date.parse(start)) || Number.isNaN(Date.parse(end)) || Date.parse(end) <= Date.parse(start))
    return V({ error: "Waktu mulai/selesai tidak valid" }, 400);
  let all = mc46ActiveProjects(await Fr(e)),
    probe = { start, end, allDay: !1 },
    hits = all.flatMap((p) => mc46Events(p, { ...u, level: "Koordinator" }).filter((x) => x.zoom && mc46Overlap(probe, x)).map((x) => ({ x, p })));
  return V({
    ok: !0,
    clash: hits.length > 0,
    /* judul hanya ditampilkan bila pengguna anggota proyek itu (atau Koordinator) */
    with: hits.map(({ x, p }) => (rs(p, u, te) ? { title: x.title, projectName: x.projectName, start: x.start, end: x.end } : { title: "Kegiatan proyek lain", projectName: "", start: x.start, end: x.end })),
  });
}
async function mc46Api(a, e, url, u, notion, w) {
  let [, part, id] = w;
  if (part === "sppa") return mc46SppaApi(a, u, notion, id);
  if (part === "kalender") return mc46KalenderApi(a, e, url, u, notion);
  if (part === "bentrok" && a.method === "GET") return mc46BentrokApi(e, url, u);
  return V({ error: "Tidak ditemukan" }, 404);
}
