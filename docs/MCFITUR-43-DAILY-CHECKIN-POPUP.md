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
   > Sejak MCFITUR-65 pengingat di lonceng (`mc43Remind()`) dihapus; hanya toast yang tersisa.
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

- `reviewedAssets.Fn`: `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa` → `85236754004f542aef1a2bb9d529061b8e70cfce5706065335c5d53836d3c356`
- `approval`: referensi persetujuan yang ditulis oleh orang yang menyetujui (mis. nomor PR / tiket MCFITUR-43).
- `reason`: tambahkan bahwa `app.js` aktif juga berisi modul `mc43*` yang sudah direview.

Digest di atas = sha256 `app.js` hasil decode (`node scripts/asset-fn.mjs digest`, `authoritativeDecodedSha256`) pada kandidat ini. Bila `app.js` berubah lagi, digest harus dihitung ulang.

## Revisi 11 Des 2026 — teks check-in (permintaan pemilik)

- Popup dan kartu check-in **tidak lagi menampilkan batas "maksimal pukul 09.00 WIB"**. Teks yang tampil: "Sebelum memakai website hari ini, tuliskan dulu rencana kerjamu." (banner popup), "Daily Check-In: sebelum memakai website, tuliskan dulu rencana kerjamu hari ini." (formulir), dan "Tuliskan rencana kerjamu · rencana & target" (langkah 1 di kartu laporan harian, dua tempat).
- Pemberitahuan "laporan akan ditandai terlambat" kini hanya untuk check-out.
- Label terlambat untuk check-in dihapus dari semua tampilan (keputusan pemilik 11 Des 2026): "(terlambat)" di kartu laporan harian (2 tempat), badge "terlambat" di daftar check-in tim (2 tempat), tanda "!" di antrean check-in, hitungan "… terlambat" di statistik "Sudah check-in" dan chip "terlambat" di rekap. Saran otomatis "Check-in lewat 09.00 — usahakan check-in lebih awal…" di laporan juga dihapus (`src/legacy/23-legacy-ls.js`).
- Tidak diubah: server tetap menyimpan `lateIn` di data check-in (kompatibel dengan data lama), . Label terlambat untuk check-out tetap ada.

### Aturan poin papan peringkat (keputusan pemilik 11 Des 2026)

Aturan baru berlaku **mulai 11 Desember 2026** (`go.newFrom = "2026-12-11"`, tanggal WIB entri `ci:<tanggal>`). Poin dari hari-hari sebelumnya **tidak berubah**: tetap dihitung dengan aturan lama (keputusan pemilik: nilai lama dibiarkan apa adanya).

| | Sebelum 11 Des 2026 (aturan lama, tetap) | Mulai 11 Des 2026 |
|---|---|---|
| Check-in | +1 per hari, +1 bonus bila ≤ 09.00 | +1 per hari, jam berapa pun |
| Check-out tepat waktu (≤ 21.00 WIB) | +1 | +1 |
| Check-out terlambat (`lateOut`, termasuk check-out susulan) | +1 | −1 |
| Check-in tanpa check-out | 0 | 0 |

- Server `src/legacy/26-legacy-Ss.js`: `go.checkinTepat` tetap (dipakai untuk hari sebelum `newFrom`), ditambah `go.checkoutTelat: -1` dan `go.newFrom`. Penghitung baru `ciBonus`/`coOld` (hari sebelum `newFrom`) dan `coOnTime`/`coLate` (mulai `newFrom`). Field lama `checkouts`, `checkoutRate`, `ciOnTime`, `ciOnTimeRate` tetap ada dan artinya tidak berubah. Penentu urutan penghargaan "rajin" tetap memakai `ciOnTimeRate` untuk bulan sebelum Desember 2026 (sama seperti dulu), dan tidak lagi untuk Desember 2026 dan seterusnya. Total poin tetap minimal 0.
- Frontend: kolom "Check-in ≤09.00" dihapus dari tabel Rapot & Apresiasi (colspan disesuaikan); "Cara penilaian" menjelaskan aturan baru dan menyebut bahwa hari sebelum 11/12/2026 memakai aturan lama; rincian poin per orang diperbarui.
- Poin dihitung ulang dari data `ci:*` setiap kali papan peringkat dibuka. Hari mulai 11 Des 2026 yang sudah terlewat sebelum deploy juga memakai aturan baru (sesuai "mulai per hari ini").
- Penghargaan yang sudah diumumkan (`award:<bulan>`) tersimpan terpisah dan tidak dihitung ulang.
- Tes: `leaderboard-checkin-checkout-points` (hari campuran, harapan dihitung per tanggal terhadap `newFrom`) dan `leaderboard-old-month-unchanged` (November 2026 = hasil aturan lama). `test-checkin-popup.mjs` 17/17 PASS.
- Gate penuh (dengan `TMPDIR` yang sudah di-resolve): 9 PASS / 6 FAIL (H1, H3, H4, A4, A8, A9) / 1 NOT APPLICABLE. H1/H3/H4/A8/A9 = keterbatasan rekonstruksi historis gzip di macOS (sama di `development`), A4 = AE-ASSET-Fn butuh review (digest di atas).

### Pusat Kendali — tab "Check-in harian" (disetujui pemilik 11 Des 2026)

- Lokasi: `#/kendali?tab=checkin` (MC-A10). Khusus operator Pusat Kendali, sama seperti tab lain (API `kendali/*` menolak non-operator dengan 403; `/admin` PIN juga bisa memanggilnya lewat proxy yang sudah ada).
- Pengaturan (KV `mc43_popup`, tanpa kunci = bawaan = perilaku sebelumnya): popup check-in wajib (nyala/mati), popup check-out wajib termasuk check-out terlewat (nyala/mati), peran yang wajib (K/P/S/V; Pembina tidak pernah), teks pesan check-in dan check-out (maks. 300 karakter, kosong = teks bawaan).
- Jam batas tetap diatur di `/admin` (Email & pengingat otomatis); tab ini hanya menampilkannya.
- Server: `GET/PUT /api/kendali/checkin` (`33-mc6-control-center.js`), `mc43PopupClean()`/`mc43Popup()` (`22-legacy-ms.js`). Setiap simpan membuat snapshot "Ubah popup check-in harian"; `mc43_popup` masuk `mcKCfgKeys` (cadangan/pulihkan).
- Pengiriman ke browser: field `popup` hanya di `GET checkin/today?pending=1` (pemeriksaan sekali sehari). Respons default dan `lite=1` tidak berubah.
- Browser: status harian `mc43_ci` kini juga menyimpan `ci` (sudah check-in), `p` (pengaturan) dan `f` (selesai untuk hari ini). Bila popup check-in dimatikan dan belum check-in, perangkat tidak memeriksa ulang sampai jam batas check-out; setelah jam batas tanpa kebutuhan popup, tidak ada pemeriksaan lagi hari itu. Survei pekanan dan sambutan tidak menunggu bila popup tidak wajib.
- Perubahan pengaturan berlaku di tiap perangkat pada pemeriksaan berikutnya (hari berganti atau jam batas check-out).
- Sumber daya (perkiraan): +1 baca KV `mc43_popup` per pemeriksaan harian (±30–60/hari untuk 28 anggota); tulis hanya saat operator menyimpan (+ snapshot). Notion/Google/Zoom tidak terpengaruh.
- Uji lokal (local-dev, data fiktif, 11 Des 2026): tab tampil, simpan berhasil, snapshot tercatat, popup check-in tidak muncul setelah dimatikan, 4 kali pindah halaman = 0 request `checkin/today?lite=1&pending=1`. Pengaturan lokal dikembalikan ke bawaan setelah uji.

### Info pembaruan dan versi

- Popup "🆕 Yang baru di dashboard" (`MC23_UPDATES`) mendapat entri baru `v:"43"` (11 Des 2026) tentang check-in/check-out, kartu Beranda, aturan poin baru, dan tab Pusat Kendali. Entri ini muncul sekali per perangkat lalu tersimpan di `mc_upd_seen`.
- "Versi fitur" di Pusat Kendali → Kondisi Sistem: `MCFITUR-21b` → `MCFITUR-43`.
- Tes: `test-checkin-popup.mjs` 20/20 (termasuk `popup-settings-defaults`, `popup-settings-save`, `popup-settings-operator-only`, dan 15 pemeriksaan statis frontend).

## Risiko dan keterbatasan

- Status "sudah check-in" disimpan per perangkat. Perangkat lain memeriksa ke server sekali, lalu ikut tersimpan.
- Tab yang dibiarkan terbuka melewati tengah malam memunculkan popup hari baru pada ping/navigasi berikutnya (bukan tepat 00.00).
- Penulisan daftar `ci:<tanggal>` tetap read-modify-write KV seperti sebelumnya (risiko konkurensi sudah tercatat di MCFITUR-38).
- Popup dipasang kembali bila ditutup tanpa terkirim. Bila server sedang gagal, website tidak dikunci (fail-open).

## Rollback

Fitur ini hanya dua fragmen sumber dan satu folder tes. Rollback = kembalikan `src/legacy/11-asset-Fn-app-js.js` dan `src/legacy/22-legacy-ms.js` ke versi `development` sebelum merge (revert PR), lalu build ulang. Tidak ada perubahan skema Notion, kunci KV baru untuk data bisnis, atau konfigurasi produksi. Kunci `localStorage` `mc43_ci` di browser tidak berbahaya bila tertinggal. Field tambahan `toutOn` di entri `ci:<tanggal>` diabaikan oleh kode lama.
