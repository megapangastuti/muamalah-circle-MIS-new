// Proposed test-only support file. Not yet integrated into the gate.
import fs from "node:fs";
import crypto from "node:crypto";
import { decodeAppJs } from "../alat-uji/mcfitur34/frontend.mjs";
import * as S from "../alat-uji/mcfitur31/fnsandbox.mjs";

export async function verifySeen(fnSource) {
  const code = S.extractFn(fnSource, "mc19After");
  const failures = [];
  const run = async (mode) => {
    let settle, calls = [], draws = 0;
    const deferred = new Promise((resolve, reject) => { settle = { resolve, reject }; });
    const ping = { badges: { menu: { kerja: 1 }, unread: 1 } };
    const sb = S.makeEnv({
      mc31Gen: 1, mc19S: { ping }, mc19Start() {},
      mc19BdApply() { draws++; }, mc19OnMount() {},
      sessionStorage: { getItem: () => null },
      location: { hash: "#/kerja", origin: "https://example.test" },
      setTimeout() {},
      T(endpoint, options) { calls.push({ endpoint, options }); return deferred; },
    });
    const fn = S.bind(sb, [code], ["mc19After"]).mc19After;
    fn("kerja");
    if (calls.length !== 1 || calls[0].endpoint !== "mc19/seen" ||
        calls[0].options?.method !== "POST" || calls[0].options?.body?.route !== "#/kerja")
      failures.push(mode + ": trigger or POST contract changed");
    if (mode === "old-session") sb.env.mc31Gen = 2;
    const result = mode === "failure" ? { ok: false, marked: 1, badges: { unread: 7 } } : { ok: true, marked: 1, badges: { unread: 7 } };
    settle.resolve(result);
    for (let i = 0; i < 8; i++) await Promise.resolve();
    if (mode === "current" && (ping.badges.unread !== 7 || draws !== 1)) failures.push("current response did not update badge");
    if (mode !== "current" && (ping.badges.unread !== 1 || draws !== 0)) failures.push(mode + ": response updated badge");
  };
  for (const mode of ["current", "old-session", "failure"]) await run(mode);
  for (const mode of ["view-as", "no-badges", "signed-out"]) {
    let calls = 0;
    const sb = S.makeEnv({
      mc31Gen: 1,
      mc19S: { ping: { badges: { menu: mode === "no-badges" ? {} : { kerja: 1 } } } },
      mc19Start() {}, mc19BdApply() {}, setTimeout() {},
      sessionStorage: { getItem: () => mode === "view-as" ? "view" : null },
      location: { hash: "#/kerja", origin: "https://example.test" },
      T() { calls++; return Promise.resolve({ ok: true }); },
    });
    if (mode === "signed-out") sb.env.$.me = null;
    S.bind(sb, [code], ["mc19After"]).mc19After("kerja");
    if (calls) failures.push(mode + ": unexpected POST");
  }
  return failures;
}

if (process.argv[1]?.endsWith("REL-01-T5-7B.behavior-proposed.mjs")) {
  const file = process.argv[2];
  if (!file) throw Error("usage: node docs/REL-01-T5-7B.behavior-proposed.mjs <worker.js>");
  const source = decodeAppJs(fs.readFileSync(file));
  const normal = await verifySeen(source);
  const needle = "g31===mc31Gen&&seq===mc19S.relSeenSeq";
  if (source.split(needle).length !== 2) throw Error("generation guard mutation anchor absent or ambiguous");
  const mutant = await verifySeen(source.replace(needle, "seq===mc19S.relSeenSeq"));
  const ok = normal.length === 0 && mutant.some(x => x.startsWith("old-session:"));
  const artifactSha256 = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  console.log(JSON.stringify({ suite: "REL-01-T5-7b-standalone", artifactSha256, normal, mutant, ok }));
  process.exitCode = ok ? 0 : 1;
}
