// REC-01 C2 — regression + mutation test for the MCFITUR-52 prerequisite read (POST /api/projects/:id/acara, mc52Cfg).
// The prerequisite project record proj:<id> is read with the strict reader mc31MS (T2c policy for critical keys on write
// paths): missing key → 400 as before; failed KV get → 503 (mc31ReadFailMsg); invalid JSON / wrong shape → 503
// (mc31ReadBadMsg). Every rejected save writes nothing. Mutation: the same scenarios against a copy of the artifact in
// which the read is reverted to the non-strict M() must FAIL the KV-failure / malformed cases.
// Requires a built artifact (node scripts/build.mjs). Mock KV / network only (MCFITUR-33/34 fixtures).
// Run: node alat-uji/rec01/test-mc52-prerequisite-read.mjs   → exit 0 = all PASS
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { F, loadArtifact, scenario, warmup, tmpDir } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact();
await warmup(artifact.mod);
const STRICT = 'let p = await mc31MS(e, "proj:" + id, null);', LOOSE = 'let p = await M(e, "proj:" + id, null);';

const ketua = F.user(1), vol = F.user(2), outsider = F.user(7), people = [ketua, vol, outsider];
const TOK = "evtok52abcdefgh", PRE = "pjprasyarat0001", OTHER = "pjlainbukan0001", NONE = "pjtidakada00001";
const seed = (pre) => ({
  ["proj:" + F.PID]: F.project([ketua, vol], { name: "Kajian Tiket", acara: { on: true, token: TOK, title: "Kajian Tiket" } }),
  ["proj:" + PRE]: pre === undefined ? { id: PRE, name: "Kajian Pertama", members: [{ email: ketua.email, name: ketua.name, role: "Ketua" }], acara: { title: "Kajian Pertama", token: "pretok12345678" }, tasks: [], chat: [] } : pre,
  ["proj:" + OTHER]: { id: OTHER, name: "Proyek Orang Lain", members: [{ email: outsider.email, name: outsider.name, role: "Ketua" }], tasks: [], chat: [] },
  projidx: [F.PID, PRE, OTHER],
  ["acara:" + TOK]: JSON.stringify(F.PID),
});
const FAIL_MSG = "penyimpanan sedang sibuk", BAD_MSG = "format yang tidak dikenali";

// one scenario = one save request; returns its checks. `expect` = { status, text?, stored? }
async function saveCase(mod, id, sd, pre, expect, kvOpts) {
  return scenario(id, people, sd, async (sc, ck) => {
    const cookie = await sc.as(ketua);
    const s = sc.kv.stats, put0 = s.ops.put.ok, del0 = s.ops.delete.ok, g0 = s.keyGets.get("proj:" + pre) || 0, f0 = s.ops.get.fail;
    const before = sc.kv.store.get("proj:" + F.PID);
    const r = await sc.call("POST", `/api/projects/${F.PID}/acara`, { cookie, body: { pre: [pre] } }, mod);
    const gets = (s.keyGets.get("proj:" + pre) || 0) - g0 + (s.ops.get.fail - f0);
    ck(r.status === expect.status, `HTTP ${expect.status}`, r.status + " " + r.text.slice(0, 160));
    if (expect.text) ck(r.text.includes(expect.text), `message contains "${expect.text}"`, r.text.slice(0, 160));
    ck(gets === 1, "exactly one KV read of the prerequisite record (no retry, no duplicate read)", gets);
    if (expect.status === 200) {
      const A = JSON.parse(sc.kv.store.get("proj:" + F.PID)).acara;
      ck(A.pre?.length === 1 && A.pre[0].id === pre && A.pre[0].name === "Kajian Pertama", "prerequisite stored with its event title", JSON.stringify(A.pre));
      ck(s.ops.put.ok > put0, "control: the write counter observes the accepted save", s.ops.put.ok - put0);
    } else {
      ck(s.ops.put.ok === put0 && s.ops.delete.ok === del0, "rejected save performs zero KV writes / deletes", `puts ${s.ops.put.ok - put0}, deletes ${s.ops.delete.ok - del0}`);
      ck(sc.kv.store.get("proj:" + F.PID) === before, "project record unchanged");
    }
  }, { mod, kvOpts });
}

const CASES = [
  ["valid-prerequisite", seed(), PRE, { status: 200 }],
  ["missing-prerequisite", seed(), NONE, { status: 400, text: "Event prasyarat tidak ditemukan" }],
  ["unauthorized-prerequisite", seed(), OTHER, { status: 403 }],
  ["kv-read-failure", seed(), PRE, { status: 503, text: FAIL_MSG }, { faults: { get: (k) => k === "proj:" + PRE } }],
  ["malformed-json", seed("{not json"), PRE, { status: 503, text: BAD_MSG }],
  ["wrong-shape-array", seed([1, 2]), PRE, { status: 503, text: BAD_MSG }],
];
const MUST_DETECT = new Set(["kv-read-failure", "malformed-json", "wrong-shape-array"]);

let pass = 0, fail = 0;
const out = (ok, label, info = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"}  ${label}${info ? "  — " + info : ""}`); };

const text = artifact.bytes.toString("utf8");
out(text.split(STRICT).length === 2 && !text.includes(LOOSE), "artifact: prerequisite read uses mc31MS exactly once, no non-strict M() read");
for (const [id, sd, pre, exp, kvOpts] of CASES) {
  const r = await saveCase(artifact.mod, id, sd, pre, exp, kvOpts);
  const bad = r.checks.filter((c) => !c.ok);
  out(!bad.length, `${id} (${r.checks.length} checks)`, bad.map((c) => `${c.label}: ${c.info}`).join(" | "));
}

// mutation: revert to the non-strict read in a temporary copy (never written to dist/ or src/)
const mutPath = path.join(tmpDir(), "worker-mut-c2.mjs");
fs.writeFileSync(mutPath, text.replace(STRICT, LOOSE));
const mut = await import(pathToFileURL(mutPath).href);
await warmup(mut);
for (const [id, sd, pre, exp, kvOpts] of CASES) {
  const r = await saveCase(mut, "mut-" + id, sd, pre, exp, kvOpts);
  if (MUST_DETECT.has(id)) out(!r.ok, `mutant (non-strict M) detected by ${id}`, r.ok ? "NOT DETECTED" : r.checks.find((c) => !c.ok).label);
}
console.log(`\nRESULT: ${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
