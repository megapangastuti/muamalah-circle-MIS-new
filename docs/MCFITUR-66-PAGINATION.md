# MCFITUR-66 — Pagination untuk tabel dan daftar panjang

Status: **Ready for Testing** (belum di-commit, belum di-deploy). Branch `feature/mcfitur-66-pagination` dari `development` `83d7fe5`.
Permintaan pemilik 25 Des 2026: semua halaman dengan tabel atau daftar tugas panjang, untuk semua level, memakai halaman, bukan gulir panjang.

## Perubahan

- Satu modul pager di `Fn` (`mc66*`). Tabel dan daftar lebih dari 10 baris dibagi 10 per halaman (pilihan 25 atau 50, diingat di browser). Papan tugas: 6 kartu per kolom; tombol "Tampilkan N lagi" di papan diganti.
- Hanya tampilan: semua baris tetap ada di halaman, jadi pencarian, filter, ekspor, dan "pilih semua" memakai semua data. Cetak tetap memuat semua baris.
- Filter, pencarian, atau urutan lain kembali ke halaman 1; menyimpan satu baris tidak memindahkan halaman.
- Jurnal: satu transaksi tidak terpotong. Laporan keuangan tetap utuh.
- Tidak dibagi: isi formulir, tabel hak anggota proyek, Mode Panggung, kalender, tabel hak akses menu, dan Feedback (sudah punya "Lihat lainnya").
- Tombol dokumen proyek "Pilih semua yang tampil" menjadi "Pilih semua hasil". Popup "Yang baru" dan label versi: MCFITUR-66.

## Dampak

Tanpa request, KV, Notion, timer, atau listener global baru (dari kode dan suite). Satu MutationObserver; tidak ada perubahan DOM saat halaman diam.

## Pengujian (data contoh)

- `alat-uji/mcfitur66/test-pagination.mjs --mutants`: 18/18 cek, 8/8 mutan terdeteksi.
- 30/30 suite fitur (dijalankan satu per satu), tes unit 37/37, listener lifecycle 22/22.
- Cek versi di suite mcfitur65 kini menerima versi 65 atau lebih baru.
- `verify-all --track all` di Mac ini: 8 PASS, 7 FAIL (H1, H2, H3, H4, A4, A8, A9), P1 NOT APPLICABLE. Klon bersih `83d7fe5` di Mac yang sama gagal di tujuh tahap yang sama. Selisih satu-satunya: digest `Fn` baru yang menunggu persetujuan (AP-A).
- Browser lokal: Notulensi, Lembar Kerja (Papan, Daftar, Tabel, Timeline), database, check-in, proyek, Volunteer di layar 375 px. Pengajuan dan jurnal keuangan belum dicoba dengan halaman aslinya (jurnal: tabel tiruan).
- Belum: data asli, browser di HP asli, CI hosted.

## Menunggu persetujuan pemilik (belum diterapkan)

- **AP-A** digest `Fn` yang ditinjau: `d8fbd384…` menjadi `53dc3257eb82c70be222d756b5bb98caed114602a51cb51f644cf778cff61b13` (`historical-only.json` dan `candidateFn` di `proposal-d-callsites.json`).
- **AP-B** pin esbuild: production `3717ac8b99725207bfe31af46c868807a58a42e83b16138a37f4e3ee07527109` (1538922 byte); experimental: `8f5995e31e631922b6e05c1eb08e9d656c40f9f9067e20be254b8676ea1cd6dd` (1461798 byte).

## Rollback

Deploy ulang versi Cloudflare sebelumnya. Tidak ada data yang perlu dikembalikan.

## Teks untuk Notion (belum dimasukkan)

- Peta Fitur, Riwayat Perubahan: "25 Des 2026 — MCFITUR-66: tabel dan daftar panjang dibagi per halaman (10/25/50 baris; papan tugas 6 kartu per kolom)."
- Permintaan Fitur: Judul "Pagination di semua tabel dan daftar tugas"; Status **Siap Dites**; Menu Terkait "To Do / Jobdesk / Report", "Laporan & Rapat", "Lainnya"; Versi Rilis MCFITUR-66.
