// REC-01 — SPPA write integrity, BACKEND + END-TO-END (POST /api/mc46/sppa, PATCH /api/mc46/sppa/<id>).
// Evidence classes (kept apart in the output):
//   BACKEND  the real request pipeline of the GENERATED artifact dist/worker.js (router, session, authorization,
//            mc46SppaApi, the shared Notion client with its own retry policy) with a mocked Notion API.
//   E2E      the real frontend mc46Form (decoded from the Fn fragment that is inside this artifact) on the minidom, whose
//            fetch is bridged to the same real backend pipeline — still mocked Notion, still not a browser.
//   MUTANT   harness-local copies of the artifact with one REC-01 protection removed; each must be detected.
// Requires: node scripts/build.mjs (dist/worker.js). Uses the MCFITUR-33/34 offline fixtures: no production, no real
// Notion, Google, Zoom, email or push; deterministic clock; timers run immediately. Not real-Notion or browser evidence.
const USAGE = `usage: node alat-uji/rec01/test-sppa-backend.mjs [--json OUT.json]
  --json FILE      write a machine-readable result file
  (the artifact is dist/worker.js, or MC34_DIST; the frontend is decoded from src/legacy/11-asset-Fn-app-js.js)
exit code: 0 = all checks PASS, 1 = at least one FAIL, 2 = usage error / harness error`;
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, scenario, instrument, ROOT } from "../mcfitur34/lib.mjs";
import { S, parseArgs, loadAppJs, reporter } from "./lib.mjs";
import { appEnv } from "./appenv.mjs";

const opts = parseArgs(process.argv.slice(2), USAGE);
if (opts.app) { console.error("--app is not supported here: the frontend must be the one inside the artifact"); process.exit(2); }
let artifact, app, fragmentText;
try {
  artifact = await loadArtifact();
  app = loadAppJs(opts);
  fragmentText = fs.readFileSync(opts.fragment || path.join(ROOT, "src", "legacy", "11-asset-Fn-app-js.js"), "utf8");
} catch (e) { console.error("harness error: " + e.message); process.exit(2); }
const R = reporter("REC-01 SPPA write integrity — backend (built artifact, mocked Notion) + end-to-end");
console.log(`artifact: ${artifact.meta.path}  sha256: ${artifact.meta.sha256}  bytes: ${artifact.meta.bytes}`);
console.log(`frontend: ${app.source}  decoded sha256: ${app.decodedSha256}`);

// ---------------------------------------------------------------- mocked Notion SPPA data source
const SPPA_DS = "43366c05-68f8-81fa-b89b-000bfe352cd3";
const FOREIGN_DS = "42a66c05-68f8-8116-bfb9-000bcb3236b5";
const SRC = ["Dana Internal Komunitas", "Donasi Panitia / Pengurus", "Pendaftaran Peserta", "Sponsorship", "Donasi", "Subsidi Pusat", "Subsidi Jurusan (HMJ)", "Jasa Iklan Produk / Jasa Pihak Eksternal", "Dana Usaha"];
const COST = ["Akomodasi", "Konsumsi", "Acara", "Perlengkapan", "Pembicara", "Sponsorship", "Dana Usaha", "Dana Darurat"];
const SCHEMA = {
  "Nama Program": { type: "title" }, "ID SPPA": { type: "unique_id" }, Tahun: { type: "number" }, "Area Komunitas": { type: "rich_text" },
  "Divisi PIC": { type: "select" }, "Bulan Pelaksanaan": { type: "rich_text" }, Periode: { type: "date" }, Status: { type: "status" },
  "Status Kegiatan": { type: "select" }, "Jenis Kegiatan": { type: "multi_select" }, "Target Peserta": { type: "rich_text" },
  "Jumlah Panitia": { type: "number" }, Level: { type: "select" }, "Lokasi Kegiatan": { type: "rich_text" }, Durasi: { type: "rich_text" },
  "Total Sumber Dana": { type: "formula" }, "Total Biaya": { type: "formula" }, "Link Proposal": { type: "url" }, Keterangan: { type: "rich_text" },
  ...Object.fromEntries(SRC.map((k) => ["Sumber: " + k, { type: "number" }])),
  ...Object.fromEntries(COST.map((k) => ["Biaya: " + k, { type: "number" }])),
};
const txt = (s) => [{ plain_text: s, text: { content: s } }];
const page = (id, o, ds = SPPA_DS) => ({
  object: "page", id, url: "https://notion.example.test/" + id, created_time: "2026-12-01T00:00:00Z", last_edited_time: "2026-12-01T00:00:00Z",
  parent: { type: "data_source_id", data_source_id: ds },
  properties: {
    "Nama Program": { type: "title", title: txt(o.name) }, "ID SPPA": { type: "unique_id", unique_id: { prefix: "SPPA", number: o.n } },
    Tahun: { type: "number", number: 2027 }, "Divisi PIC": { type: "select", select: o.divisi ? { name: o.divisi } : null },
    Status: { type: "status", status: { name: o.status || "Draft" } }, Periode: { type: "date", date: { start: "2027-02-01", end: "2027-03-31" } },
    "Jenis Kegiatan": { type: "multi_select", multi_select: [{ name: "Webinar" }] }, Keterangan: { type: "rich_text", rich_text: txt("uji") },
  },
});
const ID_RUN = "a0000000-0000-4000-8000-000000000001", ID_MEDIA = "a0000000-0000-4000-8000-000000000002", ID_PROG = "a0000000-0000-4000-8000-000000000003", ID_FOREIGN = "b0000000-0000-4000-8000-000000000009";
const PAGES = {
  [ID_RUN]: page(ID_RUN, { n: 1, name: "MC - Ramadhan Series", divisi: "Divisi Program", status: "Berjalan" }),
  [ID_MEDIA]: page(ID_MEDIA, { n: 2, name: "Draft Media", divisi: "Divisi Media", status: "Draft" }),
  [ID_PROG]: page(ID_PROG, { n: 3, name: "Draft Program", divisi: "Divisi Program", status: "Revisi" }),
  [ID_FOREIGN]: page(ID_FOREIGN, { n: 9, name: "Bukan SPPA" }, FOREIGN_DS),
};
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const nerr = (status, code) => J({ object: "error", status, code, message: "offline mock " + code }, status);
// Notion answers per attempt. Codes: OK, REJ400 (validation_error), R429 (rate_limited), C409 (conflict_error), E500,
// G502 (HTML gateway), NET (transport failure), BAD200 (unreadable 200), BAD400 (unreadable 400), BAD429 (unreadable 429),
// W429 (429 JSON error with a code other than rate_limited), N401 (Notion integration unauthorized), BADROW (page whose
// properties cannot be mapped). Codes ending in "A" APPLY the write upstream first and then lose the answer:
// NETA (applied, transport failure), E500A (applied, 500). stub.applied counts writes that took effect upstream.
const APPLIES = new Set(["OK", "NETA", "E500A", "BAD200", "BADROW"]);
const FAULT = {
  NETA: () => { throw new TypeError("fetch failed after the write was applied (offline mock)"); },
  E500A: () => nerr(500, "internal_server_error"),
  BAD429: () => new Response("<html>slow down</html>", { status: 429, headers: { "content-type": "text/html" } }),
  W429: () => nerr(429, "service_unavailable"),
  N401: () => nerr(401, "unauthorized"),
  BADROW: () => J({ object: "page", id: "c0000000-0000-4000-8000-000000000001", url: "", properties: { "Nama Program": null } }),
  REJ400: () => nerr(400, "validation_error"), R429: () => nerr(429, "rate_limited"), C409: () => nerr(409, "conflict_error"),
  E500: () => nerr(500, "internal_server_error"), G502: () => new Response("<html>bad gateway</html>", { status: 502, headers: { "content-type": "text/html" } }),
  NET: () => { throw new TypeError("fetch failed (offline mock transport failure)"); },
  BAD200: () => new Response("<html>ok?</html>", { status: 200, headers: { "content-type": "text/html" } }),
  BAD400: () => new Response("not json", { status: 400 }),
};
const stub = { log: [], n: {}, plan: {}, applied: {} };
const reply = (kind, ok) => {
  stub.log.push(kind); const i = (stub.n[kind] = (stub.n[kind] || 0) + 1);
  const q = stub.plan[kind], code = q ? q[Math.min(i - 1, q.length - 1)] : "OK";
  if (APPLIES.has(code)) stub.applied[kind] = (stub.applied[kind] || 0) + 1;
  return code === "OK" ? ok() : FAULT[code]();
};
const applied = (k) => stub.applied[k] || 0;
const norm = (s) => String(s).replace(/-/g, "");
const base = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String((input && input.url) || input)), p = url.pathname, method = (init.method || "GET").toUpperCase();
  if (url.host === "api.notion.com") {
    const body = init.body ? JSON.parse(init.body) : null;
    if (p === `/v1/data_sources/${SPPA_DS}/query`) return reply("query", () => J({ object: "list", results: Object.values(PAGES).filter((x) => norm(x.parent.data_source_id) === norm(SPPA_DS)), has_more: false, next_cursor: null }));
    if (method === "GET" && p === `/v1/data_sources/${SPPA_DS}`) return reply("schema", () => J({ object: "data_source", id: SPPA_DS, properties: SCHEMA }));
    if (method === "POST" && p === "/v1/pages" && norm(body?.parent?.data_source_id) === norm(SPPA_DS))
      return reply("create", () => J({ object: "page", id: "c0000000-0000-4000-8000-000000000001", url: "", parent: body.parent, properties: { "Nama Program": { type: "title", title: txt(body.properties["Nama Program"]?.title?.[0]?.text?.content || "") } } }));
    const m = p.match(/^\/v1\/pages\/([0-9a-f-]+)$/);
    if (m && PAGES[m[1]]) {
      if (method === "GET") return reply("page", () => J(PAGES[m[1]]));
      if (method === "PATCH") return reply("update", () => J(PAGES[m[1]]));
    }
    if (method === "PATCH" && /^\/v1\/blocks\/[0-9a-f-]+\/children$/.test(p)) return reply("append", () => J({ object: "list", results: [] }));
  }
  return base(input, init);
};

const koor = F.user(6, "Koordinator", "Koordinator"), picMedia = F.user(3, "PIC", "Media"), staff = F.user(1, "Staff", "Media"), vol = F.user(2);
const people = [koor, picMedia, staff, vol];
const WRITES = new Set(["create", "update", "append"]);
const writes = () => stub.log.filter((k) => WRITES.has(k));
const seq = (...a) => JSON.stringify(writes()) === JSON.stringify(a);
const rep = (k, n) => Array(n).fill(k);
const api = async (sc, who, method, p, body) => sc.call(method, "/api/mc46/" + p, { cookie: who ? await sc.as(who) : undefined, body });
const NEW = { name: "Program Uji", year: 2027, jenis: ["Webinar"], sumber: { Sponsorship: 100000 }, biaya: { Pembicara: 50000 }, sections: [{ title: "Latar Belakang", text: "isi uji" }] };
const EDIT = { name: "Draft Media 2", sections: [{ title: "Tambahan", text: "isi" }] };
const shape = (r) => `status=${r.status} ok=${!!r.json?.ok} partial=${!!r.json?.partial} unknown=${!!r.json?.unknown} outcome=${r.json?.outcome || "-"} sections=${r.json?.sections || "-"} writes=${writes().join(",") || "none"}`;

// one isolated scenario on a given module; plan = Notion answers per write kind
async function run(mod, plan, body) {
  stub.log = []; stub.n = {}; stub.plan = plan || {}; stub.applied = {};
  return scenario("rec01-sppa", people, {}, body, { mod });
}

// ---------------------------------------------------------------- backend cases
const unknownOf = (r, stage) => r.json?.unknown === true && r.json?.outcome === "unknown" && r.json?.stage === stage && !r.json?.partial && !r.json?.ok && typeof r.json?.error === "string";
const partialOf = (r, sections) => r.json?.partial === true && r.json?.outcome === "partial" && r.json?.sections === sections && (sections === "unknown") === (r.json?.unknown === true) && !r.json?.ok;
const rejected = (r) => !r.json?.ok && !r.json?.partial && !r.json?.unknown && typeof r.json?.error === "string";
const B = [];
const add = (id, label, plan, act, test) => B.push({ id, label, plan, act, test });
add("B1", "POST success: one createPage, existing {ok, program} response", null, (sc) => api(sc, koor, "POST", "sppa", NEW), (r) => r.status === 200 && r.json?.ok === true && r.json.program?.id && seq("create"));
add("B2", "PATCH success with sections: read → updatePage → appendChildren (in order), existing response", null, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT),
  (r) => r.status === 200 && r.json?.ok === true && seq("update", "append") && stub.log.indexOf("page") < stub.log.indexOf("update"));
add("B2b", "PATCH success without sections: updatePage only", null, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, { name: "Tanpa isi" }), (r) => r.status === 200 && r.json?.ok === true && seq("update"));
add("B3", "POST validation failure (400): no Notion write, explicit failure", null, (sc) => api(sc, koor, "POST", "sppa", { ...NEW, jenis: ["Konser"] }), (r) => r.status === 400 && rejected(r) && seq());
add("B3b", "PATCH validation failure (400): no Notion write", null, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, { level: "Galaksi" }), (r) => r.status === 400 && rejected(r) && seq());
add("B4", "POST createPage rejected by Notion (400 validation_error): explicit failure, 1 attempt", { create: ["REJ400"] }, (sc) => api(sc, koor, "POST", "sppa", NEW), (r) => r.status === 400 && rejected(r) && seq("create"));
add("B4b", "POST createPage confirmed rate limit (429 rate_limited every attempt): explicit failure after 4 attempts (bounded retry only after confirmed rejections), nothing applied", { create: ["R429"] }, (sc) => api(sc, koor, "POST", "sppa", NEW), (r) => r.status === 429 && rejected(r) && seq(...rep("create", 4)) && applied("create") === 0);
// REC-01 SPPA write policy: an attempt with unknown effect is never repeated (before: 3 attempts for E500 / G502 / NET)
for (const [code, status, attempts] of [["E500", 500, 1], ["G502", 502, 1], ["NET", 503, 1], ["BAD200", 502, 1], ["C409", 409, 1], ["BAD400", 400, 1], ["BAD429", 429, 1], ["W429", 429, 1]])
  add("B5-" + code, `POST createPage ${code}: unknown outcome (stage create), never 'failed' or success; exactly ${attempts} attempt (no retry of an ambiguous write)`,
    { create: [code] }, (sc) => api(sc, koor, "POST", "sppa", NEW), (r) => r.status === status && unknownOf(r, "create") && seq(...rep("create", attempts)));
add("B6", "PATCH updatePage rejected (400): explicit failure, no append", { update: ["REJ400"] }, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT), (r) => r.status === 400 && rejected(r) && seq("update"));
for (const [code, status, attempts] of [["E500", 500, 1], ["NET", 503, 1], ["BAD200", 502, 1]])
  add("B7-" + code, `PATCH updatePage ${code}: unknown outcome (stage update), append NOT attempted`, { update: [code] }, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT),
    (r) => r.status === status && unknownOf(r, "update") && seq(...rep("update", attempts)));
add("B8", "PATCH update OK + append rejected (400): partial, sections 'failed', no unknown marker", { append: ["REJ400"] }, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT), (r) => r.status === 400 && partialOf(r, "failed") && seq("update", "append"));
add("B8b", "PATCH update OK + append rate-limited (429): partial, sections 'failed'", { append: ["R429"] }, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT), (r) => r.status === 429 && partialOf(r, "failed") && seq("update", ...rep("append", 4)));
for (const [code, status, attempts] of [["E500", 500, 1], ["NET", 503, 1], ["BAD200", 502, 1], ["C409", 409, 1]])
  add("B9-" + code, `PATCH update OK + append ${code}: partial with unknown section outcome (never success, never 'no write')`, { append: [code] }, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT),
    (r) => r.status === status && partialOf(r, "unknown") && seq("update", ...rep("append", attempts)));
add("B10", "partial outcome invalidates the SPPA list cache (next GET reads Notion again; no extra write)", { append: ["REJ400"] },
  async (sc) => { await api(sc, koor, "GET", "sppa"); const r = await api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT); await api(sc, koor, "GET", "sppa"); return r; },
  (r) => partialOf(r, "failed") && stub.log.filter((k) => k === "query").length === 2 && seq("update", "append"));
// REC-01 release-blocker fix: attempt sequences (first write may APPLY upstream before its answer is lost)
const C_ = (sc) => api(sc, koor, "POST", "sppa", NEW), P_ = (sc) => api(sc, koor, "PATCH", "sppa/" + ID_MEDIA, EDIT);
add("R1", "create [NETA, OK] (applied, answer lost): 1 attempt, unknown — no duplicate draft, never success", { create: ["NETA", "OK"] }, C_, (r) => r.status === 503 && unknownOf(r, "create") && seq("create") && applied("create") === 1);
add("R2", "create [E500A, OK] (applied, 500): 1 attempt, unknown — no duplicate", { create: ["E500A", "OK"] }, C_, (r) => r.status === 500 && unknownOf(r, "create") && seq("create") && applied("create") === 1);
add("R3", "create [NET, REJ400]: 1 attempt, unknown — a later rejection can never erase the uncertainty", { create: ["NET", "REJ400"] }, C_, (r) => unknownOf(r, "create") && seq("create"));
add("R4", "create [NET, R429]: 1 attempt, unknown", { create: ["NET", "R429"] }, C_, (r) => unknownOf(r, "create") && seq("create"));
add("R5", "create [R429, OK]: confirmed rate-limit rejection retried once → success, exactly 1 applied", { create: ["R429", "OK"] }, C_, (r) => r.status === 200 && r.json?.ok === true && seq("create", "create") && applied("create") === 1);
add("R6", "create [R429, NET]: retry after confirmed 429, second attempt ambiguous → unknown, no third attempt", { create: ["R429", "NET"] }, C_, (r) => r.status === 503 && unknownOf(r, "create") && seq("create", "create"));
add("R7", "create [BAD429, OK]: unreadable 429 is not a confirmed rejection → no retry, unknown", { create: ["BAD429", "OK"] }, C_, (r) => r.status === 429 && unknownOf(r, "create") && seq("create"));
add("R7b", "create [W429, OK]: 429 JSON without code rate_limited → no retry, unknown", { create: ["W429", "OK"] }, C_, (r) => r.status === 429 && unknownOf(r, "create") && seq("create"));
add("R8", "append [NETA, OK]: update + 1 append (applied, answer lost) → partial + unknown, no duplicate sections", { append: ["NETA", "OK"] }, P_, (r) => r.status === 503 && partialOf(r, "unknown") && seq("update", "append") && applied("append") === 1);
add("R9", "append [E500A, OK]: partial + unknown, 1 append", { append: ["E500A", "OK"] }, P_, (r) => r.status === 500 && partialOf(r, "unknown") && seq("update", "append") && applied("append") === 1);
add("R10", "update [NETA, OK]: 1 update (applied, answer lost) → unknown (stage update), append not attempted", { update: ["NETA", "OK"] }, P_, (r) => r.status === 503 && unknownOf(r, "update") && seq("update") && applied("update") === 1);
add("R11", "create: confirmed Notion integration 401 → HTTP 503 (not 401), generic message, explicit failure, nothing applied", { create: ["N401"] }, C_,
  (r) => r.status === 503 && rejected(r) && /Integrasi Notion/.test(r.json.error) && !/offline mock|unauthorized/.test(r.json.error) && seq("create") && applied("create") === 0);
add("R12", "GET list: Notion integration 401 on the query → HTTP 503 (not 401)", { query: ["N401"] }, (sc) => api(sc, koor, "GET", "sppa"), (r) => r.status === 503 && /Integrasi Notion/.test(r.json?.error || ""));
add("R13", "append: Notion 401 after a confirmed update → partial (sections failed), HTTP 503, never 401", { append: ["N401"] }, P_, (r) => r.status === 503 && partialOf(r, "failed") && seq("update", "append"));
add("R14", "create applied but the success answer cannot be mapped (L3) → 'saved' hold (partial, stage response), never a failure that invites a resend", { create: ["BADROW"] }, C_,
  (r) => r.status === 502 && r.json?.partial === true && r.json?.stage === "response" && !r.json?.ok && seq("create") && applied("create") === 1);
// authorization and session (unchanged rules)
add("B11", "Volunteer POST → 403, no write", null, (sc) => api(sc, vol, "POST", "sppa", NEW), (r) => r.status === 403 && seq());
add("B12", "genuine application 401: no session POST → 401 (session contract unchanged), no write", null, (sc) => api(sc, null, "POST", "sppa", NEW), (r) => r.status === 401 && seq());
add("B13", "Staff POST → 403, no write", null, (sc) => api(sc, staff, "POST", "sppa", NEW), (r) => r.status === 403 && seq());
add("B14", "PIC PATCH of another division's draft → 403, no write", null, (sc) => api(sc, picMedia, "PATCH", "sppa/" + ID_PROG, EDIT), (r) => r.status === 403 && seq());
add("B15", "PATCH of a non-editable (Berjalan) program → 403, no write", null, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_RUN, EDIT), (r) => r.status === 403 && seq());
add("B16", "PATCH of a page from another database → 404, no write", null, (sc) => api(sc, koor, "PATCH", "sppa/" + ID_FOREIGN, EDIT), (r) => r.status === 404 && seq());

async function backend(mod, ids) {
  const out = {};
  for (const c of B.filter((x) => !ids || ids.includes(x.id))) {
    let res = null;
    const s = await run(mod, c.plan, async (sc, ck) => { res = await c.act(sc); ck(c.test(res), c.label, shape(res)); return shape(res); });
    out[c.id] = { ok: s.ok, info: s.observed || s.checks.filter((x) => !x.ok).map((x) => x.label + " " + x.info).join(" | ").slice(0, 300) };
  }
  return out;
}

// ---------------------------------------------------------------- end-to-end: real mc46Form → real backend
const D = { sumberCols: ["Sponsorship", "Donasi"], biayaCols: ["Pembicara"], jenis: ["Webinar"], divisions: ["Divisi Media"] };
const ROW = { id: ID_MEDIA, name: "Draft Media", year: 2027, periode: { start: "2027-02-01", end: "2027-03-31" }, sumber: { Sponsorship: 100000 }, biaya: { Pembicara: 50000 }, jenis: ["Webinar"], divisi: "Divisi Media" };
const SAVED = "Sudah tersimpan — jangan kirim ulang", CHECK = "Periksa dulu sebelum mengirim ulang";
async function e2eForm(sc, { edit = false } = {}) {
  const cookie = await sc.as(koor);
  const bridge = async (url, init = {}) => {
    const r = await sc.call(init.method || "GET", String(url), { cookie, body: init.body ? JSON.parse(init.body) : undefined });
    return new Response(r.text, { status: r.status, headers: { "content-type": r.headers.get("content-type") || "text/plain" } });
  };
  let refresh = 0;
  const me = { me: { letter: "K", user: { email: koor.email, name: koor.name } }, cache: new Map(), prefs: { pins: [] } };
  const sb = appEnv(app.js, bridge, { extra: { $: me, mc46Sppa: async () => { refresh++; } }, fns: ["mc46Form"] });
  sb.fn.mc46Form(D, edit ? ROW : null);
  const fm = sb.$q("#mc46f");
  if (!fm) throw new Error("mc46Form did not render #mc46f");
  fm.name.value = edit ? "Draft Media 2" : "Program Uji";
  fm.pstart.value = "2027-02"; fm.pend.value = "2027-03";
  fm.querySelector("[data-mc46s]").value = "Isi latar belakang uji";
  const btn = fm.querySelector("button.btn-primary"), toasts = () => sb.toastsNow();
  return {
    btn, me: () => me.me, refresh: () => refresh, modalOpen: () => !!sb.$q(".modal-bg"),
    submit: async () => { await fm.dispatch("submit"); await S.flush(); },
    toast: (s) => toasts().some((t) => t.text.includes(s)),
    persistent: (s) => { sb.elapse(); return toasts().some((t) => t.text.includes(s) && t.text.includes("✕")); },
  };
}
const E = [];
const addE = (id, label, plan, edit, test) => E.push({ id, label, plan, edit, test });
addE("E1", "POST success end-to-end: 1 createPage, success toast, modal closed, list refreshed", null, false,
  async (t) => { await t.submit(); return { ok: seq("create") && t.toast("Draft proposal tersimpan ✓") && !t.modalOpen() && t.refresh() === 1, info: `writes=${writes()} modalOpen=${t.modalOpen()}` }; });
addE("E1b", "PATCH success end-to-end: update + append, success toast, modal closed", null, true,
  async (t) => { await t.submit(); return { ok: seq("update", "append") && t.toast("Perubahan tersimpan ✓") && !t.modalOpen() && t.refresh() === 1, info: `writes=${writes()}` }; });
const heldE = (label, note) => async (t) => {
  await t.submit(); const w0 = writes().length, locked = t.btn.disabled === true, text = t.btn.textContent, p = t.persistent(note);
  await t.submit();
  return { ok: locked && text === label && p && writes().length === w0 && t.modalOpen() && t.refresh() === 0, info: `locked=${locked} label=${JSON.stringify(text)} persistentNote=${p} writes=${writes()} (after user resubmit)` };
};
addE("E2", "PATCH partial (append rejected) end-to-end: locked 'Sudah tersimpan', persistent note, resubmit sends nothing", { append: ["REJ400"] }, true, heldE(SAVED, "Data program sudah tersimpan"));
addE("E3", "PATCH partial (append transport failure) end-to-end: locked, persistent note, resubmit sends nothing", { append: ["NET"] }, true, heldE(SAVED, "belum bisa dipastikan"));
addE("E4", "POST createPage 5xx end-to-end: locked 'Periksa dulu', persistent note, resubmit sends nothing", { create: ["E500"] }, false, heldE(CHECK, "belum bisa dipastikan"));
addE("E5", "POST createPage unreadable 200 end-to-end: not shown as success, locked", { create: ["BAD200"] }, false, heldE(CHECK, "belum bisa dipastikan"));
addE("E6", "POST createPage 409 end-to-end (backend unknown marker on a non-500 status): locked", { create: ["C409"] }, false, heldE(CHECK, "belum bisa dipastikan"));
addE("E7", "POST createPage rejected (400) end-to-end: unlocked, error toast, intentional manual retry sends one more create", { create: ["REJ400", "OK"] }, false,
  async (t) => { await t.submit(); const unlocked = t.btn.disabled === false, toast = t.toast("offline mock validation_error") /* mc46NotionError forwards the Notion error message */; await t.submit();
    return { ok: unlocked && toast && seq("create", "create") && t.toast("Draft proposal tersimpan ✓"), info: `unlocked=${unlocked} errorToast=${toast} writes=${writes()}` }; });
addE("E8", "create [NETA, OK] end-to-end (applied, answer lost): locked 'Periksa dulu', resubmit sends nothing, exactly 1 draft upstream", { create: ["NETA", "OK"] }, false,
  async (t) => { const h = await heldE(CHECK, "belum bisa dipastikan")(t); return { ok: h.ok && applied("create") === 1 && seq("create"), info: h.info + ` applied=${applied("create")}` }; });
addE("E9", "create Notion integration 401 end-to-end: NOT logged out, error toast, button unlocked (nothing written)", { create: ["N401", "OK"] }, false,
  async (t) => { await t.submit(); const still = !!t.me(), unlocked = t.btn.disabled === false, toast = t.toast("Integrasi Notion"), noSession = !t.toast("Sesi berakhir");
    return { ok: still && unlocked && toast && noSession && seq("create"), info: `sessionKept=${still} unlocked=${unlocked} toast=${toast} sessionEndedToast=${!noSession}` }; });
addE("E10", "create [R429, OK] end-to-end: confirmed rate limit retried by the server once, success shown once", { create: ["R429", "OK"] }, false,
  async (t) => { await t.submit(); return { ok: t.toast("Draft proposal tersimpan ✓") && !t.modalOpen() && seq("create", "create") && applied("create") === 1, info: `writes=${writes()}` }; });

// ---------------------------------------------------------------- shared client, other callers (INSTRUMENTED copy: exact artifact + one export line)
// Calls the real Notion client Dt() of the artifact WITHOUT a policy, exactly like every non-SPPA caller does.
const CL = [];
const addC = (id, label, plan, act, test) => CL.push({ id, label, plan, act, test });
const tryRun = async (f) => { try { return { v: await f() }; } catch (e) { return { e }; } };
addC("C1", "default createPage [NET, OK]: unchanged bounded retry (2 attempts, success) for non-SPPA callers", { create: ["NET", "OK"] }, (c) => c.createPage(SPPA_DS, {}), (x) => !x.e && x.v?.object === "page" && seq("create", "create"));
addC("C2", "default createPage [E500, E500, OK]: unchanged (3 attempts, success)", { create: ["E500", "E500", "OK"] }, (c) => c.createPage(SPPA_DS, {}), (x) => !x.e && seq("create", "create", "create"));
addC("C3", "default createPage [BAD429, OK]: unchanged 429 retry regardless of body (2 attempts)", { create: ["BAD429", "OK"] }, (c) => c.createPage(SPPA_DS, {}), (x) => !x.e && seq("create", "create"));
addC("C4", "default updatePage [NET, OK] and appendChildren [E500, OK]: unchanged retries", { update: ["NET", "OK"], append: ["E500", "OK"] },
  async (c) => { await c.updatePage(ID_MEDIA, {}); return c.appendChildren(ID_MEDIA, []); }, (x) => !x.e && seq("update", "update", "append", "append"));
addC("C5", "read retries unchanged: query [NET, OK] → 2 queries; getPage [E500, OK] → 2 reads", { query: ["NET", "OK"], page: ["E500", "OK"] },
  async (c) => { await c.query(SPPA_DS); return c.getPage(ID_MEDIA); }, (x) => !x.e && stub.log.filter((k) => k === "query").length === 2 && stub.log.filter((k) => k === "page").length === 2);
addC("C6", "policy given explicitly: createPage [NET, OK] with { retryAmbiguousWrites: false } → 1 attempt, error", { create: ["NET", "OK"] },
  (c) => c.createPage(SPPA_DS, {}, undefined, { retryAmbiguousWrites: false }), (x) => !!x.e && seq("create"));
async function clientSuite(cmod, ids) {
  const out = {};
  const dt = cmod.__mc34Dt;
  for (const c of CL.filter((x) => !ids || ids.includes(x.id))) {
    const s = await run(cmod, c.plan, async (sc, ck) => { const x = await tryRun(() => c.act(dt({ NOTION_TOKEN: "offline-notion-token" }))); const info = `error=${x.e ? x.e.status || x.e.message : "-"} log=${stub.log.join(",")}`; ck(c.test(x), c.label, info); return info; });
    out[c.id] = { ok: s.ok, info: s.observed || s.checks.filter((x) => !x.ok).map((x) => x.label + " " + x.info).join(" | ").slice(0, 300) };
  }
  return out;
}
const DT_ANCHOR = { Dt: "function Dt(a) {" };
async function importText(name, text, withClient) {
  const file = path.join(TMP, name + ".mjs");
  fs.writeFileSync(file, withClient ? instrument(Buffer.from(text, "utf8"), ["Dt"], DT_ANCHOR).buffer : text);
  return import(pathToFileURL(file).href);
}

async function e2e(mod, ids) {
  const out = {};
  for (const c of E.filter((x) => !ids || ids.includes(x.id))) {
    let res = null;
    const s = await run(mod, c.plan, async (sc, ck) => { const t = await e2eForm(sc, { edit: c.edit }); res = await c.test(t); ck(res.ok, c.label, res.info); return res.info; });
    out[c.id] = { ok: s.ok, info: s.observed || s.checks.filter((x) => !x.ok).map((x) => x.label + " " + x.info).join(" | ").slice(0, 300) };
  }
  return out;
}

// ---------------------------------------------------------------- backend mutants (harness-local temp copies)
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "rec01-sppa-"));
process.on("exit", () => { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch {} });
const MUT = [
  { id: "BM1", what: "backend partial marker missing", from: '      partial: !0,\n      outcome: "partial",', to: '      outcome: "partial",', b: ["B8", "B9-E500", "B9-NET"], e: ["E2", "E3"] },
  { id: "BM2", what: "success reported after an incomplete PATCH (append failure ignored)", from: "          return mc46WritePartial(err, !mc46WriteRejected(err));", to: "          return V({ ok: !0, program: mc46Row(updated) });", b: ["B8", "B9-E500", "B9-NET"], e: ["E2", "E3"] },
  { id: "BM3", what: "malformed createPage success accepted", from: '      if (!mc46IsPage(page)) return mc46WriteUnknown(null, "create");\n', to: "", b: ["B5-BAD200"], e: ["E5"] },
  { id: "BM4", what: "Notion 5xx classified as a confirmed rejection", from: "err.status >= 400 && err.status < 500 && err.status !== 409", to: "err.status >= 400 && err.status < 600 && err.status !== 409", b: ["B5-E500", "B5-G502", "B7-E500"], e: [] },
  { id: "MT1", what: "safe write policy missing at the SPPA createPage call", from: "createPage(MC46_SPPA_DS, props, blocks, MC46_WRITE_POLICY)", to: "createPage(MC46_SPPA_DS, props, blocks)", b: ["R1", "R2", "R3"], e: ["E8"] },
  { id: "MT2", what: "safe write policy missing at the SPPA updatePage call", from: "updatePage(id, props, MC46_WRITE_POLICY)", to: "updatePage(id, props)", b: ["R10", "B7-NET"], e: [] },
  { id: "MT3", what: "safe write policy missing at the SPPA appendChildren call", from: "appendChildren(id, blocks, MC46_WRITE_POLICY)", to: "appendChildren(id, blocks)", b: ["R8", "R9", "B9-NET"], e: [] },
  { id: "MT4", what: "policy lost in the recursive 429 retry", from: "Math.min(w, 3) * 1e3)), i(s, u, o, r + 1, p));", to: "Math.min(w, 3) * 1e3)), i(s, u, o, r + 1));", b: ["R6"], e: [] }, // C1: single shared 429 delay
  { id: "MT5a", what: "ambiguous 429 (wrong code) retried as a confirmed rejection (client)", from: ' && l.code === "rate_limited")) {', to: ")) {", b: ["R7b"], e: [] }, // C1 anchor
  { id: "MT5b", what: "ambiguous 429 classified as a confirmed rejection (SPPA classification)", from: '(err.status !== 429 || err.body.code === "rate_limited")', to: "!0", b: ["B5-W429", "R7b"], e: [] },
  { id: "MT6", what: "unrelated callers adopt the SPPA policy (default becomes no-retry)", from: "return !!p && p.retryAmbiguousWrites === !1;", to: "return !p || p.retryAmbiguousWrites === !1;", b: [], e: [], c: ["C1", "C2", "C4"] },
  { id: "MT7", what: "upstream Notion 401 forwarded as HTTP 401 (application logout)", from: "  if (err?.status === 401)\n    return V(", to: "  if (!1)\n    return V(", b: ["R11", "R12"], e: ["E9"] },
];

try {
  const text = artifact.bytes.toString("utf8");
  R.section("Identity");
  R.ok(text.includes(fragmentText.trim()), "I1", "the frontend under test is the Fn fragment contained in this artifact (E2E consistency)");
  R.ok(["function mc46WriteRejected(", "function mc46WritePartial(", "function mc46WriteUnknown(", "function mc46WriteSaved(", "function noRetryAmbiguous("].every((s) => text.split(s).length === 2), "I2", "REC-01 outcome helpers present exactly once in the artifact");

  R.section("BACKEND — real request pipeline of the built artifact, mocked Notion");
  const b = await backend(artifact.mod);
  for (const c of B) R.ok(b[c.id].ok, c.id, c.label, b[c.id].info);

  R.section("E2E — real mc46Form → real backend pipeline (mocked Notion; not a browser)");
  const e = await e2e(artifact.mod);
  for (const c of E) R.ok(e[c.id].ok, c.id, c.label, e[c.id].info);

  R.section("INSTRUMENTED — real shared Notion client of this artifact, called like non-SPPA callers (no policy)");
  const cmod = await importText("client", text, true);
  const cl = await clientSuite(cmod);
  for (const c of CL) R.ok(cl[c.id].ok, c.id, c.label, cl[c.id].info);

  R.section("MUTANT — harness-local artifact copies with one protection removed; each must be detected");
  for (const m of MUT) {
    if (text.split(m.from).length !== 2) { R.ok(false, m.id, `${m.what}: mutation applied exactly once`, "anchor missing or ambiguous"); continue; }
    const mod = await importText(m.id, text.replace(m.from, () => m.to), !!m.c);
    const rb = await backend(mod, m.b), re = await e2e(mod, m.e), rc = m.c ? await clientSuite(mod, m.c) : {};
    const caught = [...Object.entries(rb), ...Object.entries(re), ...Object.entries(rc)].filter(([, v]) => !v.ok).map(([k]) => k);
    R.ok(caught.length > 0, m.id, `${m.what} → detected by ${[...m.b, ...m.e, ...(m.c || [])].join("/")}`, `failing under mutant: ${caught.join(",") || "none"}`);
  }
} catch (e) {
  R.ok(false, "HARNESS", "harness error (anchor drift or sandbox failure)", (e.stack || String(e)).split("\n").slice(0, 3).join(" | "));
}
R.finish({ suite: "REC-01-sppa-backend", evidence: { backend: "built-artifact+mocked-notion", e2e: "real-frontend+real-backend+mocked-notion", client: "instrumented-artifact-copy+mocked-notion" }, artifactSha256: artifact.meta.sha256, frontendDecodedSha256: app.decodedSha256 }, opts.json);
