// MCFITUR-61 — offline tests: standard notulensi page format and automatic invitation number
// ("NNN/UND/<CODE>/MC/<ROMAN MONTH>/<YEAR>"), for both creation paths (POST /api/meetings and
// POST /api/meetings/:id/notulensi { action: "create" }).
// Part 1 evaluates src/legacy/27-mc61-notulensi-format.js alone (unit level). Part 2 runs the built artifact with the
// MCFITUR-33/34 mocks plus a scripted Notion "Notulensi Rapat" data source. No production, no real Notion, Google,
// Zoom, email or push.
// Run: node scripts/build.mjs && node alat-uji/mcfitur61/test-format-notulensi.mjs
// Mutants: MC61_MUTANT=<name> applies one deliberate fault to the fragment source in Part 1 (see MUTANTS below);
// node alat-uji/mcfitur61/test-format-notulensi.mjs --mutants runs every mutant and expects each to be detected.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const FRAG = path.join(ROOT, "src/legacy/27-mc61-notulensi-format.js");
const EE = "42a66c05-68f8-814f-a840-000b0b87f646"; // "Notulensi Rapat" data source (03-notion-database-ids.js, Ee)

const MUTANTS = {
  "code-fallback": ['MC61_CODES[divKey] || "KOOR"', 'MC61_CODES[divKey] || "ADM"'],
  "project-code": ["projectName != null ? mc61ProjectCode(projectName)", "projectName ? mc61ProjectCode(projectName)"],
  "project-reserved": ['code + "1"', "code"],
  "project-single-word": [".slice(0, 3) || letters", ".slice(0, 1) || letters"],
  "project-digits": ["digits = digits.slice(-2)", "digits = digits.slice(0, 2)"],
  "project-apostrophe": [".replace(/['\\u2019`]/g, \"\")", ""],
  "project-overflow": ["(letters = letters.slice(0, 6 - digits.length))", "0"],
  "project-diacritics": ['.replace(/[\\u0300-\\u036f]/g, "")', ""],
  "no-increment": ["String(max + 1)", "String(max)"],
  "no-padding": ['.padStart(3, "0")', ""],
  "roman-off-by-one": ["MC61_ROMAN[+mo - 1]", "MC61_ROMAN[+mo]"],
  "year-filter": ["`${+y - 1}-12-31T17:00:00.000Z`", "`${y}-01-01T00:00:00.000Z`"],
  "ignores-year": ["[IVX]+\\\\/${y}\\\\b", "[IVX]+\\\\/\\\\d{4}\\\\b"],
  "day-name": ["MC61_DAYS[d.getUTCDay()]", "MC61_DAYS[d.getUTCDay() % 6]"],
  "no-warning": ['warnings && warnings.push("Nomor undangan', 'warnings && 0 && warnings.push("Nomor undangan'],
  "keterangan-prefix": ["`No. Undangan: ${number}\\n`", "`${number}\\n`"],
  "header-chair": ["`Ketua Rapat : ${o.chair", "`Ketua Rapat : ${o.title"],
  "attendees-dropped": ["...mc61AttendanceRows(o.attendees)", "[\"\", \"\"]"],
  "attendees-no-name": ["(p && p.name) || a", "a"],
  "attendees-no-cap": ["list.slice(0, MC61_MAX_ATTENDEE_ROWS)", "list"],
  "discussion-width": ["mc61Table(\n      5,", "mc61Table(\n      4,"],
};

if (process.argv.includes("--mutants")) {
  let missed = 0;
  for (const name of Object.keys(MUTANTS)) {
    const r = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--unit-only"], { env: { ...process.env, MC61_MUTANT: name }, encoding: "utf8" });
    const killed = r.status === 1; // 2 = mutant anchor missing (counted as SURVIVED so a stale anchor is noticed)
    missed += killed ? 0 : 1;
    console.log(`${killed ? "KILLED " : "SURVIVED"}  mutant ${name}`);
  }
  console.log(`\nmutants: ${Object.keys(MUTANTS).length - missed}/${Object.keys(MUTANTS).length} detected`);
  process.exit(missed ? 1 : 0);
}

let failures = 0, total = 0;
const ck = (ok, label, info = "") => {
  total++;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${!ok && info !== "" ? "  — " + info : ""}`);
  return ok;
};
const cellText = (row) => row.table_row.cells.map((c) => c.map((t) => t.text.content).join(""));
const tableRows = (b) => b.table.children.map(cellText);

// ------------------------------------------------------------------ Part 1: fragment unit tests
let src = fs.readFileSync(FRAG, "utf8");
const mutant = process.env.MC61_MUTANT;
if (mutant) {
  const [a, b] = MUTANTS[mutant] || [];
  if (!a || !src.includes(a)) { console.error("unknown mutant or anchor missing: " + mutant); process.exit(2); }
  src = src.replace(a, b);
}
const ctx = vm.createContext({ Ee: EE });
vm.runInContext(src + "\n;globalThis.__mc61 = { mc61Code, mc61DateLabel, mc61Location, mc61NextNumber, mc61Blocks, mc61Prepare, MC61_PLATFORM_LABELS, mc61Attendees };", ctx);
const U = ctx.__mc61;

const page = (k) => ({ properties: { Keterangan: { rich_text: [{ plain_text: k }] } } });
const fakeNotion = (results, calls = []) => ({
  query: async (ds, opts) => { calls.push({ ds, opts }); if (results instanceof Error) throw results; return { results, next_cursor: null }; },
});

console.log("— Part 1: fragment 27-mc61-notulensi-format.js —");
{
  const codes = ["admin-komunitas", "finance", "program", "media", "komunitas", "multimedia"].map((k) => U.mc61Code(k, null));
  ck(codes.join(",") === "ADM,FIN,PRG,MED,KOM,MMD", "division keys map to ADM/FIN/PRG/MED/KOM/MMD", codes.join(","));
  ck(U.mc61Code(undefined, null) === "KOOR" && U.mc61Code("", undefined) === "KOOR" && U.mc61Code("tidak-ada", null) === "KOOR", "no or unknown division → KOOR");
  const pc = (n) => U.mc61Code("finance", n);
  const cases = [
    ["Pesantren Kilat Muamalah", "PKM"], ["Kajian Ramadhan 2027", "KR2027"], ["Ramadhan 2027", "RAM27"], ["Ramadhan", "RAM"],
    ["seminar   fiqih-muamalah", "SFM"], ["Ta'lim Ākhir Pekan", "TAP"], ["Program Rapat Gabungan", "PRG1"], ["Media Edukasi Dakwah", "MED1"],
    ["Satu Dua Tiga Empat Lima Enam Tujuh", "SDTELE"], ["Gerakan Wakaf Produktif Nasional Indonesia 2026", "GWPN26"], ["", "PRJ"], ["!!!", "PRJ"],
  ];
  const got = cases.map(([n]) => pc(n));
  ck(JSON.stringify(got) === JSON.stringify(cases.map((c) => c[1])), "project code from the project name (initials, numbers, cap 6, reserved codes avoided, fallback PRJ)", JSON.stringify(got));
}
{
  const l = U.mc61DateLabel("2026-12-16", "14:00");
  ck(l === "Rabu, 16 Desember 2026 \xB7 14.00 WIB", "date label: Indonesian day + date + time WIB", l);
  ck(U.mc61DateLabel("2027-01-03", "") === "Minggu, 3 Januari 2027", "date label without time", U.mc61DateLabel("2027-01-03", ""));
  ck(U.mc61DateLabel("2026-12-19", "08:05") === "Sabtu, 19 Desember 2026 \xB7 08.05 WIB", "Saturday is named Sabtu", U.mc61DateLabel("2026-12-19", "08:05"));
  ck(U.mc61DateLabel("16/12/2026", "10:00") === "16/12/2026", "unparseable date returned unchanged");
  ck(U.mc61Location("Zoom", "https://zoom.us/j/1", "") === "Zoom — https://zoom.us/j/1", "online location = platform — link");
  ck(U.mc61Location("Offline / tatap muka", "", "Masjid Raya") === "Masjid Raya", "offline location = place only");
  ck(U.mc61Location("", "", "") === "-", "empty location → -");
}
{
  const calls = [];
  const n = fakeNotion([
    page("No. Undangan: 001/UND/ADM/MC/XI/2026\nJadwal: …"),
    page("No. Undangan: 003/UND/ADM/MC/XII/2026\nJadwal: …"),
    page("No. Undangan: 009/UND/FIN/MC/XII/2026"), // other code (defensive: the filter already excludes it)
    page("No. Undangan: 007/UND/ADM/MC/XII/2025"), // previous year
    page("Jadwal: tanpa nomor"),
    { properties: {} },
  ], calls);
  const num = await U.mc61NextNumber(n, "ADM", "2026-12-17");
  ck(num === "004/UND/ADM/MC/XII/2026", "next number = highest of same code and year + 1, zero-padded, roman month", num);
  const f = calls[0]?.opts?.filter?.and || [];
  ck(calls.length === 1 && calls[0].ds === EE && calls[0].opts.all === true, "one paginated query on the Notulensi Rapat data source", JSON.stringify(calls.map((c) => c.ds)));
  ck(f[0]?.property === "Keterangan" && f[0]?.rich_text?.contains === "/UND/ADM/MC/", "filter: Keterangan contains the code tag", JSON.stringify(f[0]));
  ck(f[1]?.timestamp === "created_time" && f[1]?.created_time?.on_or_after === "2025-12-31T17:00:00.000Z", "filter: created since 1 January 00:00 WIB of the issue year", JSON.stringify(f[1]));
  ck((await U.mc61NextNumber(fakeNotion([]), "KOOR", "2027-03-02")) === "001/UND/KOOR/MC/III/2027", "first number of a year starts at 001");
  ck((await U.mc61NextNumber(fakeNotion([page("No. Undangan: 999/UND/PRJ/MC/I/2027")]), "PRJ", "2027-01-05")) === "1000/UND/PRJ/MC/I/2027", "numbers beyond 999 keep counting");
}
{
  const b = U.mc61Blocks({ title: "Rapat Pekanan", number: "002/UND/MED/MC/XII/2026", dateLabel: "Rabu, 16 Desember 2026 \xB7 14.00 WIB", location: "Zoom — https://zoom.us/j/1", agenda: "Evaluasi konten", chair: "Koordinator Uji" });
  const kinds = b.map((x) => x.type + (x.type === "heading_3" ? ":" + x.heading_3.rich_text[0].text.content : "")).join(" | ");
  ck(kinds === "table | heading_3:Pembahasan | table | heading_3:Kesimpulan/Catatan Tambahan | table | heading_3:Kehadiran Peserta Rapat | table | heading_3:Dokumentasi Rapat | paragraph", "section order matches the owner's template", kinds);
  const h = tableRows(b[0]);
  ck(b[0].table.table_width === 2 && h.length === 3 && h.every((r) => r.length === 2), "header table is 2 columns × 3 rows", JSON.stringify(h));
  ck(JSON.stringify(h) === JSON.stringify([
    ["Nama Rapat : Rapat Pekanan", "Nomor Undangan Rapat : 002/UND/MED/MC/XII/2026"],
    ["Hari & Tanggal : Rabu, 16 Desember 2026 \xB7 14.00 WIB", "Tempat & Lokasi : Zoom — https://zoom.us/j/1"],
    ["Agenda Rapat : Evaluasi konten", "Ketua Rapat : Koordinator Uji"],
  ]), "header cells: Nama, Nomor Undangan, Hari & Tanggal, Tempat & Lokasi, Agenda, Ketua Rapat", JSON.stringify(h));
  const p = tableRows(b[2]);
  ck(b[2].table.table_width === 5 && b[2].table.has_column_header === true && JSON.stringify(p[0]) === JSON.stringify(["No.", "Rincian Pembahasan", "Rencana Tindak Lanjutan", "Batas Waktu", "Penanggung Jawab"]), "Pembahasan table: 5 columns with the template header", JSON.stringify(p[0]));
  ck(p.length === 5 && p.slice(1).every((r, i) => r[0] === String(i + 1) && r.slice(1).every((c) => c === "")), "Pembahasan has 4 numbered empty rows", JSON.stringify(p.slice(1)));
  ck(JSON.stringify(tableRows(b[4])) === JSON.stringify([["Catatan Tambahan/Simpulan"], [""]]), "Kesimpulan table: header + 1 empty row");
  ck(JSON.stringify(tableRows(b[6])) === JSON.stringify([["Hadir", "Tidak Hadir"], ["", ""]]), "Kehadiran table: Hadir | Tidak Hadir + 1 empty row");
  ck(b.every((x) => x.type !== "table" || x.table.children.every((r) => r.table_row.cells.length === x.table.table_width)), "every row has exactly table_width cells (Notion API requirement)");
  const long = U.mc61Blocks({ title: "x".repeat(5000) });
  ck(cellText(long[0].table.children[0])[0].length <= 1900, "cell text is capped at 1,900 characters (Notion 2,000 limit)");
  const empty = tableRows(U.mc61Blocks({})[0]);
  ck(empty.flat().every((c) => / : -$/.test(c)), "missing values render as \"-\"", JSON.stringify(empty));
}
{
  const names = U.mc61Attendees(
    ["Ani@Example.test", "budi@example.test", "ani@example.test"],
    [{ name: "Ani Rahma", email: "ani@example.test" }, { name: "Citra", wa: "0812-1" }, { name: "", wa: "0813" }, { name: "Citra lagi", wa: "08121" }, "bukan objek"],
  );
  ck(JSON.stringify(names) === JSON.stringify(["Ani Rahma", "budi@example.test", "Citra", "0813"]), "invited participants: invitee name for an e-mail, e-mail otherwise, WA-only invitees, no duplicates", JSON.stringify(names));
  ck(U.mc61Attendees(undefined, null).length === 0, "no participants → empty list");
  const att = tableRows(U.mc61Blocks({ attendees: ["Ani Rahma", "Budi"] })[6]);
  ck(JSON.stringify(att) === JSON.stringify([["Hadir", "Tidak Hadir"], ["Ani Rahma", ""], ["Budi", ""]]), "invited participants prefilled in the Hadir column, one per row", JSON.stringify(att));
  const many = tableRows(U.mc61Blocks({ attendees: Array.from({ length: 75 }, (_, i) => "P" + i) })[6]);
  ck(many.length === 62 && many[61][0] === "\u2026 dan 15 peserta lain", "attendance table capped at 60 names plus a remainder row (Notion 100-row limit)", many.length + " " + JSON.stringify(many[61]));
}
{
  const w = [];
  const r = await U.mc61Prepare(fakeNotion(new Error("Notion 503")), { code: "ADM", issueDate: "2026-12-17", title: "Rapat" }, w);
  ck(r.number === "" && r.keteranganPrefix === "" && /Nomor Undangan Rapat : -$/.test(tableRows(r.blocks[0])[0][1]), "numbering failure: page still formatted, number shown as \"-\"", JSON.stringify(r).slice(0, 160));
  ck(w.length === 1 && /Nomor undangan notulensi belum bisa dibuat: Notion 503/.test(w[0]), "numbering failure is reported as a warning", JSON.stringify(w));
  const ok = await U.mc61Prepare(fakeNotion([]), { code: "MMD", issueDate: "2026-12-17" }, []);
  ck(ok.keteranganPrefix === "No. Undangan: 001/UND/MMD/MC/XII/2026\n", "Keterangan prefix line carries the number", JSON.stringify(ok.keteranganPrefix));
  ck(U.MC61_PLATFORM_LABELS.zoom === "Zoom" && U.MC61_PLATFORM_LABELS.offline === "Offline / tatap muka", "platform labels match the meeting form");
}

if (process.argv.includes("--unit-only") || mutant) {
  console.log(`\nunit: ${total - failures}/${total} PASS`);
  process.exit(failures ? 1 : 0);
}

// ------------------------------------------------------------------ Part 2: built artifact, both creation paths
console.log("\n— Part 2: built artifact (offline mocks) —");
const { F, loadArtifact, scenario, warmup, net } = await import("../mcfitur34/lib.mjs");
const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

// Scripted Notion "Notulensi Rapat" data source in front of the shared offline router.
const nt = { existing: [], created: [], queries: [], failQuery: false };
const baseFetch = globalThis.fetch;
const isEe = (s) => s.replace(/-/g, "").includes(EE.replace(/-/g, ""));
const JR = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String((input && input.url) || input));
  const method = (init.method || "GET").toUpperCase();
  if (url.host === "api.notion.com") {
    if (method === "GET" && /^\/v1\/data_sources\//.test(url.pathname) && isEe(url.pathname))
      return JR({ object: "data_source", id: EE, properties: {
        Nama: { type: "title" }, Tanggal: { type: "date" }, Keterangan: { type: "rich_text" },
        "Divisi/Event": { type: "multi_select", multi_select: { options: [] } } } });
    if (method === "POST" && /\/query$/.test(url.pathname) && isEe(url.pathname)) {
      nt.queries.push(JSON.parse(init.body || "{}"));
      if (nt.failQuery) return JR({ object: "error", status: 400, code: "validation_error", message: "mock query failure" }, 400);
      return JR({ object: "list", results: nt.existing.map(page), has_more: false, next_cursor: null });
    }
    if (method === "POST" && url.pathname === "/v1/pages") {
      const body = JSON.parse(init.body || "{}");
      if (isEe(String(body.parent?.data_source_id || ""))) {
        const id = "6161616161616161616161616161616" + nt.created.length;
        nt.created.push(body);
        return JR({ object: "page", id, url: "https://www.notion.so/" + id, properties: {} });
      }
    }
  }
  return baseFetch(input, init);
};

const koor = F.KOOR, pic = F.user(2, "PIC", "Media"), vol = F.user(3);
const people = [pic, vol];
const reset = (existing = [], failQuery = false) => Object.assign(nt, { existing, created: [], queries: [], failQuery });
const ket = (b) => b.properties?.Keterangan?.rich_text?.[0]?.text?.content || "";
const today = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
const romanNow = () => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][+today().slice(5, 7) - 1];
const headerOf = (body) => tableRows(body.children[0]);

let scenarios = 0, scenFail = 0;
const run = async (id, seed, body, kvOpts) => {
  const r = await scenario(id, people, seed, body, { mod, kvOpts });
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  scenFail += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const meeting = (extra = {}) => ({ title: "Rapat Evaluasi Media", date: "2027-02-10", time: "19:30", duration: 60, platform: "offline", location: "Sekretariat MC", agenda: "Evaluasi konten Januari", ...extra });

await run("create-meeting-division-media", {}, async (sc, ck) => {
  const y = today().slice(0, 4);
  reset([`No. Undangan: 004/UND/MED/MC/${romanNow()}/${y}`, `No. Undangan: 002/UND/MED/MC/I/${y}`]);
  const r = await sc.call("POST", "/api/meetings", { cookie: await sc.as(koor), body: { values: meeting({ divisi: "media" }) } });
  const want = `005/UND/MED/MC/${romanNow()}/${y}`;
  ck(r.status === 200 && r.json?.notulensi?.id, "meeting created with a notulensi page", r.status + " " + JSON.stringify(r.json).slice(0, 200));
  ck(r.json?.notulensi?.number === want, "response carries the invitation number", r.json?.notulensi?.number);
  const b = nt.created[0] || {};
  ck(nt.created.length === 1 && nt.queries.length === 1, "one numbering query and one page creation", `${nt.queries.length}/${nt.created.length}`);
  ck(ket(b).startsWith(`No. Undangan: ${want}\nJadwal: 2027-02-10 19:30 WIB (60 menit)`), "Keterangan starts with the number, existing lines kept", JSON.stringify(ket(b)));
  ck(/Dibuat oleh: Koordinator Uji$/.test(ket(b)), "Keterangan still ends with \"Dibuat oleh\"", JSON.stringify(ket(b)));
  ck(JSON.stringify(b.properties?.["Divisi/Event"]) === JSON.stringify({ multi_select: [{ name: "Media" }] }), "page filed under the division category (Divisi/Event)", JSON.stringify(b.properties?.["Divisi/Event"]));
  const h = headerOf(b);
  ck(JSON.stringify(h) === JSON.stringify([
    ["Nama Rapat : Rapat Evaluasi Media", `Nomor Undangan Rapat : ${want}`],
    ["Hari & Tanggal : Rabu, 10 Februari 2027 \xB7 19.30 WIB", "Tempat & Lokasi : Sekretariat MC"],
    ["Agenda Rapat : Evaluasi konten Januari", "Ketua Rapat : Koordinator Uji"],
  ]), "page header follows the standard format (creator is Ketua Rapat)", JSON.stringify(h));
  ck(b.children?.length === 9 && !JSON.stringify(b.children).includes("Hasil Rapat"), "standard body replaces the old Informasi/Hasil/Tindak Lanjut layout");
});

await run("create-meeting-with-participants", {}, async (sc, ck) => {
  reset([]);
  const r = await sc.call("POST", "/api/meetings", { cookie: await sc.as(koor), body: { values: meeting({ platform: "link", manualLink: "https://meet.example.test/x", location: "", attendees: [pic.email, vol.email], invitees: [{ name: "Tamu Luar", wa: "08123456789" }] }) } });
  const att = nt.created[0] ? tableRows(nt.created[0].children[6]) : [];
  ck(r.status === 200 && JSON.stringify(att.map((x) => x[0])) === JSON.stringify(["Hadir", pic.email, vol.email, "Tamu Luar"]), "invited participants listed under Hadir", r.status + " " + JSON.stringify(att));
  ck(headerOf(nt.created[0] || { children: [{ table: { children: [] } }] })[1]?.[1] === "Tempat & Lokasi : Link lain \u2014 https://meet.example.test/x", "online location shows platform and link", JSON.stringify(headerOf(nt.created[0] || { children: [{ table: { children: [] } }] })[1]));
});

await run("create-meeting-no-division-koor", {}, async (sc, ck) => {
  reset([]);
  const r = await sc.call("POST", "/api/meetings", { cookie: await sc.as(koor), body: { values: meeting({ title: "Rapat Pengurus" }) } });
  ck(r.status === 200 && /^001\/UND\/KOOR\/MC\/[IVX]+\/\d{4}$/.test(r.json?.notulensi?.number || ""), "meeting without division → KOOR, starts at 001", r.json?.notulensi?.number);
  ck(nt.queries[0]?.filter?.and?.[0]?.rich_text?.contains === "/UND/KOOR/MC/", "numbering query is filtered by code", JSON.stringify(nt.queries[0]?.filter));
});

await run("create-meeting-numbering-fails", {}, async (sc, ck) => {
  reset([], true);
  const r = await sc.call("POST", "/api/meetings", { cookie: await sc.as(koor), body: { values: meeting({ divisi: "finance" }) } });
  ck(r.status === 200 && r.json?.notulensi?.id && r.json.notulensi.number === null, "numbering failure still creates the meeting and notulensi", JSON.stringify(r.json?.notulensi));
  ck((r.json?.warnings || []).some((w) => /Nomor undangan notulensi belum bisa dibuat/.test(w)), "warning shown to the creator", JSON.stringify(r.json?.warnings));
  ck(ket(nt.created[0] || {}).startsWith("Jadwal: "), "Keterangan without a number line", JSON.stringify(ket(nt.created[0] || {})));
});

await run("create-meeting-notulensi-off", {}, async (sc, ck) => {
  reset([]);
  const r = await sc.call("POST", "/api/meetings", { cookie: await sc.as(koor), body: { values: meeting({ notulensi: false }) } });
  ck(r.status === 200 && !r.json?.notulensi && nt.queries.length === 0 && nt.created.length === 0, "notulensi disabled → no numbering query, no page", `${nt.queries.length}/${nt.created.length}`);
});

const MEET = "mc61evt0001";
const meetingKey = "meet:" + MEET;
const projectKey = "proj:" + F.PID;
const projectFixture = F.project([pic], { name: "Kajian Ramadhan 2027" });
const projectReadAttempts = (kv) => kv.stats.log.filter(({ op, cat }) =>
  cat === "proj:*" && (op === "get" || op === "getWithMetadata")).length;
const record = (extra = {}) => ({ attendees: [pic.email], invitees: [{ name: "PIC Media Uji", email: pic.email }],  calendarId: "primary", by: koor.email, byName: "Ketua Pembuat", division: "finance", title: "Rapat Anggaran", date: "2027-03-04", time: "09:00", duration: 90, platform: "zoom", location: "", agenda: "RAB Ramadhan", link: "https://zoom.us/j/999", notulensiId: null, ...extra });

await run("notulensi-create-action-division", { ["meet:" + MEET]: record() }, async (sc, ck) => {
  const y = today().slice(0, 4);
  reset([`No. Undangan: 011/UND/FIN/MC/I/${y}`]);
  const r = await sc.call("POST", `/api/meetings/${MEET}/notulensi`, { cookie: await sc.as(koor), body: { action: "create" } });
  const want = `012/UND/FIN/MC/${romanNow()}/${y}`;
  ck(r.status === 200 && r.json?.ok && r.json.notulensiId, "notulensi created for an existing meeting", r.status + " " + r.text.slice(0, 200));
  ck(r.json?.invitationNumber === want && Array.isArray(r.json?.warnings) && r.json.warnings.length === 0, "response carries the invitation number", JSON.stringify(r.json));
  const h = headerOf(nt.created[0] || { children: [{ table: { children: [] } }] });
  ck(h[2]?.[1] === "Ketua Rapat : Ketua Pembuat", "Ketua Rapat = meeting creator recorded on the meeting", JSON.stringify(h[2]));
  ck(h[1]?.[0] === "Hari & Tanggal : Kamis, 4 Maret 2027 \xB7 09.00 WIB" && h[1]?.[1] === "Tempat & Lokasi : Zoom — https://zoom.us/j/999", "date and online location from the stored meeting", JSON.stringify(h[1]));
  ck(ket(nt.created[0] || {}).startsWith(`No. Undangan: ${want}\nJadwal: 2027-03-04 09:00 WIB (90 menit)`), "Keterangan prefixed with the number", JSON.stringify(ket(nt.created[0] || {})));
  ck(JSON.stringify(tableRows((nt.created[0] || { children: [] }).children?.[6] || { table: { children: [] } })) === JSON.stringify([["Hadir", "Tidak Hadir"], ["PIC Media Uji", ""]]), "stored meeting participants prefilled by invitee name");
  ck(sc.kv.json("meet:" + MEET)?.notulensiId === r.json.notulensiId, "meeting record stores the new notulensi id");
});

await run("notulensi-create-action-project", {
  [meetingKey]: record({ project: F.PID, projectName: "Pesantren Kilat Muamalah", division: null }),
  [projectKey]: projectFixture,
}, async (sc, ck) => {
  reset([]);
  const r = await sc.call("POST", `/api/meetings/${MEET}/notulensi`, { cookie: await sc.as(koor), body: { action: "create" } });
  ck(r.status === 200 && /^001\/UND\/PKM\/MC\//.test(r.json?.invitationNumber || ""), "project meeting record → code from the stored project name", r.json?.invitationNumber);
  ck(projectReadAttempts(sc.kv) === 0, "stored project name requires no project KV read", projectReadAttempts(sc.kv));
});

for (const { suffix, project, kvOpts } of [
  { suffix: "", project: { [projectKey]: projectFixture } },
  { suffix: "-missing-project", project: {} },
  { suffix: "-corrupt-project", project: { [projectKey]: "{invalid JSON" } },
  { suffix: "-failed-project-read", project: { [projectKey]: projectFixture }, kvOpts: {
    faults: { get: (key) => key === projectKey, getWithMetadata: (key) => key === projectKey },
  } },
]) {
  await run("notulensi-create-action-project-without-name" + suffix, {
    [meetingKey]: record({ project: F.PID, division: null }),
    ...project,
  }, async (sc, ck) => {
    reset([]);
    const r = await sc.call("POST", `/api/meetings/${MEET}/notulensi`, { cookie: await sc.as(koor), body: { action: "create" } });
    ck(r.status === 200 && /^001\/UND\/PRJ\/MC\//.test(r.json?.invitationNumber || ""), "record without projectName → PRJ", r.json?.invitationNumber);
    // The shared mock logs failed attempts as well as successful reads.
    ck(projectReadAttempts(sc.kv) === 0, "no project KV read attempted", projectReadAttempts(sc.kv));
    ck(nt.queries.length === 1 && nt.created.length === 1 && nt.queries[0]?.filter?.and?.[0]?.rich_text?.contains === "/UND/PRJ/MC/",
      "one PRJ numbering query and one Notion page creation", `${nt.queries.length}/${nt.created.length}`);
    ck(Boolean(r.json?.notulensiId) && sc.kv.json(meetingKey)?.notulensiId === r.json.notulensiId,
      "meeting record links to the new notulensi");
  }, kvOpts);
}

await run("create-project-meeting", { ["proj:" + F.PID]: F.project([pic, vol], { name: "Pesantren Kilat Muamalah" }), projidx: [F.PID] }, async (sc, ck) => {
  reset([]);
  const r = await sc.call("POST", `/api/projects/${F.PID}/rapat`, { cookie: await sc.as(koor), body: { values: meeting({ title: "Rapat Panitia PKM" }) } });
  ck(r.status === 200 && /^001\/UND\/PKM\/MC\/[IVX]+\/\d{4}$/.test(r.json?.notulensi?.number || ""), "project meeting (POST /api/projects/:id/rapat) → project code PKM", r.status + " " + JSON.stringify(r.json?.notulensi || r.json).slice(0, 200));
  ck(nt.queries[0]?.filter?.and?.[0]?.rich_text?.contains === "/UND/PKM/MC/", "numbering query uses the project code", JSON.stringify(nt.queries[0]?.filter?.and?.[0]));
});

await run("notulensi-create-action-denied", { [meetingKey]: record() }, async (sc, ck) => {
  reset([]);
  const r = await sc.call("POST", `/api/meetings/${MEET}/notulensi`, { cookie: await sc.as(vol), body: { action: "create" } });
  ck(r.status === 403 && nt.queries.length === 0 && nt.created.length === 0, "unauthorised member: denied before any numbering query", `${r.status} ${nt.queries.length}/${nt.created.length}`);
});

await run("notulensi-create-action-project-denied", {
  [meetingKey]: record({ project: F.PID, division: null }),
  [projectKey]: projectFixture,
}, async (sc, ck) => {
  reset([]);
  const originalMeeting = sc.kv.store.get(meetingKey);
  const r = await sc.call("POST", `/api/meetings/${MEET}/notulensi`, { cookie: await sc.as(vol), body: { action: "create" } });
  const notionWrites = Object.keys(net.n).filter((key) => /^notion (?:POST \/pages|PATCH |DELETE )/.test(key));
  ck(r.status === 403, "unauthorised project meeting request returns 403", r.status);
  ck(projectReadAttempts(sc.kv) === 0, "denied before any project KV read", projectReadAttempts(sc.kv));
  ck(nt.queries.length === 0 && nt.created.length === 0 && notionWrites.length === 0,
    "denied before any numbering query or Notion write", `${nt.queries.length}/${nt.created.length}/${notionWrites.length}`);
  ck(sc.kv.stats.ops.put.attempt === 0 && sc.kv.stats.ops.delete.attempt === 0 && sc.kv.store.get(meetingKey) === originalMeeting,
    "denied without attempting a KV mutation or changing the meeting record");
});

await run("notulensi-remove-unchanged", { ["meet:" + MEET]: record({ notulensiId: "61616161616161616161616161616199" }) }, async (sc, ck) => {
  reset([]);
  const r = await sc.call("POST", `/api/meetings/${MEET}/notulensi`, { cookie: await sc.as(koor), body: { action: "remove" } });
  ck(r.status === 200 && !("invitationNumber" in (r.json || {})) && nt.queries.length === 0, "remove action unchanged (no number, no query)", r.status + " " + r.text.slice(0, 160));
});

globalThis.fetch = baseFetch;
console.log(`\nunit: ${total - failures}/${total} PASS · scenarios: ${scenarios - scenFail}/${scenarios} PASS`);
process.exit(failures || scenFail ? 1 : 0);
