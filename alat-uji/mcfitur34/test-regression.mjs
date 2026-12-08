// MCFITUR-34 — functional regression of the GENERATED artifact (category C = exact artifact through its exported
// fetch()/scheduled() handlers; category G = original app.js functions, simulated/static). Business outcomes, persisted
// state and side effects are asserted — never HTTP status alone. All waitUntil work is awaited (fixtures.call).
//
// usage (from notion-setup/, after `node scripts/build.mjs`):  node alat-uji/mcfitur34/test-regression.mjs
//   env MC34_DIST=<file> tests another generated artifact (used by the negative-path tests with temp copies).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { F, ROOT, RUN_ID, artifactPath, loadArtifact, loadInstrumented, scenario, warmup, members, GOOGLE, notifs, proj, nmail, projSeed, writeResult, fmt, unhandledRejections } from "./lib.mjs";
import { decodeAppJs, count, POLL_ANCHORS, STOP_ANCHOR, simulate } from "./frontend.mjs";

const t0 = performance.now();
const A = await loadArtifact();
const mod = A.mod;
const results = [];
const add = (cat, area, item, r) => { results.push({ category: cat, area, section13: item, id: r.id, ok: r.ok, checks: r.checks, metrics: r.metrics }); };
const S = (id, people, seed, body, o = {}) => scenario(id, people, seed, body, { mod, ...o });
await warmup(mod);

const M5 = members(5), M28 = members(28), R27 = M28.slice(1), SENDER = M28[0];
const OUT = F.user(999); // access-list Volunteer who is NOT a project member
const chat = (pid = F.PID) => `/api/projects/${pid}/chat`;

// ======================================================================= authorization / authentication
add("C", "auth", "-", await S("AUTH-anon", M5, projSeed(M5), async (sc, ck) => {
  const me = await sc.call("GET", "/api/me"), pj = await sc.call("GET", `/api/projects/${F.PID}`), post = await sc.call("POST", chat(), { body: { text: "x" } });
  ck(me.status === 401 && pj.status === 401 && post.status === 401, "no session: /api/me, project read and chat write → 401", [me.status, pj.status, post.status].join(","));
  ck(proj(sc.kv).chat.length === 0 && sc.kv.stats.ops.put.ok === 0, "no session: nothing persisted, no KV write");
}));
add("C", "auth", "-", await S("AUTH-tampered-expired", M5, projSeed(M5), async (sc, ck) => {
  const good = await sc.as(M5[1]);
  const tampered = good.slice(0, -2) + (good.endsWith("AA") ? "BB" : "AA");
  const t = await sc.call("GET", "/api/me", { cookie: tampered });
  ck(t.status === 401, "tampered session signature → 401", t.status);
  F.advance(12 * 3600e3 + 60e3);
  const e = await sc.call("GET", "/api/me", { cookie: good });
  ck(e.status === 401, "session older than 12 h → 401 (no refresh)", e.status);
}));
add("C", "auth", "-", await S("AUTH-csrf-header", M5, projSeed(M5), async (sc, ck) => {
  // a state-changing /api request without the X-MC header is refused before any work
  const res = await mod.default.fetch(new Request(F.ORIGIN + chat(), { method: "POST", headers: { Cookie: await sc.as(M5[0]), "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.7" }, body: JSON.stringify({ text: "x" }) }), sc.env, { waitUntil() {}, passThroughOnException() {} });
  ck(res.status === 400 && proj(sc.kv).chat.length === 0, "POST without X-MC → 400, nothing persisted", res.status);
}));
add("C", "authorization", "-", await S("AUTHZ-matrix", [...M5, OUT], projSeed(M5), async (sc, ck) => {
  const asOut = await sc.as(OUT), asMem = await sc.as(M5[2]);
  const r = {
    memberRead: await sc.call("GET", `/api/projects/${F.PID}`, { cookie: asMem }),
    outRead: await sc.call("GET", `/api/projects/${F.PID}`, { cookie: asOut }),
    outChat: await sc.call("POST", chat(), { cookie: asOut, body: { text: "bukan anggota" } }),
    outTask: await sc.call("POST", `/api/projects/${F.PID}/tasks`, { cookie: asOut, body: { title: "x", assignees: [] } }),
    outPatch: await sc.call("PATCH", `/api/projects/${F.PID}/tasks/t0001`, { cookie: asOut, body: { status: "Selesai" } }),
    outFread: await sc.call("POST", `/api/mc19/fread/${F.PID}`, { cookie: asOut, body: {} }),
  };
  ck(r.memberRead.status === 200 && r.memberRead.json?.members?.length === 5, "member (Volunteer) reads the project (200, 5 members)");
  ck(["outRead", "outChat", "outTask", "outPatch", "outFread"].every((k) => r[k].status === 403), "non-member Volunteer: read, chat, task create, task update, mark-read → 403", ["outRead", "outChat", "outTask", "outPatch", "outFread"].map((k) => r[k].status).join(","));
  const p = proj(sc.kv);
  ck(p.chat.length === 0 && p.tasks.length === 1 && p.tasks[0].status === "Belum mulai", "non-member attempts changed nothing in proj:*");
  ck(M5.every((u) => notifs(sc.kv, u).length === 0) && !sc.kv.store.has("pjread:" + F.PID), "non-member attempts produced no notification and no read marker");
  return { statuses: Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v.status])) };
}));
add("C", "authorization", "-", await S("AUTHZ-koordinator", M5, projSeed(M5), async (sc, ck) => {
  const r = await sc.call("GET", `/api/projects/${F.PID}`, { cookie: await sc.as(F.KOOR) });
  ck(r.status === 200 && r.json?.members?.length === 5, "Koordinator (not a member) can open the project (existing business rule)", r.status);
}));

// ======================================================================= forum (§13 item 1)
add("C", "forum", 1, await S("FORUM-ordinary-28", M28, projSeed(M28), async (sc, ck) => {
  const r = await sc.call("POST", chat(), { cookie: await sc.as(SENDER), body: { text: "Pesan uji" } });
  const p = proj(sc.kv), msg = p.chat[0];
  ck(r.status === 200 && r.json?.ok && r.json.chat?.length === 1, "HTTP 200 ok:true with the updated chat");
  ck(p.chat.length === 1 && msg.text === "Pesan uji" && msg.email === SENDER.email && msg.id, "message persisted in proj:* with text, author and id");
  ck(R27.every((u) => notifs(sc.kv, u).length === 1) && notifs(sc.kv, SENDER).length === 0, "27 other members notified exactly once, sender excluded");
  const n = notifs(sc.kv, R27[0])[0];
  ck(n && n.title.includes(SENDER.name) && n.title.includes("Proyek Uji") && n.link === `#/proyek/${F.PID}?tab=forum` && n.body === "Pesan uji" && n.read === false, "notification title / body / link / unread state", n && n.link);
}));
add("C", "forum", 1, await S("FORUM-dedup-mentions", M28, (() => {
  const p = F.project(M28); const r1 = R27[0];
  p.members.push({ email: r1.email.toUpperCase(), name: r1.name, role: "Anggota" }, { email: r1.email, name: r1.name, role: "Anggota" });
  return { ["proj:" + F.PID]: p, projidx: [F.PID] };
})(), async (sc, ck) => {
  const r1 = R27[0];
  const r = await sc.call("POST", chat(), { cookie: await sc.as(SENDER), body: { text: "Halo", mentions: [r1.email, r1.email.toUpperCase(), r1.email, SENDER.email, OUT.email] } });
  ck(r.status === 200, "HTTP 200");
  ck(notifs(sc.kv, r1).length === 1 && /menandai Anda/.test(notifs(sc.kv, r1)[0].title), "mentioned member: exactly one 'menandai Anda' (listed 3×, present as 3 member rows)");
  ck(R27.slice(1).every((u) => notifs(sc.kv, u).length === 1 && !/menandai/.test(notifs(sc.kv, u)[0].title)), "every other member: exactly one ordinary notification");
  ck(notifs(sc.kv, SENDER).length === 0 && notifs(sc.kv, OUT).length === 0, "sender and non-member outsider: no notification");
  const pm = proj(sc.kv).chat[0].mentions || [];
  ck(pm.length >= 1 && pm.every((x) => x.toLowerCase() === r1.email), "persisted mentions: only the mentioned member's rows (sender and outsider excluded)", pm.length);
}));
add("C", "forum", 1, await S("FORUM-mention-cap-30", members(40), projSeed(members(40)), async (sc, ck) => {
  const ms = members(40);
  await sc.call("POST", chat(), { cookie: await sc.as(ms[0]), body: { text: "tag", mentions: ms.slice(1).map((u) => u.email) } });
  const tagged = ms.slice(1).filter((u) => /menandai Anda/.test(notifs(sc.kv, u)[0]?.title || "")).length;
  const plain = ms.slice(1).filter((u) => notifs(sc.kv, u).length === 1 && !/menandai/.test(notifs(sc.kv, u)[0].title)).length;
  ck(tagged === 30 && plain === 9, "mentions capped at 30; the remaining 9 members get the ordinary notification", `${tagged}+${plain}`);
  ck(proj(sc.kv).chat[0].mentions.length === 30, "persisted mention list capped at 30");
}));
add("C", "forum", 1, await S("FORUM-mention-all", M28, projSeed(M28), async (sc, ck) => {
  await sc.call("POST", chat(), { cookie: await sc.as(SENDER), body: { text: "@semua", all: true } });
  ck(proj(sc.kv).chat[0].all === true, "message flagged all");
  ck(R27.every((u) => notifs(sc.kv, u).length === 1 && /menandai semua/.test(notifs(sc.kv, u)[0].title)), "each other member: one 'menandai semua' notification (no duplicate from the ordinary call)");
}));
add("C", "forum", 1, await S("FORUM-reply", M28, projSeed(M28, {}, { chat: [{ id: "c0001", at: "2026-12-01T00:00:00Z", name: R27[0].name, email: R27[0].email, text: "Pesan awal" }] }), async (sc, ck) => {
  await sc.call("POST", chat(), { cookie: await sc.as(SENDER), body: { text: "Balasan", replyTo: "c0001" } });
  const m = proj(sc.kv).chat[1];
  ck(m?.replyTo?.id === "c0001" && m.replyTo.email === R27[0].email, "reply persisted with replyTo");
  ck(notifs(sc.kv, R27[0]).length === 1 && /membalas/.test(notifs(sc.kv, R27[0])[0].title), "replied-to author: exactly one 'membalas' notification");
  ck(R27.slice(1).every((u) => notifs(sc.kv, u).length === 1 && !/membalas/.test(notifs(sc.kv, u)[0].title)), "all other members: one ordinary notification");
}));
add("C", "forum", 1, await S("FORUM-validation-and-cap", M5, projSeed(M5, {}, { chat: Array.from({ length: 300 }, (_, i) => ({ id: "c" + i, at: "2026-12-01T00:00:00Z", name: "x", email: M5[1].email, text: "lama " + i })) }), async (sc, ck) => {
  const empty = await sc.call("POST", chat(), { cookie: await sc.as(M5[0]), body: { text: "   " } });
  ck(empty.status === 400 && proj(sc.kv).chat.length === 300 && M5.every((u) => notifs(sc.kv, u).length === 0), "empty message → 400, nothing persisted, no notification", empty.status);
  await sc.call("POST", chat(), { cookie: await sc.as(M5[0]), body: { text: "baru" } });
  const c = proj(sc.kv).chat;
  ck(c.length === 300 && c[0].id === "c1" && c[299].text === "baru", "chat history capped at 300 (oldest dropped)");
}));

// ======================================================================= notifications (§13 item 2)
const hist = (n, unread = 0) => F.notifHistory(n).map((x, i) => ({ ...x, read: i >= unread }));
add("C", "notifications", 2, await S("NOTIF-list-read", M28, projSeed(M28, { ["notif:" + R27[2].email]: hist(30, 5) }), async (sc, ck) => {
  const c = await sc.as(R27[2]);
  const l = await sc.call("GET", "/api/notif", { cookie: c });
  ck(l.status === 200 && l.json?.items?.length === 30 && l.json.unread === 5, "list: 30 items, 5 unread");
  const r1 = await sc.call("POST", "/api/notif/read", { cookie: c, body: { ids: ["h0", "h1"] } });
  ck(r1.status === 200 && notifs(sc.kv, R27[2]).filter((x) => !x.read).length === 3 && notifs(sc.kv, R27[2])[0].read && !notifs(sc.kv, R27[2])[2].read, "read by ids: exactly the two ids marked read", r1.json?.unread);
  const r2 = await sc.call("POST", "/api/notif/read", { cookie: c, body: { all: true } });
  ck(r2.status === 200 && r2.json?.unread === 0 && notifs(sc.kv, R27[2]).every((x) => x.read) && notifs(sc.kv, R27[2]).length === 30, "read all: everything read, nothing deleted");
}));
add("C", "notifications", 2, await S("NOTIF-history-cap", M28, projSeed(M28, Object.fromEntries(R27.map((u) => ["notif:" + u.email, F.notifHistory(60)]))), async (sc, ck) => {
  await sc.call("POST", chat(), { cookie: await sc.as(SENDER), body: { text: "baru" } });
  const L = notifs(sc.kv, R27[0]);
  ck(L.length === 60 && !L[0].read && L[0].body === "baru" && !L.some((x) => x.id === "h59") && L.some((x) => x.id === "h58"), "newest first, capped at 60, oldest dropped");
}));
add("C", "notifications", 2, await S("NOTIF-seen-route", M28, projSeed(M28), async (sc, ck) => {
  await sc.call("POST", chat(), { cookie: await sc.as(SENDER), body: { text: "x" } });
  const c = await sc.as(R27[3]);
  const other = await sc.call("POST", "/api/mc19/seen", { cookie: c, body: { route: "#/tugas" } });
  ck(other.status === 200 && other.json?.marked === 0 && notifs(sc.kv, R27[3])[0].read === false, "seen on an unrelated route marks nothing", other.json?.marked);
  const s = await sc.call("POST", "/api/mc19/seen", { cookie: c, body: { route: `#/proyek/${F.PID}?tab=forum` } });
  ck(s.status === 200 && s.json?.marked === 1 && notifs(sc.kv, R27[3])[0].read === true && s.json.badges, "seen on the forum route marks the forum notification read and returns badges", s.json?.marked);
  ck(notifs(sc.kv, R27[4])[0].read === false, "other recipients unaffected");
}));

// ======================================================================= tasks (§13 item 3)
add("C", "tasks", 3, await S("TASK-create", M28, projSeed(M28), async (sc, ck) => {
  const r = await sc.call("POST", `/api/projects/${F.PID}/tasks`, { cookie: await sc.as(SENDER), body: { title: "Tugas baru", assignees: [R27[4].email], deadline: "2026-12-20" } });
  const t = proj(sc.kv).tasks.find((x) => x.title === "Tugas baru");
  ck(r.status === 200 && t && JSON.stringify(t.assignees) === JSON.stringify([R27[4].email]), "task persisted with its assignee");
  ck(notifs(sc.kv, R27[4]).length === 1 && M28.filter((u) => notifs(sc.kv, u).length).length === 1, "only the assignee notified");
}));
add("C", "tasks", 3, await S("TASK-create-cap", members(50), projSeed(members(50)), async (sc, ck) => {
  const ms = members(50);
  await sc.call("POST", `/api/projects/${F.PID}/tasks`, { cookie: await sc.as(ms[0]), body: { title: "Semua", assignees: ms.map((u) => u.email) } });
  const t = proj(sc.kv).tasks.find((x) => x.title === "Semua");
  ck(t && t.assignees.length === 30, "assignees capped at 30", t && t.assignees.length);
  ck(ms.filter((u) => notifs(sc.kv, u).length).length === 29 && notifs(sc.kv, ms[0]).length === 0, "29 assignees notified, creator excluded");
}));
add("C", "tasks", 3, await S("TASK-status", M28, projSeed(M28), async (sc, ck) => {
  const r = await sc.call("PATCH", `/api/projects/${F.PID}/tasks/t0001`, { cookie: await sc.as(SENDER), body: { status: "Selesai" } });
  const t = proj(sc.kv).tasks[0];
  ck(r.status === 200 && t.status === "Selesai" && t.completedAt, "status and completedAt persisted");
  ck(M28.every((u) => notifs(sc.kv, u).length === 0), "status-only update: no notification");
}));
add("C", "tasks", 3, await S("TASK-reassign", M28, projSeed(M28, {}, { tasks: [{ id: "t0001", title: "Tugas Uji", status: "Belum mulai", assignees: [R27[0].email] }] }), async (sc, ck) => {
  await sc.call("PATCH", `/api/projects/${F.PID}/tasks/t0001`, { cookie: await sc.as(SENDER), body: { assignees: [R27[0].email, R27[1].email] } });
  ck(JSON.stringify(proj(sc.kv).tasks[0].assignees) === JSON.stringify([R27[0].email, R27[1].email]), "assignees persisted");
  ck(notifs(sc.kv, R27[1]).length === 1 && notifs(sc.kv, R27[0]).length === 0, "only the newly added assignee notified");
}));

// ======================================================================= email preferences + digest (§13 items 4, 5)
const forumPost = async (sc, body = { text: "Pesan uji" }) => sc.call("POST", chat(), { cookie: await sc.as(SENDER), body });
add("C", "email", 4, await S("EMAIL-immediate", M28, projSeed(M28, GOOGLE), async (sc, ck) => {
  await forumPost(sc);
  ck(R27.every((u) => notifs(sc.kv, u).length === 1) && sc.net.gmailMessages === 27 && sc.net.n["google gmail batch"] === 1, "Google connected, default 'langsung': 27 emails in one Gmail batch", sc.net.gmailMessages);
}));
add("C", "email", 4, await S("EMAIL-mixed-prefs", M28, projSeed(M28, { ...GOOGLE, ...nmail(R27.filter((_, i) => i % 2 === 0), "harian") }), async (sc, ck) => {
  const half = R27.filter((_, i) => i % 2 === 0);
  await forumPost(sc);
  ck(half.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1) && (sc.kv.json("digestidx") || []).length === 14, "14 'harian' recipients: digest entry + index");
  ck(sc.net.gmailMessages === 13, "13 immediate emails for the others", sc.net.gmailMessages);
}));
add("C", "email", 4, await S("EMAIL-person-off-and-global-off", M28, projSeed(M28, { ...GOOGLE, ...nmail(R27.slice(0, 5), "mati") }), async (sc, ck) => {
  await forumPost(sc);
  ck(sc.net.gmailMessages === 22 && R27.every((u) => notifs(sc.kv, u).length === 1), "5 recipients 'mati': no email for them, in-app kept (22 emails)", sc.net.gmailMessages);
}));
add("C", "email", 4, await S("EMAIL-global-off", M28, projSeed(M28, { ...GOOGLE, notifcfg: { mode: "mati" } }), async (sc, ck) => {
  await forumPost(sc);
  ck(sc.net.gmailMessages === 0 && R27.every((u) => notifs(sc.kv, u).length === 1), "notifcfg.mode 'mati': no email, in-app kept");
}));
add("C", "email", 4, await S("EMAIL-mailed-flag", M28, projSeed(M28, GOOGLE), async (sc, ck) => {
  const r = await sc.call("POST", "/api/tasks/x0001/share-email", { cookie: await sc.as(SENDER), body: { to: [...R27, SENDER].map((u) => u.email), title: "Tugas dibagikan" } });
  ck(r.status === 200 && r.json?.sent === 28, "share-email: 200 sent:28");
  ck(R27.every((u) => notifs(sc.kv, u).length === 1) && notifs(sc.kv, SENDER).length === 0 && sc.net.gmailMessages === 27, "27 in-app + 27 emails (no duplicate email via __mailed), sender excluded", sc.net.gmailMessages);
}));
add("C", "email", 4, await S("EMAIL-small-batch-rule", M5, projSeed(M5, GOOGLE), async (sc, ck) => {
  await forumPost(sc, { text: "kecil" });
  ck(sc.net.gmailMessages === 4 && sc.net.n["google gmail batch"] === 1, "4 recipients (>3): one batch request", sc.net.n["google gmail batch"]);
}));
add("C", "digest", 5, await S("DIGEST-daily-cron", M28, projSeed(M28, { ...GOOGLE, digestidx: R27.slice(0, 14).map((u) => u.email), ...Object.fromEntries(R27.slice(0, 14).map((u) => ["digest:" + u.email, [{ t: "x", title: "a", body: "b", link: "#/" }, { t: "x", title: "c", body: "d", link: "#/" }]])) }), async (sc, ck) => {
  const r = await sc.cron("0 0 * * *");
  ck(r.waitUntil === 1 && r.bgRejected === 0, "daily cron completed via waitUntil without rejection");
  ck(sc.net.gmailMessages === 14 && R27.slice(0, 14).every((u) => !sc.kv.store.has("digest:" + u.email)) && (sc.kv.json("digestidx") || []).length === 0, "14 digest emails sent, digests deleted, index reset", sc.net.gmailMessages);
}));

// ======================================================================= push (§13 item 6)
{
  const subs = await Promise.all(Array.from({ length: 12 }, (_, i) => F.pushSub(100 + i)));
  const pushSeed = {};
  R27.slice(0, 9).forEach((u, i) => { pushSeed["push:" + u.email] = i === 0 ? [subs[0], subs[1]] : [subs[1 + i]]; });
  const expired = subs[2].endpoint;
  const prefs = { ["pushpref:" + R27[2].email]: { all: false, off: [] }, ["pushpref:" + R27[3].email]: { all: true, off: ["info"] } };
  add("C", "push", 6, await S("PUSH-prefs-prune", M28, projSeed(M28, { ...pushSeed, ...prefs }), async (sc, ck) => {
    sc.net.pushStatus = (p) => (("https://push.example.test" + p) === expired ? 410 : 201);
    await forumPost(sc);
    ck(sc.net.n["push send"] === 8, "8 push requests: 2 devices + 1 + 5; pushpref all:false and off:[info] skipped", sc.net.n["push send"]);
    ck((sc.kv.json("push:" + R27[1].email) || []).length === 0 && (sc.kv.json("push:" + R27[0].email) || []).length === 2, "410 subscription pruned; healthy subscriptions kept");
    ck(R27.every((u) => notifs(sc.kv, u).length === 1), "in-app notification independent of push");
  }));
  add("C", "push", 6, await S("PUSH-error-kept", M28, projSeed(M28, pushSeed), async (sc, ck) => {
    sc.net.pushStatus = () => 500;
    await forumPost(sc);
    ck(R27.slice(0, 9).every((u) => (sc.kv.json("push:" + u.email) || []).length === (u === R27[0] ? 2 : 1)), "push 500: subscriptions kept (only 404/410 prune)");
  }));
}

// ======================================================================= scheduled handlers, presence, failures (§13 item 7 — functional side)
add("C", "scheduled", "-", await S("CRON-hourly-daily", M28, projSeed(M28), async (sc, ck) => {
  const h = await sc.cron("0 * * * *"), d = await sc.cron("0 0 * * *");
  ck(h.waitUntil === 1 && h.bgRejected === 0 && d.waitUntil === 1 && d.bgRejected === 0, "hourly and daily handlers complete via waitUntil without rejection");
  ck(sc.counters.scheduled === 2 && sc.counters.fetch === 0, "scheduled invocations counted separately from fetch");
}));
add("C", "presence", "-", await S("PRESENCE-disabled", M28, projSeed(M28), async (sc, ck) => {
  const r = await sc.call("GET", "/api/mc19/ping?r=%23%2F", { cookie: await sc.as(R27[0]) });
  ck(r.status === 200 && r.json?.presenceOff === true && Array.isArray(r.json.online) && r.json.online.length === 0 && r.json.badges, "ping: presenceOff:true, empty online list, badges present");
  ck(![...sc.kv.store.keys()].some((k) => /online/.test(k)) && sc.kv.stats.ops.put.ok === 0, "no presence key written");
}));
add("C", "failures", 7, await S("FAIL-strict-project-write", M28, projSeed(M28), async (sc, ck) => {
  const r = await forumPost(sc);
  ck(r.status === 503 && proj(sc.kv).chat.length === 0 && R27.every((u) => notifs(sc.kv, u).length === 0), "project write fails → 503, nothing persisted, no notification (strict write path)", r.status);
  ck(r.json?.error && !/proj:|stack|Error:/.test(r.text), "error message has no internal key or stack");
}, { kvOpts: { faults: { put: () => true } } }));
add("C", "failures", 7, await S("FAIL-notion-retry-fallback", M5, projSeed(M5), async (sc, ck) => {
  sc.net.notionFault = (cat, n) => (/query/.test(cat) && n <= 2 ? { status: 429, retry: true, headers: { "Retry-After": "1" } } : null);
  const r = await forumPost(sc, { text: "x" });
  ck(r.status === 200 && proj(sc.kv).chat.length === 1, "Notion 429 ×2 on the access-list lookup: request still succeeds and persists");
  ck(sc.net.notionRetries === 2 && F.clock.timers.some((t) => t >= 1000), "bounded retry honouring Retry-After", sc.net.notionRetries);
}));

// ======================================================================= isolate read cache — category D (INSTRUMENTED copy:
// exact bytes + one appended export of the internal counter object Ht, anchor checked to occur exactly once)
{
  const { mod: modI } = await loadInstrumented(A.bytes, ["Ht"]);
  const H = modI.__mc34Ht;
  const delta = (a, b) => Object.fromEntries(Object.keys(a).map((k) => [k, b[k] - a[k]]));
  results.push(Object.assign({ category: "D", area: "isolate read cache (instrumented)", section13: "-" }, await S("INSTR-read-cache-strict-keys", M5, projSeed(M5), async (sc, ck) => {
    const c = await sc.as(M5[1]);
    ck(H && typeof H.hit === "number", "instrumented export __mc34Ht present (counter object of the exact artifact)");
    const p = `/api/projects/${F.PID}`;
    await sc.call("GET", p, { cookie: c }, modI);
    const h1 = { ...H }; F.advance(5000);
    const r2 = await sc.call("GET", p, { cookie: c }, modI);
    const d = delta(h1, { ...H });
    ck(r2.status === 200 && r2.json?.members?.length === 5, "second project read 200 with members");
    ck((sc.kv.stats.cat["proj:*"]?.get || 0) === 2 && d.miss === 1, "strict key proj:* bypasses the isolate read cache (read from KV both times, 1 counted miss)", JSON.stringify(d));
    ck(d.hit === 2 && d.write === 0 && d.skipWrite === 0, "non-strict config keys served from the isolate cache within 30 s; no write", JSON.stringify(d));
    const n0 = { ...H };
    await sc.call("GET", "/api/notif", { cookie: c }, modI); F.advance(5000);
    await sc.call("GET", "/api/notif", { cookie: c }, modI);
    const dn = delta(n0, { ...H });
    ck((sc.kv.stats.cat["notif:*"]?.get || 0) === 1 && dn.hit === 1 && dn.miss === 1, "notif:* (non-strict) cached in the isolate: second list within 30 s is a cache hit (1 KV read for 2 lists)", JSON.stringify(dn));
  }, { mod: modI })));
}

// ======================================================================= frontend polling (§13 item 9) — category G
const js = decodeAppJs(A.bytes);
const fe = [];
for (const [k, a] of Object.entries(POLL_ANCHORS)) fe.push({ ok: count(js, a) === 1, label: `static: ${k} polling statement present exactly once (interval constant in the anchor)` });
fe.push({ ok: count(js, STOP_ANCHOR) === 1 && count(js, "clearInterval(mc19S.timer);clearInterval(mc19S.rdT)") === 1 && count(js, "clearInterval(window.__mcXpoll)") >= 2, label: "static: mc31Stop clears notif, ping, forum and Hari H timers" });
// MCFITUR-36: forum hidden = the initial read POST only; Hari H hidden = no request (visible counts unchanged)
const expectSim = { notif: { visible: 31, hidden: 1 }, ping: { visible: 61, hidden: 1 }, forum: { visible: 81, hidden: 1 }, harih: { visible: 180, hidden: 0 } };
for (const [mech, vis] of Object.entries(expectSim))
  for (const [v, n] of Object.entries(vis)) {
    const s = await simulate(js, mech, 60, v);
    fe.push({ ok: s.requests === n, label: `simulated 60 min, tab ${v}: ${mech} → ${n} requests`, info: s.requests });
    fe.push({ ok: s.activeTimersAfterDoubleStart === 1, label: `simulated: starting ${mech} twice leaves exactly 1 timer (${v})`, info: s.activeTimersAfterDoubleStart });
  }
results.push({ category: "G", area: "frontend polling", section13: 9, id: "FE-polling", ok: fe.every((c) => c.ok), checks: fe, metrics: null });

// ======================================================================= MCFITUR-36 focused polling verification — category G (mandatory in A5)
// alat-uji/mcfitur36/test-polling.mjs runs on THIS artifact (same MC34_DIST, same run id) in a child process; its evidence
// must be complete, passing, fresh and for this artifact (alat-uji/mcfitur36/evidence.mjs). One check per focused scenario
// and per mutation-detection case, plus the evidence validation itself; a missing or rejected evidence file fails A5.
{
  // loaded here (not statically) so that a missing MCFITUR-33 fixture still fails the suite at load time with its own error (N29)
  const { POLLING_SUITE, pollingEvidenceErrors } = await import("../mcfitur36/evidence.mjs");
  const ev = path.join(ROOT, "alat-uji", "mcfitur36", "work", "polling-results.json");
  const started = performance.timeOrigin + performance.now() - 1; // real time (lib.mjs installs a fixture Date)
  const r = spawnSync(process.execPath, [path.join(ROOT, "alat-uji", "mcfitur36", "test-polling.mjs")], { cwd: ROOT, env: { ...process.env, MC34_RUN_ID: RUN_ID, MC34_DIST: artifactPath() }, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 10 * 60e3 });
  let j = null, readErr = null;
  try { if (!(fs.statSync(ev).mtimeMs > started)) throw new Error("stale evidence file"); j = JSON.parse(fs.readFileSync(ev, "utf8")); } catch (e) { readErr = e.message; }
  const errs = readErr ? [readErr] : pollingEvidenceErrors(j, { runId: RUN_ID, artifactSha256: A.meta.sha256 });
  const pc = [{ ok: r.status === 0, label: `${POLLING_SUITE} exits 0`, info: r.status === 0 ? undefined : String(r.status) + " " + ((r.stdout || "") + (r.stderr || "")).trim().split("\n").slice(-3).join(" | ") }];
  pc.push({ ok: !errs.length, label: "focused polling evidence complete, passing, from this run and for this artifact", info: errs.length ? errs.slice(0, 3).join("; ") : undefined });
  for (const x of (j && j.results) || []) pc.push({ ok: x.ok === true, label: `focused ${x.id}: ${x.title} (${x.checks.length} checks)` });
  for (const m of (j && j.mutation && j.mutation.rows) || []) pc.push({ ok: m.ok === true, label: `mutant ${m.id} detected (${m.what})`, info: m.ok ? m.failedScenarios.join(",") : m.error || "not detected" });
  results.push({ category: "G", area: "frontend polling (MCFITUR-36 visibility-aware)", section13: 9, id: "FE-visibility-polling", ok: pc.every((c) => c.ok), checks: pc, metrics: j ? { focusedScenarios: j.summary.scenarios, focusedChecks: j.summary.checks, mutantsDetected: j.mutation.killed } : null });
}

// ======================================================================= report
const pass = results.filter((r) => r.ok).length, failN = results.length - pass;
const checks = results.reduce((a, r) => a + r.checks.length, 0), checksFailed = results.reduce((a, r) => a + r.checks.filter((c) => !c.ok).length, 0);
for (const r of results) {
  console.log(fmt(r.ok ? "PASS" : "FAIL", `[${r.category}] ${r.id}  (${r.area}${r.section13 !== "-" ? ", §13 item " + r.section13 : ""})`));
  for (const c of r.checks.filter((c) => !c.ok)) console.log("           ✗ " + c.label + (c.info ? "  — " + c.info : ""));
}
const file = writeResult("regression-results", {
  suite: "test-regression", artifact: A.meta, classification: { C: "exact generated artifact (exported handlers)", D: "instrumented copy (exact bytes + appended export, anchor-checked)", G: "simulated/static frontend (original app.js functions)" },
  summary: { scenarios: results.length, passed: pass, failed: failN, checks, checksFailed, exact: results.filter((r) => r.category === "C").length, instrumented: results.filter((r) => r.category === "D").length, frontend: results.filter((r) => r.category === "G").length },
  unhandledRejections: unhandledRejections().length, elapsedMs: Math.round(performance.now() - t0), results,
});
console.log(`\n${pass}/${results.length} scenarios PASS (correctness), ${checks - checksFailed}/${checks} checks → ${file}  [artifact ${A.meta.sha256.slice(0, 12)}…${A.meta.canonical ? " canonical" : " NOT canonical"}]`);
void ROOT;
process.exit(failN ? 1 : 0);
