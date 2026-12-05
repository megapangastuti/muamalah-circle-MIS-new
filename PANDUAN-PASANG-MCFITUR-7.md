# Panduan pasang Kode ID & Link Fitur (MCFITUR-7)

Pasang file **worker-v2-MCFITUR-7.js**. File ini sudah berisi semua fitur lama, termasuk halaman `/admin` (MCFITUR-6b).

## Langkah pasang
1. Buka **Cloudflare** → **Workers & Pages**, lalu klik Worker website MIS.
2. Klik **Edit code**.
3. Hapus semua isi editor, lalu tempel seluruh isi `worker-v2-MCFITUR-7.js`.
4. Klik **Deploy**.

Kalau MCFITUR-6b **belum** Anda pasang, lakukan juga langkah 2–4 di `PANDUAN-PASANG-ADMIN-MCFITUR-6b.md`:
- rahasia `ADMIN_PIN`
- domain
- cron `0 * * * *`

Langkah 1 di panduan itu tidak perlu, karena file 7 sudah menggantikannya.

## Cara pakai
- **Di dashboard:** setiap halaman punya tombol kecil **🔗 MC-…** di kanan atas, di sebelah nama Anda.
  - Klik tombol itu, maka ID dan link halaman tersalin.
  - Di HP, tombolnya hanya ikon 🔗.
- **Di /admin:** tombol 🔗 ada di sebelah judul setiap tab. Tab **Menu & Fitur** juga menampilkan ID setiap menu.
- **Contoh hasil salinan:**
  ```
  [MC-D03.jobdesk] Divisi Program › jobdesk
  https://dashboard.muamalahcircle.my.id/#/divisi/program?tab=jobdesk
  ```
- **Tempel hasil salinan** di tabel **Permintaan Fitur** Notion:
  - kolom **ID Fitur** dan **Link Halaman**
  - atau langsung ke chat Claude.
- **Daftar lengkap semua ID** ada di Notion → **Peta Fitur** → bagian **🔗 Kode ID & link setiap fitur**.

## Coba
1. Setelah Deploy, buka dashboard, lalu muat ulang halaman (Ctrl/Cmd + Shift + R).
2. Klik tombol **🔗 MC-…**. Akan muncul pesan "ID & link fitur disalin ✓".
3. Tempel di mana saja untuk memastikan isinya tersalin.
