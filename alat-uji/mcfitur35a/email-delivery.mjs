// MCFITUR-37 (Alt 1, owner-approved) — focused Gmail delivery-path scenarios for A10 (synthetic, offline, mock only).
//
// Ze (src/legacy/05-mc30-email-switch.js) is called directly through a temporary copy of the artifact with one appended
// export line (the MCFITUR-34 instrument() mechanism: exact artifact bytes + suffix). Caller-level scenarios (daily digest
// Qn, forum post -> Xn "langsung") run through the artifact's own scheduled()/fetch() handlers.
// Gmail and the OAuth token endpoint are answered by gmail-model.mjs. Nothing personal is logged.
//
// Verified Alt 1 properties:
//   - token obtained once: a token failure costs 1 token request (not 1 + n), every message fails with that error;
//   - a batch answered 401/403 is not re-sent message by message;
//   - the single-send loop stops at the first 401/403/429 (remaining messages fail with the same error, no request);
// and preserved behaviour (owner decision): batch 5xx/429 and network errors still fall back to single sends (an ambiguous
// batch still yields duplicates), 5xx single failures do not stop the loop, return contract, suppression, address
// filtering, normal-path request / token / KV counts, MCFITUR-37A digest retention.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, scenario, warmup, members, GOOGLE, projSeed, nmail, instrument, tmpDir } from "../mcfitur34/lib.mjs";
import { pinDay } from "./workloads.mjs";
import { G, gmailMode, gmailPass, perRecipient, installGmailModel } from "./gmail-model.mjs";

installGmailModel();

export const ZE_ANCHORS = { Ze: "async function Ze(a, e, i) {", Da: "function Da(a) {" };
// [id, property removed, from, to] — applied to the artifact text before instrumentation
export const MUTANTS_37 = [
  ["ME1-no-token-precheck", "token obtained per message again", "  if (u.length && a.token)\n", "  if (!1)\n"],
  ["ME2-batch-auth-fallback", "batch 401/403 re-sent message by message", "if (globalFailure(l))", "if (!1)"],
  ["ME3-no-single-stop", "single loop does not stop at 401/403/429", "globalFailure(r) && (stop = er)", "!1 && (stop = er)"],
  ["ME4-stop-on-5xx", "single loop also stops at 5xx", "globalFailure(r) && (stop = er)", "(globalFailure(r) || r?.status >= 500) && (stop = er)"],
  ["ME5-no-5xx-fallback", "batch 5xx no longer falls back", "if (globalFailure(l))", "if (globalFailure(l) || l?.status >= 500)"],
  ["ME6-ambiguous-not-resent", "ambiguous batch not re-sent (Alt 2, rejected by the owner)", "} else o.push(...m);", '} else fl(m, "tidak pasti");'],
  ["ME7-blanket-403", "unknown 403 treated as global", "if (![403, 429].includes(err?.status)", "if (err?.status === 403) return !0;\n      if (![403, 429].includes(err?.status)"],
  ["ME8-blanket-429", "unknown 429 treated as global", "if (![403, 429].includes(err?.status)", "if (err?.status === 429) return !0;\n      if (![403, 429].includes(err?.status)"],
  ["ME12-stop-401", "401 terminates delivery before token refresh", "if (![403, 429].includes(err?.status)", "if (err?.status === 401) return !0;\n      if (![403, 429].includes(err?.status)"],
  ["ME9-later-batches", "continue batches after global failure", "if (stopBatch) { fl(m, stopBatch); continue; }", "if (!1) { fl(m, stopBatch); continue; }"],
  ["ME10-false-success", "unattempted recipients marked successful", "if (stopBatch) { fl(m, stopBatch); continue; }", "if (stopBatch) { s += m.length; continue; }"],
  ["ME11-helper-message", "shared Google helper changes its error message", 'new Error("Google: " + d)', 'new Error("changed: " + d)'],
];
export const MC37_REQUIRED_PREFIX = "E";
const once = (t, s, id) => { if (t.split(s).length !== 2) throw new Error(`${id}: anchor not found exactly once`); };
export function mutantText37(text, [id, , from, to]) { once(text, from, id); return text.replace(from, to); }
export async function loadZe(text, name) {
  const { buffer } = instrument(Buffer.from(text, "utf8"), ["Ze", "Da"], ZE_ANCHORS);
  const p = path.join(tmpDir(), `${name}.mjs`);
  fs.writeFileSync(p, buffer);
  const m = await import(pathToFileURL(p).href);
  await warmup(m);
  return m;
}

const ALL = members(80), M28 = members(28), R14 = M28.slice(1, 15), S = M28[0];
const msgsFor = (us) => us.map((u) => ({ to: u.email, subject: "Uji MCFITUR-37", html: "<p>isi sintetis</p>", text: "isi sintetis", ref: { id: "ref-" + u.email.slice(0, 10) } }));
const kvGets = (sc) => sc.kv.stats.log.filter((l) => l.op === "get").length;
const SUM_RE = /^MCFITUR-35A notifikasi tidak lengkap: (\{.*\})$/;

export async function runEmailDelivery(m) {
  const results = [];
  const Ze = m.__mc34Ze, Da = m.__mc34Da;
  // one direct Ze call; returns { res, threw }
  async function T(id, us, gm, body, { seed = {} } = {}) {
    const r = await scenario(id, us, { ...GOOGLE, ...seed }, async (sc, ck) => {
      gmailMode(...gm);
      let res = null, threw = null;
      try { res = await Ze(Da(sc.env), sc.env, msgsFor(us)); } catch (e) { threw = String(e && e.message); }
      ck(threw === null, "Ze resolved (no exception)", threw || "");
      await body(sc, ck, res || {});
    }, { mod: m });
    gmailPass();
    r.area = "email-37";
    results.push(r);
    return r;
  }
  const req = () => G.batchRequests + G.singleRequests;
  const sameErr = (res, n) => res.failed?.length === n && new Set(res.failed.map((f) => f.error)).size === 1;

  // E01 — normal path: requests, token requests and KV reads identical to the MCFITUR-37A baseline
  for (const [n, http] of [[1, 1], [3, 3], [4, 1], [5, 1], [28, 1], [40, 1], [41, 2], [80, 2]]) {
    await T(`E01-normal-${n}`, ALL.slice(0, n), ["ok"], async (sc, ck, res) => {
      ck(res.sent === n && res.failed.length === 0 && perRecipient().size === n, `${n} delivered once each`, `${res.sent}/${res.failed?.length}`);
      ck(req() === http && G.tokenRequests === 1 && kvGets(sc) === n + 3, `baseline cost unchanged: ${http} Gmail request(s), 1 token request, ${n + 3} KV reads`, `${req()}/${G.tokenRequests}/${kvGets(sc)}`);
      ck(JSON.stringify(Object.keys(res)) === '["sent","failed"]', "return contract {sent, failed}", Object.keys(res).join(","));
    });
  }
  // E02 — partial rejection inside the batch: reported per recipient, no retry
  await T("E02-partial-rejection", M28, ["ok", { reject: [M28[4].email, M28[17].email] }], async (sc, ck, res) => {
    ck(res.sent === 26 && res.failed.length === 2 && res.failed.every((f) => f.error === "Gmail menolak email ini" && f.ref && typeof f.to === "string"), "26 sent, 2 failed entries {to, error, ref}");
    ck(G.batchRequests === 1 && G.singleRequests === 0, "no retry of rejected parts", `${G.batchRequests}/${G.singleRequests}`);
  });
  // E03/E04 — token failure: one token request, every message fails with the token error
  for (const n of [28, 3]) {
    await T(`E0${n === 28 ? 3 : 4}-token-failure-${n}`, M28.slice(0, n), ["ok", { tokenFail: true }], async (sc, ck, res) => {
      ck(G.tokenRequests === 1 && req() === 0, "1 token request, no Gmail request (before MCFITUR-37: 1 + n token requests on the batch path)", `${G.tokenRequests}/${req()}`);
      ck(res.sent === 0 && sameErr(res, n) && /Koneksi Google Komunitas kedaluwarsa/.test(res.failed[0].error), `all ${n} failed with the token error`);
      ck(kvGets(sc) === n + 3, `KV reads n + 3 = ${n + 3}`, kvGets(sc));
    });
  }
  // E05/E06 — batch 401 / 403: not re-sent message by message
  for (const st of [403]) {
    await T(`E0${st === 401 ? 5 : 6}-batch-${st}-no-fallback`, M28, ["ok", { batchStatus: st }], async (sc, ck, res) => {
      ck(G.batchRequests === 1 && G.singleRequests === 0, `1 batch request, no single fallback`, `${G.batchRequests}/${G.singleRequests}`);
      ck(res.sent === 0 && sameErr(res, 28) && res.failed[0].error === "Gmail batch " + st, `28 failed with "Gmail batch ${st}"`);
    });
  }
  await T("E05-batch-401-no-fallback", M28, ["ok", { batchStatus: 401 }], async (sc, ck, res) => {
    ck(G.batchRequests === 1 && G.singleRequests === 28, "401 uses baseline fallback", `${G.batchRequests}/${G.singleRequests}`);
    ck(res.sent === 28 && res.failed.length === 0, "fallback successes retained");
  });
  // E07 — batch 429: falls back to single sends as before
  await T("E07-batch-429-fallback-preserved", M28, ["ok", { batchStatus: 429 }], async (sc, ck, res) => {
    ck(G.batchRequests === 1 && G.singleRequests === 28 && res.sent === 28 && res.failed.length === 0, "fallback preserved: 28 single sends, all delivered", `${G.singleRequests}/${res.sent}`);
  });
  // E08 — batch 429, then a single send answered 429: the loop stops
  await T("E08-single-429-stops-loop", M28, ["ok", { batchStatus: 429, singleStatus: (to, k) => (k === 4 ? 429 : null) }], async (sc, ck, res) => {
    ck(G.singleRequests === 5 && res.sent === 4, "stopped after the first 429: 5 single requests (before MCFITUR-37: 28), 4 delivered", `${G.singleRequests}/${res.sent}`);
    ck(res.failed.length === 24 && new Set(res.failed.map((f) => f.error)).size === 1 && perRecipient().size === 4, "the 24 remaining recipients fail with the same error, nothing else sent");
  });
  // E09 — batch 503: falls back (5xx unchanged)
  await T("E09-batch-503-fallback-preserved", M28, ["ok", { batchStatus: 503 }], async (sc, ck, res) => {
    ck(G.batchRequests === 1 && G.singleRequests === 28 && res.sent === 28, "5xx fallback preserved (28 single sends, all delivered)", `${G.singleRequests}/${res.sent}`);
  });
  // E10 — single 500 does not stop the loop
  await T("E10-single-5xx-continues", M28.slice(0, 3), ["ok", { singleStatus: (to, k) => (k === 0 ? 500 : null) }], async (sc, ck, res) => {
    ck(G.singleRequests === 3 && res.sent === 2 && res.failed.length === 1, "5xx: 3 single sends, 2 delivered, 1 failed (loop continues)", `${G.singleRequests}/${res.sent}`);
  });
  // E11 — single 401 at the first recipient stops the loop (<= 3 recipients path)
  await T("E11-single-401-stops-loop", M28.slice(0, 3), ["ok", { singleStatus: (to, k) => (k === 0 ? 401 : null) }], async (sc, ck, res) => {
    ck(G.singleRequests === 3 && res.sent === 2 && res.failed.length === 1, "401: continue remaining attempts as baseline", `${G.singleRequests}/${res.sent}`);
  });
  // E12 — ambiguous batch (delivered, connection lost): still re-sent (owner decision) -> duplicates characterised
  await T("E12-ambiguous-batch-still-resent", M28, ["batch-timeout"], async (sc, ck, res) => {
    ck(G.batchRequests === 1 && G.singleRequests === 28 && res.sent === 28, "ambiguous batch re-sent message by message (owner decision: no loss)", `${G.singleRequests}/${res.sent}`);
    ck([...perRecipient().values()].every((c) => c === 2), "RESIDUAL (characterised): every recipient receives 2 copies");
  });
  // E13 — global switch off: no request at all
  await T("E13-global-off", M28, ["ok"], async (sc, ck, res) => {
    ck(res.off === true && res.sent === 0 && res.skipped === 28 && req() === 0 && G.tokenRequests === 0, "global off: {off, skipped 28}, no Gmail or token request", JSON.stringify({ ...res, failed: res.failed?.length }));
  }, { seed: { notifcfg: { mode: "mati" } } });
  // E14 — every recipient personally off
  await T("E14-person-off-all", M28.slice(0, 5), ["ok"], async (sc, ck, res) => {
    ck(res.personOff === true && res.sent === 0 && req() === 0 && G.tokenRequests === 0, "personal off: {personOff}, no request");
  }, { seed: nmail(M28.slice(0, 5), "mati") });
  // E15 — invalid address dropped silently (not sent, not failed)
  {
    const r = await scenario("E15-invalid-address-dropped", M28.slice(0, 5), { ...GOOGLE }, async (sc, ck) => {
      gmailMode("ok");
      const res = await Ze(Da(sc.env), sc.env, [...msgsFor(M28.slice(0, 5)), { to: "bukan-alamat-email", subject: "x", html: "x", text: "x", ref: { id: "x" } }]);
      ck(res.sent === 5 && res.failed.length === 0 && !G.deliveries.some((d) => d.to === "bukan-alamat-email"), "invalid address neither sent nor failed (existing rule)");
    }, { mod: m });
    gmailPass(); r.area = "email-37"; results.push(r);
  }
  // E16 — all recipients invalid: no token request, nothing sent
  {
    const r = await scenario("E16-all-invalid-no-token", [], { ...GOOGLE }, async (sc, ck) => {
      gmailMode("ok");
      const res = await Ze(Da(sc.env), sc.env, [{ to: "x", subject: "x", html: "x", text: "x" }]);
      ck(res.sent === 0 && res.failed.length === 0 && G.tokenRequests === 0 && req() === 0, "no valid recipient: no token request, no Gmail request", `${G.tokenRequests}/${req()}`);
    }, { mod: m });
    gmailPass(); r.area = "email-37"; results.push(r);
  }
  // E17 — caller Qn (MCFITUR-37A): token failure keeps every digest, 1 token request
  {
    const seed = projSeed(M28, { ...GOOGLE, digestidx: R14.map((u) => u.email), ...Object.fromEntries(R14.map((u) => ["digest:" + u.email, [{ t: "2026-12-01T00:00:00.000Z", title: "a", body: "", link: "#/" }]])) });
    const r = await scenario("E17-caller-Qn-token-failure-digests-kept", M28, seed, async (sc, ck) => {
      const before = R14.map((u) => sc.kv.store.get("digest:" + u.email));
      pinDay();
      gmailMode("ok", { tokenFail: true });
      await sc.cron("0 0 * * *");
      ck(R14.every((u, i) => sc.kv.store.get("digest:" + u.email) === before[i]) && JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify(R14.map((u) => u.email)), "all 14 digests kept byte-identical and indexed (MCFITUR-37A retention)");
      ck(G.tokenRequests >= 1 && req() === 0 && G.deliveries.length === 0, "no Gmail request; token failure", `${G.tokenRequests}/${req()}`);
    }, { mod: m });
    gmailPass();
    const sm = r.logs.map((l) => l.match(SUM_RE)).filter(Boolean).map((x) => JSON.parse(x[1])).find((o) => o.scope === "cron-digest");
    r.checks.push({ ok: !!sm && sm.sendFail === 14 && sm.sent === 0, label: "summary: sendFail 14, sent 0", info: JSON.stringify(sm || null) });
    r.ok = r.checks.every((c) => c.ok); r.area = "email-37"; results.push(r);
  }
  // E18 — caller Xn (forum post, mode "langsung"): token failure costs one token request for the 27 recipients
  {
    const r = await scenario("E18-caller-forum-langsung-token-failure", M28, projSeed(M28, { ...GOOGLE }), async (sc, ck) => {
      gmailMode("ok", { tokenFail: true });
      const res = await sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: await F.sessionCookie(S), body: { text: "Pesan uji" } });
      ck(res.status === 200, "forum post succeeds (email failure does not break the request)", res.status);
      ck(G.tokenRequests === 1 && req() === 0, "1 token request for the 27 immediate emails (before MCFITUR-37: 28)", `${G.tokenRequests}/${req()}`);
    }, { mod: m });
    gmailPass(); r.area = "email-37"; results.push(r);
  }
  // E19 — privacy: no recipient address and no message content in any log line of these scenarios
  {
    const lines = results.flatMap((r) => r.logs || []);
    const leak = lines.filter((l) => /@example\.test|isi sintetis|Pesan uji/.test(l));
    results.push({ id: "E19-privacy-no-address-or-content-in-logs", area: "email-37", ok: leak.length === 0, checks: [{ ok: leak.length === 0, label: "no e-mail address or message content logged", info: String(leak.length) }], logs: [] });
  }
  for (const [id, options, sent, failed, batch, single] of [
    ["E20-global-auth-first-batch", { batchStatus: 401 }, 80, 0, 2, 80],
    ["E21-global-authz-first-batch", { batchStatus: { status: 403, reason: "domainPolicy" } }, 0, 80, 1, 0],
    ["E22-global-after-success", { batchStatus: (k) => k === 1 ? 401 : null }, 80, 0, 2, 40],
    ["E23-unknown-batch-403", { batchStatus: { status: 403 } }, 80, 0, 2, 80],
    ["E24-global-rate-limit", { batchStatus: { status: 429, reason: "userRateLimitExceeded" } }, 0, 80, 1, 0],
  ]) {
    await T(id, ALL, ["ok", options], async (sc, ck, res) => {
      ck(res.sent === sent && res.failed.length === failed, "sent and failed counts", `${res.sent}/${res.failed.length}`);
      ck(G.batchRequests === batch && G.singleRequests === single, "request counts", `${G.batchRequests}/${G.singleRequests}`);
      ck(new Set(res.failed.map((x) => x.ref?.id)).size === failed && res.failed.every((x) => x.ref && typeof x.to === "string"), "failed recipients have distinct references");
      ck(perRecipient().size === sent && [...perRecipient().values()].every((n) => n === 1), "no false or duplicate success");
    });
  }
  for (const [id, status, reason] of [
    ["E25-recipient-403", 403, "recipientRejected"],
    ["E26-unknown-403", 403, null],
    ["E27-unknown-429", 429, null],
    ["E28-recipient-429", 429, "recipientRejected"],
  ]) {
    await T(id, M28.slice(0, 3), ["ok", { singleStatus: (to, k) => k === 0 ? { status, reason } : null }], async (sc, ck, res) => {
      ck(res.sent === 2 && res.failed.length === 1, "later recipients still succeed");
      ck(G.singleRequests === 3 && perRecipient().size === 2, "three attempts and two deliveries");
      ck(res.failed[0].to === M28[0].email && res.failed[0].ref, "only rejected recipient reported");
    });
  }
  {
    const seed = projSeed(M28, { ...GOOGLE, digestidx: R14.map((u) => u.email), ...Object.fromEntries(R14.map((u) => ["digest:" + u.email, [{ t: "2026-12-01T00:00:00.000Z", title: "a", body: "", link: "#/" }]])) });
    const r = await scenario("E29-Qn-global-failure-keeps-digests", M28, seed, async (sc, ck) => {
      const before = R14.map((u) => sc.kv.store.get("digest:" + u.email));
      pinDay(); gmailMode("ok", { batchStatus: { status: 403, reason: "domainPolicy" } });
      await sc.cron("0 0 * * *");
      ck(R14.every((u, i) => sc.kv.store.get("digest:" + u.email) === before[i]), "all failed digests retained");
      ck(JSON.stringify(sc.kv.json("digestidx")) === JSON.stringify(R14.map((u) => u.email)), "failed recipients remain indexed");
    }, { mod: m });
    gmailPass(); r.area = "email-37"; results.push(r);
  }
  {
    const r = await scenario("E30-shared-google-helper-errors", [], { ...GOOGLE }, async (sc, ck) => {
      gmailMode("ok", { apiStatus: 403 });
      const google = Da(sc.env);
      for (const [name, invoke] of [["Drive", () => google.fileMeta("synthetic")], ["Calendar", () => google.getEvent("primary", "synthetic")]]) {
        let error;
        try { await invoke(); } catch (e) { error = e; }
        ck(error instanceof Error && error.message === "Google: synthetic error", `${name}: Error type and message unchanged`);
        ck(error?.status === 403 && error.googleReasons?.[0] === "domainPolicy", `${name}: status and structured reason`);
      }
    }, { mod: m });
    gmailPass(); r.area = "email-37"; results.push(r);
  }
  for (const mode of ["single-refresh", "batch-refresh", "refresh-fails", "before-threshold"]) {
    const people = mode === "batch-refresh" ? ALL.slice(0, 41) : M28.slice(0, 3);
    const r = await scenario(`E31-${mode}`, people, { ...GOOGLE }, async (sc, ck) => {
      const originalNow = Date.now; let now = originalNow(); Date.now = () => now;
      try {
        gmailMode("ok", {
          tokenFail: (n) => mode === "refresh-fails" && n > 1,
          onSend: async (kind) => {
            if ((mode !== "batch-refresh" && kind === "single" && G.singleRequests === (mode === "refresh-fails" ? 2 : 1)) || (mode === "batch-refresh" && kind === "batch" && G.batchRequests === 1))
              now += mode === "before-threshold" ? 1000 : 3600000;
          },
          singleStatus: (to, k) => mode !== "batch-refresh" && k === (mode === "refresh-fails" ? 1 : 0) ? 401 : null,
          batchStatus: (k) => mode === "batch-refresh" && k === 0 ? 401 : null,
        });
        const res = await Ze(Da(sc.env), sc.env, msgsFor(people));
        const expectedSent = mode === "batch-refresh" ? 41 : mode === "refresh-fails" ? 1 : 2;
        ck(res.sent === expectedSent && res.failed.length === people.length - expectedSent, "accurate sent and failed counts");
        ck(G.tokenRequests === (mode === "before-threshold" ? 1 : mode === "refresh-fails" ? 2 : 2), "expected token acquisition count", String(G.tokenRequests));
        ck(G.singleRequests === (mode === "batch-refresh" ? 40 : mode === "refresh-fails" ? 2 : 3) && G.batchRequests === (mode === "batch-refresh" ? 2 : 0), "baseline attempt count");
        ck([...perRecipient().values()].every((n) => n === 1) && perRecipient().size === expectedSent, "confirmed successes never resent");
      } finally { Date.now = originalNow; gmailPass(); }
    }, { mod: m });
    r.area = "email-37"; results.push(r);
  }
  return results;
}
