// MCFITUR-43 — offline tests for the daily check-in / check-out popup (server + frontend static checks).
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push. Run: node alat-uji/mcfitur43/test-checkin-popup.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import { F, loadArtifact, artifactPath, scenario, warmup, members, projSeed, notifs } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const staff = F.user(1, "Staff", "Media"), vol = F.user(2), pic = F.user(3, "PIC", "Media"), other = F.user(4),
  pembina = F.user(5, "Pembina", "Pembina"), koor = F.user(6, "Koordinator", "Koordinator");
const people = [staff, vol, pic, other, pembina, koor, ...members(1)];
const day = (n) => new Date(Date.now() + 7 * 36e5 - n * 864e5).toISOString().slice(0, 10);
const entry = (u, extra = {}) => ({
  id: "page-" + u.email, email: u.email, name: u.name, divKey: null, level: u.level, tin: "08:00", tout: null,
  tugas: "Rencana uji", lateIn: false, ci: { rencana: ["Rencana uji"], target: "", pertanyaan: "" }, ...extra,
});
const put = (sc, date, list) => sc.kv.store.set("ci:" + date, JSON.stringify(list));
const ciGets = (sc) => sc.kv.stats.log.filter((x) => x.op === "get" && x.cat === "ci:*").length;
const notionCalls = (sc) => Object.entries(sc.net.n).filter(([k]) => k.startsWith("notion")).reduce((a, [, v]) => a + v, 0);

let failures = 0, scenarios = 0;
const run = async (id, body) => {
  const r = await scenario(id, people, projSeed(people), body, { mod });
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const get = async (sc, who, q = "") => sc.call("GET", "/api/checkin/today" + q, { cookie: await sc.as(who) });
const out = async (sc, who, date) =>
  sc.call("POST", "/api/checkin/out" + (date ? "?date=" + date : ""), {
    cookie: await sc.as(who),
    body: { checks: [{ t: "Rencana uji", done: true }], statusKerja: "Selesai" },
  });

// ---- GET checkin/today: default contract unchanged; lite and pending are opt-in.
await run("today-default-unchanged", async (sc, ck) => {
  put(sc, day(0), [entry(staff)]);
  const n0 = notionCalls(sc), r = await get(sc, staff);
  ck(r.status === 200 && r.json.mine?.email === staff.email, "default call returns today's entry");
  ck(!("pendingOut" in r.json), "default response has no pendingOut field");
  ck(r.json.row !== null && notionCalls(sc) > n0, "default call still reads the Notion row");
});
await run("today-lite-skips-notion-row", async (sc, ck) => {
  put(sc, day(0), [entry(staff)]);
  await get(sc, staff, "?lite=1"); // warm the access-list / data-source reads
  const n0 = notionCalls(sc), r = await get(sc, staff, "?lite=1");
  ck(r.status === 200 && r.json.mine?.email === staff.email && r.json.row === null, "lite: entry without row");
  ck(notionCalls(sc) === n0, "lite: no Notion request", notionCalls(sc) - n0);
});
await run("pending-yesterday-open", async (sc, ck) => {
  put(sc, day(1), [entry(other), entry(staff)]);
  const r = await get(sc, staff, "?lite=1&pending=1");
  ck(r.status === 200 && !r.json.mine, "not checked in today");
  ck(r.json.pendingOut?.date === day(1) && r.json.pendingOut.entry.email === staff.email, "yesterday's open check-in returned", JSON.stringify(r.json.pendingOut));
});
await run("pending-yesterday-closed", async (sc, ck) => {
  put(sc, day(1), [entry(staff, { tout: "20:00" })]);
  put(sc, day(3), [entry(staff)]);
  const r = await get(sc, staff, "?lite=1&pending=1");
  ck(r.status === 200 && r.json.pendingOut === null, "newest check-in has a check-out: nothing pending (older ones ignored)");
});
await run("pending-three-days-ago", async (sc, ck) => {
  put(sc, day(3), [entry(staff)]);
  const r = await get(sc, staff, "?lite=1&pending=1");
  ck(r.json.pendingOut?.date === day(3), "open check-in 3 days ago found (weekend gap)");
});
await run("pending-window-7-days", async (sc, ck) => {
  put(sc, day(8), [entry(staff)]);
  const r = await get(sc, staff, "?lite=1&pending=1");
  ck(r.json.pendingOut === null, "check-in 8 days ago is outside the window");
  ck(ciGets(sc) <= 8, "at most 8 ci:* KV reads (today + 7 days)", ciGets(sc));
});
await run("pending-other-user-ignored", async (sc, ck) => {
  put(sc, day(1), [entry(other)]);
  const r = await get(sc, staff, "?lite=1&pending=1");
  ck(r.json.pendingOut === null, "another member's open check-in is never returned");
});
await run("pending-skipped-when-checked-in-today", async (sc, ck) => {
  put(sc, day(0), [entry(staff)]);
  put(sc, day(1), [entry(staff)]);
  const r = await get(sc, staff, "?lite=1&pending=1");
  ck(r.json.mine && r.json.pendingOut === null, "already checked in today: no pending lookup result");
});

// ---- POST checkin/out?date=: late check-out of one's own missed day.
await run("late-checkout-yesterday", async (sc, ck) => {
  put(sc, day(1), [entry(other), entry(staff)]);
  const r = await out(sc, staff, day(1));
  ck(r.status === 200 && r.json.ok === true, "late check-out accepted", r.status + " " + JSON.stringify(r.json));
  const saved = sc.kv.json("ci:" + day(1)) || [], me = saved.find((x) => x.email === staff.email), them = saved.find((x) => x.email === other.email);
  ck(me?.tout && me.lateOut === true && me.toutOn === day(0), "entry closed, marked late, check-out date recorded", JSON.stringify(me));
  ck(them && them.tout === null, "other member's entry untouched");
  ck(sc.kv.json("ci:" + day(0)) === null, "today's list not created by a late check-out");
  const again = await out(sc, staff, day(1));
  ck(again.status === 400, "second late check-out for the same day refused", again.status);
  const p = await get(sc, staff, "?lite=1&pending=1");
  ck(p.json.pendingOut === null, "nothing pending afterwards");
});
await run("late-checkout-refusals", async (sc, ck) => {
  put(sc, day(8), [entry(staff)]);
  put(sc, day(2), [entry(other)]);
  ck((await out(sc, staff, day(8))).status === 400, "older than 7 days refused");
  ck((await out(sc, staff, "2026-13-99")).status === 400, "invalid date refused");
  ck((await out(sc, staff, "kemarin")).status === 400, "non-date refused");
  ck((await out(sc, staff, day(2))).status === 400, "no own check-in on that date refused");
  ck((sc.kv.json("ci:" + day(2)) || [])[0]?.tout === null, "other member's entry untouched by a refused call");
});
await run("today-checkout-unchanged", async (sc, ck) => {
  put(sc, day(0), [entry(staff)]);
  const r = await out(sc, staff);
  const me = (sc.kv.json("ci:" + day(0)) || []).find((x) => x.email === staff.email);
  ck(r.status === 200 && me?.tout && !("toutOn" in me), "same-day check-out works as before (no toutOn)");
});

// ---- POST checkin: in-app reminder only.
await run("checkin-reminder-in-app", async (sc, ck) => {
  const r = await sc.call("POST", "/api/checkin", { cookie: await sc.as(staff), body: { rencanaList: ["Menulis laporan"], target: "", pertanyaan: "" } });
  ck(r.status === 200 && r.json.ok === true, "check-in accepted", r.status);
  const mine = notifs(sc.kv, staff);
  ck(mine.length === 1 && /check-out/i.test(mine[0].title) && /21\.00/.test(mine[0].body) && mine[0].link === "#/" && mine[0].kind === "checkin" && mine[0].read === false,
    "exactly one reminder in the member's own notification list", JSON.stringify(mine));
});
await run("checkin-reminder-no-push-to-self", async (sc, ck) => {
  const sub = await F.pushSub(0);
  sc.kv.store.set("push:" + staff.email, JSON.stringify([sub]));
  const before = { ...sc.net.n };
  await sc.call("POST", "/api/checkin", { cookie: await sc.as(staff), body: { rencanaList: ["A"], target: "", pertanyaan: "" } });
  const pushes = Object.entries(sc.net.n).filter(([k]) => /push/i.test(k)).reduce((a, [k, v]) => a + v - (before[k] || 0), 0);
  ck(pushes === 0, "no Web Push sent to the member for the reminder", pushes);
});

// ---- Unchanged rule: Pembina is not part of check-in.
await run("pembina-still-excluded", async (sc, ck) => {
  ck((await get(sc, pembina, "?lite=1&pending=1")).status === 403, "today refused for Pembina");
  ck((await out(sc, pembina, day(1))).status === 403, "late check-out refused for Pembina");
});

// ---- Leaderboard points (owner decision 11 Dec 2026). Days from rule.newFrom: +1 per check-in at any time,
// +1 per on-time check-out, -1 per late check-out. Earlier days keep the old rule: +1 per check-in, +1 bonus when
// on time, +1 per check-out even when late. A check-in without check-out is 0 under both.
await run("leaderboard-checkin-checkout-points", async (sc, ck) => {
  const m = day(0).slice(0, 7), ds = [0, 1, 2, 3, 4].map(day).filter((d) => d.slice(0, 7) === m);
  const rows = [
    entry(staff, { tin: "10:30", lateIn: true, tout: "22:10", lateOut: true }),
    entry(staff, { tin: "10:30", lateIn: true, tout: "20:00", lateOut: false }),
    entry(staff, { tin: "08:00", lateIn: false, tout: "22:15", lateOut: true }),
    entry(staff, { tin: "11:00", lateIn: true, tout: null }),
    entry(staff, { tin: "07:45", lateIn: false, tout: "20:30", lateOut: false }),
  ];
  ds.forEach((d, i) => put(sc, d, [rows[i]]));
  const r = await sc.call("GET", "/api/leaderboard?m=" + m, { cookie: await sc.as(koor) });
  const from = r.json?.rule?.newFrom;
  ck(from === "2026-12-11", "rule.newFrom is 2026-12-11", from);
  let ci = 0, co = 0;
  ds.forEach((d, i) => {
    const e = rows[i], nw = d >= from;
    ci += 1 + (!nw && !e.lateIn ? 1 : 0);
    co += !e.tout ? 0 : nw ? (e.lateOut ? -1 : 1) : 1;
  });
  const me = (r.json?.rows || []).find((x) => x.email === staff.email);
  ck(r.status === 200 && !!me, "leaderboard returns the member", r.status);
  ck(me?.parts?.checkin === ci, "check-in points: new rule from newFrom, old rule before", me?.parts?.checkin + " vs " + ci);
  ck(me?.parts?.checkout === co, "check-out points: new rule from newFrom, old rule before", me?.parts?.checkout + " vs " + co);
  ck(r.json?.rule?.checkoutTelat === -1 && r.json?.rule?.checkinTepat === 1, "rule exposes checkoutTelat -1 and the old check-in bonus");
});
await run("leaderboard-old-month-unchanged", async (sc, ck) => {
  // A month entirely before newFrom is scored exactly as before the change.
  const days = ["2026-11-10", "2026-11-11", "2026-11-12"];
  const rows = [
    entry(staff, { tin: "10:30", lateIn: true, tout: "22:10", lateOut: true }),
    entry(staff, { tin: "08:00", lateIn: false, tout: "20:00", lateOut: false }),
    entry(staff, { tin: "08:30", lateIn: false, tout: null }),
  ];
  days.forEach((d, i) => put(sc, d, [rows[i]]));
  const r = await sc.call("GET", "/api/leaderboard?m=2026-11", { cookie: await sc.as(koor) });
  const me = (r.json?.rows || []).find((x) => x.email === staff.email);
  ck(me?.parts?.checkin === 3 + 2, "old month: +1 per check-in, +1 bonus per on-time check-in", me?.parts?.checkin);
  ck(me?.parts?.checkout === 2, "old month: +1 per check-out, late included", me?.parts?.checkout);
});

// ---- Popup settings (Pusat Kendali tab "Check-in harian", KV key mc43_popup).
const kput = async (sc, who, body) => sc.call("PUT", "/api/kendali/checkin", { cookie: await sc.as(who), body });
const kget = async (sc, who) => sc.call("GET", "/api/kendali/checkin", { cookie: await sc.as(who) });
const ops = (sc) => sc.kv.store.set("kendali_ops", JSON.stringify({ emails: [koor.email] }));
await run("popup-settings-defaults", async (sc, ck) => {
  const r = await get(sc, staff, "?lite=1&pending=1");
  ck(JSON.stringify(r.json.popup) === JSON.stringify({ in: true, out: true, levels: ["K", "P", "S", "V"], msgIn: "", msgOut: "" }), "no key: defaults = behaviour before the setting", JSON.stringify(r.json.popup));
  ck(!("popup" in (await get(sc, staff)).json) && !("popup" in (await get(sc, staff, "?lite=1")).json), "popup only with pending=1 (default and lite responses unchanged)");
});
await run("popup-settings-save", async (sc, ck) => {
  ops(sc);
  const g0 = await kget(sc, koor);
  ck(g0.status === 200 && g0.json.cfg.in === true && g0.json.deadlines?.out === "21:00", "operator reads defaults and the check-out deadline", JSON.stringify(g0.json).slice(0, 160));
  const p = await kput(sc, koor, { in: false, out: true, levels: ["V", "S", "B", "X", "V"], msgIn: "  Tulis rencana  ", msgOut: "x".repeat(400) });
  const saved = JSON.parse(sc.kv.store.get("mc43_popup") || "null");
  ck(p.status === 200 && p.json.cfg.in === false && p.json.cfg.out === true, "operator saves the setting", p.status);
  ck(JSON.stringify(saved?.levels) === JSON.stringify(["V", "S"]) && saved.msgIn === "Tulis rencana" && saved.msgOut.length === 300 && !!saved.by, "levels limited to K/P/S/V (Pembina never), text trimmed to 300", JSON.stringify(saved));
  const snaps = JSON.parse(sc.kv.store.get("kendali_snaps") || "[]");
  ck(snaps.length >= 1 && snaps[0].why === "Ubah popup check-in harian", "a snapshot is taken before saving (restorable)", snaps[0]?.why);
  await kput(sc, koor, { in: true, out: true, levels: ["K"] });
  const snaps2 = JSON.parse(sc.kv.store.get("kendali_snaps") || "[]");
  ck(snaps2[0]?.data?.mc43_popup?.in === false, "mc43_popup is part of the Pusat Kendali backup", JSON.stringify(snaps2[0]?.data?.mc43_popup));
  const t = await get(sc, staff, "?lite=1&pending=1");
  ck(JSON.stringify(t.json.popup?.levels) === JSON.stringify(["K"]), "daily check delivers the saved setting", JSON.stringify(t.json.popup));
});
await run("popup-settings-operator-only", async (sc, ck) => {
  ops(sc);
  ck((await kput(sc, staff, { in: false })).status === 403, "non-operator cannot change the setting");
  ck((await kget(sc, vol)).status === 403, "non-operator cannot read the setting");
  ck(!sc.kv.store.has("mc43_popup"), "nothing written");
});

// ---- Frontend static checks on the built artifact (decoded Fn).
{
  const src = fs.readFileSync(artifactPath(), "utf8");
  const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  let app = "";
  try { app = zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8"); } catch {}
  const checks = [
    [app.length > 0, "Fn decoded"],
    [/function mc43Check\(/.test(app) && /function mc43Open\(/.test(app) && /function mc43After\(/.test(app), "popup module present"],
    [app.includes("mc19After(l,o,n),mc43After(l,o),"), "route hook after every page render"],
    [app.includes("j.zoom&&mc19ZBanner(j.zoom.now);mc43Check();j.survey&&mc19SvShow(j.survey)"), "daily re-check rides on the existing ping response"],
    [app.includes('if(mc43Hold()){mc43Q.sv=sv;return}'), "weekly survey waits for check-in"],
    [app.includes("if(!a&&mc43Hold()){mc43Q.samb=1;return}"), "Sambutan waits for check-in"],
    [app.includes('T("checkin/today?lite=1&pending=1",{fresh:!0})'), "popup check uses the lite + pending call"],
    [(app.match(/"checkin\/out"\+\(window\.mcCiOutDate\?"\?date="\+window\.mcCiOutDate:""\)/g) || []).length === 2, "both check-out submit paths pass the missed date"],
    [(() => { const a = app.indexOf("MCFITUR-43: check-in"), b = app.indexOf('window.addEventListener("hashchange",F),fd()');
      return a > 0 && b > a && !app.slice(a, b).includes("addEventListener("); })(), "no new event listener in the popup module"],
    [!/mc43[^\n]*setInterval\(/.test(app), "no new polling interval"],
    [app.includes('["K","P","S","V"].includes($.me.letter)') && app.includes("!$.me.viewAs"), "Pembina and view-as sessions get no popup"],
    [app.includes('["checkin","\u2705 Check-in harian"]') && app.includes('i==="checkin"?await mc43KTab(t)'), "Pusat Kendali tab Check-in harian"],
    [app.includes('if(j.pendingOut&&j.pendingOut.entry&&mc43Need(p,"out"))') && app.includes('if(!j.mine&&mc43Need(p,"in"))') && app.includes("if(needOut&&late)"), "popups follow the in/out/levels setting"],
    [app.includes('mc43_popup:"Popup check-in harian"'), "backup tab names the new key"],
    [/\{v:"43",date:"11 Des 2026",items:\[/.test(app) && app.indexOf('{v:"43"') > app.indexOf('{v:"23"'), "\"Yang baru di dashboard\" shows the MCFITUR-43 notes (last entry)"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label] of bad) console.log(`        ✗ ${label}`);
}

console.log(`\nMCFITUR-43: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
