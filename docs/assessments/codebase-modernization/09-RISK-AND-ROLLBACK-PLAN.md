# Risiko dan rollback

Untuk perubahan kode, catat acuan versi sebelumnya dan verifikasi kompatibilitas menggunakan prosedur rilis yang disetujui. Untuk perubahan data yang kelak disetujui, tentukan tanggung jawab penulisan, rekonsiliasi, dan uji pemulihan sebelum cutover.

MCFITUR-62 melibatkan konten Notion, metadata KV, dan indeks turunan. Verifikasi pemulihan perlu memeriksa tiap komponen, tautan halaman historis, dan konsistensi daftar. UAT, versi aktif, serta referensi rollback diverifikasi dalam kesiapan rilis.

## Urutan migrasi D1

1. Verifikasi satu kelompok data dan writer saat ini. Setujui data yang boleh diekspor, bidang publik, masa retensi, pemilik, downtime dan RPO/RTO. Buat skema SQL berversi dan uji repository dengan fixture lokal.
2. Setelah persetujuan remote, ekspor snapshot konsisten dengan watermark. Normalisasi ID dan tipe tanpa mengubah referensi lama. Backfill satu arah, gunakan upsert dengan versi sumber, checkpoint kecil yang bisa diulang, dan rekonsiliasi jumlah, field, digest, orphan dan tombstone. Buat antrean review untuk item ambigu.
3. Jalankan shadow read terbatas dan bandingkan bentuk respons, otorisasi, urutan dan fallback. Pembaca produksi tetap pada sumber lama sampai parity, biaya dan recovery disetujui. Hentikan shadow jika mismatch atau quota melampaui target.
4. Pindahkan read per slice di bawah kontrol konfigurasi yang disetujui. Untuk read-only, sumber asli tetap menulis, dan rollback mengembalikan pembaca ke sumber itu. Candidate pertama adalah proyeksi **program pilihan publik landing**. Ambil hanya field publik yang disetujui, pisahkan override proyek, dan pastikan ID stabil serta writer dapat ditelusuri. Pilih slice lain bila pemisahan ini belum dapat dibuktikan.
5. Pindahkan write dalam jendela perubahan yang disetujui. Bekukan writer lama, selesaikan delta snapshot dan verifikasi, lalu aktifkan D1 sebagai writer tunggal. Pastikan backend, editor luar aplikasi, dan job sepakat siapa yang boleh menulis. Gunakan batch D1 untuk perubahan atomik dalam satu database dan checkpoint untuk efek di penyimpanan lain. Hindari sinkronisasi dua arah otomatis.
6. Sebelum rollback write, bekukan writer D1, amankan delta berurutan setelah cutover dan rekonsiliasi perubahan serta penghapusan. Replay idempotent hanya ke tujuan yang disetujui, uji jumlah dan konflik, lalu alihkan writer. Jika replay ke legacy tidak aman, lanjutkan pemulihan di D1 sambil menjaga bukti write. Efek Google, Zoom, dan email perlu rekonsiliasi tersendiri. Lepas dependensi legacy setelah verifikasi dan persetujuan.

Time Travel tersedia tujuh hari pada Free dengan granularity satu menit dan batas 10 restore per 10 menit per database. Restore berlaku untuk database, dapat membatalkan query berjalan dan memerlukan koordinasi dengan kelompok data lain. Rekam bookmark serta delta pasca-cutover sebelum restore. Uji recovery dan ekspor yang sesuai retensi. Pisahkan rollback data dari rollback versi Worker. [Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/) · [D1 limits](https://developers.cloudflare.com/d1/platform/limits/)
