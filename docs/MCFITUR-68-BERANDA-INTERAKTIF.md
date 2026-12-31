# MCFITUR-68 — Beranda interaktif [MC-U01]

Status: **Ready for Testing** (belum di-commit, belum di-deploy). Branch `feature/mcfitur-68-beranda-interaktif` dari `development` `83d7fe5`, berisi juga salinan MCFITUR-66 (pagination) dan MCFITUR-67 (menu) yang belum di-commit.
Diminta pemilik 25 Des 2026 di thread proyek.

## Perubahan

- Kartu Beranda pengurus menjadi link: `#/kerja?f=aktif|lewat` dan `#/pengajuan?f=keputusan|proses` (empat jenis pengajuan sekaligus). Volunteer: `#/v/kerja?f=aktif|selesai|lewat` dan `#/v/project?f=aktif`. Isi daftar memakai aturan hitung yang sama dengan angka kartu. Filter tidak dikenal membuka halaman biasa.
- Kartu tidak menjadi link bila halamannya ditutup untuk orang tersebut. Cek hak akses rute tidak berubah.
- Sambutan: suasana menurut jam WIB, tangan melambai, pesan dari jumlah tugas, reaksi saat dipencet. Teks putih di latar gelap, kontras minimal 4,5. Mati bila perangkat memilih "kurangi gerakan".
- Nama di sapaan (Beranda, Volunteer, HIRA), tombol hak akses, dan isian `{nama}` pesan WhatsApp memakai nama profil lengkap.
- Popup "Yang baru" dan label versi: MCFITUR-68.

## Dampak

- Tidak ada timer, listener global, KV, atau polling baru (pesan berganti lewat animasi CSS).
- Beranda tidak menambah request. Saat kartu pengurus dipencet: satu baca `tasks/mine` atau `pengajuan`, sama dengan membuka halamannya. Volunteer memakai data halaman Relawan yang biasa.

## Pengujian (data contoh)

- `alat-uji/mcfitur68/test-beranda-interaktif.mjs --mutants`: semua cek lulus, 9/9 mutan terdeteksi; Pembina, Koordinator, Bendahara, PIC, Staff, Volunteer.
- 33/33 suite fitur (30 terdaftar + 66, 67, 68), tes unit lulus.
- `verify-all` di Mac ini (Track H dan A terpisah pada salinan): 8 PASS, 7 FAIL (H1, H2, H3, H4, A4, A8, A9), tahap yang sama dengan MCFITUR-67. Bedanya di A4: dua titik baca baru (`tasks/mine` di `mc68Tasks`, `pengajuan` di `mc68Peng`) belum ditinjau manusia.
- Browser lokal: Koordinator dan Volunteer, desktop dan 375 px. Peran lain hanya lewat suite. Belum: data asli, HP asli, CI hosted.

## Menunggu persetujuan pemilik

- Digest `Fn`: `1bca48c4d74d59304b013f2c8d243e1ed330a205a634631c2e195157443b426f`; dua titik baca baru; pin esbuild; commit, push, PR; penggabungan dan pemasangan. MCFITUR-66 dan 67 sebaiknya digabung lebih dulu.
- Suite 68 belum didaftarkan di `scripts/run-feature-suites.mjs`.

## Rollback

Deploy ulang versi Cloudflare sebelumnya. Tidak ada data yang perlu dikembalikan.

## Teks untuk Notion (belum dimasukkan)

- Riwayat Perubahan: "25 Des 2026 — MCFITUR-68: kartu Beranda bisa dipencet, sambutan bergerak, nama sesuai profil."
- Permintaan Fitur: "Beranda interaktif"; Status **Siap Dites**; Menu Terkait "Lainnya"; Versi Rilis MCFITUR-68.
