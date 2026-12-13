# MCFITUR-50 — Rapat & Agenda relawan per proyek ([MC-A03], `#/rapat`)

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-push, belum di-deploy. Sudah diuji di browser lokal dengan data tiruan.

- Halaman: Ruang Relawan › **Rapat & Agenda** (`#/rapat`).
- Branch: `feature/mcfitur-50-rapat-proyek-relawan`, dibuat di atas MCFITUR-49 (`bf3a8c7`), karena MCFITUR-47, 48, 49, dan 50 sama-sama mengubah aset Fn. **PR MCFITUR-47, 48, dan 49 harus di-merge lebih dulu.**

## Permintaan dan keputusan pemilik (12 Des 2026)

- Halaman Rapat & Agenda relawan, yang sebelumnya terkunci, menampilkan jadwal rapat dan agenda dari setiap proyek yang diikuti, dikelompokkan per proyek.
- Yang boleh membuat rapat: Koordinator, PIC proyek, Ketua/PJ, dan Leader proyek. Jabatan lain membuatnya lewat jabatan tersebut, atau meminta akses.
- Keputusan lewat pertanyaan pilihan:
  - jabatan proyek **PIC** boleh membuat rapat, khusus hak rapat;
  - halaman baru **hanya untuk Volunteer**;
  - permintaan akses lewat **tombol**;
  - tampilan **per bulan dengan tombol geser**.
- Tambahan:
  - **Gabung** hanya aktif untuk orang yang diundang atau yang punya akses mengelola rapat;
  - anggota lain hanya melihat jadwal dan agenda, dengan tombol Gabung abu-abu dan tidak bisa diklik.

## Temuan (sebelum perubahan)

- Menu Rapat & Agenda ada di sidebar relawan, tetapi aturan bawaan `ct.Volunteer` menyembunyikan `rapat`. Akibatnya relawan melihat gembok "Belum ada akses".
- Halaman `#/rapat` yang ada (fungsi `Zo`) berisi formulir rapat divisi, sehingga tidak cocok dibuka begitu saja untuk relawan.
- Rapat proyek (MCFITUR-17) sudah ada di tab **Agenda rapat**. Hak **🗓️ Kelola rapat** dan alur **Ajukan hak akses** proyek (`POST /api/projects/:id/akses`, `action:"ajukan"`) juga sudah ada.
- `GET /api/mc46/kalender` (MCFITUR-46) sudah mengirim rapat dan sesi acara dari semua proyek milik pengguna. Datanya sudah membawa `canAdd` per proyek dan sudah menyembunyikan link bagi yang tidak diundang (`mcPjRapatView`).
- Jabatan proyek "PIC …" tidak cocok dengan pola pemimpin proyek `/ketua|koordinator|\bpj\b|leader/`.

## Perubahan

**Server**

- `src/legacy/15-mcpj-project-helpers.js`:
  - fungsi baru `mcPjPic`;
  - `mcPjCan(..., "rapat")` bernilai benar bila jabatan proyek anggota mengandung kata "PIC";
  - berlaku hanya untuk kemampuan `rapat`: membuat dan membatalkan rapat, melihat link, dan `canAdd` di kalender;
  - hak lain (tim, tugas, akses, dll.) tidak berubah;
  - PIC tidak bisa menyetujui pengajuan akses dan tidak menerima notifikasi pengajuan, karena `mcPjLeads` tidak diubah.
- `src/legacy/24-mc46-sppa-calendar.js`: data kalender kini memuat `agenda` (maksimal 1.000 karakter). Agenda tampil untuk semua anggota proyek; link dan password tetap disembunyikan.
- `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-50`.
- **Tidak ada API baru.** Rencana awal menyebut `POST /api/projects/:id/rapat-akses`. Ternyata alur "Ajukan hak akses" yang sudah ada bisa dipakai ulang, jadi API itu tidak dibuat.

**Frontend (Fn, lewat `scripts/asset-fn.mjs`)**

- Blok `/* ===== MCFITUR-50 … */` ditaruh tepat sebelum blok MCFITUR-46. Isinya: `mc50Css`, `mc50St`, `mc50Join`, `mc50Ev`, dan `mc50Page`.
- Router: `l==="rapat"&&$.me.letter==="V"&&Vo(l,n)?await mc50Page(n):`.
  - Halaman baru hanya muncul untuk relawan yang menu Rapat & Agenda-nya terkunci.
  - Relawan yang sudah diberi akses menu Rapat & Agenda tetap melihat halaman lama.
  - Staff, PIC Divisi, dan Koordinator tidak berubah.
- Isi halaman:
  - navigasi bulan ‹ › dan "Bulan ini";
  - satu kartu per proyek, berisi rapat dan sesi acara bulan itu: tanggal/jam WIB, judul, status, platform, jumlah peserta, dan agenda;
  - tombol **🎥 Buat rapat** bila `canAdd`. Tombol ini membuka popup «Buat rapat proyek» yang sudah ada (`mcPjRForm` + `mc46Clash`), lalu daftar dimuat ulang dengan `fresh=1`;
  - tombol **🔑 Minta akses buat rapat** bila tidak boleh membuat rapat. Tombol ini membuka popup «Ajukan hak akses» yang sudah ada (`mcPjAjukan`), dengan "Kelola rapat" sudah tercentang.
- Tombol **Gabung**:
  - aktif bila link tersedia (peserta yang diundang, pembuat rapat, atau pemilik hak Kelola rapat);
  - abu-abu dan `disabled`, dengan tulisan "🔒 Hanya untuk peserta yang diundang", bila link disembunyikan;
  - tidak tampil bila rapat sudah selesai.
- Popup "Yang baru" `v:"50"`.
- Digest Fn terdekode: `3744306bf863f3756842c7bc24559eb11843dcbb15af96da6dea5ec9f6e7d84c`, 1.287.352 byte (perlu review AE-ASSET-Fn).

**Tidak berubah:**
- halaman `#/rapat` untuk peran selain Volunteer;
- tab Agenda rapat di dalam proyek (orang yang tidak diundang tetap tidak melihat tombol Gabung di sana);
- isi permintaan pembuatan rapat, Zoom, Calendar, notulensi, dan email;
- skema Notion dan format KV.

## Pengujian (12 Des 2026, macOS, Node v24.14.0, mock saja)

- `alat-uji/mcfitur50/test-rapat-proyek-relawan.mjs`: **7/7 PASS**.
  - Anggota melihat jadwal dan agenda, tanpa link dan password.
  - Peserta yang diundang mendapat link.
  - PIC boleh membuat dan membatalkan rapat, tetapi tidak mendapat hak `tim` dan tidak boleh menyetujui akses.
  - Anggota biasa ditolak (403). Pengajuan Kelola rapat masuk ke Ketua, bukan ke PIC. Setelah disetujui, anggota boleh membuat rapat.
  - Orang di luar proyek dan Koordinator mendapat hasil yang benar.
  - 0 request Google/Zoom.
  - 12 pemeriksaan frontend: router, tiga keadaan Gabung, escape, tepat 3 titik API, tanpa timer/listener, popup v50, dan label versi.
- Regresi: MCFITUR-43 20/20, 44 8/8, 45 6/6, 46 11/11, 47 17/17 + 7/7, 48 10/10, 49 2/2, unit 4/4.
  - Sempat ada 1 FAIL di tes 46 ("exactly five API call sites"), karena blok baru ikut terhitung dalam potongan kode MCFITUR-46. Blok dipindah ke depan MCFITUR-46; **tes 46 tidak diubah**.
- `verify-all` macOS (TMPDIR di-resolve): **9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 N/A**, sama dengan baseline di mesin ini (keterbatasan gzip OS 19 di macOS).
  - `AE-CLIENT-PATCHES` dan `AE-POLLING-LIFECYCLE` (92 listener) sama dengan baseline.
  - `AE-ASSET-Fn` menunggu review.
- Artifact `dist/worker.js`: sha256 `fb3bce294adee26d9cb82a4efcf687aadb703ad1faccffadb662995bb2114a87`, 1.442.467 byte.
- **Uji browser lokal** (`npm run dev`, data tiruan):
  - Ketua proyek (level Volunteer):
    - halaman baru tampil, ada tombol "Buat rapat";
    - membuat "Rapat uji MCFITUR-50" (Zoom tiruan) dengan hanya Ketua yang diundang dan agenda 2 poin;
    - setelah popup ditutup, daftar langsung diperbarui dan tombol Gabung aktif.
  - Anggota proyek (tidak diundang):
    - jadwal dan agenda tampil;
    - Gabung abu-abu dan `disabled` (rgb 229,231,235), tanpa link;
    - tombol "Minta akses buat rapat" membuka popup Ajukan hak akses dengan "Kelola rapat" tercentang, dan pengajuan terkirim.
  - Tampilan HP (375 px) rapi.
  - Koordinator: `#/rapat` tetap halaman "Rapat & Kalender" yang lama.
  - Catatan: popup check-in, check-out, dan survei pekanan diisi atau ditutup di data lokal, hanya untuk pengujian.
- **Belum diuji:**
  - mode **Lihat sebagai** (Koordinator melihat sebagai relawan);
  - CI GitHub;
  - pembuatan rapat sungguhan (Zoom/Calendar/email tidak dipanggil ke layanan asli).

## Dampak sumber daya (perkiraan, belum diukur di produksi)

- **Membuka halaman / geser bulan:** 1 request `GET /api/mc46/kalender`. Hasilnya di-cache 60 detik per pengguna per bulan, dengan 1 + N pembacaan KV (`projidx` + `proj:*`) seperti Kalender Kegiatan. 0 Notion, Google, atau Zoom.
- **Buat rapat / minta akses:** 1 request tambahan `GET /api/projects/:id` sebelum popup dibuka, sama dengan Kalender Kegiatan. Setelahnya memakai alur yang sudah ada.
- Tidak ada polling, timer, cron, atau penulisan KV baru.

## Risiko dan keterbatasan

- Kata "PIC" di jabatan proyek otomatis memberi hak rapat. Jabatan seperti "Staff PIC" juga ikut mendapat hak ini.
- Pengguna yang punya akses **Kelola tim** dapat mengubah jabatan anggota menjadi "PIC …", sehingga secara tidak langsung bisa memberi hak rapat.
- Pengajuan "Ajukan hak akses" menggantikan pengajuan lain milik orang yang sama yang masih menunggu di proyek itu. Ini perilaku lama dan tidak diubah.
- Link Zoom untuk sesi acara (`kind: "sesi"`) tetap terlihat oleh semua anggota proyek, sesuai perilaku Kalender Kegiatan.

## Rollback

- Sebelum merge: tinggalkan branch ini.
- Setelah deploy: kembalikan ke artifact sebelumnya (MCFITUR-49) lewat Cloudflare *Deployments → Rollback*. Tidak ada data yang perlu dikembalikan.

## Dokumentasi Notion

Belum dilakukan. Yang perlu dibuat:
- Peta Fitur (`42a66c0568f881b5aa57f7c38fbfcb10`): baris baru di **🆕 Riwayat Perubahan**.
- Permintaan Fitur (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`): satu record dengan isian berikut.
  - Judul: "Rapat & Agenda relawan per proyek"
  - Jenis: fitur baru
  - Menu Terkait: Laporan & Rapat
  - Untuk Siapa: Volunteer
  - ID Fitur: MC-A03
  - Versi Rilis: MCFITUR-50
  - Status: Siap Dites
