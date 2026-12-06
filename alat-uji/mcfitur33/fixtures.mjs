// MCFITUR-33 — offline measurement fixtures (test tool only, never shipped).
// Deterministic clock, counting mocks for Cloudflare KV and the Cache API, and a network router that mocks Notion,
// Google, Zoom and Web Push and REJECTS every other host. Synthetic users only (@example.test). No real credentials.
// Node.js built-in modules only. Nothing here modifies the Worker artifact: it only controls the objects the Worker
// receives (env, ctx, globalThis.fetch/caches/Date/Math.random/crypto.randomUUID/setTimeout).
import crypto from "node:crypto";

export const ORIGIN = "https://dash.example.test";
export const ACCESS_DS = "42a66c05-68f8-81bb-9ace-000b18e88535"; // access-list data source id (02-config-constants.js, Pe)
const RealDate = Date;
const realSetTimeout = globalThis.setTimeout;
export const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
export const tag = (s) => sha(String(s)).slice(0, 10); // pseudonymous key id for reports (no identifiers in output)

// ---------------------------------------------------------------- deterministic runtime
export const clock = { now: RealDate.parse("2026-12-07T02:00:00Z"), timers: [] };
let rnd = 1;
export function installRuntime() {
  class FakeDate extends RealDate {
    constructor(...a) { a.length ? super(...a) : super(clock.now); }
    static now() { return clock.now; }
  }
  globalThis.Date = FakeDate;
  Math.random = () => ((rnd = (rnd * 1103515245 + 12345) % 2147483648) / 2147483648);
  let uu = 0;
  globalThis.crypto.randomUUID = () => {
    const h = (++uu).toString(16).padStart(12, "0");
    return `00000000-0000-4000-8000-${h}`;
  };
  // Retry/backoff delays inside the Worker run immediately; requested delays are recorded (retry evidence).
  globalThis.setTimeout = (fn, ms, ...a) => { clock.timers.push(ms || 0); return realSetTimeout(fn, 0, ...a); };
}
export function resetRuntime(startIso) {
  clock.now = RealDate.parse(startIso);
  clock.timers = [];
  rnd = 1;
  globalThis.__mcGConn = null; // Worker's global "Google connected" memo (5 min); reset so scenarios are independent
}
export const advance = (ms) => { clock.now += ms; };
export const realSleep = (ms) => new Promise((r) => realSetTimeout(r, ms));

// ---------------------------------------------------------------- counters
const OPS = ["get", "getWithMetadata", "put", "delete", "list"];
export const keyCat = (k) => {
  const s = String(k);
  const i = s.indexOf(":");
  return i < 0 ? s : s.slice(0, i) + ":*";
};

// Mock KV namespace. Counts every call made to the RAW binding (what Cloudflare would see). The Worker wraps this
// object with its own isolate cache (Ui); calls answered by that cache never reach this mock.
// faults: { get(key, ordinal) => bool, put(key, ordinal) => bool, delete(...), list(...) } — true = throw (quota).
// hooks:  { beforeGet(key), afterGet(key), beforePut(key, value) } — async, for deterministic interleaving.
export function createKV(seed = {}, { faults = {}, hooks = {} } = {}) {
  const store = new Map(Object.entries(seed).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  const s = {
    ops: Object.fromEntries(OPS.map((o) => [o, { attempt: 0, ok: 0, fail: 0 }])),
    cat: {}, keyGets: new Map(), keyPuts: new Map(), bytesPut: 0, bytesGet: 0, putSizes: {}, log: [],
  };
  const seq = Object.fromEntries(OPS.map((o) => [o, 0]));
  const bump = (op, k, ok, bytes = 0) => {
    const c = (s.cat[keyCat(k)] ||= { get: 0, getWithMetadata: 0, put: 0, delete: 0, list: 0, fail: 0, bytesPut: 0, maxPut: 0 });
    s.ops[op].attempt++;
    ok ? (s.ops[op].ok++, c[op]++) : (s.ops[op].fail++, c.fail++);
    if (op === "put" && ok) { c.bytesPut += bytes; c.maxPut = Math.max(c.maxPut, bytes); s.bytesPut += bytes; }
    s.log.push({ op, cat: keyCat(k), key: tag(k), ok });
  };
  const fail = (op, k) => {
    const n = ++seq[op];
    return faults[op] ? faults[op](k, n) : false;
  };
  const quota = (op) => Object.assign(new Error(`KV ${op}() limit exceeded for the day (mock)`), { mockQuota: true });
  const kv = {
    store, stats: s,
    async get(k, t) {
      if (hooks.beforeGet) await hooks.beforeGet(k);
      if (fail("get", k)) { bump("get", k, false); throw quota("get"); }
      const v = store.has(k) ? store.get(k) : null;
      bump("get", k, true);
      s.keyGets.set(k, (s.keyGets.get(k) || 0) + 1);
      if (v) s.bytesGet += Buffer.byteLength(v);
      if (hooks.afterGet) await hooks.afterGet(k);
      const ty = typeof t === "string" ? t : t?.type;
      return v !== null && ty === "json" ? JSON.parse(v) : v;
    },
    async getWithMetadata(k, t) {
      if (fail("getWithMetadata", k)) { bump("getWithMetadata", k, false); throw quota("get"); }
      bump("getWithMetadata", k, true);
      const v = store.has(k) ? store.get(k) : null;
      const ty = typeof t === "string" ? t : t?.type;
      return { value: v !== null && ty === "json" ? JSON.parse(v) : v, metadata: null };
    },
    async put(k, v, o) {
      if (hooks.beforePut) await hooks.beforePut(k, v);
      if (fail("put", k)) { bump("put", k, false); throw quota("put"); }
      const str = typeof v === "string" ? v : String(v);
      store.set(k, str);
      const bytes = Buffer.byteLength(str) + Buffer.byteLength(String(k));
      bump("put", k, true, bytes);
      s.keyPuts.set(k, (s.keyPuts.get(k) || 0) + 1);
      (s.putSizes[keyCat(k)] ||= []).push(bytes);
      void o;
    },
    async delete(k) {
      if (fail("delete", k)) { bump("delete", k, false); throw quota("delete"); }
      store.delete(k);
      bump("delete", k, true);
    },
    async list(o = {}) {
      if (fail("list", o.prefix || "")) { bump("list", o.prefix || "", false); throw quota("list"); }
      bump("list", o.prefix || "(all)", true);
      return { keys: [...store.keys()].filter((n) => !o.prefix || n.startsWith(o.prefix)).map((name) => ({ name })), list_complete: true };
    },
    json(k) { return store.has(k) ? JSON.parse(store.get(k)) : null; },
  };
  return kv;
}

export function createCaches() {
  const m = new Map();
  const st = { match: 0, hit: 0, put: 0, delete: 0 };
  const key = (r) => (typeof r === "string" ? r : r.url);
  return {
    st,
    default: {
      async match(r) { st.match++; const v = m.get(key(r)); if (v) st.hit++; return v ? new Response(v.body, { headers: v.headers }) : undefined; },
      async put(r, res) { st.put++; m.set(key(r), { body: await res.text(), headers: Object.fromEntries(res.headers) }); },
      async delete(r) { st.delete++; return m.delete(key(r)); },
    },
  };
}

// ---------------------------------------------------------------- synthetic people
// Notion access-list row for a synthetic user (same property set as the existing MCFITUR-31/32 suites).
export const user = (i, level = "Volunteer", divisi = "Volunteer") => ({
  email: `relawan${String(i).padStart(3, "0")}@example.test`, name: `Relawan Uji ${i}`, level, divisi,
});
export const KOOR = { email: "koordinator1@example.test", name: "Koordinator Uji", level: "Koordinator", divisi: "Koordinator" };
const notionRow = (u, i) => ({
  object: "page", id: `10000000-0000-4000-8000-${String(i).padStart(12, "0")}`, url: "", created_time: "2026-01-01T00:00:00Z", last_edited_time: "2026-01-01T00:00:00Z",
  properties: {
    Nama: { type: "title", title: [{ plain_text: u.name }] },
    Email: { type: "email", email: u.email },
    Level: { type: "select", select: { name: u.level } },
    Divisi: { type: "select", select: { name: u.divisi } },
    Aktif: { type: "checkbox", checkbox: true },
    "Peran Khusus": { type: "multi_select", multi_select: [] },
    WhatsApp: { type: "phone_number", phone_number: "081200000000" },
  },
});
// Generic data-source schema so createPage/getDataSource paths work offline.
const SCHEMA = {
  Nama: { type: "title" }, Aktivitas: { type: "title" }, Jenis: { type: "select", select: { options: [] } }, Menu: { type: "select", select: { options: [] } },
  Oleh: { type: "rich_text" }, Email: { type: "email" }, Level: { type: "select", select: { options: [] } }, Divisi: { type: "select", select: { options: [] } },
  Data: { type: "url" }, Detail: { type: "rich_text" }, Tanggal: { type: "date" }, Status: { type: "select", select: { options: [] } },
};

// ---------------------------------------------------------------- network router
// Counts by service and category. Every request to an unknown host increments net.unexpected and throws, even if the
// Worker later catches the exception — the harness asserts net.unexpected stays empty.
export function createNet() {
  const net = {
    people: [KOOR], login: null, notionFault: null, pushStatus: () => 201, gmailFail: false,
    n: {}, unexpected: [], notionRetries: 0, notionPages: 0, gmailMessages: 0,
  };
  const inc = (k, by = 1) => { net.n[k] = (net.n[k] || 0) + by; };
  const J = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", ...h } });
  net.fetch = async (input, init = {}) => {
    const url = new URL(String((input && input.url) || input));
    const method = (init.method || (input && input.method) || "GET").toUpperCase();
    const host = url.host, p = url.pathname;
    if (host === "api.notion.com") {
      const cat = method + " " + p.replace(/^\/v1/, "").replace(/[0-9a-f-]{32,36}/gi, ":id");
      inc("notion");
      inc("notion " + cat);
      if (net.notionFault) {
        const f = net.notionFault(cat, net.n.notion);
        if (f) { if (f.retry) net.notionRetries++; return J({ object: "error", status: f.status, code: "mock", message: "offline mock fault" }, f.status, f.headers || {}); }
      }
      if (method === "POST" && /\/data_sources\/[^/]+\/query$/.test(p)) {
        const ds = p.split("/")[3];
        if (ds.replace(/-/g, "") === ACCESS_DS.replace(/-/g, "")) {
          const body = JSON.parse(init.body || "{}");
          const size = Math.min(100, body.page_size || 100), start = Number(body.start_cursor || 0);
          const rows = net.people.map(notionRow), page = rows.slice(start, start + size);
          if (start) net.notionPages++;
          const more = start + size < rows.length;
          return J({ object: "list", results: page, has_more: more, next_cursor: more ? String(start + size) : null });
        }
        return J({ object: "list", results: [], has_more: false, next_cursor: null });
      }
      if (method === "GET" && /^\/v1\/data_sources\/[^/]+$/.test(p)) return J({ object: "data_source", id: p.split("/")[3], properties: SCHEMA });
      if (method === "POST" && p === "/v1/pages") return J({ object: "page", id: crypto.randomUUID(), properties: {} });
      if (/^\/v1\/pages\//.test(p)) return J({ object: "page", id: p.split("/")[3], properties: {} });
      if (/^\/v1\/blocks\//.test(p)) return J({ object: "list", results: [], has_more: false, next_cursor: null });
      if (/^\/v1\/users/.test(p)) return J({ object: "list", results: [], has_more: false, next_cursor: null });
      return J({ object: "error", status: 404, code: "object_not_found", message: "offline mock" }, 404);
    }
    if (host === "oauth2.googleapis.com" && p === "/token") {
      const grant = new URLSearchParams(String(init.body || "")).get("grant_type");
      inc("google token " + grant);
      return J({ access_token: "offline-google-access", expires_in: 3600, token_type: "Bearer", ...(grant === "authorization_code" ? { id_token: "x" } : {}) });
    }
    if (host === "openidconnect.googleapis.com") {
      inc("google userinfo");
      const u = net.login || KOOR;
      return J({ email: u.email, email_verified: true, name: u.name, picture: "https://lh3.example.test/a.png" });
    }
    if ((host === "www.googleapis.com" && p.startsWith("/batch/gmail")) ) {
      const body = String(init.body || "");
      const parts = [...body.matchAll(/Content-ID: <m(\d+)>/g)].map((m) => Number(m[1]));
      inc("google gmail batch");
      inc("gmail messages", parts.length);
      net.gmailMessages += parts.length;
      if (net.gmailFail) return new Response("fail", { status: 500 });
      const b = "batch_mock";
      const txt = parts.map((i) => `--${b}\r\nContent-Type: application/http\r\nContent-ID: <response-m${i}>\r\n\r\nHTTP/1.1 200 OK\r\nContent-Type: application/json\r\n\r\n{"id":"m${i}"}\r\n`).join("") + `--${b}--`;
      return new Response(txt, { status: 200, headers: { "content-type": "multipart/mixed; boundary=" + b } });
    }
    if (host === "gmail.googleapis.com") {
      inc("google gmail send");
      inc("gmail messages");
      net.gmailMessages++;
      return net.gmailFail ? J({ error: { message: "mock" } }, 500) : J({ id: "m1" });
    }
    if (host === "www.googleapis.com") {
      const svc = p.startsWith("/calendar") ? "calendar" : p.startsWith("/drive") || p.startsWith("/upload") ? "drive" : "other";
      inc("google " + svc);
      return J({ kind: "mock", items: [], files: [] });
    }
    if (host === "zoom.us" && p.startsWith("/oauth")) { inc("zoom token"); return J({ access_token: "offline-zoom", expires_in: 3600 }); }
    if (host === "api.zoom.us") { inc("zoom api"); return J({}); }
    if (host === "push.example.test") { inc("push send"); return new Response(null, { status: net.pushStatus(p) }); }
    net.unexpected.push(host);
    throw new TypeError("network disabled in offline measurement (unexpected host)");
  };
  return net;
}

// ---------------------------------------------------------------- sessions and requests
const b64url = (buf) => Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const SECRET = "offline-measurement-secret-0123456789";
export async function sessionCookie(u) {
  const body = b64url(Buffer.from(JSON.stringify({ ...u, exp: Date.now() + 12 * 3600e3 })));
  const key = await crypto.webcrypto.subtle.importKey("raw", new TextEncoder().encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return "mc_session=" + body + "." + b64url(await crypto.webcrypto.subtle.sign("HMAC", key, new TextEncoder().encode(body)));
}
export const newEnv = (kv) => ({
  MC_KV: kv, SESSION_SECRET: SECRET, NOTION_TOKEN: "offline-notion-token", PUBLIC_URL: ORIGIN,
  GOOGLE_CLIENT_ID: "offline-client-id", GOOGLE_CLIENT_SECRET: "offline-client-secret",
});

// Calls the real fetch handler; awaits every waitUntil promise before returning; records background rejections.
export async function call(mod, env, method, p, { cookie, body, headers = {}, counters } = {}) {
  const pending = [];
  const ctx = { waitUntil: (x) => pending.push(Promise.resolve(x)), passThroughOnException() {} };
  const h = { "CF-Connecting-IP": "203.0.113.7", ...headers };
  if (cookie) h.Cookie = cookie;
  if (method !== "GET" && String(p).startsWith("/api/")) h["X-MC"] = "1";
  if (body !== undefined) h["Content-Type"] = "application/json";
  if (counters) counters.fetch++;
  const res = await mod.default.fetch(new Request(ORIGIN + p, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body), redirect: "manual" }), env, ctx);
  const settled = await Promise.allSettled(pending);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, headers: res.headers, text, json, waitUntil: pending.length, bgRejected: settled.filter((s) => s.status === "rejected").length };
}
export async function scheduled(mod, env, cron, counters) {
  const pending = [];
  if (counters) counters.scheduled++;
  await mod.default.scheduled({ cron, scheduledTime: Date.now() }, env, { waitUntil: (x) => pending.push(Promise.resolve(x)) });
  const settled = await Promise.allSettled(pending);
  return { waitUntil: pending.length, bgRejected: settled.filter((s) => s.status === "rejected").length };
}
export const quiet = async (fn) => {
  const l = console.log, e = console.error, w = console.warn, lines = [];
  console.log = console.error = console.warn = (...a) => lines.push(a.map(String).join(" "));
  try { return { r: await fn(), lines }; } finally { console.log = l; console.error = e; console.warn = w; }
};

// ---------------------------------------------------------------- projects, notifications, push
export const PID = "pjuji0000001";
export function project(members, extra = {}) {
  return {
    id: PID, name: "Proyek Uji", owner: members[0].email, status: "Berjalan", created: "2026-11-01T00:00:00Z",
    members: members.map((u, i) => ({ email: u.email, name: u.name, role: i === 0 ? "Ketua" : "Anggota", divisi: u.divisi })),
    tasks: [{ id: "t0001", title: "Tugas Uji", phase: "Pelaksanaan", status: "Belum mulai", assignee: "", assignees: [], created: "2026-11-01T00:00:00Z", by: members[0].name }],
    chat: [], ...extra,
  };
}
export const notifHistory = (n) => Array.from({ length: n }, (_, i) => ({ id: "h" + i, t: "2026-11-30T00:00:00.000Z", kind: "info", title: "Riwayat " + i, body: "x".repeat(40), link: "#/", read: true }));

// Valid Web Push subscription (P-256 key + auth secret) so the Worker's real encryption path runs.
export async function pushSub(i) {
  const kp = await crypto.webcrypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const raw = Buffer.from(await crypto.webcrypto.subtle.exportKey("raw", kp.publicKey));
  return { endpoint: `https://push.example.test/sub/${i}`, keys: { p256dh: b64url(raw), auth: b64url(crypto.randomBytes(16)) }, ua: "mock", at: "2026-11-01T00:00:00Z" };
}
// The Worker builds push:/pushpref: keys with Se(email) = trim + lower-case; synthetic addresses are already lower-case,
// so the seeded keys equal the keys the Worker reads (verified by the push-send counts in variant E).
