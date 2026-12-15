# MCFITUR-47 — Lembar Kerja Relawan [MC-R02] = Lembar Kerja Saya [MC-U02]; Laporan Relawan [MC-R05]

Status teknis: **Ready for Testing (revisi 5)**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-push.

- Halaman: `#/v/kerja` ([MC-R02]), `#/kerja` ([MC-U02]) dan `#/v/laporan` ([MC-R05]).
- Branch: `feature/mcfitur-47-lembar-kerja-relawan`, dibuat di atas `feature/mcfitur-46-sppa-kalender` (`f9c2784`), karena fitur 44–46 juga mengubah aset Fn. **PR MCFITUR-44, 45 dan 46 harus digabung lebih dulu.**
- **Riwayat deploy:** revisi 1 (artifact `dist/worker.js` sha256 `599668eca8b9…`, 1.423.020 byte, berisi MCFITUR-43 s.d. 47 revisi 1) sudah dipasang pemilik di produksi pada 11 Des 2026, lewat salin-tempel di Cloudflare. Pemilik mengirim tangkapan layar halaman R02 yang sudah tampil. Version ID Cloudflare tidak dicatat. Revisi 2 **belum** di-deploy.

## Permintaan dan keputusan pemilik (11 Des 2026)

Revisi 1: Lembar Kerja relawan dibuat sama persis dengan Lembar Kerja pengurus, termasuk tugas pribadi, tugas dari proyek, dan pengaturannya.
1. Tugas pribadi relawan disimpan ke **Volunteer Task Board** (Notion) pada proyek relawan yang ia ikuti.
2. Dasar branch: di atas MCFITUR-46.

Revisi 2 (setelah melihat hasil di produksi):
1. Tombol dan petunjuk **Laporan mingguan** dihapus dari Lembar Kerja relawan, supaya sama dengan staf.
2. **Tambah tugas** juga bisa menambahkan tugas ke **proyek di menu Proyek**. Tugas dari proyek tetap tampil di Lembar Kerja.
3. **Check-in dan check-out hanya di Beranda/Dashboard**, tidak di Lembar Kerja.
4. **Laporan Relawan [MC-R05]** hanya berisi hasil check-in/check-out dan laporan bulanan, seperti di pengurus operasional komunitas.

Jawaban pemilik atas pertanyaan klarifikasi:
- Laporan bulanan = **rekap otomatis** dari check-in, check-out dan tugas selesai. Tidak ada formulir baru dan tidak ada perubahan skema Notion.
- Laporan mingguan lama = **disembunyikan**. Formulirnya hilang, data lama tidak dihapus dan masih bisa dibaca di tab Arsip.
- Perubahan Lembar Kerja (kartu check-in dihapus, Tambah tugas ke proyek) berlaku untuk **relawan dan staf**.

## Perubahan

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (lewat `scripts/asset-fn.mjs`)

Blok `/* ===== MCFITUR-47 ... */` di akhir app.js:

- `mc47VolKerja(n, mine, query)` membentuk halaman `#/v/kerja` dengan komponen yang sama seperti `At()`:
  - papan `Ba()` (Papan / Daftar / Tabel / Timeline, pencarian, filter, urutan, dan kunci `localStorage` `mc_tb_*` yang sama);
  - **Tugas dari proyek** (`mc25Kerja`), **Belum ditugaskan** (`mcUnasg`), dan **Panduan** (`wa("kerja")`).
  - Tidak ada kartu check-in dan tidak ada tombol Laporan mingguan.
- `mc47Add(opts)` adalah pemilih **＋ Tambah tugas** yang dipakai di kedua halaman. Tujuannya:
  - **To Do divisi** (staf, ditambah Koordinator untuk K): memakai alur lama `divisions/<key>` lalu `Ma()`;
  - **Proyek** (menu Proyek, KV): proyek aktif tempat pengguna menjadi anggota atau pemilik;
  - **Proyek relawan (Task Board)**: proyek Notion aktif tempat relawan menjadi anggota.
  - Fungsi lama `cl()` (pemilih divisi saja) dihapus karena sudah digantikan.
- `mc47Form(...)` adalah formulir tugas proyek. Tugas otomatis ditugaskan ke diri sendiri. Endpoint yang dipakai sudah ada sebelumnya:
  - `POST projects/<id>/tasks` dengan `{title, phase, assignees:[email sendiri], deadline, priority, note}`;
  - `POST proyek36/notion/<id>/tasks`.
  - Pemeriksaan keanggotaan tetap dilakukan server.
- `mc47Ci()`: link lama `#/kerja?checkin=1` (dari tombol Beranda dan halaman landing) langsung membuka formulir check-in atau check-out. Bila keduanya sudah diisi, muncul pemberitahuan.
- Staf `At()`:
  - kartu check-in dan pemanggilan `Fa()` dihapus;
  - tombol Tambah tugas tampil untuk non-B atau bila ada divisi;
  - teks halaman diperbarui.
- `mc47Laporan(e)`, `mc47Rep(box)` dan `mc47Arsip(box, e)` membentuk halaman `#/v/laporan` dengan tab berikut:
  - **Check-in harian:** pilih bulan, statistik (check-in/hari kerja tanpa Minggu, check-out, terlambat, rata-rata progres), lalu riwayat per hari (jam masuk dan keluar, rencana, hasil, kendala, status persetujuan).
  - **Laporan bulanan:** rekap otomatis berisi kehadiran, check-out lengkap/disetujui, rata-rata progres, dan tugas selesai bulan itu (dari `tasks/mine` dan `mc25/mine`), ditambah daftar kendala.
  - **Arsip laporan mingguan:** hanya tampil bila ada laporan lama, dan hanya bisa dibaca.
- Formulir laporan mingguan (`#vrep33`/`#vrf`) dihapus. Tombol "Isi laporan minggu ini" di Dashboard relawan diganti menjadi "Laporan saya".
- Teks yang ikut diperbarui:
  - petunjuk halaman relawan (`as.kerja` dihapus, `as.laporan` diganti);
  - Panduan Lembar Kerja (`ol.kerja`);
  - langkah Panduan relawan;
  - catatan popup check-in, yang kini menunjuk Beranda;
  - "Yang baru" v47 (4 butir).
- Tetap dari revisi 1:
  - `Pr()` mengembalikan `tasks/mine` sehingga tidak ada request ganda;
  - relawan yang membuka `#/kerja…` dialihkan ke `#/v/kerja…`.

### Server

- `src/legacy/22-legacy-ms.js`: endpoint baru **`GET checkin/mine?month=YYYY-MM`**.
  - Hanya membaca dan hanya untuk data akun sendiri (`O.email === t.email`); tidak menerima parameter email.
  - Berada di dalam rute `checkin`, sehingga akses level B tetap ditolak seperti sebelumnya.
  - Membaca `ci:<tanggal>` untuk tiap hari yang sudah lewat di bulan itu, maksimal 31 bacaan KV secara paralel.
  - Tidak ada penulisan KV.
- `src/legacy/24-mc23-mc27-sections.js`: `mc25/mine` kini juga mengembalikan `completedAt`, untuk rekap tugas selesai per bulan. Ini penambahan field; field lama tidak berubah.
- `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-47`.

### Tes

- `alat-uji/mcfitur47/test-lembar-kerja-relawan.mjs` ditulis ulang untuk revisi 2.

## Dampak terhadap performa (estimasi, belum diukur di produksi)

- **Lembar Kerja** (relawan dan staf): `checkin/today?lite=1` tidak lagi diminta, jadi ada 1 request lebih sedikit per kunjungan. Halaman relawan memakai `vol` + `tasks/mine` + `mc25/mine`.
- **Tambah tugas:**
  - untuk staf, `GET projects` hanya diminta saat pemilih dibuka (1 request);
  - untuk relawan, daftar proyek diambil dari data `vol` yang sudah ada (0 request tambahan).
- **Laporan relawan:**
  - tab Check-in = 1 request (`checkin/mine`, ≤ 31 bacaan KV);
  - tab Bulanan = 3 request (`checkin/mine`, `tasks/mine`, `mc25/mine`).
  - Sebelumnya halaman ini tidak memerlukan request tambahan karena memakai data `vol`.
  - Perkiraan beban: dengan 28 relawan yang masing-masing membuka laporan 2× sehari di akhir bulan, sekitar 1.700 bacaan KV per hari. Ini masih di bawah batas 100.000/hari paket Free.
- Tidak ada polling, timer, atau event listener baru (AE-POLLING-LIFECYCLE: 87 listener = referensi). Tidak ada penulisan KV baru.

## Pengujian (11 Des 2026, macOS, Node 24.14.0)

- `alat-uji/mcfitur47/test-lembar-kerja-relawan.mjs`: **16/16 skenario PASS**. Cakupannya:
  - **statis frontend:** kartu check-in hilang dari kedua Lembar Kerja tetapi tetap ada di Beranda; link `?checkin` tetap berfungsi; formulir mingguan hilang; Kelola tetap ada; tidak ada timer atau listener baru;
  - **statis server:** `checkin/mine` hanya untuk data sendiri, hanya membaca, maksimal 31 bacaan; ada `completedAt`;
  - **perilaku dengan stub:** pemilih untuk relawan, staf dan kondisi kosong; isi POST ke proyek dan Task Board; tab laporan, rekap bulanan, dan arsip yang hanya bisa dibaca.
- **Regresi:** MCFITUR-46 11/11, 45 6/6, 44 8/8, 43 20/20 PASS. Unit test 4/4 PASS.
- **`verify-all`** di macOS (dengan `TMPDIR` di-resolve): **9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE**, pola identik dengan `development` di mesin ini (keterbatasan gzip OS 19 di macOS).
  - Semua active equivalents A4 OK (AE-ASSET-*, AE-CLIENT-PATCHES, AE-CRITICAL-READS 28 = referensi, AE-NOTIF-READS, AE-POLLING-LIFECYCLE).
  - CI Linux belum dijalankan.
- **Artifact:** `dist/worker.js` sha256 `2cb5af998348b6b2…`, 1.426.963 byte.

## Belum diverifikasi / keterbatasan

- **Belum diuji di browser.** Uji lokal dilewati atas keputusan pemilik; tampilan perlu dicek setelah deploy.
- **Relawan tanpa Akun Notion:** papan Task Board tidak terbaca. Tugas dari proyek (menu Proyek) tetap tampil dan bisa ditambah.
- **Rekap tugas selesai** memakai `completedAt`. Tugas Notion tanpa tanggal selesai memakai tanggal terakhir diubah, dan tugas proyek lama yang tidak punya `completedAt` tidak terhitung.
- **Laporan mingguan lama** masih bisa dibaca di tab Arsip. Tampilan Lead untuk memberi tanggapan atas laporan mingguan ikut hilang, karena laporan baru tidak lagi dibuat. Endpoint server lama tidak diubah.
- **Hari kerja** dihitung tanpa hari Minggu. Hari libur nasional tidak dikurangi.
- Persetujuan AE-ASSET-Fn, CI Linux, serta Peta Fitur dan Permintaan Fitur di Notion belum dikerjakan.

## Revisi 3 (11 Des 2026)

- **Fase jadi dropdown.** Kolom Fase di formulir tugas proyek kini berupa dropdown berisi fase yang sama dengan halaman proyek:
  - Program/kegiatan: Sebelum Acara, Hari H, Setelah Acara.
  - Proyek standar: Inisiasi, Perencanaan, Pelaksanaan, Monitoring, Penutupan.
  - Tidak ada request tambahan.
- **Hapus tugas (keputusan pemilik: pembuat + pengelola):**
  - Server (`18-legacy-os.js`) mencatat `byEmail` pada tugas baru. DELETE diizinkan untuk pengelola (hak "tugas", ketua/PJ/Koordinator) atau pembuat tugas yang tercatat.
  - `mc25/mine` mengirim `canDelete`.
  - Tombol 🗑 tampil di kartu dan detail tugas Proyek [MC-K03.tugas], serta di "Tugas dari proyek" di Lembar Kerja, dengan konfirmasi.
- **Batas:**
  - Tugas lama yang dibuat sebelum revisi 3 tidak punya `byEmail`, jadi hanya bisa dihapus pengelola.
  - Tugas Task Board Notion tidak bisa dihapus dari Lembar Kerja.
- **Tes:** 17/17 PASS. Artifact `1e886373d12071c6…`, 1.427.857 byte.

## Revisi 4 (11 Des 2026)

- **Popup "Yang baru":** penandanya `v:"47b"`, sehingga popup muncul lagi (label versi tetap MCFITUR-47). Popup memang tidak tampil di mode "Lihat sebagai".
- **Tugas lama juga bisa dihapus pembuatnya.** Tugas lama tidak punya `byEmail`, jadi pembuatnya dicocokkan dengan nama yang tercatat (`by`). Helper server: `mcPjByMe` di `15-mcpj-project-helpers.js`.
  - Batas: nama tampilan yang sama bisa cocok.
  - Batas: tugas yang dibuat lewat "Lihat sebagai" tercatat atas nama admin.
- **Artifact:** `34d334aa081208f5…`, 1.428.146 byte.

## Revisi 5 (11 Des 2026) — Rapot & Apresiasi [MC-U05]: rincian hanya untuk Koordinator

**Permintaan pemilik:** saat fitur Rapot & Apresiasi dinyalakan, hanya **Koordinator** yang punya menu *Rapot & Apresiasi* dan bisa melihat rincian tugas setiap orang. Jabatan lain hanya melihat **peringkat**, yaitu posisinya sendiri dan posisi orang lain, dari **Beranda**: kartu Leaderboard dan tombol yang membuka daftar peringkat.

**Jawaban pemilik atas pertanyaan klarifikasi:**
- Daftar peringkat untuk selain Koordinator berisi nomor urut, nama, jabatan/divisi, dan **total poin**.
- **PIC dan Pembina** ikut aturan baru. Tombol "Umumkan ke grup WA" kini hanya ada di Koordinator.
- **Nama pemenang apresiasi** tetap tampil, dan pemenang tetap bisa mengunduh **sertifikatnya sendiri**.
- Perubahan ini masuk ke MCFITUR-47 sebagai revisi 5.

Ini perubahan aturan akses yang disetujui pemilik pada 11 Des 2026. Sakelar *Hak Akses Menu → Rapot & Apresiasi* tetap menentukan apakah fitur ini menyala untuk jabatan/akun tertentu, dan cara kerjanya tidak berubah.

### Server — `src/legacy/27-legacy-mc-lbdef.js`

- `GET leaderboard`:
  - **Koordinator:** respons tetap lengkap; kontraknya tidak berubah.
  - **Selain Koordinator** (`!isK`): respons dipangkas oleh `mcLBSlim()` dan ditandai `slim: true`.
- Isi respons ringkas:
  - `rows`: hanya `rank`, `name`, `level`, `divisi`, `divKey` dan `score`. Baris milik sendiri juga membawa `email` dan `me: true`. Email orang lain tidak dikirim lagi.
  - `awards`: pemenang lain hanya berisi `name`, `level`, `divisi` dan `score`. Penghargaan milik sendiri tetap lengkap untuk sertifikat.
  - `perDiv.best`: hanya `name`, `level` dan `score`.
  - `totals`: hanya `people`.
  - `announced`: hanya `at`.
  - `rule`, `label`, `month`, `final`, `div` dan `coordinator` tetap dikirim.
- Tidak ada lagi angka tugas, tepat waktu, terlambat, lewat deadline, check-in/out, konsistensi, atau rincian poin yang terkirim ke selain Koordinator. Pembatasan ini dijaga server, bukan hanya disembunyikan di tampilan.
- Teks notifikasi pemenang diubah, karena menu tidak lagi ada untuk selain Koordinator. Teks baru: "Klik untuk melihat dan mengunduh sertifikat apresiasi Anda." Tautannya tetap sama.

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (lewat `scripts/asset-fn.mjs`)

- Helper baru: `mcLBFull()` (Koordinator), `mcLBBtn()` dan `mcLBRank(a)`.
- **Menu:** *Rapot & Apresiasi* di sidebar pengurus (`Dt()`) dan sidebar relawan hanya muncul untuk Koordinator.
- **`#/leaderboard`** untuk selain Koordinator merender `mcLBRank`, yaitu halaman **Peringkat Apresiasi** yang berisi:
  - pilihan bulan dan cakupan divisi;
  - periode dan hitung mundur;
  - "Posisi Anda: #n dari N · poin";
  - podium tiga besar;
  - nama pemenang apresiasi, dengan tombol **Sertifikat saya** untuk diri sendiri;
  - terbaik per divisi (nama dan poin);
  - tabel `# · Nama · Poin` dengan pencarian dan filter jabatan;
  - "Cara penilaian" singkat.
  - Halaman ini tidak berisi kolom tugas, check-in, atau rincian poin. Tautan notifikasi `?cert=` tetap membuka sertifikat milik sendiri.
- **Beranda dan Dashboard relawan:** kartu "Leaderboard bulan ini" tetap ada. Tombolnya menjadi **Lihat peringkat** untuk selain Koordinator dan tetap **Rapot lengkap** untuk Koordinator. Tombol di halaman divisi menjadi "Peringkat divisi" untuk selain Koordinator.
- Halaman Rapot lengkap untuk Koordinator (`Po`) tidak berubah.
- "Yang baru" `v:"47c"` berisi 2 butir.

### Tes

- `alat-uji/mcfitur47/test-rapot-peringkat.mjs` (baru): **7/7 PASS**. Cakupannya:
  - Koordinator tetap menerima respons lengkap;
  - Staff, Volunteer dan PIC menerima respons ringkas tanpa rincian, tanpa email orang lain, dengan penanda `me` pada baris sendiri;
  - pemenang tetap menerima data sertifikatnya;
  - sakelar akses yang mati tetap menolak (403);
  - pemeriksaan statis frontend: menu, halaman peringkat, tombol Beranda, tidak ada timer atau listener baru, dan popup.
- Halaman `mcLBRank` juga dijalankan dengan data tiruan di VM: baris peringkat, kartu posisi, tombol sertifikat, dan pembukaan otomatis `?cert=` sudah dicek. Skrip pengecekan ini tidak disimpan di repo.
- **Regresi:** MCFITUR-47 17/17, 43 20/20, 44 8/8, 45 6/6, 46 11/11 dan unit test PASS.
- **`verify-all`** di macOS (dengan `TMPDIR` di-resolve): **9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE**, pola yang sama seperti sebelumnya (keterbatasan gzip di macOS). Di A4 ada tiga active equivalent yang gagal:
  - `AE-ASSET-Fn`: aset berubah dan memerlukan persetujuan review. Ini memang diharapkan.
  - `AE-CLIENT-PATCHES`: patch T3-15 modal laporan mingguan hilang karena formulir itu dihapus di revisi 2.
  - `AE-POLLING-LIFECYCLE`: 92 listener. Jumlah ini sama dengan commit MCFITUR-46 (`f9c2784`); revisi 5 tidak menambah `addEventListener`.
  - CI Linux belum dijalankan.
- **Artifact:** `dist/worker.js` sha256 `4344096a2da8a6d2…`, 1.432.667 byte. Belum di-commit dan belum di-deploy.

### Dampak performa (estimasi)

- Tidak ada request, polling, bacaan KV, atau panggilan Notion baru. Endpoint dan cara hitung tetap sama.
- Respons `leaderboard` untuk selain Koordinator jadi lebih kecil.

### Batas

- **Ringkasan Bulanan [MC-U06]** untuk Pembina tidak diubah, karena berada di luar permintaan.
- Penanda Koordinator di tampilan memakai `letter === "K"`, dan di server memakai `level === "Koordinator"`. Super admin yang bukan Koordinator melihat tampilan peringkat ringkas.
- Belum diuji di browser.

## Rollback

- **Produksi:** salin-tempel kembali worker revisi 1 (`599668eca8b9…`) atau worker sebelumnya, atau gunakan Cloudflare *Deployments → Rollback*.
- **Source:** kembalikan `src/legacy/11-asset-Fn-app-js.js`, `27-legacy-mc-lbdef.js` (revisi 5), `22-legacy-ms.js`, `24-mc23-mc27-sections.js` dan `33-mc6-control-center.js` ke `f9c2784`, lalu build ulang.
- Tidak ada perubahan data atau skema. Data check-in dan laporan mingguan lama tetap utuh.
