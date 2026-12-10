// ARCH-02A — fast architecture unit tests with Node's built-in test runner (no dependencies).
//
// usage (any working directory):  node scripts/run-unit-tests.mjs      (= npm run test:unit)
//
// Discovery convention: every file directly in scripts/tests/ whose name ends with ".unit.test.mjs".
// The transition, identity, asset-fn, historical, regression and experimental suites never match this suffix and
// are never run here; they keep running through scripts/verify-all.mjs.
// Exit code: 0 only when at least one unit test file exists and every test passes; no test file, a failing test,
// a runner start error or a signal gives exit 1. (`node --test` with an unmatched glob exits 0, hence this wrapper.)
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "scripts", "tests");
const SUFFIX = ".unit.test.mjs";

const files = fs.readdirSync(DIR).filter((f) => f.endsWith(SUFFIX)).sort().map((f) => path.join(DIR, f));
if (!files.length) {
  console.error(`FAIL no unit test files found (scripts/tests/*${SUFFIX})`);
  process.exit(1);
}
console.log(`unit tests: ${files.length} file(s): ${files.map((f) => path.basename(f)).join(", ")}`);
const run = spawnSync(process.execPath, ["--test", ...files], { cwd: ROOT, stdio: "inherit" });
if (run.error) {
  console.error("FAIL unit test runner could not start:", run.error.message);
  process.exit(1);
}
process.exit(run.status === 0 ? 0 : 1);
