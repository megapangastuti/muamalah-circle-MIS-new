var MC_LBDEF = ["PIC", "Staff", "Volunteer"];
function mcAcc38(c) {
  if (c && typeof c === "object" && (c.ver || 0) < 38 && c.hide && typeof c.hide === "object") {
    c = { ...c, hide: { ...c.hide } };
    for (const L of MC_LBDEF)
      Array.isArray(c.hide[L]) && !c.hide[L].includes("leaderboard") && (c.hide[L] = [...c.hide[L], "leaderboard"]);
  }
  return c;
}
function mcLBOkC(c, u) {
  if (!u || u.level === "Koordinator") return !0;
  c = mcAcc38(c || {}) || {};
  const p = c.user?.[String(u.email || "").toLowerCase()],
    today = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
  if ((p?.hide || []).includes("leaderboard")) return !1;
  if ((p?.show || []).includes("leaderboard") && !(p.exp?.leaderboard && p.exp.leaderboard < today)) return !0;
  const Ls = [u.level, ...((u.roles || []).includes("Bendahara") ? ["Bendahara"] : [])];
  return !Ls.some((L) => (c.hide?.[L] ?? (MC_LBDEF.includes(L) ? ["leaderboard"] : [])).includes("leaderboard"));
}
// MCFITUR-47 rev5 (owner decision 11 Dec 2026): only Koordinator receives the detailed rapot (task counts,
// on-time rates, check-ins, point breakdown). Everyone else gets ranking only: rank, name, level/divisi, points.
// The caller's own award keeps its detail so the winner can still open the certificate.
function mcLBSlim(c, announced, u) {
  const me = String(u?.email || "").toLowerCase(),
    own = (p) => !!p && String(p.email || "").toLowerCase() === me,
    row = (p) => ({ rank: p.rank, name: p.name, level: p.level, divisi: p.divisi, divKey: p.divKey, score: p.score, ...(own(p) ? { email: p.email, me: !0 } : {}) }),
    award = (p) => (!p ? null : own(p) ? { ...p, divs: void 0, me: !0 } : { name: p.name, level: p.level, divisi: p.divisi, score: p.score }),
    awards = {},
    perDiv = {};
  for (const [k, p] of Object.entries(c.awards || {})) awards[k] = award(p);
  for (const [k, p] of Object.entries(c.perDiv || {})) perDiv[k] = { name: p.name, best: { name: p.best.name, level: p.best.level, score: p.best.score } };
  return {
    slim: !0,
    month: c.month,
    label: c.label,
    div: c.div,
    final: c.final,
    rows: (c.rows || []).map(row),
    awards,
    perDiv,
    totals: { people: c.totals?.people || 0 },
    rule: c.rule,
    coordinator: c.coordinator,
    announced: announced ? { at: announced.at } : null,
  };
}
async function mcLBCfg(e) {
  try {
    return (e.MC_KV && JSON.parse((await e.MC_KV.get("access_cfg")) || "null")) || null;
  } catch {
    return null;
  }
}
async function mcLBOk(e, u) {
  return mcLBOkC(await mcLBCfg(e), u);
}
async function mcLBFilter(e, list) {
  const c = await mcLBCfg(e);
  return list.filter((u) => mcLBOkC(c, u));
}
async function _s(a, e, i) {
  let t = lt(),
    n = t.getUTCFullYear(),
    s = t.getUTCMonth(),
    u = new Date(Date.UTC(n, s + 1, 0)).getUTCDate(),
    o = t.getUTCDate(),
    r = Ga(),
    m = o === u ? "peak:" + r : o === u - 2 ? "peak3:" + r : null;
  if (!m || (await M(a, m, null))) return { skipped: !0 };
  await U(a, m, { at: new Date().toISOString() }, 60 * 86400);
  let l = await Wt(a, e, i, { month: r }),
    w = l.rows
      .filter((c) => c.score > 0)
      .slice(0, 3)
      .map((c, b) => `${b + 1}. ${c.name} (${c.score})`)
      .join(" \xB7 "),
    d = (await mcLBFilter(a, (await i.loadAccessList(e)).filter((c) => c.active && c.email))).map((c) => c.email),
    g = o === u;
  return (
    await Q(a, d, {
      kind: "info",
      title: g ? `\u{1F3C1} Hari ini puncak rapot ${l.label}!` : `\u23F3 3 hari lagi puncak rapot ${l.label}`,
      body: `${g ? "Rapot ditutup malam ini pukul 23.59 WIB dan poin direset ke nol besok (tanggal 1)." : "Selesaikan tugas tepat waktu & isi check-in/out untuk menambah poin."}${w ? " Teratas saat ini: " + w : ""}`,
      link: "#/leaderboard",
    }),
    { sent: m }
  );
}
async function Ni(a, e, i, t, n, { force: s = !1 } = {}) {
  let u = lt();
  if (!s && u.getUTCDate() !== 1) return { skipped: !0 };
  let o = ho(),
    r = "award:" + o;
  if (!s && (await M(a, r, null))) return { already: !0 };
  let m = await Wt(a, e, i, { month: o }),
    l = m.awards,
    w = [
      l.overall && ["Pengurus Teraktif", l.overall],
      l.pic && ["PIC Divisi Terbaik", l.pic],
      l.staff && ["Staff Teraktif", l.staff],
      l.ontime && ["Paling Tepat Waktu", l.ontime],
    ].filter(Boolean);
  if (
    (await U(
      a,
      r,
      {
        at: new Date().toISOString(),
        winners: w.map(([c, b]) => ({ title: c, name: b.name, email: b.email, score: b.score })),
      },
      400 * 86400,
    ),
    !w.length)
  )
    return { month: o, winners: [] };
  let y = await i.loadAccessList(e),
    d = (await mcLBFilter(a, y.filter((c) => c.active && c.email))).map((c) => c.email),
    g = w.map(([c, b]) => `${c}: ${b.name}`).join(" \xB7 ");
  await Q(a, d, {
    kind: "info",
    title: `\u{1F3C6} Apresiasi ${m.label}`,
    body: g,
    link: `#/leaderboard?m=${o}`,
  });
  for (let [c, b] of w)
    await Q(a, [b.email], {
      kind: "info",
      title: `\u{1F389} Selamat! Anda terpilih sebagai ${c} ${m.label}`,
      body: "Klik untuk melihat dan mengunduh sertifikat apresiasi Anda.",
      link: `#/leaderboard?m=${o}&cert=${encodeURIComponent(b.email)}`,
    });
  return (
    t &&
      (await ve({ env: a, google: t, origin: n }, da(y), {
        kind: "info",
        title: `\u{1F3C6} Rapot & apresiasi ${m.label} siap`,
        body: "Pemenang apresiasi bulan lalu sudah dihitung otomatis. Buka website untuk mengunduh sertifikat dan mengirim pengumuman ke grup.",
        rows: w.map(([c, b]) => [c, `${b.name} (${b.score} poin)`]),
        link: `#/leaderboard?m=${o}`,
        cta: "Buka Rapot & Apresiasi",
      }).catch(() => {})),
    { month: o, winners: w.length }
  );
}
async function bo(a, e, i, t) {
  let [n, s, u] = await Promise.all([Wt(a, e, i, { month: t }), Cs(e, i), i.loadAccessList(e)]),
    [o, r] = t.split("-").map(Number),
    m = new Date(Date.UTC(o, r, 0)).getUTCDate(),
    l = lt().toISOString().slice(0, 10),
    w = [];
  for (let f = 1; f <= m; f++) {
    let k = `${t}-${String(f).padStart(2, "0")}`;
    k <= l && w.push(k);
  }
  let d = (
      await Promise.all(w.map((f) => M(a, "ci:" + f, []).then((k) => k.map((h) => ({ ...h, date: f })))))
    ).flat(),
    g = [];
  try {
    let f = await e.getDataSource(Ne);
    g = (await st(e, f)).filter((k) => k.month === t);
  } catch {}
  let c = new Date(),
    b = ee.map((f) => {
      let k = s.filter((S) => S.div === f.key && Mi(S) === t),
        h = n.rows.filter((S) => S.divKey === f.key),
        j = new Set(h.map((S) => S.email)),
        v = d.filter((S) => j.has(Ka(S.email)) || S.divKey === f.key),
        E = (S) =>
          S.slice(0, 12).map((I) => ({
            title: I.title,
            deadline: I.deadline,
            who: I.people.map((C) => C.name).join(", "),
          })),
        _ = v
          .filter((S) => S.co?.kendala && !/^[-\s]*$/.test(S.co.kendala))
          .map((S) => ({ name: S.name, date: S.date, text: String(S.co.kendala).slice(0, 300) })),
        K = v
          .filter((S) => S.co?.konsultasi && !/^[-\s]*$/.test(S.co.konsultasi))
          .map((S) => ({ name: S.name, date: S.date, text: String(S.co.konsultasi).slice(0, 300) })),
        D = v.map((S) => S.co?.percent).filter((S) => typeof S == "number"),
        P = g
          .filter((S) => S.divKey === f.key)
          .map((S) => ({
            title: S.title,
            url: S.url,
            props: Object.fromEntries(
              Object.entries(S.props)
                .filter(([, I]) => typeof I == "string" && I.trim())
                .slice(0, 8),
            ),
          })),
        p = h.filter((S) => S.score > 0).sort((S, I) => I.score - S.score)[0] || null;
      return {
        key: f.key,
        name: f.name,
        tasks: {
          total: k.length,
          done: k.filter((S) => S.group === "done").length,
          progress: k.filter((S) => S.group === "progress").length,
          overdue: k.filter((S) => S.group !== "done" && S.deadline && new Date(Ft(S.deadline)) < c).length,
        },
        doneList: E(k.filter((S) => S.group === "done")),
        progressList: E(k.filter((S) => S.group === "progress")),
        overdueList: E(k.filter((S) => S.group !== "done" && S.deadline && new Date(Ft(S.deadline)) < c)),
        checkin: {
          reports: v.length,
          checkouts: v.filter((S) => S.tout).length,
          avgProgress: D.length ? Math.round(D.reduce((S, I) => S + I, 0) / D.length) : null,
          members: h.length,
          avgConsistency: h.length
            ? Math.round(h.reduce((S, I) => S + (I.consistency || 0), 0) / h.length)
            : null,
        },
        kendala: _.slice(-10),
        konsultasi: K.slice(-6),
        monthlyReport: P,
        best: p ? { name: p.name, level: p.level, score: p.score } : null,
      };
    });
  return {
    month: t,
    label: n.label,
    final: n.final,
    awards: n.awards,
    totals: n.totals,
    divisions: b,
    coordinator: n.coordinator,
  };
}
async function Es(a, e, i, t, n, s, u, o, r) {
  let [m, l, w] = o,
    y = a.method;
  if (m === "ringkasan" && y === "GET") {
    r.isK(t) || t.level === "Pembina" || r.deny("Ringkasan bulanan untuk Koordinator & Pembina");
    let d = /^\d{4}-\d{2}$/.test(i.searchParams.get("m") || "") ? i.searchParams.get("m") : Ga();
    return r.json(await n.cached("ringkasan:" + d, 120, () => bo(e, n, r, d)));
  }
  if (m === "leaderboard" && y === "GET") {
    (await mcLBOk(e, t)) ||
      r.deny("Rapot & Apresiasi belum dibuka untuk akun Anda. Minta Koordinator / super admin menyalakannya di Hak Akses Menu.");
    t.level === "Pembina" && r.isK(t);
    let d = /^\d{4}-\d{2}$/.test(i.searchParams.get("m") || "") ? i.searchParams.get("m") : Ga(),
      g = i.searchParams.get("div") || "",
      c = await Wt(e, n, r, { month: d, div: g }),
      b = await M(e, "award:" + d, null);
    return r.json(r.isK(t) ? { ...c, announced: b } : mcLBSlim(c, b, t));
  }
  if (m === "leaderboard" && l === "announce" && y === "POST") {
    r.isK(t) || r.deny("Khusus Koordinator");
    let d = await Ni(e, n, r, s, u, { force: !0 });
    return r.json(d);
  }
  if (m === "divisions" && l && w === "taskform") {
    let d = "taskform:" + l;
    if (y === "GET") return r.json(await M(e, d, { extra: [] }));
    if (y === "PUT") {
      !r.isK(t) && !(t.level === "PIC" && t.divKey === l) && r.deny("Khusus Koordinator & PIC divisi");
      let g = await a.json().catch(() => ({})),
        c = {
          extra: (Array.isArray(g.extra) ? g.extra : []).map(String).slice(0, 30),
          by: t.name,
          at: new Date().toISOString(),
        };
      return (await U(e, d, c, 3650 * 86400), r.json(c));
    }
  }
  return null;
}
var Ca = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  $s = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
function ba(a, e) {
  if (!a) return !1;
  let i = String(e.SUPER_ADMINS || "")
    .split(",")
    .map(Ca)
    .filter(Boolean);
  return a.level === "Koordinator" || i.includes(Ca(a.email));
}
async function Os(a, e, i, t, n, s) {
  let u = Ca(a.headers.get("X-View-As") || "");
  if (!u || u === Ca(i.email) || !ba(i, e)) return { u: i };
  let o = await t(),
    r = o.find((l) => Ca(l.email) === u && l.active);
  if (!r) return { u: i, viewAsError: "Anggota tidak ditemukan / tidak aktif" };
  let m = await n({ email: r.email, name: r.name, picture: "" }, e, () => Promise.resolve(o), s);
  if (!m) return { u: i };
  let v = { ...m, viewAs: { by: i.email, byName: i.name } };
  // MCFITUR-59: m was verified from the same fresh access list; keep the REC-02D marker so "Lihat sebagai" shows a Media
  // Staff member's real Content rights (edit / delete). Writes still need "Boleh mengubah" (X-View-As-Edit).
  mcAclOk.has(m) && mcAclOk.add(v);
  return { u: v, real: i };
}
async function xs(a, e, i) {
  let t = await a.json().catch(() => ({})),
    n = t && typeof t.views == "object" ? t.views : {},
    s = Object.entries(n)
      .filter(([l, w]) => /^[a-z0-9\-/:]{1,60}$/i.test(l) && Number(w) > 0)
      .slice(0, 60);
  if (!s.length) return { ok: !0 };
  let o = "use:" + (/^\d{4}-\d{2}-\d{2}$/.test(t.day || "") && t.day <= $s() ? t.day : $s()),
    r = await M(e, o, { r: {} }),
    m = i.level || "?";
  for (let [l, w] of s) {
    let y = Math.min(500, Math.round(Number(w))),
      d = (r.r[l] ||= { n: 0, u: {}, role: {} });
    ((d.n += y), (d.u[i.email] = (d.u[i.email] || 0) + y), (d.role[m] = (d.role[m] || 0) + y));
  }
  return (await U(e, o, r, 400 * 86400), { ok: !0 });
}
async function Ls(a, e, i) {
  let t = Math.max(1, Math.min(120, Number(e) || 30)),
    n = [];
  for (let w = 0; w < t; w++) n.push(new Date(Date.now() + 7 * 36e5 - w * 864e5).toISOString().slice(0, 10));
  let s = await Promise.all(n.map((w) => M(a, "use:" + w, null).then((y) => [w, y]))),
    u = {},
    o = {},
    r = {};
  for (let [w, y] of s)
    if (((r[w] = 0), !!y))
      for (let [d, g] of Object.entries(y.r || {})) {
        let c = (u[d] ||= { key: d, views: 0, users: new Set(), role: {}, last: "", days: new Set() });
        ((c.views += g.n), (r[w] += g.n), c.days.add(w), w > c.last && (c.last = w));
        for (let [b, f] of Object.entries(g.u || {})) {
          c.users.add(b);
          let k = (o[b] ||= { email: b, views: 0, last: "", feats: new Set() });
          ((k.views += f), k.feats.add(d.split("/")[0]), w > k.last && (k.last = w));
        }
        for (let [b, f] of Object.entries(g.role || {})) c.role[b] = (c.role[b] || 0) + f;
      }
  let m = new Map(i.map((w) => [Ca(w.email), w])),
    l = i.filter((w) => w.active && w.email);
  return {
    days: t,
    from: n[n.length - 1],
    to: n[0],
    perDay: n
      .slice()
      .reverse()
      .map((w) => ({ d: w, n: r[w] || 0 })),
    features: Object.values(u)
      .map((w) => ({
        key: w.key,
        views: w.views,
        users: w.users.size,
        role: w.role,
        last: w.last,
        activeDays: w.days.size,
      }))
      .sort((w, y) => y.views - w.views),
    users: l
      .map((w) => {
        let y = o[Ca(w.email)];
        return {
          name: w.name,
          email: w.email,
          level: w.level,
          divisi: w.divisi,
          views: y?.views || 0,
          last: y?.last || "",
          features: y ? y.feats.size : 0,
        };
      })
      .sort((w, y) => y.views - w.views),
    totals: {
      views: Object.values(r).reduce((w, y) => w + y, 0),
      activeUsers: Object.keys(o).filter((w) => m.has(w)).length,
      members: l.length,
    },
  };
}
var Ms = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  wo = (a) => /zoom\.us/i.test(`${a.location || ""} ${a.description || ""} ${a.hangoutLink || ""}`);
async function Ns(a, e, i, t) {
  if (!e || !(await e.connected().catch(() => !1))) return null;
  let n = await e
    .listEvents({ from: i.toISOString(), to: t.toISOString(), max: 50 })
    .catch(() => ({ items: [] }));
  for (let s of n.items || []) {
    if (s.status === "cancelled" || !wo(s)) continue;
    let u = (l) => (l && l.length > 10 && !/[zZ]|[+-]\d\d:?\d\d$/.test(l) ? l + "+07:00" : l),
      o = new Date(u(s.start?.dateTime) || s.start?.date),
      r = new Date(u(s.end?.dateTime) || s.end?.date);
    if (!(o < t && r > i)) continue;
    let m = await M(a, "meet:" + s.id, null);
    return {
      eventId: s.id,
      title: s.summary || m?.title || "Rapat",
      start: o.toISOString(),
      end: r.toISOString(),
      by: m?.by || s.creator?.email || "",
      byName: m?.byName || "",
      link: (s.location || "").match(/https?:\/\/\S*zoom\.us\S*/)?.[0] || "",
    };
  }
  return null;
}
async function Rs(a, e, i, t, n, s, u, o, r) {
  let [m, l, w] = o,
    y = a.method;
  if (m === "meetings" && l && w === "notulensi" && y === "POST") {
    let c = await M(e, "meet:" + l, null);
    (c || r.bad("Data rapat tidak ditemukan (rapat dibuat di luar website)"),
      r.isK(t) ||
        Ms(c.by) === t.email ||
        (t.level === "PIC" && c.division && c.division === t.divKey) ||
        r.deny("Hanya pembuat rapat, PIC divisinya, atau Koordinator"));
    let f = await a.json().catch(() => ({})),
      mc61Out = null, // MCFITUR-61: invitation number / warning of a create action
      minutesWrites;
    if (f.action === "remove")
      (c.notulensiId || r.bad("Rapat ini tidak punya notulensi"),
        await n.trashPage(c.notulensiId, !0),
        (c.notulensiTrashed = c.notulensiId),
        (c.notulensiId = null));
    else if (f.action === "restore")
      (c.notulensiTrashed || r.bad("Tidak ada notulensi untuk dipulihkan"),
        await n.trashPage(c.notulensiTrashed, !1),
        (c.notulensiId = c.notulensiTrashed),
        (c.notulensiTrashed = null));
    else if (f.action === "create") {
      c.notulensiId && r.bad("Notulensi sudah ada");
      let k = await n.getDataSource(Ee),
        mc61W = [],
        mc61Proj = c.project ? String(c.projectName || "") : null, // no extra KV read: records carry projectName
        mc61 = await mc61Prepare( // MCFITUR-61: standard format + invitation number
          n,
          {
            code: mc61Code(c.division, mc61Proj),
            issueDate: Jt(),
            title: c.title,
            dateLabel: mc61DateLabel(c.date, c.time),
            location: mc61Location(MC61_PLATFORM_LABELS[c.platform] || "", c.link, c.location),
            agenda: c.agenda,
            chair: c.byName || t.name,
            attendees: mc61Attendees(c.attendees, c.invitees),
          },
          mc61W,
        ),
        j = {
          [Object.entries(k.properties).find(([, p]) => p.type === "title")[0]]:
            `${c.title} \u2014 ${c.date}`,
          Keterangan: `${mc61.keteranganPrefix}Jadwal: ${c.date} ${c.time} WIB (${c.duration} menit)${
            c.link
              ? `
Link: ` + c.link
              : ""
          }
Dibuat oleh: ${t.name}`,
        },
        v = c.division && ee.find((p) => p.key === c.division),
        E = v ? Fe[v.key]?.notulensi : null;
      E && k.properties["Divisi/Event"] && (j["Divisi/Event"] = [E]);
      let _ = {};
      for (let [p, S] of Object.entries(j)) {
        let I = k.properties[p];
        I &&
          (I.type === "title"
            ? (_[p] = { title: [{ text: { content: String(S).slice(0, 200) } }] })
            : I.type === "rich_text"
              ? (_[p] = { rich_text: [{ text: { content: String(S).slice(0, 1900) } }] })
              : I.type === "multi_select" && (_[p] = { multi_select: S.map((C) => ({ name: C })) }));
      }
      let P = await n.createPage(Ee, _, mc61.blocks);
      ((c.notulensiId = P.id), (c.notulensiTrashed = null), (mc61Out = { invitationNumber: mc61.number || null, warnings: mc61W }));
      minutesWrites = await mc62SaveMeta(e, P.id, { // MCFITUR-62: access metadata; the chair is the meeting creator
        title: c.title,
        date: c.date,
        division: c.division || null,
        project: c.project || null,
        projectName: c.projectName || null,
        chairEmail: Ms(c.by),
        chairName: c.byName || "",
        attendees: [...(c.attendees || []), ...(c.invitees || []).map((w) => w && w.email)],
      });
      n.clearCache?.("mc62:list");
    } else r.bad("Aksi tidak dikenal");
    let meetingLinkSaved = await (minutesWrites ? mc35Put : U)(e, "meet:" + l, c, 400 * 86400);
    n.clearCache?.("db:");
    let result = {
      notulensiId: c.notulensiId,
      notulensiTrashed: c.notulensiTrashed,
      url: c.notulensiId ? `https://www.notion.so/${String(c.notulensiId).replace(/-/g, "")}` : null,
      ...(mc61Out || {}),
    };
    if (minutesWrites && (!minutesWrites.indexSaved || !meetingLinkSaved))
      return r.json({ ...result, ...mc62Incomplete({ ...minutesWrites, meetingLinkSaved, pageCreated: !0 }) }, 503);
    return r.json({ ok: !0, ...result });
  }
  if (m !== "breakout") return null;
  let d = { env: e, google: s, origin: u },
    g = async () => (await M(e, "brkidx", [])).slice(-200);
  if (!l && y === "GET") {
    let c = await g(),
      b = (await Promise.all(c.map((f) => M(e, "brk:" + f, null)))).filter(Boolean);
    return r.json({
      items: b.filter((f) => r.isK(t) || f.owner === t.email || f.requester === t.email).reverse(),
    });
  }
  if (!l && y === "POST") {
    ["Staff", "Volunteer", "Pembina"].includes(t.level) &&
      r.deny("Pengajuan rapat oleh Koordinator atau PIC");
    let c = await a.json().catch(() => ({})),
      b = await M(e, "meet:" + c.eventId, null),
      f = Ms(c.owner || b?.by);
    (!c.eventId || !f) && r.bad("Rapat pertama tidak ditemukan");
    let k = Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      h = {
        id: k,
        eventId: c.eventId,
        owner: f,
        ownerTitle: c.ownerTitle || b?.title || "Rapat",
        requester: t.email,
        requesterName: t.name,
        requesterDiv: t.divisi || t.level,
        title: String(c.title || "").slice(0, 120),
        date: c.date,
        time: c.time,
        duration: Number(c.duration) || 60,
        agenda: String(c.agenda || "").slice(0, 1500),
        attendees: (Array.isArray(c.attendees) ? c.attendees : []).filter((j) => /@/.test(j)).slice(0, 80),
        status: "pending",
        at: new Date().toISOString(),
      };
    return (
      await U(e, "brk:" + k, h, 120 * 86400),
      await U(e, "brkidx", [...(await g()), k], 120 * 86400),
      await ve(d, [f], {
        kind: "rapat",
        title: `\u{1F9E9} Permintaan breakout room dari ${t.name}`,
        body: `${t.name} ingin memakai link Zoom rapat "${h.ownerTitle}" sebagai breakout room untuk "${h.title}". Setujui atau tolak di menu Rapat & Agenda.`,
        rows: [
          ["Rapat Anda", h.ownerTitle],
          ["Diajukan untuk", h.title],
          ["Waktu", `${h.date} ${h.time} (${h.duration} menit)`],
          ["Dari", `${t.name} \xB7 ${h.requesterDiv}`],
        ],
        link: "#/rapat?brk=" + k,
        cta: "Tinjau permintaan",
      }).catch(() =>
        Q(e, [f], {
          kind: "rapat",
          title: `\u{1F9E9} Permintaan breakout room dari ${t.name}`,
          body: h.title,
          link: "#/rapat?brk=" + k,
        }),
      ),
      r.json({ ok: !0, id: k })
    );
  }
  if (l && w === "decide" && y === "POST") {
    let c = await M(e, "brk:" + l, null);
    (c || r.bad("Permintaan tidak ditemukan"),
      c.owner !== t.email &&
        !r.isK(t) &&
        r.deny("Hanya pembuat rapat pertama (atau Koordinator) yang bisa memutuskan"),
      c.status !== "pending" && r.bad("Permintaan ini sudah diputuskan"));
    let b = await a.json().catch(() => ({}));
    if (!b.approve)
      return (
        (c.status = "rejected"),
        (c.reason = String(b.reason || "").slice(0, 300)),
        (c.decidedBy = t.name),
        await U(e, "brk:" + l, c, 120 * 86400),
        await Q(e, [c.requester], {
          kind: "rapat",
          title: `\u274C Breakout room ditolak oleh ${t.name}`,
          body: `Untuk "${c.title}". ${c.reason ? "Alasan: " + c.reason + ". " : ""}Silakan pilih jadwal lain.`,
          link: "#/rapat",
        }),
        r.json({ ok: !0, rec: c })
      );
    let f = (await M(e, "meet:" + c.eventId, null)) || {},
      k = String(b.newTitle || `${c.ownerTitle} & ${c.title}`).slice(0, 150),
      h = new Date(`${f.date}T${f.time}:00+07:00`),
      j = new Date(`${c.date}T${c.time}:00+07:00`),
      v = new Date(h.getTime() + (Number(f.duration) || 60) * 6e4),
      E = new Date(j.getTime() + c.duration * 6e4),
      _ = E > v ? E : v,
      K = Math.round((_ - h) / 6e4),
      D = [...new Set([...(f.attendees || []), ...c.attendees, c.requester])],
      P = [];
    f.zoomId &&
      (await _t(e, f.zoomId, { topic: k, startLocal: `${f.date}T${f.time}:00`, duration: K }).catch((p) =>
        P.push("Zoom: " + p.message),
      ));
    try {
      let p = f.calendarId || s.calendarId(),
        I = `${(await s.getEvent(p, c.eventId).catch(() => null))?.description || ""}

\u{1F9E9} Breakout room: ${c.title} (${c.requesterName}, ${c.requesterDiv})${
          c.agenda
            ? `
Agenda: ` + c.agenda
            : ""
        }`;
      await s.updateEvent(p, c.eventId, {
        title: k,
        description: I,
        attendees: D,
        startISO: `${f.date}T${f.time}:00`,
        endISO: new Date(_.getTime() + 7 * 36e5).toISOString().slice(0, 19),
      });
    } catch (p) {
      P.push("Google Calendar: " + p.message);
    }
    return (
      await U(
        e,
        "meet:" + c.eventId,
        {
          ...f,
          title: k,
          duration: K,
          attendees: D,
          breakouts: [...(f.breakouts || []), { title: c.title, by: c.requesterName }],
        },
        400 * 86400,
      ),
      (c.status = "approved"),
      (c.newTitle = k),
      (c.decidedBy = t.name),
      await U(e, "brk:" + l, c, 120 * 86400),
      await Q(e, [c.requester], {
        kind: "rapat",
        title: `\u2705 Breakout room disetujui: ${k}`,
        body: "Gunakan link Zoom rapat yang sama; undangan Google Calendar sudah diperbarui.",
        link: "#/rapat",
      }),
      r.json({ ok: !0, rec: c, warnings: P, meeting: { title: k, duration: K, link: f.link || "" } })
    );
  }
  return null;
}
var Ea = new Map(),
  Ri = 3e4,
  _a = () => Date.now(),
  Bi = (a, e, i) => {
    Ea.size > 3e3 && Ea.clear();
    let t = Ea.get(a);
    Ea.set(a, { v: e, at: _a(), putAt: i ?? t?.putAt ?? 0 });
  },
  Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0 };
function Ui(a) {
  return !a || a.__mc
    ? a
    : {
        __mc: !0,
        raw: a,
        async get(e, i) {
          let t = typeof i == "string" ? i : i?.type;
          if (t && t !== "text") return a.get(e, i);
          if (mc31IsStrictKey(e)) return (Ht.miss++, a.get(e)); /* MCFITUR-31 T2b (F19): no isolate read cache for strict keys */
          let n = Ea.get(e);
          if (n && _a() - n.at < Ri) return (Ht.hit++, n.v);
          Ht.miss++;
          let s = await a.get(e);
          return (Bi(e, s), s);
        },
        async put(e, i, t) {
          if (typeof i != "string") return a.put(e, i, t);
          if (mc31IsStrictKey(e)) return void (await a.put(e, i, t), Ht.write++); /* T2b (F19): never skip a strict write */
          let n = Ea.get(e);
          if (
            n &&
            n.v === i &&
            _a() - n.at < Ri * 20 &&
            (!t?.expirationTtl || (n.putAt && _a() - n.putAt < 36e5))
          ) {
            Ht.skipWrite++;
            return;
          }
          (await a.put(e, i, t), Ht.write++, Bi(e, i, _a()));
        },
        async delete(e) {
          if (mc31IsStrictKey(e)) return void (await a.delete(e)); /* T2b (F19): never skip a strict delete */
          let i = Ea.get(e);
          (i && i.v === null && _a() - i.at < Ri) || (await a.delete(e), Bi(e, null, _a()));
        },
        list: (e) => a.list(e),
        getWithMetadata: (e, i) => a.getWithMetadata(e, i),
      };
}
/* MCFITUR-59: the Repliz integration (API client, endpoint catalogue and /api/repliz handler) was removed at the owner's request. */
var oe = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Zt = () => new Date().toISOString(),
  Fi = () => q.dbs.find((a) => a.key === "team")?.ds,
  To = "MUAMALAH CIRCLE WEBSITE \u203A VOLUNTEER PROJECT \u203A MC - Volunteer Project";
async function Do(a) {
  let e = await M(a, "projidx", []);
  return (await Promise.all(e.map((i) => M(a, "proj:" + i, null)))).filter(Boolean);
}
var Ao = (a, e) => (a.members || []).some((i) => oe(i.email) === oe(e.email)),
  Wi = (a, e, i) =>
    i(e) ||
    oe(a.owner) === oe(e.email) ||
    (a.members || []).some(
      (t) => oe(t.email) === oe(e.email) && /ketua|koordinator|\bpj\b|leader/i.test(t.role || ""),
    ),
  Hi = (a, e, i) => i(e) || oe(a.owner) === oe(e.email);
function Zi(a, e, i) {
  let t = a?.[e],
    n = (t?.[t?.type]?.options || []).map((u) => u.name);
  if (!n.length) return i;
  let s = /selesai|done|complete/i.test(i)
    ? /done|complete|selesai/i
    : /jalan|progress|berjalan/i.test(i)
      ? /progress|jalan/i
      : /not started|belum|to-?do|ditunda/i;
  return n.find((u) => oe(u) === oe(i)) || n.find((u) => s.test(u)) || i;
}
