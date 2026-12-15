// REC-01 — minimal markup-backed DOM for the diagnostic harnesses (test tool only, never shipped).
// Elements exist only when the markup actually rendered by the application contains them: innerHTML /
// insertAdjacentHTML parse the HTML into a node tree, and querySelector / querySelectorAll return null / [] when no node
// matches (real DOM semantics). Every addEventListener is recorded and can be dispatched; event objects bubble to the
// ancestors (needed for the modal's own click-to-close listener). Form controls are reachable as form[name] like
// HTMLFormElement. Supported selectors: tag, #id, .class, [attr], [attr=v], [attr="v"], [attr^="v"], :checked,
// compound and descendant combinations, comma lists. Anything else throws (no silent fallback).
const VOID = new Set(["input", "br", "img", "hr", "meta", "link", "source", "wbr", "col", "area", "base", "embed", "param", "track"]);
const RAW = new Set(["textarea", "script", "style"]);
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " };
const decode = (s) => s.replace(/&(#\d+|#x[0-9a-f]+|\w+);/gi, (m, e) => (e in ENT ? ENT[e] : e[0] === "#" ? String.fromCodePoint(e[1] === "x" ? parseInt(e.slice(2), 16) : +e.slice(1)) : m));
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

export function createDocument() {
  const stats = { added: 0, removed: 0 };
  const allNodes = new Set();

  function parse(html, parent) {
    const out = [];
    const stack = [{ node: parent, kids: out }];
    const re = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9-]+)\s*>|<([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+|<)/g;
    let m;
    const top = () => stack[stack.length - 1];
    while ((m = re.exec(html))) {
      if (m[0].startsWith("<!--")) continue;
      if (m[1]) { // closing tag
        const t = m[1].toLowerCase();
        for (let i = stack.length - 1; i > 0; i--) if (stack[i].node.localName === t) { stack.length = i; break; }
        continue;
      }
      if (m[2]) {
        const t = m[2].toLowerCase(), attrs = {};
        for (const a of (m[3] || "").matchAll(/([^\s=>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? "");
        const el = createElement(t, attrs);
        el.parentNode = top().node; top().kids.push(el);
        if (RAW.has(t)) { // raw text content up to the closing tag
          const end = html.toLowerCase().indexOf(`</${t}`, re.lastIndex);
          const text = html.slice(re.lastIndex, end < 0 ? html.length : end);
          el._text = decode(text);
          re.lastIndex = end < 0 ? html.length : html.indexOf(">", end) + 1;
        } else if (!VOID.has(t) && !m[4]) stack.push({ node: el, kids: el.childNodes });
        continue;
      }
      if (m[5] && m[5].trim()) top().kids.push({ nodeType: 3, text: decode(m[5]), parentNode: top().node });
    }
    return out;
  }

  function createElement(tag, attrs = {}) {
    const ls = {};
    const el = {
      nodeType: 1, localName: String(tag).toLowerCase(), attrs: { ...attrs }, childNodes: [], parentNode: null, _text: null,
      __ls: ls, style: {}, _props: {},
      get tagName() { return this.localName.toUpperCase(); },
      get id() { return this.attrs.id || ""; },
      get className() { return this.attrs.class || ""; }, set className(v) { this.attrs.class = String(v); },
      get dataset() {
        const self = this;
        return new Proxy({}, {
          get: (_, k) => { const n = Object.keys(self.attrs).find((a) => a.startsWith("data-") && camel(a.slice(5)) === k); return n === undefined ? undefined : self.attrs[n]; },
          set: (_, k, v) => { self.attrs["data-" + String(k).replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())] = String(v); return true; },
          has: (_, k) => Object.keys(self.attrs).some((a) => a.startsWith("data-") && camel(a.slice(5)) === k),
        });
      },
      get classList() {
        const self = this, list = () => (self.attrs.class || "").split(/\s+/).filter(Boolean);
        return {
          contains: (c) => list().includes(c),
          add: (...c) => { self.attrs.class = [...new Set([...list(), ...c])].join(" "); },
          remove: (...c) => { self.attrs.class = list().filter((x) => !c.includes(x)).join(" "); },
          toggle: (c, on) => { const has = list().includes(c); const want = on === undefined ? !has : !!on; want ? el.classList.add(c) : el.classList.remove(c); return want; },
        };
      },
      get children() { return this.childNodes.filter((n) => n.nodeType === 1); },
      get value() {
        if ("value" in this._props) return this._props.value;
        if (this.localName === "textarea") return this._text || "";
        if (this.localName === "select") { const o = this.querySelectorAll("option"); const s = o.find((x) => "selected" in x.attrs) || o.find((x) => !("disabled" in x.attrs)) || o[0]; return s ? s.value : ""; }
        if (this.localName === "option") return "value" in this.attrs ? this.attrs.value : this.textContent;
        return this.attrs.value ?? "";
      },
      set value(v) {
        if (this.localName === "select") { for (const o of this.querySelectorAll("option")) delete o.attrs.selected; const t = this.querySelectorAll("option").find((o) => o.value === String(v)); if (t) t.attrs.selected = ""; return; }
        this._props.value = String(v);
      },
      get checked() { return "checked" in this._props ? this._props.checked : "checked" in this.attrs; }, set checked(v) { this._props.checked = !!v; },
      get disabled() { return "disabled" in this._props ? this._props.disabled : "disabled" in this.attrs; }, set disabled(v) { this._props.disabled = !!v; },
      get textContent() { return this._text !== null ? this._text : this.childNodes.map((n) => (n.nodeType === 3 ? n.text : n.textContent)).join(""); },
      // DOM semantics: textContent= replaces the children by ONE text node, so children appended afterwards (e.g. the close
      // button of mc31Note) are part of textContent. Raw-text elements (textarea / script / style) keep their raw text.
      set textContent(v) {
        this.childNodes.forEach(detach); this.childNodes = []; const t = String(v);
        if (RAW.has(this.localName)) { this._text = t; return; }
        this._text = null; this._html = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        if (t !== "") this.childNodes.push({ nodeType: 3, text: t, parentNode: this });
      },
      get innerHTML() { return this._html ?? ""; },
      set innerHTML(v) { this.childNodes.forEach(detach); this._text = null; this._html = String(v); this.childNodes = parse(String(v), this); this.childNodes.forEach(attachMark); },
      insertAdjacentHTML(pos, html) {
        const nodes = parse(String(html), this);
        if (pos === "afterbegin") this.childNodes.unshift(...nodes);
        else if (pos === "beforeend") this.childNodes.push(...nodes);
        else throw new Error("insertAdjacentHTML position not supported by minidom: " + pos);
        this._html = (pos === "afterbegin" ? html + (this._html ?? "") : (this._html ?? "") + html);
        nodes.forEach(attachMark);
      },
      appendChild(c) { if (c.parentNode) c.remove(); c.parentNode = this; this.childNodes.push(c); attachMark(c); return c; },
      remove() { const p = this.parentNode; if (p) { p.childNodes = p.childNodes.filter((x) => x !== this); this.parentNode = null; detach(this); } },
      contains(n) { for (let x = n; x; x = x.parentNode) if (x === this) return true; return false; },
      setAttribute(k, v) { this.attrs[k.toLowerCase()] = String(v); }, getAttribute(k) { return this.attrs[k.toLowerCase()] ?? null; },
      hasAttribute(k) { return k.toLowerCase() in this.attrs; }, removeAttribute(k) { delete this.attrs[k.toLowerCase()]; },
      focus() {}, select() {}, scrollIntoView() {}, click() { return this.dispatch("click"); },
      querySelector(s) { return this.querySelectorAll(s)[0] || null; },
      querySelectorAll(s) { const list = compile(s), out = []; walk(this, (n) => { if (list.some((f) => f(n, this))) out.push(n); }); return out; },
      closest(s) { const list = compile(s); for (let x = this; x && x.nodeType === 1; x = x.parentNode) if (list.some((f) => f(x, null))) return x; return null; },
      addEventListener(t, fn) { (ls[t] = ls[t] || []).push(fn); stats.added++; },
      removeEventListener(t, fn) { const a = ls[t] || []; const i = a.indexOf(fn); if (i >= 0) { a.splice(i, 1); stats.removed++; } },
      listenerCount(t) { return t ? (ls[t] || []).length : Object.values(ls).reduce((n, a) => n + a.length, 0); },
      // dispatch with bubbling; resolves when every (async) handler settled
      dispatch(type, init = {}) {
        const ev = { type, target: this, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, stopPropagation() { this._stop = true; }, ...init };
        const ps = [];
        for (let x = this; x && !ev._stop; x = x.parentNode) { ev.currentTarget = x; for (const fn of [...(x.__ls?.[type] || [])]) ps.push(fn.call(x, ev)); if (type === "submit" && x === this && typeof x.onsubmit === "function") ps.push(x.onsubmit(ev)); if (type === "change" && x === this && typeof x.onchange === "function") ps.push(x.onchange(ev)); if (type === "click" && typeof x.onclick === "function") ps.push(x.onclick(ev)); }
        return Promise.all(ps);
      },
    };
    allNodes.add(el);
    // HTMLFormElement named access: form.date, form.pstart … (only controls that exist in the rendered markup)
    if (el.localName === "form") {
      return new Proxy(el, {
        get(o, k, rcv) {
          if (typeof k === "string" && !(k in o)) { const c = o.querySelectorAll(`[name="${k}"]`).filter((n) => ["input", "select", "textarea", "button"].includes(n.localName)); if (c.length) return c[0]; }
          return Reflect.get(o, k, rcv);
        },
      });
    }
    return el;
  }
  function attachMark() {}
  function detach() {}
  function walk(root, fn) { for (const c of root.childNodes) if (c.nodeType === 1) { fn(c); walk(c, fn); } }

  // ---------- selectors ----------
  const cache = new Map();
  function compile(sel) {
    if (cache.has(sel)) return cache.get(sel);
    const list = splitTop(sel, ",").map((s) => compileComplex(s.trim()));
    cache.set(sel, list);
    return list;
  }
  function splitTop(s, ch) { const out = []; let d = 0, q = null, cur = ""; for (const c of s) { if (q) { if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === "[") d++; else if (c === "]") d--; else if (c === ch && !d) { out.push(cur); cur = ""; continue; } cur += c; } out.push(cur); return out; }
  function compileComplex(s) {
    const parts = splitTop(s.replace(/\s+/g, " "), " ").filter(Boolean).map(compileCompound);
    return (n, scope) => {
      if (!parts[parts.length - 1](n)) return false;
      let x = n.parentNode;
      for (let i = parts.length - 2; i >= 0; i--) {
        while (x && x.nodeType === 1 && x !== scope && !parts[i](x)) x = x.parentNode;
        if (!x || x.nodeType !== 1 || x === scope) return false;
        x = x.parentNode;
      }
      return true;
    };
  }
  function compileCompound(s) {
    const tests = [], re = /^([a-zA-Z][\w-]*|\*)|#([\w-]+)|\.([\w-]+)|\[([\w-]+)(?:(\^?=)(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]|:(checked)/y;
    let i = 0;
    while (i < s.length) {
      re.lastIndex = i; const m = re.exec(s);
      if (!m) throw new Error(`minidom: unsupported selector "${s}"`);
      if (m[1] && m[1] !== "*") { const t = m[1].toLowerCase(); tests.push((n) => n.localName === t); }
      if (m[2]) tests.push((n) => n.attrs.id === m[2]);
      if (m[3]) tests.push((n) => (n.attrs.class || "").split(/\s+/).includes(m[3]));
      if (m[4]) { const a = m[4].toLowerCase(), op = m[5], v = m[6] ?? m[7] ?? m[8]; tests.push((n) => a in n.attrs && (!op || (op === "=" ? n.attrs[a] === v : n.attrs[a].startsWith(v)))); }
      if (m[9]) tests.push((n) => n.checked === true);
      i = re.lastIndex;
    }
    return (n) => tests.every((t) => t(n));
  }

  const html = createElement("html"), body = createElement("body");
  html.appendChild(body);
  body.style = {};
  const document = {
    body, documentElement: html, visibilityState: "visible", hidden: false,
    createElement: (t) => createElement(t),
    querySelector: (s) => html.querySelector(s), querySelectorAll: (s) => html.querySelectorAll(s),
    addEventListener() {}, removeEventListener() {},
  };
  return { document, body, stats, createElement, parse };
}
