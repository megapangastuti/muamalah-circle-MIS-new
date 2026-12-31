# PROGRESS — Refactoring MIS Muamalah Circle

## Fase 0 — Audit read-only (selesai, 5 Des 2026)

- Laporan: `docs/REFACTORING_AUDIT.md`.
- Sumber: `worker-v2-MCFITUR-30.js` (dikonfirmasi pemilik sebagai versi yang ter-deploy).
- Paket Cloudflare: **Free** (dikonfirmasi pemilik).
- Kesimpulan utama (estimasi, belum diukur): KV writes kemungkinan besar menjadi batas pertama yang tembus. Penulis terbesar adalah presence `mc19_online`.
- Tidak ada perubahan kode, konfigurasi, KV, Notion, atau deploy.

## Keputusan

- Pemilik mengizinkan penyimpanan dokumen audit di `docs/`.
- Folder kerja dirapikan: 81 file worker lama dipindah ke `arsip/` (dilakukan oleh pemilik).
- Repo sudah tersambung ke GitHub (branch kerja `refactor/worker-optimization`).
- Rekomendasi F1: **opsi (a) Cache API** (menunggu persetujuan akhir). Alasan: di paket Free, opsi (b) masih memakan ±400 dari ±1.000 tulis KV/hari dan tetap rawan limit 1 tulis/detik pada kunci `mc19_online`.
- Rekomendasi format file: MCFITUR-31 dibuat sebagai **file baru** `worker-v2-MCFITUR-31.js` (salinan MCFITUR-30 + patch). `worker-v2-MCFITUR-30.js` tidak diubah dan menjadi titik rollback; Git/GitHub menyimpan riwayat, jadi file `worker-rapi-sebelum-MCFITUR-31.js` tidak wajib (menunggu persetujuan).

## Fase berikutnya (menunggu persetujuan)

- **MCFITUR-31 — stabilisasi sebelum onboarding 28 relawan (Senin, 7 Des 2026):** F1, F2, F4, F5, F6, F7, F8. Rinciannya ada di `docs/REFACTORING_AUDIT.md` §5.

## Fase 0b — Verifikasi production awal (6 Des 2026)

- Terverifikasi: MCFITUR-30, deployment `c70a08b2`, trafik 100%.
  - Worker: 0 error, CPU median 1,73 ms.
  - KV MTD: 49.150 baca dan 2.500 tulis (**kumulatif, bukan harian**).
  - Rincian di `docs/REFACTORING_AUDIT.md` §1a.
- Belum terverifikasi: tulis KV harian, sumber email "50%", periode metrik Worker, CPU P99.
- Keputusan:
  - Tidak ada DB/backend baru.
  - Prioritas: F2 → F1 (opsi A) → F4 → F3 (operasional). F6 bersyarat.
  - F5, F7, F8, dan Cache API presence ditunda.
  - Rencana lengkap di `docs/IMPLEMENTATION_PLAN.md`.

## Fase 1 — MCFITUR-31 / T0 Baseline & harness (selesai, 6 Des 2026)

**Status git (`notion-setup/`, branch `refactor/worker-optimization`, HEAD `8eb1623`)**

- `worker-v2-MCFITUR-30.js` **tidak berubah** (sama dengan `HEAD`, blob `02b665f4…`, sha256 `40b42e2b…`).
- Perubahan pengguna yang belum di-commit **dibiarkan apa adanya**:
  - `CLAUDE.md` (modified);
  - `docs/notes1.md` (untracked).
- Untracked dari sesi sebelumnya: `alat-uji/`, `docs/PROGRESS.md`, `docs/REFACTORING_AUDIT.md`.
- Tidak ada `worker-v2-MCFITUR-31.js` di repo.

**Draf `alat-uji/mcfitur31/` (sesi sebelumnya, belum disetujui)**

| Patch di `build.js`                                           | Status                                      |
| ------------------------------------------------------------- | ------------------------------------------- |
| F2 strict `U()` (proj, projidx, projinv)                      | dipakai setelah direvisi di T1              |
| F4 `mc31Out` (401 → hentikan timer)                           | dipakai setelah direvisi di T5              |
| F1 Cache API                                                  | **ditolak**; diganti opsi A di T4           |
| F5: timer notif dihapus, ping 2 menit + jitter, idle 10 menit | **ditunda**                                 |
| F6 interval 60/90 dtk                                         | **ditolak**; interval harus tetap 20/45 dtk |
| F7 URL aset ber-versi + lewati `mcKApply`                     | **ditunda**                                 |
| F8 cache token Google                                         | **ditunda**                                 |

**File baru (alat uji saja, bukan kode aplikasi)**

- `alat-uji/mcfitur31/baseline.mjs`
- `alat-uji/mcfitur31/run-draft-isolated.mjs`

**Perintah yang dijalankan (semua offline)**

- `git status` / `git diff --stat` / hash v30.
- `node alat-uji/mcfitur31/baseline.mjs` → **17/17 sesuai harapan**. Hasil di `work/baseline-results.json`.
- `node alat-uji/mcfitur31/run-draft-isolated.mjs` → tes draf **37/37 lulus, 2×**. Build **deterministik** (versi `0beb43176b`, hash sama). Repo tidak tersentuh.

**Hitungan operasi mock KV (MCFITUR-30)**

| Skenario                                       | Hasil                                                                                  |
| ---------------------------------------------- | -------------------------------------------------------------------------------------- |
| Presence, 40 pengguna × 60 menit (ping 60 dtk) | 2.400 ping → **800 put `mc19_online`** (20/jam/pengguna), 81 get                       |
| Presence dengan pindah halaman tiap menit      | **1 put per ping** (60/jam)                                                            |
| Ping lewat handler                             | ±9 get KV per ping; 1 put per ±3 ping; field `badges, isK, isOp, online, survey, zoom` |
| Gabung proyek (KV sehat)                       | 1 put `proj:*` + 1 put `notif:*` (ketua)                                               |
| `Va()`                                         | 1 get + 1 put `errors` per respons 5xx                                                 |

**Bug yang tereproduksi**

- **F1:** presence menulis KV.
- **F2:** `put proj:*` gagal (atau semua `put` gagal) → API tetap `200 ok:true`, anggota tidak tersimpan. `U()` menelan error untuk 8 prefix kritis.
- **F3:** dua isolate, gabung berselang 10 dtk → keduanya `ok:true`, satu anggota hilang.

**Keterbatasan tes**

- Konsistensi eventual KV antarlokasi (±60 dtk) tidak disimulasikan; hanya cache baca 30 dtk per isolate.
- F4 di T0 hanya inventaris string. Tes runtime timer dan 401 dibuat di T5.
- Notion, Google, dan Zoom tidak tersedia sengaja (tanpa token, jaringan diblokir).
- `test.mjs` draf menyimpan salinan modul worker di folder temp OS (`mcfitur31-test`). Sudah dibersihkan setelah dijalankan.

**Temuan tak terduga**

- Satu alamat email pribadi ditanam di kode (`W:611`, konstanta `Tt`).
  - Dipakai sebagai penerima tetap notifikasi Koordinator (`W:7779`, `W:10413`). Juga ada di worker lama.
  - Konsekuensi: alat privasi sesi menolak perintah shell yang menyalin file worker.
  - Tidak diubah: ini konfigurasi bisnis yang ada. Perlu keputusan pemilik bila ingin dipindah ke variabel `EMAIL_KOORDINATOR`.
- Ping membaca KV ±9× per panggilan (`mcKApply` + notif + survei + zoom + presence). Bukan bottleneck saat ini (±540 baca/jam/pengguna aktif), tetapi dicatat untuk F11/F12.

## Fase 1 — MCFITUR-31 / T1 F2a strict KV write (diimplementasikan & teruji lokal, 6 Des 2026)

Status: **Ready for Testing (lokal)**. Build T1 adalah **artefak antara, bukan kandidat rilis**. Rilis F2 baru boleh setelah T1+T2+T3 lulus bersama. Tidak ada deploy, commit, atau akses KV/Notion production.

### Baseline

- `worker-v2-MCFITUR-30.js` sha256 `40b42e2b1149f002…` dicek di awal dan akhir setiap run tes. Hasilnya sama; file tidak berubah.
- Perubahan pengguna (`CLAUDE.md`, `docs/notes1.md`) tidak disentuh.

### File diubah

| File                                                                           | Perubahan                                                                                  |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `alat-uji/mcfitur31/build.js`                                                  | ditulis ulang: hanya patch T1 (server). Keluaran ke temp OS. Deterministik.                |
| `alat-uji/mcfitur31/test.mjs`                                                  | ditulis ulang: 84 cek T1 (v30 vs T1, handler sungguhan) + 9 SKIPPED beralasan              |
| `alat-uji/mcfitur31/build.draft.js`, `test.draft.mjs`                          | **baru**: salinan draf lama, diberi header "referensi saja". Tidak ada kerja yang dibuang. |
| `alat-uji/mcfitur31/run-draft-isolated.mjs`                                    | memakai pasangan `*.draft.*` dan ikut membersihkan folder temp `mcfitur31-test`            |
| `alat-uji/mcfitur31/baseline.mjs`                                              | hanya label cek determinisme                                                               |
| `docs/IMPLEMENTATION_PLAN.md`, `docs/PROGRESS.md`, `docs/REFACTORING_AUDIT.md` | dokumentasi                                                                                |

### Patch T1 (di build worker, ±49 baris ditambah / 9 diganti; frontend tidak berubah)

1. `U()`:
   - Kunci strict yang gagal ditulis melempar error 503 `kvFail`.
   - Setiap kegagalan menandai `mc31KvFailAt`.
   - Log hanya berisi prefix kunci. v30 mencatat kunci penuh, termasuk alamat email di `notif:`/`push:`; ini terverifikasi di tes.
2. `Va()`: dilewati ≤60 dtk setelah tulis KV gagal. Kegagalannya sendiri ikut menandai `mc31KvFailAt`, jadi tidak ada amplifikasi atau rekursi.
3. Handler `fetch` global: `kvFail` menghasilkan log ringkas tanpa stack dan tanpa `Va()`. Status dan body mengikuti kontrak lama: `/api/*` mendapat JSON `{error}`; path lain mendapat text/plain.
4. `accreq` penghitung lihat (`W:3738`) dan penanda popup (`W:3764`) tetap non-blocking lewat `.catch(mc31Soft)`; error lain tetap diteruskan.
5. `mc23JoinProj` + keputusan `daftar` (`Ps`): kegagalan tulis proyek dilaporkan sebagai `warnings` dan `joinFailed` (field tambahan, hanya muncul bila ada kegagalan).

### Audit call-site kunci strict

| Area / fungsi                                                                        | Kunci                                       | Penanganan T1                                                                                                                                               |
| ------------------------------------------------------------------------------------ | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buat proyek `os` (`W:5658`)                                                          | `proj:` → `projidx`                         | 503; partial bila `projidx` gagal (→ T2)                                                                                                                    |
| Gabung via undangan `os` (`W:5692/5711`)                                             | `proj:`                                     | 503, notifikasi "bergabung" tidak terkirim                                                                                                                  |
| Proyek lain `os` `b()` (`W:5727`, dipakai `mc28Pj`/`mcPjX`): tim, tugas, forum, dsb. | `proj:`                                     | 503 lewat handler global                                                                                                                                    |
| Undangan reset `os` (`W:5898–5909`)                                                  | delete `projinv:` lama → put baru → `proj:` | 503; **partial: token lama sudah terhapus** (→ T2)                                                                                                          |
| `mcXMark`/`mcPjX` (`W:4404–4560`)                                                    | `pjreg:`, `proj:`                           | 503                                                                                                                                                         |
| Acara publik `mcAcaraApi` (`W:4769`)                                                 | `pjreg:`                                    | 503; kode pendaftaran tidak diberikan                                                                                                                       |
| Agenda proyek `mcPjRapatSave` (`W:4188`)                                             | `proj:`                                     | pemanggil (`W:14998`) sudah menangkap error → peringatan eksplisit di respons (tidak diubah)                                                                |
| Vol `ws` (`W:8793/8825/8855`)                                                        | `proj:`, `vrep:`, `vrepidx`                 | 503; partial bila `vrepidx` gagal (→ T2)                                                                                                                    |
| Daftar publik `Ss` (`W:9427–9429`)                                                   | `daftar:` → `daftaridx`                     | 503; partial bila indeks gagal (→ T2)                                                                                                                       |
| Keputusan daftar `Ps` (`W:9536`) + `mc23JoinProj` (`W:9341`)                         | `daftar:`, `proj:`                          | keputusan gagal → 503; gabung proyek gagal → `warnings`                                                                                                     |
| Proyek "web" `zs` (`W:11869–11913`)                                                  | `proj:`, `projidx`, `projtrash`             | 503; hapus/pulihkan bisa parsial (→ T2)                                                                                                                     |
| Akses halaman `Fs` (`W:12211/12258`)                                                 | `aksesreq:`, `aksesreqidx`                  | 503; keputusan "setujui" menulis `access_cfg` **sebelum** `aksesreq:` (→ T2)                                                                                |
| Akun `ss` (`W:3665/3827`)                                                            | `accreq:`, `accreqidx`                      | 503; pada keputusan, **notifikasi `Q` dikirim sebelum simpan** (→ T2)                                                                                       |
| Form link berbagi `/s/<id>` `Ys` (`W:12515`)                                         | `proj:`                                     | 503 text/plain lewat handler global (tidak ada tes otomatis; tes manual)                                                                                    |
| Cron `scheduled` (semua job, termasuk `mcPjDaily`)                                   | —                                           | **tidak ada penulis kunci strict** (diverifikasi kode dan tes). Setiap job tetap `.catch(Va)`; `Va` kini tidak menulis saat KV gagal. Tidak ada retry baru. |
| `waitUntil` (`W:10129/13464/13467/13648`)                                            | —                                           | tidak ada kunci strict                                                                                                                                      |
| Kendali restore (`mcKCfgKeys`)                                                       | —                                           | tidak ada kunci strict                                                                                                                                      |

### Sebelum → sesudah (mock, handler sungguhan)

| Skenario                                                                    | v30                                              | T1                                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------- |
| Gabung, KV sehat                                                            | 200 `{ok,joined,id}`, 8 get / 2 put              | identik (8 get / 2 put)                                  |
| Gabung, `proj:` gagal                                                       | 200 `ok:true`, anggota hilang                    | 503 `{error}`, tidak ada notif, tidak ada tulis `errors` |
| Semua tulis gagal (kuota habis)                                             | 200 `ok:true`                                    | 503                                                      |
| Buat proyek, `proj:` gagal                                                  | `ok:true`, indeks menunjuk proyek yang tidak ada | 503, indeks tidak disentuh                               |
| Daftar publik / akses halaman / akun / laporan relawan / acara publik gagal | `ok:true`, data hilang                           | 503                                                      |
| Keputusan daftar, gabung proyek gagal                                       | `ok:true`, gagal diam-diam                       | 200 + `warnings` + `joinFailed`                          |
| Validasi (400), tanpa sesi (401), tanpa `X-MC` (400), token salah (400)     | —                                                | body dan status identik                                  |
| `Va()` setelah tulis gagal                                                  | 1 get + 1 put (gagal) per 5xx                    | 0 operasi selama 60 dtk                                  |

### Hasil tes (dijalankan)

- `node alat-uji/mcfitur31/test.mjs` → **84 lulus, 0 gagal, 9 SKIPPED** (F1, F4, F5, F6, F7, F8, T2, T3: belum disetujui atau ditunda).
- `baseline.mjs` → 17/17. `run-draft-isolated.mjs` → 37/37 ×2, deterministik.
- `node --check` pada build T1 → OK.
- Build T1 deterministik: sha256 `161d5109b5fb…`, 1.351.716 byte. Folder temp bersih setelah run; tidak ada `worker-v2-MCFITUR-31.js` di repo.

### Keadaan parsial yang TERSISA (didokumentasikan, tidak diperbaiki di T1, tanpa klaim atomik)

- Rekaman tersimpan tetapi indeks gagal (`proj`/`projidx`, `daftar`/`daftaridx`, `vrep`/`vrepidx`, `accreq`/`accreqidx`, `aksesreq`/`aksesreqidx`). Pengguna melihat 503, padahal rekaman ada tetapi tidak terdaftar di indeks. Kirim ulang bisa membuat **duplikat**. Pesan error sengaja meminta muat ulang dan pemeriksaan dulu.
- Reset undangan: token lama dihapus sebelum token baru tersimpan.
- Hapus/pulihkan proyek: 3 kunci berurutan.
- Keputusan akses halaman: `access_cfg` diperbarui sebelum `aksesreq:`.
- Keputusan akun: notifikasi terkirim sebelum keputusan tersimpan.
- Daftar publik: penghitung `daftar_ip` ditulis langsung (`MC_KV.put`, di luar `U`) **setelah** rekaman tersimpan. Bila gagal, menjadi 500 walaupun data sudah tersimpan.
- Race condition (lost update antar-isolate dalam 30 dtk): **masih terjadi** (tes karakterisasi). T1 tidak memperbaikinya; mitigasinya operasional (T6).

### Temuan baru (di luar lingkup T1, belum diubah)

- `/api/me` menulis `seen:<email>` langsung tanpa `catch` (`W:13630`; paling banyak 1× per 6 jam per pengguna, jadi pasti terjadi pada login pertama tiap relawan). Saat kuota tulis habis, kemungkinan besar `/api/me` (boot aplikasi) gagal 500 bagi semua pengguna. **Risiko P0 untuk onboarding, belum diuji otomatis.** Perlu persetujuan terpisah: bungkus `catch` atau tulis sekali per hari.
- Utang teknis konfigurasi & privasi: alamat email penerima tetap notifikasi Koordinator ditanam di kode (konstanta `Tt`). **Tidak diubah** dan tidak disalin ke dokumen ini. Pemindahan ke konfigurasi perlu keputusan pemilik.

## Fase 1 — MCFITUR-31 / T2 F2b partial failure + F15 (diimplementasikan & teruji lokal, 6 Des 2026)

Status: **Ready for Testing (lokal)**. Build kumulatif T1+T2 = **artefak antara, bukan kandidat rilis**. Rilis F2 menunggu T3. Tidak ada deploy, commit, atau akses KV/Notion production.

### Verifikasi lanjutan T1 (sebelum T2)

- Baseline 17/17 dan T1 84/84 lulus ulang sebelum perubahan apa pun.
- `Va()`:
  - Penekanan 60 dtk bersifat **per isolate** (variabel modul `mc31KvFailAt`), **bukan global**. Isolate lain tetap bisa menulis `errors` sekali sebelum menandai dirinya sendiri.
  - Error lain tetap terlihat: handler global tetap memanggil `console.error(t)` untuk error non-`kvFail`, dan `Va()` yang dilewati mencatat path-nya di log.
- `warnings`/`joinFailed` (T1): frontend `#/pendaftaran` memanggil `daftar/<id>/decide` dan **mengabaikan isi respons**, jadi tindak lanjutnya di T3.

### File diubah (T2)

| File                          | Perubahan                                                                                                                                                                                            |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `alat-uji/mcfitur31/build.js` | `patchServerT2` (15 patch, masing-masing harus cocok tepat 1×) setelah `patchServer`; `STAGE = "T2"`; konstanta pesan                                                                                |
| `alat-uji/mcfitur31/test.mjs` | +82 cek T2/F15. Mock KV kini punya `failDelete` dan log urutan operasi. Ada build T1-saja sebagai pembanding. 3 asersi parsial T1 diperketat (wajib `partial:true`). Hasil di `work/t2-results.json` |
| `docs/*.md`                   | dokumentasi                                                                                                                                                                                          |

Diff build terhadap v30: ±144 baris ditambah / 61 diganti; hanya server, frontend byte-identik. sha256 build `92d4d883e4e1…`, 1.354.687 byte.

### Matriks operasi multi-kunci

| Operasi (handler)                               | Sumber kebenaran                                     | Urutan v30 → T2                                                                                   | Keadaan bila gagal (T2)                                                                                                                                          | Aman diulang?                                                                          |
| ----------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Buat proyek (`os`, `POST /api/projects`)        | `proj:<id>`                                          | `proj` → `projidx` → notif (sama)                                                                 | gagal `proj`: tidak ada yang tersimpan, 503. Gagal `projidx`: proyek ada tetapi tidak di daftar, **503 `partial`**, tanpa notif                                  | **Tidak** (membuat proyek kedua)                                                       |
| Gabung via undangan (`os` gabung)               | `proj:<id>`                                          | `proj` → notif (`.catch`)                                                                         | gagal `proj`: 503, tanpa notif                                                                                                                                   | Ya (cek anggota dulu)                                                                  |
| Daftar publik (`Ss`)                            | `daftar:<id>`                                        | `daftar` → `daftaridx` → `daftar_ip` (langsung) → email → notif                                   | gagal indeks: **503 `partial`**. Penghitung `daftar_ip` tidak bertambah (F16)                                                                                    | **Tidak**: kirim ulang = duplikat (terbukti di tes)                                    |
| Laporan relawan (`ws`)                          | `vrep:<id>`                                          | `vrep` → `vrepidx` → notif                                                                        | indeks gagal: **503 `partial`**, tanpa notif                                                                                                                     | Tidak (duplikat)                                                                       |
| Request akun (`ss` POST)                        | `accreq:<id>`                                        | `accreq` → `accreqidx` → notif                                                                    | indeks gagal: **503 `partial`**                                                                                                                                  | Tidak (duplikat)                                                                       |
| Pengajuan akses (`Fs` POST)                     | `aksesreq:<id>`                                      | `aksesreq` → `aksesreqidx` → notif                                                                | indeks gagal: **503 `partial`**; cek "masih menunggu" tidak melihat rekaman yatim                                                                                | Tidak (duplikat)                                                                       |
| Reset undangan (`os` invite)                    | `proj.invite.token`                                  | v30: **del lama** → put baru → `proj`; T2: put baru → `proj` → del lama                           | put baru gagal: 503, link lama tetap hidup. `proj` gagal: 503, link lama hidup, token baru yatim ditolak. Del lama gagal: 200, kunci lama tersisa tetapi ditolak | Ya                                                                                     |
| Hapus proyek (`zs` delete)                      | `proj.deletedAt` + 2 daftar                          | v30: `proj` → `projidx` → `projtrash`; T2: `projtrash` → `proj` → `projidx`                       | semua langkah: proyek tetap terlihat di salah satu daftar. Langkah 3 gagal = `partial`                                                                           | Ya (diuji berulang)                                                                    |
| Pulihkan proyek (`zs` restore)                  | sama                                                 | v30: `proj` → `projidx` → `projtrash`; T2: `projidx` → `proj` → `projtrash`                       | langkah 1: 503 tanpa perubahan. Langkah 2: `partial`, terlihat di kedua daftar. Langkah 3: 200 + `warnings`                                                      | Ya (diuji berulang)                                                                    |
| Keputusan pendaftaran (`Ps`)                    | `daftar:<id>`.status                                 | `daftar` → `proj` per program → email (sama)                                                      | gagal `daftar`: 503. Gagal `proj`: 200 + `warnings`/`joinFailed` (T1)                                                                                            | Keputusan tidak bisa diulang ("sudah diputuskan"); gabung ditambahkan manual lewat Tim |
| Keputusan akun (`ss` setujui/tolak/aktif/cabut) | `accreq:<id>`.status (menentukan tampilan info akun) | v30: **notif → simpan**; T2: simpan → notif                                                       | gagal simpan: 503, **tanpa notif**. Notif gagal: tetap 200                                                                                                       | Ya (status ditulis ulang, notif dikirim lagi)                                          |
| Keputusan akses halaman (`Fs` decide)           | `access_cfg` (otorisasi) + `aksesreq:<id>`           | v30: **`access_cfg` → `aksesreq`** → email → notif; T2: `aksesreq` → `access_cfg` → email → notif | gagal `aksesreq`: 503, tanpa akses. Gagal `access_cfg`: **503 `partial`**, status Disetujui, **tanpa akses**, tanpa notif                                        | Tidak bisa diulang dari UI ("sudah diputuskan"); pemulihan manual                      |
| Form link berbagi `/s/<id>` (`Ys`)              | `proj:<id>`                                          | `proj` → notif (sama)                                                                             | 503 text/plain (v30: redirect `?ok=1` palsu)                                                                                                                     | Ya                                                                                     |
| `/api/me` (F15)                                 | — (`seen:` hanya metadata)                           | sama; tulis `seen:` kini terisolasi                                                               | `/api/me` tetap 200                                                                                                                                              | n/a                                                                                    |
| Cron / `waitUntil`                              | —                                                    | tidak ada penulis kunci strict (T1)                                                               | —                                                                                                                                                                | —                                                                                      |

**Risiko konkuren (tidak diperbaiki; KV tanpa transaksi/CAS):**

- Semua operasi di atas melakukan baca-ubah-tulis seluruh dokumen (`proj`, indeks, `access_cfg`). Dua penulis dalam ±30–60 dtk bisa saling menimpa (_last-write-wins_).
- Reset undangan bersamaan: hanya token yang tercatat di proyek yang berlaku (terbukti di tes). Admin yang "kalah" melihat link yang tidak berlaku.
- **Temuan baru F19:** wrapper `Ui()` melewati tulis bila nilainya sama dengan cache isolate (`W:11324–11331`). Isolate dengan cache basi bisa membalas `ok:true` tanpa menulis apa pun. Terbukti di tes: "Pulihkan" dari isolate basi ≤30 dtk setelah hapus di isolate lain → 200 `ok:true`, padahal proyek tetap di Sampah. Ini terjadi di v30 maupun T2, dan terkait F3b yang ditunda.

### Respons API yang berubah (semua aditif)

- `partial: true` pada 503 untuk kegagalan parsial. Field `error` tetap ada (kontrak `{error}`).
- `warnings: [..]` pada pulihkan proyek bila pembersihan Sampah gagal.
- Pesan baru: parsial umum, hapus parsial, pulihkan parsial, akses halaman parsial (lihat `build.js`).
- Jalur sukses: respons identik dengan v30.

### F15 — keputusan & bukti

- `seen:` dibaca dan ditulis **hanya** di `/api/me` (`W:13627–13630`); frontend memakai `lastSeen` hanya untuk sapaan selamat datang dan "pembaruan sejak kunjungan terakhir". Tidak dipakai untuk autentikasi, otorisasi, presensi, atau keamanan. **Syarat terpenuhi → diimplementasikan.**
- Bug tereproduksi di v30: tulis `seen:` gagal → `/api/me` **500**, begitu juga bila semua tulis gagal.
- Hasil T2:
  - `/api/me` 200 dengan 35 field yang sama;
  - tidak ada tulis `errors`;
  - sesi kedaluwarsa, sesi tidak valid, dan pengguna di luar daftar akses → 401 identik dengan v30;
  - KV sehat: 11 get / 1 put, sama dengan v30.

### F16 & F17 — definisi (tidak diimplementasikan)

- **F16:** tulis KV langsung di luar `U()` tanpa penanganan error, **setelah** data utama tersimpan, sehingga sukses berubah menjadi 500.
  - Kasus utama: penghitung `daftar_ip:<ip>:<tanggal>` (`W:9429`). Ini **pembatas laju anti-penyalahgunaan** (maks. 5 pendaftaran/IP/hari, `W:9391–9394`), jadi tidak boleh diabaikan diam-diam.
  - Usulan: naikkan penghitung **sebelum** menyimpan pendaftaran (_fail-closed_: bila gagal, 503 sebelum ada data). Konsekuensinya, satu slot terpakai walau penyimpanan gagal. Perlu persetujuan.
  - Interaksi dengan T2: pada kegagalan indeks parsial, penghitung tidak bertambah (terukur di tes).
- **F17:** privasi log dan utang konfigurasi.
  - (a) v30 mencatat kunci KV penuh termasuk alamat email; T1 sudah memperbaikinya di `U()`, tetapi `console.error(t)` untuk error lain masih bisa memuat pesan mentah.
  - (b) Alamat penerima tetap notifikasi Koordinator ditanam di kode (`Tt`).
  - Bukan bagian T2. Usulan: audit log terpisah dan keputusan pemilik soal konfigurasi.

### Prosedur pemulihan (lokal, untuk Koordinator/pengembang; **jangan dijalankan ke production tanpa persetujuan**)

Petunjuk umum:

- Respons `partial:true` berarti data **sudah tersimpan sebagian**. Jangan kirim ulang formulir.
- Log Worker (Cloudflare → Workers → Logs) mencatat `PARTIAL <kunci-rekaman>`, berisi ID acak tanpa data pribadi.
- Pemeriksaan KV dilakukan lewat Cloudflare → Storage & Databases → KV → namespace → cari kunci. **Hanya baca**, kecuali langkah di bawah menyatakan lain.

| Kasus                                                                          | Cara mengenali                                                              | Cara memastikan                                                           | Aman diulang                                                                                      | Jangan                                                                 |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Rekaman ada, indeks hilang (proyek, pendaftaran, laporan, request akun, akses) | pesan "sudah tersimpan … jangan kirim ulang"; log `PARTIAL proj:/daftar:/…` | kunci rekaman ada, ID-nya tidak ada di indeks (`projidx`, `daftaridx`, …) | menambahkan ID ke array indeks secara manual, **satu kali**, setelah membaca nilai indeks terbaru | mengirim ulang formulir (duplikat); menimpa indeks dengan salinan lama |
| Pendaftaran diterima tetapi relawan belum masuk proyek                         | respons `warnings`/`joinFailed` (T3 akan menampilkannya)                    | buka proyek → tab Tim                                                     | tambah anggota lewat menu Tim                                                                     | memutuskan ulang (ditolak sistem)                                      |
| Hapus proyek parsial                                                           | pesan "masih tampil di daftar … aman diulang"                               | proyek tampil di daftar **dan** Sampah                                    | tekan Hapus lagi setelah beberapa menit                                                           | mengedit `projidx`/`projtrash` manual                                  |
| Pulihkan parsial                                                               | pesan "masih bertanda terhapus … aman diulang"                              | tampil di daftar dan Sampah                                               | tekan Pulihkan lagi                                                                               | menekan Hapus                                                          |
| Pulihkan "berhasil" tetapi proyek masih di Sampah (F19)                        | proyek tidak kembali                                                        | buka Sampah                                                               | tunggu ±1 menit, lalu Pulihkan lagi                                                               | —                                                                      |
| Reset undangan gagal                                                           | 503 saat menekan "buat link baru"                                           | link lama masih bisa dibuka                                               | buat link baru lagi                                                                               | membagikan link dari percobaan yang gagal                              |
| Keputusan akses halaman parsial                                                | pesan "Disetujui, tetapi hak akses belum diterapkan"                        | anggota belum melihat halaman itu                                         | beri akses manual di menu Hak Akses, lalu beri tahu anggota                                       | menyetujui ulang (ditolak sistem)                                      |
| Keputusan akun gagal                                                           | 503                                                                         | status request masih "menunggu"                                           | ulangi keputusan                                                                                  | —                                                                      |
| Notifikasi gagal setelah simpan                                                | respons sukses, anggota tidak menerima notif                                | data tersimpan                                                            | beri tahu manual (WA)                                                                             | mengulang keputusan hanya demi notif                                   |

Keterbatasan: KV bersifat _eventually consistent_ (±60 dtk antarlokasi). Menunggu sebentar membantu, tetapi **tidak menjamin** konsistensi.

### Hasil tes (dijalankan, offline, mock)

- `node alat-uji/mcfitur31/test.mjs` → **166 lulus, 0 gagal, 10 SKIPPED** (F1, F4, F5, F6, F7, F8, F16, F18, T3: belum disetujui atau ditunda).
- `baseline.mjs` 17/17. `run-draft-isolated.mjs` 37/37 ×2, deterministik.
- `node --check` OK. sha256 v30 `40b42e2b…` sama sebelum dan sesudah. Folder temp bersih.
- Bug yang terbukti di v30 dan diperbaiki T2:
  - hapus/pulihkan membuat proyek hilang dari semua daftar;
  - reset undangan mematikan link lama **dan** baru;
  - notifikasi "disetujui" terkirim walau keputusan akun gagal tersimpan (masih terjadi di build T1-saja);
  - persetujuan akses yang gagal tetap memberi akses, dan akses itu **bertahan setelah penolakan** (masih terjadi di T1-saja);
  - `/api/me` 500 (F15);
  - `/s/<id>` redirect `?ok=1` palsu.
- Jumlah operasi KV jalur sukses, v30 = T2 (get/put/delete):
  - hapus proyek 6/3/0
  - pulihkan proyek 6/3/0
  - reset undangan 4/2/1
  - keputusan akun 8/2/0
  - keputusan akses 11/4/0
  - `/api/me` 11/1/0

### Tes manual wajib (tambahan)

- Hapus → Pulihkan proyek uji di browser: muncul di Sampah, lalu kembali ke daftar.
- Reset link undangan: link lama ditolak, link baru bisa dipakai.
- Keputusan request akun dan pengajuan akses: notifikasi diterima pemohon.
- Form `/s/<id>`: catatan tersimpan (jalur sukses).

### Rollback

Tempel ulang `worker-v2-MCFITUR-30.js` atau pakai Cloudflare → Deployments → `c70a08b2`. Tidak ada format kunci baru atau migrasi, jadi data kompatibel dua arah.

## Fase 1 — MCFITUR-31 / T3 F2c penanganan error frontend + investigasi F19 read-only (diimplementasikan & teruji lokal, 6 Des 2026)

Status: **Ready for Testing (lokal)**. Build kumulatif T1+T2+T3 = artefak antara, **bukan kandidat rilis**. Tanpa deploy, commit, KV/Notion production, atau konfigurasi baru. F19/T2b **tidak** diimplementasikan.

### Verifikasi sebelum T3

- `worker-v2-MCFITUR-30.js` sha256 `40b42e2b…4dc7` (1.349.548 byte) sama sebelum dan sesudah semua run.
- Hasil awal:
  - `baseline.mjs` 17/17;
  - draf terisolasi 37/37 ×2 (deterministik);
  - `test.mjs` 166/0/10 SKIPPED;
  - build T1+T2 `92d4d883…`.

### File diubah / baru (T3)

| File                                            | Perubahan                                                                                                                                                                                                                     |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `alat-uji/mcfitur31/build.js`                   | `STAGE="T3"`, `patchServerT3` (form `/s/`), `patchClientT3` + `loadClientPatches` (menerapkan `t3-client.patch.txt` ke blob `Fn`), `writeBlob` (gzip level 9, lebar chunk asli), konstanta `UNKNOWN_MSG` dan `SHARE_FAIL_MSG` |
| `alat-uji/mcfitur31/t3-client.patch.txt` (baru) | 29 patch `app.js`; setiap patch harus cocok tepat 1×                                                                                                                                                                          |
| `alat-uji/mcfitur31/fnsandbox.mjs` (baru)       | sandbox `node:vm` untuk fungsi asli `app.js`                                                                                                                                                                                  |
| `alat-uji/mcfitur31/test-t3.mjs` (baru)         | 111 cek runtime                                                                                                                                                                                                               |
| `alat-uji/mcfitur31/test.mjs`                   | cek blob → `Fn` = v30 + **hanya** patch T3; cek `/s/` → halaman HTML 503 + guard; tanda stage T3; SKIP "T3" dihapus                                                                                                           |
| `alat-uji/mcfitur31/f19-measure.mjs` (baru)     | pengukuran F19 (read-only; varian hanya ada di folder temp)                                                                                                                                                                   |
| `docs/*.md`                                     | bagian ini, IMPLEMENTATION_PLAN, REFACTORING_AUDIT                                                                                                                                                                            |

Build T3: 1.359.342 byte, sha256 `82a3b288…4c43`, deterministik (2 build identik), `node --check` OK. Diff terhadap v30: +406/−309 baris; sebagian besar baris chunk base64 blob `Fn`, sisanya patch server T1/T2/T3.

### Klasifikasi respons (satu tempat: `ft()`, hanya request non-GET)

| Kategori              | Deteksi                                                | Tampilan                                                                                                                              | Tombol                                                     | Refresh                                       |
| --------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| A sukses              | 2xx + JSON                                             | seperti v30                                                                                                                           | seperti v30                                                | seperti v30                                   |
| B gagal total         | 503 tanpa `partial`, 4xx                               | toast error biasa (7 dtk)                                                                                                             | aktif lagi; input tetap                                    | tidak ada                                     |
| C parsial             | 503 `partial:true`                                     | **pemberitahuan persisten** (pesan server: "sudah tersimpan … jangan kirim ulang …")                                                  | **tetap terkunci**: "Sudah tersimpan — jangan kirim ulang" | 1× hanya untuk pulihkan/hapus/keputusan akses |
| D sukses + peringatan | 200 + `warnings`/`joinFailed`                          | sukses biasa **dan** peringatan kuning persisten terpisah (nama proyek yang gagal)                                                    | seperti sukses                                             | seperti sukses (1×)                           |
| E tidak pasti         | jaringan putus, timeout gateway, body tak terbaca, 500 | persisten: "Hasil belum bisa dipastikan … mungkin sudah tersimpan. Jangan kirim ulang dulu: muat ulang halaman dan periksa datanya …" | **tetap terkunci**: "Periksa dulu sebelum mengirim ulang"  | seperti C                                     |

GET tidak berubah: tetap diulang 1× untuk error jaringan, 5xx, dan 429; pesannya sama. 401 tetap `Ti()` ("Sesi berakhir"). 400/403/429 tetap kategori B dengan teks yang sama.

### Matriks audit call-site (frontend)

| #   | Fungsi (`app.js`)                      | Endpoint                                   | v30: status/body dicek?                   | v30: optimistic / loading / retry                                                    | Diubah di T3                                                                                                                  |
| --- | -------------------------------------- | ------------------------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| 1   | `ni` buat proyek                       | POST `/api/projects`                       | status ya; partial tidak                  | state setelah sukses; `K()` ya; tombol aktif lagi saat partial → **duplikat proyek** | guard + `mc31Fail`                                                                                                            |
| 2   | `qr` pulihkan                          | POST `/api/proyek36/web/<id>/restore`      | `warnings` **diabaikan**                  | tanpa guard; toast partial hilang 7 dtk                                              | guard, `mc31Warn`, partial/unknown → persisten + 1 refresh                                                                    |
| 3   | `vi` hapus                             | POST `…/delete`                            | partial = error biasa                     | confirm dialog; server idempoten                                                     | partial/unknown → persisten, kembali ke daftar, 1 refresh; tanpa toast sukses                                                 |
| 4   | `mcPjInvite` pengaturan/reset undangan | POST `/api/projects/<id>/invite`           | ya                                        | link lama tetap tampil saat gagal                                                    | unknown → persisten; link tidak pernah diganti saat gagal                                                                     |
| 5   | `dd` setujui pendaftaran               | POST `/api/daftar/<id>/decide`             | `warnings`/`joinFailed` **diabaikan**     | refresh setelah                                                                      | `mc31Join`: "keputusan tersimpan, belum masuk proyek: <nama>"                                                                 |
| 6   | `dd` tolak pendaftaran                 | sama                                       | ya                                        | **tanpa loading/guard**                                                              | guard + `K()` + `mc31Fail`                                                                                                    |
| 7   | `td` keputusan akses halaman           | POST `/api/aksesreq/<id>/decide`           | partial = error biasa                     | tombol aktif lagi → coba setujui ulang (ditolak server sejak T2)                     | guard; partial → persisten "akses BELUM diberikan → menu Hak Akses", tutup modal + 1 refresh                                  |
| 8   | `Ee` keputusan request akun            | POST `/api/akun/<id>/<aksi>`               | ya                                        | **tanpa loading/guard**; unknown → bisa diklik ulang (notifikasi ganda)              | tombol dikunci sejak klik pertama (termasuk selama dialog catatan/konfirmasi), dibuka lagi bila dialog dibatalkan; `mc31Fail` |
| 9   | `hr` request akun                      | POST `/api/akun`                           | partial tidak                             | tombol aktif lagi → **duplikat**                                                     | guard + `mc31Fail`                                                                                                            |
| 10  | `ad` ajukan akses halaman              | POST `/api/aksesreq`                       | partial tidak                             | sama → duplikat                                                                      | guard + `mc31Fail`                                                                                                            |
| 11  | `gt` laporan relawan (dashboard)       | POST `/api/vol/report`                     | partial tidak                             | sama → duplikat                                                                      | guard + `mc31Fail` (pola sama dengan #12; uji manual)                                                                         |
| 12  | `Ar` laporan relawan (modal)           | POST `/api/vol/report`                     | partial tidak                             | sama → duplikat                                                                      | guard + `mc31Fail`                                                                                                            |
| 13  | `Al` pendaftaran publik                | POST `/api/public/daftar` (fetch langsung) | body tak terbaca → **layar sukses palsu** | tombol aktif lagi → duplikat                                                         | sukses hanya bila `{ok:true}`; partial/unknown dilaporkan; guard                                                              |
| 14  | `mcPjForum` kirim forum                | POST `/api/projects/<id>/chat`             | ya                                        | **`F()` dipanggil juga saat gagal → teks hilang**; tanpa guard                       | refresh hanya setelah sukses; teks tetap; guard                                                                               |
| 15  | `/s/<id>` (server-rendered)            | POST `/s/<id>`                             | T1: 503 teks polos                        | form native; tanpa guard                                                             | halaman HTML 503 + teks dikembalikan; guard `onsubmit` + `pageshow`                                                           |
| 16  | `/gabung/<token>` (server-rendered)    | POST `/api/gabung/<token>`                 | ya; sukses hanya bila `joined`            | tombol dikunci; server idempoten                                                     | **tidak diubah**                                                                                                              |
| 17  | mutasi tim/peran/tugas proyek          | `projects/<id>/…`                          | ya                                        | state diterapkan setelah sukses / rollback saat error                                | **tidak diubah** (sudah aman)                                                                                                 |
| 18  | reset undangan "buat link" pertama     | POST `…/invite`                            | ya                                        | —                                                                                    | tidak diubah (bukan jalur parsial)                                                                                            |

Global (`ft`): pesan jaringan putus untuk mutasi tidak lagi "klik Coba lagi". JSON tak terbaca pada mutasi tidak lagi dianggap sukses.

### Contoh perilaku (sebelum → sesudah, dari tes runtime)

- **Parsial (buat proyek, `projidx` gagal):**
  - v30: toast hilang, tombol aktif, klik lagi = 2 POST (proyek ganda).
  - T3: pemberitahuan persisten, tombol "Sudah tersimpan — jangan kirim ulang", klik lagi = tetap 1 POST.
  - E2E dengan handler worker asli: 1 `proj:` tersimpan, tidak pindah halaman.
- **`joinFailed`:**
  - v30: "berhasil" saja.
  - T3: sukses + peringatan persisten "Keputusan pendaftaran sudah tersimpan, tetapi relawan belum berhasil ditambahkan ke sebagian proyek … Proyek yang belum: Proyek B". Persetujuan tidak diulang.
- **Double submit:** dua klik selama request berjalan → 1 request di semua situs yang diuji (buat proyek, tolak pendaftaran, keputusan akun, pendaftaran publik).
- **Timeout jaringan:**
  - v30: "Koneksi internet terputus … klik Coba lagi" dan tombol aktif.
  - T3: "Hasil belum bisa dipastikan …" persisten, tombol terkunci, isi form tetap, tanpa retry.

### Dampak sumber daya (diukur dari teks `app.js`, v30 → T3)

- `setInterval` 15 → 15; `setTimeout` 64 → 64; `fetch(` 9 → 9; `T(` 387 → 387. Tidak ada polling, timer, retry otomatis, atau loop refresh baru.
- **Request Worker tambahan:** hanya 1 GET refresh (`F()`) setelah pulihkan/hapus/keputusan akses yang **partial atau tidak pasti** (jarang; hanya saat KV gagal). Forum: −1 refresh saat gagal.
- Jalur sukses: jumlah request dan operasi KV identik dengan v30. Halaman `/s/`: operasi KV identik (diukur).

### Hasil tes (dijalankan, offline, mock)

- `node alat-uji/mcfitur31/test-t3.mjs` → **111 lulus, 0 gagal, 3 SKIP** (laporan relawan versi dashboard `gt` → manual; `/gabung` tidak diubah; rendering browser → manual). Cakupan 27 item §13:
  - sukses; 503 total; 503 partial; 200 + `warnings`; 200 + `joinFailed`;
  - timeout; respons rusak; klik ganda; siklus loading; tanpa toast palsu; tanpa state optimistik salah; input tetap;
  - peringatan setelah refresh; refresh gagal; refresh basi;
  - hapus gagal; peringatan pulihkan; pendaftaran + join gagal; akses parsial; keputusan akun gagal;
  - pendaftaran publik gagal; `/s/` gagal (di `test.mjs`); validasi; auth/authz (401/403, E2E 403);
  - sintaks worker; sintaks `Fn`; build deterministik.
- `node alat-uji/mcfitur31/test.mjs` → **169 lulus, 0 gagal, 9 SKIPPED** (F1, F4, F5, F6, F7, F8, F16, F18 = ditunda/belum disetujui).
- `baseline.mjs` 17/17. Draf 37/37 ×2. `node --check` exit 0. Folder temp bersih. v30 tidak berubah.
- **Temuan saat pengujian, sudah diperbaiki:** di keputusan request akun, guard dicek sebelum dialog catatan di-_await_, sehingga dua klik cepat bisa lolos. Kini tombol dikunci sejak klik pertama; ada tes khusus untuk pembatalan dialog.

### Tes manual wajib (browser, belum dijalankan)

1. Desktop + HP: klik ganda cepat pada **Buat proyek**, **Kirim laporan** (dashboard relawan **dan** modal), **Ajukan akses**, **Request akun**, **Daftar** (landing) → hanya 1 data.
2. Pemberitahuan persisten (kuning/merah) terbaca, tombol ✕ berfungsi, tidak menutupi navigasi.
3. Hapus → Pulihkan proyek uji: muncul di Sampah, lalu kembali ke daftar; tanpa peringatan pada kondisi normal.
4. Terima pendaftaran relawan dengan program → tanpa peringatan pada kondisi normal.
5. Keputusan request akun: batalkan dialog catatan → tombol bisa diklik lagi.
6. Form `/s/<id>`: kirim catatan (sukses), tombol "Mengirim..." tidak bisa diklik dua kali; tombol Kembali di browser → tombol aktif lagi.
7. Mode offline DevTools saat mengirim forum → pesan "Hasil belum bisa dipastikan", teks tetap di kotak.
8. **F18 (ditunda):** ganti link acara proyek → link lama mati, link baru berfungsi (perilaku v30, dicatat).

### Keterbatasan T3

- Request yang menggantung tanpa jawaban membiarkan tombol tetap "Memproses…" (tidak ada timeout klien; disengaja, tanpa retry).
- Status parsial/tidak pasti hanya diingat selama halaman terbuka. Setelah muat ulang, tombol aktif lagi; pengguna diminta memeriksa data dulu.
- Data hasil refresh bisa basi (KV ±60 dtk, cache isolate 30 dtk, F19). Karena itu pemberitahuan tidak dihapus oleh refresh.
- Pendaftaran publik: 500 setelah data tersimpan (F16, tidak diperbaiki) kini dilaporkan sebagai "tidak pasti", bukan "gagal".
- Server tidak idempoten untuk buat proyek, laporan, pendaftaran, dan request. Kunci tombol hanya mencegah kirim ulang dari halaman yang sama.

### F19 — investigasi read-only `Ui()` (`W:11297–11342`)

**Perilaku (terverifikasi di kode)**

- `Ui()` membungkus `env.MC_KV` di `fetch` dan `scheduled` (`W:13117`, `W:13146`). Jadi **semua** baca/tulis KV teks lewat wrapper ini, termasuk `U()`, `M()`, dan put langsung `MC_KV.put`.
- Cache `Ea`: `Map` level modul, **per isolate**, maksimal 3000 entri (lalu dikosongkan seluruhnya).
- **Baca:** entri < 30 dtk (`Ri`) dikembalikan dari memori tanpa membaca KV.
- **Tulis:** dilewati bila nilai sama dengan entri cache dan entri < 10 menit (`Ri*20`); untuk tulis ber-TTL, juga bila tulis terakhir < 1 jam.
- **Hapus:** dilewati bila entri = `null` dan < 30 dtk.
- Cache diperbarui **setelah** put berhasil (`W:11333`), dan saat cache-miss pada baca. Tidak pernah sebelum persistensi.
- **Penanganan strict T1 terlewati:** saat skip, put asli tidak dipanggil, sehingga tidak ada error dan tidak ada 503 (tidak ada yang gagal, tetapi juga tidak ada yang ditulis).
- Penghitung `Ht` (hit, miss, skipWrite, write) **tidak diekspos** ke mana pun, sehingga penghematan di production tidak bisa diukur tanpa instrumentasi.

**Mekanisme false success (diukur, `f19-measure.mjs`: dua isolate, satu KV)**

- S1 (laporan F19): isolate 2 terakhir melihat proyek aktif. Isolate 1 menghapus. 10 dtk kemudian isolate 2 memulihkan.
  - Baca `projidx` dari cache basi → "sudah ada" → tidak ditulis.
  - `proj:<id>` tanpa `deletedAt` = nilai cache → **skip**.
  - `projtrash` `[]` = cache → **skip**.
  - Hasil: 200 `ok:true`, proyek tetap terhapus.
- Jadi akar masalahnya **dua**: cache baca 30 dtk (keputusan berbasis data basi) **dan** skip-write (yang menyembunyikannya).
- S3 (pulihkan 40 dtk setelah hapus, di luar cache baca) → benar di semua varian. Pada alur baca-lalu-tulis, jendela 10 menit skip-write praktis dibatasi oleh cache baca 30 dtk, karena baca yang miss memperbarui entri. Jendela 10 menit penuh hanya berlaku untuk tulis "buta" (tanpa baca di request yang sama), misalnya konfigurasi/`access_cfg`, atau nilai A→B→A dari isolate berbeda.
- Operasi lain yang terdampak (pola sama, semua baca-ubah-tulis dalam ≤30 dtk dari isolate lain):
  - tambah/hapus anggota dan peran (`proj:`);
  - keputusan pendaftaran → join proyek;
  - keputusan akses (`access_cfg`, bukan kunci strict);
  - reset undangan (skip-delete `projinv:`);
  - indeks `daftaridx`, `accreqidx`, `aksesreqidx`, `vrepidx`.
- Dalam satu isolate tidak ada masalah, karena cache diperbarui setelah setiap put.

**Alternatif (diukur di mock; KV mock konsisten kuat, sehingga ketidakkonsistenan KV asli ±60 dtk TIDAK dimodelkan)**
| Varian | S1 pulihkan basi | S2 hapus basi | S4 _last-write-wins_ (proyek baru Q tetap di indeks?) | Beban 1 jam (1 isolate: 6 daftar, 5 hapus/pulihkan, 28 relawan × 30 ping) |
|---|---|---|---|---|
| D sekarang | ❌ ok:true, tetap terhapus (terjangkau di Sampah) | ❌ ok:true, tetap di daftar | ❌ Q hilang dari indeks | 1898 get / 292 put; skip 2 (`proj:*` 1, `projtrash` 1) |
| A tanpa skip untuk `projidx`/`projtrash` | ❌ **lebih buruk**: proyek tidak ada di daftar mana pun | ❌ **lebih buruk**: tidak terjangkau | ❌ | +1 put |
| B force-write di call-site hapus/pulihkan (dimodelkan = A) | ❌ sama dengan A | ❌ | ❌ | +1 put |
| C tanpa skip untuk semua kunci strict | ❌ tidak terjangkau | ❌ tidak terjangkau | ❌ | +2 put |
| A+R (A + baca langsung `projidx`/`projtrash`) | ❌ masuk daftar tetapi `deletedAt` tetap (tidak konsisten) | ✅ | ✅ di mock | +30 get, +1 put |
| **C+R** (semua kunci strict: tanpa cache baca, tanpa skip) | ✅ | ✅ | ✅ di mock | +54 get (+2,8%), +2 put (+0,7%) |

Kesimpulan:

- **Memaksa tulis tanpa baca segar (A/B/C) memperburuk F19**: data basi ditulis ke KV dan proyek hilang dari semua daftar.
- Skip-write hanya menghemat **2 tulis per jam** pada beban ini. Presence sudah hanya menulis bila berubah, sehingga 0 skip di ping.
- Penghematan global di production **tidak diketahui** (`Ht` tidak diekspos). Kunci non-strict (konfigurasi, `use:`, dll.) tidak dimodelkan.
- **S4 menunjukkan _last-write-wins_ yang sudah ada:** hapus proyek dari isolate dengan `projidx` basi menghapus proyek baru Q dari indeks (rekamannya tetap ada). Ini terjadi di v30. Varian R hanya mempersempit jendela cache isolate; KV asli bisa tetap basi ±60 dtk. **Bukan perbaikan konkurensi** (terkait F3/F3b).

**Rencana T2b — Critical Write Cache Safety (USULAN, belum disetujui, belum diimplementasikan)**

- **Perubahan (±3 baris di `Ui()` lewat `build.js`):** untuk kunci yang cocok dengan regex strict T1:
  - `get` selalu membaca KV (tanpa cache 30 dtk; hasilnya tetap mengisi `Ea`);
  - `put` tidak pernah di-skip;
  - `delete` tidak pernah di-skip.
  - Kunci lain tidak berubah.
- **Tes wajib:**
  - S1/S2/S3/S4 dua isolate (S1/S2 harus gagal di T3 dan lulus di T2b; S4 didokumentasikan sebagai LWW);
  - semua tes T1/T2/T3;
  - jumlah operasi KV jalur sukses (perkiraan: get naik untuk handler proyek, put naik hanya bila nilai identik);
  - S1/S2 diulang dengan put strict gagal → 503 (penanganan strict tidak lagi terlewati).
- **Biaya:** perkiraan +2–3% baca KV pada beban di atas, plus kenaikan kecil tulis. Batas harian (100 rb baca / 1 rb tulis) tidak terancam menurut proyeksi audit §4a.
- **Konkurensi:** tidak menjamin data segar global dan tidak memperbaiki LWW. Hanya menghilangkan basi tambahan dari cache isolate dan menghilangkan respons sukses tanpa tulis.
- **Risiko regresi:** rendah. Hanya jalur kunci strict; skip tidak pernah mengubah hasil pada isolate tunggal.
- **Kompleksitas:** rendah.
- **Rollback:** hapus patch T2b dari `build.js` (build T3), atau tempel MCFITUR-30.
- Alternatif D (tanpa perubahan + mitigasi operasional) tetap mungkin untuk onboarding: satu Koordinator, tanpa hapus/pulihkan atau ubah anggota proyek yang sama dari dua perangkat dalam 1 menit, dan cek ulang setelah muat ulang. Ini tidak menghilangkan risiko.

### Rollback T3

Tempel ulang `worker-v2-MCFITUR-30.js` atau Cloudflare → Deployments → `c70a08b2`. T3 tidak menambah kunci KV, format data, atau konfigurasi. Untuk kembali ke T1+T2 saja secara lokal: lewati `patchServerT3`/`patchClientT3` di `build()`.

## Fase 1 — MCFITUR-31 / T4 F1 opsi A: presence dinonaktifkan (diimplementasikan & teruji lokal, 6 Des 2026)

Lingkup: **hanya T4.** T2b/F19 (`Ui()`), T5 dan seterusnya **tidak** dikerjakan. Tanpa deploy, tanpa commit, tanpa akses KV/Notion production.

### Verifikasi workspace (sebelum T4)

- cwd = Git root = `notion-setup/`. Branch `refactor/worker-optimization`, HEAD `8eb1623`.
- Status: ` M CLAUDE.md` (perubahan pengguna, tidak disentuh), `?? alat-uji/`, `?? docs/IMPLEMENTATION_PLAN.md`, `docs/PROGRESS.md`, `docs/REFACTORING_AUDIT.md`. `work/` di-ignore.
- **Koreksi laporan T3:** laporan T3 menyebut "bukan repo git". Itu **salah**: `git -C ..` waktu itu menunjuk folder induk. Repo ada di `notion-setup/`.
- **Selisih:** `docs/notes1.md` (tercatat untracked di T0) **sudah tidak ada**. Tidak dihapus oleh Claude. Dilaporkan; bukan penghambat.
- v30 sha256 `40b42e2b…4dc7`, 1.349.548 byte, sama dengan HEAD. Tetap sama sebelum dan sesudah T4.
- Semua file T1/T2/T3/F15 ada. Tes ulang sebelum T4 lulus: baseline 17/17, draft 37/37 ×2, `test.mjs` 169/0, `test-t3.mjs` 111/0, build T3 `82a3b288…`.

### File diubah / baru (T4)

- `alat-uji/mcfitur31/build.js`:
  - `STAGE = "T4"`;
  - `patchServerT4` (2 patch server), `patchClientT4`, `PRESENCE_OFF_MSG`;
  - opsi `build(src, out, { presence })` dan CLI `--presence-on`.
- `alat-uji/mcfitur31/t4-client.patch.txt` (baru): 1 patch `mc19OnDraw`.
- `alat-uji/mcfitur31/test-t4.mjs` (baru): 77 cek.
- `test.mjs` dan `test-t3.mjs` disesuaikan ke stage kumulatif T4, **tanpa pelemahan**:
  - cek blob `Fn` = v30 + T3 + T4;
  - `MC31_PRESENCE` kini wajib ada **dan** OFF (sebelumnya: wajib tidak ada), dan patch Cache API presence tetap wajib tidak ada;
  - cek field ping diperketat: urutan field v30 dipertahankan, nilai non-presence identik, tambahan hanya `presenceOff:true`.
- Build T4: 1.359.787 byte, sha256 `f7e229cb535aac3f…` (deterministik). Selisih dari T3: +445 byte.

### Audit call-site

Lihat `docs/REFACTORING_AUDIT.md` §5a. Ringkasnya:

- satu fungsi KV (`mc19Online`), satu pemanggil (ping);
- tidak ada cron, `list`, `delete`, atau Cache API untuk presence;
- dua konsumen frontend (`mc19Ping` → `mc19OnDraw`);
- label Kendali hanya teks.

### Kontrak ping (aditif)

| Field                                     | v30                 | T4 flag OFF                                        | T4 flag ON  |
| ----------------------------------------- | ------------------- | -------------------------------------------------- | ----------- |
| `online`                                  | daftar aktif ≤5 mnt | `[]` (selalu)                                      | sama v30    |
| `badges`, `survey`, `zoom`, `isK`, `isOp` | —                   | **identik v30** (diuji per ping, 1/28/40 pengguna) | identik v30 |
| `presenceOff`                             | tidak ada           | `true` (field terakhir)                            | tidak ada   |

### Sebelum → sesudah (mock, handler sungguhan, ping 60 dtk, waktu palsu)

| Skenario                               | Request Worker | KV baca total | KV tulis total | KV hapus | `mc19_online` baca/tulis/hapus | Non-presence baca/tulis | Notion  | Eksternal lain |
| -------------------------------------- | -------------- | ------------- | -------------- | -------- | ------------------------------ | ----------------------- | ------- | -------------- |
| 1 ping, 1 pengguna                     | 1 → 1          | 9 → 8         | 1 → 0          | 0 → 0    | 1/1/0 → **0/0/0**              | 8/0 → 8/0               | sama    | 0              |
| 28 pengguna × 60 mnt, rute tetap       | 1.680 → 1.680  | 3.777 → 3.717 | 560 → **0**    | 0 → 0    | 60/560/0 → **0/0/0**           | 3.717/0 → 3.717/0       | 19 → 19 | 0              |
| 40 × 60 mnt, rute tetap (beban T0)     | 2.400 → 2.400  | 5.040 → 4.980 | 800 → **0**    | 0 → 0    | 60/800/0 → **0/0/0**           | 4.980/0 → 4.980/0       | 0 → 0   | 0              |
| 40 × 60 mnt, pindah halaman tiap menit | 2.400 → 2.400  | 5.040 → 4.980 | 2.400 → **0**  | 0 → 0    | 60/2.400/0 → **0/0/0**         | 4.980/0 → 4.980/0       | 0 → 0   | 0              |

- Request Worker **tidak** berkurang (ping tetap untuk badge/survei/Zoom). Tidak ada klaim penurunan invocation.
- Hitungan `setInterval`/`setTimeout`/`fetch`/`T(` di app.js sama persis (15/64/9/387).

### Hasil tes (dijalankan, offline, mock)

- `test-t4.mjs`: **77 lulus, 0 gagal**, 2 dilewati (render browser asli; konsistensi KV antar-lokasi). Mencakup 26 butir wajib:
  - 1–8: 1/28/40 pengguna, 60 menit, navigasi, 0 baca/tulis/hapus;
  - 9: kunci lama byte-identik;
  - 10: data lama tidak terekspos;
  - 11–14: badge, survei, Zoom, `isK`/`isOp`;
  - 15: 401 tanpa sesi / sesi kedaluwarsa / cookie palsu / bukan anggota, identik v30;
  - 16: kontrak ping;
  - 17–18: kartu nonaktif, tanpa angka 0;
  - 19: flag ON identik v30 (respons dan hitungan KV);
  - 20: menyala lagi tanpa migrasi; record lama disembunyikan jendela 5 mnt lalu dibersihkan oleh cleanup 1 jam yang lama;
  - 21: cron per jam/harian;
  - 22–23: tanpa request/timer baru, interval tetap;
  - 24–26: sintaks worker, sintaks Fn, determinisme.
- `test.mjs` 170/0 (9 SKIPPED ditunda), `test-t3.mjs` 111/0 (3 SKIPPED), baseline 17/17, draft 37/37 ×2, `check` OK (temp bersih).
- `f19-measure.mjs` jalan ulang (read-only). Catatan: varian kini dibangun di atas build T4, jadi "ping puts" = 0. Angka kunci proyek dipakai apa adanya, tanpa klaim baru.

### Tes manual wajib (browser, belum dijalankan)

1. Beranda (desktop + HP): kartu "Sedang online" tampil di posisi lama dengan teks "Fitur status online dinonaktifkan sementara."; tidak ada angka, titik hijau, atau "Belum ada yang online".
2. Badge lonceng/menu masih bertambah saat ada notifikasi baru (≤1 menit).
3. Survei pekanan muncul untuk pengguna yang belum mengisi.
4. Banner Zoom 40 menit muncul saat ada rapat Zoom Basic berjalan.
5. Koordinator/operator: kartu terpisah "📝 Survei pekanan" (`#mc19svk`, dibuat `mc19OnMount` di bawah kartu presence, tidak diubah T4) tetap muncul dan tombol "Lihat hasil & pengaturan" berfungsi.
6. DevTools → Network: tetap 1 request `mc19/ping` per menit; tidak ada request baru.
7. **Transisi deploy:** tab yang masih memakai app.js lama (cache ±5 menit) bisa menampilkan "Belum ada yang online" sampai di-refresh. Hard refresh (Ctrl/Cmd+Shift+R) menyelesaikannya; ini sudah langkah standar pemilik.

### Menyalakan lagi / rollback

- **Menyalakan presence lagi:** di file worker hasil build, ubah `var MC31_PRESENCE = !1;` menjadi `var MC31_PRESENCE = !0;` (satu baris), tempel, Deploy, hard refresh.
  - Tanpa migrasi. Kunci `mc19_online` lama dipakai apa adanya (bila belum kedaluwarsa); entri basi otomatis disembunyikan (jendela 5 mnt) dan dibuang (1 jam).
  - **Jangan** dinyalakan di production tanpa persetujuan.
- **Rollback penuh:** Cloudflare → Deployments → `c70a08b2`, atau tempel ulang `worker-v2-MCFITUR-30.js`.
- Rollback lokal T4: lewati `patchServerT4`/`patchClientT4` di `build()` (kembali ke build T3 `82a3b288…`).
- T4 tidak menambah kunci KV, format data, atau konfigurasi.

### Risiko & keterbatasan

- Fitur "siapa online" tidak tersedia selama flag OFF (perubahan perilaku yang disetujui).
- Field `online` tetap ada (selalu `[]`) demi kompatibilitas; konsumen baru harus memeriksa `presenceOff`.
- **F19 tetap ada:** cache baca isolate 30 dtk + skip-write di `Ui()` dan _last-write-wins_ pada `proj:*` tidak diubah. T2b ditunda sampai setelah T4 dan T5.
- Konkurensi proyek (F3) tetap dimitigasi secara operasional (T6).
- **Utang teknis:** request frontend `T()`/`ft()` tidak punya batas waktu (timeout). Hanya didokumentasikan, tidak diubah.
- F16 (`daftar_ip`), F17 (PII), F18 (token acara): tidak disentuh.

## Fase 1 — MCFITUR-31 / T5 F4 siklus sesi & polling (diimplementasikan & teruji lokal, 6 Des 2026)

Lingkup: **hanya T5** (frontend `app.js`). T2b/F19 (`Ui()`, C+R), T6 dan seterusnya, F5–F8 **tidak** dikerjakan. Tanpa deploy, tanpa commit, tanpa akses KV/Notion production.

### Verifikasi workspace (sebelum T5)

- Root `notion-setup/`, branch `refactor/worker-optimization`, HEAD `8eb1623`.
- `git status`: ` M CLAUDE.md` (perubahan pengguna, tidak disentuh); untracked `alat-uji/`, `docs/IMPLEMENTATION_PLAN.md`, `docs/PROGRESS.md`, `docs/REFACTORING_AUDIT.md`. Tidak berubah setelah T5.
- `docs/notes1.md`: **dihapus dengan sengaja oleh pengguna** ("we dont need it"). Bukan temuan, bukan masalah; tidak dibuat ulang.
- `worker-v2-MCFITUR-30.js` sha256 `40b42e2b…4dc7`, sebelum dan sesudah semua tes.
- Semua tes lulus sebelum T5: baseline 17/17, draf 37/37 ×2, `test` 170, `test-t3` 111, `test-t4` 77.

### File diubah / baru (T5)

- `alat-uji/mcfitur31/t5-client.patch.txt` (baru): 9 patch `app.js`.
- `alat-uji/mcfitur31/build.js`: `STAGE="T5"`, `patchClientT5`, `patchClient` (T3→T4→T5).
- `alat-uji/mcfitur31/test-t5.mjs` (baru): 83 cek runtime.
- `test.mjs`, `test-t3.mjs`, `test-t4.mjs`: harapan stage/app.js diperbarui ke T5. Penanda `mc31Out` tidak lagi dianggap "draf belum disetujui", tetapi wajib ada **dalam bentuk T5** (cek diperketat, tidak dilemahkan). Sandbox memuat blok helper T5 karena `ft()` memakainya.

### Inventaris timer `app.js` (diverifikasi: 15 `setInterval`, 64 `setTimeout`, jumlah sama dengan v30)

Kelas: **A** polling terautentikasi · **B** operasi tertunda terautentikasi · **C** publik/landing · **D** UI saja · **E** integrasi eksternal (tidak ada timer kelas E di `app.js`).

| #   | Timer (handle)               | Fungsi / durasi                                        | Jaringan                                 | Kelas   | Saat logout / sesi berakhir                          |
| --- | ---------------------------- | ------------------------------------------------------ | ---------------------------------------- | ------- | ---------------------------------------------------- |
| 1   | `$.notifTimer`               | `rl()` → `mc31NotifStart`, 120 dtk, hanya tab terlihat | `/api/notif`                             | A       | **dihentikan** (`mc31Stop`), tidak bisa dimulai lagi |
| 2   | `$.lpRot`                    | rotasi kata landing                                    | tidak                                    | C       | tetap                                                |
| 3   | `$.lpTimer`                  | countdown landing 1 dtk (di-clear `$l`)                | tidak                                    | C       | tetap                                                |
| 4   | `window.__evTick31`          | tick countdown agenda                                  | tidak                                    | D       | tetap                                                |
| 5   | lokal `mc23LpScroll`         | 300 dtk ×20                                            | tidak                                    | C       | tetap                                                |
| 6   | lokal `mc24Deep`             | 12 tick                                                | tidak                                    | D       | tetap                                                |
| 7   | `iv` countdown tab live      | 1 dtk, berhenti sendiri saat elemen hilang             | tidak                                    | D       | tetap                                                |
| 8   | IIFE `mc_join`               | 1 dtk ×90, redirect undangan (publik)                  | tidak                                    | C       | tetap                                                |
| 9   | `i2` (`daftar=1`)            | klik otomatis daftar (publik)                          | tidak                                    | C       | tetap                                                |
| 10  | watcher modal "rapat dibuat" | 400 ms, memanggil `F()`                                | tidak langsung (`F` keluar bila `!$.me`) | B, aman | tetap (tidak berbahaya)                              |
| 11  | `window.__mcXpoll`           | Hari H 20 dtk                                          | `/api/projects/…`                        | A       | **dihentikan**                                       |
| 12  | `mc19S.rdT`                  | tanda baca forum 45 dtk                                | `/api/projects/…/reads`                  | A       | **dihentikan**                                       |
| 13  | `mc19S.zt`                   | countdown banner Zoom 1 dtk                            | tidak (konten terautentikasi)            | D       | **dihentikan** + banner dihapus                      |
| 14  | `mc19S.timer`                | ping 60 dtk + fokus tab (>20 dtk)                      | `/api/mc19/ping`                         | A       | **dihentikan**                                       |
| 15  | `fi` (ak39)                  | countdown info akun 90 dtk                             | tidak                                    | D       | tetap (berhenti sendiri)                             |

`setTimeout` (64): yang memakai jaringan adalah jeda retry `ft` (700/900 ms), debounce pencarian, `mc23After`, timeout `mc19After` (termasuk `mc19S.ot`), prompt push `Gr`/`Zr`, popup `md`, `setTimeout(F,0)` dan loop `mcXScan`. Semuanya memeriksa `$.me`, atau request-nya berakhir 401 → sesi sudah berakhir, jadi tidak ada landing kedua (diuji). Sisanya UI saja (toast, debounce, fokus, `revokeObjectURL`, `location.reload`). **Tidak ada pembersihan massal semua timer.**

### Keputusan siklus hidup

- **401 terautentikasi pertama** (bukan `public/*`) → `mc31Out()` sekali: semua timer kelas A berhenti, `$.me=null`, landing 1×, pesan "tidak aktif" 1×. 401 berikutnya hanya melempar "Sesi berakhir".
- **403, 429, 503, `partial:true`, gagal jaringan**: tidak mengakhiri sesi; perilaku T3 tetap.
- **401 dari `public/*`**: error biasa ("PIN salah" dll.), sesi tetap.
- **Respons basi** (generasi lama): GET dan 401 dibuang; respons ping lama tidak menyentuh badge/survei/Zoom; respons "seen" lama tidak menimpa badge; `finally` lama tidak melepas guard sesi baru. Mutasi non-GET tetap mengembalikan hasil sebenarnya.
- **Klik "Keluar"**: polling berhenti seketika. Bila navigasi logout gagal (offline), polling **tetap berhenti** (tidak dihidupkan lagi); muat ulang halaman memulai sesi baru.
- **Login ulang**: di aplikasi nyata selalu lewat muat ulang halaman (OAuth). Tes juga mensimulasikan login ulang di halaman yang sama (lebih berat dari kenyataan).
- Penyimpanan auth, cookie, durasi sesi (12 jam), dan aturan otorisasi **tidak berubah** (kode server identik dengan T4, diuji).

### Sebelum → sesudah (mock, handler worker sungguhan, fake clock; **bukan angka production**)

| Skenario                                | Sebelum (T4 = perilaku v30)                                             | Sesudah (T5)                                                            |
| --------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Normal 60 menit (1 tab terlihat)        | 94 request (61 ping, 31 notif), 495 baca / 1 tulis KV, maks 1 ping      | **identik**                                                             |
| Tab kedaluwarsa 60 menit                | 60 request, 30× 401, 30× landing request, 30 render landing, 90 baca KV | **2 request, 1× 401, 1 landing, 3 baca KV, 0 timer aktif**              |
| 4× 401 bersamaan                        | 4 render landing, 4 landing request, 4 toast                            | **1 / 1 / 1**                                                           |
| Klik "Keluar", navigasi gagal, 35 menit | 2 timer tetap jalan, 54 request                                         | **0 timer, 0 request**                                                  |
| 5 siklus login/berakhir + login         | 14× 401                                                                 | **5× 401** (1 per sesi), 1 listener `visibilitychange`, 1 listener klik |
| Ping lambat 5 menit + fokus tab         | 6 ping tambahan, maks 6 bersamaan                                       | **0 tambahan, maks 1**                                                  |
| 401 basi sesi A tiba saat sesi B        | sesi B **dikeluarkan**                                                  | sesi B tetap, timer jalan                                               |
| Presence KV (`mc19_online`)             | 0                                                                       | 0                                                                       |
| Request eksternal (selain mock Notion)  | 0                                                                       | 0                                                                       |

### Hasil tes (dijalankan, offline, mock)

- `test-t5.mjs`: **83 lulus, 0 gagal**, 3 dilewati (manual). Mencakup ke-42 skenario wajib (nomor tercantum di label cek).
- `test.mjs` 170/0 (9 SKIPPED ditunda), `test-t3.mjs` 111/0, `test-t4.mjs` 77/0, `baseline.mjs` 17/17, draf terisolasi 37/37 ×2, `f19-measure` OK.
- Build: deterministik, sha256 `52c357dc010a282961343ea0d7a9c609ef1f689880218661a581517c1555feb9`, 1.360.438 byte, `node --check` exit 0, sisa temp kosong.
- Blob `Jn`/`zn`/`Hn` identik dengan v30; `Ui()` tidak berubah (F19/T2b tidak ikut); patch tak disetujui (Cache API presence, `mc31AssetV`, `mc31GTok`, `mc31Watch`, `mc31OnlineRead`) tidak ada.

### Tes manual wajib (browser, belum dijalankan)

1. Login (OAuth) → Beranda → DevTools Network: ping tiap 60 dtk, notif tiap 120 dtk, tanpa duplikat.
2. Klik "Keluar" → kembali ke landing; tidak ada request `/api/*` terautentikasi setelahnya.
3. Login lagi → polling mulai normal (1 ping/menit).
4. Hapus cookie sesi (DevTools → Application) saat tab terbuka → aksi berikutnya: landing tampil 1× dan request berhenti; biarkan 10 menit, tidak ada request baru.
5. Buka 2 tab, logout di tab 1 → tab 2: 401 berikutnya menampilkan landing 1× dan polling berhenti.
6. Halaman Hari H dan forum: polling 20/45 dtk tetap; berhenti setelah sesi berakhir.
7. Ponsel: tab di latar belakang lalu dibuka lagi; banner Zoom dan survei pekanan tetap muncul saat sesi aktif.
8. Login dengan akun yang tidak terdaftar → pesan error login tetap seperti sekarang.
9. `app.js` lama di cache (≤5 menit setelah deploy): perilaku lama sampai muat ulang, tidak ada kerusakan data.

### Keterbatasan T5

- **Ping yang menggantung selamanya** (tanpa jawaban dan tanpa error) menahan guard `busy` sampai browser menggagalkan request. Ping berikutnya dilewati selama itu. Tidak ada timeout global (ditunda). Usulan terpisah: lepas guard yang lebih tua dari N detik.
- Error integrasi yang diteruskan server sebagai status 401 (`W:13163`) tetap mengakhiri sesi, sama seperti v30.
- Logout yang gagal tidak menghidupkan polling lagi; pengguna perlu memuat ulang halaman.
- Timer dari renderer besar (Hari H, forum, countdown live) tidak dijalankan utuh di sandbox; handle-nya dihentikan `mc31Stop` (diuji) dan kodenya tidak berubah.
- Request frontend tetap tanpa timeout (utang teknis lama, ditunda).

### Rollback

- Lokal: lewati `patchClientT5` di `patchClient()` → kembali ke build T4 `f7e229cb…`.
- Production (bila nanti dirilis): Cloudflare → Deployments → `c70a08b2`, atau tempel ulang `worker-v2-MCFITUR-30.js`. T5 tidak menambah kunci KV, format data, atau konfigurasi.

## Fase 1 — MCFITUR-31 / T2b F19 Critical KV Cache Safety, C+R (diimplementasikan & teruji lokal, 6 Des 2026) — status **PARTIAL**

Lingkup: **hanya T2b** (wrapper `Ui()` di server). Frontend tidak diubah. Tanpa deploy, commit, akses KV/Notion production, atau konfigurasi baru. T6 dan seterusnya, F3, F5–F8, F16–F18, timeout global, dan idempotensi server **tidak** dikerjakan.

### Verifikasi workspace (sebelum T2b)

- HEAD `738e214` "[REFACTOR] refactor worker optimization phase 5" (commit oleh pengguna; berisi `CLAUDE.md`, `alat-uji/mcfitur31/`, dan 3 docs). Working tree bersih; `work/` di-ignore. `docs/notes1.md` sengaja dihapus pemilik dan tidak dibuat ulang.
- `worker-v2-MCFITUR-30.js` sha256 `40b42e2b…4dc7` (sama sebelum dan sesudah semua tes).
- Build T5 `52c357dc…` deterministik, `node --check` OK. Semua suite lulus sebelum perubahan: baseline 17/17, `test` 170/0, `test-t3` 111/0, `test-t4` 77/0, `test-t5` 83/0, draf 37/37 ×2. `f19-measure` mereproduksi F19.

### File diubah / baru (T2b)

| File                                     | Perubahan                                                                                                            |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `alat-uji/mcfitur31/build.js`            | `patchServerT2b` (3 `replaceOnce`), stage `T2b`, opsi `{ noT2b: true }` (= build T5 persis), export `patchServerT2b` |
| `alat-uji/mcfitur31/test-t2b.mjs` (baru) | 76 cek: 31 skenario, pengukuran sumber daya, review §8                                                               |
| `alat-uji/mcfitur31/f19-measure.mjs`     | membangun baseline dengan `{ noT2b: true }` supaya investigasi tetap membandingkan varian di atas T5                 |
| `test.mjs`, `test-t4.mjs`, `test-t5.mjs` | hanya label/cek stage `T5` → `T2b` (dan `test.mjs` mewajibkan baris bypass delete). Tidak ada asersi yang dilemahkan |

### `Ui()` sebelum → sesudah (diff build T5 → T2b: tepat 3 baris ditambah, 0 dihapus, plus komentar header)

```js
// get, setelah `if (t && t !== "text") return a.get(e, i);`
if (mc31IsStrictKey(e)) return (Ht.miss++, a.get(e));
// put, setelah `if (typeof i != "string") return a.put(e, i, t);`
if (mc31IsStrictKey(e)) return void (await a.put(e, i, t), Ht.write++);
// delete, baris pertama
if (mc31IsStrictKey(e)) return void (await a.delete(e));
```

- Pencocokan: `mc31IsStrictKey` milik T1. Prefiks `proj: projinv: pjreg: daftar: accreq: aksesreq: vrep:` dengan sufiks tidak kosong; kunci persis `projidx projtrash daftaridx accreqidx aksesreqidx vrepidx`. Diuji dengan 13 kunci strict dan 29 kunci mirip non-strict (`proj_tpl`, `proj:`, `projidx2`, `pjread:…`, `PROJ:abc`, `daftar_ip:…`, dll.).
- Kunci strict tidak membaca, mengisi, atau menghapus `Ea`. Error KV diteruskan; cache tidak pernah diperbarui seolah operasi gagal itu berhasil.
- Delete strict satu-satunya (`projinv:<lama>` di `mc31InvDrop`) tetap mengikuti kontrak T2 (gagal → dicatat, reset tetap sukses karena `proj.invite.token` yang berwenang). Tidak ada delete strict yang diam-diam sukses: delete benar-benar dikirim ke KV.

### F19 sebelum → sesudah (mock, handler sungguhan, dua isolate = dua instance modul)

| Skenario                                                    | T5                                                       | T2b                         |
| ----------------------------------------------------------- | -------------------------------------------------------- | --------------------------- |
| 1. B lihat proyek aktif, A hapus, B pulihkan 5 dtk kemudian | 200 `ok:true`, proyek **tetap di Sampah** (sukses palsu) | dipulihkan, konsisten       |
| 2. sama, hanya `projidx`/`projtrash` basi                   | sukses palsu, proyek **tidak terlihat di mana pun**      | benar                       |
| 3. B lihat di Sampah, A pulihkan, B hapus                   | sukses palsu, proyek terhapus tapi masih di daftar       | benar                       |
| Pulihkan 40 dtk kemudian                                    | benar                                                    | benar                       |
| `projidx` basi: A buat proyek, B hapus proyek lain ≤30 dtk  | proyek baru hilang dari `projidx`                        | proyek baru tetap terdaftar |
| Ui langsung: tulis strict sama dengan cache basi            | dilewati (KV tetap nilai isolate lain)                   | ditulis                     |
| Ui langsung: delete strict saat cache bilang "tidak ada"    | dilewati                                                 | dihapus                     |
| Ui langsung: baca strict gagal                              | ditutupi cache 30 dtk                                    | error diteruskan            |

### Hasil tes (dijalankan, offline, mock)

- `test-t2b` **76/0** (3 SKIP terdokumentasi), `test` 170/0, `test-t3` 111/0, `test-t4` 77/0, `test-t5` 83/0, baseline 17/17, draf 37/37 ×2, `f19-measure` (D gagal / C+R benar, sama seperti sebelumnya).
- Build T2b sha256 `b68a05af74ca5d1605824160f1f614a11e59db0d4315d228d266e94f560eae8c` (1.360.838 byte), deterministik (2 build identik), `node --check` OK, tanpa artefak di repo.
- `Fn`/`Jn`/`zn`/`Hn` byte-identik dengan T5.
- Cakupan 31 skenario: 1–8, 14–25, 27, 29–31 diuji langsung di `test-t2b`; 26 (frontend T3) dan 28 (siklus hidup T5) diuji ulang oleh `test-t3`/`test-t5` (app.js identik).
- Kontrak tidak berubah (respons identik byte demi byte dengan T5): 503 strict T1 (gabung), `partial:true` T2 (buat proyek, pendaftaran publik, laporan relawan, permintaan akun, permintaan akses, hapus proyek), reset undangan (4 kasus), F15 `/api/me` (200 saat `seen:` gagal), T4 (0 operasi `mc19_online`).
- Hapus/pulihkan berulang di satu isolate hangat (8 langkah): semua konsisten, entri indeks/Sampah tunggal.

### Pengukuran sumber daya (mock, beban identik, satu isolate hangat per versi; **bukan angka production**)

| Beban                                                                                                 | Request Worker | Baca KV                            | Tulis KV              | Hapus | Strict b/t/h                  | Non-strict b/t/h       |
| ----------------------------------------------------------------------------------------------------- | -------------- | ---------------------------------- | --------------------- | ----- | ----------------------------- | ---------------------- |
| Normal 28 orang × 60 mnt (ping 60 dtk, buka proyek tiap 10 mnt, Koordinator daftar proyek tiap 5 mnt) | 1.860 → 1.860  | 3.792 → 3.960 (**+4,4%**)          | 0 → 0                 | 0 → 0 | 60/0/0 → 228/0/0              | 3.732/0/0 → sama       |
| Onboarding 28 gabung lewat link (jeda 20 dtk)                                                         | 89 → 89        | 80 → 208 (+160%, **+128 absolut**) | 56 → 56 (0%)          | 0     | 35/28/0 → 165/28/0            | 45/28/0 → 43/28/0      |
| Operasi proyek (3 buat, 5 hapus/pulihkan, 2 reset undangan, 5× pendaftaran/akun/akses/laporan)        | 40 → 40        | 108 → 185 (+71%)                   | 102 → 104 (**+2,0%**) | 2 → 2 | 56/67/2 → 133/69/2            | 52/35/0 → sama         |
| Tulis identik berulang (3× pulihkan, 3× hapus, 5× gabung ulang)                                       | 11 → 11        | 7 → 30                             | 6 → 15 (+9 absolut)   | 0     | 5/5/0 → 28/14/0               | 2/1/0 → sama           |
| Ping 40 orang × 60 mnt                                                                                | 2.400 → 2.400  | 4.980 → 4.980 (0%)                 | 0 → 0                 | 0     | 0                             | sama                   |
| Operasi proyek dengan semua tulis strict gagal (kuota habis)                                          | 40 → 40        | 69 → 108                           | 0 → 0                 | 0     | percobaan tulis gagal 27 → 30 | sama; 0 tulis `errors` |

- Request Notion/eksternal identik; 0 request ke host lain. Status HTTP identik di semua beban sehat.
- **Evaluasi ulang angka lama (+2,8% baca / +0,7% tulis):** angka itu dari beban `f19-measure` (dominan ping, tanpa bypass delete). Hasil baru konsisten: kenaikan baca bergantung pada porsi baca kunci strict (+0% s.d. +4,4% pada beban sehari-hari, lebih tinggi pada beban yang hanya operasi proyek). Tulis naik hanya saat nilai yang ditulis identik dengan cache (klik ulang pulihkan/hapus, gabung ulang anggota yang sudah ada).
- **Proyeksi kuota (ESTIMASI):** onboarding 28 orang menambah ±130 baca (kuota 100.000/hari) dan 0 tulis. Tulis tambahan hanya dari aksi identik berulang (±1 tulis per klik ulang). Tidak material terhadap batas 1.000 tulis/hari.
- **Batas 1 tulis/dtk/kunci:** maksimum tulis per kunci per detik tidak berubah di semua beban (T5 = T2b). Per 60 dtk naik hanya pada beban klik berulang (`proj:*` 2 → 6), yang tetap ≤1/dtk. Risiko 429 sama seperti T5: bila dua orang menulis kunci yang sama di detik yang sama (mis. `projidx`), tulis bisa ditolak dan kini dilaporkan jujur (503/partial), tidak lagi tersembunyi oleh skip.
- Tidak ada regresi material pada request Worker, tulis KV, atau eksternal.

### Risiko baru 8b (terverifikasi di tes, **belum diperbaiki — perlu persetujuan**)

- `M()` (`W:6270`) menangkap error baca KV dan mengembalikan nilai default (`[]`/`null`).
- 9 situs baca-ubah-tulis indeks strict memakai pola ini: `accreqidx` (`W:3666`), `projidx` buat proyek (`W:5659`), `vrepidx` (`W:8826`), `daftaridx` (`W:9428`), hapus/pulihkan `projidx`/`projtrash` (`W:11897–11913`), `aksesreqidx` (`W:12212`).
- Bila baca indeks gagal, handler menulis indeks yang hanya berisi entri baru dan membalas `ok:true`. Data `proj:*` dll. tidak hilang, tetapi entri lama hilang dari daftar.
- Terukur: isolate dingin → sama di T5 dan T2b (bug lama). Isolate hangat (baca <30 dtk sebelumnya) → T5 tertutup cache (indeks utuh), **T2b menimpa indeks**. Jadi T2b memperbesar paparan pada kondisi kegagalan baca KV (jarang, tetapi mungkin saat gangguan/limit).
- Usulan perbaikan minimal (terpisah): di `M()`, bila `mc31IsStrictKey(key)` dan baca gagal → lempar error `kvFail` status 503 (kontrak T1 yang sama); kunci non-strict tetap default. Perlu audit 46 pemanggil `M()` kunci strict (termasuk jalur baca/daftar dan cron `W:4869`) agar daftar baca-saja tidak berubah menjadi error tanpa keputusan.
- Karena itu status T2b = **PARTIAL**: F19 selesai, tetapi 8b harus diputuskan (perbaiki, atau terima dan dokumentasikan) sebelum rilis.

### Keterbatasan konsistensi (tetap ada, sengaja tidak ditangani)

- KV _eventually consistent_ (bisa ±60 dtk antar lokasi). Mock KV konsisten kuat, jadi hasil dua isolate adalah batas atas.
- Baca-ubah-tulis tidak atomik; _last-write-wins_ tetap. Dua gabung bersamaan: keduanya `ok`, satu anggota hilang **di T5 dan T2b** (terbukti di tes).
- Tidak ada transaksi, lock, idempotensi, delay, retry, atau verifikasi baca-setelah-tulis. Mitigasi F3 = operasional (T6).

### Review read-only T5 (§8), tanpa perubahan T5

- **A. Respons sesi A di sesi B:** tidak bisa terjadi dalam praktik. `fd()` dipanggil sekali saat boot (IIFE), semua login lewat `<a href="/auth/login">` (navigasi penuh), dan logout = navigasi `/auth/logout`. Sesi baru selalu halaman baru, sehingga state JS sesi A tidak ada. Catatan tes: secara statis ditemukan 2 pola `fd()` (deklarasi + boot) dan 5 link login. Respons mutasi non-GET yang basi diteruskan ke pemanggilnya sendiri (desain T5, hasil jujur) dan hanya memengaruhi halaman sesi yang sama.
- **B. Callback tertunda setelah sesi berakhir:**
  - _Request tetap terkirim, respons diabaikan:_ retry GET `ft` (700 ms setelah error jaringan / 900 ms pada 5xx/429), maksimal 1 request, dibuang sebagai "Sesi berakhir" (terbukti runtime); debounce pencarian (maks 1 request → 401 → diabaikan); loop scanner QR Hari H (`mcXScan`, `setTimeout 350`) yang hanya mengirim `mark()` (POST) bila QR terdeteksi saat kotak scanner masih terbuka.
  - _Dicegah:_ `mc23Push`, `mc23WhatsNew`, `mc23Crumbs`, `mc19After`, `F()` (cek `$.me`), serta ping/notif/Hari H/forum (`mc31Halt`).
  - Setelah klik "Keluar", `mc31Stop` tidak meng-null-kan `$.me`; callback ber-guard `$.me` masih bisa berjalan sampai halaman berpindah (hanya relevan bila navigasi logout gagal).
  - Penilaian: **bukan blocker keamanan** (request membawa cookie kedaluwarsa → 401, tidak ada data terbuka). Usulan perbaikan minimal (persetujuan terpisah): guard `mc31Halt`/`$.me` di debounce pencarian dan `mark()` scanner. Guard ping tetap dilepas hanya oleh pemiliknya di `finally`; tidak ada timeout global.

### Tes manual wajib (tambahan, browser, belum dijalankan)

- Dua browser/perangkat sebagai Koordinator: A hapus proyek, B (sudah membuka daftar) pulihkan dalam 10 dtk → proyek kembali aktif. Ulangi kebalikannya.
- Reset link undangan, lalu buka link lama (ditolak) dan link baru (berlaku).
- Klik "Pulihkan" dua kali cepat → tetap satu entri di daftar.

### Rollback

- Lokal: `B.build(src, out, { noT2b: true })` menghasilkan build T5 `52c357dc…` persis.
- Production (bila nanti dirilis): Cloudflare → Deployments → `c70a08b2`, atau tempel ulang `worker-v2-MCFITUR-30.js`. T2b tidak menambah kunci KV, format data, atau konfigurasi.

## Fase 1 — MCFITUR-31 / T2c Critical KV Read Safety, blocker 8b (diimplementasikan & teruji lokal, 6 Des 2026)

Lingkup disetujui: **hanya T2c**. T2b tetap ada. Frontend, T5, F16/F17/F18, dan penyimpanan proyek tidak diubah. Tidak ada deploy, commit, atau akses production.

### Verifikasi workspace (sebelum T2c)

- Sebelum implementasi, semua suite lulus pada build T2b: baseline 17/17, `test` 170/0, `test-t3` 111/0, `test-t4` 77/0, `test-t5` 83/0, `test-t2b` 76/0.
- sha256 `worker-v2-MCFITUR-30.js` = `40b42e2b…` (tidak berubah).
- Build T5 `52c357dc…` dan T2b `b68a05af…` deterministik.
- `docs/last_progress.md` tidak disentuh; `docs/notes1.md` tidak dibuat ulang.

### File diubah / baru (T2c)

- `alat-uji/mcfitur31/build.js`:
  - `patchServerT2c` (server saja), konstanta `READ_FAIL_MSG` dan `READ_BAD_MSG`, `STAGE = "T2c"`;
  - opsi build `{ noT2c: true }` menghasilkan T2b persis.
- `alat-uji/mcfitur31/test-t2c.mjs` (baru, 111 cek).
- Pemeriksaan stage di `test.mjs`, `test-t4.mjs` dan `test-t5.mjs` disesuaikan. `test-t2b.mjs` kini memakai build diagnostik `{ noT2c: true }`, dan asersinya tidak diubah.
- Diff build T2b → T2c: 71 baris ditambah, 29 dihapus. Yang dihapus tepat 29 baris call-site yang diaudit (diverifikasi oleh tes). `M()` sendiri tidak berubah. Ada tepat 1 `MC_KV.get` baru (di dalam `mc31MS`), tanpa `setTimeout` atau retry baru.

### Audit call-site (build T2b; 56 ekspresi baca kunci strict berkunci literal lewat `M()`, plus 2 helper berkunci dinamis `mc19Item`/`mcXRegs`; di T2c 21 dipindah ke `mc31MS`, 35 tetap `M()`)

Estimasi awal 46 terlalu rendah: hitungan lama tidak memasukkan baca di dalam `Promise.all`/`map`, ekspresi bersyarat, dan helper `mc19Item`/`mcXRegs`.

| Kelas                           | Call-site (fungsi / rute)                                                                                          | Kunci                              | Bila gagal baca di T5/T2b                                      | Sesudah T2c                                                                     |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **B** RMW indeks                | buat `accreq` (`POST /api/akun`)                                                                                   | `accreqidx`                        | `[]` → indeks ditimpa `[id]`, `ok:true`                        | `mc31MS`, dibaca **sebelum** tulis rekaman → 503, tidak ada tulis               |
| B                               | buat proyek (`POST /api/projects`)                                                                                 | `projidx`                          | idem                                                           | idem                                                                            |
| B                               | laporan relawan (`POST /api/vol/report`)                                                                           | `vrepidx`                          | idem                                                           | idem                                                                            |
| B                               | pendaftaran publik (`POST /api/public/daftar`)                                                                     | `daftaridx` (cek duplikat + tulis) | idem                                                           | idem                                                                            |
| B                               | permintaan akses (`POST /api/aksesreq`)                                                                            | `aksesreqidx`                      | idem                                                           | idem                                                                            |
| B                               | hapus proyek (`/api/proyek36/web/:id/delete`)                                                                      | `projtrash`, `projidx`             | trash/indeks ditimpa                                           | keduanya dibaca sebelum tulis pertama → 503                                     |
| B                               | pulihkan proyek (`…/restore`)                                                                                      | `projidx`, `projtrash`             | indeks ditimpa; trash dibersihkan dari `[]`                    | keduanya dibaca di awal → 503 (dulu: lanjut dengan peringatan)                  |
| B                               | daftar peserta acara: panel, presensi, API acara publik (`mcXRegs`)                                                | `pjreg:<pid>`                      | `[]` → semua pendaftar ditimpa 1 orang                         | `mcXRegs(…, strict)` → 503                                                      |
| B                               | keputusan `accreq`/`daftar`/`aksesreq` (`/decide`, batal)                                                          | `accreq:`, `daftar:`, `aksesreq:`  | "tidak ditemukan" (keliru)                                     | 503                                                                             |
| B                               | gabung lewat undangan GET/POST                                                                                     | `projinv:`, `proj:`                | 400 "link tidak aktif" (keliru)                                | 503                                                                             |
| B                               | flag relawan proyek, tanggapan `vrep`, rute web proyek (`zs`)                                                      | `proj:`, `vrep:`                   | "tidak ditemukan"                                              | 503                                                                             |
| B                               | konfirmasi `mc19` (`mc19Item`)                                                                                     | `daftar:`/`aksesreq:`              | "tidak ditemukan"                                              | 503                                                                             |
| **C** multi-kunci setelah tulis | persetujuan pendaftaran → gabung proyek (`mc23JoinProj`)                                                           | `proj:`                            | relawan diam-diam tidak ditambahkan, tanpa peringatan          | keputusan tetap tersimpan; `warnings` + `joinFailed` (kontrak T1)               |
| **E** publik + tulis            | catatan publik `/s/<token>` (`Ys`)                                                                                 | `proj:`                            | catatan hilang, tetapi redirect `?ok=1` + pemilik dinotifikasi | halaman T3 "Catatan belum tersimpan" (HTML 503), tanpa notifikasi               |
| **A** baca-saja                 | daftar/pencarian proyek, daftar `accreq`/`daftar`/`aksesreq`/`vrep`, daftar trash, `mcPjFind` fallback, `Eo`, `Hs` | indeks + rekaman                   | daftar kosong/sebagian                                         | **tidak diubah** (`M()`): tidak merusak data; 503 akan memblokir seluruh daftar |
| **E** publik baca-saja          | `/gabung` (HTML), `/acara` (HTML), `/berkas`, `/status-daftar`, baca `proj`/`acara` di `mcAcaraApi`                | `proj:`, `projinv:`, `pjreg:`      | halaman "tidak ditemukan"                                      | **tidak diubah**                                                                |
| **D** terjadwal                 | `mcPjDaily` (cron harian)                                                                                          | `projidx`, `proj:`                 | dilewati                                                       | **tidak diubah** (baca-saja, per item)                                          |
| lain                            | `mcPjRapatSave` (`\|\| p` ke rekaman yang sudah dibaca), penanda `dilihat` `accreq` (soft T1)                      | `proj:`, `accreq:`                 | aman                                                           | **tidak diubah**                                                                |

`mcPjGet` (`proj:` di API proyek utama) sudah memakai `MC_KV.get` langsung dengan retry dan 503 sejak MCFITUR-30. Fungsi ini tidak diubah.

### Perilaku sesudah T2c (hanya call-site di atas yang memakai `mc31MS`)

| Keadaan kunci strict                        | Hasil                                                                                                  |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| data valid                                  | nilai tersimpan (sama seperti sebelumnya)                                                              |
| benar-benar tidak ada (`null`)              | default pemanggil: inisialisasi indeks pertama tetap jalan; "tidak ditemukan" tetap sama di T5/T2b/T2c |
| `get` KV gagal                              | 503 `{error: READ_FAIL_MSG}`, tidak ada yang ditulis                                                   |
| JSON rusak / string kosong / struktur salah | 503 `{error: READ_BAD_MSG}`, nilai lama tidak disentuh, **tanpa perbaikan otomatis**                   |

- Bentuk respons tetap 503 `{error}` non-partial. T3 sudah menampilkannya sebagai "gagal total" dan mengaktifkan ulang tombol, jadi frontend tidak perlu diubah.
- `partial:true` T2 tetap hanya untuk kegagalan **tulis** indeks setelah rekaman tersimpan.
- Log hanya mencatat prefix kunci + `read:get|json|shape`, tanpa email, ID rekaman, atau isi. Tidak ada tulis `errors` (handler global melewati `Va()` untuk `kvFail`). Teks log masih "strict write failed" (kosmetik).

### Bukti indeks (mock, isolate dingin, `get` indeks digagalkan; handler sungguhan)

| Situs                                                  | T5                                 | T2b              | T2c                       |
| ------------------------------------------------------ | ---------------------------------- | ---------------- | ------------------------- |
| accreq / proyek / vrep / pendaftaran publik / aksesreq | 200 `ok:true`, 3 entri lama hilang | idem             | 503, indeks utuh, 0 tulis |
| hapus proyek (`projtrash` / `projidx`)                 | 200, 2 / 3 entri hilang            | idem             | 503, utuh, 0 tulis        |
| pulihkan proyek (`projidx` / `projtrash`)              | 200, 2 / 3 entri hilang            | idem             | 503, utuh, 0 tulis        |
| daftar peserta acara (pendaftaran publik)              | 200, 3 pendaftar → 1               | idem             | 503, 3 pendaftar utuh     |
| isolate hangat (`projidx`)                             | tertutup cache                     | indeks → 1 entri | 503, utuh                 |

Di T2c, setiap situs menunjukkan: 0 notifikasi, 0 delete kompensasi, 0 tulis `errors`, dan jumlah baca gagal ≤ T2b (tanpa retry).

### Hasil tes (dijalankan, offline, mock)

- `test-t2c.mjs` **111 lulus / 0 gagal / 3 dilewati** (dilewati: gagal KV sungguhan, konsistensi antar-lokasi, runtime T3/T5 yang dicakup suite lain). Semua 45 skenario tercakup, termasuk regresi QR scanner §10:
  - `mark()` tertunda dengan cookie kedaluwarsa atau tanpa cookie → 401, presensi tidak berubah;
  - non-anggota → 403;
  - Koordinator → 200.
  - Tidak ditemukan bypass otorisasi.
- Pada build T2c: baseline 17/17, `test` 170/0, `test-t3` 111/0, `test-t4` 77/0, `test-t5` 83/0, `test-t2b` 76/0 (build T2b diagnostik), `runall` 37/0 (2 putaran), `f19-measure` (v30 tidak berubah).
- Build T2c `e3ca1bba…` deterministik dan lolos `node --check`. `Fn`/`Jn`/`zn`/`Hn` identik byte dengan T5. sha256 v30 tetap `40b42e2b…`.

### Pengukuran sumber daya (mock, beban identik, satu isolate hangat per versi; **bukan angka production**)

| Beban                                    | Worker req | Baca KV T5 / T2b / T2c | Tulis KV T5 / T2b / T2c | Catatan                                                                                                                                   |
| ---------------------------------------- | ---------- | ---------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| normal 28 pengguna, 60 mnt               | 1.860      | 3.828 / 3.996 / 3.996  | 0 / 0 / 0               | T2c = T2b                                                                                                                                 |
| onboarding 28                            | 89         | 95 / 223 / 223         | 56 / 56 / 56            | T2c = T2b                                                                                                                                 |
| operasi proyek                           | 20         | 27 / 109 / 109         | 22 / 24 / 24            | T2c = T2b                                                                                                                                 |
| form (pendaftaran, akun, akses, laporan) | 20         | 100 / 110 / 110        | 80 / 80 / 80            | T2c = T2b                                                                                                                                 |
| baca indeks gagal                        | 40         | 94 / 120 / 75          | 101 / 105 / **4**       | entri indeks hilang: 9 / 9 / **0**; notif 25 / 25 / **0**                                                                                 |
| tulis indeks gagal (partial)             | 40         | 71 / 141 / 143         | 52 / 58 / 58            | jawaban `partial:true` dan tulis identik dengan T2b; +2 baca (indeks dibaca di awal pada hapus/pulihkan yang lalu gagal di tulis pertama) |

- Pada jalur sukses, T2c sama persis dengan T2b: request, baca, tulis, delete, Notion, eksternal, log, dan status HTTP.
- Kenaikan baca T5 → T2b berasal dari T2b (C+R), bukan dari T2c. Ini sudah tercatat di bagian T2b.

### Keterbatasan (tetap ada)

- Daftar baca-saja, halaman publik HTML, dan cron masih menampilkan kosong atau "tidak ditemukan" saat baca KV gagal. Tidak ada data yang rusak.
- KV tetap eventually consistent dengan _last-write-wins_. Dua mutasi indeks bersamaan dari lokasi berbeda masih bisa saling menimpa (F3, ditangani operasional di T6).
- Pulihkan proyek kini menolak (503) bila trash tidak bisa dibaca. Ini perubahan perilaku yang disengaja (sebelumnya lanjut dengan peringatan).
- Data yang benar-benar rusak di KV memblokir operasi tulis terkait sampai diperbaiki manual oleh developer. Tidak ada perbaikan otomatis.

### Tes manual wajib (tambahan, belum dijalankan)

- QR scanner Hari H:
  1. buka scanner;
  2. biarkan sesi kedaluwarsa atau logout di tab lain;
  3. tunjukkan QR → ditolak dan presensi tidak tercatat;
  4. login ulang → scanner berjalan lagi.
- Buat proyek, permintaan akun, permintaan akses, laporan relawan, dan pendaftaran publik di deployment sehat → semuanya sukses seperti sebelumnya.
- Pendaftaran acara publik dan presensi mandiri → pendaftar tetap ada, jumlahnya benar.

### Rollback

- Lokal: `{ noT2c: true }` menghasilkan T2b `b68a05af…` (diagnostik, diblokir untuk rilis); `{ noT2b: true }` menghasilkan T5 `52c357dc…`.
- Production (bila nanti dirilis): Cloudflare → Deployments → `c70a08b2`, atau tempel ulang `worker-v2-MCFITUR-30.js`. T2c tidak menambah kunci KV, format data, atau konfigurasi.

### Keputusan review T2c (6 Des 2026)

- T2c diterima **PASS** untuk implementasi dan pengujian lokal. 8b dianggap selesai untuk jalur mutasi kritis yang diaudit, berdasarkan bukti offline.
- T2b diterima lokal **hanya bersama T2c**. Build T2b-saja (`{ noT2c: true }`) tetap diblokir untuk rilis.
- Build gabungan T1–T5 + F15 + T2b + T2c (`e3ca1bba…`) masih artefak antara dan belum disetujui untuk production.

## Fase 1 — MCFITUR-31 / T6 Runbook operasional onboarding (dokumentasi saja, 6 Des 2026)

- **Verifikasi workspace:**
  - repo `notion-setup`, branch `refactor/worker-optimization`, HEAD `738e214`;
  - sha256 v30 `40b42e2b…` tidak berubah; build T2c `e3ca1bba…` deterministik; T2b `b68a05af…` dan T5 `52c357dc…` bisa dibuat ulang;
  - `docs/last_progress.md` sudah tidak ada di disk (dihapus di luar sesi ini, tidak dibuat ulang); `docs/notes1.md` tidak ada.
- **Berkas:** `docs/ONBOARDING_RUNBOOK.md` (baru). Dokumen ini diperbarui. Tidak ada perubahan kode aplikasi, `build.js`, patch, atau harness.
- **Isi runbook:**
  - aturan emas dan keterbatasan teknis;
  - fitur yang benar-benar ada (diverifikasi di kode);
  - checklist sebelum onboarding (offline vs butuh persetujuan production);
  - alur utama (siapkan sebelum sesi) dan alur alternatif (terkendali, berkelompok);
  - templat roster 28 baris kosong;
  - tabel respons A–H;
  - prosedur rekonsiliasi;
  - kondisi berhenti dan eskalasi (Koordinator → Operator teknis → Project Leader);
  - panduan pemantauan Cloudflare;
  - panduan insiden;
  - pembatasan sementara;
  - kesiapan rilis dan rollback.
- **Temuan operasional (dari kode, tidak diubah):**
  - persetujuan pendaftaran tidak membuat akun login;
  - batas pendaftaran publik 5 per IP per hari, sehingga relawan tidak boleh mendaftar bersama dari satu Wi-Fi;
  - forum dan tugas proyek ada di catatan proyek yang sama dengan daftar anggota;
  - penambahan anggota melewati akun yang belum ter-cache tanpa pesan;
  - "Anggota manual" tanpa cek duplikat.
- **F3 tetap belum diperbaiki secara arsitektur.** T6 hanya mitigasi operasional dan tidak mengubah perilaku aplikasi.

## Fase 1 — MCFITUR-31 / T7A Regresi final, review sumber, persiapan RC lokal (6 Des 2026) — status **PASS** (RC siap uji manual, belum siap produksi)

- **Workspace:**
  - repo `notion-setup`, branch `refactor/worker-optimization`, HEAD `738e2148`;
  - file termodifikasi: `build.js`, `f19-measure.mjs`, `test.mjs`, `test-t4.mjs`, `test-t5.mjs`, `IMPLEMENTATION_PLAN.md`, `PROGRESS.md`, `REFACTORING_AUDIT.md`;
  - file untracked: `test-t2b.mjs`, `test-t2c.mjs`, `ONBOARDING_RUNBOOK.md`;
  - v30 `40b42e2b…` tidak berubah. Tidak ada stage atau commit.
- **Artefak:** `worker-v2-MCFITUR-31.js`, sha256 `e3ca1bba144d378f5ca4257fc2fac9eff3ee9202c934c526d7b4eed77e1be67a`, 1.362.955 byte, 16.791 baris.
  - 3× build identik; sama persis dengan checksum T2c yang diterima.
  - `node --check` OK; `app.js` ter-parse (`vm.Script`).
  - Ekspor sama dengan v30. Ditulis dengan `COPYFILE_EXCL` (tidak menimpa).
- **Temuan header (bukan blocker, perlu keputusan):** baris 1 berbunyi _"MCFITUR-31 T2c intermediate build — NOT a release candidate"_.
  - Mengubahnya akan mengubah checksum, jadi tidak diubah.
  - Usulan T7B: ganti teks label di `build.js` menjadi "MCFITUR-31 release candidate", build ulang, catat checksum baru, lalu jalankan ulang semua suite.
- **Regresi sebelum RC (gerbang rilis):** semua suite dijalankan pada build yang sama, `cwd` = repo.

  | Suite           | Hasil                    |
  | --------------- | ------------------------ |
  | baseline        | 17/17                    |
  | test            | 170/0/9                  |
  | t3              | 111/0/3                  |
  | t4              | 77/0/2                   |
  | t5              | 83/0/3                   |
  | t2b             | 76/0/3                   |
  | t2c             | 111/0/3 (+3 item MANUAL) |
  | f19-measure     | OK                       |
  | draf terisolasi | 37/0 ×2, deterministik   |
  - Total **645 lulus / 0 gagal / 23 dilewati**. Tidak ada assertion yang dilemahkan.
  - Stderr hanya berisi `audit NOTION_TOKEN belum diisi` dari mock baseline (diharapkan).
  - Alasan cek yang dilewati: lingkup ditunda (F1 Cache API, F5, F6, F7, F8, F16, F18), atau butuh browser, produksi, maupun konsistensi KV antarlokasi.

- **Regresi sesudah RC (bukti isolasi):** checksum RC `e3ca1bba` dan v30 `40b42e2b` sama sebelum dan sesudah setiap suite.
  - Setiap suite kini punya **tepat 1 kegagalan yang disengaja**: guard "tidak ada `worker-v2-MCFITUR-31.js` di repo", yang dibuat saat file RC belum boleh ada.
  - Hitungan: baseline 16/17; test 169/1; t3 110/1; t4 76/1; t5 82/1; t2b 75/1; t2c 110/1; `run-draft` 37/0 tetapi guard repo false.
  - Guard tidak diubah. Usulan T7B: ganti menjadi "artefak RC tidak diubah oleh tes (sha sebelum = sesudah)".
- **Review sumber v30 → final:**
  - Server: 233 baris ditambah, 89 dihapus.
  - `app.js`: 38 ditambah, 21 dihapus; 1.195.635 → 1.200.191 byte.
  - Blob `index.html`, css, dan lain-lain identik.
  - Semua perubahan terpetakan ke T1, T2, F15, T3, T4, T5, T2b, T2c.
- **Pemindaian pola (v30 → final):**

  | Pola          | Server  | `app.js`  |
  | ------------- | ------- | --------- |
  | `setInterval` | 0 → 0   | 15 → 15   |
  | `setTimeout`  | 9 → 9   | 64 → 64   |
  | `fetch(`      | 38 → 38 | 9 → 9     |
  | `T(`          | —       | 387 → 387 |
  - Himpunan email literal dan UUID Notion identik. Prefiks kunci KV tidak bertambah atau berkurang.
  - Host Google, Zoom, dan Notion sama. Notion-Version sama. Sesi 12 jam sama. 34 referensi secret sama.
  - Tidak ada URL atau endpoint baru, tidak ada `debug`, `mock`, `example.test`, `localhost`, atau `eval`.
  - `mc19_online` hanya bertambah di teks komentar/guard T4 (presence mati, 0 operasi KV terukur di `test-t4`).

- **Fitur yang dikecualikan, terverifikasi tidak ada:**
  - `mc31GTok` (F8), aset versi/immutable (F7), `AbortController`/timeout global, route baru.
  - Interval 12e4, 6e4, 2e4, dan 45e3 tetap.
  - `mc-cache.local`, `caches.default`, `"acara:"`, dan `daftar_ip` adalah kode lama v30 (jumlah sama).
- **Log baru (dinilai):** 7 `console.log` dan 3 `console.error` baru.
  - Isinya hanya prefiks kunci (`mc31KeyTag`), path, pesan error (dipotong 80–120 karakter), dan ref id rekaman (`proj:<id>`) saat PARTIAL.
  - Tidak ada email, token, atau isi data.
  - Risiko lama tetap ada: `console.error(t)` umum v30 tidak berubah.
- **Uji browser lokal:** tidak ada lingkungan aman.
  - Tidak ada wrangler, miniflare, atau workerd. Tidak ada `wrangler.toml` atau `package.json`. Server UI lama tidak ada.
  - Opsi (perlu persetujuan) ada di `docs/RELEASE_CHECKLIST.md` bagian B.
- **Dokumen baru:**
  - `docs/RELEASE_CHECKLIST.md`: gerbang rilis, kelayakan uji browser, 44 tes manual, verifikasi produksi oleh pemilik, deploy dan rollback.
  - `docs/RELEASE_NOTES_MCFITUR31.md`: isi rilis, pengecualian, kompatibilitas, keterbatasan, dan draf Notion **Siap Dites** (belum dikirim ke Notion).
- **Skrip bantu T7A** (scratchpad, bukan repo): `t7a-run.mjs`, `t7a-review.cjs`, `t7a-scan.cjs`, `t7a-rc.cjs`.

## Fase 1 — MCFITUR-31 / T7B Verifikasi rilis (koreksi header + guard tes dikerjakan; lingkungan lokal menunggu persetujuan, 6 Des 2026)

- **Workspace:** branch `refactor/worker-optimization`, HEAD `738e2148`. Tidak ada stage atau commit.
  - File untracked baru dari pengguna: `docs/files1.md` (tidak disentuh).
  - v30 `40b42e2b…` tidak berubah.
- **Koreksi header (disetujui):** label di `build.js` (fungsi `build`) hanya untuk stage default T2c.
  - RC lama `e3ca1bba144d378f5ca4257fc2fac9eff3ee9202c934c526d7b4eed77e1be67a` (1.362.955 byte).
  - RC baru `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0` (1.362.976 byte, 16.791 baris).
  - Build deterministik (3×). `node --check` OK.
  - **Bukti hanya header yang berubah:** baris berbeda = `[1]`; sha256 baris 2–akhir identik (`11477d16…` = `11477d16…`); ekor header mulai ". Base:" identik.
  - Varian T5 `52c357dc…` dan T2b `b68a05af…` tidak berubah. `--presence-on` tetap berbeda 1 baris.
  - RC diganti lewat skrip yang memverifikasi kedua checksum sebelum menyalin. Salinan RC lama ada di scratchpad sesi.
- **Koreksi guard (disetujui):** `alat-uji/mcfitur31/rc-guard.mjs` (baru) dipasang di 8 suite.
  - Cek negatif pada repo palsu di temp: **11/11** perilaku sesuai harapan. Guard gagal saat RC diubah, ditimpa dengan isi yang sama (mtime), dihapus, diganti nama, dibuat saat belum ada; saat ada file liar di root atau `alat-uji/mcfitur31`; dan saat v30 diubah. Guard lulus saat tidak ada perubahan atau hanya `work/` yang berubah.
- **Regresi** (`cwd` = repo, RC `6ef74713…` ada):

  | Suite              | Hasil                               |
  | ------------------ | ----------------------------------- |
  | baseline           | 20/20                               |
  | test               | 173/0/9                             |
  | t3                 | 114/0/3                             |
  | t4                 | 80/0/2                              |
  | t5                 | 86/0/3                              |
  | t2b                | 79/0/3                              |
  | t2c                | 114/0/3                             |
  | f19-measure        | OK                                  |
  | run-draft-isolated | 37/0 ×2, deterministik, isolasi 4/4 |
  - **Total 666 lulus / 0 gagal / 23 dilewati** (alasan cek yang dilewati sama dengan T7A).
  - Pemeriksaan runner per suite: sha256 RC sebelum = sesudah, mtime RC sama, v30 sama, 0 sisa folder temp `mcfitur31*`.

- **Lingkungan lokal:** usulan lengkap ada di `docs/RELEASE_CHECKLIST.md` B2. Klasifikasi 44 skenario ada di B3: 35 lokal, 5 injeksi gagal, 1 (+subset) ponsel, 3 (+ulangan) smoke produksi.
  - Rekomendasi: **Wrangler dev lokal + pembungkus uji** (±40–50 menit setelah disetujui), dengan cadangan adapter Node yang memakai modul yang sama.
  - **Belum ada dependensi yang dipasang dan belum ada file lingkungan yang dibuat.**
- **Uji manual:** belum ada yang dijalankan.

## Fase 1 — MCFITUR-31 / T7B.2–T7B.4 Rilis dipercepat (6 Des 2026)

- **Keputusan developer:**
  - T7B.1 diterima.
  - T7B.2 (Wrangler lokal) dan T7B.3 (uji browser dan ponsel lokal penuh) **DEFERRED — ACCEPTED RISK** sampai setelah onboarding. Keduanya **tidak** ditandai PASS.
  - **Belum ada uji manual yang selesai.**
- **Jejak T7B.2 sebelum ditunda:**
  - Wrangler `4.171.0` (engines Node ≥22.12.0; Node lokal v24.14.0) dipasang sebagai devDependency versi tepat di `alat-uji/local-dev/` (`package.json`, `package-lock.json`, `node_modules/`).
  - 76 paket; `npm audit`: 0 kerentanan; peringatan `node-domexception` deprecated; postinstall `esbuild`/`workerd` belum diizinkan oleh npm `allowScripts`.
  - Tidak ada wrapper, mock, `wrangler.jsonc`, atau `.dev.vars` yang dibuat. Wrangler tidak pernah dijalankan; tidak ada login atau sumber daya remote.
  - Folder ini **tidak** di-stage dan belum di-ignore. Penghapusannya menunggu persetujuan.
- **T7B.4 workspace:** branch `refactor/worker-optimization`, HEAD `738e2148`. `docs/files1.md` sengaja dihapus pemilik (tidak dibuat ulang).
  - RC `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0` ✔.
  - v30 `40b42e2b1149f002bc14849233206198476524546d08f894232b1ae9930b4dc7` ✔.
- **Gerbang otomatis final:**
  - 3 build = RC (deterministik); `node --check` OK; `app.js` ter-parse; ekspor sama dengan v30.
  - Varian T5 `52c357dc…` dan T2b `b68a05af…` tetap.
  - Regresi: baseline 20/20; test 173/0/9; t3 114/0/3; t4 80/0/2; t5 86/0/3; t2b 79/0/3; t2c 114/0/3; f19 OK; draf 37/0 ×2. **Total 666/0/23.**
  - Isolasi 4/4 di 8 suite; sha256 dan mtime RC tetap; 0 sisa temp.
  - Tidak ada perubahan aplikasi baru sejak review T7A; hanya header yang berubah di T7B.1.
- **Review data sensitif** (18 file kandidat staging):
  - Email non-tes hanya ada di RC, dan **semuanya sudah ada di v30** (0 baru).
  - Tidak ada pola token, kunci API, Bearer, atau private key.
  - "SECRET"/"TOKEN" di 8 file tes adalah nilai dummy tes (`offline-test-…`). Nomor telepon di tes fiktif (`0812000000…`, `081234567…`).
  - Tidak ada data produksi.
- **Data produksi dari pemilik (historis):** Free; baca KV ±15.400; tulis 702 (70,2% → sisa 298 bila jendelanya harian); list 3; hapus 0; error 0; CPU 2 ms; deployment aktif MCFITUR-30.
  - Item yang masih pending ada di `RELEASE_CHECKLIST.md` F1–F2.
- **Disiapkan:** rencana Git (F3), deploy manual + go/no-go (F4), smoke test 15–25 menit (F5), tabel rollback (F6), titik pemantauan (F7).

## Checklist kesiapan rilis MCFITUR-31 (gabungan, BELUM dijalankan)

- [x] **T6**: runbook onboarding ditulis (`docs/ONBOARDING_RUNBOOK.md`); review dan sosialisasi ke Koordinator masih diperlukan.
- [ ] **Akun 28 relawan dibuat dan diperiksa sebelum hari H** (production, butuh persetujuan; bukan bagian T6).
- [ ] **Metrik KV hari onboarding** dicek operator teknis sebelum dan selama sesi.
- [x] **F19/T2b**: C+R diimplementasikan dan teruji lokal (6 Des 2026).
- [x] **8b**: T2c (baca strict eksplisit di jalur tulis) diimplementasikan dan teruji lokal (6 Des 2026); review developer masih diperlukan.
- [ ] **Regresi QR scanner** (manual, browser): `mark()` tertunda setelah sesi berakhir tidak mencatat presensi.
- [ ] **Review §8 T5**: putuskan guard kecil untuk debounce pencarian dan `mark()` scanner (bukan blocker keamanan).
- [ ] **Mutasi proyek bersamaan (F3)**: panduan operasional T6 selesai dan disetujui.
- [ ] **Git**: review diff penuh; putuskan file untracked (`alat-uji/`, 3 docs) dan `CLAUDE.md` yang dimodifikasi; commit hanya atas persetujuan.
- [ ] **Uji browser nyata** (checklist manual T3, T4, T5).
- [ ] **Uji ponsel** (Android/iOS; tab latar belakang).
- [ ] **Kompatibilitas `app.js` lama di cache** (transisi ≤5 menit).
- [ ] **T4**: kartu "Sedang online" menampilkan teks nonaktif; 0 operasi `mc19_online`.
- [ ] **T5**: login → logout → login ulang, sesi kedaluwarsa, dua tab.
- [x] **Build final**: `worker-v2-MCFITUR-31.js` dibuat (T7A, 6 Des 2026), sha256 `e3ca1bba…`, `node --check` OK, semua suite lulus sebelum RC dibuat (645/0).
- [x] **Header RC dan guard tes** (T7B, 6 Des 2026): RC `6ef74713…` dengan header RC; guard isolasi `rc-guard.mjs` lulus di 8 suite; regresi 666/0/23.
- [ ] **Lingkungan uji browser lokal** (usulan Wrangler, `RELEASE_CHECKLIST.md` B2): ⏸️ DEFERRED — ACCEPTED RISK (T7B.2, 6 Des 2026).
- [ ] **Uji browser dan ponsel lokal penuh** (T7B.3): ⏸️ DEFERRED — ACCEPTED RISK. Diganti sementara oleh smoke test produksi wajib (F5), yang **tidak setara** regresi penuh.
- [x] **T7B.4 persiapan** (6 Des 2026): gerbang otomatis final 666/0/23; rencana Git, deploy, smoke test, rollback, dan pemantauan di `RELEASE_CHECKLIST.md` F.
- [ ] **Kuota production**: tulis/baca KV harian dan request Worker terverifikasi di dasbor Cloudflare.
- [ ] **Persetujuan deploy** eksplisit dari pemilik/developer.
- [ ] **Rollback siap**: `c70a08b2` / `worker-v2-MCFITUR-30.js` tersedia, langkah tertulis.
- [ ] **Pemantauan pasca-deploy**: error Worker, tulis KV harian, keluhan login/logout 24 jam pertama.

## Blocker / data yang belum ada

- ~~Metrik Cloudflare belum dilihat~~ → sebagian ada (6 Des). Yang masih kurang: tulis KV harian, sumber email "50%", periode metrik Worker, CPU P99. **Bukan penghambat** implementasi lokal.
- Folder `alat-uji/` (harness lama) tidak ada di repo. Diganti oleh `alat-uji/mcfitur31/`.
- ~~Berikutnya: T1~~ → selesai lokal (6 Des).
- ~~Berikutnya: T2~~ → selesai lokal (6 Des), termasuk F15.
- ~~Berikutnya: T3~~ → selesai lokal (6 Des), plus investigasi F19 read-only.
- ~~Berikutnya: keputusan T2b (F19) dan/atau T4~~ → T4 selesai lokal (6 Des). T2b ditunda sampai setelah T4 dan T5.
- ~~Berikutnya: T5 (F4 siklus sesi & polling)~~ → selesai lokal (6 Des).
- ~~Berikutnya: keputusan T2b (F19) dan/atau T6~~ → T2b (C+R) selesai lokal (6 Des), status PARTIAL karena risiko 8b.
- ~~Berikutnya: keputusan 8b (perbaikan `M()` untuk kunci strict) dan/atau T6~~ → T2c selesai lokal (6 Des), 8b tertutup di mock.
- ~~Berikutnya: review T2c, lalu T6~~ → T2c diterima; T6 runbook ditulis (6 Des).
- ~~Berikutnya: review T6, lalu T7~~ → T6 diterima; T7A selesai (6 Des). RC `worker-v2-MCFITUR-31.js` siap uji manual.
- ~~Berikutnya: review T7A, lalu T7B~~ → T7A diterima; T7B header dan guard selesai (6 Des).
- ~~Berikutnya: persetujuan untuk membuat lingkungan lokal, lalu uji manual~~ → lingkungan lokal ditunda (rilis dipercepat, 6 Des).
- **Berikutnya: persetujuan staging/commit (F3) → verifikasi pemilik F2 → go/no-go F4 → deploy oleh pemilik → smoke F5 → pemantauan F7. Menunggu persetujuan eksplisit.**
- Keputusan terpisah dibutuhkan untuk F16 (urutan penghitung `daftar_ip`) dan F18 (token acara).

## MCFITUR-31 — status produksi (adendum 6 Des 2026)

- **Ter-deploy menurut laporan pemilik**, dengan smoke test produksi 15 lulus / 0 gagal.
- Tanggal deploy dan ID deployment/versi Cloudflare **tidak tercatat**.
- Kesamaan artefak ter-deploy dengan artefak repo belum diverifikasi independen.
- Notion belum diperbarui.
- Bagian sebelumnya (termasuk "belum di-deploy") dipertahankan sebagai riwayat.

## MCFITUR-32 / R0 — Sinkronisasi repositori (6 Des 2026) — status **diterima pemilik; checkpoint commit lokal** (belum di-push)

Instruksi: `docs/prompts/MCFITUR-32-ENGINEERING-FOUNDATION.md`. Asesmen: `docs/POST_STABILIZATION_ASSESSMENT.md`.

- **Workspace:** repo `notion-setup/`, branch `refactor/mcfitur-32-identity-build`, HEAD `3e86fa36e81b5a8989497fe70a67c33894088113` (= `main`) sebagai baseline. Disetujui pemilik: satu commit checkpoint lokal dengan path eksplisit; tanpa push atau merge.
- **Konfigurasi line ending efektif:** `core.autocrlf=true` dari gitconfig sistem (`Program Files/Git/etc/gitconfig`); `core.eol` tidak diset. Ini penyebab salinan kerja CRLF.
- **Konfigurasi repo-lokal (disetujui pemilik):** `git config --local core.autocrlf false` (sebelumnya efektif `true` dari gitconfig sistem; konfigurasi global/sistem tidak diubah). `.git/config` tidak ikut di-commit; kebijakan bersama tetap `.gitattributes`.
- **Tiga dokumen baru dinormalisasi ke LF** (hanya pasangan CRLF; tanpa BOM; 0 CR tunggal): asesmen, prompt asesmen, dan instruksi MCFITUR-32. Isi setelah normalisasi identik dengan dokumen asli.
- **`.gitattributes` (baru):** `* text=auto eol=lf`, plus `binary` untuk `*.png`, `*.jpg`, `*.mp4`. Atribut ini mengalahkan `autocrlf` untuk file teks. Index sudah LF semua, jadi **tidak ada renormalisasi index**.
- **Normalisasi salinan kerja: 30 file tracked yang CRLF** (CLAUDE.md, README.md, `.gitignore`, 7 dokumen, 18 file `alat-uji/mcfitur31`, `worker-v2-MCFITUR-31.js`):
  - Skrip Node sementara di luar repo memvalidasi **semua** file sebelum ada yang ditulis. Hanya pasangan CRLF yang diubah ke LF untuk perbandingan (CR tunggal tidak dibuang). Hasilnya dibandingkan dengan blob git kanonik; satu selisih saja membatalkan seluruh proses.
  - Cadangan byte asli + manifest sha256 disimpan di luar repo. Validasi ulang terhadap cadangan dan blob dilakukan sebelum menulis.
  - Yang ditulis adalah byte blob kanonik.
  - Hasil: 30/30 cocok, 0 selisih; 28.752 byte CR dihapus; 0 file CRLF/mixed tersisa dari 44 file tracked.
  - Isi tracked **tidak berubah** (`git diff` kosong untuk 30 file).
- **Artefak RC:** salinan kerja = blob = sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`, 1.362.976 byte.
- **Dokumen dipindah (checksum tetap):**
  - `docs/POST_STABILIZATION_ASSESSMENT.md` (instruksi MCFITUR-32, sha256 `9a04831a…`) → `docs/prompts/MCFITUR-32-ENGINEERING-FOUNDATION.md`;
  - `docs/hasil_analisa.md` (asesmen, `79eb4944…`) → `docs/POST_STABILIZATION_ASSESSMENT.md`.
  - `docs/POST_STABILIZATION_ASSESSMENT_PROMPT.md` tidak dipindah. Checksum di atas adalah nilai CRLF sebelum normalisasi LF; nilai LF dicatat di cadangan R0 (`docs-normalized.json`).
- **Koreksi dokumen:**
  - README: versi terbaru v31, status git, riwayat MCFITUR-31, alur build/tes MCFITUR-31, kunci strict, tabel isi folder.
  - CLAUDE.md: catatan status terverifikasi di §17, §24, §26 (aturan tidak diubah).
  - Adendum produksi di `RELEASE_NOTES_MCFITUR31.md` §9, `IMPLEMENTATION_PLAN.md`, dan `RELEASE_CHECKLIST.md` §G.
- **Tidak dilakukan:** Stage B (F0), perubahan kode aplikasi atau tes, instalasi dependensi, akses Notion/KV/Cloudflare, deploy, push, merge.
- **Berikutnya:** menunggu persetujuan eksplisit untuk Stage B (F0 identity build).

## MCFITUR-32 / F0 — Identity build dari fragmen (6 Des 2026) — status **Ready for Review** (belum di-stage/commit)

Disetujui pemilik setelah checkpoint R0 `4e6cf4044a9fdc9fe7c0caf21b17c11b2a714986`. Branch `refactor/mcfitur-32-identity-build`. Tidak ada perubahan logika aplikasi, tes lama, Notion, KV, Cloudflare, atau deploy.

- **Baseline tetap:** commit `3e86fa36e81b5a8989497fe70a67c33894088113`, `worker-v2-MCFITUR-31.js`, blob `32db6869d5b5c465a03dc7da0f9a69a8922a6f64`, sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`, 1.362.976 byte, 16.790 baris LF.
- **File baru:**
  - `src/legacy/` (36 fragmen + `manifest.json`);
  - `scripts/extract-artifact.mjs`, `scripts/build.mjs`, `scripts/verify-artifact.mjs`;
  - `alat-uji/mcfitur31/test-dist.mjs`.
  - Diubah: `.gitignore` (`dist/`), `README.md` (§7 _Identity build_, §10), dokumen ini.
- **Fragmen:**
  - 36 fragmen, dipotong di awal baris top-level yang unik: deklarasi kolom 0 atau komentar bagian `MCFITUR-nn`.
  - Lima aset (`Jn`, `zn`, `Fn`, `gi`, `Hn`) masing-masing satu fragmen, dipotong di baris pembuka elemennya.
  - Setiap anchor harus cocok tepat satu baris utuh, urut, tanpa celah atau tumpang tindih. Ukuran total 1.362.976 byte.
- **Hasil verifikasi** (`node scripts/verify-artifact.mjs --bridge`): **34 lulus / 0 gagal**.
  - Identitas: `dist/worker.js` = blob baseline byte-per-byte; sha256 dan ukuran sama; LF, tanpa BOM, UTF-8 valid, newline akhir sama.
  - Sintaks dan ekspor: `node --check` OK; ekspor tepat `default` + `runReminders`.
  - Aset: `Jn`/`zn`/`Fn`/`Hn` gzip valid; `Fn` ter-compile; `gi` PNG 384×384 dengan CRC valid.
  - Fragmen dan build: 36/36 fragmen = metadata baseline; 3 build di proses terpisah identik.
  - Hash bridge: `build.js` lama di folder temp menghasilkan byte yang sama dengan `dist` dan baseline.
- **Smoke test `test-dist.mjs`:** 31 lulus / 0 gagal / 0 dilewati, terhadap byte `dist/worker.js` langsung.
  - Rute statis/publik, 401/400/403, `/api/me` ber-sesi (daftar akses dari Notion mock), `/admin`.
  - `scheduled` jam dan harian; `runReminders` dry-run.
  - 0 akses jaringan selain Notion mock; guard isolasi 4/4.
  - Tidak diuji: alur Google/Zoom, penulisan Notion, rendering browser.
- **8 suite lama** (dijalankan sesudah `dist/` dibuat, tanpa perubahan tes):

  | Suite              | Hasil                  |
  | ------------------ | ---------------------- |
  | baseline           | 20/20                  |
  | test               | 173/0/9                |
  | t3                 | 114/0/3                |
  | t4                 | 80/0/2                 |
  | t5                 | 86/0/3                 |
  | t2b                | 79/0/3                 |
  | t2c                | 114/0/3                |
  | run-draft-isolated | 37/0 ×2, deterministik |
  - **Total 666 lulus / 0 gagal / 23 dilewati**: jumlah 7 suite bernomor; draf dilaporkan terpisah. Sama dengan baseline historis.
  - Isolasi 4/4 di 8 suite; `f19-measure` OK; 0 sisa folder temp.

- **Batas harness lama:** suite membangun ulang dari MCFITUR-30 lewat `build.js`, bukan dari fragmen, dan menambah baris `export` khusus tes saat memuat.
  - `test-t2b` (varian T2b/T5), `f19-measure` (T5), dan `run-draft-isolated` (draf) tidak memakai byte rilis.
  - Kesetaraan dengan `dist` hanya terbukti lewat hash bridge selama identitas terjaga.
  - Migrasi regresi ke artefak hasil build wajib dilakukan sebelum fragmen diubah, sebagai tugas terpisah.
- **Uji jalur negatif** (fixture temp, skrip di luar repo): **27/27**.
  - Ekstraksi: anchor hilang, ganda, atau tidak urut; nama fragmen tidak aman atau ganda; ekstraksi menolak menimpa.
  - Build: fragmen hilang (tanpa artefak parsial); manifest dengan entri ganda atau path tidak valid; `--out` ke `src/` atau nama artefak rilis ditolak.
  - Verifikasi: edit fragmen yang sah tetap bisa di-build, tetapi identitas gagal dan fragmennya disebut; artefak 1 bit berubah, +1 byte, CRLF, atau hilang semuanya terdeteksi.
- **Artefak historis tidak berubah:** blob v31 `32db6869…` dan v30 `02b665f4…`.
- **Berikutnya:** review F0 → (bila disetujui) commit checkpoint lokal. Peralihan sumber kebenaran ke fragmen dan migrasi harness tes adalah keputusan dan tugas terpisah.

## Engineering Gate G1–G4 — Transisi sumber kebenaran (7 Des 2026) — status **Waiting for Approval** (checkpoint lokal belum di-stage/commit; G5 belum diotorisasi)

- **Prasyarat diterima:** MCFITUR-34 selesai. Run hosted 47708574921 (`020b754`), 47708767387 dan 47708772642 (`0fe6f3a`) SUCCESS. Batasan bukti dicatat di `docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md` §1.
- **Branch:** `refactor/source-of-truth-transition` (dari `0fe6f3a`).
- **G1:** kebijakan tiga identitas dan kepemilikan sumber dicatat di `docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md`. Usulan perubahan `CLAUDE.md` ada di lampiran A dan belum diterapkan.
- **G2:**
  - Track H dan Track A dipisahkan.
  - Provenance artefak ditambahkan (`dist/worker.js.provenance.json`).
  - Pemetaan 32 + 3 asersi historis selesai (HC01–HC23) dengan 8 ekuivalen Track A dan aturan divergensi yang dideklarasikan (saat ini 0).
  - Validasi deklarasi divergensi ditambahkan (tidak valid, tidak disetujui, atau basi → FAIL).
  - 44 tes transisi ditambahkan.
- **G3:** `regression.yml` menjalankan `node scripts/verify-all.mjs --track all` dalam satu job. Pin action, izin, dan `fetch-depth: 0` tetap.
- **G4:** `scripts/release.mjs` ditambahkan. Utilitas ini menolak rilis sebelum G5, dan prosedur rilis ada di `docs/RELEASE_CHECKLIST.md` §H.
- **Hasil lokal** (Windows, Node 24.14.0):

  | Track | Langkah     | Hasil                                           |
  | ----- | ----------- | ----------------------------------------------- |
  | H     | H1          | 17/17                                           |
  | H     | H2          | 27/27                                           |
  | H     | H3          | 666/0/23                                        |
  | H     | H4          | 13/13                                           |
  | A     | A1          | sha `6ef74713…` (kanonik)                       |
  | A     | A2          | 22/22                                           |
  | A     | A3          | 31/0/0                                          |
  | A     | A4          | 567 + 0 declared / 0 / 20, ekuivalen 8/8        |
  | A     | A5          | 33/33 skenario, 119 cek, jaringan tak terduga 0 |
  | A     | A6          | 101 asersi                                      |
  | A     | A7          | 10/10                                           |
  | A     | A8          | 30/30                                           |
  | A     | A9          | 44/44                                           |
  | —     | P1 (bridge) | 34/34                                           |

- **Tidak diubah:**
  - fragmen `src/legacy/` dan logika aplikasi;
  - artefak historis;
  - suite MCFITUR-31;
  - pengukuran MCFITUR-33;
  - baseline sumber daya dan known issue;
  - hash historis.
- **Berikutnya:** review owner → staging/commit → PR → run hosted → keputusan G5 terpisah.
- **Adendum 7 Des 2026 (dicatat di G5):** checkpoint ini di-commit sebagai `8c1b03f`, ditambah koreksi A9 `027ea48` (isolasi adapter gzip di tes transisi), lalu di-merge ke `development` (`847ff5b`, PR #10) dan `main` (`906c2a9`, PR #11). Bukti CI hosted ada di entri G5 di bawah.

## Engineering Gate G5 — Aktivasi sumber kebenaran (7 Des 2026) — status **Ready for Review** (belum di-stage/commit; CI hosted belum berjalan)

- **Persetujuan:** pemilik menyetujui implementasi G5 sesudah laporan preflight (Phase 0/1). Prompt: `docs/prompts/ENGINEERING-GATE-G5-ACTIVATION.md`.
- **Branch:** `refactor/source-of-truth-activation` (dari `847ff5b`, hanya lokal).
- **Bukti CI hosted G1–G4** (API publik GitHub, tanpa token):
  - run 47729132665 (push `development`) dan 47729180341 (PR `development` → `main`) untuk `847ff5b`: **SUCCESS, terverifikasi langsung**;
  - run 47727745802 dan 47728711054 (`027ea48`): SUCCESS. Run 47721144198 (`8c1b03f`): FAILURE (A9 43/1), sudah dikoreksi;
  - jumlah per langkah (14/14, 666/0/23, 567/0/20, ekuivalen 8/8, A9 44/44, jaringan 0) **disimpulkan** dari syarat exit runner. Log tidak diperiksa (HTTP 403).
- **Perubahan:**
  - `scripts/source-policy.mjs`: `SOURCE_OF_TRUTH.active = true`; `authoritative` diturunkan dari `active`; aturan bersama `evaluateGateSteps()` beserta `STEP_STATUS`, `MANDATORY_STEPS`, `POLICY_STEP`, dan alasan P1.
  - `scripts/verify-all.mjs`: P1 sesudah aktivasi = `NOT APPLICABLE` dengan alasan, tidak pernah PASS. Ringkasan menghitung NOT APPLICABLE terpisah. JSON mendapat `summary` dan `policyErrors`. `ok` dan exit code memakai `evaluateGateSteps()`. `EXPECT.transition` 44 → 47.
  - `scripts/release.mjs` (patch diterapkan manual oleh pemilik, karena edit lewat Bash diblokir plugin privasi): kelayakan rilis memakai `evaluateGateSteps()`; kebijakan di bukti harus sama dengan kebijakan sekarang; bukti yang bukan objek JSON, atau `isolationErrors` yang hilang/salah tipe, ditolak; komentar membedakan artefak generated, snapshot, dan versi ter-deploy.
  - `scripts/tests/transition.test.mjs`: setter kebijakan fixture eksplisit dua arah (tepat satu baris), bukti mengikuti kebijakan, T4.12 tetap menguji penolakan pra-aktivasi (fixture dinonaktifkan eksplisit). Tes baru: T4.13 (19 kasus bukti P1/salah bentuk), T4.14 (7 kasus status langkah), T5.4 (klasifikasi P1 oleh `verify-all`). 44 tes lama tetap ada.
  - Komentar saja: `scripts/verify-artifact.mjs`, `.github/workflows/regression.yml`.
  - Dokumentasi: `CLAUDE.md` (§17, §20, §21, §24, §25, §26, §33 baru, aturan Git), `README.md` §7, `docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md`, `docs/RELEASE_CHECKLIST.md` (§A catatan nama G5, §B koreksi status Wrangler, §H), dan entri ini.
- **Hasil lokal** (Windows, Node v24.14.0, working tree dengan perubahan G5):

  | Run                                                                                                                              | Kebijakan                       | Hasil                                                                                                                                                                            |
  | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `verify-all --track all` (Step 3)                                                                                                | pra-aktivasi (`active = false`) | **14 PASS, 0 FAIL, 0 NOT RUN, 0 NOT APPLICABLE**, exit 0; A9 47/47; P1 34/34                                                                                                     |
  | `verify-all --track all` (Step 5)                                                                                                | aktif (`active = true`)         | **13 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE**, exit 0; A9 47/47; P1 NOT APPLICABLE dengan alasan                                                                              |
  | Track H (keduanya)                                                                                                               | —                               | H1 17/17, H2 27/27, H3 666/0/23, H4 13/13                                                                                                                                        |
  | Track A (keduanya)                                                                                                               | —                               | A1 `6ef74713…` 1.362.976 byte (kanonik); A2 22/22; A3 31/0/0; A4 567 + 0 declared / 0 / 20, ekuivalen 8/8; A5 33/33, 119 cek, jaringan tak terduga 0; A6 101; A7 10/10; A8 30/30 |
  | `release.mjs --id 32 --check` (repo asli)                                                                                        | aktif                           | REFUSED hanya karena working tree belum bersih; tidak ada snapshot yang ditulis                                                                                                  |
  | Simulasi header gzip Unix (preload tes yang sama dengan A13: byte OS 3 seperti zlib di Linux; **bukan** runtime Linux)           | aktif                           | `transition.test.mjs` 47/47, T2.1 `OS 3 -> 10`; `verify-all --track historical` 4 PASS, H1 `OS 3 -> 10 (normalized)`, H3 666/0/23                                                |
  | Clone lokal bersih di folder temp (checkout `847ff5b` + berkas G5 final; tanpa `dist/`, `work/`, `local-dev/`; tidak ada commit) | aktif                           | **13 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE**, exit 0; A9 47/47; artefak `6ef74713…` 1.362.976 byte                                                                           |

- **Tidak diubah:** `src/legacy/`, logika aplikasi, artefak historis `worker-*.js`, suite MCFITUR-31, registri divergensi dan known issue, baseline sumber daya, dan hash historis.
- **Uji browser lokal: NOT READY.** Wrangler 4.171.0, `workerd`, dan `esbuild` terpasang di `alat-uji/local-dev/`, tetapi konfigurasi, `prepare.mjs`, network guard, entry, dan fixture belum ada. Belum ada uji browser. Lanjutannya task terpisah T7B.2 (opsi A, Wrangler).
- **Berikutnya:** review pemilik → staging/commit (manual oleh pemilik) → PR ke `development` → run hosted harus SUCCESS dengan 13 PASS + 1 NOT APPLICABLE → keputusan integrasi. G5 belum selesai penuh dan belum siap produksi sebelum CI hosted dan persetujuan integrasi.

## T7B.2 Fase 2 — Lingkungan pengembangan lokal dengan aplikasi (7 Des 2026) — status **Ready for Testing** (belum di-stage/commit; uji browser manual pemilik belum dilakukan)

- Branch: `chore/t7b2-local-development`. Fase 1 (isolasi jaringan, D9 Network Guard Worker) diterima pemilik untuk penggunaan sintetis terbatas.
- **Dibuat/diubah** (semua di `alat-uji/local-dev/`, kecuali dokumen):
  - baru: `fixtures.mjs`, `reset.mjs`, `README.md`;
  - diubah: `dev.mjs`, `entry.mjs`, `mocks.mjs`, `prepare.mjs`, `smoke.mjs`, `package.json`, dan `.gitignore` (allowlist sempit);
  - dokumen: `CLAUDE.md` §26, `README.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/RELEASE_CHECKLIST.md`, `docs/PROGRESS.md`.
- **Keputusan arsitektur (Opsi 3, disetujui pemilik):** launcher hanya meneruskan id, label, dan deskripsi identitas. Atribut identitas fiktif hanya ada di `fixtures.mjs`. Keputusan ini diambil setelah `cc-plugin-privacy` memblokir versi pertama perubahan `dev.mjs`; blokir itu tidak dilewati.
- **Hasil teramati:**
  | Pemeriksaan | Hasil |
  |---|---|
  | `npm --prefix alat-uji/local-dev run smoke`, Fase 1 | 85 PASS, 0 FAIL, 1 NOT VERIFIED (E7) |
  | `npm --prefix alat-uji/local-dev run smoke`, Fase 2 | 60 PASS, 0 FAIL, 1 NOT VERIFIED (A37) |
  | Launcher sungguhan, port 8799 | 5/5 langkah OK (preflight lulus, seed 10 kunci + 2 pesan forum). Launcher kedua dan reset ditolak saat server hidup. Reset sesudah server berhenti: OK |
  | `node scripts/verify-all.mjs --track all` | **13 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE**, exit 0; H3 666/0/23; A1 `6ef74713…` kanonik; A4 567 + 0 / 0 / 20; A5 33/33; A6 101; A9 47/47 |
- **NOT VERIFIED / belum diuji:**
  - DNS/UDP internal workerd dan pemantauan egress terus-menerus (E7, keterbatasan yang diterima);
  - pembuatan acara Kalender dan rapat Zoom lewat aplikasi (A37);
  - uji browser sungguhan;
  - penghentian dengan Ctrl+C (yang diuji hanya penghentian paksa, tanpa proses workerd tersisa);
  - validasi Git ignore dan pengecekan hash file yang dipertahankan (diblokir plugin privasi; dijalankan pemilik).
- **Tidak diubah:** `src/legacy/`, `dist/worker.js`, artefak historis, baseline, registri, CI, dan lockfile (tidak diregenerasi). Tidak ada instalasi, akses produksi, deploy, atau operasi Git.
- **Berikutnya:** uji browser manual oleh pemilik (`alat-uji/local-dev/README.md` bagian 9) → penerimaan akhir → staging/commit oleh pemilik.

## Collaboration Safety — alur kerja dua kontributor (7 Des 2026) — status **Ready for Review** (dokumentasi saja; belum di-stage/commit; pengaturan GitHub belum diterapkan)

- Branch: `chore/collaboration-safety`, dibuat pemilik dari `development` `5727431`.
- **Preflight read-only:**
  - T7B.2 terintegrasi di `development` (PR #14, `5727431`); PR #15 `development` → `main` sudah di-merge (`main` = `ce8b0ce`).
  - Nama check CI terverifikasi: `verify-all (generated artifact)`, success pada `5727431`.
  - Proteksi branch lewat API publik GitHub: `main` dan `development` `protected: false`, tidak ada aturan aktif (`rules/branches/<b>` = `[]`).
  - Repositori publik.
- **Keputusan pemilik (disetujui):** proteksi `main` dan `development` dengan ketentuan berikut, dan semuanya diterapkan **manual oleh pemilik**:
  - PR wajib dengan 1 approval dari kontributor lain;
  - approval kedaluwarsa bila ada commit baru, dan approval wajib untuk push terakhir;
  - semua percakapan harus selesai;
  - CI hosted wajib, dan branch harus up to date;
  - force push diblokir, penghapusan branch dibatasi;
  - merge commit saja, tanpa bypass permanen.
- **Diubah:** `CLAUDE.md` (subbagian "Two-Contributor Collaboration" + status T7B.2 §26), `docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md` (panduan singkat bahasa Indonesia di awal; isi lama utuh), `README.md` (status G5, CI hosted, sumber otoritatif, T7B.2, visibilitas repo, backlog T7B.3, batas 35B/37), `docs/PROGRESS.md`. **Baru:** `.github/pull_request_template.md`.
- **Tidak diubah:** sumber aplikasi, `dist/`, artefak historis, baseline, registri, workflow CI, tes, dan pengaturan GitHub.
- **Backlog opsional:** T7B.3 pratinjau aman lewat ngrok (belum disetujui). MCFITUR-35B dan MCFITUR-37 tetap butuh persetujuan pemilik.
- **Berikutnya:** pemilik menerapkan ruleset → verifikasi read-only lewat API publik → PR dokumen ini ke `development` sebagai uji pertama ruleset.

## MCFITUR-35A — Integritas riwayat notifikasi dan digest (7 Des 2026) — status **Ready for Testing** (belum di-stage/commit; UAT browser, CI hosted dan produksi belum diverifikasi; MCFITUR-35A belum dinyatakan selesai)

- Branch `fix/mcfitur-35a-notification-history` dari `development` `0ccf38e`. Laporan lengkap: `docs/MCFITUR-35A-NOTIFICATION-INTEGRITY.md`.
- **Phase 2** (A–E + F1; aplikasi hanya di `src/legacy/14-legacy-t.js`, `19-legacy-ye-mc31-kv.js`, `20-notifications-Q.js`):
  - Baca KV yang gagal, JSON rusak, atau bentuk data salah tidak lagi menimpa riwayat notifikasi, digest, atau `digestidx`.
  - Kegagalan diisolasi per penerima.
  - Server mencatat satu ringkasan agregat tanpa PII.
  - Kontrak `M()`/`U()`, skema, TTL, status HTTP, dan aset frontend tidak berubah.
- **Phase 3** (approval `MCFITUR-35A-PHASE-3-OWNER-APPROVAL`, diterima pemilik):
  - Divergence HC21, HC23, dan HC24 (baru) dideklarasikan.
  - Equivalent `AE-NOTIF-READS` (source + runtime), dengan negative test T3.16.
  - KI-01 resolved (RESOLVED — VERIFIED).
  - KI-02 dan KI-03 partially-mitigated (tetap terbuka).
  - Stage wajib **A10** di `MANDATORY_STEPS`, dipakai bersama oleh verify-all dan release.mjs.
  - Validasi evidence A10, dengan negative test T4.14 dan T5.5.
- **Phase 4:** dokumentasi; `CLAUDE.md` §17 kini menurunkan penerimaan dari kebijakan stage wajib; tinjauan scope; verifikasi final.
- **Keterbatasan terpisah (C07):**
  - Gagal hapus digest di cron membuat digest yang sudah terhapus hilang sebelum terkirim (tes: 4 entri).
  - Ini perilaku lama, bukan regresi. C07 dipertahankan sebagai karakterisasi, bukan bukti kebenaran.
  - Usulan backlog **MCFITUR-37A — Digest Delivery and Cleanup Reliability** (prioritas Tinggi; belum disetujui atau dikerjakan).
- **Artifact aktif** `dist/worker.js`: sha256 `87629dca3e52c450b80ef7a18f6e4d78b2947a5ef58d966cea8b447ba68cca89`, 1.367.555 byte, 36 fragmen.
  - Byte-identik sejak Phase 2. Build deterministik (dua build identik).
  - Perubahan dokumentasi tidak membutuhkan artifact baru.
- **verify-all penuh (Phase 3, lokal Windows):** **14 PASS (H1–H4, A1–A10), 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE (P1)**.
  - Track H tidak berubah: H1 17/17, H2 27/27, H3 666/0/23, H4 13/13.
  - A4: 564 PASS + 3 declared divergence / 0 FAIL / 20 skipped, ekuivalen 9/9.
  - A7: 9 tereproduksi (2 partially mitigated) + 1 RESOLVED — VERIFIED.
  - A9: 49/49.
  - A10: 46/46 skenario, 191 cek kebenaran, 63 assertion resource.
- **Verifikasi final Phase 4 (lokal Windows):**
  - verify-all penuh: hasilnya sama (**14 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE**; A9 49/49; A10 46/191/63), exit 0.
  - `verify-artifact --track active`: 22/22 (provenance, freshness, determinism).
  - Smoke lokal T7B.2 pada artifact `87629dca…`:
    - Phase 1: 85 PASS / 0 FAIL / 1 NOT VERIFIED (E7).
    - Phase 2: 60 PASS / 0 FAIL / 1 NOT VERIFIED (A37).
- **Pending / NOT RUN:**
  - UAT browser pemilik (checklist di laporan §7).
  - CI hosted, verifikasi produksi.
  - Tes terhadap snapshot MCFITUR-31 (diblokir kontrol privasi; tidak diakali).
- **Berikutnya:** UAT browser pemilik → approval integrasi (commit/push/PR ke `development`, masing-masing dengan approval eksplisit). Tidak ada deploy, snapshot rilis, atau perubahan Notion.

## MCFITUR-36-P0A — Konfigurasi runtime penerima peringatan `MC_ALERT_EMAILS` + stage wajib A11 (7 Des 2026) — status **Ready for Testing** (belum di-stage/commit; CI hosted, UAT browser dan produksi belum diverifikasi)

- **Branch dan alasan:**
  - Branch `fix/mcfitur-36-p0a-runtime-config` dari `development` `97ca16b` (berisi MCFITUR-35A). Laporan lengkap: `docs/MCFITUR-36-P0A-RUNTIME-CONFIG.md`.
  - Prasyarat MCFITUR-36. Polling MCFITUR-36 dijeda: kontrol privasi memblokir build, dekode aset, dan verifikasi karena sumber aktif memuat satu alamat email pribadi yang di-hardcode (`Tt`).
- **Aplikasi** (3 fragmen yang disetujui):
  - `Tt` dihapus dari `03-notion-database-ids.js`; helper `mcAlertEmails(env)` membaca secret `MC_ALERT_EMAILS`;
  - `22-legacy-ms.js` (feedback website) dan `26-legacy-Ss.js` (peringatan kesehatan) memakai helper itu;
  - pemisah koma, titik koma, dan spasi (disetujui); normalisasi, validasi, dan dedup lama dipakai ulang; tanpa fallback hardcode; tidak memberi hak akses.
- **Semantik (terkoreksi):**
  - feedback: email dan in-app ke Koordinator ∪ `MC_ALERT_EMAILS` ∪ `EMAIL_KOORDINATOR`; pengirim dikecualikan dari email;
  - health alert in-app: Koordinator aktif, atau daftar cadangan bila tidak ada Koordinator;
  - health alert email: seluruh gabungan, maksimal 1x/hari;
  - `Q()` tetap ikut mengirim email (karakterisasi lama).
- **Stage wajib A11** (Runtime Configuration Integrity):
  - `MANDATORY_STEPS` = H1–H4, A1–A11;
  - suite `alat-uji/mcfitur36p0a/test-alert-recipients.mjs`: 32 skenario / 172 cek semantik + 9 / 36 kesetaraan dengan daftar hardcode lama (referensi sintetis) + 4 mutan;
  - evidence divalidasi `alat-uji/mcfitur36p0a/evidence.mjs` (run ID + sha256 artifact);
  - T4.14 mendapat 5 kasus A11; T5.6 baru (21 kasus evidence); `TRANSITION_PASS` 50.
- **Local-dev:** `MC_ALERT_EMAILS` masuk `PRODUCTION_BINDING_NAMES`; A46 menolak 10 varian.
- **Artifact:** `dist/worker.js` sha256 `62b20468da7d126b43f5c1cacb92d1a630e50904ce63306b352444149925acfa`, 1.368.011 byte, deterministik.
- **verify-all penuh** (run `2026-12-07T160400078Z-21084`): **15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE**.
  - JSON `ok: true`, input harness tidak berubah.
  - A9 50/50, A10 46/191/63, A11 41/208 + mutan 4/4.
  - Exit code proses tidak tercatat (proses background terlepas saat sesi dimulai ulang); hasil dari JSON evidence.
- **Smoke local-dev:** Phase 1 85/0/1, Phase 2 60/0/1.
- **Privasi:**
  - penghapusan tertarget di sumber dan artifact: PASS (bukti struktural);
  - pembandingan hash langsung: BLOCKED oleh kontrol privasi;
  - pemindaian luas: NOT VERIFIED;
  - paparan historis (snapshot, riwayat git) tetap ada dan tidak diubah.
- **Insiden privasi sesi (tersamarkan):** nilai yang dihapus dua kali tampil di output tool sesi Claude Code. Nilai itu tidak ditulis ke repositori, dokumen, atau layanan eksternal. Retensi log tidak diverifikasi.
- **Pengamatan working tree (belum terselesaikan):** `docs/36P0A.md` (untracked) terlihat di awal sesi lalu hilang. Claude tidak pernah menyentuhnya.
- **Backlog audit konfigurasi:** 3 alamat `@gmail.com` di halaman HTML (`29-default-handler-Hc.js:301`, `34-mc6b-admin-page.js:2`). Belum diklasifikasikan dan tidak diubah.
- **Prasyarat rilis:**
  - pemilik memasang secret `MC_ALERT_EMAILS` dan mengonfirmasinya sebelum versi aplikasi P0A diaktifkan (`RELEASE_CHECKLIST.md` H4);
  - tanpa secret, penerima lama berhenti menerima email feedback dan peringatan kesehatan.
- **Pending / NOT RUN:** CI hosted, UAT browser pemilik, integrasi Git (approval eksplisit per langkah), produksi.
- **Usulan terpisah:** komentar `regression.yml`, `README.md:258` (usang sejak MCFITUR-35A), contoh jumlah di `CLAUDE.md` §17.
- **Berikutnya:** MCFITUR-36-P0B (encoder aset `Fn`) dan polling MCFITUR-36, keduanya belum dimulai.

## MCFITUR-36-P0B — Utilitas aset frontend `Fn` deterministik (7–8 Des 2026) — status **Ready for Review** (belum di-stage/commit; CI hosted dan Linux belum diverifikasi)

- **Branch:** `chore/mcfitur-36-p0b-frontend-asset-tooling` = `development` `ab0a995` (berisi P0A). Dokumen: `docs/MCFITUR-36-P0B-FRONTEND-ASSET-TOOLING.md`.
- **Baru:** `scripts/asset-fn.mjs` (`inspect`, `decode`, `digest`, `encode --check`, `encode --write`; built-in Node saja) dan `scripts/tests/asset-fn.test.mjs` (node:test, fixture sintetis).
- **Tidak berubah:** fragmen `Fn` asli, `build.mjs`, pipeline historis, registri divergensi/`reviewedAssets`, kebijakan verifikasi, CI, `.gitignore` (working copy `tmp/asset-fn/` sudah ter-ignore lewat `tmp/`).
- **Fn asli (metadata):** fragmen 492.940 byte; 246 chunk × 2000; gzip mtime 0 / flags 0 / XFL 2 / OS 10; terkompresi 368.582 byte; terdekode 1.202.342 byte, sha256 `1dfa6e81…0581a` (= digest `AE-ASSET-Fn`).
- **Determinisme:** Node v24.14.0 / zlib 1.3.1-e00f703 (Windows) merekompresi `Fn` asli menjadi byte identik; aset tidak berubah → byte fragmen dipertahankan. Linux: NOT VERIFIED.
- **Tes:** asset-fn 16/16 PASS (dua kali). Artifact `62b20468…acfa`, 1.368.011 byte (sama dengan P0A).
- **verify-all penuh** (run `2026-12-07T165857387Z-22244`, JSON `ok: true`): **15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE**. Run sebelumnya FAIL hanya karena file `scripts/` dibuat saat run berlangsung (fingerprint harness), bukan karena stage gagal.
- **Berikutnya:** approval integrasi Git P0B, lalu MCFITUR-36 (polling) memakai alur di dokumen P0B.

## MCFITUR-36 — Polling forum & Hari H sadar-visibilitas (8 Des 2026) — status **Waiting for Approval** (belum di-stage/commit; gerbang wajib belum hijau: HC25/HC26 menunggu persetujuan; UAT browser belum)

- **Branch:** `perf/mcfitur-36-visibility-aware-polling-v2` dari `development` `9ea1824`. Toolchain: Node v24.14.0 / zlib 1.3.1-e00f703 (nvm-windows, tanpa `nvm use`; checksum `node.exe` cocok dengan SHASUMS256 resmi). Dokumen: `docs/MCFITUR-36-VISIBILITY-AWARE-POLLING.md`.
- **Konteks:** pekerjaan sesi sebelumnya (tidak di-commit) hilang saat pindah laptop; implementasi **direkonstruksi** dari baseline P0B. Nilai hash historis sesi itu tidak dipakai sebagai target.
- **Baseline P0B (sebelum perubahan):** artefak `62b20468…acfa` (1.368.011 byte), Fn `1dfa6e81…`; verify-all run `2026-12-08T072925772Z-26300`: 15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE.
- **Aplikasi (frontend saja):** `src/legacy/11-asset-Fn-app-js.js` — helper `mc36Poll/mc36Ok/mc36Run/mc36Tick/mc36Resume`; forum (45 s) dan Hari H (20 s) tanpa request saat tab tersembunyi, satu refresh saat kembali bila tick terlewat, single-flight, respons Hari H basi dibuang. Notifikasi, ping, backend, otorisasi, Notion, KV tidak berubah.
- **Kandidat yang disetujui:** Fn `afc910c1…33d4` (1.203.454 byte), fragmen `c68041a9…97ca7`, artefak `58074722…0fa9` (1.368.637 byte; build berulang identik).
- **Harness (persetujuan `MCFITUR-36-PHASE-3-RECONSTRUCTION-OWNER-APPROVAL`):** baru `alat-uji/mcfitur36/` (`test-polling.mjs`, `evidence.mjs`, `.gitignore`); diubah `alat-uji/mcfitur34/frontend.mjs`, `test-regression.mjs`, `test-known-issues.mjs`, `known-issues.json` (CH-01 → `resolved-pending-browser`), `historical-only.json` (HC02/07/10/14/17/22 + `reviewedAssets.Fn`), `scripts/verify-all.mjs`, `scripts/tests/transition.test.mjs` (T5.7). Tanpa A12; `MANDATORY_STEPS` tidak berubah.
- **Tes fokus (A5):** 25/25 skenario, 48/48 cek, mutan 6/6 (SIMULASI). A5 total 34/34 skenario, 156 cek.
- **verify-all penuh** run `2026-12-08T084026274Z-2480`: **14 PASS, 1 FAIL (A4), 0 NOT RUN, 1 NOT APPLICABLE**. Track H tetap (H3 666/0/23). A4: 556 lulus + 9 divergensi terdeklarasi + **2 gagal** (`test-t5.mjs:284` jumlah listener, `test-t5.mjs:285` teks interval forum) — belum terdaftar, menunggu persetujuan HC25/HC26. A8 N22 PASS kembali (penyebab: crash A5). A9 51/51, A10 46/46, A11 41/41.
- **Smoke local-dev:** Fase 1 85/0/1 NOT VERIFIED, Fase 2 60/0/1 NOT VERIFIED (artefak kandidat, byte-identik).
- **CH-01:** RESOLVED — SIMULATION VERIFIED (BROWSER PENDING); UAT browser pemilik belum dilakukan (daftar periksa di dokumen MCFITUR-36 §9).
- **Dokumentasi lain:** `CLAUDE.md` §17 — hitungan stage wajib dikoreksi (sejak P0A: 15 PASS). `AGENTS.md` (untracked, salinan CLAUDE.md) tidak disentuh. Notion belum diperbarui.
- **Berikutnya:** persetujuan HC25/HC26 → registrasi + deklarasi → verify-all 15/0/0/1 → UAT browser → approval integrasi Git (commit, push, PR ke `development`).

## MCFITUR-36 — Penyelesaian Fase 3 (8 Des 2026) — status **Ready for Testing** (verifikasi otomatis selesai; UAT browser, CI hosted, integrasi Git dan produksi tertunda)

- **Persetujuan:** `MCFITUR-36-PHASE-3-HC25-HC26-OWNER-APPROVAL` (HC25, HC26, desain (a) `AE-POLLING-LIFECYCLE`).
- **Registry (`alat-uji/mcfitur34/historical-only.json`):** asersi HC25 (`test-t5.mjs:284`, jumlah listener) dan HC26 (`test-t5.mjs:285`, teks interval forum) didaftarkan (`pinned-historical-comparison`, `count` 1, ekuivalen `AE-POLLING-LIFECYCLE`) + 2 deklarasi divergensi. Total deklarasi 11 (3 MCFITUR-35A + 8 MCFITUR-36), semuanya valid.
- **Ekuivalen baru `AE-POLLING-LIFECYCLE`** (`alat-uji/mcfitur34/active-equivalents.mjs`, berjalan di A4, independen dari A5): cek sumber (listener = referensi + 1 `visibilitychange`/`mc36Resume`, semua situs listener referensi tetap, forum `45e3` + POST awal, Hari H `2e4`, notifikasi/ping tidak berubah; tanpa helper → harus identik dengan referensi) + run baru `alat-uji/mcfitur36/test-polling.mjs` pada artefak yang sama (run id unik, bukti di temp OS lewat `MC36_POLLING_OUT`, divalidasi `pollingEvidenceErrors`, S01/S02/S09/S13 wajib). Uji negatif satu kali (8 mutasi + artefak salah) semuanya FAIL; referensi dan kandidat PASS.
- **Lainnya:** `scripts/verify-all.mjs` ekuivalen 9 → 10, `MC36_POLLING_OUT` dibersihkan dari env anak; `test-polling.mjs` mendukung `MC36_POLLING_OUT`.
- **verify-all penuh** run `2026-12-08T090242322Z-26300` (Node v24.14.0 termasuk child process): **15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE**. H3 666/0/23; A4 556 lulus + 11 divergensi terdeklarasi / 0 gagal / 20 skip, ekuivalen 10/10, semua deklarasi terpakai dan `historicallyReverified`; A5 34/34 / 156 cek / network tak terduga 0, polling 25/48/6; A6 101; A7 8+1+1 (CH-01 BROWSER PENDING); A8 30/30; A9 51/51; A10 46/46; A11 41/41.
- **Identitas tidak berubah:** fragmen `c68041a9…`, Fn `afc910c1…`, artefak `58074722…` (1.368.637 byte). Sumber aplikasi tidak disentuh di fase ini.
- **Tertunda:** UAT browser pemilik (dokumen MCFITUR-36 §9, perintah local-dev + DevTools), CI hosted, integrasi Git (dengan persetujuan; `AGENTS.md` dikecualikan), snapshot rilis/deployment (persetujuan pemilik), Notion. NOT VERIFIED: E7, A37, determinisme encode Linux, browser nyata/ponsel, penghematan produksi. Ditunda: MCFITUR-35B, 37, 37A, 38.

## MCFITUR-37A — Keandalan pengiriman digest (8 Des 2026) — status **Blocked** (implementasi + tes selesai; gerbang wajib menunggu approval perluasan AE-NOTIF-READS; belum di-stage/commit)

- **Branch:** `fix/mcfitur-37a-digest-delivery-reliability` dari `development` `d048ad3` (baseline artifact `58074722…`, verify-all baseline run `2026-12-08T113010489Z-7240`: 15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE). Dokumen: `docs/MCFITUR-37A-DIGEST-DELIVERY-ANALYSIS.md` (Phase 0–1), `docs/MCFITUR-37A-DIGEST-DELIVERY-RELIABILITY.md` (Phase 2).
- **Approval:** `MCFITUR-37A-PHASE-2-OWNER-APPROVAL` (Design A+B: kirim dulu, cleanup per hasil, isolasi per penerima, baca ulang sebelum cleanup, penekanan hanya bila eksplisit; counter `sendFail`/`deleteFail`).
- **Aplikasi:** hanya `Qn` di `src/legacy/14-legacy-t.js` (sebelum: sha256 `4ba59c5a…`, sesudah `16ff7fa4…`). Kandidat `dist/worker.js` `306a2c569208dbaebb3020e481a33f16750a9d001cc3773919e8beac0ae3bac3` (1.371.268 byte, build berulang identik). Tanpa kunci/format/TTL baru; `Ze`, `Xn`, `Q`, handler cron tidak berubah.
- **Harness:** baru `alat-uji/mcfitur35a/digest-reliability.mjs`, `gmail-model.mjs`; diubah `test-notif-integrity.mjs` (C07 ekspektasi aktif baru, section F2 + `MUT-37A-mutants`, allowlist privasi), `evidence.mjs` (`DIGEST_37A_REQUIRED`), `resource-expectations.json` (section `mcfitur37a`, nilai dasar tetap), `alat-uji/mcfitur34/resource-baseline.json` (`cronDailyDigest.kvReads` budget 38 → 53), `scripts/verify-all.mjs` (A10 83/341), `scripts/tests/transition.test.mjs` (T5.5 +2 kasus). Alat analisis `alat-uji/mcfitur37a/` (bukan stage).
- **Tes fokus:** 36 skenario baru / 140 cek PASS; 9/9 mutan terdeteksi; 23/36 skenario gagal pada artifact baseline (bukti diskriminasi). A10 total 83/83, 341 cek, 63 asersi resource.
- **Resource (mock):** jalur normal +1 baca ulang per penerima + 1 baca ulang indeks (28 penerima: 58 → 87 get); put, delete, Gmail tidak bertambah.
- **verify-all kandidat** run `2026-12-08T122220373Z-16168`: **13 PASS / 2 FAIL (A4, A9) / 0 NOT RUN / 1 NOT APPLICABLE**. H3 666/0/23 tetap. Kedua kegagalan berasal dari satu blocker: ekuivalen AE-NOTIF-READS (HC24) mengunci jumlah `.MC_KV.get(` dan ekspektasi runtime cron pra-37A. Tidak diubah tanpa approval; usulan perluasan presisi di dokumen Phase 2 §9.
- **Tetap:** CH-01 BROWSER PENDING; MCFITUR-35B ditunda; MCFITUR-37/38 terpisah; Notion belum diperbarui.

## MCFITUR-37A Phase 3 — penyelesaian gerbang (8 Des 2026) — status **Implementation in Progress** (verify-all penuh belum selesai; belum di-stage/commit)

- **Approval:** `MCFITUR-37A-PHASE-3-OWNER-APPROVAL`. Kandidat tetap `306a2c56…` (1.371.268 byte); aplikasi tidak diubah.
- **AE-NOTIF-READS:** profil `mc37a` diikat ke sha256 badan `Qn` yang direview dan struktur baca persisnya
  (`alat-uji/mcfitur35a/digest-profile.mjs`). Aturan pra-37A dan kanonik tidak berubah. Runtime memakai ekspektasi
  `mcfitur37a` yang divalidasi terhadap nilai dasar.
- **T3.16:** +4 mutan 37A, total 10/10 ditolak. Tes transisi 51/51.
- **Review kontrak:** +6 skenario. A10 89/89, 362 cek, 63 asersi resource.
- **Teks:** rationale `digestDelivery` diperjelas (tanpa klaim exactly-once).
- **verify-all penuh dihentikan sistem (memori)** setelah A8. Lulus: H1–H4 (H3 666/0/23) dan A1–A8, termasuk
  **A4 0 gagal, ekuivalen 10/10**. A9–A11 dan P1 belum jalan dalam run penuh. Perlu diulang.
- Detail: `docs/MCFITUR-37A-DIGEST-DELIVERY-RELIABILITY.md` §10.

## MCFITUR-37A — verifikasi akhir (8 Des 2026) — status **Ready for Git Integration** (belum di-stage/commit)

- **Approval:** `MCFITUR-37A-FINAL-VERIFICATION-OWNER-APPROVAL`.
- **verify-all penuh** run `2026-12-08T134639428Z-12672` (Node v24.14.0): **15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT
  APPLICABLE**, `ok: true` (exit code 0 disimpulkan dari `report.ok` dan logika `process.exit(report.ok ? 0 : 1)`, tidak diamati langsung), `inputsUnchanged: true`.
  - H3 666/0/23; A4 ekuivalen 10/10; A6 101; A9 51/51; A10 89/89 dan 362 cek; A11 41/41.
- **Artifact:** `306a2c56…` (1.371.268 byte).
- **Evidence:** A10 dan A11 terikat ke run dan artifact; digest 37A 42/161; mutan 9/9.
- **Tetap:** CH-01 browser-pending; MCFITUR-35B ditunda; risiko sisa sesuai dokumen Phase 2 §4. Detail:
  `docs/MCFITUR-37A-DIGEST-DELIVERY-RELIABILITY.md` §11.

## MCFITUR-37 — Optimasi pengiriman email, Alt 1 (8 Des 2026) — status **Ready for Testing** (belum di-stage/commit)

- **Branch:** `perf/mcfitur-37-email-delivery-optimization` dari `development` `2dee90c`.
  - Baseline: `306a2c56…`, verify-all run `2026-12-08T143208082Z-17556`, 15/0/0/1, exit 0.
- **Analisis:** `docs/MCFITUR-37-EMAIL-DELIVERY-ANALYSIS.md` mendaftar 9 pemanggil `Ze`. Keputusan owner ada di §13
  (Alt 1, tanpa Alt 2, `mcDeadline` ke MCFITUR-38, paket Paid, properti `status`).
- **Aplikasi:**
  - `Ze`: pre-cek token sekali; tanpa fallback setelah batch 401/403; loop single berhenti di 401/403/429.
  - `n()` di `Da`: error membawa `status`, teks tetap.
  - Kandidat `0404e2f8e3aa3eeebc5768a835c27adfa6b45df96a91aafc5d1589c9fb163f75` (1.372.565 byte).
- **Hasil (mock):**
  - jalur normal identik;
  - token gagal: 29 → 1 request token, 59 → 31 get KV;
  - batch 401/403: 29 → 1 request;
  - kuota habis: 43 → 22 dan 82 → 3 request;
  - jumlah terkirim, gagal dan duplikat sama.
- **Tes:**
  - A10 + F3: 23 skenario, 85 cek, mutan 6/6; daya beda 7/23 gagal pada baseline.
  - verify-all run `2026-12-08T150223790Z-6220`: **15/0/0/1, exit 0**; A10 113/453.
- **Detail:** `docs/MCFITUR-37-EMAIL-DELIVERY-OPTIMIZATION.md`.

## MCFITUR-37 Phase 3 — koreksi klasifikasi (8 Des 2026)

- Approval: `MCFITUR-37-PHASE-3-TARGETED-CORRECTION-OWNER-APPROVAL`.
- Backup kandidat Phase 2 dan evidence: `tmp/mc37-phase3-recovery-20261208/`. Hash kandidat yang dipulihkan `0404e2f8e3aa3eeebc5768a835c27adfa6b45df96a91aafc5d1589c9fb163f75`.
- `Ze` membedakan kegagalan global dari 403/429 yang tidak diketahui melalui alasan terstruktur yang dibatasi. Hasil ambigu tetap memiliki risiko duplikat; daftar sembilan pemanggil dan batas pengujiannya ada pada dokumen optimasi.
- `Qn` tetap sha256 `16ff7fa4ba7dfb77b8a966b6d68eb127a8d4623764325eb38f0dfc7228ea0224`. Tes terfokus kandidat: 127 skenario / 531 cek, termasuk mutasi 37 dan 37A. Verify-all penuh run `2026-12-08T153928423Z-6420`: 15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE, exit 0; H3 666/0/23, A10 127/531, A11 41/41. Evidence terikat kandidat dan `inputsUnchanged: true`.
- Kandidat saat ini `50431573703b306a61113a2007f29087d3658a0ee48202ed6e90a43c0743098b`, 1.373.652 byte. Belum ada stage, commit, push, rilis, deploy atau perubahan Notion.
- CH-01 browser-pending; 35B dan finance tetap ditunda. Perbedaan contoh jumlah tahap `AGENTS.md`/`CLAUDE.md` adalah item handover; kebijakan aktif tetap sumber kebenaran.

## 9 Des 2026 — MCFITUR-37 Phase 3.1

- `MCFITUR-37-PHASE-3.1-TOKEN-RECOVERY-OWNER-APPROVAL`: mock jam terkontrol mereproduksi 401 yang menghentikan pemulihan token; `Ze` kini meneruskan 401 sesuai baseline, tanpa mengubah `Da`. Token awal gagal tetap satu permintaan untuk 28 penerima; tidak ada Gmail request.
- Tes terfokus 131/131 skenario, 552/552 cek. Gerbang penuh `2026-12-08T212254908Z-32752`: 15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE, exit 0; H3 666/0/23, A10 131/131. Input 110 tidak berubah; policy dan isolasi tanpa error.
- Artifact `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`, 1.373.610 byte. Detail dan keterbatasan: `docs/MCFITUR-37-EMAIL-DELIVERY-OPTIMIZATION.md` Phase 3.1. Tidak ada stage, commit, push, release, deployment atau update Notion; integrasi Git menunggu persetujuan berikutnya.

## 9 Des 2026 — MCFITUR-38 analisis konkurensi

- Branch `docs/mcfitur-38-concurrency-analysis` dari `development` `3034bf457e0183d48a2fdc53d11c09b46828fb14`. PR #28 merged dan hosted `verify-all (generated artifact)` sukses; API menunjukkan development tanpa branch protection klasik maupun ruleset efektif. Status review independen tidak terverifikasi.
- Analisis dan prioritas, bukti mock, keterbatasan, roadmap dan usulan ekstraksi MCFITUR-39: `docs/MCFITUR-38-CONCURRENCY-ANALYSIS.md`. Lost update proyek/notifikasi dan race digest/cron yang direproduksi dibedakan dari risiko indeks dan `mcDeadline` yang disimpulkan dari kode. Tidak ada mitigasi, perubahan aplikasi, baseline atau kebijakan tes.
- Artifact sebelum dan sesudah perubahan dokumentasi: SHA-256 `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`, 1.373.610 byte. Tidak ada tes regresi penuh baru untuk analisis dokumentasi. CH-01 tetap browser-pending; 35B deferred. Tidak ada stage, commit, push, release, deployment atau perubahan Notion.

## 9 Des 2026 — MCFITUR-39A pemisahan fragmen URL proyek

- Persetujuan `MCFITUR-39A-OWNER-APPROVAL`; branch `refactor/mcfitur-39a-project-fragment-extraction` dari `development` `f13c8e9` setelah PR #30 merged dan CI hosted lulus. `mcPjU` dipindah byte demi byte dari awal `15-mcpj-project-helpers.js` ke `15-mcpj-url.js`; manifest build menempatkan fragmen baru tepat sebelumnya. Fragmen tetap satu script global, bukan ES module independen.
- Dua build independen dan artifact aktif sama secara biner dengan baseline: SHA-256 `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`, 1.373.610 byte; provenance memakai 37 fragmen baru.
- Verifikasi penuh `2026-12-09T012204036Z-32724`: 15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE, exit 0; H3 666/0/23, A10 131/131 dan 552 cek; inputsUnchanged true, tanpa error policy/isolasi. Lihat `docs/MCFITUR-39A-PROJECT-FRAGMENT-EXTRACTION.md` untuk dependensi, batasan dan rollback. Tidak ada stage, commit, push, deployment atau update Notion.

## 9 Des 2026 — MCFITUR-41 PoC esbuild terisolasi

- Persetujuan `MCFITUR-41-REVISED-BASELINE-OWNER-APPROVAL`, `MCFITUR-41-PHASE-3-OWNER-APPROVAL`, dan `MCFITUR-41-PHASE-4-OWNER-APPROVAL`. Sumber aktif pasca-revert `fbe9169` digunakan; MCFITUR-40 tidak dipulihkan. `mcPjU` diturunkan deterministik dari fragmen aktif ke modul eksperimen, dibundle dengan esbuild 0.28.2 tanpa mengubah build produksi.
- Baseline `dist/worker.js` 1.373.610 byte, SHA-256 `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`; bundle eksperimen 1.323.347 byte, SHA-256 `944e47ea6ecccd8427219754c80ff5ab2d78bdab54c3d05ef02ec593f4dcd191`. Output berbeda 50.263 byte; bukan artefak produksi.
- Owner menjalankan build/verifikasi awal dan fase 3: diferensial 13 PASS / 0 FAIL; workerd PASS, preflight PASS, seed sintetis dan egress aplikasi tak terduga 0; exit code 0 dilaporkan owner. Hash artefak dan seluruh 10 input masing-masing laporan cocok saat review. Laporan tidak memuat run ID, timestamp atau exit code internal. Gate produksi sebelumnya `2026-12-09T080737374Z-3180`: 15 PASS / 0 FAIL / 0 NOT RUN / P1 NOT APPLICABLE pada checkout bersih sebelum pekerjaan eksperimen; bukan evidence rilis untuk working tree sekarang.
- Cakupan dan risiko: full active regression pada bundle, migrasi assertion yang bergantung format, browser UAT, integrasi nyata, scheduled di workerd, isolasi jaringan lengkap, dan reproduksibilitas Windows–Linux belum diverifikasi. Kesetaraan diferensial tidak membuktikan kebenaran; konkurensi dan risiko pengiriman notifikasi tetap ada. Proposal CI hanya dokumen `scripts/experiments/esbuild/CI-PROPOSAL.md`; belum mengubah workflow CI. Adopsi bundler produksi NO-GO; MCFITUR-42 sebatas evaluasi lanjutan memerlukan persetujuan ruang lingkup baru. Tidak ada commit, push, deployment atau update Notion.

## 9 Des 2026 — MCFITUR-42A CI esbuild lintas platform

- Persetujuan `MCFITUR-42A-OWNER-APPROVAL`; baseline checkout `d9968c5` telah memuat MCFITUR-41, branch `ci/mcfitur-42a-esbuild-cross-platform`. Workflow eksperimen baru menjalankan Linux dan Windows secara terpisah; `regression.yml` dan pipeline produksi tidak diubah.
- Runner evidence mencatat run ID/attempt, nonce, waktu, commit/tree, identitas input, versi, hash/ukuran artefak, exit subprocess dan hasil skenario; laporan lama dibersihkan sebelum run. Job pembanding menolak metadata hilang, ganda, stale, gagal, salah identitas atau berbeda hash. Hanya metadata sintetis yang diunggah. Tes negatif dan perintah pemilik ada di `scripts/experiments/esbuild/CI-42A.md`.
- Implementasi dan dokumentasi disiapkan; belum ada build, tes atau hosted CI fase 42A yang dijalankan oleh agen. Reproduksibilitas lintas platform dan operasional workflow masih NOT VERIFIED. Adopsi bundler produksi tetap NO-GO; gate produksi dan batas isolasi jaringan tidak berubah. Tidak ada deployment atau perubahan Notion.

## 9 Des 2026 — DX-01 developer experience dan handover

- Persetujuan `DX-01` dari pemilik; branch `chore/dx-01-developer-experience` dari `origin/development` setelah fetch. Root `package.json` privat menambahkan alias yang mendelegasikan ke alat yang ada tanpa dependency atau lockfile. Panduan developer dan serah terima produksi ditambahkan; README dan panduan terkait diperbarui agar mengikuti kebijakan gate aktual.
- Deploy rilis stabil dilaporkan berhasil oleh pemilik; kecocokan file lokal dengan versi Cloudflare aktif dan browser UAT belum diverifikasi pada fase ini. MCFITUR-42B tetap pada branch checkpoint terpisah; 42C/42D ditunda dan adopsi bundler produksi NO-GO.
- Belum ada build, tes, instalasi, akses produksi, commit, push, merge atau deployment yang dijalankan untuk DX-01. Verifikasi alias, gate penuh dan release check menunggu eksekusi pemilik. Rollback perubahan DX-01 melalui revert perubahan dokumentasi dan root `package.json`; tidak ada perubahan aplikasi atau artefak rilis.

### REL-01 — kandidat menunggu persetujuan divergence

Mark-as-read semula dapat melaporkan sukses ketika KV gagal menulis; kandidat membedakan data tidak tersedia, rusak, dan hasil tulis tidak pasti, tanpa retry atau perubahan format KV. Frontend menampilkan kegagalan tanpa mengubah badge secara optimistis. Target jalur berubah adalah satu baca dan paling banyak satu tulis notif KV, tanpa tambahan Notion; belum diukur. Build, tes, UAT, verifikasi resource dan digest dalam artefak belum dijalankan. Race lost-update proyek, tugas, forum, notifikasi dan digest tetap belum terselesaikan. Rollback: kembalikan hanya perubahan REL-01 ke baseline `972ec17`; rollback kode tidak memulihkan data yang telah hilang. Divergence dan digest kandidat belum disetujui.

**Tindak lanjut evidence pemilik:** pemilik melaporkan suite khusus REL-01 27 skenario, 0 gagal, exit 0; output saat itu belum mencatat identitas artefak atau run ID, jadi ikatannya ke artefak belum terbukti oleh output tersebut. Pemilik juga menjalankan `npm run test:notifications`: 137/137 skenario, 571/571 cek, 9 workload dan 63/63 asersi resource, exit 0. Evidence lokal `notif-integrity-results.json` mencatat artifact SHA-256 `d7ad63b269467edbbee3596bd9bb0dbb8ae7c676b57822dbc94b7c9d33a08e7c`, runId null (standalone). Inspeksi read-only saat ini mendapati artifact tersebut identik dengan gabungan fragmen sumber saat ini; Fn decoded SHA-256 `27c46ef57f6ce7c718e09aed6ddcda7ae9414719dc5a27abc13e79b877ad1966`. Itu bukan bukti gate penuh; perbandingan resource baseline, UAT browser dan persetujuan divergence/digest masih tertunda. Perubahan evidence dan integrasi A10 baru draft, belum diaktifkan.

**Koreksi review independen:** reviewer melaporkan empat kasus resource mock identik pada kandidat sebelumnya, termasuk KV total/notifikasi, Notion dan API eksternal. Fn kemudian diubah: toast hanya untuk aksi eksplisit, operasi background tidak memunculkan toast; digest kandidat baru `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa` belum disetujui atau diuji. Correctness suite kini 26 skenario, karakterisasi race opsional dan tidak mengharuskan defect tetap ada. Draft HC02 dan integrasi A10 menunggu review; gate penuh dan UAT belum dijalankan. Klasifikasi log/admin alert (L1), normalisasi email notifikasi dan perilaku viewAs ditunda; tidak ada perubahan pada area tersebut. Risiko lost update tetap terbuka.

**Aktivasi kebijakan REL-01:** maintainer manusia menyetujui kandidat dan dua diff secara tertulis di [Issue #42](https://github.com/megapangastuti/muamalah-circle-MIS-new/issues/42), setelah review teknis independen APPROVE bersyarat. Identitas yang dicocokkan: Fn `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa`, Worker `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277`, proposal historis `5e9b6dd2456e78237e980bbf1461ccc3df4721352676fb7c426adb8cb66025cf`, proposal A10 `127df786f36aa476d43b3e9dec44b38365813dc80cd61a1905d1fd52c30ed5d7`. Kedua diff diaktifkan setelah `git apply --check`; approval historis dan baseline tetap. Bukti lulus sebelumnya adalah untuk kandidat terdahulu; perbandingan resource, tes fokus/negatif, gate penuh, browser UAT, review PR dan CI pada kandidat final masih menunggu. Tidak ada deployment atau aktivasi validator hardening.

**TEST-01 — ditunda:** pada run `2026-12-09T233248293Z-21452`, evidence A4 `alat-uji/mcfitur34/work/legacy-dist.json` tertimpa fixture negatif A9 yang memakai path dan run ID sama, tetapi artefak/registry berbeda. Run ID saja tidak cukup mengidentifikasi evidence dan dapat menyebabkan pembaca memakai hasil fixture untuk kandidat utama. Usulan fase terpisah: path evidence terisolasi per tahap/fixture dan validasi identitas artifact, registry serta run ID; belum diimplementasikan. Output A4 pada `verify-all.json` tetap menyimpan ringkasan kegagalan saat tahap berjalan.

**Koreksi A4 diaktifkan — verifikasi pemilik tertunda:** review teknis independen APPROVE; persetujuan tambahan maintainer tercatat pada [komentar Issue #42](https://github.com/megapangastuti/muamalah-circle-MIS-new/issues/42#issuecomment-7572353551). Proposal `REL-01-A4-REVISED-PROPOSED.diff` SHA-256 `6a93d58ff2065cc0ad42dde84181dee3b631610f12a6faec4465e68140968f32` diterapkan setelah pemeriksaan hash dan `git apply --check`. Hash hasil LF: `active-equivalents.mjs` `5b4e2afffa964e587270887c102b3bd8215d758ba0911af0d711a3a4885decfa`; `rel01-seen-behavior.mjs` `38b8138ea2d3cebc14e0a47d63da25441dd2a1a309de44b913c5a7e9bcaccdd0`; `transition.test.mjs` `7e0cc98907a80bb378ad3c9134d16100bc642d170b2a39d38aac9be8102e7d36`; `verify-all.mjs` `23c971b8f84c67643309264caa79d78491f779a8b0b77ce4f57685eda929068b`. Worker dan Fn tetap `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277` dan `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa`. Fallback string historis dapat terpicu oleh teks di dead code; hardening dan cakupan negatif tambahan ditunda ke TEST-01 bersama isolasi evidence. Tidak ada tes, build, commit atau deployment pada aktivasi ini.

**Engineering Gate REL-01 lulus — verifikasi pemilik akhir tertunda:** run pemilik `2026-12-10T021326548Z-2440`, Node v24.14.0, 776,9 detik: 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE. Artifact `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277`; Fn `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa`. H3 666/0/23; A4 556 PASS + 11 divergence diterima, 0 gagal, 20 skip, equivalents 10/10; A5 34/34 dan 156 cek; A6 101 asersi; A9 53/53 termasuk T3.6b; A10 137/137, 571 cek, 63 asersi resource, REL-01 26/26; A11 41/41, 208 cek dan 4/4 mutan. Owner melaporkan perilaku terintegrasi lulus dengan mutan guard ditolak. Evidence utama `alat-uji/mcfitur34/work/verify-all.json` mencatat `ok: true`, `inputsUnchanged: true`, 127 input dan tanpa policy/isolation errors; salinan lokal ignored disimpan di `tmp/rel01-evidence-2026-12-10T021326548Z-2440/`. A9 dan A4 divalidasi di dalam run, bukan dari `legacy-dist.json` yang ditimpa fixture TEST-01. Working tree saat run tidak bersih; evidence ini belum memenuhi syarat release checkout bersih. File input terpilih yang diperiksa memiliki hash yang disetujui dan mtime sebelum run; laporan tidak menyimpan digest setiap file, jadi tidak membuktikan secara mandiri semua input tetap sama setelah run. Perbandingan resource akhir dan UAT browser belum ada evidence. Tidak ada deploy atau verifikasi produksi. Setelah REL-01 di-merge, mulai ARCH-01 dari development terbaru yang stabil; TEST-01 dikerjakan bertahap sesuai kebutuhan modularisasi, bukan pada branch ini.

**Laporan pemilik untuk kandidat akhir:** pemilik menyatakan perbandingan resource final dan UAT browser lulus. Rincian hasil dan identitas evidence belum tersedia untuk diperiksa secara independen. CI dan review independen pada PR tetap diperlukan.

## ARCH-02A — ekstraksi fisik mcSHash (10 Des 2026)

Tujuan: memisahkan satu fungsi hash murni tanpa mengubah Worker. Sebelumnya `35-mc8-welcome-popup.js` memuat inisialisasi, `mcSHash` dan logika sambutan; sekarang urutan build adalah `35-mc8-initialization.js`, `35-mc8-hash.js`, lalu `35-mc8-welcome-popup.js`. `mcSHash` hanya memakai argumen string dan built-in JavaScript; `mcSGet` tetap memanggilnya dalam scope global yang sama. Ini ekstraksi fisik, belum merupakan batas ES module independen; urutan inisialisasi dan coupling global tetap ada.

Baseline `7bf7ffa`: 37 fragmen, manifest SHA-256 `250a1db1e4bbcfabb45eb8848a51ca362c8bebcdada451d7ac0d37c6fa817aaa`, fragments digest `5945639fc2b4b8862f4c2637930df6d1f00507a28a947031f576e6a4ebc2ba75`. Kandidat: 39 fragmen, manifest `187352cecbeb74ca4fd2dcbf386866f44e0f303ae1f2d3928069c8d8478087ef`, fragments digest `40329a5a33de7606e65a97820dfd4eac6e8973f7d1ae8fd9074973e1ab6ba795`. Worker baseline dan kandidat dibandingkan langsung identik: 1.374.848 byte, SHA-256 `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277`; Fn decoded tetap `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa`.

Tes `scripts/tests/arch02a-mcshash.unit.test.mjs` (semula `arch02a-mcshash.test.mjs`; isi tidak berubah, SHA-256 `cbdb8cb3b9e02af599638d54bee63f3434d1df7d39c15fb3cfd32266523e13b2`) menjalankan fungsi fragmen aktual dalam VM untuk input kosong, ASCII, Unicode, determinisme dan nilai baseline: 4 PASS. Verifikasi artifact aktif 22 PASS / 0 FAIL. Build eksperimental belum dijalankan; identitas bundle yang dikunci sebelumnya `9aadaabb5a488f7fabd6e4c72209ee21aa155c02fdabd881eb7a6de2a2e45c7f`, 1.324.479 byte, harus diverifikasi CI. Gate penuh dan review pemilik masih menunggu. Rollback sebelum integrasi: kembalikan hanya file ARCH-02A ke baseline Git; sesudah integrasi: revert commit terkait dan build ulang. Tidak ada perubahan data, integrasi atau deployment.

**Urutan fragmen (L2):** urutan penggabungan Worker ditentukan hanya oleh daftar `build.fragments` di `src/legacy/manifest.json`, bukan oleh urutan abjad nama file. Tiga fragmen berprefiks `35-` digabung sebagai `35-mc8-initialization.js` → `35-mc8-hash.js` → `35-mc8-welcome-popup.js`, walaupun secara abjad `35-mc8-hash.js` berada sebelum `35-mc8-initialization.js`. Fragmen tidak diganti nama atau diurutkan ulang; urutan ini mempertahankan inisialisasi asli (`mcSPage`, `mcKCfgKeys.push`) sebelum deklarasi `mcSHash`.

**Evidence gate penuh (L1) — bukan run CI bersih:** run pemilik `2026-12-10T060911447Z-15500`, mode full: 15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE (P1); `ok: true`, `inputsUnchanged: true`. Artifact `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277`, source 39 fragmen, manifest `187352ce…`, fragments digest `40329a5a…`. A4: 556 PASS langsung + 11 divergence yang dideklarasikan, 0 kegagalan tak terselesaikan, 20 skip; equivalents aktif 10/10. A9 53/53. A10 137/137 (571 cek, 63 asersi resource), REL-01 26/26. Run ini dilakukan **sebelum** integrasi unit test ke CI, pada working tree tidak bersih (`clean: false`) di atas `7bf7ffa` dengan enam perubahan implementasi ARCH-02A; evidence ini bukan run CI pada commit dan tidak memenuhi syarat release checkout bersih.

**Review independen:** review teknis ARCH-02A menyatakan APPROVE (ekstraksi benar, Worker identik byte, Fn tetap). Temuan M1 (unit test tidak dijalankan otomatis), L1 (status gate di dokumen) dan L2 (urutan fragmen) ditangani atas persetujuan pemilik sebelum commit. Persetujuan teknis tidak menggantikan approval PR dari kontributor lain.

**Integrasi unit test (M1):** konvensi: setiap file langsung di `scripts/tests/` dengan akhiran `.unit.test.mjs` adalah unit test arsitektur cepat. `npm run test:unit` → `node scripts/run-unit-tests.mjs` menjalankan file tersebut dengan `node --test` bawaan Node (tanpa dependency); transition, identity, asset-fn, suite historis, regresi dan eksperimen tidak ikut. Tidak ada file yang cocok, tes gagal, error start atau signal → exit 1 (pembungkus diperlukan karena `node --test` dengan glob tanpa kecocokan keluar 0). `.github/workflows/regression.yml` menambah step "Unit tests (architecture)" sebelum step verify-all dalam job wajib `verify-all (generated artifact)`; step gagal menghentikan job. `MANDATORY_STEPS`, verify-all, pin, kebijakan dan baseline tidak berubah. Perubahan workflow belum berjalan di CI; review fokus menunggu.

## ARCH-02B dan ARCH-02C — keputusan batas konfigurasi (10 Des 2026)

ARCH-02B ditutup tanpa perubahan source: tidak ditemukan batch utilitas kohesif yang memenuhi batas keamanan dan identitas byte. Kandidat `W`/`va`/`xe`/`At`/`ca` ditunda ke modul formulir pengajuan dengan review validasi; `mc19Low`/`mc19Str`/`mc19WA`/`mc19Fill` ke modul notifikasi/survei dengan review isolasi penerima; `mcXH`/`mcXD` ke modul presentasi sertifikat dengan review escaping. Ini bukan ekstraksi utilitas yang selesai.

ARCH-02C: `Hc.fetch` dan `Hc.scheduled` memanggil `mcKApply`; fungsi itu membaca `kendali_db` dari KV, kemudian `mcKApplyMap`/`mcKReplace` mengubah referensi konfigurasi global dan mengosongkan cache `Pa` bila berubah. `mcKState` menyimpan timestamp dan peta pada scope isolate; request memakai interval 30 detik dan cron memaksa refresh. Registry `mcKCfgKeys` juga ditambah saat inisialisasi sambutan. Env, default dan override lain tersebar pada handler/integrasi. Perilaku aktual saat read gagal, fallback dan urutan override harus dikarakterisasi sebelum perubahan; tidak ada klaim bug produksi atau uji race pada fase ini.

Kandidat lanjutan: batas pembacaan dan resolusi override `kendali_db` untuk HTTP dan scheduled, dengan konfigurasi efektif serta dependensi diteruskan secara eksplisit. Awali dengan characterization mock atas default, override/tambah/hapus, refresh, force, KV gagal, cache dan request/cron yang saling tumpang tindih; pertahankan kontrak dan prioritas yang terukur. Pemisahan file byte-identical saja tidak menghilangkan mutasi global. Perubahan ke konfigurasi per request akan mengubah byte dan dapat mengubah lifecycle/otorisasi; perlu proposal rinci dan persetujuan terpisah sebelum implementasi. Bundler dan pipeline produksi tetap tidak berubah; rollback usulan melalui revert commit dan build ulang. ARCH-02C hanya asesmen dan dokumentasi, tanpa implementasi runtime atau tes regresi.

## ARCH-02D — batas dependensi dan PoC terisolasi

Strategi bertahap yang diusulkan: gunakan factory dengan dependensi eksplisit dan mock yang dapat diuji, kemudian pindahkan ke ES module asli setelah strategi build dan verifikasi disetujui. Fragmentasi fisik lebih lanjut ditunda bila hanya memindahkan kode tanpa mengisolasi dependensi. PoC `scripts/experiments/arch02d/kv-read-poc.mjs` menyuntikkan `readRaw` ke reader JSON ber-default; tes membandingkan kontraknya dengan fungsi `M` legacy untuk sembilan kasus, termasuk gagal baca dan binding hilang. PoC tidak terhubung ke Worker atau discovery unit wajib dan tidak menggantikan pembacaan strict `mc31MS`.

Native ES module produksi tetap ditunda: pipeline aktif menggabungkan fragmen dalam scope global dan urutan inisialisasi; bundling eksperimen mengubah format artefak. Checkpoint MCFITUR-42B masih incomplete/blocked: decoder A7 mengasumsikan bentuk baris Fn, runner regresi dan isolasi evidence belum lengkap, serta isolasi egress tingkat OS belum tersedia. MCFITUR-40 telah di-revert dan adopsi bundler produksi tetap NO-GO; perbedaan format bukan dengan sendirinya bukti regresi bisnis.

Usulan ARCH-03A: pilih satu pemanggil non-kritis, karakterisasi fallback dan operasi resource dengan KV mock, lalu review kontrak dan dependency wiring sebelum mengusulkan perubahan runtime; jangan migrasikan semua KV atau lifecycle konfigurasi sekaligus. Rollback usulan implementasi: revert commit dan build ulang; rollback kode tidak memulihkan data yang telah berubah.

**Usulan kebijakan verifikasi refaktor struktural — belum diaktifkan:** karakterisasi dan uji unit; perbandingan perilaku, error, otorisasi dan resource; gate wajib penuh pada kandidat; review identitas/provenance Worker dan bundle eksperimen; deklarasi historis hanya melalui prosedur review yang berlaku; review independen dan persetujuan manusia untuk perubahan relevan; serta referensi rollback. Tidak ada perubahan pin, baseline, mandatory gate atau kebijakan verifikasi pada fase ini.

## 10 Des 2026 — MCFITUR-43 popup check-in/check-out harian

Status **Ready for Testing** di branch `feature/mcfitur-43-daily-checkin-popup` (dari `development` `f3f5f62`); belum di-commit, belum di-deploy. Detail, keputusan pemilik, dampak sumber daya dan usulan review aset: `docs/MCFITUR-43-DAILY-CHECKIN-POPUP.md`.

- Diubah: `src/legacy/22-legacy-ms.js` (opsi `lite`/`pending` pada `checkin/today`, check-out susulan `?date=` maks 7 hari, pengingat in-app tanpa push/email), `src/legacy/11-asset-Fn-app-js.js` (kartu Beranda, popup wajib, urutan popup). Baru: `alat-uji/mcfitur43/test-checkin-popup.mjs`.
- Tes: MCFITUR-43 15/15 PASS. Gate penuh di macOS: 7 FAIL yang identik dengan `development` tanpa perubahan (lingkungan), kecuali satu kegagalan baru yang diharapkan: **AE-ASSET-Fn** (menunggu persetujuan manusia untuk `reviewedAssets.Fn` = `1920ccef…59d5`). CI Linux belum dijalankan.
- Blocker merge: persetujuan AE-ASSET-Fn oleh reviewer/pemilik (Claude tidak boleh menyetujui sendiri), CI hosted hijau, review kontributor lain.

## 11 Des 2026 — MCFITUR-44 tampilan baru halaman Feedback Website [MC-B03]

Status **Ready for Testing** di branch `feature/mcfitur-44-feedback-ui-table` (dari `development` `80dc14e`); belum di-commit, belum di-deploy. Detail, keputusan pemilik, dampak sumber daya dan digest aset: `docs/MCFITUR-44-FEEDBACK-UI.md`.

- Diubah: `src/legacy/11-asset-Fn-app-js.js` (`zl()` ditulis ulang + `mc44Css()`, catatan "Yang baru" v44), `src/legacy/33-mc6-control-center.js` (label versi MCFITUR-44). Baru: `alat-uji/mcfitur44/test-feedback-ui.mjs`. Server, API, hak akses dan skema Notion tidak berubah.
- Tes: MCFITUR-44 8/8 PASS, MCFITUR-43 20/20 PASS, unit 4/4 PASS, local-dev smoke 0 FAIL. Gate penuh di macOS: 9 PASS / 6 FAIL, identik dengan `development` di mesin yang sama; `AE-POLLING-LIFECYCLE` PASS; kegagalan terkait perubahan hanya **AE-ASSET-Fn** (menunggu persetujuan manusia, digest kandidat `6b1a7f57…63ef`). CI Linux belum dijalankan.
- Blocker merge: persetujuan AE-ASSET-Fn oleh reviewer/pemilik, CI hosted hijau, review kontributor lain. Dokumentasi Notion belum diperbarui.

## 11 Des 2026 — MCFITUR-45 Struktur Komunitas per proyek [MC-U04], Lihat sebagai [MC-A08], tim landing page

Status **Ready for Testing** di branch `feature/mcfitur-45-struktur-per-proyek` (di atas MCFITUR-44 `5364d4c`, karena aset Fn yang sama; PR #53 harus digabung dulu). Belum di-commit, belum di-deploy. Detail: `docs/MCFITUR-45-STRUKTUR-PER-PROYEK.md`.

- Diubah: `src/legacy/11-asset-Fn-app-js.js` (`gl()` dan `No()` ditulis ulang, helper `mc45*`, catatan "Yang baru" v45), `src/legacy/24-mc23-mc27-sections.js` (volunteer di tim landing = "Volunteer"), `src/legacy/33-mc6-control-center.js` (label versi MCFITUR-45), `alat-uji/mcfitur44/test-feedback-ui.mjs` (label versi ≥ 44). Baru: `alat-uji/mcfitur45/test-struktur-per-proyek.mjs`.
- Sumber daya: +1 `GET /api/projects` per buka halaman Struktur / Lihat sebagai (cache browser 5 menit); tanpa tulis KV atau request Notion baru.
- Tes: MCFITUR-45 4/4, MCFITUR-44 8/8, MCFITUR-43 20/20, unit 4/4 PASS. Gate penuh di macOS 9 PASS / 6 FAIL, identik dengan MCFITUR-44 (gzip macOS). Digest Fn kandidat `b2624112…44b8` menunggu persetujuan AE-ASSET-Fn. Uji browser lokal dan CI Linux belum dijalankan.
- Revisi (permintaan pemilik): daftar panjang dibuat ringkas — kotak anggota berdampingan, batas tampil 6/12/6 dengan "＋ N lainnya", tab per proyek di Struktur, tombol filter di Lihat sebagai; pencarian tetap menampilkan semua hasil. MCFITUR-45 6/6 PASS; pratinjau visual statis (bukan local-dev) di 1440 px dan 375 px. Digest Fn kandidat kini `d49d53d9…dc59`.
- Uji browser local-dev (Koordinator, data fiktif): Struktur, Lihat sebagai (filter, Lihat/Kembali), data tim landing dan tampilan 375 px berfungsi. Dua perbaikan: status proyek dikeluarkan dari judul kartu (kode ID board tidak lagi ikut berubah saat status berubah) dan chip ID board dibatasi lebar kartu. Tes MCFITUR-45 6/6, 44 8/8, 43 20/20 PASS. Digest Fn kandidat kini `c400bac7…16f3`. CI Linux belum dijalankan.

## 11 Des 2026 — MCFITUR-46 Program Kerja (SPPA) & Kalender Kegiatan (bagian server)

Status **Implementation in Progress** di branch `feature/mcfitur-46-sppa-kalender` (dari `development` `80dc14e`). Belum di-commit dan belum di-deploy. Detail ada di `docs/MCFITUR-46-SPPA-KALENDER.md`.

- **Database Notion baru:** _Program Kerja (SPPA)_, ds `43366c05-68f8-81fa-b89b-000bfe352cd3`. Dibuat atas permintaan pemilik dan berisi 4 program dari spreadsheet SPPA.
- **File baru:** `src/legacy/24-mc46-sppa-calendar.js` (API `mc46`: sppa, kalender, bentrok) dan `alat-uji/mcfitur46/test-sppa-kalender.mjs`.
- **File diubah:** `src/legacy/manifest.json` (satu entri build) dan `src/legacy/29-default-handler-Hc.js` (satu baris rute).
- **Tes:**
  - MCFITUR-46 10/10 PASS;
  - MCFITUR-43 20/20 PASS;
  - unit 4/4 PASS;
  - verify-all di macOS 9 PASS / 6 FAIL / 1 NOT APPLICABLE, pola identik dengan `development` di mesin ini (gzip OS 19).
  - CI Linux belum dijalankan.
- **Belum dikerjakan:** bagian tampilan (Fn). Menunggu PR #53/#54 di-merge, karena hanya satu tugas terbuka yang boleh mengubah fragmen Fn.
- **Blocker bawaan:** A4 di CI `development` gagal karena deklarasi divergensi Fn usang (sejak MCFITUR-43). Perlu review developer; Claude tidak boleh menyetujuinya sendiri.

## 11 Des 2026 — MCFITUR-46 tampilan Kalender Kegiatan & Program Kerja (SPPA)

Status **Ready for Testing** di branch `feature/mcfitur-46-sppa-kalender`. Branch MCFITUR-45 (berisi 44 dan 45) sudah di-merge ke branch ini atas persetujuan pemilik. Konflik `PROGRESS.md` diselesaikan dengan mempertahankan ketiga bagian (44, 45, 46) apa adanya. Belum di-push dan belum di-deploy. Detail ada di `docs/MCFITUR-46-SPPA-KALENDER.md`, bagian "Tampilan (Fn)".

- **File diubah:**
  - `src/legacy/11-asset-Fn-app-js.js` (Fn: menu, rute, halaman, "Yang baru" v46);
  - `src/legacy/33-mc6-control-center.js` (label `MCFITUR-46`);
  - `src/legacy/24-mc46-sppa-calendar.js` (`fresh=1` mengisi ulang cache);
  - `alat-uji/mcfitur46/test-sppa-kalender.mjs` (cek tampilan + cek cache);
  - `alat-uji/mcfitur45/test-struktur-per-proyek.mjs` (cek versi ≥ 45).
- **Tes:**
  - MCFITUR-46 11/11, MCFITUR-45 6/6, MCFITUR-44 8/8, MCFITUR-43 20/20 PASS.
  - verify-all di macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE, pola identik dengan `development` di mesin ini.
  - CI Linux belum dijalankan.
- **Uji browser lokal (data contoh):** kalender komputer dan HP, Tambah kegiatan lewat formulir rapat proyek, peringatan bentrok Zoom, kartu detail, simpan draft SPPA.
- **Masih perlu:**
  - persetujuan AE-ASSET-Fn dan review oleh developer;
  - cek akses integrasi Notion ke database SPPA di produksi;
  - update Peta Fitur / Permintaan Fitur di Notion;
  - push dan PR (masing-masing dengan persetujuan).

## 11 Des 2026 — MCFITUR-47 Lembar Kerja Relawan [MC-R02] = Lembar Kerja Saya [MC-U02]

Status **Ready for Testing** di branch `feature/mcfitur-47-lembar-kerja-relawan` (di atas MCFITUR-46 `f9c2784`). Belum di-commit, belum di-push, belum di-deploy. Detail ada di `docs/MCFITUR-47-LEMBAR-KERJA-RELAWAN.md`.

- **Keputusan pemilik:** tugas pribadi relawan disimpan ke Volunteer Task Board (Notion) pada proyek relawan yang ia ikuti. Branch dibuat di atas MCFITUR-46.
- **File diubah:**
  - `src/legacy/11-asset-Fn-app-js.js` (halaman `#/v/kerja` memakai komponen `#/kerja`, Tambah tugas relawan, pengalihan `#/kerja` → `#/v/kerja` untuk relawan, "Yang baru" v47);
  - `src/legacy/33-mc6-control-center.js` (label `MCFITUR-47`);
  - `alat-uji/mcfitur47/test-lembar-kerja-relawan.mjs` (baru).
- **Tes:**
  - MCFITUR-47 9/9, MCFITUR-46 11/11, MCFITUR-45 6/6, MCFITUR-44 8/8, MCFITUR-43 20/20 PASS. Unit 4/4 PASS.
  - verify-all di macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE, pola identik dengan `development` di mesin ini.
  - CI Linux belum dijalankan.
- **Masih perlu:**
  - uji tampilan (uji browser lokal dilewati atas keputusan pemilik);
  - persetujuan AE-ASSET-Fn dan review oleh developer;
  - update Peta Fitur / Permintaan Fitur di Notion;
  - commit, push dan PR (masing-masing dengan persetujuan).

### 11 Des 2026 — MCFITUR-47 revisi 2 (Lembar Kerja tanpa check-in, Tambah tugas ke proyek, Laporan Relawan [MC-R05])

- **Latar:** revisi 1 sudah dipasang pemilik di produksi (artifact `599668eca8b9…`; version ID Cloudflare tidak dicatat). Revisi 2 belum di-deploy.
- **Keputusan pemilik:**
  - check-in dan check-out hanya di Beranda/Dashboard;
  - Tambah tugas juga ke proyek di menu Proyek;
  - Laporan Relawan berisi hasil check-in/out dan rekap bulanan otomatis;
  - laporan mingguan disembunyikan (data tetap ada);
  - berlaku untuk relawan dan staf.
- **File diubah:**
  - `src/legacy/11-asset-Fn-app-js.js`;
  - `src/legacy/22-legacy-ms.js` (baru: `GET checkin/mine`, hanya membaca data sendiri, ≤ 31 bacaan KV);
  - `src/legacy/24-mc23-mc27-sections.js` (`completedAt` di `mc25/mine`);
  - `alat-uji/mcfitur47/test-lembar-kerja-relawan.mjs`;
  - `docs/MCFITUR-47-LEMBAR-KERJA-RELAWAN.md`.
- **Tes:**
  - MCFITUR-47 16/16, MCFITUR-46 11/11, MCFITUR-45 6/6, MCFITUR-44 8/8, MCFITUR-43 20/20 PASS. Unit 4/4 PASS.
  - verify-all di macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE, pola identik dengan `development`; active equivalents A4 OK.
  - Artifact `2cb5af998348b6b2…`, 1.426.963 byte.
- **Masih perlu:**
  - uji tampilan;
  - persetujuan AE-ASSET-Fn;
  - CI Linux;
  - Notion Peta Fitur / Permintaan Fitur;
  - commit, push dan PR (masing-masing dengan persetujuan).

### 11 Des 2026 — MCFITUR-47 revisi 3 (Fase dropdown, hapus tugas oleh pembuat)

- **Keputusan pemilik (11 Des 2026):** tugas proyek boleh dihapus oleh **pembuatnya**, ditambah pengelola (hak "tugas") seperti sebelumnya. Ini perubahan aturan akses yang disetujui pemilik.
- **Server:**
  - `src/legacy/18-legacy-os.js`: tugas baru menyimpan `byEmail`. DELETE diizinkan untuk `mcPjCan(..., "tugas")` atau pembuat yang tercatat. Tugas lama tanpa `byEmail` tetap hanya bisa dihapus pengelola. PATCH tidak bisa mengubah `byEmail`.
  - `src/legacy/24-mc23-mc27-sections.js`: `mc25/mine` mengirim `canDelete` per tugas.
- **Frontend:**
  - Kolom Fase di formulir tugas proyek menjadi dropdown (Sebelum Acara / Hari H / Setelah Acara; Inisiasi / Perencanaan / Pelaksanaan / Monitoring / Penutupan).
  - Tombol 🗑 Hapus muncul untuk pembuat di kartu dan detail tugas Proyek, serta di "Tugas dari proyek" pada Lembar Kerja relawan/staf, dengan konfirmasi.
  - "Yang baru" v47 mendapat 1 butir tambahan.
- **Tes:**
  - MCFITUR-47 17/17, MCFITUR-43..46 PASS, unit 4/4 PASS.
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9, pola sama) / 1 N/A; active equivalents A4 OK.
  - Artifact `1e886373d12071c6…`, 1.427.857 byte. Belum di-commit.
- **Batas:**
  - Tugas Task Board Notion tidak diberi tombol hapus (menghapus halaman Notion di luar cakupan).
  - Tugas proyek yang dibuat sebelum revisi 3 belum punya data pembuat, jadi hanya pengelola yang bisa menghapusnya.

### 11 Des 2026 — MCFITUR-47 revisi 4 (popup muncul lagi, hapus tugas lama)

- **Penanda popup:** "Yang baru" diganti dari `v:"47"` ke `v:"47b"` agar popup muncul lagi bagi yang sudah melihat revisi 1. Label versi tetap `MCFITUR-47` (`MCFITUR-47b` membuat pemeriksaan label versi di tes MCFITUR-44..46 gagal).
- **Permintaan pemilik:** tombol hapus juga untuk tugas lama.
  - Helper server baru `mcPjByMe(task, user)` di `src/legacy/15-mcpj-project-helpers.js`: pembuat = `byEmail` bila ada; untuk tugas lama dicocokkan dengan nama pembuat `by` = nama akun.
  - Dipakai oleh DELETE (`18-legacy-os.js`) dan `canDelete` (`mc25/mine`); frontend `mcPjByMe` sama.
  - Batas: dua akun dengan nama tampilan sama bisa saling menghapus tugas lama. Tugas yang dibuat lewat "Lihat sebagai" tercatat atas nama admin yang membuatnya.
- **Tes:**
  - MCFITUR-47 17/17, MCFITUR-43..46 PASS, unit 4/4.
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9, pola sama) / 1 N/A; active equivalents OK.
  - Artifact `34d334aa081208f5…`, 1.428.146 byte. Revisi 3 (`1e886373…`) sudah di-deploy pemilik (dicek dari app.js produksi); revisi 4 belum.

### 11 Des 2026 — MCFITUR-47 revisi 5 (Rapot & Apresiasi: rincian hanya Koordinator)

- **Keputusan pemilik (11 Des 2026):**
  - Menu _Rapot & Apresiasi_ dan rincian tugas setiap orang hanya untuk Koordinator.
  - Jabatan lain (PIC, Staff, Volunteer, Pembina) hanya melihat peringkat (posisi, nama, poin) dari kartu Leaderboard di Beranda dan tombol **Lihat peringkat**.
  - Nama pemenang dan sertifikat milik sendiri tetap ada.
  - Ini perubahan aturan akses yang disetujui pemilik.
- **Server:** `src/legacy/27-legacy-mc-lbdef.js` memakai `mcLBSlim()`. `GET leaderboard` untuk selain Koordinator hanya mengirim rank, nama, jabatan/divisi dan poin. Email hanya dikirim untuk baris sendiri, dan detail penghargaan hanya untuk penghargaan sendiri. Teks notifikasi pemenang juga diperbarui.
- **Frontend (Fn):**
  - Menu disembunyikan untuk selain Koordinator.
  - `#/leaderboard` menjadi halaman **Peringkat Apresiasi** (`mcLBRank`).
  - Tombol Beranda menjadi "Lihat peringkat".
  - Popup "Yang baru" `v:"47c"`.
- **Tes:**
  - `alat-uji/mcfitur47/test-rapot-peringkat.mjs` 7/7 PASS.
  - Regresi: MCFITUR-47 17/17, 43..46 PASS, unit PASS.
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9, pola sama) / 1 N/A.
  - Active equivalent yang gagal sudah ada sebelum revisi ini (`AE-CLIENT-PATCHES` dari revisi 2, `AE-POLLING-LIFECYCLE` = 92 listener seperti di `f9c2784`), ditambah `AE-ASSET-Fn` yang menunggu review.
  - Artifact `4344096a2da8a6d2…`, 1.432.667 byte.
- **Status:** belum di-commit, belum di-deploy, dan belum diuji di browser. Rincian: `docs/MCFITUR-47-LEMBAR-KERJA-RELAWAN.md` §Revisi 5.

## 11 Des 2026 — MCFITUR-48 Drive proyek ([MC-R07] Google Drive Project, [MC-F03] Google Drive)

- **Permintaan pemilik:**
  - Drive relawan sinkron dengan link **Folder Drive proyek** yang diisi di halaman proyek; belum diisi = tidak bisa diakses.
  - Pengurus yang ikut proyek melihat Drive proyek dan Drive divisi secara terpisah.
  - Pemilik menyetujui perubahan akses ini (11 Des 2026).
- **Branch:** `feature/mcfitur-48-drive-proyek`, di atas MCFITUR-47 (`d472e6a`).
- **Server:**
  - Fungsi baru `mc48*` di `src/legacy/15-mcpj-project-helpers.js`.
  - `vol` → `drives` (`23-legacy-ls.js`).
  - `/api/drive` dan `/api/upload` mengenal kunci `pj:`/`np:` khusus anggota (`31-legacy-Zo.js`).
  - Folder utama dan folder divisi ditolak sebagai folder proyek.
  - Label versi `MCFITUR-48`.
- **Frontend (Fn):**
  - `#/v/drive`: kartu proyek dengan **Lihat isi** / **Buka di Drive**, dan kartu 🔒 untuk proyek tanpa link.
  - `#/workspace`: kelompok **Drive divisi** / **Drive proyek**.
  - Popup "Yang baru" `v:"48"`.
- **Tes:**
  - `alat-uji/mcfitur48/test-drive-proyek.mjs` 10/10 PASS.
  - Regresi 43..47 PASS, unit 4/4.
  - verify-all macOS 8 PASS / 7 FAIL (H1–H4, A4, A8, A9) / 1 N/A, sama dengan baseline di mesin ini. Active equivalents 7/10, sama dengan baseline, ditambah `AE-ASSET-Fn` yang menunggu review.
  - Uji browser lokal (data tiruan): Koordinator, relawan anggota, dan relawan bukan anggota sesuai harapan. Tata letak kartu relawan diperbaiki setelah uji.
  - Artifact `e0effbba24dccb9c…`, 1.438.606 byte.
- **Status:** belum di-commit dan belum di-deploy. Rincian: `docs/MCFITUR-48-DRIVE-PROYEK.md`.

### 12 Des 2026 — MCFITUR-49 Pilih peserta rapat proyek ([MC-K03.rapat], popup «Buat rapat proyek»)

- **Permintaan pemilik:** peserta rapat proyek awalnya tidak tercentang, dikelompokkan per divisi/jabatan, dengan pilih semua, cari orang, cari divisi, dan urutan. Berlaku untuk semua jabatan dan divisi.
- **Branch:** `feature/mcfitur-49-peserta-rapat-proyek`, di atas commit lokal MCFITUR-48 `9e2b2c4` (disetujui pemilik).
- **Frontend (Fn):**
  - Fungsi `mc49*`.
  - Tidak ada yang tercentang.
  - Kelompok `Tim proyek · <jabatan>` dan `🏢 <divisi>`.
  - Cari, filter, urut, dan penghitung pilihan.
  - **Pilih semua** hanya untuk yang sedang tampil.
  - Popup "Yang baru" `v:"49"`.
  - Label versi `MCFITUR-49`.
- **Server:** tidak berubah.
- **Tes:**
  - `alat-uji/mcfitur49/test-peserta-rapat-proyek.mjs` 2/2 PASS.
  - Regresi 43..48 PASS. Pemeriksaan label versi tes 48 diubah menjadi "≥ 48".
  - Unit 4/4.
  - verify-all macOS 8 PASS / 7 FAIL (H1–H4, A4, A8, A9) / 1 N/A, sama dengan baseline.
  - Uji browser lokal: Ketua proyek dan Koordinator sesuai harapan.
  - Artifact `f1c633ea0508bb5a…`, 1.440.140 byte.
- **Status:** belum di-commit, belum di-push, dan belum di-deploy. Rincian: `docs/MCFITUR-49-PESERTA-RAPAT-PROYEK.md`.

### 12 Des 2026 — MCFITUR-50 Rapat & Agenda relawan per proyek ([MC-A03], `#/rapat`)

- **Permintaan pemilik:**
  - Halaman Rapat & Agenda relawan, yang sebelumnya terkunci, menampilkan rapat dan agenda per proyek.
  - Jabatan proyek PIC boleh membuat rapat.
  - Anggota lain bisa menekan tombol untuk minta akses.
  - Tombol Gabung hanya aktif untuk yang diundang; yang lain melihat tombol abu-abu.
- **Branch:** `feature/mcfitur-50-rapat-proyek-relawan`, di atas MCFITUR-49 `bf3a8c7` (disetujui pemilik).
- **Server:**
  - `mcPjPic`: jabatan proyek "PIC" mendapat hak `rapat` saja.
  - Data `mc46/kalender` kini memuat `agenda`.
  - Label versi `MCFITUR-50`.
  - Tidak ada API baru; memakai ulang `POST projects/:id/akses` (`ajukan`).
- **Frontend (Fn):**
  - Fungsi `mc50*`, ditaruh sebelum blok MCFITUR-46.
  - Router untuk Volunteer yang menu rapat-nya terkunci.
  - Kartu per proyek, navigasi bulan, dan tiga keadaan tombol Gabung (aktif / abu-abu / tidak tampil bila selesai).
  - Buat rapat memakai popup proyek yang sudah ada; minta akses memakai popup "Ajukan hak akses".
  - Popup "Yang baru" `v:"50"`.
- **Tes:**
  - `alat-uji/mcfitur50/test-rapat-proyek-relawan.mjs` 7/7 PASS.
  - Regresi 43..49 PASS, unit 4/4.
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 N/A, sama dengan baseline.
  - Uji browser lokal: Ketua, Anggota, HP, dan Koordinator sesuai harapan.
  - Artifact `fb3bce294adee26d…`, 1.442.467 byte.
- **Status:** belum di-commit, belum di-push, belum di-deploy. AE-ASSET-Fn perlu review. Rincian: `docs/MCFITUR-50-RAPAT-PROYEK-RELAWAN.md`.

### 12 Des 2026 — MCFITUR-51 Tab Event proyek (gabungan Mode event + Peserta)

- **Permintaan pemilik:**
  - Fitur halaman event dari video referensi dimasukkan ke setiap proyek (tanpa Talents, Follower, tiket berbayar, voucher, atau saldo).
  - Tab Mode event dan Peserta digabung menjadi satu tab bernama "Event".
  - Tahap 1 dari 5 (MCFITUR-51 sampai 55).
- **Branch:** `feature/mcfitur-51-halaman-event-proyek`, di atas MCFITUR-50 `52f0f3c` (disetujui pemilik).
- **Server:**
  - `mc51Cfg`: kolom acara baru (tagline, kategori, pemateri, provinsi/kota, banner, sampul, link peta), dibersihkan dan divalidasi.
  - Halaman publik `/acara/<token>` menampilkan detail baru; lokasi diambil dari sesi bila kosong.
  - Label versi `MCFITUR-51`; teks admin "tab Mode event" → "tab Event".
  - Tidak ada API atau kunci KV baru.
- **Frontend (Fn):**
  - Blok `mc51*` sebelum blok MCFITUR-50.
  - Tab 🎫 Event menggantikan Mode event dan Peserta; link lama `?tab=live` / `?tab=peserta` dialihkan.
  - Kartu event, menu kotak 7 item, Detail event, Bagikan & QR, dan sakelar Publikasikan dengan daftar cek.
  - Popup "Yang baru" `v:"51"`.
- **Tes:**
  - `alat-uji/mcfitur51/test-tab-event.mjs` 5/5 PASS.
  - Regresi 43..50 PASS, unit 4/4.
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 N/A, sama dengan baseline; listener tetap 92.
  - Smoke local-dev 83/0/2 dan 60/0/1.
  - Uji browser lokal sebagai Ketua: semua menu, simpan detail, publikasi, dan halaman publik sesuai harapan.
  - Artifact `45b9fdbd3730a271…`, 1.453.442 byte.
- **Status:** belum di-commit, belum di-push, belum di-deploy. AE-ASSET-Fn perlu review. Rincian: `docs/MCFITUR-51-TAB-EVENT-PROYEK.md`.

### 12 Des 2026 — MCFITUR-52 Tiket & aturan pendaftaran event proyek

- **Permintaan pemilik:** Tahap 2 dari 5 ("lanjutkan"): jenis tiket gratis, pengaturan order, whitelist, dan prasyarat event.
- **Branch:** `feature/mcfitur-52-tiket-aturan-pendaftaran`, di atas MCFITUR-51 `34b5d4d` (PR #61).
- **Server:**
  - `mc52Cfg` menyimpan `tix`, `order`, `wl`, dan `pre` dengan validasi.
  - Pendaftaran publik memeriksa whitelist, batas per orang, tiket, jumlah tiket, prasyarat, dan kuota per kursi/per tiket.
  - Daftar tunggu naik per tiket.
  - `mcXStats` mendapat `kursi` dan `tix`.
  - Halaman publik menampilkan pilihan tiket dan jumlah.
  - Tidak ada API atau kunci KV baru.
- **Frontend (Fn):**
  - Blok `mc52*` sebelum blok MCFITUR-51.
  - Menu Event › 🎟️ Tiket & aturan.
  - Label tiket di daftar peserta, kolom CSV Tiket/Jumlah, dan tiket/jumlah di tambah manual.
  - Popup `v:"52"`; label versi `MCFITUR-52`.
- **Tes:**
  - `alat-uji/mcfitur52/test-tiket-aturan.mjs` 7/7 PASS.
  - MCFITUR-51 5/5: ekspektasi menu diperbarui untuk kotak "tiket".
  - Regresi 43..50 PASS, unit 4/4.
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 N/A, sama dengan baseline; listener tetap 92.
  - Smoke 83/0/2 dan 60/0/1.
  - Uji browser lokal sebagai Ketua: buat dan urutkan tiket, publik daftar "Ikhwan × 2", daftar peserta, dan kartu event sesuai harapan.
  - Artifact `8e66fc7e4f0de97c…`, 1.465.047 byte.
- **Status:** belum di-commit, belum di-push, belum di-deploy. AE-ASSET-Fn perlu review. Rincian: `docs/MCFITUR-52-TIKET-ATURAN-PENDAFTARAN.md`.
- **Tambahan MCFITUR-52 (12 Des 2026):** event proyek di Agenda terdekat landing page.
  - Banner dan tombol **📝 Daftar sekarang** / link **📝 Daftar** ke `/acara/<token>` (hanya saat pendaftaran dibuka).
  - Pemateri diambil dari Detail event bila sesi kosong.
  - Cache landing dikosongkan saat event proyek yang tayang disimpan.
  - Tes 10/10, regresi dan verify-all sama dengan baseline.
  - Uji browser lokal sebagai tamu sesuai harapan.
  - Artifact `6591d888…`, Fn `5caa5eed…` (perlu review).

## 12 Des 2026 — Perbaikan tombol "Kirim feedback" [MC-B03]

Status **Ready for Testing** di branch `fix/feedback-submit`, dibuat dari `development` `5a688ed`. Dikerjakan di worktree terpisah supaya pekerjaan MCFITUR-48 yang belum di-commit tidak tersentuh. Belum di-commit, belum di-push, belum di-deploy.

- **Gejala (laporan pemilik):** tombol **Kirim feedback** di `#/feedback` tidak merespons, untuk semua divisi dan jabatan.
- **Penyebab (terkonfirmasi di server lokal):**
  - Formulir feedback MCFITUR-44 memasang `bg.onclick=d=>d.target===bg&&close()` pada latar popup.
  - Klik tombol submit ikut naik ke latar. Di sana handler mengembalikan `false`, dan untuk handler `onclick` nilai `false` membatalkan aksi bawaan. Akibatnya formulir tidak pernah di-submit: tidak ada POST, tidak ada pesan.
  - Peringatan "wajib diisi" dari browser juga ikut hilang.
  - Server `POST /api/feedback` normal (200).
- **Perubahan:** `src/legacy/11-asset-Fn-app-js.js` (lewat `scripts/asset-fn.mjs`), satu baris menjadi `bg.onclick=d=>{d.target===bg&&close()}`.
  - Tanpa entri "Yang baru" dan tanpa ubah label versi, karena ini perbaikan bug.
  - Digest Fn terdekode `0c359f414c410a01e90097b193cb6c7d6cf1cef6f5701fe52bc53566938251d9`; perlu review AE-ASSET-Fn.
- **Tidak diubah:** pola serupa di dialog konfirmasi umum (`ca`). Dialog itu tidak memuat formulir, jadi tidak bermasalah.
- **Tes (macOS, Node v24.14.0, mock saja):**
  - Uji browser lokal sebagai Anggota proyek dengan klik sungguhan:
    - isian kosong → fokus ke Judul dengan pesan "wajib diisi";
    - isian lengkap → `POST /api/feedback` 200, pesan "Feedback terkirim ke Koordinator ✓", popup tertutup;
    - klik latar gelap → popup tertutup.
  - verify-all 8 PASS / 7 FAIL (H1–H4, A4, A8, A9) / 1 NOT APPLICABLE, sama dengan pola gzip OS 19 di mesin ini. AE-ASSET-Fn menunggu review. CI Linux belum dijalankan.
- **Catatan lingkungan lokal:** `GET /api/feedback` untuk non-Koordinator memberi 500 di server lokal ("reading 'id'"), karena fixture tiruan tidak punya database Feedback (properti "Email Pengirim"). Ini tidak terkait perbaikan dan belum diverifikasi di produksi.
- **Koordinasi:** MCFITUR-47 dan MCFITUR-48 juga mengubah fragmen Fn. Branch yang digabung belakangan harus menerapkan ulang baris ini lewat `asset-fn.mjs decode` → ubah → `encode --write`, bukan menggabungkan blob base64.
- **Rollback:** versi Worker sebelumnya lewat Cloudflare Deployments.

### Penyelesaian konflik PR #59 — 12 Des 2026

- Perubahan development digabung secara lokal ke branch MCFITUR-49. Fn digabung dalam bentuk terdekode agar perbaikan pengiriman feedback tetap ada.
- SHA-256 Fn terdekode: `66019c610c2aaa43afaa4608587e742c9d1273514c2511d502f4d8be83ac9ac7`. Digest ini memerlukan review manusia dan deklarasi yang disetujui.
- Build berhasil; tes MCFITUR-49 2/2 dan MCFITUR-48 10/10 lulus menggunakan artifact baru.
- `node scripts/verify-all.mjs`: 13 PASS, A4 dan A9 FAIL, P1 NOT APPLICABLE. A4 melaporkan AE-ASSET-Fn belum direview, AE-CLIENT-PATCHES, AE-POLLING-LIFECYCLE, dan deklarasi divergensi stale; A9 gagal pada pemeriksaan AE-CLIENT-PATCHES. Hasil ini belum memenuhi gate rilis.
- Belum commit, push, merge PR, atau deploy. Rollback lokal: batalkan merge atau kembali ke branch semula; produksi tidak berubah.

### Penyelesaian konflik PR #62 — 13 Des 2026

- Fn di development rusak karena penggabungan fragmen terkompresi pada PR #60 dan #61. Fn dibangun kembali dari versi valid PR #62 dengan mempertahankan perbaikan pengiriman feedback dari PR #59; perbandingan terdekode memastikan hanya perbaikan tersebut yang ditambahkan ke Fn PR #62.
- SHA-256 Fn terdekode: `3163cad5adfa879febdca8584d29cb49ff59f855b0d31913e887e2df6f5bf28c`; memerlukan review manusia dan deklarasi yang disetujui.
- Build berhasil. Tes MCFITUR-52 10/10, 51 5/5, 50 7/7, 49 2/2, 48 10/10, dan 44 8/8 lulus dengan artifact baru.
- `node scripts/verify-all.mjs`: 13 PASS, A4 dan A9 FAIL, P1 NOT APPLICABLE. A4 melaporkan AE-ASSET-Fn, AE-CLIENT-PATCHES, AE-POLLING-LIFECYCLE, dan AE-CRITICAL-READS (29 pembacaan non-strict dibanding referensi 28), serta deklarasi divergensi stale. A9 gagal pada pemeriksaan AE-CLIENT-PATCHES. Gate rilis belum terpenuhi.
- Belum deploy. Rollback setelah deploy menggunakan snapshot rilis sebelumnya atau Cloudflare Deployments → Rollback; tidak ada migrasi data.

## 2026-12-15 — REC-01 Development Baseline Recovery

**Status:** LOCAL ENGINEERING GATE PASSED — RECOVERY COMMITTED

Completed:

- SPPA ambiguous-write retry protection and frontend submission safeguards.
- Notion upstream error classification and single-delay 429 retry correction.
- MCFITUR-52 strict prerequisite project read.
- Reviewed frontend digest and 44-call-site manifest activation.
- Historical compatibility equivalents and approved divergence integration.
- K1 subprocess evidence capture correction.
- K2 exact pinned-reference compatibility.
- Production and experimental esbuild pin verification.
- Manual owner verification through PowerShell.
- Recovery implementation commit `397c3b8`.

Verification:

- Run ID: `2026-12-15T130317443Z-15924`
- Full engineering gate: 15 PASS, 0 FAIL, 0 NOT RUN
- Historical regression: 666/0/23
- Active regression: 548 passed + 19 approved declared divergences + 20 skipped, 0 failed
- Transition: 56/56
- Active equivalents: 11/11
- Proposal D and K2: 44/44
- Production, frontend, and experimental artifact identities verified.

Remaining:

- Clean-checkout verification.
- Recovery branch push and PR targeting development.
- Hosted CI and independent contributor approval.
- Protected merge into development.

Next sequence after REC-01:

1. REC-02A — PR #64.
2. REC-02B — PR #65.
3. REC-02C — PR #67.
4. REC-02D — PR #68.
5. REC-02E — PR #66.
6. Resume ARCH-03A after the development baseline and pending PR integrations are stable.

No production deployment. Existing architecture constraints and deferred technical debt remain unchanged.

## 2026-12-15 — REC-02A PR #64 (MCFITUR-52b) Integration

**Status:** IMPLEMENTATION COMPLETE — OWNER TESTS AND AP-A / AP-B / AP-C APPROVAL PENDING (not committed)

- Branch `fix/rec-02a-pr64-integration` from `development` `f28501e`; original PR #64 commit `32c1a31` merged with `--no-ff --no-commit`. PR #64 branch and PR #65 untouched.
- Fn conflict resolved by decoded three-way merge (base `d24cc41`) and written with `scripts/asset-fn.mjs encode --write`: Fn `836be894…` → `03ce2b76d30e6cdc27df77a833399d56e0cd3362c659a75d3bcd971a2648d919` (1,325,441 bytes); statement delta identical to PR #64 (+387/−6). REC-01 fragments 04/24, C2 strict read and SPPA guards unchanged.
- D1 label stays `MCFITUR-52`; D2 MCFITUR-51 poster assertion; D3 committee ticket picker keeps past sessions (`mcXSessOpts`), server unchanged; D5 QR decoder regression `alat-uji/rec02a/test-qr-decoder.mjs`; D3 regression `alat-uji/rec02a/test-attendance-sessions.mjs`.
- Call sites: one changed identity (`mcXScan>loop` `setTimeout(loop,det?350:250)`), all other counts unchanged; 44 approved entries preserved.
- Proposals (not activated): `docs/rec02a-approvals/AP-A-reviewedAssets-Fn.diff`, `docs/rec02a-approvals/AP-B-callsites-manifest.PROPOSED.json`; AP-C esbuild pins to be measured by the owner.
- Tests not executed by Claude. No commit, push, PR, or deployment. Details: `docs/REC-02A-PR64-INTEGRATION.md`.

## 2026-12-15 — REC-02A approval activation

**Status:** AP-A / AP-B / AP-C ACTIVATED — FULL ENGINEERING GATE AND PHYSICAL CAMERA UAT PENDING (not committed)

- Owner verification (PowerShell, Node v24.14.0, esbuild 0.28.2, 40 fragments): 16/16 focused and version suites PASS — attendance 8/8, QR decoder 48/0, MCFITUR-51 5/5, MCFITUR-52 10/10, MCFITUR-44–50 7 suites, MC52 prerequisite 10/10, SPPA frontend 22/22, SPPA backend 78/78, listener lifecycle 22/22, volunteer report 21/21; experimental esbuild `verify.mjs` PASS.
- Identities: Fn `03ce2b76…` (1,325,441 B); production `2ea8fa4ee35e3656…` (1,483,054 B); experimental `48998823c33408a9…` (1,424,443 B).
- AP-A: `historical-only.json` declaration [3] Fn digest + `REC-02A-AP-A-OWNER-APPROVAL-2026-12-15`. AP-B: 45-entry manifest (44 unchanged + `mcXScan>loop` `7d266cae…`, `REC-02A-AP-B-OWNER-APPROVAL-2026-12-15`). AP-C: `evidence.mjs` production/experimental pins.
- Scanner semantic review: `mark(last)` → `mark(val)` equivalent; no new request, retry or write amplification (repeat write every ~4 s for a code held in view is pre-existing). QR fixture in the D5 test is v5 (earlier v4 figures came from an exploratory probe).
- `tmp/asset-fn/app.js` = unedited stale decode of `c9e1aa6`; untouched.
- Mandatory CI does not run REC-02A, MCFITUR-44–52 or the SPPA/prerequisite suites; separate CI step proposed, pending approval.
- Pending: full `verify-all`, physical camera UAT, commit/PR/CI/review. Details: `docs/REC-02A-PR64-INTEGRATION.md` §12–13.

## 2026-12-15 — REC-02A full gate and mandatory feature-suite CI coverage

**Status:** WORKING-TREE ENGINEERING GATE PASSED — FEATURE RUNNER INTEGRATION PENDING OWNER VERIFICATION (not committed)

- Owner full gate (working tree): run `2026-12-15T153847617Z-19792`, Node v24.14.0, 773.7 s — 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE, exit 0; historical 666/0/23, transition 56/56, equivalents 11/11, functional 34/34, polling 25/25, notification integrity 137/137, REL-01 26/26, runtime config 41/41; production Worker `2ea8fa4e…` (1,483,054 B).
- CI decision (approved, no A12): `scripts/run-feature-suites.mjs` (`npm run test:features`; 14 explicit suites; fail closed; never rebuilds; checks the artifact against the successful verify-all report and fresh provenance) + step "Feature regression suites" after verify-all in the required job; unit tests `scripts/tests/rec02a-feature-suites.unit.test.mjs`. 15-stage gate contract unchanged.
- Pending: runner/unit verification by the owner, clean-checkout verification, hosted CI, contributor review, browser and physical camera UAT. Details: `docs/REC-02A-PR64-INTEGRATION.md` §14.

### 12 Des 2026 — MCFITUR-56 Salin dari event lain

- **Permintaan pemilik:** cara memposting kegiatan berikutnya, karena satu proyek hanya punya satu event. Rancangan "Salin dari event lain" disetujui ("Setuju, kerjakan"); nomor 56 (53–55 tetap untuk tahap 3–5 rencana halaman event).
- **Branch:** `feature/mcfitur-56-salin-event`, di atas `fix/mcfitur-52-halaman-event` `32c1a31` (PR MCFITUR-52 perlu di-merge lebih dulu).
- **Server:** `POST /api/projects/:id/acara` menerima `copyFrom` + `copy` (`mc56Copy`): detail, pendaftaran, dan tiket (bawaan), prasyarat dan whitelist (opsional); tidak menyalin peserta, presensi, ulasan, sertifikat, sesi, link, dan batas waktu; hasil selalu Draf. Ditolak bila tujuan sudah punya peserta atau penyalin tidak mengelola proyek sumber. Tidak ada API atau kunci KV baru.
- **Frontend (Fn):** blok `mc56*` sebelum blok MCFITUR-52; kartu **📋 Kegiatan berikutnya?** di beranda tab Event (pengelola, proyek tanpa peserta); popup pilih sumber dan bagian. Popup `v:"56"`; label versi `MCFITUR-56`.
- **Tes:**
  - `alat-uji/mcfitur56/test-salin-event.mjs` 5/5 PASS (62 pemeriksaan).
  - Regresi 43..50 dan 52 PASS, unit 4/4. MCFITUR-51 4/5: kegagalan "banner Google Drive → thumbnail" sudah ada sebelum perubahan ini (terbukti di build `32c1a31`).
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 N/A, sama dengan baseline; listener tetap 92.
  - Smoke 83/0/2 dan 60/0/1 (TMPDIR di-resolve).
  - Uji browser lokal sebagai Koordinator: salin event berhasil, Draf, sesi tidak ikut, sumber tidak berubah, kartu tersembunyi di proyek berpeserta.
  - Artifact `9e25b652…`, 1.480.049 byte; Fn `1bd46607…` (perlu review).
- **Status:** belum di-commit, belum di-push, belum di-deploy. AE-ASSET-Fn perlu review. Rincian: `docs/MCFITUR-56-SALIN-EVENT.md`.

## 15 Des 2026 — REC-02B: integrasi PR #65 (MCFITUR-56 Salin Event) ke development

**Status:** IMPLEMENTATION IN WORKING TREE — WAITING FOR OWNER VERIFICATION AND AP-A..AP-D APPROVAL (not committed)

- Branch `fix/rec-02b-pr65-integration` dari `development` `40fe88b`; `git merge --no-ff --no-commit 5eb7c34` (commit asli PR #65, parent `32c1a31` sudah ancestor development). Branch PR #64/#65 tidak diubah.
- Fn: dua merge 3-arah ter-decode independen, 0 konflik, identik; delta pernyataan = delta PR #65 (+53/−1). Kandidat `7e750e40…` (1.328.950 byte), ditulis dengan `scripts/asset-fn.mjs encode --write` (fragmen `88c79792…`). Fragmen 33: label `MCFITUR-56`.
- D-1: `mc56Copy` membaca `proj:<sumber>` dengan `mc31MS` (strict). Suite MCFITUR-56 ditambah 9 skenario (isolasi data + otorisasi whitelist, cek artefak, 6 kasus baca sumber, mutan non-strict); pemeriksaan lama tidak diubah.
- Keputusan owner P1–P5 diterapkan; usulan AP-A (Fn), AP-B (manifest 46 entri, +1 `T` POST di `mc56Open`), AP-C (pin esbuild, menunggu ukuran), AP-D (runner 14 → 15) di `docs/rec02b-approvals/`, belum aktif.
- Claude tidak menjalankan build/tes. Rincian, risiko, UAT, rollback: `docs/REC-02B-PR65-INTEGRATION.md`.

## 16 Des 2026 — REC-02B: privasi P1 dan keputusan K2 (whitelist tidak disalin)

**Status:** K2 IMPLEMENTED IN WORKING TREE — WAITING FOR FOCUSED RE-VERIFICATION, AP-C RE-MEASUREMENT AND AP-A..AP-D APPROVAL (not committed)

- **Bukti owner untuk kandidat lama (Fn `7e750e40…`, SUPERSEDED):** build PASS; MCFITUR-56 14/14, prasyarat strict 10/10, MCFITUR-51 5/5, MCFITUR-52 10/10, sesi presensi 8/8, dekoder QR 48/48 (semua exit 0); mutan non-strict terdeteksi; validator call site aktif 42/2 (BINDING + UNREVIEWED), usulan 43/1 (APPROVAL saja); build eksperimental PASS. Artefak: produksi `5c1fe3e9…` / 1.486.480, eksperimental `068d4608…` / 1.427.494. Node v24.14.0, esbuild 0.28.2, 40 fragmen.
- **Privasi P1:** whitelist (email + nomor WA, maks. 2.000) dikirim mentah ke setiap anggota proyek dan Koordinator lewat `GET /api/projects/:id` dan `GET /api/projects/:id/acara`. Menyalinnya memperluas audiens ke anggota proyek tujuan. Aktivasi persetujuan ditahan.
- **Keputusan owner K2:** salin konfigurasi, bukan data pribadi. K1 (cek keanggotaan) tidak dipilih karena audiens tetap bisa melebar sesudah anggota baru masuk; K3 (terima risiko) tidak dipilih karena data pihak ketiga berpindah ke audiens lebih luas.
- **Perubahan K2:** `mc56Copy` tanpa `wl` di `MC56_PARTS`; permintaan `copy` yang memuat `wl` ditolak 400 sebelum sumber dibaca dan sebelum tulisan; whitelist tujuan tidak disentuh. Opsi whitelist dihapus dari dialog (`MC56_OPT`). Fn baru `b13ac06b…` (1.328.868 byte), ditulis dengan encoder `asset-fn.mjs`; delta dari `7e750e40…` hanya pernyataan `MC56_OPT`. Identitas call site `mc56Open` tidak berubah.
- **Tes:** suite MCFITUR-56 diperbarui (asersi yang digantikan K2 diganti, bukan dihapus) + skenario `rec02b-k2-whitelist-never-copied`; harapan 15/15.
- **Persetujuan:** AP-A/AP-B diperbarui ke `b13ac06b…`; AP-C lama superseded, perlu ukur ulang; AP-D tetap. Semua belum aktif.
- **Security backlog (temuan lama, terpisah):** SEC-01 whitelist mentah, SEC-02 data pendaftar (termasuk kode tiket), SEC-03 penyaringan respons per peran → `docs/SECURITY-BACKLOG-SEC-01-03.md`, prioritas tinggi sebelum deployment produksi berikutnya.
- **Catatan:** pembaruan `docs/REC-02B-PR65-INTEGRATION.md` untuk K2 ditolak oleh kontrol privasi sesi ini dan belum ditulis; isi K2 tercatat di entri ini dan di `docs/rec02b-approvals/README.md`.
- **Menunggu:** tes terfokus kandidat K2, ukur ulang AP-C, persetujuan dan aktivasi AP-A s.d. AP-D, gate penuh, runner 15 suite, clean checkout, CI hosted, review kontributor, UAT.

## 16 Des 2026 — REC-02B: verifikasi K2 dan aktivasi AP-A s.d. AP-D

**Status:** APPROVALS ACTIVATED IN WORKING TREE — WAITING FOR UNIT TESTS, VALIDATOR, FULL GATE, 15-SUITE RUNNER, CLEAN CHECKOUT, HOSTED CI, REVIEW AND UAT (not committed)

- **Verifikasi terfokus owner (K2):** identitas Fn PASS; build produksi PASS; MCFITUR-56 15/15; MCFITUR-52 10/10; mutan non-strict terdeteksi; validator aktif 42/2 (BINDING + UNREVIEWED), usulan 43/1 (APPROVAL saja); build eksperimental PASS. Node v24.14.0, esbuild 0.28.2, 40 fragmen.
- **Identitas final K2:** Fn `b13ac06b…` / 1.328.868; produksi `713b1b6b…` / 1.486.762; eksperimental `3ed9e353…` / 1.427.523; fragmen 11/16/33 `0cf5618b…`/`003095cb…`/`3d8c211a…`. Identitas sebelum K2 (`7e750e40…`, `5c1fe3e9…`, `068d4608…`) superseded.
- **K2:** salin konfigurasi, bukan data pribadi. Penyalinan whitelist tidak lagi didukung; whitelist proyek tujuan dipertahankan; pengelolaan whitelist mandiri tetap ada.
- **Aktif:** AP-A (`reviewedAssets.Fn` → `b13ac06b…`, approval += REC-02B-AP-A-OWNER-APPROVAL-2026-12-16), AP-B (manifest 46 entri, entri `mc56Open>onsubmit` disetujui REC-02B-AP-B-OWNER-APPROVAL-2026-12-16), AP-C (pin produksi/eksperimental K2), AP-D (runner 15 suite + unit test + komentar workflow). Validator, asersi historis, dan kontrak gate 15 stage tidak diubah.
- **Dokumen:** `docs/REC-02B-PR65-INTEGRATION.md` §13 dan `docs/MCFITUR-56-SALIN-EVENT.md` sekarang diperbarui (catatan "ditolak kontrol privasi" pada entri sebelumnya sudah teratasi).
- **Menunggu:** `npm run test:unit`, validator call site (harapan 44/0), `esbuild/verify.mjs`, gate penuh (15 PASS, P1 NOT APPLICABLE), runner 15 suite, clean checkout, CI hosted, review kontributor, UAT. Security backlog SEC-01 s.d. SEC-03 tetap terbuka (`docs/SECURITY-BACKLOG-SEC-01-03.md`).

## 12 Des 2026 — MCFITUR-57 Akun Notion terisi otomatis untuk guest

Status **Ready for Testing** di branch `feature/mcfitur-57-auto-akun-notion` (dari `origin/development` `e3c5166`). Belum di-commit, belum di-push, belum di-deploy.

- **Masalah:** muncul pesan "Akun Anda belum cocok dengan akun Notion" di Task Board volunteer. `Fa()` mencari ID lewat `GET /users`, padahal endpoint itu hanya mengembalikan anggota workspace, bukan guest.
- **Perubahan:**
  - `28-legacy-zs.js`: `Fa()` mencari guest di assignee Task Board, lalu mengisi kolom **Akun Notion** yang kosong secara otomatis.
  - `23-legacy-ls.js`: `Ba()` menyimpan peta email→ID assignee (hanya di server) dari query Task Board yang sudah ada.
- **Tes:**
  - `alat-uji/mcfitur57/test-auto-akun-notion.mjs` 7/7 PASS.
  - verify-all 8 PASS / 7 FAIL (H1–H4, A4, A8, A9) / 1 NOT APPLICABLE, identik dengan baseline `development` di mesin ini. A6 PASS (dashVol 10, dashKoor 19 panggilan Notion).
- **Batasan:** guest yang belum pernah di-assign tugas tetap perlu diisi manual.
- Rincian: `docs/MCFITUR-57-AUTO-AKUN-NOTION.md`.

## 16 Des 2026 — REC-02C: integrasi PR #67 (MCFITUR-57, Akun Notion guest)

**Status:** READY FOR TESTING — menunggu verifikasi terfokus owner, pengukuran artefak, dan aktivasi AP-C/AP-D (belum di-stage atau di-commit)

- **Git:**
  - `git fetch origin`; `development` = `origin/development` = `862bd87` (pull ff-only: sudah up to date).
  - Branch `fix/rec-02c-pr67-integration`, lalu `git merge --no-ff --no-commit 1c26648`.
  - Konflik hanya di `docs/PROGRESS.md`; kedua sisi disimpan.
- **Keputusan owner:**
  - D1: hanya untuk guest dari Task Board; `/users` dan Koordinator tidak berubah; Akun Notion manual tetap menang; kecocokan ambigu harus ditautkan manual.
  - D2: suite wajib menjadi 16.
  - D3: versi menjadi `MCFITUR-57`.
- **Temuan C1:** Notion API tidak punya update bersyarat, jadi penautan permanen tidak bisa dibuat aman.
  - Bagian penulisan dihentikan sesuai instruksi owner; kecocokan guest hanya sementara.
  - `mc57LinkAccount` dan log `console.warn` PR dihapus.
  - Alternatif penautan permanen (A: owner menerima risiko; B: konfirmasi oleh Koordinator di menu Pengguna) perlu keputusan terpisah.
- **Perubahan:**
  - `28-legacy-zs.js`: `Fa()` dan `mc57*`. Syarat kecocokan: exact dan unik, cek ulang identitas, tolak email ambigu, tolak konflik kepemilikan, tolak kandidat yang anggota workspace, dan tolak bila `/users` gagal. Single-flight per isolate.
  - `23-legacy-ls.js`: peta guest disimpan pada nilai cache `vol-notion`.
  - `33-mc6-control-center.js`: versi `MCFITUR-57`.
  - Fn tetap `b13ac06b…` (AP-A dan AP-B tidak berubah).
- **Tes:** `alat-uji/mcfitur57/test-auto-akun-notion.mjs` diganti dengan suite berbasis artefak: 23 kasus + 8 mutan (harapan 31/31). **Belum dijalankan.**
- **Persetujuan:** AP-C (pin artefak) menunggu pengukuran owner. AP-D (16 suite) berupa diff usulan. Keduanya belum aktif; lihat `docs/rec02c-approvals/`.
- **Resource (estimasi):**
  - Tidak ada penulisan Notion.
  - Untuk guest yang belum tertaut dan cache dingin: paling banyak 1× `Ba()` (3 query) per isolate per 120 detik.
  - KV, Worker invocation, polling: tidak berubah.
- Rincian: `docs/REC-02C-PR67-INTEGRATION.md`. Security backlog SEC-01 s.d. SEC-03 tetap terbuka.

## 16 Des 2026 — REC-02C: koreksi tes, verifikasi owner, dan aktivasi AP-C/AP-D

**Status:** APPROVALS ACTIVATED IN WORKING TREE — menunggu unit test, gate penuh, 16 suite dari clean checkout, CI hosted, review, dan UAT (belum di-stage atau di-commit)

- **Keputusan owner: opsi C.** Kecocokan guest hanya sementara, tanpa penulisan otomatis ke "Akun Notion". Penautan permanen ditolak karena Notion API tidak punya update bersyarat.
- **Verifikasi owner pertama: MCFITUR-57 24/31.** Tujuh kegagalan semuanya berasal dari harness, mock, atau fixture; tidak ada cacat produksi:
  - query Task Board terfilter (baseline) ikut dihitung sebagai muatan guest;
  - mock mengabaikan filter Notion;
  - fixture `changed-identity` keliru, karena `Ei()` membangun ulang user dari baris akses terkini.
- **Koreksi tes:**
  - mock menghormati filter people;
  - atribusi dipisah (muatan guest = tambahan, query terfilter = baseline);
  - kasus identitas dan pencabutan akses ditambahkan;
  - asersi privasi dibuat presisi;
  - deteksi mutan berbasis kontrol yang lulus.

  Hasil kedua: 34/35.
- **Barrier single-flight:** gerbang 1 menunggu 5 request masuk; gerbang 2 menahan muatan Task Board penuh sampai 5 kedatangan atau isolate diam selama 200 putaran event loop. Pengaman hang 10 detik hanya mencegah proses tergantung dan tidak pernah dihitung sebagai deteksi. Kode produksi tidak diubah.
  - Simulasi Claude di scratchpad hanya menguji logika barrier.
  - Bukti sebenarnya adalah eksekusi owner di bawah. Claude tidak bisa menjalankan suite karena plugin privasi memblokir akses ke `dist/`.
- **Verifikasi owner final** (Node v24.14.0), semua exit 0: MCFITUR-57 **35/35** (27 kasus + 8 mutan), MCFITUR-56 **15/15**, MCFITUR-52 **10/10**, total 60/60. Build produksi PASS, validator call site 44/0, `esbuild/verify.mjs` PASS.
- **Aktivasi:**
  - AP-C (`REC-02C-AP-C-OWNER-APPROVAL-2026-12-16`): pin produksi `b8e20ba1…` / 1.490.144, eksperimental `7d10a1c5…` / 1.429.090.
  - AP-D (`REC-02C-AP-D-OWNER-APPROVAL-2026-12-16`): runner 16 suite, unit test inventaris, dan komentar workflow; identik dengan diff yang direview.
  - AP-A dan AP-B tidak berubah (Fn `b13ac06b…`).
- **Security backlog:** SEC-04 (identitas session usang), SEC-05 (daftar akses fail-open), dan SEC-06 (cache otorisasi 120 detik) ditambahkan ke `docs/SECURITY-BACKLOG-SEC-01-03.md`.
  - Ketiganya ditelusuri dari kode dan belum dikonfirmasi saat runtime.
  - SEC-01 s.d. SEC-06 terbuka dan perlu direview sebelum deployment produksi berikutnya.
  - Batch usulan: SEC-A (04–06) dan SEC-B (01–03).
- **Menunggu:**
  - `npm run test:unit` dan `run-ci.mjs` (penegakan pin);
  - staging, commit, dan PR, masing-masing dengan izin;
  - gate penuh (15 PASS, P1 NOT APPLICABLE) dan 16 suite dari clean checkout;
  - CI hosted, review kontributor lain, UAT, dan pembaruan Notion.
- Deployment produksi belum dilakukan.

## 13 Des 2026 — MCFITUR-58 Kalender & Konten Sosmed [MC-U07], Lembar Kerja Media [MC-U02]

Status **Ready for Testing** di branch `feature/mcfitur-58-kalender-konten-media`, dibuat dari `development` `e3c5166`. Belum di-deploy.

- **Permintaan pemilik:**
  - Kalender konten sosial media dipisah menjadi menu sidebar sendiri.
  - Lembar Kerja Media dibuat sama seperti divisi lain.
  - Konten dikelola dari website (tambah, ganti status, ubah, hapus, salin link).
  - Konten bisa punya beberapa link final dan beberapa link bahan.
- **Keputusan pemilik:** ubah/hapus untuk semua anggota Media dan Koordinator; 2 kolom Text baru di database Content; berbagi = salin link.
- **Penyebab:** server menolak ubah (`canEdit`, `PATCH /api/rows`) dan hapus (`qi`) untuk Staff/Relawan Media di database Content.
- **Perubahan:**
  - Server: `mcMedRow` di `28-legacy-zs.js`; `qi`, `canEdit` dan `PATCH /api/rows` di `31-legacy-Zo.js`. Aturan untuk pengguna dan database lain tidak berubah.
  - Frontend (Fn): route `#/konten`, menu sidebar, tab konten dihapus dari Lembar Kerja, status cepat, Salin link, editor banyak link, kode fitur U07, popup "Yang baru" v58.
  - Label versi Pusat Kendali `MCFITUR-58`.
- **Butuh tindakan pemilik di Notion:** tambah kolom Text `Link Content Final (lainnya)` dan `Link Bahan Konten (lainnya)` di database Content.
- **Tes:**
  - `alat-uji/mcfitur58/test-kalender-konten.mjs` 5/5 PASS; regresi 43–48 PASS; unit 4/4.
  - local-dev smoke (dengan `TMPDIR` di-resolve) Phase 1 83/0/2 NV, Phase 2 60/0/1 NV.
  - verify-all macOS 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 N/A, identik dengan baseline `development`.
  - Uji browser lokal sebagai Koordinator dengan data Content tiruan.
- Assertion label versi di `alat-uji/mcfitur48/test-drive-proyek.mjs` diubah dari "tepat 48" menjadi "48 atau lebih baru" (pola tes 44–47); perlu ikut direview.
- **AE-ASSET-Fn:** digest Fn terdekode kandidat `a257c10ecd0d9bd80763a41b12c41745335d5874ad4c1b88c399ffb348485049`, menunggu review manusia.
- **Rincian:** `docs/MCFITUR-58-KALENDER-KONTEN-MEDIA.md`.

## 16 Des 2026 — REC-02D: integrasi PR #68 (MCFITUR-58), tahap persiapan

Status **Implementation in Progress**. Kandidat **belum lengkap dan tidak boleh di-commit**: fragmen 28 dan 31 masih berisi perluasan izin asli PR #68 yang belum disetujui owner.

- Branch `fix/rec-02d-pr68-integration` dari `development` `dcfcb16`; `git merge --no-ff --no-commit 253d267` (PR #68). `main` = `6510c77` (PR #76 sudah merged, REC-02C ada di main).
- Konflik: Fn (merge semantik di Fn terdekode, kandidat `003cb01f…` / 1.333.545 byte), fragmen 33 (`MCFITUR-58`), PROGRESS.md (kedua sisi). Fragmen 28/31 merge otomatis, identik dengan PR. Belum di-stage.
- Matriks izin, allowlist kolom Content, konsistensi `divisions[]`/`divKey`, dampak SEC-05/06, AP-E, dan rencana mutasi: `docs/REC-02D-PR68-INTEGRATION.md`; usulan AP-E: `docs/rec02d-approvals/AP-E-test-assertions.diff`.
- Belum dijalankan: build, gate, suite fitur. Belum ada commit, push, PR, deploy, atau perubahan Notion.

## 16 Des 2026 — REC-02D batch 2: kebijakan izin final MCFITUR-58 dan persiapan verifikasi

Status **Ready for Testing** (verifikasi owner tertunda). Masih di merge state yang belum di-commit (`fix/rec-02d-pr68-integration`, HEAD `dcfcb16`, MERGE_HEAD `253d267`); belum di-stage.

- **Kebijakan izin (owner O-1 s.d. O-8):** Staff Media hanya boleh mengubah 10 kolom allowlist dan Status pada database Content, dengan identitas terverifikasi dari daftar akses di request itu (`mcAclOk`, mitigasi SEC-05 terbatas). Assignee, Nama Member, Topics (ditunda) dan kolom lain terbatas. Tidak ada hapus/pulihkan baru untuk siapa pun. PIC, Koordinator, Volunteer, Pembina dan non-Media tidak berubah.
- **File produksi:** fragmen 26 (`Ei()` + `mcAclOk`), 28 (`mc58Staff`, `mc58Allow`, `mc58Locked`, `mc58Norm`, `mc58Filter`; `qi()` kembali seperti development), 31 (`canEdit`/`mc58Lock` di GET db, guard dan filter di PATCH rows), 11 (Fn final `862ae3ca…` / 1.333.995: `mc58Nav` memakai `divKey`, `mc58Lock`, teks v58), 33 (`MCFITUR-58`).
- **Tes:** `alat-uji/mcfitur58/test-kalender-konten.mjs` ditulis ulang (17 kasus runtime, frontend, helper; 16 mutan runtime + 3 mutan frontend) — lokal 38/38 PASS. Regresi lokal MCFITUR-56 15/15, MCFITUR-57 35/35, MCFITUR-48 10/10. Validator call site 42 PASS / 2 FAIL (tepat menunggu AP-B).
- **AP-E aktif** (`REC-02D-AP-E-OWNER-APPROVAL-2026-12-16`); AP-A s.d. AP-D masih usulan (`docs/rec02d-approvals/`).
- Dokumen: `docs/REC-02D-PR68-INTEGRATION.md`, revisi di `docs/MCFITUR-58-KALENDER-KONTEN-MEDIA.md`, tambahan di `docs/SECURITY-BACKLOG-SEC-01-03.md` (SEC-05/06 tetap terbuka).
- Belum: gate penuh, 16/17 suite wajib dalam satu run, CI hosted, UAT browser, commit/push/PR, Notion, deployment.

## 16 Des 2026 — REC-02D batch 3A: aktivasi AP-A s.d. AP-D

Status: **Ready for Testing**. Branch `fix/rec-02d-pr68-integration` (HEAD `dcfcb16`, MERGE_HEAD `253d267`); belum di-stage.

- **Bukti owner diterima:** regresi terfokus 98/98 PASS (MCFITUR-58 38, 56 15, 57 35, 48 10; 19 mutan terdeteksi), Node v24.14.0, esbuild 0.28.2, build dan verify eksperimen PASS.
- **Artefak disetujui:** produksi `0889c1d3…` / 1.498.042; Fn `862ae3ca…` / 1.333.995; eksperimen `640e556c…` / 1.434.732; digest fragmen `50950d84…` (40 fragmen).
- **AP-A aktif:** `historical-only.json` `declaredDivergences[3].reviewedAssets.Fn` → `862ae3ca…`; referensi lama dipertahankan.
- **AP-B aktif:** manifest call site 47 entri (+`d1253674a204…` `mc58Bind>onchange` PATCH); validator 44 PASS / 0 FAIL.
- **AP-C aktif:** empat pin `EXPECTED` di `scripts/experiments/esbuild/evidence.mjs`.
- **AP-D aktif:** suite wajib 16 → 17 (+`alat-uji/mcfitur58/test-kalender-konten.mjs`); unit test runner 12/12 PASS.
- **AP-E tetap** (tidak diubah). Source produksi dan Fn tidak diubah setelah pengukuran. Diff persetujuan: `docs/rec02d-approvals/`.
- Topics tetap ditunda; perilaku menambah konten tidak berubah; mitigasi SEC-05 terbatas; SEC-01 s.d. SEC-06 tetap terbuka.
- Belum: gate penuh, run 17 suite wajib, CI hosted, review teknis, UAT browser, commit/push/PR, Notion. Deployment **HOLD**.

## 16 Des 2026 — REC-02E: rekonsiliasi dokumentasi PR #66 dan handover developer

Status: **Ready for Review** (hanya dokumentasi). Branch `docs/rec-02e-status-handover` dari `development` `7f1b16a`. Titik masuk handover: `docs/HANDOVER.md`.

**Status terkini (dicek 16 Des 2026; menggantikan ringkasan 12 Des di PR #66):**
- `development` = `7f1b16a` (PR #77), `main` = `50ba241` (PR #78); tree identik `76995580`.
- Recovery selesai dan terintegrasi: REC-01 (#69), REC-02A (#71), REC-02B (#73), REC-02C (#75), REC-02D (#77); promosi ke `main` lewat #70, #72, #74, #76, #78. MCFITUR-43 s.d. 58 ada di `development` dan `main`, **belum dirilis/di-deploy**.
- Bukti REC-02D (checkout bersih `ae2e590`): gate 15/0/0 + P1 N/A, 17/17 suite wajib, CI hosted sukses pada head PR #77 dan #78. Artefak `0889c1d3…` / 1.498.042, Fn `862ae3ca…`.
- **Penyimpangan kebijakan review:** PR #77 dan #78 di-merge tanpa approval kontributor lain; review PR #77 hanya self-review agen implementasi. Ruleset `protect-integration-v2` nonaktif sejak 8 Des 2026: **pemulihan menunggu tindakan pemilik repo**.
- **Belum dilakukan:** UAT browser, verifikasi Notion asli, pembaruan Notion Peta Fitur/Permintaan Fitur.
- SEC-01 s.d. SEC-06 **terbuka**; mitigasi SEC-05 hanya untuk izin baru Staff Media; Topics ditunda; backlog L1/L2 dicatat di `docs/SECURITY-BACKLOG-SEC-01-03.md`. **Deployment HOLD.**

**Rekonsiliasi PR #66** (`docs/progress-tidy` `1df790d`, hanya `docs/PROGRESS.md`):
- Diambil: tujuan ringkasan status terkini (ditulis ulang di bagian ini dan di `docs/HANDOVER.md` dengan data 16 Des) dan perbaikan level heading entri MCFITUR-48 (`###` → `##`, isi tidak berubah).
- Tidak diambil (usang/bertentangan): posisi branch 12 Des (`main` `dbd2d4a`), status "Terbuka" PR #59–#65 (sudah terintegrasi lewat REC-01/REC-02A/B), CI "gagal sebagai baseline" (CI sekarang hijau), kegagalan tes MCFITUR-51 "thumbnail" (suite MCFITUR-51 lulus dalam 17/17), urutan merge lama, dan anotasi inline pada entri riwayat MCFITUR-43 s.d. 47 (entri riwayat tidak ditulis ulang; status terkini ada di sini).
- PR #66 ditutup sebagai superseded **sesudah** PR REC-02E di-merge.

**Dokumen diubah:** `docs/HANDOVER.md` (baru), `docs/PROGRESS.md`, `docs/SECURITY-BACKLOG-SEC-01-03.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/REFACTORING_MASTER_PLAN.md`, `CLAUDE.md` (§24 status saja). Tanpa perubahan source, tes, workflow, dependensi, konfigurasi, manifest atau pin.

**DX-01:** stash `87fc9dc` dipertahankan (tidak di-apply/drop); diekspor sebagai patch di luar file ter-track (lihat `docs/HANDOVER.md` §7).

## 16 Des 2026 — SEC-A tahap 1: SEC-04 identitas session yang usang

Status: **Ready for Review**. Branch `fix/sec-04-stale-session-identity` dari `development` `59eee9c` (worktree terpisah). Rincian: `docs/SEC-04-STALE-SESSION-IDENTITY.md`.

- `Ei()` (`src/legacy/26-legacy-Ss.js`): "Akun Notion"/"Email Notion" diambil hanya dari baris daftar akses, tanpa fallback nilai session.
- Tes baru `alat-uji/sec04/test-stale-session-identity.mjs`: sebelum perbaikan 3/7 (SEC-04 terkonfirmasi offline), sesudah 7/7 (+ mutan terdeteksi).
- `alat-uji/mcfitur57` kasus `stale-session-email`: dunia uji dipindah ke jalur SEC-05 (gagal baca sesaat), assertion tidak diubah; 35/35. **Perlu review.**
- 17 suite wajib PASS (dijalankan langsung); unit PASS; verify-all macOS 9/6/1, identik dengan baseline `development` di mesin ini.
- Artefak kandidat `75638d87…` / 1.498.246; Fn tidak berubah. Pin esbuild belum diperbarui (perlu review). CI hosted dan CI eksperimen belum dijalankan.
- Owner menyetujui (16 Des, "Setuju keduanya") perubahan tes MCFITUR-57 dan suite SEC-04 sebagai suite wajib ke-18; inventaris dan unit test (16/16) diperbarui.
- CI eksperimen lokal (macOS): build, differential 13/13, workerd, tes bukti 17/17 PASS; ditolak hanya karena platform (bukti wajib Linux/Windows). Pin esbuild diperbarui: produksi `75638d87…` / 1.498.246, eksperimen `525579ad…` / 1.434.936 (perlu review).
- Belum: commit/push/PR, CI hosted (verify-all, experimental linux/windows). SEC-05 dan SEC-06 tetap terbuka. **Deployment HOLD.**

## 16 Desember 2026 — MCFITUR-59 Kalender & Konten Sosmed: Caption/Brief, penugasan, dokumen & link tugas, tombol kartu, hapus Template & Repliz [MC-U07]

- Status teknis: **Ready for Testing**. Belum commit/push/PR. Deployment **HOLD**.
- Branch `feature/mcfitur-59-konten-brief-assign` dari `development` `7f1b16a`. Remote `development` sudah `59eee9c` (PR #79, docs saja); merge menyusul dengan persetujuan.
- Detail, keputusan pemilik D1–D4, rollback, dan usulan isi Notion: `docs/MCFITUR-59-KONTEN-BRIEF-ASSIGN.md`.
- Server:
  - `POST /api/konten/<id>/assign` (Koordinator/PIC Media; target PIC/Staff aktif semua divisi; notifikasi hanya ke orang baru);
  - modul dan rute Repliz dihapus;
  - `/api/me` tanpa `repliz` (−1 baca KV untuk non-Koordinator).
- Frontend (Fn): Caption / Brief, pemilih penugasan, editor Dokumen & link tugas, tombol kartu Kelola/Bagikan/Hapus, Template disembunyikan, Repliz dihapus, entri "Yang baru" v59.
- Fn terdekode kandidat: `26369a9ab4a47b2396e4ca6418cf203426bbcb36e8418f2b1e94667b5a82b6a1`. **Belum direview.**
- dist: 1.475.131 byte, sha `d746b290…`.
- Tes (macOS, mock):
  - suite baru `alat-uji/mcfitur59/test-konten-assign.mjs`: 16/16 PASS (6 mutan terdeteksi);
  - mcfitur58: 38/38, setelah 1 assertion Repliz diganti (perlu review);
  - 17 suite wajib dijalankan satu per satu: semua PASS. `run-feature-suites.mjs` menolak jalan karena verify-all macOS tidak `ok`;
  - unit test PASS; listener lifecycle 22/0;
  - local-dev smoke: Phase 1 83/0/2 NV, Phase 2 60/0/1 NV;
  - uji browser lokal (data tiruan): form, pemilih, simpan + assign, detail, kartu dan `/api/repliz` 404 sesuai rancangan.
- verify-all macOS: 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9), sama dengan baseline gzip-macOS. Penyebab FAIL baru yang **memang diharapkan** dan butuh review manusia:
  - A4 `AE-ASSET-Fn` (aset berubah);
  - A4 `AE-CLIENT-CALLSITES` (manifest call site belum diikat ke Fn baru; 2 call site simpan di `ke>onsubmit` ditandai karena hasilnya kini ditangkap);
  - A4 `AE-NOTIF-READS` serta A9 T3.6/T3.16 (jumlah `.get(` raw di Fn berubah relatif terhadap profil). **Perlu ditelaah reviewer.**
- CI hosted Linux belum dijalankan.
- Pemilik: tambah kolom Text `Dokumen & Link Tugas` di database Content.
- Keputusan terbuka: bolehkan Staff Media mengisi kolom dokumen (allowlist REC-02D).
- Notion Peta Fitur / Permintaan Fitur belum diperbarui.
- **Addendum 16 Des 2026** (dilaporkan pemilik lewat sesi Claude lain; belum diverifikasi di sesi ini):
  - Produksi menjalankan build gabungan **MCFITUR-59 + SEC-04**: `worker-kandidat-MCFITUR-59+SEC-04.js`, 1.475.335 byte, sha256 `111ecc10…12620`. Version ID Cloudflare tidak dicatat.
  - Kolom Notion `Dokumen & Link Tugas` sudah dibuat dengan persetujuan pemilik.
  - Saat integrasi, branch ini wajib di-merge dengan `development` yang sudah berisi PR #81 (SEC-04), agar SEC-04 tidak hilang dari build berikutnya.
  - Status Notion Permintaan Fitur tetap **Siap Dites** sampai pemilik mengonfirmasi uji produksi.
- **D5 (16 Des 2026, keputusan pemilik; diimplementasikan oleh sesi Claude lain di working tree ini):** PIC Media boleh menghapus dan memulihkan kartu Content.
  - Perubahan: `qi()` di `28-legacy-zs.js`.
  - Staff Media tetap tidak bisa menghapus.
  - Tes: mcfitur59 19/19 dan mcfitur58 38/38, dijalankan ulang di sesi ini. Perubahan tes `flags-matrix` dan `delete-restore` perlu review manusia.
  - Kandidat gabungan MCFITUR-59 + SEC-04 + D5: `worker-kandidat-MCFITUR-59+SEC-04-hapus-PIC-Media.js`, sha256 `84d6b25a…22e4dd`, 1.475.450 byte. Belum di-deploy menurut laporan.
- **D5 final (16 Des 2026; menggantikan versi PIC-saja di atas):**
  - PIC Media **dan Staff Media terverifikasi** boleh menghapus dan memulihkan kartu Content. Perubahannya di `qi()`: `te(a) || mc58Staff(a, i)` ditambah klausa PIC Media.
  - Tes dijalankan ulang di sesi ini: mcfitur59 21/21 dan mcfitur58 38/38. Perubahan tes perlu review manusia.
  - Kandidat gabungan `worker-kandidat-MCFITUR-59+SEC-04-hapus-PIC-Staff.js`: sha256 `be7f3cf7…b5bebd`, 1.475.628 byte. Kandidat versi PIC-saja sudah dihapus.
- **Perbaikan bug "Lihat sebagai" (16 Des 2026, laporan pemilik; diperbaiki sesi Claude lain):**
  - Gejala: Staff Media dalam mode lihat-sebagai tidak melihat tombol Kelola dan Hapus.
  - Penyebab: `Os()` membuat objek baru yang kehilangan penanda `mcAclOk`.
  - Perbaikan: penanda diteruskan hanya bila baris asli terverifikasi. Penulisan tetap butuh `X-View-As-Edit`.
  - Tes dijalankan ulang di sesi ini: mcfitur59 23/23, mcfitur58 38/38.
  - Kandidat gabungan `worker-kandidat-MCFITUR-59+SEC-04-hapus-viewas.js`: sha256 `b1e8b42c…89eb5e976`, 1.475.921 byte. Kandidat sebelumnya dihapus. Belum ada commit.

## 16 Des 2026 — MCFITUR-59 R-1: teks "Yang baru" v59 disesuaikan dengan D5

- Keputusan pemilik (16 Des 2026, "Ya, ubah teksnya"): "(Hapus khusus Koordinator)" → "(Hapus untuk Koordinator, PIC Media, dan Staff Media)". Hanya teks; perilaku dan call site tidak berubah.
- Fn `26369a9a…` → `a6c8da5b…`/1.309.343; `dist/worker.js` `b1e8b42c…` → `db086ae0…`/1.475.929. Pin esbuild (AP-C) dan paket AP-A/AP-B diukur ulang; rincian di `docs/mcfitur59-approvals/README.md` ("Bukti sesudah R-1").
- Tes: mcfitur59 23/23, mcfitur58 38/38, unit 16/16, A3 31/0/0, validator AP-B usulan 43/1 (hanya referensi persetujuan), CI eksperimen lokal 6/6 (ditolak hanya platform).
- Penyebab CI `verify-all` PR #83 gagal (A4, A9 T3.6e): AP-A dan AP-B belum diaktifkan. Butuh referensi persetujuan yang ditulis manusia; Claude tidak menulisnya.
- Belum: commit/push, CI hosted pada commit baru, aktivasi AP-A/AP-B, review kontributor lain. **Deployment HOLD.**

- **Correction batch PR #83 (16 Des 2026):**
  - PF-1 (`/api/me` `repliz: false`), PF-2 (`qi()` kembali ke REC-02D; D5 tidak disetujui), PF-3 (`mcAclOk` wajib untuk penugas) dan AP-D (suite wajib ke-19) diterapkan di working tree. Belum ada commit.
  - Uji terarah: mcfitur59 29/29, mcfitur58 38/38, SEC-04 7/7, MCFITUR-57 35/35; legacy `test` 172/1 (HC02 menunggu AP-A); transition 55/1 (T3.6e menunggu AP-B).
  - Kandidat `9c5583d3…` / 1.476.009 byte; esbuild eksperimental `1f63a56e…` / 1.412.512 byte.
  - Usulan AP-A/AP-B/AP-C/AP-E1/AP-E2/PF-4: `docs/mcfitur59-approvals/README.md`.
  - Detail: `docs/MCFITUR-59-KONTEN-BRIEF-ASSIGN.md` (bagian "Correction batch PR #83").
  - Version ID produksi aktif belum dikonfirmasi; build D5 mungkin aktif di produksi.

- **Final correction batch PR #83 (16 Des 2026):** keputusan pemilik diterapkan.
  - Target penugasan hanya PIC/Staff aktif Media; endpoint `GET /api/konten/kandidat` (data minimal); `base` + 409 untuk form basi; notifikasi gagal dilaporkan sebagai jumlah; PF-4 sanitasi URL dokumen.
  - Staff Media mengedit dokumen tetap baca-saja (blocker: desain ulang REC-02D per baris). AP-E1 diterapkan. Mutan relokasi AP-E2 ditambahkan (E2 belum disetujui).
  - Uji: mcfitur59 37/37 (21 mutan), mcfitur58 38/38, SEC-04 7/7, MCFITUR-57 35/35, A6 0 FAIL, A10 137/137; legacy `test` 172/1 (HC02 → AP-A); transition 55/1 (T3.6e → AP-B).
  - Kandidat final: Fn `650ba25d…`, Worker `3c1c5cc8…`/1.478.405, esbuild `67b2c126…`/1.413.832. Usulan final: `docs/mcfitur59-approvals/README.md`.
  - Belum commit; deploy HOLD; version ID produksi belum dikonfirmasi.

## 16 Des 2026 — Rekonsiliasi MCFITUR-59 (PR #83)

- Riwayat R-1 tetap dicatat. Keputusan R-1 mengenai D5 telah digantikan setelah pemilik mengonfirmasi penolakan D5 bersama kontributor lain. Hapus dan pulihkan konten tetap khusus Koordinator.
- Kandidat yang dipertahankan berasal dari checkpoint `9fcddbb` dengan Fn `650ba25d…` dan Worker `3c1c5cc8…`. Paket persetujuan R-1 diarsipkan. AP-A, AP-B, AP-C, dan AP-E2 masih menunggu persetujuan final. Deployment tetap **HOLD**.

## 16 Des 2026 — MCFITUR-59 Batch B/C (PR #83)

- Baseline rekonsiliasi lokal `9c7e070`. Koreksi usulan AP-E2 mengatribusikan baca langsung berdasarkan fungsi, baris, kolom, dan jumlah kemunculan. Kredit `nr` mensyaratkan hilangnya situs referensi yang tepat. Baca lain, penggunaan binding baru yang tidak teratribusi, atau hasil scan yang ambigu menolak kredit. Pemeriksaan Qn, strict-key, dan anggaran baca tetap berlaku.
- Dokumentasi membatasi aturan Media-only ke endpoint penugasan khusus, membedakan tes form basi berurutan dari konkurensi, dan mencatat bahwa `notifyFailed` hanya menghitung riwayat in-app. Paket R-1 tetap superseded, keenam arsip tetap utuh, dan penomoran AP-E1/AP-E2 tercatat. Kontrak generik REC-02D, PF-1 sampai PF-4, dan hapus/pulihkan khusus Koordinator tetap berlaku pada kandidat.
- Build menghasilkan Fn `650ba25d…` dan Worker `3c1c5cc8…`. Bundle eksperimental Windows direproduksi sebagai `67b2c126…` tanpa mengubah pin. A6 lulus 101 assertion tanpa perubahan baseline. A10 lulus 137/137 skenario, 571/571 cek, dan 63/63 assertion sumber daya. Legacy `test` 172 lulus, satu gagal (HC02/AP-A), sembilan dilewati. Equivalent call site masih menunggu AP-B.
- Transition versi akhir mencatat 55 lulus dan satu gagal (T3.6e menunggu AP-B). T3.16 menolak 29/29 mutan dengan alasannya, menerima tiga kontrol sumber, dan lulus 19/19 cek runtime pada kandidat. Hasil dan batas atribusi didokumentasikan di `docs/mcfitur59-approvals/README.md`.
- Sumber produksi, registri persetujuan, pin, arsip, dan backup dipertahankan. AP-A, AP-B, AP-C, dan AP-E2 menunggu persetujuan final. AP-C juga menunggu bukti hosted Linux/Windows beserta tahap compare. Identitas deployment Cloudflare aktif belum diverifikasi. Deployment tetap **HOLD**.

## 16 Des 2026 — MCFITUR-59 Batch C ditutup, Batch D disiapkan (PR #83)

- Review teknis terarah AP-E2: **APPROVE WITH NON-BLOCKING NOTES**. M-2 selesai secara teknis. Verdict review bukan persetujuan pemilik.
- Pemilik mengakui C-1 (opsi A): atribusi situs baca KV yang lebih ketat berlaku untuk semua kandidat, dan perubahan pada situs baca yang dilindungi butuh pembaruan validator yang direview. Validasi yang sadar refactoring dievaluasi terpisah saat perencanaan modernisasi. C-2 dan C-3 dicatat sebagai keterbatasan analisis statis; tidak ada perbaikan opsional.
- Paket persetujuan final gabungan AP-A sampai AP-E2, keputusan pemilik yang tersisa, perintah verifikasi PowerShell, dan blocker rilis: `docs/mcfitur59-approvals/BATCH-D-FINAL-APPROVAL.md`. README paket persetujuan diperbarui: konfirmasi D5 dari kontributor lain dicatat sebagai belum tercatat, bukan terkonfirmasi.
- Identitas diverifikasi tanpa perubahan sumber: Fn `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6`, Worker `3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c`, bundle eksperimental Windows lokal `67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7`.
- Tidak diubah: sumber produksi, validator AP-E2, mutan, dependensi, registri persetujuan, pin bukti, arsip R-1. Belum commit atau push; regresi penuh belum dijalankan. Deployment **HOLD**.

## 16 Des 2026 — MCFITUR-59 Batch D: persetujuan pemilik diterapkan (PR #83)

- Persetujuan pemilik diterapkan di working tree (belum di-commit):
  - AP-A `MCFITUR-59-AP-A-OWNER-APPROVAL-2026-12-16`: hanya deklarasi HC02 di `historical-only.json`, `reviewedAssets.Fn` → `650ba25d…`;
  - AP-B `MCFITUR-59-AP-B-OWNER-APPROVAL-2026-12-16`: entri 48–52 dan `candidateFn` → `650ba25d…`, entri 1–47 tetap;
  - AP-C `MCFITUR-59-AP-C-PIN-AUTHORIZATION-2026-12-16`: pin `EXPECTED` → `3c1c5cc8…`/1.478.405 dan `67b2c126…`/1.413.832, verifikasi hosted tertunda;
  - AP-E1 `MCFITUR-59-AP-E1-OWNER-APPROVAL-2026-12-16`: menggantikan referensi lama buatan Claude di komentar tes;
  - AP-E2 `MCFITUR-59-AP-E2-OWNER-APPROVAL-2026-12-16`: komentar referensi saja, logika validator dan mutan tidak berubah.
- AP-D tetap 19 suite, tidak diubah. Arsip R-1 tetap byte demi byte. D5 dan freeze kolaborasi belum terkonfirmasi oleh kontributor lain.
- Hanya pemeriksaan integritas terarah yang dijalankan. Build penuh, unit test, `verify-all`, 19 suite, `run-ci.mjs`, dan CI hosted belum dijalankan. Commit, push, dan deployment belum diotorisasi (HOLD).

## 16 Des 2026 — MCFITUR-59 verifikasi lokal final dan commit lokal (PR #83)

- Verifikasi lokal pada HEAD `9c7e070` + 11 perubahan persetujuan (Windows, Node v24.14.0):
  - `verify-all` run `2026-12-16T105832061Z-18984`: 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE. A4 548 + 19 divergensi terdeklarasi / 0 gagal, equivalents 11/11; A6 101 assertion; A9 56/56; A10 137/137. Bukti: `alat-uji/mcfitur34/work/verify-all.json`.
  - Unit test 16/16 dan 19/19 feature suite, dijalankan ulang oleh Claude karena runner tidak menyimpan laporan. Log disimpan di `E:\project\backup-mcfitur59-20261216\evidence-20261216\`.
  - Bukti esbuild lokal Windows `run-ci.mjs` run `local-c976fcdbf6a4fc94877a89b2a0af7e9b`: 6 langkah PASS (`tmp/esbuild-poc/mc42a-evidence.json`).
  - Identitas: Fn `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6` (1.309.556), Worker `3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c` (1.478.405), eksperimental `67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7` (1.413.832).
- Pemilik meminta kontributor lain membekukan pengembangan sampai pemilik mengumumkan integrasi MCFITUR-59 selesai. Pengakuan kontributor belum tercatat. Persetujuan D5 oleh kontributor tetap keputusan terpisah dan belum tercatat.
- Commit lokal diizinkan pemilik. Push, CI hosted (termasuk AP-C Linux/Windows/compare), review PR manusia, dan identitas deployment Cloudflare masih tertunda. Deployment **HOLD**.

## 16 Des 2026 — SEC-A tahap 2: SEC-05 daftar akses fail-closed (opsi B)

Status: **Ready for Review** (lokal). Branch `fix/sec-05-access-list-fail-closed` dari `development` `7ecdc19` (worktree terpisah). Rincian: `docs/SEC-05-ACCESS-LIST-FAIL-CLOSED.md`.

- Keputusan pemilik 16 Des 2026: opsi B (fail-closed untuk tulis dan permintaan level Koordinator; baca biasa tidak berubah).
- `Ei()` (fragmen 26): penanda `mcAclVerified`. Fragmen 29: `mcAclGate` → 503 + `Retry-After: 30`. Fn tidak berubah. Tanpa request Notion/KV tambahan.
- Suite baru `alat-uji/sec05`: 14/14 (6 mutan terdeteksi). 18 suite wajib PASS (dijalankan satu per satu); unit 16/16.
- MCFITUR-58: isolasi lapisan untuk kasus REC-02D `stale-session-fallback` + kasus baru SEC-05; 40/40. **Perlu review.**
- verify-all macOS 7/8/1: H1, H3, H4, A4, A8, A9 = baseline; H2 juga gagal pada salinan `origin/development` (lingkungan); **A7 KI-09 berubah sesuai rancangan** (pesan forum ditolak 503 saat daftar akses gagal). Usulan perubahan registry KI-09 menunggu persetujuan manusia.
- Artefak kandidat `9d0a984a…` / 1.499.549. Pin esbuild belum diperbarui; CI hosted belum. **Deployment HOLD.**
- KI-09 disetujui pemilik (16 Des 2026, "Setuju KI-09"): `expected` menjadi `{httpStatus:503, notionFirst:4, retryDelaysFirst:3, notionSecondQueries:4}`, precondition = pesan ditolak SEC-05. verify-all macOS sekarang 8/7/1 (A7 PASS; sisa FAIL = lingkungan, sama dengan baseline).

## 16 Des 2026 — PR #84: integrasi `development` (MCFITUR-59) ke SEC-05

- Merge `origin/development` (`a1d2ef6`, berisi PR #83) ke `fix/sec-05-access-list-fail-closed` (`1d06d11`). Konflik `PROGRESS.md` diselesaikan dengan mempertahankan kedua riwayat. Konflik pin `evidence.mjs` diselesaikan dengan identitas yang diukur dari hasil merge.
- Pin esbuild (otorisasi pemilik `SEC-05-PR84-AP-C-OWNER-AUTHORIZATION-2026-12-16`): produksi `020302041e2daed795dd9f6982ea91df2623bac544b532b27b12685e05c91a59` / 1.479.708, eksperimental `66755869a61e448d09470ff427a02e2010d8881f5a28d4e5828976f788ef3286` / 1.414.229. Fn tetap `650ba25d…`; persetujuan Fn dan manifest call site MCFITUR-59 tidak berubah. Verifikasi hosted Linux/Windows/compare tertunda.
- Tes MCFITUR-59 disesuaikan dengan pola isolasi lapisan SEC-05 dari MCFITUR-58 (diotorisasi pemilik):
  - `stale-session` dan mutannya berjalan pada salinan uji yang hanya menetralkan pemanggilan `mcAclGate`, dengan assertion tetap; anchor harus muncul tepat sekali, kalau tidak tes gagal tertutup (dibuktikan dengan probe);
  - kasus baru `stale-session-sec05` pada artefak asli: assign Koordinator/PIC dan daftar kandidat Koordinator ditolak 503 tanpa baca halaman atau tulis; daftar kandidat PIC Media tetap 403 dari guard MCFITUR-59, karena baca biasa non-Koordinator lolos gerbang sesuai opsi B;
  - mutan baru `sec05-gate-removed`.
  - Hasil: 40/40.
- Pengecualian pengujian lokal untuk PR #84 (diotorisasi pemilik): `verify-all` penuh dan semua suite wajib diserahkan ke CI hosted. Yang dijalankan lokal: build dan identitas, MCFITUR-59 40/40, serta SEC-05 14/14, MCFITUR-58 40/40, MCFITUR-57, dan SEC-04 pada kandidat produksi yang sama. Deployment **HOLD**.

## 16 Des 2026 — PR #84: SEC-05 menjadi suite wajib ke-20

- Atas otorisasi pemilik, `alat-uji/sec05/test-access-list-fail-closed.mjs` didaftarkan sebagai suite wajib ke-20 di `scripts/run-feature-suites.mjs`. Ke-19 suite yang sudah ada tidak berubah.
- Unit test inventaris (`scripts/tests/rec02a-feature-suites.unit.test.mjs`) sekarang mengunci 20 suite, dan komentar jumlah suite di `regression.yml` diperbarui. Logika runner dan perilaku fail-closed-nya tidak berubah.
- Kode produksi, perilaku SEC-05, assertion MCFITUR-59, validator, dan pin artefak tidak diubah.
- Yang dijalankan lokal: hanya unit test. Regresi penuh dan ke-20 suite wajib diserahkan ke CI hosted pada commit final. Deployment **HOLD**.

## 17 Des 2026 — MCFITUR-61: format notulensi standar + nomor undangan otomatis

Status: **Ready for Review** (lokal, belum commit). Branch `feature/mcfitur-61-format-notulensi` dari `development` `da94d3a` (worktree terpisah). Rincian: `docs/MCFITUR-61-FORMAT-NOTULENSI.md`.

- Keputusan pemilik 16 Des 2026 ("Setuju ketiganya"): tetap database "Notulensi Rapat" (`Ee`); nomor `NNN/UND/<KODE>/MC/<BULAN ROMAWI>/<TAHUN>` berurutan per kode per tahun; Ketua Rapat = pembuat rapat.
- Fragmen baru `src/legacy/27-mc61-notulensi-format.js`, disisipkan di `build` manifest setelah `27-legacy-mc-lbdef.js` (bagian `baseline` tidak berubah). Kedua jalur pembuatan notulensi memakainya: fragmen 31 `POST /api/meetings` dan fragmen 27 `POST /api/meetings/:id/notulensi {action:"create"}`.
- Tanpa perubahan skema Notion, tanpa KV baru (hanya field `project` di record `meet:`), dan Fn tidak berubah. Notion: +1 query per pembuatan notulensi.
- Suite baru `alat-uji/mcfitur61/test-format-notulensi.mjs`: unit 30/30, skenario artefak 8/8, mutan 12/12 terdeteksi. **Belum didaftarkan sebagai suite wajib** (perubahan `run-feature-suites.mjs` = AP-D, menunggu persetujuan).
- Lokal (macOS): build OK; unit 16/16; validator call site 44/0; ke-20 suite wajib PASS dijalankan satu per satu (runner menolak karena verify-all macOS tidak hijau); verify-all 8/7/1, dengan FAIL H1, H2, H3, H4, A4, A8, A9 = kegagalan lingkungan baseline macOS (assertion Fn historis/gzip; Fn tidak diubah).
- Artefak kandidat `dist/worker.js` `9cd04fa16754be891a90a871a151e22636ecbb6b28ee5b36669985170c340ab0` / 1.485.402; eksperimental `90854b7a17d1422b5ef8dee99313bdf9e0d61a08553833fe3630138fdc4dfdf6` / 1.418.276. Pin esbuild di `evidence.mjs` diperbarui ke nilai ini; **perlu ditinjau/diotorisasi pemilik (AP-C)**. CI eksperimental lokal hanya ditolak karena platform. CI hosted belum dijalankan.
- Perlu konfirmasi pemilik: daftar undangan tidak lagi ditulis di isi halaman (kolom Hadir dibiarkan kosong sesuai template).
- Notion Permintaan Fitur dan Peta Fitur belum diperbarui. Deployment **HOLD**.

## 17 Des 2026 — MCFITUR-61: keputusan pemilik + kolom Hadir terisi otomatis (PR #87)

- Pemilik menyetujui keempat butir di PR #87 dalam sesi (17 Des 2026, "ya semua"):
  - AP-C pin esbuild;
  - AP-D suite wajib ke-21;
  - kolom Hadir diisi daftar undangan;
  - pembaruan catatan Notion.
- Kolom Hadir: `mc61Attendees` menggabungkan email peserta (nama undangan bila ada) dan undangan WA tanpa email, tanpa duplikat, maksimal 60 baris + baris sisa. Dipakai di kedua jalur (fragmen 31 dan 27). Tanpa request tambahan.
- AP-D: `alat-uji/mcfitur61/test-format-notulensi.mjs` didaftarkan sebagai suite wajib ke-21 (`run-feature-suites.mjs`; inventaris unit test 21; komentar `regression.yml`).
- AP-C: pin esbuild produksi `813738fabc05ab2858d48b28d5937845112eb67c978006dc8ab288f341b52495` / 1.486.941, eksperimental `38884c05aa46a78865a7c5add057ed293711695c2f35532a065aa7574f9ffa0c` / 1.419.488.
- Lokal (macOS):
  - MCFITUR-61: unit 34/34, skenario 9/9, mutan 15/15.
  - 21 suite wajib PASS (dijalankan satu per satu).
  - Unit 16/16; call site 44/0.
  - verify-all 8/7/1, dengan FAIL = baseline lingkungan macOS.
  - CI esbuild hanya ditolak karena platform.
- CI hosted, review `muamalahcircle`, dan UAT tertunda. Deployment **HOLD**.

## 17 Des 2026 — MCFITUR-61 lanjutan: kode rapat proyek dari nama proyek

- Keputusan pemilik (17 Des 2026, lewat pilihan di chat):
  - kode proyek otomatis dari nama proyek;
  - format `001/UND/PKM/MC/XII/2026`, menggantikan kode tunggal `PRJ`.
- `mc61ProjectCode`:
  - huruf depan tiap kata + angka utuh, maks. 6 karakter;
  - nama satu kata → 3 huruf;
  - bila lebih dari 6 karakter, angka dipotong menjadi 2 digit terakhir;
  - aksen dan tanda petik dibuang;
  - bentrok dengan kode divisi/terpakai → ditambah "1";
  - nama kosong → PRJ.
- Kedua jalur memakainya. Fragmen 31 menyimpan `projectName` di `meet:`. Fragmen 27 membaca `projectName`, atau `proj:<id>` untuk record yang belum punya nama.
- Lokal (macOS):
  - MCFITUR-61: unit 34/34, skenario 11/11 (termasuk `POST /api/projects/:id/rapat`), mutan 21/21;
  - 21 suite wajib PASS; unit 16/16; call site 44/0;
  - verify-all = baseline lingkungan macOS; CI esbuild hanya ditolak karena platform.
- Pin esbuild baru: produksi `0711491726e2f27c11fd0cd503b2e25eaf93cfeab3e14f15ccae91b85a6b5b89` / 1.488.812, eksperimental `13ad123ab5d6a91c66e55bf83ae96d4e92dd96c2539c3e7f707ca5892e8c48e0` / 1.420.511. Disetujui pemilik dalam sesi (17 Des 2026, "Ya, lanjutkan").
- Deployment **HOLD** (pemilik: tunda sampai UAT).

## 17 Des 2026 — MCFITUR-61: perbaikan CI A4 setelah PR #89

- PR #89 di-merge ke `development` (`c87465d`) saat CI `verify-all (generated artifact)` **gagal**. Langkah A4: Track A equivalent `AE-CRITICAL-READS` 29 > referensi 28, sehingga dua declared divergence `test-t2c` menjadi stale.
- Penyebab: aksi create notulensi (fragmen 27) menambah baca non-strict `M(e, "proj:" + c.project)` sebagai cadangan nama proyek.
- Perbaikan: baca itu dihapus. Record tanpa `projectName` → kode `PRJ`. Tidak ada record produksi yang terdampak, karena field `project` belum pernah di-deploy.
- Pelajaran: di macOS, A4 selalu gagal karena lingkungan. Sebelum push, periksa juga baris "Track A equivalents" dan `AE-CRITICAL-READS` di laporan lokal.
- Gate dijalankan oleh pemilik di terminal, karena plugin privasi menolak skrip yang membaca artefak:
  - `AE-CRITICAL-READS` 28 (referensi 28), Track A equivalents 11/11;
  - 21 suite wajib PASS, unit 16/16, call site 44/0;
  - verify-all = baseline lingkungan macOS; CI esbuild hanya ditolak karena platform.
- Pin esbuild: produksi `ebf056d1b4e79fee5a58c42bc42204138fb9622306b1bce34159d070a87fb0d9` / 1.488.810, eksperimental `feb6a56a46232ff3d8c8d4dae7796d6b6d9530b456dae342b242ca05a0977b9a` / 1.420.462 (perbaikan atas persetujuan pemilik "ya kerjakan", 17 Des 2026).
- Deployment **HOLD**. Jangan rilis dari `development`/`main` sebelum perbaikan ini di-merge dengan CI hijau.

## 17 Des 2026 — MCFITUR-62: notulensi sepenuhnya di website (Ready for Testing)

- Permintaan owner: notulensi semua divisi dan proyek dibaca, ditulis dan dilihat di website tanpa membuka Notion. Penulis = notulen yang ditunjuk ketua rapat.
- Keputusan owner:
  - hak lihat sesuai divisi/proyek/undangan (Koordinator dan Pembina melihat semua);
  - hak tulis untuk ketua rapat, notulen yang ditunjuk, dan Koordinator;
  - foto disimpan di Notion (maks. 5 MB);
  - owner menyetujui semua pilihan teknis yang direkomendasikan.
- Branch `feature/mcfitur-62-notulensi-website` (worktree `muamalah-circle-MIS-new-mcfitur62`, dari `cf1cf57`). Belum di-commit.
- Perubahan:
  - fragment baru `src/legacy/27-mc62-notulensi-web.js` (`/api/notulensi…`);
  - metadata akses `ntl:<id>` dan indeks `ntlidx` ditulis saat notulensi dibuat (fragment 27 dan 31);
  - feed Update menuju `#/notulensi?id=`;
  - Fn: menu Notulensi, pop-up, editor, unggah foto, atur notulen, tombol notion.so diganti pop-up, tab Notulensi divisi.
  - Detail: `docs/MCFITUR-62-NOTULENSI-WEBSITE.md`.
- Pelajaran:
  - (1) kunci cache klien Notion memakai id ber-strip `x(id)`;
  - (2) artefak harus di-build ulang sebelum tes skenario;
  - (3) jangan menambah `MC_KV.get` mentah (AE-NOTIF-READS): pakai `mc35ReadList`/`M`;
  - (4) jangan menambah `addEventListener` global di Fn (AE-POLLING-LIFECYCLE): pakai `onclick`;
  - (5) urutan rute Fn yang dikunci tes MCFITUR-46 dan 50 harus tetap utuh.
- Tes lokal:
  - suite MCFITUR-62: unit 55/55, skenario 6/6, mutan 21/21 (didaftarkan sebagai suite wajib ke-22, AP-D);
  - 22/22 suite wajib + mcfitur50 PASS, unit 16/16;
  - verify-all: baseline macOS. Track A 9/11, sisa 2 = AE-ASSET-Fn dan AE-CLIENT-CALLSITES (menunggu AP-A/AP-B);
  - esbuild: hanya identitas artefak (menunggu AP-C).
- Artefak kandidat sha256 `0813823b388892a04bd714a9243cde067cee999335216e0dbcee7f904d78e264`, 1.514.031 byte. Belum diverifikasi CI. Belum di-deploy.
- 17 Des 2026, persetujuan owner ("Ya, setujui"):
  - AP-A: `reviewedAssets.Fn` → `a780327b…`;
  - AP-B: call site 53–59;
  - AP-C: pin esbuild production `0813823b…`/1.514.031, experimental `e3a10ae4…`/1.441.988.
- Hasil setelah diterapkan:
  - Track A 11/11, call site 44/0;
  - 22/22 suite, unit 16/16;
  - verify-all hanya baseline macOS, esbuild hanya ditolak karena platform.
- Belum di-commit, belum diverifikasi CI hosted, belum di-deploy.
- 17 Des 2026, MCFITUR-62b:
  - Hak kelola notulensi untuk PIC divisi dan pimpinan proyek (PIC/Ketua/PJ/Leader/pemilik/kapabilitas rapat).
  - Pin esbuild diganti (AP-C, disetujui owner): production `d45b51753a36…`/1.514.916, experimental `d4e1c5fe687f…`/1.442.557.
  - Notion:
    - 33 notulensi lama dipindah dari "MC - Notulensi Rapat" ke "Notulensi Rapat";
    - kolom `Files & media` dan opsi MC Talks/Koordinator ditambahkan;
    - dua template kosong dibuang ke Sampah.
- Hasil tes:
  - suite mcfitur62 unit 66/66, skenario 6/6, mutan 25/25;
  - 22/22 suite, unit 16/16, call site 44/0, Track A 11/11;
  - esbuild hanya ditolak karena platform.
- Belum di-commit, belum di-deploy. Rincian: `docs/MCFITUR-62-NOTULENSI-WEBSITE.md`.
- 17 Des 2026, MCFITUR-62c: notulen dipilih dari daftar akun (per tim proyek / divisi), bukan lagi dengan mengetik email.
  - Endpoint baru `GET /api/notulensi/:id/calon`.
  - Fn: digest `a8bd22dc28e5…`.
- Hasil tes:
  - suite mcfitur62: unit 72/72, skenario 6/6, mutan 27/27;
  - 22/22 suite wajib, unit 16/16.
- Menunggu persetujuan owner sebelum ditutup:
  - AP-A (digest Fn), AP-B (2 call site), AP-C (pin esbuild);
  - setelah diterapkan, Track A 9/11 harus menjadi 11/11.
- Belum di-commit, belum di-deploy.
- 17 Des 2026, MCFITUR-62c: persetujuan owner ("Ya, setujui") diterapkan.
  - AP-A: Fn `a8bd22dc…`.
  - AP-B: call site GET `notulensi/…/calon` baru + POST notulen diturunkan ulang.
  - AP-C: pin esbuild production `1b89de93…`/1.517.973, experimental `15954e16…`/1.445.189.
- Hasil: Track A 11/11, call site 44/0; verify-all hanya baseline macOS; esbuild hanya ditolak karena platform.

## 18 Desember 2026 — Phase 0, penguatan regresi A4 untuk notulensi MCFITUR-61

- Branch `fix/phase-0-a4-notulensi-regression` dibuat dari `002e5eb0bb3c0625b94dd10150cb45fc3a2aa688`, setelah pemeriksaan langsung ke GitHub mengonfirmasi tip `development`. Pemeriksaan ulang mengembalikan commit yang sama.
- Suite `alat-uji/mcfitur61/test-format-notulensi.mjs` memastikan aksi pembuatan notulensi untuk rapat proyek tanpa `projectName` memakai `PRJ` dengan nol percobaan membaca `proj:<id>`, baik data proyek valid, hilang, rusak, maupun baca KV akan gagal. Nama tersimpan tetap menentukan kode undangan. Pengguna tanpa izin mendapat HTTP 403 tanpa mutasi KV atau Notion. Suite tetap berjalan melalui runner 22 suite fitur yang dipanggil CI.
- Verifikasi offline pada Node v24.14.0 dari clone yang awalnya bersih dengan hanya perubahan tes disalin. Unit arsitektur 16/16. MCFITUR-61 lulus 34/34 unit dan 15/15 skenario, dengan 21/21 mutan unit terdeteksi. Salinan artefak yang diberi kembali fallback lama terdeteksi oleh keempat skenario tanpa nama tersimpan.
- Run `2026-12-18T050807334Z-23104` lulus H1–H4 dan A1–A11 tepat sekali, 15 PASS, 0 FAIL, 0 NOT RUN, dan P1 NOT APPLICABLE. A4 mencatat 28 lokasi baca non-strict dari referensi 28 dan 11/11 ekuivalensi lulus. Semua 22 suite fitur lulus pada artefak yang sama, SHA-256 `1b89de93c5fe151af126922fb139a86f3c301661b4ff7dc1df506977d6eeda33` (1.517.973 byte).
- Implementasi aplikasi PR #91, kebijakan gate, dan referensi historis tetap utuh. Perubahan lokal terbatas pada tes dan catatan ini. Rollback perubahan ini hanya mengembalikan tes dan catatan. Commit dan CI hosted menunggu proses review. Versi Cloudflare aktif, referensi rollback produksi, dan UAT berada di luar verifikasi lokal ini.

## 18 Desember 2026 — Phase 0, pemulihan pengamanan kolaborasi

- PR #97 digabung ke `development` pada 12.36.03 WIB melalui merge commit `7a84bc7`. Keempat check PR dan CI pascamerge lulus. SHA-256 Worker tetap `1b89de93c5fe151af126922fb139a86f3c301661b4ff7dc1df506977d6eeda33`. GitHub tidak mencatat approval independen sebelum merge, padahal kebijakan saat itu mewajibkannya. Ruleset `28926219` sedang nonaktif. Perubahan dipertahankan. Bila dilakukan, catat review retrospektif dengan nama reviewer, waktu, dan hasil sebagai review pascamerge.
- Aturan efektif GitHub sudah diverifikasi. `protect-development` (29881348) mewajibkan `verify-all (generated artifact)`. `protect-main` (29881349) juga mewajibkan eksperimen Linux, Windows, dan perbandingan lintas platform. Semua check berasal dari GitHub Actions (15368). Keduanya mewajibkan PR, branch mutakhir, penyelesaian percakapan, dan merge commit, serta melarang force push dan penghapusan branch. GitHub mewajibkan 0 approval pada kedua ruleset, dengan daftar bypass kosong. Ruleset historis tetap nonaktif.
- Kebijakan berbasis risiko mulai berlaku setelah PR dokumentasi ini di-merge. Sampai saat itu, review independen dan izin merge eksplisit menurut kebijakan sebelumnya tetap wajib. Sakelar auto-merge berlaku untuk seluruh repo. Kebijakan tim membatasi pemakaiannya pada PR risiko rendah ke `development` yang dikonfirmasi manusia berwenang. Promosi ke `main` dan rilis produksi tetap manual dengan persetujuan masing-masing.

Baseline regresi dan pemulihan aturan GitHub telah diverifikasi. Penutupan kolaborasi menunggu review serta merge PR dokumentasi. Verifikasi versi Cloudflare, referensi rollback, dan UAT adalah syarat rilis terpisah. Setelah disetujui, audit SEC-06 dengan data sintetis mendahului pilot baca-saja `PublishedProjects.list`. ARCH-03A dan MCFITUR-42B tetap terpisah.

## Keputusan arsitektur — Workers Free dan target D1

PR #101 mengintegrasikan ringkasan publik asesmen ke `development` pada `9998640`. Phase 0 tetap stabil dan asesmen sintetis SEC-06 selesai pada baseline `5837832`. Bukti rinci keamanan tetap lokal.

D1 dipilih sebagai target relasional bertahap pada Cloudflare Workers Free. Notion dan KV tetap memiliki data produksinya hingga cutover per kelompok disetujui. Roadmap Phase 0–10, model kuota dan rancangan migrasi tersedia dalam [paket modernisasi](assessments/codebase-modernization/08-IMPLEMENTATION-ROADMAP.md). Keputusan ini tidak mencakup perubahan source, pembuatan database, migrasi data, atau deployment. ARCH-03A dan MCFITUR-42B masih ditunda.

## 19 Desember 2026 — SEC-06: batas usia daftar akses 30 detik untuk simpan dan Koordinator

- Status teknis: **Waiting for Approval**. Branch `fix/sec-06-access-list-freshness` dari `development` `80a62c8`. Belum commit/push/PR. **Deployment HOLD.**
- Keputusan 19 Des 2026 ("Sekitar 30 detik"): penulisan dan permintaan level Koordinator memakai daftar akses berumur maksimal 30 detik; pembacaan biasa dan telemetri tetap 120 detik.
- Berubah: fragmen 04, 26, 28, 29 dan suite baru `alat-uji/sec06/`. Fn, KV, skema, registri dan pin tidak berubah.
- Artefak `2af2ef19…` / 1.521.761 byte.
- Tes (macOS, mock): SEC-06 18/18, 22 suite wajib PASS (satu per satu), unit PASS, call site 44/0. verify-all 8 PASS / 7 FAIL / 1 N/A dengan kegagalan yang sama seperti `development` murni di mesin yang sama.
- Batas A6 panggilan Notion dinaikkan dengan persetujuan 19 Des 2026 ("Setujui"): `forum10/28` 16 → 22 dan `burst10/28` 12 → 13, akibat langsung batas 30 detik.
- Suite SEC-06 didaftarkan sebagai suite wajib ke-23 (persetujuan 19 Des 2026, "Ya, daftarkan").
- Belum: pin esbuild (sesudah PR #108), CI hosted, review teknis, UAT. Rincian: `docs/SEC-06-ACCESS-LIST-FRESHNESS.md`.
## 20 Desember 2026 — MCFITUR-63, notulensi proyek, kategori, dan filter

- Branch `feature/mcfitur-63-notulensi-proyek` dari `80a62c8`. Belum di-commit, belum di-deploy.
- Tombol Notulensi di proyek salah membaca ID dari alamat Notion yang judulnya berakhiran tanggal. Kini ID diambil dari akhir alamat, dan notulensi proyek memakai isi serta hak yang sama dengan menu Notulensi.
- Hak lihat sesuai matriks yang disetujui pengguna, jalur Pusat Data notulensi ditutup untuk PIC/Staf, serta kategori, filter, dan pengurutan ditambahkan.
- Suite mcfitur62 110/110 unit, 14/14 skenario, 35/35 mutan; 22/22 suite wajib dan tes unit lulus. AP-A dan AP-B disetujui pengguna dan diterapkan. `verify-all`: 8 PASS, 7 FAIL, daftar kegagalan sama persis dengan baseline Mac; Track A 11/11, call site 44/0.
- Artefak `3f50f0462270f224b4d3bd27180e3174d138ee7aa0d3f403d8445e6e6160be07` (1.530.425 byte). Rincian: `docs/MCFITUR-63-NOTULENSI-PROYEK.md`.

## 20 Desember 2026 — MCFITUR-64, menu Kalender & Konten Sosmed di submenu Divisi Media

- Branch `fix/menu-konten-divisi-media` dari `8d39796` (MCFITUR-63). Belum di-deploy.
- Untuk Koordinator, menu `#/konten` hanya tampil di submenu Divisi Media. PIC dan Staff Media tidak berubah.
- Tes menu 11/11 dan 7/7 mutan; 22/22 suite wajib dan tes unit lulus. `verify-all`: 8 PASS, 7 FAIL, daftar kegagalan sama persis dengan `8d39796`; Track A 11/11. AP-A (digest Fn) dan AP-B (pin esbuild) disetujui pengguna dan diterapkan. PR #111 ke `development`.
- Artefak `4655e9829c5f8d7f47d7f1080db4016798726d8d7682c47d4a42269e342eea82` (1.530.733 byte). Rincian: `docs/MCFITUR-64-MENU-KONTEN-DIVISI-MEDIA.md`.

## 20 Desember 2026 — MCFITUR-65, notifikasi penugasan ulang dan teks email "Mati"

- Branch `fix/teks-email-mati` dari `889a8ef`. Belum di-deploy.
- Penugasan konten yang dilepas lalu dicentang lagi kini mengirim notifikasi; teks pilihan "Mati" sesuai perilaku; pengingat check-out di lonceng dan blok pengingat piket kajian (tidak pernah terkirim) dikeluarkan.
- Tes baru 12/12 dan 3/3 mutan; 22/22 suite wajib, mcfitur43 (satu skenario diubah sesuai penghapusan pengingat) dan tes unit lulus. `verify-all`: 9 PASS, 6 FAIL, daftar kegagalan sama persis dengan `889a8ef` di Mac ini; AP-A (digest Fn), AP-B (titik panggilan) dan AP-C (pin esbuild) disetujui pemilik dan diterapkan.
- Artefak `8e1415a4b4d14d335c85602759de5a793763818d6365cef6da6286261f4e1a05` (1.529.942 byte). Rincian: `docs/MCFITUR-65-NOTIFIKASI-PENUGASAN-ULANG.md`.

## 20 Desember 2026 — CI-03A, evidence kandidat artefak (Waiting for Approval)

- Branch `ci/ci-03a-candidate-artifact-evidence` dari `origin/development` `889a8ef`, worktree `tmp/ci-03a-candidate-artifact-evidence`. Disinkronkan dengan `development` `51cb419` (MCFITUR-65). Risiko tinggi (CI/tooling), wajib review teknis, tanpa auto-merge.
- Workflow pelengkap `esbuild-candidate-evidence.yml` (Linux dan Windows, dua build bersih per platform, job compare run+attempt yang sama) dengan `candidate-evidence.mjs` dan 53 tes. Hanya menghitung identitas kandidat. Pin `EXPECTED`, gate wajib, A4/A6, dan runtime tidak berubah.
- Lokal Windows pada baseline `889a8ef`: tes 53/53, tes unit 16/16, `evidence.test.mjs` PASS, `verify-all` 15 PASS / 0 FAIL / 1 NOT APPLICABLE, feature suites 22/22, `run-ci.mjs` PASS 6/6. Identitas Worker `4655e982…` (1.530.733 byte) dan esbuild `a9710514…` (1.456.171 byte) sama dengan pin. Revalidasi pada `51cb419` dan hasil hosted Linux/Windows dicatat di draft PR.
- Rincian, batas kepercayaan, dan rollback: `scripts/experiments/esbuild/CI-03A.md`.

## 20 Desember 2026 — CI-03A.1, input evidence modular dan penguatan metadata (Waiting for Approval)

- Branch `ci/ci-03a1-modular-evidence-inputs` dari `origin/development` `ee7651a` (CI-03A sudah merge, PR #115). Risiko tinggi (CI/tooling), wajib review teknis independen oleh manusia, tanpa auto-merge.
- F1 (sebagian): trigger `src/**`, `scripts/**` dan konfigurasi dependensi; skema `/2` memisahkan `buildInputs` (dependensi build yang sebenarnya dibaca) dari `sourceInventory` (inventori pelengkap semua file terlacak di `src/`, `scripts/**/*.mjs`, workflow, konfigurasi dependensi); path deterministik dan dinormalisasi; `source` harus sama persis dengan `sourceIdentity()` hitungan job compare. F1 belum tuntas sampai MOD-01C memasukkan modul ke kedua jalur build dan provenance-nya terverifikasi; urutan merge: CI-03A.1 → MOD-01C → tindak lanjut `buildInputPaths()`.
- F2: peringatan tooling mencakup lockfile, `package.json`, `.gitattributes`, `.npmrc`, `.nvmrc`, `.node-version`. F3: teks kandidat di Summary dan log disaring `plainText()`.
- Verifikasi lokal (Windows, diff yang sama): tes kandidat 66/66, actionlint 0 temuan. Verifikasi manual pemelihara: `verify-all` 15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE, feature suites 22/22, Worker `8e1415a4…` (1.529.942 byte) = pin, determinisme Worker (A2) PASS. Identitas esbuild, `run-ci.mjs` dan `generate` end-to-end diverifikasi di hosted run draft PR.
- Pin `EXPECTED`, `build.mjs`, `assemble()`, `sourceIdentity()`, registry suite, dan `src/` tidak berubah. Evidence tetap dilaporkan oleh kode kandidat (tidak tepercaya secara independen). Rincian: `scripts/experiments/esbuild/CI-03A.md`.

## MOD-01C — Modul proyeksi Published Projects

Implementasi lokal memindahkan proyeksi ke modul ES dengan input eksplisit. Worker dan esbuild memakai discovery input terurut yang sama. Baseline development: ee7651a. Rincian build, verifikasi, dan rollback tersedia dalam [catatan MOD-01C](MOD-01C-PUBLISHED-PROJECTS.md). Integrasi menunggu CI-03A.1, peninjauan, dan persetujuan pin. MOD-02 diusulkan sebagai milestone berikutnya.

## 20 Desember 2026 — MOD-01C, kandidat integrasi gabungan dengan evidence CI-03A.1 (Waiting for Approval)

- Branch `integration/mod-01c-candidate-evidence` dari `origin/development` `b48074f` (CI-03A.1, PR #117, sudah merge), menggabungkan checkpoint MOD-01C asli `784216c` (tree `98734e16…`, tidak diubah) dengan merge commit. Konflik hanya di `docs/PROGRESS.md`; kedua entri dipertahankan. Risiko tinggi (arsitektur, build, tooling), wajib review teknis independen oleh manusia, tanpa auto-merge.
- Kompatibilitas: `candidate-evidence.mjs` memakai `discoverBuildInputs()` dari `scripts/source-policy.mjs` sebagai satu-satunya sumber daftar input aplikasi (parser manifest dan validasi fragmen lokal dihapus) dan menambahkan `scripts/verify-artifact.mjs` ke input tooling. `sourceInventory` tetap inventori pelengkap. Modul tetap di `src/legacy/24-published-projects-projection.js`.
- Urutan integrasi yang benar (mengoreksi entri CI-03A.1 di atas): CI-03A.1 → verifikasi kompatibilitas gabungan (branch ini) → integrasi MOD-01C setelah review dan persetujuan pin.
- Identitas artefak berubah karena MOD-01C; pin `EXPECTED` tidak diubah di sini dan memerlukan persetujuan manusia terpisah. Hasil verifikasi lokal dan hosted dicatat di draft PR.

## 25 Desember 2026 — MCFITUR-66, pagination tabel dan daftar panjang

- Branch `feature/mcfitur-66-pagination` dari `83d7fe5`. Belum di-commit, belum di-deploy.
- Satu pager tampilan untuk semua tabel dan daftar panjang (10/25/50 baris; papan 6 kartu per kolom). Tanpa request, KV, atau Notion tambahan.
- Tes baru 18/18 dan 8/8 mutan; 30/30 suite fitur dan tes unit lulus. `verify-all`: 8 PASS, 7 FAIL, tahap gagal sama dengan `83d7fe5` di Mac ini; digest `Fn` dan pin esbuild menunggu persetujuan pemilik.
- Rincian: `docs/MCFITUR-66-PAGINATION.md`.

## 25 Desember 2026 — MCFITUR-67, merapikan menu samping

- Branch `feature/mcfitur-67-rapikan-menu` dari `83d7fe5`, di atas salinan MCFITUR-66. Belum di-commit, belum di-deploy.
- Kategori, urutan, dan nama menu untuk semua peran; link dan hak akses tetap.
- 32/32 suite fitur dan tes unit lulus. `verify-all`: 8 PASS, 7 FAIL, sama dengan MCFITUR-66 di Mac ini.
- Rincian: `docs/MCFITUR-67-RAPIKAN-MENU.md`.

## 25 Desember 2026 — MCFITUR-68, Beranda interaktif

- Branch `feature/mcfitur-68-beranda-interaktif` dari `83d7fe5`, di atas salinan MCFITUR-66 dan 67. Belum di-commit, belum di-deploy.
- Kartu Beranda membuka daftar yang dihitungnya (semua peran), sambutan bergerak tanpa timer, nama profil lengkap di sapaan.
- 33/33 suite fitur dan tes unit lulus. `verify-all`: 8 PASS, 7 FAIL, tahap sama dengan MCFITUR-67; dua titik baca baru menunggu tinjauan.
- Rincian: `docs/MCFITUR-68-BERANDA-INTERAKTIF.md`.

## 30 Desember 2026 — MCFITUR-69, Relasi Donatur & Sponsor

- Di atas salinan MCFITUR-66, 67, dan 68 (basis `83d7fe5`), digabung dengan MCFITUR-70 (gabung rapat, `docs/MCFITUR-70-GABUNG-RAPAT.md`). Branch `feature/mcfitur-69-relasi-donatur-sponsor` memuat MCFITUR-66 sampai 70; deploy dilakukan pemilik.
- Menu baru untuk Koordinator dan Finance: tabel Donatur dan Sponsor, tombol WhatsApp, impor, dan ekspor dengan izin Koordinator untuk setiap kali unduh.
- Tes baru 86/86 dan 17/17 mutan; 35/35 suite (termasuk mcfitur70) dan tes unit 37/37 lulus. `verify-all`: 8 PASS, 7 FAIL, tahap sama dengan MCFITUR-68; digest `Fn`, titik panggilan, dan pin esbuild menunggu persetujuan pemilik.
- Rincian: `docs/MCFITUR-69-RELASI-DONATUR-SPONSOR.md`.

## 20 Desember 2026 — SEC-06A, pemulihan lapisan otorisasi dan sesi (selesai, di `development`)

- PR #109 dan #130 di-merge ke `development` (`55dfa43`). Kandidat `d5d1b7c`, pin esbuild diperbarui di `202c354`. Isi: batas umur daftar akses, pemulihan sesi, dan suite wajib `alat-uji/sec06/`.
- Seluruh check hosted pada `202c354` lulus (regresi, esbuild Linux/Windows, bukti kandidat). Worker 1.534.758 byte `85aa7b56…`, esbuild 1.457.634 byte `49b3bb2d…`.
- PR #109 disetujui `megapangastuti` pada `fa3933a`. GitHub tidak mencatat review pada kandidat akhir (`d5d1b7c`, `202c354`).

## 20 Desember 2026 — ARCH-01B.1, sumber HTML frontend (selesai, di `development`)

- PR #128 di-merge (`3742bed`), kandidat `fb55d46`. `src/frontend/index.html` menjadi sumber `Jn` yang bisa diedit; kedua builder memakai perakitan yang sama.
- Seluruh check hosted lulus. Artefak tidak berubah: Worker 1.532.077 byte `8bf85b5a…`, esbuild 1.456.100 byte `53cb9bb7…`.
- Smoke browser nyata tercatat NOT RUN; GitHub tidak mencatat review manusia independen. Rincian: `docs/ARCH-01B1-FRONTEND-HTML-SOURCE.md`.

## 21 Desember 2026 — ARCH-01B.2, sumber CSS frontend (selesai, di `development`)

- PR #133 di-merge (`83d7fe5`), kandidat `2e9b503` berisi pin artefak baru. `src/frontend/styles/app.css` menjadi sumber `zn`; 118.748 byte CSS terdekode identik.
- Seluruh check hosted lulus; browser Edge headless lokal 83/83. Worker 1.534.754 byte `4f354bc5…`, esbuild 1.457.630 byte `e1c8770e…`.
- GitHub tidak mencatat review manusia independen. Rincian: `docs/ARCH-01B2-FRONTEND-CSS-SOURCE.md`.

## 1 Januari 2027 — Penyederhanaan alur kerja (menunggu persetujuan maintainer)

- Branch `docs/fast-safe-workflow` dari `83d7fe5`. `CLAUDE.md`, panduan kolaborasi, dan template PR: satu AI (Claude), izin tetap untuk sesi maintainer, risiko rendah/sedang/tinggi, tes terarah lokal dengan regresi penuh di GitHub Actions.
- Hanya dokumentasi; sumber aplikasi, workflow CI, ruleset, dan registri tidak berubah. Aturan baru berlaku setelah PR ini di-merge.
- Berikutnya: perbaikan PR #135, lalu ARCH-01B.3. Promosi `main` dan deploy produksi tetap HOLD.
