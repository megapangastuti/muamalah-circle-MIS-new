# REC-02D — persetujuan

Rincian: `docs/REC-02D-PR68-INTEGRATION.md`. Claude tidak mengisi referensi persetujuan yang belum diberikan owner. Semua referensi di bawah ditulis owner (pesan Batch 2 dan Batch 3A, 16 Des 2026).

| ID | Status | Referensi | Isi |
|---|---|---|---|
| AP-A | **AKTIF (diterapkan)** | `REC-02D-AP-A-OWNER-APPROVAL-2026-12-16` | `alat-uji/mcfitur34/historical-only.json` `declaredDivergences[3]`: `reviewedAssets.Fn` `b13ac06bba7239e7bf5f2a7c1f4d70367f427b7205dfcdfe85033d5f35b691ad` → **`862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd`** / 1.333.995 byte; satu kalimat REC-02D ditambahkan di akhir `reason`, referensi baru ditambahkan di akhir `approval`. suite, pattern, entri lain dan semua referensi lama tidak berubah (dicek semantik). Diff: `AP-A-historical-only.diff`. |
| AP-B | **AKTIF (diterapkan)** | `REC-02D-AP-B-OWNER-APPROVAL-2026-12-16` | `alat-uji/rec01/proposal-d-callsites.json`: `candidateFn` → `862ae3ca…`; entri 1–46 identik; +1 entri 47 `T` `mc58Bind>onchange` `PATCH` `"rows/"+N(s.dataset.st58)` sha256 `d1253674a20485a1bd3f414e3a719b5f4d13d3dff8c814eb290231ee7636a03d` (diturunkan ulang dengan `--emit` dari Fn kandidat; cocok dengan usulan). `reference`, `referenceFn` dan validator tidak berubah. Validator aktif: **44 PASS / 0 FAIL**, exit 0. Diff: `AP-B-callsites.diff`; usulan asal: `AP-B-callsite-proposal.json`. |
| AP-C | **AKTIF (diterapkan)** | `REC-02D-AP-C-OWNER-APPROVAL-2026-12-16` | `scripts/experiments/esbuild/evidence.mjs` `EXPECTED`: production `b8e20ba1…`/1.490.144 → `0889c1d338688873a2629c967b4d8cbd16579d0c7dbd4d664f30ff0991535557`/1.498.042; experimental `7d10a1c5…`/1.429.090 → `640e556cb909d9ab709e2c3832d80a497dddcfb0b11d60fad50c2b5f178c211f`/1.434.732 (angka pengukuran owner: Node v24.14.0, esbuild 0.28.2, verify PASS). Versi tool, skenario, logika validasi dan workflow tidak berubah. Diff: `AP-C-esbuild-pins.diff`. |
| AP-D | **AKTIF (diterapkan)** | `REC-02D-AP-D-OWNER-APPROVAL-2026-12-16` | `SUITES` di `scripts/run-feature-suites.mjs` 16 → 17: `alat-uji/mcfitur58/test-kalender-konten.mjs` setelah MCFITUR-57 (urutan lama tetap); unit test inventaris 17 (12/12 PASS, mock saja); komentar workflow `regression.yml` diperbarui (hanya komentar). Gate 15 tahap tidak berubah. Diff: `AP-D-feature-suites.diff`. |
| AP-E | **AKTIF (diterapkan)** | `REC-02D-AP-E-OWNER-APPROVAL-2026-12-16` | `AP-E-test-assertions.diff` (MCFITUR-56; `git apply --reverse --check` cocok dengan working tree). Label versi `>= 58` ada di suite MCFITUR-58 yang ditulis ulang. |

## AP-E — yang diterapkan

- MCFITUR-56: entri "Yang baru" `v52b` dan `v56` masing-masing tepat satu kali; `v56` setelah `v52b`; isi pengumuman v56 utuh (tanggal 12 Des 2026, "Salin", "Yang tidak ikut disalin"); setiap entri setelah `v56` harus label rilis yang valid (`^\d+[a-z]?$`) dan > 56. Pemindaian label memakai `\{v:"([^"]*)",` sehingga label rusak (mis. `5 8`, `58-x`) ikut diperiksa dan gagal.
- MCFITUR-58: `version: "MCFITUR-(\d+)",` ≥ 58; label rusak (`MCFITUR-58x`, `MCFITUR-`) tidak cocok dan gagal.
- Assertion MCFITUR-56 lain (termasuk privasi whitelist K2) tidak diubah.
- Bukti: MCFITUR-56 15/15 PASS pada artefak kandidat; cek statis negatif (v56 dihapus, ganda, versi lama setelah v56, label rusak, isi v56 dihapus) semuanya gagal sesuai harapan.
