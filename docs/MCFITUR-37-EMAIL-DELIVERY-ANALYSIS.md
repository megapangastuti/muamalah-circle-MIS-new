# MCFITUR-37 — Analisis pengiriman email notifikasi (Phase 0–1)

Status: **Analysis Completed — Waiting for Approval** (8 Des 2026). Tidak ada perubahan kode aplikasi. Branch
`perf/mcfitur-37-email-delivery-optimization` dari `development` `2dee90c`. Belum di-stage atau di-commit.

## 0. Repositori dan baseline

- **Remote:**
  - `origin/development` = `2dee90c` (merge PR #26 MCFITUR-37A; tree identik dengan commit `309589e`).
  - `origin/main` = `acb5b75`.
- **Sinkronisasi:** `development` lokal di-fast-forward. Branch baru dibuat dari `2dee90c`. Working tree bersih.
- **PR #26:** di-merge 8 Des 2026 14:29 UTC **tanpa review yang tercatat** di GitHub (dicatat, tidak diubah).
- **CI hosted:** di `development` saat diperiksa, run untuk merge #26 masih berjalan; run sebelumnya sukses. PR #26
  sendiri lulus `verify-all (generated artifact)`.
- **Baseline:** build `dist/worker.js` sha256 `306a2c569208dbaebb3020e481a33f16750a9d001cc3773919e8beac0ae3bac3`,
  1.371.268 byte (Node v24.14.0, zlib 1.3.1-e00f703).
- **verify-all penuh** run `2026-12-08T143208082Z-17556` pada tree bersih `2dee90c`: **15 PASS / 0 FAIL / 0 NOT RUN /
  1 NOT APPLICABLE**, **exit 0 teramati langsung**.
  - H3 666/0/23; A9 51/51; A10 89/89 dan 362 cek; `inputsUnchanged: true` (109).
  - Evidence lama (run 37A) tidak dipakai ulang: run itu dibuat pada tree kotor di commit lain.

## 1. Pemanggil `Ze` — **9 titik panggil** (bukan 8)

`Ze(google, env, messages)` ada di `src/legacy/05-mc30-email-switch.js:12`.

**Ringkasan:**

| # | Lokasi | Pemicu | Hasil dipakai? | Pesan gagal dapat dipulihkan? |
|---|---|---|---|---|
| 1 | `_n` (`08-legacy-fn-object.js:206`) | Pengajuan dana | Ya | Tidak |
| 2 | `Xn` (`14-legacy-t.js:72`) | Notifikasi aplikasi (mode `langsung`) | Tidak | Tidak |
| 3 | `Qn` (`14-legacy-t.js:123`) | Cron `0 0 * * *`, digest harian | Ya, ketat (37A) | **Ya** |
| 4 | `mc19SendMail` (`17-mc19-confirm-forum-survey.js:111`) | Konfirmasi pendaftaran/akses | Ya | Admin dapat mengirim ulang |
| 5 | `ve` (`20-notifications-Q.js:61`) | Email langsung dari banyak fitur | Tidak | Tidak |
| 6 | `mc20SendRemind` (`21-mc20-agenda-delete-sync.js:212`) | Pengingat rapat (manual + cron per jam) | Ya (angka) | Tidak |
| 7 | `Li` (`26-legacy-Ss.js:1040`) | Pemeriksaan kesehatan harian | Tidak | Tidak (kunci 2 hari) |
| 8 | `dr` (`32-reminders-dr.js:226`) | Cron harian | Ya, per penerima | Hanya lewat *force* manual hari itu |
| 9 | `mcDeadline` (`34-mc6b-admin-page.js:463`) | Cron per jam (`h6`) dan harian (`h7`/`h2`) | Ya, per penerima | **Ya, otomatis** |

**Rincian per pemanggil:**

1. **`_n`**
   - Penerima: pemohon dan PIC event Keuangan.
   - Hasil: `failed` ditulis ke kolom Riwayat di Notion.
   - Fitur ini bagian dari [MC-K01] Keuangan, yang **ditunda**.
2. **`Xn`**
   - Pemicu: `Q()` untuk setiap notifikasi aplikasi. Penerima dengan mode `langsung` mendapat satu email per pesan.
   - Hasil diabaikan (`.catch(() => {})`), jadi kegagalan tidak terlihat.
   - Volume: email paling sering.
3. **`Qn`**
   - Penerima: indeks digest.
   - Gagal atau tidak pasti → digest disimpan, lalu dikirim ulang besok.
4. **`mc19SendMail`**
   - Satu penerima per panggilan, selalu lewat jalur single.
   - Gagal → `throw` → pesan error ke admin atau `cfLog`.
5. **`ve`**
   - Pemanggil: forum, tugas, proyek, Zoom, akses, dan lainnya (lebih dari 12 lokasi).
   - Penerima: daftar penerima notifikasi. `Q(..., __mailed)` menyimpan riwayat in-app tanpa `Xn`.
   - Hasil diabaikan.
6. **`mc20SendRemind`**
   - Penerima: peserta agenda.
   - Cron menandai `sent` per offset **tanpa melihat kegagalan per penerima**, jadi penerima yang gagal tidak dicoba lagi.
   - Jika `Ze` melempar exception (jarang), pengingat dicoba lagi jam berikutnya.
7. **`Li`**
   - Penerima: koordinator dan `MC_ALERT_EMAILS`.
   - Kunci dedup ditulis **sebelum** kirim, sehingga pesan yang gagal hilang.
8. **`dr`**
   - Penerima: PIC/peserta tugas dan agenda.
   - Kunci `remind:<tgl>:<email>` hanya ditulis untuk yang tidak gagal.
   - Cron hanya sekali sehari, jadi yang gagal hanya dikirim lewat *force* manual di hari yang sama.
9. **`mcDeadline`**
   - Penerima: PIC deadline.
   - Kunci `dl:*` dan notifikasi in-app hanya untuk yang tidak gagal. Yang gagal **dicoba lagi otomatis** pada cron
     berikutnya selama masih dalam jendela tahap. Untuk `h6` jendelanya ≤ 6 jam, dengan cron per jam, jadi bisa sampai
     ±6 kali.

**Akibatnya:**
- Hanya `Qn` dan `mcDeadline` yang benar-benar memulihkan pesan gagal secara otomatis.
- `Xn`, `ve` dan `Li` mengabaikan hasil. Bagi pemanggil ini, setiap "gagal" adalah email yang **hilang**, dan setiap
  "tidak pasti yang dikirim ulang" adalah **duplikat**.
- Kebijakan retry yang cocok untuk `Qn` **tidak otomatis aman** untuk yang lain:
  - di `mcDeadline`, hasil "gagal" yang sebenarnya sudah diterima Gmail menjadi duplikat per jam;
  - di `ve`/`Xn`, "jangan kirim ulang" berarti email bisa hilang.

## 2. Siklus pengiriman saat ini

| Tahap | Lokasi | Perilaku |
|---|---|---|
| Saklar global | `mc30Off` (`05:2`) | `notifcfg.mode === "mati"` → `{sent:0, off:true, skipped}`, tanpa request |
| Preferensi pribadi | `mc30PersonOff` (`05:5`) | `nmail:<email>` `mati` → dibuang; semua mati → `{personOff:true}` |
| Validasi alamat | `we()` (`05:30`, `05:47`) | alamat tidak valid dibuang **diam-diam** (tidak masuk `failed`) |
| Pengirim | `05:27` | 1 raw get `google_account` |
| Token OAuth | `Da().t` (`08:282`) | cache per instance `Da` (sampai 60 detik sebelum kedaluwarsa); gagal → `throw` |
| Batch | `05:31`, `08:488` | jika > 3 penerima: potongan 40, satu `POST /batch/gmail/v1` per potongan |
| Parsing | `08:514–523` | `Content-ID: <response-mN>` + `HTTP/1.1 NNN`; tanpa Content-ID → posisi; bagian hilang → `false` |
| Hasil per bagian | `05:37` | 2xx → `sent++`; lainnya → `failed` ("Gmail menolak email ini"), **tanpa retry** |
| Fallback | `05:40–52` | bila `sendMailBatch` **melempar** (HTTP non-2xx, jaringan, token): seluruh potongan dikirim ulang satu per satu |
| Single | `08:577` | `POST messages/send`; non-2xx atau jaringan → `failed` dengan pesan error (maks 200 karakter) |
| Kontrak | `05:53` | `{sent, failed[{to, error, ref}]}` (+ `off`/`skipped`/`personOff`) |
| Log | — | `Ze` tidak mencatat log; pesan error bisa berisi teks dari Google dan diteruskan ke pemanggil |

Biaya KV `Ze` pada jalur sukses: `notifcfg` + `nmail:*` per penerima + `google_account` + `google_refresh_token`
= **n + 3** get. Tidak ada put atau delete.

## 3. Akar amplifikasi request (mock, `alat-uji/mcfitur37/analyze-email.mjs`)

- **Ambang fallback:** fallback dipicu oleh **exception apa pun** dari `sendMailBatch`. Penyebabnya bisa:
  - status HTTP non-2xx;
  - `fetch` gagal karena jaringan atau timeout, yang **tidak bisa membedakan** "belum sampai" dari "sudah diproses";
  - token gagal.
- **Satu exception mengenai seluruh potongan.** Semua penerima di potongan itu (≤ 40) dikirim ulang satu per satu.
- **Kasus 28 penerima, batch diproses lalu koneksi putus:**
  - 1 + 28 = **29 request HTTP** dan **56 percobaan kirim**;
  - **28 penerima menerima 2×**;
  - 5.600 unit kuota.
- **Apakah penerima yang sudah terkonfirmasi sukses dikirim ulang?** **Tidak.** Potongan yang hasilnya ter-parse tidak
  pernah dikirim ulang. Yang dikirim ulang hanyalah penerima di potongan yang **tidak punya konfirmasi sama sekali**
  (hasilnya tidak pasti). Duplikat muncul karena hasil tidak pasti itu diperlakukan sebagai "pasti belum terkirim".
- **Token gagal (> 3 penerima):** batch gagal mengambil token, lalu fallback memanggil `t()` per penerima.
  - **29 request token** (dari seharusnya 1) dan **+28 baca KV** (`google_refresh_token`);
  - semuanya pasti gagal, karena refresh token yang sama dipakai dalam run yang sama.
- **Kuota Gmail** (resmi, [quota](https://developers.google.com/workspace/gmail/api/reference/quota)):
  - batas **6.000 unit per pengguna per menit**; `messages.send` = **100 unit**, jadi ±60 kirim per menit;
  - batch dihitung **n request, bukan 1** ([batch guide](https://developers.google.com/workspace/gmail/api/guides/batch));
  - artinya **batch tidak menghemat kuota**, hanya jumlah request HTTP.
- **Fallback setelah batch yang sudah diproses menggandakan pemakaian kuota:**
  - 41 penerima: 82 percobaan = 8.200 unit > 6.000 → 22 kirim ulang kena 429;
  - 80 penerima: 160 percobaan → seluruh 80 dilaporkan gagal, padahal 60 sudah diterima.

  Amplifikasi ini sendiri memicu rate limit.
- **Batas subrequest Cloudflare** ([limits](https://developers.cloudflare.com/workers/platform/limits/)):
  - Free = **50 subrequest per invocation** (fetch, termasuk panggilan ke layanan Cloudflare); Paid = 10.000.
  - Paket akun **NOT VERIFIED**.
  - Cron harian menjalankan `dr`, `mcDeadline`, `mcPjDaily`, ... dan `Qn` dalam **satu** invocation. Fallback 28–40
    single, ditambah Notion, push dan token, bisa mendekati atau melewati 50 di paket Free.
  - Dampaknya dihitung dari sumber dan dokumentasi; belum diukur di produksi.

## 4. Klasifikasi kegagalan (mock; "diterima" = efek di sisi model provider)

| Kondisi | Perilaku saat ini | Konfirmasi? | Akibat |
|---|---|---|---|
| Batch sukses | per bagian | pasti | — |
| Sebagian 400 | bagian itu `failed`, tanpa retry | pasti gagal | benar |
| Bagian 429 (rate) | `failed`, tanpa retry | pasti belum terkirim, *retryable* | hilang (kecuali `Qn` dan `mcDeadline`) |
| Bagian 5xx | `failed` | tidak pasti | `Qn` dan `mcDeadline` mengirim ulang nanti |
| Multipart tanpa Content-ID | parsing posisi | pasti (berdasarkan urutan) | benar (sesuai dokumen: urutan dipertahankan) |
| Bagian hilang | `false` → `failed` | **tidak pasti** | dilaporkan gagal padahal diterima (1/28) |
| Content-ID ganda | yang terakhir menang; satu indeks tak terisi | **tidak pasti** | 1 dilaporkan gagal padahal diterima |
| 200 dengan body bukan multipart | semua `failed` | **tidak pasti** | 28 dilaporkan gagal padahal diterima |
| Alamat tidak valid | dibuang diam-diam | — | tidak masuk `sent` maupun `failed` |
| Auth (token 400 `invalid_grant`) | batch dan setiap single gagal | pasti | 29 request token |
| Batch 401/403 | fallback single → gagal lagi | pasti | 29 request sia-sia |
| Batch 429 (konkurensi) | fallback 28 single sekaligus | pasti belum diproses | ledakan request; bisa 429 lagi |
| Kuota harian (403 `dailyLimitExceeded`, 429 per pengguna) | seperti status lain | pasti | fallback sia-sia |
| Batch 5xx | fallback | **tidak pasti** (dokumentasi Google tidak menjamin tidak ada yang diproses) | kemungkinan duplikat |
| Jaringan sebelum request sampai | fallback | pasti belum diproses (tetapi tidak bisa dibedakan) | benar |
| Jaringan/timeout setelah diproses | fallback | **tidak pasti** | **duplikat ≤ 40 per potongan** |
| Single: timeout setelah diterima | `failed` | **tidak pasti** | `Qn` dan `mcDeadline` mengirim ulang (duplikat) |
| Global `mati` | `{off:true}`, tanpa request | disengaja | — |
| Pribadi `mati` | dibuang, `skipped` | disengaja | — |

Dokumen resmi Gmail ([error handling](https://developers.google.com/workspace/gmail/api/guides/handle-errors)):
- "You can't assume that a 200 response means the email was successfully sent";
- 429 / `rateLimitExceeded` / `backendError` → *exponential backoff* (mulai ≥ 1 detik);
- `dailyLimitExceeded` dan batas per pengguna tidak bisa diatasi dengan retry cepat.

## 5. Pengukuran baseline (mock; artifact `306a2c56…`)

`req` = request HTTP Gmail (batch + single), `sub` = sub-request batch, `att` = percobaan kirim, `unit` = kuota,
`tok` = request token, `ok` = `sent` dari `Ze`, `fail` = jumlah `failed`, `acc` = penerima yang diterima provider,
`dup` = penerima dengan lebih dari 1 salinan, `gagal≠` = dilaporkan gagal padahal diterima. KV = get/put/delete.

| Workload | req | sub | att | unit | tok | ok | fail | acc | dup | gagal≠ | KV |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 0 | 1 | 100 | 1 | 1 | 0 | 1 | 0 | 0 | 4/0/0 |
| 3 | 3 | 0 | 3 | 300 | 1 | 3 | 0 | 3 | 0 | 0 | 6/0/0 |
| 4 | 1 | 4 | 4 | 400 | 1 | 4 | 0 | 4 | 0 | 0 | 7/0/0 |
| 5 | 1 | 5 | 5 | 500 | 1 | 5 | 0 | 5 | 0 | 0 | 8/0/0 |
| 28 | 1 | 28 | 28 | 2.800 | 1 | 28 | 0 | 28 | 0 | 0 | 31/0/0 |
| 40 | 1 | 40 | 40 | 4.000 | 1 | 40 | 0 | 40 | 0 | 0 | 43/0/0 |
| 41 (2 batch) | 2 | 41 | 41 | 4.100 | 1 | 41 | 0 | 41 | 0 | 0 | 44/0/0 |
| 80 (2 batch) | 2 | 80 | 80 | 8.000 | 1 | 80 | 0 | 80 | 0 | 0 | 83/0/0 |
| 28, 2 bagian 400 | 1 | 28 | 28 | 2.600 | 1 | 26 | 2 | 26 | 0 | 0 | 31/0/0 |
| 28, bagian 20–27 = 429 | 1 | 28 | 28 | 2.000 | 1 | 20 | 8 | 20 | 0 | 0 | 31/0/0 |
| 28, gagal total (503 + single 503) | 29 | 0 | 28 | 0 | 1 | 0 | 28 | 0 | 0 | 0 | 31/0/0 |
| 28, batch 503 → single OK | 29 | 0 | 28 | 2.800 | 1 | 28 | 0 | 28 | 0 | 0 | 31/0/0 |
| 28, batch 429 → single OK | 29 | 0 | 28 | 2.800 | 1 | 28 | 0 | 28 | 0 | 0 | 31/0/0 |
| **28, batch tidak pasti** | **29** | 28 | **56** | **5.600** | 1 | 28 | 0 | 28 | **28** | 0 | 31/0/0 |
| **40, batch tidak pasti** | **41** | 40 | **80** | **8.000** | 1 | 40 | 0 | 40 | **40** | 0 | 43/0/0 |
| **41, tidak pasti + kuota** | 43 | 41 | 82 | 8.200 | 1 | 19 | 22 | 41 | 19 | **22** | 44/0/0 |
| **80, tidak pasti + kuota** | 82 | 80 | 160 | 16.000 | 1 | 0 | 80 | 60 | 0 | **60** | 83/0/0 |
| 28, jaringan sebelum batch | 29 | 0 | 28 | 2.800 | 1 | 28 | 0 | 28 | 0 | 0 | 31/0/0 |
| 3, single tidak pasti | 3 | 0 | 3 | 300 | 1 | 0 | 3 | 3 | 0 | 3 | 6/0/0 |
| 28, tanpa Content-ID | 1 | 28 | 28 | 2.800 | 1 | 28 | 0 | 28 | 0 | 0 | 31/0/0 |
| 28, bagian terakhir hilang | 1 | 28 | 28 | 2.800 | 1 | 27 | 1 | 28 | 0 | 1 | 31/0/0 |
| 28, Content-ID ganda | 1 | 28 | 28 | 2.800 | 1 | 27 | 1 | 28 | 0 | 1 | 31/0/0 |
| 28, 200 bukan multipart | 1 | 28 | 28 | 2.800 | 1 | 0 | 28 | 28 | 0 | 28 | 31/0/0 |
| **28, token gagal** | 0 | 0 | 0 | 0 | **29** | 0 | 28 | 0 | 0 | 0 | **59**/0/0 |
| 3, token gagal | 0 | 0 | 0 | 0 | 3 | 0 | 3 | 0 | 0 | 0 | 8/0/0 |
| 5 + 1 alamat tidak valid | 1 | 5 | 5 | 500 | 1 | 5 | 0 | 5 | 0 | 0 | 9/0/0 |
| 28, global `mati` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1/0/0 |
| 28, 5 pribadi `mati` | 1 | 23 | 23 | 2.300 | 1 | 23 | 0 | 23 | 0 | 0 | 31/0/0 |

Catatan pengukuran:
- Satu run analisis dimodelkan dalam satu menit kuota (realistis untuk satu invocation Worker).
- "Diterima" ≠ sampai di inbox.
- Pada jalur normal, **pemakaian sudah minimal**: 1 request HTTP per 40 penerima, unit kuota = 100 × penerima. Unit
  kuota tidak dapat dikurangi tanpa mengurangi email.
- Pemborosan hanya terjadi di **jalur gagal**: token gagal, batch tidak pasti, rate limit, dan auth gagal.

## 6. Alternatif optimasi

**Alt 1 — Fallback yang tidak sia-sia** (hanya `Ze`; kontrak tetap; **direkomendasikan**)
- **Perubahan:**
  - (a) Token diambil sekali di awal (`a.token()`, sudah ada di `Da`). Jika gagal → semua `failed` dengan pesan yang
    sama, tanpa batch atau fallback. Pada jalur sukses, token sudah ada di cache, jadi tidak ada request tambahan.
  - (b) Fallback single berhenti pada respons pertama yang **pasti tidak bisa berhasil dalam run ini**: 401/403, 429,
    atau `dailyLimitExceeded`. Penerima sisanya masuk `failed` dengan pesan yang sama, tanpa request.
  - (c) Pada jalur batch, potongan yang gagal dengan status 401/403 tidak di-fallback.
- **Penghematan:**
  - token gagal: 29 → 1 request token, 59 → 31 get KV;
  - batch 401/403: 29 → 1;
  - batch tidak pasti 41 + kuota: 43 → 22 request.
- **Duplikat dan kehilangan:** duplikat tidak berkurang; **tidak ada email yang hilang tambahan**, karena yang dihentikan
  hanyalah request yang pasti gagal.
- **Dampak pada pemanggil:** tidak ada. `failed` tetap per penerima, dengan pesan error dalam bentuk yang sama.
  `Qn` (37A) tetap menyimpan digest.
- **Kompleksitas dan rollback:** ±25 baris di `05-mc30-email-switch.js`; rollback = revert file itu.
- **Risiko:** salah klasifikasi status. Mitigasi: hanya status yang pasti (401/403/429) yang menghentikan fallback;
  5xx tetap di-fallback seperti sekarang.

**Alt 2 — Alt 1 + tanpa kirim ulang buta setelah hasil tidak pasti**
- **Perubahan:** bila `sendMailBatch` melempar **exception jaringan** (bukan status HTTP), penerima di potongan itu masuk
  `failed` dengan `error: "Status pengiriman tidak pasti"`, **tanpa** fallback single. Status HTTP (429/5xx) tetap
  di-fallback seperti Alt 1.
- **Penghematan:** batch tidak pasti 28 penerima: 29 → 1 request, 56 → 28 percobaan, 28 → 0 duplikat langsung.
- **Kehilangan:** bila koneksi putus **sebelum** batch sampai ke Google (tidak bisa dibedakan):
  - `ve`, `Xn`, `Li`, `_n`, `mc20` kehilangan email itu;
  - `Qn` dan `mcDeadline` mengirim ulang nanti, jadi duplikat hanya ditunda (besok, atau jam berikutnya untuk `h6`).
- **Keputusan owner diperlukan:** pilih duplikat atau kemungkinan hilang untuk notifikasi langsung.
- **Kompleksitas:** kecil; tetap satu file.

**Alt 3 — Alt 2 + kontrak "tidak pasti" terpisah dan penyesuaian pemanggil**
- **Perubahan:**
  - `Ze` menambah `uncertain: [{to, ref}]`; penerima tidak pasti **tidak** dimasukkan ke `failed`.
  - `Qn` memperlakukan `uncertain` sebagai *keep*. Ini perubahan `Qn`, sehingga butuh approval 37A.
  - `mcDeadline` menandai `uncertain` sebagai terkirim (mencegah duplikat per jam); `dr` dan `mc20` disesuaikan.
- **Manfaat:** duplikat per jam di `mcDeadline` hilang; pelaporan lebih jujur.
- **Biaya:** 4–5 file aplikasi diubah, termasuk `Qn` 37A dan Keuangan `_n` (ditunda), sehingga risiko regresi besar.
- Tidak cocok untuk tenggat Kamis.

Yang **tidak** diusulkan:
- Retry dengan delay/backoff di dalam request. Ini menambah waktu CPU, berisiko terhadap batas subrequest, dan Gmail
  menyarankan backoff ≥ 1 detik, sementara cron sudah menjalankan retry alami untuk `Qn` dan `mcDeadline`.
- Menurunkan ambang batch (> 3) atau memperbesar potongan (40): batch tidak menghemat kuota, dan Google menyarankan
  ≤ 50 request per batch.

## 7. Rekomendasi

**Alt 1** sekarang: kecil, tanpa perubahan kontrak, tanpa penambahan risiko kehilangan, dan menghapus amplifikasi yang
pasti sia-sia (token, auth, rate limit).

**Alt 2** hanya bila owner memilih "hindari duplikat" dibanding "hindari kehilangan" untuk notifikasi langsung saat
koneksi ke Gmail putus.

Estimasi penghematan:
- **Jalur normal:** 0 (sudah optimal).
- **Token kedaluwarsa** (koneksi Google putus, kasus yang realistis): per panggilan `Ze` dengan > 3 penerima, n request
  token dan n baca KV dihemat.
- **Rate limit/auth:** sampai ±n request per potongan.
- Semua angka di atas berasal dari mock; frekuensi kejadiannya di produksi tidak diketahui (NOT MEASURED).

## 8. Dampak pada digest dan notifikasi langsung

- **Alt 1:**
  - Digest (`Qn` 37A): tidak berubah. Penerima gagal tetap `failed`, sehingga disimpan. Penekanan global/pribadi tetap
    sama. Baca ulang, rekonsiliasi indeks dan isolasi cleanup tidak tersentuh. `Ze` tidak pernah mengubah hasil yang
    tidak pasti menjadi sukses.
  - Notifikasi langsung: penerima yang pasti gagal tetap gagal (seperti sekarang), hanya lebih cepat dan dengan request
    lebih sedikit.
- **Alt 2:** lihat §6 (kemungkinan hilang untuk `ve`/`Xn`/`Li`/`_n`/`mc20`).

## 9. File yang diusulkan berubah (Alt 1)

- **Aplikasi:** `src/legacy/05-mc30-email-switch.js` (hanya `Ze`). Tidak ada perubahan pemanggil, `Qn`, `sendMailBatch`,
  `Da`, konfigurasi, KV, maupun jadwal.
- **Tes:**
  - `alat-uji/mcfitur35a/test-notif-integrity.mjs` + modul baru `alat-uji/mcfitur35a/email-delivery.mjs` (perluasan A10,
    tanpa A12);
  - `alat-uji/mcfitur35a/evidence.mjs` (ID wajib);
  - `scripts/verify-all.mjs` (hanya jumlah A10);
  - kemungkinan `scripts/tests/transition.test.mjs` T5.5.
- **AE-NOTIF-READS:** tidak terdampak, karena raw get di `Ze` tidak berubah. Ini perlu dicek ulang saat implementasi.

## 10. Strategi regresi (diusulkan)

- **Lokasi:** perluas A10 dengan model Gmail per sub-request (dari `analyze-email.mjs`).
- **Skenario per pemanggil:**
  - `Ze` langsung (instrumented);
  - `ve` lewat forum;
  - `Qn` (37A tetap 42/161);
  - `mcDeadline` per jam (gagal → dicoba lagi, sukses → ditandai);
  - `dr`;
  - `mc19SendMail` (1 penerima, error dilempar);
  - `mc20SendRemind`;
  - `Li` (kunci dedup);
  - `_n` hanya dikarakterisasi (Keuangan ditunda).
- **Kasus:**
  - normal 1/3/4/28/40/41/80;
  - sebagian 400; bagian 429;
  - token gagal (1 request token);
  - batch 401/403 (tanpa fallback);
  - batch 429/5xx (fallback, berhenti pada 429);
  - batch tidak pasti (perilaku sesuai keputusan Alt 1/2);
  - multipart rusak, bagian hilang, ID ganda;
  - global/pribadi `mati`; alamat tidak valid.
- **Asersi resource:** request HTTP, token, KV per workload. Jalur normal harus identik dengan baseline.
- **Mutan:**
  - fallback tanpa henti;
  - token tidak dicek di awal;
  - 5xx tidak di-fallback (Alt 1 harus mempertahankannya);
  - hasil tidak pasti dihitung `sent`.
- **Privasi:** tidak ada alamat atau isi email di log.
- Semua stage wajib, H3 666/0/23, dan bukti 37A tetap dipertahankan. Aturan gerbang dan budget resource tidak diubah
  pada fase analisis.

## 11. Risiko yang tersisa

- **Hasil tidak pasti:** pada Alt 1, duplikat dari batch tidak pasti masih terjadi. Pada Alt 2, notifikasi langsung bisa
  hilang.
- **Duplikat per jam di `mcDeadline`:** bisa terjadi bila hasil tidak pasti/salah parse dianggap gagal. Ini sudah ada
  sekarang dan hanya diselesaikan oleh Alt 3.
- **Batas subrequest Free plan** pada cron harian: paket akun belum diverifikasi.
- **Rate limit:** kuota per pengguna dibagi dengan klien lain di akun Google yang sama. Model mock hanya menghitung
  pemakaian dari `Ze`.
- **Cakupan:** semua hasil berasal dari mock. Perilaku Gmail nyata (misalnya status batch luar 5xx setelah sebagian
  diproses) tidak bisa dipastikan dari dokumentasi.

## 12. Keputusan yang dibutuhkan dari owner

1. **Persetujuan Alt 1** (hanya `Ze`, kontrak tetap).
2. **Pilihan untuk hasil batch tidak pasti:**
   - (a) tetap kirim ulang (sekarang; duplikat ≤ 40 per potongan), atau
   - (b) Alt 2: tidak kirim ulang, dengan kemungkinan email langsung hilang.
3. Apakah duplikat per jam di `mcDeadline` (Alt 3, perubahan pemanggil dan `Qn`) masuk MCFITUR-37 atau ditunda ke
   MCFITUR-38.
4. **Konfirmasi paket Cloudflare** (Free atau Paid), terkait batas 50 subrequest.
5. Perluasan A10 dan perubahan jumlah wajibnya.

## Alat analisis

- `alat-uji/mcfitur37/analyze-email.mjs`:
  - bukan stage wajib;
  - menginstrumentasi salinan sementara (`instrument()` MCFITUR-34) untuk memanggil `Ze` dan `Da`;
  - output di `alat-uji/mcfitur37/work/` (git-ignored).
- Run analisis: 28 workload, semuanya selesai, tanpa akses jaringan tak terduga (kecuali yang memang dimodelkan).

## 13. Keputusan owner (8 Des 2026, lewat dialog keputusan di sesi Claude CLI)

1. **Alt 1 + perluasan A10: disetujui.**
2. **Batch tidak pasti (koneksi putus):** tetap dikirim ulang satu per satu (perilaku sekarang). Alt 2 ditolak.
3. **Duplikat per jam `mcDeadline`:** ditunda ke MCFITUR-38.
4. **Paket Cloudflare:** Paid, menurut owner (batas 10.000 subrequest per invocation). Belum diverifikasi di dashboard
   oleh Claude.
5. **Status HTTP untuk `Ze`:** owner menyetujui tambahan properti `status` pada error helper Google `n()`
   (`src/legacy/08-legacy-fn-object.js`). Teks pesan error tidak berubah. Ini file kedua di luar `Ze`, dan disetujui
   secara eksplisit.
