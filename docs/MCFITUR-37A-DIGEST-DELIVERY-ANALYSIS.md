# MCFITUR-37A — Analisis keandalan pengiriman digest (Phase 0–1, DRAFT)

Status: **Analysis Completed — Waiting for Approval** (8 Des 2026). Analisis saja. Tidak ada perubahan pada sumber
aplikasi, tes historis, gerbang wajib, konfigurasi produksi, maupun aturan notifikasi. Branch
`fix/mcfitur-37a-digest-delivery-reliability` (dari `development` `d048ad3`).

Baseline: artifact `58074722…0fa9` (1.368.637 byte, = MCFITUR-36 di `development`/`main`). verify-all penuh run
`2026-12-08T113010489Z-7240` (Node v24.14.0, zlib 1.3.1-e00f703): **15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE**.

Bukti analisis: `alat-uji/mcfitur37a/analyze-digest.mjs` (tes analisis, **bukan** stage wajib, tidak dipanggil verify-all).
Hasil disimpan di `alat-uji/mcfitur37a/work/digest-analysis.json` (git-ignored). Semua angka berasal dari **mock**
(KV, jaringan, Gmail), memakai data sintetis, dan **tidak ada email nyata**.

## 1. Siklus hidup digest saat ini (terverifikasi di kode `src/legacy/`)

| # | Langkah | Lokasi | KV | Eksternal | Gagal → |
|---|---|---|---|---|---|
| 1 | Notifikasi dibuat (`Q`) | `20-notifications-Q.js` | `notif:*` get/put per penerima | push | riwayat in-app terpisah dari digest |
| 2 | Pilih mode (`Mr`) | `14-legacy-t.js:2` | get `notifcfg` (`mc30Off`), `nmail:<email>`, `notifcfg` | — | default `langsung` |
| 3 | Enqueue (`Xn`, mode `harian`) | `14-legacy-t.js:34-73` | get + put `digest:<email>` (maks. 50 entri, TTL 7 hari) | — | gagal baca/tulis → dilewati + dihitung (MCFITUR-35A) |
| 4 | Daftar indeks | `14-legacy-t.js:64-69` | get `digestidx`; put bila penerima belum ada (maks. 500, TTL 7 hari) | — | entri tanpa indeks = yatim sampai enqueue berikutnya / kedaluwarsa |
| 5 | Cron harian `0 0 * * *` (07:00 WIB) | `29-default-handler-Hc.js:26` → `Qn` | — | — | exception `Qn` → `.catch` → catatan health `Va` saja |
| 6 | Baca indeks + digest | `14-legacy-t.js:80-94` | get `digestidx`, get `digest:*` per penerima | token Google (via `connected`) | gagal/rusak → disimpan (MCFITUR-35A) |
| 7 | **Hapus digest (di dalam loop, SEBELUM kirim)** | `14-legacy-t.js:95` | delete `digest:*` | — | **exception tidak ditangkap → `Qn` berhenti** |
| 8 | Tulis indeks = `keep` (SEBELUM kirim) | `14-legacy-t.js:98` | put `digestidx` (TTL 7 hari) | — | `idxWriteFail` (indeks basi) |
| 9 | Ringkasan `mc35Report` (`sent` = jumlah email *disusun*, bukan terkirim) | `14-legacy-t.js:99` | — | — | — |
| 10 | Kirim (`Ze`) — hasilnya **diabaikan** (`.catch(() => {})`) | `14-legacy-t.js:100`, `05-mc30-email-switch.js:12-53` | get `notifcfg`, `nmail:*` per penerima, `google_account` | Gmail batch (>3 pesan, per 40) atau kirim tunggal | gagal → email hilang (digest sudah dihapus) |

Detail `Ze` (dipakai 8 pemanggil lain — **tidak** boleh diubah dalam lingkup ini):
- Bila notifikasi dimatikan global (`mati`), `Ze` tidak mengirim apa pun.
- Penerima dengan `nmail` `mati` dilewati, dan alamat yang tidak valid (`we`) dibuang tanpa dicatat.
- Bila request batch melempar exception atau berstatus non-2xx, ke-40 pesan dalam batch itu dikirim ulang satu per satu.
  Kalau batch sebenarnya sudah terkirim, hasilnya **email ganda**.

## 2. Akar masalah C07 (terverifikasi)

`Qn` (`src/legacy/14-legacy-t.js:89-100`) **menghapus setiap `digest:*` di dalam loop sebelum email dikirim**, dan
`await a.MC_KV.delete?.(...)` tidak dilindungi try/catch. Delete yang gagal (melalui wrapper `Ui.delete`,
`27-legacy-mc-lbdef.js:636`, exception KV mentah diteruskan) menghentikan `Qn` sebelum indeks ditulis dan sebelum `Ze`.
Akibatnya:
- Email yang sudah disusun (`t`) dibuang.
- Digest yang terhapus sebelum titik gagal hilang tanpa terkirim.
- Indeks tetap memuat entri basi. Run berikutnya membaca kunci yang hilang sebagai `[]`, jadi tidak ada email untuk entri itu.

Akar yang lebih umum, yang sama-sama menimbulkan F04, F05, F08b dan F09:
1. **Cleanup sebelum delivery.** Digest dihapus dan indeks direset sebelum ada bukti pengiriman.
2. **Hasil pengiriman diabaikan.** `Ze` mengembalikan `{ sent, failed[] }`, tetapi `Qn` tidak memakainya.

## 3. Hasil reproduksi (mock, artifact `58074722…`, run analisis `standalone-32860`)

| ID | Skenario | Hasil terukur | Jenis |
|---|---|---|---|
| F00 | 14 penerima, sukses | 14 terkirim, 0 ganda, digest & indeks kosong | referensi |
| F01 | baca indeks gagal | 0 kirim, semua tetap (MCFITUR-35A) | aman |
| F02 | 2 digest gagal dibaca | 12 terkirim, 2 disimpan & tetap di indeks | aman |
| F03 | 1 digest bukan array, 1 JSON rusak | 12 terkirim, 2 disimpan | aman |
| F04 | Gmail gagal total (batch 503 + fallback 500) | **0 terkirim, 14 digest hilang**; 29 request HTTP / 28 percobaan pesan | deterministik — **data hilang** |
| F05 | batch 200, 2 bagian ditolak | 12 terkirim, **2 hilang** | deterministik — **data hilang** |
| F06 | batch terkirim lalu koneksi putus (ambigu) | **28 terkirim = 14 penerima dapat email ganda** (fallback `Ze`) | hasil eksternal ambigu — **duplikat** |
| F06b | kirim tunggal terkirim lalu koneksi putus | 3 terkirim, 0 ganda (dicatat gagal, tidak diulang) | ambigu, aman |
| F07 | delete gagal di posisi 0 / 4 / 13 | run gagal: 0 kirim; **hilang 0 / 4 / 13**; sisanya terkirim run berikutnya | deterministik — **C07** |
| F08 | tulis indeks gagal (C06) | 14 terkirim; indeks basi; run berikutnya 0 ganda | aman (tanpa duplikat) |
| F08b | tulis indeks gagal + Gmail gagal | **14 hilang**; ringkasan tetap `sent: 14` | deterministik — **data hilang + laporan menyesatkan** |
| F09 | invocation berhenti setelah loop hapus, sebelum kirim | **14 hilang** | interupsi (CPU/wall limit) |
| F10 | cron diulang 2 menit kemudian | run kedua 0 email | aman |
| F11 | pesan forum masuk saat `Qn` berjalan | penerima 6–13 menerima; **penerima 5 hilang** (entri baru terhapus); **penerima 0–4 dan 20 yatim** (digest ada, indeks direset ke `[]` oleh `Qn`) | konkurensi |
| F12 | dua cron tumpang tindih (isolate sama) | **14 penerima dapat email ganda** | konkurensi |
| F13 | TTL | `digest:*` 604800 s; `digestidx` 604800 s (`Xn` dan `Qn`) | karakterisasi |
| F14 | notifikasi dimatikan global saat cron | 0 kirim; digest **dihapus** dan indeks direset | aturan bisnis saat ini |
| F15 | 1 penerima, 50 entri | email hanya menampilkan **25 entri tertua** (`t.slice(0,25)`); 25 lainnya dibuang bersama digest | aturan tampilan saat ini (di luar lingkup) |

Catatan:
- Riwayat notifikasi **in-app** (`notif:*`) tidak terpengaruh. Yang hilang hanya **email ringkasan**.
- F11 dan F12 diuji dalam satu isolate. Di produksi, eksekusi berjalan di isolate atau PoP berbeda, ditambah
  konsistensi akhir KV (≈60 detik). Pola risikonya sama, tetapi waktunya tidak terukur.
- Apakah dua cron `0 0 * * *` benar-benar bisa tumpang tindih di Cloudflare: **ASUMSI, tidak diverifikasi**.
  F12 hanya menunjukkan akibatnya bila hal itu terjadi.
- TTL tidak dimodelkan oleh mock (kedaluwarsa diturunkan dari kode). `digest:*` hanya diperbarui TTL-nya oleh `Xn`. Bila
  cron gagal ≥ 7 hari berturut-turut, digest kedaluwarsa tanpa terkirim.

## 4. Pengukuran resource (mock; porsi digest = run dengan digest dikurangi run dengan indeks kosong)

| Workload | KV get | KV put | KV delete | Request HTTP Gmail | Percobaan pesan | Terkirim |
|---|---|---|---|---|---|---|
| 1 penerima (3 entri) | 4 | 1 | 1 | 1 (tunggal) | 1 | 1 |
| 5 penerima | 12 | 1 | 5 | 1 (batch) | 5 | 5 |
| 28 penerima | 58 | 1 | 28 | 1 | 28 | 28 |
| 28 penerima × 50 entri | 58 | 1 | 28 | 1 | 28 | 28 |
| 28, delete gagal di #14 | 16 | 1* | 15 (1 gagal) | 0 | 0 | 0 |
| 28, 2 ditolak Gmail | 58 | 1 | 28 | 1 | 28 | 26 |
| 28, Gmail mati | 58 | 1 | 28 | **29** | **56** | 0 |
| 28, putus setelah terkirim | 58 | 1 | 28 | **29** | **56** | **56 (28 ganda)** |

\* `put` pada baris delete gagal berasal dari catatan health cron (`Va`), bukan dari kunci digest.

- Pola biaya: per penerima **2 get** (`digest:*` + `nmail:*`) dan **1 delete**. Tetap per run: ±2 get, 1 put `digestidx`,
  1 refresh token, dan 1 batch Gmail per 40 penerima.
- Jumlah entri per penerima tidak menambah operasi.
- Amplifikasi akibat kegagalan saat ini ada di Gmail: fallback per pesan menggandakan request (29 request, 56 percobaan).
  KV tidak teramplifikasi.
- Ini angka sintetis. Penghematan atau biaya produksi **tidak diklaim**.

## 5. Alternatif desain

Ketiga desain tanpa kunci baru di A–B. Tidak ada exactly-once (KV tidak transaksional), tidak ada perubahan `Ze`,
penerima, frekuensi, atau preferensi.

### Desain A — "kirim dulu, hapus menurut hasil" (minimal)
- **Cara kerja.**
  - `Qn` membaca indeks dan digest, lalu menyusun email **tanpa** menghapus apa pun.
  - `Ze` dipanggil dan hasilnya dipakai: penerima di `failed[]`, atau seluruh batch bila `Ze` melempar exception,
    digest-nya **disimpan** dan tetap di indeks.
  - Digest penerima lain dihapus. Setiap delete ditangkap: delete yang gagal → penerima tetap di indeks.
  - Indeks ditulis **setelah** kirim: `keep ∪ failed ∪ deleteFailed`.
  - Ringkasan memakai jumlah terkirim yang sebenarnya, plus counter `sendFail` dan `deleteFail` (bebas PII).
- **Mencegah:** C07/F07, F04, F05, F08b, F09 (kehilangan berubah menjadi kemungkinan duplikat).
- **Tetap mungkin terjadi:**
  - duplikat F06 (fallback `Ze`);
  - duplikat F12;
  - interupsi **setelah** kirim dan sebelum cleanup → seluruh run terkirim ulang besok (duplikat, bukan hilang);
  - delete gagal setelah terkirim → penerima itu dapat duplikat besok;
  - F11: jendela waktunya **lebih lebar** (mencakup durasi panggilan Gmail);
  - alamat yang terus ditolak dicoba ulang 1× per hari selama masih ada enqueue (dibatasi 50 entri dan TTL 7 hari).
- **Biaya KV jalur sukses:** identik dengan saat ini (get/put/delete sama). Jalur gagal: tanpa operasi tambahan; digest
  yang disimpan dikirim ulang 1× per hari (tanpa retry di run yang sama, tanpa retry storm).
- **Risiko duplikat:** naik pada kegagalan ambigu (memang disengaja: duplikat lebih baik daripada hilang). **Risiko
  hilang:** turun.
- **Kompatibilitas data:** format `digest:*` dan `digestidx` tidak berubah; data lama langsung terbaca; tanpa migrasi.
- **Kompleksitas:** kecil (satu fungsi, `Qn`). **Rollback:** kembalikan `Qn`; data tetap kompatibel dua arah.

### Desain B — A + pengaman snapshot (konkurensi enqueue)
- **Cara kerja tambahan.**
  - Sebelum cleanup, `digest:*` dibaca ulang **melewati cache isolate** (`MC_KV.raw`).
  - Bila isinya sama dengan snapshot → delete.
  - Bila ada entri baru → simpan hanya entri baru (put, TTL 7 hari).
  - Bila isinya tidak dapat dibandingkan → simpan apa adanya dan tetap di indeks.
  - Indeks dibaca ulang (raw) lalu digabung: `(indeks terkini − yang selesai) ∪ keep ∪ gagal`.
- **Mencegah tambahan:** sebagian besar F11 (entri yang masuk saat cron berjalan tidak dihapus dan tidak menjadi yatim).
- **Tetap mungkin:** konsistensi akhir KV (≈60 detik, beda PoP) dan F12.
- **Biaya tambahan:** +1 get per penerima, +1 get indeks per hari (28 penerima: +29 get/hari), dan sesekali 1 put.
- **Kompleksitas:** sedang (perbandingan entri). Format data tidak berubah.

### Desain C — pelacakan hasil pengiriman / lease (kunci baru)
- **Cara kerja.** Kunci baru, misalnya `digestsent:<tanggal>:<email>` (TTL 2 hari), ditulis setelah terkirim dan dicek
  sebelum kirim. Ditambah lease `digestlock` (TTL beberapa menit) untuk mengurangi cron yang tumpang tindih.
- **Mencegah tambahan:** sebagian duplikat F09, F12 dan "delete gagal setelah terkirim".
- **Tetap mungkin:**
  - duplikat F06 (berada di dalam `Ze`);
  - lease KV bukan lock sungguhan (konsistensi akhir);
  - jendela antara terkirim dan marker ditulis.
- **Biaya tambahan:** +N put dan +N get per hari (28 penerima: ±28 put, 28 get), +2 op lease.
- **Kunci dan format baru, TTL baru → wajib approval.** Kompleksitas lebih tinggi; rollback meninggalkan kunci baru
  sampai kedaluwarsa.

## 6. Rekomendasi

**Desain A**, dengan opsi B sebagai keputusan pemilik.
- A menutup semua kehilangan deterministik (C07, Gmail gagal, penolakan sebagian, interupsi sebelum kirim) tanpa kunci
  baru dan tanpa biaya KV tambahan di jalur sukses.
- Trade-off utama: pada kegagalan ambigu, A memilih **kemungkinan duplikat 1×** daripada kehilangan. Ini perubahan
  kebijakan pengiriman dan butuh approval.
- B layak bila kehilangan entri saat ada pesan masuk sekitar 07:00 WIB dianggap penting. Biayanya ±29 get/hari.
- C tidak direkomendasikan sekarang: menambah kunci dan tulis harian, dan tetap tidak memberi exactly-once.

## 7. File aplikasi yang diusulkan berubah

- `src/legacy/14-legacy-t.js` — hanya fungsi `Qn` (A), plus helper kecil untuk B.
- Tidak berubah: `Ze` (`05-…`), `Xn`, `Q`, `Mr`, `Yn`, `mc35*` (kecuali bila counter laporan baru disetujui; `mc35Report`
  tidak perlu diubah), handler cron, aset frontend.

## 8. Strategi tes yang diusulkan (tanpa stage wajib baru)

- **Track H:** tidak tersentuh (suite MCFITUR-31 tidak menguji `Qn`). Diverifikasi ulang di verify-all; divergensi
  historis baru yang muncul dilaporkan dan **tidak** dideklarasikan tanpa approval.
- **A10 (MCFITUR-35A):** perluas `test-notif-integrity.mjs` dengan skenario digest 37A (F04–F09, F11; F12 sebagai
  karakterisasi), plus mutan (hapus sebelum kirim, abaikan `failed[]`, tanpa try/catch delete, indeks ditulis sebelum kirim).
- **Ekspektasi C07** saat ini mengunci perilaku lama. Setelah perbaikan, ekspektasi itu harus diganti secara eksplisit
  dan direview (approval). Bukti lama tetap terdokumentasi.
- **Privasi:** daftar key ringkasan yang diizinkan (`PRIV-failure-logs`) perlu `sendFail` dan `deleteFail`. Ini perubahan
  tes yang butuh approval.
- **Resource:** jalur sukses A wajib identik (A6 `cronDailyDigest`; A10 `cron-digest-14-*` 38 get / 2 put / 14 delete).
  B menaikkan get, sehingga ekspektasi resource harus diperbarui dengan approval dan tidak boleh otomatis.
- **Known issues:** C07 tetap tercatat sebagai bukti historis; status hanya berubah setelah perbaikan diverifikasi.
- **Identitas:** bukti A10 tetap terikat pada run id dan sha artifact (`alat-uji/mcfitur35a/evidence.mjs`).

## 9. Risiko yang tersisa

- Duplikat pada kegagalan ambigu (`Ze` fallback) tetap ada, kecuali `Ze` diubah di MCFITUR-37 (milestone terpisah).
- Konsistensi akhir KV dan cron yang tumpang tindih (MCFITUR-38).
- Alamat yang ditolak permanen dicoba ulang setiap hari selama masih ada enqueue (bounded).
- Ringkasan email hanya menampilkan 25 entri tertua dari maksimal 50 (F15) — aturan tampilan saat ini, di luar lingkup.

## 10. Keputusan yang dibutuhkan dari pemilik

1. Kebijakan: "lebih baik kemungkinan email ganda daripada email hilang" pada kegagalan ambigu (Desain A).
2. Desain A saja, atau A + B (+±29 get/hari untuk 28 penerima).
3. Saat notifikasi dimatikan global pada waktu cron (F14): tetap menghapus digest (perilaku sekarang, direkomendasikan)
   atau menyimpannya.
4. Penerima yang ditolak Gmail: dicoba ulang tiap hari (direkomendasikan, bounded) atau dibuang.
5. Counter laporan baru (`sendFail`, `deleteFail`) dan perubahan daftar key privasi A10.
6. Penggantian ekspektasi C07 dan ekspektasi resource bila B dipilih.

## 11. Perkiraan lingkup implementasi (setelah approval)

- **Desain A:** ±30–50 baris di `Qn`; ±8–10 skenario A10 baru plus 4 mutan; penyesuaian C07 dan daftar privasi;
  dokumentasi. Perkiraan 1 sesi.
- **+ Desain B:** +±40 baris dan +4–6 skenario; pembaruan ekspektasi resource.
