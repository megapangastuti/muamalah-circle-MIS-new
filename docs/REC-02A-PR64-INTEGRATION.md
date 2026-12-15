# REC-02A — Integrasi PR #64 (MCFITUR-52b) ke development hasil REC-01

**Status:** GATE PENUH LULUS DI WORKING TREE — RUNNER FITUR MENUNGGU VERIFIKASI OWNER; CLEAN CHECKOUT, CI HOSTED, DAN UAT
BROWSER/KAMERA MENUNGGU (15-12-2026; lihat §14)

Belum ada commit, push, PR, atau deploy. Semua tes dijalankan oleh owner (§12); Claude tidak menjalankan tes.

## 1. Baseline dan cara merge

| Hal | Nilai |
| --- | --- |
| Branch | `fix/rec-02a-pr64-integration` dari `development` `f28501e` (berisi REC-01 `397c3b8` + `8ac7af5`) |
| Merge | `git merge --no-ff --no-commit 32c1a31` (commit asli PR #64; branch `fix/mcfitur-52-halaman-event` dan PR #65 tidak diubah) |
| Base PR #64 | `d24cc41` (MCFITUR-52 sebelum development di-merge ke sana) |
| Konflik teks | hanya `src/legacy/11-asset-Fn-app-js.js` (blob gzip/base64); fragmen 16 dan 33 auto-merge |

### Resolusi Fn (merge 3-arah dalam bentuk ter-decode)

| Versi | Decoded Fn sha256 | Byte |
| --- | --- | --- |
| base `d24cc41` (stage 1) | `5caa5eeda60003fca1a67cf27d81d8162ef75964675ffe8edcb374f7261e9983` | — |
| development (stage 2, Fn REC-01 yang disetujui) | `836be894fad43c7c2615c85cdbeb4b4665d144baab56b55c1b20386554233349` | 1.313.434 |
| PR #64 (stage 3) | `6c922aa1b1b8e7fb120f5c18652ad379f5ce65b4162bca8758081b4fdb87c25e` | — |
| **Kandidat (final)** | **`03ce2b76d30e6cdc27df77a833399d56e0cd3362c659a75d3bcd971a2648d919`** | 1.325.441 |

- Cara: `git merge-file` pada teks app.js ter-decode, dua kali secara independen (teks mentah, dan per pernyataan
  dengan pemisah yang bisa dikembalikan). Keduanya 0 konflik dan menghasilkan digest yang sama.
- Fragmen ditulis dengan encoder deterministik yang sudah ada: `scripts/asset-fn.mjs encode --write` (persetujuan D6).
  Hasilnya: fragmen sha256 `540bcd98be69e2bb203734a539db399698cee8fd0b8eed38e37ca8b191318740`,
  gzip 412.598 byte, re-decode = `03ce2b76…`.
- **Bukti delta:** multiset pernyataan development → kandidat **identik** dengan multiset PR #64 base → head
  (+387 / −6). Tidak ada perubahan lain di Fn.
- D1/D2/D3/D5 tidak mengubah Fn, sehingga kandidat awal = kandidat final.

## 2. Bukti REC-01 tetap utuh

- `04-notion-api-client.js` `1495a192…` dan `24-mc46-sppa-calendar.js` `04ffdcbf…` sama dengan REC-01.
  `scripts/`, `src/legacy/manifest.json`, `alat-uji/mcfitur34/`, dan `alat-uji/rec01/` identik dengan development.
- C2 (pembacaan prasyarat strict `mc31MS(e, "proj:" + id, null)`) ada tepat 1×. PR #64 tidak menyentuh hunk itu.
- Perlindungan SPPA di Fn (`mc31Busy`, `mc31Fail`, 12× masing-masing) tetap ada. Semua pernyataan REC-01 tetap ada
  (bukti delta di atas).

## 3. Keputusan owner yang diterapkan

| Keputusan | Perubahan |
| --- | --- |
| D1 | `33-mc6-control-center.js`: label tetap `MCFITUR-52` (PR mengubahnya ke `MCFITUR-52b`, sehingga regex 9 tes fitur MCFITUR-44 s.d. 52 membaca 0). Catatan rilis `52b` tetap ada di "Yang baru di dashboard" |
| D2 | `alat-uji/mcfitur51/test-tab-event.mjs`: assertion banner diubah ke `class="poster"` dengan src thumbnail Drive yang persis sama. Cek "event tanpa field baru" diperketat menjadi `cover\|banner\|poster` agar tidak melemah |
| D3 | `16-mc18-project-workpackage.js`: helper baru `mcXSessOpts(S, now, withPast)` untuk kedua pilihan sesi (lihat §4) |
| D5 | `alat-uji/rec02a/test-qr-decoder.mjs` (lihat §5) |

## 4. Presensi: sebelum dan sesudah D3

| Tempat | development (sebelum #64) | PR #64 asli | Sesudah REC-02A |
| --- | --- | --- | --- |
| Form Presensi publik (`/acara/<token>?m=hadir`) | semua sesi | sesi hari ini/mendatang/live/tanpa tanggal + sesi saat ini | sama dengan PR #64 |
| Mode panitia di tiket (`?c=<kode>`, anggota proyek login) | semua sesi | seperti form publik (**sesi lalu hilang**) | **semua sesi**: yang mendatang dulu, lalu grup `Sesi sebelumnya` (terbaru dulu); sesi saat ini terpilih |
| Tab Event → Presensi & scanner (dashboard) | semua sesi dari API | tidak diubah | tidak diubah |
| Server `POST /api/projects/:id/hadir` | hanya anggota proyek/Koordinator (`rs()`), sesi dari body | tidak diubah | tidak diubah |
| Server presensi mandiri publik | `A.checkin` wajib; kunci sesi tak dikenal → sesi saat ini | tidak diubah | tidak diubah |

- Tidak ada endpoint, request, polling, atau penulisan data baru. Perubahan hanya pada tampilan (HTML server).
- Catatan: pilihan sesi publik juga menyembunyikan sesi lalu, tetapi hanya di tampilan. Server tetap menerima kunci sesi
  yang terdaftar (aturan lama). Mengetatkannya adalah perubahan aturan bisnis, jadi di luar lingkup ini.
- Tes: `alat-uji/rec02a/test-attendance-sessions.mjs`, 8 skenario: publik hanya sesi mendatang; panitia melihat semua
  sesi lalu (sekali, ter-escape, satu terpilih); panitia mencatat presensi sesi lalu (tepat 1 tulis `pjreg`, ulangan
  `first:false`); non-anggota (403) dan anonim (401/403) tidak bisa mencatat dan tidak melihat mode panitia; aturan
  server publik tidak berubah; presensi tertutup tetap ditolak; semua sesi sudah lewat; event tanpa sesi.

## 5. Dekoder QR (D5)

`alat-uji/rec02a/test-qr-decoder.mjs` memakai kode asli (fungsi `mcQR*` + konstanta `MCQR_*` dari Fn ter-decode, generator
`mcQR` milik server di fragmen 15). Frame sintetis memakai PRNG ber-seed. Bagian tes:

- **A. Round-trip:** v1 (1 dan 14 byte), URL tiket terpendek (v3), URL tiket mirip produksi (token 16 karakter, 70 byte: **v5** pada output tes owner), 120 byte, 213 byte (v10,
  maksimum mcQR), payload UTF-8. Juga dicek bahwa generator dashboard (Fn) dan server menghasilkan QR identik, payload di
  atas kapasitas menghasilkan `""`, dan semua tiket ≥ v2 (punya alignment pattern).
- **B. Geometri:** rotasi 15°/37°/90°/180°, modul 3 dan 8 px, keystone 0,2/0,3, cermin, kontras rendah + noise, posisi
  di luar tengah, frame 480×360. Waktu dekode dicatat sebagai MEASURE.
- **C. Koreksi galat:** 1/3/6 modul rusak × 10 seed harus terbaca persis. 40/80 modul rusak tidak boleh menghasilkan
  teks yang salah.
- **D. Input rusak:** 10 frame noise, putih, hitam, 1×1, 0×0, kode terpotong setengah → tidak ada hasil, tidak throw.
- **E. Batas terdokumentasi:** keystone pada v1 dan tiket di atas toleransi → tidak ada hasil, tidak pernah salah baca.
- **F. Wiring statis `mcXScan`:** fallback BarcodeDetector → `mcQRDec`, frame ≤ 480 px, loop `setTimeout(loop,det?350:250)`
  yang berhenti dan melepas kamera, dedup 4 dtk. Dekoder dan scanner tidak mengirim request.
- **G. Mutan:** koreksi Reed–Solomon dimatikan → C-damage-3 harus gagal.

**Investigasi kegagalan "ekstrem" (dari laporan PR):** dijalankan sebagai probe eksplorasi di scratchpad, bukan suite
tes, dengan model keystone sintetis:

| Kode | Toleransi keystone (relatif terhadap baris tengah) | Di atas toleransi |
| --- | --- | --- |
| v1 (tanpa alignment pattern) | 5–10 % | tidak terbaca (null) |
| v3/v4 (semua tiket) | 30 % (v3: 40 %) | tidak terbaca (null) |

Penyebabnya: tanpa alignment pattern, homografi hanya ditaksir dari tiga finder, sehingga distorsi perspektif tidak
terkoreksi. URL tiket terpendek yang mungkin sudah v3, sehingga batas v1 tidak berlaku untuk tiket. Catatan: angka v4
pada tabel ini berasal dari probe eksplorasi (URL dengan token 8 karakter, 62 byte). Fixture tes D5 memakai token 16
karakter (70 byte) dan terbaca sebagai **v5** di output tes owner. Toleransi keystone v5 tidak diukur terpisah oleh
probe; tes D5 hanya menegaskan keystone 0,2 dan 0,3 untuk fixture itu.
Probe tidak pernah menghasilkan teks yang salah (0/20 noise, 0 salah pada kerusakan berat). Waktu dekode: ~150 ms per
frame 480×360 di Node pada mesin ini. Ini bukan ukuran HP.

**Batas yang diketahui:** hanya QR v1–10 (jangkauan `mcQR`). Belum ada bukti untuk kamera HP sungguhan: fokus, blur
gerak, silau, cahaya, dan izin kamera Safari memerlukan UAT manual.

**Perilaku scanner yang sudah ada (tidak diubah):** selama scanner terbuka, satu frame dibaca setiap ~250 ms sesudah
dekode sebelumnya selesai, sehingga beban CPU di HP bisa signifikan. Scanner tidak berhenti otomatis saat tab
disembunyikan (browser memperlambat timer). QR yang sama dicatat lagi sesudah 4 dtk (`/hadir` idempoten untuk sesi yang
sama: `first:false`, tetapi tetap ada satu tulis KV).

## 6. Delta call site (Fn)

| Jenis | development → kandidat |
| --- | --- |
| `fetch(` / `T(` / `setInterval(` / `requestAnimationFrame(` / `addEventListener(` / `clearTimeout(` | 9/413/15/7/92/16 → sama |
| `localStorage` / `sessionStorage` / handler `.onX=` | 65/21/873 → sama |
| `setTimeout(` | 67 → 67, **1 identitas berubah** |
| `getUserMedia` (cek tombol), `navigator.vibrate(60)` | +1 / +1 (bukan request, timer, atau storage) |

Identitas yang berubah (owner `mcXScan>loop`, guard `""`):

- dihapus: `setTimeout(loop,350)` `7f0e12f512afd09c25e6c5d8253740327a8d62bf36df65a4bd09d9bcb82fb36f` (ada di reference);
- baru: `setTimeout(loop,det?350:250)` `7d266cae34ee516d83530f4112eeb7e256a8010d721d121f929cabe3e84707ae`.

44 entri manifest yang sudah disetujui tetap ditemukan dan tidak diubah. Tidak ada kegagalan ekstraksi (0/0).

## 7. Paket persetujuan (diaktifkan 15-12-2026, lihat §12; tabel di bawah = usulan aslinya)

| ID | Isi | File usulan | Diisi approver |
| --- | --- | --- | --- |
| AP-A | Fn `03ce2b76…` menggantikan `836be894…` di `declaredDivergences[3].reviewedAssets.Fn` | `docs/rec02a-approvals/AP-A-reviewedAssets-Fn.diff` (`git apply --check` OK) | kolom `approval` sengaja `""`: tulis ulang referensi lama + referensi REC-02A AP-A |
| AP-B | manifest dengan `candidateFn` → `03ce2b76…` + 1 entri baru `mcXScan>loop` | `docs/rec02a-approvals/AP-B-callsites-manifest.PROPOSED.json` (44 entri lama byte-identik) | `approval` entri baru = `PENDING HUMAN APPROVAL (REC-02A AP-B)`, ganti dengan referensi persetujuan, lalu salin ke `alat-uji/rec01/proposal-d-callsites.json` |
| AP-C | pin `EXPECTED.production` dan `.experimental` di `scripts/experiments/esbuild/evidence.mjs` | diukur owner (§8) | angka hasil ukur + persetujuan owner |

Tanpa ketiganya, gate gagal di AE-ASSET-Fn (AP-A), AE-CLIENT-CALLSITES (BINDING + UNREVIEWED, AP-B), dan stage esbuild
(AP-C). Itu sesuai harapan. Validator tidak dilonggarkan.

## 8. Perintah owner (PowerShell, root repo, di branch REC-02A)

```powershell
# 0. identitas
node scripts/asset-fn.mjs digest                      # authoritativeDecodedSha256 = 03ce2b76…
node scripts/build.mjs
# 1. tes terfokus (sebelum persetujuan)
node alat-uji/rec02a/test-qr-decoder.mjs
node alat-uji/rec02a/test-attendance-sessions.mjs
node alat-uji/mcfitur51/test-tab-event.mjs
node alat-uji/mcfitur52/test-tiket-aturan.mjs
foreach ($t in "mcfitur44/test-feedback-ui","mcfitur45/test-struktur-per-proyek","mcfitur46/test-sppa-kalender","mcfitur47/test-lembar-kerja-relawan","mcfitur48/test-drive-proyek","mcfitur49/test-peserta-rapat-proyek","mcfitur50/test-rapat-proyek-relawan") { node "alat-uji/$t.mjs"; "$t exit=$LASTEXITCODE" }
foreach ($t in "test-mc52-prerequisite-read","test-sppa-submit","test-sppa-backend","test-listener-lifecycle","test-volunteer-report") { node "alat-uji/rec01/$t.mjs"; "$t exit=$LASTEXITCODE" }
node alat-uji/rec01/proposal-d-callsites.mjs           # harapan sebelum AP-B: hanya BINDING + 1 UNREVIEWED (mcXScan>loop)
# 2. ukur artefak untuk AP-C
Get-FileHash dist/worker.js -Algorithm SHA256; (Get-Item dist/worker.js).Length
node scripts/experiments/esbuild/build.mjs             # catat provenance.artifact.sha256 dan .bytes
# 3. sesudah AP-A/AP-B/AP-C diisi approver
git apply docs/rec02a-approvals/AP-A-reviewedAssets-Fn.diff   # lalu isi kolom approval
#    salin AP-B yang sudah disetujui ke alat-uji/rec01/proposal-d-callsites.json; isi EXPECTED di evidence.mjs
node alat-uji/rec01/proposal-d-callsites.mjs           # harapan 45 entri, 0 FAIL
node scripts/experiments/esbuild/verify.mjs
node scripts/verify-all.mjs                            # 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE
```

## 9. UAT manual (belum dilakukan)

- `/acara/<token>` desktop dan lebar 375 px: urutan judul → tagline → poster → deskripsi → Tanggal (sesi lalu terlipat).
- Tiket peserta: sesi mendatang + sesi yang sudah dihadiri ✅.
- Mode panitia di tiket (anggota proyek): sesi lalu ada di "Sesi sebelumnya" dan bisa ditandai hadir. Non-anggota
  tidak melihat mode panitia.
- Scanner di iPhone Safari, Android Chrome, dan Firefox: izin kamera, baca QR tiket dari layar HP lain dan dari cetakan,
  cahaya redup, tombol Scan menutup kamera, getar 60 ms, presensi tercatat sekali.

## 10. Risiko dan keterbatasan

- Kamera fisik belum diuji. Hasil offline bukan bukti kompatibilitas HP.
- Beban CPU scanner di HP lama dan perilaku tab tersembunyi tetap seperti sebelumnya (didokumentasikan, tidak dioptimasi).
- Server tetap menerima presensi mandiri untuk sesi lalu yang terdaftar (aturan lama; hanya tampilan publik yang disaring).
- Halaman HTML server memakai `mcXD(date)` tanpa escape (perilaku lama; tanggal berasal dari data sesi panitia).
- PR #65 (REC-02B) akan menghadapi konflik Fn lagi, pembacaan non-strict `M(e, "proj:" + src, null)`, dan digest +
  manifest baru.

## 11. Rollback

Sebelum commit: `git merge --abort` (owner) mengembalikan branch ke `f28501e`. Sesudah merge ke development: revert
merge commit lewat PR. Produksi tidak berubah (tidak ada deploy).

## 12. Verifikasi owner dan aktivasi persetujuan (15-12-2026)

### Bukti owner (PowerShell manual)

Branch `fix/rec-02a-pr64-integration`, `MERGE_HEAD` `32c1a312febd8218d0a848178c5ca68bb7e900a9`, Node.js v24.14.0,
esbuild 0.28.2, 40 fragmen produksi. Hasil: 16/16 suite PASS (semua exit 0).

| Suite | Hasil |
| --- | --- |
| `alat-uji/rec02a/test-attendance-sessions.mjs` | 8/8 |
| `alat-uji/rec02a/test-qr-decoder.mjs` | 48 PASS / 0 FAIL |
| `alat-uji/mcfitur51/test-tab-event.mjs` | 5/5 |
| `alat-uji/mcfitur52/test-tiket-aturan.mjs` | 10/10 |
| MCFITUR-44 s.d. 50 (7 suite) | PASS, exit 0 |
| `alat-uji/rec01/test-mc52-prerequisite-read.mjs` | 10/10 |
| `alat-uji/rec01/test-sppa-submit.mjs` (SPPA frontend) | 22/22 |
| `alat-uji/rec01/test-sppa-backend.mjs` | 78/78 |
| `alat-uji/rec01/test-listener-lifecycle.mjs` | 22/22 |
| `alat-uji/rec01/test-volunteer-report.mjs` | 21/21 |
| `scripts/experiments/esbuild/verify.mjs` | PASS (determinism, provenance, static module, exports, urutan rakitan, route dan aset offline) |

### Identitas artefak (diukur owner)

| Artefak | SHA-256 | Byte |
| --- | --- | --- |
| Fn ter-decode | `03ce2b76d30e6cdc27df77a833399d56e0cd3362c659a75d3bcd971a2648d919` | 1.325.441 |
| `dist/worker.js` (produksi) | `2ea8fa4ee35e3656f2bacee7945f6eb5783cc9fc1f92f8442595081376c22a7b` | 1.483.054 |
| esbuild eksperimental | `48998823c33408a9b644b443e2d7cbdf464d705167248ecba6bc36b69acb8cb0` | 1.424.443 |

Aktivasi hanya mengubah metadata persetujuan dan pin. Sumber produksi dan Fn tidak berubah, jadi identitas di atas tetap
berlaku.

### Keputusan owner yang diaktifkan

| ID | Keputusan | Perubahan aktif |
| --- | --- | --- |
| AP-A | APPROVED | `alat-uji/mcfitur34/historical-only.json` `declaredDivergences[3]`: `reviewedAssets.Fn` → `03ce2b76…`; `approval` = referensi lama + `REC-02A-AP-A-OWNER-APPROVAL-2026-12-15 (Fn 03ce2b76)`; kalimat "PENDING OWNER APPROVAL" REC-01 yang sudah usang diganti "owner-approved, REC-01 AP-01", ditambah kalimat REC-02A. `suite`/`pattern` dan 15 deklarasi lain tidak berubah |
| AP-B | APPROVED WITH CONDITIONS | `alat-uji/rec01/proposal-d-callsites.json`: 45 entri (44 entri REC-01 byte-identik + `mcXScan>loop` `7d266cae…` dengan `approval` `REC-02A-AP-B-OWNER-APPROVAL-2026-12-15`), `candidateFn` → `03ce2b76…`, `note` diperbarui. Aturan validator tidak diubah (`PENDING`/kosong tetap ditolak, binding tetap fail-closed) |
| AP-C | APPROVED | `scripts/experiments/esbuild/evidence.mjs` `EXPECTED.production` / `.experimental` = angka di atas. Logika verifikasi tidak diubah |

`docs/rec02a-approvals/*` tetap disimpan sebagai jejak usulan (dengan penanda pending aslinya). Referensi persetujuan
mencatat keputusan owner bertanggal; tidak ada nomor tiket, PR, atau reviewer independen yang dibuat-buat.

### Review semantik scanner (syarat AP-B)

- **`mark(last)` → `mark(val)`:** lama `if(rs[0]&&rs[0].rawValue!==last){last=rs[0].rawValue;await mark(last);…}`, baru
  `if(val&&val!==last){last=val;navigator.vibrate&&navigator.vibrate(60);await mark(val);…}`. `last` diisi `val` tepat
  sebelum panggilan dan argumen dievaluasi sinkron, jadi nilainya identik. Guard baru `val&&` menolak hasil kosong;
  dulu `rs[0]&&` melakukan hal yang sama untuk BarcodeDetector.
- **Dedup:** tidak berubah. Kode yang sama dikirim paling banyak sekali per 4 dtk (`setTimeout(()=>last="",4e3)`).
  `await mark(val)` selesai sebelum loop dijadwalkan ulang, jadi tidak ada request paralel. Interval 250 ms hanya
  mempercepat baca kamera, bukan laju kirim.
- **Request dan retry:** `mark` = satu `T(projects/:id/hadir, POST)` dengan `catch` yang hanya menampilkan pesan.
  `T`/`ft` tidak berubah dari development dan tidak pernah me-retry non-GET (`mc31UnkErr`). Tidak ada request, retry,
  atau tulisan otomatis baru.
- **Otorisasi:** server tidak diubah. `/api/projects/:id/hadir` hanya untuk anggota proyek atau Koordinator (`rs()`).
  Nilai hasil scan hanya dicocokkan dengan pendaftar (`mcXFind`); QR asing → 400. Sesi diambil dari pilihan sesi
  dashboard.
- **Tulisan presensi:** satu tulis `pjreg:<id>` per kode baru. QR yang sama dan tetap di depan kamera ditulis ulang
  tiap ~4 dtk (`mcXMark` selalu menulis, `first:false`). Ini perilaku lama. Bedanya, pola ini sekarang juga berlaku di
  iPhone/Firefox karena fallback dekoder. Bukan amplifikasi baru. Optimasinya di luar lingkup REC-02A.
- **Hasil:** tidak ada regresi kebenaran atau keamanan, jadi AP-B diaktifkan.

### Salinan kerja `tmp/asset-fn/`

`tmp/asset-fn/app.js` (git-ignored, 8 Des 2026) = decode **tanpa edit** dari fragmen `c68041a9…`, yaitu commit
`c9e1aa6` (MCFITUR-36). Bukti: sha256 berkas = `decodedSha256` di `tmp/asset-fn/source.json` = `afc910c1…`.
`workingCopyEdited: true` hanya berarti berbeda dari Fn saat ini. `asset-fn.mjs` tidak punya `--help` atau perintah
sinkronisasi (perintahnya hanya `inspect|decode|digest|encode --check|--write`, opsi `--fragment`/`--work`). `decode`
tidak pernah menimpa, dan `encode` menolak salinan yang sudah usang, jadi fragmen aman. Salinan ini tidak dipakai REC-02A,
yang memakai direktori kerja di luar repo. Sinkronisasi opsional ada di §13.

### Cakupan CI wajib

CI wajib (`.github/workflows/regression.yml`: `npm run test:unit` + `node scripts/verify-all.mjs --track all`, 15 stage)
sudah mencakup manifest call site, harness laporan relawan, dan listener lifecycle (lewat equivalent A4). **Belum
tercakup:** `alat-uji/rec02a/*`, MCFITUR-44 s.d. 52, dan `test-sppa-submit`/`test-sppa-backend`/
`test-mc52-prerequisite-read`. Usulan terkecil (**perlu persetujuan, belum diterapkan**): skrip
`scripts/run-feature-suites.mjs` dengan daftar suite eksplisit (exit ≠ 0 bila ada yang gagal atau berkas hilang), lalu
satu step CI "Feature regression suites" sesudah step verify-all (memakai `dist/worker.js` hasil build). `MANDATORY_STEPS`
dan hitungan gate 15 tetap, dan tidak ada asersi historis yang disentuh. Alternatif: stage wajib A12, yang mengubah
kontrak gate (15 → 16) dan perlu keputusan terpisah.

### Belum selesai

- Gate penuh `node scripts/verify-all.mjs` pada kandidat ini: menunggu owner.
- UAT kamera HP fisik (iPhone Safari, Android Chrome, Firefox): menunggu. Tidak ada klaim kompatibilitas kamera.
- Commit merge, push, PR ke `development`, CI hosted, dan review kontributor lain.

## 13. Perintah verifikasi akhir (owner)

```powershell
# opsional: amankan salinan kerja lama asset-fn (tidak menghapus apa pun)
Move-Item tmp\asset-fn tmp\asset-fn-stale-c9e1aa6-2026-12-08
node scripts/asset-fn.mjs decode; node scripts/asset-fn.mjs digest   # workingCopyEdited harus false, 03ce2b76…
# verifikasi akhir
node scripts/build.mjs
(Get-FileHash dist/worker.js -Algorithm SHA256).Hash.ToLower(); (Get-Item dist/worker.js).Length   # 2ea8fa4e… / 1483054
node alat-uji/rec01/proposal-d-callsites.mjs; "exit=$LASTEXITCODE"                                   # 0 FAIL
node scripts/experiments/esbuild/verify.mjs; "exit=$LASTEXITCODE"
node scripts/verify-all.mjs; "exit=$LASTEXITCODE"   # 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE
```

## 14. Gate penuh owner dan cakupan CI fitur (15-12-2026)

### Gate penuh (working tree, belum commit)

Run ID `2026-12-15T153847617Z-19792`, Node.js v24.14.0, 773,7 detik: **15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE,
exit 0**. Historis 666/0/23; transition 56/56; equivalent aktif 11/11; regresi fungsional 34/34; polling lifecycle 25/25;
integritas notifikasi 137/137; REL-01 26/26; konfigurasi runtime 41/41. Worker produksi
`2ea8fa4ee35e3656f2bacee7945f6eb5783cc9fc1f92f8442595081376c22a7b`, 1.483.054 byte. Ini bukti working tree, bukan bukti
clean checkout atau CI hosted.

### Keputusan CI (owner: APPROVED, tanpa stage A12)

- `scripts/run-feature-suites.mjs` (`npm run test:features`): inventaris eksplisit 14 suite (`alat-uji/rec02a/` ×2,
  MCFITUR-44 s.d. 52, `rec01` SPPA submit/backend dan prasyarat MC52). Suite dijalankan berurutan dengan
  `process.execPath` dari root repo, output asli diteruskan.
- **Fail closed:** berkas hilang, spawn error, timeout (20 menit/suite), sinyal, atau exit ≠ 0 → FAIL. Semua suite tetap
  dijalankan (tanpa retry, tanpa skip). Exit 1 bila ada yang gagal.
- **Artefak:** runner tidak pernah build. Prasyarat: `alat-uji/mcfitur34/work/verify-all.json` berasal dari run sukses
  full/all (0 FAIL, 0 NOT RUN). `dist/worker.js` + provenance harus sama dengan identitas yang dicatat run itu, dan
  provenance harus segar terhadap `src/legacy` saat ini. Sesudah setiap suite, artefak di-hash ulang (berubah → FAIL).
  verify-all sendiri sudah menjamin artefak tidak berubah selama stage A. Ke-14 suite hanya menulis ke direktori temp
  OS. Override `MC34_*`/`MC36_*` dihapus dari env anak.
- **Tidak diduplikasi:** `rec01/test-volunteer-report.mjs` dan `rec01/test-listener-lifecycle.mjs` sudah wajib lewat A4
  (`active-equivalents.mjs`: AE-CLIENT-PATCHES via `rec01-vrep-behavior.mjs`, AE-POLLING-LIFECYCLE via
  `MC46_LISTENER_HARNESS`).
- **CI:** step "Feature regression suites" ditambahkan sesudah verify-all di job wajib `verify-all (generated artifact)`.
  Trigger, nama check, unit test, dan gate tidak berubah; tidak ada `continue-on-error`. Workflow eksperimental tidak
  diubah.
- **Tes unit:** `scripts/tests/rec02a-feature-suites.unit.test.mjs` (otomatis lewat `npm run test:unit`) menguji
  inventaris, klasifikasi, exit ≠ 0 tanpa berhenti, sinyal/spawn error/timeout, berkas hilang, drift artefak, env
  dibersihkan, dan prasyarat (laporan hilang/gagal/parsial, artefak hilang/diganti/basi).
- Kontrak gate 15 stage (`MANDATORY_STEPS`), asersi historis, sumber produksi, Fn, approval call site, dan pin artefak
  tidak diubah.

### Masih menunggu

- Verifikasi owner untuk runner dan unit test (perintah di bawah).
- Verifikasi clean checkout dari commit final.
- CI hosted pada PR ke `development` dan approval kontributor lain.
- UAT browser (`/acara`, tiket, mode panitia) dan kamera HP fisik.

```powershell
npm run test:unit; "exit=$LASTEXITCODE"                      # termasuk rec02a-feature-suites.unit.test.mjs
node scripts/run-feature-suites.mjs; "exit=$LASTEXITCODE"    # sesudah verify-all sukses; harapan 14 PASS, 0 FAIL
```
