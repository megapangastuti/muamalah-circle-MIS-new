# MCFITUR-48 — Drive proyek: Google Drive Project [MC-R07] dan Google Drive [MC-F03]

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-push, belum di-deploy. Sudah diuji di browser lokal (data tiruan).

- Halaman: `#/v/drive` ([MC-R07], relawan) dan `#/workspace` ([MC-F03], pengurus).
- Branch: `feature/mcfitur-48-drive-proyek`, dibuat di atas `feature/mcfitur-47-lembar-kerja-relawan` (`d472e6a`), karena MCFITUR-47 juga mengubah aset Fn dan belum digabung. **PR MCFITUR-47 harus digabung lebih dulu.**

## Permintaan dan keputusan pemilik (11 Des 2026)

- Bagian Drive relawan harus sinkron dengan link **Folder Drive proyek** yang diisi di halaman proyek.
  - Kalau link belum diisi, folder proyek tidak bisa diakses.
  - Kalau link sudah diisi, folder langsung tampil untuk setiap proyeknya.
- Pengurus (bukan relawan) yang ikut proyek melihat Drive proyeknya **dan** Drive divisinya, terpisah.
- Pemilik menyetujui rencana (11 Des 2026), termasuk **perubahan akses**: anggota proyek bisa membuka folder proyek di website (lewat akun Google komunitas).

## Temuan (sebelum perubahan)

- `GET /api/vol` (`src/legacy/23-legacy-ls.js`) hanya mengisi `drives` dari:
  - folder manual di **Kelola Ruang Relawan** (`vol_cfg`);
  - link "Cloud Project" Proyek Gabungan Notion.
- Field `drive` proyek website (`proj:<id>`, diisi lewat **Ubah proyek → Folder Drive proyek**) tidak pernah dibaca.
- `/api/drive` (`src/legacy/31-legacy-Zo.js`) hanya mengenal folder divisi, Koordinator, dan Volunteer.

## Perubahan

### Server

- `src/legacy/15-mcpj-project-helpers.js` (fungsi baru):
  - `mc48Fid(link)` — ID folder dari link `https://drive.google.com/.../folders/<id>`. Link dokumen, `http`, dan host lain bukan folder.
  - `mc48Reserved(env)` dan `mc48Entry(...)` — folder utama komunitas (`DRIVE_ROOT_FOLDER_ID`/`Be`) dan folder divisi (`ee[].drive`) **tidak pernah** dipakai sebagai folder proyek. Link seperti itu dianggap belum diisi, supaya anggota proyek tidak bisa membuka folder divisi lain lewat proyek.
  - `mc48ProjFolders(e, n, t, {only})` — folder proyek yang boleh dibuka pengguna:
    - Koordinator: semua proyek.
    - Pengguna lain: proyek yang ia ikuti (pemilik/anggota proyek website; tim atau penugasan Proyek Gabungan Notion).
    - Kunci: `pj:<id>` (proyek website) dan `np:<id>` (Proyek Gabungan Notion).
    - Data proyek dibaca dengan pembaca ketat `mc31MS` (gagal baca → 503, bukan daftar kosong diam-diam).
    - Dengan `only` hanya satu proyek yang dibaca.
  - `mc48VolDrives(...)` — daftar Drive Ruang Relawan = folder manual + folder proyek website + folder Proyek Gabungan Notion.
    - Link yang sama tampil sekali.
    - Proyek yang diikuti tapi belum punya link → entri `locked` tanpa url.
- `src/legacy/23-legacy-ls.js` — `drives` memakai `mc48VolDrives`. Pengaturan Kelola tetap hanya menyimpan folder manual (entri `auto` disaring seperti sebelumnya).
- `src/legacy/31-legacy-Zo.js`:
  - `GET /api/drive/folders`: folder divisi diberi `group:"divisi"`; folder proyek ditambahkan dengan `group:"proyek"` dan `locked`.
  - `c(key)`: kunci `pj:`/`np:` dicek keanggotaannya (bukan anggota → 403). Proyek tanpa link → 400 "Link folder Drive proyek belum diisi"; folder **tidak pernah** dibuat otomatis untuk proyek.
  - Buka, buat file, aksi (ganti nama, pindah, bagikan, hapus, unduh, sampah) memakai `c()` dan pemeriksaan "folder ada di dalam folder proyek" yang sudah ada.
  - `POST /api/upload`: `division` `pj:`/`np:` → hanya anggota, ke folder proyek. Aturan unggah divisi tidak berubah.
- `src/legacy/33-mc6-control-center.js` — label versi `MCFITUR-48`.

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (lewat `scripts/asset-fn.mjs`)

- `#/v/drive` [MC-R07]:
  - Kartu folder proyek punya tombol **📂 Lihat isi** (membuka folder di website, memakai penjelajah Drive yang sama dengan `#/workspace`) dan **Buka di Drive ↗**.
  - Proyek tanpa link tampil sebagai kartu 🔒 dengan penjelasan.
- `#/workspace` [MC-F03]:
  - Tab dikelompokkan menjadi **🏢 Drive divisi** dan **💼 Drive proyek** (fungsi `mc48Tabs`). Bila tidak ada proyek, tampilan sama seperti sebelumnya.
  - Tab proyek terkunci menampilkan pesan tanpa memanggil Drive API.
  - Judul kartu "Folder proyek" untuk folder proyek.
- Popup "Yang baru" `v:"48"`.
- Digest Fn terdekode: `6fde45dcf616f1ff49975065abe62196a1746804828aba16f9186fb96a335cd8` (perlu review AE-ASSET-Fn).

## Pengujian (11 Des 2026, macOS, Node v24.14.0, mock saja)

- `alat-uji/mcfitur48/test-drive-proyek.mjs`: **10/10 PASS** (50 pemeriksaan). Skenario:
  - link tampil otomatis;
  - kartu terkunci;
  - bukan anggota tidak melihat folder;
  - pengelompokan divisi/proyek;
  - buka folder hanya untuk anggota, 403 untuk bukan anggota, kunci tidak valid ditolak;
  - proyek tanpa link → 400 tanpa panggilan Drive;
  - link ke folder divisi ditolak;
  - buat file/unggah hanya anggota, dan relawan tetap tidak bisa unggah ke folder divisi;
  - fungsi bantu;
  - frontend dan catatan rilis.
- Catatan tes: mock Drive bersama tidak punya sesi unggah resumable, jadi tes unggah hanya mengganti panggilan itu (dan mencatat folder tujuan). Semua jaringan lain tetap lewat router offline.
- Regresi: MCFITUR-43 20/20, 44 8/8, 45 6/6, 46 11/11, 47 17/17 + 7/7, unit 4/4.
- `verify-all` macOS: 8 PASS / 7 FAIL (H1–H4, A4, A8, A9) / 1 N/A. Pola ini **sama persis** dengan baseline sebelum perubahan di mesin ini (kegagalan Track H/A8/A9 = adaptor gzip/temp-dir macOS).
  - Active equivalents 7/10, sama dengan baseline: `AE-CLIENT-PATCHES` dan `AE-POLLING-LIFECYCLE` sudah ada sejak MCFITUR-47; `AE-ASSET-Fn` menunggu review.
  - `AE-CRITICAL-READS` sempat gagal (30 > 28) karena kode awal memakai `M()`. Sudah diperbaiki dengan `mc31MS`.
- Artifact: `dist/worker.js` sha256 `e0effbba24dccb9c6571f816691228fad2e8fdbe48a470f8a4d1282f70911436`, 1.438.606 byte.
- **Uji browser lokal** (`npm run dev`, build `e0effbba…`, browser bawaan aplikasi, data tiruan):
  - Koordinator, `#/workspace`: kelompok Drive divisi dan Drive proyek tampil. Tab proyek tanpa link bertanda gembok dan menampilkan pesan terkunci.
  - Koordinator mengisi **Ubah proyek → Folder Drive proyek** → tab proyek langsung terbuka sebagai "Folder proyek" (buat file/unggah tersedia).
  - Popup "Yang baru" v48 tampil.
  - Relawan anggota, `#/v/drive`: kartu "Drive Proyek Uji…" dengan **Lihat isi** / **Buka di Drive**. **Lihat isi** membuka penjelajah folder di halaman yang sama.
  - Relawan bukan anggota: tidak ada kartu atau tab proyek; `GET /api/drive?division=pj:…` → 403.
  - Temuan saat uji: kartu relawan terlalu sempit (tombol menimpa teks). Diperbaiki dengan baris tombol yang turun ke bawah, lalu diuji ulang.
  - Galat konsol yang terlihat hanya font Google yang diblokir CSP lokal, 401 saat keluar akun, dan 403 dari uji bukan-anggota yang disengaja.
- **Belum diuji:** CI GitHub (di `development` CI sedang gagal di A4 sejak PR #55), tampilan HP, dan Google Drive asli.

## Dampak sumber daya (diukur dengan mock, Staff anggota proyek)

| Permintaan | KV baca | KV tulis | Notion |
|---|---|---|---|
| `GET /api/drive/folders`, 1 proyek | 6 | 0 | 4 (cache dingin) |
| `GET /api/drive/folders`, 5 proyek | 10 | 0 | 4 (cache dingin) |
| `GET /api/drive?division=pj:<id>` | 1 | 0 | 0 |
| `GET /api/drive?division=media` | 0 | 0 | 0 |

- Tambahan per buka halaman Drive (estimasi): `1 + jumlah proyek` baca KV.
- Daftar Proyek Gabungan Notion memakai cache `vol-notion` yang sudah ada (120 detik per isolate, sama dengan Ruang Relawan). Pada cache dingin: 3 query Notion.
- Tidak ada polling baru dan tidak ada penulisan KV baru.

## Risiko dan keterbatasan

- Folder proyek dibuka lewat **akun Google komunitas**. Folder yang tidak dimiliki atau tidak dibagikan ke akun itu akan menampilkan galat Google. Tombol "Buka di Drive" tetap memakai akses Google pribadi pengguna.
- Pengaman folder terlarang hanya mengenali folder utama dan folder divisi yang tercatat. Ketua proyek yang mengisi link ke folder induk lain di luar daftar itu tetap bisa membuka isinya untuk anggota proyek. Ketua proyek/Koordinator bertanggung jawab atas link yang diisi.
- Keanggotaan Proyek Gabungan Notion mengikuti aturan Ruang Relawan yang sudah ada (tim Event atau penugasan tugas).

## Rollback

- Sebelum merge: tinggalkan branch ini.
- Setelah deploy: pasang ulang artifact sebelumnya (MCFITUR-47) lewat Cloudflare *Deployments → Rollback* atau salin-tempel artifact sebelumnya. Tidak ada data atau skema yang perlu dikembalikan, karena tidak ada penulisan data baru.
