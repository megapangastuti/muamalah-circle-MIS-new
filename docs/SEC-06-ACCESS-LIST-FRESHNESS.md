# SEC-06 — batas usia daftar akses untuk penulisan dan permintaan level Koordinator

Status teknis: **Waiting for Approval** (pin esbuild, CI hosted, dan review belum). Belum di-commit, belum ada PR. **Deployment HOLD.**
Branch `fix/sec-06-access-list-freshness` dari `development` `80a62c8` (worktree terpisah).
Backlog: `docs/SECURITY-BACKLOG-SEC-01-03.md` (SEC-06).

## 1. Masalah

Daftar akses disimpan di memori tiap isolate selama 120 detik.

- `clearCache("access-list")` hanya berlaku di isolate yang memanggilnya. Perubahan langsung di Notion tidak membersihkan cache mana pun. Akun yang dicabut atau diturunkan levelnya bisa memakai hak lama sampai cache habis.
- Umur cache dihitung dari akhir pembacaan Notion, dan pembacaan yang sedang berjalan saat akses berubah bisa menyimpan lagi daftar lama. Jadi jendelanya bisa lebih dari 120 detik.

## 2. Keputusan (19 Des 2026, "Sekitar 30 detik")

- Penulisan dan permintaan level Koordinator memakai daftar akses berumur maksimal 30 detik.
- Pembacaan biasa oleh level lain tetap memakai cache 120 detik.
- Pencatatan pemakaian (`POST /api/usage`, telemetri) tetap 120 detik supaya tidak menambah beban Notion.

## 3. Perubahan

| File | Isi |
|---|---|
| `src/legacy/04-notion-api-client.js` | `mcAclEpoch` naik setiap kali `clearCache()` mencakup `access-list`. |
| `src/legacy/28-legacy-zs.js` | `ke(a, maxAge = 120)`: umur dihitung dari awal pembacaan. Daftar tidak disimpan bila akses berubah selama pembacaan atau bila pembacaan yang lebih baru sudah selesai. Pembacaan ulang yang gagal tidak menghapus cache untuk pembacaan biasa. |
| `src/legacy/26-legacy-Ss.js` | `mcAclUser()` dan `MC_ACL_STRICT = 30`: memilih batas 30 atau 120 detik per permintaan. Bila pembacaan ketat gagal, penanda `mcAclVerified` tidak dipasang sehingga gerbang SEC-05 membalas 503. |
| `src/legacy/29-default-handler-Hc.js` | Dispatcher `/api` memanggil `mcAclUser()`. |
| `alat-uji/sec06/test-access-list-freshness.mjs` | Suite baru: 8 kasus + 10 mutan. |

Tidak berubah: aset Fn (frontend), manifest, kontrak API, KV, skema Notion, registri divergence dan known issue, pin. Baseline resource hanya berubah pada dua batas di §6.

## 4. Dampak resource

- Batas atas teoretis pembacaan daftar akses per isolate yang terus dipakai untuk simpan/akses Koordinator: dari 30 menjadi 120 kali per jam. Permintaan bersamaan saat cache kedaluwarsa bisa membaca masing-masing (perilaku lama, tanpa penggabungan antar-permintaan).
- Operasi KV dan invokasi Worker tidak berubah.
- Terukur di gate A6 (mock): `forum10/28` (10 pesan, jeda 60 detik) panggilan Notion 16 → **22**; `burst10/28` (10 pesan, jeda 5 detik) 12 → **13**. Skenario lain tidak berubah.
- Akibat keputusan ini: bila Notion gagal dibaca, aksi simpan mulai ditolak (503) sesudah 30 detik, bukan 120 detik.

## 5. Pengujian (macOS, Node v24.14.0, mock offline)

Artefak `2af2ef1906998a9f75ff22f5a5ca2c70ebfaf96407535e0a4791abcc32bebd01` / 1.521.761 byte.

- Suite SEC-06: 18/18 PASS, semua 10 mutan terdeteksi. Mencakup dua isolate, perubahan langsung di Notion, penurunan Koordinator, Notion gagal dibaca, dan pembacaan yang bertabrakan.
- 22 suite fitur wajib: semua PASS, dijalankan satu per satu di luar runner (runner menolak jalan bila verify-all tidak `ok`). Unit test PASS, call site 44/0, dua suite published-projects PASS.
- verify-all sesudah batas A6 disetujui: 8 PASS / 7 FAIL / 1 N/A, sama dengan `development` murni di mesin yang sama. Sebelum persetujuan: 7/8/1.
  - H1, H2, H3, H4, A4, A8, A9 gagal dengan assertion yang sama sebelum dan sesudah perubahan (lingkungan macOS). Ekuivalensi Track A 11/11 di keduanya.
  - A6 sempat gagal akibat §4; PASS (101 assertion) sesudah batas baru diterapkan.
- CI eksperimen esbuild: ditolak karena platform dan identitas artefak (pin lama).
- local-dev smoke: Fase 1 83/0/2 NOT VERIFIED; Fase 2 58/2/1. R7 dan R8 (reset `.state`) juga gagal pada `development` murni.
- Belum: CI hosted Linux/Windows, uji browser, verifikasi dengan Notion asli.

## 6. Menunggu persetujuan manusia

1. ~~Batas A6~~ **disetujui 19 Des 2026 ("Setujui")** dan diterapkan di `alat-uji/mcfitur34/resource-baseline.json`: `notion` `forum10/28` 16 → 22 dan `burst10/28` 12 → 13. Angka lain tidak berubah.
2. ~~Suite wajib ke-23~~ **disetujui 19 Des 2026 ("Ya, daftarkan")** dan didaftarkan di `scripts/run-feature-suites.mjs` beserta unit test inventarisnya.
3. Pin esbuild, sesudah PR #108 di-merge dan branch ini disinkronkan (identitas diukur ulang).
4. Commit, push, PR, dan review teknis manusia lain (risiko tinggi: otorisasi).

## 7. Risiko sisa

- Pencabutan tetap bisa tertunda sampai sekitar 30 detik untuk simpan/Koordinator dan 120 detik untuk pembacaan biasa.
- Super admin dari `SUPER_ADMINS` yang levelnya bukan Koordinator tetap memakai batas 120 detik untuk GET (batas cakupan sama dengan SEC-05).
- Permintaan yang sudah lolos pemeriksaan sebelum pencabutan tetap diselesaikan.
- Halaman `/gabung/<id>` dan `/acara/<id>` (GET, di luar `/api`) tetap memakai cache 120 detik.

## 8. Rollback

Revert empat fragmen, suite beserta pendaftarannya, dan dua batas A6. Tidak ada perubahan data, skema, KV, atau konfigurasi.

## 9. Remediasi regresi (20 Des 2026, kandidat tersinkron)

- MCFITUR-58, MCFITUR-59, dan SEC-05 gagal karena anchor tes `let aclStop = mcAclGate(a, l);` tidak lagi ada. Anchor diganti dengan pernyataan gate yang baru, `let aclStop = mcAclGate(a, l, strictAcl);`, dengan pengganti tes yang sama (`let aclStop = null;`).
  - Salinan tes "inner" tetap menetralkan seluruh gate dispatcher (SEC-05 dan freshness SEC-06), sehingga guard handler diuji terpisah.
  - Kasus, assertion, dan mutan tidak berubah. Artefak produksi tidak disentuh.
- Empat mutan SEC-06 ditambahkan untuk bagian yang sebelumnya tanpa sensitivitas mutasi:
  - `gate-freshness-ignored`: cek freshness di dispatcher;
  - `negative-age-accepted`: batas umur negatif;
  - `fresh-ignores-epoch`: epoch di `mcAclFresh`;
  - `rewound-read-cached`: guard `finishedAt >= at`.
- Satu skenario baru, `rewound-direct-read`: jam mundur selama pembacaan strict. Hasilnya 503, tanpa tulis dan tanpa mutasi KV, dan pembacaan biasa sesudahnya kembali query ke Notion.
- Runtime tidak berubah. Worker tetap `85aa7b56…` / 1.534.758 byte.
- Hasil di Windows lokal, Node v24.14.0:
  - verify-all 15 PASS / 0 FAIL / 0 NOT RUN / 1 N/A;
  - suite fitur 29/29;
  - unit 35/35;
  - MCFITUR-58 40/40, MCFITUR-59 40/40, SEC-05 14/14, SEC-06 29/29.
- Bukti red-green berupa mutasi pada salinan tes dari kandidat yang sama, bukan pembuatan ulang kode pra-koreksi.
- **Hardening (persetujuan maintainer 20 Des 2026):**
  - `alat-uji/sec06/test-authorization-layers.mjs` (21 skenario: dispatcher 401/503, handler 403, batas 29.999/30.000/30.001 ms, clock rollback, pemulihan sesi) didaftarkan sebagai suite wajib ke-30. Unit test registry ikut diperbarui.
  - Runner mutan SEC-06 kini menolak deteksi bila ada assertion lain yang gagal, kecuali assertion sejenis di skenario yang sama yang terdaftar eksplisit per target sebagai akibat langsung mutasi yang sama.
  - Daftar sejenis itu ada di 4 mutan lama. Contohnya: tulis yang tidak ditolak ikut mengubah halaman, dan `POST /api/usage` memakai baris pembacaan yang sama dengan GET biasa.
  - Keempat mutan baru lolos tanpa kegagalan yang tidak terkait.
