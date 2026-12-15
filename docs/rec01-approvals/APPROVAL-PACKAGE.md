# REC-01 — Paket persetujuan owner (satu dokumen) — revisi 4

Status: **MENUNGGU PERSETUJUAN OWNER.** Tidak ada yang diaktifkan. Semua kolom persetujuan sengaja kosong. Claude tidak
mengisi atau menyetujui apa pun.

| Identitas kandidat                   | Nilai                                                                                          |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Worker                               | `347a4bb8ba8bd1bf7630a2700158136c4abd7063bef94b07774745380e8b6294`, 1.471.781 byte, 40 fragmen |
| Fn (app.js)                          | `836be894fad43c7c2615c85cdbeb4b4665d144baab56b55c1b20386554233349`                             |
| Fn reference (pin Track H `d8b5970`) | `1dfa6e814bcac0cfd9488f1bb24a96fe1ac09de14c68ff745c2a65cccfc0581a`                             |
| Fn terakhir yang disetujui           | `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa` (cc34fcd)                   |

Revisi 4 menanggapi review eksternal (REQUEST CHANGES). Pemetaan temuan → koreksi → bukti ada di §F.

## A. Keputusan yang diminta (masing-masing terpisah)

| #   | Keputusan                                                                                                              | File                                                                                                            | Yang ditulis approver                                        |
| --- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1   | Digest Fn `836be894…` menggantikan `b3bfd8d0…` (review: `docs/rec01-artifact-review/README.md`)                        | `docs/rec01-approvals/1-reviewedAssets-Fn.diff`                                                                 | `approval` pada `declaredDivergences[3]`                     |
| 2   | 44 call site di §C                                                                                                     | `docs/rec01-proposals/D-callsites-manifest.PROPOSED.json` → salin ke `alat-uji/rec01/proposal-d-callsites.json` | `approval` per entri                                         |
| 3   | 5 deklarasi divergence baru (HC27–HC31)                                                                                | `docs/rec01-approvals/4-registry-d-d2.diff`                                                                     | `approval` per deklarasi                                     |
| 4   | Aktivasi validator A, B, D + transition T3.6c–e + `TRANSITION_PASS` 56 + `EXPECT.equivalents` 11                       | diff A, B, D, 3, 5 + `docs/rec01-proposals/TRANSITION-HUNKS-REV3.md`                                            | persetujuan perubahan kebijakan gate (di PR)                 |
| 5   | Koreksi harness test-t3 (D2)                                                                                           | `docs/rec01-proposals/D2-test-t3-site-isolation.diff`                                                           | persetujuan di PR                                            |
| 6   | Pin esbuild: `production` → `347a4bb8…`/1.471.781 (diff 2) **dan** `experimental` = hasil ukur maintainer (langkah E3) | `docs/rec01-approvals/2-esbuild-production-pin.diff` + isian manual                                             | persetujuan pin terpisah, sesudah angka eksperimen diketahui |
| 7   | Asumsi Notion 429 `rate_limited` = tidak tersimpan (didukung panduan retry Notion, bukan jaminan tertulis)             | `docs/REC-01-DEVELOPMENT-RECOVERY.md` §5.1                                                                      | penerimaan risiko                                            |

**Lingkup tiap persetujuan entri manifest:**

- Satu identitas call site, yaitu jenis + pemilik + guard + ekspresi panggilan persis, dengan method/endpoint yang
  diturunkan darinya.
- Berlaku sebanyak multiplicity yang tercantum, dan hanya untuk Fn `836be894…`. Manifest terikat ke digest itu lewat
  `candidateFn`.
- Setiap perubahan Fn berikutnya memerlukan manifest yang direview ulang. Validator menolak manifest untuk Fn lain, dan
  tidak ada pengecualian untuk kandidat mana pun.

## B. Lima deklarasi divergence baru (diff 4)

| ID   | Suite / label                                                                      | Equivalent pengganti             | Alasan                                                                                                                          |
| ---- | ---------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| HC27 | test-t3 "no new timers / polling …" (1 label)                                      | `AE-CLIENT-CALLSITES`            | +3 `setTimeout` (#51, #53×2); `setInterval` tetap 15, dua interval MCFITUR-36 yang sudah disetujui berubah isinya               |
| HC28 | test-t3 "no new request call sites …" (1 label)                                    | `AE-CLIENT-CALLSITES`            | `T(` bertambah dari #51–#62; `fetch(` tetap 9 dengan identitas sama persis                                                      |
| HC29 | test-t4 "22./23. …" (1 label)                                                      | `AE-CLIENT-CALLSITES`            | idem                                                                                                                            |
| HC30 | test-t5 "39. no new timers …" (1 label)                                            | `AE-CLIENT-CALLSITES`            | idem                                                                                                                            |
| HC31 | test-t3, **tepat 4 label** volunteer-report (pola ditambatkan persis, lihat bawah) | `AE-CLIENT-PATCHES` (proposal A) | modal `#vrep33` dihapus MCFITUR-47; proposal A membuktikan jalur submit tak terjangkau dan perilaku handler dorman (owner 11/0) |

**Pola HC31 kini ditambatkan persis ke empat label** (bukan lagi prefiks `^volunteer report: `):

```
^volunteer report: (?:partial → T3 locks the button \(1 POST, persistent notice\); MCFITUR-30 allowed a duplicate \((?:\d+|\?) POSTs\)|complete failure → button re-enabled \(manual retry\)|unknown outcome → locked, notice|success unchanged \(confirmation shown, no warning notices\))$
```

Pola ini diuji terhadap label. Hasilnya:

- **Cocok (5 label):** label historis "(2 POSTs)", label D2 "(? POSTs)", dan tiga label lainnya.
- **Tidak cocok (4 label):**
  - `volunteer report: other`;
  - label "complete failure" milik situs lain (account request);
  - entri SKIP "volunteer report, relawan dashboard view";
  - label dengan teks tambahan.
- `count: 4` tetap berlaku, sehingga jumlah label yang cocok harus tepat 4 di kedua mode.

**Yang dipertahankan:**

- Semua asersi itu tetap dijalankan dan harus lulus di fixture historis (Track H).
- HC23–HC26 identik byte demi byte (diverifikasi).
- Deklarasi lama yang berubah hanya [3] (digest Fn).
- Ekspektasi suite tidak diubah: test-t3 114/0/3 di kedua mode; total registry historis 666/0/23 dan dist 567/0/20.

**Accounting di gate:**

- Nama field `executed: 587` di `verify-all.mjs` mengikuti `run-legacy.mjs`, yaitu passed + failed + **skipped**. Jadi 587
  sudah termasuk 20 skip.
- Yang benar-benar dijalankan adalah 567 check, yang semuanya harus lulus atau berupa divergence yang dideklarasikan.
  Gagal harus 0, dan skip 20 tetap sebagai skip; skip tidak pernah dihitung lulus.
- D2 tidak mengubah angka ini: 4 label Ar dikeluarkan sebagai FAIL lalu diterima lewat HC31, dan 17 check berikutnya
  kembali berjalan.

## C. 44 call site yang diusulkan (manifest PROPOSED revisi 3)

**Ringkasan keamanan dan sumber daya:**

- Tidak ada `setInterval`, `fetch`, polling, atau retry baru di frontend.
- 2 entri `setInterval` adalah interval MCFITUR-36 yang sudah disetujui sebelumnya (Hari H 20 dtk, forum 45 dtk). Keduanya
  kini juga harus disetujui per identitas, dan perubahan apa pun pada keduanya ditolak.
- Ketiga `setTimeout`: debounce yang di-clear lebih dulu, fokus sekali jalan, dan loop DOM tanpa request.
- Semua request tulis dipicu pengguna, dengan otorisasi di backend.
- `mc46/bentrok` dikirim per input tanpa debounce (utang teknis).
- Angka sumber daya adalah perkiraan, tidak diukur.

Kolom `guard` dan `expression` lengkap ada di file manifest.

**MCFITUR-44 Feedback — 5364d4c (#53, MCFITUR-44)**

| #   | sha256         | Lokasi (owner) | Jenis · method · endpoint                             | Pemicu · eksekusi                                                            | Tujuan                                             | Sumber daya / timer                                                                                               |
| --- | -------------- | -------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 0   | `b0e68969ab7a` | `zl>oninput`   | setTimeout                                            | ketik di kolom cari [data-mc44q] · dipicu pengguna                           | debounce pencarian daftar Feedback                 | tanpa request; render ulang lokal; clearTimeout(qT) sebelum setTimeout baru: maksimal 1 timer aktif; sekali jalan |
| 1   | `9386e125635f` | `zl>onsubmit`  | setTimeout                                            | buka modal kirim feedback · dipicu pengguna                                  | fokus ke input judul setelah modal Feedback dibuka | tanpa request; sekali jalan 30 ms                                                                                 |
| 8   | `348aab235d21` | `zl>load`      | T · GET · <code>"feedback"</code>                     | buka halaman Feedback / setelah aksi · otomatis saat halaman/komponen dibuka | muat daftar Feedback                               | 1 request Worker per pemicu; tanpa retry otomatis di frontend                                                     |
| 9   | `709d168ad5cb` | `zl>onchange`  | T · PATCH · <code>"feedback/"+N(u.dataset.fst)</code> | pilih status [data-fst] · dipicu pengguna                                    | ubah status feedback                               | 1 request Worker per pemicu; tanpa retry otomatis di frontend                                                     |
| 10  | `918ed4f8d004` | `zl>onsubmit`  | T · POST · <code>"feedback"</code>                    | submit form feedback · dipicu pengguna                                       | kirim feedback baru                                | 1 request Worker per pemicu; tanpa retry otomatis di frontend                                                     |

**MCFITUR-43 check-in — d6d21bc (#51, MCFITUR-43)**

| #   | sha256         | Lokasi (owner)   | Jenis · method · endpoint                                                            | Pemicu · eksekusi                                                           | Tujuan                                                      | Sumber daya / timer                                                                                                                                                                                                 |
| --- | -------------- | ---------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2   | `6da1fd3e5dc2` | `mc43Release>go` | setTimeout                                                                           | pelepasan gerbang check-in bila sambutan ditahan · otomatis                 | menunda sambutan (pn) sampai survei pekanan #mc19sv ditutup | tanpa request selama loop; pn dapat memicu ≤1 GET sambutan; loop 1,5 dtk sampai #mc19sv hilang, lalu pn(!1) sekali; satu loop per penahanan. Defect minor tertunda: setelah sesi berakhir dapat memanggil pn sekali |
| 7   | `a460e7e09fce` | `Vl>onsubmit`    | T · POST · <code>"checkin/out"+(window.mcCiOutDate?"?date="+window.mcCiOutDat</code> | submit form/popup check-out · dipicu pengguna                               | check-out (opsional dengan tanggal tertunda)                | 1 request Worker per pemicu; tanpa retry otomatis di frontend                                                                                                                                                       |
| 11  | `03145c7ea163` | `ga>onsubmit`    | T · POST · <code>"checkin/out"+(window.mcCiOutDate?"?date="+window.mcCiOutDat</code> | submit form/popup check-out · dipicu pengguna                               | check-out (opsional dengan tanggal tertunda)                | 1 request Worker per pemicu; tanpa retry otomatis di frontend                                                                                                                                                       |
| 12  | `67b23c5a87e8` | `Fa`             | T · GET · <code>"checkin/today?lite=1"</code>                                        | buka halaman check-in · otomatis saat halaman/komponen dibuka               | status check-in hari ini / antrean persetujuan (K,P)        | 1–2 request paralel per pembukaan                                                                                                                                                                                   |
| 13  | `723ab14e8986` | `Fa`             | T · GET · <code>"checkin/pending"</code>                                             | buka halaman check-in · otomatis saat halaman/komponen dibuka               | status check-in hari ini / antrean persetujuan (K,P)        | 1–2 request paralel per pembukaan                                                                                                                                                                                   |
| 30  | `30b730547639` | `mc43Check`      | T · GET · <code>"checkin/today?lite=1&pending=1"</code>                              | setelah login, 1× per hari per perangkat (cache mc43_ci) · otomatis 1×/hari | status check-in untuk popup wajib                           | ≤1 request/hari/perangkat; gagal → jeda 5 menit                                                                                                                                                                     |
| 31  | `2fbffe6a5858` | `mc43Closed`     | T · GET · <code>"checkin/today?lite=1&pending=1"</code>                              | popup check-in ditutup · dipicu pengguna                                    | cek ulang setelah popup ditutup                             | 1 request Worker per pemicu; tanpa retry otomatis di frontend                                                                                                                                                       |

**MCFITUR-36 polling (sudah disetujui MCFITUR-36; juga diawasi AE-POLLING-LIFECYCLE) — cc34fcd (REL-01, dalam Fn yang disetujui b3bfd8d0)**

| #   | sha256         | Lokasi (owner)           | Jenis · method · endpoint | Pemicu · eksekusi                                          | Tujuan                                                    | Sumber daya / timer                                                                                                                                  |
| --- | -------------- | ------------------------ | ------------------------- | ---------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3   | `dfaaa0b36e7a` | `mcXHariH>tick`          | setInterval               | tab Hari H proyek terbuka · otomatis saat tab Hari H aktif | polling tab Hari H lewat mc36Poll/mc36Tick (2e4 = 20 dtk) | ≤1 request per 20 dtk per tab Hari H aktif (aturan MCFITUR-36); clearInterval saat tab ditutup atau elemen hilang; tidak berjalan saat modal terbuka |
| 4   | `0f839a867ef9` | `mc19ForumBind>onchange` | setInterval               | forum proyek terbuka · otomatis saat forum aktif           | polling status baca forum lewat mc36Tick (45e3 = 45 dtk)  | ≤1 request per 45 dtk per forum aktif (aturan MCFITUR-36); clearInterval(mc19S.rdT) saat forum ditutup                                               |

**MCFITUR-45 Struktur — 8a688c3 (#54, MCFITUR-45)**

| #   | sha256         | Lokasi (owner)    | Jenis · method · endpoint         | Pemicu · eksekusi                                             | Tujuan                                                | Sumber daya / timer                                           |
| --- | -------------- | ----------------- | --------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------- |
| 5   | `74d3c9be5331` | `mc45Projects`    | T · GET · <code>"projects"</code> | buka halaman Struktur · otomatis saat halaman/komponen dibuka | daftar proyek untuk pengelompokan relawan di Struktur | 1 request Worker per pemicu; tanpa retry otomatis di frontend |
| 6   | `291e04918997` | `gl`              | T · GET · <code>"anggota"</code>  | buka halaman Struktur · otomatis saat halaman/komponen dibuka | anggota dimuat paralel dengan proyek                  | 1 request (paralel dengan projects)                           |
| 14  | `4f5f52b93544` | `No`              | T · GET · <code>"members"</code>  | buka halaman Struktur · otomatis saat halaman/komponen dibuka | anggota dimuat paralel dengan proyek                  | 1 request (paralel dengan projects)                           |
| 15  | `8d68ba27e58e` | `mc45ProjectsAll` | T · GET · <code>"projects"</code> | buka halaman Struktur · otomatis saat halaman/komponen dibuka | daftar proyek untuk pengelompokan relawan di Struktur | 1 request Worker per pemicu; tanpa retry otomatis di frontend |

**MCFITUR-52 tiket — 98b6241 / d24cc41 (#62, MCFITUR-52)**

| #   | sha256         | Lokasi (owner)     | Jenis · method · endpoint                     | Pemicu · eksekusi                                                      | Tujuan                                      | Sumber daya / timer                                                                                                   |
| --- | -------------- | ------------------ | --------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 16  | `a789d1f3cca7` | `mc52Projects`     | T · GET · <code>"projects"</code>             | buka pengaturan tiket & aturan · otomatis saat halaman/komponen dibuka | daftar proyek untuk pilihan event prasyarat | di-cache 5 menit ($.cache mc52pj)                                                                                     |
| 17  | `3e81f1976cc5` | `mc52Tix>onsubmit` | T · POST · <code>'projects/${a}/acara'</code> | klik simpan · dipicu pengguna                                          | simpan tiket & aturan pendaftaran           | 1 request Worker per pemicu; tanpa retry otomatis di frontend; backend: KV proj:, maks. 3 read prasyarat (strict, C2) |

**MCFITUR-51 event — 34b5d4d (#61, MCFITUR-51)**

| #   | sha256         | Lokasi (owner)        | Jenis · method · endpoint                     | Pemicu · eksekusi                         | Tujuan                        | Sumber daya / timer                                           |
| --- | -------------- | --------------------- | --------------------------------------------- | ----------------------------------------- | ----------------------------- | ------------------------------------------------------------- |
| 18  | `0ffa0c8c73ea` | `mc51Detail>onsubmit` | T · POST · <code>'projects/${a}/acara'</code> | klik simpan · dipicu pengguna             | simpan detail event           | 1 request Worker per pemicu; tanpa retry otomatis di frontend |
| 28  | `395c289c5d0e` | `mcXPeserta>onchange` | T · POST · <code>'projects/${a}/acara'</code> | ubah centang [data-xck] · dipicu pengguna | simpan opsi peserta (centang) | 1 request Worker per pemicu; tanpa retry otomatis di frontend |

**MCFITUR-46/50 kalender — 52f0f3c (#60, MCFITUR-50)**

| #   | sha256         | Lokasi (owner)     | Jenis · method · endpoint                                               | Pemicu · eksekusi                                                                      | Tujuan                                                | Sumber daya / timer                                           |
| --- | -------------- | ------------------ | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------- |
| 19  | `2d92173ed3d4` | `mc50Page>go`      | T · GET · <code>'mc46/kalender?month=${m}${fresh?"&fresh=1":""}'</code> | buka Kalender / Rapat & Agenda, navigasi bulan · otomatis saat halaman/komponen dibuka | kegiatan bulan berjalan                               | 1 request Worker per pemicu; tanpa retry otomatis di frontend |
| 20  | `914634a68310` | `mc50Page>onclick` | T · GET · <code>"projects/"+encodeURIComponent(id)</code>               | buka kartu kegiatan / form rapat · dipicu pengguna                                     | detail proyek segar untuk form rapat / kartu kegiatan | 1 request Worker per pemicu; tanpa retry otomatis di frontend |
| 21  | `914634a68310` | `mc50Page>onclick` | T · GET · <code>"projects/"+encodeURIComponent(id)</code>               | buka kartu kegiatan / form rapat · dipicu pengguna                                     | detail proyek segar untuk form rapat / kartu kegiatan | 1 request Worker per pemicu; tanpa retry otomatis di frontend |

**MCFITUR-46 SPPA — f9c2784 (#55, MCFITUR-46)**

| #   | sha256         | Lokasi (owner) | Jenis · method · endpoint          | Pemicu · eksekusi                                          | Tujuan               | Sumber daya / timer                                           |
| --- | -------------- | -------------- | ---------------------------------- | ---------------------------------------------------------- | -------------------- | ------------------------------------------------------------- |
| 22  | `47413e16d0bf` | `mc46Sppa`     | T · GET · <code>"mc46/sppa"</code> | buka Program Kerja · otomatis saat halaman/komponen dibuka | daftar Program Kerja | 1 request Worker per pemicu; tanpa retry otomatis di frontend |

**MCFITUR-46 SPPA (+REC-01) — REC-01 (worktree, belum di-commit)**

| #   | sha256         | Lokasi (owner) | Jenis · method · endpoint                                                               | Pemicu · eksekusi             | Tujuan                                                                          | Sumber daya / timer                                                              |
| --- | -------------- | -------------- | --------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 23  | `b124a512a134` | `mc46Form>grp` | T · ed?PATCH:POST · <code>ed?"mc46/sppa/"+encodeURIComponent(row.id):"mc46/sppa"</code> | klik simpan · dipicu pengguna | simpan draft/perubahan SPPA dengan proteksi REC-01 (mc31Busy, validasi respons) | 1 request; tombol dikunci bila hasil tidak pasti; tidak ada kirim ulang otomatis |

**MCFITUR-46/50 kalender — f9c2784 (#55, MCFITUR-46)**

| #   | sha256         | Lokasi (owner)     | Jenis · method · endpoint                                               | Pemicu · eksekusi                                                                      | Tujuan                                                | Sumber daya / timer                                           |
| --- | -------------- | ------------------ | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------- |
| 24  | `b7f10c8ecc37` | `mc46Kal`          | T · GET · <code>'mc46/kalender?month=${m}${fresh?"&fresh=1":""}'</code> | buka Kalender / Rapat & Agenda, navigasi bulan · otomatis saat halaman/komponen dibuka | kegiatan bulan berjalan                               | 1 request Worker per pemicu; tanpa retry otomatis di frontend |
| 25  | `542e232de1c8` | `mc46Add>onsubmit` | T · GET · <code>"projects/"+encodeURIComponent(id)</code>               | buka kartu kegiatan / form rapat · dipicu pengguna                                     | detail proyek segar untuk form rapat / kartu kegiatan | 1 request Worker per pemicu; tanpa retry otomatis di frontend |

**MCFITUR-46 kalender — f9c2784 (#55, MCFITUR-46)**

| #   | sha256         | Lokasi (owner)  | Jenis · method · endpoint                                                           | Pemicu · eksekusi                                                         | Tujuan                  | Sumber daya / timer                                                        |
| --- | -------------- | --------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------- |
| 26  | `4747c7191d15` | `mc46Clash>chk` | T · GET · <code>'mc46/bentrok?start=${encodeURIComponent(st.toISOString())}&</code> | input tanggal/jam/durasi form rapat · otomatis per input (tanpa debounce) | cek bentrok jadwal Zoom | 1 request per perubahan input; respons basi dibuang (seq); utang: debounce |

**MCFITUR-47/48 lembar kerja — d472e6a MCFITUR-47 (#57, masuk lewat #58) / 9e2b2c4 (#58, MCFITUR-48)**

| #   | sha256         | Lokasi (owner)      | Jenis · method · endpoint                                                     | Pemicu · eksekusi                         | Tujuan             | Sumber daya / timer                                                               |
| --- | -------------- | ------------------- | ----------------------------------------------------------------------------- | ----------------------------------------- | ------------------ | --------------------------------------------------------------------------------- |
| 27  | `2d973f59c604` | `mc25Kerja>onclick` | T · DELETE · <code>'projects/${b.dataset.pj}/tasks/${b.dataset.mc25x}'</code> | klik hapus + konfirmasi · dipicu pengguna | hapus tugas proyek | 1 request Worker per pemicu; tanpa retry otomatis di frontend; backend menulis KV |

**REL-01 / MCFITUR-36 — cc34fcd (REL-01, dalam Fn yang disetujui b3bfd8d0)**

| #   | sha256         | Lokasi (owner) | Jenis · method · endpoint           | Pemicu · eksekusi        | Tujuan               | Sumber daya / timer                                          |
| --- | -------------- | -------------- | ----------------------------------- | ------------------------ | -------------------- | ------------------------------------------------------------ |
| 29  | `afbf0aab3568` | `mc19After`    | T · POST · <code>"mc19/seen"</code> | navigasi rute · otomatis | tanda halaman dibaca | 1 request per navigasi rute (sudah ada di Fn yang disetujui) |

**MCFITUR-43b kendali — c956529 (#52, MCFITUR-43b)**

| #   | sha256         | Lokasi (owner)      | Jenis · method · endpoint                | Pemicu · eksekusi                                                          | Tujuan                           | Sumber daya / timer                                           |
| --- | -------------- | ------------------- | ---------------------------------------- | -------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------- |
| 32  | `f15cba4f7902` | `mc43KTab`          | T · GET · <code>"kendali/checkin"</code> | buka tab pengaturan di Kendali (K) · otomatis saat halaman/komponen dibuka | pengaturan popup check-in        | 1 request Worker per pemicu; tanpa retry otomatis di frontend |
| 33  | `09501829237e` | `mc43KTab>onsubmit` | T · PUT · <code>"kendali/checkin"</code> | klik simpan · dipicu pengguna                                              | simpan pengaturan popup check-in | 1 request Worker per pemicu; tanpa retry otomatis di frontend |

**MCFITUR-47 lembar kerja — d472e6a MCFITUR-47 (#57, masuk lewat #58) / 9e2b2c4 (#58, MCFITUR-48)**

| #   | sha256         | Lokasi (owner)         | Jenis · method · endpoint                                  | Pemicu · eksekusi                                          | Tujuan                                          | Sumber daya / timer                                             |
| --- | -------------- | ---------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------- |
| 34  | `c694be198566` | `mc47VolKerja>onclick` | T · GET · <code>"tasks/mine"</code>                        | buka / muat ulang Lembar Kerja relawan · dipicu pengguna   | tugas saya                                      | 1 request Worker per pemicu; tanpa retry otomatis di frontend   |
| 35  | `7a9046670a0d` | `mc47Ci`               | T · GET · <code>"checkin/today?lite=1"</code>              | buka Lembar Kerja · otomatis saat halaman/komponen dibuka  | status check-in di lembar kerja                 | 1 request Worker per pemicu; tanpa retry otomatis di frontend   |
| 36  | `5eba34c68774` | `mc47Add`              | T · GET · <code>"projects"</code>                          | klik tambah tugas (bila belum ada cache) · dipicu pengguna | proyek saya untuk tambah tugas                  | 1 request Worker per pemicu; tanpa retry otomatis di frontend   |
| 37  | `b3dc14169014` | `mc47Add>onclick`      | T · GET · <code>"divisions/"+e.dataset.m47d</code>         | klik pilihan divisi · dipicu pengguna                      | form tugas divisi                               | 1 request Worker per pemicu; tanpa retry otomatis di frontend   |
| 38  | `710cdb59a543` | `mc47Form>onsubmit`    | T · POST · <code>'proyek36/notion/${N(p.id)}/tasks'</code> | submit form tambah tugas · dipicu pengguna                 | tambah tugas (Notion Task Board atau KV proyek) | 1 request; backend menulis Notion (proyek36) atau KV (projects) |
| 39  | `ba001e6958b7` | `mc47Form>onsubmit`    | T · POST · <code>'projects/${p.id}/tasks'</code>           | submit form tambah tugas · dipicu pengguna                 | tambah tugas (Notion Task Board atau KV proyek) | 1 request; backend menulis Notion (proyek36) atau KV (projects) |

**MCFITUR-47 laporan bulanan — d472e6a MCFITUR-47 (#57, masuk lewat #58) / 9e2b2c4 (#58, MCFITUR-48)**

| #   | sha256         | Lokasi (owner) | Jenis · method · endpoint                        | Pemicu · eksekusi                                            | Tujuan                       | Sumber daya / timer               |
| --- | -------------- | -------------- | ------------------------------------------------ | ------------------------------------------------------------ | ---------------------------- | --------------------------------- |
| 40  | `d8ed024fa2b7` | `mc47Rep`      | T · GET · <code>"checkin/mine?month="+mon</code> | buka laporan bulanan · otomatis saat halaman/komponen dibuka | data laporan bulanan relawan | 1–3 request paralel per pembukaan |
| 41  | `dc34b997ace9` | `mc47Rep`      | T · GET · <code>"tasks/mine"</code>              | buka laporan bulanan · otomatis saat halaman/komponen dibuka | data laporan bulanan relawan | 1–3 request paralel per pembukaan |
| 42  | `ca225263cf4e` | `mc47Rep`      | T · GET · <code>"mc25/mine"</code>               | buka laporan bulanan · otomatis saat halaman/komponen dibuka | data laporan bulanan relawan | 1–3 request paralel per pembukaan |

**Leaderboard — d472e6a MCFITUR-47 (#57, masuk lewat #58) / 9e2b2c4 (#58, MCFITUR-48)**

| #   | sha256         | Lokasi (owner) | Jenis · method · endpoint                                    | Pemicu · eksekusi                                                       | Tujuan                            | Sumber daya / timer                                           |
| --- | -------------- | -------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------- |
| 43  | `9cd4edd13ea2` | `mcLBRank>n`   | T · GET · <code>'leaderboard?m=${e}${i?"&div="+i:""}'</code> | buka Leaderboard / ganti filter · otomatis saat halaman/komponen dibuka | data leaderboard per bulan/divisi | 1 request Worker per pemicu; tanpa retry otomatis di frontend |

## D. Kompatibilitas PR terbuka (syarat review integrasi)

- **PR #65 (MCFITUR-56)** menambah pembacaan non-strict `M(e, "proj:" + src, null)`.
  - Setelah di-merge, `AE-CRITICAL-READS` akan gagal (28 → 29).
  - **Syarat:** ganti dengan `mc31MS(e, "proj:" + src, null)` seperti C2, lalu tambahkan tes KV gagal → 503 dan JSON
    rusak → 503. Jangan menaikkan batas validator.
- **PR #64, #65, #68** mengubah Fn.
  - Setelah di-merge, `candidateFn` manifest tidak cocok lagi, sehingga validator menolak (BINDING).
  - **Syarat:** setiap PR menyertakan review digest Fn baru, manifest yang dibuat ulang, dan approval per entri untuk call
    site baru atau yang berubah.
- **PR #64 dan #65** menyentuh fragmen 16 pada hunk berbeda dari C2; periksa saat merge.

## E. Urutan integrasi final (PowerShell, branch kerja REC-01; hanya setelah persetujuan §A)

```powershell
Set-Location E:\project\muamalah-circle-MIS-new\tmp\rec-01-development-baseline
# E1. kandidat
node scripts/build.mjs                                   # harus 347a4bb8…, 1471781 byte, 40 fragmen
# E2. validator + registry + kebijakan gate (urutan ini terverifikasi berlaku bersih, 9/9)
git apply docs/rec01-proposals/A-ae-client-patches-t3-15.diff docs/rec01-proposals/B-ae-polling-lifecycle.diff
git apply docs/rec01-approvals/3-transition-count.diff docs/rec01-proposals/D-ae-client-callsites.diff
git apply docs/rec01-approvals/4-registry-d-d2.diff docs/rec01-approvals/5-equivalents-count.diff
git apply docs/rec01-proposals/D2-test-t3-site-isolation.diff docs/rec01-approvals/1-reviewedAssets-Fn.diff
git apply docs/rec01-approvals/2-esbuild-production-pin.diff
#    manual: hunk transition (T3.6b dari A-transition-test-hunks.md §1; T3.6c a–b, T3.6d, T3.6e dari TRANSITION-HUNKS-REV3.md)
#    manual (approver): isi semua kolom approval kosong di historical-only.json ([3], [11]–[15]);
#                       salin manifest yang disetujui ke alat-uji/rec01/proposal-d-callsites.json, approval per entri terisi
# E3. ukur artefak esbuild eksperimental (esbuild 0.28.2 dari lockfile, sudah terpasang)
node scripts/experiments/esbuild/build.mjs               # catat provenance.artifact.sha256 dan .bytes dari output
#    manual (sesudah persetujuan pin oleh owner): isi EXPECTED.experimental di scripts/experiments/esbuild/evidence.mjs
node scripts/experiments/esbuild/verify.mjs
node scripts/experiments/esbuild/evidence.test.mjs
# E4. tes terfokus
node alat-uji/rec01/proposal-d-callsites.mjs             # dengan manifest yang disetujui: harapan 40 PASS / 0 FAIL (+3 INFO batasan)
node alat-uji/rec01/test-validator-proposals.mjs
node scripts/tests/transition.test.mjs                   # harapan 56 PASS
node alat-uji/mcfitur34/run-legacy.mjs --mode dist       # harapan totals 567/0/20 (passed+declared / failed / skipped), equivalents 11/11
node alat-uji/mcfitur34/run-legacy.mjs --mode historical # harapan 666/0/23, HC31 cocok 4 dan lulus
# E5. gate penuh (terakhir)
node scripts/verify-all.mjs
```

Jika ada langkah yang gagal, jangan longgarkan validator dan jangan isi approval untuk menutupinya; laporkan hasilnya.
Ekspektasi E4/E5 diturunkan dari kode, bukan dari run yang sudah dilakukan.

## F. Temuan review → koreksi → bukti

| Temuan                               | Koreksi                                                                                                                                                                                                                                           | Bukti (dijalankan Claude, manifest khusus uji `TEST-ONLY-NOT-AN-APPROVAL`)                                                                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Pengikatan identitas manifest     | `reference`, `referenceFn`, `candidateFn` wajib dan dicek terhadap pin dan Fn yang dievaluasi                                                                                                                                                     | 8 tes BINDING lulus: candidateFn hilang, salah format, milik Fn lain; reference hilang atau salah; referenceFn salah; reference Fn tidak sesuai pin; Fn berubah tanpa manifest baru             |
| 2. Cakupan `setInterval`/`fetch`     | Identitas call site kini juga untuk `setInterval(` dan `fetch(`, dan cek jumlah tetap ada. `AE-POLLING-LIFECYCLE` hanya menjaga 4 pernyataan polling + 2 interval MCFITUR-36, tidak semua 15 interval dan 9 fetch, sehingga tidak cukup sendirian | Penggantian dengan jumlah sama ditolak (UNREVIEWED): durasi `mc19Ping`, callback interval, interval MCFITUR-36 Hari H, endpoint fetch, method fetch. `setInterval`/`fetch` baru ditolak (COUNT) |
| 3. Integritas metadata               | Digest entri dihitung ulang dari kind, owner, guard, dan expression; method/endpoint diturunkan ulang; ekstraksi tidak seimbang ditolak (EXTRACTION); identitas memakai teks persis tanpa normalisasi spasi                                       | 14 tes integritas lulus. Di kandidat dan reference ada 0 ekstraksi tidak seimbang                                                                                                               |
| 4. Tes negatif yang tidak hampa      | Tes binding dipisah dari tes semantik. Mutan semantik dievaluasi dengan manifest yang di-bind ulang ke digest mutan (khusus uji), harus ditolak dengan alasan spesifik, dan tanpa error BINDING. T3.6e mengikuti struktur yang sama               | `proposal-d-callsites.mjs`: **40 PASS / 0 FAIL**. Logika T3.6e dijalankan terpisah: PASS                                                                                                        |
| 5. Divergence historis dan instruksi | HC31 ditambatkan persis ke 4 label; urutan integrasi diberi langkah E3 (esbuild + persetujuan pin) sebelum gate; deskripsi accounting dikoreksi (§B)                                                                                              | Uji pola HC31: 5/5 positif, 0/4 negatif. `git apply` berurutan 9/9 OK, sintaks OK, 6 approval kosong, HC23–HC26 identik                                                                         |

**Batasan heuristik (didemonstrasikan, bukan diklaim aman):**

- **L1 — pemilik heuristik.** Panggilan yang dipindah antar dua callback anonim di dalam pemilik yang sama, dengan guard
  identik, **tidak terdeteksi**. Penerimaan palsu mungkin terjadi.
- **L2 — guard terbatas.** Guard hanya mencakup ≤100 karakter sebelum panggilan. Perubahan kondisi yang lebih jauh
  **tidak terdeteksi**.
- **L3 — regex literal.** Regex sesudah `)` (misalnya `if(a)/re/`) dibaca sebagai pembagian. Pada contoh yang diuji,
  ekstraksi gagal sehingga ditolak, tetapi ini tidak terbukti gagal-tertutup untuk semua input.
- **Owner bisa salah label.** Regex definisi juga membaca isi string. Akibatnya owner bisa salah label, tetapi identitas
  tetap teks persis.
- Perubahan di luar ekspresi panggilan, misalnya jenis event pemicu, hanya dijaga oleh review digest Fn (keputusan #1),
  bukan oleh D.

## G. Persetujuan owner yang tercatat (15-12-2026)

Otorisasi berikut diberikan owner secara eksplisit dalam sesi kerja REC-01 pada 15-12-2026. Tidak ada nomor issue, nomor
PR, identitas reviewer, maupun URL yang terkait; yang tercatat hanya label otorisasi ini.

| Label | Status   | Lingkup                                                                                                                                                              |
| ----- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AP-01 | APPROVED | Digest Fn `836be894…` → `declaredDivergences[3]`: `MCFITUR-36-PHASE-3-RECONSTRUCTION-OWNER-APPROVAL; REC-01-AP-01-OWNER-APPROVAL-2026-12-15 (Fn 836be894)`           |
| AP-02 | APPROVED | 44 entri manifest revisi 3 (sha256 file `a9b21dcc…`) → setiap entri `approval: REC-01-AP-02-OWNER-APPROVAL-2026-12-15` di `alat-uji/rec01/proposal-d-callsites.json` |
| AP-03 | APPROVED | HC27–HC31 → `declaredDivergences[11]–[15]`: `REC-01-AP-03-OWNER-APPROVAL-2026-12-15`                                                                                 |
| AP-04 | APPROVED | Aktivasi validator A, B, D; T3.6c–T3.6e; `TRANSITION_PASS` 56; `EXPECT.equivalents` 11                                                                               |
| AP-05 | APPROVED | D2 (isolasi situs test-t3)                                                                                                                                           |
| AP-06 | ACCEPTED | Risiko residu Notion 429 `rate_limited` (tanpa jaminan transaksional tertulis)                                                                                       |
| AP-07 | ACCEPTED | Batasan heuristik proposal D (§F), dimitigasi oleh pengikatan digest Fn, review manusia, equivalent yang ada, dan tes regresi                                        |

**Belum disetujui:** pin esbuild `production` dan `experimental`. Usulannya ada di
`docs/rec01-approvals/2-esbuild-pins.PROPOSED.diff` (belum diterapkan) dan memerlukan persetujuan owner terpisah.

**Persetujuan tambahan owner (15-12-2026, sesi yang sama; tanpa nomor issue/PR):**

| Label | Status                   | Lingkup                                                                                                                                                                                                                                             |
| ----- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| K1    | APPROVED                 | `capturingRunner` T3.6b hanya menangkap bukti T5-7b; `TRANSITION_PASS` tetap 56                                                                                                                                                                     |
| K2    | APPROVED WITH CONDITIONS | `AE-CLIENT-CALLSITES` menerima tanpa manifest **hanya** bila Fn yang dievaluasi identik dengan Fn reference yang digest-nya terverifikasi sama dengan pin `1dfa6e81…` (`isPinnedReferenceFn`). Fn lain tetap wajib lolos semua pemeriksaan manifest |
| PIN   | APPROVED                 | `scripts/experiments/esbuild/evidence.mjs`: `production` `347a4bb8…6294`/1.471.781, `experimental` `f78c5c36…c436`/1.413.962 (diff `2-esbuild-pins.PROPOSED.diff`, sha256 `d6df15c3…`). Tetap tunduk pada verifikasi owner                          |

## Owner Verification Record — 2026-12-15

The owner completed manual PowerShell verification of the integrated REC-01 candidate following approval of AP-01 through AP-07, K1, K2, and the exact production and experimental esbuild pins.

- Run ID: `2026-12-15T130317443Z-15924`
- Full engineering gate: 15 PASS, 0 FAIL, 0 NOT RUN
- P1: NOT APPLICABLE
- Exit code: 0
- Proposal D and K2: 44 PASS, 0 FAIL
- Transition: 56/56
- Active equivalents: 11/11
- Historical regression: 666/0/23
- Active legacy accounting: 548 passed, 19 approved declared divergences, 0 failed, 20 skipped
- Production Worker: `347a4bb8ba8bd1bf7630a2700158136c4abd7063bef94b07774745380e8b6294`
- Frontend Fn: `836be894fad43c7c2615c85cdbeb4b4665d144baab56b55c1b20386554233349`
- Experimental esbuild: `f78c5c367a1da5d478a993e2f1556254b4d509c36fbe2e77d261a04deca4c436`

All approved artifact identities match the owner-verified candidate.

Recovery implementation commit: `397c3b8`.

This record confirms local candidate verification only. It does not establish clean-checkout reproducibility, hosted CI success, independent contributor approval, or production release eligibility.

Existing approvals, historical fixtures, declared divergence scope, and documented validator limitations remain unchanged.
