// MCFITUR-69 test tool — the built Worker on http://127.0.0.1:8969 with in-memory Notion/KV and synthetic people, for
// looking at the pages in a browser. /__as/koor | pic | staff | media signs in. Local only; nothing leaves this machine.
import http from "node:http";
import { createNotion } from "./notion-relasi.mjs";
const { F, loadArtifact, scenario, warmup } = await import("../mcfitur34/lib.mjs");
const { mod } = await loadArtifact();
await warmup(mod);
const N = createNotion(), base = globalThis.fetch, FIN = "Finance & Business Development";
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(String(input?.url || input));
  const hit = url.host === "api.notion.com" && N.handle((init.method || "GET").toUpperCase(), url.pathname, typeof init.body === "string" ? JSON.parse(init.body) : {});
  return hit ? new Response(JSON.stringify(hit[0]), { status: hit[1], headers: { "content-type": "application/json" } }) : base(input, init);
};
const who = { koor: F.KOOR, pic: F.user(2, "PIC", FIN), staff: F.user(3, "Staff", FIN), media: F.user(4, "PIC", "Media") };
await scenario("local", [who.pic, who.staff, who.media], {}, async (sc) => {
  http.createServer(async (rq, rs) => {
    const as = /^\/__as\/(\w+)/.exec(rq.url);
    if (as) return rs.writeHead(302, { "Set-Cookie": (await sc.as(who[as[1]])).split(";")[0] + "; Path=/", Location: "/#/relasi" }).end();
    const chunks = [];
    for await (const c of rq) chunks.push(c);
    const headers = new Headers();
    for (const [k, v] of Object.entries(rq.headers)) if (!["host", "connection", "origin", "referer", "content-length"].includes(k)) headers.set(k, String(v));
    headers.set("CF-Connecting-IP", "203.0.113.7");
    try {
      const res = await mod.default.fetch(new Request(F.ORIGIN + rq.url, { method: rq.method, headers, ...(chunks.length ? { body: Buffer.concat(chunks) } : {}) }), sc.env, { waitUntil() {}, passThroughOnException() {} });
      const h = Object.fromEntries(res.headers);
      delete h["content-encoding"]; delete h["content-length"]; delete h["strict-transport-security"];
      if (h["content-security-policy"]) h["content-security-policy"] = h["content-security-policy"].replace(/;?\s*upgrade-insecure-requests/, "");
      if (res.headers.getSetCookie().length) h["set-cookie"] = res.headers.getSetCookie();
      rs.writeHead(res.status, h).end(Buffer.from(await res.arrayBuffer()));
    } catch (e) { rs.writeHead(500).end(String(e)); }
  }).listen(8969, "127.0.0.1");
  await new Promise(() => {});
}, { mod });
