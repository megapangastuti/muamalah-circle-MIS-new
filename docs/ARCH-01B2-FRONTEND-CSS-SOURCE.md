# ARCH-01B.2 — Sumber CSS frontend

`src/frontend/styles/app.css` memuat 118.748 byte CSS hasil dekode baseline `55dfa43`, SHA-256 `0ec96bd9cb72cee86ba3fd1175728e9970172f7663d730d09d16ef4246d22b37`. Kedua builder memakai discovery dan assembly di `scripts/source-policy.mjs`. Gzip menggunakan level 9, windowBits 15, memLevel 8, strategi default, dan header `1f8b08000000000002ff`. Deklarasi mempertahankan slot dan chunk base64 2.000 karakter dalam format legacy. Gunakan Node 24.14.0 dan catat versi zlib serta esbuild pada bukti kandidat.

Edit CSS statis di `app.css`, pertahankan urutan aturan dan titik injeksi JavaScript, lalu build ulang. Jalankan unit CSS, harness parity dengan Worker baseline independen, dan gate proyek. Periksa parity browser dan hasil hosted Windows/Linux pada kandidat yang sama sebelum mengajukan pin baru. Hash build lokal belum menjadi pin yang disetujui.

Rollback dengan mengembalikan perubahan tahap ini sebagai satu set, termasuk blob `zn` legacy, slot manifest, discovery/assembly, dan persetujuan pin jika sudah diterapkan. Build kembali dan cocokkan identitas Worker serta esbuild dengan baseline yang dicatat.

## Bukti checkpoint lokal

- Node 24.14.0, zlib 1.3.1-e00f703 dan esbuild 0.28.2 pada Windows.
- Worker 1.534.754 byte, SHA-256 `4f354bc598f092901f6b685e6f6ce75f2edae9b922736966309c4af3fc720d8e`.
- Esbuild 1.457.630 byte, SHA-256 `e1c8770ef956b7ff0c491ed4a4071c20f34dfd773c8681971671c4537ebacb9d`.
- Unit HTML/CSS 4/4. Build berulang deterministik. Byte Worker dan esbuild di luar deklarasi `zn` identik dengan artefak baseline masing-masing.
- Parity 8 request offline terhadap Worker baseline meliputi status, semua header, dan body mentah. Smoke local-dev fase 1 mencatat 85 PASS dan fase 2 mencatat 60 PASS. Kedua fase mencatat 0 FAIL dan masing-masing 1 NOT VERIFIED.
- Gate penuh `2026-12-20T224242548Z-4336` melaporkan 15 PASS, 0 FAIL, 0 NOT RUN, dan P1 NOT APPLICABLE. Laporan lokal tersedia di `alat-uji/mcfitur34/work/verify-all.json`.
- Rangkaian fitur dan keamanan lulus 30/30 pada artefak yang sama, termasuk SEC-04, SEC-05, dan kedua suite SEC-06A.

Parity visual dan computed style di browser, bukti hosted Windows/Linux, serta persetujuan identitas dan rollback masih terbuka. Gunakan dua lingkungan local-dev dengan fixture sintetis yang sama dan masing-masing port loopback bebas untuk parity browser. Handoff Claude dapat menggunakan diff lokal di `tmp/arch-01b2-cross-review.patch`.
