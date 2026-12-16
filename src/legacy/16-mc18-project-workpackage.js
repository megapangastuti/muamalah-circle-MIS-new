/* MCFITUR-18 — Paket kerja proyek: Persiapan, Peserta & Presensi, Hari H, Penutupan, Sertifikat */
var MCX_W = ["x", "stage", "acara", "hadir", "tl", "lpj", "sertifikat", "template"];
var MCX_LISTS = {
  rundown: { cap: "persiapan", open: !0, max: 200, f: { time: "s8", dur: "n", title: "s200*", pic: "s120", note: "s500", sess: "s60", done: "b" } },
  budget: { cap: "persiapan", max: 300, f: { pos: "s160*", cat: "s30", qty: "n", unit: "s30", plan: "n", real: "n", proof: "u", note: "s300" } },
  speaker: { cap: "persiapan", max: 120, f: { name: "s120*", role: "s40", wa: "s30", email: "s120", topic: "s200", date: "s16", status: "s30", honor: "n", letter: "u", note: "s300" } },
  logistik: { cap: "persiapan", open: !0, max: 300, f: { item: "s160*", qty: "n", cat: "s40", pic: "s120", status: "s30", note: "s300" } },
  divisi: { cap: "harih", open: !0, max: 40, f: { name: "s80*", status: "s20", note: "s300" } },
  kendala: { cap: "harih", open: !0, max: 300, f: { text: "s500*", sev: "s20", status: "s20", div: "s80", note: "s300" } },
  arsip: { cap: "penutupan", max: 300, f: { title: "s200*", url: "u*", kind: "s20", sess: "s120", pub: "b" } },
  kudos: { cap: "penutupan", own: !0, max: 300, f: { to: "s120*", pts: "n", note: "s300" } },
};
function mcXCode(n) {
  let a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "", b = crypto.getRandomValues(new Uint8Array(n));
  for (let i = 0; i < n; i++) s += a[b[i] % a.length];
  return s;
}
function mcXUrl(v) {
  v = String(v || "").trim().slice(0, 600);
  if (!v) return "";
  /^https?:\/\//i.test(v) || (v = "https://" + v);
  return /^https?:\/\/[^\s<>"]+$/i.test(v) ? v : "";
}
function mcXClean(spec, k, r, partial) {
  let o = {};
  for (let [key, ty] of Object.entries(spec.f)) {
    if (partial && !(key in k)) continue;
    let v = k[key], req = ty.endsWith("*");
    if (ty[0] === "s") v = String(v ?? "").trim().slice(0, parseInt(ty.slice(1)) || 200);
    else if (ty[0] === "n") v = Math.max(0, Math.min(1e12, Number(v) || 0));
    else if (ty[0] === "b") v = !!v;
    else if (ty[0] === "u") {
      let raw = String(v ?? "").trim();
      v = mcXUrl(raw);
      raw && !v && r.bad("Link tidak valid");
    }
    req && !v && r.bad("Kolom wajib belum diisi");
    o[key] = v;
  }
  return o;
}
function mcXCap(c, t, r, cap) {
  return mcPjCan(c, t, r, cap);
}
function mcXView(c, t, r) {
  let x = c.x || {};
  return { ...x, cert: x.cert ? { ...x.cert, list: mcPjCan(c, t, r, "penutupan") ? x.cert.list : (x.cert.list || []).filter((z) => re(z.email) === re(t.email)) } : null };
}
async function mcXRegs(e, id, strict) {
  return (await (strict ? mc31MS : M)(e, "pjreg:" + id, [])) || [];
}
function mcXSess(c) {
  let L = (c.live || []).filter((s) => s.status !== "Dibatalkan").map((s) => ({ key: s.id, title: s.title || c.name, date: s.date || "", status: s.status }));
  return L.length ? L : [{ key: "utama", title: c.name, date: c.start || "", status: "Terjadwal" }];
}
function mcXSessNow(c) {
  let L = mcXSess(c), live = L.find((s) => s.status === "Live"), td = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
  return live || L.find((s) => String(s.date).slice(0, 10) === td) || L.find((s) => s.status === "Terjadwal") || L[L.length - 1];
}
// Sessions that are still relevant on the public event page: today/upcoming (WIB), live, undated, or the current one.
// mcXSessOpen falls back to the full list so a page never shows an empty schedule.
function mcXUpcoming(S, now) {
  let td = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
  return S.filter((s) => !s.date || String(s.date).slice(0, 10) >= td || s.status === "Live" || (now && s.key === now.key));
}
function mcXSessOpen(S, now) {
  let L = mcXUpcoming(S, now);
  return L.length ? L : S;
}
// Session <option>s for the attendance pickers. Public form: upcoming/current sessions only (mcXSessOpen). Committee
// (withPast, REC-02A D3): the same list first, then every past session under "Sesi sebelumnya", so retrospective
// attendance stays possible. Display only: the server keeps validating the session key and the caller's access.
function mcXSessOpts(S, now, withPast) {
  let H = mcXH, open = mcXSessOpen(S, now), past = withPast ? S.filter((s) => !open.includes(s)).sort((p, q) => String(q.date).localeCompare(String(p.date))) : [],
    opt = (s) => `<option value="${H(s.key)}"${s.key === now.key ? " selected" : ""}>${H(s.title)}${s.date ? " · " + mcXD(s.date) : ""}</option>`;
  return open.map(opt).join("") + (past.length ? `<optgroup label="Sesi sebelumnya">${past.map(opt).join("")}</optgroup>` : "");
}
function mcXWhen(s) {
  return mcXD(s.date) + (String(s.date).length > 10 ? ", " + mcXH(String(s.date).slice(11, 16)) + " WIB" : "");
}
// "Tanggal" row: upcoming sessions first; past sessions folded away so the page stays about this event.
function mcXSched(S, title, start) {
  let H = mcXH, dated = S.filter((x) => x.date);
  if (!dated.length) return start ? mcXD(start) : "—";
  let byDate = (p, q) => String(p.date).localeCompare(String(q.date)),
    open = mcXSessOpen(dated).slice().sort(byDate), past = dated.filter((x) => !open.includes(x)).sort(byDate).reverse(),
    line = (x) => `<div class="ses">${x.title !== title ? `<b>${H(x.title)}</b><br>` : ""}<span>${mcXWhen(x)}</span></div>`;
  return open.map(line).join("") + (past.length ? `<details class="past"><summary>Sesi sebelumnya (${past.length})</summary>${past.map(line).join("")}</details>` : "");
}
// Sessions on a ticket: attended ones (marked) and the ones still ahead; nothing when it would only repeat the event itself.
function mcXTixSess(S, rg, title) {
  let H = mcXH, hd = rg.hadir || {}, up = mcXUpcoming(S), L = S.filter((s) => hd[s.key] || up.includes(s)).sort((p, q) => String(p.date).localeCompare(String(q.date)));
  if (!L.length || (L.length === 1 && !hd[L[0].key] && !L[0].date && L[0].title === title)) return "";
  return `<div class="tses">${L.map((s) => `<div class="${hd[s.key] ? "on" : ""}"><span>${hd[s.key] ? "✅" : "\u{1F5D3}️"}</span><span>${s.title !== title || !s.date ? `<b>${H(s.title)}</b>` : ""}${s.date ? `${s.title !== title ? "<br>" : ""}<small>${mcXWhen(s)}</small>` : ""}${hd[s.key] ? ' <small class="mut">· sudah hadir</small>' : ""}</span></div>`).join("")}</div>`;
}
function mcXFind(regs, q) {
  q = String(q || "").trim();
  if (!q) return null;
  let ql = q.toLowerCase(), digits = q.replace(/\D/g, ""), m = q.match(/[?&]c=([A-Z0-9]{4,12})/i);
  m && (q = m[1]);
  return (
    regs.find((x) => x.code === q.toUpperCase()) ||
    (/@/.test(ql) ? regs.find((x) => re(x.email || "") === ql) : null) ||
    (digits.length >= 8 ? regs.find((x) => String(x.wa || "").replace(/\D/g, "").replace(/^62/, "0") === digits.replace(/^62/, "0")) : null)
  );
}
function mcXStats(c, regs) {
  let S = mcXSess(c), act = regs.filter((x) => x.status !== "Batal");
  return {
    terdaftar: regs.filter((x) => x.status === "Terdaftar").length,
    tunggu: regs.filter((x) => x.status === "Daftar tunggu").length,
    batal: regs.filter((x) => x.status === "Batal").length,
    walkin: regs.filter((x) => x.walkin).length,
    ikhwan: act.filter((x) => x.gender === "Ikhwan").length,
    akhwat: act.filter((x) => x.gender === "Akhwat").length,
    sesi: S.map((s) => ({ ...s, hadir: regs.filter((x) => x.hadir && x.hadir[s.key]).length })),
    hadirUnik: regs.filter((x) => x.hadir && Object.keys(x.hadir).length).length,
    kursi: mc52Seats(regs),
    tix: ((c.acara || {}).tix || []).map((k) => ({ id: k.id, name: k.name, quota: k.quota || 0, open: !!k.open, terdaftar: mc52Seats(regs, k.id), tunggu: mc52Seats(regs, k.id, "Daftar tunggu") })),
  };
}
async function mcXMark(e, c, regs, rg, sess, by) {
  rg.hadir = rg.hadir || {};
  let first = !rg.hadir[sess];
  first && (rg.hadir[sess] = { at: Ra(), by: by || "mandiri" });
  rg.status === "Daftar tunggu" && (rg.status = "Terdaftar");
  await U(e, "pjreg:" + c.id, regs);
  return first;
}
function mcXPromote(c, regs) {
  let cfg = c.acara || {}, q = Number(cfg.quota) || 0, moved = [];
  if (!q && !(cfg.tix || []).some((k) => k.quota)) return moved;
  for (let w of regs.filter((x) => x.status === "Daftar tunggu"))
    if (mc52Fits(cfg, regs, w.tix, w.qty || 1)) {
      w.status = "Terdaftar";
      w.promoted = Ra();
      moved.push(w);
    }
  return moved;
}
async function mcXMail(e, s, u, to, title, body, link, rows) {
  if (!to || !/@/.test(to) || !s) return;
  await ve({ env: e, google: s, origin: u }, [to], { title, body, link: link || "", rows, cta: "Buka halaman acara" }).catch(() => {});
}
function mcXCertNo(c, i) {
  let d = new Date(Date.now() + 7 * 36e5);
  return `${String(i + 1).padStart(3, "0")}/MC-SRT/${String(c.id).slice(-4).toUpperCase()}/${["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][d.getUTCMonth()]}/${d.getUTCFullYear()}`;
}
function mcXLpjOk(c) {
  return !!(c.x && c.x.lpj && c.x.lpj.status === "Diterima");
}
async function mcPjX(a, e, t, n, s, u, o, r, c, b, f) {
  let [, , w, y, z] = o,
    d = a.method,
    x = (c.x = c.x || {}),
    isLead = Nt(c, t, r.isK),
    can = (cap) => mcXCap(c, t, r, cap),
    body = d === "GET" || d === "DELETE" ? {} : await a.json().catch(() => ({})),
    out = (extra) => r.json({ ok: !0, x: mcXView(c, t, r), ...(extra || {}) }),
    leads = () => mcPjLeads(c, t).filter((m) => re(m) !== re(t.email)),
    chat = (text) => (c.chat = [...(c.chat || []), { id: nt(), at: Ra(), name: "Sistem", email: "", text }].slice(-300));
  if (w === "x") {
    let spec = MCX_LISTS[y];
    spec || r.bad("Bagian tidak dikenal");
    let L = (x[y] = x[y] || []);
    if (!z && d === "POST") {
      spec.own && !can(spec.cap) && r.deny("Hanya pemimpin proyek atau anggota dengan akses " + mcPjCapL(spec.cap));
      L.length >= spec.max && r.bad("Daftar sudah penuh (maks " + spec.max + " baris)");
      let it = { id: nt(), ...mcXClean(spec, body, r), by: t.name, byEmail: t.email, at: Ra() };
      if (y === "kendala") {
        it.status = it.status || "Terbuka";
        it.sev = it.sev || "Sedang";
      }
      if (y === "divisi") it.status = it.status || "Persiapan";
      L.push(it);
      if (y === "kendala") {
        chat(`\u{1F6A8} Kendala dilaporkan oleh ${t.name}${it.div ? " (" + it.div + ")" : ""}: ${it.text.slice(0, 200)}`);
        await b();
        await Q(e, leads(), { kind: "info", title: `\u{1F6A8} Kendala di "${c.name}"${it.sev === "Tinggi" ? " · PENTING" : ""}`, body: `${t.name}: ${it.text.slice(0, 200)}`, link: "#/proyek/" + c.id + "?tab=harih" }).catch(() => {});
        return out({ item: it });
      }
      if (y === "kudos") {
        let to = c.members.find((m) => re(m.email) === re(it.to));
        to || r.bad("Anggota tidak ditemukan");
        it.toName = to.name;
        it.pts = Math.min(100, it.pts || 10);
        await b();
        await Q(e, [to.email], { kind: "info", title: `\u{2B50} Apresiasi dari ${t.name} di "${c.name}"`, body: it.note || "+" + it.pts + " poin kontribusi", link: "#/proyek/" + c.id + "?tab=penutupan" }).catch(() => {});
        return out({ item: it });
      }
      await b();
      return out({ item: it });
    }
    let it = L.find((q) => q.id === z);
    it || r.bad("Data tidak ditemukan");
    let mine = re(it.byEmail || "") === re(t.email);
    if (d === "PATCH") {
      spec.open || mine || can(spec.cap) || r.deny("Hanya pembuat, pemimpin proyek, atau anggota dengan akses " + mcPjCapL(spec.cap));
      let prev = it.status;
      Object.assign(it, mcXClean(spec, body, r, !0), { edBy: t.name, edAt: Ra() });
      y === "kendala" && prev !== it.status && it.status === "Selesai" && ((it.doneBy = t.name), (it.doneEmail = t.email), (it.doneAt = Ra()));
      y === "divisi" && prev !== it.status && it.status === "Kendala" && (await Q(e, leads(), { kind: "info", title: `\u{26A0}️ Divisi ${it.name} berstatus Kendala`, body: it.note || "Cek papan koordinasi hari H", link: "#/proyek/" + c.id + "?tab=harih" }).catch(() => {}));
      await b();
      return out({ item: it });
    }
    if (d === "DELETE") {
      mine || can(spec.cap) || r.deny("Hanya pembuat, pemimpin proyek, atau anggota dengan akses " + mcPjCapL(spec.cap));
      x[y] = L.filter((q) => q.id !== z);
      await b();
      return out();
    }
  }
  if (w === "stage" && d === "POST") {
    can("harih") || can("persiapan") || can("event") || r.deny("Hanya pemimpin proyek atau anggota dengan akses Koordinasi hari H");
    let R = [...(x.rundown || [])].sort((p, q) => String(p.time).localeCompare(String(q.time))),
      st = (x.stage = x.stage || {}),
      i = R.findIndex((q) => q.id === st.cur),
      act = body.action;
    if (act === "start") {
      let k = body.id ? R.findIndex((q) => q.id === body.id) : R.findIndex((q) => !q.done);
      k < 0 && r.bad("Rundown kosong / semua segmen sudah selesai");
      Object.assign(st, { cur: R[k].id, at: Ra(), by: t.name, on: !0 });
    } else if (act === "next") {
      i >= 0 && ((R[i].done = !0), (R[i].endAt = Ra()));
      let k = R.findIndex((q, j) => j > i && !q.done);
      k < 0 ? Object.assign(st, { cur: null, on: !1, end: Ra() }) : Object.assign(st, { cur: R[k].id, at: Ra(), by: t.name, on: !0 });
    } else if (act === "prev") {
      let k = i > 0 ? i - 1 : 0;
      R[k] && ((R[k].done = !1), Object.assign(st, { cur: R[k].id, at: Ra(), on: !0 }));
    } else if (act === "stop") Object.assign(st, { cur: null, on: !1, end: Ra() });
    else if (act === "reset") (R.forEach((q) => (q.done = !1)), (x.stage = {}));
    else r.bad("Aksi tidak dikenal");
    await b();
    return out();
  }
  if (w === "acara") {
    let regs = await mcXRegs(e, c.id, 1);
    if (!y && d === "GET")
      return r.json({ ok: !0, cfg: c.acara || null, regs, stats: mcXStats(c, regs), sess: mcXSess(c), now: mcXSessNow(c), ulasan: (await M(e, "pjulas:" + c.id, [])) || [] });
    if (!y && d === "POST") {
      can("peserta") || r.deny("Hanya pemimpin proyek atau anggota dengan akses Kelola peserta");
      body.copyFrom && (body = await mc56Copy(e, t, r, c, regs, body));
      let A = (c.acara = c.acara || {});
      for (let key of ["on", "waitlist", "checkin", "walkin", "askGender", "askCity", "feedback", "showDocs"]) key in body && (A[key] = !!body[key]);
      "quota" in body && (A.quota = Math.max(0, Math.min(1e5, parseInt(body.quota) || 0)));
      "title" in body && (A.title = String(body.title || "").slice(0, 160));
      "desc" in body && (A.desc = String(body.desc || "").slice(0, 2e3));
      "place" in body && (A.place = String(body.place || "").slice(0, 300));
      "close" in body && (A.close = String(body.close || "").slice(0, 16));
      "wa" in body && (A.wa = String(body.wa || "").replace(/[^\d+]/g, "").slice(0, 20));
      mc51Cfg(A, body, r);
      await mc52Cfg(A, body, r, e, t, c, regs);
      if (!A.token || body.newToken) {
        A.token && (await e.MC_KV.delete("acara:" + A.token).catch(() => {}));
        A.token = mcXCode(4).toLowerCase() + Math.random().toString(36).slice(2, 10);
        await U(e, "acara:" + A.token, c.id);
      }
      let moved = mcXPromote(c, regs);
      moved.length && (await U(e, "pjreg:" + c.id, regs));
      await b();
      c.pub && (await qr(e).catch(() => {}));
      return r.json({ ok: !0, cfg: A, stats: mcXStats(c, regs) });
    }
    if (y === "peserta") {
      can("peserta") || r.deny("Hanya pemimpin proyek atau anggota dengan akses Kelola peserta");
      if (!z && d === "POST") {
        let nm = String(body.name || "").trim().slice(0, 120);
        nm || r.bad("Nama peserta wajib diisi");
        let rg = { id: nt(), code: mcXCode(6), name: nm, email: re(String(body.email || "").trim()).slice(0, 120), wa: String(body.wa || "").replace(/[^\d+]/g, "").slice(0, 20), gender: ["Ikhwan", "Akhwat"].includes(body.gender) ? body.gender : "", city: String(body.city || "").slice(0, 120), status: "Terdaftar", at: Ra(), via: "panitia:" + t.name };
        let tk = mc52Tix(c.acara, body.tix), qn = Math.max(1, Math.min(10, parseInt(body.qty) || 1));
        body.tix && !tk && r.bad("Jenis tiket tidak ditemukan");
        tk && (rg.tix = tk.id);
        qn > 1 && (rg.qty = qn);
        regs.push(rg);
        await U(e, "pjreg:" + c.id, regs.slice(-5e3));
        return r.json({ ok: !0, reg: rg, stats: mcXStats(c, regs) });
      }
      let rg = regs.find((q) => q.id === z);
      rg || r.bad("Peserta tidak ditemukan");
      if (d === "PATCH") {
        ["Terdaftar", "Daftar tunggu", "Batal"].includes(body.status) && (rg.status = body.status);
        if (body.unhadir) delete (rg.hadir || {})[body.unhadir];
        let moved = rg.status === "Batal" ? mcXPromote(c, regs) : [];
        await U(e, "pjreg:" + c.id, regs);
        for (let mv of moved) await mcXMail(e, s, u, mv.email, `✅ Anda mendapat kursi di "${c.acara?.title || c.name}"`, `Kode pendaftaran Anda: ${mv.code}. Tunjukkan kode / QR saat datang.`, "acara/" + c.acara.token + "?c=" + mv.code);
        return r.json({ ok: !0, reg: rg, promoted: moved.length, stats: mcXStats(c, regs) });
      }
      if (d === "DELETE") {
        let nr = regs.filter((q) => q.id !== z);
        await U(e, "pjreg:" + c.id, nr);
        return r.json({ ok: !0, stats: mcXStats(c, nr) });
      }
    }
  }
  if (w === "hadir" && d === "POST") {
    let regs = await mcXRegs(e, c.id, 1), rg = mcXFind(regs, body.q || body.code), sess = String(body.sess || mcXSessNow(c).key);
    rg || r.bad("Peserta dengan kode / email / nomor WA itu tidak ditemukan");
    rg.status === "Batal" && r.bad(`${rg.name} sudah membatalkan pendaftaran`);
    let first = await mcXMark(e, c, regs, rg, sess, t.name);
    return r.json({ ok: !0, reg: rg, first, stats: mcXStats(c, regs) });
  }
  if (w === "tl" && d === "POST") {
    let rp = (c.rapat || []).find((q) => q.id === body.rapatId);
    rp || r.bad("Rapat tidak ditemukan");
    can("rapat") || can("tugas") || re(rp.byEmail || "") === re(t.email) || r.deny("Hanya pembuat rapat, pemimpin proyek, atau anggota dengan akses Kelola rapat / Kelola tugas");
    let items = (Array.isArray(body.items) ? body.items : []).map((q) => ({ text: String(q.text || "").trim().slice(0, 200), pic: String(q.pic || "").slice(0, 120), deadline: String(q.deadline || "").slice(0, 16) })).filter((q) => q.text).slice(0, 40);
    items.length || r.bad("Tulis minimal satu poin tindak lanjut");
    let made = items.map((q) => ({ id: nt(), title: q.text, phase: "Tindak lanjut rapat", status: "Belum mulai", assignee: c.members.some((m) => m.email === q.pic) ? q.pic : "", deadline: q.deadline, priority: "", created: Ra(), note: `Dari rapat "${rp.title}" (${rp.date})`, fromRapat: rp.id }));
    c.tasks = [...(c.tasks || []), ...made];
    rp.tl = [...(rp.tl || []), ...made.map((q) => q.id)];
    chat(`✅ ${t.name} membuat ${made.length} tugas tindak lanjut dari rapat "${rp.title}". Lihat tab Tugas.`);
    await b();
    let to = [...new Set(made.map((q) => q.assignee).filter((m) => m && re(m) !== re(t.email)))];
    for (let m of to) {
      let mine = made.filter((q) => q.assignee === m);
      await Q(e, [m], { kind: "info", title: `\u{1F5C2}️ ${mine.length} tugas tindak lanjut rapat untuk Anda`, body: `${c.name}: ${mine.map((q) => q.title).join("; ").slice(0, 300)}`, link: "#/proyek/" + c.id + "?tab=tugas" }).catch(() => {});
    }
    return r.json({ ok: !0, tasks: made });
  }
  if (w === "lpj" && d === "POST") {
    let L = (x.lpj = x.lpj || { status: "Belum" }), act = body.action, kk = r.isK(t);
    if (act === "ajukan") {
      can("penutupan") || r.deny("Hanya pemimpin proyek atau anggota dengan akses Penutupan & sertifikat");
      L.status === "Diterima" && r.bad("LPJ sudah diterima");
      Object.assign(L, { status: "Diajukan", text: String(body.text || "").slice(0, 2e4), link: mcXUrl(body.link), by: t.name, byEmail: t.email, at: Ra(), note: "" });
      chat(`\u{1F4C4} ${t.name} mengajukan LPJ proyek untuk ditinjau Koordinator.`);
      await b();
      let ks = ((await r.loadAccessList(n).catch(() => [])) || []).filter((m) => m.active && m.level === "Koordinator").map((m) => m.email);
      await Q(e, ks, { kind: "info", title: `\u{1F4C4} LPJ proyek "${c.name}" menunggu diterima`, body: `Diajukan oleh ${t.name}. Buka tab Penutupan proyek untuk menerima atau meminta revisi.`, link: "#/proyek/" + c.id + "?tab=penutupan" }).catch(() => {});
      return out();
    }
    if (act === "terima" || act === "revisi") {
      kk || r.deny("Hanya Koordinator yang bisa menerima / meminta revisi LPJ proyek");
      act === "terima" ? Object.assign(L, { status: "Diterima", okBy: t.name, okAt: Ra(), src: "Koordinator" }) : Object.assign(L, { status: "Revisi", note: String(body.note || "").slice(0, 1e3), revBy: t.name, revAt: Ra() });
      chat(act === "terima" ? `\u{1F389} LPJ proyek diterima oleh ${t.name}. Sertifikat panitia & relawan bisa diterbitkan setelah status proyek Selesai.` : `↩️ LPJ perlu revisi (${t.name}): ${L.note}`);
      await b();
      await Q(e, mcPjLeads(c, t), { kind: "info", title: act === "terima" ? `\u{1F389} LPJ "${c.name}" diterima` : `↩️ LPJ "${c.name}" perlu revisi`, body: act === "terima" ? "Ubah status proyek menjadi Selesai, lalu terbitkan sertifikat di tab Penutupan." : L.note, link: "#/proyek/" + c.id + "?tab=penutupan" }).catch(() => {});
      return out();
    }
    if (act === "cek") {
      c.proposalId || r.bad("Proyek ini tidak terhubung ke proposal. Ajukan LPJ lewat tombol di tab Penutupan.");
      let lp = ((await jn(n, "lpj").catch(() => [])) || []).filter((q) => q.proposalId && String(q.proposalId).replace(/-/g, "") === String(c.proposalId).replace(/-/g, ""));
      let okk = lp.find((q) => /LPJ Diterima|Diterima|Selesai/i.test(q.status || ""));
      if (okk) {
        Object.assign(L, { status: "Diterima", okAt: Ra(), src: "Pengajuan LPJ " + (okk.kode || ""), link: okk.url || L.link || "" });
        chat(`\u{1F389} LPJ ${okk.kode || ""} di menu Pengajuan sudah berstatus Diterima. Sertifikat bisa diterbitkan setelah status proyek Selesai.`);
        await b();
      }
      return out({ found: lp.map((q) => ({ kode: q.kode, status: q.status, url: q.url })) });
    }
    r.bad("Aksi tidak dikenal");
  }
  if (w === "sertifikat") {
    let ready = mcXLpjOk(c) && c.status === "Selesai";
    if (d === "POST" && body.action === "preview") {
      let mm = c.members.find((m) => re(m.email) === re(t.email)) || c.members[0];
      return r.json({ ok: !0, html: mcCertHtml({ code: "CONTOH0000", no: mcXCertNo(c, 0), name: body.name || mm?.name || t.name, role: body.role || mm?.role || "Panitia", project: c.name, start: c.start, end: c.end, at: Ra(), sign: { ...(x.certSign || {}), ...(body.sign || {}) }, theme: body.theme || x.certTheme || "hijau", kind: c.jenis === "relawan" ? "Relawan" : "Panitia" }, u, !0) });
    }
    if (d === "POST" && body.action === "terbit") {
      can("penutupan") || r.deny("Hanya pemimpin proyek atau anggota dengan akses Penutupan & sertifikat");
      ready || r.bad(mcXLpjOk(c) ? "Ubah status proyek menjadi Selesai terlebih dahulu" : "Sertifikat baru bisa diterbitkan setelah LPJ diterima");
      let sel = new Set((Array.isArray(body.emails) ? body.emails : c.members.map((m) => m.email)).map(re)),
        old = (x.cert && x.cert.list) || [],
        sign = { name1: String(body.sign?.name1 || "").slice(0, 80), role1: String(body.sign?.role1 || "Ketua Pelaksana").slice(0, 80), name2: String(body.sign?.name2 || "").slice(0, 80), role2: String(body.sign?.role2 || "Koordinator Muamalah Circle").slice(0, 80) },
        list = [],
        rolesOv = body.roles || {};
      x.certSign = sign;
      x.certTheme = ["hijau", "emas", "biru"].includes(body.theme) ? body.theme : x.certTheme || "hijau";
      let i = old.length;
      for (let m of c.members) {
        if (!sel.has(re(m.email))) continue;
        let prev = old.find((q) => re(q.email) === re(m.email));
        let role = String(rolesOv[re(m.email)] || m.role || "Anggota").slice(0, 80);
        let it = prev || { email: m.email, name: m.name, code: mcXCode(10), no: mcXCertNo(c, i++), at: Ra() };
        it.role = role;
        it.name = String((body.names || {})[re(m.email)] || it.name || m.name).slice(0, 120);
        list.push(it);
        await U(e, "cert:" + it.code, { code: it.code, no: it.no, name: it.name, role: it.role, email: it.email, pid: c.id, project: c.name, start: c.start, end: c.end, at: it.at, sign, theme: x.certTheme, kind: c.jenis === "relawan" ? "Relawan" : "Panitia" });
      }
      for (let q of old) if (!list.some((p) => p.code === q.code)) await e.MC_KV.delete("cert:" + q.code).catch(() => {});
      x.cert = { at: Ra(), by: t.name, list };
      chat(`\u{1F393} ${t.name} menerbitkan ${list.length} sertifikat. Setiap anggota bisa mengunduh sertifikatnya di tab Penutupan.`);
      await b();
      let to = list.map((q) => q.email).filter((m) => !/@luar$/.test(m) && re(m) !== re(t.email));
      await Q(e, to, { kind: "info", title: `\u{1F393} Sertifikat Anda untuk "${c.name}" sudah terbit`, body: "Terima kasih atas kontribusinya. Unduh sertifikat di tab Penutupan proyek.", link: "#/proyek/" + c.id + "?tab=penutupan" }).catch(() => {});
      return out();
    }
  }
  if (w === "template") {
    let T = (await M(e, "pjtpl", [])) || [];
    if (d === "GET") return r.json({ ok: !0, items: T.map((q) => ({ id: q.id, name: q.name, from: q.from, by: q.by, at: q.at, n: { tasks: q.tasks.length, rundown: q.rundown.length, logistik: q.logistik.length, budget: q.budget.length, divisi: q.divisi.length, roles: q.roles.length } })) });
    if (d === "POST" && body.action === "simpan") {
      can("proyek") || r.deny("Hanya pemimpin proyek atau anggota dengan akses Ubah info proyek");
      let tp = {
        id: nt(),
        name: String(body.name || c.name).slice(0, 120),
        from: c.name,
        by: t.name,
        at: Ra(),
        tasks: (c.tasks || []).map((q) => ({ title: q.title, phase: q.phase, priority: q.priority || "" })).slice(0, 300),
        rundown: (x.rundown || []).map((q) => ({ time: q.time, dur: q.dur, title: q.title, note: q.note || "" })),
        logistik: (x.logistik || []).map((q) => ({ item: q.item, qty: q.qty, cat: q.cat })),
        budget: (x.budget || []).map((q) => ({ pos: q.pos, cat: q.cat, qty: q.qty, unit: q.unit, plan: q.plan })),
        divisi: (x.divisi || []).map((q) => ({ name: q.name })),
        roles: [...new Set(c.members.map((m) => m.role).filter(Boolean))],
      };
      T = [tp, ...T].slice(0, 60);
      await U(e, "pjtpl", T);
      return r.json({ ok: !0, id: tp.id });
    }
    if (d === "POST" && body.action === "pakai") {
      can("persiapan") || r.deny("Hanya pemimpin proyek atau anggota dengan akses Kelola persiapan");
      let tp = T.find((q) => q.id === body.id);
      tp || r.bad("Template tidak ditemukan");
      let parts = body.parts || { tasks: 1, rundown: 1, logistik: 1, budget: 1, divisi: 1 }, stamp = { by: t.name, byEmail: t.email, at: Ra() }, cnt = {};
      parts.tasks && ((c.tasks = [...(c.tasks || []), ...tp.tasks.map((q) => ({ id: nt(), ...q, status: "Belum mulai", assignee: "", deadline: "", created: Ra() }))]), (cnt.tasks = tp.tasks.length));
      for (let k of ["rundown", "logistik", "budget", "divisi"]) parts[k] && ((x[k] = [...(x[k] || []), ...tp[k].map((q) => ({ id: nt(), ...q, ...stamp, ...(k === "logistik" ? { status: "Perlu", pic: "" } : k === "divisi" ? { status: "Persiapan" } : k === "budget" ? { real: 0 } : {}) }))].slice(0, MCX_LISTS[k].max)), (cnt[k] = tp[k].length));
      chat(`\u{1F4CB} ${t.name} memakai template "${tp.name}" (${Object.entries(cnt).map(([k, v]) => v + " " + k).join(", ")}).`);
      await b();
      return out({ cnt });
    }
    if (d === "POST" && body.action === "hapus") {
      let tp = T.find((q) => q.id === body.id);
      tp || r.bad("Template tidak ditemukan");
      r.isK(t) || re(tp.by) === re(t.name) || r.deny("Hanya pembuat template atau Koordinator");
      await U(e, "pjtpl", T.filter((q) => q.id !== body.id));
      return r.json({ ok: !0 });
    }
  }
  r.bad("Permintaan tidak dikenal");
}
function mcXH(v) {
  return String(v ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}
function mcXD(s) {
  if (!s) return "";
  let x = new Date(String(s).slice(0, 10) + "T00:00:00Z");
  return isNaN(x) ? mcXH(s) : x.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
function mcCertHtml(C, origin, preview) {
  let H = mcXH, th = { hijau: ["#0b6e4f", "#b8860b", "#f3faf6"], emas: ["#7a5a00", "#b8860b", "#fffaf0"], biru: ["#12457a", "#b8860b", "#f2f7fd"] }[C.theme] || ["#0b6e4f", "#b8860b", "#f3faf6"],
    url = (origin || "") + "/sertifikat/" + C.code,
    per = C.start ? mcXD(C.start) + (C.end && C.end !== C.start ? " – " + mcXD(C.end) : "") : "",
    sg = C.sign || {},
    sig = (nm, rl) => `<div class="sg"><div class="ln"></div><b>${H(nm || "........................")}</b><span>${H(rl || "")}</span></div>`;
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sertifikat · ${H(C.name)} · ${H(C.project)}</title><link rel="icon" href="/favicon.png">
<style>@page{size:A4 landscape;margin:0}*{box-sizing:border-box}body{margin:0;background:#e9efec;font-family:Georgia,"Times New Roman",serif;color:#1d2a24}
.bar{font:14px system-ui,sans-serif;text-align:center;padding:12px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center}.bar button,.bar a{background:${th[0]};color:#fff;border:0;border-radius:10px;padding:9px 16px;font:700 14px system-ui;cursor:pointer;text-decoration:none}.bar .ok{color:#0b6e4f;font-weight:700}.bar .pv{color:#9a3412;font-weight:700}
.wrap{display:flex;justify-content:center;padding:0 12px 24px}.page{width:297mm;height:210mm;background:${th[2]};position:relative;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.15)}
.b1{position:absolute;inset:9mm;border:2.5mm solid ${th[0]};border-radius:4mm}.b2{position:absolute;inset:13.5mm;border:.6mm solid ${th[1]};border-radius:2mm}
.cn{position:absolute;width:34mm;height:34mm;border:1.2mm solid ${th[1]};border-radius:50%;opacity:.35}.c1{top:-14mm;left:-14mm}.c2{bottom:-14mm;right:-14mm}
.in{position:absolute;inset:20mm 26mm;display:flex;flex-direction:column;align-items:center;text-align:center}
.lg{display:flex;align-items:center;gap:3mm;font:700 4mm system-ui,sans-serif;letter-spacing:.12em;color:${th[0]};text-transform:uppercase}.lg img{width:13mm;height:13mm}
h1{font-size:15mm;letter-spacing:.14em;margin:5mm 0 0;color:${th[0]};font-weight:400}.sub{font:700 4.2mm system-ui,sans-serif;letter-spacing:.35em;color:${th[1]};text-transform:uppercase;margin-top:1mm}
.no{font:3.2mm system-ui,sans-serif;color:#5b6b64;margin-top:2mm}.to{margin-top:6mm;font-size:4.6mm;color:#5b6b64;font-style:italic}
.nm{font-size:12mm;margin:2mm 0 0;color:#10231b;border-bottom:.5mm solid ${th[1]};padding:0 10mm 1.5mm;max-width:220mm;line-height:1.15}
.ds{margin-top:5mm;font-size:4.7mm;line-height:1.55;max-width:215mm}.ds b{color:${th[0]}}
.ft{margin-top:auto;width:100%;display:grid;grid-template-columns:1fr 34mm 1fr;align-items:end;gap:8mm}
.sg{display:flex;flex-direction:column;align-items:center;font-size:4mm}.sg .ln{width:62mm;height:16mm;border-bottom:.4mm solid #1d2a24}.sg b{margin-top:1.5mm}.sg span{font:3.3mm system-ui,sans-serif;color:#5b6b64}
.qr{display:flex;flex-direction:column;align-items:center;font:2.6mm system-ui,sans-serif;color:#5b6b64}.qr svg{width:24mm;height:24mm}
.wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 30mm system-ui,sans-serif;color:rgba(200,30,30,.12);transform:rotate(-18deg);pointer-events:none;letter-spacing:.1em}
@media print{body{background:#fff}.bar{display:none}.wrap{padding:0}.page{box-shadow:none}}
@media screen and (max-width:1150px){.page{zoom:.6}}@media screen and (max-width:700px){.page{zoom:.32}}</style></head><body>
<div class="bar">${preview ? '<span class="pv">\u{1F441}️ PRATINJAU — belum resmi. Sertifikat asli terbit setelah LPJ diterima & proyek Selesai.</span>' : `<span class="ok">✅ Sertifikat asli · terverifikasi Muamalah Circle · No. ${H(C.no)}</span>`}<button onclick="print()">\u{1F5A8}️ Cetak / Simpan PDF</button><a href="/">Website Muamalah Circle</a></div>
<div class="wrap"><div class="page"><div class="cn c1"></div><div class="cn c2"></div><div class="b1"></div><div class="b2"></div>${preview ? '<div class="wm">CONTOH</div>' : ""}
<div class="in"><div class="lg"><img src="/logo.png" alt="">Muamalah Circle</div><h1>SERTIFIKAT</h1><div class="sub">Apresiasi ${H(C.kind || "Panitia")}</div><div class="no">Nomor: ${H(C.no)}</div>
<div class="to">Dengan penuh rasa syukur diberikan kepada</div><div class="nm">${H(C.name)}</div>
<div class="ds">atas dedikasi dan kontribusinya sebagai <b>${H(C.role)}</b><br>dalam kegiatan <b>${H(C.project)}</b>${per ? "<br>yang dilaksanakan pada " + per : ""}.<br><i>Jazakumullahu khairan — semoga menjadi amal jariyah dan keberkahan.</i></div>
<div class="ft">${sig(sg.name1, sg.role1 || "Ketua Pelaksana")}<div class="qr">${mcQR(url)}<span>Verifikasi: ${H(C.code)}</span></div>${sig(sg.name2, sg.role2 || "Koordinator Muamalah Circle")}</div></div></div></div></body></html>`;
}
async function mcCertPage(e, code, origin) {
  let C = /^[A-Z0-9]{6,16}$/.test(code) ? await M(e, "cert:" + code, null) : null;
  if (!C)
    return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sertifikat tidak ditemukan</title><body style="font:16px system-ui;max-width:560px;margin:60px auto;padding:0 20px"><h1 style="color:#9a3412">❌ Sertifikat tidak ditemukan</h1><p>Kode <b>${mcXH(code)}</b> tidak terdaftar atau sudah dicabut oleh panitia. Hubungi panitia kegiatan.</p><p><a href="/">Website Muamalah Circle</a></p>`, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
  return new Response(mcCertHtml(C, origin, !1), { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}
async function mcAcaraApi(a, e, tok, s, origin) {
  let J = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } }),
    pid = /^[a-z0-9]{8,40}$/.test(tok) ? await M(e, "acara:" + tok, null) : null,
    c = pid ? await M(e, "proj:" + pid, null) : null,
    A = c && c.acara;
  if (!A || A.token !== tok) return J({ error: "Halaman acara tidak aktif" }, 404);
  let k = await a.json().catch(() => ({})), regs = await mcXRegs(e, c.id, 1), str = (v, n) => String(v ?? "").trim().slice(0, n);
  if (k.website) return J({ ok: !0 });
  if (k.mode === "daftar") {
    if (!A.on) return J({ error: "Pendaftaran sedang ditutup oleh panitia." }, 400);
    if (A.close && new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16) > A.close) return J({ error: "Batas waktu pendaftaran sudah lewat." }, 400);
    let nm = str(k.name, 120), em = re(str(k.email, 120)), wa = str(k.wa, 20).replace(/[^\d+]/g, "");
    if (nm.length < 2) return J({ error: "Nama wajib diisi" }, 400);
    if (wa.replace(/\D/g, "").length < 9) return J({ error: "Nomor WhatsApp belum benar" }, 400);
    if (em && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return J({ error: "Format email belum benar" }, 400);
    if (A.wl && A.wl.on && !mc52InList(A.wl.list, em, wa)) return J({ error: "Pendaftaran ini khusus peserta yang diundang. Email atau nomor WhatsApp Anda belum ada di daftar undangan panitia." }, 403);
    let mine = mc52Mine(regs, em, wa), lim = (A.order && A.order.perAcc) || 1;
    if (mine.length >= lim) {
      let dup = mine[mine.length - 1];
      if (lim === 1) return J({ ok: !0, dup: !0, reg: { code: dup.code, name: dup.name, status: dup.status } });
      return J({ error: `Batas pendaftaran per orang (${lim}) sudah tercapai. Kode terakhir Anda: ${dup.code}.` }, 400);
    }
    if (regs.length >= 5e3) return J({ error: "Kapasitas data pendaftaran penuh. Hubungi panitia." }, 400);
    let TO = (A.tix || []).filter((x) => x.open), tk = null;
    if ((A.tix || []).length) {
      if (!TO.length) return J({ error: "Belum ada tiket yang dibuka panitia." }, 400);
      tk = TO.length === 1 && !k.tix ? TO[0] : TO.find((x) => x.id === k.tix);
      if (!tk) return J({ error: "Pilih jenis tiket terlebih dahulu." }, 400);
    }
    let qn = A.order && !A.order.self ? Math.max(1, Math.min(A.order.max || 1, parseInt(k.qty) || 1)) : 1;
    for (let p of A.pre || []) {
      let pr = await mcXRegs(e, p.id);
      if (!mc52Mine(pr, em, wa).some((x) => x.hadir && Object.keys(x.hadir).length)) return J({ error: `Pendaftaran ini khusus peserta yang sudah pernah hadir di "${p.name}". Gunakan email atau nomor WhatsApp yang sama dengan saat itu.` }, 403);
    }
    let full = !mc52Fits(A, regs, tk && tk.id, qn);
    if (full && !A.waitlist) return J({ error: tk && tk.quota && mc52Seats(regs, tk.id) + qn > tk.quota ? `Maaf, kuota tiket "${tk.name}" sudah penuh.` : "Maaf, kuota peserta sudah penuh." }, 400);
    let rg = { id: nt(), code: mcXCode(6), name: nm, email: em, wa, gender: ["Ikhwan", "Akhwat"].includes(k.gender) ? k.gender : "", city: str(k.city, 120), status: full ? "Daftar tunggu" : "Terdaftar", at: Ra(), via: "online" };
    tk && (rg.tix = tk.id);
    qn > 1 && (rg.qty = qn);
    regs.push(rg);
    await U(e, "pjreg:" + c.id, regs);
    let rows = [["Kode", rg.code], ["Status", rg.status], ...(tk ? [["Tiket", tk.name + (qn > 1 ? " × " + qn : "")]] : qn > 1 ? [["Jumlah tiket", String(qn)]] : []), ["Tempat", A.place || "-"]];
    em && (await mcXMail(e, s, origin, em, rg.status === "Terdaftar" ? `✅ Pendaftaran "${A.title || c.name}" berhasil` : `⏳ Anda di daftar tunggu "${A.title || c.name}"`, `Assalamu'alaikum ${nm}. Kode pendaftaran Anda: ${rg.code}. Simpan kode ini dan tunjukkan QR saat datang.`, "acara/" + tok + "?c=" + rg.code, rows));
    return J({ ok: !0, reg: { code: rg.code, name: rg.name, status: rg.status } });
  }
  if (k.mode === "hadir") {
    if (!A.checkin) return J({ error: "Presensi mandiri belum dibuka panitia." }, 400);
    let rg = mcXFind(regs, k.q), S = mcXSess(c), sess = S.find((x) => x.key === k.sess) ? k.sess : mcXSessNow(c).key;
    if (!rg) {
      if (!A.walkin) return J({ error: "Data tidak ditemukan. Masukkan kode pendaftaran, email, atau nomor WA yang dipakai saat daftar." }, 404);
      let nm = str(k.name, 120);
      if (nm.length < 2) return J({ error: "Data tidak ditemukan. Isi nama lengkap untuk presensi tanpa daftar.", needName: !0 }, 404);
      rg = { id: nt(), code: mcXCode(6), name: nm, email: /@/.test(k.q || "") ? re(str(k.q, 120)) : "", wa: /\d{8,}/.test(String(k.q || "").replace(/\D/g, "")) ? str(k.q, 20).replace(/[^\d+]/g, "") : "", gender: ["Ikhwan", "Akhwat"].includes(k.gender) ? k.gender : "", status: "Terdaftar", at: Ra(), via: "presensi", walkin: !0 };
      regs.push(rg);
    }
    if (rg.status === "Batal") return J({ error: "Pendaftaran ini sudah dibatalkan." }, 400);
    let first = await mcXMark(e, c, regs, rg, sess, "mandiri");
    return J({ ok: !0, first, name: rg.name, sess: (S.find((x) => x.key === sess) || {}).title || c.name });
  }
  if (k.mode === "ulasan") {
    if (!A.feedback) return J({ error: "Form ulasan belum dibuka." }, 400);
    let L = (await M(e, "pjulas:" + c.id, [])) || [];
    if (L.length >= 3e3) return J({ error: "Kuota ulasan penuh" }, 400);
    let rating = Math.max(1, Math.min(5, parseInt(k.rating) || 0));
    if (!k.rating) return J({ error: "Pilih bintang 1–5" }, 400);
    L.push({ id: nt(), at: Ra(), name: str(k.name, 120) || "Peserta", rating, good: str(k.good, 1e3), improve: str(k.improve, 1e3), from: "peserta" });
    await U(e, "pjulas:" + c.id, L);
    return J({ ok: !0 });
  }
  return J({ error: "Mode tidak dikenal" }, 400);
}
async function mcAcaraPage(a, e, tok, url, getUser) {
  let H = mcXH,
    pid = /^[a-z0-9]{8,40}$/.test(tok) ? await M(e, "acara:" + tok, null) : null,
    c = pid ? await M(e, "proj:" + pid, null) : null,
    A = c && c.acara,
    ok = !!(A && A.token === tok),
    sp = url.searchParams,
    code = String(sp.get("c") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12),
    mode = sp.get("m") || (code ? "tiket" : "daftar"),
    body = "";
  if (!ok) body = `<div class="card"><h1>Halaman acara tidak aktif</h1><p class="mut">Link ini sudah dimatikan atau diganti panitia.</p></div>`;
  else {
    let regs = await mcXRegs(e, c.id), S = mcXSess(c), now = mcXSessNow(c), q = Number(A.quota) || 0, n = mc52Seats(regs),
      u = code ? await getUser().catch(() => null) : null,
      isPan = !!(u && (c.members || []).some((m) => re(m.email) === re(u.email))),
      docs = A.showDocs ? ((c.x || {}).arsip || []).filter((d) => d.pub) : [],
      title = A.title || c.name,
      tabs = [["daftar", "\u{1F4DD} Daftar"], ["hadir", "✅ Presensi"], ...(A.feedback ? [["ulasan", "⭐ Ulasan"]] : []), ...(docs.length ? [["dok", "\u{1F4F8} Dokumentasi"]] : [])];
    let where = A.place || mc51Where(c), maps = A.maps || ((c.live || []).find((x) => x.status !== "Dibatalkan" && x.maps) || {}).maps || "";
    let info = `${A.cover ? `<img class="cover" src="${H(mc51Img(A.cover))}" alt="">` : ""}<div class="card"><div class="tag">\u{1F4E3} ${H(c.jenis === "relawan" ? "Kegiatan relawan" : "Kegiatan")} Muamalah Circle${A.kat ? " · " + H(A.kat) : ""}</div><h1>${H(title)}</h1>${A.tagline ? `<p class="tagline">${H(A.tagline)}</p>` : ""}${A.banner ? `<img class="poster" src="${H(mc51Img(A.banner))}" alt="Poster ${H(title)}">` : ""}${A.desc || c.goal ? `<p class="desc">${H(String(A.desc || c.goal).slice(0, 1200)).replace(/\n/g, "<br>")}</p>` : ""}
<div class="kv"><div>Tanggal</div><div>${mcXSched(S, title, c.start)}</div>${(A.spk || []).length ? `<div>Pemateri</div><div>${A.spk.map(H).join("<br>")}</div>` : ""}${where ? `<div>Tempat</div><div>${H(where)}${maps ? ` · <a href="${H(maps)}" target="_blank" rel="noopener">\u{1F4CD} Lihat peta</a>` : ""}</div>` : ""}${A.kota || A.prov ? `<div>Wilayah</div><div>${H([A.kota, A.prov].filter(Boolean).join(", "))}</div>` : ""}${q ? `<div>Kuota</div><div>${Math.max(0, q - n)} dari ${q} kursi tersisa</div>` : ""}${A.close ? `<div>Batas daftar</div><div>${mcXD(A.close)}${A.close.length > 10 ? ", " + H(A.close.slice(11, 16)) + " WIB" : ""}</div>` : ""}</div></div>`;
    let reg52 = mc52Form(A, regs, H);
    let nav = `<div class="tabs">${tabs.map(([k, l]) => `<a class="${k === mode ? "on" : ""}" href="?m=${k}">${l}</a>`).join("")}</div>`, act = "";
    if (mode === "tiket") {
      let rg = regs.find((x) => x.code === code);
      act = rg
        ? `<div class="card tiket"><div class="tag">\u{1F39F}️ Tiket peserta</div><h2>${H(rg.name)}</h2><p class="mut">Status: <b>${H(rg.status)}</b>${rg.gender ? " · " + H(rg.gender) : ""}</p>${mc52Tix(A, rg.tix) || (rg.qty || 1) > 1 ? `<p class="mut">\u{1F39F}️ ${H((mc52Tix(A, rg.tix) || { name: "Tiket" }).name)}${(rg.qty || 1) > 1 ? " × " + (rg.qty | 0) : ""}</p>` : ""}<div class="qr">${mcQR(url.origin + "/acara/" + tok + "?c=" + rg.code, 220)}</div><div class="code">${H(rg.code)}</div><p class="mut">Tunjukkan QR / kode ini ke panitia saat datang.</p>
${mcXTixSess(S, rg, title)}
${isPan ? `<div class="pan"><b>Mode panitia (${H(u.name)})</b><br><select id="ss">${mcXSessOpts(S, now, !0)}</select><button class="btn" id="mk">✅ Tandai hadir</button><p id="mm" class="mut"></p></div>` : ""}</div>`
        : `<div class="card"><h2>Kode tidak ditemukan</h2><p class="mut">Periksa kembali kode pendaftaran Anda.</p></div>`;
    } else if (mode === "hadir")
      act = A.checkin
        ? `<div class="card"><h2>✅ Presensi peserta</h2><p class="mut">Masukkan <b>kode pendaftaran</b>, email, atau nomor WhatsApp yang dipakai saat daftar.</p><form id="f" data-mode="hadir"><label>Sesi</label><select name="sess">${mcXSessOpts(S, now)}</select><label>Kode / email / nomor WA</label><input name="q" required autocomplete="off"><div id="nm" style="display:none"><label>Nama lengkap (presensi tanpa daftar)</label><input name="name"><label>Ikhwan / Akhwat</label><select name="gender"><option value="">—</option><option>Ikhwan</option><option>Akhwat</option></select></div><input name="website" class="hp" tabindex="-1" autocomplete="off"><button class="btn">Kirim presensi</button><p id="msg" class="mut"></p></form></div>`
        : `<div class="card"><h2>Presensi belum dibuka</h2><p class="mut">Panitia akan membuka presensi saat acara dimulai.</p></div>`;
    else if (mode === "ulasan" && A.feedback)
      act = `<div class="card"><h2>⭐ Ulasan acara</h2><p class="mut">Masukan Anda membantu acara berikutnya lebih baik.</p><form id="f" data-mode="ulasan"><label>Nama (boleh dikosongkan)</label><input name="name"><label>Penilaian</label><div class="stars">${[1, 2, 3, 4, 5].map((i) => `<label><input type="radio" name="rating" value="${i}"${i === 5 ? " checked" : ""}><span>${"★".repeat(i)}</span></label>`).join("")}</div><label>Yang paling bermanfaat</label><textarea name="good" rows="3"></textarea><label>Saran perbaikan</label><textarea name="improve" rows="3"></textarea><input name="website" class="hp" tabindex="-1" autocomplete="off"><button class="btn">Kirim ulasan</button><p id="msg" class="mut"></p></form></div>`;
    else if (mode === "dok" && docs.length)
      act = `<div class="card"><h2>\u{1F4F8} Dokumentasi & materi</h2>${docs.map((d) => `<a class="doc" href="${H(d.url)}" target="_blank" rel="noopener"><b>${H(d.kind === "Video" ? "\u{1F3AC}" : d.kind === "Materi" ? "\u{1F4D6}" : "\u{1F4F7}")} ${H(d.title)}</b><span class="mut">${H(d.sess || "")}</span></a>`).join("")}</div>`;
    else
      act =
        A.on && reg52.open
          ? `<div class="card"><h2>\u{1F4DD} Formulir pendaftaran</h2>${reg52.room ? "" : '<p class="warn">Kuota penuh — Anda akan masuk <b>daftar tunggu</b> dan dikabari bila ada kursi.</p>'}${reg52.note}<form id="f" data-mode="daftar">${reg52.html}<label>Nama lengkap *</label><input name="name" required maxlength="120"><label>Nomor WhatsApp *</label><input name="wa" required inputmode="tel" placeholder="08…"><label>Email (untuk konfirmasi)</label><input name="email" type="email">${A.askGender ? '<label>Ikhwan / Akhwat</label><select name="gender"><option value="">—</option><option>Ikhwan</option><option>Akhwat</option></select>' : ""}${A.askCity ? '<label>Domisili / instansi</label><input name="city" maxlength="120">' : ""}<input name="website" class="hp" tabindex="-1" autocomplete="off"><button class="btn">Daftar sekarang</button><p id="msg" class="mut"></p></form></div>`
          : `<div class="card"><h2>Pendaftaran ditutup</h2><p class="mut">${A.on && !reg52.room ? "Kuota peserta sudah penuh." : "Pendaftaran belum dibuka atau sudah ditutup panitia."}</p></div>`;
    body = info + nav + act + (A.wa ? `<p class="foot"><a href="https://wa.me/${H(A.wa.replace(/^0/, "62").replace(/\D/g, ""))}" target="_blank" rel="noopener">\u{1F4AC} Hubungi panitia via WhatsApp</a></p>` : "");
  }
  let html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${ok ? H(A.title || c.name) : "Acara"} · Muamalah Circle</title><link rel="icon" href="/favicon.png" type="image/png">
<style>:root{--g:#0b6e4f;--ink:#10231b;--mut:#5b6b64;--line:#dfe9e4}*{box-sizing:border-box}body{margin:0;font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;background:#f4f8f6;color:var(--ink)}
.top{background:linear-gradient(135deg,#063d2c,#0b6e4f);color:#fff;padding:16px max(5vw,16px);display:flex;gap:10px;align-items:center}.top img{width:38px;height:38px;border-radius:10px;background:#fff}.top span{opacity:.8;font-size:13px;display:block}
main{max-width:720px;margin:0 auto;padding:20px max(4vw,16px) 40px}.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;margin-bottom:14px}
h1{font-size:clamp(22px,4vw,30px);line-height:1.2;margin:6px 0}h2{font-size:19px;margin:0 0 6px}.mut{color:var(--mut);font-size:15px}.tag{display:inline-block;background:#fff3cd;color:#6b4e00;border-radius:999px;padding:3px 12px;font-size:12.5px;font-weight:700}
.kv{display:grid;grid-template-columns:minmax(110px,30%) 1fr;gap:8px 12px;margin-top:12px;font-size:15px}.kv>div:nth-child(odd){color:var(--mut)}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.tabs a{padding:8px 14px;border-radius:999px;background:#fff;border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:600;font-size:14.5px}.tabs a.on{background:var(--g);color:#fff;border-color:var(--g)}
label{display:block;font-weight:600;font-size:14px;margin:12px 0 4px}input,select,textarea{width:100%;padding:11px 12px;border:1.5px solid var(--line);border-radius:10px;font:16px system-ui}.hp{position:absolute;left:-9999px;width:1px;height:1px}
.btn{display:inline-block;background:var(--g);color:#fff;border:0;border-radius:11px;padding:12px 20px;font:700 15px system-ui;margin-top:14px;cursor:pointer;text-decoration:none}.btn:disabled{opacity:.6}
.warn{background:#fff7e6;border:1px solid #f3d58b;border-radius:10px;padding:10px 12px}.ok{background:#f1faf5;border:1px solid #a7dcc4;border-radius:12px;padding:14px;margin-top:12px}
.tiket{text-align:center}.qr svg{width:220px;height:220px;max-width:70vw;height:auto}.code{font:800 28px ui-monospace,monospace;letter-spacing:.2em;margin:6px 0}.pan{margin-top:14px;padding:12px;border:1.5px dashed var(--g);border-radius:12px;text-align:left}
.stars{display:flex;gap:6px;flex-wrap:wrap}.stars label{margin:0;font-weight:400}.stars input{width:auto}.stars span{color:#d4a017}
.doc{display:block;padding:12px;border:1px solid var(--line);border-radius:12px;margin-top:8px;text-decoration:none;color:var(--ink)}.doc span{display:block}
.foot{color:var(--mut);font-size:14px;text-align:center}.foot a{color:var(--g)}.kv a{color:var(--g)}
.cover{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:16px;margin-bottom:14px;background:#e7efeb}.ev{display:flex;gap:16px;align-items:flex-start}.banner{width:150px;aspect-ratio:4/5;object-fit:cover;border-radius:12px;flex:none;background:#e7efeb}.tagline{margin:4px 0 0;font-weight:600;color:#24443a}.tk{display:flex;gap:10px;align-items:flex-start;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0 0;font-weight:400;cursor:pointer}.tk input{width:auto;margin-top:5px}.tk b{display:block}.tk.off{opacity:.55;cursor:not-allowed}.note{background:#eef6f2;border:1px solid #cfe5da;border-radius:10px;padding:9px 12px;font-size:14px;margin:8px 0}@media(max-width:520px){.ev{flex-direction:column}.banner{width:100%;max-width:320px}}
.poster{display:block;width:100%;max-width:420px;height:auto;margin:16px auto 4px;border-radius:14px;background:#e7efeb;box-shadow:0 6px 20px rgba(6,61,44,.12)}.desc{margin:14px 0 4px;white-space:normal}.kv{margin-top:14px}.ses{margin-bottom:8px}.ses span{color:var(--ink)}.ses b{font-weight:600}
details.past{margin-top:6px}details.past summary{cursor:pointer;color:var(--g);font-size:14px;font-weight:600}details.past .ses{opacity:.7;font-size:14px;margin:6px 0 0}
.tses{text-align:left;max-width:380px;margin:14px auto 0}.tses>div{display:flex;gap:10px;align-items:flex-start;padding:9px 12px;border:1px solid var(--line);border-radius:12px;margin-top:6px;font-size:14.5px}.tses>div.on{background:#eef6f2;border-color:#cfe5da}.tses small{color:var(--mut)}</style></head><body>
<div class="top"><img src="/logo.png" alt=""><div><b>Muamalah Circle</b><span>Pendaftaran · Presensi · Ulasan acara</span></div></div><main>${body}<p class="foot"><a href="/">Website Muamalah Circle</a> · <a href="/privasi">Privasi</a></p></main>
<script>(function(){var T=${JSON.stringify(ok ? tok : "")},P=${JSON.stringify(ok ? c.id : "")},C=${JSON.stringify(code)};
var f=document.getElementById("f");if(f)f.onsubmit=async function(ev){ev.preventDefault();var b=f.querySelector("button"),m=document.getElementById("msg"),d={mode:f.dataset.mode};new FormData(f).forEach(function(v,k){d[k]=v});b.disabled=true;m.textContent="Mengirim…";
try{var r=await fetch("/api/public/acara/"+T,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});var j=await r.json().catch(function(){return{}});
if(j.needName){document.getElementById("nm").style.display="block";b.disabled=false;m.textContent="⚠️ "+j.error;return}
if(!r.ok||j.error){b.disabled=false;m.textContent="⚠️ "+(j.error||"Gagal. Coba lagi.");return}
if(d.mode==="daftar"){location.href="?c="+j.reg.code+(j.dup?"&dup=1":"");return}
if(d.mode==="hadir"){f.innerHTML='<div class="ok"><h2>'+(j.first?"✅ Presensi tercatat":"ℹ️ Anda sudah presensi")+'</h2><p>'+j.name.replace(/[<>&]/g,"")+" · "+j.sess.replace(/[<>&]/g,"")+'</p><p class="mut">Jazakumullahu khairan. Selamat mengikuti acara.</p></div>';return}
f.innerHTML='<div class="ok"><h2>✅ Terima kasih</h2><p class="mut">Ulasan Anda sudah kami terima.</p></div>'}catch(e){b.disabled=false;m.textContent="⚠️ Koneksi gagal. Coba lagi."}};
var mk=document.getElementById("mk");if(mk)mk.onclick=async function(){mk.disabled=true;var m=document.getElementById("mm");m.textContent="Memproses…";try{var r=await fetch("/api/projects/"+P+"/hadir",{method:"POST",credentials:"same-origin",headers:{"X-MC":"1","Content-Type":"application/json"},body:JSON.stringify({q:C,sess:document.getElementById("ss").value})});var j=await r.json().catch(function(){return{}});if(!r.ok||j.error){mk.disabled=false;m.textContent="⚠️ "+(j.error||"Gagal");return}m.innerHTML=(j.first?"✅ <b>"+j.reg.name.replace(/[<>&]/g,"")+"</b> ditandai hadir.":"ℹ️ Sudah tercatat hadir sebelumnya.")+" Total hadir sesi ini: "+((j.stats.sesi.find(function(s){return s.key===document.getElementById("ss").value})||{}).hadir||0);mk.disabled=false}catch(e){mk.disabled=false;m.textContent="⚠️ Koneksi gagal"}}})();</script></body></html>`;
  return new Response(html, { status: ok ? 200 : 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer" } });
}
async function mcPjDaily(e) {
  let ids = (await M(e, "projidx", [])) || [], day = (h) => new Date(Date.now() + 7 * 36e5 + h * 864e5).toISOString().slice(0, 10), td = day(0), tm = day(1), sent = 0;
  for (let id of ids) {
    let c = await M(e, "proj:" + id, null);
    if (!c || c.deleted || c.trashed || /Selesai|Ditunda|Dibatalkan|Arsip/i.test(c.status || "")) continue;
    let box = {}, add = (em, line) => em && !/@luar$/.test(em) && (box[re(em)] = box[re(em)] || []).push(line), leads = mcPjLeads(c, { email: "" }), x = c.x || {};
    for (let tk of c.tasks || []) {
      if (tk.status === "Selesai" || !tk.assignee || !tk.deadline) continue;
      let dd = String(tk.deadline).slice(0, 10);
      dd === tm ? add(tk.assignee, `\u{1F5C2}️ Tugas "${tk.title}" deadline besok`) : dd === td ? add(tk.assignee, `\u{1F5C2}️ Tugas "${tk.title}" deadline hari ini`) : dd < td && add(tk.assignee, `⚠️ Tugas "${tk.title}" terlambat (${dd})`);
    }
    for (let rp of c.rapat || [])
      if (rp.status !== "Dibatalkan" && rp.date === tm) for (let em of new Set([...(rp.attendees || []), rp.byEmail].filter(Boolean))) add(em, `\u{1F4C5} Rapat "${rp.title}" besok pukul ${rp.time} WIB`);
    let pend = (c.accessReq || []).filter((q) => !q.status || q.status === "Menunggu").length + (c.joinReq || []).length;
    pend && leads.forEach((m) => add(m, `\u{1F511} ${pend} pengajuan akses / bergabung menunggu persetujuan`));
    for (let sp of x.speaker || []) {
      let dd = String(sp.date || "").slice(0, 10);
      if (!dd || sp.status === "Batal") continue;
      let h = Math.round((new Date(dd + "T00:00:00Z") - new Date(td + "T00:00:00Z")) / 864e5);
      (h === 3 || h === 1) && leads.forEach((m) => add(m, `\u{1F3A4} ${sp.role || "Pemateri"} ${sp.name} tampil H-${h}${sp.status !== "Konfirmasi" ? " — BELUM konfirmasi" : ""}`));
    }
    let st = String(c.start || "").slice(0, 10);
    if (st === tm || st === td) {
      let need = (x.logistik || []).filter((q) => q.status === "Perlu" || !q.status);
      need.length && leads.forEach((m) => add(m, `\u{1F4E6} ${need.length} perlengkapan belum siap (acara ${st === td ? "hari ini" : "besok"})`));
      for (let q of need) q.pic && /@/.test(q.pic) && add(q.pic, `\u{1F4E6} Siapkan: ${q.item}${q.qty ? " (" + q.qty + ")" : ""}`);
    }
    for (let [em, lines] of Object.entries(box)) {
      await Q(e, [em], { kind: "info", title: `⏰ Pengingat proyek "${c.name}"`, body: lines.slice(0, 8).join(" · ").slice(0, 400), link: "#/proyek/" + c.id }).catch(() => {});
      sent++;
    }
  }
  return { sent };
}
/* MCFITUR-51 — Tab Event proyek: detail event (kategori, tagline, pemateri, provinsi/kota, banner, sampul) */
var MC51_KAT = ["Kajian", "Kelas", "Seminar", "Webinar", "Workshop", "Pelatihan", "Talkshow", "Kegiatan sosial", "Lainnya"];
var MC51_PROV = ["Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi", "Bengkulu", "Sumatera Selatan", "Kepulauan Bangka Belitung", "Lampung", "Banten", "DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur", "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur", "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara", "Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara", "Maluku", "Maluku Utara", "Papua", "Papua Barat", "Papua Barat Daya", "Papua Tengah", "Papua Pegunungan", "Papua Selatan"];
function mc51Cfg(A, body, r) {
  let s = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  "tagline" in body && (A.tagline = s(body.tagline, 120));
  "kat" in body && (A.kat = MC51_KAT.includes(body.kat) ? body.kat : "");
  "prov" in body && (A.prov = MC51_PROV.includes(body.prov) ? body.prov : "");
  "kota" in body && (A.kota = s(body.kota, 80));
  if ("spk" in body) {
    let L = Array.isArray(body.spk) ? body.spk : String(body.spk ?? "").split(/[\n,]/), out = [];
    for (let v of L) (v = s(v, 120)) && !out.some((z) => z.toLowerCase() === v.toLowerCase()) && out.length < 10 && out.push(v);
    A.spk = out;
  }
  for (let [key, label] of [["banner", "banner"], ["cover", "sampul"], ["maps", "Google Maps"]])
    if (key in body) {
      let raw = s(body[key], 600), v = mcXUrl(raw);
      raw && !v && r.bad(`Link ${label} tidak valid`);
      A[key] = v;
    }
}
function mc51Img(u) {
  u = String(u || "");
  let m = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/.exec(u);
  return m ? "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w1600" : u;
}
function mc51Where(c) {
  let s = (c.live || []).find((x) => x.status !== "Dibatalkan");
  if (!s) return "";
  let md = s.mode || "Online", off = [s.venue, s.room, s.address].filter(Boolean).join(", ");
  return md === "Offline" ? off : md === "Hybrid" ? (off ? off + " + online" : "Hybrid (tatap muka + online)") : "Online" + (s.platform ? " · " + s.platform : "");
}
/* MCFITUR-52 — Tiket gratis berjenis, pengaturan order, whitelist, dan prasyarat event */
function mc52Seats(regs, tixId, status) {
  status = status || "Terdaftar";
  return regs.filter((x) => x.status === status && (tixId === void 0 || x.tix === tixId)).reduce((n, x) => n + (x.qty || 1), 0);
}
function mc52Tix(A, id) {
  return (id && ((A || {}).tix || []).find((x) => x.id === id)) || null;
}
function mc52Fits(A, regs, tixId, qty) {
  let q = Number(A.quota) || 0, tk = mc52Tix(A, tixId);
  if (q && mc52Seats(regs) + qty > q) return !1;
  return !(tk && tk.quota && mc52Seats(regs, tk.id) + qty > tk.quota);
}
function mc52Wa(v) {
  let d = String(v || "").replace(/\D/g, "");
  return d.length >= 8 ? d.replace(/^62/, "0").replace(/^(?=8)/, "0") : "";
}
function mc52Mine(regs, em, wa) {
  let w = mc52Wa(wa);
  return regs.filter((x) => x.status !== "Batal" && ((em && re(x.email || "") === em) || (w && mc52Wa(x.wa) === w)));
}
function mc52InList(list, em, wa) {
  let w = mc52Wa(wa);
  return (list || []).some((v) => (em && v === em) || (w && v === w));
}
async function mc52Cfg(A, body, r, e, t, c, regs) {
  let s = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  if ("tix" in body) {
    Array.isArray(body.tix) || r.bad("Format tiket tidak valid");
    body.tix.length > 10 && r.bad("Maksimal 10 jenis tiket");
    let out = [];
    for (let k of body.tix) {
      let name = s(k && k.name, 60);
      name || r.bad("Nama tiket wajib diisi");
      out.some((z) => z.name.toLowerCase() === name.toLowerCase()) && r.bad(`Nama tiket "${name}" dipakai dua kali`);
      let id = /^[a-z0-9]{4,12}$/.test(k.id || "") && (A.tix || []).some((z) => z.id === k.id) ? k.id : mcXCode(6).toLowerCase();
      out.push({ id, name, desc: s(k.desc, 200), quota: Math.max(0, Math.min(1e5, parseInt(k.quota) || 0)), open: k.open !== !1 });
    }
    for (let old of A.tix || []) {
      let used = regs.filter((x) => x.tix === old.id && x.status !== "Batal").length;
      !out.some((z) => z.id === old.id) && used && r.bad(`Tiket "${old.name}" sudah dipakai ${used} peserta. Tutup tiketnya saja, jangan dihapus.`);
    }
    A.tix = out;
  }
  if ("order" in body) {
    let o = body.order || {}, n = (v) => Math.max(1, Math.min(10, parseInt(v) || 1));
    A.order = { self: o.self !== !1, max: n(o.max), perAcc: n(o.perAcc) };
  }
  if ("wl" in body) {
    let w = body.wl || {}, L = Array.isArray(w.list) ? w.list : String(w.list ?? "").split(/[\n,;]+/), out = [];
    for (let v of L) {
      v = String(v || "").trim().toLowerCase();
      let x = /@/.test(v) ? (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? v.slice(0, 120) : "") : mc52Wa(v);
      x && !out.includes(x) && out.push(x);
    }
    out.length > 2e3 && r.bad("Daftar undangan maksimal 2.000 email / nomor WA");
    w.on && !out.length && r.bad("Isi daftar undangan dulu sebelum mengaktifkan whitelist");
    A.wl = { on: !!w.on, list: out };
  }
  if ("pre" in body) {
    let L = Array.isArray(body.pre) ? body.pre : [], out = [];
    L.length > 3 && r.bad("Maksimal 3 event prasyarat");
    for (let id of L) {
      id = String((id && id.id) || id || "");
      if (!/^[a-z0-9]{6,40}$/.test(id) || id === c.id || out.some((z) => z.id === id)) continue;
      let prev = (A.pre || []).find((z) => z.id === id);
      if (prev) {
        out.push(prev);
        continue;
      }
      let p = await mc31MS(e, "proj:" + id, null);
      (p && !p.deleted) || r.bad("Event prasyarat tidak ditemukan");
      r.isK(t) || (p.members || []).some((m) => re(m.email) === re(t.email)) || r.deny("Anda hanya bisa memilih event prasyarat dari proyek yang Anda ikuti");
      out.push({ id, name: s((p.acara && p.acara.title) || p.name, 160) });
    }
    A.pre = out;
  }
}
// MCFITUR-56 (owner approval 12 Des 2026): copy an event's settings from another project into this one.
// Returns a fresh request body built only from the source event; the caller's normal validation (mc51Cfg/mc52Cfg) then applies.
// Never copied: participants, attendance, reviews, certificates, sessions, registration link, deadline. The result is always a draft.
// REC-02B K2 (owner decision 16 Des 2026): copy configuration, not personal data. The whitelist (wl) is never copied; a request
// naming wl is refused (400) before the source is read and before any write, and the destination whitelist is left as it is.
var MC56_PARTS = {
  detail: ["title", "tagline", "kat", "spk", "desc", "place", "maps", "prov", "kota", "banner", "cover"],
  daftar: ["quota", "waitlist", "checkin", "walkin", "askGender", "askCity", "feedback", "showDocs", "wa"],
  tiket: ["tix", "order"],
  pre: ["pre"],
};
async function mc56Copy(e, t, r, c, regs, body) {
  let src = String(body.copyFrom || "");
  /^[a-z0-9]{6,40}$/.test(src) || r.bad("Proyek sumber tidak valid");
  src === c.id && r.bad("Pilih proyek lain sebagai sumber");
  regs.length && r.bad("Proyek ini sudah punya peserta. Salin event hanya bisa ke proyek yang belum punya peserta.");
  Array.isArray(body.copy) && body.copy.includes("wl") && r.bad("Whitelist (daftar undangan) tidak bisa disalin karena berisi data pribadi. Isi whitelist langsung di proyek ini.");
  let p = await mc31MS(e, "proj:" + src, null);
  (p && !p.deleted && !p.deletedAt && !p.trashed) || r.bad("Proyek sumber tidak ditemukan");
  let member = (p.members || []).some((m) => re(m.email) === re(t.email));
  Nt(p, t, r.isK) || (member && mcPjCan(p, t, r, "peserta")) || r.deny("Anda hanya bisa menyalin event dari proyek yang Anda kelola (akses Kelola peserta)");
  let S = p.acara;
  (S && (S.title || S.token)) || r.bad("Proyek sumber belum punya event");
  let parts = Array.isArray(body.copy) ? body.copy.filter((k) => MC56_PARTS[k]) : ["detail", "daftar", "tiket"];
  parts.length || r.bad("Pilih minimal satu bagian yang disalin");
  let out = { on: !1 };
  for (let part of parts)
    for (let key of MC56_PARTS[part]) {
      if (!(key in S)) continue;
      if (key === "tix") out.tix = (S.tix || []).map((k) => ({ name: k.name, desc: k.desc, quota: k.quota, open: k.open }));
      else if (key === "pre") out.pre = (S.pre || []).map((z) => z.id).filter((id) => id !== c.id);
      else out[key] = S[key];
    }
  return out;
}
function mc52Form(A, regs, H) {
  let all = A.tix || [], T = all.filter((x) => x.open), has = all.length > 0, o = A.order || {}, max = o.self === !1 ? o.max || 1 : 1;
  let fit = (k) => mc52Fits(A, regs, k && k.id, 1), room = has ? T.some(fit) : fit(null);
  let open = (!has || T.length > 0) && (room || !!A.waitlist);
  let html = has
    ? `<label>Pilih tiket *</label>${T.map((k, i) => {
        let left = k.quota ? Math.max(0, k.quota - mc52Seats(regs, k.id)) : null, ok = fit(k), dis = !ok && !A.waitlist;
        return `<label class="tk${dis ? " off" : ""}"><input type="radio" name="tix" value="${H(k.id)}"${dis ? " disabled" : ""}${i === T.findIndex((z) => fit(z) || A.waitlist) ? " checked" : ""} required><span><b>${H(k.name)}</b>${k.desc ? `<span class="mut">${H(k.desc)}</span><br>` : ""}<span class="mut">Gratis · ${ok ? (left === null ? "kuota terbuka" : left + " kursi tersisa") : A.waitlist ? "penuh — masuk daftar tunggu" : "penuh"}</span></span></label>`;
      }).join("")}`
    : "";
  max > 1 && (html += `<label>Jumlah tiket (termasuk Anda)</label><select name="qty">${Array.from({ length: max }, (_, i) => `<option value="${i + 1}">${i + 1} orang</option>`).join("")}</select>`);
  let note = (A.wl && A.wl.on ? '<p class="note">\u{1F512} Khusus peserta undangan: gunakan email atau nomor WhatsApp yang didaftarkan panitia.</p>' : "") + ((A.pre || []).length ? `<p class="note">\u{1F517} Khusus peserta yang sudah pernah hadir di: <b>${A.pre.map((p) => H(p.name)).join("</b>, <b>")}</b>.</p>` : "");
  return { open, room, html, note };
}
function mc52Landing(p) {
  let A = p.acara || {}, open = !!(A.on && A.token && !(A.close && new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16) > A.close));
  return { daftar: open ? "/acara/" + A.token : "", banner: A.banner ? mc51Img(A.banner) : "", pemateri: (A.spk || []).join(", ").slice(0, 200) };
}
