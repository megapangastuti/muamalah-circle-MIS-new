# Checkpoint eksperimen dan handover engineering — 9 Desember 2026

## Keputusan pemilik

- MCFITUR-41 diterima sebagai PoC esbuild terisolasi.
- MCFITUR-42A diterima berdasarkan hasil lintas platform yang **dilaporkan pemilik**. Laporan lokal yang sempat diperiksa berasal dari commit `d9968c5`; pemeriksaan independen seluruh hasil hosted tidak dilakukan pada checkpoint ini.
- MCFITUR-42B **belum selesai dan blocked**; 42C dan 42D ditunda. Adopsi esbuild untuk produksi **NO-GO**.
- MCFITUR-40 sudah di-revert melalui `fbe9169`; jangan memulihkannya tanpa keputusan dan persetujuan terpisah.

## Status terpisah

**Selesai/disiapkan:** PoC 41 dan workflow eksperimen 42A telah diintegrasikan; berdasarkan catatan fase 41, pemilik melaporkan 13 skenario diferensial dan pemeriksaan workerd lokal lulus. Draft inventaris gate 42B, smoke satu skenario/lima asersi, dan pembuat salinan workspace 42B.3 telah ditulis. Ini status persiapan, bukan hasil uji baru.

**Belum selesai:** inventaris per-asersi, runner A6/A7 lengkap, isolasi seluruh bukti, validasi per-run, tes negatif dan mutant, serta reuse regresi A5/A10/A11 dan gate lain. Tidak ada full Track E PASS. `track-e.mjs` adalah subset smoke; `workspace-42b3.mjs` hanya persiapan dan sengaja keluar dengan status blocked.

**Gagal/blocked:** belum ada hasil tes 42B yang dijalankan untuk dilaporkan gagal. Inspeksi menunjukkan decoder A7 `frontend.mjs` mensyaratkan baris `  Fn = [` sedangkan artefak esbuild yang tersedia menempatkan `Fn = [` setelah deklarasi lain pada baris yang sama; CH-01 diperkirakan gagal bila dipanggil melalui decoder asli. Status ini bukan bukti regresi bisnis. Isolasi egress OS dan preflight yang dapat membuktikannya belum tersedia. Workspace sementara bukan sandbox OS.

**Belum diverifikasi:** A6 dan A7 pada artefak eksperimen, integrasi dan scheduled workerd secara menyeluruh, browser nyata, kompatibilitas seluruh regresi aktif/historis, keamanan seluruh filesystem dan jaringan, serta kesiapan deploy kandidat. Perbandingan diferensial tidak membuktikan kebenaran bisnis. Tes negatif yang menolak artefak salah, input berubah, dependency hilang, path escape/link, bukti stale/ganda/tidak lengkap, subprocess gagal, egress, perubahan artefak/bukti produksi, klasifikasi known issue dan baseline salah belum tersedia untuk fase 42B. Lihat `docs/MCFITUR-42B-EXPERIMENTAL-REGRESSION.md`.

## Identitas dan pelestarian kerja

Pada inspeksi read-only: branch `test/mcfitur-42b-esbuild-regression` berada di commit `15851af8e94f1f473f451f5f5fce0cc240ccd50b`; `development` dan referensi lokal `origin/development` menunjuk commit yang sama. Referensi lokal `origin/main` menunjuk commit `0c9380c0fde6a171dd00c259b3ff8b9b057d8b32` dengan tree yang sama `12d2771f9a6e67c89029b6e239435a070a5322f3`. Ini referensi lokal, bukan pemeriksaan remote langsung. `main` lokal di `ca2b4f6` tertinggal dari referensi lokal `origin/main`.

Perubahan 42B saat checkpoint masih **belum di-commit**: `docs/PROGRESS.md` dimodifikasi; `docs/MCFITUR-42B-EXPERIMENTAL-REGRESSION.md`, `track-e.mjs`, `track-e-smoke.mjs`, `workspace-42b3.mjs`, dan checkpoint ini adalah file baru. Karena branch saat ini menunjuk commit yang sama dengan development, **nama branch saja tidak menyimpan file yang belum di-commit**. Biarkan working tree dan worktree rilis utuh; sebelum berpindah branch atau membersihkan file, developer harus mencadangkan salinan lengkap perubahan tracked dan untracked ke lokasi aman, lalu setelah review membuat commit checkpoint khusus pada branch eksperimen dan, bila dikehendaki, backup remote tanpa membuka PR merge. Output `tmp/` di-ignore dan tidak otomatis ikut commit; arsipkan hanya evidence sintetis yang dibutuhkan setelah pemeriksaan privasi. Jangan menggunakan reset, clean, stash atau switch sembarangan. Tidak ada Git mutation dilakukan pada checkpoint ini.

Worktree rilis terpisah yang terdaftar adalah `tmp/release-525a4eb`, detached pada `525a4eb91d785652cf86d82ede25ae20f821a9e1`; status internal, artefak, dan kelayakan rilisnya tidak diperiksa. Perbandingan Git read-only tidak menemukan perbedaan antara commit itu dan HEAD pada `src/legacy`, `scripts/build.mjs`, `scripts/source-policy.mjs`, `scripts/release.mjs`, dan workflow regresi produksi. Perubahan 42B yang belum di-commit berada di worktree utama dan tidak menjadi bagian commit tersebut. Dengan demikian jalur sumber/build produksi **tidak bergantung pada perubahan 42B**; ini tidak membuktikan bahwa worktree rilis bersih, kandidatnya lolos gate, snapshot sudah dibuat, atau versinya sudah ter-deploy. Eksperimen 41/42A memang sudah ada dalam tree development/main sebagai alat terpisah, sehingga jangan menyebut seluruh repository bebas eksperimen.

Referensi PoC yang dicatat sebelumnya: artefak produksi `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e` / 1.373.610 byte; esbuild `944e47ea6ecccd8427219754c80ff5ab2d78bdab54c3d05ef02ec593f4dcd191` / 1.323.347 byte. Ini bukan verifikasi ulang, identitas snapshot rilis, atau bukti versi yang aktif di Cloudflare.

## Handover teknis

Cloudflare Workers menjalankan monolit modular bertahap; Notion tetap sumber utama data bisnis yang dikelola Notion, sedangkan KV dipakai untuk sesi, konfigurasi, cache dan data legacy yang sudah ada. Google OAuth/Drive/Calendar/Gmail dan Zoom tetap dipertahankan. Sumber pengembangan otoritatif adalah `src/legacy/manifest.json` dan fragmen terurut; `scripts/build.mjs` menggabungkan byte menjadi `dist/worker.js` dengan provenance. Snapshot `worker-v2-MCFITUR-<n>.js` immutable dan berbeda dari artefak generated maupun versi ter-deploy.

Pekerjaan sebelumnya mencakup strict KV dan perlindungan riwayat notifikasi, gate historis/aktif dan provenance, konfigurasi penerima alert, pengendalian polling tab tersembunyi, reliabilitas digest/Gmail, dan lingkungan local-dev sintetis. Tingkat penerimaan dan hasil masing-masing harus ditelusuri pada `docs/PROGRESS.md`; sebagian browser UAT tetap pending. Risiko yang masih ada termasuk konflik read-modify-write KV dan lost update, partial delivery, kegagalan/duplikasi digest yang terdokumentasi, serta batas Network Guard workerd pada DNS/UDP dan pemantauan egress. Tidak ada klaim penghematan produksi tanpa pengukuran.

Perintah developer dari root repository, **untuk digunakan kemudian pada checkout yang benar dan aman**, bukan dijalankan pada checkpoint ini:

```powershell
node --version
npm --prefix alat-uji/local-dev run dev
npm --prefix alat-uji/local-dev run smoke
node scripts/verify-all.mjs --track all
node scripts/release.mjs --id <n> --check
```

Gunakan Node 24.14.0 untuk reproduksi baseline; local-dev membutuhkan dependensi yang sudah terpasang, data sintetis dan tanpa kredensial produksi. `dev` hanya untuk lingkungan lokal; ikuti `alat-uji/local-dev/README.md`. `verify-all` menjalankan build serta tes dan menulis evidence produksi lokal; jangan jalankan bersamaan dengan eksperimen. Gate aktual dari `MANDATORY_STEPS` adalah H1–H4 dan A1–A11, yaitu 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE; turunkan angka lagi dari kebijakan saat rilis. Beberapa README lama menyebut 13/14 dan bersifat historis. `--check` tidak membuat snapshot, tetapi memerlukan bukti lengkap dan checkout bersih; ganti `<n>` dengan ID yang disetujui.

Kolaborasi: buat perubahan pada branch tugas dari basis yang disepakati, review diff dan bukti, lalu gunakan PR ke `development`; integrasi ke `main` mengikuti workflow tim dan CI yang berlaku. Verifikasi status remote/branch protection saat tindakan berikutnya; jangan menganggap referensi lokal selalu mutakhir. Isolasi branch checkpoint eksperimen dari PR rilis.

Rilis: ikuti `docs/RELEASE_CHECKLIST.md` §H pada checkout bersih dan commit yang disetujui; verifikasi hosted CI dan gate penuh, jalankan `release.mjs --id <n> --check`, lalu buat snapshot dengan `node scripts/release.mjs --id <n>` sesuai persetujuan rilis. Catat SHA, provenance, commit, `rollbackTo`, dan versi Cloudflare saat ini. Deploy manual oleh pemilik memerlukan persetujuan eksplisit, kemudian hard refresh dan smoke test. Untuk rilis yang pertama memuat MCFITUR-36-P0A, prasyarat `MC_ALERT_EMAILS` di §H4 wajib ditangani pemilik tanpa membagikan nilainya. Rollback menggunakan Cloudflare Deployments ke versi yang dicatat sebelum deploy atau snapshot `rollbackTo`; rollback kode tidak memulihkan data atau membatalkan email/integrasi yang sudah terjadi. Catatan historis MCFITUR-31 menyebut deploy dilaporkan pemilik, tetapi ID deployment tidak tercatat; jangan menyimpulkan versi yang sedang live.

## Roadmap setelah stabilisasi

1. Pertahankan branch dan bukti checkpoint; siapkan kandidat produksi bersih, verifikasi gate/CI dan identitas rilis serta rollback, lalu selesaikan handover dan UAT yang diputuskan pemilik.
2. Pisahkan pengujian perilaku dari detail format secara bertahap: pertahankan asersi lama, buat ekuivalen spesifik dengan bukti mutant dan bandingkan tujuan asersinya; jangan menganggap format berbeda otomatis aman.
3. Rancang konfigurasi input dan output harness yang default-nya identik produksi. Uji fail-closed terhadap perubahan path, stale/duplicate evidence, subprocess gagal, artefak salah dan link; perubahan harness atau gate membutuhkan review dan persetujuan ruang lingkup.
4. Sediakan isolasi egress tingkat OS untuk proses dan seluruh turunannya, lingkungan tanpa secrets, preflight dengan canary lokal, serta snapshot bukti dan artifact sebelum/sesudah. Pertahankan guard dan mock yang ada.
5. Jika migrasi esbuild dilanjutkan dan disetujui, mulai dengan A6/A7 lengkap, selesaikan hambatan `Fn`, lalu suite aktif lain dan review seluruh perbedaan; verifikasi lintas platform, runtime dan browser sebelum keputusan produksi terpisah.
6. Lanjutkan modularisasi berdasarkan fitur dengan perubahan kecil yang dapat diukur dan diuji, mempertahankan Worker monolit, Notion/KV, kontrak publik, rilis satu berkas dan rollback. Hindari memulihkan MCFITUR-40 secara implisit.
