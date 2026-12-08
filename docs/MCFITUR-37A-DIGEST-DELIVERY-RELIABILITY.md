# MCFITUR-37A — Keandalan pengiriman digest (Phase 2)

Status: **Ready for Git Integration — verify-all penuh lulus 15/0/0/1 (run `2026-12-08T134639428Z-12672`, §11); belum di-stage/commit**
(8 Des 2026). Branch `fix/mcfitur-37a-digest-delivery-reliability` (basis `development` `d048ad3`). Belum di-stage,
commit, push, rilis, atau deploy. Notion belum diperbarui.

- Approval: `MCFITUR-37A-PHASE-2-OWNER-APPROVAL` (Design A+B, keputusan 1–6).
- Analisis Phase 0–1: `docs/MCFITUR-37A-DIGEST-DELIVERY-ANALYSIS.md` (dipertahankan, tidak diubah isinya).

## 1. Akar masalah (ringkas)

`Qn` menghapus setiap `digest:*` **sebelum** email dikirim, delete-nya tidak dilindungi, dan hasil `Ze` diabaikan.
Akibatnya digest hilang ketika:
- delete gagal (C07);
- Gmail gagal total atau menolak sebagian penerima;
- invocation berhenti sebelum kirim;
- pesan baru masuk saat `Qn` berjalan.

Detail: dokumen analisis §2–§3.

## 2. Implementasi (hanya `Qn`, `src/legacy/14-legacy-t.js`)

Urutan baru:
1. Baca dan validasi `digestidx` (tidak berubah, `mc35ReadList`).
2. Baca setiap `digest:*` satu kali, per penerima unik. String mentah disimpan sebagai **snapshot**; parse dan validasi
   bentuk (gagal baca, JSON rusak, atau bukan array → disimpan dan tetap di indeks, seperti MCFITUR-35A).
3. Susun email persis seperti sebelumnya (`Yn`, batas 25 baris, subjek dan isi tidak berubah).
4. Kirim lewat `Ze` (tidak diubah; batching dan fallback tetap). Hasilnya diperiksa:
   - `{ off: true, sent: 0 }` → **penekanan yang disengaja** (saklar global `mati`). Perilaku lama dipertahankan:
     digest dibuang, dan tidak dilaporkan sebagai terkirim (`sent` 0).
   - `failed[]` bukan array, berisi penerima yang tidak dikenal, `sent` bukan bilangan bulat ≥ 0, `Ze` melempar
     exception, atau hasilnya kosong → **tidak dipercaya**: semua digest disimpan, `sendFail` += jumlah email.
   - Selain itu, penerima di luar `failed[]` diklasifikasikan dengan fungsi yang sudah ada:
     - `we()` → alamat tidak valid, dibuang diam-diam oleh `Ze`;
     - `mc30PersonOff()` → penerima memilih `mati`, dilewati oleh `Ze`.
     Jumlah yang terkirim harus **sama persis** dengan `sent` dari `Ze`. Bila berbeda → seluruh hasil dianggap ambigu dan
     semua digest disimpan. Pemeriksaan ini biasanya kena cache isolate dari `Ze` (0 baca KV tambahan, terukur).
5. Cleanup per penerima (terkirim atau ditekan dengan sengaja), masing-masing terisolasi:
   - Baca ulang `digest:*` **melewati cache isolate** (`MC_KV.raw`). Gagal baca → disimpan, `deleteFail`.
   - Berbeda dari snapshot → **disimpan apa adanya**, tidak dikurangi sebagian. Dikirim ulang besok beserta entri lama
     (duplikat isi, disengaja).
   - Sama → `delete`. Delete gagal → disimpan dan tetap di indeks, `deleteFail`; penerima lain tetap diproses.
   - Snapshot dan pembacaan ulang sama-sama kosong (kunci tidak ada) → tidak perlu delete.
6. Rekonsiliasi indeks:
   - Indeks dibaca ulang (raw) lalu divalidasi.
   - Gagal baca → `idxReadFail`; rusak → `idxBad`. Dalam kedua kasus indeks lama **dipertahankan** (tidak ditulis).
   - Bila valid: indeks terkini dikurangi penerima yang cleanup-nya terkonfirmasi, ditambah setiap penerima yang masih
     tertunda (gagal, ambigu, berubah, gagal dibaca atau rusak) bila belum ada.
   - Penerima baru yang ditambahkan proses lain dipertahankan.
   - Ditulis dengan TTL 7 hari seperti sebelumnya (`mc35Put`; gagal → `idxWriteFail`).
7. Laporan `mc35Report("cron-digest")` dibuat setelah kirim:
   - `sent` = jumlah yang **terkonfirmasi** terkirim;
   - counter baru `sendFail` dan `deleteFail` (agregat, tanpa PII);
   - `idxReadFail` dan `idxBad` (key lama) juga dipakai untuk pembacaan ulang.

Tidak berubah:
- `Ze`, `Xn`, `Q`, `Mr`, `Yn`, `mc35*`, handler cron, aset frontend, otorisasi, dan preferensi;
- kunci KV, format data, TTL, frekuensi, dan penerima.

## 3. Penanganan kegagalan (terverifikasi, mock)

| Kondisi | Sebelum | Sesudah |
|---|---|---|
| Gmail gagal total | 14 hilang | 14 disimpan, terkirim run berikutnya 1× |
| 2 penerima ditolak | 2 hilang | 2 disimpan, terkirim run berikutnya |
| Delete gagal (posisi 0 / 6 / 13) | run berhenti, hilang 0 / 4 / 13 | semua terkirim; hanya penerima itu disimpan dan dikirim ulang besok (duplikat 1×) |
| Pembacaan ulang cleanup gagal | — | disimpan, `deleteFail` |
| Hasil `Ze` tidak valid / exception | (diabaikan) | semua disimpan, `sendFail` |
| Auth Google gagal | hilang | disimpan, `sendFail` |
| Berhenti setelah kirim, sebelum cleanup | (dulu: berhenti sebelum kirim → hilang) | semua disimpan → dikirim ulang besok (duplikat, bukan hilang) |
| Tulis indeks gagal (C06) | terkirim, indeks basi, tanpa duplikat | sama; run berikutnya tanpa delete untuk kunci yang sudah tidak ada |
| Baca ulang indeks gagal / indeks rusak | — | indeks lama dipertahankan, dilaporkan |
| Pesan forum masuk saat cron berjalan | 1 hilang, 6 yatim | 0 hilang, 0 yatim (semua sampai paling lambat run berikutnya) |
| Penerima baru masuk indeks saat cron berjalan | yatim | dipertahankan |
| Saklar global `mati` (eksplisit) | digest dibuang | sama (perilaku disengaja); `sent` 0 |
| Konfigurasi hilang / tidak terbaca | tidak ditekan | sama (tidak dianggap penekanan) |
| Penerima memilih `mati` | dilewati, digest dibuang | sama; jumlah tetap cocok |

## 4. Risiko yang masih ada (tidak diklaim aman)

- **Bukan compare-and-delete atomik.** Entri yang ditulis di antara baca ulang dan delete tetap hilang (R13,
  dikarakterisasi).
- Hal yang sama berlaku untuk penerima yang ditulis ulang di antara baca ulang indeks dan penulisan indeks.
- **KV konsisten secara eventual** (antar-PoP sekitar 60 detik). Baca ulang lewat raw binding melewati cache isolate,
  tetapi tidak menghapus jendela konsistensi.
- **Duplikat:**
  - fallback `Ze` (batch terkirim lalu koneksi putus → kirim ulang satu per satu; R04);
  - digest yang berubah dikirim ulang beserta entri lama;
  - kegagalan setelah kirim (delete gagal, berhenti sebelum cleanup, hasil ambigu) → dikirim ulang besok;
  - cron yang tumpang tindih (R24; MCFITUR-38).
- Tidak ada exactly-once.

## 5. Retensi (tidak diubah)

- Maksimal 50 entri.
- TTL 7 hari: **diperbarui setiap kali `Xn` melakukan enqueue** (terverifikasi R19). Cron tidak pernah menulis ulang
  `digest:*`.
- Digest penerima yang gagal terus akan dicoba setiap hari selama masih ada enqueue (TTL terus diperbarui). Bila tidak
  ada enqueue lagi, digest kedaluwarsa 7 hari setelah enqueue terakhir.
- Tidak ada batas jumlah percobaan dan tidak ada klaim "maksimal 7 kali".
- Penolakan permanen dan optimasi fallback email: MCFITUR-37.
- Batas 25 baris tampilan dan "25 entri tertua" tidak berubah (R21).

## 6. Resource (mock; porsi digest = run dengan digest dikurangi run indeks kosong; raw binding)

| Workload | KV get sebelum → sesudah | put | delete | Gmail |
|---|---|---|---|---|
| 1 penerima | 4 → 6 | 1 → 1 | 1 → 1 | 1 → 1 |
| 5 penerima | 12 → 18 | 1 → 1 | 5 → 5 | 1 → 1 |
| 28 penerima | 58 → **87 (+29)** | 1 → 1 | 28 → 28 | 1 → 1 |
| 28 × 50 entri | 58 → 87 | 1 → 1 | 28 → 28 | 1 → 1 |
| 28, delete gagal di #14 | 16 → 87 | 1 → 1 | 15 → 28 (1 gagal) | 0 → 1 (28 terkirim, dulu 0) |
| 28, 2 ditolak | 58 → 85 | 1 → 1 | 28 → 26 | 1 → 1 |
| 28, Gmail mati | 58 → 59 | 1 → 1 | 28 → 0 | 29 → 29 (fallback `Ze` tidak berubah) |
| A10 `cron-digest-14-success` | 38 → 53 | 2 → 2 | 14 → 14 | sama |
| A10 `cron-digest-14-two-read-failures` | 36 → 49 | 2 → 2 | 12 → 12 | sama |

- Jalur normal: +1 baca ulang per penerima yang di-cleanup, +1 baca ulang indeks.
- Tidak ada tulis KV tambahan, kunci baru, request Gmail tambahan, maupun retry atau delay.
- 7 workload A10 lainnya identik.
- Ekspektasi yang diperbarui:
  - `alat-uji/mcfitur35a/resource-expectations.json`: section baru `mcfitur37a`, hanya dipakai A10 untuk artifact
    MCFITUR-37A; nilai dasar tidak berubah;
  - `alat-uji/mcfitur34/resource-baseline.json`: `cronDailyDigest.kvReads` budget 38 → 53, dengan catatan `change`.
- Ini angka sintetis, bukan klaim produksi.

## 7. Bukti regresi

- **A10 diperluas** (tanpa A12):
  - +36 skenario `R01`–`R24` (140 cek, `alat-uji/mcfitur35a/digest-reliability.mjs`, model Gmail per penerima
    `gmail-model.mjs`);
  - `MUT-37A-mutants`: 9 mutan, semuanya terdeteksi oleh skenario yang menargetkannya;
  - C07 dengan ekspektasi aktif baru; C06 tidak berubah dan tetap lulus;
  - allowlist privasi + `sendFail`, `deleteFail`.
  - Total: 83 skenario / 341 cek / 63 asersi resource.
- **Evidence A10** wajib memuat dan meluluskan setiap ID skenario 37A, `MUT-37A-mutants`, C06 dan C07
  (`DIGEST_37A_REQUIRED`). T5.5 menambah dua kasus penolakan.
- **Silang:** skenario yang sama dijalankan terhadap artifact baseline `58074722…`; 23 dari 36 gagal di sana
  (R01 hanya karena hitungan baca ulang).
- **verify-all penuh:** lihat §9.

## 8. Rollback

- Kode: kembalikan `src/legacy/14-legacy-t.js` (salinan sebelum perubahan: sha256 `4ba59c5a…`) beserta file harness di
  daftar perubahan, ke `development` `d048ad3`, lewat Git dengan approval.
- Data: format dan kunci tidak berubah, jadi rollback aman dua arah. Digest yang disimpan oleh versi baru akan
  dikirim oleh versi lama pada run berikutnya.
- Produksi: tidak ada deployment. Setelah rilis yang disetujui, rollback lewat Cloudflare *Deployments → Rollback*.

## 9. Status gerbang dan blocker

**verify-all penuh**, run `2026-12-08T122220373Z-16168` (Node v24.14.0, artifact `306a2c56…`):
**13 PASS / 2 FAIL (A4, A9) / 0 NOT RUN / 1 NOT APPLICABLE** — gerbang **belum** hijau.

- **Lulus:**
  - Track H tidak berubah: H1 17/17, H2 27/27, **H3 666/0/23**, H4 13/13.
  - A1, A2 22/22, A3 31/0/0.
  - A5 34/156; polling MCFITUR-36 25/48/6.
  - A6 101 asersi, improved 0.
  - A7 (CH-01 tetap BROWSER PENDING).
  - A8 30/30.
  - **A10 83/83 skenario, 341 cek, 63 asersi resource.**
  - A11 41/41.
- **A4:** 556 lulus + 10 divergensi terdeklarasi yang sah + **1 gagal**. Yang gagal adalah HC24 (`test-t2c` "no new delays /
  retries; exactly one new raw KV get call"). Deklarasinya ada (MCFITUR-35A), tetapi ekuivalennya **AE-NOTIF-READS gagal**
  pada kandidat, sehingga divergensi itu tidak boleh diterima. Tidak ada asersi historis **lain** yang berubah. Tidak ada
  divergensi baru yang dibutuhkan, dan tidak ada yang didaftarkan.
- **A9:** 50/51. T3.16 mensyaratkan AE-NOTIF-READS lulus pada artifact aktif. Mutan-mutan negatifnya sendiri tetap ditolak.

**Akar blocker (satu): AE-NOTIF-READS** (`alat-uji/mcfitur34/active-equivalents.mjs` + `alat-uji/mcfitur35a/runtime-reads.mjs`)
mengunci dua hal yang secara sengaja diubah oleh desain A+B yang disetujui:
1. *Sumber:* setiap `.MC_KV.get(` di luar referensi harus berada di dalam `mc35ReadList`. `Qn` baru membaca snapshot
   mentah dengan `a.MC_KV.get` (+1). Selain itu, baca ulang lewat `k.get(...)` (`k = a.MC_KV.raw || a.MC_KV`)
   **tidak terlihat** oleh pola statis ini (titik buta, dilaporkan jujur; tidak dimanfaatkan).
2. *Runtime:* `cron-digest-14-success` harus sama dengan ekspektasi pra-37A (38 get). Kandidat: 53 (baca ulang yang
   disetujui).

Ekuivalen ini **tidak diubah** di fase ini: memperlonggarnya tanpa approval sama dengan melemahkan gerbang.

**Usulan (butuh approval eksplisit), tidak melemahkan:**
- (a) `notifReadsSource`: hanya bila artifact memuat `Qn` MCFITUR-37A, izinkan **tepat** +1 `.MC_KV.get(` di dalam
  badan `Qn`. Tutup titik buta dengan mewajibkan tepat 2 baca ulang `k.get(` di `Qn`, dengan
  `k = a.MC_KV.raw || a.MC_KV`, tanpa konstruksi delay atau retry di `Qn`. Aturan lama tetap berlaku untuk artifact
  tanpa `Qn` 37A, sehingga T3.8 pada artifact kanonik tidak berubah.
- (b) `runtime-reads.mjs`: untuk artifact 37A, pakai section `mcfitur37a` di `resource-expectations.json` (nilai yang
  sama dengan A10). Cek jalur gagal "setiap kunci dibaca paling banyak sekali" (Xn) tetap tidak berubah.
- (c) Tambah satu mutan T3.16: baca ulang ke-3 di `Qn` harus ditolak.

Tanpa (a) dan (b), gerbang tidak dapat hijau untuk desain A+B.

## 10. Phase 3 — penyelesaian gerbang (`MCFITUR-37A-PHASE-3-OWNER-APPROVAL`)

**Kandidat aplikasi tidak berubah.** `dist/worker.js` sha256
`306a2c569208dbaebb3020e481a33f16750a9d001cc3773919e8beac0ae3bac3`, 1.371.268 byte (sebelum dan sesudah perubahan
tooling). `src/legacy/14-legacy-t.js` sha256 `16ff7fa4ba7dfb77b8a966b6d68eb127a8d4623764325eb38f0dfc7228ea0224`. Diff
aplikasi tetap hanya di `Qn`.

**AE-NOTIF-READS (diperluas secara sempit):**
- `alat-uji/mcfitur35a/digest-profile.mjs` (baru) menentukan profil dari bukti sumber, bukan dari komentar:
  - Tanpa akses `.MC_KV.raw` atau `k.get(` di `Qn` → `pre-37a`, aturan lama tidak berubah (kanonik, 35A, 36).
  - Dengan signature itu → `mc37a`, yang **valid hanya bila**:
    - sha256 badan `Qn` = `APPROVED_QN_SHA256` (`1ec41497…`);
    - tepat 1 `a.MC_KV.get("digest:" + n)` dan tepat 2 `k.get(` (`"digest:" + n` sebelum delete, `"digestidx"` sebelum
      tulis indeks) pada `k = a.MC_KV.raw || a.MC_KV`;
    - tepat 3 `.get(` (di luar `snap.get`);
    - masing-masing tepat 1 `mc35ReadList`, delete, `Ze`, dan `mc35Put`;
    - tanpa delay atau retry;
    - tidak ada `.raw` atau `k.get(` di luar `Qn`.
  - Profil `mc37a` yang tidak valid = error, tidak pernah fallback ke aturan yang lebih longgar.
- `notifReadsSource`: hanya untuk profil `mc37a` yang valid, +1 raw get diatribusikan ke `Qn`. Semua aturan lain tetap:
  `mc35ReadList`, delay, `M`/`U`/`mc31IsStrictKey`/`mc31MS`, dan aturan strict.
- `runtime-reads.mjs`, untuk profil `mc37a`:
  - `cron-digest-14-success` memakai ekspektasi `mcfitur37a`;
  - ekspektasi itu sendiri divalidasi terhadap nilai dasar: get = dasar + 1 per delete + 1 indeks, sedangkan put, delete
    dan net (Gmail, token, push) identik;
  - request Gmail, token dan push yang terukur dicek sama.
- A10 (`test-notif-integrity.mjs`) memakai profil yang sama untuk override resource; marker komentar `MC37A_MARK`
  dihapus.
- T3.16 mendapat 4 mutan baru:
  - baca ulang ke-3;
  - raw get tambahan di `Qn`;
  - delay di `Qn`;
  - `.raw.get` di luar `Qn`.

  Masing-masing ditolak oleh aturan sumber dengan alasan spesifik. Total 10/10 mutan ditolak. T3.8 (artifact kanonik)
  tidak berubah.
- Hasil terfokus:
  - kandidat: sumber OK, runtime 19/19;
  - artifact pra-37A `58074722…`: sumber OK (profil `pre-37a`), runtime 16/16 (sama seperti sebelumnya);
  - `worker-v2-MCFITUR-31.js`: OK.

**Review kontrak pengiriman (+6 skenario, +21 cek; total fokus 42 skenario / 161 cek; 9/9 mutan terdeteksi):**
- `R06` + 3 varian: entri `failed` tanpa `to`, entri `null`, dan entri ganda dengan jumlah tidak cocok → semua digest
  disimpan.
- `R06d`: entri ganda yang konsisten → hanya penerima itu yang disimpan, 13 lainnya dibersihkan.
- `R18b`: opt-out pribadi tidak dihitung sebagai terkirim (`sent` 12, `sendFail` 1).
- `R18c`: alamat tidak valid dibuang seperti sebelumnya (aturan lama), tidak dihitung sebagai terkirim (`total` 15,
  `sent` 13).
- Pada artifact baseline, keenam skenario baru gagal (diskriminatif).
- Hasil A10: 89/89 skenario, 362 cek, 63 asersi resource.
- Tes transisi: 51/51.

**Terminologi** (`resource-baseline.json` adalah baseline Track A aktif, tidak di-pin hash; hanya teks rationale
`digestDelivery` yang diubah, nilainya tetap): "One successful delivery per eligible recipient under the tested
normal-path conditions … Duplicate delivery remains possible during ambiguous delivery outcomes, cleanup failures,
interruptions, or concurrent executions."

Yang dibedakan:
- **Sukses API Gmail:** `Ze` melaporkan sukses. Ini bukan bukti sampai ke inbox.
- **Penekanan disengaja:** global `mati`, opt-out pribadi, alamat tidak valid.
- **Gagal atau tidak pasti:** digest disimpan.
- **Cleanup sukses:** baca ulang sama dengan snapshot, lalu delete.

Tidak ada klaim exactly-once, inbox terjamin, cleanup atomik, atau keamanan konkurensi penuh.

**verify-all penuh Phase 3: BELUM SELESAI.** Proses dihentikan oleh sistem karena memori menipis. Sebelum dihentikan:
H1 17/17, H2 27/27, **H3 666/0/23**, H4 13/13, A1 (`306a2c56…`), A2 22/22, A3 31/0/0,
**A4 556 + 11 divergensi terdeklarasi / 0 gagal / 20 skip, ekuivalen 10/10**, A5 34/156 + polling 25/48/6, A6 101,
A7, dan A8 30/30 semuanya PASS. **A9, A10, A11 dan P1 belum dijalankan dalam run penuh**; A9 dan A10 lulus secara
terfokus. Tidak ada run id lengkap. Gerbang belum boleh dianggap lulus.

## 11. Verifikasi akhir (`MCFITUR-37A-FINAL-VERIFICATION-OWNER-APPROVAL`)

- **Run lengkap:** `node scripts/verify-all.mjs --track all`, dijalankan manual oleh developer. Run id
  `2026-12-08T134639428Z-12672`, Node v24.14.0, durasi 764 detik.
  - Evidence: `alat-uji/mcfitur34/work/verify-all.json`.
  - Hasil: **15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE (P1)**, `ok: true`, `policyErrors` [],
    `isolationErrors` [], `inputsUnchanged: true` (109 file input).
  - Exit code tidak tercatat langsung (`tmp/mc37a/final-verification.log` hanya berisi `stdout is not a tty`, dari
    percobaan sebelumnya). Karena verify-all keluar dengan `report.ok ? 0 : 1`, `ok: true` berarti exit 0.
  - Run Phase 3 sebelumnya yang dihentikan karena memori **tidak** dipakai sebagai bukti.
- **Artifact:** `306a2c569208dbaebb3020e481a33f16750a9d001cc3773919e8beac0ae3bac3`, 1.371.268 byte.
  `src/legacy/14-legacy-t.js` `16ff7fa4…0224`. Tidak ada file input yang berubah sejak run dimulai (cek mtime, jumlah
  sama 109).
- **Per tahap:**
  - H1 17/17, H2 27/27, **H3 666/0/23**, H4 13/13.
  - A1, A2 22/22, A3 31/0/0.
  - **A4** 556 + 11 divergensi terdeklarasi / 0 gagal / 20 skip, **ekuivalen 10/10**.
  - A5 34/156 + polling 25/48/6.
  - **A6 101 asersi.**
  - A7 (CH-01 tetap browser-pending).
  - A8 30/30.
  - **A9 51/51**, termasuk T3.16: lulusnya mensyaratkan semua 10 mutan ditolak.
  - **A10 89/89, 362 cek, 63 asersi resource.**
  - A11 41/41, 208 cek, mutan 4/4.
- **Evidence A10:**
  - terikat ke run id dan artifact ini; `notifIntegrityEvidenceErrors` = [] (termasuk `DIGEST_37A_REQUIRED`);
  - digest 37A: 42/42 skenario, 161 cek;
  - `MUT-37A-mutants`: profil valid + 9/9 mutan;
  - C06 dan C07 lulus.
- **Evidence A11:** terikat ke run dan artifact.
- **Catatan A5 (bukan blocker):** `alat-uji/mcfitur36/work/polling-results.json` ditimpa oleh tes negatif dalam run
  yang sama (artifact sementara `presence-on`). A5 memvalidasi evidence-nya sendiri pada saat tahap A5 berjalan
  (`freshJson` + `pollingEvidenceErrors`), jadi hasil PASS-nya tetap sah. Perilaku ini sudah ada sebelum 37A.
- **Dokumen:** `docs/` tidak termasuk fingerprint input verify-all, sehingga pembaruan dokumen ini tidak memerlukan
  run ulang.
