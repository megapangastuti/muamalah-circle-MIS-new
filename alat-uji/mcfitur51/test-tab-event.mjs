// MCFITUR-51 — offline tests: tab Event proyek (gabungan Mode event + Peserta), detail event (kategori, tagline,
// pemateri, provinsi/kota, banner, sampul, link peta) dan tampilannya di halaman pendaftaran publik.
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push.
// Run: node alat-uji/mcfitur51/test-tab-event.mjs
import { F, loadArtifact, scenario, warmup } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const ketua = F.user(1), vol = F.user(2), outsider = F.user(7);
const people = [ketua, vol, outsider];
const TOK = "evtok51abcdefgh";
const seed = (acara = {}, extra = {}) => ({
  ["proj:" + F.PID]: F.project([ketua, vol], {
    name: "Kajian Akhir Tahun",
    live: [{ id: "s1", title: "Sesi 1", date: "2027-01-10T09:00", status: "Terjadwal", mode: "Offline", venue: "Masjid Al-Ikhlas", address: "Jl. Mawar 1", maps: "https://maps.app.goo.gl/abc" }],
    acara: { on: true, token: TOK, title: "Kajian <b>Akhir</b> Tahun", ...acara },
    ...extra,
  }),
  projidx: [F.PID],
  ["acara:" + TOK]: JSON.stringify(F.PID),
});
const ext = (sc) => Object.entries(sc.net.n).filter(([k]) => /^(google|zoom)/.test(k)).reduce((a, [, v]) => a + v, 0);
const DRIVE = "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz012345/view?usp=sharing";

let failures = 0, scenarios = 0;
const run = async (id, sd, body) => {
  const r = await scenario(id, people, sd, body, { mod });
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const call = async (sc, who, method, path, body) => sc.call(method, "/api/" + path, { cookie: await sc.as(who), body });
const cfg = (sc) => sc.kv.json("proj:" + F.PID).acara;

await run("lead-saves-event-detail-sanitized", seed(), async (sc, ck) => {
  const r = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, {
    tagline: "  Belajar   bareng  ", kat: "Kajian", prov: "Jawa Timur", kota: "Kota Malang",
    spk: ["Ustadz A", "ustadz a", " Ustadzah B ", "", ...Array.from({ length: 12 }, (_, i) => "P" + i)],
    banner: DRIVE, cover: "drive.google.com/file/d/1ZyXwVuTsRqPoNmLkJiHgFeDcBa98765/view", maps: "maps.app.goo.gl/xyz",
  });
  const A = cfg(sc);
  ck(r.status === 200, "save accepted", r.status + " " + r.text.slice(0, 160));
  ck(A.tagline === "Belajar bareng" && A.kat === "Kajian" && A.prov === "Jawa Timur" && A.kota === "Kota Malang", "text fields trimmed and whitelisted", JSON.stringify(A));
  ck(A.spk.length === 10 && A.spk[0] === "Ustadz A" && A.spk[1] === "Ustadzah B", "speakers de-duplicated (case-insensitive), empty removed, max 10", JSON.stringify(A.spk));
  ck(A.banner === DRIVE && /^https:\/\/drive\.google\.com\//.test(A.cover) && A.maps === "https://maps.app.goo.gl/xyz", "links normalised to https", JSON.stringify([A.banner, A.cover, A.maps]));
  ck(A.on === true && A.token === TOK && A.title === "Kajian <b>Akhir</b> Tahun", "existing settings (open, token, title) untouched");
  const bad = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, { kat: "Konser", prov: "Atlantis" });
  ck(bad.status === 200 && cfg(sc).kat === "" && cfg(sc).prov === "", "unknown category / province stored as empty", JSON.stringify(cfg(sc)));
  const inv = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, { banner: "bukan link yang benar" });
  ck(inv.status === 400 && cfg(sc).banner === DRIVE, "invalid banner link rejected, previous value kept", inv.status + " " + inv.text.slice(0, 120));
  ck(ext(sc) === 0, "no Google / Zoom request", ext(sc));
});

await run("member-without-access-denied", seed(), async (sc, ck) => {
  const r = await call(sc, vol, "POST", `projects/${F.PID}/acara`, { kat: "Kajian", on: false });
  ck(r.status === 403 && cfg(sc).on === true && !cfg(sc).kat, "plain member cannot change the event", r.status);
  const g = await call(sc, vol, "GET", `projects/${F.PID}/acara`);
  ck(g.status === 200 && g.json?.cfg?.token === TOK, "member can still read the event data (unchanged behaviour)", g.status);
  const o = await call(sc, outsider, "GET", `projects/${F.PID}/acara`);
  ck(o.status === 403 || o.status === 404, "non-member cannot read the event", o.status);
});

await run("public-page-shows-detail", seed({ tagline: "Ilmu <i>bermanfaat</i>", kat: "Kajian", spk: ["Ustadz <A>"], prov: "Jawa Timur", kota: "Kota Malang", banner: DRIVE, cover: "https://example.org/cover.jpg" }), async (sc, ck) => {
  const r = await sc.call("GET", "/acara/" + TOK);
  const h = r.text;
  ck(r.status === 200, "public page served", r.status);
  ck(h.includes('class="cover" src="https://example.org/cover.jpg"'), "cover image shown");
  // MCFITUR-52b (REC-02A D2, owner-approved): the banner is shown as the page poster (class "poster"); same image source.
  ck(h.includes('class="poster" src="https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz012345&amp;sz=w1600"') || h.includes('class="poster" src="https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz012345&sz=w1600"'), "Google Drive banner converted to a thumbnail image (shown as the poster)", (h.match(/class="poster"[^>]*/) || [""])[0]);
  ck(h.includes("Muamalah Circle · Kajian"), "category shown in the tag");
  ck(h.includes('<p class="tagline">Ilmu &lt;i&gt;bermanfaat&lt;/i&gt;</p>') && h.includes("Ustadz &lt;A&gt;") && h.includes("Kajian &lt;b&gt;Akhir&lt;/b&gt; Tahun"), "tagline, speakers and title escaped");
  ck(/Tempat<\/div><div>Masjid Al-Ikhlas, Jl\. Mawar 1 · <a href="https:\/\/maps\.app\.goo\.gl\/abc"/.test(h), "location falls back to the session venue with its map link", (h.match(/Tempat<\/div><div>[^]{0,160}/) || [""])[0]);
  ck(h.includes("<div>Wilayah</div><div>Kota Malang, Jawa Timur</div>"), "region shown");
  ck(h.includes("Daftar sekarang"), "registration form still offered");
});

await run("public-page-legacy-event-unchanged", seed({ place: "Aula lt. 2" }, { live: [] }), async (sc, ck) => {
  const r = await sc.call("GET", "/acara/" + TOK), h = r.text;
  ck(r.status === 200 && h.includes("<div>Tempat</div><div>Aula lt. 2</div>"), "explicit place still used", (h.match(/Tempat<\/div><div>[^<]*/) || [""])[0]);
  ck(!/class="(cover|banner|poster)"\s+src/.test(h) && !h.includes("Wilayah") && !h.includes("Pemateri</div>") && !h.includes('class="tagline"'), "events without the new fields render without them");
  const d = await sc.call("POST", "/api/public/acara/" + TOK, { body: { mode: "daftar", name: "Peserta Uji", wa: "081234567890" } });
  ck(d.status === 200 && d.json?.reg?.status === "Terdaftar", "public registration still works", d.status + " " + d.text.slice(0, 120));
});

// ---------------- Frontend (static checks + pure helpers on the decoded Fn asset)
{
  const zlib = await import("node:zlib"), fs = await import("node:fs"), path = await import("node:path"), { fileURLToPath } = await import("node:url");
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const src = fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8");
  const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  const app = m ? zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";
  const ui = (() => { const i = app.indexOf("/* ===== MCFITUR-51"), j = app.indexOf("/* ===== MCFITUR-50", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const pes = (() => { const i = app.indexOf("async function mcXPeserta("), j = app.indexOf("async function mcXScan(", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const count = (s, sub) => s.split(sub).length - 1;
  const pure = ui ? new Function(ui.slice(0, ui.indexOf("function mc51Sess(")).replace(/^\/\*[^\n]*\n/, "") + "\nreturn {mc51Tab,mc51Img,MC51_MENU,MC51_KAT,MC51_PROV};")() : {};
  globalThis.window = {};
  const tabLive = pure.mc51Tab?.("live"), subLive = globalThis.window.__mcXs?.peserta, tabPes = pure.mc51Tab?.("peserta"), tabOther = pure.mc51Tab?.("forum");
  const checks = [
    [ui.length > 0 && pes.length > 0, "MCFITUR-51 frontend block and the Event tab function found"],
    [app.includes('["dokumen","Dokumen & link"],["event","🎫 Event"],["materi","📚 Materi"],["persiapan","🛠️ Persiapan"],["harih"'), "project tabs: Mode event and Peserta merged into one tab named Event"],
    [!app.includes('["live","Mode event"]') && !app.includes('["peserta","🎫 Peserta"]'), "old Mode event / Peserta tab buttons removed"],
    [tabLive === "event" && subLive === "sesi" && tabPes === "event" && tabOther === "forum", "old links ?tab=live / ?tab=peserta open the Event tab (live → Sesi & siaran)", JSON.stringify([tabLive, subLive, tabPes, tabOther])],
    [app.includes('async function Nn(a,e){const i=mc51Tab(e?.get("tab")||"ringkasan");') && app.includes('i==="event"?mcXPeserta(u,t,a)') && app.includes('i==="live"||i==="event"?"event"'), "router: Event tab renders the combined page with the session-management permission"],
    [pure.mc51Img?.("https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz012345/view?usp=sharing") === "https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz012345&sz=w1600" && pure.mc51Img?.("https://x.org/a.jpg") === "https://x.org/a.jpg", "Drive links converted to thumbnails; other links unchanged"],
    [JSON.stringify(pure.MC51_MENU?.flatMap((z) => z[1].map((x) => x[0]))) === JSON.stringify(["detail", "sesi", "atur", "tiket", "list", "bagikan", "ulasan", "hadir"]), "menu tiles: detail, sesi, atur, tiket (MCFITUR-52), list, bagikan, ulasan, hadir"],
    [(pure.MC51_PROV || []).length === 38 && src.includes(JSON.stringify(pure.MC51_PROV).replace(/","/g, '", "')) && src.includes(JSON.stringify(pure.MC51_KAT).replace(/","/g, '", "')), "frontend and server share the same 38 provinces and categories"],
    [pes.includes('sub==="sesi")mcPjLive(box,t,a)') && pes.includes("mc51Detail(box,t,a,A,can,go)") && pes.includes("mc51Share(box,t,A,link)"), "Sesi & siaran reuses the existing Mode event page; Detail / Bagikan panels wired"],
    [pes.includes("mcXPeserta(u,t,a,d)") && count(ui, "await T(") === 1 && pes.includes("T(`projects/${a}/acara`,{method:\"POST\",body:{on}})"), "menu navigation reuses loaded data; new API calls only for publish and detail save (existing endpoint)", count(ui, "await T(")],
    [!/setInterval|setTimeout|requestAnimationFrame|localStorage|addEventListener/.test(ui), "no timers, polling, browser storage or new event listeners in the new block"],
    [/\{v:"51",date:"12 Des 2026",items:\[/.test(app) && app.indexOf('{v:"51"') > app.indexOf('{v:"50"'), "\"Yang baru di dashboard\" shows the MCFITUR-51 notes (last entry)"],
    [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 51, "Pusat Kendali version label = MCFITUR-51 or later"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label, info] of bad) console.log(`        ✗ ${label}${info !== undefined ? " — " + info : ""}`);
}

console.log(`\nMCFITUR-51: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
