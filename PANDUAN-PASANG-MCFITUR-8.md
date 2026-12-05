# Panduan pasang Pop-up Sambutan, Visi & Misi (MCFITUR-8b)

File yang dipasang: **worker-v2-MCFITUR-8b.js**. File ini sudah berisi semua fitur sebelumnya, termasuk MCFITUR-7 (kode ID) dan halaman /admin.

## Langkah pasang
1. Buka **Cloudflare** → **Workers & Pages**, lalu klik Worker website MIS.
2. Klik **Edit code**.
3. Hapus semua isi editor, lalu tempel seluruh isi `worker-v2-MCFITUR-8b.js`.
4. Klik **Deploy**.

Kalau `ADMIN_PIN` dan cron `0 * * * *` belum dibuat, lihat `PANDUAN-PASANG-ADMIN-MCFITUR-6b.md` langkah 2 dan 4.

## Di mana mengubah teksnya
- **Notion:** halaman **📜 Sambutan, Visi & Misi (pop-up Dashboard)**, di dalam **Sistem Website**.
  - Ubah teksnya langsung di sana. Website membaca ulang sekitar setiap 5 menit.
  - Judul bagian **Kata Sambutan**, **Visi**, dan **Misi** jangan diganti namanya.
- **Pusat Kendali:** https://dashboard.muamalahcircle.my.id/admin#sambutan, tab **📜 Sambutan, Visi & Misi** (MC-X13). Yang bisa diatur:
  - Nyala/mati pop-up.
  - Kapan muncul:
    - **sekali sehari** (bawaan)
    - **setiap sesi**
    - **sekali saja** (muncul lagi kalau isinya diubah)
  - Judul pop-up.
  - Sumber teks: dari halaman Notion, atau ditulis langsung di admin.

## Siapa yang melihat pop-up
Semua akun: **Koordinator, PIC divisi, Staff divisi, Pembina, dan Relawan**. Relawan melihatnya di Beranda Ruang Relawan.

## Coba
1. Buka https://dashboard.muamalahcircle.my.id, lalu muat ulang (Ctrl/Cmd + Shift + R). Pop-up sambutan muncul di Beranda.
2. Klik **Bismillah, mulai bekerja**. Pop-up tidak muncul lagi hari itu.
3. Strip **🌙 Sambutan, Visi & Misi** di Beranda → **Baca**. Isinya sama dengan pop-up.
4. Ingin melihat lagi kapan saja? Klik nama Anda di kanan atas → **🌙 Sambutan, Visi & Misi**.
