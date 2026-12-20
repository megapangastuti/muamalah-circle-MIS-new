// MCFITUR-45 — offline tests for Struktur Komunitas [MC-U04], Lihat sebagai [MC-A08] and the landing team list.
// Requires a built artifact (node scripts/build.mjs). Reads dist/worker.js, decodes Fn and checks:
//   1. static contract checks (API calls, feature IDs/board headings, no new listeners or timers, update notes, version
//      label, landing volunteers shown generally);
//   2. behaviour of the real grouping helper mc45Group() with synthetic members and projects (per project, per
//      sub-division, multi-project volunteers, Divisi prefix fallback, name matching when emails are hidden, ordering).
// No network, no production data, no Notion/Google/Zoom. Run: node alat-uji/mcfitur45/test-struktur-per-proyek.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const src = fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8");
const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
const app = m ? zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";

let failures = 0, scenarios = 0;
const report = (id, checks) => {
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${checks.length} checks)`);
  for (const [, label, info] of bad) console.log(`        ✗ ${label}${info !== undefined ? " — " + info : ""}`);
};
const slice = (a, b) => { const i = app.indexOf(a), j = app.indexOf(b, i); return i >= 0 && j > i ? app.slice(i, j) : ""; };
const count = (s, sub) => s.split(sub).length - 1;
const helpers = slice("function mc45Css(){", "async function gl(a){");
const glSrc = slice("async function gl(a){", "function Zi(a,e){");
const noSrc = slice("async function No(){", 'const dt="mc_use";');

// ---- 1. static contract checks
report("frontend-static", [
  [app.length > 0 && helpers && glSrc && noSrc, "Fn decoded; helpers, gl() and No() found"],
  [count(app, "async function gl(a){") === 1 && count(app, "async function No(){") === 1 && count(app, "function mc45Group(") === 1, "gl(), No() and mc45Group() defined exactly once"],
  [app.includes('l==="struktur"?await Sr(n)') && app.includes('l==="lihat-sebagai"?await No()'), "routes #/struktur and #/lihat-sebagai unchanged"],
  [count(glSrc, "T(") === 2 && glSrc.includes('T("mc23/divs")') && glSrc.includes('T("anggota")') && glSrc.includes("mc45Projects()"), "Struktur: existing calls (mc23/divs, anggota) + cached project list only"],
  [count(noSrc, "T(") === 2 && noSrc.includes('T("members",{noViewAs:!0})') && noSrc.includes('T("projects",{noViewAs:!0})'), "Lihat sebagai: members + cached project list, both without view-as"],
  [/mc45Projects\(\)\{[^]*?Date\.now\(\)-i\.t<3e5[^]*?T\("projects"\)/.test(helpers), "project list cached in the browser for 5 minutes (per view-as identity)"],
  [!/setInterval|setTimeout|requestAnimationFrame|addEventListener/.test(helpers + glSrc + noSrc), "no timers, animation loops or new addEventListener registrations"],
  [noSrc.includes('if(!$.me.isSuper&&!$.me.realSuper)return x().innerHTML=W("Khusus Koordinator")'), "Lihat sebagai stays coordinator-only"],
  [noSrc.includes("rt(o.dataset.va)") && noSrc.includes('rt("")') && noSrc.includes("Sedang dilihat") && noSrc.includes(">Saya</span>"), "view-as buttons, back button and badges kept"],
  [noSrc.includes('<div class="card va-card" data-g45="${p}"><div class="card-h"><h3>'), "Lihat sebagai groups are va-card boards with a heading (A08.* IDs)"],
  [glSrc.includes('<div class="card org-div"><div class="card-h"><h3>') && glSrc.includes("Jobdesk divisi") && glSrc.includes('data-mid="') && glSrc.includes("Zi(e,e.members.find"), "Struktur division boards, Jobdesk, profile click kept (U04.* IDs)"],
  [(glSrc.includes("\\uFF0B Tambah anggota") || glSrc.includes("\uFF0B Tambah anggota")) && glSrc.includes("mc23StrukturBtn()") && glSrc.includes('wa("struktur")') && glSrc.includes("Anggota nonaktif") && glSrc.includes('a?.get("me")'), "Tambah anggota, Atur divisi, help button, inactive list and ?me=1 kept"],
  [/\{v:"45",date:"11 Des 2026",items:\[/.test(app) && app.indexOf('{v:"45"') > app.indexOf('{v:"44"'), "\"Yang baru di dashboard\" shows the MCFITUR-45 notes (after MCFITUR-44)"],
  // MCFITUR-46: later features bump the label again, so require MCFITUR-45 or newer (still fails if the bump is missing)
  [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 45, "Pusat Kendali version label = MCFITUR-45 or later"],
]);

// ---- compact layout (long lists stay short)
report("compact-layout", [
  [/function mc45More\(a,e\)/.test(helpers) && glSrc.includes("mc45More(m.people.map(s),6)") && glSrc.includes("mc45More(h.people.map(s),12)") && noSrc.includes("mc45More(") && !noSrc.includes("list-row"), "Struktur divisions show 6, project sub-divisions 12, Lihat sebagai groups 6, then \"+ N lainnya\""],
  [glSrc.includes('data-tab45="') && glSrc.includes('data-panel45="') && glSrc.includes("mc45Bind(x())"), "Struktur: one tab per project, one project panel visible at a time"],
  [noSrc.includes('data-chip45="') && noSrc.includes('data-g45="') && noSrc.includes('mc45Bind(c("#vax"))'), "Lihat sebagai: filter chips (Semua, Pengurus, per proyek)"],
  [/\.mc45-searching \.mc45-ppl>\.mc45-extra\{display:contents\}/.test(helpers) && /\.mc45-searching \.mc45-panel\{display:block\}|\.mc45-panel\.active,\.mc45-searching \.mc45-panel\{display:block\}/.test(helpers), "searching reveals hidden extras and every project panel"],
]);
const dom = { cls: (set) => ({ classList: { _s: new Set(set), toggle(c, on) { const v = on === undefined ? !this._s.has(c) : !!on; v ? this._s.add(c) : this._s.delete(c); return v; }, contains(c) { return this._s.has(c); } } }) };
const ctx2 = { M: () => [], c: () => null, La: (p) => `<i>${p.name}</i>`, document: {}, $: { cache: new Map() } };
vm.createContext(ctx2);
vm.runInContext(helpers + "\nthis.mc45More=mc45More;this.mc45Stack=mc45Stack;this.mc45Bind=mc45Bind;", ctx2);
const items = Array.from({ length: 9 }, (_, i) => `<b>${i}</b>`);
const more = ctx2.mc45More(items, 6), few = ctx2.mc45More(items.slice(0, 4), 6);
const stack = ctx2.mc45Stack(Array.from({ length: 7 }, (_, i) => ({ name: "N" + i })));
// mc45Bind with a fake button
const grid = dom.cls([]), btn = { dataset: { more45: "3" }, previousElementSibling: grid, textContent: "" };
ctx2.M = (sel) => (sel === "[data-more45]" ? [btn] : []);
ctx2.mc45Bind({});
btn.onclick(); const opened = grid.classList.contains("open") && /lebih sedikit/.test(btn.textContent);
btn.onclick(); const closed = !grid.classList.contains("open") && /3 lainnya/.test(btn.textContent);
report("compact-behaviour", [
  [(more.match(/<b>/g) || []).length === 9 && more.indexOf('<div class="mc45-extra">') > more.indexOf("<b>5</b>") && more.indexOf('<div class="mc45-extra">') < more.indexOf("<b>6</b>"), "first 6 visible, the rest inside the collapsible extra"],
  [/data-more45="3"/.test(more) && /3 lainnya/.test(more), "button shows how many are hidden"],
  [!few.includes("mc45-extra") && !few.includes("data-more45"), "no button when the group is short"],
  [(stack.match(/<i>/g) || []).length === 5 && stack.includes("<em>+2</em>"), "avatar stack shows 5 photos and +N"],
  [opened && closed, "\"+ N lainnya\" expands and collapses again"],
]);

// ---- landing team: volunteers shown generally
const teamBoundary = "async function mc26Team(";
const projectBoundary = "async function mc26Proj(";
const teamStart = src.indexOf(teamBoundary);
const projectStart = src.indexOf(projectBoundary);
if (src.split(teamBoundary).length !== 2 || src.split(projectBoundary).length !== 2 || projectStart <= teamStart) {
  throw new Error("Expected one ordered pair of landing team and project function boundaries");
}
const lp = src.slice(teamStart, projectStart);
report("landing-team", [
  [lp.includes('j: mc26Lv(m.level) === 5 ? "Volunteer" :') && lp.includes('mc26Lv(m.level) === 5 ? "Volunteer" : String(m.divisi'), "volunteer jabatan and division replaced by \"Volunteer\""],
  [lp.includes('p: /^https:\\/\\//.test(P[m.id]') && lp.includes("n: String(m.name).trim().slice(0, 80)"), "name and photo unchanged"],
  [lp.includes('j: mc26Lv(m.level) === 5 ? "Volunteer" : String(m.jabatan || m.level || "").slice(0, 80)'), "pengurus keep their jabatan"],
]);

// ---- 2. behaviour of mc45Group()
const ctx = { $: { cache: new Map() }, M: () => [], c: () => null, T: async () => ({}), document: {}, sessionStorage: { getItem: () => "" } };
vm.createContext(ctx);
vm.runInContext(helpers + "\nthis.mc45Group=mc45Group;this.mc45Split=mc45Split;", ctx);
const P = (name, status, ...members) => ({ name, status, members: members.map(([email, nm]) => ({ email: (email || "").toLowerCase(), name: (nm || "").toLowerCase() })) });
const V = (name, email, divisi = "Volunteer") => ({ name, email, divisi, level: "Volunteer" });
const vols = [
  V("Ani", "ani@x.test", "Muamalah Circle Ramadhan Series › Host Event"),
  V("Budi", "budi@x.test", "Muamalah Circle Ramadhan Series › Admin"),
  V("Citra", "citra@x.test"),
  V("Dodi", "dodi@x.test", "Muamalah Circle Ramadhan Series › Sie Acara"),
  V("Eka", "eka@x.test"),
];
const projects = { all: true, items: [
  P("MC Talk", "Berjalan", ["citra@x.test", "Citra"], ["ani@x.test", "Ani"], ["pic@x.test", "Pengurus"]),
  P("Muamalah Circle Ramadhan Series", "Selesai", ["ani@x.test", "Ani"], ["budi@x.test", "Budi"]),
] };
const g = ctx.mc45Group(vols, projects);
const byName = (n) => g.projects.find((p) => p.name === n);
const rs = byName("Muamalah Circle Ramadhan Series"), talk = byName("MC Talk");
const subNames = (p) => p ? p.subs.map((s) => s.name) : [];
const people = (p, sub) => (p?.subs.find((s) => s.name === sub)?.people || []).map((x) => x.name);
report("group-per-project", [
  [g.projects.map((p) => p.name).join("|") === "MC Talk|Muamalah Circle Ramadhan Series", "active projects first, finished after", g.projects.map((p) => p.name).join("|")],
  [subNames(rs).join("|") === "Admin|Host Event|Sie Acara", "Ramadhan Series split per sub-division from Divisi (alphabetical)", subNames(rs).join("|")],
  [people(rs, "Sie Acara").join() === "Dodi", "Divisi prefix places a volunteer who is not a project member into the matching project"],
  [people(talk, "Volunteer").join() === "Ani,Citra", "MC Talk members without a matching sub-division are grouped as Volunteer (sorted by name)", people(talk, "Volunteer").join()],
  [people(rs, "Host Event").join() === "Ani" && people(talk, "Volunteer").includes("Ani"), "a volunteer in two projects appears in both"],
  [!JSON.stringify(g).includes("Pengurus"), "only volunteers are listed (project pengurus ignored)"],
  [g.rest.map((x) => x.name).join() === "Eka", "volunteers without a project are returned separately", g.rest.map((x) => x.name).join()],
  [rs.count === 3 && talk.count === 2, "volunteer count per project counts each person once", `${rs.count}/${talk.count}`],
]);

const hidden = vols.map((v) => ({ ...v, email: undefined }));
const g2 = ctx.mc45Group(hidden, projects);
const g3 = ctx.mc45Group(vols, { items: [], all: false, failed: true });
report("fallbacks", [
  [people(g2.projects.find((p) => p.name === "MC Talk"), "Volunteer").join() === "Ani,Citra", "matching by name when emails are hidden (PIC/Staff view)"],
  [g3.projects.length === 1 && g3.projects[0].name === "Muamalah Circle Ramadhan Series" && subNames(g3.projects[0]).join("|") === "Admin|Host Event|Sie Acara", "project list unavailable: grouping falls back to the Divisi prefix", JSON.stringify(g3.projects.map((p) => p.name))],
  [g3.rest.map((x) => x.name).join() === "Citra,Eka", "project list unavailable: volunteers without a Divisi prefix stay in the rest group"],
  [JSON.stringify(ctx.mc45Split("A › B")) === '{"project":"A","sub":"B"}' && JSON.stringify(ctx.mc45Split("Volunteer")) === '{"project":"","sub":""}', "Divisi split on ›"],
  [ctx.mc45Group([], projects).projects.length === 0, "projects without volunteers are not shown"],
]);

console.log(`\nMCFITUR-45: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
