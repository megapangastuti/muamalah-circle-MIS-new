# MCFITUR-36-P0A — Penerima peringatan dari konfigurasi runtime (`MC_ALERT_EMAILS`)

- **Tanggal:** 7 Des 2026.
- **Branch:** `fix/mcfitur-36-p0a-runtime-config`, dari `development` `97ca16b`, sudah berisi MCFITUR-35A.
- **Status teknis:** **Ready for Testing**. Implementasi dan integrasi regresi A11 selesai. Belum di-stage, commit, push, rilis, atau deploy.
- **Privasi dokumen:** dokumen ini tidak memuat alamat email asli maupun nilai rahasia.

## 1. Tujuan dan cakupan

- Daftar penerima tambahan `Tt` dulu di-hardcode di `src/legacy/03-notion-database-ids.js` dan berisi 1 alamat email pribadi.
- Daftar itu sekarang dibaca dari binding runtime Cloudflare **`MC_ALERT_EMAILS`**.
- Perubahan ini **hanya memindahkan konfigurasi** keluar dari sumber. Ini bukan refactor otorisasi dan bukan perubahan kebijakan notifikasi.
- Yang tidak diubah:
  - aset frontend;
  - `ADMIN_EMAILS`, `SUPER_ADMINS`, `OPERATOR_EMAILS`, `ADMIN_PIN`, `SESSION_SECRET`;
  - `Q()`, pengiriman email, penjadwalan health alert;
  - skema Notion, kunci KV, cron, dan kontrak API.

Keputusan yang disetujui pemilik/developer:
- nama binding `MC_ALERT_EMAILS`;
- pemisah koma, titik koma, dan spasi/baris baru;
- penghapusan `Tt`;
- normalisasi, validasi, dan dedup yang sudah ada dipakai ulang;
- tanpa fallback hardcode;
- stage wajib A11;
- proteksi local-dev.

## 2. Perubahan

| File | Perubahan |
|---|---|
| `src/legacy/03-notion-database-ids.js` | Deklarasi `Tt` (nilai hardcode) dihapus. Helper `mcAlertEmails(env)` ditambahkan. |
| `src/legacy/22-legacy-ms.js` | Feedback website: `...Tt` diganti `...mcAlertEmails(e)`. |
| `src/legacy/26-legacy-Ss.js` | Peringatan kesehatan: `...Tt` diganti `...mcAlertEmails(a)`. |
| `alat-uji/mcfitur36p0a/test-alert-recipients.mjs`, `evidence.mjs`, `.gitignore` | Suite A11 dan validator evidence-nya. |
| `scripts/source-policy.mjs` | `A11` ditambahkan ke `MANDATORY_STEPS`, dengan komentar. |
| `scripts/verify-all.mjs` | Step A11, `EXPECT.runtimeConfig`, fingerprint `alat-uji/mcfitur36p0a`, `TRANSITION_PASS` 49 → 50, `MC36_MUTANT` dibersihkan dari env. |
| `scripts/release.mjs` | Komentar saja. Kelayakan rilis memakai `MANDATORY_STEPS` dan otomatis mewajibkan A11. |
| `scripts/tests/transition.test.mjs` | T4.14 mendapat 5 kasus A11; T5.6 baru (validasi evidence A11); fixture harness menyalin `mcfitur36p0a`. |
| `alat-uji/local-dev/dev.mjs`, `smoke.mjs` | `MC_ALERT_EMAILS` masuk `PRODUCTION_BINDING_NAMES`; 2 kasus penolakan baru di cek A46 yang sudah ada (jumlah cek smoke tidak berubah). |

Perilaku `mcAlertEmails(env)`:
- Mengembalikan token mentah dari `env.MC_ALERT_EMAILS` bila nilainya string. Selain itu (tidak ada, angka, objek, array) mengembalikan `[]`.
- Normalisasi (`ye` / `Is`: trim + huruf kecil), validasi (`we`), dan dedup (`Set`) tetap dilakukan di call site yang sudah ada. Tidak ada kebijakan validasi kedua.
- Pemisah yang disetujui: koma, titik koma, spasi/baris baru. Sama dengan parsing `EMAIL_KOORDINATOR` di daftar yang sama.
- Tidak membaca KV, tidak memanggil jaringan, tidak menulis log, tidak menyimpan cache, dan tidak mengubah `env`.

## 3. Format binding

- Nama: `MC_ALERT_EMAILS`.
- Jenis: **Secret**.
- Isi: daftar alamat dipisah koma (titik koma atau spasi juga diterima).
- Entri yang tidak valid diabaikan dan tidak menerima email.

## 4. Semantik penerima (terkoreksi; sebelum = sesudah bila binding berisi daftar yang dulu ada di `Tt`)

| Kanal | Penerima |
|---|---|
| **Feedback website** (`POST /api/feedback`), email dan in-app | Gabungan dengan urutan: Koordinator aktif (Notion) ∪ `MC_ALERT_EMAILS` ∪ `EMAIL_KOORDINATOR`, dinormalisasi, divalidasi, dan dedup. Pengirim **tidak** menerima email (aturan `exclude` yang sudah ada), walaupun alamatnya tercantum di binding. |
| **Peringatan kesehatan** (cron harian, atau `POST /api/settings/ops` `action: health`), **in-app** | Koordinator aktif. Bila tidak ada Koordinator aktif, dipakai daftar cadangan (`MC_ALERT_EMAILS` ∪ `EMAIL_KOORDINATOR`). |
| **Peringatan kesehatan, email** (Google tersambung) | **Seluruh** gabungan: Koordinator ∪ `MC_ALERT_EMAILS` ∪ `EMAIL_KOORDINATOR`. Dikirim maksimal sekali per hari per set kegagalan (`health-alert:*`). |
| Kanal lain (forum, tugas, digest, dan sebagainya) | Tidak berubah. `MC_ALERT_EMAILS` tidak dipakai. |

Perilaku lama yang dipertahankan (karakterisasi): notifikasi in-app `Q()` pada peringatan kesehatan juga mengirim email. Akibatnya:
- penerima in-app mendapat **2 email** (notifikasi + peringatan);
- penerima yang hanya ada di daftar mendapat **1 email**.

`MC_ALERT_EMAILS` **tidak memberi hak akses apa pun**.

**Risiko operasional bila binding hilang:** bila `MC_ALERT_EMAILS` tidak diisi, kosong, atau tidak valid, penerima yang dulu di-hardcode **tidak lagi menerima** email feedback dan peringatan kesehatan. Aplikasi tetap berjalan tanpa error, dan tidak ada fallback hardcode.

## 5. Stage wajib A11 — Runtime Configuration Integrity

- Dijalankan `verify-all` lewat `alat-uji/mcfitur36p0a/test-alert-recipients.mjs`, dengan arsitektur evidence yang sama seperti A10.
- Evidence: `alat-uji/mcfitur36p0a/work/runtime-config-results.json` (di-ignore Git). Isinya: suite, run ID verify-all, sha256 artifact, `ok`, ringkasan, mutasi, dan semua skenario.
- Validator `alat-uji/mcfitur36p0a/evidence.mjs` **menolak** evidence yang:
  - hilang, rusak, gagal, atau basi (run ID lain);
  - untuk artifact lain;
  - tidak lengkap (skenario/cek kurang, skenario dilewati, skenario tanpa cek, ID ganda);
  - tanpa mutasi, atau ada mutan yang selamat.
- A11 wajib PASS tepat satu kali dan tidak boleh NOT APPLICABLE. P1 tetap satu-satunya stage yang boleh NOT APPLICABLE.
- `release.mjs` menolak rilis bila A11 hilang, FAIL, NOT RUN, NOT APPLICABLE, atau ganda (T4.14).

Isi suite (satu proses):

| Bagian | Skenario / cek |
|---|---|
| A–E: penerima feedback (17 variasi binding), health alert (5), kanal lain, otorisasi (dengan/tanpa binding + tanpa sesi), sumber daya, cek statis artifact | 32 / 172 (tidak berubah dari implementasi) |
| F: kesetaraan dengan daftar hardcode lama. Referensinya salinan sementara artifact yang helper-nya mengembalikan satu alamat sintetis unik apa pun binding-nya. Dibandingkan dengan artifact asli yang dikonfigurasi dengan alamat sama, untuk feedback, health dengan Koordinator, dan health tanpa Koordinator. Penerima (dengan multiplisitas), status, dan semua penghitung KV / Notion / Google / Zoom / push harus identik. | 9 / 36 |
| G: mutasi. Empat mutan dijalankan sebagai proses anak: helper kosong, koersi `String()`, fallback hardcode, pemisah koma saja. Semua harus terbunuh, termasuk skenario penandanya. | 4 mutan |

## 6. Hasil verifikasi (lokal Windows, offline, mock)

| Verifikasi | Hasil |
|---|---|
| Build `node scripts/build.mjs` | PASS. Deterministik (byte-identik pada build berulang). |
| Identitas artifact | `dist/worker.js` sha256 `62b20468da7d126b43f5c1cacb92d1a630e50904ce63306b352444149925acfa`, 1.368.011 byte. Byte-identik dengan implementasi P0A yang disetujui. |
| A11 berdiri sendiri | **PASS 41/41 skenario, 208/208 cek, mutan 4/4 terbunuh** |
| verify-all penuh | lihat §6a |
| Smoke local-dev T7B.2 | lihat §6a |

### 6a. Hasil verify-all dan smoke final

**verify-all penuh** (`--track all`, run `2026-12-07T160400078Z-21084`):
- Hasil: **15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE (P1)**.
- Evidence JSON: `ok: true`, `inputsUnchanged: true`, tanpa policy error dan tanpa isolation error.
- Exit code proses tidak tercatat, karena proses background terlepas saat sesi dimulai ulang. Hasilnya dikonfirmasi dari `alat-uji/mcfitur34/work/verify-all.json`.

| Stage | Hasil |
|---|---|
| H1–H4 | 17/17, 27/27, 666/0/23, 13/13 |
| A1 | artifact `62b20468…acfa`, 1.368.011 byte |
| A2 | 22/22 |
| A3 | 31/0/0 |
| A4 | 564 + 3 declared divergence / 0 / 20, ekuivalen 9/9 |
| A5 | 33/33 |
| A6 | 101 assertion |
| A7 | 9 tereproduksi + 1 RESOLVED |
| A8 | 30/30 |
| A9 | **50/50** (termasuk T4.14 dengan 5 kasus A11 dan T5.6 dengan 21 kasus evidence A11) |
| A10 | 46/191/63 |
| **A11** | **41/41 skenario, 208 cek, mutan 4/4** |

Tidak ada divergensi historis baru. Tidak ada perubahan registri, `reviewedAssets`, baseline, maupun ekspektasi historis.

**Smoke local-dev:**
- Phase 1: 85 PASS / 0 FAIL / 1 NOT VERIFIED (E7).
- Phase 2: 60 PASS / 0 FAIL / 1 NOT VERIFIED (A37).
- Sama dengan baseline. A46 kini menolak 10 varian tidak aman, termasuk `MC_ALERT_EMAILS` di Worker entry (bahkan dengan nilai sintetis) dan di Worker guard.

## 7. Verifikasi privasi dan keterbatasannya

| Jenis | Status |
|---|---|
| Penghapusan tertarget di sumber aktif | **PASS**. Fragmen 03 berisi 0 token berbentuk email. Deklarasi `Tt` dan `...Tt` tidak ada lagi (cek statis A11). |
| Penghapusan tertarget di `dist/worker.js` | **PASS** (bukti struktural). Jumlah token email di artifact (4) sama dengan jumlah di fragmen sumber 14, 29, dan 34, yang bukan berasal dari `Tt`. |
| Pembandingan hash langsung terhadap nilai lama | **BLOCKED** oleh kontrol privasi; tidak diulang lewat jalur lain. |
| Pemindaian data sensitif yang lebih luas | **NOT VERIFIED**. Pemindaian pola bukan bukti bahwa aplikasi bebas PII. Aset terkompresi (`Fn` dsb.) tidak dipindai. |
| Paparan historis | **Tetap ada**: snapshot `worker-v2-MCFITUR-28b/29/30/31.js`, `worker-asli.js`, `worker.js`, salinan build local-dev lama (di-ignore Git), dan riwayat git (commit sejak `93a571c`, sudah di `origin`). Semuanya tidak diubah (snapshot immutable; riwayat tidak ditulis ulang). Visibilitas repositori dan log CI: **NOT VERIFIED**. |

**Backlog audit konfigurasi (belum diklasifikasikan):** sumber aktif masih memuat **3 alamat `@gmail.com`** di halaman HTML yang dirender server (`src/legacy/29-default-handler-Hc.js:301` satu alamat, `src/legacy/34-mc6b-admin-page.js:2` dua kemunculan). Status:
- belum diklasifikasikan (kontak organisasi atau pribadi);
- tidak diubah;
- butuh keputusan dan approval terpisah.

## 8. Insiden privasi sesi (tersamarkan)

- Selama implementasi P0A (7 Des 2026), nilai penerima pribadi yang dihapus **dua kali tampil di output tool sesi Claude Code**:
  1. pembacaan ekor fragmen 03 sebelum diubah;
  2. pencarian pada salinan build local-dev (`alat-uji/local-dev/.build/worker.mjs`, di-ignore Git).
- Penyebabnya: output tidak disamarkan. Sesudah itu semua output disamarkan.
- Nilai itu **tidak** ditulis ke file repositori, dokumen, laporan, atau dikirim ke layanan eksternal oleh Claude.
- Retensi log sesi dan retensi eksternal **tidak diverifikasi**. Log sesi tidak diubah atau dihapus.

## 9. Pengamatan working tree yang belum terselesaikan

- Berkas untracked `docs/36P0A.md` terlihat di awal sesi implementasi P0A, lalu tidak ada lagi beberapa menit kemudian.
- Berkas itu tidak pernah dibuka, dibuat, diubah, atau dihapus oleh Claude.
- Penyebabnya belum diketahui. Status: **belum terselesaikan**.

## 10. Deploy dan rollback (dilakukan pemilik; butuh approval eksplisit)

Lihat `docs/RELEASE_CHECKLIST.md` **H4**. Fakta Cloudflare (dokumentasi resmi, diperiksa 7 Des 2026):
- setiap perubahan setting atau secret **membuat versi Worker baru**;
- di dashboard, versi itu aktif setelah *Deploy*; `wrangler secret put` langsung men-deploy;
- rollback membuat deployment baru untuk versi yang dipilih.

Apakah rollback memulihkan atau mempertahankan secret **tidak dinyatakan eksplisit** dan statusnya **belum terverifikasi**.

Urutan aman:
1. Pemilik memasang secret `MC_ALERT_EMAILS` (daftar penerima yang disetujui), lalu *Deploy* versi berisi **kode lama**. Perilaku tidak berubah. Catat ID versinya.
2. Pemilik mengonfirmasi tertulis bahwa secret terpasang.
3. Snapshot rilis disetujui dan bukti verifikasi lengkap (15 PASS) ada.
4. Tempel kode baru, Deploy, lalu hard refresh.
5. Kirim satu feedback uji. Pastikan Koordinator dan alamat di `MC_ALERT_EMAILS` menerima email.

**Rollback:**
- Kembali ke versi langkah 1 (kode lama + secret).
- **Jangan menghapus** secret.
- Periksa *Variables and Secrets* sesudah rollback ke versi yang lebih lama.

## 11. Sisa pekerjaan dan approval

- CI hosted (`verify-all (generated artifact)`) pada commit PR: **NOT RUN**.
- UAT browser pemilik: **NOT RUN**.
- Integrasi Git (stage, commit, push, PR ke `development`): menunggu approval eksplisit.
- Usulan terpisah, belum dikerjakan:
  - komentar CI `regression.yml` (masih menyebut jumlah lama, perubahan CI di luar cakupan);
  - `README.md:258` (sudah usang sejak MCFITUR-35A);
  - contoh jumlah di `CLAUDE.md` §17.
- MCFITUR-36-P0B (encoder aset) dan polling MCFITUR-36: belum dimulai.
