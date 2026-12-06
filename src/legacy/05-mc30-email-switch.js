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
    u = i.filter((o) => we(o.to));
  if (u.length > 3 && a.sendMailBatch) {
    let o = [];
    for (let r = 0; r < u.length; r += 40) {
      let m = u.slice(r, r + 40);
      try {
        let l = await a.sendMailBatch(m, n);
        m.forEach((w, y) =>
          l[y] ? s++ : t.push({ to: w.to, error: "Gmail menolak email ini", ref: w.ref }),
        );
      } catch {
        o.push(...m);
      }
    }
    if (((i = o), !o.length)) return { sent: s, failed: t };
  }
  for (let o of i)
    if (we(o.to))
      try {
        (await a.sendMail({ ...o, fromEmail: n }), s++);
      } catch (r) {
        t.push({ to: o.to, error: String(r.message || r).slice(0, 200), ref: o.ref });
      }
  return { sent: s, failed: t };
}
