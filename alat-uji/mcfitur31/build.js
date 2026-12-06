// MCFITUR-31 build (ACTIVE): worker-v2-MCFITUR-30.js  ->  worker-v2-MCFITUR-31.js
// Scope approved so far: T1 (F2a — strict KV writes for critical KV-only data, patchServer),
// T2 (F2b — partial-failure handling + conditional F15, patchServerT2) and
// T3 (F2c — frontend error handling / optimistic-UI safety, patchClientT3 + the /s/ page presentation, patchServerT3) and
// T4 (F1 option A — online presence temporarily disabled behind MC31_PRESENCE, patchServerT4 + patchClientT4) and
// T5 (F4 — session & polling lifecycle safety, frontend only, patchClientT5) and
// T2b (F19 — Ui() isolate cache bypassed for the T1 strict keys, approach C+R, server only, patchServerT2b) and
// T2c (blocker 8b — strict critical KV reads on the audited write paths, server only, patchServerT2c).
// Applied in that order. Everything else from the earlier draft (F1 Cache API, F5, F6, F7, F8) is NOT included;
// it is preserved for reference in build.draft.js.
//
// usage (from notion-setup/):  node alat-uji/mcfitur31/build.js [outFile]
//   Without outFile the result goes to the OS temp folder, never to the repository.
//   The source worker is never modified. Every patch must match exactly once, otherwise the build stops.
// Frontend: only app.js (blob Fn) is changed, by T3 (t3-client.patch.txt), T4 (t4-client.patch.txt) and T5 (t5-client.patch.txt).
// Jn / zn / Hn stay byte-identical.
// Presence flag: build(src, out, { presence: true }) produces the same build with MC31_PRESENCE = !0 (MCFITUR-30 presence).
const fs = require("fs"), os = require("os"), crypto = require("crypto"), path = require("path"), zlib = require("zlib");

const ROOT = path.resolve(__dirname, "..", "..");
const SRC = path.join(ROOT, "worker-v2-MCFITUR-30.js");
const TMP_OUT = path.join(os.tmpdir(), "mcfitur31-build", "worker-v2-MCFITUR-31.js");
const T3_PATCH_FILE = path.join(__dirname, "t3-client.patch.txt");
const T4_PATCH_FILE = path.join(__dirname, "t4-client.patch.txt");
const T5_PATCH_FILE = path.join(__dirname, "t5-client.patch.txt");
const STAGE = "T2c"; // cumulative: T1 (F2a strict writes) + T2 (F2b partial-failure handling) + F15 + T3 (F2c frontend) + T4 (F1 presence off) + T5 (F4 session lifecycle) + T2b (F19 strict-key cache bypass, server only) + T2c (8b strict critical reads on write paths, server only)

function replaceOnce(text, from, to, label) {
  const n = text.split(from).length - 1;
  if (n !== 1) throw new Error(`[${label}] expected exactly 1 match, found ${n}`);
  return text.replace(from, () => to);
}

// ---------- frontend blob reader (read-only; used by tests) ----------
function findBlob(lines, name) {
  const start = lines.findIndex((l) => new RegExp(`^\\s*(?:(?:var|let|const)\\s+)?${name}\\s*=\\s*\\[\\s*$`).test(l));
  if (start < 0) throw new Error("blob not found: " + name);
  let end = start + 1;
  while (!/^\s*\]\.join\(""\)/.test(lines[end])) end++;
  return { start, end };
}
function readBlob(lines, name) {
  const zlib = require("zlib");
  const { start, end } = findBlob(lines, name);
  const b64 = lines.slice(start + 1, end).map((l) => JSON.parse(l.trim().replace(/,$/, ""))).join("");
  return zlib.gunzipSync(Buffer.from(b64, "base64")).toString("utf8");
}
// Re-pack a blob (gzip level 9 + base64), keeping the original chunk width, indentation and trailing comma.
function writeBlob(lines, name, text) {
  const { start, end } = findBlob(lines, name);
  const first = lines[start + 1], last = lines[end - 1];
  const indent = first.match(/^\s*/)[0];
  const width = JSON.parse(first.trim().replace(/,$/, "")).length;
  const lastComma = /,\s*$/.test(last);
  const b64 = zlib.gzipSync(Buffer.from(text, "utf8"), { level: 9 }).toString("base64");
  const parts = [];
  for (let i = 0; i < b64.length; i += width) parts.push(b64.slice(i, i + width));
  const out = parts.map((p, i) => indent + JSON.stringify(p) + (i < parts.length - 1 || lastComma ? "," : ""));
  lines.splice(start + 1, end - start - 1, ...out);
}

// ---------- T1 strict-write constants ----------
// Exact key rules (approved 6 Dec 2026):
//   prefixes (at least one character after the colon): proj:, projinv:, pjreg:, daftar:, accreq:, aksesreq:, vrep:
//   exact keys: projidx, projtrash, daftaridx, accreqidx, aksesreqidx, vrepidx
// Not strict (examples): proj_roles, proj_tpl, projidx2, project:x, pjread:x, daftar_ip:x, acc_ops, notif:x, ci:x
const STRICT_RE = String.raw`/^(?:(?:proj|projinv|pjreg|daftar|accreq|aksesreq|vrep):.|(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$)/`;
const STRICT_MSG =
  "Data belum tersimpan karena penyimpanan sedang sibuk atau kuota harian penuh. Muat ulang halaman untuk memeriksa apakah perubahan sudah tersimpan sebelum mencoba lagi. Bila terus terjadi, hubungi Koordinator.";
const JOIN_WARN =
  "Keputusan pendaftaran sudah tersimpan, tetapi relawan belum berhasil ditambahkan ke sebagian proyek karena penyimpanan sedang sibuk atau penuh. Tambahkan secara manual lewat menu Tim pada proyek tersebut.";

// ---------- T2 messages ----------
const PARTIAL_MSG =
  "Data sudah tersimpan, tetapi belum tercatat lengkap di daftar karena penyimpanan sedang sibuk atau penuh. Jangan kirim ulang karena bisa membuat data ganda. Muat ulang halaman; bila data belum muncul, hubungi Koordinator.";
const DELETE_PARTIAL_MSG =
  "Proyek sudah ditandai terhapus dan masuk Sampah, tetapi masih tampil di daftar proyek karena penyimpanan sedang sibuk atau penuh. Tekan Hapus sekali lagi setelah beberapa menit (aman diulang).";
const RESTORE_PARTIAL_MSG =
  "Proyek sudah kembali di daftar proyek, tetapi masih bertanda terhapus karena penyimpanan sedang sibuk atau penuh. Tekan Pulihkan sekali lagi setelah beberapa menit (aman diulang).";
const RESTORE_WARN = "Proyek sudah dipulihkan. Catatan lama di Sampah belum terhapus; ini tidak memengaruhi proyek.";
const ACCESS_PARTIAL_MSG =
  "Keputusan sudah tersimpan sebagai Disetujui, tetapi hak akses halaman belum berhasil diterapkan karena penyimpanan sedang sibuk atau penuh. Jangan setujui ulang. Terapkan hak akses secara manual lewat menu Hak Akses, lalu beri tahu anggota.";

// ---------- T3 messages ----------
const UNKNOWN_MSG =
  "Hasil belum bisa dipastikan karena koneksi terputus atau jawaban server tidak terbaca. Perubahan mungkin sudah tersimpan. Jangan kirim ulang dulu: muat ulang halaman dan periksa datanya, baru coba lagi bila memang belum ada.";
const SHARE_FAIL_MSG =
  "Catatan belum tersimpan karena penyimpanan sedang sibuk atau kuota harian penuh. Salin catatan Anda di bawah. Sebelum mengirim lagi, buka kembali tugas ini dan periksa bagian “Catatan dari link berbagi” agar tidak terkirim dua kali.";

function patchServer(w) {
  // T1-a: U() — critical keys propagate a 503 instead of being swallowed; every failure marks the isolate's
  // "KV writes failing" timestamp; the log line shows only the key prefix (no e-mail addresses from notif:/push: keys).
  w = replaceOnce(
    w,
    `async function U(a, e, i, t) {
  if (a.MC_KV)
    try {
      await a.MC_KV.put(e, JSON.stringify(i), t ? { expirationTtl: t } : void 0);
    } catch (n) {
      console.log("KV put gagal:", e, String((n && n.message) || n).slice(0, 120));
    }
}`,
    `async function U(a, e, i, t) {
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
  mc31StrictKeyRe = ${STRICT_RE},
  mc31StrictMsg = ${JSON.stringify(STRICT_MSG)};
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
function mc31Soft(x) {
  if (!x || !x.kvFail) throw x;
  console.log("KV non-critical write skipped:", x.kvKey);
}`,
    "T1 U strict",
  );

  // T1-b: Va() (shared "errors" log key) is skipped while KV writes are failing in this isolate,
  // so a failed write never triggers another write attempt. Its own failure also marks the isolate.
  w = replaceOnce(
    w,
    `async function Va(a, e, i) {
  if (a.MC_KV)
    try {
      let t = JSON.parse((await a.MC_KV.get("errors")) || "[]");
      (t.unshift({ at: zt(), path: String(e).slice(0, 120), msg: String(i).slice(0, 300) }),
        await a.MC_KV.put("errors", JSON.stringify(t.slice(0, 20)), { expirationTtl: 30 * 86400 }));
    } catch {}
}`,
    `async function Va(a, e, i) {
  if (Date.now() - mc31KvFailAt < 6e4) return void console.log("errors log skipped (KV writes failing):", String(e).slice(0, 80));
  if (a.MC_KV)
    try {
      let t = JSON.parse((await a.MC_KV.get("errors")) || "[]");
      (t.unshift({ at: zt(), path: String(e).slice(0, 120), msg: String(i).slice(0, 300) }),
        await a.MC_KV.put("errors", JSON.stringify(t.slice(0, 20)), { expirationTtl: 30 * 86400 }));
    } catch {
      mc31KvFailAt = Date.now();
    }
}`,
    "T1 Va guard",
  );

  // T1-c: top-level fetch error handler — a strict KV failure is logged without a stack trace and is not
  // written to the "errors" key. Status (503) and the {error} body follow the existing contract.
  w = replaceOnce(
    w,
    `          n >= 500 && (console.error(t), i?.waitUntil?.(Va(e, new URL(a.url).pathname, s))),`,
    `          n >= 500 &&
            (t && t.kvFail
              ? console.error("MCFITUR-31 KV strict write failed:", t.kvKey, new URL(a.url).pathname)
              : (console.error(t), i?.waitUntil?.(Va(e, new URL(a.url).pathname, s)))),`,
    "T1 fetch handler",
  );

  // T1-d: two accreq writes are non-critical metadata and keep the old non-blocking behaviour:
  // the view counter on GET .../detail (the account details are still shown) and the "popup seen" marker.
  w = replaceOnce(
    w,
    `        await U(e, "accreq:" + P.id, P, 400 * 86400),
        new Response(`,
    `        await U(e, "accreq:" + P.id, P, 400 * 86400).catch(mc31Soft),
        new Response(`,
    "T1 accreq view counter soft",
  );
  w = replaceOnce(
    w,
    `((P.popupSeen = new Date().toISOString()), await U(e, "accreq:" + P.id, P, 400 * 86400)),`,
    `((P.popupSeen = new Date().toISOString()), await U(e, "accreq:" + P.id, P, 400 * 86400).catch(mc31Soft)),`,
    "T1 accreq popupSeen soft",
  );

  // T1-e: approving a registration (daftar) adds the volunteer to the chosen projects. That step used to swallow
  // every error; failed project writes are now collected and reported as a warning (the decision itself is saved
  // first and stays saved — no compensation, no retry).
  w = replaceOnce(
    w,
    `async function mc23JoinProj(e, c, ok) {
  if (!ok || c.as !== "relawan" || !Array.isArray(c.programs)) return;
  for (let pg of c.programs) {`,
    `async function mc23JoinProj(e, c, ok) {
  let failed = [];
  if (!ok || c.as !== "relawan" || !Array.isArray(c.programs)) return { failed };
  for (let pg of c.programs) {`,
    "T1 mc23JoinProj head",
  );
  w = replaceOnce(
    w,
    `      await U(e, "proj:" + p.id, p);
    } catch {}
  }
}`,
    `      await U(e, "proj:" + p.id, p);
    } catch (x) {
      x && x.kvFail && failed.push(String(pg.id || "").slice(0, 40));
    }
  }
  return { failed };
}`,
    "T1 mc23JoinProj tail",
  );
  w = replaceOnce(
    w,
    `        await U(e, "daftar:" + c.id, c),
        await mc23JoinProj(e, c, g.approve).catch(() => {}),
        await mc19AutoMail(e, "daftar", c, e.__origin).catch(() => {}),
        m({ ok: !0, item: c })`,
    `        await U(e, "daftar:" + c.id, c),
        mc31JoinFails.set(c, await mc23JoinProj(e, c, g.approve).catch(() => null)),
        await mc19AutoMail(e, "daftar", c, e.__origin).catch(() => {}),
        m(mc31JoinResult(c))`,
    "T1 daftar decide",
  );
  w = replaceOnce(
    w,
    `async function mc23JoinProj(e, c, ok) {`,
    `var mc31JoinFails = new WeakMap();
function mc31JoinResult(c) {
  let jf = mc31JoinFails.get(c);
  mc31JoinFails.delete(c);
  return jf && jf.failed && jf.failed.length
    ? { ok: !0, item: c, warnings: [${JSON.stringify(JOIN_WARN)}], joinFailed: jf.failed }
    : { ok: !0, item: c };
}
async function mc23JoinProj(e, c, ok) {`,
    "T1 mc31JoinResult helper",
  );
  return w;
}

// =====================================================================
// T2 (F2b) — partial-failure handling. Applied on top of patchServer (T1).
// Principles: no compensating deletes, no new retries, no new KV writes on the success path,
// primary records are never deleted or rewritten to "undo" a step.
function patchServerT2(w) {
  // T2-a: helpers. mc31Partial() turns a strict failure of a SECONDARY write (index, cleanup) that happens after the
  // primary record was saved into a 503 marked partial:true, so it is never confused with "nothing was saved".
  // ref = record key (random id, no personal data); it goes to the console log only, never to the response.
  w = replaceOnce(
    w,
    `function mc31Soft(x) {`,
    `var mc31PartialMsg = ${JSON.stringify(PARTIAL_MSG)},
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
  let y = new Error(${JSON.stringify(ACCESS_PARTIAL_MSG)});
  return ((y.status = 503), (y.kvFail = !0), (y.partial = !0), (y.kvKey = "access_cfg"), y);
}
function mc31SeenFail(x) {
  mc31KvFailAt = Date.now();
  console.log("KV put gagal (non-critical):", "seen:…", String((x && x.message) || x).slice(0, 80));
}
function mc31Soft(x) {`,
    "T2 helpers",
  );

  // T2-b: global handler — partial failures get an additive partial:true field; the log carries the record key.
  w = replaceOnce(
    w,
    `console.error("MCFITUR-31 KV strict write failed:", t.kvKey, new URL(a.url).pathname)`,
    `console.error("MCFITUR-31 KV strict write failed:", t.kvKey, new URL(a.url).pathname, t.partial ? "PARTIAL " + (t.ref || "") : "")`,
    "T2 handler log",
  );
  w = replaceOnce(
    w,
    `            ? V({ error: s }, n === 401 ? 401 : n)`,
    `            ? V(t && t.partial ? { error: s, partial: !0 } : { error: s }, n === 401 ? 401 : n)`,
    "T2 handler partial field",
  );

  // T2-c: record -> index operations. The record is kept; a failed index write is reported as partial.
  w = replaceOnce(
    w,
    `      await U(e, "projidx", [...(await M(e, "projidx", [])), _.id]),`,
    `      await U(e, "projidx", [...(await M(e, "projidx", [])), _.id]).catch(mc31Partial("proj:" + _.id)),`,
    "T2 create project index",
  );
  w = replaceOnce(
    w,
    `    await U(e, "daftaridx", [...(await M(e, "daftaridx", [])), b.id].slice(-500)),`,
    `    await U(e, "daftaridx", [...(await M(e, "daftaridx", [])), b.id].slice(-500)).catch(mc31Partial("daftar:" + b.id)),`,
    "T2 daftar index",
  );
  w = replaceOnce(
    w,
    `await U(e, "vrepidx", [...(await M(e, "vrepidx", [])), K.id].slice(-500), 400 * 86400));`,
    `await U(e, "vrepidx", [...(await M(e, "vrepidx", [])), K.id].slice(-500), 400 * 86400).catch(mc31Partial("vrep:" + K.id)));`,
    "T2 vrep index",
  );
  w = replaceOnce(
    w,
    `await U(e, "accreqidx", [...(await M(e, "accreqidx", [])), C.id].slice(-500), 400 * 86400));`,
    `await U(e, "accreqidx", [...(await M(e, "accreqidx", [])), C.id].slice(-500), 400 * 86400).catch(mc31Partial("accreq:" + C.id)));`,
    "T2 accreq index",
  );
  w = replaceOnce(
    w,
    `await U(e, "aksesreqidx", [...(await M(e, "aksesreqidx", [])), j.id].slice(-400)));`,
    `await U(e, "aksesreqidx", [...(await M(e, "aksesreqidx", [])), j.id].slice(-400)).catch(mc31Partial("aksesreq:" + j.id)));`,
    "T2 aksesreq index",
  );

  // T2-d: project delete / restore. Order chosen so that after a failure at ANY step the project is still reachable
  // from at least one list (main list = projidx; trash list = projtrash + deletedAt). Same reads/writes as v30.
  //   delete : projtrash add -> proj.deletedAt -> projidx remove
  //   restore: projidx add  -> proj clear     -> projtrash remove (cleanup only; failure = warning)
  w = replaceOnce(
    w,
    `    if (l === "delete" && f === "POST") {
      (Hi(K, t, c) || d("Hanya pembuat proyek / Koordinator yang bisa menghapus"),
        (K.deletedAt = Zt()),
        (K.deletedBy = t.name),
        await D(),
        await U(
          e,
          "projidx",
          (await M(e, "projidx", [])).filter((p) => p !== K.id),
        ));
      let P = await M(e, "projtrash", []);
      return (P.includes(K.id) || (await U(e, "projtrash", [...P, K.id].slice(-200))), y({ ok: !0 }));
    }
    if (l === "restore" && f === "POST") {
      (Hi(K, t, c) || d("Hanya pembuat proyek / Koordinator"),
        delete K.deletedAt,
        delete K.deletedBy,
        await D());
      let P = await M(e, "projidx", []);
      return (
        P.includes(K.id) || (await U(e, "projidx", [...P, K.id])),
        await U(
          e,
          "projtrash",
          (await M(e, "projtrash", [])).filter((p) => p !== K.id),
        ),
        y({ ok: !0 })
      );
    }`,
    `    if (l === "delete" && f === "POST") {
      Hi(K, t, c) || d("Hanya pembuat proyek / Koordinator yang bisa menghapus");
      let P = await M(e, "projtrash", []);
      P.includes(K.id) || (await U(e, "projtrash", [...P, K.id].slice(-200)));
      ((K.deletedAt = Zt()), (K.deletedBy = t.name), await D());
      await U(
        e,
        "projidx",
        (await M(e, "projidx", [])).filter((p) => p !== K.id),
      ).catch(mc31Partial("proj:" + K.id, ${JSON.stringify(DELETE_PARTIAL_MSG)}));
      return y({ ok: !0 });
    }
    if (l === "restore" && f === "POST") {
      Hi(K, t, c) || d("Hanya pembuat proyek / Koordinator");
      let P = await M(e, "projidx", []);
      P.includes(K.id) || (await U(e, "projidx", [...P, K.id]));
      (delete K.deletedAt, delete K.deletedBy);
      await D().catch(mc31Partial("proj:" + K.id, ${JSON.stringify(RESTORE_PARTIAL_MSG)}));
      let mc31W = await U(
        e,
        "projtrash",
        (await M(e, "projtrash", [])).filter((p) => p !== K.id),
      ).then(
        () => null,
        (x) => (mc31Soft(x), ${JSON.stringify(RESTORE_WARN)}),
      );
      return y(mc31W ? { ok: !0, warnings: [mc31W] } : { ok: !0 });
    }`,
    "T2 project delete/restore",
  );

  // T2-e: invitation reset. The project record is authoritative (both validation paths require
  // proj.invite.token === token). New order: put projinv:new -> put proj -> delete projinv:old.
  // A failed delete leaves an orphan key that no longer validates; it is logged, not reported as an error.
  w = replaceOnce(
    w,
    `      v.token && (await e.MC_KV?.delete("projinv:" + v.token));`,
    `      v.token && mc31InvOld.set(c, v.token);`,
    "T2 invite defer old-token delete",
  );
  w = replaceOnce(
    w,
    `    await U(e, "projinv:" + v.token, c.id);
    await b();
    return r.json({ ok: !0, invite: v });`,
    `    await U(e, "projinv:" + v.token, c.id);
    await b();
    await mc31InvDrop(e, c, v.token);
    return r.json({ ok: !0, invite: v });`,
    "T2 invite drop old token last",
  );

  // T2-f: account request decision (accreq): notifications are queued and sent only after the decision is saved.
  w = replaceOnce(
    w,
    `      P || g("Request tidak ditemukan");
      let p = w;`,
    `      P || g("Request tidak ditemukan");
      let p = w,
        mc31N = [],
        Q = (...x) => (mc31N.push(x), Promise.resolve());`,
    "T2 accreq decision queue notifications",
  );
  w = replaceOnce(
    w,
    `        await U(e, "accreq:" + P.id, P, 400 * 86400),
        y({ ok: !0, item: { ...P, status: D(P) } })`,
    `        await U(e, "accreq:" + P.id, P, 400 * 86400),
        await mc31Flush(mc31N),
        y({ ok: !0, item: { ...P, status: D(P) } })`,
    "T2 accreq decision flush after save",
  );

  // T2-g: page-access decision (aksesreq). Fail closed: the decision record is saved BEFORE access_cfg grants access,
  // so a partial failure can never leave access granted while the request looks undecided (and is later rejected).
  w = replaceOnce(
    w,
    `    if (b) {
      let h = JSON.parse((await e.MC_KV.get("access_cfg")) || "{}");
      h.user = h.user || {};
      let j = oe(c.email),
        v = h.user[j] || { show: [], hide: [] };
      ((v.show = [...new Set([...(v.show || []), c.key])]),
        (v.hide = (v.hide || []).filter((E) => E !== c.key)),
        (v.exp = { ...(v.exp || {}) }),
        k ? (v.exp[c.key] = k) : delete v.exp[c.key],
        (v.by = t.name),
        (v.at = Zt()),
        (h.user[j] = v),
        await e.MC_KV.put("access_cfg", JSON.stringify(h)));
    }
    return (
      Object.assign(c, {
        status: b ? "Disetujui" : "Ditolak",
        reason: f,
        until: b ? k : c.until,
        decidedBy: t.name,
        decidedAt: Zt(),
      }),
      await U(e, "aksesreq:" + c.id, c),`,
    `    Object.assign(c, {
      status: b ? "Disetujui" : "Ditolak",
      reason: f,
      until: b ? k : c.until,
      decidedBy: t.name,
      decidedAt: Zt(),
    });
    await U(e, "aksesreq:" + c.id, c);
    if (b)
      try {
        let h = JSON.parse((await e.MC_KV.get("access_cfg")) || "{}");
        h.user = h.user || {};
        let j = oe(c.email),
          v = h.user[j] || { show: [], hide: [] };
        ((v.show = [...new Set([...(v.show || []), c.key])]),
          (v.hide = (v.hide || []).filter((E) => E !== c.key)),
          (v.exp = { ...(v.exp || {}) }),
          k ? (v.exp[c.key] = k) : delete v.exp[c.key],
          (v.by = t.name),
          (v.at = Zt()),
          (h.user[j] = v),
          await e.MC_KV.put("access_cfg", JSON.stringify(h)));
      } catch (x) {
        throw mc31AccessPartial(x);
      }
    return (`,
    "T2 aksesreq decision fail-closed order",
  );

  // F15 (conditionally approved): the "last seen" metadata write in /api/me must not break /api/me.
  w = replaceOnce(
    w,
    `(await e.MC_KV.put("seen:" + f.email, new Date().toISOString(), { expirationTtl: 400 * 86400 })),`,
    `(await e.MC_KV.put("seen:" + f.email, new Date().toISOString(), { expirationTtl: 400 * 86400 }).catch(mc31SeenFail)),`,
    "F15 seen write isolated",
  );
  return w;
}

// =====================================================================
// T3 (F2c) — server-rendered /s/<id> page: presentation only (no persistence change).
// A failed note write already returned 503 (T1); it now renders a readable HTML page that keeps a copy of the
// visitor's text instead of plain text, and the form blocks a double submit. Still 503, still no ?ok=1 redirect.
function patchServerT3(w) {
  w = replaceOnce(
    w,
    `        c &&
          ((c.shareNotes = [...(c.shareNotes || []), { name: w, text: y, at: d }].slice(-50)),
          await U(e, "proj:" + g.id, g));`,
    `        if (c) {
          c.shareNotes = [...(c.shareNotes || []), { name: w, text: y, at: d }].slice(-50);
          try {
            await U(e, "proj:" + g.id, g);
          } catch (x) {
            if (!x || !x.kvFail) throw x;
            console.error("MCFITUR-31 KV strict write failed:", x.kvKey, "/s/");
            return s(dt("Catatan belum tersimpan", mc31ShareFail(n, y)), 503);
          }
        }`,
    "T3 /s/ note failure page",
  );
  w = replaceOnce(
    w,
    `async function Ys(a, e, i, t) {`,
    `/* MCFITUR-31 T3: the shared-link note could not be saved — no success redirect; the visitor keeps a copy of the text. */
var mc31ShareMsg = ${JSON.stringify(SHARE_FAIL_MSG)};
function mc31ShareFail(n, y) {
  return '<div class="card"><h1>Catatan belum tersimpan</h1><p>' + Ae(mc31ShareMsg) + '</p><p class="ctx">Catatan Anda (salin bila perlu):</p><textarea readonly rows="4">' + Ae(y) + '</textarea><p><a href="/s/' + Ae(n) + '">\\u2190 Kembali ke tugas</a></p></div>';
}
async function Ys(a, e, i, t) {`,
    "T3 /s/ failure page helper",
  );
  w = replaceOnce(
    w,
    `<form method="post"><input name="name" required minlength="2" placeholder="Nama Anda">`,
    `<form method="post" onsubmit="var b=this.querySelector('button');if(b.disabled)return false;b.disabled=true;b.textContent='Mengirim...'"><input name="name" required minlength="2" placeholder="Nama Anda">`,
    "T3 /s/ form double-submit guard",
  );
  w = replaceOnce(
    w,
    `<button>Kirim ke pengurus</button></form>`,
    `<button>Kirim ke pengurus</button></form><script>addEventListener("pageshow",function(){var b=document.querySelector("form[method=post] button");b&&(b.disabled=false,b.textContent="Kirim ke pengurus")})</script>`,
    "T3 /s/ form re-enable on back navigation",
  );
  return w;
}

// T3 (F2c) — app.js (blob Fn). Patches live in t3-client.patch.txt so the minified source can be quoted verbatim.
function loadClientPatches(file = T3_PATCH_FILE) {
  const txt = fs.readFileSync(file, "utf8").split("\r\n").join("\n");
  const re = /^@@@ (.+)\n<<<<FROM\n([\s\S]*?)\n====TO\n([\s\S]*?)\n>>>>END$/gm;
  const out = [];
  let m;
  while ((m = re.exec(txt))) out.push({ label: m[1].trim(), from: m[2], to: m[3].split("%%UNKNOWN_MSG%%").join(JSON.stringify(UNKNOWN_MSG)) });
  if (!out.length) throw new Error("no client patches found in " + file);
  return out;
}
function patchClientT3(js) {
  for (const p of loadClientPatches()) js = replaceOnce(js, p.from, p.to, p.label);
  return js;
}

// T4 (F1 option A) — online presence temporarily disabled. One flag, MC31_PRESENCE:
//   !1 (default for MCFITUR-31): mc19Online() returns [] before touching KV → zero reads / writes / deletes of
//        "mc19_online"; the existing key is left as it is. The ping keeps every other field and adds presenceOff:true.
//   !0: MCFITUR-30 presence exactly (same key, intervals, 2 min write throttle, 1 h cleanup, 2 day TTL); no presenceOff field.
const PRESENCE_OFF_MSG = "Fitur status online dinonaktifkan sementara.";
function patchServerT4(w, { presence = false } = {}) {
  w = replaceOnce(
    w,
    "async function mc19Online(e, u, route, write) {\n  let now = Date.now(),",
    `/* MCFITUR-31 T4 (F1 option A): online presence ("Sedang online") temporarily disabled to save KV reads/writes.
   Re-enable: change !1 to !0 on the next line (no migration; the existing "mc19_online" key is never touched while disabled). */
var MC31_PRESENCE = ${presence ? "!0" : "!1"};
async function mc19Online(e, u, route, write) {
  if (!MC31_PRESENCE) return [];
  let now = Date.now(),`,
    "T4 presence flag + mc19Online guard",
  );
  w = replaceOnce(
    w,
    "return V({ online, badges, survey: await mc19SDue(e, u, scfg), zoom: { plan, now: zn }, isK, isOp });",
    "return V({ online, badges, survey: await mc19SDue(e, u, scfg), zoom: { plan, now: zn }, isK, isOp, ...(MC31_PRESENCE ? {} : { presenceOff: !0 }) });",
    "T4 ping presenceOff indicator (additive)",
  );
  return w;
}
function patchClientT4(js) {
  for (const p of loadClientPatches(T4_PATCH_FILE)) js = replaceOnce(js, p.from, p.to.split("%%PRESENCE_OFF_MSG%%").join(PRESENCE_OFF_MSG), p.label);
  return js;
}
// T2b (F19, approach "C+R") — critical KV cache safety, server only. Ui() wraps env.MC_KV with an isolate-local
// 30 s read cache, an "identical value → skip the write" optimisation and a "cached as absent → skip the delete"
// optimisation. For the approved T1 strict keys (same matcher: mc31IsStrictKey / STRICT_RE, nothing new) all three
// are bypassed: every get / put / delete goes to KV, and the cache is neither read nor updated for those keys,
// so a failed operation can never leave cache state that looks like success. Errors propagate exactly as before
// (T1 strict 503, T2 partial results). Non-strict keys keep the MCFITUR-30 behaviour byte for byte.
// Not a consistency guarantee: KV stays eventually consistent, read-modify-write stays non-atomic, last-write-wins remains (F3).
function patchServerT2b(w) {
  w = replaceOnce(
    w,
    `          if (t && t !== "text") return a.get(e, i);
          let n = Ea.get(e);`,
    `          if (t && t !== "text") return a.get(e, i);
          if (mc31IsStrictKey(e)) return (Ht.miss++, a.get(e)); /* MCFITUR-31 T2b (F19): no isolate read cache for strict keys */
          let n = Ea.get(e);`,
    "T2b Ui get strict bypass",
  );
  w = replaceOnce(
    w,
    `          if (typeof i != "string") return a.put(e, i, t);
          let n = Ea.get(e);`,
    `          if (typeof i != "string") return a.put(e, i, t);
          if (mc31IsStrictKey(e)) return void (await a.put(e, i, t), Ht.write++); /* T2b (F19): never skip a strict write */
          let n = Ea.get(e);`,
    "T2b Ui put strict bypass",
  );
  w = replaceOnce(
    w,
    `        async delete(e) {
          let i = Ea.get(e);`,
    `        async delete(e) {
          if (mc31IsStrictKey(e)) return void (await a.delete(e)); /* T2b (F19): never skip a strict delete */
          let i = Ea.get(e);`,
    "T2b Ui delete strict bypass",
  );
  return w;
}

// =====================================================================
// T2c (blocker 8b) — critical KV read safety. Server only, applied after T2b.
// M() (unchanged) turns a failed KV get or unparsable JSON into the caller's default ([] / null). On the write paths
// below that default flowed back into KV (an index rewritten with only the new id, an event registration list
// rewritten with one person) or turned a failed read into a silent "success". mc31MS() is an explicit strict read,
// used ONLY at the audited write-path call-sites (see docs/PROGRESS.md, T2c call-site audit):
//   missing key (KV returns null)  -> the caller's default, exactly like M() (legitimate initialisation / "not found")
//   KV get rejects                 -> 503 kvFail (READ_FAIL_MSG)
//   invalid JSON / wrong structure -> 503 kvFail (READ_BAD_MSG); array expected where the default is an array,
//                                     string for projinv:, plain object for the other record keys
// Only keys accepted by the T1 matcher (mc31IsStrictKey) are read strictly; anything else falls back to M().
// kvFail errors are logged by the global handler without Va() (no extra KV writes) and answered as 503 {error}.
// Index reads of the record -> index operations are moved BEFORE the first write, so a failed critical read can only
// happen while nothing has been written (no new partial states, T2 partial:true for failed index WRITES unchanged).
// Read-only lists, public pages, cron jobs and every other M() call-site keep the MCFITUR-30 fallback (non-destructive).
// No retries, no delays, no verification reads, no new KV keys; the number of KV reads on the success path is unchanged.
const READ_FAIL_MSG =
  "Data belum bisa dibaca karena penyimpanan sedang sibuk atau kuota harian penuh. Tidak ada perubahan yang disimpan. Coba lagi beberapa saat lagi; bila terus terjadi, hubungi Koordinator.";
const READ_BAD_MSG =
  "Data tersimpan dalam format yang tidak dikenali, jadi perubahan dibatalkan agar data lama tidak tertimpa. Tidak ada perubahan yang disimpan. Hubungi Koordinator.";
function patchServerT2c(w) {
  // T2c-a: the strict read helper, placed right after M().
  w = replaceOnce(
    w,
    `async function M(a, e, i) {
  if (!a.MC_KV) return i;
  try {
    let t = await a.MC_KV.get(e);
    return t ? JSON.parse(t) : i;
  } catch {
    return i;
  }
}`,
    `async function M(a, e, i) {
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
var mc31ReadFailMsg = ${JSON.stringify(READ_FAIL_MSG)},
  mc31ReadBadMsg = ${JSON.stringify(READ_BAD_MSG)};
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
}`,
    "T2c strict read helper",
  );

  // T2c-b: record -> index operations. The index is read (strictly) before the record is written.
  w = replaceOnce(
    w,
    `      (await U(e, "accreq:" + C.id, C, 400 * 86400),
        await U(e, "accreqidx", [...(await M(e, "accreqidx", [])), C.id].slice(-500), 400 * 86400).catch(mc31Partial("accreq:" + C.id)));`,
    `      let mc31Ix = await mc31MS(e, "accreqidx", []);
      (await U(e, "accreq:" + C.id, C, 400 * 86400),
        await U(e, "accreqidx", [...mc31Ix, C.id].slice(-500), 400 * 86400).catch(mc31Partial("accreq:" + C.id)));`,
    "T2c accreq index read first",
  );
  w = replaceOnce(
    w,
    `    return (
      await U(e, "proj:" + _.id, _),
      await U(e, "projidx", [...(await M(e, "projidx", [])), _.id]).catch(mc31Partial("proj:" + _.id)),`,
    `    let mc31Ix = await mc31MS(e, "projidx", []);
    return (
      await U(e, "proj:" + _.id, _),
      await U(e, "projidx", [...mc31Ix, _.id]).catch(mc31Partial("proj:" + _.id)),`,
    "T2c create project index read first",
  );
  w = replaceOnce(
    w,
    `    (K.done.trim() || g('Isi bagian "yang sudah dikerjakan"'),
      await U(e, "vrep:" + K.id, K, 400 * 86400),
      await U(e, "vrepidx", [...(await M(e, "vrepidx", [])), K.id].slice(-500), 400 * 86400).catch(mc31Partial("vrep:" + K.id)));`,
    `    K.done.trim() || g('Isi bagian "yang sudah dikerjakan"');
    let mc31Ix = await mc31MS(e, "vrepidx", []);
    (await U(e, "vrep:" + K.id, K, 400 * 86400),
      await U(e, "vrepidx", [...mc31Ix, K.id].slice(-500), 400 * 86400).catch(mc31Partial("vrep:" + K.id)));`,
    "T2c vrep index read first",
  );
  w = replaceOnce(
    w,
    `  (await U(e, "daftar:" + b.id, b),
    await U(e, "daftaridx", [...(await M(e, "daftaridx", [])), b.id].slice(-500)).catch(mc31Partial("daftar:" + b.id)),`,
    `  let mc31Ix = await mc31MS(e, "daftaridx", []);
  (await U(e, "daftar:" + b.id, b),
    await U(e, "daftaridx", [...mc31Ix, b.id].slice(-500)).catch(mc31Partial("daftar:" + b.id)),`,
    "T2c daftar index read first",
  );
  w = replaceOnce(
    w,
    `    (await U(e, "aksesreq:" + j.id, j),
      await U(e, "aksesreqidx", [...(await M(e, "aksesreqidx", [])), j.id].slice(-400)).catch(mc31Partial("aksesreq:" + j.id)));`,
    `    let mc31Ix = await mc31MS(e, "aksesreqidx", []);
    (await U(e, "aksesreq:" + j.id, j),
      await U(e, "aksesreqidx", [...mc31Ix, j.id].slice(-400)).catch(mc31Partial("aksesreq:" + j.id)));`,
    "T2c aksesreq index read first",
  );
  // the public registration duplicate check reads the same index first (strict index; record reads keep M())
  w = replaceOnce(
    w,
    `(await Promise.all((await M(e, "daftaridx", [])).slice(-300).map((f) => M(e, "daftar:" + f, null))))`,
    `(await Promise.all((await mc31MS(e, "daftaridx", [])).slice(-300).map((f) => M(e, "daftar:" + f, null))))`,
    "T2c daftar duplicate check index",
  );

  // T2c-c: project delete / restore — both index lists are read (strictly) before the first write. Write order (T2) unchanged.
  w = replaceOnce(
    w,
    `      let P = await M(e, "projtrash", []);
      P.includes(K.id) || (await U(e, "projtrash", [...P, K.id].slice(-200)));
      ((K.deletedAt = Zt()), (K.deletedBy = t.name), await D());
      await U(
        e,
        "projidx",
        (await M(e, "projidx", [])).filter((p) => p !== K.id),
      )`,
    `      let P = await mc31MS(e, "projtrash", []),
        mc31Ix = await mc31MS(e, "projidx", []);
      P.includes(K.id) || (await U(e, "projtrash", [...P, K.id].slice(-200)));
      ((K.deletedAt = Zt()), (K.deletedBy = t.name), await D());
      await U(
        e,
        "projidx",
        mc31Ix.filter((p) => p !== K.id),
      )`,
    "T2c project delete reads first",
  );
  w = replaceOnce(
    w,
    `      let P = await M(e, "projidx", []);
      P.includes(K.id) || (await U(e, "projidx", [...P, K.id]));`,
    `      let P = await mc31MS(e, "projidx", []),
        mc31Tr = await mc31MS(e, "projtrash", []);
      P.includes(K.id) || (await U(e, "projidx", [...P, K.id]));`,
    "T2c project restore reads first",
  );
  w = replaceOnce(
    w,
    `        (await M(e, "projtrash", [])).filter((p) => p !== K.id),
      ).then(`,
    `        mc31Tr.filter((p) => p !== K.id),
      ).then(`,
    "T2c project restore trash cleanup uses the early read",
  );

  // T2c-d: record reads whose value is written back (read-modify-write of a strict record). Missing record keeps the
  // existing "not found" answer; a failed / corrupt read is a 503 instead of a misleading "not found".
  const rec = [
    [`let P = await M(e, "accreq:" + l, null);
      P || g("Request tidak ditemukan");`, `let P = await mc31MS(e, "accreq:" + l, null);
      P || g("Request tidak ditemukan");`, "accreq decision"],
    [`let item = await mc19Item(e, kind, p2);`, `let item = await mc31MS(e, (kind === "daftar" ? "daftar:" : "aksesreq:") + p2, null);`, "mc19 confirmation item"],
    [`let pid = /^[a-z0-9]{6,40}$/i.test(w) ? await M(e, "projinv:" + w, null) : null,
      c = pid ? await M(e, "proj:" + pid, null) : null;`, `let pid = /^[a-z0-9]{6,40}$/i.test(w) ? await mc31MS(e, "projinv:" + w, null) : null,
      c = pid ? await mc31MS(e, "proj:" + pid, null) : null;`, "join via invitation"],
    [`let K = await M(e, "proj:" + w, null);`, `let K = await mc31MS(e, "proj:" + w, null);`, "volunteer project flag"],
    [`let K = await M(e, "vrep:" + w, null);`, `let K = await mc31MS(e, "vrep:" + w, null);`, "volunteer report feedback"],
    [`let p = await M(e, "proj:" + pg.id, null);`, `let p = await mc31MS(e, "proj:" + pg.id, null);`, "registration approval joins project (per item, reported as joinFailed)"],
    [`let c = await M(e, "daftar:" + o, null);`, `let c = await mc31MS(e, "daftar:" + o, null);`, "registration decision"],
    [`let K = await M(e, "proj:" + m, null);`, `let K = await mc31MS(e, "proj:" + m, null);`, "project web routes (edit / delete / restore)"],
    [`let c = await M(e, "aksesreq:" + u, null);`, `let c = await mc31MS(e, "aksesreq:" + u, null);`, "page-access decision"],
  ];
  for (const [from, to, label] of rec) w = replaceOnce(w, from, to, "T2c strict record read: " + label);

  // T2c-e: event registrations (pjreg:<pid>) are read-modify-written as one list. Strict on the write paths
  // (panel acara/peserta, check-in, public registration / check-in); the public HTML page keeps the old fallback.
  w = replaceOnce(
    w,
    `async function mcXRegs(e, id) {
  return (await M(e, "pjreg:" + id, [])) || [];
}`,
    `async function mcXRegs(e, id, strict) {
  return (await (strict ? mc31MS : M)(e, "pjreg:" + id, [])) || [];
}`,
    "T2c mcXRegs strict option",
  );
  w = replaceOnce(w, `await mcXRegs(e, c.id);`, `await mcXRegs(e, c.id, 1);`, "T2c pjreg panel");
  w = replaceOnce(w, `await mcXRegs(e, c.id), rg = mcXFind(regs, body.q`, `await mcXRegs(e, c.id, 1), rg = mcXFind(regs, body.q`, "T2c pjreg check-in");
  w = replaceOnce(w, `await mcXRegs(e, c.id), str = (v, n)`, `await mcXRegs(e, c.id, 1), str = (v, n)`, "T2c pjreg public api");

  // T2c-f: public share note (/s/<id>) — a failed project read used to drop the note and still redirect to "?ok=1"
  // and notify the task owner. Now it shows the existing T3 "Catatan belum tersimpan" page (HTML 503).
  w = replaceOnce(
    w,
    `        let g = await M(e, "proj:" + u.pid, null),
          c = g?.tasks?.find((b) => b.id === u.id);`,
    `        let g;
        try {
          g = await mc31MS(e, "proj:" + u.pid, null);
        } catch (x) {
          if (!x || !x.kvFail) throw x;
          console.error("MCFITUR-31 KV strict read failed:", x.kvKey, "/s/");
          return s(dt("Catatan belum tersimpan", mc31ShareFail(n, y)), 503);
        }
        let c = g?.tasks?.find((b) => b.id === u.id);`,
    "T2c share note strict project read",
  );
  return w;
}
// T5 (F4) — session & polling lifecycle safety (frontend only; see t5-client.patch.txt for the design notes).
function patchClientT5(js) {
  for (const p of loadClientPatches(T5_PATCH_FILE)) js = replaceOnce(js, p.from, p.to, p.label);
  return js;
}
// app.js of the active build = MCFITUR-30 app.js + T3 + T4 + T5 client patches, in that order
function patchClient(js) {
  return patchClientT5(patchClientT4(patchClientT3(js)));
}

function build(src = SRC, out = TMP_OUT, opts = {}) {
  const text = fs.readFileSync(src, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  let w = eol === "\n" ? text : text.split("\r\n").join("\n");
  w = patchServer(w);
  w = patchServerT2(w);
  w = patchServerT3(w);
  w = patchServerT4(w, opts);
  // build variants (all deterministic):
  //   { noT2b: true } -> T5 baseline (no T2b, no T2c)                      — tests / measurements / local rollback
  //   { noT2c: true } -> T5 + T2b without T2c (blocked for release)        — offline diagnostics only
  //   default         -> T5 + T2b + T2c (MCFITUR-31 release candidate, T7B header)
  if (!opts.noT2b) w = patchServerT2b(w);
  if (!opts.noT2b && !opts.noT2c) w = patchServerT2c(w);
  const stage = opts.noT2b ? "T5" : opts.noT2c ? "T2b" : STAGE;
  const lines = w.split("\n");
  writeBlob(lines, "Fn", patchClient(readBlob(lines, "Fn")));
  w = lines.join("\n");
  // T7B (approved): only the default build (stage T2c) carries the release-candidate label. Diagnostic variants keep the
  // old intermediate label byte-for-byte so their accepted checksums (T5 52c357dc…, T2b b68a05af…) stay unchanged.
  const label = stage === STAGE ? "MCFITUR-31 — Release Candidate / Ready for Manual Testing (not production-ready)" : `MCFITUR-31 ${stage} intermediate build — NOT a release candidate`;
  w = `/* ${label}. Base: worker-v2-MCFITUR-30.js + F2a strict KV writes + F2b partial-failure handling + F15 + F2c frontend error handling + F1 presence disabled (MC31_PRESENCE) + F4 session lifecycle${opts.noT2b ? "" : " + F19 strict-key KV cache bypass"}${opts.noT2b || opts.noT2c ? "" : " + 8b strict critical KV reads on write paths"}. */\n` + w;
  const outText = eol === "\n" ? w : w.split("\n").join(eol);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, outText);
  return { out, stage, bytes: Buffer.byteLength(outText), sha256: crypto.createHash("sha256").update(outText).digest("hex") };
}

module.exports = {
  build, patchServer, patchServerT2, patchServerT3, patchServerT4, patchServerT2b, patchServerT2c, patchClientT3, patchClientT4, patchClientT5, patchClient, loadClientPatches, readBlob, writeBlob, replaceOnce, SRC, TMP_OUT, STAGE,
  STRICT_MSG, JOIN_WARN, PARTIAL_MSG, DELETE_PARTIAL_MSG, RESTORE_PARTIAL_MSG, RESTORE_WARN, ACCESS_PARTIAL_MSG,
  UNKNOWN_MSG, SHARE_FAIL_MSG, PRESENCE_OFF_MSG, READ_FAIL_MSG, READ_BAD_MSG,
};
if (require.main === module) {
  // node alat-uji/mcfitur31/build.js [outFile] [--presence-on]
  const outArg = process.argv.slice(2).find((a) => !a.startsWith("--"));
  console.log(JSON.stringify(build(SRC, outArg ? path.resolve(outArg) : TMP_OUT, { presence: process.argv.includes("--presence-on") }), null, 1));
}
