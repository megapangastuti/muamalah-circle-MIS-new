# MCFITUR-33 — Pengukuran Fan-out Notifikasi dan Kuota Sumber Daya

Status: **ANALYSIS COMPLETED — CHECKPOINT PENDING** (laporan diterima secara teknis; checkpoint menunggu persetujuan) · Tanggal: 6 Desember 2026 · Branch: `perf/mcfitur-33-quota-measurement`
Artifact yang diukur: `dist/worker.js` = artifact rilis MCFITUR-31 (sha256 `6ef74713…6ab0`, 1.362.976 byte).

> Semua angka di dokumen ini berasal dari **pengukuran offline** artifact asli dengan layanan tiruan (mock), atau dari
> **model estimasi**. Tidak ada data produksi, tidak ada akses Cloudflare/Notion/Google/Zoom asli. Batas kuota
> (1.000 tulis/hari, 100.000 baca/hari, dst.) adalah **asumsi skenario yang belum diverifikasi**.
> Label: `MEASURED` (diukur offline, semua cek bisnis lolos) · `SIMULATED` (frontend asli di sandbox) ·
> `STATIC` (analisis kode) · `ESTIMATE` (model) · `NOT MEASURED` / `NOT VERIFIED` (dengan alasan).

Hasil mentah: `alat-uji/mcfitur33/work/quota-results.json`, `alat-uji/mcfitur33/work/workload-model.json` (git-ignored, dibuat ulang dengan perintah di §14).

### Kelas bukti yang dipakai di dokumen ini

| Kelas | Arti | Contoh |
|---|---|---|
| **Pengukuran offline** (`MEASURED`) | Hitungan operasi dari artifact asli yang dijalankan di Node.js dengan mock. Bukan data tagihan Cloudflare. | 28 tulis KV per pesan forum (28 anggota) |
| **Analisis statis** (`STATIC`) | Dibaca dari kode, tidak dijalankan. | ≈54 titik panggil `Q()` |
| **Simulasi frontend** (`SIMULATED`) | Fungsi `app.js` asli di sandbox dengan DOM palsu dan timer virtual. Bukan trafik browser nyata. | 81 poll forum per jam saat tab tersembunyi |
| **Estimasi model** (`ESTIMATE`) | Biaya per aksi terukur × volume aktivitas **asumsi**. **Bukan trafik produksi aktual.** | ≈1.090 tulis/hari (*expected*) |
| **Observasi produksi historis** | **Tidak tersedia.** Repo tidak berisi data Cloudflare Analytics, log, atau angka pemakaian nyata. Satu-satunya catatan produksi adalah laporan pemilik bahwa smoke test MCFITUR-31 lulus. | — |
| **Kondisi produksi yang belum diverifikasi** | Jumlah isolate, *eventual consistency* KV, CPU, cache browser, preferensi email dan langganan push nyata, volume aktivitas nyata. | — |
| **Asumsi kuota yang belum diverifikasi** | Batas Cloudflare (1.000 tulis, 100.000 baca, 1.000 hapus/list per hari; 100.000 request) dan batas kirim Gmail. Belum dicek di dokumentasi resmi atau akun. | 109% dari asumsi batas tulis |

---

## 1. Ringkasan eksekutif

1. **Biaya tulis KV notifikasi naik lurus (O(n)) terhadap jumlah penerima: tepat `1 + 1·r` tulis per aksi** (1 tulis `proj:*` + 1 tulis `notif:*` per penerima). Hasil ini terukur untuk 1–100 anggota, dengan residual 0 dan Google mati maupun tersambung. Satu pesan forum di proyek 28 orang = **28 tulis KV**.
2. **Pesan forum biasa dikirim ke semua anggota lain.** Penerima dihitung dari daftar anggota dikurangi pengirim (tanpa filter peran atau preferensi in-app), lalu diduplikasi berdasarkan email huruf kecil. *Mention* dan *reply* tidak menambah penerima. Mereka hanya memecah penerima ke panggilan `Q()` terpisah.
3. **Jika Google tersambung dan preferensi belum diatur, setiap pesan forum mengirim email langsung ke semua penerima**: 27 email per pesan untuk proyek 28 orang. Skenario *expected* menghasilkan sekitar **900 email Gmail per hari** (ESTIMATE). Batas kirim Gmail tidak diverifikasi di tugas ini.
4. **Mode ringkasan harian (`harian`) justru menambah tekanan tulis KV**: 28 → **55 tulis per pesan** (+1 `digest:*` per penerima, ditambah penulisan ulang `digestidx` sekali per penerima per hari). Pada pesan pertama hari itu biayanya **82 tulis**. Mode `mati` tidak menambah biaya KV.
5. **Model harian (ESTIMATE, bukan trafik produksi aktual):** *low* sekitar 340 tulis/hari, *expected* sekitar **1.090 tulis/hari** (109% dari asumsi 1.000), *high* sekitar 3.210. Sekitar 85% tulis skenario *expected* berasal dari fan-out forum. Baca KV hanya 10–43% dari asumsi 100.000. Jadi **batas tulis adalah kendala utama**, bukan baca atau invokasi.
6. **Kegagalan bersifat senyap.** Jika kuota tulis habis setelah proyek tersimpan, HTTP tetap 200. Pengiriman notifikasi bisa hanya sebagian (13/27, 26/27) dan pengguna tidak melihat apa pun. Jika **baca** `notif:*` gagal, `M()` mengembalikan `[]` dan `U()` menimpa riwayat. Akibatnya **seluruh riwayat notifikasi penerima hilang** (terukur: 27 penerima kehilangan 30 entri masing-masing).
7. **Lost update pada uji konkurensi terkontrol** untuk dokumen proyek dan daftar notifikasi. Keempat uji (dua isolate simulasi, barrier deterministik) kehilangan satu pembaruan: pesan forum, status tugas, campuran chat+tugas, dan notifikasi untuk penerima yang sama. Perilaku konkurensi produksi tidak diukur.
8. **Polling:** notif (120 dtk) dan ping (60 dtk) berhenti saat tab tersembunyi. **Poll tanda-dibaca forum (45 dtk) dan Hari H (20 dtk) terus berjalan saat tab tersembunyi**: 81 dan 180 request per jam. Presence sudah nonaktif (`MC31_PRESENCE = false`), dan ping tidak menulis KV.
9. **Usulan agregasi/coalescing notifikasi forum biasa (MCFITUR-35B): DEFERRED — PENDING OWNER APPROVAL.** Proyeksi penghematan −670 s.d. −855 tulis/hari (−61% s.d. −78%, ESTIMATE). Angka ini belum diimplementasikan dan belum diverifikasi. Usulan ini mengubah perilaku notifikasi yang terlihat pengguna, jadi tidak ada implementasi yang diotorisasi. Lihat §12.
10. **Prioritas teknis yang tidak bergantung pada keputusan bisnis:** MCFITUR-34 (regresi artifact dan CI), lalu MCFITUR-35A (integritas data notifikasi, F7) dan MCFITUR-38 (investigasi konkurensi). Lihat §12a.

---

## 2. Metodologi pengukuran

| Aspek | Cara |
|---|---|
| Artifact | `dist/worker.js` disalin **byte-identik** ke folder temp OS (hanya agar Node memuatnya sebagai ES module) dan dijalankan lewat `default.fetch()` / `default.scheduled()` asli. SHA256 dan ukuran dicek sebelum dan sesudah. |
| KV | Mock binding mentah menghitung `get`, `getWithMetadata`, `put`, `delete`, `list`: *attempted / ok / failed*, per kategori kunci (`notif:*`, `proj:*`, …), akses berulang per kunci, dan ukuran payload `put`. Angka ini = **estimasi operasi yang ditagih** (setelah cache isolate `Ui` milik Worker). |
| Panggilan tingkat aplikasi | Salinan **terinstrumentasi terpisah** (byte sama + 1 baris `export { Ht as __mcHt };`, hanya di folder temp) membaca penghitung internal `Ui` (hit, miss, skipWrite, write). Angka mentahnya diuji **sama persis** dengan artifact asli. |
| Layanan eksternal | Router fetch tiruan: Notion (per metode dan endpoint, paginasi, retry), Google token / Gmail batch / Gmail send / Calendar / Drive, Zoom token / API, Web Push. **Host lain langsung gagal**, dan penghitung *unexpected* tetap dicek meskipun Worker menelan exception-nya. |
| waitUntil | Semua promise `ctx.waitUntil` ditunggu sebelum angka dihitung. Promise yang ditolak dicatat terpisah. |
| Validasi bisnis | HTTP 200 tidak dianggap cukup. Setiap skenario mengecek mutasi data, penerima notifikasi, isi notifikasi, efek samping (email, push, digest), dan otorisasi. Gagal satu cek = `NOT VERIFIED`. |
| Isolasi | KV baru per skenario. Jam palsu: tiap skenario dimulai satu minggu kemudian (hari dan jam sama), sehingga semua cache TTL di modul kedaluwarsa. Kunci VAPID (permanen per isolate) dipanaskan sekali. **Validasi:** satu skenario dijalankan di proses anak baru (modul benar-benar dingin) dan hasilnya **identik** dengan metode reset (59 baca / 28 tulis / 3 Notion). |
| Dingin vs hangat | *Cold* = cache isolate kedaluwarsa. *Warm* = request ulang 5–10 dtk kemudian di isolate yang sama. Proses Node **tidak** mereproduksi siklus hidup isolate Cloudflare. |
| Konkurensi | Dua instance modul (= dua isolate simulasi) berbagi satu mock KV yang konsisten kuat. *Barrier* deterministik menahan kedua request setelah keduanya membaca kunci yang sama. Tidak hanya mengandalkan `Promise.all`. |
| Frontend | `app.js` (aset `Fn`) didekode langsung dari artifact terverifikasi. Fungsi asli (`we`, `mc31NotifStart`, `mc19Ping`, `mc19Start`, `mc19Reads`) dan pernyataan interval asli (forum, Hari H) dijalankan di `fnsandbox.mjs` dengan timer virtual. |
| Reproduksibilitas | `--repro` menjalankan harness dua kali di proses terpisah. Output deterministik identik (sha256 `c9f2a1f6a4d6a0f3…`). |

---

## 3. Inventaris konsumsi sumber daya backend (STATIC + MEASURED)

| Operasi | Lokasi | Pemicu | Sumber daya | Skala | Bersyarat |
|---|---|---|---|---|---|
| `mcKApply` (refresh konfigurasi) | `33-mc6-control-center.js:69` | **setiap request** (termasuk aset statis), maks. 1×/30 dtk per isolate | 3 baca KV (`kendali_db`, `admin_div`, `admin_remind`) | per isolate per 30 dtk | ya (throttle) |
| Verifikasi sesi | `31-legacy-Zo.js:1603`, `29-…Hc.js:378` | setiap `/api/*` | HMAC lokal, tanpa KV | O(1) | — |
| Daftar akses (`ke`) | `28-legacy-zs.js:1070` | setiap `/api/*` via `Ei` | 1 query Notion (cache modul 120 dtk; >100 orang → paginasi, terukur 2 halaman di 101 orang) | per isolate per 2 mnt | ya |
| Fallback `Ei` | `26-legacy-Ss.js:754` | Notion gagal | memakai payload sesi; kegagalan **tidak di-cache** → retry diulang setiap request | — | ya |
| Retry Notion | `04-notion-api-client.js:29` | 429 (≤3×, Retry-After ≤3 dtk), 5xx (≤2×), error jaringan (≤2×) | panggilan Notion tambahan + latensi | per request | ya |
| Muat proyek `mcPjGet` | `15-mcpj-project-helpers.js:38` | setiap aksi proyek | 1 baca `proj:*` (strict, tanpa cache; retry 3× saat gagal) | O(1) | — |
| Simpan proyek `b()` | `18-legacy-os.js:298` | chat, tugas, anggota, … | 1 tulis `proj:*` (strict: gagal → 503) | O(1), payload naik bersama chat (≤300) | — |
| **Fan-out `Q()`** | `20-notifications-Q.js:1` | ≈54 titik panggil (forum, tugas, akses, cron, …) | per penerima: 1 baca + 1 tulis `notif:*` (RMW, ≤60 item, TTL 60 hari) | **O(r)**, berurutan | dedup lower-case, kecuali `exclude` |
| Push `yi()` | `14-legacy-t.js:227` | setelah `Q` | per penerima: 1 baca `push:*`; jika berlangganan: 1 baca `pushpref:*` + 1 request push per perangkat; 404/410 → 1 tulis (prune) | O(r) | ya |
| Email/digest `Xn()` | `14-legacy-t.js:34` | setelah `Q`, bila Google tersambung dan bukan `__mailed` | per penerima `Mr()`: `nmail:*` (+`notifcfg`); `harian` → RMW `digest:*` + `digestidx`; `langsung` → email (batch 40 bila >3); **token Google baru per panggilan `Q`** | O(r) | ya |
| `ve()` (`__mailed`) | `20-notifications-Q.js:30` | share-email tugas, pendaftaran, … | `Q` tanpa `Xn` + email sendiri via `Ze` | O(r) | ya |
| Log aktivitas `$i` | `26-legacy-Ss.js:852` | aksi tulis (chat, tugas) | Notion `GET data_sources/:id` (cache) + `POST /pages` | O(1) | — |
| Tanda dibaca forum | `17-mc19-…:315` | POST `mc19/fread` | RMW `pjread:*` (lewati jika <15 dtk) | O(1) | ya |
| Ping | `17-mc19-…:338` | poll 60 dtk | baca konfigurasi + `notif:*` + survei + zoom; **presence nonaktif → 0 tulis** | O(1) | — |
| Cron per jam | `29-…Hc.js:9-11` | `0 * * * *` | 7–9 baca, 0–1 tulis, **18 panggilan Notion**, +1 token & 2 Calendar bila Google tersambung | per jam | — |
| Cron harian | `29-…Hc.js:16-26` | `0 0 * * *` | 10 baca, 3 tulis, 19 Notion; dengan 14 digest: +14 email, 14 hapus `digest:*`, reset `digestidx` | per hari | ya |

Zoom: tidak ada panggilan Zoom di jalur yang diukur (paket `unknown`, tidak terkonfigurasi). Jalur Zoom = NOT MEASURED.

---

## 4. Inventaris request dan polling frontend

Sumber: aset `Fn` didekode dari `dist/worker.js` (1.202.342 byte, sha256 `1dfa6e81…`). Semua anchor ditemukan tepat satu kali (STATIC). Angka 30/60 menit = SIMULATED (fungsi asli + timer virtual), bukan trafik browser.

| Mekanisme | Endpoint | Interval | Mulai | Berhenti | Tab tersembunyi | 30 mnt terlihat / tersembunyi | 60 mnt terlihat / tersembunyi |
|---|---|---|---|---|---|---|---|
| Notifikasi | `GET /api/notif` | 120 dtk | setelah login (`we()` langsung + `mc31NotifStart`) | `mc31Stop` | dilewati (interval tetap jalan) | 16 / 1 | 31 / 1 |
| Ping (badge, zoom, survei) | `GET /api/mc19/ping` | 60 dtk | `mc19Start` (ping langsung) | `mc31Stop` | dilewati setelah ping pertama; saat terlihat lagi ping bila >20 dtk | 31 / 1 | 61 / 1 |
| Tanda dibaca forum | `POST` lalu `GET /api/mc19/fread/:pid` | 45 dtk | buka tab forum | elemen forum hilang / `mc31Stop` | **tetap jalan** | 41 / 41 | 81 / 81 |
| Hari H | `GET /api/projects/:pid` (payload penuh) | 20 dtk | tab `harih` | pindah tab / `mc31Stop` | **tetap jalan** (berhenti hanya saat ada modal) | 90 / 90 | 180 / 180 |
| Beacon pemakaian | `POST /api/usage` | event | tab disembunyikan dengan ≥25 page view | — | terpicu saat disembunyikan | — | — |

* **Timer ganda:** memanggil fungsi start dua kali tetap menghasilkan 1 interval aktif (SIMULATED, keempat mekanisme).
* **Pembersihan:** `mc31Stop` menghapus timer notif, ping, forum, dan Hari H (STATIC).
* **Presence:** backend `MC31_PRESENCE = false` → `online: []`, `presenceOff: true`. Frontend menampilkan "Fitur status online dinonaktifkan sementara". Ping tidak menulis KV (MEASURED: 0 tulis per ping).
* **Dedup GET klien:** memo 15 dtk di `T()`. Keempat poller memakai `fresh` atau pola `notif`, jadi tidak ikut didedup.
* **Service worker:** handler `fetch` kosong (tanpa cache). Hanya untuk `push` dan `notificationclick`.
* **Timer non-jaringan:** hitung mundur acara (1 dtk), rotator landing, redirect `mc_join`, loop QR. Tidak ada request.
* **Muat awal (MEASURED, Volunteer, dingin):** 6 request API (`me`, `dashboard`, `notif`, `mc19/ping`, `prefs`, `agenda`) = 17 baca KV, 1 tulis (`seen:*`), 10 panggilan Notion. Koordinator: 16 baca, 1 tulis, 19 Notion. Hangat 10 dtk kemudian: Volunteer 2 baca / 0 Notion. Halaman tanpa sesi: 7 aset publik + `/api/me` 401 = 8 invokasi Worker, 3 baca KV.

---

## 5. Tabel pengukuran per skenario (28 anggota, Google mati kecuali disebut; MEASURED)

| ID | Skenario | Invokasi | Baca KV | Tulis KV | Notion | Catatan |
|---|---|---|---|---|---|---|
| S01 | buka aplikasi tanpa sesi | 8 | 3 | 0 | 0 | 7 aset 200, `/api/me` 401 |
| S02 | callback auth (OAuth tiruan) | — | — | — | — | **NOT MEASURED**: diblokir plugin privasi (lihat §16) |
| S03v | dashboard Volunteer dingin / hangat | 6 / 6 | 17 / 2 | 1 / 0 | 10 / 0 | presenceOff dicek |
| S03k | dashboard Koordinator dingin / hangat | 6 / 6 | 16 / 0 | 1 / 0 | 19 / 0 | |
| S04 | buka proyek (+ penolakan non-anggota 403) | 2 | 7 | 0 | 1 | 28 anggota dan tugas di payload |
| S05 / S06 | daftar anggota / manajemen tugas | — | — | — | — | **NOT MEASURED**: tidak ada request terpisah (dirender dari payload S04) |
| S07 | buat tugas (1 penanggung jawab) | 1 | 7 | 2 | 3 | penanggung jawab dinotifikasi |
| S08 | ubah status tugas | 1 | 4 | 1 | 3 | tanpa notifikasi |
| S09 | buka forum (GET proyek + POST fread) | 2 | 9 | 1 | 1 | `pjread:*` tertulis |
| S10 | kirim pesan forum | 1 | 59 | **28** | 3 | 27 penerima |
| S11 | balas pesan forum | 1 | 59 | **28** | 3 | 1 "membalas" + 26 biasa |
| S12 | buka notifikasi (30 item) | 1 | 4 | 0 | 1 | 5 belum dibaca |
| S13 | tandai semua dibaca | 1 | 4 | 1 | 1 | |
| S14 | info rapat (agenda) | 1 | 4 | 0 | 1 | Google mati → `connected:false`; jalur Calendar tidak diuji |
| S15 | info survei (ping + cfg Koordinator) | 2 | 8 | 0 | 1 | |
| S16 | refresh sesi | — | — | — | — | **NOT MEASURED**: tidak ada mekanisme refresh (token 12 jam) |
| S17 | logout | 1 | 3 | 0 | 0 | 302, cookie dihapus |
| S18 / S19 | idle 30 / 60 mnt | lihat §4 dan tabel di bawah | | | | SIMULATED × MEASURED |
| S20 | cron per jam (mati / Google) | 0 fetch, 1 scheduled | 7 / 9 | 0 / 1 | 18 / 18 | +1 token, 2 Calendar |
| S20 | cron harian (mati / Google + 14 digest) | 1 scheduled | 10 / 38 | 3 / 2 (+14 hapus) | 19 / 35 | 14 email digest |

Biaya poll tetap per request (MEASURED, interval nyata, isolate sama): **ping 8 baca**, notif 4, fread 6, Hari H 3,5. Semuanya **0 tulis**. Notion 0–0,5 per poll (cache daftar akses 120 dtk). 3 dari baca tersebut adalah refresh konfigurasi `mcKApply`, yang di produksi dibagi oleh semua pengguna dalam isolate yang sama.

Idle (S18/S19, satu tab, Volunteer, upper bound tanpa berbagi isolate):

| Halaman | 60 mnt terlihat: request / baca / tulis | 60 mnt tersembunyi: request / baca / tulis |
|---|---|---|
| dashboard | 92 / 612 / 0 | 2 / 12 / 0 |
| forum proyek | 173 / 1.098 / 0 | 83 / 498 / 0 |
| Hari H | 272 / 1.242 / 0 | 182 / 642 / 0 |

---

## 6. Fan-out notifikasi: tabel skala (MEASURED, artifact asli)

Biaya per aksi, estimasi operasi yang ditagih. `r` = penerima aktual (sintetis).

| Anggota | r (pesan forum) | Baca / Tulis (Google mati) | Baca / Tulis / email (Google tersambung) | 10 pesan berurutan: Tulis | Byte tulis per pesan |
|---|---|---|---|---|---|
| 1 | 0 | 4 / 1 | 4 / 1 / 0 | 10 | 566 |
| 5 | 4 | 13 / 5 | 19 / 5 / 4 | 50 | 1.814 |
| 10 | 9 | 23 / 10 | 34 / 10 / 9 | 100 | 3.375 |
| **28** | **27** | **59 / 28** | **88 / 28 / 27** | **280** | 9.009 |
| 50 | 49 | 103 / 50 | 154 / 50 / 49 | 500 | 15.895 |
| 100 | 99 | 203 / 100 | 304 / 100 / 99 | **1.000** | 31.546 |

**Regresi linear (6 ukuran):**

| Aksi | Tulis = tetap + per penerima | Baca = tetap + per penerima (Google mati / tersambung) | Penerima |
|---|---|---|---|
| pesan forum, *reply*, *mention all* | **1 + 1·r** (residual 0) | 4,7 + 2,0·r / 6,1 + 3,0·r | semua anggota − pengirim |
| buat tugas, 1 penanggung jawab | 1 + 1·r | 4 + 3·r / 4 + 6·r | 1 |
| buat tugas, semua anggota | 1 + 1·r | 4,5 + 2,0·r / 5,6 + 3,1·r | **maks. 29** (`mcPjAsg` membatasi 30 penanggung jawab termasuk pembuat) |
| ubah status tugas | **1 + 0·r** | 4 | 0 (tidak ada notifikasi) |
| ganti penanggung jawab | 1 + 1·r | 4 + 3·r / 4 + 6·r | hanya yang baru |

Residual baca berasal dari ukuran 1 (tanpa penerima, `Q()` tidak dipanggil). Di ukuran 100, Notion naik dari 3 ke 4 panggilan karena paginasi daftar akses (101 orang). Aksi lain yang memanggil `Q` (pengajuan akses, persetujuan, anggota baru, undangan, cron deadline, dsb.; ≈54 titik) memakai fungsi yang sama, dengan biaya `1·r` tulis per penerima. Aksi-aksi itu tidak diukur satu per satu (STATIC).

### Rincian biaya per kategori kunci: satu pesan forum, 28 anggota

| Kategori | A: Google mati | B: Google, `langsung` | D: Google, semua `harian` |
|---|---|---|---|
| `notif:*` baca / tulis | 27 / 27 | 27 / 27 | 27 / 27 |
| `push:*` baca | 27 | 27 | 27 |
| `nmail:*` baca (preferensi) | 0 | 27 | 27 |
| `notifcfg`, `google_account`, `google_refresh_token` | 0 / 0 / 1 | 1 / 1 / 1 | 1 / 0 / 1 |
| `digest:*` baca / tulis | — | — | 27 / 27 |
| `digestidx` baca / tulis | — | — | 1 / **27** |
| `proj:*` baca / tulis | 1 / 1 | 1 / 1 | 1 / 1 |
| overhead tetap (`kendali_db`, `admin_div`, `admin_remind`) | 3 | 3 | 3 |
| **Total baca / tulis KV** | **59 / 28** | **88 / 28** | **115 / 82** |
| Notion (daftar akses + log aktivitas) | 3 | 3 | 3 |
| Token Google / email | 0 / 0 | 1 / 27 (1 batch) | 0 / 0 |

Panggilan KV tingkat aplikasi (salinan terinstrumentasi): varian B membuat **170** panggilan `get` aplikasi, tetapi hanya 88 yang sampai ke KV. 82 dijawab cache isolate (`nmail:*` dibaca ulang oleh `Ze`, dan `notifcfg`). Angka mentah salinan terinstrumentasi = artifact asli (3/3 cocok).

### Varian 28 anggota (MEASURED)

| Varian | Kondisi | Penerima | Baca / Tulis | Email | Push | Catatan |
|---|---|---|---|---|---|---|
| A | Google mati, tanpa push | 27 | 59 / 28 | 0 | 0 | |
| B | Google, tanpa digest | 27 | 88 / 28 | 27 | 0 | 1 token, 1 batch Gmail |
| C | Google, 14/27 `harian` | 27 | 103 / 56 | 13 | 0 | +14 `digest:*`, +14 `digestidx` |
| D | Google, semua `harian` | 27 | 115 / 82 | 0 | 0 | |
| D10 | D, 10 pesan (60 dtk) | 270 | 1.142 / **577** | 0 | 0 | = 10×55 + 27 (indeks sekali) |
| E | campuran: 9 push (1 dengan 2 perangkat, 1 kedaluwarsa 410, 2 opt-out), 3 `mati`, 3 `harian` | 27 | 101 / 35 | 21 | 8 | prune 410 = 1 tulis; 9 baca `pushpref:*` |
| F | duplikat (3 baris anggota yang sama, huruf besar), pengirim + orang luar di mention | 27 | 59 / 28 | 0 | 0 | tiap anggota tepat 1; pengirim dan orang luar 0 |
| G1 | `__mailed` (share-email tugas ke 27 + pengirim) | 27 | 87 / 27 | 27 | 0 | `Xn` dilewati → tidak ada email ganda |
| G2 | `notifcfg.mode = mati` | 27 | 60 / 28 | 0 | 0 | |
| B10 | B, 10 pesan | 270 | 880 / 280 | 270 | 0 | **10 token Google** (1 per pesan) |
| A10burst | A, 10 pesan jarak 5 dtk | 270 | **98** / 280 | 0 | 0 | cache isolate 30 dtk memangkas baca, tulis tetap |

### Riwayat notifikasi dan pertumbuhan payload

| Entri lama per penerima | Panjang hasil | Rata-rata byte per tulis `notif:*` | Byte ditulis per pesan (27 penerima) |
|---|---|---|---|
| 0 | 1 | 213 | 5.751 |
| 30 | 31 | 4.783 | 129.141 |
| 59 | 60 | 9.220 | 248.940 |
| 60 | 60 (entri terlama dibuang) | 9.220 | 248.940 |

---

## 7. Estimasi beban harian (ESTIMATE, `workload-model.mjs`)

Asumsi utama (bisa diubah): Google tersambung; semua preferensi email default (`langsung`); tanpa push; 7 aset statis per awal sesi; proyek 28 dan 10 anggota.

| | Low | Expected | High |
|---|---|---|---|
| Pengguna aktif × sesi × menit | 8 × 1 × 15 | 20 × 2 × 20 | 28 × 3 × 30 |
| Pesan forum / tugas baru / update | 10 / 3 / 5 | 40 / 10 / 20 | 120 / 30 / 60 |
| **Invokasi Worker** | 304 | 2.049 | 7.391 |
| — dari pengguna / polling (+ invokasi cron `scheduled`) | 182 / 122 (+24) | 876 / 1.173 (+24) | 2.057 / 5.334 (+24) |
| **Baca KV** (upper; lower dengan isolate berbagi) | 2.253 (2.253) | 12.279 (10.451) | 42.908 (25.055) |
| **Tulis KV** | 336 | **1.092** | **3.211** |
| — dari fan-out forum | ≈280 | ≈932 | ≈2.852 |
| Hapus / list KV | 14 / 0 | 14 / 0 | 14 / 0 |
| Notion | 647 | 1.572 | 3.537 |
| Google API (batch, token, Calendar) | 62 | 100 | 204 |
| **Email Gmail** | 287 | **915** | **2.771** |
| Zoom / push | 0 / 0 | 0 / 0 | 0 / 0 |
| Terhadap asumsi batas: tulis / baca / request | 34% / 2% / 0,3% | **109%** / 10–12% / 2% | **321%** / 25–43% / 7% |
| Pesan forum 28-anggota sampai batas tulis | ≈33 | ≈30 | ≈22 |

Pembeda: biaya per aksi = MEASURED offline. Volume aktivitas dan campuran preferensi = ASUMSI. Data historis produksi = tidak ada di repo. Penghitung tagihan Cloudflare, jumlah isolate, cache browser, dan preferensi nyata = TIDAK DIKETAHUI.

**Pencegah hitung ganda:** request pertama notif/ping sudah masuk biaya awal sesi (polling dikurangi 1 per sesi). POST tanda-dibaca pertama masuk "buka forum". Notifikasi, email, dan push termasuk di biaya pesan atau tugas. Cron hanya dihitung di "scheduled". Log aktivitas Notion dan daftar akses yang sudah terukur tidak ditambah lagi. Login (S02) dan refresh sesi tidak dihitung.

**Dampak ringkasan harian:** mengalihkan semua penerima ke `harian` menghemat sekitar 27 email per pesan, tetapi menambah sekitar 27 tulis KV per pesan, ditambah 27 tulis indeks per hari. Pada skenario *expected*, tulis KV naik sekitar +800/hari. **Jangan dipakai sebagai penghemat kuota KV.** `mati` menghemat email tanpa biaya KV.

---

## 8. Kegagalan dan habisnya kuota (MEASURED, mock)

| ID | Kegagalan | HTTP | Aksi utama | Notif dicoba / sukses / gagal | Terlihat pengguna | Retry menggandakan? | Catatan |
|---|---|---|---|---|---|---|---|
| F1 | tulis gagal sejak tulis proyek | **503** | gagal (tidak tersimpan) | 0 / 0 / 0 | ya (pesan "Data belum tersimpan…") | tidak (aman diulang) | perilaku strict T1 |
| F2 | tulis gagal setelah proyek tersimpan | 200 | sukses | 27 / 0 / 27 | **tidak** | — | log Worker "KV put gagal" ×27 |
| F3 | habis di tengah fan-out | 200 | sukses | 27 / 13 / 14 | **tidak** | — | **pengiriman sebagian** |
| F4 | gagal pada penerima terakhir | 200 | sukses | 27 / 26 / 1 | **tidak** | — | sebagian |
| F5 | tulis digest gagal (D) | 200 | sukses | 27 / 27 / 0 | tidak | — | 54 tulis digest gagal senyap → ringkasan hilang |
| F6a | push 500 semua | 200 | sukses | 27/27/0 | tidak | — | 9 request push, tidak ada prune |
| F6b | push 410 semua | 200 | sukses | 27/27/0 | tidak | — | 9 langganan dihapus (+9 tulis) |
| F7 | **baca `notif:*` gagal**, tulis jalan, riwayat 30 | 200 | sukses | 27/27/0 | tidak | — | **27 penerima kehilangan seluruh riwayat** (30 → 1). `M()` → `[]`, lalu `U()` menimpa |
| F8 | semua baca gagal | **503** | gagal | 0 | ya | tidak | baca proyek dicoba 3× (retry) |
| F9 | Gmail gagal (B, 27 penerima) | 200 | sukses | 27/27/0 | tidak | — | **1 batch gagal → 27 kirim satuan**: 28 request, 54 email dicoba |
| F9b | Gmail gagal (4 penerima) | 200 | sukses | 4/4/0 | tidak | — | 1 batch + 4 satuan |
| N1 | Notion 429 dua kali lalu OK | 200 | sukses | 27/27/0 | tidak | — | 2 retry (Retry-After) |
| N2 | Notion 429 terus | 200 | sukses | 27/27/0 | tidak | — | **4 panggilan + hingga 3×3 dtk jeda per request**, fallback ke sesi (`Ei`) |
| N3 | Notion 503 terus | 200 | sukses | 27/27/0 | tidak | — | 3 panggilan + jeda |
| N4 | Notion 500 pada log aktivitas | 200 | sukses | 27/27/0 | tidak | — | log aktivitas hilang senyap |

Kesimpulan (terbatas pada jalur yang diuji, yaitu kirim pesan forum dengan injeksi F1–F9, N1–N4): penulisan proyek strict, jadi gagal = 503 tanpa notifikasi (F1, F8). Pada jalur-jalur ini tidak teramati kasus aksi utama tersimpan lalu HTTP error, sehingga pengguna yang mengulang tidak menggandakan pesan. Keamanan retry untuk endpoint dan jenis kegagalan lain (misal timeout setelah `put` berhasil, error CPU, putus koneksi klien) **tidak diuji**. **Notifikasi, digest, email, dan log aktivitas bisa hilang sebagian atau seluruhnya tanpa tanda bagi pengguna.** F7 adalah risiko integritas data.

---

## 9. Konkurensi terkontrol (MEASURED, dua isolate simulasi)

| ID | Operasi bersamaan | Diharapkan | Tersimpan | Hasil |
|---|---|---|---|---|
| C1 | 2 pesan forum, proyek sama (5 anggota) | 2 pesan, 8 notifikasi | **1 pesan, 5 notifikasi** | lost update pada `proj:*` **dan** `notif:*` |
| C2 | 2 update status tugas berbeda | 2 | **1** | lost update |
| C3 | 2 notifikasi ke penerima sama (2 proyek) | 2 | **1** | lost update `notif:*` |
| C4 | chat + update tugas (sub-koleksi berbeda, dokumen sama) | 2 | **1** | lost update |
| C0 | kontrol berurutan | 2 | 2 | tidak ada kehilangan |

Status HTTP selalu 200, jadi pengguna tidak tahu. Mock KV konsisten kuat, dan barrier memaksa urutan baca-baca-tulis-tulis secara deterministik. Hasil ini membuktikan bahwa jalur kode **rentan** terhadap lost update, tetapi tidak mengukur seberapa sering hal itu terjadi di produksi. *Eventual consistency* KV Cloudflare, distribusi request antar-isolate, dan latensi nyata membawa **risiko tambahan yang tidak direproduksi** oleh harness ini. Frekuensi dan bentuk kejadian di produksi = NOT VERIFIED.

---

## 10. Hambatan konsumsi terbesar

1. **Fan-out forum ke semua anggota**: 1 tulis KV per penerima per pesan. Ini sekitar 85% tulis harian (*expected*).
2. **Email langsung per pesan forum** ke semua penerima (default `langsung`): sekitar 900 email per hari (*expected*), ditambah 1 token Google per aksi.
3. **Mode digest**: +1 tulis per penerima per pesan, ditambah indeks per hari.
4. **Poll forum 45 dtk dan Hari H 20 dtk tanpa jeda saat tab tersembunyi.** Hari H mengunduh payload proyek penuh (hingga 300 pesan) setiap 20 dtk.
5. **Ping 8 baca KV per menit per tab terlihat**, ditambah refresh konfigurasi 3 baca per request per 30 dtk per isolate.
6. **Cron per jam: 18 panggilan Notion** walau tanpa pengguna (≈432/hari).
7. **Retry Notion tanpa negative cache** saat Notion bermasalah.

---

## 11. Rekomendasi optimasi (berperingkat, TIDAK diimplementasikan)

Basis: skenario *expected* = 1.092 tulis/hari, 12.279 baca, 2.049 request, 915 email.

Semua angka penghematan di tabel ini adalah **proyeksi (ESTIMATE)**, bukan hasil optimasi yang sudah diimplementasikan atau diverifikasi.

| # | Rekomendasi | Tiket roadmap | Baseline → target | Hemat (absolut / %) | UX | Integritas data | Kompleksitas / risiko regresi | Butuh persetujuan |
|---|---|---|---|---|---|---|---|---|
| **R1** | *Coalescing* notifikasi forum biasa: lewati `put` jika item teratas yang belum dibaca milik penerima sudah menunjuk forum proyek yang sama | **MCFITUR-35B — DEFERRED — PENDING OWNER APPROVAL** | 891 tulis `notif:*` → 36–223 | **proyeksi −670 s.d. −855 tulis/hari (−61% s.d. −78% total tulis)** | bel/badge menampilkan 1 entri per forum sampai dibaca (bukan N); teks = pesan pertama | netral (baca tetap) | kecil (satu kondisi di jalur `rest` chat) / sedang | **ya, mengubah perilaku notifikasi (keputusan pemilik, §12)** |
| R2 | Bedakan "kunci tidak ada" dari "baca gagal" untuk `notif:*` di `Q()`: bila baca gagal, jangan timpa riwayat | MCFITUR-35A | 0 → 0 | 0 kuota | sama pada kondisi normal | **mencegah hilangnya riwayat (F7)** | sangat kecil / rendah | ya (perilaku saat gagal; aturan bisnis notifikasi tetap) |
| R3 | Pesan forum biasa (`rest`) hanya in-app; email tetap untuk mention, reply, dan tugas | MCFITUR-37 (aturan bisnis email) | 915 → ≈60 email | proyeksi −855 email/hari (−93%); token −~40 | penerima tidak dapat email untuk tiap pesan forum | netral | kecil / rendah | **ya (aturan bisnis)** |
| R4 | Jeda poll forum dan Hari H saat tab tersembunyi | MCFITUR-36 | 533 poll fread/hari → ≈320 | −213 request, −1.280 baca (*expected*); *high* ≈ −860 request, −4.000 baca | tanda dibaca dan Hari H berhenti di tab tersembunyi, langsung segar saat kembali | netral | kecil / rendah | ya (perilaku polling) |
| R5 | Pakai ulang token akses Google per isolate di `Xn()` | MCFITUR-37 (teknis) | 1 token per aksi bernotifikasi | −1 request token per aksi (≈−40/hari) | sama | netral | kecil / rendah | tidak (internal) |
| R6 | *Negative cache* singkat (≈30 dtk) untuk kegagalan daftar akses Notion | MCFITUR-39+ (Notion client) | 4 panggilan + ≤9 dtk per request saat outage | −3 panggilan per request saat outage | latensi turun saat outage | peran dari sesi lebih lama (sudah perilaku fallback) | kecil / rendah | ya (keamanan: konfirmasi) |
| R7 | Kurangi baca konfigurasi per request (TTL `mcKApply` 30 → 120 dtk) dan baca ping | MCFITUR-39+ (config registry) | ping 8 → ≈5 baca | −20–30% baca polling | perubahan Pusat Kendali butuh ≤2 mnt untuk berlaku | netral | kecil / rendah | ya |
| R8 | Kurangi jendela race `proj:*` (baca ulang + gabung pesan berdasarkan id sesaat sebelum `put`), lalu evaluasi kunci terpisah per koleksi | MCFITUR-38 | — | 0 kuota | sama | memperkecil lost update (tidak menghilangkan) | sedang / sedang | ya (struktur data bila memecah kunci) |
| R9 | Evaluasi cron per jam (18 Notion/jam) dengan data nyata: lewati bila tidak ada yang jatuh tempo | belum dijadwalkan | 432 Notion/hari | ? (butuh data nyata) | — | — | sedang | ya |

**Peringatan:** jangan menyarankan pemilik pindah ke mode `harian` demi menghemat kuota KV. Mode itu menambah tulis (§7). Jangan memperkenalkan kunci KV sebagai *lock*.

**Asumsi R1:** penerima membuka forum rata-rata setiap 4 pesan (−61%) hingga tidak sama sekali dalam sehari (−78%). Hasil terukur pendukung: B10 = 270 tulis notif untuk 10 pesan. Dengan coalescing tanpa dibaca di antaranya, angkanya menjadi 27.

### Kriteria penerimaan dan rollback (untuk tiap rekomendasi yang disetujui)

* **Penerimaan:** jumlah operasi per aksi sesuai target di harness ini (golden count). Semua uji regresi MCFITUR-34 lulus. Penerima, judul, dan link notifikasi tetap sesuai aturan yang disetujui. Tidak ada request jaringan tak terduga.
* **Rollback:** artifact MCFITUR-31 (`worker-v2-MCFITUR-31.js`) tetap tersedia sebagai referensi rollback. Perlu tidaknya saklar Pusat Kendali untuk perubahan perilaku ditentukan pemilik per tiket.

---

## 12. Usulan yang ditunda: MCFITUR-35B — Agregasi / Coalescing Notifikasi Forum

**Status: DEFERRED — PENDING OWNER APPROVAL.** Tidak ada implementasi yang diotorisasi.

**Perilaku yang diusulkan:** jangan menulis notifikasi forum biasa baru bila penerima masih punya notifikasi belum dibaca untuk forum proyek yang sama.

**Alasan ditunda:** hasil pengukuran menunjukkan potensi penghematan tulis KV yang besar, tetapi usulan ini mengubah perilaku notifikasi yang terlihat pengguna. Pemilik harus meninjau dan menyetujui aturan bisnisnya secara eksplisit sebelum implementasi.

**Potensi manfaat (proyeksi, ESTIMATE; belum diimplementasikan atau diverifikasi):**

* Sekitar 670–855 tulis KV lebih sedikit per hari pada model beban *expected*.
* Sekitar 61–78% lebih sedikit dari total tulis KV harian.
* Ilustrasi teoretis: 10 pesan berurutan di proyek 28 anggota tanpa dibaca di antaranya = 27 tulis notifikasi, bukan 270 (B10, terukur).

**Data pendukung (tetap dipertahankan):** rumus fan-out `1 + 1·r` (§6), varian B10 dan A10burst (§6), model harian (§7), asumsi R1 (§11).

**Risiko:**

* Jumlah dan urutan notifikasi berubah.
* Pengguna bisa melewatkan isi pesan berikutnya bila hanya pesan pertama yang tampil.
* Interaksi dengan `mc19/seen`, badge, dan push/email harus didefinisikan.
* Dari sisi konkurensi, cek baca-lalu-lewati tetap rentan race (§9).

**Keputusan yang menunggu pemilik (tidak diputuskan oleh developer atau Claude):**

1. Apakah notifikasi forum biasa boleh diagregasi.
2. Apakah *mention* langsung harus tetap menjadi notifikasi individual.
3. Apakah *reply* langsung harus tetap menjadi notifikasi individual.
4. Bagaimana jumlah notifikasi belum dibaca (badge) harus berperilaku.
5. Bagaimana perilaku notifikasi setelah ditandai dibaca (pesan berikutnya memicu notifikasi baru?).
6. Apakah perilaku email dan push yang ada harus tetap tidak berubah.
7. Apakah diperlukan saklar yang dikendalikan pemilik.
8. Apakah fitur aktif secara default.
9. Apakah kebutuhan riwayat dan urutan notifikasi mengizinkan perilaku ini.

**Aturan penundaan:**

* Tidak ada agregasi, coalescing, penekanan notifikasi, atau perubahan frekuensi notifikasi.
* Tidak ada perubahan semantik belum-dibaca, badge, preferensi, pengiriman email/push, atau struktur penyimpanan notifikasi.
* Tidak ada feature flag atau kode persiapan untuk usulan ini.
* Proyeksi penghematan tidak boleh dianggap sudah tercapai.
* MCFITUR-35B **tidak memblokir** perbaikan teknis lain (MCFITUR-34, 35A, 36, 38, 39+).
* Dilanjutkan hanya setelah persetujuan eksplisit pemilik.

## 12a. Roadmap engineering yang diusulkan

Roadmap ini adalah **referensi perencanaan**, bukan otorisasi untuk mengimplementasikan tiket mana pun.

| Tiket | Judul | Status | Catatan |
|---|---|---|---|
| MCFITUR-31 | Production Stabilization | **COMPLETED** | |
| MCFITUR-32 | Engineering Foundation | **COMPLETED** | |
| MCFITUR-33 | Quota Measurement | **ANALYSIS COMPLETED — CHECKPOINT PENDING** | dokumen ini |
| MCFITUR-34 | Generated-Artifact Regression Testing and CI | **PLANNED — NEXT TASK** | regresi terhadap artifact hasil build; suite historis dipertahankan; asersi konsumsi sumber daya (golden count); karakterisasi kegagalan yang diketahui; cakupan integritas data dan otorisasi; CI yang dapat direproduksi tanpa kredensial produksi (§13) |
| Engineering Gate | Source-of-Truth Transition | **PLANNED** | butuh persetujuan eksplisit setelah MCFITUR-34 terverifikasi |
| MCFITUR-35A | Notification Data Integrity and Failure Handling | **PLANNED — CRITICAL PRIORITY** | cegah riwayat tertimpa setelah baca KV gagal (F7); bedakan kunci tidak ada dari baca gagal; deteksi kegagalan notifikasi lebih baik (F2–F5); pertahankan keberhasilan operasi utama; hindari retry tidak aman; aturan bisnis notifikasi tetap. **Independen dari 35B, tanpa agregasi.** |
| MCFITUR-35B | Notification Aggregation / Coalescing | **DEFERRED — PENDING OWNER APPROVAL** | §12; tanpa implementasi |
| MCFITUR-36 | Visibility-Aware Frontend Polling | **PLANNED** | kurangi poll tab tersembunyi (forum, Hari H), cegah timer ganda, lanjutkan dengan aman saat terlihat; perubahan perilaku yang terlihat pengguna wajib ditinjau |
| MCFITUR-37 | Email Notification Optimization | **PROPOSED — REQUIRES REVIEW** | pisahkan perbaikan teknis (misal pakai ulang token, R5) dari perubahan aturan bisnis email (R3); default, frekuensi, kebijakan penerima, dan semantik pengiriman tidak diubah tanpa persetujuan pemilik |
| MCFITUR-38 | Concurrency Investigation and Mitigation | **PLANNED — CRITICAL PRIORITY** | investigasi lost update C1–C4, risiko RMW `proj:*` dan `notif:*`, strategi mutasi aman dalam arsitektur saat ini. **Tanpa kunci KV sebagai solusi konkurensi terdistribusi.** Perubahan arsitektur/migrasi data butuh persetujuan terpisah. Investigasi read-only boleh dilakukan di tugas terpisah tanpa menunggu 35B. |
| MCFITUR-39+ | Incremental Modular Architecture | **PLANNED** | config registry, adapter KV, abstraksi Notion/Google/Zoom, modul auth/proyek/tugas/forum/notifikasi, ekstraksi frontend, optimasi aset statis, modular monolith bertahap |

### Kebijakan keputusan engineering

* **Perbaikan teknis** boleh diusulkan secara mandiri bila perilaku yang ada tetap sama. Contohnya keterbacaan kode, maintainability, ekstraksi modul, cakupan tes, build yang dapat direproduksi, penanganan error internal, perlindungan integritas data, deduplikasi request yang aman, dan abstraksi infrastruktur.
* **Perubahan perilaku yang terlihat pengguna** butuh persetujuan eksplisit pemilik. Contohnya frekuensi, agregasi, atau kebijakan penerima notifikasi; frekuensi email; pengiriman push; perilaku izin; ketersediaan fitur; alur kerja pengguna; dan kebijakan retensi data.
* Penerimaan teknis MCFITUR-33 **bukan** persetujuan atas perubahan perilaku bisnis mana pun yang diusulkan di dokumen ini.

## 13. Cakupan regresi wajib MCFITUR-34 (sebelum tiket perubahan perilaku mana pun)

Semua pada artifact hasil build (`dist/worker.js`), offline, data sintetis:

1. Pesan forum: pesan ditambahkan ke `proj:*` (maks. 300). Penerima = anggota − pengirim, didedup lower-case. Judul mention / reply / mention-all. Mention-all tanpa duplikasi dari `rest`. Batas 30 mention. Orang luar tidak dinotifikasi.
2. Daftar notifikasi: item terbaru di depan, maks. 60, TTL 60 hari, `GET /api/notif` (unread), `POST /api/notif/read` (`all` dan `ids`), `mc19/seen` per rute, badge `mc19Badges`.
3. Tugas: buat (penanggung jawab ≤30, pembuat dikecualikan), ubah status (0 notifikasi, `completedAt`), ganti penanggung jawab (hanya yang baru).
4. Email: `langsung`, `harian`, `mati` per orang, `notifcfg.mati` global, `__mailed` tanpa email ganda, batch 40 bila >3 penerima, fallback batch → satuan.
5. Digest: entri ≤50, `digestidx`, cron harian mengirim, menghapus `digest:*`, dan mereset indeks.
6. Push: `pushpref.all=false`, `off` per jenis, prune 404/410, status lain disimpan.
7. Kegagalan (karakterisasi perilaku sekarang): tulis strict proyek gagal → 503 tanpa notifikasi. Tulis notif gagal → 200, sebagian. Baca notif gagal → riwayat tertimpa (ditandai sebagai bug yang diketahui). Retry Notion (429/5xx) dan fallback `Ei`.
8. **Golden count operasi** per aksi (misal pesan forum 28 anggota = 59 baca / 28 tulis / 3 Notion, Google mati), agar perubahan kuota terdeteksi otomatis.
9. Frontend (sandbox): konstanta interval 120/60/45/20 dtk, perilaku tab tersembunyi, perlindungan timer ganda, dan `mc31Stop` membersihkan semua timer.
10. Konkurensi: karakterisasi lost update C1–C4 (dokumentasi perilaku, bukan jaminan).

---

## 14. File baru dan perintah

| File | Status |
|---|---|
| `alat-uji/mcfitur33/fixtures.mjs` | baru |
| `alat-uji/mcfitur33/measure-quota.mjs` | baru |
| `alat-uji/mcfitur33/workload-model.mjs` | baru |
| `alat-uji/mcfitur33/README.md` | baru |
| `alat-uji/mcfitur33/.gitignore` | baru, satu baris `work/` (folder hasil diabaikan Git) |
| `docs/MCFITUR-33-QUOTA-MEASUREMENT.md` | baru (dokumen ini) |
| `docs/prompts/MCFITUR-33-QUOTA-MEASUREMENT.md` | prompt asli tugas (catatan historis, tidak diubah) |

```bash
node scripts/build.mjs
node alat-uji/mcfitur33/measure-quota.mjs          # ≈2 dtk
node alat-uji/mcfitur33/measure-quota.mjs --repro
node alat-uji/mcfitur33/workload-model.mjs
```

Tidak ada dependency baru. Hanya modul bawaan Node.js. `fnsandbox.mjs` dari MCFITUR-31 dipakai ulang tanpa diubah.

## 15. Hasil verifikasi

| # | Verifikasi | Hasil |
|---|---|---|
| 1 | Identity build (`node scripts/build.mjs`): 36 fragmen, 1.362.976 B, sha256 `6ef74713…6ab0` | PASS |
| 2 | `verify-artifact.mjs --bridge` | PASS (34/34) |
| 3 | Uji negatif tooling (`identity-build.test.mjs`), termasuk "release artifacts unchanged" | PASS (27/27) |
| 4 | Smoke test artifact hasil build (`test-dist.mjs`) | PASS (31/31) |
| 5 | Harness baru: 155 skenario MEASURED, 0 NOT VERIFIED, 4 NOT MEASURED (S02, S05, S06, S16) | PASS |
| 6 | Model beban kerja | PASS (berjalan, hasil di §7) |
| 7 | Reproduksibilitas (`--repro`, dua proses) | PASS (identik) |
| 8 | Validasi metode reset vs modul dingin di proses anak | PASS (identik) |
| 9 | SHA256 dan ukuran `dist/worker.js` sebelum dan sesudah | PASS |
| 10 | Artifact rilis historis tidak berubah | PASS (via `identity-build.test.mjs` dan `git status`; hash langsung lewat shell ditolak plugin privasi, lihat §16) |
| 11 | Fragmen `src/legacy/` tidak berubah | PASS |
| 12 | Tes lama (`alat-uji/mcfitur31/`, `scripts/`) tidak berubah | PASS (fingerprint sebelum/sesudah; `git status` bersih untuk file terlacak) |
| 13 | Tanpa akses jaringan tak terduga | PASS (0 di seluruh run; 0 di test-dist) |
| 14 | Tanpa perubahan konfigurasi produksi | PASS (tidak ada akses produksi sama sekali) |
| 15 | Output di-ignore Git (`git check-ignore`) | PASS |
| 16 | Tanpa path khusus mesin atau nilai sensitif di file baru | PASS (hanya host `*.example.test`, secret palsu) |
| 17 | Git: tidak ada stage, commit, push, merge, atau deploy | PASS (`git status`: hanya file checkpoint MCFITUR-33 dan satu dokumen tak terkait yang bukan buatan tugas ini, semuanya untracked) |

## 16. Risiko dan keterbatasan yang tersisa

* **S02 (callback OAuth) NOT MEASURED.** Skrip probe untuk login/callback OAuth tiruan ditolak plugin `cc-plugin-privacy`, dan sesuai instruksi tidak diakali. Butuh tindakan manual yang diotorisasi: developer menjalankan sendiri pengukuran login (misal dengan `!`) atau menyetujui pengecualian.
* Hash langsung artifact rilis lewat `sha256sum` juga ditolak plugin. Integritasnya dibuktikan lewat `identity-build.test.mjs` dan `git status`.
* Angka mock ≠ tagihan Cloudflare. Isolate, *eventual consistency*, CPU, dan cache browser tidak direproduksi.
* Dataset Notion, Calendar, dan Zoom kosong, sehingga panggilan yang bergantung data (dashboard, cron, agenda) adalah **batas bawah**.
* Biaya polling per pengguna mengasumsikan isolate tidak dibagi (upper bound). Baca konfigurasi dan cache Notion dibagi antar-pengguna di produksi.
* Model memakai volume aktivitas asumsi. Preferensi email dan langganan push nyata tidak diketahui.
* Batas kuota Cloudflare dan Gmail **belum diverifikasi** dengan dokumentasi resmi atau data akun.
* Jalur Zoom dan Google Calendar/Drive dengan data tidak diukur.

## 17. Checklist penerimaan

| Item | Status |
|---|---|
| Phase 1 inventaris backend dan frontend | PASS |
| Phase 2 harness offline di artifact asli | PASS |
| Phase 3 skenario 1–20 | PASS (16 diukur/disimulasikan; S02, S05, S06, S16 NOT MEASURED dengan alasan) |
| Phase 4 fan-out 1–100, varian A–G, riwayat 0/30/59/60 | PASS |
| Phase 5 kegagalan, kuota, dan konkurensi | PASS |
| Phase 6 model harian low/expected/high | PASS (ESTIMATE) |
| Phase 7 rekomendasi berperingkat | PASS (tidak diimplementasikan) |
| Usulan agregasi notifikasi (MCFITUR-35B) ditandai DEFERRED — PENDING OWNER APPROVAL | PASS |
| Perilaku notifikasi tidak berubah | PASS (tidak ada perubahan kode aplikasi) |
| Roadmap dan kebijakan keputusan terdokumentasi (§12a) | PASS |
| Phase 8 deliverable dan verifikasi akhir | PASS |
| Tidak ada perubahan aplikasi, fragmen, artifact rilis, tes lama, skema, atau produksi | PASS |

---

## Lampiran A: checklist pemantauan produksi untuk onboarding relawan

Untuk pemilik (Cloudflare Dashboard, tanpa terminal), dicek setiap hari pada jam yang sama selama 2 minggu pertama:

1. **Workers & Pages → Worker → Metrics:** jumlah request per hari dan error (5xx). Catat angka hariannya.
2. **Storage & Databases → KV → namespace `MC_KV` → Metrics:** grafik *writes* dan *reads* per hari. **Jika tulis mendekati 70% batas paket Anda**, hubungi developer. Jangan mengalihkan email ke mode harian (mode itu menambah tulis).
3. **Konfirmasi batas paket yang berlaku** (tulis, baca, hapus, list per hari) di halaman Plans/Usage, lalu kirim angkanya ke developer agar model diperbarui.
4. **Worker Logs (jika aktif):** cari `KV put gagal`, `MCFITUR-31 KV strict write failed`, dan `Notion sedang sibuk`.
5. **Gmail akun komunitas:** jumlah email terkirim per hari dan email gagal/bounce. Setiap pesan forum bisa mengirim email ke semua anggota proyek.
6. **Laporan pengguna:** "notifikasi tidak muncul", "pesan forum hilang", atau "status tugas kembali". Ini gejala kuota habis atau race (§8–§9).
7. Setelah 1 minggu: bandingkan angka nyata dengan model (§7) untuk kalibrasi.
