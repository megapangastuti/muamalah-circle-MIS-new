/* ===== MCFITUR-20: hapus agenda/rapat (PIC, Pembina, Staff berizin) + sinkron hapus Web <-> Zoom <-> Google Calendar + pengingat Email/WA ===== */
var MC20_KEY = "aksi:hapus-agenda";
var MC20_SCOPE = "Zoom menolak membaca detail meeting. Tambahkan izin meeting:read:meeting:admin di aplikasi Zoom \u201CMuamalah Circle MIS\u201D.";
var mc20Low = (x) => String(x || "").trim().toLowerCase();
var mc20Today = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
async function mc20Grant(e, u) {
  let c = (e.MC_KV && JSON.parse((await e.MC_KV.get("access_cfg")) || "null")) || {},
    p = c.user?.[mc20Low(u.email)];
  if ((p?.hide || []).includes(MC20_KEY)) return !1;
  return !!((p?.show || []).includes(MC20_KEY) && !(p.exp?.[MC20_KEY] && p.exp[MC20_KEY] < mc20Today()));
}
/* hasil: fungsi (divisi, catatanRapat) => boleh hapus? */
async function mc20DelFn(e, u) {
  let k = te(u),
    pem = Mo(u),
    lv = u.level,
    g = lv === "Staff" ? await mc20Grant(e, u).catch(() => !1) : !1,
    me = mc20Low(u.email);
  return (div, rec) => {
    if (k) return !0;
    if (rec && mc20Low(rec.by) === me) return !0;
    if (lv === "Volunteer") return !1;
    if (pem) return !0;
    let mine = !div || div === "koordinator" || div === u.divKey || (rec && rec.division === u.divKey);
    if (lv === "PIC") return !!mine;
    if (lv === "Staff" && g) return !!mine;
    return !1;
  };
}
function mc20Zid(ev) {
  let t = [ev?.location, ev?.description, ...((ev?.conferenceData?.entryPoints || []).map((x) => x.uri))].join(" "),
    m = t.match(/zoom\.us\/(?:j|w|s)\/(\d{9,12})/);
  return m ? m[1] : null;
}
async function mc20ZoomGet(e, id) {
  if (!La(e) || !id) return { st: 0 };
  let tk = await mi(e),
    r = await fetch(`https://api.zoom.us/v2/meetings/${encodeURIComponent(id)}`, { headers: { Authorization: "Bearer " + tk } }),
    j = await r.json().catch(() => ({}));
  return { st: r.status, code: j.code, start: j.start_time || null, topic: j.topic || "" };
}
async function mc20ZoomList(e) {
  let tk = await mi(e),
    u = e.ZOOM_USER || "me",
    ids = new Set(),
    nt = "";
  for (let i = 0; i < 3; i++) {
    let r = await fetch(`https://api.zoom.us/v2/users/${encodeURIComponent(u)}/meetings?type=upcoming&page_size=300${nt ? "&next_page_token=" + encodeURIComponent(nt) : ""}`, { headers: { Authorization: "Bearer " + tk } }),
      j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error("Zoom: daftar meeting tidak bisa dibaca (" + (j.message || r.status) + ")");
    for (let m of j.meetings || []) ids.add(String(m.id));
    nt = j.next_page_token || "";
    if (!nt) break;
  }
  return ids;
}
/* dipanggil di awal us(): cari meeting Zoom dari link di Google Calendar bila jadwal tidak dibuat lewat website */
async function mc20Fill(a, g, cal, id, s) {
  if (s?.zoomId || s?.__noZoom) return s;
  try {
    let st = await M(a, "mc20_sync", { ev: {} }),
      x = st.ev?.[cal + "|" + id];
    if (x?.zid && x.seen) return { ...(s || {}), zoomId: x.zid, title: s?.title || x.title };
    let ev = await g.getEvent(cal, id),
      z = mc20Zid(ev);
    if (!z) return s;
    let r = await mc20ZoomGet(a, z);
    return r.st === 200 ? { ...(s || {}), zoomId: z, title: s?.title || ev.summary } : s;
  } catch {
    return s;
  }
}
async function mc20Log(e, items) {
  if (!items.length) return;
  let L = await M(e, "mc20_synclog", []);
  await U(e, "mc20_synclog", [...items, ...L].slice(0, 40), 90 * 86400);
}
async function mc20Sync(e, opt = {}) {
  let g = Da(e),
    n = Dt(e),
    rep = { at: new Date().toISOString(), by: opt.by || "Otomatis (cron per jam)", checked: 0, calDeleted: [], zoomDeleted: [], warnings: [] };
  if (!(await g.connected().catch(() => !1))) return ((rep.warnings.push("Akun Google komunitas belum terhubung"), rep));
  let { map: P } = await Bt(e, g),
    cals = {};
  for (let [d, c] of Object.entries(P || {})) c && !cals[c] && (cals[c] = d);
  cals[g.calendarId()] || (cals[g.calendarId()] = "koordinator");
  let st = await M(e, "mc20_sync", { ev: {} }),
    old = st.ev || {},
    cur = {},
    okCal = new Set(),
    now = Date.now(),
    from = new Date(now - 6 * 36e5).toISOString(),
    to = new Date(now + 60 * 864e5).toISOString(),
    tk = await g.accessToken(),
    sys = { name: "Sinkron otomatis", email: "" },
    gone = [];
  for (let [cal, div] of Object.entries(cals)) {
    try {
      let r = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(cal)}/events?` +
            new URLSearchParams({ timeMin: from, timeMax: to, singleEvents: "true", showDeleted: "true", maxResults: "250" }),
          { headers: { Authorization: "Bearer " + tk } },
        ),
        j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error?.message || r.status);
      okCal.add(cal);
      for (let ev of j.items || []) {
        let key = cal + "|" + ev.id;
        if (ev.status === "cancelled") {
          old[key] && gone.push(old[key]);
          continue;
        }
        let web = /Website MIS Muamalah Circle/.test(ev.description || ""),
          rec = web ? await M(e, "meet:" + ev.id, null) : null,
          zid = (rec?.zoomId && String(rec.zoomId)) || mc20Zid(ev);
        if (!zid) continue;
        cur[key] = { cal, id: ev.id, zid, div: rec?.division || div, title: ev.summary || "(tanpa judul)", start: ev.start?.dateTime || ev.start?.date, seen: !!(old[key]?.seen || rec?.zoomId), web };
      }
    } catch (x) {
      rep.warnings.push("Kalender " + div + ": " + (x.message || x));
    }
  }
  /* yang dulu ada tapi kini hilang dari daftar (padahal masih dalam rentang waktu) -> pastikan */
  for (let [key, x] of Object.entries(old))
    if (!cur[key] && okCal.has(x.cal) && !gone.includes(x) && x.start && Date.parse(x.start) > now - 6 * 36e5 && Date.parse(x.start) < now + 60 * 864e5)
      try {
        let ev = await g.getEvent(x.cal, x.id);
        ev.status === "cancelled" && gone.push(x);
      } catch (y) {
        /404|410|deleted|not found/i.test(y.message || "") && gone.push(x);
      }
  /* 1) dihapus di Google Calendar -> hapus Zoom + tandai notulensi */
  for (let x of gone) {
    let shared = Object.values(cur).some((c) => c.zid === x.zid),
      rec = await M(e, "meet:" + x.id, null);
    if (rec?.cancelled) continue;
    let res = { warnings: [] };
    try {
      if (rec) res = await us(e, g, n, x.cal, x.id, { ...rec, zoomId: x.seen && !shared ? x.zid : null, __noZoom: !0 }, { ...sys, name: "Sinkron otomatis (dihapus di Google Calendar)" });
      else if (x.seen && !shared) res.zoom = await Nn(e, x.zid);
      rep.calDeleted.push({ title: x.title, start: x.start, zoom: !!res.zoom, warnings: res.warnings || [] });
    } catch (y) {
      rep.warnings.push(x.title + ": " + y.message);
    }
  }
  /* 2) dihapus di Zoom -> hapus di Google Calendar (web ikut hilang karena web membaca Google Calendar) */
  if (La(e)) {
    let Z = null;
    try {
      Z = await mc20ZoomList(e);
    } catch (y) {
      rep.warnings.push(y.message + " — tambahkan izin meeting:read:list_meetings:admin di aplikasi Zoom (opsional, agar lebih hemat).");
    }
    let todo = Object.entries(cur).filter(([, c]) => Date.parse(c.start) > now + 5 * 6e4);
    Z && todo.forEach(([, c]) => Z.has(c.zid) && (c.seen = !0));
    let cand = todo.filter(([, c]) => (Z ? c.seen && !Z.has(c.zid) : !0)).slice(0, Z ? 15 : 12);
    for (let [key, c] of cand) {
      rep.checked++;
      let r = await mc20ZoomGet(e, c.zid).catch(() => ({ st: 0 }));
      if (r.st === 200) {
        c.seen = !0;
        continue;
      }
      if (r.st === 401 || r.st === 403 || r.st === 400) {
        rep.warnings.includes(MC20_SCOPE) || rep.warnings.push(MC20_SCOPE);
        continue;
      }
      if (!(r.st === 404 && c.seen)) continue;
      try {
        let rec = await M(e, "meet:" + c.id, null),
          res = rec ? await us(e, g, n, c.cal, c.id, { ...rec, zoomId: null, __noZoom: !0 }, { ...sys, name: "Sinkron otomatis (meeting dihapus di Zoom)" }) : (await g.deleteEvent(c.cal, c.id), { warnings: [] });
        rep.zoomDeleted.push({ title: c.title, start: c.start, warnings: res.warnings || [] });
        delete cur[key];
      } catch (y) {
        rep.warnings.push(c.title + ": " + y.message);
      }
    }
  }
  rep.tracked = Object.keys(cur).length;
  await U(e, "mc20_sync", { ev: cur, at: rep.at, last: rep }, 120 * 86400);
  await mc20Log(e, [...rep.calDeleted.map((x) => ({ ...x, src: "Google Calendar", at: rep.at })), ...rep.zoomDeleted.map((x) => ({ ...x, src: "Zoom", at: rep.at }))]);
  return rep;
}
/* ---------- pengingat ---------- */
function mc20When(ev) {
  let s = ev.start?.dateTime || ev.start?.date;
  if (!s) return "-";
  return ev.start?.date
    ? new Date(s + "T00:00:00+07:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }) + " (sepanjang hari)"
    : new Date(s).toLocaleString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }) + " WIB";
}
async function mc20SendRemind(e, g, cal, id, opt = {}) {
  if (await mc30Off(e)) throw new Error(MC30_MSG);
  let ev = await g.getEvent(cal, id);
  if (ev.status === "cancelled") throw new Error("Jadwal ini sudah dihapus/dibatalkan");
  let rec = await M(e, "meet:" + id, null),
    link = ev.hangoutLink || (String(ev.location || "").startsWith("http") ? ev.location : "") || (String(ev.description || "").match(/https:\/\/[^\s]*(zoom\.us|meet\.google\.com)\/[^\s]+/) || [])[0] || "",
    mem = await ke(Dt(e)).catch(() => []),
    to = [...new Set([...(ev.attendees || []).filter((x) => !x.resource && x.responseStatus !== "declined").map((x) => mc20Low(x.email)), ...((rec?.invitees || []).map((x) => mc20Low(x.email)))].filter((x) => /@/.test(x)))].slice(0, 60);
  if (!to.length) throw new Error("Jadwal ini belum punya email peserta. Tambahkan lewat “Ubah jadwal”, atau kirim lewat WhatsApp.");
  let origin = e.__origin || (e.PUBLIC_URL || "").replace(/\/$/, ""),
    title = ev.summary || rec?.title || "Agenda",
    lead = opt.lead || "Mengingatkan agenda/rapat berikut. Mohon hadir tepat waktu.",
    body = [lead, "", "\u{1F4C5} " + mc20When(ev), link ? "\u{1F517} " + link : ev.location ? "\u{1F4CD} " + ev.location : "", rec?.password ? "\u{1F511} Passcode: " + rec.password : ""].filter((x) => x !== "").join("\n"),
    msgs = to.map((x) => {
      let nm = mem.find((m) => mc20Low(m.email) === x)?.name || "Bapak/Ibu",
        m = ea(origin, { to: x, greet: nm, subject: "\u{1F514} Pengingat: " + title, heading: "\u{1F514} Pengingat: " + title, intro: body, rows: [], cta: link ? ["Gabung rapat", link] : ["Buka website", origin + "/#/rapat"], why: "Anda tercatat sebagai peserta agenda ini di Website MIS Muamalah Circle." }),
        esc = je(body);
      m.html = m.html.split(esc).join(esc.replace(/\n/g, "<br>"));
      return m;
    }),
    res = await Ze(g, e, msgs);
  await Q(e, to, { kind: "rapat", title: "\u{1F514} Pengingat: " + title, body: mc20When(ev), link: "#/rapat" }).catch(() => {});
  return { sent: res.sent || 0, failed: (res.failed || []).length, to: to.length, title, start: ev.start?.dateTime || ev.start?.date };
}
var MC20_OFFS = [1440, 180, 60];
async function mc20RemindCron(e) {
  if (await mc30Off(e)) return;
  let all = await M(e, "mc20_rmd", {}),
    now = Date.now(),
    g = Da(e),
    ch = !1,
    sent = 0;
  for (let [key, c] of Object.entries(all)) {
    let st = Date.parse(c.start || "");
    if (!st || st < now - 864e5) {
      delete all[key];
      ch = !0;
      continue;
    }
    let due = (c.offs || []).filter((o) => !c.sent?.[o] && now >= st - o * 6e4 && now < st);
    if (!due.length || sent >= 6) continue;
    try {
      let r = await mc20SendRemind(e, g, c.cal, c.id, { lead: due.includes(1440) && !due.includes(60) ? "Mengingatkan: besok ada agenda/rapat berikut." : "Mengingatkan: sebentar lagi agenda/rapat berikut dimulai." });
      c.start = r.start && !/^\d{4}-\d{2}-\d{2}$/.test(r.start) ? r.start : c.start;
      c.sent = { ...(c.sent || {}) };
      for (let o of due) c.sent[o] = new Date().toISOString();
      c.log = [...(c.log || []), { at: new Date().toISOString(), by: "Otomatis", n: r.sent }].slice(-10);
      sent++;
      c.by && (await Q(e, [c.by], { kind: "rapat", title: "\u{1F514} Pengingat email terkirim: " + r.title, body: "Klik untuk mengirim juga lewat WhatsApp (tombol \u{1F514} Pengingat di kartu agenda).", link: "#/rapat" }).catch(() => {}));
    } catch (y) {
      c.err = String(y.message || y).slice(0, 160);
      /dihapus|dibatalkan|404|410/i.test(c.err) && delete all[key];
    }
    ch = !0;
  }
  ch && (await U(e, "mc20_rmd", all, 120 * 86400));
}
async function mc20Hourly(e) {
  await mc20Sync(e).catch((r) => Va(e, "cron:mc20-sync", r.message));
  await mc20RemindCron(e).catch((r) => Va(e, "cron:mc20-pengingat", r.message));
}
async function mc20Api(a, e, url, u, real, notion, google, origin, w) {
  let [, sub, p1] = w,
    d = a.method,
    body = d === "GET" ? {} : await a.json().catch(() => ({})),
    D = await mc20DelFn(e, u),
    can = async (cal, id, div) => {
      let rec = id ? await M(e, "meet:" + id, null) : null;
      return D(rec?.division || div || "", rec);
    };
  if (sub === "sync") {
    if (!(te(u) || u.level === "PIC" || Mo(u))) return V({ error: "Sinkronisasi manual untuk Koordinator, PIC, dan Pembina" }, 403);
    if (d === "GET") return V({ last: (await M(e, "mc20_sync", {})).last || null, log: await M(e, "mc20_synclog", []) });
    if (d === "POST") {
      let lk = await M(e, "mc20_synclock", null);
      if (lk) return V({ error: "Sinkronisasi baru saja dijalankan. Coba lagi 1 menit lagi." }, 429);
      await U(e, "mc20_synclock", 1, 60);
      return V(await mc20Sync(e, { by: u.name }));
    }
  }
  if (sub === "remind") {
    let cal = String(body.cal || url.searchParams.get("cal") || "") || google.calendarId(),
      id = String(body.id || url.searchParams.get("id") || ""),
      div = String(body.div || url.searchParams.get("div") || "");
    if (!id) return V({ error: "Jadwal tidak dikenal" }, 400);
    let key = cal + "|" + id,
      ok = await can(cal, id, div);
    if (d === "GET") {
      let c = (await M(e, "mc20_rmd", {}))[key] || null;
      return V({ can: ok, offs: c?.offs || [], sent: c?.sent || {}, log: c?.log || [], err: c?.err || "" });
    }
    if (!ok) return V({ error: "Pengingat email hanya bisa dikirim Koordinator, Pembina, PIC divisi, pembuat jadwal, atau Staff yang sudah mendapat izin. Anda tetap bisa mengirim lewat WhatsApp." }, 403);
    if (d === "POST" && p1 === "send") {
      let r = await mc20SendRemind(e, google, cal, id, {});
      let all = await M(e, "mc20_rmd", {});
      all[key] = { ...(all[key] || { cal, id, offs: [], sent: {} }), cal, id, start: r.start, title: r.title, log: [...(all[key]?.log || []), { at: new Date().toISOString(), by: u.name, n: r.sent }].slice(-10) };
      await U(e, "mc20_rmd", all, 120 * 86400);
      return V({ ok: !0, ...r });
    }
    if (d === "POST") {
      let offs = (Array.isArray(body.offs) ? body.offs : []).map(Number).filter((x) => MC20_OFFS.includes(x)),
        ev = await google.getEvent(cal, id),
        all = await M(e, "mc20_rmd", {});
      offs.length
        ? (all[key] = { ...(all[key] || {}), cal, id, div, offs, sent: all[key]?.sent || {}, start: ev.start?.dateTime || (ev.start?.date ? ev.start.date + "T08:00:00+07:00" : ""), title: ev.summary || "", by: u.email, at: new Date().toISOString() })
        : delete all[key];
      await U(e, "mc20_rmd", all, 120 * 86400);
      return V({ ok: !0, offs });
    }
  }
  return V({ error: "Tidak ditemukan" }, 404);
}
