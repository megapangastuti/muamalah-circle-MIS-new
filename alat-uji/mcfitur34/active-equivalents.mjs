// Engineering Gate — Track A equivalents of the historical comparison assertions (Node built-ins only).
//
// The unchanged MCFITUR-31 suites compare the default build with MCFITUR-30 bytes, the historical patch chain or other
// historical builds. Those comparisons stay MANDATORY and keep executing against the historical fixture in Track H
// (run-legacy.mjs --mode historical, 666/0/23). In Track A (dist compatibility mode) they also run against the active
// artifact; while the artifact is canonical they must pass exactly as before. After an approved application change a
// registered historical comparison may legitimately diverge; run-legacy.mjs then accepts the divergence ONLY when it is
// declared in the reviewed registry (historical-only.json "declaredDivergences"), re-verified against the historical
// fixture in the same run, and its Track A equivalent below passes.
//
// Equivalents compare the active artifact with the REFERENCE = the last approved immutable release snapshot (pinned by
// sha256 in historical-only.json "activeReference"; today worker-v2-MCFITUR-31.js). A reviewed change of a frontend
// asset is recorded as a reviewed digest in its divergence declaration ("reviewedAssets"); it is never derived
// automatically from the artifact under test.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import os from "node:os";
import { readProvenance, validateProvenance, LINEAGE } from "../../scripts/source-policy.mjs";
import { pollingEvidenceErrors } from "../mcfitur36/evidence.mjs";
import { digestProfile } from "../mcfitur35a/digest-profile.mjs";
import { callSiteErrors, isPinnedReferenceFn, scanCall } from "../rec01/proposal-d-callsites.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const T31 = path.join(ROOT, "alat-uji", "mcfitur31");
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
// critical-key reads that T2c moved from the non-strict M() fallback to the strict read (test-t2c.mjs "diff T2b → T2c")
const CRITICAL_NON_STRICT = /\bM\(e, "(accreqidx|projidx|vrepidx|daftaridx|aksesreqidx|projtrash|accreq:|projinv:|proj:|vrep:|daftar:|aksesreq:|pjreg:)/g;
const PRESENCE_OFF_LINE = "var MC31_PRESENCE = !1;";

export const EQUIVALENTS = {
  "AE-ASSET-Jn": "decompressed Jn (index.html) equals the reference snapshot, or a reviewed digest declared for an approved change",
  "AE-ASSET-zn": "decompressed zn (CSS) equals the reference snapshot, or a reviewed digest declared for an approved change",
  "AE-ASSET-Fn": "decompressed Fn (app.js) equals the reference snapshot, or a reviewed digest declared for an approved change",
  "AE-ASSET-Hn": "decompressed Hn (knowledge text) equals the reference snapshot, or a reviewed digest declared for an approved change",
  "AE-CLIENT-PATCHES": "every T3/T4/T5 client-patch result present in the reference app.js is still present in the active app.js (no reviewed client fix reverted); T5-7b and (REC-01) T3-15a/b may instead be proven by fresh behavioural evidence on this artifact",
  "AE-LINEAGE": "validated provenance: record matches the artifact bytes and carries the MCFITUR-31 fragment lineage (stage T2c)",
  "AE-PRESENCE-FLAG": "the presence switch is exactly one server line 'var MC31_PRESENCE = !1;' (OFF) and does not occur in app.js",
  "AE-CRITICAL-READS": "no critical-key read reverted to the non-strict M() fallback (count ≤ reference)",
  "AE-POLLING-LIFECYCLE": "MCFITUR-36 (HC25, HC26): without the mcfitur36 polling helpers, app.js listener registrations and the forum / Hari H polling statements equal the reference; with them, exactly one additional listener (the page-lifetime visibilitychange listener of mc36Resume), every reference listener registration still present, forum interval 45e3 with the initial read POST and Hari H 2e4 unchanged, notification and ping statements unchanged, and the focused polling verification (alat-uji/mcfitur36/test-polling.mjs: S01, S02, S09, S13 required among all 25 scenarios / 48 checks, 6/6 mutants) passes on THIS artifact in a fresh run",
  "AE-CLIENT-CALLSITES": "REC-01 (t3 timers/requests, t4 22./23., t5 39.): the human-approved call-site manifest is bound to the pinned reference Fn and to the evaluated candidate Fn digest; every setTimeout( / setInterval( / fetch( / T( call site not in the reference Fn (identity = kind + owner + statement guard + exact call expression; method and endpoint re-derived) is an individually reviewed entry; setInterval( and fetch( counts equal the reference",
  "AE-NOTIF-READS": "MCFITUR-35A (HC24): every raw KV get beyond the reference is the single one inside mc35ReadList (MCFITUR-37A profile, only for the reviewed Qn validated by alat-uji/mcfitur35a/digest-profile.mjs: plus exactly the 1 snapshot read and the 2 approved re-reads in Qn); no new delay/retry construct; M(), U(), the strict-key rule and its cache bypass unchanged and mc35Put delegates strict keys to U(); runtime: successful-path KV counts equal the reviewed expectations, failure paths read each key at most once and schedule no retry delay",
};

// Structural validation of the reviewed divergence declarations. An invalid declaration is never used (neither to accept a
// divergence nor to supply a reviewed asset digest) and makes run-legacy.mjs fail, in both modes. Approval is never
// inferred from an artifact hash: it must be an explicit, non-personal reference (ticket / PR) in the reviewed registry.
const DECLARATION_KEYS = new Set(["suite", "pattern", "reason", "approval", "reviewedAssets"]);
const ASSETS = new Set(["Jn", "zn", "Fn", "Hn"]);
export function declarationErrors(registry, d) {
  const errs = [];
  if (!d || typeof d !== "object" || Array.isArray(d)) return ["declaration is not an object"];
  for (const k of Object.keys(d)) if (!DECLARATION_KEYS.has(k)) errs.push(`unknown field '${k}'`);
  const entry = (registry.assertions || []).find((a) => a.suite === d.suite && a.pattern === d.pattern);
  if (typeof d.suite !== "string" || !registry.suites?.[d.suite]) errs.push(`unknown suite ${JSON.stringify(d.suite)}`);
  if (!entry) errs.push("pattern is not a registered historical assertion of that suite (exact pattern required)");
  else if (entry.class !== "pinned-historical-comparison") errs.push(`${entry.id} is ${entry.class}: may never diverge`);
  for (const k of ["reason", "approval"]) if (typeof d[k] !== "string" || !d[k].trim()) errs.push(`missing ${k}`);
  if (typeof d.approval === "string" && /@/.test(d.approval)) errs.push("approval must be a ticket/PR reference, not personal contact data");
  if (d.reviewedAssets !== undefined) {
    if (!d.reviewedAssets || typeof d.reviewedAssets !== "object" || Array.isArray(d.reviewedAssets)) errs.push("reviewedAssets is not an object");
    else for (const [k, v] of Object.entries(d.reviewedAssets)) {
      if (!ASSETS.has(k)) errs.push(`reviewedAssets: unknown asset '${k}'`);
      if (typeof v !== "string" || !/^[0-9a-f]{64}$/.test(v)) errs.push(`reviewedAssets.${k}: sha256 hex digest required`);
    }
  }
  return errs;
}
// Returns { valid: [declarations], errors: [strings] }.
export function validateDeclarations(registry) {
  const list = registry.declaredDivergences === undefined ? [] : registry.declaredDivergences;
  if (!Array.isArray(list)) return { valid: [], errors: ["declaredDivergences is not an array"] };
  const valid = [], errors = [], seen = new Set();
  list.forEach((d, i) => {
    const e = declarationErrors(registry, d);
    const key = d && d.suite + "\0" + d.pattern;
    if (!e.length && seen.has(key)) e.push("duplicate declaration");
    if (e.length) errors.push(`declaredDivergences[${i}]: ${e.join("; ")}`);
    else { seen.add(key); valid.push(d); }
  });
  return { valid, errors };
}

// REC-01 (T3-15a/b) — validation of the rec01-vrep-behavior.mjs subprocess proof (exported for the transition test and
// alat-uji/rec01/test-validator-proposals.mjs). harnessSha256 is recorded for audit only: it is never compared with a pinned
// value, so a reviewed harness change needs no validator change, and no candidate digest is ever exempted.
export const VREP_LABEL = /^T3-15[ab] /;
const HEX64 = /^[0-9a-f]{64}$/;
export const VREP_REQUIRED = ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8a", "B8b", "B9", "M1", "M2", "M3"];
export function vrepProofErrors(result, artifactSha256, decodedFnSha256) {
  const errs = [];
  let proof;
  try { proof = JSON.parse(String(result?.stdout || "").trim()); } catch {}
  if (!result || result.error || result.signal || result.status !== 0) errs.push("subprocess failed");
  if (!proof || typeof proof !== "object") return [...errs, "no proof"];
  if (proof.suite !== "REC-01-T3-15") errs.push("suite");
  if (proof.artifactSha256 !== artifactSha256) errs.push("artifact sha256 mismatch (stale or foreign evidence)");
  if (proof.decodedFnSha256 !== decodedFnSha256 || proof.harnessDecodedSha256 !== decodedFnSha256) errs.push("decoded Fn sha256 mismatch");
  if (typeof proof.harnessSha256 !== "string" || !HEX64.test(proof.harnessSha256)) errs.push("harness sha256 missing or malformed");
  if (proof.ok !== true) errs.push("not ok");
  if (!Array.isArray(proof.failed) || proof.failed.length !== 0) errs.push("failing checks");
  if (!Array.isArray(proof.passed) || !VREP_REQUIRED.every((id) => proof.passed.includes(id))) errs.push("required checks missing");
  if (proof.postSites !== 1) errs.push("POST vol/report sites ≠ 1 (new or removed submission path needs review)");
  return errs;
}

// Pure T3-15 decision (exported for tests). Canonical path: both reviewed results present → no evidence needed. Otherwise the
// unprotected original text must be absent and a fresh behavioural proof (runProof → error list) must be valid.
export function t315Errors(vrepPatches, aFn, runProof) {
  if (vrepPatches.length !== 2) return ["T3-15 reference missing or ambiguous"];
  if (vrepPatches.every((p) => aFn.includes(p.to))) return [];
  if (vrepPatches.some((p) => aFn.includes(p.from))) return ["T3-15 unprotected original text present"];
  const errs = runProof();
  return errs.length ? ["T3-15 behavioral evidence missing or invalid (" + errs.join(", ") + ")"] : [];
}

export function loadBuildModule() {
  return createRequire(import.meta.url)(path.join(T31, "build.js"));
}

// Evaluate every equivalent. Returns { results: { id: { ok, info } }, reference }.
export function evaluateEquivalents(artifactFile, registry, declarations = [], seenRunner = spawnSync) {
  const B = loadBuildModule();
  const ref = registry.activeReference;
  const refFile = path.join(ROOT, ref.file);
  const refBytes = fs.readFileSync(refFile);
  if (sha(refBytes) !== ref.sha256) throw new Error(`reference snapshot ${ref.file} sha256 ≠ pinned ${ref.sha256.slice(0, 12)}… (reference must be an approved immutable snapshot)`);
  const art = fs.readFileSync(artifactFile);
  const artText = art.toString("utf8"), refText = refBytes.toString("utf8");
  const artLines = artText.split("\n"), refLines = refText.split("\n");
  const blob = (lines, n) => B.readBlob(lines, n);
  const reviewed = {};
  // only structurally valid, approved declarations may supply a reviewed digest
  for (const d of declarations) if (!declarationErrors(registry, d).length) for (const [k, v] of Object.entries(d.reviewedAssets || {})) reviewed[k] = v;
  const R = {};
  const put = (id, f) => { try { R[id] = f(); } catch (e) { R[id] = { ok: false, info: e.message }; } };
  for (const n of ["Jn", "zn", "Fn", "Hn"]) put(`AE-ASSET-${n}`, () => {
    const a = sha(Buffer.from(blob(artLines, n), "utf8")), r = sha(Buffer.from(blob(refLines, n), "utf8"));
    if (a === r) return { ok: true, info: `= reference ${r.slice(0, 12)}` };
    if (reviewed[n] && reviewed[n] === a) return { ok: true, info: `= reviewed digest ${a.slice(0, 12)} (declared change)` };
    return { ok: false, info: `FRONTEND ASSET CHANGED — REVIEW REQUIRED: ${n} ${a.slice(0, 12)} ≠ reference ${r.slice(0, 12)}${reviewed[n] ? ` and ≠ reviewed ${reviewed[n].slice(0, 12)}` : " (no reviewed digest declared)"}` };
  });
  put("AE-CLIENT-PATCHES", () => {
    const aFn = blob(artLines, "Fn"), rFn = blob(refLines, "Fn");
    const files = ["t3-client.patch.txt", "t4-client.patch.txt", "t5-client.patch.txt"].map((f) => path.join(T31, f));
    const patches = files.flatMap((f) => B.loadClientPatches(f));
    const applicable = patches.filter((p) => rFn.includes(p.to));
    const seenPatch = applicable.filter(p => p.label.startsWith("T5-7b "));
    const vrepPatches = applicable.filter((p) => VREP_LABEL.test(p.label));
    const lost = applicable.filter(p => !p.label.startsWith("T5-7b ") && !VREP_LABEL.test(p.label) && !aFn.includes(p.to)).map(p => p.label);
    // Preserve the canonical historical exact-string path; newer candidate uses behavioral evidence.
    if (seenPatch.length !== 1) lost.push("T5-7b reference missing or ambiguous");
    else if (!aFn.includes(seenPatch[0].to)) {
      const result = seenRunner(process.execPath, [path.join(HERE, "rel01-seen-behavior.mjs"), artifactFile], { encoding: "utf8", timeout: 30000 });
      let proof;
      try { proof = JSON.parse(String(result?.stdout || "").trim()); } catch {}
      if (!result || result.error || result.signal || result.status !== 0 || !proof || proof.suite !== "REL-01-T5-7b" ||
          proof.artifactSha256 !== sha(art) || proof.ok !== true || !Array.isArray(proof.normal) || proof.normal.length !== 0 ||
          !Array.isArray(proof.mutant) || !proof.mutant.includes("old-session: response updated badge"))
        lost.push("T5-7b behavioral evidence missing or invalid");
    }
    // REC-01: T3-15a/b protected the volunteer weekly report modal that MCFITUR-47 removed on purpose. Exact strings stay
    // the canonical path; without them the candidate must not contain the unprotected original text and must pass fresh
    // behavioural evidence on THIS artifact (route, reachable POST sites, T3 behaviour, mutants) — fail closed otherwise.
    lost.push(...t315Errors(vrepPatches, aFn, () =>
      vrepProofErrors(seenRunner(process.execPath, [path.join(HERE, "rec01-vrep-behavior.mjs"), artifactFile], { encoding: "utf8", timeout: 120000 }), sha(art), sha(Buffer.from(aFn, "utf8")))));
    return { ok: applicable.length > 0 && !lost.length, info: lost.length ? "reverted: " + lost.join(" | ") : `${applicable.length}/${patches.length} patch results present (as in the reference)` };
  });
  put("AE-LINEAGE", () => {
    const p = readProvenance(artifactFile);
    const errs = p.error ? [p.error] : validateProvenance(p.record, art);
    return { ok: !errs.length && p.record.lineage.stage === B.STAGE && LINEAGE.stage === B.STAGE, info: errs.join("; ") || `lineage ${p.record.lineage.base}/${p.record.lineage.stage}` };
  });
  put("AE-PRESENCE-FLAG", () => {
    const n = artLines.filter((l) => l === PRESENCE_OFF_LINE).length, any = artLines.filter((l) => /^var MC31_PRESENCE = /.test(l)).length;
    const inFn = blob(artLines, "Fn").includes("MC31_PRESENCE");
    return { ok: n === 1 && any === 1 && !inFn, info: `${n} OFF line(s), ${any} flag line(s), in app.js: ${inFn}` };
  });
  put("AE-CRITICAL-READS", () => {
    const a = (artText.match(CRITICAL_NON_STRICT) || []).length, r = (refText.match(CRITICAL_NON_STRICT) || []).length;
    return { ok: a <= r, info: `${a} non-strict critical reads (reference ${r})` };
  });
  put("AE-NOTIF-READS", () => notifReads(artifactFile, artText, refText));
  put("AE-POLLING-LIFECYCLE", () => pollingLifecycle(artifactFile, art, blob(artLines, "Fn"), blob(refLines, "Fn")));
  put("AE-CLIENT-CALLSITES", () => {
    const aFn = blob(artLines, "Fn"), rFn = blob(refLines, "Fn");
    // K2: only an Fn identical to the verified pinned reference Fn needs no manifest (no call site outside the reference)
    if (isPinnedReferenceFn(aFn, rFn)) return { ok: true, info: "evaluated Fn is identical to the verified pinned reference Fn: no call site outside the reference (manifest not applicable)" };
    const file = path.join(ROOT, "alat-uji", "rec01", "proposal-d-callsites.json");
    if (!fs.existsSync(file)) return { ok: false, info: "reviewed call-site manifest alat-uji/rec01/proposal-d-callsites.json missing" };
    let man; try { man = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { return { ok: false, info: "call-site manifest unreadable: " + e.message }; }
    const errs = callSiteErrors(aFn, rFn, man);
    return { ok: !errs.length, info: errs.length ? errs.slice(0, 4).join(" | ") + (errs.length > 4 ? ` (+${errs.length - 4})` : "") : `${man.sites.length} reviewed call sites (setTimeout/setInterval/fetch/T identity, manifest bound to candidate Fn); setInterval/fetch counts = reference` };
  });
  return { results: R, reference: { file: ref.file, sha256: ref.sha256 } };
}

// ---------------------------------------------------------------- AE-NOTIF-READS (MCFITUR-35A, HC24)
// Source part: attribution of every additional raw KV get, absence of new delay / retry constructs, unchanged helper
// contracts. Runtime part: alat-uji/mcfitur35a/runtime-reads.mjs on the same artifact (separate process, mock KV/network).
// MCFITUR-37A (MCFITUR-37A-PHASE-3-OWNER-APPROVAL): when digestProfile() identifies the MCFITUR-37A Qn (validated by the
// reviewed Qn sha256 and its exact read structure, not by a comment) exactly one more raw get is attributed to Qn; an
// invalid MCFITUR-37A Qn is an error. Pre-MCFITUR-37A artifacts (canonical, 35A, 36) keep the unchanged rule.
const RAW_GET = /\.MC_KV\.get\(/g;
const DELAY = /\b(?:setTimeout|setInterval|scheduler\.wait)\(/g;
const count = (s, re) => (s.match(re) || []).length;
// a top-level function of the legacy fragments: from its declaration line to the first line that is exactly "}"
function fnBody(text, decl) {
  const i = text.indexOf("\n" + decl);
  if (i < 0) return null;
  const j = text.indexOf("\n}\n", i + 1);
  return j < 0 ? null : text.slice(i + 1, j + 2);
}
const STRICT_LINES = [
  /^ {2}mc31StrictKeyRe = .*$/m,
  "if (mc31IsStrictKey(e)) return (Ht.miss++, a.get(e));",
  "if (mc31IsStrictKey(e)) return void (await a.put(e, i, t), Ht.write++);",
  "if (mc31IsStrictKey(e)) return void (await a.delete(e));",
];
// MCFITUR-59 AP-E2 (MCFITUR-59-AP-E2-OWNER-APPROVAL-2026-12-16; at most one removed raw KV read, nr/access_cfg only).
// Credit is tied to a reference read site and the removal of its enclosing function.
export const REMOVED_READ_FNS = Object.freeze([
  {
    name: "nr",
    declaration: "async function nr(a, e) {",
    line: 'let i = (a.MC_KV && JSON.parse((await a.MC_KV.get("access_cfg")) || "null")) || {},',
    reason: "MCFITUR-59: Repliz removed (nr() was the /api/me Repliz menu flag)",
  },
]);

function recordReadSite(sites, source, index, owner, budgeted) {
  const start = source.lastIndexOf("\n", index) + 1;
  const rawLine = source.slice(start, source.indexOf("\n", index));
  const line = rawLine.trim();
  const column = index - start - (rawLine.length - rawLine.trimStart().length);
  const id = JSON.stringify([owner, line, column]);
  const site = sites.get(id) ?? { owner, line, budgeted, count: 0 };
  site.count++;
  sites.set(id, site);
}

// Inventory the legacy direct read sites. Keep the exact source line and column within it, so string contents,
// repeated keys and multiple reads on a line stay distinct. The scanner skips comments and literal contents.
// The literal count is still required: a scan that disagrees with it cannot justify removal credit.
function rawReadSites(text) {
  const source = "(" + text + "\n)", tokens = [];
  const scan = scanCall(source, 0, { limit: source.length, visit: (value, index, depth) => tokens.push({ value, index, depth }) });
  if (scan?.end !== source.length - 1) throw new Error("could not scan the Worker source");
  const sites = new Map(), bindingUses = new Map(), functions = new Map();
  let owner, reads = 0;
  const token = (i) => tokens[i]?.value;
  for (const [i, { value, index, depth }] of tokens.entries()) {
    if (depth === 1 && value === "function" && token(i + 2) === "(") {
      owner = token(i + 1);
      if (functions.has(owner)) throw new Error(`duplicate top-level function name ${owner}`);
      functions.set(owner, source.slice(source.lastIndexOf("\n", index) + 1, source.indexOf("\n", index)).trim());
    } else if (depth === 2 && value === "}") owner = undefined;

    if (value === "[" && ['"MC_KV"', "'MC_KV'"].includes(token(i + 1)) && token(i + 2) === "]") {
      throw new Error("computed MC_KV access");
    }
    if (value === "MC_KV" && token(i - 1) !== ".") {
      recordReadSite(bindingUses, source, index, owner ?? "top level", false);
    }
    if (value !== "." || token(i + 1) !== "MC_KV") continue;
    const next = token(i + 2), member = i + (next === "?" ? 3 : 2);
    if (token(member) === "[") throw new Error("computed property on MC_KV");
    const method = token(member) === "." ? token(member + 1) : undefined;
    if (method !== "get") {
      // A new binding escape could conceal a relocated read. Plain presence checks and direct non-read calls
      // don't introduce aliases. Qn's raw binding is validated separately along with the entire Qn body.
      const presence = token(i - 2) === "!" || (next === "&" && token(i + 3) === "&") || (next === "?" && token(i + 3) !== ".");
      const nonReadCall = ["put", "delete", "list"].includes(method) && token(member + 2) === "(";
      if (!presence && !nonReadCall) recordReadSite(bindingUses, source, index, owner ?? "top level", false);
      continue;
    }
    const budgeted = source.startsWith(".MC_KV.get(", index);
    if (!owner || !(budgeted || source.startsWith(".MC_KV?.get(", index))) {
      throw new Error(`noncanonical direct read in ${owner ?? "unknown scope"}`);
    }
    if (budgeted) reads++;
    recordReadSite(sites, source, index, owner, budgeted);
  }
  if (reads !== count(text, RAW_GET)) throw new Error("code sites disagree with the literal raw-read count");
  return { sites, bindingUses, functions };
}

export function removedReadCredit(artText, refText) {
  const info = [], errs = [];
  let ref, art;
  try {
    ref = rawReadSites(refText);
    art = rawReadSites(artText);
  } catch (e) {
    return { credit: 0, info, errs: [`raw KV read attribution is ambiguous: ${e.message}`] };
  }
  const removed = new Map();
  for (const r of REMOVED_READ_FNS) {
    const entries = [...ref.sites].filter(([, site]) => site.owner === r.name);
    if (ref.functions.get(r.name) !== r.declaration || entries.length !== 1 || entries[0][1].line !== r.line || entries[0][1].count !== 1) {
      errs.push(`removed-read entry ${r.name} does not match the reference`);
      continue;
    }
    const [id] = entries[0];
    if (!art.functions.has(r.name)) removed.set(id, r);
    else if (art.functions.get(r.name) !== r.declaration) errs.push(`retained reference function ${r.name} has a changed declaration`);
  }
  for (const [id, site] of ref.sites) {
    if (removed.has(id)) continue;
    if ((art.sites.get(id)?.count ?? 0) < site.count) errs.push(`reference read missing in ${site.owner}: ${site.line}`);
  }
  for (const [id, site] of art.sites) {
    // These additions already have independent checks in notifReadsSource and digestProfile.
    if (site.budgeted && (site.owner === "Qn" || (site.owner === "mc35ReadList" && site.line === "t = await a.MC_KV.get(e);"))) continue;
    if (site.count > (ref.sites.get(id)?.count ?? 0)) errs.push(`unexpected read in ${site.owner}: ${site.line}`);
  }
  for (const [id, site] of art.bindingUses) {
    if (site.owner !== "Qn" && site.count > (ref.bindingUses.get(id)?.count ?? 0)) {
      errs.push(`unexpected MC_KV binding use in ${site.owner}: ${site.line}`);
    }
  }
  if (errs.length) return { credit: 0, info, errs };
  for (const r of removed.values()) info.push(`attributed removal in ${r.name}: ${r.reason}`);
  return { credit: removed.size, info, errs };
}
export function notifReadsSource(artText, refText) {
  const errs = [], info = [];
  const body = fnBody(artText, "async function mc35ReadList(a, e) {");
  const putBody = fnBody(artText, "async function mc35Put(a, e, i, t) {");
  const rawA = count(artText, RAW_GET), rawR = count(refText, RAW_GET), inBody = body ? count(body, RAW_GET) : 0;
  const dp = digestProfile(artText), inQn = dp.profile === "mc37a" ? 1 : 0;
  const rm = removedReadCredit(artText, refText);
  info.push(...rm.info);
  errs.push(...rm.errs);
  info.push(`raw KV get ${rawA} (reference ${rawR}, in mc35ReadList ${inBody}${inQn ? ", approved in MCFITUR-37A Qn 1" : ""})`, `digest profile ${dp.profile}: ${dp.info}`);
  errs.push(...dp.errs);
  if (body ? !(inBody === 1 && rawA - inBody - inQn === rawR - rm.credit) : rawA !== rawR - rm.credit || inQn) errs.push(`raw KV get calls not attributable to mc35ReadList${inQn ? " / the approved Qn" : ""}: ${rawA} vs reference ${rawR} (+${inBody} in mc35ReadList${inQn ? ", +1 in Qn" : ""}${rm.credit ? `, -${rm.credit} approved removal` : ""})`);
  const dA = count(artText, DELAY), dR = count(refText, DELAY);
  info.push(`delay constructs ${dA} (reference ${dR})`);
  if (dA > dR) errs.push(`new delay construct(s): ${dA} > reference ${dR}`);
  for (const [name, b] of [["mc35ReadList", body], ["mc35Put", putBody]]) if (b && /\b(?:for|while|do)\b|setTimeout|setInterval|retry|attempt/i.test(b)) errs.push(`${name} contains a loop / retry / delay construct`);
  if (!!body !== !!putBody) errs.push("mc35ReadList and mc35Put must be present together");
  if (putBody && !putBody.includes("if (mc31IsStrictKey(e)) return (await U(a, e, i, t), !0);")) errs.push("mc35Put does not delegate strict keys to U()");
  for (const decl of ["async function M(a, e, i) {", "async function U(a, e, i, t) {", "function mc31IsStrictKey(k) {", "async function mc31MS(a, e, i) {"]) {
    const a = fnBody(artText, decl), r = fnBody(refText, decl);
    if (!a || a !== r) errs.push(`${decl.replace(/ \{$/, "")} differs from the reference (global contract changed)`);
  }
  for (const l of STRICT_LINES) {
    const pick = (t) => (typeof l === "string" ? (t.includes(l) ? l : null) : (t.match(l) || [null])[0]);
    const a = pick(artText), r = pick(refText);
    if (!r || a !== r) errs.push(`strict-key rule or its cache bypass changed: ${String(l).slice(0, 60)}`);
  }
  return { ok: !errs.length, info: [...info, ...errs].join("; ") };
}
export function notifReadsRuntime(artifactFile) {
  const script = path.join(ROOT, "alat-uji", "mcfitur35a", "runtime-reads.mjs");
  if (!fs.existsSync(script)) return { ok: false, info: "runtime check alat-uji/mcfitur35a/runtime-reads.mjs missing" };
  const env = { ...process.env, MC34_DIST: artifactFile };
  for (const k of ["MC34_GZIP_LOG", "MC34_GZIP_CONTEXT"]) delete env[k];
  env.NODE_OPTIONS = (env.NODE_OPTIONS || "").split(/\s+/).filter((o) => o && !o.includes("gzip-os-adapter")).join(" ");
  const r = spawnSync(process.execPath, [script], { cwd: ROOT, env, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 10 * 60e3 });
  let j = null;
  try { j = JSON.parse((r.stdout || "").trim().split("\n").pop()); } catch {}
  if (!j || !Array.isArray(j.checks)) return { ok: false, info: `runtime check produced no result (exit ${r.status}) ${(r.stderr || "").slice(0, 200)}` };
  const bad = j.checks.filter((c) => !c.ok);
  return { ok: r.status === 0 && j.ok === true && !bad.length && j.checks.length > 0, info: bad.length ? "runtime: " + bad.map((c) => `${c.label} (${c.info.slice(0, 120)})`).join(" | ") : `runtime ${j.checks.length}/${j.checks.length} checks` };
}
function notifReads(artifactFile, artText, refText) {
  const s = notifReadsSource(artText, refText);
  const r = notifReadsRuntime(artifactFile);
  return { ok: s.ok && r.ok, info: `${s.info}; ${r.info}` };
}

// ---------------------------------------------------------------- AE-POLLING-LIFECYCLE (MCFITUR-36, HC25 + HC26)
// Source part (self-contained text checks, no sandbox import) and, for the mcfitur36 implementation, a fresh run of the
// focused polling verification on this artifact (own run id, own temporary evidence file: independent of step A5).
const MC36_DECL = "const mc36P={};let mc36L=0;";
const MC36_REQUIRED = ["S01", "S02", "S09", "S13"];
const HIST_POLL = ["mc19Reads(u,t,a,!1)},45e3)", "window.__mcXpoll=setInterval(async()=>"];
const KEEP_POLL = ['$.notifTimer=setInterval(()=>document.visibilityState==="visible"&&we(),12e4)', "mc19S.timer=setInterval(mc19Ping,6e4)", "Date.now()-mc19S.last>2e4&&mc19Ping()", "mc19Reads(u,t,a,!0)"];
const cntStr = (t, s) => t.split(s).length - 1;
const listenerSites = (t) => { const m = new Map(); for (let i = t.indexOf("addEventListener("); i >= 0; i = t.indexOf("addEventListener(", i + 1)) { const k = t.slice(i, i + 60); m.set(k, (m.get(k) || 0) + 1); } return m; };
// REC-01 proposal: the four MCFITUR-46 registration sites (f9c2784) are accepted only all together, each exactly once, absent
// from the reference, and only with fresh runtime evidence on THIS artifact's app.js (alat-uji/rec01/test-listener-lifecycle.mjs:
// one listener per site per render, no accumulation across reopenings, stale-response guard incl. its mutant, no request after
// close). Any other additional registration still fails the count; the reference count is read from the pinned snapshot.
export const MC46_SITES = Object.freeze([
  '["date","time","duration","platform"].forEach(nm=>f[nm]&&f[nm].addEventListener("change",chk))',
  'f.pstart.addEventListener("change",()=>{',
  'M("[data-mc46b]",f).forEach(i=>i.addEventListener("input",()=>{',
  `M(".modal-b a[href^='#/proyek/']").forEach(a=>a.addEventListener("click",()=>q()))`,
]);
export const MC46_LISTENER_REQUIRED = ["ST-S1", "ST-S2", "ST-S3", "ST-S4", "ST5", "ST6", "ST8", "L1", "L2", "L3b", "L4", "L6", "L6-M", "L7", "L8b", "L9", "L10", "L11", "L12", "L13", "L14", "L15"];
export function mc46ListenerEvidenceErrors(j, decodedFnSha256) {
  const errs = [];
  if (!j || typeof j !== "object") return ["no evidence"];
  if (j.suite !== "REC-01-listener-lifecycle") errs.push("suite");
  if (j.decodedSha256 !== decodedFnSha256) errs.push("decoded Fn sha256 mismatch (stale or foreign evidence)");
  const checks = Array.isArray(j.checks) ? j.checks : [];
  if (!Array.isArray(j.checks) || !checks.length) errs.push("no checks");
  if (j.fail !== 0 || checks.some((c) => c.ok !== true)) errs.push("failing checks: " + checks.filter((c) => c.ok !== true).map((c) => c.id).join(","));
  if (j.pass !== checks.filter((c) => c.ok === true).length) errs.push("pass count inconsistent with checks");
  const miss = MC46_LISTENER_REQUIRED.filter((id) => !checks.some((c) => c.id === id && c.ok === true));
  if (miss.length) errs.push("required checks missing: " + miss.join(","));
  return errs;
}
// every file the runtime verification executes (audit digest only — not a pin; all must be committed)
export const MC46_LISTENER_HARNESS = ["alat-uji/rec01/test-listener-lifecycle.mjs", "alat-uji/rec01/lib.mjs", "alat-uji/rec01/appenv.mjs", "alat-uji/rec01/minidom.mjs", "alat-uji/mcfitur31/fnsandbox.mjs"];
export function mc46ListenerHarnessSha256() {
  return sha(MC46_LISTENER_HARNESS.map((f) => f + "\0" + (fs.existsSync(path.join(ROOT, f)) ? sha(fs.readFileSync(path.join(ROOT, f))) : "missing") + "\n").join(""));
}
// Fresh runtime evidence on this app.js; returns the error list (empty = valid). Exported for tests.
export function mc46ListenerRuntime(aFn) {
  const script = path.join(ROOT, "alat-uji", "rec01", "test-listener-lifecycle.mjs");
  if (!fs.existsSync(script)) return ["listener lifecycle verification alat-uji/rec01/test-listener-lifecycle.mjs missing"];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ae-mc46-listeners-")), app = path.join(tmp, "app.js"), out = path.join(tmp, "listeners.json");
  try {
    fs.writeFileSync(app, aFn);
    const r = spawnSync(process.execPath, [script, "--app", app, "--json", out], { cwd: ROOT, encoding: "utf8", timeout: 5 * 60e3 });
    let j = null;
    try { j = JSON.parse(fs.readFileSync(out, "utf8")); } catch {}
    return [...(r.status !== 0 ? [`listener lifecycle verification exit ${r.status}`] : []), ...mc46ListenerEvidenceErrors(j, sha(Buffer.from(aFn, "utf8")))];
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
// Pure static listener decision for an artifact WITH the MCFITUR-36 helpers (exported for tests): reference + 1 mc36Resume
// visibilitychange listener + (only all together) the four MCFITUR-46 sites; no reference registration lost.
export function listenerCountErrors(aFn, rFn) {
  const nA = cntStr(aFn, "addEventListener("), nR = cntStr(rFn, "addEventListener(");
  const vis = (t) => cntStr(t, 'addEventListener("visibilitychange"');
  const errs = [];
  const mc46 = MC46_SITES.filter((s) => cntStr(aFn, s) > 0).length, extra = mc46 ? MC46_SITES.length : 0;
  if (mc46 && MC46_SITES.some((s) => cntStr(aFn, s) !== 1 || cntStr(rFn, s) !== 0)) errs.push("MCFITUR-46 listener sites: all four exactly once (and absent from the reference) required");
  if (nA !== nR + 1 + extra) errs.push(`listener registrations ${nA}, expected reference ${nR} + 1${extra ? " + 4 (MCFITUR-46 sites)" : ""}`);
  if (vis(aFn) !== vis(rFn) + 1 || cntStr(aFn, 'document.addEventListener("visibilitychange",mc36Resume)') !== 1) errs.push("not exactly one additional visibilitychange listener (mc36Resume)");
  const ra = listenerSites(rFn), aa = listenerSites(aFn);
  const lost = [...ra].filter(([k, n]) => (aa.get(k) || 0) < n).map(([k]) => k.slice(0, 40));
  if (lost.length) errs.push("reference listener registration(s) missing: " + lost.slice(0, 3).join(" | "));
  return { errs, extra, nA, nR };
}
export function pollingLifecycle(artifactFile, artBytes, aFn, rFn) {
  const nA = cntStr(aFn, "addEventListener("), nR = cntStr(rFn, "addEventListener(");
  const vis = (t) => cntStr(t, 'addEventListener("visibilitychange"');
  if (!cntStr(aFn, MC36_DECL)) {
    const same = nA === nR && vis(aFn) === vis(rFn) && HIST_POLL.every((x) => cntStr(rFn, x) === 1 && cntStr(aFn, x) === 1);
    return { ok: same, info: same ? `no MCFITUR-36 polling helpers: ${nA} listener registrations and the polling statements = reference` : `listener count (${nA} vs reference ${nR}) or polling statements changed without the MCFITUR-36 lifecycle helpers` };
  }
  const { errs, extra } = listenerCountErrors(aFn, rFn);
  if (extra) errs.push(...mc46ListenerRuntime(aFn).map((e) => "MCFITUR-46 listeners: " + e));
  if (cntStr(aFn, 'mc36Poll("forum",45e3,') !== 1 || cntStr(aFn, "mc36Tick(mc36f)},45e3)") !== 1 || cntStr(aFn, "mc19Reads(u,t,a,!0);clearInterval(mc19S.rdT);const mc36f=") !== 1) errs.push("forum: 45e3 interval / initial read POST statement not found exactly once");
  if (cntStr(aFn, 'mc36Poll("harih",2e4,') !== 1 || cntStr(aFn, "mc36Tick(mc36h)},2e4)") !== 1) errs.push("Hari H: 2e4 interval statement not found exactly once");
  for (const x of KEEP_POLL) if (cntStr(aFn, x) !== cntStr(rFn, x) || !cntStr(rFn, x)) errs.push(`statement changed: ${x.slice(0, 50)}`);
  // runtime: fresh focused run on this artifact
  const script = path.join(ROOT, "alat-uji", "mcfitur36", "test-polling.mjs");
  if (!fs.existsSync(script)) return { ok: false, info: [...errs, "focused polling verification alat-uji/mcfitur36/test-polling.mjs missing"].join("; ") };
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ae-polling-")), out = path.join(tmp, "polling.json");
  const runId = `ae-polling-${process.pid}-${crypto.randomBytes(6).toString("hex")}`;
  const env = { ...process.env, MC34_DIST: artifactFile, MC34_RUN_ID: runId, MC36_POLLING_OUT: out };
  for (const k of ["MC34_GZIP_LOG", "MC34_GZIP_CONTEXT"]) delete env[k];
  env.NODE_OPTIONS = (env.NODE_OPTIONS || "").split(/\s+/).filter((o) => o && !o.includes("gzip-os-adapter")).join(" ");
  let j = null;
  try {
    const r = spawnSync(process.execPath, [script], { cwd: ROOT, env, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 10 * 60e3 });
    if (r.status !== 0) errs.push(`focused polling verification exit ${r.status}`);
    try { j = JSON.parse(fs.readFileSync(out, "utf8")); } catch { errs.push("focused polling verification produced no evidence"); }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  if (j) {
    errs.push(...pollingEvidenceErrors(j, { runId, artifactSha256: sha(artBytes) }).map((e) => "runtime: " + e));
    const bad = MC36_REQUIRED.filter((id) => !(j.results || []).some((x) => x.id === id && x.ok === true));
    if (bad.length) errs.push("required scenario(s) not passing: " + bad.join(", "));
  }
  return { ok: !errs.length, info: errs.length ? errs.join("; ") : `${nA} listener registrations (reference ${nR} + 1 visibilitychange${extra ? ` + 4 MCFITUR-46 sites with runtime evidence, harness ${mc46ListenerHarnessSha256().slice(0, 12)}` : ""}); forum 45e3 + initial POST, Hari H 2e4; runtime ${j.summary.pass}/${j.summary.scenarios} scenarios, ${j.summary.checks} checks, mutants ${j.mutation.killed}/${j.mutation.total} (${MC36_REQUIRED.join(", ")} passing)` };
}

// Pure decision for one failing dist-mode check (exported for the negative-path / transition tests).
// ctx: { registry, canonical, equivalents (results map), historicalPassing (Set of "suite\0pattern"),
//        distPassing(suite, labelPrefix) -> bool (a passing check of this dist run), suitePassing(name) -> bool }
export function classifyFailure(suite, label, ctx) {
  const entry = ctx.registry.assertions.find((a) => a.suite === suite && new RegExp(a.pattern).test(label));
  if (!entry) return { accepted: false, reason: "unregistered assertion failed (genuine regression or unreviewed change)" };
  if (entry.class !== "pinned-historical-comparison") return { accepted: false, reason: `${entry.class} assertions may never diverge` };
  if (ctx.canonical) return { accepted: false, reason: "artifact is canonical: historical comparisons must pass" };
  const list = Array.isArray(ctx.registry.declaredDivergences) ? ctx.registry.declaredDivergences : [];
  const decl = list.find((d) => d && d.suite === suite && d.pattern === entry.pattern);
  if (!decl) return { accepted: false, reason: "undeclared divergence — REVIEW REQUIRED (add a reviewed entry to declaredDivergences)" };
  const derr = declarationErrors(ctx.registry, decl);
  if (derr.length) return { accepted: false, reason: "invalid or unapproved divergence declaration: " + derr.join("; ") };
  if (!ctx.historicalPassing.has(suite + "\0" + entry.pattern)) return { accepted: false, reason: "not re-verified against the historical fixture in this run" };
  const m = label.match(new RegExp(entry.pattern));
  const eqIds = (entry.activeEquivalent || []).map((id) => id.replace(/\$(\d)/g, (_, i) => m[+i] || ""));
  if (!eqIds.length) return { accepted: false, reason: "no Track A equivalent defined" };
  for (const id of eqIds) {
    if (id.startsWith("dist:")) { if (!ctx.distPassing?.(suite, id.slice(5))) return { accepted: false, reason: `equivalent dist assertion not passing: ${id.slice(5)}` }; continue; }
    if (id.startsWith("suite:")) { if (!ctx.suitePassing?.(id.slice(6))) return { accepted: false, reason: `equivalent suite not passing: ${id.slice(6)}` }; continue; }
    if (!ctx.equivalents[id]?.ok) return { accepted: false, reason: `Track A equivalent ${id} not passing: ${ctx.equivalents[id]?.info || "missing"}` };
  }
  return { accepted: true, entry, declaration: decl, equivalents: eqIds };
}
