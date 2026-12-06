var de = [
    { key: "koordinator", label: "Koordinator", acc: "Acc Koordinator", note: "Catatan Koordinator" },
    { key: "bendahara", label: "Bendahara", acc: "Acc Bendahara", note: "Catatan Bendahara" },
    { key: "pembina", label: "Pembina", acc: "Acc Pembina", note: "Catatan Pembina" },
  ],
  me = {
    proposal: { ds: "42a66c05-68f8-8131-860e-000b66a34c03", label: "Proposal", folder: "Proposal", cair: !0 },
    lpj: { ds: "42a66c05-68f8-810b-8beb-000b055d9a3a", label: "LPJ", folder: "LPJ", done: "LPJ Diterima" },
    biaya: {
      ds: "42a66c05-68f8-817e-a6fb-000b37ef9fc0",
      label: "Pembiayaan",
      folder: "Pembiayaan",
      cair: !0,
    },
    bukti: {
      ds: "42a66c05-68f8-81be-a2cd-000b24ae70e6",
      label: "Bukti pembiayaan",
      folder: "Bukti Pembiayaan",
      done: "Bukti Diterima",
    },
  },
  Qa = {
    proposal: [
      { key: "fileProposal", label: "File proposal", linkProp: "Link Proposal", prefix: "Proposal" },
      { key: "fileRab", label: "File RAB", linkProp: "Link RAB", prefix: "RAB" },
      { key: "fileQuotation", label: "File quotation", linkProp: "Link Quotation", prefix: "Quotation" },
    ],
    lpj: [
      { key: "fileLpj", label: "File LPJ", linkProp: "Link LPJ", prefix: "LPJ" },
      {
        key: "fileKeuangan",
        label: "File laporan keuangan",
        linkProp: "Link Laporan Keuangan",
        prefix: "Laporan Keuangan",
      },
      {
        key: "fileReimburse",
        label: "File bukti reimburse",
        linkProp: "Link Reimburse",
        prefix: "Reimburse",
      },
    ],
    biaya: [{ key: "fileRab", label: "File RAB", linkProp: "Link RAB", prefix: "RAB" }],
    bukti: [
      {
        key: "fileRabRealisasi",
        label: "File RAB realisasi",
        linkProp: "Link RAB Realisasi",
        prefix: "RAB Realisasi",
      },
      {
        key: "fileReimburse",
        label: "File bukti pembayaran",
        linkProp: "Link Reimburse",
        prefix: "Bukti Pembayaran",
      },
    ],
  },
  qa = ["Siap Dicairkan", "Dana Dicairkan"],
  gn = ["Menunggu", "Disetujui", "Revisi", "Ditolak"],
  Le = {
    divisi: [
      "Koordinator",
      "Admin Komunitas",
      "Finance & Business Development",
      "Program",
      "Media",
      "Komunitas",
      "Multimedia",
      "Volunteer",
      "Lainnya",
    ],
    jenisPengajuan: ["Kegiatan", "Pembiayaan", "Kegiatan + Pembiayaan"],
    jenisKegiatan: [
      "Talkshow/Q&A",
      "Webinar/Kajian online",
      "Seminar/Kajian Offline",
      "Workshop",
      "Kajian",
      "Bedah akad",
      "Lainnya",
    ],
    level: ["Muamalah Circle", "Regional", "Provinsi", "Nasional", "Internasional"],
    jenisBiaya: [
      "Pembelian barang",
      "Langganan aplikasi/software",
      "Sewa alat atau tempat",
      "Jasa",
      "Lainnya",
    ],
    durUnits: ["hari", "minggu", "bulan", "tahun"],
  },
  kn = 1024 * 1024,
  br = 10 * kn,
  wr = 25 * kn,
  un = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  },
  he = class extends Error {
    constructor(e, i) {
      (super(i), (this.status = e));
    }
  },
  Me = (a) => new he(400, a),
  pn = (a) => {
    let e = String(a ?? ""),
      i = [];
    for (let t = 0; t < e.length && i.length < 90; t += 1900)
      i.push({ type: "text", text: { content: e.slice(t, t + 1900) } });
    return i;
  },
  R = {
    title: (a) => ({ title: pn(a) }),
    text: (a) => ({ rich_text: pn(a) }),
    select: (a) => ({ select: a ? { name: a } : null }),
    number: (a) => ({ number: a == null || a === "" || isNaN(a) ? null : Number(a) }),
    date: (a) => ({ date: a ? { start: a } : null }),
    url: (a) => ({ url: a || null }),
    email: (a) => ({ email: a || null }),
    phone: (a) => ({ phone_number: a || null }),
    relation: (a) => ({ relation: a ? [{ id: a }] : [] }),
  };
function yr(a) {
  let e = a.properties || {},
    i = (t) =>
      ((e[t] && (e[t].rich_text || e[t].title)) || [])
        .map((n) => n.plain_text || n.text?.content || "")
        .join("");
  return {
    pr: e,
    text: i,
    sel: (t) => e[t]?.select?.name || "",
    num: (t) => (typeof e[t]?.number == "number" ? e[t].number : null),
    date: (t) => e[t]?.date?.start || "",
    url: (t) => e[t]?.url || "",
    kode: () => {
      let t = e.Kode?.unique_id;
      return t && t.number != null ? `${t.prefix ? t.prefix + "-" : ""}${t.number}` : "";
    },
    approvals: () => {
      let t = {};
      for (let n of de) {
        let s = e[n.acc]?.select?.name || "";
        t[n.key] = { status: gn.includes(s) ? s : "Menunggu", catatan: i(n.note) };
      }
      return t;
    },
  };
}
function Sr(a, e, i) {
  return {
    kind: a,
    id: e.id,
    url: e.url || "",
    kode: i.kode(),
    email: i.pr.Email?.email || "",
    wa: i.pr["Nomor WhatsApp"]?.phone_number || "",
    divisi: i.sel("Divisi"),
    approvals: i.approvals(),
    riwayat: i.text("Riwayat"),
    folder: i.url("Folder Drive"),
    dibuat: e.created_time || "",
    diubah: e.last_edited_time || e.created_time || "",
  };
}
function _e(a, e) {
  let i = yr(e),
    t = Sr(a, e, i),
    n;
  if (a === "proposal")
    n = {
      ...t,
      judul: i.text("Judul Kegiatan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengaju"),
      jenisPengajuan: i.sel("Jenis Pengajuan"),
      jenisKegiatan: i.sel("Jenis Kegiatan"),
      level: i.sel("Level Kegiatan"),
      mulai: i.date("Tanggal Mulai"),
      selesai: i.date("Tanggal Selesai"),
      lokasi: i.text("Lokasi"),
      targetPeserta: i.num("Target Peserta"),
      jumlahPanitia: i.num("Jumlah Panitia"),
      deskripsi: i.text("Deskripsi Kegiatan"),
      anggaran: {
        pengeluaran: i.num("Total Pengeluaran Anggaran"),
        subsidiPusat: i.num("Subsidi Bagian Pusat"),
        subsidiKomunitas: i.num("Subsidi Komunitas"),
        sponsorship: i.num("Pemasukan Sponsorship"),
        pendaftaran: i.num("Pemasukan Pendaftaran Peserta"),
        danaDiajukan: i.num("Dana Diajukan"),
      },
      dokumen: {
        proposal: i.url("Link Proposal"),
        rab: i.url("Link RAB"),
        quotation: i.url("Link Quotation"),
      },
      cair: {
        status: i.sel("Status Pencairan") || "Belum Dicairkan",
        nominal: i.num("Nominal Dicairkan"),
        tanggal: i.date("Tanggal Pencairan"),
      },
    };
  else if (a === "lpj") {
    let s = i.pr.Proposal?.relation || [];
    n = {
      ...t,
      judul: i.text("Judul Kegiatan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengaju"),
      jenisKegiatan: i.sel("Jenis Kegiatan"),
      level: i.sel("Level Kegiatan"),
      proposalId: s[0]?.id || "",
      kodeProposal: i.text("Kode Proposal"),
      mulai: i.date("Realisasi Tanggal Mulai"),
      selesai: i.date("Realisasi Tanggal Selesai"),
      lokasi: i.text("Realisasi Lokasi"),
      peserta: i.num("Realisasi Jumlah Peserta"),
      panitia: i.num("Realisasi Jumlah Panitia"),
      durasi: i.text("Realisasi Durasi Materi"),
      ringkasan: i.text("Ringkasan & Evaluasi"),
      keuangan: {
        subsidiPusat: i.num("Realisasi Subsidi Bagian Pusat"),
        subsidiKomunitas: i.num("Realisasi Subsidi Komunitas"),
        sponsorship: i.num("Realisasi Pemasukan Sponsorship"),
        pendaftaran: i.num("Realisasi Pemasukan Pendaftaran Peserta"),
        pengeluaran: i.num("Realisasi Total Pengeluaran Anggaran"),
      },
      dokumen: {
        lpj: i.url("Link LPJ"),
        keuangan: i.url("Link Laporan Keuangan"),
        reimburse: i.url("Link Reimburse"),
      },
    };
  } else if (a === "biaya")
    n = {
      ...t,
      judul: i.text("Judul Pembiayaan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengaju"),
      jenis: i.sel("Jenis Pembiayaan"),
      tujuan: i.text("Latar Belakang & Tujuan"),
      komponen: mn(i.text("Rincian Komponen")),
      total: i.num("Total Biaya"),
      dokumen: { rab: i.url("Link RAB") },
      cair: {
        status: i.sel("Status Pencairan") || "Belum Dicairkan",
        nominal: i.num("Nominal Dicairkan"),
        tanggal: i.date("Tanggal Pencairan"),
      },
    };
  else {
    let s = i.pr.Pembiayaan?.relation || [];
    n = {
      ...t,
      judul: i.text("Judul Pembiayaan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengirim"),
      jenis: i.sel("Jenis Pembiayaan"),
      biayaId: s[0]?.id || "",
      kodeBiaya: i.text("Kode Pembiayaan"),
      tanggal: i.date("Tanggal Pembelian"),
      komponen: mn(i.text("Rincian Realisasi")),
      total: i.num("Total Realisasi"),
      danaDicairkan: i.num("Dana Dicairkan"),
      keterangan: i.text("Keterangan"),
      dokumen: { rabRealisasi: i.url("Link RAB Realisasi"), reimburse: i.url("Link Reimburse") },
    };
  }
  return ((n.status = ci(n)), n);
}
var aa = (a) =>
    "Rp" +
    Math.round(Number(a) || 0)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, "."),
  hn = (a) =>
    a.map(
      (e, i) =>
        `${i + 1}. ${e.nama} | ${e.satuan ? `${e.durasi} ${e.satuan}` : "-"} | ${e.jumlah} x ${aa(e.harga)} = ${aa(e.total)}`,
    ).join(`
`),
  Pr =
    /^\d+\.\s+(.*?)\s+\|\s+(?:-|(\d+)\s+(hari|minggu|bulan|tahun))\s+\|\s+(\d+)\s+x\s+Rp([\d.]+)\s+=\s+Rp([\d.]+)\s*$/;
function mn(a) {
  let e = (i) => Number(String(i).replace(/\./g, ""));
  return String(a || "")
    .split(
      `
`,
    )
    .map((i) => i.trim())
    .filter(Boolean)
    .map((i) => {
      let t = i.match(Pr);
      return t
        ? {
            nama: t[1],
            durasi: t[2] ? Number(t[2]) : null,
            satuan: t[3] || "",
            jumlah: Number(t[4]),
            harga: e(t[5]),
            total: e(t[6]),
          }
        : { nama: i, durasi: null, satuan: "", jumlah: null, harga: null, total: null };
    });
}
var ja = (a) => String(a ?? "").replace(/\D/g, "");
function bn(a) {
  if (!Array.isArray(a)) return { items: [], bad: [], invalid: !0 };
  let e = [],
    i = [];
  return (
    a.slice(0, 30).forEach((t, n) => {
      t = t && typeof t == "object" ? t : {};
      let s = String(t.nama || "")
          .replace(/[|\r\n\t]+/g, " ")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 120),
        u = ja(t.harga);
      if (!s && !u) return;
      let o = Le.durUnits.includes(t.satuan) ? t.satuan : "",
        r = o ? parseInt(ja(t.durasi).slice(0, 4), 10) : null,
        m = parseInt(ja(t.jumlah).slice(0, 5), 10),
        l = u ? Number(u.slice(0, 13)) : NaN,
        w = m * l;
      if (!s || !(m >= 1) || !Number.isFinite(l) || (o && !(r >= 1)) || !(w <= 1e13)) return i.push(n + 1);
      e.push({ nama: s, durasi: r, satuan: o, jumlah: m, harga: l, total: w });
    }),
    { items: e, bad: i, invalid: !1 }
  );
}
function ci(a) {
  for (let e of de) {
    let i = a.approvals[e.key].status;
    if (i === "Ditolak") return "Ditolak";
    if (i === "Revisi") return "Perlu Revisi";
    if (i !== "Disetujui") return "Menunggu " + e.label;
  }
  return me[a.kind].done
    ? me[a.kind].done
    : a.cair.status === "Sudah Dicairkan"
      ? "Dana Dicairkan"
      : "Siap Dicairkan";
}
function jr(a, e) {
  let i = de.findIndex((t) => t.key === e);
  if (i < 0) return { ok: !1, reason: "Peran tidak dikenal." };
  if (ci(a) === "Dana Dicairkan") return { ok: !1, reason: "Dana sudah dicairkan, jadi keputusan dikunci." };
  for (let t = 0; t < i; t++) {
    let n = a.approvals[de[t].key].status;
    if (n !== "Disetujui")
      return {
        ok: !1,
        reason:
          n === "Menunggu"
            ? `Menunggu persetujuan ${de[t].label} lebih dulu.`
            : `${de[t].label} memberi status "${n}". Pengajuan berhenti di tahap itu sampai pengaju mengirim revisi dan ${de[t].label} menyetujuinya.`,
      };
  }
  for (let t = i + 1; t < de.length; t++)
    if (a.approvals[de[t].key].status !== "Menunggu")
      return { ok: !1, reason: `${de[t].label} sudah memberi keputusan, jadi keputusan Anda dikunci.` };
  return { ok: !0 };
}
function di() {
  let a = new Date(Date.now() + 252e5),
    e = (i) => String(i).padStart(2, "0");
  return `${a.getUTCFullYear()}-${e(a.getUTCMonth() + 1)}-${e(a.getUTCDate())} ${e(a.getUTCHours())}:${e(a.getUTCMinutes())} WIB`;
}
function Ge(a, e) {
  let i =
    (a
      ? a +
        `
`
      : "") + `${di()}  ${e}`;
  return (i.length > 18e3 && (i = i.slice(i.length - 18e3)), i);
}
function wn(a, e, i) {
  return !me[a.kind].cair || a.cair.status !== "Sudah Dicairkan" || ci(a) === "Dana Dicairkan"
    ? i
    : ((e["Status Pencairan"] = R.select("Belum Dicairkan")),
      (e["Nominal Dicairkan"] = R.number(null)),
      (e["Tanggal Pencairan"] = R.date(null)),
      Ge(
        i,
        'Sistem: Status Pencairan dikembalikan ke "Belum Dicairkan" karena belum semua tahap menyetujui.',
      ));
}
var vr = (a) => (a.riwayat.match(/mengirim revisi:/g) || []).length,
  Tr = (a) => a.status === "Perlu Revisi" || a.status === "Ditolak",
  la = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Dr = ee.map((a) => a.name).concat("Koordinator");
function Ta(a) {
  let e = [];
  return (
    a.level === "Koordinator" && e.push("koordinator"),
    (a.roles || []).includes("Bendahara") && e.push("bendahara"),
    (a.level === "Pembina" || (a.roles || []).includes("Pembina")) && e.push("pembina"),
    e
  );
}
function It(a, e) {
  return (la(e.email) && la(e.email) === la(a.email)) ||
    (a.level === "PIC" && a.divisi && la(e.divisi) === la(a.divisi))
    ? !0
    : a.level === "Koordinator" && !Dr.slice(0, -1).includes(e.divisi);
}
var yn = (a, e) =>
  Ta(a).length > 0 || It(a, e) || (a.divisi && la(e.divisi) === la(a.divisi) && a.level !== "Volunteer");
function Ar(a, e) {
  let i = String(a.name || "")
    .split(".")
    .pop()
    .toLowerCase();
  if (!un[i]) throw Me(`${e}: format .${i} tidak didukung. Gunakan PDF, Word, Excel, atau PowerPoint.`);
  if (a.size > br)
    throw Me(`${e} lebih dari 10 MB. Kecilkan ukurannya atau simpan di Drive lalu tempel link-nya.`);
  return {
    file: a,
    mime: un[i],
    cleanName: String(a.name)
      .replace(/[\\/:*?"<>|]+/g, " ")
      .slice(0, 120),
  };
}
function et(a, e) {
  let i = {},
    t = 0;
  for (let n of Qa[e]) {
    let s = a.get(n.key);
    s &&
      typeof s == "object" &&
      typeof s.arrayBuffer == "function" &&
      s.size > 0 &&
      ((i[n.key] = Ar(s, n.label)), (t += s.size));
  }
  if (t > wr) throw Me("Total ukuran file lebih dari 25 MB.");
  return i;
}
var Ir = (a) => (/^\d{4}/.test(a || "") ? String(a).slice(0, 4) : di().slice(0, 4)),
  Sn = (a) =>
    String(a || "")
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 120);
async function Kr(a, e, i) {
  let t = ee.find((s) => la(s.name) === la(i)),
    n = t && (String(t.drive || "").match(/folders\/([A-Za-z0-9_-]+)/) || [])[1];
  return n || a.findOrCreateFolder(Sn(i || "Lainnya"), e.DRIVE_ROOT_FOLDER_ID || Be);
}
async function Pn(a, e, i, t, n) {
  let { google: s, env: u } = a,
    o = {};
  if (!Object.keys(t).length) return o;
  let r = (String(i.folder || "").match(/\/folders\/([A-Za-z0-9_-]{10,})/) || [])[1];
  if (!r) {
    let m = await Kr(s, u, i.divisi),
      l = i.kode || String(i.id || "").slice(0, 8),
      w = i.kodeProposal || i.kodeBiaya || "",
      y = w
        ? `${l} (${w}) \u2013 ${i.judul} (${i.divisi || "-"})`
        : `${l} \u2013 ${i.judul} (${i.divisi || "-"})`,
      d = await s.folderUnder(m, ["Pengajuan", me[e].folder, Ir(i.mulai || i.tanggal || i.dibuat), Sn(y)]);
    ((r = d.id), (o["Folder Drive"] = R.url(d.url)));
  }
  for (let m of Qa[e]) {
    let l = t[m.key];
    if (!l) continue;
    let w = `${n ? `Revisi ${n} \u2013 ` : ""}${m.prefix} \u2013 ${l.cleanName}`,
      y = new File([await l.file.arrayBuffer()], w, { type: l.mime });
    try {
      let d = await s.upload(y, r);
      o[m.linkProp] = R.url(d.url);
    } catch (d) {
      throw new he(502, `${m.label} gagal disimpan ke Google Drive. ${d.message}`);
    }
  }
  return o;
}
