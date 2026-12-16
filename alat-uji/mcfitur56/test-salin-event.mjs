// MCFITUR-56 — offline tests: "Salin dari event lain" (copy an event's details/settings from another project).
// Requires a built artifact (node scripts/build.mjs). Uses the MCFITUR-33/34 mocks only: no production, no real
// Notion, Google, Zoom, email or push.
// REC-02B adds: isolation of unique data + source/destination authorization, strict source-project read (D-1: missing /
// deleted / KV failure / malformed JSON / wrong shape, one read, zero writes), a mutant that reverts the read to non-strict
// M(), and K2 (owner decision 16 Des 2026: copy configuration, not personal data): the whitelist is never copied, a request
// naming wl is refused atomically, the destination whitelist is preserved and standalone whitelist management still works.
// Assertions superseded by K2 (whitelist copied when chosen; whitelist option offered unchecked) were replaced, not removed.
// Run: node alat-uji/mcfitur56/test-salin-event.mjs
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, scenario, warmup, tmpDir } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact(), mod = artifact.mod;
await warmup(mod);

const ketua = F.user(1), vol = F.user(2), outsider = F.user(7);
const people = [ketua, vol, outsider];
const SRC = "pjsumber00001", PRE = "pjprasyarat001", OTHER = "pjlainbukan001", EMPTY = "pjkosong00001", SRCTOK = "srctok56abcdefg";
const SRC_ACARA = {
  on: true, token: SRCTOK, title: "Kajian Muamalah #1", tagline: "Fikih jual beli", kat: "Kajian", spk: ["Ustadz A", "Ustadz B"],
  desc: "Deskripsi <b>lama</b>", place: "Masjid Raya", maps: "https://maps.app.goo.gl/abc123", prov: "Jawa Barat", kota: "Bandung",
  banner: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz012345/view", cover: "https://example.org/cover.jpg",
  quota: 50, waitlist: true, checkin: true, walkin: false, askGender: true, askCity: false, feedback: true, showDocs: false,
  wa: "081234567890", close: "2026-12-01T20:00",
  tix: [{ id: "tksrc1", name: "Ikhwan", desc: "Laki-laki", quota: 25, open: true }, { id: "tksrc2", name: "Akhwat", desc: "", quota: 25, open: false }],
  order: { self: false, max: 3, perAcc: 2 },
  pre: [{ id: PRE, name: "Kajian Pengantar" }],
  wl: { on: true, list: ["undangan@contoh.com", "081200000001"] },
};
const member = (u, role = "Anggota") => ({ email: u.email, name: u.name, role });
const srcProj = (extra = {}) => ({
  id: SRC, name: "Kajian Lama", owner: ketua.email, status: "Selesai", members: [member(ketua, "Ketua"), member(vol)],
  live: [{ id: "lv1", title: "Sesi 1", date: "2026-11-20T19:30", status: "Selesai" }], tasks: [], chat: [], acara: SRC_ACARA, ...extra,
});
const seed = (target = {}, more = {}) => ({
  ["proj:" + F.PID]: F.project([ketua, vol], { name: "Kajian Baru", ...target }),
  ["proj:" + SRC]: srcProj(),
  ["proj:" + PRE]: { id: PRE, name: "Kajian Pengantar", members: [member(ketua, "Ketua")], acara: { title: "Kajian Pengantar", token: "pretok5612345" }, tasks: [], chat: [] },
  ["proj:" + OTHER]: { id: OTHER, name: "Proyek Orang Lain", members: [member(outsider, "Ketua")], acara: { title: "Event Orang Lain", token: "othtok5612345" }, tasks: [], chat: [] },
  ["proj:" + EMPTY]: { id: EMPTY, name: "Proyek Tanpa Event", members: [member(ketua, "Ketua")], tasks: [], chat: [] },
  ["pjreg:" + SRC]: [{ id: "r1", code: "AAAAAA", name: "Peserta Lama", status: "Terdaftar", tix: "tksrc1", hadir: { lv1: "2026-11-20T19:40" } }],
  ["pjulas:" + SRC]: [{ name: "Peserta Lama", rating: 5, text: "Bagus" }],
  ["acara:" + SRCTOK]: JSON.stringify(SRC),
  projidx: [F.PID, SRC, PRE, OTHER, EMPTY],
  ...more,
});
const ext = (sc) => Object.entries(sc.net.n).filter(([k]) => /^(google|zoom)/.test(k)).reduce((a, [, v]) => a + v, 0);

let failures = 0, scenarios = 0;
const run = async (id, sd, body) => {
  const r = await scenario(id, people, sd, body, { mod });
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
const call = async (sc, who, method, path, body) => sc.call(method, "/api/" + path, { cookie: await sc.as(who), body });
const target = (sc) => sc.kv.json("proj:" + F.PID);
const cfg = (sc) => target(sc).acara || {};
const copy = (sc, who, b) => call(sc, who, "POST", `projects/${F.PID}/acara`, b);

await run("copy-default-parts", seed(), async (sc, ck) => {
  const srcBefore = JSON.stringify(sc.kv.json("proj:" + SRC)), regsBefore = JSON.stringify(sc.kv.json("pjreg:" + SRC));
  const r = await copy(sc, ketua, { copyFrom: SRC });
  const A = cfg(sc);
  ck(r.status === 200 && r.json?.ok, "copy accepted", r.status + " " + r.text.slice(0, 160));
  for (const k of ["title", "tagline", "kat", "desc", "place", "maps", "prov", "kota", "cover"]) ck(A[k] === SRC_ACARA[k], "detail copied: " + k, JSON.stringify(A[k]));
  ck(JSON.stringify(A.spk) === JSON.stringify(SRC_ACARA.spk) && A.banner === SRC_ACARA.banner, "speakers and banner copied");
  for (const k of ["quota", "waitlist", "checkin", "walkin", "askGender", "askCity", "feedback", "showDocs", "wa"]) ck(A[k] === SRC_ACARA[k], "registration setting copied: " + k, JSON.stringify(A[k]));
  ck(A.tix?.length === 2 && A.tix.map((z) => z.name).join() === "Ikhwan,Akhwat" && A.tix[0].quota === 25 && A.tix[0].desc === "Laki-laki" && A.tix[1].open === false, "ticket types copied (name, description, quota, open)", JSON.stringify(A.tix));
  ck(A.tix.every((z) => !["tksrc1", "tksrc2"].includes(z.id) && /^[a-z0-9]{6}$/.test(z.id)), "copied tickets get new ids", JSON.stringify(A.tix.map((z) => z.id)));
  ck(JSON.stringify(A.order) === JSON.stringify(SRC_ACARA.order), "order limits copied");
  ck(!A.pre && !A.wl, "prerequisites and whitelist NOT copied by default", JSON.stringify([A.pre, A.wl]));
  ck(A.on === false, "copied event is a draft (registration closed)");
  ck(!A.close, "registration deadline NOT copied", A.close);
  ck(A.token && A.token !== SRCTOK && sc.kv.json("acara:" + A.token) === F.PID, "a new registration link is created for the target project", A.token);
  ck(!(sc.kv.json("pjreg:" + F.PID) || []).length && !(sc.kv.json("pjulas:" + F.PID) || []).length, "participants and reviews NOT copied");
  ck(!(target(sc).live || []).length, "sessions NOT copied");
  ck(JSON.stringify(sc.kv.json("proj:" + SRC)) === srcBefore && JSON.stringify(sc.kv.json("pjreg:" + SRC)) === regsBefore && sc.kv.json("acara:" + SRCTOK) === SRC, "source project, participants and link unchanged");
  ck(ext(sc) === 0, "no Google / Zoom request", ext(sc));
  const pub = await sc.call("GET", "/acara/" + A.token);
  ck(pub.status === 200 && pub.text.includes("Kajian Muamalah #1") && pub.text.includes("Pendaftaran ditutup"), "public page of the copy shows the copied title as closed");
});

await run("copy-chosen-parts", seed(), async (sc, ck) => {
  const r = await copy(sc, ketua, { copyFrom: SRC, copy: ["pre", "bogus"] });
  const A = cfg(sc);
  ck(r.status === 200, "copy with chosen parts accepted", r.status + " " + r.text.slice(0, 160));
  ck(A.pre?.length === 1 && A.pre[0].id === PRE && A.pre[0].name === "Kajian Pengantar", "prerequisite copied when chosen", JSON.stringify(A.pre));
  ck(!A.wl, "K2: whitelist never copied (superseded: whitelist copied when chosen)", JSON.stringify(A.wl));
  ck(!A.title && !A.tix && !A.quota, "unchosen parts (detail, registration, tickets) not copied", JSON.stringify([A.title, A.tix, A.quota]));
  const r2 = await copy(sc, ketua, { copyFrom: SRC, copy: ["detail"] });
  ck(r2.status === 200 && cfg(sc).title === SRC_ACARA.title && cfg(sc).pre?.length === 1, "a later copy of other parts keeps earlier values of unchosen parts");
});

await run("draft-overwrite-and-guards", seed({ acara: { on: true, token: "tgttok56abcdefg", title: "Judul Lama", quota: 5 } }, { ["acara:tgttok56abcdefg"]: JSON.stringify(F.PID) }), async (sc, ck) => {
  const bad = [
    [{ copyFrom: F.PID }, 400, "own project as source"],
    [{ copyFrom: "Bukan-ID!" }, 400, "invalid source id"],
    [{ copyFrom: "pjtidakada0001" }, 400, "unknown source project"],
    [{ copyFrom: EMPTY }, 400, "source without an event"],
    [{ copyFrom: OTHER }, 403, "source project the user does not manage"],
    [{ copyFrom: SRC, copy: [] }, 400, "nothing chosen"],
  ];
  for (const [b, st, label] of bad) {
    const x = await copy(sc, ketua, b);
    ck(x.status === st, "rejected: " + label, x.status + " " + x.text.slice(0, 120));
  }
  ck(cfg(sc).title === "Judul Lama" && cfg(sc).on === true, "rejected copies leave the event unchanged");
  const v = await copy(sc, vol, { copyFrom: SRC });
  ck(v.status === 403 && cfg(sc).title === "Judul Lama", "plain member of the target cannot copy", v.status);
  const ok = await copy(sc, ketua, { copyFrom: SRC });
  ck(ok.status === 200 && cfg(sc).title === SRC_ACARA.title && cfg(sc).quota === 50, "existing event without participants is overwritten", ok.text.slice(0, 120));
  ck(cfg(sc).on === false && cfg(sc).token === "tgttok56abcdefg", "published target goes back to draft and keeps its own link");
  const withRegs = await (async () => {
    sc.kv.put("pjreg:" + F.PID, JSON.stringify([{ id: "x1", code: "BBBBBB", name: "Peserta Baru", status: "Batal" }]));
    return copy(sc, ketua, { copyFrom: SRC, copy: ["wl"] });
  })();
  ck(withRegs.status === 400 && /sudah punya peserta/.test(withRegs.json?.error || "") && !cfg(sc).wl, "target with participants (even cancelled) is refused", withRegs.text.slice(0, 140));
});

await run("member-access-rules", seed({ access: { [vol.email]: ["peserta"] } }), async (sc, ck) => {
  const noSrc = await copy(sc, vol, { copyFrom: SRC });
  ck(noSrc.status === 403 && !cfg(sc).title, "member with Kelola peserta on the target but not on the source is refused", noSrc.status + " " + noSrc.text.slice(0, 120));
  const p = sc.kv.json("proj:" + SRC);
  sc.kv.put("proj:" + SRC, JSON.stringify({ ...p, access: { [vol.email]: ["peserta"] } }));
  const ok = await copy(sc, vol, { copyFrom: SRC });
  ck(ok.status === 200 && cfg(sc).title === SRC_ACARA.title, "member with Kelola peserta on both projects can copy", ok.status + " " + ok.text.slice(0, 120));
  const q = sc.kv.json("proj:" + SRC);
  sc.kv.put("proj:" + SRC, JSON.stringify({ ...q, members: [member(ketua, "Ketua")], accessAll: ["peserta"] }));
  sc.kv.put("proj:" + F.PID, JSON.stringify({ ...target(sc), acara: {} }));
  const out = await copy(sc, vol, { copyFrom: SRC });
  ck(out.status === 403, "access granted to all members does not cover a non-member of the source", out.status);
});

// ---------------- REC-02B: isolation of unique data and source/destination authorization (backend only; never relies on the UI)
await run(
  "rec02b-isolation-and-auth",
  seed(
    { acara: { wl: { on: true, list: ["tujuan.sendiri@contoh.com"] } }, live: [{ id: "tg1", title: "Sesi Tujuan", date: "2027-01-10T09:00", status: "Terjadwal" }], x: { stage: { cur: null } }, access: { [vol.email]: ["peserta"] } },
    { ["proj:" + SRC]: srcProj({ x: { cert: { on: true, list: [{ email: "peserta.lama@contoh.com", name: "Peserta Lama", no: "C-0001" }] } } }) },
  ),
  async (sc, ck) => {
    const WL = SRC_ACARA.wl.list;
    const srcBefore = sc.kv.store.get("proj:" + SRC), regsBefore = sc.kv.store.get("pjreg:" + SRC), tgtBefore = sc.kv.store.get("proj:" + F.PID);
    // outsider: manages the source-like project OTHER but is not a member of the destination
    const o = await copy(sc, outsider, { copyFrom: OTHER, copy: ["detail"] });
    ck(o.status === 403 && sc.kv.store.get("proj:" + F.PID) === tgtBefore, "non-member of the destination is refused; destination unchanged", o.status);
    // vol: Kelola peserta on the destination, plain member of the source (no access)
    const w = await copy(sc, vol, { copyFrom: SRC, copy: ["detail"] });
    ck(w.status === 403 && sc.kv.store.get("proj:" + F.PID) === tgtBefore, "copy without Kelola peserta on the source is refused; destination unchanged", w.status);
    ck(![o, w].some((x) => WL.some((v) => x.text.includes(v))), "refused responses do not contain whitelist entries");
    // authorised manager of both projects copies every copyable part
    const tgt0 = target(sc);
    const r = await copy(sc, ketua, { copyFrom: SRC, copy: ["detail", "daftar", "tiket", "pre"] });
    const T1 = target(sc), A = T1.acara || {};
    ck(r.status === 200, "authorised copy of all parts accepted", r.status + " " + r.text.slice(0, 120));
    ck(JSON.stringify(A.wl) === JSON.stringify({ on: true, list: ["tujuan.sendiri@contoh.com"] }) && !WL.some((v) => JSON.stringify(T1).includes(v)), "K2: destination keeps its own whitelist; no source whitelist entry in the destination", JSON.stringify(A.wl));
    ck(JSON.stringify(T1.live) === JSON.stringify(tgt0.live), "destination sessions kept; source sessions not copied", JSON.stringify(T1.live));
    ck(JSON.stringify(T1.x) === JSON.stringify(tgt0.x) && !JSON.stringify(T1).includes("C-0001"), "certificates / work-package data not copied", JSON.stringify(T1.x));
    ck(sc.kv.store.get("pjreg:" + F.PID) == null && sc.kv.store.get("pjulas:" + F.PID) == null, "no participant, attendance or review record created for the destination");
    ck(A.token && A.token !== SRCTOK && sc.kv.json("acara:" + SRCTOK) === SRC && !A.close && A.on === false, "own registration link, no deadline, draft");
    ck(sc.kv.store.get("proj:" + SRC) === srcBefore && sc.kv.store.get("pjreg:" + SRC) === regsBefore, "source project, participants and attendance byte-identical");
  },
);

// ---------------- REC-02B K2: copy configuration, not personal data (the whitelist is never copied)
await run(
  "rec02b-k2-whitelist-never-copied",
  seed({ acara: { on: true, token: "tgttok56abcdefg", title: "Judul Lama", wl: { on: true, list: ["tujuan.sendiri@contoh.com"] } } }, { ["acara:tgttok56abcdefg"]: JSON.stringify(F.PID) }),
  async (sc, ck) => {
    const OWN = { on: true, list: ["tujuan.sendiri@contoh.com"] }, WL = SRC_ACARA.wl.list, s = sc.kv.stats, key = "proj:" + SRC;
    const noSrcWl = () => !WL.some((v) => JSON.stringify(target(sc)).includes(v));
    for (const [label, parts] of [["explicit wl request", ["wl"]], ["mixed valid parts + wl", ["detail", "daftar", "tiket", "wl"]]]) {
      const put0 = s.ops.put.ok, del0 = s.ops.delete.ok, g0 = s.keyGets.get(key) || 0, before = sc.kv.store.get("proj:" + F.PID);
      const x = await copy(sc, ketua, { copyFrom: SRC, copy: parts });
      ck(x.status === 400 && /Whitelist/.test(x.json?.error || ""), `${label} refused with a clear 400`, x.status + " " + x.text.slice(0, 140));
      ck(s.ops.put.ok === put0 && s.ops.delete.ok === del0, `${label}: zero KV writes / deletes`, `puts ${s.ops.put.ok - put0}, deletes ${s.ops.delete.ok - del0}`);
      ck(sc.kv.store.get("proj:" + F.PID) === before && (s.keyGets.get(key) || 0) === g0, `${label}: destination byte-identical; source not even read`);
      ck(!WL.some((v) => x.text.includes(v)), `${label}: response contains no whitelist entry`);
    }
    const d = await copy(sc, ketua, { copyFrom: SRC });
    ck(d.status === 200 && cfg(sc).title === SRC_ACARA.title && JSON.stringify(cfg(sc).wl) === JSON.stringify(OWN) && noSrcWl(), "default copy: no whitelist copied, destination whitelist preserved", JSON.stringify(cfg(sc).wl));
    const r = await copy(sc, ketua, { copyFrom: SRC, copy: ["daftar"] });
    ck(r.status === 200 && cfg(sc).quota === 50 && cfg(sc).waitlist === true && JSON.stringify(cfg(sc).wl) === JSON.stringify(OWN) && noSrcWl(), "copying registration rules does not transfer the source whitelist", JSON.stringify(cfg(sc).wl));
    const inj = await copy(sc, ketua, { copyFrom: SRC, copy: ["detail"], wl: { on: false, list: ["injeksi@contoh.com"] } });
    ck(inj.status === 200 && JSON.stringify(cfg(sc).wl) === JSON.stringify(OWN), "a copy request never changes the destination whitelist (body rebuilt from the source event)", JSON.stringify(cfg(sc).wl));
    const own = await copy(sc, ketua, { wl: { on: true, list: "baru@contoh.com\n081299990000" } });
    ck(own.status === 200 && JSON.stringify(cfg(sc).wl) === JSON.stringify({ on: true, list: ["baru@contoh.com", "081299990000"] }), "standalone whitelist management (save without copyFrom) still works", own.status + " " + JSON.stringify(cfg(sc).wl));
  },
);

// ---------------- REC-02B D-1: the source project record is read with the strict reader mc31MS
const STRICT56 = 'let p = await mc31MS(e, "proj:" + src, null);', LOOSE56 = 'let p = await M(e, "proj:" + src, null);';
const SRC_KEY = "proj:" + SRC, FAIL_MSG = "penyimpanan sedang sibuk", BAD_MSG = "format yang tidak dikenali";
const TGT_EVENT = { acara: { on: true, token: "tgttok56abcdefg", title: "Judul Lama", quota: 5 } };
const tgtSeed = (srcValue) => {
  const s = seed(TGT_EVENT, { ["acara:tgttok56abcdefg"]: JSON.stringify(F.PID) });
  if (srcValue === undefined) delete s[SRC_KEY];
  else s[SRC_KEY] = srcValue;
  return s;
};
// one copy request per case; expect = { status, text }
async function sourceReadCase(m, id, sd, expect, faultSource) {
  let failedGets = 0;
  const kvOpts = faultSource ? { faults: { get: (k) => k === SRC_KEY && ++failedGets > 0 } } : undefined;
  return scenario(id, people, sd, async (sc, ck) => {
    const s = sc.kv.stats, put0 = s.ops.put.ok, del0 = s.ops.delete.ok, g0 = s.keyGets.get(SRC_KEY) || 0;
    const before = sc.kv.store.get("proj:" + F.PID), srcBefore = sc.kv.store.get(SRC_KEY);
    const r = await sc.call("POST", `/api/projects/${F.PID}/acara`, { cookie: await sc.as(ketua), body: { copyFrom: SRC, copy: ["detail", "daftar", "tiket"] } }, m);
    const gets = (s.keyGets.get(SRC_KEY) || 0) - g0 + failedGets;
    ck(r.status === expect.status, `HTTP ${expect.status}`, r.status + " " + r.text.slice(0, 160));
    ck(r.text.includes(expect.text), `message contains "${expect.text}"`, r.text.slice(0, 160));
    ck(gets === 1, "exactly one KV read of the source project record (no retry, no duplicate read)", gets);
    ck(s.ops.put.ok === put0 && s.ops.delete.ok === del0, "rejected copy performs zero KV writes / deletes", `puts ${s.ops.put.ok - put0}, deletes ${s.ops.delete.ok - del0}`);
    ck(sc.kv.store.get("proj:" + F.PID) === before && sc.kv.store.get(SRC_KEY) === srcBefore, "destination and source records unchanged");
    ck(!SRC_ACARA.wl.list.some((v) => r.text.includes(v)), "error response contains no whitelist entries");
  }, { mod: m, kvOpts });
}
const SOURCE_CASES = [
  ["source-missing", tgtSeed(undefined), { status: 400, text: "Proyek sumber tidak ditemukan" }],
  ["source-deleted", tgtSeed(srcProj({ deletedAt: "2026-12-01T10:00:00.000Z" })), { status: 400, text: "Proyek sumber tidak ditemukan" }],
  ["source-kv-read-failure", tgtSeed(srcProj()), { status: 503, text: FAIL_MSG }, true],
  ["source-malformed-json", tgtSeed("{not json"), { status: 503, text: BAD_MSG }],
  ["source-wrong-shape-array", tgtSeed([1, 2]), { status: 503, text: BAD_MSG }],
  ["source-wrong-shape-string", tgtSeed(JSON.stringify(SRC)), { status: 503, text: BAD_MSG }],
];
const MUST_DETECT = new Set(["source-kv-read-failure", "source-malformed-json", "source-wrong-shape-array", "source-wrong-shape-string"]);
const report = (id, r) => {
  scenarios++;
  const bad = r.checks.filter((c) => !c.ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  ${id}  (${r.checks.length} checks)`);
  for (const c of bad) console.log(`        ✗ ${c.label}${c.info ? " — " + c.info : ""}`);
};
{
  const text = artifact.bytes.toString("utf8");
  const ok = text.split(STRICT56).length === 2 && !text.includes(LOOSE56);
  report("artifact-strict-source-read", { checks: [{ ok, label: "mc56Copy reads proj:<source> with mc31MS exactly once, no non-strict M() read", info: "" }] });
  for (const [id, sd, exp, fault] of SOURCE_CASES) report(id, await sourceReadCase(mod, id, sd, exp, fault));
  // mutation: revert to the non-strict read in a temporary copy (never written to dist/ or src/)
  const mutPath = path.join(tmpDir(), "worker-mut-rec02b-d1.mjs");
  fs.writeFileSync(mutPath, text.replace(STRICT56, LOOSE56));
  const mut = await import(pathToFileURL(mutPath).href);
  await warmup(mut);
  const mutText = fs.readFileSync(mutPath, "utf8");
  const applied = !mutText.includes(STRICT56) && mutText.split(LOOSE56).length === 2;
  const detected = [];
  for (const [id, sd, exp, fault] of SOURCE_CASES) if (MUST_DETECT.has(id)) detected.push([id, !(await sourceReadCase(mut, "mut-" + id, sd, exp, fault)).ok]);
  report("mutant-non-strict-source-read", {
    checks: [
      { ok: applied, label: "mutant applied (non-strict M read)", info: "" },
      ...detected.map(([id, d]) => ({ ok: d, label: `mutant detected by ${id}`, info: d ? "" : "NOT DETECTED" })),
    ],
  });
}

// ---------------- Frontend (static checks on the decoded Fn asset)
{
  const zlib = await import("node:zlib"), fs = await import("node:fs"), path = await import("node:path"), { fileURLToPath } = await import("node:url");
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
  const src = fs.readFileSync(path.join(ROOT, "dist", "worker.js"), "utf8");
  const m = /Fn\s*=\s*\[([\s\S]*?)\]\.join\(""\)/.exec(src);
  const app = m ? zlib.gunzipSync(Buffer.from(m[1].replace(/["\s,]/g, ""), "base64")).toString("utf8") : "";
  const ui = (() => { const i = app.indexOf("/* ===== MCFITUR-56"), j = app.indexOf("/* ===== MCFITUR-52", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const pes = (() => { const i = app.indexOf("async function mcXPeserta("), j = app.indexOf("async function mcXScan(", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const count = (s, sub) => s.split(sub).length - 1;
  // AP-E (REC-02D, REC-02D-AP-E-OWNER-APPROVAL-2026-12-16): explicit presence / uniqueness / ordering / content checks
  // instead of "v56 must be the last entry"; later entries must be well-formed numbered releases (optional letter suffix) > 56
  const vAt = (v) => app.indexOf(`{v:"${v}",`), vN = (v) => count(app, `{v:"${v}",`);
  const e56 = (() => { const i = vAt("56"), j = app.indexOf("]}", i); return i >= 0 && j > i ? app.slice(i, j) : ""; })();
  const after56 = [...app.matchAll(/\{v:"([^"]*)",/g)].filter((m) => vAt("56") >= 0 && m.index > vAt("56")).map((m) => m[1]);
  const checks = [
    [ui.length > 0, "MCFITUR-56 frontend block found (before the MCFITUR-52 block)"],
    [pes.includes('(can&&!d.regs.length?mc56Btn():"")') && pes.includes("cb56.onclick=()=>mc56Open(t,a,A,go)"), "button shown on the Event home only to managers of a project without participants"],
    [count(ui, "await T(") === 1 && ui.includes("copyFrom:src,copy") && ui.includes("mc52Projects()"), "one save call; project list reuses the cached MCFITUR-52 list"],
    [ui.includes('["pre",') && /\["pre","[^"]*",0\]/.test(ui) && /\["detail","[^"]*",1\]/.test(ui), "prerequisites unchecked by default; detail checked"],
    [!/\["wl",/.test(ui) && !/whitelist/i.test(ui), "K2: the copy dialog offers no whitelist option or whitelist text (superseded: whitelist offered unchecked)"],
    [!/setInterval|setTimeout|requestAnimationFrame|localStorage|addEventListener/.test(ui), "no timers, polling, browser storage or new event listeners in the new block"],
    [vN("56") === 1 && vN("52b") === 1 && vAt("56") > vAt("52b"), "\"Yang baru di dashboard\" has exactly one MCFITUR-56 entry, after 52b"],
    [/^\{v:"56",date:"12 Des 2026",items:\[/.test(e56) && e56.includes("Salin") && e56.includes("Yang tidak ikut disalin"), "MCFITUR-56 announcement content preserved"],
    [after56.every((v) => /^\d+[a-z]?$/.test(v) && parseInt(v, 10) > 56), "only later releases follow the MCFITUR-56 entry", after56.join(",")],
    [Number((src.match(/version: "MCFITUR-(\d+)",/) || [])[1] || 0) >= 56, "Pusat Kendali version label = MCFITUR-56 or later"],
  ];
  scenarios++;
  const bad = checks.filter(([ok]) => !ok);
  failures += bad.length ? 1 : 0;
  console.log(`${bad.length ? "FAIL" : "PASS"}  frontend-static  (${checks.length} checks)`);
  for (const [, label, info] of bad) console.log(`        ✗ ${label}${info ? " — " + info : ""}`);
}

console.log(`\nMCFITUR-56: ${scenarios - failures}/${scenarios} scenarios passed`);
process.exit(failures ? 1 : 0);
