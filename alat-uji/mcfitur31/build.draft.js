// ==== DRAFT — REFERENCE ONLY, NOT APPROVED, NOT USED BY THE ACTIVE BUILD (build.js) ====
// Preserved on 6 Dec 2026 (T1) so the earlier unapproved patches are not lost:
//   F1 presence via Cache API (rejected → option A in T4), F4 mc31Out (→ T5, needs revision),
//   F5 notification polling (deferred), F6 60/90 s intervals (rejected; T9 keeps 20/45 s),
//   F7 versioned assets (deferred), F8 Google token cache (deferred), F2 first draft (superseded by T1).
// Run only through run-draft-isolated.mjs (it copies this file as build.js into an OS temp folder).
// MCFITUR-31 build: worker-v2-MCFITUR-30.js  ->  worker-v2-MCFITUR-31.js
// Stabilization before onboarding 28 volunteers (F1, F2, F4, F5, F6, F7, F8 in docs/REFACTORING_AUDIT.md).
// usage (from repo root): node alat-uji/mcfitur31/build.js
// The source file is never modified. Every patch must match exactly once, otherwise the build stops.
const fs = require("fs"), zlib = require("zlib"), crypto = require("crypto"), path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");
const SRC = path.join(ROOT, "worker-v2-MCFITUR-30.js");
const OUT = path.join(ROOT, "worker-v2-MCFITUR-31.js");
const CHUNK = 2000;

function replaceOnce(text, from, to, label) {
  const n = text.split(from).length - 1;
  if (n !== 1) throw new Error(`[${label}] expected exactly 1 match, found ${n}`);
  return text.replace(from, () => to);
}

// ---------- blobs (gzip + base64, split in "..." lines) ----------
function findBlob(lines, name) {
  const start = lines.findIndex((l) => new RegExp(`^\\s*(?:(?:var|let|const)\\s+)?${name}\\s*=\\s*\\[\\s*$`).test(l));
  if (start < 0) throw new Error("blob not found: " + name);
  let end = start + 1;
  while (!/^\s*\]\.join\(""\)/.test(lines[end])) end++;
  return { start, end }; // chunk lines are start+1 .. end-1
}
function readBlob(lines, name) {
  const { start, end } = findBlob(lines, name);
  const b64 = lines.slice(start + 1, end).map((l) => JSON.parse(l.trim().replace(/,$/, ""))).join("");
  return zlib.gunzipSync(Buffer.from(b64, "base64")).toString("utf8");
}
function writeBlob(lines, name, text) {
  const { start, end } = findBlob(lines, name);
  const first = lines[start + 1], last = lines[end - 1];
  const indent = first.match(/^\s*/)[0];
  const lastComma = /,\s*$/.test(last);
  const b64 = zlib.gzipSync(Buffer.from(text, "utf8"), { level: 9 }).toString("base64");
  const parts = [];
  for (let i = 0; i < b64.length; i += CHUNK) parts.push(b64.slice(i, i + CHUNK));
  const out = parts.map((p, i) => indent + JSON.stringify(p) + (i < parts.length - 1 || lastComma ? "," : ""));
  lines.splice(start + 1, end - start - 1, ...out);
}

// ---------- frontend patches (app.js = Fn) ----------
function patchApp(js) {
  // F5: drop the separate 2-minute /api/notif timer. The ping already carries badges.unread;
  // the bell list is fetched at boot, when the bell is opened, and when the unread count changes.
  js = replaceOnce(
    js,
    'we(),clearInterval($.notifTimer),$.notifTimer=setInterval(()=>document.visibilityState==="visible"&&we(),12e4)}',
    "we(),clearInterval($.notifTimer)}",
    "F5 notif timer",
  );

  // F4 + F5 helpers, placed right before mc19Ping.
  js = replaceOnce(
    js,
    'async function mc19Ping(){if(!$.me||document.hidden&&mc19S.ping)return;',
    // mc31Act: last user activity. mc31Out: stop every timer when the session ends and render the landing once.
    'var mc31Act=Date.now(),mc31Watching=!1,mc31OutDone=!1;' +
      'function mc31Watch(){if(mc31Watching)return;mc31Watching=!0;const f=()=>{const idle=Date.now()-mc31Act>6e5;mc31Act=Date.now();idle&&mc19Ping()};["pointerdown","keydown","wheel","touchstart"].forEach(ev=>document.addEventListener(ev,f,{passive:!0,capture:!0}))}' +
      'function mc31Out(){const was=!!$.me;$.me=null;try{clearInterval($.notifTimer);$.notifTimer=null;clearTimeout(mc19S.timer);mc19S.timer=null;clearInterval(window.__mcXpoll);clearInterval(mc19S.rdT)}catch{}if(was||!mc31OutDone){mc31OutDone=!0;Ti()}}' +
      // F5: no ping while the tab is hidden (unchanged) or the user has been idle for more than 10 minutes.
      "async function mc19Ping(){if(!$.me||document.hidden&&mc19S.ping||mc19S.ping&&Date.now()-mc31Act>6e5)return;",
    "F4/F5 helpers + idle guard",
  );

  // F5: refresh the bell list only when the unread count from the ping changes.
  js = replaceOnce(
    js,
    "mc19S.ping=j;mc19S.last=Date.now();",
    'mc19S.ping=j;mc19S.last=Date.now();j.badges&&typeof j.badges.unread==="number"&&j.badges.unread!==$.lastUnread&&we();',
    "F5 unread from ping",
  );

  // F5: ping every 2 minutes + 0-20 s jitter (was 60 s), coming back to the tab counts as activity.
  js = replaceOnce(
    js,
    'mc19S.timer=setInterval(mc19Ping,6e4);document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-mc19S.last>2e4&&mc19Ping()})}',
    'const loop=()=>{mc19S.timer=setTimeout(()=>{mc19Ping();mc19S.timer&&loop()},12e4+Math.floor(Math.random()*2e4))};loop();' +
      'document.addEventListener("visibilitychange",()=>{!document.hidden&&(mc31Act=Date.now(),Date.now()-mc19S.last>2e4&&mc19Ping())});mc31Watch()}',
    "F5 ping interval",
  );

  // F4: a 401 stops all timers; the landing page is rendered once instead of on every request.
  js = replaceOnce(js, "if(t.status===401)throw $.me=null,Ti(),", "if(t.status===401)throw mc31Out(),", "F4 401");

  // F6: Hari H refresh only while the tab is visible, every 60 s (was 20 s).
  js = replaceOnce(
    js,
    'if(c(".modal-bg"))return;try{const n=await T("projects/"+a,{fresh:!0});if(JSON.stringify(n.x)!==JSON.stringify(t.x)){t.x=n.x;go()}}catch{}},2e4)}',
    'if(c(".modal-bg")||document.hidden)return;try{const n=await T("projects/"+a,{fresh:!0});if(JSON.stringify(n.x)!==JSON.stringify(t.x)){t.x=n.x;go()}}catch{}},6e4)}',
    "F6 Hari H",
  );

  // F6: forum read marks only while the tab is visible, every 90 s (was 45 s).
  js = replaceOnce(
    js,
    "mc19S.rdT=setInterval(()=>{if(!document.body.contains(u)||!c(\"#pjc\",u))return clearInterval(mc19S.rdT);mc19Reads(u,t,a,!1)},45e3)}",
    "mc19S.rdT=setInterval(()=>{if(!document.body.contains(u)||!c(\"#pjc\",u))return clearInterval(mc19S.rdT);if(document.hidden)return;mc19Reads(u,t,a,!1)},9e4)}",
    "F6 forum reads",
  );
  return js;
}

// ---------- index.html (Jn) ----------
function patchIndex(html, v) {
  html = replaceOnce(html, 'href="/app.css"', `href="/app.css?v=${v}"`, "F7 css url");
  html = replaceOnce(html, 'src="/app.js"', `src="/app.js?v=${v}"`, "F7 js url");
  return html;
}

// ---------- worker (server) patches ----------
function patchServer(w, v) {
  // F1: presence in the Cache API (free, per data center) instead of the shared KV key mc19_online.
  w = replaceOnce(
    w,
    `async function mc19Online(e, u, route, write) {
  let now = Date.now(),
    on = await M(e, "mc19_online", {}),`,
    `/* MCFITUR-31 F1: online presence lives in the Cloudflare Cache API (free, per data center), not in KV. */
var mc31OnlineKey = "https://mc-cache.local/mc31-online";
async function mc31OnlineRead() {
  let cache = typeof caches < "u" ? caches.default : null;
  if (!cache) return {};
  try {
    let hit = await cache.match(new Request(mc31OnlineKey));
    return (hit && (await hit.json())) || {};
  } catch {
    return {};
  }
}
async function mc31OnlineWrite(on) {
  let cache = typeof caches < "u" ? caches.default : null;
  cache &&
    (await cache
      .put(new Request(mc31OnlineKey), new Response(JSON.stringify(on), { headers: { "Content-Type": "application/json", "Cache-Control": "max-age=3600" } }))
      .catch(() => {}));
}
async function mc19Online(e, u, route, write) {
  let now = Date.now(),
    on = await mc31OnlineRead(),`,
    "F1 read",
  );
  w = replaceOnce(
    w,
    "if (write && (!cur || now - Date.parse(cur.at) > 12e4 || (route && cur.r !== route && now - Date.parse(cur.at) > 3e4))) {",
    "if (write && (!cur || now - Date.parse(cur.at) > 6e4 || (route && cur.r !== route && now - Date.parse(cur.at) > 3e4))) {",
    "F1 refresh window",
  );
  w = replaceOnce(w, 'changed && (await U(e, "mc19_online", on, 2 * 86400));', "changed && (await mc31OnlineWrite(on));", "F1 write");

  // F2: failed writes of project data are reported instead of silently ignored.
  w = replaceOnce(
    w,
    `    } catch (n) {
      console.log("KV put gagal:", e, String((n && n.message) || n).slice(0, 120));
    }
}`,
    `    } catch (n) {
      console.log("KV put gagal:", e, String((n && n.message) || n).slice(0, 120));
      if (mc31StrictKey.test(e)) {
        let x = new Error("Gagal menyimpan data proyek karena penyimpanan sedang sibuk atau penuh. Muat ulang halaman, cek apakah perubahan sudah tersimpan, lalu coba lagi.");
        throw ((x.status = 503), x);
      }
    }
}
/* MCFITUR-31 F2: project documents must not be lost silently. */
var mc31StrictKey = /^(proj:|projidx$|projinv:)/;`,
    "F2 strict put",
  );

  // F7: static assets skip the config reload; versioned app.js/app.css get a long browser cache.
  w = replaceOnce(
    w,
    `        await mcKApply(e);
        return await Fo(a, e, i);`,
    `        mc31IsStatic(a) || (await mcKApply(e));
        return await Fo(a, e, i);`,
    "F7 skip mcKApply",
  );
  w = replaceOnce(
    w,
    "var Jo = null,\n  zo = null;",
    `/* MCFITUR-31 F7 */
var mc31AssetV = "${v}",
  mc31StaticRe = /^\\/(app\\.js|app\\.css|sw\\.js|manifest\\.webmanifest|logo\\.png|favicon\\.png|favicon\\.ico|apple-touch-icon\\.png)$/;
function mc31IsStatic(a) {
  try {
    return a.method === "GET" && mc31StaticRe.test(new URL(a.url).pathname);
  } catch {
    return !1;
  }
}
function mc31AssetCache(t) {
  return t.searchParams.get("v") === mc31AssetV ? "public, max-age=31536000, immutable" : "public, max-age=300";
}
var Jo = null,
  zo = null;`,
    "F7 helpers",
  );
  w = replaceOnce(
    w,
    `headers: { "Content-Type": "text/css; charset=utf-8", "Cache-Control": "public, max-age=300" },`,
    `headers: { "Content-Type": "text/css; charset=utf-8", "Cache-Control": mc31AssetCache(t) },`,
    "F7 css header",
  );
  w = replaceOnce(
    w,
    `        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "public, max-age=300",`,
    `        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": mc31AssetCache(t),`,
    "F7 js header",
  );

  // F8: Google access token shared per isolate (memory only, keyed by the refresh token), one refresh at a time.
  w = replaceOnce(
    w,
    `function Da(a) {
  let e = null,
    i = 0;`,
    `/* MCFITUR-31 F8: reuse the Google access token across requests of the same isolate (memory only). */
var mc31GTok = { rt: "", tok: "", exp: 0, p: null, prt: "" };
function Da(a) {
  let e = null,
    i = 0;`,
    "F8 state",
  );
  w = replaceOnce(
    w,
    `    let r = await fetch(En, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: a.GOOGLE_CLIENT_ID,
          client_secret: a.GOOGLE_CLIENT_SECRET,
          refresh_token: o,
          grant_type: "refresh_token",
        }),
      }),
      m = await r.json();
    if (!r.ok)
      throw new Error(
        "Koneksi Google Komunitas kedaluwarsa. Koordinator: hubungkan ulang di menu Pengaturan. (" +
          (m.error || "") +
          ")",
      );
    return ((e = m.access_token), (i = Date.now() + (m.expires_in || 3600) * 1e3), e);`,
    `    let g = mc31GTok;
    if (g.rt !== o || !g.tok || Date.now() >= g.exp - 6e4) {
      if (!(g.p && g.prt === o))
        ((g.prt = o),
          (g.p = (async () => {
            let r = await fetch(En, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams({
                  client_id: a.GOOGLE_CLIENT_ID,
                  client_secret: a.GOOGLE_CLIENT_SECRET,
                  refresh_token: o,
                  grant_type: "refresh_token",
                }),
              }),
              m = await r.json();
            if (!r.ok)
              throw new Error(
                "Koneksi Google Komunitas kedaluwarsa. Koordinator: hubungkan ulang di menu Pengaturan. (" +
                  (m.error || "") +
                  ")",
              );
            ((g.rt = o), (g.tok = m.access_token), (g.exp = Date.now() + (m.expires_in || 3600) * 1e3));
          })().finally(() => {
            g.p = null;
          })));
      await g.p;
    }
    return ((e = g.tok), (i = g.exp), e);`,
    "F8 refresh",
  );
  w = replaceOnce(
    w,
    `    if (!l.ok) {
      let y = await l.text(),
        d = y;`,
    `    if (!l.ok) {
      l.status === 401 && ((mc31GTok.tok = ""), (e = null));
      let y = await l.text(),
        d = y;`,
    "F8 invalidate on 401",
  );
  return w;
}

// ---------- main ----------
function build(src = SRC, out = OUT) {
  const text = fs.readFileSync(src, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = text.split(eol);

  const app = patchApp(readBlob(lines, "Fn"));
  const css = readBlob(lines, "zn"); // unchanged, part of the version hash
  const v = crypto.createHash("sha256").update(app).update(css).digest("hex").slice(0, 10);
  writeBlob(lines, "Fn", app);
  writeBlob(lines, "Jn", patchIndex(readBlob(lines, "Jn"), v));

  let w = lines.join("\n");
  w = patchServer(w, v);
  fs.writeFileSync(out, eol === "\n" ? w : w.split("\n").join(eol));
  return { out, version: v, bytes: Buffer.byteLength(w) };
}

module.exports = { build, patchApp, patchServer, patchIndex, readBlob };
if (require.main === module) console.log(JSON.stringify(build(), null, 1));
