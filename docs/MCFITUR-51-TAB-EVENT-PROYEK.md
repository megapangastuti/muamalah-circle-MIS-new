# MCFITUR-51 — Tab Event proyek (gabungan Mode event + Peserta) dan detail event

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-push, belum di-deploy. Sudah diuji di browser lokal dengan data tiruan.

- Halaman: menu **Proyek** › pilih proyek › tab **🎫 Event** (`#/proyek/<id>?tab=event`). Halaman pendaftaran publik: `/acara/<token>`.
- Branch: `feature/mcfitur-51-halaman-event-proyek`, dibuat di atas MCFITUR-50 (`52f0f3c`), sesuai pilihan pemilik, karena MCFITUR-47 sampai 51 sama-sama mengubah aset Fn. **PR MCFITUR-47, 48, 49, dan 50 harus di-merge lebih dulu.**
- Tahap 1 dari rencana 5 tahap (MCFITUR-51 sampai 55). Rencananya meniru halaman event pada video referensi aplikasi event/tiket. Tahap 2 sampai 5 masing-masing butuh persetujuan terpisah.

## Permintaan dan keputusan pemilik (12 Des 2026)

- Fitur dari video referensi dimasukkan ke **setiap proyek**. Fitur yang sudah ada dan mirip, seperti pendaftaran, diperbarui mengikuti referensi.
- Tidak dibuat: Talents, Follower, tiket berbayar, voucher, dan saldo/tarik saldo (Keuangan [MC-K01] ditunda). Fitur tingkat organisasi juga tidak dibuat.
- Tab **Mode event** dan halaman Event baru (pengganti tab **🎫 Peserta**) digabung menjadi **satu tab bernama "Event"**.
- Branch dibuat di atas MCFITUR-50 (pilihan "Rekomendasi").

## Temuan (sebelum perubahan)

- Proyek punya dua tab terpisah untuk satu event:
  - **Mode event** (`live`, `mcPjLive`): sesi, jadwal, online/offline, lokasi, dan siaran;
  - **🎫 Peserta** (`peserta`, `mcXPeserta`): pendaftaran publik, presensi, daftar peserta, dan ulasan.
- Pengaturan acara (`proj.acara`) hanya menyimpan judul, deskripsi, tempat, kuota, batas waktu, dan WA. Tidak ada kategori, tagline, pemateri, wilayah, banner, sampul, atau link peta.
- Halaman publik `/acara/<token>` hanya menampilkan judul, deskripsi, tanggal, dan tempat. Kolom tempat kosong bila tidak diisi manual, padahal lokasi sesi sudah ada di Mode event.

## Perubahan

**Server**

- `src/legacy/16-mc18-project-workpackage.js`:
  - `POST /api/projects/:id/acara` memanggil `mc51Cfg`, yang menyimpan kolom baru dengan aman:

    | Kolom | Aturan |
    |---|---|
    | `tagline` | maks. 120 karakter |
    | `kat` | daftar tetap 9 kategori, selain itu kosong |
    | `prov` | daftar tetap 38 provinsi, selain itu kosong |
    | `kota` | maks. 80 karakter |
    | `spk` (pemateri) | array atau dipisah koma, tanpa duplikat, maks. 10 nama × 120 karakter |
    | `banner`, `cover`, `maps` | lewat `mcXUrl`; link tidak valid → HTTP 400 dan nilai lama tetap |
  - Hak akses tidak berubah: tetap `can("peserta")` seperti sebelumnya.
  - Halaman publik `mcAcaraPage` kini menampilkan:
    - sampul 16:9 dan banner 4:5 (link Google Drive diubah otomatis menjadi gambar thumbnail, `mc51Img`);
    - kategori pada label, tagline, Pemateri, dan Wilayah;
    - Tempat dengan link **📍 Lihat peta**. Bila tempat kosong, diambil dari sesi pertama yang tidak batal (`mc51Where`), beserta link peta sesinya.
  - Semua teks di-escape. Event lama tanpa kolom baru tampil seperti sebelumnya.
- `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-51`.
- `src/legacy/34-mc6b-admin-page.js`: dua teks bantuan "tab Mode event" diganti "tab Event".

**Frontend (Fn, `src/legacy/11-asset-Fn-app-js.js`)**

- Blok baru `/* ===== MCFITUR-51 … */` (fungsi `mc51*`), ditaruh sebelum blok MCFITUR-50.
- Daftar tab proyek: `["live","Mode event"]` → `["event","🎫 Event"]`, dan `["peserta","🎫 Peserta"]` dihapus.
- Link lama tetap bekerja (`mc51Tab`):
  - `?tab=live` membuka tab Event, langsung di menu **Sesi & siaran**;
  - `?tab=peserta` membuka tab Event.
- Hak tab Event = hak `event` (Kelola sesi event), sama dengan tab Mode event lama.
- Isi tab Event (`mcXPeserta`):
  - **Kartu event:** banner, status **Draf/Dipublikasikan**, jumlah sesi, kategori, sakelar **Publikasikan**, judul, tagline, deskripsi, serta kotak TANGGAL, LOKASI, PESERTA, dan KEHADIRAN;
  - **Menu kotak**, masing-masing dengan ringkasan singkat:

    | Kelompok | Menu |
    |---|---|
    | Persiapan event | 📝 Detail event · 🎬 Sesi & siaran · ⚙️ Pengaturan pendaftaran |
    | Peserta & konten | 👥 Daftar peserta · 📣 Bagikan & QR · ⭐ Ulasan |
    | Hari H | ✅ Presensi & scanner |
  - **Detail event (baru):** formulir judul, tagline, kategori, pemateri (chip; Enter atau koma), deskripsi, tempat, link peta, provinsi/kota, banner, dan sampul. Ada pratinjau kartu dan daftar cek 5 hal (judul, kategori, tanggal dari sesi, banner, lokasi).
  - **Sesi & siaran:** halaman Mode event lama (`mcPjLive`), tanpa perubahan.
  - **Pengaturan pendaftaran:** sub-tab Pendaftaran lama. Judul, deskripsi, dan tempat dipindah ke Detail event, sehingga tersisa kuota, batas waktu, WA, dan pengaturan lain.
  - **Bagikan & QR (baru):** link pendaftaran, tombol bagikan WhatsApp, QR, dan QR besar.
  - Daftar peserta, Ulasan, dan Presensi memakai tampilan lama.
  - **Publikasikan:** membuka/menutup pendaftaran (`on`) lewat API yang sudah ada. Bila daftar cek belum lengkap, muncul konfirmasi lebih dulu.
- Pindah antarmenu memakai data yang sudah dimuat, tanpa permintaan baru ke server.
- Teks terkait diganti: "Kelola Mode event" → "Kelola sesi event", dan "tab Mode event" → "tab Event".
- Popup "Yang baru" `v:"51"`.
- Digest Fn terdekode: `06e76e183179889e5cd4a41381de13815a5522a64761a0a999a9c109d10a5f03`, 1.303.617 byte (**perlu review AE-ASSET-Fn**).

## Pengujian

- `alat-uji/mcfitur51/test-tab-event.mjs`: **5/5 PASS** (39 pemeriksaan). Mencakup:
  - simpan dan bersihkan kolom baru;
  - kategori/provinsi tak dikenal disimpan kosong;
  - link banner tidak valid → 400;
  - anggota biasa ditolak (403), bukan anggota ditolak;
  - halaman publik menampilkan detail dengan teks ter-escape, dan lokasi diambil dari sesi;
  - event lama tetap tampil sama dan pendaftaran publik tetap jalan;
  - 0 permintaan Google/Zoom;
  - cek statis frontend: daftar tab, link lama, router, tanpa timer/polling/`addEventListener`, popup v51, dan label versi.
- Regresi:
  - MCFITUR-43, 44, 45, 46, 47 (2 suite), 48, 49, dan 50: semua PASS;
  - unit 4/4.
- `node scripts/verify-all.mjs` (macOS, TMPDIR di-resolve):
  - 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / P1 NOT APPLICABLE, sama dengan baseline macOS;
  - A4: `AE-ASSET-Fn` butuh review manusia; `AE-CLIENT-PATCHES` dan `AE-POLLING-LIFECYCLE` (92 listener, tidak bertambah) sama dengan baseline;
  - CI Linux tetap acuan utama.
- Smoke local-dev: Phase 1 83 PASS / 0 FAIL / 2 NOT VERIFIED; Phase 2 60 PASS / 0 FAIL / 1 NOT VERIFIED (sama dengan baseline).
- Uji browser lokal sebagai Ketua proyek:
  - tab Event dan 7 menu berfungsi;
  - simpan Detail event (termasuk 2 pemateri) berhasil;
  - Publikasikan menampilkan konfirmasi lalu membuka pendaftaran;
  - halaman publik menampilkan kategori, tagline, pemateri, tempat dengan link peta, dan wilayah.
  - Uji browser pertama menemukan bug (`S0 is not defined`) karena perubahan menempel di fungsi yang salah. Bug sudah diperbaiki dan diuji ulang.
- Artifact: `dist/worker.js` sha256 `45b9fdbd3730a2714345b6773726946a5f53be6ce9200cccc7e127267f97a0c6`, 1.453.442 byte.
- Belum diuji: tampilan HP, peran Koordinator dan Anggota di browser, serta gambar banner asli. CSP lokal memblokir gambar luar; di produksi tidak ada CSP gambar.

## Dampak sumber daya

- Tidak ada API baru, kunci KV baru, polling, timer, atau listener baru.
- Membuka tab Event = 1 permintaan `GET projects/:id/acara`, sama dengan tab Peserta lama. Pindah menu tidak menambah permintaan.
- Simpan Detail event dan Publikasikan masing-masing 1 `POST` ke endpoint lama, dengan 1 tulisan KV ke `proj:<id>` seperti sebelumnya.
- Halaman publik: tidak ada pembacaan tambahan, karena data sesi sudah ada di objek proyek.
- Tidak ada permintaan Notion, Google, atau Zoom baru.

## Risiko dan keterbatasan

- Banner/sampul dari Google Drive harus dibagikan "Siapa saja yang memiliki link"; kalau tidak, gambar tidak tampil.
- Status **Draf** sama dengan "pendaftaran ditutup". Halaman publik yang sudah punya token tetap bisa dibuka dan menampilkan "Pendaftaran ditutup".
- Kategori dan provinsi memakai daftar tetap; menambah pilihan butuh perubahan kode.
- Butuh review manusia untuk digest Fn (AE-ASSET-Fn). Claude tidak boleh menyetujuinya sendiri.

## Rollback

- Sebelum merge: buang perubahan branch ini; artifact kembali ke MCFITUR-50.
- Setelah deploy: Cloudflare **Deployments → Rollback** ke versi sebelumnya. Data baru (`tagline`, `kat`, `spk`, dll.) di `proj.acara` tidak mengganggu versi lama, karena versi lama hanya mengabaikannya.

## Konten Notion (disiapkan, **belum** dimasukkan)

- **Peta Fitur** (`42a66c0568f881b5aa57f7c38fbfcb10`), baris baru di 🆕 Riwayat Perubahan:
  > 12 Des 2026 · MCFITUR-51 · Tab **Event** di setiap proyek: gabungan Mode event + Peserta, kartu event, Detail event (kategori, tagline, pemateri, wilayah, banner, sampul), Publikasikan, Bagikan & QR; halaman pendaftaran publik menampilkan detail baru.
- **Permintaan Fitur** (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`):

  | Properti | Isi |
  |---|---|
  | Judul Fitur | Tab Event proyek (gabungan Mode event + Peserta) |
  | Jenis | Fitur baru / perbaikan |
  | Menu Terkait | Program & Kajian |
  | Untuk Siapa | Ketua/pengelola proyek, peserta umum |
  | ID Fitur | [MC-K03] proyek, tab Event |
  | Versi Rilis | MCFITUR-51 |
  | Status | Siap Dites |
