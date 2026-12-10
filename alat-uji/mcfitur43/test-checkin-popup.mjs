// MCFITUR-43 — offline tests for the daily check-in / check-out popup (server + frontend static checks).
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push. Run: node alat-uji/mcfitur43/test-checkin-popup.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import { F, loadArtifact, artifactPath, scenario, warmup, members, projSeed, notifs } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const staff = F.user(1, "Staff", "Media"), vol = F.user(2), pic = F.user(3, "PIC", "Media"), other = F.user(4),
  pembina = F.user(5, "Pembina", "Pembina");
const people = [staff, vol, pic, other, pembina, ...members(1)];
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
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label] of bad) console.log(`        ✗ ${label}`);
}

console.log(`\nMCFITUR-43: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
