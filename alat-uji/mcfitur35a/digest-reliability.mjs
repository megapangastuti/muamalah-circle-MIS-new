// MCFITUR-37A — focused digest delivery reliability scenarios (part of step A10, run by test-notif-integrity.mjs).
// Approval: MCFITUR-37A-PHASE-2-OWNER-APPROVAL (Design A+B: delivery before cleanup, per-recipient isolation, conservative
// re-read before cleanup, explicit suppression only). Exact generated artifact through scheduled()/fetch(), mock KV /
// network, per-recipient Gmail model (gmail-model.mjs); synthetic data only, no real email.
// Scenarios that need an invalid or incomplete Ze result run on an INSTRUMENTED temporary copy (one hook line in Ze,
// inactive unless globalThis.__mc37aZe is set); mutants are temporary copies with one approved safety property removed.
// Neither copy is ever written to dist/ or src/.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, scenario, warmup, members, GOOGLE, projSeed, nmail, tmpDir } from "../mcfitur34/lib.mjs";
import { pinDay } from "./workloads.mjs";
import { G, gmailMode, gmailPass, perRecipient, installGmailModel } from "./gmail-model.mjs";

installGmailModel();
const ZE_ANCHOR = "async function Ze(a, e, i) {\n  let t = [];";
const ZE_HOOK = "async function Ze(a, e, i) {\n  if (globalThis.__mc37aZe) return globalThis.__mc37aZe(a, e, i);\n  let t = [];";
const once = (text, s, what) => { if (text.split(s).length !== 2) throw new Error(`${what}: anchor not found exactly once`); };
export function hookedText(text) { once(text, ZE_ANCHOR, "Ze hook"); return text.replace(ZE_ANCHOR, ZE_HOOK); }

// [id, approved property removed, from, to]
export const MUTANTS_37A = [
  ["MU1-outcome-ignored", "delivery outcome ignored (every message treated as delivered)", "r = await Ze(i, a, t).catch(() => null),", "r = (await Ze(i, a, t).catch(() => null), { sent: t.length, failed: [] }),"],
  ["MU2-failed-cleaned", "failed recipients cleaned up", "keep.push(...bad), (cs.sendFail += bad.size)", "fin.push(...bad)"],
  ["MU3-delete-unguarded", "cleanup failure aborts the run", "(await a.MC_KV.delete(\"digest:\" + n), rm.push(n));\n    } catch {\n      (cs.deleteFail++, keep.push(n));\n    }", "(await a.MC_KV.delete(\"digest:\" + n), rm.push(n));\n    } catch (x) {\n      throw x;\n    }"],
  ["MU4-no-reread-guard", "no re-read before delete", "if (r !== snap.get(n)) {", "if (false) {"],
  ["MU5-blind-index", "index written from the stale snapshot (no reconciliation)", "next = w.filter((n) => !gone.has(n));", "next = [];"],
  ["MU6-implicit-suppression", "any zero-delivery result treated as intentional suppression", "if (r && r.off === !0 && r.sent === 0) fin.push(...to);", "if (r && r.sent === 0) fin.push(...to);"],
  ["MU7-result-unvalidated", "missing / malformed Ze result trusted", "else if (!bad || !Number.isInteger(r.sent) || r.sent < 0)", "else if (!r)"],
  ["MU8-count-unchecked", "sent count not reconciled with the recipients", "got.length === r.sent\n", "!0\n"],
  ["MU9-index-without-reread", "index written although its re-read failed", "    cs.idxReadFail++;\n", "    (cs.idxReadFail++, (c = \"[]\"));\n"],
];
export function mutantText(text, [id, , from, to]) { once(text, from, id); return text.replace(from, to); }
export async function loadModule(text, name) {
  const p = path.join(tmpDir(), `${name}.mjs`);
  fs.writeFileSync(p, text);
  const m = await import(pathToFileURL(p).href);
  await warmup(m);
  return m;
}

// ---------------------------------------------------------------- fixtures
const M28 = members(28), R = M28.slice(1), SENDER = M28[0], R14 = R.slice(0, 14);
const items = (u, n, tag = "isi") => Array.from({ length: n }, (_, i) => ({ t: `2026-11-30T0${i % 10}:00:00.000Z`, title: `${tag}-${R.indexOf(u)}-${i}`, body: "", link: "#/" }));
const digests = (us, n = 2) => Object.fromEntries(us.map((u) => ["digest:" + u.email, items(u, n)]));
const seed = (us = R14, extra = {}, n = 2) => projSeed(M28, { ...GOOGLE, digestidx: us.map((u) => u.email), ...digests(us, n), ...extra });
const raw = (sc, k) => (sc.kv.store.has(k) ? sc.kv.store.get(k) : null);
const dk = (u) => "digest:" + u.email;
const idxOf = (sc) => { try { return JSON.parse(raw(sc, "digestidx")); } catch { return raw(sc, "digestidx"); } };
const ops = (sc, op, re, ok = true) => sc.kv.stats.log.filter((l) => l.op === op && re.test(l.cat) && l.ok === ok).length;
const sameList = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const emails = (us) => us.map((u) => u.email);
const SUM_RE = /^MCFITUR-35A notifikasi tidak lengkap: (\{.*\})$/;
const sums = (lines) => lines.map((l) => l.match(SUM_RE)).filter(Boolean).map((m) => JSON.parse(m[1])).filter((o) => o.scope === "cron-digest");
const day = () => F.advance(86400e3);
const cron = (sc) => sc.cron("0 0 * * *");

export async function runDigestReliability(mod, hooked) {
  const results = [];
  async function T(id, people, sd, body, { kvOpts, m = mod, gmail = ["ok"] } = {}) {
    gmailMode(...gmail);
    const r = await scenario(id, people, sd, (sc, ck) => body(sc, ck), { mod: m, kvOpts });
    gmailPass();
    r.area = "digest-37a";
    results.push(r);
    return r;
  }
  // scenario() captures the log lines only at the end, so the failure summaries are checked after the run (post / none).
  const post = (r, label, want, idx = 0) => {
    const s = sums(r.logs);
    const got = s[idx];
    const ok = !!got && Object.entries(want).every(([k, v]) => got[k] === v);
    r.checks.push({ ok, label, info: JSON.stringify(s) });
    r.ok = r.checks.every((c) => c.ok);
  };
  const none = (r, label) => { const s = sums(r.logs); r.checks.push({ ok: s.length === 0, label, info: JSON.stringify(s) }); r.ok = r.checks.every((c) => c.ok); };

  // R01 — success
  none(await T("R01-success-deliver-then-clean", M28, seed(), async (sc, ck) => {
    pinDay(); await cron(sc);
    const d = perRecipient();
    ck(G.deliveries.length === 14 && R14.every((u) => d.get(u.email) === 1), "14 digests delivered once each", G.deliveries.length);
    ck(R14.every((u) => !sc.kv.store.has(dk(u))) && sameList(idxOf(sc), []), "every delivered digest deleted, index reset");
    ck(G.batchRequests === 1 && G.singleRequests === 0, "one Gmail batch request, no additional Gmail request", `${G.batchRequests}/${G.singleRequests}`);
    ck(ops(sc, "get", /^digest:\*$/) === 28 && ops(sc, "get", /^digestidx$/) === 2 && ops(sc, "put", /^digestidx$/) === 1 && ops(sc, "delete", /^digest:\*$/) === 14, "KV: 14 reads + 14 re-reads, index read + re-read, 1 index write, 14 deletes");
  }), "full success: no failure summary");

  // R02 — total Gmail failure, then the next run
  {
    const r = await T("R02-gmail-total-failure-then-retry", M28, seed(), async (sc, ck) => {
      const before = R14.map((u) => raw(sc, dk(u)));
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 0 && G.batchRequests === 1 && G.singleRequests === 14, "nothing delivered; Gmail requests = 1 batch + 14 single fallback sends (unchanged Ze, no added retry)", `${G.batchRequests}/${G.singleRequests}`);
      ck(R14.every((u, i) => raw(sc, dk(u)) === before[i]) && ops(sc, "delete", /./) === 0, "all 14 digests kept byte-identical, no delete");
      ck(sameList(idxOf(sc), emails(R14)), "all 14 recipients kept in the index (order preserved)");
      gmailMode("ok"); day(); await cron(sc);
      const d = perRecipient();
      ck(G.deliveries.length === 14 && R14.every((u) => d.get(u.email) === 1) && sameList(idxOf(sc), []), "next run delivers the 14 kept digests once, index reset");
    }, { gmail: ["fail"] });
    post(r, "summary: sendFail 14, sent 0 (failed delivery not reported as sent)", { scope: "cron-digest", sendFail: 14, sent: 0, deleteFail: 0 });
  }

  // R03 — partial rejection
  {
    const rej = [R14[4], R14[11]];
    const r = await T("R03-gmail-partial-rejection-isolated", M28, seed(), async (sc, ck) => {
      const before = rej.map((u) => raw(sc, dk(u)));
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 12, "12 delivered", G.deliveries.length);
      ck(rej.every((u, i) => raw(sc, dk(u)) === before[i]) && sameList(idxOf(sc), emails(rej)), "the 2 rejected digests kept byte-identical and indexed");
      ck(R14.filter((u) => !rej.includes(u)).every((u) => !sc.kv.store.has(dk(u))), "the 12 delivered digests deleted");
      gmailMode("ok"); day(); await cron(sc);
      ck(G.deliveries.length === 2 && rej.every((u) => perRecipient().get(u.email) === 1) && sameList(idxOf(sc), []), "next run delivers the 2 kept digests once; index reset");
    }, { gmail: ["ok", { reject: rej.map((u) => u.email) }] });
    post(r, "summary: sendFail 2, sent 12", { scope: "cron-digest", sendFail: 2, sent: 12 });
  }

  // R04 — ambiguous batch outcome, Ze fallback (residual duplicate, characterised)
  none(await T("R04-ambiguous-batch-fallback-residual", M28, seed(), async (sc, ck) => {
    pinDay(); await cron(sc);
    const d = perRecipient();
    ck(G.batchRequests === 1 && G.singleRequests === 14, "Ze fallback unchanged: batch, then 14 single sends", `${G.batchRequests}/${G.singleRequests}`);
    ck(R14.every((u) => d.get(u.email) === 2), "RESIDUAL (characterised, unchanged Ze): every recipient receives the digest twice", JSON.stringify([...d.values()]));
    ck(R14.every((u) => !sc.kv.store.has(dk(u))) && sameList(idxOf(sc), []), "Ze reports all sent: digests cleaned up, nothing lost");
  }, { gmail: ["batch-timeout"] }), "no failure summary (Ze reported success)");

  // R05 — ambiguous single sends: kept (duplicate preferred over loss)
  {
    const r3 = R.slice(0, 3);
    const r = await T("R05-ambiguous-single-kept", M28, seed(r3), async (sc, ck) => {
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 3 && r3.every((u) => sc.kv.store.has(dk(u))) && sameList(idxOf(sc), emails(r3)), "delivered but reported failed: 3 digests kept and indexed");
      gmailMode("ok"); day(); await cron(sc);
      ck(r3.every((u) => perRecipient().get(u.email) === 1) && sameList(idxOf(sc), []), "next run re-sends them once (approved: possible duplicate instead of loss), index reset");
    }, { gmail: ["single-timeout"] });
    post(r, "summary: sendFail 3, sent 0", { scope: "cron-digest", sendFail: 3, sent: 0 });
  }

  // R06 — invalid / incomplete Ze results (INSTRUMENTED copy)
  const BAD = [
    ["undefined", async () => undefined],
    ["sent-not-integer", async () => ({ sent: "14", failed: [] })],
    ["failed-missing", async () => ({ sent: 14 })],
    ["failed-unknown-recipient", async () => ({ sent: 13, failed: [{ to: "tidak-dikenal@example.test" }] })],
    ["count-mismatch", async () => ({ sent: 99, failed: [] })],
    ["negative-sent", async () => ({ sent: -1, failed: [] })],
    ["throws", async () => { throw new Error("Ze failure (model)"); }],
    // MCFITUR-37A Phase 3 contract review: incomplete failed entries and duplicate entries with an inconsistent count
    ["failed-entry-without-to", async () => ({ sent: 13, failed: [{ error: "x" }] })],
    ["failed-null-entry", async () => ({ sent: 13, failed: [null] })],
    ["failed-duplicate-count-mismatch", async () => ({ sent: 14, failed: [{ to: R14[0].email }, { to: R14[0].email }] })],
  ];
  for (const [v, fn] of BAD) {
    const r = await T(`R06-ze-result-${v} (instrumented)`, M28, seed(), async (sc, ck) => {
      const before = R14.map((u) => raw(sc, dk(u)));
      pinDay();
      globalThis.__mc37aZe = fn;
      try { await cron(sc); } finally { delete globalThis.__mc37aZe; }
      ck(R14.every((u, i) => raw(sc, dk(u)) === before[i]) && ops(sc, "delete", /./) === 0 && sameList(idxOf(sc), emails(R14)), "result not trusted: every digest kept byte-identical and indexed, no delete");
    }, { m: hooked });
    post(r, "summary: sendFail 14, sent 0", { scope: "cron-digest", sendFail: 14, sent: 0 });
  }

  // R06d — duplicate failed entries for one recipient (consistent count): only that recipient is kept; the duplicate
  // entry cannot authorize the cleanup of the failed recipient
  {
    const r = await T("R06d-ze-duplicate-failed-entry (instrumented)", M28, seed(), async (sc, ck) => {
      const before = raw(sc, dk(R14[0]));
      pinDay();
      globalThis.__mc37aZe = async () => ({ sent: 13, failed: [{ to: R14[0].email, error: "x" }, { to: R14[0].email, error: "x" }] });
      try { await cron(sc); } finally { delete globalThis.__mc37aZe; }
      ck(raw(sc, dk(R14[0])) === before && sameList(idxOf(sc), [R14[0].email]), "failed recipient kept byte-identical and indexed despite the duplicate entry");
      ck(R14.slice(1).every((u) => !sc.kv.store.has(dk(u))) && ops(sc, "delete", /^digest:\*$/) === 13, "the 13 confirmed recipients cleaned up");
    }, { m: hooked });
    post(r, "summary: sendFail 1, sent 13", { scope: "cron-digest", sendFail: 1, sent: 13 });
  }

  // R07 — cleanup (delete) failure at the first, middle and last recipient
  for (const cut of [0, 6, 13]) {
    const fail = { on: true };
    const r = await T(`R07-delete-failure-at-${cut}`, M28, seed(), async (sc, ck) => {
      const before = raw(sc, dk(R14[cut]));
      pinDay(); const r1 = await cron(sc);
      const d = perRecipient();
      ck(G.deliveries.length === 14 && R14.every((u) => d.get(u.email) === 1), "all 14 delivered once (no digest deleted before delivery)");
      ck(raw(sc, dk(R14[cut])) === before && sameList(idxOf(sc), [R14[cut].email]), "the recipient whose cleanup failed keeps its digest and its index entry");
      ck(R14.filter((_, i) => i !== cut).every((u) => !sc.kv.store.has(dk(u))) && r1.bgRejected === 0, "the other 13 are cleaned up; the batch is not aborted");
      fail.on = false; day(); await cron(sc);
      ck(perRecipient().get(R14[cut].email) === 2 && sameList(idxOf(sc), []), "next run re-sends the kept digest (approved duplicate), index reset");
    }, { kvOpts: { faults: { delete: (k) => fail.on && k === dk(R14[cut]) } } });
    post(r, "summary: deleteFail 1, sent 14", { scope: "cron-digest", deleteFail: 1, sent: 14, sendFail: 0 });
  }

  // R08 — cleanup re-read failure
  {
    const n = new Map();
    const r = await T("R08-cleanup-reread-failure", M28, seed(), async (sc, ck) => {
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 14 && sc.kv.store.has(dk(R14[5])) && sameList(idxOf(sc), [R14[5].email]), "re-read failed: that digest is kept and indexed; the others cleaned up");
    }, { kvOpts: { faults: { get: (k) => k === dk(R14[5]) && n.set(k, (n.get(k) || 0) + 1).get(k) === 2 } } });
    post(r, "summary: deleteFail 1, sent 14", { scope: "cron-digest", deleteFail: 1, sent: 14 });
  }

  // R09 — index write failure (C06 family under the new ordering)
  {
    const f = { on: true };
    const r = await T("R09-index-write-failure", M28, seed(), async (sc, ck) => {
      const idx0 = raw(sc, "digestidx");
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 14 && R14.every((u) => !sc.kv.store.has(dk(u))) && raw(sc, "digestidx") === idx0, "14 delivered and cleaned up; index bytes unchanged (stale)");
      f.on = false; day();
      const del0 = ops(sc, "delete", /./);
      await cron(sc);
      ck(G.deliveries.length === 14 && sameList(idxOf(sc), []) && ops(sc, "delete", /./) === del0, "next run: no duplicate, no delete for the missing digests, index reset");
    }, { kvOpts: { faults: { put: (k) => f.on && k === "digestidx" } } });
    post(r, "summary: idxWriteFail 1, sent 14", { scope: "cron-digest", idxWriteFail: 1, sent: 14 });
  }

  // R10 — index re-read failure: index preserved, failure reported
  {
    let n = 0;
    const r = await T("R10-index-reread-failure", M28, seed(), async (sc, ck) => {
      const idx0 = raw(sc, "digestidx");
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 14 && raw(sc, "digestidx") === idx0 && ops(sc, "put", /^digestidx$/) === 0, "index re-read failed: existing index preserved (no write)");
      ck(R14.every((u) => !sc.kv.store.has(dk(u))), "delivered digests cleaned up (a stale index entry without digest sends nothing later)");
    }, { kvOpts: { faults: { get: (k) => k === "digestidx" && ++n === 2 } } });
    post(r, "summary: idxReadFail 1, sent 14", { scope: "cron-digest", idxReadFail: 1, sent: 14 });
  }
  // R11 — index malformed at re-read
  {
    let ctl = null;
    const r = await T("R11-index-malformed-at-reread", M28, seed(), async (sc, ck) => {
      ctl = sc; pinDay(); await cron(sc);
      ck(raw(sc, "digestidx") === "{bad" && ops(sc, "put", /^digestidx$/) === 0, "malformed index preserved byte-identical (no write)");
    }, { gmail: ["ok", { onSend: async () => ctl.kv.store.set("digestidx", "{bad") }] });
    post(r, "summary: idxBad 1, sent 14", { scope: "cron-digest", idxBad: 1, sent: 14 });
  }

  // R12 — concurrent enqueue before the cleanup re-read (another isolate writes the digest during delivery)
  {
    let ctl = null;
    const u3 = R14[3];
    const extra = (sc) => JSON.stringify([...JSON.parse(raw(sc, dk(u3))), { t: "2026-12-01T00:00:00.000Z", title: "MARKER-37A-R12", body: "", link: "#/" }]);
    const r = await T("R12-concurrent-enqueue-before-reread", M28, seed(), async (sc, ck) => {
      ctl = sc; pinDay(); await cron(sc);
      ck(JSON.parse(raw(sc, dk(u3)) || "[]").some((x) => x.title === "MARKER-37A-R12") && sameList(idxOf(sc), [u3.email]), "changed digest kept (not deleted, not overwritten) and indexed");
      ck(R14.filter((u) => u !== u3).every((u) => !sc.kv.store.has(dk(u))), "unchanged digests cleaned up");
      gmailMode("ok"); day(); await cron(sc);
      ck(G.deliveries.some((d) => d.to === u3.email && d.text.includes("MARKER-37A-R12")) && sameList(idxOf(sc), []), "next run delivers the new entry (with the already-mailed entries again: documented duplicate content)");
    }, { gmail: ["ok", { onSend: async () => ctl.kv.store.set(dk(u3), extra(ctl)) }] });
    none(r, "a changed digest is not a failure: no failure summary");
  }
  // R13 — concurrent enqueue between re-read and delete: RESIDUAL race (characterised, not atomic)
  {
    let ctl = null, done = false;
    const u3 = R14[3];
    await T("R13-residual-race-reread-to-delete", M28, seed(), async (sc, ck) => {
      ctl = sc; pinDay(); await cron(sc);
      ck(!sc.kv.store.has(dk(u3)), "RESIDUAL (characterised): an entry written between the re-read and the delete is removed — read-before-delete is not atomic");
      gmailMode("ok"); day(); await cron(sc);
      ck(!G.deliveries.some((d) => d.text.includes("MARKER-37A-R13")), "RESIDUAL: that entry is not delivered later (documented limitation, MCFITUR-38)");
    }, { kvOpts: { faults: { delete: (k) => { if (!done && k === dk(u3)) { done = true; ctl.kv.store.set(k, JSON.stringify([{ t: "2026-12-01T00:00:00.000Z", title: "MARKER-37A-R13", body: "", link: "#/" }])); } return false; } } } });
  }
  // R14 — recipient added to the index by another isolate during processing
  {
    let ctl = null;
    const x = R[20];
    const r = await T("R14-new-index-recipient-during-processing", M28, seed(), async (sc, ck) => {
      ctl = sc; pinDay(); await cron(sc);
      ck(sameList(idxOf(sc), [x.email]) && sc.kv.store.has(dk(x)), "newly observed recipient preserved in the index; its digest untouched");
      gmailMode("ok"); day(); await cron(sc);
      ck(G.deliveries.filter((d) => d.to === x.email && d.text.includes("MARKER-37A-R14")).length === 1 && sameList(idxOf(sc), []), "next run delivers it once");
    }, { gmail: ["ok", { onSend: async () => { ctl.kv.store.set("digestidx", JSON.stringify([...emails(R14), x.email])); ctl.kv.store.set(dk(x), JSON.stringify([{ t: "2026-12-01T00:00:00.000Z", title: "MARKER-37A-R14", body: "", link: "#/" }])); } }] });
    none(r, "no failure summary");
  }
  // R15 — real forum message (Q -> Xn) posted while the digest cron delivers (same isolate, deterministic interleaving)
  {
    const harian = [...R14, R[20]], off = M28.filter((u) => !harian.includes(u));
    let ctl = null, fired = false;
    await T("R15-forum-message-during-delivery", M28, seed(R14, { ...nmail(harian, "harian"), ...nmail(off, "mati") }), async (sc, ck) => {
      ctl = sc; pinDay(); await cron(sc);
      ck(ctl.status === 200, "concurrent forum message accepted", ctl.status);
      gmailMode("ok"); day(); await cron(sc);
      const got = harian.filter((u) => G.deliveries.some((d) => d.to === u.email && d.text.includes("MARKER-37A-R15")));
      ck(got.length === harian.length, "every daily-digest recipient receives the concurrent message by the next run (no lost entry, no orphaned digest)", `${got.length}/${harian.length}`);
      ck(harian.every((u) => !sc.kv.store.has(dk(u))) && sameList(idxOf(sc), []), "after the next run nothing is left behind");
    }, { gmail: ["ok", { onSend: async () => { if (fired) return; fired = true; const r = await F.call(mod, ctl.env, "POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(SENDER), body: { text: "MARKER-37A-R15 pesan baru" }, counters: ctl.counters }); ctl.status = r.status; } }] });
  }

  // R16 — global email switch explicitly "mati": existing suppression preserved, not reported as delivered
  none(await T("R16-global-off-explicit-suppression", M28, seed(R14, { notifcfg: { mode: "mati" } }), async (sc, ck) => {
    pinDay(); await cron(sc);
    ck(G.batchRequests + G.singleRequests === 0, "no Gmail request while email is switched off");
    ck(R14.every((u) => !sc.kv.store.has(dk(u))) && sameList(idxOf(sc), []), "existing intentional behaviour preserved: suppressed digests are discarded, index reset");
  }), "no failure summary");
  {
    const f = { on: true };
    const r = await T("R16b-global-off-reported-as-not-sent", M28, seed(R14, { notifcfg: { mode: "mati" } }), async (sc, ck) => {
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 0, "nothing delivered");
    }, { kvOpts: { faults: { put: (k) => f.on && k === "digestidx" } } });
    post(r, "summary while switched off: sent 0 (suppression is not reported as delivery)", { scope: "cron-digest", sent: 0, sendFail: 0, idxWriteFail: 1 });
  }
  // R17 — not intentional suppression: missing configuration + Gmail failure, unreadable configuration, auth failure
  {
    const r = await T("R17a-missing-config-gmail-failure-kept", M28, seed(), async (sc, ck) => {
      pinDay(); await cron(sc);
      ck(R14.every((u) => sc.kv.store.has(dk(u))) && sameList(idxOf(sc), emails(R14)), "no notifcfg + Gmail failure: not treated as switched off, every digest kept");
    }, { gmail: ["fail"] });
    post(r, "summary: sendFail 14", { scope: "cron-digest", sendFail: 14, sent: 0 });
    none(await T("R17b-unreadable-config-not-suppression", M28, seed(R14, { notifcfg: { mode: "harian" } }), async (sc, ck) => {
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 14 && sameList(idxOf(sc), []), "notifcfg unreadable: existing default (not switched off) applies, 14 delivered normally");
    }, { kvOpts: { faults: { get: (k) => k === "notifcfg" } } }), "no digest failure summary");
    const r3 = await T("R17c-google-auth-failure-kept", M28, seed(), async (sc, ck) => {
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 0 && R14.every((u) => sc.kv.store.has(dk(u))) && sameList(idxOf(sc), emails(R14)), "authentication failure: nothing delivered, every digest kept and indexed");
    }, { gmail: ["ok", { tokenFail: true }] });
    post(r3, "summary: sendFail 14", { scope: "cron-digest", sendFail: 14, sent: 0 });
  }
  // R18 — personal opt-out ("mati") with a pending digest: existing behaviour (skipped by Ze, discarded) preserved
  none(await T("R18-personal-off-existing-behaviour", M28, seed(R14, nmail([R14[2]], "mati")), async (sc, ck) => {
    pinDay(); await cron(sc);
    ck(G.deliveries.length === 13 && !G.deliveries.some((d) => d.to === R14[2].email), "13 delivered, the opted-out recipient skipped by Ze");
    ck(R14.every((u) => !sc.kv.store.has(dk(u))) && sameList(idxOf(sc), []), "opted-out digest discarded as before; counts reconcile (no false failure)");
  }), "no failure summary");

  // R18b — personal opt-out together with a Gmail rejection: the opted-out recipient is neither counted as sent nor as failed
  {
    const off = R14[2], rej = R14[5];
    const r = await T("R18b-personal-off-not-counted-as-sent", M28, seed(R14, nmail([off], "mati")), async (sc, ck) => {
      const before = raw(sc, dk(rej));
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 12 && !G.deliveries.some((d) => d.to === off.email || d.to === rej.email), "12 delivered; opted-out and rejected recipients not delivered");
      ck(!sc.kv.store.has(dk(off)) && raw(sc, dk(rej)) === before && sameList(idxOf(sc), [rej.email]), "opted-out digest discarded (existing rule); rejected digest kept and indexed");
    }, { gmail: ["ok", { reject: [rej.email] }] });
    post(r, "summary: sent 12 (opted-out recipient not counted as sent), sendFail 1", { scope: "cron-digest", sent: 12, sendFail: 1 });
  }

  // R18c — invalid address in the index: dropped by Ze as before (existing rule: digest discarded), not counted as sent
  {
    const BAD_ADDR = "bukan-alamat-email", rej = R14[5];
    const r = await T("R18c-invalid-address-existing-behaviour", M28, seed(R14, { digestidx: [BAD_ADDR, ...emails(R14)], ["digest:" + BAD_ADDR]: items(R14[0], 2, "inv") }), async (sc, ck) => {
      const before = raw(sc, dk(rej));
      pinDay(); await cron(sc);
      ck(G.deliveries.length === 13 && !G.deliveries.some((d) => d.to === BAD_ADDR), "13 delivered; nothing sent to the invalid address", G.deliveries.length);
      ck(!sc.kv.store.has("digest:" + BAD_ADDR) && raw(sc, dk(rej)) === before && sameList(idxOf(sc), [rej.email]), "invalid-address digest discarded (existing rule); rejected digest kept and indexed");
    }, { gmail: ["ok", { reject: [rej.email] }] });
    post(r, "summary: total 15, sent 13 (invalid address not counted as sent), sendFail 1", { scope: "cron-digest", total: 15, sent: 13, sendFail: 1 });
  }

  // R19 — TTL: every enqueue refreshes digest:* (7 days); the cron never rewrites digest:*; index written with 7 days
  {
    const h = R.slice(0, 3);
    await T("R19-ttl-refresh", M28, projSeed(M28, { ...GOOGLE, ...nmail(h, "harian"), ...nmail(M28.filter((u) => !h.includes(u)), "mati") }), async (sc, ck) => {
      const ttl = [];
      const put = sc.kv.put.bind(sc.kv);
      sc.kv.put = async (k, v, o) => { if (/^digest/.test(k)) ttl.push({ k: k === "digestidx" ? "idx" : "digest", ttl: o && o.expirationTtl }); return put(k, v, o); };
      pinDay(); // monotonic mock clock (module-level isolate cache, see workloads.mjs)
      for (const t of ["satu", "dua"]) await F.call(mod, sc.env, "POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(SENDER), body: { text: "ttl " + t }, counters: sc.counters });
      const enq = ttl.filter((x) => x.k === "digest");
      ck(enq.length === 6 && enq.every((x) => x.ttl === 604800), "each enqueue rewrites digest:* with TTL 7 days (TTL refreshed per enqueue)", JSON.stringify(enq.map((x) => x.ttl)));
      gmailMode("fail"); pinDay();
      const n0 = ttl.length;
      await cron(sc);
      const c = ttl.slice(n0);
      ck(c.every((x) => x.k === "idx" && x.ttl === 604800) && c.length === 1, "failed run: the cron writes only the index (TTL 7 days), never digest:* (no TTL refresh by the cron)", JSON.stringify(c));
    });
  }
  // R20 — empty index; empty and missing digests
  none(await T("R20a-empty-index", M28, projSeed(M28, { ...GOOGLE, digestidx: [] }), async (sc, ck) => {
    pinDay(); await cron(sc);
    ck(G.batchRequests + G.singleRequests === 0 && ops(sc, "delete", /./) === 0 && ops(sc, "put", /^digestidx$/) === 0, "empty index: no Gmail request, no delete, no index write");
  }), "no failure summary");
  none(await T("R20b-empty-and-missing-digest", M28, projSeed(M28, { ...GOOGLE, digestidx: [R[0].email, R[1].email], [dk(R[0])]: [] }), async (sc, ck) => {
    pinDay(); await cron(sc);
    ck(G.batchRequests + G.singleRequests === 0, "no email for an empty or missing digest");
    ck(!sc.kv.store.has(dk(R[0])) && ops(sc, "delete", /^digest:\*$/) === 1 && sameList(idxOf(sc), []), "stored empty digest deleted, missing digest not deleted, index reset");
  }), "no failure summary");
  // R21 — email rendering unchanged (subject count, 25-row limit, row order)
  none(await T("R21-rendering-preserved", M28, seed([R[0]], {}, 30), async (sc, ck) => {
    pinDay(); await cron(sc);
    const m = G.deliveries[0] || { subject: "", text: "" };
    ck(G.deliveries.length === 1 && m.subject.includes("Ringkasan notifikasi (30)"), "subject still counts all 30 entries", m.subject);
    ck(m.text.includes("isi-0-0") && m.text.includes("isi-0-24") && !m.text.includes("isi-0-25"), "still renders the first 25 stored entries only (existing limit)");
  }), "no failure summary");
  // R22 — interruption between delivery and cleanup: nothing lost, re-sent next run
  {
    const hang = { on: true, hit: false };
    await T("R22-interruption-after-delivery", M28, seed(), async (sc, ck) => {
      const before = R14.map((u) => raw(sc, dk(u)));
      pinDay(); void sc.cron("0 0 * * *");
      for (let i = 0; i < 4000 && !hang.hit; i++) await new Promise((r) => setImmediate(r));
      ck(hang.hit && G.deliveries.length === 14, "the invocation stops after delivery, before cleanup");
      ck(R14.every((u, i) => raw(sc, dk(u)) === before[i]) && sameList(idxOf(sc), emails(R14)), "nothing deleted: every digest and index entry kept");
      hang.on = false; gmailMode("ok"); day(); await cron(sc);
      ck(G.deliveries.length === 14 && sameList(idxOf(sc), []), "next run re-sends all 14 (approved duplicate instead of loss), index reset");
    }, { kvOpts: { hooks: { beforeGet: async (k) => { if (hang.on && G.deliveries.length && /^digest:/.test(k)) { hang.hit = true; await new Promise(() => {}); } } } } });
  }
  // R23 — repeated run: no duplicate
  none(await T("R23-repeated-run-no-duplicate", M28, seed(), async (sc, ck) => {
    pinDay(); await cron(sc); F.advance(120e3); await cron(sc);
    ck(G.deliveries.length === 14, "second run 2 minutes later sends nothing", G.deliveries.length);
  }), "no failure summary");
  // R24 — overlapping runs: RESIDUAL duplicates (characterised, MCFITUR-38)
  await T("R24-overlapping-runs-residual", M28, seed(), async (sc, ck) => {
    pinDay(); await Promise.all([cron(sc), cron(sc)]);
    const d = perRecipient();
    ck(R14.every((u) => d.get(u.email) >= 1) && R14.every((u) => !sc.kv.store.has(dk(u))), "no digest lost when two runs overlap");
    ck([...d.values()].some((n) => n === 2), "RESIDUAL (characterised): overlapping runs can deliver twice (no lock; MCFITUR-38)", JSON.stringify([...d.values()]));
  });
  return results;
}
