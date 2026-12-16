# MCFITUR-59 — Kalender & Konten Sosmed: Caption/Brief, penugasan, dokumen & link tugas, tombol kartu, hapus Template & Repliz [MC-U07]

Status teknis **Waiting for Approval**. Kandidat lokal telah direkonsiliasi di `9c7e070` dan belum di-push. AP-A, AP-B, AP-C, dan AP-E2 menunggu persetujuan final. Deployment **HOLD**.

> **Addendum produksi (16 Des 2026, dilaporkan pemilik lewat sesi Claude lain; belum diverifikasi di sesi ini):**
> - Pemilik men-deploy build gabungan **MCFITUR-59 + SEC-04** ke produksi:
>   - file `dist/siap-deploy/worker-kandidat-MCFITUR-59+SEC-04.js`, 1.475.335 byte, sha256 `111ecc103037380bb0d28f705394e1a7edfcdaf9a7914bfd8aa853537fb12620`;
>   - dibangun di salinan terpisah dari source MCFITUR-59 yang belum di-commit, ditambah perbaikan SEC-04 `Ei()` (2 baris di `src/legacy/26-legacy-Ss.js`, PR #81, branch `fix/sec-04-stale-session-identity`);
>   - menurut laporan itu, suite SEC-04, MCFITUR-59, MCFITUR-58 dan MCFITUR-57 lulus pada artifact tersebut. MCFITUR-57 lulus 35/35 dengan versi tes yang sudah disesuaikan untuk SEC-04;
>   - version ID Cloudflare **tidak dicatat**.
> - **Kandidat historis dengan D5 dan perbaikan Lihat sebagai:**
>   - file `dist/siap-deploy/worker-kandidat-MCFITUR-59+SEC-04-hapus-viewas.js`, 1.475.921 byte, sha256 `b1e8b42c684d1b1c6fc10daaff219f09684f106fc3d85d50a2f8b1c89eb5e976`;
>   - menurut sesi lain, semua suite lulus;
>   - kandidat sebelumnya sudah dihapus; status deploy kandidat ini belum dilaporkan.
>   - `dist/worker.js` branch ini (tanpa SEC-04): 1.475.717 byte, sha `9595feb0…`.
> - Kolom Notion `Dokumen & Link Tugas` (Text) **sudah dibuat** di database Content atas persetujuan pemilik. Pemilik mengonfirmasi editor dokumen sudah tampil.
> - **Penting saat integrasi:** branch ini harus di-merge dengan `development` setelah PR #81 masuk. Build berikutnya yang hanya berisi MCFITUR-59 akan **menghilangkan SEC-04** dari produksi.
> - Rollback produksi: Cloudflare *Deployments → Rollback* ke versi sebelumnya. ID versi itu juga tidak tercatat di repository.

- Halaman: `#/konten` (**Kalender & Konten Sosmed**, [MC-U07]).
- Branch: `feature/mcfitur-59-konten-brief-assign`, dibuat dari `development` `7f1b16a`. `development` di remote sekarang `59eee9c` (PR #79, hanya dokumentasi). Sinkronisasi ke branch ini dilakukan dengan merge, setelah ada persetujuan.

## Riwayat permintaan dan keputusan awal (16 Des 2026)

Keputusan D2 dan D5 di bawah merupakan riwayat. Kebijakan kandidat saat ini tercatat pada [Final correction batch PR #83](#final-correction-batch-pr-83-16-des-2026--keputusan-pemilik-diterapkan).

Permintaan:
- tambah brief (Caption diganti nama menjadi Caption/Brief);
- penugasan ke orang yang mengerjakan, dengan pencarian, urutan, pilih satu atau pilih semua, serta notifikasi ke orang yang ditugaskan;
- hapus Repliz;
- tombol hapus, bagikan link dan kelola/edit di kartu;
- hapus pilihan Template;
- dokumen & link tugas seperti di form tugas proyek.

Keputusan:

| # | Keputusan |
|---|---|
| D1 | Yang boleh menugaskan: **Koordinator dan PIC Media**. Aturan REC-02D tetap: Staff Media tidak mengubah Assignee. |
| D2 | Yang bisa dipilih: **PIC dan Staff aktif dari semua divisi**. Relawan tidak termasuk. Pembina dan baris Koordinator juga tidak termasuk, sesuai bunyi permintaan "PIC dan staff". |
| D3 | Dokumen disimpan di **kolom Text baru** `Dokumen & Link Tugas` di database Content. Kolom ini dibuat pemilik. |
| D4 | **Repliz dihapus total dari kode.** Kode fitur `K04` dan pesan "sudah dihapus" di `#/repliz` tetap ada (kode fitur tidak boleh dihapus tanpa persetujuan). |
| D5 (final) | **PIC Media dan Staff Media terverifikasi boleh menghapus (ke tempat sampah) dan memulihkan kartu Content** (keputusan pemilik 16 Des 2026; menggantikan versi awal yang hanya untuk PIC). Perubahannya di `qi()` (`28-legacy-zs.js`): cabang Koordinator menjadi `te(a) \|\| mc58Staff(a, i)` (Staff butuh baris akses terverifikasi `mcAclOk`), dan klausa PIC Media tetap. Relawan dan Staff divisi lain tidak bisa menghapus. |

## Perubahan

### Server
- `src/legacy/27-legacy-mc-lbdef.js`: modul Repliz dihapus (klien API, katalog endpoint, handler `/api/repliz/*`).
- `src/legacy/28-legacy-zs.js`:
  - Fungsi `nr()` (hak menu Repliz) dihapus.
  - Fungsi baru `mc59CanAssign(user)`: Koordinator, atau PIC dengan `divKey === "media"`.
  - Fungsi baru `mc59Assign()`, dipanggil oleh `POST /api/konten/<id>/assign` dengan body `{ emails: [...] }`:
    - halaman harus berinduk data source Content (`mcMedC`); di luar itu ditolak dengan 403;
    - setiap email harus anggota **aktif** dengan level **PIC/Staff** di daftar akses; di luar itu ditolak dengan 400, tanpa ada data yang ditulis;
    - ID Notion diambil dari `Akun Notion`. Bila kosong, dicari sekali lewat daftar pengguna workspace (`listUsers`, di-cache 600 detik) berdasarkan `Email Notion` atau email. Bila tetap tidak ketemu, permintaan ditolak dengan 400 dan pesan "Akun Notion belum terhubung untuk: …";
    - kolom `Assignee` ditulis 1×. Notifikasi (`Q()`: in-app + push, pengaturan digest seperti biasa) hanya dikirim ke orang yang **baru** ditugaskan, tidak ke penugas. Link notifikasi menuju `#/konten?id=<id>`.
- `src/legacy/29-default-handler-Hc.js`: `repliz` dihapus dari respons `/api/me`. Ini sekaligus menghapus 1 baca KV `access_cfg` per `/api/me` untuk non-Koordinator.
- `src/legacy/31-legacy-Zo.js`: rute `/api/repliz` dihapus; rute `konten/<id>/assign` ditambahkan.
- `src/legacy/33-mc6-control-center.js`: label versi `MCFITUR-59`.

### Perbaikan bug "Lihat sebagai" (16 Des 2026, dilaporkan pemilik, diperbaiki oleh sesi Claude lain)
- **Gejala:** dalam mode "Lihat sebagai" Staff Media, tombol Kelola dan Hapus tidak muncul.
- **Penyebab:** `Os()` (`27-legacy-mc-lbdef.js`) mengembalikan objek baru `{ ...m, viewAs }`. Objek baru itu kehilangan penanda REC-02D `mcAclOk`, sehingga `mc58Staff()` bernilai false.
- **Perbaikan:**
  - `v = { ...m, viewAs }`;
  - `mcAclOk.has(m) && mcAclOk.add(v)`, sehingga penanda hanya diteruskan bila baris asli sudah terverifikasi;
  - kembalikan `{ u: v, real: i }`.
- Penulisan dalam mode lihat-sebagai tetap membutuhkan `X-View-As-Edit`.

### Frontend — `src/legacy/11-asset-Fn-app-js.js` (lewat `scripts/asset-fn.mjs`)
- **Repliz:** modul halaman Repliz (± 35 KB), tombol "Jadwalkan via Repliz" (`gs`), entri menu yang sudah mati, label di daftar akses menu, dan teks Panduan dihapus. `#/repliz` menampilkan pesan "sudah dihapus" (`mc23Moved`).
  - Pengecekan referensi menggantung memakai esbuild `define`: 0 referensi baru yang tidak terdefinisi.
- **Form** `ke()` → `mc59Form()`, hanya untuk database Content:
  - label **Caption / Brief**;
  - Template disembunyikan (nilai lama tidak diubah);
  - editor **Dokumen & link tugas** (`mc59Docs`): memakai ulang baris tugas proyek (`mcPjLinkRow`, jenis dokumen `MCPJ_DOC`), unggah file/foto lewat endpoint Drive yang sudah ada (`upload`, divisi media);
    - format simpan: satu baris per dokumen, `judul | url | jenis`;
    - bila kolom belum ada di Notion, editor tidak muncul;
    - bila kolom terkunci untuk Staff, isinya tampil sebagai link saja.
- **Pemilih penugasan** (`mc59Pick`, hanya Koordinator/PIC Media):
  - data dari `GET /api/members`, disaring ke level PIC/Staff;
  - pencarian nama/divisi, urutan per divisi / A→Z / Z→A, **Pilih semua** (yang tampil) dan **Kosongkan**;
  - nama yang sudah ditugaskan dicentang otomatis (dicocokkan lewat email, lalu nama). Nama di luar daftar diberi peringatan;
  - sesudah simpan, `mc59After` mengirim `POST konten/<id>/assign` **hanya bila pilihan berubah**. Untuk konten baru, id diambil dari respons POST.
- **Panel detail** (`mc59Detail`): Template disembunyikan, label menjadi Caption / Brief, dokumen tampil sebagai link.
- **Kartu papan** (`mc59Acts`/`mc59Bind`):
  - tombol ✏️ **Kelola** (bila `canEdit`), 🔗 **Bagikan** (salin `#/konten?id=`), 🗑 **Hapus** (bila `canDelete`, yaitu Koordinator dan, sejak D5, PIC Media serta Staff Media terverifikasi);
  - klik tombol tidak membuka panel detail.
- Tampilan All Platform / In progress: kolom Template tidak ditampilkan lagi.
- Popup "Yang baru": entri `v:"59"`.

## Kolom Notion yang dibutuhkan

**Sudah dilakukan 16 Des 2026 (lihat addendum).** Isi rencana semula: di database **Content** (`collection://dbc66c05-68f8-829d-b1a6-8728a27584d4`), tambahkan satu kolom bertipe **Text** dengan nama persis:

- `Dokumen & Link Tugas`

Catatan:
- Kolom `Template` dan `Caption` **tidak** diubah atau dihapus di Notion.
- Kolom `Link Content Final (lainnya)` / `Link Bahan Konten (lainnya)` dari MCFITUR-58 juga belum ada.

## Pertanyaan terbuka untuk pemilik

- **Bolehkah Staff Media mengisi Dokumen & Link Tugas?** Saat ini belum: kolom baru tidak masuk allowlist Staff REC-02D (`mc58Allow`), jadi untuk Staff kolom itu hanya tampil. Menambahkannya adalah perubahan izin dan butuh persetujuan.

## Dampak terhadap performa (estimasi, tidak diukur di produksi)

- Tidak ada polling, timer, atau listener baru.
- Membuka form konten (hanya Koordinator/PIC Media): +1 `GET /api/members`. Daftar akses di server memakai cache 120 detik.
- Simpan dengan penugasan berubah: +1 request Worker. Isinya 1 `getPage` + 1 `updatePage`, plus `listUsers` hanya bila ada anggota tanpa Akun Notion. KV: 1 baca + 1 tulis `notif:<email>` per orang baru (plus push/digest seperti notifikasi lain).
- `/api/me`: −1 baca KV `access_cfg` untuk non-Koordinator (flag Repliz dihapus).

## Pengujian (16 Des 2026, macOS, Node v24.14.0, mock saja)

- `alat-uji/mcfitur59/test-konten-assign.mjs`: **23/23 PASS** (termasuk kasus `view-as-staff`: flag benar, mode baca-saja ditolak, mode edit bisa menghapus; serta mutan `view-as-drops-marker`). Sebelumnya **21/21 PASS** setelah D5 final. `delete-permission` mencakup PIC Media dan Staff boleh, Volunteer ditolak. Mutan baru: `pic-media-no-delete`, `any-pic-deletes-content`, `staff-media-no-delete`, `any-media-level-deletes`.
  - 8 skenario server: Koordinator/PIC Media boleh; Staff, PIC divisi lain dan relawan ditolak; target relawan, Pembina, Koordinator, nonaktif, atau orang luar ditolak; Akun Notion kosong ditolak atau di-resolve lewat workspace; notifikasi hanya untuk orang baru; baris non-Content ditolak; Repliz hilang dari rute dan dari `/api/me`.
  - Pengecekan frontend: 17 cek.
  - 6 mutan, semuanya terdeteksi.
- `alat-uji/mcfitur58/test-kalender-konten.mjs`: **38/38 PASS** setelah perubahan tes berikut (**perlu review manusia**). Untuk D5 final: `flags-matrix` sekarang mengharapkan PIC Media dan Staff `canDelete: true`. Label `staffNoDelete`/`staffNoRestore` menjadi `staffDelete`/`staffRestore` dan kini menuntut keberhasilan. Mutan `qi-grants-media-delete` memakai anchor baru dan menyasar label Volunteer; mutan `restore-bypasses-qi` menyasar label Staff non-Media. Assertion Repliz diganti:
  - lama: "Repliz scheduling takes the extra final links";
  - baru: "Repliz scheduling removed (MCFITUR-59)".
- Unit test PASS. 17 suite wajib (dijalankan satu per satu) PASS. Listener lifecycle 22/0.
- Local-dev smoke: Phase 1 83/0/2 NV, Phase 2 60/0/1 NV.
- verify-all macOS: 9 PASS / 6 FAIL. Kegagalan baru di A4 dan A9 adalah AE-ASSET-Fn, AE-CLIENT-CALLSITES dan AE-NOTIF-READS (lihat di bawah); sisanya baseline gzip macOS.
- Uji browser lokal (data tiruan): form, pemilih (cari, pilih semua), simpan + assign, detail, kartu, `/api/repliz` 404, `/api/me` tanpa `repliz`. Tidak ada error di console.

## Persetujuan manusia yang dibutuhkan

1. **AE-ASSET-Fn:** digest Fn terdekode kandidat `26369a9ab4a47b2396e4ca6418cf203426bbcb36e8418f2b1e94667b5a82b6a1` (1.304.xxx byte; base `862ae3ca…`).
2. **Call site (proposal D):** validator menandai 2 call site lama di `ke>onsubmit`. Endpoint, metode dan body-nya sama dengan sebelumnya; hanya hasilnya ditangkap ke `sv59` untuk penugasan:
   - `T("rows/"+N(e.id),{method:"PATCH",…})` [b3afcc55bd47]
   - `T("db/"+N(a.id)+"/rows",{method:"POST",…})` [d379475a3080]

   Manifest juga perlu diikat ke digest Fn baru. Claude tidak menyetujui sendiri.
3. **Assertion MCFITUR-58** yang diganti (lihat Pengujian).
4. **AE-NOTIF-READS (blokir CI):**
   - Validator (`alat-uji/mcfitur34/active-equivalents.mjs`, `notifReadsSource`) menuntut jumlah `.MC_KV.get(` **persis** = referensi + 1 (`mc35ReadList`) + 1 (Qn MCFITUR-37A).
   - MCFITUR-59 menghapus satu baca raw (`access_cfg` di `nr()` Repliz), sehingga hasilnya 33, bukan 34. Ini pengurangan baca, bukan baca tambahan, tetapi tetap ditolak. Akibatnya A4 dan A9 T3.16 FAIL, juga di CI Linux.
   - Pilihan:
     - (a) reviewer menyetujui perubahan validator agar pengurangan baca yang teratribusi diterima;
     - (b) baca `access_cfg` dipertahankan sementara (tidak dianjurkan: kode mati).
   - Claude tidak mengubah validator sendiri.
   - **Usulan (a) disiapkan** atas permintaan owner (16 Des 2026, "Siapkan usulan validator"). Usulan ini **menunggu persetujuan reviewer di PR #83**:
     - `alat-uji/mcfitur34/active-equivalents.mjs`: daftar `REMOVED_READ_FNS` berisi satu entri, `async function nr(a, e) {`, dengan baris baca `access_cfg` yang persis.
       - Pengurangan 1 baca hanya dihitung bila fungsi itu hilang dari artefak, dan di referensi fungsi itu berisi tepat baris tersebut dan tepat 1 baca KV mentah.
       - Penghapusan baca lain, atau baca tambahan, tetap ditolak oleh hitungan persis.
     - `scripts/tests/transition.test.mjs` T3.16: mutan baru `unattributedReadRemoved` (menghapus baca `seen:` lain) harus ditolak.
     - Hasil lokal:
       - artefak `b1e8b42c…` diterima, dengan catatan "approved removal … (-1 raw KV get)";
       - mutan baca lain dihapus ditolak;
       - mutan baca tambahan ditolak;
       - referensi MCFITUR-31 terhadap dirinya sendiri tetap diterima;
       - runtime 19/19.
   - Pin esbuild `EXPECTED` diperbarui: produksi `b1e8b42c…` / 1.475.921, eksperimen `2e3a5e2e76ab7dff37d1c99e98a094318d0a424a28767ce23703e49c8cb23791` / 1.412.429 (diukur di macOS; CI Linux/Windows yang menentukan).
5. **Suite wajib:** suite `mcfitur59` belum didaftarkan sebagai suite wajib di `scripts/run-feature-suites.mjs`. Bila disetujui, perlu perubahan terpisah yang direview (pola AP-D).

## Rollback

- Source: kembalikan file berikut ke `7f1b16a`, hapus `alat-uji/mcfitur59/` dan dokumen ini, lalu build ulang:
  - `src/legacy/11-asset-Fn-app-js.js`, `27-legacy-mc-lbdef.js` (termasuk perbaikan `Os()`), `28-legacy-zs.js`, `29-default-handler-Hc.js`, `31-legacy-Zo.js`, `33-mc6-control-center.js`;
  - `alat-uji/mcfitur58/test-kalender-konten.mjs`.
- Produksi: Cloudflare *Deployments → Rollback*.
- Kolom Notion `Dokumen & Link Tugas` boleh dibiarkan; versi lama tidak membacanya. Secret `REPLIZ_*` di Cloudflare tidak disentuh, sehingga versi lama tetap bisa memakai Repliz setelah rollback.

## Notion (Peta Fitur / Permintaan Fitur)

Belum diperbarui. Usulan isi:

- **Riwayat Perubahan:** "MCFITUR-59 — Kalender & Konten Sosmed: Caption/Brief, penugasan + notifikasi, dokumen & link tugas, tombol kartu; Template & Repliz dihapus".
- **Permintaan Fitur:**
  - Status: **Siap Dites**;
  - Menu Terkait: **To Do / Jobdesk / Report** (opsi Media tidak ada; opsi baru tidak ditambahkan otomatis);
  - ID Fitur: `MC-U07`;
  - Versi Rilis: MCFITUR-59.


## Correction batch PR #83 (16 Des 2026, setelah CI A4/A9 FAIL)

Diizinkan pemilik: PF-1, PF-2, PF-3, pemulihan assertion keamanan, AP-D. **D5 tidak disetujui.** D1, D2 dan aturan notifikasi **belum** disetujui secara eksplisit (lihat "Keputusan terbuka" di bawah). Belum ada commit.

- **PF-1** (`29-default-handler-Hc.js`): `/api/me` kembali memuat `repliz: !1`. Field konstan, tanpa baca KV, dan Repliz tetap dihapus. Ini memperbaiki assertion historis F15 "valid session + healthy KV → 200, identical response fields" (sebelumnya: unregistered assertion failed).
- **PF-2** (`28-legacy-zs.js`): `qi()` dikembalikan **persis** ke teks REC-02D (development `7ecdc19`). PIC Media dan Staff Media **tidak** boleh menghapus atau memulihkan Content. Hanya Koordinator yang boleh, seperti sebelumnya.
  - `canDelete`, tombol Hapus di kartu (`mc59Acts`) dan teks "Yang baru" v59 ("Hapus khusus Koordinator") kini konsisten.
  - Assertion dan mutan REC-02D di `alat-uji/mcfitur58/test-kalender-konten.mjs` dikembalikan seperti development. Satu-satunya pengecualian adalah usulan pensiun assertion Repliz (AP-E1).
- **PF-3** (`28-legacy-zs.js`): `mc59CanAssign` mensyaratkan `mcAclOk.has(a)` untuk **Koordinator dan PIC Media**. Sesi basi (daftar akses gagal dibaca) dan fallback `ADMIN_EMAILS` ditolak (403) sebelum ada baca halaman atau tulis.
  - Konsekuensi: admin yang hanya terdaftar di `ADMIN_EMAILS` (tidak ada di daftar akses) tidak bisa menugaskan. Ini butuh keputusan pemilik bila ingin dibuka.
  - Lingkup SEC-05/SEC-06 tidak diubah.
- **Lihat-sebagai:** penanda `mcAclOk` yang diteruskan di `Os()` tetap ada. Dalam mode lihat-sebagai Staff Media, Kelola tampil dan Hapus tidak tampil. Penghapusan dengan `X-View-As-Edit` ditolak (403).
- **AP-D:** `alat-uji/mcfitur59/test-konten-assign.mjs` didaftarkan sebagai suite wajib ke-19.
- Usulan AP-A/AP-B/AP-C/AP-E1/AP-E2 dan PF-4: `docs/mcfitur59-approvals/README.md`. **Belum diterapkan.**

### Tinjauan dokumen tugas
- Unggah memakai endpoint `upload` lama. Otorisasinya per **divisi** (Drive divisi media), bukan per konten. File mewarisi izin folder Drive divisi; tidak ada perubahan sharing.
- **Orphan:** file terunggah sebelum Simpan. Bila form dibatalkan, atau simpan gagal setelah unggah, file tetap ada di Drive tanpa tautan. Tidak ada pembersihan otomatis.
- **Validasi file:** hanya batas 25 MB (aturan lama); tidak ada filter jenis.
- **Link tersimpan:** `mc59DocsHtml` tidak memakai `Z()` (usulan PF-4).
- Kolom `Dokumen & Link Tugas` tidak masuk allowlist Staff, jadi Staff hanya bisa melihat. Hak baca mengikuti hak baca database Content.

### Keputusan terbuka (pemilik)
1. D1: siapa yang boleh menugaskan. Implementasi sekarang: Koordinator dan PIC Media, keduanya terverifikasi.
2. D2: target penugasan. Implementasi sekarang: PIC/Staff aktif **semua divisi**, tanpa relawan, Pembina, atau baris Koordinator. Penugasan menimpa seluruh Assignee; nama di luar daftar dilepas dengan peringatan.
3. Notifikasi penugasan: in-app + push hanya ke penerima baru, bukan penugas. Kegagalan notifikasi diabaikan diam-diam (penugasan tetap tersimpan, tanpa retry).
4. Apakah Staff Media boleh mengisi `Dokumen & Link Tugas`.
5. Apakah admin `ADMIN_EMAILS` tanpa baris akses boleh menugaskan (PF-3 menolak).
6. PF-4 (sanitasi URL dokumen).

### Pengujian correction batch (Windows, Node v24.14.0, mock saja)
- `node scripts/build.mjs` → 1.476.009 byte, sha `9c5583d3…`.
- mcfitur59 **29/29 PASS**: 14 skenario + frontend + versi, dan 17 mutan semua terdeteksi, termasuk mutan PF-2 (delete) dan PF-3 (marker).
- mcfitur58 **38/38**, SEC-04 **7/7**, MCFITUR-57 **35/35**.
- `run-legacy --mode dist --suites test`:
  - sebelum: 171/2 (HC02 + F15);
  - sesudah: 172/1 (hanya HC02, menunggu AP-A).
- `transition.test.mjs`: 55/1. Hanya T3.6e (menunggu AP-B). T3.16 PASS, tetapi bergantung pada AP-E2 yang belum disetujui.
- Unit inventory suite 12/12.
- Full verify-all **tidak** dijalankan (menunggu AP-A/AP-B/AP-C).

### Produksi (belum diverifikasi)
Menurut addendum di atas, produksi mungkin menjalankan `111ecc10…`, `be7f3cf7…` atau `b1e8b42c…`. Dua yang terakhir memuat D5. **Bila salah satunya aktif, PIC Media dan Staff Media saat ini bisa menghapus/memulihkan Content di produksi**, padahal D5 tidak disetujui. Version ID Cloudflare yang aktif harus dikonfirmasi pemilik. Tidak ada deploy atau rollback yang dilakukan.


## Final correction batch PR #83 (16 Des 2026) — keputusan pemilik diterapkan

Bagian ini mencatat kebijakan kandidat yang dipertahankan pada rekonsiliasi lokal `9c7e070`. AP-A, AP-B, AP-C, dan AP-E2 masih menunggu persetujuan. [Paket usulan](mcfitur59-approvals/README.md)

### Keputusan pemilik yang diterapkan
- Alur penugasan khusus mengizinkan **Koordinator terverifikasi** dan **PIC Media terverifikasi** (`mcAclOk`, PF-3). Admin yang hanya ada di `ADMIN_EMAILS` tidak memiliki izin pada alur ini.
- Picker dan endpoint penugasan khusus membatasi target ke PIC/Staff **aktif divisi Media** (`mc59Targets`, `Xe(divisi).key === "media"`). Target lintas divisi ditolak dengan HTTP 400.
- Staff, Pembina dan Volunteer tidak bisa menugaskan atau membaca daftar kandidat (403).
- Hapus/pulihkan hanya oleh Koordinator (`qi()` sama persis dengan development). Topics tetap ditangguhkan.
- Percobaan notifikasi dilakukan setelah penulisan Assignee berhasil, untuk penerima baru dengan penugas dikecualikan. Kegagalan tidak membatalkan penugasan dan percobaan yang hasilnya ambigu tidak diulang.
- `notifyFailed` menghitung penerima yang tidak tercatat berhasil pada riwayat **in-app**, yaitu jumlah penerima setelah mengecualikan penugas dikurangi nilai `Q().ok`, dengan hasil minimum nol. Jika ringkasan sukses tidak tersedia, termasuk saat KV absen atau `Q()` melempar error, nilai sukses dianggap nol. Hitungan ini tidak mengukur status push, digest/email, atau apakah pengguna menerima atau membaca notifikasi. Respons, pesan UI, dan log hitungan memberi informasi kegagalan tanpa PII.

### Batas otorisasi penugasan (M-1)

Kebijakan Media-only, verifikasi `mcAclOk`, pemeriksaan `base`, dan notifikasi penugasan berlaku pada `POST /api/konten/<id>/assign`. `GET /api/konten/kandidat` memakai otorisasi yang sama dan hanya mengembalikan kandidat yang memenuhi syarat. Rute generik mengikuti izin dan serialisasi REC-02D yang sudah ada.

| Rute generik | Perilaku yang dipertahankan |
|---|---|
| `PATCH /api/rows/<id>` | Koordinator/PIC yang lolos pemeriksaan izin generik dapat mengubah `Assignee`. Jalur ini tidak memakai syarat `mcAclOk` khusus penugasan. Allowlist REC-02D tetap mencegah Staff Media mengubah `Assignee`. |
| `POST /api/db/<Content>/rows` | Create memakai `ya()` dan mempertahankan create dengan `Assignee` untuk level Media yang diizinkan oleh REC-02D. |
| `POST /api/db/<Content>/import` | Impor memakai izin tulis generik untuk Koordinator/PIC dan serializer properti Notion. |

Ketiga rute menggunakan serializer `people` generik dan tidak menerapkan filter target Media, pemeriksaan `base`, atau notifikasi penugasan khusus. Menjadikan batas Media-only sebagai aturan global memerlukan keputusan keamanan dan desain terpisah dari pemilik karena mengubah kontrak REC-02D. [Kode rute generik](../src/legacy/31-legacy-Zo.js#L275) · [Cakupan REC-02D](REC-02D-PR68-INTEGRATION.md)

### Perubahan produksi batch ini
- `28-legacy-zs.js`:
  - `mc59Targets()` (aturan target bersama);
  - `mc59Candidates()`: `GET /api/konten/kandidat` hanya mengembalikan `name`, `email`, `level`, `divisi` (tanpa WA, tanpa divisi lain), dengan otorisasi sama seperti penugasan;
  - `mc59Assign()` mewajibkan `base` (id Assignee yang ditampilkan form): Assignee yang sudah berubah → 409 tanpa tulis, `base` hilang → 400;
  - ringkasan notifikasi dibaca dari `Q()`.
- `31-legacy-Zo.js`: rute `konten/kandidat` (GET).
- Fn (`11-asset-Fn-app-js.js`, lewat `scripts/asset-fn.mjs`):
  - **PF-4** `mc59DocsHtml` → `href="${k(Z(l.url))}"`;
  - picker memakai `konten/kandidat` dan menyimpan `base`;
  - hint "Pilihan ini **menggantikan** seluruh daftar penugasan";
  - `mc59After` mengirim `base` dan menampilkan `notifyFailed`;
  - "Yang baru" v59: "ke PIC dan Staff divisi Media".
- `/api/members` **tidak diubah** (konsumen lain tetap sama).

### Staff Media mengedit dokumen — tetap baca-saja (blocker)
Model izin REC-02D mengunci kolom per **database** (`mc58Lock` dihitung per tabel, `mc58Filter` memakai allowlist statis). Membuka `Dokumen & Link Tugas` hanya untuk Staff yang ditugaskan di konten tertentu butuh:
- kunci per baris di frontend;
- allowlist kondisional per baris di `mc58Filter` (cek `Assignee` ∋ `notionId` terverifikasi);
- otorisasi unggah per konten (endpoint `upload` saat ini hanya per divisi).

Itu desain ulang REC-02D, sehingga **tidak diterapkan**. Staff tetap hanya melihat dokumen sebagai link.

### Tinjauan otorisasi dokumen tugas
| Aspek | Temuan |
|---|---|
| Ubah link/dokumen | Lewat PATCH /api/rows yang sudah ada: Koordinator/PIC sesuai aturan lama. Staff Media ditolak (kolom tidak ada di allowlist, 403). Pembina/Volunteer ditolak. Tidak ada bypass baru. |
| Lihat | Mengikuti hak baca database Content. Link hanya teks; akses file mengikuti izin Drive. |
| Unggah | Endpoint `upload` lama, otorisasi per **divisi** (Drive media), bukan per konten. MCFITUR-59 tidak mengubah endpoint ini. UI hanya menampilkannya bagi pengguna yang kolomnya tidak terkunci. Anggota divisi Media mana pun sudah bisa mengunggah ke Drive media sebelum MCFITUR-59 (perilaku lama). |
| Referensi lintas konten | Kolom hanya menyimpan URL. Tidak ada izin server yang diberikan berdasarkan URL, jadi tidak ada eskalasi. |
| Kepemilikan / izin Drive | File dibuat oleh akun Google aplikasi di folder divisi; izin diwarisi dari folder, sharing tidak diubah. |
| Validasi file | Hanya batas 25 MB (aturan lama), tanpa filter jenis. |
| Gagal sebagian | Unggah berhasil tetapi Simpan dibatalkan atau gagal → file yatim di Drive media. Tidak ada penghapusan otomatis (sengaja). |
| URL | PF-4: skema berbahaya (`javascript:`, `data:`, `vbscript:`, kontrol/whitespace di depan, malformed) menjadi `#`; atribut di-escape. Catatan: `Z()` mengizinkan `/…` dan `//host` (link relatif/protokol-relatif; bukan skrip, aturan lama). |

**Usulan mitigasi file yatim (belum diterapkan):** laporan berkala hanya-baca (mis. di Pusat Kendali), berisi file di folder Drive media yang tidak dirujuk oleh kolom `Dokumen & Link Tugas` mana pun dan lebih tua dari N hari. Laporan ini ditinjau manusia; tanpa penghapusan otomatis.

### Form basi dan konkurensi penugasan
- Semantik penggantian penuh dinyatakan di UI.
- Pemeriksaan `base` mengembalikan HTTP 409 tanpa penulisan saat nilai `Assignee` yang dibaca sudah berbeda. Tes `staleBase` dan `raceSecond` menyimpan secara **berurutan**. Penyimpanan kedua membaca hasil penyimpanan pertama dan ditolak. Tes tersebut tidak menjalankan dua request bersamaan. [Tes penolakan form basi](../alat-uji/mcfitur59/test-konten-assign.mjs#L260)
- Pembacaan `getPage` dan penulisan `updatePage` merupakan operasi terpisah. Dua request dapat membaca nilai `base` yang sama sebelum salah satunya menulis, sehingga keduanya dapat berhasil dan mengirim notifikasi berdasarkan bacaan masing-masing. Penulisan terakhir menentukan isi akhir. Perubahan langsung di Notion pada jendela yang sama juga dapat tertimpa. [Kode penugasan](../src/legacy/28-legacy-zs.js#L1218)

### Riwayat pengujian sebelum koreksi M-2 (Windows, Node v24.14.0, mock saja)
| Uji | Hasil |
|---|---|
| mcfitur59 | **37/37 PASS**: 14 skenario server, frontend 22 cek, docs-url-security 12 cek, versi, 21 mutan semua terdeteksi (termasuk `docs-url-unsanitised`, `cross-division-pickable`, `candidates-without-auth`, `no-base-check`, `notify-failure-hidden`) |
| mcfitur58 | 38/38 |
| SEC-04 | 7/7 |
| MCFITUR-57 | 35/35 |
| A6 resources | 101 assertion, FAIL 0, baseline tidak berubah. **Tidak mencakup** alur konten/assign/kandidat; biaya alur baru diukur di suite mcfitur59 (assign: 1 getPage + 1 updatePage, 0 listUsers; kandidat: 0 page read/tulis) |
| A10 notif integrity | 137/137, 571/571 |
| legacy `test` (dist) | 172/1: hanya HC02 (menunggu AP-A); F15 tetap PASS |
| transition | 55/1: hanya T3.6e (menunggu AP-B); T3.16 12/12 di bawah validator E2 **usulan** |
| inventory unit | 12/12 |

Full verify-all belum dijalankan; menunggu AP-A/B/C/E2.

### Identitas kandidat final
- Fn `650ba25d1e85f8e4b799cf5e842726ad0c2e50a798c2c892a9191cdf174c62f6` (1.309.556 byte)
- Worker `3c1c5cc80265d61ee12e5e21b6e8d2148c6b83f8636bc5d947d74e7ad39b557c` (1.478.405 byte)
- Bundle eksperimental Windows `67b2c126d10bf60ddc74e3e5d59cfa4bdc7a8e64e750329dfac2c6e4c86320c7` (1.413.832 byte). Otorisasi pin AP-C dan bukti build hosted Linux/Windows beserta tahap compare masih tertunda.

### Risiko sisa dan keputusan lanjutan

- **Izin dan konkurensi.** Jalur generik tetap memiliki aturan REC-02D sendiri. Pemeriksaan form basi pada alur khusus hanya menolak perubahan yang sudah terlihat saat membaca. Setiap usulan pengetatan global atau koordinasi penulisan perlu ditinjau terpisah.
- **Dokumen dan privasi.** Unggahan tetap memakai izin divisi dengan batas 25 MB dan tanpa filter jenis file. Simpan yang gagal atau dibatalkan dapat meninggalkan file yatim. Pemilik dapat meninjau usulan laporan file yatim baca-saja. Minimisasi data pada picker khusus tidak mengubah `/api/members`, yang masih mengembalikan nomor WhatsApp untuk konsumen lain. Tautan relatif terhadap protokol (`//host`) masih diizinkan oleh sanitizer lama.
- **Backlog keamanan.** PF-3 melindungi alur khusus dan REC-02D membatasi izin Staff terverifikasi. Status SEC-01 sampai SEC-06 tetap mengikuti backlog, termasuk risiko di jalur lain dan cache otorisasi. [Backlog keamanan](SECURITY-BACKLOG-SEC-01-03.md)

### Produksi
Version ID Cloudflare aktif belum dikonfirmasi. Build historis `be7f3cf7…` dan `b1e8b42c…` memuat perluasan D5. Kebijakan izin pada deployment aktif menunggu verifikasi identitas versinya. Deployment tetap **HOLD**.

### Review terarah AP-E2 dan kebijakan validasi (16 Des 2026, Batch C ditutup)
- Review teknis terarah atas koreksi AP-E2 memberi verdict **APPROVE WITH NON-BLOCKING NOTES**. Temuan teknis M-2 (kredit penghapusan baca diberikan karena string deklarasi `nr` tidak ada) dinyatakan **selesai secara teknis**. Verdict ini bukan persetujuan final pemilik; AP-A, AP-B, AP-C, dan AP-E2 tetap menunggu otorisasi.
- **C-1, diakui pemilik (opsi A):** atribusi situs baca KV berlaku untuk semua kandidat, termasuk yang tidak mengklaim kredit. Perubahan format, nama, atau letak pada situs baca yang dilindungi dapat menggagalkan A4/A9 walaupun perilaku runtime setara, dan memerlukan pembaruan validator atau kebijakan atribusi yang direview secara eksplisit. Ini kebijakan validasi legacy yang disengaja untuk rilis ini, bukan penghalang modernisasi. Strategi validasi yang sadar refactoring akan dievaluasi terpisah saat perencanaan modernisasi; tidak ada milestone baru yang dimulai.
- **C-2 dan C-3** dicatat sebagai keterbatasan analisis statis yang diketahui, bukan jaminan baru dan bukan kerentanan yang sudah diselesaikan. C-2: akses KV tersembunyi (template literal, `Reflect.get`, konkatenasi kunci, helper cache) tidak terlihat oleh validator sumber, sama seperti sebelum koreksi. C-3: perpindahan baca di dalam fungsi yang sama dengan baris dan kolom identik tidak terdeteksi. Tidak ada perbaikan opsional yang diterapkan.
- Risiko sisa di atas (rute generik REC-02D, konkurensi non-atomik, cakupan `notifyFailed`, unggahan dan file yatim, backlog SEC, identitas Cloudflare aktif) tetap berlaku.
- Paket persetujuan final dan perintah verifikasi manual: [Batch D](mcfitur59-approvals/BATCH-D-FINAL-APPROVAL.md).
- **Batch D (16 Des 2026):** pemilik menyetujui AP-A, AP-B, AP-E1, dan AP-E2, serta mengotorisasi pembaruan pin AP-C. Semuanya diterapkan di working tree dan belum di-commit. Verifikasi hosted AP-C, verifikasi lokal penuh, dan otorisasi rilis masih tertunda. Rincian dan referensi ada di [Batch D](mcfitur59-approvals/BATCH-D-FINAL-APPROVAL.md).
