# MCFITUR-39A — Pemisahan fragmen helper URL proyek

Persetujuan: `MCFITUR-39A-OWNER-APPROVAL`. Baseline `development` `f13c8e9ca8b681e1617f903a7548f83c486c0e1e` berisi MCFITUR-38 (PR #30 merged; CI hosted sukses). Perubahan ini hanya memisahkan sumber fisik; bukan implementasi ES module independen.

## Batas dan dependensi

Sebelum: `src/legacy/15-mcpj-project-helpers.js` dimulai dengan `function mcPjU(u) {` sampai `}` dan newline berikutnya, tepat sebelum `function mcPjL(h, t) {`. Sesudah: 228 byte awal tersebut berada di `src/legacy/15-mcpj-url.js`; sisa 19.610 byte tetap di `15-mcpj-project-helpers.js`, dimulai oleh `mcPjL`. `src/legacy/manifest.json` build.fragments mencantumkan fragmen URL tepat sebelum fragmen helper yang tersisa; bagian baseline historis tidak berubah. Tidak ada pemformatan, imports, exports, atau perubahan urutan deklarasi.

`mcPjU` mengubah input menjadi string, memangkas spasi, menambah `https://` bila tidak ada awalan skema, memvalidasi bentuk URL HTTP(S), dan membatasi panjang hasil ke 800 karakter; input yang tidak diterima menghasilkan string kosong. Ia memakai argumen, built-in `String`, metode string dan regular expression; tidak membaca global mutable, KV, Notion atau API jaringan. Pemanggil: `mcPjL` dalam fragmen yang sama sebelumnya, handler proyek `18-legacy-os.js:362`, dan `26-legacy-Ss.js:608`. Karena output build tetap satu script global, nama dan cakupan deklarasi tetap sama; urutan build tetap wajib dipertahankan.

## Identitas build

Baseline tersimpan sementara di `tmp/mc39a-baseline/worker.js`. Dua proses build independen menghasilkan 37 fragmen, 1.373.610 byte dan SHA-256 `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`; kedua hasil sama secara biner dengan baseline. Provenance mencatat susunan fragmen baru, bukan susunan lama. Tidak ada perubahan artifact yang disetujui.

Run penuh `2026-12-09T012204036Z-32724`, Node v24.14.0 / zlib 1.3.1-e00f703: **15 PASS / 0 FAIL / 0 NOT RUN / 1 NOT APPLICABLE**, exit 0. H3 666/0/23; A2 22/22 (provenance, sintaks, exports dan determinisme); A4 556 lulus + 11 divergence terdeklarasi, 0 gagal, ekuivalen 10/10; A5 34/34 dan polling 25/25; A9 51/51; A10 131/131 dan 552 cek; A11 41/41. Verifier mencatat 111 input tidak berubah dan tidak ada error policy atau isolasi. Artifact aktif sesudah run dibandingkan langsung dengan baseline dan identik. Provenance source: manifest SHA-256 `250a1db1e4bbcfabb45eb8848a51ca362c8bebcdada451d7ac0d37c6fa817aaa`, 37 fragmen, digest `ac38178a75d5ab862996d0a9a30cc1986e766817c570c4a680fe1ee423cb0068`.

## Instruksi lanjutan

Fragmen tetap berbagi global dan dieksekusi sebagai satu Worker melalui konkatenasi byte; memindahkan fungsi bukan berarti dependensi module sudah terisolasi. Untuk perubahan berikutnya, review pemanggil dan dependensi, urutan manifest, batas byte serta provenance; simpan referensi rollback, bandingkan artifact biner dan jalankan verifikasi wajib sesuai kebijakan. Jangan meregenerasi fragmen historis atau mengubah baseline/dokumentasi divergence. Ekstraksi berikutnya memerlukan cakupan dan persetujuan terpisah.

Rollback setelah integrasi: revert commit ekstraksi terkait dan build kembali; sebelum integrasi, kembalikan hanya perubahan fase ini dari baseline Git yang disetujui. Tidak ada perubahan format data, konfigurasi, UI atau deployment. Risiko konkurensi MCFITUR-38 tetap ada; CH-01 masih browser-pending dan MCFITUR-35B deferred.
