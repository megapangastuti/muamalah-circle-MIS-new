# Engineering Gate — transisi sumber kebenaran (G1–G5)

Prompt asal: `docs/prompts/ENGINEERING-GATE-SOURCE-OF-TRUTH.md` (G1–G4) dan `docs/prompts/ENGINEERING-GATE-G5-ACTIVATION.md` (G5).

**Status:**
- G1–G4 di-merge ke `development` (`847ff5b`) dan `main` (`906c2a9`) bersama koreksi A9 (`027ea48`). CI hosted SUCCESS (§1).
- **G5 (aktivasi) diotorisasi pemilik dan diimplementasikan (7 Des 2026)** di branch `refactor/source-of-truth-activation`. Statusnya *Ready for Review*: belum di-commit, belum ada run CI hosted, belum diintegrasikan.

Sesudah G5 (`scripts/source-policy.mjs`: `SOURCE_OF_TRUTH.active = true`):
- `src/legacy/` menjadi **sumber pengembangan otoritatif**.
- `worker-v2-MCFITUR-31.js` tetap menjadi **baseline historis immutable**, dikunci oleh Track H.
- P1 dicatat **NOT APPLICABLE** (bukan PASS). Gerbang wajib: 13 PASS + 1 NOT APPLICABLE. *(Sejak MCFITUR-35A Phase 3: 14 PASS (H1–H4, A1–A10) + P1 NOT APPLICABLE; A10 = integritas notifikasi MCFITUR-35A. Lihat `docs/MCFITUR-35A-NOTIFICATION-INTEGRITY.md`. Sejak MCFITUR-36-P0A: 15 PASS (H1–H4, A1–A11) + P1 NOT APPLICABLE; A11 = integritas konfigurasi runtime `MC_ALERT_EMAILS`. Lihat `docs/MCFITUR-36-P0A-RUNTIME-CONFIG.md`.)*
- `scripts/release.mjs` boleh membuat snapshot, tetapi hanya dengan bukti verifikasi pasca-aktivasi yang lengkap dan sukses.

Usulan MCFITUR-35B (DEFERRED — PENDING OWNER APPROVAL) dan MCFITUR-37 tidak disentuh. MCFITUR-35A belum dimulai.

## 1. Bukti prasyarat yang diterima

Run GitHub Actions workflow `regression` (job `verify-all (generated artifact)`, `ubuntu-latest`, perintah wajib `node scripts/verify-all.mjs` mode penuh):

| Run | Commit | Isi | Hasil |
|---|---|---|---|
| 47708574921 | `020b754` | koreksi kompatibilitas gzip | SUCCESS |
| 47708767387 | `0fe6f3a` | integrasi `development` (push) | SUCCESS |
| 47708772642 | `0fe6f3a` | PR `development` → `main` | SUCCESS |

Status `main` dan batasan bukti:
- Commit integrasi `main` (`364c04a`) punya tree yang sama dengan `0fe6f3a` (`ccf4e347…`).
- `main` tidak punya run terpisah, karena workflow tidak dipicu oleh push ke `main`.
- Baris log per langkah **tidak** diperiksa langsung. Unduhan log butuh hak admin, dan token tidak diminta.
- Karena itu, empat hal berikut tetap belum terverifikasi: versi Node.js dan zlib persis di runner, detail kegagalan N09 yang asli, dan entri log normalisasi gzip.
- Ini batasan yang terdokumentasi, bukan penghambat.

**Bukti CI hosted untuk Engineering Gate G1–G4 (diperiksa 7 Des 2026 lewat API publik GitHub, tanpa token):**

| Run | Event | Commit | Hasil |
|---|---|---|---|
| 47721144198 | PR `refactor/source-of-truth-transition` | `8c1b03f` | FAILURE (A9 43/1, T2.1; dikoreksi di `027ea48`, lihat §4) |
| 47727745802, 47728711054 | PR `refactor/source-of-truth-transition` | `027ea48` | SUCCESS |
| 47729132665 | push `development` | `847ff5b` | SUCCESS |
| 47729180341 | PR `development` → `main` | `847ff5b` | SUCCESS |

- **Terverifikasi langsung:** kesimpulan workflow dan job `verify-all (generated artifact)` = SUCCESS, untuk commit di atas.
- **Disimpulkan, bukan dibaca dari log:** jumlah per langkah (14/14, H3 666/0/23, A4 567/0/20 dengan ekuivalen 8/8, A9 44/44, jaringan tak terduga 0). Kesimpulan ini berasal dari syarat exit runner: `verify-all.mjs` di `847ff5b` keluar non-zero bila satu saja jumlah berbeda dari `EXPECT`, ada akses jaringan tak terduga, atau ada langkah FAIL/NOT RUN. Log per langkah **tidak** diperiksa, karena unduhan log menghasilkan HTTP 403 tanpa autentikasi.
- `main` (`906c2a9`) tidak punya run sendiri. Tree-nya identik dengan `847ff5b` (`git diff` kosong).

Penyimpangan proses: PR #7 di-merge saat run hosted pertama gagal (run 47701953178, 47701966058 dan 47702036991 untuk `8d6ec0a`/`d65ab3a`). Pemilik sudah me-review dan mengakuinya. Riwayat Git tidak diubah. Proteksi branch adalah keputusan terpisah pemilik.

## 2. Tiga identitas yang dipisahkan

| Identitas | Isi | Lokasi | Aturan |
|---|---|---|---|
| **A. Baseline historis MCFITUR-31** (immutable) | commit `3e86fa3`, `worker-v2-MCFITUR-31.js`, blob `32db6869…`, sha256 `6ef74713…`, 1.362.976 byte, pin varian T5 `52c357dc…` / T2b `b68a05af…`, tree fragmen tersemat `d8b5970:src/legacy` = `0b89b546…` | `BASELINE` (`scripts/extract-artifact.mjs`), `HISTORICAL_SOURCE` (`scripts/source-policy.mjs`), bagian `baseline` di `src/legacy/manifest.json` | Tidak pernah ditimpa. Track H memeriksa bahwa bagian `baseline` di working tree sama dengan versi di commit tersemat. |
| **B. Artefak pengembangan aktif** | sha256/ukuran `dist/worker.js`, digest manifest, digest fragmen berurutan, lineage, run id, hasil verifikasi, commit dan status working tree | `dist/worker.js` + `dist/worker.js.provenance.json` (keduanya di-*generate* dan di-ignore Git), `alat-uji/mcfitur34/work/verify-all.json` | Dihasilkan ulang setiap build. Tidak di-commit dan tidak diedit tangan. |
| **C. Snapshot rilis yang disetujui** (immutable) | ID rilis, commit sumber, sha256, ukuran, bukti verifikasi, catatan deploy dan rollback | `worker-v2-MCFITUR-<n>.js` (hanya dibuat oleh `scripts/release.mjs`) + `docs/RELEASE_NOTES_MCFITUR<n>.md` | Tidak pernah ditimpa. Snapshot rilis terakhir yang disetujui menjadi referensi ekuivalen Track A (`activeReference`). |

Tidak ada berkas metadata baru di repositori. Catatan provenance hanya ada di `dist/` (di-ignore). Catatan rilis masuk ke catatan rilis yang memang sudah menjadi pola proyek.

## 3. Kebijakan kepemilikan sumber

| Hal | Sebelum G5 | Sesudah G5 (aktif sejak implementasi G5) |
|---|---|---|
| Sumber otoritatif | `worker-v2-MCFITUR-31.js` | `src/legacy/` (36 fragmen berurutan + bagian `build` manifest) |
| Baseline historis | Git: `3e86fa3` (artefak), `d8b5970:src/legacy` (fragmen), bagian `baseline` manifest | sama, tetap beku |
| Kepemilikan manifest | `build`: daftar fragmen aktif. `baseline`: metadata historis, tidak boleh diedit | `build`: boleh diedit lewat PR yang di-review. `baseline`: tetap beku |
| Artefak hasil build | `dist/worker.js`, hasil `scripts/build.mjs`, harus sama dengan MCFITUR-31 (P1) | `dist/worker.js` boleh berbeda hash, asalkan Track A lulus |
| Artefak historis | `worker-v2-MCFITUR-*.js`, `worker-rapi-sebelum-*` tidak pernah diubah. `build.mjs` menolak nama tersebut | sama. Snapshot baru hanya lewat `release.mjs` |
| Aturan edit sumber | Fragmen tidak diubah | Fragmen diedit lewat branch dan PR ke `development`. Fragmen tetap satu scope modul dan bukan modul ES terpisah |
| Batasan artefak generated | Tidak diedit tangan. `build.mjs` tidak pernah menulis ke `src/` | sama |
| Build dan verifikasi | `node scripts/build.mjs`, `node scripts/verify-all.mjs` | sama |
| Kandidat rilis | Tidak ada. `release.mjs` menolak (pra-aktivasi) | `node scripts/release.mjs --id <n> --check`, lalu `--id <n>` |
| Dokumentasi | Dokumen ini, README §7, `docs/RELEASE_CHECKLIST.md` §H | + catatan rilis per snapshot |

Gate ini tidak menulis ulang arsitektur modular. Tidak ada dependensi atau framework baru.

## 4. Arsitektur verifikasi

Ada satu workflow wajib dengan satu job. Isinya `node scripts/verify-all.mjs --track all`: satu run id, build satu kali, dan exit non-zero jika ada satu saja kegagalan.

| Perintah | Isi |
|---|---|
| `node scripts/verify-all.mjs` (= `--track all`) | H1–H4 + A1–A9 + P1 (gerbang wajib, dipakai CI). Sebelum G5: 14 PASS. Sesudah G5: 13 PASS + P1 NOT APPLICABLE; sejak MCFITUR-35A: 14 PASS (A1–A10) + P1 NOT APPLICABLE; sejak MCFITUR-36-P0A: 15 PASS (A1–A11) + P1 NOT APPLICABLE |
| `node scripts/verify-all.mjs --track historical` | Track H saja |
| `node scripts/verify-all.mjs --track active` | Track A saja |
| `node scripts/verify-all.mjs --quick` | putaran pengembang, **bukan** gerbang, dan ditolak oleh `release.mjs` |

**Track H: verifikasi baseline historis.** Track ini tidak membaca `dist/` maupun fragmen di working tree.

| Langkah | Isi | Jumlah |
|---|---|---|
| H1 | `verify-artifact.mjs --track historical`. Isinya: baseline tetap (commit dan blob tetap), fragmen diekspor dari tree Git tersemat `d8b5970:src/legacy` ke folder temp, bagian `baseline` manifest dicek immutable, rekonstruksi 3× dengan `build.mjs` (harus sama dengan `6ef74713…` byte per byte, provenance valid), lalu hash bridge `build.js` historis dengan adapter gzip | 17 cek |
| H2 | `identity-build.test.mjs`: fixture berasal dari tree tersemat, bukan dari `src/legacy/` aktif | 27/27 |
| H3 | `run-legacy.mjs --mode historical`: 7 suite MCFITUR-31 yang tidak diubah | 666/0/23 |
| H4 | `test-negative.mjs --only adapter`: adapter gzip | 13/13 |

**Track A: verifikasi pengembangan aktif.** Tidak ada syarat hash MCFITUR-31. Identitas artefak dicatat sekali di A1, lalu dicek ulang sebelum dan sesudah setiap langkah, termasuk sha artefak yang dilaporkan oleh berkas hasil.

| Langkah | Isi | Jumlah |
|---|---|---|
| A1 | `build.mjs`: membuat `dist/worker.js` dan catatan provenance, lalu mencatat sha256 dan ukuran | 1 |
| A2 | `verify-artifact.mjs --track active`. Isinya: LF/BOM/UTF-8/newline akhir, `node --check`, ekspor tepat `default` + `runReminders`, 0 akses jaringan saat load, aset `Jn`/`zn`/`Fn`/`Hn`/`gi`, struktur fragmen, provenance tervalidasi terhadap byte dan `src/legacy/` saat ini, 3 build deterministik, kesegaran, dan provenance hasil rebuild identik | 22 |
| A3 | `test-dist.mjs`: smoke test artefak eksak | 31/0/0 |
| A4 | `run-legacy.mjs --mode dist`: 587 cek dijalankan, yaitu 567 lulus (+ divergensi yang dideklarasikan, saat ini 0), 0 gagal, 20 dilewati. Ditambah ekuivalen Track A 8/8 | 567/0/20 |
| A5 | `test-regression.mjs`: fungsional dan otorisasi, 0 akses jaringan tak terduga | 33 skenario / 119 cek |
| A6 | `test-resources.mjs` | 101 asersi |
| A7 | `test-known-issues.mjs` | 10/10 REPRODUCED |
| A8 | `test-negative.mjs --only original` | 30/30 |
| A9 | `scripts/tests/transition.test.mjs` | 47/47 (44 sebelum G5) |

**P1: kebijakan rilis pra-aktivasi** (hanya di `--track all`). Isinya `verify-artifact.mjs --bridge`, yaitu mode identitas MCFITUR-32 yang tidak berubah (34 cek). Selama `SOURCE_OF_TRUTH.active = false`, artefak aktif harus tetap sama dengan kanonik. Jadi CI menolak setiap perubahan sumber sampai G5.

**Sesudah G5**, P1 tidak dijalankan. P1 dicatat sebagai `NOT APPLICABLE` beserta alasannya, di output dan di `verify-all.json`, dan **tidak pernah dihitung PASS**. Ringkasan: `13 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE`. Identitas kanonik MCFITUR-31 tetap ditegakkan oleh Track H (H1 rekonstruksi 3× dari tree tersemat, H2, H3).

**Satu aturan bersama:** `evaluateGateSteps()` di `scripts/source-policy.mjs` dipakai oleh `verify-all.mjs` (hasil `ok`, exit code, `policyErrors` di JSON) dan oleh `release.mjs` (kelayakan rilis). Aturannya:
- H1–H4 dan A1–A9 wajib PASS tepat satu kali (sejak MCFITUR-35A: A1–A10; sejak MCFITUR-36-P0A: A1–A11; selalu sesuai `MANDATORY_STEPS`);
- P1 = PASS sebelum aktivasi, NOT APPLICABLE sesudahnya;
- NOT APPLICABLE tidak boleh untuk langkah lain;
- ID ganda, ID tak dikenal, status tidak sah, dan langkah FAIL/NOT RUN ditolak.

Akuntansi jumlah lama tetap terjaga:
- Bridge 34 cek kini menjadi P1 (identik).
- Identitas negatif 27, test-dist 31, regresi 119, sumber daya 101, known issue 10, negatif asli 30, dan adapter 13 dilaporkan dengan jumlah yang sama.
- Cek Track H (17) dan Track A (22) adalah susunan ulang cek MCFITUR-32 yang sudah ada, ditambah cek baru: pohon tersemat, imutabilitas metadata, rekonstruksi, dan provenance. Keduanya dilaporkan terpisah dan tidak dijumlahkan dengan 34.

**Isolasi adapter gzip:**
- H1 dan P1 memuat adapter lewat `NODE_OPTIONS`. H3, H4, A4 dan A8 memuatnya secara eksplisit, hanya untuk proses yang menjalankan `build.js` historis.
- Proses verifikasi aktif (A1, A2, A3, A5, A6, A7, A9) **tidak pernah memuat adapter secara global**. `verify-all` gagal jika langkah aktif berjalan dengan adapter di `NODE_OPTIONS`. `transition.test.mjs` juga menolak berjalan dalam keadaan itu.
- Tes transisi boleh memanggil **subprocess historis yang diidentifikasi eksplisit** dengan adapter. Saat ini ada tiga:
  - T2.1 dan T2.2: menjalankan Track H di fixture, dan bridge-nya memanggil `build.js` historis;
  - T5.3: eksperimen isolasi.

  Masing-masing mendapat `NODE_OPTIONS`, `MC34_GZIP_LOG` (log temp tersendiri), `MC34_GZIP_CONTEXT` dan `MC34_RUN_ID` yang hanya berlaku untuk subprocess itu. Lingkungan proses induk tidak diubah.
- Subprocess historis wajib memvalidasi provenance normalisasinya, sama seperti H1:
  - adapter terpasang;
  - tepat satu kompresi `Fn` historis dari `build.js` yang dipin;
  - run id milik run tersebut;
  - byte OS keluaran = 10. Di Windows tercatat 10 → 10, di Linux 3 → 10.

  Provenance yang hilang, berasal dari run lain, atau tidak sah membuat tes gagal (T5.3).
- **Pembuatan artefak aktif tidak bergantung pada normalisasi gzip historis.** `scripts/build.mjs` tidak melakukan kompresi gzip. Adapter hanya menormalkan kompresi `Fn` dari `writeBlob` di `build.js` yang sha-nya dipin. T5.3 membuktikan build aktif tidak tersentuh walaupun adapter dimuat. T2.1 membuktikan sumber fixture dan artefak aktif tidak berubah oleh run historis.
- **Riwayat:** run hosted pertama Engineering Gate gagal di A9 dengan 43/1. Penyebabnya, T2.1 menjalankan Track H tanpa adapter. Di Linux, bridge lalu menghasilkan `6879bd61…`. Kegagalan ini direproduksi lokal dengan simulasi header gzip Linux, lalu dikoreksi dengan mekanisme di atas.

## 5. Provenance artefak

- `scripts/build.mjs` menulis `dist/worker.js.provenance.json` yang deterministik (tanpa waktu, host, atau path). Isinya `format`, `builder`, `artifact {bytes, sha256}`, `source {manifestSha256, fragments, fragmentsDigest}`, dan `lineage {base: MCFITUR-31, stage: T2c, source}`.
- Catatan lama dihapus **sebelum** artefak diganti, jadi build yang gagal tidak pernah meninggalkan catatan yang menggambarkan byte lain.
- `verify-artifact.mjs --track active` memvalidasi catatan terhadap byte artefak, manifest, dan fragmen saat ini. Rebuild juga harus menghasilkan catatan yang identik.
- `dist-provider.mjs` tidak lagi memakai teks header ("Release Candidate …") untuk menentukan stage. Stage hanya diberikan jika catatan provenance valid untuk byte yang disalin. Jika tidak, stage = `null` dan tidak pernah dikarang.
- N10 dan N11 tetap menolak provenance yang tidak valid:
  - N10: artefak sintetis tanpa catatan → `null`.
  - N11: header asing dengan catatan milik byte lain → `null` dengan alasan "stale or substituted".
- Validasi stage historis tetap berjalan di Track H (`build.js` STAGE).
- Identitas spesifik run (run id, sha, commit, status working tree) dicatat di `verify-all.json`.

## 6. Pemetaan cakupan asersi historis

**Registri:** `alat-uji/mcfitur34/historical-only.json`.
- HC01–HC20 = 32 cek dari registri MCFITUR-34 asli, terdiri dari 25 `pinned-historical-comparison`, 2 `historical-variant-pin`, dan 5 `trivial-in-dist-mode`.
- HC21–HC23 = 3 cek perbandingan lintas-build yang ditemukan lewat eksperimen perubahan sumber terisolasi. Ketiganya belum pernah terdaftar.
- HC24 (MCFITUR-35A) = cek hitungan `setTimeout`/raw `MC_KV.get` T2c terhadap T2b, didaftarkan saat perubahan MCFITUR-35A yang disetujui menambah satu raw read. HC21, HC23, HC24 kini dideklarasikan sebagai divergence dengan approval `MCFITUR-35A-PHASE-3-OWNER-APPROVAL` (ekuivalen AE-PRESENCE-FLAG, AE-CRITICAL-READS, AE-NOTIF-READS).

**Aturan eksekusi:**
- Setiap cek terdaftar dijalankan di Track H terhadap fixture historis (H3, terhitung dalam 666) dan di Track A terhadap artefak aktif (A4, terhitung dalam 567).
- Selama artefak kanonik, semua cek wajib lulus di kedua mode (diverifikasi: 666/0/23 dan 567/0/20).
- Ekuivalen Track A (8 cek, `active-equivalents.mjs`) dilaporkan terpisah dan **tidak** ditambahkan ke 567, sehingga tidak ada hitung ganda.

| ID | Suite | Asersi | Cek | Kelas | Target (historis / dist) | Alasan historis | Track H | Ekuivalen Track A | Cakupan |
|---|---|---|---|---|---|---|---|---|---|
| HC01 | test | blob Jn/zn/Hn byte-identik MCFITUR-30 | 3 | pinned | build bawaan vs v30 / dist vs v30 | identitas aset terhadap v30 | H3 | AE-ASSET-Jn/zn/Hn | terjaga |
| HC02 | test | Fn = v30 + patch T3, T4, T5 | 1 | pinned | rantai patch | rantai patch historis | H3 | AE-ASSET-Fn + AE-CLIENT-PATCHES | terjaga |
| HC03 | test | build kumulatif (stage T2c) | 1 | pinned | `B.STAGE` + penanda | stage dari konstanta `build.js` | H3 | AE-LINEAGE | terjaga |
| HC04 | test | HTML `/s/` = v30 kecuali guard | 1 | pinned | respons vs v30 | HTML terhadap v30 | H3 | cek dist "T3: the /s/ form disables its button while sending" (wajib lulus di run yang sama) | terjaga |
| HC05 | test | T1 build deterministik | 1 | trivial | 2 build / 2 salinan | trivial di dist | H3 | A2: 3 build terpisah + kesegaran | terjaga, tidak pernah boleh divergen |
| HC06 | test-t3 | blob Jn/zn/Hn = v30 | 3 | pinned | seperti HC01 | seperti HC01 | H3 | AE-ASSET-* | terjaga |
| HC07 | test-t3 | Fn = v30 + patch T3 | 1 | pinned | rantai patch | historis | H3 | AE-ASSET-Fn + AE-CLIENT-PATCHES | terjaga |
| HC08 | test-t3 | build deterministik | 1 | trivial | | trivial | H3 | A2 | terjaga |
| HC09 | test-t4 | blob Jn/zn/Hn = v30 | 3 | pinned | | | H3 | AE-ASSET-* | terjaga |
| HC10 | test-t4 | Fn = v30 + patch T3 | 1 | pinned | | | H3 | AE-ASSET-Fn + AE-CLIENT-PATCHES | terjaga |
| HC11 | test-t4 | stage build aktif T2c | 1 | pinned | `B.STAGE` | tautologis di dist | H3 | AE-LINEAGE | terjaga |
| HC12 | test-t4 | 26. build deterministik | 1 | trivial | | trivial | H3 | A2 | terjaga |
| HC13 | test-t5 | blob Jn/zn/Hn = v30 | 3 | pinned | | | H3 | AE-ASSET-* | terjaga |
| HC14 | test-t5 | app.js = v30 + T3 + T4 + T5 | 1 | pinned | | | H3 | AE-ASSET-Fn + AE-CLIENT-PATCHES | terjaga |
| HC15 | test-t5 | stage T2c | 1 | pinned | | tautologis | H3 | AE-LINEAGE | terjaga |
| HC16 | test-t5 | 42. build deterministik | 1 | trivial | | trivial | H3 | A2 | terjaga |
| HC17 | test-t2c | blob Fn/Jn/zn/Hn = T5 dan T2b | 4 | pinned | dist vs varian historis | perbandingan varian | H3 | AE-ASSET-* | terjaga |
| HC18 | test-t2c | 39. app.js lifecycle T5 (`ok(true)`) | 1 | pinned | dokumentasi | tautologis | H3 | suite `test-t5` dist harus lulus seluruhnya | terjaga |
| HC19 | test-t2c | pin varian `noT2b`/`noT2c` | 2 | variant-pin | build historis di kedua mode | pin varian | H3 (dan A4) | tidak perlu, selalu wajib lulus | terjaga, tidak pernah boleh divergen |
| HC20 | test-t2c | 44. T2c build deterministik | 1 | trivial | | trivial. Juga mengecek `stage`, kini dari provenance | H3 | A2 + AE-LINEAGE | terjaga |
| HC21 | test-t4 | dua build hanya beda baris flag | 1 | pinned (baru) | dist vs presence-ON historis | perbandingan lintas-build | H3 | AE-PRESENCE-FLAG | terjaga |
| HC22 | test-t4 | app.js identik di kedua posisi flag | 1 | pinned (baru) | Fn dist vs Fn presence-ON | lintas-build | H3 | AE-PRESENCE-FLAG + AE-ASSET-Fn | terjaga |
| HC23 | test-t2c | diff T2b → T2c hanya call-site yang diaudit | 1 | pinned (baru) | dist vs T2b historis | audit patch historis | H3 | AE-CRITICAL-READS | terjaga |

Jumlah: 35 cek dalam 23 pola. Komposisinya 28 pinned (25 asli + 3 baru), 2 variant-pin, dan 5 trivial. Tidak ada cek yang di-skip atau dikonversi.

**Bukti empiris** (clone dan fixture temp, sudah dihapus):

| Perubahan | Cek dist yang gagal |
|---|---|
| Komentar server baru | HC21 |
| Baris server diedit | HC21 + HC23 |
| Header diedit | HC21 + HC20 (sebelum stage berbasis provenance; sesudahnya HC20 tidak lagi bergantung pada header) |
| Perubahan pada Fn | HC02/07/10/14, HC17 (Fn), HC21, HC22, HC23 |
| Perubahan pada Jn/zn/Hn | blob yang bersangkutan di HC01/06/09/13/17, HC21, HC23 |

Cek diferensial perilaku terhadap v30 (misalnya jumlah operasi KV, 403 yang sama, badge) **tidak** terdaftar. Cek ini tidak gagal pada perubahan yang tidak berbahaya, jadi tetap menjadi sinyal regresi wajib.

**Divergensi yang dideklarasikan.** Cek `pinned` boleh gagal di A4 hanya jika lima syarat ini terpenuhi:
1. artefak tidak kanonik;
2. cek tersebut terdaftar sebagai `pinned`;
3. ada di `declaredDivergences`, dengan `reason` dan `approval` (referensi tiket/PR, tanpa data pribadi);
4. suite yang sama dijalankan ulang dalam mode historis pada run itu dan lulus lengkap;
5. ekuivalennya lulus.

Cek seperti itu dilaporkan sebagai `DECLARED DIVERGENCE`, **tidak pernah** sebagai lulus (contohnya `79 passed + 1 DECLARED DIVERGENCE`). Variant-pin, trivial, dan cek yang tidak terdaftar tidak pernah boleh divergen. Saat ini `declaredDivergences` kosong.

**Pengaman divergensi.** Semuanya ditegakkan di kode (`active-equivalents.mjs`, `run-legacy.mjs`) dan diuji:

| Pengaman | Penegakan | Tes |
|---|---|---|
| Divergensi tidak pernah dihitung lulus | `accounting {passed, declaredDivergences, failed}` dipisah; total = lulus + divergensi | T3.2 |
| Divergensi tak terduga gagal | cek gagal yang tidak terdaftar atau tidak dideklarasikan → FAIL "REVIEW REQUIRED" | T3.1, T3.3, T3.4 |
| Persetujuan tidak pernah disimpulkan dari perubahan hash | hanya deklarasi eksplisit di registri yang di-review; `reviewedAssets` hanya dipakai dari deklarasi yang valid dan disetujui | T3.5, T3.14 |
| Bukti historis berasal dari run yang sama | suite dijalankan ulang dalam mode historis di proses `run-legacy` yang sama; hasil run lain tidak pernah dipakai | T3.2, T3.3 |
| Ekuivalen Track A wajib lulus | semua ekuivalen asersi wajib lulus; 8/8 ekuivalen juga wajib di setiap run dist (sejak MCFITUR-35A: 9/9, + AE-NOTIF-READS, negatif T3.16) | T3.3, T3.5–T3.8 |
| Deklarasi hilang, tidak valid, atau tidak disetujui gagal | bentuk dan field divalidasi: suite dan pola terdaftar tepat, kelas `pinned`, `reason`/`approval` tidak kosong, `approval` tanpa data kontak, digest sha256, tanpa duplikat. Deklarasi yang tidak valid membuat run FAIL di kedua mode dan tidak pernah dipakai. Deklarasi valid yang tidak terpakai (asersinya tidak divergen, misalnya artefak kanonik) → FAIL "stale declaration" | T3.3, T3.14, T3.15 |

**Batasan HC23 (eksplisit).** Ekuivalen AE-CRITICAL-READS **bukan** reproduksi penuh asersi historis "diff T2b → T2c: only the audited read call-sites". Ekuivalen itu hanya menjamin bahwa perilaku baca strict untuk kunci kritis tetap terjaga, yaitu jumlah baca kritis non-strict tidak melebihi referensi. Ekuivalen itu **tidak** membuktikan:
- bahwa perbedaan terhadap T2b hanya pada call-site yang diaudit;
- bahwa tidak ada perubahan lain di sekitarnya.

Asersi historis lengkap tetap wajib di Track H. Kesetaraan penuh **tidak** diklaim.

**Ekuivalen Track A** membandingkan artefak aktif dengan `activeReference` (snapshot rilis terakhir yang disetujui, sha dipin):

| ID | Isi |
|---|---|
| AE-ASSET-Jn/zn/Fn/Hn | aset terdekompresi sama dengan referensi, atau sama dengan digest yang di-review di deklarasi (`reviewedAssets`) |
| AE-CLIENT-PATCHES | tidak ada hasil patch klien T3/T4/T5 yang dibatalkan |
| AE-LINEAGE | provenance valid |
| AE-PRESENCE-FLAG | saklar presence tetap satu baris server dalam posisi OFF |
| AE-CRITICAL-READS | tidak ada baca kunci kritis yang kembali ke `M()` non-strict |

## 7. Kebijakan evolusi regresi

- **Fungsional:** perilaku yang ada dipertahankan kecuali perubahannya disetujui spesifik. Asersi tidak boleh dilemahkan.
- **Known issue** (tiket yang disetujui memperbaiki KI-xx):
  1. tunjukkan kegagalan lama pada baseline historis (Track H / `known-issues.json` saat ini);
  2. tunjukkan perilaku yang sudah benar pada artefak baru;
  3. tambahkan tes kebenaran eksplisit di `test-regression.mjs`;
  4. perbarui registri hanya dengan justifikasi dan bukti historis tetap disimpan.

  `BEHAVIOR CHANGED — REVIEW REQUIRED` tidak pernah dihitung PASS (A7, N27, T3.13).
- **Sumber daya:** budget dan kontrak exact dipertahankan. Optimasi yang disetujui harus menyertakan:
  - pengukuran sebelum dan sesudah;
  - daftar asersi yang terdampak;
  - penjelasan perubahan yang diharapkan;
  - update `resource-baseline.json` yang di-review.

  Pengukuran MCFITUR-33 tetap disimpan. Baseline tidak pernah diperbarui otomatis.
- **Kompatibilitas historis:** suite MCFITUR-31 dan varian tidak diubah. Satu-satunya adapter transisional adalah `dist-provider.mjs`, yang sudah terdokumentasi. Artefak historis tidak pernah disubstitusi secara diam-diam untuk artefak aktif (N05–N15).
- **Perubahan frontend yang disetujui:** tambahkan deklarasi untuk pola `pinned` yang divergen, dengan `reviewedAssets` berisi sha256 aset terdekompresi yang sudah di-review.

## 8. Rilis dan rollback

Prosedur rilis berbasis sumber ada di `docs/RELEASE_CHECKLIST.md` §H. Prosedur itu berlaku sesudah G5.

Utilitas yang dipakai adalah `scripts/release.mjs`:
- Utilitas ini tidak pernah melakukan deploy.
- Kelayakan rilis dikaitkan dengan bukti `verify-all.json`:
  - `--track all` mode penuh;
  - kebijakan di bukti (`sourceOfTruth.active`) sama dengan kebijakan sekarang;
  - catatan langkah memenuhi `evaluateGateSteps()` (sesudah G5: 13 PASS + P1 NOT APPLICABLE);
  - working tree bersih di HEAD yang sama;
  - sha dan ukuran artefak, catatan provenance, dan identitas sumber cocok.
- Utilitas menolak:
  - bukti yang bukan objek JSON, atau yang `steps`/`isolationErrors`-nya hilang atau salah tipe;
  - bukti dengan kebijakan yang berbeda, atau dengan catatan langkah yang melanggar aturan bersama;
  - bukti yang basi (commit berbeda atau `src/` berubah);
  - substitusi artefak;
  - working tree kotor;
  - verifikasi yang tidak lengkap atau gagal;
  - ID tidak valid atau tidak aman;
  - ID yang tidak lebih baru dari snapshot terakhir;
  - penimpaan snapshot.
- Snapshot ditulis lewat berkas temp, diverifikasi byte per byte, lalu di-*link* tanpa menimpa dan diverifikasi ulang.
- Sebelum G5, utilitas menolak membuat snapshot apa pun.
- Tiga hal selalu dibedakan: artefak generated terbaru (`dist/worker.js`), snapshot rilis immutable terbaru (`worker-v2-MCFITUR-<n>.js`), dan versi yang benar-benar ter-deploy di Cloudflare (ID versi yang dicatat pemilik sesudah deploy yang disetujui). Snapshot tidak pernah otomatis dianggap ter-deploy.

Deploy tetap manual (tempel di Cloudflare). Rollback memakai `worker-v2-MCFITUR-<n-1>.js` atau *Deployments → Rollback*.

## 9. Tes transisi (A9, `scripts/tests/transition.test.mjs`, 47 cek sejak G5, fixture temp)

Fixture yang perilakunya bergantung pada kebijakan mengatur kebijakannya sendiri secara eksplisit (`setFixturePolicy`: tepat satu baris `active:` sebelum dan sesudah penggantian, bisa ke dua arah). Dengan begitu tes tetap berlaku sebelum maupun sesudah aktivasi berkas kebijakan yang asli. G5 menambah 3 cek (T4.13, T4.14, T5.4). 44 cek lama tetap ada, dengan asersi yang sama.

| Kelompok | Cakupan |
|---|---|
| T1 (9) | sumber tak berubah → kanonik dan provenance valid; perubahan tidak berbahaya → hash baru, lulus Track A, tetap ditolak P1; artefak basi, provenance hilang atau dipalsukan, artefak disubstitusi → semua ditolak |
| T2 (4) | Track H lulus pada fixture yang sumber aktifnya diubah, dengan identitas kanonik dan provenance gzip historis valid; metadata baseline yang diedit → Track H gagal tepat dengan dua kegagalan imutabilitas, tanpa kegagalan lain; nama snapshot dan `--out` ke `src/` ditolak |
| T3 (15) | HC21 tanpa deklarasi → FAIL; dengan deklarasi → diverifikasi ulang secara historis (80/0/2) lalu diterima sebagai `79 + 1 DECLARED`; aturan klasifikasi; validasi deklarasi (11 bentuk tidak valid ditolak) dan deklarasi tidak disetujui atau basi → run FAIL; 8 ekuivalen mendeteksi perubahan Fn tanpa review, patch klien yang dibatalkan, saklar presence, baca kritis non-strict, dan provenance hilang; regresi fungsional (presence ON), otorisasi (cek keanggotaan proyek dihapus → `AUTHZ-matrix` FAIL) dan sumber daya (kontrak `poll-ping`) dari perubahan **sumber** gagal; perubahan known issue butuh review |
| T4 (14) | kelayakan `release.mjs` di repositori fixture: layak, snapshot byte-identik + catatan, tidak ada penimpaan, ID tidak valid, bukti basi, tree kotor, substitusi, bukti tidak lengkap atau gagal, provenance diganti, bukti hilang, dan penolakan pra-aktivasi (T4.12, fixture dinonaktifkan secara eksplisit). **T4.13** (19 kasus): P1 = PASS/hilang/FAIL sesudah aktivasi; P1 = NOT APPLICABLE sebelum aktivasi; bukti kebijakan tidak konsisten, hilang, atau salah tipe; bukti `null`, array, atau primitif; `isolationErrors` hilang atau salah tipe; `steps` hilang atau salah tipe; entri langkah `null`/primitif. **T4.14** (7 kasus): langkah wajib lain NOT APPLICABLE, langkah hilang, ID ganda, ID tak dikenal, status tidak sah, langkah NOT RUN. Setiap kasus harus berupa penolakan terkendali (exit 1, tidak ada yang ditulis, tanpa exception), dan bukti valid pada fixture yang sama tetap layak |
| T5 (4) | track tidak dikenal → exit 2; build gagal → langkah lain NOT RUN → exit 1; isolasi adapter. **T5.4:** `verify-all --track all` di fixture aktif mencatat P1 NOT APPLICABLE beserta alasan (output dan JSON sama), tidak pernah PASS, dihitung terpisah, dan kegagalan tetap exit non-zero; di fixture non-aktif P1 adalah langkah biasa, tidak pernah NOT APPLICABLE |
| Penutup (1) | `src/legacy/`, `dist/`, artefak historis, dan registri yang asli tidak berubah |

## 10. Batasan

- Run hosted Engineering Gate pertama gagal di A9 (43/1, T2.1, lihat §4) dan sudah dikoreksi. Koreksi itu lulus di CI hosted Linux (run 47727745802, 47728711054, 47729132665, 47729180341; kesimpulan job terverifikasi langsung, jumlah per langkah disimpulkan dari syarat exit, lihat §1).
- **Sesudah G5, P1 tidak lagi memblokir perubahan sumber di CI.** Perlindungan bergantung pada Track A, review deklarasi divergensi, dan review PR. Branch protection (CI `regression` wajib lulus sebelum merge) belum dikonfigurasi; itu task terpisah yang butuh persetujuan pemilik.
- `activeReference` (`historical-only.json`) tetap `worker-v2-MCFITUR-31.js` sampai ada snapshot rilis baru. Pembaruannya sesudah rilis pertama berbasis sumber adalah perubahan terpisah yang harus di-review; `release.mjs` tidak mengubahnya.
- Kesetaraan repositori dengan produksi tidak terverifikasi, karena ID versi Cloudflare untuk MCFITUR-31 tidak tercatat.
- Ekuivalen Track A untuk HC23 (audit diff T2b→T2c) hanya menjaga bahwa baca kritis tidak kembali ke non-strict. Ekuivalen itu tidak mereproduksi asersi audited-diff lengkap, dan kesetaraan penuh tidak diklaim. Audit lengkap diff historis tetap hanya ada di Track H (§6).
- Inventaris cek lintas-build berasal dari eksperimen mutasi: server, header, keempat aset gzip. Mutasi yang belum dicoba bisa saja mengungkap cek lintas-build lain. Cek seperti itu akan GAGAL (tidak terdaftar) dan harus didaftarkan lewat review, tidak pernah lolos diam-diam.
- Penanda header artefak ("MCFITUR-31 — Release Candidate … not production-ready") adalah konten aplikasi dan tidak akurat lagi sejak MCFITUR-31 dideploy. Perubahannya adalah perubahan sumber (sesudah G5).
- Hosted Linux menghasilkan output `build.js` `6879bd61…` tanpa adapter. Track H bergantung pada adapter yang sudah terverifikasi (A01–A13 dan run hosted MCFITUR-34).

## 11. Checklist aktivasi G5

1. ✅ Checkpoint Engineering Gate di-review, di-commit, dan di-merge melalui PR ke `development` (`847ff5b`) dan `main` (`906c2a9`).
2. ✅ Run hosted `regression` untuk commit Engineering Gate SUCCESS (`--track all`; §1).
3. ✅ Pemilik me-review kebijakan kepemilikan sumber (§3) dan pemetaan cakupan (§6), lewat laporan preflight G5 (7 Des 2026).
4. ✅ Pemilik menyetujui perubahan `CLAUDE.md` (Lampiran A, ditambah aturan Git baca-saja vs. yang mengubah state, aturan divergensi, dan keamanan kontributor non-teknis).
5. ✅ Pemilik memberi persetujuan aktivasi eksplisit (7 Des 2026).
6. ✅ Perubahan aktivasi (satu PR yang di-review, **belum di-commit**):
   - `SOURCE_OF_TRUTH.active = true` di `scripts/source-policy.mjs`;
   - aturan bersama `evaluateGateSteps()`, P1 NOT APPLICABLE di `verify-all.mjs`, dan kelayakan rilis di `release.mjs`;
   - tes transisi 44 → 47;
   - README §7, dokumen ini, `docs/RELEASE_CHECKLIST.md`, dan `docs/PROGRESS.md` diperbarui;
   - `CLAUDE.md` diperbarui sesuai yang disetujui.
7. ⬜ Sesudah PR dibuat, run hosted harus SUCCESS dengan 13 PASS + P1 NOT APPLICABLE. Track H tetap mengunci baseline MCFITUR-31.
8. ⬜ Rilis pertama berbasis sumber hanya mengikuti §H checklist rilis, dengan persetujuan deploy terpisah.

## Lampiran A — usulan perubahan `CLAUDE.md` (**sudah diterapkan di G5**, dengan tambahan yang disetujui pemilik; lihat `CLAUDE.md` §17, §20, §21, §24, §25, §26, §33 dan "Git Collaboration Rules")

1. §21 "Legacy Worker Artifacts": tambahkan kalimat ini.
   > Sesudah aktivasi Engineering Gate (G5), sumber pengembangan otoritatif adalah `src/legacy/` (bagian `build` di `manifest.json` + 36 fragmen). `worker-v2-MCFITUR-<n>.js` adalah snapshot rilis immutable yang hanya dibuat oleh `node scripts/release.mjs` dari artefak `dist/worker.js` yang sudah diverifikasi. Jangan lagi menambal artefak `worker-v2-*` secara langsung. Backup `worker-rapi-sebelum-*` tidak diperlukan untuk snapshot yang dibuat `release.mjs`, karena snapshot sebelumnya tetap tidak berubah.
2. §17 Step 7 "Test": tambahkan butir ini.
   > Jalankan `node scripts/verify-all.mjs` (= `--track all`). Jangan menganggap perubahan selesai sebelum Track H dan Track A lulus. Divergensi asersi historis hanya lewat `declaredDivergences` yang di-review.
3. §24: perbarui blok status terverifikasi dengan baris ini.
   > Sejak G5, artefak rilis terakhir = snapshot terakhir `worker-v2-MCFITUR-<n>.js`. Baseline historis MCFITUR-31 (`6ef74713…`) tetap dikunci oleh Track H.
4. §20 "Rollback Requirements": tambahkan butir ini.
   > Rollback = snapshot rilis sebelumnya, yang tercatat di catatan rilis (`rollbackTo`).
5. §25: tambahkan butir ini.
   > Perubahan aplikasi dilakukan di fragmen `src/legacy/`. Aset frontend terkompresi (`Fn` dsb.) diubah lewat fragmen asetnya. Setiap perubahan aset memerlukan digest yang sudah di-review (`reviewedAssets`).
