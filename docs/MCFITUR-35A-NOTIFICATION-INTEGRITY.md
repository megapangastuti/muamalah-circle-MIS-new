# MCFITUR-35A — Integritas riwayat notifikasi dan digest

Status teknis: **Ready for Review** (Phase 3 selesai di lokal; belum di-stage/commit; CI hosted belum berjalan; belum dideploy).
Status ini **bukan** "MCFITUR-35A selesai". Notion tidak diubah.

Approval: Phase 2 (implementasi A–E, F1) dan Phase 3 `MCFITUR-35A-PHASE-3-OWNER-APPROVAL` (registry, divergence, integrasi).
Instruksi: `docs/prompts/MCFITUR-35A-NOTIFICATION-HISTORY.md`.

## 1. Ringkasan untuk pemilik (bahasa sederhana)

- **Sebelumnya:** kadang penyimpanan (KV) gagal dibaca, misalnya karena kuota habis. Saat itu riwayat notifikasi 27 relawan bisa terhapus dan diganti satu notifikasi baru. Penyebabnya: kegagalan baca diperlakukan seperti "belum ada riwayat".
- **Sekarang:** bila riwayat gagal dibaca atau isinya rusak, riwayat lama **tidak disentuh**. Notifikasi baru untuk orang itu dilewati, dan server mencatat satu ringkasan tanpa data pribadi, misalnya "27 gagal dibaca".
- Riwayat ringkasan email (digest) dan indeksnya juga dilindungi dengan cara yang sama. Begitu pula pengiriman digest harian oleh cron.
- **Yang belum berubah:**
  - Pengguna belum diberi tahu bila sebagian notifikasi gagal terkirim. Pesan forum tetap tersimpan dan tetap "berhasil" (HTTP 200).
  - Tidak ada pengulangan otomatis (retry).
  - Notifikasi yang gagal ditulis tetap hilang untuk penerima itu.
  - Kebijakan email, frekuensi, dan penerima tidak berubah.

## 2. Perubahan aplikasi (Phase 2, tidak diubah di Phase 3)

| Fragmen | Perubahan |
|---|---|
| `src/legacy/19-legacy-ye-mc31-kv.js` | `mc35ReadList` (baca daftar yang membedakan kunci tidak ada, baca gagal, JSON rusak, dan bentuk salah; satu raw `MC_KV.get`, tanpa retry), `mc35Put` (tulis yang bisa diamati; kunci strict tetap lewat `U()`), `mc35Report` (satu ringkasan agregat tanpa PII) |
| `src/legacy/20-notifications-Q.js` | `Q`: isolasi kegagalan per penerima, tidak ada tulis setelah baca gagal, ringkasan F1 |
| `src/legacy/14-legacy-t.js` | `Xn`: preservasi digest dan `digestidx`; `Qn` (cron): preservasi terbatas (digest yang tidak terbaca tetap disimpan dan tetap ada di indeks) |

Kontrak `M()`, `U()`, aturan strict-key, skema item notifikasi, TTL (60 hari dan 7 hari), status HTTP, dan aset frontend tidak berubah.

## 3. Phase 3 — registry, divergence, integrasi

Identitas artifact sebelum dan sesudah perubahan tooling: `dist/worker.js` sha256 `87629dca3e52c450b80ef7a18f6e4d78b2947a5ef58d966cea8b447ba68cca89`, 1.367.555 byte, 36 fragmen. Perubahan tooling **tidak** mengubah artifact (dibuktikan dengan rebuild).

### 3.1 Divergence historis yang disetujui (hanya tiga)

| ID | Suite | Pattern | Active equivalent |
|---|---|---|---|
| HC21 | test-t4 | `^the two builds differ ONLY in the flag line` | AE-PRESENCE-FLAG |
| HC23 | test-t2c | `^diff T2b → T2c: only the audited read call-sites` | AE-CRITICAL-READS |
| HC24 (baru) | test-t2c | `^no new delays / retries; exactly one new raw KV get call` | AE-NOTIF-READS, AE-CRITICAL-READS |

- Assertion historis asli tidak diubah. Ketiganya tetap lulus terhadap fixture historis pada run yang sama ("historical re-verification").
- Ketiganya dilaporkan terpisah sebagai `DECLARED DIVERGENCE`, bukan sebagai PASS biasa.
- Setiap entri `declaredDivergences` berisi suite, pattern, alasan spesifik, dan approval `MCFITUR-35A-PHASE-3-OWNER-APPROVAL`.
- HC24 terdaftar di `assertions` dengan `addedBy: MCFITUR-35A`.

### 3.2 Track A equivalent baru `AE-NOTIF-READS` (`alat-uji/mcfitur34/active-equivalents.mjs`)

**Bagian source:**
- Setiap raw `MC_KV.get` di luar referensi (MCFITUR-31) harus berasal dari tepat satu panggilan di dalam `mc35ReadList`.
- Tidak boleh ada konstruksi delay baru (`setTimeout`, `setInterval`, `scheduler.wait`).
- `mc35ReadList` dan `mc35Put` tidak boleh berisi loop, retry, atau delay.
- `M()`, `U()`, `mc31IsStrictKey`, dan `mc31MS` harus identik dengan referensi.
- Aturan strict-key dan bypass cache-nya harus identik.
- `mc35Put` harus mendelegasikan kunci strict ke `U()`.

**Bagian runtime** (`alat-uji/mcfitur35a/runtime-reads.mjs`, proses terpisah, mock KV dan jaringan):
- Jalur sukses (forum 28 anggota, fan-out digest harian, cron digest): total dan peta KV per kategori sama dengan ekspektasi yang sudah direview, yang identik dengan pengukuran preflight pada artifact kanonik.
- Jalur gagal (baca notifikasi atau digest gagal): setiap kunci dibaca paling banyak satu kali.
- Tidak ada timer retry.

Hasil pada artifact aktif:
- raw get 33 (referensi 32; 1 di `mc35ReadList`);
- delay 9 (referensi 9);
- runtime 16/16.

AE-CRITICAL-READS tidak diubah atau dilemahkan.

**Negative test** (T3.16, salinan artifact sementara) menolak enam manipulasi:
- raw read tambahan;
- delay di reader;
- retry di reader;
- baca ganda per penerima — hitungan source tidak berubah, jadi **hanya bukti runtime** yang bisa menolaknya;
- aturan strict yang diubah;
- delegasi strict yang hilang.

### 3.3 Known issues (lifecycle)

| ID | Lifecycle | Historis (MCFITUR-31, dipertahankan) | Aktif (diverifikasi A7) | Bukti |
|---|---|---|---|---|
| KI-01 | **resolved** → `RESOLVED — VERIFIED` | 27 riwayat hilang, panjang 1, HTTP 200 | 0 hilang, panjang 30, HTTP 200; ringkasan readFail 27; 0 tulis `notif:*` | A10: N04, N05-*, N06-*, N07/N10 |
| KI-02 | **partially-mitigated** (open) | F2/F3/F4 = 0/13/26 berhasil, 27/14/1 gagal, HTTP 200 | sama (kontrak HTTP dipertahankan); ringkasan ok/writeFail akurat per titik potong | A10: N07-*, N08-*, N09 |
| KI-03 | **partially-mitigated** (open) | 54 put gagal, 0 entri digest | 27 put gagal, 0 entri digest; digestWriteFail 27; 0 operasi `digestidx` | A10: D03–D09 |
| KI-04…KI-09, CH-01 | open (tidak berubah) | — | tereproduksi seperti sebelumnya | — |

Aturan lifecycle:
- Pada artifact kanonik, pengamatan dibandingkan dengan `historicalExpected` (reproduksi historis).
- Pada artifact aktif, pengamatan dibandingkan dengan `expected` dan `mitigationExpected`.
- Entri `resolved` hanya dianggap PASS bila aturan kebenarannya terpenuhi. Bukti kebenarannya (A10) juga wajib PASS untuk kelayakan rilis.
- KI-02: warning yang terlihat pengguna **masih ditunda** (F2 tidak disetujui).
- KI-03: **tidak ada auto-retry**. Isu ini tidak diklaim tuntas.

### 3.4 Stage wajib baru A10

- Dijalankan oleh `node alat-uji/mcfitur35a/test-notif-integrity.mjs`.
- Satu proses menjalankan **46 skenario / 191 cek** (44 skenario / 179 cek Phase 2, ditambah C06 dan C07) serta **63 assertion resource eksak** dari 9 workload.
  - Ekspektasi resource ada di `alat-uji/mcfitur35a/resource-expectations.json`, berisi nilai yang sudah direview beserta asal-usulnya.
  - Workload dibagi bersama lewat `workloads.mjs`.
  - Resource dijalankan pada instance modul baru (isolate baru), jadi tidak dieksekusi dua kali di stage lain.
- Evidence `alat-uji/mcfitur35a/work/notif-integrity-results.json` mencatat `runId` dan sha artifact.
- `alat-uji/mcfitur35a/evidence.mjs` menolak evidence yang hilang, gagal, basi (runId lain), milik artifact lain, tidak lengkap, atau berisi skenario yang dilewati.
- `MANDATORY_STEPS` (`scripts/source-policy.mjs`) kini H1–H4 dan A1–A10. Fungsi ini dipakai bersama oleh verify-all dan release.mjs.
- Gerbang sesudah G5: **14 PASS + P1 NOT APPLICABLE**.
- `alat-uji/mcfitur35a/` masuk ke fingerprint input harness.
- GitHub Actions tidak diubah. Workflow CI menjalankan `verify-all`, jadi A10 otomatis ikut.

Negative test:
- T4.14 (+4 kasus): A10 hilang, FAIL, NOT RUN, atau NOT APPLICABLE → rilis ditolak.
- T5.5 (13 kasus): evidence A10 yang tidak sah → ditolak.
- T5.2 kini menghitung NOT RUN secara dinamis dari `MANDATORY_STEPS`.

### 3.5 Karakterisasi cron (Qn)

| Skenario | Hasil terverifikasi |
|---|---|
| C01 sukses | 14 terkirim dan dihapus, indeks `[]`; resource cron sukses tidak berubah (38 get, 2 put, 14 delete) |
| C02 baca indeks gagal | tidak ada kiriman, hapus, atau tulis indeks; byte indeks tetap; ringkasan idxReadFail 1 |
| C03 2 digest gagal dibaca | 12 terkirim; 2 digest tetap byte-identik dan tetap di indeks; run berikutnya mengirim 2 sisanya satu kali |
| C04 digest rusak | digest rusak tidak dihapus dan tetap di indeks; 4 lainnya terkirim |
| C05 indeks rusak | tidak ada perubahan apa pun |
| C06 tulis indeks gagal (baru) | 14 terkirim dan dihapus; byte indeks lama tetap (basi); ringkasan idxWriteFail 1; run berikutnya **tidak** mengirim ulang (entri basi tidak punya digest), lalu indeks di-reset |
| C07 delete digest gagal (baru, **perilaku lama, tidak diperbaiki — karakterisasi, lihat §3.6**) | exception menghentikan `Qn` sebelum indeks ditulis dan sebelum email dikirim: run itu mengirim 0 email; **4 digest yang sudah dihapus sebelum titik gagal hilang tanpa terkirim**; 10 sisanya dikirim run berikutnya satu kali; tidak ada ringkasan (kegagalan hanya terlihat di catatan health cron) |

Catatan:
- Digest yang ditahan (gagal dibaca atau rusak) bisa berumur **lebih dari 24 jam** sebelum terkirim.
- TTL 7 hari tetap berlaku, jadi digest yang terus gagal dibaca akan kedaluwarsa tanpa terkirim.
- **Tidak ada klaim pencegahan email ganda secara universal.** Contohnya, bila pengiriman Gmail gagal setelah digest dihapus, perilakunya tidak berubah dari sebelumnya.

### 3.6 Keterbatasan yang diketahui: gagal hapus digest di cron (C07) — usulan backlog MCFITUR-37A

- **Perilaku (sudah ada sebelum MCFITUR-35A; bukan regresi):**
  - Di `Qn`, setiap digest dihapus di dalam loop. Email baru dikirim setelah loop selesai.
  - Bila satu `delete` digest gagal, exception menghentikan `Qn`. Akibatnya email run itu tidak dikirim dan indeks tidak ditulis ulang.
  - Digest yang sudah dihapus sebelum titik gagal **hilang tanpa pernah terkirim**.
  - Di tes C07: **4 entri digest hilang**. 10 sisanya dikirim satu kali pada run berikutnya.
  - Kegagalan hanya terlihat di catatan health cron; tidak ada ringkasan MCFITUR-35A.
- **Status:** terbuka. C07 adalah **bukti karakterisasi**, bukan bukti kebenaran. Lulusnya C07 berarti perilaku lama tereproduksi persis, **bukan** berarti perilaku itu benar.
- C07 tetap ada di A10 agar perubahan perilaku ini selalu terdeteksi dan direview.
- **Tidak diubah di MCFITUR-35A:**
  - urutan kirim email dan urutan hapus;
  - retry;
  - penjadwalan;
  - preferensi pengiriman.
- **Usulan backlog: MCFITUR-37A — Digest Delivery and Cleanup Reliability.** Prioritas: **Tinggi**. Belum disetujui dan belum dikerjakan.
  - Lingkup yang perlu diputuskan pemilik: urutan "kirim lalu hapus" atau "hapus hanya setelah kirim berhasil", perlakuan untuk delete atau kirim yang gagal, dan pencegahan email ganda.
  - Semua itu adalah perubahan kebijakan pengiriman dan butuh approval terpisah (lihat batas MCFITUR-37 di `CLAUDE.md` §33).

## 4. Dampak terhadap resource (terukur, mock; bukan produksi)

| Workload | KV get | KV put | Catatan |
|---|---|---|---|
| Forum 28 anggota, sukses | 59 | 28 | sama dengan preflight kanonik P0 |
| Digest harian, sukses | 115 | 82 | sama dengan preflight kanonik P0b |
| Cron digest 14, sukses | 38 | 2 (+14 delete) | sama dengan baseline MCFITUR-34 |
| Baca notifikasi gagal | 59 | 1 | sebelumnya 27 tulis destruktif |
| Tulis digest gagal | 114 | 55 (28 ok) | sebelumnya 54 put gagal (+ operasi indeks) |

- Worker invocation tidak berubah.
- Notion, Google, dan Zoom tidak terdampak.
- Gmail dan push tidak berubah di jalur sukses.

## 5. Yang tetap NOT RUN / NOT VERIFIED

- Tes terfokus dan reproduksi known-issue terhadap snapshot `worker-v2-MCFITUR-31.js` **NOT RUN**: perintahnya diblokir kontrol privasi dan tidak diakali. Ekspektasi historis berasal dari preflight dan registry MCFITUR-33/34.
- Perilaku kanonik untuk "cron, 2 digest gagal dibaca" diturunkan dari source saja (tidak diukur).
- CI hosted, UAT lokal (browser), dan produksi: NOT RUN.
- `CLAUDE.md` §17 diperbarui di Phase 4 (dengan approval): penerimaan kini diturunkan dari kebijakan stage wajib (`MANDATORY_STEPS`), bukan dari angka PASS yang ditulis tetap.

## 6. Rollback

- **Tooling:** kembalikan file pada daftar perubahan Phase 3 ke `development` `0ccf38e` (lewat Git, dengan approval).
- **Aplikasi:** produksi tetap MCFITUR-31 (`worker-v2-MCFITUR-31.js`), sampai ada rilis baru yang disetujui.

## 7. Checklist UAT lokal (pemilik/developer, lingkungan `alat-uji/local-dev`, tanpa produksi)

1. `node scripts/build.mjs` → sha `87629dca…`.
2. `npm --prefix alat-uji/local-dev run dev` → login lewat `/__dev/`.
3. Kirim pesan forum proyek → anggota lain menerima notifikasi; urutan dan status belum dibaca sama seperti sebelumnya.
4. Buka lonceng notifikasi → riwayat lama tetap ada (maks. 60).
5. Tandai dibaca → berfungsi seperti sebelumnya.
6. Pastikan tidak ada pesan atau warning baru yang terlihat pengguna (F2 tidak disetujui).
