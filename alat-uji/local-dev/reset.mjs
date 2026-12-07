// T7B.2 Phase 2 — safe reset of the LOCAL development data (alat-uji/local-dev/.state only).
//
// usage (repository root):   npm --prefix alat-uji/local-dev run reset
//
// Deletes only alat-uji/local-dev/.state (local KV data, the synthetic local session secret, a stale lock file). The
// next `npm run dev` starts with fresh synthetic seed data. It accepts NO path argument. It refuses when:
//   - the local server is running (live .state/server.lock);
//   - .state, or anything inside it, is a symbolic link or junction, or resolves to another location;
//   - the folder that holds .state is not this local-dev tool folder (package name check);
//   - .state contains anything other than the expected local-dev entries.
// Never touches the repository source, dist/, .build/, node_modules/, historical artifacts or any other directory.
// Browser data (cookies, site storage) is separate: see README.md ("Membersihkan data browser").
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TOOL_PACKAGE = "mc-local-dev-do-not-deploy";
export const STATE_NAME = ".state";
export const EXPECTED_ENTRIES = Object.freeze(["miniflare", "local-secrets.json", "server.lock"]);

const samePath = (a, b) => (process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b);
const pidAlive = (pid) => {
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; }
};

function walkNoLinks(p, errs) {
  const st = fs.lstatSync(p);
  if (st.isSymbolicLink()) { errs.push(`symbolic link or junction inside the local state: ${path.basename(p)}`); return; }
  if (st.isDirectory()) for (const e of fs.readdirSync(p)) walkNoLinks(path.join(p, e), errs);
}

// Validate everything; returns { ok, errors, stateDir, exists }. toolDir is fixed to this folder for the CLI; the smoke
// test passes a temporary copy of a tool folder (same package name check applies).
export function checkReset({ toolDir = HERE } = {}) {
  const errors = [];
  const tool = path.resolve(toolDir);
  const stateDir = path.join(tool, STATE_NAME);
  let pkg = null;
  try { pkg = JSON.parse(fs.readFileSync(path.join(tool, "package.json"), "utf8")); } catch {}
  if (!pkg || pkg.name !== TOOL_PACKAGE) errors.push("the state folder's parent is not the local-dev tool folder");
  let st = null;
  try { st = fs.lstatSync(stateDir); } catch {} // lstat: a dangling link still counts as present
  if (!st) return { ok: errors.length === 0, errors, stateDir, exists: false };
  if (st.isSymbolicLink()) errors.push(".state is a symbolic link or junction");
  else if (!st.isDirectory()) errors.push(".state is not a directory");
  else {
    if (!samePath(fs.realpathSync.native(stateDir), stateDir)) errors.push(".state resolves to another location");
    const unexpected = fs.readdirSync(stateDir).filter((e) => !EXPECTED_ENTRIES.includes(e));
    if (unexpected.length) errors.push(`unexpected entries in .state: ${unexpected.join(", ")}`);
    walkNoLinks(stateDir, errors);
    const lockFile = path.join(stateDir, "server.lock");
    if (fs.existsSync(lockFile)) {
      let lock = null;
      try { lock = JSON.parse(fs.readFileSync(lockFile, "utf8")); } catch {}
      if (lock && Number.isInteger(lock.pid) && pidAlive(lock.pid)) errors.push(`the local server is running (pid ${lock.pid}, port ${lock.port}): stop it with Ctrl+C first`);
    }
  }
  return { ok: errors.length === 0, errors, stateDir, exists: true };
}

export function resetLocalState({ toolDir = HERE } = {}) {
  const c = checkReset({ toolDir });
  if (!c.ok) return { reset: false, errors: c.errors };
  if (!c.exists) return { reset: false, errors: [], nothing: true };
  fs.rmSync(c.stateDir, { recursive: true, force: false });
  return { reset: true, errors: [] };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length > 2) {
    console.error("reset: REFUSED — this command takes no arguments (it only resets alat-uji/local-dev/.state)");
    process.exit(1);
  }
  const r = resetLocalState();
  if (r.nothing) console.log("reset: tidak ada data lokal untuk dihapus (.state belum ada). Nothing to reset.");
  else if (r.reset) console.log("reset: OK — data lokal (alat-uji/local-dev/.state) sudah dihapus. Jalankan `npm --prefix alat-uji/local-dev run dev` untuk mulai lagi dengan data contoh baru.\n       Data browser (cookie) dibersihkan terpisah: lihat README.md.");
  else {
    console.error("reset: REFUSED — tidak ada yang dihapus.\n" + r.errors.map((e) => "  - " + e).join("\n"));
    process.exitCode = 1;
  }
}
