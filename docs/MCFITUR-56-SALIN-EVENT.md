# MCFITUR-56 — Salin dari event lain

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-push, belum di-deploy. Sudah diuji di browser lokal dengan data tiruan.

> **Pembaruan REC-02B (16 Des 2026), keputusan owner K2 — "salin konfigurasi, bukan data pribadi":** penyalinan
> **whitelist tidak lagi didukung**. Opsi Whitelist dihapus dari popup; server menolak permintaan `copy` yang memuat
> `wl` (400) sebelum proyek sumber dibaca dan sebelum ada tulisan. Whitelist yang sudah ada di proyek tujuan tetap
> dipertahankan, dan pengelolaan whitelist mandiri di tab Event (MCFITUR-52) tetap tersedia. Fitur ini diintegrasikan
> lewat REC-02B; AE-ASSET-Fn dan call site disetujui owner 16 Des 2026 (Fn `b13ac06b…`). Rincian:
> `docs/REC-02B-PR65-INTEGRATION.md` §13. Catatan di bawah tentang whitelist sebagai bagian opsional adalah rancangan
> awal 12 Des 2026.

- Lokasi: menu **Proyek** › pilih proyek › tab **🎫 Event** › kartu **📋 Kegiatan berikutnya?** › tombol **📋 Salin dari event lain** (`#/proyek/<id>?tab=event`).
- Branch: `feature/mcfitur-56-salin-event`, dibuat di atas `fix/mcfitur-52-halaman-event` (`32c1a31`), karena sama-sama mengubah aset Fn. **PR MCFITUR-52 harus di-merge lebih dulu.**
- Nomor 56 dipilih pemilik; MCFITUR-53 sampai 55 tetap disiapkan untuk tahap 3–5 rencana halaman event.

## Permintaan dan keputusan pemilik (12 Des 2026)

- Pertanyaan pemilik: "satu proyek hanya bisa satu event; bagaimana memposting kegiatan berikutnya?"
- Temuan: satu proyek = satu event (`proj.acara`, satu token, satu `pjreg:<id>`). Kegiatan berikutnya dibuat sebagai proyek baru; rangkaian yang sama cukup ditambah sesi.
- Pemilik menyetujui rancangan "Salin dari event lain" ("Setuju, kerjakan"), nomor MCFITUR-56, dan branch di atas MCFITUR-52.
- Penyalinan dilakukan **di proyek tujuan yang sudah ada**. Tombol tidak membuat proyek baru, supaya aturan pembuatan proyek (Koordinator atau proposal ACC) tetap berlaku.

## Perubahan

**Server** — `src/legacy/16-mc18-project-workpackage.js`

- `POST /api/projects/:id/acara` menerima `copyFrom` (ID proyek sumber) dan `copy` (daftar bagian). Bila ada `copyFrom`, isi permintaan diganti seluruhnya oleh `mc56Copy`, lalu disimpan lewat validasi yang sudah ada (`mc51Cfg`, `mc52Cfg`). Tidak ada jalur simpan baru.
- Bagian (`MC56_PARTS`):

  | Bagian | Kolom | Bawaan |
  |---|---|---|
  | `detail` | title, tagline, kat, spk, desc, place, maps, prov, kota, banner, cover | ✅ |
  | `daftar` | quota, waitlist, checkin, walkin, askGender, askCity, feedback, showDocs, wa | ✅ |
  | `tiket` | tix (tanpa ID lama → ID baru), order | ✅ |
  | `pre` | pre (prasyarat; keanggotaan diperiksa ulang oleh `mc52Cfg`) | ☐ |
  | ~~`wl`~~ | ~~wl (whitelist, data pribadi)~~ — **dihapus (REC-02B K2, 16 Des 2026)**: permintaan `wl` ditolak 400 | — |

- Tidak pernah disalin: peserta (`pjreg`), presensi, ulasan (`pjulas`), sertifikat, sesi (`live`), token/link pendaftaran, batas waktu (`close`). Hasil salinan selalu `on: false` (Draf). Proyek tanpa token mendapat link baru seperti biasa; proyek yang sudah punya link tetap memakai link-nya.
- Pengaman:
  - hak tujuan tetap `can("peserta")` seperti sebelumnya;
  - hak sumber: pemimpin proyek sumber / Koordinator (`Nt`), atau **anggota** proyek sumber dengan akses Kelola peserta. `accessAll` tidak berlaku untuk bukan anggota;
  - tujuan yang sudah punya peserta (termasuk yang Batal) ditolak (400);
  - sumber = tujuan, ID tidak valid, proyek tidak ada/terhapus, sumber tanpa event, atau tanpa bagian dipilih → 400.
- `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-56`.

**Frontend (Fn, `src/legacy/11-asset-Fn-app-js.js`)**

- Blok baru `/* ===== MCFITUR-56 … */` (`MC56_OPT`, `mc56Btn`, `mc56Open`) sebelum blok MCFITUR-52.
- Di beranda tab Event, kartu **📋 Kegiatan berikutnya?** tampil hanya untuk pengelola (`can`) pada proyek yang belum punya peserta.
- Popup: pilih proyek sumber (daftar proyek dari `mc52Projects`, cache 5 menit), centang bagian, peringatan "akan ditimpa" bila event sudah berisi, tombol **📋 Salin**.
- Popup "Yang baru" `v:"56"`.
- Digest Fn terdekode: `1bd46607cb77b9ed62d6f9c364b9d58fa28491088af21d91fb70e6bfcb6fe1b1`, 1.328.804 byte (**perlu review AE-ASSET-Fn**).

## Pengujian

- `alat-uji/mcfitur56/test-salin-event.mjs`: **5/5 PASS** (62 pemeriksaan):
  - salin bawaan: semua kolom detail/pendaftaran/tiket tersalin, ID tiket baru, prasyarat & whitelist tidak ikut, Draf, tanpa batas waktu, link baru, peserta/ulasan/sesi tidak ikut, proyek sumber tidak berubah, 0 permintaan Google/Zoom, halaman publik salinan "Pendaftaran ditutup";
  - bagian pilihan (pre, wl) dan salinan berikutnya tidak menghapus bagian lain;
  - penolakan: sumber = tujuan, ID tidak valid, proyek tidak ada, sumber tanpa event, sumber bukan kelolaan (403), tanpa bagian, anggota biasa (403), tujuan berpeserta (400); event lama berisi tanpa peserta ditimpa, kembali ke Draf, link tetap;
  - aturan akses anggota: butuh Kelola peserta di kedua proyek; `accessAll` tidak berlaku untuk bukan anggota;
  - cek statis frontend: kartu & tombol, satu panggilan simpan, bawaan centang, tanpa timer/polling/`addEventListener`, popup v56, label versi.
- Regresi: MCFITUR-43, 44, 45, 46, 47 (2 suite), 48, 49, 50, 52 PASS; unit 4/4.
  - MCFITUR-51: 4/5. Pemeriksaan "Google Drive banner converted to a thumbnail image" (`public-page-shows-detail`) **sudah gagal sebelum perubahan ini** (dibuktikan dengan build `32c1a31`, yang juga gagal pada label versi `MCFITUR-52b`); asalnya dari perubahan halaman publik MCFITUR-52b. Tidak diubah di sini.
- `node scripts/verify-all.mjs` (macOS, TMPDIR di-resolve): 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / P1 NOT APPLICABLE, sama dengan baseline macOS. A4: `AE-ASSET-Fn` butuh review manusia; `AE-POLLING-LIFECYCLE` 92 listener (tidak bertambah). CI Linux tetap acuan utama.
- Smoke local-dev (TMPDIR di-resolve): Phase 1 83 PASS / 0 FAIL / 2 NOT VERIFIED; Phase 2 60 PASS / 0 FAIL / 1 NOT VERIFIED (sama dengan baseline). Tanpa resolve TMPDIR, R7/R8 (tes alat reset) gagal karena symlink folder sementara macOS — tidak terkait perubahan ini.
- Uji browser lokal sebagai Koordinator: kartu tampil di proyek tanpa peserta dan **tidak** tampil di proyek berpeserta; popup, bawaan centang, dan peringatan timpa sesuai; salin event (judul, tagline, kategori, deskripsi, lokasi, kota, 2 jenis tiket) berhasil, status Draf, sesi tidak ikut; proyek sumber tetap dipublikasikan dengan peserta utuh; tanpa error konsol.
- Artifact: `dist/worker.js` sha256 `9e25b65264ec07ef6ac20ce924f7e31a45cfdaa8b1e26f37ef3cfeae55b2b9e2`, 1.480.049 byte.
- Belum diuji: tampilan HP, peran Ketua/Anggota di browser (dicakup tes offline), gambar banner asli (CSP lokal memblokir gambar luar).

## Dampak sumber daya

- Tidak ada API baru, kunci KV baru, polling, timer, atau listener baru.
- Satu kali salin = 1 `POST` ke endpoint lama: 1 baca `pjreg:<tujuan>` (sudah ada), **+1 baca `proj:<sumber>`**, +maks. 3 baca bila prasyarat ikut disalin, 1 tulis `proj:<tujuan>`, dan 1 tulis `acara:<token>` hanya bila tujuan belum punya link (sama seperti simpan pertama).
- Daftar proyek di popup memakai cache `mc52Projects` (maks. 1 `GET projects` per 5 menit).
- Tidak ada permintaan Notion, Google, atau Zoom.

## Risiko dan keterbatasan

- Daftar proyek sumber menampilkan semua proyek yang terlihat oleh pengguna, termasuk yang belum punya event; memilih proyek tanpa event menghasilkan pesan "Proyek sumber belum punya event". (Daftar proyek tidak membawa data event, sehingga penanda `ev` di `mc52Projects` selalu kosong — temuan lama MCFITUR-52, tidak diubah.)
- Menyalin prasyarat ditolak bila penyalin bukan anggota proyek prasyarat (aturan MCFITUR-52).
- Banner/sampul tetap memakai link yang sama dengan event sumber.
- Butuh review manusia untuk digest Fn (AE-ASSET-Fn). Claude tidak boleh menyetujuinya sendiri.

## Rollback

- Sebelum merge: buang branch ini; artifact kembali ke MCFITUR-52b.
- Setelah deploy: Cloudflare **Deployments → Rollback** ke versi sebelumnya. Data hasil salinan tersimpan dalam format `proj.acara` yang sama, jadi versi lama tetap bisa membacanya; versi lama mengabaikan `copyFrom`.

## Konten Notion (disiapkan, **belum** dimasukkan)

- **Peta Fitur** (`42a66c0568f881b5aa57f7c38fbfcb10`), baris baru di 🆕 Riwayat Perubahan:
  > 12 Des 2026 · MCFITUR-56 · Tab **Event** proyek: tombol **📋 Salin dari event lain** untuk menyiapkan kegiatan berikutnya dari event proyek lain (detail, pengaturan pendaftaran, tiket; prasyarat opsional). Whitelist, peserta, presensi, sesi, dan link tidak ikut; whitelist proyek tujuan tetap utuh; hasil selalu Draf.
- **Permintaan Fitur** (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`):

  | Properti | Isi |
  |---|---|
  | Judul Fitur | Salin dari event lain (kegiatan berikutnya) |
  | Ringkasan | Menyalin detail, pengaturan pendaftaran, dan tiket event proyek lain ke proyek baru; hasil Draf, tanpa peserta/sesi/link |
  | Jenis | Fitur baru |
  | Prioritas | (diisi pemilik) |
  | Menu Terkait | Program & Kajian |
  | Untuk Siapa | Ketua/pengelola proyek |
  | ID Fitur | [MC-K03] proyek, tab Event |
  | Versi Rilis | MCFITUR-56 |
  | Status | Siap Dites |
  | Catatan Teknis | `POST /api/projects/:id/acara` + `copyFrom`/`copy` (`mc56Copy`, baca sumber strict); +1 baca KV per salin; tanpa API/KV key baru; whitelist tidak disalin (REC-02B K2); Fn `b13ac06b…` disetujui owner 16 Des 2026 |
