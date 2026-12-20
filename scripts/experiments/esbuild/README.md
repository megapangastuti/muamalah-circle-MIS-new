# MCFITUR-41: eksperimen esbuild (bukan untuk deployment)

MCFITUR-42A menambahkan workflow `.github/workflows/esbuild-experimental.yml` yang terpisah dari gate produksi. Panduan evidence run-scoped dan perintah pemilik ada di `CI-42A.md`; hasil lintas platform belum diverifikasi sampai workflow dijalankan dan lulus.

CI-03A menambahkan workflow pelengkap `.github/workflows/esbuild-candidate-evidence.yml` yang menghitung identitas kandidat Worker dan bundle esbuild di Linux dan Windows, tanpa mengubah pin yang disetujui. Panduan pemelihara ada di `CI-03A.md`.

Hasil run pemilik 9 Desember 2026: build dan verifikasi awal PASS; 13/13 skenario diferensial PASS dan local workerd PASS dengan preflight PASS serta unexpected application egress 0. Bundle `944e47ea6ecccd8427219754c80ff5ab2d78bdab54c3d05ef02ec593f4dcd191` (1.323.347 byte); baseline produksi `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e` (1.373.610 byte). Detail bukti, review false-positive, dan batas hasil ada di `PHASE3.md`; proposal CI terpisah ada di `CI-PROPOSAL.md`. Hasil ini bukan persetujuan deployment atau adopsi bundler produksi.

Baseline: sumber aktif pasca-revert, `src/legacy/manifest.json` dan 37 fragmen. `mcPjU` adalah fragmen satu fungsi yang murni; modul eksperimen dihasilkan dari seluruh isi fragmen dengan awalan `export `. Fragmen itu dikeluarkan dari gabungan dan diganti satu static import. Fragmen lain tetap berurutan dan bergabung sebagai satu modul, sehingga state legacy tetap satu scope. Static import dievaluasi lebih awal; perubahan ini bergantung pada modul tersebut tidak memiliki efek samping. Hash fragmen dikunci untuk eksperimen ini; perubahan apa pun memerlukan review kemurnian dan transformasi sebelum hash diperbarui.

Tool lokal adalah esbuild 0.28.2 yang terkunci secara transitif dalam lockfile Wrangler `alat-uji/local-dev`; tidak ada instalasi atau perubahan dependency. Skrip menolak versi lain. Paket dan binary platform harus sudah terpasang dan berfungsi. Bundling `esm`, `neutral`, `esnext`; tanpa minifikasi, tree shaking, sourcemap, atau target transpilation. esbuild tetap dapat memformat dan menulis ulang sintaks, mengubah scope atau nama internal; hasil belum dibuktikan kompatibel dengan workerd hanya karena dibundel.

Jalankan dari root repository di PowerShell:

```powershell
node scripts/experiments/esbuild/build.mjs
node scripts/experiments/esbuild/verify.mjs
```

Kedua perintah hanya membuat output di `tmp/esbuild-poc/`. Build menolak provenance produksi yang stale atau artefak yang tidak persis sama dengan gabungan fragmen aktif. Ia menghasilkan `worker.mjs`, modul `mc-pj-url.mjs`, `legacy-entry.mjs` dan `provenance.json`. Entry menggunakan specifier virtual yang diresolusikan oleh plugin esbuild eksperimen; `worker.mjs` adalah hasil self-contained. Provenance mencatat hash setiap input, skrip, lockfile, versi Node/esbuild, opsi, aturan transformasi, hasil dan perbandingan terhadap `dist/worker.js`. Tidak ada waktu atau path absolut dalam provenance. Verifikasi juga menghasilkan salinan baseline dan dua artefak berinstrumentasi untuk memeriksa aset.

Kriteria: kedua perintah exit 0, pemeriksaan mencetak PASS; provenance menunjukkan input yang benar, ekspor `default` dan `runReminders`, tanpa import eksternal; dua build dan provenance identik dalam lingkungan yang sama; seluruh `Jn`, `zn`, `Fn`, `gi`, `Hn` sama pada salinan berinstrumentasi; respons sintetis dan urutan gabungan cocok. `production.identical`, `byteDelta` dan `firstDifference` mencatat perbedaan; ketidakidentikan tidak berarti kompatibilitas disetujui. Untuk memeriksa perubahan teks secara manual, misalnya:

```powershell
git diff --no-index -- dist/worker.js tmp/esbuild-poc/worker.mjs
```

Exit code 1 pada perintah diff berarti ada perbedaan. Bandingkan hash/ukuran dan provenance pada Windows dan Linux dengan Node serta esbuild yang sama; belum ada bukti lintas platform. Pastikan checkout menggunakan LF. Verifikasi ini memakai mock KV, memblokir `fetch` jaringan dan menguji hanya beberapa rute serta pemanggilan scheduled; tidak menggantikan regression gate, pemeriksaan otorisasi menyeluruh, pengujian workerd/browser, atau pengujian integrasi. Eksekusi Node tidak membuktikan kompatibilitas runtime Cloudflare. Tidak ada akses produksi dan tidak ada izin deploy.

Output eksperimen bukan artefak rilis dan tidak memenuhi provenance atau freshness gate produksi. Worktree menjadi dirty setelah penambahan skrip; evidence sebelum perubahan tetap hanya baseline, bukan evidence untuk release berikutnya. Manual copy-paste satu file mungkin secara bentuk, tetapi belum diverifikasi dalam Cloudflare dan tidak boleh dilakukan untuk PoC ini. Keputusan adopsi memerlukan review perbedaan, regresi lengkap di lingkungan aman, validasi workerd, determinisme lintas platform dan persetujuan perubahan pipeline serta workflow rilis terpisah.
