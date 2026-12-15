// REC-01 PROPOSAL (inactive until reviewed and approved) — T3-15a/b behavioural evidence for AE-CLIENT-PATCHES.
// The MCFITUR-31 T3-15 patches protected the volunteer weekly report modal (#vrep33 → #vrf), which MCFITUR-47 removed on
// purpose. For an artifact without the T3-15 result strings, this subprocess proves, on THIS artifact, that
//   (route)    #/v/laporan → gt('laporan') → Ar('laporan') → mc47Laporan, without any vol/report POST (A4–A8),
//   (sites)    exactly one POST vol/report site exists and it is unreachable behind gt's early return (A1, A3, A4),
//   (behaviour) that remaining handler keeps the T3 protection: duplicate / concurrent / partial / unknown / no retry (B1–B9),
//   (mutation) removing the busy guard or unlocking after partial / unknown is detected (M1–M3 killed).
// It runs the REC-01 harness alat-uji/rec01/test-volunteer-report.mjs on the app.js decoded from the given artifact and
// prints one JSON proof bound to the artifact sha256 and the decoded Fn sha256. Fresh run every time: no cached evidence.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { decodeAppJs } from "./frontend.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const HARNESS = path.join(HERE, "..", "rec01", "test-volunteer-report.mjs");
// every file the harness executes (audit digest only — not a pin; all must be committed for a clean-checkout run)
export const HARNESS_FILES = ["alat-uji/rec01/test-volunteer-report.mjs", "alat-uji/rec01/lib.mjs", "alat-uji/rec01/appenv.mjs", "alat-uji/rec01/minidom.mjs", "alat-uji/mcfitur31/fnsandbox.mjs"];
const ROOT = path.resolve(HERE, "..", "..");
export const SUITE = "REC-01-T3-15";
export const REQUIRED = ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8a", "B8b", "B9", "M1", "M2", "M3"];
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
export function harnessSha256() {
  return sha(HARNESS_FILES.map((f) => f + "\0" + (fs.existsSync(path.join(ROOT, f)) ? sha(fs.readFileSync(path.join(ROOT, f))) : "missing") + "\n").join(""));
}

// Fresh proof for a decoded app.js bound to the given artifact sha256 (exported so the proof logic can be tested on decoded
// fixtures without a worker artifact); the CLI below always derives both from the artifact it is given.
export function proofFromApp(source, artifactSha256) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rec01-vrep-")), app = path.join(tmp, "app.js"), out = path.join(tmp, "result.json");
  let proof = { suite: SUITE, artifactSha256, decodedFnSha256: sha(Buffer.from(source, "utf8")), harnessSha256: harnessSha256(), harnessFiles: HARNESS_FILES, ok: false, passed: [], failed: ["no result"], postSites: null };
  try {
    fs.writeFileSync(app, source);
    const r = spawnSync(process.execPath, [HARNESS, "--app", app, "--json", out], { encoding: "utf8", timeout: 60000 });
    const j = JSON.parse(fs.readFileSync(out, "utf8"));
    const checks = Array.isArray(j.checks) ? j.checks : [];
    const passed = checks.filter((c) => c.ok === true).map((c) => c.id), failed = checks.filter((c) => c.ok !== true).map((c) => c.id);
    const sites = j.metrics?.A0?.value;
    proof = {
      ...proof,
      harnessDecodedSha256: j.decodedSha256,
      passed, failed,
      postSites: Array.isArray(sites) ? sites.filter((s) => /:POST:/.test(s)).length : null,
      ok: r.status === 0 && j.suite === "REC-01-volunteer-report" && j.decodedSha256 === proof.decodedFnSha256 && failed.length === 0 && REQUIRED.every((id) => passed.includes(id)),
    };
  } catch (e) {
    proof.failed = ["harness error: " + String(e && e.message).slice(0, 120)];
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  return proof;
}

if (process.argv[1]?.endsWith("rec01-vrep-behavior.mjs")) {
  const file = process.argv[2];
  if (!file) throw Error("usage: node alat-uji/mcfitur34/rec01-vrep-behavior.mjs <worker.js>");
  const bytes = fs.readFileSync(file);
  const proof = proofFromApp(decodeAppJs(bytes), sha(bytes));
  console.log(JSON.stringify(proof));
  process.exitCode = proof.ok ? 0 : 1;
}
