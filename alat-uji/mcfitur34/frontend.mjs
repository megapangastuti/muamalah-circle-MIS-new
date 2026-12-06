// MCFITUR-34 — frontend helpers (test tool only): decode app.js (asset Fn) from the generated artifact and run the
// ORIGINAL polling functions in the existing MCFITUR-31 sandbox (alat-uji/mcfitur31/fnsandbox.mjs, unchanged) with
// virtual timers. Same method as MCFITUR-33 (measure-quota.mjs). Results are SIMULATED, not browser traffic.
import zlib from "node:zlib";
import * as S from "../mcfitur31/fnsandbox.mjs";

export function decodeAppJs(bytes) {
  const lines = bytes.toString("utf8").split("\n");
  const st = lines.indexOf("  Fn = [");
  if (st < 0 || lines.indexOf("  Fn = [", st + 1) >= 0) throw new Error("asset anchor '  Fn = [' missing or ambiguous");
  const parts = [];
  for (let k = st + 1; !/^\s*\]\.join\(""\)[,;]$/.test(lines[k]); k++) {
    if (k >= lines.length) throw new Error("asset Fn terminator not found");
    parts.push(JSON.parse(lines[k].trim().replace(/,$/, "")));
  }
  return zlib.gunzipSync(Buffer.from(parts.join(""), "base64")).toString("utf8");
}
export const count = (js, s) => js.split(s).length - 1;

// Static anchors (exact text of the polling statements in app.js). Each must occur exactly once.
export const POLL_ANCHORS = {
  notif: 'setInterval(()=>document.visibilityState==="visible"&&we(),12e4)',
  ping: "mc19S.timer=setInterval(mc19Ping,6e4)",
  forum: 'mc19S.rdT=setInterval(()=>{if(!document.body.contains(u)||!c("#pjc",u))return clearInterval(mc19S.rdT);mc19Reads(u,t,a,!1)},45e3)',
  harih: 'window.__mcXpoll=setInterval(async()=>{if(!document.body.contains(u)||!/tab=harih/.test(location.hash)){clearInterval(window.__mcXpoll);return}if(c(".modal-bg"))return;',
};
export const STOP_ANCHOR = "mc31Halt=!0;mc31Gen++;Da.clear();clearInterval($.notifTimer)";

function virtualTimers() {
  let now = 0, id = 0;
  const iv = new Map();
  return {
    now: () => now, count: () => iv.size,
    setInterval: (fn, ms) => (iv.set(++id, { fn, ms, next: now + ms }), id),
    clearInterval: (i) => { iv.delete(i); },
    async runUntil(T) {
      for (;;) {
        let best = null;
        for (const [k, v] of iv) if (!best || v.next < best[1].next) best = [k, v];
        if (!best || best[1].next > T) break;
        now = best[1].next; best[1].next += best[1].ms;
        await best[1].fn(); await S.flush(5);
      }
      now = T;
    },
  };
}
function snippet(js, start, end) {
  const a = js.indexOf(start);
  if (a < 0 || js.indexOf(start, a + 1) >= 0) throw new Error("anchor not unique: " + start.slice(0, 40));
  const b = js.indexOf(end, a);
  return js.slice(a, b + end.length);
}

// Simulates one polling mechanism for `minutes` with the tab visible / hidden; then calls start() a second time to check
// duplicate-timer protection (requests after that point are not counted).
export async function simulate(js, mech, minutes, visibility) {
  const t = virtualTimers(), reqs = [];
  const doc = { visibilityState: "visible", hidden: false, body: { contains: () => true }, addEventListener: (ty, fn) => { if (ty === "visibilitychange") doc.vis = fn; }, querySelector: () => null, createElement: (x) => S.makeEl(x) };
  const sb = S.makeEnv({
    document: doc, setInterval: t.setInterval, clearInterval: t.clearInterval, clearTimeout() {},
    T: async (p, o = {}) => { reqs.push({ at: t.now(), p: String(p).replace(/\?.*$/, ""), m: o.method || "GET" }); return { read: {}, unread: 0, x: {} }; },
    c: (sel) => (sel === ".modal-bg" ? null : S.makeEl("auto")),
    location: { hash: "#/proyek/pj?tab=harih", search: "", origin: "https://dash.example.test", href: "" },
    mc31Halt: false, mc31Gen: 1, mc19S: { timer: null, busy: 0, ping: null, last: 0, vis: 0 },
    window: { addEventListener() {}, removeEventListener() {} },
  });
  const setVis = (v) => { doc.visibilityState = v ? "visible" : "hidden"; doc.hidden = !v; if (doc.vis) doc.vis(); };
  let start;
  if (mech === "notif") {
    const f = S.bind(sb, [S.extractFn(js, "we"), S.extractFn(js, "mc31NotifStart")], ["we", "mc31NotifStart"]);
    start = async () => { await f.we(); f.mc31NotifStart(); };
  } else if (mech === "ping") {
    const f = S.bind(sb, [S.extractFn(js, "mc19Ping"), S.extractFn(js, "mc19Start")], ["mc19Start"]);
    start = async () => { f.mc19Start(); await S.flush(5); };
  } else if (mech === "forum") {
    const body = snippet(js, "mc19Reads(u,t,a,!0);clearInterval(mc19S.rdT);mc19S.rdT=setInterval(", ",45e3)");
    const f = S.bind(sb, [S.extractFn(js, "mc19Reads"), `function __forumStart(u,t,a){${body}}`], ["__forumStart"]);
    start = async () => { f.__forumStart(S.makeEl("div"), { chat: [], members: [] }, "pj"); await S.flush(5); };
  } else if (mech === "harih") {
    const body = snippet(js, "clearInterval(window.__mcXpoll);window.__mcXpoll=setInterval(", "},2e4)");
    const f = S.bind(sb, [`function __harihStart(u,t,a,go){${body}}`], ["__harihStart"]);
    start = async () => { f.__harihStart(S.makeEl("div"), { x: {} }, "pj", () => {}); };
  } else throw new Error("unknown mechanism " + mech);
  await start();
  if (visibility === "hidden") setVis(false);
  await t.runUntil(minutes * 60e3);
  const counted = reqs.length;
  await start();
  return { mechanism: mech, minutes, visibility, requests: counted, activeTimersAfterDoubleStart: t.count() };
}
