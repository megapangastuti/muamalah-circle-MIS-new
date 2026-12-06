// ===== MCFITUR-28: Dokumen & link proyek — folder, lampiran file tugas, bagikan folder lewat link =====
function mc28S(v, n) { return String(v ?? "").trim().slice(0, n); }
function mc28E(s) { return String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]); }
function mc28Docs(c) {
  let L = [];
  c.drive && L.push({ id: "drive", jenis: "drive", title: "Folder Google Drive proyek", url: c.drive });
  for (let l of c.links || []) l && l.id && L.push({ ...l });
  for (let x of c.tasks || []) for (let l of x.links || []) l && l.id && L.push({ ...l, task: x.title || "" });
  return L;
}
function mc28Init(c) {
  Array.isArray(c.docFolders) || (c.docFolders = []);
  (c.docMap && typeof c.docMap === "object" && !Array.isArray(c.docMap)) || (c.docMap = {});
}
async function mc28Pj(a, e, t, r, c, b, d) {
  d === "POST" || r.bad("Metode tidak didukung");
  mc28Init(c);
  let k = await a.json().catch(() => ({})),
    cap = mcPjCan(c, t, r, "dokumen"),
    F = (id) => c.docFolders.find((f) => f.id === id),
    keys = new Set(mc28Docs(c).map((l) => l.id)),
    own = (key) => {
      if (cap) return !0;
      let l = mc28Docs(c).find((j) => j.id === key);
      return !!(l && l.byEmail && re(l.byEmail) === re(t.email));
    },
    op = String(k.op || "");
  if (op === "add") {
    cap || r.deny("Hanya ketua proyek / Koordinator, atau anggota dengan hak akses Dokumen, yang bisa membuat folder");
    let name = mc28S(k.name, 60);
    name || r.bad("Isi nama folder");
    c.docFolders.length >= 80 && r.bad("Maksimal 80 folder per proyek");
    c.docFolders.some((f) => f.name.toLowerCase() === name.toLowerCase()) && r.bad("Nama folder sudah dipakai");
    let f = { id: nt(), name, icon: mc28S(k.icon, 8) || "\u{1F4C1}", by: t.name, at: Ra() };
    c.docFolders.push(f);
    Array.isArray(k.keys) && k.keys.forEach((key) => keys.has(key) && own(key) && (c.docMap[key] = f.id));
    await b();
    return r.json({ ok: !0, folder: f, docFolders: c.docFolders, docMap: c.docMap });
  }
  if (op === "ren") {
    cap || r.deny("Hanya ketua proyek / Koordinator, atau anggota dengan hak akses Dokumen");
    let f = F(k.id) || r.bad("Folder tidak ditemukan"),
      name = mc28S(k.name, 60);
    name || r.bad("Isi nama folder");
    c.docFolders.some((x) => x !== f && x.name.toLowerCase() === name.toLowerCase()) && r.bad("Nama folder sudah dipakai");
    f.name = name;
    k.icon !== void 0 && (f.icon = mc28S(k.icon, 8) || "\u{1F4C1}");
  } else if (op === "del") {
    cap || r.deny("Hanya ketua proyek / Koordinator, atau anggota dengan hak akses Dokumen");
    let f = F(k.id) || r.bad("Folder tidak ditemukan");
    c.docFolders = c.docFolders.filter((x) => x !== f);
    for (let key of Object.keys(c.docMap)) c.docMap[key] === f.id && delete c.docMap[key];
    f.share?.token && (await e.MC_KV?.delete("pjdoc:" + f.share.token).catch(() => {}));
  } else if (op === "move") {
    let to = String(k.folder || "");
    to && !F(to) && r.bad("Folder tujuan tidak ditemukan");
    let L = (Array.isArray(k.keys) ? k.keys : []).map(String).filter((key) => keys.has(key)).slice(0, 300);
    L.length || r.bad("Pilih dokumen yang ingin dipindah");
    for (let key of L) own(key) || r.deny("Anda hanya bisa memindah dokumen yang Anda tambahkan sendiri");
    for (let key of L) to ? (c.docMap[key] = to) : delete c.docMap[key];
  } else if (op === "share") {
    cap || r.deny("Hanya ketua proyek / Koordinator, atau anggota dengan hak akses Dokumen, yang bisa membagikan folder");
    let f = k.id === "__all" ? (c.docAll ||= { id: "__all", name: "Semua dokumen" }) : F(k.id) || r.bad("Folder tidak ditemukan"),
      s = f.share || { on: !0, files: !0 };
    if (!s.token || k.reset) {
      s.token && (await e.MC_KV?.delete("pjdoc:" + s.token).catch(() => {}));
      s.token = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
      s.at = Ra();
      s.by = t.name;
    }
    k.on !== void 0 && (s.on = !!k.on);
    k.files !== void 0 && (s.files = !!k.files);
    f.share = s;
    await U(e, "pjdoc:" + s.token, { p: c.id, f: f.id });
    await b();
    return r.json({ ok: !0, share: s, docFolders: c.docFolders, docAll: c.docAll || null });
  } else r.bad("Perintah tidak dikenal");
  await b();
  return r.json({ ok: !0, docFolders: c.docFolders, docMap: c.docMap, docAll: c.docAll || null });
}
function mc28Dt(a, b) {
  return dt(a, b).replace("Tugas yang dibagikan", "Folder dokumen yang dibagikan").replace("hanya membuka tugas di bawah", "hanya membuka folder di bawah");
}
async function mc28Page(a, e, g, n) {
  let P = n.split("/"),
    tok = P[2] || "",
    sub = P[3] || "",
    fid = P[4] || "",
    H = (html, st = 200) => new Response(html, { status: st, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } }),
    bad = (t1, t2, st = 404) => H(mc28Dt(t1, `<div class="card"><h1>${mc28E(t1)}</h1><p>${t2}</p></div>`), st),
    ref = /^[A-Za-z0-9]{8,40}$/.test(tok) ? await M(e, "pjdoc:" + tok, null) : null;
  if (!ref) return bad("Link tidak ditemukan", "Periksa kembali link yang Anda terima, atau minta link baru kepada panitia.");
  let c = await M(e, "proj:" + ref.p, null);
  if (!c) return bad("Proyek tidak ditemukan", "Proyek ini mungkin sudah dihapus.");
  mc28Init(c);
  let f = ref.f === "__all" ? c.docAll : c.docFolders.find((x) => x.id === ref.f);
  if (!f || !f.share || f.share.token !== tok) return bad("Link tidak berlaku", "Folder ini sudah dihapus atau link-nya sudah diganti. Minta link baru kepada panitia.", 410);
  if (f.share.on === !1) return bad("Link dimatikan", "Panitia sudah menutup akses link folder ini.", 410);
  let docs = mc28Docs(c).filter((l) => (ref.f === "__all" ? !0 : c.docMap[l.id] === f.id)),
    canF = f.share.files !== !1;
  if (sub === "f" || sub === "img") {
    let it = docs.find((l) => l.fid === fid),
      al = await M(e, "pjfiles:" + c.id, []);
    if (!it || !canF || !al.includes(fid)) return new Response("Tidak ditemukan", { status: 404 });
    if (!(await g.connected().catch(() => !1))) return Response.redirect(it.url, 302);
    let tk = await g.accessToken(),
      meta = await g.fileMeta(fid, "id,name,mimeType,thumbnailLink,size,webViewLink").catch(() => null);
    if (!meta) return Response.redirect(it.url, 302);
    if (sub === "img") {
      let resp = null;
      if (meta.thumbnailLink) {
        let y = await fetch(meta.thumbnailLink.replace(/=s\d+$/, "=s900"), { headers: { Authorization: "Bearer " + tk } });
        y.ok && (resp = y);
      }
      if (!resp && String(meta.mimeType).startsWith("image/") && Number(meta.size || 0) < 15e6) {
        let y = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fid)}?alt=media&supportsAllDrives=true`, { headers: { Authorization: "Bearer " + tk } });
        y.ok && (resp = y);
      }
      if (!resp) return new Response("Pratinjau tidak tersedia", { status: 404 });
      return new Response(resp.body, { headers: { "Content-Type": resp.headers.get("Content-Type") || "image/jpeg", "Cache-Control": "private, max-age=3600" } });
    }
    if (/^application\/vnd\.google-apps/.test(meta.mimeType || "") || Number(meta.size || 0) > 100 * 1024 * 1024)
      return Response.redirect(meta.webViewLink || it.url, 302);
    let y = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fid)}?alt=media&supportsAllDrives=true`, { headers: { Authorization: "Bearer " + tk } });
    if (!y.ok) return Response.redirect(meta.webViewLink || it.url, 302);
    let dl = new URL(a.url).searchParams.get("dl") === "1";
    return new Response(y.body, {
      headers: {
        "Content-Type": meta.mimeType || "application/octet-stream",
        "Content-Disposition": `${dl ? "attachment" : "inline"}; filename*=UTF-8''${encodeURIComponent(meta.name || "file")}`,
        "Cache-Control": "private, max-age=600",
        "X-Robots-Tag": "noindex",
      },
    });
  }
  let J = { desain: "\u{1F3A8}", proposal: "\u{1F4C4}", rundown: "\u{1F5D3}️", materi: "\u{1F4DA}", konten: "\u{1F4E2}", foto: "\u{1F4F8}", laporan: "\u{1F4DD}", keuangan: "\u{1F4B0}", drive: "\u{1F4C1}", lain: "\u{1F517}" },
    host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } },
    base = "/berkas/" + tok,
    img = (l) => !!(canF && l.fid && (/^image\//.test(l.mime || "") || /\.(png|jpe?g|gif|webp|heic)$/i.test(l.title || ""))),
    rows = docs
      .map((l) => {
        let open = canF && l.fid ? base + "/f/" + l.fid : l.url;
        return `<div class="mc28r">${img(l) ? `<a href="${mc28E(open)}" target="_blank" rel="noopener"><img class="mc28t" loading="lazy" src="${mc28E(base + "/img/" + l.fid)}" alt="" onerror="this.outerHTML='<span class=&quot;mc28i&quot;>${J[l.jenis] || "\u{1F517}"}</span>'"/></a>` : `<span class="mc28i">${J[l.jenis] || "\u{1F517}"}</span>`}<span class="mc28m"><b>${mc28E(l.title || l.url)}</b><small>${l.fid ? "File unggahan" : mc28E(host(l.url))}${l.task ? " \xB7 Tugas: " + mc28E(l.task) : ""}${l.at ? " \xB7 " + mc28E(String(l.at).slice(0, 10)) : ""}</small>${l.note ? `<small>${mc28E(l.note)}</small>` : ""}</span><span class="mc28b"><a class="mc28btn" href="${mc28E(open)}" target="_blank" rel="noopener">Buka</a>${canF && l.fid ? `<a class="mc28btn" href="${mc28E(base + "/f/" + l.fid + "?dl=1")}">Unduh</a>` : ""}</span></div>`;
      })
      .join("");
  let css = `<style>.mc28r{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}.mc28r:last-child{border-bottom:0}.mc28i{width:44px;height:44px;border-radius:12px;background:#eaf4ef;display:grid;place-items:center;font-size:20px}.mc28t{width:44px;height:44px;border-radius:12px;object-fit:cover;display:block}.mc28m{min-width:0}.mc28m b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mc28m small{display:block;color:var(--mut);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mc28b{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.mc28btn{background:var(--g);color:#fff!important;text-decoration:none;border-radius:9px;padding:6px 12px;font-weight:700;font-size:13px}.mc28btn+.mc28btn{background:#fff;color:var(--g)!important;border:1px solid var(--line)}</style>`;
  return H(
    mc28Dt(
      f.name + " \xB7 " + (c.name || "Proyek"),
      `${css}<div class="card"><div class="ctx">\u{1F91D} ${mc28E(c.name || "Proyek")}</div><h1>${mc28E(f.icon || "\u{1F4C1}")} ${mc28E(f.name)}</h1><div class="ctx">${docs.length} dokumen \xB7 dibagikan oleh panitia Muamalah Circle</div></div><div class="card">${rows || '<p class="ctx">Folder ini masih kosong.</p>'}</div>`,
    ),
  );
}
async function mc23PublicOpts(e) {
  let ps = (await Fr(e).catch(() => []))
    .filter((p) => mc23Open(p) && mc24Pub(p) && (p.recruit === void 0 ? !0 : !!p.recruit))
    .map((p) => ({ id: p.id, name: p.name, divs: (Array.isArray(p.divs) ? p.divs : []).slice(0, 40) }));
  return new Response(JSON.stringify({ ok: !0, mcDivs: await mc23Divs(e), programs: ps }), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}
var mc31JoinFails = new WeakMap();
function mc31JoinResult(c) {
  let jf = mc31JoinFails.get(c);
  mc31JoinFails.delete(c);
  return jf && jf.failed && jf.failed.length
    ? { ok: !0, item: c, warnings: ["Keputusan pendaftaran sudah tersimpan, tetapi relawan belum berhasil ditambahkan ke sebagian proyek karena penyimpanan sedang sibuk atau penuh. Tambahkan secara manual lewat menu Tim pada proyek tersebut."], joinFailed: jf.failed }
    : { ok: !0, item: c };
}
async function mc23JoinProj(e, c, ok) {
  let failed = [];
  if (!ok || c.as !== "relawan" || !Array.isArray(c.programs)) return { failed };
  for (let pg of c.programs) {
    try {
      let p = await mc31MS(e, "proj:" + pg.id, null);
      if (!p || p.deletedAt || !mc24Pub(p)) continue;
      p.members = p.members || [];
      let em = String(c.email || "").trim().toLowerCase(),
        ex = p.members.find((m) => String(m.email || "").toLowerCase() === em);
      ex
        ? pg.divisi && (ex.pdiv = String(pg.divisi).slice(0, 60))
        : p.members.push({ email: em, name: c.name, role: "Relawan", divisi: "Volunteer", pdiv: String(pg.divisi || "").slice(0, 60), via: "pendaftaran" });
      await U(e, "proj:" + p.id, p);
    } catch (x) {
      x && x.kvFail && failed.push(String(pg.id || "").slice(0, 40));
    }
  }
  return { failed };
}
async function mc23Api(a, e, t, o, w, isK) {
  let [, d] = w,
    J1 = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { "Content-Type": "application/json; charset=utf-8" } });
  if (d === "divs") {
    if (a.method === "GET") return J1({ divs: await mc23Divs(e), isK });
    if (a.method === "PUT") {
      if (!isK) return J1({ error: "Daftar divisi diatur Koordinator" }, 403);
      let b = await a.json().catch(() => ({})),
        L = [];
      for (let x of Array.isArray(b.divs) ? b.divs : []) {
        let n = String(x || "").trim().slice(0, 60);
        n && !L.some((z) => z.toLowerCase() === n.toLowerCase()) && L.push(n);
      }
      if (!L.length) return J1({ error: "Minimal satu divisi" }, 400);
      return (await U(e, "mc23_divs", L.slice(0, 30)), J1({ ok: !0, divs: L.slice(0, 30) }));
    }
  }
  if (d === "pengisi" && a.method === "GET") {
    let get = async (ds) => {
      try {
        let { results: R } = await o.query(ds, { all: !0 });
        return R.map(J)
          .filter((p) => p.title && p.props.Status !== "Tidak Aktif")
          .map((p) => String(p.title).trim())
          .sort((x, y) => x.localeCompare(y));
      } catch {
        return [];
      }
    };
    let [pemateri, host] = await Promise.all([get("42a66c05-68f8-8167-8c3d-000be2bc1dc1"), get("42a66c05-68f8-81a4-a795-000bcb7a078b")]);
    return J1({ pemateri, host });
  }
  return J1({ error: "Alamat tidak ditemukan" }, 404);
}
function mc23Gate(g) {
  let o = {};
  for (let k of ["kegiatan"])
    o[k] = (Array.isArray(g[k]) ? g[k] : []).map(String).filter((x) => ["Koordinator", "PIC", "Staff", "Volunteer", "Pembina", "Bendahara"].includes(x));
  return o;
}
