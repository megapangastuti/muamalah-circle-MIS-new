# MIS Muamalah Circle — panduan untuk Claude

Baca file ini dulu setiap sesi. Berlaku untuk akun Claude mana pun yang membuka folder ini.

## Tentang proyek
- Website "Dashboard Muamalah Circle" (MIS V2): satu Cloudflare Worker + database Notion + Google Workspace (Gmail, Calendar, Drive).
- Alamat live: https://dashboard.muamalahcircle.my.id (Pusat Kendali di dalam dashboard: `#/kendali`; halaman admin terpisah ber-PIN: `/admin`).
- Pemilik proyek: pemula, bukan programmer. **Selalu jawab dalam Bahasa Indonesia yang sederhana.**

## Aturan wajib dari pemilik (jangan dilanggar)
1. Hanya pakai **Notion, Cloudflare (dashboard), dan Google Workspace**. Jangan menyuruh pemilik memakai terminal, GitHub, atau layanan lain.
2. Hasil kerja = **file worker siap tempel** (`worker-v2-MCFITUR-<n>.js`), dipasang pemilik lewat Cloudflare → Worker → Edit code → tempel → Deploy → buka web lalu Cmd/Ctrl+Shift+R.
3. **Jangan mengganti, mengubah, atau menghapus fitur/update yang sudah ada.** Hanya menambah, mendetailkan, dan memperbaiki.
4. Sebelum mengubah, simpan cadangan `worker-rapi-sebelum-MCFITUR-<n>.js`.
5. Setelah setiap MCFITUR / perbaikan, perbarui di Notion:
   - Halaman **Peta Fitur** (`42a66c0568f881b5aa57f7c38fbfcb10`): baris baru di paling atas tabel **🆕 Riwayat Perubahan** + daftar **📋 Daftar menu website dan tempat datanya**.
   - Database **Permintaan Fitur** (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`): satu baris per MCFITUR (Judul Fitur, Ringkasan, Jenis, Prioritas, Status, Menu Terkait, Untuk Siapa, ID Fitur, Link Halaman, Versi Rilis, Catatan Teknis). Status awal **Siap Dites**; ubah ke **Live** hanya setelah pemilik bilang deploy berhasil.
   - Menu Terkait hanya boleh: Login & Akses, Dashboard Divisi, To Do / Jobdesk / Report, Pengajuan, Keuangan, Program & Kajian, Media, Laporan & Rapat, SOP & Database, Volunteer, Koordinator, Landing Page, Email & Notifikasi, Lainnya.
6. Selalu beri tahu pemilik **lokasi di Notion** dan **lokasi di website** dari setiap perubahan.
7. Setiap halaman/blok punya kode fitur **[MC-xxx]** (mis. `[MC-K03.forum]`, `[MC-A06]`). Pemilik memakai kode ini saat meminta perubahan.

## Status pekerjaan (per 4 Des 2026)
| MCFITUR | Isi singkat | Status |
|---|---|---|
| 15 | Agenda proyek | Siap Dites |
| 16 | Hak akses per proyek, forum tag/balas | Siap Dites |
| 17 / 17b | Agenda rapat per proyek; perbaikan Agenda terdekat landing | Siap Dites |
| 18 | 4 tab proyek (Persiapan, Peserta, Hari H, Penutupan) + sertifikat | Siap Dites (+13 baris saran) |
| 19 | Konfirmasi Email/WA pendaftaran & akses, forum (@semua, lampiran, format, tanda dibaca), peringatan Zoom 40 menit, survei pekanan wajib, badge notifikasi, siapa online | Siap Dites — **file terbaru: `worker-v2-MCFITUR-19.js`** |

Ditunda atas permintaan pemilik: perubahan **[MC-K01] Keuangan**.
Catatan MCFITUR-19: cron per jam `0 * * * *` harus ada di Cloudflare; deteksi paket Zoom memakai izin `user:read:user:admin` di aplikasi Server-to-Server "Muamalah Circle MIS" (sudah ditambahkan pemilik).

## Cara kerja teknis (ringkas)
- Kode klien tersimpan terkompres (gzip+base64) di dalam worker (`Fn=[...].join("")`). Perubahan dibuat dengan skrip patch yang menambah kode di titik tertentu, lalu diuji (tes node + mock UI) sebelum diserahkan.
- File worker besar (±1,2 MB): **jangan dibaca utuh**. Cari dengan grep pada bagian yang relevan.

## Hemat token
- Satu sesi = satu MCFITUR. Mulai sesi baru untuk permintaan baru.
- Minta pemilik menyebut kode [MC-xxx] + screenshot.
- Pekerjaan video/desain di sesi terpisah dari pekerjaan kode.

## Folder lain
- `alat-uji/` — skrip patch & tes (baca `alat-uji/README.md`). Snapshot pulihan sedikit lebih tua dari worker ter-deploy; selalu patch di atas `worker-v2-MCFITUR-<n>.js` terbaru.
- `video-launching/` — proyek video launching 60 detik (HyperFrames). Hasil: `Video-Launching-Muamalah-Circle.mp4`. Regenerasi adegan: `python3 video-launching/cap/gen.py`.
