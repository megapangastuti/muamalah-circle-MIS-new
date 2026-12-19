# MCFITUR-62 — Notulensi sepenuhnya di website

Status: **Ready for Testing** (belum di-commit, belum di-deploy). Branch `feature/mcfitur-62-notulensi-website`, berbasis `cf1cf57` (PR #91, MCFITUR-61 fix).

## Tujuan (permintaan owner, 17 Des 2026)

Membaca, menulis dan melihat notulensi rapat semua divisi dan semua proyek langsung di website, tanpa membuka Notion. Yang menulis adalah akun yang ditunjuk ketua rapat.

## Keputusan owner (17 Des 2026)

| Topik | Keputusan |
| --- | --- |
| Hak lihat | Sesuai divisi/proyek: anggota divisi (kecuali Volunteer), anggota proyek, peserta undangan rapat; Koordinator & Pembina melihat semua |
| Hak tulis | Ketua rapat (pembuat rapat) + notulen yang ditunjuk ketua + Koordinator |
| Foto dokumentasi | Diunggah ke halaman notulensinya di Notion (Notion file upload API), maks. 5 MB, JPG/PNG/WEBP/GIF |
| Pilihan teknis lain | Owner menyetujui semua rekomendasi ("pilihan dengan rekomendasi kamu itu aku setuju semua") — **kecuali** persetujuan AP-A/AP-B/AP-C, yang tetap diminta satu per satu |

## Yang dibuat

Backend: fragment baru `src/legacy/27-mc62-notulensi-web.js`, didaftarkan setelah `27-mc61-notulensi-format.js` di `manifest.json`, dan dipanggil dari `Zo` (fragment 31) untuk `r === "notulensi"`.

| Rute | Fungsi |
| --- | --- |
| `GET /api/notulensi` | daftar notulensi yang boleh dilihat (query `Notulensi Rapat`, cache isolate 120 s) |
| `GET /api/notulensi/:id` | isi terstruktur format MCFITUR-61 (kepala, pembahasan, kesimpulan, kehadiran, foto) + `canEdit`/`canAssign`; halaman format lama → tampilan baca saja (`blocks`) |
| `POST /api/notulensi/:id` `{action:"save"}` | menulis baris tabel (PATCH `table_row`, append bila baris bertambah), deteksi konflik dengan hash isi (409) |
| `POST /api/notulensi/:id` `{action:"notulen"}` | ketua/Koordinator menunjuk notulen (maks. 20 email), notifikasi in-app ke notulen baru |
| `POST /api/notulensi/:id/foto` | unggah foto ke Notion lalu tambah blok gambar di halaman |

Data:
- Notion: tetap database **Notulensi Rapat** (`Ee`). Tidak ada database, properti atau opsi select baru.
- KV baru (hanya untuk notulensi baru, ditulis saat notulensi dibuat atau notulen ditunjuk):
  - `ntl:<pageId>` = `[meta]` (judul, tanggal, divisi, proyek, ketua, peserta, notulen). Disimpan sebagai list satu elemen agar bisa dibaca dengan `mc35ReadList` yang sudah ada.
  - `ntlidx` = indeks daftar (maks. 300 entri; turunan, bukan sumber kebenaran). Gagal dibaca → tidak ditulis ulang.
- Pembuatan notulensi di `POST /api/meetings` (fragment 31) dan `POST /api/meetings/:id/notulensi` action create (fragment 27) kini juga menyimpan `ntl:`.
- Feed "Update" mengarah ke `#/notulensi?id=…`, bukan `#/page/…`.

Frontend (Fn, `src/legacy/11-asset-Fn-app-js.js`):
- Menu **📒 Notulensi** (`#/notulensi`, ID fitur A11) di sidebar staf dan relawan.
- Pop-up baca, editor, unggah foto, atur notulen.
- Tombol "Buka Notulensi" (hasil buat rapat), kotak notulensi rapat, dan tombol notulensi rapat proyek tidak lagi membuka notion.so, melainkan pop-up website.
- Tab Notulensi di halaman divisi memakai daftar website.
- Tanpa listener global baru: tombol memakai `onclick="return mc62Go(this)"`.

## Batasan yang diketahui

- Website tidak menghapus isi Notion: baris pembahasan yang "dihapus" dikosongkan, foto yang sudah diunggah tidak bisa dihapus dari website.
- Notulensi format lama (sebelum MCFITUR-61) hanya bisa dibaca.
- Notulensi proyek yang dibuat **sebelum** MCFITUR-62 tidak punya `ntl:`:
  - di daftar, tetap terlihat bagi anggota proyek bila tautannya tersimpan di rapat proyek (`notulensiUrl`);
  - saat dibuka, hanya Koordinator, Pembina dan anggota divisi berlabel yang bisa membukanya.
- Notulensi lama tanpa `ntl:` tidak punya ketua tercatat. Hanya Koordinator yang bisa menulis atau menunjuk notulen (penunjukan oleh Koordinator membuat `ntl:` baru).
- URL foto dari Notion berlaku sekitar 1 jam. Pop-up selalu memuat URL baru saat dibuka.
- Perkiraan beban (tidak diukur): membuka pop-up = 1 Worker request, 6 request Notion, 1 baca KV. Simpan = sekitar 11 baca Notion + 1 PATCH per baris yang berubah.

## Pengujian (lokal, macOS)

- `alat-uji/mcfitur62/test-notulensi-web.mjs`: unit 55/55, skenario artefak 6/6, mutan 21/21. Didaftarkan sebagai suite wajib ke-22 (AP-D).
- 22/22 suite wajib + `mcfitur50` PASS; unit 16/16.
- verify-all: A1–A3, A5–A7, A10, A11 PASS; H1–H4, A8, A9 FAIL (baseline macOS). Track A 9/11: hanya **AE-ASSET-Fn** dan **AE-CLIENT-CALLSITES** yang belum lulus, menunggu AP-A/AP-B. AE-NOTIF-READS, AE-POLLING-LIFECYCLE dan AE-CRITICAL-READS lulus.
- esbuild: semua uji internal PASS; identitas artefak berubah → pin baru menunggu AP-C (production `0813823b…`/1.514.031, experimental `55cc1b9a…`/1.441.989).

## Persetujuan (owner, 17 Des 2026: "Ya, setujui")

Diterapkan: MCFITUR-62-AP-A-OWNER-APPROVAL-2026-12-17, MCFITUR-62-AP-B-OWNER-APPROVAL-2026-12-17, MCFITUR-62-AP-C (pin esbuild). Setelah diterapkan:

- Track A 11/11;
- call site 44/0;
- 22/22 suite wajib, unit 16/16;
- verify-all: hanya baseline macOS (H1–H4, A4 bagian Track H, A8, A9);
- esbuild: hanya ditolak karena platform.

### Isi persetujuan

| ID | Isi |
| --- | --- |
| AP-A | `reviewedAssets.Fn` 650ba25d… → `a780327b36f708e31d074e40d1833a3b93e62b695f6abacc67f94e47c26dd411` (1.320.253 byte) |
| AP-B | 7 call site baru (entri 53–59), lihat `docs/mcfitur62-approvals/AP-B-callsite-proposal.json` |
| AP-C | pin esbuild di `scripts/experiments/esbuild/evidence.mjs` |

## Rollback

Kembali ke artefak MCFITUR-61 (`ebf056d1…`, dari commit `cf1cf57`) lewat Cloudflare *Deployments → Rollback*.
- Kunci KV `ntl:*` dan `ntlidx` boleh dibiarkan: tidak dibaca oleh versi lama.
- Isi notulensi yang sudah ditulis tetap ada di Notion.

## MCFITUR-62b — hak kelola PIC dan pimpinan proyek, migrasi notulensi lama (owner, 17 Des 2026)

### Hak kelola
Kelola berarti menulis, mengunggah foto, dan menunjuk notulen.

- Koordinator: semua notulensi.
- PIC divisi (`level === "PIC"`): notulensi divisinya sendiri. Divisi diambil dari metadata, atau dari label Divisi/Event untuk notulensi lama.
- Proyek: notulensi proyek bisa dikelola oleh:
  - pemilik proyek (`Nt`);
  - anggota yang perannya cocok dengan `/\b(pic|ketua|pj|leader|penanggung jawab)\b/i`;
  - anggota dengan kapabilitas `rapat`.
- Staf dan Volunteer biasa: tetap hanya melihat.
- "core" pada permintaan owner diartikan sebagai PIC divisi.

### Pin esbuild (AP-C, owner "Ya, kerjakan semua")
- production `d45b51753a36…`/1.514.916 byte;
- experimental `d4e1c5fe687f…`/1.442.557 byte.

### Migrasi notulensi lama
Sumber: database "MC - Notulensi Rapat" (`collection://31966c05-68f8-81ef-a97f-000b0feb5d4d`). Tujuan: "Notulensi Rapat" (Ee).

- Skema database tujuan (disetujui owner):
  - ditambah kolom `Files & media` (FILES);
  - ditambah opsi Divisi/Event `MC Talks` dan `Koordinator`.
- 33 halaman dipindah (move, bukan salin; ID halaman tetap). Lampiran 5 halaman dan label lama ikut terbawa.
- Kolom `Tanggal` diisi dari tanggal halaman dibuat (WIB), kecuali "Meeting media September" yang diisi 19 Sep dari Keterangan.
- Label divisi ditambahkan dari judul:
  - Keuangan (2 halaman) → Finance & Business Development;
  - "Divisi Komunitas" (2 halaman) → Komunitas.
- Dibuang ke Sampah Notion (template kosong, bisa dipulihkan): "test" dan "Notulensi Rapat" (25 Juli).
- Pemeriksaan isi:
  - 14 halaman dibaca isinya;
  - 21 sisanya dinilai dari judul (semuanya judul rapat spesifik).
- Halaman tanpa label divisi hanya terlihat oleh Koordinator dan Pembina di website, dan hanya bisa dikelola Koordinator.
- Rollback: pindahkan kembali ke data source lama (move), lalu pulihkan dua halaman dari Sampah.

## MCFITUR-62c — notulen dipilih dari daftar akun (owner, 17 Des 2026)

Permintaan owner: notulen tidak lagi ditunjuk dengan mengetik email, tetapi dipilih dari daftar akun. Daftarnya dikelompokkan per divisi dan per tim proyek.

### Backend
`GET /api/notulensi/:id/calon` (`mc62Candidates`) hanya untuk yang berhak menunjuk notulen. Responsnya `{ groups: [{ label, people: [{ email, name, note }] }], selected }`, dengan urutan kelompok:

1. "Tim proyek: <nama>" (untuk notulensi proyek): anggota proyek beserta perannya.
2. "Divisi <nama>" untuk setiap divisi.
3. "Koordinator & lainnya".

Sumbernya daftar akun aktif (`ke`, cache 120 s); akun nonaktif tidak ditampilkan. Respons baca dan simpan notulen kini juga membawa `notulenNames`.

### Tampilan
Dialog "Atur notulen" berisi:

- kotak cari nama;
- kelompok yang bisa dibuka-tutup, berisi kotak centang dengan nama dan peran/level;
- penghitung "Dipilih N orang" (maksimal 20).

Orang yang muncul di dua kelompok tercentang bersamaan. Notulen lama yang tidak ada di daftar tampil di kelompok "Notulen sebelumnya". Di tampilan notulensi, baris "Notulen:" kini menampilkan nama, bukan email.

### Tes
Suite mcfitur62: unit 72, skenario 6, mutan 27.

### Persetujuan (owner, 17 Des 2026: "Ya, setujui" — sudah diterapkan)
Diterapkan:

- MCFITUR-62c-AP-A-OWNER-APPROVAL-2026-12-17;
- MCFITUR-62c-AP-B-OWNER-APPROVAL-2026-12-17;
- MCFITUR-62c AP-C (pin esbuild).

Hasil setelah diterapkan:

- Track A 11/11, call site 44/0;
- verify-all hanya baseline macOS;
- esbuild hanya ditolak karena platform.

Isi persetujuan:

- AP-A: digest aset tampilan baru (Fn) `a8bd22dc28e5…` (1.322.197 byte).
- AP-B: call site `GET "notulensi/"+e+"/calon"` baru, dan call site POST notulen yang teksnya berubah.
- AP-C: pin esbuild production `1b89de93c5fe…`/1.517.973 dan experimental `15954e167de6…`/1.445.189.

## DI-01 — hasil penyimpanan KV

Respons yang berhasil tetap HTTP 200 dengan payload sebelumnya. Jika penyimpanan metadata akses, indeks daftar, atau tautan rapat yang dibutuhkan tidak terkonfirmasi, server mengembalikan HTTP 503 dengan `ok: false`, pesan, dan `partial`. `metadataSaved`, `indexSaved`, dan `meetingLinkSaved` (bila relevan) menyatakan bagian yang terkonfirmasi. `indexSaved: false` juga mencakup indeks yang tidak dicoba sesudah kegagalan metadata. `meetingLinkSaved: null` berarti operasi tidak memiliki tautan Calendar untuk ditulis.

- Penunjukan notulen menghentikan pembaruan indeks jika metadata tidak terkonfirmasi. Jika metadata terkonfirmasi dan indeks gagal, respons parsial membawa daftar penugasan yang tersimpan. Notifikasi penunjukan hanya dikirim bila kedua bagian selesai.
- Pembuatan notulensi mempertahankan ID halaman dan informasi rapat yang sudah dibuat. Server masih mencoba menyimpan tautan ke halaman yang sudah ada untuk membantu pelacakan. Undangan atau pengumuman sukses in-app untuk pembuatan rapat tidak dikirim pada hasil parsial. Event atau undangan yang sudah dibuat oleh penyedia sebelum hasil KV diketahui tetap tercatat.
- Frontend menggunakan jalur error HTTP yang sudah ada. POST tidak diulang otomatis. Pesan parsial meminta pengguna memuat ulang dan menghindari pembuatan ulang.

Verifikasi sintetis memakai suite MCFITUR-61 dan MCFITUR-62. Rollback kode memakai versi Worker sebelumnya dengan format data KV yang sama. Periksa tautan dan indeks untuk halaman yang sudah dibuat sebelum melakukan koreksi data tersendiri.

> Lanjutan (20 Des 2026): hak lihat, notulensi proyek, kategori, dan filter diperbarui di `docs/MCFITUR-63-NOTULENSI-PROYEK.md`.
