// MCFITUR-31 T3 — tiny runtime sandbox for app.js (blob Fn) functions. Test tool only, never shipped.
// It cuts real, unmodified functions out of the (patched or original) app.js text and runs them in node:vm with a
// minimal fake DOM, fake timers and a mocked fetch. No browser, no network, no production service.
import vm from "node:vm";

// ---------- source extraction ----------
const canCompile = (code) => { try { new vm.Script("(" + code + "\n)"); return true; } catch { return false; } };
// end of the function/class/statement that starts at `start` (first "}" at which the text compiles)
export function extractAt(js, start, maxLen = 400000) {
  for (let i = js.indexOf("{", start); i !== -1 && i < start + maxLen; i = js.indexOf("}", i + 1)) {
    if (js[i] !== "}") continue;
    const code = js.slice(start, i + 1);
    if (canCompile(code)) return code;
  }
  throw new Error("could not extract code at " + start);
}
export function extractFn(js, name) {
  const re = new RegExp(`(?:async\\s+)?function\\s+${name.replace(/\$/g, "\\$")}\\s*\\(`, "g");
  const m = re.exec(js);
  if (!m) throw new Error("function not found: " + name);
  if (re.exec(js)) throw new Error("function defined twice: " + name);
  return extractAt(js, m.index);
}
// innermost NAMED function declaration that contains `offset`
export function enclosingFn(js, offset) {
  const re = /(?:async\s+)?function\s+([\w$]+)\s*\(/g;
  const cands = [];
  let m;
  while ((m = re.exec(js)) && m.index < offset) cands.push([m.index, m[1]]);
  for (let k = cands.length - 1; k >= 0 && k >= cands.length - 400; k--) {
    const [at, name] = cands[k];
    let code;
    try { code = extractAt(js, at); } catch { continue; }
    if (at + code.length > offset) return { name, at, code };
  }
  throw new Error("no enclosing function for offset " + offset);
}

// ---------- fake DOM ----------
let seq = 0;
export function makeEl(tag = "div", props = {}) {
  const t = {
    __id: ++seq, tagName: tag.toUpperCase(), children: [], dataset: {}, style: { cssText: "" }, attrs: {}, parent: null,
    innerHTML: "", _text: "", disabled: false, className: "", value: "", checked: false, selectedOptions: [], onclick: null, onsubmit: null, onchange: null,
    appendChild(c) { c.parent = p; t.children.push(c); return c; },
    remove() { if (t.parent) t.parent.children = t.parent.children.filter((x) => x !== p); t.parent = null; },
    setAttribute(k, v) { t.attrs[k] = String(v); },
    getAttribute(k) { return t.attrs[k] ?? null; },
    addEventListener() {}, removeEventListener() {}, focus() {}, select() {}, closest() { return null; }, insertAdjacentHTML() {},
    querySelector() { return null; }, querySelectorAll() { return []; },
    classList: { contains: (c) => String(t.className).split(/\s+/).includes(c), add() {}, remove() {}, toggle() {} },
    ...props,
  };
  const p = new Proxy(t, {
    get(o, k) {
      if (k === "textContent") return o._text + o.children.map((c) => c.textContent).join("");
      if (k in o) return o[k];
      if (typeof k === "symbol" || k === "then" || k === "toJSON") return undefined;
      return (o[k] = makeEl("auto")); // e.g. form.reason / form.until → a field element
    },
    set(o, k, v) { if (k === "textContent") { o._text = String(v); o.children = []; } else o[k] = v; return true; },
  });
  return p;
}

// a do-nothing value for helpers a test does not care about (template helpers, renderers …)
export const ANY = new Proxy(function () {}, {
  get(t, k) {
    if (k === Symbol.toPrimitive) return () => "";
    if (k === Symbol.iterator) return function* () {};
    if (k === "then" || k === "toJSON") return undefined;
    if (k === "length") return 0;
    return ANY;
  },
  apply() { return ANY; },
  construct() { return ANY; },
});

// ---------- environment ----------
export function makeEnv(extra = {}) {
  const timers = [];
  const toasts = makeEl("div");
  const reg = new Map();
  const lists = new Map();
  const log = { fetch: [], Ti: 0, F: 0, q: 0, Ee: 0, draw: 0, toasts: [] };
  // every toast ever shown (class + text at the moment it was added), independent of auto-hide
  const add = toasts.appendChild;
  toasts.appendChild = (c) => (log.toasts.push({ cls: c.className, text: c.textContent }), add(c));
  const env = {
    document: { createElement: (t) => makeEl(t), body: makeEl("body"), visibilityState: "visible", querySelector: () => null, addEventListener() {} },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    location: { hash: "#/", origin: "https://dash.example.test", search: "", href: "" },
    window: { addEventListener() {}, removeEventListener() {}, open() {} },
    navigator: {},
    $: { me: { user: { email: "koordinator1@example.test", level: "Koordinator" } }, cache: new Map(), prefs: { pins: [] } },
    setTimeout: (fn, ms) => { if (ms <= 1000) Promise.resolve().then(fn); else timers.push({ fn, ms }); return timers.length; },
    clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    mc24Api() {},
    Ti() { log.Ti++; },
    F() { log.F++; },
    Ee() { log.Ee++; },
    c: (sel) => (sel === "#toasts" ? toasts : reg.has(sel) ? reg.get(sel) : (reg.set(sel, makeEl("auto")), reg.get(sel))),
    M: (sel) => lists.get(sel) || [],
    r: (s) => String(s ?? ""), k: (s) => String(s ?? ""), N: (s) => encodeURIComponent(String(s ?? "")),
    FormData: class { constructor(f) { this.e = Object.entries((f && f.__fields) || {}); } entries() { return this.e[Symbol.iterator](); } [Symbol.iterator]() { return this.e[Symbol.iterator](); } },
    fetch: async () => { throw new TypeError("no fetch mock"); },
    ...extra,
  };
  const scope = new Proxy(env, {
    has: (o, k) => typeof k === "string" && (k in o || !(k in globalThis)),
    get: (o, k) => (k in o ? o[k] : k === Symbol.unscopables ? undefined : ANY),
    set: (o, k, v) => ((o[k] = v), true),
  });
  return {
    env, scope, toasts, reg, lists, log, timers,
    el(sel, props) { const e = makeEl("auto", props); reg.set(sel, e); return e; },
    list(sel, els) { lists.set(sel, els); },
    // run all pending long timers (toast auto-hide) = "time passes"
    elapse() { const t = timers.splice(0); t.forEach((x) => x.fn()); },
    toastTexts() { return toasts.children.map((c) => ({ cls: c.className, text: c.textContent })); },
  };
}

// compile app.js fragments into functions bound to an environment.
// `parts` = array of source snippets (function declarations / class / const), `names` = what to return.
export function bind(sandbox, parts, names) {
  const src = `with (__scope) {\n${parts.join("\n")}\nreturn { ${names.join(", ")} };\n}`;
  const f = vm.runInThisContext(`(function (__scope) {\n${src}\n})`);
  return f(sandbox.scope);
}

export const flush = async (n = 30) => { for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r)); };
