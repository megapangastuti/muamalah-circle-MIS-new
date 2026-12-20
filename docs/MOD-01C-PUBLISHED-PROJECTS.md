# MOD-01C · Modul proyeksi Published Projects

Proyeksi publik dipindahkan dari `src/legacy/24-mc23-mc27-sections.js` ke modul ES `src/legacy/24-published-projects-projection.js`. Modul menerima daftar proyek, daftar override, tanggal WIB dalam format YYYY-MM-DD, serta dua helper murni yang sudah dipakai sebelumnya. Hasilnya adalah daftar DTO publik terurut yang dibatasi hingga 40 item. Modul dapat diimpor langsung dan tidak mengakses clock, KV, Notion, atau network.

`mc26Proj` tetap membaca override dan proyek, membentuk tanggal WIB, serta memasok helper pemotongan teks dan klasifikasi proyek publik. Kurasi program, route, cache, dan invalidasi tetap berada di orchestration lama.

Manifest bagian build menempatkan modul sebelum fragmen orchestration. Kedua jalur build menghapus satu deklarasi export pada batas assembly sehingga output tetap satu Worker. Provenance menghitung byte input asli, termasuk export modul. Manifest baseline dan snapshot historis tetap utuh. Nama fragmen .js memenuhi kontrak pengumpul bukti CI-03A. Tes lokal Node 24 mengimpor modul ES dari file .js dan dapat menampilkan peringatan autodeteksi format. Konfigurasi tipe paket repositori tetap sama.

Bukti lokal mencakup tes modul langsung, delapan skenario karakterisasi, serta parity HTTP, cache, dan metrik request untuk tiga fixture terhadap development ee7651a. Worker dan bundle esbuild dapat dibangun ulang secara deterministik. Identitas kandidat berbeda dari pin yang berlaku dan memerlukan review artefak terpisah sebelum integrasi.

Rollback dilakukan dengan mengembalikan pemindahan proyeksi, entri manifest, penyesuaian assembly, dan impor tes dalam satu perubahan, lalu membangun ulang dan memverifikasi artefak baseline.

MOD-02 diusulkan untuk abstraksi repository terbatas setelah modul ini direview. Pembacaan Notion dan KV masih ditangani orchestration legacy.

## Kontrak discovery build untuk CI-03A.1

`discoverBuildInputs(fragmentDir)` di `scripts/source-policy.mjs` mengembalikan `{ manifest, fragments, source }`. Gunakan `fragmentDir` yang menunjuk ke `src/legacy` atau direktori fixture historis terisolasi. `manifest` memuat `path` dan `bytes`. Setiap entri `fragments` memuat `name`, `path`, dan byte sumber asli. Path dinormalisasi menjadi path relatif repo dengan garis miring maju. Manifest menentukan urutan; file yang tidak tercantum bukan input Worker.

`source` memuat digest manifest, jumlah fragmen, dan digest fragmen terurut. Rekaman meliputi modul baru dan fragmen yang mendefinisikan helper yang dipakai. Worker, esbuild, dan pemeriksaan freshness menggunakan discovery yang sama. Untuk menyusun Worker, kedua jalur build memanggil `assembleFragment(name, bytes)` setelah discovery. Digest provenance memakai byte sebelum transform. Esbuild menambahkan input toolchain dan lockfile pada inventarisnya setelah daftar input Worker.

CI-03A.1 dapat memakai `[manifest, ...fragments]` sebagai daftar input Worker dan menambahkan input tooling yang sudah menjadi tanggung jawabnya. Urutan integrasi: CI-03A.1 (PR #117, sudah merge) → verifikasi kompatibilitas gabungan di branch `integration/mod-01c-candidate-evidence` → integrasi MOD-01C setelah review dan persetujuan pin. Di branch integrasi, `candidate-evidence.mjs` memakai `discoverBuildInputs()` ini sebagai satu-satunya sumber daftar input aplikasi dan menambahkan `scripts/verify-artifact.mjs` ke input tooling; commit MOD-01C asli (`784216c`) sendiri tidak mengubah file CI-03A. Modul tetap berada di `src/legacy/`; pemisahan ke `src/backend/` belum dilakukan.


## Hasil verifikasi lokal

Gate H/A mencatat 15 PASS, 0 FAIL, 0 NOT RUN, dan 1 NOT APPLICABLE (P1 setelah aktivasi G5). A6 mencatat 101 assertion lulus. Seluruh 22 suite fitur terdaftar lulus. Penanda akhir pada inspeksi sumber MCFITUR-45 memakai deklarasi mc26Proj yang tetap berada tepat setelah cakupan tim yang diperiksa. Ketiga assertion landing-team dipertahankan.

Verifikasi integrasi perlu diulang pada tree gabungan setelah CI-03A.1. Bukti determinisme lokal menggunakan Windows, Node 24.14.0, dan esbuild 0.28.2. Pencocokan kandidat di Linux dan Windows hosted serta persetujuan pin tetap menjadi syarat integrasi.
