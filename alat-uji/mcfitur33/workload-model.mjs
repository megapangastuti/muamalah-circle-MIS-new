// MCFITUR-33 — configurable daily workload model for ~28 volunteers (ESTIMATES, not production analytics).
//
// usage (from notion-setup/, after measure-quota.mjs):
//   node alat-uji/mcfitur33/workload-model.mjs                    → table + alat-uji/mcfitur33/work/workload-model.json
//   node alat-uji/mcfitur33/workload-model.mjs --config my.json   → override any scenario/limit field (deep merge)
//
// Every per-request / per-action cost is read from work/quota-results.json (offline measurement of the exact artifact).
// Activity volumes, preference mixes and limits below are ASSUMPTIONS — edit them, do not treat them as facts.
// Quota limits are scenario parameters only; they are NOT verified Cloudflare plan limits.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RES = path.join(HERE, "work", "quota-results.json");

export const DEFAULTS = {
  limits: { // UNVERIFIED scenario assumptions (owner must confirm against the current Cloudflare plan)
    kvReadsPerDay: 100000, kvWritesPerDay: 1000, kvDeletesPerDay: 1000, kvListsPerDay: 1000, workerRequestsPerDay: 100000,
  },
  shared: {
    googleConnected: true, // ASSUMPTION: the community Google account is connected in production
    emailMode: { langsung: 1.0, harian: 0.0, mati: 0.0 }, // ASSUMPTION: no personal preference set → default 'langsung'
    pushSubscribedShare: 0.0, // ASSUMPTION: share of recipients with a push subscription (1 device)
    staticAssetsPerSessionStart: 7, // ASSUMPTION (upper bound): /, app.css, app.js, logo, manifest, sw.js, favicon all reach the Worker
    isolatesDuringActiveHours: 1, // ASSUMPTION for the lower bound: config reads shared inside one warm isolate
    activeHours: 12,
  },
  scenarios: {
    low: {
      activeUsers: 8, sessionsPerUser: 1, sessionMinutes: 15, hiddenShare: 0.5, page: { dashboard: 0.7, forum: 0.3, harih: 0 },
      projects: [{ members: 28, messageShare: 1 }], forumMessages: 10, replyShare: 0.3, mentionAllPerDay: 0,
      taskCreates: 3, taskUpdates: 5, notifOpens: 8, notifMarkRead: 4, projectVisits: 8, forumOpens: 8, extraDashboardVisits: 4,
    },
    expected: {
      activeUsers: 20, sessionsPerUser: 2, sessionMinutes: 20, hiddenShare: 0.4, page: { dashboard: 0.5, forum: 0.5, harih: 0 },
      projects: [{ members: 28, messageShare: 0.7 }, { members: 10, messageShare: 0.3 }], forumMessages: 40, replyShare: 0.3, mentionAllPerDay: 1,
      taskCreates: 10, taskUpdates: 20, notifOpens: 30, notifMarkRead: 15, projectVisits: 40, forumOpens: 40, extraDashboardVisits: 20,
    },
    high: {
      activeUsers: 28, sessionsPerUser: 3, sessionMinutes: 30, hiddenShare: 0.3, page: { dashboard: 0.4, forum: 0.4, harih: 0.2 },
      projects: [{ members: 28, messageShare: 0.7 }, { members: 10, messageShare: 0.3 }], forumMessages: 120, replyShare: 0.3, mentionAllPerDay: 5,
      taskCreates: 30, taskUpdates: 60, notifOpens: 60, notifMarkRead: 30, projectVisits: 100, forumOpens: 100, extraDashboardVisits: 60,
    },
  },
};

const merge = (a, b) => { if (!b || typeof b !== "object" || Array.isArray(b)) return b === undefined ? a : b; const o = { ...a }; for (const k of Object.keys(b)) o[k] = merge(a?.[k], b[k]); return o; };
const ZERO = () => ({ workerInvocations: 0, kvReads: 0, kvWrites: 0, kvDeletes: 0, kvLists: 0, notion: 0, googleApi: 0, googleToken: 0, gmailMessages: 0, zoom: 0, push: 0 });
const add = (t, c, k = 1) => { for (const f of Object.keys(t)) t[f] += (c[f] || 0) * k; return t; };

// measured cost vectors (one exact-artifact scenario each)
function costOf(m) {
  return {
    workerInvocations: m.worker.fetch, kvReads: m.kv.estBillable.reads, kvWrites: m.kv.estBillable.writes, kvDeletes: m.kv.estBillable.deletes, kvLists: m.kv.estBillable.lists,
    notion: m.external.notion, googleApi: m.external.googleApi, googleToken: m.external.googleToken, gmailMessages: m.external.gmailMessages, zoom: m.external.zoomToken + m.external.zoomApi, push: m.external.pushRequests,
  };
}
export function loadCosts(res) {
  const byId = (list, id) => { const r = list.find((x) => x.id === id); if (!r || r.status !== "MEASURED") throw new Error(`measured scenario ${id} missing or not MEASURED`); return r; };
  const sc = (id) => costOf(byId(res.scenarios, id).metrics);
  const poll = (id) => { const p = byId(res.scenarios, id).perPollSteadyState; return { workerInvocations: 1, kvReads: p.kvReads, kvWrites: p.kvWrites, notion: p.notion }; };
  const fit = (action, g) => res.fanoutFits.find((f) => f.action === action && f.googleOn === g);
  const v = (id) => byId(res.variants28, id).metrics;
  // per-recipient increments for daily digest and push, derived from measured 28-member variants
  const B10 = v("B10"), D10 = v("D10"), E = v("E"), B = v("B");
  const idxPuts = D10.kv.byCategory.digestidx?.put || 0;
  const digestW = (D10.kv.estBillable.writes - B10.kv.estBillable.writes - idxPuts) / 270;
  const digestR = (D10.kv.estBillable.reads - B10.kv.estBillable.reads) / 270;
  return {
    sessionStart: sc("S03v-cold"), dashboardRevisit: byId(res.scenarios, "S03v-warm").warmDelta, staticAssets: { ...sc("S01"), workerInvocations: 1, kvReads: 0 },
    projectVisit: poll("P-harih"), forumOpen: sc("S09"), notifOpen: sc("S12"), notifMarkRead: sc("S13"), taskUpdate: costOf(byId(res.fanout, "taskStatus/28").metrics),
    taskCreate: (g) => costOf(byId(res.fanout, `taskCreate1/28${g ? "/google" : ""}`).metrics),
    fan: (action, g) => fit(action, g),
    polls: { ping: poll("P-ping"), notif: poll("P-notif"), fread: poll("P-fread"), harih: poll("P-harih") },
    digest: { writePerRecipientMsg: digestW, readPerRecipientMsg: digestR, indexWritePerUserPerDay: 1, emailSaved: 1 },
    push: { prefReadPerSubscribed: (E.kv.byCategory["pushpref:*"]?.get || 0) / 9 },
    configReadsPerRequest: 3, // kendali_db + admin_div + admin_remind (mcKApply), at most once per 30 s per isolate — measured in every scenario
    gmailPerImmediateRecipient: B.external.gmailMessages / 27,
    cron: { hourly: (g) => sc(g ? "S20-hourly-google" : "S20-hourly"), daily: (g) => sc(g ? "S20-daily-google-digest14" : "S20-daily"), digestRecipientsInDailyRun: 14 },
  };
}

// forum-message cost for one project of `members`, given the email/push mix (measured linear fits + measured increments)
function messageCost(C, members, s, kind) {
  const r = members - 1, g = s.googleConnected;
  const f = C.fan(kind, g);
  const c = ZERO();
  c.workerInvocations = 1;
  c.kvReads = f.kvReads.fixed + f.kvReads.perRecipient * r;
  c.kvWrites = f.kvWrites.fixed + f.kvWrites.perRecipient * r;
  c.notion = f.notion.fixed + f.notion.perRecipient * r;
  c.googleToken = f.googleToken.fixed + f.googleToken.perRecipient * r;
  if (g) {
    const imm = r * (s.emailMode.langsung || 0), dig = r * (s.emailMode.harian || 0);
    c.gmailMessages = imm * C.gmailPerImmediateRecipient;
    c.googleApi = imm > 3 ? Math.ceil(imm / 40) : imm; // Gmail batch of 40 when >3 recipients (measured behaviour)
    c.kvReads += dig * C.digest.readPerRecipientMsg;
    c.kvWrites += dig * C.digest.writePerRecipientMsg;
  }
  const subs = r * s.pushSubscribedShare;
  c.kvReads += subs * C.push.prefReadPerSubscribed;
  c.push = subs;
  return c;
}

export function model(res, cfg = DEFAULTS) {
  const C = loadCosts(res);
  const s = cfg.shared;
  const out = {};
  for (const [name, w] of Object.entries(cfg.scenarios)) {
    const user = ZERO(), polling = ZERO(), sched = ZERO();
    const sessions = w.activeUsers * w.sessionsPerUser;
    // user-driven: session start (dashboard bundle, incl. the FIRST notif + ping requests) + static assets
    add(user, C.sessionStart, sessions);
    add(user, C.staticAssets, sessions * s.staticAssetsPerSessionStart);
    add(user, { workerInvocations: 6, kvReads: C.dashboardRevisit.kvReads, kvWrites: C.dashboardRevisit.kvWrites, notion: C.dashboardRevisit.notion }, w.extraDashboardVisits);
    add(user, C.projectVisit, w.projectVisits);
    add(user, C.forumOpen, w.forumOpens); // includes the first (POST) read-marker request
    add(user, C.notifOpen, w.notifOpens);
    add(user, C.notifMarkRead, w.notifMarkRead);
    add(user, C.taskCreate(s.googleConnected), w.taskCreates); // includes its notification side effects
    add(user, C.taskUpdate, w.taskUpdates);
    const fanoutDetail = [];
    let forumW = 0;
    for (const p of w.projects) {
      const n = w.forumMessages * p.messageShare;
      const plain = messageCost(C, p.members, s, "forum1"), reply = messageCost(C, p.members, s, "reply");
      add(user, plain, n * (1 - w.replyShare));
      add(user, reply, n * w.replyShare);
      forumW += n * ((1 - w.replyShare) * plain.kvWrites + w.replyShare * reply.kvWrites);
      fanoutDetail.push({ members: p.members, messages: n, writesPerMessage: +plain.kvWrites.toFixed(1), readsPerMessage: +plain.kvReads.toFixed(1), emailsPerMessage: +plain.gmailMessages.toFixed(1) });
    }
    if (w.mentionAllPerDay) { const mc = messageCost(C, w.projects[0].members, s, "mentionAll"); add(user, mc, w.mentionAllPerDay); forumW += mc.kvWrites * w.mentionAllPerDay; }
    // digest index writes: once per digest user per day (first notification of the day)
    if (s.googleConnected) user.kvWrites += Math.min(28, w.activeUsers) * (s.emailMode.harian || 0) * C.digest.indexWritePerUserPerDay;
    // polling (intervals only; the first request of each poller is already inside sessionStart / forumOpen)
    const minutes = sessions * w.sessionMinutes, vis = 1 - w.hiddenShare;
    const pollCount = {
      ping: Math.max(0, minutes * vis * 1 - sessions), notif: Math.max(0, minutes * vis * 0.5 - sessions),
      fread: minutes * (w.page.forum || 0) * (60 / 45), harih: minutes * (w.page.harih || 0) * 3,
    };
    for (const [k, n] of Object.entries(pollCount)) add(polling, C.polls[k], n);
    // scheduled jobs (independent of users)
    add(sched, C.cron.hourly(s.googleConnected), 23);
    add(sched, C.cron.daily(s.googleConnected), 1);
    const total = add(add(add(ZERO(), user), polling), sched);
    // lower bound: config reads (3 per request) shared inside a warm isolate → at most 3 per 30 s per isolate
    const requests = total.workerInvocations;
    const sharedCfgReads = Math.min(requests * C.configReadsPerRequest, s.isolatesDuringActiveHours * s.activeHours * 120 * C.configReadsPerRequest);
    const lower = { ...total, kvReads: total.kvReads - requests * C.configReadsPerRequest + sharedCfgReads };
    const lim = cfg.limits;
    const pct = (x, l) => +(100 * x / l).toFixed(1);
    out[name] = {
      assumptions: w,
      userDriven: round(user), polling: round(polling), scheduled: round(sched), totalUpperBound: round(total), totalLowerBoundKvReads: Math.round(lower.kvReads),
      pollCounts: round(pollCount), fanoutDetail,
      utilisationOfAssumedLimits: {
        kvWritesPct: pct(total.kvWrites, lim.kvWritesPerDay), kvReadsPctUpper: pct(total.kvReads, lim.kvReadsPerDay), kvReadsPctLower: pct(lower.kvReads, lim.kvReadsPerDay),
        kvDeletesPct: pct(total.kvDeletes, lim.kvDeletesPerDay), workerRequestsPct: pct(total.workerInvocations, lim.workerRequestsPerDay),
      },
      nonForumWrites: Math.round(total.kvWrites - forumW),
      messagesUntilWriteLimit28: Math.max(0, Math.floor((lim.kvWritesPerDay - (total.kvWrites - forumW)) / messageCost(C, 28, s, "forum1").kvWrites)),
    };
  }
  return {
    labels: {
      measured: "per-action costs from work/quota-results.json (offline, exact artifact, mocked services)",
      estimated: "daily totals = assumed volumes × measured costs (MODEL ESTIMATE)",
      historicalProduction: "none available in the repository",
      unknownProduction: "real activity volumes, preference mix, isolate count, browser caching, Cloudflare billing counters",
      limits: "UNVERIFIED scenario assumptions",
    },
    doubleCountingSafeguards: [
      "first notif/ping request of a session is inside sessionStart; polling counts subtract one per session",
      "first forum read-marker POST is inside forumOpen; forum polling counts only the 45 s GET intervals",
      "notification fan-out, emails and push are inside each message/task cost; not added again",
      "scheduled jobs counted only in 'scheduled'; user-triggered emails only in 'userDriven'",
      "external API calls already inside measured scenarios (activity log POST /pages, access-list query) are not added separately",
      "login callback (S02) and session refresh are NOT included (not measured / no refresh mechanism)",
    ],
    costsUsed: { ...summariseCosts(C, cfg.shared) },
    limits: cfg.limits, shared: cfg.shared, scenarios: out,
  };
}
const round = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "number" ? Math.round(v * 10) / 10 : v]));
function summariseCosts(C, s) {
  return {
    sessionStart: round(C.sessionStart), staticAssetPerRequest: round(C.staticAssets), polls: Object.fromEntries(Object.entries(C.polls).map(([k, v]) => [k, round(v)])),
    forumMessage28: round(messageCost(C, 28, s, "forum1")), forumMessage10: round(messageCost(C, 10, s, "forum1")), digest: C.digest,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!fs.existsSync(RES)) { console.error("work/quota-results.json not found — run: node alat-uji/mcfitur33/measure-quota.mjs"); process.exit(1); }
  const res = JSON.parse(fs.readFileSync(RES, "utf8"));
  const i = process.argv.indexOf("--config");
  const cfg = i > 0 ? merge(DEFAULTS, JSON.parse(fs.readFileSync(process.argv[i + 1], "utf8"))) : DEFAULTS;
  const m = model(res, cfg);
  fs.writeFileSync(path.join(HERE, "work", "workload-model.json"), JSON.stringify(m, null, 1));
  const cols = ["workerInvocations", "kvReads", "kvWrites", "kvDeletes", "notion", "googleApi", "gmailMessages", "push"];
  console.log("MODEL ESTIMATE (assumed volumes × measured offline costs; limits are unverified assumptions)\n");
  console.log("scenario  part        " + cols.map((c) => c.padStart(10)).join(""));
  for (const [n, r] of Object.entries(m.scenarios)) {
    for (const part of ["userDriven", "polling", "scheduled", "totalUpperBound"]) console.log(`${n.padEnd(9)} ${part.padEnd(11)} ` + cols.map((c) => String(r[part][c]).padStart(10)).join(""));
    console.log(`${"".padEnd(9)} lower-bound kvReads (config reads shared in one warm isolate): ${r.totalLowerBoundKvReads}`);
    console.log(`${"".padEnd(9)} vs assumed limits: writes ${r.utilisationOfAssumedLimits.kvWritesPct}% · reads ${r.utilisationOfAssumedLimits.kvReadsPctLower}–${r.utilisationOfAssumedLimits.kvReadsPctUpper}% · requests ${r.utilisationOfAssumedLimits.workerRequestsPct}% · 28-member forum messages until write limit ≈ ${r.messagesUntilWriteLimit28}\n`);
  }
  console.log("→ alat-uji/mcfitur33/work/workload-model.json");
}
