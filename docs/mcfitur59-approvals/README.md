# MCFITUR-59 (PR #83) — usulan persetujuan untuk kandidat FINAL

Status: **USULAN — AP-A, AP-B, AP-C dan AP-E2 BELUM DITERAPKAN.**
- Registri, digest, manifest dan pin yang menjadi objek AP-A/B/C/E2 tidak diubah oleh batch ini. Kode validator E2 sudah ada di branch sejak commit `91da269`; batch ini hanya menambah mutan relokasinya.
- AP-D dan AP-E1 sudah disetujui pemilik dan diterapkan.
- Claude tidak menyetujui usulan sendiri; setiap `approval` diisi oleh pemilik / reviewer manusia.
- Versi sebelumnya dari dokumen ini (Fn `26369a9a…`, pin `9c5583d3…`/`1f63a56e…`) **usang**, karena PF-4, endpoint kandidat dan base konkurensi mengubah Fn dan Worker.

## Arsip paket persetujuan R-1

Paket persetujuan R-1 dari `1c789a2` dan `922a01d` telah digantikan oleh usulan untuk kandidat Fn `650ba25d…`. Pemilik mengonfirmasi penolakan D5 bersama kontributor lain. Hapus dan pulihkan konten tetap khusus Koordinator.

Penomoran dalam paket lama terbalik. Pada paket R-1, AP-E1 merujuk ke validator baca KV dan AP-E2 ke assertion MCFITUR-58. Pada paket saat ini, AP-E1 adalah pensiun terbatas assertion lama Repliz, sedangkan AP-E2 adalah perubahan validator baca KV yang masih menunggu persetujuan final.

Keenam berkas berikut dipertahankan tanpa perubahan sebagai arsip. **Usulan dalam arsip ini tidak boleh diterapkan.**

- `AP-A-historical-only.diff`
- `AP-B-callsites.diff`
- `AP-C-esbuild-pins.diff`
- `AP-D-feature-suites.diff`
- `AP-E1-notif-reads-validator.diff`
- `AP-E2-mcfitur58-assertions.diff`

Pin R-1 juga telah digantikan. AP-C menunggu otorisasi pin secara eksplisit dan verifikasi hosted CI Linux dan Windows beserta tahap compare. Mengembalikan pin checkpoint tidak menyelesaikan verifikasi tersebut.

## Kandidat final (working tree, 16 Des 2026, Windows, Node v24.14.0)

| Identitas | Nilai |
|---|---|
| Fn terdekode | `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6`, 1.309.556 byte |
| `dist/worker.js` (produksi) | `3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c`, 1.478.405 byte |
| esbuild eksperimental | `67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7`, 1.413.832 byte |

Perubahan sumber apa pun setelah ini membatalkan ketiga identitas tersebut.

## Diff call site Fn (dari MCFITUR-58 `862ae3ca…` ke final `650ba25d…`)

**Hitungan** (dev → final): setTimeout 67→67, setInterval 15→15, fetch 9→9, T 415→415, addEventListener 92→92, removeEventListener 9→9, clearInterval 30→30, clearTimeout 16→16, requestAnimationFrame 7→7, `visibilitychange` 5→5. **Tidak ada timer, polling, listener, fetch atau retry baru.**

**Dihapus:** semuanya milik referensi MCFITUR-31, jadi tidak ada entri manifest yang dihapus.
- `T("repliz/spec")` `493675e0…` (is)
- `T("repliz/call",…)` `8f36a891…` (is>va)
- `T("repliz/status",{fresh:!0})` `1f832f66…` (_r>onclick)
- `T("rows/"+N(e.id),{method:"PATCH",…})` `12e9cf06…` (ke>onsubmit, guard `await `). Direlokasi.
- `T("db/"+N(a.id)+"/rows",{method:"POST",form:d})` `dfb83c26…` (ke>onsubmit, guard `else await `). Direlokasi.

**Ditambahkan (entri 48–52, belum direview):**

| # | Identity | Call | Owner | Jenis |
|---|---|---|---|---|
| 48 | `b3afcc55bd478eaff27b88d4f91541b5161a6ffde9d83d662becaa4f3391fde8` | `T("rows/"+N(e.id),{method:"PATCH",body:{values:u}})`, guard `var sv59=await ` | ke>onsubmit | relokasi dari `12e9cf06…` |
| 49 | `d379475a30804c81ab6ba0aaebc33d94fd88cfba8f143021f5b3ed48e8336eb5` | `T("db/"+N(a.id)+"/rows",{method:"POST",form:d})`, guard `else var sv59=await ` | ke>onsubmit | relokasi dari `dfb83c26…` |
| 50 | `39e69381aabb0d7b662e76be34c08e0ec0ffede9c066f065af33af9ebaf9f210` | `T("upload",{method:"POST",form:fd})` | mc59Docs>onchange | baru |
| 51 | `245167ef36fbc6736c48aa914043497a7268ea1afab1846c1278be55c8d692d8` | `T("konten/kandidat")` | mc59Pick>onclick (label heuristik; dijalankan saat form dirender) | baru (menggantikan `T("members")` `b414b21e…` di kandidat 91da269) |
| 52 | `26cb4de6fbcf303f7c0ab3896de10e6b95c79370dba7aab77c24ba1c0b302fa7` | ``T(`konten/${N(id)}/assign`,{method:"POST",body:{emails:now,base:st.base}})`` | mc59After | baru (body kini membawa `base`; menggantikan `32b7b2b7…`) |

## AP-A — `reviewedAssets.Fn`

File: `alat-uji/mcfitur34/historical-only.json`, deklarasi suite `test`, pola HC02.

```diff
- "reviewedAssets": { "Fn": "862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd" }
+ "reviewedAssets": { "Fn": "650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6" }
```

- `approval`: tambahkan `; <REFERENSI PERSETUJUAN PEMILIK MCFITUR-59 AP-A> (Fn 650ba25d)`.
- `reason`: tambahkan kalimat MCFITUR-59 yang berisi delta di atas:
  - blok `mc59*`, termasuk PF-4 `k(Z(l.url))` di `mc59DocsHtml`, picker `konten/kandidat`, dan `base` di `mc59After`;
  - hook `mc59Form`, `sv59` + `mc59After`, `mc59Acts`/`mc59Bind`, `mc59Detail`;
  - Template disembunyikan;
  - "Yang baru" v59;
  - modul, menu, label dan Panduan Repliz dihapus; `#/repliz` → `mc23Moved`.
  - Tidak ada perubahan statement lain.

## AP-B — manifest call site

File: `alat-uji/rec01/proposal-d-callsites.json`. Entri persis (lengkap dengan metadata) ada di `AP-B-callsite-proposal.json`.

```diff
- "candidateFn": "862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd",
+ "candidateFn": "650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6",
  "sites": [ …entri 1–47 tidak berubah…,
+   …entri 48–52 dari AP-B-callsite-proposal.json, dengan approval diisi pemilik…
  ]
```

Juga perbarui `note`, yaitu menambahkan keterangan entri 48–52 dan referensi persetujuan.

Bukti (simulasi pada Fn final):
- manifest yang diikat ulang dengan entri 48–52 → `callSiteErrors` = 0;
- 7 mutan semantik T3.6e → semuanya ditolak karena alasan spesifik masing-masing, tanpa BINDING;
- tidak ada ekstraksi yang gagal.

## AP-C — pin esbuild (`scripts/experiments/esbuild/evidence.mjs`, `EXPECTED`)

```diff
- production: { sha256: 'b1e8b42c684d1b1c6fc10daaff219f09684f106fc3d85d50a2f8b1c89eb5e976', bytes: 1475921 },
- experimental: { sha256: '2e3a5e2e76ab7dff37d1c99e98a094318d0a424a28767ce23703e49c8cb23791', bytes: 1412429 }
+ production: { sha256: '3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c', bytes: 1478405 },
+ experimental: { sha256: '67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7', bytes: 1413832 }
```

- Diukur lokal di Windows, Node v24.14.0 (sama dengan pin `node`).
- Bukti yang masih dibutuhkan: workflow `esbuild experimental` hijau di Linux dan Windows (beserta compare) pada commit yang memuat pin ini.

## AP-D — suite wajib MCFITUR-59 (DISETUJUI, diterapkan)

- `scripts/run-feature-suites.mjs` menjadi 19 suite.
- Unit test inventory diperbarui.
- Komentar workflow diperbarui.

## AP-E1 — pensiun assertion Repliz (DISETUJUI, diterapkan)

Yang dipensiunkan hanya assertion "Repliz scheduling takes the extra final links" (`alat-uji/mcfitur58/test-kalender-konten.mjs`). Penggantinya menuntut tidak ada jalur penjadwalan Repliz.

Pemeriksaan sisa Repliz:
- di `src/legacy/` tidak ada klien API, rute `/api/repliz`, atau pemakaian `REPLIZ_*`;
- yang tersisa hanya kode fitur K04 di halaman admin, pesan `#/repliz` → `mc23Moved`, dan `repliz: false` di `/api/me` (PF-1).

Assertion keamanan REC-02D tetap persis seperti di development.

## AP-E2 — `REMOVED_READ_FNS`: paket review independen (BELUM disetujui)

**Status uji:** T3.16 PASS. Ini lulus **di bawah validator usulan**, bukan validator yang sudah disetujui. Bila E2 ditolak, A4 AE-NOTIF-READS dan A9 T3.16 akan gagal pada kandidat ini.

**Diff validator** (sudah di branch sejak `91da269`; file `alat-uji/mcfitur34/active-equivalents.mjs`):

```js
export const REMOVED_READ_FNS = Object.freeze([
  {
    decl: "async function nr(a, e) {",
    line: 'let i = (a.MC_KV && JSON.parse((await a.MC_KV.get("access_cfg")) || "null")) || {},',
    reason: "MCFITUR-59: Repliz removed (nr() was the /api/me Repliz menu flag)",
  },
]);
export function removedReadCredit(artText, refText) { … }   // +1 credit only if all conditions below hold
// in notifReadsSource():
//   const rm = removedReadCredit(artText, refText); info.push(...rm.info); errs.push(...rm.errs);
//   … rawA - inBody - inQn === rawR - rm.credit   (was: === rawR)
//   … rawA !== rawR - rm.credit                    (was: rawA !== rawR)
```

**Mengapa atribusi baca berubah.**
- `notifReadsSource` menuntut jumlah `.MC_KV.get(` raw di artefak = referensi MCFITUR-31 (32) + 1 (`mc35ReadList`) + 1 (Qn MCFITUR-37A).
- `nr()` adalah flag menu Repliz untuk `/api/me`, dan berisi tepat satu baca raw `access_cfg` di referensi.
- MCFITUR-59 menghapus `nr()`, sehingga artefak punya 33 baca, bukan 34. Ini pengurangan baca.
- PF-1 mempertahankan field `repliz` sebagai konstanta tanpa baca KV.

**Mengapa sempit.** Kredit −1 hanya diberikan bila tiga syarat terpenuhi bersamaan:
1. deklarasi persis `async function nr(a, e) {` tidak ada di artefak;
2. badan fungsi itu di referensi memuat baris baca persis tersebut;
3. badan itu memuat tepat satu baca raw.

Bila entri tidak cocok dengan referensi, hasilnya error, bukan kredit. Di luar itu, hitungan tetap harus persis.

**Bukti absen:** `async function nr(` tidak ditemukan di `src/legacy/` (Grep, 16 Des 2026). Info AE pada kandidat final: `approved removal: MCFITUR-59: Repliz removed … (-1 raw KV get); raw KV get 33 (reference 32, in mc35ReadList 1, approved in MCFITUR-37A Qn 1)`.

**Cakupan negatif T3.16** (run 16 Des 2026 pada kandidat final `3c1c5cc8…`): **12/12 mutan ditolak.**

| Skenario | Mutan | Hasil |
|---|---|---|
| Penghapusan sah | (artefak aktif) | diterima |
| Baca lain dihapus (tak teratribusi) | `unattributedReadRemoved` (`seen:`) | ditolak |
| Baca yang dihapus direlokasi / fungsi diganti nama | `relocatedRemovedRead` (**baru, batch ini**) | ditolak |
| Baca raw tambahan tak teratribusi | `extraRawRead` | ditolak |
| Delay / retry di reader | `delayInReader`, `retryInReader` | ditolak |
| Duplikasi baca per penerima (runtime) | `duplicateReadInQ` | ditolak |
| Aturan strict-key / delegasi | `strictRuleChanged`, `noStrictDelegation` | ditolak |
| Qn MCFITUR-37A | 3 mutan Qn + `rawReadOutsideQn` | ditolak |

**Jaminan sumber daya lain tetap ditegakkan:**
- A6 `test-resources.mjs`: 101 assertion (14 exact, 58 budget, 29 characterized), FAIL 0, baseline tidak berubah.
- A10 `test-notif-integrity.mjs`: 137/137 skenario, 571/571 cek.
- T3.8 (semua equivalent pada artefak kanonik) tetap ada di transition test.

**Alternatif bila E2 ditolak:** mempertahankan satu baca `access_cfg` mati di `/api/me`. Tidak dianjurkan, karena menambah 1 baca KV per `/api/me` tanpa manfaat.
