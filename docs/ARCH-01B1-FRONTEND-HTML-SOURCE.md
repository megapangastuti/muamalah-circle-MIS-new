# ARCH-01B.1 — Sumber HTML frontend

`src/frontend/index.html` adalah satu-satunya sumber editable untuk shell Jn. Ekstraksi mempertahankan 1.106 byte HTML asli, URL aset, urutan stylesheet dan script, serta respons Worker untuk / dan /index.html. CSS, JavaScript browser, routing Static Assets, dan perubahan deployment ditunda ke tugas terpisah.

## Build dan provenance

- Manifest menempatkan HTML di slot Jn yang sama. Fragmen gzip terpisah dihapus.
- `discoverBuildInputs()` di `scripts/source-policy.mjs` membaca byte HTML mentah sebagai input aktual. Path dan byte tersebut masuk ke digest sumber dan candidate evidence. HTML yang hilang atau tidak terbaca menghentikan discovery.
- `assembleBuildFragment()` menghasilkan deklarasi Jn di memori dengan gzip level 9 dan marker OS gzip 3 seperti blob lama. Builder Worker, builder esbuild, dan verifikasi ukuran assembly memakai fungsi yang sama. Node/zlib yang berbeda dapat menghasilkan stream DEFLATE berbeda walaupun HTML sama. Bandingkan seluruh byte artefak di Linux dan Windows sebelum integrasi dan selidiki perbedaan sebelum mempertimbangkan pin baru.

## Checkpoint dan bukti lokal

Checkpoint beku `3c80c2eee5cbc798515a731a80e03fce141a9566`, tree `8d805c636de81f37b905af4e694d983b9ff5ab5b`, berbasis development `24d2627`.
- Windows lokal Node 24.14.0, zlib 1.3.1-e00f703, esbuild 0.28.2. Round-trip Jn menghasilkan gzip 531 byte dan deklarasi Jn yang identik.
- Worker 1.532.077 byte, SHA-256 `8bf85b5a036e740b5d226b0a240598f321ffc9d82ffa6de2a9493d4b53061bdb`. Esbuild 1.456.100 byte, SHA-256 `53cb9bb78f1c37ec055ea5ef07e6a005b269a0f2b60579b41b4cab4beeefc9f4`.
- Bukti checkpoint mencakup unit 35/35, candidate evidence 71/71, Worker aktif 22/22, verifikasi esbuild, H/A 15 PASS dengan P1 tidak berlaku setelah G5, dan 28/28 suite fitur. Parity tujuh request memeriksa status, header, body, dan resource. Pada masing-masing versi tercatat tujuh request Worker, tiga baca KV, serta nol mutasi KV dan panggilan Notion/eksternal.
- `alat-uji/frontend/test-html-source-parity.mjs <baseline-worker>` menyimpan bukti migrasi yang memakai artefak pembanding. Registry wajib mempertahankan unit untuk packaging, input hilang, discovery dan freshness, serta A3 untuk kontrak HTTP aset. Perubahan HTML yang sah tetap dapat diuji terhadap kontrak aktif.

Cross-review teknis Claude menemukan fixture smoke hanya menyalin `src/legacy/`, sehingga prepare menolak fixture akibat HTML hilang. Snapshot immutability juga hanya meliputi direktori lama. Remediasi menyalin seluruh `src/` ke direktori fixture sementara dan memeriksa daftar serta digest source secara rekursif pada kedua fase. Network Guard dan skenario smoke tetap berlaku. Jalankan `node scripts/build.mjs` lalu `npm --prefix alat-uji/local-dev run smoke` dari root.

## Penerimaan dan rollback

- **Smoke browser nyata — NOT RUN.** Jalankan `npm --prefix alat-uji/local-dev run dev` setelah build. Buka URL loopback yang dicetak launcher. Cek / dan /index.html, urutan CSS lalu script, landing anonim, serta login sintetis lewat /__dev/ sampai dashboard. Periksa console dan Network. Gunakan fixture sintetis dan pertahankan Network Guard.
- Hosted regression, experimental esbuild, dan candidate evidence harus diverifikasi pada tree integrasi draft PR. Cocokkan hash dan ukuran Worker/esbuild di Linux dan Windows dengan pin yang berlaku.
- Review teknis manusia dan verifikasi produksi merupakan proses terpisah. Dokumen ini mencatat bukti teknis lokal.
- Rollback dengan mengembalikan ekstraksi dan remediasi tooling bersama, lalu rebuild dan verifikasi provenance. Pin baseline berlaku jika artefak kembali cocok.

## Hasil remediasi local-dev

Smoke otomatis Windows lulus dengan exit 0. Fase 1: 83 PASS, 0 FAIL, 2 NOT VERIFIED (visibilitas socket dari OS dan observasi DNS/UDP internal berkelanjutan). Fase 2: 60 PASS, 0 FAIL, 1 NOT VERIFIED (alur tulis Calendar/Zoom). Kedua pemeriksaan immutability G1 dan A52 lulus untuk seluruh source. Unit 35/35, verifikasi Worker aktif 22/22, dan verifikasi esbuild diulang dengan hash serta ukuran yang sama. Gate penuh lokal dari checkpoint berlaku untuk input yang sama; perubahan smoke berada di luar gate tersebut.

Untuk mendiagnosis laporan startup Windows, baseline dan kandidat dijalankan di snapshot terpisah menggunakan dependency yang sama (Node 24.14.0/libuv 1.51.0, npm 11.21.3, Wrangler 4.171.0, Miniflare 5.20261201.0-beta dan workerd 1.20261201.1). Keduanya mencapai 5/5 pada port loopback bebas dan /__dev/ mengembalikan HTTP 200. Konflik port sintetis ditolak pada tahap 2/5 tanpa request ke listener pembanding. Empat kegagalan preflight dan assertion libuv tidak terulang. Laporan menempatkan assertion setelah penolakan preflight, sehingga kegagalan cleanup merupakan kemungkinan yang masih perlu diverifikasi di mesin yang terdampak. Port 8787 sedang dipakai pada mesin verifikasi. Pilih port bebas melalui `npm.cmd --prefix alat-uji/local-dev run dev -- --port 8791` setelah memastikan port tersebut tersedia. Tidak ada perubahan pada launcher maupun Network Guard.
