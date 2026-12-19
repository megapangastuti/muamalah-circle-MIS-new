# Risiko dan rollback

Untuk perubahan kode, catat acuan versi sebelumnya dan verifikasi kompatibilitas menggunakan prosedur rilis yang disetujui. Untuk perubahan data yang kelak disetujui, tentukan tanggung jawab penulisan, rekonsiliasi, dan uji pemulihan sebelum cutover.

MCFITUR-62 melibatkan konten Notion, metadata KV, dan indeks turunan. Verifikasi pemulihan perlu memeriksa tiap komponen, tautan halaman historis, dan konsistensi daftar. UAT, versi aktif, serta referensi rollback diverifikasi dalam kesiapan rilis.
