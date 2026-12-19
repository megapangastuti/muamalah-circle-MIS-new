# Arsitektur tujuan

Pisahkan alur per fitur secara bertahap dalam satu Worker. Pertahankan kontrak HTTP, tampilan, integrasi, dan alur rilis. Gunakan pemetaan output dan akses data yang kecil pada fitur terpilih. Pisahkan aset frontend melalui perubahan terukur dan tes kompatibilitas.

Pilot pertama adalah `PublishedProjects.list`. Karakterisasi proyeksi publik, penyaringan, urutan, batas hasil, fallback, dan cache. Ekstraksi pertama dapat memakai helper yang sudah terintegrasi dan mempertahankan input build yang berlaku. ARCH-03A dan MCFITUR-42B tetap ditunda.
