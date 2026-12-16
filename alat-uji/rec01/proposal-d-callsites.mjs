// REC-01 proposal D (INACTIVE) — reviewed frontend call-site inventory for the historical timer / request assertions
// (test-t3 "no new timers / polling" + "no new request call sites", test-t4 "22./23.", test-t5 "39. no new timers…").
// Those assertions compare raw counts with MCFITUR-30. This check replaces "count unchanged" by "every call site that is
// not in the reference is individually human-reviewed" (revision 3):
//   - reference Fn = decoded src/legacy/11-asset-Fn-app-js.js at the pinned Track H commit d8b5970 (= MCFITUR-31 Fn
//     1dfa6e81…); inside the gate the reference artifact's Fn is used and must hash to the same pinned value;
//   - MANIFEST BINDING: manifest.reference / referenceFn must equal the pinned reference, manifest.candidateFn must equal the
//     sha256 of the decoded candidate Fn under evaluation (no exception for any candidate: a changed Fn needs a re-reviewed
//     manifest);
//   - CALL-SITE IDENTITY for every setTimeout( setInterval( fetch( T( call: the exact call expression (no whitespace
//     normalisation) is extracted by a scanner that skips strings, template literals, comments and regular-expression
//     literals and requires matching ( ) [ ] { } delimiters (any mismatch or a backslash in code = extraction failure);
//     identity = sha256(kind \0 owner \0 guard \0 expression), owner = "<nearest preceding named function declaration>>
//     <nearest preceding named definition>", guard = up to 100 characters of the statement before the call;
//   - setInterval( and fetch( keep "count = reference" AND every setInterval / fetch site whose identity is not in the
//     reference needs a reviewed entry (same-count replacements of duration, callback, endpoint or method are rejected);
//   - every manifest entry is re-derived: its sha256 must equal the digest of its own kind / owner / guard / expression, and
//     method / endpoint must equal the values derived from its expression; entries need metadata and a human approval.
// Error messages start with a category (BINDING / EXTRACTION / COUNT / UNREVIEWED / STALE / ENTRY / APPROVAL) so negative
// tests can require the specific rejection reason.
// usage: node alat-uji/rec01/proposal-d-callsites.mjs [--manifest FILE]   → check + negative tests (exit 0 / 1; 2 = no manifest)
//        node alat-uji/rec01/proposal-d-callsites.mjs --emit               → candidate call sites as JSON (for review only)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { loadAppJs, DEFAULT_FRAGMENT, ROOT } from "./lib.mjs";

export const REFERENCE_COMMIT = "d8b59708417d5a96c2929a80ebd82c4c11c2b489";
export const REFERENCE_FN_SHA256 = "1dfa6e814bcac0cfd9488f1bb24a96fe1ac09de14c68ff745c2a65cccfc0581a";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const MANIFEST_DEFAULT = path.join(HERE, "proposal-d-callsites.json");
const FRAG = "src/legacy/11-asset-Fn-app-js.js";
export const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
export const KINDS = { setTimeout: /setTimeout\(/g, setInterval: /setInterval\(/g, fetch: /\bfetch\(/g, T: /(?<![\w$.])T\(/g };
const COUNTED = ["setInterval", "fetch"]; // count must also equal the reference (no new interval / fetch at all)
const REQUEST = new Set(["T", "fetch"]);
const cnt = (s, re) => (s.match(re) || []).length;
const HEX = /^[0-9a-f]{64}$/;

export function fnAt(rev) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "rec01-d-")), f = path.join(d, "fn.js");
  try { fs.writeFileSync(f, execFileSync("git", ["show", `${rev}:${FRAG}`], { cwd: ROOT, maxBuffer: 1 << 26 })); return loadAppJs({ fragment: f }).js; }
  finally { fs.rmSync(d, { recursive: true, force: true }); }
}

const REGEX_PREV = new Set([..."(,=:[!&|?{};+-*%<>~^"]);
const REGEX_WORDS = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
// From the "(" at `open`: index of the matching ")" and of the first top-level ",". Returns null (extraction failure) when
// the delimiters do not match, a backslash appears in code, a string / regex / comment is unterminated, or the call is
// longer than 20 000 characters.
export function scanCall(js, open, { limit = 20000, visit } = {}) {
  const frames = [{ t: "code", d: [] }]; // d = open delimiter stack of this code frame
  let comma = -1, prev = "", word = "";
  for (let i = open; i < js.length && i - open < limit; i++) {
    const ch = js[i], f = frames[frames.length - 1];
    const depth = frames.length === 1 ? f.d.length : -1;
    if (f.t === "tpl") {
      if (ch === "\\") i++;
      else if (ch === "`") { visit?.(ch, i, depth); frames.pop(); }
      else if (ch === "$" && js[i + 1] === "{") { frames.push({ t: "code", d: ["${"] }); i++; prev = "{"; }
      continue;
    }
    if (/\s/.test(ch)) continue;
    if (ch === '"' || ch === "'") {
      const start = i;
      i++; while (i < js.length && js[i] !== ch) { if (js[i] === "\\") i++; if (js[i] === "\n") return null; i++; }
      if (i >= js.length) return null;
      if (visit) visit(js.slice(start, i + 1), start, depth);
      prev = ch; word = ""; continue;
    }
    if (ch === "`") { visit?.(ch, i, depth); frames.push({ t: "tpl" }); prev = "`"; word = ""; continue; }
    if (ch === "/" && js[i + 1] === "/") { const e = js.indexOf("\n", i); if (e < 0) return null; i = e; continue; }
    if (ch === "/" && js[i + 1] === "*") { const e = js.indexOf("*/", i + 2); if (e < 0) return null; i = e + 1; continue; }
    if (ch === "/" && (prev === "" || REGEX_PREV.has(prev) || REGEX_WORDS.has(word))) {
      const start = i;
      let cls = false; i++;
      for (; i < js.length; i++) { const c = js[i]; if (c === "\n") return null; if (c === "\\") { i++; continue; } if (c === "[") cls = true; else if (c === "]") cls = false; else if (c === "/" && !cls) break; }
      if (i >= js.length) return null;
      while (/[a-z]/i.test(js[i + 1] || "")) i++;
      if (visit) visit(js.slice(start, i + 1), start, depth);
      prev = "/re"; word = ""; continue;
    }
    if (ch === "\\") return null; // a backslash outside a string / regex / template proves a mis-scan
    if (/[\w$]/.test(ch)) {
      if (visit) {
        const start = i;
        while (/[\w$]/.test(js[i + 1] || "")) i++;
        word = js.slice(start, i + 1);
        visit(word, start, depth);
      } else word = /[\w$]/.test(prev) ? word + ch : ch;
      prev = ch; continue;
    }
    visit?.(ch, i, depth);
    word = ""; prev = ch;
    if (ch === "(" || ch === "[" || ch === "{") f.d.push(ch);
    else if (ch === ")" || ch === "]" || ch === "}") {
      const want = { ")": "(", "]": "[", "}": "{" }[ch], top = f.d[f.d.length - 1];
      if (ch === "}" && top === "${" && f.d.length === 1) { frames.pop(); prev = "}"; continue; }
      if (top !== want) return null;
      f.d.pop();
      if (frames.length === 1 && f.d.length === 0) return ch === ")" ? { end: i, comma } : null;
    } else if (ch === "," && frames.length === 1 && f.d.length === 1 && comma < 0) comma = i;
  }
  return null;
}

const DEF = /function\s*\*?\s*([\w$]+)\s*\(|([\w$]+)\s*=\s*(?:async\s*)?(?:\([^()]*\)|[\w$]+)\s*=>|([\w$]+)\s*:\s*(?:async\s*)?(?:function\b|\([^()]*\)\s*=>)/g;
const NAMED = /(?:^|[^\w$.])function\s*\*?\s*([\w$]+)\s*\(/g;
function owners(js) {
  const d = [], n = [];
  for (const m of js.matchAll(DEF)) d.push([m.index, m[1] || m[2] || m[3]]);
  for (const m of js.matchAll(NAMED)) n.push([m.index, m[1]]);
  return { d, n };
}
function lastBefore(list, i) { let lo = 0, hi = list.length - 1, r = null; while (lo <= hi) { const mid = (lo + hi) >> 1; if (list[mid][0] < i) { r = list[mid][1]; lo = mid + 1; } else hi = mid - 1; } return r; }
function ownerAt(defs, i) { const outer = lastBefore(defs.n, i) || "(top level)", near = lastBefore(defs.d, i) || outer; return near === outer ? outer : outer + ">" + near; }

// method / endpoint derived from a complete call expression ("-" for timers)
export function deriveRequest(kind, expression) {
  if (!REQUEST.has(kind)) return { method: "-", endpoint: "-" };
  const open = expression.indexOf("("), sc = scanCall(expression, open);
  if (!sc || sc.end !== expression.length - 1) return null;
  const endpoint = expression.slice(open + 1, sc.comma > 0 ? sc.comma : sc.end);
  const mm = /\bmethod:\s*((?:[\w$.]+\?)?"[A-Z]+"(?::"[A-Z]+")?)/.exec(sc.comma > 0 ? expression.slice(sc.comma + 1, sc.end) : "");
  return { method: mm ? mm[1].replace(/"/g, "") : "GET", endpoint };
}
export const identity = (kind, owner, guard, expression) => sha([kind, owner, guard, expression].join("\0"));

// every setTimeout( / setInterval( / fetch( / T( call site of an app.js text
export function callSites(js) {
  const defs = owners(js), out = [];
  for (const [kind, re] of Object.entries(KINDS)) for (const m of js.matchAll(re)) {
    const open = m.index + m[0].length - 1, start = open - kind.length, sc = scanCall(js, open);
    let g = start; while (g > 0 && start - g < 100 && !";{}".includes(js[g - 1])) g--;
    const owner = ownerAt(defs, start), guard = js.slice(g, start);
    if (!sc) { out.push({ kind, owner, guard, expression: js.slice(start, start + 120), unbalanced: true, sha256: "", index: start }); continue; }
    const expression = js.slice(start, sc.end + 1), req = deriveRequest(kind, expression);
    out.push({ kind, owner, guard, expression, method: req.method, endpoint: req.endpoint, sha256: identity(kind, owner, guard, expression), index: start });
  }
  return out;
}

// call sites of the candidate whose identity is not in the reference (multiset difference)
export function addedCallSites(aFn, rFn) {
  const R = new Map();
  for (const s of callSites(rFn)) if (!s.unbalanced) R.set(s.sha256, (R.get(s.sha256) || 0) + 1);
  const out = [];
  for (const s of callSites(aFn)) { if (s.unbalanced) continue; const n = R.get(s.sha256) || 0; if (n > 0) R.set(s.sha256, n - 1); else out.push(s); }
  return out;
}

// K2 (REC-01, owner-approved): canonical reference compatibility. True ONLY when the reference Fn hashes to the trusted
// pinned digest AND the evaluated decoded Fn is exactly identical to it — then no call site exists outside the reference
// and there is nothing for a manifest to approve. Not based on file name, mode or commit label; any other Fn (even one
// character different) or an unpinned reference returns false and must pass callSiteErrors() with a bound manifest.
export function isPinnedReferenceFn(aFn, rFn) {
  return typeof aFn === "string" && typeof rFn === "string" && sha(rFn) === REFERENCE_FN_SHA256 && aFn === rFn && sha(aFn) === REFERENCE_FN_SHA256;
}

const META = ["introducedBy", "purpose", "trigger", "execution", "resources"];
export function callSiteErrors(aFn, rFn, manifest) {
  const errs = [], aSha = sha(aFn);
  // 1. binding to the pinned reference and to the candidate under evaluation
  if (sha(rFn) !== REFERENCE_FN_SHA256) errs.push(`BINDING: reference Fn ${sha(rFn).slice(0, 12)} ≠ pinned ${REFERENCE_FN_SHA256.slice(0, 12)}`);
  if (!manifest || typeof manifest !== "object" || !Array.isArray(manifest.sites) || !manifest.sites.length) return [...errs, "ENTRY: reviewed call-site manifest missing or empty"];
  if (manifest.reference !== REFERENCE_COMMIT) errs.push(`BINDING: manifest.reference ${String(manifest.reference).slice(0, 12)} ≠ pinned reference commit ${REFERENCE_COMMIT.slice(0, 12)}`);
  if (manifest.referenceFn !== REFERENCE_FN_SHA256) errs.push(`BINDING: manifest.referenceFn ${String(manifest.referenceFn).slice(0, 12)} ≠ pinned reference Fn ${REFERENCE_FN_SHA256.slice(0, 12)}`);
  if (!HEX.test(String(manifest.candidateFn || ""))) errs.push("BINDING: manifest.candidateFn missing or malformed");
  else if (manifest.candidateFn !== aSha) errs.push(`BINDING: manifest.candidateFn ${manifest.candidateFn.slice(0, 12)} ≠ evaluated candidate Fn ${aSha.slice(0, 12)} (manifest reviewed for another Fn)`);
  // 2. complete extraction of every call site
  for (const [n, js] of [["candidate", aFn], ["reference", rFn]]) for (const s of callSites(js)) if (s.unbalanced) errs.push(`EXTRACTION: incomplete ${s.kind} call in ${n} at ${s.index} (${s.owner}): ${s.expression.slice(0, 60)}`);
  // 3. no new setInterval / fetch at all
  for (const k of COUNTED) { const a = cnt(aFn, KINDS[k]), r = cnt(rFn, KINDS[k]); if (a !== r) errs.push(`COUNT: ${k}( ${a} ≠ reference ${r} (no new ${k} allowed)`); }
  // 4. every entry re-derived from its own fields
  for (const e of manifest.sites) {
    const id = String(e && e.sha256).slice(0, 12);
    if (!e || !KINDS[e.kind] || !HEX.test(e.sha256 || "") || [e.owner, e.guard, e.expression, e.method, e.endpoint].some((x) => typeof x !== "string") || !e.owner || !e.expression || META.some((k) => !String(e[k] || "").trim())) { errs.push(`ENTRY: incomplete manifest entry ${id} ${JSON.stringify(e).slice(0, 60)}`); continue; }
    if (identity(e.kind, e.owner, e.guard, e.expression) !== e.sha256) errs.push(`ENTRY: ${id} digest does not match its kind / owner / guard / expression`);
    const d = deriveRequest(e.kind, e.expression);
    if (!d) errs.push(`ENTRY: ${id} expression is not one complete ${e.kind}( call`);
    else if (d.method !== e.method || d.endpoint !== e.endpoint) errs.push(`ENTRY: ${id} mislabelled: method/endpoint ${e.method} ${e.endpoint.slice(0, 40)} ≠ derived ${d.method} ${d.endpoint.slice(0, 40)}`);
    if (!String(e.approval || "").trim() || /^PENDING/i.test(String(e.approval).trim())) errs.push(`APPROVAL: entry ${id} (${e.kind} in ${e.owner}) has no human approval reference`);
  }
  // 5. reviewed set = added set (multiset)
  const added = addedCallSites(aFn, rFn), byId = new Map(added.map((s) => [s.sha256, s]));
  const A = new Map(), Rv = new Map();
  for (const s of added) A.set(s.sha256, (A.get(s.sha256) || 0) + 1);
  for (const e of manifest.sites) if (e && HEX.test(e.sha256 || "")) Rv.set(e.sha256, (Rv.get(e.sha256) || 0) + 1);
  for (const [h, n] of A) if (n > (Rv.get(h) || 0)) { const s = byId.get(h); errs.push(`UNREVIEWED: ${s.kind} call site (${n - (Rv.get(h) || 0)}×) ${s.method} ${s.endpoint.slice(0, 50)} in ${s.owner}: ${s.expression.slice(0, 70)} [${h.slice(0, 12)}]`); }
  for (const [h, n] of Rv) if ((A.get(h) || 0) < n) errs.push(`STALE: reviewed call site ${h.slice(0, 12)} not found among the added call sites`);
  return errs;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const rFn = fnAt(REFERENCE_COMMIT), aFn = loadAppJs({ fragment: DEFAULT_FRAGMENT }).js;
  if (process.argv.includes("--emit")) {
    const all = callSites(aFn);
    console.log(JSON.stringify({ reference: REFERENCE_COMMIT, referenceFn: sha(rFn), candidateFn: sha(aFn), unbalanced: all.filter((s) => s.unbalanced).length, sites: addedCallSites(aFn, rFn).map(({ index, ...s }) => s) }, null, 1));
    process.exit(0);
  }
  const mi = process.argv.indexOf("--manifest"), MANIFEST = mi > 0 ? path.resolve(process.argv[mi + 1]) : MANIFEST_DEFAULT;
  if (!fs.existsSync(MANIFEST)) { console.log(`NOT RUN  reviewed manifest ${path.relative(ROOT, MANIFEST)} absent (proposal inactive; create it from docs/rec01-proposals/D-callsites-manifest.PROPOSED.json after human review)`); process.exit(2); }
  const man = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  let pass = 0, fail = 0;
  const t = (ok, label, info = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"}  ${label}${info ? "  — " + info : ""}`); };
  const has = (errs, re) => errs.find((e) => re.test(e));
  // expect: the specific rejection `re` is present (and, for semantic tests, no BINDING error, so the rejection is not
  // merely caused by the changed candidate digest)
  const expect = (label, errs, re, semantic) => {
    const hit = has(errs, re), bind = semantic && has(errs, /^BINDING:/);
    t(!!hit && !bind, label, hit ? hit.slice(0, 150) + (bind ? "  ✗ also BINDING: " + bind : "") : "NOT REJECTED for the expected reason; got: " + (errs[0] || "no error"));
  };

  console.log("== A. candidate");
  const e0 = callSiteErrors(aFn, rFn, man);
  t(e0.length === 0, "candidate accepted: manifest bound to reference + candidate Fn, every added call site reviewed", e0.slice(0, 3).join(" | "));
  t(sha(aFn) === man.candidateFn, "decoded candidate Fn = manifest.candidateFn (the Fn the manifest was reviewed for)", `${sha(aFn).slice(0, 12)} vs ${String(man.candidateFn).slice(0, 12)}`);

  console.log("== B. digest binding (manifest identity fields) + K2 canonical reference — reusable for any future Fn / manifest");
  for (const [name, m, re] of [
    ["manifest.candidateFn missing", { ...man, candidateFn: undefined }, /^BINDING: manifest\.candidateFn missing/],
    ["manifest.candidateFn malformed", { ...man, candidateFn: "836be894" }, /^BINDING: manifest\.candidateFn missing or malformed/],
    ["manifest.candidateFn of another Fn (stale manifest)", { ...man, candidateFn: REFERENCE_FN_SHA256 }, /^BINDING: manifest\.candidateFn .* ≠ evaluated candidate/],
    ["manifest.reference missing", { ...man, reference: undefined }, /^BINDING: manifest\.reference /],
    ["manifest.reference of another commit", { ...man, reference: "cc34fcd" + REFERENCE_COMMIT.slice(7) }, /^BINDING: manifest\.reference /],
    ["manifest.referenceFn wrong", { ...man, referenceFn: sha(aFn) }, /^BINDING: manifest\.referenceFn /],
  ]) expect(`binding rejected: ${name}`, callSiteErrors(aFn, rFn, m), re, false);
  expect("binding rejected: reference Fn not the pinned one", callSiteErrors(aFn, rFn + " ", man), /^BINDING: reference Fn /, false);
  expect("binding rejected: candidate Fn changed, manifest not re-reviewed", callSiteErrors(aFn + ";", rFn, man), /^BINDING: manifest\.candidateFn .* ≠ evaluated candidate/, false);
  // K2 canonical reference compatibility: only the verified pinned reference Fn itself is accepted without a manifest
  t(isPinnedReferenceFn(rFn, rFn), "K2 canonical: the verified pinned reference Fn evaluated against itself needs no manifest");
  { const m = rFn + ";"; t(!isPinnedReferenceFn(m, rFn) && /^BINDING: manifest\.candidateFn/.test(callSiteErrors(m, rFn, man)[0] || ""), "K2 no bypass: reference Fn modified by one character is not canonical and is rejected by manifest binding", (callSiteErrors(m, rFn, man)[0] || "").slice(0, 90)); }
  t(!isPinnedReferenceFn(rFn + " ", rFn + " "), "K2 no bypass: an unpinned (invalid) reference evaluated against itself is not canonical");
  t(!isPinnedReferenceFn(rFn, rFn + " ") && !isPinnedReferenceFn(aFn, rFn), "K2 no bypass: tampered reference, or the REC-01 candidate Fn, is not canonical");

  // Section C is a REC-01-specific regression set: its anchors (kendali/checkin, mc19Ping, daftar-opsi, …) come from Fn
  // 836be894…. On a future Fn a missing anchor makes the test FAIL ("could not be built") — it must then be re-anchored by
  // a reviewer, never skipped. Sections B and D validate any manifest / Fn generically.
  console.log("== C. call-site semantics — REC-01-specific regression mutants (manifest re-bound to each mutant's digest — TEST ONLY — so only the semantic check can reject)");
  const once = (from, to, src = aFn) => (src.split(from).length === 2 ? src.replace(from, to) : null);
  const deb = /l\.oninput=t=>\{t\.target\.matches\("\[data-mc44q\]"\)&&\(clearTimeout\(qT\),/.exec(aFn)?.[0];
  const KC = 'T("kendali/checkin",{fresh:!0})';
  const HARIH = /mc36Tick\(mc36h\)\},2e4\)/.exec(aFn)?.[0];
  const mutants = [
    ["new setInterval", aFn + "\n;setInterval(()=>0,1e3);", /^COUNT: setInterval\( 16 ≠ reference 15/],
    ["new fetch(", aFn + "\n;fetch('/api/x');", /^COUNT: fetch\( 10 ≠ reference 9/],
    ["new request call site T(", aFn + '\n;T("rec01/extra");', /^UNREVIEWED: T .*GET "rec01\/extra"/],
    ["reviewed setTimeout duplicated in the same scope", once("setTimeout(()=>i.judul.focus(),30)", "setTimeout(()=>i.judul.focus(),30),setTimeout(()=>i.judul.focus(),30)"), /^UNREVIEWED: setTimeout .*in zl>onsubmit/],
    ["debounce without clearTimeout", deb ? once(deb, deb.replace("clearTimeout(qT),", "")) : null, /^UNREVIEWED: setTimeout .*in zl>oninput/],
    ["T endpoint replaced, same count (kendali/checkin → kendali/checkout)", once(KC, 'T("kendali/checkout",{fresh:!0})'), /^UNREVIEWED: T .*GET "kendali\/checkout" in mc43KTab/],
    ["T method replaced, same count (PUT → POST kendali/checkin)", once('T("kendali/checkin",{method:"PUT"', 'T("kendali/checkin",{method:"POST"'), /^UNREVIEWED: T .*POST "kendali\/checkin" in mc43KTab>onsubmit/],
    ["T relocated to an unrelated function", (() => { const x = once(KC, "null"); return x && once("function mcSData(){", "function mcSData(){void 0&&" + KC + ";", x); })(), /^UNREVIEWED: T .*"kendali\/checkin" in mcSData/],
    ["T replaced by a same-prefix call (projects/${a}/acara → projects/${a}/akses)", once("T(`projects/${a}/acara`,{method:\"POST\",body:{newToken:!0}})", "T(`projects/${a}/akses`,{method:\"POST\",body:{newToken:!0}})"), /^UNREVIEWED: T .*POST `projects\/\$\{a\}\/akses`/],
    ["setInterval duration replaced, same count (mc19Ping 6e4 → 6e3)", once("setInterval(mc19Ping,6e4)", "setInterval(mc19Ping,6e3)"), /^UNREVIEWED: setInterval .*setInterval\(mc19Ping,6e3\)/],
    ["setInterval callback replaced, same count (mc19Ping → we)", once("setInterval(mc19Ping,6e4)", "setInterval(we,6e4)"), /^UNREVIEWED: setInterval .*setInterval\(we,6e4\)/],
    ["approved MCFITUR-36 Hari H interval changed (2e4 → 2e3)", HARIH ? once(HARIH, HARIH.replace("2e4", "2e3")) : null, /^UNREVIEWED: setInterval .*mc36Poll\("harih"|^UNREVIEWED: setInterval .*harih/],
    ["fetch endpoint replaced, same count (daftar-opsi → daftar-opsi2)", once('fetch("/api/public/daftar-opsi")', 'fetch("/api/public/daftar-opsi2")'), /^UNREVIEWED: fetch .*GET "\/api\/public\/daftar-opsi2"/],
    ["fetch method replaced, same count (public/daftar POST → PUT)", once('fetch("/api/public/daftar",{method:"POST"', 'fetch("/api/public/daftar",{method:"PUT"'), /^UNREVIEWED: fetch .*PUT "\/api\/public\/daftar"/],
    ["incomplete (unbalanced) call extraction", aFn + '\n;T("rec01/x",', /^EXTRACTION: incomplete T call in candidate/],
    ["new call whose argument holds a regex with ')' (regex literal skipped, not truncated)", aFn + "\n;T(/\\)/.source,{method:\"POST\"});", /^UNREVIEWED: T .*POST \/\\\)\/\.source/],
  ];
  for (const [name, mFn, re] of mutants) {
    if (!mFn) { t(false, `semantic mutant rejected: ${name}`, "mutant could not be built (anchor not found exactly once)"); continue; }
    expect(`semantic mutant rejected: ${name}`, callSiteErrors(mFn, rFn, { ...man, candidateFn: sha(mFn) }), re, true);
  }

  console.log("== D. manifest entry integrity — reusable for any future manifest");
  const iT = man.sites.findIndex((e) => e.kind === "T" && e.method !== "GET"), iS = man.sites.findIndex((e) => e.kind === "setTimeout");
  const edit = (i, patch) => ({ ...man, sites: man.sites.map((e, j) => (j === i ? { ...e, ...patch } : e)) });
  const rehash = (i, patch) => { const e = { ...man.sites[i], ...patch }; e.sha256 = identity(e.kind, e.owner, e.guard, e.expression); return { ...man, sites: man.sites.map((x, j) => (j === i ? e : x)) }; };
  for (const [name, m, re] of [
    ["empty manifest", { ...man, sites: [] }, /^ENTRY: reviewed call-site manifest missing or empty/],
    ["entry without purpose", edit(0, { purpose: "" }), /^ENTRY: incomplete manifest entry/],
    ["entry without guard field", edit(0, { guard: undefined }), /^ENTRY: incomplete manifest entry/],
    ["entry still pending human approval", edit(0, { approval: "PENDING HUMAN APPROVAL" }), /^APPROVAL: /],
    ["entry with empty approval", edit(0, { approval: "" }), /^APPROVAL: /],
    ["guard altered (digest kept)", edit(iT, { guard: man.sites[iT].guard + "x" }), /^ENTRY: .* digest does not match/],
    ["expression altered (digest kept)", edit(iT, { expression: man.sites[iT].expression.replace("T(", "T( ") }), /^ENTRY: .* digest does not match/],
    ["kind altered (digest kept)", edit(iS, { kind: "setInterval" }), /^ENTRY: .* digest does not match/],
    ["owner altered (digest kept)", edit(iT, { owner: "mcSData" }), /^ENTRY: .* digest does not match/],
    ["method mislabelled", edit(iT, { method: "GET" }), /^ENTRY: .* mislabelled/],
    ["endpoint mislabelled", edit(iT, { endpoint: '"other"' }), /^ENTRY: .* mislabelled/],
    ["entry relabelled with a consistent new digest (owner → mcSData)", rehash(iT, { owner: "mcSData" }), /^STALE: /],
    ["extra (stale) entry", { ...man, sites: [...man.sites, rehash(iS, { guard: "x" }).sites[iS]] }, /^STALE: /],
    ["entry removed (one reviewed site missing)", { ...man, sites: man.sites.slice(1) }, /^UNREVIEWED: /],
  ]) expect(`bad manifest rejected: ${name}`, callSiteErrors(aFn, rFn, m), re, false);

  console.log("== E. documented heuristic limits (INFO — demonstrations, not counted as PASS)");
  const R0 = "function f(){a(()=>{T(\"x\")});b(()=>{})}", R1 = "function f(){a(()=>{});b(()=>{T(\"x\")})}";
  console.log(`INFO  L1 call moved between two anonymous callbacks of the same owner with an identical guard: added sites = ${addedCallSites(R1, R0).length} → NOT detected (false acceptance possible)`);
  const pad = "q".repeat(120), G0 = `function f(){if(a&&${pad})T("x")}`, G1 = `function f(){if(b&&${pad})T("x")}`;
  console.log(`INFO  L2 change in the statement more than 100 characters before the call: added sites = ${addedCallSites(G1, G0).length} → NOT detected (false acceptance possible)`);
  const Q = 'function f(){setTimeout(()=>{if(a)/"/.test(b)&&go()},1)}';
  console.log(`INFO  L3 regex after ')' (if(a)/"/…) is read as division: extraction ${callSites(Q)[0].unbalanced ? "fails → rejected (fail-closed in this example)" : "succeeds with a wrong extent"}; not proven fail-closed for every input`);
  console.log(`\n${pass} PASS / ${fail} FAIL`);
  process.exit(fail ? 1 : 0);
}
