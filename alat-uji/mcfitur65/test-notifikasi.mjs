// MCFITUR-65 — content assignment: someone unticked and ticked again in the same form is notified again; text of the
// "Mati" e-mail option; removed notifications (bell check-out reminder after check-in, unreachable kajian duty reminder).
// usage: node scripts/build.mjs && node alat-uji/mcfitur65/test-notifikasi.mjs [--mutants]
// Offline: Notion mock, in-memory KV, synthetic people. The form code is the real code cut out of the decoded Fn.
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, tmpDir } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), TEXT = artifact.bytes.toString("utf8");
const APP = zlib.gunzipSync(Buffer.from(/Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(TEXT)[1].replace(/["\s,]/g, ""), "base64")).toString("utf8");
const DS = { access: "42a66c05-68f8-81bb-9ace-000b18e88535", content: "dbc66c05-68f8-829d-b1a6-8728a27584d4" }, ROW = "59000000-0000-4000-8000-000000000001";
const norm = (s) => String(s || "").replace(/-/g, "").toLowerCase();
const who = (n, level, divisi) => ({ email: `mc65.${n}@example.test`, name: `Pengguna Uji ${n}`, level, divisi, notionId: `bbbbbbbb-0000-4000-8000-${String(n).padStart(12, "0")}`, rowId: `10000000-0000-4000-8000-${String(n).padStart(12, "0")}` });
const KO = who(1, "Koordinator", "Koordinator"), A = who(2, "Staff", "Media"), B = who(3, "Staff", "Media"), PEOPLE = [KO, A, B];
const rt = (s) => [{ type: "text", plain_text: s, text: { content: s } }];
const person = (p) => ({ object: "user", id: p.notionId, type: "person", name: p.name, person: { email: p.email } });

let current, writes;
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String(input?.url || input)), p = url.pathname, method = init.method || "GET";
  if (url.host !== "api.notion.com") throw new TypeError("network disabled");
  if (p.endsWith("/query")) return J({ results: p.includes(DS.access) ? PEOPLE.map((q) => ({ object: "page", id: q.rowId, properties: {
    Nama: { type: "title", title: rt(q.name) }, Email: { type: "email", email: q.email }, "Akun Notion": { type: "people", people: [person(q)] },
    Level: { type: "select", select: { name: q.level } }, Divisi: { type: "select", select: { name: q.divisi } }, Aktif: { type: "checkbox", checkbox: true } } })) : [], has_more: false });
  if (norm(p.split("/")[3]) === norm(ROW)) {
    if (method === "PATCH") { writes++; current = JSON.parse(init.body).properties.Assignee.people.map((q) => PEOPLE.find((z) => z.notionId === q.id)); }
    return J({ object: "page", id: ROW, parent: { data_source_id: DS.content }, properties: { Judul: { type: "title", title: rt("Konten uji") }, Assignee: { type: "people", people: current.map(person) } } });
  }
  return J({ object: "error", status: 404, code: "object_not_found", message: "mock" }, 404);
};

// the real picker and save helper, with a minimal stand-in for the form elements they touch
async function form(app, assigned, act) {
  const from = app.indexOf("function mc59Pick("), to = app.indexOf("/* panel detail", from), sent = [], els = {};
  const el = (k) => (els[k] ||= { innerHTML: "", textContent: "", value: "", dataset: {}, insertAdjacentHTML() {}, appendChild() {}, after() {} });
  let boxes = [];
  const ctx = vm.createContext({
    Set, document: { createElement: () => el("box") }, mc59Can: () => true, c: (s) => (s.startsWith("[data-field") ? null : el(s)),
    M: (s, L) => (boxes = [...L.innerHTML.matchAll(/data-em="([^"]+)"( checked)?/g)].map((m) => ({ dataset: { em: m[1] }, checked: !!m[2] }))),
    k: String, r: String, N: norm, y() {},
    T: async (p, o) => (p === "konten/kandidat" ? { members: [A, B].map(({ name, email, level, divisi }) => ({ name, email, level, divisi })) } : (sent.push(o.body), { notified: 0 })),
  });
  vm.runInContext(app.slice(from, to) + "\nthis.P=mc59Pick;this.S=mc59After;", ctx);
  const f = {}, row = { id: ROW, props: { Assignee: assigned.map((p) => ({ id: p.notionId, name: p.name, email: p.email })) } };
  ctx.P(f, row);
  await new Promise((r) => setImmediate(r));
  const tick = (p, on) => { const b = boxes.find((x) => x.dataset.em === p.email); b.checked = on; b.onchange(); };
  act({ tick, none: () => els["[data-none]"].onclick(), all: () => els["[data-all]"].onclick() });
  await ctx.S(f, { row }, row);
  return sent;
}

let iso = 0;
async function run(text, app, load) {
  const out = [], ck = (id, ok, info = "") => out.push({ id, ok: !!ok, info: String(info) });
  const mod = await load(++iso), kv = F.createKV({}), env = F.newEnv(kv), cookie = await F.sessionCookie({ email: KO.email, name: KO.name, level: KO.level, divisi: KO.divisi, divKey: "koordinator" });
  const bell = (p) => JSON.parse(kv.store.get("notif:" + p.email) || "[]").length;
  const post = (body) => F.call(mod, env, "POST", `/api/konten/${ROW}/assign`, { cookie, body });
  const save = async (act) => { const s = await form(app, current, act); let r = null; for (const b of s) r = await post(JSON.parse(JSON.stringify(b))); return { n: s.length, r }; };
  current = []; writes = 0;
  let x = await save(({ tick }) => tick(A, true));
  ck("first assignment notifies once", x.n === 1 && x.r.status === 200 && bell(A) === 1, `${x.r?.status} bell=${bell(A)}`);
  x = await save(({ tick }) => { tick(A, false); tick(A, true); });
  ck("untick + tick again in one form notifies again", x.n === 1 && x.r.status === 200 && x.r.json.notified === 1 && bell(A) === 2 && current.length === 1, `requests=${x.n} bell=${bell(A)}`);
  x = await save(({ none, all }) => { none(); all(); });
  ck("'Kosongkan' then 'Pilih semua' notifies re-ticked and new people", x.n === 1 && bell(A) === 3 && bell(B) === 1, `${bell(A)}/${bell(B)}`);
  x = await save(() => {});
  ck("saving without touching the assignment sends nothing", x.n === 0 && bell(A) === 3 && bell(B) === 1, x.n);
  x = await save(({ tick }) => { tick(B, false); });
  ck("removing B notifies nobody", x.r.status === 200 && bell(A) === 3 && bell(B) === 1 && current.length === 1, `${bell(A)}/${bell(B)}`);
  x = await save(({ tick }) => { tick(B, true); });
  ck("remove saved, then assigned again in a new form: notified", x.r.status === 200 && bell(B) === 2 && bell(A) === 3, `${bell(A)}/${bell(B)}`);
  const base = current.map((p) => p.notionId);
  let r = await post({ emails: [A.email], base, again: [B.email] });
  ck("'again' for someone outside the selection notifies nobody", r.status === 200 && r.json.notified === 0 && bell(B) === 2, `${r.status} ${bell(B)}`);
  r = await post({ emails: [A.email], base: [A.notionId] });
  ck("older form without 'again' still works, no repeat", r.status === 200 && bell(A) === 3, `${r.status} ${bell(A)}`);
  ck("'Mati' text matches the behaviour", app.includes("Semua email notifikasi dari website berhenti, termasuk penugasan, pengajuan, dan undangan rapat.") && !app.includes("undangan rapat tetap terkirim"));
  ck("bell check-out reminder removed, on-screen message kept", !text.includes("Jangan lupa check-out\"") && app.includes("Jangan lupa check-out maksimal pukul"));
  ck("kajian duty reminder removed from the daily e-mail", !text.includes("Piket ${_}"));
  ck("what's-new v65 and version label", app.includes('{v:"65",') && Number(/version: "MCFITUR-(\d+)"/.exec(text)?.[1]) >= 65);
  return out;
}

const load = (n) => artifact.reload("mc65-" + n);
const { lines: _q, value } = await (async () => { let value; const q = await F.quiet(async () => { value = await run(TEXT, APP, load); }); return { lines: q.lines, value }; })();
let bad = 0;
for (const c of value) { bad += !c.ok; console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.id}${c.ok ? "" : " — " + c.info}`); }
if (process.argv.includes("--mutants")) {
  const M = [
    ["server ignores again", "|| again.has(p.em)", "", null],
    ["form skips re-ticked people", null, "if(now.join(\",\")===st.init&&!again.length)return;", "if(now.join(\",\")===st.init)return;"],
    ["form forgets unticked people", null, "st.sel.delete(em)&&st.out.add(em)", "st.sel.delete(em)"],
  ];
  for (const [name, sv, a, b] of M) {
    const src = sv ? TEXT : APP, find = sv || a, n = src.split(find).length - 1;
    let text = TEXT, app = APP, ld = load;
    if (sv) { text = TEXT.replace(sv, () => ""); const p = path.join(tmpDir(), "worker-mut-mc65.mjs"); fs.writeFileSync(p, text); ld = (i) => import(pathToFileURL(p).href + "?iso=" + i); } else app = APP.replace(a, () => b);
    let res = []; await F.quiet(async () => { res = await run(text, app, ld); });
    const hit = n === 1 && res.some((c) => !c.ok && c.id.startsWith("untick + tick again"));
    bad += !hit; console.log(`${hit ? "PASS" : "FAIL"}  mutant detected: ${name}${n === 1 ? "" : " (anchor " + n + ")"}`);
  }
}
console.log(bad ? `\n${bad} FAIL` : "\nsemua PASS");
process.exit(bad ? 1 : 0);
