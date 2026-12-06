# MCFITUR-34 — Regresi Artefak Hasil Build

Status teknis: **Ready for Testing** (harness lokal). CI di GitHub-hosted runner **NOT VERIFIED**: belum ada run hosted.
Branch: `test/mcfitur-34-generated-artifact-regression` (baseline `caee760`).
MCFITUR-35B (agregasi notifikasi) tetap **DEFERRED — PENDING OWNER APPROVAL**. Tiket ini tidak mengubah perilaku aplikasi.

## 1. Tujuan dan batas

MCFITUR-34 membangun gerbang regresi offline untuk artefak hasil build `dist/worker.js`. Sumber artefak ini adalah `src/`, yang dirakit oleh `scripts/build.mjs`.

Tiket ini tidak mengubah:

- logika aplikasi atau fragmen sumber;
- artefak historis (`worker-v2-MCFITUR-*.js`);
- suite MCFITUR-31;
- berkas MCFITUR-33.

Sumber kebenaran tetap identitas kanonik: 1,362,976 byte, sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`. Gerbang identitas dan *hash bridge* (`scripts/verify-artifact.mjs --bridge`) dipertahankan.

## 2. Arsitektur

| Kategori | Sasaran | Bentuk | Berkas |
|---|---|---|---|
| A | `worker-v2-MCFITUR-30.js` (baseline historis) | historis | `mcfitur31/baseline.mjs` (mode historis) |
| B | Varian diagnostik historis (T5, T2b, presence-ON) | historis | `test-t2b.mjs`; varian di `test-t4/t2c` |
| Campuran | Build default = artefak hasil build (lewat shim), ditambah varian historis dan perbandingan v30 | kompatibilitas dist | 5 suite MCFITUR-31 lewat `dist-provider.mjs` |
| C | Artefak hasil build, eksak (handler `fetch` / `scheduled` yang diekspor) | eksak | `test-dist.mjs`, `test-regression.mjs`, `test-resources.mjs`, `test-known-issues.mjs` |
| D | Artefak hasil build + satu baris `export` tambahan (jangkar dicek tepat 1×) | terinstrumentasi | `test-regression.mjs` (INSTR-*) |
| G | Fungsi `app.js` asli dari artefak, dijalankan di sandbox dengan timer virtual | disimulasikan / statis | `test-regression.mjs` (FE-polling), CH-01 |

Alur `scripts/verify-all.mjs`:

1. Build sekali.
2. Identitas dan *bridge* (34 cek).
3. Jalur negatif identitas (27 cek).
4. `test-dist` (31 cek).
5. Suite lama, mode historis (666/0/23).
6. Suite lama, mode dist (567/0/20).
7. Regresi fungsional.
8. Regresi sumber daya.
9. Known issue.
10. Jalur negatif.

Satu `runId` dipakai bersama oleh semua langkah. Setiap berkas hasil harus memuat `runId` tersebut dan lebih baru dari awal langkah. Jika tidak, berkas dianggap basi dan langkah gagal. Selain itu, berkas input harness (artefak historis, `src/`, `scripts/`, sumber `alat-uji/mcfitur31|33|34`) di-*fingerprint* sebelum dan sesudah run.

### 2.1 Shim transisional (`dist-provider.mjs`)

Suite MCFITUR-31 mengambil worker "after" dari `build()` di `alat-uji/mcfitur31/build.js` (CommonJS). Build ini membangun ulang MCFITUR-31 dari v30.

Preload `--import` membungkus `module.exports.build` pada instance modul yang sama (lewat require cache bersama), sehingga berkas suite tidak diubah. Aturannya:

- **Default** (tanpa opsi atau `{}`): menyalin byte `dist/worker.js` ke `out`, lalu memverifikasi byte-identik. Sha256 dihitung dari byte yang benar-benar ditulis. `stage` diturunkan dari header baris pertama: header default build.js dipetakan ke `B.STAGE`, header lain menghasilkan `null`. Tidak ada stage yang dikarang.
- **Varian historis** (`{noT2b:true}`, `{noT2c:true}`, `{presence:true}`): tetap memakai build historis, dan dicatat `provider:"historical"`.
- **Opsi lain** ditolak: kunci tak dikenal, kombinasi, flag bernilai `false`, atau path sumber lain. Hal yang sama berlaku jika artefak hilang, `build.js` tidak bisa dimuat, atau shim terpasang dua kali. Tidak ada fallback diam-diam.
- **Provenance**: setiap panggilan dicatat ke log JSONL di temp (di luar repo, karena `rc-guard.mjs` memantau daftar berkas repo). Isinya: sumber, opsi, provider, ukuran, sha256, dan klasifikasi.

`run-legacy.mjs` mewajibkan catatan `installed` dan jumlah panggilan yang tepat per suite:

| Suite | Panggilan generated / historical |
|---|---|
| test | 2 / 0 |
| t3 | 2 / 0 |
| t4 | 2 / 1 |
| t5 | 2 / 0 |
| t2c | 2 / 2 |

Hash setiap panggilan generated wajib sama dengan hash artefak.

Shim ini **transisional**. Ia dihapus ketika asersi khusus-historis sudah dimigrasikan lewat review (lihat §4).

## 3. Akuntansi cakupan (jangan digabung)

| Lapisan | Hasil | Arti |
|---|---|---|
| Regresi historis | 7 suite, **666/0/23** (lulus/gagal/skip) | Menguji build.js historis (v30 → 31), bukan artefak hasil build. |
| Varian historis | bagian dari angka di atas (t2b; varian di t4/t2c) | Tetap historis di kedua mode. |
| Kompatibilitas dist (suite campuran) | 5 suite, **567/0/20** | Build default = artefak hasil build, tetapi suite juga memuat cek v30/varian. **Ini bukan cakupan penuh artefak hasil build.** Atribusi per cek tidak dihitung. |
| Asersi khusus artefak hasil build | test-dist 31 cek; regresi C 31 skenario / 96 cek; sumber daya 31 skenario / 101 asersi; known issue 9 skenario eksak | Ditulis langsung untuk `dist/worker.js`. |
| Tes eksak (C) | 31 skenario regresi + 31 skenario sumber daya + 9 known issue + `test-dist` | Byte artefak tanpa perubahan. |
| Tes terinstrumentasi (D) | 1 skenario / 6 cek | Byte artefak + 1 baris `export { Ht as __mc34Ht }`. Jangkar dicek tepat 1×. |
| Disimulasikan (G) | 1 skenario / 17 cek; CH-01 | Fungsi `app.js` asli di sandbox. **Bukan** trafik browser. |
| Karakterisasi known issue | 10 entri, **KNOWN ISSUE REPRODUCED**, bukan PASS | Cacat yang masih ada, dibekukan agar perubahan terdeteksi. |

## 4. Gerbang identitas dan asersi khusus-historis

`historical-only.json` mencatat 20 pola asersi (32 cek) di 5 suite campuran, dalam tiga kelas:

- **pinned-historical-comparison**: blob frontend sama dengan MCFITUR-30, rantai patch `app.js` T3/T4/T5, stage `T2c`, dan halaman `/s/`. Asersi ini lulus selama identitas kanonik berlaku. Setelah ada perubahan sumber yang disengaja dan disetujui, asersi ini **akan gagal dan harus dimigrasikan lewat review**. Asersi ini tidak di-skip dan tidak diubah otomatis.
- **historical-variant-pin**: varian T5 `52c357dc…` dan T2b `b68a05af…` di t2c. Tetap valid setelah perubahan sumber.
- **trivial-in-dist-mode**: determinisme build (dua build, hash sama). Di mode dist, kedua "build" hanyalah salinan berkas yang sama, sehingga cek ini **bukan bukti determinisme**. Determinisme dibuktikan oleh `verify-artifact.mjs`.

Setiap pola harus cocok tepat sesuai jumlahnya dan harus lulus. Jika tidak, `run-legacy` gagal. Kegagalan hash tidak pernah diubah menjadi skip.

## 5. Cakupan fungsional (MCFITUR-33 §13)

| Area | Skenario (cek) | Inti asersi |
|---|---|---|
| Autentikasi | 3 (8) | Tanpa sesi → 401 dan tidak ada tulis; tanda tangan dirusak → 401; sesi > 12 jam → 401; tanpa `X-MC` → 400 dan tidak ada tulis. |
| Otorisasi / keanggotaan | 2 (7) | Anggota 200. Non-anggota Volunteer: baca, chat, buat tugas, ubah tugas, dan fread → 403, tanpa perubahan `proj:*`, notifikasi, atau penanda baca. Koordinator dapat membuka proyek (aturan yang ada). |
| Forum (§13.1) | 6 (24) | Penerima 27, pengirim dikecualikan, judul/body/link; dedup mention (email ganda/kapital, anggota duplikat); batas mention 30; `all`; reply; teks kosong → 400; chat dibatasi 300. |
| Notifikasi (§13.2) | 3 (10) | Daftar dan jumlah unread; read per id dan read all (tidak ada yang terhapus); batas 60 (terlama dibuang); `seen` per rute. |
| Tugas (§13.3) | 4 (12) | Buat (hanya assignee yang dinotifikasi); batas 30 assignee; status saja → tanpa notifikasi; reassign → hanya assignee baru. |
| Email (§13.4) | 6 (14) | `langsung` 27 email dalam 1 batch; campuran harian/langsung; per-orang `mati`; global `mati`; `__mailed` (share-email) tanpa email ganda; aturan batch > 3. |
| Digest (§13.5) | 1 (3) | Cron harian: 14 digest terkirim, dihapus, indeks direset. |
| Push (§13.6) | 2 (6) | 8 request; `pushpref` all:false dan off:[info] dilewati; 410 dipangkas; 500 dipertahankan. |
| Cron | 1 (3) | Handler jam-an dan harian selesai lewat `waitUntil`. |
| Presence | 1 (3) | `presenceOff:true`, tidak ada kunci presence yang ditulis. |
| Kegagalan (§13.7) | 2 (6) | Tulis proyek gagal → 503 tanpa efek samping dan tanpa kebocoran internal; Notion 429 ×2 → retry terbatas mengikuti `Retry-After`. |
| Cache isolate (D) | 1 (6) | `proj:*` (strict) tidak dicache; kunci konfigurasi dan `notif:*` dicache ≤ 30 dtk. |
| Polling frontend (§13.9, G) | 1 (17) | Anchor statis 4 polling + `mc31Stop`; simulasi 60 menit: notif 31/1, ping 61/1, forum 81, Hari H 180; start ganda tetap 1 timer. |
| Sumber daya (§13.8) | 31 (101) | Lihat §6. |
| Known issue (§13.10) | 10 | Lihat §7. |

Semua pekerjaan `waitUntil` di-*await* (`fixtures.call`). Setiap skenario juga gagal jika ada akses jaringan tak terduga. Akses ini dihitung oleh mock `fetch`, terlepas dari penanganan error aplikasi (dibuktikan oleh N30).

## 6. Kebijakan sumber daya

`resource-baseline.json` hanya memuat angka **terukur** MCFITUR-33 (`quota-results.json`), bukan proyeksi model. Setiap entri mencatat sumber, skenario, jenis, dan alasan.

| Jenis | Jumlah | Aturan |
|---|---|---|
| exact | 14 | Invarian, misalnya ping/polling = 0 tulis, tanpa sesi = 0 tulis, status tugas = 1 tulis proyek + 0 notifikasi, global `mati` = 0 email, digest 14 terkirim/14 dihapus. Deviasi apa pun → FAIL. |
| budget | 58 | Di atas → FAIL; sama → PASS; di bawah → PASS (IMPROVED), **hanya jika semua cek fungsional skenario lulus**. |
| characterized | 29 | Fan-out, email default, token Google, dan digest. Perubahan apa pun → **BASELINE CHANGED — REVIEW REQUIRED** (exit ≠ 0). |

Angka sumber daya adalah panggilan yang mencapai binding mock (perkiraan operasi yang ditagih), **bukan data penagihan Cloudflare**.

## 7. Registri known issue

| ID | Masalah | Sumber | Teramati (saat ini) |
|---|---|---|---|
| KI-01 | Riwayat notifikasi hilang setelah baca gagal | F7 | 27 penerima, panjang 1, HTTP 200 |
| KI-02 | Pengiriman sebagian dengan HTTP 200 | F2–F4 | 0/13/26 dari 27 |
| KI-03 | Tulis digest gagal tanpa jejak | F5 | 0 digest, 54 put gagal, HTTP 200 |
| KI-04…07 | Lost update | C1, C2, C3, C4 | 1 dari 2 tersimpan, keduanya 200 |
| KI-08 | Amplifikasi fallback Gmail | F9 | 28 request, 54 pesan |
| KI-09 | Notion tanpa *negative cache* | N2 | 6 panggilan / 3 jeda retry; request kedua 4 query lagi |
| CH-01 | Polling tetap jalan di tab tersembunyi | §12 (simulasi) | forum 81/jam, Hari H 180/jam |

Setiap entri memuat: perilaku benar, perilaku saat ini, cara reproduksi, tiket, klasifikasi, bukti, dan kriteria penghapusan.

Status hasil:

- Observasi sama dengan `expected` → **KNOWN ISSUE REPRODUCED**.
- Observasi lain, termasuk perilaku yang sudah benar (kemungkinan sudah diperbaiki) → **BEHAVIOR CHANGED — REVIEW REQUIRED**.
- Prasyarat gagal → **FAIL**.

## 8. Jalur negatif (`test-negative.mjs`, 30 kasus + 13 kasus adapter gzip)

| Kelompok | Kasus |
|---|---|
| Artefak | N01–N02: artefak hilang |
| Shim | N03–N11: shim menolak tanpa artefak/log; opsi tak dikenal, kombinasi, flag `false`, sumber lain ditolak; varian T5 tetap historis; artefak sintetis terpilih; header asing → stage `null` |
| Provenance | N12–N15: shim tidak terpasang / tidak efektif / varian mengembalikan byte generated; run suite tanpa preload ditolak |
| Berkas hasil | N16–N18: hilang, basi, tidak valid |
| Instrumentasi | N19–N21: jangkar hilang/ambigu, binding tanpa jangkar, suite gagal pada artefak berjangkar rusak |
| Asersi gagal | N22: presence diaktifkan di artefak temp → regresi gagal |
| Sumber daya | N23–N25: kontrak exact (ping menulis), kenaikan di atas budget, perubahan characterized (REVIEW) dan IMPROVED |
| Fixture | N26, N28, N29: baseline/registri/fixture hilang |
| Known issue | N27: perilaku known issue berubah → REVIEW, bukan PASS |
| Jaringan | N30: akses jaringan tak terduga, walau error ditelan aplikasi |

Semua input yang dirusak dibuat di direktori temp.

**Kasus adapter gzip (A01–A13, dilaporkan terpisah dari N01–N30; lihat §9a):**

| Kasus | Isi |
|---|---|
| A01–A02 | OS 3 → 10; OS 10 tetap byte-identik dan tidak dilaporkan sebagai modifikasi |
| A03–A05 | OS lain (0, 7, 11, 255), metadata header lain (magic, method, flags, mtime, XFL), data gzip rusak/terpotong/CRC salah, dan input yang tidak cocok ditolak |
| A06–A08 | hanya offset 9 berubah; payload, CRC, dan trailer ukuran identik; hasil dekompresi identik |
| A09 | panggilan gzip lain (langsung, atau `writeBlob` di modul yang bukan `build.js` terpin) tidak dinormalkan |
| A10 | adapter tidak terpasang / tidak efektif / log run lain / event tidak konsisten / tanpa `MC34_GZIP_LOG` terdeteksi; tanpa adapter, header Unix merusak pin T5 |
| A11 | pemasangan ganda (dua instance modul + `NODE_OPTIONS`) tidak membuat wrapper bersarang |
| A12 | perbedaan payload terkompresi yang nyata tidak tertutupi normalisasi |
| A13 | header Unix tersimulasi pada salinan input historis: dengan adapter default/T5/T2b = `6ef74713…`/`52c357dc…`/`b68a05af…`; tanpa adapter default = `6879bd61…` (hash hosted) |

## 9. CI

`.github/workflows/regression.yml`:

- Pemicu: `pull_request` ke `development`/`main` dan `push` ke `development`. Bukan `pull_request_target`.
- `permissions: contents: read`, tanpa secret, Node 24.
- `timeout-minutes: 30`, grup concurrency, `fetch-depth: 0` (riwayat Git penuh), `persist-credentials: false`.

Action dipin ke SHA lengkap (diambil dengan `git ls-remote`, 2026-12-06; keduanya *lightweight tag* yang menunjuk langsung ke commit):

| Action | Rilis | SHA |
|---|---|---|
| `actions/checkout` | v7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| `actions/setup-node` | v7.2.0 | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |

Status **NOT VERIFIED**:

- run hosted;
- kompatibilitas Linux (harness hanya dijalankan di Windows / Node 24.14.0);
- batas menit akun.

Branch protection tidak dikonfigurasi (di luar cakupan).

**Riwayat checkout (sudah dikoreksi):**

- Verifikasi identitas historis (`scripts/verify-artifact.mjs`, `scripts/tests/identity-build.test.mjs`) membaca blob kanonik dari commit baseline tetap `3e86fa3` (`src/legacy/manifest.json`). Commit ini adalah leluhur HEAD, jadi **riwayat Git penuh wajib tersedia** di runner CI.
- `actions/checkout` secara default memakai `fetch-depth: 1`. Karena itu langkah checkout dikonfigurasi dengan `fetch-depth: 0`, sehingga commit baseline tetap tersedia. Verifikasi identitas **tidak** dilonggarkan untuk clone dangkal.
- Bukti lokal: pada clone `--depth 1`, kegagalan **tidak diam-diam**. `verify-artifact --bridge` exit 1 ("verification aborted"), identitas negatif 21 lulus / 6 gagal, sehingga seluruh run FAIL. Clone dengan riwayat penuh lulus 10/10 (§11).
- CI GitHub-hosted tetap **NOT VERIFIED** sampai ada run hosted yang benar-benar sukses.

## 9a. Reproduksibilitas build historis lintas OS (adapter gzip)

**Temuan run hosted pertama (Linux, Node 24.22.3):** 6 PASS, 4 FAIL. Langkah 2 (bridge), 5 (historis), 6 (dist), dan 10 (negatif) gagal. `dist/worker.js` di runner tetap kanonik (`6ef74713…`), tetapi `build.js` historis menghasilkan `6879bd61…` dengan ukuran sama (1,362,976 byte).

**Akar masalah (terkonfirmasi untuk artefak default):**

- `build.js` mengompres ulang blob `Fn` (app.js) dengan `zlib.gzipSync(text, { level: 9 })`. Byte ke-9 header gzip (OS) ditulis zlib dari konstanta saat kompilasi: **10 di Windows, 3 di Unix**.
- Artefak kanonik dibangun di Windows. Header `Fn`-nya `1f8b080000000000020a` (MTIME 0, XFL 2, OS 10).
- Hanya mengganti byte OS `Fn` dari 10 ke 3 pada salinan artefak kanonik menghasilkan tepat `6879bd61…`. Bedanya 2 byte (offset 140571–140572, dua karakter base64 di baris 3028). Payload deflate, CRC, dan ukuran identik. Isi yang didekompresi identik. Tidak ada kode yang dieksekusi yang berbeda.
- Blob `Jn`, `zn`, dan `Hn` disalin verbatim (header OS 3/255/3) dan tidak terdampak. `scripts/build.mjs` tidak mengompres ulang, jadi artefak hasil build tetap identik di Linux.
- Varian historis ikut terdampak. Dengan header Unix tersimulasi tanpa adapter, T5 menjadi `77beae6f…` dan T2b menjadi `1afc0fc2…`. Hash varian dari run hosted belum dikonfirmasi dari log.

**Adapter `alat-uji/mcfitur34/gzip-os-adapter.mjs` (khusus infrastruktur tes):**

- Membungkus `zlib.gzipSync`. Normalisasi **hanya** terjadi bila pemanggilnya fungsi `writeBlob` di berkas yang SHA-256-nya sama dengan `build.js` historis yang dipin (`761a78f9…`). Panggilan lain diteruskan tanpa perubahan dan dicatat sebagai `passthrough`.
- Di jalur historis: opsi harus persis `{ level: 9 }`, lalu `gzipSync` asli dipanggil dengan input dan opsi yang sama. Header harus `1f 8b 08 00 00 00 00 00 02` dan OS harus 3 atau 10, selain itu error eksplisit. Stream harus valid (gunzip, CRC, ISIZE) dan isinya sama dengan input. OS 3 menjadi 10, OS 10 dibiarkan. Adapter memastikan tidak ada byte lain yang berubah.
- Tidak menormalkan mtime, flag, payload, checksum, atau ukuran, dan tidak pernah mengganti output dengan byte kanonik.
- Aktif hanya lewat `--import "<file URL>?install"` dan wajib disertai `MC34_GZIP_LOG` serta `MC34_GZIP_CONTEXT`. Tanpa keduanya, pemasangan gagal (tidak ada fallback). Pemasangan ganda tidak membuat wrapper bersarang.
- Provenance per operasi: konteks, run id, platform, versi Node, versi zlib, OS asal dan hasil, `normalized`, ukuran terkompresi, serta SHA-256 sebelum dan sesudah. Tidak ada isi aset dan tidak ada path absolut. Log berada di `work/` (di-ignore) atau direktori temp dan terikat run id.

**Integrasi:**

| Langkah | Cara | Validasi |
|---|---|---|
| 2 bridge | `NODE_OPTIONS` (verify-artifact.mjs tidak diubah dan memanggil `build.js` sebagai proses anak). `NODE_OPTIONS` yang sudah ada dipertahankan. | tepat 1 operasi historis |
| 5 historis | `--import` eksplisit pada proses suite saja (tidak diwariskan ke `node --check`) | per suite: baseline 2, test 2, t3 2, t4 3, t5 5 (2 build + 3 `writeBlob` langsung), t2b 3, t2c 4 |
| 6 dist | sama, bersama `dist-provider.mjs`. Varian historis tetap dibangun secara historis. | test 0, t3 0, t4 1, t5 3, t2c 2 |
| 10 negatif | probe N09 dan kasus A09–A13 | A01–A13 |

Langkah 1, 3, 4, 7, 8, dan 9 berjalan tanpa adapter, sehingga perilaku gzip aplikasi tidak tersentuh. `build.js` historis **tanpa adapter tetap tidak deterministik lintas OS**. Perintah manual untuk Linux ada di `alat-uji/mcfitur34/README.md`.

**Verifikasi lokal (Windows, Node 24.14.0, zlib 1.3.1-e00f703):**

- Gerbang penuh: 10/10 PASS. Di bridge, OS 10 tetap 10 (tidak ada byte yang diubah). Negatif 30/30 asli ditambah 13/13 adapter.
- Gerbang penuh dengan preload uji yang **menyimulasikan** header Unix di semua proses: 10/10 PASS. Di bridge OS 3 menjadi 10, dan semua 21 (historis) + 6 (dist) operasi suite dinormalkan dari OS 3. Ini **bukan** eksekusi runtime Linux.

**Batasan:**

- CI hosted Linux masih **NOT VERIFIED** sampai run berikutnya lulus.
- Matriks runtime yang diuji hanya Windows + Node 24.14.0. Kombinasi Windows/24.22.3, Linux/24.14.0, dan Linux/24.22.3 secara lokal NOT VERIFIED.
- Bukti saat ini hanya menunjukkan bahwa ketidakcocokan artefak default di run hosted dijelaskan sepenuhnya oleh byte OS. Itu tidak berarti versi Node atau zlib lain tidak akan pernah mengubah payload deflate. Bila itu terjadi, adapter **tidak** menutupinya (A12) dan pin tetap FAIL.
- Kasus negatif yang gagal di run hosted (diduga N09) dan hash varian hosted belum dikonfirmasi dari log lengkap.

## 10. Mode cepat

`--quick` melewati langkah 5 (suite lama mode historis; ± 75 dtk, terutama `test-t4`) dan langkah 10 (jalur negatif). Mode cepat **bukan gerbang**, dan ringkasannya menandai `QUICK MODE`.

## 11. Durasi (lokal, Windows, Node 24.14.0)

Run penuh 2026-12-06 di repo kerja: **175,0 dtk**. Rinciannya:

| Langkah | Durasi |
|---|---|
| Build | 0,1 dtk |
| Bridge | 2,0 dtk |
| Identitas negatif | 20,6 dtk |
| test-dist | 0,5 dtk |
| Historis | 74,7 dtk |
| Dist | 67,4 dtk |
| Regresi | 0,9 dtk |
| Sumber daya | 0,7 dtk |
| Known issue | 0,5 dtk |
| Negatif | 7,2 dtk |

`test-t4` mendominasi kedua mode suite lama (± 48 dtk per mode). Mode `--quick` selesai dalam 93,5 dtk. Rincian per run ada di `alat-uji/mcfitur34/work/verify-all.json`.

### Verifikasi lingkungan bersih

Run dilakukan di `git clone --no-hardlinks` dari repo lokal ke direktori temp, di-checkout ke commit `caee760`, lalu hanya berkas baru MCFITUR-34 yang disalin. Snapshot ini:

- tidak memuat perubahan owner (`CLAUDE.md` versi commit, tanpa dokumen workflow/prompt yang belum di-commit);
- tidak memuat `dist/`;
- tidak memuat `work/` mana pun.

Hasilnya 10/10 PASS dalam 168,9 dtk.

Catatan: snapshot dari `git archive`, yang tidak berupa repo Git, gagal di langkah 2–3, karena verifikasi identitas memakai `git`. Checkout CI adalah repo Git, jadi kondisinya sama dengan clone.

## 12. Risiko dan batasan

- Simulasi frontend bukan trafik browser nyata.
- Controlled concurrency tests reproduce lost updates under deterministic mock conditions. Cloudflare KV's eventual consistency and distributed Worker execution may introduce additional consistency risks. The frequency, timing, and severity of production lost updates remain unverified.
- Total suite campuran tidak mengukur cakupan artefak per cek.
- Asersi khusus-historis akan gagal setelah perubahan sumber yang disengaja, dan harus dimigrasikan lewat review.
- Angka sumber daya bersifat *offline* (data kosong untuk cron), bukan data penagihan.
- S02 (callback OAuth) tetap tidak tercakup. Alasannya sama dengan MCFITUR-33: diblokir oleh pembatasan privasi pada sesi itu.
- CI hosted dan kompatibilitas Linux belum diverifikasi. Run hosted pertama gagal karena byte OS gzip (§9a). Koreksinya baru diverifikasi secara lokal (Windows, dan header Unix tersimulasi).

## 13. Rollback

Semua berkas MCFITUR-34 bersifat aditif:

- `alat-uji/mcfitur34/`
- `scripts/verify-all.mjs`
- `.github/workflows/regression.yml`
- dokumen ini

Untuk rollback, hapus berkas-berkas tersebut atau revert commit checkpoint. Aplikasi, artefak, dan suite lama tidak berubah.
