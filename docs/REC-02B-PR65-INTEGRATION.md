# REC-02B — Integrasi PR #65 (MCFITUR-56 Salin Event) ke development hasil REC-02A

**Status:** K2 DITERAPKAN DAN AP-A s.d. AP-D DIAKTIFKAN DI WORKING TREE — MENUNGGU UNIT TEST, VALIDATOR, GATE PENUH,
RUNNER 15 SUITE, CLEAN CHECKOUT, CI HOSTED, REVIEW, DAN UAT (16-12-2026; lihat §13). Bagian §1–§12 adalah catatan
15-12-2026 untuk kandidat `7e750e40…` yang sudah DIGANTIKAN.

Belum ada commit, push, PR, atau deploy. Claude tidak menjalankan build, tes, unit test, atau gate. Semua angka hasil tes
di dokumen ini akan diisi dari run owner.

## 1. Baseline dan cara merge

| Hal | Nilai |
| --- | --- |
| Branch | `fix/rec-02b-pr65-integration` dari `development` `40fe88b` (= `origin/development`, merge PR #71 = REC-02A `90d9cc4`) |
| Merge | `git merge --no-ff --no-commit 5eb7c34f698544ee0aba5cd454f484050e312943` (commit asli PR #65; `MERGE_HEAD` = commit itu) |
| Ancestry | parent `5eb7c34` = `32c1a31` (PR #64), sudah ancestor development lewat REC-02A. Branch PR #64/#65 tidak diubah |
| Konflik teks | `src/legacy/11-asset-Fn-app-js.js` (blob gzip/base64), `src/legacy/33-mc6-control-center.js`, `docs/PROGRESS.md`; fragmen 16 auto-merge |

### Resolusi Fn (merge 3-arah dalam bentuk ter-decode)

| Versi | Decoded Fn sha256 | Byte |
| --- | --- | --- |
| base `32c1a31` (stage 1) | `6c922aa1b1b8e7fb120f5c18652ad379f5ce65b4162bca8758081b4fdb87c25e` | 1.325.295 |
| development (stage 2, Fn REC-02A yang disetujui) | `03ce2b76d30e6cdc27df77a833399d56e0cd3362c659a75d3bcd971a2648d919` | 1.325.441 |
| PR #65 (stage 3) | `1bd46607cb77b9ed62d6f9c364b9d58fa28491088af21d91fb70e6bfcb6fe1b1` | 1.328.804 |
| **Kandidat** | **`7e750e4002f11b70f897decae9bd0609f8c7c559dfbf50ec969f36035feeee61`** | **1.328.950** |

- Dua merge independen dari stage index: (A) `git merge-file` teks mentah, (B) per pernyataan dengan pemisah yang bisa
  dikembalikan. Keduanya 0 konflik dan byte-identik.
- **Bukti delta:** multiset pernyataan development → kandidat identik dengan PR #65 base → head (+53 / −1). Penanda
  REC-01/REC-02A tetap: `mc31Busy` 12×, `mc31Fail` 12×, `setTimeout(loop,det?350:250)` 1×.
- Ditulis dengan encoder deterministik `scripts/asset-fn.mjs` (izin owner untuk integrasi ini): `decode` dari fragmen
  development ke direktori kerja di luar repo, salin hasil merge, `encode --check` lalu `encode --write`.
  Fragmen sha256 `88c79792fdfeedc37f62e2032c4bc6ccdec89cbd77013a29ab9531452b2ab359`, gzip 413.502 byte;
  `asset-fn.mjs digest` sesudahnya = `7e750e40…` / 1.328.950.
- Salinan kerja owner `tmp/asset-fn/` (`afc910c1…`, decode lama MCFITUR-36) **tidak disentuh**.

### Fragmen 33 dan PROGRESS

- `33-mc6-control-center.js`: label `MCFITUR-56` (P5). Regex tes MCFITUR-44 s.d. 56 (`>= N`) tetap terpenuhi.
- `docs/PROGRESS.md`: isi development utuh (0 baris hilang), lalu seksi MCFITUR-56 dari PR, lalu entri REC-02B.

## 2. D-1 — pembacaan sumber strict

`mc56Copy` (`16-mc18-project-workpackage.js`): `M(e, "proj:" + src, null)` → `mc31MS(e, "proj:" + src, null)`.
`proj:` termasuk kunci strict REC-01 (`mc31StrictKeyRe`).

| Kondisi sumber | Sebelum (M) | Sesudah (mc31MS) |
| --- | --- | --- |
| tidak ada / terhapus (`deletedAt`) | 400 "Proyek sumber tidak ditemukan" | sama |
| KV get gagal | 400 (keliru: seolah tidak ada) | 503 `mc31ReadFailMsg` |
| JSON rusak | 400 | 503 `mc31ReadBadMsg` |
| bentuk bukan objek (array/string) | 403/500 tergantung isi | 503 `mc31ReadBadMsg` |

Semua penolakan terjadi sebelum `b()`, jadi tidak ada tulisan. Otorisasi tidak berubah. Pesan log strict hanya memuat
tag kunci, bukan isi data.

## 3. Keputusan owner P1–P5

| # | Keputusan | Status implementasi |
| --- | --- | --- |
| P1 | Whitelist: APPROVED WITH CONDITIONS (**digantikan 16-12-2026 oleh K2: whitelist tidak pernah disalin, lihat §13**) | Tetap opt-in, tidak dicentang (UI) **dan** tidak termasuk bagian bawaan server (`copy` kosong → detail/daftar/tiket). Server memeriksa tujuan (`can("peserta")`) dan sumber (pemimpin/Koordinator atau anggota dengan Kelola peserta). Respons penolakan tidak memuat whitelist (dites). Tidak ada log baru. Lihat catatan §4 |
| P2 | Tujuan kembali ke Draf: APPROVED | `on:false` selalu; peringatan "akan ditimpa" tetap; tujuan berpeserta (termasuk Batal) ditolak |
| P3 | Link Drive bersama: APPROVED | Banner/sampul memakai link yang sama; file Drive tidak digandakan, tidak ada panggilan Drive API. Menghapus atau mengubah izin file asli ikut memengaruhi event salinan |
| P4 | Pemilih sumber tanpa filter: APPROVED sementara | Tidak diubah. Daftar = `GET /api/projects` yang sudah di-cache 5 menit (`mc52Projects`), dan server hanya mengembalikan proyek tempat user menjadi anggota. Proyek tanpa event atau tanpa hak kelola tetap tampil; server menolak dengan pesan jelas. Catatan: daftar proyek tidak membawa `acara`, jadi flag `ev` selalu `false` (tidak dipakai untuk filter) |
| P5 | Label `MCFITUR-56`: APPROVED | Diterapkan di fragmen 33 |

## 4. Integritas data dan otorisasi

- **Tidak pernah disalin** (dibangun dari whitelist kunci `MC56_PARTS`, lalu `mc51Cfg`/`mc52Cfg`): peserta (`pjreg`),
  presensi (di `pjreg`), ulasan (`pjulas`), sertifikat dan data kerja (`c.x`), sesi (`c.live`), link (`token`,
  `acara:<token>`), batas waktu (`close`), status tayang (`on` selalu `false`). Tiket mendapat ID baru; prasyarat
  divalidasi ulang dengan `mc31MS` strict; whitelist dinormalisasi oleh `mc52Cfg`.
- **Sumber tidak berubah:** hanya dibaca.
- **Otorisasi tujuan:** router `rs()` (anggota/Koordinator) + `can("peserta")`. **Sumber:** `Nt()` atau (anggota dan
  `mcPjCan(...,"peserta")`); `accessAll` tidak berlaku untuk bukan anggota.
- **Catatan P1 (untuk owner):** sesudah whitelist disalin, siapa pun yang menjadi anggota proyek tujuan bisa membacanya
  lewat `GET /api/projects/:id/acara`. Ini aturan visibilitas MCFITUR-52 yang sudah ada untuk whitelist apa pun di
  sebuah proyek (respons yang sama juga memuat data pendaftar), bukan jalur baru dari fitur salin. Akibatnya: pengelola
  yang menyalin membawa data pribadi ke tim proyek tujuan, setara dengan menempel daftar itu secara manual. Karena itu
  opsi whitelist tetap tidak dicentang dan berlabel "berisi data pribadi". Mempersempit visibilitas GET adalah
  perubahan aturan akses dan di luar REC-02B.
- **Bentuk data dalam:** bila `acara.tix`/`acara.pre` sumber bukan array, `mc56Copy` melempar TypeError (500) sebelum
  menulis apa pun. Data seperti itu tidak dihasilkan oleh validasi yang ada; tidak diubah (di luar lingkup).

## 5. Cakupan regresi (`alat-uji/mcfitur56/test-salin-event.mjs`)

Pemeriksaan lama tidak diubah. Ditambahkan:

| Skenario | Isi |
| --- | --- |
| `rec02b-isolation-and-whitelist-auth` | bukan anggota tujuan → 403; anggota dengan Kelola peserta di tujuan tapi tanpa hak di sumber meminta `wl` → 403; respons penolakan tanpa entri whitelist; tujuan tidak berubah; pengelola kedua proyek menyalin semua bagian → whitelist ikut (opt-in), sesi tujuan tetap, `c.x`/sertifikat tidak tersalin, tidak ada `pjreg`/`pjulas` tujuan, link sendiri, tanpa batas waktu, Draf, sumber + peserta/presensi sumber byte-identik |
| `artifact-strict-source-read` | artefak memuat `let p = await mc31MS(e, "proj:" + src, null);` tepat 1× dan tidak memuat versi `M(` |
| `source-missing`, `source-deleted` | 400, pesan, tepat 1 baca `proj:<sumber>`, 0 put/delete, tujuan dan sumber tidak berubah, tanpa whitelist di respons |
| `source-kv-read-failure` | 503 `penyimpanan sedang sibuk`, kriteria yang sama |
| `source-malformed-json`, `source-wrong-shape-array`, `source-wrong-shape-string` | 503 `format yang tidak dikenali`, kriteria yang sama |
| `mutant-non-strict-source-read` | salinan artefak di direktori temp dengan pembacaan dikembalikan ke `M()`; mutan wajib terdeteksi oleh 4 kasus gagal-baca/bentuk |

Cakupan yang sudah ada dipakai ulang: salin sukses (`copy-default-parts`), sumber tidak dikelola (403), anggota biasa
tujuan (403), tujuan berpeserta termasuk Batal (400), whitelist bawaan tidak tersalin, `accessAll` bukan anggota.
Harapan hasil: `MCFITUR-56: 14/14 scenarios passed` (5 lama + 9 baru).

## 6. Usulan persetujuan

Lihat `docs/rec02b-approvals/README.md`. AP-A (Fn `7e750e40…`), AP-B (manifest 46 entri, +1 `T` POST di
`mc56Open>onsubmit`, delta identitas +1/−0), AP-C (pin esbuild, menunggu ukuran owner), AP-D (runner 14 → 15). Semua
belum aktif; tidak ada referensi persetujuan yang dibuat Claude.

## 7. Dampak sumber daya (ESTIMASI, bukan ukuran)

- Per salin: 1 invocation Worker (`POST /api/projects/:id/acara`). KV: baca yang sudah ada untuk simpan event
  (sesi, `proj:<tujuan>`, `pjreg:<tujuan>` strict) + 1 baca strict `proj:<sumber>` (+ maks. 3 baca prasyarat bila
  dipilih). Tulis: 1 `proj:<tujuan>`, +1 `acara:<token>` hanya bila tujuan belum punya link. 0 Notion/Google/Zoom.
- Membuka popup: `GET /api/projects` hanya bila cache 5 menit kosong. Sesudah sukses, `go()` memuat ulang tab Event
  (1 `GET acara` yang sudah ada).
- Tidak ada polling, timer, listener `addEventListener`, storage browser, atau kunci KV baru. Hitungan Fn:
  `T(` 413 → 414; `fetch`/`setInterval`/`setTimeout`/`addEventListener` 9/15/67/92 tetap.
- Bukti terukur: belum ada (menunggu run owner).

## 8. Risiko tersisa

- **Last-write-wins:** cek "tujuan belum punya peserta" dan penulisan `proj:<tujuan>` tidak atomik. Pendaftaran yang
  masuk di antara keduanya tetap tersimpan di `pjreg`, tetapi bisa merujuk ID tiket lama. Peluangnya kecil (tujuan
  belum dipublikasikan atau baru Draf). Pola sama dengan simpan event yang sudah ada; tidak ada redesain locking.
- Visibilitas whitelist bagi anggota proyek tujuan (§4).
- Link Drive bersama (P3). Pemilih sumber tanpa filter (P4).
- PR #64 dan #65 masih OPEN; owner menutupnya sesudah PR REC-02B di-merge. PR #67/#68 akan berkonflik di Fn dan label.
- Bukti CI hosted untuk kandidat ini belum ada.

## 9. UAT manual (belum dilakukan)

- Proyek baru tanpa peserta → tab Event → kartu **📋 Kegiatan berikutnya?** tampil hanya untuk pengelola.
- Salin bawaan: detail, pendaftaran, tiket terisi; Draf; link baru; sesi, peserta, sertifikat tidak ikut.
- Centang Whitelist: daftar ikut; tanpa centang: tidak ikut. Peringatan "akan ditimpa" bila event sudah berisi.
- Sumber tanpa event / tanpa hak kelola → pesan jelas. Proyek berpeserta → kartu tidak tampil.
- Tampilan HP 375 px; peran Ketua, anggota dengan Kelola peserta, anggota biasa.
- Banner hasil salinan tampil (link Drive sama).

## 10. Rollback

Sebelum commit: `git merge --abort` mengembalikan branch ke `40fe88b`. Sesudah merge ke development: revert merge commit
lewat PR. Produksi tidak berubah (tidak ada deploy).

## 11. Perintah owner

Lihat laporan handover REC-02B dan `docs/rec02b-approvals/README.md` (tes terfokus, ukuran AP-C, aktivasi, gate penuh).

## 12. Notion

Belum diperbarui. Isi Peta Fitur dan Permintaan Fitur MCFITUR-56 sudah disiapkan di `docs/MCFITUR-56-SALIN-EVENT.md`;
status awal **Siap Dites**.

## 13. 16-12-2026 — Privasi P1, keputusan K2, verifikasi owner, aktivasi persetujuan

### Bukti owner untuk kandidat lama (SUPERSEDED)

Kandidat Fn `7e750e40…` (Node v24.14.0, esbuild 0.28.2, 40 fragmen): build PASS; MCFITUR-56 14/14, prasyarat strict
10/10, MCFITUR-51 5/5, MCFITUR-52 10/10, sesi presensi 8/8, dekoder QR 48/48 (exit 0); mutan non-strict terdeteksi;
validator call site aktif 42/2, usulan 43/1. Artefak produksi `5c1fe3e9…` / 1.486.480 dan eksperimental `068d4608…` /
1.427.494. Semua identitas ini **superseded** oleh K2 dan tidak dipakai sebagai pin.

### Temuan privasi P1 (kode dan skema saja)

- Whitelist `acara.wl = { on, list }`: maks. 2.000 alamat email (huruf kecil) dan nomor WhatsApp (`08…`), tanpa nama/ID.
- Dikirim mentah ke setiap anggota proyek (peran apa pun) dan Koordinator lewat `GET /api/projects/:id` dan
  `GET /api/projects/:id/acara`, tanpa cek kapabilitas.
- Menyalin whitelist memperluas audiens ke anggota proyek tujuan yang bukan anggota proyek sumber.

### Keputusan owner K2 — "salin konfigurasi, bukan data pribadi"

- Penyalinan whitelist **tidak lagi didukung**. Pengelolaan whitelist mandiri (MCFITUR-52) **tetap ada**. Whitelist yang
  sudah ada di proyek tujuan **dipertahankan** saat menyalin bagian lain.
- K1 (izinkan bila semua anggota tujuan juga anggota sumber) tidak dipilih: audiens tetap bisa melebar sesudah anggota
  baru masuk, dan aturan keanggotaan menambah logika. K3 (terima risiko) tidak dipilih: data pihak ketiga berpindah ke
  audiens yang lebih luas.

### Perubahan K2

- **Backend `mc56Copy`:** `wl` dihapus dari `MC56_PARTS` dan cabang penyalinannya dihapus. `copy` yang memuat `wl`
  (sendiri atau campuran) ditolak 400 "Whitelist (daftar undangan) tidak bisa disalin karena berisi data pribadi…",
  sesudah cek tujuan berpeserta, sebelum proyek sumber dibaca dan sebelum tulisan apa pun. Body salinan dibangun ulang
  dari event sumber saja, jadi field `wl` di body tidak berpengaruh; whitelist tujuan tidak disentuh.
- **Frontend:** entri whitelist dihapus dari `MC56_OPT`; tidak ada teks whitelist di blok MCFITUR-56; tanpa request,
  timer, listener, atau dependensi baru. Encoder `asset-fn.mjs` dengan direktori kerja di luar repo; salinan kerja owner
  `tmp/asset-fn/` tidak disentuh. Delta dari `7e750e40…`: hanya pernyataan `MC56_OPT`.
- **Tes:** asersi yang digantikan K2 diganti (bukan dihapus); skenario baru `rec02b-k2-whitelist-never-copied`.

### Verifikasi terfokus owner untuk K2 (16-12-2026)

Node v24.14.0, esbuild 0.28.2, 40 fragmen. Identitas Fn PASS; build produksi PASS; MCFITUR-56 **15/15** PASS; MCFITUR-52
(tiket dan whitelist) 10/10 PASS; mutan pembacaan non-strict terdeteksi; validator call site aktif 42/2 (BINDING +
UNREVIEWED, sesuai harapan sebelum aktivasi), usulan 43/1 (hanya APPROVAL); build eksperimental PASS.

| Identitas final K2 (diukur owner) | SHA-256 | Byte |
| --- | --- | --- |
| Fn ter-decode | `b13ac06bba7239e7bf5f2a7c1f4d70367f427b7205dfcdfe85033d5f35b691ad` | 1.328.868 |
| `dist/worker.js` produksi | `713b1b6b1ed2a7d308ba9b3ca77aff0ca96a208ac76a08865ab766f13beab10a` | 1.486.762 |
| esbuild eksperimental | `3ed9e3534611955c97ac77eead8febe63e80fa951e3476b5b6121e0b45b62888` | 1.427.523 |
| Fragmen 11 / 16 / 33 | `0cf5618b…` / `003095cb…` / `3d8c211a…` | — |

Cek pra-aktivasi (Claude, baca saja): branch `fix/rec-02b-pr65-integration`, HEAD `40fe88b`, `MERGE_HEAD` `5eb7c34`;
hash ketiga fragmen sama dengan provenance owner; `src/legacy/` hanya berbeda dari HEAD di fragmen 11, 16, 33.

### Aktivasi persetujuan (owner, 16-12-2026)

| ID | Perubahan aktif |
| --- | --- |
| AP-A | `alat-uji/mcfitur34/historical-only.json` `declaredDivergences[3]`: `reviewedAssets.Fn` → `b13ac06b…`; kalimat REC-02B di `reason`; `approval` = tiga referensi lama + `REC-02B-AP-A-OWNER-APPROVAL-2026-12-16 (Fn b13ac06b, K2)`. 15 deklarasi lain, `suite`/`pattern`, dan validator tidak berubah |
| AP-B | `alat-uji/rec01/proposal-d-callsites.json`: 46 entri (45 lama identik + `T` POST `projects/${a}/acara` di `mc56Open>onsubmit`, `50e1b7356dcc…`, `approval` `REC-02B-AP-B-OWNER-APPROVAL-2026-12-16`); `candidateFn` → `b13ac06b…`; `reference`/`referenceFn` tetap. Validator tidak diubah |
| AP-C | `scripts/experiments/esbuild/evidence.mjs` `EXPECTED.production` / `.experimental` = angka final K2 di atas. Logika verifikasi tidak diubah |
| AP-D | `scripts/run-feature-suites.mjs` + `alat-uji/mcfitur56/test-salin-event.mjs` (15 suite, 14 lama tetap); unit test inventaris 15; komentar `regression.yml`. Trigger, nama check, urutan step, dan kontrak gate 15 stage tidak berubah |

### Status verifikasi

| Verifikasi | Status |
| --- | --- |
| Tes terfokus K2 | PASS (owner) |
| Unit test sesudah AP-D, validator call site sesudah AP-B | menunggu owner |
| Gate penuh 15 stage | menunggu |
| Runner fitur final 15 suite | menunggu |
| Clean checkout, CI hosted, review kontributor | menunggu |
| UAT manual (browser/HP) | belum ada bukti |

UAT tambahan K2: dialog Salin tanpa opsi Whitelist; whitelist proyek tujuan tetap ada sesudah salin; pengelolaan
whitelist mandiri tetap berfungsi.

### Security backlog

`docs/SECURITY-BACKLOG-SEC-01-03.md`: SEC-01 (whitelist mentah ke anggota biasa), SEC-02 (data pendaftar termasuk kode
tiket), SEC-03 (penyaringan respons per peran). Temuan lama, prioritas tinggi sebelum deployment produksi berikutnya,
tidak diimplementasikan di REC-02B.
