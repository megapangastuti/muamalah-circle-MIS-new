# MCFITUR-42A — verifikasi CI eksperimen

Workflow `esbuild-experimental.yml` berjalan pada setiap pull request dan `workflow_dispatch`, tanpa filter path, terpisah dari `regression.yml`. Matriks Linux dan Windows memakai Node 24.14.0 dan `npm ci` dengan lockfile local-dev (esbuild 0.28.2). Setiap job membangun baseline dan PoC, lalu menjalankan verifikasi awal, diferensial, local workerd, dan tes negatif evidence. Tidak ada deployment, secret produksi, atau `pull_request_target`. Checkout tidak menyimpan kredensial; action dipin ke commit release GitHub. Dependensi dan binary spesifik platform harus tersedia di runner; kegagalan instalasi/runtime menggagalkan job. Biaya menit Actions bergantung paket dan kuota akun; workflow tidak mengubah paket layanan.

`run-ci.mjs` menolak versi yang salah, mengambil lock eksklusif lokal, menghapus hanya laporan hasil eksperimen lama, dan membuat nonce acak. Ia menjalankan subprocess secara berurutan, merekam exit code sebenarnya, mengikat hasil ke run ID/attempt, commit/tree, input, versi, artefak, status skenario dan runtime, serta menolak input yang berubah selama run. Hanya evidence lengkap dan sukses ditulis sebagai `tmp/esbuild-poc/mc42a-evidence.json`; kegagalan setelah inisialisasi dicatat terpisah di `mc42a-failure.json` dan tidak diunggah CI. Exit instalasi `npm ci` adalah status step Actions tersendiri, bukan subprocess runner. Laporan fase 3 lama tidak diterima: file lama dihapus sebelum subprocess dan hasil baru diperiksa bersama exit code dan hash; jangan menjalankan skrip fase 3 lain secara paralel pada direktori output yang sama. Jika proses dihentikan secara paksa sehingga `mc42a.lock` tertinggal, pastikan tidak ada proses verifikasi aktif sebelum menghapus file lock tersebut secara manual.

Job `compare` mengunduh tepat dua metadata dari run dan attempt yang sama, memvalidasi terhadap checkout dan lockfile sendiri, serta menolak platform ganda/hilang, input atau versi berbeda, hash/ukuran berbeda, step gagal, skenario hilang dan preflight/egress salah. Hash yang diharapkan semula dikunci pada baseline MCFITUR-41; perubahan artefak harus ditinjau sebagai perubahan terpisah, bukan diterima otomatis. Hanya metadata dengan identitas dan ringkasan diunggah, tanpa Worker, payload, KV, data personal atau kredensial. Identitas Git dan nonce bukan bukti kriptografis terhadap kode repository yang sengaja memalsukan laporannya; gunakan workflow pada checkout yang direview.

### REL-01 — pembaruan pin yang disetujui

Run PR #43 `48467205897`, attempt 1 dan 2, menolak evidence karena pin statis masih memakai identitas MCFITUR-41, sementara perubahan sumber REL-01 menghasilkan artefak baru. Kedua attempt menghasilkan identitas Worker `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277` (1.374.848 byte) dan bundle eksperimen `9aadaabb5a488f7fabd6e4c72209ee21aa155c02fdabd881eb7a6de2a2e45c7f` (1.324.479 byte), dengan Node v24.14.0 dan esbuild 0.28.2. Evidence final tidak diunggah dan job compare dilewati.

[Persetujuan tambahan manusia](https://github.com/megapangastuti/muamalah-circle-MIS-new/issues/42#issuecomment-7575212981) mencakup kedua hash dan ukuran tersebut. Verifikasi lokal Windows pemilik lulus: evidence `local-f756f75002d22c0292fabc7fe02fd8f9` mencatat Node v24.14.0, esbuild 0.28.2, dan enam langkah PASS dengan exit code 0. Review teknis independen dilaporkan APPROVE. Verifikasi Linux dan compare lintas platform pada perubahan pin ini masih menunggu CI. Pin statis memerlukan pembaruan yang ditinjau ketika perubahan sumber yang sah menghasilkan identitas baru; validasi tidak boleh dilemahkan. TEST-01 ditunda untuk mengevaluasi strategi identitas artefak run-scoped yang aman, tanpa mengimplementasikannya sekarang.

## Pemeriksaan lokal oleh pemilik

Di root repository, gunakan Node v24.14.0 dan dependensi local-dev yang **sudah terpasang** dari lockfile:

```powershell
node --version
node scripts/experiments/esbuild/evidence.test.mjs
node scripts/experiments/esbuild/run-ci.mjs
Get-Content tmp/esbuild-poc/mc42a-evidence.json
```

Perintah runner menjalankan build dan tes; exit code 0 dan `PASS MCFITUR-42A evidence` diperlukan. Output lokal satu platform tidak membuktikan kesetaraan lintas platform. Jangan sambungkan lingkungan lokal ke layanan produksi. Jangan jalankan dengan credential Cloudflare di environment. Tes sintetis dan guard yang ada tetap memiliki keterbatasan DNS/UDP internal dan egress kontinu yang belum terbukti sepenuhnya.

## Hosted CI

Setelah perubahan diintegrasikan ke branch dan PR melalui proses Git yang disetujui, buka tab **Actions → esbuild experimental**, atau lihat pemeriksaan pada PR. Untuk menjalankan manual, pilih **Run workflow** pada branch yang berisi workflow. Harapkan `experimental (linux)`, `experimental (windows)`, dan `compare platform evidence` sukses pada run/attempt yang sama. `npm ci` memerlukan akses registry dan runner GitHub. Jika salah satu platform tidak mendukung workerd atau binary tidak terpasang, job harus gagal; jangan menandainya PASS. Periksa juga gate wajib `verify-all (generated artifact)` secara terpisah. Tidak satu pun hasil ini menyetujui penggunaan esbuild untuk rilis produksi.

Tes negatif dalam `evidence.test.mjs` mencakup run stale, platform hilang/ganda, hash dan ukuran, identitas sumber, versi tool, subprocess gagal, skenario hilang/ganda, preflight, egress, attempt, step ganda dan route hilang. Identitas input, validasi metadata, eksekusi lokal dan hosted CI masih menunggu hasil pemilik; full regression pada bundle, browser, integrasi nyata, scheduled workerd dan reproduksibilitas lintas platform tetap belum terbukti.

## ARCH-03A � pin disetujui, CI menunggu

Persetujuan pemilik mencakup pin Worker `a2a591f9ffc1cc2a0c7b79aa68f0356da06f136f4a4a9854656936ef6f26cce2` / 1375265 byte dan bundle `6e4dc66badc9cb1f68bb9ea8a029ba42648e4bf3cad6cdd025331cbbeb23ccdc` / 1324809 byte, Node v24.14.0 dan esbuild 0.28.2. Diff pin `81224131b2fb328fbaaac387ca860753d073e9086fae84ace89dc457ef68ea0f` diterapkan bersama diff validator `49175cd07181cea9e8c18abe94063c5e7683acadb6af4fa37954c08f62ad11d1`. Tes evidence lokal PASS pada Node v24.11.1; ini bukan bukti CI lintas platform. Gate penuh dan CI Windows/Linux/compare masih menunggu. Rollback pin dengan mengembalikan diff yang disetujui secara selektif; jangan mengaktifkan bundler eksperimen untuk produksi.
