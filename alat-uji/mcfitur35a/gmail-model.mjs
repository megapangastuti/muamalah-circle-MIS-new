// MCFITUR-37A — per-recipient Gmail delivery model for the A10 digest reliability scenarios (synthetic, offline).
// Installed once on top of the MCFITUR-34 network mock (globalThis.fetch). Mode "pass" (default) forwards every request
// unchanged to the existing mock, so all earlier A10 scenarios and resource workloads keep their exact counters.
// In the other modes the Gmail endpoints (batch + single send) and, optionally, the Google token endpoint are answered
// here, and every message that counts as DELIVERED is recorded with its decoded recipient, subject and text.
//   ok                      every message delivered
//   fail                    batch 503 and every single send 500 (nothing delivered)
//   batch-timeout           the batch is delivered, then the connection fails (ambiguous); single sends succeed
//   single-timeout          every single send is delivered, then the connection fails (ambiguous)
//   reject (Set)            these recipients are rejected (batch part 400 / single send 500), others delivered
//   tokenFail (bool)        the OAuth token endpoint answers 400 (authentication failure)
//   onSend(kind)            awaited when a Gmail request arrives, before it is answered (deterministic interleaving)
// MCFITUR-37 (additive): batchStatus (number)  the batch request is answered with this HTTP status, nothing processed
//                        singleStatus(to, k)   status for the k-th single send (0-based) or null = normal handling
//                        G.tokenRequests       OAuth token requests counted in every non-pass mode
const b64u = (s) => Buffer.from(String(s).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
const mime = (s) => String(s).replace(/=\?UTF-8\?B\?([^?]+)\?=/g, (_, x) => Buffer.from(x, "base64").toString("utf8"));
export function decodeMail(raw) {
  const top = b64u(raw);
  const to = ((top.match(/^To: (.+)$/m) || [])[1] || "?").trim().toLowerCase();
  const subject = mime(((top.match(/^Subject: (.+)$/m) || [])[1] || "").trim());
  const text = [...top.matchAll(/Content-Transfer-Encoding: base64\r\n\r\n([A-Za-z0-9+/=\r\n]+?)\r\n--/g)].map((m) => Buffer.from(m[1].replace(/\s/g, ""), "base64").toString("utf8")).join("\n");
  return { to, subject, text };
}
export const G = { mode: "pass", reject: new Set(), tokenFail: false, onSend: null, batchStatus: null, singleStatus: null, deliveries: [], batchRequests: 0, singleRequests: 0, attempts: 0, tokenRequests: 0 };
export function gmailMode(mode = "ok", { reject = [], tokenFail = false, onSend = null, batchStatus = null, singleStatus = null, apiStatus = null } = {}) {
  Object.assign(G, { mode, reject: new Set(reject.map((x) => String(x).toLowerCase())), tokenFail, onSend, batchStatus, singleStatus, apiStatus, deliveries: [], batchRequests: 0, singleRequests: 0, attempts: 0, tokenRequests: 0 });
}
export const gmailPass = () => gmailMode("pass");
export const perRecipient = () => G.deliveries.reduce((m, d) => m.set(d.to, (m.get(d.to) || 0) + 1), new Map());

let installed = false;
export function installGmailModel() {
  if (installed) return;
  installed = true;
  const next = globalThis.fetch;
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
  globalThis.fetch = async (input, init = {}) => {
    if (G.mode === "pass") return next(input, init);
    const url = new URL(typeof input === "string" ? input : input.url);
    if (url.host === "oauth2.googleapis.com") G.tokenRequests++;
    if (url.host === "oauth2.googleapis.com" && (typeof G.tokenFail === "function" ? G.tokenFail(G.tokenRequests) : G.tokenFail)) return json({ error: "invalid_grant" }, 400);
    if (G.apiStatus && url.host === "www.googleapis.com" && !url.pathname.startsWith("/batch/gmail") && !url.pathname.includes("/gmail/")) return json({ error: { message: "synthetic error", errors: [{ reason: "domainPolicy" }] } }, G.apiStatus);
    if (url.host === "www.googleapis.com" && url.pathname.startsWith("/batch/gmail")) {
      G.batchRequests++;
      if (G.onSend) await G.onSend("batch");
      const parts = [...String(init.body || "").matchAll(/Content-ID: <m(\d+)>[\s\S]*?\{"raw":"([^"]+)"\}/g)].map((m) => ({ i: Number(m[1]), ...decodeMail(m[2]) }));
      const bs = typeof G.batchStatus === "function" ? G.batchStatus(G.batchRequests - 1) : G.batchStatus;
      if (bs) {
        const code = typeof bs === "object" ? bs.status : bs;
        const reason = typeof bs === "object" ? bs.reason : code === 403 ? "domainPolicy" : null;
        return reason ? json({ error: { errors: [{ reason }] } }, code) : new Response("batch error (model)", { status: code });
      }
      G.attempts += parts.length;
      if (G.mode === "fail") return new Response("backend error", { status: 503 });
      for (const p of parts) if (!G.reject.has(p.to)) G.deliveries.push({ to: p.to, subject: p.subject, text: p.text, via: "batch" });
      if (G.mode === "batch-timeout") throw new TypeError("network connection lost after delivery (simulated)");
      const b = "batch_model";
      const txt = parts.map((p) => `--${b}\r\nContent-Type: application/http\r\nContent-ID: <response-m${p.i}>\r\n\r\n${G.reject.has(p.to) ? "HTTP/1.1 400 Bad Request" : "HTTP/1.1 200 OK"}\r\nContent-Type: application/json\r\n\r\n{}\r\n`).join("") + `--${b}--`;
      return new Response(txt, { status: 200, headers: { "content-type": "multipart/mixed; boundary=" + b } });
    }
    if (url.host === "gmail.googleapis.com") {
      G.singleRequests++;
      G.attempts++;
      if (G.onSend) await G.onSend("single");
      const m = decodeMail(JSON.parse(String(init.body || "{}")).raw);
      const ss = G.singleStatus ? G.singleStatus(m.to, G.singleRequests - 1) : null;
      if (ss) {
        const code = typeof ss === "object" ? ss.status : ss;
        const reason = typeof ss === "object" ? ss.reason : code === 429 ? "userRateLimitExceeded" : null;
        return json({ error: { message: "status " + code + " (model)", ...(reason ? { errors: [{ reason }] } : {}) } }, code);
      }
      if (G.mode === "fail" || G.reject.has(m.to)) return json({ error: { message: "rejected (model)" } }, 500);
      G.deliveries.push({ to: m.to, subject: m.subject, text: m.text, via: "single" });
      if (G.mode === "single-timeout") throw new TypeError("network connection lost after delivery (simulated)");
      return json({ id: "m" + G.deliveries.length });
    }
    return next(input, init);
  };
}
