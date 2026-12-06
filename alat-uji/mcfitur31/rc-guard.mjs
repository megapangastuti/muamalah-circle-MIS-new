// T7B — repository isolation guard shared by the MCFITUR-31 suites (test-only; never part of the release artifact).
// Replaces the obsolete "repo has no worker-v2-MCFITUR-31.js" assertion, which made every suite fail once the
// approved release candidate existed. The guard is at least as strict for isolation:
//   - RC present before the run  -> still present afterwards, same sha256, same size, same mtime (not rewritten, not replaced);
//   - RC absent before the run   -> still absent afterwards (the test did not create it);
//   - no file appears in / disappears from the repository root (no rename, copy or stray build output);
//   - no file appears in / disappears from alat-uji/mcfitur31 except inside work/ (git-ignored results);
//   - worker-v2-MCFITUR-30.js unchanged.
// usage:  const RC0 = rcSnapshot(ROOT);   ...test...   for (const c of rcChecks(RC0)) ok(c.pass, c.label, c.info);
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export const RC_NAME = "worker-v2-MCFITUR-31.js";
export const V30_NAME = "worker-v2-MCFITUR-30.js";

const sha = (p) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
const files = (dir, skip = new Set()) =>
  fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter((d) => !skip.has(d.name)).map((d) => d.name + (d.isDirectory() ? "/" : "")).sort() : [];

export function rcSnapshot(root) {
  const rc = path.join(root, RC_NAME), v30 = path.join(root, V30_NAME);
  const st = fs.existsSync(rc) ? fs.statSync(rc) : null;
  return {
    root,
    rc: st ? { sha256: sha(rc), size: st.size, mtimeMs: st.mtimeMs } : null,
    v30: fs.existsSync(v30) ? sha(v30) : null,
    rootFiles: files(root),
    toolFiles: files(path.join(root, "alat-uji", "mcfitur31"), new Set(["work"])),
  };
}

export function rcChecks(s0) {
  const s1 = rcSnapshot(s0.root);
  const added = (a, b) => b.filter((x) => !a.includes(x)), removed = (a, b) => a.filter((x) => !b.includes(x));
  const out = [];
  if (s0.rc) {
    const same = !!s1.rc && s1.rc.sha256 === s0.rc.sha256 && s1.rc.size === s0.rc.size && s1.rc.mtimeMs === s0.rc.mtimeMs;
    out.push({ pass: same, label: `RC isolation: existing ${RC_NAME} unchanged by the test run (sha256, size, mtime before = after; not deleted, overwritten or renamed)`, info: s1.rc ? s1.rc.sha256.slice(0, 16) : "RC missing after the run" });
  } else {
    out.push({ pass: !s1.rc, label: `RC isolation: ${RC_NAME} absent before the run and not created by it`, info: s1.rc ? "RC created: " + s1.rc.sha256.slice(0, 16) : "" });
  }
  const ra = added(s0.rootFiles, s1.rootFiles), rr = removed(s0.rootFiles, s1.rootFiles);
  out.push({ pass: !ra.length && !rr.length, label: "RC isolation: repository root file list unchanged (no build output, copy, rename or deletion)", info: ra.length || rr.length ? `added ${ra.join(",")} removed ${rr.join(",")}` : `${s1.rootFiles.length} entries` });
  const ta = added(s0.toolFiles, s1.toolFiles), tr = removed(s0.toolFiles, s1.toolFiles);
  out.push({ pass: !ta.length && !tr.length, label: "RC isolation: alat-uji/mcfitur31 file list unchanged outside work/", info: ta.length || tr.length ? `added ${ta.join(",")} removed ${tr.join(",")}` : `${s1.toolFiles.length} entries` });
  out.push({ pass: !!s0.v30 && s0.v30 === s1.v30, label: `RC isolation: ${V30_NAME} unchanged (sha256 before = after)`, info: (s1.v30 || "missing").slice(0, 16) });
  return out;
}
