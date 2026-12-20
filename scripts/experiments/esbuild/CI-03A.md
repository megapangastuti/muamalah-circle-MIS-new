# CI-03A / CI-03A.1 — evidence kandidat artefak (pelengkap, bukan persetujuan)

Workflow `.github/workflows/esbuild-candidate-evidence.yml` menghitung identitas **kandidat** dua artefak hasil build pada setiap pull request yang menyentuh `src/**`, `scripts/**`, workflow ini, atau konfigurasi dependensi (`.gitattributes`, `.npmrc`, `.nvmrc`, `.node-version`, `package.json`/`package-lock.json` root dan `alat-uji/local-dev/`):

| Artefak | Dibangun oleh | Pin disetujui (hanya dibaca) |
|---|---|---|
| Worker `dist/worker.js` | `scripts/build.mjs` | `EXPECTED.production` di `evidence.mjs` |
| Bundle esbuild | `assemble()` di `scripts/experiments/esbuild/build.mjs` | `EXPECTED.experimental` di `evidence.mjs` |

Workflow ini **tidak** menyetujui apa pun, **tidak** mengubah pin, tidak menulis ke repository, dan tidak melakukan deploy. `regression.yml` (gate wajib) dan `esbuild-experimental.yml` tetap otoritatif; workflow ini jangan dijadikan required check selama memakai filter path.

## Klasifikasi risiko

**Risiko tinggi (perubahan CI/tooling), wajib review teknis manusia.** Risiko runtime aplikasi rendah, karena tidak ada perubahan `src/`, pin, atau gate wajib. Namun perubahan ini menyentuh eksekusi GitHub Actions, pembuatan identitas artefak, provenance build, verifikasi rantai pasok, dan pemrosesan kode PR yang tidak tepercaya. Auto-merge tidak boleh diaktifkan untuk PR CI-03A atau perubahan berikutnya pada file-file ini. Klasifikasi yang sama berlaku untuk CI-03A.1: wajib review teknis independen oleh manusia sebelum merge.

## Cara kerja

1. Job `candidate evidence (linux|windows)`: checkout merge commit PR (`fetch-depth: 2`, tanpa kredensial), Node 24.14.0, `npm ci --ignore-scripts` dari lockfile local-dev, tes `candidate-evidence.test.mjs`, lalu `candidate-evidence.mjs generate`.
2. `generate` memverifikasi bahwa commit yang di-checkout = `GITHUB_SHA`, parent pertama = base SHA PR dan parent kedua = head SHA PR; menghitung hash tree dari file di disk (index sementara) dan mewajibkan sama dengan tree commit; lalu **dua ronde build bersih** (hapus `dist/worker.js`, build ulang, bundle esbuild di proses baru). Kedua ronde harus identik byte-per-byte. Input dan working tree diperiksa ulang setelah build.
3. Metadata `tmp/ci-03a/candidate-evidence.json` diunggah (retensi 3 hari). Isinya hanya identitas dan hash, tanpa Worker, data, atau kredensial.
4. Job `compare candidate evidence` mengunduh tepat dua metadata dari run **dan** attempt yang sama, memvalidasinya terhadap checkout-nya sendiri, membandingkan Linux dan Windows, lalu menulis ringkasan ke halaman run dan mengunggah `ci03a-comparison-<run>-<attempt>` (retensi 14 hari).

```text
PR (pull_request, token read-only)
 ├─ candidate (linux)   : checkout merge → verifikasi base/head/tree → build ×2 → metadata
 ├─ candidate (windows) : checkout merge → verifikasi base/head/tree → build ×2 → metadata
 └─ compare (linux)     : unduh 2 metadata run+attempt ini → validasi ketat → bandingkan → ringkasan
```

## Skema metadata `ci-03a-candidate-evidence/2`

Semua field wajib, field lain ditolak. Tidak ada waktu, host, atau path absolut. CI-03A.1 menaikkan format dari `/1` ke `/2` (perbandingan: `ci-03a-candidate-comparison/2`); record `/1` ditolak oleh validator `/2`. Ini tidak berdampak karena metadata selalu dibuat dan dibandingkan dalam run yang sama, tetapi artifact run lama tidak bisa divalidasi ulang dengan tooling baru.

| Field | Isi |
|---|---|
| `format`, `trust` | `ci-03a-candidate-evidence/2`, `candidate-consistency-only` |
| `run` | `id` (run ID), `attempt`, `event` |
| `git` | `kind` (`pull-request-merge` atau `ref`), `headSha`, `baseSha` (null untuk `ref`), `integrationCommit` (merge commit sintetis GitHub), `integrationTree`, `sourceTree` (tree dari file di disk yang benar-benar dibangun) |
| `platform` | `os` (`linux`/`win32`), `arch` (`x64`), `image` (image runner, informatif) |
| `toolchain` | `node`, `esbuild` (terpasang), `esbuildLocked` (lockfile) |
| `buildInputs` | **Dependensi build yang sebenarnya dibaca**: `digest` SHA-256 atas `path\0sha256\n` dari manifest, setiap fragmen di manifest, `.gitattributes`, skrip build/policy/esbuild/evidence, generator, workflow, `package.json` dan lockfile local-dev; `files` jumlahnya |
| `sourceInventory` | **Inventori pelengkap**, bukan bukti dependensi: digest yang sama atas semua file terlacak Git di `src/`, `scripts/**/*.mjs`, workflow ini, dan konfigurasi dependensi; `files` jumlahnya. Setiap build input wajib terlacak Git |
| `source` | `sourceIdentity()` yang sama dengan provenance `dist/worker.js`; harus **sama persis** (tanpa field tambahan atau hilang) dengan nilai yang dihitung ulang oleh job compare dari checkout-nya |
| `lockfileSha256` | SHA-256 `alat-uji/local-dev/package-lock.json` |
| `artifacts` | `worker` dan `esbuild`, masing-masing `sha256` dan `bytes` |
| `rounds` | dua pasangan identitas dari dua build bersih |
| `deterministic` | `true` hanya jika semua ronde identik |
| `pinStatus` | `worker`/`esbuild`: `match` atau `differ` terhadap pin disetujui |

Path di `buildInputs` dan `sourceInventory` diurutkan, unik, dan memakai `/`; path absolut, huruf drive, `\`, serta segmen kosong, `.` atau `..` ditolak, sehingga digest sama di Linux dan Windows.

Evidence otomatis tidak berlaku ketika head, base, merge tree, input build, inventori sumber, lockfile, Node, esbuild, run ID atau attempt berubah.

## Tanggung jawab

- **Kontributor**: tidak perlu menghitung hash. Buat PR seperti biasa; jika `esbuild experimental` gagal karena pin, tunggu atau minta pemelihara memakai evidence CI-03A.
- **Pemelihara**: meninjau evidence kandidat, memutuskan pembaruan pin, dan menyiapkannya sebagai perubahan terpisah yang direview. Pembaruan pin tetap memerlukan persetujuan manusia sesuai `CLAUDE.md` §33.

## Panduan pemelihara

- **Melihat hasil**: tab PR → *Checks* → `esbuild candidate evidence` → halaman run; ringkasan ada di bagian *Summary*. File lengkap ada di artifact `ci03a-comparison-<run>-<attempt>`.
- **Evidence kandidat vs pin disetujui**: `pinStatus: differ` hanya berarti identitas kandidat berbeda dari `EXPECTED` di `evidence.mjs`. Itu bukan persetujuan. Pin diubah manual, dalam commit yang direview, setelah diff sumber diperiksa. Sesudahnya `esbuild experimental` dan `regression` harus lulus pada commit final.
- **Evidence basi**: bandingkan `git.headSha` dengan commit terakhir PR, dan `run.id`/`attempt` dengan run terbaru. Push baru atau base yang bergerak menghasilkan run baru. Pakai hanya run terbaru yang hijau untuk head PR saat ini.
- **Peringatan tooling**: mencakup `scripts/**/*.mjs`, workflow ini, `.gitattributes`, `.npmrc`, `.nvmrc`, `.node-version`, `package.json` dan `package-lock.json` (root dan local-dev). Jika ringkasan menyebut PR mengubah tooling evidence atau konfigurasi dependensi, evidence itu dilaporkan oleh tooling yang diubah kandidat. Tinjau diff tooling dulu, atau hitung ulang secara lokal dari checkout tepercaya.
- **Linux dan Windows berbeda**: jangan pilih salah satu. Periksa `buildInputs`/`lockfileSha256` (CRLF, `.gitattributes`, lockfile), versi Node/esbuild, dan diff artefak. Perbedaan harus dijelaskan dan diperbaiki sebelum pin diperbarui.
- **Build tidak deterministik**: `repeated-build nondeterminism` berarti dua build pada platform yang sama berbeda. Itu cacat build, bukan alasan memperbarui pin. Cari sumber waktu, urutan, atau path dalam proses build.
- **Base/head basi**: `stale base SHA` atau `stale head SHA` berarti merge commit yang di-checkout tidak cocok dengan event. Push commit baru atau tutup-buka PR agar GitHub membuat merge commit baru. *Re-run* memakai payload event yang sama.
- **Menjalankan ulang**: gunakan *Re-run all jobs* (attempt baru; metadata attempt lama tidak diterima), atau *Actions → esbuild candidate evidence → Run workflow* pada branch (mode `ref`, tanpa base; trigger `workflow_dispatch` tersedia karena workflow aktif di branch default `main`, diverifikasi 20 Des 2026, tetapi belum pernah dijalankan). *Re-run failed jobs* sengaja gagal tertutup. Job platform yang sukses tidak diulang dan metadatanya tetap bernama attempt lama, sehingga compare pada attempt baru menolak karena evidence platform hilang. Jika build platform gagal atau dibatalkan, compare tidak berjalan (`needs`), jadi tidak ada perbandingan sukses.
- **Lokal** (perlu commit bersih dan dependensi local-dev dari lockfile):

```powershell
node scripts/experiments/esbuild/candidate-evidence.test.mjs
node scripts/experiments/esbuild/candidate-evidence.mjs generate
Get-Content tmp/ci-03a/candidate-evidence.json
```

`generate` menghapus dan membangun ulang `dist/worker.js` (artefak hasil build, di-ignore Git); jangan jalankan bersamaan dengan `verify-all` atau `run-ci.mjs`. Jika proses dihentikan paksa dan `tmp/ci-03a/ci03a.lock` tertinggal, pastikan tidak ada proses aktif sebelum menghapusnya.

## Batas kepercayaan

- Kode PR berjalan dengan token read-only tanpa secret (`pull_request`, bukan `pull_request_target`). Nilai event hanya lewat `env`, tidak diinterpolasi ke script.
- Kode kandidat dapat mengubah generator dan workflow ini, sehingga metadata adalah **bukti konsistensi yang dilaporkan sendiri**, bukan bukti tepercaya. Job compare menandai perubahan tooling, tetapi tanda itu juga dapat dihapus oleh PR yang berniat buruk. Pemelihara wajib melihat daftar file PR.
- Checkout kandidat maupun job compare **tidak** tepercaya secara independen: keduanya menjalankan kode dari merge commit PR. Validasi ketat dan sanitasi hanya menangkap kesalahan dan inkonsistensi, bukan kandidat yang sengaja mengubah tooling.
- Hash yang cocok tidak membuktikan aplikasi aman, benar, atau disetujui.
- Tindak lanjut usulan (CI-03B): workflow `workflow_run` dari branch default yang hanya mengunduh metadata (tanpa mengeksekusi kode PR) dan memvalidasinya dengan tooling dari base tepercaya, atau perhitungan ulang lokal oleh pemelihara dari checkout tepercaya.

## Teks tidak tepercaya di Summary dan log (CI-03A.1)

Nama field asing, path dari diff tooling kandidat, dan pesan FAIL disaring dengan `plainText()` sebelum ditulis ke *Summary* atau log: hanya huruf, angka, spasi, dan `.,:;=/'"()_+-` yang dipertahankan; karakter lain (termasuk `[ ] < > | ` dan baris baru) menjadi `?`, dan panjangnya dibatasi. Link Markdown, HTML, sel tabel, dan backtick dari kandidat tidak dapat muncul di ringkasan, sementara teks diagnostik tetap terbaca.

## Kompatibilitas modular dan kontrak MOD-01C

Modul hasil ekstraksi MOD-01C berada di `src/legacy/24-published-projects-projection.js`, sebagai fragmen manifest (bukan di `src/backend/`; pemisahan direktori backend belum dilakukan). `buildInputs` mengambil sumber aplikasi **hanya** dari `discoverBuildInputs(fragmentDir)` di `scripts/source-policy.mjs`, fungsi yang juga dipakai `scripts/build.mjs`, `assemble()`, `sourceIdentity()` dan pemeriksaan freshness: `[manifest, ...fragments]` dalam urutan manifest, divalidasi di sana (path aman, tidak hilang, tidak duplikat). `candidate-evidence.mjs` tidak lagi mem-parse manifest sendiri. Byte sumber di-hash dari byte yang diserahkan discovery ke build; file tooling (`BUILD_TOOL_FILES`, termasuk `scripts/verify-artifact.mjs`) ditambahkan terpisah. `sourceInventory` tetap inventori pelengkap dan tidak membuktikan dependensi artefak.

Kontrak integrasi:

1. Satu daftar input deterministik (`discoverBuildInputs`) dibaca oleh `scripts/build.mjs`, `assemble()` dan `candidate-evidence.mjs`.
2. `sourceIdentity()` dan provenance mencakup digest modul, sehingga provenance basi ditolak bila modul berubah tanpa build ulang.
3. Kedua artefak memuat modul yang sama dan tetap deterministik di Linux dan Windows.
4. Pembaruan pin `EXPECTED` disetujui manusia dalam perubahan terpisah yang direview.

Urutan integrasi: **CI-03A.1 (PR #117, sudah merge) → verifikasi kompatibilitas gabungan (branch `integration/mod-01c-candidate-evidence`: MOD-01C + discovery bersama di evidence) → integrasi MOD-01C setelah review dan persetujuan pin**. Tes terarah di `candidate-evidence.test.mjs` memeriksa modul ada di `buildInputs` dan `sourceInventory`, trigger `src/**`, identitas sumber dan provenance basi, serta input hilang, tidak valid, duplikat, atau tidak terlacak.

## Biaya dan retensi

Perkiraan per run: Linux 2–3 menit, Windows 4–6 menit (sebagian besar `npm ci`), compare kurang dari 1 menit; dua build hanya beberapa detik. Repository ini publik, dan runner standar GitHub untuk repository publik saat ini tidak dikenai biaya menit; tetap periksa kebijakan GitHub terbaru. Concurrency membatalkan run lama pada PR yang sama. Artifact berukuran beberapa KB: metadata platform 3 hari, perbandingan 14 hari.

## Rollback

Hapus `.github/workflows/esbuild-candidate-evidence.yml`, `candidate-evidence.mjs`, `candidate-evidence.test.mjs` dan dokumen ini melalui PR biasa, atau nonaktifkan workflow di *Actions → esbuild candidate evidence → Disable workflow*. Tidak ada pin, gate wajib, ruleset, atau data yang perlu dipulihkan. CI-03A.1 saja dapat dibatalkan dengan revert commit-nya melalui PR; skema kembali ke `/1`.
