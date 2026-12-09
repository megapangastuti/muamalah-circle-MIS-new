/* ===== MCFITUR-30: saklar email notifikasi dipatuhi semua jalur ===== */
async function mc30Off(e) {
  return ((await M(e, "notifcfg", null)) || {}).mode === "mati";
}
async function mc30PersonOff(e, to) {
  let x = String(to || "").trim(),
    lo = x.toLowerCase();
  for (let k of [...new Set([x, lo])]) if (((await M(e, "nmail:" + k, null)) || {}).mode === "mati") return !0;
  return !1;
}
var MC30_MSG = "Email notifikasi sedang DIMATIKAN (Pengaturan \u2192 Notifikasi email / Pusat Kendali \u2192 Email & pengingat). Email tidak dikirim. Kirim lewat WhatsApp, atau nyalakan dulu email notifikasinya.";
async function Ze(a, e, i) {
  let t = [];
  if (!i.length) return { sent: 0, failed: t };
  if (await mc30Off(e)) return { sent: 0, failed: t, off: !0, skipped: i.length };
  {
    let keep = [],
      sk = 0;
    for (let o of i) (await mc30PersonOff(e, o.to)) ? sk++ : keep.push(o);
    if (sk) {
      if (!keep.length) return { sent: 0, failed: t, skipped: sk, personOff: !0 };
      i = keep;
    }
  }
  let n;
  try {
    n = (e.MC_KV ? JSON.parse((await e.MC_KV.get("google_account")) || "null") : null)?.email;
  } catch {}
  let s = 0,
    u = i.filter((o) => we(o.to)),
    /* MCFITUR-37 (Alt 1, owner-approved): no requests that cannot succeed in this run. The OAuth token is obtained once
       up front (cached by Da, so no extra request on the success path); if it fails, every message fails with that error
       instead of one token refresh per message. Only confirmed invocation-wide failures stop later attempts. Unknown
       403/429, 5xx and network errors preserve the baseline fallback; an ambiguous batch may produce duplicates.
       The return contract {sent, failed[{to,error,ref}]}, suppression and address filtering remain unchanged. */
    fl = (x, er) => x.forEach((o) => t.push({ to: o.to, error: er, ref: o.ref })),
    globalFailure = (err) => {
      if (![403, 429].includes(err?.status) || !Array.isArray(err.googleReasons) || !err.googleReasons.length) return !1;
      return err.googleReasons.every((reason) => ["domainPolicy", "dailyLimitExceeded", "userRateLimitExceeded", "rateLimitExceeded"].includes(reason));
    };
  if (u.length && a.token)
    try {
      await a.token();
    } catch (r) {
      return (fl(u, String(r.message || r).slice(0, 200)), { sent: 0, failed: t });
    }
  if (u.length > 3 && a.sendMailBatch) {
    let o = [], stopBatch = null;
    for (let r = 0; r < u.length; r += 40) {
      let m = u.slice(r, r + 40);
      if (stopBatch) { fl(m, stopBatch); continue; }
      try {
        let l = await a.sendMailBatch(m, n);
        m.forEach((w, y) =>
          l[y] ? s++ : t.push({ to: w.to, error: "Gmail menolak email ini", ref: w.ref }),
        );
      } catch (l) {
        if (globalFailure(l)) {
          stopBatch = String(l.message || l).slice(0, 200);
          fl(m, stopBatch);
          fl(o, stopBatch);
          o = [];
        } else o.push(...m);
      }
    }
    if (((i = o), !o.length)) return { sent: s, failed: t };
  }
  let stop = null;
  for (let o of i)
    if (we(o.to))
      if (stop) fl([o], stop);
      else
        try {
          (await a.sendMail({ ...o, fromEmail: n }), s++);
        } catch (r) {
          let er = String(r.message || r).slice(0, 200);
          (fl([o], er), globalFailure(r) && (stop = er));
        }
  return { sent: s, failed: t };
}
