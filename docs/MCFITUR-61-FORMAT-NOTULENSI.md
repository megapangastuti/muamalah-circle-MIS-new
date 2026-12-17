# MCFITUR-61 — Format notulensi standar dan nomor undangan otomatis

Status: **Implementation in Progress → Ready for Review (lokal)**. Branch `feature/mcfitur-61-format-notulensi` dari `development` `da94d3a`. Deployment **HOLD**.

## Permintaan pemilik (16 Des 2026)

Semua notulensi, baik per divisi maupun per proyek, memakai satu format seperti halaman Notion contoh "test":

- **Tabel kepala:** Nama Rapat, Nomor Undangan Rapat (otomatis), Hari & Tanggal, Tempat & Lokasi, Agenda Rapat, Ketua Rapat.
- **Pembahasan:** tabel berkolom No., Rincian Pembahasan, Rencana Tindak Lanjutan, Batas Waktu, Penanggung Jawab.
- **Kesimpulan/Catatan Tambahan.**
- **Kehadiran Peserta Rapat:** kolom Hadir dan Tidak Hadir.
- **Dokumentasi Rapat.**

Keputusan pemilik ("Setuju ketiganya"):

1. Tetap memakai database "Notulensi Rapat" (`Ee`) yang sudah ada. Tidak ada database baru dan tidak ada perubahan skema.
2. Nomor undangan berurutan per kode divisi per tahun, format `001/UND/ADM/MC/XII/2026`.
3. Ketua Rapat = pembuat rapat.

## Perubahan

| File | Isi |
| --- | --- |
| `src/legacy/27-mc61-notulensi-format.js` (baru) | Pembuat format (`mc61Blocks`), nomor undangan (`mc61NextNumber`), label tanggal/lokasi, dan `mc61Prepare` yang dipakai bersama oleh kedua jalur |
| `src/legacy/manifest.json` | Fragmen baru disisipkan di daftar `build` setelah `27-legacy-mc-lbdef.js`. Bagian `baseline` tidak berubah |
| `src/legacy/31-legacy-Zo.js` | `POST /api/meetings` (rapat divisi dan rapat proyek) memakai format baru. Respons `notulensi.number`. Record `meet:<id>` mendapat field `project` dan `projectName` (null untuk rapat divisi) |
| `src/legacy/27-legacy-mc-lbdef.js` | `POST /api/meetings/:id/notulensi {action:"create"}` memakai format baru. Respons menambah `invitationNumber` dan `warnings` (hanya untuk aksi create) |
| `alat-uji/mcfitur61/test-format-notulensi.mjs` (baru) | 34 tes unit, 9 skenario artefak, dan 15 mutan; suite wajib ke-21 |
| `scripts/run-feature-suites.mjs`, `scripts/tests/rec02a-feature-suites.unit.test.mjs`, `.github/workflows/regression.yml` | Pendaftaran suite wajib ke-21 (AP-D, persetujuan pemilik 17 Des 2026) |

Frontend (Fn) tidak berubah, dan tidak ada persetujuan aset baru yang dibutuhkan.

### Kode divisi

| Divisi | Kode |
| --- | --- |
| Admin Komunitas | ADM |
| Finance & Business Development | FIN |
| Program | PRG |
| Media | MED |
| Komunitas | KOM |
| Multimedia | MMD |
| Tanpa divisi / umum (Koordinator) | KOOR |
| Rapat proyek | Kode dari nama proyek (lihat di bawah) |

### Kode rapat proyek (keputusan pemilik 17 Des 2026)

Kode dibuat otomatis dari nama proyek, dengan format `001/UND/PKM/MC/XII/2026`. Nomor berurutan per kode per tahun.

- Huruf depan setiap kata; angka dipakai utuh; huruf besar; maksimal 6 karakter.
  - "Pesantren Kilat Muamalah" → PKM
  - "Kajian Ramadhan 2027" → KR2027
- Nama satu kata memakai 3 huruf pertamanya: "Ramadhan" → RAM, "Ramadhan 2027" → RAM27.
- Bila kodenya lebih dari 6 karakter, angka dipotong menjadi 2 digit terakhir: "Gerakan Wakaf Produktif Nasional Indonesia 2026" → GWPN26.
- Huruf beraksen diubah menjadi huruf biasa, dan tanda petik dibuang: "Ta'lim Ākhir Pekan" → TAP.
- Bila kodenya sama dengan kode divisi atau kode lain yang sudah dipakai (ADM, FIN, PRG, MED, KOM, MMD, KOOR, PRJ, UND, MC), ditambah angka 1: "Program Rapat Gabungan" → PRG1.
- Bila nama proyek tidak bisa dipakai (kosong), kodenya PRJ.
- Dua proyek dengan singkatan yang sama berbagi satu urutan nomor. Nomornya tetap tidak kembar, hanya urutannya gabungan.
- Kode mengikuti nama proyek **saat notulensi dibuat**. Bila proyek berganti nama, notulensi berikutnya memakai kode baru.

### Cara nomor dihitung

- Satu query Notion (berhalaman) ke `Ee` dengan dua filter: Keterangan berisi `/UND/<KODE>/MC/`, dan halaman dibuat sejak 1 Januari 00.00 WIB tahun berjalan. Nomor berikutnya = nomor tertinggi + 1.
- Nomor dari halaman yang sudah dihapus ke Trash tidak dipakai lagi, jadi bisa ada nomor yang terlewat.
- Nomor ditulis di dua tempat:
  - tabel kepala halaman;
  - baris pertama Keterangan: `No. Undangan: …`.
- Bulan memakai angka Romawi dari tanggal pembuatan notulensi (WIB), bukan dari tanggal rapat.
- Jika query gagal, rapat dan notulensi tetap dibuat. Nomor tampil "-", dan pembuat rapat menerima peringatan.
- Ubah jadwal dan batalkan rapat (fragmen 23) hanya menambahkan baris di depan Keterangan, jadi baris nomor tetap tersimpan.

## Dampak sumber daya

- Notion: +1 query `POST /data_sources/Ee/query` setiap kali notulensi dibuat. Ini hanya terjadi saat rapat dibuat, bukan saat polling. Jumlah block per halaman naik dari ±10 menjadi 9 block tingkat atas yang berisi tabel; tetap satu `createPage`.
- KV: tidak ada tulis tambahan, hanya field `project`/`projectName` di record `meet:` yang memang sudah ditulis. Tidak ada baca KV tambahan. Bila record rapat proyek belum punya `projectName`, kodenya `PRJ`. Pembacaan `proj:<id>` dihapus pada perbaikan PR #89, karena menaikkan AE-CRITICAL-READS.
- Worker request, Google, dan Zoom: tidak berubah.

## Keterbatasan

- **Tanpa kunci:** dua notulensi berkode sama yang dibuat pada detik yang sama bisa mendapat nomor yang sama. KV memang tidak cocok sebagai counter atau kunci. Dengan volume rapat komunitas, risiko ini kecil, dan nomor bisa diperbaiki manual di Notion.
- Tabel kepala adalah tabel Notion biasa. Isinya bisa disunting siapa pun yang punya akses edit di Notion.
- API Notion tidak bisa membuat block gambar kosong. Karena itu, bagian Dokumentasi Rapat berisi teks petunjuk "(unggah foto dokumentasi rapat di sini)".
- Kolom **Hadir** diisi otomatis dengan peserta undangan, satu nama per baris (keputusan pemilik 17 Des 2026). Sumbernya email peserta, ditampilkan dengan nama undangan bila ada, ditambah undangan WA tanpa email. Maksimal 60 baris, lalu satu baris "… dan N peserta lain". Notulen memindahkan yang tidak hadir ke kolom Tidak Hadir. Durasi tetap ada di Keterangan.
- Notulensi lama tidak diubah.
- Saran untuk pemilik (manual, opsional): pasang tata letak yang sama sebagai *template* database di Notion, untuk notulensi yang dibuat langsung dari Notion.

## Pengujian

Lihat `docs/PROGRESS.md` (entri 17 Des 2026, MCFITUR-61).

## Rollback

Revert commit MCFITUR-61. Notulensi yang sudah dibuat tetap valid, karena hanya isi halaman yang berbeda. Field `project`/`projectName` di record `meet:` diabaikan oleh kode lama.
