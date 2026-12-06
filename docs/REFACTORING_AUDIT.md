# Audit Fase 0 — MIS Muamalah Circle (5 Des 2026)

Status: **Analysis Completed → Waiting for Approval**. Belum ada kode, konfigurasi, KV, Notion, atau deploy yang diubah.

> **Pembaruan 6 Des 2026:**
> - Ada bukti production awal (§1a) dan baseline uji offline (§4a).
> - Keputusan implementasi dan prioritas baru dicatat di `docs/IMPLEMENTATION_PLAN.md`.
> - Temuan asli di bawah dipertahankan sebagai riwayat. Angka estimasi lama di §4 **digantikan** oleh §4a.

## Konteks
- Cloudflare mengirim peringatan "50% kuota terpakai". Sumber daya yang dimaksud **belum terverifikasi**.
- Senin, 7 Des 2026, 28 relawan baru mulai memakai aplikasi.
- Tujuan audit: menemukan penyebab boros sumber daya dan risiko data, lalu mengusulkan perbaikan berisiko rendah sebelum Senin.

Sumber yang diperiksa: `worker-v2-MCFITUR-30.js` (dibaca terarah, ±16.600 baris), plus `app.js` hasil dekompresi `Fn` (salinan sementara di scratchpad, bukan file repo). `CLAUDE.md`, `README.md`, dan `docs/REFACTORING_MASTER_PLAN.md` sudah dibaca.

Rujukan baris: `W:` = `worker-v2-MCFITUR-30.js`, `C:` = `app.js` hasil dekompresi `Fn` (perkiraan baris).

---

## 0. Ringkasan eksekutif
1. **Tersangka terkuat: KV writes** (batas gratis ±1.000/hari, perlu diverifikasi), bukan Worker requests. Penulis terbesar adalah status online (`mc19_online`), sekitar 30 tulis per jam per pengguna aktif.
2. **Risiko kehilangan data yang senyap (P0).** `U()` menelan error `KV.put`. Kalau kuota KV habis atau terkena limit 1 tulis/detik/kunci, simpanan proyek (`proj:*`), notifikasi, dan forum gagal, tetapi pengguna tetap melihat "berhasil".
3. **Race condition saat onboarding (P0).** Satu proyek = satu dokumen KV `proj:<id>` (anggota, tugas, forum, rapat). Kalau 28 relawan bergabung lewat link undangan dalam waktu bersamaan, sebagian anggota bisa hilang (*last-write-wins*, cache memori 30 detik, konsistensi KV ±60 detik).
4. **Tab dengan sesi kedaluwarsa tetap mengirim request** setiap 2 menit: `/api/notif` → 401 → halaman landing dirender ulang → `/api/public/landing`.
5. **Worker requests diperkirakan masih aman** (±8–25 ribu/hari untuk ±43 pengguna) dari batas gratis 100 ribu. Tetap ada pemborosan yang mudah dipangkas: polling ganda, polling saat tab tersembunyi, dan `app.js` yang di-cache hanya 5 menit.

## 1. Arsitektur saat ini (terverifikasi)
```mermaid
flowchart LR
  B[Browser SPA hash-router\napp.js 1,2 MB dari Fn] -->|/, /app.js, /app.css, logo| W
  B -->|/api/* polling + navigasi| W
  W[Cloudflare Worker 1 file\nFo router · Zo API · scheduled()] --> KV[(KV MC_KV\nsesi admin, config, notif,\nproyek proj:*, presence)]
  W --> N[(Notion API\ndata utama, cache memori isolate)]
  W --> G[Google OAuth/Drive/Gmail/Calendar]
  W --> Z[Zoom S2S]
  CRON[Cron 0 * * * * & 0 0 * * *] --> W
```
- **Tidak ada** `wrangler.toml`, `package.json`, `src/`, `public/`, atau tes di repo. Folder `alat-uji/` yang disebut README **tidak ada** di repo ini.
- Repo git: `notion-setup/` (remote GitHub, 1 commit "initial commit").
- Sesi login = cookie bertanda tangan HMAC, berlaku 12 jam tanpa perpanjangan (`W:3001`, `W:13462`). Tidak ada akses KV per request untuk sesi.
- Cache Notion hanya di memori isolate (`Pa`, `W:621–674`). Isolate baru selalu mulai dingin.
- Pembungkus KV `Ui()` (`W:11297–11342`): cache baca 30 detik per isolate dan *skip-write* bila nilainya sama.
- **Selisih repo vs production:** ~~belum diverifikasi~~ → **terverifikasi 6 Des:** production = MCFITUR-30 (dikonfirmasi pemilik), deployment `c70a08b2`, trafik 100%. Isi `worker-v2-MCFITUR-30.js` di repo identik dengan `HEAD` (git blob `02b665f4…`).

## 1a. Verifikasi production (6 Des 2026)

**Terukur (Cloudflare Dashboard)**

| Worker | Nilai | Catatan |
|---|---|---|
| Invocations | 26.230 | periode agregat **belum dikonfirmasi** |
| Subrequests | 34.120 | idem |
| Errors | 0 | lihat catatan F2 |
| CPU time | 2 ms (median deployment aktif 1,73 ms) | batas 10 ms/invocation; P99 belum diketahui |
| Wall time / request duration | 40 ms / 26 ms | |
| Request rate deployment aktif | 0,1 req/dtk | |

| KV (Desember, month-to-date) | Nilai |
|---|---|
| Baca | 49.150 (grafik 7 hari: ±49.200) |
| Tulis | **2.500 kumulatif, bukan per hari** (grafik 7 hari: ±2.500) |
| List / Hapus | 5 / 5 |
| Storage / jumlah kunci | 307,96 kB / 225 |

Aktivitas KV terutama terjadi 2–6 Des.

**Belum terverifikasi:**
- jumlah tulis KV per hari;
- sumber daya yang memicu email "50%";
- periode metrik Worker;
- CPU P99.

**Batas Free Plan (terverifikasi dari dokumentasi resmi)**
- Worker: 100.000 request/hari; 10 ms CPU/invocation.
- KV: 100.000 baca/hari; 1.000 tulis/hari; 1.000 hapus/hari; 1.000 list/hari; 1 tulis/detik ke kunci yang sama; storage 1 GB.
- Reset harian 00:00 UTC (07:00 WIB).
- Rujukan:
  - https://developers.cloudflare.com/kv/platform/limits/
  - https://developers.cloudflare.com/kv/platform/pricing/
  - https://developers.cloudflare.com/workers/platform/limits/

**Turunan (hitungan, bukan pengukuran)**
- Bila 2.500 tulis tersebar di 4–5 hari aktif (2–6 Des), rata-ratanya ±500–625 tulis/hari, yaitu ±50–63% batas harian. Ini konsisten dengan peringatan "50%", tetapi **belum membuktikan** sumbernya, dan hari puncak bisa lebih tinggi.
- Baca KV: rata-rata ±10–12 ribu/hari (±10–12% batas).
- Worker: 0,1 req/dtk ≈ ±8.600/hari bila stabil.

**Penilaian**
- Data tidak membenarkan backend atau database baru.
- **KV writes tetap tersangka utama**, tetapi kuota harian habis **belum terkonfirmasi**.
- **0 Worker error tidak membantah F2**, karena dua hal:
  - `U()` menelan error `KV.put`;
  - respons 5xx yang ditangani handler (`W:13150–13165`) tidak dihitung sebagai "error". Cloudflare hanya menghitung exception yang tidak tertangkap.

## 2. Matriks kepemilikan data (ringkas)
| Domain | Sumber kebenaran | Kunci / DB | Catatan konsistensi |
|---|---|---|---|
| Pengguna, peran, divisi | Notion "Akses Website" | cache `access-list` 120 dtk (memori) | Anggota baru bisa ditolak ±2 menit setelah ditambahkan |
| Tugas divisi, pengajuan, laporan, check-in | Notion | per DB | Retry 429 sudah ada (`W:661`) |
| **Proyek (anggota, tugas, forum, rapat, Hari H)** | **KV saja** | `proj:<id>`, `projidx` | Satu dokumen besar, baca-ubah-tulis → **lost update** |
| Notifikasi | KV | `notif:<email>` (60 item) | Baca-ubah-tulis per penerima |
| Status online | KV | `mc19_online` (satu kunci untuk semua) | Semua pengguna menulis ke kunci yang sama |
| Tanda baca forum | KV | `pjread:<pid>` | Kunci bersama per proyek |
| Statistik pemakaian | KV | `use:<tanggal>` | Kunci bersama per hari |
| Konfigurasi / admin | KV | `kendali_*`, `admin_*`, `access_cfg` | Dibaca ulang ±30 detik |

## 3. Temuan

### P0 — wajib sebelum Senin

**F1. Status online menulis KV ±30× per jam per pengguna**
- Bukti: client `mc19Start` → `setInterval(mc19Ping, 6e4)` (`C:3136`). Server `mc19Online` menulis `mc19_online` bila entri pengguna berumur lebih dari 2 menit atau rute berubah (`W:5102–5113`). Satu kunci dipakai bersama semua pengguna.
- Akar masalah: presence disimpan di KV global yang mahal untuk tulis, dengan interval pendek.
- Dampak (estimasi): ±30 tulis KV/jam/pengguna. 43 pengguna × 1,5 jam ≈ **1.900 tulis/hari, sudah di atas batas ±1.000**. Juga ±60 request/jam/pengguna dan risiko melanggar limit 1 tulis/detik/kunci saat onboarding.
- Solusi:
  - (a) **Disarankan:** pindahkan penyimpanan presence ke Cloudflare Cache API (`caches.default`, gratis, pola yang sama sudah dipakai di `mc19ZoomNow`, `W:5180–5207`). Tulis KV turun menjadi ±0. Konsekuensi: daftar "siapa online" dihitung per data center (semua pengguna Indonesia kemungkinan besar lewat PoP yang sama; ini asumsi).
  - (b) **Alternatif:** tetap di KV dengan jeda tulis 10 menit dan jendela online 12 menit (±6 tulis/jam/pengguna).
  - Keduanya mengubah perilaku presence, jadi **perlu persetujuan**.
- Kompleksitas: rendah. Risiko regresi: rendah–sedang (fitur "siapa online").
- Tes: tes node dengan mock KV penghitung operasi, simulasi 40 pengguna × 1 jam, bandingkan jumlah `put` sebelum/sesudah.
- **Pembaruan 6 Des (T4, teruji lokal):** keputusan akhir = **opsi A** (presence dimatikan sementara lewat flag `MC31_PRESENCE = !1`), bukan (a)/(b) di atas. Cache API presence tidak dipakai.
  - Diukur (mock, 40 pengguna × 60 menit, ping 60 dtk): `mc19_online` dari 60 baca / 800 tulis (rute tetap) atau 60 / 2.400 (pindah halaman tiap menit) **menjadi 0 / 0 / 0 hapus**.
  - Request Worker tetap sama (2.400 = 2.400), karena ping tetap jalan untuk badge, survei, dan Zoom.
  - Rincian di `docs/PROGRESS.md` → T4.

**F2. Kegagalan tulis KV disembunyikan → kehilangan data senyap**
- Bukti: `U()` menangkap error `put` dan hanya `console.log` (`W:6279–6286`). Semua simpanan proyek memakai `U` (contoh `W:4188`, `W:5692`, `W:5711`, `W:5727`). Respons tetap `{ok:true}`.
- Dampak: saat kuota habis atau terkena 429 per kunci, tugas, forum, dan anggota proyek hilang tanpa peringatan.
- 6 Des:
  - **Tereproduksi lewat handler sungguhan** (§4a).
  - Data KV-only kritis lain juga terdampak: `pjreg:*`, `daftar:*`/`daftaridx`, `accreq:*`/`accreqidx`, `aksesreq:*`/`aksesreqidx`, `vrep:*`/`vrepidx`, `projtrash`.
  - 0 Worker error di dashboard **tidak** membantah temuan ini (§1a).
- Solusi: tambah varian "tulis wajib" (mis. `kvPutStrict`) untuk `proj:*`, `projidx`, `projinv:*` yang melempar error → klien menampilkan "Gagal menyimpan, coba lagi". Kunci non-kritis (presence, usage) tetap memakai `U`. Ini perubahan perilaku (muncul pesan error), **perlu persetujuan**.
- Kompleksitas: rendah. Risiko: rendah.
- Tes: mock KV yang melempar error saat `put` → API proyek harus membalas status ≥500 dan UI menampilkan toast error.

**F3. Race condition pada dokumen proyek (onboarding lewat link undangan)**
- Bukti: `gabung` POST membaca `proj:<id>`, `members.push`, lalu menulis seluruh dokumen (`W:5673–5719`). Pola yang sama dipakai forum, tugas, dan rapat (`W:4157–4188`, `W:5727`). Cache baca 30 detik per isolate (`W:11316`) memperlebar jendela data basi.
- Dampak: bila banyak relawan bergabung atau menulis di forum yang sama dalam ±60 detik, perubahan bisa saling menimpa.
- Solusi:
  - (a) **Operasional, tanpa kode:** Koordinator menambahkan 28 relawan lewat menu Tim dalam satu sesi, atau relawan diminta bergabung bergiliran (jeda lebih dari 1 menit).
  - (b) **Kode, best-effort:** untuk tulis proyek, baca langsung dari KV mentah (lewati cache 30 detik `Ui`), lalu setelah tulis baca ulang untuk verifikasi keanggotaan dan ulangi sekali bila hilang.
  - **Keterbatasan:** KV tidak punya transaksi atau compare-and-swap. Solusi andal butuh format kunci baru (mis. `pjjoin:<pid>:<email>` yang digabung saat baca), yang perlu persetujuan dan sebaiknya dikerjakan setelah onboarding.
- Kompleksitas: (a) nol, (b) sedang. Risiko: (b) sedang.

**F4. Tab dengan sesi kedaluwarsa terus mengirim request**
- Bukti: `$.notifTimer = setInterval(..we(), 12e4)` (`C:414`) tidak pernah di-clear. Saat 401, `ft()` memanggil `Ti()` → `$l()` merender ulang landing, lalu `fetch("/api/public/landing")`. Sesi berlaku 12 jam, jadi tab yang dibiarkan semalaman terus berulang.
- Dampak: ±60 request/jam per tab kedaluwarsa yang terlihat, plus landing berkedip.
- Solusi: saat 401, hentikan semua timer (notif, ping, Hari H, forum) dan render landing sekali saja.
- **Pembaruan T5 (6 Des 2026, terukur dengan mock + fake timer, bukan production):**
  - Dampak v30/T4 terkonfirmasi: tab kedaluwarsa yang terlihat = 60 request/jam (30× `/api/notif` 401 + 30× landing), landing dirender 30×/jam. Timer ping juga tidak pernah dihentikan.
  - Bug tambahan yang ditemukan:
    - 401 paralel merender landing N× (4 request → 4 render, 4 toast);
    - 401 dari endpoint `public/*` juga mengeluarkan pengguna;
    - **401 basi dari sesi lama mengeluarkan sesi baru**;
    - ping lambat bisa bertumpuk (6 ping bersamaan dalam 5 menit);
    - respons ping basi menimpa badge/survei/Zoom setelah sesi berakhir.
  - Diperbaiki di T5 (frontend saja): tab kedaluwarsa = 2 request/jam pertama lalu 0; landing 1×; 0 timer terautentikasi. Rincian di `docs/PROGRESS.md` (T5).
- Kompleksitas: rendah. Risiko: rendah.

### P1 — prioritas tinggi (boleh sebelum Senin bila waktu cukup)

**F5. Polling notifikasi ganda**
- Bukti: `/api/notif` setiap 2 menit (`C:414`) dan `mc19/ping` setiap 1 menit, yang sudah mengembalikan `badges.unread` (`W:5127–5143`, `W:5235–5243`).
- Solusi: hapus timer `/api/notif` terpisah. Ambil daftar notifikasi hanya saat lonceng dibuka atau saat `unread` dari ping naik. Ping dijadikan 2 menit dengan sedikit jitter, berhenti saat tab tersembunyi (sudah) dan saat pengguna diam lebih dari 10 menit.
- Dampak (estimasi): −45 request/jam/pengguna aktif. Kesegaran notifikasi menjadi ≤2 menit (sama dengan sekarang).

**F6. Polling Hari H dan tanda baca forum tetap jalan saat tab tersembunyi**
- Bukti: Hari H `setInterval(..., 2e4)` dengan `fresh` (`C:2901`). Tanda baca forum `setInterval(..., 45e3)` (`C:3051`). Keduanya tanpa cek `document.hidden`.
- Solusi: hanya jalan saat tab terlihat. Hari H 60 detik, forum 90 detik.
- Dampak (estimasi): Hari H dari 180 menjadi ≤60 request/jam per penonton.

**F7. File aplikasi di-cache hanya 5 menit dan setiap request membaca konfigurasi**
- Bukti: `/app.js` dan `/app.css` memakai `max-age=300` (`W:13320–13330`). `mcKApply()` dijalankan di **setiap** `fetch`, termasuk logo dan ikon (`W:13148`, `W:15826`).
- Solusi: URL ber-versi (`/app.js?v=<hash>`) dengan `max-age=31536000, immutable` (index tetap `no-cache`). Lewati `mcKApply` untuk path statis.
- Dampak: lebih sedikit unduhan ulang 1,2 MB, lebih sedikit CPU dekompresi, lebih sedikit baca KV.

**F8. Token akses Google di-refresh di setiap request**
- Bukti: `Da(e)` dibuat per request (`W:13314`). Cache token hanya di dalam closure itu (`W:2418–2436`). Setiap request yang memakai Google memanggil `oauth2.googleapis.com/token`.
- Solusi: cache token di level modul (memori isolate, tanpa KV) sampai mendekati kedaluwarsa.

**F9. Fan-out notifikasi = 1 tulis KV per penerima**
- Bukti: `Q()` (`W:6287–6304`). Contoh: survei pekanan ke semua level (`W:5419–5430`), forum @semua, `mcPjDaily` (`W:4868`).
- Dampak (estimasi): satu siaran ke 43 orang = 43 tulis KV.
- Solusi: hanya didokumentasikan dulu. Mengubah format `notif:*` perlu persetujuan dan sebaiknya setelah onboarding.

### P2 / P3 — setelah onboarding
- **F10 (P2).** Token Zoom diminta di setiap panggilan (`mi`, `W:2896`); cache di memori. Cek paket Zoom dipaksa tiap jam (`W:5420`), sehingga ada 24 tulis `mc19_zoom` per hari; pertimbangkan jeda 6 jam (perlu persetujuan).
- **F11 (P2).** Saat boot, `/api/dashboard` penuh dipanggil hanya untuk badge sidebar Pengajuan (`C:` `fd()`); usulkan endpoint ringan. Setiap kunjungan anonim tetap memanggil `/api/me` → 401.
- **F12 (P2).** Kunci bersama `use:<hari>` dan `pjread:<pid>` rawan lost update. Dampak kecil (statistik dan tanda baca).
- **F13 (P2).** Workers Static Assets dan modularisasi membutuhkan `wrangler deploy`, sehingga mengubah alur tempel manual pemilik. Harus disepakati dulu; **tidak untuk sebelum Senin**.
- **F14 (P3).** Sisa kode PostgreSQL/Repliz, nama fungsi pendek hasil minify, dan tidak ada tes otomatis di repo (`alat-uji/` hilang).

### Temuan baru dari audit call-site T1 (6 Des 2026, terverifikasi di kode)
- **F15 (P0 kandidat, butuh persetujuan).** `/api/me` menulis `seen:<email>` langsung lewat `MC_KV.put` tanpa `catch` (`W:13630`).
  - Frekuensi: maks. 1× per 6 jam per pengguna.
  - Bila tulis KV gagal (kuota habis), kemungkinan besar `/api/me` dibalas 500, padahal endpoint ini dipakai saat boot aplikasi. **Belum diuji otomatis.**
  - Usulan: bungkus `catch`, karena data ini hanya metadata "terakhir dilihat".
- **F16 (P1).** Tulis langsung di luar `U()` yang tidak ditangkap, setelah data utama tersimpan, dapat mengubah sukses menjadi 500. Contoh: penghitung `daftar_ip` pada pendaftaran publik (`W:9429`), sehingga pengguna berpotensi mengirim ulang dan membuat duplikat. Masuk analisis T2.
- **F17 (P2, privasi).**
  - v30 mencatat kunci KV penuh di log saat tulis gagal (`KV put gagal: notif:<email>`), terverifikasi di tes. Build T1 sudah mencatat prefix saja.
  - Utang teknis konfigurasi/privasi: alamat penerima tetap notifikasi Koordinator ditanam di kode (konstanta `Tt`). Tidak diubah; perlu keputusan pemilik.
- **Pembaruan T2 (6 Des 2026):**
  - F15 diperbaiki di build lokal T2 (terbukti 500 di v30).
  - Definisi lengkap F16/F17 ada di `docs/PROGRESS.md` (Fase 1 / T2). `daftar_ip` terverifikasi sebagai **pembatas laju anti-penyalahgunaan** (5/IP/hari).
- **F18 (P1, baru).** Penggantian token link acara (`mcPjX`, `W:4528–4531`) memakai pola lama yang rusak:
  - token lama dihapus dulu, lalu `acara:<baru>` ditulis lewat `U()` **non-strict**;
  - validasi publik mewajibkan `proj.acara.token === token` (`W:4749–4752`).
  - Bila tulis `acara:` gagal, link lama **dan** baru mati tanpa peringatan.
  - Usulan: jadikan `acara:` kunci strict dan pakai urutan seperti reset undangan T2. Perlu persetujuan, karena di luar daftar kunci strict yang disetujui.
- **F19 (P1, baru, terverifikasi di tes).** `Ui().put` melewati tulis bila nilai sama dengan cache isolate (≤10 menit), tanpa memeriksa KV.
  - Isolate dengan cache basi bisa menganggap tulis "sudah ada" dan membalas sukses tanpa menulis.
  - Bukti: "Pulihkan" dari isolate basi → 200 `ok:true`, proyek tetap di Sampah (v30 dan T2).
  - Usulan: terkait F3b (ditunda); skip-write hanya bila entri cache berasal dari tulis isolate itu sendiri, atau baca langsung untuk operasi tulis proyek. Perlu persetujuan.
  - **Investigasi read-only (6 Des 2026, `f19-measure.mjs`):**
    - Akar masalah ada dua: **cache baca isolate 30 dtk** (keputusan dibuat dari data basi) **dan skip-write** (menyembunyikannya, dan melewati penanganan strict T1).
    - Memaksa tulis saja (A/B/C) **memperburuk** kasus pulihkan/hapus basi: proyek hilang dari semua daftar.
    - Hanya "kunci strict tanpa cache baca dan tanpa skip" (C+R) yang benar di mock. Biayanya +2,8% baca dan +0,7% tulis pada beban uji.
    - Penghematan skip-write di production tidak diketahui (penghitung tidak diekspos); di beban uji hanya 2 tulis/jam.
    - **LWW tetap ada** di semua varian pada KV asli.
    - Rencana T2b (usulan, belum disetujui) di `docs/PROGRESS.md` (Fase 1 / T3 → F19).
  - **T2b diimplementasikan lokal (6 Des 2026, C+R, 3 baris di `Ui()`).** Detail di `docs/PROGRESS.md` (Fase 1 / T2b).
    - F19 direproduksi di T5 (pulihkan/hapus basi → `ok:true` palsu) dan tidak terjadi lagi di T2b (mock, dua isolate).
    - Biaya terukur (mock, beban sama): baca KV +4,4% pada pemakaian normal 28 orang, 0% pada beban ping 40 orang; tulis +0% pada onboarding, +2,0% pada operasi proyek. Angka investigasi lama (+2,8% baca / +0,7% tulis) memakai beban berbeda dan belum memasukkan bypass delete.
    - **LWW dan lost update konkuren tetap ada** (terbukti di T5 dan T2b).
  - **Temuan baru 8b (P1, terverifikasi di tes):** `M()` (`W:6270`) mengembalikan default saat baca KV gagal. Pada baca-ubah-tulis indeks strict (mis. `projidx` saat buat proyek), baca yang gagal → indeks ditimpa hanya berisi entri baru, respons `ok:true`. Sudah ada di v30/T5 untuk isolate dingin; T2b memperbesar paparan karena cache 30 dtk yang tadinya menutupi kegagalan dihapus. Data `proj:*` tidak hilang (bisa dipulihkan), tetapi proyek hilang dari daftar. Usulan: `M()` melempar 503 `kvFail` untuk kunci strict. **Perlu persetujuan.**
    - **Pembaruan T2c (6 Des 2026, disetujui & diimplementasikan lokal):**
      - Audit lengkap (56 ekspresi baca kunci strict lewat `M()` + 2 helper dinamis; tabel di `docs/PROGRESS.md` Fase 1 / T2c) menemukan kelas 8b yang **lebih luas** dari 9 situs indeks:
        - daftar peserta acara `pjreg:<pid>`: baca gagal saat pendaftaran publik → seluruh daftar ditimpa 1 orang, `ok:true`;
        - catatan publik `/s/`: baca proyek gagal → catatan hilang, tetapi tetap redirect `?ok=1` dan pemilik tugas dinotifikasi;
        - persetujuan pendaftaran: baca proyek gagal → relawan diam-diam tidak ditambahkan, tanpa peringatan.
      - Semua tereproduksi di T5 dan T2b, dan diperbaiki di T2c dengan helper baca strict eksplisit `mc31MS` di jalur tulis saja. `M()` sendiri tidak diubah.
      - Sisa (tidak merusak data, didokumentasikan): daftar baca-saja, halaman publik HTML, dan cron masih menampilkan kosong / "tidak ditemukan" saat baca KV gagal.
- **Pembaruan T3 (6 Des 2026):** frontend kini menampilkan `partial`, `warnings`, `joinFailed`, dan hasil tidak pasti, serta mencegah kirim ganda di 14 situs mutasi. Matriks audit ada di `docs/PROGRESS.md` (Fase 1 / T3).
  - **F18 tetap ditunda** dan masuk checklist regresi manual.
  - F16: 500 setelah tersimpan kini tampil sebagai "tidak pasti" di pendaftaran publik; akar masalahnya tidak diubah.
  - F17: tidak diubah.
- Urutan yang berisiko parsial (untuk T2; **sudah ditangani di T2**, lihat PROGRESS):
  - keputusan akses halaman menulis `access_cfg` sebelum `aksesreq:` (`W:12248` → `W:12258`);
  - keputusan akun mengirim notifikasi sebelum menyimpan (`W:3827`).

## 4. Estimasi beban (semua ESTIMASI, belum diukur)
Asumsi: ±43 pengguna (28 relawan + ±15 pengurus), rata-rata 1,5 jam tab aktif per hari, ±20 navigasi per jam. Batas gratis (perlu diverifikasi di dokumentasi resmi): Workers 100 ribu request/hari dan 10 ms CPU/request; KV 100 ribu baca, 1.000 tulis, 1.000 hapus, 1.000 list per hari; 1 tulis/detik per kunci.

| Sumber | Sekarang | Setelah P0+P1 |
|---|---|---|
| Worker requests/hari | ±10–15 ribu (onboarding: ±25 ribu) | ±5–8 ribu |
| **KV writes/hari** | **±2.300–3.000** (presence ±1.900, notif ±200–300, seen/usage/proyek ±200) | **±300–500** dengan opsi (a) |
| KV reads/hari | ±20–40 ribu | ±10–20 ribu |
| Notion API | Lonjakan saat 28 pengguna login bersamaan (dashboard dan access-list per isolate dingin); perlu diukur | Sedikit turun (lebih sedikit `fresh`) |

Kesimpulan sementara: **KV writes paling mungkin menjadi batas pertama yang tembus**, dan saat itu terjadi F2 membuat datanya hilang tanpa peringatan.

> Tabel di atas adalah estimasi awal 5 Des. Angka "Sekarang" ternyata terlalu tinggi ±4–5× dibanding turunan dari metrik (§1a), karena asumsi 43 pengguna × 1,5 jam belum terjadi. Gunakan §4a.

## 4a. Baseline offline MCFITUR-30 dan proyeksi onboarding (6 Des 2026)

**Terukur di harness offline** (`alat-uji/mcfitur31/baseline.mjs`: mock KV, tanpa jaringan, bukan production)

| Skenario | Hasil |
|---|---|
| Presence, 40 pengguna × 60 menit, ping 60 dtk, rute tetap | 2.400 ping → **800 tulis `mc19_online`** (= **20 tulis/jam/pengguna aktif**), 81 baca |
| Presence, 1 pengguna pindah halaman tiap menit | 60 ping → **60 tulis** (1 per ping) |
| `/api/mc19/ping` lewat handler sungguhan | 200; field `badges, isK, isOp, online, survey, zoom`; **±9 baca KV per ping** (cache 30 dtk sudah kedaluwarsa pada interval 60 dtk); 1 tulis per ±3 ping |
| Gabung lewat link undangan, KV sehat | 200 `ok:true`, anggota tersimpan |
| **F2:** `put proj:*` gagal | **200 `ok:true`, anggota TIDAK tersimpan** (tereproduksi) |
| **F2:** semua `put` gagal (kuota habis) | 200 `ok:true`, tidak ada yang tersimpan (tereproduksi) |
| `U()` untuk 8 prefix kritis | semua error ditelan (tereproduksi) |
| `Va()` per respons 5xx | 1 baca + 1 tulis ke kunci bersama `errors` |
| **F3:** dua isolate, gabung berselang 10 dtk (cache baca 30 dtk) | keduanya `ok:true`, **satu anggota hilang** (tereproduksi) |
| F3: 5 gabung paralel dalam satu isolate | 5/5 tersimpan (mock tidak memodelkan konsistensi KV antarlokasi) |

**Proyeksi onboarding (ESTIMASI, asumsi dinyatakan)**
- Dasar saat ini: ±500–625 tulis/hari (turunan §1a).
- Presence relawan baru: 28 × 0,5–1 jam × 20 tulis ≈ **+280–560**. Angkanya lebih tinggi bila sering berpindah halaman (hingga 60/jam).
- Total ≈ **±780–1.200+ tulis/hari**, sehingga **berisiko melewati 1.000**. Begitu terlewati, F2 membuat data proyek hilang tanpa peringatan.
- Baca KV: 28 × 1 jam × ±540 baca (ping) ≈ +15 ribu, masih aman.
- Worker: 28 × 1 jam × ±90 request ≈ +2.500, masih aman.

## 5. Rencana stabilisasi sebelum Senin

> **Digantikan (6 Des 2026)** oleh `docs/IMPLEMENTATION_PLAN.md`.
> - Prioritas baru: F2 → F1 (opsi A: presence dimatikan sementara) → F4 → F3 (operasional saja). F6 bersyarat.
> - F5, F7, F8, dan presence via Cache API **ditunda**.
>
> Usulan lama di bawah dipertahankan sebagai riwayat.
Satu paket **MCFITUR-31**, dipatch di atas `worker-v2-MCFITUR-30.js`, cadangan `worker-rapi-sebelum-MCFITUR-31.js`, tetap memakai alur tempel manual:
1. F1: presence lewat Cache API (opsi a) atau KV 10 menit (opsi b).
2. F2: tulis wajib untuk `proj:*`, `projidx`, `projinv:*`.
3. F4: hentikan timer saat sesi berakhir.
4. F5 dan F6: satukan polling notifikasi, ping 2 menit + jeda saat diam, Hari H dan forum hanya saat tab terlihat.
5. F7: URL `app.js`/`app.css` ber-versi dengan cache panjang, dan lewati `mcKApply` untuk path statis.
6. F8: cache token Google di level modul.
7. F3 opsi (a): panduan onboarding untuk Koordinator (tanpa kode).

Pengujian:
- Tes node dengan mock KV/Notion/Google yang menghitung operasi, untuk membandingkan jumlah `put`/`get` sebelum dan sesudah pada simulasi 40 pengguna × 1 jam.
- `node --check` untuk sintaks.
- Checklist manual di browser (DevTools → Network): login, Beranda, lonceng, proyek (forum dan Hari H), tab tersembunyi, sesi kedaluwarsa, `/admin`, landing.

Rollback: tempel ulang `worker-v2-MCFITUR-30.js` atau pakai Cloudflare → Deployments → Rollback.

Dokumentasi: `docs/REFACTORING_AUDIT.md` (isi dokumen ini), `docs/PROGRESS.md`, serta baris di Notion Peta Fitur dan Permintaan Fitur (status *Siap Dites*).

## 5a. Audit call-site presence (T4, 6 Des 2026, terverifikasi di kode)

| # | Lokasi | Fungsi / perilaku | Operasi KV | Tanggung jawab lain | Flag OFF (default T4) | Flag ON |
|---|---|---|---|---|---|---|
| 1 | `mc19Online` (`W:5102–5118`) | baca `mc19_online`, perbarui entri pengguna (tulis bila >2 mnt atau rute berubah & >30 dtk), buang entri >1 jam, kembalikan yang aktif ≤5 mnt | 1 `get` per ping (lewat cache isolate 30 dtk `Ui`), `put` bersyarat (TTL 2 hari), **tanpa** `delete`/`list` (cleanup = tulis ulang objek) | tidak ada | `return []` **sebelum** akses KV → 0 baca/tulis/hapus | identik v30 |
| 2 | handler `GET /api/mc19/ping` (`W:5235–5243`), satu-satunya pemanggil #1 | `Promise.all([mc19Online, mc19Badges, mc19SCfg, mc19ZoomPlan])`, lalu `mc19SDue`, `mc19ZoomNow`; `online[].route` dihapus untuk non-Koordinator | lewat #1 + `notif:<email>`, `mc19_survey`, `mc19_zoom`, `mc19_sr:*`, `kendali_ops` (tidak berubah) | badge notifikasi, survei pekanan, peringatan Zoom 40 mnt, `isK`/`isOp` | semua field tetap; `online: []`; **tambahan** `presenceOff: true` | identik v30 (tanpa `presenceOff`) |
| 3 | cron `0 * * * *` / `0 0 * * *`, backup Kendali, `mc19SList` (`list` `mc19_sr:` saja) | — | **tidak** menyentuh `mc19_online` (cron: diuji runtime; lainnya: grep — string `"mc19_online"` hanya muncul 2× di kode, keduanya di #1) | — | tidak berubah | tidak berubah |
| 4 | frontend `mc19Ping` (app.js) | `T("mc19/ping?r=…")` tiap 60 dtk + saat tab kembali terlihat (>20 dtk) | — | memanggil `mc19BdApply`, `mc19ObsNav`, `mc19OnDraw`, `mc19ZBanner`, `mc19SvShow` | tidak diubah | tidak diubah |
| 5 | frontend `mc19OnDraw` / `mc19OnMount` (kartu `#mc19on` di Beranda) | render "Sedang online" + jumlah + daftar | — | tautan survei untuk `isK`/`isOp` ada di `mc19OnMount` (tidak disentuh) | kartu sama, judul "Sedang online", teks "Fitur status online dinonaktifkan sementara." — tanpa angka, titik hijau, atau daftar | identik v30 |
| 6 | Kendali → peta data (`kv("mc19_online","siapa online")`) | label teks saja | — | — | tidak berubah (bukan akses KV) | — |

Tidak ada caller lain, endpoint lain, atau Cache API untuk presence. Kunci `mc19_online` yang ada **tidak** dihapus/direset; ia kedaluwarsa sendiri (TTL 2 hari dari tulisan terakhir v30).

## 6. Data yang dibutuhkan dari Anda

Status 6 Des:
- Butir 1 sebagian terpenuhi (§1a).
- Butir 2 ✅ (MCFITUR-30).
- Butir 4 ✅ (F1 opsi A disetujui).
- Masih dibutuhkan, tetapi bukan penghambat implementasi lokal:
  - grafik tulis KV **per hari**;
  - isi email "50%";
  - periode metrik Worker;
  - CPU P99;
  - jumlah pengguna aktif harian.

Daftar asli (5 Des):
1. Screenshot email Cloudflare, atau Cloudflare → Storage & Databases → KV → Metrics, dan Workers & Pages → (worker) → Metrics untuk 7 hari terakhir.
2. Konfirmasi versi ter-deploy di Cloudflare → Deployments: apakah MCFITUR-30?
3. Perkiraan jumlah pengguna aktif dan lama pemakaian per hari.
4. Pilihan untuk F1: opsi (a) Cache API atau opsi (b) KV 10 menit.
5. Lokasi folder `alat-uji/` (tidak ada di repo) bila ingin memakai harness lama.
