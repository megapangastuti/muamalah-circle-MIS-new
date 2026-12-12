// MCFITUR-47 — offline tests for:
//   - Lembar Kerja Relawan [MC-R02] (#/v/kerja), which uses the components of Lembar Kerja Saya [MC-U02] (#/kerja);
//   - check-in/check-out only on Beranda/Dashboard (no check-in card in either Lembar Kerja);
//   - "+ Tambah tugas" to To Do divisi, projects (menu Proyek) and volunteer projects (Task Board);
//   - Laporan Relawan [MC-R05] (#/v/laporan): own check-in history + automatic monthly recap; weekly form hidden;
//   - server: GET checkin/mine (own records only, read-only) and completedAt in mc25/mine.
// Requires a built artifact (node scripts/build.mjs). Reads dist/worker.js and src/legacy, decodes Fn, runs the real
// mc47 functions with stubbed helpers. No network, no production data, no Notion/Google/Zoom.
// Run: node alat-uji/mcfitur47/test-lembar-kerja-relawan.mjs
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
const block = slice("/* ===== MCFITUR-47:", 'window.addEventListener("hashchange",F),fd()})();');
const atSrc = slice("async function At(){", "const zi=()=>");
const arSrc = slice("function Ar(a,e,i,t){", "const n={struktur:");

// ---- 1. static contract checks (frontend)
report("frontend-static", [
  [app.length > 0 && block.length > 0 && atSrc.length > 0 && arSrc.length > 0, "Fn decoded; MCFITUR-47 block, At() and Ar() found"],
  [["mc47VolKerja", "mc47Add", "mc47Form", "mc47Ci", "mc47Laporan", "mc47Rep", "mc47Arsip", "mc47Projects"].every((f) => count(app, `function ${f}(`) === 1), "mc47 functions defined exactly once"],
  [app.includes('if(a==="kerja")return mc47VolKerja(n,mc47m,e);') && !app.includes('if(a==="kerja"){const m={f:"aktif"}'), "#/v/kerja renders mc47VolKerja (old status-tab list removed)"],
  [app.includes('$.me.letter==="V"&&l==="kerja"?location.replace("#/v/kerja"+(i?"?"+i:"")):') && app.includes('l==="kerja"?await kd()'), "volunteers opening #/kerja go to #/v/kerja; staff route unchanged"],
  [!atSrc.includes("ci-card") && !/\bFa\(\)/.test(atSrc) && !block.includes("ci-card") && !/\bFa\(\)/.test(block), "no check-in card in either Lembar Kerja"],
  [count(app, 'id="ci-card"') >= 1 && app.includes('el.id="ci-card"'), "check-in card still exists on Beranda/Dashboard"],
  [atSrc.includes('a.get("checkin")&&mc47Ci()') && block.includes('p.get("checkin")&&mc47Ci()') && block.includes('ga("out",m):ga("in")'), "?checkin=1 links still open the check-in/check-out form"],
  [atSrc.includes('Ba(c("#mw"),mc26Merge(i),i.statusOptions,{showDivision:!0,onChange:()=>At()})') && block.includes('Ba(c("#mw"),mc26Merge(i),i.statusOptions,{showDivision:!0,onChange:again})'), "both pages use the same task board (Ba) and settings"],
  [block.includes("mcUnasg(i)") && block.includes("mc25Kerja()") && block.includes('wa("kerja")'), "volunteer page: unassigned list, project tasks, help"],
  [atSrc.includes("mc47Add({onDone:()=>At()})") && !app.includes("async function cl(){"), "staff Tambah tugas uses the shared chooser (old division-only chooser removed)"],
  [!block.includes("Laporan mingguan</a>") && !app.includes("Isi laporan minggu ini") && !app.includes('id="vrep33"') && !app.includes('as={kerja:'), "weekly report form, buttons and Lembar Kerja hint removed"],
  [block.includes('<select name="fase">') && block.includes('"Sebelum Acara","Hari H","Setelah Acara"') && block.includes('"Inisiasi","Perencanaan","Pelaksanaan","Monitoring","Penutupan"') && !block.includes('<input name="fase"'), "project task form: Fase is a dropdown with the project page phases"],
  [count(app, "function mcPjByMe(") === 1 && app.includes("del=x=>t.canEdit||mcPjByMe(t,x)?") && app.includes("${ed&&(t.canEdit||mcPjByMe(t,x))?") && app.includes('${t.canDelete?`<button type="button" class="btn btn-sm" data-mc25x=') && app.includes('M("[data-mc25x]",w).forEach(b=>b.onclick=async()=>{if(!await ca("Hapus tugas proyek ini?"))return;'), "Hapus button for creators on project cards/detail and in Lembar Kerja (with confirmation)"],
  [arSrc.startsWith('function Ar(a,e,i,t){if(a==="laporan")return mc47Laporan(e);if(!e.isManager)'), "Laporan Relawan uses mc47Laporan; Kelola branch kept"],
  [!/setInterval|setTimeout|requestAnimationFrame|addEventListener/.test(block), "no timers, animation loops or new addEventListener registrations"],
  [/\{v:"47b",date:"11 Des 2026",items:\[[^]*?rekap bulanan otomatis/.test(app) && app.indexOf('{v:"47b"') > app.indexOf('{v:"46"'), "\"Yang baru di dashboard\" shows the MCFITUR-47 notes"],
  [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 47, "Pusat Kendali version label = MCFITUR-47 or later"],
]);

// ---- 2. server source checks
const ms = fs.readFileSync(path.join(ROOT, "src", "legacy", "22-legacy-ms.js"), "utf8");
const mineSrc = ms.slice(ms.indexOf('if (l === "mine" && _ === "GET") {'), ms.indexOf('if (l === "today" && _ === "GET") {'));
const helpers = fs.readFileSync(path.join(ROOT, "src", "legacy", "15-mcpj-project-helpers.js"), "utf8");
const os = fs.readFileSync(path.join(ROOT, "src", "legacy", "18-legacy-os.js"), "utf8");
const mc25 = fs.readFileSync(path.join(ROOT, "src", "legacy", "24-mc23-mc27-sections.js"), "utf8");
report("server-static", [
  [mineSrc.length > 0 && ms.indexOf('if (m === "checkin") {') < ms.indexOf('if (l === "mine" && _ === "GET") {'), "GET checkin/mine lives inside the checkin route (same B-level denial)"],
  [mineSrc.includes("O.email === t.email") && !/searchParams\.get\("(email|user)"\)/.test(mineSrc), "only the signed-in account's own records; no email parameter"],
  [!/\bU\(|createPage|updatePage|\.put\(|\.delete\(/.test(mineSrc), "read-only (no KV or Notion writes)"],
  [/dd > today\) break/.test(mineSrc) && /z <= 31/.test(mineSrc), "at most one KV read per elapsed day (≤ 31)"],
  [src.includes('if (l === "mine" && _ === "GET") {'), "endpoint present in the built artifact"],
  [mc25.includes('completedAt: t.completedAt || ""'), "mc25/mine returns completedAt for the monthly recap"],
  [os.includes("byEmail: re(t.email),") && /mcPjCan\(c, t, r, "tugas"\) \|\|\s*\/\/ MCFITUR-47[^\n]*\n\s*mcPjByMe\(c\.tasks\.find\(\(k\) => k\.id === y\), t\) \|\|\s*r\.deny\(/.test(os), "task delete: managers (tugas right) or the task creator only"],
  [/return k\.byEmail \? k\.byEmail === re\(t\.email\) : !!\(k\.by && t\.name && String\(k\.by\)\.trim\(\) === String\(t\.name\)\.trim\(\)\);/.test(helpers), "creator = recorded email, or for older tasks the recorded creator name"],
  [!/byEmail/.test(os.slice(os.indexOf('if (w === "tasks" && y && d === "PATCH")'), os.indexOf('if (w === "tasks" && y && d === "DELETE")'))), "PATCH cannot change byEmail"],
  [mc25.includes('canDelete: mcPjByMe(t, f) || mcPjCan(p, f, { isK: te }, "tugas")'), "mc25/mine says per task whether the user may delete it"],
]);

// ---- 3. behaviour with stubbed helpers
const fnSrc = block;
function makeCtx(opts = {}) {
  const calls = [], log = [], nodes = {};
  const node = (id) => (nodes[id] ||= { id, innerHTML: "", onclick: null, onsubmit: null, onchange: null, clicked: 0, dataset: {}, isConnected: true, click() { this.clicked++; }, classList: { toggle() {} } });
  const main = { innerHTML: "", isConnected: true };
  const ctx = {
    window: {}, console,
    x: () => main,
    fa: (t, p, btns = "") => `<div class="page-head v-head"><h1>${t}</h1><p>${p}</p><div class="btn-row">${btns}</div></div>`,
    R: () => "<skeleton/>", W: (e) => `<err>${e.message}</err>`,
    U: (s) => s, k: (s) => String(s), r: (s) => String(s), N: (s) => String(s).replace(/-/g, ""), B: (s) => "D:" + s, Z: (s) => s,
    G: () => "2026-12-11",
    wa: (p) => log.push("wa:" + p),
    mc25Kerja: (again) => log.push("mc25Kerja" + (again ? ":fresh" : "")),
    mcUnasg: () => log.push("mcUnasg"),
    mc26Merge: (i) => [...(i.tasks || []), ...(i.unassigned || [])],
    Ba: (el, tasks, so, o) => { log.push("Ba:" + tasks.length); ctx.__onChange = o.onChange; el.innerHTML = "board"; },
    Ka: (id) => log.push("Ka:" + id),
    ga: (kind) => log.push("ga:" + kind),
    Ma: async (s) => log.push("Ma:" + s.key),
    zi: () => opts.divs || [],
    _: (title) => { log.push("modal:" + title); return node("modal"); },
    K: () => {}, q: () => log.push("closeModal"), y: (msg) => log.push("toast:" + msg),
    M: (sel) => {
      const a = /^\[(data-[a-z0-9]+)\]$/.exec(sel);
      if (!a) return [];
      const re = new RegExp(a[1] + '="([^"]+)"', "g"), html = Object.values(nodes).map((n) => n.innerHTML).join("") + main.innerHTML, out = [];
      for (const mm of html.matchAll(re)) { const n = node(a[1] + ":" + mm[1]); n.dataset[a[1].slice(5).replace(/-./g, (z) => z[1].toUpperCase())] = mm[1]; out.push(n); }
      return out;
    },
    $: { me: { user: { email: "relawan@example.test", name: "Relawan Satu" }, letter: opts.letter || "V" } },
    T: async (url, o) => {
      calls.push([url, o]);
      if (opts.fail) throw new Error("boom");
      if (url === "tasks/mine") return opts.mine || { linked: true, tasks: [{ id: "t1", group: "done", completedAt: "2026-12-05", title: "Desain", divisionName: "Volunteer Project" }], unassigned: [], statusOptions: {} };
      if (url === "projects") return { items: [{ id: "kv1", name: "MC Talk", status: "Berjalan", members: [{ email: "relawan@example.test" }] }, { id: "kv2", name: "Lain", status: "Berjalan", members: [{ email: "x@example.test" }] }, { id: "kv3", name: "Lama", status: "Selesai", members: [{ email: "relawan@example.test" }] }] };
      if (url === "mc25/mine") return { tasks: [{ title: "Rundown", status: "Selesai", completedAt: "2026-12-08T10:00", projectName: "MC Talk" }, { title: "Lama", status: "Selesai", completedAt: "2026-11-02", projectName: "MC Talk" }] };
      if (url.startsWith("checkin/mine")) return { month: "2026-12", label: "Desember 2026", workdays: 9, rows: [{ date: "2026-12-10", tin: "07:30", tout: "20:00", tugas: "Desain", ci: { rencana: ["A"] }, co: { selesai: ["A"], percent: 100, kendala: "Sinyal" }, lateIn: false, approvedBy: "PIC" }, { date: "2026-12-11", tin: "09:30", tout: null, tugas: "Rapat", lateIn: true }] };
      if (url === "checkin/today?lite=1") return { mine: opts.ciMine ?? null };
      if (url.startsWith("divisions/")) return { key: url.slice(10) };
      return { ok: true };
    },
    c: (sel, root) => {
      if (sel === "#mw") return main.innerHTML.includes('id="mw"') ? node("mw") : null;
      if (sel === "#mw-add") return main.innerHTML.includes('id="mw-add"') ? node("mw-add") : null;
      if (sel === "#lp47") return node("lp47");
      if (sel === "#mc47f") return node("mc47f");
      if (sel === "#m47") return node("m47");
      if (sel === "button.btn-primary") return {};
      return null;
    },
  };
  vm.createContext(ctx);
  vm.runInContext(fnSrc, ctx);
  return { ctx, calls, log, node, main };
}
const tick = () => new Promise((r) => setTimeout(r, 0));
const vol = { projects: [{ id: "kv1", name: "MC Talk", status: "Berjalan", isMember: true }, { id: "kvX", name: "Bukan anggota", status: "Berjalan", isMember: false }], notionProjects: [{ id: "pj-1", name: "Ramadhan Series", status: "Berjalan", isMember: true }, { id: "pj-2", name: "Lama", status: "Selesai", isMember: true }] };

{
  const t = makeCtx();
  await t.ctx.mc47VolKerja(vol, { linked: true, tasks: [{ id: "a" }, { id: "b" }], unassigned: [{ id: "c" }] }, new URLSearchParams(""));
  report("volunteer-kerja-render", [
    [t.calls.length === 0, "no extra tasks/mine request on first render", t.calls.length],
    [t.log.includes("Ba:3") && t.log.includes("mc25Kerja") && t.log.includes("mcUnasg") && t.log.includes("wa:kerja"), "board, project tasks, unassigned list and help", t.log.join(",")],
    [!t.main.innerHTML.includes("ci-card") && !t.main.innerHTML.includes("Laporan mingguan") && t.main.innerHTML.includes('id="mw-add"'), "no check-in card, no weekly-report button; Tambah tugas shown"],
  ]);
  await t.ctx.__onChange();
  report("refresh-after-change", [[t.calls.length === 1 && t.calls[0][0] === "tasks/mine", "a status change refreshes only tasks/mine", JSON.stringify(t.calls)]]);
}
{
  const t = makeCtx();
  await t.ctx.mc47VolKerja(vol, { tasks: [] }, null);
  report("loader-fallback-refetches", [[t.calls.length === 1 && t.calls[0][0] === "tasks/mine", "a failed loader response ({tasks:[]}) is fetched again"]]);
}
{
  const t = makeCtx({ mine: { linked: false, tasks: [], unassigned: [] } });
  await t.ctx.mc47VolKerja({}, null, null);
  report("unlinked-account", [
    [t.node("mw").innerHTML.includes("belum cocok dengan akun Notion") && !t.log.some((l) => l.startsWith("Ba:")), "warning instead of board"],
    [t.log.includes("mc25Kerja"), "project tasks still load"],
  ]);
}
{
  const t = makeCtx({ fail: true });
  await t.ctx.mc47VolKerja(vol, null, null);
  report("tasks-error", [[t.node("mw").innerHTML.includes("<err>boom</err>"), "request error shown in the board area"]]);
}
{
  const a = makeCtx(); await a.ctx.mc47VolKerja(vol, { linked: true, tasks: [] }, new URLSearchParams("open=abc&checkin=1")); await tick();
  const b = makeCtx({ ciMine: { tin: "07:00" } }); await b.ctx.mc47Ci();
  const c = makeCtx({ ciMine: { tin: "07:00", tout: "20:00" } }); await c.ctx.mc47Ci();
  report("query-open-checkin", [
    [a.log.includes("Ka:abc"), "?open= opens the task detail"],
    [a.log.includes("ga:in"), "?checkin=1 opens check-in when not checked in"],
    [b.log.includes("ga:out"), "opens check-out after check-in"],
    [c.log.some((l) => l.startsWith("toast:")) && !c.log.some((l) => l.startsWith("ga:")), "tells the user when both are done"],
  ]);
}
{
  const t = makeCtx();
  await t.ctx.mc47Add({ vol: true, kv: vol.projects.filter((p) => p.isMember), notion: t.ctx.mc47Projects(vol), onDone: () => t.log.push("done") });
  const html = t.node("modal").innerHTML;
  report("chooser-volunteer", [
    [html.includes('data-m47p="kv1"') && !html.includes("kvX") && html.includes('data-m47n="pj-1"') && !html.includes("pj-2"), "volunteer sees member projects and active Task Board projects only"],
    [!html.includes("data-m47d"), "no To Do divisi for volunteers"],
    [!t.calls.some(([u]) => u === "projects"), "uses the already loaded project list (no extra request)"],
  ]);
  t.ctx.mc47Form(t.node("modal"), { id: "kv1", name: "MC Talk" }, false, null);
  await t.node("mc47f").onsubmit({ preventDefault() {}, target: { elements: { judul: { value: "Rundown" }, fase: { value: "" }, deadline: { value: "2026-12-20T10:00" }, prio: { value: "Tinggi" }, catatan: { value: "x" } } } });
  const kvPost = t.calls.find(([u]) => u === "projects/kv1/tasks");
  t.ctx.mc47Form(t.node("modal"), { id: "pj-1", name: "Ramadhan Series" }, true, () => t.log.push("done"));
  await t.node("mc47f").onsubmit({ preventDefault() {}, target: { elements: { judul: { value: "Flyer" }, tahap: { value: "Sebelum Acara" }, bagian: { value: "Divisi Media" }, deadline: { value: "" }, prio: { value: "" }, catatan: { value: "" } } } });
  const ntPost = t.calls.find(([u]) => u === "proyek36/notion/pj1/tasks");
  report("add-task-requests", [
    [kvPost && kvPost[1].method === "POST" && JSON.stringify(kvPost[1].body.assignees) === '["relawan@example.test"]' && kvPost[1].body.phase === "Pelaksanaan" && kvPost[1].body.title === "Rundown", "project task: existing endpoint, assigned to self, default phase", JSON.stringify(kvPost && kvPost[1].body)],
    [t.log.includes("mc25Kerja:fresh"), "project section refreshed after adding a project task"],
    [ntPost && JSON.stringify(ntPost[1].body.assign) === '["relawan@example.test"]' && ntPost[1].body.bagian === "Divisi Media", "Task Board task: existing endpoint, assigned to self", JSON.stringify(ntPost && ntPost[1].body)],
    [t.log.includes("done"), "board refreshed after adding a Task Board task"],
  ]);
}
{
  const t = makeCtx({ letter: "S", divs: [{ key: "media", name: "Media", icon: "M" }] });
  await t.ctx.mc47Add({ onDone: () => {} });
  const html = t.node("modal").innerHTML;
  report("chooser-staff", [
    [html.includes('data-m47d="media"') && html.includes('data-m47p="kv1"') && !html.includes("kv2") && !html.includes("kv3"), "staff sees divisions + own active projects"],
    [t.calls.filter(([u]) => u === "projects").length === 1, "project list fetched once, only when the chooser opens"],
  ]);
  await t.node("data-m47d:media").onclick();
  report("chooser-division", [[t.calls.some(([u]) => u === "divisions/media") && t.log.includes("Ma:media"), "division opens the existing To Do form (Ma)"]]);
}
{
  const t = makeCtx({ letter: "V" });
  t.ctx.mc47Add({ vol: true, kv: [], notion: [] });
  await tick();
  report("chooser-empty", [[t.node("modal").innerHTML.includes("Belum ada tempat"), "clear message when there is nowhere to add a task"]]);
}
{
  const t = makeCtx();
  t.ctx.mc47Laporan({ reports: [] });
  await tick(); await tick();
  const box = t.node("lp47");
  report("laporan-checkin-tab", [
    [t.main.innerHTML.includes('data-t47="checkin"') && t.main.innerHTML.includes('data-t47="bulanan"') && !t.main.innerHTML.includes('data-t47="arsip"'), "tabs: Check-in harian + Laporan bulanan (no archive without old reports)"],
    [t.calls.length === 1 && t.calls[0][0] === "checkin/mine?month=2026-12", "only checkin/mine for the current month", JSON.stringify(t.calls)],
    [box.innerHTML.includes("2/9") && box.innerHTML.includes("D:2026-12-11") && box.innerHTML.includes("Sinyal") && box.innerHTML.includes("Disetujui") && box.innerHTML.includes("Belum check-out"), "daily history with status, plan/result and kendala"],
  ]);
  box.dataset.tab = "bulanan";
  await t.ctx.mc47Rep(box);
  report("laporan-monthly-recap", [
    [t.calls.some(([u]) => u === "tasks/mine") && t.calls.some(([u]) => u === "mc25/mine"), "recap reads tasks/mine and mc25/mine"],
    [box.innerHTML.includes("Desain") && box.innerHTML.includes("Rundown") && !box.innerHTML.includes(">Lama<"), "finished tasks of this month only (Notion + project)"],
    [box.innerHTML.includes("Sinyal") && box.innerHTML.includes("tidak perlu mengisi"), "kendala list; no form to fill in"],
  ]);
}
{
  const t = makeCtx();
  t.ctx.mc47Laporan({ reports: [{ name: "Relawan", periode: "Minggu 1", created: "2026-12-01", percent: 50, done: "x", feedback: "ok", feedbackBy: "Lead" }] });
  await tick();
  t.ctx.mc47Arsip(t.node("lp47"), { reports: [{ name: "Relawan", periode: "Minggu 1", created: "2026-12-01", percent: 50, done: "x" }] });
  report("laporan-archive", [
    [t.main.innerHTML.includes('data-t47="arsip"'), "archive tab when old weekly reports exist"],
    [t.node("lp47").innerHTML.includes("Minggu 1") && !t.node("lp47").innerHTML.includes("<form") && !t.node("lp47").innerHTML.includes("data-vfb"), "archive is read-only"],
  ]);
}

{
  const t = makeCtx();
  const f = t.ctx.mcPjByMe;
  report("creator-detection", [
    [f({}, { byEmail: "Relawan@Example.test" }) === true, "own task (case-insensitive) → may delete"],
    [f({}, { byEmail: "lain@example.test" }) === false && f({}, { by: "Orang Lain" }) === false && f({}, null) === false, "someone else's task → no button"],
    [f({}, { by: "Relawan Satu" }) === true && f({}, { byEmail: "lain@example.test", by: "Relawan Satu" }) === false, "older task without creator email: matched by creator name; email wins when recorded"],
  ]);
}

console.log(`\nMCFITUR-47: ${scenarios - failures}/${scenarios} scenarios PASS`);
process.exit(failures ? 1 : 0);
