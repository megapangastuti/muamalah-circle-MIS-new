# Dashboard Muamalah Circle (MIS V2): dokumen serah terima

Dokumen ini untuk developer yang melanjutkan proyek: gambaran aplikasi, cara kerjanya sekarang dari development sampai production, jebakan yang sudah diketahui, dan saran langkah perapian.

- **Live:** https://dashboard.muamalahcircle.my.id
- **Halaman admin (ber-PIN):** `/admin`
- **Versi kode terbaru:** `notion-setup/worker-v2-MCFITUR-31.js` (16.790 baris, 1.362.976 byte, sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`). Ter-deploy di production menurut laporan pemilik (lihat `docs/RELEASE_NOTES_MCFITUR31.md`, adendum produksi).
- **Status:** semua fitur MCFITUR-15 s.d. 30 berstatus *Siap Dites* di Notion. MCFITUR-31 (stabilisasi KV & sesi) sudah ter-deploy menurut laporan pemilik; status Notion-nya belum diperbarui. Perubahan **[MC-K01] Keuangan** sengaja ditunda atas permintaan pemilik.

> Pemilik bukan programmer dan hanya memakai **Notion, dashboard Cloudflare, dan Google Workspace**. Kode dibuat dengan bantuan Claude lalu ditempel manual ke editor Cloudflare.
>
> **Pembaruan 6 Des 2026 (MCFITUR-32 R0):** folder `notion-setup/` sekarang adalah repo git (remote GitHub, branch utama `main`). Belum ada `wrangler.toml`, `package.json`, atau CI. Alur deploy tetap tempel manual. Baca bagian [Jebakan](#8-jebakan-yang-sudah-diketahui) sebelum mengubah apa pun.

---

## Daftar isi
1. [Arsitektur](#1-arsitektur)
2. [Konfigurasi Cloudflare (secrets, binding, cron)](#2-konfigurasi-cloudflare)
3. [Peta route & modul](#3-peta-route--modul)
4. [Data: Notion & KV](#4-data-notion--kv)
5. [Peran & hak akses](#5-peran--hak-akses)
6. [Riwayat fitur (MCFITUR-4 s.d. 30)](#6-riwayat-fitur)
7. [Alur kerja: development → production](#7-alur-kerja-development--production)
8. [Jebakan yang sudah diketahui](#8-jebakan-yang-sudah-diketahui)
9. [Saran langkah berikutnya](#9-saran-langkah-berikutnya)
10. [Isi folder proyek](#10-isi-folder-proyek)

---

## 1. Arsitektur

```
Browser (SPA, hash router #/...)            Publik: landing, /daftar, /acara, /berkas, /sertifikat
        │                                            │
        ▼                                            ▼
┌─────────────────────── Cloudflare Worker (1 file JS) ───────────────────────┐
│  fetch():  serve HTML/CSS/JS (terkompres di dalam file) + REST API /api/*   │
│            + halaman /admin (PIN) + OAuth Google                            │
│  scheduled(): cron harian & per jam (pengingat, deadline, sinkron Zoom,     │
│               ringkasan email, apresiasi, cadangan)                         │
│  KV binding MC_KV  (sesi, cache, konfigurasi, data proyek dashboard)        │
└───────┬──────────────────┬───────────────────────┬──────────────────────────┘
        ▼                  ▼                       ▼
   Notion API         Google Workspace          Zoom API (S2S OAuth)
 (data utama:         (Login, Drive, Gmail,     (buat/hapus meeting,
  tugas, laporan,      Calendar, Forms)          deteksi paket)
  pengajuan, dsb.)
```

**Poin penting:**
- **Satu file Worker** (format ES module: `export { Hc as default, dr as runReminders }`) berisi server dan klien. Kodenya hasil *build* yang sudah di-minify sebagian (nama fungsi pendek seperti `Fo`, `Zo`, `ke`, `M`), lalu ditambal berulang kali. Fungsi tambahan dari tiap MCFITUR biasanya bernama jelas: `mc19*`, `mc20*`, `mc23*` … `mc30*`, `mcAdmin`, `mcK*` (Pusat Kendali), `mcPj*` (proyek).
- **Klien tersimpan terkompres** sebagai string gzip+base64 di dalam worker:
  - `Jn` = `index.html`, `zn` = `app.css`, `Fn` = `app.js` (masing-masing array string `[...].join("")`, diawali `H4sI`).
  - Fungsi `Na()` mendekompresi saat request `/`, `/app.css`, `/app.js`.
  - Untuk mengubah UI, string ini harus dibongkar (gunzip), diubah, lalu dikemas ulang. Helper `unz` / `rez` ada di `alat-uji/tools.py` dan `alat-uji/patch30.py`.
- **Notion = sumber data utama.** Worker mengakses Notion REST API (`Notion-Version: 2025-09-03`, memakai *data source*). ID database tertulis sebagai konstanta di awal file dan bisa ditimpa lewat Pusat Kendali (KV `kendali_db`, dipasang oleh `mcKApply()` setiap ±30 detik).
- **KV `MC_KV`** dipakai untuk sesi, cache, konfigurasi admin, dan **seluruh data "Proyek" dashboard** (proyek baru sejak MCFITUR-13 tersimpan di KV, bukan Notion). Binding KV dibungkus `Ui()` dengan cache memori 30 detik dan *skip-write* bila nilainya sama. Sejak MCFITUR-31, kunci data KV-only kritis (`proj:`, `projidx`, `projinv:`, `projtrash`, `pjreg:`, `daftar:`/`daftaridx`, `accreq:`/`accreqidx`, `aksesreq:`/`aksesreqidx`, `vrep:`/`vrepidx`) dibaca/ditulis **strict**: tanpa cache isolate dan tanpa skip-write, dan kegagalan dibalas 503.
- **Google:** login pengguna lewat OAuth Google. Satu akun Google organisasi dihubungkan lewat `/auth/google-connect`; refresh token-nya disimpan di KV (`google_refresh_token`, `google_account`) dan dipakai untuk Drive, Gmail (kirim email), Calendar, dan Forms.
- **Zona waktu** dihitung manual sebagai WIB (UTC+7, `Date.now() + 7*36e5`) di banyak tempat.
- Ada sisa kode **PostgreSQL** (`a.__pg`, `DATABASE_URL`) dan **Repliz** yang tidak aktif di production. Repliz sudah dihapus dari UI di MCFITUR-23. Jangan dihidupkan tanpa diskusi dengan pemilik.

## 2. Konfigurasi Cloudflare

Diatur di dashboard Cloudflare → Workers → (worker dashboard) → Settings. **Nilai tidak dicantumkan di sini; minta ke pemilik atau lihat langsung di Cloudflare.**

### Secrets / environment variables
| Nama | Wajib | Fungsi |
|---|---|---|
| `NOTION_TOKEN` | ✅ | Token integrasi Notion (integrasi harus di-*connect* ke halaman induk "MUAMALAH CIRCLE WEBSITE V.2") |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | ✅ | OAuth Google (login + akun organisasi untuk Drive/Gmail/Calendar) |
| `SESSION_SECRET` | ✅ | Penandatangan cookie sesi |
| `PUBLIC_URL` | ✅ | URL publik (untuk redirect OAuth, link di email) |
| `DRIVE_ROOT_FOLDER_ID` | opsional | Folder induk Google Drive (ada nilai bawaan di kode) |
| `GOOGLE_CALENDAR_ID` | opsional | Kalender untuk agenda/rapat |
| `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET`, `ZOOM_USER` | opsional | Zoom Server-to-Server OAuth app. Deteksi paket butuh scope `user:read:user:admin` |
| `ADMIN_PIN` | opsional | PIN awal `/admin` (bisa diganti di `/admin`, tersimpan di KV `admin_pin`) |
| `SUPER_ADMINS`, `ADMIN_EMAILS`, `OPERATOR_EMAILS`, `EMAIL_KOORDINATOR` | opsional | Daftar email (dipisah koma) untuk super admin, operator Pusat Kendali, dan penerima notifikasi Koordinator |
| `HIRA_ON` | opsional | `"1"` menyalakan fitur HIRA |
| `DATABASE_URL`, `REPLIZ_*` | tidak dipakai | Sisa fitur lama, biarkan kosong |

### Binding
- **KV namespace:** binding bernama `MC_KV` (wajib; tanpa ini notifikasi, Google, check-in, proyek tidak jalan).

### Cron Triggers
| Cron (UTC) | Isi |
|---|---|
| `0 * * * *` | Per jam: `mc19Hourly` (peringatan Zoom, survei, email otomatis), `mc20Hourly` (sinkron hapus Web↔Zoom↔Calendar + pengingat 1 hari/3 jam/1 jam), `mcDeadline(hour)` |
| `0 0 * * *` | Harian (07.00 WIB): pengingat harian, deadline, proyek harian, apresiasi, "puncak", ringkasan email; tiap bagian bisa dimatikan di `/admin` (KV `admin_remind`) |
| cron lain apa pun | Jatuh ke cabang `else` → cadangan bulanan (`Oi`) ke Google Drive folder "Cadangan Bulanan". Cek di Cloudflare cron mana yang terpasang |

Selain itu `scheduled()` selalu menjalankan cek kesehatan (`xi`) dan menyimpan hasilnya di KV `health`.

## 3. Peta route & modul

Router utama ada di fungsi `Fo(request, env, ctx)`; API ber-login diteruskan ke `Zo(...)`.

### Publik (tanpa login)
| Route | Fungsi |
|---|---|
| `GET /`, `/index.html`, `/app.css`, `/app.js` | SPA (landing + dashboard). Landing punya mode `/?lp=1`, `/?tim=1` |
| `/sw.js`, `/manifest.webmanifest`, `/logo.png`, `/favicon.*` | PWA + push notification |
| `/auth/login`, `/auth/callback`, `/auth/logout`, `/auth/google-connect` | OAuth Google |
| `GET /api/public/landing` | Data landing (di-cache KV, kunci `landing_cache_v3`) |
| `GET /api/public/daftar-opsi`, `POST /api/public/daftar` | Formulir pendaftaran pengurus/relawan (hanya proyek berjenis Relawan yang tampil) |
| `/gabung/<kode>` | Gabung proyek lewat link undangan |
| `/acara/<id>`, `POST /api/public/acara/<id>` | Halaman acara publik + presensi |
| `/sertifikat/<KODE>` | Verifikasi sertifikat |
| `/status-daftar/<token>` | Status pendaftaran |
| `/berkas/<token>[/f|img/<id>]` | Folder dokumen proyek yang dibagikan (MCFITUR-28) |
| `/s/<kode>` | Link berbagi |
| `/media/foto/<id>` | Proxy foto |
| `/privasi`, `/ketentuan` | Halaman kebijakan (dipakai verifikasi OAuth Google) |

### Admin
| Route | Fungsi |
|---|---|
| `/admin`, `/api/admin/*` | Halaman admin terpisah, login dengan PIN (`mcAdmin`). Mengatur menu, Hak Akses Menu, operator, email & pengingat, sambutan, database, cadangan |

### API ber-login (`/api/<resource>/...`)
Resource utama (lihat `Zo` dan cabang `y === ...` di `Fo`):
`me`, `dashboard`, `page`, `tasks`, `upload`, `divisi`, `divisions`, `cross`, `projects`, `proyek36` (proyek lama di Notion), `kegiatan`, `meetings`, `calendar`, `pengajuan`, `decide`, `aksesreq`, `keuangan`, `fin`, `sop`, `smc`, `struktur`, `members`, `photos`, `vol`/`volunteer`, `drive`, `notion`, `db`, `rows`, `search`, `settings`, `notif-email`, `push`, `landing-admin`, `leaderboard`, `kudos`, `ringkasan`, `updates`, `kendala`, `kendali`, `share`, `breakout`, `usage`, `access-cfg`, `sambutan`, `peserta`, `hira`, serta modul per MCFITUR: `mc19`, `mc20`, `mc23`, `mc25`, `mc27`.

`GET /api/me` adalah endpoint penting: mengembalikan user, peran, `viewAs`, `realK`, `isSuper`, `isOperator`, menu yang aktif, daftar divisi, ID database, dan flag fitur. Hampir semua keputusan tampilan di klien bergantung pada respons ini.

### Rute klien (SPA, hash)
Contoh: `#/kerja` (Lembar Kerja, [MC-U02]), `#/kendali` (Pusat Kendali, hanya operator), `#/monitoring-tim`, halaman proyek, pengajuan, dsb. Daftar lengkap menu → tempat data ada di halaman Notion **Peta Fitur** (lihat bagian 4).

### Kode fitur `[MC-xxx]`
Setiap halaman/blok/tombol punya kode seperti `[MC-U02]`, `[MC-K03.forum]`, `[MC-A06]`. Pemilik memakai kode ini saat meminta perubahan. Sejak MCFITUR-24 ada **🔍 Mode detail** yang menampilkan kode + deep link (`?mcel=`) + lokasi data per elemen. **Aturan pemilik: chip kode hanya terlihat oleh Koordinator** (juga saat Koordinator memakai *Lihat sebagai*), tidak pernah oleh PIC/Staff/Volunteer/Pembina. Pertahankan kode-kode ini saat refactor.

## 4. Data: Notion & KV

### Notion
- Halaman induk: **MUAMALAH CIRCLE WEBSITE V.2**. Integrasi Notion harus terhubung ke halaman ini.
- **Daftar semua ID database/halaman:** `notion-setup/peta.md` (tabel "Daftar ID") dan `notion-setup/id-map.tsv` (id lama → id baru, ±100 baris; skrip `ganti-id.py` dipakai saat migrasi V1→V2).
- Kelompok database: Akses Website (daftar pengguna + level + divisi), To Do / Jobdesk / Report per divisi (Admin Komunitas, Finance & BD, Program, Media, Komunitas, Multimedia) + To Do Koordinator, Pengajuan (Proposal, Pembiayaan, LPJ, Bukti), Keuangan & Jurnal, Kegiatan & Kajian, Laporan (Berita Acara, Weekly, Daily Check-in, Notulensi), SOP, Member/Pemateri/MC, Volunteer (Projects, Task Board, Team, Timeline, dsb.), Riwayat Aktivitas, Feedback.
- **Aturan skema dari pemilik:** website membaca kolom berdasarkan **nama persis**. Jangan ganti nama/hapus kolom atau nama opsi select yang sudah dipakai. Menambah kolom aman. Kolom Status To Do bertipe *status*; opsi grup **Complete** dianggap selesai.
- **Halaman dokumentasi untuk pemilik (wajib diperbarui tiap rilis):**
  - **Peta Fitur → Database (Lengkap)** (ID `42a66c0568f881b5aa57f7c38fbfcb10`): tabel **🆕 Riwayat Perubahan** (baris baru di paling atas) dan **📋 Daftar menu website dan tempat datanya**.
  - Database **Permintaan Fitur** (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`): satu baris per MCFITUR (Status awal *Siap Dites*, jadi *Live* setelah pemilik konfirmasi deploy).

### KV `MC_KV` (kunci & prefiks yang dipakai)
Diakses lewat helper `M(env, key, default)` (baca JSON) dan `MC_KV.put`.

| Kelompok | Kunci / prefiks |
|---|---|
| Sesi & admin | `admin_sess:`, `admin_pin`, `admin_log`, `admin_div`, `admin_remind` |
| Google | `google_account`, `google_refresh_token`, `div_calendars` |
| Konfigurasi akses & menu | `access_cfg`, `kendali_menu`, `kendali_bid`, `kendali_cols`, `kendali_db` (override ID database), `kendali_ops`, `kendali_snaps`, `acc_ops`, `lp_ops` |
| Proyek dashboard | `projidx`, `proj:`, `projtrash`, `proj_roles`, `proj_tpl`, `pjtpl`, `projinv:`, `pjreg:`, `pjulas:`, `pjdoc:`, `pjfiles:`, `lp_proj` |
| Acara, sertifikat, rapat | `acara:`, `cert:`, `award:`, `meet:`, `brk:`, `brkidx` |
| Pendaftaran & permintaan akses | `daftar:`, `daftaridx`, `accreq:`, `accreqidx`, `aksesreq:`, `aksesreqidx` |
| Notifikasi & email | `notif:`, `notifcfg` (saklar email global, `mode: "mati"`), `nmail:<email>` (pilihan pribadi), `pushpref:`, `digest:`, `digestidx`, `remind:` |
| Modul MCFITUR | `mc19_tpl`, `mc19_zoom`, `mc19_survey`, `mc19_sr:`, `mc19_srsent:`, `mc19_online`, `mc19_cfset`, `mc20_rmd`, `mc20_sync`, `mc20_synclock`, `mc20_synclog`, `mc23_divs` |
| Landing & konten | `landing_cfg`, `landing_cache_v3`, `sambutan_cfg`, `photos`, `vol_cfg` |
| Lain-lain | `health`, `errors`, `seen:`, `use:`, `cfstat:`, `ci:`, `cirec:`, `ba:mine:`, `vrep:`, `vrepidx`, `share:`, `backup:`, `fin_rek` |

Catatan: data proyek di KV **tidak ada di Notion**. Cadangannya hanya lewat fitur cadangan (Pusat Kendali / cron bulanan ke Drive). Perlakukan KV sebagai database produksi.

## 5. Peran & hak akses

Peran diambil dari database Notion **Akses Website** (kolom Level, Divisi, Status = Aktif).

| Peran | Ringkas |
|---|---|
| **Koordinator** | Akses penuh. Satu-satunya yang melihat chip kode/Mode detail. Bisa **Lihat sebagai** (impersonasi tampilan peran/orang lain; perubahan dicatat "diubah oleh …") |
| **Pembina** | Melihat semua divisi, memberi keputusan Pengajuan (keputusan "Disetujui" final sejak MCFITUR-29), Monitoring Tim |
| **PIC** | Pimpinan divisi: kelola tugas/jobdesk divisinya, Monitoring Tim divisinya |
| **Staff** | Anggota divisi; aksi tertentu butuh izin lewat Pengajuan Akses (mis. `aksi:hapus-agenda`) |
| **Volunteer** | Ruang Relawan, tugas proyek yang di-assign, formulir publik |

Lapisan tambahan:
- **Super admin**: Koordinator atau email di `SUPER_ADMINS` (fungsi `ba()`).
- **Operator Pusat Kendali** (`#/kendali`): email di KV `kendali_ops` + `OPERATOR_EMAILS`/`SUPER_ADMINS`. Tidak semua Koordinator otomatis operator.
- **Hak Akses Menu** dan **Menu yang ditahan** (gate per menu/per orang) hanya diatur di `/admin` (MCFITUR-23).
- **Bendahara / Finance / Pembina** punya flag khusus di `/api/me` (`isBendahara`, `isFinance`, `isPembina`).
- **Akses per proyek** (MCFITUR-16): anggota tim proyek + jabatan proyek (ketua, PIC, dsb.).
- Penghapusan data Notion **dinonaktifkan** di wrapper API Notion (`DELETE` dilempar error); "hapus" di UI = arsip/status.

## 6. Riwayat fitur

Detail lengkap ada di Notion (Peta Fitur → 🆕 Riwayat Perubahan) dan di `CLAUDE.md`. Setiap versi tersimpan sebagai `notion-setup/worker-v2-MCFITUR-<n>.js`, cadangan sebelum perubahan sebagai `worker-rapi-sebelum-MCFITUR-<n>.js`.

| MCFITUR | Isi singkat |
|---|---|
| 4 / 4b | Smart Muamalah Class dipindah ke database Projects; database jadwal kajian dan menu Monitoring Kajian/Piket dihapus |
| 5 / 5b | Tugas proyek: ＋ Tambah tugas, 📋 Ambil dari SOP, filter per tahap; database SOP Tugas Proyek |
| 6 / 6b | 🛠️ Pusat Kendali (kondisi sistem, menu, database, cadangan) + halaman `/admin` ber-PIN |
| 7 | Kode ID `[MC-xxx]` per halaman + tombol salin link |
| 8 | Pop-up Sambutan, Visi & Misi (dari Notion atau `/admin`) |
| 9 / 9b | Kartu Leaderboard di Beranda dirapikan |
| 10 / 10b | Rapot & Apresiasi khusus Koordinator & Pembina; tata letak Agenda terdekat |
| 11 / 11b / 11c | To Do Koordinator; perbaikan Kalender Konten Media; kartu dobel Lembar Kerja |
| 12 / 12b | Kode ID per board + saklar tampil di `/admin` |
| 13 / 13b | Dashboard proyek (tugas papan/daftar/tabel, tim, jabatan proyek) |
| 14 – 14d | Tab 🔴 Live streaming per proyek; 🔗 Bagikan & undang di kartu proyek |
| 15 | Agenda proyek |
| 16 | Hak akses per proyek; forum tag/balas |
| 17 / 17b | Agenda rapat per proyek |
| 18 | 4 tab proyek (Persiapan, Peserta, Hari H, Penutupan) + sertifikat |
| 19 | Konfirmasi Email/WA pendaftaran, forum lengkap, peringatan Zoom 40 menit, survei pekanan, badge notifikasi, siapa online |
| 20 | [MC-A03] Hapus agenda + sinkron Web↔Zoom↔Google Calendar (cron per jam), pengingat Email/WA |
| 21 / 21b | Lampiran tugas: banyak file + banyak link bernama |
| 22 | [MC-F03] Google Drive: menu ⋮ per file (ganti nama, bagikan, pindah, salin, unduh, hapus), Sampah |
| 23 | Divisi per proyek & divisi MC (`mc23_divs`), formulir daftar tersinkron, Hak Akses Menu di `/admin`, Menu yang ditahan, dll. |
| 24 – 24c | 🔍 Mode detail khusus Koordinator; formulir publik hanya proyek Relawan |
| 25 – 25c | Lembar Kerja: 📁 Tugas dari proyek (`/api/mc25/mine`) |
| 26 – 26d | Redesign landing (hero, Tim, Program dari Proyek, video) |
| 27 / 27b | 👥 Monitoring Tim per orang (`/api/mc27/tim`); cari nama di pemilih anggota |
| 28 / 28b | Lampiran tugas otomatis ke Dokumen & link proyek, folder, bagikan `/berkas/<kode>`; perbaikan label agenda |
| 29 | [MC-A02] Pengajuan: keputusan Pembina "Disetujui" final, anti klik ganda |
| 30 | Saklar email notifikasi **Mati** menghentikan semua jalur email (gerbang di pengirim Gmail tunggal + Calendar `sendUpdates=none`) |
| 31 | Stabilisasi onboarding: tulis/baca KV strict untuk data KV-only kritis, kegagalan sebagian dilaporkan jujur, presence dinonaktifkan sementara (`MC31_PRESENCE`), siklus sesi & polling. Ter-deploy menurut laporan pemilik (smoke test 15 lulus / 0 gagal). Detail: `docs/RELEASE_NOTES_MCFITUR31.md` |

## 7. Alur kerja: development → production

### Cara kerja saat ini (apa adanya)

> **Pembaruan 6 Des 2026 (MCFITUR-32 R0):** langkah 3–4 di bawah menggambarkan alur MCFITUR ≤30. Skrip `alat-uji/patch<n>.py`, `k<n>_*.js`, `t<n>.mjs`, `ui2xsrv.mjs`, `alat-uji/README.md`, dan `alat-uji/tools.py` **tidak ada di repo ini**.
> MCFITUR-31 dibangun dengan `node alat-uji/mcfitur31/build.js` (patch teks di atas `worker-v2-MCFITUR-30.js`, keluaran ke folder temp OS) dan diuji dengan 8 suite Node offline di `alat-uji/mcfitur31/` (daftar dan perintah di `docs/IMPLEMENTATION_PLAN.md`, bagian *Harness tes*). Line ending repo kini LF (`.gitattributes`).

1. **Permintaan** datang dari pemilik dengan kode `[MC-xxx]` + screenshot. Satu permintaan = satu nomor MCFITUR.
2. **Cadangan:** salin versi terbaru menjadi `notion-setup/worker-rapi-sebelum-MCFITUR-<n>.js`.
3. **Patch:** skrip Python `alat-uji/patch<n>.py` membaca worker versi sebelumnya, lalu:
   - mengganti potongan teks pada titik tertentu di sisi server (helper `rep()` memastikan jumlah kecocokan tepat), dan
   - untuk klien: `unz()` membongkar `Fn`/`zn`/`Jn`, menyisipkan kode dari `k<n>_client.js`, lalu `rez()` mengemas ulang.
   - Kode server tambahan disisipkan dari `k<n>_server.js`.
   - Hasil: `notion-setup/worker-v2-MCFITUR-<n>.js`.
4. **Tes** (lihat `alat-uji/README.md`):
   - Tes node per fitur (`t<n>.mjs`, `mc30_t30.mjs`): mengimpor salinan worker yang diberi baris ekspor tambahan di akhir (mis. `export {Vn as __Vn, Xe as __Xe};`) lalu memanggil handler dengan request tiruan.
   - Server UI tiruan: `node alat-uji/ui23srv.mjs <worker.mjs>` (varian `ui26srv`, `ui27srv`, `ui28srv`) menjalankan worker asli di `localhost:8787` dengan Notion & KV palsu. Login cepat `/?as=koor|mega|rina|budi`, `/admin` PIN uji `uji123456`.
   - Screenshot/aksi dengan Playwright/Puppeteer (`ui2x.mjs`, `shot.mjs`).
5. **Serah ke pemilik:** file diunggah ke Google Drive pemilik sebagai `text/plain` (lampiran chat terpotong untuk file sebesar ini).
6. **Deploy (manual, oleh pemilik):** Cloudflare → Workers → worker dashboard → **Edit code** → hapus semua → tempel isi file → **Deploy** → buka website → `Cmd/Ctrl+Shift+R`.
7. **Dokumentasi:** tambah baris di Notion Peta Fitur (Riwayat Perubahan + Daftar menu) dan Permintaan Fitur. Status *Siap Dites* → *Live* setelah pemilik konfirmasi.

### Production
- Satu environment saja (production). Tidak ada staging. Rollback = tempel ulang file versi sebelumnya (`worker-v2-MCFITUR-<n-1>.js`) atau pakai *Deployments → Rollback* di Cloudflare.
- Pantau: Cloudflare → Worker → Logs; KV `errors` dan `health`; panel Kondisi Sistem di Pusat Kendali / `/admin`.
- Setelah deploy, cek minimal: login Google, Beranda, Lembar Kerja, satu halaman proyek, landing publik, `/admin`.

### Sumber kebenaran (Engineering Gate G1–G5) — **G5 aktif dan terintegrasi** (7 Des 2026: PR #12 ke `development`, PR #13 ke `main`; CI hosted `verify-all (generated artifact)` success)

Untuk onboarding dan perintah developer saat ini, lihat `docs/DEVELOPER_GUIDE.md`; untuk serah terima operasional lihat `docs/PRODUCTION_HANDOVER.md`. Browser UAT dilakukan terpisah oleh pemilik.

> **Pembaruan 7 Des 2026:**
> - Sumber pengembangan otoritatif adalah `src/legacy/`.
> - Snapshot rilis baru hanya lewat `scripts/release.mjs`. Deploy tetap manual dan butuh persetujuan pemilik.
> - Bagian "Identity build dari fragmen (MCFITUR-32 F0)" dan tabel "Kebijakan sumber kebenaran" di bawahnya adalah **catatan historis sebelum G5**.
>
> Alur kolaborasi dua kontributor (branch, PR, CI wajib, review oleh rekan) ada di `docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md` (panduan singkat bahasa Indonesia di bagian atas) dan `CLAUDE.md`. Proteksi branch di GitHub **belum terverifikasi aktif**: per 7 Des 2026, `main` dan `development` masih `protected: false`. Pengaturannya dilakukan manual oleh pemilik.

- Sejak G5, sumber pengembangan otoritatif adalah `src/legacy/` (`SOURCE_OF_TRUTH.active = true` di `scripts/source-policy.mjs`). Aplikasi diubah lewat fragmen ini, lewat branch dan PR ke `development`.
- `dist/worker.js` adalah hasil build (`node scripts/build.mjs`), di-ignore Git, dan tidak pernah diedit tangan.
- Baseline historis MCFITUR-31 (`worker-v2-MCFITUR-31.js`, `6ef74713…`, 1.362.976 byte) tetap immutable dan dikunci oleh Track H.
- Gerbang wajib: `node scripts/verify-all.mjs`, sama dengan `--track all`:
  - **Track H** (`--track historical`, H1–H4): baseline MCFITUR-31 yang immutable, direkonstruksi dari tree Git tersemat;
  - **Track A** (`--track active`, A1–A11 saat ini): artefak `dist/worker.js` saat ini beserta catatan provenance-nya, tanpa syarat hash MCFITUR-31;
  - **P1** (gerbang identitas pra-aktivasi): sesudah G5 dicatat **NOT APPLICABLE**, tidak pernah dihitung PASS.
  - Hasil wajib mengikuti `MANDATORY_STEPS` dan `evaluateGateSteps()` di `scripts/source-policy.mjs`: semua tahap wajib PASS, 0 FAIL, 0 NOT RUN, dan P1 NOT APPLICABLE sesudah G5. Saat ini H1–H4 dan A1–A11 wajib.
- Setiap perubahan sumber membuat cek historis lintas-build (minimal HC21) divergen. Perubahan itu hanya lulus dengan entri `declaredDivergences` yang punya alasan, scope sempit, dan referensi persetujuan manusia.
- Snapshot rilis hanya dibuat oleh `node scripts/release.mjs --id <n>`. Snapshot **bukan** bukti deploy; deploy tetap manual dan butuh persetujuan: `docs/RELEASE_CHECKLIST.md` §H.
- Rincian lengkap (tiga identitas, pemetaan asersi historis, provenance, checklist G5) ada di `docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md`.

### Identity build dari fragmen (MCFITUR-32 F0 — catatan historis sebelum G5)

Fondasi untuk modularisasi bertahap. **Belum menjadi sumber kebenaran:** baseline rilis tetap `worker-v2-MCFITUR-31.js` (sha256 `6ef74713…`, 1.362.976 byte), dan deploy tetap tempel manual. Semua perintah dijalankan dari `notion-setup/`, hanya memakai Node.js bawaan (tanpa dependensi).

| Tujuan | Perintah |
|---|---|
| Build Worker dari fragmen | `node scripts/build.mjs` → `dist/worker.js` |
| Verifikasi identitas (byte, sha256, ukuran, LF/UTF-8, sintaks, ekspor, aset `Jn`/`zn`/`Fn`/`Hn`/`gi`, fragmen, 3 build deterministik) | `node scripts/verify-artifact.mjs` |
| Verifikasi + hash bridge (`build.js` lama di folder temp = `dist` = baseline) | `node scripts/verify-artifact.mjs --bridge` |
| Smoke test langsung pada `dist/worker.js` | `node alat-uji/mcfitur31/test-dist.mjs` |
| 8 suite MCFITUR-31 | `node alat-uji/mcfitur31/<suite>.mjs` untuk `baseline`, `test`, `test-t3`, `test-t4`, `test-t5`, `test-t2b`, `test-t2c`, `run-draft-isolated` (plus `f19-measure`, pengukuran) |
| Ekstrak ulang dari baseline (hanya bila `src/legacy/` belum ada) | `node scripts/extract-artifact.mjs`; bandingkan tanpa menulis: `--check` |
| Tes jalur negatif tooling (27 cek, fixture temp, tidak menyentuh `src/legacy`, `dist`, atau artefak rilis; tidak perlu `dist`) | `node scripts/tests/identity-build.test.mjs` |

Jalankan `node scripts/build.mjs` **sebelum** suite, supaya guard isolasi (`rc-guard.mjs`) tidak melihat `dist/` muncul di tengah tes.

**Kebijakan sumber kebenaran (historis, sebelum G5 — sudah digantikan oleh aktivasi G5 pada 7 Des 2026, lihat di atas):**

| Jenis | Lokasi | Status |
|---|---|---|
| Artefak rilis historis | `worker-v2-MCFITUR-31.js` (rollback: `-30.js`) | **Baseline rilis otoritatif.** File inilah yang ditempel ke Cloudflare. Tidak pernah diubah. |
| Fragmen sumber legacy | `src/legacy/NN-*.js` + `manifest.json` | **Sumber pengembangan eksperimental.** Saat ini identik dengan baseline. Belum boleh dipakai untuk mengubah logika aplikasi. |
| Artefak deploy hasil build | `dist/worker.js` | Hasil `scripts/build.mjs`, git-ignored, tidak diedit tangan. **Belum menggantikan** alur deploy tempel manual. |
| Verifikasi identitas | `scripts/verify-artifact.mjs` (+ `--bridge`) | Membuktikan `dist` = baseline byte-per-byte. Gagal begitu fragmen diedit. **Bukan tes perilaku.** |
| Regression testing | 8 suite `alat-uji/mcfitur31/` + `test-dist.mjs` | Menguji perilaku. Suite lama menguji build `build.js` (dari v30). `test-dist.mjs` menguji `dist` langsung, tetapi hanya sebagai smoke test. |

- **Bisa diedit kelak (setelah disetujui):** `src/legacy/NN-*.js` (36 fragmen berurutan) dan `src/legacy/manifest.json`. Bagian `build` di manifest berisi urutan build. Bagian `baseline` hanya metadata verifikasi identitas (commit `3e86fa3`, blob, sha256 per fragmen), bukan syarat build.
- **Hasil build (jangan diedit, tidak di-commit):** `dist/worker.js`.
- **Fragmen belum menjadi modul ES.** Fragmen dipotong di batas baris top-level dan berbagi satu scope modul. Lima fragmen aset (`09`–`13`) adalah elemen dari satu pernyataan `var Jn = [...], zn, Fn, gi, Hn`. Fragmen tidak boleh di-import sendiri-sendiri. Build hanya menggabungkan byte apa adanya.
- **Batas harness lama:** delapan suite membangun ulang dari `worker-v2-MCFITUR-30.js` lewat `build.js`, dan sebagian menambahkan baris `export {…}` khusus tes. `test-t2b`, `f19-measure`, dan `run-draft-isolated` memakai varian lain (T2b/T5/draf), bukan byte rilis. Hash bridge membuktikan bahwa build bawaan `build.js` = `dist/worker.js` = baseline. Jadi hasil suite berlaku untuk `dist` **hanya selama identitas ini terjaga**.
- **Syarat sebelum mengubah fragmen pertama kali:** pindahkan regresi agar menguji artefak hasil build (`dist/worker.js`), sebagai tugas fondasi pengujian terpisah. `verify-artifact.mjs` memang akan gagal begitu fragmen diedit, karena tugasnya membuktikan identitas, bukan menggantikan tes regresi.

**Klasifikasi harness lama** (perencanaan saja; suite tidak diubah):

| Suite / grup | Kelas | Artefak yang diuji | Kandidat migrasi ke `dist`? |
|---|---|---|---|
| `baseline.mjs` | Baseline historis (karakterisasi v30) + determinisme build + isolasi | v30; build bawaan 2× | Tidak (historis). Cek determinisme sudah tercakup `verify-artifact`. |
| `test.mjs` | Perilaku rilis bawaan (T1/T2/T3 server) + pembanding v30 + varian T1-saja | build bawaan + `export` uji; v30; T1-saja | **Ya**, sisi rilis bawaan. Pembanding v30 dan T1-saja tetap historis/varian. |
| `test-t3.mjs` | Perilaku rilis bawaan (frontend T3 + handler) vs v30 | build bawaan + `export` uji; `app.js` dari `Fn` | **Ya**, sisi rilis bawaan. |
| `test-t4.mjs` | Perilaku rilis bawaan (presence mati) + varian presence-on + v30 | build bawaan; varian `--presence-on` | **Ya** untuk presence-off; presence-on tetap varian. |
| `test-t5.mjs` | Perilaku rilis bawaan (siklus sesi `app.js`) vs T4 | build bawaan; `app.js` T4 | **Ya**, sisi T5/rilis. Sisi "before" tetap historis. |
| `test-t2c.mjs` | Perilaku rilis bawaan (8b) + pembanding varian T2b/T5 | build bawaan; varian T2b, T5 | **Ya**, sisi T2c/rilis. Varian tetap. |
| `test-t2b.mjs` | Khusus varian (T2b diagnostik, T5) | varian `noT2c`, `noT2b` | Tidak (khusus varian). |
| `run-draft-isolated.mjs` (+ `test.draft.mjs`, `build.draft.js`) | Draf | build draf lama | Tidak (arsip draf). |
| `rc-guard.mjs` (4 cek per suite) | Isolasi | file repo | Tetap. Kelak perlu aturan eksplisit untuk `dist/`. |
| `f19-measure.mjs` | Pengukuran tambahan | varian T5 + varian `Ui()` | Tidak. |
| `test-dist.mjs` (baru) | Smoke test artefak hasil build | `dist/worker.js` apa adanya | Sudah langsung. |

Hambatan utama migrasi: suite lama mengakses fungsi internal (`Vn`, `Qt`, `Ea`, `M`, `Ui`, `mc31IsStrictKey`, `mc31MS`, …) lewat baris `export` yang ditambahkan, jadi byte yang dimuat ≠ `dist`. Pilihannya (diputuskan di tugas terpisah): uji lewat HTTP saja seperti `test-dist.mjs`, tanda tangan sesi di luar worker, atau varian uji turunan `dist` yang terdokumentasi.

## 8. Jebakan yang sudah diketahui

- **File sangat besar** (±1,3 MB). Editor Cloudflare dan pratinjau chat bisa memotong isi. Selalu cek nomor baris terakhir setelah menempel. Error deploy `SyntaxError` biasanya berarti file terpotong.
- **Kode klien terkompres** (`Fn`, `zn`, `Jn`): mengedit teks UI langsung di worker tidak mungkin tanpa membongkarnya. Mencari string UI dengan grep di worker tidak akan ketemu.
- **Nama fungsi pendek bisa bentrok.** Contoh nyata MCFITUR-14d: fungsi baru menimpa fungsi tombol Bagikan tugas. Gunakan prefiks unik (`mc<n>…`) untuk kode baru.
- **(Historis, ≤MCFITUR-30; folder lama ini tidak ada di repo sekarang. Harness aktif: `alat-uji/mcfitur31/`.)** **`alat-uji/` adalah snapshot yang dipulihkan** dan sedikit lebih tua. Jangan menjalankan ulang `patch30.py` (patch MCFITUR-19 lama) untuk menghasilkan file deploy. Selalu patch di atas `worker-v2-MCFITUR-<n>.js` terbaru. Mock UI lengkap lama hilang; harness baru adalah `ui2xsrv.mjs`. Path di beberapa skrip masih menunjuk ke folder sementara (`/root/w/`, `/home/claude/w/`), sesuaikan dulu. Catatan: `t30.mjs` di folder itu adalah tes MCFITUR-19 yang tertimpa; tes MCFITUR-30 adalah `mc30_t30.mjs`.
- **Nama kolom Notion dibaca persis.** Mengganti nama kolom/opsi di Notion langsung merusak menu.
- **Notion rate limit** (429): wrapper sudah retry dan menampilkan "Notion sedang sibuk". Banyak endpoint memakai cache (`o.cached(key, detik, fn)`), jadi perubahan data bisa telat muncul 45–300 detik.
- **Cache KV memori 30 detik** di dalam isolate (`Ui()`), plus cache landing di KV (`landing_cache_v3`). Kalau mengubah bentuk data landing, ganti versi kunci cache.
- **Cron:** cabang per jam berhenti lebih awal (`return` setelah `mcDeadline`). Cron yang bukan `0 * * * *` atau `0 0 * * *` menjalankan cadangan bulanan. Mengganti string cron di Cloudflare mengubah perilaku.
- **Email:** semua email harus lewat pengirim Gmail tunggal agar saklar `notifcfg` "mati" (MCFITUR-30) tetap dipatuhi. WhatsApp hanya link `wa.me` (pemilik tidak mau WA API).
- **Hapus data Notion dinonaktifkan** sengaja. Jangan membuat fitur yang benar-benar menghapus data tanpa persetujuan pemilik.
- **Aturan produk dari pemilik** yang harus dijaga: jangan menghapus atau mengubah fitur yang sudah ada tanpa izin (hanya menambah/memperbaiki); chip kode hanya untuk Koordinator; formulir publik hanya proyek Relawan; [MC-K01] Keuangan dan [MC-K05] Kegiatan sedang ditahan.
- **Waktu WIB** dihitung manual (+7 jam). Hati-hati saat mengganti logika tanggal.
- **Data proyek di KV**, bukan di Notion. Migrasi/refactor harus menjaga bentuk JSON `proj:*` atau menyediakan migrasi.

## 9. Saran langkah berikutnya

Urutan yang disarankan agar perapian aman dan bisa dibalik:

1. **Repo git + `wrangler`.** *(Status 7 Des 2026: repositori GitHub saat ini **publik**. Visibilitas adalah keputusan pemilik yang terpisah, dan repo ini belum melalui audit privasi/keamanan untuk publikasi.)* *(Status 6 Des 2026: repo git sudah ada dan memuat v28b–v31; `wrangler.toml` belum ada. Wrangler sempat dipasang lokal di `alat-uji/local-dev/` (git-ignored) tetapi belum dikonfigurasi; T7B.2 ditunda.)*
   - Commit `worker-v2-MCFITUR-30.js` apa adanya sebagai baseline (= yang ter-deploy).
   - Buat `wrangler.toml`: nama worker, `main`, binding KV `MC_KV` (ID namespace dari Cloudflare), `[triggers] crons = ["0 * * * *", "0 0 * * *"]` (sesuaikan dengan yang terpasang), `compatibility_date`.
   - Secrets lewat `wrangler secret put` (atau tetap dari dashboard). Simpan `.dev.vars` untuk lokal, jangan di-commit.
   - Deploy dengan `wrangler deploy`; aktifkan GitHub Actions bila perlu.
   - **Penting:** pemilik hanya memakai dashboard Cloudflare. Sepakati dengan pemilik sebelum beralih, dan jelaskan bahwa deploy tidak lagi lewat tempel manual.
2. **Environment staging:** worker kedua + KV namespace terpisah + (idealnya) salinan workspace Notion uji, supaya fitur bisa dites sebelum production.
3. **Bongkar klien dari string terkompres:** ekstrak `Jn`/`zn`/`Fn` menjadi file sumber (`src/client/...`), lalu build (esbuild/Vite) dan sajikan lewat Workers Static Assets atau tetap di-*inline* saat build. Ini langkah dengan manfaat terbesar.
4. **Pecah server jadi modul** mengikuti domain: `auth`, `notion` (wrapper + cache), `google` (drive/gmail/calendar), `zoom`, `kv` (helper + skema kunci), `routes/*` (tasks, projects, pengajuan, admin, public), `cron/*`. Ganti nama fungsi pendek secara bertahap; prefiks `mc<n>` boleh tetap sebagai jejak fitur.
5. **Tes otomatis:** satukan tes `alat-uji/t*.mjs` dan harness `ui2xsrv.mjs` menjadi suite (Vitest + Miniflare/`wrangler dev`, Playwright) dengan mock Notion/Google/Zoom.
6. **Skema KV terdokumentasi + migrasi data proyek** (bila ingin pindah ke D1/Notion). Rapikan juga sisa kode PostgreSQL/Repliz setelah dikonfirmasi pemilik tidak dipakai.
7. **Pertahankan kontrak yang dilihat pemilik:** kode `[MC-xxx]`, URL publik (`/berkas`, `/acara`, `/gabung`, `/sertifikat`, `/status-daftar`), nama kolom Notion, dan alur dokumentasi di Notion (Peta Fitur + Permintaan Fitur).
8. **Backlog opsional — T7B.3 pratinjau aman lewat ngrok:** belum disetujui dan belum dirancang. Lingkungan lokal T7B.2 tetap hanya `127.0.0.1` (LAN dan tunnel tidak disetujui). Butuh persetujuan terpisah sebelum dikerjakan.
9. **Batas persetujuan tetap berlaku:** MCFITUR-35B DEFERRED — PENDING OWNER APPROVAL; perubahan aturan bisnis MCFITUR-37 butuh persetujuan pemilik terpisah (lihat `CLAUDE.md` §33).

## 10. Isi folder proyek

> **Pembaruan 6 Des 2026 (MCFITUR-32 R0):** repo git berakar di `notion-setup/`; path di tabel pertama relatif terhadap folder itu. Tabel lama dipertahankan di bawahnya sebagai riwayat.

| Path (dalam repo `notion-setup/`) | Isi |
|---|---|
| `CLAUDE.md`, `README.md` | Aturan pemilik + panduan Claude; dokumen ini |
| `worker-v2-MCFITUR-28b.js`, `-29.js`, `-30.js`, `-31.js` | Versi worker yang dilacak git (terbaru: **31**, rollback: **30**) |
| `worker-asli.js`, `worker.js` | Versi awal (referensi) |
| `peta.md`, `id-map.tsv`, `ganti-id.py` | Peta ID Notion dan skrip migrasi ID |
| `PANDUAN-PASANG-*.md`, `prototipe-*.html`, `simulasi-sertifikat-*.html` | Panduan pasang pemilik dan prototipe UI |
| `alat-uji/mcfitur31/` | Build MCFITUR-31 (`build.js`), 8 suite tes offline, guard isolasi `rc-guard.mjs`, smoke test `dist` `test-dist.mjs` (F0); `work/` git-ignored |
| `alat-uji/local-dev/` | Lingkungan pengembangan lokal T7B.2 (Miniflare/workerd, data fiktif, integrasi tiruan, hanya 127.0.0.1). Panduan: `alat-uji/local-dev/README.md`. Status 7 Des 2026: tes otomatis lulus; terintegrasi ke `development` (PR #14, `5727431`) dan `main` (PR #15); hasil uji browser manual pemilik belum tercatat di repo |
| `docs/` | Audit, rencana, progres, runbook, checklist & catatan rilis, asesmen pasca-stabilisasi, `docs/prompts/` (instruksi tugas) |
| `.gitattributes` | Line ending LF untuk semua file teks |
| `src/legacy/`, `scripts/` | MCFITUR-32 F0: 36 fragmen berurutan + `manifest.json`; `extract-artifact.mjs`, `build.mjs`, `verify-artifact.mjs`, `tests/identity-build.test.mjs` (lihat §7, *Identity build*) |
| `dist/` | Hasil build `dist/worker.js` (git-ignored) |

Di luar repo (folder induk, tidak dilacak git): `arsip/` (versi worker lama dan cadangan `worker-rapi-sebelum-MCFITUR-<n>.js`) dan `Video-Launching-Muamalah-Circle.mp4`. Folder `pratinjau-*`, `video-launching/`, dan `alat-uji/README.md` tidak ditemukan.

Tabel lama (5 Des 2026, riwayat):

| Path | Isi |
|---|---|
| `CLAUDE.md` | Aturan pemilik + status MCFITUR (dibaca Claude setiap sesi) |
| `README.md` | Dokumen ini |
| `notion-setup/worker-v2-MCFITUR-<n>.js` | Semua versi worker (terbaru: **30**) |
| `notion-setup/worker-rapi-sebelum-MCFITUR-<n>.js` | Cadangan sebelum tiap perubahan |
| `notion-setup/worker-asli.js`, `worker.js`, `worker-rapi.js` | Versi awal / lama (referensi) |
| `notion-setup/peta.md`, `id-map.tsv`, `ganti-id.py` | Peta ID Notion dan skrip migrasi ID |
| `notion-setup/PANDUAN-PASANG-*.md` | Panduan pasang untuk pemilik (MCFITUR-6b, 7, 8) |
| `notion-setup/prototipe-*.html`, `simulasi-sertifikat-*.html` | Prototipe UI |
| `alat-uji/` | Skrip patch & tes (lihat `alat-uji/README.md`), `arsip/` = skrip MCFITUR lama |
| `pratinjau-26 … 28/` | Screenshot pratinjau fitur |
| `video-launching/`, `Video-Launching-Muamalah-Circle.mp4` | Video launching (terpisah dari kode) |

---

*Disusun 5 Des 2026 dari `CLAUDE.md`, `notion-setup/peta.md`, `alat-uji/README.md`, catatan proyek, halaman Notion Peta Fitur, dan analisis `worker-v2-MCFITUR-30.js`. Tidak ada nilai secret di dokumen ini.*
