# Panduan pasang Pusat Kendali `/admin` (MCFITUR-6b)

File yang dipasang: **worker-v2-MCFITUR-6b.js**. File ini sudah berisi semua fitur lama ditambah halaman admin.

Hasilnya: **https://dashboard.muamalahcircle.my.id/admin**. Halaman ini terpisah dari landing page dan dashboard, dan dibuka dengan PIN.

---

## Langkah 1 — Pasang kode baru
1. Buka **Cloudflare** → **Workers & Pages**, lalu klik Worker website MIS.
2. Klik **Edit code**.
3. Hapus semua isi editor (Ctrl/Cmd + A, lalu Delete).
4. Buka file `worker-v2-MCFITUR-6b.js`, salin seluruh isinya, lalu tempel ke editor.
5. Klik **Deploy**.

## Langkah 2 — Buat PIN admin (sekali saja)
1. Di Worker yang sama, buka **Settings** → **Variables and Secrets** → **Add**.
2. Isi kolomnya:
   - **Type**: `Secret`
   - **Variable name**: `ADMIN_PIN`
   - **Value**: PIN pilihan Anda, minimal 6 angka/huruf. Jangan pakai tanggal lahir.
3. Klik **Deploy**.

> Setelah masuk, PIN bisa diganti dari menu **🔑 Keamanan & PIN** di dalam admin.

## Langkah 3 — Pastikan domain mengarah ke website ini
- Buka **https://dashboard.muamalahcircle.my.id**. Kalau yang muncul landing page Muamalah Circle, langkah ini **sudah beres**. Lanjut ke Langkah 4.
- Kalau belum muncul:
  1. Buka Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
  2. Ketik `dashboard.muamalahcircle.my.id`, lalu klik **Add domain**.
  3. Tunggu ± 5 menit.

  Syarat: domain `dashboard.muamalahcircle.my.id` sudah terdaftar di akun Cloudflare yang sama.

## Langkah 4 — Jadwal tiap jam (untuk pengingat "6 jam sebelum deadline")
1. Buka Worker → **Settings** → **Trigger Events** (bisa juga bernama **Triggers** / **Cron Triggers**) → **Add** → **Cron Triggers**.
2. Isi `0 * * * *` (artinya: setiap jam, di menit ke-0).
3. Klik **Add**.

Jadwal lama (`0 0 * * *` dan jadwal cadangan) **jangan dihapus**.

## Langkah 5 — Coba
1. Buka **https://dashboard.muamalahcircle.my.id/admin**.
2. Masukkan PIN, lalu klik **Masuk**.
3. Buka **🩺 Kondisi Sistem**. Notion dan KV harus berstatus ✓.
4. Buka **⏰ Email & Pengingat**, lalu klik **👀 Uji H-7/H-2**. Uji ini hanya menghitung dan tidak mengirim email apa pun.

---

## Isi halaman admin

| Tahap | Menu | Kegunaan |
|---|---|---|
| 1 | 🩺 Kondisi Sistem | Cek Notion, Google, KV, rahasia, dan error terakhir. Tombol segarkan data. |
| 1 | 🧭 Menu & Fitur | Nyalakan/matikan menu, ganti nama dan ikon menu. |
| 1 | 🗃️ Database | Cek kesehatan 102 database/halaman Notion. Alihkan ke database lain dengan menempel link. |
| 1 | 💾 Cadangan | Cadangan otomatis setiap ada perubahan, pulihkan dengan 1 klik, unduh/unggah file. |
| 2 | 👥 Pengguna | Tambah/ubah anggota, atur level/divisi/peran, aktifkan/nonaktifkan. Langsung tersimpan ke Notion "Akses Website". |
| 2 | 🔐 Hak Akses Menu | Centang menu yang boleh dibuka tiap peran (PIC, Staff, Volunteer, Pembina, Bendahara). |
| 2 | 🏢 Divisi | Ganti nama tampilan, ikon, dan folder Google Drive tiap divisi. |
| 2 | 🌐 Landing Page | Ubah judul, tentang, visi-misi, program, angka, kabar, kontak, dan bagian yang tampil. |
| 3 | ⏰ Email & Pengingat | Nyala/matikan email otomatis, pengingat deadline **H-7, H-2, 6 jam sebelum**, jam batas check-in, mode notifikasi. |
| 3 | 📜 Log Aktivitas | Siapa masuk admin, PIN salah, perubahan apa saja, error website, dan riwayat aktivitas anggota. |
| 3 | 📈 Statistik | Kunjungan per hari, fitur terpopuler, keaktifan tiap anggota. |
| — | 🔑 Keamanan & PIN | Ganti PIN, dan atur siapa yang boleh membuka Pusat Kendali dari dalam dashboard. |

## Keamanan
- Sesi login berlaku 8 jam.
- Jika PIN salah 5×, perangkat itu dikunci 15 menit.
- Jika ada lebih dari 30 percobaan salah dalam 1 jam, halaman admin dikunci sementara untuk semua perangkat.
- Setiap tindakan tercatat di **Log Aktivitas**.
- PIN disimpan teracak, tidak tersimpan apa adanya. PIN juga tidak ikut dalam file cadangan.

**Lupa PIN?** Buka Cloudflare → **Storage & Databases** → **KV** → namespace website → cari kunci `admin_pin` → **Delete**. Setelah itu PIN kembali ke rahasia `ADMIN_PIN`. Kalau rahasia itu juga lupa, ganti nilainya di **Variables and Secrets**.

## Kenapa menu "Pusat Kendali" di dashboard kemarin tidak muncul?
Kemungkinan besar file MCFITUR-6 belum di-*deploy*, atau browser masih memakai tampilan lama (tersimpan ± 5 menit). Menu di dashboard itu juga hanya muncul untuk Koordinator atau operator.

Sekarang Anda cukup memakai **/admin** dengan PIN, jadi menu di dashboard tidak wajib.
