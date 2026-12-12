// MCFITUR-58 — Kalender & Konten Sosmed (divisi Media).
//   - Every Media member (PIC, Staff, Volunteer level) may edit, change the status of and trash rows of the Media content
//     calendar (Notion data source "Content") from the website; other databases keep their existing rules.
//   - Non-Media staff keep the existing refusal, without any extra Notion request.
//   - Frontend: own sidebar menu + route #/konten, Media worksheet without the content tab, quick status, copy link,
//     multi-link editor (extra links in the "(lainnya)" text columns), "Yang baru" v58, version label.
// Requires a built artifact (node scripts/build.mjs). MCFITUR-33/34 mocks only: no production, no real Notion,
// Google, Zoom, email or push. Run: node alat-uji/mcfitur58/test-kalender-konten.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { F, ROOT, loadArtifact, artifactPath, scenario, warmup } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);
const src = fs.readFileSync(artifactPath(), "utf8");
const fm = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
const app = fm ? zlib.gunzipSync(Buffer.from(fm[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";

const CONTENT = "dbc66c05-68f8-829d-b1a6-8728a27584d4", TOPICS = "1e266c05-68f8-82c8-8064-07cb086f96c8";
const ROW_C = "58000000-0000-4000-8000-000000000001", ROW_T = "58000000-0000-4000-8000-000000000002";
const PARENT = { [ROW_C]: CONTENT, [ROW_T]: TOPICS };
const staffM = F.user(11, "Staff", "Media"), volM = F.user(12, "Volunteer", "Media"), picM = F.user(13, "PIC", "Media"),
  staffP = F.user(14, "Staff", "Program"), koor = F.KOOR;
const people = [staffM, volM, picM, staffP];

let failures = 0, scenarios = 0;
const report = (id, checks) => {
  scenarios++;
  const bad = checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info !== undefined ? " — " + c.info : ""}`);
};
const run = async (id, body) => report(id, (await scenario(id, people, {}, body, { mod })).checks);

// The shared Notion mock returns pages without a parent. Answer GET/PATCH /v1/pages/<row> with the row's parent data
// source here (recording every call), and leave every other request to the offline network router.
async function withPages(fn) {
  const orig = globalThis.fetch, seen = [];
  globalThis.fetch = async (input, init = {}) => {
    const u = new URL(String((input && input.url) || input)), method = (init.method || (input && input.method) || "GET").toUpperCase();
    const m = u.host === "api.notion.com" && /^\/v1\/pages\/([0-9a-f-]{36})$/.exec(u.pathname);
    if (m && PARENT[m[1]]) {
      seen.push(method + " " + m[1] + (init.body ? " " + init.body : ""));
      return new Response(JSON.stringify({ object: "page", id: m[1], url: "", created_time: "2026-12-01T00:00:00Z", parent: { type: "data_source_id", data_source_id: PARENT[m[1]] }, properties: {} }), { status: 200, headers: { "content-type": "application/json" } });
    }
    return orig(input, init);
  };
  try { return await fn(seen); } finally { globalThis.fetch = orig; }
}
const as = async (sc, who, method, p, body) => sc.call(method, p, { cookie: await sc.as(who), ...(body ? { body } : {}) });

// ---- 1. permission flags of the content calendar and (unchanged) Topics
await run("flags", async (sc, ck) => {
  for (const [who, label] of [[staffM, "Media Staff"], [volM, "Media Volunteer-level"], [picM, "Media PIC"], [koor, "Koordinator"]]) {
    const r = await as(sc, who, "GET", `/api/db/${CONTENT}?all=1`);
    ck(r.status === 200 && r.json?.canWrite === true && r.json?.canEdit === true && r.json?.canDelete === true, `${label}: canWrite/canEdit/canDelete on Content`, r.status + " " + JSON.stringify({ w: r.json?.canWrite, e: r.json?.canEdit, d: r.json?.canDelete, err: r.json?.error }));
  }
  const t = await as(sc, staffM, "GET", `/api/db/${TOPICS}?all=1`);
  ck(t.status === 200 && t.json?.canEdit === false && t.json?.canDelete === false, "Media Staff on Topics: rules unchanged (no edit, no delete)", t.status + " " + JSON.stringify({ e: t.json?.canEdit, d: t.json?.canDelete }));
});

// ---- 2. edit / status change from the website
await run("patch", async (sc, ck) => {
  await withPages(async (seen) => {
    for (const [who, label] of [[staffM, "Media Staff"], [volM, "Media Volunteer-level"], [picM, "Media PIC"]]) {
      seen.length = 0;
      const r = await as(sc, who, "PATCH", `/api/rows/${ROW_C}`, { values: { Status: "Editing" } });
      ck(r.status === 200 && r.json?.ok === true, `${label} changes the status of a content row`, r.status + " " + (r.json?.error || ""));
      ck(seen.filter((x) => x.startsWith("GET ")).length === 1 && seen.some((x) => x.startsWith("PATCH ")), `${label}: one page read (reused), one update`, JSON.stringify(seen.map((x) => x.slice(0, 6))));
    }
    seen.length = 0;
    const before = sc.net.n.notion || 0;
    const o = await as(sc, staffP, "PATCH", `/api/rows/${ROW_C}`, { values: { Status: "Editing" } });
    ck(o.status === 403 && /Hanya Koordinator\/PIC/.test(o.json?.error || ""), "non-Media Staff: refused as before", o.status + " " + (o.json?.error || ""));
    ck(seen.length === 0 && (sc.net.n.notion || 0) === before, "non-Media Staff: no Notion request before the refusal (unchanged)", seen.length + " / " + ((sc.net.n.notion || 0) - before));
    const t = await as(sc, staffM, "PATCH", `/api/rows/${ROW_T}`, { values: { Name: "x" } });
    ck(t.status === 403 && /Hanya Koordinator\/PIC/.test(t.json?.error || ""), "Media Staff on another database (Topics): refused as before", t.status + " " + (t.json?.error || ""));
  });
});

// ---- 3. delete (trash) and restore
await run("delete", async (sc, ck) => {
  await withPages(async (seen) => {
    const d = await as(sc, staffM, "DELETE", `/api/rows/${ROW_C}`);
    ck(d.status === 200 && d.json?.ok === true && d.json?.restored === false, "Media Staff trashes a content row", d.status + " " + (d.json?.error || ""));
    ck(seen.some((x) => x.startsWith("PATCH ") && /in_trash|archived/.test(x)), "row moved to the Notion trash (recoverable)", JSON.stringify(seen));
    const v = await as(sc, volM, "POST", `/api/rows/${ROW_C}/restore`);
    ck(v.status === 200 && v.json?.restored === true, "Media member restores the row", v.status + " " + (v.json?.error || ""));
    const o = await as(sc, staffP, "DELETE", `/api/rows/${ROW_C}`);
    ck(o.status === 403, "non-Media Staff cannot delete", o.status);
    const t = await as(sc, staffM, "DELETE", `/api/rows/${ROW_T}`);
    ck(t.status === 403, "Media Staff cannot delete Topics rows (unchanged)", t.status);
  });
});

// ---- 4. pure helper: link splitting
{
  const pick = (name) => { const i = app.indexOf("function " + name + "("), j = app.indexOf("\nfunction ", i + 1); return app.slice(i, j); };
  const ctx = {};
  vm.runInNewContext(pick("mc58Split") + ";this.sp=mc58Split;", ctx);
  const checks = [];
  const ck = (ok, label, info) => checks.push({ ok: !!ok, label, info });
  ck(JSON.stringify(ctx.sp("https://a.test/1\nhttps://b.test/2  https://c.test/3")) === '["https://a.test/1","https://b.test/2","https://c.test/3"]', "newline / space separated links");
  ck(JSON.stringify(ctx.sp("")) === "[]" && JSON.stringify(ctx.sp(undefined)) === "[]" && JSON.stringify(ctx.sp(null)) === "[]", "empty values give no links");
  report("helpers", checks);
}

// ---- 5. frontend and release notes
{
  const zo = fs.readFileSync(path.join(ROOT, "src", "legacy", "33-mc6-control-center.js"), "utf8");
  const has = (s) => app.includes(s);
  report("frontend", [
    [app.length > 0, "Fn decoded"],
    [has('l==="kerja"&&n.get("m")==="konten"?location.replace("#/konten"):l==="konten"?await mc58Page(n):l==="kerja"?await kd():'), "route #/konten + redirect of #/kerja?m=konten"],
    [has('mc58Nav()&&t.push({g:"Utama",href:"#/konten",ico:"\\u{1F4C5}",t:"Kalender & Konten Sosmed"})'), "sidebar menu Kalender & Konten Sosmed"],
    [!has('["konten","\\u{1F4C5} Kalender & Social Media Content"]'), "no content-calendar tab left in any Lembar Kerja"],
    [has('e==="konten"&&a==="media")await ce(d)'), "division page tab Social Media Content preserved"],
    [!has("Lembar kerja & kalender konten") && has('a==="media"&&t.push({href:"#/konten"'), "Media division submenu: Lembar kerja divisi + link to #/konten"],
    [has("${e.canEdit?mc58Sel(A,d):\"\"}") && has("mc58Bind(a,v)") && has('method:"PATCH",body:{values:{Status:s.value}}'), "quick status select on board cards (canEdit only)"],
    [has("mc58Show(e,I,v)") && has("data-sh58") && has("#/konten?id="), "detail: copy-link button with #/konten?id= deep link"],
    [has('mc58Links(c("#rf"),a)') && has('"Link Content Final (lainnya)"') && has('"Link Bahan Konten (lainnya)"') && has("Tambah link"), "multi-link editor in the add/edit form"],
    [has('...mc58Split(a.props["Link Content Final (lainnya)"])'), "Repliz scheduling takes the extra final links"],
    [/\{v:"58",date:"13 Des 2026",items:\[[^]*?Kalender & Konten Sosmed/.test(app) && app.indexOf('{v:"58"') > app.indexOf('{v:"48"'), "\"Yang baru\" popup v58 after 48"],
    [/version: "MCFITUR-58",/.test(zo), "Pusat Kendali version label = MCFITUR-58"],
    [has('"konten": ["U07", "Kalender & Konten Sosmed"]') && has('"kerja": ["U02", "Lembar Kerja Saya"]'), "feature id [MC-U07] for the new page, [MC-U02] preserved"],
  ].map(([ok, label]) => ({ ok: !!ok, label })));
}

console.log(`\nMCFITUR-58 kalender konten: ${scenarios - failures}/${scenarios} PASS`);
process.exit(failures ? 1 : 0);
