# REC-01 — usulan validator (TIDAK AKTIF, menunggu review manusia) — revisi 2

Status: **proposal saja**. Tidak ada file di `alat-uji/mcfitur34/`, `scripts/tests/`, registry divergence, pin SHA,
atau budget yang diubah. Claude tidak menyetujui proposalnya sendiri; penerapan butuh persetujuan eksplisit terpisah
per proposal. Basis diff: `b669ede` (`active-equivalents.mjs` di worktree = HEAD, dicek oleh P1).

| Berkas | Isi |
|---|---|
| `A-ae-client-patches-t3-15.diff` | Proposal A (diff mesin): `alat-uji/mcfitur34/active-equivalents.mjs` (AE-CLIENT-PATCHES T3-15a/b, fungsi murni `t315Errors`, `vrepProofErrors`) + file baru `alat-uji/mcfitur34/rec01-vrep-behavior.mjs` (`proofFromApp`, `harnessSha256`) |
| `B-ae-polling-lifecycle.diff` | Proposal B (diff mesin): `active-equivalents.mjs` (AE-POLLING-LIFECYCLE; fungsi murni `listenerCountErrors`, `mc46ListenerRuntime`, `mc46ListenerEvidenceErrors`) |
| `A-transition-test-hunks.md` | Integrasi ke A9 `scripts/tests/transition.test.mjs` (T3.6b runner + T3.6c) — hunk teks, dikerjakan maintainer (catatan privasi) |
| `../../alat-uji/rec01/test-validator-proposals.mjs` | Tes negatif/mutasi yang **dapat dieksekusi** untuk A dan B (menerapkan kedua diff ke salinan sementara) |

Diff dibuat dengan `git diff --no-index` dari salinan yang sudah diterapkan; A, B, dan A+B berlaku bersih (P2–P4).

## Proposal A — AE-CLIENT-PATCHES T3-15a/b

Fitur modal laporan mingguan lama yang dilindungi T3-15 dihapus sengaja oleh MCFITUR-47. Aturan fail-closed
(`t315Errors`):
1. **Jalur historis tetap:** kedua string `to` T3-15a/b ada → lulus tanpa bukti (exact-string, seperti sekarang).
2. Reference harus memuat tepat dua patch T3-15.
3. Teks `from` (tanpa perlindungan) ada → gagal tanpa membaca bukti.
4. Selain itu wajib bukti perilaku **segar** dari `rec01-vrep-behavior.mjs` pada artefak yang dievaluasi. Bukti ditolak
   bila: subprocess gagal/sinyal; bukan JSON/kosong; suite salah; `artifactSha256` ≠ artefak; `decodedFnSha256` atau
   `harnessDecodedSha256` ≠ Fn artefak; `harnessSha256` hilang/rusak; `ok`≠true; ada check gagal; A1–A8, B1–B9 (B8a/B8b),
   M1–M3 tidak lengkap; `postSites` ≠ 1.
5. `harnessSha256` = digest dari 5 file harness yang dieksekusi — **untuk audit saja**, tidak dibandingkan dengan pin;
   tidak ada pengecualian SHA kandidat.
6. T3.6b tetap: runner palsu hanya mengganti bukti T5-7b.

## Proposal B — AE-POLLING-LIFECYCLE (4 lokasi listener MCFITUR-46)

- Bukan sekadar 88 → 92. Empat string registrasi diterima hanya semuanya sekaligus, masing-masing tepat sekali, tidak ada di
  reference; jumlah = reference + 1 (`mc36Resume`) + 4; tidak ada registrasi reference yang hilang.
- Bila keempatnya ada, bukti runtime segar wajib (`test-listener-lifecycle.mjs --app`, 22 check wajib termasuk L6-M).
- Semua pemeriksaan MCFITUR-36 lama tetap (visibilitychange, 45e3/2e4, run polling MCFITUR-36).
- Artefak tanpa lokasi MCFITUR-46 tetap memakai aturan lama (reference + 1).

## Hasil tes yang dieksekusi Claude (`node alat-uji/rec01/test-validator-proposals.mjs`) — 36 PASS / 0 FAIL

- P1–P5: validator aktif = HEAD; A, B, A+B berlaku; file harness ada (P6 mencatat yang masih untracked).
- A: jalur keputusan PA1–PA6 dengan teks patch T3-15 asli; bukti segar pada Fn kandidat diterima (PA7); mutan jalur POST
  tambahan ditolak (PA8); bukti Fn lain ditolak (PA9); 16 bukti rusak/basi/tidak lengkap ditolak (PA10).
- B: kandidat vs reference turunan diterima (PB1, nR = 87); registrasi ganda, listener asing, satu lokasi hilang, lokasi
  diganti 4 listener asing (jumlah sama), registrasi reference hilang dikompensasi, `mc36Resume` hilang, lokasi sudah ada di
  reference → semua ditolak (PB2–PB8); aturan lama tetap (PB9); guard respons basi dihapus → hitungan statis tidak berubah
  tetapi bukti runtime menolak (PB12, L6/L6-M); 8 bukti listener tidak valid ditolak (PB14).

## Belum dieksekusi (privasi — tidak diakali)

- `rec01-vrep-behavior.mjs` pada worker hasil build, `evaluateEquivalents()`/`pollingLifecycle()` terhadap snapshot reference
  `worker-v2-MCFITUR-31.js`, dan integrasi T3.6b/T3.6c ke `transition.test.mjs`. Perintah maintainer ada di
  `docs/REC-01-DEVELOPMENT-RECOVERY.md` §12. Reference di PB1 diturunkan dari kandidat; angka reference asli (87)
  dikonfirmasi maintainer saat menjalankan langkah itu.

## Inventaris commit (untuk checkout bersih)

`alat-uji/rec01/{lib,appenv,minidom,test-volunteer-report,test-listener-lifecycle,test-sppa-submit,test-sppa-backend,test-validator-proposals}.mjs`
dan, saat proposal disetujui, `alat-uji/mcfitur34/rec01-vrep-behavior.mjs` + perubahan `active-equivalents.mjs` +
`scripts/tests/transition.test.mjs`. `alat-uji/mcfitur31/fnsandbox.mjs` sudah ter-track.

## Revisi 3 (15-12-2026): proposal C dan D, semuanya TIDAK AKTIF

| File | Untuk | Jenis |
|---|---|---|
| `C1-notion-429-single-delay.diff` | `AE-NOTIF-READS` (delay 10 vs ref 9): REC-01 menduplikasi konstruksi `setTimeout` untuk retry 429 `rate_limited`. Koreksi menyatukan kedua cabang 429 ke satu delay; perilaku default dan kebijakan SPPA identik | koreksi **produksi** (fragmen 04), tanpa adaptasi validator |
| `C2-mc52-prerequisite-strict-read.diff` | `AE-CRITICAL-READS` (29 vs ref 28): MCFITUR-52 (`98b6241`, PR #62) membaca `proj:<id>` prasyarat dengan `M()` non-strict pada jalur tulis. Diganti `mc31MS()`: key tidak ada → 400 yang sama; KV gagal/JSON rusak → 503 "penyimpanan sibuk" (bukan "tidak ditemukan") | koreksi **produksi** (fragmen 16, MCFITUR-52), tanpa adaptasi validator |
| `alat-uji/rec01/proposal-d-callsites.mjs` + `D-callsites-manifest.DRAFT.json` | asersi historis timer/request (t3 ×2, t4 "22./23.", t5 "39.") | equivalent baru yang diusulkan `AE-CLIENT-CALLSITES`: `setInterval(`/`fetch(` harus sama dengan ref; setiap statement tambahan yang memuat `setTimeout(`/`T(` harus ada di manifest yang **direview manusia** (sha256 per statement, PR, tujuan). Ref = Fn di commit Track H `d8b5970` (`1dfa6e81…`) |
| `D2-test-t3-site-isolation.diff` | crash test-t3 | koreksi harness: kegagalan **sebelum** asersi pertama sebuah lokasi tetap menghasilkan keempat label lokasi itu sebagai FAIL, lalu suite berlanjut. Kegagalan sesudahnya tetap crash. Mode historis tidak berubah (tidak ada exception) |

Manifest D masih DRAFT, dibuat dari kandidat. Kolom `purpose` wajib ditulis reviewer, dan file final
`alat-uji/rec01/proposal-d-callsites.json` dibuat manusia. Tanpa file itu, skrip berstatus NOT RUN (exit 2).

Uji mekanisme oleh Claude memakai salinan draft yang tidak direview, hanya untuk membuktikan mekanisme, bukan sebagai
persetujuan. Hasilnya 11 PASS / 0 FAIL: kandidat lulus, dan 7 mutan serta 3 manifest buruk ditolak.
