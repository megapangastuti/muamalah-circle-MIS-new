// MCFITUR-50 — offline tests: Rapat & Agenda relawan (rapat per proyek), PIC proyek boleh mengelola rapat,
// agenda tampil untuk semua anggota proyek, link Gabung hanya untuk peserta yang diundang.
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push.
// Run: node alat-uji/mcfitur50/test-rapat-proyek-relawan.mjs
import { F, loadArtifact, scenario, warmup, notifs } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const koor = F.user(6, "Koordinator", "Koordinator"),
  ketua = F.user(1), pic = F.user(2), vol = F.user(3), tamu = F.user(4), outsider = F.user(7);
const people = [koor, ketua, pic, vol, tamu, outsider];

const rapat = (id, start, end, extra = {}) => ({ id, title: "Rapat " + id, date: start.slice(0, 10), time: start.slice(11, 16), start, end,
  platform: "Zoom", pkey: "zoom", link: "https://zoom.us/j/12345678" + id.slice(-1), password: "rahasia", agenda: "1. Pembukaan\n2. Pembagian tugas <b>",
  attendees: [ketua.email, tamu.email], byEmail: ketua.email, by: ketua.name, status: "Terjadwal", ...extra });
const seed = () => {
  const p = F.project([ketua, pic, vol, tamu], {
    name: "Proyek Ramadhan",
    rapat: [rapat("r1", "2027-02-13T20:00:00+07:00", "2027-02-13T14:30:00.000Z"), rapat("r2", "2027-02-20T20:00:00+07:00", "2027-02-20T13:30:00.000Z")],
  });
  p.members.find((m) => m.email === pic.email).role = "PIC Acara";
  p.members.find((m) => m.email === vol.email).role = "Anggota";
  return { ["proj:" + F.PID]: p, projidx: [F.PID] };
};
const ext = (sc) => Object.entries(sc.net.n).filter(([k]) => /^(google|zoom)/.test(k)).reduce((a, [, v]) => a + v, 0);

let failures = 0, scenarios = 0;
const run = async (id, body) => {
  const r = await scenario(id, people, seed(), body, { mod });
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const call = async (sc, who, method, path, body) => sc.call(method, "/api/" + path, { cookie: await sc.as(who), body });
const kal = (sc, who) => call(sc, who, "GET", "mc46/kalender?month=2027-02&fresh=1");

await run("member-sees-schedule-and-agenda-not-link", async (sc, ck) => {
  const r = await kal(sc, vol), e1 = r.json?.events?.find((x) => x.id.endsWith(":r1"));
  ck(r.status === 200 && r.json.events.length === 2, "volunteer member sees both project meetings", r.status + " " + r.json?.events?.length);
  ck(e1?.hidden === true && e1.link === "" && !("password" in e1), "non-invited member gets no link and no password", JSON.stringify(e1 || {}).slice(0, 200));
  ck(e1?.agenda === "1. Pembukaan\n2. Pembagian tugas <b>", "agenda is visible to every project member (raw text, escaped by the page)", JSON.stringify(e1?.agenda));
  ck(r.json.projects?.[0]?.canAdd === false && e1.canManage === false, "plain member cannot create meetings");
  ck(ext(sc) === 0, "no Google or Zoom request", ext(sc));
});
await run("invited-member-gets-link", async (sc, ck) => {
  const r = await kal(sc, tamu), e1 = r.json?.events?.find((x) => x.id.endsWith(":r1"));
  ck(e1?.hidden === false && /zoom\.us/.test(e1.link), "invited attendee receives the join link", JSON.stringify(e1 || {}).slice(0, 160));
  ck(r.json.projects?.[0]?.canAdd === false, "being invited does not grant meeting creation");
});
await run("pic-project-role-manages-meetings", async (sc, ck) => {
  const r = await kal(sc, pic), e1 = r.json?.events?.find((x) => x.id.endsWith(":r1"));
  ck(r.json?.projects?.[0]?.canAdd === true && e1?.canManage === true, "project role \"PIC Acara\" may create/manage meetings", JSON.stringify(r.json?.projects));
  ck(e1?.hidden === false && /zoom\.us/.test(e1.link), "PIC sees the meeting link (Kelola rapat implies full view)");
  const d = await call(sc, pic, "DELETE", `projects/${F.PID}/rapat/r2`);
  ck(d.status === 200 && sc.kv.json("proj:" + F.PID).rapat.find((x) => x.id === "r2").status === "Dibatalkan", "PIC may cancel a project meeting", d.status + " " + JSON.stringify(d.json));
  ck(ext(sc) === 0, "cancelling a meeting without a Calendar id calls no Google/Zoom", ext(sc));
});
await run("pic-gets-only-rapat-capability", async (sc, ck) => {
  const inv = await call(sc, pic, "POST", `projects/${F.PID}/invite`, { on: true });
  ck(inv.status === 403, "PIC role does not grant team management (invite link)", inv.status);
  const ak = await call(sc, pic, "POST", `projects/${F.PID}/akses`, { action: "putus", id: "x", approve: true });
  ck(ak.status === 403, "PIC role cannot approve access requests", ak.status);
  const pj = await call(sc, pic, "GET", `projects/${F.PID}`);
  ck(pj.status === 200 && pj.json?.can?.rapat === true && pj.json.can.tim === false && pj.json.can.tugas === false, "project detail capabilities: rapat only", JSON.stringify(pj.json?.can));
});
await run("plain-member-denied-and-can-request-access", async (sc, ck) => {
  const d = await call(sc, vol, "DELETE", `projects/${F.PID}/rapat/r2`);
  ck(d.status === 403, "plain member cannot cancel a meeting", d.status);
  const q = await call(sc, vol, "POST", `projects/${F.PID}/akses`, { action: "ajukan", caps: ["rapat"], note: "Mau jadwalkan rapat sesi 2" });
  ck(q.status === 200 && q.json?.request?.caps?.join() === "rapat", "access request for Kelola rapat accepted", q.status + " " + JSON.stringify(q.json));
  const n = notifs(sc.kv, ketua);
  ck(n.some((x) => /mengajukan hak akses/.test(x.title) && /Kelola rapat/.test(x.body)), "project leader is notified", JSON.stringify(n.map((x) => x.title)));
  ck(!notifs(sc.kv, pic).some((x) => /mengajukan hak akses/.test(x.title)), "PIC (cannot approve) is not notified");
  const ok = await call(sc, ketua, "POST", `projects/${F.PID}/akses`, { action: "putus", id: q.json.request.id, approve: true });
  const r = await kal(sc, vol);
  ck(ok.status === 200 && r.json.projects[0].canAdd === true, "after approval the member may create meetings", ok.status + " " + JSON.stringify(r.json?.projects));
});
await run("outsider-and-koordinator", async (sc, ck) => {
  const o = await kal(sc, outsider);
  ck(o.status === 200 && !o.json.events.length && !o.json.projects.length, "non-member sees no project meetings");
  const k = await kal(sc, koor);
  ck(k.json?.projects?.[0]?.canAdd === true && k.json.events.every((x) => !x.hidden), "Koordinator may create meetings and sees every link");
});

// ---------------- Frontend (static checks + render of the real page functions on the decoded Fn asset)
{
  const zlib = await import("node:zlib"), fs = await import("node:fs"), path = await import("node:path"), { fileURLToPath } = await import("node:url");
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const src = fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8");
  const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  const app = m ? zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";
  const ui = (() => { const i = app.indexOf("/* ===== MCFITUR-50"), j = app.indexOf("/* ===== MCFITUR-46", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const count = (s, sub) => s.split(sub).length - 1;
  // Render mc50Ev / mc50Join with stub helpers (escape r/k, link Z, date mc46When) to check the Gabung states.
  const fn = new Function("r", "k", "Z", "mc46When", ui.replace(/^let mc50Seq=0;$/m, "") + "\nreturn {mc50Ev,mc50Join};");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const { mc50Ev } = ui ? fn(esc, esc, (s) => s, () => "Sabtu, 13 Feb") : {};
  const fut = { start: "2099-01-01T13:00:00.000Z", end: "2099-01-01T14:00:00.000Z" }, old = { start: "2001-01-01T13:00:00.000Z", end: "2001-01-01T14:00:00.000Z" };
  const hidden = mc50Ev ? mc50Ev({ ...fut, title: "<i>R</i>", hidden: true, link: "", agenda: "a <b>x</b>", zoom: true }) : "";
  const open = mc50Ev ? mc50Ev({ ...fut, title: "R", hidden: false, link: "https://zoom.us/j/1", zoom: true }) : "";
  const past = mc50Ev ? mc50Ev({ ...old, title: "R", hidden: true, link: "", zoom: true }) : "";
  const checks = [
    [ui.length > 0, "MCFITUR-50 frontend block found"],
    [count(app, 'l==="rapat"&&$.me.letter==="V"&&Vo(l,n)?await mc50Page(n):Vo(l,n)||mcMenuBlocked(t)?await $s(l,n)') === 1, "volunteer whose Rapat & Agenda is locked gets the project page instead of the lock"],
    [app.includes('l==="rapat"?await Zo(n):'), "the regular Rapat & Agenda page (#/rapat → Zo) is unchanged for other roles"],
    [/disabled aria-disabled="true">Gabung<\/button>/.test(hidden) && !/href=/.test(hidden) && /Hanya untuk peserta yang diundang/.test(hidden), "non-invited: grey, disabled Gabung without a link"],
    [/<a class="btn btn-sm btn-primary" href="https:\/\/zoom\.us\/j\/1"[^>]*>Gabung<\/a>/.test(open), "invited: active Gabung link"],
    [!/Gabung/.test(past) && /Selesai/.test(past), "past meeting: no Gabung button, status Selesai"],
    [hidden.includes("&lt;i&gt;R&lt;/i&gt;") && hidden.includes("a &lt;b&gt;x&lt;/b&gt;") && !hidden.includes("<i>R</i>"), "title and agenda are escaped"],
    [ui.includes("T(`mc46/kalender?month=${m}") && count(ui, "T(") === 3, "exactly three API call sites: kalender, project detail (Buat rapat / Minta akses)", count(ui, "T(")],
    [ui.includes("await mcPjRForm(t,id)") && ui.includes('mcPjAjukan(t,id,"rapat")'), "reuses the existing Buat rapat proyek form and Ajukan hak akses popup"],
    [!/setInterval|setTimeout|requestAnimationFrame|localStorage|addEventListener/.test(ui), "no timers, polling, browser storage or new event listeners"],
    [/\{v:"50",date:"12 Des 2026",items:\[/.test(app) && app.indexOf('{v:"50"') > app.indexOf('{v:"49"'), "\"Yang baru di dashboard\" shows the MCFITUR-50 notes (last entry)"],
    [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 50, "Pusat Kendali version label = MCFITUR-50 or later"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label, info] of bad) console.log(`        ✗ ${label}${info !== undefined ? " — " + info : ""}`);
}

console.log(`\nMCFITUR-50: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
