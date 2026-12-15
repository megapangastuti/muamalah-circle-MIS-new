// REC-02A (MCFITUR-52b, D5) — deterministic offline regression for the built-in QR ticket decoder (mcQRDec) used by the
// committee scanner when the browser has no BarcodeDetector (iPhone/Safari, Firefox).
// Real, unmodified code only: the decoder functions and constants are cut out of the decoded frontend Fn
// (src/legacy/11-asset-Fn-app-js.js, decoded in memory) and the QR codes are produced by the application's own generator
// mcQR (server copy in src/legacy/15-mcpj-project-helpers.js = the ticket QR on /acara/<token>?c=<code>). Frames are
// synthetic grayscale images rendered here with a seeded PRNG. No browser, camera, network, worker artifact or production
// service. Offline results say nothing about real phone cameras (focus, blur, glare, exposure): those need manual UAT.
//
// usage: node alat-uji/rec02a/test-qr-decoder.mjs [--fragment FILE | --app DECODED_APP_JS] [--json OUT.json]
// exit code: 0 = all checks PASS, 1 = at least one FAIL, 2 = usage / harness error
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { S, ROOT, parseArgs, loadAppJs, reporter, uniqueSlice } from "../rec01/lib.mjs";

const USAGE = `usage: node alat-uji/rec02a/test-qr-decoder.mjs [--fragment FILE | --app DECODED_APP_JS] [--json OUT.json]`;
const opts = parseArgs(process.argv.slice(2), USAGE);
let app;
try { app = loadAppJs(opts); } catch (e) { console.error("harness error: " + e.message); process.exit(2); }
const js = app.js;
const R = reporter("REC-02A QR ticket decoder (mcQRDec)");
console.log(`source: ${app.source}  decoded sha256: ${app.decodedSha256}`);

const DEC_FUNCS = ["mcQRDec", "mcQRGrid", "mcQRAlign", "mcQRHomo", "mcQRRead", "mcQRFix", "mcQRParse", "mcQRParse1"];
const DEC_CONSTS = ["MCQR_EC", "MCQR_AL", "MCQR_GF"];
// a top-level `const NAME=…;` statement, exactly once, cut at the first ';' that leaves a compilable statement
function constAt(src, name) {
  const head = "const " + name + "=", a = src.indexOf(head);
  if (a < 0 || src.indexOf(head, a + 1) >= 0) throw new Error("constant missing or defined twice: " + name);
  for (let e = src.indexOf(";", a); e > 0; e = src.indexOf(";", e + 1)) {
    const c = src.slice(a, e + 1);
    try { new vm.Script(c); return c; } catch { /* keep extending */ }
  }
  throw new Error("constant not extractable: " + name);
}
function load(decoderSrc, genSrc) {
  const ctx = vm.createContext({ TextEncoder, TextDecoder });
  vm.runInContext(decoderSrc + "\n" + genSrc + "\n;globalThis.__api={mcQR,mcQRDec};", ctx);
  return ctx.__api;
}

// ---------- synthetic frames ----------
let seed = 1;
const reseed = (s) => { seed = s; };
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// module matrix (incl. the 4-module quiet zone) from the generator's SVG ("M<x> <y>h1v1h-1z" per dark module)
function grid(svg) {
  const n = Number((/viewBox="0 0 (\d+)/.exec(svg) || [])[1] || 0), G = Array.from({ length: n }, () => new Uint8Array(n));
  for (const m of svg.matchAll(/M(\d+) (\d+)h1v1h-1z/g)) G[+m[2]][+m[1]] = 1;
  return G;
}
const version = (G) => (G.length - 8 - 17) / 4;
// grayscale w×h frame; inverse map pixel → module: rotation `ang` about (cx, cy), module size `mod` px, keystone `persp`
// (relative scale change from the code's centre row to its edge rows), optional mirror and seeded additive noise
function render(G, { w = 640, h = 480, mod = 4, ang = 0, persp = 0, cx = w / 2, cy = h / 2, dark = 20, light = 235, noise = 0, mirror = false } = {}) {
  const n = G.length, out = new Uint8Array(w * h), c = Math.cos(ang), s = Math.sin(ang);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let dx = x - cx, dy = y - cy;
    const f = 1 + (persp * dy) / (n * mod);
    dx /= f; dy /= f;
    let u = (c * dx + s * dy) / mod + n / 2;
    const v = (-s * dx + c * dy) / mod + n / 2;
    if (mirror) u = n - u;
    const i = Math.floor(u), j = Math.floor(v);
    let val = i >= 0 && j >= 0 && i < n && j < n && G[j][i] ? dark : light;
    if (noise) val = Math.max(0, Math.min(255, val + (rnd() - 0.5) * noise));
    out[y * w + x] = val;
  }
  return out;
}
// flip k data modules (never finder / timing / separator areas), seeded
function damage(G, k, s) {
  reseed(s);
  const n = G.length, N = n - 8, H = G.map((r) => r.slice());
  const fixed = (X, Y) => (X < 9 && Y < 9) || (X >= N - 8 && Y < 9) || (X < 9 && Y >= N - 8) || X === 6 || Y === 6;
  for (let f = 0; f < k;) {
    const X = Math.floor(rnd() * N), Y = Math.floor(rnd() * N);
    if (fixed(X, Y)) continue;
    H[Y + 4][X + 4] ^= 1;
    f++;
  }
  return H;
}
const outcome = (r, want) => (r === want ? "ok" : r == null || r === "" ? "none" : "WRONG");

try {
  const genSrc = S.extractFn(fs.readFileSync(path.join(ROOT, "src", "legacy", "15-mcpj-project-helpers.js"), "utf8"), "mcQR");
  const decoderSrc = DEC_CONSTS.map((k) => constAt(js, k)).join("\n") + "\n" + DEC_FUNCS.map((n) => S.extractFn(js, n)).join("\n");
  const { mcQR, mcQRDec } = load(decoderSrc, genSrc);
  const fnGen = (() => { const c = vm.createContext({ TextEncoder }); vm.runInContext(S.extractFn(js, "mcQR") + "\n;globalThis.__q=mcQR;", c); return c.__q; })();
  const TICKET = "https://dashboard.muamalahcircle.my.id/acara/abcdefgh12345678?c=ABC123";
  const SHORTEST_TICKET = "http://a.id/acara/abcdefgh?c=ABCDEF"; // token ≥ 8 chars, 6-char code, unrealistically short origin

  R.section("A. Round-trip with the application's own generator (straight frame, 640×480)");
  const payloads = [
    ["1 byte (v1)", "A", 1],
    ["14 bytes (v1 maximum)", "12345678901234", 1],
    ["shortest possible ticket URL", SHORTEST_TICKET, null],
    ["production-like ticket URL", TICKET, null],
    ["120 bytes", "x".repeat(120), null],
    ["213 bytes (v10 maximum of mcQR)", "z".repeat(213), 10],
    ["UTF-8 payload", "Sesi ✅ Ä — tiket", null],
  ];
  const vers = {};
  for (const [label, p, wantV] of payloads) {
    const svg = mcQR(p, 0), G = grid(svg), v = version(G), mod = Math.max(2, Math.floor(400 / G.length));
    vers[label] = v;
    const r = mcQRDec(render(G, { mod }), 640, 480);
    R.ok(r === p && (wantV == null || v === wantV), "A-" + label, `${label}: v${v} decodes to the exact payload`, outcome(r, p));
    R.ok(fnGen(p, 0) === svg, "A-gen-" + label, `${label}: dashboard (Fn) and server mcQR produce the identical QR`);
  }
  R.ok(mcQR("z".repeat(214), 0) === "", "A-capacity", "payload above v10 capacity: generator returns no QR (documented generator limit, not a decoder failure)");
  R.ok(vers["shortest possible ticket URL"] >= 2 && vers["production-like ticket URL"] >= 4, "A-ticket-version", "every ticket QR is version ≥ 2 (has an alignment pattern); production-length tickets are ≥ v4", JSON.stringify(vers));

  R.section("B. Geometry, scale, contrast (production-like ticket URL)");
  const GT = grid(mcQR(TICKET, 0));
  const deg = Math.PI / 180;
  for (const [label, o] of [
    ["rotated 15°", { ang: 15 * deg }], ["rotated 37°", { ang: 37 * deg }], ["rotated 90°", { ang: 90 * deg }], ["rotated 180°", { ang: 180 * deg }],
    ["3 px modules", { mod: 3 }], ["8 px modules", { mod: 8 }], ["keystone 0.2", { persp: 0.2 }], ["keystone 0.3", { persp: 0.3 }],
    ["mirrored", { mirror: true }], ["low contrast + noise", { dark: 100, light: 160, noise: 30 }], ["off-centre", { cx: 200, cy: 160, mod: 3 }],
  ]) {
    reseed(7);
    const r = mcQRDec(render(GT, { mod: 4, ...o }), 640, 480);
    R.ok(r === TICKET, "B-" + label, `${label}: decodes the exact ticket URL`, outcome(r, TICKET));
  }
  {
    const g = render(GT, { w: 480, h: 360, mod: 3 });
    R.ok(mcQRDec(g, 480, 360) === TICKET, "B-480", "frame at the scanner's working size (longest side 480 px) decodes");
    const t0 = performance.now();
    for (let i = 0; i < 3; i++) mcQRDec(g, 480, 360);
    R.measure("B-time-480x360", "decode time per 480×360 frame in Node on this machine (ms, informative only; phones differ)", Math.round((performance.now() - t0) / 3));
  }

  R.section("C. Error correction (Reed–Solomon) and no false decode");
  for (const k of [1, 3, 6]) {
    const res = Array.from({ length: 10 }, (_, t) => outcome(mcQRDec(render(damage(GT, k, 100 + 31 * t + k), { mod: 4 }), 640, 480), TICKET));
    R.ok(res.every((x) => x === "ok"), "C-damage-" + k, `${k} damaged data module(s), 10 seeds: all decode exactly`, res.join(","));
  }
  for (const k of [40, 80]) {
    const res = Array.from({ length: 10 }, (_, t) => outcome(mcQRDec(render(damage(GT, k, 500 + 31 * t + k), { mod: 4 }), 640, 480), TICKET));
    R.ok(!res.includes("WRONG"), "C-heavy-" + k, `${k} damaged modules (beyond correction), 10 seeds: never a different text (exact or nothing)`, res.join(","));
  }

  R.section("D. Malformed input and decoding failure (must return nothing, never throw, never invent text)");
  let fp = 0;
  for (let t = 0; t < 10; t++) {
    reseed(900 + t);
    const g = new Uint8Array(640 * 480);
    for (let i = 0; i < g.length; i++) g[i] = (rnd() * 256) | 0;
    if (mcQRDec(g, 640, 480)) fp++;
  }
  R.ok(fp === 0, "D-noise", "10 random-noise frames: nothing decoded", "false positives: " + fp);
  const half = render(GT, { mod: 4 });
  for (let y = 0; y < 480; y++) for (let x = 320; x < 640; x++) half[y * 640 + x] = 235;
  for (const [label, g, w, h] of [
    ["all white", new Uint8Array(640 * 480).fill(255), 640, 480], ["all black", new Uint8Array(640 * 480), 640, 480],
    ["1×1 frame", new Uint8Array(1), 1, 1], ["0×0 frame", new Uint8Array(0), 0, 0], ["code cut in half", half, 640, 480],
  ]) {
    let r, err = "";
    try { r = mcQRDec(g, w, h); } catch (e) { err = e.message; }
    R.ok(!err && !r, "D-" + label, `${label}: returns nothing without throwing`, err || JSON.stringify(r));
  }

  R.section("E. Documented limits (asserted as 'nothing decoded', recorded as measurement)");
  {
    const G1 = grid(mcQR("A", 0)), res = [0, 0.05, 0.1, 0.2, 0.4].map((pp) => pp + ":" + outcome(mcQRDec(render(G1, { mod: 8, persp: pp }), 640, 480), "A"));
    R.measure("E-v1-keystone", "v1 code (no alignment pattern) under keystone: tolerance ~5–10 %, then nothing is decoded", res.join(" "));
    R.ok(!res.some((x) => x.endsWith("WRONG")), "E-v1-safe", "v1 beyond its keystone tolerance: nothing decoded, never a wrong text");
    const res4 = [0.4, 0.6].map((pp) => pp + ":" + outcome(mcQRDec(render(GT, { mod: 4, persp: pp }), 640, 480), TICKET));
    R.measure("E-ticket-keystone", "ticket (v4) beyond ~30 % keystone", res4.join(" "));
    R.ok(!res4.some((x) => x.endsWith("WRONG")), "E-ticket-safe", "ticket beyond its keystone tolerance: nothing decoded, never a wrong text");
  }

  R.section("F. Scanner wiring in the dashboard (static, decoded Fn)");
  const scan = uniqueSlice(js, "async function mcXScan(", "\n/* MCFITUR-52b");
  const dec = DEC_FUNCS.map((n) => S.extractFn(js, n)).join("\n");
  R.ok(scan.includes('"BarcodeDetector"in window&&(det=new BarcodeDetector') && scan.includes("if(det){const rs=await det.detect(v);") && scan.includes("return mcQRDec(g,w,h)"), "F-fallback", "BarcodeDetector is used when present; otherwise the frame goes to mcQRDec");
  R.ok(scan.includes("Math.min(1,480/Math.max(vw,vh))"), "F-downscale", "fallback frames are scaled to a longest side of at most 480 px");
  R.ok(scan.includes("setTimeout(loop,det?350:250)") && scan.includes("if(!box.dataset.on||!document.body.contains(v)){s.getTracks().forEach(z=>z.stop());return}"), "F-loop", "one self-rescheduling loop (350 ms / 250 ms after each read); stops and releases the camera when closed or removed");
  R.ok(scan.includes("if(val&&val!==last){last=val;") && scan.includes('setTimeout(()=>last="",4e3)'), "F-dedup", "the same code is marked at most once per 4 s by one scanner (existing behaviour)");
  R.ok(!/fetch\(|(?<![\w$.])T\(|setInterval|setTimeout|localStorage|sessionStorage|addEventListener|XMLHttpRequest/.test(dec), "F-decoder-pure", "decoder: no request, timer, storage or listener (CPU only)");
  R.ok(!/fetch\(|(?<![\w$.])T\(/.test(scan), "F-scan-no-request", "scanner itself sends nothing; marking goes through the existing mark() callback");

  R.section("G. Mutation (the checks above are not vacuous)");
  {
    const anchor = "if(!bad)return c;";
    if (decoderSrc.split(anchor).length !== 2) throw new Error("mutation anchor drift: " + anchor);
    const mut = load(decoderSrc.replace(anchor, "return c;"), genSrc);
    const res = Array.from({ length: 10 }, (_, t) => outcome(mut.mcQRDec(render(damage(GT, 3, 100 + 31 * t + 3), { mod: 4 }), 640, 480), TICKET));
    R.ok(res.some((x) => x !== "ok"), "G-no-rs", "mutant without Reed–Solomon correction is detected by C-damage-3", res.join(","));
  }
} catch (e) {
  R.ok(false, "HARNESS", "harness error (anchor drift or sandbox failure)", String(e && e.stack).split("\n").slice(0, 3).join(" | "));
}
R.finish({ suite: "REC-02A-qr-decoder", source: app.source, decodedSha256: app.decodedSha256 }, opts.json);
