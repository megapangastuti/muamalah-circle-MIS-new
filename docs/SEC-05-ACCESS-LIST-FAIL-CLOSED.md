# SEC-05 — daftar akses fail-closed untuk penulisan dan permintaan level Koordinator

Status teknis: **Ready for Review** (lokal; pin esbuild, CI hosted dan review belum). Belum di-commit atau di-push, belum ada PR. **Deployment HOLD.**
Branch `fix/sec-05-access-list-fail-closed` dari `development` `7ecdc19` (worktree terpisah).
Backlog: `docs/SECURITY-BACKLOG-SEC-01-03.md` (SEC-05).

## 1. Masalah (terkonfirmasi)

`Ei()` (`src/legacy/26-legacy-Ss.js`) membangun user untuk setiap request `/api` dari daftar akses Notion. Bila daftar akses gagal dibaca (`catch { return a; }`), request memakai session apa adanya. Akibatnya, saat Notion gangguan atau kena rate limit, akun yang sudah dinonaktifkan atau diturunkan levelnya tetap bisa memakai hak lamanya selama cookie session berlaku (maksimal 12 jam).

Bukti offline: mutan `gate-removed` di suite SEC-05 (artefak tanpa gerbang) membuat kasus `fault-staff-write`, `fault-koordinator-read` dan `fault-claimed-marker` gagal. Artinya penulisan dan akses Koordinator berbasis session lolos saat daftar akses tidak terbaca.

## 2. Keputusan pemilik (16 Des 2026)

**Opsi B:** fail-closed hanya untuk operasi tulis dan operasi sensitif. Operasi baca biasa tetap jalan seperti sebelumnya.

## 3. Perubahan

| File | Isi |
|---|---|
| `src/legacy/26-legacy-Ss.js` | Penanda per request `mcAclVerified` (WeakSet). `Ei()` memasang penanda ini hanya bila keputusan akses diambil dari daftar akses yang berhasil diperoleh di request itu, baik segar maupun dari entri cache isolate yang valid: baris aktif, atau fallback `ADMIN_EMAILS` sesudah pembacaan berhasil. Penanda tidak dipasang pada fallback session (daftar akses gagal dibaca). Fungsi baru `mcAclGate(a, l)`. Penanda REC-02D `mcAclOk` (khusus Staff Media) tidak berubah artinya. |
| `src/legacy/29-default-handler-Hc.js` | Satu pemeriksaan tepat setelah `Ei()`, sebelum semua rute `/api`. Bila penanda tidak ada **dan** (metode bukan GET **atau** session mengaku level Koordinator), balas **503** `{ error: "Daftar akses sedang tidak bisa dibaca. Coba lagi sebentar." }` dengan header `Retry-After: 30`. |
| `alat-uji/sec05/test-access-list-fail-closed.mjs` | Suite baru: 8 kasus + 6 mutan = 14 skenario. |
| `alat-uji/mcfitur58/test-kalender-konten.mjs` | Isolasi lapisan, **perlu review** (§5). |
| `alat-uji/mcfitur34/known-issues.json`, `alat-uji/mcfitur34/test-known-issues.mjs` | KI-09 disesuaikan dengan perilaku SEC-05, disetujui pemilik (§6). |

Yang tidak berubah: aset Fn (frontend), manifest, baseline resource, divergence registry, dan pin historis. Registry known-issue hanya berubah pada KI-09 (§6). Pin esbuild **belum** diperbarui (§7).

Cakupan "sensitif" = semua permintaan non-GET ditambah semua permintaan yang session-nya mengaku level Koordinator. Termasuk di dalamnya "Lihat sebagai" dan endpoint admin, karena keduanya bergantung pada `ba()`/level Koordinator dari user hasil `Ei()`.

## 4. Dampak resource

- Tidak ada request Notion atau operasi KV tambahan. Penanda dibuat dari pembacaan daftar akses yang memang sudah terjadi.
- Saat daftar akses gagal dibaca, request tulis berhenti sebelum masuk ke rute, jadi request Notion dan operasi KV pada jalur itu **berkurang**. Contoh KI-09: request Notion pada request pertama turun dari 6 menjadi 4.
- Jumlah invokasi Worker tidak berubah.

## 5. Tes

Semua dijalankan di macOS, Node v24.14.0, dengan mock offline. Artefak kandidat `9d0a984a36bf070c850e86bfe76656fd58a6ee1d7e1b68d6157eb4cd45a548a9` / 1.499.549 byte.

- **SEC-05 suite: 14/14 PASS.** Kasus kontrol:
  - daftar akses terbaca;
  - tulis Staff → 503 tanpa membaca atau menulis halaman;
  - POST telemetri → 503;
  - baca Staff → 200 (tidak berubah);
  - baca level Koordinator dan "Lihat sebagai" → 503;
  - penanda palsu dari cookie atau header diabaikan;
  - cache daftar akses yang valid dihitung terverifikasi;
  - fallback `ADMIN_EMAILS` dihitung terverifikasi;
  - akun nonaktif → 401.

  Mutan yang semuanya terdeteksi: `gate-removed`, `marker-on-fallback`, `koordinator-read-exempt`, `reads-fail-closed-too`, `admin-fallback-unmarked`, `cache-not-verified`.
- **18 suite wajib:** semua PASS, dijalankan satu per satu karena `run-feature-suites.mjs` menolak jalan bila verify-all macOS tidak `ok`. Rinciannya: MCFITUR-57 35/35, MCFITUR-58 40/40, SEC-04 7/7. Unit test 16/16.
- **Perubahan tes MCFITUR-58 (perlu review manusia):**
  - Gerbang SEC-05 sekarang menutupi lapisan dalam REC-02D di kasus `stale-session-fallback`. Kasus itu dan mutannya (`marker-on-fallback`, `patch-guard-without-marker`, `staff-check-without-marker`) sekarang dijalankan pada salinan artefak yang **hanya** gerbang SEC-05-nya dinetralkan.
  - Assertion kasus itu tidak berubah, jadi cakupan lapisan dalam tetap ada.
  - Kasus baru `stale-session-fallback-sec05` menguji lapisan luar pada artefak persis.
  - Ditambah satu pemeriksaan bahwa anchor gerbang muncul tepat satu kali. Hasilnya 38 → 40 skenario.
- **verify-all (macOS), sesudah perubahan KI-09: 8 PASS / 7 FAIL / 1 N/A.** Sebelum perubahan KI-09: 7/8/1.
  - **H1, H3, H4, A4, A8, A9:** sama dengan baseline gzip-macOS yang tercatat.
  - **H2:** gagal di lingkungan ini. Dijalankan ulang pada salinan `origin/development` (`git archive`), hasilnya sama persis (9/1, build fixture dari tree historis menghasilkan file kosong), jadi bukan akibat SEC-05.
  - **A7 (KI-09):** PASS sesudah perubahan registry yang disetujui (§6).

## 6. KI-09 — disetujui pemilik 16 Des 2026 ("Setuju KI-09")

KI-09 ("Repeated Notion requests without a negative cache") mensimulasikan Notion yang membalas 429 untuk semua query, lalu mengirim dua pesan forum.

- Eksperimen di salinan scratch: bila query daftar akses dibiarkan berhasil, tidak ada lagi query berulang (`notionSecondQueries` 0). Jadi seluruh pengulangan di KI-09 berasal dari pembacaan **daftar akses**.
- Sesudah SEC-05 masalah KI-09 **tetap tereproduksi**: 4 query ulang pada request kedua, tanpa negative cache. Yang berubah, pesan forum sekarang **ditolak 503** dan tidak tersimpan. Hasil terukur: `{"httpStatus":503,"notionFirst":4,"retryDelaysFirst":3,"notionSecondQueries":4}`, sebelumnya `{"httpStatus":200,"notionFirst":6,"retryDelaysFirst":3,"notionSecondQueries":4}`.
- Precondition tes "first/second message persisted" mengandaikan penulisan berhasil saat daftar akses gagal. Itulah perilaku yang ditutup SEC-05.

Perubahan yang diterapkan sesudah persetujuan pemilik (16 Des 2026, "Setuju KI-09"). Claude tidak menyetujuinya sendiri:
- `expected` KI-09 di `alat-uji/mcfitur34/known-issues.json` diganti dengan nilai terukur di atas;
- precondition di `alat-uji/mcfitur34/test-known-issues.mjs` diganti menjadi "pesan tidak tersimpan; SEC-05 menolak penulisan (503)";
- `historicalExpected` tidak diubah (KI-09 tidak punya entri historis).
- Hasil: A7 "8/10 KNOWN ISSUE REPRODUCED, 0 FAIL". Masalah aslinya (tanpa negative cache) tetap tercatat sebagai known issue yang terbuka.

Konsekuensi bagi pengguna: selama Notion menolak pembacaan daftar akses (cache 120 detik per isolate sudah habis), forum, absen, dan semua aksi simpan lain menampilkan "Daftar akses sedang tidak bisa dibaca. Coba lagi sebentar." Ini sesuai opsi B.

## 7. Belum dilakukan

- Pin esbuild (`scripts/experiments/esbuild/evidence.mjs`) untuk artefak baru, dan CI eksperimen. Keduanya butuh review.
- Mendaftarkan suite SEC-05 sebagai suite wajib ke-19 di `scripts/run-feature-suites.mjs` beserta unit test inventarisnya (pola AP-D). Butuh persetujuan.
- Commit, push, PR, CI hosted, dan review kontributor lain.
- Pemeriksaan pesan 503 di browser (UAT).

## 8. Risiko sisa

- Pengguna level PIC atau Staff dengan session usang tetap bisa **membaca** data selama daftar akses tidak terbaca (batas opsi B).
- SEC-06: entri cache daftar akses yang valid (≤120 detik per isolate) tetap dihitung terverifikasi.
- Halaman `/gabung/<id>` dan `/acara/<id>` (GET, di luar `/api`) tidak diubah.
- Ketersediaan: saat Notion sering kena rate limit, aksi simpan gagal sampai daftar akses terbaca lagi.

## 9. Rollback

Revert commit SEC-05: dua fragmen dan tes. Tidak ada perubahan data, skema, KV, atau konfigurasi.
