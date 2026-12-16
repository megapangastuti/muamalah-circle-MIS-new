# REC-02C — persetujuan (AP-C dan AP-D AKTIF sejak 16-12-2026; tabel pertama = catatan usulan asli)

Semua usulan di bawah ini menunggu pengukuran dan persetujuan owner. Belum ada yang diterapkan ke working tree.

| ID | Status | Isi |
|---|---|---|
| AP-A | **Tidak perlu diubah** | `declaredDivergences[3].reviewedAssets.Fn` tetap `b13ac06bba7239e7bf5f2a7c1f4d70367f427b7205dfcdfe85033d5f35b691ad`. Fragmen 11 tidak berubah dari HEAD; `asset-fn.mjs digest` = `b13ac06b…` / 1.328.868. |
| AP-B | **Tidak perlu diubah** | Tidak ada perubahan frontend, jadi tidak ada call site baru. Manifest tetap 46 entri. |
| AP-C | **USULAN, angka menunggu pengukuran owner** | Pin di `scripts/experiments/esbuild/evidence.mjs` → `EXPECTED`. Ada dua pin: `production` (sekarang `713b1b6b…` / 1.486.762) dan `experimental` (sekarang `3ed9e353…` / 1.427.523). Keduanya akan berubah karena fragmen 23, 28, dan 33 berubah. Isi dengan SHA-256 dan ukuran byte hasil `node scripts/build.mjs` dan build eksperimental di mesin owner, lalu setujui. Claude tidak mengisi angka yang belum diukur. |
| AP-D | **USULAN** | `AP-D-feature-suite-runner.diff`: menambah `alat-uji/mcfitur57/test-auto-akun-notion.mjs` ke `SUITES` (15 → 16), unit test inventaris menjadi 16 dan memuat suite ini, dan komentar `regression.yml` diperbarui. Logika runner tidak berubah: fail-closed, pengecekan artefak, timeout, lanjut ke suite berikutnya setelah satu gagal, dan exit code. Trigger, nama check `verify-all (generated artifact)`, urutan step, dan kontrak gate 15 stage juga tidak berubah. Sudah dicek dengan `git apply --check` terhadap working tree REC-02C. |

Referensi persetujuan diisi saat aktivasi, berdasarkan pesan owner yang menyetujuinya. Claude tidak membuat nomor tiket atau nama reviewer.

## AKTIF — aktivasi owner 16-12-2026

Tabel di atas adalah catatan usulan asli dan disimpan apa adanya. Status saat ini:

| ID | Status | Referensi | Perubahan yang diterapkan |
|---|---|---|---|
| AP-A | Tidak berubah | — | Fn `b13ac06bba7239e7bf5f2a7c1f4d70367f427b7205dfcdfe85033d5f35b691ad` / 1.328.868 |
| AP-B | Tidak berubah | — | Manifest 46 entri; validator owner 44/0 |
| AP-C | **AKTIF** | `REC-02C-AP-C-OWNER-APPROVAL-2026-12-16` | Ada dua pin di `scripts/experiments/esbuild/evidence.mjs` `EXPECTED`. **Produksi:** sebelumnya `713b1b6b…` / 1.486.762, sekarang `b8e20ba1734f19250aeee35d05376350b1b5c6ca5a4bf5125eee1f0bb10d4093` / 1.490.144. **Eksperimental:** sebelumnya `3ed9e353…` / 1.427.523, sekarang `7d10a1c58c20c385c6682c05befacafb27167ae4d1304eeb18b7c10d5a4f8261` / 1.429.090. Angka diambil dari pengukuran owner. Logika validasi tidak diubah. |
| AP-D | **AKTIF** | `REC-02C-AP-D-OWNER-APPROVAL-2026-12-16` | `AP-D-feature-suite-runner.diff` diterapkan dengan `git apply`. `git apply --reverse --check` bersih, jadi hasilnya identik dengan usulan yang direview. `SUITES` = 16 (unik, frozen, semua file ada). |

**Bukti owner:**
- MCFITUR-57 35/35, MCFITUR-56 15/15, MCFITUR-52 10/10;
- build produksi PASS;
- validator call site 44/0;
- `esbuild/verify.mjs` PASS;
- Node v24.14.0.

**Belum dijalankan setelah aktivasi:**
- `npm run test:unit`;
- `run-ci.mjs`, yang menegakkan pin AP-C;
- gate penuh dan 16 suite dari clean checkout;
- CI hosted.
