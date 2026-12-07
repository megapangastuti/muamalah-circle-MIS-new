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
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { readProvenance, validateProvenance, LINEAGE } from "../../scripts/source-policy.mjs";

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
  "AE-CLIENT-PATCHES": "every T3/T4/T5 client-patch result present in the reference app.js is still present in the active app.js (no reviewed client fix reverted)",
  "AE-LINEAGE": "validated provenance: record matches the artifact bytes and carries the MCFITUR-31 fragment lineage (stage T2c)",
  "AE-PRESENCE-FLAG": "the presence switch is exactly one server line 'var MC31_PRESENCE = !1;' (OFF) and does not occur in app.js",
  "AE-CRITICAL-READS": "no critical-key read reverted to the non-strict M() fallback (count ≤ reference)",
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

export function loadBuildModule() {
  return createRequire(import.meta.url)(path.join(T31, "build.js"));
}

// Evaluate every equivalent. Returns { results: { id: { ok, info } }, reference }.
export function evaluateEquivalents(artifactFile, registry, declarations = []) {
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
    const lost = applicable.filter((p) => !aFn.includes(p.to)).map((p) => p.label);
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
  return { results: R, reference: { file: ref.file, sha256: ref.sha256 } };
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
