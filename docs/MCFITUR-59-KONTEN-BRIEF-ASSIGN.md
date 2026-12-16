# MCFITUR-59 — Kalender & Konten Sosmed: Caption/Brief, penugasan, dokumen & link tugas, tombol kartu, hapus Template & Repliz [MC-U07]

Status teknis: **Ready for Testing** di repository (belum di-commit, belum di-push). Persetujuan aset frontend (AE-ASSET-Fn) dan review call site **belum** diberikan.

> **Addendum produksi (16 Des 2026, dilaporkan pemilik lewat sesi Claude lain; belum diverifikasi di sesi ini):**
> - Pemilik men-deploy build gabungan **MCFITUR-59 + SEC-04** ke produksi:
>   - file `dist/siap-deploy/worker-kandidat-MCFITUR-59+SEC-04.js`, 1.475.335 byte, sha256 `111ecc103037380bb0d28f705394e1a7edfcdaf9a7914bfd8aa853537fb12620`;
>   - dibangun di salinan terpisah dari source MCFITUR-59 yang belum di-commit, ditambah perbaikan SEC-04 `Ei()` (2 baris di `src/legacy/26-legacy-Ss.js`, PR #81, branch `fix/sec-04-stale-session-identity`);
>   - menurut laporan itu, suite SEC-04, MCFITUR-59, MCFITUR-58 dan MCFITUR-57 lulus pada artifact tersebut. MCFITUR-57 lulus 35/35 dengan versi tes yang sudah disesuaikan untuk SEC-04;
>   - version ID Cloudflare **tidak dicatat**.
> - **Kandidat terbaru (D5 final + perbaikan Lihat sebagai):**
>   - file `dist/siap-deploy/worker-kandidat-MCFITUR-59+SEC-04-hapus-viewas.js`, 1.475.921 byte, sha256 `b1e8b42c684d1b1c6fc10daaff219f09684f106fc3d85d50a2f8b1c89eb5e976`;
>   - menurut sesi lain, semua suite lulus;
>   - kandidat sebelumnya sudah dihapus; status deploy kandidat ini belum dilaporkan.
>   - `dist/worker.js` branch ini (tanpa SEC-04): 1.475.717 byte, sha `9595feb0…`.
> - Kolom Notion `Dokumen & Link Tugas` (Text) **sudah dibuat** di database Content atas persetujuan pemilik. Pemilik mengonfirmasi editor dokumen sudah tampil.
> - **Penting saat integrasi:** branch ini harus di-merge dengan `development` setelah PR #81 masuk. Build berikutnya yang hanya berisi MCFITUR-59 akan **menghilangkan SEC-04** dari produksi.
> - Rollback produksi: Cloudflare *Deployments → Rollback* ke versi sebelumnya. ID versi itu juga tidak tercatat di repository.

- Halaman: `#/konten` (**Kalender & Konten Sosmed**, [MC-U07]).
- Branch: `feature/mcfitur-59-konten-brief-assign`, dibuat dari `development` `7f1b16a`. `development` di remote sekarang `59eee9c` (PR #79, hanya dokumentasi). Sinkronisasi ke branch ini dilakukan dengan merge, setelah ada persetujuan.

## Permintaan dan keputusan pemilik (16 Des 2026)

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
