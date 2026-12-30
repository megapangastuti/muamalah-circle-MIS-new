// MCFITUR-67 — sidebar categories, order and labels per role [MC-NAV]. Runs the real menu, access-filter and sidebar
// functions of the decoded Fn offline, for Pembina to Volunteer.
// Run: node alat-uji/mcfitur67/test-menu-rapi.mjs            (add --mutants to check that faults are detected)
import fs from "node:fs";
import vm from "node:vm";
import { DEFAULT_FRAGMENT, parseFragment } from "../../scripts/asset-fn.mjs";

const parsed = parseFragment(fs.readFileSync(DEFAULT_FRAGMENT));
const APP = Buffer.from(parsed.decoded ?? parsed.text ?? parsed.source).toString("utf8");
const ADMIN = fs.readFileSync(new URL("../../src/legacy/34-mc6b-admin-page.js", import.meta.url), "utf8");

// Shortest prefix of `text` from `from` that ends in `end` and compiles.
function cut(app, from, end, wrap) {
  const i = app.indexOf(from);
  if (i < 0) throw new Error("not found: " + from);
  for (let j = app.indexOf(end, i); j >= 0 && j - i < 20000; j = app.indexOf(end, j + 1)) {
    const s = app.slice(i, j + end.length);
    try { new vm.Script(wrap(s)); return s; } catch { /* keep extending */ }
  }
  throw new Error("not parsed: " + from);
}
const fn = (app, n) => cut(app, "function " + n + "(", "}", (s) => "(" + s + ")");
const lit = (app, from, end) => cut(app, from, end, (s) => "const " + s.replace(/^(const |,)/, "")) + ";";

const FNS = ["Dt", "Mr", "mc58Nav", "mc64InDiv", "se", "mc23Se0", "mc23Extra", "mc23Roles", "Wo", "mcMenuApply", "Cl", "Qi", "mcLBFull", "fs", "mcKMenuCatalog"];
const DIVS = ["admin-komunitas", "finance", "program", "media", "komunitas", "multimedia"].map((key) => ({ key, name: key, icon: "x", manage: true }));
const me = (letter, level, divKey, o = {}) => ({ letter, user: { divKey, level, email: "uji@example.test" }, allDivisions: DIVS, divisions: "KB".includes(letter) ? DIVS : letter === "V" ? [] : DIVS.filter((d) => d.key === divKey), accessCfg: { ver: 40 }, ...o });
const ROLES = {
  Pembina: me("B", "Pembina", "", { isPembina: true }),
  Koordinator: me("K", "Koordinator", "", { isSuper: true, isOperator: true, isFinance: true }),
  Bendahara: me("P", "PIC", "finance", { isBendahara: true, isFinance: true }),
  "PIC Program": me("P", "PIC", "program", { mc27: true }),
  "PIC Media": me("P", "PIC", "media", { mc27: true }),
  "PIC Multimedia": me("P", "PIC", "multimedia", { mc27: true }),
  "Staff Media": me("S", "Staff", "media"),
  "Staff Program": me("S", "Staff", "program"),
  Volunteer: me("V", "Volunteer", ""),
  "Volunteer + akses tambahan": me("V", "Volunteer", "", { accessCfg: { ver: 40, user: { "uji@example.test": { show: ["kalender"] } } } }),
};

function load(app, user, { hash = "#/", collapsed = {}, pins = [] } = {}) {
  const ctx = { $: { me: user, prefs: { pins, collapsed }, library: [] }, location: { hash }, r: (x) => String(x), k: String, mcLBOn: () => false, G: () => "2026-12-25", MC20_K: "aksi" };
  vm.createContext(ctx);
  const block = app.slice(app.indexOf("const MC67_K="), app.indexOf("function mcMenuApply("));
  vm.runInContext([
    lit(app, "const Xt=[[", "]"), "const " + lit(app, ",ct={", "}").slice(1), 'const nd=["divisi:todo"],ys=[],Qn=["volunteer","v"],MC23_GATE=[["kegiatan","Kegiatan"]];',
    lit(app, 'const di=["v"', "]"), 'const Uo=a=>String(a).replace(/^#\\//,"").split(/[/?]/)[0]||"";',
    'const gi=a=>($.me.accessCfg?.user?.[$.me.user.email]?.show||[]).includes(a);', ...FNS.map((n) => fn(app, n)), block].join("\n"), ctx);
  return (code) => vm.runInContext(code, ctx);
}
const cats = (l) => l.reduce((o, x) => (o.at(-1) === x.g ? o : [...o, x.g]), []);

function checks(app, admin) {
  const out = [], ck = (ok, label) => out.push({ ok: !!ok, label });
  const menus = {};
  for (const [n, u] of Object.entries(ROLES)) {
    const run = load(app, u), m = (menus[n] = run("Dt()"));
    const raw = run(u.letter === "V" ? "Mr()" : "(()=>{const f=mc67Menu;mc67Menu=x=>x;const l=Dt();mc67Menu=f;return l})()");
    const h = (l) => l.map((x) => x.href).sort().join();
    ck(raw.length > 9 && h(raw) === h(m), n + ": exactly the same links as without the grouping");
    ck(new Set(cats(m)).size === cats(m).length, n + ": every category appears once");
    ck(m.every((x) => x.g && x.ico && x.t) && !m.some((x) => ["Utama", "Administrasi", "Kegiatan & Keuangan", "Data & File", "Ruang Relawan", "Sumber & Bantuan"].includes(x.g)), n + ": no entry left in an old category");
  }
  const icons = app.slice(app.lastIndexOf("={", app.indexOf('"\\u{1F511}":"key-round"')) + 1), known = vm.runInNewContext("(" + icons.slice(0, icons.indexOf("}", icons.indexOf('"}')) + 1) + ")");
  ck(Object.values(menus).flat().filter((x) => !x.href.startsWith("#/divisi/") && x.g !== "Akses tambahan").every((x) => known[x.ico] || known[x.ico.replace("\uFE0F", "")]), "every grouped menu icon has a line icon");
  const C = (n) => cats(menus[n]).join(" > ");
  ck(C("Koordinator") === "Kerja Saya > Rapat & Laporan > Divisi > Program & Keuangan > Anggota > File & Panduan > Bantuan > Pengelola Website", "Koordinator: category order");
  for (const n of ["Pembina", "Bendahara", "PIC Program", "PIC Media", "Staff Media", "Staff Program"]) ck(C(n) === "Kerja Saya > Rapat & Laporan > Divisi Saya > Program & Keuangan > File & Panduan > Bantuan", n + ": category order");
  ck(C("PIC Multimedia").endsWith("Bantuan > Pengelola Website"), "PIC Multimedia: landing page editor in its own last category");
  ck(C("Volunteer") === "Kerja Saya > Tim & Panduan > Bantuan", "Volunteer: category order");
  ck(C("Volunteer + akses tambahan") === "Kerja Saya > Tim & Panduan > Akses tambahan > Bantuan", "Volunteer: extra access keeps its own category");
  const T = (n, h) => menus[n].find((x) => x.href === h)?.t;
  ck(T("Volunteer", "#/v") === "Beranda" && T("Volunteer", "#/v/project") === "Proyek" && T("Volunteer", "#/akun") === "Pinjam Akun Komunitas" && T("Staff Program", "#/panduan") === "Panduan Website", "clearer names");
  const over = load(app, { ...ROLES["Staff Program"], menuCfg: { "#/akun": { t: "Nama Operator", ico: "Z" }, "#/sop": { off: true } } })("Dt()");
  ck(over.find((x) => x.href === "#/akun").t === "Nama Operator" && over.find((x) => x.href === "#/akun").ico === "Z" && !over.some((x) => x.href === "#/sop"), "names, icons and off switches from Pusat Kendali still win");
  const shut = (o, role = "Koordinator") => { const h = load(app, ROLES[role], o)("Cl(Dt())"), g = (n) => /^nav-items closed/.test(h.split(`data-g="${n}"`)[1]?.split('<div class="')[1] || ""); return { web: g("Pengelola Website"), others: ["Kerja Saya", "Rapat & Laporan", "Divisi", "Program & Keuangan", "Anggota", "File & Panduan", "Bantuan"].filter(g).length }; };
  ck(shut().web && shut().others === 0, "only Pengelola Website starts closed");
  ck(!shut({ hash: "#/statistik" }).web, "Pengelola Website opens on its own pages");
  ck(!shut({ collapsed: { "Pengelola Website": false } }).web && shut({ collapsed: { "Kerja Saya": true } }).others === 1, "the user's own open/closed choice is kept");
  ck(app.includes('[i.dataset.g]:!i.nextElementSibling.classList.contains("closed")'), "the first click toggles what is on screen");
  const cat = load(app, ROLES.Koordinator)("mcKMenuCatalog()"), names = JSON.parse(/mcAdminPage = ("(?:[^"\\]|\\.)*")/.exec(admin)[1]);
  ck(new Set(cats(cat.map((x) => ({ g: x[0] })))).size === cats(cat.map((x) => ({ g: x[0] }))).length && cat.length === 41, "Pusat Kendali: same categories, no menu lost (35 menus + 6 divisions)");
  ck(["Kerja Saya", "Program & Keuangan", "Pengelola Website"].every((g) => names.split(`["${g}"`).length > 2) && !names.includes('["Administrasi"') && !names.includes("Request Akun"), "/admin uses the same categories and names");
  const pageJs = /<script>([\s\S]*?)<\/script>/.exec(names)?.[1];
  let okJs = false; try { new vm.Script(pageJs); okJs = pageJs.length > 1000; } catch { /* reported below */ }
  ck(okJs, "/admin page script is valid JavaScript");
  ck(app.includes('{v:"67",'), "what's-new entry 67");
  return out;
}

const MUTANTS = {
  "category-lost": ['"#/rapat":["Rapat & Laporan","📅"],"#/notulensi"', '"#/notulensi"'],
  "entry-dropped": ["const q=l.map(x=>{", "const q=l.slice(1).map(x=>{"],
  "volunteer-not-grouped": ["mcMenuApply(mc67Menu(Mr()))", "mcMenuApply(Mr())"],
  "access-filter-lost": ["mc67Menu(Wo(t))", "mc67Menu(t.filter(x=>x.href!=='#/sop'))"],
  "operator-names-lose": ["mcMenuApply(mc67Menu(Wo(t)))", "mc67Menu(mcMenuApply(Wo(t)))"],
  "always-open": ["g===MC67_W&&!items", "!1&&!items"],
  "stays-closed-on-page": ["&&!items.some(x=>hash.startsWith(x.href))", ""],
  "icon-unknown": ['"#/statistik":[MC67_W,"📈"]', '"#/statistik":[MC67_W,"📉"]'],
  "choice-ignored": ["saved[g]!==void 0?!!saved[g]:", ""],
};

let bad = 0;
for (const x of checks(APP, ADMIN)) { console.log((x.ok ? "PASS  " : "FAIL  ") + x.label); if (!x.ok) bad++; }
if (process.argv.includes("--mutants")) for (const [n, [a, b]] of Object.entries(MUTANTS)) {
  const found = APP.split(a).length === 2;
  let caught = false;
  if (found) try { caught = checks(APP.replace(a, () => b), ADMIN).some((x) => !x.ok); } catch { caught = false; }
  console.log((caught ? "PASS  " : "FAIL  ") + "mutant detected: " + n + (found ? "" : " (pattern not unique)"));
  if (!caught) bad++;
}
console.log(bad ? `FAIL  ${bad} failed` : "PASS  all");
process.exit(bad ? 1 : 0);
