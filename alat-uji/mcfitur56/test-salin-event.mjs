// MCFITUR-56 — offline tests: "Salin dari event lain" (copy an event's details/settings from another project).
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push.
// Run: node alat-uji/mcfitur56/test-salin-event.mjs
import { F, loadArtifact, scenario, warmup } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const ketua = F.user(1), vol = F.user(2), outsider = F.user(7);
const people = [ketua, vol, outsider];
const SRC = "pjsumber00001", PRE = "pjprasyarat001", OTHER = "pjlainbukan001", EMPTY = "pjkosong00001", SRCTOK = "srctok56abcdefg";
const SRC_ACARA = {
  on: true, token: SRCTOK, title: "Kajian Muamalah #1", tagline: "Fikih jual beli", kat: "Kajian", spk: ["Ustadz A", "Ustadz B"],
  desc: "Deskripsi <b>lama</b>", place: "Masjid Raya", maps: "https://maps.app.goo.gl/abc123", prov: "Jawa Barat", kota: "Bandung",
  banner: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz012345/view", cover: "https://example.org/cover.jpg",
  quota: 50, waitlist: true, checkin: true, walkin: false, askGender: true, askCity: false, feedback: true, showDocs: false,
  wa: "081234567890", close: "2026-12-01T20:00",
  tix: [{ id: "tksrc1", name: "Ikhwan", desc: "Laki-laki", quota: 25, open: true }, { id: "tksrc2", name: "Akhwat", desc: "", quota: 25, open: false }],
  order: { self: false, max: 3, perAcc: 2 },
  pre: [{ id: PRE, name: "Kajian Pengantar" }],
  wl: { on: true, list: ["undangan@contoh.com", "081200000001"] },
};
const member = (u, role = "Anggota") => ({ email: u.email, name: u.name, role });
const srcProj = (extra = {}) => ({
  id: SRC, name: "Kajian Lama", owner: ketua.email, status: "Selesai", members: [member(ketua, "Ketua"), member(vol)],
  live: [{ id: "lv1", title: "Sesi 1", date: "2026-11-20T19:30", status: "Selesai" }], tasks: [], chat: [], acara: SRC_ACARA, ...extra,
});
const seed = (target = {}, more = {}) => ({
  ["proj:" + F.PID]: F.project([ketua, vol], { name: "Kajian Baru", ...target }),
  ["proj:" + SRC]: srcProj(),
  ["proj:" + PRE]: { id: PRE, name: "Kajian Pengantar", members: [member(ketua, "Ketua")], acara: { title: "Kajian Pengantar", token: "pretok5612345" }, tasks: [], chat: [] },
  ["proj:" + OTHER]: { id: OTHER, name: "Proyek Orang Lain", members: [member(outsider, "Ketua")], acara: { title: "Event Orang Lain", token: "othtok5612345" }, tasks: [], chat: [] },
  ["proj:" + EMPTY]: { id: EMPTY, name: "Proyek Tanpa Event", members: [member(ketua, "Ketua")], tasks: [], chat: [] },
  ["pjreg:" + SRC]: [{ id: "r1", code: "AAAAAA", name: "Peserta Lama", status: "Terdaftar", tix: "tksrc1", hadir: { lv1: "2026-11-20T19:40" } }],
  ["pjulas:" + SRC]: [{ name: "Peserta Lama", rating: 5, text: "Bagus" }],
  ["acara:" + SRCTOK]: JSON.stringify(SRC),
  projidx: [F.PID, SRC, PRE, OTHER, EMPTY],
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
const target = (sc) => sc.kv.json("proj:" + F.PID);
const cfg = (sc) => target(sc).acara || {};
const copy = (sc, who, b) => call(sc, who, "POST", `projects/${F.PID}/acara`, b);

await run("copy-default-parts", seed(), async (sc, ck) => {
  const srcBefore = JSON.stringify(sc.kv.json("proj:" + SRC)), regsBefore = JSON.stringify(sc.kv.json("pjreg:" + SRC));
  const r = await copy(sc, ketua, { copyFrom: SRC });
  const A = cfg(sc);
  ck(r.status === 200 && r.json?.ok, "copy accepted", r.status + " " + r.text.slice(0, 160));
  for (const k of ["title", "tagline", "kat", "desc", "place", "maps", "prov", "kota", "cover"]) ck(A[k] === SRC_ACARA[k], "detail copied: " + k, JSON.stringify(A[k]));
  ck(JSON.stringify(A.spk) === JSON.stringify(SRC_ACARA.spk) && A.banner === SRC_ACARA.banner, "speakers and banner copied");
  for (const k of ["quota", "waitlist", "checkin", "walkin", "askGender", "askCity", "feedback", "showDocs", "wa"]) ck(A[k] === SRC_ACARA[k], "registration setting copied: " + k, JSON.stringify(A[k]));
  ck(A.tix?.length === 2 && A.tix.map((z) => z.name).join() === "Ikhwan,Akhwat" && A.tix[0].quota === 25 && A.tix[0].desc === "Laki-laki" && A.tix[1].open === false, "ticket types copied (name, description, quota, open)", JSON.stringify(A.tix));
  ck(A.tix.every((z) => !["tksrc1", "tksrc2"].includes(z.id) && /^[a-z0-9]{6}$/.test(z.id)), "copied tickets get new ids", JSON.stringify(A.tix.map((z) => z.id)));
  ck(JSON.stringify(A.order) === JSON.stringify(SRC_ACARA.order), "order limits copied");
  ck(!A.pre && !A.wl, "prerequisites and whitelist NOT copied by default", JSON.stringify([A.pre, A.wl]));
  ck(A.on === false, "copied event is a draft (registration closed)");
  ck(!A.close, "registration deadline NOT copied", A.close);
  ck(A.token && A.token !== SRCTOK && sc.kv.json("acara:" + A.token) === F.PID, "a new registration link is created for the target project", A.token);
  ck(!(sc.kv.json("pjreg:" + F.PID) || []).length && !(sc.kv.json("pjulas:" + F.PID) || []).length, "participants and reviews NOT copied");
  ck(!(target(sc).live || []).length, "sessions NOT copied");
  ck(JSON.stringify(sc.kv.json("proj:" + SRC)) === srcBefore && JSON.stringify(sc.kv.json("pjreg:" + SRC)) === regsBefore && sc.kv.json("acara:" + SRCTOK) === SRC, "source project, participants and link unchanged");
  ck(ext(sc) === 0, "no Google / Zoom request", ext(sc));
  const pub = await sc.call("GET", "/acara/" + A.token);
  ck(pub.status === 200 && pub.text.includes("Kajian Muamalah #1") && pub.text.includes("Pendaftaran ditutup"), "public page of the copy shows the copied title as closed");
});

await run("copy-chosen-parts", seed(), async (sc, ck) => {
  const r = await copy(sc, ketua, { copyFrom: SRC, copy: ["pre", "wl", "bogus"] });
  const A = cfg(sc);
  ck(r.status === 200, "copy with chosen parts accepted", r.status + " " + r.text.slice(0, 160));
  ck(A.pre?.length === 1 && A.pre[0].id === PRE && A.pre[0].name === "Kajian Pengantar", "prerequisite copied when chosen", JSON.stringify(A.pre));
  ck(A.wl?.on === true && JSON.stringify(A.wl.list) === JSON.stringify(SRC_ACARA.wl.list), "whitelist copied when chosen", JSON.stringify(A.wl));
  ck(!A.title && !A.tix && !A.quota, "unchosen parts (detail, registration, tickets) not copied", JSON.stringify([A.title, A.tix, A.quota]));
  const r2 = await copy(sc, ketua, { copyFrom: SRC, copy: ["detail"] });
  ck(r2.status === 200 && cfg(sc).title === SRC_ACARA.title && cfg(sc).wl?.on === true, "a later copy of other parts keeps earlier values of unchosen parts");
});

await run("draft-overwrite-and-guards", seed({ acara: { on: true, token: "tgttok56abcdefg", title: "Judul Lama", quota: 5 } }, { ["acara:tgttok56abcdefg"]: JSON.stringify(F.PID) }), async (sc, ck) => {
  const bad = [
    [{ copyFrom: F.PID }, 400, "own project as source"],
    [{ copyFrom: "Bukan-ID!" }, 400, "invalid source id"],
    [{ copyFrom: "pjtidakada0001" }, 400, "unknown source project"],
    [{ copyFrom: EMPTY }, 400, "source without an event"],
    [{ copyFrom: OTHER }, 403, "source project the user does not manage"],
    [{ copyFrom: SRC, copy: [] }, 400, "nothing chosen"],
  ];
  for (const [b, st, label] of bad) {
    const x = await copy(sc, ketua, b);
    ck(x.status === st, "rejected: " + label, x.status + " " + x.text.slice(0, 120));
  }
  ck(cfg(sc).title === "Judul Lama" && cfg(sc).on === true, "rejected copies leave the event unchanged");
  const v = await copy(sc, vol, { copyFrom: SRC });
  ck(v.status === 403 && cfg(sc).title === "Judul Lama", "plain member of the target cannot copy", v.status);
  const ok = await copy(sc, ketua, { copyFrom: SRC });
  ck(ok.status === 200 && cfg(sc).title === SRC_ACARA.title && cfg(sc).quota === 50, "existing event without participants is overwritten", ok.text.slice(0, 120));
  ck(cfg(sc).on === false && cfg(sc).token === "tgttok56abcdefg", "published target goes back to draft and keeps its own link");
  const withRegs = await (async () => {
    sc.kv.put("pjreg:" + F.PID, JSON.stringify([{ id: "x1", code: "BBBBBB", name: "Peserta Baru", status: "Batal" }]));
    return copy(sc, ketua, { copyFrom: SRC, copy: ["wl"] });
  })();
  ck(withRegs.status === 400 && /sudah punya peserta/.test(withRegs.json?.error || "") && !cfg(sc).wl, "target with participants (even cancelled) is refused", withRegs.text.slice(0, 140));
});

await run("member-access-rules", seed({ access: { [vol.email]: ["peserta"] } }), async (sc, ck) => {
  const noSrc = await copy(sc, vol, { copyFrom: SRC });
  ck(noSrc.status === 403 && !cfg(sc).title, "member with Kelola peserta on the target but not on the source is refused", noSrc.status + " " + noSrc.text.slice(0, 120));
  const p = sc.kv.json("proj:" + SRC);
  sc.kv.put("proj:" + SRC, JSON.stringify({ ...p, access: { [vol.email]: ["peserta"] } }));
  const ok = await copy(sc, vol, { copyFrom: SRC });
  ck(ok.status === 200 && cfg(sc).title === SRC_ACARA.title, "member with Kelola peserta on both projects can copy", ok.status + " " + ok.text.slice(0, 120));
  const q = sc.kv.json("proj:" + SRC);
  sc.kv.put("proj:" + SRC, JSON.stringify({ ...q, members: [member(ketua, "Ketua")], accessAll: ["peserta"] }));
  sc.kv.put("proj:" + F.PID, JSON.stringify({ ...target(sc), acara: {} }));
  const out = await copy(sc, vol, { copyFrom: SRC });
  ck(out.status === 403, "access granted to all members does not cover a non-member of the source", out.status);
});

// ---------------- Frontend (static checks on the decoded Fn asset)
{
  const zlib = await import("node:zlib"), fs = await import("node:fs"), path = await import("node:path"), { fileURLToPath } = await import("node:url");
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const src = fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8");
  const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  const app = m ? zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";
  const ui = (() => { const i = app.indexOf("/* ===== MCFITUR-56"), j = app.indexOf("/* ===== MCFITUR-52", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const pes = (() => { const i = app.indexOf("async function mcXPeserta("), j = app.indexOf("async function mcXScan(", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const count = (s, sub) => s.split(sub).length - 1;
  const last = (() => { const i = app.lastIndexOf("{v:\""); return app.slice(i, i + 12); })();
  const checks = [
    [ui.length > 0, "MCFITUR-56 frontend block found (before the MCFITUR-52 block)"],
    [pes.includes('(can&&!d.regs.length?mc56Btn():"")') && pes.includes("cb56.onclick=()=>mc56Open(t,a,A,go)"), "button shown on the Event home only to managers of a project without participants"],
    [count(ui, "await T(") === 1 && ui.includes("copyFrom:src,copy") && ui.includes("mc52Projects()"), "one save call; project list reuses the cached MCFITUR-52 list"],
    [ui.includes('["pre",') && /\["pre","[^"]*",0\]/.test(ui) && /\["wl","[^"]*",0\]/.test(ui) && /\["detail","[^"]*",1\]/.test(ui), "prerequisites and whitelist unchecked by default; detail checked"],
    [!/setInterval|setTimeout|requestAnimationFrame|localStorage|addEventListener/.test(ui), "no timers, polling, browser storage or new event listeners in the new block"],
    [last.startsWith('{v:"56"'), "\"Yang baru di dashboard\" shows the MCFITUR-56 notes (last entry)", last],
    [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 56, "Pusat Kendali version label = MCFITUR-56 or later"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label, info] of bad) console.log(`        ✗ ${label}${info ? " — " + info : ""}`);
}

console.log(`\nMCFITUR-56: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
