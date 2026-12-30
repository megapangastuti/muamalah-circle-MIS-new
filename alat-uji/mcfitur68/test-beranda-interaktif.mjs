// MCFITUR-68 — clickable Beranda cards, animated greeting, full profile names [MC-U01]. Runs the real functions of the
// decoded Fn offline, for Pembina to Volunteer, and compares the lists with the counting code of the Worker (Wo).
// Run: node alat-uji/mcfitur68/test-beranda-interaktif.mjs            (add --mutants to check that faults are detected)
import fs from "node:fs";
import vm from "node:vm";
import { DEFAULT_FRAGMENT, parseFragment } from "../../scripts/asset-fn.mjs";

const parsed = parseFragment(fs.readFileSync(DEFAULT_FRAGMENT));
const APP = Buffer.from(parsed.decoded ?? parsed.text ?? parsed.source).toString("utf8");
const SRV = fs.readFileSync(new URL("../../src/legacy/30-legacy-mckoor.js", import.meta.url), "utf8");
const PJ = [
  { id: "p1", name: "Berjalan", status: "Berjalan", members: [], done: 1, total: 2, percent: 50 },
  { id: "p2", name: "Tamat", status: "Selesai", members: [], done: 2, total: 2, percent: 100 },
];
const STAGES = ["koordinator", "bendahara", "pembina"];
const ST = ["Menunggu Koordinator", "Menunggu Bendahara", "Menunggu Pembina", "Siap Dicairkan", "Perlu Revisi", "Ditolak", "Dana Dicairkan", "LPJ Diterima", "Bukti Diterima"];
const ME = "uji@example.test";
const ITEMS = Object.fromEntries(["proposal", "lpj", "biaya", "bukti"].map((ty) => [ty, ST.flatMap((status, i) => [ME, "UJI@example.test", "lain@example.test"].map((email, j) => ({ id: ty + i + j, judul: "J", status, email })))]));
const T = (id, group, overdue, division = "media") => ({ id, title: id, group, overdue, division });
const TASKS = [T("a", "todo", true), T("b", "progress", false), T("c", "done", false), T("d", "progress", true, "volunteer"), T("e", "todo", true, "koordinator")];
const VT = [["v1", "todo", true], ["v2", "prog", false], ["v3", "done", false]].map(([id, cls, late]) => ({ id, cls, late }));

function cutLine(app, from, to) { const i = app.indexOf(from), j = app.indexOf(to, i); if (i < 0 || j < 0) throw new Error("not found: " + from); return app.slice(i, j); }
function load(app, o = {}) {
  const view = { innerHTML: "" };
  const ctx = {
    $: { me: { letter: o.letter || "S", stages: o.stages || [], user: { email: ME } } }, x: () => view, c: () => null, M: () => [], r: String, k: String, N: String, R: () => "", U: () => "",
    Vo: (p) => (o.blocked || []).includes(p), mcMenuBlocked: ([p]) => (o.off || []).includes(p), Ja: () => false, Yn: (t) => `[${t.id}]`, Xn: () => {}, bt: () => "", vt: () => "",
    document: { addEventListener() {}, createElement: () => ({}), head: { appendChild() {} }, visibilityState: "visible" }, URLSearchParams,
  };
  vm.createContext(ctx);
  const We = cutLine(app, "const We=a=>", "async function Tt(").slice(6);
  vm.runInContext([
    'var Ca=[{key:"koordinator",label:"Koordinator"},{key:"bendahara",label:"Bendahara"},{key:"pembina",label:"Pembina"}],$e=()=>$.me.stages||[];var ' + We,
    cutLine(app, "/* ===== MCFITUR-68: Beranda interaktif", '/* ===== MCFITUR-59: Kalender & Konten Sosmed'),
  ].join("\n"), ctx);
  ctx.view = view;
  return ctx;
}
const cards = (h) => [...h.matchAll(/<(a|div) class="card stat[^>]*>/g)].map((m) => [m[1], /href="([^"]*)"/.exec(m[0])?.[1] || ""]);

function checks(app) {
  const out = [], ck = (ok, label) => out.push({ ok: !!ok, label });
  const D = { mine: { todo: 2, progress: 1, overdue: 2, dueSoon: [] }, waiting: [1, 2, 3], pengajuanMine: 1 };
  const roles = { Pembina: ["B", ["pembina"]], Koordinator: ["K", ["koordinator"]], Bendahara: ["P", ["bendahara"]], PIC: ["P", []], Staff: ["S", []] };
  for (const [n, [letter, stages]] of Object.entries(roles)) {
    const cx = load(app, { letter, stages });
    ck(cards(cx.mc68Cards(D)).map(String).join() === ["a,#/kerja?f=aktif", "a,#/kerja?f=lewat", "a,#/pengajuan?f=keputusan", "a,#/pengajuan?f=proses"].join(), n + ": every card opens its own list");
    // the counting rule of the Worker, written out independently
    const all = Object.values(ITEMS).flat(), label = { koordinator: "Koordinator", bendahara: "Bendahara", pembina: "Pembina" };
    const wait = all.filter((y) => STAGES.some((s) => stages.includes(s) && y.status === "Menunggu " + label[s]) || (y.status === "Siap Dicairkan" && stages.includes("bendahara"))).length;
    const mine = all.filter((y) => y.email.toLowerCase() === ME && !["Dana Dicairkan", "LPJ Diterima", "Bukti Diterima", "Ditolak"].includes(y.status)).length;
    ck(cx.mc68PengPick(ITEMS, "keputusan").length === wait, n + ": decision list has as many items as the card");
    ck(cx.mc68PengPick(ITEMS, "proses").length === mine, n + ": own submissions list has as many items as the card");
  }
  ck(SRV.includes('!["Dana Dicairkan", "LPJ Diterima", "Bukti Diterima", "Ditolak"].includes(d)'), "Worker still counts submissions with the same final statuses");
  const s = load(app), ids = (f) => s.mc68Pick({ tasks: TASKS }, f).map((t) => t.id).join();
  ck(ids("aktif") === "a,b,d" && ids("lewat") === "a,d", "task lists: active and overdue, without the board the number leaves out");
  const shut = cards(load(app, { blocked: ["kerja"], off: ["pengajuan"] }).mc68Cards(D));
  ck(shut.length === 4 && shut.every(([t, h]) => t === "div" && !h), "a card stays plain when its page is closed for this person");
  ck(s.mc68Cards(D).includes('<div class="val mc68-n">3</div>'), "the real number is in the page before any animation");
  for (const [f, want, no] of [["aktif", "[v1][v2]", "[v3]"], ["lewat", "[v1]", "[v2]"], ["selesai", "[v3]", "[v1]"]]) { s.mc68Vol("kerja", f, { projects: PJ }, VT); ck(s.view.innerHTML.includes(want) && !s.view.innerHTML.includes(no), "Volunteer: list " + f); }
  s.mc68Vol("project", "aktif", { projects: PJ }, VT);
  ck(s.view.innerHTML.includes("#/proyek/p1") && !s.view.innerHTML.includes("#/proyek/p2"), "Volunteer: only running projects");
  ck(["kerja?f=aktif", "kerja?f=selesai", "kerja?f=lewat", "project?f=aktif"].every((h) => app.includes(`"${h}"]`)) && app.includes('mc68VStat(f,w,g,L,"#/v/"+H)'), "Volunteer: every card has a link");
  ck(!s.mc68F(new URLSearchParams("f=lain"), ["aktif"]) && !s.mc68F(null, ["aktif"]) && s.mc68F(new URLSearchParams("f=aktif"), ["aktif"]), "unknown filters open the normal page");
  ck(app.includes('l==="kerja"&&mc68F(n,["aktif","lewat"])?') && app.includes('!o&&mc68F(n,["keputusan","proses"])?') && app.indexOf("mcMenuBlocked(t)?await $s(l,n)") < app.indexOf("mc68F(n,["), "routes run after the access check");
  ck(s.mc68Name("  Ad  Din Saputra ") === "Ad Din Saputra" && !/name\.split\(" "\)\[0\]/.test(app) && app.includes("it=a=>mc68Name(a)"), "names are shown in full, nowhere cut to the first word");
  const css = cutLine(app, 'e.id="mc68-css"', "document.head.appendChild"), lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const bg = [...css.matchAll(/linear-gradient\(150deg,(#\w{6}),(#\w{6})\)/g)].flatMap((m) => [m[1], m[2]]);
  ck(bg.length === 8 && bg.every((h) => 1.05 / (lum(h) + 0.05) >= 4.5) && css.includes(".mc68-hero h1,.mc68-hero p,.mc68-hero .mc68-msgs{color:#fff}"), "white greeting text has a contrast of at least 4.5 on every background");
  ck(css.includes("prefers-reduced-motion:reduce") && !/setInterval|setTimeout|requestAnimationFrame|addEventListener/.test(cutLine(app, "/* ===== MCFITUR-68: Beranda interaktif", "/* ===== MCFITUR-59")), "animation off for reduced motion; no timer and no global listener");
  ck(s.mc68Lines({ late: 0, active: 0 }).join().includes("Semua tugas beres") && s.mc68Lines({ late: 2, wait: 3, active: 5 })[0].startsWith("2 tugas lewat"), "greeting text follows the person's tasks");
  ck(!s.mc68Lines({ late: 0, active: null }).join().includes("beres") && app.includes("active:p.linked?p.todo+p.progress:null"), "an account without a Notion link is not told that all tasks are done");
  ck(app.includes('{v:"68",') && /version: "MCFITUR-(\d+)"/.exec(fs.readFileSync(new URL("../../src/legacy/33-mc6-control-center.js", import.meta.url), "utf8"))[1] >= 68, "what's-new entry and version label");
  return out;
}

const res = checks(APP);
for (const x of res) console.log((x.ok ? "PASS " : "FAIL ") + x.label);
let bad = res.filter((x) => !x.ok).length;
if (process.argv.includes("--mutants")) {
  const M = [
    ["overdue ignored", '(f==="lewat"?!!t.overdue:t.group!=="done")', '(t.group!=="done")'],
    ["koordinator board counted", 't.division!=="koordinator"&&', ""],
    ["rejected still in process", '"Bukti Diterima","Ditolak"];', '"Bukti Diterima"];'],
    ["other people's submissions", "===me&&!MC68_FIN", "!==me&&!MC68_FIN"],
    ["access ignored", "return!Vo(p)&&!mcMenuBlocked([p])", "return!0"],
    ["wrong link", 'K&&"#/kerja?f=lewat"', 'K&&"#/kerja?f=aktif"'],
    ["finished projects listed", 'n.projects.filter(p=>p.status!=="Selesai")', "n.projects"],
    ["first word only", 'function mc68Name(n){return String(n||"").trim().replace(/\\s+/g," ")}', 'function mc68Name(n){return String(n||"").split(" ")[0]}'],
    ["light background", "linear-gradient(150deg,#04291e,#0b5a45)", "linear-gradient(150deg,#04291e,#d4a21a)"],
  ];
  for (const [n, a, b] of M) {
    if (APP.split(a).length !== 2) { console.log("FAIL mutant not applicable: " + n); bad++; continue; }
    const hit = checks(APP.replace(a, () => b)).some((x) => !x.ok);
    console.log((hit ? "PASS " : "FAIL ") + "mutant detected: " + n); hit || bad++;
  }
}
console.log(bad ? `${bad} FAILED` : "ALL PASS");
process.exit(bad ? 1 : 0);
