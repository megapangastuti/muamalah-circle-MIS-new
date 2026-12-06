// T0 — run the existing draft test.mjs WITHOUT touching the repo.
// The draft test calls build() which writes worker-v2-MCFITUR-31.js next to the source worker,
// so it is executed on a throw-away copy in the OS temp folder, twice, and the copy is deleted afterwards.
// usage (from notion-setup/): node alat-uji/mcfitur31/run-draft-isolated.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { rcSnapshot, rcChecks } from "./rc-guard.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const RC0 = rcSnapshot(ROOT); // T7B: repository / RC isolation snapshot taken before any work (rc-guard.mjs)
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "mcfitur31-draft-"));
const sha = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const out = { runs: [] };
try {
  fs.mkdirSync(path.join(TMP, "alat-uji", "mcfitur31"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, "worker-v2-MCFITUR-30.js"), path.join(TMP, "worker-v2-MCFITUR-30.js"));
  // the draft pair is preserved as build.draft.js + test.draft.mjs (T1); test.draft.mjs requires "./build.js"
  const pairs = [["build.draft.js", "build.js"], ["test.draft.mjs", "test.mjs"], ["extract.js", "extract.js"]];
  for (const [from, to] of pairs) fs.copyFileSync(path.join(HERE, from), path.join(TMP, "alat-uji", "mcfitur31", to));
  for (let i = 1; i <= 2; i++) {
    const r = spawnSync(process.execPath, ["alat-uji/mcfitur31/test.mjs"], { cwd: TMP, encoding: "utf8", timeout: 240000 });
    const built = path.join(TMP, "worker-v2-MCFITUR-31.js");
    const lines = (r.stdout || "").split(/\r?\n/);
    out.runs.push({
      exit: r.status,
      summary: lines.filter((l) => /passed, \d+ failed/.test(l)).pop() || "(no summary)",
      fails: lines.filter((l) => l.startsWith("FAIL")),
      stderr: (r.stderr || "").slice(0, 600),
      builtSha256: fs.existsSync(built) ? sha(built) : null,
    });
    console.log(`run ${i}: exit=${r.status}  ${out.runs[i - 1].summary}`);
    if (i === 1) console.log(lines.filter((l) => /^(PASS|FAIL|build:|\s+v30:)/.test(l)).join("\n"));
  }
  out.deterministic = !!out.runs[0].builtSha256 && out.runs[0].builtSha256 === out.runs[1].builtSha256;
  // T7B: the obsolete "repo has no worker-v2-MCFITUR-31.js" check is replaced by the shared isolation guard
  out.isolation = rcChecks(RC0);
  out.repoUntouched = out.isolation.every((c) => c.pass);
  for (const c of out.isolation) console.log(`${c.pass ? "PASS" : "FAIL"}  ${c.label}${c.info ? "  — " + c.info : ""}`);
  console.log(`deterministic build: ${out.deterministic}  |  repository isolation (RC unchanged or not created, v30 unchanged): ${out.repoUntouched}`);
} finally {
  fs.rmSync(TMP, { recursive: true, force: true });
  // the draft test leaves module copies of the worker here; remove them as well
  fs.rmSync(path.join(os.tmpdir(), "mcfitur31-test"), { recursive: true, force: true });
}
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
fs.writeFileSync(path.join(HERE, "work", "draft-results.json"), JSON.stringify(out, null, 1));
process.exit(out.runs.every((r) => r.exit === 0) && out.deterministic && out.repoUntouched ? 0 : 1);
