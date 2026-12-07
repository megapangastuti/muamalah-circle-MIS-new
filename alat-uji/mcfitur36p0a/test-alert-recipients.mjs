// MCFITUR-36-P0A — focused tests: extra alert recipients from the runtime binding MC_ALERT_EMAILS (replaces the former
// hardcoded recipient list). Exact generated artifact through its exported fetch() handler, mock KV / network only
// (MCFITUR-34 lib, MCFITUR-33 fixtures). Synthetic identities only (@example.test); no real address appears here.
//
// usage (from notion-setup/, after `node scripts/build.mjs`):  node alat-uji/mcfitur36p0a/test-alert-recipients.mjs
// Exit 0 only when every check passes AND every mutant is killed. Evidence: alat-uji/mcfitur36p0a/work/runtime-config-results.json
// (verification run id MC34_RUN_ID + sha256 of the artifact under test; validated by ./evidence.mjs in verify-all step A11).
//
// Mandatory Track A step A11 (Runtime Configuration Integrity, scripts/verify-all.mjs). Sections:
//   A-E  recipient semantics, health alerts, unrelated channels, authorization, resources, static artifact checks;
//   F    equivalence with the former hardcoded list: a REFERENCE copy of the artifact (temporary, never written to dist/ or
//        src/) whose helper returns one unique synthetic recipient regardless of the binding (= the former constant list,
//        with a synthetic value) is compared with the real artifact configured with that same recipient;
//   G    mutation protection: four mutant copies of the artifact (empty helper, String() coercion, hardcoded fallback,
//        comma-only separators) are run through sections A-F in a child process; every mutant must be killed.
//        Child runs (MC36_MUTANT=1) skip F/G-reporting duties and never write evidence.
//
// Approved semantics under test (expected recipient sets are written out literally per case, not recomputed):
//   website feedback  : email + in-app recipients = active Koordinator (Notion) ∪ MC_ALERT_EMAILS ∪ EMAIL_KOORDINATOR,
//                       lower-cased/trimmed, invalid entries dropped, deduplicated, sender excluded from email.
//   health alert      : in-app -> active Koordinator if any, else the fallback list; email (Google connected) -> the full
//                       list (Koordinator ∪ MC_ALERT_EMAILS ∪ EMAIL_KOORDINATOR); at most once per day per failure set.
//                       Existing behaviour kept: the in-app notification Q() also mails its recipients (no __mailed flag),
//                       so in-app recipients get 2 emails (notification + alert), list-only recipients get 1.
//   MC_ALERT_EMAILS   : missing / empty / non-string -> no extra recipient; grants no permission.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { F, net, loadArtifact, scenario, warmup, members, GOOGLE, fmt, RUN_ID, tmpDir } from "../mcfitur34/lib.mjs";
import { RUNTIME_CONFIG_SUITE } from "./evidence.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SELF = fileURLToPath(import.meta.url);
const CHILD = process.env.MC36_MUTANT === "1";
const t0 = performance.now();
const A = await loadArtifact();
const mod = A.mod;
await warmup(mod);

// ---------------------------------------------------------------- outgoing mail capture (wraps the offline mock router)
const mail = [];
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = String((input && input.url) || input);
  if (/googleapis\.com\/(batch\/gmail|gmail\/)/.test(url) || /gmail\.googleapis\.com/.test(url)) {
    const body = String(init.body || "");
    for (const m of body.matchAll(/"raw"\s*:\s*"([A-Za-z0-9_-]+)"/g)) {
      const mime = Buffer.from(m[1].replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
      const to = (mime.match(/^To: (.*)$/m) || [])[1];
      if (to) mail.push(to.trim());
    }
  }
  return realFetch(input, init);
};
const sorted = (a) => [...a].sort();
const same = (a, b) => JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
const tally = (a) => JSON.stringify(Object.fromEntries(sorted([...new Set(a)]).map((x) => [x, a.filter((y) => y === x).length])));
const inApp = (sc) => sorted([...sc.kv.store.keys()].filter((k) => k.startsWith("notif:")).map((k) => k.slice(6)));

// ---------------------------------------------------------------- synthetic identities
const KOOR = F.KOOR.email;                       // active Koordinator in the mock Notion access list
const AL1 = "alert1@example.test", AL2 = "alert2@example.test";
const VOL = members(3);                          // volunteers relawan001..003
const SENDER = VOL[0];
// Koordinator only via ADMIN_EMAILS: not in the Notion access list; session as created by the existing bootstrap login.
const BOOT = { email: "bootadmin@example.test", name: "Admin Bootstrap Uji", level: "Koordinator", divisi: "Koordinator", jabatan: "Admin Website" };
const SYN = /alert\d@example\.test|legacy-alert@example\.test|bootadmin@example\.test/i; // configured values that must never leak into logs/responses
const ABSENT = Symbol("absent");

const results = [];
async function T(id, area, people, seed, body, { m = mod } = {}) {
  const r = await scenario(id, people, seed, async (sc, ck) => {
    mail.length = 0;
    sc.leak = [];
    const call = sc.call;
    sc.call = async (...a) => { const res = await call(...a); if (SYN.test(res.text)) sc.leak.push(a[1]); return res; };
    const o = await body(sc, ck);
    ck(sc.leak.length === 0, "no configured recipient value in any HTTP response", sc.leak.join(","));
    return o;
  }, { mod: m });
  const logLeak = r.logs.filter((l) => SYN.test(l));
  r.checks.push({ ok: logLeak.length === 0, label: "no configured recipient value in console output", info: String(logLeak.length) });
  r.ok = r.checks.every((c) => c.ok);
  results.push({ ...r, area });
  return r;
}
const setBinding = (sc, v, koor) => {
  if (v === ABSENT) delete sc.env.MC_ALERT_EMAILS; else sc.env.MC_ALERT_EMAILS = v;
  if (koor !== undefined) sc.env.EMAIL_KOORDINATOR = koor;
};
const feedback = async (sc, who = SENDER) => sc.call("POST", "/api/feedback", { cookie: await sc.as(who), body: { judul: "Uji feedback", deskripsi: "Deskripsi uji", kategori: "Lainnya" } });
const health = async (sc, who = F.KOOR) => sc.call("POST", "/api/settings/ops", { cookie: await sc.as(who), body: { action: "health" } });
const GSEED = { ...GOOGLE };

// ============================================================ A. website feedback recipients
const FB = [
  ["FB01-missing", ABSENT, undefined, [KOOR], "missing binding -> only existing recipients"],
  ["FB02-empty", "", undefined, [KOOR], "empty binding -> only existing recipients"],
  ["FB03-nonstring-number", 12345, undefined, [KOOR], "non-string (number) binding ignored"],
  ["FB04-nonstring-object", { toString: () => AL1 }, undefined, [KOOR], "non-string (object with toString) binding ignored"],
  ["FB05-nonstring-array", [AL1], undefined, [KOOR], "non-string (array) binding ignored"],
  ["FB06-single", AL1, undefined, [KOOR, AL1], "single configured recipient added"],
  ["FB07-multiple", `${AL1},${AL2}`, undefined, [KOOR, AL1, AL2], "comma-separated recipients added"],
  ["FB08-whitespace-case", `  ALERT1@Example.TEST ,  ${AL2}  `, undefined, [KOOR, AL1, AL2], "whitespace trimmed, existing lower-case normalization applied"],
  ["FB09-dup-across-sources", `${KOOR.toUpperCase()}, ${AL1}, ${AL1}`, AL1, [KOOR, AL1], "duplicates across Notion, MC_ALERT_EMAILS and EMAIL_KOORDINATOR collapse"],
  ["FB10-invalid", "not-an-email, @example.test, x@y, , ,", undefined, [KOOR], "invalid entries receive nothing"],
  ["FB11-mixed", `bogus, ${AL1}, x@`, undefined, [KOOR, AL1], "valid entries kept, invalid dropped"],
  ["FB12b-separators", `${AL1};${AL2}`, undefined, [KOOR, AL1, AL2], "semicolon separator accepted (same separators as EMAIL_KOORDINATOR: comma, semicolon, whitespace)"],
  ["FB12c-separators", `${AL1}\n${AL2}`, undefined, [KOOR, AL1, AL2], "newline separator accepted (same separators as EMAIL_KOORDINATOR)"],
  ["FB12-koor-binding-unchanged", ABSENT, `${AL2}`, [KOOR, AL2], "EMAIL_KOORDINATOR behaviour unchanged without MC_ALERT_EMAILS"],
];
for (const [id, v, koor, want, label] of FB)
  await T(id, "feedback", VOL, GSEED, async (sc, ck) => {
    setBinding(sc, v, koor);
    const r = await feedback(sc);
    ck(r.status === 200 && r.json && r.json.ok === true && typeof r.json.id === "string" && JSON.stringify(Object.keys(r.json)) === '["ok","id"]', "response contract unchanged (200, {ok,id})", r.status + " " + r.text.slice(0, 80));
    ck(same(mail, want), "email recipients: " + label, JSON.stringify(sorted(mail)));
    ck(mail.length === new Set(mail).size, "each recipient receives exactly one email", mail.length);
    ck(same(inApp(sc), want), "in-app recipients match the same set", JSON.stringify(inApp(sc)));
  });

await T("FB13-sender-excluded", "feedback", VOL, GSEED, async (sc, ck) => {
  setBinding(sc, `${SENDER.email}, ${AL1}`);
  await feedback(sc);
  ck(same(mail, [KOOR, AL1]), "sender listed in MC_ALERT_EMAILS is still excluded from email (existing exclude rule)", JSON.stringify(sorted(mail)));
});

// ============================================================ B. health alerts (POST /api/settings/ops action=health)
// DATABASE_URL = "" makes exactly one health check fail ("PostgreSQL") without touching Notion/Google; Google is connected.
await T("HA01-coord-active", "health", VOL, GSEED, async (sc, ck) => {
  setBinding(sc, AL1); sc.env.DATABASE_URL = "";
  const r = await health(sc);
  ck(r.status === 200, "health action answers 200", r.status);
  ck(same(inApp(sc), [KOOR]), "in-app alert goes to the active Koordinator only (fallback list not used)", JSON.stringify(inApp(sc)));
  ck(tally(mail) === tally([KOOR, KOOR, AL1]), "alert email to Koordinator ∪ MC_ALERT_EMAILS (Koordinator also gets the in-app notification email)", tally(mail));
});
await T("HA02-coord-active-missing", "health", VOL, GSEED, async (sc, ck) => {
  setBinding(sc, ABSENT); sc.env.DATABASE_URL = "";
  await health(sc);
  ck(same(inApp(sc), [KOOR]) && tally(mail) === tally([KOOR, KOOR]), "missing binding: Koordinator only, no extra recipient", JSON.stringify([inApp(sc), tally(mail)]));
});
await T("HA03-no-coord", "health", VOL, GSEED, async (sc, ck) => {
  sc.net.people = [...VOL]; // no active Koordinator in Notion
  setBinding(sc, `${AL1}, ${AL2}`); sc.env.DATABASE_URL = ""; sc.env.ADMIN_EMAILS = BOOT.email;
  const r = await health(sc, BOOT);
  ck(r.status === 200, "bootstrap admin (ADMIN_EMAILS) can still run the health action", r.status);
  ck(same(inApp(sc), [AL1, AL2]), "no Koordinator: in-app alert uses the fallback list (MC_ALERT_EMAILS)", JSON.stringify(inApp(sc)));
  ck(tally(mail) === tally([AL1, AL1, AL2, AL2]), "no Koordinator: notification + alert email to the fallback list", tally(mail));
});
await T("HA04-no-coord-nothing-configured", "health", VOL, GSEED, async (sc, ck) => {
  sc.net.people = [...VOL];
  setBinding(sc, ABSENT); sc.env.DATABASE_URL = ""; sc.env.ADMIN_EMAILS = BOOT.email;
  const r = await health(sc, BOOT);
  ck(r.status === 200, "missing binding and no Koordinator: application keeps working (200)", r.status);
  ck(inApp(sc).length === 0 && mail.length === 0, "no hardcoded fallback recipient appears", JSON.stringify([inApp(sc), mail]));
});
await T("HA05-rate-limit", "health", VOL, GSEED, async (sc, ck) => {
  setBinding(sc, AL1); sc.env.DATABASE_URL = "";
  await health(sc);
  const first = mail.length, keys = [...sc.kv.store.keys()].filter((k) => k.startsWith("health-alert:")).length;
  await health(sc);
  ck(first === 3 && mail.length === first, "second alert on the same day sends no further email (existing daily limit)", `${first} -> ${mail.length}`);
  ck(keys === 1 && [...sc.kv.store.keys()].filter((k) => k.startsWith("health-alert:")).length === 1, "existing health-alert:* key format, one key", keys);
});

// ============================================================ C. unrelated channels and authorization
await T("UC01-forum-unrelated", "channels", VOL, { ...GSEED, ["proj:" + F.PID]: F.project(VOL), projidx: [F.PID] }, async (sc, ck) => {
  setBinding(sc, `${AL1}, ${VOL[2].email}`);
  const r = await sc.call("POST", `/api/projects/${F.PID}/chat`, { cookie: await sc.as(VOL[0]), body: { text: "Pesan uji" } });
  ck(r.status === 200, "forum message accepted", r.status);
  ck(!inApp(sc).includes(AL1) && !mail.includes(AL1), "forum notifications do not reach MC_ALERT_EMAILS recipients", JSON.stringify([inApp(sc), mail]));
  ck(same(inApp(sc), [VOL[1].email, VOL[2].email]), "forum recipients unchanged (project members except sender)", JSON.stringify(inApp(sc)));
});

const probe = async (sc, who) => {
  const ping = await sc.call("GET", "/api/mc19/ping", { cookie: await sc.as(who) });
  const ops = await sc.call("POST", "/api/settings/ops", { cookie: await sc.as(who), body: { action: "none" } });
  const view = await sc.call("GET", "/api/me", { cookie: await sc.as(who), headers: { "X-View-As": VOL[1].email } });
  return { ping: ping.status + ":" + (ping.json ? `${ping.json.isK}/${ping.json.isOp}` : "-"), ops: ops.status, viewEmail: view.json && (view.json.email || (view.json.user && view.json.user.email)) || view.status };
};
const AUTH = {};
for (const [tag, v] of [["without", ABSENT], ["with", `${VOL[0].email}, ${KOOR}`]])
  await T(`AZ-${tag}-binding`, "authorization", VOL, GSEED, async (sc, ck) => {
    setBinding(sc, v);
    AUTH[tag] = { volunteer: await probe(sc, VOL[0]), koordinator: await probe(sc, F.KOOR) };
    ck(AUTH[tag].volunteer.ping === "200:false/false", "volunteer: not Koordinator, not operator", AUTH[tag].volunteer.ping);
    ck(AUTH[tag].volunteer.ops >= 400, "volunteer: settings/ops rejected", AUTH[tag].volunteer.ops);
    ck(AUTH[tag].volunteer.viewEmail !== VOL[1].email, "volunteer: X-View-As not granted", AUTH[tag].volunteer.viewEmail);
    ck(/^200:true\//.test(AUTH[tag].koordinator.ping) && AUTH[tag].koordinator.ops === 200, "Koordinator access unchanged", JSON.stringify(AUTH[tag].koordinator));
  });
results.push({ id: "AZ-compare", area: "authorization", ok: JSON.stringify(AUTH.with) === JSON.stringify(AUTH.without), checks: [{ ok: JSON.stringify(AUTH.with) === JSON.stringify(AUTH.without), label: "authorization outcomes identical with and without MC_ALERT_EMAILS (no privilege granted)", info: JSON.stringify(AUTH) }], metrics: null });

await T("AZ-unauthenticated", "authorization", VOL, GSEED, async (sc, ck) => {
  setBinding(sc, AL1);
  const r = await sc.call("POST", "/api/feedback", { body: { judul: "x", deskripsi: "y" } });
  ck(r.status === 401 || r.status === 403, "unauthenticated feedback rejected", r.status);
  ck(mail.length === 0 && inApp(sc).length === 0, "no alert recipient notified for a rejected request", JSON.stringify([mail, inApp(sc)]));
});

// ============================================================ D. resources: helper adds no KV / network operation
// Same workload with the binding missing vs a binding that only repeats an existing recipient (same final recipient set).
const RES_KEYS = ["kvReads", "kvWrites", "kvDeletes", "kvLists", "cacheOps", "notion", "googleToken", "googleApi", "gmailMessages", "zoomToken", "zoomApi", "push"];
for (const [name, run] of [["feedback", (sc) => feedback(sc)], ["health", (sc) => { sc.env.DATABASE_URL = ""; return health(sc); }]]) {
  const m = {};
  for (const [tag, v] of [["missing", ABSENT], ["duplicate", ` ${KOOR.toUpperCase()} `]]) {
    const r = await T(`RS-${name}-${tag}`, "resources", VOL, GSEED, async (sc) => { setBinding(sc, v); await run(sc); });
    m[tag] = Object.fromEntries(RES_KEYS.map((k) => [k, r.metrics[k]]));
  }
  const ok = JSON.stringify(m.missing) === JSON.stringify(m.duplicate);
  results.push({ id: `RS-${name}-compare`, area: "resources", ok, checks: [{ ok, label: `${name}: identical KV / Notion / Google / Zoom / push counts (no extra operation from MC_ALERT_EMAILS)`, info: JSON.stringify(m) }], metrics: m.missing });
}

// ============================================================ E. static checks on the generated artifact
const text = A.bytes.toString("utf8");
const st = [
  [!/^\s*Tt = \[/m.test(text) && !/\.\.\.Tt\b/.test(text), "former hardcoded recipient list declaration and its spreads are absent"],
  [(text.match(/function mcAlertEmails\(env\)/g) || []).length === 1, "mcAlertEmails(env) defined exactly once"],
  [(text.match(/\.\.\.mcAlertEmails\((e|a)\)/g) || []).length === 2, "exactly two consumers (website feedback, health alert)"],
  [(text.match(/MC_ALERT_EMAILS/g) || []).length === 1 + (text.match(/\/\* MCFITUR-36-P0A[^]*?\*\//)?.[0].match(/MC_ALERT_EMAILS/g) || []).length, "MC_ALERT_EMAILS read only inside the helper (no logging / response use)"],
];
results.push({ id: "ST-artifact", area: "static", ok: st.every(([o]) => o), checks: st.map(([ok, label]) => ({ ok, label, info: "" })), metrics: null });

// ============================================================ F. equivalence with the former hardcoded recipient list
// Reference = the artifact under test with mcAlertEmails() replaced by a constant one-element list (the former `Tt`
// constant, with a unique synthetic value). It ignores the binding, exactly as the former constant did. Real = the
// artifact under test configured with MC_ALERT_EMAILS = that same synthetic value. Recipients (in-app and email, with
// multiplicity), HTTP status and every KV / Notion / Google / Zoom / push counter must be identical.
const LEGACY = "legacy-alert@example.test";
const HELPER_RE = /function mcAlertEmails\(env\) \{\n[\s\S]*?\n\}/g;
const refText = (() => {
  const hits = text.match(HELPER_RE) || [];
  if (hits.length !== 1) throw new Error(`reference: helper found ${hits.length}× (expected exactly once)`);
  return text.replace(HELPER_RE, `function mcAlertEmails(env) {\n  return [${JSON.stringify(LEGACY)}];\n}`);
})();
const refFile = path.join(tmpDir(), "worker-reference-hardcoded.mjs");
fs.writeFileSync(refFile, refText);
const REF = await import(pathToFileURL(refFile).href);
const EQ = [
  ["feedback", (sc) => feedback(sc)],
  ["health-coord", (sc) => { sc.env.DATABASE_URL = ""; return health(sc); }],
  ["health-nocoord", (sc) => { sc.net.people = [...VOL]; sc.env.DATABASE_URL = ""; sc.env.ADMIN_EMAILS = BOOT.email; return health(sc, BOOT); }],
];
for (const [name, run] of EQ) {
  const obs = {};
  for (const [tag, m, v] of [["reference", REF, ABSENT], ["configured", mod, LEGACY]]) {
    const r = await T(`EQ-${name}-${tag}`, "equivalence", VOL, GSEED, async (sc, ck) => {
      setBinding(sc, v);
      const res = await run(sc);
      ck(res.status === 200, `${tag}: request answers 200`, res.status);
      ck(mail.includes(LEGACY) || inApp(sc).includes(LEGACY), `${tag}: the former / configured recipient is reached`, tally(mail));
      return { status: res.status, mail: tally(mail), inApp: inApp(sc) };
    }, { m });
    obs[tag] = { observed: r.observed, metrics: Object.fromEntries(RES_KEYS.map((k) => [k, r.metrics[k]])) };
  }
  const recOk = JSON.stringify(obs.reference.observed) === JSON.stringify(obs.configured.observed);
  const resOk = JSON.stringify(obs.reference.metrics) === JSON.stringify(obs.configured.metrics);
  results.push({ id: `EQ-${name}-compare`, area: "equivalence", ok: recOk && resOk, checks: [
    { ok: recOk, label: `${name}: recipients (in-app, email with multiplicity) and status identical to the former hardcoded list`, info: JSON.stringify(obs.reference.observed) + " vs " + JSON.stringify(obs.configured.observed) },
    { ok: resOk, label: `${name}: identical KV / Notion / Google / Zoom / push counts under the comparable recipient workload`, info: JSON.stringify(obs.reference.metrics) + " vs " + JSON.stringify(obs.configured.metrics) },
  ], metrics: obs.configured.metrics });
}

// ============================================================ G. mutation protection (parent run only)
// Each mutant replaces the helper's return statement of the artifact under test (anchor must occur exactly once) and runs
// sections A-F in a child process. Killed = non-zero exit AND its signature scenario reported FAIL.
const MUTANTS = [
  ["MU1-empty", "return [];", "FB06-single"],
  ["MU2-string-coercion", String.raw`return String(v || "").split(/[\s,;]+/);`, "FB05-nonstring-array"],
  ["MU3-hardcoded-fallback", String.raw`return typeof v === "string" ? v.split(/[\s,;]+/) : ["fallback@example.test"];`, "FB01-missing"],
  ["MU4-comma-only", String.raw`return typeof v === "string" ? v.split(",") : [];`, "FB12b-separators"],
];
const mutation = { total: MUTANTS.length, killed: 0, rows: [] };
if (!CHILD) {
  const ANCHOR = String.raw`return typeof v === "string" ? v.split(/[\s,;]+/) : [];`;
  const n = text.split(ANCHOR).length - 1;
  for (const [id, body, signature] of MUTANTS) {
    let row;
    if (n !== 1) row = { id, ok: false, info: `mutation anchor found ${n}× (expected exactly once)` };
    else {
      const file = path.join(tmpDir(), `mutant-${id}.js`);
      fs.writeFileSync(file, text.replace(ANCHOR, body));
      const env = { ...process.env, MC34_DIST: file, MC36_MUTANT: "1" };
      const c = spawnSync(process.execPath, [SELF], { env, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 10 * 60e3 });
      const out = (c.stdout || "") + (c.stderr || "");
      const failed = [...out.matchAll(/^FAIL\s+\[[^\]]+\]\s+(\S+)/gm)].map((x) => x[1]);
      const killed = c.status !== 0 && c.status !== null && failed.includes(signature);
      row = { id, ok: killed, exit: c.status, signature, failedScenarios: failed.length, info: killed ? `killed (${failed.length} scenarios FAIL, incl. ${signature})` : `SURVIVED or invalid run (exit ${c.status}; failing: ${failed.slice(0, 5).join(", ") || "none"})` };
    }
    if (row.ok) mutation.killed++;
    mutation.rows.push(row);
  }
}

// ============================================================ report
const pass = results.filter((r) => r.ok).length;
const checks = results.reduce((a, r) => a + r.checks.length, 0), failedChecks = results.reduce((a, r) => a + r.checks.filter((c) => !c.ok).length, 0);
for (const r of results) {
  console.log(fmt(r.ok ? "PASS" : "FAIL", `[${r.area}] ${r.id}`));
  for (const c of r.checks.filter((c) => !c.ok)) console.log("           ✗ " + c.label + (c.info ? "  — " + c.info : ""));
}
for (const r of mutation.rows) console.log(fmt(r.ok ? "PASS" : "FAIL", `[mutation] ${r.id}`, r.info));
const scenariosOk = pass === results.length;
const ok = scenariosOk && (CHILD || (mutation.killed === mutation.total && mutation.rows.length === mutation.total));
if (!CHILD) {
  const dir = path.join(HERE, "work");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "runtime-config-results.json"), JSON.stringify({
    suite: RUNTIME_CONFIG_SUITE, runId: RUN_ID, artifact: A.meta, ok,
    summary: { scenarios: results.length, pass, fail: results.length - pass, checks, failedChecks, unexpectedNetwork: net.unexpected.length },
    mutation, elapsedMs: Math.round(performance.now() - t0), results: results.map(({ logs, ...r }) => r),
  }, null, 1));
}
console.log(`\n${pass}/${results.length} scenarios PASS, ${checks - failedChecks}/${checks} checks${CHILD ? " [mutant child run, no evidence written]" : `, mutants killed ${mutation.killed}/${mutation.total}`} — artifact ${A.meta.sha256.slice(0, 12)}…${CHILD ? "" : " → alat-uji/mcfitur36p0a/work/runtime-config-results.json"}`);
process.exit(ok ? 0 : 1);
