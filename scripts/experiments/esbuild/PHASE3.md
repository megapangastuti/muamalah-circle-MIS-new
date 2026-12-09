# MCFITUR-41 fase 3 — analisis dan pengujian eksperimen

## Analisis artefak

Artefak pemilik: produksi 1.373.610 byte (`2b72af78…`), eksperimen 1.323.347 byte (`944e47ea…`), selisih −50.263 byte dan perbedaan pertama offset 1. Provenance mencatat esbuild 0.28.2 dan Node v24.14.0. Hasil fase sebelumnya yang dilaporkan pemilik: determinisme satu mesin, export, integrasi modul, urutan gabungan, rute dan aset lulus. Itu belum mencakup perilaku aplikasi secara menyeluruh.

Pemeriksaan teks artefak: deklarasi `mcPjU` pindah dari baris 4150 ke baris 2, sebelum kode legacy. Fungsinya saat ini tidak memiliki efek samping tingkat modul; pemindahan tetap merupakan perubahan urutan evaluasi. Penggabungan deklarasi `var`, format, tanda baca dan literal berubah; `!0` menjadi `true`, dan escape Unicode dalam string menjadi karakter UTF-8. Penggantian nama lokal terlihat, misalnya `x` menjadi `x2` pada satu pemanggil. Nama `mcPjU`, `Hc` dan `Ze` tetap terlihat. Pencarian deklarasi tingkat-baris menemukan 350 nama fungsi pada masing-masing artefak, tanpa perbedaan nama dalam himpunan tersebut; ini bukan analisis parser atau semua binding/closure. Pencarian tekstual tidak menemukan `eval(` atau `new Function(`, tetapi bukan bukti ketiadaan referensi dinamis atau perubahan `.name`. Jangan menyimpulkan bahwa seluruh perubahan string, regex, cakupan atau closure identik secara semantik. Isi terkompresi lima aset telah diuji pada fase sebelumnya menurut hasil pemilik, bukan diperiksa lagi oleh fase ini.

State mutable dan closure legacy masih tergabung dalam satu modul, tetapi esbuild dapat menulis ulang struktur sintaks dan nama lokal. Kedua export dan keberadaan handler scheduled sudah dilaporkan lulus fase sebelumnya; efek cron, autentikasi, KV dan integrasi harus dinilai lewat skenario fase ini. Analisis statis tidak membuktikan seluruh inisialisasi, callback, `.name`, regex, atau kompatibilitas workerd.

## Jalankan di PowerShell dari root repository

**Hasil pemilik, 9 Desember 2026:** laporan `phase3-differential.json` memuat 13 skenario PASS / 0 FAIL; laporan `phase3-workerd.json` memuat PASS, preflight PASS, seed sintetis, 0 unexpected application egress, lima rute aset 200 dan `/api/me` anonim 401. Pemilik melaporkan exit code 0 untuk keduanya. Kedua laporan menunjuk artefak eksperimen `944e47ea6ecccd8427219754c80ff5ab2d78bdab54c3d05ef02ec593f4dcd191`; 10 hash input tes pada masing-masing laporan cocok dengan file saat ditinjau. Laporan diferensial juga menunjuk artefak produksi `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`. Waktu modifikasi laporan sesudah pembuatan artefak konsisten dengan run pemilik, tetapi laporan tidak memiliki run ID/timestamp internal atau exit code; status proses berasal dari pemilik dan laporan lama tidak boleh diterima hanya karena masih ada.

Review harness: sejumlah skenario membandingkan hasil secara mendalam tanpa assertion bahwa hasil bisnisnya benar. Simulasi 401 Gmail hanya memastikan panggilan Gmail berikutnya, belum membuktikan refresh token; skenario quota memakai respons 429 generik, belum membuktikan setiap klasifikasi quota Google. Request dan KV yang dicatat hanya yang melewati mock, dan hasil workerd hanya mengukur egress yang terlihat oleh guard. Pembacaan body diferensial memakai teks, sehingga tidak menggantikan pemeriksaan byte aset fase awal. CI di masa depan harus menghapus laporan eksperimen lama di awal setiap job dan memeriksa exit code sebelum menerima output baru.

```powershell
node scripts/experiments/esbuild/differential.mjs
node scripts/experiments/esbuild/workerd.mjs
```

Keduanya menggunakan artefak yang sudah ada dan menolak hash/provenance yang tidak sesuai sumber dan input PoC saat ini; keduanya tidak membangun artefak. `differential.mjs` memuat salinan byte identik di `tmp/esbuild-poc/`, memakai fixture MCFITUR-33 dengan KV dan jaringan sintetis, clock tetap, UUID dan random deterministik. Tiap skenario menggunakan instance modul, state KV dan network yang baru. Ia membandingkan status, header, payload, log KV, isi KV, request eksternal, timer dan log; error atau request ke host yang tidak dimock menggagalkan. Cakupan meliputi anonim, sesi rusak/kedaluwarsa, anggota/bukan anggota, tugas, forum, riwayat notifikasi, kegagalan baca/tulis KV, antrean digest, cron, kesalahan dan kuota Gmail, serta respons 401 Gmail yang memicu percobaan berikutnya. Skenario Gmail gagal bila mock Gmail tidak tercapai; percobaan 401 memeriksa ada panggilan lanjutan, bukan membuktikan refresh token secara menyeluruh. Kesetaraan bukan bukti kebenaran; hanya sebagian kasus memiliki assertion perilaku eksplisit.

`workerd.mjs` menjalankan byte bundle melalui wrapper `entry.mjs`, policy, Network Guard, pemeriksa konfigurasi, dan preflight/canary local-dev yang ada. Application gate tetap tertutup sampai preflight lulus, terikat hanya loopback, memakai mock dan KV sintetis terpisah, tanpa binding remote; proses berhenti setelah pemeriksaan. Versi kompatibilitas lokal `2026-12-01` dan tanpa flags: konfigurasi produksi tidak diketahui. Hasil `/api/me` anonim dan aset dasar diperiksa; wrapper memblokir service worker dan tidak menjalankan scheduled. Keterbatasan local-dev yang sudah terdokumentasi: workerd internal DNS/UDP dan egress kontinu belum terbukti sepenuhnya. Jangan jalankan dengan kredensial Cloudflare di environment atau data produksi.

Output: `phase3-differential.json` dan `phase3-workerd.json` di `tmp/esbuild-poc/`. Harapkan kedua proses exit 0; setiap skenario diferensial PASS, preflight PASS, unexpected outbound 0, endpoint dasar 200 dan `/api/me` anonim 401. Jika gagal, catat pesan dan jangan mengasumsikan penyebabnya. File hasil lama dapat tersisa jika skrip gagal sebelum menulis hasil: cocokkan hash, waktu eksekusi dan exit code, jangan gunakan file lama sebagai bukti run terbaru.

## Regresi yang ada

- `test-regression.mjs`, `test-resources.mjs`, `test-known-issues.mjs`, `test-polling.mjs`, dan `test-notif-integrity.mjs` menerima `MC34_DIST`, tetapi menulis evidence ke direktori harness yang dipakai gate; menjalankannya langsung akan menimpa bukti produksi di luar scope ini. Pemilihan artefak saja tidak membuatnya terisolasi.
- `test-regression.mjs` memakai anchor format `  Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0 };`; pada bundle deklarasi itu tergabung dalam baris lain. A10 memiliki hook dan mutant dengan anchor string sumber seperti `Ze` dan pola lain; kompatibilitas anchor harus diaudit satu per satu. Jangan melemahkan assertion, menambah divergensi, atau menganggap kegagalan anchor sebagai kegagalan bisnis.
- `test-dist.mjs` membaca `dist/worker.js` secara langsung, sedangkan gate sumber dan historis menguji identitas serta provenance produksi tertentu. Jangan substitusi bundle ke `dist/` atau fixture historis. Fase ini tidak menggantikan gate penuh dan tidak menerbitkan evidence rilis.
- Daftar known issues tetap di `alat-uji/mcfitur34/known-issues.json`: antara lain lost update konkurensi, fallback Gmail, dan polling browser yang masih menunggu verifikasi browser. Perilaku yang sama pada dua artefak bisa mereproduksi bug yang sama; laporkan terpisah, bukan sebagai correctness PASS.

## Reproduksibilitas Windows dan Linux

Gunakan checkout identik dengan LF, Node **v24.14.0**, esbuild **0.28.2**, lockfile sama, dan instalasi lokal yang sudah tersedia; pemasangan dependency atau perubahan CI memerlukan alur persetujuan terpisah. Pastikan provenance produksi valid pada setiap mesin. Pada masing-masing mesin, pemilik menjalankan perintah PowerShell berikut dari root (PowerShell 7 juga dapat digunakan di Linux):

```powershell
node --version
node scripts/experiments/esbuild/build.mjs
node scripts/experiments/esbuild/verify.mjs
node scripts/experiments/esbuild/differential.mjs
node scripts/experiments/esbuild/workerd.mjs
Get-FileHash tmp/esbuild-poc/worker.mjs -Algorithm SHA256
Get-Item tmp/esbuild-poc/worker.mjs | Select-Object Length
Get-FileHash tmp/esbuild-poc/provenance.json -Algorithm SHA256
```

Bandingkan SHA-256, ukuran dan JSON provenance; samakan hasil skenario, bukan waktu, PID atau log platform. Bila versinya berbeda, hasil provenance memang berbeda dan bukan bukti reproduksibilitas. Catat platform, arsitektur, versi Node/esbuild/workerd, output lengkap, exit code dan event preflight tanpa kredensial. Runtime report menyimpan hasil ringkas; versi workerd dapat diperiksa dari lockfile. Hasil lintas platform saat ini belum ada.

**Rekomendasi:** NO-GO untuk mengganti bundler produksi. MCFITUR-42 hanya GO sebagai fase evaluasi terpisah bila pengujian pemilik lulus, setiap perbedaan ditinjau, dan gap regresi/Cloudflare/lintas platform memiliki rencana yang disetujui; hasil fase ini sendiri bukan persetujuan implementasi pipeline produksi.
