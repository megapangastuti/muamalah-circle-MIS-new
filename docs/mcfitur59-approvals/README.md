# MCFITUR-59 (PR #83) — paket persetujuan

Disiapkan 16 Des 2026 untuk direview manusia. Polanya mengikuti `docs/rec02d-approvals/`. Detail fitur ada di `docs/MCFITUR-59-KONTEN-BRIEF-ASSIGN.md`.

**Belum ada yang aktif.** AP-A, AP-B dan AP-D masih usulan dan belum diterapkan. AP-C dan AP-E sudah ada di PR #83 tetapi belum direview. Claude tidak menulis referensi persetujuan dan tidak menyetujui paket ini sendiri. Setiap tempat untuk referensi berisi `PENDING HUMAN APPROVAL (MCFITUR-59 AP-x)`. Pemberi persetujuan menulis referensinya sendiri saat aktivasi.

## Identitas kandidat

Diukur ulang 16 Des 2026 sesudah koreksi teks R-1 (perubahan lokal di atas `1c789a2`, belum di-commit), Node v24.14.0, macOS. Identitas sebelum R-1 (`91da269`): `dist/worker.js` `b1e8b42c…`/1.475.921, Fn `26369a9a…`/1.309.316.

| Artefak | SHA-256 | Byte |
|---|---|---|
| `dist/worker.js` (`node scripts/build.mjs`) | `db086ae02563126b1eace5fdf5d34ad3816475498e5a25909f455cf129bcf850` | 1.475.929 |
| Fn terdekode (`node scripts/asset-fn.mjs digest`) | `a6c8da5b2252c6ab90368ed9f07767cc42aa6ce9ddde792c7f5b1918caa57bad` | 1.309.343 |
| Fn dasar (`origin/development` `7ecdc19`) | `862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd` | 1.333.995 |

- Perubahan Fn berasal dari satu commit non-merge saja, yaitu `f2a824f`. Merge SEC-04 (`99b4d8b`) tidak menyentuh Fn.
- Delta baris terdekode: +71 / −53. Isinya: blok `mc59*`, entri "Yang baru" v59, `mc58Show` memanggil `mc59Detail`, dan penghapusan klien Repliz. Pesan "sudah dihapus" untuk K04 tetap ada.
- Perubahan R-1 (16 Des 2026, disetujui pemilik): satu teks di entri "Yang baru" v59, "(Hapus khusus Koordinator)" → "(Hapus untuk Koordinator, PIC Media, dan Staff Media)". Tidak ada perubahan perilaku dan tidak ada call site baru.
- Hash `dist/worker.js` sama dengan pin produksi esbuild di AP-C. Kandidat `worker-kandidat-MCFITUR-59+SEC-04-hapus-viewas.js` yang dilaporkan pemilik sama dengan identitas **sebelum** R-1 (`b1e8b42c…`), jadi **bukan** kandidat ini.

## Status CI pada head PR #83 (run 49743215633)

- `verify-all (generated artifact)` FAIL di A4 dan A9 T3.6e. Kegagalan A4 terdiri dari:
  - AE-ASSET-Fn;
  - AE-CLIENT-CALLSITES (BINDING + 5 call site UNREVIEWED);
  - 10 declared divergence yang ikut menjadi "stale".

  Semua kegagalan itu akibat dari AP-A dan AP-B yang belum aktif.
- T3.16 / AE-NOTIF-READS **lolos** di CI berkat usulan AE-NOTIF-READS di AP-E1, yang sudah ada di PR. Walau lolos, AP-E1 tetap butuh persetujuan reviewer.
- `experimental (linux)`, `experimental (windows)` dan `compare platform evidence` PASS. Artinya pin AP-C berlaku di Linux dan Windows.

## Daftar persetujuan

| ID | Status | Referensi | Isi |
|---|---|---|---|
| AP-A | USULAN | `PENDING HUMAN APPROVAL (MCFITUR-59 AP-A)` | Perubahan di `alat-uji/mcfitur34/historical-only.json`, entri `suite: "test"` (`^frontend app\.js \(Fn\) = …`): `reviewedAssets.Fn` `862ae3ca…` → **`a6c8da5b…`** (1.309.343 byte). Satu kalimat MCFITUR-59 ditambahkan di akhir `reason`. Referensi baru ditambahkan di akhir `approval`. Suite, pattern, entri lain dan referensi lama tidak berubah. Diff: `AP-A-historical-only.diff` (`git apply --check` cocok). |
| AP-B | USULAN | `PENDING HUMAN APPROVAL (MCFITUR-59 AP-B)` | Perubahan di `alat-uji/rec01/proposal-d-callsites.json`: `candidateFn` → `a6c8da5b…`. Entri 1–47 identik byte per byte. Ditambah **5** entri, 48–52 (lihat tabel di bawah), yang identitasnya diturunkan dengan `--emit` dari Fn kandidat. `reference`, `referenceFn` dan validator tidak berubah. Usulan: `AP-B-callsite-proposal.json`. Diff: `AP-B-callsites.diff`. |
| AP-C | DI PR #83, BELUM DIREVIEW | — | Pin di `scripts/experiments/esbuild/evidence.mjs` `EXPECTED`. Production: `75638d87…`/1.498.246 → `db086ae0…`/1.475.929. Experimental: `525579ad…`/1.434.936 → `65fdd4c55b1d5c2e605a57b6b65ea56e2bfa40a33b075837e75a78fc4dba8cc3`/1.412.437 (diukur ulang sesudah R-1; CI eksperimen lokal macOS 6/6 langkah PASS, ditolak hanya karena platform). CI linux/windows perlu dijalankan ulang pada commit baru. Diff: `AP-C-esbuild-pins.diff`. |
| AP-D | USULAN (opsional) | `PENDING HUMAN APPROVAL (MCFITUR-59 AP-D)` | Ubah `SUITES` di `scripts/run-feature-suites.mjs` dari 18 → 19: tambahkan `alat-uji/mcfitur59/test-konten-assign.mjs` setelah MCFITUR-58. Urutan lama tetap. Unit test inventaris diubah ke 19. Komentar di `regression.yml` ikut diperbarui (hanya komentar). Gate 15 tahap tidak berubah. Diff: `AP-D-feature-suites.diff`. |
| AP-E1 | DI PR #83, BELUM DIREVIEW | — | Validator AE-NOTIF-READS (`alat-uji/mcfitur34/active-equivalents.mjs`): `REMOVED_READ_FNS` dengan satu entri, `nr()` / `access_cfg` (Repliz). Ditambah mutan `unattributedReadRemoved` di `scripts/tests/transition.test.mjs` T3.16. Diff: `AP-E1-notif-reads-validator.diff`. |
| AP-E2 | DI PR #83, BELUM DIREVIEW | — | Assertion MCFITUR-58 diganti mengikuti keputusan D5: PIC Media dan Staff Media boleh menghapus dan memulihkan. Assertion "Repliz scheduling takes the extra final links" diganti menjadi "Repliz scheduling removed". Mutan `qi-grants-media-delete` dan `restore-bypasses-qi` kini dideteksi lewat kasus Volunteer/Pembina/non-Media. Diff: `AP-E2-mcfitur58-assertions.diff`. |

### Call site AP-B (entri 48–52)

| # | sha256 (12) | Lokasi | Panggilan | Catatan |
|---|---|---|---|---|
| 48 | `b3afcc55bd47` | `ke>onsubmit` | `PATCH rows/:id` | Call site lama; hasilnya kini ditangkap ke `sv59`. Endpoint, metode dan body sama. |
| 49 | `d379475a3080` | `ke>onsubmit` | `POST db/:id/rows` | Call site lama; hasilnya kini ditangkap ke `sv59`. |
| 50 | `39e69381aabb` | `mc59Docs>onchange` | `POST upload` (division `media`) | **Baru.** Unggah dokumen tugas ke Drive Media. Dibatasi server: hanya Koordinator atau divisi Media, maksimal 25 MB per file. |
| 51 | `b414b21e8c85` | `mc59Pick>onclick` | `GET members` | **Baru.** Sekali per pembukaan form, hanya untuk Koordinator/PIC Media. Server menolak Staff. Membaca cache `access-list` 120 detik. |
| 52 | `32b7b2b7f68b` | `mc59After` | `POST konten/:id/assign` | **Baru, route baru.** Maksimal 1 per simpan, hanya bila pilihan berubah. Server: Koordinator atau PIC Media, hanya halaman Content, hanya PIC/Staff aktif, maksimal 300 email. |

`docs/MCFITUR-59-KONTEN-BRIEF-ASSIGN.md` hanya menyebut entri 48–49. Entri 50–52 baru terlihat dari `--emit`.

## Bukti (dijalankan di sesi ini, 16 Des 2026)

- `node scripts/build.mjs`: hash dan ukuran sesuai tabel identitas.
- Validator call site dengan manifest aktif: **42 PASS / 2 FAIL**. Kedua FAIL yang memang diharapkan adalah BINDING `candidateFn` dan 5 UNREVIEWED. Tidak ada STALE.
- Validator dengan manifest usulan AP-B (`--manifest`, field approval masih `PENDING`): **43 PASS / 1 FAIL**. Satu-satunya FAIL adalah `APPROVAL: … has no human approval reference`. Artinya binding, identitas, label metode/endpoint dan metadata sudah benar, dan manifest baru lolos setelah referensi asli ditulis.
- `alat-uji/mcfitur59/test-konten-assign.mjs`: 23/23 PASS.
- `alat-uji/mcfitur58/test-kalender-konten.mjs`: 38/38 PASS.
- `npm run test:unit`: 16/16 PASS.
- **Belum dijalankan:** `verify-all` penuh dan 18/19 suite lewat `run-feature-suites.mjs` dengan AP-A dan AP-B aktif. Keduanya baru bisa dijalankan setelah aktivasi. macOS juga punya kegagalan baseline gzip, jadi CI Linux yang menentukan.

## Bukti sesudah R-1 (16 Des 2026, macOS, Node v24.14.0, belum di-commit)

- Teks diubah lewat `node scripts/asset-fn.mjs decode/encode --work <folder sementara>`. Salinan kerja lama `tmp/asset-fn/` (sudah diedit, dari Fn lama) tidak disentuh.
- Fn `a6c8da5b…`/1.309.343; `dist/worker.js` `db086ae0…`/1.475.929.
- Identitas 5 call site AP-B (`b3afcc55bd47`, `d379475a3080`, `39e69381aabb`, `b414b21e8c85`, `32b7b2b7f68b`) **tidak berubah**; yang berubah hanya `candidateFn`.
- Validator call site: manifest aktif **42/2** (BINDING + 5 UNREVIEWED, sesuai harapan); manifest usulan AP-B **43/1** (hanya referensi persetujuan manusia yang belum ada).
- `git apply --check` AP-A dan AP-B: cocok. AP-C = diff `evidence.mjs` terhadap `origin/development`.
- CI eksperimen lokal: 6/6 langkah PASS, evidence ditolak hanya karena platform (macOS).
- `alat-uji/mcfitur59` 23/23, `alat-uji/mcfitur58` 38/38, unit 16/16, smoke dist (A3) 31/0/0.
- **Belum:** gate penuh dengan AP-A/AP-B aktif, CI hosted pada commit baru.

## Catatan untuk reviewer (temuan, belum diperbaiki)

- **R-1 — Teks "Yang baru" v59 bertentangan dengan D5.** Isinya: "(Hapus khusus Koordinator)". Padahal sejak D5 final, PIC Media dan Staff Media juga boleh menghapus. **Selesai (16 Des 2026):** pemilik setuju teks diubah menjadi "(Hapus untuk Koordinator, PIC Media, dan Staff Media)". AP-A, AP-B dan AP-C sudah diukur ulang (lihat "Bukti sesudah R-1").
- **R-2 — Validator approval terlalu longgar.** `proposal-d-callsites.mjs` hanya menolak approval yang kosong atau diawali `PENDING`. Teks penanda lain (misalnya `<diisi …>`) akan diterima. Validator divergence (`active-equivalents.mjs`) hanya memeriksa string tidak kosong. Karena itu paket ini memakai penanda `PENDING`. Untuk AP-A, penanda itu tidak ditolak validator divergence, jadi pastikan sudah diganti saat aktivasi. Memperketat validator adalah perubahan terpisah yang butuh persetujuan.
- **R-3 — Tombol unggah tampil tetapi ditolak.** PIC divisi lain yang boleh mengedit konten tetap melihat tombol "Unggah file / foto". Server lalu menolak dengan pesan "Anda hanya bisa mengunggah ke Drive divisi sendiri". Tidak ada risiko keamanan; ini soal UX.
- **R-4 — Interaksi dengan PR #84 (SEC-05).** Kedua PR mengubah `src/legacy/29-default-handler-Hc.js`, `alat-uji/mcfitur58/test-kalender-konten.mjs` dan pin `scripts/experiments/esbuild/evidence.mjs`. PR yang merge belakangan pasti konflik, harus di-merge `development` (bukan rebase), lalu pin esbuild diukur ulang. Fn tidak disentuh PR #84, jadi AP-A dan AP-B tetap berlaku. Gerbang `mcAclGate` dari SEC-05 di `Fo()` juga akan melindungi `POST konten/:id/assign`. Hal itu perlu dicek ulang dengan tes sesudah keduanya merge.
- **R-5 — `GET /api/members` mengirim nomor `wa`.** Respons ini sampai ke PIC Media yang membuka form konten, padahal klien tidak memakainya. Perilaku endpoint ini sudah ada sebelumnya (dipakai halaman Rapat), jadi bukan regresi. Masukkan ke backlog privasi SEC-B bila relevan.

## Cara aktivasi (hanya sesudah persetujuan tertulis)

1. Pemberi persetujuan menulis referensi untuk AP-A, AP-B (dan AP-D bila dipilih), dan menyetujui AP-C, AP-E1 dan AP-E2 di review PR #83.
2. Terapkan `AP-A-historical-only.diff` dan `AP-B-callsites.diff` (dan `AP-D-feature-suites.diff` bila disetujui). Ganti setiap `PENDING HUMAN APPROVAL (MCFITUR-59 AP-x)` dengan referensi yang ditulis pemberi persetujuan.
3. Jalankan validator call site dan pastikan hasilnya 44/0. Lalu jalankan `node scripts/verify-all.mjs` dan `node scripts/run-feature-suites.mjs`. Bila satu angka saja tidak cocok, berhenti.
4. Commit dan push ke branch PR #83 yang sama, dengan persetujuan untuk tiap langkah. Lalu tunggu CI `verify-all (generated artifact)` dan approval kontributor lain.

**Deployment tetap HOLD.**
