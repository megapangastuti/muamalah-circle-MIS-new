# MCFITUR-45 — Struktur Komunitas per proyek [MC-U04], Lihat sebagai [MC-A08], tim di landing page

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-deploy.

- Halaman:
  - `#/struktur` (MC-U04), untuk Koordinator, Pembina, PIC dan Staff (menu tidak tampil untuk Volunteer, seperti sebelumnya);
  - `#/lihat-sebagai` (MC-A08), khusus Koordinator;
  - landing page publik `/`, bagian Tim.
- Data:
  - **Akses Website (Login)** (`Pe`), tanpa perubahan skema;
  - daftar proyek dari menu **Proyek** (KV `projidx`/`proj:*`), hanya dibaca.
- Branch: `feature/mcfitur-45-struktur-per-proyek`, dibuat di atas `feature/mcfitur-44-feedback-ui-table` (`5364d4c`) karena keduanya mengubah aset Fn yang terkompresi. **PR #53 (MCFITUR-44) harus digabung lebih dulu.**

## Permintaan dan keputusan pemilik (11 Des 2026)

Permintaan: Struktur Komunitas lebih bagus dan tidak kaku. Bagian pengurus sudah rapi, tetapi volunteer harus dibagi per proyek (MC Talk, Ramadhan Series, dan seterusnya), lalu per divisi di dalam proyek. Halaman Lihat sebagai diurutkan seperti struktur, dari atas ke bawah, juga dengan volunteer per proyek. Di landing page, volunteer cukup tampil dengan nama, foto, dan label "Volunteer", tanpa peran acara seperti "Host acara".

Keputusan pemilik:
1. **Sumber pengelompokan:** anggota proyek di menu Proyek. Kolom Divisi di Notion hanya punya pilihan `Muamalah Circle Ramadhan Series › …`, tidak ada pilihan untuk MC Talk.
2. **Dasar branch:** dibuat di atas MCFITUR-44.
3. **Gaya:** bagan pohon.

## Perubahan

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (via `scripts/asset-fn.mjs`)

Fungsi bantu baru:
- `mc45Css()`: style dipasang sekali dengan id `#mc45css`.
- `mc45Projects()` / `mc45ProjectsAll()`: mengambil `GET /api/projects` dan menyimpan hasilnya **5 menit** di `$.cache`, terpisah per identitas *lihat sebagai*.
- `mc45Split()`, `mc45Near()`, `mc45Group()`, `mc45Lv()`, `mc45Filter()`.

**Struktur Komunitas — `gl()`**
- Bagan pohon:
  - Pembina, lalu batang garis ke Koordinator;
  - garis cabang ke kartu setiap divisi, dalam urutan divisi yang sama seperti sebelumnya (`mc23/divs` atau daftar bawaan).
- Dalam setiap divisi: PIC → Staff → lainnya, lalu urut nama.
- Bagian baru **🤝 Volunteer per proyek**, satu kartu per proyek:
  - proyek berjalan tampil lebih dulu, proyek selesai sesudahnya;
  - status proyek dan jumlah volunteer tampil di kartu.
- Di dalam kartu proyek, volunteer dikelompokkan per sub-divisi:
  - sub-divisi diambil dari teks setelah `›` pada kolom Divisi bila awalannya cocok dengan nama proyek, selain itu masuk kelompok "Volunteer";
  - volunteer yang ikut dua proyek tampil di keduanya;
  - volunteer yang tidak tercatat sebagai anggota proyek, tetapi Divisi-nya berawalan nama proyek, tetap masuk proyek itu.
- Volunteer tanpa proyek masuk kartu "Belum tergabung di proyek" (Koordinator/Pembina) atau "Volunteer lainnya" (PIC/Staff). Label ini berbeda karena PIC/Staff hanya menerima proyek yang mereka ikuti.
- Jika daftar proyek gagal dimuat, halaman tetap tampil dan pengelompokan memakai awalan kolom Divisi.
- Yang tetap ada:
  - pencarian (kini juga menyembunyikan sub-kelompok yang kosong);
  - klik nama untuk melihat profil;
  - Tambah anggota, Atur divisi, Tabel/ekspor/impor (Koordinator), Jobdesk divisi;
  - daftar anggota nonaktif, `?me=1`, tombol Panduan dan Sematkan.
- Kartu divisi dan proyek tetap berupa `.card` dengan judul `h3`, sehingga kode ID board (`U04.*`) tetap muncul.

**Lihat sebagai — `No()`**
- Urutan kelompok:
  - **Pembina → Koordinator → divisi pengurus** (urutan divisi resmi, lalu divisi lain berdasarkan abjad);
  - **proyek**, masing-masing dengan sub-divisi;
  - volunteer tanpa proyek;
  - "Lainnya".
  - Sebelumnya Pembina berada paling akhir dan judul seperti "Muamalah Circle Ramadhan Series › Host Event" menjadi kartu sendiri-sendiri.
- Dalam kelompok: PIC → Staff → lainnya, lalu nama.
- Data proyek diambil dengan `noViewAs`, jadi tetap lengkap saat Koordinator sedang *melihat sebagai* orang lain.
- Yang tidak berubah: tombol Lihat sebagai, Kembali ke akun saya, lencana Saya/Sedang dilihat, akses khusus Koordinator, pencarian.
- Kode ID board kartu proyek berubah. Contohnya `A08.muamalah-circle-ramadhan-series-` menjadi satu kartu per proyek; kode dibentuk otomatis dari judul kartu.

**Tampilan ringkas untuk daftar panjang (revisi 11 Des 2026, permintaan pemilik: "walaupun banyak anggota jangan ke bawah")**
- Anggota tampil sebagai **kotak kecil berdampingan** (`mc45More()`, grid `.mc45-ppl`), bukan baris memanjang ke bawah.
- Batas tampil awal per kelompok:
  - kartu divisi Struktur: **6 orang**;
  - sub-divisi proyek: **12 orang**;
  - kelompok di Lihat sebagai: **6 orang**.
  - Sisanya disembunyikan di balik tombol **"＋ N lainnya"** dan bisa ditutup lagi dengan "− Tampilkan lebih sedikit".
- Struktur: volunteer per proyek berupa **tab**, jadi hanya satu proyek yang tampil sekaligus. Kartu proyek menampilkan tumpukan foto (maks. 5 + "+N") dan status proyek.
- Lihat sebagai: ada **tombol filter** di atas (Semua, Pengurus, per proyek, volunteer tanpa proyek). Kotak anggota punya tombol ringkas "👁 Lihat".
- Saat mencari:
  - semua anggota yang cocok tampil, termasuk yang disembunyikan dan yang ada di tab lain;
  - kartu atau sub-kelompok tanpa hasil disembunyikan;
  - tab/filter dinonaktifkan sementara.
- Efek hover halus pada kotak anggota. Garis penghubung bagan hanya ke baris divisi pertama. Nama diurutkan secara numerik (2 sebelum 10).
- Semua interaksi berjalan di browser: 0 request tambahan, tanpa `addEventListener` atau timer baru (`mc45Bind()` memakai properti `onclick`).

**Catatan "🆕 Yang baru di dashboard"** mendapat entri `v:"45"`, jadi popup muncul sekali lagi untuk semua pengguna.

Tidak ada `addEventListener`, interval, timer, atau polling baru. Event memakai properti elemen seperti sebelumnya.

### Server

- `src/legacy/24-mc23-mc27-sections.js` (`mc26Team`, data Tim landing page):
  - untuk level Volunteer, `j` (jabatan) dan `d` (divisi) menjadi `"Volunteer"`;
  - nama, foto, urutan dan data pengurus tidak berubah.
  - Data landing disimpan di KV `Gt` dengan TTL 30 menit, jadi perubahan tampil paling lambat sekitar 30 menit setelah deploy, atau lebih cepat bila Koordinator menyimpan pengaturan landing page.
- `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-44` → `MCFITUR-45`.

### Tes

- **Baru:** `alat-uji/mcfitur45/test-struktur-per-proyek.mjs` dengan 6 skenario dan 39 pemeriksaan:
  - kontrak statis: API, ID board, fitur yang dipertahankan, tidak ada listener atau timer, catatan v45, label versi;
  - data tim landing;
  - perilaku `mc45Group()` asli dengan data fiktif: per proyek, per sub-divisi, multi-proyek, cadangan dari awalan Divisi, pencocokan nama saat email disembunyikan, urutan;
  - tampilan ringkas: batas 6/12/6, tab proyek, filter, pencarian membuka semua, serta perilaku `mc45More()`, `mc45Stack()` dan tombol "＋ N lainnya".
- **Diubah:** `alat-uji/mcfitur44/test-feedback-ui.mjs`. Pemeriksaan label versi kini menerima `MCFITUR-44` **atau lebih baru**, karena setiap fitur menaikkan label itu lagi. Pemeriksaan tetap gagal bila kenaikan label hilang (nomor < 44).

## Dampak sumber daya

| Hal | Sebelum | Sesudah |
| --- | --- | --- |
| Buka Struktur Komunitas | `mc23/divs` + `anggota` + `photos` | sama, ditambah 1 `GET /api/projects` (hanya bila tidak ada di cache browser 5 menit) |
| Buka Lihat sebagai | `members` | sama, ditambah 1 `GET /api/projects` (cache 5 menit) |
| Cari / lipat kartu | 0 request | 0 request |
| Landing page | sama | sama (hanya isi data volunteer yang berubah) |

- `GET /api/projects` membaca KV `projidx` + satu `proj:<id>` per proyek. Endpoint dan kode servernya tidak berubah, dan endpoint yang sama sudah dipakai menu Proyek.
- Perkiraan, belum diukur di produksi: dengan sekitar 5 proyek, satu kali buka tanpa cache = 1 request Worker + sekitar 6 baca KV. Buka ulang dalam 5 menit = 0 tambahan.
- Tidak ada tulis KV baru dan tidak ada request Notion baru.

## Pengujian (11 Des 2026, macOS, Node v24.14.0)

- `alat-uji/mcfitur45/test-struktur-per-proyek.mjs`: **6/6 skenario PASS**.
- Pratinjau visual: kode `gl()`/`No()` dan CSS aplikasi yang asli dijalankan di halaman statis dengan data fiktif (52 anggota, 2 proyek), di lebar 1440 px dan 375 px. Yang dicek: tab proyek, "＋ N lainnya", filter Lihat sebagai, pencarian, dan nama yang tidak terpotong. Ini **bukan** uji di local-dev.
- `alat-uji/mcfitur44/test-feedback-ui.mjs`: 8/8 PASS (setelah label versi diperlonggar menjadi ≥ 44).
- `alat-uji/mcfitur43/test-checkin-popup.mjs`: 20/20 PASS.
- `node scripts/run-unit-tests.mjs`: 4/4 PASS.
- `node scripts/verify-all.mjs` (dengan `TMPDIR` di-resolve): 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE.
  - Daftar ini **identik** dengan MCFITUR-44 dan `development` di Mac yang sama.
  - Penyebabnya keterbatasan rekonstruksi gzip historis di macOS: Node menulis OS byte 19, sedangkan adapter hanya menerima 3 atau 10.
  - AE-ASSET-Fn (aset frontend berubah, wajib review) tertutup kegagalan gzip itu di Mac. Hasilnya baru terlihat di CI Linux.
- **Uji browser di local-dev (11 Des 2026, setelah izin pemilik untuk menghentikan server lama pid 14071):** login Koordinator lewat `/__dev/` (data fiktif), build `dist/worker.js` sha256 `5738679f…670b`.
  - Struktur Komunitas: bagan Pembina → Koordinator → divisi, tab Volunteer per proyek (ganti tab), pencarian menemukan anggota di tab lain dan menonaktifkan tab sementara, klik nama membuka profil, popup "Yang baru" v45 muncul.
  - Lihat sebagai: urutan Koordinator → proyek → volunteer tanpa proyek; filter per proyek; tombol Lihat masuk sebagai Ketua Proyek Uji; Kembali ke akun saya berhasil.
  - Landing page: `GET /api/public/landing` → semua volunteer `j`/`d` = "Volunteer", Koordinator tidak berubah. Tampilan visual landing tidak dibuka (sesi masih login).
  - Lebar HP 375 px: tidak ada scroll samping; nama panjang terpotong dengan "…" di grid dua kolom (desain ringkas yang diminta); teks chip ID board disembunyikan di ≤ 560 px (perilaku lama MC-24).
  - **Dua perbaikan dari uji browser:** (1) label status proyek ("Berjalan"/"Selesai") dipindah keluar dari `<h3>` kartu proyek, karena ikut masuk ke kode ID board (`U04.proyek-uji-kajian-muamalah-berja`) sehingga kode berubah saat status berubah — sekarang `U04.proyek-uji-kajian-muamalah`; (2) chip ID board di dalam `#org` dibatasi lebar kartu (sebelumnya `U04.finance-business-development` keluar dari kartu). Setelah perbaikan: MCFITUR-45 6/6, MCFITUR-44 8/8, MCFITUR-43 20/20 PASS.
- **Belum diverifikasi:**
  - CI hosted Linux;
  - data Notion/KV sungguhan (nama proyek asli, apakah semua volunteer MC Talk sudah tercatat sebagai anggota proyek).

## Risiko dan keterbatasan

- Volunteer MC Talk hanya terkelompok bila mereka **tercatat sebagai anggota proyek MC Talk** di menu Proyek. Kalau belum, mereka tampil di "Belum tergabung di proyek".
- PIC/Staff hanya melihat proyek yang mereka ikuti, sesuai aturan akses yang sudah ada. Volunteer proyek lain tampil di "Volunteer lainnya".
- Kode ID board kartu proyek di Lihat sebagai berubah karena judul kartunya berubah.

## Rollback

Kembalikan ke snapshot rilis sebelumnya (Cloudflare *Deployments → Rollback*), atau revert commit MCFITUR-45. Tidak ada perubahan data, skema, KV, atau konfigurasi.

## Persetujuan yang dibutuhkan sebelum merge

**AE-ASSET-Fn — review aset frontend.** Sesuai §33, Claude tidak boleh menyetujui sendiri. Digest Fn kandidat (sha256 `app.js` hasil decode, `node scripts/asset-fn.mjs digest`):

- `c400bac7096413f5ae98b9f4b1236deed71bd7e82f4d04feb5fa49ca41cc16f3` (setelah perbaikan uji browser; sebelumnya `d49d53d9…dc59`)

Digest ini mencakup MCFITUR-43, MCFITUR-44 dan MCFITUR-45. Bila `app.js` berubah lagi, digest harus dihitung ulang.

## Dokumentasi Notion

Belum diperbarui. Usulan isi:
- Peta Fitur → 🆕 Riwayat Perubahan: "MCFITUR-45 · Struktur Komunitas berbentuk bagan; volunteer per proyek dan sub-divisi; Lihat sebagai diurutkan; volunteer di landing cukup nama, foto, Volunteer".
- Permintaan Fitur: satu baris baru, Menu Terkait **Volunteer**, Status **Siap Dites**.
