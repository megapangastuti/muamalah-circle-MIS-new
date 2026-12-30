# MCFITUR-70 — Gabung rapat untuk undangan, kartu Agenda terdekat [MC-A03]

Status: **Ready for Testing** (belum di-commit, belum di-deploy). Diminta pemilik 30 Des 2026 di thread proyek.

Folder ini salinan biasa (tanpa `.git`) dari worktree `mcfitur68`, jadi berisi MCFITUR-66, 67, 68 dan perubahan ini. Pekerjaan database donatur/sponsor **tidak** ada di sini.
`app.js` dan `app.css` production pada 30 Des 2026 sama persis dengan MCFITUR-68.

## Temuan

- Undangan dengan email yang sama persis dengan email login sudah mendapat link sebelum perubahan ini (diuji offline). Jadi penyebab di data asli **belum terbukti**; kalender dan Notion asli tidak dibaca.
- Celah yang terbukti di kode: alamat yang ditulis berbeda (varian Gmail, alias dari Google) tidak dikenali; agenda proyek dan rapat Zoom lanjutan tidak mengenali email Notion; pembuat rapat yang bukan peserta tidak mendapat link di Beranda; halaman Rapat relawan hanya memuat rapat proyek; link yang disembunyikan tidak diberi keterangan.
- Zoom dibuat dengan `waiting_room: true` dan `join_before_host: false`: peserta tetap menunggu host. Tidak diubah, perlu keputusan pemilik.

## Perubahan

- `mc70Mail`, `mc70Invited`, `mc70Allow` (`src/legacy/14-legacy-t.js`), dipakai di `calendar`, `agenda`, rapat proyek, dan Zoom lanjutan.
- Daftar undangan tersimpan (`meet:<id>`) hanya dipakai bila jumlah tamu di Google tidak berkurang. Batasan: bila satu tamu diganti tamu lain langsung di Google Calendar, tamu lama masih dikenali.
- Tampilan Daftar memakai kartu Beranda; judul membuka detail. Bulan, Minggu, Hari, dan filter tetap.
- Halaman Rapat relawan mendapat kartu Agenda terdekat.

## Dampak

Tidak ada tulis KV atau timer baru. Baca KV `meet:` hanya untuk rapat website yang linknya akan disembunyikan. Halaman Rapat relawan menambah satu baca `calendar`.

## Pengujian (data contoh)

- `alat-uji/mcfitur70/test-gabung-rapat.mjs`: semua lulus.
- Suite fitur lama lulus, kecuali `rec01/test-validator-proposals.mjs` (membandingkan dengan Git HEAD, sedangkan folder ini tanpa `.git`; dugaan penyebab, belum diuji di worktree Git).
- `run-unit-tests` tidak dijalankan.
- `verify-all --track all`: 8 PASS, 7 FAIL (H1–H4, A4, A8, A9), tahap yang sama dengan catatan MCFITUR-68.
- Browser lokal: Koordinator (desktop) dan Volunteer (375 px). PIC, Staff, Pembina lewat suite. Tombol panah geser kartu dan HP asli belum dipastikan.

## Menunggu persetujuan

Digest `Fn` `3a53ad90d1c6b54c1aac2bc3c875af1a02a5b9b4f004fff6ea6336b142453260`; branch, commit, PR; pendaftaran suite 70; pembaruan Notion.

## Teks siap tempel untuk Notion (belum dimasukkan)

- Nama: Gabung rapat untuk semua undangan dan kartu Agenda terdekat
- Status: Siap Dites. Menu Terkait: Laporan & Rapat
- Isi: Peserta yang diundang bisa membuka link rapat dari Beranda dan Rapat & Agenda. Yang tidak diundang melihat keterangan bahwa link khusus peserta. Daftar Agenda terdekat memakai kartu seperti Beranda.

## Rollback

Cloudflare, Deployments, lalu Rollback ke versi sebelumnya. Tidak ada data yang perlu dikembalikan.
