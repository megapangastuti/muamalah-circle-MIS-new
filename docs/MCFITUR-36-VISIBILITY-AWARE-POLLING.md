# MCFITUR-36 — Polling forum & Hari H sadar-visibilitas

Status: **Ready for Testing** (8 Des 2026) — verifikasi otomatis selesai (§10); UAT browser pemilik, CI hosted, integrasi
Git, dan deployment produksi masih tertunda (§13). Implementasi di branch `perf/mcfitur-36-visibility-aware-polling-v2`
(dari `development` `9ea1824`). Belum di-stage/commit/push; belum dirilis; belum dideploy.

Persetujuan: `MCFITUR-36-PHASE-3-RECONSTRUCTION-OWNER-APPROVAL` (HC02, HC07, HC10, HC14, HC17, HC22 dan
`reviewedAssets.Fn`); `MCFITUR-36-PHASE-3-HC25-HC26-OWNER-APPROVAL` (HC25, HC26, ekuivalen `AE-POLLING-LIFECYCLE`). Implementasi ini adalah **rekonstruksi** dari pekerjaan sesi sebelumnya yang hilang (tidak pernah
di-commit); hash-nya berbeda dari nilai historis sesi itu (`14dbc7a0…`, `b99678c1…`, `ce174a61…`) dan tidak dipaksa sama.

## 1. Masalah (terverifikasi di kode P0B)

| Mekanisme | Interval | Tab tersembunyi (sebelum) |
|---|---|---|
| Notifikasi (`mc31NotifStart`) | 120 s | sudah berhenti — **tidak diubah** |
| Ping presence (`mc19Start`/`mc19Ping`) | 60 s | sudah berhenti — **tidak diubah** |
| Penanda baca forum (`mc19S.rdT`, `mc19ForumBind`) | 45 s | tetap GET `mc19/fread/<id>` (≈80/jam) |
| Hari H (`window.__mcXpoll`, `mcXHariH`) | 20 s | tetap GET `projects/<id>` (≈180/jam) |

Selain itu: callback Hari H async tanpa pengaman → request lambat bisa tumpang tindih; respons Hari H proyek lama yang
datang setelah pindah proyek memanggil `go()` dan **menimpa `window.__mcXpoll` proyek baru** (polling proyek baru berhenti
diam-diam). Container `#pjb` dibuat ulang per render, jadi respons basi tidak tampil, tetapi mengambil alih slot timer.

## 2. Perubahan (frontend saja, aset `Fn`)

Satu fragmen: `src/legacy/11-asset-Fn-app-js.js` (via `scripts/asset-fn.mjs` decode → edit → encode). Diff terdekode:
+7 baris, 2 baris diubah.

- Helper baru (top-level, tepat **sebelum** blok patch T5-0 agar patch historis tetap utuh):
  `mc36Poll(key, ms, ok, run)` (satu instance per key `forum`/`harih`, mencatat generasi sesi), `mc36Ok(p)` (instance masih
  terbaru, generasi sesi sama, `mc31Halt` false, view masih valid), `mc36Run(p)` (single-flight, `finally` melepas flag),
  `mc36Tick(p)` (tab tersembunyi → tandai *miss*, tanpa request; jarak minimum `ms/2` setelah refresh terakhir),
  `mc36Resume()` (satu listener `visibilitychange` seumur halaman; saat terlihat lagi: maksimal satu refresh per instance
  yang melewatkan tick).
- Forum: POST baca awal **tidak berubah**; tick 45 s lewat `mc36Tick`. Hari H: tick 20 s lewat `mc36Tick`; setelah `await`
  respons dibuang bila instance/sesi/view/modal sudah tidak valid.
- Tidak berubah: handle timer (`mc19S.rdT`, `window.__mcXpoll`), `mc31Stop`/`mc31Out`/`mc31Begin`, notifikasi, ping,
  backend, otorisasi, skema Notion, KV, integrasi.
- Perubahan perilaku yang terlihat pengguna: data forum/Hari H tidak diperbarui selama tab tersembunyi; diperbarui sekali
  saat tab terlihat lagi (bila ada tick terlewat). Respons yang tiba saat modal Hari H terbuka tidak dirender (tick berikutnya
  mengambil ulang).

## 3. Identitas kandidat (Node v24.14.0, zlib 1.3.1-e00f703, Windows)

| | Nilai |
|---|---|
| Fn terdekode | `afc910c10008b821fb6428df087d741900c65c169747f761102d786c2d5833d4`, 1.203.454 byte |
| Fragmen | `c68041a91582e980ab784cfbe23ec28152b76c21af0fe366d54cc15489f97ca7` |
| Artefak `dist/worker.js` | `58074722f8fc57900e29195bcb1495f139e1576f382efe45e959e77b9f530fa9`, 1.368.637 byte (build berulang identik) |
| Baseline P0B | artefak `62b20468…acfa` (1.368.011 byte), Fn `1dfa6e81…0581a` |

## 4. Verifikasi fokus (wajib, di dalam A5 — tanpa A12)

`alat-uji/mcfitur36/test-polling.mjs` menjalankan fungsi asli `app.js` dari **artefak hasil build** di sandbox MCFITUR-31
dengan jam virtual deterministik (batas timer didefinisikan di header file). 25 skenario / 48 cek: interval terlihat
(forum 1 POST + 80 GET/jam, Hari H 180/jam, jarak tepat 45 s / 20 s), tab tersembunyi (0 request periodik), POST awal,
resume hanya setelah tick terlewat, tanpa duplikat segera, single-flight (respons 50 s / 100 s), respons proyek basi ditolak,
render berulang, pembersihan timer, akumulasi listener, logout, sesi kedaluwarsa, login berikutnya, modal, pemulihan error,
jarak minimum, notifikasi & ping tidak berubah. Enam mutan (tanpa cek tersembunyi, tanpa single-flight, tanpa validasi
pasca-await, tanpa resume, tanpa jarak minimum, tanpa generasi sesi) wajib terdeteksi.

Bukti `alat-uji/mcfitur36/work/polling-results.json` (git-ignored) divalidasi `alat-uji/mcfitur36/evidence.mjs`: run id
sama, sha artefak sama, sumber = artefak (bukan working copy), 25 skenario & 6 mutan wajib per id, tanpa skip/kegagalan.
Dipakai oleh `test-regression.mjs` (skenario `FE-visibility-polling`) dan oleh `verify-all.mjs` A5; uji negatif T5.7
(`scripts/tests/transition.test.mjs`, 24 kasus ditolak).

Hasil: **25/25 skenario, 48/48 cek, mutan 6/6 terdeteksi** (SIMULASI, bukan trafik browser).

## 5. Perbandingan sumber daya (simulasi per jam, bukan produksi)

| | P0B | Kandidat |
|---|---|---|
| Forum terlihat | 1 POST + 80 GET | 1 POST + 80 GET |
| Forum tersembunyi | 81 | 1 (POST awal saja) |
| Hari H terlihat / tersembunyi | 180 / 180 | 180 / 0 |
| Hari H lambat (50 s) | dapat tumpang tindih (analisis kode) | maks. 1 in-flight |
| Notifikasi terlihat / tersembunyi | 31 / 1 | 31 / 1 |
| Ping terlihat / tersembunyi | 61 / 1 | 61 / 1 |

Setiap request = 1 invocation Worker (+ operasi KV/Notion di backend, tidak berubah per request; A6 tidak berubah).
Penghematan produksi **tidak diukur**.

## 6. Perubahan harness aktif (disetujui)

- `alat-uji/mcfitur34/frontend.mjs`: `POLL_ANCHORS` = implementasi aktif (forum/Hari H lewat `mc36Tick`);
  teks MCFITUR-31 tetap sebagai `POLL_ANCHORS_HISTORICAL`; `simulate()` mendeteksi implementasi
  (`pollingImplementation()`), sehingga reproduksi historis CH-01 di artefak kanonik tetap 81/180.
- `test-regression.mjs`: FE-polling + ekspektasi tersembunyi (forum 1, Hari H 0; terlihat tidak berubah); skenario baru
  `FE-visibility-polling` (33 cek). A5: 34 skenario / 156 cek.
- `test-known-issues.mjs` + `known-issues.json`: lifecycle baru `resolved-pending-browser` (§8).
- `historical-only.json`: 8 deklarasi divergensi MCFITUR-36 (§7), `reviewedAssets.Fn = afc910c1…`; asersi HC25/HC26
  didaftarkan.
- `active-equivalents.mjs`: ekuivalen baru `AE-POLLING-LIFECYCLE` (§7). Tanpa import statis sandbox (fixture transisi
  tidak menyalin `fnsandbox.mjs`); hanya `evidence.mjs` yang diimpor.
- `test-polling.mjs`: variabel `MC36_POLLING_OUT` (lokasi bukti alternatif, dipakai `AE-POLLING-LIFECYCLE`).
- `scripts/verify-all.mjs`: hitungan A5/A7/A9 direkonsiliasi dari hasil nyata, ekuivalen Track A 10, validasi bukti
  polling di A5, `MC36_POLLING_OUT` dibersihkan dari env anak,
  `alat-uji/mcfitur36` masuk fingerprint input harness. `scripts/tests/transition.test.mjs`: T5.7 (51 tes), fixture
  harness menyertakan `alat-uji/mcfitur36`.
- Tidak diubah: asersi historis, baseline sumber daya, suite MCFITUR-31, `MANDATORY_STEPS`, CI, `release.mjs`.

## 7. Divergensi historis

Disetujui dan dideklarasikan (approval `MCFITUR-36-PHASE-3-RECONSTRUCTION-OWNER-APPROVAL`; tetap dijalankan di Track H
dan lulus pada run yang sama; ekuivalen Track A PASS 10/10):

| ID | Suite | Ekuivalen aktif | Approval |
|---|---|---|---|
| HC02 | test | AE-ASSET-Fn (reviewed digest), AE-CLIENT-PATCHES | `…-RECONSTRUCTION-OWNER-APPROVAL` |
| HC07 | test-t3 | AE-ASSET-Fn, AE-CLIENT-PATCHES | idem |
| HC10 | test-t4 | AE-ASSET-Fn, AE-CLIENT-PATCHES | idem |
| HC14 | test-t5 | AE-ASSET-Fn, AE-CLIENT-PATCHES | idem |
| HC17 | test-t2c (Fn saja; Jn/zn/Hn tetap lulus) | AE-ASSET-Fn | idem |
| HC22 | test-t4 | AE-PRESENCE-FLAG, AE-ASSET-Fn | idem |
| HC25 | test-t5 (`test-t5.mjs:284`, `exactly one new event listener in app.js (the logout-link click, registered once at load)`) | AE-POLLING-LIFECYCLE | `MCFITUR-36-PHASE-3-HC25-HC26-OWNER-APPROVAL` |
| HC26 | test-t5 (`test-t5.mjs:285`, `39. interval unchanged: mc19Reads(u,t,a,!1)},45e3)`) | AE-POLLING-LIFECYCLE | idem |

HC25: historis `[86, 87]` → PASS (Track H); aktif `[86, 88]` (+1 listener `visibilitychange` seumur halaman, disengaja).
HC26: teks `mc19Reads(u,t,a,!1)},45e3)` ada di MCFITUR-30 (PASS Track H); di artefak aktif callback-nya kini
`mc36Tick(mc36f)},45e3)` dengan interval 45 detik yang sama. Asersi `test-t5.mjs:283` (jumlah
setInterval/setTimeout/fetch/T = MCFITUR-30) tetap **PASS** tanpa deklarasi.

`AE-POLLING-LIFECYCLE` (`alat-uji/mcfitur34/active-equivalents.mjs`, dijalankan di A4 — tidak bergantung pada A5):

- Tanpa helper mcfitur36 (artefak kanonik / historis): lulus hanya bila jumlah listener dan pernyataan polling forum /
  Hari H **sama persis** dengan referensi.
- Dengan helper mcfitur36: jumlah registrasi listener = referensi + 1; tepat satu
  `document.addEventListener("visibilitychange",mc36Resume)`; setiap situs registrasi listener referensi tetap ada;
  forum `45e3` + POST baca awal `mc19Reads(u,t,a,!0)` tepat sekali; Hari H `2e4` tepat sekali; pernyataan notifikasi
  (`12e4`) dan ping (`6e4`) tidak berubah.
- Runtime: menjalankan `alat-uji/mcfitur36/test-polling.mjs` **baru** pada artefak yang sama (run id unik, file bukti
  sementara di folder temp OS, dihapus setelahnya; tanpa working copy, tanpa bukti lama), lalu memvalidasi bukti dengan
  `pollingEvidenceErrors` (run id, sha256 artefak, 25 skenario / 48 cek, 6/6 mutan) dan mewajibkan S01, S02, S09, S13 lulus.
- Uji negatif satu kali (tidak di-commit, string app.js dimutasi di memori): listener `visibilitychange` dihapus, listener
  per polling (tanpa guard), forum `6e4`, POST awal dihapus, Hari H `3e4`, timer notifikasi diubah, satu listener referensi
  hilang, listener tambahan tanpa helper — semuanya **FAIL**; artefak tanpa helper dengan teks sumber mcfitur36 → runtime
  FAIL (exit 1, tanpa bukti). Referensi historis dan kandidat yang disetujui → PASS.

## 8. CH-01

Lifecycle `resolved-pending-browser` → status **RESOLVED — SIMULATION VERIFIED (BROWSER PENDING)** (tidak dihitung sebagai
RESOLVED — VERIFIED). Artefak aktif: `{ forumHidden: 1, harihHidden: 0, notifHidden: 1, pingHidden: 1 }`; artefak kanonik
MCFITUR-31 tetap `KNOWN ISSUE REPRODUCED` (81/180). Kriteria penghapusan ("simulation **and** a browser check") belum
dipenuhi; promosi ke `resolved` setelah UAT browser adalah perubahan registry terpisah yang direview.

## 9. UAT browser (pemilik) — daftar periksa

### 9.1 Menyalakan lingkungan lokal (dijalankan pengembang, Git Bash, dari root repositori)

```bash
export PATH=/d/installation/AppData/nvm/v24.14.0:$PATH   # Node v24.14.0 untuk sesi terminal ini
node -v                                                  # harus v24.14.0
node scripts/build.mjs                                   # dist/worker.js = 58074722…
npm --prefix alat-uji/local-dev run dev                  # tunggu: "5/5 ready — open http://127.0.0.1:8787/__dev/"
```

- Buka `http://127.0.0.1:8787/__dev/` di profil browser khusus (Chrome), masuk sebagai **Koordinator (admin)** (dua
  proyek: Proyek Uji dan Proyek Uji Kedua) atau **Anggota proyek**.
- Matikan: **Ctrl+C** di terminal. Data uji kembali bersih: `npm --prefix alat-uji/local-dev run reset` (server mati dulu).
- Data seluruhnya sintetis; tidak terhubung ke Notion/KV/Google/Zoom produksi.

### 9.2 Chrome DevTools

1. **F12** (Mac: Cmd+Opt+I) → tab **Network**. Centang **Preserve log**; jangan centang *Disable cache*.
2. Kotak **Filter**: ketik `fread` (forum) atau `projects/` (Hari H). Klik kanan judul kolom → aktifkan **Method**;
   kolom **Waterfall** / **Time** untuk melihat jarak dan durasi request.
3. Arahkan kursor ke baris request untuk melihat jam mulai (atau buka request → **Timing**). Catat jam request terakhir
   sebelum menyembunyikan tab.
4. Throttling: menu **No throttling** → **Slow 3G** (kembalikan ke *No throttling* setelah langkah itu).
5. DevTools harus tetap terbuka di jendela yang sama; "menyembunyikan tab" = klik tab browser lain di jendela yang sama
   (bukan menutup DevTools). Ponsel: Chrome Android → `chrome://inspect` di komputer (opsional) atau amati hasil di layar.

**Sinkronisasi waktu untuk uji sembunyi singkat:** sembunyikan tab **segera setelah** satu request periodik muncul, dan
kembali **sebelum** tick berikutnya: forum (interval 45 detik) → kembali dalam < 35 detik; Hari H (20 detik) → kembali
dalam < 12 detik. Jika kembali setelah tick terlewat, satu refresh saat kembali adalah perilaku yang **benar** (bukan
gagal). Untuk uji sembunyi panjang, sembunyikan ≥ 2 menit (pasti melewatkan tick).

### 9.3 Daftar periksa (catat: tanggal, browser + versi, perangkat, hasil per langkah, tangkapan layar Network)

| # | Langkah | Hasil yang diharapkan |
|---|---|---|
| 1 | Buka proyek → **Forum diskusi** (filter `fread`) | satu `POST mc19/fread/<id>` langsung; lalu `GET mc19/fread/<id>` setiap ±45 detik |
| 2 | Sembunyikan tab ≥ 2 menit, lalu kembali | **tidak ada** GET selama tersembunyi; **tepat satu** GET saat kembali; lalu ±45 detik lagi |
| 3 | Sembunyikan segera setelah satu GET, kembali < 35 detik | tidak ada request tambahan saat kembali; GET berikutnya pada jadwal biasa |
| 4 | Tab **🎤 Hari H** (filter `projects/`) | `GET projects/<id>` setiap ±20 detik |
| 5 | Hari H: sembunyikan ≥ 2 menit, kembali | tidak ada request selama tersembunyi; tepat satu saat kembali |
| 6 | Hari H: sembunyikan segera setelah satu GET, kembali < 12 detik | tidak ada request tambahan |
| 7 | Hari H: buka modal (mis. **🚨 Lapor kendala**) ±1 menit, tutup | tidak ada `projects/` selama modal terbuka; berlanjut setelah ditutup |
| 8 | Koordinator: Hari H Proyek Uji → langsung Hari H Proyek Uji Kedua | hanya `projects/<id kedua>` yang berlanjut ±20 detik; tidak ada lagi request proyek pertama; tampilan tidak tertimpa data proyek pertama |
| 9 | Hari H dengan **Slow 3G** ±2 menit | request `projects/` tidak tumpang tindih (yang baru mulai setelah yang lama selesai) |
| 10 | **Keluar**, tunggu 1 menit; masuk lagi lewat `/__dev/` | setelah keluar tidak ada `fread`/`projects/`; setelah masuk lagi polling forum/Hari H berjalan normal (tidak dobel) |
| 11 | Filter `notif` lalu `ping` (atau tanpa filter) | badge notifikasi diperbarui ±2 menit, ping status online ±60 detik — seperti sebelumnya, dan tetap berhenti saat tab tersembunyi |
| 12 | Forum: kirim pesan, lampiran, tag/balas | berfungsi normal; tanda ✓/✓✓ "Dibaca" diperbarui |
| 13 | Ponsel (atau DevTools *device toolbar* + uji nyata di ponsel bila memungkinkan): buka Forum/Hari H, minimalkan browser 2 menit, buka lagi | data diperbarui sekali, tanpa error, tampilan normal |

Hasil UAT dicatat oleh pemilik/pengembang; Claude tidak mengklaim UAT lulus. Setelah UAT lulus, promosi CH-01 ke
`resolved` adalah perubahan registry terpisah yang direview (§8).

## 10. Regresi wajib dan smoke

- **Final** — verify-all penuh run `2026-12-08T090242322Z-26300` (Node v24.14.0 termasuk child process, 708 s):
  **15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE (P1)**.
  - Track H tidak berubah: H1 17/17, H2 27/27, H3 **666/0/23**, H4 13/13.
  - A1 artefak `58074722…` (1.368.637 byte), A2 22/22, A3 31/0/0.
  - A4 **556 lulus + 11 divergensi terdeklarasi / 0 gagal / 20 skip, ekuivalen 10/10**. Ke-11 deklarasi registry semuanya
    terpakai (HC02, HC07, HC10, HC14, HC17, HC21, HC22, HC23, HC24, HC25, HC26), masing-masing `historicallyReverified: true`
    pada run yang sama; tidak ada deklarasi basi.
  - A5 34/34 skenario, 156 cek, network tak terduga 0; polling 25/25 skenario, 48 cek, mutan 6/6.
  - A6 101 asersi (improved 0); A7 8 reproduced (2 partially mitigated) / 1 RESOLVED — VERIFIED / 1 RESOLVED — SIMULATION
    VERIFIED (BROWSER PENDING); A8 30/30; A9 51/51 (termasuk T5.7 bukti polling negatif dan T3.8 semua ekuivalen lulus di
    artefak kanonik); A10 46/46; A11 41/41.
  - Identitas setelah run: fragmen `c68041a9…`, artefak `58074722…` — tidak berubah.
- Run sebelumnya `2026-12-08T084026274Z-2480` (sebelum HC25/HC26 disetujui): 14 PASS / 1 FAIL (A4: 2 asersi gagal).
- Smoke local-dev (artefak `58074722…` yang sama, disalin byte-identik): Fase 1 **85 PASS / 0 FAIL / 1 NOT VERIFIED** (E7),
  Fase 2 **60 PASS / 0 FAIL / 1 NOT VERIFIED** (A37) — sama dengan baseline T7B.2. Artefak tidak berubah sejak smoke ini.

## 11. Rollback

Kode: kembali ke `development` `9ea1824` (P0B; artefak `62b20468…acfa`). Produksi (setelah deployment yang disetujui):
Cloudflare *Deployments → Rollback* ke version ID yang dicatat sebelum deploy, atau snapshot rilis sebelumnya
(`rollbackTo` di release notes). Tidak ada perubahan data, KV, skema, atau konfigurasi.

## 12. Risiko dan keterbatasan

- Hasil polling adalah simulasi sandbox; perilaku browser nyata (throttling timer tab tersembunyi, bfcache, ponsel) baru
  terbukti lewat UAT §9.
- Timer interval tetap berjalan lokal saat tersembunyi (tanpa request); browser biasanya memperlambatnya.
- Determinisme encode di Linux/CI hosted: NOT VERIFIED (build tidak merekompresi; fragmen dipakai apa adanya).
- Tidak diubah / ditunda: MCFITUR-35B, MCFITUR-37, MCFITUR-37A, MCFITUR-38, koordinasi antar-tab, migrasi static asset.
- `AE-POLLING-LIFECYCLE` menjalankan ulang verifikasi polling fokus (±2 detik) di A4 secara independen dari A5 — disengaja
  agar A4 tidak bergantung pada bukti A5.

## 13. Status per area

| Area | Status |
|---|---|
| Verifikasi otomatis (verify-all penuh, polling fokus, smoke local-dev) | **Selesai** — §10 |
| HC25/HC26 + `AE-POLLING-LIFECYCLE` | **Selesai** — terdaftar, dideklarasikan, terpakai, divalidasi historis |
| UAT browser pemilik | **Tertunda** — §9 (CH-01 tetap SIMULATION VERIFIED, BROWSER PENDING) |
| CI hosted (`verify-all (generated artifact)`) | **Tertunda** — butuh commit/push/PR yang disetujui terpisah |
| Integrasi Git (commit, push, PR ke `development`) | **Tertunda** — butuh persetujuan terpisah; `AGENTS.md` dikecualikan |
| Snapshot rilis / deployment produksi | **Tertunda** — butuh persetujuan pemilik (`docs/RELEASE_CHECKLIST.md` §H) |
| Dokumentasi Notion (Peta Fitur, Permintaan Fitur) | **Belum dilakukan** (tidak diizinkan di fase ini) |
| NOT VERIFIED | E7 (DNS/UDP internal workerd), A37 (pembuatan Calendar/Zoom oleh aplikasi di local-dev), determinisme encode di Linux/CI, perilaku browser nyata & ponsel, penghematan produksi |
| Ditunda | MCFITUR-35B, MCFITUR-37, MCFITUR-37A, MCFITUR-38, arsitektur modular lanjutan |
