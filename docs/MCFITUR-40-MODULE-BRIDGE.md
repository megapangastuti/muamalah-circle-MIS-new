# MCFITUR-40 — Bridge modul URL proyek

Status: implementasi menunggu build dan pengujian pemilik. Belum ada bukti hasil build atau verifikasi untuk perubahan ini.

`mcPjU` memiliki satu sumber di `src/features/projects/domain/mc-pj-url.mjs`. Manifest aktif memakai `@mc-pj-url-v1` pada posisi sebelumnya dan `moduleBridge` versi `mc-pj-url-export-prefix/1`. Builder hanya melepas tujuh byte `export `, lalu memeriksa SHA-256 fungsi yang dikeluarkan terhadap nilai yang dipin. Perubahan fungsi memerlukan review dan pembaruan pin secara eksplisit. Tidak ada pemroses JavaScript umum atau dependensi baru.

Manifest historis tanpa bridge tetap didukung. Metadata sumber memuat hash dan ukuran sumber serta keluaran modul, posisi, identitas transformasi, dan hash tooling terkait. Digest input mengikat metadata tersebut; provenance divalidasi terhadap input saat ini. Verifier aktif merekonstruksi keluaran dari input dan membandingkannya byte demi byte dengan Worker, bukan hanya percaya metadata. A9 mencakup pemeriksaan modul, tanpa menambah ID mandatory gate.

Target yang harus dibuktikan oleh pemilik: 1.373.610 byte dan SHA-256 `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`. Jika berbeda, hentikan penerimaan dan laporkan perbedaan. Risiko konkurensi MCFITUR-38, UAT browser dan blocker tata kelola tetap terbuka.

Rollback sebelum rilis: kembalikan hanya perubahan MCFITUR-40 ke baseline Git yang disetujui, termasuk manifest, builder, policy, verifier, tes, dokumen, dan fragmen URL lama; bangun ulang dan verifikasi. Snapshot historis dan worktree rilis tidak diubah.
