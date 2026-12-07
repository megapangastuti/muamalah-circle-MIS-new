# RELEASE CHECKLIST — MCFITUR-31 (Release Candidate / Ready for Manual Testing)

Status: **RC siap untuk uji manual. BELUM siap produksi, BELUM di-deploy.** Semua kolom "Hasil aktual" dan "Status" masih kosong: **belum ada uji manual yang dijalankan.**

**Pembaruan 6 Des 2026 (T7B.4):** jalur **rilis dipercepat** dipilih developer.
- Uji browser dan ponsel lokal (T7B.2/T7B.3) **DEFERRED — ACCEPTED RISK**.
- Yang tetap wajib: verifikasi produksi, review Git, persetujuan deploy pemilik, smoke test produksi segera setelah deploy, dan pemantauan.
- Detail ada di bagian F.

| | |
|---|---|
| Artefak | `notion-setup/worker-v2-MCFITUR-31.js` |
| sha256 (T7B, berlaku) | `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0` |
| Ukuran | 1.362.976 byte, 16.791 baris |
| sha256 RC sebelumnya (T7A) | `e3ca1bba144d378f5ca4257fc2fac9eff3ee9202c934c526d7b4eed77e1be67a` (1.362.955 byte). Bedanya hanya baris 1 (komentar header) |
| Basis / rollback | `worker-v2-MCFITUR-30.js` (sha256 `40b42e2b1149f002bc14849233206198476524546d08f894232b1ae9930b4dc7`); deployment Cloudflare `c70a08b2` (harus diverifikasi pemilik akun) |
| Header | Baris 1: *"MCFITUR-31 — Release Candidate / Ready for Manual Testing (not production-ready)"*. Dikoreksi di T7B lewat `build.js` (disetujui). Riwayat: di T7A masih "T2c intermediate build — NOT a release candidate". |

---

## A. Gerbang rilis

> **Catatan nama (7 Des 2026):** G1–G11 di tabel ini adalah gerbang rilis MCFITUR-31. **G5 di sini = uji ponsel.** Ini tidak ada hubungannya dengan **Engineering Gate G5** (aktivasi `src/legacy/` sebagai sumber kebenaran; lihat bagian H dan `docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md`).

| # | Gerbang | Status |
|---|---|---|
| G1 | Regresi otomatis lengkap pada build final | ✅ T7B: 666 lulus / 0 gagal / 23 dilewati (beralasan), draf 37/0 ×2, guard isolasi 4/4 di 8 suite. Riwayat T7A: 645/0/23 |
| G2 | Review sumber dan keamanan v30 → final (T7A) | ✅ tidak ada blocker (lihat `docs/PROGRESS.md`, T7A). T7B hanya mengubah komentar header |
| G3 | Build deterministik | ✅ T7B: 3 build identik `6ef74713…`; baris 2–16.791 identik byte per byte dengan RC T7A `e3ca1bba…` |
| G3b | Guard tes isolasi RC (T7B) | ✅ 11/11 skenario negatif terbukti gagal saat RC diubah, ditimpa, dihapus, diganti nama, dibuat, atau saat v30 diubah |
| G4a | Lingkungan uji browser lokal (bagian B) | ⏸️ **DEFERRED — ACCEPTED RISK** (keputusan developer 6 Des 2026, T7B.2). Riwayat: usulan dibuat, lalu disetujui; Wrangler 4.171.0 sempat terpasang di `alat-uji/local-dev/` sebelum keputusan penundaan; lingkungan tidak dibuat |
| G4 | Uji manual lingkungan non-produksi (bagian C; klasifikasi di B3) | ⬜ belum dijalankan; menunggu lingkungan lokal (G4a) |
| G5 | Uji ponsel (Android dan iOS) | ⬜ belum |
| G6 | Verifikasi kuota dan rollback oleh pemilik akun (bagian D) | ⬜ belum |
| G7 | Runbook onboarding disosialisasikan ke Koordinator | ⬜ belum |
| G8 | Keputusan Git (commit/branch) | ⬜ belum, butuh persetujuan |
| G9 | **Persetujuan deploy eksplisit** | ⬜ belum |
| G10 | Smoke test produksi setelah deploy (tes bertanda **SMOKE**) | ⬜ belum, butuh persetujuan terpisah |
| G11 | Pemantauan 24 jam pasca-deploy (runbook bagian 10) | ⬜ belum |

**Pembaruan T7B.4: rilis dipercepat (keputusan developer, 6 Des 2026)**

| Gerbang | Status sekarang | Alasan |
|---|---|---|
| G1, G2, G3, G3b | ✅ tetap diterima. Gerbang final T7B.4: 666/0/23, RC `6ef74713…` = build deterministik | — |
| G4, G4a, G5 (uji browser lokal, injeksi gagal, ponsel penuh) | ⏸️ **DEFERRED — ACCEPTED RISK** (T7B.2 dan T7B.3) | waktu persiapan onboarding 28 relawan terbatas. **Tidak ada uji manual yang sudah dijalankan.** Tes otomatis memakai mock dan tidak menggantikan uji browser, ponsel, OAuth, atau integrasi asli |
| G6 (verifikasi produksi pemilik) | ⬜ **WAJIB**, sebagian dilaporkan (bagian F1) | kuota dan rollback harus dipastikan sebelum deploy |
| G7 (runbook) | ⬜ **WAJIB** | risiko F3 (mutasi bersamaan) **belum diperbaiki**; mitigasi operasional runbook wajib dijalankan |
| G8 (Git) | ⬜ **WAJIB**, rencana siap (bagian F3) | menunggu persetujuan staging dan commit |
| G9 (persetujuan deploy pemilik) | ⬜ **WAJIB** | — |
| G10 (smoke produksi, bagian F5) | ⬜ **WAJIB segera setelah deploy** | smoke test **bukan** pengganti regresi manual penuh |
| G11 (pemantauan, bagian F7) | ⬜ **WAJIB** | — |

---

## B. Lingkungan uji browser lokal (kelayakan)

**Pembaruan 7 Des 2026 (T7B.2 Fase 2): lingkungan lokal sudah dibuat dan lulus tes otomatis. Uji browser manual BELUM dilakukan.**
- Panduan: `alat-uji/local-dev/README.md`. Perintah: `node scripts/build.mjs` → `npm --prefix alat-uji/local-dev run dev` → buka `http://127.0.0.1:8787/__dev/`.
- Smoke otomatis (`npm --prefix alat-uji/local-dev run smoke`): Fase 1 85 PASS / 0 FAIL / 1 NOT VERIFIED, Fase 2 60 PASS / 0 FAIL / 1 NOT VERIFIED.
- Tetap NOT VERIFIED: DNS/UDP internal workerd (E7), pembuatan acara Kalender/rapat Zoom lewat aplikasi, tampilan di browser sungguhan.
- G4a di bawah tetap ⏸️ sampai pemilik menyelesaikan uji browser manual (README bagian 9). Isolasi jaringan total **tidak** diklaim.

*(Catatan sebelum 7 Des 2026:)* Belum ada lingkungan browser lokal yang aman di repo ini.
- **Koreksi 7 Des 2026 — status: NOT READY.** Wrangler 4.171.0 beserta `workerd` dan `esbuild` sudah terpasang di `alat-uji/local-dev/` (git-ignored, lihat B2). Wrangler hanya pernah dijalankan untuk `--version` (6 Des 2026), tanpa login dan tanpa sumber daya remote. Konfigurasi (`wrangler.jsonc`), `prepare.mjs`, `net-guard.mjs`, `entry.mjs`, dan fixture **belum ada**, jadi `npm run dev` belum bisa jalan. Belum ada uji browser lokal yang dijalankan. Lanjutannya adalah task terpisah **T7B.2 — Safe Local Development Environment using Wrangler** (opsi A dipilih pemilik), sesudah Engineering Gate G5 diintegrasikan. Sesudah G5, `prepare.mjs` harus memakai artefak aktif `dist/worker.js` beserta provenance-nya, bukan RC yang dipin.
- *(Fakta asli 6 Des 2026, sebelum instalasi:)* Tidak ada `wrangler`, `miniflare`, atau `workerd` terpasang. Tidak ada `wrangler.toml` / `package.json`.
- Server UI tiruan lama (`ui23srv.mjs` dan sejenisnya, disebut di README) **tidak ada** di repo maupun folder `arsip/`.
- Harness yang ada (`alat-uji/mcfitur31/*.mjs`) memanggil `default.fetch` langsung di Node, tanpa server HTTP dan tanpa browser.

**Opsi (butuh persetujuan terpisah; tidak dibuat di T7A):**
1. **Adapter Node sementara** (perkiraan ±0,5–1 hari), tanpa dependensi baru karena Node 24 sudah punya `Request`/`Response`:
   - `http.createServer` → `Request` → `worker.default.fetch(req, env, ctx)`;
   - `env.MC_KV` = KV di memori, dengan injeksi gagal get/put/delete (dipakai ulang dari tes);
   - `NOTION_TOKEN` palsu, dan `fetch` global yang hanya menjawab query daftar akses Notion dengan pengguna fiktif `@example.test`; host lain diblokir (tanpa Google/Zoom asli);
   - login: route khusus adapter yang membuat cookie sesi dengan fungsi tanda tangan worker (seperti tes), bukan OAuth Google;
   - tidak boleh memakai kredensial produksi; worker disalin ke folder temp dengan baris ekspor tambahan (pola tes yang sudah ada).
2. **Wrangler dev + KV lokal**: perlu instal Wrangler dan `wrangler.toml` (perubahan alur dev, perlu persetujuan sesuai CLAUDE.md §20). Notion, Google, dan Zoom tetap harus di-mock.
3. **Staging Worker + KV terpisah** di Cloudflare: perlu sumber daya baru dan persetujuan.

Tanpa salah satu opsi di atas, tes manual hanya bisa dijalankan setelah deploy, sebagai smoke test produksi terbatas yang **tidak** memicu kegagalan.

### B2. Usulan T7B: lingkungan lokal (BELUM dibuat, menunggu persetujuan)

> **Status 6 Des 2026: DEFERRED — ACCEPTED RISK (T7B.2).**
> - Opsi A sempat disetujui. Wrangler `4.171.0` (devDependency, versi dikunci; Node ≥22.12.0 vs Node v24.14.0 lokal; 76 paket; `npm audit`: 0 kerentanan; postinstall `esbuild`/`workerd` belum diizinkan oleh npm `allowScripts`) terpasang di `alat-uji/local-dev/` sebelum keputusan penundaan.
> - Tidak ada file wrapper, mock, atau konfigurasi yang dibuat. Wrangler **tidak pernah dijalankan**: tanpa login, tanpa sumber daya remote.
> - Folder `alat-uji/local-dev/` tidak di-stage. Penghapusannya menunggu persetujuan.
> - Usulan di bawah tetap berlaku untuk dikerjakan setelah onboarding.

**Fakta (diperiksa 6 Des 2026):**
- Node v24.14.0 dan npm 11.21.1 tersedia. Wrangler, miniflare, dan workerd belum terpasang.
- Tidak ada folder login Wrangler (`~/.wrangler`, `~/.config/.wrangler`, dan sejenisnya).
- `CLOUDFLARE_API_TOKEN` dan `CF_API_TOKEN` tidak di-set.
- Tes yang ada sudah membuktikan pola aman:
  - salinan RC + baris ekspor tambahan `Vn` (tanda tangan sesi) dan `Qt` (nama cookie `mc_session`);
  - `fetch` global palsu: Notion hanya menjawab query daftar akses dengan pengguna fiktif, host lain diblokir;
  - KV tiruan dengan injeksi gagal.

**Perbandingan:**

| | A. Wrangler dev (lokal) + pembungkus uji | B. Adapter Node (tanpa dependensi) |
|---|---|---|
| Runtime | `workerd` = runtime produksi Cloudflare (crypto, Cache API, stream, `waitUntil` asli) | Node 24 (Cache API harus di-mock; ada perbedaan kecil runtime) |
| KV | KV lokal miniflare di `alat-uji/local-dev/.wrangler/state` (terisolasi, tanpa id produksi) | KV di memori (hilang saat server berhenti) |
| Injeksi gagal (tes MOCK) | lewat proxy `env.MC_KV` di pembungkus, dikendalikan route `/__dev/fail` | sama (proxy yang sama) |
| Dependensi | `wrangler` (devDependency, ±100–200 MB termasuk biner workerd; satu kali `npm install` di `alat-uji/local-dev/`, butuh internet ke registry npm) | tidak ada |
| Usaha persiapan | ±40–50 menit (instal 5–10, pembungkus + mock + fixture 20–25, uji jalan 10–15) | ±30–40 menit |
| Risiko | perlu persetujuan dependensi; perlu `compatibility_date` yang sama dengan produksi (D11) | hasil runtime bisa sedikit beda dengan produksi |

**Rekomendasi:**
- **A (Wrangler)** sebagai jalur utama, sesuai preferensi developer.
- Pembungkus, mock, dan fixture ditulis **satu kali** dan dipakai bersama A dan B. Bila instalasi Wrangler gagal atau tidak disetujui, B bisa dipakai dengan tambahan ±10 menit (hanya `node-server.mjs`).

**File yang diusulkan** (semua di `alat-uji/local-dev/`, khusus uji, **tidak pernah** masuk artefak rilis):

| File | Isi |
|---|---|
| `package.json` | `private: true`, devDependency `wrangler` (versi dikunci tepat), script `prepare` dan `dev` |
| `wrangler.jsonc` | `name: "mc-local-dev-DO-NOT-DEPLOY"`, `main: ".build/entry.mjs"`, KV `MC_KV` dengan id dummy `local-only`. **Tanpa** `account_id`, `routes`, `triggers`, `remote`, atau `vars` produksi. `workers_dev: false` |
| `.dev.vars.example` → `.dev.vars` | nilai dummy: `SESSION_SECRET` acak lokal, `NOTION_TOKEN=local-dummy`, `GOOGLE_CLIENT_ID/SECRET=local-dummy`, `PUBLIC_URL=http://localhost:8787`. `.dev.vars` di-ignore git |
| `prepare.mjs` | memverifikasi sha256 RC = nilai di dokumen ini, menyalin RC ke `.build/worker-under-test.mjs` + baris ekspor `Vn as __sign, Qt as __cookie`. RC tidak diubah |
| `net-guard.mjs` | diimpor **pertama**. Mengganti `globalThis.fetch`: `api.notion.com` → mock Notion (daftar akses = pengguna fiktif; query lain = daftar kosong; selain itu 404); **semua host lain diblokir** dan dicatat |
| `entry.mjs` | pembungkus: route `/__dev/*` (login sebagai pengguna fiktif, seed fixture, injeksi gagal KV, status host yang diblokir), lalu meneruskan request lain ke `worker.default.fetch` dengan `env.MC_KV` yang dibungkus proxy injeksi gagal |
| `fixtures.json` | ±6 pengguna fiktif `@example.test` (Koordinator, PIC, Staff, 3 Volunteer), 2 proyek uji, survei pekanan aktif, data sesi Zoom tiruan, notifikasi contoh |
| `node-server.mjs` | (opsi B saja) `http.createServer` → `entry.mjs` |
| `README.md`, `.gitignore` | cara menjalankan; abaikan `node_modules/`, `.wrangler/`, `.build/`, `.dev.vars` |

**Mock yang dibutuhkan:**
- **Notion:** query daftar akses (pengguna fiktif dengan Level/Divisi/Aktif), query lain dijawab daftar kosong.
- **Google** (OAuth, Drive, Calendar, Gmail) dan **Zoom:** diblokir. Fitur yang memakainya menampilkan error atau kosong, dan diuji hanya di smoke produksi.
- **KV:** lokal dan kosong, lalu diisi fixture lewat `/__dev/seed`.

**Login pengguna uji:**
- `http://localhost:8787/__dev/login?as=koor|pic|staff|vol1|vol2|vol3`. Pembungkus membuat cookie `mc_session` dengan fungsi tanda tangan **asli** worker (`Vn`) dan `SESSION_SECRET` dummy, masa berlaku 12 jam, persis seperti tes otomatis.
- Setelah itu **semua** otorisasi berjalan lewat kode produksi yang tidak diubah: daftar akses dibaca dari mock Notion, level, dan keanggotaan proyek.
- Tes sesi kedaluwarsa: `/__dev/login?as=vol1&ttl=60` (cookie 60 detik).
- Login Google asli **tidak** dipakai. Route `/__dev/*` hanya ada di pembungkus, bukan di RC, jadi tidak ada bypass autentikasi di artefak produksi.

**Pencegahan akses produksi:**
- tanpa `account_id` dan tanpa `wrangler login`;
- tidak memakai `--remote` atau `remote: true`;
- id KV dummy;
- secret dummy di `.dev.vars` (git-ignored);
- semua `fetch` keluar diblokir kecuali mock Notion (`/__dev/status` menampilkan daftar host yang diblokir);
- telemetri Wrangler dimatikan (`WRANGLER_SEND_METRICS=false`);
- tidak ada `wrangler.toml` di root repo, jadi alur tempel manual pemilik tidak berubah;
- nama worker `…-DO-NOT-DEPLOY`. `wrangler deploy` tetap mustahil tanpa login dan token, keduanya tidak ada di mesin ini.

**Desktop dan ponsel:**
- **Desktop:** Chrome, Edge, dan Firefox di `http://localhost:8787`. `localhost` adalah *secure context*, jadi kamera QR scanner dan cookie `Secure` berfungsi.
- **Ponsel** (satu Wi-Fi):
  - `wrangler dev --ip 0.0.0.0 --local-protocol https` (sertifikat lokal self-signed, peringatan diterima sekali). HTTPS diperlukan supaya cookie `Secure` (logout) dan kamera berfungsi di ponsel.
  - Android juga bisa lewat USB: `chrome://inspect` → *port forwarding* ke `localhost:8787`.
  - Yang terbuka di jaringan lokal hanya data fiktif.
- Emulasi ponsel di DevTools hanya pelengkap, bukan pengganti uji ponsel nyata.

### B3. Klasifikasi 44 skenario manual (T7B)

| Kelompok | Skenario | Jumlah |
|---|---|---|
| **Uji browser lokal (WAJIB)** | AU-01…AU-08 (AU-07 butuh webcam desktop + QR di layar lain); DB-01, DB-02 (halaman berbasis Notion tampil kosong, yang dinilai: navigasi dan tanpa crash), DB-03, DB-04, DB-05 (rendering banner dari data Zoom tiruan), DB-06, DB-08; PJ-01…PJ-10; PB-01…PB-07; ER-03, ER-05; CP-01 | 35 |
| **Uji injeksi gagal offline (WAJIB, hanya lokal)** | ER-01, ER-02, ER-04, ER-06, ER-07 | 5 |
| **Uji ponsel (WAJIB)** | CP-02, ditambah ulangan singkat di ponsel: AU-01, AU-02, DB-06, PJ-07, PB-01, navigasi menu | 1 (+ subset) |
| **Smoke produksi (setelah deploy disetujui)** | DB-07 (Google Drive/Calendar asli), CP-03 (`app.js` lama ter-cache), CP-04 (hard refresh). Ulangan aman: AU-01, AU-02, AU-03, DB-01, DB-03, DB-06, PJ-01, PJ-02, PJ-07 (proyek uji) | 3 (+ ulangan) |
| **Ditunda** | Peringatan Zoom 40 menit dengan sesi Zoom **asli** (bagian dari DB-05); konsistensi KV antarlokasi; pengukuran kuota setelah deploy; integrasi Google/Zoom/Gmail asli di luar DB-07 | — |

Total 35 + 5 + 1 + 3 = **44**.

**Urutan eksekusi lokal** (sesuai prioritas):
1. AU-01…AU-05 (login, logout, sesi berakhir)
2. DB-01, DB-02
3. DB-06
4. DB-03, DB-04, DB-05
5. PJ-03
6. PJ-04, PJ-05
7. PJ-06, PJ-07
8. PB-01…PB-07
9. ER-01…ER-04, ER-06, ER-07
10. ER-05
11. AU-07
12. CP-02 dan subset ponsel
13. CP-03 (di produksi)

Sisanya (AU-06, AU-08, PJ-01, PJ-02, PJ-08…PJ-10, DB-08, CP-01) dijalankan di sela urutan ini. **Belum ada satu pun skenario yang dijalankan.**

---

## C. Checklist uji manual

Keterangan:
- **WAJIB**: harus lulus di lingkungan non-produksi sebelum deploy.
- **SMOKE**: boleh dijalankan di produksi setelah deploy yang disetujui (aman, tidak memicu kegagalan).
- **MOCK**: hanya bisa dijalankan dengan injeksi kegagalan di lingkungan terisolasi (adapter atau staging). **Jangan pernah** di produksi.

Kolom "Hasil aktual" dan "Status" (PASS / FAIL / BLOCKED) diisi penguji.

### C1. Autentikasi dan otorisasi
| ID | Peran | Prasyarat | Langkah | Hasil yang diharapkan | Hasil aktual | Status | Jenis |
|---|---|---|---|---|---|---|---|
| AU-01 | Volunteer | Akun aktif | Buka website → Masuk dengan Google | Masuk ke Beranda; menu sesuai level | | | WAJIB + SMOKE |
| AU-02 | semua | Sudah login | Menu pengguna → **🚪 Keluar akun** | Kembali ke halaman depan; DevTools → Network: tidak ada request `/api/notif` atau `mc19/ping` lagi | | | WAJIB + SMOKE |
| AU-03 | semua | Setelah AU-02 | Masuk lagi | Beranda normal; badge notifikasi dan ping berjalan lagi (sekali per interval, tidak ganda) | | | WAJIB + SMOKE |
| AU-04 | semua | Login; DevTools terbuka | Hapus cookie sesi (Application → Cookies), lalu klik menu apa pun | Halaman depan tampil **sekali**, pesan "Sesi berakhir"; setelahnya tidak ada request terautentikasi berulang | | | WAJIB |
| AU-05 | semua | Seperti AU-04 | Hapus cookie, lalu buka halaman yang memuat beberapa data sekaligus (Beranda) | Beberapa respons 401 → landing dirender 1× dan 1 pesan; tidak berkedip | | | WAJIB |
| AU-06 | Volunteer | Login, bukan anggota proyek X | Buka `#/proyek/<id proyek X>` | Ditolak: "Dashboard proyek ini hanya untuk panitia…"; tidak ada data proyek | | | WAJIB |
| AU-07 | Koordinator | Proyek dengan acara aktif (tab **🎤 Hari H**), presensi aktif | Buka scanner QR → logout di tab lain (atau hapus cookie) → tunjukkan QR peserta | Ditolak (sesi berakhir); peserta **tidak** tercatat hadir. Login ulang → scan berhasil | | | WAJIB |
| AU-08 | Volunteer | Login | Coba buka `#/kendali` dan `/admin` | Tidak bisa (menu tidak ada / butuh PIN); tidak ada data admin | | | WAJIB |

### C2. Dashboard dan integrasi
| ID | Peran | Prasyarat | Langkah | Hasil yang diharapkan | Hasil aktual | Status | Jenis |
|---|---|---|---|---|---|---|---|
| DB-01 | semua level | Login | Buka **Beranda** | Kartu dan data tampil seperti v30 | | | WAJIB + SMOKE |
| DB-02 | semua | Login | Klik setiap grup menu samping (Utama, Kegiatan & Keuangan, Administrasi, Data & File, Bantuan) | Semua halaman terbuka; tidak ada error | | | WAJIB |
| DB-03 | semua | Ada notifikasi belum dibaca | Lihat lonceng → buka panel | Badge angka benar; daftar notifikasi tampil | | | WAJIB + SMOKE |
| DB-04 | Volunteer | Survei pekanan sedang aktif | Buka Beranda | Pop-up survei pekanan tampil seperti biasa | | | WAJIB |
| DB-05 | Koordinator | Ada sesi Zoom berjalan mendekati 40 menit (paket gratis) | Buka website | Banner peringatan Zoom 40 menit tampil | | | WAJIB (bila ada sesi uji) |
| DB-06 | semua | Login | Lihat kartu **Sedang online** di Beranda | Teks "Fitur status online dinonaktifkan sementara."; tanpa angka atau daftar | | | WAJIB + SMOKE |
| DB-07 | Koordinator | Google terhubung | Buka menu **Google Drive** → lihat daftar file; buka satu agenda di **Rapat & Agenda** | Sama seperti v30 (tidak ada perubahan kode Google) | | | SMOKE |
| DB-08 | semua | DevTools → Network, tab terlihat 5 menit | Amati request berkala | Ping ±1/menit, notif ±1/2 menit; tidak ada request presence ke KV (tidak terlihat dari browser; lihat KV metrics) | | | WAJIB |

### C3. Proyek
| ID | Peran | Prasyarat | Langkah | Hasil yang diharapkan | Hasil aktual | Status | Jenis |
|---|---|---|---|---|---|---|---|
| PJ-01 | Koordinator | — | Buka **Proyek** | Daftar proyek tampil | | | WAJIB + SMOKE |
| PJ-02 | Koordinator | Ada proyek | Buka satu proyek, telusuri tab Ringkasan, Tugas, Tim, Forum diskusi, Dokumen & link | Semua tab tampil | | | WAJIB + SMOKE |
| PJ-03 | Koordinator | 3 akun uji aktif belum tergabung | Tab **Tim** → **＋ Tambah anggota** → centang 3 orang, pilih jabatan → **Tambahkan (langsung tergabung)** | "Anggota ditambahkan ✓"; setelah muat ulang, ketiganya tampil dengan jabatan benar; angka Tim proyek (N) +3 | | | WAJIB |
| PJ-04 | Koordinator | Setelah PJ-03 | Ubah jabatan satu anggota | "Jabatan … ✓"; tetap sama setelah muat ulang | | | WAJIB |
| PJ-05 | Koordinator | Setelah PJ-03 | Muat ulang; cocokkan daftar Tim dengan roster uji (runbook bagian 8) | Cocok; tidak ada entri ganda | | | WAJIB |
| PJ-06 | anggota | Proyek uji | **Tugas**: tambah, ubah status, hapus satu tugas | Tersimpan; sama setelah muat ulang | | | WAJIB |
| PJ-07 | anggota | Proyek uji | **Forum diskusi**: kirim pesan, balas, tag | Pesan tampil; tetap ada setelah muat ulang | | | WAJIB + SMOKE (proyek uji) |
| PJ-08 | Koordinator | Proyek uji | **🔗 Bagikan & undang**: buat link, aktif/nonaktif, ganti link (konfirmasi) | Link lama tidak berlaku, link baru berlaku | | | WAJIB |
| PJ-09 | Volunteer (akun uji) | Link undangan aktif | Buka `/gabung/<kode>` → gabung | Tergabung; tampil di Tim | | | WAJIB |
| PJ-10 | Koordinator | Proyek uji kosong | **Hapus** proyek → cek Sampah → **Pulihkan** | Pindah ke Sampah lalu kembali ke daftar, tanpa tanda terhapus | | | WAJIB |

### C4. Publik dan administrasi
| ID | Peran | Prasyarat | Langkah | Hasil yang diharapkan | Hasil aktual | Status | Jenis |
|---|---|---|---|---|---|---|---|
| PB-01 | publik | Formulir pendaftaran aktif | Isi formulir pendaftaran publik → kirim | "Pendaftaran terkirim"; muncul di **Pendaftaran Anggota**. Ingat batas 5/IP/hari | | | WAJIB |
| PB-02 | Staff/Volunteer | Login | **Request Akun** → kirim permintaan | Tersimpan; muncul di daftar | | | WAJIB |
| PB-03 | Staff/Volunteer | Login | **Pengajuan Akses Saya** → ajukan akses halaman | Tersimpan; Koordinator melihatnya di **Permintaan Akses** | | | WAJIB |
| PB-04 | Koordinator | Ada pendaftaran uji | **Pendaftaran Anggota** → setujui (dengan alasan) | Status Diterima; kalau memilih proyek Relawan, masuk tab Tim proyek itu sebagai "Relawan" | | | WAJIB |
| PB-05 | Koordinator | Ada permintaan akses uji | **Permintaan Akses** → setujui | Status Disetujui; akses halaman berlaku untuk pemohon | | | WAJIB |
| PB-06 | Volunteer | Login | **Proyek Relawan** → kirim laporan relawan | Tersimpan; muncul di daftar laporan | | | WAJIB |
| PB-07 | publik | Link berbagi tugas dengan catatan aktif | Buka `/s/<kode>` → isi nama dan catatan → Kirim | "✓ Terkirim"; catatan muncul di tugas | | | WAJIB |

### C5. Penanganan error
| ID | Peran | Prasyarat | Langkah | Hasil yang diharapkan | Hasil aktual | Status | Jenis |
|---|---|---|---|---|---|---|---|
| ER-01 | Koordinator | Lingkungan terisolasi; `put proj:` digagalkan | Tambah anggota | Pesan "Data belum tersimpan…"; tombol aktif lagi; data tidak berubah | | | MOCK |
| ER-02 | Koordinator | Lingkungan terisolasi; tulis `projidx` digagalkan | Buat proyek | Pesan "Data sudah tersimpan, tetapi belum tercatat lengkap…"; tombol terkunci "Sudah tersimpan — jangan kirim ulang"; pesan tetap tampil sampai ditutup | | | MOCK |
| ER-03 | semua | DevTools → Network → **Offline** tepat sebelum klik simpan (request tidak sampai ke server) | Kirim pesan forum / buat tugas | Pesan "Hasil belum bisa dipastikan…"; tombol "Periksa dulu sebelum mengirim ulang"; teks yang diketik **tidak hilang** | | | WAJIB (aman di non-produksi) |
| ER-04 | Koordinator | Lingkungan terisolasi; tulis `proj:` proyek tujuan digagalkan | Setujui pendaftaran dengan proyek | Peringatan kuning "Keputusan pendaftaran sudah tersimpan, tetapi relawan belum berhasil ditambahkan…" + nama proyek | | | MOCK |
| ER-05 | semua | Jaringan lambat (DevTools → Slow 3G) | Klik tombol simpan dua kali cepat | Hanya 1 request terkirim (cek Network) | | | WAJIB |
| ER-06 | semua | Setelah ER-02/ER-03 | Navigasi ke halaman lain lalu kembali | Pesan persisten bisa ditutup (✕); tidak ada kirim ulang otomatis | | | MOCK / WAJIB |
| ER-07 | Koordinator | Lingkungan terisolasi; `get projidx` digagalkan | Buka daftar proyek, lalu coba buat proyek | Daftar bisa tampil kosong (keterbatasan); membuat proyek ditolak dengan "Data belum bisa dibaca… Tidak ada perubahan yang disimpan"; indeks utuh | | | MOCK |

### C6. Kompatibilitas
| ID | Peran | Prasyarat | Langkah | Hasil yang diharapkan | Hasil aktual | Status | Jenis |
|---|---|---|---|---|---|---|---|
| CP-01 | semua | Chrome/Edge/Firefox desktop | Jalankan AU-01–AU-03, DB-01, PJ-02 | Lulus | | | WAJIB |
| CP-02 | Volunteer | Android Chrome dan iOS Safari | Login, Beranda, proyek, forum; tab di latar 5 menit lalu kembali | Lulus; tidak ada request menumpuk saat kembali | | | WAJIB |
| CP-03 | semua | Tab lama masih memuat `app.js` v30 (cache ≤5 menit) | Setelah deploy, pakai tab lama sebentar, lalu muat ulang | Tab lama tetap berfungsi (server kompatibel); setelah muat ulang memakai `app.js` baru | | | SMOKE |
| CP-04 | semua | Setelah deploy | **Ctrl/Cmd+Shift+R** | Kartu Sedang online menampilkan teks nonaktif (bukti `app.js` baru) | | | SMOKE |

---

## D. Verifikasi produksi oleh pemilik akun (sebelum deploy; T7A tidak mengakses dasbor)

| # | Yang dicek | Lokasi di Cloudflare | Catat |
|---|---|---|---|
| D1 | Paket akun saat ini (Free/Paid) | Dashboard → Account → Billing / Plans | |
| D2 | Request Worker hari ini dan batas harian | Workers & Pages → worker → Metrics (rentang "24 jam") | |
| D3 | Baca/tulis/hapus/list KV **hari ini** (bukan MTD) | Storage & Databases → KV → namespace `MC_KV` → Metrics, rentang harian | |
| D4 | Sisa kuota = batas − pemakaian hari ini; jam reset 07:00 WIB | hitung dari D2/D3 | |
| D5 | Batas resmi terbaru | developers.cloudflare.com/kv/platform/limits dan /workers/platform/limits | |
| D6 | Versi aktif = MCFITUR-30, deployment `c70a08b2` 100% | Workers → worker → Deployments | |
| D7 | Deployment `c70a08b2` tersedia untuk Rollback | idem | |
| D8 | Binding `MC_KV` ada; nama binding persis `MC_KV` | Settings → Bindings | |
| D9 | Secrets/variabel ada (nama saja, **jangan** salin nilainya): `NOTION_TOKEN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`, `PUBLIC_URL`, Zoom bila dipakai | Settings → Variables and Secrets | |
| D10 | Cron Triggers `0 * * * *` dan `0 0 * * *` | Settings → Triggers | |
| D11 | `compatibility_date` dan *compatibility flags* worker (dipakai sama persis di lingkungan lokal) | Settings → Runtime / Compatibility | |
| D12 | Hapus dan list KV hari ini (batas 1.000/hari masing-masing) | KV → `MC_KV` → Metrics | |

**Ringkas untuk pemilik akun (±10 menit, hanya melihat, jangan mengubah apa pun):**
1. Paket akun (Free/Paid) dan batas resminya.
2. Request Worker **hari ini**.
3. Baca, tulis, hapus, dan list KV **hari ini** (bukan total bulan).
4. Sisa kuota hari ini = batas − pemakaian; reset 07:00 WIB.
5. Deployment aktif = MCFITUR-30 (100%), dan `c70a08b2` ada di daftar Deployments dengan tombol Rollback.
6. Binding `MC_KV`, nama-nama secret (bukan nilainya), cron, dan `compatibility_date`.

Kirim angka dan tangkapan layar yang memotong data pribadi. **Jangan** kirim nilai secret.

Screenshot lama **tidak** mewakili sisa kuota saat ini. Jangan menyimpulkan ada ruang kuota tanpa angka D2–D4 pada hari deploy.

## E. Deploy (hanya setelah G1–G9) dan rollback
1. Cloudflare → Workers → worker dashboard → **Edit code** → hapus semua → tempel isi `worker-v2-MCFITUR-31.js` → pastikan baris terakhir `export { Hc as default, dr as runReminders };` ikut → **Deploy**.
2. Buka website → **Ctrl/Cmd+Shift+R** → jalankan tes **SMOKE**.
3. **Rollback:** Deployments → `c70a08b2` → Rollback, atau tempel ulang `worker-v2-MCFITUR-30.js`.
   - Rollback **tidak** memulihkan data KV dan tidak membatalkan email atau notifikasi yang sudah terkirim.
   - Setelah rollback, presence kembali menulis KV.
   - Tidak ada format kunci baru, jadi data kompatibel dua arah.

---

## F. Rilis dipercepat (T7B.4, 6 Des 2026)

**Keputusan:** developer memilih rilis dipercepat karena onboarding 28 relawan sudah dekat.

| Yang ditunda (**DEFERRED — ACCEPTED RISK**) | Yang tetap wajib |
|---|---|
| T7B.2: lingkungan Wrangler lokal | verifikasi produksi oleh pemilik (F1–F2) |
| T7B.3: uji browser dan ponsel lokal penuh (35 skenario lokal, 5 injeksi gagal, ponsel) | review Git dan persetujuan commit (F3) |
| | persetujuan deploy eksplisit dari pemilik |
| | smoke test produksi segera setelah deploy (F5) |
| | pemantauan (F7) |
| | mitigasi operasional `ONBOARDING_RUNBOOK.md` |

**Yang diterima sebagai risiko:**
- **Belum ada uji manual yang selesai.**
- Hasil regresi otomatis tetap diterima, tetapi memakai mock dan **tidak** menggantikan uji browser, ponsel, OAuth Google, atau integrasi Google, Zoom, dan Notion yang asli.
- Smoke test produksi **tidak setara** dengan regresi manual penuh.
- Risiko F3 (mutasi bersamaan pada proyek yang sama bisa saling menimpa) **belum diperbaiki**. Mitigasi operasional di runbook wajib dijalankan.

### F1. Data produksi yang dilaporkan pemilik (historis, belum diverifikasi ulang)

| Metrik | Nilai yang dilaporkan |
|---|---|
| Paket | Free |
| Baca KV | ±15.400 |
| Tulis KV | 702 |
| List KV | 3 |
| Hapus KV | 0 |
| Error Worker | 0 |
| CPU | 2 ms |
| Deployment aktif | MCFITUR-30 |

- **Bila** angka itu berasal dari jendela kuota harian yang sedang berjalan, pemakaian tulis KV = 702 / 1.000 = **70,2%**, dengan **298 tulis tersisa** saat diukur.
- Ini pengamatan historis, **bukan** pengukuran langsung saat ini.
- "0 error" tidak membuktikan semua penyimpanan sukses, karena respons 503 yang ditangani aplikasi tidak dihitung sebagai error.

**Masih PENDING (pemilik harus memastikan sebelum deploy):**
- request Worker hari ini;
- pemakaian dan sisa kuota KV hari ini;
- jendela waktu pengukuran yang tepat;
- id deployment yang sedang aktif;
- ketersediaan rollback `c70a08b2`;
- binding `MC_KV`;
- secret dan variabel (nama saja);
- `compatibility_date` dan *flags*;
- Cron Triggers.

### F2. Instruksi verifikasi di Cloudflare Dashboard (pemilik akun, hanya melihat)

Jangan klik **Edit**, **Deploy**, **Rollback**, atau **Delete** selama verifikasi.
1. Masuk ke dash.cloudflare.com → pilih akun komunitas.
2. **Paket:** menu akun → *Billing* / *Subscriptions* → catat "Workers Free" atau "Workers Paid".
3. **Worker:** *Workers & Pages* → klik worker yang melayani `dashboard.muamalahcircle.my.id`.
   - Tab **Metrics**, rentang **Last 24 hours**: catat *Requests*, *Errors*, *CPU time* (median dan P99 bila ada).
   - Catat juga **jam pengambilan** (WIB). Rentang "24 jam terakhir" **tidak sama** dengan jendela kuota harian (00:00–24:00 UTC = 07:00–07:00 WIB).
4. **KV:** *Storage & Databases* → *KV* → namespace yang terhubung sebagai `MC_KV` → **Metrics**.
   - Pilih rentang yang dimulai pukul 07:00 WIB hari ini (atau "Today", bila tersedia, dalam UTC).
   - Catat *Reads*, *Writes*, *Deletes*, *Lists*, lalu hitung sisa = 100.000 baca / 1.000 tulis / 1.000 hapus / 1.000 list dikurangi pemakaian.
   - Jangan memakai angka "month to date".
5. **Deployment aktif dan rollback:** di halaman worker → tab **Deployments**.
   - Catat id deployment yang aktif dan versinya (harus MCFITUR-30).
   - Pastikan `c70a08b2` ada di daftar dan menu "⋯" menampilkan **Rollback**. **Jangan diklik.**
6. **Binding:** tab **Settings** → *Bindings* → pastikan ada KV dengan nama variabel persis `MC_KV`. Jangan catat id namespace di kanal publik.
7. **Secret dan variabel:** *Settings* → *Variables and Secrets*. Catat **nama saja** (`NOTION_TOKEN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`, `PUBLIC_URL`, Zoom bila dipakai). **Jangan** membuka, menyalin, atau mengirim nilainya.
8. **Kompatibilitas:** *Settings* → *Runtime* (atau *Compatibility*) → catat `compatibility_date` dan *flags*.
9. **Cron:** *Settings* → *Trigger Events* / *Cron Triggers* → pastikan `0 * * * *` dan `0 0 * * *`.
10. **Domain dan route:** *Settings* → *Domains & Routes* → catat bahwa `dashboard.muamalahcircle.my.id` terpasang.

Kirim catatan dan tangkapan layar yang memotong email atau data pribadi.

### F3. Rencana Git (belum dijalankan, menunggu persetujuan)

| Kelas | File | Tindakan |
|---|---|---|
| A. Artefak rilis | `worker-v2-MCFITUR-31.js` | stage |
| B. Tooling build | `alat-uji/mcfitur31/build.js` | stage |
| C. Tes regresi | `alat-uji/mcfitur31/rc-guard.mjs`, `baseline.mjs`, `test.mjs`, `test-t3.mjs`, `test-t4.mjs`, `test-t5.mjs`, `test-t2b.mjs`, `test-t2c.mjs`, `f19-measure.mjs`, `run-draft-isolated.mjs` | stage |
| D. Dokumentasi rilis | `docs/IMPLEMENTATION_PLAN.md`, `docs/PROGRESS.md`, `docs/REFACTORING_AUDIT.md`, `docs/ONBOARDING_RUNBOOK.md`, `docs/RELEASE_CHECKLIST.md`, `docs/RELEASE_NOTES_MCFITUR31.md` | stage |
| E. File pengguna | `docs/files1.md` (sengaja dihapus pemilik, tidak dibuat ulang), `CLAUDE.md`, `README.md` (tidak berubah) | jangan disentuh |
| B2. Konfigurasi repo | `.gitignore` di root (baru, diminta pemilik 6 Des 2026): secret (`.env*`, `.dev.vars*`, kunci/sertifikat), `node_modules/`, `.wrangler/`, `.build/`, log/temp, file editor/OS. Sudah dicek: 0 file terlacak ikut ter-ignore | stage |
| F. Temporer / generated | `alat-uji/mcfitur31/work/` (di-ignore); seluruh `alat-uji/local-dev/` (T7B.2 yang ditunda; di-ignore oleh `.gitignore` root) | tidak ikut ter-stage, juga dengan `git add .` (sudah dicek lewat `git add --dry-run .`) |
| G. Review data sensitif | lihat hasil di `docs/PROGRESS.md` T7B.4 | sudah diperiksa, tidak ada temuan baru |

### F4. Rencana deploy manual (hanya setelah persetujuan pemilik)

**Waktu:** periode aktivitas rendah. Pilihan:
- **pagi setelah reset kuota 07:00 WIB**, sebelum pengguna aktif; atau
- malam, bila sisa tulis KV hari itu masih ≥200.

Jangan deploy saat onboarding berjalan.

**Go/no-go (semua harus "ya"):**
1. G1–G3 tetap PASS (RC sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`).
2. F2 lengkap. Deployment aktif = MCFITUR-30.
3. `c70a08b2` terlihat dengan menu Rollback, **atau** file `worker-v2-MCFITUR-30.js` (sha256 `40b42e2b…`) siap ditempel.
4. Binding `MC_KV`, secret, cron, dan domain sesuai F2.
5. Sisa tulis KV hari itu cukup: ≥200 tulis, atau deploy sesudah reset.
6. Ada satu orang yang siap menjalankan smoke test F5 selama 15–25 menit, plus satu orang yang bisa memutuskan rollback.
7. Persetujuan deploy eksplisit dari pemilik tertulis.

Bila ada satu jawaban "tidak": **NO-GO**, tunda.

**Langkah:**
1. Developer menyerahkan `worker-v2-MCFITUR-31.js` (sha256 di atas). Pemilik membuka file sebagai teks dan memastikan:
   - baris 1 dimulai `/* MCFITUR-31 — Release Candidate`;
   - baris terakhir `export { Hc as default, dr as runReminders };`.
2. Cloudflare → *Workers & Pages* → worker **yang sama** (jangan membuat worker baru) → tab **Deployments**: catat id deployment aktif sebelum deploy.
3. **Edit code** → klik di editor → Ctrl/Cmd+A → Delete → tempel seluruh isi file → periksa baris terakhir (export) dan nomor baris akhir (±16.791). Bila terpotong: **jangan deploy**.
4. Klik **Deploy**. Mengedit kode **tidak** mengubah binding, secret, variabel, cron, domain, route, atau `compatibility_date`. Jangan ubah apa pun di tab Settings.
5. Tab **Deployments**: catat id deployment baru dan jamnya (WIB).
6. Buka https://dashboard.muamalahcircle.my.id → **Ctrl/Cmd+Shift+R** → langsung jalankan F5.

### F5. Smoke test produksi minimal (±15–25 menit, utamanya baca-saja)

Penguji:
- satu akun Koordinator yang **sudah ada**;
- satu akun Volunteer yang **sudah ada** (bila tersedia);
- satu ponsel.

Isi kolom Hasil (PASS / FAIL / TIDAK BISA DICEK).

| # | Langkah | Hasil yang diharapkan | Hasil |
|---|---|---|---|
| S1 | Buka website, hard refresh | Halaman tampil tanpa layar kosong | |
| S2 | DevTools → Network (desktop) | `app.js` dan `app.css` status 200; Console tanpa error merah baru | |
| S3 | Login Google dengan akun Koordinator yang ada | Masuk ke Beranda (OAuth asli, **pertama kali diuji di sini**) | |
| S4 | Klik 5–6 menu samping (Beranda, Proyek, Pengajuan, Rapat & Agenda, Struktur Komunitas, Panduan) | Semua terbuka | |
| S5 | Kartu **Sedang online** di Beranda | "Fitur status online dinonaktifkan sementara." | |
| S6 | Lonceng notifikasi | Badge dan daftar tampil seperti biasa | |
| S7 | Survei pekanan dan banner Zoom | Tampil hanya bila memang sedang aktif. Bila tidak ada, catat "tidak berlaku" | |
| S8 | **Proyek** → daftar proyek | Proyek yang ada tetap tampil | |
| S9 | Buka satu proyek → tab **Tim** | Anggota dan jabatan sama seperti sebelum deploy (bandingkan dengan catatan/screenshot sebelum deploy) | |
| S10 | Tab **Tugas** dan **Forum diskusi** | Isi lama tampil (baca saja) | |
| S11 | Akun Volunteer membuka proyek yang **bukan** proyeknya (atau menu Koordinator seperti `#/kendali`) | Ditolak / tidak tampil | |
| S12 | Keluar akun → masuk lagi | Berhasil. Setelah keluar, tidak ada request `/api/notif` atau `mc19/ping` | |
| S13 | Ponsel (Android/iOS): login, Beranda, menu samping, buka satu proyek | Tampil dan bisa dinavigasi | |
| S14 | Cloudflare → Worker → Metrics/Logs | Tidak ada lonjakan error atau 5xx | |
| S15 | KV → Metrics | Tulis KV tidak naik tajam. Presence tidak lagi menulis, jadi laju tulis seharusnya turun | |

**Mutasi:** hanya bila pemilik menyetujui secara eksplisit, satu pesan forum di **satu proyek uji yang sudah ditunjuk** (misalnya proyek internal panitia). Muat ulang, lalu pastikan pesan tersimpan.

**Dilarang di produksi:**
- injeksi kegagalan;
- membuat akun relawan palsu;
- hapus/pulihkan proyek sungguhan;
- mengganti link undangan;
- mengirim email atau notifikasi hanya untuk tes.

**Tidak bisa dicek dengan aman di produksi:** pesan partial/unknown (ER-01…ER-07), kehabisan kuota, sesi kedaluwarsa 12 jam, QR scanner setelah sesi berakhir, pendaftaran publik, keputusan akses/pendaftaran, dan undangan. Semuanya tetap **risiko yang diterima**.

### F6. Tabel keputusan rollback

| Gejala setelah deploy | Keputusan |
|---|---|
| Login gagal untuk akun aktif (berulang, lebih dari 1 akun) | **Rollback segera** |
| Beranda/menu rusak, layar kosong, error JS di banyak halaman | **Rollback segera** |
| Data proyek yang ada tidak tampil di semua perangkat setelah muat ulang | Cek dulu ≤10 menit (KV *eventually consistent*). Bila tetap hilang: **rollback**, lalu eskalasi data |
| Pengguna bisa membuka data yang bukan haknya (regresi otorisasi) | **Rollback segera** |
| 5xx berulang di Metrics/Logs, bukan sesekali | **Rollback** |
| Fungsi kritis (proyek, forum, tugas, notifikasi) tidak bisa dipakai | **Rollback** |
| Tulis KV naik tidak wajar (melebihi pola harian) | Hentikan aktivitas; analisis. Rollback bila penyebabnya versi baru |
| Pesan "sudah tersimpan sebagian" atau "belum pasti" | **Bukan** alasan rollback otomatis. Itu perilaku baru yang memang jujur. Ikuti runbook bagian 7 |
| Ketidakcocokan data karena F3 (risiko lama) | **Jangan** rollback otomatis. Nilai insidennya dulu; F3 juga ada di MCFITUR-30 |

**Cara rollback:**
- Deployments → `c70a08b2` → **Rollback**; atau
- Edit code → tempel `worker-v2-MCFITUR-30.js` → Deploy → hard refresh.

**Rollback hanya mengembalikan kode.** Rollback **tidak** mengembalikan data KV yang sudah ditulis, perubahan Notion, email/notifikasi yang sudah terkirim, atau perubahan Google/Zoom, dan tidak menambah kuota. Setelah rollback, presence kembali menulis KV.

### F7. Titik pemantauan

| Kapan | Yang dicek |
|---|---|
| Segera setelah deploy | F5 S1–S15; id deployment baru tercatat |
| +15 menit | Worker errors/5xx; tulis KV (selisih dari sebelum deploy) |
| +30 menit | Sama; keluhan pengguna (login, data tidak tampil) |
| +60 menit | Sama; laju tulis KV per jam; putuskan "stabil" atau rollback |
| Sebelum onboarding | Sisa kuota hari itu (sebaiknya sesudah reset 07:00 WIB); runbook bagian 4 dan 10 |
| Selama onboarding | Tiap 5 menit pada 15 menit pertama, lalu setelah tiap kelompok anggota (runbook bagian 10) |
| Setelah onboarding | Total harian; error; keluhan. Esok hari setelah reset, catat angka final |

## G. Adendum hasil rilis (6 Des 2026, MCFITUR-32 R0)

Checklist di atas adalah catatan historis dan tidak diubah.

- Deploy MCFITUR-31 ke production: **dilaporkan selesai oleh pemilik.**
- Smoke test produksi (F5): **15 lulus / 0 gagal**, dilaporkan pemilik. Rincian per item tidak tersimpan di repo.
- Tanggal deploy dan ID deployment/versi Cloudflare: **tidak tercatat**.
- Belum tercatat di repo:
  - hasil pemantauan F7;
  - verifikasi kuota KV harian sesudah deploy;
  - uji manual penuh (bagian C) dan uji browser/ponsel lokal (T7B.3, tetap DEFERRED);
  - pembaruan Notion.

## H. Rilis berbasis sumber (Engineering Gate G4 — **berlaku sesudah aktivasi Engineering Gate G5**)

Bagian A–G di atas tetap menjadi catatan historis MCFITUR-31. Bagian ini menjelaskan alur sesudah `src/legacy/` diaktifkan sebagai sumber otoritatif (`docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md`). Engineering Gate G5 diimplementasikan 7 Des 2026 di branch `refactor/source-of-truth-activation` dan berlaku sesudah PR-nya lulus CI hosted dan di-merge. Sebelum itu, `scripts/release.mjs` menolak membuat snapshot.

Tiga hal selalu dibedakan:
- **artefak generated terbaru**: `dist/worker.js` (hasil build, di-ignore Git);
- **snapshot rilis immutable terbaru**: `worker-v2-MCFITUR-<n>.js` terbaru, dibuat `release.mjs`;
- **versi yang benar-benar ter-deploy** di Cloudflare: hanya diketahui dari ID versi yang dicatat pemilik di catatan rilis (H2.4). Snapshot terbaru **tidak** otomatis dianggap ter-deploy.

### H1. Kandidat rilis (developer, tanpa akses produksi)

1. Perubahan sudah di-merge lewat PR ke `development`, dan run hosted `regression` (`--track all`) untuk commit itu SUCCESS.
2. Checkout bersih di commit tersebut: `git status` kosong, tidak ada berkas untracked.
3. `node scripts/verify-all.mjs`, yaitu mode penuh `--track all`. Hasil wajib: **15 PASS (H1–H4, A1–A11), 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE (P1)** (sejak MCFITUR-36-P0A; sebelumnya 14 PASS sejak MCFITUR-35A, dan 13 PASS untuk H1–H4 + A1–A9). Angka ini selalu diturunkan dari `MANDATORY_STEPS` di `scripts/source-policy.mjs`. P1 tidak pernah dihitung PASS sesudah G5, dan tidak ada langkah lain yang boleh NOT APPLICABLE. `--quick` atau satu track saja ditolak `release.mjs`.
4. `node scripts/release.mjs --id <n> --check` harus mencetak `"eligible": true`. Dengan `--check`, tidak ada berkas yang ditulis.
5. `node scripts/release.mjs --id <n>` membuat `worker-v2-MCFITUR-<n>.js`, menyalin byte per byte lalu memverifikasi ulang, dan mencetak catatan rilis berisi: ID, sha256, ukuran, commit sumber, digest fragmen dan manifest, run verifikasi, dan `rollbackTo`.
6. Salin catatan itu ke `docs/RELEASE_NOTES_MCFITUR<n>.md`, lalu commit snapshot dan catatan lewat PR yang di-review. Snapshot tidak pernah diubah atau ditimpa sesudahnya.

`release.mjs` menolak rilis dalam keadaan berikut (tidak ada yang ditulis):
- bukti verifikasi hilang, gagal, `--quick`, atau tidak mencakup `--track all`;
- bukti bukan objek JSON (misalnya `null`, array, atau angka), atau `steps`/`isolationErrors` hilang atau salah tipe;
- kebijakan di bukti (`sourceOfTruth.active`) berbeda dari kebijakan sekarang;
- catatan langkah tidak sesuai kebijakan: langkah wajib hilang atau tidak PASS, ID ganda atau tak dikenal, status tidak sah, P1 = PASS sesudah aktivasi (atau NOT APPLICABLE sebelum aktivasi), atau langkah lain ditandai NOT APPLICABLE;
- bukti dibuat di commit lain atau di tree kotor;
- `src/legacy/` berubah sesudah verifikasi;
- `dist/worker.js` atau catatan provenance-nya berbeda dari yang diverifikasi;
- ID tidak valid atau tidak lebih besar dari snapshot terakhir;
- target sudah ada.

### H2. Deploy manual ke Cloudflare (pemilik, **hanya dengan persetujuan deploy eksplisit**)

1. Catat versi aktif sekarang dulu, untuk rollback: *Workers & Pages → Worker → Deployments*, salin ID versi aktif.
2. Buka *Edit Code*, tempel seluruh isi `worker-v2-MCFITUR-<n>.js`, lalu *Deploy*. Tidak ada perubahan secret, binding KV, atau cron kecuali disetujui terpisah. **Rilis pertama yang memuat MCFITUR-36-P0A wajib menyelesaikan H4 lebih dulu.**
3. Buka situs dan lakukan hard refresh (Ctrl/Cmd + Shift + R).
4. Jalankan smoke test minimal F5. Catat tanggal, ID versi Cloudflare baru, dan hasilnya di catatan rilis.

### H3. Rollback

- **Cepat:** *Deployments → Rollback* ke ID versi yang dicatat di langkah H2.1.
- **Berbasis berkas:** tempel ulang snapshot `rollbackTo` dari catatan rilis (snapshot sebelumnya, tidak pernah diubah), lalu *Deploy* dan hard refresh.
- **Sesudah rollback:**
  - catat kejadiannya di catatan rilis;
  - jangan menghapus snapshot yang gagal;
  - perbaikan berikutnya dibuat sebagai rilis baru dengan ID yang lebih besar.

### H4. Prasyarat konfigurasi runtime MCFITUR-36-P0A (`MC_ALERT_EMAILS`) — wajib sebelum versi aplikasi P0A diaktifkan

Mulai MCFITUR-36-P0A, penerima tambahan email feedback website dan peringatan kesehatan dibaca dari secret `MC_ALERT_EMAILS`. Daftar ini dulu di-hardcode. Tanpa secret ini, aplikasi tetap berjalan, tetapi penerima tersebut **berhenti menerima** kedua email itu tanpa ada error yang terlihat. Rincian: `docs/MCFITUR-36-P0A-RUNTIME-CONFIG.md`.

Lima tahap berikut dibedakan:

1. **Konfigurasi secret (pemilik).** *Worker → Settings → Variables and Secrets → Add*, tipe **Secret**, nama `MC_ALERT_EMAILS`. Isinya daftar penerima yang **sudah disetujui**, yaitu sama dengan penerima tetap sebelumnya, dipisah koma. Developer tidak pernah melihat atau menyimpan nilainya.
2. **Pembuatan versi Worker.** Menurut dokumentasi Cloudflare, setiap perubahan setting atau secret **membuat versi Worker baru**. Jadi konfigurasi secret **bukan** langkah yang netral terhadap deploy.
3. **Aktivasi versi.** Di dashboard, versi berisi secret baru aktif setelah tombol *Deploy* ditekan. `wrangler secret put` langsung men-deploy. Versi ini masih berisi **kode lama**, yang tidak membaca `MC_ALERT_EMAILS`, jadi perilakunya tidak berubah. **Catat ID versinya.**
4. **Deploy aplikasi (H2).** Lakukan hanya setelah:
   - pemilik **mengonfirmasi tertulis** bahwa `MC_ALERT_EMAILS` terpasang dengan daftar penerima yang disetujui;
   - snapshot rilis disetujui;
   - bukti verifikasi H1 lengkap (15 PASS, termasuk A11);
   - CI hosted SUCCESS.

   Konfirmasi pemilik dicatat di catatan rilis, tanpa menulis alamatnya.
5. **Verifikasi pasca-deploy.** Kirim satu feedback uji dari akun relawan. Pastikan email "Feedback baru untuk Website MIS" diterima oleh Koordinator dan oleh setiap alamat di `MC_ALERT_EMAILS`. Catat hasilnya (diterima / tidak) tanpa menulis alamat.

**Rollback:**
- Rollback ke versi tahap 3 (kode lama + secret) aman.
- **Jangan menghapus** `MC_ALERT_EMAILS` saat rollback: kode lama tidak terpengaruh, kode baru membutuhkannya.
- Dokumentasi Cloudflare tidak menyatakan secara eksplisit apakah rollback memulihkan atau mempertahankan secret. Status ini **belum terverifikasi**. Sesudah rollback ke versi yang lebih lama dari tahap 3, periksa *Variables and Secrets*. Bila maju lagi ke kode P0A, ulangi tahap 1–3 bila secret tidak ada.
