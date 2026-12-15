# MCFITUR-46 — Program Kerja (SPPA) & Kalender Kegiatan (bagian server)

Status: **Implementation in Progress**. Bagian server sudah selesai dan sudah dites offline. Bagian tampilan (Fn) menunggu PR #53/#54 di-merge. Belum di-commit, belum di-deploy.

Branch: `feature/mcfitur-46-sppa-kalender`, dibuat dari `development` `80dc14e`.

## Keputusan pemilik (11 Des 2026)

- **Alur proposal.** Draft proposal dibuat dari template, lalu otomatis masuk ke SPPA. Setelah itu draft difinalisasi, diajukan, lalu di-ACC. Proyek kemudian dibuat **manual** lewat tombol "Buat proyek dari proposal" (tahap 2). LPJ dikerjakan di tahap 3. Proyek tanpa proposal hanya bisa dibuat Koordinator, seperti sekarang.
- **Data dan status.** Data SPPA disimpan di database Notion baru, **Program Kerja (SPPA)**, di dalam *MUAMALAH CIRCLE WEBSITE V.2 › Program & Kajian*. ID data source-nya `43366c05-68f8-81fa-b89b-000bfe352cd3`. Isinya diimpor dari lembar "SPPA Proker umum" (4 program). MC - Ramadhan Series berstatus **Berjalan**, karena sudah di-ACC dan sudah menjadi proyek.
- **Kalender Kegiatan** menjadi menu baru, bukan bagian dari Rapat & Agenda.
- **Undangan Google Calendar** dikirim per proyek. Satu acara berisi daftar tamu anggota proyek.
- **Landing page** tetap hanya menampilkan kegiatan proyek, seperti sekarang.
- **Prinsip umum:** alurnya harus sederhana dan mudah dipahami semua anggota.

## API baru (`src/legacy/24-mc46-sppa-calendar.js`, rute `mc46` di `29-default-handler-Hc.js`)

| Rute | Siapa | Isi |
|---|---|---|
| `GET /api/mc46/sppa` | semua pengurus kecuali Volunteer | Daftar program, total anggaran, `canEdit` per baris, dan `canCreate`. Cache memori 120 detik (`mc46:sppa`). |
| `POST /api/mc46/sppa` | PIC, Koordinator | Membuat draft dengan status selalu `Draft`. PIC otomatis memakai divisinya sendiri. Bagian proposal disimpan sebagai isi halaman Notion. |
| `PATCH /api/mc46/sppa/:id` | Koordinator, atau PIC divisi yang sama | Hanya untuk status Draft/Revisi. Halaman dari database lain ditolak (404). |
| `GET /api/mc46/kalender?month=YYYY-MM[&fresh=1]` | anggota proyek; Koordinator melihat semua | Rapat proyek dan sesi acara (`live`), tanpa yang berstatus dibatalkan. Link rapat disembunyikan mengikuti `mcPjRapatView`. Ada tanda `clash` untuk Zoom yang tumpang tindih. Cache memori 60 detik per pengguna per bulan. |
| `GET /api/mc46/bentrok?start=&end=` | pengguna yang login | Mengecek jadwal Zoom bentrok sebelum disimpan. Judul kegiatan proyek lain disamarkan. |

Menambah, mengubah, atau membatalkan kegiatan **tidak memakai API baru**. Fungsi itu memakai alur rapat proyek MCFITUR-17/20 yang sudah ada (Zoom, undangan Google Calendar ke anggota, pengingat, dan sinkronisasi hapus).

## Dampak sumber daya (estimasi, belum diukur di produksi)

- **Membuka kalender:** 0 request Zoom/Google dan 0 query Notion. Ada 1 + N pembacaan KV (`projidx` + `proj:*`), sama dengan menu Tugas Saya (MCFITUR-25). Hasilnya di-cache 60 detik per isolate.
- **Membuka SPPA:** 1 query Notion per 120 detik per isolate.
- **Membuat draft:** 1–2 request Notion (skema data source di-cache 300 detik, lalu `createPage`).
- **Tidak ada** polling baru, cron baru, atau penulisan KV baru.

## Pengujian (11 Des 2026, macOS, Node 24.14.0)

- `alat-uji/mcfitur46/test-sppa-kalender.mjs`: **10/10 skenario PASS**, dengan mock offline dan stub data source SPPA.
  - Skenario yang dicakup: hak akses, isian tidak valid, divisi PIC dipaksa ke divisinya sendiri, format rupiah "Rp 300.000", cache, privasi link, dan Zoom bentrok.
  - Uji ini menemukan dan memperbaiki satu bug: format rupiah dengan titik ribuan sempat terbaca sebagai desimal.
- Regresi: MCFITUR-43 20/20 PASS. Unit test 4/4 PASS.
- `verify-all` di macOS: **9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE**.
  - Pola kegagalannya identik dengan `development` di mesin ini. Penyebabnya byte OS gzip 19 di macOS dan path `/private/var`.
  - CI Linux belum dijalankan.
  - Di CI, A4 diperkirakan tetap gagal karena masalah bawaan `development` sejak MCFITUR-43: deklarasi divergensi Fn sudah usang dan butuh review developer. Bagian server tidak mengubah Fn.

## Belum diverifikasi / keterbatasan

- **Akses integrasi Notion** ke database SPPA baru belum dicek di produksi. Jika belum dibagikan, API mengembalikan 503 dengan pesan yang jelas.
- **Cache memori** bersifat best-effort per isolate. `?fresh=1` mengganti cache bulan itu untuk pengguna tersebut. Pengguna lain bisa melihat data lama paling lama 60 detik.
- **Simpan draft SPPA di browser lokal** berhasil (POST 200), tetapi daftar tetap kosong karena mock Notion lokal tidak mengenal database SPPA. Data asli hanya bisa dicek di produksi.
- **CI Linux** belum dijalankan untuk branch ini.
- **Peta Fitur dan Permintaan Fitur di Notion** belum diperbarui.

## Tampilan (Fn) — 11 Des 2026

Kode tampilan ada di blok `/* ===== MCFITUR-46 ... */` di Fn (sebelum `MC23_GATE`).

- **Menu dan rute baru:**
  - `#/kalender` → *Kalender Kegiatan* (semua peran).
  - `#/program-kerja` → *Program Kerja (SPPA)* (tidak tampil untuk relawan; server tetap menolak relawan dengan 403).
  - Keduanya ada di dua daftar menu (`Dt()` dan `$d()`), juga di peta judul halaman.
- **Kalender:**
  - Tampilan bulan di komputer; di HP (lebar ≤ 760 px) berupa daftar per hari.
  - Filter proyek, legenda warna, dan kartu detail (Kapan / Di mana / Siapa, *Gabung Zoom*, tautan ke halaman proyek).
  - **Tambah kegiatan** → pilih proyek (dengan peringatan anggota tanpa email) → formulir rapat proyek yang sudah ada (`mcPjRForm`), ditambah peringatan bentrok Zoom (`/api/mc46/bentrok`).
  - Setelah formulir ditutup, kalender dimuat ulang dengan `fresh=1`. Selama 60 detik setelahnya setiap muat ulang memakai `fresh=1`, dan hanya pemuatan terakhir yang digambar (penghitung urutan), supaya tidak ada data lama yang menimpa.
- **Program Kerja:**
  - Angka ringkas, garis waktu Jan–Des, dan daftar program dengan tombol *Ubah* (Draft/Revisi) dan *Buka di Notion*.
  - Form draft: tahun otomatis mengikuti bulan mulai, total Pemasukan/Pengeluaran, peringatan selisih, dan 8 bagian isi proposal sesuai template.
- **Lainnya:** entri `MC23_UPDATES` v46 dan label versi Pusat Kendali `MCFITUR-46`.
- **Tidak ada** timer, polling, atau penyimpanan browser baru. Panggilan API hanya terjadi saat halaman dibuka atau tombol ditekan.
- **Perubahan server kecil:** `fresh=1` di `/api/mc46/kalender` kini menghapus lalu mengisi ulang cache bulan itu (sebelumnya hanya melewatinya, sehingga pemuatan berikutnya bisa mendapat data lama).
- **Tes:** `alat-uji/mcfitur46/test-sppa-kalender.mjs` 11/11 (ditambah skenario `frontend-static` dan satu cek cache). Cek versi di tes MCFITUR-45 dilonggarkan menjadi "MCFITUR-45 atau lebih baru", mengikuti pola tes MCFITUR-44.
- **Uji browser lokal:**
  - Kalender, Tambah kegiatan, peringatan bentrok, kartu detail, tampilan HP, dan simpan draft SPPA semua berjalan.
  - Ditemukan dan diperbaiki: breadcrumb dobel, kalender tidak langsung menampilkan kegiatan baru (balapan muat ulang dan cache server), label proyek terlalu lebar, tahun tidak ikut bulan mulai.
- **Persetujuan:** Fn berubah, jadi perlu persetujuan AE-ASSET-Fn oleh manusia (developer). Claude tidak menyetujuinya sendiri.

## Rollback

Fitur ini hanya menambah, tidak mengubah yang sudah ada. Cara tercepat: Cloudflare *Deployments → Rollback* ke versi sebelumnya. Untuk sumber kode:
- Hapus fragmen `24-mc46-sppa-calendar.js` dan barisnya di `manifest.json`.
- Hapus baris rute `mc46` di `29-default-handler-Hc.js`.
- Jalankan build ulang.

Database Notion yang baru tidak dipakai fitur lain.
