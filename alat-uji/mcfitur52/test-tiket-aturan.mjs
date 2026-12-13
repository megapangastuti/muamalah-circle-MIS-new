// MCFITUR-52 — offline tests: jenis tiket gratis (kuota & urutan), pengaturan order, whitelist, prasyarat event.
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push.
// Run: node alat-uji/mcfitur52/test-tiket-aturan.mjs
import { F, loadArtifact, scenario, warmup } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const ketua = F.user(1), vol = F.user(2), outsider = F.user(7);
const people = [ketua, vol, outsider];
const TOK = "evtok52abcdefgh", PRE = "pjprasyarat0001", OTHER = "pjlainbukan0001";
const proj = (acara = {}, extra = {}) => F.project([ketua, vol], { name: "Kajian Tiket", acara: { on: true, token: TOK, title: "Kajian Tiket", ...acara }, ...extra });
const seed = (acara = {}, more = {}) => ({
  ["proj:" + F.PID]: proj(acara),
  ["proj:" + PRE]: { id: PRE, name: "Kajian Pertama", members: [{ email: ketua.email, name: ketua.name, role: "Ketua" }], acara: { title: "Kajian Pertama <1>", token: "pretok12345678" }, tasks: [], chat: [] },
  ["proj:" + OTHER]: { id: OTHER, name: "Proyek Orang Lain", members: [{ email: outsider.email, name: outsider.name, role: "Ketua" }], tasks: [], chat: [] },
  projidx: [F.PID, PRE, OTHER],
  ["acara:" + TOK]: JSON.stringify(F.PID),
  ...more,
});
const ext = (sc) => Object.entries(sc.net.n).filter(([k]) => /^(google|zoom)/.test(k)).reduce((a, [, v]) => a + v, 0);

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
const regs = (sc) => sc.kv.json("pjreg:" + F.PID) || [];
const daftar = (sc, b) => sc.call("POST", "/api/public/acara/" + TOK, { body: { mode: "daftar", ...b } });
let seq = 0;
const person = (extra = {}) => ({ name: "Peserta " + ++seq, wa: "0812" + String(1e7 + seq).slice(-8), ...extra });

await run("lead-saves-tickets-and-rules", seed(), async (sc, ck) => {
  const r = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, {
    tix: [{ name: " Ikhwan ", quota: "2" }, { name: "Akhwat", desc: "Khusus muslimah", quota: 0, open: false }],
    order: { self: false, max: 25, perAcc: "2" },
    wl: { on: true, list: "A@Contoh.com\n+62 812-3456-7890, 81234567891; bukan-email\na@contoh.com" },
    pre: [PRE, PRE, F.PID],
  });
  const A = cfg(sc);
  ck(r.status === 200, "save accepted", r.status + " " + r.text.slice(0, 160));
  ck(A.tix?.length === 2 && A.tix[0].name === "Ikhwan" && A.tix[0].quota === 2 && A.tix[0].open === true && A.tix[1].open === false && A.tix[1].desc === "Khusus muslimah" && /^[a-z0-9]{6}$/.test(A.tix[0].id), "tickets trimmed, quotas parsed, ids generated", JSON.stringify(A.tix));
  ck(JSON.stringify(A.order) === JSON.stringify({ self: false, max: 10, perAcc: 2 }), "order limits clamped to 1..10", JSON.stringify(A.order));
  ck(A.wl.on === true && JSON.stringify(A.wl.list) === JSON.stringify(["a@contoh.com", "081234567890", "081234567891"]), "whitelist normalised (lower-case email, 08… numbers, duplicates and junk removed)", JSON.stringify(A.wl));
  ck(A.pre.length === 1 && A.pre[0].id === PRE && A.pre[0].name === "Kajian Pertama <1>", "prerequisite stored once with its event title; own project ignored", JSON.stringify(A.pre));
  const ids = A.tix.map((z) => z.id);
  const r2 = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, { tix: [{ id: ids[1], name: "Akhwat", open: true }, { id: ids[0], name: "Ikhwan", quota: 2 }] });
  ck(r2.status === 200 && JSON.stringify(cfg(sc).tix.map((z) => z.id)) === JSON.stringify([ids[1], ids[0]]), "re-ordering keeps ticket ids");
  const bad = [
    [{ tix: Array.from({ length: 11 }, (_, i) => ({ name: "T" + i })) }, "max 10 tickets"],
    [{ tix: [{ name: "A" }, { name: "a" }] }, "duplicate ticket names"],
    [{ tix: [{ name: "" }] }, "empty ticket name"],
    [{ wl: { on: true, list: "" } }, "whitelist on with empty list"],
    [{ pre: [OTHER] }, "prerequisite from a project the lead is not a member of"],
    [{ pre: ["pjtidakada00001"] }, "unknown prerequisite project"],
  ];
  for (const [b, label] of bad) {
    const x = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, b);
    ck(x.status === 400 || x.status === 403, "rejected: " + label, x.status + " " + x.text.slice(0, 100));
  }
  ck(cfg(sc).tix.length === 2 && cfg(sc).wl.on === true && cfg(sc).pre.length === 1, "rejected saves leave the stored rules unchanged");
  const v = await call(sc, vol, "POST", `projects/${F.PID}/acara`, { tix: [] });
  ck(v.status === 403 && cfg(sc).tix.length === 2, "plain member cannot change tickets", v.status);
  ck(ext(sc) === 0, "no Google / Zoom request", ext(sc));
});

await run("ticket-quota-waitlist-and-promotion", seed({ waitlist: true, tix: [{ id: "tkikhw", name: "Ikhwan", quota: 2, open: true }, { id: "tkakhw", name: "Akhwat", quota: 0, open: true }, { id: "tktutup", name: "VIP", quota: 0, open: false }] }), async (sc, ck) => {
  const p = await sc.call("GET", "/acara/" + TOK);
  ck(p.status === 200 && p.text.includes('name="tix" value="tkikhw"') && p.text.includes('value="tkakhw"') && !p.text.includes('value="tktutup"') && p.text.indexOf("tkikhw") < p.text.indexOf("tkakhw"), "public form lists open tickets in order, closed ticket hidden");
  ck(p.text.includes("2 kursi tersisa") && p.text.includes("kuota terbuka") && !p.text.includes('name="qty"'), "remaining seats shown; no quantity field when order = self");
  const none = await daftar(sc, person());
  ck(none.status === 400 && /Pilih jenis tiket/.test(none.json?.error), "ticket is required when several are open", none.text.slice(0, 120));
  const closed = await daftar(sc, person({ tix: "tktutup" }));
  ck(closed.status === 400, "closed ticket cannot be chosen", closed.status);
  const a1 = await daftar(sc, person({ tix: "tkikhw", qty: 5 }));
  const a2 = await daftar(sc, person({ tix: "tkikhw" }));
  const a3 = await daftar(sc, person({ tix: "tkikhw" }));
  const b1 = await daftar(sc, person({ tix: "tkakhw" }));
  ck([a1, a2, b1].every((x) => x.json?.reg?.status === "Terdaftar") && a3.json?.reg?.status === "Daftar tunggu", "third Ikhwan goes to the waitlist; Akhwat unaffected", [a1, a2, a3, b1].map((x) => x.json?.reg?.status).join());
  const R = regs(sc);
  ck(R.every((x) => !x.qty) && R.filter((x) => x.tix === "tkikhw").length === 3 && R.find((x) => x.tix === "tkakhw"), "qty ignored when order = self; ticket id stored", JSON.stringify(R.map((x) => [x.tix, x.qty])));
  const g = await call(sc, ketua, "GET", `projects/${F.PID}/acara`);
  const ti = g.json?.stats?.tix?.find((z) => z.id === "tkikhw");
  ck(ti?.terdaftar === 2 && ti?.tunggu === 1 && g.json.stats.kursi === 3, "stats per ticket and total seats", JSON.stringify(g.json?.stats?.tix));
  const first = R.find((x) => x.tix === "tkikhw");
  const c1 = await call(sc, ketua, "PATCH", `projects/${F.PID}/acara/peserta/${first.id}`, { status: "Batal" });
  ck(c1.status === 200 && c1.json.promoted === 1 && regs(sc).find((x) => x.code === a3.json.reg.code).status === "Terdaftar", "cancelling an Ikhwan promotes the waitlisted Ikhwan", c1.text.slice(0, 120));
  const page = await sc.call("GET", "/acara/" + TOK + "?c=" + a3.json.reg.code);
  ck(page.text.includes("Ikhwan") && page.text.includes("\u{1F39F}️ Ikhwan"), "ticket page shows the ticket name");
  const del = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, { tix: [{ id: "tkakhw", name: "Akhwat" }] });
  ck(del.status === 400 && /sudah dipakai/.test(del.json?.error) && cfg(sc).tix.length === 3, "a ticket in use cannot be deleted", del.text.slice(0, 120));
});

await run("order-quantity-and-per-person-limit", seed({ quota: 5, order: { self: false, max: 3, perAcc: 2 } }), async (sc, ck) => {
  const p = await sc.call("GET", "/acara/" + TOK);
  ck(p.text.includes('<select name="qty">') && p.text.includes('<option value="3">3 orang</option>') && !p.text.includes('value="4"'), "quantity select up to the configured maximum");
  const who = person({ email: "Satu@Contoh.com" });
  const r1 = await daftar(sc, { ...who, qty: 9 });
  ck(r1.json?.reg?.status === "Terdaftar" && regs(sc)[0].qty === 3, "quantity clamped to max 3", JSON.stringify(regs(sc)[0]));
  const r2 = await daftar(sc, { ...who, wa: "+62" + who.wa.slice(1), email: "", qty: 2 });
  ck(r2.json?.reg?.status === "Terdaftar" && regs(sc).length === 2, "same person may register twice (perAcc 2, matched by WA +62)", r2.text.slice(0, 120));
  const r3 = await daftar(sc, { ...who, qty: 1 });
  ck(r3.status === 400 && /Batas pendaftaran per orang \(2\)/.test(r3.json?.error), "third registration blocked with a clear message", r3.text.slice(0, 140));
  const r4 = await daftar(sc, person({ qty: 1 }));
  ck(r4.status === 400 && /kuota peserta sudah penuh/.test(r4.json?.error), "total quota counts seats (3 + 2 = 5), not registrations", r4.text.slice(0, 120));
  const page = await sc.call("GET", "/acara/" + TOK);
  ck(page.text.includes("Pendaftaran ditutup") && page.text.includes("0 dari 5 kursi tersisa"), "public page shows the quota as full");
});

await run("legacy-single-ticket-unchanged", seed({ quota: 1 }), async (sc, ck) => {
  const p = await sc.call("GET", "/acara/" + TOK);
  ck(!p.text.includes('name="tix"') && !p.text.includes('name="qty"') && !p.text.includes('class="note"'), "no ticket, quantity or rule fields for an event without the new settings");
  const who = person({ email: "lama@contoh.com" });
  const r1 = await daftar(sc, who);
  const r2 = await daftar(sc, who);
  ck(r1.json?.reg?.status === "Terdaftar" && r2.json?.dup === true && r2.json.reg.code === r1.json.reg.code, "duplicate registration returns the existing code (as before)");
  const r3 = await daftar(sc, person());
  ck(r3.status === 400 && r3.json?.error === "Maaf, kuota peserta sudah penuh.", "quota message unchanged", r3.text.slice(0, 100));
  ck(regs(sc).length === 1 && !regs(sc)[0].tix && !regs(sc)[0].qty, "no new fields stored on legacy registrations");
});

await run("whitelist-and-prerequisite", seed({ wl: { on: true, list: ["undangan@contoh.com", "081211112222"] }, pre: [{ id: PRE, name: "Kajian Pertama" }] }, {
  ["pjreg:" + PRE]: [
    { id: "r1", code: "AAAAAA", name: "Hadir", email: "undangan@contoh.com", wa: "", status: "Terdaftar", hadir: { utama: { at: "x" } } },
    { id: "r2", code: "BBBBBB", name: "Tidak hadir", email: "", wa: "081211112222", status: "Terdaftar" },
  ],
}), async (sc, ck) => {
  const p = await sc.call("GET", "/acara/" + TOK);
  ck(p.text.includes("Khusus peserta undangan") && p.text.includes("pernah hadir di: <b>Kajian Pertama</b>"), "public page explains the rules");
  const out = await daftar(sc, person({ email: "asing@contoh.com" }));
  ck(out.status === 403 && /daftar undangan/.test(out.json?.error), "not on the whitelist → 403", out.text.slice(0, 120));
  const noAtt = await daftar(sc, person({ wa: "+62 812-1111-2222" }));
  ck(noAtt.status === 403 && /pernah hadir di "Kajian Pertama"/.test(noAtt.json?.error), "whitelisted but never attended the prerequisite → 403", noAtt.text.slice(0, 140));
  const ok = await daftar(sc, person({ email: "UNDANGAN@contoh.com" }));
  ck(ok.status === 200 && ok.json?.reg?.status === "Terdaftar", "whitelisted and attended → registered", ok.text.slice(0, 120));
  ck(regs(sc).length === 1, "rejected attempts are not stored");
  ck(ext(sc) === 0, "no Google / Zoom request", ext(sc));
});

await run("manual-add-with-ticket", seed({ tix: [{ id: "tkumum", name: "Umum", quota: 0, open: true }] }), async (sc, ck) => {
  const r = await call(sc, ketua, "POST", `projects/${F.PID}/acara/peserta`, { name: "Tamu Panitia", tix: "tkumum", qty: "4" });
  ck(r.status === 200 && r.json.reg.tix === "tkumum" && r.json.reg.qty === 4, "lead adds a participant with ticket and quantity", r.text.slice(0, 140));
  const bad = await call(sc, ketua, "POST", `projects/${F.PID}/acara/peserta`, { name: "X", tix: "tidakada" });
  ck(bad.status === 400, "unknown ticket rejected", bad.status);
});

await run("landing-cache-cleared-when-published-event-saved", { ...seed(), ["proj:" + F.PID]: proj({}, { pub: true }), landing_cache_v3: JSON.stringify({ old: 1 }) }, async (sc, ck) => {
  const r = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, { banner: "https://example.org/b.jpg" });
  ck(r.status === 200 && sc.kv.json("landing_cache_v3") === null, "saving the event of a project shown on the landing page clears the landing cache");
});
await run("landing-cache-kept-for-internal-project", { ...seed(), landing_cache_v3: JSON.stringify({ old: 1 }) }, async (sc, ck) => {
  const r = await call(sc, ketua, "POST", `projects/${F.PID}/acara`, { kat: "Kajian" });
  ck(r.status === 200 && sc.kv.json("landing_cache_v3")?.old === 1, "internal project (not on the landing page): landing cache untouched");
});

// ---------------- Landing agenda data (pure helper evaluated from the artifact)
{
  const fs = await import("node:fs"), path = await import("node:path"), vm = await import("node:vm"), { fileURLToPath } = await import("node:url");
  const src = fs.readFileSync(path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".."), "dist", "worker.js"), "utf8");
  const fn = (name) => { const i = src.indexOf("function " + name + "("), j = src.indexOf("\nfunction ", i + 10); return src.slice(i, j); };
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fn("mc51Img") + "\n" + fn("mc52Landing") + "\nthis.L=mc52Landing;", ctx);
  const L = ctx.L;
  const drive = "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz012345/view";
  const a = L({ acara: { on: true, token: "tok123456789", banner: drive, spk: ["Pemateri Satu", "Pemateri Dua"] } });
  const b = L({ acara: { on: false, token: "tok123456789" } });
  const c = L({ acara: { on: true, token: "tok123456789", close: "2000-01-01T00:00" } });
  const d = L({});
  const at = src.indexOf("let ev0 = mc52Landing(p0);"), land = src.slice(at, at + 1400);
  const checks = [
    [a.daftar === "/acara/tok123456789" && a.banner === "https://drive.google.com/thumbnail?id=1AbCdEfGhIjKlMnOpQrStUvWxYz012345&sz=w1600" && a.pemateri === "Pemateri Satu, Pemateri Dua", "open event: registration link, Drive banner thumbnail and speakers", JSON.stringify(a)],
    [b.daftar === "" && c.daftar === "" && d.daftar === "" && d.banner === "" && d.pemateri === "", "closed, past-deadline or no event: no registration link", JSON.stringify([b, c, d])],
    [at > 0 && land.includes("pemateri: s0.speaker || ev0.pemateri") && land.includes("daftar: ev0.daftar") && land.includes("banner: ev0.banner") && land.includes('url: mcPjU(s0.pubUrl) || ""'), "landing agenda items carry daftar/banner; session link and speaker unchanged"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  landing-agenda-data  (${checks.length} checks)`);
  for (const [, label, info] of bad) console.log(`        ✗ ${label}${info ? " — " + info : ""}`);
}

// ---------------- Frontend (static checks on the decoded Fn asset)
{
  const zlib = await import("node:zlib"), fs = await import("node:fs"), path = await import("node:path"), { fileURLToPath } = await import("node:url");
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const src = fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8");
  const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  const app = m ? zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";
  const ui = (() => { const i = app.indexOf("/* ===== MCFITUR-52"), j = app.indexOf("/* ===== MCFITUR-51", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const pes = (() => { const i = app.indexOf("async function mcXPeserta("), j = app.indexOf("async function mcXScan(", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const count = (s, sub) => s.split(sub).length - 1;
  const checks = [
    [ui.length > 0, "MCFITUR-52 frontend block found (before the MCFITUR-51 block)"],
    [app.includes('["atur","⚙️","Pengaturan pendaftaran","Kuota, batas daftar, daftar tunggu"],["tiket","🎟️","Tiket & aturan"'), "Event menu has the Tiket & aturan tile after Pengaturan pendaftaran"],
    [pes.includes('else if(sub==="tiket")mc52Tix(box,t,a,A,can,go,st)') && pes.includes("tiket:mc52Cnt(A)"), "tile wired to the panel with a summary"],
    [pes.includes("${mc52Lbl(A,z)}") && pes.includes('"Tiket","Jumlah"') && pes.includes('name="qty" type="number"'), "participant list, CSV and manual add show ticket and quantity"],
    [count(ui, "await T(") === 2 && count(ui, 'T("projects")') === 1 && ui.includes('$.cache.get(key)'), "only one save call plus a 5-minute cached project list"],
    [!/setInterval|setTimeout|requestAnimationFrame|localStorage|addEventListener/.test(ui), "no timers, polling, browser storage or new event listeners in the new block"],
    [/\{v:"52",date:"12 Des 2026",items:\[/.test(app) && app.indexOf('{v:"52"') > app.indexOf('{v:"51"'), "\"Yang baru di dashboard\" shows the MCFITUR-52 notes (last entry)"],
    [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 52, "Pusat Kendali version label = MCFITUR-52 or later"],
    [app.includes("${i.daftar&&!i.live?`<a class=\"btn\"") && app.includes("href=\"${k(location.origin+i.daftar)}\">\\u{1F4DD} Daftar sekarang</a>"), "landing next-event card shows a Daftar sekarang button"],
    [app.includes("${o.daftar&&!o.live?`<a class=\"small\"") && app.includes("${i.banner?`<img src=\"${k(Z(i.banner))}\""), "landing agenda list shows a Daftar link; next-event card shows the banner"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label] of bad) console.log(`        ✗ ${label}`);
}

console.log(`\nMCFITUR-52: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
