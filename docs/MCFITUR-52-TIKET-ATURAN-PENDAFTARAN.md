# MCFITUR-52 — Tiket & aturan pendaftaran event proyek

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-push, belum di-deploy. Sudah diuji di browser lokal dengan data tiruan.

- Halaman: menu **Proyek** › tab **🎫 Event** › menu **🎟️ Tiket & aturan**. Halaman pendaftaran publik: `/acara/<token>`.
- Branch: `feature/mcfitur-52-tiket-aturan-pendaftaran`, dibuat di atas MCFITUR-51 (`34b5d4d`, PR #61). **PR #59, #60, dan #61 harus di-merge lebih dulu.**
- Tahap 2 dari rencana 5 tahap. Pemilik menyetujuinya dengan "lanjutkan" (12 Des 2026).

## Ruang lingkup (sesuai rencana yang disetujui)

- Beberapa **jenis tiket gratis**, masing-masing dengan kuota, status dibuka/ditutup, dan urutannya sendiri.
- **Pengaturan order:** hanya untuk diri sendiri, maksimal tiket per pendaftaran, maksimal pendaftaran per orang.
- **Whitelist:** hanya email atau nomor WA undangan yang boleh mendaftar.
- **Prasyarat:** hanya yang pernah hadir di event lain yang boleh mendaftar.
- Tidak termasuk: tiket berbayar, voucher, dan saldo. Keuangan [MC-K01] tetap ditunda.

## Perubahan

**Server — `src/legacy/16-mc18-project-workpackage.js`**

- `POST /api/projects/:id/acara` memanggil `mc52Cfg`. Hak akses tetap `can("peserta")`.

  | Kolom | Aturan |
  |---|---|
  | `tix` | maks. 10; nama wajib (maks. 60) dan tidak boleh sama; keterangan maks. 200; kuota 0–100.000 (0 = bebas); `open`; id dipertahankan saat diurutkan ulang. Tiket yang sudah dipakai peserta tidak bisa dihapus (400) dan cukup ditutup. |
  | `order` | `self` (default ya), `max` 1–10, `perAcc` 1–10 |
  | `wl` | `on` dan `list`. Email di-lower-case, nomor WA dinormalkan ke `08…`, duplikat dan isian rusak dibuang, maks. 2.000. Tidak bisa diaktifkan dengan daftar kosong. |
  | `pre` | maks. 3 proyek. Proyek harus ada, dan pengisi harus anggota proyek itu atau Koordinator; kalau tidak, 403. Judul event disimpan sebagai `{id, name}`. Proyek prasyarat yang sudah tersimpan tidak dicek ulang. |
- Pendaftaran publik (`mcAcaraApi`, `mode: "daftar"`):
  1. whitelist: bukan undangan → 403;
  2. batas per orang (cocok dari email atau WA):
     - batas 1: tetap seperti dulu, mengembalikan kode lama (`dup`);
     - batas lebih dari 1: 400 dengan pesan jelas;
  3. tiket wajib dipilih bila ada lebih dari satu tiket yang dibuka. Tiket tertutup atau tak dikenal → 400;
  4. jumlah tiket dibatasi `order.max`, dan selalu 1 bila `self`;
  5. prasyarat: dicek dari `pjreg:<proyek prasyarat>` (sudah punya catatan hadir) → kalau belum, 403;
  6. kuota: total kursi (jumlah `qty`) dibanding kuota total, dan kursi per tiket dibanding kuota tiket. Kalau penuh: daftar tunggu bila aktif, atau 400.
  - Pendaftaran menyimpan `tix` dan `qty` (hanya bila lebih dari 1).
  - Email konfirmasi memuat baris **Tiket**.
- `mcXPromote`: daftar tunggu naik bila muat di kuota total dan kuota tiketnya, berurutan sesuai waktu daftar.
- `mcXStats`: tambahan `kursi` (total kursi terisi) dan `tix` (terisi dan daftar tunggu per tiket).
- Tambah peserta manual: bisa memilih `tix` dan `qty` (1–10).
- Halaman publik (`mc52Form`):
  - pilihan tiket (radio, sesuai urutan) dengan sisa kursi;
  - pilihan jumlah tiket;
  - catatan whitelist dan prasyarat;
  - tiket peserta menampilkan "🎟️ Nama tiket × jumlah";
  - sisa kuota dihitung dari kursi.
- Event tanpa pengaturan baru berperilaku persis seperti sebelumnya (dicek oleh tes `legacy-single-ticket-unchanged` dan suite MCFITUR-31).

**Frontend (Fn)**

- Blok baru `/* ===== MCFITUR-52 … */` (fungsi `mc52*`), ditaruh sebelum blok MCFITUR-51.
- Menu Event mendapat kotak **🎟️ Tiket & aturan** setelah Pengaturan pendaftaran, dengan ringkasan, misalnya "2 jenis tiket · whitelist".
- Panel `mc52Tix` berisi 4 kartu:
  - **Jenis tiket:** tambah, ubah, buka/tutup, naik/turun, hapus, beserta jumlah kursi terisi;
  - **Pengaturan order;**
  - **Whitelist** (textarea);
  - **Prasyarat event:** centang proyek. Daftar proyek diambil sekali dan disimpan sementara 5 menit (`$.cache`, kunci `mc52pj`).
- Daftar peserta menampilkan label tiket. CSV mendapat kolom **Tiket** dan **Jumlah**. Tambah manual mendapat pilihan tiket dan jumlah.
- Kartu event: kotak PESERTA menghitung kursi (`st.kursi`).
- Popup "Yang baru" `v:"52"`. Label versi `MCFITUR-52` (`src/legacy/33-mc6-control-center.js`).
- Digest Fn terdekode: `1155e84cc23c2048cb60761762871a892865bfa493617a3e9314e3ce9b7bfe3c`, 1.312.403 byte (**perlu review AE-ASSET-Fn**).

## Pengujian

- `alat-uji/mcfitur52/test-tiket-aturan.mjs`: **7/7 PASS** (57 pemeriksaan). Mencakup:
  - simpan dan normalisasi aturan, serta 6 penolakan input salah;
  - anggota biasa ditolak;
  - kuota per tiket, daftar tunggu, dan naik otomatis;
  - tiket yang sedang dipakai tidak bisa dihapus;
  - jumlah tiket dan batas per orang (cocok lewat WA +62);
  - kuota dihitung dari kursi;
  - event lama tetap sama;
  - whitelist dan prasyarat (403);
  - tambah manual dengan tiket;
  - cek statis frontend.
  - 0 permintaan Google/Zoom.
- `alat-uji/mcfitur51/test-tab-event.mjs`: 5/5 PASS. Ekspektasi daftar menu diperbarui karena kotak baru "tiket" memang disengaja.
- Regresi MCFITUR-43..50 PASS; unit 4/4.
- MCFITUR-31: `test.mjs`, t3, t4, t5, dan dist PASS. t2b/t2c masing-masing gagal 2 pada pin hash build varian historis. Pin itu selalu gagal untuk build sumber terbaru apa pun, termasuk MCFITUR-51; skenario fungsionalnya lolos.
- `node scripts/verify-all.mjs` (macOS, TMPDIR di-resolve):
  - 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / P1 NOT APPLICABLE, sama dengan baseline macOS;
  - A4: `AE-ASSET-Fn` butuh review; `AE-CLIENT-PATCHES` dan `AE-POLLING-LIFECYCLE` (92 listener) sama dengan baseline.
- Smoke local-dev: Phase 1 83/0/2, Phase 2 60/0/1 (sama dengan baseline).
- Uji browser lokal sebagai Ketua:
  - membuat 2 tiket lewat tombol, menukar urutan, mengatur order, lalu menyimpan;
  - halaman publik menampilkan tiket berurutan, sisa kursi, dan pilihan jumlah;
  - mendaftar "Ikhwan × 2" berhasil, dan tiket peserta menampilkan "🎟️ Ikhwan × 2";
  - daftar peserta menampilkan label tiket;
  - kartu event menghitung 2 kursi.
- Tes menemukan dan memperbaiki satu bug sebelum laporan ini: `r.isK` ternyata fungsi, sehingga cek keanggotaan proyek prasyarat sempat terlewati. Sekarang `r.isK(t)`.
- Artifact: `dist/worker.js` sha256 `8e66fc7e4f0de97c00b652e6632a2dc0f5a5062c4656b4c1f9cc4726133a5dd4`, 1.465.047 byte.
- Belum diuji: tampilan HP, peran Koordinator di browser, dan email konfirmasi nyata (di tes, email ditiru).

## Dampak sumber daya

- Tidak ada API baru, kunci KV baru, polling, timer, atau listener baru.
- Simpan aturan: 1 `POST` ke endpoint lama. Memilih prasyarat baru menambah 1 baca `proj:<id>` per proyek (maks. 3) saat menyimpan.
- Pendaftaran publik dengan prasyarat: +1 baca KV `pjreg:<id>` per prasyarat (maks. 3) per percobaan daftar. Tanpa prasyarat, tidak ada tambahan.
- Panel Tiket & aturan: 1 `GET projects` per 5 menit (cache di browser).

## Risiko dan keterbatasan

- **Kuota per tiket memakai KV:** dua pendaftar di detik yang sama bisa melewati kuota 1 kursi. Risiko ini sama dengan kuota total sebelumnya.
- **Mencocokkan orang:** pengenalannya dari email atau nomor WA, jadi orang yang memakai email dan WA berbeda bisa lolos batas per orang, whitelist, atau prasyarat.
- **Data prasyarat:** cek prasyarat memakai catatan hadir proyek lain. Pesan penolakan hanya memberi tahu syaratnya kepada pendaftar sendiri, tanpa membuka data orang lain.
- **Tiket yang terpakai** tidak bisa dihapus, hanya ditutup.
- **Review manusia** dibutuhkan untuk digest Fn (AE-ASSET-Fn).

## Rollback

- Sebelum merge: buang branch ini; aplikasi kembali ke MCFITUR-51.
- Setelah deploy: Cloudflare **Deployments → Rollback**. Kolom baru (`tix`, `order`, `wl`, `pre`, `reg.tix`, `reg.qty`) diabaikan oleh versi lama. Pada versi lama, kuota kembali dihitung per pendaftaran, bukan per kursi.

## Konten Notion (disiapkan, **belum** dimasukkan)

- **Peta Fitur** (`42a66c0568f881b5aa57f7c38fbfcb10`), baris baru di 🆕 Riwayat Perubahan:
  > 12 Des 2026 · MCFITUR-52 · Tab Event › **Tiket & aturan**: beberapa jenis tiket gratis dengan kuota dan urutan, pengaturan order (diri sendiri, tiket per pendaftaran, batas per orang), whitelist undangan, dan prasyarat pernah hadir di event lain.
- **Permintaan Fitur** (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`):

  | Properti | Isi |
  |---|---|
  | Judul Fitur | Tiket & aturan pendaftaran event proyek |
  | Jenis | Fitur baru |
  | Menu Terkait | Program & Kajian |
  | Untuk Siapa | Ketua/pengelola proyek, peserta umum |
  | ID Fitur | [MC-K03] proyek, tab Event |
  | Versi Rilis | MCFITUR-52 |
  | Status | Siap Dites |

## Tambahan (12 Des 2026): event proyek di Agenda terdekat landing page

Permintaan pemilik: event proyek yang tayang di landing page menampilkan banner dan tombol **Daftar** ke halaman pendaftaran.

- Cara tayang tidak berubah: tetap lewat sakelar **Tampilkan di halaman depan** (`c.pub`) di menu 🎬 Sesi & siaran. Tombol **Publikasikan** tetap hanya membuka pendaftaran; menggabungkan keduanya butuh keputusan pemilik.
- **Server:**
  - `mc52Landing(p)` (`16-mc18-project-workpackage.js`) menghasilkan:
    - `daftar = "/acara/<token>"`, hanya bila pendaftaran dibuka dan batas waktunya belum lewat;
    - `banner` (thumbnail Drive);
    - `pemateri` dari Detail event.
  - Builder agenda landing (`26-legacy-Ss.js`) menambah `daftar` dan `banner` ke setiap sesi proyek. Pemateri sesi tetap diutamakan; link sesi (`pubUrl`) tidak berubah.
  - `POST /api/projects/:id/acara` mengosongkan cache landing (`landing_cache_v3`, lewat `qr()`) bila proyeknya tayang di halaman depan, sama seperti saat sesi diubah.
- **Frontend (Fn):**
  - kartu "Agenda berikutnya" menampilkan banner (4:5) dan tombol **📝 Daftar sekarang**. Tombol lama "Ikuti / Daftar" atau "Tonton" tetap ada bila sesi punya link;
  - daftar jadwal terdekat mendapat link **📝 Daftar**;
  - tombol Daftar disembunyikan saat sesi Live;
  - popup "Yang baru" v52 mendapat satu poin baru.
- **Tes:**
  - `alat-uji/mcfitur52/test-tiket-aturan.mjs` kini **10/10 PASS**, dengan tambahan: cache landing dikosongkan untuk proyek yang tayang dan tidak disentuh untuk proyek internal; `mc52Landing` (terbuka/ditutup/lewat batas/tanpa event); cek statis kartu landing.
  - Regresi 43..51 PASS, unit 4/4.
  - verify-all macOS 9/6/1, sama dengan baseline (listener 92).
  - Smoke 83/0/2 dan 60/0/1.
  - Uji browser lokal sebagai tamu: Agenda terdekat menampilkan event proyek, pemateri dari Detail event, tombol **📝 Daftar sekarang**, dan link **📝 Daftar** ke `/acara/<token>`.
  - Gambar banner diblokir CSP lokal; di produksi tidak ada CSP gambar.
- **Artifact dan digest:**
  - Artifact `dist/worker.js` sha256 `6591d8881425e511d9742aa04a92eb6637ea6cd6b6c7009b7269ec3a41e1d090`, 1.465.880 byte.
  - Digest Fn terdekode `5caa5eeda60003fca1a67cf27d81d8162ef75964675ffe8edcb374f7261e9983`, 1.313.288 byte (perlu review AE-ASSET-Fn). Digest ini menggantikan digest di bagian atas.
- **Dampak sumber daya:** tidak ada baca KV tambahan saat membangun landing, karena data acara sudah ada di objek proyek. Ada +1 hapus KV (`landing_cache_v3`) per simpan pengaturan event, khusus proyek yang tayang.
- **Keterbatasan:** tombol Daftar tetap tampil walaupun kuota penuh. Halaman pendaftaran lalu menampilkan "kuota penuh" atau daftar tunggu. Mengecek kuota di landing berarti membaca data peserta setiap kali landing dibangun.
