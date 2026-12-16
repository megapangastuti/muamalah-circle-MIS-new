# REC-02C — Integrasi PR #67 (MCFITUR-57: Akun Notion guest)

Status: **AP-C dan AP-D AKTIF di working tree (16 Des 2026). Verifikasi terfokus owner 60/60 PASS. Menunggu unit test, gate penuh, 16 suite dari clean checkout, CI hosted, review, dan UAT** (belum di-stage, belum di-commit, belum di-push, belum di-deploy). Bagian §1–§10 adalah catatan implementasi awal. §11–§15 mencatat koreksi, verifikasi, dan aktivasi.

## 1. Status git

| Item | Nilai |
|---|---|
| Branch | `fix/rec-02c-pr67-integration`, dibuat dari `development` `862bd87` (= `origin/development` setelah `git fetch origin`; `pull --ff-only` = *Already up to date*) |
| Merge | `git merge --no-ff --no-commit 1c26648753d8f92399585289356a3a49a8b1021f` (head PR #67, tidak berubah). `MERGE_HEAD` dipertahankan, jadi leluhur PR asli tetap utuh. |
| Leluhur | REC-02A `90d9cc4` dan REC-02B `bf934c5` ada di riwayat |
| Konflik | Hanya `docs/PROGRESS.md`. Kedua sisi disimpan: entri REC-02B lalu entri MCFITUR-57 asli. Penanda konflik dihapus, file belum di-stage. |
| Yang dipertahankan | Stash DX-01, worktree, ARCH-03A `e731131`, salinan kerja `tmp/asset-fn` (`afc910c1…`), branch PR #64–#68 |

## 2. Keputusan owner (16 Des 2026)

- **D1 (disetujui dengan cakupan terbatas):**
  - Penautan otomatis hanya untuk guest yang ditemukan lewat Task Board.
  - Pencocokan lewat `/users` untuk anggota workspace tidak berubah, tanpa penautan permanen.
  - Perilaku Koordinator tidak berubah.
  - Akun Notion yang diisi manual tetap menang.
  - Kecocokan yang ambigu atau tidak bisa diverifikasi harus ditautkan manual.
- **D2 (disetujui):** MCFITUR-57 masuk inventaris suite fitur wajib (15 → 16). Gate 15 stage tidak berubah. Lihat usulan AP-D.
- **D3 (disetujui):** penanda versi di fragmen 33 menjadi `MCFITUR-57`.

## 3. Temuan C1: penautan permanen dihentikan

- **Notion API tidak punya update bersyarat** (If-Match, versi, atau compare-and-set) untuk `PATCH /v1/pages/:id`. Ini sesuai dokumentasi publik yang kami ketahui. Pencarian di developers.notion.com pada 16 Des 2026 tidak menemukan mekanisme semacam itu, tetapi dokumen referensinya tidak dibaca langsung baris per baris.
- **Membaca ulang sebelum menulis tetap tidak atomik.** Admin bisa mengisi "Akun Notion" secara manual di antara GET dan PATCH, lalu PATCH aplikasi menimpanya. Membandingkan `last_edited_time` atau memverifikasi setelah menulis hanya bisa mendeteksi setelah kejadian, bukan mencegah.
- **Dampaknya lebih luas dari `Fa()`.** "Akun Notion" yang tersimpan dipakai di banyak tempat lain:
  - session `notionId` saat login berikutnya;
  - daftar pemilih anggota (`22-legacy-ms.js`);
  - pencocokan assignee proyek (`15-mcpj-project-helpers.js`);
  - kepemilikan tugas (`31-legacy-Zo.js`).

  Jadi tautan yang salah atau tertimpa akan memengaruhi otorisasi di banyak tempat.
- **Kesimpulan:** sesuai instruksi owner, bagian penulisan permanen **dihentikan** dan risiko sisanya tidak diterima atas nama owner. Kode PR (`mc57LinkAccount` beserta `console.warn`) dihapus.
- **Alternatif penautan permanen** (perlu keputusan owner terpisah):

| Opsi | Cara | Catatan |
|---|---|---|
| A | Owner menerima secara eksplisit sisa race yang singkat. Penulisan dijaga baca ulang, cek identitas, cooldown, dan `retryAmbiguousWrites:false`. | Tetap tidak atomik. Butuh persetujuan risiko tertulis. |
| B | Saran penautan ditampilkan di menu Pengguna. Koordinator mengonfirmasi dengan satu klik, dan penulisan dilakukan oleh admin. | Paling aman. Perlu perubahan frontend (Fn), sehingga AP-A/AP-B perlu diubah. |
| C | Tetap sementara saja. **Ini yang diterapkan sekarang.** | Tidak ada penulisan. Biaya lookup berulang (lihat §7). |

## 4. Perubahan kode

**`src/legacy/28-legacy-zs.js`**
- **`Fa()`**: urutan tetap sama. `a.notionId` dicek dulu, lalu "Akun Notion" di baris akses, lalu `/users`. Hanya jika `/users` tidak menemukan apa pun, `mc57GuestId()` dipanggil. Hasilnya tidak pernah ditulis.
- **`mc57PeopleMap()`** membangun `Map` email→ID dari properti people di halaman Task Board mentah:
  - email dinormalisasi dengan `le()` (trim + huruf kecil), sama seperti daftar akses;
  - ID dinormalisasi dengan `x()`;
  - satu email dengan dua ID berbeda ditandai `MC57_AMBIG` dan tidak pernah dicocokkan.
- **`mc57Attach()`** dan **`mc57GuestMap()`**:
  - peta disimpan sebagai properti non-enumerable di nilai cache `vol-notion`, jadi umurnya selalu sama dengan cache itu (C4);
  - `mc57Pending` memastikan hanya ada satu pemuatan Task Board per isolate pada satu waktu (C2). Ini perlindungan lokal per isolate, **bukan kunci terdistribusi**.
- **`mc57GuestId()`** menerapkan aturan identitas (§5).

**`src/legacy/23-legacy-ls.js`**
- `Ba()` mengembalikan hasil yang sama, dibungkus `mc57Attach()`.
- Baris `gr("mc57-guest-ids", …)` dari PR dihapus, sehingga tidak ada lagi cache memori yang berdiri sendiri.

**`src/legacy/33-mc6-control-center.js`**
- `version: "MCFITUR-57"` (D3). Semua asersi versi lain memakai `>=`.

**`alat-uji/mcfitur57/test-auto-akun-notion.mjs`**
- Diganti dengan suite berbasis artefak (§6).

**Yang tidak berubah**
- Fn `11-asset-Fn-app-js.js` tetap `b13ac06b…` / 1.328.868, sehingga tidak ada perubahan call site frontend.
- KV, polling, timer, endpoint, format response, dan skema Notion tidak berubah.

## 5. Aturan identitas dan otorisasi

Sebuah kecocokan guest dipakai hanya jika **semua** syarat berikut terpenuhi. Jika satu saja gagal, hasilnya `null` dan akun harus ditautkan manual.

1. Pengguna bukan Koordinator, baik menurut session maupun baris akses.
2. Baris Akses Website ada dan aktif.
3. Email yang dipakai adalah email login Google, atau "Email Notion" yang diisi admin (sama seperti jalur `/users`). Email ini harus masih sama dengan identitas di baris akses yang terbaca sekarang. Jika session lama menyebut email yang sudah dipindah admin, kecocokan ditolak.
4. Tepat satu akun website yang mengklaim email itu.
5. Email itu ada di peta Task Board dan tidak ambigu.
6. ID kandidat belum menjadi "Akun Notion" akun website lain.
7. ID kandidat bukan anggota workspace, dan daftar `/users` berhasil dibaca. Jika `/users` gagal, statusnya tidak bisa diverifikasi, jadi ditolak.

**Siapa yang memakai hasil `Fa()`**
- `GET /api/tasks/mine` dan `GET /api/volunteer`: tugas milik sendiri.
- Dashboard `Wo`.
- Diagnosis pengaturan (hanya boolean `myLinked`).
- `PATCH /api/tasks/:id`: kepemilikan tugas Task Board, Zoom/Livestream, dan to-do divisi.

Kecocokan guest hanya memberi hak yang sama dengan kecocokan lewat `/users`, karena email Notion sama dengan identitas tepercaya. Kecocokan itu dikembalikan setelah semua validasi selesai, jadi tidak ada hak yang diberikan dari kandidat yang belum diverifikasi.

**Yang tidak keluar ke browser:** peta email→ID tidak pernah dikirim ke browser. Tidak ada endpoint baru dan tidak ada data pribadi baru di response. SEC-01 s.d. SEC-03 tidak bertambah dan tetap terbuka di `docs/SECURITY-BACKLOG-SEC-01-03.md`.

## 6. Tes: `alat-uji/mcfitur57/test-auto-akun-notion.mjs` (belum dijalankan)

Tes ini menjalankan `dist/worker.js` asli lewat `GET /api/tasks/mine` dan `PATCH /api/tasks/:id`. Notion diganti mock sintetis di dalam proses, dan setiap kasus memakai isolate baru. Versi awal: 23 kasus plus 8 mutan (31 skenario). Hasil owner 24/31. Versi final: 27 kasus + 8 mutan = 35 skenario, dengan hasil owner **35/35**; lihat §11–§13.

**Kasus:**
- guest-unique-match
- existing-manual-account
- workspace-member
- koordinator
- unmatched-guest (lookup berulang dibatasi)
- write-faults-no-write
- ambiguous-write-never-attempted
- manual-link-after-cache-refresh (setara pengecekan "baca ulang menemukan akun baru terisi")
- access-read-failure
- access-read-malformed
- changed-identity
- ambiguous-email
- conflicting-ownership
- duplicate-account-claim
- two-users-isolation
- email-normalization
- admin-notion-email
- member-candidate-rejected
- users-unverifiable
- member-precedence
- concurrent-requests
- cache-lifecycle
- no-personal-data-exposure

**Mutan** (diterapkan pada salinan artefak sementara, bukan pada `dist/` atau `src/`):

| Mutan | Kasus yang harus mendeteksi |
|---|---|
| missing-koordinator-exclusion | koordinator |
| missing-ambiguity-rejection | ambiguous-email |
| missing-guest-only-member-check | member-candidate-rejected |
| missing-guest-only-precedence | member-precedence |
| missing-identity-recheck | changed-identity |
| missing-ownership-conflict-check | conflicting-ownership |
| reintroduced-persistent-write | guest-unique-match, write-faults-no-write, ambiguous-write-never-attempted |
| missing-single-flight | concurrent-requests |

Tiga mutan yang diminta owner (fresh-read guard yang hilang, cooldown yang hilang, dan perlindungan retry penulisan ambigu yang hilang) **tidak berlaku**, karena jalur penulisannya memang tidak dikirim. Penggantinya adalah mutan `reintroduced-persistent-write`, yang harus tertangkap oleh asersi "tidak ada penulisan".

**Tujuh asersi asli PR #67:**
- 1, 3, 4, 5, dan 6 dipertahankan.
- 2 ("Akun Notion written once") dan 7 ("write-back failure still returns id") **digantikan** oleh asersi bahwa tidak ada penulisan. Pemetaannya tercatat di kepala file tes.

**Batasan tes:**
- Kasus-kasus ini belum pernah dijalankan.
- Mock Notion dibuat khusus untuk suite ini. Mock bersama MCFITUR-33 tidak diubah, sehingga baseline resource tidak tersentuh.
- Kasus `concurrent-requests` dan mutan single-flight bergantung pada urutan eksekusi request secara bergantian di dalam satu proses. Jika hasil owner menunjukkan "NOT DETECTED", tesnya yang perlu diperbaiki, bukan kodenya.

## 7. Dampak resource (estimasi, belum diukur)

| Situasi | Tambahan Notion API dibanding `development` |
|---|---|
| Akun sudah tertaut (session atau "Akun Notion") | 0 |
| Anggota workspace (ditemukan `/users`) | 0 |
| Koordinator yang belum tertaut | 0 |
| Guest yang belum tertaut, cache `vol-notion` hangat | 0 (`/users` sudah di-cache 600 detik oleh `userIdByEmail`) |
| Guest yang belum tertaut, cache `vol-notion` dingin | 1 kali `Ba()` = 3 query penuh (proyek, tim, Task Board), masing-masing 1–10 halaman. Paling sering sekali per isolate per 120 detik, atau setelah ada update tugas (`clearCache("dash:")`). Request yang datang bersamaan berbagi satu pemuatan. |
| `/users` gagal | +1 GET `/users` per lookup guest (tidak di-cache saat gagal), dan hasilnya ditolak |
| Penulisan | 0. Versi PR asli melakukan ≥1 PATCH ditambah 1 query ulang access-list per pengguna per isolate. |

Worker invocation, KV read/write, polling, dan timer: tidak berubah (0).

## 8. Persetujuan (AP)

| ID | Status |
|---|---|
| AP-A | Tidak diubah. Fn tetap `b13ac06b…`. |
| AP-B | Tidak diubah. Tidak ada call site frontend baru; manifest tetap 46 entri. |
| AP-C | **Usulan.** Pin produksi dan eksperimental harus diganti karena fragmen 23, 28, dan 33 berubah. Angkanya diisi dari pengukuran owner; lihat `docs/rec02c-approvals/README.md`. |
| AP-D | **Usulan, belum aktif.** Runner menjadi 16 suite. Diff: `docs/rec02c-approvals/AP-D-feature-suite-runner.diff` (lolos `git apply --check`). |

## 9. Yang masih tertunda

1. Owner menjalankan verifikasi terfokus: build, suite MCFITUR-57, MCFITUR-56/52, unit test, ukur identitas artefak, dan `esbuild/verify.mjs` (yang diharapkan gagal pada pin lama sampai AP-C aktif).
2. Persetujuan dan aktivasi AP-C serta AP-D.
3. Staging, commit, dan PR (masing-masing perlu izin). Lalu gate penuh (15 PASS dengan P1 NOT APPLICABLE) dan 16 suite dari clean checkout, CI hosted, dan review kontributor.
4. **UAT di browser dan HP:**
   - guest yang sudah di-assign tugas: pesan "belum cocok" hilang, tugasnya tampil dan bisa diubah;
   - kolom "Akun Notion" di Notion **tetap kosong**, karena tidak ada penulisan;
   - guest yang belum di-assign tetap belum tertaut;
   - akun yang ditautkan manual tetap menang;
   - anggota workspace dan Koordinator tidak berubah;
   - guest tidak bisa mengubah tugas orang lain.
5. Keputusan opsional dari owner tentang penautan permanen (opsi A/B di §3).
6. Notion Peta Fitur dan Permintaan Fitur MCFITUR-57 belum diperbarui.

## 10. Rollback

- Sebelum commit: `git merge --abort` mengembalikan `development` `862bd87` dan menghapus semua perubahan REC-02C di branch ini.
- Setelah deploy: kembali ke versi Worker sebelumnya lewat Cloudflare Deployments.

Tidak ada data Notion yang ditulis oleh fitur ini, jadi tidak ada yang perlu dibersihkan.

## 11. Batch koreksi tes setelah verifikasi owner pertama (16 Des 2026)

**Keputusan owner: opsi C.** Kecocokan guest hanya berlaku sementara, per request, dan tidak ada penulisan otomatis ke "Akun Notion". Penautan permanen ditolak karena Notion API tidak punya update bersyarat (lihat §3). Membaca ulang sebelum menulis tidak bisa mencegah tertimpanya tautan manual yang diisi admin pada saat yang sama. Padahal "Akun Notion" juga dipakai untuk session, pemilih anggota, pencocokan assignee proyek, dan kepemilikan tugas.

**Hasil owner pertama:** MCFITUR-57 **24/31** (kasus 16/23, mutan 8/8).

**Batasan eksekusi Claude:** plugin privasi menolak setiap perintah yang menyentuh `dist/worker.js` atau `scripts/build.mjs`. Karena itu Claude tidak pernah menjalankan suite pada artefak. Semua hasil eksekusi di bawah ini berasal dari owner.

### 11.1 Tujuh kegagalan awal

| Kasus | Akar masalah | Klasifikasi |
|---|---|---|
| guest-unique-match (2 vs 1) | Setelah guest cocok, `or()` (`30-legacy-mckoor.js:116-122`) menjalankan query Task Board terfilter `Assign contains <id>`. Query ini wajib untuk setiap akun tertaut dan sama dengan baseline `862bd87`. Tes menghitungnya bersama muatan penuh `Ba()`. | Cacat harness (atribusi) |
| existing-manual-account (1/0) | Angka 1 adalah query terfilter baseline untuk akun manual. | Cacat harness |
| workspace-member (1) | Query terfilter baseline untuk anggota workspace. | Cacat harness |
| concurrent-requests (6) | 1 muatan penuh ditambah 5 query terfilter. | Cacat harness |
| cache-lifecycle (3/5/7) | Muatan penuh 1/2/3, masing-masing ditambah 2 query terfilter per siklus. | Cacat harness |
| no-personal-data-exposure (3) | Mock mengabaikan filter Notion, sehingga tugas milik G2 ikut terkirim. Isinya email G2, ID G2, dan ID G1 sendiri (sah sebagai assignee tugasnya sendiri). | Cacat mock, dan asersinya terlalu kasar |
| changed-identity | Setiap request `/api` membangun ulang user lewat `Ei()` (`26-legacy-Ss.js:757-784`) dari baris akses terkini. Fixture salah mengira email di session yang menang. Kecocokan yang dihasilkan benar. | Cacat fixture; bukan pelemahan otorisasi |

Tidak ada cacat produksi REC-02C yang terbukti, jadi kode produksi tidak diubah.

### 11.2 Koreksi yang diterapkan

- **Mock Notion menghormati filter people Task Board**, seperti Notion asli. Filter yang tidak dimodelkan menghasilkan 400 dan membuat kasus gagal.
- **Atribusi resource dipisah:**
  - `guestLoads()` = muatan penuh `Ba()`, yaitu **biaya tambahan** MCFITUR-57 (1 Task Board + 1 proyek + 1 tim);
  - `endpointBoard()` = query terfilter, **baseline**.

  Anggaran tambahan tetap ketat: 1 muatan per isolate per siklus cache, dan 0 untuk akun tertaut, anggota workspace, Koordinator, serta akun yang dicabut.
- **`changed-identity` diganti dua kasus:**
  - `current-row-identity-wins`: identitas terkini dari admin yang dipakai, dan identitas lama di session tidak memberi izin;
  - `stale-session-email`: admin mengosongkan Email Notion dan memberikannya ke akun lain. Hanya cek ulang identitas REC-02C yang mencegah kecocokan ke akun orang lain.
- **Siklus hidup identitas dan pencabutan akses:**
  - `revoked-inactive` dan `revoked-removed`: 401 untuk baca dan tulis, tanpa lookup guest;
  - `revoked-after-cache-refresh`: akses hilang setelah cache daftar akses diperbarui;
  - `manual-link-after-cache-refresh`: tautan manual menang.
- **Privasi dibuat presisi:**
  - bentuk response tidak berubah;
  - hanya tugas yang meng-assign user yang dikembalikan;
  - tidak ada data dari tugas orang lain dan tidak ada isi peta guest;
  - email orang lain hanya muncul sebagai co-assignee tugas milik user sendiri.

  Field `assignees {id, name, email, avatar}` sudah ada di baseline untuk setiap akun tertaut (`04-notion-api-client.js:181-187`, `30-legacy-mckoor.js:136`), dan masuk cakupan SEC-03.
- **Deteksi mutan berbasis kontrol:** sebuah mutan hanya terdeteksi jika asersi yang dituju lulus pada artefak asli, kasus kontrolnya lulus penuh, dan asersi **yang sama** gagal pada mutan. Exception atau pengaman hang tidak pernah dihitung sebagai deteksi. Dua mutan sebelumnya "lulus" tanpa kontrol yang sah:
  - `missing-identity-recheck` sekarang memakai `stale-session-email`;
  - `missing-single-flight` memakai asersi muatan penuh = 1.

Hasilnya 27 kasus + 8 mutan = **35 skenario**.

**Hasil owner kedua:** **34/35**. Kasus 27/27, mutan 7/8; `mutant-missing-single-flight` tercatat NOT DETECTED.

## 12. Koreksi barrier single-flight

**Akar masalah** (dari penelusuran kode):
- Mutan memang menghapus single-flight: setiap panggilan menjalankan `Ba(e)` sendiri.
- Namun cache memori `vol-notion` (`a.cached`, tanpa single-flight) sudah terisi oleh request pertama sebelum request lain sampai ke lookup guest.
- Penyebabnya: setiap request lebih dulu menunggu WebCrypto, yaitu `sign` di tes dan `crypto.subtle.verify` di `Gn()`. WebCrypto selesai di thread pool pada waktu nyata yang berbeda-beda, sedangkan respons mock selesai seketika. Jadi request-request itu praktis tidak tumpang tindih.

**Koreksi** (hanya di tes, khusus kasus `concurrent-requests` dengan `sync: 5`; kode produksi tidak berubah). Kedua gerbang dibuka oleh **kejadian**, bukan jeda waktu:
- **Gerbang 1:** semua respons Notion ditahan sampai kelima request mengirim query daftar akses. Saat itu kelimanya sudah lolos cek sesi dan cache belum bisa terisi. Ada asersi "5 kedatangan".
- **Gerbang 2:** respons Task Board penuh (tanpa filter) ditahan sampai salah satu terjadi:
  - ada 5 muatan penuh (mutan, alasan `arrivals`), atau
  - isolate **diam**: tidak ada request Notion baru selama **200 putaran event loop** (`setImmediate`) berturut-turut (versi asli, alasan `quiescent`).

  Pada versi asli, empat request lain menunggu promise yang sama dan tidak mengirim apa pun, sehingga tidak bisa macet.
- **Pengaman hang:** batas jam dinding 10 detik hanya mencegah proses tergantung. Jika pengaman itu yang membuka gerbang, kasus gagal pada asersi tersendiri, dan kegagalan itu tidak pernah dihitung sebagai deteksi.
- **Deteksi ketat untuk mutan single-flight:** kontrol lulus penuh, asersi muatan = 1 gagal pada mutan, dan semua asersi lain di kasus itu tetap lulus.
- Query terfilter dan atribusi resource tidak berubah.

**Simulasi terisolasi vs verifikasi artefak:**
- Claude menjalankan simulasi di scratchpad dengan salinan persis `makeSync` dan request sintetis, tanpa artefak. Hasilnya: versi asli 1 muatan (`quiescent`), mutan 5 muatan (`arrivals`), pengaman tidak terpicu.
- Simulasi itu hanya menunjukkan logika barrier. Simulasi **tanpa** barrier juga menghasilkan muatan ganda, jadi simulasi **tidak** membuktikan akar masalah.
- Bukti sebenarnya adalah eksekusi suite oleh owner pada artefak (§13).

## 13. Verifikasi owner dan aktivasi persetujuan (16 Des 2026)

**Verifikasi terfokus owner** (Node v24.14.0), semua exit 0:

| Suite | Hasil |
|---|---|
| MCFITUR-57 | **35/35 PASS**: kasus 27/27, mutan 8/8; `mutant-missing-single-flight` PASS; `concurrent-requests` PASS (8 checks) |
| MCFITUR-56 | **15/15 PASS** |
| MCFITUR-52 | **10/10 PASS** |
| Total | **60/60** |

Selain itu: build produksi PASS, validator call site 44/0, `esbuild/verify.mjs` PASS. Fn tidak berubah.

**Prasyarat aktivasi** (dicek Claude secara baca-saja, PASS):
- branch `fix/rec-02c-pr67-integration`, HEAD `862bd87`, `MERGE_HEAD` `1c26648`;
- leluhur REC-02A dan REC-02B ada;
- hash fragmen sama dengan saat owner mengukur: 11 = `0cf5618b…`, 23 = `73375791…`, 28 = `1489fb54…`, 33 = `0e5973aa…`;
- batch koreksi terakhir hanya mengubah tes MCFITUR-57;
- kedua sisi konflik PROGRESS dipertahankan.

**Aktivasi:**

| ID | Status | Perubahan |
|---|---|---|
| AP-A | Tidak berubah | Fn `b13ac06b…` / 1.328.868 |
| AP-B | Tidak berubah | Manifest 46 entri; validator 44/0 |
| AP-C | **AKTIF**, `REC-02C-AP-C-OWNER-APPROVAL-2026-12-16` | `scripts/experiments/esbuild/evidence.mjs` → `EXPECTED`. Produksi `b8e20ba1734f19250aeee35d05376350b1b5c6ca5a4bf5125eee1f0bb10d4093` / 1.490.144 (sebelumnya `713b1b6b…` / 1.486.762). Eksperimental `7d10a1c58c20c385c6682c05befacafb27167ae4d1304eeb18b7c10d5a4f8261` / 1.429.090 (sebelumnya `3ed9e353…` / 1.427.523). Logika `validate()`, pin Node/esbuild, dan skenario tidak berubah. |
| AP-D | **AKTIF**, `REC-02C-AP-D-OWNER-APPROVAL-2026-12-16` | Diff yang direview diterapkan dengan `git apply`, dan `git apply --reverse --check` bersih, jadi hasilnya identik dengan usulan. `SUITES` = 16, unit test inventaris = 16 dan memuat MCFITUR-57, dan komentar `regression.yml` diperbarui. Runner, trigger, nama check, urutan job, dan kontrak gate 15 stage tidak berubah. Tidak ada `continue-on-error` maupun retry. |

**Pin artefak** ditegakkan oleh `validate()` di `scripts/experiments/esbuild/evidence.mjs`, lewat `run-ci.mjs` di workflow hosted "esbuild experimental". `verify.mjs` hanya membandingkan kesetaraan build, dan `verify-all.mjs` tidak memeriksa pin esbuild.

## 14. Security backlog

Temuan baseline dari penelusuran REC-02C dicatat sebagai SEC-04 s.d. SEC-06 di `docs/SECURITY-BACKLOG-SEC-01-03.md`. Ketiganya ditelusuri dari kode dan **belum dikonfirmasi saat runtime**:
- **SEC-04:** identitas lama di session tetap dipakai.
- **SEC-05:** daftar akses yang gagal dibaca membuat `Ei()` fail-open.
- **SEC-06:** pencabutan akses tertunda oleh cache 120 detik.

Jalur guest REC-02C fail-closed terhadap SEC-04 dan SEC-05. SEC-01 s.d. SEC-06 tetap terbuka dan perlu direview sebelum deployment produksi berikutnya. REC-02C tidak mengimplementasikan perbaikan keamanan apa pun.

## 15. Yang masih tertunda

1. `npm run test:unit` (dengan inventaris 16), lalu `node scripts/experiments/esbuild/run-ci.mjs` untuk menegakkan pin AP-C secara lokal.
2. Staging, commit, push, dan PR (masing-masing perlu izin).
3. Gate penuh (15 PASS, P1 NOT APPLICABLE) dan runner 16 suite dari clean checkout, CI hosted (`verify-all (generated artifact)` dan "esbuild experimental"), serta review kontributor lain.
4. **UAT:**
   - guest yang sudah di-assign tugas: pesan "belum cocok" hilang, dan tugasnya tampil serta bisa diubah;
   - kolom "Akun Notion" tetap kosong;
   - guest yang belum di-assign tetap belum tertaut;
   - tautan manual tetap menang;
   - anggota workspace dan Koordinator tidak berubah;
   - guest tidak bisa melihat atau mengubah tugas orang lain;
   - akun yang dinonaktifkan kehilangan akses.
5. Notion Peta Fitur dan Permintaan Fitur MCFITUR-57 (status **Siap Dites**) belum diperbarui.

Deployment produksi dan verifikasi integrasi penuh **belum** dilakukan.
