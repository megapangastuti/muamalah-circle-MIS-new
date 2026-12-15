// REC-01 — application environment on the markup-backed minidom (test tool only, never shipped).
// Binds REAL, unmodified app.js code: the DOM helpers c / M, the modal helpers _ / q, the request helpers
// (T, ft, y, K, mc31*), small constant helpers (X, Z, U, MC46_*) and the functions under test. Only things that are not
// application code are provided by the harness: fetch (mock router), document (minidom), MutationObserver (inert),
// r / k (string identity; fixtures contain no characters that need escaping) and page renderers a test replaces
// explicitly. lib.mjs is intentionally not changed (the volunteer-report evidence depends on it).
import vm from "node:vm";
import { S, commonParts, COMMON_NAMES } from "./lib.mjs";
import { createDocument } from "./minidom.mjs";

const compiles = (code) => { try { new vm.Script(code); return true; } catch { return false; } };

// `const NAME=…;` declaration (first `;` at which the statement compiles)
export function constDecl(js, name) {
  const at = js.indexOf(`const ${name}=`);
  if (at < 0 || js.indexOf(`const ${name}=`, at + 1) >= 0) throw new Error(`const ${name} missing or ambiguous`);
  for (let i = js.indexOf(";", at); i > 0 && i < at + 20000; i = js.indexOf(";", i + 1)) { const s = js.slice(at, i + 1); if (compiles(s)) return s; }
  throw new Error(`const ${name}: end not found`);
}
// member of a comma-separated const list, identified by its exact unique start text: `,NAME=…` up to `,NEXT=`
export function listMember(js, startText, nextText) {
  const at = js.indexOf(startText);
  if (at < 0 || js.indexOf(startText, at + 1) >= 0) throw new Error(`helper anchor missing or ambiguous: ${startText.slice(0, 40)}`);
  // first occurrence of nextText at which the member compiles as a declaration of its own
  for (let end = js.indexOf(nextText, at + 1); end > 0 && end < at + 4000; end = js.indexOf(nextText, end + 1)) {
    const decl = "const " + js.slice(at + 1, end) + ";";
    if (compiles(decl)) return decl;
  }
  throw new Error(`helper end not found / does not compile: ${startText.slice(0, 40)}`);
}

export const DOM_HELPERS = /const c=\(a,e=document\)=>e\.querySelector\(a\),M=\(a,e=document\)=>\[\.\.\.e\.querySelectorAll\(a\)\]/;

export function realHelperParts(js) {
  const m = js.match(DOM_HELPERS);
  if (!m) throw new Error("DOM helpers c / M not found");
  return [
    m[0] + ";",
    listMember(js, ',X=a=>a==null||a===""?"-":"Rp"+', ";"),
    listMember(js, " Z=a=>/^(https?:|mailto:|tel:|#|\\/)/i.test(", ",Xa="),
    listMember(js, ' U=a=>`<div class="form-help">', ",Vi="),
    constDecl(js, "MC46_SECTIONS"), constDecl(js, "MC46_MONTHS_FULL"), constDecl(js, "MC46_DAYS_FULL"),
    S.extractFn(js, "_"), S.extractFn(js, "q"),
  ];
}

// fns: names (real source) or { name, src } (harness-local variant, e.g. a mutant)
export function appEnv(js, fetchImpl, { extra = {}, fns = [] } = {}) {
  const D = createDocument();
  D.body.innerHTML = '<div id="app"></div><div id="toasts"></div>';
  const sb = S.makeEnv({
    fetch: fetchImpl, document: D.document,
    MutationObserver: class { observe() {} disconnect() {} },
    ...extra,
  });
  const parts = [...realHelperParts(js), ...commonParts(js), ...fns.map((f) => (typeof f === "string" ? S.extractFn(js, f) : f.src)), "function __bumpGen(){mc31Gen++}"];
  // the real modal helpers _ (open) and q (close) are bound by realHelperParts; they are exported as well so a test can
  // call the actual close function (REC-01 rev 2 fix: before, they were in scope but not in the returned name list)
  sb.fn = S.bind(sb, parts, [...COMMON_NAMES, "_", "q", ...fns.map((f) => (typeof f === "string" ? f : f.name)), "__bumpGen"]);
  sb.D = D;
  sb.$q = (s) => D.document.querySelector(s);
  sb.toastsNow = () => sb.$q("#toasts").children.map((t) => ({ cls: t.className, text: t.textContent }));
  return sb;
}
