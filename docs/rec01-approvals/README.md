# REC-01 — Diff persetujuan artefak (TIDAK DITERAPKAN, menunggu owner) — revisi 3

Paket keputusan lengkap untuk owner ada di **`APPROVAL-PACKAGE.md`**.

Semua diff dibuat mesin dari salinan sementara. Claude tidak menerapkan, menyetujui, atau mengisi referensi persetujuan
apa pun. Kolom `approval` yang kosong ditolak validator (`missing approval`), sehingga semuanya gagal tertutup.

| File | Mengubah | Syarat |
|---|---|---|
| `1-reviewedAssets-Fn.diff` | `historical-only.json` `declaredDivergences[3]`: `reviewedAssets.Fn` `b3bfd8d0…` → `836be894…` (Fn tidak berubah oleh C1/C2) | review `docs/rec01-artifact-review/README.md`; approver mengisi `approval` |
| `2-esbuild-production-pin.diff` | `scripts/experiments/esbuild/evidence.mjs`: `production` → `347a4bb8…`, 1.471.781 byte (kandidat sesudah C1/C2) | `experimental` diukur maintainer dengan esbuild 0.28.2 dari lockfile |
| `3-transition-count.diff` | `scripts/verify-all.mjs`: `TRANSITION_PASS` 53 → 56 (T3.6c, T3.6d, T3.6e) | bersamaan dengan aktivasi A, B, D dan `docs/rec01-proposals/TRANSITION-HUNKS-REV3.md` |
| `4-registry-d-d2.diff` | `historical-only.json`: asersi HC27–HC31 + 5 deklarasi (approval kosong). Revisi 4: pola HC31 ditambatkan persis ke 4 label volunteer-report | approver mengisi `approval` per deklarasi; butuh D, D2 dan proposal A |
| `5-equivalents-count.diff` | `scripts/verify-all.mjs`: `EXPECT.equivalents` 10 → 11 (`AE-CLIENT-CALLSITES`) | bersamaan dengan D |

Diff validator ada di `docs/rec01-proposals/`: `A-…`, `B-…`, `D-ae-client-callsites.diff`, dan
`D2-test-t3-site-isolation.diff`.

**Urutan yang terverifikasi berlaku bersih** (`git apply --check`, lalu apply, pada salinan berkas basis worktree;
15-12-2026): A → B → 3 → D → 4 → 5 → D2 → 1 → 2. Kesembilannya OK, dan hasilnya sintaksnya valid serta JSON registry
valid.

Pada keadaan akhir registry ada tepat 6 approval kosong ([3] dan [11]–[15]). HC23–HC26 identik byte demi byte, dan
deklarasi lama yang berubah hanya [3].

**Tidak disiapkan:** perubahan budget sumber daya, snapshot rilis, maupun `activeReference`.
