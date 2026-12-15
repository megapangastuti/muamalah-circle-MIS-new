// REC-02A (MCFITUR-52b, owner decision D3) — offline regression: attendance session pickers on the public event page.
//   * public "Presensi" form: today/upcoming sessions only (MCFITUR-52b tidy-up; falls back to all sessions);
//   * committee mode on a ticket page (/acara/<token>?c=<code>, logged-in project member): every session stays selectable,
//     past ones under "Sesi sebelumnya", so retrospective attendance remains possible;
//   * server rules unchanged: POST /api/projects/:id/hadir is still members-only; the public check-in endpoint keeps its
//     existing session validation. No new endpoint, request or write.
// Requires a built artifact (node scripts/build.mjs). MCFITUR-33/34 mocks only: no production, no real Notion, Google,
// Zoom, email or push. Session dates are fixed far in the past (2020) and future (2099) because the harness clock moves
// one simulated week per scenario.
// Run: node alat-uji/rec02a/test-attendance-sessions.mjs
import { F, loadArtifact, scenario, warmup } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const ketua = F.user(1), vol = F.user(2), outsider = F.user(7);
const people = [ketua, vol, outsider];
const TOK = "evtokrec02aabcd";
const SESS = [
  { id: "p1", title: "Sesi <b>Satu</b>", date: "2020-01-10T09:00", status: "Selesai", mode: "Offline" },
  { id: "p2", title: "Sesi Dua", date: "2020-02-10T09:00", status: "Selesai", mode: "Offline" },
  { id: "f1", title: "Sesi Tiga", date: "2099-01-10T09:00", status: "Terjadwal", mode: "Offline" },
];
const REG = { id: "r1", code: "AAAAAA", name: "Peserta Uji", email: "peserta@contoh.test", wa: "", status: "Terdaftar", at: "2026-11-01T00:00:00Z" };
const seed = (live = SESS, acara = {}, regs = [REG]) => ({
  ["proj:" + F.PID]: F.project([ketua, vol], { name: "Kajian Berseri", live, acara: { on: true, token: TOK, title: "Kajian Berseri", checkin: true, ...acara } }),
  projidx: [F.PID],
  ["acara:" + TOK]: JSON.stringify(F.PID),
  ["pjreg:" + F.PID]: regs,
});
const ext = (sc) => Object.entries(sc.net.n).filter(([k]) => /^(google|zoom|push|gmail)/.test(k)).reduce((a, [, v]) => a + v, 0);
const regs = (sc) => sc.kv.json("pjreg:" + F.PID) || [];
const puts = (sc) => (sc.kv.stats.cat["pjreg:*"] || {}).put || 0; // writes to the registration list only
// <select …> … </select> of a page, its option values in order, the selected value and the optgroup part
function picker(html, open) {
  const a = html.indexOf(open);
  if (a < 0) return null;
  const sel = html.slice(a, html.indexOf("</select>", a) + 9);
  const g = sel.indexOf('<optgroup label="Sesi sebelumnya">');
  const vals = (s) => [...s.matchAll(/<option value="([^"]*)"/g)].map((m) => m[1]);
  return { sel, all: vals(sel), open: vals(g < 0 ? sel : sel.slice(0, g)), past: g < 0 ? [] : vals(sel.slice(g)), selected: (/<option value="([^"]*)" selected/.exec(sel) || [])[1] || null, groups: sel.split("<optgroup").length - 1 };
}

let failures = 0, scenarios = 0;
const run = async (id, sd, body) => {
  const r = await scenario(id, people, sd, body, { mod });
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const page = async (sc, qs, who) => sc.call("GET", "/acara/" + TOK + qs, who ? { cookie: await sc.as(who) } : {});

await run("public-presensi-shows-upcoming-only", seed(), async (sc, ck) => {
  const r = await page(sc, "?m=hadir"), p = picker(r.text, '<select name="sess">');
  ck(r.status === 200 && p, "public Presensi form rendered", r.status);
  ck(p && JSON.stringify(p.all) === '["f1"]' && p.groups === 0, "public picker: only the upcoming session, no past group", JSON.stringify(p && p.all));
  ck(p && p.selected === "f1", "current session preselected", p && p.selected);
  ck(!r.text.includes("Mode panitia") && !r.text.includes('id="ss"'), "no committee controls on the public form");
});

await run("committee-ticket-page-keeps-past-sessions", seed(), async (sc, ck) => {
  const r = await page(sc, "?c=AAAAAA", vol), p = picker(r.text, '<select id="ss">');
  ck(r.status === 200 && r.text.includes("Mode panitia (" + vol.name + ")"), "project member sees committee mode on the ticket", r.status);
  ck(p && JSON.stringify(p.open) === '["f1"]' && JSON.stringify(p.past) === '["p2","p1"]', "committee picker: upcoming first, then every past session (newest first) under Sesi sebelumnya", JSON.stringify(p && [p.open, p.past]));
  ck(p && p.all.length === 3 && new Set(p.all).size === 3 && p.groups === 1, "each session listed exactly once", JSON.stringify(p && p.all));
  ck(p && p.selected === "f1" && (p.sel.match(/ selected/g) || []).length === 1, "exactly one preselected option = current session", p && p.selected);
  ck(p && p.sel.includes("Sesi &lt;b&gt;Satu&lt;/b&gt;") && !p.sel.includes("<b>Satu"), "past session titles escaped in the picker");
});

await run("committee-records-past-session-attendance", seed(), async (sc, ck) => {
  const w0 = puts(sc);
  const r = await sc.call("POST", `/api/projects/${F.PID}/hadir`, { cookie: await sc.as(vol), body: { q: "AAAAAA", sess: "p1" } });
  const rg = regs(sc).find((x) => x.code === "AAAAAA");
  ck(r.status === 200 && r.json?.first === true, "member marks attendance for a past session (existing endpoint)", r.status + " " + r.text.slice(0, 120));
  ck(rg?.hadir?.p1?.by === vol.name && !rg.hadir.f1 && !rg.hadir.p2, "only the chosen past session recorded, by the committee member", JSON.stringify(rg?.hadir));
  ck(puts(sc) - w0 === 1, "exactly one write to the registration list", puts(sc) - w0);
  const again = await sc.call("POST", `/api/projects/${F.PID}/hadir`, { cookie: await sc.as(vol), body: { q: "AAAAAA", sess: "p1" } });
  ck(again.status === 200 && again.json?.first === false, "repeat mark is reported as already present (existing behaviour)", again.text.slice(0, 80));
  const t = (await page(sc, "?c=AAAAAA")).text, i = t.indexOf('<div class="tses">'), tix = i < 0 ? "" : t.slice(i, t.indexOf("</div>\n", i) + 6);
  ck(/✅<\/span><span><b>Sesi &lt;b&gt;Satu&lt;\/b&gt;<\/b>/.test(tix) && tix.includes("sudah hadir") && tix.includes("Sesi Tiga") && !tix.includes("Sesi Dua"), "ticket session list: attended past session ✅, upcoming session shown, unattended past session hidden", tix.slice(0, 160));
  ck(ext(sc) === 0, "no Google / Zoom / push / email request", ext(sc));
});

await run("unauthorized-users-cannot-mark-or-see-committee-mode", seed(), async (sc, ck) => {
  const w0 = puts(sc);
  const o = await sc.call("POST", `/api/projects/${F.PID}/hadir`, { cookie: await sc.as(outsider), body: { q: "AAAAAA", sess: "p1" } });
  ck(o.status === 403, "non-member cannot mark attendance (past session)", o.status);
  const anon = await sc.call("POST", `/api/projects/${F.PID}/hadir`, { body: { q: "AAAAAA", sess: "p1" } });
  ck(anon.status === 401 || anon.status === 403, "anonymous request refused", anon.status);
  ck(puts(sc) === w0 && !regs(sc)[0].hadir, "registration list not written", JSON.stringify(regs(sc)[0].hadir));
  const po = await page(sc, "?c=AAAAAA", outsider), pa = await page(sc, "?c=AAAAAA");
  for (const [who, r] of [["non-member", po], ["anonymous", pa]]) ck(r.status === 200 && !r.text.includes("Mode panitia") && !r.text.includes('id="ss"'), who + ": ticket page without committee controls", r.status);
});

await run("public-check-in-server-rules-unchanged", seed(), async (sc, ck) => {
  const pub = (body) => sc.call("POST", "/api/public/acara/" + TOK, { body: { mode: "hadir", ...body } });
  const up = await pub({ q: "AAAAAA", sess: "f1" });
  ck(up.status === 200 && up.json?.sess === "Sesi Tiga", "participant checks in to the upcoming session", up.text.slice(0, 120));
  const past = await pub({ q: "AAAAAA", sess: "p2" });
  ck(past.status === 200 && past.json?.sess === "Sesi Dua", "server-side session validation unchanged (a listed session key is still accepted)", past.text.slice(0, 120));
  const bogus = await pub({ q: "AAAAAA", sess: "tidakada" });
  ck(bogus.status === 200 && bogus.json?.first === false && bogus.json?.sess === "Sesi Tiga", "unknown session key falls back to the current session (unchanged)", bogus.text.slice(0, 120));
  const unk = await pub({ q: "ZZZZZZ", sess: "f1" });
  ck(unk.status === 404, "unknown participant refused (unchanged)", unk.status);
});

await run("public-check-in-closed-unchanged", seed(SESS, { checkin: false }), async (sc, ck) => {
  const r = await sc.call("POST", "/api/public/acara/" + TOK, { body: { mode: "hadir", q: "AAAAAA", sess: "f1" } });
  ck(r.status === 400 && !regs(sc)[0].hadir, "self check-in still refused while closed", r.status);
});

// All sessions past: the existing current-session rule (mcXSessNow → last session) stays the only public choice; the
// committee still gets every session.
await run("all-sessions-past", seed(SESS.slice(0, 2)), async (sc, ck) => {
  const pub = picker((await page(sc, "?m=hadir")).text, '<select name="sess">');
  const pan = picker((await page(sc, "?c=AAAAAA", vol)).text, '<select id="ss">');
  ck(pub && JSON.stringify(pub.all) === '["p2"]' && pub.selected === "p2" && pub.groups === 0, "public picker: the current session (latest) only", JSON.stringify(pub && pub.all));
  ck(pan && JSON.stringify(pan.open) === '["p2"]' && JSON.stringify(pan.past) === '["p1"]' && pan.selected === "p2", "committee picker: current session, then the earlier past session", JSON.stringify(pan && [pan.open, pan.past]));
  ck(pan && new Set(pan.all).size === pan.all.length && pan.all.length === 2, "each session listed exactly once", JSON.stringify(pan && pan.all));
});

await run("single-session-event-unchanged", seed([]), async (sc, ck) => {
  const pub = picker((await page(sc, "?m=hadir")).text, '<select name="sess">');
  const pan = picker((await page(sc, "?c=AAAAAA", vol)).text, '<select id="ss">');
  ck(pub && JSON.stringify(pub.all) === '["utama"]' && pan && JSON.stringify(pan.all) === '["utama"]' && pan.groups === 0, "event without sessions: one default session in both pickers", JSON.stringify([pub && pub.all, pan && pan.all]));
});

console.log(`\nREC-02A attendance sessions: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
