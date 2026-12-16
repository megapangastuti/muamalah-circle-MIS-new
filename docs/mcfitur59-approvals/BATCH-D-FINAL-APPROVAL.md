# MCFITUR-59 (PR #83) — Batch D: paket persetujuan final gabungan

Status (16 Des 2026): **persetujuan pemilik AP-A, AP-B, AP-C (pin saja), AP-E1, dan AP-E2 diterapkan di working tree, belum di-commit.** Referensi di bawah ditulis oleh pemilik; Claude hanya menerapkannya. Verdict review teknis bukan otorisasi pemilik, dan otorisasi persetujuan bukan otorisasi rilis. Deployment **HOLD**.

| Kategori | Status |
|---|---|
| Perubahan yang diotorisasi pemilik | Diterapkan: AP-A, AP-B, pin AP-C, referensi AP-E1, dan referensi AP-E2 |
| Hasil review teknis | AP-A/AP-B: APPROVE bersyarat (identitas tidak berubah, terpenuhi). AP-E2: APPROVE WITH NON-BLOCKING NOTES. |
| Verifikasi lokal | Lulus (16 Des 2026, Windows, Node v24.14.0, HEAD `9c7e070` + 11 perubahan working tree): `verify-all` run `2026-12-16T105832061Z-18984` = 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE (A4 548 + 19 divergensi terdeklarasi / 0 gagal, equivalents 11/11; A9 56/56); unit test 16/16; 19/19 feature suite; `run-ci.mjs` run `local-c976fcdbf6a4fc94877a89b2a0af7e9b` (6 langkah PASS, production `3c1c5cc8…`, experimental `67b2c126…`). Bukti: `alat-uji/mcfitur34/work/verify-all.json`, `tmp/esbuild-poc/mc42a-evidence.json`, serta log unit test dan feature suite di folder backup eksternal `E:\project\backup-mcfitur59-20261216\evidence-20261216\`. |
| Verifikasi hosted | **Belum**. Termasuk AP-C Linux/Windows/compare. |
| Otorisasi rilis/deployment | **Belum** (HOLD) |

## Baseline (diverifikasi 16 Des 2026)

| Item | Nilai |
|---|---|
| Branch | `feature/mcfitur-59-konten-brief-assign` |
| HEAD lokal | `9c7e07039ff8b7a6bd49acd6784f3ca5edaa6b2b` (merge `9fcddbb932faba2021316f680c2b0db1907eb52c` + `922a01de47ece5b086d56bf912b8501056cda056`; belum di-push) |
| Perubahan belum di-commit | Batch B/C (6 file) + Batch D (dokumen ini) |
| Fn terdekode | `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6`, 1.309.556 byte |
| Worker (`dist/worker.js`) | `3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c`, 1.478.405 byte |
| Bundle eksperimental (Windows lokal) | `67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7`, 1.413.832 byte |

`src/` identik dengan HEAD dan dengan commit kandidat beku `9fcddbb`. Setiap perubahan sumber setelah ini membatalkan identitas di atas, dan juga persetujuan AP-A, AP-B, dan AP-C yang terikat padanya.

## AP-A — digest Fn yang direview (registri historical-only) — DISETUJUI, diterapkan (`MCFITUR-59-AP-A-OWNER-APPROVAL-2026-12-16`)

| Aspek | Isi |
|---|---|
| Identitas yang direview | Fn `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6` |
| Cakupan | Hanya deklarasi divergensi HC02 (suite `test`, pola `^frontend app\.js \(Fn\) = MCFITUR-30 app\.js \+ only the T3, T4 and T5 client patches…`). Lima belas deklarasi lain tidak berubah. Tidak ada assertion historis yang dilemahkan; HC02 tetap divergen hanya untuk Fn dengan digest persis ini. |
| File dan entri | `alat-uji/mcfitur34/historical-only.json:23`, field `reviewedAssets.Fn`, `approval`, dan `reason` pada deklarasi tersebut |
| Nilai lama | `"reviewedAssets": { "Fn": "862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd" }` |
| Nilai usulan | `"reviewedAssets": { "Fn": "650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6" }` |
| `approval` | Tambahkan di akhir: `; <REFERENSI AP-A MCFITUR-59 DARI PEMILIK> (Fn 650ba25d)`. Rantai referensi lama dipertahankan persis. |
| `reason` | Tambahkan satu kalimat MCFITUR-59 yang merangkum delta Fn: blok `mc59*` (PF-4 `k(Z(l.url))`, picker `konten/kandidat`, `base` di `mc59After`), hook form dan simpan (`sv59`), tombol kartu, panel detail, Template disembunyikan, "Yang baru" v59 dengan teks hapus khusus Koordinator, dan penghapusan modul Repliz (`#/repliz` → `mc23Moved`). |
| Syarat referensi | Ditulis pemilik; unik; tidak berupa wildcard, alamat email, atau teks otomatis. Format yang dipakai sebelumnya, misalnya `REC-02D-AP-A-OWNER-APPROVAL-2026-12-16`, hanya contoh format dan **bukan** referensi untuk MCFITUR-59. |
| Efek yang diharapkan | A4: HC02 diterima sebagai divergensi yang dideklarasikan, dan AE-ASSET-Fn lulus. |

## AP-B — manifest call site yang direview — DISETUJUI, diterapkan (`MCFITUR-59-AP-B-OWNER-APPROVAL-2026-12-16`)

| Aspek | Isi |
|---|---|
| Fn kandidat | `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6` |
| File | `alat-uji/rec01/proposal-d-callsites.json` |
| `candidateFn` (baris 5) | `862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd` → `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6` |
| `note` (baris 2) | Tambahkan: entri 48–52 dari `docs/mcfitur59-approvals/AP-B-callsite-proposal.json`, terikat ke Fn `650ba25d…`, beserta referensi persetujuan pemilik |
| Entri 1–47 | Tidak berubah, byte demi byte |
| Entri 48–52 | Ditambahkan di akhir `sites`, persis dari `AP-B-callsite-proposal.json`. Hanya field `approval` yang diganti dengan referensi pemilik. |

Lima call site yang ditambahkan (masing-masing tepat 1×):

| # | Identity | Call | Owner | Jenis |
|---|---|---|---|---|
| 48 | `b3afcc55bd478eaff27b88d4f91541b5161a6ffde9d83d662becaa4f3391fde8` | `T("rows/"+N(e.id),{method:"PATCH",body:{values:u}})`, guard `var sv59=await ` | ke>onsubmit | relokasi dari referensi `12e9cf06…` |
| 49 | `d379475a30804c81ab6ba0aaebc33d94fd88cfba8f143021f5b3ed48e8336eb5` | `T("db/"+N(a.id)+"/rows",{method:"POST",form:d})`, guard `else var sv59=await ` | ke>onsubmit | relokasi dari referensi `dfb83c26…` |
| 50 | `39e69381aabb0d7b662e76be34c08e0ec0ffede9c066f065af33af9ebaf9f210` | `T("upload",{method:"POST",form:fd})` | mc59Docs>onchange | baru |
| 51 | `245167ef36fbc6736c48aa914043497a7268ea1afab1846c1278be55c8d692d8` | `T("konten/kandidat")` | mc59Pick>onclick (label heuristik; dipanggil saat form dirender) | baru |
| 52 | `26cb4de6fbcf303f7c0ab3896de10e6b95c79370dba7aab77c24ba1c0b302fa7` | ``T(`konten/${N(id)}/assign`,{method:"POST",body:{emails:now,base:st.base}})`` | mc59After | baru |

**Bukti bahwa tidak ada call site lain yang ikut disetujui** (simulasi dengan scanner `proposal-d-callsites.mjs` versi Batch B/C, Fn final terhadap referensi `1dfa6e81…`):
- Dengan entri 48–52, `callSiteErrors` = 0. Membuang satu entri menghasilkan UNREVIEWED untuk site tersebut.
- Total site tambahan terhadap referensi = 52 = 47 entri lama + 5 entri baru.
- Lima site yang dihapus (`repliz/spec`, `repliz/call`, `repliz/status`, dan dua site relokasi) milik referensi MCFITUR-31, jadi tidak perlu entri hapus.
- Jumlah setTimeout/setInterval/fetch/T/addEventListener sama dengan MCFITUR-58 (67/15/9/415/92).
- Tujuh mutan semantik T3.6e ditolak dengan alasan spesifik, tanpa BINDING.
- Opsi `visit` yang ditambahkan Batch B/C tidak mengubah perilaku scanner untuk konsumen lama (`proposal-d-callsites.mjs:124`, `:136`).

**Efek yang diharapkan:** AE-CLIENT-CALLSITES (A4) dan T3.6e (A9) lulus.

## AP-C — pin bukti esbuild eksperimental — pin DIOTORISASI dan diterapkan (`MCFITUR-59-AP-C-PIN-AUTHORIZATION-2026-12-16`); verifikasi hosted TERTUNDA

| Aspek | Isi |
|---|---|
| File | `scripts/experiments/esbuild/evidence.mjs:8`, objek `EXPECTED` |
| Nilai saat ini di HEAD | `production: { sha256: 'b1e8b42c684d1b1c6fc10daaff219f09684f106fc3d85d50a2f8b1c89eb5e976', bytes: 1475921 }`, `experimental: { sha256: '2e3a5e2e76ab7dff37d1c99e98a094318d0a424a28767ce23703e49c8cb23791', bytes: 1412429 }`. Ini nilai sebelum R-1 yang dipertahankan merge; pin R-1 `db086ae0…` sudah digantikan. |
| Nilai usulan | `production: { sha256: '3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c', bytes: 1478405 }`, `experimental: { sha256: '67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7', bytes: 1413832 }` |
| Tidak berubah | `node: 'v24.14.0'`, `esbuild: '0.28.2'` |
| Provenance lokal | `tmp/esbuild-poc/provenance.json`: Windows, Node v24.14.0, esbuild 0.28.2, lockfile `85365f102a71e1f8d8cc691c665472ce52081822c1e621e831af51a8bfe72447`, production `3c1c5cc8…`/1.478.405, artifact `67b2c126…`/1.413.832 |

AP-C dipisah menjadi dua langkah:

1. **Otorisasi pin (keputusan pemilik):** mengizinkan perubahan `EXPECTED` ke nilai di atas. Setelah langkah ini statusnya "pin diperbarui, **belum** terverifikasi lintas platform".
2. **Verifikasi hosted (bukti CI):** workflow `.github/workflows/esbuild-experimental.yml` pada commit yang memuat pin ini. Job `verify` harus hijau di Linux **dan** Windows, dan job `compare` juga harus hijau. Hasil CI PR #83 yang ada sekarang (`922a01d`) memakai pin lain, jadi tidak berlaku.

Verifikasi lintas platform belum ada dan tidak boleh diklaim sebelum CI hosted selesai.

## AP-D — 19 suite wajib (DISETUJUI, sudah diterapkan)

- `scripts/run-feature-suites.mjs` memuat 19 suite; `alat-uji/mcfitur59/test-konten-assign.mjs` di baris 50, setelah MCFITUR-58.
- `scripts/tests/rec02a-feature-suites.unit.test.mjs` mengunci 19 suite dan path tersebut.
- `.github/workflows/regression.yml` menjalankan `node scripts/run-feature-suites.mjs` setelah `verify-all` sukses (baris 66). Komentar baris 61 mencatat AP-D.
- Inventaris tidak diubah oleh Batch D.
- **Yang masih tersisa:** run lokal penuh dan run hosted pada commit final. Keduanya belum dilakukan untuk kandidat ini.

## AP-E1 — pensiun satu assertion historis Repliz — DISETUJUI, diterapkan (`MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16`)

| Aspek | Isi |
|---|---|
| Assertion yang dipensiunkan | `[has('...mc58Split(a.props["Link Content Final (lainnya)"])'), "Repliz scheduling takes the extra final links"]` |
| Asal historis | Ditambahkan MCFITUR-58 (`253d267`). Di development `7ecdc19` berada di `alat-uji/mcfitur58/test-kalender-konten.mjs:397`. |
| Pengganti (sudah di branch) | `alat-uji/mcfitur58/test-kalender-konten.mjs:400`: `[!has("Jadwalkan via Repliz") && !has("repliz/call") && !has("async function gs("), "Repliz scheduling removed (MCFITUR-59)"]` |
| Alasan | Keputusan D4 menghapus seluruh integrasi Repliz, termasuk tombol penjadwalan `gs()`. Assertion lama tidak bisa lagi benar. Penggantinya menuntut tidak ada jalur penjadwalan Repliz yang tersisa. |
| Cakupan | Hanya assertion ini. Assertion keamanan REC-02D lain di file tersebut identik dengan development. |
| Keputusan pemilik yang masih diperlukan | (1) Konfirmasi pensiun assertion ini dengan cakupan persis di atas. (2) Referensi persetujuan yang ditulis pemilik untuk menggantikan teks `(owner approval 16-12-2026, PR #83 final correction batch)` di komentar `test-kalender-konten.mjs:397`. Teks itu ditulis oleh Claude, jadi bukan referensi pemilik. |

## AP-E2 — kredit penghapusan baca KV `nr()` (validator AE-NOTIF-READS) — DISETUJUI, diterapkan (`MCFITUR-59-AP-E2-OWNER-APPROVAL-2026-12-16`)

| Aspek | Isi |
|---|---|
| Cakupan kredit | Tepat satu entri `REMOVED_READ_FNS`: `nr` / `async function nr(a, e) {` / baris baca `access_cfg` / alasan "MCFITUR-59: Repliz removed (nr() was the /api/me Repliz menu flag)". Kredit maksimal −1 baca raw. |
| Implementasi | `alat-uji/mcfitur34/active-equivalents.mjs:224-327`: `recordReadSite`, `rawReadSites`, dan `removedReadCredit`. Scanner token `scanCall(..., { limit, visit })` di `alat-uji/rec01/proposal-d-callsites.mjs:54`. `notifReadsSource()` tetap memakai aturan total `rawA - inBody - inQn === rawR - credit`. |
| Syarat kredit | Situs `nr` di referensi persis cocok; top-level `nr` hilang, atau deklarasinya tetap persis sama; tidak ada situs referensi lain yang hilang; tidak ada baca atau binding baru di luar pengecualian Qn dan `mc35ReadList`; scan cocok dengan hitungan literal. Bila atribusi ambigu, hasilnya ditolak (fail-closed). |
| Bukti mutasi | T3.16 (`scripts/tests/transition.test.mjs:364` dst.): 29/29 mutan ditolak. Rinciannya 8 mutan dasar dan AP-E2 awal, 4 mutan Qn MCFITUR-37A, dan 17 mutan sumber baru. Alasan setiap mutan diperiksa lewat regex (`why`, `QN_WHY`), dan tidak ada kredit `nr` yang diberikan pada mutan (`noE2Credit`). Tiga kontrol positif lulus: referensi terhadap dirinya (kredit 0), kandidat (kredit 1), dan kontrol literal/komentar. `duplicateReadInQ` tetap hanya ditolak di runtime. |
| Review teknis terarah | **APPROVE WITH NON-BLOCKING NOTES**. Temuan M-2 selesai secara teknis. |
| Pengakuan C-1 (pemilik, opsi A) | Atribusi situs baca berlaku untuk semua kandidat. Perubahan format, nama, atau letak pada situs baca yang dilindungi bisa menggagalkan validasi walaupun perilaku runtime setara, dan memerlukan pembaruan validator atau kebijakan yang direview. Ini bukan penghalang modernisasi; validasi yang sadar refactoring dievaluasi terpisah. Pengakuan ini **tidak** mengizinkan penerapan registri final. |
| Keterbatasan yang diketahui | C-2: akses KV tersembunyi (template/`Reflect`/konkatenasi/helper cache) tidak terlihat, dan sudah ada sebelum koreksi. C-3: perpindahan di dalam fungsi yang sama dengan baris dan kolom identik tidak terdeteksi. Keduanya bukan jaminan baru dan tidak diperbaiki. |
| Perubahan final saat disetujui | (1) Ganti penanda komentar `// MCFITUR-59 AP-E2 proposal.` di `active-equivalents.mjs:224` dengan referensi persetujuan dari pemilik. Ini perubahan komentar saja; logika validator dan mutan tidak berubah. (2) Perbarui status AP-E2 di `README.md` dan dokumen ini menjadi disetujui, beserta referensinya. Tidak ada file registri JSON untuk AP-E2. |

## Keputusan pemilik

Sudah diputuskan (16 Des 2026) dan diterapkan di working tree:

1. **AP-A:** disetujui, `MCFITUR-59-AP-A-OWNER-APPROVAL-2026-12-16`.
2. **AP-B:** disetujui, `MCFITUR-59-AP-B-OWNER-APPROVAL-2026-12-16`.
3. **AP-C langkah 1 (pin):** diotorisasi, `MCFITUR-59-AP-C-PIN-AUTHORIZATION-2026-12-16`. Langkah 2 (CI hosted) masih tertunda.
4. **AP-E1:** disetujui, `MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16`. Persetujuan ini tidak mengizinkan D5, penghapusan assertion lain, atau perubahan izin hapus/pulihkan.
5. **AP-E2:** disetujui, `MCFITUR-59-AP-E2-OWNER-APPROVAL-2026-12-16`. Hanya kredit `nr`/`access_cfg`, maksimal satu baca.

Masih diperlukan:

6. **D5 dan freeze kolaborasi:** konfirmasi tercatat dari kontributor lain (misalnya di PR #83). Belum ada bukti.
7. **Git:** izin terpisah untuk commit dan push ke PR #83, setelah verifikasi lokal penuh.

## Perintah verifikasi manual (PowerShell, setelah AP-A/B/C/E1/E2 diterapkan)

Jalankan dari root repository secara berurutan. Hentikan di langkah pertama yang gagal. Transition (A9), resource (A6), dan notifikasi (A10) sudah termasuk di `verify-all`, jadi tidak dijalankan terpisah.

```powershell
Set-Location E:\project\muamalah-circle-MIS-new
git status --short; git rev-parse HEAD

# 1. Build dan identitas produksi
node scripts/build.mjs; if ($LASTEXITCODE -ne 0) { throw "build gagal" }
(Get-FileHash dist\worker.js -Algorithm SHA256).Hash.ToLower()   # harus 3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c
(Get-Item dist\worker.js).Length                                  # harus 1478405
node scripts/asset-fn.mjs digest; if ($LASTEXITCODE -ne 0) { throw "digest Fn gagal" }   # authoritativeDecodedSha256 = 650ba25d…, bytes 1309556

# 2. Unit test arsitektur (sama dengan langkah CI)
npm run test:unit; if ($LASTEXITCODE -ne 0) { throw "unit test gagal" }

# 3. Engineering gate penuh
node scripts/verify-all.mjs --track all; if ($LASTEXITCODE -ne 0) { throw "verify-all gagal" }
# Lulus bila: H1–H4 dan A1–A11 = 15 PASS, masing-masing tepat sekali, P1 NOT APPLICABLE, 0 FAIL, 0 NOT RUN

# 4. Inventaris feature suite wajib (19 suite)
node scripts/run-feature-suites.mjs; if ($LASTEXITCODE -ne 0) { throw "feature suite gagal" }

# 5. Bukti eksperimental lokal (Windows), terhadap pin AP-C
node scripts/experiments/esbuild/run-ci.mjs; if ($LASTEXITCODE -ne 0) { throw "bukti esbuild lokal gagal" }
$ev = Get-Content tmp\esbuild-poc\mc42a-evidence.json -Raw | ConvertFrom-Json
$ev.platform; $ev.artifacts.production.sha256; $ev.artifacts.experimental.sha256   # win32, 3c1c5cc8…, 67b2c126…
```

Catatan:
- `verify-all` mengunci jumlah pemeriksaan tertentu. Jika ada perbedaan jumlah, laporkan sebagai temuan; konstanta itu tidak boleh diubah tanpa review.
- Hasil lokal (langkah 1–5) **tidak** menggantikan CI hosted. Pada commit yang di-push, yang harus hijau adalah: `verify-all (generated artifact)`, langkah unit test dan feature suite di `regression.yml`, serta `esbuild-experimental.yml` (verify Linux, verify Windows, compare).

## Blocker rilis yang masih terbuka

| Blocker | Status |
|---|---|
| Otorisasi final AP-A, AP-B, AP-C (pin), dan AP-E2 | **Selesai** (16 Des 2026), diterapkan di working tree, belum di-commit |
| Referensi AP-E1 dari pemilik | **Selesai**, `MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16` |
| Verifikasi hosted AP-C (Linux, Windows, compare) | Belum |
| Konfirmasi penolakan D5 oleh kontributor lain | Belum tercatat (PR #83 tanpa komentar atau review) |
| Konfirmasi freeze kolaborasi | Pemilik **meminta** freeze pengembangan kepada kontributor lain (16 Des 2026) sampai pemilik mengumumkan integrasi selesai. Pengakuan kontributor belum tercatat. |
| Regresi lokal penuh (langkah 1–5) | **Selesai, lulus** (lihat baris "Verifikasi lokal" di atas) |
| Izin commit dan push ke PR #83 | Commit lokal diizinkan pemilik (16 Des 2026). Push **belum** diizinkan. |
| CI hosted: `verify-all`, Linux/Windows build, compare | Belum (hasil yang ada untuk `922a01d` tidak berlaku) |
| Review manusia PR oleh kontributor lain (bukan self-approval) | Belum |
| Identitas deployment Cloudflare aktif dan kesiapan rollback | Belum diverifikasi. Build historis `be7f3cf7…` dan `b1e8b42c…` memuat D5. |

Deployment tetap **HOLD**.
