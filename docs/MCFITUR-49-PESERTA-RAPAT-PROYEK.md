# MCFITUR-49 — Pilih peserta rapat proyek ([MC-K03.rapat], popup «Buat rapat proyek»)

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-push dan belum di-deploy. Sudah diuji di browser lokal dengan data tiruan.

- Halaman: Proyek › tab **Agenda rapat** › tombol **Buat rapat** ([MC-K03.rapat.agenda-rapat.tombol.buat-rapat]) → popup «Buat rapat proyek» ([MC-K03.rapat.popup-buat-rapat-proyek]).
- Branch: `feature/mcfitur-49-peserta-rapat-proyek`. Dibuat di atas commit lokal MCFITUR-48 (`9e2b2c4`), yang ada di atas MCFITUR-47 (`d472e6a`), karena ketiganya mengubah aset Fn. **PR MCFITUR-47 dan 48 harus digabung lebih dulu.**

## Permintaan pemilik (12 Des 2026)

- Saat membuat rapat proyek, peserta **jangan tercentang semua**. Awalnya kosong, supaya bisa dipilih siapa saja yang ikut.
- Daftar dirapikan per kategori divisi.
- Ada pilihan **pilih semua**, **cari orang**, **cari divisi**, dan **urutkan**.
- Berlaku untuk semua jabatan dan divisi.
- Pemilik menyetujui rencana dan alur branch (commit MCFITUR-48 lokal, branch baru di atasnya).

## Temuan (sebelum perubahan)

- `mcPjRForm` (aset Fn) memberi semua anggota tim proyek atribut `checked`, dan petunjuknya menulis "Anggota tim proyek sudah tercentang sebagai peserta".
- Tim proyek tampil sebagai satu kelompok besar. Anggota di luar proyek (hanya untuk Koordinator/PIC, dari `GET /api/members`) dikelompokkan per divisi.
- Tidak ada pencarian, filter, maupun pengurutan.
- Formulir di menu **Rapat & Kalender** sudah benar (tidak ada yang tercentang), jadi tidak diubah.

## Perubahan — hanya `src/legacy/11-asset-Fn-app-js.js` (lewat `scripts/asset-fn.mjs`) dan label versi

- Fungsi baru `mc49Rank`, `mc49Cats`, `mc49Lbl`, `mc49Html`, `mc49Count`, `mc49Filter`, ditaruh tepat sebelum `mcPjRForm`.
- **Tidak ada yang tercentang** saat popup dibuka, untuk semua jabatan.
- **Kelompok:**
  - Tim proyek dipecah per jabatan proyek (`👥 Tim proyek · Ketua / PJ`, `· Koordinator …`, jabatan lain A–Z, `· Anggota`).
  - Anggota di luar proyek dipecah per divisi komunitas (`🏢 <divisi>`, A–Z).
  - Setiap kelompok menampilkan jumlah orang dan punya tombol **pilih kelompok** (klik lagi untuk melepas).
- **Baris alat:**
  - 🔍 pencarian nama / email / divisi / jabatan;
  - filter divisi / jabatan;
  - urutan (per kelompok, nama A–Z, nama Z–A);
  - penghitung "N orang dipilih";
  - pesan "Tidak ada nama yang cocok".
- Pada urutan A–Z / Z–A, kelompok tiap orang tampil di samping namanya. Pilihan yang sudah dicentang tetap tersimpan saat urutan diganti.
- **Pilih semua** hanya memilih orang yang sedang tampil (sesuai pencarian / filter). **Pilih kelompok** juga hanya memilih yang tampil.
- Tombol **Tim proyek**, **Semua PIC + Koordinator**, dan **Kosongkan** tetap ada dan bekerja seperti sebelumnya.
- Enter di kolom pencarian tidak mengirim formulir.
- Petunjuk popup diganti.
- Popup "Yang baru" `v:"49"`.
- `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-49`.
- Digest Fn terdekode: `f8a0fce3b3686221044bd2aab4755fa93b5ea1f3f560f92323a2e4ddd022173a` (perlu review AE-ASSET-Fn).

**Tidak berubah:**
- Isi permintaan `POST projects/<id>/rapat` (peserta, undangan, Zoom/Meet, Calendar, Notulensi, WA).
- Siapa yang boleh membuat rapat.
- Siapa yang memuat daftar seluruh anggota (tetap hanya Koordinator/PIC).
- Server.

## Pengujian (12 Des 2026, macOS, Node v24.14.0, mock saja)

- `alat-uji/mcfitur49/test-peserta-rapat-proyek.mjs`: **2/2 PASS** (25 pemeriksaan). Kode statis, dan fungsi render asli dijalankan dengan pengganti fungsi escape. Yang diuji:
  - tidak ada yang tercentang;
  - urutan kelompok;
  - escape nama;
  - urut A–Z / Z–A;
  - pilihan tetap setelah urut ulang;
  - teks pencarian;
  - API tidak berubah.
- `alat-uji/mcfitur48/test-drive-proyek.mjs`: pemeriksaan label versi diubah dari "= MCFITUR-48" menjadi "MCFITUR-48 atau lebih baru", mengikuti pola tes MCFITUR-44..47. Hasil 10/10 PASS.
- Regresi: MCFITUR-43 20/20, 44 8/8, 45 6/6, 46 11/11, 47 17/17 + 7/7, 48 10/10, unit 4/4.
- `verify-all` macOS: 8 PASS / 7 FAIL (H1–H4, A4, A8, A9) / 1 N/A, **sama dengan baseline** di mesin ini.
  - Active equivalents sama dengan baseline (`AE-CLIENT-PATCHES`, `AE-POLLING-LIFECYCLE` 92 listener).
  - `AE-ASSET-Fn` menunggu review.
- Artifact: `dist/worker.js` sha256 `f1c633ea0508bb5ae0da02b5754c5184330fb7ecd7e1aaec206417d92cf9011d`, 1.440.140 byte.
- **Uji browser lokal** (`npm run dev`, data tiruan):
  - Ketua proyek: popup dibuka dengan 0 tercentang, kelompok `Tim proyek · Ketua (1)` dan `Tim proyek · Anggota (1)`.
  - Pencarian "anggota" → 1 orang tampil; **Pilih semua** → 1 dipilih.
  - Pencarian tanpa hasil → pesan kosong; Enter tidak mengirim formulir.
  - **Tim proyek** → 2; **Kosongkan** → 0; **pilih kelompok** dua kali → 1 lalu 0.
  - Urut Z–A tetap menyimpan pilihan; filter jabatan → 1 tampil.
  - Koordinator: 4 orang dalam 4 kelompok (2 jabatan tim + divisi Koordinator + Volunteer), 0 tercentang.
  - Catatan: popup check-in/survei pekanan lokal ditutup manual di browser uji (localStorage/DOM), hanya untuk pengujian.
- **Belum diuji:** CI GitHub, tampilan HP, dan pembuatan rapat sungguhan (Zoom/Calendar/email tidak dipanggil).

## Dampak sumber daya

- Tidak ada request, baca/tulis KV, atau panggilan Notion/Google/Zoom tambahan. Pencarian, filter, dan urutan berjalan di browser.
- Tidak ada timer atau polling baru.

## Risiko dan keterbatasan

- Peserta harus dipilih manual. Rapat tanpa peserta tetap bisa dibuat, seperti sebelumnya bila semua dicentang lepas.
- Jabatan proyek kosong ditampilkan sebagai kelompok "Anggota".

## Rollback

- Sebelum merge: tinggalkan branch ini.
- Setelah deploy: pasang ulang artifact sebelumnya (MCFITUR-48) lewat Cloudflare *Deployments → Rollback*. Tidak ada data yang perlu dikembalikan.

## Dokumentasi Notion

Belum dilakukan. Yang perlu dibuat:
- Peta Fitur (`42a66c0568f881b5aa57f7c38fbfcb10`): baris baru di **🆕 Riwayat Perubahan**.
- Permintaan Fitur (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`): satu record dengan isian berikut.
  - Judul: "Pilih peserta rapat proyek"
  - Jenis: perbaikan
  - Menu Terkait: Laporan & Rapat
  - ID Fitur: MC-K03.rapat
  - Versi Rilis: MCFITUR-49
  - Status: Siap Dites
