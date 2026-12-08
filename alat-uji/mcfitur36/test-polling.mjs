// MCFITUR-36 — focused verification of visibility-aware periodic polling (forum read markers, Hari H).
// Runs the ORIGINAL app.js functions (decoded from the generated artifact, asset Fn) in the MCFITUR-31 sandbox
// (alat-uji/mcfitur31/fnsandbox.mjs, unchanged) with a deterministic virtual clock. Results are SIMULATED, not browser
// traffic, and are never production measurements. Offline: the API helper T() is a mock; no network, no production service.
//
// Usage (repository root):  node alat-uji/mcfitur36/test-polling.mjs            (mandatory: part of step A5)
//   artifact: env MC34_DIST or dist/worker.js (run `node scripts/build.mjs` first); app.js is decoded from its asset Fn.
//   Writes the evidence alat-uji/mcfitur36/work/polling-results.json (or env MC36_POLLING_OUT; run id MC34_RUN_ID, artifact sha256), validated by
//   ./evidence.mjs. Every scenario is also run against six source mutants of the same app.js; each must be detected.
//   Development only: --app <decoded app.js> runs the suite on a working copy and writes NO evidence (never a gate result).
//
// Timer boundaries (explicit): the clock starts at t=0 when the view is rendered. setInterval(fn, ms) fires first at
// t=ms, then every ms. A window "60 min" = (0, 3_600_000] inclusive of a tick at exactly 3_600_000. Network latency is a
// virtual delay; a response scheduled for the same instant as a tick is delivered AFTER that tick (FIFO by creation).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import * as S from "../mcfitur31/fnsandbox.mjs";
import { decodeAppJs, simulate, count, POLL_ANCHORS, STOP_ANCHOR } from "../mcfitur34/frontend.mjs";
import { POLLING_SUITE, POLLING_MUTANTS, pollingEvidenceErrors } from "./evidence.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, "..", "..");
const RUN_ID = process.env.MC34_RUN_ID || "standalone-" + process.pid;
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const argApp = process.argv.indexOf("--app");
const DEV = argApp > 0;
const ARTIFACT = DEV ? null : (process.env.MC34_DIST ? path.resolve(process.env.MC34_DIST) : path.join(ROOT, "dist", "worker.js"));
if (ARTIFACT && !fs.existsSync(ARTIFACT)) { console.error("FAIL  artifact missing: " + ARTIFACT + " (run node scripts/build.mjs)"); process.exit(1); }
const ART_BYTES = ARTIFACT ? fs.readFileSync(ARTIFACT) : null;
const APP = DEV ? fs.readFileSync(process.argv[argApp + 1], "utf8") : decodeAppJs(ART_BYTES);
const SOURCE = DEV ? process.argv[argApp + 1] + " (decoded working copy, development only)" : path.relative(ROOT, ARTIFACT).split(path.sep).join("/") + " (asset Fn)";

const MIN = 60e3, HOUR = 60 * MIN;
const FORUM_MS = 45e3, HARIH_MS = 20e3;

// ---------------------------------------------------------------- exact source pieces (each must occur exactly once)
function pieces(js) {
  const once = (s) => { const n = count(js, s); if (n !== 1) throw new Error(`expected exactly one occurrence (${n}): ${s.slice(0, 70)}`); return s; };
  const between = (start, end) => { once(start); const a = js.indexOf(start), b = js.indexOf(end, a); if (b < 0) throw new Error("end anchor missing: " + end); return js.slice(a, b + end.length); };
  return {
    DECL: once("const mc36P={};let mc36L=0;"),
    HELPERS: ["mc36Poll", "mc36Ok", "mc36Run", "mc36Tick", "mc36Resume"].map((n) => S.extractFn(js, n)),
    FORUM_BODY: between('mc19Reads(u,t,a,!0);clearInterval(mc19S.rdT);const mc36f=mc36Poll("forum",45e3,', "},45e3)"),
    HARIH_BODY: between('clearInterval(window.__mcXpoll);const mc36h=mc36Poll("harih",2e4,', "},2e4)"),
    LIFECYCLE: ["mc31Stop", "mc31Out", "mc31Begin", "mc19Reads"].map((n) => S.extractFn(js, n)),
  };
}

// ---------------------------------------------------------------- deterministic virtual clock
function clock() {
  let now = 0, seq = 0;
  const ev = new Map();
  const add = (fn, ms, every) => { const id = ++seq; ev.set(id, { fn, at: now + ms, every, seq: id }); return id; };
  return {
    now: () => now, intervals: () => [...ev.values()].filter((e) => e.every).length,
    setInterval: (fn, ms) => add(fn, ms, ms), setTimeout: (fn, ms) => add(fn, ms || 0, 0),
    clear: (id) => { ev.delete(id); },
    async runUntil(T) {
      for (;;) {
        let best = null;
        for (const [id, e] of ev) if (!best || e.at < best[1].at || (e.at === best[1].at && e.seq < best[1].seq)) best = [id, e];
        if (!best || best[1].at > T) break;
        const [id, e] = best;
        now = e.at;
        if (e.every) { e.at += e.every; e.seq = ++seq; } else ev.delete(id);
        e.fn();
        await S.flush(8);
      }
      now = T; await S.flush(8);
    },
  };
}

// ---------------------------------------------------------------- environment (fake DOM + mocked API)
function worldOf(P, opts = {}) {
  const ck = clock();
  const listeners = { visibilitychange: [] };
  const doc = {
    visibilityState: "visible", hidden: false,
    body: { contains: (el) => !!(el && el.attached) },
    addEventListener: (ty, fn) => { (listeners[ty] = listeners[ty] || []).push(fn); },
    querySelector: () => null, createElement: (x) => S.makeEl(x),
  };
  const st = { modal: false, latency: opts.latency || 0, fail: false, xv: 0, changeX: false };
  const reqs = []; let inflight = 0, maxInflight = 0; const inflightByKey = {}, maxByKey = {};
  const key = (p) => (/^mc19\/fread\//.test(p) ? "forum" : /^projects\//.test(p) ? "harih" : /^mc19\/ping/.test(p) ? "ping" : "other");
  const T = (p, o = {}) => {
    const k = key(String(p)), m = o.method || "GET";
    reqs.push({ at: ck.now(), p: String(p).replace(/\?.*$/, ""), m, k });
    inflight++; maxInflight = Math.max(maxInflight, inflight);
    inflightByKey[k] = (inflightByKey[k] || 0) + 1; maxByKey[k] = Math.max(maxByKey[k] || 0, inflightByKey[k]);
    const fail = st.fail;
    return new Promise((res, rej) => ck.setTimeout(() => {
      inflight--; inflightByKey[k]--;
      if (fail) rej(new Error("mock network failure"));
      else res({ read: {}, x: st.changeX ? { v: ++st.xv, of: String(p) } : { v: 0 } });
    }, st.latency));
  };
  const mc19S = { ping: null, att: [], timer: null, zclosed: {}, last: 0, rdT: null, zt: null, busy: 0 };
  const sb = S.makeEnv({
    document: doc, Date: { now: () => ck.now() },
    setInterval: ck.setInterval, clearInterval: ck.clear, setTimeout: ck.setTimeout, clearTimeout: ck.clear,
    T, c: (sel, root) => (sel === ".modal-bg" ? (st.modal ? S.makeEl("div") : null) : sel === "#pjc" ? (root && root.forumOpen ? S.makeEl("div") : null) : S.makeEl("auto")),
    M: () => [], location: { hash: "#/proyek/A?tab=harih", search: "", origin: "https://dash.example.test", href: "" },
    mc31Halt: false, mc31Ended: false, mc31Gen: 1, mc19S, mc19Obs: null, $: { notifTimer: null, me: { user: { email: "relawan@example.test" } } },
    window: { addEventListener() {}, removeEventListener() {}, __mcXpoll: null },
  });
  const f = S.bind(sb, [P.DECL, ...P.HELPERS, ...P.LIFECYCLE,
    `function __forumStart(u,t,a){${P.FORUM_BODY}}`,
    `function __harihStart(u,t,a,go){${P.HARIH_BODY}}`],
    ["mc36P", "mc31Stop", "mc31Out", "mc31Begin", "__forumStart", "__harihStart"]);
  const renders = [];
  const view = (proj, kind) => { const u = S.makeEl("div"); u.attached = true; u.forumOpen = kind === "forum"; u.proj = proj; return u; };
  const W = {
    ck, doc, st, reqs, listeners, sb, f, renders, env: sb.env,
    get maxInflight() { return maxInflight; }, maxByKey,
    openForum(proj = "A") { /* forum validity is DOM-based (#pjc inside the view), not hash-based */ const u = view(proj, "forum"); f.__forumStart(u, { members: [], chat: [] }, proj); return u; },
    openHarih(proj = "A") {
      sb.env.location.hash = `#/proyek/${proj}?tab=harih`;
      const u = view(proj, "harih"), t = { x: { v: 0 } };
      const go = () => { renders.push({ at: ck.now(), proj, attached: !!u.attached }); f.__harihStart(u, t, proj, go); };
      f.__harihStart(u, t, proj, go); return u;
    },
    setVis(v) { doc.visibilityState = v ? "visible" : "hidden"; doc.hidden = !v; for (const fn of listeners.visibilitychange) fn(); },
    n: (k, m) => reqs.filter((r) => r.k === k && (!m || r.m === m)).length,
    since: (t0, k, m) => reqs.filter((r) => r.at > t0 && r.k === k && (!m || r.m === m)).length,
    run: (t) => ck.runUntil(t),
  };
  return W;
}

// ---------------------------------------------------------------- scenarios (one run of the whole suite on one app.js)
async function runSuite(js) {
  const P = pieces(js), world = (o) => worldOf(P, o);
  const results = [];
  async function scenario(id, title, body) {
    const checks = [];
    const ck = (ok, label, info) => checks.push({ ok: !!ok, label, info: info === undefined ? undefined : JSON.stringify(info) });
    try { await body(ck); } catch (e) { checks.push({ ok: false, label: "scenario ran", info: e.stack || String(e) }); }
    results.push({ id, title, checks, ok: checks.length > 0 && checks.every((c) => c.ok) });
  }

  await scenario("S01", "static: helpers, polling statements and logout cleanup", async (ck) => {
    ck(count(js, "function mc36Poll(") === 1 && count(js, "function mc36Resume(") === 1 && count(js, 'document.addEventListener("visibilitychange",mc36Resume)') === 1, "mc36 helpers and a single visibilitychange registration site present exactly once");
    ck(count(js, "mc36Tick(mc36f)},45e3)") === 1 && count(js, "mc36Tick(mc36h)},2e4)") === 1, "forum keeps 45e3 and Hari H keeps 2e4 as the visible interval");
    ck(count(js, POLL_ANCHORS.notif) === 1 && count(js, POLL_ANCHORS.ping) === 1, "notification (12e4) and presence ping (6e4) statements unchanged");
    ck(count(js, STOP_ANCHOR) === 1 && count(js, "clearInterval(mc19S.timer);clearInterval(mc19S.rdT)") === 1 && count(js, "clearInterval(window.__mcXpoll)") >= 2, "mc31Stop still clears notif, ping, forum and Hari H timers");
  });

  await scenario("S02", "forum visible 60 min: initial POST + 80 periodic GET", async (ck) => {
    const W = world(); W.openForum(); await W.run(HOUR);
    ck(W.reqs[0] && W.reqs[0].m === "POST" && W.reqs[0].at === 0 && W.reqs[0].p === "mc19/fread/A", "initial read POST sent at open", W.reqs[0]);
    ck(W.n("forum", "POST") === 1 && W.n("forum", "GET") === 80, "1 POST + 80 GET", { post: W.n("forum", "POST"), get: W.n("forum", "GET") });
    const gets = W.reqs.filter((r) => r.k === "forum" && r.m === "GET").map((r) => r.at);
    ck(gets.every((t, i) => t === (i + 1) * FORUM_MS), "GETs exactly every 45 s", gets.slice(0, 4));
  });

  await scenario("S03", "Hari H visible 60 min: 180 periodic requests every 20 s", async (ck) => {
    const W = world(); W.openHarih(); await W.run(HOUR);
    const at = W.reqs.filter((r) => r.k === "harih").map((r) => r.at);
    ck(at.length === 180 && at.every((t, i) => t === (i + 1) * HARIH_MS), "180 requests at 20 s cadence", at.length);
  });

  await scenario("S04", "forum hidden 60 min: zero periodic GET, initial POST preserved", async (ck) => {
    const W = world(); W.openForum(); W.setVis(false); await W.run(HOUR);
    ck(W.n("forum", "POST") === 1 && W.n("forum", "GET") === 0, "1 POST, 0 GET while hidden", { post: W.n("forum", "POST"), get: W.n("forum", "GET") });
    ck(W.ck.intervals() === 1, "the visible-cadence interval stays armed (local-only tick, no request)", W.ck.intervals());
  });

  await scenario("S05", "Hari H hidden 60 min: zero periodic requests", async (ck) => {
    const W = world(); W.openHarih(); W.setVis(false); await W.run(HOUR);
    ck(W.n("harih") === 0, "0 requests while hidden", W.n("harih"));
  });

  await scenario("S06", "initial forum POST is sent even when the forum is opened in a hidden tab", async (ck) => {
    const W = world(); W.setVis(false); W.openForum(); await W.run(10 * MIN);
    ck(W.n("forum", "POST") === 1 && W.n("forum", "GET") === 0, "POST preserved, no periodic GET", { post: W.n("forum", "POST"), get: W.n("forum", "GET") });
  });

  await scenario("S07", "hidden → visible after missed ticks: exactly one resume refresh, then normal cadence", async (ck) => {
    const W = world(); W.openForum(); W.openHarih(); W.setVis(false); await W.run(10 * MIN + 5e3);
    const t0 = W.ck.now(); W.setVis(true); await S.flush(8);
    ck(W.since(t0 - 1, "forum", "GET") === 1 && W.since(t0 - 1, "harih") === 1, "one resume request per instance immediately", { forum: W.since(t0 - 1, "forum", "GET"), harih: W.since(t0 - 1, "harih") });
    await W.run(t0 + 30 * MIN);
    const fr = W.reqs.filter((r) => r.k === "forum" && r.at >= t0).map((r) => r.at - t0), hr = W.reqs.filter((r) => r.k === "harih" && r.at >= t0).map((r) => r.at - t0);
    ck(fr.slice(1).every((d, i) => i === 0 || d - fr[i] === FORUM_MS) && hr.slice(1).every((d, i) => i === 0 || d - hr[i] === HARIH_MS), "cadence after resume follows the original interval anchor", { forum: fr.slice(0, 4), harih: hr.slice(0, 4) });
    ck(fr.length >= 39 && fr.length <= 41 && hr.length >= 89 && hr.length <= 91, "≈ visible rate over the next 30 min", { forum: fr.length, harih: hr.length });
  });

  await scenario("S08", "no resume refresh when no tick was missed", async (ck) => {
    const W = world(); W.openForum(); W.openHarih(); await W.run(25e3);
    const n0 = W.reqs.length; W.setVis(false); await W.run(35e3); W.setVis(true); await S.flush(8);
    ck(W.reqs.length === n0, "hidden 10 s between ticks → no extra request", { before: n0, after: W.reqs.length });
  });

  await scenario("S09", "repeated visibility toggles create at most one resume refresh", async (ck) => {
    const W = world(); W.openHarih(); W.setVis(false); await W.run(65e3);
    const t0 = W.ck.now(); for (let i = 0; i < 10; i++) { W.setVis(true); W.setVis(false); } W.setVis(true); await S.flush(8);
    ck(W.since(t0 - 1, "harih") === 1, "10 toggles → 1 request", W.since(t0 - 1, "harih"));
    ck(W.listeners.visibilitychange.length === 1, "one page-lifetime visibilitychange listener", W.listeners.visibilitychange.length);
  });

  await scenario("S10", "slow Hari H responses (50 s > 20 s interval): never overlapping", async (ck) => {
    const W = world({ latency: 50e3 }); W.openHarih(); await W.run(HOUR);
    ck(W.maxByKey.harih === 1, "max 1 in-flight Hari H request", W.maxByKey.harih);
    ck(W.n("harih") <= 60 && W.n("harih") >= 55, "≈ one request per completed cycle (ticks skipped while busy)", W.n("harih"));
  });

  await scenario("S11", "slow forum responses (100 s > 45 s interval): never overlapping", async (ck) => {
    const W = world({ latency: 100e3 }); W.openForum(); await W.run(HOUR);
    ck(W.maxByKey.forum <= 2, "periodic GET never overlaps another periodic GET (initial POST may still be in flight once)", W.maxByKey.forum);
    const gets = W.reqs.filter((r) => r.k === "forum" && r.m === "GET").map((r) => r.at);
    ck(gets.every((t, i) => i === 0 || t - gets[i - 1] >= 100e3), "consecutive periodic GETs at least one response time apart", gets.slice(0, 5));
  });

  await scenario("S12", "navigation A → B with a slow A response: stale response rejected, B keeps polling", async (ck) => {
    const W = world({ latency: 15e3 }); W.st.changeX = true;
    const uA = W.openHarih("A"); await W.run(21e3); // A request in flight (sent at 20 s, answers at 35 s)
    uA.attached = false; W.openHarih("B"); const t0 = W.ck.now();
    await W.run(36e3);
    ck(W.renders.filter((r) => r.proj === "A").length === 0, "obsolete project A not re-rendered after navigation", W.renders);
    await W.run(t0 + 10 * MIN);
    // every changed response re-renders via go(), which re-anchors the interval (original behaviour): cycle = 20 s + 15 s latency
    const bAt = W.reqs.filter((r) => r.p === "projects/B").map((r) => r.at), a = W.reqs.filter((r) => r.p === "projects/A" && r.at > t0).length;
    ck(bAt.length >= 16 && W.ck.now() - bAt[bAt.length - 1] <= 35e3 && a === 0, "B polling intact until the end, no further A requests", { b: bAt.length, lastB: bAt[bAt.length - 1], aAfterNav: a });
  });

  await scenario("S13", "repeated renders do not accumulate timers, instances or listeners", async (ck) => {
    const W = world(); W.st.changeX = true; W.openHarih(); await W.run(10 * MIN); // every response changes x → go() re-render
    for (let i = 0; i < 20; i++) W.openForum("A");
    ck(W.renders.length >= 25, "Hari H re-rendered via go() on every changed response", W.renders.length);
    ck(W.ck.intervals() === 2 && Object.keys(W.f.mc36P).sort().join() === "forum,harih", "exactly one forum + one Hari H interval/instance", { intervals: W.ck.intervals(), keys: Object.keys(W.f.mc36P) });
    ck(W.listeners.visibilitychange.length === 1, "exactly one visibilitychange listener", W.listeners.visibilitychange.length);
  });

  await scenario("S14", "leaving the view clears the timer; no request afterwards", async (ck) => {
    const W = world(); const uf = W.openForum(); await W.run(50e3); uf.attached = false; await W.run(HOUR);
    ck(W.n("forum", "GET") === 1 && W.ck.intervals() === 0, "1 GET before leaving, timer cleared", { get: W.n("forum", "GET"), intervals: W.ck.intervals() });
    const W2 = world(); W2.openHarih(); await W2.run(30e3); W2.env.location.hash = "#/proyek/A?tab=tugas"; await W2.run(HOUR);
    ck(W2.n("harih") === 1 && W2.ck.intervals() === 0, "Hari H: tab change clears the timer", { n: W2.n("harih"), intervals: W2.ck.intervals() });
  });

  await scenario("S15", "leaving the view while hidden: no resume refresh for the old view", async (ck) => {
    const W = world(); const u = W.openHarih(); W.setVis(false); await W.run(5 * MIN); u.attached = false; W.setVis(true); await S.flush(8);
    ck(W.n("harih") === 0, "no request for a detached view", W.n("harih"));
  });

  await scenario("S16", "logout (mc31Stop): timers cleared, no resume, in-flight response not rendered", async (ck) => {
    const W = world({ latency: 10e3 }); W.st.changeX = true; W.openForum(); W.openHarih(); await W.run(21e3);
    W.f.mc31Stop(); const t0 = W.ck.now(), r0 = W.renders.length;
    await W.run(t0 + 15e3); W.setVis(false); await W.run(t0 + 5 * MIN); W.setVis(true); await W.run(t0 + 30 * MIN);
    ck(W.ck.intervals() === 0, "no interval left after logout", W.ck.intervals());
    ck(W.reqs.filter((r) => r.at > t0).length === 0, "no request after logout (periodic or resume)", W.reqs.filter((r) => r.at > t0).length);
    ck(W.renders.length === r0, "in-flight Hari H response discarded after logout", { before: r0, after: W.renders.length });
  });

  await scenario("S17", "session expiry (mc31Out) behaves like logout; second call is a no-op", async (ck) => {
    const W = world(); W.openHarih(); await W.run(30e3);
    const first = W.f.mc31Out(), second = W.f.mc31Out(); const t0 = W.ck.now(); await W.run(t0 + 10 * MIN);
    ck(first === true && second === false && W.reqs.filter((r) => r.at > t0).length === 0, "polling stopped once", { first, second });
  });

  await scenario("S18", "subsequent login restores polling; old-session instance stays inert", async (ck) => {
    const W = world(); const old = W.openHarih(); W.setVis(false); await W.run(30e3);
    W.f.mc31Stop(); old.attached = false; W.f.mc31Begin(); W.setVis(true); await S.flush(8);
    ck(W.n("harih") === 0, "no resume refresh for the previous session", W.n("harih"));
    const t0 = W.ck.now(); W.openHarih("A"); await W.run(t0 + 10 * MIN);
    ck(W.since(t0, "harih") === 30, "new session polls at the visible rate (30 in 10 min)", W.since(t0, "harih"));
  });

  await scenario("S19", "modal lifecycle: no Hari H request or render while a modal is open", async (ck) => {
    const W = world(); W.openHarih(); await W.run(20e3);
    W.st.modal = true; await W.run(5 * MIN);
    ck(W.n("harih") === 1, "ticks skipped while modal open", W.n("harih"));
    W.setVis(false); await W.run(6 * MIN); W.setVis(true); await S.flush(8);
    ck(W.n("harih") === 1, "no resume while modal open", W.n("harih"));
    W.st.modal = false; await W.run(6 * MIN + 20e3);
    ck(W.n("harih") === 2, "polling continues after the modal closes", W.n("harih"));
    const W2 = world({ latency: 10e3 }); W2.st.changeX = true; W2.openHarih(); await W2.run(25e3); W2.st.modal = true; await W2.run(31e3);
    ck(W2.renders.length === 0, "response arriving while a modal is open is not rendered", W2.renders.length);
  });

  await scenario("S20", "error recovery: failures reset single-flight, exactly one request per tick, no retry storm", async (ck) => {
    const W = world({ latency: 2e3 }); W.st.fail = true; W.openHarih(); W.openForum(); await W.run(10 * MIN);
    ck(W.n("harih") === 30 && W.n("forum", "GET") <= 14, "failing requests are not retried in between ticks", { harih: W.n("harih"), forumGet: W.n("forum", "GET") });
    W.st.fail = false; const t0 = W.ck.now(); await W.run(t0 + 10 * MIN);
    const n = W.since(t0, "harih"); await W.run(t0 + 10 * MIN + 3e3); // let the request of the boundary tick (t0+10 min) complete
    ck(n === 30 && W.f.mc36P.harih.busy === 0, "recovers to the normal cadence; single-flight flag released", { n, busy: W.f.mc36P.harih.busy });
  });

  await scenario("S21", "minimum spacing: an interval tick right after a resume refresh is skipped", async (ck) => {
    const W = world(); W.openHarih(); W.setVis(false); await W.run(55e3); W.setVis(true); await S.flush(8); // resume at 55 s
    await W.run(61e3); // regular tick at 60 s is 5 s after the resume
    ck(W.n("harih") === 1, "no immediate duplicate at the 60 s tick", W.reqs.map((r) => r.at));
    await W.run(81e3);
    ck(W.n("harih") === 2, "next tick (80 s) requests normally", W.reqs.map((r) => r.at));
  });

  await scenario("S22", "resume while a request is still in flight does not duplicate it", async (ck) => {
    const W = world({ latency: 60e3 }); W.openHarih(); await W.run(20e3); W.setVis(false); await W.run(45e3); W.setVis(true); await S.flush(8);
    ck(W.n("harih") === 1 && W.maxByKey.harih === 1, "single in-flight request kept", { n: W.n("harih"), max: W.maxByKey.harih });
  });

  await scenario("S23", "forum and Hari H instances are independent", async (ck) => {
    const W = world(); W.openForum("A"); W.openHarih("A"); W.setVis(false); await W.run(3 * MIN); W.setVis(true); await S.flush(8);
    ck(W.n("forum", "GET") === 1 && W.n("harih") === 1, "one resume each", { forum: W.n("forum", "GET"), harih: W.n("harih") });
  });

  await scenario("S24", "notification polling unchanged (120 s, visibility-aware)", async (ck) => {
    const v = await simulate(js, "notif", 60, "visible"), h = await simulate(js, "notif", 60, "hidden");
    ck(v.requests === 31 && h.requests === 1 && v.activeTimersAfterDoubleStart === 1, "visible 31 / hidden 1 per 60 min, one timer", { visible: v.requests, hidden: h.requests });
  });

  await scenario("S25", "presence ping unchanged (60 s, visibility-aware)", async (ck) => {
    const v = await simulate(js, "ping", 60, "visible"), h = await simulate(js, "ping", 60, "hidden");
    ck(v.requests === 61 && h.requests === 1 && v.activeTimersAfterDoubleStart === 1, "visible 61 / hidden 1 per 60 min, one timer", { visible: v.requests, hidden: h.requests });
  });
  return results;
}

// ---------------------------------------------------------------- mutation detection (six source mutants of the same app.js)
const MUTANTS = [
  [POLLING_MUTANTS[0], "hidden tab still requests", 'function mc36Tick(p){if(document.visibilityState!=="visible"){p.miss=1;return}', "function mc36Tick(p){"],
  [POLLING_MUTANTS[1], "no single-flight guard", "async function mc36Run(p){if(p.busy||!mc36Ok(p))return;", "async function mc36Run(p){if(!mc36Ok(p))return;"],
  [POLLING_MUTANTS[2], "no post-await validation of the Hari H instance", "if(!mc36Ok(mc36h))return;if(JSON", "if(JSON"],
  [POLLING_MUTANTS[3], "no resume refresh", "p.miss&&mc36Run(p)", "0"],
  [POLLING_MUTANTS[4], "no minimum spacing after a resume", "if(Date.now()-p.last<p.ms/2)return;", ""],
  [POLLING_MUTANTS[5], "no session-generation / halt check", "p.gen===mc31Gen&&!mc31Halt&&", ""],
];
async function mutation(js) {
  const rows = [];
  for (const [id, what, from, to] of MUTANTS) {
    const n = count(js, from);
    if (n !== 1) { rows.push({ id, what, ok: false, error: `mutation anchor occurs ${n}x`, failedScenarios: [] }); continue; }
    let failed;
    try { failed = (await runSuite(js.replace(from, () => to))).filter((r) => !r.ok).map((r) => r.id); } catch (e) { failed = ["(suite could not run: " + e.message.slice(0, 80) + ")"]; }
    rows.push({ id, what, ok: failed.length > 0, failedScenarios: failed });
  }
  return { total: rows.length, killed: rows.filter((r) => r.ok).length, rows };
}

// ---------------------------------------------------------------- run + report
let results;
try { results = await runSuite(APP); } catch (e) { console.error("FAIL  focused polling suite could not run: " + e.message); process.exit(1); }
const mut = await mutation(APP);
const checks = results.flatMap((r) => r.checks), passed = checks.filter((c) => c.ok).length;
for (const r of results) {
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.id} ${r.title}`);
  for (const c of r.checks.filter((c) => !c.ok)) console.log(`        ✗ ${c.label}${c.info ? "  — " + c.info : ""}`);
}
for (const m of mut.rows) console.log(`${m.ok ? "PASS" : "FAIL"}  mutant ${m.id} (${m.what}) ${m.ok ? "detected by " + m.failedScenarios.join(", ") : "NOT detected" + (m.error ? " — " + m.error : "")}`);
const ok = passed === checks.length && results.every((r) => r.ok) && mut.killed === mut.total;
const evidence = {
  suite: POLLING_SUITE, runId: RUN_ID, wallClock: new Date().toISOString(), node: process.version, source: DEV ? "decoded-working-copy" : "artifact",
  artifact: ARTIFACT ? { path: path.relative(ROOT, ARTIFACT).split(path.sep).join("/"), sha256: sha(ART_BYTES), bytes: ART_BYTES.length } : null,
  appJs: { sha256: sha(Buffer.from(APP, "utf8")), bytes: Buffer.byteLength(APP) }, simulated: true, ok,
  summary: { scenarios: results.length, pass: results.filter((r) => r.ok).length, fail: results.filter((r) => !r.ok).length, checks: checks.length, failedChecks: checks.length - passed },
  results: results.map((r) => ({ id: r.id, title: r.title, ok: r.ok, checks: r.checks })), mutation: mut,
};
let file = null;
if (!DEV) {
  // MC36_POLLING_OUT: alternative evidence file (used by the Track A equivalent AE-POLLING-LIFECYCLE so that A4 never
  // touches the A5 evidence); default alat-uji/mcfitur36/work/polling-results.json
  file = process.env.MC36_POLLING_OUT ? path.resolve(process.env.MC36_POLLING_OUT) : path.join(HERE, "work", "polling-results.json");
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(evidence, null, 1));
  const errs = pollingEvidenceErrors(evidence, { runId: RUN_ID, artifactSha256: evidence.artifact.sha256 });
  for (const e of errs) console.log("FAIL  evidence: " + e);
}
console.log(`\nMCFITUR-36 focused polling: ${evidence.summary.pass}/${results.length} scenarios PASS, ${passed}/${checks.length} checks, mutants detected ${mut.killed}/${mut.total} [source: ${SOURCE}; SIMULATED, not browser traffic]${file ? " → " + path.relative(ROOT, file) : " (no evidence written)"}`);
process.exit(ok ? 0 : 1);
