# MCFITUR-38 — Analisis risiko konkurensi

Tanggal: 9 Desember 2026. **Analysis Completed; tidak ada mitigasi yang diimplementasikan.** Prioritas di bawah adalah penilaian teknik, bukan pengukuran frekuensi atau dampak produksi. Analisis memakai sumber `development` `3034bf457e0183d48a2fdc53d11c09b46828fb14`, dengan artifact SHA-256 `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`, 1.373.610 byte. PR #28 merged; CI `verify-all (generated artifact)` sukses pada commit fitur. `main` dan `development` ada. API GitHub melaporkan development tidak memiliki branch protection klasik dan daftar ruleset efektif kosong; review independen tidak terverifikasi dari status PR. Ini harus ditangani pemilik repository sesuai kebijakan sebelum merge berikutnya, tanpa bypass.

## Dasar dan batas bukti

- MCFITUR-33 §9 C1–C4 memakai mock KV yang konsisten kuat, dua instance module sebagai simulasi isolate, dan barrier setelah baca bersama. Semua HTTP 200; C0 berurutan menyimpan dua perubahan. Ini membuktikan interleaving tertentu dapat kehilangan perubahan, bukan frekuensi produksi. `alat-uji/mcfitur34/test-known-issues.mjs:83–120` mempertahankan karakterisasi KI-04–KI-07 pada artifact aktif; run MCFITUR-37 `2026-12-08T212254908Z-32752` melaporkan A7 PASS sebagai karakterisasi, bukan berarti defect telah diperbaiki.
- MCFITUR-37A `alat-uji/mcfitur35a/digest-reliability.mjs` R12–R15/R24 memakai interleaving dan data sintetis. R13 dan R24 **mencirikan kegagalan yang tersisa**, walaupun skenario tes lulus. R14/R15 hanya membuktikan interleaving yang diuji terlindungi. Cakupan ini bukan simulasi seluruh perilaku KV lintas lokasi.
- KV eventually consistent; pembacaan raw menghindari cache isolate lokal, tetapi tidak memberikan compare-and-swap atau compare-and-delete atomik. Lock dalam memori, lock berbasis KV, pembacaan ulang, dan penanda KV biasa tidak menjamin serialisasi lintas isolate atau exactly-once. Tidak ada data insiden, ukuran jendela race, atau laju kejadian produksi yang diverifikasi.

## Register risiko prioritas

### P0 — perubahan proyek hilang: forum, tugas, dan campuran

**Lokasi dan resource:** `src/legacy/15-mcpj-project-helpers.js:38–55` membaca `proj:<id>`; `src/legacy/18-legacy-os.js:292–299` memuat seluruh proyek dan membuat penulis `b()`. Update tugas memakai objek yang sama pada `18-legacy-os.js:633–660`; pesan forum mengubah `c.chat` lalu menyimpan keseluruhan objek pada `18-legacy-os.js:781–791`. Projek di KV adalah data yang terpengaruh meskipun Notion tetap sumber utama untuk data bisnis yang dikelolanya.

**Siklus dan mitigasi saat ini:** dua request baca snapshot yang sama, masing-masing mengubah chat atau tugas, lalu masing-masing menulis seluruh `proj:<id>`; penulis terakhir dapat menimpa perubahan pertama. Pembacaan strict/retry saat terjadi error dan penulisan strict mencegah sebagian kegagalan diam, tetapi tidak mendeteksi konflik antara dua penulisan berhasil.

**Bukti:** C1/KI-04: dua pesan → satu tersimpan; C2/KI-05: dua status tugas berbeda → satu tersimpan; C4/KI-07: satu pesan + satu update tugas → hanya satu bertahan. HTTP kedua request 200 dalam mock. C1 juga mengamati 5 dari 8 notifikasi tersimpan. Dampak adalah kehilangan pesan atau status tugas, termasuk aksi berbeda pada proyek yang sama. Ini **reproduksi mock**, belum bukti kejadian produksi.

**Mitigasi dan biaya:** hingga solusi disetujui, koordinator dapat mengatur giliran perubahan pada proyek yang sama dan memeriksa kembali data penting; biaya koordinasi manusia, tidak menjamin aman terhadap request lain atau konsistensi eventual. Jangka menengah: ukur dan desain penulisan dengan koordinasi kuat per proyek, konflik eksplisit dan rekonsiliasi, mempertahankan izin serta kontrak yang disetujui. Biaya: desain, migrasi kompatibel bila diperlukan, regresi dan kemungkinan request/latensi tambahan; angka belum diukur. KV tanpa operasi kondisional tidak cukup untuk menjamin solusi tersebut.

### P1 — riwayat notifikasi tertimpa

**Lokasi/resource:** `src/legacy/20-notifications-Q.js:7–27`, `notif:<email>`; dua `Q` membaca daftar, menyisipkan entri, membatasi 60, lalu menulis seluruh daftar. MCFITUR-35A memvalidasi pembacaan, mengisolasi kegagalan per penerima dan melaporkan ringkasan; itu tidak mengunci transaksi.

**Bukti/dampak:** C3/KI-06 mengirim dua notifikasi dari dua proyek ke penerima sama; hanya satu entri tersimpan, meski kedua request sukses. Reproduksi mock; kehilangan riwayat in-app dapat terjadi terpisah dari email/push. Frekuensi produksi tidak diketahui. **Mitigasi:** pantau ringkasan kesalahan dan verifikasi informasi penting pada proyek sumber; serialisasi input operasional hanya mengurangi peluang. Rancang penyimpanan/peristiwa dengan penulisan atomik yang sesuai kebutuhan setelah persetujuan; biaya dan tambahan operasi belum diukur. Sekadar baca ulang tidak menutup race.

### P1 — enqueue digest dan cleanup bersamaan

**Lokasi/resource:** `src/legacy/14-legacy-t.js:43–69` `Xn` membaca, menambah, lalu menulis `digest:<email>` dan secara terpisah menulis `digestidx`; `Qn` pada baris 100–154 mengambil snapshot, mengirim, membaca ulang, lalu menghapus. Dua enqueue juga dapat menulis daftar digest dari snapshot sama: **risiko berdasarkan kode, belum ada uji dua-enqueue spesifik yang diklaim di sini**.

**Bukti/dampak:** R12 mempertahankan digest yang berubah sebelum baca ulang, tetapi mengirim ulang konten lama pada run berikutnya. R13 menyisipkan entri sesudah baca ulang dan sebelum delete; entri tersebut terhapus dan tidak terkirim pada run berikutnya. Ini kehilangan digest yang direproduksi dengan interleaving mock, bukan jaminan seluruh kejadian akan hilang. MCFITUR-37A menyimpan digest pada pengiriman gagal/hasil ambigu dan melakukan baca ulang raw, tetapi jendela antara baca dan delete tetap terbuka.

**Mitigasi/biaya:** hindari pekerjaan manual yang memicu digest bersamaan dengan cron bila dapat dikoordinasikan dan pantau ringkasan kegagalan; pengurangan peluang saja, tidak menjamin keamanan. Solusi nyata perlu perubahan model penulisan/cleanup dan koordinasi atomik; perlu persetujuan perilaku, rencana kompatibilitas, tes dan pengukuran tambahan KV/layanan. Penambahan reread saja tetap memiliki jendela race.

### P1 — rekonsiliasi indeks digest

**Lokasi/resource:** `Xn` `14-legacy-t.js:59–69` menulis `digest:<email>` lalu RMW `digestidx`; `Qn` `:159–174` membaca ulang indeks dan menulis daftar hasil rekonsiliasi. Keduanya adalah operasi terpisah tanpa transaksi. Gagal menulis indeks setelah digest berhasil dapat meninggalkan entri yatim hingga enqueue berikutnya untuk penerima atau TTL tujuh hari (`test-notif-integrity.mjs` D06–D09).

**Bukti dan batas:** R14/R15 mempertahankan penerima baru dan pesan forum dalam urutan yang diuji. Penulisan lain di antara pembacaan ulang dan penulisan indeks masih dapat tertimpa: **risiko yang diturunkan dari kode, belum direproduksi sebagai skenario spesifik pada bukti yang diperiksa**. Dampaknya digest ada tetapi tidak terjadwal sampai diindeks ulang atau kedaluwarsa. MCFITUR-35A mempertahankan indeks saat pembacaan gagal/rusak; MCFITUR-37A menggabungkan indeks terbaru yang terlihat, bukan operasi atomik.

**Mitigasi/biaya:** awasi `digestIdxReadFail`/`digestIdxWriteFail` secara agregat; penulisan yang saling menimpa dapat sukses tanpa counter error. Rekonsiliasi manual hanya lewat prosedur yang disetujui pemilik, tanpa mengubah data produksi untuk pengujian. Desain indeks/antrean yang dapat dipulihkan memerlukan evaluasi volume, biaya baca/list/tulis dan penyimpanan serta persetujuan sebelum perubahan; belum ada estimasi terukur.

### P1 — cron digest tumpang tindih

**Lokasi/resource:** scheduler `src/legacy/29-default-handler-Hc.js` memanggil `Qn`; `14-legacy-t.js:80–154` membaca `digestidx`/`digest:<email>`, mengirim, lalu cleanup. Dua invocation dapat membaca snapshot yang sama sebelum salah satu selesai dan keduanya mengirim. Tidak ada koordinasi lintas invocation; kirim sebelum hapus melindungi dari kehilangan saat gagal tetapi membiarkan duplikat pada interupsi/overlap.

**Bukti/dampak:** R24 pada `digest-reliability.mjs:406–412` menjalankan dua cron paralel di mock dan menemukan setidaknya satu penerima dengan dua email; R23 berurutan tidak menggandakan dalam kondisi uji. Dampak email duplikat; realitas jadwal dan overlap produksi belum diukur. Hindari pemicu manual bersamaan dengan jadwal dan koordinasikan operator; ini bukan lock. Koordinasi kuat bersama desain idempotensi pengiriman memerlukan persetujuan dan biaya tambahan; bahkan koordinasi internal tidak menjamin exactly-once ketika hasil Gmail ambigu.

### P2 — `mcDeadline` mengirim ulang / cron bersamaan

**Lokasi/resource:** `src/legacy/34-mc6b-admin-page.js:367–386,432–475`; kunci `dl:<stage>:<task-id>:<email>`. Fungsi membaca penanda, mengelompokkan item, memanggil `Ze`, lalu hanya setelah hasil dianggap tidak gagal mengirim notifikasi dan menulis penanda TTL 10 hari. Panggilan bersamaan dapat sama-sama melihat penanda kosong dan mengirim; ini **risiko dari review kode, belum direproduksi khusus `mcDeadline`**. Penanda yang eventual-consistent juga tidak menjadi lock.

MCFITUR-37 `EMAIL-DELIVERY-ANALYSIS.md` §4–6 dan tes `email-delivery.mjs` E12/R04 mendemonstrasikan duplikat fallback batch ambigu secara umum; analisis mengidentifikasi kemungkinan retry per jam `h6` bila hasil tidak pasti dilaporkan gagal. Itu bukan reproduksi end-to-end `mcDeadline`. Dampak: penerima mungkin mendapat pengingat lebih dari sekali, termasuk pada retry atau overlap; menulis penanda sebelum pengiriman akan menukar risiko itu dengan kemungkinan pesan hilang dan memerlukan keputusan owner.

**Mitigasi/biaya:** koordinasikan pemicu manual dan catat laporan duplikat tanpa data pribadi; tidak mengubah jadwal. Sebelum perubahan otomatis, sepakati trade-off hilang/duplikat, ukur workload, buat mock dengan dua cron dan hasil ambigu. Koordinasi kuat atau penyimpanan status baru mempunyai biaya dan persyaratan persetujuan; idempotensi Gmail end-to-end belum dibuktikan.

## Roadmap dan biaya

1. **Sebelum handover, konservatif:** jelaskan risiko P0 kepada koordinator; atur giliran edit proyek yang sama, verifikasi ulang pesan/tugas penting, catat dan eskalasi perbedaan. Atur satu operator untuk tindakan manual sekitar jadwal cron; pantau ringkasan agregat yang sudah ada. Tidak ada jaminan mencegah kehilangan; tambahan biaya utama adalah waktu manusia, tanpa perubahan sistem atau operasi KV baru yang diwajibkan.
2. **Jangka menengah, desain dan uji:** prioritaskan integritas `proj:*`, lalu digest/notifikasi dan deduplikasi cron. Gunakan uji barrier dan fault injection offline untuk mengukur usulan, tentukan target freshness, recovery dan izin. Evaluasi pemisahan record dan deteksi konflik, tetapi pemisahan saja tidak menyediakan penulisan kondisional. Pertahankan format lama/rollback dan dapatkan persetujuan sebelum perubahan data, API, jadwal, kebijakan email, atau penyimpanan. Estimasi Worker/KV/Notion/Gmail dan biaya migrasi harus dihitung dari desain, saat ini belum tersedia.
3. **Jangka panjang, persetujuan teknologi terpisah:** evaluasi koordinasi strongly consistent (misalnya Durable Objects atau layanan transaksional lain) hanya bila pemilik menyetujui infrastruktur, paket dan model biaya. Bukan rekomendasi untuk langsung menambah produk; Notion tetap database utama untuk data yang dikelolanya. Selidiki idempotensi penerima dan perilaku hasil ambigu secara eksplisit; tidak menjanjikan exactly-once lintas KV dan Gmail.

## Persiapan MCFITUR-39

Build `scripts/build.mjs` menggabungkan fragmen `src/legacy/manifest.json` secara berurutan; fragmen ini bukan ES module independen. Kandidat awal paling kecil: **pisahkan batas fragmen tepat sebelum dan sesudah fungsi murni `mcPjU`** (`src/legacy/15-mcpj-project-helpers.js:1–6`) dengan byte fungsi, urutan, newline dan semua pemanggil tetap persis. Fungsi bergantung pada input `u` dan built-in, tidak memakai global mutable, KV, Notion atau API luar. Ini adalah pemisahan fragmen untuk membangun batas, bukan migrasi module ES yang mengubah semantik.

Alternatif berikutnya: `mcPjAsg` (`15-mcpj-project-helpers.js:22–25`), juga memakai input dan built-in; atau helper `mcXUrl` (`16-mc18-project-workpackage.js:18`), setelah audit dependensi dan batas byte. Jangan memulai dari `mcPjL` (memakai `nt`/`Ra`) atau `Qn`/handler proyek yang menggabungkan state, jaringan dan logika bisnis. Pada fase terpisah yang disetujui: simpan rollback Git, pertahankan fragmen historis/baseline, ubah hanya build manifest dan fragmen yang diperlukan, bandingkan byte serta SHA-256 artifact sebelum/sesudah, jalankan verifikasi wajib sesuai kebijakan dan regression terkait. Pemisahan fisik sendiri tidak membuktikan independensi module; perubahan manifest dan urutan memerlukan review.

## Handover dan status

Serahkan register P0/P1 ini bersama batas bukti kepada koordinator dan developer; prioritaskan pengecekan perubahan proyek penting menjelang 10 Desember 2026. Sampaikan bahwa tidak ada tindakan yang memastikan KV aman dari race. CH-01 tetap menunggu browser UAT; MCFITUR-35B tetap deferred. Jangan ubah akses atau jadwal, jangan melakukan tes beban/data produksi, dan jangan menyatakan persoalan telah selesai tanpa tes relevan serta persetujuan. Untuk rollback analisis dokumentasi, buang atau revert hanya dua perubahan dokumentasi ini sesuai alur Git yang disetujui; tidak ada perubahan runtime atau data.
