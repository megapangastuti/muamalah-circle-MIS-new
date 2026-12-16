# SEC-04 — Identitas session yang usang (batch SEC-A, tahap 1)

Status teknis: **Ready for Review**. Belum di-commit, belum di-push, belum ada PR. Deployment **HOLD**.

- Branch: `fix/sec-04-stale-session-identity`, dibuat dari `development` `59eee9c` (16 Des 2026), di worktree terpisah `muamalah-circle-MIS-new-sec04`.
- Persetujuan: owner menyetujui "SEC-04 dulu" (16 Des 2026), mengikuti urutan `docs/HANDOVER.md` §4 langkah 3. SEC-05 dan SEC-06 **tidak** termasuk dalam tahap ini.

## Temuan (dikonfirmasi dengan tes offline, bukan di produksi)

Masalahnya ada di `Ei()` (`src/legacy/26-legacy-Ss.js`), yang membangun user dari baris daftar akses di setiap request `/api`:

```js
notionId: u.notionId || a.notionId || "",
notionEmail: u.notionEmail || a.notionEmail || "",
```

- `a` adalah session dari cookie, yang berisi nilai saat login (`No()`, fragmen 28).
- Bila admin **mengosongkan** "Akun Notion" atau "Email Notion", nilai lama dari session tetap dipakai sampai pengguna login ulang.
- Akibatnya (dibuktikan oleh tes, pada artefak `0889c1d3…` sebelum perbaikan):
  - `GET /api/tasks/mine` masih menampilkan tugas milik ID Notion lama;
  - `PATCH /api/tasks/:id` masih bisa mengubah tugas itu (200);
  - Email Notion lama dipakai `userIdByEmail()`, sehingga cocok dengan akun **anggota workspace lain** yang kini memakai alamat itu, dan tugas orang tersebut ikut terbaca dan bisa diubah.
- Session hanya diisi dari daftar akses saat login, dan tidak ada jalur lain yang menulis `notionId`/`notionEmail` ke session. Jadi nilai session tidak pernah menjadi satu-satunya sumber yang sah.

## Perubahan

- `src/legacy/26-legacy-Ss.js` (`Ei()`): baris daftar akses menjadi sumber kebenaran tautan Notion:

  ```js
  notionId: u.notionId || "",
  notionEmail: u.notionEmail || "",
  ```

  Bila kolom kosong, akun dianggap belum terhubung untuk request itu. `Fa()` lalu memakai jalur yang sudah ada: email login Google, `/users`, dan fallback guest MCFITUR-57 dengan semua pemeriksaan REC-02C.
- Tidak berubah:
  - jalur saat daftar akses gagal dibaca (`catch { return a }`, cakupan SEC-05);
  - fallback `ADMIN_EMAILS`;
  - cache daftar akses 120 detik (cakupan SEC-06);
  - format session dan cookie;
  - respons API.
- `alat-uji/sec04/test-stale-session-identity.mjs` (baru): 6 skenario + 1 mutan.
- `alat-uji/mcfitur57/test-auto-akun-notion.mjs`, kasus `stale-session-email` (**perubahan tes yang perlu direview**):
  - Kasus ini dulu bergantung pada perilaku lama `Ei()` (komentarnya: "Ei() keeps the session value").
  - Setelah SEC-04, email lama hanya bisa sampai ke `Fa()` lewat jalur SEC-05: `Ei()` gagal membaca daftar akses, lalu `Fa()` berhasil membacanya sesaat kemudian.
  - Dunia uji sekarang memodelkan persis jalur itu: baca pertama dan 2 retry otomatis klien Notion gagal (503), baca berikutnya berhasil.
  - **Assertion tidak diubah.** Mutan `missing-identity-recheck` tetap terdeteksi, jadi pengecekan identitas REC-02C masih dibuktikan perlu.

## Dampak terhadap performa (estimasi dari kode; diukur hanya di tes offline)

- Tidak ada request Notion, KV, atau Worker tambahan untuk akun yang tautannya masih ada (kontrol `linked-row-control`: 0 panggilan `/users`).
- Akun yang tautannya dikosongkan sekarang diperlakukan seperti akun yang belum terhubung: maksimal 1 `/users` (cache 600 detik) dan lookup guest MCFITUR-57 yang sudah ada. Ini sama dengan biaya akun lain yang belum terhubung.
- Regresi resource A6 (101 assertion) dan A10: PASS tanpa perubahan baseline.

## Pengujian (16 Des 2026, macOS, Node v24.14.0, mock saja)

- `alat-uji/sec04/test-stale-session-identity.mjs`:
  - **sebelum** perbaikan: 3/7 (`stale-notion-id`, `stale-notion-email`, `stale-both-bounded` gagal = SEC-04 terkonfirmasi);
  - **sesudah**: **7/7**, termasuk mutan "fallback session dikembalikan" yang terdeteksi oleh 4 assertion.
- 17 suite wajib, dijalankan langsung satu per satu: **semua PASS**, termasuk MCFITUR-57 35/35 dan MCFITUR-58 38/38. Runner `run-feature-suites.mjs` menolak jalan karena gate macOS tidak hijau (precondition).
- `npm run test:unit`: PASS.
- `verify-all` macOS (TMPDIR di-resolve): **9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 N/A**. Daftar baris kegagalannya **identik** dengan `development` di mesin ini (keterbatasan gzip OS 19 macOS); yang berbeda hanya path folder worktree.
- **Belum dijalankan:**
  - CI hosted (Linux);
  - uji dengan Notion asli;
  - uji browser (perubahan ini tidak mengubah tampilan).

## Artefak

| Artefak | SHA-256 | Byte |
|---|---|---|
| `dist/worker.js` kandidat | `75638d87b9d5af566b3cdcc8c63e8ee08204831d8b0ef31fef8eb2b4c4c5fd6c` | 1.498.246 |
| Fn | tidak berubah (`862ae3ca…`) | — |

Pin `EXPECTED` di `scripts/experiments/esbuild/evidence.mjs` diperbarui (pola AP-C REC-02D; owner mengizinkan menjalankan CI eksperimen dan pembaruan pin, 16 Des 2026, "Ya, jalankan"):

| Pin | Lama | Baru |
|---|---|---|
| `production` | `0889c1d3…` / 1.498.042 | `75638d87b9d5af566b3cdcc8c63e8ee08204831d8b0ef31fef8eb2b4c4c5fd6c` / 1.498.246 |
| `experimental` (bundle esbuild, bukan produksi) | `640e556c…` / 1.434.732 | `525579ada06a838e504cba8d569b6999a79a1c21a7ca140d5c8363b75ce8ef60` / 1.434.936 |

CI eksperimen lokal (`npm ci --prefix alat-uji/local-dev`, lalu `node scripts/experiments/esbuild/run-ci.mjs`, macOS):
- PASS: build, verifikasi awal, differential 13/13 skenario, workerd, dan 17/17 tes bukti;
- satu-satunya penolakan adalah `platform or architecture`, karena bukti hanya diterima dari Linux dan Windows x64.

Pin bundle eksperimen diukur di macOS. Kesamaan hasil di Linux dan Windows dibuktikan oleh CI hosted `experimental (linux)` / `experimental (windows)` di PR. Pin ini tetap perlu direview kontributor lain.

## Persetujuan owner (16 Des 2026)

Owner menjawab **"Setuju keduanya"** di sesi pengembangan, untuk:

1. perubahan tes MCFITUR-57 (`stale-session-email`) di atas;
2. suite `alat-uji/sec04/test-stale-session-identity.mjs` sebagai suite wajib ke-18. Sudah diterapkan:
   - inventaris `scripts/run-feature-suites.mjs` ditambah 1 entri;
   - unit test `scripts/tests/rec02a-feature-suites.unit.test.mjs` 17 → 18 (unit 16/16 PASS);
   - jumlah suite di `docs/HANDOVER.md`, `docs/IMPLEMENTATION_PLAN.md` dan komentar `.github/workflows/regression.yml` diperbarui.

Review teknis oleh kontributor lain tetap wajib di PR.

## Keputusan yang masih dibutuhkan

3. ~~Izin `npm ci` dan CI eksperimen~~: selesai (lihat bagian Artefak).
4. Izin commit, push, dan PR ke `development`. Merge membutuhkan review kontributor lain dan CI hosted hijau.

## Risiko dan keterbatasan

- Pengguna yang tautannya dikosongkan admin kehilangan akses ke tugas ID lamanya **tanpa login ulang**. Ini perilaku yang diinginkan SEC-04. Bila admin tidak sengaja mengosongkan kolom, tugas pengguna itu "hilang" dari Lembar Kerja sampai kolom diisi lagi (≤120 detik sesudah diisi, karena cache SEC-06).
- Saat daftar akses gagal dibaca (SEC-05), session lama masih dipakai apa adanya, **termasuk** tautan lama. Ini diselesaikan di tahap SEC-05, setelah keputusan owner.
- Jendela cache 120 detik per isolate (SEC-06) tetap berlaku.

## Rollback

- Source: kembalikan 2 baris di `Ei()` (`src/legacy/26-legacy-Ss.js`) ke `u.notionId || a.notionId || ""` / `u.notionEmail || a.notionEmail || ""`, lalu build ulang. Atau revert PR.
- Tidak ada perubahan data, KV, Notion, maupun konfigurasi.
