// MCFITUR-49 — offline tests for the participant picker of the popup "Buat rapat proyek" ([MC-K03.rapat]):
//   - nobody is pre-checked (previously every project team member was checked);
//   - people are grouped per project role (team) and per community division (other members);
//   - search (name / email / division / role), division-role filter, sort A–Z / Z–A, selected counter;
//   - "Pilih semua" only selects the people currently shown; quick buttons Tim proyek / PIC + Koordinator kept.
// Requires a built artifact (node scripts/build.mjs). Reads dist/worker.js, decodes Fn and runs the real mc49
// render functions with stubbed escaping helpers. No network, no production data, no Notion/Google/Zoom.
// Run: node alat-uji/mcfitur49/test-peserta-rapat-proyek.mjs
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
const helpers = slice("/* ===== MCFITUR-49:", "async function mcPjRForm(t,a){");
const form = slice("async function mcPjRForm(t,a){", "function mcQR(");

// ---- 1. static contract checks
report("frontend-static", [
  [app.length > 0 && helpers.length > 0 && form.length > 0, "Fn decoded; MCFITUR-49 helpers and mcPjRForm found"],
  [["mc49Rank", "mc49Cats", "mc49Lbl", "mc49Html", "mc49Count", "mc49Filter"].every((f) => count(app, `function ${f}(`) === 1), "mc49 functions defined exactly once"],
  [!form.includes("grp[") && !/data-pj="1" checked/.test(app) && !helpers.includes('data-pj="1" checked'), "no participant is pre-checked (old data-pj checked removed)"],
  [!form.includes("sudah tercentang sebagai peserta") && form.includes("Belum ada peserta yang tercentang"), "hint text explains that nobody is pre-checked"],
  [form.includes("data-ppq") && form.includes("data-ppdiv") && form.includes("data-ppsort") && form.includes("data-ppcount") && form.includes("data-ppempty"), "search, filter, sort, counter and empty-state elements present"],
  [form.includes('data-pick="tim">Tim proyek') && form.includes('data-pick="all">Pilih semua') && form.includes('data-pick="pic">Semua PIC + Koordinator') && form.includes('data-pick="none">Kosongkan'), "quick buttons kept"],
  [form.includes('p.key==="Enter"&&p.preventDefault()'), "Enter in the search box does not submit the form"],
  [form.includes('v==="all"?all.filter(vis)') && form.includes("b.dataset.div===m&&vis(b)"), "Pilih semua / pilih kelompok only act on people currently shown"],
  [form.includes('M("input[name=att]:checked",o).map(b=>b.value)') && form.includes("invitees:[...M(\"input[name=att]:checked\",o)"), "submit still reads the checked att inputs (API body unchanged)"],
  [form.includes("T(`projects/${a}/rapat`,{method:\"POST\"") && form.includes('T("members")'), "same API calls as before (no new endpoint)"],
  [!/setInterval|setTimeout|requestAnimationFrame|addEventListener/.test(helpers), "no timers or new addEventListener registrations in mc49 helpers"],
  [/\{v:"49",date:"12 Des 2026",items:\[[^]*?tidak tercentang otomatis/.test(app) && app.indexOf('{v:"49"') > app.indexOf('{v:"48"'), "\"Yang baru\" popup v49 after v48"],
  [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 49, "Pusat Kendali version label = MCFITUR-49 or later"],
]);

// ---- 2. render functions (real code, stubbed escaping helpers)
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ctx = vm.createContext({ r: esc, k: esc });
vm.runInContext(helpers, ctx);
const T = "\u{1F465} Tim proyek \xB7 ", D = "\u{1F3E2} ";
const ppl = [
  { name: "Zahra", email: "z@x.id", role: "Anggota", level: "Staff", pj: 1, dv: "Media", cat: T + "Anggota" },
  { name: "Ad Din", email: "a@x.id", role: "Ketua / PJ", level: "Koordinator", pj: 1, dv: "", cat: T + "Ketua / PJ", wa: "0811" },
  { name: "Mega", email: "m@x.id", role: "Koordinator Acara", level: "Staff", pj: 1, dv: "Acara", cat: T + "Koordinator Acara" },
  { name: "Nabila", email: "n@x.id", role: "Desain & Media", level: "Staff", pj: 1, dv: "Media", cat: T + "Desain & Media" },
  { name: "Budi <b>", email: "b@x.id", level: "PIC", dv: "Keuangan", cat: D + "Keuangan" },
  { name: "Citra", email: "c@x.id", level: "Staff", dv: "Dakwah", cat: D + "Dakwah" },
];
const cats = ctx.mc49Cats(ppl);
const grp = ctx.mc49Html(ppl, cats, "grp", new Set());
const az = ctx.mc49Html(ppl, cats, "az", new Set(["c@x.id"]));
const za = ctx.mc49Html(ppl, cats, "za", new Set());
const names = (h) => [...h.matchAll(/data-name="([^"]*)"/g)].map((x) => x[1]);
report("render", [
  [JSON.stringify(cats) === JSON.stringify([T + "Ketua / PJ", T + "Koordinator Acara", T + "Desain & Media", T + "Anggota", D + "Dakwah", D + "Keuangan"]), "groups: Ketua/PJ, Koordinator, other roles, Anggota, then divisions A–Z", JSON.stringify(cats)],
  [!/ checked/.test(grp), "grouped view: nothing checked by default"],
  [count(grp, "data-ppg") === 6 && count(grp, "data-pickdiv=") === 6 && count(grp, "pilih kelompok") === 6, "one header with a pilih kelompok button per group"],
  [grp.includes("(1)</span>"), "group header shows its size"],
  [count(grp, 'data-pj="1"') === 4, "team members keep data-pj (Tim proyek quick button)"],
  [grp.includes('data-level="PIC"') && grp.includes('data-level="Koordinator"'), "data-level kept (PIC + Koordinator quick button)"],
  [grp.includes("Budi &lt;b&gt;") && !grp.includes("Budi <b>"), "names are escaped"],
  [JSON.stringify(names(az)) === JSON.stringify(["Ad Din", "Budi &lt;b&gt;", "Citra", "Mega", "Nabila", "Zahra"]), "sort A–Z", JSON.stringify(names(az))],
  [JSON.stringify(names(za)) === JSON.stringify(["Zahra", "Nabila", "Mega", "Citra", "Budi &lt;b&gt;", "Ad Din"]), "sort Z–A", JSON.stringify(names(za))],
  [count(az, " checked") === 1 && /value="c@x\.id"[^>]*checked/.test(az), "re-sorting keeps the current selection"],
  [az.includes('<span class="faint small">Tim proyek \xB7 Ketua / PJ</span>') && az.includes('<span class="faint small">Keuangan</span>'), "flat views show each person's group"],
  [/data-q="[^"]*media[^"]*"/.test(grp) && /data-q="ad din a@x\.id ketua \/ pj koordinator/.test(grp), "search text covers name, email, role, level and division"],
]);

console.log(`\nMCFITUR-49 peserta rapat proyek: ${scenarios - failures}/${scenarios} PASS`);
process.exit(failures ? 1 : 0);
