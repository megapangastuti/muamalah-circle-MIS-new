// MCFITUR-35A — focused correctness tests: notification history preservation, per-recipient failure isolation, digest
// preservation (Xn), limited cron digest preservation (Qn) and PII-free aggregate failure reporting (F1).
// Exact generated artifact through its exported fetch()/scheduled() handlers, mock KV / network only (MCFITUR-34 lib).
//
// usage (from notion-setup/, after `node scripts/build.mjs`):  node alat-uji/mcfitur35a/test-notif-integrity.mjs
//   env MC34_DIST=<file> runs the same scenarios against another artifact (e.g. the MCFITUR-31 snapshot, to show which
//   checks the unfixed code fails). Exit 0 only when every check passes.
//
// Mandatory Track A step A10 (scripts/verify-all.mjs): the focused correctness scenarios AND the exact resource assertions
// (resource-expectations.json, shared workloads.mjs) run in this one process; the result records the verify-all run id
// (MC34_RUN_ID) and the sha256 of the artifact under test, so verify-all rejects missing, stale or foreign evidence.
//
// MCFITUR-37A (MCFITUR-37A-PHASE-2-OWNER-APPROVAL): section F2 adds the focused digest delivery reliability scenarios
// (digest-reliability.mjs, per-recipient Gmail model gmail-model.mjs) and a mutation check (MUT-37A, every approved
// safety property removed in turn must be detected). C07 carries the approved active expectation (delivery before
// cleanup); the historical C07 reproduction stays documented in docs/MCFITUR-35A-NOTIFICATION-INTEGRITY.md §3.5–3.6.
//
// MCFITUR-37 (Alt 1, owner-approved): section F3 adds the Gmail delivery-path scenarios E01–E19 (email-delivery.mjs: Ze
// called through an instrumented temporary copy, plus caller-level Qn and forum scenarios) and a mutation check (MUT-37).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { F, loadArtifact, scenario, warmup, members, GOOGLE, notifs, proj, nmail, projSeed, fmt } from "../mcfitur34/lib.mjs";
import { pinDay, runWorkloads, compareWorkloads } from "./workloads.mjs";
import { runDigestReliability, hookedText, loadModule, MUTANTS_37A, mutantText } from "./digest-reliability.mjs";
import { digestProfile } from "./digest-profile.mjs";
import { runEmailDelivery, loadZe, MUTANTS_37, mutantText37 } from "./email-delivery.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const t0 = performance.now();
const A = await loadArtifact();
const mod = A.mod;
await warmup(mod);

const M5 = members(5), M28 = members(28), R27 = M28.slice(1), SENDER = M28[0];
const POS = { first: R27[0], middle: R27[13], last: R27[26] };
const chat = (pid = F.PID) => `/api/projects/${pid}/chat`;
const hist = (n, unread = 0) => F.notifHistory(n).map((x, i) => ({ ...x, read: i >= unread }));
const histSeed = (list, n = 30) => Object.fromEntries(list.map((u) => ["notif:" + u.email, hist(n)]));
const raw = (sc, k) => sc.kv.store.get(k);
const puts = (sc, re, ok) => sc.kv.stats.log.filter((l) => l.op === "put" && re.test(l.cat) && (ok === undefined || l.ok === ok)).length;
const ops = (sc, op, re) => sc.kv.stats.log.filter((l) => l.op === op && re.test(l.cat)).length;
const ttlSpy = (sc) => { const t = []; const op = sc.kv.put.bind(sc.kv); sc.kv.put = async (k, v, o) => { t.push({ k, ttl: o && o.expirationTtl }); return op(k, v, o); }; return t; };
const DIGEST_OLD = (n) => Array.from({ length: n }, (_, i) => ({ t: "2026-11-30T00:00:00.000Z", title: "lama " + i, body: "", link: "#/" }));
const OUTSIDER = "luar-indeks@example.test";

const results = [];
const SUM_RE = /^MCFITUR-35A notifikasi tidak lengkap: (\{.*\})$/;
const summaries = (r) => r.logs.map((l) => l.match(SUM_RE)).filter(Boolean).map((m) => JSON.parse(m[1]));
async function T(id, area, people, seed, body, { kvOpts, after } = {}) {
  const r = await scenario(id, people, seed, body, { mod, kvOpts });
  const extra = (ok, label, info = "") => r.checks.push({ ok: !!ok, label, info: String(info) });
  if (after) { try { after(r, extra, summaries(r)); } catch (e) { extra(false, "post-checks ran", e.message); } }
  r.ok = r.checks.every((c) => c.ok);
  results.push({ ...r, area });
  return r;
}
const post = async (sc, who = SENDER, body = { text: "Pesan uji" }, pid = F.PID) => sc.call("POST", chat(pid), { cookie: await sc.as(who), body });
const sumIs = (extra, s, want, label) => {
  const got = s.length === 1 ? s[0] : null;
  const ok = got && Object.entries(want).every(([k, v]) => got[k] === v);
  extra(ok, label, JSON.stringify(got || s));
};

// ============================================================ A. notification history (Q)
await T("N01-missing-history", "history", M5, projSeed(M5), async (sc, ck) => {
  const ttl = ttlSpy(sc);
  const r = await post(sc);
  const n = notifs(sc.kv, M5[1]);
  ck(r.status === 200 && M5.slice(1).every((u) => notifs(sc.kv, u).length === 1), "missing key starts a one-item list for every recipient");
  ck(n[0] && JSON.stringify(Object.keys(n[0])) === JSON.stringify(["id", "t", "kind", "title", "body", "link", "read"]) && n[0].read === false && n[0].kind === "info" && /^[0-9a-f]{8}$/.test(n[0].id), "item schema unchanged (id,t,kind,title,body,link,read)", JSON.stringify(n[0]));
  ck(ttl.filter((x) => /^notif:/.test(x.k)).every((x) => x.ttl === 60 * 86400) && ttl.filter((x) => /^notif:/.test(x.k)).length === 4, "notif:* written with TTL 60 days", JSON.stringify(ttl.map((x) => x.ttl)));
}, { after: (r, extra, s) => extra(s.length === 0, "full success: no failure summary logged") });

await T("N02-existing-history-order", "history", M5, projSeed(M5, histSeed(M5.slice(1), 30)), async (sc, ck) => {
  await post(sc);
  const n = notifs(sc.kv, M5[1]);
  ck(n.length === 31 && n[0].title.includes(SENDER.name) && n.slice(1).map((x) => x.id).join() === hist(30).map((x) => x.id).join(), "new item first, existing 30 kept in order");
});

await T("N03-retention-limit", "history", M5, projSeed(M5, { ["notif:" + M5[1].email]: hist(60), ["notif:" + M5[2].email]: hist(75) }), async (sc, ck) => {
  await post(sc);
  const a = notifs(sc.kv, M5[1]), b = notifs(sc.kv, M5[2]);
  ck(a.length === 60 && a[1].id === "h0" && a[59].id === "h58", "at the limit (60): newest first, oldest dropped, still 60");
  ck(b.length === 60 && b[1].id === "h0" && b[59].id === "h58", "above the limit (75): trimmed to 60");
});

await T("N04-read-failure-all (KI-01 correctness)", "history", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
  const before = R27.map((u) => raw(sc, "notif:" + u.email));
  const r = await post(sc);
  ck(r.status === 200 && proj(sc.kv).chat.length === 1, "HTTP 200, forum message persisted once");
  ck(R27.every((u, i) => raw(sc, "notif:" + u.email) === before[i]), "all 27 histories byte-identical after the failed read");
  ck(puts(sc, /^notif:/) === 0, "no notif:* write attempted after a failed read", puts(sc, /^notif:/));
}, { kvOpts: { faults: { get: (k) => /^notif:/.test(k) } }, after: (r, extra, s) => sumIs(extra, s, { scope: "notif", total: 27, ok: 0, readFail: 27, writeFail: 0, jsonBad: 0, shapeBad: 0, unexpectedError: 0 }, "summary: total 27, readFail 27, ok 0") });

for (const [name, u] of Object.entries(POS)) {
  await T(`N05-invalid-json-${name}`, "history", M28, projSeed(M28, { ...histSeed(R27), ["notif:" + u.email]: "{not-json" }), async (sc, ck) => {
    const r = await post(sc);
    ck(r.status === 200 && proj(sc.kv).chat.length === 1, "HTTP 200, message persisted once");
    ck(raw(sc, "notif:" + u.email) === "{not-json", "invalid JSON bytes preserved (not overwritten)");
    ck(R27.filter((x) => x !== u).every((x) => notifs(sc.kv, x).length === 31), "the other 26 recipients notified");
  }, { after: (r, extra, s) => sumIs(extra, s, { total: 27, ok: 26, jsonBad: 1, readFail: 0, writeFail: 0 }, "summary: ok 26, jsonBad 1") });
}
const SHAPES = { object: { foo: 1 }, string: JSON.stringify("abc"), null: "null", number: "42" };
for (const [shape, val] of Object.entries(SHAPES)) {
  const u = shape === "object" ? POS.middle : shape === "string" ? POS.first : POS.last;
  await T(`N06-invalid-shape-${shape}`, "history", M28, projSeed(M28, { ...histSeed(R27), ["notif:" + u.email]: val }), async (sc, ck) => {
    const before = raw(sc, "notif:" + u.email);
    const r = await post(sc);
    ck(r.status === 200, "malformed history does not cause HTTP 500", r.status);
    ck(proj(sc.kv).chat.length === 1 && puts(sc, /^proj:/) === 1, "primary write persisted exactly once in this request");
    ck(raw(sc, "notif:" + u.email) === before, "malformed value preserved");
    ck(R27.filter((x) => x !== u).every((x) => notifs(sc.kv, x).length === 31), "the other 26 recipients notified");
  }, { after: (r, extra, s) => sumIs(extra, s, { total: 27, ok: 26, shapeBad: 1, jsonBad: 0, readFail: 0, unexpectedError: 0 }, "summary: ok 26, shapeBad 1") });
}

for (const [name, u] of Object.entries(POS)) {
  await T(`N07-write-failure-${name}`, "history", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
    const before = raw(sc, "notif:" + u.email);
    const r = await post(sc);
    ck(r.status === 200 && proj(sc.kv).chat.length === 1 && puts(sc, /^proj:/) === 1, "HTTP 200, primary persisted once");
    ck(raw(sc, "notif:" + u.email) === before, "failed recipient keeps its old history");
    ck(R27.filter((x) => x !== u).every((x) => notifs(sc.kv, x).length === 31), "other recipients continue successfully");
  }, { kvOpts: { faults: { put: (k) => k === "notif:" + u.email } }, after: (r, extra, s) => sumIs(extra, s, { total: 27, ok: 26, writeFail: 1, readFail: 0 }, "summary: ok 26, writeFail 1") });
}

for (const [id, k] of [["F2", 1], ["F3", 14], ["F4", 27]]) {
  await T(`N08-partial-cut-${id} (KI-02 reporting)`, "history", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
    const r = await post(sc);
    ck(r.status === 200 && proj(sc.kv).chat.length === 1 && puts(sc, /^proj:/, true) === 1, "HTTP 200 (no error after a successful primary write), primary persisted once");
  }, { kvOpts: { faults: { put: (key, n) => n > k } }, after: (r, extra, s) => sumIs(extra, s, { total: 27, ok: k - 1, writeFail: 28 - k }, `summary reports ok ${k - 1}, writeFail ${28 - k}`) });
}

await T("N09-complete-notification-failure", "primary", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
  const r = await post(sc);
  ck(r.status === 200 && proj(sc.kv).chat.length === 1 && puts(sc, /^proj:/, true) === 1, "every notif write fails: HTTP 200, message persisted once");
  ck(R27.every((u) => notifs(sc.kv, u).length === 30), "all histories unchanged");
}, { kvOpts: { faults: { put: (k) => /^notif:/.test(k) } }, after: (r, extra, s) => sumIs(extra, s, { total: 27, ok: 0, writeFail: 27 }, "summary: writeFail 27") });

{
  const X = R27[3];
  let failed = 0;
  await T("N10-failed-write-not-cached", "history", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
    await post(sc, SENDER, { text: "satu" });
    const g = await sc.call("GET", "/api/notif", { cookie: await sc.as(X) });
    ck(g.status === 200 && g.json.items.length === 30 && !g.json.items.some((x) => /satu/.test(x.body)), "same isolate right after the failed write: GET shows the stored 30 items (cache not updated by the failed write)", g.json && g.json.items.length);
    await post(sc, SENDER, { text: "dua" });
    const n = notifs(sc.kv, X);
    ck(n.length === 31 && n[0].body === "dua" && n.slice(1).every((x) => x.id.startsWith("h")), "next successful notification builds on the stored history, not on the failed value");
  }, { kvOpts: { faults: { put: (k) => k === "notif:" + X.email && !failed++ } } });
}

await T("N11-dedup-and-exclusion", "history", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
  const r1 = R27[0];
  const r = await post(sc, SENDER, { text: "hai", mentions: [r1.email, r1.email.toUpperCase(), " " + r1.email, SENDER.email] });
  ck(r.status === 200 && notifs(sc.kv, r1).length === 31 && /menandai Anda/.test(notifs(sc.kv, r1)[0].title), "mentioned member notified exactly once (dedup)");
  ck(notifs(sc.kv, SENDER).length === 0 && R27.slice(1).every((u) => notifs(sc.kv, u).length === 31), "sender excluded, every other member once");
});
await T("N12-summary-counts-exclusion", "history", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
  const r = await post(sc);
  ck(r.status === 200, "HTTP 200");
}, { kvOpts: { faults: { get: (k) => /^notif:/.test(k) } }, after: (r, extra, s) => sumIs(extra, s, { total: 27 }, "summary total = 27 intended recipients (sender excluded, deduplicated)") });

// ============================================================ B. primary business operation
await T("P01-primary-fails-before-notification", "primary", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
  const r = await post(sc);
  ck(r.status === 503 && proj(sc.kv).chat.length === 0, "strict proj:* write failure → 503, nothing persisted", r.status);
  ck(puts(sc, /^notif:/) === 0 && ops(sc, "get", /^notif:/) === 0, "no notification read or write");
}, { kvOpts: { faults: { put: (k) => /^proj:/.test(k) } }, after: (r, extra, s) => extra(s.length === 0, "no notification summary (Q never ran)") });

await T("P02-primary-and-notification-succeed", "primary", M28, projSeed(M28, histSeed(R27)), async (sc, ck) => {
  const r = await post(sc);
  ck(r.status === 200 && r.json && r.json.ok === true && Array.isArray(r.json.chat) && r.json.chat.length === 1, "response contract unchanged: {ok:true, chat:[...]}", JSON.stringify(Object.keys(r.json || {})));
  ck(puts(sc, /^proj:/) === 1 && R27.every((u) => notifs(sc.kv, u).length === 31), "primary persisted once; 27 recipients notified");
}, { after: (r, extra, s) => extra(s.length === 0, "no failure summary on full success") });

await T("P03-task-create-malformed-assignee-history", "primary", M28, projSeed(M28, { ["notif:" + R27[4].email]: { broken: true } }), async (sc, ck) => {
  const r = await sc.call("POST", `/api/projects/${F.PID}/tasks`, { cookie: await sc.as(SENDER), body: { title: "Tugas baru", assignees: [R27[4].email, R27[5].email] } });
  const t = proj(sc.kv).tasks.filter((x) => x.title === "Tugas baru");
  ck(r.status === 200 && t.length === 1 && puts(sc, /^proj:/) === 1, "task persisted once, HTTP 200 despite a malformed assignee history", r.status);
  ck(notifs(sc.kv, R27[5]).length === 1 && raw(sc, "notif:" + R27[4].email) === JSON.stringify({ broken: true }), "other assignee notified; malformed history preserved");
});

// the outsider is an active access-list Volunteer (scenario people), but not a project member
await T("P04-non-member-denied", "primary", [...M5, F.user(999)], projSeed(M5), async (sc, ck) => {
  const r = await post(sc, F.user(999));
  ck(r.status === 403 && proj(sc.kv).chat.length === 0 && M5.every((u) => notifs(sc.kv, u).length === 0), "non-member → 403, no message, no notification", r.status);
});

// ============================================================ C. channels stay independent of in-app persistence
{
  const subs = await Promise.all(Array.from({ length: 3 }, (_, i) => F.pushSub(300 + i)));
  const pushSeed = Object.fromEntries(R27.slice(0, 3).map((u, i) => ["push:" + u.email, [subs[i]]]));
  await T("X01-push-and-email-despite-notif-read-failure", "channels", M28, projSeed(M28, { ...GOOGLE, ...histSeed(R27), ...pushSeed }), async (sc, ck) => {
    const r = await post(sc);
    ck(r.status === 200 && (sc.net.n["push send"] || 0) === 3, "web push still sent to the 3 subscribers", sc.net.n["push send"]);
    ck(sc.net.gmailMessages === 27, "immediate email still sent to 27 recipients", sc.net.gmailMessages);
    ck(R27.every((u) => notifs(sc.kv, u).length === 30), "in-app histories preserved");
  }, { kvOpts: { faults: { get: (k) => /^notif:/.test(k) } } });
  await T("X02-push-and-email-success", "channels", M28, projSeed(M28, { ...GOOGLE, ...pushSeed }), async (sc, ck) => {
    await post(sc);
    ck((sc.net.n["push send"] || 0) === 3 && sc.net.gmailMessages === 27 && sc.net.n["google gmail batch"] === 1, "success path: 3 push, 27 emails in one batch");
  });
}

// ============================================================ D. mark-as-read / GET (unchanged paths)
await T("R01-get-and-mark-read", "compat", M28, projSeed(M28, { ["notif:" + R27[2].email]: hist(30, 5) }), async (sc, ck) => {
  const c = await sc.as(R27[2]);
  const g = await sc.call("GET", "/api/notif", { cookie: c });
  ck(g.status === 200 && g.json.items.length === 30 && g.json.unread === 5, "GET /api/notif: 30 items, 5 unread");
  const m = await sc.call("POST", "/api/notif/read", { cookie: c, body: { ids: ["h0", "h1"] } });
  ck(m.status === 200 && m.json.ok === true && m.json.unread === 3 && notifs(sc.kv, R27[2]).filter((x) => !x.read).length === 3, "mark two read → unread 3, persisted");
  const a = await sc.call("POST", "/api/notif/read", { cookie: c, body: { all: true } });
  ck(a.json.unread === 0 && notifs(sc.kv, R27[2]).every((x) => x.read), "mark all read");
});
await T("R02-get-and-mark-read-on-read-failure", "compat", M28, projSeed(M28, { ["notif:" + R27[2].email]: hist(30, 5) }), async (sc, ck) => {
  const c = await sc.as(R27[2]);
  const g = await sc.call("GET", "/api/notif", { cookie: c });
  const m = await sc.call("POST", "/api/notif/read", { cookie: c, body: { all: true } });
  ck(g.status === 200 && g.json.items.length === 0 && m.status === 503 && m.json.ok !== true, "GET unchanged; failed mark-read reports 503");
  ck(puts(sc, /^notif:/) === 0 && raw(sc, "notif:" + R27[2].email) === JSON.stringify(hist(30, 5)), "no write; stored history bytes untouched");
  ck(!JSON.stringify(m.json).includes(R27[2].email) && !JSON.stringify(m.json).includes("notif:"), "error does not expose recipient or key");
}, { kvOpts: { faults: { get: (k) => /^notif:/.test(k) } } });

// REL-01: independent endpoint fault coverage; all data and integrations are synthetic.
for (const [label, endpoint, body] of [
  ["read", "/api/notif/read", { all: true }],
  ["seen", "/api/mc19/seen", { route: "#/" }],
]) {
  const recipient = R27[2], key = "notif:" + recipient.email;
  for (const [kind, value] of [["json", "{broken"], ["shape", JSON.stringify({ invalid: true })]]) {
    await T("REL01-" + label + "-" + kind, "compat", M28, projSeed(M28), async (sc, ck) => {
      sc.kv.store.set(key, value);
      const response = await sc.call("POST", endpoint, { cookie: await sc.as(recipient), body });
      ck(response.status === 500 && response.json.ok !== true, "invalid stored data rejected");
      ck(raw(sc, key) === value && puts(sc, /^notif:/) === 0, "bytes preserved; no write");
    });
  }
  await T("REL01-" + label + "-put-failure", "compat", M28,
    projSeed(M28, { [key]: hist(1, 1) }), async (sc, ck) => {
      const before = raw(sc, key);
      const response = await sc.call("POST", endpoint, { cookie: await sc.as(recipient), body });
      ck(response.status === 503 && response.json.ok !== true, "failed put reported");
      ck(raw(sc, key) === before, "mock rejected put preserves bytes");
    }, { kvOpts: { faults: { put: (k) => k === key } } });
}

// ============================================================ E. digest (Xn)
const harian = (extra = {}) => projSeed(M28, { ...GOOGLE, ...nmail(R27, "harian"), ...extra });
await T("D01-digest-success", "digest", M28, harian({ digestidx: [OUTSIDER] }), async (sc, ck) => {
  const ttl = ttlSpy(sc);
  const r = await post(sc);
  const d = sc.kv.json("digest:" + R27[0].email);
  ck(r.status === 200 && R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1) && JSON.stringify(Object.keys(d[0])) === JSON.stringify(["t", "title", "body", "link"]), "27 digest entries, schema unchanged");
  const idx = sc.kv.json("digestidx");
  ck(idx.length === 28 && idx[0] === OUTSIDER && R27.every((u) => idx.includes(u.email)), "index: unrelated recipient kept + 27 added");
  ck(ttl.filter((x) => /^digest/.test(x.k)).every((x) => x.ttl === 7 * 86400), "digest:* and digestidx TTL 7 days");
  ck(sc.net.gmailMessages === 0 && R27.every((u) => notifs(sc.kv, u).length === 1), "no immediate email for 'harian'; in-app delivered");
}, { after: (r, extra, s) => extra(s.length === 0, "no failure summary") });

await T("D02-digest-existing-and-retention", "digest", M28, harian({ ["digest:" + R27[0].email]: DIGEST_OLD(3), ["digest:" + R27[1].email]: DIGEST_OLD(50) }), async (sc, ck) => {
  await post(sc);
  const a = sc.kv.json("digest:" + R27[0].email), b = sc.kv.json("digest:" + R27[1].email), c = sc.kv.json("digest:" + R27[2].email);
  ck(a.length === 4 && a[0].title === "lama 0" && a[3].title.includes(SENDER.name), "existing 3 kept, new entry appended last");
  ck(b.length === 50 && b[0].title === "lama 1" && b[49].title.includes(SENDER.name), "at 50: oldest dropped, still 50");
  ck(c.length === 1, "missing digest starts a one-entry list");
});

await T("D03-digest-read-failure", "digest", M28, harian({ ...Object.fromEntries(R27.map((u) => ["digest:" + u.email, DIGEST_OLD(2)])), digestidx: [OUTSIDER, ...R27.map((u) => u.email)] }), async (sc, ck) => {
  const before = R27.map((u) => raw(sc, "digest:" + u.email)), idx = raw(sc, "digestidx");
  const r = await post(sc);
  ck(r.status === 200 && R27.every((u, i) => raw(sc, "digest:" + u.email) === before[i]), "existing digests byte-identical after failed reads");
  ck(raw(sc, "digestidx") === idx && puts(sc, /^digest/) === 0, "index untouched, no digest write", puts(sc, /^digest/));
  ck(R27.every((u) => notifs(sc.kv, u).length === 1), "in-app notification unaffected");
}, { kvOpts: { faults: { get: (k) => /^digest:/.test(k) } }, after: (r, extra, s) => sumIs(extra, s, { ok: 27, digestTotal: 27, digestReadFail: 27, digestOk: 0 }, "summary: digestReadFail 27, in-app ok 27") });

await T("D04-digest-malformed", "digest", M28, harian({ ["digest:" + POS.first.email]: "{bad", ["digest:" + POS.last.email]: { x: 1 }, digestidx: [OUTSIDER] }), async (sc, ck) => {
  await post(sc);
  ck(raw(sc, "digest:" + POS.first.email) === "{bad" && raw(sc, "digest:" + POS.last.email) === JSON.stringify({ x: 1 }), "malformed digests preserved");
  const idx = sc.kv.json("digestidx");
  ck(idx.length === 26 && idx[0] === OUTSIDER && !idx.includes(POS.first.email) && !idx.includes(POS.last.email), "other 25 indexed, outsider kept, malformed recipients not indexed");
}, { after: (r, extra, s) => sumIs(extra, s, { digestTotal: 27, digestOk: 25, digestJsonBad: 1, digestShapeBad: 1 }, "summary: digestJsonBad 1, digestShapeBad 1") });

await T("D05-digest-write-failure (KI-03 correctness)", "digest", M28, harian({ ["digest:" + R27[0].email]: DIGEST_OLD(2), digestidx: [OUTSIDER] }), async (sc, ck) => {
  const old = raw(sc, "digest:" + R27[0].email);
  const r = await post(sc);
  ck(r.status === 200 && proj(sc.kv).chat.length === 1 && R27.every((u) => notifs(sc.kv, u).length === 1), "HTTP 200, message and in-app notifications persisted");
  ck(raw(sc, "digest:" + R27[0].email) === old && JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify([OUTSIDER]), "existing digest and index preserved");
  ck(puts(sc, /^digestidx$/) === 0 && ops(sc, "get", /^digestidx$/) === 0, "no index read/write after a failed digest write", puts(sc, /^digestidx$/));
}, { kvOpts: { faults: { put: (k) => /^digest/.test(k) } }, after: (r, extra, s) => sumIs(extra, s, { ok: 27, digestTotal: 27, digestOk: 0, digestWriteFail: 27 }, "failure surfaced: summary digestWriteFail 27") });

await T("D06-digest-index-read-failure", "digest", M28, harian({ digestidx: [OUTSIDER] }), async (sc, ck) => {
  await post(sc);
  ck(R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1), "digest entries written");
  ck(JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify([OUTSIDER]) && puts(sc, /^digestidx$/) === 0, "index not overwritten after a failed index read");
}, { kvOpts: { faults: { get: (k) => k === "digestidx" } }, after: (r, extra, s) => sumIs(extra, s, { digestOk: 27, digestIdxReadFail: 27 }, "summary: digestIdxReadFail 27 (orphaned entries reported)") });

await T("D07-digest-index-malformed", "digest", M28, harian({ digestidx: { not: "array" } }), async (sc, ck) => {
  await post(sc);
  ck(raw(sc, "digestidx") === JSON.stringify({ not: "array" }) && puts(sc, /^digestidx$/) === 0, "malformed index preserved");
}, { after: (r, extra, s) => sumIs(extra, s, { digestOk: 27, digestIdxBad: 27 }, "summary: digestIdxBad 27") });

await T("D08-digest-index-write-failure", "digest", M28, harian({ digestidx: [OUTSIDER] }), async (sc, ck) => {
  await post(sc);
  ck(R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1) && JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify([OUTSIDER]), "entries written, index unchanged (outsider kept)");
}, { kvOpts: { faults: { put: (k) => k === "digestidx" } }, after: (r, extra, s) => sumIs(extra, s, { digestOk: 27, digestIdxWriteFail: 27 }, "summary: digestIdxWriteFail 27") });

{
  let idxPuts = 0;
  await T("D09-partial-digest-vs-index", "digest", M28, harian({ digestidx: [OUTSIDER] }), async (sc, ck) => {
    await post(sc, SENDER, { text: "satu" });
    const idx = sc.kv.json("digestidx");
    ck(R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 1), "all 27 digest entries written");
    ck(idx.length === 6 && idx[0] === OUTSIDER, "index: outsider + the 5 recipients indexed before the index writes started failing", idx.length);
    F.advance(10 * 60e3);
    idxPuts = 1e9; // faults off from here
    await post(sc, SENDER, { text: "dua" });
    const idx2 = sc.kv.json("digestidx");
    ck(idx2.length === 28 && idx2[0] === OUTSIDER && R27.every((u) => (sc.kv.json("digest:" + u.email) || []).length === 2), "next digest for the same recipients re-indexes the orphaned entries (no loss, no duplicate entry)", idx2.length);
  }, { kvOpts: { faults: { put: (k) => k === "digestidx" && ++idxPuts > 5 && idxPuts < 1e9 } }, after: (r, extra, s) => extra(s.length >= 1 && s[0].digestIdxWriteFail === 22 && s[0].digestOk === 27, "first message: summary digestIdxWriteFail 22 (orphan risk surfaced)", JSON.stringify(s)) });
}

// ============================================================ F. cron digest (Qn, limited 2C)
// outside the monthly-reminder window (15th–21st WIB); a distinct 2-hour offset per scenario keeps pinned scenarios from
// landing on the same mock instant (the module-level isolate KV cache would otherwise still be "fresh" across scenarios)
// (pinDay is shared with the resource workloads: workloads.mjs — 4th–10th WIB, distinct 70-minute offset per pinned run)
const cronSeed = (n, extra = {}) => projSeed(M28, { ...GOOGLE, digestidx: R27.slice(0, n).map((u) => u.email), ...Object.fromEntries(R27.slice(0, n).map((u) => ["digest:" + u.email, DIGEST_OLD(2)])), ...extra });
await T("C01-cron-success", "cron", M28, cronSeed(14), async (sc, ck) => {
  pinDay();
  const r = await sc.cron("0 0 * * *");
  ck(r.bgRejected === 0 && sc.net.gmailMessages === 14 && R27.slice(0, 14).every((u) => !sc.kv.store.has("digest:" + u.email)) && JSON.stringify(sc.kv.json("digestidx")) === "[]", "14 digests mailed, deleted, index reset");
}, { after: (r, extra, s) => extra(s.length === 0, "no failure summary") });

await T("C02-cron-index-read-failure", "cron", M28, cronSeed(14), async (sc, ck) => {
  pinDay();
  const idx = raw(sc, "digestidx");
  const r = await sc.cron("0 0 * * *");
  ck(r.bgRejected === 0 && sc.net.gmailMessages === 0 && R27.slice(0, 14).every((u) => sc.kv.store.has("digest:" + u.email)) && raw(sc, "digestidx") === idx, "nothing mailed, deleted or overwritten");
  ck(ops(sc, "delete", /./) === 0 && puts(sc, /^digest/) === 0, "no delete, no index write");
}, { kvOpts: { faults: { get: (k) => k === "digestidx" } }, after: (r, extra, s) => sumIs(extra, s, { scope: "cron-digest", idxReadFail: 1 }, "summary: cron idxReadFail 1") });

{
  const bad = [R27[2], R27[9]], cronFail = { on: false };
  await T("C03-cron-digest-read-failure-then-recovery", "cron", M28, cronSeed(14), async (sc, ck) => {
    const before = bad.map((u) => raw(sc, "digest:" + u.email));
    // keep both runs outside the 15th–21st (WIB): the daily cron then also sends the unrelated monthly-report reminder
    pinDay();
    cronFail.on = true;
    await sc.cron("0 0 * * *");
    ck(sc.net.gmailMessages === 12 && bad.every((u, i) => raw(sc, "digest:" + u.email) === before[i]), "12 mailed; unreadable digests kept byte-identical");
    ck(JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify(bad.map((u) => u.email)), "unreadable recipients kept in the index");
    cronFail.on = false;
    F.advance(86400e3);
    await sc.cron("0 0 * * *");
    ck(sc.net.gmailMessages === 14 && bad.every((u) => !sc.kv.store.has("digest:" + u.email)) && JSON.stringify(sc.kv.json("digestidx")) === "[]", "next run mails the 2 kept digests once (14 emails in total, no duplicate)", sc.net.gmailMessages);
  }, { kvOpts: { faults: { get: (k) => cronFail.on && bad.some((u) => k === "digest:" + u.email) } }, after: (r, extra, s) => sumIs(extra, s, { scope: "cron-digest", total: 14, readFail: 2, sent: 12 }, "summary: readFail 2, sent 12") });
}
await T("C04-cron-malformed-digest-and-index", "cron", M28, cronSeed(5, { ["digest:" + R27[1].email]: { not: "array" } }), async (sc, ck) => {
  pinDay();
  await sc.cron("0 0 * * *");
  ck(sc.net.gmailMessages === 4 && raw(sc, "digest:" + R27[1].email) === JSON.stringify({ not: "array" }) && JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify([R27[1].email]), "malformed digest kept (not deleted, still indexed); others mailed");
}, { after: (r, extra, s) => sumIs(extra, s, { scope: "cron-digest", shapeBad: 1, sent: 4 }, "summary: shapeBad 1, sent 4") });
await T("C05-cron-malformed-index", "cron", M28, projSeed(M28, { ...GOOGLE, digestidx: "{bad", ["digest:" + R27[0].email]: DIGEST_OLD(1) }), async (sc, ck) => {
  pinDay();
  await sc.cron("0 0 * * *");
  ck(raw(sc, "digestidx") === "{bad" && sc.kv.store.has("digest:" + R27[0].email) && sc.net.gmailMessages === 0 && ops(sc, "delete", /./) === 0, "malformed index: nothing changed");
}, { after: (r, extra, s) => sumIs(extra, s, { scope: "cron-digest", idxBad: 1 }, "summary: idxBad 1") });

// Index write failure: the digests were read and deleted, the index write fails → reported (idxWriteFail), the emails of
// this run are still sent; the stale index then lists recipients whose digests no longer exist, so the next run sends
// nothing for them (a missing digest is not mailed) and resets the index. No duplicate email in this case.
{
  const idxFail = { on: false };
  await T("C06-cron-index-write-failure", "cron", M28, cronSeed(14), async (sc, ck) => {
    pinDay();
    const idx = raw(sc, "digestidx");
    idxFail.on = true;
    await sc.cron("0 0 * * *");
    ck(sc.net.gmailMessages === 14 && R27.slice(0, 14).every((u) => !sc.kv.store.has("digest:" + u.email)), "14 mailed and deleted although the index write failed", sc.net.gmailMessages);
    ck(raw(sc, "digestidx") === idx && puts(sc, /^digestidx$/, false) === 1 && puts(sc, /^digestidx$/, true) === 0, "index write failed once; stored index bytes unchanged (stale)");
    idxFail.on = false;
    F.advance(86400e3);
    await sc.cron("0 0 * * *");
    ck(sc.net.gmailMessages === 14 && JSON.stringify(sc.kv.json("digestidx")) === "[]", "next run: no duplicate email (stale entries have no digest), index reset", sc.net.gmailMessages);
  }, { kvOpts: { faults: { put: (k) => idxFail.on && k === "digestidx" } }, after: (r, extra, s) => sumIs(extra, s, { scope: "cron-digest", total: 14, idxWriteFail: 1, sent: 14 }, "summary: idxWriteFail 1, sent 14") });
}
// Digest delete failure. HISTORICAL behaviour (before MCFITUR-37A, kept as evidence in docs/MCFITUR-35A-NOTIFICATION-
// INTEGRITY.md §3.5–3.6 and docs/MCFITUR-37A-DIGEST-DELIVERY-ANALYSIS.md F07): the delete exception aborted Qn before
// sending; the 4 digests deleted before the failing one were lost. ACTIVE expectation (MCFITUR-37A-PHASE-2-OWNER-APPROVAL):
// no digest is deleted before confirmed delivery, one recipient's cleanup failure does not abort the batch, the failure is
// reported, and the pending digest and its index entry are retained (re-sent by the next run: duplicate preferred over loss).
{
  const delFail = { on: false }, cut = 4;
  await T("C07-cron-digest-delete-failure", "cron", M28, cronSeed(14), async (sc, ck) => {
    pinDay();
    const kept = raw(sc, "digest:" + R27[cut].email);
    delFail.on = true;
    const r1 = await sc.cron("0 0 * * *");
    ck(sc.net.gmailMessages === 14, "failing run still delivers all 14 digests (no digest deleted before confirmed delivery)", sc.net.gmailMessages);
    ck(R27.slice(0, 14).every((u, i) => (i === cut ? raw(sc, "digest:" + u.email) === kept : !sc.kv.store.has("digest:" + u.email))), "only the digest whose cleanup failed is kept (byte-identical); the 13 others are cleaned up — the batch is not aborted");
    ck(JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify([R27[cut].email]), "the index keeps exactly the recipient whose cleanup failed");
    ck(r1.bgRejected === 0, "no exception escapes the scheduled handler", r1.bgRejected);
    delFail.on = false;
    F.advance(86400e3);
    await sc.cron("0 0 * * *");
    ck(sc.net.gmailMessages === 15 && JSON.stringify(sc.kv.json("digestidx")) === "[]", "next run re-sends the kept digest once (approved: possible duplicate instead of loss); index reset", sc.net.gmailMessages);
  }, { kvOpts: { faults: { delete: (k) => delFail.on && k === "digest:" + R27[cut].email } }, after: (r, extra, s) => sumIs(extra, s, { scope: "cron-digest", total: 14, deleteFail: 1, sendFail: 0, sent: 14 }, "failed cleanup reported: summary deleteFail 1, sent 14 (the next run has no failure)") });
}

// ============================================================ F2. MCFITUR-37A digest delivery reliability (+ mutation check)
{
  const text = A.bytes.toString("utf8");
  const dp37 = digestProfile(text), is37a = dp37.profile === "mc37a" && dp37.ok;
  const hooked = await loadModule(hookedText(text), "mc37a-ze-hook");
  const own = await F.quiet(() => runDigestReliability(mod, hooked));
  results.push(...own.r);
  const mut = { id: "MUT-37A-mutants", area: "digest-37a", checks: [], logs: [] };
  mut.checks.push({ ok: is37a, label: "artifact contains the approved MCFITUR-37A Qn (validated Qn sha256 + read structure)", info: dp37.ok ? dp37.info : dp37.errs.join("; ") });
  for (const mu of MUTANTS_37A) {
    let killedBy = [], err = "";
    try {
      const m = await loadModule(mutantText(hookedText(text), mu), "mc37a-" + mu[0]);
      const q = await F.quiet(() => runDigestReliability(m, m));
      killedBy = q.r.filter((x) => !x.ok).map((x) => x.id.split("-")[0]);
    } catch (e) { err = e.message; }
    mut.checks.push({ ok: killedBy.length > 0, label: `mutant ${mu[0]} (${mu[1]}) detected`, info: err || [...new Set(killedBy)].join(",") });
  }
  mut.ok = mut.checks.every((c) => c.ok);
  results.push(mut);
}

// ============================================================ F3. MCFITUR-37 Gmail delivery path (Alt 1, owner-approved; + mutation check)
{
  const text = A.bytes.toString("utf8");
  const zm = await loadZe(text, "mc37-ze");
  const own = await F.quiet(() => runEmailDelivery(zm));
  results.push(...own.r);
  const mut = { id: "MUT-37-mutants", area: "email-37", checks: [], logs: [] };
  for (const mu of MUTANTS_37) {
    let killedBy = [], err = "";
    try {
      const m = await loadZe(mutantText37(text, mu), "mc37-" + mu[0]);
      const q = await F.quiet(() => runEmailDelivery(m));
      killedBy = q.r.filter((x) => !x.ok).map((x) => x.id.split("-")[0]);
    } catch (e) { err = e.message; }
    mut.checks.push({ ok: killedBy.length > 0, label: `mutant ${mu[0]} (${mu[1]}) detected`, info: err || [...new Set(killedBy)].join(",") });
  }
  mut.ok = mut.checks.every((c) => c.ok);
  results.push(mut);
}

// ============================================================ G. privacy of the failure reporting
// MCFITUR-37A-PHASE-2-OWNER-APPROVAL: + sendFail, deleteFail (aggregate cron-digest counters)
const ALLOWED = /^(scope|kind|total|ok|sent|readFail|jsonBad|shapeBad|writeFail|unexpectedError|idxReadFail|idxBad|idxWriteFail|sendFail|deleteFail|digest(Total|Ok|ReadFail|JsonBad|ShapeBad|WriteFail|IdxReadFail|IdxBad|IdxWriteFail|Error))$/;
{
  const all = results.flatMap((r) => r.logs);
  const sums = results.flatMap((r) => summaries(r));
  const priv = { id: "PRIV-failure-logs", area: "privacy", checks: [], logs: [] };
  const c = (ok, label, info = "") => priv.checks.push({ ok: !!ok, label, info: String(info) });
  c(sums.length >= 20, "failure summaries were produced by the failure scenarios", sums.length);
  c(sums.every((o) => Object.keys(o).every((k) => ALLOWED.test(k)) && Object.entries(o).every(([k, v]) => (k === "scope" ? ["notif", "cron-digest"].includes(v) : k === "kind" ? /^[a-z]{0,16}$/i.test(v) : Number.isInteger(v)))), "summaries contain only fixed keys, fixed scopes and integer counts");
  c(!all.some((l) => /@/.test(l)), "no log line in any scenario contains an e-mail address", all.filter((l) => /@/.test(l)).slice(0, 2).join(" | "));
  c(!all.some((l) => /(notif|digest):[^…\s"]/.test(l)), "no complete notif:/digest: key in any log line");
  c(!all.some((l) => /Pesan uji|Riwayat \d|lama \d|menandai|limit exceeded/.test(l) && /MCFITUR-35A|notif|digest/.test(l)), "no notification/digest content or exception text in notification-path logs");
  priv.ok = priv.checks.every((x) => x.ok);
  results.push(priv);
}

// ============================================================ H. exact resource assertions (reviewed expectations, mandatory)
// MCFITUR-37A: the reviewed overrides apply only to an artifact that contains the approved MCFITUR-37A Qn
const RES_FILE = JSON.parse(fs.readFileSync(path.join(HERE, "resource-expectations.json"), "utf8"));
// MCFITUR-37A overrides only for a validated MCFITUR-37A Qn (digest-profile.mjs: reviewed Qn sha256 + exact read structure)
const DP = digestProfile(A.bytes.toString("utf8"));
const EXPECTED_RES = { ...RES_FILE.workloads, ...(DP.profile === "mc37a" && DP.ok ? RES_FILE.mcfitur37a.workloads : {}) };
const resWorkloads = Object.keys(EXPECTED_RES).length;
let resRows;
try {
  let measured;
  // a fresh module instance (= a fresh isolate): the focused scenarios above warmed the module-level caches
  await F.quiet(async () => { const modR = await A.reload("mc35a-resources"); await warmup(modR); measured = await runWorkloads(modR); });
  resRows = compareWorkloads(measured, EXPECTED_RES);
} catch (e) { resRows = [{ id: "resources", label: "resource workloads ran", ok: false, info: e.message }]; }

// ============================================================ report
let pass = 0, fail = 0;
for (const r of results) {
  r.ok ? pass++ : fail++;
  console.log(fmt(r.ok ? "PASS" : "FAIL", `[${r.area}] ${r.id}`));
  for (const c of r.checks.filter((x) => !x.ok)) console.log("           ✗ " + c.label + (c.info ? "  — " + c.info : ""));
}
const checks = results.reduce((n, r) => n + r.checks.length, 0), bad = results.reduce((n, r) => n + r.checks.filter((c) => !c.ok).length, 0);
const resBad = resRows.filter((x) => !x.ok);
for (const x of resBad) console.log(fmt("FAIL", `[resource] ${x.id} ${x.label}`) + (x.info ? "  — " + x.info : ""));
console.log(fmt(resBad.length ? "FAIL" : "PASS", `[resource] ${resWorkloads} workloads, ${resRows.length - resBad.length}/${resRows.length} exact resource assertions`));
const allOk = fail === 0 && bad === 0 && resBad.length === 0 && resRows.length > 0;
const out = path.join(HERE, "work");
fs.mkdirSync(out, { recursive: true });
const file = path.join(out, "notif-integrity-results.json");
fs.writeFileSync(file, JSON.stringify({ suite: "mcfitur35a/test-notif-integrity", runId: process.env.MC34_RUN_ID || null, artifact: A.meta, ok: allOk, summary: { scenarios: results.length, pass, fail, checks, failedChecks: bad }, resources: { workloads: resWorkloads, assertions: resRows.length, failed: resBad.length, rows: resRows }, elapsedMs: Math.round(performance.now() - t0), results: results.map((r) => ({ id: r.id, area: r.area, ok: r.ok, checks: r.checks })) }, null, 1));
console.log(`\n${pass}/${results.length} scenarios PASS, ${checks - bad}/${checks} checks  [artifact ${A.meta.sha256.slice(0, 12)}… ${A.meta.canonical ? "canonical" : "NOT canonical"}] → ${path.relative(process.cwd(), file)}`);
process.exit(allOk ? 0 : 1);
