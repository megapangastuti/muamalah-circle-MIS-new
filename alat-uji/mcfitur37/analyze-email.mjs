// MCFITUR-37 Phase 1 — ANALYSIS ONLY (not a mandatory stage, not wired into verify-all, no pass/fail gate).
// Characterises the CURRENT Gmail delivery path Ze() (src/legacy/05-mc30-email-switch.js) of the generated artifact,
// called directly through an instrumented temporary copy (exact artifact bytes + one appended export line, the
// MCFITUR-34 instrument() mechanism) on the MCFITUR-34 mock KV / network. Synthetic data only: no real email, no
// production access, nothing is logged except counters.
//
// A local Gmail model (installed over globalThis.fetch for the Gmail batch / single-send and OAuth token endpoints)
// answers per sub-request and records which messages count as ACCEPTED by the provider. "Accepted" in the model is the
// provider-side effect; the real Gmail API documents that a 200 response does not prove inbox delivery.
//
// usage (repository root, after `node scripts/build.mjs`):  node alat-uji/mcfitur37/analyze-email.mjs
// Output: console table + alat-uji/mcfitur37/work/email-analysis.json (git-ignored). Exit 0 when every scenario ran
// (observed duplicates / losses are FINDINGS), 1 when the harness itself broke.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { F, loadArtifact, scenario, warmup, members, GOOGLE, nmail, instrument, tmpDir, RUN_ID } from "../mcfitur34/lib.mjs";
import { pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const A = await loadArtifact();
const { buffer } = instrument(A.bytes, ["Ze", "Da"], { Ze: "async function Ze(a, e, i) {", Da: "function Da(a) {" });
const P = path.join(tmpDir(), "mc37-ze-instrumented.mjs");
fs.writeFileSync(P, buffer);
const mod = await import(pathToFileURL(P).href);
await warmup(mod);
const Ze = mod.__mc34Ze, Da = mod.__mc34Da;

// ---------------------------------------------------------------- Gmail model
const b64u = (s) => Buffer.from(String(s).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
const toOf = (raw) => ((b64u(raw).match(/^To: (.+)$/m) || [])[1] || "?").trim().toLowerCase();
// cfg: { outer: number|"net-before"|"net-after" (batch HTTP outcome), part: (to,i)=>status, single: (to)=>status|"net-before"|"net-after",
//        layout: "normal"|"no-content-id"|"missing-last"|"duplicate-id"|"garbage", token: "ok"|"fail", quota: bool }
const G = { cfg: {}, accepted: [], http: { batch: 0, single: 0, token: 0 }, sub: 0, units: 0 };
const reset = (cfg = {}) => Object.assign(G, { cfg: { outer: 200, part: () => 200, single: () => 200, layout: "normal", token: "ok", quota: false, ...cfg }, accepted: [], http: { batch: 0, single: 0, token: 0 }, sub: 0, units: 0 });
const QUOTA = 6000, SEND_UNITS = 100; // Gmail API: 6,000 quota units per user per minute; messages.send = 100 units
const charge = () => { G.units += SEND_UNITS; return !G.cfg.quota || G.units <= QUOTA; };
const statusLine = (s) => `HTTP/1.1 ${s} ${s < 300 ? "OK" : "Error"}`;
const next = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === "string" ? input : input.url);
  if (url.host === "oauth2.googleapis.com") {
    G.http.token++;
    if (G.cfg.token === "fail") return new Response(JSON.stringify({ error: "invalid_grant" }), { status: 400, headers: { "content-type": "application/json" } });
    return next(input, init);
  }
  if (url.host === "www.googleapis.com" && url.pathname.startsWith("/batch/gmail")) {
    G.http.batch++;
    const parts = [...String(init.body || "").matchAll(/Content-ID: <m(\d+)>[\s\S]*?\{"raw":"([^"]+)"\}/g)].map((m) => ({ i: Number(m[1]), to: toOf(m[2]) }));
    if (G.cfg.outer === "net-before") throw new TypeError("network error before the request reached the provider (simulated)");
    if (typeof G.cfg.outer === "number" && G.cfg.outer >= 400) return new Response("error", { status: G.cfg.outer });
    G.sub += parts.length;
    const st = parts.map((p) => { let s = G.cfg.part(p.to, p.i); if (s < 300 && !charge()) s = 429; if (s < 300) G.accepted.push({ to: p.to, via: "batch" }); return s; });
    if (G.cfg.outer === "net-after") throw new TypeError("connection lost after the provider processed the batch (simulated)");
    const b = "batch_model";
    let segs = parts.map((p, k) => ({ id: p.i, s: st[k] }));
    if (G.cfg.layout === "missing-last") segs = segs.slice(0, -1);
    if (G.cfg.layout === "duplicate-id") segs = segs.map((x, k) => (k === 1 ? { ...x, id: segs[0].id } : x));
    const txt = G.cfg.layout === "garbage" ? "<html>proxy error page</html>"
      : segs.map((x) => `--${b}\r\nContent-Type: application/http\r\n${G.cfg.layout === "no-content-id" ? "" : `Content-ID: <response-m${x.id}>\r\n`}\r\n${statusLine(x.s)}\r\nContent-Type: application/json\r\n\r\n{}\r\n`).join("") + `--${b}--`;
    return new Response(txt, { status: 200, headers: { "content-type": "multipart/mixed; boundary=" + b } });
  }
  if (url.host === "gmail.googleapis.com") {
    G.http.single++;
    const to = toOf(JSON.parse(String(init.body || "{}")).raw);
    let s = G.cfg.single(to);
    if (s === "net-before") throw new TypeError("network error before the request reached the provider (simulated)");
    if ((s === 200 || s === "net-after") && !charge()) s = 429;
    if (s === 200 || s === "net-after") G.accepted.push({ to, via: "single" });
    if (s === "net-after") throw new TypeError("connection lost after the provider accepted the message (simulated)");
    return new Response(JSON.stringify(s < 300 ? { id: "m" + G.accepted.length } : { error: { message: "model " + s } }), { status: s, headers: { "content-type": "application/json" } });
  }
  return next(input, init);
};

// ---------------------------------------------------------------- scenarios
const ALL = members(81);
const rows = [];
async function run(id, n, cfg = {}, { seed = {}, note = "", invalid = false } = {}) {
  const ppl = ALL.slice(0, n);
  let out = null;
  const r = await scenario("mc37-" + id, ppl, { ...GOOGLE, ...seed }, async (sc) => {
    reset(cfg);
    const msgs = ppl.map((u) => ({ to: u.email, subject: "Uji " + id, html: "<p>isi sintetis</p>", text: "isi sintetis", ref: { id: u.email } }));
    if (invalid) msgs.push({ to: "bukan-alamat-email", subject: "Uji", html: "x", text: "x", ref: { id: "x" } });
    const g = Da(sc.env);
    let res, threw = null;
    try { res = await Ze(g, sc.env, msgs); } catch (e) { threw = String(e.message || e).slice(0, 80); }
    const per = G.accepted.reduce((m, x) => m.set(x.to, (m.get(x.to) || 0) + 1), new Map());
    const failedTo = new Set((res?.failed || []).map((f) => f.to));
    const accepted = per.size, dup = [...per.values()].filter((c) => c > 1).length;
    out = {
      id, n, note,
      httpGmail: G.http.batch + G.http.single, batchHttp: G.http.batch, singleHttp: G.http.single, subrequests: G.sub,
      attempts: G.sub + G.http.single, quotaUnits: G.units, tokenHttp: G.http.token,
      zeSent: res?.sent ?? null, zeFailed: res ? res.failed.length : null, zeThrew: threw, off: res?.off || false, personOff: res?.personOff || false, skipped: res?.skipped || 0,
      acceptedRecipients: accepted, duplicateRecipients: dup, extraCopies: G.accepted.length - accepted,
      // reported failed although the provider accepted it (ambiguous outcome surfaced as failure)
      failedButAccepted: [...failedTo].filter((t) => per.has(t)).length,
      // reported sent count vs provider effect
      notAcceptedNotFailed: ppl.filter((u) => !per.has(u.email.toLowerCase()) && !failedTo.has(u.email)).length,
      kv: { get: sc.kv.stats.log.filter((l) => l.op === "get").length, put: sc.kv.stats.log.filter((l) => l.op === "put").length, delete: sc.kv.stats.log.filter((l) => l.op === "delete").length },
    };
  }, { mod });
  if (!out) throw new Error(id + ": no observation " + JSON.stringify(r.checks.filter((c) => !c.ok)));
  out.harnessOk = r.ok;
  rows.push(out);
}
await F.quiet(async () => {
  // sizes (normal)
  for (const n of [1, 3, 4, 5, 28, 40, 41, 80]) await run(`ok-${n}`, n);
  // partial rejection inside the batch (2 of 28 rejected by Gmail with 400)
  await run("partial-400-28", 28, { part: (to) => (/relawan0(05|17)@/.test(to) ? 400 : 200) }, { note: "2 parts 400" });
  // total failure: batch 503 and every single send 503
  await run("total-503-28", 28, { outer: 503, single: () => 503 });
  // outer batch 5xx but the provider may have processed parts: model "outer 503, nothing processed" + singles succeed
  await run("outer-503-then-singles-ok-28", 28, { outer: 503 });
  // rate limiting: outer 429 (concurrency) then singles succeed until per-user quota is exhausted
  await run("outer-429-28-quota", 28, { outer: 429, quota: true });
  // inner 429 for some parts (per-part rate limit) — treated as rejected, no retry
  await run("inner-429-28", 28, { part: (to, i) => (i >= 20 ? 429 : 200) }, { note: "parts 20..27 = 429" });
  // ambiguous: provider processed the batch, then the connection failed -> Ze fallback resends every part
  await run("ambiguous-batch-28", 28, { outer: "net-after" });
  await run("ambiguous-batch-40", 40, { outer: "net-after" });
  await run("ambiguous-batch-41-quota", 41, { outer: "net-after", quota: true });
  await run("ambiguous-batch-80-quota", 80, { outer: "net-after", quota: true });
  // network error before the provider saw the batch -> singles succeed (no duplicate)
  await run("net-before-batch-28", 28, { outer: "net-before" });
  // single send ambiguous (accepted, connection lost) -> reported failed although accepted
  await run("ambiguous-single-3", 3, { single: () => "net-after" });
  // malformed / incomplete multipart responses
  await run("no-content-id-28", 28, { layout: "no-content-id" });
  await run("missing-last-part-28", 28, { layout: "missing-last" });
  await run("duplicate-id-28", 28, { layout: "duplicate-id" });
  await run("garbage-200-28", 28, { layout: "garbage" });
  // token refresh failure (authentication) — batch path and single path
  await run("token-fail-28", 28, { token: "fail" });
  await run("token-fail-3", 3, { token: "fail" });
  // invalid recipient address mixed in (dropped silently by Ze)
  await run("invalid-address", 5, {}, { note: "1 invalid address appended", invalid: true });
  // intentionally disabled
  await run("global-off-28", 28, {}, { seed: { notifcfg: { mode: "mati" } } });
  await run("person-off-5-of-28", 28, {}, { seed: nmail(ALL.slice(0, 5), "mati") });
});

fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "email-analysis.json"), JSON.stringify({ runId: RUN_ID, artifact: { sha256: A.meta.sha256, bytes: A.meta.bytes }, rows }, null, 1));
const cols = ["id", "httpGmail", "batchHttp", "singleHttp", "subrequests", "attempts", "quotaUnits", "tokenHttp", "zeSent", "zeFailed", "acceptedRecipients", "duplicateRecipients", "failedButAccepted", "notAcceptedNotFailed"];
console.log(cols.join("\t"));
for (const r of rows) console.log(cols.map((c) => r[c]).join("\t") + `\tkv ${r.kv.get}/${r.kv.put}/${r.kv.delete}${r.zeThrew ? " THREW " + r.zeThrew : ""}${r.harnessOk ? "" : " (harness check failed)"}`);
process.exit(rows.length ? 0 : 1);
