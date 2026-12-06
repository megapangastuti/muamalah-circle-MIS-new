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
