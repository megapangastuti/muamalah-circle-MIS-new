# REC-01 — Pemulihan `development` (catatan kerja permanen)

**Status:** REC-01 LOCAL ENGINEERING GATE PASSED — RECOVERY COMMITTED, CLEAN-CHECKOUT VERIFICATION PENDING (15 Desember 2026; lihat §19, §18, §17, §16; riwayat: §14 diagnosis, §15 C1/C2).
Belum ada commit, push, PR, deploy, perubahan validator aktif, pin SHA, registry persetujuan, budget sumber daya, CI, atau
pengaturan GitHub.

## 1. Identitas kerja

| Hal               | Nilai                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Baseline          | `b669ede70f0cc703a7103fa37199ccde1f8b20ff` (merge PR #62) = `origin/development` (dicek read-only via `git ls-remote`, 15-12-2026) |
| Branch pemulihan  | `fix/rec-01-development-baseline` (HEAD = baseline; perubahan belum di-commit, tidak ada yang di-stage)                            |
| Worktree          | `tmp/rec-01-development-baseline`                                                                                                  |
| Checkout asli     | `development` @ `667c6af`, tidak disentuh                                                                                          |
| ARCH-03A          | `refactor/arch-03a-kv-json-reader` @ `e7311310…` = origin, dipertahankan                                                           |
| Stash DX-01       | `87fc9dc92cf91540f19d8c08a51c663ad722f3da`, dipertahankan                                                                          |
| Branch protection | **belum diverifikasi**                                                                                                             |

## 2. Bukti owner (final)

| Suite                  | Hasil                                                                                                   | Input                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| SPPA backend rev 2     | 78/0                                                                                                    | worker `eb1f9fe9…`                       |
| Proposal validator A+B | 36/0                                                                                                    | proposal revisi 2                        |
| MCFITUR-46             | 11/11                                                                                                   | worker `eb1f9fe9…`                       |
| Build                  | exit 0 → `eb1f9fe9d8bb14dfee95ca078807d0a71e6d6dfa08e4794af3f46437ebff12fb`, 1.471.641 byte, 40 fragmen | —                                        |
| Listener lifecycle     | 22/0                                                                                                    | Fn `836be894…` (tidak berubah sejak itu) |
| Laporan relawan        | 21/0                                                                                                    | Fn `836be894…`                           |
| SPPA frontend          | 22/0                                                                                                    | Fn `836be894…`                           |

Node.js v24.14.0.

## 3. Temuan (ringkas; detail di riwayat dokumen ini)

- **T3-15a/b:** modal laporan lama dihapus sengaja oleh MCFITUR-47. Ditangani proposal A.
- **Listener MCFITUR-46:** 4 lokasi baru. Ditangani proposal B.
- **SPPA:** cacat integritas sejak MCFITUR-46 dan retry tulis di klien Notion bersama (H1/H2). Notion 401 sempat diteruskan
  sebagai 401 aplikasi (M1). Klasifikasi yang terlalu yakin (M2). L3. Semua sudah diperbaiki dan diuji (§5, §7).
- **Merge #57 merusak Fn** (tidak bisa di-decode), lalu diperbaiki PR #63. Review artefak membuktikan semua perubahan Fn
  sejak versi yang disetujui teratribusi ke commit fitur (§9).

## 4. Koreksi harness

`appenv.mjs` mengekspor `_`/`q`. Setter `textContent` di `minidom.mjs` diperbaiki. `staleRun` rev 2 memakai minidom.

## 5. Implementasi produksi (tidak berubah di batch ini)

| Fragmen                    | Perubahan                                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `11-asset-Fn-app-js.js`    | Hanya handler submit `mc46Form`: guard `mc31Busy`, validasi `{ok:true, program}`, pemetaan `unknown`, `mc31Fail`                             |
| `04-notion-api-client.js`  | Kebijakan opt-in `{ retryAmbiguousWrites: false }`                                                                                           |
| `24-mc46-sppa-calendar.js` | Ketiga tulis SPPA memakai kebijakan itu; 429 hanya "ditolak" bila `rate_limited`; 401 Notion → 503; L3 → `partial` dengan `stage:"response"` |

**Kebijakan `{ retryAmbiguousWrites: false }`:**

- Transport, 5xx, atau 429 yang ambigu → tidak diulang.
- 429 `rate_limited` yang terbaca → diulang maksimal 3×, dan kebijakannya ikut di setiap rekursi.
- Default untuk semua pemanggil lain tidak berubah.

### 5.1 Kontrak 429 Notion: yang terdokumentasi vs asumsi

Sumber: developers.notion.com `reference/request-limits` dan `reference/status-codes`, dibaca 15-12-2026.

**Terdokumentasi:**

- 429 `rate_limited` berarti "this request exceeds the number of requests allowed. Slow down and try again."
- Notion menyarankan integrasi menghormati `Retry-After` lalu mengulang 429/529, kecuali `rate_limit_reason`
  `public_api_request_blocked`.
- SDK JS resmi mengulang 429 untuk **semua** metode.
- 503 dapat terjadi setelah tulis tersimpan; mengulangnya bisa menerapkan perubahan dua kali.
- Tidak ada idempotency key untuk create page maupun append children.
- `Retry-After` bisa sampai 60 detik (per koneksi), atau lebih (per workspace).

**Tidak terdokumentasi:** tidak ada kalimat eksplisit bahwa request yang dijawab 429 **pasti tidak** menerapkan tulis.
Anggapan "429 = ditolak tanpa efek" adalah **asumsi**. Asumsi ini sejalan dengan panduan retry Notion sendiri dan perilaku
SDK resminya, tetapi bukan jaminan.

**Mock vs nyata:** tes memodelkan 429 `rate_limited` sebagai tidak tersimpan. Itu mengikuti asumsi di atas, bukan
membuktikannya.

**Sisa risiko:** bila 429 ternyata pernah menerapkan tulis, satu retry SPPA bisa menggandakan draft. Peluangnya rendah;
Notion sendiri merekomendasikan retry.

**Koreksi minimal bila owner menginginkan jaminan penuh (belum diimplementasikan, butuh persetujuan):** di jalur SPPA,
429 juga diperlakukan tidak pasti (tanpa retry, tombol terkunci "periksa dulu"). Konsekuensinya UX saat rate limit
memburuk.

**Catatan lain:**

- Batas tunggu 3 detik kita lebih pendek dari `Retry-After` yang mungkin diberikan. Akibatnya hanya 429 berulang lalu
  gagal pasti; hasilnya tetap aman dan terbatas.
- `public_api_request_blocked` ikut diulang tanpa guna. Ini kosmetik.

**Rekomendasi:** pertahankan kebijakan saat ini dan catat asumsinya. Keputusan akhir ada di owner.

## 6. Inventaris lengkap (worktree, `git status --porcelain --untracked-files=all`)

| File                                                                                                                                                             | Status                      | sha256 (16)                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------------------- |
| `src/legacy/04-notion-api-client.js`                                                                                                                             | M                           | `58967829796ffb9b`                                 |
| `src/legacy/11-asset-Fn-app-js.js`                                                                                                                               | M                           | `210f632cdafda9d2`                                 |
| `src/legacy/24-mc46-sppa-calendar.js`                                                                                                                            | M                           | `04ffdcbfc5fb1572`                                 |
| `alat-uji/rec01/lib.mjs`                                                                                                                                         | ??                          | `2c3d815e1bc10344`                                 |
| `alat-uji/rec01/appenv.mjs`                                                                                                                                      | ??                          | `4a9ed7347ed89c07`                                 |
| `alat-uji/rec01/minidom.mjs`                                                                                                                                     | ??                          | `4fc5eba22f878dd6`                                 |
| `alat-uji/rec01/test-volunteer-report.mjs`                                                                                                                       | ??                          | `1644e53c92862d36`                                 |
| `alat-uji/rec01/test-listener-lifecycle.mjs`                                                                                                                     | ??                          | `1356d671dd707a6f`                                 |
| `alat-uji/rec01/test-sppa-submit.mjs`                                                                                                                            | ??                          | `a3e0194943971e39`                                 |
| `alat-uji/rec01/test-sppa-backend.mjs`                                                                                                                           | ??                          | `65901ae669cbcf85`                                 |
| `alat-uji/rec01/test-validator-proposals.mjs`                                                                                                                    | ??                          | `bd940e8e93421f8d`                                 |
| `alat-uji/rec01/fn-review.mjs`                                                                                                                                   | ?? (baru)                   | `6c20985a50727e4b`                                 |
| `alat-uji/rec01/verify-proposals-on-artifacts.mjs`                                                                                                               | ?? (dijalankan owner: 11/0) | `e8ab3788f40a843e`                                 |
| `alat-uji/rec01/proposal-d-callsites.mjs`                                                                                                                        | ?? (baru, proposal D)       | `819984e09169745f`                                 |
| `docs/REC-01-DEVELOPMENT-RECOVERY.md`                                                                                                                            | ??                          | —                                                  |
| `docs/rec01-proposals/{README.md, A-ae-client-patches-t3-15.diff, B-ae-polling-lifecycle.diff, A-transition-test-hunks.md}`                                      | ??                          | `84670f33…`, `e0c6141a…`, `255a7eb3…`, `30628ccf…` |
| `docs/rec01-approvals/{README.md, 1-reviewedAssets-Fn.diff, 2-esbuild-production-pin.diff, 3-transition-count.diff}`                                             | ?? (baru)                   | `7aaaf67a…`, `1590f55a…`, `bd764f7f…`, `40956674…` |
| `docs/rec01-artifact-review/README.md`                                                                                                                           | ?? (baru)                   | `171ed684…`                                        |
| `docs/rec01-proposals/{C1-notion-429-single-delay.diff, C2-mc52-prerequisite-strict-read.diff, D2-test-t3-site-isolation.diff, D-callsites-manifest.DRAFT.json}` | ?? (baru)                   | `67997872…`, `a9b1a924…`, `c7c07c92…`, `f93289f1…` |

Manifest `src/legacy/manifest.json` tidak berubah. Validator aktif `alat-uji/mcfitur34/active-equivalents.mjs` = HEAD.

**Wajib di-commit agar bisa dijalankan dari checkout bersih:**

- semua 10 file `alat-uji/rec01/*.mjs`;
- `docs/rec01-proposals/*.diff`, karena tes proposal membacanya;
- saat aktivasi disetujui: `alat-uji/mcfitur34/rec01-vrep-behavior.mjs` (dari diff A), `active-equivalents.mjs`,
  `scripts/tests/transition.test.mjs`, dan `scripts/verify-all.mjs`.

Tidak ada tes yang bergantung pada fixture gitignored atau JSON buatan tangan. Satu-satunya input lokal adalah
`dist/worker.js` hasil `node scripts/build.mjs`.

## 7. Cakupan tes

- SPPA backend rev 2: 78/0. Isinya urutan percobaan R1–R14, E2E E1–E10, klien default C1–C6, dan mutan BM1–BM4 serta
  MT1–MT7.
- Proposal: 36/0.
- MCFITUR-46: 11/11.
- Frontend: 22/0, 21/0, 22/0.
- `fn-review.mjs`: exit 0 (0 perubahan tak teratribusi, 0 pernyataan fitur hilang tanpa penjelasan).
- **Tidak dijalankan:** gate penuh, CI hosted, UAT browser, Notion nyata, dan langkah artefak yang terblokir privasi (§8).

## 8. Status integrasi validator — **A/B LULUS VERIFIKASI OWNER, BELUM DIAKTIFKAN**

**Pembaruan 15-12-2026:** owner menjalankan `verify-proposals-on-artifacts.mjs` pada artefak asli dengan hasil 11 PASS / 0 FAIL
(exit 0). Rinciannya:

- sha reference = `activeReference`;
- listener reference 87, kandidat 92;
- E2a `AE-CLIENT-PATCHES` dan E2b `AE-POLLING-LIFECYCLE` versi proposal PASS;
- runtime polling 25/25 skenario, 48 cek, mutan 6/6;
- E2c `AE-ASSET-Fn` FAIL sesuai harapan.

Jumlah listener reference 87 juga dibuktikan independen dari Fn di commit Track H `d8b5970` (`1dfa6e81…`). Aktivasi
masih menunggu persetujuan dan integrasi transition test (koreksi a–c di bawah).

Catatan lama:

Syarat aktivasi proposal A dan B:

1. Bukti perilaku T3-15 pada worker yang dievaluasi.
2. Validasi terhadap snapshot reference asli `worker-v2-MCFITUR-31.js` (jumlah listener 87, hasil T3-15, tidak ada lokasi
   MCFITUR-46).
3. Integrasi T3.6b/T3.6c/T3.6d ke `scripts/tests/transition.test.mjs`.

Ketiganya diblokir plugin privasi untuk Claude dan tidak diakali. Sesuai instruksi, aktivasi dihentikan. Validator aktif
tidak diubah.

Yang sudah siap:

- Diff mesin A dan B (berlaku bersih, sendiri maupun berurutan).
- Tes proposal yang dapat dieksekusi (36/0).
- `alat-uji/rec01/verify-proposals-on-artifacts.mjs`: menjalankan validator versi proposal terhadap worker dan reference
  asli. Rinciannya:
  - R1–R3: fakta reference, jumlah listener, dan bukti T3-15 segar;
  - E1: validator aktif, diharapkan gagal;
  - E2: validator proposal, `AE-CLIENT-PATCHES` dan `AE-POLLING-LIFECYCLE` harus lulus, sedangkan `AE-ASSET-Fn` tetap
    gagal sampai persetujuan digest.

  Skrip ini hanya dicek sintaksnya oleh Claude.

**Hunk transition test (`docs/rec01-proposals/A-transition-test-hunks.md`) masih revisi 2 dan basi.** Pembaruannya
ditolak plugin privasi. Maintainer perlu menerapkan tiga koreksi berikut saat integrasi:

| #   | Koreksi                                                                                                                                                        |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| a   | Di T3.6c, objek bukti `valid` harus memuat `harnessSha256` berupa 64 karakter hex. Tanpa itu kasus kontrol gagal                                               |
| b   | Daftar bukti tidak valid T3.6c ditambah: `harnessSha256` dihapus, dan `harnessSha256` bukan hex                                                                |
| c   | Tambah T3.6d setelah T3.6c. Pola blok sama seperti T3.6c (artefak `dist/worker.js`, mutasi blob Fn lewat `B.writeBlob` dan `mk`), dengan aturan di bawah tabel |

Aturan T3.6d:

- `AE.evaluateEquivalents(file, REG, [])` → `AE-POLLING-LIFECYCLE` harus **lulus** pada kandidat.
- Validator harus **gagal** pada tiga mutan:
  1. lokasi `AE.MC46_SITES[1]` digandakan;
  2. lokasi `AE.MC46_SITES[2]` dihapus;
  3. guard `if(my!==seq)return;` dihapus (pesan galat memuat "MCFITUR-46").
- Biayanya 4× run polling.

Setelah itu `TRANSITION_PASS` 53 → 55 (`docs/rec01-approvals/3-transition-count.diff`). Catatan "kebijakan gate tidak
berubah" di file hunk keliru.

## 9. Review artefak dan persetujuan (TIDAK diterapkan)

| Bahan                              | Lokasi                                                                                                                                                                                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Review Fn                          | `docs/rec01-artifact-review/README.md`; dibuat ulang dengan `node alat-uji/rec01/fn-review.mjs`                                                                                                                                                                          |
| Rentang review                     | `b3bfd8d0…` (`cc34fcd`, disetujui) → `3163cad5…` (`b669ede`) → `836be894…` (kandidat)                                                                                                                                                                                    |
| `reviewedAssets.Fn`                | `docs/rec01-approvals/1-reviewedAssets-Fn.diff`. Mengganti digest pada deklarasi Fn MCFITUR-36 yang ada (duplikat suite+pattern ditolak validator). Kolom `approval` sengaja kosong: tanpa diisi approver, deklarasi ditolak ("missing approval"), sudah diuji di memori |
| `declaredDivergences` lain         | ditentukan dari run dist maintainer (§12); satu per satu, tanpa pengecualian massal                                                                                                                                                                                      |
| Ekspektasi aktif                   | `TRANSITION_PASS` 53 → 55 (diff 3). Ekspektasi lain (`dist` 587/567, `equivalents` 10, `regression`, `resources`) dibiarkan; perbedaan apa pun di gate harus direview, bukan disesuaikan otomatis                                                                        |
| Pin esbuild                        | `production` → `eb1f9fe9…`/1.471.641 (diff 2); `experimental` harus diukur maintainer di lingkungan dengan esbuild 0.28.2                                                                                                                                                |
| Snapshot rilis / `activeReference` | tidak diubah                                                                                                                                                                                                                                                             |

Hasil review Fn:

- Semua +2.043/−271 pernyataan teratribusi ke 14 commit fitur.
- Sesi/autentikasi tidak berubah.
- Listener +4 (MCFITUR-46).
- Tidak ada `setInterval` baru.
- Tiga hal perlu cek manusia: escape template HTML baru, `localStorage` `mc43_ci`, dan loop DOM `setTimeout(go,1500)`.

Catatan: karena Fn `development` ≠ digest yang disetujui sejak PR #51, `AE-ASSET-Fn` pada `development` sendiri
seharusnya sudah gagal sebelum REC-01. Ini disimpulkan dari digest dan belum dicek lewat run gate.

## 10. Checklist UAT browser (owner, lingkungan lokal/staging, Notion uji)

| No  | Langkah                                                                                            | Harapan                                                                                                    |
| --- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 1   | Program Kerja → buat draft baru                                                                    | sukses, toast "Draft proposal tersimpan ✓", modal tertutup, daftar diperbarui                              |
| 2   | Klik Simpan dua kali dengan cepat                                                                  | hanya satu draft                                                                                           |
| 3   | Edit draft dengan isi proposal                                                                     | "Perubahan tersimpan ✓"                                                                                    |
| 4   | DevTools offline, lalu Simpan                                                                      | tombol terkunci "Periksa dulu sebelum mengirim ulang", catatan persisten, tidak ada kiriman ulang otomatis |
| 5   | Validasi gagal (misalnya jenis tidak valid)                                                        | toast error, tombol bisa dipakai lagi                                                                      |
| 6   | Sesi aplikasi berakhir                                                                             | tetap diarahkan logout seperti biasa                                                                       |
| 7   | Kalender Kegiatan, form rapat Zoom                                                                 | peringatan bentrok berfungsi; buka/tutup berulang tidak menumpuk request                                   |
| 8   | Lembar kerja relawan, check-in/out, Feedback, Struktur, Drive, Rapat & Agenda, Event proyek, tiket | fungsi seperti sebelum REC-01                                                                              |

## 11. Utang teknis yang ditunda

- `mc46Clash` tanpa debounce/dedup.
- Toast error setelah refresh pasca-simpan gagal.
- `clearCache` hanya per isolate.
- `ft` tidak membuang respons non-GET saat sesi berganti.
- Handler dorman `#vrf`.
- Retry default untuk tulis non-SPPA (risiko H2 di luar SPPA).
- Asumsi 429 (§5.1).
- `Retry-After` dibatasi 3 detik.
- `public_api_request_blocked` ikut diulang.
- Loop DOM #51.
- `committed_resource_id` pada 503 Notion belum dipakai untuk memastikan hasil tidak pasti.

## 12. Perintah maintainer (PowerShell)

```powershell
Set-Location E:\project\muamalah-circle-MIS-new\tmp\rec-01-development-baseline
node --version                                   # v24.14.0
node scripts/build.mjs                           # eb1f9fe9…, 1471641 bytes
New-Item -ItemType Directory -Force tmp\rec01-results | Out-Null
# 1. Verifikasi proposal A + B pada artefak asli (langkah yang terblokir privasi untuk Claude)
node alat-uji/rec01/verify-proposals-on-artifacts.mjs --json tmp/rec01-results/proposals-on-artifacts.json; "exit=$LASTEXITCODE"
#    harapan: R1a–R3 PASS (nR = 87), E2a/E2b PASS; NOTE E1 (aktif) FAIL dan E2c AE-ASSET-Fn FAIL = menunggu persetujuan
# 2. Review Fn (opsional, deterministik)
node alat-uji/rec01/fn-review.mjs --out tmp/rec01-fn-review; "exit=$LASTEXITCODE"          # exit 0
# 3. Run dist terfokus untuk daftar divergence yang perlu dideklarasikan (bukan gate penuh)
node alat-uji/mcfitur34/run-legacy.mjs --mode dist; "exit=$LASTEXITCODE"
#    setiap asersi yang menyimpang → deklarasi terpisah dengan alasan dan persetujuan manusia; jangan menyetujui massal
# 4. Bila 1 lulus dan aktivasi disetujui (branch kerja, bukan development):
#    git apply docs/rec01-proposals/A-ae-client-patches-t3-15.diff docs/rec01-proposals/B-ae-polling-lifecycle.diff
#    terapkan T3.6b/T3.6c (+koreksi §8 a–b) dan T3.6d (§8 c), lalu git apply docs/rec01-approvals/3-transition-count.diff
#    node scripts/tests/transition.test.mjs        # harapan 55/0 setelah digest disetujui; sebelum itu hanya kasus digest yang boleh gagal
# 5. Setelah owner mengisi approval: git apply docs/rec01-approvals/1-reviewedAssets-Fn.diff, lalu gate penuh:
#    node scripts/verify-all.mjs
# 6. Pin esbuild (terpisah): di lingkungan dengan esbuild 0.28.2 → node scripts/experiments/esbuild/build.mjs,
#    catat artifact.sha256/bytes sebagai EXPECTED.experimental, terapkan docs/rec01-approvals/2-esbuild-production-pin.diff
```

## 13. Prasyarat merge (jalur ke PR pemulihan)

1. Maintainer menjalankan §12 langkah 1. Bila gagal, laporkan; validasi tidak dilemahkan.
2. Owner mereview `docs/rec01-artifact-review/README.md` dan memutuskan digest Fn. Divergence dideklarasikan satu per
   satu dari hasil langkah 3.
3. Aktivasi proposal A/B + T3.6b–d + `TRANSITION_PASS` (persetujuan terpisah).
4. Gate penuh lulus sesuai kebijakan `MANDATORY_STEPS`.
5. UAT browser (§10).
6. Commit di `fix/rec-01-development-baseline` (dengan persetujuan), push, PR ke `development`, CI hosted
   `verify-all (generated artifact)` hijau, approval kontributor lain, branch protection diverifikasi read-only.
7. Sesudah itu urutan yang diusulkan: #64 → #65 → #67 → #68 → #66 (PR tersebut tidak diubah oleh REC-01).

Batas persetujuan: semua langkah di atas, retry non-SPPA, penghapusan `#vrf`, deploy, dan dokumentasi Notion butuh
persetujuan terpisah. ARCH-03A dan stash DX-01 tidak disentuh.

## 14. Blocker kompatibilitas legacy (run `run-legacy --mode dist` owner: 531/16/20, equivalents 5/10)

| Temuan                         | Akar masalah                                                                                                                                                                                                                                                                                                                                                                                                                     | Sebelum REC-01?            | Koreksi yang diusulkan (tidak aktif)                                        |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | --------------------------------------------------------------------------- |
| `AE-CRITICAL-READS` 29 vs 28   | `mc52Cfg`, `src/legacy/16-mc18-project-workpackage.js:719`, `M(e, "proj:" + id, null)`: validasi event prasyarat pada `POST projects/:id/acara` (MCFITUR-52, `98b6241`, PR #62). Hanya dijalankan pengelola peserta saat menyimpan pengaturan. Saat KV gagal/JSON rusak → `null` → 400 "Event prasyarat tidak ditemukan" (menyesatkan, tetapi gagal tertutup: tidak ada data ditimpa). Satu KV read per prasyarat baru (maks. 3) | ya (#62)                   | `C2`: `mc31MS`. KV read sama; error menjadi 503                             |
| `AE-NOTIF-READS` delay 10 vs 9 | `src/legacy/04-notion-api-client.js` fungsi `i()` di `Dt`: cabang retry 429 `rate_limited` (kebijakan SPPA) menduplikasi `setTimeout`. Raw KV get 34 = 32 + `mc35ReadList` (MCFITUR-35A) + Qn (MCFITUR-37A), **sudah teratribusi dan disetujui**                                                                                                                                                                                 | **tidak, ini dari REC-01** | `C1`: satu delay bersama; perilaku identik                                  |
| Timer t3/t4/t5                 | `setTimeout` 64 → 67: #51 `mc43Release` (loop DOM 1,5 dtk), #53 debounce pencarian `qT` + fokus 30 ms. `setInterval` tetap 15                                                                                                                                                                                                                                                                                                    | ya                         | `D`: `AE-CLIENT-CALLSITES` + manifest yang direview                         |
| Request t3/t4/t5               | `T(` 387 → 413 (+26 net, 39 statement bruto): #51 +2, #52 +2, #54 +2, #55 +5, #58 +8, #60 +3, #61 +2, #62 +2; REC-01 0. `fetch(` tetap 9                                                                                                                                                                                                                                                                                         | ya                         | `D`                                                                         |
| test-t3 crash                  | `test-t3.mjs:421` lokasi "Ar" memanggil `sb.reg.get("#vrep33").onclick()`. Modal itu dihapus MCFITUR-47 (`d472e6a`) → TypeError → **21 pemeriksaan tidak jalan** (4 lokasi Ar + 17 bagian sesudahnya: pendaftaran publik, forum, E2E). 93 + 21 = 114                                                                                                                                                                             | ya (#57/#58)               | `D2` (harness) + registrasi 4 asersi Ar ke `AE-CLIENT-PATCHES` (proposal A) |
| 10 deklarasi "stale"           | runner menandai deklarasi stale bila asersinya tidak diterima karena equivalent-nya gagal (`run-legacy.mjs:207`): 6 → `AE-ASSET-Fn`, 2 → CRITICAL/NOTIF, 2 → POLLING (HC25/HC26). **Semuanya tetap diperlukan**; dinilai ulang setelah equivalent diperbaiki                                                                                                                                                                     | —                          | tidak ada penghapusan                                                       |

**Timer (dicek statis dari kode, bukan runtime):**

- Debounce #53: memanggil `clearTimeout` sebelum `setTimeout`, jadi tidak menumpuk.
- Fokus #53: sekali jalan.
- Loop #51: berhenti setelah survei `#mc19sv` ditutup. Satu loop per penahanan (`mc43Q.samb` direset), dan tidak ada
  request selama loop berjalan.
- **Defect minor terverifikasi statis:** saat sesi berakhir (401 → `mc31Out` → `$.me=null`, `mc31Stop` menghapus
  `#mc19sv`), loop yang sedang menunggu memanggil `pn(!1)`. Akibatnya bisa ada maksimal satu `GET sambutan` (bila
  belum di-cache) lalu TypeError `$.me.lastSeen` di konsol. Tidak ada data yang berubah dan tidak berulang. Usulan,
  butuh persetujuan: `pn` atau `go` diberi guard `$.me`.

**Request otomatis baru:**

- `checkin/today?lite=1&pending=1`: 1× per hari per perangkat, di-cache di `mc43_ci`.
- `kendali/checkin`, `projects`, `mc46/*`, `tasks/mine`, `checkin/mine`, `mc25/mine`, `leaderboard`: saat halaman
  dibuka.
- `mc52Projects`: di-cache 5 menit.
- `mc46/bentrok`: dipicu input form, tanpa debounce (utang §11).
- Tidak ada polling atau retry baru. Jumlah request saat runtime tidak diukur.

**Review frontend sensitif (§6 permintaan):**

- Semua interpolasi data di template #55, #61, dan #62 melewati `r()`/`k()` (escape `& < > " '`) dan `Z()` (URL
  hanya `http(s):`, `mailto:`, `tel:`, `#`, `/`). Angka dinormalisasi backend. **Tidak ada XSS terverifikasi.**
  Keterbatasan: pemindaian heuristik `${}` dan `innerHTML`.
- `mc43_ci` berisi email, tanggal WIB, dan status:
  - dibaca hanya bila `u === email` dan tanggal hari ini, sehingga pergantian akun aman;
  - tidak dihapus saat logout (hanya ditimpa), sehingga email terakhir tertinggal di perangkat bersama. Ini **risiko
    privasi rendah**, bukan defect.
- Pengecekan peran di frontend hanya untuk tampilan. Backend tetap memeriksa (`can("peserta")`, `r.isK`, `r.deny`).

**Langkah maintainer (PowerShell, worktree; sesudah persetujuan C1/C2 sebagai perubahan produksi):**

```powershell
git apply docs/rec01-proposals/C1-notion-429-single-delay.diff docs/rec01-proposals/C2-mc52-prerequisite-strict-read.diff
node scripts/build.mjs
node alat-uji/rec01/test-sppa-backend.mjs          # harus tetap 78/0 (C1 menyentuh klien Notion)
node alat-uji/mcfitur46/test-sppa-kalender.mjs     # 11/11
node alat-uji/mcfitur52/test-tiket-aturan.mjs       # prasyarat: tidak ada / bukan anggota tetap ditolak
node alat-uji/rec01/verify-proposals-on-artifacts.mjs --json tmp/rec01-results/proposals-on-artifacts-2.json
# D: tulis purpose tiap entri di D-callsites-manifest.DRAFT.json → simpan sebagai alat-uji/rec01/proposal-d-callsites.json
node alat-uji/rec01/proposal-d-callsites.mjs        # 11/0
# D2: git apply docs/rec01-proposals/D2-test-t3-site-isolation.diff
node alat-uji/mcfitur34/run-legacy.mjs --mode dist  # harapan: CRITICAL/NOTIF PASS; t3 tanpa crash
```

Untuk aktivasi penuh masih diperlukan:

- registrasi asersi baru di `historical-only.json`:
  - t3 timer/request, t4 "22./23.", t5 "39." → `AE-CLIENT-CALLSITES`;
  - 4 label Ar → `AE-CLIENT-PATCHES`;
- `EXPECT.equivalents` 10 → 11;
- deklarasi divergence per asersi dengan persetujuan manusia.

Semuanya perubahan registry atau kebijakan gate yang **belum disiapkan sebagai diff** dan butuh persetujuan.

## 15. C1/C2 diterapkan (15-12-2026), status: PRODUCTION CORRECTIONS COMPLETE — VALIDATOR INTEGRATION AND OWNER APPROVAL PENDING

| Hal                  | Nilai                                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Worker kandidat baru | `347a4bb8ba8bd1bf7630a2700158136c4abd7063bef94b07774745380e8b6294`, 1.471.781 byte, 40 fragmen (`eb1f9fe9…` tidak berlaku lagi) |
| Fn                   | tidak berubah, `836be894…`                                                                                                      |
| Hitungan backend     | pembacaan kritis 28, delay 9, raw get 34 (sama dengan reference/atribusi yang disetujui)                                        |

Tes yang dijalankan Claude:

- SPPA backend 78/0 (anchor MT4/MT5a disesuaikan dengan C1);
- MCFITUR-46 11/11;
- MCFITUR-52 10/10;
- `alat-uji/rec01/test-mc52-prerequisite-read.mjs` 10/0: prasyarat valid/tidak ada/tanpa izin, KV gagal 503, JSON rusak 503, bentuk salah 503, nol tulis, tepat 1 read, 3 mutan terdeteksi;
- proposal D 13/0 dengan salinan uji.

**PR terbuka:**

- #64 dan #65 menyentuh fragmen 11 dan 16 (pada hunk yang berbeda dari C2), sehingga digest Fn harus direview ulang
  setelah keduanya di-merge.
- **#65 menambah `M(e, "proj:" + src, null)` non-strict baru** (copyFrom MCFITUR-56), sehingga `AE-CRITICAL-READS` akan
  gagal lagi. Perlu dikoreksi di PR itu oleh pemiliknya.

**File baru:**

- `docs/rec01-proposals/D-callsites-manifest.PROPOSED.json` (42 entri, semuanya `PENDING HUMAN APPROVAL`);
- `docs/rec01-proposals/D-ae-client-callsites.diff`;
- `docs/rec01-approvals/4-registry-d-d2.diff` (HC27–HC31 + 5 deklarasi dengan approval kosong);
- `docs/rec01-approvals/5-equivalents-count.diff` (10 → 11).

Urutan penerapan: A → B → 3 → D → 4 → 5 → 1.

**Belum selesai (batas penggunaan tercapai):**

- hunk transition test untuk D (T3.6e);
- cek `git apply` berurutan untuk 4/5/D di worktree;
- pembaruan README `docs/rec01-approvals/`.

Ketiganya diselesaikan di §16.

## 16. Paket integrasi final (15-12-2026), status: CONSOLIDATED INTEGRATION PACKAGE READY — OWNER APPROVAL PENDING

**Proposal D revisi 2 (identitas call site):**

- `alat-uji/rec01/proposal-d-callsites.mjs` mengidentifikasi setiap `setTimeout(`/`T(` lewat:
  - ekspresi panggilan lengkap (pemindai kurung yang memahami string dan template literal);
  - pemilik dua tingkat (`fungsi>handler`);
  - guard pernyataan.
- Method dan endpoint diturunkan dari ekspresi dan wajib cocok dengan entri manifest.
- Multiplicity hanya untuk panggilan yang benar-benar identik (1 kasus: `mc50Page>onclick`, 2×).
- `D-callsites-manifest.PROPOSED.json` dibangun ulang: 42 entri, 0 tanpa atribusi, approval kosong.
- Uji mekanisme dengan salinan approval uji: 18 PASS / 0 FAIL. Manifest PROPOSED apa adanya ditolak (exit 1).
- Batasan:
  - "pemilik" = definisi bernama terdekat sebelumnya, bukan analisis scope leksikal penuh;
  - regex literal tidak di-parse.

  Keduanya hanya bisa membuat validator _lebih ketat_ (identitas berubah → entri ditolak), tidak lebih longgar.

**Transition:** `docs/rec01-proposals/TRANSITION-HUNKS-REV3.md` berisi:

- T3.6c dengan koreksi a–b;
- T3.6d (mutan sintaks-valid, sudah dicek);
- T3.6e (D);
- `TRANSITION_PASS` 53 → 56.

**Kompatibilitas berurutan:**

- Urutan A → B → 3 → D → 4 → 5 → D2 → 1 → 2 berlaku bersih (diff 5 dibuat ulang karena konteksnya basi).
- Pada registry akhir ada 6 approval kosong; HC23–HC26 identik.

**D2 (statis; test-t3 tidak dijalankan Claude karena membaca `worker-v2-MCFITUR-30.js` yang diblokir privasi):**

- Mode historis: jalurnya tidak berubah.
- Mode dist:
  - 4 label Ar dikeluarkan sebagai FAIL (pola HC31 cocok 4) dan dipetakan ke proposal A;
  - 17 pemeriksaan sesudahnya tetap berjalan;
  - kegagalan sesudah asersi pertama tetap crash.
- Ekspektasi tidak dikurangi.

**Paket owner:** `docs/rec01-approvals/APPROVAL-PACKAGE.md`.

## 17. Koreksi review eksternal (15-12-2026), status: FINAL APPROVAL CORRECTIONS COMPLETE — OWNER APPROVAL PENDING

**Bukti owner sebelum batch ini:** Node 24.14.0, npm 11.21.3, esbuild 0.28.2 dari lockfile, 120/120 check terfokus lulus,
dan identitas kandidat tidak berubah.

Batch ini menanggapi review REQUEST CHANGES dengan revisi 3 `alat-uji/rec01/proposal-d-callsites.mjs`.

- **Pengikatan manifest.** `reference`, `referenceFn`, dan `candidateFn` diikat ke pin dan ke Fn yang dievaluasi.
- **Cakupan call site.** Identitas call site kini juga mencakup `setInterval(` dan `fetch(`, selain cek jumlah.
- **Integritas entri.** Digest dan method/endpoint tiap entri diturunkan ulang. Identitas memakai teks persis tanpa
  normalisasi spasi.
- **Pemindai lebih ketat:**
  - melewati regex literal dan komentar;
  - mewajibkan delimiter `()[]{}` yang cocok;
  - ekstraksi tidak lengkap ditolak.
- **Struktur tes.** Tes binding dipisah dari tes semantik; setiap tes mewajibkan alasan penolakan yang spesifik.

**Hasil:**

- Manifest PROPOSED berisi 44 entri: 42 sebelumnya + 2 interval MCFITUR-36.
- Uji: 40 PASS / 0 FAIL, plus 3 demonstrasi batasan (INFO).
- Logika T3.6e dijalankan terpisah: PASS.

**Perubahan lain:**

- Pola HC31 ditambatkan persis ke 4 label.
- `git apply` berurutan: 9/9 OK.
- APPROVAL-PACKAGE revisi 4 menambahkan langkah E3 (ukur esbuild eksperimental + persetujuan pin) sebelum gate penuh,
  dan mengoreksi penjelasan accounting (`executed` 587 sudah termasuk 20 skip).

**Tidak diubah:** sumber produksi, Fn, validator aktif, dan registry aktif.

## 18. Integrasi konsolidasi (15-12-2026), status: AKTIVASI DITERAPKAN — 2 KOREKSI INTEGRASI MENUNGGU PERSETUJUAN; PIN ESBUILD MENUNGGU PERSETUJUAN

Persetujuan owner AP-01 s.d. AP-07 dicatat di `docs/rec01-approvals/APPROVAL-PACKAGE.md` §G.

**Diterapkan di working tree (tidak di-stage atau di-commit):**

- Diff berurutan A → B → 3 → D → 4 → 5 → D2 → 1. Diff 2 (pin esbuild) ditunda.
- Hunk transition: T3.6b (runner), serta T3.6c (dengan koreksi a–b), T3.6d, dan T3.6e.
- Enam approval registry: [3] dan [11]–[15].
- Manifest aktif `alat-uji/rec01/proposal-d-callsites.json`: 44 entri, isinya identik dengan proposal revisi 3 kecuali
  kolom `approval`.
- Koreksi tes CLI D: cek digest kini membandingkan dengan `man.candidateFn`, dan bagian C diberi label "khusus REC-01".

**Verifikasi terfokus:**

- Sintaks OK untuk 6 file; JSON OK.
- Registry: 16 deklarasi valid, 0 error. Pengosongan approval mana pun ditolak (gagal-tertutup).
- HC23–HC26 identik dengan HEAD. Ke-26 asersi lama dipertahankan; suites dan totals tidak berubah.
- Equivalent: 11.
- Proposal D dengan manifest aktif: 40/0.
- Transition: **52 PASS / 4 FAIL** (ekspektasi 56). T3.6c, T3.6d, dan T3.6e sendiri lulus.

**Kegagalan transition dan perbaikan yang diusulkan.** Perbaikan ini _belum diterapkan_ karena mengubah komponen yang
sudah direview.

- **K1 — T3.6b.** `capturingRunner` kini dipanggil untuk dua subprocess (T5-7b, lalu T3-15). Bukti T3-15 menimpa
  `mutantProof`, sehingga `mutantProof.normal` hilang. Ini cacat di hunk A §1, yang hanya mengubah `fake`. Usulan untuk
  `scripts/tests/transition.test.mjs`, baris `const capturingRunner = …`:

  ```js
  const capturingRunner = (cmd, args, o) => {
    const r = spawnSync(cmd, args, o);
    if (/rel01-seen-behavior\.mjs$/.test(args[0])) {
      try {
        mutantProof = JSON.parse(r.stdout);
      } catch {}
    }
    return r;
  };
  ```

  Perubahan ini hanya tes, tidak melemahkan apa pun, dan mengembalikan maksud asli T3.6b.

- **K2 — T3.1, T3.2, T3.8.** `AE-CLIENT-CALLSITES` gagal pada artefak kanonik MCFITUR-31 dan fixture turunannya, yang
  Fn-nya sama persis dengan reference. Alasannya: manifest terikat ke `836be894…` → `BINDING` + `STALE`. Akibatnya "semua
  11 equivalent lulus pada artefak kanonik" (T3.8) dan dua run fixture T3.1/T3.2 gagal.
  - Usulan untuk `alat-uji/mcfitur34/active-equivalents.mjs`, di awal `put("AE-CLIENT-CALLSITES", …)`, sebelum manifest
    dibaca:
    ```js
    const aFn0 = blob(artLines, "Fn");
    if (crypto.createHash("sha256").update(aFn0).digest("hex") === REFERENCE_FN_SHA256) return { ok: true, info: "evaluated Fn is the pinned reference Fn: no call site outside the reference (manifest not applicable)" };
    ```
    Tambahkan juga `REFERENCE_FN_SHA256` ke import dari `../rec01/proposal-d-callsites.mjs`, dan pastikan `crypto`
    tersedia di modul itu.
  - **Alasan aman:** Fn yang identik dengan reference yang di-pin tidak punya call site di luar reference, jadi tidak ada
    yang perlu disetujui. Pengecualian ini berlaku untuk reference, bukan untuk kandidat. Fn lain mana pun tetap wajib
    manifest yang terikat ke digest-nya.
  - **Alternatif yang ditolak:** mengubah T3.1, T3.2, atau T3.8 (melemahkan tes), atau membuat manifest kedua untuk
    reference.

**Tidak berlaku lagi:** `alat-uji/rec01/test-validator-proposals.mjs` P3/P4 (1 PASS / 5 FAIL). Harness ini menguji
apakah diff A/B _bisa diterapkan_ pada validator yang belum ditambal, padahal kini keduanya sudah aktif. Ini bukan
regresi, tetapi juga tidak dihitung lulus. Perilaku A/B yang aktif kini diuji oleh T3.6c dan T3.6d.

**Pengukuran esbuild E3:**

- Perintah: `node scripts/experiments/esbuild/build.mjs`, dengan esbuild 0.28.2 dan Node v24.14.0 dari lockfile
  `85365f10…`.
- Hasil: artefak eksperimen `f78c5c367a1da5d478a993e2f1556254b4d509c36fbe2e77d261a04deca4c436`, **1.413.962 byte**.
- Build kedua identik. Provenance mencatat production = `347a4bb8…` / 1.471.781 byte.
- Usulan pin (production + experimental) ada di `docs/rec01-approvals/2-esbuild-pins.PROPOSED.diff`: lolos
  `apply --check`, belum diterapkan, menunggu persetujuan terpisah.

**Identitas produksi:**

- Fragmen 04, 16, 11, dan 24 tidak berubah (`1495a192…`, `e8645ade…`, `210f632c…`, `04ffdcbf…`).
- Fn `836be894…` (dicek oleh tes D).
- Worker `347a4bb8…`, 1.471.781 byte (dari provenance build eksperimen).

**Rollback aktivasi** (working tree, tanpa operasi Git yang mengubah state): terapkan
`git apply -R` dengan urutan terbalik 1 → D2 → 5 → 4 → D → 3 → B → A. Setelah itu kembalikan dua edit tangan di
`transition.test.mjs`, kosongkan approval registry, dan hapus manifest aktif. Cara yang lebih sederhana: bandingkan
dengan HEAD lewat `git diff`, lalu pulihkan setelah mendapat persetujuan.

## 19. Koreksi integrasi final (15-12-2026), status: REC-01 FINAL INTEGRATION READY — OWNER VERIFICATION PENDING

Owner menyetujui K1, K2 (dengan syarat), dan pin esbuild (lihat `docs/rec01-approvals/APPROVAL-PACKAGE.md` §G).

Mulai batch ini, semua build, tes, dan verifikasi dijalankan oleh owner. Claude hanya melakukan inspeksi statis
(`node --check` dan `git apply --check`).

**Perubahan:**

- **K1** — `scripts/tests/transition.test.mjs` T3.6b: `capturingRunner` hanya menangkap stdout subprocess
  `rel01-seen-behavior.mjs`. Semua subprocess tetap benar-benar dijalankan, dan hasilnya dikembalikan tanpa diubah.
  Asersi T3.6b tidak berubah.
- **K2** — `alat-uji/rec01/proposal-d-callsites.mjs` mendapat `isPinnedReferenceFn(aFn, rFn)`. Fungsi ini bernilai benar
  hanya jika `sha256(rFn)` = pin `1dfa6e81…`, `aFn === rFn`, dan `sha256(aFn)` = pin.
  - `alat-uji/mcfitur34/active-equivalents.mjs` `AE-CLIENT-CALLSITES` memanggilnya sebelum membaca manifest.
  - Selain kasus itu, alurnya tetap: manifest wajib, lalu `callSiteErrors` (binding, identitas, multiplicity, metadata,
    approval).
- **Asersi regresi K2:**
  - di CLI D (+4: kanonik diterima; Fn diubah satu karakter ditolak lewat binding; reference tidak di-pin ditolak;
    reference dirusak atau Fn kandidat tidak dianggap kanonik). Total CLI menjadi 44;
  - di T3.6e: sub-objek `k2` dimasukkan ke kondisi asersi yang sama, sehingga jumlah transition tetap 56;
  - penerimaan nyata pada artefak kanonik tetap diuji oleh T3.8.
- **Pin** — `2-esbuild-pins.PROPOSED.diff` diterapkan tanpa diubah.

**Harness pra-aktivasi `alat-uji/rec01/test-validator-proposals.mjs`:**

- Tujuan aslinya: membuktikan diff A/B _dapat diterapkan_ dan berperilaku benar _sebelum_ aktivasi (P1–P6, PA1–PA10).
- Sesudah aktivasi, prasyarat penerapannya tidak berlaku lagi, sehingga hasilnya 1 PASS / 5 FAIL. Hasil ini **tidak**
  dihitung lulus, dan tidak ada asersi yang dihapus atau dilewati.
- Cakupan penggantinya, yang aktif:
  - T3.6c (A: equivalent T3-15 aktif, mutan, dan bukti tidak valid);
  - T3.6d (B: lokasi listener MCFITUR-46);
  - T3.8 (semua equivalent pada artefak kanonik);
  - run legacy dist (equivalents 11/11).
- Inspeksi statis: harness ini **tidak** dirujuk oleh `scripts/verify-all.mjs`, `scripts/source-policy.mjs`, workflow
  `.github/`, maupun `package.json`. Satu-satunya rujukan adalah komentar di `active-equivalents.mjs:89`. Jadi harness
  ini tidak menghalangi gate.

## 20. Owner Verification and Recovery Commit — 2026-12-15

### Verification environment

- Branch: `fix/rec-01-development-baseline`
- Development baseline: `b669ede70f0cc703a7103fa37199ccde1f8b20ff`
- Node.js: v24.14.0
- Verification performed manually by the owner through PowerShell.
- Run ID: `2026-12-15T130317443Z-15924`
- Track: all, FULL
- Duration: 853.6 seconds
- Verification performed before the recovery commit, on the working-tree candidate.

### Engineering gate results

| Verification                      | Result                                                             |
| --------------------------------- | ------------------------------------------------------------------ |
| Mandatory engineering gate        | 15 PASS, 0 FAIL, 0 NOT RUN                                         |
| P1                                | NOT APPLICABLE                                                     |
| Process exit code                 | 0                                                                  |
| Historical regression             | 666 passed, 0 failed, 23 skipped                                   |
| Active legacy regression          | 548 passed, 19 approved declared divergences, 0 failed, 20 skipped |
| Active equivalents                | 11/11                                                              |
| Proposal D and K2                 | 44 PASS, 0 FAIL                                                    |
| Transition tests                  | 56/56                                                              |
| Functional regression             | 34/34 scenarios, 156 checks                                        |
| Polling lifecycle                 | 25/25 scenarios, 48 checks, 6/6 mutants                            |
| Resource regression               | 101 assertions                                                     |
| Notification integrity            | 137/137 scenarios, 571 checks, 63 resource assertions              |
| REL-01                            | 26/26                                                              |
| Runtime configuration             | 41/41 scenarios, 208 checks, 4/4 mutants                           |
| Experimental esbuild verification | PASS                                                               |
| Experimental evidence validation  | PASS                                                               |

Previously failing transition assertions T3.1, T3.2, T3.6b, and T3.8 now pass.

The official aggregate accounting is taken from `verify-all.json`. Standalone legacy and known-issue evidence files may be overwritten by transition fixture executions.

### Verified artifact identities

Production Worker:

- SHA256: `347a4bb8ba8bd1bf7630a2700158136c4abd7063bef94b07774745380e8b6294`
- Bytes: 1471781
- Fragments: 40

Frontend Fn:

- SHA256: `836be894fad43c7c2615c85cdbeb4b4665d144baab56b55c1b20386554233349`
- Bytes: 1313434
- workingCopyEdited: false

Experimental esbuild:

- SHA256: `f78c5c367a1da5d478a993e2f1556254b4d509c36fbe2e77d261a04deca4c436`
- Bytes: 1413962

### Recovery commit

- Commit: `397c3b8`
- Message: `fix(rec-01): restore development baseline and engineering gate`
- Files changed: 44
- Insertions: 5866
- Deletions: 162
- Working tree clean after commit.
- Ahead/behind relative to origin/development: 1/0 at the time of verification.

### Owner readiness confirmation

The owner reported completion of browser UAT and branch protection preparation. Detailed per-scenario browser evidence and independent verification of GitHub ruleset settings are not attached to this record.

### Remaining requirements

- Complete documentation record.
- Verify reproducibility from a clean checkout of the final commit.
- Push the recovery branch.
- Create a recovery PR targeting development.
- Pass hosted CI on the latest PR commit.
- Obtain approval from another authorized contributor.
- Merge through the protected PR workflow.

The pre-activation proposal harness is retained as historical audit evidence. Its post-activation result of 1 PASS / 5 FAIL is not counted as a successful test result.

Previously documented residual risks and deferred issues remain unchanged.

No production deployment or release eligibility is authorized by this verification.
