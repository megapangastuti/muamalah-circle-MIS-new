// Extract the gzip+base64 frontend blobs (e.g. Fn) from a worker file into readable files.
// usage (from repo root): node alat-uji/mcfitur31/extract.js [worker-file]
// Output: alat-uji/mcfitur31/work/<Name>.txt + blobs.json (line ranges). Read-only on the worker.
const fs = require("fs"), zlib = require("zlib"), path = require("path");
const src = process.argv[2] || "worker-v2-MCFITUR-30.js";
const out = path.join(__dirname, "work");
const lines = fs.readFileSync(src, "utf8").split("\n");
fs.mkdirSync(out, { recursive: true });
const report = [];
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^\s*(?:(?:var|let|const)\s+)?([A-Za-z_$][\w$]*)\s*=\s*\[\s*$/);
  if (!m) continue;
  let j = i + 1, parts = [];
  while (j < lines.length && !/^\s*\]\.join\(""\)/.test(lines[j])) {
    const s = lines[j].trim().replace(/,$/, "");
    if (!/^"[^"]*"$/.test(s)) { parts = null; break; }
    parts.push(JSON.parse(s)); j++;
  }
  if (!parts || !parts.length || j >= lines.length) continue;
  const b64 = parts.join("");
  let txt = null;
  try { txt = zlib.gunzipSync(Buffer.from(b64, "base64")).toString("utf8"); } catch {}
  report.push({ name: m[1], start: i + 1, end: j + 1, chunks: parts.length, chunkLen: parts[0].length, b64len: b64.length, gzip: !!txt, outlen: txt ? txt.length : 0 });
  if (txt) fs.writeFileSync(path.join(out, m[1] + ".txt"), txt);
}
fs.writeFileSync(path.join(out, "blobs.json"), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report, null, 1));
