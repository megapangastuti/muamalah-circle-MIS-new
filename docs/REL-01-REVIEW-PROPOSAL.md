# REL-01 — proposal review, belum disetujui

Baseline sumber `972ec17`. Agen tidak menjalankan build atau tes; hasil fokus di bawah dijalankan pemilik.
Persetujuan manusia dan aktivasi dicatat pada tindak lanjut di bawah; gate penuh masih menunggu pemilik.

Digest SHA-256 input bytes UTF-8 hasil dekompresi Fn (algoritma `scripts/asset-fn.mjs`):
terdahulu `afc910c10008b821fb6428df087d741900c65c169747f761102d786c2d5833d4`;
kandidat disetujui manusia melalui Issue #42 `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa`.
Potongan lengkap sebelum/sesudah yang berubah ada di `REL-01-FN-DECODED-DIFF.txt`.

## Penilaian asersi historis

Baseline historis tetap MCFITUR-31 SHA-256
`6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`;
Track H tetap harus menjalankan asersi pada fixture historis.

| ID | Lokasi | Asersi lama dan dampak kandidat | Deklarasi dan equivalent |
|---|---|---|---|
| HC02 | `alat-uji/mcfitur31/test.mjs:168` | Fn identik MCFITUR-30 + patch T3/T4/T5; Fn kandidat berubah. | Divergence MCFITUR-36 sudah ada; hanya digest diusulkan berubah setelah review. AE-ASSET-Fn dan AE-CLIENT-PATCHES tetap berlaku. |
| HC07 | `alat-uji/mcfitur31/test-t3.mjs:70` | Perbandingan rantai patch Fn; kandidat berubah. | Deklarasi yang ada tetap; equivalent sama HC02. |
| HC10 | `alat-uji/mcfitur31/test-t4.mjs:160` | Fn sama dengan rantai patch historis; kandidat berubah. | Deklarasi yang ada tetap; equivalent sama HC02. |
| HC14 | `alat-uji/mcfitur31/test-t5.mjs:266` | Fn sama dengan rantai patch historis; kandidat berubah. | Deklarasi yang ada tetap; equivalent sama HC02. |
| HC17 | `alat-uji/mcfitur31/test-t2c.mjs:182` | Blob Fn identik T5/T2b; kandidat berubah; Jn/zn/Hn tidak diubah. | Deklarasi yang ada tetap; AE-ASSET-Fn dan equivalent blob lain tetap. |
| HC22 | `alat-uji/mcfitur31/test-t4.mjs:161` | Fn aktif identik build presence-ON historis; kandidat berubah. | Deklarasi yang ada tetap; AE-PRESENCE-FLAG dan AE-ASSET-Fn tetap berlaku. |
| HC23 | `alat-uji/mcfitur31/test-t2c.mjs:188` | Diff multiset T2b/T2c hanya situs baca historis; backend kandidat mengubah baris tambahan. | Deklarasi yang ada tetap; AE-CRITICAL-READS tetap berlaku. |

Asersi di atas sudah dideklarasikan sebelumnya; jangan menambah pola wildcard atau deklarasi duplikat.
Alasan dan digest lama tidak boleh diubah sebelum review manusia, dan equivalent aktif harus tetap lulus.
AE-ASSET-Fn memeriksa identitas digest, bukan perilaku. Pemilik melaporkan suite `rel01-read-integrity.mjs`
27 skenario, 0 gagal, exit 0; output belum mencatat hash atau run ID. UAT browser tetap diperlukan.

## Draft perubahan kebijakan untuk review, bukan patch siap diterapkan

Diff hanya mengganti digest `reviewedAssets.Fn` pada HC02, tanpa mengubah alasan atau referensi
persetujuan historis. Aktivasi memerlukan persetujuan manusia tertulis untuk digest baru secara
terpisah; field lama tetap membuktikan persetujuan historis saja, bukan persetujuan baru.
Registry mengumpulkan digest dari seluruh deklarasi valid; tidak ada deklarasi HC02 tambahan.

## A10

`scripts/verify-all.mjs` mensyaratkan tepat 131 skenario dan 552 cek, serta 9 workload/63 asersi
resource. Penambahan enam skenario pada A10 dan satu cek tambahan R02 secara statis mengusulkan
137 skenario/571 cek, tanpa mengubah 9/63. Run standalone pemilik mencatat 137/137, 571/571,
9 workload dan 63/63 asersi, artifact `d7ad63b269467edbbee3596bd9bb0dbb8ae7c676b57822dbc94b7c9d33a08e7c`;
runId null, bukan evidence gate penuh.
Penyesuaian angka dan penambahan ID wajib memerlukan diff evidence terpisah yang direview;
jangan mengurangi ambang, resource assertion, atau mandatory stage. Suite REL-01 terpisah
tidak otomatis menjadi bagian gate; harus diputuskan integrasinya secara ditinjau.

Diff yang telah diaktifkan berdasarkan Issue #42: `REL-01-HISTORICAL-PROPOSED.diff` dan `REL-01-A10-PROPOSED.diff` (integrasi suite ke A10, termasuk
run ID, hash artifact, status subprocess dan jumlah skenario). Tes negatif untuk output hilang,
identitas salah, exit gagal dan evidence stale masih harus dijalankan.
Suite khusus memiliki 26 skenario correctness yang sebagian tumpang tindih dengan 137 skenario A10; jumlah
tidak boleh dijumlahkan sebagai cakupan unik. Output suite standalone lama tidak mengikat hash.

Identitas artifact A10 lama yang dilaporkan cocok dengan hash file `dist/worker.js`, provenance,
gabungan byte fragmen dan Fn decoded yang diperiksa secara read-only. Status NOT canonical artinya
hash/ukuran bukan snapshot MCFITUR-31 yang dipin; tidak menunjukkan A2 atau gate penuh lulus.
Fn telah berubah setelah run tersebut; hasil lama bukan bukti untuk Fn kandidat saat ini.

## Perbandingan resource — bukti kandidat sebelumnya

Reviewer independen melaporkan empat kasus, tanpa tambahan operasi notif KV, total KV, Notion,
atau API eksternal. Ini bukti mock untuk kandidat sebelum perubahan Fn terbaru, bukan pengukuran produksi.

Empat kasus dengan fixture, cookie, mock network dan kondisi cache dingin yang setara:
mark satu dan no-op untuk kedua endpoint. Hasil menyajikan notif KV, seluruh operasi KV
(termasuk overhead autentikasi), Notion serta API mock lain. Alat menggunakan dua instance
module dan mock terpisah; tidak membuktikan biaya atau konsistensi produksi.
Perintah ini menggunakan direktori sementara baru, tanpa menimpa dist atau evidence gate.

```powershell
$relDir = Join-Path $env:TEMP ("rel01-resource-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $relDir | Out-Null
$relBase = Join-Path $relDir "baseline"
New-Item -ItemType Directory -Path $relBase | Out-Null
git archive --format=tar --output="$relDir/baseline.tar" 972ec17
tar -xf "$relDir/baseline.tar" -C $relBase
node "$relBase/scripts/build.mjs" --out "$relDir/baseline-worker.js"
Copy-Item dist/worker.js "$relDir/candidate-worker.js"
Get-FileHash -Algorithm SHA256 "$relDir/candidate-worker.js"
node alat-uji/mcfitur35a/rel01-resource-compare.mjs "$relDir/baseline-worker.js" "$relDir/candidate-worker.js" | Tee-Object -FilePath "$relDir/resource-comparison.json"
$LASTEXITCODE
```

Pastikan hash kandidat sama dengan `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277`.
Periksa exit code, identitas baseline, setiap kasus, delta Notion/API lain dan total operasi KV;
jangan menyebut hasil PASS sebelum dijalankan. Notion dan API lain dihitung dengan mock.

## Operasional

Put dapat berhasil tetapi mengembalikan error; pesan tidak menyatakan data pasti tidak tersimpan.
Cache isolate dan KV eventual consistency masih dapat menyebabkan stale read dan lost update.
Perubahan proyek, tugas, forum, riwayat/status notifikasi dan digest tetap tidak aman terhadap
seluruh penulisan bersamaan. Rollback kode ke `972ec17` tidak memulihkan data yang tertimpa.
Browser UAT perlu mencakup request tertunda/berurutan, badge, notifikasi baru, dan pergantian sesi.

## Koreksi A4 disetujui — verifikasi pemilik tertunda

Review teknis independen APPROVE; [persetujuan tambahan manusia pada Issue #42](https://github.com/megapangastuti/muamalah-circle-MIS-new/issues/42#issuecomment-7572353551) menyetujui diff SHA-256 `6a93d58ff2065cc0ad42dde84181dee3b631610f12a6faec4465e68140968f32`. Diff telah diterapkan; identitas file pasca-aktivasi dicatat di `PROGRESS.md`. Fallback pencocokan string historis berisiko lolos jika string berada dalam dead code; cakupan negatif tambahan dan isolasi evidence ditunda sebagai TEST-01. Identitas aplikasi tetap sama. A4, A9, A10 dan gate penuh pada perubahan ini masih harus dijalankan pemilik.

## Aktivasi REL-01 — menunggu verifikasi pemilik

Persetujuan tertulis maintainer manusia: [GitHub Issue #42](https://github.com/megapangastuti/muamalah-circle-MIS-new/issues/42), ditulis oleh maintainer `megapangastuti`. Issue tersebut menyetujui kandidat Fn `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa`, Worker `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277`, proposal historis `5e9b6dd2456e78237e980bbf1461ccc3df4721352676fb7c426adb8cb66025cf`, dan proposal A10 `127df786f36aa476d43b3e9dec44b38365813dc80cd61a1905d1fd52c30ed5d7`. Review teknis independen dilaporkan APPROVE bersyarat. Kedua diff tersebut diaktifkan setelah hash dan `git apply --check` cocok; referensi persetujuan historis tetap dipertahankan. Approval ini bukan persetujuan deploy atau pengganti review PR dan CI.

Suite fokus dan 63 asersi resource yang sudah lulus sebelumnya berlaku untuk kandidat sebelum perubahan Fn. Perbandingan resource untuk Worker final, regresi penuh, tes negatif serta UAT browser belum dijalankan. Validator hardening tetap tidak diaktifkan. L1 log/admin alert, normalisasi email notifikasi dan viewAs ditunda. Risiko lost-update lintas isolate pada proyek, tugas, forum, notifikasi dan digest belum diselesaikan.

## Evidence lanjutan — Engineering Gate lulus

Run pemilik `2026-12-10T021326548Z-2440`, Node v24.14.0, 776,9 detik, artifact `4cdf9f9a68f435b178d79102286dea3fa1123f0a8c078057433cf7c4a432e277`: 15 PASS, 0 FAIL, 0 NOT RUN, P1 NOT APPLICABLE. A4 556 lulus + 11 declared divergences, 0 gagal, 20 skip, 10/10 equivalent; A9 53/53 termasuk T3.6b; A10 137/137, 571 cek, 63 asersi, REL-01 26/26. H3 666/0/23; A5 34/34 dan 156 cek; A6 101 asersi; A11 41/41, 208 cek dan 4/4 mutan. Owner melaporkan uji perilaku guard dan mutasi lulus. Evidence gate mencatat `inputsUnchanged`, tetapi run dilakukan pada working tree kotor dan bukan bukti kelayakan rilis. Tidak gunakan `legacy-dist.json` yang ditimpa fixture A9 sebagai evidence A4 utama. Perbandingan resource final dan browser UAT masih menunggu; rollback kode tidak memulihkan data yang tertimpa, KV tetap eventual consistent, dan put yang gagal dapat memiliki hasil ambigu. Fallback string historis, isolasi evidence dan cakupan negatif tambahan tetap TEST-01. Tidak ada klaim deploy atau verifikasi produksi.
