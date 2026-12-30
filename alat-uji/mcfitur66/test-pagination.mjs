// MCFITUR-66 — shared pagination of tables, boards and long lists. Runs the real pager functions of the decoded Fn
// offline against small element stubs; no network. The page behaviour itself is checked in the local browser.
// Run: node alat-uji/mcfitur66/test-pagination.mjs            (add --mutants to check that faults are detected)
import fs from "node:fs";
import vm from "node:vm";
import { DEFAULT_FRAGMENT, parseFragment } from "../../scripts/asset-fn.mjs";

const parsed = parseFragment(fs.readFileSync(DEFAULT_FRAGMENT));
const APP = Buffer.from(parsed.decoded ?? parsed.text ?? parsed.source).toString("utf8");
const START = "/* ===== MCFITUR-66: shared pagination", END = "/* ---------- MCFITUR-43: check-in";
const moduleOf = (app) => { const a = app.indexOf(START), b = app.indexOf(END, a); if (a < 0 || b < 0) throw new Error("pager module not found"); return app.slice(a, b); };

// Minimal element: only what the pager touches.
class El {
  constructor(cls = "", text = "") { this.set = new Set(cls.split(" ").filter(Boolean)); this.textContent = text; this.style = {}; this.hidden = false; this.children = []; this.id = ""; this.next = null; }
  get className() { return [...this.set].join(" "); }
  set className(v) { this.set = new Set(v.split(" ").filter(Boolean)); }
  get classList() { const s = this.set; return { contains: (x) => s.has(x), remove: (x) => s.delete(x), add: (x) => s.add(x), toggle: (x, on) => (on ? s.add(x) : s.delete(x)) }; }
  matches(sel) { return sel.split(",").some((x) => this.set.has(x.trim().slice(1))); }
  closest() { return null; }
  contains() { return false; }
  setAttribute() {}
  after(el) { this.next = el; }
  get nextElementSibling() { return this.next; }
  remove() { this.removed = true; }
}
const load = (mod, size = "10") => {
  const store = { mc_pg66: size };
  const ctx = { za: (k, d) => store[k] ?? d, Ha: (k, v) => { store[k] = String(v); }, document: { createElement: () => new El(), activeElement: null }, WeakMap, Map, Set, Number, Math, console };
  vm.createContext(ctx);
  vm.runInContext(mod.replace(/const MC66_ROW/, "var MC66_ROW").replace(/,mc66Nav=new WeakMap,mc66Mem=new Map;/, ";var mc66Nav=new WeakMap,mc66Mem=new Map;"), ctx);
  return ctx;
};
const list = (n, prefix = "row ") => Array.from({ length: n }, (_, i) => [new El("tl-row", prefix + (i + 1))]);
const shown = (units) => units.filter((u) => !u[0].set.has("mc66-off") && !u[0].set.has("hidden")).map((u) => u[0].textContent);

function checks(app) {
  const out = [], ck = (label, ok) => out.push({ ok: !!ok, label });
  const mod = moduleOf(app);
  let x = load(mod);
  const nums = (p, n) => Array.from(vm.runInContext(`mc66Nums(${p},${n})`, x)).join(",");
  ck("page numbers: short, middle and last page", nums(1, 3) === "1,2,3" && nums(6, 12) === "1,0,5,6,7,0,12" && nums(12, 12).endsWith("9,10,11,12"));
  // 10 rows stay as they are; 11 rows are split; every row stays in the list.
  const box = new El("card"); let u = list(10);
  ck("10 rows: no pager", x.mc66Page(box, u, "k", false) === null && shown(u).length === 10);
  u = list(23); let nav = x.mc66Page(box, u, "k", false);
  ck("23 rows: 10 shown, all kept, label 1-10 of 23", nav && shown(u).length === 10 && u.length === 23 && nav.innerHTML.includes("1\u201310 dari 23"));
  const go = (p) => { const m = x.mc66Go; x.mc66Scan = () => {}; nav.mc66.box.getBoundingClientRect = () => ({ top: 200 }); m(nav, p); nav = x.mc66Page(box, u, "k", false); };
  go(3);
  ck("page 3 shows the last 3 rows", shown(u).join() === "row 21,row 22,row 23" && nav.innerHTML.includes("21\u201323 dari 23"));
  // Re-render of the same list (after saving a row) keeps the page, also with one row less or more.
  const box2 = new El("card"); u = list(22); nav = x.mc66Page(box2, u, "k", false);
  ck("list drawn again with one row less: page kept", shown(u)[0] === "row 21");
  const box3 = new El("card"); u = list(30); nav = x.mc66Page(box3, u, "k", false);
  ck("another filter result (total differs): back to page 1", shown(u)[0] === "row 1");
  u.forEach((r) => (r[0].textContent = r[0].textContent)); nav.mc66.p = 2; x.mc66Mem.get("k").p = 2;
  const box4 = new El("card"); u = list(30, "sorted "); nav = x.mc66Page(box4, u, "k", false);
  ck("another order (first row differs): back to page 1", shown(u)[0] === "sorted 1");
  // Rows hidden by the app's own filter are not counted.
  u.forEach((r, i) => i % 2 && r[0].set.add("hidden")); nav = x.mc66Page(box4, u, "k", false);
  ck("rows hidden by the app filter are not counted", nav.innerHTML.includes("1\u201310 dari 15") && shown(u).length === 10);
  // Boards: 6 cards per column, without the page size choice.
  const lane = new El("lane"); u = list(14); nav = x.mc66Page(lane, u, "lane", false);
  ck("board column: 6 cards per page", shown(u).length === 6 && nav.innerHTML.includes("1/3") && !nav.innerHTML.includes("data-s66"));
  x = load(mod, "25"); u = list(60); nav = x.mc66Page(new El("card"), u, "s", false);
  ck("page size 25 is remembered", shown(u).length === 25);
  ck("unknown page size falls back to 10", load(mod, "9999").mc66Size() === 10);
  // Finance: journal entries stay together; statements stay whole.
  const table = (cols, rows, cls = "t fin-t") => { const t = new El(cls); t.tHead = { rows: [{ cells: { length: cols } }] }; return { rows, closest: () => t }; };
  const j = []; for (let i = 0; i < 4; i++) j.push(new El("sub"), new El(""), new El(""));
  const g = x.mc66Units(table(5, j));
  ck("journal: header and lines of one entry stay together", g.length === 4 && g.every((e) => e.length === 3));
  ck("financial statement: never split", x.mc66Units(table(2, list(30).flat())) === null);
  ck("leaderboard: detail row stays with its row", x.mc66Units(table(5, [new El(""), new El("lb-det"), new El(""), new El("lb-det")], "t")).length === 2);
  // Static guarantees.
  ck("no request, timer or page-wide listener in the module", !/\bfetch\(|\bT\(|setTimeout|setInterval|addEventListener/.test(mod));
  ck("print shows every row", mod.includes("@media screen{.mc66-off{display:none!important}}") && mod.includes("@media print{.mc66{display:none!important}}"));
  ck("rights table and live rundown stay whole", app.split("data-nopg").length - 1 >= 3);
  ck("what's-new entry 66", app.includes('{v:"66",'));
  return out;
}

const MUTANTS = {
  "page-size-ignored": ["size=lane?6:mc66Size()", "size=10"],
  "always-page-1": ["?1:old.p)", "?1:1)"],
  "never-reset": ["old.first!==first||Math.abs(old.n-tot)>1?1:old.p", "old.p"],
  "hidden-rows-counted": ["on=units.filter(u=>mc66Vis(u[0]))", "on=units"],
  "journal-split": ['if(R.filter(x=>x.classList.contains("sub")).length>1)', "if(!1)"],
  "statement-split": ["!==5)return null", "!==5);"],
  "lane-size": ["const lane=!table&&box.matches(MC66_LANE)", "const lane=!1"],
  "print-hides-rows": ["@media screen{.mc66-off{display:none!important}}", ".mc66-off{display:none!important}"],
};

const res = checks(APP);
for (const c of res) console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.label}`);
let bad = res.filter((c) => !c.ok).length;
if (process.argv.includes("--mutants")) for (const [name, [a, b]] of Object.entries(MUTANTS)) {
  if (APP.split(a).length !== 2) { bad++; console.log(`FAIL  mutant ${name}: anchor not unique`); continue; }
  let killed; try { killed = checks(APP.replace(a, () => b)).some((c) => !c.ok); } catch { killed = true; }
  if (!killed) bad++;
  console.log(`${killed ? "PASS" : "FAIL"}  mutant ${name} ${killed ? "detected" : "NOT detected"}`);
}
console.log(`${res.length - res.filter((c) => !c.ok).length}/${res.length} checks${bad ? `, ${bad} FAIL` : ", PASS"}`);
process.exit(bad ? 1 : 0);
