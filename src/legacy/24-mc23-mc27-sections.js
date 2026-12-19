/* ===== MCFITUR-23: divisi MC, opsi pendaftaran, pengisi acara ===== */
var MC23_DIVS = ["Admin Komunitas", "Finance & Business Development", "Program", "Media", "Komunitas", "Multimedia"];
async function mc23Divs(e) {
  let d = await M(e, "mc23_divs", null);
  return Array.isArray(d) && d.length ? d : MC23_DIVS.slice();
}
function mc23Open(p) {
  return !!p && !p.deletedAt && !/selesai|batal|tunda|arsip/i.test(p.status || "");
}
function mc24Pub(p) {
  return p.jenis === "relawan" || (!p.jenis && p.vol === !0);
}
/* MCFITUR-25 — tugas proyek milik saya untuk Lembar Kerja */
async function mc25Api(a, e, f) {
  const lc = (x) => String(x || "").trim().toLowerCase(),
    me = lc(f.email),
    J = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { "Content-Type": "application/json; charset=utf-8" } });
  if (a.method !== "GET") return J({ error: "Metode tidak didukung" }, 405);
  let ps = await Fr(e).catch(() => []),
    out = [];
  for (const p of ps) {
    if (!p || p.deletedAt || p.trashed) continue;
    const mem = (p.members || []).find((m) => lc(m.email) === me);
    if (!mem) continue;
    for (const t of p.tasks || []) {
      const as = t.assignees && t.assignees.length ? t.assignees : t.assignee ? [t.assignee] : [];
      if (!as.some((z) => lc(z) === me)) continue;
      out.push({
        id: t.id,
        title: t.title || "(tanpa judul)",
        status: t.status || "Belum mulai",
        deadline: t.deadline || "",
        phase: t.phase || "",
        priority: t.priority || "",
        projectId: p.id,
        projectName: p.name || "Proyek",
        projectStatus: p.status || "",
        pdiv: mem.pdiv || "",
        completedAt: t.completedAt || "", // MCFITUR-47: monthly recap of finished project tasks
        canDelete: mcPjByMe(t, f) || mcPjCan(p, f, { isK: te }, "tugas"), // MCFITUR-47
      });
    }
  }
  return J({ ok: !0, tasks: out });
}
/* ===== MCFITUR-26: landing page — Tim (dari Struktur/Akses Website) & Program (dari Proyek) ===== */
var MC26_RANK = { Pembina: 0, Koordinator: 1, PIC: 2, Bendahara: 3, Staff: 4, Volunteer: 5 };
function mc26Lv(l) {
  l = String(l || "").toLowerCase();
  return /pembina/.test(l) ? 0 : /koordinator/.test(l) ? 1 : /\bpic\b/.test(l) ? 2 : /bendahara/.test(l) ? 3 : /staff|staf/.test(l) ? 4 : /volunteer|relawan/.test(l) ? 5 : 9;
}
function mc26DivIx(d) {
  d = String(d || "").toLowerCase();
  return /admin/.test(d) ? 0 : /finance|business/.test(d) ? 1 : /program/.test(d) ? 2 : /multimedia/.test(d) ? 4 : /media/.test(d) ? 3 : /relawan|volunteer/.test(d) ? 6 : /komunitas/.test(d) ? 5 : 7;
}
async function mc26Team(a, e) {
  let all = await ke(e),
    P = {};
  try {
    P = (await e.cached("photos-map", 300, () => hs(a, e, all))) || {};
  } catch {}
  return all
    .filter((m) => m && m.active && String(m.name || "").trim() && mc26Lv(m.level) < 9)
    .map((m) => ({
      n: String(m.name).trim().slice(0, 80),
      /* MCFITUR-45: volunteers are shown generally (name, photo, "Volunteer"), without event roles or project teams */
      j: mc26Lv(m.level) === 5 ? "Volunteer" : String(m.jabatan || m.level || "").slice(0, 80),
      d: mc26Lv(m.level) < 2 ? m.level : mc26Lv(m.level) === 5 ? "Volunteer" : String(m.divisi || "").slice(0, 60),
      l: m.level,
      p: /^https:\/\//.test(P[m.id] || "") ? String(P[m.id]).slice(0, 600) : "",
    }))
    .sort((x, y) => mc26Lv(x.l) - mc26Lv(y.l) || mc26DivIx(x.d) - mc26DivIx(y.d) || !!y.p - !!x.p || x.n.localeCompare(y.n))
    .slice(0, 150);
}
function mc26St(p, todayWib) {
  if (["berjalan", "segera", "selesai"].includes(p.lpStatus)) return p.lpStatus;
  if (/selesai/i.test(p.status || "")) return "selesai";
  if (/tunda/i.test(p.status || "")) return "segera";
  return p.start && String(p.start).slice(0, 10) > todayWib ? "segera" : "berjalan";
}
function projectLandingItems(projects, overrides, todayWib) {
  const statusOrder = { berjalan: 0, segera: 1, selesai: 2 };
  return projects
    .filter((p) => p && !p.deletedAt && p.name && p.lpShow !== !1 && !/batal|arsip/i.test(p.status || ""))
    .map((p) => {
      let o = overrides.find((x) => x.key === "web:" + p.id) || {},
        st = mc26St(p, todayWib);
      return {
        id: p.id,
        title: fe(o.title || p.name, 80),
        text: fe(o.text || p.goal || "", 300),
        icon: fe(o.icon, 8) || (mc24Pub(p) ? "\u{1F64B}" : "\u{1F91D}"),
        status: st,
        jenis: mc24Pub(p) ? "relawan" : "internal",
        start: String(p.start || "").slice(0, 10),
        end: String(p.end || "").slice(0, 10),
        link: /^https?:\/\//.test(o.link || "") ? fe(o.link, 300) : "",
        recruit: mc24Pub(p) && st !== "selesai" && (p.recruit === void 0 ? !0 : !!p.recruit),
        team: (p.members || []).length,
      };
    })
    .sort((x, y) => statusOrder[x.status] - statusOrder[y.status] || String(y.start).localeCompare(String(x.start)))
    .slice(0, 40);
}
async function mc26Proj(a) {
  const overrides = (await M(a, "lp_proj", { items: [] })).items || [];
  const projects = await Fr(a);
  const todayWib = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
  return projectLandingItems(projects, overrides, todayWib);
}
async function mc26LpSet(e, p, k) {
  k = k || {};
  k.lpStatus !== void 0 && (p.lpStatus = ["berjalan", "segera", "selesai"].includes(k.lpStatus) ? k.lpStatus : "");
  k.lpShow !== void 0 && (p.lpShow = !!k.lpShow);
  try {
    js();
    await e.MC_KV?.delete(Gt);
  } catch {}
}
/* ===== MCFITUR-27: Monitoring per orang (PIC divisi, leader proyek, Koordinator & Pembina) ===== */
var MC27_LEAD = /ketua|koordinator|\bpj\b|leader|\blead\b|\bpic\b|kepala|manajer|manager|penanggung/i;
function mc27All(f) {
  return te(f) || f.level === "Pembina";
}
async function mc27Can(e, o, f) {
  if (mc27All(f) || f.level === "PIC") return !0;
  let em = le(f.email);
  for (let p of await Fr(e).catch(() => [])) {
    if (!p || p.deletedAt) continue;
    if (le(p.owner) === em) return !0;
    if ((p.members || []).some((m) => le(m.email) === em && MC27_LEAD.test(m.role || ""))) return !0;
  }
  try {
    for (let p of await Ba(o)) if ((p.team || []).some((m) => m.email && le(m.email) === em && m.active && MC27_LEAD.test(m.role || ""))) return !0;
  } catch {}
  return !1;
}
async function mc27Build(e, o, f) {
  let all = mc27All(f),
    em = le(f.email),
    acc = await ke(o).catch(() => []),
    act = acc.filter((m) => m.active),
    P = {};
  try {
    P = (await o.cached("photos-map", 300, () => hs(e, o, acc))) || {};
  } catch {}
  let byEm = (x) => acc.find((m) => le(m.email) === le(x) || (m.notionEmail && le(m.notionEmail) === le(x))),
    mem = (m) => ({ name: m.name, email: le(m.email), email2: le(m.notionEmail || ""), jabatan: m.jabatan || m.level, level: m.level, photo: P[m.id] || "", nid: m.notionId || "" }),
    td = Jt(),
    src = [];
  await Promise.all(
    ee.map(async (d, ix) => {
      if (!(all || (f.level === "PIC" && f.divKey === d.key))) return;
      let ms = act.filter((m) => Xe(m.divisi)?.key === d.key && m.level !== "Pembina").map(mem),
        s = { kind: "div", key: d.key, name: d.name, icon: d.icon, ord: ix, members: ms, tasks: [] };
      try {
        s.tasks = (await ft(o, d)).tasks.map((t) => ({
          id: t.id,
          title: t.title,
          status: t.status || "",
          group: t.group,
          deadline: t.deadline || null,
          overdue: !!t.overdue,
          who: (t.assignees || []).map((p) => ({ id: p.id, name: p.name || "", email: le(p.email || "") })),
        }));
      } catch (x) {
        s.error = String(x.message || x).slice(0, 200);
      }
      src.push(s);
    }),
  );
  src.sort((a, b) => a.ord - b.ord);
  let pg = (st) => (/selesai|done/i.test(st) ? "done" : /belum|not started|^$/i.test(st) ? "todo" : "progress");
  for (let p of await Fr(e).catch(() => [])) {
    if (!p || p.deletedAt) continue;
    let me = (p.members || []).find((m) => le(m.email) === em);
    if (!(all || le(p.owner) === em || (me && MC27_LEAD.test(me.role || "")))) continue;
    src.push({
      kind: "proj",
      key: p.id,
      name: p.name,
      icon: mc24Pub(p) ? "\u{1F64B}" : "\u{1F4C1}",
      status: p.status || "",
      members: (p.members || []).map((m) => {
        let a2 = byEm(m.email);
        return { name: m.name || a2?.name || m.email, email: le(m.email), jabatan: m.role || "Anggota", level: a2?.level || "", photo: a2 ? P[a2.id] || "" : "", nid: a2?.notionId || "", pdiv: m.pdiv || "" };
      }),
      tasks: (p.tasks || []).map((t) => {
        let st = t.status || "Belum mulai",
          g = pg(st),
          dl = t.deadline || null;
        return { id: t.id, title: t.title, status: st, group: g, deadline: dl, overdue: g !== "done" && !!dl && String(dl).slice(0, 10) < td, who: mcPjAsg(t).map((x) => (x.includes("@") ? { email: le(x) } : { name: x })) };
      }),
    });
  }
  try {
    let nx = (v) => String(v || "").replace(/-/g, "").toLowerCase(),
      linked = new Set((await Fr(e).catch(() => [])).map((p) => p.notionId && nx(p.notionId)).filter(Boolean));
    for (let p of await Ba(o)) {
      if (linked.has(nx(p.id))) continue;
      if (!(all || (p.team || []).some((m) => m.email && le(m.email) === em && m.active && MC27_LEAD.test(m.role || "")))) continue;
      src.push({
        kind: "notion",
        key: p.id,
        name: p.name,
        icon: "\u{1F4D2}",
        status: p.status || "",
        members: (p.team || []).filter((m) => m.active).map((m) => {
          let a2 = m.email ? byEm(m.email) : null;
          return { name: m.name, email: le(m.email || ""), jabatan: m.role || "Anggota", level: a2?.level || "", photo: a2 ? P[a2.id] || "" : "", nid: a2?.notionId || "" };
        }),
        tasks: (p.tasks || []).map((t) => {
          let st = t.status || "",
            g = pg(st),
            dl = t.deadline || null;
          return { id: t.id, title: t.title, status: st, group: g, deadline: dl, overdue: g !== "done" && !!dl && String(dl).slice(0, 10) < td, who: (t.assignees || []).map((a) => ({ id: a.id, name: a.name || "" })) };
        }),
      });
    }
  } catch {}
  return { sources: src, all, at: new Date().toISOString() };
}
async function mc27Api(a, e, f, o) {
  let J1 = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { "Content-Type": "application/json; charset=utf-8" } });
  if (a.method !== "GET") return J1({ error: "Metode tidak didukung" }, 405);
  if (!(await mc27Can(e, o, f))) return J1({ error: "Monitoring tim hanya untuk Koordinator, Pembina, PIC divisi, dan ketua/PIC proyek" }, 403);
  try {
    return J1(await o.cached("mc27:" + le(f.email) + ":" + (f.viewAs ? "v" : ""), 60, () => mc27Build(e, o, f)));
  } catch (x) {
    return J1({ error: String(x.message || x) }, 500);
  }
}
