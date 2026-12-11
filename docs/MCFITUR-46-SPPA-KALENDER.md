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
- **Tampilan** (menu SPPA, form draft, Kalender Kegiatan desktop dan HP), entri `MC23_UPDATES`, dan label versi `MCFITUR-46` belum dibuat. Semuanya mengubah Fn, jadi menunggu PR #53/#54.
- **Cache memori** bersifat best-effort per isolate. Setelah menambah kegiatan, tampilan harus memanggil `?fresh=1`.
- **Peta Fitur dan Permintaan Fitur di Notion** belum diperbarui.

## Rollback

Fitur ini hanya menambah, tidak mengubah yang sudah ada. Cara mengembalikannya:
- Hapus fragmen `24-mc46-sppa-calendar.js` dan barisnya di `manifest.json`.
- Hapus baris rute `mc46` di `29-default-handler-Hc.js`.
- Jalankan build ulang.

Database Notion yang baru tidak dipakai fitur lain.
