// MCFITUR-37A (MCFITUR-37A-PHASE-3-OWNER-APPROVAL) — verification profile of the daily digest cron Qn.
//
// AE-NOTIF-READS (HC24) and the A10 resource expectations normally lock the pre-MCFITUR-37A KV read profile. The approved
// MCFITUR-37A Qn intentionally adds conservative re-reads (one raw snapshot read per digest inside Qn, one cache-bypassing
// re-read per cleaned-up digest and one index re-read). This module decides — from validated source evidence, never from a
// comment, label or flag — which profile applies to an artifact:
//
//   "pre-37a"  Qn has no MCFITUR-37A signature (no `.MC_KV.raw` access anywhere): the existing rules apply unchanged
//              (canonical MCFITUR-31 artifact, MCFITUR-35A/36 artifacts).
//   "mc37a"    Qn carries the MCFITUR-37A raw re-read signature. The profile is VALID only when
//                - the Qn body is byte-identical to the reviewed body (APPROVED_QN_SHA256), and
//                - the structure is exactly the approved one: 1 `a.MC_KV.get("digest:" + n)` snapshot read, exactly 2
//                  `k.get(` re-reads (`"digest:" + n` before the delete, `"digestidx"` before the index write) on
//                  `k = a.MC_KV.raw || a.MC_KV`, 1 `mc35ReadList(a, "digestidx")`, 1 delete, 1 Ze call, 1 mc35Put, no
//                  delay / retry construct, and no `.raw` access or `k.get(` re-read anywhere else in the artifact.
//              An invalid mc37a profile is an error (the caller fails); it never falls back to looser rules.
//
// Any change of Qn (even a comment) therefore needs a reviewed update of APPROVED_QN_SHA256.
import crypto from "node:crypto";

export const MC37A_PROFILE_APPROVAL = "MCFITUR-37A-PHASE-3-OWNER-APPROVAL";
// sha256 of the Qn body (declaration line up to and including the closing "}\n") in the built artifact, as reviewed
// in MCFITUR-37A Phase 2/3 (source fragment src/legacy/14-legacy-t.js sha256 16ff7fa4…0224, artifact 306a2c56…).
export const APPROVED_QN_SHA256 = "1ec414971ef5290661e252e920e16993f1a15b26ef0029d3cdf6423a3a13cded";
const QN_DECL = "async function Qn(a) {";

const count = (s, re) => (s.match(re) || []).length;
// a top-level function of the legacy fragments: from its declaration line to the first line that is exactly "}"
export function fnBody(text, decl) {
  const i = text.indexOf("\n" + decl);
  if (i < 0) return null;
  const j = text.indexOf("\n}\n", i + 1);
  return j < 0 ? null : text.slice(i + 1, j + 2);
}
const cnt = (s, lit) => s.split(lit).length - 1;

// exact structure of the approved Qn (each literal must occur exactly n times in the Qn body)
const QN_EXACT = [
  ["let k = a.MC_KV.raw || a.MC_KV,", 1],
  ['r = await a.MC_KV.get("digest:" + n);', 1],
  ['r = (await k.get("digest:" + n)) ?? null;', 1],
  ['c = (await k.get("digestidx")) ?? null;', 1],
  ['let x = await mc35ReadList(a, "digestidx");', 1],
  ['(await a.MC_KV.delete("digest:" + n), rm.push(n));', 1],
  ["r = await Ze(i, a, t).catch(() => null),", 1],
  ['(await mc35Put(a, "digestidx", next, 7 * 86400)) || cs.idxWriteFail++;', 1],
  ["if (r !== snap.get(n)) {", 1],
  ["snap.get(n)", 1],
];

export function digestProfile(artText) {
  const body = fnBody(artText, QN_DECL);
  const rawAll = count(artText, /\.raw\b/g);
  const kGetAll = count(artText, /\bk\.get\(/g);
  const info = [], errs = [];
  const signature = !!body && (/\.MC_KV\.raw\b/.test(body) || /\bk\.get\(/.test(body));
  if (!signature) {
    if (rawAll) errs.push(`raw KV access (.raw) outside the approved Qn: ${rawAll}`);
    return { profile: "pre-37a", ok: !errs.length, body, info: body ? "pre-MCFITUR-37A Qn (existing rules)" : "no formatted Qn (existing rules)", errs };
  }
  const h = crypto.createHash("sha256").update(body).digest("hex");
  info.push(`MCFITUR-37A Qn sha256 ${h.slice(0, 12)}…`);
  if (h !== APPROVED_QN_SHA256) errs.push(`Qn differs from the approved MCFITUR-37A Qn (${h.slice(0, 12)}… ≠ ${APPROVED_QN_SHA256.slice(0, 12)}…)`);
  const rawGet = count(body, /\.MC_KV\.get\(/g), kGet = count(body, /\bk\.get\(/g), anyGet = count(body, /\.get\(/g) - cnt(body, "snap.get(n)");
  info.push(`Qn: raw get ${rawGet}, re-reads k.get ${kGet}, all .get( ${anyGet}`);
  if (rawGet !== 1) errs.push(`Qn must contain exactly 1 a.MC_KV.get (found ${rawGet})`);
  if (kGet !== 2) errs.push(`Qn must contain exactly 2 approved k.get re-reads (found ${kGet})`);
  if (anyGet !== 3) errs.push(`Qn must contain exactly 3 .get( calls (snapshot + 2 re-reads; found ${anyGet})`);
  for (const [lit, n] of QN_EXACT) if (cnt(body, lit) !== n) errs.push(`Qn structure: "${lit}" expected ${n}x, found ${cnt(body, lit)}`);
  if (/\b(?:setTimeout|setInterval|scheduler\.wait)\(|retry|attempt|backoff/i.test(body.replace(/\/\*[\s\S]*?\*\//g, ""))) errs.push("Qn contains a delay / retry construct");
  if (count(body, /\.raw\b/g) !== rawAll) errs.push(`raw KV access (.raw) outside Qn: ${rawAll - count(body, /\.raw\b/g)}`);
  if (kGet !== kGetAll) errs.push(`k.get( re-read outside Qn: ${kGetAll - kGet}`);
  return { profile: "mc37a", ok: !errs.length, body, info: info.join("; "), errs };
}
