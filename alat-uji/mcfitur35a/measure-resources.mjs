// MCFITUR-35A — resource measurement of the notification/digest workloads (billed KV operations after the Worker's
// isolate cache, selected external calls). Mock KV / network only. Measurement tool: prints one JSON object per workload
// and writes work/resource-<sha12>.json. It never writes the reviewed expectations (resource-expectations.json); a change
// of those expectations is always a reviewed, manual change.
//
// usage (from notion-setup/):  node alat-uji/mcfitur35a/measure-resources.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadArtifact, warmup } from "../mcfitur34/lib.mjs";
import { runWorkloads } from "./workloads.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const A = await loadArtifact();
await warmup(A.mod);
const out = await runWorkloads(A.mod);
for (const [id, o] of Object.entries(out)) console.log(id, JSON.stringify(o));
fs.mkdirSync(path.join(HERE, "work"), { recursive: true });
const file = path.join(HERE, "work", `resource-${A.meta.sha256.slice(0, 12)}.json`);
fs.writeFileSync(file, JSON.stringify({ artifact: A.meta, workloads: out }, null, 1));
console.log("→ " + path.relative(process.cwd(), file));
