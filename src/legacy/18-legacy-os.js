async function os(a, e, i, t, n, s, u, o, r) {
  let [m, l, w, y] = o,
    d = a.method,
    g = { env: e, google: s, origin: u };
  if (m === "tasks" && l && w === "share-email" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = (Array.isArray(k.to) ? k.to : []).filter((j) => /@/.test(j)).slice(0, 30);
    return (
      h.length || r.bad("Belum ada email penerima"),
      await ve(g, h, {
        kind: "tugas",
        title: `\u{1F9FE} ${k.title || "Tugas"}`,
        body: `${t.name} membagikan tugas ini kepada Anda.${k.note ? " " + String(k.note).slice(0, 300) : ""}`,
        rows: [
          ["Tugas", k.title || "-"],
          ["Divisi", k.division || "-"],
          ["Deadline", k.deadline || "-"],
          ["Prioritas", k.priority || "-"],
          ["Dari", t.name],
        ],
        link: "#/kerja?open=" + String(l).replace(/-/g, ""),
        cta: "Buka tugas",
        exclude: t.email,
      }),
      r.json({ ok: !0, sent: h.length })
    );
  }
  if (m === "hira" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = String(k.q || "").slice(0, 800);
    h.trim() || r.bad("Tulis pertanyaan Anda");
    let j = (await Na("k", Hn)).split(/\n(?=## )/),
      v = re(h)
        .split(/[^a-z0-9]+/)
        .filter((I) => I.length > 2),
      E = (I) => v.reduce((C, A) => C + (re(I).split(A).length - 1), 0),
      _ = j
        .map((I) => [E(I), I])
        .filter(([I]) => I > 0)
        .sort((I, C) => C[0] - I[0])
        .slice(0, 4)
        .map(([, I]) => I.slice(0, 2500)),
      K = `${t.name} (${t.level}${t.divisi ? ", " + t.divisi : ""})`;
    if (e.AI && typeof e.AI.run == "function")
      try {
        let I = (Array.isArray(k.history) ? k.history : [])
            .slice(-6)
            .map((L) => ({
              role: L.role === "user" ? "user" : "assistant",
              content: String(L.content || "").slice(0, 600),
            })),
          C = `Kamu adalah HIRA, asisten ramah Website MIS Muamalah Circle (komunitas belajar muamalah). Jawab dalam bahasa Indonesia yang sopan, singkat, dan berupa langkah praktis (menu \u2192 tombol). Pengguna: ${K}. Gunakan HANYA informasi panduan berikut; bila tidak tahu, sarankan menu Panduan atau bertanya ke Koordinator. Jangan mengarang fitur.

PANDUAN:
${(_.length ? _ : j.slice(0, 3))
  .join(
    `

`,
  )
  .slice(0, 9e3)}`,
          A = await e.AI.run("@cf/meta/llama-3.1-8b-instruct", {
            messages: [{ role: "system", content: C }, ...I, { role: "user", content: h }],
            max_tokens: 600,
          }),
          T = A?.response || A?.result?.response;
        if (T) return r.json({ answer: T, mode: "ai" });
      } catch {}
    if (!_.length)
      return r.json({
        answer:
          "Maaf, HIRA belum menemukan jawabannya di panduan. Coba kata kunci lain (mis. *check-in*, *rapat*, *pengajuan*, *tugas*), buka menu **Panduan**, atau tanyakan ke Koordinator.",
        mode: "panduan",
      });
    let D = new Set([
        "cara",
        "bagaimana",
        "apa",
        "yang",
        "untuk",
        "dan",
        "saya",
        "bisa",
        "dengan",
        "di",
        "ke",
        "dari",
        "ini",
        "itu",
        "gimana",
        "mau",
      ]),
      P = v.filter((I) => !D.has(I)),
      p = [];
    for (let I of j) {
      let C = (I.match(/^## (.+)/m) || [])[1] || "";
      for (let A of I.split(`
`)) {
        if (A.startsWith("## ") || A.length < 25) continue;
        let T =
          P.reduce((L, $) => L + (re(A).includes($) ? 2 : 0), 0) +
          P.reduce((L, $) => L + (re(C).includes($) ? 1 : 0), 0);
        T > 0 && p.push([T, A.replace(/^- /, ""), C]);
      }
    }
    p.sort((I, C) => C[0] - I[0]);
    let S = p.slice(0, 4).map(([, I]) => "\u2022 " + I.replace(/^\d+\. /, "").slice(0, 380));
    return S.length
      ? r.json({
          answer:
            `Ini yang HIRA temukan di panduan website:

` +
            S.join(`

`) +
            `

Butuh langkah lebih rinci? Buka menu **Panduan** atau tanya lagi dengan kata kunci lain \u{1F642}`,
          mode: "panduan",
        })
      : r.json({
          answer:
            "Maaf, HIRA belum menemukan jawabannya di panduan. Coba kata kunci lain, buka menu **Panduan**, atau tanyakan ke Koordinator.",
          mode: "panduan",
        });
  }
  if (m !== "projects") return null;
  if (!l && d === "GET") {
    let k = await Fr(e);
    return r.json({
      items: k
        .filter((h) => rs(h, t, r.isK))
        .map((h) => ({
          ...h,
          chat: void 0,
          tasks: void 0,
          rapat: void 0,
          x: void 0,
          acara: void 0,
          progress: h.tasks?.length
            ? Math.round((h.tasks.filter((j) => j.status === "Selesai").length / h.tasks.length) * 100)
            : 0,
          taskCount: h.tasks?.length || 0,
        })),
      canCreate: !0,
      isK: r.isK(t),
    });
  }
  if (!l && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = String(k.name || "")
        .trim()
        .slice(0, 120);
    (h || r.bad("Nama proyek wajib diisi"),
      r.isK(t) ||
        (k.proposalId ||
          r.bad(
            "Proyek gabungan memerlukan proposal yang sudah disetujui (ACC). Tanpa proposal, hanya Koordinator yang bisa membuat proyek.",
          ),
        Jr.test(k.proposalStatus || "") || r.bad("Proposal yang dipilih belum disetujui")));
    let j = await r.loadAccessList(n),
      v = [{ email: t.email, name: t.name, role: "Ketua / PJ", divisi: t.divisi || t.level }];
    for (let K of Array.isArray(k.members) ? k.members : []) {
      let D = j.find((P) => re(P.email) === re(K.email) && P.active);
      D && !v.some((P) => re(P.email) === re(D.email))
        ? v.push({
            email: D.email,
            name: D.name,
            role: String(K.role || "Anggota").slice(0, 40),
            divisi: D.divisi || D.level,
          })
        : !D &&
          K.manual &&
          String(K.name || "").trim() &&
          !v.some((P) => P.email && re(P.email) === re(K.email)) &&
          v.push({
            email: re(K.email || "") || "manual-" + nt() + "@luar",
            name: String(K.name).trim().slice(0, 80),
            role: String(K.role || "Anggota").slice(0, 40),
            divisi: String(K.divisi || "Luar / manual").slice(0, 60),
            manual: !0,
          });
    }
    let E = k.templateKind === "kegiatan" ? (await Si(e)).kegiatan : zr,
      _ = {
        id: nt(),
        name: h,
        goal: String(k.goal || "").slice(0, 1500),
        start: k.start || "",
        end: k.end || "",
        proposalId: k.proposalId || "",
        proposalTitle: String(k.proposalTitle || "").slice(0, 160),
        proposalCode: k.proposalCode || "",
        owner: t.email,
        ownerName: t.name,
        created: Ra(),
        status: "Berjalan",
        jenis: k.jenis === "relawan" ? "relawan" : "internal",
        vol: k.jenis === "relawan",
        links: [],
        members: v,
        tasks:
          k.template === !1
            ? []
            : E.flatMap(([K, D]) =>
                D.map((P) => ({
                  id: nt(),
                  title: P,
                  phase: K,
                  status: "Belum mulai",
                  assignee: "",
                  deadline: "",
                  priority: "",
                  created: Ra(),
                })),
              ),
        chat: [
          {
            at: Ra(),
            name: "Sistem",
            email: "",
            text: `Proyek "${h}" dibuat oleh ${t.name}. Selamat bekerja sama! \u{1F91D}`,
          },
        ],
      };
    let mc31Ix = await mc31MS(e, "projidx", []);
    return (
      await U(e, "proj:" + _.id, _),
      await U(e, "projidx", [...mc31Ix, _.id]).catch(mc31Partial("proj:" + _.id)),
      await Q(
        e,
        v.map((K) => K.email).filter((K) => K !== t.email),
        {
          kind: "info",
          title: `\u{1F91D} Anda tergabung di proyek "${h}"`,
          body: `Ditambahkan oleh ${t.name}. Buka dashboard proyek untuk tugas & diskusi.`,
          link: "#/proyek/" + _.id,
        },
      ),
      r.json({ ok: !0, id: _.id })
    );
  }
  if (l === "gabung" && w) {
    let pid = /^[a-z0-9]{6,40}$/i.test(w) ? await mc31MS(e, "projinv:" + w, null) : null,
      c = pid ? await mc31MS(e, "proj:" + pid, null) : null;
    (c && c.invite && c.invite.on && c.invite.token === w) ||
      r.bad("Link undangan tidak aktif atau sudah diganti. Minta link baru ke panitia proyek.");
    let me = re(t.email),
      isMem = c.members.some((x) => re(x.email) === me),
      pend = (c.joinReq || []).some((x) => re(x.email) === me);
    if (d === "GET")
      return r.json({ id: c.id, name: c.name, member: isMem, pending: pend, approve: !!c.invite.approve });
    if (d === "POST") {
      if (isMem) return r.json({ ok: !0, member: !0, id: c.id });
      let leads = mcPjLeads(c, t);
      if (c.invite.approve) {
        pend ||
          ((c.joinReq = [
            ...(c.joinReq || []),
            { email: t.email, name: t.name, divisi: t.divisi || t.level || "", at: Ra() },
          ].slice(-200)),
          await U(e, "proj:" + c.id, c),
          await Q(e, leads, {
            kind: "info",
            title: `\u{1F64B} ${t.name} ingin bergabung ke proyek "${c.name}"`,
            body: "Lewat link undangan. Setujui atau tolak di tombol \u{1F517} Bagikan & undang pada dashboard proyek.",
            link: "#/proyek/" + c.id,
          }).catch(() => {}));
        return r.json({ ok: !0, pending: !0, id: c.id });
      }
      c.members.push({
        email: t.email,
        name: t.name,
        role: String(c.invite.role || "Anggota").slice(0, 40),
        divisi: t.divisi || t.level || "",
        via: "link",
        joined: Ra(),
      });
      c.invite.uses = (c.invite.uses || 0) + 1;
      c.chat = [...(c.chat || []), { at: Ra(), name: "Sistem", email: "", text: `${t.name} bergabung lewat link undangan \u{1F517}` }];
      await U(e, "proj:" + c.id, c);
      await Q(e, leads, {
        kind: "info",
        title: `\u{1F91D} ${t.name} bergabung ke proyek "${c.name}"`,
        body: `Lewat link undangan, sebagai ${c.invite.role || "Anggota"}.`,
        link: "#/proyek/" + c.id + "?tab=tim",
      }).catch(() => {});
      return r.json({ ok: !0, joined: !0, id: c.id });
    }
  }
  let c = await mcPjFind(e, l, r);
  if (!c) throw new r.HttpError(404, "Proyek tidak ditemukan. Mungkin sudah dihapus atau dipindah ke sampah. Muat ulang halaman (Ctrl/Cmd+Shift+R).");
  rs(c, t, r.isK) ||
    r.deny(
      "Dashboard proyek ini hanya untuk panitia (anggota tim). Hubungi ketua proyek atau Koordinator bila perlu bergabung.",
    );
  let b = () => U(e, "proj:" + c.id, c),
    f = () => c.members.map((k) => k.email).filter((k) => re(k) !== re(t.email));
  if (w === "mc28") return await mc28Pj(a, e, t, r, c, b, d);
  if (MCX_W.includes(w)) return await mcPjX(a, e, t, n, s, u, o, r, c, b, f);
  if (!w && d === "GET") {
    let ch = !1;
    for (let h of c.links || []) h.id || ((h.id = nt()), (ch = !0));
    for (let x of c.tasks || []) for (let h of x.links || []) h.id || ((h.id = nt()), (ch = !0));
    return (ch && (await b()), r.json({ ...c, x: mcXView(c, t, r), rapat: mcPjRapatView(c, t, r), landingAg: await Ci(e).then((x) => ({ proyek: (x.agenda || {}).proyek !== !1, hidden: ((x.agenda || {}).hidden || []).includes(c.id) })).catch(() => null), canEdit: Nt(c, t, r.isK), isLead: Nt(c, t, r.isK), can: mcPjCaps(c, t, r), me: t.email, roleOpts: await M(e, "proj_roles", []) }));
  }
  if (!w && d === "PATCH") {
    let k = await a.json().catch(() => ({}));
    mcPjCan(c, t, r, Object.keys(k).length && Object.keys(k).every((x) => x === "links") ? "dokumen" : "proyek") || r.deny("Hanya ketua proyek / PJ / Koordinator acara, atau anggota yang diberi hak akses");
    for (let h of ["name", "goal", "start", "end", "status"])
      k[h] !== void 0 && (c[h] = String(k[h]).slice(0, h === "goal" ? 1500 : 120));
    await mc26LpSet(e, c, k);
    return (
      Array.isArray(k.links) &&
        (c.links = k.links
          .map((h) => mcPjL(h, t))
          .filter(Boolean)
          .slice(-100)),
      await b(),
      r.json({ ok: !0 })
    );
  }
  if (w === "divs" && d === "POST") {
    mcPjCan(c, t, r, "tim") || r.deny("Hanya ketua proyek / Koordinator yang bisa mengatur divisi proyek");
    let k = await a.json().catch(() => ({})),
      L = Array.isArray(c.divs) ? c.divs.slice() : [],
      lo = (x) => String(x || "").trim().toLowerCase();
    for (let h of Array.isArray(k.add) ? k.add : []) {
      let n0 = String(h || "").trim().slice(0, 60);
      n0 && !L.some((j) => lo(j) === lo(n0)) && L.push(n0);
    }
    Array.isArray(k.remove) && (L = L.filter((j) => !k.remove.some((h) => lo(h) === lo(j))));
    k.recruit !== void 0 && (c.recruit = !!k.recruit);
    c.divs = L.slice(0, 40);
    return (await b(), r.json({ ok: !0, divs: c.divs, recruit: c.recruit }));
  }
  if (w === "roles" && d === "POST") {
    mcPjCan(c, t, r, "tim") || r.deny("Hanya ketua proyek / Koordinator yang bisa mengatur jabatan");
    let k = await a.json().catch(() => ({})),
      L = await M(e, "proj_roles", []),
      lo = (x) => String(x || "").trim().toLowerCase();
    for (let h of Array.isArray(k.add) ? k.add : []) {
      let n = String(h || "").trim().slice(0, 40);
      n && !L.some((j) => lo(j) === lo(n)) && L.push(n);
    }
    Array.isArray(k.remove) && (L = L.filter((j) => !k.remove.some((h) => lo(h) === lo(j))));
    return ((L = L.slice(0, 80)), await U(e, "proj_roles", L), r.json({ ok: !0, roleOpts: L }));
  }
  if (w === "publik" && d === "POST") {
    mcPjCan(c, t, r, "proyek") || r.deny("Hanya ketua proyek / Koordinator yang bisa mengatur tampilan di halaman depan");
    let k = await a.json().catch(() => ({}));
    ((c.pub = !!k.on), (c.pubBy = t.name), (c.pubAt = Ra()));
    return (await b(), await qr(e).catch(() => {}), r.json({ ok: !0, pub: c.pub }));
  }
  if (w === "live" || w === "materi") {
    let k = d === "GET" || d === "DELETE" ? {} : await a.json().catch(() => ({})),
      lead = mcPjCan(c, t, r, w === "live" ? "event" : "materi"),
      S = (v, n) => String(v ?? "").trim().slice(0, n),
      U2 = (v) => {
        let x = String(v || "").trim();
        return x ? mcPjU(x) || r.bad("Link tidak valid: " + x.slice(0, 60)) : "";
      };
    if (w === "live") {
      c.live = c.live || [];
      let LST = ["Terjadwal", "Live", "Selesai", "Dibatalkan"],
        fill = (s) => {
          for (let f of ["title", "platform", "host", "moderator", "speaker", "notes"])
            k[f] !== void 0 && (s[f] = S(k[f], f === "notes" ? 2e3 : 120));
          for (let f of ["venue", "room", "meetId", "passcode", "address", "venueNote", "waNumber", "callType", "pfName"])
            k[f] !== void 0 && (s[f] = S(k[f], f === "address" || f === "venueNote" ? 600 : 120));
          k.mode !== void 0 && ["Online", "Offline", "Hybrid"].includes(k.mode) && (s.mode = k.mode);
          k.capacity !== void 0 && (s.capacity = Math.max(0, Math.min(1e5, parseInt(k.capacity) || 0)));
          for (let f of ["date"]) k[f] !== void 0 && (s[f] = S(k[f], 16));
          k.duration !== void 0 && (s.duration = Math.max(0, Math.min(1440, parseInt(k.duration) || 0)));
          k.status !== void 0 && LST.includes(k.status) && (s.status = k.status);
          for (let f of ["url", "joinUrl", "pubUrl", "maps", "waGroup", "rundown", "attendance", "feedback", "recording", "qna"])
            k[f] !== void 0 && (s[f] = U2(k[f]));
          Array.isArray(k.check) &&
            (s.check = k.check.slice(0, 30).map((x) => ({ t: S(x.t, 120), done: !!x.done })).filter((x) => x.t));
        };
      if (!y && d === "POST") {
        lead || r.deny("Hanya ketua proyek / Koordinator yang bisa menjadwalkan live");
        let s = { id: nt(), status: "Terjadwal", created: Ra(), by: t.name, check: [] };
        return (fill(s), s.title || (s.title = c.name), c.live.push(s), (c.live = c.live.slice(-60)), await b(), c.pub && (await qr(e).catch(() => {})), r.json({ ok: !0, session: s }));
      }
      let s = c.live.find((x) => x.id === y);
      if ((s || r.bad("Sesi live tidak ditemukan"), d === "DELETE"))
        return (lead || r.deny("Hanya ketua proyek / Koordinator"), (c.live = c.live.filter((x) => x.id !== y)), await b(), c.pub && (await qr(e).catch(() => {})), r.json({ ok: !0 }));
      if (d === "PATCH") {
        if (!lead) {
          let only = Object.keys(k).every((f) => f === "check");
          only || r.deny("Anggota tim hanya bisa mencentang checklist. Ubah sesi oleh ketua proyek / Koordinator.");
        }
        let prev = s.status;
        return (
          fill(s),
          (s.updated = Ra()),
          (s.updatedBy = t.name),
          await b(), c.pub && (await qr(e).catch(() => {})),
          s.status === "Live" &&
            prev !== "Live" &&
            (await Q(e, f(), {
              kind: "info",
              title: `\u{1F534} Sedang live: ${s.title || c.name}`,
              body: `${s.speaker ? "Pemateri: " + s.speaker + ". " : ""}Buka tab Mode event proyek "${c.name}".`,
              link: "#/proyek/" + c.id + "?tab=live",
            }).catch(() => {})),
          r.json({ ok: !0, session: s })
        );
      }
    }
    if (w === "materi") {
      c.materi = c.materi || [];
      let MST = ["Diajukan", "Disetujui", "Perlu revisi"];
      if (!y && d === "POST") {
        let m = {
          id: nt(),
          title: S(k.title, 140),
          speaker: S(k.speaker, 100),
          jenis: S(k.jenis || "Slide", 30),
          url: U2(k.url),
          sessionId: S(k.sessionId, 30),
          note: S(k.note, 600),
          status: "Diajukan",
          by: t.name,
          byEmail: t.email,
          at: Ra(),
        };
        return (
          m.url || r.bad("Isi link Google Drive materi"),
          m.title || (m.title = "Materi " + (m.speaker || c.name)),
          c.materi.push(m),
          (c.materi = c.materi.slice(-200)),
          await b(),
          lead ||
            (await Q(e, mcPjLeads(c, t), {
              kind: "info",
              title: `\u{1F4DA} Materi baru: ${m.title}`,
              body: `Dikirim ${t.name} untuk proyek "${c.name}". Tinjau di tab Materi.`,
              link: "#/proyek/" + c.id + "?tab=materi",
            }).catch(() => {})),
          r.json({ ok: !0, materi: m })
        );
      }
      let m = c.materi.find((x) => x.id === y);
      m || r.bad("Materi tidak ditemukan");
      let own = lead || re(m.byEmail || "") === re(t.email);
      if (d === "DELETE")
        return (own || r.deny("Hanya pengirim materi / ketua proyek / Koordinator"), (c.materi = c.materi.filter((x) => x.id !== y)), await b(), r.json({ ok: !0 }));
      if (d === "PATCH") {
        own || r.deny("Hanya pengirim materi / ketua proyek / Koordinator");
        for (let f of ["title", "speaker", "jenis", "note", "sessionId"]) k[f] !== void 0 && (m[f] = S(k[f], f === "note" ? 600 : 140));
        k.url !== void 0 && (m.url = U2(k.url) || m.url);
        k.status !== void 0 &&
          (lead || r.deny("Status materi diatur oleh ketua proyek / Koordinator"),
          MST.includes(k.status) && ((m.status = k.status), (m.reviewBy = t.name), (m.reviewAt = Ra())));
        k.review !== void 0 && lead && (m.review = S(k.review, 300));
        return (await b(), r.json({ ok: !0, materi: m }));
      }
    }
  }
  if (w === "invite" && d === "POST") {
    mcPjCan(c, t, r, "tim") || r.deny("Hanya ketua proyek / Koordinator yang bisa mengatur link undangan");
    let k = await a.json().catch(() => ({})),
      __g = !Nt(c, t, r.isK) && /ketua|koordinator|\bpj\b|leader/i.test(String(k.role || "")) && r.deny("Jabatan Ketua / PJ / Koordinator / Project Leader hanya bisa diberikan oleh ketua proyek / Koordinator"),
      v = c.invite || { on: !0, approve: !1, role: "Anggota" };
    if (!v.token || k.reset) {
      v.token && mc31InvOld.set(c, v.token);
      v.token = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
      v.uses = 0;
      v.at = Ra();
      v.by = t.name;
    }
    k.on !== void 0 && (v.on = !!k.on);
    k.approve !== void 0 && (v.approve = !!k.approve);
    k.role !== void 0 && (v.role = String(k.role || "").trim().slice(0, 40));
    v.role || (v.role = "Anggota");
    c.invite = v;
    await U(e, "projinv:" + v.token, c.id);
    await b();
    await mc31InvDrop(e, c, v.token);
    return r.json({ ok: !0, invite: v });
  }
  if (w === "joinreq" && d === "POST") {
    mcPjCan(c, t, r, "tim") || r.deny("Hanya ketua proyek / Koordinator yang bisa menyetujui");
    let k = await a.json().catch(() => ({})),
      q2 = (c.joinReq || []).find((x) => re(x.email) === re(k.email));
    q2 || r.bad("Permintaan tidak ditemukan");
    !Nt(c, t, r.isK) && /ketua|koordinator|\bpj\b|leader/i.test(String(k.role || "")) && r.deny("Jabatan Ketua / PJ / Koordinator / Project Leader hanya bisa diberikan oleh ketua proyek / Koordinator");
    c.joinReq = c.joinReq.filter((x) => x !== q2);
    if (k.accept) {
      c.members.some((x) => re(x.email) === re(q2.email)) ||
        (c.members.push({
          email: q2.email,
          name: q2.name,
          role: String(k.role || c.invite?.role || "Anggota").slice(0, 40),
          divisi: q2.divisi || "",
          via: "link",
          joined: Ra(),
        }),
        c.invite && (c.invite.uses = (c.invite.uses || 0) + 1),
        (c.chat = [...(c.chat || []), { at: Ra(), name: "Sistem", email: "", text: `${q2.name} bergabung lewat link undangan \u{1F517} (disetujui ${t.name})` }]));
    }
    await b();
    await Q(e, [q2.email], {
      kind: "info",
      title: k.accept ? `✅ Anda diterima di proyek "${c.name}"` : `Permintaan bergabung ke "${c.name}" belum diterima`,
      body: k.accept ? `Disetujui oleh ${t.name}. Buka dashboard proyek untuk tugas & diskusi.` : `Hubungi panitia proyek bila ada pertanyaan.`,
      link: k.accept ? "#/proyek/" + c.id : "#/",
    }).catch(() => {});
    return r.json({ ok: !0, members: c.members, joinReq: c.joinReq });
  }
  if (w === "links" && !y && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = mcPjL({ url: k.url, title: k.title, jenis: k.jenis, note: k.note, fid: k.fid, mime: k.mime }, t);
    if (
      (h || r.bad("Link tidak valid. Contoh: https://drive.google.com/… atau canva.com/…"), k.taskId)
    ) {
      let x = c.tasks.find((j) => j.id === k.taskId);
      (x || r.bad("Tugas tidak ditemukan"), (x.links = [...(x.links || []), h].slice(-30)));
    } else c.links = [...(c.links || []), h].slice(-100);
    return (await b(), r.json({ ok: !0, link: h }));
  }
  if (w === "links" && y && d === "DELETE") {
    let own = (h) => mcPjCan(c, t, r, "dokumen") || re(h.byEmail || "") === re(t.email),
      h = (c.links || []).find((j) => j.id === y);
    if (h)
      (own(h) || r.deny("Hanya pengunggah link, ketua proyek, atau Koordinator yang bisa menghapus"),
        (c.links = c.links.filter((j) => j.id !== y)));
    else {
      let x = c.tasks.find((j) => (j.links || []).some((l) => l.id === y));
      (x || r.bad("Link tidak ditemukan"),
        (h = x.links.find((l) => l.id === y)),
        own(h) || r.deny("Hanya pengunggah link, ketua proyek, atau Koordinator yang bisa menghapus"),
        (x.links = x.links.filter((l) => l.id !== y)));
    }
    return (await b(), r.json({ ok: !0 }));
  }
  if (w === "members" && d === "POST") {
    mcPjCan(c, t, r, "tim") || r.deny("Hanya ketua proyek / PJ / Koordinator acara, atau anggota yang diberi hak akses");
    let k = await a.json().catch(() => ({})),
      h = await r.loadAccessList(n),
      j = [];
    if (!Nt(c, t, r.isK)) {
      let LR = /ketua|koordinator|\bpj\b|leader/i,
        isL = (em) => re(em) === re(c.owner) || LR.test((c.members.find((x) => re(x.email) === re(em)) || {}).role || "");
      ((Array.isArray(k.remove) && k.remove.some(isL)) ||
        (Array.isArray(k.roles) && k.roles.some((v) => isL(v.email) || LR.test(v.role || ""))) ||
        (Array.isArray(k.members) && k.members.some((v) => LR.test(v.role || "")))) &&
        r.deny("Jabatan Ketua / PJ / Koordinator / Project Leader hanya bisa diatur oleh ketua proyek / Koordinator");
    }
    for (let v of Array.isArray(k.members) ? k.members : []) {
      let E = h.find((_) => re(_.email) === re(v.email) && _.active);
      E && !c.members.some((_) => re(_.email) === re(E.email))
        ? (c.members.push({
            email: E.email,
            name: E.name,
            role: String(v.role || "Anggota").slice(0, 40),
            divisi: E.divisi || E.level,
          }),
          j.push(E.email))
        : !E &&
          v.manual &&
          String(v.name || "").trim() &&
          c.members.push({
            email: re(v.email || "") || "manual-" + nt() + "@luar",
            name: String(v.name).trim().slice(0, 80),
            role: String(v.role || "Anggota").slice(0, 40),
            divisi: String(v.divisi || "Luar / manual").slice(0, 60),
            manual: !0,
          });
    }
    if (
      (Array.isArray(k.remove) &&
        (c.members = c.members.filter((v) => !k.remove.includes(v.email) || re(v.email) === re(c.owner))),
      Array.isArray(k.roles))
    )
      for (let v of k.roles) {
        let E = c.members.find((_) => _.email === v.email);
        E && (v.role !== void 0 && (E.role = String(v.role || "Anggota").slice(0, 40)), v.pdiv !== void 0 && (E.pdiv = String(v.pdiv || "").slice(0, 60)));
      }
    return (
      await b(),
      j.length &&
        (await Q(e, j, {
          kind: "info",
          title: `\u{1F91D} Anda tergabung di proyek "${c.name}"`,
          body: `Ditambahkan oleh ${t.name}.`,
          link: "#/proyek/" + c.id,
        })),
      r.json({ ok: !0, members: c.members })
    );
  }
  if (w === "tasks" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      as = mcPjAsg(k),
      h = {
        id: nt(),
        title: String(k.title || "").slice(0, 160),
        phase: String(k.phase || "Pelaksanaan").slice(0, 40),
        status: mcPjSt.includes(k.status) ? k.status : "Belum mulai",
        assignee: as[0] || "",
        assignees: as,
        start: String(k.start || "").slice(0, 16),
        deadline: String(k.deadline || "").slice(0, 16),
        priority: String(k.priority || "").slice(0, 20),
        weight: ["1", "2", "3"].includes(String(k.weight)) ? String(k.weight) : "",
        note: String(k.note || "").slice(0, 4e3),
        links: (Array.isArray(k.links) ? k.links : [])
          .map((l) => mcPjL(l, t))
          .filter(Boolean)
          .slice(0, 30),
        created: Ra(),
        by: t.name,
        byEmail: re(t.email), // MCFITUR-47: the creator may delete their own task
      };
    h.status === "Selesai" && (h.completedAt = Ra());
    return (
      h.title || r.bad("Judul tugas wajib diisi"),
      c.tasks.push(h),
      await b(),
      as.filter((j) => re(j) !== re(t.email)).length &&
        (await Q(e, as.filter((j) => re(j) !== re(t.email)), {
          kind: "tugas",
          title: `\u{1F9FE} Tugas proyek "${c.name}": ${h.title}`,
          body: h.deadline ? "Deadline " + h.deadline : "",
          link: "#/proyek/" + c.id,
        })),
      r.json({ ok: !0, task: h })
    );
  }
  if (w === "tasks" && y && d === "PATCH") {
    let k = c.tasks.find((j) => j.id === y);
    k || r.bad("Tugas tidak ditemukan");
    let h = await a.json().catch(() => ({})),
      old = mcPjAsg(k);
    for (let j of ["title", "phase", "status", "priority", "note"])
      h[j] !== void 0 && (k[j] = String(h[j]).slice(0, j === "note" ? 4e3 : 160));
    for (let j of ["start", "deadline"]) h[j] !== void 0 && (k[j] = String(h[j] || "").slice(0, 16));
    h.weight !== void 0 && (k.weight = ["1", "2", "3"].includes(String(h.weight)) ? String(h.weight) : "");
    if (h.assignees !== void 0 || h.assignee !== void 0) {
      let as = mcPjAsg(h);
      ((k.assignees = as), (k.assignee = as[0] || ""));
      let nw = as.filter((j) => !old.includes(j) && re(j) !== re(t.email));
      nw.length &&
        (await Q(e, nw, {
          kind: "tugas",
          title: `\u{1F9FE} Tugas proyek "${c.name}": ${k.title}`,
          body: k.deadline ? "Deadline " + String(k.deadline).replace("T", " ") : "",
          link: "#/proyek/" + c.id + "?tab=tugas",
        }));
    }
    Array.isArray(h.links) &&
      (k.links = h.links
        .map((l) => mcPjL({ ...((k.links || []).find((o) => o.id && o.id === l.id) || {}), ...l }, t))
        .filter(Boolean)
        .slice(0, 30));
    return (
      k.status === "Selesai" && !k.completedAt && (k.completedAt = Ra()),
      await b(),
      r.json({ ok: !0, task: k })
    );
  }
  if (w === "tasks" && y && d === "DELETE")
    return (
      mcPjCan(c, t, r, "tugas") ||
        // MCFITUR-47 (owner decision 11 Des 2026): the member who created the task may delete it
        mcPjByMe(c.tasks.find((k) => k.id === y), t) ||
        r.deny("Hanya pembuat tugas, ketua proyek / PJ / Koordinator acara, atau anggota yang diberi hak akses"),
      (c.tasks = c.tasks.filter((k) => k.id !== y)),
      await b(),
      r.json({ ok: !0 })
    );
  if (w === "rapat" && y && d === "DELETE") {
    let x = (c.rapat || []).find((h) => h.id === y);
    x || r.bad("Rapat tidak ditemukan");
    mcPjCan(c, t, r, "rapat") ||
      re(x.byEmail || "") === re(t.email) ||
      r.deny("Hanya pembuat rapat, Ketua / PJ / Koordinator acara / Project Leader, atau anggota dengan akses Kelola rapat");
    x.status === "Dibatalkan" && r.bad("Rapat ini sudah dibatalkan");
    let warn = [];
    if (x.calId)
      try {
        let D = await M(e, "meet:" + x.calId, null),
          res = await us(e, s, n, D?.calendarId || s.calendarId(), x.calId, D, t);
        warn = res.warnings || [];
      } catch (er) {
        warn.push("Google Calendar: " + er.message);
      }
    ((x.status = "Dibatalkan"), (x.cancelBy = t.name), (x.cancelAt = Ra()));
    c.chat = [
      ...(c.chat || []),
      { id: nt(), at: Ra(), name: "Sistem", email: "", text: `❌ Rapat "${x.title}" (${x.date} ${x.time} WIB) dibatalkan oleh ${t.name}.` },
    ].slice(-300);
    await b();
    return r.json({ ok: !0, warnings: warn });
  }
  if (w === "akses" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      lead = Nt(c, t, r.isK),
      ok = (L) => [...new Set((Array.isArray(L) ? L : []).filter((x) => MCPJ_CAPK.includes(x)))],
      lk = "#/proyek/" + c.id + "?tab=tim",
      cl = (e0) => (c.members.find((x) => re(x.email) === re(e0)) || {}).email || e0;
    ((c.access = c.access || {}), (c.accessReq = c.accessReq || []));
    if (k.action === "ajukan") {
      let caps = ok(k.caps),
        me = re(t.email);
      caps.length || r.bad("Pilih minimal satu hak akses");
      c.accessReq = c.accessReq.filter((x) => !(x.status === "Menunggu" && re(x.email) === me));
      let q0 = {
        id: nt(),
        email: t.email,
        name: t.name,
        caps,
        note: String(k.note || "").trim().slice(0, 500),
        at: Ra(),
        status: "Menunggu",
      };
      (c.accessReq.push(q0), (c.accessReq = c.accessReq.slice(-100)), await b());
      let L = mcPjLeads(c, t);
      L.length &&
        (await Q(e, L, {
          kind: "info",
          title: `\u{1F511} ${t.name} mengajukan hak akses di "${c.name}"`,
          body: caps.map(mcPjCapL).join(", ") + (q0.note ? " \xB7 " + q0.note : "") + ". Tinjau di tab Tim → Hak akses tim.",
          link: lk,
        }).catch(() => {}));
      return r.json({ ok: !0, request: q0 });
    }
    lead || r.deny("Hanya Ketua / PJ / Koordinator acara / Project Leader yang bisa mengatur hak akses");
    if (k.action === "putus") {
      let q0 = c.accessReq.find((x) => x.id === k.id);
      (q0 || r.bad("Pengajuan tidak ditemukan"), q0.status !== "Menunggu" && r.bad("Pengajuan ini sudah diputuskan"));
      let caps = k.caps ? ok(k.caps) : q0.caps,
        me = re(q0.email);
      (k.approve && !caps.length && r.bad("Pilih minimal satu hak akses untuk disetujui"),
        Object.assign(q0, {
          status: k.approve ? "Disetujui" : "Ditolak",
          reason: String(k.reason || "").trim().slice(0, 300),
          granted: k.approve ? caps : [],
          by: t.name,
          decidedAt: Ra(),
        }),
        k.approve && (c.access[me] = [...new Set([...(c.access[me] || []), ...caps])]),
        await b());
      await Q(e, [q0.email], {
        kind: "info",
        title: k.approve ? `✅ Hak akses disetujui di "${c.name}"` : `⛔ Pengajuan hak akses ditolak di "${c.name}"`,
        body:
          (k.approve ? "Akses: " + caps.map(mcPjCapL).join(", ") : "Oleh " + t.name) + (q0.reason ? " \xB7 Catatan: " + q0.reason : ""),
        link: lk,
      }).catch(() => {});
      return r.json({ ok: !0, request: q0, access: c.access });
    }
    if (k.action === "atur") {
      let mem = new Set(c.members.map((x) => re(x.email))),
        prev = c.access || {},
        nx = {};
      for (let [em, L] of Object.entries(k.members || {})) mem.has(re(em)) && ok(L).length && (nx[re(em)] = ok(L));
      ((c.access = nx), (c.accessAll = ok(k.all)), (c.accessBy = t.name), (c.accessAt = Ra()), await b());
      let up = Object.keys(nx).filter((x) => x !== re(t.email) && nx[x].some((z) => !(prev[x] || []).includes(z)));
      up.length &&
        (await Q(e, up.map(cl), {
          kind: "info",
          title: `\u{1F510} Hak akses Anda di "${c.name}" diperbarui`,
          body: "Diatur oleh " + t.name + ". Buka tab Tim untuk melihat akses Anda.",
          link: lk,
        }).catch(() => {}));
      return r.json({ ok: !0, access: c.access, accessAll: c.accessAll });
    }
    r.bad("Aksi tidak dikenal");
  }
  if (w === "chat" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = String(k.text || "")
        .trim()
        .slice(0, 2e3);
    let fl = (Array.isArray(k.files) ? k.files : [])
      .slice(0, 8)
      .filter((x) => x && /^https:\/\//.test(String(x.url || "")))
      .map((x) => ({ id: String(x.id || "").slice(0, 80), name: String(x.name || "lampiran").slice(0, 120), url: String(x.url).slice(0, 600), type: String(x.type || "").slice(0, 60), kind: x.kind === "link" ? "link" : "file" }));
    h || fl.length || r.bad("Tulis pesan terlebih dahulu");
    let me = re(t.email),
      rp = k.replyTo ? (c.chat || []).find((x) => String(x.id || x.at) === String(k.replyTo)) : null,
      tgS = new Set(k.all ? c.members.map((x) => re(x.email)) : (Array.isArray(k.mentions) ? k.mentions : []).map((x) => re(x))),
      tg = c.members.filter((x) => tgS.has(re(x.email)) && re(x.email) !== me).map((x) => x.email).slice(0, k.all ? 400 : 30),
      msg = { id: nt(), at: Ra(), name: t.name, email: t.email, text: h };
    (rp && (msg.replyTo = { id: rp.id || rp.at, name: rp.name, email: rp.email, text: String(rp.text || "").slice(0, 160) }),
      tg.length && (msg.mentions = tg),
      fl.length && (msg.files = fl),
      k.all && (msg.all = !0),
      c.chat.push(msg),
      (c.chat = c.chat.slice(-300)),
      await b());
    let lk = "#/proyek/" + c.id + "?tab=forum",
      tgL = tg.map(re),
      rpE = rp && rp.email && re(rp.email) !== me && !tgL.includes(re(rp.email)) ? [rp.email] : [],
      rest = f().filter((x) => !tgL.includes(re(x)) && !rpE.map(re).includes(re(x)));
    (tg.length &&
      (await Q(e, tg, {
        kind: "info",
        title: k.all ? `\u{1F4E3} ${t.name} menandai semua anggota di "${c.name}"` : `\u{1F3F7}️ ${t.name} menandai Anda di "${c.name}"`,
        body: (h || "\u{1F4CE} " + fl.map((x) => x.name).join(", ")).slice(0, 160),
        link: lk,
      }).catch(() => {})),
      rpE.length &&
        (await Q(e, rpE, {
          kind: "info",
          title: `↩️ ${t.name} membalas pesan Anda di "${c.name}"`,
          body: (h || "\u{1F4CE} " + fl.map((x) => x.name).join(", ")).slice(0, 160),
          link: lk,
        }).catch(() => {})),
      rest.length &&
        (await Q(e, rest, {
          kind: "info",
          title: `\u{1F4AC} ${t.name} di "${c.name}"`,
          body: (h || "\u{1F4CE} " + fl.map((x) => x.name).join(", ")).slice(0, 160),
          link: lk,
        })));
    return r.json({ ok: !0, chat: c.chat });
  }
  return null;
}
