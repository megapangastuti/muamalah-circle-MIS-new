// T7B.2 — synthetic mock destinations for the local development runtime (LOCAL ONLY; no network I/O anywhere here).
//
// Phase 1: PHASE1_MOCKS (reserved .test hosts, RFC 2606) prove the network isolation; unchanged.
// Phase 2: createAppMocks() answers the integration endpoints the application calls (Notion, Google OAuth token and
// userinfo, Drive, Calendar, Gmail, Zoom, synthetic Web Push). Rules:
//   - exact host keys (enforced by the policy in dev.mjs: https, default port, exact host);
//   - every host has an explicit method + path table; anything else answers 404 "unknown mock endpoint" and is recorded;
//   - responses are synthetic only; writes change in-memory mock state (Drive files, Calendar events, Zoom meetings) or
//     are only COUNTED (Notion page writes, Gmail sends, Web Push) — the report and README say which is which;
//   - nothing is ever forwarded: no real email, meeting, calendar change, Notion operation, OAuth exchange or push.
// Repliz (api.repliz.com), Google Forms (forms.googleapis.com) and real push services have NO mock: the guard denies them.
// Notion responses reuse the MCFITUR-33 createNet() router (same access-list rows and data-source schema as the
// offline regression suites); Google/Zoom are explicit here because createNet() answers any Google/Zoom path with 200.
import * as F33 from "../mcfitur33/fixtures.mjs";
import { IDENTITIES, accessListPeople, CALENDAR, DRIVE_FILES, ZOOM_MEETINGS } from "./fixtures.mjs";

const text = (body, status = 200, headers = {}) =>
  new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "x-local-mock": "1", ...headers } });
const json = (o, status = 200, headers = {}) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "x-local-mock": "1", ...headers } });

export const PHASE1_MOCKS = Object.freeze({
  // Positive control: an allowed synthetic destination answered only by this mock.
  "mock-ok.local-dev.test": async () => text("mock-ok"),
  // Redirect source: Location is taken from ?to= so the tests can aim it at denied destinations and loopback canaries.
  "mock-redirect.local-dev.test": async (request) => {
    const to = new URL(request.url).searchParams.get("to") || "https://mock-ok.local-dev.test/";
    return new Response(null, { status: 302, headers: { location: to, "x-local-mock": "1" } });
  },
  // Failure injection: the guard must answer with an error and must never fall back to the real network.
  "mock-throws.local-dev.test": async () => {
    throw new Error("synthetic mock failure");
  },
  "mock-timeout.local-dev.test": () => new Promise(() => {}), // never settles
  "mock-malformed.local-dev.test": async () => ({ status: 200, body: "not a Response object" }),
});

// Login codes / access tokens issued by the mock Google token endpoint (no real OAuth). The local login wrapper sends
// code "local-dev-login:<identity id>"; the mock answers with an access token that the userinfo mock maps back.
export const LOGIN_CODE_PREFIX = "local-dev-login:";
const ACCESS_PREFIX = "local-dev-access:";
export const PUSH_HOST = "push.local-dev.test";

export function createAppMocks() {
  const state = {
    counts: {},                 // "<service> <operation>" → count (no bodies, no addresses)
    unknown: [],                // [{ host, method, path }] endpoints with no mock (sanitized: path without query)
    calendarEvents: CALENDAR.events.map((e) => ({ ...e })),
    driveFiles: DRIVE_FILES.map((f) => ({ ...f })),
    zoomMeetings: ZOOM_MEETINGS.map((m) => ({ ...m })),
    gmailMessages: 0,           // counted only (no delivery, no content kept)
    pushRequests: 0,            // counted only
    notionWrites: 0,            // acknowledged only (createNet returns a synthetic page; nothing is stored)
    seq: 0,
  };
  const inc = (k, by = 1) => { state.counts[k] = (state.counts[k] || 0) + by; };
  const unknown = (url, method) => {
    state.unknown.push({ host: url.host, method, path: url.pathname.slice(0, 80) });
    return json({ error: { code: 404, message: "local-dev mock: unknown endpoint (rejected by default)" } }, 404, { "x-local-mock-unknown": "1" });
  };
  const net = F33.createNet();
  net.people = accessListPeople();
  const parts = async (request) => ({ url: new URL(request.url), method: request.method.toUpperCase(), body: request.method === "GET" || request.method === "HEAD" ? "" : await request.text() });
  const bodyJson = (b) => { try { return JSON.parse(b || "{}"); } catch { return {}; } };
  const nextId = (p) => `${p}-${++state.seq}`;

  // ---- Notion: explicit endpoint set, answered by the MCFITUR-33 router
  const NOTION = [
    ["POST", /^\/v1\/data_sources\/[^/]+\/query$/, "query"],
    ["GET", /^\/v1\/data_sources\/[^/]+$/, "schema"],
    ["POST", /^\/v1\/pages$/, "page create"],
    ["GET", /^\/v1\/pages\/[^/]+$/, "page read"],
    ["PATCH", /^\/v1\/pages\/[^/]+$/, "page update"],
    ["GET", /^\/v1\/blocks\/[^/]+\/children$/, "blocks read"],
    ["PATCH", /^\/v1\/blocks\/[^/]+\/children$/, "blocks append"],
    ["GET", /^\/v1\/users(\/[^/]+)?$/, "users"],
  ];
  async function notion(request) {
    const { url, method, body } = await parts(request);
    const hit = NOTION.find(([m, re]) => m === method && re.test(url.pathname));
    if (!hit) return unknown(url, method);
    inc("notion " + hit[2]);
    if (/create|update|append/.test(hit[2])) state.notionWrites++;
    const r = await net.fetch(url.toString(), { method, body });
    return new Response(r.body, { status: r.status, headers: { "content-type": "application/json", "x-local-mock": "1" } });
  }

  // ---- Google OAuth token + userinfo (no real OAuth exchange)
  async function googleToken(request) {
    const { url, method, body } = await parts(request);
    if (method !== "POST" || url.pathname !== "/token") return unknown(url, method);
    const f = new URLSearchParams(body), grant = f.get("grant_type");
    inc("google token " + grant);
    if (grant === "refresh_token") return json({ access_token: ACCESS_PREFIX + "service", expires_in: 3600, token_type: "Bearer" });
    if (grant === "authorization_code") {
      const code = f.get("code") || "";
      const who = code.startsWith(LOGIN_CODE_PREFIX) ? IDENTITIES.find((x) => x.id === code.slice(LOGIN_CODE_PREFIX.length)) : null;
      if (!who) return json({ error: "invalid_grant", error_description: "local-dev mock: unknown login code" }, 400);
      return json({ access_token: ACCESS_PREFIX + who.id, expires_in: 3600, token_type: "Bearer", id_token: "local-dev-id-token" });
    }
    return json({ error: "unsupported_grant_type" }, 400);
  }
  async function googleUserinfo(request) {
    const { url, method } = await parts(request);
    if (method !== "GET" || url.pathname !== "/v1/userinfo") return unknown(url, method);
    inc("google userinfo");
    const tok = String(request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const who = tok.startsWith(ACCESS_PREFIX) ? IDENTITIES.find((x) => x.id === tok.slice(ACCESS_PREFIX.length)) : null;
    if (!who) return json({ error: "invalid_token" }, 401);
    return json({ email: who.email, email_verified: true, name: who.name });
  }

  // ---- www.googleapis.com: Calendar, Drive, Gmail batch
  async function googleApis(request) {
    const { url, method, body } = await parts(request);
    const p = url.pathname;
    let m;
    if (p === "/batch/gmail/v1" && method === "POST") {
      const n = [...body.matchAll(/Content-ID: <m(\d+)>/g)].length;
      inc("gmail batch"); inc("gmail messages (not delivered)", n); state.gmailMessages += n;
      const b = "batch_local_dev";
      const txt = [...body.matchAll(/Content-ID: <m(\d+)>/g)].map((x) => `--${b}\r\nContent-Type: application/http\r\nContent-ID: <response-m${x[1]}>\r\n\r\nHTTP/1.1 200 OK\r\nContent-Type: application/json\r\n\r\n{"id":"local-m${x[1]}"}\r\n`).join("") + `--${b}--`;
      return new Response(txt, { status: 200, headers: { "content-type": "multipart/mixed; boundary=" + b, "x-local-mock": "1" } });
    }
    if (p === "/calendar/v3/users/me/calendarList" && method === "GET") {
      inc("calendar list");
      return json({ items: [{ id: CALENDAR.id, summary: "Kalender Uji (lokal)", accessRole: "owner", primary: true }] });
    }
    if ((m = p.match(/^\/calendar\/v3\/calendars\/([^/]+)\/events$/))) {
      if (method === "GET") { inc("calendar events list"); return json({ kind: "calendar#events", items: state.calendarEvents }); }
      if (method === "POST") {
        const ev = { ...bodyJson(body), id: nextId("ev-local"), htmlLink: "https://calendar.local-dev.test/event" };
        state.calendarEvents.push(ev); inc("calendar event insert (mock state)");
        return json(ev);
      }
    }
    if ((m = p.match(/^\/calendar\/v3\/calendars\/([^/]+)\/events\/([^/]+)$/))) {
      const i = state.calendarEvents.findIndex((e) => e.id === decodeURIComponent(m[2]));
      if (method === "GET") return i < 0 ? json({ error: { code: 404 } }, 404) : json(state.calendarEvents[i]);
      if (method === "PATCH" || method === "PUT") {
        if (i < 0) return json({ error: { code: 404 } }, 404);
        state.calendarEvents[i] = { ...state.calendarEvents[i], ...bodyJson(body) }; inc("calendar event update (mock state)");
        return json(state.calendarEvents[i]);
      }
      if (method === "DELETE") {
        if (i >= 0) state.calendarEvents.splice(i, 1);
        inc("calendar event delete (mock state)");
        return new Response(null, { status: i < 0 ? 410 : 204, headers: { "x-local-mock": "1" } });
      }
    }
    if (p === "/drive/v3/files" && method === "GET") { inc("drive list"); return json({ kind: "drive#fileList", files: state.driveFiles }); }
    if (p === "/drive/v3/files" && method === "POST") {
      const f = { ...bodyJson(body), id: nextId("drv-local") };
      f.webViewLink = "https://drive.local-dev.test/" + f.id;
      state.driveFiles.push(f); inc("drive create (mock state)");
      return json(f);
    }
    if ((m = p.match(/^\/drive\/v3\/files\/([^/]+)(\/export)?$/))) {
      const f = state.driveFiles.find((x) => x.id === decodeURIComponent(m[1]));
      if (!f) return json({ error: { code: 404, message: "File not found" } }, 404);
      if (m[2] && method === "GET") { inc("drive export"); return text("kolom,nilai\ncontoh,1\n", 200, { "content-type": "text/csv" }); }
      if (method === "GET" && url.searchParams.get("alt") === "media") { inc("drive download"); return text("isi berkas contoh (fiktif)\n", 200, { "content-type": "application/octet-stream" }); }
      if (method === "GET") { inc("drive metadata"); return json({ ...f, webViewLink: f.webViewLink || "https://drive.local-dev.test/" + f.id }); }
      if (method === "PATCH") { Object.assign(f, bodyJson(body)); inc("drive update (mock state)"); return json(f); }
      if (method === "DELETE") { state.driveFiles.splice(state.driveFiles.indexOf(f), 1); inc("drive delete (mock state)"); return new Response(null, { status: 204, headers: { "x-local-mock": "1" } }); }
    }
    if (p === "/upload/drive/v3/files" && method === "POST") {
      const type = url.searchParams.get("uploadType");
      if (type === "resumable") {
        const id = nextId("upl");
        inc("drive upload session");
        return new Response(null, { status: 200, headers: { location: `https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&upload_id=${id}`, "x-local-mock": "1" } });
      }
      if (type === "multipart") {
        const meta = bodyJson((body.match(/\{[\s\S]*?\}/) || ["{}"])[0]);
        const f = { name: meta.name || "berkas", mimeType: meta.mimeType || "application/octet-stream", id: nextId("drv-local") };
        f.webViewLink = "https://drive.local-dev.test/" + f.id;
        state.driveFiles.push(f); inc("drive upload (mock state)");
        return json(f);
      }
    }
    if (p === "/upload/drive/v3/files" && method === "PUT" && url.searchParams.get("upload_id")) {
      const f = { name: "unggahan", mimeType: "application/octet-stream", id: nextId("drv-local") };
      f.webViewLink = "https://drive.local-dev.test/" + f.id;
      state.driveFiles.push(f); inc("drive upload (mock state)");
      return json(f);
    }
    return unknown(url, method);
  }

  async function gmail(request) {
    const { url, method } = await parts(request);
    if (method !== "POST" || url.pathname !== "/gmail/v1/users/me/messages/send") return unknown(url, method);
    inc("gmail messages (not delivered)"); state.gmailMessages++;
    return json({ id: nextId("local-m") });
  }

  // ---- Zoom (no real meeting is created)
  async function zoomOauth(request) {
    const { url, method } = await parts(request);
    if (method !== "POST" || url.pathname !== "/oauth/token") return unknown(url, method);
    inc("zoom token");
    return json({ access_token: "local-dev-zoom-access", token_type: "bearer", expires_in: 3600, scope: "meeting:write user:read:user:admin" });
  }
  async function zoomApi(request) {
    const { url, method, body } = await parts(request);
    const p = url.pathname;
    let m;
    if ((m = p.match(/^\/v2\/users\/([^/]+)$/)) && method === "GET") { inc("zoom user"); return json({ id: "local-zoom-user", email: "zoom-uji@example.test", type: 1, status: "active" }); }
    if ((m = p.match(/^\/v2\/users\/([^/]+)\/meetings$/))) {
      if (method === "GET") { inc("zoom meetings list"); return json({ meetings: state.zoomMeetings, total_records: state.zoomMeetings.length }); }
      if (method === "POST") {
        const b = bodyJson(body), id = 91000000000 + ++state.seq;
        const mt = { id, topic: b.topic || "Rapat", start_time: b.start_time || null, duration: b.duration || 40, type: b.type || 2, join_url: `https://zoom.local-dev.test/j/${id}`, start_url: `https://zoom.local-dev.test/s/${id}`, password: "uji123" };
        state.zoomMeetings.push(mt); inc("zoom meeting create (mock state)");
        return json(mt, 201);
      }
    }
    if ((m = p.match(/^\/v2\/meetings\/([^/]+)$/))) {
      const i = state.zoomMeetings.findIndex((x) => String(x.id) === m[1]);
      if (method === "GET") return i < 0 ? json({ code: 3001, message: "Meeting does not exist" }, 404) : json(state.zoomMeetings[i]);
      if (method === "PATCH") { if (i < 0) return json({ code: 3001 }, 404); Object.assign(state.zoomMeetings[i], bodyJson(body)); inc("zoom meeting update (mock state)"); return new Response(null, { status: 204, headers: { "x-local-mock": "1" } }); }
      if (method === "DELETE") { if (i >= 0) state.zoomMeetings.splice(i, 1); inc("zoom meeting delete (mock state)"); return new Response(null, { status: i < 0 ? 404 : 204, headers: { "x-local-mock": "1" } }); }
    }
    return unknown(url, method);
  }

  // ---- synthetic Web Push endpoint (subscriptions pointing here exist only in automated tests)
  async function push(request) {
    const { url, method } = await parts(request);
    if (method !== "POST" || !url.pathname.startsWith("/sub/")) return unknown(url, method);
    inc("push send (not delivered)"); state.pushRequests++;
    return new Response(null, { status: 201, headers: { "x-local-mock": "1" } });
  }

  const mocks = Object.freeze({
    ...PHASE1_MOCKS,
    "api.notion.com": notion,
    "oauth2.googleapis.com": googleToken,
    "openidconnect.googleapis.com": googleUserinfo,
    "www.googleapis.com": googleApis,
    "gmail.googleapis.com": gmail,
    "zoom.us": zoomOauth,
    "api.zoom.us": zoomApi,
    [PUSH_HOST]: push,
  });
  return { mocks, state };
}
