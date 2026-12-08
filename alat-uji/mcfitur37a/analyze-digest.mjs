// MCFITUR-37A Phase 1 — ANALYSIS ONLY (not a mandatory stage, not wired into verify-all, no pass/fail gate).
// Characterises the CURRENT digest lifecycle (Xn enqueue, Qn daily cron) of the generated artifact through its exported
// fetch()/scheduled() handlers, with the MCFITUR-34 mock KV / network (synthetic data only, no real email, no production
// access). A local Gmail wrapper models per-recipient delivery, rejection and "delivered, then the request failed"
// (ambiguous outcome) on top of the MCFITUR-33 network mock.
//
// usage (repository root, after `node scripts/build.mjs`):  node alat-uji/mcfitur37a/analyze-digest.mjs
// Output: console table + alat-uji/mcfitur37a/work/digest-analysis.json (git-ignored). Exit code is 0 when every scenario
// ran to completion (an observed data loss / duplicate is a FINDING, not a test failure); 1 when the harness itself broke.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { F, loadArtifact, scenario, warmup, members, GOOGLE, projSeed, nmail, RUN_ID } from "../mcfitur34/lib.mjs";
import { pinDay } from "../mcfitur35a/workloads.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const A = await loadArtifact();
const mod = A.mod;
await warmup(mod);

// ---------------------------------------------------------------- Gmail wrapper (delivery model)
const b64u = (s) => Buffer.from(String(s).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
function decodeMail(raw) {
  const top = b64u(raw);
  const to = (top.match(/^To: (.+)$/m) || [])[1]?.trim() || "?";
  const bodies = [...top.matchAll(/Content-Transfer-Encoding: base64\r\n\r\n([A-Za-z0-9+/=\r\n]+?)\r\n--/g)].map((m) => Buffer.from(m[1].replace(/\s/g, ""), "base64").toString("utf8"));
  return { to: to.toLowerCase(), text: bodies.join("\n") };
}
const G = { mode: "ok", reject: new Set(), deliveries: [], batchRequests: 0, singleRequests: 0, attempts: 0 };
const resetG = (mode = "ok", reject = []) => Object.assign(G, { mode, reject: new Set(reject), deliveries: [], batchRequests: 0, singleRequests: 0, attempts: 0 });
const netFetch = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === "string" ? input : input.url);
  if (url.host === "www.googleapis.com" && url.pathname.startsWith("/batch/gmail")) {
    G.batchRequests++;
    const body = String(init.body || "");
    const parts = [...body.matchAll(/Content-ID: <m(\d+)>[\s\S]*?\{"raw":"([^"]+)"\}/g)].map((m) => ({ i: Number(m[1]), ...decodeMail(m[2]) }));
    G.attempts += parts.length;
    if (G.mode === "fail") return new Response("backend error", { status: 503 });            // nothing delivered
    const ok = parts.filter((p) => !G.reject.has(p.to));
    for (const p of ok) G.deliveries.push({ to: p.to, text: p.text, via: "batch" });
    if (G.mode === "timeout-after-delivery") throw new TypeError("network connection lost (simulated, after delivery)");
    const b = "batch_mock";
    const txt = parts.map((p) => `--${b}\r\nContent-Type: application/http\r\nContent-ID: <response-m${p.i}>\r\n\r\n${G.reject.has(p.to) ? "HTTP/1.1 400 Bad Request" : "HTTP/1.1 200 OK"}\r\nContent-Type: application/json\r\n\r\n{}\r\n`).join("") + `--${b}--`;
    return new Response(txt, { status: 200, headers: { "content-type": "multipart/mixed; boundary=" + b } });
  }
  if (url.host === "gmail.googleapis.com") {
    G.singleRequests++; G.attempts++;
    const m = decodeMail(JSON.parse(String(init.body || "{}")).raw);
    if (G.mode === "fail" || G.reject.has(m.to)) return new Response(JSON.stringify({ error: { message: "mock rejection" } }), { status: 500, headers: { "content-type": "application/json" } });
    G.deliveries.push({ to: m.to, text: m.text, via: "single" });
    if (G.mode === "timeout-after-delivery" || G.mode === "single-timeout-after-delivery") throw new TypeError("network connection lost (simulated, after delivery)");
    return new Response(JSON.stringify({ id: "m" + G.deliveries.length }), { status: 200, headers: { "content-type": "application/json" } });
  }
  return netFetch(input, init);
};

// ---------------------------------------------------------------- fixtures
const M = members(29), R = M.slice(1), SENDER = M[0];                    // up to 28 digest recipients
const entries = (n, tag = "lama") => Array.from({ length: n }, (_, i) => ({ t: "2026-11-30T0" + (i % 10) + ":00:00.000Z", title: `${tag}-${i}`, body: "", link: "#/" }));
const digestSeed = (rs, per = 2, extra = {}) => projSeed(M, { ...GOOGLE, digestidx: rs.map((u) => u.email), ...Object.fromEntries(rs.map((u) => ["digest:" + u.email, entries(per)])), ...extra });
const has = (sc, u) => sc.kv.store.has("digest:" + u.email);
const idx = (sc) => { try { return sc.kv.json("digestidx"); } catch { return sc.kv.store.get("digestidx"); } };
const deliveredTo = () => G.deliveries.reduce((m, d) => m.set(d.to, (m.get(d.to) || 0) + 1), new Map());
const kvByCat = (sc) => { const o = {}; for (const l of sc.kv.stats.log) { const k = `${l.op} ${l.cat}${l.ok ? "" : " FAIL"}`; o[k] = (o[k] || 0) + 1; } return o; };
const DIGEST_CATS = /^(digest:\*|digestidx|nmail:\*|notifcfg|google_account|google_refresh_token)$/;
const digestKv = (sc) => { const t = { get: 0, put: 0, delete: 0, fail: 0 }; for (const l of sc.kv.stats.log) if (DIGEST_CATS.test(l.cat)) { l.ok ? t[l.op]++ : t.fail++; } return t; };
const cron = async (sc) => { const r = await sc.cron("0 0 * * *"); return r; };
const SUM_RE = /^MCFITUR-35A notifikasi tidak lengkap: (\{.*\})$/;
const RESULTS = [];

async function S(id, title, people, seed, body, kvOpts) {
  resetG();
  const r = await scenario(id, people, seed, async (sc, ck) => {
    const facts = {};
    const fact = (k, v) => { facts[k] = v; };
    await body(sc, fact, ck);
    return facts;
  }, { mod, kvOpts });
  const summaries = r.logs.map((l) => l.match(SUM_RE)).filter(Boolean).map((m) => JSON.parse(m[1]));
  const health = r.logs.filter((l) => /ringkasan|cron:/.test(l)).length;
  const row = { id, title, ran: r.checks.every((c) => c.ok), harnessIssues: r.checks.filter((c) => !c.ok).map((c) => c.label + (c.info ? " — " + c.info : "")), facts: r.observed, summaries, healthLogLines: health, metrics: { kvReads: r.metrics.kvReads, kvWrites: r.metrics.kvWrites, kvDeletes: r.metrics.kvDeletes, kvFailed: r.metrics.kvFailed } };
  RESULTS.push(row);
  return row;
}

// ============================================================ 1. lifecycle failure scenarios (current behaviour)
const R14 = R.slice(0, 14);
await S("F00-success-reference", "14 recipients, 2 entries each, no fault", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); await cron(sc);
  const d = deliveredTo();
  fact("delivered", G.deliveries.length); fact("duplicates", [...d.values()].filter((n) => n > 1).length);
  fact("digestsLeft", R14.filter((u) => has(sc, u)).length); fact("index", idx(sc)); fact("gmailBatchRequests", G.batchRequests);
});
await S("F01-index-read-failure", "digestidx get throws", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); await cron(sc);
  fact("delivered", G.deliveries.length); fact("digestsLeft", R14.filter((u) => has(sc, u)).length); fact("indexUnchanged", JSON.stringify(idx(sc)) === JSON.stringify(R14.map((u) => u.email)));
}, { faults: { get: (k) => k === "digestidx" } });
await S("F02-record-read-failure", "digest:* get throws for 2 recipients", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); await cron(sc);
  fact("delivered", G.deliveries.length); fact("keptUnread", [R14[2], R14[9]].every((u) => has(sc, u))); fact("index", idx(sc));
}, { faults: { get: (k) => k === "digest:" + R14[2].email || k === "digest:" + R14[9].email } });
await S("F03-malformed-digest", "1 digest not an array, 1 digest invalid JSON", M, digestSeed(R14, 2, { ["digest:" + R14[1].email]: { not: "array" }, ["digest:" + R14[3].email]: "{broken" }), async (sc, fact) => {
  pinDay(); await cron(sc);
  fact("delivered", G.deliveries.length); fact("malformedKept", has(sc, R14[1]) && has(sc, R14[3])); fact("index", idx(sc));
});
await S("F04-gmail-failure-before-delivery", "Gmail batch 503 and every single fallback send 500 (nothing delivered)", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); G.mode = "fail"; await cron(sc);
  fact("delivered", G.deliveries.length); fact("gmailAttempts", G.attempts); fact("batchRequests", G.batchRequests); fact("singleRequests", G.singleRequests);
  fact("digestsLeft", R14.filter((u) => has(sc, u)).length); fact("index", idx(sc));
  G.mode = "ok"; F.advance(86400e3); await cron(sc);
  fact("nextRunDelivered", G.deliveries.length); fact("lostDigests", R14.length - G.deliveries.length);
});
await S("F05-gmail-partial-rejection", "batch 200, 2 of 14 parts rejected (4xx)", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); G.reject = new Set([R14[4].email, R14[11].email]); await cron(sc);
  fact("delivered", G.deliveries.length); fact("digestsLeft", R14.filter((u) => has(sc, u)).length); fact("index", idx(sc)); fact("lostDigests", 2);
});
await S("F06-gmail-timeout-after-delivery-batch", "batch delivered, then the request fails (ambiguous); Ze falls back to single sends", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); G.mode = "timeout-after-delivery"; await cron(sc);
  const d = deliveredTo();
  fact("delivered", G.deliveries.length); fact("recipientsWithDuplicate", [...d.values()].filter((n) => n > 1).length); fact("batchRequests", G.batchRequests); fact("singleRequests", G.singleRequests);
  fact("digestsLeft", R14.filter((u) => has(sc, u)).length);
});
await S("F06b-gmail-timeout-after-delivery-single", "3 recipients (single sends), each delivered then the request fails", M, digestSeed(R.slice(0, 3)), async (sc, fact) => {
  pinDay(); G.mode = "single-timeout-after-delivery"; await cron(sc);
  const d = deliveredTo();
  fact("delivered", G.deliveries.length); fact("recipientsWithDuplicate", [...d.values()].filter((n) => n > 1).length); fact("singleRequests", G.singleRequests);
});
for (const cut of [0, 4, 13]) {
  const fail = { on: true };
  await S(`F07-delete-failure-at-${cut}`, `digest delete throws at position ${cut} of 14 (C07 family)`, M, digestSeed(R14), async (sc, fact) => {
    pinDay(); await cron(sc);
    fact("delivered", G.deliveries.length); fact("deletedBeforeFailure", R14.slice(0, cut).filter((u) => !has(sc, u)).length); fact("kept", R14.filter((u) => has(sc, u)).length);
    fact("indexUnchanged", JSON.stringify(idx(sc)) === JSON.stringify(R14.map((u) => u.email)));
    fail.on = false; F.advance(86400e3); await cron(sc);
    fact("nextRunDelivered", G.deliveries.length); fact("lostDigests", R14.length - new Set(G.deliveries.map((x) => x.to)).size);
  }, { faults: { delete: (k) => fail.on && k === "digest:" + R14[cut].email } });
}
await S("F08-index-write-failure", "digestidx put throws (after deletes, before send) — C06 family", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); await cron(sc);
  fact("delivered", G.deliveries.length); fact("digestsLeft", R14.filter((u) => has(sc, u)).length); fact("staleIndexEntries", (idx(sc) || []).length);
  F.advance(86400e3); await cron(sc);
  fact("nextRunDelivered", G.deliveries.length);
}, { faults: { put: (k) => k === "digestidx" } });
{
  const st = { fail: true };
  await S("F08b-index-write-failure-and-gmail-failure", "digestidx put throws AND Gmail fails", M, digestSeed(R14), async (sc, fact) => {
    pinDay(); G.mode = "fail"; await cron(sc);
    fact("delivered", G.deliveries.length); fact("digestsLeft", R14.filter((u) => has(sc, u)).length);
    st.fail = false; G.mode = "ok"; F.advance(86400e3); await cron(sc);
    fact("nextRunDelivered", G.deliveries.length); fact("lostDigests", R14.length - G.deliveries.length);
  }, { faults: { put: (k) => st.fail && k === "digestidx" } });
}
{
  // interruption model: the invocation stops (CPU/wall limit, isolate eviction) at the digestidx write, i.e. after every
  // digest was deleted and before any email was sent. The cron promise is abandoned (never settles).
  const hang = { on: true };
  await S("F09-interruption-between-cleanup-and-delivery", "invocation stops after the delete loop, before the index write and before sending", M, digestSeed(R14), async (sc, fact) => {
    pinDay();
    const p = sc.cron("0 0 * * *"); void p;
    for (let i = 0; i < 2000 && !hang.reached; i++) await new Promise((r) => setImmediate(r));
    fact("reachedInterruptionPoint", !!hang.reached);
    fact("delivered", G.deliveries.length); fact("digestsLeft", R14.filter((u) => has(sc, u)).length); fact("indexUnchanged", JSON.stringify(idx(sc)) === JSON.stringify(R14.map((u) => u.email)));
    hang.on = false; F.advance(86400e3); await cron(sc);
    fact("nextRunDelivered", G.deliveries.length); fact("lostDigests", R14.length - G.deliveries.length);
  }, { hooks: { beforePut: async (k) => { if (hang.on && k === "digestidx") { hang.reached = true; await new Promise(() => {}); } } } });
}
await S("F10-repeated-cron", "two daily runs back to back (second run 2 minutes later)", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); await cron(sc); const first = G.deliveries.length;
  F.advance(120e3); await cron(sc);
  fact("firstRunDelivered", first); fact("secondRunDelivered", G.deliveries.length - first);
});
{
  // concurrent enqueue: while Qn is between reading and deleting digest:R[5], a forum message is posted (real Q -> Xn path).
  // Daily-digest recipients: R[0..13] (indexed) and R[20] (not yet indexed). Everyone else: email off ("mati").
  const harian = [...R14, R[20]];
  const off = M.filter((u) => !harian.includes(u));
  const ctl = { fired: false, sc: null };
  await S("F11-enqueue-during-processing", "forum message posted while Qn is processing (deterministic interleaving)", M, digestSeed(R14, 2, { ...nmail(harian, "harian"), ...nmail(off, "mati") }), async (sc, fact) => {
    ctl.sc = sc; pinDay(); await cron(sc);
    const marker = (u) => G.deliveries.filter((d) => d.to === u.email && d.text.includes("MARKER-37A")).length;
    fact("concurrentPostStatus", ctl.status);
    fact("run1DeliveredWithMarker", harian.filter((u) => marker(u) > 0).map((u) => R.indexOf(u)));
    fact("indexAfterRun1", (idx(sc) || []).map((e) => R.findIndex((u) => u.email === e)));
    fact("digestsAfterRun1", harian.filter((u) => has(sc, u)).map((u) => R.indexOf(u)));
    F.advance(86400e3); await cron(sc);
    fact("markerDeliveredAfter2Runs", harian.filter((u) => marker(u) > 0).map((u) => R.indexOf(u)));
    fact("markerNotDelivered", harian.filter((u) => marker(u) === 0).map((u) => R.indexOf(u)));
    fact("markerOrphanedDigest", harian.filter((u) => marker(u) === 0 && has(sc, u)).map((u) => R.indexOf(u)));
  }, { hooks: { afterGet: async (k) => {
    if (ctl.fired || k !== "digest:" + R14[5].email) return;
    ctl.fired = true;
    const r = await F.call(mod, ctl.sc.env, "POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(SENDER), body: { text: "MARKER-37A pesan baru" }, counters: ctl.sc.counters });
    ctl.status = r.status;
  } } });
}
await S("F12-overlapping-cron", "two daily cron invocations overlap (same isolate)", M, digestSeed(R14), async (sc, fact) => {
  pinDay(); await Promise.all([cron(sc), cron(sc)]);
  const d = deliveredTo();
  fact("delivered", G.deliveries.length); fact("recipientsWithDuplicate", [...d.values()].filter((n) => n > 1).length);
});
{
  const ttl = [];
  await S("F13-ttl-characterisation", "TTL of every digest write (enqueue via forum + daily cron)", M, projSeed(M, { ...GOOGLE, ...nmail(R.slice(0, 3), "harian"), ...nmail(R.slice(3), "mati") }), async (sc, fact) => {
    const put = sc.kv.put.bind(sc.kv);
    sc.kv.put = async (k, v, o) => { if (/^digest/.test(k)) ttl.push({ key: k === "digestidx" ? "digestidx" : "digest:*", ttl: o && o.expirationTtl }); return put(k, v, o); };
    await F.call(mod, sc.env, "POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(SENDER), body: { text: "ttl" }, counters: sc.counters });
    pinDay(); await cron(sc);
    fact("writes", ttl);
  });
}
await S("F14-global-email-off-at-send-time", "notifcfg mode 'mati' when the cron runs (Ze returns off)", M, digestSeed(R14, 2, { notifcfg: { mode: "mati" } }), async (sc, fact) => {
  pinDay(); await cron(sc);
  fact("delivered", G.deliveries.length); fact("digestsLeft", R14.filter((u) => has(sc, u)).length); fact("index", idx(sc));
});
await S("F15-row-limit", "one recipient with 50 entries (Yn renders t.slice(0,25))", M, digestSeed(R.slice(0, 1), 50), async (sc, fact) => {
  pinDay(); await cron(sc);
  const txt = G.deliveries[0]?.text || "";
  fact("delivered", G.deliveries.length); fact("entriesRendered", (txt.match(/lama-\d+/g) || []).filter((v, i, a) => a.indexOf(v) === i).length); fact("firstRendered", (txt.match(/lama-\d+/) || [])[0]); fact("digestsLeft", has(sc, R[0]) ? 1 : 0);
});

// ============================================================ 2. resource measurement (current behaviour)
const RES = [];
async function measure(id, rs, per, { faults, gmail = "ok", reject = [] } = {}) {
  const runs = {};
  for (const variant of ["empty-index", "with-digests"]) {
    resetG(gmail, reject);
    const seed = variant === "empty-index" ? projSeed(M, { ...GOOGLE, digestidx: [] }) : digestSeed(rs, per);
    const r = await scenario(`RES-${id}-${variant}`, M, seed, async (sc) => { pinDay(); await cron(sc); return { kv: kvByCat(sc), digestKv: digestKv(sc), totals: { get: sc.kv.stats.ops.get.attempt, put: sc.kv.stats.ops.put.attempt, delete: sc.kv.stats.ops.delete.attempt, failed: sc.kv.stats.ops.get.fail + sc.kv.stats.ops.put.fail + sc.kv.stats.ops.delete.fail } }; }, { mod, kvOpts: variant === "with-digests" && faults ? { faults } : undefined });
    runs[variant] = { ...r.observed, gmail: { batchRequests: G.batchRequests, singleRequests: G.singleRequests, attempts: G.attempts, delivered: G.deliveries.length }, tokenRefresh: r.metrics.googleToken, harnessOk: r.ok };
  }
  const a = runs["empty-index"], b = runs["with-digests"];
  const row = { id, recipients: rs.length, entriesPerRecipient: per, digestCost: { kvGet: b.totals.get - a.totals.get, kvPut: b.totals.put - a.totals.put, kvDelete: b.totals.delete - a.totals.delete, kvFailed: b.totals.failed - a.totals.failed, gmailHttpRequests: (b.gmail.batchRequests + b.gmail.singleRequests) - (a.gmail.batchRequests + a.gmail.singleRequests), gmailMessageAttempts: b.gmail.attempts - a.gmail.attempts, delivered: b.gmail.delivered - a.gmail.delivered, tokenRefresh: b.tokenRefresh - a.tokenRefresh }, digestKeyOps: b.digestKv, harnessOk: a.harnessOk && b.harnessOk };
  RES.push(row);
}
await measure("1-recipient", R.slice(0, 1), 3);
await measure("5-recipients", R.slice(0, 5), 3);
await measure("28-recipients", R, 3);
await measure("28-recipients-50-entries", R, 50);
await measure("28-recipients-delete-failure-at-14", R, 3, { faults: { delete: (k) => k === "digest:" + R[14].email } });
await measure("28-recipients-2-gmail-rejections", R, 3, { reject: [R[3].email, R[17].email] });
await measure("28-recipients-gmail-down", R, 3, { gmail: "fail" });
await measure("28-recipients-timeout-after-delivery", R, 3, { gmail: "timeout-after-delivery" });

// ============================================================ report
const pad = (s, n) => String(s).padEnd(n);
console.log(`MCFITUR-37A digest analysis  artifact ${A.meta.path} sha256 ${A.meta.sha256.slice(0, 12)}… (${A.meta.bytes} bytes)  run ${RUN_ID}`);
for (const r of RESULTS) console.log(`${r.ran ? "RAN " : "HARNESS-ISSUE"} ${pad(r.id, 48)} ${JSON.stringify(r.facts)}${r.summaries.length ? "  summary=" + JSON.stringify(r.summaries) : ""}${r.harnessIssues.length ? "  !! " + r.harnessIssues.join("; ") : ""}`);
console.log("\nresource (digest share = run with digests minus run with empty index; mock KV, raw binding calls):");
for (const r of RES) console.log(`${r.harnessOk ? "RAN " : "HARNESS-ISSUE"} ${pad(r.id, 40)} ${JSON.stringify(r.digestCost)}  digest-key ops ${JSON.stringify(r.digestKeyOps)}`);
const ok = RESULTS.every((r) => r.ran) && RES.every((r) => r.harnessOk);
const out = { suite: "mcfitur37a/analyze-digest", kind: "analysis (not a gate)", runId: RUN_ID, wallClock: new Date(performance.timeOrigin + performance.now()).toISOString(), node: process.version, artifact: A.meta, harnessOk: ok, scenarios: RESULTS, resources: RES };
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "digest-analysis.json"), JSON.stringify(out, null, 1));
process.exit(ok ? 0 : 1);
