# Penilaian kesiapan migrasi data

Skor kesiapan historis **39%** pada `c87465d`, dengan keyakinan sedang. Tahapan persiapan mencakup inventaris data dan relasi yang disetujui, kepemilikan penulisan, pemetaan ID, uji parity, dan pemulihan di lingkungan uji.

MCFITUR-62 menambah hubungan antara konten notulensi di Notion dan metadata serta indeks di KV. D1 adalah target relasional bertahap. Notion dan KV memegang kepemilikan saat ini sampai cutover per kelompok disetujui. Mulai dengan satu D1. Pertahankan KV untuk cache, sesi, konfigurasi dan kompatibilitas legacy.

## Batas Cloudflare Free

Kolom anggaran menggunakan 70% sebagai ambang operasi yang diusulkan. Batas akun berlaku bersama dengan penggunaan aplikasi lain.

| Ukuran | Batas Free | Anggaran 70% |
|---|---:|---:|
| Worker invocation HTTP / hari | 100.000 | 70.000 |
| CPU Worker per invocation Free | 10 ms | 7 ms sasaran jalur umum |
| Subrequest per invocation | 50 umum, 1.000 internal menurut tabel Workers, 6 koneksi yang menunggu header secara serentak | 35 umum, 700 internal, kendalikan fan-out |
| D1 baca / tulis baris per hari | 5.000.000 / 100.000 | 3.500.000 / 70.000 |
| D1 ukuran per database / penyimpanan akun / database per akun | 500 MB / 5 GB / 10 | 350 MB / 3,5 GB / 7. Rencana awal 1 database. |
| D1 query per Worker invocation | 50, satu `batch()` dihitung satu untuk batas ini | 35 |
| KV baca / tulis per hari | 100.000 / 1.000 | 70.000 / 700 |
| KV delete / list per hari, masing-masing | 1.000 | 700 |
| KV penyimpanan akun | 1 GB, maksimum 1 tulis/detik pada kunci yang sama | 700 MB, hindari kunci panas |

Batas D1 juga mencakup 100 parameter bind dan 100 KB SQL per statement, 100 kolom tabel atau hasil, 2 MB per baris/nilai, 5 term `SELECT` majemuk, 50 MB hasil dan 30 detik per query. Batas per statement tetap berlaku di dalam batch. Hitungan baris mencakup scan, pemeliharaan indeks dan pekerjaan DDL. Batasi batch berdasarkan waktu, parameter, baris dan hasil aktual.

[Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [D1 limits](https://developers.cloudflare.com/d1/platform/limits/) · [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) · [KV limits](https://developers.cloudflare.com/kv/platform/limits/) · [KV pricing](https://developers.cloudflare.com/kv/platform/pricing/)

## Model kapasitas pertama

Asumsi perencanaan, dengan dasar kode dan bukti regresi untuk cadence. Angka trafik dan campuran endpoint perlu divalidasi di produksi. Hitung permintaan yang mencapai Worker berdasarkan tab aktif, waktu fitur terbuka dan interval masing-masing. Aset yang dilayani langsung oleh Static Assets bebas kuota invocation. Aset yang masih lewat Worker masuk hitungan.

| Komponen | Skenario ilustratif per hari |
|---|---|
| Pengguna | 28 DAU, 14 aktif bersamaan pada skenario biasa dan 28 pada stress. Normal satu tab, 90 menit per pengguna. Dua sesi per pengguna dengan 12 request pembuka per sesi dan 20 request aksi manual total. |
| Polling | 45 notifikasi pada 120 detik, hingga 90 ping pada 60 detik, 20 poll forum selama 15 menit pada 45 detik, 30 poll Hari H selama 10 menit pada 20 detik. Cadence mengikuti lifecycle dan flag produk. Hitungan ping adalah allowance, bukan jumlah tulis presence. |
| Worker | 28 × (24 + 20 + 45 + 90 + 20 + 30) + 500 request publik/retry = **6.912 HTTP**. Catat cron terpisah, dengan asumsi 24 invocation untuk jadwal per jam ditambah 1 untuk jadwal harian dan satu untuk tiap backup terjadwal yang aktif. Stress envelope 28 × 2 tab × (120 + 240 + 320 + 720) + 1.232 pembuka/aksi + 500 publik/retry = **80.132 HTTP** dengan semua poll aktif empat jam. Skenario sengaja konservatif dan melampaui budget internal. |
| Notion | Asumsi 15% HTTP memanggil Notion, rata-rata dua API call pada request tersebut, ditambah allowance 200 untuk job, sekitar **2.274 API call**. Fit ulang dengan hit/miss ACL, pagination, fan-out job dan retry. |
| KV | Asumsi rata-rata 2 baca per HTTP + 200 dari job sekitar **14.024 baca**. Asumsi 6 aksi tulis per pengguna, 2 key per aksi, ditambah 200 housekeeping/notifikasi sekitar **536 tulis**. Jika tiap poll forum normal menulis satu key tambahan, estimasi menjadi **1.096 tulis**. Hindari menghitung poll sebagai tulis tanpa bukti path. |
| D1 pilot | 500 baca dan 100 pembanding shadow per hari × maksimal asumsi 40 baris dipindai = **24.000 rows read**. Hingga 20 perubahan sumber × estimasi 3 baris tulis per item, termasuk indeks, = **60 rows written**. Konsumen D1 boleh read-only walau backfill dan refresh mengonsumsi tulis. |
| Penyimpanan dan backfill | Contoh untuk kelompok lanjutan 10.000 baris × 1,5 KiB + 40% overhead indeks ≈ **20,5 MiB**. Penambahan 2.000 baris/bulan ≈ **4,1 MiB/bulan** sebelum retensi. Backfill 10.000 item × 3 estimasi tulis = **30.000 rows written** dengan contoh rekonsiliasi 20.000 rows read. Ukur ulang SQLite page overhead, indeks, alias ID, dan jurnal. Mulai chunk kecil dengan pembatas laju dan checkpoint. |

Bukti ukur yang tersedia adalah mock. Detail proyek cold pada fixture memakai 1 Notion dan 6 baca KV, sedangkan warm memakai 0 Notion dan 1 baca KV. Angka itu menunjukkan variasi per jalur dan tidak dipakai sebagai rata-rata produksi. Model mendukung eksperimen Free Plan tetapi belum membuktikan kapasitas produksi. Batas terdekat dalam model adalah KV tulis dan pola multi-tab Worker, disusul burst per invocation.

Metrik yang diperlukan mencakup Worker HTTP dan cron aktual, request per endpoint dan jam, p95/p99 CPU serta subrequest dan error, lalu lintas langsung Static Assets, DAU agregat, tab bersamaan dan durasi fitur, KV read/write/delete/list per namespace, ukuran dan kegagalan key panas, API Notion per panggilan dan retry dari observabilitas yang disetujui, serta D1 Row Metrics, `meta`, latency, storage, overload dan konsumsi akun lain setelah pilot disetujui. Dapatkan 7–14 hari representatif dan satu hari event. Angka Notion/DAU per fitur dapat membutuhkan metrik aplikasi atau penyedia tambahan.

Pada batas harian D1, query ditolak, dan pada batas storage operasi pertumbuhan terhambat. Pada batas KV, operasi terkait gagal. Worker dapat berhenti melayani melalui error kuota. Hentikan backfill dan shadow lebih dulu saat anggaran terancam. Gunakan fallback hanya ke sumber otoritatif yang masih sah untuk read pilot. Untuk write setelah cutover, pertahankan satu writer dan laporkan kegagalan dengan jujur. Hitung retry dan pembacaan dashboard/CLI dalam alokasi akun. [Perilaku kuota D1](https://developers.cloudflare.com/d1/platform/pricing/) · [Perilaku kuota KV](https://developers.cloudflare.com/kv/platform/pricing/) · [Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
