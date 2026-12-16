# IMPLEMENTATION PLAN — MCFITUR-31 (stabilisasi sebelum onboarding 7 Des 2026)

## Status

| Tugas | Status |
|---|---|
| T0 | ✅ selesai (6 Des 2026) |
| T1 | ✅ diimplementasikan & teruji lokal (6 Des 2026). Build T1 = **artefak antara, bukan kandidat rilis** |
| T2 (+F15) | ✅ diimplementasikan & teruji lokal (6 Des 2026). Build kumulatif T1+T2 = **artefak antara, bukan kandidat rilis** |
| T3 | ✅ diimplementasikan & teruji lokal (6 Des 2026). Build kumulatif T1+T2+T3 = **artefak antara, bukan kandidat rilis** |
| F19 / T2b | ⚠️ **T2b (C+R) diimplementasikan & teruji lokal (6 Des 2026), status PARTIAL**: F19 terbukti diperbaiki di mock, tetapi ditemukan risiko 8b (baca strict gagal → `M()` mengembalikan default → indeks bisa tertimpa dengan `ok:true`; T2b menambah paparannya). Perbaikan 8b butuh persetujuan terpisah. Build kumulatif T1–T5+T2b = **artefak antara, bukan kandidat rilis** |
| T6 | 📝 **Runbook operasional onboarding** (`docs/ONBOARDING_RUNBOOK.md`, 6 Des 2026). Hanya dokumentasi, perilaku aplikasi tidak berubah. Mitigasi operasional F3; **F3 belum diperbaiki secara arsitektur**. Menunggu review |
| 8b / T2c | ✅ **T2c diterima (PASS lokal) oleh reviewer**; T2b diterima **hanya bersama T2c**; build T2b-saja tetap diblokir. Build gabungan = artefak antara, belum disetujui untuk production. Riwayat: **T2c diimplementasikan & teruji lokal (6 Des 2026)**: baca strict eksplisit (`mc31MS`) di jalur tulis yang diaudit; baca indeks dipindah sebelum tulis pertama. Blocker 8b tertutup di mock untuk 9 situs indeks + daftar peserta acara (`pjreg:`) + catatan publik `/s/`. Build T2b-only (`{ noT2c: true }`) tetap **diblokir untuk rilis**. Build kumulatif T1–T5+T2b+T2c = **artefak antara, bukan kandidat rilis** |
| T4 | ✅ diimplementasikan & teruji lokal (6 Des 2026): presence nonaktif lewat `MC31_PRESENCE = !1`. Build kumulatif T1+T2+T3+T4 = **artefak antara, bukan kandidat rilis** |
| T5 | ✅ diimplementasikan & teruji lokal (6 Des 2026): siklus sesi & polling (frontend saja, 9 patch `app.js`). Build kumulatif T1+T2+T3+T4+T5 = **artefak antara, bukan kandidat rilis** |
| T6 | ✅ diterima reviewer (runbook `docs/ONBOARDING_RUNBOOK.md`). Riwayat: "disetujui; menunggu persetujuan eksplisit untuk mulai" |
| T7A | ✅ **PASS (6 Des 2026)**: regresi final 645/0/23, review sumber dan keamanan tanpa blocker, RC `worker-v2-MCFITUR-31.js` (sha256 `e3ca1bba…`, 1.362.955 byte) = **Release Candidate / Ready for Manual Testing**, belum siap produksi. Dokumen: `docs/RELEASE_CHECKLIST.md`, `docs/RELEASE_NOTES_MCFITUR31.md` |
| T7B.2 | 🔄 **Fase 2 — Ready for Testing (7 Des 2026, branch `chore/t7b2-local-development`, belum di-commit)**: lingkungan lokal Miniflare/workerd dengan Network Guard Worker (D9), KV lokal `.state/`, data fiktif, mock Notion/Google/Gmail/Zoom/push, login lokal lewat rute OAuth asli aplikasi dengan Google tiruan, CSP ditegakkan. Smoke otomatis: Fase 1 85/0/1 NOT VERIFIED, Fase 2 60/0/1 NOT VERIFIED. Menunggu uji browser manual pemilik. Riwayat: 6 Des 2026 sempat DEFERRED — ACCEPTED RISK |
| T7B.3 | ⏸️ **DEFERRED — ACCEPTED RISK** (6 Des 2026): uji browser dan ponsel lokal penuh ditunda. **Belum ada uji manual yang selesai** |
| T7B.4 | ✅ **Persiapan selesai (6 Des 2026)**: verifikasi produksi (instruksi + data pemilik), review Git dan rencana staging, gerbang otomatis final 666/0/23, rencana deploy, smoke test, rollback, dan pemantauan (`RELEASE_CHECKLIST.md` F). **Menunggu persetujuan** staging, commit, dan deploy |
| T7B / T7B.1 | 🔄 **Sebagian selesai (6 Des 2026)**: header RC dikoreksi lewat `build.js` → RC `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0` (1.362.976 byte; beda dari `e3ca1bba…` hanya baris 1). Guard isolasi `rc-guard.mjs` dipasang di 8 suite. Regresi 666/0/23, draf 37/0 ×2. Usulan lingkungan lokal (Wrangler) **menunggu persetujuan**. Riwayat: "belum disetujui. Usulan: header RC dan guard tes, …" |

| | |
|---|---|
| **Basis** | `worker-v2-MCFITUR-30.js`: production, deployment `c70a08b2`, git blob `02b665f4…`, sha256 `40b42e2b…` |
| **Keluaran** | file baru `worker-v2-MCFITUR-31.js`, dibangun oleh `alat-uji/mcfitur31/build.js`. Pemilik menempelnya manual lewat Cloudflare → Edit Code. MCFITUR-30 tidak diubah dan menjadi titik rollback. |
| **Batasan tetap** | Workers + Notion + KV yang ada. Format kunci KV tidak berubah. Tanpa DB/backend/layanan berbayar/pipeline deploy baru. Tanpa migrasi data. UI, API, dan otorisasi tetap, kecuali perubahan perilaku yang disetujui di bawah. |
| **Deploy, commit, Notion production** | hanya dengan persetujuan eksplisit terpisah |

## Keputusan yang disetujui (6 Des 2026)

| ID | Keputusan |
|---|---|
| F1 | **Opsi A: presence dimatikan sementara** lewat flag `MC31_PRESENCE=false`. Lihat rincian di bawah tabel. |
| F2 | **Tulis strict** untuk data KV-only kritis, setelah verifikasi call-site. Lihat rincian di bawah tabel. |
| F2 partial failure | **Tidak ada delete kompensasi otomatis**, kecuali keamanannya dibuktikan dengan tes. Lihat rincian di bawah tabel. |
| F4 | Siklus sesi & polling diperbaiki. Lihat rincian di bawah tabel. |
| F3 | **Operasional saja** (panduan Koordinator). Penyimpanan proyek tidak didesain ulang sebelum onboarding. Menunggu 1–2 menit **tidak menjamin** konsistensi KV. |
| F6 (T9) | **Bersyarat**: hanya setelah semua tugas wajib lulus **dan** atas persetujuan terpisah. Interval tetap 20 dtk (Hari H) dan 45 dtk (forum); polling hanya dijeda saat tab tersembunyi. |
| Ditunda | T8/F5 (interval ping/notif/idle **tidak diubah**), T10/F8, F7, F9, F10, F11, F12, F13, F14, migrasi data proyek, presence via Cache API |

**F1 — opsi A (presence dimatikan)**
- Nol baca dan nol tulis `mc19_online`; kunci yang ada tidak disentuh.
- Endpoint ping tetap ada. `badges`, `survey`, `zoom`, `isK`, dan `isOp` tidak berubah.
- Kartu tetap tampil dengan teks **"Fitur status online dinonaktifkan sementara."** Kartu tidak boleh menampilkan daftar kosong seolah tidak ada yang online.
- Bisa diaktifkan lagi tanpa migrasi.

**F2 — tulis strict**
- Kunci: `proj:`, `projidx`, `projinv:`, `projtrash`, `pjreg:`, `daftar:`, `daftaridx`, `accreq:`, `accreqidx`, `aksesreq:`, `aksesreqidx`, `vrep:`, `vrepidx`.
- Kegagalan dibalas HTTP 503 `{error}`. Tidak pernah ada `ok:true` bila penyimpanan wajib gagal.
- `Va()` tidak menulis untuk kegagalan KV (cegah amplifikasi).
- Kegagalan notifikasi setelah simpan utama tidak membatalkan sukses.
- Cron dan background ditangani per item.
- Tidak ada retry otomatis yang berbahaya.

**F2 — partial failure**
- Untuk setiap operasi multi-kunci, tentukan:
  - sumber kebenaran;
  - urutan tulis;
  - keadaan parsial yang mungkin terjadi;
  - idempotensi;
  - risiko konkuren.
- Bila kompensasi tidak aman: rekaman utama dipertahankan, partial failure dilaporkan dengan jujur, dan prosedur pemulihan didokumentasikan.
- Jangan pernah menyarankan retry yang bisa membuat duplikat.

**F4 — siklus sesi & polling**
- Semua timer terautentikasi diinventaris dan dihentikan saat 401.
- Landing dirender sekali; 401 bersamaan aman.
- Ping tidak boleh tumpang-tindih.
- Respons in-flight yang basi tidak boleh menghidupkan lagi polling atau UI login.
- Login, logout, dan re-login tetap berjalan.

## Tugas

### Wajib (dirilis sebagai satu grup F2 = T1+T2+T3)

**T0 — Baseline & harness** ✅
- Hasil: `docs/PROGRESS.md` (Fase 1 / T0) dan `docs/REFACTORING_AUDIT.md` §4a.

**T1 — F2a: strict write**
- Akar masalah: `U()` menelan error (`W:6279–6286`).
- Implementasi:
  - Revisi patch draf: perluas daftar kunci, tambahkan `kvFail`.
  - Audit semua call-site strict (daftar di audit §3 F2), termasuk konteks cron, `waitUntil`, dan form publik non-`/api` (`W:12515`).
- Kriteria: setiap kegagalan `put` kunci strict menghasilkan 503 lewat handler sungguhan; tidak ada `ok:true`.
- Tes: lewat `default.fetch` (gabung, buat proyek, pendaftaran publik, permintaan akses, laporan relawan). Tes harus **gagal di v30** (sudah dibuktikan di T0) dan lulus di v31.
- Risiko: pengguna melihat pesan error yang sebelumnya tersembunyi (memang tujuannya).
- Rollback: tempel MCFITUR-30.

**Hasil T1 (6 Des 2026)**: implementasi dan audit call-site ada di `docs/PROGRESS.md` (Fase 1 / T1). Keputusan teknis T1:
- Regex strict dengan batas tepat: `^(?:(?:proj|projinv|pjreg|daftar|accreq|aksesreq|vrep):.|(?:projidx|projtrash|daftaridx|accreqidx|aksesreqidx|vrepidx)$)`.
- Error: `status=503`, `kvFail=true`, pesan umum berbahasa Indonesia (tanpa nama kunci, stack, atau data pengguna). Respons `{error}` mengikuti kontrak handler global yang ada.
- Handler global: kegagalan `kvFail` dicatat dengan log yang disanitasi (prefix kunci + path), **tanpa** `Va()`.
- `Va()`: dilewati selama 60 dtk setelah ada tulis KV yang gagal di isolate yang sama, termasuk kegagalan `Va()` sendiri.
- Log `KV put gagal` kini hanya menampilkan prefix kunci. Sebelumnya kunci penuh dicatat, misalnya `notif:<email>`.
- Dua tulis `accreq:` yang hanya metadata (penghitung lihat dan penanda popup) tetap non-blocking (`mc31Soft`).
- Persetujuan `daftar` → `mc23JoinProj`: kegagalan tulis proyek kini dilaporkan (`warnings` + `joinFailed`, field tambahan). Keputusan tetap tersimpan; tidak ada kompensasi atau retry.
- Cron: tidak ada penulis kunci strict di jalur `scheduled` (diverifikasi). Tidak ada perubahan pada cron.

**T2 — F2b: partial failure**
- Analisis per operasi:
  - buat proyek (`proj` → `projidx`);
  - undangan (verifikasi urutan "token baru dulu" di semua jalur validasi token);
  - hapus/pulihkan proyek (idempotensi dibuktikan dengan tes);
  - `daftar`, `accreq`, `aksesreq`, `vrep` (rekaman → indeks).
- Tes wajib:
  - gagal tulis utama;
  - gagal tulis sekunder;
  - gagal kompensasi (bila ada);
  - modifikasi konkuren.

**Hasil T2 (6 Des 2026)** — lingkup yang disetujui: T2 + F15 bersyarat (syarat terpenuhi). F16/F17 **tidak** diimplementasikan. Matriks lengkap, prosedur pemulihan, dan bukti tes ada di `docs/PROGRESS.md` (Fase 1 / T2).

Keputusan teknis:
- **Rekaman → indeks** (`proj`, `daftar`, `vrep`, `accreq`, `aksesreq`):
  - Rekaman utama dipertahankan; tidak ada delete kompensasi.
  - Gagal tulis indeks dibalas **503 + `partial:true`** (field tambahan) dengan pesan "sudah tersimpan … jangan kirim ulang".
  - Gagal tulis pertama tetap 503 biasa (tanpa `partial`).
  - Notifikasi tidak dikirim bila indeks gagal.
- **Hapus proyek:** urutan diubah menjadi `projtrash` tambah → `proj.deletedAt` → `projidx` hapus. Bila gagal di langkah mana pun, proyek tetap terlihat di daftar utama atau di Sampah. Gagal di langkah terakhir = `partial` ("aman diulang").
- **Pulihkan proyek:** urutan diubah menjadi `projidx` tambah → `proj` bersihkan → `projtrash` hapus. Gagal di `proj` = `partial`. Gagal pembersihan Sampah = 200 + `warnings`, karena proyek sudah pulih.
- **Reset undangan:** urutan diubah menjadi `put projinv:<baru>` → `put proj` → `delete projinv:<lama>`. Rekaman proyek adalah sumber kebenaran (kedua jalur validasi mewajibkan `proj.invite.token === token`). Gagal hapus token lama hanya dicatat di log.
- **Keputusan akun (`accreq`):** notifikasi diantrekan dan dikirim **setelah** keputusan tersimpan.
- **Keputusan akses halaman (`aksesreq`):** *fail-closed*.
  - Keputusan disimpan dulu, baru `access_cfg` memberi akses.
  - Bila `access_cfg` gagal: 503 `partial`, tanpa akses, tanpa notifikasi; pemulihannya manual lewat menu Hak Akses.
- **F15:** kegagalan tulis `seen:` di `/api/me` diisolasi (`.catch`, log disanitasi). `/api/me` tetap 200.
- **Jumlah operasi KV di jalur sukses:** identik dengan v30 untuk semua handler yang diubah (diukur).

**T3 — F2c: penanganan error di frontend**
- Pastikan setiap layar terkait menampilkan error 503 dan tidak memperbarui tampilan atau cache lokal sebelum respons sukses.
- `T()` sudah membersihkan cache GET pada request non-GET dan tidak mengulang request non-GET.
- Tindak lanjut wajib dari T1/T2 (konsumen frontend belum ada):
  - `partial:true`: pesan `error` sudah tampil sebagai toast. Bila `partial`, sebaiknya tampilkan sebagai peringatan, muat ulang data, dan jangan sediakan tombol "kirim ulang".
  - `warnings` + `joinFailed` pada keputusan pendaftaran: saat ini diabaikan oleh frontend (form `#/pendaftaran` hanya menampilkan "berhasil"). Peringatannya harus ditampilkan.
  - `warnings` pada pulihkan proyek: saat ini diabaikan.
  - Pesan khusus keputusan akses halaman yang parsial: arahkan ke menu Hak Akses.

**Hasil T3 (6 Des 2026)**: matriks audit, perubahan, dan bukti tes ada di `docs/PROGRESS.md` (Fase 1 / T3). Keputusan teknis:
- **Satu titik klasifikasi di helper API `ft()`** (hanya request non-GET; perilaku GET tidak berubah):
  - jaringan putus / timeout → error `unknown`;
  - body tak terbaca pada 2xx/5xx → `unknown` (sebelumnya 2xx tak terbaca dianggap **sukses**);
  - 503 `partial:true` → error `partial`;
  - 500 tak terduga → `unknown` (teks pesan tetap).
- **Helper kecil di `app.js`** (`mc31*`), memakai toast, tombol, dan `K()` yang ada; tanpa komponen baru:
  - `mc31Note`: pemberitahuan persisten (tidak hilang otomatis, tombol ✕, `role=alert`, teks bukan HTML);
  - `mc31Fail(err, tombol)`: gagal total → toast + tombol aktif lagi. `partial`/`unknown` → pemberitahuan persisten + tombol tetap terkunci ("Sudah tersimpan — jangan kirim ulang" / "Periksa dulu sebelum mengirim ulang");
  - `mc31Warn` dan `mc31Join`: `warnings` dan `joinFailed` ditampilkan terpisah dari sukses.
- **Optimistic UI:** tidak ada state yang diterapkan sebelum sukses (diaudit). Satu-satunya perubahan: forum tidak lagi me-render ulang saat gagal, sehingga teks yang diketik tidak hilang.
- **Double submit:** guard `disabled` pada setiap tombol mutasi yang diaudit. Tidak ada antrean, tidak ada klaim idempotensi server, halaman tidak dikunci.
- **Refresh:** hanya 1× `F()` setelah pulihkan/hapus/keputusan akses yang `partial`/`unknown`, dan tidak ada refresh setelah gagal total. Pemberitahuan tetap tampil walau refresh gagal atau datanya basi.
- **Form `/s/<id>` (server-rendered):** kegagalan dibalas halaman HTML 503 "Catatan belum tersimpan" yang mengembalikan teks pengunjung (di-escape), tanpa redirect `?ok=1`. Tombol form dikunci saat mengirim dan dibuka lagi saat kembali (`pageshow`).
- Tanpa polling, timer, retry otomatis, atau request baru (jumlah `setInterval`, `setTimeout`, `fetch(`, dan `T(` di `app.js` identik dengan v30, diukur).

**T2b — Critical KV Cache Safety (F19), pendekatan C+R — diimplementasikan lokal 6 Des 2026 (status PARTIAL).** Rincian, bukti, dan pengukuran di `docs/PROGRESS.md` (Fase 1 / T2b). (Usulan awal ada di PROGRESS Fase 1 / T3 → F19.)
- `patchServerT2b` di `build.js`, dijalankan setelah `patchServerT4`. **Tepat 3 baris ditambahkan** di `Ui()`, tidak ada baris yang dihapus atau diubah:
  - `get`: `if (mc31IsStrictKey(e)) return (Ht.miss++, a.get(e));` (setelah jalur `type` non-text, sebelum cache);
  - `put`: `if (mc31IsStrictKey(e)) return void (await a.put(e, i, t), Ht.write++);` (setelah jalur non-string, sebelum skip-write);
  - `delete`: `if (mc31IsStrictKey(e)) return void (await a.delete(e));` (sebelum skip-delete).
- Pencocok = `mc31IsStrictKey` milik T1 (regex yang sama, tanpa salinan baru). Kunci strict tidak menyentuh `Ea` sama sekali: tidak dibaca, tidak diisi, tidak dihapus. Error KV diteruskan apa adanya, jadi kontrak T1 (503) dan T2 (`partial:true`) tetap.
- Kunci non-strict: cache baca 30 dtk, skip-write (≤10 menit), dan skip-delete tidak berubah (diuji).
- Kontrak delete: satu-satunya delete kunci strict adalah `projinv:<lama>` di `mc31InvDrop` (T2: gagal → dicatat, tidak membatalkan reset). Tidak perlu perubahan kontrak.
- `Fn`/`Jn`/`zn`/`Hn` byte-identik dengan T5. `build(…, { noT2b: true })` = build T5 `52c357dc…` persis (rollback lokal).
- Bukan perbaikan *last-write-wins*, tidak ada lock, delay, retry, atau verifikasi baca-setelah-tulis. KV tetap *eventually consistent*.
- **Risiko 8b (belum diperbaiki, perlu persetujuan):** `M()` (`W:6270`) menelan error baca dan mengembalikan default (`[]`/`null`). Pada operasi baca-ubah-tulis indeks strict, baca yang gagal bisa membuat indeks ditimpa, sementara respons tetap `ok:true`. Ini sudah ada di T5 untuk isolate dingin; T2b menghapus cache 30 dtk yang sebelumnya menutupinya di isolate hangat. Usulan perbaikan minimal: `M()` melempar error 503 (`kvFail`) bila baca **kunci strict** gagal. → **Ditangani oleh T2c** (di bawah), dengan helper eksplisit, bukan dengan mengubah `M()`.

**T2c — Critical KV Read Safety (blocker 8b) — diimplementasikan lokal 6 Des 2026.** Audit call-site, bukti, dan pengukuran ada di `docs/PROGRESS.md` (Fase 1 / T2c).
- **Keputusan desain:** `M()` **tidak diubah**. Audit menemukan 56 ekspresi baca kunci strict berkunci literal lewat `M()` plus 2 helper dinamis (bukan 46; hitungan lama hanya `await M(x, "…")` per baris). 35 di antaranya baca-saja, halaman publik, atau cron. Di sana fallback lama tidak merusak data, sedangkan error 503 akan mengubah perilaku: daftar kosong menjadi error, halaman HTML publik menjadi teks error, dan satu rekaman rusak bisa memblokir seluruh daftar. Karena itu dipakai helper strict eksplisit hanya di jalur tulis.
- `patchServerT2c` (setelah `patchServerT2b`, server saja) menambah `mc31MS(env, key, default)` tepat setelah `M()`:
  - kunci hilang (KV mengembalikan `null`) → default pemanggil, sama seperti `M()` (inisialisasi sah / jawaban "tidak ditemukan" lama tetap);
  - `get` KV gagal → 503 `kvFail`, pesan `READ_FAIL_MSG` ("Data belum bisa dibaca … Tidak ada perubahan yang disimpan …");
  - JSON tidak valid (termasuk string kosong) atau struktur tak terduga → 503 `kvFail`, pesan `READ_BAD_MSG`. Aturan struktur: array bila default-nya array (indeks, `pjreg:`), string tak kosong untuk `projinv:`, objek biasa untuk rekaman lain;
  - hanya kunci yang lolos `mc31IsStrictKey` (pencocok T1, tidak diperluas); kunci lain diteruskan ke `M()`;
  - log hanya prefix kunci + `read:get|json|shape`; handler global tidak memanggil `Va()` untuk `kvFail` (tanpa tulis log KV tambahan).
- **Urutan baca:** pada operasi rekaman → indeks (`accreq`, buat proyek, `vrep`, pendaftaran publik, `aksesreq`) dan hapus/pulihkan proyek, baca indeks strict dipindah **sebelum tulis pertama**. Urutan tulis T2 tidak berubah. Baca yang gagal hanya bisa terjadi saat belum ada yang ditulis, jadi tidak ada keadaan parsial baru. Kontrak `partial:true` T2 untuk kegagalan **tulis** indeks tetap.
- Call-site yang diubah (22 jalur baca): 9 situs mutasi indeks; cek duplikat indeks pada pendaftaran publik; 10 baca rekaman yang ditulis kembali (keputusan `accreq`/`daftar`/`aksesreq`, gabung lewat undangan (`projinv:` + `proj:`), flag relawan proyek, tanggapan laporan relawan, rute web proyek, persetujuan pendaftaran → gabung proyek, catatan publik `/s/`); konfirmasi `mc19`; `mcXRegs` (`pjreg:`) di panel acara/peserta, presensi, dan API acara publik.
- Tetap memakai `M()` (didokumentasikan sebagai keterbatasan, tidak merusak data): daftar baca-saja, pencarian, halaman publik HTML (`/gabung`, `/acara`, `/berkas`, `/status-daftar`), cron harian, `mcPjRapatSave` (fallback ke rekaman yang sudah dibaca di request yang sama), penanda `popupSeen` (T1 soft).
- Tidak ada retry, delay, baca verifikasi, kunci KV baru, perubahan frontend, atau perubahan kontrak respons (503 `{error}` non-partial yang sudah ditangani T3).
- **Varian build (deterministik):** `{ noT2b: true }` = T5 `52c357dc…`; `{ noT2c: true }` = T2b `b68a05af…` (diagnostik saja, diblokir untuk rilis); default = T2c `e3ca1bba…`.

**T6 — Runbook operasional onboarding (6 Des 2026, dokumentasi saja).**
- Berkas: `docs/ONBOARDING_RUNBOOK.md`. Tidak ada perubahan kode, `build.js`, patch, atau harness.
- Alur keanggotaan yang diverifikasi di kode:
  - akun login = baris aktif di Database Akses Website (Notion), lewat Struktur Komunitas → ＋ Tambah anggota;
  - keanggotaan proyek = `proj:<pid>.members`, lewat tab Tim → ＋ Tambah anggota (satu request bisa memuat banyak orang), link undangan (satu tulis per relawan), atau persetujuan pendaftaran (`mc23JoinProj`);
  - forum, tugas, link, dan hak akses proyek ada di catatan `proj:<pid>` yang sama, jadi semuanya saling menimpa bila ditulis bersamaan.
- Fakta operasional yang ditemukan:
  - persetujuan pendaftaran **tidak** membuat akun login;
  - pendaftaran publik dibatasi 5 per IP per hari (F16 tidak diubah);
  - daftar akses di-cache 120 dtk per isolate;
  - `members` POST melewati email yang tidak ditemukan atau tidak aktif tanpa pesan;
  - "Anggota manual" tidak punya cek duplikat.
- Mitigasi F3 yang dipakai bersifat **operasional**: satu operator, satu sesi, tambah anggota sekaligus, proyek "dikunci" selama penambahan, lalu rekonsiliasi. **F3 tetap belum diperbaiki secara arsitektur.**

**Usulan lingkup T7 (belum disetujui, menunggu persetujuan eksplisit):**
1. Build final dari kode yang sama, dengan sha256 dicatat dan determinisme dicek.
2. Seluruh suite dijalankan ulang (baseline, `test`, `test-t3`, `test-t4`, `test-t5`, `test-t2b`, `test-t2c`, `runall`, `f19-measure`) dan diff penuh v30 → final direview.
3. Uji manual browser dan ponsel: checklist T3, T4, T5, T2c, termasuk QR scanner setelah sesi berakhir.
4. Verifikasi ulang batas Free Plan dari dokumentasi resmi dan sisa kuota hari itu (oleh pemilik akun).
5. Rollback `c70a08b2` diverifikasi tersedia.
6. Paket serah-terima tempel manual, ditambah draf pembaruan Notion (Peta Fitur dan Permintaan Fitur, status *Siap Dites*), tanpa eksekusi.
7. Deploy **hanya** dengan persetujuan eksplisit, terpisah dari T7.

**T4 — F1 opsi A**
- Lihat keputusan di atas.
- Tes:
  - 0 operasi `mc19_online`;
  - bentuk respons ping identik dengan v30 di luar `online` (baseline field: `badges, isK, isOp, online, survey, zoom`);
  - kartu menampilkan pesan nonaktif;
  - flag `true` mengembalikan perilaku v30.
- **Implementasi (6 Des):**
  - Server (`patchServerT4`):
    - `var MC31_PRESENCE = !1;` tepat di atas `mc19Online`;
    - baris pertama `mc19Online`: `if (!MC31_PRESENCE) return [];` (sebelum akses KV apa pun);
    - respons ping ditambah `...(MC31_PRESENCE ? {} : { presenceOff: !0 })` di **akhir** objek (aditif; urutan field lama tetap; `online` tetap array kosong).
  - Klien (`t4-client.patch.txt`, 1 patch, `patchClientT4`): `mc19OnDraw` → bila `p.presenceOff`, kartu `#mc19on` berisi `<h3>Sedang online</h3>` + "Fitur status online dinonaktifkan sementara." (kelas `card-h`, `small muted` yang sudah ada). Tanpa request baru; memakai respons ping yang sama.
  - Interval ping, notif, idle, dan `mc19Start` tidak diubah. `Ui()` tidak diubah (F19/T2b ditunda).
- **Menyalakan lagi (tanpa migrasi):**
  - di file hasil build, ubah satu baris `var MC31_PRESENCE = !1;` → `var MC31_PRESENCE = !0;`;
  - atau build dengan `node alat-uji/mcfitur31/build.js --presence-on`.

  Kedua build hanya berbeda di baris itu (diuji). Kartu otomatis kembali normal karena `presenceOff` tidak dikirim.

**T5 — F4**
- Inventaris awal timer (string): 15 `setInterval`, 64 `setTimeout` di `Fn`; timer terautentikasi yang sudah teridentifikasi: `$.notifTimer`, `mc19S.timer`, `window.__mcXpoll`, `mc19S.rdT`.
- **Semua** `setInterval` harus diperiksa.
- Tes runtime di sandbox `vm`: fake timer, `document`, `fetch`, dan 401 paralel. Yang tidak bisa diotomatisasi menjadi tes manual wajib.
- **Implementasi (6 Des 2026)** — `alat-uji/mcfitur31/t5-client.patch.txt`, diterapkan oleh `patchClientT5` setelah T3 dan T4. Hanya `app.js`; kode server identik dengan build T4 (diuji).
  - `mc31Gen` (generasi sesi): naik saat sesi mulai (`mc31Begin` di boot `fd`) dan saat aktivitas terautentikasi berhenti (`mc31Stop`). Respons GET, atau 401 apa pun, dari generasi lama dibuang (“Sesi berakhir”) dan tidak menyentuh UI. Respons non-GET basi tetap diteruskan apa adanya, supaya hasil mutasi T3 (sukses/partial/unknown) tetap jujur.
  - `mc31Out()`: pembersihan **sekali** per sesi berakhir, dipicu oleh 401 terautentikasi pertama (bukan `public/*`). Isinya: `mc31Stop()` + `$.me=null` + `Ti()` + pesan “tidak aktif” (sekali).
  - `mc31Stop()`: hentikan timer notifikasi, ping, Hari H, forum, dan countdown Zoom; batalkan timer pembuka ping (`mc19S.ot`); putus observer; hapus banner Zoom dan modal survei; kosongkan cache GET `Da`. Tanpa request jaringan, tanpa KV.
  - Klik “Keluar” (klik kiri tanpa modifier) langsung memanggil `mc31Stop()`; navigasi `/auth/logout` tidak berubah.
  - `mc31Halt`: `mc19Start`, `mc31NotifStart` dan `mc19Ping` menolak berjalan setelah stop, jadi callback lama tidak bisa menghidupkan polling lagi.
  - Ping *single-flight*: `mc19S.busy` = generasi pemiliknya; tick/fokus tab dilewati selama ping berjalan; guard dilepas di `finally` hanya oleh pemiliknya. Tanpa catch-up, tanpa retry baru, interval tetap.
  - `mc19Start` bisa dijalankan ulang tanpa menumpuk listener `visibilitychange`.
  - Tidak ada interval yang diubah. Jumlah call-site `setInterval`/`setTimeout`/`fetch`/`T(` sama dengan v30 (diuji).

**T6 — Panduan onboarding Koordinator** (`docs/PANDUAN-ONBOARDING-MCFITUR-31.md`)
- Satu orang, satu sesi, tanpa mutasi bersamaan pada proyek yang sama.
- Cocokkan anggota dengan roster 28 nama.
- Prosedur pemulihan anggota yang hilang.
- Risiko sisa.

**T7 — Persiapan rilis lokal**
- Build, semua tes, `node --check`, dan review diff penuh.
- Checklist manual dan instruksi tempel + rollback.
- **Tanpa deploy.**

**T7A — Selesai (6 Des 2026)**
- Hasil lengkap ada di `docs/PROGRESS.md` (bagian T7A).
- RC dibuat dari build deterministik yang sama dengan checksum T2c yang diterima, tanpa perubahan kode.
- Perintah: `node alat-uji/mcfitur31/build.js` (keluaran ke folder temp OS), lalu file disalin ke `notion-setup/worker-v2-MCFITUR-31.js` setelah 3 build identik.

**T7B — Usulan (belum disetujui)**
1. Header: ganti label komentar baris 1 di `build.js` dari "T2c intermediate build — NOT a release candidate" menjadi label RC. Hanya komentar, tetapi checksum berubah, jadi semua suite harus dijalankan ulang dan checksum baru dicatat.
2. Guard tes: ganti cek "tidak ada `worker-v2-MCFITUR-31.js` di repo" menjadi "RC tidak diubah oleh tes (sha sebelum = sesudah)". Cek ini sama ketat untuk isolasi, tetapi tidak gagal saat RC sudah ada. Berlaku di 8 file: baseline, test, t3, t4, t5, t2b, t2c, run-draft-isolated.
3. Opsional: adapter browser lokal tanpa dependensi (±0,5–1 hari), lihat `RELEASE_CHECKLIST.md` bagian B.
4. Uji manual tes WAJIB, keputusan Git (staging/commit), verifikasi kuota dan rollback oleh pemilik, lalu persetujuan deploy.

**T7B — Disetujui dan dikerjakan (6 Des 2026)**
- **Header (disetujui):** `build.js` memberi label *"MCFITUR-31 — Release Candidate / Ready for Manual Testing (not production-ready)"* hanya untuk build default (stage T2c).
  - Varian `{ noT2b }` / `{ noT2c }` memakai label lama byte per byte (checksum T5 `52c357dc…` dan T2b `b68a05af…` tetap).
  - `--presence-on` memakai header yang sama dengan default, jadi tetap berbeda tepat 1 baris (flag).
  - RC baru `6ef74713…`; RC lama `e3ca1bba…` disimpan di scratchpad sesi (bukan repo).
- **Guard tes (disetujui):** modul baru `alat-uji/mcfitur31/rc-guard.mjs` (khusus tes). Snapshot diambil di awal suite dan dicek di akhir:
  - RC yang sudah ada tidak berubah (sha256, ukuran, mtime);
  - RC yang belum ada tidak dibuat;
  - daftar file root repo dan `alat-uji/mcfitur31` (di luar `work/`) tidak berubah;
  - v30 tidak berubah.

  Guard lama dihapus di `baseline`, `test`, `t3`, `t4`, `t5`, `t2b`, `t2c`, dan `run-draft-isolated`. Tidak ada assertion lain yang diubah.
- **Lingkungan lokal:** usulan Wrangler + pembungkus uji di `alat-uji/local-dev/` (lihat `RELEASE_CHECKLIST.md` B2). **Belum dibuat.** Instalasi dependensi menunggu persetujuan.
- **Gerbang tersisa:** lingkungan lokal → uji manual WAJIB dan injeksi gagal → uji ponsel → verifikasi pemilik (D1–D12) → keputusan Git → persetujuan deploy → smoke produksi → pemantauan 24 jam.

**Rilis dipercepat (keputusan developer, 6 Des 2026)**
- T7B.1 (header + guard) diterima.
- T7B.2 (Wrangler lokal) dan T7B.3 (uji browser dan ponsel lokal penuh): **DEFERRED — ACCEPTED RISK** sampai setelah onboarding.
- Hasil regresi otomatis tetap diterima, tetapi tidak menggantikan uji browser, ponsel, OAuth, atau integrasi asli. **Belum ada uji manual yang selesai.**
- **T7B.4** (selesai, menunggu persetujuan): verifikasi produksi, review Git, gerbang otomatis final, rencana deploy, smoke test, rollback, dan pemantauan. Semuanya ada di `RELEASE_CHECKLIST.md` bagian F.
- **Peta jalan:**
  1. persetujuan staging dan commit (F3);
  2. pemilik melengkapi verifikasi F2;
  3. go/no-go (F4);
  4. deploy manual oleh pemilik dengan persetujuan eksplisit;
  5. smoke test produksi segera (F5; **bukan** regresi penuh);
  6. pemantauan +15/+30/+60 menit (F7);
  7. onboarding dengan mitigasi F3 dari runbook (wajib);
  8. setelah onboarding: T7B.2/T7B.3, lalu status Notion **Siap Dites → Live** hanya setelah pemilik mengonfirmasi deploy.
- **Risiko yang diterima:**
  - F3 belum diperbaiki;
  - perilaku browser, ponsel, dan OAuth hanya diverifikasi lewat smoke test produksi;
  - skenario partial/unknown/kuota habis tidak diuji di browser;
  - konsistensi KV antarlokasi tidak diuji.

### Rilis & go/no-go
- F2 hanya ikut bila T1–T3 lulus semua.
- Bila waktu tidak cukup, rilis minimal = **T4 + T5** (masing-masing teruji). Perubahan lingkup harus minta persetujuan.
- Tes yang gagal tidak boleh dihapus, dan kriteria tidak boleh dilemahkan.
- Rollback: Cloudflare → Deployments → `c70a08b2`, atau tempel ulang `worker-v2-MCFITUR-30.js`. Tidak ada migrasi, jadi data kompatibel dua arah.

## Harness tes (`alat-uji/mcfitur31/`)

| File | Fungsi |
|---|---|
| `extract.js` | membongkar blob `Fn`/`Jn`/`zn`/`Hn` ke `work/` (git-ignored) |
| `test-t2c.mjs` | **tes T2c** (111 cek): T5 vs T2b vs T2c lewat handler sungguhan dan `default.scheduled`, mock KV dengan injeksi gagal get/put/delete dan nilai rusak, 45 skenario wajib, 9 situs indeks + `pjreg:` + `/s/`, regresi QR scanner §10, pengukuran sumber daya 6 beban. Hasil di `work/t2c-results.json` |
| `test-t2b.mjs` | **tes T2b** (76 cek, kini memakai build diagnostik `{ noT2c: true }`): T5 (`noT2b`) vs T2b, dua isolate per versi, handler sungguhan, mock KV dengan injeksi gagal get/put/delete, penghitung strict/non-strict, dan frekuensi tulis per kunci. Mencakup 31 skenario, pengukuran sumber daya, dan bukti review §8. Hasil di `work/t2b-results.json` |
| `build.js` | **build aktif, kumulatif T1+T2+T3+T4+T5+T2b+T2c** (stage `T2c`; opsi `{ noT2b: true }` = build T5 persis; `{ noT2c: true }` = build T2b persis, diagnostik) (`patchServer` + `patchServerT2` + `patchServerT3` + `patchServerT4` + `patchServerT2b` + `patchServerT2c` di server; `patchClient` = `patchClientT3` → `patchClientT4` → `patchClientT5` di blob `Fn`/app.js; blob `Jn`/`zn`/`Hn` tidak disentuh). Keluaran default ke folder temp OS, bukan ke repo. Setiap patch harus cocok tepat 1×. Deterministik. Opsi `--presence-on` = build yang sama dengan `MC31_PRESENCE = !0`. |
| `t3-client.patch.txt` | 29 patch teks frontend T3 (format `@@@ label / <<<<FROM / ====TO / >>>>END`), diterapkan oleh `build.js` |
| `t4-client.patch.txt` | 1 patch frontend T4 (kartu presence nonaktif) |
| `t5-client.patch.txt` | 9 patch frontend T5 (siklus sesi & polling) |
| `test-t5.mjs` | **tes runtime T5** (83 cek): fungsi `app.js` asli (`fd`, `ft`, `T`, `Ti`, `we`, `mc19Ping`, `mc19Start`, `mc19After`, …) di sandbox dengan fake clock, request ditahan/dilepas, dan handler worker sungguhan. Before (app.js T4) vs after (T5). Hasil di `work/t5-results.json` |
| `test-t4.mjs` | **tes T4** (77 cek): v30 vs T4 (flag OFF) vs T4 (flag ON) lewat handler ping/cron sungguhan, mock KV dengan penghitung per kunci, simulasi 1/28/40 pengguna × 60 menit, frontend `mc19Ping`/`mc19OnDraw` asli di sandbox. Hasil di `work/t4-results.json` |
| `test.mjs` | **tes aktif T1+T2(+T3 server)** (170 cek): v30 vs build aktif lewat handler sungguhan, ditambah build T1-saja sebagai pembanding. Tes fitur yang ditunda dilaporkan sebagai SKIPPED beserta alasannya. Build masuk ke temp dan dibersihkan. Hasil di `work/t2-results.json` |
| `fnsandbox.mjs` | sandbox `node:vm` untuk menjalankan fungsi asli `app.js` (v30 dan T3) dengan DOM, timer, dan `fetch` palsu |
| `test-t3.mjs` | **tes runtime frontend T3** (111 cek): handler event asli dijalankan dengan respons mock; v30 vs T3; E2E `ft()` → handler worker T3 dengan KV gagal. Hasil di `work/t3-results.json` |
| `f19-measure.mjs` | **pengukuran read-only F19**: dua isolate mock, satu KV, varian `Ui()` A/B/C/D/A+R/C+R (salinan sementara di folder temp). Hasil di `work/f19-results.json` |
| `build.draft.js` / `test.draft.mjs` | draf lama (F1 Cache API, F4, F5, F6 60/90, F7, F8, F2 versi pertama), **disimpan sebagai referensi**, tidak dipakai build aktif |
| `baseline.mjs` | karakterisasi MCFITUR-30 (T0): offline, mock, tanpa artefak di repo |
| `rc-guard.mjs` | **guard isolasi T7B** dipakai bersama 8 suite: snapshot RC, v30, dan daftar file sebelum tes; cek sesudahnya (RC tidak berubah/tidak dibuat, tidak ada file liar, v30 tetap) |
| `run-draft-isolated.mjs` | menjalankan pasangan draf pada salinan di folder temp OS, 2×, plus cek determinisme |

Tes T0 offline sepenuhnya: tanpa `NOTION_TOKEN`, setiap `fetch` dilempar error.

Tes T1 memakai `NOTION_TOKEN` palsu dan mock `fetch` yang **hanya** menjawab query data source Notion (daftar akses berisi pengguna fiktif `@example.test`), supaya otorisasi berjalan seperti production. Semua host lain ditolak.

KV dan Cache API di-mock. Tidak ada mutasi production.

## Adendum status (6 Des 2026, MCFITUR-32 R0)

| Tugas | Status |
|---|---|
| Rilis MCFITUR-31 | ✅ **Ter-deploy menurut laporan pemilik**, smoke test produksi 15 lulus / 0 gagal. Tanggal deploy dan ID deployment Cloudflare **tidak tercatat**. Tabel status di atas dipertahankan sebagai riwayat. |
| T7B.2 / T7B.3 | Tetap ⏸️ DEFERRED — ACCEPTED RISK. Dilanjutkan sebagai tugas fondasi pengujian terpisah. |
| Berikutnya | MCFITUR-32 (fondasi engineering): instruksi di `docs/prompts/MCFITUR-32-ENGINEERING-FOUNDATION.md`, asesmen di `docs/POST_STABILIZATION_ASSESSMENT.md`, progres di `docs/PROGRESS.md`. |

## Adendum MCFITUR-35A (7 Des 2026) — integritas riwayat notifikasi dan digest

**Lingkup disetujui**

| Phase | Isi |
|---|---|
| 2 | A safe list reader (`mc35ReadList`), B observable KV write (`mc35Put`), C isolasi kegagalan per penerima di `Q`, D preservasi digest di `Xn`, E preservasi terbatas di cron `Qn`, F1 ringkasan kegagalan server tanpa PII (`mc35Report`) |
| 3 | `MCFITUR-35A-PHASE-3-OWNER-APPROVAL`: divergence HC21/HC23/HC24, equivalent `AE-NOTIF-READS`, lifecycle KI-01..03, stage wajib A10 dan validasi evidence-nya |
| 4 | dokumentasi, `CLAUDE.md` §17, tinjauan scope, verifikasi final, persiapan UAT |

**Tidak disetujui:** F2 (warning yang terlihat pengguna), retry, kunci KV baru, perubahan kebijakan, urutan, atau penjadwalan email/digest, perubahan penerima atau skema, MCFITUR-37A.

**File**
- Aplikasi: `src/legacy/14-legacy-t.js`, `19-legacy-ye-mc31-kv.js`, `20-notifications-Q.js`.
- Harness: `alat-uji/mcfitur35a/`; registry dan runner di `alat-uji/mcfitur34/`; `scripts/verify-all.mjs`, `source-policy.mjs`, `release.mjs` (komentar), `tests/transition.test.mjs`.

**Gerbang wajib:** penerimaan diturunkan dari `MANDATORY_STEPS` (sekarang H1–H4, A1–A10 → **14 PASS + P1 NOT APPLICABLE**).

**Strategi tes**
- A10 menjalankan 46 skenario / 191 cek kebenaran dan 63 assertion resource eksak dalam satu proses.
- A7 memakai lifecycle known issue.
- A4 menerima tepat 3 divergence yang dideklarasikan.
- A9 berisi 49 transition/negative test.

**Kriteria penerimaan**
- verify-all penuh: 14 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE.
- Artifact byte-identik dengan artifact Phase 2 (`87629dca…`, 1.367.555 byte).
- Smoke lokal T7B.2 lulus.
- UAT browser pemilik lulus.
- CI hosted SUCCESS.

**Keterbatasan:** C07 (gagal hapus digest di cron, perilaku lama) → usulan MCFITUR-37A (prioritas Tinggi, belum disetujui).

**Status:** Ready for Testing. Detail: `docs/MCFITUR-35A-NOTIFICATION-INTEGRITY.md`.

## Adendum MCFITUR-36-P0A (7 Des 2026) — konfigurasi runtime penerima peringatan (`MC_ALERT_EMAILS`)

Prasyarat MCFITUR-36. Polling MCFITUR-36 dijeda sampai P0A dan P0B selesai. Tujuannya menghapus penerima pribadi yang di-hardcode (`Tt`) dari sumber aktif. Pemicunya: kontrol privasi memblokir build, dekode aset, dan verifikasi karena artifact memuat alamat itu.

**Disetujui:**
- binding `MC_ALERT_EMAILS`;
- pemisah koma, titik koma, dan spasi, sama dengan `EMAIL_KOORDINATOR`;
- `Tt` dihapus;
- normalisasi, validasi, dan dedup yang sudah ada dipakai ulang;
- tanpa fallback hardcode;
- stage wajib **A11**;
- `MC_ALERT_EMAILS` masuk `PRODUCTION_BINDING_NAMES` local-dev;
- dokumentasi dan checklist rilis.

**Tidak disetujui:**
- perubahan perilaku lain, termasuk `Q()`, pengiriman email, penjadwalan health alert, dan kebijakan penerima;
- otorisasi;
- aset frontend;
- deploy dan konfigurasi Cloudflare;
- P0B dan polling MCFITUR-36.

**File**
- Aplikasi: `src/legacy/03-notion-database-ids.js` (hapus `Tt`, tambah `mcAlertEmails(env)`), `22-legacy-ms.js`, `26-legacy-Ss.js` (masing-masing 1 baris).
- Harness: `alat-uji/mcfitur36p0a/` (`test-alert-recipients.mjs`, `evidence.mjs`, `.gitignore`); `scripts/source-policy.mjs` (`MANDATORY_STEPS` + A11); `scripts/verify-all.mjs` (step A11, `EXPECT.runtimeConfig`, fingerprint, `TRANSITION_PASS` 50); `scripts/release.mjs` (komentar); `scripts/tests/transition.test.mjs` (T4.14 + 5 kasus A11, T5.6 baru, fixture harness).
- Local-dev: `alat-uji/local-dev/dev.mjs` (`PRODUCTION_BINDING_NAMES`), `smoke.mjs` (2 kasus tolak di cek A46 yang sudah ada).

**Gerbang wajib:** diturunkan dari `MANDATORY_STEPS` (sekarang H1–H4, A1–A11) → **15 PASS + P1 NOT APPLICABLE**.

**Strategi tes A11**, satu proses, evidence terikat pada run ID dan sha256 artifact, divalidasi `alat-uji/mcfitur36p0a/evidence.mjs`:
- 32 skenario / 172 cek semantik: penerima, health alert, kanal lain, otorisasi, sumber daya, statis;
- 9 skenario / 36 cek kesetaraan dengan daftar hardcode lama. Referensinya salinan sementara dengan konstanta sintetis;
- 4 mutan wajib terbunuh.

**Kriteria penerimaan**
- verify-all penuh 15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE.
- Artifact byte-identik `62b20468…acfa`, 1.368.011 byte.
- Smoke T7B.2 lulus.
- CI hosted SUCCESS.
- UAT browser.
- Konfirmasi pemilik soal secret sebelum aktivasi (`RELEASE_CHECKLIST.md` H4).

**Status:** Ready for Testing. Detail: `docs/MCFITUR-36-P0A-RUNTIME-CONFIG.md`.

## Adendum status (16 Des 2026, REC-02E)

- Tidak ada scope implementasi yang aktif. REC-01 dan REC-02A s.d. REC-02D sudah terintegrasi di `development` (`7f1b16a`) dan `main` (`50ba241`); REC-02E hanya dokumentasi.
- Scope berikutnya belum disetujui. Urutan yang disarankan, batasan, perintah uji dan kebijakan deploy: `docs/HANDOVER.md`.
- Harness aktif: `scripts/verify-all.mjs` (gate 15 tahap), `scripts/run-feature-suites.mjs` (18 suite wajib sejak SEC-04), `npm run test:unit`; harness `alat-uji/mcfitur31/` di atas adalah riwayat MCFITUR-31.
- UAT browser, review independen PR #77/#78 dan verifikasi Notion asli belum dilakukan. SEC-01 s.d. SEC-06 terbuka. **Deployment HOLD.**
