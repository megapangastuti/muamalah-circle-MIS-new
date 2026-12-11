# MCFITUR-44 — Tampilan baru halaman Feedback Website [MC-B03]

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-deploy.

- Halaman: `#/feedback` (MC-B03), untuk semua jabatan (Koordinator, Pengurus, Staf, Volunteer).
- Data Notion: **Feedback & Quality Control Website** (data source `Ve` di `src/legacy/03-notion-database-ids.js`). Skema tidak berubah.
- Branch: `feature/mcfitur-44-feedback-ui-table`, dibuat dari `development` `80dc14e`.

## Permintaan dan keputusan pemilik (11 Des 2026)

Permintaan: tampilan halaman Feedback lebih rapi. Formulir dibuka dari tombol **Ajukan feedback**, progres tampil dalam tabel (diajukan, ditinjau, diproses, selesai), ada cari, kategori dan urutan. Feedback yang sudah selesai disembunyikan kecuali difilter, dengan maksimal 5 baris tampil dan tombol untuk sisanya.

Keputusan pemilik:

1. **Hak lihat tetap.** Koordinator melihat semua feedback; jabatan lain hanya feedback miliknya. Filter tetap dilakukan server, tanpa perubahan aturan akses.
2. **Formulir sebagai popup** di tengah layar.
3. **Batas 5 baris per kelompok status**, dengan tombol "Lihat lainnya".

## Perubahan

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (via `scripts/asset-fn.mjs`)

`zl()` (halaman Feedback) ditulis ulang. Ditambah `mc44Css()`, yaitu style yang dipasang sekali dengan id `#mc44css`.

- Kepala halaman: judul dan deskripsi tidak berubah, ditambah tombol **＋ Ajukan feedback**. Tombol Sematkan tetap ditambahkan otomatis ke baris tombol yang sama.
- Popup formulir **Kirim feedback**:
  - Field, pilihan kategori/prioritas, rating bintang, unggah lampiran ke Drive (`Pe`), endpoint dan isi `POST /api/feedback` sama persis dengan sebelumnya.
  - Cara menutup: ✕, Batal, Escape, atau klik di luar popup. Ada konfirmasi kalau isian belum dikirim.
  - Bila gagal, pesan error tampil di dalam popup (toast ada di bawah lapisan popup).
  - Bila berhasil, popup tertutup lalu daftar dimuat ulang (1 GET, sama seperti dulu).
- Kartu **Semua feedback** (Koordinator) / **Feedback saya** (jabatan lain) berisi:
  - ringkasan jumlah per status berupa chip; klik untuk memfilter, klik lagi untuk kembali;
  - kotak cari (judul, deskripsi, pengirim, halaman, kategori, tanggapan; jeda 200 ms);
  - filter kategori;
  - filter status: *Belum selesai* (bawaan), *Semua status*, atau satu status;
  - urutan: terbaru, terlama, prioritas tertinggi, atau judul A–Z;
  - satu tabel per status, dalam urutan opsi Status di Notion. Status yang mengandung "selesai"/"done" ditaruh terakhir, dan status kosong dianggap "Baru" (sama seperti tampilan lama).
- Tabel:
  - Kolom: Judul, Kategori, Prioritas, Pengirim (khusus Koordinator), Tanggal, dan Aksi (Koordinator: ubah status + Tanggapi) atau Tanggapan (jabatan lain: ✓ Ada / —).
  - Klik atau Enter pada baris membuka rincian: penilaian, pengirim, waktu, halaman, deskripsi, langkah/kondisi, lampiran, tanggapan.
  - Maksimal **5 baris per status**. "Lihat N lainnya" menambah 5 baris, "Tampilkan lebih sedikit" kembali ke 5.
  - Status Selesai disembunyikan pada filter bawaan, dengan keterangan "✓ N feedback yang sudah selesai disembunyikan" dan tombol "Tampilkan semua status".
  - Di HP tabel bisa digeser ke samping (`.table-wrap`), dan filter tersusun satu kolom.
- Ubah status oleh Koordinator memanggil `PATCH /api/feedback/<id>` dengan `{status}` yang sama seperti dulu. Baris lalu pindah ke kelompok status barunya **secara lokal, tanpa memuat ulang**. Bila gagal, status tidak berubah dan toast error tampil.
- Tanggapi: perilakunya sama seperti dulu, termasuk Baru → Ditinjau saat pertama ditanggapi dan muat ulang daftar.
- Tombol "Lihat sebagai tabel" untuk Koordinator (`ne(...)`) tetap ada.
- Penanda board tetap: `B03.semua-feedback`, dan `B03.kirim-feedback` di dalam popup.
- Event halaman memakai properti elemen (`onclick`, `onchange`, `oninput`, `onkeydown` pada `#fblist` dan popup), sehingga hilang bersama elemennya. **Tidak ada `addEventListener` baru, interval baru, atau polling baru.** `AE-POLLING-LIFECYCLE` PASS.
- Catatan "🆕 Yang baru di dashboard" ditambah entri `v:"44"`, sehingga popup muncul sekali lagi untuk semua pengguna.

### Server — `src/legacy/33-mc6-control-center.js`

- Label versi Pusat Kendali: `MCFITUR-43` → `MCFITUR-44`. Tidak ada perubahan server lain.
- Endpoint `/api/feedback` (`22-legacy-ms.js`) tidak diubah.

### Tes — `alat-uji/mcfitur44/test-feedback-ui.mjs` (baru)

Membaca `dist/worker.js`, men-decode Fn, lalu:

1. **17 pemeriksaan kontrak statis**:
   - API yang dipanggil hanya 1 GET, 1 POST dan 2 PATCH yang sudah ada;
   - isi body POST/PATCH sama;
   - pilihan formulir, judul dan deskripsi halaman, heading board (ID fitur), dan tabel Koordinator tetap;
   - tidak ada `addEventListener`/interval baru;
   - catatan v44 dan label versi.
2. **7 skenario perilaku**. `zl()` asli dijalankan di DOM tiruan kecil dengan data fiktif, untuk memeriksa:
   - pengelompokan, batas 5, Lihat lainnya/lebih sedikit;
   - Selesai tersembunyi;
   - chip, filter status/kategori, cari, empat urutan;
   - rincian baris;
   - ubah status lokal tanpa muat ulang, dan saat gagal;
   - tampilan relawan (tanpa kolom Pengirim/Aksi, tanpa tabel Koordinator);
   - escaping judul, dan keadaan kosong.

Jalankan: `node alat-uji/mcfitur44/test-feedback-ui.mjs` (setelah `node scripts/build.mjs`).

## Dampak sumber daya

| Hal | Sebelum | Sesudah |
| --- | --- | --- |
| Buka halaman | 1 GET `/api/feedback` | 1 GET (sama) |
| Cari / filter / urutan / Lihat lainnya / rincian | — | 0 request (diproses di browser) |
| Kirim feedback | 1 POST + 1 GET | 1 POST + 1 GET (sama) |
| Ubah status (Koordinator) | 1 PATCH | 1 PATCH (sama, tanpa muat ulang) |
| Tanggapi | 1 PATCH + 1 GET | 1 PATCH + 1 GET (sama) |

Tidak ada baca/tulis KV baru, tidak ada request Notion baru, dan tidak ada polling. Semua angka di tabel diukur di browser lokal (`window.fetch` dicatat) dan di tes.

## Pengujian (11 Des 2026, macOS, Node v24.14.0)

- `alat-uji/mcfitur44/test-feedback-ui.mjs`: **8/8 skenario PASS** (52 pemeriksaan).
- `alat-uji/mcfitur43/test-checkin-popup.mjs`: 20/20 PASS.
- `node scripts/run-unit-tests.mjs`: 4/4 PASS.
- `npm --prefix alat-uji/local-dev run smoke` (dengan `TMPDIR` di-resolve): Tahap 1 83 PASS / 0 FAIL / 2 NOT VERIFIED, Tahap 2 60 PASS / 0 FAIL / 1 NOT VERIFIED.
- `node scripts/verify-all.mjs` (dengan `TMPDIR` di-resolve): 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE. Daftar pemeriksaan yang gagal **identik** dengan `development` (`80dc14e`) di mesin yang sama, berasal dari keterbatasan rekonstruksi gzip historis di macOS. Satu-satunya kegagalan yang terkait perubahan ini adalah **A4 → AE-ASSET-Fn** (aset frontend berubah, wajib review). Kegagalan itu juga sudah ada di `development` sejak MCFITUR-43. Sempat muncul `AE-POLLING-LIFECYCLE` FAIL karena `addEventListener` baru; kode diubah ke properti elemen dan kini PASS (validator tidak diubah).
- Uji manual di browser lokal (local-dev, identitas Koordinator dan Anggota proyek), dengan data feedback fiktif yang disuntikkan di browser karena mock Notion lokal tidak berisi database Feedback:
  - tampilan desktop dan HP (375 px);
  - chip, cari, kategori, status, urutan, Lihat lainnya/lebih sedikit, rincian;
  - ubah status (1 PATCH, tanpa GET);
  - Tanggapi;
  - popup (buka, Escape, klik luar, konfirmasi isian, kirim → tutup + muat ulang);
  - popup "Yang baru" v44.
- **Belum diverifikasi:**
  - CI hosted Linux;
  - halaman di browser nyata dengan data Notion sungguhan;
  - opsi Status asli di Notion (diasumsikan Baru, Ditinjau, …, Selesai; urutan mengikuti skema).

**Keterbatasan lingkungan lokal (sudah ada sebelumnya, bukan dari perubahan ini):** di local-dev, `GET /api/feedback` sebagai non-Koordinator menghasilkan error. Penyebabnya, skema mock generik tidak memiliki properti `Email Pengirim`, sedangkan Koordinator mendapat daftar kosong. Server tidak diubah.

## Persetujuan yang dibutuhkan sebelum merge

**AE-ASSET-Fn — review aset frontend.** Sesuai §33, Claude tidak boleh menyetujui sendiri. Digest Fn kandidat ini (sha256 `app.js` hasil decode, `node scripts/asset-fn.mjs digest`):

- `6b1a7f57e4b2044b80d7ac57bf087bc9f60413f98798308256c93436e1d863ef` (1.223.543 byte)

Digest ini mencakup MCFITUR-43, yang digest-nya (`85236754…c356`) juga belum disetujui di `alat-uji/mcfitur34/historical-only.json`, ditambah MCFITUR-44. Reviewer/pemilik menulis `reviewedAssets.Fn`, `approval` dan `reason` pada deklarasi `suite: "test"` yang sama seperti dijelaskan di `docs/MCFITUR-43-DAILY-CHECKIN-POPUP.md`. Bila `app.js` berubah lagi, digest harus dihitung ulang.

Artefak hasil build kandidat ini: `dist/worker.js` sha256 `279e7427adcb1838aa0bb521379beaf29e5b82634ebc8eeab433adc7d3cfd5b6`, 1.389.408 byte (bukan snapshot rilis).

## Rollback

Revert commit/PR MCFITUR-44, yang mengembalikan `src/legacy/11-asset-Fn-app-js.js` dan `src/legacy/33-mc6-control-center.js` ke `development` `80dc14e`, lalu build ulang. Tidak ada perubahan data, skema Notion, kunci KV, atau konfigurasi produksi. Setelah deploy, rollback produksi dilakukan lewat Cloudflare *Deployments → Rollback* ke versi sebelumnya.

## Dokumentasi Notion (belum dilakukan)

- **Peta Fitur** (`42a66c0568f881b5aa57f7c38fbfcb10`), tabel 🆕 Riwayat Perubahan, baris baru: *11 Des 2026 · MCFITUR-44 · Feedback Website (MC-B03): tombol Ajukan feedback (popup), ringkasan status, cari/kategori/status/urutan, tabel per status maks. 5 baris + Lihat lainnya, Selesai disembunyikan kecuali difilter.*
- **Permintaan Fitur** (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`), satu record:
  - Judul Fitur: "Tampilan baru halaman Feedback Website"
  - Jenis: perbaikan tampilan
  - Menu Terkait: **Lainnya**
  - Untuk Siapa: semua jabatan
  - ID Fitur: MC-B03
  - Link Halaman: `https://dashboard.muamalahcircle.my.id/#/feedback`
  - Versi Rilis: MCFITUR-44
  - Status: **Siap Dites**
