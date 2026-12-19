# MCFITUR-64 — Menu Kalender & Konten Sosmed di submenu Divisi Media

Status: **Ready for Testing** (belum di-deploy). Branch `fix/menu-konten-divisi-media`, berbasis `8d39796` (MCFITUR-63), lalu digabung dengan `development` `d23f995`. PR #111.
Menu terkait: `#/konten` [MC-U07], submenu Divisi Media [MC-D04].

## Keputusan pengguna (20 Des 2026)

- Koordinator: menu dihapus dari grup Utama, cukup di submenu Divisi Media.
- PIC dan Staff Media: tetap seperti sebelumnya (grup Utama dan submenu).

## Perubahan

- `src/legacy/11-asset-Fn-app-js.js`: `mc64InDiv()` menyaring entri `#/konten` dari sidebar Koordinator, pada tampilan pertama (`Bs`) maupun sidebar akhir (`Cl`). Bila divisi Media tidak ada di daftar divisi, entri tetap di grup Utama agar halaman bisa dijangkau.
- Submenu Media terbuka saat sidebar digambar di `#/konten` (Koordinator saja), kecuali pernah ditutup manual.
- Info "Yang baru" v64. `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-64`.
- Tidak berubah: rute, link lama, pencarian menu, isi halaman, hak akses, data, dan jumlah permintaan ke server. Menu yang disematkan sendiri tetap tampil di "Disematkan".

## Pengujian (artefak `4655e9829c5f8d7f47d7f1080db4016798726d8d7682c47d4a42269e342eea82`, 1.530.733 byte)

- `alat-uji/mcfitur64/test-menu-konten.mjs --mutants`: 11/11 pemeriksaan, 7/7 mutan. Belum didaftarkan sebagai suite wajib (perlu persetujuan).
- 22/22 suite wajib dan tes unit lulus, dijalankan di klon terpisah dengan artefak yang sama.
- `verify-all --track all`: **8 PASS, 7 FAIL** (H1–H4, A4, A8, A9), P1 NOT APPLICABLE. Setelah AP-A diterapkan, daftar kegagalannya sama persis dengan `8d39796` di Mac ini; Track A 11/11.
- Browser lokal dengan data buatan: Koordinator. Belum diuji lewat browser: PIC/Staff Media. Belum diuji: produksi dan CI GitHub.

## Persetujuan pengguna

| Kode | Isi |
| --- | --- |
| AP-A (disetujui dan diterapkan 20 Des 2026) | `reviewedAssets.Fn` dan `candidateFn`: `50a50291f443715fea46417dc15b3ec08992c42259d13ca0450723ed22157554` → `18ef2e46eac8f56bbe6313ac9ae76dd85d15d5697186003164107beb0415d4ed` (1.329.437 byte) |
| AP-B (disetujui dan diterapkan 20 Des 2026) | Pin esbuild: produksi `4655e982…` (1.530.733 byte), eksperimen `a97105144b11d325c92ce96a454caa38cea06497a58ab19e9dcb521d491a7112` (1.456.171 byte). Cara hitung yang sama menghasilkan nilai CI untuk MCFITUR-63 |

## Rollback

Deploy ulang versi Cloudflare sebelumnya. Tidak ada data yang berubah.

## Teks untuk Notion (belum dimasukkan)

- Peta Fitur, Riwayat Perubahan: "20 Des 2026 — MCFITUR-64: untuk Koordinator, menu Kalender & Konten Sosmed pindah ke submenu Divisi Media."
- Permintaan Fitur: Judul "Menu Kalender & Konten Sosmed di submenu Divisi Media"; Status **Siap Dites**; Menu Terkait "Media"; ID Fitur MC-U07, MC-D04; Versi Rilis MCFITUR-64.
