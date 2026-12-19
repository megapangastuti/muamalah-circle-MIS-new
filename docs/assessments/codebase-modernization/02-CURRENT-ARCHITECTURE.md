# Arsitektur saat ini

Pada `c87465d`, build merakit 41 fragmen ke satu Worker. Backend menjalankan API, pekerjaan terjadwal, dan halaman dinamis. Frontend vanilla JavaScript, HTML, dan CSS dirakit bersama Worker. Notion dan KV melayani kebutuhan data sesuai fitur.

Pada checkpoint Phase 0, manifest merakit 42 fragmen. MCFITUR-62 menambah halaman dan editor notulensi, pengelolaan penugasan notulen, dan dokumentasi foto. Isi notulensi dan foto ditangani Notion. Metadata aplikasi dan indeks daftar menggunakan KV. Build dan alur rilis tetap satu Worker. Kontrak landing publik dipertahankan dalam delta tersebut.
