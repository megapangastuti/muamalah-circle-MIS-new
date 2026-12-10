var ye = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Te = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10),
  ua = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16).replace("T", " "),
  ps = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ],
  ha = (a) => `${ps[Number(a.slice(5, 7)) - 1]} ${a.slice(0, 4)}`;
async function M(a, e, i) {
  if (!a.MC_KV) return i;
  try {
    let t = await a.MC_KV.get(e);
    return t ? JSON.parse(t) : i;
  } catch {
    return i;
  }
}
/* MCFITUR-31 T2c (8b): strict read for critical KV data on write paths. Missing key -> default; failed get, invalid JSON
   or an unexpected structure -> 503 (kvFail), never a default that could be written back over existing data. */
var mc31ReadFailMsg = "Data belum bisa dibaca karena penyimpanan sedang sibuk atau kuota harian penuh. Tidak ada perubahan yang disimpan. Coba lagi beberapa saat lagi; bila terus terjadi, hubungi Koordinator.",
  mc31ReadBadMsg = "Data tersimpan dalam format yang tidak dikenali, jadi perubahan dibatalkan agar data lama tidak tertimpa. Tidak ada perubahan yang disimpan. Hubungi Koordinator.";
function mc31ReadErr(e, why, x) {
  console.log("KV read gagal (strict):", mc31KeyTag(e), why, x ? String((x && x.message) || x).slice(0, 80) : "");
  let y = new Error(why === "get" ? mc31ReadFailMsg : mc31ReadBadMsg);
  return ((y.status = 503), (y.kvFail = !0), (y.kvKey = mc31KeyTag(e) + " read:" + why), y);
}
async function mc31MS(a, e, i) {
  if (!mc31IsStrictKey(e)) return M(a, e, i);
  if (!a.MC_KV) return i;
  let t, v;
  try {
    t = await a.MC_KV.get(e);
  } catch (x) {
    throw mc31ReadErr(e, "get", x);
  }
  if (t === null || t === void 0) return i;
  try {
    v = JSON.parse(t);
  } catch {
    throw mc31ReadErr(e, "json");
  }
  if (Array.isArray(i) ? !Array.isArray(v) : /^projinv:/.test(e) ? typeof v != "string" || !v : !v || typeof v != "object" || Array.isArray(v))
    throw mc31ReadErr(e, "shape");
  return v;
}
async function U(a, e, i, t) {
  if (a.MC_KV)
    try {
      await a.MC_KV.put(e, JSON.stringify(i), t ? { expirationTtl: t } : void 0);
    } catch (n) {
      mc31KvFailAt = Date.now();
      console.log("KV put gagal:", mc31KeyTag(e), String((n && n.message) || n).slice(0, 120));
      if (mc31IsStrictKey(e)) throw mc31KvError(e);
    }
}
/* MCFITUR-31 T1 (F2): critical KV-only data must never be reported as saved when the write failed. */
var mc31KvFailAt = 0,
  mc31StrictKeyRe = /^(?:(?:proj|projinv|pjreg|daftar|accreq|aksesreq|vrep):.|(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$)/,
  mc31StrictMsg = "Data belum tersimpan karena penyimpanan sedang sibuk atau kuota harian penuh. Muat ulang halaman untuk memeriksa apakah perubahan sudah tersimpan sebelum mencoba lagi. Bila terus terjadi, hubungi Koordinator.";
function mc31IsStrictKey(k) {
  return typeof k === "string" && mc31StrictKeyRe.test(k);
}
function mc31KeyTag(k) {
  let s = String(k || "");
  return s.includes(":") ? s.slice(0, s.indexOf(":") + 1) + "…" : s.slice(0, 40);
}
function mc31KvError(k) {
  let x = new Error(mc31StrictMsg);
  return ((x.status = 503), (x.kvFail = !0), (x.kvKey = mc31KeyTag(k)), x);
}
var mc31PartialMsg = "Data sudah tersimpan, tetapi belum tercatat lengkap di daftar karena penyimpanan sedang sibuk atau penuh. Jangan kirim ulang karena bisa membuat data ganda. Muat ulang halaman; bila data belum muncul, hubungi Koordinator.",
  mc31InvOld = new WeakMap();
function mc31Partial(ref, msg) {
  return (x) => {
    if (!x || !x.kvFail) throw x;
    let y = new Error(msg || mc31PartialMsg);
    throw ((y.status = 503), (y.kvFail = !0), (y.partial = !0), (y.kvKey = x.kvKey), (y.ref = String(ref || "").slice(0, 60)), y);
  };
}
async function mc31Flush(n) {
  for (let x of n)
    try {
      await Q(...x);
    } catch (er) {
      console.log("notifikasi gagal (non-critical):", String((er && er.message) || er).slice(0, 80));
    }
}
async function mc31InvDrop(e, c, now) {
  let old = mc31InvOld.get(c);
  if ((mc31InvOld.delete(c), !old || old === now || !e.MC_KV)) return;
  try {
    await e.MC_KV.delete("projinv:" + old);
  } catch (x) {
    mc31KvFailAt = Date.now();
    console.log("KV delete gagal (token undangan lama sudah tidak berlaku):", "projinv:…", String((x && x.message) || x).slice(0, 80));
  }
}
function mc31AccessPartial(x) {
  mc31KvFailAt = Date.now();
  console.log("access_cfg gagal diperbarui setelah keputusan tersimpan:", String((x && x.message) || x).slice(0, 80));
  let y = new Error("Keputusan sudah tersimpan sebagai Disetujui, tetapi hak akses halaman belum berhasil diterapkan karena penyimpanan sedang sibuk atau penuh. Jangan setujui ulang. Terapkan hak akses secara manual lewat menu Hak Akses, lalu beri tahu anggota.");
  return ((y.status = 503), (y.kvFail = !0), (y.partial = !0), (y.kvKey = "access_cfg"), y);
}
function mc31SeenFail(x) {
  mc31KvFailAt = Date.now();
  console.log("KV put gagal (non-critical):", "seen:…", String((x && x.message) || x).slice(0, 80));
}
function mc31Soft(x) {
  if (!x || !x.kvFail) throw x;
  console.log("KV non-critical write skipped:", x.kvKey);
}
/* MCFITUR-35A: notification/digest lists (notif:*, digest:*, digestidx) are read-modify-write. A missing key is the only
   case that may start an empty list; a failed get, invalid JSON or a non-array value is reported (why = read | json |
   shape) so the caller skips the write and the stored bytes stay untouched. Same env.MC_KV.get as M() (isolate cache
   included), so the successful path costs no extra KV read. */
async function mc35ReadList(a, e) {
  let t, v;
  try {
    t = await a.MC_KV.get(e);
  } catch {
    return { ok: !1, why: "read" };
  }
  if (t === null || t === void 0) return { ok: !0, v: [] };
  try {
    v = JSON.parse(t);
  } catch {
    return { ok: !1, why: "json" };
  }
  return Array.isArray(v) ? { ok: !0, v } : { ok: !1, why: "shape" };
}
/* MCFITUR-35A: observable non-critical write for the lists above (true = written, or skipped by the isolate cache because
   the identical value is already stored; false = put failed). Strict keys keep U()'s throwing behaviour. No per-key log
   and no exception text here: callers report aggregate counts through mc35Report(). U() itself is unchanged. */
async function mc35Put(a, e, i, t) {
  if (mc31IsStrictKey(e)) return (await U(a, e, i, t), !0);
  try {
    await a.MC_KV.put(e, JSON.stringify(i), t ? { expirationTtl: t } : void 0);
    return !0;
  } catch {
    mc31KvFailAt = Date.now();
    return !1;
  }
}
// REL-01: local adapter for notification read markers; shared helper contracts remain unchanged.
function mcRelNotifError(status, message) {
  let error = new Error(message);
  return ((error.status = status), (error.kvFail = !0), (error.kvKey = "notif:…"), error);
}
async function mcRelNotifRead(env, key) {
  if (!env.MC_KV) throw mcRelNotifError(503, "Notifikasi belum dapat diperbarui. Periksa kembali lalu coba lagi.");
  let result = await mc35ReadList(env, key);
  if (!result.ok) throw mcRelNotifError(result.why === "read" ? 503 : 500, "Notifikasi belum dapat dibaca. Hubungi Koordinator jika masalah berlanjut.");
  return result.v;
}
async function mcRelNotifWrite(env, key, items) {
  if (!(await mc35Put(env, key, items, 60 * 86400)))
    throw mcRelNotifError(503, "Status notifikasi belum dapat dipastikan. Muat ulang dan periksa sebelum mencoba lagi.");
}
/* MCFITUR-35A F1: one aggregate, PII-free log line per notification action, only when something failed. Fixed scope
   names, a sanitized kind and integer counts; never addresses, keys, content or exception text. Failure counters are the
   keys ending in Fail / Bad / Error. */
function mc35Report(scope, kind, s) {
  let o = { scope: String(scope), kind: String(kind || "info").replace(/[^a-z]/gi, "").slice(0, 16) },
    bad = 0;
  for (let k of Object.keys(s)) {
    let n = Number(s[k]) || 0;
    o[k] = n;
    /(?:Fail|Bad|Error)$/.test(k) && (bad += n);
  }
  bad && console.log("MCFITUR-35A notifikasi tidak lengkap:", JSON.stringify(o));
  return o;
}
