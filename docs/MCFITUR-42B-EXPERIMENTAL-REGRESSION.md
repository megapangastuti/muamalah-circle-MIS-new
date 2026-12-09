# MCFITUR-42B — inventaris dan subset Track E

## Fase 42B.3 — persiapan workspace; eksekusi diblokir

Persetujuan `MCFITUR-42B-PHASE-3-OWNER-APPROVAL`. Pemeriksaan kode menemukan A6 mengambil 31 ID dan 101 metrik dari `resource-baseline.json`; `scripts/verify-all.mjs` mensyaratkan 14 exact, 58 budget, 29 characterized. A7 mengambil 10 entri dari `known-issues.json`; ekspektasi produksi adalah 8 reproduced (termasuk 2 partially mitigated), 1 resolved verified dan 1 simulation verified/browser pending. Ini inventaris, bukan hasil eksperimen.

Hambatan A7 terkonfirmasi dari inspeksi teks: `frontend.mjs` `decodeAppJs()` mensyaratkan baris persis `  Fn = [`, sedangkan artefak eksperimen yang tersedia memuat `].join(""), Fn = [` pada baris yang sama. Akibatnya CH-01 akan gagal sebelum seluruh A7 dapat diterima. Ini bukan bukti regresi bisnis; juga bukan alasan untuk mengubah asersi atau otomatis menyatakan kompatibel. A6 belum dijalankan dan belum diketahui hasilnya.

`scripts/experiments/esbuild/workspace-42b3.mjs` menyiapkan salinan independen dalam direktori acak di `tmp/esbuild-poc/regression/<run-id>/workspace/`, mencatat hash input asli dan salinan yang diperiksa serta identitas artefak dan Git di `preparation.json`. Ia tidak menjalankan suite, selalu melaporkan `BLOCKED`, dan exit 1; workspace bukan sandbox keamanan OS. Tidak ada penyalinan file environment, kredensial, bukti atau file Git. Input yang disalin persis:

- `alat-uji/mcfitur31/fnsandbox.mjs` dan `alat-uji/mcfitur33/fixtures.mjs`;
- `alat-uji/mcfitur34/frontend.mjs`, `lib.mjs`, `test-resources.mjs`, `test-known-issues.mjs`, `resource-baseline.json`, `known-issues.json`, `historical-only.json`;
- byte artefak eksperimen ke `workspace/experimental-worker.mjs`.

Suite asli tidak memanggil subprocess secara langsung; `lib.mjs` membuat salinan module di direktori temporer OS dan menggunakan fixture waktu, KV, cache, dan fetch sintetis. A6/A7 masing-masing menulis `alat-uji/mcfitur34/work/resource-results.json` dan `known-issue-results.json` relatif terhadap workspace. Belum ada runner yang mengumpulkan atau memvalidasi laporan tersebut. Guard fixture memeriksa request yang melewati fetch mock; ia tidak memblokir socket/DNS/UDP tingkat OS. Workerd Network Guard tidak mencakup proses Node ini.

Persiapan menolak traversal, komponen symlink/junction dan input file dengan jumlah hard link selain satu, dan memakai `COPYFILE_EXCL`. Pemeriksaan tersebut bukan jaminan terhadap perubahan filesystem bersamaan, reparse point yang tidak terdeteksi Node, atau seluruh ancestor di luar root repository. Belum ada tes negatif 42B.3; belum terbukti menolak setiap kasus yang diminta, termasuk stale/duplicate evidence, subprocess gagal, output tidak lengkap, perubahan artefak/bukti produksi, perubahan baseline dengan jumlah sama dan akses jaringan. **Jangan jalankan suite melalui workspace ini.** Sebelum eksekusi, pemilik perlu lingkungan offline atau firewall tingkat OS yang memblokir semua egress proses dan turunannya, tanpa kredensial produksi; kontrol tersebut harus diperiksa dengan sarana lokal yang aman tanpa menyentuh layanan produksi. Preflight yang dapat membuktikan kontrol ini belum tersedia.

Untuk menyiapkan salinan saja, setelah memastikan Node 24.14.0 dan artefak/provenance ada, di PowerShell dari root:

```powershell
node --version
node scripts/experiments/esbuild/workspace-42b3.mjs
$LASTEXITCODE
```

Persiapan memerlukan direktori `tmp/esbuild-poc/regression` yang sudah ada. Exit 1 memang diharapkan karena eksekusi diblokir; ini bukan hasil tes. Tidak ada perintah A6/A7 yang aman untuk disarankan sampai preflight jaringan dan validator evidence selesai. Sisa pekerjaan: runner dua suite, environment allowlist, validasi semua ID dan hasil serta status proses, snapshot semua bukti produksi, tes negatif yang diminta, dan ekuivalen decoder A7 yang ditinjau dengan mutant tanpa menyentuh suite asli. Bila pendekatan ekuivalen memerlukan perubahan harness bersama, minta persetujuan terpisah. Track E dan 42C tetap NO-GO.

Status: **belum diverifikasi; regresi penuh belum tersedia**. Persetujuan: `MCFITUR-42B-OWNER-APPROVAL`. Tidak ada build, tes, instalasi, deployment, atau mutasi Git yang dijalankan oleh agen. Track E bukan gate produksi. Identitas HEAD saat inspeksi `15851af8e94f1f473f451f5f5fce0cc240ccd50b`, tree `12d2771f9a6e67c89029b6e239435a070a5322f3`; branch `test/mcfitur-42b-esbuild-regression`. Working tree bersih sebelum pekerjaan. Identitas ini bukan pengganti identitas input aktual saat pemilik menjalankan tes.

Laporan lokal 42A yang ditemukan menunjuk commit `d9968c5`, bukan HEAD merge. Klaim pemilik mengenai Windows, Linux, pembanding dan CI produksi belum dapat dikonfirmasi seluruhnya dari laporan lokal itu; jangan menggunakannya sebagai bukti run 42B. Angka di bawah adalah ekspektasi kode, bukan hasil tes fase ini. Kebijakan aktual adalah 15 tahap wajib dan P1 NOT APPLICABLE.

## Inventaris gate

Keterangan: H = historis; P = khusus kebijakan produksi; K = dapat dikonfigurasi tetapi isolasi belum dibuktikan; S = bergantung format; I = butuh ekuivalen independen; U = belum diverifikasi. Kategori dapat tumpang tindih. Semua suite Node, mock/fixture dan hasil produksi umumnya di `alat-uji/mcfitur34/work/`; beberapa menggunakan direktori temporer OS dan subprocess. Jumlah berikut berasal dari `EXPECT` di `scripts/verify-all.mjs`, bukan jumlah cakupan unik; suite campuran juga menjalankan varian historis.

| Gate | Tujuan dan jumlah | Input dan ketergantungan | Klasifikasi; metode yang diperlukan |
|---|---|---|---|
| H1 | Rekonstruksi dan verifikasi historis 17 | Tree Git dipin, bridge, gzip adapter | H/P; pertahankan gate asli; bukan tes esbuild |
| H2 | Identitas negatif 27 | Fixture tree Git dan build | H/P; pertahankan gate asli |
| H3 | 7 suite historis: 666 lulus, 23 skip | Build historis, gzip adapter, laporan run-legacy | H/S; pertahankan tanpa menganggapnya cakupan esbuild |
| H4 | 13 negatif adapter gzip | build.js dipin, adapter, subprocess | H/P; tetap asli |
| A1 | Build dan provenance produksi | `dist/worker.js`, fragmen aktif | P; jangan jalankan sebagai Track E |
| A2 | 22 identitas, encoding, ekspor, determinisme | dist, provenance dan build produksi | P/I; ekuivalen provenance esbuild dan ekspor harus diuji independen |
| A3 | 31 smoke artefak | dist tetap; fixture runtime | K/U; isolasi path dan laporan serta verifikasi hitungan |
| A4 | 587 dieksekusi, 567 pass/divergensi, 20 skip; 10 ekuivalen | provider dist, lima suite campuran, registry, varian historis dan teks | S/H/K/U; audit setiap asersi dan adaptasi terisolasi, tanpa mengubah registry |
| A5 | 34 skenario, 156 cek; polling 25 skenario dan 6 mutant | `MC34_DIST`, fixture, instrumentasi dan frontend, laporan serta output polling | K/S/U; isolasi semua output, audit jangkar, jalankan asersi asli dan mutation polling |
| A6 | 31 skenario, 101 asersi: 14 exact, 58 budget, 29 characterized | `MC34_DIST`, fixture, baseline | K/U; gunakan baseline yang sama dan laporan terisolasi |
| A7 | 10 known issue: 8 reproduksi termasuk 2 parsial, 1 resolved, 1 browser pending | `MC34_DIST`, registry dan mock konkurensi | K/U; pertahankan klasifikasi dan syarat bukti A10 |
| A8 | 30 negatif asli | subprocess, fixture, path dan laporan | K/S/U; audit efek samping dan isolasi dahulu |
| A9 | 51 tes transisi | Git, build, release, fixture dan output | P/H/U; jalankan gate produksi asli; pisahkan ekuivalen Track E |
| A10 | 131 skenario, 552 cek; 9 workload dan 63 asersi resource | `MC34_DIST`, fixture, output evidence, notifikasi/digest/Gmail | K/S/U; pertahankan semua ID, tes gagal, quota dan refresh |
| A11 | 41 skenario, 208 cek, 4 mutant | `MC34_DIST`, konfigurasi runtime, instrumentasi dan evidence | K/S/U; isolasi output dan buktikan seluruh mutant tertangkap |
| P1 | 34 cek identitas pra-G5 | bridge dan artefak historis | P/H; NOT APPLICABLE pada kebijakan aktif |

Detail asersi individual H3/A4, lokasi tiap file evidence dan seluruh dependensi jaringan masih perlu inventaris per-suite; tabel ini belum memenuhi inventaris per-asersi. `historical-only.json`, `active-equivalents.mjs`, `POLLING_EXPECT`, dan validator A10/A11 adalah sumber rinci yang harus diaudit. Perubahan format esbuild tidak otomatis membenarkan kegagalan: contoh jangkar `Ht` di `alat-uji/mcfitur34/lib.mjs` mengamankan instrumentasi tepat satu binding, sehingga ekuivalen harus membuktikan binding yang benar, ketunggalan, dan membunuh mutant jangkar hilang/ganda. Belum ada ekuivalen semacam itu yang diimplementasikan atau dibuktikan. Jangan mengganti asersi historis, mengubah divergence, atau menerima pencarian string yang lebih lemah.

## Subset yang disiapkan

`track-e.mjs` memeriksa provenance yang ada, hash/ukuran kedua artefak, identitas sumber dan sebagian input 42A, Git, dan isi direktori bukti produksi `alat-uji/mcfitur34/work` sebelum/sesudah. Subprocess `track-e-smoke.mjs` mengimpor byte artefak eksperimen langsung, menggunakan fixture sintetis, memeriksa tiga ekspor/handler, 401 anonim, dan `network.unexpected` fixture: **5 asersi, 1 skenario**. Exit code aktual dan hasil disimpan di `tmp/esbuild-poc/regression/<nonce>/evidence.json`; kegagalan ditulis sebagai `failure.json`. Tidak ada suite produksi yang digunakan ulang dalam subset ini; tidak ada ekuivalen format yang terverifikasi. Bukti tidak mengklaim full PASS.

Isolasi jaringan belum lengkap: mock fetch saja tidak memblokir seluruh akses socket, DNS, UDP atau modul Node; jangan menjalankan tanpa isolasi jaringan tingkat OS. Snapshot hanya mencakup direktori bukti tersebut, bukan seluruh lokasi bukti produksi. Tidak ada validator bukti terpisah atau negative/mutation tests 42B; penolakan wrong artifact, perubahan artefak dan perubahan direktori yang dipantau ada dalam kode tetapi belum diuji. Stale evidence, missing/duplicate suite, failed subprocess, missing coverage, invalid equivalent dan unexpected network belum dibuktikan oleh tes negatif. Subprocess gagal sebelum JSON dapat dilaporkan sebagai bukti hilang; failure record belum menyimpan kode keluar. Tidak ada bukti known issue 42B. Identitas bukan perlindungan terhadap kode pengujian yang sengaja memalsukan laporan.

Sandbox repository terisolasi berpotensi memungkinkan penggunaan `MC34_DIST`, tetapi sebagian harness memakai path root, output tetap, proses turunan, Git dan jangkar format; pemindahan harus diuji dan ditinjau, termasuk penguncian path, pencegahan escape/symlink, semua file evidence dan pencegahan egress OS. Tidak ada penggantian sementara `dist/worker.js` yang diizinkan. Full coverage belum dapat dijamin dalam subset ini; ruang lingkup lanjutan terkecil adalah pengembangan harness dan tes negatif tambahan di direktori eksperimen yang sudah disetujui. Jika isolasi memerlukan perubahan suite asli atau safety control, minta persetujuan ruang lingkup terpisah.

## Perintah pemilik dan penerimaan

Setelah memastikan Node 24.14.0, artefak dan provenance 42A masih tersedia, jalankan hanya pada lingkungan offline yang terisolasi dari jaringan dan produksi:

```powershell
node --version
node scripts/experiments/esbuild/track-e.mjs
$LASTEXITCODE
Get-ChildItem tmp/esbuild-poc/regression -Directory | Sort-Object LastWriteTime -Descending | Select-Object -First 1 | ForEach-Object { Get-Content (Join-Path $_.FullName 'evidence.json') }
```

Subset diterima hanya jika exit 0, satu `E-smoke` PASS, 5 asersi dan satu skenario, hash cocok, serta identitas dan bukti produksi tetap. Ini **bukan** kriteria penerimaan regresi penuh. Penerimaan penuh memerlukan inventaris lengkap setiap asersi, semua cakupan aktif pada artefak eksperimen atau ekuivalen yang terbukti dengan mutant, seluruh tes negatif bukti dan egress, known-issue terpisah, dan hasil pemilik. Rekomendasi 42C: **NO-GO** sampai celah itu tertutup dan hasil diverifikasi; adopsi bundler produksi tetap NO-GO. Rollback subset: revert berkas baru 42B dan entri progress; output ignored dapat dihapus pemilik setelah memastikan tidak ada run aktif.
