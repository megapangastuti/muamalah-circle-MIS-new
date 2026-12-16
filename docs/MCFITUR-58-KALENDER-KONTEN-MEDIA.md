# MCFITUR-58 — Kalender & Konten Sosmed (divisi Media) [MC-U07], Lembar Kerja Saya [MC-U02]

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-push, belum di-deploy. Sudah diuji di browser lokal (data tiruan).

- Halaman baru: `#/konten` (**Kalender & Konten Sosmed**, kode fitur [MC-U07]).
- Halaman yang diubah: `#/kerja` (**Lembar Kerja Saya**, [MC-U02]).
- Branch: `feature/mcfitur-58-kalender-konten-media`, dibuat dari `development` `e3c5166` (13 Des 2026).

> **Revisi REC-02D (16 Des 2026) — menggantikan aturan izin di dokumen ini.** Owner menetapkan kebijakan izin yang lebih sempit (O-1 s.d. O-8). Bagian "Keputusan pemilik (13 Des)" untuk ubah/hapus, bagian Server, Pengujian 13 Des dan Risiko di bawah adalah catatan PR asli dan **tidak berlaku lagi**. Aturan yang berlaku:
>
> - **Koordinator:** tidak berubah (tambah, ubah, status, hapus, pulihkan).
> - **PIC Media:** tidak berubah (tambah, ubah semua kolom, status); **tidak** bisa hapus/pulihkan.
> - **Staff Media:** tambah (tidak berubah) + **ubah kolom tertentu dan status**: Content Title, Caption, Content Type, Type, Platform, Publish Date, Status, Template, Link Content Final, Link Bahan Konten. **Tidak** bisa mengubah Assignee, Nama Member, Topics (ditunda) atau kolom lain; **tidak** bisa hapus/pulihkan. Hanya berlaku bila identitas terverifikasi dari daftar akses di request itu.
> - **Relawan (Volunteer) dan Pembina Media, pengguna non-Media:** tidak ada izin baru; rute frontend relawan tidak dibuka.
> - Kolom "(lainnya)" **tidak** dibuat (O-7); bila nanti dibuat owner, Staff belum boleh mengubahnya tanpa persetujuan baru.
>
> Rincian teknis, tes (38/38) dan mutasi: `docs/REC-02D-PR68-INTEGRATION.md`. Fn final `862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd` (AE-ASSET-Fn, AP-A aktif sejak REC-02D Batch 3A). Verifikasi terfokus owner: 98/98 PASS. Suite ini menjadi suite wajib ke-17 (AP-D). Gate penuh, CI, dan UAT browser belum dilakukan; deployment HOLD. Topics tetap ditunda; perilaku menambah konten (Assignee/Nama Member) tidak berubah.

## Permintaan dan keputusan pemilik (13 Des 2026)

- Kalender konten sosial media dipisah dari Lembar Kerja menjadi **menu sendiri di sidebar**.
- Lembar Kerja divisi Media dibuat **sama seperti divisi lain**: tugas pribadi, tugas tim, dan tugas proyek.
- Konten dikelola **dari website**, tanpa membuka Notion: tambah, ganti status, ubah, hapus, bagikan.
- Konten bisa punya **beberapa** link konten final dan **beberapa** link bahan konten.
- Keputusan pemilik (13 Des 2026), atas pertanyaan yang diajukan:
  - **Ubah dan ganti status:** semua anggota Media (PIC, Staff, Relawan) dan Koordinator.
  - **Hapus:** semua anggota Media dan Koordinator. Konten yang dihapus masuk ke Trash Notion dan bisa dipulihkan dalam 30 hari.
  - **Banyak link:** tambah 2 kolom teks baru di database Notion **Content**. Link pertama tetap di kolom URL lama.
  - **Bagikan:** tombol **Salin link** konten. Penerima link harus login.

## Temuan (sebelum perubahan)

- Kalender konten (`ce()` di aset Fn) sudah punya tombol "Konten baru", "Ubah", dan "Hapus", lewat form generik `ke()` dan panel detail `wt()`.
- Tombol **Ubah** tidak muncul untuk Staff/Relawan Media. Penyebabnya:
  - `GET /api/db/<id>` (`src/legacy/31-legacy-Zo.js`) memberi `canEdit` hanya kepada level selain Staff/Volunteer/Pembina, kecuali database `tt`/`it`.
  - `PATCH /api/rows/<id>` menolak semua Staff/Pembina/Volunteer ("Hanya Koordinator/PIC yang bisa mengubah data").
- Tombol **Hapus** hanya untuk Koordinator: `qi()` (`src/legacy/28-legacy-zs.js`) tidak mengenal database Content.
- Menambah konten (`ya()`) sudah diizinkan untuk semua anggota Media.
- Kolom `Link Content Final` dan `Link Bahan Konten` bertipe `url`, jadi hanya muat satu link.

## Perubahan

### Server

- `src/legacy/28-legacy-zs.js`:
  - Fungsi baru `mcMedRow(user, dsId)`: benar bila pengguna anggota divisi Media (`divKey === "media"`, level apa pun) **dan** data source = Content (`mcMedC`).
  - `qi()` (izin hapus) memakai `mcMedRow`. Database lain tidak berubah.
- `src/legacy/31-legacy-Zo.js`:
  - `canEdit` di `GET /api/db/<id>` (dua tempat) ditambah `|| mcMedRow(t, d.id)`.
  - `PATCH /api/rows/<id>`: Staff/Pembina/Volunteer **divisi Media** membaca halaman dulu. Halaman yang sama dipakai ulang (tetap 1× `getPage`). Bila induknya Content, perubahan diizinkan. Untuk pengguna lain, urutan dan pesan penolakan **tidak berubah**, tanpa request Notion tambahan.
  - `DELETE /api/rows/<id>` dan pemulihan memakai `qi()`, jadi ikut aturan baru.
- `src/legacy/33-mc6-control-center.js`: label versi Pusat Kendali `MCFITUR-58`.

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (lewat `scripts/asset-fn.mjs`)

- Router: `#/konten` → `mc58Page()`, yang memakai ulang `ce()`. Alamat lama `#/kerja?m=konten` dialihkan ke `#/konten`.
- Sidebar:
  - Menu baru **Kalender & Konten Sosmed** di grup Utama (`mc58Nav()`: Koordinator dan anggota Media, bukan relawan V).
  - Submenu divisi Media: label menjadi "Lembar kerja divisi", ditambah tautan **Kalender & Konten Sosmed**.
- Lembar Kerja: tab "Kalender & Social Media Content" dihapus dari ketiga tampilan Lembar Kerja Divisi (`_d`, tampilan pilih divisi Koordinator, `Ds`). Tab default menjadi "Tugas tim".
  - Tab **Social Media Content** di halaman divisi Media (`#/divisi/media?tab=konten`) **tetap ada**.
- Kalender konten (`ce()`):
  - Kartu papan punya pilihan status cepat (`mc58Sel`/`mc58Bind`). Klik pilihan tidak membuka panel detail. Ganti status = 1× `PATCH /api/rows/<id>`, lalu papan dimuat ulang.
  - Panel detail (`mc58Show`) ditambah tombol **🔗 Salin link** (`#/konten?id=<id>`). Link itu membuka panel konten (`mc58Open`) lalu membersihkan alamat.
  - Tampilan "All Platform" ikut menampilkan kolom `(lainnya)` bila ada.
- Form tambah/ubah generik `ke()` memanggil `mc58Links()`, yang **hanya aktif untuk database Content**:
  - Kolom `Link Content Final (lainnya)` / `Link Bahan Konten (lainnya)` disembunyikan. Di bawah kolom URL utama muncul daftar link tambahan dengan tombol **＋ Tambah link** dan ✕.
  - Nilainya disimpan satu link per baris di kolom teks tersebut.
  - Bila kolom `(lainnya)` belum ada di Notion, form berjalan seperti sebelumnya (tanpa tombol tambah link).
- Repliz: `gs()` ikut mengirim link final tambahan sebagai media.
- Kode fitur `"konten": ["U07", "Kalender & Konten Sosmed"]`, nama halaman analitik/online, teks Panduan, popup "Yang baru" `v:"58"`.

## Yang harus dilakukan pemilik di Notion (belum dilakukan)

Di database **Content** (Kalender Konten Media, `collection://dbc66c05-68f8-829d-b1a6-8728a27584d4`) tambahkan 2 kolom bertipe **Text**, dengan nama persis:

1. `Link Content Final (lainnya)`
2. `Link Bahan Konten (lainnya)`

Kolom lama tidak diubah. Sebelum kolom ini ada, fitur banyak link tidak muncul, tetapi fitur lain tetap berjalan.

## Dampak terhadap performa (estimasi, tidak diukur di produksi)

- Tidak ada polling atau timer baru. Tidak ada operasi KV baru.
- Ganti status dari kartu: 1 request Worker → `getPage` + `getDataSource` + `updatePage` (sama dengan "Ubah" lewat form), lalu 1 query ulang database Content dan Topics (sama seperti setelah simpan form).
- Membuka `#/konten`: sama dengan membuka tab kalender konten sebelumnya (2 query).
- Pengguna non-Media: tidak ada request Notion tambahan.

## Pengujian (13 Des 2026, macOS, Node v24.14.0, mock saja)

- `alat-uji/mcfitur58/test-kalender-konten.mjs` **5/5 PASS**:
  - `flags`: Staff/Volunteer-level/PIC Media + Koordinator dapat `canEdit`/`canDelete` di Content; Topics tidak berubah.
  - `patch`: anggota Media ganti status (1 baca halaman); Staff non-Media ditolak tanpa request Notion; Topics ditolak.
  - `delete`: hapus ke trash dan pulihkan; non-Media dan Topics ditolak.
  - `helpers` dan `frontend`.
- Regresi `mcfitur43`–`mcfitur48` PASS; unit 4/4.
- local-dev smoke (dengan `TMPDIR` di-resolve): Phase 1 83 PASS / 0 FAIL / 2 NOT VERIFIED, Phase 2 60 PASS / 0 FAIL / 1 NOT VERIFIED. Tanpa resolve, R7/R8 gagal karena path `/private/var` di macOS.
- `alat-uji/mcfitur48/test-drive-proyek.mjs`: assertion label versi diubah dari "tepat MCFITUR-48" menjadi "MCFITUR-48 atau lebih baru", sama dengan pola tes 44–47. Ini diperlukan karena label versi dinaikkan; **perlu ikut direview**.
- verify-all macOS: 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE. Daftar kegagalan **identik** dengan `development` `e3c5166` di mesin ini (keterbatasan gzip OS 19 di macOS). CI Linux belum dijalankan untuk branch ini; di `development` CI Linux sudah gagal di A4 sebelum perubahan ini.
- Uji browser lokal sebagai Koordinator, dengan data Content tiruan yang disuntikkan di browser (server lokal tidak punya database Content):
  - menu sidebar, halaman `#/konten`, statistik, dan papan tampil;
  - ganti status dari kartu → 1 PATCH, kartu pindah kolom;
  - klik pilihan status tidak membuka panel; panel detail punya Salin link / Hapus / Ubah;
  - Salin link → `…#/konten?id=<id>`, dan link tersebut membuka panel konten yang benar;
  - form Ubah: link tambahan tampil, bisa ditambah dan dihapus; nilai terkirim benar (link pertama di kolom URL, sisanya di kolom `(lainnya)`);
  - `#/kerja?m=konten` → `#/konten`; popup "Yang baru" v58 tampil.
- **Belum diverifikasi:** login sebagai Staff/Relawan Media di browser (identitas uji lokal tidak ada yang anggota Media; izinnya dicek di tes otomatis), Notion dan Repliz asli, tampilan HP.

## AE-ASSET-Fn

Aset Fn berubah, jadi butuh review manusia. Digest Fn terdekode kandidat PR asli: `a257c10ecd0d9bd80763a41b12c41745335d5874ad4c1b88c399ffb348485049` (base lama, tidak berlaku). Kandidat REC-02D: `862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd` (AP-A aktif, `REC-02D-AP-A-OWNER-APPROVAL-2026-12-16`).

## Risiko dan keterbatasan

- ~~Semua anggota Media (termasuk Relawan) bisa mengubah dan menghapus semua konten.~~ Digantikan REC-02D (lihat revisi di atas).
- ~~`PATCH /api/rows` untuk Content menerima semua kolom yang bisa diedit form.~~ REC-02D: Staff Media hanya kolom allowlist; PIC/Koordinator tidak berubah.
- MCFITUR-57 (PR #67, belum digabung) juga mengubah `src/legacy/28-legacy-zs.js`, di bagian lain. Branch yang digabung belakangan perlu memeriksa konflik.

## Rollback

- Source: kembalikan `src/legacy/11-asset-Fn-app-js.js`, `28-legacy-zs.js`, `31-legacy-Zo.js`, `33-mc6-control-center.js` dan `alat-uji/mcfitur48/test-drive-proyek.mjs` ke `e3c5166`, hapus `alat-uji/mcfitur58/`, lalu build ulang.
- Produksi: versi Worker sebelumnya lewat Cloudflare *Deployments → Rollback*.
- Kolom Notion `(lainnya)` boleh dibiarkan; versi lama tidak membacanya.

## Notion (Peta Fitur / Permintaan Fitur)

Belum diperbarui. Usulan isi:

- Peta Fitur: baris baru di **🆕 Riwayat Perubahan**, serta baris menu **Kalender & Konten Sosmed** di **📋 Daftar menu website dan tempat datanya** (data: database Content).
- Permintaan Fitur: 1 record MCFITUR-58.
  - Status: **Siap Dites**.
  - Menu Terkait: **To Do / Jobdesk / Report**. Tidak ada opsi "Media", dan opsi baru tidak ditambahkan otomatis.
  - ID Fitur: `MC-U07`, `MC-U02`.
  - Versi Rilis: MCFITUR-58.
