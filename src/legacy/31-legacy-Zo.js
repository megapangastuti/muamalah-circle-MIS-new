async function Zo(a, e, i, t, n, s, u, o) {
  let [r, m, l, w] = o,
    y = {
      json: V,
      deny: ae,
      bad: se,
      isK: te,
      loadAccessList: ke,
      canManageDivision: Oa,
      parseBody: ia,
      myNotionId: Fa,
      HttpError: ze,
      roleLetter: Wa,
      taskShape: fa,
      canTrash: qi,
      canSchema: Yt,
    };
  if (r === "projects" || r === "hira" || (r === "tasks" && l === "share-email")) {
    let d = await os(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "smc") {
    let d = await Qs(a, e, t, n, o, y);
    if (d) return d;
  }
  if (r === "share") {
    let d = await Hs(a, e, t, n, o, y, u);
    if (d) return d;
  }
  if (["proj-tpl", "lpproj", "daftar"].includes(r)) {
    let d = await Ps(a, e, t, n, o, y);
    if (d) return d;
  }
  if (r === "proyek36") {
    let d = await zs(a, e, i, t, n, o, y);
    if (d) return d;
  }
  if (r === "photos" || r === "vol") {
    let d = await ws(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "push" || r === "akun" || r === "fin") {
    let d = await ss(a, e, i, t, n, s, u, o, {
      ...y,
      isFinance: mt,
      finEditor: qs,
      financeDrive: ga("finance")?.drive || "",
    });
    if (d) return d;
  }
  if (r === "cross") {
    let d = await Go(a, e, t, n, s, u, o);
    if (d) return d;
  }
  if (r === "notif-email") {
    let d = await qn(a, e, t, { json: V, deny: ae, bad: se, isK: te });
    if (d) return d;
  }
  if (r === "notulensi") {
    // MCFITUR-62: notulensi read/written on the website
    let d = await mc62Api(a, e, t, n, o, y);
    if (d) return d;
  }
  if (r === "relasi") {
    // MCFITUR-69: donor and sponsor databases
    let d = await mc69Api(a, e, i, t, n, o);
    if (d) return d;
  }
  if (r === "breakout" || (r === "meetings" && l === "notulensi")) {
    let d = await Rs(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "leaderboard" || r === "ringkasan" || (r === "divisions" && l === "taskform")) {
    let d = await Es(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (
    [
      "notif",
      "checkin",
      "anggota",
      "kajian",
      "calendars",
      "agenda",
      "berita-acara",
      "bulanan",
      "prefs",
      "feedback",
    ].includes(r) ||
    (r === "meetings" && m && ["DELETE", "PATCH"].includes(a.method)) ||
    (r === "tasks" && m && ["detail", "full", "note", "upload"].includes(l))
  ) {
    let d = await ms(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "members" && a.method === "GET") {
    t.level === "Staff" && ae();
    let d = (await ke(n)).filter((g) => g.active && g.email);
    return V({
      members: d.map((g) => ({
        name: g.name,
        email: g.email,
        wa: g.wa || "",
        level: g.level,
        divisi: g.divisi,
        divKey: Xe(g.divisi)?.key || null,
      })),
    });
  }
  if (r === "landing-admin") {
    if (
      ((await Vt(e, t, te)) ||
        ae("Kelola landing page khusus Koordinator, PIC Multimedia & operator landing page"),
      a.method === "POST")
    ) {
      let c = await a.json().catch(() => ({}));
      await Ts(e, c.cfg || {});
    }
    let d = await ot(e, n, { fresh: a.method === "POST", google: s }).catch(() => null),
      g = await Ci(e);
    return V({
      cfg: g,
      defaults: Ki,
      auto: d?.auto || {},
      photos: d?.photos?.length || 0,
      videos: d?.videos || [],
      channelId: d?.youtube?.channelId || null,
      memberSheetName: g.memberSheetName || null,
      upcoming: d?.upcoming || [],
    });
  }
  if (r === "updates" && a.method === "GET") {
    let d = Wa(t);
    return V(
      await n.cached(`updates:${d}:${t.divKey || ""}`, 300, async () => {
        let g = new Date(Date.now() - 12096e5).toISOString(),
          c = [],
          ntlDiv = "KB".includes(d) ? null : Fe[t.divKey]?.notulensi; // MCFITUR-63: own division only (cache key = level + division)
        (("KB".includes(d) || ("PS".includes(d) && ntlDiv)) &&
          c.push({
            ds: Ee,
            only: ntlDiv ? { property: "Divisi/Event", multi_select: { contains: ntlDiv } } : null,
            type: "Notulensi",
            ico: "\u{1F4D2}",
            href: (f) => "#/notulensi?id=" + f.id.replace(/-/g, ""), // MCFITUR-62: open in the website popup
          }),
          "KPSB".includes(d) &&
            c.push({
              ds: Za,
              type: "SOP",
              ico: "\u{1F4D0}",
              href: (f) => "#/page/" + f.id.replace(/-/g, ""),
            }),
          "KPSB".includes(d) &&
            c.push({
              ds: wt,
              type: "Link Penting",
              ico: "\u{1F517}",
              href: (f) => f.props["Link "] || f.props.Link || "#/sop",
            }),
          "KP".includes(d) &&
            c.push({ ds: We, type: "Berita Acara", ico: "\u{1F4DD}", href: () => "#/laporan?tab=berita" }),
          d !== "B" &&
            c.push({
              ds: Ce,
              type: "Kegiatan",
              ico: "\u{1F3AA}",
              href: (f) => "#/kegiatan/" + f.id.replace(/-/g, ""),
            }),
          te(t) && c.push({ ds: Ve, type: "Feedback", ico: "\u{1F4AC}", href: () => "#/feedback" }),
          ["K", "P", "V"].includes(d) &&
            c.push({
              ds: q.projects,
              type: "Project Volunteer",
              ico: "\u{1F4BC}",
              href: () => "#/volunteer?tab=projects",
            }));
        let b = [];
        return (
          await Promise.all(
            c.map(async (f) => {
              try {
                let { results: k } = await n.query(f.ds, {
                  filter: f.only
                    ? { and: [{ timestamp: "created_time", created_time: { on_or_after: g } }, f.only] }
                    : { timestamp: "created_time", created_time: { on_or_after: g } },
                  sorts: [{ timestamp: "created_time", direction: "descending" }],
                  pageSize: 8,
                });
                for (let h of k.map(J))
                  b.push({
                    type: f.type,
                    ico: f.ico,
                    title: h.title || "(tanpa judul)",
                    at: h.created,
                    href: f.href(h),
                  });
              } catch {}
            }),
          ),
          b.sort((f, k) => String(k.at).localeCompare(String(f.at))),
          { items: b.slice(0, 30) }
        );
      }),
    );
  }
  if (r === "about" && a.method === "GET") {
    let d = await n.cached("about", 600, () => Re(n, ht));
    return V({ blocks: d.filter((g) => g.type === "column_list") });
  }
  if (r === "db" && m && !l && a.method === "GET") {
    let d = await Xt(n, m);
    await mc69NoBypass(e, t, d.id); // MCFITUR-69: donor and sponsor data leave only through an approved export
    // MCFITUR-63: PIC/Staff get the column options of Notulensi Rapat (meeting form), never its rows
    if (x(d.id) === x(Ee) && !mc62IsAll(t) && "PS".includes(Wa(t)))
      return V({ id: d.id, title: Oe(d.title), schema: He(d), rows: [], next_cursor: null, canWrite: !1, canEdit: !1, note: "Notulensi dibaca di menu Notulensi." });
    await an(t, n, d.id, "data_source");
    let g = He(d);
    if (i.searchParams.get("schema") === "1")
      return V({ id: d.id, title: Oe(d.title), schema: g, canWrite: ya(t, d.id), canSchema: Yt(t, d.id) });
    let c = g.find((D) => D.type === "title"),
      b = c?.name,
      f = i.searchParams.get("q"),
      k = [];
    f && c && k.push({ property: c.id, title: { contains: f } });
    let h = i.searchParams.get("fp"),
      j = (i.searchParams.get("fv") || "").split("|").filter(Boolean);
    if (h && j.length && d.properties[h]) {
      let D = d.properties[h].type,
        P = d.properties[h].id,
        p = (A) =>
          D === "multi_select"
            ? { property: P, multi_select: { contains: A } }
            : D === "status"
              ? { property: P, status: { equals: A } }
              : D === "select"
                ? { property: P, select: { equals: A } }
                : D === "rich_text"
                  ? { property: P, rich_text: { contains: A } }
                  : null,
        S = ["multi_select", "select", "status"].includes(D)
          ? (d.properties[h][D]?.options || []).map((A) => A.name)
          : null,
        I = S ? j.filter((A) => S.includes(A)) : j;
      if (!I.length)
        return V({
          id: d.id,
          title: Oe(d.title) || "Database",
          description: Oe(d.description),
          icon: d.icon?.emoji || null,
          schema: g,
          titleProp: b,
          rows: [],
          next_cursor: null,
          canWrite: ya(t, d.id),
          canEdit:
            ya(t, d.id) &&
            (!["Staff", "Volunteer", "Pembina"].includes(t.level) || [tt, it].map(x).includes(x(d.id)) || mc58Staff(t, d.id)), // MCFITUR-58
          ...(mc58Staff(t, d.id) ? { mc58Lock: mc58Locked(d.properties) } : {}),
          url: `https://www.notion.so/${x(d.parent?.database_id || d.id).replace(/-/g, "")}`,
          note: `Belum ada data berlabel "${j.join(", ")}".`,
        });
      let C = I.map(p).filter(Boolean);
      C.length && k.push(C.length === 1 ? C[0] : { or: C });
    }
    let v = k.length === 0 ? void 0 : k.length === 1 ? k[0] : { and: k },
      E = i.searchParams.get("all") === "1",
      { results: _, next_cursor: K } = await n.query(d.id, {
        filter: v,
        all: E,
        cursor: i.searchParams.get("cursor") || void 0,
        sorts: [{ timestamp: "created_time", direction: "descending" }],
      });
    return V({
      id: d.id,
      title: Oe(d.title) || "Database",
      description: Oe(d.description),
      icon: d.icon?.emoji || null,
      schema: g,
      titleProp: b,
      rows: _.map(J),
      next_cursor: K,
      canWrite: ya(t, d.id),
      canEdit:
        ya(t, d.id) &&
        (!["Staff", "Volunteer", "Pembina"].includes(t.level) || [tt, it].map(x).includes(x(d.id)) || mc58Staff(t, d.id)), // MCFITUR-58
      ...(mc58Staff(t, d.id) ? { mc58Lock: mc58Locked(d.properties) } : {}),
      canDelete: qi(t, d.id),
      canSchema: Yt(t, d.id),
      url: `https://www.notion.so/${x(d.parent?.database_id || d.id).replace(/-/g, "")}`,
    });
  }
  if (r === "db" && m && l === "rows" && a.method === "POST") {
    let d = await Xt(n, m);
    ya(t, d.id) || ae("Anda tidak punya izin menambah data di sini");
    let { values: g, files: c } = await ia(a);
    x(d.id) === x(qe) && !g.Status && (g.Status = "Submit");
    let b = await Uo(s, c, ["Unggahan", Oe(d.title) || "Database"]).catch((k) => {
      throw new ze(400, k.message);
    });
    er(d.properties, g, b.links, c);
    let f = await n.createPage(d.id, Z(d.properties, g));
    return V({ ok: !0, row: J(f) });
  }
  if (r === "db" && m && l === "import" && a.method === "POST") {
    let d = await Xt(n, m);
    (!ya(t, d.id) || ["Staff", "Volunteer", "Pembina"].includes(t.level)) &&
      ae("Impor data khusus Koordinator/PIC yang punya izin menulis");
    let g = await a.json().catch(() => ({})),
      c = Array.isArray(g.rows) ? g.rows.slice(0, 300) : [];
    c.length || se("Tidak ada baris untuk diimpor");
    let b = 0,
      f = [];
    for (let k = 0; k < c.length; k++)
      try {
        let h = Z(d.properties, c[k]);
        if (!Object.keys(h).length) throw new Error("tidak ada kolom yang cocok");
        (await n.createPage(d.id, h), b++);
      } catch (h) {
        f.push(`Baris ${k + 2}: ${h.message}`);
      }
    return V({ ok: b, failed: f.length, errors: f.slice(0, 20) });
  }
  if (r === "rows" && m && (a.method === "DELETE" || (l === "restore" && a.method === "POST"))) {
    let g = (await n.getPage(m).catch(() => null))?.parent?.data_source_id;
    return (
      (!g || !qi(t, g)) && ae("Anda tidak punya izin menghapus data ini"),
      await n.trashPage(m, a.method === "DELETE"),
      n.clearCache("dash:"),
      V({ ok: !0, restored: a.method !== "DELETE" })
    );
  }
  if (r === "db" && m && l === "property" && a.method === "POST") {
    let d = await Xt(n, m);
    Yt(t, d.id) || ae("Hanya Koordinator atau PIC divisi pemilik database yang bisa menambah kolom");
    let g = await a.json().catch(() => ({})),
      c = String(g.name || "")
        .trim()
        .slice(0, 80);
    (c || se("Nama kolom wajib diisi"), d.properties[c] && se("Kolom dengan nama itu sudah ada"));
    let b = (g.options || [])
        .map((k) => String(k).trim())
        .filter(Boolean)
        .slice(0, 40)
        .map((k) => ({ name: k.replace(/,/g, " ") })),
      f = {
        text: { rich_text: {} },
        number: { number: { format: "number" } },
        rupiah: { number: { format: "rupiah" } },
        date: { date: {} },
        checkbox: { checkbox: {} },
        url: { url: {} },
        email: { email: {} },
        phone: { phone_number: {} },
        people: { people: {} },
        files: { files: {} },
        select: { select: { options: b } },
        multi: { multi_select: { options: b } },
      }[g.type];
    return (f || se("Jenis kolom tidak dikenal"), await n.addProperty(d.id, c, f), V({ ok: !0 }));
  }
  if (r === "rows" && m && a.method === "PATCH") {
    // MCFITUR-58 / REC-02D: only a verified Media Staff member reads the page first (reused below: still 1x getPage);
    // the row must belong to Content. Everyone else keeps the existing order, messages and request count.
    let mcPg = t.level === "Staff" && t.divKey === "media" && mcAclOk.has(t) ? await n.getPage(m) : null,
      mcSt = !!mcPg && mc58Staff(t, mcPg.parent?.data_source_id);
    ["Staff", "Pembina", "Volunteer"].includes(t.level) && !mcSt && ae("Hanya Koordinator/PIC yang bisa mengubah data");
    let g = (mcPg || (await n.getPage(m))).parent?.data_source_id;
    ((!g || !ya(t, g)) && ae("Anda tidak punya izin mengubah data ini"),
      Object.values(me).some((k) => x(k.ds) === x(g)) && ae("Pengajuan diubah lewat menu Pengajuan"));
    let c = await n.getDataSource(g),
      { values: b } = await ia(a);
    // Media Staff: allowlisted properties only, validated before any write; a no-op update writes nothing
    if (mcSt && ((b = mc58Filter(c.properties, J(mcPg).props, b)), !Object.keys(b).length)) return V({ ok: !0, row: J(mcPg) });
    let f = await n.updatePage(m, Z(c.properties, b));
    return V({ ok: !0, row: J(f) });
  }
  if (r === "konten" && m === "kandidat" && !l && a.method === "GET") return mc59Candidates(t, n); // MCFITUR-59 picker
  if (r === "konten" && m && l === "assign" && a.method === "POST") return mc59Assign(a, e, t, n, m);
  if (r === "tasks" && m === "mine" && a.method === "GET") {
    let d = await Fa(t, n),
      g = await or(t, n, d),
      mx = await mcMineExtra(t, n, d).catch(() => ({ mine: [], un: [], so: {} }));
    return V({
      linked: !!d,
      tasks: [...g.mine, ...mx.mine],
      statusOptions: { ...mx.so, ...g.statusOptions },
      unassigned: mx.un,
    });
  }
  if (r === "tasks" && m && a.method === "PATCH") {
    let d = await n.getPage(m),
      g = x(d.parent?.data_source_id),
      { values: c } = await ia(a),
      b = await Fa(t, n);
    if (g === x(be)) {
      let _ = await n.getDataSource(be),
        K = [t.email, t.notionEmail].filter(Boolean).includes(le(d.properties["Email PIC"]?.email));
      !te(t) && t.level !== "PIC" && !K && ae("Tugas ini bukan milik Anda");
      let D = {};
      if (
        (c.status && (D.Status = c.status),
        c.note !== void 0 && (D.Catatan = c.note),
        c.link !== void 0 && (D["Link Hasil"] = c.link),
        te(t) || t.level === "PIC")
      )
        for (let p of ["PIC", "Email PIC", "Deadline", "Tahap", "Divisi", "Tugas"])
          c[p] !== void 0 && (D[p] = c[p]);
      let P = await n.updatePage(m, Z(_.properties, D));
      return (n.clearCache("dash:"), V({ ok: !0, row: J(P) }));
    }
    if (g === x(ce)) {
      let _ = await n.getDataSource(ce),
        K = ["Admin Zoom", "Livestreamer", "Operator OBS"].some((p) =>
          (d.properties[p]?.people || []).some((S) => S.id === b),
        );
      !(te(t) || (t.level === "PIC" && ["program", "multimedia"].includes(t.divKey))) &&
        !K &&
        ae("Anda bukan petugas kajian ini");
      let P = await n.updatePage(m, Z(_.properties, c.status ? { "Status Piket Multimedia": c.status } : {}));
      return (n.clearCache("dash:"), V({ ok: !0, row: J(P) }));
    }
    if (g === x(q.taskBoard)) {
      let _ = await n.getDataSource(q.taskBoard),
        K = (d.properties.Assign?.people || []).some((p) => p.id === b);
      !te(t) && t.level !== "PIC" && !K && ae("Tugas ini bukan milik Anda");
      let D = {};
      (c.status && (D.Status = c.status), c.note !== void 0 && (D.Keterangan = c.note));
      let P = await n.updatePage(m, Z(_.properties, D));
      return (n.clearCache("dash:"), V({ ok: !0, row: J(P) }));
    }
    let f = mcTodoDivs().find((_) => x(_.todo) === g);
    f || ae("Ini bukan tugas yang bisa diubah dari sini");
    let k = await n.getDataSource(f.todo),
      h = fa(k.properties),
      j = (d.properties[h.assignee]?.people || []).some((_) => _.id === b),
      mcUn = !!h.assignee && !(d.properties[h.assignee]?.people || []).length && t.divKey === f.key;
    !Oa(t, f.key) && !j && !mcUn && ae("Tugas ini bukan milik Anda");
    let v = {};
    (c.status &&
      h.status &&
      ((v[h.status] = c.status),
      h.completed &&
        Ha(k.properties, h.status, c.status) === "done" &&
        (v[h.completed] = { start: c.completedAt || Qi() })),
      c.note !== void 0 && h.note && (v[h.note] = c.note),
      Oa(t, f.key) &&
        (c.deadline !== void 0 && h.deadline && (v[h.deadline] = c.deadline || null),
        c.priority && h.priority && (v[h.priority] = c.priority)));
    let E = await n.updatePage(m, Z(k.properties, v));
    return (n.clearCache("dash:"), V({ ok: !0, row: J(E) }));
  }
  if (r === "divisions" && m) {
    let d = ga(m);
    if (!d) throw new ze(404, "Divisi tidak ditemukan");
    let g = Oa(t, d.key);
    if (
      (!g &&
        t.divKey !== d.key &&
        ae("Halaman ini khusus anggota divisi tersebut, PIC divisi, & Koordinator"),
      l && !g && ae("Hanya PIC divisi & Koordinator"),
      !l && a.method === "GET")
    ) {
      let c = await ft(n, d),
        b = await n.getDataSource(d.todo),
        f = fa(b.properties),
        k = (await ke(n)).filter((h) => h.active && (d.key === "koordinator" ? h.level === "Koordinator" : Xe(h.divisi)?.key === d.key));
      return V({
        key: d.key,
        name: d.name,
        icon: d.icon,
        page: d.page,
        drive: d.drive,
        driveId: pt(d.drive),
        tags: Fe[d.key] || {},
        dbs: [
          { title: "Jobdesk", id: d.jobdesk },
          { title: "Report", id: d.report },
          ...d.extra.map((h) => ({ title: h.title, id: h.ds })),
        ].filter((h) => h.id),
        todoId: d.todo,
        tasks: c.tasks,
        summary: gt(c.tasks),
        statusOptions: c.statusOptions,
        priorityOptions: f.priority
          ? (b.properties[f.priority][b.properties[f.priority].type]?.options || []).map((h) => h.name)
          : [],
        bobotOptions: f.bobot ? b.properties[f.bobot].select.options.map((h) => h.name) : [],
        members: k.map((h) => ({ name: h.name, email: h.email, level: h.level })),
        manage: g,
        pages: d.pages || [],
      });
    }
    if (l === "tasks" && a.method === "POST") {
      let c = await n.getDataSource(d.todo),
        b = fa(c.properties),
        { values: f, files: k } = await ia(a);
      f.title || se("Nama tugas wajib diisi");
      let h = [],
        j = [],
        v = await ke(n);
      for (let D of f.assignees || []) {
        let P = v.find((S) => S.email === le(D)),
          p = P?.notionId || (await n.userIdByEmail(P?.notionEmail || D));
        p ? h.push(p) : j.push(D);
      }
      let E = { [b.title]: f.title };
      for (let [D, P] of Object.entries(f.props || {}))
        c.properties[D] &&
          D !== b.title &&
          c.properties[D].type !== "people" &&
          (c.properties[D].type !== "files" || (Array.isArray(P) && P.every((q) => q && /^https?:\/\//i.test(q.url || "")))) &&
          (E[D] = P);
      for (let [D, P] of Object.entries(f.people || {})) {
        if (c.properties[D]?.type !== "people" || D === b.assignee) continue;
        let p = [];
        for (let S of P || []) {
          let I = v.find((A) => A.email === le(S)),
            C = I?.notionId || (await n.userIdByEmail(I?.notionEmail || S));
          C && p.push(C);
        }
        p.length && (E[D] = p);
      }
      if (
        (b.assignee && h.length && (E[b.assignee] = h),
        b.deadline && f.deadline && (E[b.deadline] = f.deadline),
        b.priority && f.priority && (E[b.priority] = f.priority),
        b.bobot && f.bobot && (E[b.bobot] = f.bobot),
        b.note && f.note && (E[b.note] = f.note),
        b.status && f.status && (E[b.status] = f.status),
        k.length && (await s.connected().catch(() => !1)))
      ) {
        let D = pt(d.drive) || (await s.findOrCreateFolder(d.name, e.DRIVE_ROOT_FOLDER_ID || Be)),
          P = await s.folderUnder(D, [
            "Tugas",
            new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 7),
            String(f.title).slice(0, 80),
          ]),
          p = {};
        for (let I of k) {
          I.file.size > 25 * 1024 * 1024 && se(`File "${I.file.name}" lebih dari 25 MB`);
          let C = await s.upload(I.file, P.id);
          p[I.prop] = p[I.prop] ? p[I.prop] + " , " + C.url : C.url;
        }
        let S = {};
        er(c.properties, E, p, k);
      }
      let _ = await n.createPage(d.todo, Z(c.properties, E));
      n.clearCache("dash:");
      let K = v.filter((D) => D.notionId && h.includes(D.notionId)).map((D) => D.email);
      return (
        K.length &&
          (await ve({ env: e, google: s, origin: u }, K, {
            kind: "tugas",
            title: `\u{1F9FE} Tugas baru: ${f.title}`,
            body: `${t.name} menugaskan Anda di ${d.name}.`,
            rows: [
              ["Tugas", f.title],
              ["Divisi", d.name],
              ["Deadline", f.deadline ? String(f.deadline).slice(0, 16).replace("T", " ") : "-"],
              ["Dari", t.name],
            ],
            link: "#/kerja?open=" + x(_.id).replace(/-/g, ""),
            cta: "Buka tugas",
            exclude: t.email,
          }).catch(() => {})),
        V({ ok: !0, row: J(_), missing: j })
      );
    }
  }
  if (r === "pengajuan") {
    let d = { env: e, notion: n, google: s, origin: u, u: t, events: [], warnings: [] },
      g = async (c) => {
        if ((n.clearCache("pengajuan-all"), n.clearCache("dash:"), d.events.length)) {
          let b = await cr(e, n);
          for (let f of d.events)
            try {
              for (let k of ui(u, b, f))
                await Q(e, k.to, {
                  __mailed: !0,
                  kind: "pengajuan",
                  title: k.subject,
                  body: f.item?.judul || "",
                  link: `#/pengajuan/${f.item?.kind || "proposal"}?open=${String(f.item?.id || "").replace(/-/g, "")}`,
                });
            } catch {}
          await _n(d, b).catch(() => {});
        }
        return V({ ...c, warnings: d.warnings });
      };
    try {
      if (!m && a.method === "GET") {
        let c = await tn(n),
          b = {};
        for (let [v, E] of Object.entries(c))
          b[v] = E.filter((_) => yn(t, _)).map((_) => ({ ..._, canRevise: It(t, _) }));
        let f = new Set(c.lpj.map((v) => v.proposalId).filter(Boolean)),
          k = new Set(c.bukti.map((v) => v.biayaId).filter(Boolean)),
          h = c.proposal
            .filter((v) => qa.includes(v.status) && !f.has(v.id))
            .map((v) => ({
              id: v.id,
              kode: v.kode,
              judul: v.judul,
              divisi: v.divisi,
              mulai: v.mulai,
              jenisKegiatan: v.jenisKegiatan,
              level: v.level,
              lokasi: v.lokasi,
            })),
          j = c.biaya
            .filter((v) => qa.includes(v.status) && !k.has(v.id))
            .map((v) => ({
              id: v.id,
              kode: v.kode,
              judul: v.judul,
              divisi: v.divisi,
              jenis: v.jenis,
              komponen: v.komponen.map(({ nama: E, durasi: _, satuan: K, jumlah: D }) => ({
                nama: E,
                durasi: _,
                satuan: K,
                jumlah: D,
              })),
              cair: v.cair,
            }));
        return V({
          items: b,
          readyProposals: h,
          readyBiaya: j,
          stages: Ta(t),
          lists: Le,
          slots: Qa,
          google: await s.connected().catch(() => !1),
        });
      }
      if (["proposal", "lpj", "biaya", "bukti"].includes(m) && !l && a.method === "POST") {
        let c = await a.formData(),
          b = { proposal: vn, lpj: Tn, biaya: Dn, bukti: An }[m],
          f = await b(d, c);
        return g({ ok: !0, item: f });
      }
      if (m === "revisi" && a.method === "POST") return g({ ok: !0, item: await In(d, await a.formData()) });
      if (m === "keputusan" && a.method === "POST") return g({ ok: !0, item: await Kn(d, await a.json()) });
      if (m === "cair" && a.method === "POST") return g({ ok: !0, item: await Cn(d, await a.json()) });
    } catch (c) {
      throw c instanceof he ? new ze(c.status, c.message) : c;
    }
  }
  if (r === "kegiatan") {
    let d = te(t) || t.level === "PIC";
    d || t.divKey === "program" || t.level === "Staff" || t.level === "Volunteer" || ae();
    let c = (await n.getDataSource(be)).properties,
      b = (await n.getDataSource(Ce)).properties,
      f = async (k) => {
        let { results: h } = await n.query(be, {
          filter: k ? { property: "Kegiatan", relation: { contains: k } } : void 0,
          all: !0,
        });
        return h.map(J);
      };
    if (!m && a.method === "GET") {
      let [k, h] = await Promise.all([
          n.query(Ce, { all: !0, sorts: [{ property: "Tanggal", direction: "descending" }] }),
          f(),
        ]),
        j = k.results.map(J).map((v) => {
          let E = h.filter((D) => (D.props.Kegiatan || []).map(x).includes(x(v.id))),
            _ = {};
          for (let D of E) {
            let P = D.props.Tahap || "Lainnya";
            ((_[P] ||= { total: 0, done: 0 }), _[P].total++, D.props.Status === "Selesai" && _[P].done++);
          }
          let K = E.filter(
            (D) =>
              D.props.Status !== "Selesai" &&
              D.props.Deadline?.start &&
              new Date(D.props.Deadline.start + "T23:59:59+07:00") < new Date(),
          ).length;
          return {
            ...v,
            total: E.length,
            done: E.filter((D) => D.props.Status === "Selesai").length,
            overdue: K,
            byPhase: _,
          };
        });
      return V({ events: j, schema: He({ properties: b }), canManage: d, template: xa });
    }
    if (m && !l && a.method === "GET") {
      let k = J(await n.getPage(m)),
        h = (await f(m)).sort(
          (v, E) =>
            String(v.props.Tahap).localeCompare(String(E.props.Tahap)) ||
            (v.props.Urutan ?? 999) - (E.props.Urutan ?? 999),
        ),
        j = d
          ? (await ke(n))
              .filter((v) => v.active && v.email)
              .map((v) => ({ name: v.name, email: v.email, divisi: v.divisi }))
          : [];
      return V({
        event: k,
        items: h,
        evSchema: He({ properties: b }),
        ckSchema: He({ properties: c }),
        canManage: d,
        members: j,
      });
    }
    if (!m && a.method === "POST") {
      d || ae("Kegiatan baru dibuat oleh Koordinator atau PIC");
      let { values: k } = await ia(a);
      k["Nama Kegiatan"] || se("Nama kegiatan wajib diisi");
      let h = String(k.Tanggal?.start || k.Tanggal || "").slice(0, 10);
      /^\d{4}-\d{2}-\d{2}$/.test(h) || se("Tanggal kegiatan wajib diisi");
      let j = k.useTemplate !== !1;
      if ((delete k.useTemplate, (k.Status ||= "Perencanaan"), await s.connected().catch(() => !1)))
        try {
          let _ = Xe(k["Divisi Penanggung Jawab"] || "Program"),
            K =
              pt(_?.drive) ||
              (await s.findOrCreateFolder(
                k["Divisi Penanggung Jawab"] || "Program",
                e.DRIVE_ROOT_FOLDER_ID || Be,
              )),
            D = await s.folderUnder(K, ["Kegiatan", h.slice(0, 4), `${h} ${k["Nama Kegiatan"]}`]);
          k["Folder Drive"] = D.url;
        } catch {}
      let v = await n.createPage(Ce, Z(b, k)),
        E = 0;
      if (j) {
        let _ = new Date(h + "T00:00:00Z");
        for (let K = 0; K < xa.length; K++) {
          let [D, P, p, S] = xa[K],
            I = new Date(_.getTime() + S * 864e5).toISOString().slice(0, 10);
          (await n.createPage(
            be,
            Z(c, {
              Tugas: p,
              Kegiatan: [v.id],
              Tahap: D,
              Divisi: P,
              Deadline: I,
              Status: "Belum",
              Urutan: K + 1,
            }),
          ),
            E++);
        }
      }
      return V({ ok: !0, event: J(v), created: E });
    }
    if (m && !l && a.method === "PATCH") {
      d || ae();
      let { values: k } = await ia(a),
        h = await n.updatePage(m, Z(b, k));
      return V({ ok: !0, event: J(h) });
    }
    if (m && l === "items" && a.method === "POST") {
      d || ae();
      let { values: k } = await ia(a);
      k.Tugas || se("Nama tugas wajib diisi");
      let h = await n.createPage(be, Z(c, { Status: "Belum", ...k, Kegiatan: [m] }));
      return V({ ok: !0, item: J(h) });
    }
  }
  if (r === "keuangan") {
    mt(t) || ae("Menu keuangan khusus Koordinator, Bendahara, dan divisi Finance");
    let d = await n.getDataSource($e),
      g = qs(t),
      c = await wi(e, vt);
    if (!m && a.method === "GET") {
      let { results: b } = await n.query($e, {
        all: !0,
        sorts: [{ property: "Tanggal", direction: "ascending" }],
      });
      return V({
        rows: b.map(J),
        accounts: c,
        canWrite: g,
        schema: He(d),
        url: `https://www.notion.so/${x(d.parent?.database_id || $e).replace(/-/g, "")}`,
      });
    }
    if ((m === "transaksi" || m === "import") && a.method === "POST") {
      g || ae("Pencatatan jurnal oleh divisi Finance atau Koordinator");
      let b = await a.json().catch(() => ({})),
        f = m === "import" ? b.transaksi || [] : [b];
      (f.length || se("Tidak ada transaksi"), f.length > 150 && se("Maksimal 150 transaksi sekali impor"));
      let k = f.map((j, v) => {
          let E = m === "import" ? `Transaksi ${j.noBukti || v + 1}: ` : "",
            _ = String(j.tanggal || "").slice(0, 10);
          /^\d{4}-\d{2}-\d{2}$/.test(_) || se(E + "tanggal tidak valid (format YYYY-MM-DD)");
          let K = (j.lines || [])
            .map((p) => ({
              akun: String(p.akun || "").trim(),
              debit: Number(p.debit) || 0,
              kredit: Number(p.kredit) || 0,
            }))
            .filter((p) => p.debit || p.kredit);
          K.length < 2 && se(E + "minimal 2 baris (debit dan kredit)");
          for (let p of K)
            (c.includes(p.akun) || se(E + `akun "${p.akun}" tidak ada di bagan akun`),
              (p.debit < 0 || p.kredit < 0 || (p.debit && p.kredit)) &&
                se(E + "setiap baris diisi debit ATAU kredit (tidak keduanya, tidak negatif)"));
          let D = K.reduce((p, S) => p + S.debit, 0),
            P = K.reduce((p, S) => p + S.kredit, 0);
          return (
            Math.round(D * 100) !== Math.round(P * 100) &&
              se(E + `tidak seimbang (debit ${D} \u2260 kredit ${P})`),
            String(j.keterangan || "").trim() || se(E + "keterangan wajib diisi"),
            { ...j, tanggal: _, lines: K }
          );
        }),
        h = 0;
      for (let j of k) {
        let v =
          j.noBukti || `JU-${j.tanggal.replace(/-/g, "")}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
        for (let E of j.lines)
          (await n.createPage(
            $e,
            Z(d.properties, {
              Keterangan: j.keterangan,
              Tanggal: j.tanggal,
              "No Bukti": v,
              Akun: E.akun,
              Debit: E.debit || null,
              Kredit: E.kredit || null,
              Divisi: j.divisi || "Umum",
              Kegiatan: j.kegiatan || "",
              Pembatasan: j.pembatasan || "Tanpa Pembatasan",
              "Link Bukti": j.linkBukti || null,
              "Kode Pengajuan": j.kodePengajuan || "",
              "Dicatat Oleh": t.name,
            }),
          ),
            h++);
      }
      return V({ ok: !0, transaksi: k.length, baris: h });
    }
  }
  if (r === "struktur" && a.method === "GET") {
    let d = await n.cached("struktur", 300, async () => {
        let c = await Re(n, Pt),
          b = [],
          f = (j) =>
            j.forEach((v) => {
              (v.type === "table" &&
                (v.children || []).forEach(
                  (E, _) =>
                    _ > 0 &&
                    b.push(
                      (E.cells || []).map((K) =>
                        K.map((D) => D.t)
                          .join("")
                          .trim(),
                      ),
                    ),
                ),
                v.children && v.type !== "table" && f(v.children));
            });
        f(c);
        let k = [],
          h = (j) =>
            j.forEach((v) => {
              ((v.text || []).forEach((E) => E.h && k.push(E.h)), v.children && h(v.children));
            });
        return (
          h(c),
          {
            rows: b.filter((j) => j[0]).map((j) => ({ nama: j[0], jabatan: j[1] || "", akun: j[2] || "" })),
            links: k,
          }
        );
      }),
      g = (await ke(n)).map((c) => ({
        name: c.name,
        level: c.level,
        divisi: c.divisi,
        jabatan: c.jabatan,
        active: c.active,
        email: te(t) || t.level === "PIC" ? c.email : void 0,
      }));
    return V({ ...d, access: g, sheet: ti, notion: `https://www.notion.so/${Pt.replace(/-/g, "")}` });
  }
  if (r === "volunteer" && a.method === "GET") {
    !["K", "P", "V"].includes(Wa(t)) && t.level !== "Staff" && ae();
    let d = await Fa(t, n),
      [g, c] = await Promise.all([
        n
          .query(q.projects, { all: !0 })
          .then((h) => h.results.map(J))
          .catch(() => []),
        n
          .query(q.taskBoard, { all: !0 })
          .then((h) => h.results.map(J))
          .catch(() => []),
      ]),
      b = await n.getDataSource(q.taskBoard).catch(() => null),
      f = (h) => (b ? Ha(b.properties, "Status", h) : "todo"),
      k = c.map((h) => ({
        ...h,
        group: f(h.props.Status),
        mine: d ? (h.props.Assign || []).some((j) => j.id === d) : !1,
      }));
    return V({
      projects: g,
      tasks: k,
      summary: gt(
        k.map((h) => ({
          group: h.group,
          overdue:
            h.group !== "done" && h.props.Deadline?.start && new Date(h.props.Deadline.start) < new Date(),
        })),
      ),
      linked: !!d,
      statusOptions: (b?.properties.Status?.status?.options || []).map((h) => h.name),
    });
  }
  let mcPjR = r === "projects" && m && l === "rapat" && !w && a.method === "POST" ? await mcPjRapatGate(e, t, m, y) : null;
  if ((r === "meetings" || mcPjR) && a.method === "POST") {
    mcPjR || (["Staff", "Volunteer", "Pembina"].includes(t.level) && ae("Pembuatan rapat oleh Koordinator atau PIC"));
    let { values: d } = await ia(a),
      {
        title: g,
        date: c,
        time: b,
        duration: f = 60,
        platform: k = "zoom",
        location: h = "",
        agenda: j = "",
        attendees: v = [],
        divisi: E = "",
        manualLink: _ = "",
      } = d,
      K = {
        zoom: "Zoom",
        meet: "Google Meet",
        wa: "WhatsApp Call",
        link: "Link lain",
        offline: "Offline / tatap muka",
      };
    (K[k] || se("Platform rapat tidak dikenal"),
      k === "link" && !/^https?:\/\//.test(_) && se("Tempel link rapat (diawali https://)"),
      _ && !/^https?:\/\//.test(_) && se("Link rapat harus diawali https://"),
      (!g || !c || !b) && se("Nama rapat, tanggal, dan jam wajib diisi"),
      ["zoom", "meet", "link", "wa"].includes(k) &&
        !(v || []).length &&
        !(d.invitees || []).length &&
        se("Pilih minimal satu peserta undangan. Link rapat hanya diberikan kepada peserta yang diundang."));
    let D = `${c}T${b.length === 5 ? b + ":00" : b}`,
      P = new Date(D + "+07:00");
    Number.isNaN(P.getTime()) && se("Format tanggal/jam tidak valid");
    let p = new Date(P.getTime() + Number(f) * 6e4),
      S = { warnings: [] },
      minutesWrites,
      meetingLinkSaved = null,
      I = k === "wa" || k === "link" ? _ : "";
    if (k === "zoom") {
      let A = await Ns(e, s, P, p);
      if (A)
        return V(
          {
            error: `Jam ini sudah dipakai rapat Zoom \u201C${A.title}\u201D. Silakan cari jadwal lain atau ajukan breakout room ke pembuat rapat tersebut.`,
            conflict: A,
          },
          409,
        );
    }
    k === "zoom" &&
      ((S.zoom = await Mn(e, { topic: g, startLocal: D, duration: f, agenda: j })), (I = S.zoom.join_url));
    let C = [
      `Assalamu'alaikum warahmatullahi wabarakatuh.
Anda diundang dalam agenda Muamalah Circle berikut.`,
      j
        ? `\u{1F4DD} Agenda:
` + j.trim()
        : "",
      I
        ? `\u{1F4BB} ${K[k]}
Link ${K[k]}: ` +
          I +
          (S.zoom?.password
            ? `
Passcode: ${S.zoom.password}`
            : "")
        : k === "wa"
          ? "\u{1F4DE} WhatsApp Call \u2014 link dibagikan di grup WhatsApp"
          : "",
      h ? "\u{1F4CD} Lokasi: " + h : "",
      "Mohon hadir tepat waktu. Jazakumullahu khairan.",
      `Dibuat lewat Website MIS Muamalah Circle oleh ${t.name}`,
    ].filter(Boolean).join(`

`);
    if (await s.connected().catch(() => !1))
      try {
        let A = await s.createEvent({
          title: g,
          description: C,
          location: k === "offline" ? h : I || h,
          startISO: Qi(P).replace(/\+07:00$/, ""),
          endISO: Qi(p).replace(/\+07:00$/, ""),
          attendees: v.filter((T) => /@/.test(T)),
          withMeet: k === "meet",
        });
        ((S.calendar = { id: A.id, htmlLink: A.htmlLink, meet: A.hangoutLink || null }),
          k === "meet" && (I = A.hangoutLink || ""));
      } catch (A) {
        S.warnings.push("Google Calendar: " + A.message);
      }
    else S.warnings.push("Akun Google Komunitas belum terhubung, jadi undangan Calendar tidak dibuat.");
    if (d.notulensi !== !1)
      try {
        let A = await n.getDataSource(Ee),
          mc61 = await mc61Prepare( // MCFITUR-61: standard format + invitation number
            n,
            {
              code: mc61Code(Xe(E)?.key, mcPjR ? String(mcPjR.name || "") : null),
              issueDate: Jt(),
              title: g,
              dateLabel: mc61DateLabel(c, b),
              location: mc61Location(K[k], I, h),
              agenda: j,
              chair: t.name,
              attendees: mc61Attendees(v, d.invitees),
            },
            S.warnings,
          ),
          L = {
            [Object.entries(A.properties).find(([, H]) => H.type === "title")[0]]: `${g} \u2014 ${c}`,
            Keterangan: `${mc61.keteranganPrefix}Jadwal: ${c} ${b} WIB (${f} menit)
Platform: ${K[k]}${
              I
                ? `
Link: ` + I
                : ""
            }${
              h
                ? `
Lokasi: ` + h
                : ""
            }
Dibuat oleh: ${t.name}`,
          },
          $ = Fe[Xe(E)?.key]?.notulensi || E;
        $ && A.properties["Divisi/Event"] && (L["Divisi/Event"] = [$]);
        let X = await n.createPage(Ee, Z(A.properties, L), mc61.blocks);
        S.notulensi = { id: X.id, url: X.url, number: mc61.number || null };
        minutesWrites = await mc62SaveMeta(e, X.id, { // MCFITUR-62: access metadata (chair, invitees, division/project)
          title: g,
          date: c,
          division: Xe(E)?.key || null,
          project: mcPjR ? mcPjR.id : null,
          projectName: mcPjR ? mcPjR.name : null,
          chairEmail: t.email,
          chairName: t.name,
          attendees: [...(v || []), ...(d.invitees || []).map((w) => w && w.email)],
        });
        n.clearCache("mc62:list");
      } catch (A) {
        S.warnings.push("Notulensi Notion: " + A.message);
      }
    return (
      (S.link = I),
      (S.platform = K[k]),
      S.calendar?.id &&
        (meetingLinkSaved = await (minutesWrites ? mc35Put : U)(
          e,
          "meet:" + S.calendar.id,
          {
            calendarId: s.calendarId(),
            by: t.email,
            byName: t.name,
            division: Xe(E)?.key || null,
            project: mcPjR ? mcPjR.id || null : null, // MCFITUR-61: project invitation code for a later notulensi create
            projectName: mcPjR ? String(mcPjR.name || "") : null,
            title: g,
            date: c,
            time: b,
            duration: f,
            platform: k,
            location: h,
            agenda: j,
            link: I,
            password: S.zoom?.password || "",
            zoomId: S.zoom?.id || null,
            notulensiId: S.notulensi?.id || null,
            attendees: v,
            invitees: (d.invitees || []).slice(0, 80),
          },
          400 * 86400,
        ).catch(() => !1)),
      minutesWrites && (!minutesWrites.indexSaved || meetingLinkSaved === !1) &&
        Object.assign(S, mc62Incomplete({ ...minutesWrites, meetingLinkSaved, pageCreated: !0 })),
      !S.partial && v.length &&
        (await Q(e, v, {
          __mailed: !0,
          kind: "rapat",
          title: `\u{1F3A5} Undangan rapat: ${g}`,
          body: `${c} pukul ${b} WIB \xB7 ${K[k]}${
            I
              ? `
` + I
              : ""
          }`,
          link: mcPjR ? "#/proyek/" + mcPjR.id + "?tab=rapat" : "#/rapat",
          exclude: t.email,
        }).catch(() => {})),
      mcPjR && (S.project = await mcPjRapatSave(e, mcPjR, t, { g, c, b, f, k, h, j, I, S, v, K }).catch((A) => (S.warnings.push("Agenda proyek: " + A.message), null))),
      V(S, S.partial ? 503 : 200)
    );
  }
  if (r === "calendar" && a.method === "GET") {
    if (!(await s.connected().catch(() => !1))) return V({ connected: !1, events: [] });
    try {
      let d = await s.listEvents({ days: 45, max: 25 });
      let mc70Ev = (d.items || []).map((g) => ({
            id: g.id,
            title: g.summary || "(tanpa judul)",
            start: g.start?.dateTime || g.start?.date,
            end: g.end?.dateTime || g.end?.date,
            allDay: !!g.start?.date,
            link:
              g.hangoutLink ||
              (String(g.location || "").startsWith("http") ? g.location : null) ||
              (String(g.description || "").match(/https:\/\/[^\s]*zoom\.us\/[^\s]+/) || [])[0] ||
              null,
            attendees: (g.attendees || []).map((c) => c.email).filter(Boolean),
            ...(mc70Partial(g) ? { guestsUnknown: !0 } : {}),
            location: g.location || "",
            htmlLink: g.htmlLink,
            calendarId: s.calendarId(),
            fromWebsite: /Website MIS Muamalah Circle/.test(g.description || ""),
          }));
      await mc70Allow(e, mc70Ev, t, te);
      return V({
        connected: !0,
        events: Rt(mc70Ev, t, te),
        canDelete: te(t) || t.level === "PIC" || Mo(t) || (t.level === "Staff" && (await mc20Grant(e, t).catch(() => !1))),
      });
    } catch (d) {
      return V({ connected: !0, events: [], error: d.message });
    }
  }
  if (r === "drive") {
    let d = ee
      .filter((f) => te(t) || t.divKey === f.key)
      .map((f) => ({ key: f.key, name: f.name, icon: f.icon, id: pt(f.drive), url: f.drive }));
    (te(t) && d.push({ key: "koordinator", name: "Koordinator", icon: "\u{1F451}", id: null, url: "" }),
      (t.level === "Volunteer" || te(t)) &&
        d.push({ key: "volunteer", name: "Volunteer", icon: "\u{1F4BC}", id: null, url: "" }));
    let g = await s.connected().catch(() => !1),
      c = async (f) => {
        let k = d.find((h) => h.key === f);
        // MCFITUR-48: project folders (pj:/np:) are resolved on demand, membership checked by mc48ProjFolders.
        if (!k && /^(pj|np):/.test(String(f || ""))) {
          k = (await mc48ProjFolders(e, n, t, { only: f }))[0];
          k ? d.push(k) : ae("Folder Drive proyek ini hanya untuk anggota proyek");
        }
        if ((k || ae("Folder Drive divisi ini tidak bisa diakses"), k.id)) return k.id;
        k.group === "proyek" && se("Link folder Drive proyek belum diisi. Ketua proyek / Koordinator dapat mengisinya di halaman proyek.");
        if (!g) throw new ze(400, "Akun Google komunitas belum terhubung");
        return ((k.id = await s.findOrCreateFolder(k.name, e.DRIVE_ROOT_FOLDER_ID || Be)), k.id);
      },
      b = async (f, k) => {
        if (!k || k === f) return f;
        let h = k;
        for (let j = 0; j < 8; j++) {
          let E = ((await s.fileMeta(h)).parents || [])[0];
          if (!E) break;
          if (E === f) return k;
          h = E;
        }
        ae("Folder ini di luar Drive divisi Anda");
      };
    if (m === "folders" && a.method === "GET")
      return V({
        connected: g,
        folders: [
          ...d.map(({ key: f, name: k, icon: h, url: j }) => ({ key: f, name: k, icon: h, url: j, group: "divisi" })),
          ...(await mc48ProjFolders(e, n, t).catch(() => [])).map(({ key: f, name: k, icon: h, url: j, locked: l, src: q }) => ({
            key: f,
            name: k,
            icon: h,
            url: j,
            group: "proyek",
            locked: l,
            src: q,
          })),
        ],
      });
    if (!m && a.method === "GET") {
      if (!g) return V({ connected: !1, files: [] });
      let f = await c(i.searchParams.get("division")),
        k = await b(f, i.searchParams.get("folder")),
        h = await s.listFolder(k),
        j = k === f ? null : await s.fileMeta(k);
      return V({
        connected: !0,
        files: h.files || [],
        folderId: k,
        rootId: f,
        folderName: j?.name || null,
        parentId: j?.parents?.[0] || null,
        url: `https://drive.google.com/drive/folders/${k}`,
      });
    }
    if (m === "create" && a.method === "POST") {
      ["Pembina"].includes(t.level) && ae();
      let f = await a.json().catch(() => ({})),
        k = await c(f.division),
        h = await b(k, f.folder);
      String(f.name || "").trim() || se("Nama file wajib diisi");
      let j = await s.createFile(String(f.name).trim(), f.kind, h);
      return V({ ok: !0, file: j });
    }
    /* MCFITUR-22 [MC-F03] kelola file/folder seperti Google Drive */
    if (["action", "perms", "download", "trash"].includes(m)) {
      let mcQ = a.method === "GET" ? Object.fromEntries(i.searchParams) : await a.json().catch(() => ({})),
        mcRoot = await c(mcQ.division),
        mcD = "https://www.googleapis.com/drive/v3/files/",
        mcId = (x) => (/^[A-Za-z0-9_-]{10,}$/.test(String(x || "")) ? String(x) : se("ID file/folder tidak valid")),
        mcTr = (x) =>
          /insufficient|sufficient permissions|forbidden|not have permission/i.test(x)
            ? "Akun Google komunitas tidak punya izin untuk tindakan ini pada item tersebut (biasanya karena item milik akun lain). Minta pemiliknya, atau lakukan langsung di Google Drive."
            : /shar/i.test(x) && /not allowed|disabled|cannot/i.test(x)
              ? "Item ini tidak boleh dibagikan ulang (diatur oleh pemiliknya)."
              : /notify|notification/i.test(x)
                ? "Alamat ini bukan akun Google. Centang 'Kirim email pemberitahuan' lalu coba lagi."
                : "Google: " + x,
        mcN = async (u2, o2 = {}) => {
          let tk = await s.accessToken(),
            y = await fetch(u2, {
              ...o2,
              headers: { Authorization: "Bearer " + tk, ...(o2.body ? { "Content-Type": "application/json" } : {}) },
            }),
            tx = await y.text(),
            js = null;
          try {
            js = tx ? JSON.parse(tx) : {};
          } catch {}
          if (!y.ok) throw new ze(400, mcTr(js?.error?.message || tx || "HTTP " + y.status));
          return js || {};
        },
        mcIn = async (id) => (id === mcRoot && se("Folder utama divisi tidak bisa diubah dari sini"), await b(mcRoot, id), id);
      if (m === "download" && a.method === "GET") {
        let id = await mcIn(mcId(mcQ.id)),
          meta = await s.fileMeta(id, "id,name,mimeType,size"),
          ex = {
            document: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", ".docx"],
            spreadsheet: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", ".xlsx"],
            presentation: ["application/vnd.openxmlformats-officedocument.presentationml.presentation", ".pptx"],
            drawing: ["image/png", ".png"],
          }[(String(meta.mimeType).match(/google-apps\.(\w+)/) || [])[1]];
        /google-apps/.test(meta.mimeType) &&
          !ex &&
          se("Folder, formulir, dan shortcut tidak bisa diunduh langsung. Buka di Google Drive.");
        let tk = await s.accessToken(),
          y = await fetch(
            ex
              ? `${mcD}${encodeURIComponent(id)}/export?mimeType=${encodeURIComponent(ex[0])}`
              : `${mcD}${encodeURIComponent(id)}?alt=media&supportsAllDrives=true`,
            { headers: { Authorization: "Bearer " + tk } },
          );
        if (!y.ok) {
          let tx = await y.text();
          se(/exportSizeLimit|too large/i.test(tx) ? "File terlalu besar untuk diunduh dari sini. Buka di Google Drive lalu unduh dari sana." : "Gagal mengunduh: " + tx.slice(0, 200));
        }
        let fn = String(meta.name || "file") + (ex && !String(meta.name).toLowerCase().endsWith(ex[1]) ? ex[1] : "");
        return new Response(y.body, {
          headers: {
            "Content-Type": y.headers.get("Content-Type") || "application/octet-stream",
            "Content-Disposition": `attachment; filename="${fn.replace(/[^\x20-\x7e]|["\\]/g, "_")}"; filename*=UTF-8''${encodeURIComponent(fn)}`,
            "Cache-Control": "private, no-store",
          },
        });
      }
      if (m === "perms" && a.method === "GET") {
        let id = await mcIn(mcId(mcQ.id)),
          [meta, p] = await Promise.all([
            mcN(`${mcD}${id}?supportsAllDrives=true&fields=id,name,mimeType,webViewLink,ownedByMe,owners(displayName,emailAddress),capabilities(canShare)`),
            mcN(`${mcD}${id}/permissions?supportsAllDrives=true&fields=permissions(id,type,role,emailAddress,displayName,domain,deleted)`),
          ]);
        return V({
          ok: !0,
          name: meta.name,
          url: meta.webViewLink,
          canShare: meta.capabilities?.canShare !== !1,
          perms: (p.permissions || []).filter((x) => !x.deleted),
        });
      }
      if (m === "trash" && a.method === "GET") {
        let f = await b(mcRoot, mcQ.folder || mcRoot),
          r2 = await mcN(
            mcD.slice(0, -1) +
              "?" +
              new URLSearchParams({
                q: `'${f}' in parents and trashed=true`,
                fields: "files(id,name,mimeType,iconLink,modifiedTime,trashedTime)",
                pageSize: "200",
                supportsAllDrives: "true",
                includeItemsFromAllDrives: "true",
              }),
          );
        return V({ ok: !0, files: r2.files || [] });
      }
      if (m === "action" && a.method === "POST") {
        ["Pembina"].includes(t.level) && ae("Pembina hanya bisa melihat dan mengunduh file");
        let op = String(mcQ.op || ""),
          ids = (Array.isArray(mcQ.ids) ? mcQ.ids : [mcQ.id]).filter(Boolean).slice(0, 50).map(mcId),
          dest = null,
          out = [],
          fail = [];
        ids.length || se("Pilih file/folder terlebih dahulu");
        op === "move" && ((dest = mcId(mcQ.to)), await b(mcRoot, dest));
        for (let id of ids) {
          let meta = null;
          try {
            await mcIn(id);
            meta = await mcN(
              `${mcD}${id}?supportsAllDrives=true&fields=id,name,mimeType,parents,trashed,ownedByMe,owners(displayName),capabilities(canRename,canTrash,canUntrash,canShare,canCopy)`,
            );
            let nm2 = `"${meta.name}"`,
              own = meta.ownedByMe === !1 && meta.owners?.[0]?.displayName ? ` (milik ${meta.owners[0].displayName})` : "",
              isFo = String(meta.mimeType).endsWith(".folder");
            if (op === "rename") {
              let nm = String(mcQ.name || "").trim().slice(0, 200);
              nm || se("Nama baru wajib diisi");
              meta.capabilities?.canRename === !1 && se(nm2 + " tidak bisa diganti nama" + own);
              await mcN(`${mcD}${id}?supportsAllDrives=true&fields=id,name`, { method: "PATCH", body: JSON.stringify({ name: nm }) });
            } else if (op === "move") {
              dest === id && se("Folder tidak bisa dipindahkan ke dalam dirinya sendiri");
              if ((meta.parents || []).includes(dest)) continue;
              if (isFo)
                for (let h = dest, j = 0; h && j < 10; j++) {
                  h === id && se(nm2 + " tidak bisa dipindahkan ke dalam subfoldernya sendiri");
                  if (h === mcRoot) break;
                  h = ((await s.fileMeta(h)).parents || [])[0];
                }
              await mcN(
                `${mcD}${id}?supportsAllDrives=true&fields=id,parents&addParents=${dest}&removeParents=${(meta.parents || []).join(",")}`,
                { method: "PATCH", body: "{}" },
              );
            } else if (op === "copy") {
              isFo && se("Folder tidak bisa disalin (batasan Google Drive). Salin file di dalamnya satu per satu.");
              meta.capabilities?.canCopy === !1 && se(nm2 + " tidak boleh disalin" + own);
              out.push(
                await mcN(`${mcD}${id}/copy?supportsAllDrives=true&fields=id,name,webViewLink`, {
                  method: "POST",
                  body: JSON.stringify({
                    name: String(mcQ.name || "").trim().slice(0, 200) || "Salinan dari " + meta.name,
                    parents: [(meta.parents || [])[0] || mcRoot],
                  }),
                }),
              );
            } else if (op === "trash" || op === "restore") {
              op === "trash" &&
                meta.capabilities?.canTrash === !1 &&
                se(nm2 + " tidak bisa dihapus" + own + ": hanya pemiliknya yang bisa menghapus. Pakai Pindahkan bila perlu.");
              await mcN(`${mcD}${id}?supportsAllDrives=true&fields=id`, {
                method: "PATCH",
                body: JSON.stringify({ trashed: op === "trash" }),
              });
            } else if (op === "share") {
              let em = String(mcQ.email || "").trim().toLowerCase(),
                ro = ["reader", "commenter", "writer"].includes(mcQ.role) ? mcQ.role : "reader",
                nt = !!mcQ.notify;
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || se("Email tidak valid: " + em);
              meta.capabilities?.canShare === !1 && se(nm2 + " tidak bisa dibagikan" + own);
              await mcN(
                `${mcD}${id}/permissions?supportsAllDrives=true&sendNotificationEmail=${nt}` +
                  (nt && mcQ.message ? "&emailMessage=" + encodeURIComponent(String(mcQ.message).slice(0, 500)) : ""),
                { method: "POST", body: JSON.stringify({ type: "user", role: ro, emailAddress: em }) },
              );
            } else if (op === "unshare") {
              let pid = String(mcQ.permId || "");
              /^[A-Za-z0-9_-]+$/.test(pid) || se("Akses tidak dikenal");
              await mcN(`${mcD}${id}/permissions/${pid}?supportsAllDrives=true`, { method: "DELETE" });
            } else if (op === "role") {
              let pid = String(mcQ.permId || ""),
                ro = ["reader", "commenter", "writer"].includes(mcQ.role) ? mcQ.role : se("Peran tidak dikenal");
              /^[A-Za-z0-9_-]+$/.test(pid) || se("Akses tidak dikenal");
              await mcN(`${mcD}${id}/permissions/${pid}?supportsAllDrives=true`, { method: "PATCH", body: JSON.stringify({ role: ro }) });
            } else if (op === "link") {
              let ro = ["reader", "commenter", "writer"].includes(mcQ.role) ? mcQ.role : "",
                any = ((await mcN(`${mcD}${id}/permissions?supportsAllDrives=true&fields=permissions(id,type,role)`)).permissions || []).find(
                  (x) => x.type === "anyone",
                );
              ro && meta.capabilities?.canShare === !1 && se(nm2 + " tidak bisa dibagikan" + own);
              any && !ro && (await mcN(`${mcD}${id}/permissions/${any.id}?supportsAllDrives=true`, { method: "DELETE" }));
              any && ro && any.role !== ro && (await mcN(`${mcD}${id}/permissions/${any.id}?supportsAllDrives=true`, { method: "PATCH", body: JSON.stringify({ role: ro }) }));
              !any && ro && (await mcN(`${mcD}${id}/permissions?supportsAllDrives=true`, { method: "POST", body: JSON.stringify({ type: "anyone", role: ro, allowFileDiscovery: !1 }) }));
            } else se("Tindakan tidak dikenal");
          } catch (er) {
            if (ids.length === 1) throw er;
            fail.push((meta?.name || id) + ": " + er.message);
          }
        }
        return V({ ok: !0, count: ids.length - fail.length, failed: fail, files: out });
      }
    }
  }
  if (r === "upload" && a.method === "POST") {
    let { raw: d, files: g } = await ia(a);
    g.length || se("Pilih file terlebih dahulu");
    for (let j of g) j.file.size > 25 * 1024 * 1024 && se(`File "${j.file.name}" lebih dari 25 MB`);
    let c = d.division || t.divKey || (t.level === "Volunteer" ? "volunteer" : ""),
      b = ga(c),
      mc48P = /^(pj|np):/.test(String(c)) ? (await mc48ProjFolders(e, n, t, { only: c }))[0] || ae("Folder Drive proyek ini hanya untuk anggota proyek") : null; // MCFITUR-48
    mc48P &&
      !mc48P.id &&
      se("Link folder Drive proyek belum diisi. Ketua proyek / Koordinator dapat mengisinya di halaman proyek.");
    !mc48P &&
      !te(t) &&
      t.divKey !== c &&
      !(t.level === "Volunteer" && c === "volunteer") &&
      ae("Anda hanya bisa mengunggah ke Drive divisi sendiri");
    let f = mc48P ? mc48P.id : pt(b?.drive);
    f ||
      (f = await s.findOrCreateFolder(
        b ? b.name : c === "volunteer" ? "Volunteer" : "Koordinator",
        e.DRIVE_ROOT_FOLDER_ID || Be,
      ));
    let k = f;
    if (d.folder && d.folder !== f) {
      let j = d.folder,
        v = !1;
      for (let E = 0; E < 8 && !v; E++) {
        let _ = ((await s.fileMeta(j)).parents || [])[0];
        if (!_) break;
        (_ === f && (v = !0), (j = _));
      }
      (v || ae("Folder di luar Drive divisi"), (k = d.folder));
    }
    let h = [];
    for (let j of g) h.push(await s.upload(j.file, k));
    return V({ ok: !0, files: h, folder: { id: k, url: `https://drive.google.com/drive/folders/${k}` } });
  }
  if (r === "search" && a.method === "GET") {
    let d = i.searchParams.get("q") || "";
    if (!te(t) || d.length < 2) return V({ results: [] });
    let g = await n.search(d);
    return V({
      results: (g.results || []).map((c) => ({
        id: c.id,
        kind: c.object === "page" ? "page" : "db",
        title: li(c) || "(tanpa judul)",
        icon: c.icon?.emoji || null,
      })),
    });
  }
  if (r === "settings" && !m && a.method === "GET") {
    te(t) || ae();
    let d = !1,
      g = "";
    try {
      (await n.getDataSource(Pe), (d = !0));
    } catch (h) {
      g = h.message;
    }
    let c = e.MC_KV ? JSON.parse((await e.MC_KV.get("google_account")) || "null") : null;
    n.clearCache("users");
    let b = { total: 0, withEmail: 0, error: "" };
    try {
      let h = (await n.listUsers()).filter((j) => j.type === "person");
      b = { total: h.length, withEmail: h.filter((j) => j.person?.email).length, error: "" };
    } catch (h) {
      b.error = h.message;
    }
    let f = t.notionEmail || t.email,
      k = await Fa(t, n).catch(() => null);
    return V({
      notion: { ok: d, message: g, users: b, myNotion: f, myLinked: !!k },
      kv: !!e.MC_KV,
      google: { connected: await s.connected().catch(() => !1), account: c, calendarId: s.calendarId() },
      zoom: La(e),
      secrets: {
        NOTION_TOKEN: !!e.NOTION_TOKEN,
        GOOGLE_CLIENT_ID: !!e.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_SECRET: !!e.GOOGLE_CLIENT_SECRET,
        SESSION_SECRET: !!e.SESSION_SECRET,
        PUBLIC_URL: !!e.PUBLIC_URL,
      },
      accessDb: "https://www.notion.so/42a66c0568f881bdbc99ed9ba504ec18",
      redirectUri: u + "/auth/callback",
    });
  }
  if (r === "settings" && m === "reminder" && a.method === "POST") {
    te(t) || ae();
    let d = await a.json().catch(() => ({}));
    return V(await dr(e, { dryRun: !!d.dryRun, force: !0 }));
  }
  if (r === "settings" && m === "landing") {
    if ((te(t) || ae(), a.method === "POST")) {
      let g = await a.json().catch(() => ({})),
        c = await M(e, "landing_cfg", {}),
        b = String(g.youtube || "").trim();
      if (b) {
        let f =
          (b.match(/UC[A-Za-z0-9_-]{22}/) || [])[0] ||
          (await _i((b.match(/@[A-Za-z0-9._-]+/) || [])[0]).catch(() => null));
        (f ||
          se(
            "Kanal YouTube tidak ditemukan. Tempel ID kanal (diawali UC\u2026) dari YouTube Studio \u2192 Setelan \u2192 Kanal \u2192 Setelan lanjutan.",
          ),
          (c.channelId = f));
      } else delete c.channelId;
      await U(e, "landing_cfg", c);
    }
    let d = await ot(e, n, { fresh: !0, google: s });
    return V({
      photos: d.photos.length,
      videos: d.videos.length,
      channelId: d.youtube.channelId,
      upcoming: d.upcoming.length,
      youtubeUrl: d.youtube.url,
    });
  }
  if (r === "settings" && m === "ops") {
    te(t) || ae();
    let d = e.MC_KV ? JSON.parse((await e.MC_KV.get("health")) || "null") : null,
      g = null;
    if (a.method === "POST") {
      let k = await a.json().catch(() => ({}));
      (k.action === "health" &&
        ((d = await xi(e, n, s)), await Li(e, n, s, u, d, () => ke(n), Q).catch(() => {})),
        k.action === "backup" && (g = await Oi(e, n, s, { force: !!k.force, batch: 6 })),
        k.action === "pgmigrate" && e.__pg && (await e.__pg.migrateStep(400)),
        k.action === "pgresync" && e.__pg && (await e.__pg.resyncDirty().catch(() => 0)));
    }
    let c = e.__pg ? await e.__pg.status() : e.DATABASE_URL ? { ok: !1, error: "Tidak aktif" } : null,
      b = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 7),
      f = e.MC_KV ? JSON.parse((await e.MC_KV.get("backup:" + b)) || "null") : null;
    return V({
      health: d,
      pg: c,
      backup:
        g ||
        (f
          ? {
              month: b,
              finished: !!f.finished,
              done: f.done.length,
              total: Ua().length,
              folder: f.folderUrl,
              errors: f.errors || [],
              finishedAt: f.finishedAt || null,
            }
          : { month: b, finished: !1, done: 0, total: Ua().length }),
      errors: e.MC_KV ? JSON.parse((await e.MC_KV.get("errors")) || "[]") : [],
      auditDs: ra,
    });
  }
  if (r === "settings" && m === "access-check") {
    te(t) || ae();
    let d = lr(),
      g = Math.max(0, Number(i.searchParams.get("offset")) || 0),
      c = d.slice(g, g + 12),
      b = await Promise.all(
        c.map(async (f) => {
          try {
            return (await n.call("GET", `/data_sources/${x(f.id)}`), { ...f, ok: !0 });
          } catch (k) {
            return {
              ...f,
              ok: !1,
              msg: k.status === 404 ? "Belum dibagikan ke integrasi" : String(k.message).slice(0, 120),
            };
          }
        }),
      );
    return V({
      results: b.map((f) => ({
        name: f.n,
        id: f.id,
        ok: f.ok,
        msg: f.msg || "",
        url: `https://www.notion.so/${x(f.id).replace(/-/g, "")}`,
      })),
      next: g + 12 < d.length ? g + 12 : null,
      total: d.length,
    });
  }
  if (r === "settings" && m === "refresh" && a.method === "POST")
    return (te(t) || ae(), n.clearCache(), V({ ok: !0 }));
  throw new ze(404, "Alamat API tidak ditemukan");
}
function lr() {
  let a = [
      ...ee.flatMap((i) => [
        { n: `To Do ${i.name}`, id: i.todo },
        { n: `Jobdesk ${i.name}`, id: i.jobdesk },
        { n: `Report ${i.name}`, id: i.report },
        ...i.extra.map((t) => ({ n: `${t.title} (${i.name})`, id: t.ds })),
      ]),
      { n: "Database Akses Website", id: Pe },
      { n: "Notulensi Rapat", id: Ee },
      { n: "Daily Check In", id: qe },
      { n: "SOP", id: Za },
      { n: "SOP Jobdesk Kajian", id: yt },
      { n: "SOP Smart Muamalah Class", id: St },
      { n: "Laporan Weekly/Monthly", id: Ne },
      { n: "Link Penting", id: wt },
      { n: "Jurnal Keuangan", id: $e },
      { n: "Kegiatan Program", id: Ce },
      { n: "Checklist Kegiatan", id: be },
      { n: "Laporan Berita Acara", id: We },
      { n: "Feedback Website", id: Ve },
      { n: "Riwayat Aktivitas", id: ra },
      { n: "Kalender Konten Media (database Content)", id: mcMedC },
      { n: "Topics Konten Media", id: mcMedT },
      { n: "Volunteer Project", id: q.projects },
      { n: "Volunteer Task Board", id: q.taskBoard },
      ...q.dbs.map((i) => ({ n: `Volunteer: ${i.title}`, id: i.ds })),
      ...Object.values(me).map((i) => ({ n: `Pengajuan ${i.label}`, id: i.ds })),
      ...ii.filter((i) => i.ds).map((i) => ({ n: i.title, id: i.ds })),
    ],
    e = new Set();
  return a.filter((i) => i.id && !e.has(x(i.id)) && e.add(x(i.id)));
}
function Yo(a) {
  let i = (String(a.body?.message || a.message || "").match(
      /[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}/i,
    ) || [])[0],
    t = i ? lr().find((s) => x(s.id) === x(i)) : null;
  return `Website belum diberi akses ke data Notion ${t ? `"${t.n}"` : "yang dibuka"}. Koordinator: buka database/halaman tersebut di Notion \u2192 \u2022\u2022\u2022 \u2192 Connections \u2192 tambahkan integrasi website. Lalu cek Pengaturan \u2192 Periksa akses database.${i ? " [ID: " + x(i) + "]" : ""}`;
}
async function cr(a, e) {
  let i = (await ke(e).catch(() => [])).filter((s) => s.active && s.email),
    t = (s) =>
      String(a[s] || "")
        .split(/[\s,;]+/)
        .map(le)
        .filter(we),
    n = (s) => [...new Set(s)].slice(0, 8);
  return {
    koordinator: n([
      ...i.filter((s) => s.level === "Koordinator").map((s) => s.email),
      ...t("EMAIL_KOORDINATOR"),
    ]),
    bendahara: n([
      ...i.filter((s) => (s.roles || []).includes("Bendahara")).map((s) => s.email),
      ...t("EMAIL_BENDAHARA"),
    ]),
    pembina: n([
      ...i.filter((s) => s.level === "Pembina" || (s.roles || []).includes("Pembina")).map((s) => s.email),
      ...t("EMAIL_PEMBINA"),
    ]),
  };
}
function Je(a) {
  return new Response(null, { status: 302, headers: { Location: a } });
}
async function en(a, e) {
  let i = fi(a, Qt);
  return i ? Gn(e.SESSION_SECRET, i) : null;
}
