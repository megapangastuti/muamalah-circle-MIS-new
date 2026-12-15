// REC-01 — shared helpers for the focused diagnostic harnesses (test tool only, never shipped).
// Source of truth: the authoritative frontend fragment src/legacy/11-asset-Fn-app-js.js (decoded in memory, never written).
// Real, unmodified app.js functions are cut out with the existing MCFITUR-31 sandbox (alat-uji/mcfitur31/fnsandbox.mjs)
// and run in node:vm with mocked fetch and a small fake DOM. No browser, no network, no production service, no worker
// artifact is read.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import * as S from "../mcfitur31/fnsandbox.mjs";

export { S };
export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, "..", "..");
export const DEFAULT_FRAGMENT = path.join(ROOT, "src", "legacy", "11-asset-Fn-app-js.js");
export const sha256 = (b) => crypto.createHash("sha256").update(b).digest("hex");

// ---------- CLI ----------
export function parseArgs(argv, usage) {
  const o = { fragment: DEFAULT_FRAGMENT, app: null, json: null, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") o.help = true;
    else if (a === "--fragment") o.fragment = path.resolve(argv[++i] || "");
    else if (a === "--app") o.app = path.resolve(argv[++i] || "");
    else if (a === "--json") o.json = path.resolve(argv[++i] || "");
    else { console.error(`unknown argument: ${a}\n\n${usage}`); process.exit(2); }
  }
  if (o.help) { console.log(usage); process.exit(0); }
  return o;
}

// decoded app.js text: either a decoded copy (--app) or the Fn fragment (default), decoded strictly in memory
export function loadAppJs(opts) {
  if (opts.app) {
    const b = fs.readFileSync(opts.app);
    return { js: b.toString("utf8"), source: path.relative(ROOT, opts.app) || opts.app, decodedSha256: sha256(b) };
  }
  const text = fs.readFileSync(opts.fragment, "utf8");
  const lines = text.split("\n");
  const st = lines.findIndex((l) => /^\s*Fn = \[$/.test(l));
  if (st < 0) throw new Error("Fn fragment header not found");
  const parts = [];
  let k = st + 1;
  for (; k < lines.length && !/^\s*\]\.join\(""\)[,;]?$/.test(lines[k]); k++) parts.push(JSON.parse(lines[k].trim().replace(/,$/, "")));
  if (k >= lines.length) throw new Error("Fn fragment terminator not found");
  const buf = zlib.gunzipSync(Buffer.from(parts.join(""), "base64"));
  return { js: buf.toString("utf8"), source: path.relative(ROOT, opts.fragment), decodedSha256: sha256(buf) };
}

export const count = (s, x) => s.split(x).length - 1;
export function uniqueSlice(js, start, end) {
  const a = js.indexOf(start);
  if (a < 0) throw new Error("anchor not found: " + start.slice(0, 60));
  if (js.indexOf(start, a + 1) >= 0) throw new Error("anchor not unique: " + start.slice(0, 60));
  const b = js.indexOf(end, a);
  if (b < 0) throw new Error("end anchor not found: " + end.slice(0, 60));
  return js.slice(a, b + end.length);
}

// ---------- responses / fetch router (same shapes as alat-uji/mcfitur31/test-t3.mjs) ----------
export const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
export const HTML = (status) => new Response("<html><body>502 Bad Gateway</body></html>", { status, headers: { "content-type": "text/html" } });
export const NET = () => { throw new TypeError("Failed to fetch"); };
export function deferred() { let res; const p = new Promise((r) => (res = r)); return { p, res }; }
export function router(routes) {
  const calls = [];
  const f = async (url, init = {}) => {
    const method = String(init.method || "GET").toUpperCase(), p = String(url);
    calls.push({ method, p, body: init.body });
    for (const [re, h] of routes) if (re.test(`${method} ${p}`)) { const r = await h({ method, p, init, n: calls.length }); return r instanceof Response ? r.clone() : r; }
    return J({});
  };
  f.calls = calls;
  f.count = (re) => calls.filter((c) => re.test(`${c.method} ${c.p}`)).length;
  return f;
}

// real request / feedback helpers of the given app.js (T, ft, y, K and the MCFITUR-31 helpers), unmodified
export function commonParts(js) {
  const qe = js.match(/class qe extends Error\{\}/);
  const da = js.match(/const Da=new Map,As=\/\^\([^)]*\)\/;/);
  if (!qe || !da) throw new Error("request helper anchors (qe / Da) not found");
  const parts = [qe[0], da[0], S.extractFn(js, "T"), S.extractFn(js, "ft"), S.extractFn(js, "y"), S.extractFn(js, "K")];
  const a = js.indexOf("const mc31Unk="), j = S.extractFn(js, "mc31Join"), b = js.indexOf(j) + j.length;
  if (a < 0 || b <= a) throw new Error("MCFITUR-31 helper block not found");
  parts.push(js.slice(a, b));
  const g = js.indexOf("let mc31Gen="), ge = js.indexOf("\n/* MCFITUR-31 T3 (F2c)");
  if (g < 0 || ge <= g) throw new Error("mc31Gen session block not found");
  parts.push(js.slice(g, ge));
  return parts;
}
export const COMMON_NAMES = ["T", "ft", "y", "K", "mc31Note", "mc31Fail", "mc31Text", "mc31Hold", "mc31Busy", "mc31Unk"];

// ---------- reporting ----------
export function reporter(title) {
  const checks = [], metrics = {};
  let pass = 0, fail = 0;
  console.log(`# ${title}`);
  return {
    checks, metrics,
    section: (t) => console.log(`\n== ${t}`),
    ok(cond, id, label, info = "") {
      cond ? pass++ : fail++;
      checks.push({ id, ok: !!cond, label, info });
      console.log(`${cond ? "PASS" : "FAIL"}  [${id}] ${label}${info ? "  — " + info : ""}`);
    },
    measure(id, label, value) { metrics[id] = { label, value }; console.log(`MEASURE [${id}] ${label}: ${JSON.stringify(value)}`); },
    finish(meta, jsonPath) {
      console.log(`\nRESULT: ${pass} PASS / ${fail} FAIL`);
      if (jsonPath) fs.writeFileSync(jsonPath, JSON.stringify({ ...meta, pass, fail, checks, metrics }, null, 2) + "\n");
      process.exitCode = fail ? 1 : 0;
    },
  };
}
