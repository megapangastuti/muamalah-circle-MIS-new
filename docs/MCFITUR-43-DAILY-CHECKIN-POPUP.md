# MCFITUR-43 — Check-in & check-out harian wajib lewat popup

Status teknis: **Ready for Testing**. Persetujuan aset frontend (AE-ASSET-Fn) **belum** diberikan. Belum di-commit, belum di-deploy.

- Branch: `feature/mcfitur-43-daily-checkin-popup` (dari `development` `f3f5f62`)
- Menu Terkait (Notion): To Do / Jobdesk / Report
- Untuk: Koordinator, PIC divisi, Staff, Volunteer. **Pembina tidak termasuk** (aturan lama dipertahankan, keputusan pemilik 10 Des 2026).

## Keputusan pemilik (10 Des 2026)

| Pertanyaan | Keputusan |
|---|---|
| Pembina ikut check-in? | Tidak wajib (tetap seperti sekarang) |
| "PIC" vs "PIC divisi" | Sama (peran `PIC`) |
| Cari check-out terlewat sejauh | 7 hari terakhir, hanya check-in terakhir yang belum di-checkout |
| Urutan popup | Check-out terlewat → check-in → survei pekanan → sambutan, satu per satu |

## Perilaku

1. **Kartu "Laporan harian" di Beranda**: Beranda pengurus (di atas statistik) dan Beranda relawan (di bawah sapaan). Kartu yang sama dengan Lembar Kerja Saya (`Fa()`).
2. **Popup check-in wajib** saat website pertama kali dibuka di hari itu (per perangkat). Tidak bisa ditutup: tombol ✕ dihapus, klik di luar popup ditahan lapisan transparan, dan bila popup tertutup tanpa terkirim (mis. tombol Escape) popup yang sama dipasang kembali dengan isian yang tetap ada.
3. **Sudah check-in**: membuka ulang website di hari yang sama tidak memunculkan popup dan tidak memanggil server untuk pemeriksaan (status disimpan di `localStorage` `mc43_ci`).
4. **Pengingat setelah check-in**: toast "⏰ Jangan lupa check-out maksimal pukul 21.00 WIB hari ini." dan satu item di lonceng notifikasi (`notif:<email>`). **Tanpa push dan tanpa email/digest**, karena perubahan kebijakan pengiriman notifikasi butuh persetujuan terpisah (§33).
5. **Pukul 21.00 WIB**: bila sudah check-in tetapi belum check-out, popup check-out wajib muncul (paling lambat 1 menit setelah 21.00 saat tab terlihat, atau saat website dibuka setelah 21.00).
6. **Check-out terlewat**: di hari berikutnya muncul popup "Anda belum check-out untuk <tanggal>" lebih dulu. Setelah check-out susulan terkirim, baru popup check-in hari ini. Check-out susulan selalu bertanda **terlambat** (`lateOut: true`) dan menyimpan tanggal pengisian (`toutOn`). Notifikasi ke atasan berjudul "check-out susulan (<tanggal>)".
7. Sesi "lihat sebagai" (`viewAs`) Koordinator tidak memunculkan popup.

## Perubahan teknis

### Server — `src/legacy/22-legacy-ms.js`
- `GET /api/checkin/today`: parameter opsional `lite=1` (lewati baca halaman Notion `row`) dan `pending=1` (tambah `pendingOut: {date, entry} | null`). **Tanpa parameter, respons sama persis seperti sebelumnya.**
- `POST /api/checkin/out?date=YYYY-MM-DD`: check-out susulan untuk check-in **milik sendiri**, 1–7 hari ke belakang. Ditolak (400) bila format salah, di luar jendela, tidak ada check-in pada tanggal itu, atau sudah di-checkout. Tanpa `date`, perilaku sama seperti sebelumnya.
- `POST /api/checkin`: setelah sukses menulis satu pengingat in-app lewat `mc43Remind()` (helper baru; tidak memanggil `Q()` sehingga tidak ada push/email). Gagal menulis pengingat tidak menggagalkan check-in.
- Pembatasan Pembina (`K === "B"`) tidak diubah.

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (via `scripts/asset-fn.mjs`)
- Modul baru `mc43*` di akhir `app.js`. **Tanpa listener permanen baru, tanpa interval baru.** Pemeriksaan harian berjalan setelah setiap render halaman (`mc43After`) dan setelah setiap respons ping yang sudah ada (`mc19Ping`, ritme 60 detik, hanya tab terlihat). Selama status tersimpan, pemeriksaan hanya lokal.
- `Fa()` (kartu laporan harian) memakai `checkin/today?lite=1`. Kartu tidak memakai `row`, jadi baca Notion per tampilan kartu hilang.
- Formulir check-out (`ga`, `Vl`): tanggal di header, tanda terlambat, dan URL submit mengikuti `window.mcCiOutDate` saat check-out susulan.
- `mc19SvShow` (survei pekanan) dan `pn` (sambutan) menunggu bila check-in/out masih wajib (`mc43Hold()`).
- Gagal memeriksa ke server: website tidak dikunci; dicoba lagi paling cepat 5 menit kemudian.

### Tes — `alat-uji/mcfitur43/test-checkin-popup.mjs`
15 skenario offline (mock MCFITUR-33/34): kontrak default `today` tidak berubah, `lite` tanpa Notion, `pending` (kemarin, 3 hari, batas 7 hari, hanya check-in terakhir, milik orang lain diabaikan, sudah check-in hari ini), check-out susulan (sukses, ditolak dua kali, di luar jendela, format salah, tanggal tanpa check-in, entri orang lain tidak tersentuh), check-out hari ini tidak berubah, pengingat in-app tanpa push, Pembina tetap ditolak, dan 11 pemeriksaan statis `app.js`.

## Dampak sumber daya (perkiraan, belum diukur di produksi)

Untuk 28 anggota aktif:
- **Worker**: +1 request `checkin/today?lite=1&pending=1` per anggota per hari per perangkat, +1 setelah setiap popup selesai, +1 saat batas 21.00 bagi yang belum check-out. Kartu Beranda: +1 request `checkin/today?lite=1` per kunjungan Beranda (cache klien 15 detik). Perkiraan total ±60–150 request/hari.
- **KV**: pemeriksaan `pending` membaca `ci:<hari ini>` + paling banyak 7 kunci `ci:*` (biasanya 1–2). Pengingat: +1 baca +1 tulis `notif:<email>` per check-in.
- **Notion**: tidak ada request baru untuk popup. Kartu Lembar Kerja & Beranda kini **tanpa** baca halaman Notion (`lite=1`), jadi request Notion berkurang.
- **Google/Zoom/email**: tidak ada.

## Verifikasi (10 Des 2026, macOS, Node 24.14.0)

- `node alat-uji/mcfitur43/test-checkin-popup.mjs`: **15/15 PASS**. Kontrol: pada artefak `development` tanpa perubahan, 5/15 (hanya skenario perilaku lama yang lulus).
- `npm test` (gate penuh) pada kandidat: 8 PASS, 7 FAIL (H1, H2, H3, H4, A4, A8, A9), 1 NOT APPLICABLE.
  - **Gate penuh yang sama pada `development` tanpa perubahan di mesin ini: 7 FAIL yang sama**, akibat lingkungan macOS (rekonstruksi historis/gzip dan folder sementara `/var/folders` → `/private/var`). Perbandingan rincian assertion: satu-satunya kegagalan baru adalah **A4 → AE-ASSET-Fn** (aset frontend berubah, wajib review).
  - A5 fungsional 34/34, A6 sumber daya 101 assertion (budget tidak berubah), A10 notifikasi 137/137, A11 41/41: PASS.
  - `AE-POLLING-LIFECYCLE` dan `AE-CLIENT-PATCHES`: PASS (tidak ada listener/polling baru, patch T3/T4/T5 utuh).
- Uji manual di local-dev (`npm run dev`, data fiktif): popup check-in (Volunteer dan Koordinator), Escape dan klik luar tidak menutup, isian tetap ada, check-in lalu check-out wajib (setelah 21.00), survei muncul setelahnya, buka ulang tanpa popup dan tanpa request pemeriksaan, kartu Beranda, popup check-out terlewat (respons server disimulasikan di browser) mengirim `?date=` dan menampilkan penolakan server dengan benar.
- **Belum diverifikasi**: CI hosted Linux (`verify-all (generated artifact)`), browser nyata di HP, alur pukul 21.00 saat tab terbuka sebelum jam itu (logika diuji, tetapi tidak menunggu jam sungguhan), check-out susulan end-to-end dengan data kemarin sungguhan di browser (diuji di sisi server).

## Persetujuan yang dibutuhkan sebelum merge

**AE-ASSET-Fn — review aset frontend.** Sesuai §33, Claude tidak boleh menyetujui sendiri. Usulan perubahan untuk diputuskan dan ditulis oleh reviewer/pemilik di `alat-uji/mcfitur34/historical-only.json`, pada deklarasi `suite: "test"`, `pattern: "^frontend app\\.js \\(Fn\\) = MCFITUR-30 app\\.js \\+ only the T3, T4 and T5 client patches"`:

- `reviewedAssets.Fn`: `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa` → `1920ccefe450673f1b371b7b1b80c2ece2a6c10c03275664a3f47546343459d5`
- `approval`: referensi persetujuan yang ditulis oleh orang yang menyetujui (mis. nomor PR / tiket MCFITUR-43).
- `reason`: tambahkan bahwa `app.js` aktif juga berisi modul `mc43*` yang sudah direview.

Digest di atas = sha256 `app.js` hasil decode (`node scripts/asset-fn.mjs digest`, `authoritativeDecodedSha256`) pada kandidat ini. Bila `app.js` berubah lagi, digest harus dihitung ulang.

## Risiko dan keterbatasan

- Status "sudah check-in" disimpan per perangkat. Perangkat lain memeriksa ke server sekali, lalu ikut tersimpan.
- Tab yang dibiarkan terbuka melewati tengah malam memunculkan popup hari baru pada ping/navigasi berikutnya (bukan tepat 00.00).
- Penulisan daftar `ci:<tanggal>` tetap read-modify-write KV seperti sebelumnya (risiko konkurensi sudah tercatat di MCFITUR-38).
- Popup dipasang kembali bila ditutup tanpa terkirim. Bila server sedang gagal, website tidak dikunci (fail-open).

## Rollback

Fitur ini hanya dua fragmen sumber dan satu folder tes. Rollback = kembalikan `src/legacy/11-asset-Fn-app-js.js` dan `src/legacy/22-legacy-ms.js` ke versi `development` sebelum merge (revert PR), lalu build ulang. Tidak ada perubahan skema Notion, kunci KV baru untuk data bisnis, atau konfigurasi produksi. Kunci `localStorage` `mc43_ci` di browser tidak berbahaya bila tertinggal. Field tambahan `toutOn` di entri `ci:<tanggal>` diabaikan oleh kode lama.
