// MCFITUR-64 — sidebar placement of Kalender & Konten Sosmed [MC-U07]: for the Koordinator only inside the Media
// division submenu; PIC/Staff Media keep the main menu entry. Runs the real menu functions of the decoded Fn offline.
// Run: node alat-uji/mcfitur64/test-menu-konten.mjs            (add --mutants to check that faults are detected)
import fs from "node:fs";
import vm from "node:vm";
import { DEFAULT_FRAGMENT, parseFragment } from "../../scripts/asset-fn.mjs";

const parsed = parseFragment(fs.readFileSync(DEFAULT_FRAGMENT));
const APP = Buffer.from(parsed.decoded ?? parsed.text ?? parsed.source).toString("utf8");

// Source of `function name(...){...}`: the shortest prefix ending in "}" that compiles.
function fn(app, name) {
  const i = app.indexOf("function " + name + "(");
  if (i < 0) throw new Error("function not found: " + name);
  for (let j = app.indexOf("}", i); j >= 0 && j - i < 20000; j = app.indexOf("}", j + 1)) {
    const s = app.slice(i, j + 1);
    try { new vm.Script("(" + s + ")"); return s; } catch { /* keep extending */ }
  }
  throw new Error("function not parsed: " + name);
}

const DIVS = [["program", "Program"], ["media", "Media"], ["komunitas", "Komunitas"]].map(([key, name]) => ({ key, name, icon: "x", manage: true }));
const me = (letter, divKey, divisions) => ({ letter, user: { divKey }, divisions, isFinance: false, isSuper: letter === "K" });
const ROLES = {
  K: me("K", "", DIVS),
  picMedia: me("P", "media", [DIVS[1]]),
  staffMedia: me("S", "media", [DIVS[1]]),
  picProgram: me("P", "program", [DIVS[0]]),
  volunteer: me("V", "", []),
  kNoMedia: me("K", "", [DIVS[0]]),
};

function render(app, user, hash, collapsed = {}) {
  const el = { innerHTML: "" }; // the app root written by Bs
  const ctx = { $: { me: user, prefs: { pins: [], collapsed } }, location: { hash }, r: String, k: String, Ua: el, c: () => ({}), mcLBFull: () => false, mcLBOn: () => false, mcMenuApply: (x) => x, mc67Menu: (x) => x, mc67Shut: (g, items, saved) => !!saved[g], Wo: (x) => x, Mr: () => [], se: () => [], xt: () => false };
  vm.createContext(ctx);
  vm.runInContext(["Dt", "Qi", "Cl", "Bs", "mc58Nav", "mc64InDiv"].map((n) => fn(app, n)).join("\n"), ctx);
  const html = vm.runInContext("Cl(Dt())", ctx);
  const menu = vm.runInContext("Dt().map(s=>s.href)", ctx);
  // Bs (first paint) also wires the header and loads data: helpers outside the menu are stubbed by name.
  for (let i = 0; ; i++) {
    try { vm.runInContext("Bs()", ctx); break; } catch (e) {
      const miss = /^(\w+) is not defined$/.exec(e.message);
      if (!miss || i > 30) throw new Error("Bs: " + e.message);
      ctx[miss[1]] = () => "";
    }
  }
  const media = html.split('<div class="nav-div').find((x) => x.includes('data-tog="media"')) || "";
  const all = html.split('href="#/konten"').length - 1;
  const sub = media.split('class="nav-subs"')[1]?.split("</div></div>")[0].split('href="#/konten"').length - 1 || 0;
  return { main: all - sub, sub, open: media.startsWith(" open"), first: el.innerHTML.split('href="#/konten"').length - 1, search: menu.filter((h) => h === "#/konten").length };
}

function checks(app) {
  const out = [], ck = (ok, label) => out.push({ ok: !!ok, label });
  const g = Object.fromEntries(Object.entries(ROLES).map(([n, u]) => [n, render(app, u, "#/")]));
  ck(g.K.main === 0 && g.K.sub === 1, "Koordinator: only in the Media submenu");
  ck(g.K.first === 0, "Koordinator: not in the first sidebar paint either");
  ck(g.K.search === 1, "Koordinator: still found by the menu search");
  ck(g.picMedia.main === 1 && g.picMedia.sub === 1 && g.picMedia.first === 1, "PIC Media: main menu entry unchanged");
  ck(g.staffMedia.main === 1 && g.staffMedia.sub === 1 && g.staffMedia.first === 1, "Staff Media: main menu entry unchanged");
  ck(g.picProgram.main + g.picProgram.sub + g.picProgram.first === 0, "PIC of another division: no entry");
  ck(g.volunteer.main + g.volunteer.sub + g.volunteer.first === 0, "Volunteer: no entry");
  ck(g.kNoMedia.main === 1, "Koordinator without a Media division: entry stays reachable in the main menu");
  ck(!g.K.open && render(app, ROLES.K, "#/konten").open && render(app, ROLES.K, "#/konten?id=1").open, "Koordinator: Media submenu opens on #/konten");
  ck(!render(app, ROLES.K, "#/konten", { "div:media": true }).open, "Koordinator: a manually closed submenu stays closed");
  ck(!render(app, ROLES.picMedia, "#/konten").open, "PIC Media: submenu state unchanged on #/konten");
  return out;
}

const MUTANTS = {
  "everyone-hidden": ['d.href==="#/konten"&&m?.letter==="K"&&', 'd.href==="#/konten"&&'],
  "not-hidden": ["||mc64InDiv(d)||", "||"],
  "first-paint": ["Dt().filter(s=>!mc64InDiv(s))", "Dt()"],
  "no-media-check": ['(m.divisions||[]).some(v=>v.key==="media")', "!0"],
  "submenu-closed": ['||m==="media"&&$.me.letter==="K"&&t.startsWith("#/konten")', ""],
  "submenu-open-for-pic": ['||m==="media"&&$.me.letter==="K"&&t.startsWith("#/konten")', '||m==="media"&&t.startsWith("#/konten")'],
  "submenu-entry-lost": ['a==="media"&&t.push({href:"#/konten"', 'a==="zz"&&t.push({href:"#/konten"'],
};

let bad = 0;
for (const x of checks(APP)) { console.log((x.ok ? "PASS  " : "FAIL  ") + x.label); if (!x.ok) bad++; }
if (process.argv.includes("--mutants")) for (const [n, [a, b]] of Object.entries(MUTANTS)) {
  const found = APP.split(a).length === 2;
  let caught = false;
  if (found) try { caught = checks(APP.replace(a, () => b)).some((x) => !x.ok); } catch { caught = false; }
  console.log((caught ? "PASS  " : "FAIL  ") + "mutant detected: " + n + (found ? "" : " (pattern not unique)"));
  if (!caught) bad++;
}
console.log(bad ? `FAIL  ${bad} failed` : "PASS  all");
process.exit(bad ? 1 : 0);
