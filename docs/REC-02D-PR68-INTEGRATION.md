# REC-02D — Integrasi PR #68 (MCFITUR-58 Kalender & Konten Sosmed)

Status: **Ready for Testing**. Batch 2 selesai (kebijakan izin final, tes terfokus). Verifikasi terfokus owner diterima: 98/98 PASS. Batch 3A: AP-A s.d. AP-D diaktifkan (rincian dan diff: `docs/rec02d-approvals/`), AP-E tetap aktif. Belum di-stage, belum di-commit. Gate penuh, CI hosted, review teknis, dan UAT browser belum dilakukan. Deployment: **HOLD**.

## 1. Referensi Git (terverifikasi 16-12-2026)

| Ref | Commit |
|---|---|
| `origin/development` = HEAD baseline | `dcfcb16c7ea107d99d2014841a98ec9a2c9d4f95` |
| PR #68 head = `MERGE_HEAD` | `253d267378c6ce976eeb92aca2e7dc42ddc26b2e` (merge-base lama `e3c5166`) |
| `origin/main` | `6510c7793d177850a05906bb2aee72acc6358cbc` (PR #76 merged; REC-02C `e112a41` ada di main) |
| Branch kerja | `fix/rec-02d-pr68-integration`, `git merge --no-ff --no-commit 253d267…` |

Konflik diselesaikan di working tree, tidak di-stage (`UU` tetap tampil untuk fragmen 11, 33 dan `docs/PROGRESS.md`). DX-01 stash, worktree, checkpoint ARCH-03A dan `tmp/asset-fn/` (salinan 08-12) tidak disentuh.

## 2. Penyelesaian konflik (batch 1)

| File | Hasil |
|---|---|
| Fragmen 11 (Fn) | Merge semantik di Fn terdekode, lalu encode (§4) |
| Fragmen 33 | `version: "MCFITUR-58"` |
| `docs/PROGRESS.md` | Kedua sisi dipertahankan + entri REC-02D |
| Fragmen 28, 31 | Merge otomatis = PR #68; **diganti kebijakan final di batch 2** (§3) |
| `alat-uji/mcfitur48/` | Tidak berubah (perubahan PR sudah identik di dev) |

## 3. Kebijakan izin final (keputusan owner O-1 s.d. O-8, 16-12-2026)

### 3a. Matriks yang diterapkan (database Content `dbc66c05-68f8-829d-b1a6-8728a27584d4`)

| Peran | Baca | Tambah | Ubah kolom biasa | Status | Assignee / Nama Member | Hapus | Pulihkan |
|---|---|---|---|---|---|---|---|
| Koordinator | Y | Y | Y | Y | Y | Y | Y (tidak berubah) |
| PIC Media | Y | Y | Y | Y | Y | N | N (tidak berubah) |
| Staff Media | Y | Y | **Y, allowlist (baru)** | **Y (baru)** | **N** | N | N |
| Volunteer Media | API | API | N | N | N | N | N (tidak berubah) |
| Pembina Media | Y | Y | N | N | N | N | N (tidak berubah) |
| Non-Media | N | N | N | N | N | N | N (tidak berubah) |

- "API" = boleh lewat API sejak sebelum PR #68, tanpa rute frontend (rute `di=[…]` untuk letter V tidak diubah).
- **Kemampuan create yang sudah ada (dicatat terpisah, tidak diubah):** semua level Media (termasuk Volunteer dan Pembina) bisa membuat baris Content lewat `POST /api/db/<Content>/rows` dan mengisi Assignee/Nama Member saat membuat (`ya()` sejak sebelum PR #68). Diuji di kasus `create-preserved`.
- Izin baru Staff hanya berlaku bila identitas terverifikasi dari daftar akses di request yang sama (§5).
- Tidak ada konsep divisi kedua: `divisions[]` di `/api/me` dibuat server dari `divKey` (+ Koordinator). Sumber otoritatif = `divKey` dari baris daftar akses (`Ei()`).

### 3b. Allowlist properti (Staff Media)

Nama + tipe dicocokkan dengan skema data source tepercaya yang dibaca server (`getDataSource`, sudah ada di jalur PATCH). ID properti diambil dari skema live itu oleh `Z()`; tidak ada ID yang di-hard-code. Konektor Notion MCP hanya menampilkan nama dan tipe, jadi ID properti produksi **tidak diverifikasi** dari luar aplikasi.

| Properti | Tipe yang diharapkan | Staff |
|---|---|---|
| Content Title | title | boleh |
| Caption | rich_text | boleh |
| Content Type | select | boleh |
| Type | multi_select | boleh |
| Platform | multi_select | boleh |
| Publish Date | date | boleh |
| Status | status | boleh |
| Template | select | boleh |
| Link Content Final | url | boleh |
| Link Bahan Konten | url | boleh |
| Topics | relation | **ditunda (O-5), diperlakukan terbatas** |
| Assignee | people | terbatas |
| Nama Member | select | terbatas |
| properti lain yang ada di skema (mis. kolom "(lainnya)" bila nanti ditambah owner) | — | terbatas |
| Created time, Next Status (dan tipe read-only lain di `kr`) | — | tidak pernah ditulis |

**Blocker O-5 (Topics):** relasi Topics adalah relasi dua arah (properti balik ada di data source Topics), jadi mengubahnya ikut mengubah baris Topics. Memvalidasi bahwa setiap target benar-benar baris Topics butuh request Notion tambahan atau asumsi bahwa Notion selalu menolak target dari database lain. Form edit generik juga tidak pernah mengirim relasi (tipe `relation` tidak ada di `he`), sehingga izin ini akan menjadi kemampuan API-saja. Karena itu Topics **ditunda**: perubahan ditolak 403, nilai yang sama dibuang.

### 3c. Validasi dan normalisasi (`mc58Filter`, fragmen 28)

Dijalankan sebelum write apa pun, memakai halaman (`getPage`) dan skema (`getDataSource`) yang sudah dibaca:

1. Properti yang tidak ada di skema tepercaya (termasuk nama seperti `constructor`) → 403.
2. Nama allowlist dengan tipe skema berbeda → 403, juga bila nilainya sama.
3. Tipe read-only (`kr`) → dibuang, tidak pernah ditulis.
4. Allowlist dengan tipe cocok → dikirim hanya bila berubah.
5. Properti terbatas → nilai sama dibuang; berubah → 403.
6. Satu pelanggaran menolak seluruh request (403) sebelum write; tidak ada penerapan sebagian.
7. Bila tidak ada yang berubah → tidak ada write, respons tetap `{ ok: true, row }` (kontrak lama).

Normalisasi (`mc58Norm`): kosong (`undefined`, `null`, `""`, `[]`) setara; multi_select diurutkan; people/relation dibandingkan sebagai ID ternormalisasi (`x()`); date dibandingkan `start|end`, dengan nilai berjam memakai `Date.parse` (form mengirim `…T10:00:00+07:00`, Notion `…T10:00:00.000+07:00`); checkbox/number dinormalisasi seperti `Z()`; teks dibandingkan persis.

Koordinator dan PIC tidak melewati filter ini (perilaku lama, form disimpan apa adanya).

## 4. Fn (frontend)

- Batch 1: Fn dev `b13ac06b…` + PR #68 → `003cb01f…` / 1.333.545 (change set identik dengan PR, tidak ada baris dev hilang).
- Batch 2 (edit semantik di working copy terisolasi di luar repo, lalu `encode --check` dan `--write`):
  - `mc58Nav()`: `letter==="K" || (letter!=="V" && user.divKey==="media")`; fallback `divisions[]` dihapus.
  - `mc58Lock(f, db, row)` baru: saat **mengubah** (bukan membuat), field di `db.mc58Lock` (dikirim server hanya untuk Staff Media terverifikasi) dinonaktifkan. Nilai tetap terkirim sehingga server membuangnya.
  - `mc58Links`: editor banyak link tidak dipasang untuk field "(lainnya)" yang terkunci.
  - "Yang baru" v58 butir 2 disesuaikan dengan izin final.
  - Tombol hapus dan status cepat tetap mengikuti `canDelete` / `canEdit` dari server.
- **Fn final: `862ae3cab010a8fded85e79d1487c2a6e572d48ea40d5f8cefd363b2688348cd` / 1.333.995 byte**; fragmen `c433c0131d7fae136e679111686c4866e6c49b03a8e621d77575c7aa1202a253` / 555.498 byte.
- Call site statis (dev → final): `T(` 414 → 415 (+1 `mc58Bind`), `setTimeout` 67, `setInterval` 15, `fetch` 9, `addEventListener` 92 (tidak berubah), `onclick=` 574 → 578 (handler properti MCFITUR-58 yang dipasang ulang per render, tidak menumpuk).

## 5. Penanda verifikasi (O-6) — mitigasi SEC-05 terbatas

- `var mcAclOk = new WeakSet()` di fragmen 26. `Ei()` menambahkan objek user ke WeakSet **hanya** bila user ditemukan aktif di hasil daftar akses yang berhasil dibaca di request ini (segar atau entri cache isolate 120 detik yang valid).
- Tidak di-set pada fallback session lama (daftar akses gagal dibaca), fallback `ADMIN_EMAILS`, atau objek turunan "Lihat sebagai" (`{...m, viewAs}`), sehingga Staff Media dalam mode Lihat sebagai tidak mendapat izin baru (fail-closed).
- WeakSet menyimpan identitas objek: tidak bisa dikirim klien, tidak tersimpan di cookie/session, tidak diserialisasi.
- Dipakai hanya oleh `mc58Staff()` dan guard PATCH Staff Media. Jalur otorisasi lain tidak berubah. Tidak ada request Notion, operasi KV, timer atau cache baru; TTL daftar akses tetap 120 detik.
- **Bukan penyelesaian SEC-05 atau SEC-06**: izin lama tetap fail-open saat daftar akses gagal; jendela pencabutan ≤120 detik per isolate tetap berlaku untuk izin baru (cache yang valid dianggap terverifikasi).

## 6. Tes terfokus (`alat-uji/mcfitur58/test-kalender-konten.mjs`, ditulis ulang)

Suite PR asli menguji kebijakan lama (semua anggota Media ubah/hapus) dan diganti. Dijalankan lokal oleh Claude (Windows, Node v24.14.0, mock saja) pada artefak `0889c1d3…`: **38/38 PASS**.

| Kasus | Isi |
|---|---|
| flags-matrix | canWrite/canEdit/canDelete/mc58Lock untuk 6 peran; Topics tidak berubah |
| create-preserved | create Staff/Volunteer/Pembina Media (termasuk Assignee/Nama Member) tetap; non-Media ditolak |
| staff-allowed-update | 10 properti allowlist ditulis dengan ID skema; 1 page read |
| staff-status | status cepat = 1 PATCH berisi Status saja |
| staff-form-unchanged-restricted | form penuh, Nama Member sama → 200, hanya Status ditulis |
| staff-restricted-change | Nama Member / Assignee / Topics berubah → 403, 0 write; nilai sama dibuang |
| staff-mixed-atomic | perubahan campuran → 403 sebelum write |
| staff-unknown-readonly | properti tak dikenal / mirip prototipe → 403; read-only tidak ditulis |
| schema-drift | tipe tidak cocok → 403 walau sama; "(lainnya)" sama dibuang, berubah 403 |
| staff-noop | 0 write, respons `{ok,row}` |
| pic-koordinator-unchanged | PIC/Koordinator tetap bisa ubah Nama Member; form disimpan apa adanya |
| other-databases | Topics dan database lain ditolak |
| delete-restore | Staff/PIC/Volunteer/Pembina/non-Media tidak bisa hapus/pulihkan; Koordinator bisa |
| early-rejection | non-Media, Volunteer, Pembina ditolak tanpa request Notion selain daftar akses |
| verified-cache | cache daftar akses yang valid tetap terverifikasi (1 query untuk 2 request) |
| stale-session-fallback | daftar akses gagal + session mengklaim Media → 403 tanpa page read; canEdit false; klaim penanda dari cookie diabaikan |
| revoked-or-moved | akun nonaktif → 401; pindah dari Media → 403 tanpa page read |
| frontend | 17 cek statis Fn (menu, rute V, kunci field, escape, tanpa timer/listener, 1 call site, popup, ID fitur) |
| helpers-version | `mc58Split`, label versi ≥ 58 |

Mutasi (anchor tepat 1×, kontrol lolos, assertion target gagal, tanpa exception/kegagalan tak terkait): 16 runtime + 3 frontend, **semuanya terdeteksi**:
`qi-grants-media-delete`, `content-check-accepts-topics`, `allowlist-filter-bypassed`, `type-check-removed`, `unknown-property-accepted`, `restricted-unchanged-rejected`, `allowed-unchanged-forwarded`, `noop-still-writes`, `write-before-validation`, `non-media-page-read`, `pembina-granted`, `volunteer-granted`, `marker-on-fallback`, `patch-guard-without-marker`, `staff-check-without-marker`, `restore-bypasses-qi`, `fe-nav-trusts-divisions`, `fe-lock-call-removed`, `fe-status-option-unescaped`.

Pemetaan dari M1–M13 batch 1: M1→qi-grants-media-delete; M2/M7→non-media-page-read (pemeriksaan divKey di `mc58Staff` berlapis dengan `ya()`, sehingga mutasi tunggal di sana tidak teramati); M3→content-check-accepts-topics; M4→allowlist-filter-bypassed; M5→type-check-removed; M6→restricted-unchanged-rejected; M8/M9→pembina-/volunteer-granted; M10→marker-on-fallback, patch-guard-without-marker, staff-check-without-marker; M11→restore-bypasses-qi; M12→3 mutan frontend; M13→write-before-validation; tambahan: unknown-property-accepted, allowed-unchanged-forwarded, noop-still-writes.

Regresi terfokus lain (lokal, artefak yang sama): MCFITUR-56 15/15, MCFITUR-57 35/35 (fragmen 26 `Ei()` berubah), MCFITUR-48 10/10. Validator call site: 42 PASS / 2 FAIL — tepat kegagalan yang diharapkan sebelum AP-B (§8).

## 7. Dampak resource (estimasi statis)

| Jalur | Dampak |
|---|---|
| Staff Media ubah/status Content | 1 Worker request; Notion 1 getPage + 1 getDataSource + 0/1 updatePage (0 bila no-op) |
| Staff Media pada database lain | +1 getPage sebelum penolakan (hanya Staff Media terverifikasi) |
| Staff non-Media, Volunteer, Pembina, fallback session | tidak ada request Notion tambahan (diuji) |
| PIC/Koordinator | tidak berubah |
| KV, Google, Zoom, polling, timer, listener | tidak berubah |
| `Ei()` | 1 operasi WeakSet per request terverifikasi; tanpa I/O |

## 8. Persetujuan

Lihat `docs/rec02d-approvals/README.md`. AP-A s.d. AP-E semuanya aktif sejak Batch 3A (referensi `REC-02D-AP-<X>-OWNER-APPROVAL-2026-12-16`, ditulis owner). Rinciannya ada di README tersebut.

## 9. Risiko dan keterbatasan

- Belum dijalankan: gate penuh 15 stage, 17 suite wajib sebagai satu run, CI hosted, review teknis kontributor lain, UAT browser (Staff/PIC/Volunteer Media), Notion asli.
- Izin relasi Topics tetap ditunda (O-5). Perilaku saat menambah konten (semua level Media bisa mengisi Assignee/Nama Member) tidak diubah.
- SEC-01 s.d. SEC-06 tetap terbuka; mitigasi SEC-05 hanya terbatas pada izin baru Staff Media.
- ID properti produksi tidak diverifikasi (hanya nama dan tipe).
- Kolom "(lainnya)" belum ada di Notion (O-7). Bila owner menambahkannya, Staff hanya bisa menyimpan nilai yang sama; mengubahnya butuh persetujuan baru (tambah ke allowlist).
- Jika skema Content berubah tipe pada nama allowlist, Staff tidak bisa menyimpan form edit sama sekali (fail-closed) sampai skema atau allowlist ditinjau.
- Staff Media dalam mode "Lihat sebagai" tidak mendapat izin baru.
- SEC-05/SEC-06 tetap terbuka (§5).

## 10. Langkah verifikasi owner

Lihat laporan serah terima batch 2 (perintah PowerShell). Rollback: belum ada commit; `git merge --abort` (dengan persetujuan) mengembalikan `dcfcb16`.
