# MCFITUR-36-P0B — Utilitas aset frontend `Fn` (deterministik)

Status: **Ready for Review** (7 Des 2026). Tooling transisi untuk pengembang; tidak mengubah perilaku aplikasi.

## Tujuan

`Fn` (app.js frontend) disimpan sebagai gzip + base64 di `src/legacy/11-asset-Fn-app-js.js`. `scripts/asset-fn.mjs` memungkinkan
dekode → edit → validasi → encode kembali secara deterministik dan dapat di-review, serta memberi sha256 aset terdekode untuk
`reviewedAssets.Fn`. Bukan penulisan ulang arsitektur frontend; `build.mjs` dan pipeline historis tidak berubah.

## Perintah

| Perintah | Fungsi | Menulis |
| --- | --- | --- |
| `node scripts/asset-fn.mjs inspect` | metadata tersanitasi: ukuran/sha256 fragmen, terkompresi, terdekode; header gzip; format chunk base64 | — |
| `node scripts/asset-fn.mjs decode` | dekode ketat ke `tmp/asset-fn/app.js` + identitas sumber `tmp/asset-fn/source.json` | working copy saja; menolak bila sudah ada |
| `node scripts/asset-fn.mjs digest` | `authoritativeDecodedSha256` (fragmen) dan `workingCopySha256` (+ `workingCopyEdited`) — dibedakan jelas | — |
| `node scripts/asset-fn.mjs encode --check` | validasi working copy; laporkan apakah fragmen *akan* berubah | — |
| `node scripts/asset-fn.mjs encode --write` | encode ke fragmen otoritatif (eksplisit; hanya untuk tugas aplikasi yang disetujui) | fragmen `Fn` + `source.json` |

Opsi `--fragment FILE` / `--work DIR` hanya untuk fixture: di dalam repositori hanya fragmen `Fn` dan `tmp/asset-fn/` yang diizinkan.
Isi aset tidak pernah dicetak. Fragmen hanya diparse sebagai teks, tidak pernah dievaluasi; sintaks JS dicek dengan `vm.Script` (kompilasi tanpa eksekusi).

## Validasi ketat

Framing persis (`  Fn = [`, chunk berkutip dengan lebar seragam dan koma, footer `].join(""),`, LF, newline akhir), base64 kanonik,
tepat satu member gzip (flags 0, CRC32/ISIZE cocok, tanpa data sisa), dan hasil dekode UTF-8 yang round-trip byte-persis.
Digest = sha256 byte terdekode = digest yang dipakai `AE-ASSET-Fn` (`alat-uji/mcfitur34/active-equivalents.mjs`) — terverifikasi sama.

## Alur edit aman (tugas aplikasi berikutnya, bukan P0B)

1. `decode` → 2. edit `tmp/asset-fn/app.js` → 3. review diff terdekode → 4. `encode --check` → 5. approval perubahan aplikasi →
6. `encode --write` → 7. `node scripts/build.mjs` → 8. `node scripts/verify-all.mjs` → 9. approval `reviewedAssets.Fn` / divergensi
(ditulis manusia; Claude tidak pernah menyetujui sendiri).

Working copy: `tmp/asset-fn/` (Git-ignored lewat `tmp/` di `.gitignore`). Hapus folder itu secara manual setelah selesai.

## Perlindungan stale-edit

`source.json` mencatat sha256 fragmen, terkompresi dan terdekode saat `decode`. `encode` menolak bila fragmen berubah sejak dekode
(dicek ulang tepat sebelum penulisan), bila record hilang/tidak valid, atau bila working copy hilang. `decode` tidak pernah
menimpa working copy yang ada. Penulisan via file sementara + rename, lalu dibaca dan didekode ulang; record identitas
diperbarui setelah penulisan berhasil.

## Kompresi deterministik dan batasannya

- Aset **tidak berubah** → byte fragmen lama dipertahankan persis (tanpa rekompresi).
- Aset **berubah** → `zlib.gzipSync` level 9, windowBits 15, memLevel 8, strategi default; header dinormalisasi (mtime 0, XFL 2,
  OS `0x0a` seperti fragmen sekarang); base64 dipotong dengan lebar chunk, indentasi dan footer fragmen yang ada. Encoding
  diulang dua kali dan didekode ulang sebelum ditulis.
- Normalisasi header **tidak** menjamin stream deflate identik antar versi Node/zlib. Hasil tetap valid (round-trip dicek),
  tetapi byte bisa berbeda di toolchain lain; perbedaan itu hanya mengubah fragmen, bukan digest terdekode.
- **Toolchain yang didukung:** Node.js v24.14.0 (zlib `1.3.1-e00f703`), Windows. Bukti: di toolchain ini rekompresi `Fn` asli
  menghasilkan byte terkompresi identik dengan yang ada (368.582 byte, sha256 `dc3736cb…`).
- Linux / CI: **NOT VERIFIED** (belum dijalankan). Jangan menganggap byte identik di Linux sebelum ada bukti.

## Hasil uji (7 Des 2026, Windows, Node v24.14.0)

- `node --test scripts/tests/asset-fn.test.mjs`: **16/16 PASS** (fixture sintetis di folder temp OS; `Fn` asli hanya dibaca).
- `Fn` asli: fragmen 492.940 byte (`43652540…`), 246 chunk × 2000 (terakhir 1444), terkompresi 368.582 byte (`dc3736cb…`),
  terdekode 1.202.342 byte, sha256 `1dfa6e814bcac0cfd9488f1bb24a96fe1ac09de14c68ff745c2a65cccfc0581a`; header gzip mtime 0, flags 0, XFL 2, OS 10.
- `decode` → `encode --check` pada `Fn` asli: unchanged, byte fragmen dipertahankan.
- Artifact `dist/worker.js` tetap `62b20468…acfa`, 1.368.011 byte; verify-all penuh run `2026-12-07T165857387Z-22244`: 15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE.
- Tes ini **bukan** stage wajib (tidak ada A12); kebijakan verifikasi dan CI tidak diubah.

## Pemakaian MCFITUR-36

MCFITUR-36 (polling sadar-visibilitas) mengedit `Fn` lewat alur di atas, lalu mencatat `authoritativeDecodedSha256` hasil
edit sebagai kandidat `reviewedAssets.Fn` untuk di-review dan disetujui manusia.
