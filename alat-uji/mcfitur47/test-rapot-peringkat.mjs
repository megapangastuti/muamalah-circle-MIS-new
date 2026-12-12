// MCFITUR-47 revision 5 — Rapot & Apresiasi [MC-U05] (owner decision 11 Dec 2026):
//   - only Koordinator keeps the "Rapot & Apresiasi" menu and the detailed rapot (task counts, on-time, check-ins,
//     point breakdown);
//   - everyone else (PIC, Staff, Volunteer, Pembina) sees ranking only, from the Beranda leaderboard card
//     ("Lihat peringkat" -> #/leaderboard): rank, name, level/divisi, points, award winners' names, own certificate.
//   - the server enforces it: GET leaderboard returns slim rows to non-Koordinator accounts.
// Requires a built artifact (node scripts/build.mjs). MCFITUR-33/34 mocks only: no production, no real Notion,
// Google, Zoom, email or push. Run: node alat-uji/mcfitur47/test-rapot-peringkat.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import { F, loadArtifact, artifactPath, scenario, warmup, members, projSeed } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);
const src = fs.readFileSync(artifactPath(), "utf8");
const fm = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
const app = fm ? zlib.gunzipSync(Buffer.from(fm[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";

const staff = F.user(1, "Staff", "Media"), vol = F.user(2), pic = F.user(3, "PIC", "Media"), other = F.user(4),
  pembina = F.user(5, "Pembina", "Pembina"), koor = F.user(6, "Koordinator", "Koordinator");
const people = [staff, vol, pic, other, pembina, koor, ...members(1)];
const day = (n) => new Date(Date.now() + 7 * 36e5 - n * 864e5).toISOString().slice(0, 10);
const DETAIL = ["parts", "done", "assigned", "onTimeRate", "late", "overdue", "checkins", "checkouts", "consistency", "avgProgress", "taskScore", "activityScore", "divs"];

let failures = 0, scenarios = 0;
const report = (id, checks) => {
  scenarios++;
  const bad = checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info !== undefined ? " — " + c.info : ""}`);
};
const run = async (id, body) => report(id, (await scenario(id, people, projSeed(people), body, { mod })).checks);
const openAll = (sc) => sc.kv.store.set("access_cfg", JSON.stringify({ ver: 38, hide: { PIC: [], Staff: [], Volunteer: [] } }));
const seedCheckins = (sc) => {
  const d = day(0);
  sc.kv.store.set("ci:" + d, JSON.stringify([staff, vol, pic].map((u) => ({
    id: "p-" + u.email, email: u.email, name: u.name, level: u.level, tin: "08:00", tout: "20:00", lateIn: false, lateOut: false,
  }))));
  return d.slice(0, 7);
};
const lb = async (sc, who, m) => sc.call("GET", "/api/leaderboard?m=" + m, { cookie: await sc.as(who) });

// ---- 1. server: Koordinator keeps the full rapot (contract unchanged)
await run("server-koordinator-full", async (sc, ck) => {
  openAll(sc);
  const m = seedCheckins(sc), r = await lb(sc, koor, m), row = (r.json?.rows || []).find((x) => x.email === staff.email);
  ck(r.status === 200 && !r.json.slim, "Koordinator: 200, full response", r.status);
  ck(!!row && row.parts && typeof row.done === "number" && "checkins" in row && "onTimeRate" in row, "Koordinator rows keep detail fields");
  ck(typeof r.json.totals?.tasks === "number" && typeof r.json.totals?.done === "number", "Koordinator totals keep tasks/done");
});

// ---- 2. server: non-Koordinator accounts get ranking only
for (const [name, who] of [["staff", staff], ["volunteer", vol], ["pic", pic]]) {
  await run("server-slim-" + name, async (sc, ck) => {
    openAll(sc);
    const m = seedCheckins(sc), r = await lb(sc, who, m), rows = r.json?.rows || [];
    ck(r.status === 200 && r.json.slim === true, "200 and slim response", r.status);
    ck(rows.length > 1 && rows.every((x) => typeof x.rank === "number" && typeof x.score === "number" && x.name), "every row has rank, name, score");
    ck(rows.every((x) => DETAIL.every((f) => !(f in x))), "no task/check-in detail in any row", JSON.stringify(rows[0]));
    const mine = rows.filter((x) => x.me);
    ck(mine.length === 1 && mine[0].email === who.email, "own row is flagged and keeps own email");
    ck(rows.filter((x) => !x.me).every((x) => !("email" in x)), "other people's emails are not sent");
    ck(Object.values(r.json.awards || {}).filter(Boolean).every((a) => a.me || DETAIL.every((f) => !(f in a)) && !("email" in a)), "awards of others: name/level/divisi/score only");
    ck(Object.values(r.json.perDiv || {}).every((p) => !("done" in p.best) && !("onTimeRate" in p.best)), "perDiv best: no task detail");
    ck(JSON.stringify(Object.keys(r.json.totals || {})) === '["people"]', "totals: people only", JSON.stringify(r.json.totals));
    ck(r.json.rule && r.json.label && "coordinator" in r.json, "label, rule and coordinator kept (certificate)");
  });
}
await run("server-slim-own-award-keeps-certificate-data", async (sc, ck) => {
  openAll(sc);
  const m = seedCheckins(sc), full = await lb(sc, koor, m), top = full.json?.awards?.overall;
  ck(!!top, "an overall winner exists in the fixture");
  const winner = people.find((p) => p.email === top?.email) || staff;
  const r = await lb(sc, winner, m), a = r.json?.awards?.overall;
  ck(a?.me === true && a.email === winner.email && "done" in a, "the winner's own award keeps its detail for the certificate", JSON.stringify(a));
});
await run("server-access-switch-unchanged", async (sc, ck) => {
  // No access_cfg: the default still hides the leaderboard for PIC/Staff/Volunteer (switch behaviour unchanged).
  const m = seedCheckins(sc), r = await lb(sc, staff, m);
  ck(r.status === 403, "switch off: Staff still denied", r.status);
  const k = await lb(sc, koor, m);
  ck(k.status === 200, "Koordinator always allowed", k.status);
});

// ---- 3. frontend static contract
const rank = (() => { const i = app.indexOf("async function mcLBRank("), j = app.indexOf('window.addEventListener("hashchange",F)', i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
const C = (ok, label, info) => ({ ok: !!ok, label, info });
report("frontend-static", [
  C(app.length > 0 && rank.length > 0, "Fn decoded; mcLBRank found"),
  C(["mcLBFull", "mcLBBtn", "mcLBRank"].every((f) => app.split(`function ${f}(`).length - 1 === 1), "helpers defined exactly once"),
  C(app.includes('function mcLBFull(){return!!$.me&&$.me.letter==="K"}'), "full rapot = Koordinator only"),
  C(app.includes('mcLBFull()&&t.push({g:"Utama",href:"#/leaderboard"') && !app.includes(',t.push({g:"Utama",href:"#/leaderboard"'), "staff/PIC/Pembina sidebar: menu only for Koordinator"),
  C(app.includes('...(mcLBFull()&&mcLBOn()&&!gi("leaderboard")?[{g:a,href:"#/leaderboard"'), "volunteer sidebar: no Rapot & Apresiasi menu"),
  C(app.includes('async function Po(a){if(!mcLBFull())return mcLBRank(a);'), "#/leaderboard renders the ranking-only page for non-Koordinator"),
  C(!app.includes('<span class="lbh-full">Rapot lengkap</span><span class="lbh-short">Rapot</span></a>') && app.split("${mcLBBtn()}").length - 1 === 2, "both Beranda leaderboard cards use the role-aware button"),
  C(app.includes("async function mcLBV(){if(!mcLBOn())return;") && app.includes("const t=c(\"#home-stats\")||c(\".page-head\")||x().firstElementChild;if(!t||!mcLBOn())return;"), "Beranda/Dashboard cards still shown when the switch is on"),
  C(!/Tugas selesai|Tepat waktu|Terlambat|Lewat deadline|Hari lapor|Konsistensi|lb-det|\.parts|ot\(/.test(rank), "ranking page shows no task/check-in detail"),
  C(rank.includes("<th>#</th><th>Nama</th><th>Poin</th>") && rank.includes("Posisi Anda: #${m.rank}"), "ranking table (#, Nama, Poin) and own position"),
  C(rank.includes('Sertifikat saya') && rank.includes('a.get("cert")') && !rank.includes("lbwa") && !rank.includes("lbann"), "own certificate kept; WA/announce buttons only on the Koordinator page"),
  C(!/setInterval|setTimeout|requestAnimationFrame|addEventListener/.test(rank), "no timers or new listeners"),
  C(/\{v:"47c",date:"11 Des 2026",items:\[[^]*?Lihat peringkat/.test(app), "\"Yang baru\" popup announces the change"),
]);

console.log(`\n${scenarios - failures}/${scenarios} scenarios PASS`);
process.exit(failures ? 1 : 0);
