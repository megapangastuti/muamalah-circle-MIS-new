# MCFITUR-59 (PR #83) — persetujuan untuk kandidat FINAL

Status (16 Des 2026): **persetujuan pemilik diterapkan dan verifikasi lokal penuh lulus** (`verify-all` run `2026-12-16T105832061Z-18984`: 15 PASS, P1 NOT APPLICABLE; unit test 16/16; 19/19 feature suite; bukti esbuild lokal Windows `local-c976fcdbf6a4fc94877a89b2a0af7e9b`). Rincian bukti ada di [Batch D](BATCH-D-FINAL-APPROVAL.md). CI hosted (termasuk AP-C Linux/Windows/compare) belum dijalankan. Freeze pengembangan diminta pemilik; pengakuan kontributor dan konfirmasi D5 belum tercatat. Push, rilis, dan deployment **belum diotorisasi** (HOLD).

| AP | Keputusan pemilik | Referensi pemilik | Diterapkan di |
|---|---|---|---|
| AP-A | Disetujui | `MCFITUR-59-AP-A-OWNER-APPROVAL-2026-12-16` | `alat-uji/mcfitur34/historical-only.json` (deklarasi HC02 saja) |
| AP-B | Disetujui | `MCFITUR-59-AP-B-OWNER-APPROVAL-2026-12-16` | `alat-uji/rec01/proposal-d-callsites.json` (entri 48–52, `candidateFn`, `note`) |
| AP-C | Pembaruan pin diotorisasi; **verifikasi hosted tertunda** | `MCFITUR-59-AP-C-PIN-AUTHORIZATION-2026-12-16` | `scripts/experiments/esbuild/evidence.mjs` (`EXPECTED`) |
| AP-D | Disetujui sebelumnya, tidak berubah | — | 19 suite di `scripts/run-feature-suites.mjs` |
| AP-E1 | Disetujui | `MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16` | komentar `alat-uji/mcfitur58/test-kalender-konten.mjs:397` |
| AP-E2 | Disetujui | `MCFITUR-59-AP-E2-OWNER-APPROVAL-2026-12-16` | komentar `alat-uji/mcfitur34/active-equivalents.mjs:224` |

- Batch D (16 Des 2026): paket persetujuan final gabungan, keputusan pemilik yang masih diperlukan, perintah verifikasi manual, dan blocker rilis ada di [BATCH-D-FINAL-APPROVAL.md](BATCH-D-FINAL-APPROVAL.md). Review teknis terarah AP-E2 memberi verdict **APPROVE WITH NON-BLOCKING NOTES**. Verdict review teknis bukan persetujuan pemilik.
- Batch B/C memperbarui rancangan validator AP-E2 dan uji mutasinya. Registri final, digest, manifest call site, dan pin eksperimental baru diubah pada penerapan persetujuan Batch D di atas.
- AP-D tetap diterapkan. Pensiun assertion AP-E1 tetap sempit; referensi yang sebelumnya ditulis Claude di komentar tes sudah diganti dengan referensi pemilik.
- Claude tidak menyetujui usulan sendiri; setiap `approval` diisi oleh pemilik / reviewer manusia.
- Versi sebelumnya dari dokumen ini (Fn `26369a9a…`, pin `9c5583d3…`/`1f63a56e…`) **usang**, karena PF-4, endpoint kandidat dan base konkurensi mengubah Fn dan Worker.

## Arsip paket persetujuan R-1

Paket persetujuan R-1 dari `1c789a2` dan `922a01d` telah digantikan oleh usulan untuk kandidat Fn `650ba25d…`. Pemilik menyatakan D5 ditolak, sehingga hapus dan pulihkan konten tetap khusus Koordinator. Konfirmasi keputusan itu dari kontributor lain belum tercatat di repository atau di PR #83 (belum ada komentar atau review per 16 Des 2026), jadi masih menjadi blocker rilis.

Penomoran dalam paket lama terbalik. Pada paket R-1, AP-E1 merujuk ke validator baca KV dan AP-E2 ke assertion MCFITUR-58. Pada paket saat ini, AP-E1 adalah pensiun terbatas assertion lama Repliz, sedangkan AP-E2 adalah perubahan validator baca KV yang masih menunggu persetujuan final.

Keenam berkas berikut dipertahankan tanpa perubahan sebagai arsip. **Usulan dalam arsip ini tidak boleh diterapkan.**

- `AP-A-historical-only.diff`
- `AP-B-callsites.diff`
- `AP-C-esbuild-pins.diff`
- `AP-D-feature-suites.diff`
- `AP-E1-notif-reads-validator.diff`
- `AP-E2-mcfitur58-assertions.diff`

Empat baris konteks patch dengan spasi di ujung dipertahankan byte demi byte sesuai pengecualian arsip yang disetujui pemilik. Cakupannya hanya `AP-C-esbuild-pins.diff:7`, `AP-D-feature-suites.diff:8`, `AP-D-feature-suites.diff:36`, dan `AP-E2-mcfitur58-assertions.diff:15`.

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

**Ditambahkan (entri 48–52, disetujui `MCFITUR-59-AP-B-OWNER-APPROVAL-2026-12-16`):**

| # | Identity | Call | Owner | Jenis |
|---|---|---|---|---|
| 48 | `b3afcc55bd478eaff27b88d4f91541b5161a6ffde9d83d662becaa4f3391fde8` | `T("rows/"+N(e.id),{method:"PATCH",body:{values:u}})`, guard `var sv59=await ` | ke>onsubmit | relokasi dari `12e9cf06…` |
| 49 | `d379475a30804c81ab6ba0aaebc33d94fd88cfba8f143021f5b3ed48e8336eb5` | `T("db/"+N(a.id)+"/rows",{method:"POST",form:d})`, guard `else var sv59=await ` | ke>onsubmit | relokasi dari `dfb83c26…` |
| 50 | `39e69381aabb0d7b662e76be34c08e0ec0ffede9c066f065af33af9ebaf9f210` | `T("upload",{method:"POST",form:fd})` | mc59Docs>onchange | baru |
| 51 | `245167ef36fbc6736c48aa914043497a7268ea1afab1846c1278be55c8d692d8` | `T("konten/kandidat")` | mc59Pick>onclick (label heuristik; dijalankan saat form dirender) | baru (menggantikan `T("members")` `b414b21e…` di kandidat 91da269) |
| 52 | `26cb4de6fbcf303f7c0ab3896de10e6b95c79370dba7aab77c24ba1c0b302fa7` | ``T(`konten/${N(id)}/assign`,{method:"POST",body:{emails:now,base:st.base}})`` | mc59After | baru (body kini membawa `base`; menggantikan `32b7b2b7…`) |

## AP-A — `reviewedAssets.Fn` (DISETUJUI, diterapkan: `MCFITUR-59-AP-A-OWNER-APPROVAL-2026-12-16`)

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

## AP-B — manifest call site (DISETUJUI, diterapkan: `MCFITUR-59-AP-B-OWNER-APPROVAL-2026-12-16`)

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

## AP-C — pin esbuild (`scripts/experiments/esbuild/evidence.mjs`, `EXPECTED`) (pin DIOTORISASI dan diterapkan: `MCFITUR-59-AP-C-PIN-AUTHORIZATION-2026-12-16`; verifikasi hosted Linux/Windows/compare TERTUNDA)

```diff
- production: { sha256: 'b1e8b42c684d1b1c6fc10daaff219f09684f106fc3d85d50a2f8b1c89eb5e976', bytes: 1475921 },
- experimental: { sha256: '2e3a5e2e76ab7dff37d1c99e98a094318d0a424a28767ce23703e49c8cb23791', bytes: 1412429 }
+ production: { sha256: '3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c', bytes: 1478405 },
+ experimental: { sha256: '67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7', bytes: 1413832 }
```

- Identitas calon bundle diukur lokal di Windows dengan Node v24.14.0 dan esbuild 0.28.2. Otorisasi pemilik untuk mengganti pin AP-C tetap tertunda.
- Verifikasi AP-C memerlukan build hosted Linux dan Windows serta tahap compare pada commit yang memuat pin yang diotorisasi. Status CI R-1 merujuk pada kandidat yang sudah digantikan.

## AP-D — suite wajib MCFITUR-59 (DISETUJUI, diterapkan)

- `scripts/run-feature-suites.mjs` menjadi 19 suite.
- Unit test inventory diperbarui.
- Komentar workflow diperbarui.

## AP-E1 — pensiun assertion Repliz (DISETUJUI, diterapkan: `MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16`)

Yang dipensiunkan hanya assertion "Repliz scheduling takes the extra final links" (`alat-uji/mcfitur58/test-kalender-konten.mjs`). Penggantinya menuntut tidak ada jalur penjadwalan Repliz.

Pemeriksaan sisa Repliz:
- di `src/legacy/` tidak ada klien API, rute `/api/repliz`, atau pemakaian `REPLIZ_*`;
- yang tersisa hanya kode fitur K04 di halaman admin, pesan `#/repliz` → `mc23Moved`, dan `repliz: false` di `/api/me` (PF-1).

Assertion keamanan REC-02D tetap persis seperti di development.

Catatan review independen L-3 meminta pemilik mengonfirmasi referensi AP-E1 di komentar tes. Pemilik menyetujui pensiun assertion ini dengan referensi `MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16`, yang menggantikan teks referensi lama buatan Claude. Persetujuan ini tidak mengizinkan D5, penghapusan assertion historis lain, atau perubahan izin hapus/pulihkan.

## AP-E2 — `REMOVED_READ_FNS` (DISETUJUI pemilik: `MCFITUR-59-AP-E2-OWNER-APPROVAL-2026-12-16`; review teknis APPROVE WITH NON-BLOCKING NOTES)

Prototipe handoff mencari deklarasi terdekat dengan regex, menyeimbangkan tanda kurung secara tekstual, dan menghapus seluruh spasi pada argumen. Deklarasi palsu di komentar, tanda kurung di literal, dan perubahan isi string dapat mengaburkan identitas baca. Kunci sama juga dapat muncul berkali-kali pada satu fungsi.

Usulan koreksi memakai pemindai yang sudah dipakai untuk review call site. Pemindai mengenali batas fungsi dan token kode di luar isi komentar dan literal. Inventaris memakai nama fungsi, baris sumber persis, kolom, dan jumlah kemunculan. Kredit satu baca diberikan jika situs `nr` cocok dengan referensi, fungsi itu telah hilang, situs referensi lain dipertahankan, dan tidak ada baca atau penggunaan binding baru yang tidak teratribusi. Deklarasi `nr` yang diformat ulang tetap terdeteksi sebagai fungsi yang masih ada. Ketidaksesuaian hasil scan dan hitungan literal menolak atribusi.

Hitungan literal tetap 32 pada referensi, ditambah satu baca `mc35ReadList` dan satu baca profil Qn, dikurangi satu baca `nr` pada kandidat sehingga totalnya 33. Baca dinamis `mc35ReadList` dan profil Qn tetap tunduk pada pemeriksaan tersendiri. Pengecekan retry, delay, strict keys, dan biaya runtime tetap berlaku. [Validator dan hitungan](../../alat-uji/mcfitur34/active-equivalents.mjs) · [Pemindai](../../alat-uji/rec01/proposal-d-callsites.mjs)

Pendekatan ini konservatif untuk format fragmen Worker yang sekarang. Perubahan format pada baris baca yang sudah direview dapat memicu penolakan. Pemindai memakai heuristik regex JavaScript yang sudah ada dan menginventaris penggunaan binding yang terlihat pada kode. Situs dengan fungsi, baris, dan kolom yang sama dibedakan melalui jumlah kemunculan. Identitas tersebut tidak membuktikan letak blok atau urutan eksekusi di dalam fungsi. Analisis aliran data lintas fungsi, computed property dinamis, dan ekuivalensi program JavaScript berada di luar cakupannya. Pemeriksaan runtime tetap diperlukan.

T3.16 memeriksa kandidat, artefak kanonik, serta kontrol literal/komentar yang tidak menambah baca. Mutan AP-E2 harus ditolak oleh pemeriksaan sumber, dengan alasan spesifik dan tanpa kredit penghapusan. Mutan duplikasi yang hanya terlihat saat runtime tetap harus lolos pemeriksaan sumber dan gagal di runtime. [Kontrol dan uji mutasi](../../scripts/tests/transition.test.mjs)

| Mutan AP-E2 | Alasan yang diwajibkan oleh tes |
|---|---|
| `renamedNrRetained`, `relocatedRemovedRead` | Baca tambahan di `nrRenamed` atau `nrRelocated`. |
| `reformattedNrRetained` | Deklarasi berubah pada fungsi referensi `nr` yang masih ada. |
| `renamedNrPlusUnrelatedRemoval` | Baca `seen:` di `Fo` hilang dan baca baru muncul di `nrRenamed`. |
| `reformattedNrPlusUnrelatedRemoval` | Baca `seen:` di `Fo` hilang dan deklarasi `nr` berubah. |
| `sameCountRewrittenRead` | Baca `seen:` hilang dan ekspresi bersarang muncul sebagai baca baru di `nrRewritten`, walaupun jumlah total tetap. |
| `otherAccessCfgReadRemoved` | Situs `access_cfg` lain di `Fo` hilang dan muncul baca baru di `nrReplacement`. |
| `unattributedReadRemoved` | Baca referensi `seen:` di `Fo` hilang. |
| `duplicateExistingRead`, `whitespaceInKeyChanged` | Duplikasi situs `seen:` ditolak. Perubahan isi string terdeteksi sebagai situs lama yang hilang dan situs baru yang muncul. |
| `commentReadDecoy`, `stringReadDecoy`, `fakeDeclarationInComment` | Hitungan literal melebihi jumlah situs kode, atau baca baru teratribusi ke `nrComment` meski ada deklarasi palsu. |
| `spacedGet`, `optionalGet`, `computedGet` | Baca langsung nonkanonik, baca opsional baru, atau akses properti computed pada binding KV. |
| `aliasedGet`, `destructuredGet`, `readerReadSubstitution` | Penggunaan binding baru yang tidak teratribusi, atau penggantian argumen di situs baca `mc35ReadList`. |

Empat mutan Qn tetap menguji pembacaan ulang ketiga, baca raw kedua, delay/retry, dan akses `.raw` di luar Qn. Perlindungan lain mencakup baca ekstra di luar reader, delay reader, retry yang menambah baca kedua di reader, duplikasi runtime, perubahan strict-key, dan hilangnya delegasi strict-key. [Alasan yang ditegakkan oleh T3.16](../../scripts/tests/transition.test.mjs#L446)

### Bukti pemeriksaan terarah

- Build Worker cocok dengan sumber dan hash kandidat. Kontrol kanonik T3.8 lulus 11/11 equivalent.
- `node scripts/tests/transition.test.mjs` versi final keluar dengan kode 1, dengan 55 lulus dan satu gagal karena T3.6e menunggu AP-B. T3.16 juga lulus dalam pengujian tersendiri dengan validator sumber dan mock runtime yang sama. Sebanyak 29/29 mutan ditolak dengan alasan yang diperiksa, tiga kontrol sumber lulus, dan kandidat lulus 19/19 cek runtime.
- A6 lulus 101 assertion pada 31 skenario (14 exact, 58 budget, dan 29 characterized), tanpa perubahan baseline. A10 lulus 137/137 skenario, 571/571 cek, dan 63/63 assertion sumber daya pada sembilan workload.
- Suite legacy `test` melaporkan 172 lulus, satu gagal, dan sembilan dilewati. HC02 dan AE-ASSET-Fn menunggu AP-A. AE-CLIENT-CALLSITES dan T3.6e menunggu AP-B karena manifest yang disetujui masih terikat ke Fn `862ae3ca…`.
- Bundle Windows berhasil direproduksi dalam memori dengan esbuild 0.28.2 dan hash `67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7`. Pin AP-C tetap menunggu otorisasi pemilik dan verifikasi hosted lintas platform.

### Batas kesimpulan untuk kandidat ini

- Media-only dan `mcAclOk` berlaku di penugasan khusus. Rute generik PATCH, create, dan impor mengikuti REC-02D. Kebijakan global memerlukan keputusan terpisah.
- HTTP 409 melindungi form yang sudah terdeteksi basi. Dua request yang membaca `base` yang sama masih dapat saling menimpa. Tes yang ada menyimpan form secara berurutan.
- `notifyFailed` menghitung kegagalan yang teramati pada riwayat in-app. Push dan email/digest tidak dihitung. Percobaan dengan hasil ambigu tidak diulang.
- Minimisasi data picker khusus tidak mengubah konsumen `/api/members`. Izin unggah per divisi, potensi file yatim, backlog SEC, dan identitas Cloudflare aktif tetap perlu ditinjau sesuai cakupannya. [Rincian MCFITUR-59](../MCFITUR-59-KONTEN-BRIEF-ASSIGN.md)

### Review teknis terarah, keputusan C-1, dan kebijakan validasi (16 Des 2026)

**Verdict review teknis terarah:** **APPROVE WITH NON-BLOCKING NOTES** untuk koreksi AP-E2 di working tree `9c7e070`. Temuan teknis **M-2** (kredit diberikan karena string deklarasi `nr` tidak ada) dinyatakan **selesai secara teknis**. Rename, format ulang, relokasi, penghapusan baca lain, dan pengganti dengan jumlah sama ditolak dengan alasan spesifik, sedangkan kandidat yang sah tetap mendapat kredit tepat satu. Verdict ini adalah hasil review teknis, **bukan** persetujuan final pemilik atas AP-E2.

**C-1 — kebijakan atribusi situs baca yang lebih ketat (diakui pemilik, opsi A, 16 Des 2026).** Pemilik memilih mempertahankan implementasi validator yang sudah direview, tanpa membatasi pemeriksaan atribusi hanya pada kandidat yang mengklaim kredit. Ini kebijakan validasi legacy yang disengaja untuk rilis ini. Pengakuan C-1 **tidak** dengan sendirinya mengizinkan penerapan registri persetujuan final.

- Atribusi situs baca berlaku untuk **semua** artefak kandidat, termasuk kandidat yang tidak mengklaim kredit penghapusan. Inventaris situs (fungsi top-level, baris, kolom, jumlah kemunculan) dibandingkan dengan referensi MCFITUR-31 pada setiap evaluasi AE-NOTIF-READS (A4) dan T3.16 (A9).
- Perubahan format, penggantian nama, relokasi, atau perubahan lain pada identitas situs baca yang dilindungi dapat menggagalkan validasi **walaupun perilaku runtime tetap setara**. Contoh terukur: mengganti nama variabel atau memecah baris pada baris baca `seen:` di `Fo` ditolak, padahal validator berbasis hitungan sebelumnya meloloskannya.
- Perubahan semacam itu memerlukan pembaruan validator atau kebijakan atribusi yang direview secara eksplisit. Tidak ada jalur deklarasi divergensi otomatis untuk situs baca.
- Kebijakan ini tidak dimaksudkan menghalangi modernisasi arsitektur. Strategi validasi yang sadar refactoring perlu dievaluasi terpisah saat perencanaan modernisasi. Batch ini tidak memulai milestone tersebut.

**Keterbatasan analisis statis yang diketahui** (bukan jaminan baru, bukan kerentanan yang diselesaikan, tidak diperbaiki dalam rilis ini):

- **C-2:** akses KV tersembunyi tidak terlihat oleh validator sumber, misalnya ``a[`MC_KV`].get``, `Reflect.get(a, "MC_KV")`, `a["MC" + "_KV"]`, atau baca lewat helper cache `M(a, "access_cfg")`. Saluran ini sudah ada sebelum koreksi: varian yang sama juga lolos di development tanpa kredit, jadi kredit AP-E2 tidak membukanya. Pemeriksaan computed access hanya menangkap `["MC_KV"]` atau `['MC_KV']` dengan literal kutip.
- **C-3:** perpindahan baca di dalam fungsi yang sama dengan teks baris dan kolom identik tidak terdeteksi, karena identitas situs tidak membuktikan letak blok atau urutan eksekusi.

Analisis aliran data, computed property dinamis, dan ekuivalensi program JavaScript tetap di luar cakupan. Pemeriksaan runtime, A6, dan A10 tetap diperlukan. Risiko sisa lain di bagian "Batas kesimpulan" di atas tetap berlaku.

**Persetujuan final AP-E2 (pemilik, `MCFITUR-59-AP-E2-OWNER-APPROVAL-2026-12-16`).** Yang disetujui hanya kebijakan kredit penghapusan untuk baca referensi `nr` / `access_cfg`, dengan kredit maksimal satu baca KV raw. Tidak ada entri `REMOVED_READ_FNS` tambahan. Implementasi validator dan cakupan mutasi tetap persis seperti hasil review Batch B/C; satu-satunya perubahan adalah komentar referensi di `active-equivalents.mjs:224`. Yang tercatat bersama persetujuan ini:
- temuan M-2 selesai secara teknis;
- review teknis terarah: APPROVE WITH NON-BLOCKING NOTES;
- T3.16 menolak 29/29 mutan dengan alasan yang diperiksa, dan tiga kontrol sumber positif lulus;
- jaminan Qn MCFITUR-37A, akuntansi baca raw, cek runtime, dan anggaran sumber daya A6/A10 tetap berlaku;
- pengakuan pemilik atas C-1 (atribusi ketat untuk semua kandidat);
- keterbatasan analisis statis C-2 dan C-3.

Hasil ini berasal dari run Batch B/C dan review terarah. Verifikasi lokal penuh setelah persetujuan diterapkan, serta CI hosted, belum dijalankan.
