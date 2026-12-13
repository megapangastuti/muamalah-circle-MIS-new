// MCFITUR-48 — Drive proyek ([MC-R07] Google Drive Project for volunteers, [MC-F03] Google Drive for pengurus).
//   - The "Folder Drive proyek" link saved on a project appears automatically in the volunteer Drive page.
//   - A project the user belongs to without a folder link is listed as locked (no url, no in-website access).
//   - Pengurus see their project folders (group "proyek") next to their division folders in /api/drive/folders.
//   - Opening, creating in and uploading to a project folder is only allowed for project members (and Koordinator);
//     a project without a folder link is refused (no folder is ever auto-created for a project).
// Requires a built artifact (node scripts/build.mjs). MCFITUR-33/34 mocks only: no production, no real Notion,
// Google, Zoom, email or push. Run: node alat-uji/mcfitur48/test-drive-proyek.mjs
import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { F, ROOT, loadArtifact, artifactPath, scenario, warmup, GOOGLE } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);
const src = fs.readFileSync(artifactPath(), "utf8");
const fm = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
const app = fm ? zlib.gunzipSync(Buffer.from(fm[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";

const FOLDER = "1AbCdEfGhIjKlMnOpQrStUv";
const DRIVE = `https://drive.google.com/drive/folders/${FOLDER}?usp=sharing`;
const ketua = F.user(1), vol = F.user(2), outsider = F.user(3),
  staff = F.user(4, "Staff", "Media"), staffOut = F.user(5, "Staff", "Media"), koor = F.user(6, "Koordinator", "Koordinator");
const people = [ketua, vol, outsider, staff, staffOut, koor];
const team = [ketua, vol, staff];
const seed = (projExtra = {}) => ({ ["proj:" + F.PID]: F.project(team, projExtra), projidx: [F.PID], ...GOOGLE });
const KEY = "pj:" + F.PID;

let failures = 0, scenarios = 0;
const report = (id, checks) => {
  scenarios++;
  const bad = checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info !== undefined ? " — " + c.info : ""}`);
};
const run = async (id, s, body) => report(id, (await scenario(id, people, s, body, { mod })).checks);
const get = async (sc, who, p) => sc.call("GET", p, { cookie: await sc.as(who) });
const kvWrites = (sc) => sc.kv.stats.ops.put.ok;
const upload = async (sc, who, division) => {
  const fd = new FormData();
  fd.append("division", division);
  fd.append("values", "{}");
  fd.append("file:upload", new File(["isi uji"], "uji.txt", { type: "text/plain" }));
  // The shared Drive mock has no resumable-upload session (no Location header). Answer only that one call here,
  // record the target parent folder, and leave every other request to the offline network router.
  const orig = globalThis.fetch, parents = [];
  globalThis.fetch = async (input, init = {}) => {
    const u = String((input && input.url) || input);
    if (u.startsWith("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable")) {
      parents.push(...(JSON.parse(init.body || "{}").parents || []));
      return new Response("{}", { status: 200, headers: { Location: "https://www.googleapis.com/upload/drive/v3/mock-session" } });
    }
    return orig(input, init);
  };
  try {
    const res = await mod.default.fetch(
      new Request(F.ORIGIN + "/api/upload", { method: "POST", headers: { Cookie: await sc.as(who), "X-MC": "1", "CF-Connecting-IP": "203.0.113.7" }, body: fd }),
      sc.env,
      { waitUntil() {}, passThroughOnException() {} },
    );
    return { status: res.status, json: await res.json().catch(() => null), parents };
  } finally {
    globalThis.fetch = orig;
  }
};

// ---- 1. volunteer Drive page: project link appears automatically, with an in-website key
await run("vol-drive-linked", seed({ drive: DRIVE }), async (sc, ck) => {
  const w = kvWrites(sc), r = await get(sc, vol, "/api/vol"), d = (r.json?.drives || []).find((x) => x.project === F.PID);
  ck(r.status === 200, "GET /api/vol 200", r.status);
  ck(!!d && d.url === DRIVE && d.key === KEY && d.auto === true && !d.locked, "member volunteer sees the project folder with key pj:<id>", JSON.stringify(d));
  ck(kvWrites(sc) === w, "no KV writes for the read", kvWrites(sc) - w);
});

// ---- 2. no link yet: member sees a locked card, nobody gets a url
await run("vol-drive-locked", seed({ drive: "" }), async (sc, ck) => {
  const r = await get(sc, vol, "/api/vol"), d = (r.json?.drives || []).find((x) => x.project === F.PID);
  ck(!!d && d.locked === true && d.url === "" && !d.key, "member volunteer sees a locked entry without url/key", JSON.stringify(d));
  const o = await get(sc, outsider, "/api/vol");
  ck(!(o.json?.drives || []).some((x) => x.project === F.PID), "non-member volunteer does not see the project at all");
});

// ---- 3. non-member volunteer never receives the folder link
await run("vol-drive-nonmember", seed({ drive: DRIVE }), async (sc, ck) => {
  const o = await get(sc, outsider, "/api/vol");
  ck(o.status === 200 && !(o.json?.drives || []).some((x) => x.url === DRIVE), "non-member volunteer: project folder not listed");
});

// ---- 4. pengurus Drive page: project folders grouped next to division folders
await run("workspace-folders", seed({ drive: DRIVE }), async (sc, ck) => {
  const w = kvWrites(sc), s = await get(sc, staff, "/api/drive/folders"), F1 = s.json?.folders || [];
  const p = F1.find((x) => x.key === KEY);
  ck(s.status === 200 && F1.some((x) => x.key === "media" && x.group === "divisi"), "staff keeps the division folder (group divisi)", JSON.stringify(F1.map((x) => x.key)));
  ck(!!p && p.group === "proyek" && p.url === DRIVE && !p.locked, "staff member sees the project folder (group proyek)", JSON.stringify(p));
  const o = await get(sc, staffOut, "/api/drive/folders");
  ck(!(o.json?.folders || []).some((x) => x.group === "proyek"), "staff non-member: no project folders");
  const k = await get(sc, koor, "/api/drive/folders");
  ck((k.json?.folders || []).some((x) => x.key === KEY), "Koordinator sees every project folder");
  ck(kvWrites(sc) === w, "no KV writes for folder listing", kvWrites(sc) - w);
});

// ---- 5. opening the folder in the website: members only
await run("workspace-open", seed({ drive: DRIVE }), async (sc, ck) => {
  const q = "/api/drive?division=" + encodeURIComponent(KEY);
  const m = await get(sc, staff, q);
  ck(m.status === 200 && m.json?.connected === true && m.json?.rootId === FOLDER, "member opens the project folder (root = folder id from the link)", m.status + " " + m.json?.rootId);
  const v = await get(sc, vol, q);
  ck(v.status === 200 && v.json?.rootId === FOLDER, "member volunteer opens the project folder", v.status);
  const o = await get(sc, staffOut, q);
  ck(o.status === 403, "non-member gets 403", o.status);
  const vo = await get(sc, outsider, q);
  ck(vo.status === 403, "non-member volunteer gets 403", vo.status);
  const bad = await get(sc, staff, "/api/drive?division=" + encodeURIComponent("pj:../x"));
  ck(bad.status === 403, "malformed project key refused", bad.status);
});

// ---- 6. locked project folder: refused, never auto-created
await run("workspace-locked", seed({ drive: "" }), async (sc, ck) => {
  const f = await get(sc, staff, "/api/drive/folders"), p = (f.json?.folders || []).find((x) => x.key === KEY);
  ck(!!p && p.locked === true && p.url === "", "folder list marks the project as locked", JSON.stringify(p));
  const before = sc.net.n["google drive"] || 0, r = await get(sc, staff, "/api/drive?division=" + encodeURIComponent(KEY));
  ck(r.status === 400 && /belum diisi/.test(r.json?.error || r.text || ""), "opening a project without link → 400 'belum diisi'", r.status + " " + (r.json?.error || ""));
  ck((sc.net.n["google drive"] || 0) === before, "no Drive API call (no auto-created folder)");
});

// ---- 6b. a project link that points to a division folder is never opened as a project folder
await run("workspace-reserved", { ...seed({ drive: "https://drive.google.com/drive/folders/1JxYSbTfKm5w_N3_3tBjGk8pHr8sDrdSQ" }) }, async (sc, ck) => {
  const f = await get(sc, staff, "/api/drive/folders"), p = (f.json?.folders || []).find((x) => x.key === KEY);
  ck(!!p && p.locked === true && p.url === "", "project link = Media division folder → listed as locked", JSON.stringify(p));
  const r = await get(sc, vol, "/api/drive?division=" + encodeURIComponent(KEY));
  ck(r.status === 400, "volunteer member cannot open the division folder through the project", r.status);
  const v = await get(sc, vol, "/api/vol"), d = (v.json?.drives || []).find((x) => x.project === F.PID);
  ck(!!d && !d.key, "Ruang Relawan: no in-website key for that link", JSON.stringify(d));
});

// ---- 7. create file and upload: members only
await run("workspace-write", seed({ drive: DRIVE }), async (sc, ck) => {
  const body = { division: KEY, folder: FOLDER, kind: "doc", name: "Notulen" };
  const m = await sc.call("POST", "/api/drive/create", { cookie: await sc.as(staff), body });
  ck(m.status === 200 && m.json?.ok === true, "member creates a file in the project folder", m.status);
  const o = await sc.call("POST", "/api/drive/create", { cookie: await sc.as(staffOut), body });
  ck(o.status === 403, "non-member cannot create", o.status);
  const u = await upload(sc, vol, KEY);
  ck(u.status === 200 && u.json?.folder?.id === FOLDER && u.parents.join() === FOLDER, "member volunteer uploads into the project folder", u.status + " " + JSON.stringify(u.json?.folder || u.json) + " parents=" + u.parents);
  const uo = await upload(sc, outsider, KEY);
  ck(uo.status === 403 && uo.parents.length === 0, "non-member volunteer cannot upload (nothing sent to Drive)", uo.status);
  const ud = await upload(sc, vol, "media");
  ck(ud.status === 403 && ud.parents.length === 0, "volunteer still cannot upload to a division folder", ud.status);
});

// ---- 8. pure helpers (source fragment): link parsing, Notion projects, de-duplication
{
  const frag = fs.readFileSync(path.join(ROOT, "src", "legacy", "15-mcpj-project-helpers.js"), "utf8");
  const pick = (name) => { const i = frag.indexOf("function " + name + "("), j = frag.indexOf("\n}\n", i); return frag.slice(i, j + 2); };
  const ROOTF = "1RootFolderAbcdefghij", DIVF = "1DivisionFolderAbcdef";
  const ctx = { Be: ROOTF, ee: [{ drive: "https://drive.google.com/drive/folders/" + DIVF }], pt: (a) => (String(a || "").match(/folders\/([A-Za-z0-9_-]+)/) || [])[1] || null };
  vm.runInNewContext(pick("mc48Fid") + pick("mc48Reserved") + pick("mc48VolDrives") + "this.fid=mc48Fid;this.vd=mc48VolDrives;", ctx);
  const checks = [];
  const ck = (ok, label, info) => checks.push({ ok: !!ok, label, info });
  ck(ctx.fid(DRIVE) === FOLDER, "folder id from a /drive/folders/ link");
  ck(ctx.fid(`https://drive.google.com/drive/u/1/folders/${FOLDER}`) === FOLDER, "folder id from a /drive/u/1/folders/ link");
  ck(ctx.fid("https://docs.google.com/document/d/abc/edit") === null && ctx.fid("http://drive.google.com/drive/folders/" + FOLDER) === null && ctx.fid("https://evil.example/drive.google.com/folders/" + FOLDER) === null, "documents, http and foreign hosts are not folders");
  const H = [
    { id: "n1", name: "Gabungan A", drive: DRIVE, isMember: true },
    { id: "n2", name: "Gabungan B", drive: "", isMember: true },
    { id: "n3", name: "Gabungan C", drive: "", isMember: false },
  ];
  const out = ctx.vd([{ title: "Manual", url: DRIVE, project: "" }], [], [], H);
  ck(out.filter((x) => x.url === DRIVE).length === 1, "same link listed once (manual folder wins)", JSON.stringify(out));
  ck(out.some((x) => x.title === "Drive Gabungan B" && x.locked && x.url === ""), "Notion member project without link → locked");
  ck(!out.some((x) => x.title === "Drive Gabungan C"), "Notion non-member project without link → hidden");
  const out2 = ctx.vd([], [], [], H.slice(0, 1));
  ck(out2[0]?.key === "np:n1" && out2[0]?.note === "Cloud Project (Notion)", "Notion folder link gets key np:<id>", JSON.stringify(out2));
  const out3 = ctx.vd([], [], [], [{ id: "n4", name: "Pakai root", drive: "https://drive.google.com/drive/folders/" + ROOTF, isMember: true }, { id: "n5", name: "Pakai divisi", drive: "https://drive.google.com/drive/folders/" + DIVF, isMember: true }]);
  ck(out3.length === 2 && out3.every((x) => !x.key), "root / division folder used as project link: no in-website key", JSON.stringify(out3));
  report("helpers", checks);
}

// ---- 9. frontend and release notes
{
  const zo = fs.readFileSync(path.join(ROOT, "src", "legacy", "33-mc6-control-center.js"), "utf8");
  report("frontend", [
    { ok: app.length > 0, label: "Fn decoded" },
    { ok: /if\(a==="drive"\)\{\/\* MCFITUR-48 \[MC-R07\]/.test(app) && app.includes("data-mc48=") && app.includes("mc48-lock"), label: "[MC-R07] page: linked cards with Lihat isi, locked cards" },
    { ok: app.includes("function mc48Tabs(") && app.includes("Drive proyek</div>") && app.includes("Drive divisi</div>"), label: "[MC-F03] page: Drive divisi / Drive proyek groups" },
    { ok: /\.locked\?c\("#drv"\)\.innerHTML=/.test(app), label: "[MC-F03] locked project tab does not call the Drive API" },
    { ok: /\{v:"48",date:"11 Des 2026",items:\[[^]*?Folder Drive proyek/.test(app) && app.indexOf('{v:"48"') > app.indexOf('{v:"47c"'), label: "\"Yang baru\" popup v48 after 47c" },
    { ok: Number((zo.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 48, label: "Pusat Kendali version label = MCFITUR-48 or later" },
    { ok: app.includes('"v/drive": ["R07", "Google Drive Project"]'), label: "feature id [MC-R07] preserved" },
  ].map((c) => ({ ...c, ok: !!c.ok })));
}

console.log(`\nMCFITUR-48 drive proyek: ${scenarios - failures}/${scenarios} PASS`);
process.exit(failures ? 1 : 0);
