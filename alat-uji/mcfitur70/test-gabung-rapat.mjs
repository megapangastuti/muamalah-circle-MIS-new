// MCFITUR-70 — invited people can join a meeting from Beranda and Rapat & Agenda [MC-A03]; people who are not invited
// never receive the link. Real Worker handler with offline mocks (no production, Notion, Google, Zoom or e-mail).
// Run after node scripts/build.mjs: node alat-uji/mcfitur70/test-gabung-rapat.mjs
import fs from "node:fs";
import vm from "node:vm";
import { F, loadArtifact, scenario, warmup, GOOGLE } from "../mcfitur34/lib.mjs";
import { DEFAULT_FRAGMENT, parseFragment } from "../../scripts/asset-fn.mjs";

const { mod } = await loadArtifact();
await warmup(mod);
const K = F.user(6, "Koordinator", "Koordinator"), P = F.user(1, "PIC", "Media"), S = F.user(2, "Staff", "Media"), S2 = F.user(5, "Staff", "Program"),
  V = F.user(3), B = F.user(8, "Pembina", "Pembina"), X = F.user(4, "Staff", "Media"), XV = F.user(9), XB = F.user(10, "Pembina", "Pembina"), XP = F.user(11, "PIC", "Program"),
  N = { ...F.user(12, "Staff", "Media"), notionEmail: "notion12@example.test" }, G = { ...F.user(13), email: "uji.gmail13@gmail.com" };
const people = [K, P, S, S2, V, B, X, XV, XB, XP, N, G];
const LINK = "https://zoom.us/j/123456789?pwd=x";
let events = [];
const J = (o) => new Response(JSON.stringify(o), { status: 200, headers: { "content-type": "application/json" } });
const base = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const u = new URL(String(input?.url || input)), m = (init.method || "GET").toUpperCase();
  if (/^\/calendar\/v3\/calendars\/[^/]+\/events$/.test(u.pathname)) {
    if (m === "GET") return J({ items: events });
    const e = { ...JSON.parse(init.body), id: "ev" + (events.length + 1), htmlLink: "https://calendar.example.test/e" };
    events.push(e);
    return J(e);
  }
  if (u.host === "api.zoom.us" && m === "POST") return J({ id: 123456789, join_url: LINK, password: "rahasia", start_url: "s" });
  const r = await base(input, init);
  if (u.host !== "api.notion.com" || !u.pathname.includes(F.ACCESS_DS) || m !== "POST") return r;
  const j = await r.json();
  for (const row of j.results || []) { const p = people.find((q) => q.email === row.properties?.Email?.email); if (p?.notionEmail) row.properties["Email Notion"] = { type: "email", email: p.notionEmail }; }
  return J(j);
};
let bad = 0;
const say = (ok, label, info = "") => { console.log((ok ? "PASS " : "FAIL ") + label + (ok || !info ? "" : " — " + info)); ok || bad++; };
async function run(id, guests, tamper, can, cannot) {
  events = [];
  const r = await scenario(id, people, { ...GOOGLE }, async (sc, ck) => {
    Object.assign(sc.env, { ZOOM_ACCOUNT_ID: "a", ZOOM_CLIENT_ID: "b", ZOOM_CLIENT_SECRET: "c" });
    const c = await sc.call("POST", "/api/meetings", { cookie: await sc.as(P), body: { title: "Rapat uji", date: new Date(Date.now() + 864e5).toISOString().slice(0, 10), time: "19:40", platform: "zoom", attendees: guests, invitees: guests.map((email) => ({ name: "x", email })), notulensi: false } });
    ck(c.status === 200 && events.length === 1, "meeting created", c.status);
    tamper(events[0]);
    for (const [who, ok] of [...can.map((u) => [u, 1]), ...cannot.map((u) => [u, 0])]) for (const path of ["calendar", "agenda?division=all"]) {
      const q = await sc.call("GET", "/api/" + path, { cookie: await sc.as(who) }), e = q.json?.events?.[0], raw = JSON.stringify(q.json || {});
      const label = `${who.level} ${who.email.slice(0, 10)} ${path.split("?")[0]}`;
      if (ok) ck(e?.link === LINK, label + " gets the link", raw.slice(0, 200));
      else ck(e?.restricted === true && !e.link && !/zoom\.us|rahasia/.test(raw), label + " gets no link and no passcode", raw.slice(0, 200));
    }
  }, { mod });
  for (const c of r.checks) say(c.ok, id + ": " + c.label, c.info);
}
const same = () => {};
await run("exact address", [S, S2, V, B].map((u) => u.email), same, [K, P, S, S2, V, B], [X, XV, XB, XP]);
await run("Notion address", [N.notionEmail], same, [K, P, N], [X, XV]);
await run("Gmail spelling", ["UjiGmail13+rapat@googlemail.com"], same, [K, P, G], [X, XV]);
await run("Google returns another address", [S, V].map((u) => u.email), (e) => { e.attendees[0].email = "alias@example.test"; }, [K, P, S, V], [X, XV]);
await run("guest removed in Google Calendar", [S, V].map((u) => u.email), (e) => { e.attendees = [{ email: V.email }]; }, [K, P, V], [S, X]);

// ---------- pages ----------
const parsed = parseFragment(fs.readFileSync(DEFAULT_FRAGMENT)), app = Buffer.from(parsed.decoded ?? parsed.text ?? parsed.source).toString("utf8");
const cut = (a, b) => { const i = app.indexOf(a), j = app.indexOf(b, i); if (i < 0 || j < 0) throw new Error("not found: " + a); return app.slice(i, j); };
const body = { innerHTML: "" }, esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cx = vm.createContext({ r: esc, k: esc, Z: String, c: () => null, mr: () => {}, Date, $t: "Jan,Feb,Mar,Apr,Mei,Jun,Jul,Agu,Sep,Okt,Nov,Des".split(",") });
vm.runInContext([cut("function Ns(a)", "async function Rs()"), cut("function oe(a)", "window.__evTick31"), 'function bd(){return"<span>Campuran</span>"}', cut("function mc70Card(a)", "function xl(a,e)")].join("\n"), cx);
const at = (h) => new Date(Date.now() + h * 36e5).toISOString();
const ev = [{ id: "b", title: "Kedua <b>", start: at(30), end: at(31), link: "", restricted: true, htmlLink: "#", divisionName: "Media" }, { id: "a", title: "Pertama", start: at(5), end: at(6), link: LINK, htmlLink: "#", divisionName: "Umum" }, { id: "z", title: "Lewat", start: at(-5), end: at(-4), htmlLink: "#" }];
cx.mc70List(body, ev);
const h = body.innerHTML, card = (id) => h.slice(h.indexOf(`data-ev="${id}"`)).split('<div data-ev=')[0];
say(h.startsWith('<div class="ag-strip">') && (h.match(/class="event /g) || []).length === 2, "Daftar: Beranda cards in one row, finished meetings left out", h.slice(0, 200));
say(h.indexOf("Pertama") < h.indexOf("Kedua"), "Daftar: nearest first");
say(card("a").includes(">Gabung</a>") && !card("a").includes("Link khusus"), "Daftar: Gabung on the card for an invited person");
say(!card("b").includes(">Gabung</a>") && card("b").includes("Link khusus peserta yang diundang"), "Daftar: explanation for a person who is not invited");
say((h.match(/<button type="button" title="Lihat detail"/g) || []).length === 2 && h.includes("Kedua &lt;b&gt;") && h.includes("Umum"), "Daftar: title opens the detail; division shown; text escaped");
say(app.includes('else if(i==="list")mc70List(l,p);') && app.includes('id="mc70ag" class="ag-strip"') && app.includes('Wa(c("#mc70ag"),25)'), "Volunteer page also lists the community meetings");
console.log(bad ? `${bad} FAILED` : "ALL PASS");
process.exit(bad ? 1 : 0);
