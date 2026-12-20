# MOD-02C — Adapter repository Published Projects

Status: **di-merge ke `development`** lewat PR #124. MOD-02 (MOD-02A sampai MOD-02D) **selesai secara teknis** (penerimaan maintainer 20 Des 2026). Temuan tata kelola tetap terbuka, lihat bagian "Tata kelola". Belum dipromosikan ke `main`; belum di-deploy.

Baseline: `development` `d58e6187add8dd6d955708b4298d62303fb57264` (tree `3fbd45d5…`), Worker `4d42c0df…ffb618d` / 1.529.976, esbuild `33a96ffd…a6ea228` / 1.455.299. Kontrak: `docs/MOD-02B-PUBLISHED-PROJECTS-CONTRACT.md`.

## Perubahan

### `src/legacy/24-published-projects-source.js` (baru)
Modul ES tanpa `import`.
- **`createKvProjectCatalog(readJson)`**: `ProjectCatalogReader`, identik dengan `Fr`.
- **`createKvLandingCuration(readJson)`**: `LandingCurationReader`, sama dengan pembacaan `lp_proj` yang sebelumnya ada di `mc26Proj`.
- **`buildPublishedProjects({ catalog, curation, now, project })`**: urutannya kurasi, katalog, jam, lalu projection.

### `src/legacy/24-mc23-mc27-sections.js`
`mc26Proj` sekarang hanya wiring:
- `readJson = M(env, key, fallback)`;
- `now = () => Date.now()`;
- `project` memanggil `projectLandingItems(..., { fe, mc24Pub })`.

Deklarasi `async function mc26Proj(` tetap ada, karena dipakai sebagai penanda inspeksi oleh MCFITUR-45.

### `src/legacy/manifest.json`
Fragmen baru ditempatkan di antara modul projection dan pemanggilnya.

### `scripts/source-policy.mjs`
- `ES_MODULE_FRAGMENTS` adalah allowlist beku `{file: [export]}`.
- `assembleFragment()` hanya menghapus `export ` dari deklarasi `export function`/`export async function` yang terdaftar. Setiap deklarasi harus muncul tepat satu kali di awal baris.
- Bentuk export lain dan `import` apa pun membuat build gagal (fail-closed). Fragmen yang tidak terdaftar dikembalikan tanpa perubahan.
- Semua fragmen lama menghasilkan byte hasil assembly yang identik dengan versi sebelumnya (diperiksa untuk 43 fragmen).
- `discoverBuildInputs()`, `sourceIdentity()`, dan provenance tidak diubah.

### `scripts/tests/mod02c-published-projects.unit.test.mjs` (baru)
Unit test ini otomatis ikut dijalankan oleh `npm run test:unit`, tanpa perubahan registry. Cakupannya:
- adapter dan orkestrasi;
- assembly fail-closed;
- input build: discovery, urutan manifest, dan `buildInputPaths` candidate-evidence;
- wiring `mc26Proj`.

### Yang tidak diubah
- Modul projection.
- `Fr` (D-2 tidak dikonsolidasi).
- Semantik caching kegagalan (D-1).
- Waktu invalidasi (D-3).
- Fragmen 04/26/28/29, registry, workflow, pin, dan `resource-baseline.json`.

## Bukti

Lihat laporan checkpoint MOD-02C. Ringkasannya:
- 14 skenario karakterisasi MOD-02B lulus tanpa perubahan assertion, termasuk urutan KV persis dan D-1.
- Parity HTTP dan resource terhadap Worker baseline lulus untuk 3 fixture.
- Unit test 33/33.
- Candidate evidence deterministik.

## Integrasi (PR #124)

- Merge `24d2627df27f1e6801194a5352338f37e6b10d84` (parent `d58e618` dan `94c651b`), tree `fd916699f49f6ae8e6592c9b4dfe7cae37827382`, 20 Des 2026 08:28:28Z, akun `megapangastuti`. Tree ini sama dengan tree integrasi bukti hosted.
- Commit: `243b595` (implementasi), `452db92` (dokumen), `94c651b` (pin).
- Pin `scripts/experiments/esbuild/evidence.mjs` disetujui maintainer dan di-commit di PR yang sama (`94c651b`, hanya baris `EXPECTED`):
  - Worker `8bf85b5a036e740b5d226b0a240598f321ffc9d82ffa6de2a9493d4b53061bdb` / 1.532.077 (sebelumnya `4d42c0df…` / 1.529.976);
  - esbuild `53cb9bb78f1c37ec055ea5ef07e6a005b269a0f2b60579b41b4cab4beeefc9f4` / 1.456.100 (sebelumnya `33a96ffd…` / 1.455.299);
  - Node v24.14.0 dan esbuild 0.28.2 tetap.
- Source 44 fragmen, digest `3b9ccf33…`; buildInputs `45e8395d…` (55), sourceInventory `d29fe6e0…` (78).

### CI hosted

- Sebelum pin (head `452db92`): `verify-all` 50600504393 pass; candidate evidence 50600504395 pass (Linux dan Windows identik, deterministik); `experimental` 50600504413 gagal hanya karena identitas artefak (pin lama), sesuai rencana.
- Sesudah pin (head `94c651b`, attempt 1), ketujuh check pass:
  - `verify-all` 50601444557: 15 PASS / 0 FAIL / 0 NOT RUN / 1 N/A, feature suites 28/28;
  - `experimental` linux, windows, dan `compare platform evidence` 50601444968;
  - candidate evidence linux, windows, dan compare 50601444497, pin match/match.
- Bytes artefak tidak berubah oleh commit pin.
- Setelah merge: `regression` 50601958689 pada `24d2627` success.

## Penerimaan MOD-02D

Diterima berdasarkan bukti yang sudah ada untuk tree yang sama, tanpa run penuh tambahan. Semua aspek di bawah lulus:

| Aspek | Bukti |
|---|---|
| Respons API publik | Parity baseline untuk 3 fixture (status, body, `Cache-Control`) |
| Projection | Modul tidak berubah; 14 skenario |
| Urutan KV dan jumlah request | Cold build 16 get + 1 put; kvReads 55/25/13 identik dengan baseline |
| Request Notion | 8 per cold build; 12 per alur fixture |
| Cache hit dan cold load | Memory hit 0 operasi; snapshot hit 3 config read + `landing_cache_v3` |
| Invalidasi | `PUT /api/lpproj` |
| Data hilang, rusak, gagal | Skenario MOD-02B, unit test adapter |
| Batas WIB | Rute publik dan unit test |
| Kontrak adapter | 14 unit test MOD-02C |
| Determinisme dan provenance | Linux = Windows, A2 22/22 |
| Konsistensi pin | match/match |

**Batasan:** parity resource adalah hasil mock sintetis lokal, bukan pengukuran performa produksi. Perilaku di workerd produksi belum diamati.

## Tata kelola (terbuka)

- **PR #123 (MOD-02B) dan PR #124 (MOD-02C) di-merge tanpa review manusia independen yang tercatat (0 review).**
- PR #124 sempat dikembalikan ke draft dengan auto-merge dimatikan sebelum commit pin (08:22:09Z). Sesudah push pin, PR ditandai ready (08:23:28Z) dan auto-merge diaktifkan kembali (08:23:53Z) lewat akun `megapangastuti`, lalu ter-merge otomatis.
- Ruleset `protect-development` mewajibkan 0 approval, sehingga merge sah secara teknis, tetapi tidak memenuhi kebijakan review berbasis risiko. `scripts/source-policy.mjs` adalah infrastruktur build bersama.
- Catatan ini bukan persetujuan retroaktif. Review pasca-merge masih diperlukan.

## Backlog yang ditunda (tidak dikerjakan di MOD-02)

- **OPT-01A** (D-1): kegagalan baca `projidx` di-cache sebagai snapshot landing kosong. Dikarakterisasi di `test-landing-projection.mjs`.
- **OPT-01B** (D-2): katalog proyek dibaca 3× per cold build; logika daftar proyek ada di `Fr`, `Qr`, `Do`, versi strict fragmen 15, dan `createKvProjectCatalog`.
- **OPT-01C** (D-3): invalidasi snapshot sebelum proyek disimpan (dari urutan kode, belum dibuktikan).
- **`assembleFragment()`**: hanya `import`/`export` di awal baris yang ditolak; `import(` dinamis di tengah baris tidak.
- **SEC-06A / PR #109**: blocker cross-review T1–T5 masih terbuka. Kandidat harus menyinkronkan dengan `development` terbaru dan menyusun ulang pin artefak.

## Rollback

Revert merge commit `24d2627` (PR #124) **sebagai satu kesatuan**, termasuk commit pin `94c651b`, lalu bangun ulang. Artefak dan pin harus kembali bersama-sama ke Worker `4d42c0df79b75b1d4ef647f559b4898ae7bc195b51ae7520eb61fc765ffb618d` / 1.529.976 dan esbuild `33a96ffdb0a6760bce8e5ad8915aa3be3cc30ed257d2f86dabcd4b2bed6ea228` / 1.455.299. Jangan me-revert kode tanpa pin atau pin tanpa kode, karena check `experimental` akan gagal pada identitas artefak. Bila ada perubahan lain yang menyentuh artefak sesudah `24d2627`, pin harus disusun ulang dari bukti hosted baru.
