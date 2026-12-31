// MCFITUR-69 — Relasi Donatur & Sponsor [MC-K06]: access, setup, form rules, paging, import, and export only with a
// one-time Koordinator approval. Part 1 calls the built artifact with an in-memory Notion and KV; Part 2 runs the real
// frontend functions of the decoded Fn. No production, no real Notion, e-mail or push.
// Run: node scripts/build.mjs && node alat-uji/mcfitur69/test-relasi.mjs     (--mutants: every fault must be detected)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { DEFAULT_FRAGMENT, parseFragment } from "../../scripts/asset-fn.mjs";
import { createNotion } from "./notion-relasi.mjs";

const SELF = fileURLToPath(import.meta.url), ROOT = path.resolve(path.dirname(SELF), "..", "..");
const MUTANTS = {
  "open-to-everyone": ['mt(t) || ae("Relasi Donatur', '1 || ae("Relasi Donatur'],
  "staff-deletes": ['qs(t) || ae("Hapus data', '1 || ae("Hapus data'],
  "anyone-sets-up": ['(te(t) || ae("Hanya Koordinator yang bisa menyiapkan', '(1 || ae("Hanya Koordinator yang bisa menyiapkan'],
  "duplicate-databases": ['old = kids.find(', 'old = 0 && kids.find('],
  "foreign-page": ['mc69Id(page.parent?.data_source_id) === mc69Id(ds) || ae(', '1 || ae('],
  "whole-table-sent": ["rows: hits.slice((page - 1) * size, page * size)", "rows: hits"],
  "phone-unchecked": ['|| se("Nomor HP tidak valid', '|| 1 || se("Nomor HP tidak valid'],
  "class-kept-for-external": ['((v.sumber = "Eksternal"), (v.kelas = ""))', '(v.sumber = "Eksternal")'],
  "import-duplicates": ["if (have.has(mc69Key(row))) {", "if (0) {"],
  "export-without-approval": ['(await mc69Requests(e)).some(mine) || ae(denied);', "", 'req = list.find(mine) || ae(denied),', "req = list.find(mine) || {},"],
  "export-list-not-marked": ['{ status: "dipakai", usedAt', "{ usedAt"],
  "export-used-mark-ignored": ["let [used] = mark.v,", "let [used] = [],"],
  "export-used-mark-not-written": ['if (!used && !(await mc35Put(e, "mc69_pakai:" + id, [use])))', "if (0)"],
  "export-simultaneous": ["mc69Claimed.has(id) && ae(denied);", ""],
  "generic-view-open-by-parent": ["if (!e.MC_KV) return;\n  let dbs = await mc69Dbs(e);", "if (!te(t) || !e.MC_KV) return;\n  let dbs = await mc69Dbs(e);"],
  "export-other-table": ["&& r.kind === kind && r.status", "&& r.status"],
  "export-other-person": ['r.email === ye(t.email) && r.kind === kind', "r.kind === kind"],
  "staff-approves": ['mc69Approver(t) || ae("Hanya Koordinator yang bisa memberi izin', '1 || ae("Hanya Koordinator yang bisa memberi izin'],
  "decided-twice": ['req.status === "menunggu" || se(', '1 || se('],
  "requests-leak": ["mc69Approver(t) || r.email === me).slice", "1 || r.email === me).slice"],
  "generic-view-open": ["await mc69NoBypass(e, t, d.id);", ""],
};
if (process.argv.includes("--mutants")) {
  const src = fs.readFileSync(path.join(ROOT, "dist/worker.js"), "utf8"), dir = fs.mkdtempSync(path.join(os.tmpdir(), "mc69-"));
  let missed = 0;
  for (const [name, reps] of Object.entries(MUTANTS)) {
    let s = src, ok = true;
    for (let i = 0; i < reps.length; i += 2) { ok = ok && s.split(reps[i]).length === 2; s = s.replace(reps[i], () => reps[i + 1]); }
    const file = path.join(dir, name + ".mjs");
    fs.writeFileSync(file, s);
    const r = ok ? spawnSync(process.execPath, [SELF], { env: { ...process.env, MC69_ARTIFACT: file }, encoding: "utf8" }) : null;
    const killed = !!r && r.status === 1 && /^FAIL/m.test(r.stdout);
    missed += killed ? 0 : 1;
    console.log(`${killed ? "KILLED  " : ok ? "SURVIVED" : "STALE   "}  mutant ${name}`);
  }
  fs.rmSync(dir, { recursive: true });
  console.log(`\nmutants: ${Object.keys(MUTANTS).length - missed}/${Object.keys(MUTANTS).length} detected`);
  process.exit(missed ? 1 : 0);
}

let failures = 0, total = 0;
const ck = (ok, label, info = "") => { total++; ok || failures++; console.log(`${ok ? "PASS" : "FAIL"}  ${label}${ok || info === "" ? "" : "  — " + info}`); };

// ------------------------------------------------------------------ Part 1: server
const { F, loadArtifact, scenario, warmup } = await import("../mcfitur34/lib.mjs");
const mod = process.env.MC69_ARTIFACT ? await import(pathToFileURL(process.env.MC69_ARTIFACT).href) : (await loadArtifact()).mod;
await warmup(mod);
const baseFetch = globalThis.fetch;
let N = createNotion();
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String(input?.url || input));
  if (url.host === "api.notion.com") {
    if (N.st.gate && url.pathname.endsWith("/query")) await N.st.gate();
    const body = typeof init.body === "string" ? JSON.parse(init.body) : {}, hit = N.handle((init.method || "GET").toUpperCase(), url.pathname, body);
    if (hit) return new Response(JSON.stringify(hit[0]), { status: hit[1], headers: { "content-type": "application/json" } });
  }
  return baseFetch(input, init);
};
const FIN = "Finance & Business Development";
const koor = F.KOOR, pic = F.user(2, "PIC", FIN), staff = F.user(3, "Staff", FIN), media = F.user(4, "PIC", "Media"), vol = F.user(5), staff2 = F.user(6, "Staff", FIN);
const ROW = { owner: "Ahmad Fulan", usaha: "Toko Berkah", bidang: "Kuliner", hp: "0812-3456-7890", provinsi: "Jawa Timur", kota: "Kab. Tulungagung", sumber: "AKBS", kelas: "AKBS Batch 5", status: "", pj: "Fulanah" };
const run = async (id, seed, body, { ready = true, keep = false } = {}) => {
  if (!keep) N = createNotion();
  const res = await scenario(id, [pic, staff, media, vol, staff2], seed, async (sc, k) => {
    const call = async (who, method, p, b) => sc.call(method, "/api/relasi" + p, { cookie: await sc.as(who), ...(b ? { body: b } : {}) });
    if (ready) k((await call(koor, "POST", "/setup", {})).status === 200, "setup");
    return body(call, k, sc);
  }, { mod });
  for (const c of res.checks) ck(c.ok, `${id}: ${c.label}`, c.info);
};

await run("setup", {}, async (call, k, sc) => {
  const a = await call(staff, "GET", "/donatur");
  k(a.status === 200 && a.json.ready === false && a.json.canSetup === false, "before setup the page says not ready", a.text.slice(0, 200));
  k((await call(staff, "POST", "/donatur", ROW)).status === 400, "adding before setup is refused");
  k((await call(pic, "POST", "/setup", {})).status === 403 && N.st.creates === 0, "only a Koordinator may create the databases");
  k((await call(koor, "POST", "/setup", {})).status === 200 && N.st.creates === 2, "two databases created", N.st.creates);
  k((await call(koor, "POST", "/setup", {})).status === 200 && N.st.creates === 2 && sc.kv.json("mc69_db")[0].sponsor, "a second press creates nothing", N.st.creates);
}, { ready: false });
await run("relink", {}, async (call, k, sc) => {
  const r = await call(koor, "POST", "/setup", {});
  k(r.status === 200 && N.st.creates === 2 && [...N.st.dbs.values()].some((d) => d.ds === sc.kv.json("mc69_db")[0].donatur), "lost settings: the existing databases are linked again", r.text + N.st.creates);
}, { ready: false, keep: true });

await run("access", {}, async (call, k) => {
  for (const [n, u, want] of [["Koordinator", koor, 200], ["PIC Finance", pic, 200], ["Staff Finance", staff, 200], ["PIC Media", media, 403], ["Volunteer", vol, 403]]) {
    k((await call(u, "GET", "/sponsor")).status === want, `${n} reads: ${want}`);
    k((await call(u, "POST", "/sponsor", { ...ROW, owner: n })).status === want, `${n} adds: ${want}`);
    k((await call(u, "GET", "/izin")).status === want, `${n} export requests: ${want}`);
  }
});

await run("form", {}, async (call, k) => {
  const add = await call(staff, "POST", "/donatur", ROW), id = add.json?.row?.id;
  k(add.status === 200 && add.json.row.status === "Belum dihubungi" && add.json.row.kelas === "AKBS Batch 5", "saved with the default contact status", add.text.slice(0, 300));
  k((await call(staff, "GET", "/sponsor")).json.total === 0, "donatur and sponsor are separate");
  for (const f of ["owner", "usaha", "bidang", "provinsi", "kota", "sumber"]) k((await call(staff, "POST", "/donatur", { ...ROW, [f]: " " })).status === 400, `${f} is required`);
  for (const hp of ["abc", "0812", "0812345678901234567"]) k((await call(staff, "POST", "/donatur", { ...ROW, hp })).status === 400, `phone ${hp} refused`);
  k((await call(staff, "POST", "/donatur", { ...ROW, status: "Lain" })).status === 400, "unknown contact status refused");
  const ext = await call(staff, "POST", "/donatur", { ...ROW, usaha: "Toko Dua", hp: "", sumber: "eksternal" });
  k(ext.json?.row?.sumber === "Eksternal" && ext.json.row.kelas === "" && ext.json.row.hp === "", "external source has no class; phone may be empty", ext.text.slice(0, 200));
  await call(staff, "POST", "/donatur", { ...ROW, usaha: "Toko Tiga", sumber: "ABS, Batch 2" });
  k((await call(staff, "GET", "/donatur?fresh=1")).json.sources.includes("ABS Batch 2"), "a new source becomes a choice");
  const st = await call(staff, "PATCH", "/donatur/" + id, { status: "Tertarik" });
  k(st.status === 200 && st.json.row.status === "Tertarik" && st.json.row.owner === ROW.owner && st.json.row.pj === "Fulanah", "changing the status keeps the other fields", st.text.slice(0, 200));
  k((await call(staff, "PATCH", "/sponsor/" + id, { status: "Menolak" })).status === 403, "a row of the other table is refused");
  k((await call(staff, "DELETE", "/donatur/" + id)).status === 403, "Staff cannot delete");
  k((await call(pic, "DELETE", "/donatur/" + id)).status === 200 && N.st.pages.get(id).trashed === true, "PIC Finance deletes to the Notion trash");
});

await run("logo", {}, async (call, k, sc) => {
  const id = (await call(staff, "POST", "/donatur", ROW)).json.row.id;
  const send = async (type, size) => {
    const fd = new FormData();
    fd.append("file", new File([new Uint8Array(size)], "logo.png", { type }));
    const res = await mod.default.fetch(new Request(F.ORIGIN + `/api/relasi/donatur/${id}/logo`, { method: "POST", headers: { Cookie: await sc.as(staff), "X-MC": "1", "CF-Connecting-IP": "203.0.113.7" }, body: fd }), sc.env, { waitUntil() {}, passThroughOnException() {} });
    return { status: res.status, json: await res.json() };
  };
  const ok = await send("image/png", 900);
  k(ok.status === 200 && ok.json.row.logo.startsWith("https://files.example.test/"), "logo saved", JSON.stringify(ok));
  k((await send("text/html", 900)).status === 400 && (await send("image/png", 5 * 1024 * 1024 + 1)).status === 400, "other file types and files over 5 MB refused");
});

await run("paging-and-import", {}, async (call, k) => {
  const rows = Array.from({ length: 23 }, (_, i) => ({ ...ROW, no: i + 2, owner: "Owner " + (i + 1), usaha: "Usaha " + (i + 1), kota: i < 3 ? "Kota Kediri" : ROW.kota }));
  k((await call(staff, "POST", "/donatur/impor", { rows })).status === 400, "more than 20 rows per request refused");
  await call(staff, "POST", "/donatur/impor", { rows: rows.slice(0, 20) });
  const two = await call(staff, "POST", "/donatur/impor", { rows: [...rows.slice(18), { ...ROW, no: 99, owner: "" }] });
  k(two.json.added === 3 && two.json.skipped === 2 && two.json.errors.length === 1 && two.json.errors[0].no === 99, "existing rows skipped, bad row reported with its number", two.text);
  const p1 = (await call(staff, "GET", "/donatur?fresh=1")).json, p3 = (await call(staff, "GET", "/donatur?page=3")).json;
  k(p1.rows.length === 10 && p1.total === 23 && p1.pages === 3 && p1.rows[0].owner === "Owner 23", "first page: 10 of 23, newest first", JSON.stringify([p1.rows.length, p1.total, p1.pages]));
  k(p3.rows.length === 3 && (await call(staff, "GET", "/donatur?page=99")).json.page === 3, "last page");
  k((await call(staff, "GET", "/donatur?size=5000")).json.rows.length === 10, "the browser cannot ask for the whole table");
  k((await call(staff, "GET", "/donatur?q=kediri")).json.total === 3, "search covers all pages");
});

await run("export-permission", {}, async (call, k, sc) => {
  await call(staff, "POST", "/donatur", ROW);
  const exp = (u, izin, kind = "donatur") => call(u, "POST", `/${kind}/ekspor`, { izin });
  k((await exp(staff, "")).status === 403 && (await exp(koor, "")).status === 403, "nobody exports without an approval, not even a Koordinator");
  k((await call(staff, "POST", "/izin", { kind: "donatur", alasan: " " })).status === 400, "a reason is required");
  const id = (await call(staff, "POST", "/izin", { kind: "donatur", alasan: "Rapat sponsor" })).json.request.id;
  k((sc.kv.json("notif:" + koor.email) || []).some((n) => /minta izin ekspor/.test(n.title)), "Koordinator is notified");
  k((await call(staff, "POST", "/izin", { kind: "donatur", alasan: "Lagi" })).status === 400, "one open request per table");
  k((await exp(staff, id)).status === 403, "waiting request cannot export");
  k((await call(pic, "POST", "/izin/" + id, { setuju: true })).status === 403 && (await call(staff, "POST", "/izin/" + id, { setuju: true })).status === 403, "PIC and Staff cannot approve");
  k((await call(staff2, "GET", "/izin")).json.requests.length === 0 && (await call(koor, "GET", "/izin")).json.requests.length === 1, "others do not see the request; Koordinator does");
  k((await call(koor, "POST", "/izin/" + id, { setuju: true })).status === 200, "Koordinator approves");
  k((await call(koor, "POST", "/izin/" + id, { setuju: false })).status === 400, "a decision is final");
  k((await exp(staff2, id)).status === 403 && (await exp(koor, id)).status === 403, "the approval belongs to the requester");
  k((await exp(staff, id, "sponsor")).status === 403, "the approval belongs to one table");
  N.st.failQuery = true;
  k((await exp(staff, id)).status >= 400, "Notion failure");
  N.st.failQuery = false;
  const ok = await exp(staff, id);
  k(ok.status === 200 && ok.json.rows.length === 1 && ok.json.rows[0].hp === ROW.hp, "export works once, also after a failed try", ok.text.slice(0, 200));
  k((await exp(staff, id)).status === 403, "the second export needs a new approval");
  k(sc.kv.json("mc69_izin").find((r) => r.id === id).status === "dipakai" && sc.kv.json("mc69_pakai:" + id)?.[0]?.count === 1, "the use is recorded in the list and in its own key");
  const twin = (await call(staff, "POST", "/izin", { kind: "donatur", alasan: "Bersamaan" })).json.request.id;
  await call(koor, "POST", "/izin/" + twin, { setuju: true });
  // both requests leave the Notion read at the same moment (or after 200 ms when only one of them gets that far)
  const waiting = [], open = () => waiting.splice(0).forEach((go) => go());
  N.st.gate = () => new Promise((go) => { waiting.push(go); waiting.length === 2 ? open() : setTimeout(open, 200); });
  const both = (await Promise.all([exp(staff, twin), exp(staff, twin)])).map((r) => r.status).sort();
  N.st.gate = null;
  k(both.join() === "200,403", "two simultaneous exports with one approval: only one passes", both.join());
  const no = (await call(staff, "POST", "/izin", { kind: "donatur", alasan: "Kedua" })).json.request.id;
  await call(koor, "POST", "/izin/" + no, { setuju: false });
  k((await exp(staff, no)).status === 403, "a rejected request cannot export");
  const g = await sc.call("GET", "/api/db/" + sc.kv.json("mc69_db")[0].donatur, { cookie: await sc.as(koor) });
  k(g.status === 403, "the generic database view (with its own export button) is closed", g.status);
});

// A simultaneous write of the shared list put a used approval back to "disetujui"; the request's own key still refuses it.
const LOST = "a".repeat(32);
await run("export-lost-update", { mc69_izin: [{ id: LOST, kind: "donatur", email: staff.email, name: "Staff", why: "Uji", at: "2026-12-30T00:00:00.000Z", status: "disetujui" }], ["mc69_pakai:" + LOST]: [{ usedAt: "2026-12-30T01:00:00.000Z", count: 7 }] }, async (call, k, sc) => {
  const res = await call(staff, "POST", "/donatur/ekspor", { izin: LOST });
  k(res.status === 403 && !res.json?.rows, "a used approval stays used after a lost list update", res.text.slice(0, 200));
  const rec = sc.kv.json("mc69_izin").find((r) => r.id === LOST);
  k(rec.status === "dipakai" && rec.count === 7, "the list is repaired", JSON.stringify(rec));
});

// The databases sit under a page that a Media PIC may open: the generic view must still refuse them.
await run("generic-view-by-parent", {}, async (call, k, sc) => {
  const ds = sc.kv.json("mc69_db")[0].donatur;
  N.st.parent = "42a66c0568f881a29f98d6c4490ac1ab"; // page of Divisi Media
  const g = await sc.call("GET", "/api/db/" + ds, { cookie: await sc.as(media) });
  k(g.status === 403 && /Relasi Donatur/.test(g.text), "the generic view refuses every level, also through an open parent page", g.status + " " + g.text.slice(0, 200));
});

// ------------------------------------------------------------------ Part 2: frontend functions
const parsed = parseFragment(fs.readFileSync(DEFAULT_FRAGMENT)), app = Buffer.from(parsed.decoded ?? parsed.text ?? parsed.source).toString("utf8");
const block = app.slice(app.indexOf("/* ===== MCFITUR-69: Relasi"), app.indexOf("async function mc69Page("));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`), cx = vm.createContext({ r: esc, k: esc });
vm.runInContext(block + ";globalThis.X={mc69Wa,mc69WaBtn,mc69Map,mc69Tbl}", cx);
const { mc69Wa, mc69WaBtn, mc69Map, mc69Tbl } = cx.X;
for (const [v, want] of [["0812-3456-7890", "6281234567890"], ["+62 812 3456 7890", "6281234567890"], ["+62 0812 3456 7890", "6281234567890"], ["81234567890", "6281234567890"], ["", ""], ["12", ""]]) ck(mc69Wa(v) === want, `wa.me number for "${v}"`, mc69Wa(v));
ck(/href="https:\/\/wa\.me\/6281234567890"/.test(mc69WaBtn(ROW)) && !/text=/.test(mc69WaBtn(ROW)), "WhatsApp button opens the owner's chat without a preset message");
const mp = mc69Map([{ "NAMA LENGKAP OWNER": "A", "Nama Usaha": "B", Bidang: "C", "Kabupaten/Kota": "D", Provinsi: "E", Sumber: "AKBS", WhatsApp: 628123456789 }, { "NAMA LENGKAP OWNER": "", "Nama Usaha": "" }]);
ck(mp.missing.length === 0 && mp.rows.length === 1 && mp.rows[0].hp === "628123456789" && mp.rows[0].no === 2, "import recognises column names and skips empty rows", JSON.stringify(mp));
ck(mc69Map([{ Nama: "A" }]).missing.includes("Nama Usaha"), "missing columns are named");
const html = mc69Tbl({ rows: [{ ...ROW, id: "1", owner: "<img src=x onerror=1>", status: "Tertarik" }], statuses: ["Tertarik"], all: 1, total: 1, page: 1, pages: 1, size: 10, canDelete: false });
ck(!html.includes("<img src=x") && html.includes("data-nopg") && !html.includes("data-del69"), "table escapes data, uses its own pager, hides Hapus from Staff");
ck(app.includes('l==="relasi"?await mc69Page(n)') && app.includes('a.isFinance&&t.push({g:"Kegiatan & Keuangan",href:"#/relasi"') && /\{v:"70",[^{]*Relasi Donatur/.test(app), "route, menu and what's-new entry");

console.log(`\n${total - failures}/${total} checks passed`);
process.exit(failures ? 1 : 0);
