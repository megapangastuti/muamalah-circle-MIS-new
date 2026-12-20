# MOD-02C — Adapter repository Published Projects

Status: implementasi lokal (checkpoint). **Belum di-push, belum ada PR, pin artefak belum diperbarui.** Urutan integrasi dan pembaruan pin ditentukan maintainer, termasuk urutannya terhadap PR #109.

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

## Rollback

Revert commit MOD-02C, lalu bangun ulang. Artefak kembali ke Worker `4d42c0df…` / 1.529.976 dan esbuild `33a96ffd…` / 1.455.299. Pin yang berlaku tidak pernah diubah.
