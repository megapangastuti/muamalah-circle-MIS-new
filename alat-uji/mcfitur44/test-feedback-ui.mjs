// MCFITUR-44 — offline tests for the Feedback Website page [MC-B03] (frontend only).
// Requires a built artifact (node scripts/build.mjs). Reads dist/worker.js, decodes Fn and checks:
//   1. static contract checks (API calls, request bodies, form options, feature IDs, update notes, version label);
//   2. behaviour of the real page function zl() run in a small fake DOM with synthetic rows: grouping per status,
//      limit 5 + "Lihat lainnya", Selesai hidden by default, search/category/status/sort filters, coordinator-only
//      columns and actions, local status update without a reload.
// No network, no production data, no Notion/Google/Zoom. Run: node alat-uji/mcfitur44/test-feedback-ui.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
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

// ---- extract zl() + mc44Css()
const a0 = app.indexOf("async function zl(){"), a1 = app.indexOf("function Fl(){");
const zlSrc = a0 >= 0 && a1 > a0 ? app.slice(a0, a1) : "";
const count = (s, sub) => s.split(sub).length - 1;

// ---- 1. static contract checks
report("frontend-static", [
  [app.length > 0 && zlSrc.length > 0, "Fn decoded and zl() found"],
  [count(app, "async function zl(){") === 1 && count(app, "function mc44Css(){") === 1, "zl() and mc44Css() defined exactly once"],
  [app.includes('feedback"?await zl():'), "route #/feedback still renders zl()"],
  [zlSrc.includes("<h1>\\u{1F4AC} Feedback Website</h1>") || zlSrc.includes("<h1>\u{1F4AC} Feedback Website</h1>"), "page title unchanged"],
  [zlSrc.includes("Feedback tersimpan di Notion (<b>Feedback & Quality Control Website</b>) dan Koordinator langsung mendapat email."), "page description unchanged"],
  [/Semua feedback/.test(zlSrc) && /Feedback saya/.test(zlSrc) && /Kirim feedback<\/h3>/.test(zlSrc), "board headings kept (IDs B03.semua-feedback / B03.kirim-feedback)"],
  [zlSrc.includes("const a=$.me.letter===\"K\""), "coordinator check unchanged ($.me.letter === K)"],
  [count(zlSrc, "T(\"feedback\")") === 1 && count(zlSrc, "T(\"feedback\",{method:\"POST\"") === 1 && count(zlSrc, "T(\"feedback/\"+N(") === 2 && count(zlSrc, "T(") === 4, "only the existing feedback API calls (1 GET, 1 POST, 2 PATCH)"],
  [zlSrc.includes("body:{judul:i.judul.value,kategori:i.kategori.value,prioritas:i.prioritas.value,penilaian:s,halaman:i.halaman.value,deskripsi:i.deskripsi.value,langkah:i.langkah.value,lampiran:i.lampiran.value}"), "POST body fields unchanged"],
  [zlSrc.includes("body:{status:v}") && zlSrc.includes('body:{tanggapan:v,status:p.props.Status==="Baru"?"Ditinjau":void 0}'), "PATCH bodies unchanged (status; tanggapan with Baru → Ditinjau)"],
  [zlSrc.includes('["Error / Bug","Saran Fitur","Tampilan","Data / Isi Salah","Kecepatan","Lainnya"]') && zlSrc.includes("<option>Rendah</option><option selected>Sedang</option><option>Tinggi</option>"), "form category and priority options unchanged"],
  [zlSrc.includes('name="judul" required') && zlSrc.includes('name="deskripsi" required') && zlSrc.includes('data-type="url"') && zlSrc.includes("Pe(i,$.me.user.divKey||\"\")"), "required fields and Drive upload kept"],
  [zlSrc.includes('a&&!c(".tbl-toggle",l.parentElement)&&ne(l.parentElement,o.id,{addLabel:"Feedback"})'), "coordinator table toggle (Lihat sebagai tabel) kept"],
  [!/setInterval|requestAnimationFrame|addEventListener/.test(zlSrc), "no interval, animation loop or new addEventListener registration (AE-POLLING-LIFECYCLE count unchanged)"],
  [zlSrc.includes("l.oninput=") && zlSrc.includes("l.onchange=") && zlSrc.includes("l.onclick=") && zlSrc.includes("l.onkeydown=") && zlSrc.includes("bg.onkeydown=esc"), "page and popup events use element handler properties (removed with the element)"],
  [/\{v:"44",date:"11 Des 2026",items:\[/.test(app) && app.indexOf('{v:"44"') > app.indexOf('{v:"43"'), "\"Yang baru di dashboard\" shows the MCFITUR-44 notes (last entry)"],
  // MCFITUR-45: later features bump the label again, so require MCFITUR-44 or newer (still fails if the bump is missing)
  [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 44, "Pusat Kendali version label = MCFITUR-44 or later"],
]);

// ---- 2. behaviour in a small fake DOM
class El {
  constructor(name) { this.name = name; this.innerHTML = ""; this.value = ""; this.parentElement = null; this.dataset = {}; }
  insertAdjacentHTML() {}
}
const tick = () => new Promise((r) => setTimeout(r, 0));
function makePage({ koor, rows, patchFail = false }) {
  const view = new El("view"), list = new El("fblist"), card = new El("card"), sum = new El("sum"), gs = new El("gs"), sel = new El("sel"), btn = new El("btn");
  list.parentElement = card;
  const calls = [], toasts = [];
  const opt = (name, arr) => ({ name, type: "select", options: arr.map((n) => ({ name: n })) });
  const schema = [opt("Status", ["Baru", "Ditinjau", "Diproses", "Selesai"]), opt("Kategori", ["Error / Bug", "Saran Fitur", "Tampilan"]), opt("Prioritas", ["Rendah", "Sedang", "Tinggi"])];
  const env = {
    $: { me: { letter: koor ? "K" : "V", user: { divKey: "" } }, lastPage: "#/" },
    x: () => view,
    c: (s, root) => ({ "#fblist": list, "#mc44-new": btn, ".mc44-sum": sum, ".mc44-gs": gs, "[data-mc44s]": sel }[s] ?? null),
    M: () => [], R: () => "<skeleton>",
    T: async (p, o = {}) => {
      calls.push((o.method || "GET") + " " + p);
      if (!o.method) return { rows, schema, all: koor, id: "ds" };
      if (patchFail) throw new Error("gagal");
      return { ok: true };
    },
    aa: (v) => (v ? `<span class="badge">${v}</span>` : ""), B: (d) => String(d), Xa: () => "<a>Lampiran</a>",
    xa: async () => null, ca: async () => true, K() {}, y: (t) => toasts.push(t), U: (t) => t, Pe() {}, ne() { card.tableToggle = true; },
    W: (e) => "ERR " + e.message, N: (s) => String(s).replace(/-/g, ""),
    r: (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]),
    document: { createElement: () => ({}), head: { appendChild() {} }, addEventListener() {}, removeEventListener() {} },
    CSS: { escape: (s) => s },
  };
  env.k = env.r;
  // mc44Css() is skipped by pretending the style element already exists ("#mc44css" is looked up through c()).
  env.c = ((base) => (s, root) => (s === "#mc44css" ? {} : base(s, root)))(env.c);
  const zl = new Function(...Object.keys(env), zlSrc + "\nreturn zl;")(...Object.values(env));
  const fire = async (type, target) => { const f = list["on" + type]; if (f) await f({ target, key: target.key, preventDefault() {} }); await tick(); };
  const target = (attrs, { inAct = false } = {}) => ({
    dataset: Object.fromEntries(Object.entries(attrs).filter(([k]) => k.startsWith("data-")).map(([k, v]) => [k.slice(5).replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase()), v])),
    value: attrs.value ?? "",
    matches: (s) => s.split(",").some((one) => (one === ".mc44-act" ? inAct : one === ".mc44-r" ? "data-mc44id" in attrs : one.replace(/^\[|\]$/g, "") in attrs)),
    closest(s) { return this.matches(s) ? this : null; },
  });
  return { zl, view, list, card, sum, gs, sel, calls, toasts, fire, target };
}
const rowsOf = (html) => [...html.matchAll(/<tr class="mc44-r[^"]*" data-mc44id="([^"]+)"/g)].map((x) => x[1]);
const groupsOf = (html) => [...html.matchAll(/<section class="mc44-g"><div class="mc44-gh"><span class="badge">([^<]+)<\/span><span class="small muted">(\d+) feedback<\/span>/g)].map((x) => `${x[1]}:${x[2]}`);
const sample = () => {
  const st = ["Baru", "Baru", "Baru", "Baru", "Baru", "Baru", "Baru", "Ditinjau", "Ditinjau", "", "Selesai", "Selesai", "Selesai"];
  const pr = ["Rendah", "Sedang", "Tinggi"], kat = ["Error / Bug", "Saran Fitur", "Tampilan"];
  return st.map((s, i) => ({
    id: "id-" + String(i + 1).padStart(2, "0"), title: i === 4 ? "Tombol simpan <rusak>" : "Feedback " + (i + 1),
    created: new Date(Date.UTC(2026, 11, 11) - i * 36e5).toISOString(),
    props: { Status: s, Kategori: kat[i % 3], Prioritas: pr[i % 3], Pengirim: "Pengirim " + (i + 1), Deskripsi: "Isi " + (i + 1) },
  }));
};

{
  const p = makePage({ koor: true, rows: sample() });
  await p.zl(); await tick();
  const h0 = p.gs.innerHTML;
  report("koor-default-groups-limit-hidden-done", [
    [p.calls.join() === "GET feedback", "exactly one GET on page open", p.calls.join()],
    [groupsOf(h0).join() === "Baru:8,Ditinjau:2", "groups Baru (incl. empty status) and Ditinjau; Selesai hidden", groupsOf(h0).join()],
    [rowsOf(h0).length === 7, "Baru limited to 5 rows + Ditinjau 2", rowsOf(h0).length],
    [h0.includes('data-mc44more="Baru">Lihat 3 lainnya (sisa 3)'), "\"Lihat lainnya\" button for the rest"],
    [h0.includes("3 feedback yang sudah selesai disembunyikan"), "hidden Selesai count shown"],
    [h0.includes("<th>Pengirim</th>") && h0.includes("<th>Aksi</th>") && h0.includes("data-fst=") && h0.includes("data-frep="), "coordinator sees sender column and actions"],
    [h0.includes("Tombol simpan &lt;rusak&gt;") && !h0.includes("<rusak>"), "titles are HTML-escaped"],
    [rowsOf(h0)[0] === "id-01", "default sort: newest first", rowsOf(h0)[0]],
    [p.card.tableToggle === true, "table toggle added for coordinator"],
    [p.sum.innerHTML.includes('data-mc44st="Selesai"') && p.sum.innerHTML.includes("<b>3</b>"), "summary chips include Selesai count"],
  ]);

  await p.fire("click", p.target({ "data-mc44more": "Baru" }));
  const h1 = p.gs.innerHTML;
  await p.fire("click", p.target({ "data-mc44less": "Baru" }));
  const h2 = p.gs.innerHTML;
  p.sel.value = "Selesai";
  await p.fire("change", p.target({ "data-mc44s": "", value: "Selesai" }));
  const h3 = p.gs.innerHTML;
  await p.fire("change", p.target({ "data-mc44s": "", value: "*" }));
  const h4 = p.gs.innerHTML;
  await p.fire("change", p.target({ "data-mc44s": "", value: "" }));
  await p.fire("click", p.target({ "data-mc44st": "Ditinjau" }));
  const h5 = p.gs.innerHTML;
  await p.fire("click", p.target({ "data-mc44st": "Ditinjau" }));
  const h6 = p.gs.innerHTML;
  report("koor-more-less-status-filter", [
    [rowsOf(h1).length === 10 && h1.includes('data-mc44less="Baru"'), "Lihat lainnya shows the rest of Baru (8) + less button", rowsOf(h1).length],
    [rowsOf(h2).length === 7, "Tampilkan lebih sedikit returns to 5", rowsOf(h2).length],
    [groupsOf(h3).join() === "Selesai:3" && !h3.includes("disembunyikan"), "status filter Selesai shows only Selesai", groupsOf(h3).join()],
    [groupsOf(h4).join() === "Baru:8,Ditinjau:2,Selesai:3", "Semua status shows every group, Selesai last", groupsOf(h4).join()],
    [groupsOf(h5).join() === "Ditinjau:2", "summary chip filters to its status", groupsOf(h5).join()],
    [groupsOf(h6).join() === "Baru:8,Ditinjau:2", "clicking the active chip again returns to Belum selesai", groupsOf(h6).join()],
  ]);

  await p.fire("change", p.target({ "data-mc44k": "", value: "Tampilan" }));
  const k1 = p.gs.innerHTML;
  await p.fire("change", p.target({ "data-mc44k": "", value: "" }));
  await p.fire("change", p.target({ "data-mc44o": "", value: "old" }));
  const o1 = rowsOf(p.gs.innerHTML);
  await p.fire("change", p.target({ "data-mc44o": "", value: "prio" }));
  const o2 = p.gs.innerHTML;
  await p.fire("change", p.target({ "data-mc44o": "", value: "az" }));
  const o3 = rowsOf(p.gs.innerHTML);
  await p.fire("change", p.target({ "data-mc44o": "", value: "new" }));
  const q = p.target({ "data-mc44q": "", value: "RUSAK" });
  await p.fire("input", q); await new Promise((r) => setTimeout(r, 260));
  const s1 = p.gs.innerHTML;
  await p.fire("input", p.target({ "data-mc44q": "", value: "tidak-ada-yang-cocok" })); await new Promise((r) => setTimeout(r, 260));
  const s2 = p.gs.innerHTML;
  await p.fire("input", p.target({ "data-mc44q": "", value: "" })); await new Promise((r) => setTimeout(r, 260));
  const prioOrder = [...o2.split('<section class="mc44-g">')[1].matchAll(/<td><span class="badge">(Rendah|Sedang|Tinggi)<\/span><\/td>/g)].map((x) => x[1]);
  report("koor-category-sort-search", [
    [rowsOf(k1).every((id) => ["id-03", "id-06", "id-09"].includes(id)) && rowsOf(k1).length === 3, "category filter", rowsOf(k1).join()],
    [o1[0] === "id-10", "sort oldest first (Baru group starts with the oldest)", o1[0]],
    [prioOrder.join() === "Tinggi,Tinggi,Sedang,Sedang,Rendah", "sort by priority Tinggi → Rendah", prioOrder.join()],
    [o3.slice(0, 5).join() === "id-01,id-10,id-02,id-03,id-04", "sort by title A–Z (locale id)", o3.join()],
    [rowsOf(s1).join() === "id-05", "search is case-insensitive over title/content/sender", rowsOf(s1).join()],
    [s2.includes("Tidak ada feedback yang cocok"), "empty result message"],
    [p.calls.join() === "GET feedback", "filters, sort and search make no request", p.calls.join()],
  ]);

  await p.fire("click", p.target({ "data-mc44id": "id-01" }));
  const d1 = p.gs.innerHTML;
  await p.fire("click", p.target({ "data-fst": "id-01" }, { inAct: true }));
  const d2 = p.gs.innerHTML;
  await p.fire("change", p.target({ "data-fst": "id-01", value: "Ditinjau" }));
  report("koor-detail-and-status-change", [
    [/<tr class="mc44-r open" data-mc44id="id-01"[^>]*aria-expanded="true"/.test(d1) && /<tr class="mc44-det"><td colspan="6">/.test(d1), "row click opens the detail row (6 columns)"],
    [d2 === d1, "clicks inside the action cell do not toggle the row"],
    [p.calls.join() === "GET feedback,PATCH feedback/id01", "status change: one PATCH, no reload", p.calls.join()],
    [groupsOf(p.gs.innerHTML).join() === "Baru:7,Ditinjau:3", "row moves to its new status group locally", groupsOf(p.gs.innerHTML).join()],
    [p.toasts.includes("Status diperbarui ✓"), "success toast"],
  ]);
}

{
  const rows = sample();
  const p = makePage({ koor: true, rows, patchFail: true });
  await p.zl(); await tick();
  await p.fire("change", p.target({ "data-fst": "id-01", value: "Selesai" }));
  report("koor-status-change-failure-keeps-status", [
    [rows[0].props.Status === "Baru" && groupsOf(p.gs.innerHTML).join() === "Baru:8,Ditinjau:2", "failed PATCH leaves the row unchanged", groupsOf(p.gs.innerHTML).join()],
    [p.toasts.includes("gagal"), "error toast shown"],
  ]);
}

{
  const p = makePage({ koor: false, rows: sample().slice(0, 4) });
  await p.zl(); await tick();
  const h = p.gs.innerHTML;
  report("volunteer-own-feedback-view", [
    [p.calls.join() === "GET feedback", "one GET (server still filters to own feedback)"],
    [!h.includes("<th>Pengirim</th>") && h.includes("<th>Tanggapan</th>") && !h.includes("data-fst=") && !h.includes("data-frep="), "no sender column, no status/tanggapan actions"],
    [p.card.tableToggle !== true, "no table toggle for non-coordinators"],
    [/<tr class="mc44-det" hidden><td colspan="5">/.test(h), "detail rows span 5 columns"],
  ]);
}

{
  const p = makePage({ koor: false, rows: [] });
  await p.zl(); await tick();
  report("empty-state", [[p.gs.innerHTML.includes("Belum ada feedback."), "empty state message"]]);
}

console.log(`\nMCFITUR-44: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
