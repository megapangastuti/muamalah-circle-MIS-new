# MCFITUR-37 — Optimasi pengiriman email (implementasi Alt 1)

## Phase 3.1 — pemulihan token (MCFITUR-37-PHASE-3.1-TOKEN-RECOVERY-OWNER-APPROVAL)

- Mock dengan jam terkontrol mereproduksi regresi: baseline melanjutkan setelah 401, memperbarui token saat ambang tercapai, dan menghasilkan 2 sukses / 1 gagal (2 permintaan token, 3 pengiriman); kandidat Phase 3 berhenti pada 0 sukses / 3 gagal (1 token, 1 pengiriman). Kandidat terkoreksi menghasilkan hasil dan jumlah permintaan yang sama dengan baseline.
- `Ze` tidak lagi menganggap status 401 saja sebagai kegagalan global. Batch 401 memakai fallback baseline, dan pengiriman individual berikutnya tetap dicoba; `Da` tetap memakai ambang refresh yang ada. Tidak ada refresh paksa atau retry tambahan. Global 403/429 dengan alasan terstruktur yang disetujui tetap dihentikan.
- Ekspektasi E05 dan E11 berubah untuk fallback batch 401 dan kelanjutan individual 401; E20 dan E22 berubah agar fallback serta keberhasilan yang sudah dikonfirmasi dihitung sesuai baseline. Asersi lain dipertahankan. E31 menambah kasus jam terkontrol untuk refresh individual, antar batch, kegagalan refresh, dan 401 sebelum ambang. Mutan penghentian 401 dan token awal berulang terdeteksi.
- Tes terfokus: 131/131 skenario, 552/552 cek, termasuk 63 asersi resource, mutan MCFITUR-37 dan MCFITUR-37A. Gagal token awal 28 penerima tetap satu permintaan token, tanpa request Gmail dan semua dilaporkan gagal. Qn mempertahankan digest ketika pengiriman gagal.
- Artifact `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`, 1.373.610 byte. Angka berasal dari mock; tidak ada pengujian Gmail nyata, OAuth end-to-end, atau pengukuran produksi. Fallback batch ambigu masih berisiko duplikat; CH-01 masih menunggu browser UAT. Rollback sumber ke baseline `2dee90c` atau revert commit terkait setelah integrasi; rollback produksi melalui Cloudflare Deployments ke versi sebelumnya.
- Gerbang penuh run `2026-12-08T212254908Z-32752`: 15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE, exit 0; H3 666/0/23, A4 556 + 11 divergensi / 0 gagal dengan ekuivalen 10/10, A9 51/51, A10 131/131 dan 552 cek, A11 41/41. Tidak ada kesalahan policy atau isolasi; 110 input tidak berubah selama run. Fingerprint input menurut algoritme yang sama dengan verifier, diukur saat dan sesudah run: `9fffc1fd1b7812f92b62a2bb4de26eb3d08eab11697f3be2e495e48f312c5478`. Bukti run tersimpan di `alat-uji/mcfitur34/work/verify-all.json`.

> **Phase 3: verifikasi otomatis lulus; review dan persetujuan integrasi Git masih diperlukan.** Bagian historis di bawah menggambarkan kandidat Phase 2, bukan hasil final Phase 3.

## Phase 3 — koreksi klasifikasi (MCFITUR-37-PHASE-3-TARGETED-CORRECTION-OWNER-APPROVAL)

- Kandidat yang dipulihkan `0404e2f8e3aa3eeebc5768a835c27adfa6b45df96a91aafc5d1589c9fb163f75`, 1.372.565 byte, disalin bersama fragmen aplikasi dan evidence ke `tmp/mc37-phase3-recovery-20261208/`. Baseline `306a2c569208dbaebb3020e481a33f16750a9d001cc3773919e8beac0ae3bac3` tetap di `tmp/mc37/base/dist/worker.js`.
- `Ze` menghentikan sisa invocation untuk HTTP 401, atau 403/429 dengan alasan terstruktur yang seluruhnya dikenal: `domainPolicy`, `dailyLimitExceeded`, `userRateLimitExceeded`, `rateLimitExceeded`. Alasan kosong, tidak dikenal, atau campuran tidak diperlakukan global. Batch dan pengiriman tunggal tanpa bukti global memakai perilaku baseline; 5xx dan hasil jaringan ambigu tetap fallback. Bila kegagalan global ditemukan setelah batch ambigu, antrean fallback yang tersisa ditandai gagal tanpa pengiriman tambahan. Batch yang sudah dikonfirmasi berhasil tetap dihitung sukses.
- Penanganan error Google hanya menambahkan daftar alasan yang dibatasi ke empat nilai tersebut. Pesan dan tipe error dipertahankan; respons mentah tidak disimpan. Handler error batch juga mengambil alasan terstruktur. Token tetap lokal pada instance `Da`; tidak ada perubahan pada mekanisme refresh.
- Rujukan alasan dan batasan Google: [Gmail API — Resolve errors](https://developers.google.com/workspace/gmail/api/guides/handle-errors). 429 tanpa alasan terstruktur tidak diasumsikan global. Pemulihan token setelah 401 di tengah pengiriman belum diverifikasi terhadap Gmail nyata.
- Tes terfokus: 127 skenario, 531 cek, 63 asersi resource; termasuk 11 mutan MCFITUR-37, 42 skenario digest dan sembilan mutan MCFITUR-37A. Ini adalah tes mock dan bukan bukti pengiriman ke inbox. Kompatibilitas error helper Drive dan Calendar diuji secara sintetis; operasi Google dan OAuth end-to-end tidak diuji.
- Pengukuran ulang `analyze-email.mjs` memakai mock yang sama dengan evidence baseline dan kandidat Phase 2. Jalur normal identik untuk ketiganya:

  | Penerima | HTTP Gmail | Subrequest batch | Percobaan | Token | Sukses API / gagal / belum dicoba | KV get / put / delete |
  |---:|---:|---:|---:|---:|---:|---:|
  | 1 | 1 | 0 | 1 | 1 | 1 / 0 / 0 | 4 / 0 / 0 |
  | 5 | 1 | 5 | 5 | 1 | 5 / 0 / 0 | 8 / 0 / 0 |
  | 28 | 1 | 28 | 28 | 1 | 28 / 0 / 0 | 31 / 0 / 0 |
  | 40 | 1 | 40 | 40 | 1 | 40 / 0 / 0 | 43 / 0 / 0 |
  | 41 | 2 | 41 | 41 | 1 | 41 / 0 / 0 | 44 / 0 / 0 |
  | 80 | 2 | 80 | 80 | 1 | 80 / 0 / 0 | 83 / 0 / 0 |

  Subrequest di sini hanya bagian *batch*; pengiriman single dihitung pada HTTP dan percobaan. Kegagalan token 28: baseline 29 → Phase 2 dan 3 masing-masing 1 request token; HTTP Gmail, subrequest, percobaan, dan sukses 0; 28 gagal, KV get 59 → 31, put/delete 0. Pada 80 penerima, tes E20/E21/E24 mengamati satu batch untuk kegagalan global pertama, 80 gagal, tanpa single atau batch berikutnya; 40 penerima pada batch berikutnya tidak dicoba. E22 mempertahankan 40 sukses dari batch pertama dan melaporkan 40 gagal pada batch kedua. Jumlah operasi KV per kasus global tersebut tidak diukur terpisah. Pada 403/429 tanpa alasan global, pengulangan mengikuti baseline: penghematan Phase 2 yang bergantung pada status mentah tidak lagi diklaim. Angka mock bukan pengukuran produksi.
- Gerbang penuh run `2026-12-08T153928423Z-6420`: **15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE**, exit 0, Node v24.14.0 / zlib 1.3.1-e00f703. H3 666/0/23; A4 556 lulus + 11 divergensi lama / 0 gagal; A9 51/51; A10 127/127, 531 cek dan 63 asersi resource; A11 41/41. Evidence `alat-uji/mcfitur34/work/verify-all.json` terikat ke artifact `50431573703b306a61113a2007f29087d3658a0ee48202ed6e90a43c0743098b` (1.373.652 byte), `inputsUnchanged: true`, tanpa error policy atau isolasi. Mutan 37: 11/11; 37A: 9/9 ditambah pemeriksaan profil.
- Fallback batch ambigu masih dapat mengirim duplikat. CH-01 tetap browser-pending, MCFITUR-35B dan cakupan finance tetap ditunda. Perbedaan contoh jumlah tahap di `AGENTS.md` dan `CLAUDE.md` menjadi item handover tersendiri; `AGENTS.md` tidak diubah.
- Rollback sumber: kembalikan kedua fragmen aplikasi dan harness ke referensi yang disetujui, lalu build dan verifikasi; kandidat Phase 2 tersimpan di direktori backup di atas, baseline Git `2dee90c`. Produksi: gunakan Cloudflare Deployments → Rollback ke versi yang dicatat sebelum deployment. Tidak ada perubahan data atau format penyimpanan.

### Matriks pemanggil `Ze` — review sumber

Semua melewati saklar global/pribadi dan validasi alamat di `Ze`. Dampak berikut mengacu pada kegagalan global yang benar-benar terkonfirmasi; penolakan khusus atau tidak diketahui tetap diproses menurut perilaku baseline.

| Pemanggil | Seleksi, isi, frekuensi dan suppression tambahan | Konsumsi hasil, kegagalan dan batas cakupan |
|---|---|---|
| `ve` `src/legacy/20-notifications-Q.js:44` | Penerima unik valid dikurangi exclude; isi peristiwa; saat peristiwa, Google harus terhubung. | Hasil dan exception diabaikan; gagal tidak di-retry oleh pemanggil. Review sumber. |
| `Xn` `src/legacy/14-legacy-t.js:34` | Penerima notifikasi; `Mr` memilih langsung/harian/mati; `__mailed` menghindari email ganda. | Hasil langsung diabaikan; harian masuk digest. Forum kegagalan token diuji secara mock, bukan semua jenis error. |
| `Qn` `src/legacy/14-legacy-t.js:75` | Indeks digest unik; ringkasan harian maksimum 25 baris; perlu Google terhubung. | `failed` disimpan, sukses dibersihkan setelah verifikasi. Kegagalan global dan regresi 37A diuji dengan mock. |
| `_n` `src/legacy/08-legacy-fn-object.js:202` | Penerima dan isi dari peristiwa finance; Google harus terhubung. | `failed` dikelompokkan menurut `ref` dan dicatat di riwayat; finance tetap ditunda dan hanya review sumber. |
| `mc19SendMail` `src/legacy/17-mc19-confirm-forum-survey.js:105` | Satu penerima pendaftaran/akses, isi template; saklar global dan Google diperiksa. | Hasil tanpa sukses menjadi error; opt-out dilaporkan. Review sumber. |
| `mc20SendRemind` `src/legacy/21-mc20-agenda-delete-sync.js:192` | Peserta Calendar dan undangan unik, maksimum 60; isi agenda; manual atau cron; saklar global diperiksa. | Mengembalikan jumlah gagal; cron tetap menandai pengingat setelah fungsi kembali. Review sumber. |
| `Li` `src/legacy/26-legacy-Ss.js:1015` | Koordinator dan alert terkonfigurasi; health alert harian dideduplikasi sebelum kirim; Google harus sehat. | Hasil/exception diabaikan; kunci dedup sudah ditulis. Review sumber. |
| `dr` `src/legacy/32-reminders-dr.js:1` | Penerima agenda/tugas/tindakan, ringkasan H-3/hari ini/terlambat; dedup harian, force dan dry-run. | Penerima yang gagal tidak diberi penanda; sisanya diberi penanda. Review sumber. |
| `mcDeadline` `src/legacy/34-mc6b-admin-page.js:367` | Tugas per penerima dan tahap H-7/H-2/H-6; cron harian/jam, dedup dan dry-run. | `failed` mencegah penanda; pengiriman yang tidak dicoba harus tercatat gagal. Duplikasi per jam tetap ditunda. Review sumber. |

Status: **Ready for Testing** (8 Des 2026). Gerbang wajib lulus. Belum di-stage, di-commit, di-push, dirilis, atau
di-deploy. Notion belum diperbarui.

- **Branch:** `perf/mcfitur-37-email-delivery-optimization` dari `development` `2dee90c`.
- **Analisis dan keputusan owner:** `docs/MCFITUR-37-EMAIL-DELIVERY-ANALYSIS.md` (§13). Keputusannya:
  - Alt 1 + perluasan A10;
  - batch tidak pasti tetap dikirim ulang;
  - duplikat per jam `mcDeadline` ditunda ke MCFITUR-38;
  - paket Cloudflare Paid (menurut owner, belum diverifikasi);
  - properti `status` boleh ditambahkan di `n()`.

## 1. Perubahan aplikasi (2 fragment)

**`src/legacy/05-mc30-email-switch.js`, fungsi `Ze`** (sha256 sebelum `4efd8bce…`, sesudah `e457be8d…`):
1. **Token diambil sekali di awal** (`a.token()`, cache `Da`), hanya bila ada penerima valid.
   - Bila gagal, semua pesan masuk `failed` dengan pesan error token yang sama, tanpa request Gmail.
   - Pada jalur sukses tidak ada request tambahan: request token tetap 1, dan request berikutnya memakai cache.
2. **Batch yang dijawab `Gmail batch 401` atau `403`** tidak dikirim ulang satu per satu; potongan itu masuk `failed`
   dengan pesan tersebut.
3. **Loop kirim satu-per-satu berhenti** pada error pertama dengan `status` 401/403/429. Penerima sisanya masuk `failed`
   dengan pesan yang sama, tanpa request.
4. **Tidak berubah:**
   - batch 5xx, 429 dan error jaringan tetap di-fallback (keputusan owner: tanpa risiko hilang; batch tidak pasti
     tetap bisa menghasilkan duplikat);
   - 5xx pada kirim satu-per-satu tidak menghentikan loop;
   - saklar global dan pribadi, filter alamat, kontrak `{sent, failed[{to, error, ref}]}`, ukuran batch 40, ambang > 3.

**`src/legacy/08-legacy-fn-object.js`, helper `n()` di `Da`** (sha256 sebelum `42bf29a0…`, sesudah `9ce6b812…`):
- Error Google kini membawa `status` (kode HTTP). **Teks pesannya identik.** Perubahan ini hanya menambah dan berlaku untuk
  semua panggilan Google API (Drive, Calendar, Gmail).
- Tidak ada pemanggil yang membaca properti baru ini selain `Ze`.

Tidak ada kunci KV, format, TTL, jadwal, dependency, atau pemanggil yang berubah. `Qn` (37A) tidak berubah, dan profil
AE-NOTIF-READS tetap valid.

## 2. Artifact

| | sha256 | byte |
|---|---|---|
| Baseline | `306a2c569208dbaebb3020e481a33f16750a9d001cc3773919e8beac0ae3bac3` | 1.371.268 |
| **Kandidat** | `0404e2f8e3aa3eeebc5768a835c27adfa6b45df96a91aafc5d1589c9fb163f75` | 1.372.565 |

Kandidat di-build dua kali dengan hasil identik.

## 3. Resource sebelum → sesudah (mock, `alat-uji/mcfitur37/analyze-email.mjs`)

| Workload | Request Gmail | Percobaan | Unit kuota | Request token | KV get |
|---|---|---|---|---|---|
| Normal 1 / 3 / 4 / 28 / 40 / 41 / 80 | sama | sama | sama | sama (1) | sama |
| Sebagian 400, bagian 429, gagal total 503, batch 503/429 → single OK, batch tidak pasti 28/40, rusak/hilang/ID ganda | sama | sama | sama | sama | sama |
| **Token gagal, 28 penerima** | 0 → 0 | 0 | 0 | **29 → 1** | **59 → 31** |
| **Token gagal, 3 penerima** | 0 | 0 | 0 | **3 → 1** | **8 → 6** |
| **Batch tidak pasti 41 + kuota habis** | **43 → 22** | 82 → 61 | 8.200 → 6.100 | 1 | 44 |
| **Batch tidak pasti 80 + kuota habis** | **82 → 3** | 160 → 81 | 16.000 → 8.100 | 1 | 83 |
| Batch 401/403, 28 penerima (A10 E05/E06) | **29 → 1** | — | — | 1 | sama |
| Batch 429 lalu single 429 di #5 (A10 E08) | **29 → 6** | — | — | 1 | sama |

Ringkasan dampak:
- Penerima yang terkirim, gagal, duplikat, maupun yang "dilaporkan gagal padahal diterima" **sama** di semua workload.
- Yang dihemat hanya request yang pasti gagal.
- **Jalur normal tidak berubah:** A6 101 asersi dan 63 asersi resource A10 exact identik.
- Penghematan di produksi bergantung pada frekuensi kegagalan (NOT MEASURED).

## 4. Pengujian

- **A10 diperluas** (tanpa A12), section F3 berisi 23 skenario baru `E01–E19` (85 cek) plus `MUT-37-mutants`
  (`alat-uji/mcfitur35a/email-delivery.mjs`):
  - **Kontrak `Ze`:** biaya normal per ukuran, penolakan sebagian, token gagal, batch 401/403, batch 429/503 (fallback
    dipertahankan), single 429/401 (berhenti), single 5xx (lanjut), batch tidak pasti (tetap dikirim ulang, duplikat
    dikarakterisasi), saklar global/pribadi, alamat tidak valid.
  - **Lewat pemanggil:** `Qn` dengan token gagal (14 digest disimpan, `sendFail` 14) dan forum mode `langsung` dengan
    token gagal (1 request token untuk 27 email).
  - **Privasi:** tidak ada alamat atau isi email di log.
- **Mutan:** 6/6 terdeteksi: tanpa pre-cek token, fallback batch 401/403, loop tidak berhenti, berhenti di 5xx, batch 5xx
  tanpa fallback, dan Alt 2 (yang ditolak owner).
- **Daya beda:** pada artifact baseline, 7 dari 23 skenario baru gagal (E03, E04, E05, E06, E08, E11, E18).
- **Model Gmail** (`gmail-model.mjs`): opsi aditif `batchStatus`, `singleStatus`, `tokenRequests`. Mode `pass` tidak
  berubah.
- **Evidence:** `EMAIL_37_REQUIRED` (24 ID) wajib ada dan lulus. `verify-all.mjs`: A10 = 113 skenario / 453 cek.
- **verify-all penuh** run `2026-12-08T150223790Z-6220`: **15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE**,
  **exit 0 teramati langsung**.
  - H3 666/0/23; A4 556 + 11 divergensi terdeklarasi (tidak ada yang baru), ekuivalen 10/10.
  - A5 34/156; A6 101; A9 51/51; **A10 113/113, 453 cek**; A11 41/41.

## 5. Cakupan pemanggil (9)

- `Qn` dan `Xn` diuji lewat aplikasi.
- `ve`, `_n`, `mc19SendMail`, `mc20SendRemind`, `Li`, `dr` dan `mcDeadline` **tidak** diuji end-to-end di fase ini. Mereka
  hanya memakai kontrak `Ze` yang tidak berubah, yang diverifikasi oleh E01–E16.
- Satu-satunya perbedaan yang mereka lihat: pada error 401/403/429, penerima sisa gagal **tanpa** request (dulu
  request-nya tetap dicoba dan hasilnya juga gagal), dan teks `error` untuk penerima itu sama dengan pesan error pertama.

## 6. Risiko dan keterbatasan

- **Duplikat dari batch tidak pasti tetap ada** (keputusan owner).
- **Duplikat per jam `mcDeadline`:** MCFITUR-38.
- **429 bersifat sementara:** penerima sisa setelah 429 tidak dicoba di run yang sama.
  - `Qn` dan `mcDeadline` mencobanya lagi nanti.
  - Untuk `ve`, `Xn` dan `Li`, email itu hilang. Ini sama seperti sebelumnya pada praktiknya, karena kirim beruntun
    setelah rate limit hampir pasti juga 429, tetapi ini tidak dijamin.
- **403 tidak selalu permanen** (misalnya `rateLimitExceeded` bisa memakai 403). Perlakuannya sama dengan 429.
- Semua hasil berasal dari mock; perilaku Gmail nyata dan frekuensi kegagalan belum diukur.
- Paket Cloudflare (Paid) belum diverifikasi oleh Claude.

## 7. Rollback

- **Kode:** kembalikan `src/legacy/05-mc30-email-switch.js` dan `src/legacy/08-legacy-fn-object.js` ke `2dee90c` (atau
  revert commit), lalu build ulang sampai artifact kembali ke `306a2c56…`.
- **Data:** tidak ada data atau format yang berubah, jadi rollback aman.
- **Produksi:** tidak ada deploy. Setelah rilis yang disetujui, rollback lewat Cloudflare *Deployments → Rollback*.
