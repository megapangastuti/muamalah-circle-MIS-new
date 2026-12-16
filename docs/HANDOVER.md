# HANDOVER — titik masuk untuk developer berikutnya

Ditulis 16 Des 2026 (REC-02E) sebagai serah terima dari pemilik saat ini. Baca dokumen ini lebih dulu, lalu `CLAUDE.md` (aturan wajib, mengikat juga untuk sesi Claude), lalu bagian terakhir `docs/PROGRESS.md`. Bila dokumen ini berbeda dengan repository, **repository yang benar**: periksa ulang sebelum bertindak.

## 1. Kondisi repository (dicek 16 Des 2026)

| Ref | Commit | Keterangan |
|---|---|---|
| `development` | `7f1b16a0032d532ff77e7c3ce72968a70e87e089` | merge PR #77 (REC-02D) |
| `main` | `50ba2414c572825798811a44ad7fd367354aa66d` | merge PR #78 (`development` → `main`) |
| Tree keduanya | `76995580b4de5ed45390fcd3b99d1842019f12ab` | identik; isi `main` = `development` |

**Milestone recovery yang selesai** (semuanya di `development` dan `main`):

| Milestone | PR | Isi |
|---|---|---|
| REC-01 | #69 | Pemulihan baseline `development` (MCFITUR-43 s.d. 52, perbaikan Fn #63, proteksi SPPA) — `docs/REC-01-DEVELOPMENT-RECOVERY.md` |
| REC-02A | #71 | PR #64 (MCFITUR-52b, QR scanner) — `docs/REC-02A-PR64-INTEGRATION.md` |
| REC-02B | #73 | PR #65 (MCFITUR-56 Salin event, K2: whitelist tidak disalin) — `docs/REC-02B-PR65-INTEGRATION.md` |
| REC-02C | #75 | PR #67 (MCFITUR-57 Akun Notion guest) — `docs/REC-02C-PR67-INTEGRATION.md` |
| REC-02D | #77 | PR #68 (MCFITUR-58 Kalender & Konten Sosmed, izin Staff Media terbatas) — `docs/REC-02D-PR68-INTEGRATION.md` |
| Promosi | #78 | `development` → `main` |
| REC-02E | (PR ini) | Rekonsiliasi dokumentasi PR #66 dan handover ini; hanya dokumentasi |

PR asli #64, #65, #67, #68 sudah tertutup/ditandai merged. PR #66 (ringkasan status 12 Des) digantikan REC-02E dan ditutup sesudah REC-02E di-merge.

**Identitas artefak yang disetujui (REC-02D, sama untuk `main` dan `development`):**

| Artefak | SHA-256 | Byte |
|---|---|---|
| `dist/worker.js` (dihasilkan `node scripts/build.mjs`, tidak di-commit) | `0889c1d338688873a2629c967b4d8cbd16579d0c7dbd4d664f30ff0991535557` | 1.498.042 |
| Fn terdekode (`node scripts/asset-fn.mjs digest`) | `862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd` | 1.333.995 |
| Bundle eksperimen esbuild (bukan produksi) | `640e556cb909d9ab709e2c3832d80a497dddcfb0b11d60fad50c2b5f178c211f` | 1.434.732 |
| Sumber: 40 fragmen, digest | `50950d848b03aa1094c5743ade9d2dc9115e9c414bf732bfd73fea8dc4a48997` | — |

**Bukti verifikasi (commit `ae2e590`, checkout bersih, Node v24.14.0):** gate 15 PASS / 0 FAIL / 0 NOT RUN, P1 NOT APPLICABLE (run `2026-12-16T050915561Z-31896`); 17/17 suite fitur wajib; unit 16/16; validator call site 44/0; CI eksperimen 6/6 langkah, 13/13 skenario, egress 0. CI hosted (`verify-all (generated artifact)`, `experimental` linux/windows, `compare platform evidence`) sukses pada head PR #77 dan #78. `verify-all` di macOS belum diverifikasi ulang sejak catatan 13 Des (saat itu 6 FAIL lingkungan).

**Produksi:** snapshot rilis ter-track terakhir `worker-v2-MCFITUR-31.js`. `docs/PRODUCTION_HANDOVER.md` mencatat laporan pemilik bahwa rilis MCFITUR-32 (snapshot hanya di worktree lokal `tmp/release-525a4eb/`) sudah di-deploy; ID versi Cloudflare belum dicatat. MCFITUR-43 s.d. 58 **belum dirilis**. Merge ke `main` **bukan** deploy.

## 2. Keterbatasan yang masih terbuka

- **Pelanggaran kebijakan review:** PR #77 dan #78 di-merge tanpa approval kontributor lain. Review teknis PR #77 hanya self-review oleh agen implementasi (bukan review independen). Ruleset GitHub `protect-integration-v2` (main + development: deletion, non_fast_forward, required_status_checks) ada tetapi **enforcement: disabled** sejak 8 Des 2026; tidak ada proteksi branch klasik. Pemulihan adalah tindakan pemilik repo.
- **Belum dilakukan:** UAT browser (MCFITUR-43 s.d. 58), verifikasi dengan Notion asli (termasuk ID properti Content produksi), pembaruan Notion Peta Fitur / Permintaan Fitur.
- **Keamanan:** SEC-01 s.d. SEC-06 **terbuka** (`docs/SECURITY-BACKLOG-SEC-01-03.md`). Mitigasi SEC-05 (`mcAclOk`) hanya untuk izin baru Staff Media. Relasi Topics ditunda. Backlog review PR #77: **L1** (error `getPage` Staff Media membuka informasi keberadaan halaman dan +1 request Notion) dan **L2** (simpan form lengkap yang basi ditolak bila kolom terbatas berubah bersamaan). Belum ada perbaikan.
- **Deployment: HOLD.**

## 3. Batasan arsitektur tetap (ringkas; aturan lengkap di `CLAUDE.md` §3, §6–7, §33)

- Cloudflare Workers tetap runtime backend; Notion tetap database utama; penggunaan KV dan data lama dipertahankan.
- Google OAuth, Drive, Calendar, Gmail dan Zoom dipertahankan (scope dan konfigurasi tidak diubah).
- Tanpa migrasi database, VPS, microservices, layanan berbayar atau rewrite frontend penuh tanpa persetujuan eksplisit.
- Lanjutkan modular monolith dan Clean Architecture secara bertahap. Sumber otoritatif: fragmen `src/legacy/` dan `build` di `src/legacy/manifest.json`. `dist/` hasil build; `worker-v2-*` immutable.
- Aset Fn hanya diubah lewat `scripts/asset-fn.mjs`; setiap perubahan butuh digest yang direview manusia (`reviewedAssets`). Claude tidak boleh menyetujui divergence, pin, atau approval miliknya sendiri.

## 4. Urutan kerja yang disarankan

1. **Pulihkan pengaman kolaborasi:** pemilik repo mengaktifkan kembali ruleset (atau proteksi setara) dan mencatatnya; pastikan check wajib `verify-all (generated artifact)` dan approval kontributor lain berlaku.
2. **Review independen dan UAT:** kontributor lain mereview PR #77 (pakai checklist di deskripsi PR #77) sesudah merge; UAT browser Staff/PIC/Volunteer Media dan fitur MCFITUR-43 s.d. 58 dengan data uji.
3. **SEC-A — identitas dan otorisasi:** SEC-04, SEC-05, SEC-06 (+ L1, L2 bila relevan).
4. **SEC-B — privasi data:** SEC-01, SEC-02, SEC-03.
5. **Penilaian kesiapan rilis:** `docs/RELEASE_CHECKLIST.md` §H, `node scripts/release.mjs --id <n> --check`, catat ID versi Cloudflare.
6. **Lanjutkan ARCH-03A** (§5) lalu milestone Clean Architecture berikutnya.
7. **Optimasi performa** hanya berdasar pengukuran (`CLAUDE.md` §18).

Setiap langkah butuh persetujuan pemilik, branch dan PR sendiri.

## 5. ARCH-03A — cara melanjutkan (jangan merge checkpoint apa adanya)

- Branch `refactor/arch-03a-kv-json-reader` @ **`e7311310e32ec541872c319f1a5a19c288f8c3d5`** ("WIP: checkpoint ARCH-03A before weekend pause", 10 Des 2026), sama dengan remote. Pertahankan commit ini.
- Base checkpoint `c988caf` (sebelum MCFITUR-43). Checkpoint mengubah `src/legacy/19-kv-json-reader.js` (baru), `23-legacy-ls.js`, `26-legacy-Ss.js`, `manifest.json`, `active-equivalents.mjs`, `scripts/experiments/esbuild/evidence.mjs` (pin), `CLAUDE.md` dan `docs/PROGRESS.md`. Fragmen 26, pin esbuild dan PROGRESS juga diubah oleh REC-01 s.d. REC-02D, jadi konflik pasti ada.
- Rincian di dalam checkpoint: `docs/ARCHITECTURE-HANDOVER.md` dan `docs/ARCH-03A-ARTIFACT-REVIEW-PROPOSAL.md` (baca dengan `git show e7311310:<path>`). Status review terakhir: **REQUEST CHANGES**.
- Blocker yang belum selesai:
  1. Atribusi artefak AE-NOTIF-READS mem-pin hash Worker kandidat ARCH-03A seluruhnya, sehingga tidak tahan terhadap perubahan fitur sah (tidak refactoring-aware). Butuh desain validator fail-closed yang direview; jangan menaikkan batas atau melemahkan cek.
  2. Tes negatif `scripts/experiments/arch03a/scoped-attribution-proposal.test.mjs` bergantung pada fixture lokal yang di-ignore (`tmp/arch03a-baseline/worker.js`), jadi tidak bisa direproduksi dari checkout bersih.
  3. Branch harus disinkronkan dengan `development` terbaru lewat merge yang disetujui (bukan rebase), lalu identitas, pin dan bukti diukur ulang.
- Langkah: buat rencana dan minta persetujuan → merge `development` ke branch ARCH-03A (dengan persetujuan) → selesaikan blocker 1–2 → gate penuh dan CI hosted → review kontributor lain → PR.

## 6. Pengujian dan alur kerja

| Tujuan | Perintah |
|---|---|
| Build artefak | `node scripts/build.mjs` |
| Digest Fn | `node scripts/asset-fn.mjs digest` |
| Unit test | `npm run test:unit` |
| Gate penuh (15 tahap, wajib sebelum integrasi) | `node scripts/verify-all.mjs` |
| 18 suite fitur wajib (sesudah gate sukses; 17 → 18 sejak SEC-04) | `node scripts/run-feature-suites.mjs` |
| Validator call site Fn | `node alat-uji/rec01/proposal-d-callsites.mjs` |
| Verifikasi artefak aktif | `npm run verify:artifact` |
| CI eksperimen esbuild | `npm ci --prefix alat-uji/local-dev`, lalu `node scripts/experiments/esbuild/run-ci.mjs` |
| Lingkungan lokal (mock, 127.0.0.1) | `npm run dev` / `npm run smoke` — `alat-uji/local-dev/README.md` |

- **Tes terfokus cukup** selama implementasi dan untuk perubahan dokumentasi saja (cek diff, `git diff --check`, digest fragmen tidak berubah).
- **Verifikasi penuh wajib** sebelum integrasi perubahan source, tes, validator, workflow atau aset: gate penuh + 18 suite + CI eksperimen bila pin terdampak, sebaiknya dari checkout bersih. Perubahan Fn butuh paket persetujuan (pola AP-A s.d. AP-E di `docs/rec02d-approvals/`).
- CI hosted `verify-all (generated artifact)` dan approval kontributor lain tetap wajib untuk setiap merge.

## 7. Git

Ikuti `CLAUDE.md` "Git Collaboration Rules" dan `docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md`: satu tugas satu branch dari `development` terbaru; setiap fetch, branch, commit, push, PR dan merge butuh persetujuan per langkah; tanpa force push, rebase history bersama, atau bypass admin; merge commit saja.

**Stash DX-01:** `stash@{0}` `87fc9dc92cf91540f19d8c08a51c663ad722f3da` hanya ada di mesin pemilik saat ini. Isinya +4 baris catatan retrospektif DX-01 di `docs/PROGRESS.md` (tanpa file untracked/biner, tanpa data sensitif). Untuk pindah mesin: salin patch hasil ekspor (`dx01-stash-87fc9dc.patch`, SHA-256 `c6fc56e8189199e47e3202c7e685bd970c4d5f55f7878ed583ae9c761c3dc9d0`), cek dengan `git apply --check`, terapkan di branch dokumentasi yang disetujui. Patch tidak di-commit; jangan unggah tanpa persetujuan pemilik.

## 8. Kebijakan deploy

**Deployment HOLD.** Merge ke `main` bukan izin deploy. Jangan klaim siap produksi selama SEC-01 s.d. SEC-06, review independen dan UAT belum selesai. Deploy hanya lewat `docs/RELEASE_CHECKLIST.md` §H dengan persetujuan eksplisit pemilik; catat ID versi Cloudflare dan rollback di catatan rilis.
