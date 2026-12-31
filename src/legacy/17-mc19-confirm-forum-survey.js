/* MCFITUR-19 — konfirmasi Email/WA, forum (lampiran & dibaca), Zoom 40 menit, survei pekanan, badge, siapa online */
var MC19_LV = ["Koordinator", "PIC", "Staff", "Volunteer", "Pembina", "Bendahara"];
var MC19_DAY = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
var MC19_TPL = {
  daftar: {
    Menunggu: {
      subject: "Pendaftaran {sebagai} Muamalah Circle sudah kami terima",
      body: "Terima kasih sudah mendaftar sebagai {sebagai} Muamalah Circle. Data Anda sudah kami terima dan sedang ditinjau Koordinator. Kami akan mengabari hasilnya lewat email / WhatsApp ini.\n\nCek status pendaftaran kapan saja: {link}",
    },
    Diterima: {
      subject: "Selamat! Anda diterima sebagai {sebagai} Muamalah Circle",
      body: "Alhamdulillah, pendaftaran Anda sebagai {sebagai} Muamalah Circle DITERIMA.\n\nCatatan Koordinator: {alasan}\n\nLangkah berikutnya:\n1. Masuk ke dashboard {dashboard} memakai akun Google {email}.\n2. Terima undangan Notion yang dikirim ke {emailNotion}.\n3. Lengkapi profil dan ikuti arahan PIC divisi Anda.\n\nStatus pendaftaran: {link}",
    },
    Ditolak: {
      subject: "Hasil pendaftaran {sebagai} Muamalah Circle",
      body: "Terima kasih atas minat Anda bergabung sebagai {sebagai} Muamalah Circle. Mohon maaf, untuk saat ini pendaftaran Anda belum dapat kami terima.\n\nAlasan: {alasan}\n\nAnda tetap bisa mengikuti kegiatan terbuka kami dan mendaftar kembali di kesempatan berikutnya. Jazakumullahu khairan.\n\nStatus pendaftaran: {link}",
    },
  },
  akses: {
    Menunggu: {
      subject: "Pengajuan akses \"{halaman}\" sedang ditinjau",
      body: "Pengajuan akses Anda ke halaman \"{halaman}\" sudah diterima dan sedang ditinjau Koordinator.\n\nPantau statusnya di: {link}",
    },
    Disetujui: {
      subject: "Akses \"{halaman}\" disetujui",
      body: "Pengajuan akses Anda ke halaman \"{halaman}\" DISETUJUI.\n\nCatatan: {alasan}\nBerlaku sampai: {sampai}\n\nBuka halaman: {link}",
    },
    Ditolak: {
      subject: "Pengajuan akses \"{halaman}\" belum disetujui",
      body: "Mohon maaf, pengajuan akses Anda ke halaman \"{halaman}\" belum dapat disetujui.\n\nAlasan: {alasan}\n\nSilakan hubungi Koordinator bila ada pertanyaan. Detail: {link}",
    },
  },
};
var MC19_SQ = [
  { id: "q1", type: "rating", label: "Bagaimana semangat & kondisi Anda pekan ini?", req: !0 },
  { id: "q2", type: "rating", label: "Seberapa lancar tugas / pekerjaan Anda di Muamalah Circle pekan ini?", req: !0 },
  { id: "q3", type: "text", label: "Apa capaian / pekerjaan terbaik Anda pekan ini?", req: !0 },
  { id: "q4", type: "text", label: "Kendala yang dihadapi & bantuan yang Anda butuhkan", req: !1 },
  { id: "q5", type: "text", label: "Saran / feedback untuk komunitas, Koordinator, atau website", req: !1 },
];
var MC19_SCFG = { on: !0, day: 6, hour: 9, title: "Survei & Feedback Pekanan", intro: "Luangkan 2 menit untuk mengisi survei pekanan. Jawaban Anda membantu Koordinator memahami kondisi tim dan memperbaiki cara kerja kita.", levels: MC19_LV.slice(), questions: MC19_SQ };
var mc19Low = (x) => String(x || "").trim().toLowerCase();
var mc19Str = (x, n) => String(x == null ? "" : x).trim().slice(0, n);
var mc19WA = (w) => {
  let d = String(w || "").replace(/\D/g, "");
  return d.startsWith("0") ? "62" + d.slice(1) : d.startsWith("8") ? "62" + d : d;
};
function mc19Fill(s, v) {
  return String(s || "").replace(/\{(\w+)\}/g, (m, k) => (v[k] != null && v[k] !== "" ? String(v[k]) : k === "alasan" ? "-" : k === "sampai" ? "seterusnya" : ""));
}
async function mc19Tpl(e) {
  let t = await M(e, "mc19_tpl", {});
  let o = {};
  for (let kind of Object.keys(MC19_TPL)) {
    o[kind] = {};
    for (let st of Object.keys(MC19_TPL[kind])) o[kind][st] = { ...MC19_TPL[kind][st], ...((t[kind] || {})[st] || {}) };
  }
  return o;
}
async function mc19CfSet(e) {
  return { auto: !0, autoNew: !0, ...(await M(e, "mc19_cfset", {})) };
}
async function mc19StatTok(e, kind, item) {
  if (item.cfTok) return item.cfTok;
  let tok = (crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "")).slice(0, 24);
  item.cfTok = tok;
  await U(e, "cfstat:" + tok, { kind, id: item.id });
  return tok;
}
async function mc19Vars(e, kind, item, origin) {
  let base = (origin || e.__origin || e.PUBLIC_URL || "").replace(/\/$/, "");
  if (kind === "daftar") {
    let tok = await mc19StatTok(e, kind, item);
    return {
      nama: item.name,
      sebagai: item.as === "pengurus" ? "pengurus" : "relawan",
      email: item.email,
      emailNotion: item.notionEmail || item.email,
      wa: item.wa,
      status: item.status,
      alasan: item.reason || "",
      oleh: item.decidedBy || "",
      dashboard: base,
      link: base + "/status-daftar/" + tok,
    };
  }
  return {
    nama: item.name,
    halaman: item.label,
    email: item.email,
    status: item.status,
    alasan: item.reason || "",
    sampai: item.until || "",
    oleh: item.decidedBy || "",
    dashboard: base,
    link: base + "/" + (item.status === "Disetujui" && item.link ? item.link : "#/akses-request"),
  };
}
async function mc19Item(e, kind, id) {
  return await M(e, (kind === "daftar" ? "daftar:" : "aksesreq:") + id, null);
}
async function mc19Save(e, kind, item) {
  await U(e, (kind === "daftar" ? "daftar:" : "aksesreq:") + item.id, item);
}
async function mc19SendMail(e, google, origin, to, name, subject, body, cta) {
  if (await mc30Off(e)) throw new Error(MC30_MSG);
  if (!(await google.connected().catch(() => !1))) throw new Error("Google (Gmail) belum tersambung. Sambungkan di Pengaturan / Pusat Kendali.");
  let m = ea(origin, { to, greet: name || "Bapak/Ibu", subject, heading: subject, intro: body, rows: [], cta: cta || ["Buka website", origin + "/"], why: "Anda menerima email ini dari Muamalah Circle." }),
    esc = je(body);
  m.html = m.html.split(esc).join(esc.replace(/\n/g, "<br>"));
  let res = await Ze(google, e, [m]);
  if (res.off) throw new Error(MC30_MSG);
  if (res.personOff) throw new Error("Penerima ini mematikan email notifikasinya. Email tidak dikirim \u2014 kirim lewat WhatsApp.");
  if (!res.sent) throw new Error("Email gagal dikirim: " + ((res.failed || [])[0]?.error || "Gmail menolak"));
  return !0;
}
async function mc19AutoMail(e, kind, item, origin) {
  try {
    let set = await mc19CfSet(e);
    if (item.status === "Menunggu" ? !set.autoNew : !set.auto) return;
    let g = Da(e),
      tpl = (await mc19Tpl(e))[kind][item.status];
    if (!tpl || !item.email) return;
    let v = await mc19Vars(e, kind, item, origin),
      sub = mc19Fill(tpl.subject, v),
      body = mc19Fill(tpl.body, v);
    await mc19SendMail(e, g, v.dashboard, item.email, item.name, sub, body, [kind === "daftar" ? "Lihat status pendaftaran" : "Buka dashboard", v.link]);
    item.cfLog = [...(item.cfLog || []), { ch: "email", at: new Date().toISOString(), by: "Otomatis", st: item.status, auto: !0 }].slice(-30);
    await mc19Save(e, kind, item);
  } catch (err) {
    item.cfLog = [...(item.cfLog || []), { ch: "email", at: new Date().toISOString(), by: "Otomatis", st: item.status, auto: !0, err: String(err.message || err).slice(0, 160) }].slice(-30);
    await mc19Save(e, kind, item).catch(() => {});
  }
}
function mc19StatusPage(item, kind) {
  let H = (x) => String(x == null ? "" : x).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let st = item ? item.status : "",
    col = st === "Diterima" ? "#0D5C48" : st === "Ditolak" ? "#B3261E" : "#B26508",
    ico = st === "Diterima" ? "✅" : st === "Ditolak" ? "❌" : "⏳",
    msg = !item
      ? "Link status tidak ditemukan atau sudah tidak berlaku."
      : st === "Diterima"
        ? "Selamat! Pendaftaran Anda diterima. Silakan cek email untuk langkah berikutnya, lalu masuk ke dashboard dengan akun Google yang Anda daftarkan."
        : st === "Ditolak"
          ? "Mohon maaf, pendaftaran Anda belum dapat diterima saat ini."
          : "Pendaftaran Anda sudah kami terima dan sedang ditinjau Koordinator. Kami akan mengabari lewat email / WhatsApp.",
    d = (x) => (x ? new Date(x).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "-");
  return new Response(
    `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Status Pendaftaran · Muamalah Circle</title><style>body{margin:0;font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif;background:#F4F7F5;color:#16241F}.w{max-width:560px;margin:0 auto;padding:28px 16px}.c{background:#fff;border-radius:16px;box-shadow:0 6px 24px rgba(13,92,72,.08);padding:24px}.h{display:flex;gap:10px;align-items:center;margin-bottom:14px}.h img{width:44px;height:44px}.b{display:inline-block;padding:4px 12px;border-radius:99px;color:#fff;font-weight:700;background:${col}}.kv{display:grid;grid-template-columns:140px 1fr;gap:6px 12px;margin:16px 0;font-size:14px}.kv div:nth-child(odd){color:#5B6B65}.n{background:#F6F8F7;border-left:3px solid ${col};padding:10px 12px;border-radius:0 8px 8px 0;margin-top:12px}a.btn{display:inline-block;margin-top:16px;background:#0D5C48;color:#fff;text-decoration:none;padding:10px 16px;border-radius:10px;font-weight:600}.f{color:#7A8A84;font-size:12px;text-align:center;margin-top:16px}</style></head><body><div class="w"><div class="c"><div class="h"><img src="/logo.png" alt="" onerror="this.remove()"><div><b>Muamalah Circle</b><div style="font-size:12px;color:#B26508;font-weight:700">STATUS PENDAFTARAN</div></div></div>${
      item
        ? `<div style="font-size:30px">${ico}</div><h2 style="margin:6px 0">${H(item.name)}</h2><span class="b">${H(st)}</span><p>${msg}</p><div class="kv"><div>Mendaftar sebagai</div><div>${item.as === "pengurus" ? "Pengurus" : "Relawan"}</div><div>Email</div><div>${H(String(item.email).replace(/^(.{2}).*(@.*)$/, "$1•••$2"))}</div><div>Tanggal daftar</div><div>${H(d(item.created))}</div>${item.decidedAt ? `<div>Diputuskan</div><div>${H(d(item.decidedAt))}</div>` : ""}</div>${item.reason ? `<div class="n"><b>${st === "Diterima" ? "Catatan" : "Alasan"}:</b> ${H(item.reason)}</div>` : ""}${st === "Diterima" ? '<a class="btn" href="/">Masuk ke dashboard →</a>' : ""}`
        : `<h2>Tidak ditemukan</h2><p>${msg}</p>`
    }</div><div class="f">Halaman ini hanya bisa dibuka lewat link pribadi Anda.</div></div></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  );
}
async function mc19StatusRoute(e, tok) {
  let ref = /^[a-z0-9]{10,40}$/.test(tok) ? await M(e, "cfstat:" + tok, null) : null,
    item = ref ? await mc19Item(e, ref.kind, ref.id) : null;
  return mc19StatusPage(item && item.cfTok === tok ? item : null, ref?.kind);
}
/* --- survei pekanan --- */
async function mc19SCfg(e) {
  let c = { ...MC19_SCFG, ...(await M(e, "mc19_survey", {})) };
  (!Array.isArray(c.questions) || !c.questions.length) && (c.questions = MC19_SQ);
  (!Array.isArray(c.levels) || !c.levels.length) && (c.levels = MC19_LV.slice());
  return c;
}
function mc19Period(cfg, now) {
  let w = new Date((now || Date.now()) + 7 * 36e5),
    day = Number(cfg.day) || 0,
    hr = Math.max(0, Math.min(23, Number(cfg.hour) || 0)),
    back = (w.getUTCDay() - day + 7) % 7,
    p = new Date(Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate() - back, hr));
  p > w && (p = new Date(p.getTime() - 7 * 864e5));
  return { id: p.toISOString().slice(0, 10), openAt: new Date(p.getTime() - 7 * 36e5).toISOString() };
}
async function mc19SDue(e, u, cfg) {
  if (!cfg.on || !u || u.viewAs) return null;
  if (!cfg.levels.includes(u.level)) return null;
  let p = mc19Period(cfg);
  if (cfg.since && p.openAt < cfg.since) return null;
  let r = await M(e, "mc19_sr:" + p.id + ":" + mc19Low(u.email), null);
  return r ? null : { period: p.id, title: cfg.title, intro: cfg.intro, questions: cfg.questions };
}
async function mc19SList(e, period) {
  let out = [];
  if (!e.MC_KV?.list) return out;
  let cur;
  do {
    let L = await e.MC_KV.list({ prefix: "mc19_sr:" + period + ":", cursor: cur });
    for (let k of L.keys) {
      let v = await M(e, k.name, null);
      v && out.push(v);
    }
    cur = L.list_complete ? null : L.cursor;
  } while (cur);
  return out;
}
/* --- online & badge --- */
/* MCFITUR-31 T4 (F1 option A): online presence ("Sedang online") temporarily disabled to save KV reads/writes.
   Re-enable: change !1 to !0 on the next line (no migration; the existing "mc19_online" key is never touched while disabled). */
var MC31_PRESENCE = !1;
async function mc19Online(e, u, route, write) {
  if (!MC31_PRESENCE) return [];
  let now = Date.now(),
    on = await M(e, "mc19_online", {}),
    me = mc19Low(u.email),
    cur = on[me],
    changed = !1;
  if (write && (!cur || now - Date.parse(cur.at) > 12e4 || (route && cur.r !== route && now - Date.parse(cur.at) > 3e4))) {
    on[me] = { n: u.name, lv: u.level, d: u.divisi || "", at: new Date(now).toISOString(), r: String(route || "").slice(0, 80), s: cur && now - Date.parse(cur.at) < 6e5 ? cur.s || cur.at : new Date(now).toISOString() };
    changed = !0;
  }
  for (let [k, v] of Object.entries(on)) now - Date.parse(v.at) > 36e5 && (delete on[k], (changed = !0));
  changed && (await U(e, "mc19_online", on, 2 * 86400));
  return Object.entries(on)
    .filter(([, v]) => now - Date.parse(v.at) < 3e5)
    .map(([k, v]) => ({ email: k, name: v.n, level: v.lv, divisi: v.d, at: v.at, since: v.s, route: v.r }))
    .sort((a, b) => String(a.name).localeCompare(String(b.name)));
}
function mc19Key(link) {
  let h = String(link || "");
  if (!h.startsWith("#/")) return null;
  let [p, q] = h.slice(2).split("?"),
    seg = p.split("/").filter(Boolean),
    tab = new URLSearchParams(q || "").get("tab") || "";
  return { menu: "#/" + (seg[0] === "divisi" && seg[1] ? "divisi/" + seg[1] : seg[0] || ""), path: "#/" + seg.join("/"), tab, proj: seg[0] === "proyek" && seg[1] ? seg[1] : "" };
}
async function mc19Badges(e, u) {
  let L = await M(e, "notif:" + mc19Low(u.email), []),
    menu = {},
    proj = {};
  for (let n of L) {
    if (n.read) continue;
    let k = mc19Key(n.link);
    if (!k) continue;
    menu[k.menu] = (menu[k.menu] || 0) + 1;
    if (k.proj) {
      let p = (proj[k.proj] ||= { total: 0, tabs: {} });
      p.total++;
      let tb = k.tab || "ringkasan";
      p.tabs[tb] = (p.tabs[tb] || 0) + 1;
    }
  }
  return { menu, proj, unread: L.filter((n) => !n.read).length };
}
/* --- Zoom --- */
async function mc19ZoomPlan(e, force) {
  let st = await M(e, "mc19_zoom", {}),
    mode = st.mode || "auto";
  if (!La(e)) return { ...st, mode, configured: !1, plan: mode === "auto" ? "unknown" : mode };
  if (force || !st.at || Date.now() - Date.parse(st.at) > 6 * 36e5) {
    let prev = st.detected;
    try {
      let tk = await mi(e),
        r = await fetch(`https://api.zoom.us/v2/users/${encodeURIComponent(e.ZOOM_USER || "me")}`, { headers: { Authorization: "Bearer " + tk } }),
        j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.message || "HTTP " + r.status);
      st.type = j.type;
      st.detected = Number(j.type) === 1 ? "basic" : "licensed";
      st.account = j.email || "";
      st.err = "";
    } catch (err) {
      st.err = String(err.message || err).slice(0, 200);
    }
    st.at = new Date().toISOString();
    st.changed = prev && st.detected && prev !== st.detected ? { from: prev, to: st.detected, at: st.at } : st.changed || null;
    await U(e, "mc19_zoom", st);
    if (prev && st.detected && prev !== st.detected && mode === "auto") await mc19ZoomAlert(e, st.detected).catch(() => {});
  }
  return { ...st, mode, configured: !0, plan: mode !== "auto" ? mode : st.detected || "unknown" };
}
async function mc19ZoomAlert(e, plan) {
  let t = Dt(e),
    list = await ke(t),
    to = list.filter((x) => x.active && x.level === "Koordinator").map((x) => x.email);
  for (let op of (await mcKOps(e)).list || []) to.push(op);
  await Q(e, to, plan === "basic"
    ? { kind: "akun", title: "⚠️ Akun Zoom komunitas kembali ke paket GRATIS (Basic)", body: "Rapat Zoom dengan 3+ peserta akan berhenti otomatis di menit ke-40. Saatnya memperpanjang / membayar langganan Zoom, atau siapkan link lanjutan saat rapat.", link: "#/kendali?tab=zoom" }
    : { kind: "info", title: "✅ Akun Zoom komunitas sudah berbayar (Pro)", body: "Batas 40 menit tidak berlaku lagi untuk rapat Zoom.", link: "#/rapat" });
}
async function mc19ZoomNow(e, google, plan) {
  if (plan !== "basic" || !google) return [];
  let cache = typeof caches < "u" ? caches.default : null,
    key = new Request("https://mc-cache.local/mc19-zoomnow"),
    hit = cache ? await cache.match(key).catch(() => null) : null;
  if (hit) return await hit.json();
  let out = [];
  try {
    if (await google.connected().catch(() => !1)) {
      let now = Date.now(),
        L = await google.listEvents({ from: new Date(now - 50 * 6e4).toISOString(), to: new Date(now + 6e4).toISOString(), max: 50 }).catch(() => ({ items: [] })),
        fx = (l) => (l && l.length > 10 && !/[zZ]|[+-]\d\d:?\d\d$/.test(l) ? l + "+07:00" : l);
      for (let s of L.items || []) {
        if (s.status === "cancelled") continue;
        let txt = (s.location || "") + " " + (s.description || ""),
          zl = txt.match(/https?:\/\/[\w.-]*zoom\.us\/\S+/)?.[0];
        if (!zl) continue;
        let st = new Date(fx(s.start?.dateTime) || s.start?.date).getTime(),
          en = new Date(fx(s.end?.dateTime) || s.end?.date).getTime(),
          mins = (now - st) / 6e4;
        if (!(mins >= 0 && mins <= 45 && en - st > 40 * 6e4)) continue;
        let m = await M(e, "meet:" + s.id, null),
          // MCFITUR-70: an unknown guest list is not "no guests"
          unk = mc70Partial(s) || (!(s.attendees || []).length && /Website MIS Muamalah Circle/.test(s.description || "") && (await mc70Unknown(e, s.id, m)));
        out.push({ ...(unk ? { unk } : {}), id: s.id, title: s.summary || m?.title || "Rapat", start: new Date(st).toISOString(), end: new Date(en).toISOString(), link: zl.replace(/[)>\]"',.]+$/, ""), by: mc19Low(m?.by || s.creator?.email || ""), att: (s.attendees || []).map((x) => mc19Low(x.email)) });
      }
    }
  } catch {}
  cache && (await cache.put(key, new Response(JSON.stringify(out), { headers: { "Content-Type": "application/json", "Cache-Control": "max-age=60" } })).catch(() => {}));
  return out;
}
/* --- forum --- */
async function mc19Proj(e, pid, u) {
  let c = await mcPjFind(e, pid, {});
  if (!c) throw new ze(404, "Proyek tidak ditemukan");
  rs(c, u, te) || ae("Khusus anggota tim proyek");
  return c;
}
async function mc19ReadMark(e, c, u, write) {
  let key = "pjread:" + c.id,
    R = await M(e, key, {}),
    me = mc19Low(u.email),
    now = new Date().toISOString();
  if (write && (!R[me] || Date.now() - Date.parse(R[me].at) > 15e3)) {
    R[me] = { at: now, n: u.name };
    await U(e, key, R);
  }
  let mem = new Set(c.members.map((x) => mc19Low(x.email)));
  return Object.fromEntries(Object.entries(R).filter(([k]) => mem.has(k)));
}
/* --- router /api/mc19/... --- */
async function mc19Api(a, e, url, u, real, notion, google, origin, w) {
  let [, sub, p1, p2] = w,
    d = a.method,
    isK = te(u),
    isOp = !u.viewAs && (await mcKIsOp(e, real).catch(() => !1)),
    body = d === "GET" || /multipart/.test(a.headers.get("Content-Type") || "") ? {} : await a.json().catch(() => ({}));
  if (sub === "ping" && d === "GET") {
    let route = String(url.searchParams.get("r") || "").slice(0, 80),
      [online, badges, scfg, zp] = await Promise.all([mc19Online(e, real, route, !u.viewAs), mc19Badges(e, u), mc19SCfg(e), mc19ZoomPlan(e, !1).catch(() => ({}))]),
      plan = zp.plan || "unknown",
      me = mc19Low(u.email),
      zn = (await mc19ZoomNow(e, google, plan)).filter((m) => isK || m.by === me || mc70Invited(m.att, u) || (!m.att.length && !m.unk));
    isK || online.forEach((o) => delete o.route);
    return V({ online, badges, survey: await mc19SDue(e, u, scfg), zoom: { plan, now: zn }, isK, isOp, ...(MC31_PRESENCE ? {} : { presenceOff: !0 }) });
  }
  if (sub === "seen" && d === "POST") {
    let k = mc19Key(body.route);
    if (!k) return V({ ok: !0 });
    let key = "notif:" + mc19Low(u.email),
      L = await mcRelNotifRead(e, key),
      n = 0;
    for (let x of L) {
      if (x.read) continue;
      let q = mc19Key(x.link);
      q && q.path === k.path && (k.proj ? (q.tab || "ringkasan") === (k.tab || "ringkasan") : !k.tab || !q.tab || q.tab === k.tab) && ((x.read = !0), n++);
    }
    n && (await mcRelNotifWrite(e, key, L));
    return V({ ok: !0, marked: n, badges: await mc19Badges(e, u) });
  }
  /* konfirmasi pendaftaran / akses */
  if (sub === "cf") {
    let kind = p1 === "akses" ? "akses" : p1 === "daftar" ? "daftar" : "";
    if (p1 === "tpl") {
      if (d === "GET") return V({ tpl: await mc19Tpl(e), set: await mc19CfSet(e), def: MC19_TPL, isK });
      isK || ae("Template konfirmasi diatur Koordinator");
      let cur = await M(e, "mc19_tpl", {});
      for (let kd of Object.keys(MC19_TPL))
        for (let st of Object.keys(MC19_TPL[kd])) {
          let x = body.tpl?.[kd]?.[st];
          if (!x) continue;
          (cur[kd] ||= {})[st] = { subject: mc19Str(x.subject, 200), body: mc19Str(x.body, 3e3), wa: mc19Str(x.wa, 3e3) };
        }
      await U(e, "mc19_tpl", cur);
      body.set && (await U(e, "mc19_cfset", { auto: body.set.auto !== !1, autoNew: body.set.autoNew !== !1 }));
      return V({ ok: !0, tpl: await mc19Tpl(e), set: await mc19CfSet(e) });
    }
    kind || se("Jenis konfirmasi tidak dikenal");
    isK || ae("Konfirmasi ke pendaftar khusus Koordinator");
    let item = await mc31MS(e, (kind === "daftar" ? "daftar:" : "aksesreq:") + p2, null);
    item || se("Data tidak ditemukan");
    let wa = item.wa || "";
    if (kind === "akses" && !wa) wa = ((await ke(notion)).find((x) => mc19Low(x.email) === mc19Low(item.email)) || {}).wa || "";
    let tplAll = await mc19Tpl(e),
      st = body.status || item.status,
      tpl = tplAll[kind][st] || tplAll[kind][item.status] || Object.values(tplAll[kind])[0],
      v = await mc19Vars(e, kind, item, origin);
    if (d === "GET" || body.preview) {
      await mc19Save(e, kind, item);
      return V({
        item: { id: item.id, name: item.name, email: item.email, wa, waNum: mc19WA(wa), status: item.status, cfLog: item.cfLog || [] },
        link: v.link,
        email: { subject: mc19Fill(tpl.subject, v), body: mc19Fill(tpl.body, v) },
        wa: { text: mc19Fill(tpl.wa || "Assalamu'alaikum {nama},\n\n" + tpl.body + "\n\n— Koordinator Muamalah Circle", v) },
        vars: Object.keys(v),
      });
    }
    if (body.ch === "email") {
      let sub2 = mc19Str(body.subject, 200) || mc19Fill(tpl.subject, v),
        txt = mc19Str(body.body, 4e3) || mc19Fill(tpl.body, v);
      item.email || se("Email penerima kosong");
      await mc19SendMail(e, google, v.dashboard, item.email, item.name, sub2, txt, [kind === "daftar" ? "Lihat status pendaftaran" : "Buka dashboard", v.link]);
    } else if (body.ch !== "wa" && body.ch !== "link") se("Pilih Email atau WhatsApp");
    item.cfLog = [...(item.cfLog || []), { ch: body.ch, at: new Date().toISOString(), by: u.name, st: item.status }].slice(-30);
    await mc19Save(e, kind, item);
    return V({ ok: !0, cfLog: item.cfLog });
  }
  /* forum: lampiran & dibaca */
  if (sub === "fread") {
    let c = await mc19Proj(e, p1, u);
    return V({ read: await mc19ReadMark(e, c, u, d === "POST" && !u.viewAs) });
  }
  if (sub === "fup" && d === "POST") {
    let c = await mc19Proj(e, p1, u),
      { files } = await ia(a);
    files.length || se("Pilih file terlebih dahulu");
    files.length > 6 && se("Maksimal 6 file sekali kirim");
    for (let f of files) f.file.size > 15 * 1024 * 1024 && se(`File "${f.file.name}" lebih dari 15 MB`);
    (await google.connected().catch(() => !1)) || se("Google Drive belum tersambung");
    let root = await google.findOrCreateFolder("Lampiran Forum Proyek", e.DRIVE_ROOT_FOLDER_ID || Be),
      fold = c.mc19Folder || (await google.findOrCreateFolder(String(c.name || c.id).slice(0, 80), root)),
      out = [];
    for (let f of files) {
      let r = await google.upload(f.file, fold);
      out.push({ id: r.id, name: mc19Str(r.name || f.file.name, 120), url: r.url, type: mc19Str(f.file.type, 60), size: f.file.size });
    }
    let al = await M(e, "pjfiles:" + c.id, []);
    await U(e, "pjfiles:" + c.id, [...al, ...out.map((x) => x.id)].slice(-500));
    return V({ ok: !0, files: out });
  }
  if (sub === "fimg" && d === "GET") {
    let c = await mc19Proj(e, p1, u),
      al = await M(e, "pjfiles:" + c.id, []);
    if (!al.includes(p2)) return new Response("Tidak ditemukan", { status: 404 });
    let tk = await google.accessToken(),
      meta = await google.fileMeta(p2, "id,mimeType,thumbnailLink,size"),
      r = null;
    if (meta.thumbnailLink && url.searchParams.get("full") !== "1") {
      let y = await fetch(meta.thumbnailLink.replace(/=s\d+$/, "=s900"), { headers: { Authorization: "Bearer " + tk } });
      y.ok && (r = y);
    }
    if (!r && String(meta.mimeType).startsWith("image/") && Number(meta.size || 0) < 15e6) {
      let y = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(p2)}?alt=media&supportsAllDrives=true`, { headers: { Authorization: "Bearer " + tk } });
      y.ok && (r = y);
    }
    if (!r) return new Response("Pratinjau tidak tersedia", { status: 404 });
    return new Response(r.body, { headers: { "Content-Type": r.headers.get("Content-Type") || "image/jpeg", "Cache-Control": "private, max-age=86400" } });
  }
  /* zoom */
  if (sub === "zoom") {
    if (d === "GET") return V({ ...(await mc19ZoomPlan(e, url.searchParams.get("force") === "1" && (isK || isOp))), isK, isOp });
    if (p1 === "mode" && d === "POST") {
      isK || isOp || ae("Khusus Koordinator / operator");
      let st = await M(e, "mc19_zoom", {});
      st.mode = ["auto", "basic", "licensed"].includes(body.mode) ? body.mode : "auto";
      await U(e, "mc19_zoom", st);
      return V(await mc19ZoomPlan(e, !1));
    }
    if (p1 === "lanjut" && d === "POST") {
      La(e) || se("Zoom belum diatur di Cloudflare");
      let ev = (await mc19ZoomNow(e, google, "basic")).find((m) => m.id === body.id),
        me = mc19Low(u.email);
      ev || se("Rapat tidak ditemukan / sudah lewat");
      isK || ev.by === me || mc70Invited(ev.att, u) || ae("Khusus peserta rapat");
      let key = "mc19_zl:" + ev.id,
        had = await M(e, key, null);
      if (had) return V({ ok: !0, meeting: had, reused: !0 });
      let w0 = new Date(Date.now() + 7 * 36e5 + 6e4).toISOString().slice(0, 19),
        z = await Mn(e, { topic: ev.title + " (lanjutan)", startLocal: w0, duration: 40, agenda: "Lanjutan rapat karena batas 40 menit Zoom gratis." }),
        mt = { join_url: z.join_url, password: z.password, start_url: z.start_url, by: u.name, at: new Date().toISOString() };
      await U(e, key, mt, 86400);
      let to = [...new Set([...ev.att, ev.by].filter(Boolean))];
      to.length && (await Q(e, to, { kind: "info", title: `\u{1F501} Link Zoom lanjutan: ${ev.title}`, body: `Zoom gratis berhenti di menit 40. Pindah ke link ini: ${z.join_url}${z.password ? " · passcode " + z.password : ""}`, link: "#/rapat", exclude: u.email }).catch(() => {}));
      return V({ ok: !0, meeting: mt });
    }
  }
  /* survei pekanan */
  if (sub === "survei") {
    let cfg = await mc19SCfg(e);
    if (!p1 && d === "GET") return V({ due: await mc19SDue(e, u, cfg) });
    if (p1 === "isi" && d === "POST") {
      u.viewAs && ae("Mode Lihat sebagai tidak bisa mengisi survei");
      let p = mc19Period(cfg);
      String(body.period || p.id) === p.id || se("Periode survei sudah berganti. Muat ulang halaman.");
      let ans = {};
      for (let q of cfg.questions) {
        let x = body.answers?.[q.id];
        x = q.type === "rating" ? Math.max(0, Math.min(5, Math.round(Number(x) || 0))) : q.type === "choice" ? (q.options || []).includes(x) ? x : "" : mc19Str(x, 2e3);
        q.req && !x && se(`Pertanyaan wajib: "${q.label}"`);
        ans[q.id] = x;
      }
      await U(e, "mc19_sr:" + p.id + ":" + mc19Low(u.email), { email: mc19Low(u.email), name: u.name, level: u.level, divisi: u.divisi || "", at: new Date().toISOString(), ans }, 400 * 86400);
      return V({ ok: !0 });
    }
    isK || isOp || ae("Pengaturan & hasil survei khusus Koordinator / operator");
    if (p1 === "cfg" && d === "GET") return V({ cfg, def: MC19_SCFG, period: mc19Period(cfg), days: MC19_DAY, levels: MC19_LV });
    if (p1 === "cfg" && d === "POST") {
      let n = body.cfg || {},
        qs = (Array.isArray(n.questions) ? n.questions : [])
          .slice(0, 15)
          .map((q, i) => ({ id: /^[a-z0-9]{1,12}$/i.test(q.id || "") ? q.id : "q" + (i + 1) + Math.random().toString(36).slice(2, 5), type: ["rating", "text", "choice"].includes(q.type) ? q.type : "text", label: mc19Str(q.label, 240), req: !!q.req, options: q.type === "choice" ? (Array.isArray(q.options) ? q.options : String(q.options || "").split(/\n|,/)).map((o) => mc19Str(o, 80)).filter(Boolean).slice(0, 10) : void 0 }))
          .filter((q) => q.label),
        was = await M(e, "mc19_survey", {}),
        c2 = { on: n.on !== !1, day: Math.max(0, Math.min(6, Number(n.day) || 0)), hour: Math.max(0, Math.min(23, Number(n.hour) || 0)), title: mc19Str(n.title, 120) || MC19_SCFG.title, intro: mc19Str(n.intro, 600), levels: (Array.isArray(n.levels) ? n.levels : []).filter((x) => MC19_LV.includes(x)), questions: qs.length ? qs : MC19_SQ, by: u.name, at: new Date().toISOString() };
      c2.levels.length || (c2.levels = MC19_LV.slice());
      c2.since = was.since || new Date(Date.now() - 864e5 * 8).toISOString();
      await U(e, "mc19_survey", c2);
      return V({ ok: !0, cfg: c2, period: mc19Period(c2) });
    }
    if (p1 === "hasil" && d === "GET") {
      let per = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("p") || "") ? url.searchParams.get("p") : mc19Period(cfg).id,
        rows = await mc19SList(e, per),
        mem = (await ke(notion)).filter((x) => x.active && cfg.levels.includes(x.level)),
        done = new Set(rows.map((x) => x.email)),
        weeks = [];
      for (let i = 0; i < 8; i++) weeks.push(mc19Period(cfg, Date.parse(mc19Period(cfg).openAt) - i * 7 * 864e5 + 6e4).id);
      return V({ period: per, weeks, cfg, rows: rows.sort((a, b) => String(a.at).localeCompare(String(b.at))), belum: mem.filter((x) => !done.has(mc19Low(x.email))).map((x) => ({ name: x.name, email: x.email, level: x.level, divisi: x.divisi, wa: mc19WA(x.wa) })), target: mem.length });
    }
  }
  return V({ error: "Tidak ditemukan" }, 404);
}
async function mc19Hourly(e) {
  if (La(e)) await mc19ZoomPlan(e, !0).catch(() => {});
  let cfg = await mc19SCfg(e);
  if (!cfg.on) return;
  let p = mc19Period(cfg);
  if (cfg.since && p.openAt < cfg.since) return;
  if (Date.now() - Date.parse(p.openAt) > 3 * 36e5) return;
  if (await M(e, "mc19_srsent:" + p.id, null)) return;
  await U(e, "mc19_srsent:" + p.id, 1, 30 * 86400);
  let list = (await ke(Dt(e))).filter((x) => x.active && cfg.levels.includes(x.level)).map((x) => x.email);
  await Q(e, list, { kind: "info", title: "\u{1F4DD} " + cfg.title + " sudah dibuka", body: "Wajib diisi sebelum melanjutkan aktivitas di dashboard. Hanya ±2 menit.", link: "#/" }).catch(() => {});
}
