// MCFITUR-57: offline unit test of Fa() guest lookup + Akun Notion write-back (no network, mock client).
// Run from the repository root: node alat-uji/mcfitur57/test-auto-akun-notion.mjs
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const root = process.argv[2] || fileURLToPath(new URL("../..", import.meta.url)).replace(/\/$/, "");
const src = fs.readFileSync(root + "/src/legacy/28-legacy-zs.js", "utf8");
const grab = (name) => { const i = src.indexOf(name); let d = 0, j = src.indexOf("{", i); for (let k = j; k < src.length; k++) { if (src[k] === "{") d++; else if (src[k] === "}" && --d === 0) return src.slice(i, k + 1); } };
const code = ["async function Fa", "function mc57PeopleMap", "async function mc57GuestIdByEmail", "async function mc57LinkAccount"].map(grab).join("\n");
const cache = new Map();
const env = { fr: (k) => cache.get(k), gr: (k, v) => cache.set(k, v), le: (a) => String(a || "").trim().toLowerCase(), te: (a) => a.level === "Koordinator" };
let rows, writes, baCalls;
const pages = [{ properties: { Assign: { type: "people", people: [{ id: "guest-1", person: { email: "Vol@Gmail.com" } }] } } }];
const mk = () => new Function("env", "ROWS", "BA", `const {fr,gr,le,te}=env; const ke=async()=>ROWS(); const Ba=BA; ${code}; return {Fa};`)(env, () => rows, async () => { baCalls++; env.gr("mc57-guest-ids", (new Function("le", grab("function mc57PeopleMap") + ";return mc57PeopleMap;"))(env.le)(pages)); return []; });
const client = (member) => ({ userIdByEmail: async () => member, updatePage: async (id, p) => writes.push([id, p]), clearCache: () => {} });
let ok = 0, fail = 0; const t = (n, c) => (c ? ok++ : fail++, console.log((c ? "PASS " : "FAIL ") + n));
// 1 guest volunteer found in Task Board -> id + write-back
cache.clear(); rows = [{ email: "vol@gmail.com", id: "row-1", notionId: "" }]; writes = []; baCalls = 0;
let id = await mk().Fa({ email: "vol@gmail.com", level: "Volunteer" }, client(null));
t("guest resolved from Task Board", id === "guest-1");
t("Akun Notion written once", writes.length === 1 && writes[0][0] === "row-1" && writes[0][1]["Akun Notion"].people[0].id === "guest-1");
// 2 already linked -> no lookup, no write
cache.clear(); rows = [{ email: "vol@gmail.com", id: "row-1", notionId: "linked-9" }]; writes = []; baCalls = 0;
id = await mk().Fa({ email: "vol@gmail.com", level: "Volunteer" }, client(null));
t("linked account returns existing id", id === "linked-9" && writes.length === 0 && baCalls === 0);
// 3 member found by /users -> written, no Ba
cache.clear(); rows = [{ email: "m@x.id", id: "row-2", notionId: "" }]; writes = []; baCalls = 0;
id = await mk().Fa({ email: "m@x.id", level: "PIC" }, client("member-5"));
t("member resolved via /users, no Task Board load", id === "member-5" && baCalls === 0 && writes.length === 1);
// 4 Koordinator not found -> no fallback
cache.clear(); rows = [{ email: "k@x.id", id: "row-3", notionId: "" }]; writes = []; baCalls = 0;
id = await mk().Fa({ email: "k@x.id", level: "Koordinator" }, client(null));
t("Koordinator skips guest fallback", id === null && baCalls === 0 && writes.length === 0);
// 5 unknown guest -> null, no write
cache.clear(); rows = [{ email: "x@gmail.com", id: "row-4", notionId: "" }]; writes = []; baCalls = 0;
id = await mk().Fa({ email: "x@gmail.com", level: "Volunteer" }, client(null));
t("unmatched guest returns null without writing", id === null && writes.length === 0);
// 6 write failure does not break lookup
cache.clear(); rows = [{ email: "vol@gmail.com", id: "row-1", notionId: "" }]; baCalls = 0;
const bad = { userIdByEmail: async () => null, updatePage: async () => { throw Object.assign(new Error("no perm"), { status: 403 }); }, clearCache: () => {} };
const w = console.warn; console.warn = () => {}; id = await mk().Fa({ email: "vol@gmail.com", level: "Volunteer" }, bad); console.warn = w;
t("write-back failure still returns id", id === "guest-1");
console.log(`${ok} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
