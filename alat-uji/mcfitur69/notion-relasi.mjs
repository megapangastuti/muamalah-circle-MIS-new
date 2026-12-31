// MCFITUR-69 test tool — in-memory Notion for the donor/sponsor databases: create database, query (100 per page),
// create/read/update/trash page, select options that grow on write, file uploads. No network, synthetic data only.
export const PARENT = "42a66c0568f881a6a66af55651fa9123";
const hex = (s) => String(s || "").replace(/-/g, "").toLowerCase();

export function createNotion() {
  const st = { dbs: new Map(), pages: new Map(), uploads: [], creates: 0, queries: 0, failQuery: false, seq: 0 };
  const nid = (c) => c + String(++st.seq).padStart(31, "0");
  const rt = (a) => (a || []).map((t) => ({ ...t, plain_text: t.text?.content ?? "" }));
  const addDb = (title, properties) => {
    const d = { id: nid("d"), ds: nid("e"), title, props: JSON.parse(JSON.stringify(properties)) };
    st.dbs.set(d.id, d);
    return d;
  };
  const byDs = (id) => [...st.dbs.values()].find((d) => d.ds === hex(id));
  const dsJson = (d) => ({ object: "data_source", id: d.ds, parent: { type: "database_id", database_id: d.id }, title: [{ plain_text: d.title }], properties: Object.fromEntries(Object.entries(d.props).map(([n, v]) => [n, { id: n, name: n, type: Object.keys(v)[0], ...v }])) });
  const dbJson = (d) => ({ object: "database", id: d.id, parent: { type: "page_id", page_id: st.parent || PARENT }, data_sources: [{ id: d.ds, name: d.title }] });
  const apply = (p, props) => {
    const d = byDs(p.ds);
    for (const [name, val] of Object.entries(props || {})) {
      if (!d.props[name]) return name;
      const type = Object.keys(d.props[name])[0];
      let v = val[type];
      if (type === "title" || type === "rich_text") v = rt(v);
      if (type === "files") v = (v || []).map((f) => ({ name: f.name, type: "file", file: { url: "https://files.example.test/" + f.file_upload.id } }));
      if (type === "select" && v && !d.props[name].select.options.some((o) => o.name === v.name)) d.props[name].select.options.push({ name: v.name });
      p.props[name] = { id: name, type, [type]: v };
    }
    return null;
  };
  const pageJson = (p) => ({ object: "page", id: p.id, url: "", created_time: p.created, in_trash: p.trashed, parent: { type: "data_source_id", data_source_id: p.ds }, properties: p.props });
  const err = (status, message) => [{ object: "error", status, code: "mock", message }, status];
  // Returns [json, status] for a request about these databases, or null for everything else.
  function handle(method, path, body) {
    const id = hex((/^\/v1\/[a-z_]+\/([^/]+)/.exec(path) || [])[1]);
    if (method === "GET" && path.endsWith("/children") && id === PARENT) return [{ results: [...st.dbs.values()].map((d) => ({ id: d.id, type: "child_database", child_database: { title: d.title } })), has_more: false }, 200];
    if (method === "POST" && path === "/v1/databases") {
      if (hex(body.parent?.page_id) !== PARENT) return err(400, "wrong parent");
      st.creates++;
      return [dbJson(addDb(body.title[0].text.content, body.initial_data_source.properties)), 200];
    }
    if (method === "GET" && path.startsWith("/v1/databases/") && st.dbs.has(id)) return [dbJson(st.dbs.get(id)), 200];
    if (path.startsWith("/v1/data_sources/") && byDs(id)) {
      if (method === "GET") return [dsJson(byDs(id)), 200];
      st.queries++;
      if (st.failQuery) return err(400, "mock query failure");
      const all = [...st.pages.values()].filter((p) => p.ds === id && !p.trashed).reverse(), start = Number(body.start_cursor || 0), more = start + 100 < all.length;
      return [{ results: all.slice(start, start + 100).map(pageJson), has_more: more, next_cursor: more ? String(start + 100) : null }, 200];
    }
    if (method === "POST" && path === "/v1/pages" && byDs(body.parent?.data_source_id)) {
      const p = { id: nid("f"), ds: hex(body.parent.data_source_id), props: {}, trashed: false, created: new Date(1.8e12 + st.seq * 6e4).toISOString() }, bad = apply(p, body.properties);
      if (bad) return err(400, "unknown property " + bad);
      st.pages.set(p.id, p);
      return [pageJson(p), 200];
    }
    if (path.startsWith("/v1/pages/") && st.pages.has(id)) {
      const p = st.pages.get(id);
      if (method === "PATCH") { if ("in_trash" in body) p.trashed = body.in_trash; const bad = apply(p, body.properties); if (bad) return err(400, "unknown property " + bad); }
      return [pageJson(p), 200];
    }
    if (method === "POST" && path === "/v1/file_uploads") { st.uploads.push(body); return [{ id: "fu" + st.uploads.length }, 200]; }
    if (method === "POST" && /^\/v1\/file_uploads\/[^/]+\/send$/.test(path)) return [{ status: "uploaded" }, 200];
    return null;
  }
  return { st, handle, addDb };
}
