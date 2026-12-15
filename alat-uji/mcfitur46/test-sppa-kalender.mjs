// MCFITUR-46 — offline tests for the Program Kerja (SPPA) and Kalender Kegiatan server API.
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push. The SPPA data source is answered by a local stub layered over the shared mock.
// Run: node alat-uji/mcfitur46/test-sppa-kalender.mjs
import { F, loadArtifact, scenario, warmup, members, projSeed, net } from "../mcfitur34/lib.mjs";

const SPPA_DS = "43366c05-68f8-81fa-b89b-000bfe352cd3";
const FOREIGN_DS = "42a66c05-68f8-8116-bfb9-000bcb3236b5";
const SRC = ["Dana Internal Komunitas", "Donasi Panitia / Pengurus", "Pendaftaran Peserta", "Sponsorship", "Donasi", "Subsidi Pusat",
  "Subsidi Jurusan (HMJ)", "Jasa Iklan Produk / Jasa Pihak Eksternal", "Dana Usaha"];
const COST = ["Akomodasi", "Konsumsi", "Acara", "Perlengkapan", "Pembicara", "Sponsorship", "Dana Usaha", "Dana Darurat"];
const SCHEMA = {
  "Nama Program": { type: "title" }, "ID SPPA": { type: "unique_id" }, Tahun: { type: "number" }, "Area Komunitas": { type: "rich_text" },
  "Divisi PIC": { type: "select" }, "Bulan Pelaksanaan": { type: "rich_text" }, Periode: { type: "date" }, Status: { type: "status" },
  "Status Kegiatan": { type: "select" }, "Jenis Kegiatan": { type: "multi_select" }, "Target Peserta": { type: "rich_text" },
  "Jumlah Panitia": { type: "number" }, Level: { type: "select" }, "Lokasi Kegiatan": { type: "rich_text" }, Durasi: { type: "rich_text" },
  "Total Sumber Dana": { type: "formula" }, "Total Biaya": { type: "formula" }, "Link Proposal": { type: "url" }, Keterangan: { type: "rich_text" },
  ...Object.fromEntries(SRC.map((k) => ["Sumber: " + k, { type: "number" }])),
  ...Object.fromEntries(COST.map((k) => ["Biaya: " + k, { type: "number" }])),
};
const txt = (s) => [{ plain_text: s, text: { content: s } }];
const page = (id, o, ds = SPPA_DS) => ({
  object: "page", id, url: "https://notion.example.test/" + id, created_time: "2026-12-01T00:00:00Z", last_edited_time: "2026-12-01T00:00:00Z",
  parent: { type: "data_source_id", data_source_id: ds },
  properties: {
    "Nama Program": { type: "title", title: txt(o.name) },
    "ID SPPA": { type: "unique_id", unique_id: { prefix: "SPPA", number: o.n } },
    Tahun: { type: "number", number: 2027 },
    "Divisi PIC": { type: "select", select: o.divisi ? { name: o.divisi } : null },
    Status: { type: "status", status: { name: o.status || "Draft" } },
    Periode: { type: "date", date: { start: "2027-02-01", end: "2027-03-31" } },
    "Jenis Kegiatan": { type: "multi_select", multi_select: [{ name: "Webinar" }] },
    "Sumber: Sponsorship": { type: "number", number: o.sponsor ?? null },
    "Sumber: Donasi": { type: "number", number: o.donasi ?? null },
    "Biaya: Pembicara": { type: "number", number: o.pembicara ?? null },
    Keterangan: { type: "rich_text", rich_text: txt("uji") },
  },
});
const PAGES = {
  "a0000000-0000-4000-8000-000000000001": page("a0000000-0000-4000-8000-000000000001", { n: 1, name: "MC - Ramadhan Series", divisi: "Divisi Program", status: "Berjalan", sponsor: 300000, donasi: 250000, pembicara: 860000 }),
  "a0000000-0000-4000-8000-000000000002": page("a0000000-0000-4000-8000-000000000002", { n: 2, name: "Draft Media", divisi: "Divisi Media", status: "Draft" }),
  "a0000000-0000-4000-8000-000000000003": page("a0000000-0000-4000-8000-000000000003", { n: 3, name: "Draft Program", divisi: "Divisi Program", status: "Revisi" }),
  "b0000000-0000-4000-8000-000000000009": page("b0000000-0000-4000-8000-000000000009", { n: 9, name: "Bukan SPPA" }, FOREIGN_DS),
};

// ---- SPPA stub over the shared mock (records every SPPA request; everything else goes to the shared mock).
const stub = { log: [], created: [], patched: [], appended: [] };
const norm = (s) => String(s).replace(/-/g, "");
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const base = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String((input && input.url) || input)), p = url.pathname, method = (init.method || "GET").toUpperCase();
  if (url.host === "api.notion.com") {
    const body = init.body ? JSON.parse(init.body) : null;
    if (p === `/v1/data_sources/${SPPA_DS}/query`) { stub.log.push("query"); return J({ object: "list", results: Object.values(PAGES).filter((x) => norm(x.parent.data_source_id) === norm(SPPA_DS)), has_more: false, next_cursor: null }); }
    if (method === "GET" && p === `/v1/data_sources/${SPPA_DS}`) { stub.log.push("schema"); return J({ object: "data_source", id: SPPA_DS, properties: SCHEMA }); }
    if (method === "POST" && p === "/v1/pages" && norm(body?.parent?.data_source_id) === norm(SPPA_DS)) {
      stub.log.push("create");
      stub.created.push(body);
      return J({ object: "page", id: "c0000000-0000-4000-8000-000000000001", url: "", parent: body.parent, properties: { "Nama Program": { type: "title", title: txt(body.properties["Nama Program"]?.title?.[0]?.text?.content || "") } } });
    }
    const m = p.match(/^\/v1\/pages\/([0-9a-f-]+)$/);
    if (m && PAGES[m[1]]) {
      if (method === "GET") { stub.log.push("page"); return J(PAGES[m[1]]); }
      if (method === "PATCH") { stub.log.push("patch"); stub.patched.push({ id: m[1], body }); return J(PAGES[m[1]]); }
    }
    if (method === "PATCH" && /^\/v1\/blocks\/[0-9a-f-]+\/children$/.test(p)) { stub.log.push("append"); stub.appended.push(body); return J({ object: "list", results: [] }); }
  }
  return base(input, init);
};

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const koor = F.user(6, "Koordinator", "Koordinator"), picMedia = F.user(3, "PIC", "Media"), picProgram = F.user(4, "PIC", "Program"),
  staff = F.user(1, "Staff", "Media"), vol = F.user(2), outsider = F.user(7), memberB = F.user(8);
const ketua = members(1)[0];
const people = [koor, picMedia, picProgram, staff, vol, outsider, memberB, ketua];

const PID2 = "pjuji0000002";
const rapat = (id, start, end, extra = {}) => ({ id, title: "Rapat " + id, date: start.slice(0, 10), time: start.slice(11, 16), start, end, platform: "Zoom", pkey: "zoom",
  link: "https://zoom.us/j/123456789" + id.slice(-1), attendees: [ketua.email], byEmail: ketua.email, status: "Terjadwal", ...extra });
const seed = () => {
  const s = projSeed([ketua, vol], {}, {
    name: "Proyek Ramadhan",
    rapat: [rapat("r1", "2027-02-13T20:00:00+07:00", "2027-02-13T14:30:00.000Z"), rapat("r2", "2027-02-20T20:00:00+07:00", "2027-02-20T13:30:00.000Z", { status: "Dibatalkan" })],
    live: [{ id: "s1", title: "Sesi 1", date: "2027-02-06T20:00", duration: 90, status: "Terjadwal", joinUrl: "https://zoom.us/j/9999999999" }],
  });
  s["proj:" + PID2] = { ...F.project([memberB], {}), id: PID2, name: "Proyek Konten", rapat: [rapat("r9", "2027-02-13T20:30:00+07:00", "2027-02-13T14:00:00.000Z", { attendees: [memberB.email], byEmail: memberB.email })] };
  s.projidx = [F.PID, PID2];
  return s;
};
const ext = (sc) => Object.entries(sc.net.n).filter(([k]) => /^(google|zoom)/.test(k)).reduce((a, [, v]) => a + v, 0);
const notionN = (sc) => sc.net.n.notion || 0;

let failures = 0, scenarios = 0;
const run = async (id, body) => {
  stub.log.length = 0; stub.created.length = 0; stub.patched.length = 0; stub.appended.length = 0;
  const r = await scenario(id, people, seed(), body, { mod });
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const api = async (sc, who, method, path, body) => sc.call(method, "/api/mc46/" + path, { cookie: await sc.as(who), body });

// ---------------- SPPA
await run("sppa-list-koordinator", async (sc, ck) => {
  const r = await api(sc, koor, "GET", "sppa");
  const rs = r.json?.programs?.find((x) => x.name === "MC - Ramadhan Series");
  ck(r.status === 200 && r.json.programs.length === 3, "three SPPA programs returned (foreign page excluded)", r.status + " " + r.json?.programs?.length);
  ck(rs?.sppaId === "SPPA-1" && rs.status === "Berjalan" && rs.divisi === "Divisi Program", "row fields mapped", JSON.stringify(rs || {}).slice(0, 200));
  ck(rs?.totalSumber === 550000 && rs.totalBiaya === 860000, "totals ignore empty cells", rs?.totalSumber + "/" + rs?.totalBiaya);
  ck(r.json.canCreate === true && Array.isArray(r.json.sumberCols) && r.json.sumberCols.length === 9 && r.json.biayaCols.length === 8, "create flag and budget columns");
  ck(rs?.canEdit === false, "a running program is not editable");
});
await run("sppa-list-cached", async (sc, ck) => {
  await api(sc, koor, "GET", "sppa");
  const q0 = stub.log.filter((x) => x === "query").length;
  await api(sc, picMedia, "GET", "sppa");
  ck(q0 === 1 && stub.log.filter((x) => x === "query").length === 1, "second read within the TTL makes no Notion query", stub.log.join(","));
});
await run("sppa-volunteer-denied", async (sc, ck) => {
  const r = await api(sc, vol, "GET", "sppa");
  ck(r.status === 403 && !stub.log.length, "volunteer gets 403 and no Notion SPPA request", r.status + " " + stub.log.join(","));
});
await run("sppa-create-pic-forced-division", async (sc, ck) => {
  const r = await api(sc, picMedia, "POST", "sppa", {
    name: "Kelas Konten", year: 2027, divisi: "Divisi Program", status: "ACC", jenis: ["Webinar", "Group Call"],
    periode: { start: "2027-04-01", end: "2027-04-30" }, sumber: { Sponsorship: "Rp 300.000", Donasi: 0 }, biaya: { Pembicara: 250000 },
    sections: [{ title: "Latar Belakang", text: "Paragraf satu.\n\nParagraf dua." }, { title: "Tujuan", text: "Tujuan uji." }],
  });
  const b = stub.created[0], pr = b?.properties || {};
  ck(r.status === 200 && r.json.ok, "draft created", r.status + " " + JSON.stringify(r.json).slice(0, 160));
  ck(pr.Status?.status?.name === "Draft", "status forced to Draft (client value ignored)", JSON.stringify(pr.Status));
  ck(pr["Divisi PIC"]?.select?.name === "Divisi Media", "PIC can only file for their own division", JSON.stringify(pr["Divisi PIC"]));
  ck(pr["Sumber: Sponsorship"]?.number === 300000 && pr["Sumber: Donasi"]?.number === 0 && pr["Biaya: Pembicara"]?.number === 250000, "budget numbers parsed");
  ck(pr["Jenis Kegiatan"]?.multi_select?.length === 2 && pr.Periode?.date?.start === "2027-04-01", "jenis and periode written");
  ck((b?.children || []).filter((x) => x.type === "heading_2").length === 2 && (b?.children || []).filter((x) => x.type === "paragraph").length === 3, "proposal sections saved as page content");
  ck(ext(sc) === 0, "no Google/Zoom request", ext(sc));
});
await run("sppa-create-denied-and-invalid", async (sc, ck) => {
  const a = await api(sc, staff, "POST", "sppa", { name: "X" });
  const b = await api(sc, picMedia, "POST", "sppa", { name: "X", jenis: ["Konser"] });
  const c = await api(sc, picMedia, "POST", "sppa", { name: "" });
  const d = await api(sc, picMedia, "POST", "sppa", { name: "X", sumber: { "Dana Gaib": 5 } });
  const e = await api(sc, picMedia, "POST", "sppa", { name: "X", periode: { start: "2027-05-01", end: "2027-04-01" } });
  ck(a.status === 403, "staff cannot create a draft", a.status);
  ck(b.status === 400 && c.status === 400 && d.status === 400 && e.status === 400, "invalid input rejected", [b, c, d, e].map((x) => x.status).join(","));
  const f = await api(sc, picMedia, "POST", "sppa", { name: "X", biaya: { Pembicara: "-5000" } });
  ck(f.status === 400, "negative amount rejected", f.status);
  ck(!stub.created.length, "nothing written to Notion");
});
await run("sppa-patch-rules", async (sc, ck) => {
  const own = await api(sc, picMedia, "PATCH", "sppa/a0000000-0000-4000-8000-000000000002", { name: "Draft Media 2", sections: [{ title: "Tambahan", text: "isi" }] });
  const other = await api(sc, picMedia, "PATCH", "sppa/a0000000-0000-4000-8000-000000000003", { name: "Bukan divisiku" });
  const running = await api(sc, koor, "PATCH", "sppa/a0000000-0000-4000-8000-000000000001", { name: "Ubah" });
  const revisi = await api(sc, koor, "PATCH", "sppa/a0000000-0000-4000-8000-000000000003", { divisi: "Divisi Media" });
  const foreign = await api(sc, koor, "PATCH", "sppa/b0000000-0000-4000-8000-000000000009", { name: "X" });
  ck(own.status === 200 && stub.appended.length === 1, "PIC edits own-division draft and appends sections", own.status);
  ck(other.status === 403, "PIC cannot edit another division's draft", other.status);
  ck(running.status === 403, "status Berjalan is not editable", running.status);
  ck(revisi.status === 200 && stub.patched.some((x) => x.body.properties["Divisi PIC"]?.select?.name === "Divisi Media"), "Koordinator edits a Revisi draft and may change division", revisi.status);
  ck(foreign.status === 404, "a page from another database is refused", foreign.status);
  ck(stub.patched.length === 2, "only the two allowed updates reached Notion", stub.patched.length);
});

// ---------------- Kalender
await run("kalender-member-view", async (sc, ck) => {
  const n0 = notionN(sc);
  const r = await api(sc, vol, "GET", "kalender?month=2027-02");
  const ev = r.json?.events || [];
  ck(r.status === 200 && ev.length === 2, "member sees the active rapat and the live session of their project only", r.status + " " + ev.map((x) => x.id).join(","));
  ck(!ev.some((x) => x.projectId === PID2), "another project's events are not shown");
  ck(!ev.some((x) => x.id.endsWith(":r2")), "cancelled rapat hidden");
  const r1 = ev.find((x) => x.id.endsWith(":r1")), s1 = ev.find((x) => x.kind === "sesi");
  ck(r1?.link === "" && r1.hidden === true, "rapat link hidden from a non-invited member without the rapat permission", JSON.stringify(r1 || {}).slice(0, 160));
  ck(s1?.start === "2027-02-06T20:00:00+07:00" && s1.end === "2027-02-06T14:30:00.000Z", "live session start/end computed (90 minutes)", s1?.start + " " + s1?.end);
  ck(r1?.clash === true, "Zoom overlap with another project flagged");
  ck(ext(sc) === 0, "no Google or Zoom request when opening the calendar", ext(sc));
  ck(notionN(sc) - n0 <= 2, "no Notion request beyond session/access lookups", notionN(sc) - n0);
  ck(r.json.projects?.length === 1 && r.json.projects[0].canAdd === false, "volunteer cannot add events", JSON.stringify(r.json.projects));
});
await run("kalender-ketua-and-koordinator", async (sc, ck) => {
  const k = await api(sc, ketua, "GET", "kalender?month=2027-02");
  const r1 = k.json?.events?.find((x) => x.id.endsWith(":r1"));
  ck(r1?.link && r1.canManage === true && k.json.projects[0].canAdd === true, "project leader sees the link and may add events");
  const c = await api(sc, koor, "GET", "kalender?month=2027-02");
  ck(c.json?.events?.length === 3 && c.json.projects.length === 2, "Koordinator sees every project", c.json?.events?.length);
  const o = await api(sc, outsider, "GET", "kalender?month=2027-02");
  ck(o.status === 200 && !o.json.events.length && !o.json.projects.length, "non-member volunteer sees nothing");
  const mar = await api(sc, koor, "GET", "kalender?month=2027-04");
  ck(mar.json?.events?.length === 0, "month filter applied");
});
await run("kalender-cache-and-fresh", async (sc, ck) => {
  await api(sc, ketua, "GET", "kalender?month=2027-02");
  const p = sc.kv.json("proj:" + F.PID);
  p.rapat.push(rapat("r3", "2027-02-27T20:00:00+07:00", "2027-02-27T13:30:00.000Z"));
  sc.kv.store.set("proj:" + F.PID, JSON.stringify(p));
  const cached = await api(sc, ketua, "GET", "kalender?month=2027-02");
  const fresh = await api(sc, ketua, "GET", "kalender?month=2027-02&fresh=1");
  const after = await api(sc, ketua, "GET", "kalender?month=2027-02");
  ck(!cached.json.events.some((x) => x.id.endsWith(":r3")), "repeat read within 60 s is served from the cache");
  ck(fresh.json.events.some((x) => x.id.endsWith(":r3")), "fresh=1 bypasses the cache after adding an event");
  ck(after.json.events.some((x) => x.id.endsWith(":r3")), "fresh=1 replaces the cached month, so the next normal read is current");
});
await run("bentrok-check", async (sc, ck) => {
  const q = "bentrok?start=" + encodeURIComponent("2027-02-13T20:15:00+07:00") + "&end=" + encodeURIComponent("2027-02-13T21:00:00+07:00");
  const m = await api(sc, ketua, "GET", q);
  const o = await api(sc, outsider, "GET", q);
  const free = await api(sc, ketua, "GET", "bentrok?start=" + encodeURIComponent("2027-02-14T08:00:00+07:00") + "&end=" + encodeURIComponent("2027-02-14T09:00:00+07:00"));
  const bad = await api(sc, ketua, "GET", "bentrok?start=x&end=y");
  ck(m.json?.clash === true && m.json.with.some((x) => x.title === "Rapat r1") && m.json.with.some((x) => x.title === "Kegiatan proyek lain"), "member sees own title, other projects anonymised", JSON.stringify(m.json?.with));
  ck(o.json?.clash === true && o.json.with.every((x) => x.title === "Kegiatan proyek lain"), "non-member sees only anonymised clashes");
  ck(free.json?.clash === false, "free slot reported free");
  ck(bad.status === 400, "invalid time rejected");
  ck(ext(sc) === 0, "no Google or Zoom request", ext(sc));
});

// ---------------- Frontend (static checks on the decoded Fn asset)
{
  const zlib = await import("node:zlib"), fs = await import("node:fs"), path = await import("node:path"), { fileURLToPath } = await import("node:url");
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const src = fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8");
  const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  const app = m ? zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";
  const ui = (() => { const i = app.indexOf("/* ===== MCFITUR-46"), j = app.indexOf("const MC23_GATE=", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const count = (s, sub) => s.split(sub).length - 1;
  const checks = [
    [ui.length > 0, "MCFITUR-46 frontend block found"],
    [app.includes('l==="program-kerja"?await mc46Sppa(n):l==="kalender"?await mc46Kal(n):l==="rapat"?await Zo(n):'), "routes #/program-kerja and #/kalender added, #/rapat unchanged"],
    [count(app, 'href:"#/kalender"') === 2 && count(app, 'href:"#/program-kerja"') === 2, "both menu builders list Kalender Kegiatan and Program Kerja"],
    [count(app, 'e!=="V"&&t.push({g:"Kegiatan & Keuangan",href:"#/program-kerja"') === 1 && count(app, 'e!=="V"&&t.push({g:"Program & Kegiatan",href:"#/program-kerja"') === 1, "Program Kerja menu hidden for volunteers"],
    [ui.includes('T("mc46/sppa",{fresh:!0})') && ui.includes('"mc46/sppa/"+encodeURIComponent(row.id)') && ui.includes('method:ed?"PATCH":"POST"'), "SPPA page uses GET/POST/PATCH /api/mc46/sppa"],
    [ui.includes("T(`mc46/kalender?month=${m}") && ui.includes("T(`mc46/bentrok?start=") && ui.includes("await mcPjRForm(t,id)"), "calendar uses mc46/kalender, mc46/bentrok and the existing project rapat form"],
    [!/setInterval|setTimeout|requestAnimationFrame|navigator\.|localStorage/.test(ui), "no timers, polling or browser storage"],
    [count(ui, "T(") === 5, "exactly five API call sites (no hidden extra requests)", count(ui, "T(")],
    [!/\$\{(e|p|v|row|w)\.(title|name|projectName|divisi|lokasi)\}/.test(ui), "user text is escaped before insertion"],
    [/\{v:"46",date:"11 Des 2026",items:\[/.test(app) && app.indexOf('{v:"46"') > app.indexOf('{v:"45"'), "\"Yang baru di dashboard\" shows the MCFITUR-46 notes (last entry)"],
    [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 46, "Pusat Kendali version label = MCFITUR-46 or later"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label, info] of bad) console.log(`        ✗ ${label}${info !== undefined ? " — " + info : ""}`);
}

console.log(`\nMCFITUR-46: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
