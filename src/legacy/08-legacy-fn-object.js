var fn = {
    proposal: {
      nama: "Proposal",
      obj: "proposal",
      laporan: "Setelah kegiatan selesai, kirim LPJ lewat website (menu Pengajuan \u2192 Ajukan LPJ).",
    },
    lpj: { nama: "LPJ", obj: "LPJ" },
    biaya: {
      nama: "Pengajuan pembiayaan",
      obj: "pengajuan pembiayaan",
      laporan:
        "Setelah barang atau layanan dibeli, kirim bukti pembiayaan lewat website (menu Pengajuan \u2192 Kirim bukti pembiayaan).",
    },
    bukti: { nama: "Bukti pembiayaan", obj: "bukti pembiayaan" },
  },
  _r = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ],
  Er = (a) =>
    va(a || "") ? `${Number(a.slice(8, 10))} ${_r[Number(a.slice(5, 7)) - 1]} ${a.slice(0, 4)}` : "";
function $r(a) {
  return a.kind === "proposal" && a.anggaran?.danaDiajukan != null
    ? ["Dana diajukan", aa(a.anggaran.danaDiajukan)]
    : a.kind === "biaya" && a.total != null
      ? ["Total biaya", aa(a.total)]
      : a.kind === "bukti" && a.total != null
        ? ["Total realisasi", aa(a.total)]
        : a.kind === "lpj" && a.keuangan?.pengeluaran != null
          ? ["Total pengeluaran", aa(a.keuangan.pengeluaran)]
          : null;
}
var Or = (a) => (a.length < 2 ? a[0] || "" : a.slice(0, -1).join(", ") + " dan " + a[a.length - 1]);
function ui(a, e, i) {
  let t = i.item,
    n = fn[t.kind] || fn.proposal,
    s = t.kode || "",
    u = `${a}/#/pengajuan/${t.kind}?open=${String(t.id).replace(/-/g, "")}`,
    o = [
      ["Kode", s],
      ["Judul", t.judul],
      ["Divisi", t.divisi || "-"],
    ];
  (t.kodeProposal && o.push(["Untuk proposal", t.kodeProposal]),
    t.kodeBiaya && o.push(["Untuk pembiayaan", t.kodeBiaya]));
  let r = [...o, ["Pengaju", t.pengaju], $r(t)].filter(Boolean),
    m = ["Status sekarang", t.status],
    l = [],
    w = (d) => {
      we(t.email) &&
        l.push({
          to: t.email,
          greet: t.pengaju || "Bapak/Ibu",
          rows: [...o, m],
          cta: ["Lihat status pengajuan", u],
          why: `Anda menerima email ini karena tercatat sebagai pengaju ${s}.`,
          ...d,
        });
    },
    y = (d, g) => {
      let c = de.find((b) => b.key === d);
      (e[d] || []).forEach((b) =>
        l.push({
          to: b,
          greet: c.label,
          rows: [...r, m],
          cta: ["Buka pengajuan", u],
          why: `Anda menerima email ini sebagai pemeriksa tahap ${c.label}.`,
          ...g,
        }),
      );
    };
  if (i.type === "baru")
    (w({
      subject: `${n.nama} diterima`,
      heading: `${n.nama} Anda sudah masuk`,
      intro: `Terima kasih. ${n.nama} berikut sudah tercatat dan sekarang menunggu pemeriksaan Koordinator. Anda akan menerima email setiap kali statusnya berubah.`,
    }),
      y("koordinator", {
        subject: `${n.nama} baru menunggu pemeriksaan Anda`,
        heading: `Ada ${n.obj} baru untuk diperiksa`,
        intro: `${t.pengaju || "Seorang pengaju"} mengirim ${n.obj} baru. Sebagai Koordinator, Anda memeriksa tahap pertama.`,
      }));
  else if (i.type === "keputusan") {
    let d = de.findIndex((f) => f.key === i.stage),
      g = de[d],
      c = de[d + 1],
      b = i.catatan ? { label: `Catatan ${g.label}`, text: i.catatan } : null;
    if (i.decision === "Disetujui") {
      let f = !!me[t.kind].cair;
      (w(
        c
          ? {
              subject: `Disetujui ${g.label}, lanjut ke ${c.label}`,
              heading: `Lolos tahap ${g.label}`,
              intro: `${n.nama} Anda sudah disetujui ${g.label} dan sekarang diperiksa ${c.label}.`,
              note: b,
            }
          : {
              subject: f
                ? "Disetujui semua tahap, menunggu pencairan dana"
                : `${n.nama} disetujui semua tahap`,
              heading: "Disetujui semua tahap",
              intro: f
                ? `Alhamdulillah, ${n.obj} Anda sudah disetujui Koordinator, Bendahara, dan Pembina. Bendahara akan mentransfer dana, dan Anda akan mendapat email saat dana dicairkan.`
                : `Alhamdulillah, ${n.obj} Anda sudah disetujui Koordinator, Bendahara, dan Pembina dan dinyatakan diterima.`,
              note: b,
            },
      ),
        c &&
          y(c.key, {
            subject: `Giliran Anda memeriksa: ${t.judul}`,
            heading: `${n.nama} menunggu keputusan ${c.label}`,
            intro: `${n.nama} ini sudah disetujui ${Or(de.slice(0, d + 1).map((k) => k.label))}. Sekarang giliran ${c.label} memeriksa.`,
            note: b,
          }),
        !c &&
          f &&
          y("bendahara", {
            subject: `Siap dicairkan: ${t.judul}`,
            heading: "Dana siap dicairkan",
            intro: `${n.nama} ini sudah disetujui semua tahap. Setelah dana ditransfer, tandai di website (menu Pengajuan, buka pengajuan ini, tombol Tandai sudah dicairkan).`,
            note: b,
          }));
    } else if (i.decision === "Revisi" || i.decision === "Ditolak") {
      let f = i.decision === "Revisi";
      (w({
        subject: f ? `Perlu revisi dari ${g.label}` : `Ditolak oleh ${g.label}`,
        tone: "warn",
        heading: f ? `${n.nama} Anda perlu direvisi` : `${n.nama} Anda ditolak`,
        intro: f
          ? `${g.label} meminta revisi. Pemeriksaan berhenti di tahap ini sampai revisi dikirim.`
          : `${g.label} menolak ${n.obj} ini. Bila ingin diajukan lagi, kirim perbaikannya sebagai revisi; pemeriksaan akan berlanjut dari tahap ${g.label}.`,
        note: b && { ...b, warn: !0 },
        after: `Cara mengirim revisi: buka website, menu Pengajuan, pilih ${s}, klik "Perbaiki & kirim revisi", tulis apa yang diperbaiki, lalu unggah file perbaikannya.`,
      }),
        de
          .slice(0, d)
          .forEach((k) =>
            y(k.key, {
              subject: `${f ? "Diminta revisi" : "Ditolak"} oleh ${g.label}: ${t.judul}`,
              tone: "warn",
              heading: `${n.nama} ${f ? "diminta revisi" : "ditolak"} di tahap ${g.label}`,
              intro: `${n.nama} yang sudah Anda setujui ${f ? "diminta revisi" : "ditolak"} oleh ${g.label}. Email ini hanya pemberitahuan; belum ada yang perlu Anda lakukan.`,
              note: b && { ...b, warn: !0 },
            }),
          ));
    } else
      i.decision === "Menunggu" &&
        i.sebelumnya &&
        i.sebelumnya !== "Menunggu" &&
        w({
          subject: `Keputusan ${g.label} dibatalkan`,
          heading: `Keputusan ${g.label} dibatalkan`,
          intro: `${g.label} membatalkan keputusan sebelumnya ("${i.sebelumnya}"). ${n.nama} Anda kembali menunggu keputusan ${g.label}.`,
        });
  } else if (i.type === "revisi") {
    let d = de.find((c) => t.approvals[c.key].status !== "Disetujui"),
      g = i.catatan ? { label: "Yang diperbaiki", text: i.catatan } : null;
    d &&
      (w({
        subject: `Revisi diterima, diperiksa ulang oleh ${d.label}`,
        heading: "Revisi sudah masuk",
        intro: `Revisi dari ${i.by} sudah diterima. ${d.label} akan memeriksa ulang.`,
        note: g,
      }),
      y(d.key, {
        subject: `Revisi masuk, mohon diperiksa ulang: ${t.judul}`,
        heading: "Revisi masuk",
        intro: `${i.by} sudah mengirim revisi untuk ${n.obj} ini. Pemeriksaan dilanjutkan dari tahap ${d.label}.`,
        note: g,
      }));
  } else
    i.type === "cair"
      ? w({
          subject: "Dana sudah dicairkan",
          heading: "Dana sudah dicairkan",
          intro: `Bendahara sudah mentransfer dana untuk ${n.obj} ini.`,
          rows: [...o, ["Nominal", aa(t.cair.nominal)], ["Tanggal transfer", Er(t.cair.tanggal)]],
          note: i.catatan ? { label: "Catatan Bendahara", text: i.catatan } : null,
          after: n.laporan,
        })
      : i.type === "batalCair" &&
        w({
          subject: "Pencairan dana dibatalkan",
          tone: "warn",
          heading: "Pencairan dana dibatalkan",
          intro: `Bendahara membatalkan tanda pencairan dana untuk ${n.obj} ini. Bila ada pertanyaan, hubungi Bendahara.`,
        });
  return l.map((d) => ({ ...ea(a, { ...d, code: s }), ref: { id: t.id, kind: t.kind } }));
}
async function _n(a, e) {
  let { notion: i, google: t, env: n, origin: s } = a;
  if (!a.events.length || !(await t.connected().catch(() => !1))) return;
  let u = a.events.flatMap((m) => ui(s, e, m)),
    o = await Ze(t, n, u),
    r = new Map();
  for (let m of o.failed) {
    let l = m.ref?.id;
    l &&
      (r.has(l) || r.set(l, { ref: m.ref, lines: [] }),
      r.get(l).lines.push(`email ke ${m.to} gagal (${m.error})`));
  }
  for (let { ref: m, lines: l } of r.values())
    try {
      let w = await i.getPage(m.id),
        y = _e(m.kind, w);
      await i.call("PATCH", `/pages/${m.id}`, {
        properties: {
          Riwayat: R.text(Ge(y.riwayat, `Sistem: notifikasi ${[...new Set(l)].slice(0, 4).join("; ")}.`)),
        },
      });
    } catch {}
}
var Lr = "https://accounts.google.com/o/oauth2/v2/auth",
  En = "https://oauth2.googleapis.com/token",
  $n = "openid email profile",
  On = [
    "openid",
    "email",
    "profile",
    "https://www.googleapis.com/auth/drive",
    "https://www.googleapis.com/auth/calendar.events",
    "https://www.googleapis.com/auth/calendar.readonly",
    "https://www.googleapis.com/auth/gmail.send",
  ].join(" ");
function pi(a, e, { state: i, scope: t, offline: n }) {
  let s = new URLSearchParams({
    client_id: a.GOOGLE_CLIENT_ID || "",
    redirect_uri: e + "/auth/callback",
    response_type: "code",
    scope: t,
    state: i,
    include_granted_scopes: "true",
  });
  return (
    n ? (s.set("access_type", "offline"), s.set("prompt", "consent")) : s.set("prompt", "select_account"),
    Lr + "?" + s.toString()
  );
}
async function xn(a, e, i) {
  let t = await fetch(En, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: i,
        client_id: a.GOOGLE_CLIENT_ID,
        client_secret: a.GOOGLE_CLIENT_SECRET,
        redirect_uri: e + "/auth/callback",
        grant_type: "authorization_code",
      }),
    }),
    n = await t.json();
  if (!t.ok) throw new Error("Google menolak login: " + (n.error_description || n.error));
  return n;
}
async function Ln(a) {
  let e = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: "Bearer " + a },
  });
  if (!e.ok) throw new Error("Gagal membaca profil Google");
  return e.json();
}
function ka(a) {
  let e = "";
  for (let i = 0; i < a.length; i += 32768) e += String.fromCharCode.apply(null, a.subarray(i, i + 32768));
  return btoa(e);
}
function Da(a) {
  let e = null,
    i = 0;
  async function t() {
    if (e && Date.now() < i - 6e4) return e;
    if (!a.MC_KV) throw new Error("KV 'MC_KV' belum dipasang di Cloudflare (lihat Panduan langkah 5)");
    let o = await a.MC_KV.get("google_refresh_token");
    if (!o)
      throw new Error(
        "Akun Google Komunitas belum dihubungkan. Koordinator: buka menu Pengaturan \u2192 Hubungkan Google.",
      );
    let r = await fetch(En, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: a.GOOGLE_CLIENT_ID,
          client_secret: a.GOOGLE_CLIENT_SECRET,
          refresh_token: o,
          grant_type: "refresh_token",
        }),
      }),
      m = await r.json();
    if (!r.ok)
      throw new Error(
        "Koneksi Google Komunitas kedaluwarsa. Koordinator: hubungkan ulang di menu Pengaturan. (" +
          (m.error || "") +
          ")",
      );
    return ((e = m.access_token), (i = Date.now() + (m.expires_in || 3600) * 1e3), e);
  }
  async function n(o, r = {}) {
    let m = await t(),
      l = await fetch(o, { ...r, headers: { Authorization: "Bearer " + m, ...(r.headers || {}) } });
    if (!l.ok) {
      let y = await l.text(),
        d = y;
      try {
        d = JSON.parse(y).error?.message || y;
      } catch {}
      /* MCFITUR-37: HTTP status attached for callers (Ze); the message text is unchanged */
      let er = new Error("Google: " + d);
      try {
        let reasons = JSON.parse(y).error?.errors;
        if (Array.isArray(reasons) && reasons.length && reasons.every((v) => ["domainPolicy", "dailyLimitExceeded", "userRateLimitExceeded", "rateLimitExceeded"].includes(v?.reason))) er.googleReasons = reasons.map((v) => v.reason);
      } catch {}
      throw ((er.status = l.status), er);
    }
    return (l.headers.get("content-type") || "").includes("json") ? l.json() : l.text();
  }
  let s = () => a.DRIVE_ROOT_FOLDER_ID || Be;
  async function u(o, r) {
    let m = `folder:${r}:${o}`,
      l = a.MC_KV ? await a.MC_KV.get(m) : null;
    if (l) return l;
    let y = `name='${o.replace(/'/g, "\\'")}' and '${r}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`,
      g = (
        await n(
          "https://www.googleapis.com/drive/v3/files?" +
            new URLSearchParams({
              q: y,
              fields: "files(id,name)",
              supportsAllDrives: "true",
              includeItemsFromAllDrives: "true",
            }),
        )
      ).files?.[0]?.id;
    return (
      g ||
        (g = (
          await n("https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&fields=id", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: o, mimeType: "application/vnd.google-apps.folder", parents: [r] }),
          })
        ).id),
      a.MC_KV && (await a.MC_KV.put(m, g, { expirationTtl: 60 * 60 * 24 * 30 })),
      g
    );
  }
  return {
    token: t,
    accessToken: t,
    async connected() {
      if (!a.MC_KV) return !1;
      if (e && Date.now() < i - 6e4) return !0;
      let o = (globalThis.__mcGConn ||= { v: null, at: 0 });
      return (
        (o.v !== null && Date.now() - o.at < 3e5) ||
          ((o.v = !!(await a.MC_KV.get("google_refresh_token"))), (o.at = Date.now())),
        o.v
      );
    },
    async folderPath(o) {
      let r = await u("Website MIS", s());
      for (let m of o) r = await u(String(m).slice(0, 120), r);
      return { id: r, url: `https://drive.google.com/drive/folders/${r}` };
    },
    async driveSearch(o) {
      return n(
        `https://www.googleapis.com/drive/v3/files?${new URLSearchParams({ q: o, fields: "files(id,name,modifiedTime)", pageSize: "10", orderBy: "modifiedTime desc", supportsAllDrives: "true", includeItemsFromAllDrives: "true" })}`,
      );
    },
    async forms(o) {
      return n("https://forms.googleapis.com/v1/" + o);
    },
    async exportCsv(o) {
      let r = await t(),
        m = await fetch(
          `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(o)}/export?mimeType=text/csv`,
          { headers: { Authorization: "Bearer " + r } },
        );
      if (!m.ok) throw new Error("Spreadsheet tidak bisa dibaca (" + m.status + ")");
      return m.text();
    },
    async uploadSheet(o, r, m) {
      let l = await t(),
        w = "mcb" + crypto.randomUUID().replace(/-/g, ""),
        y = JSON.stringify({ name: o, mimeType: "application/vnd.google-apps.spreadsheet", parents: [m] }),
        d = `--${w}\r
Content-Type: application/json; charset=UTF-8\r
\r
${y}\r
--${w}\r
Content-Type: text/csv; charset=UTF-8\r
\r
${r}\r
--${w}--`,
        g = await fetch(
          "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink",
          {
            method: "POST",
            headers: { Authorization: "Bearer " + l, "Content-Type": "multipart/related; boundary=" + w },
            body: d,
          },
        );
      if (!g.ok) throw new Error("Drive menolak cadangan: " + (await g.text()).slice(0, 200));
      return g.json().catch(() => ({}));
    },
    async upload(o, r) {
      let m = await t(),
        l = await fetch(
          "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true&fields=id,name,webViewLink",
          {
            method: "POST",
            headers: {
              Authorization: "Bearer " + m,
              "Content-Type": "application/json; charset=UTF-8",
              "X-Upload-Content-Type": o.type || "application/octet-stream",
            },
            body: JSON.stringify({ name: o.name, parents: [r] }),
          },
        );
      if (!l.ok) throw new Error("Google Drive menolak unggahan: " + (await l.text()));
      let w = l.headers.get("Location"),
        y = await fetch(w, {
          method: "PUT",
          headers: { "Content-Type": o.type || "application/octet-stream" },
          body: await o.arrayBuffer(),
        });
      if (!y.ok) throw new Error("Unggah ke Drive gagal: " + (await y.text()));
      let d = await y.json();
      return { id: d.id, name: d.name, url: d.webViewLink || `https://drive.google.com/file/d/${d.id}/view` };
    },
    async fileMeta(o, r = "id,name,parents,mimeType") {
      return n(
        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(o)}?fields=${r}&supportsAllDrives=true`,
      );
    },
    async listFolder(o) {
      return n(
        "https://www.googleapis.com/drive/v3/files?" +
          new URLSearchParams({
            q: `'${o}' in parents and trashed=false`,
            fields:
              "files(id,name,mimeType,webViewLink,modifiedTime,iconLink,ownedByMe,shortcutDetails(targetId,targetMimeType),owners(displayName))",
            orderBy: "folder,name",
            pageSize: "200",
            supportsAllDrives: "true",
            includeItemsFromAllDrives: "true",
          }),
      );
    },
    findOrCreateFolder: u,
    rootFolder: s,
    async folderUnder(o, r) {
      let m = o;
      for (let l of r)
        m = await u(
          String(l)
            .replace(/[\\/:*?"<>|]+/g, " ")
            .trim()
            .slice(0, 120) || "-",
          m,
        );
      return { id: m, url: `https://drive.google.com/drive/folders/${m}` };
    },
    async createFile(o, r, m) {
      let l = {
        doc: "application/vnd.google-apps.document",
        sheet: "application/vnd.google-apps.spreadsheet",
        slide: "application/vnd.google-apps.presentation",
        form: "application/vnd.google-apps.form",
        folder: "application/vnd.google-apps.folder",
      }[r];
      if (!l) throw new Error("Jenis file tidak dikenal");
      let w = await n(
        "https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&fields=id,name,webViewLink,mimeType",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: String(o).slice(0, 200), mimeType: l, parents: [m] }),
        },
      );
      return { id: w.id, name: w.name, url: w.webViewLink, mimeType: w.mimeType };
    },
    async sendMailBatch(o, r) {
      let m = await t(),
        l = "mcbatch" + crypto.randomUUID().replace(/-/g, ""),
        w = o.map((c, b) =>
          [
            `--${l}`,
            "Content-Type: application/http",
            `Content-ID: <m${b}>`,
            "",
            "POST /gmail/v1/users/me/messages/send",
            "Content-Type: application/json",
            "",
            JSON.stringify({ raw: this.rawMail({ ...c, fromEmail: r }) }),
          ].join(`\r
`),
        ),
        y = await fetch("https://www.googleapis.com/batch/gmail/v1", {
          method: "POST",
          headers: { Authorization: "Bearer " + m, "Content-Type": "multipart/mixed; boundary=" + l },
          body:
            w.join(`\r
`) +
            `\r
--${l}--`,
        });
      if (!y.ok) {
        let er = new Error("Gmail batch " + y.status);
        er.status = y.status;
        try {
          let reasons = (await y.json()).error?.errors;
          if (Array.isArray(reasons) && reasons.length && reasons.every((v) => ["domainPolicy", "dailyLimitExceeded", "userRateLimitExceeded", "rateLimitExceeded"].includes(v?.reason))) er.googleReasons = reasons.map((v) => v.reason);
        } catch {}
        throw er;
      }
      let d = await y.text(),
        g = o.map(() => !1);
      for (let c of d.matchAll(/Content-ID:\s*<response-m(\d+)>[\s\S]*?HTTP\/1\.1 (\d{3})/gi))
        g[Number(c[1])] = c[2].startsWith("2");
      return (
        /Content-ID/i.test(d) ||
          [...d.matchAll(/HTTP\/1\.1 (\d{3})/g)]
            .map((b) => b[1])
            .forEach((b, f) => (g[f] = b.startsWith("2"))),
        g
      );
    },
    rawMail({ to: o, subject: r, html: m, text: l, fromName: w = "Muamalah Circle", fromEmail: y }) {
      let d = (b) => "=?UTF-8?B?" + ka(new TextEncoder().encode(b)) + "?=",
        g = "mc" + crypto.randomUUID().replace(/-/g, ""),
        c = [
          ...(y ? [`From: ${d(w)} <${y}>`] : []),
          `To: ${o}`,
          ...(y ? [`Reply-To: ${y}`, `List-Unsubscribe: <mailto:${y}?subject=Berhenti%20notifikasi>`] : []),
          `Subject: ${d(r)}`,
          "MIME-Version: 1.0",
          `Content-Type: multipart/alternative; boundary="${g}"`,
          "",
          `--${g}`,
          "Content-Type: text/plain; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(
            new TextEncoder().encode(
              l ||
                String(m || "")
                  .replace(/<style[\s\S]*?<\/style>/gi, "")
                  .replace(
                    /<br\s*\/?>/gi,
                    `
`,
                  )
                  .replace(
                    /<\/(p|div|tr|h\d)>/gi,
                    `
`,
                  )
                  .replace(/<[^>]+>/g, "")
                  .replace(/&nbsp;/g, " ")
                  .replace(
                    /\n{3,}/g,
                    `

`,
                  )
                  .trim(),
            ),
          ),
          `--${g}`,
          "Content-Type: text/html; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(new TextEncoder().encode(m || "")),
          `--${g}--`,
        ].join(`\r
`);
      return ka(new TextEncoder().encode(c)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    },
    async sendMail({ to: o, subject: r, html: m, text: l, fromName: w = "Muamalah Circle", fromEmail: y }) {
      let d = (f) => "=?UTF-8?B?" + ka(new TextEncoder().encode(f)) + "?=",
        g = "mc" + crypto.randomUUID().replace(/-/g, ""),
        c = [
          ...(y ? [`From: ${d(w)} <${y}>`] : []),
          `To: ${o}`,
          ...(y ? [`Reply-To: ${y}`, `List-Unsubscribe: <mailto:${y}?subject=Berhenti%20notifikasi>`] : []),
          `Subject: ${d(r)}`,
          "MIME-Version: 1.0",
          `Content-Type: multipart/alternative; boundary="${g}"`,
          "",
          `--${g}`,
          "Content-Type: text/plain; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(
            new TextEncoder().encode(
              l ||
                String(m || "")
                  .replace(/<style[\s\S]*?<\/style>/gi, "")
                  .replace(
                    /<br\s*\/?>/gi,
                    `
`,
                  )
                  .replace(
                    /<\/(p|div|tr|h\d)>/gi,
                    `
`,
                  )
                  .replace(/<[^>]+>/g, "")
                  .replace(/&nbsp;/g, " ")
                  .replace(
                    /\n{3,}/g,
                    `

`,
                  )
                  .trim(),
            ),
          ),
          `--${g}`,
          "Content-Type: text/html; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(new TextEncoder().encode(m || "")),
          `--${g}--`,
        ].join(`\r
`),
        b = ka(new TextEncoder().encode(c)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      return n("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ raw: b }),
      });
    },
    calendarId: () => a.GOOGLE_CALENDAR_ID || "primary",
    async calendarList() {
      return (
        (await n("https://www.googleapis.com/calendar/v3/users/me/calendarList?maxResults=100")).items || []
      ).map((r) => ({
        id: r.id,
        summary: r.summaryOverride || r.summary || r.id,
        primary: !!r.primary,
        role: r.accessRole,
        color: r.backgroundColor || null,
      }));
    },
    async getEvent(o, r) {
      return n(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(o || this.calendarId())}/events/${encodeURIComponent(r)}`,
      );
    },
    async updateEvent(
      o,
      r,
      {
        title: m,
        description: l,
        location: w,
        startISO: y,
        endISO: d,
        allDay: g,
        startDate: c,
        endDate: b,
        attendees: f,
      },
    ) {
      let k = {};
      return (
        m !== void 0 && (k.summary = m),
        l !== void 0 && (k.description = l),
        w !== void 0 && (k.location = w),
        g
          ? ((k.start = { date: c, dateTime: null }), (k.end = { date: b || c, dateTime: null }))
          : y &&
            ((k.start = { dateTime: y, timeZone: sa, date: null }),
            (k.end = { dateTime: d, timeZone: sa, date: null })),
        f && (k.attendees = f.map((h) => ({ email: h }))),
        n(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(o || this.calendarId())}/events/${encodeURIComponent(r)}?sendUpdates=${(await mc30Off(a)) ? "none" : "all"}`,
          { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(k) },
        )
      );
    },
    async deleteEvent(o, r) {
      let m = await t(),
        su = (await mc30Off(a)) ? "none" : "all",
        l = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(o || this.calendarId())}/events/${encodeURIComponent(r)}?sendUpdates=${su}`,
          { method: "DELETE", headers: { Authorization: "Bearer " + m } },
        );
      if (!l.ok && l.status !== 404 && l.status !== 410) {
        let w = await l.json().catch(() => ({}));
        throw new Error(w.error?.message || "Gagal menghapus jadwal (" + l.status + ")");
      }
      return !0;
    },
    async listEvents({ days: o = 30, max: r = 20, calendarId: m, past: l = 0, from: w, to: y } = {}) {
      let d = w ? new Date(w) : new Date(Date.now() - l * 864e5),
        g = y ? new Date(y) : new Date(d.getTime() + o * 864e5);
      return n(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(m || this.calendarId())}/events?` +
          new URLSearchParams({
            timeMin: d.toISOString(),
            timeMax: g.toISOString(),
            singleEvents: "true",
            orderBy: "startTime",
            maxResults: String(r),
            timeZone: sa,
          }),
      );
    },
    async createEvent({
      title: o,
      description: r,
      location: m,
      startISO: l,
      endISO: w,
      attendees: y,
      withMeet: d,
      calendarId: g,
      allDay: c,
      startDate: b,
      endDate: f,
    }) {
      let k = {
        summary: o,
        description: r,
        location: m,
        start: c ? { date: b } : { dateTime: l, timeZone: sa },
        end: c ? { date: f || b } : { dateTime: w, timeZone: sa },
        attendees: (y || []).map((h) => ({ email: h })),
        reminders: {
          useDefault: !1,
          overrides: [
            { method: "popup", minutes: 30 },
            { method: "email", minutes: 1440 },
          ],
        },
      };
      (await mc30Off(a)) && (k.reminders.overrides = k.reminders.overrides.filter((x) => x.method !== "email"));
      return (
        d &&
          (k.conferenceData = {
            createRequest: {
              requestId: crypto.randomUUID(),
              conferenceSolutionKey: { type: "hangoutsMeet" },
            },
          }),
        n(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(g || this.calendarId())}/events?sendUpdates=${(await mc30Off(a)) ? "none" : "all"}&conferenceDataVersion=1`,
          { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(k) },
        )
      );
    },
  };
}
function La(a) {
  return !!(a.ZOOM_ACCOUNT_ID && a.ZOOM_CLIENT_ID && a.ZOOM_CLIENT_SECRET);
}
async function mi(a) {
  let e = btoa(`${a.ZOOM_CLIENT_ID}:${a.ZOOM_CLIENT_SECRET}`),
    i = await fetch(
      `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${encodeURIComponent(a.ZOOM_ACCOUNT_ID)}`,
      { method: "POST", headers: { Authorization: "Basic " + e } },
    ),
    t = await i.json().catch(() => ({}));
  if (!i.ok) throw new Error("Zoom menolak kredensial: " + (t.reason || t.error || i.status));
  return t.access_token;
}
async function Mn(a, { topic: e, startLocal: i, duration: t, agenda: n }) {
  if (!La(a))
    throw new Error(
      "Zoom belum diatur. Koordinator: isi ZOOM_ACCOUNT_ID, ZOOM_CLIENT_ID, ZOOM_CLIENT_SECRET di Cloudflare.",
    );
  let s = await mi(a),
    u = a.ZOOM_USER || "me",
    o = await fetch(`https://api.zoom.us/v2/users/${encodeURIComponent(u)}/meetings`, {
      method: "POST",
      headers: { Authorization: "Bearer " + s, "Content-Type": "application/json" },
      body: JSON.stringify({
        topic: String(e).slice(0, 200),
        type: 2,
        start_time: i,
        timezone: sa,
        duration: Number(t) || 60,
        agenda: String(n || "").slice(0, 2e3),
        settings: { join_before_host: !1, waiting_room: !0, mute_upon_entry: !0, approval_type: 2 },
      }),
    }),
    r = await o.json().catch(() => ({}));
  if (!o.ok) throw new Error("Gagal membuat meeting Zoom: " + (r.message || o.status));
  return { id: r.id, join_url: r.join_url, password: r.password, start_url: r.start_url };
}
async function Nn(a, e) {
  if (!La(a) || !e) return !1;
  let i = await mi(a),
    t = await fetch(`https://api.zoom.us/v2/meetings/${encodeURIComponent(e)}?schedule_for_reminder=true`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + i },
    });
  if (!t.ok && t.status !== 404) throw new Error("Zoom: gagal membatalkan meeting (" + t.status + ")");
  return !0;
}
async function _t(a, e, { topic: i, startLocal: t, duration: n, agenda: s }) {
  if (!La(a) || !e) return !1;
  let u = await mi(a),
    o = { timezone: sa };
  (i && (o.topic = String(i).slice(0, 200)),
    t && (o.start_time = t),
    n && (o.duration = Number(n) || 60),
    s !== void 0 && (o.agenda = String(s || "").slice(0, 2e3)));
  let r = await fetch(`https://api.zoom.us/v2/meetings/${encodeURIComponent(e)}`, {
    method: "PATCH",
    headers: { Authorization: "Bearer " + u, "Content-Type": "application/json" },
    body: JSON.stringify(o),
  });
  if (!r.ok && r.status !== 204) throw new Error("Zoom: gagal mengubah jadwal (" + r.status + ")");
  return !0;
}
var Et = new TextEncoder();
function Rn(a) {
  let e = "",
    i = a instanceof Uint8Array ? a : new Uint8Array(a);
  for (let t = 0; t < i.length; t++) e += String.fromCharCode(i[t]);
  return btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function Bn(a) {
  let e = a.replace(/-/g, "+").replace(/_/g, "/"),
    i = atob(e + "===".slice((e.length + 3) % 4)),
    t = new Uint8Array(i.length);
  for (let n = 0; n < i.length; n++) t[n] = i.charCodeAt(n);
  return t;
}
async function Un(a) {
  if (!a || a.length < 16) throw new Error("SESSION_SECRET belum diisi (minimal 16 karakter)");
  return crypto.subtle.importKey("raw", Et.encode(a), { name: "HMAC", hash: "SHA-256" }, !1, [
    "sign",
    "verify",
  ]);
}
async function Vn(a, e) {
  let i = Rn(Et.encode(JSON.stringify(e))),
    t = await crypto.subtle.sign("HMAC", await Un(a), Et.encode(i));
  return i + "." + Rn(t);
}
async function Gn(a, e) {
  if (!e || !e.includes(".")) return null;
  let [i, t] = e.split(".");
  try {
    if (!(await crypto.subtle.verify("HMAC", await Un(a), Bn(t), Et.encode(i)))) return null;
    let s = JSON.parse(new TextDecoder().decode(Bn(i)));
    return s.exp && Date.now() > s.exp ? null : s;
  } catch {
    return null;
  }
}
function fi(a, e) {
  let i = a.headers.get("Cookie") || "";
  for (let t of i.split(/;\s*/)) {
    let n = t.indexOf("=");
    if (n > 0 && t.slice(0, n) === e) return decodeURIComponent(t.slice(n + 1));
  }
  return null;
}
function Ma(a, e, { maxAge: i = 60 * 60 * 12, secure: t = !0 } = {}) {
  return `${a}=${encodeURIComponent(e)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${i}${t ? "; Secure" : ""}`;
}
