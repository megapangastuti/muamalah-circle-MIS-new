# MCFITUR-65 — Notifikasi penugasan ulang, teks email "Mati", dan notifikasi yang dikeluarkan

Status: **Ready for Testing** (belum di-deploy). Branch `fix/teks-email-mati` dari `development` `889a8ef`.
Menu terkait: `#/konten` [MC-U07], Notifikasi email, Beranda (check-in).

## Temuan dan perubahan

1. **Bug tag ulang di brief (laporan pemilik, 20 Des 2026).** Nama yang dilepas lalu dicentang lagi di form yang sama menghasilkan daftar yang sama dengan daftar awal, jadi form tidak mengirim apa pun dan server tidak mengirim notifikasi.
   - Form (`mc59Pick`, `mc59After`) kini mengingat nama yang dilepas, lalu mengirimnya sebagai `again` bila dicentang lagi.
   - Server (`mc59Assign`) memberi notifikasi kepada orang baru dan orang di `again` yang memang termasuk penugasan. Hak akses, cek `base` (409) dan target tidak berubah. Form versi lama tanpa `again` tetap diterima.
2. **Teks pilihan email "Mati"** disesuaikan dengan perilaku sejak MCFITUR-30: semua email notifikasi berhenti. Cara kirim tidak berubah.
3. **Notifikasi yang dikeluarkan** (pemilik menyerahkan pilihannya, 20 Des 2026):
   - Pengingat check-out di lonceng, yang ditulis tepat setelah check-in (MCFITUR-43). Pesan di layar saat check-in tetap ada.
   - Pengingat piket kajian di email harian. Sumber datanya sudah kosong karena fitur jadwal kajian dihapus, jadi pengingat ini memang tidak pernah terkirim.

## Dampak

- Check-in: satu tulis KV `notif:` lebih sedikit (dari kode; belum diukur di produksi).
- Lepas lalu centang lagi: satu request penugasan yang sebelumnya tidak terkirim, dengan satu tulis Notion dan notifikasi per orang.
- Skema Notion, kunci KV dan hak akses tidak berubah.

## Pengujian

- `alat-uji/mcfitur65/test-notifikasi.mjs --mutants`: 12 cek PASS, 3/3 mutan terdeteksi. Form diuji dengan kode asli dari `Fn`, server dengan Notion tiruan.
- 22/22 suite wajib, suite mcfitur64, `test-listener-lifecycle` dan tes unit: PASS. Suite mcfitur59: 40/40.
- Suite mcfitur43: 20/20 setelah satu skenario diubah. Skenario itu dulu mewajibkan pengingat check-out di lonceng; kini memastikan pengingat itu tidak ada, sesuai perubahan ini.
- Dua anchor di suite mcfitur59 disesuaikan dengan kode baru (syarat kirim form dan mutan `notify-everyone`).
- `verify-all --track all` di Mac ini: 9 PASS, 6 FAIL (H1, H3, H4, A4, A8, A9), P1 NOT APPLICABLE. `development` `889a8ef` yang dijalankan bersamaan gagal di enam tahap yang sama. Setelah AP-A dan AP-B diterapkan, daftar kegagalan sama persis dengan `889a8ef`; validator titik panggilan 44 PASS / 0 FAIL.
- Browser lokal (data contoh): teks "Mati" tampil benar. Alur lepas dan centang ulang belum dicoba di browser maupun di Notion asli.

## Persetujuan (disetujui pemilik 20 Des 2026, "Setujui ketiganya"; sudah diterapkan)

- **AP-A** digest `Fn` yang ditinjau: `18ef2e46…` menjadi `d8fbd38425ea780f0c008227cafa42065e4414146ec8b9ba30bf2374bb2fcd71` (`historical-only.json` dan `candidateFn` di `proposal-d-callsites.json`).
- **AP-B** satu titik panggilan `POST konten/:id/assign` diganti karena kini membawa `again`: `docs/mcfitur65-approvals/AP-B-callsite-proposal.json`.
- **AP-C** pin esbuild: production `8e1415a4b4d14d335c85602759de5a793763818d6365cef6da6286261f4e1a05` (1.529.942 byte), experimental `8c650c2877ea8422ea3da147f66469c90e5808dd9d7e9da3ffb86d95fb47594d` (1.455.243 byte).

## Rollback

Deploy ulang versi Cloudflare sebelumnya. Tidak ada data yang perlu dikembalikan.

## Teks untuk Notion (belum dimasukkan)

- Peta Fitur, Riwayat Perubahan: "20 Des 2026 — MCFITUR-65: penugasan konten yang dilepas lalu dicentang lagi kembali mengirim notifikasi; penjelasan email Mati diperbaiki; pengingat check-out di lonceng dikeluarkan."
- Permintaan Fitur: Judul "Perbaikan notifikasi penugasan konten"; Status **Siap Dites**; Menu Terkait "Email & Notifikasi", "Media"; ID Fitur MC-U07; Versi Rilis MCFITUR-65.
