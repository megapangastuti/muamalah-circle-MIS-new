# MCFITUR-63 — Notulensi proyek, kategori, dan filter

Status: **Ready for Testing** (belum di-commit, belum di-deploy). Branch `feature/mcfitur-63-notulensi-proyek`, berbasis `80a62c8`.
Menu terkait: `#/notulensi` [MC-A11], tab Agenda rapat proyek [MC-K03.rapat], tab Notulensi di halaman divisi.

## Penyebab bug "Notulensi tidak ditemukan"

Proyek menyimpan alamat Notion lengkap, misalnya `…/Rapat-Panitia-2026-12-17-<id>`. Tampilan menghapus semua tanda hubung lalu mengambil 32 karakter heksadesimal **pertama**, sehingga angka tanggal ikut terbaca dan ID-nya salah. Menu Notulensi mengirim ID langsung, jadi tidak terkena. Perbaikan: ID diambil dari **akhir** alamat (`mc62IdOf` di tampilan, `mc63UrlId` di server). Tes lama tidak menangkapnya karena alamat contohnya tanpa judul.

Dibuktikan dengan data buatan dan kode asli. Data produksi tidak dibuka.

## Keputusan pengguna (20 Des 2026)

| Siapa | Yang boleh dibaca |
| --- | --- |
| Koordinator, Pembina | semua notulensi |
| PIC, Staf | divisinya, dan proyek yang diikutinya |
| Anggota proyek, termasuk Volunteer | semua notulensi proyeknya |
| Volunteer di luar proyek | hanya rapat yang mengundangnya |
| Ketua rapat, notulen, undangan | rapat tersebut |
| Selain itu | ditolak server (403) |

- Hak tulis dan hak menunjuk notulen mengikuti aturan MCFITUR-62 dan kini berlaku sama untuk notulensi yang dibuka dari proyek.
- Jalur Pusat Data untuk notulensi ditutup bagi PIC dan Staf.
- Hanya Koordinator yang mengatur daftar kategori. Yang boleh mengatur notulen boleh memilih kategorinya.

## Yang berubah

- **Proyek dan menu sama:** endpoint, isi, dan hak yang sama. Notulensi lama tanpa catatan akses (`ntl:`) mengambil proyeknya dari daftar rapat proyek. Bila notulensi dihapus lalu dibuat ulang, tombol proyek membuka yang berlaku lewat `meet:<id>`.
- **Kategori:** otomatis (Divisi, Proyek, Koordinator, Umum) ditambah maksimal 30 kategori buatan Koordinator. Kategori hanya label dan tidak mengubah hak akses.
- **Daftar:** pencarian; filter divisi, proyek, kategori, status, dan rentang tanggal; urutan tanggal atau judul; tampilan kartu di ponsel. Tanggal yang tampil kini tanggal rapat, bukan tanggal pembuatan halaman.
- **Jalur lain:** `/api/page`, `/api/page/:d/blocks/:c`, dan `/api/db` tidak lagi memberi isi notulensi kepada PIC/Staf. Mereka tetap menerima pilihan kolom yang dipakai formulir rapat. Feed "Update" hanya memuat notulensi divisi sendiri.

Rute baru: `POST /api/notulensi/kategori` (`add`, `rename`, `remove`) dan `POST /api/notulensi/:id` dengan `action: "kategori"`.

Data: KV baru `ntlcat` = `[{id, name}]`; field opsional `cat` pada `ntl:<id>` dan `c` pada `ntlidx`. Skema dan opsi select Notion tidak berubah.

## Dampak permintaan (perkiraan dari kode, belum diukur di produksi)

- Daftar dan baca notulensi: tambah 1 baca KV (`ntlcat`).
- Notulensi lama tanpa `ntl:`: tambah baca daftar proyek saat dibuka.
- Notulensi terhapus yang dibuka dari proyek: tambah baca daftar proyek dan 1 `meet:`.
- `/api/page` dan `/blocks` untuk selain Koordinator/Pembina: pemeriksaan induk halaman Notion dijalankan sekali lagi.
- Tanpa polling atau timer baru. Tulis KV hanya saat kategori diubah.

## Pengujian (20 Des 2026, artefak `3f50f0462270f224b4d3bd27180e3174d138ee7aa0d3f403d8445e6e6160be07`, 1.530.425 byte)

- Suite mcfitur62: unit 110/110, skenario 14/14, mutan 35/35. Mencakup regresi bug, matriks per peran, dan upaya akses yang harus ditolak.
- Suite mcfitur61: unit 34/34, skenario 15/15, mutan 21/21.
- 22/22 suite wajib dan tes unit lulus.
- `verify-all --track all`: **8 PASS, 7 FAIL** (H1–H4, A4, A8, A9), P1 NOT APPLICABLE. Setelah AP-A dan AP-B diterapkan, daftar kegagalannya sama persis dengan `80a62c8` di Mac ini; Track A 11/11, call site 44/0.
- Browser lokal dengan data buatan: Koordinator (desktop dan ponsel 375 px), anggota proyek, dan relawan bukan anggota.
- Belum diuji: data dan Notion produksi, unggah foto dan simpan isi lewat browser, peran PIC/Staf/Pembina lewat browser (diuji lewat server pada suite), serta CI GitHub.

## Persetujuan pengguna

| Kode | Isi |
| --- | --- |
| AP-A (disetujui dan diterapkan 20 Des 2026) | `reviewedAssets.Fn` `a8bd22dc28e5…` → `50a50291f443715fea46417dc15b3ec08992c42259d13ca0450723ed22157554` (1.328.869 byte) |
| AP-B (disetujui dan diterapkan 20 Des 2026) | 2 call site baru, `docs/mcfitur63-approvals/AP-B-callsite-proposal.json`; `candidateFn` mengikuti AP-A |
| AP-C (belum) | Pin esbuild. Pin di `development` sudah tertinggal; PR #108 memperbaruinya, jadi nilai akhir dihitung setelah PR itu jelas |

## Keterbatasan

- Daftar menyimpan maksimal 60 orang per rapat. Undangan setelah itu dapat membuka notulensi, tetapi mungkin tidak melihatnya di daftar.
- Notulensi lama tanpa tanggal di judul maupun kolom Tanggal memakai tanggal pembuatan halaman.
- Di luar cakupan: `/api/page/:d/blocks/:c` tidak memeriksa apakah blok `c` milik halaman `d`. Untuk notulensi sudah ditutup, untuk halaman Notion lain belum.

## Rollback

Deploy ulang versi Cloudflare sebelumnya. KV `ntlcat` dan field `cat` diabaikan oleh versi lama, jadi tidak perlu dihapus.

## Teks untuk Notion (belum dimasukkan)

- Peta Fitur, Riwayat Perubahan: "20 Des 2026 — MCFITUR-63: tombol Notulensi di proyek bisa dibuka lagi; aturan sama dengan menu Notulensi; kategori, filter, dan urutan."
- Permintaan Fitur: Judul "Notulensi proyek, kategori, dan filter"; Status **Siap Dites**; Menu Terkait "Laporan & Rapat"; ID Fitur MC-A11, MC-K03.rapat; Versi Rilis MCFITUR-63.
