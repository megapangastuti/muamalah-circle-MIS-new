# alat-uji/mcfitur34 — regresi artefak hasil build (MCFITUR-34)

Harness ini menguji **`dist/worker.js` yang dihasilkan `scripts/build.mjs`**. Semuanya offline: Notion, Google, Gmail, Zoom, Web Push, KV, dan Cache dimock. Hanya modul bawaan Node 24 yang dipakai, tanpa `npm install`.

Penjelasan lengkap, matriks cakupan, dan batasan ada di `docs/MCFITUR-34-GENERATED-ARTIFACT-REGRESSION.md`.

## Perintah

| Tujuan | Perintah (dari `notion-setup/`) |
|---|---|
| Gerbang penuh (Track H + Track A + P1, build sekali) | `node scripts/verify-all.mjs` (= `--track all`) |
| Track H saja: baseline historis MCFITUR-31 | `node scripts/verify-all.mjs --track historical` |
| Track A saja: artefak aktif + provenance | `node scripts/verify-all.mjs --track active` |
| Putaran cepat pengembang (bukan gerbang, ditolak `release.mjs`) | `node scripts/verify-all.mjs --quick` |
| Tes transisi Engineering Gate (fixture temp) | `node scripts/tests/transition.test.mjs` |
| Suite lama, mode historis (7 suite, 666/0/23) | `node alat-uji/mcfitur34/run-legacy.mjs --mode historical` |
| Suite lama, mode kompatibilitas dist (5 suite, 567/0/20) | `node alat-uji/mcfitur34/run-legacy.mjs --mode dist` |
| Regresi fungsional | `node alat-uji/mcfitur34/test-regression.mjs` |
| Regresi sumber daya | `node alat-uji/mcfitur34/test-resources.mjs` |
| Karakterisasi known issue | `node alat-uji/mcfitur34/test-known-issues.mjs` |
| Verifikasi jalur negatif | `node alat-uji/mcfitur34/test-negative.mjs` |

Jalankan `node scripts/build.mjs` dulu jika menjalankan satu file secara langsung. Hasil ditulis ke `alat-uji/mcfitur34/work/` (di-ignore Git).

## Berkas

| Berkas | Isi |
|---|---|
| `lib.mjs` | Pemuat artefak eksak (salinan byte-identik di temp), instrumentasi berjangkar, runner skenario, dan metrik. Memakai `../mcfitur33/fixtures.mjs` tanpa mengubahnya. |
| `frontend.mjs` | Dekode `app.js` (aset `Fn`) dari artefak dan simulasi polling dengan sandbox MCFITUR-31. Hasilnya **disimulasikan**, bukan trafik browser. |
| `dist-provider.mjs` | Shim **transisional** (preload `--import`): `build()` default pada suite lama mengembalikan byte `dist/worker.js`. Varian historis tetap dibangun secara historis. Opsi lain ditolak. Setiap panggilan dicatat (provenance). |
| `run-legacy.mjs` | Menjalankan suite MCFITUR-31 yang tidak diubah dalam dua mode, lalu memeriksa kode keluar, kesegaran hasil, jumlah, provenance, dan asersi khusus-historis. |
| `historical-only.json` | Isinya:<br>• jumlah yang diharapkan per suite/mode;<br>• panggilan provider yang diharapkan;<br>• registri HC01–HC23 untuk asersi yang terikat pada pipeline historis (35 cek), lengkap dengan ekuivalen Track A-nya;<br>• `activeReference`;<br>• `declaredDivergences` (kosong).<br>Asersi tetap aktif dan **tidak** di-skip. |
| `active-equivalents.mjs` | 8 ekuivalen Track A (aset, patch klien, lineage, flag presence, baca kritis) dan aturan klasifikasi divergensi yang dideklarasikan. Lihat `docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md` §6. |
| `test-regression.mjs` | Otorisasi, forum, notifikasi, tugas, email/digest, push, cron, presence, kegagalan, cache isolate (terinstrumentasi), dan polling frontend (disimulasikan). |
| `test-resources.mjs`, `resource-baseline.json` | Jumlah operasi dibandingkan dengan angka terukur MCFITUR-33. Ada tiga jenis asersi: exact, budget, dan characterized. |
| `test-known-issues.mjs`, `known-issues.json` | KI-01…KI-09 dan CH-01. Jika masih terjadi, hasilnya `KNOWN ISSUE REPRODUCED`, bukan PASS. Perubahan perilaku menghasilkan `BEHAVIOR CHANGED — REVIEW REQUIRED`. |
| `test-negative.mjs` | 30 input yang sengaja dirusak (artefak hilang, opsi tak dikenal, shim tidak efektif, jangkar rusak, kenaikan budget, fixture hilang, hasil basi, akses jaringan, dan lain-lain), semuanya wajib ditolak. Ditambah 13 kasus adapter gzip (A01–A13), dilaporkan terpisah. |
| `gzip-os-adapter.mjs` | Adapter kompatibilitas **khusus tes** untuk `build.js` historis. Hanya kompresi `Fn` oleh `writeBlob` di `build.js` yang SHA-256-nya dipin yang dinormalkan, dan hanya byte OS header gzip: 3 (Linux) menjadi 10 (Windows, nilai di artefak kanonik). Panggilan gzip lain diteruskan apa adanya. Setiap operasi dicatat (provenance JSONL). |

## Build historis di Linux

`build.js` historis **tanpa adapter tidak deterministik lintas OS**. zlib menulis byte OS header gzip `Fn` sebagai 10 di Windows dan 3 di Linux, sehingga hash-nya berbeda (`6879bd61…` di Linux, bukan `6ef74713…`). `verify-all.mjs` dan `run-legacy.mjs` memasang adapter secara otomatis. Jika menjalankan bridge atau suite lama **secara langsung** di Linux, pasang adapter sendiri (dari `notion-setup/`):

```bash
A="--import=$(node -p 'require("url").pathToFileURL("alat-uji/mcfitur34/gzip-os-adapter.mjs").href')?install"
NODE_OPTIONS="$A" MC34_GZIP_LOG=/tmp/gzip.jsonl MC34_GZIP_CONTEXT=manual node scripts/verify-artifact.mjs --bridge
NODE_OPTIONS="$A" MC34_GZIP_LOG=/tmp/gzip.jsonl MC34_GZIP_CONTEXT=manual node alat-uji/mcfitur31/test-t2c.mjs
```

Tanpa `MC34_GZIP_LOG` dan `MC34_GZIP_CONTEXT`, adapter menolak dipasang (tidak ada fallback diam-diam).

## Aturan

- Jangan memperbarui `resource-baseline.json`, `known-issues.json`, atau `historical-only.json` secara otomatis. Setiap perubahan harus di-review bersama perubahan kode penyebabnya.
- Kegagalan hash/stage tidak boleh diubah menjadi skip.
- Total suite campuran (567) **bukan** cakupan penuh artefak hasil build. Cakupan yang benar-benar khusus artefak dilaporkan terpisah.
