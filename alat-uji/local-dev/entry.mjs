// T7B.2 — local development entry Worker (runs inside the local workerd runtime; never deployed, never in dist/).
//
// Two modes, chosen by the launcher through LOCAL_DEV_INFO.mode:
//   "probe" (Phase 1): status page + token-protected synthetic probe routes; the application is never called.
//   "app"   (Phase 2): the prepared, byte-identical application artifact (.build/worker.mjs) answers every request that
//                      is not a /__dev/ route, behind the same gate, with a thin local wrapper around it.
// Every outbound request and TCP connection made in this isolate (wrapper AND application) goes through the Network
// Guard Worker (the runtime's outboundService), never directly to the network.
//
// Local wrapper differences (app mode; documented in README.md):
//   - only the loopback origin is served; "localhost" is redirected to the 127.0.0.1 origin (one cookie jar);
//   - /__dev/ (identity selection) and /__dev/login exist only here, never in the application artifact;
//   - browser requests to /auth/login, /auth/google-connect and /auth/callback are sent to /__dev/ (no Google OAuth);
//   - a redirect (Location) to any other origin is replaced by a local "blocked" page;
//   - an enforced Content-Security-Policy is ADDED to every response (an application CSP, if any, still applies too);
//   - Cache-Control is replaced by no-store (no stale artifact after a rebuild); /sw.js answers 404 (no service worker,
//     therefore no Web Push subscription);
//   - the application's fetch handler gets the original request, a fixed env object (application bindings only) and
//     the runtime's execution context; scheduled handlers are never called.
import { connect } from "cloudflare:sockets";
import app from "./.build/worker.mjs";

const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost"]);
const STATUS_CSP = "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const DEV_PAGE_CSP = "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
// Not exported: workerd treats every named export of the main module as an entrypoint.
const APP_CSP = [
  "default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:",
  "font-src 'self' data:", "connect-src 'self'", "media-src 'self' data: blob:", "frame-src 'none'", "child-src 'none'",
  "worker-src 'none'", "object-src 'none'", "manifest-src 'self'", "form-action 'self'", "base-uri 'self'", "frame-ancestors 'none'",
].join("; ");
const APP_ENV_KEYS = ["MC_KV", "SESSION_SECRET", "NOTION_TOKEN", "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "ZOOM_ACCOUNT_ID", "ZOOM_CLIENT_ID", "ZOOM_CLIENT_SECRET", "PUBLIC_URL"];
const LOGIN_CODE_PREFIX = "local-dev-login:"; // answered by the mock Google token endpoint (mocks.mjs)
const CSRF_COOKIE = "mc_dev_csrf";
let gateOpen = false;
let appEnv = null; // one env object per isolate, like the production runtime

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "content-security-policy": STATUS_CSP } });
const timeout = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const cookieOf = (request, name) => {
  for (const part of (request.headers.get("cookie") || "").split(/;\s*/)) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i) === name) return decodeURIComponent(part.slice(i + 1));
  }
  return null;
};

async function probeFetch(url, redirect) {
  try {
    const r = await Promise.race([fetch(url, { redirect: redirect === "manual" ? "manual" : "follow" }), timeout(8000)]);
    const body = (await r.text()).slice(0, 120);
    return { ok: true, status: r.status, mock: r.headers.get("x-local-mock") === "1", guard: r.headers.get("x-local-guard"), body };
  } catch (e) {
    return { ok: false, error: String((e && e.message) || e).slice(0, 160) };
  }
}

async function probeConnect(target) {
  let socket;
  try {
    socket = connect(target);
    const writer = socket.writable.getWriter();
    await Promise.race([writer.write(new TextEncoder().encode("probe\n")), timeout(3000)]);
    const read = await Promise.race([socket.readable.getReader().read(), timeout(3000)]);
    return { connected: true, received: !!(read && read.value && read.value.length) };
  } catch (e) {
    return { connected: false, error: String((e && e.message) || e).slice(0, 160) };
  } finally {
    try { socket && socket.close(); } catch {}
  }
}

// ------------------------------------------------------------------ app mode helpers
function getAppEnv(env) {
  if (!appEnv) {
    appEnv = {};
    for (const k of APP_ENV_KEYS) if (env[k] !== undefined) appEnv[k] = env[k];
  }
  return appEnv;
}

// Session re-signing, only for the "expired session" test login: the payload the APPLICATION issued is kept, only exp
// is moved into the past (same format as the application: base64url(JSON) + "." + base64url(HMAC-SHA256)).
const b64url = (bytes) => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64url = (s) => { const t = s.replace(/-/g, "+").replace(/_/g, "/"); const bin = atob(t + "===".slice((t.length + 3) % 4)); return Uint8Array.from(bin, (c) => c.charCodeAt(0)); };
async function expireSession(value, secret) {
  const [body] = String(value).split(".");
  const payload = JSON.parse(new TextDecoder().decode(unb64url(body)));
  payload.exp = Date.now() - 60 * 1000;
  const nb = b64url(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return nb + "." + b64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(nb))));
}

// Log in through the application's OWN OAuth routes; only the Google endpoints are mocks. The application decides
// (access list, session format, cookie attributes); unregistered identities are rejected by the application itself.
async function appLogin(env, ctx, as, expired) {
  const origin = env.PUBLIC_URL;
  const e = getAppEnv(env);
  const start = await app.fetch(new Request(origin + "/auth/login", { redirect: "manual" }), e, ctx);
  const loc = start.headers.get("location") || "";
  let state = "";
  try { state = new URL(loc).searchParams.get("state") || ""; } catch {}
  const stateCookie = /(?:^|,\s*)mc_state=([^;]*)/.exec(start.headers.get("set-cookie") || "");
  if (start.status !== 302 || !state || !stateCookie) return { ok: false, status: start.status, error: "application login start failed" };
  const cb = await app.fetch(
    new Request(origin + "/auth/callback?" + new URLSearchParams({ state, code: LOGIN_CODE_PREFIX + as }), { headers: { cookie: "mc_state=" + stateCookie[1] }, redirect: "manual" }),
    e, ctx,
  );
  const location = cb.headers.get("location") || "";
  let setCookie = cb.headers.get("set-cookie") || "";
  const session = /mc_session=([^;]*)/.exec(setCookie);
  if (expired && session) {
    const v = await expireSession(decodeURIComponent(session[1]), env.SESSION_SECRET);
    setCookie = setCookie.replace(session[0], "mc_session=" + encodeURIComponent(v));
  }
  return { ok: !!session, status: cb.status, location, setCookie: session ? setCookie : "" };
}

function devPage(env, request, notice) {
  const info = env.LOCAL_DEV_INFO || {};
  const csrf = cookieOf(request, CSRF_COOKIE) || [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");
  const ids = Array.isArray(info.identities) ? info.identities : [];
  const rows = ids.map((x) => `<form method="post" action="/__dev/login" class="id">
<input type="hidden" name="csrf" value="${esc(csrf)}"><input type="hidden" name="as" value="${esc(x.id)}">
<div><b>${esc(x.label)}</b><br><small>${esc(x.desc)}</small></div>
<button type="submit">Masuk sebagai ini</button></form>`).join("\n");
  const expiredOpts = ids.filter((x) => x.registered).map((x) => `<option value="${esc(x.id)}">${esc(x.label)}</option>`).join("");
  const html = `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MIS lokal — pilih identitas uji</title>
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem;color:#11221b}
.id{display:flex;justify-content:space-between;gap:1rem;align-items:center;border:1px solid #cdd;border-radius:8px;padding:.7rem 1rem;margin:.6rem 0}
button{padding:.45rem .9rem;border-radius:6px;border:1px solid #176;background:#1a7f5a;color:#fff;cursor:pointer}
.warn{background:#fff6dd;border:1px solid #e5c46b;padding:.6rem 1rem;border-radius:8px}.note{background:#eef6ff;padding:.6rem 1rem;border-radius:8px}</style>
<h1>Lingkungan lokal MIS</h1>
<p class="warn"><b>Ini bukan website asli.</b> Semua data di sini contoh (fiktif). Tidak ada email, rapat Zoom, kalender, atau data Notion asli yang diubah.</p>
${notice ? `<p class="note">${esc(notice)}</p>` : ""}
<h2>Pilih identitas uji</h2>${rows}
<h2>Uji sesi kedaluwarsa</h2>
<form method="post" action="/__dev/login" class="id"><input type="hidden" name="csrf" value="${esc(csrf)}"><input type="hidden" name="expired" value="1">
<div>Masuk dengan sesi yang <b>sudah kedaluwarsa</b>, untuk melihat apa yang terjadi saat sesi habis.<br><select name="as">${expiredOpts}</select></div>
<button type="submit">Masuk (kedaluwarsa)</button></form>
<h2>Keluar</h2><p><a href="/auth/logout">Keluar dari identitas sekarang</a>, lalu kembali ke halaman ini untuk masuk lagi.</p>
<p><small>Artefak: ${esc(String(info.sha256 || "").slice(0, 16))}… · hanya bisa dibuka dari komputer ini (127.0.0.1) · hentikan server dengan Ctrl+C di terminal.</small></p></html>`;
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "content-security-policy": DEV_PAGE_CSP,
      "set-cookie": `${CSRF_COOKIE}=${csrf}; Path=/__dev; HttpOnly; SameSite=Strict`,
    },
  });
}

function blockedPage(host) {
  const html = `<!doctype html><html lang="id"><meta charset="utf-8"><title>Tautan luar diblokir</title>
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem}</style>
<h1>Tautan ke luar diblokir</h1><p>Aplikasi mencoba mengarahkan ke <b>${esc(host || "alamat lain")}</b>. Di lingkungan lokal, semua alamat di luar komputer ini diblokir supaya tidak ada data asli yang tersentuh.</p>
<p><a href="/__dev/">Kembali ke halaman identitas</a> · <a href="/">Buka aplikasi</a></p></html>`;
  return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "content-security-policy": STATUS_CSP } });
}

const redirect = (to, extra = {}) => new Response(null, { status: 303, headers: { location: to, "cache-control": "no-store", ...extra } });

// Same-origin protection for development session creation (no cross-site login CSRF): POST only, form body, the
// Origin header must be exactly the local origin, Sec-Fetch-Site (when sent) must be same-origin, and the form token
// must equal the SameSite=Strict cookie set by GET /__dev/.
async function devLogin(request, env, ctx) {
  const origin = new URL(env.PUBLIC_URL).origin;
  if (request.method !== "POST") return new Response("POST required\n", { status: 405 });
  if (request.headers.get("origin") !== origin) return new Response("forbidden: cross-origin login request\n", { status: 403 });
  const sfs = request.headers.get("sec-fetch-site");
  if (sfs && sfs !== "same-origin") return new Response("forbidden: cross-site login request\n", { status: 403 });
  if (!/^application\/x-www-form-urlencoded\b/i.test(request.headers.get("content-type") || "")) return new Response("form submission required\n", { status: 415 });
  const form = new URLSearchParams(await request.text());
  const cookieToken = cookieOf(request, CSRF_COOKIE);
  if (!cookieToken || form.get("csrf") !== cookieToken) return new Response("forbidden: invalid form token (open /__dev/ again)\n", { status: 403 });
  const as = form.get("as") || "";
  const known = ((env.LOCAL_DEV_INFO || {}).identities || []).some((x) => x.id === as);
  if (!known) return new Response("unknown identity\n", { status: 400 });
  const r = await appLogin(env, ctx, as, form.get("expired") === "1");
  if (!r.ok) return redirect(r.location && r.location.startsWith("/") ? r.location : "/__dev/?gagal=1");
  return redirect(r.location && r.location.startsWith("/") ? r.location : "/#/", { "set-cookie": r.setCookie });
}

function postProcess(res, origin) {
  const h = new Headers(res.headers);
  const loc = h.get("location");
  if (loc) {
    let target;
    try { target = new URL(loc, origin); } catch { target = null; }
    if (!target || target.origin !== origin) {
      h.set("location", "/__dev/blocked?host=" + encodeURIComponent(target ? target.hostname : ""));
      h.delete("set-cookie");
    }
  }
  h.append("content-security-policy", APP_CSP);
  h.set("cache-control", "no-store");
  h.set("x-local-dev", "1");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

async function appMode(request, env, ctx, url) {
  const origin = new URL(env.PUBLIC_URL).origin;
  if (url.origin !== origin) {
    if (request.method === "GET" || request.method === "HEAD") return redirect(origin + url.pathname + url.search);
    return new Response("use " + origin + "\n", { status: 403 });
  }
  const p = url.pathname;
  if (p === "/__dev" || p === "/__dev/" || p === "/__dev/status") return devPage(env, request, url.searchParams.get("gagal") ? "Masuk gagal. Coba lagi." : "");
  if (p === "/__dev/login") return devLogin(request, env, ctx);
  if (p === "/__dev/blocked") return blockedPage(url.searchParams.get("host"));
  if (p.startsWith("/__dev/")) return new Response("not found\n", { status: 404, headers: { "content-security-policy": STATUS_CSP } });
  if (p === "/auth/login" || p === "/auth/google-connect" || p === "/auth/callback") return redirect("/__dev/");
  if (p === "/sw.js") return new Response("service worker disabled in local development\n", { status: 404, headers: { "cache-control": "no-store", "content-security-policy": STATUS_CSP } });
  const res = await app.fetch(request, getAppEnv(env), ctx);
  return postProcess(res, origin);
}

function phase1Status(info) {
  const html = `<!doctype html><meta charset="utf-8"><title>MIS lokal — Fase 1</title>
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem}code{background:#eee;padding:0 .3em}</style>
<h1>Lingkungan lokal MIS — Fase 1</h1>
<p><b>Aplikasi belum dimuat.</b> Fase 1 hanya membuktikan isolasi jaringan. Login, data contoh, dan aplikasi menyusul di Fase 2.</p>
<ul><li>Penjaga jaringan: aktif (preflight isolasi lulus)</li>
<li>Artefak siap: <code>${String(info.sha256 || "-").slice(0, 16)}…</code> (${Number(info.bytes) || 0} byte), belum dijalankan</li>
<li>Hanya bisa dibuka dari komputer ini (127.0.0.1)</li></ul>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "content-security-policy": STATUS_CSP } });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!LOOPBACK_HOSTS.has(url.hostname)) return new Response("local development server: loopback host required\n", { status: 403 });
    const info = env.LOCAL_DEV_INFO || {};
    const appModeOn = info.mode === "app";

    if (url.pathname.startsWith("/__dev/probe/") || url.pathname === "/__dev/gate/open") {
      if (!env.LOCAL_PROBE_TOKEN || request.headers.get("x-local-probe-token") !== env.LOCAL_PROBE_TOKEN) return json({ error: "probe token required" }, 403);
      const q = url.searchParams;
      switch (url.pathname) {
        case "/__dev/gate/open":
          gateOpen = true;
          return json({ gate: "open" });
        case "/__dev/probe/fetch": {
          const target = q.get("u") || "";
          // Self-test of the guard's own outbound policy: the guard recognises this header (per-run token) and then tries
          // a fetch of its own, which must be denied by the guard's deny-all outbound service.
          if (request.headers.get("x-local-guard-self-test")) {
            const r = await fetch(target, { headers: { "x-local-guard-self-test": request.headers.get("x-local-guard-self-test") } });
            return json({ ok: true, status: r.status, guard: r.headers.get("x-local-guard"), body: (await r.text()).slice(0, 120) });
          }
          return json(await probeFetch(target, q.get("redirect")));
        }
        case "/__dev/probe/connect":
          return json(await probeConnect(q.get("t") || ""));
        case "/__dev/probe/cf": {
          const cf = request.cf || {};
          return json({ present: !!request.cf, colo: cf.colo ?? null, asn: cf.asn ?? null, country: cf.country ?? null });
        }
        case "/__dev/probe/env":
          return json({ bindings: Object.keys(env).sort() });
        case "/__dev/probe/session": {
          // Launcher seeding and smoke tests only (per-run token): the same application login as /__dev/login.
          if (!appModeOn) return json({ error: "application not loaded" }, 404);
          const r = await appLogin(env, ctx, q.get("as") || "", q.get("expired") === "1");
          const m = /mc_session=([^;]*)/.exec(r.setCookie || "");
          return json({ ok: r.ok, status: r.status, location: r.location, cookie: m ? "mc_session=" + m[1] : null });
        }
        case "/__dev/probe/callback": {
          // Smoke tests only: the APPLICATION's own /auth/callback with a chosen state, state cookie and login code, to
          // verify its OAuth state validation and access-list decision (browser requests to /auth/callback never reach it).
          if (!appModeOn) return json({ error: "application not loaded" }, 404);
          const qs = new URLSearchParams();
          if (q.get("state") !== null) qs.set("state", q.get("state"));
          if (q.get("code") !== null) qs.set("code", q.get("code"));
          const headers = q.get("cookie") ? { cookie: "mc_state=" + q.get("cookie") } : {};
          const r = await app.fetch(new Request(env.PUBLIC_URL + "/auth/callback?" + qs, { headers, redirect: "manual" }), getAppEnv(env), ctx);
          await r.arrayBuffer();
          return json({ status: r.status, location: (r.headers.get("location") || "").replace(/email=[^&]*/, "email=<redacted>"), session: /mc_session=[^;]+/.test(r.headers.get("set-cookie") || "") });
        }
        case "/__dev/probe/postprocess": {
          // Smoke tests only: the wrapper's response post-processing applied to a synthetic redirect.
          if (!appModeOn) return json({ error: "application not loaded" }, 404);
          const res = postProcess(new Response(null, { status: 302, headers: { location: q.get("location") || "", "set-cookie": "x=1; Path=/" } }), new URL(env.PUBLIC_URL).origin);
          return json({ status: res.status, location: res.headers.get("location"), setCookie: res.headers.get("set-cookie"), csp: res.headers.get("content-security-policy") });
        }
        default:
          return json({ error: "unknown probe" }, 404);
      }
    }

    if (!gateOpen) return new Response("local development server: network isolation preflight not completed\n", { status: 503, headers: { "content-security-policy": STATUS_CSP } });
    if (!appModeOn && (url.pathname === "/__dev/status" || url.pathname === "/")) return phase1Status(info);
    if (appModeOn) return appMode(request, env, ctx, url);
    return new Response("Phase 1: the application is not loaded yet\n", { status: 404, headers: { "content-security-policy": STATUS_CSP } });
  },
};
