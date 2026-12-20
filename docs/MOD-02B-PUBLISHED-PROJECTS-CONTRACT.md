# MOD-02B — Kontrak repository Published Projects dan karakterisasi

Status: kontrak dan tes karakterisasi saja. **Belum ada adapter produksi** dan belum ada perubahan source aplikasi; bytes artefak tidak berubah. Implementasi adapter = MOD-02C (perlu persetujuan terpisah).

> Pembaruan 20 Des 2026: adapter sudah diimplementasikan di MOD-02C (PR #124, merge `24d2627`), dan MOD-02 selesai secara teknis. Status, penerimaan MOD-02D, tata kelola, backlog, dan rollback: `docs/MOD-02C-PUBLISHED-PROJECTS-REPOSITORY.md`. Isi dokumen ini tetap sebagai catatan kondisi saat MOD-02B.

Baseline: `development` `39f0997767c0fa0e9a6b2cd01423cd0344dcef82` (tree `3e0420a6…`). Temuan arsitektur: penilaian MOD-02A.

## Alur baca hari ini (terverifikasi dari kode)

| Langkah | Lokasi |
|---|---|
| `GET /api/public/landing` → `ot()`, `200`, `Cache-Control: public, max-age=60`; error → `200 {error}` | `src/legacy/29-default-handler-Hc.js:253-256` |
| Cache agregat: memori isolate `Ia` 60 s → KV `landing_cache_v3` (TTL 30 menit) → cold build `oo()` | `src/legacy/26-legacy-Ss.js:162-166, 699-713` |
| `projects: await mc26Proj(env).catch(() => [])` | `src/legacy/26-legacy-Ss.js:696` |
| `mc26Proj`: `M("lp_proj")`, lalu `Fr()` (= `M("projidx")` + `M("proj:"+id)` paralel), `todayWib` = UTC+7, lalu `projectLandingItems` | `src/legacy/24-mc23-mc27-sections.js:75-80`, `src/legacy/14-legacy-t.js:784-787` |
| `M()`: KV get toleran; tidak ada, error, atau JSON rusak → nilai default | `src/legacy/19-legacy-ye-mc31-kv.js:22-30` |
| Cache baca isolate `Ui()` (30 s); `projidx` dan `proj:*` adalah *strict key* sehingga tidak di-cache | `src/legacy/27-legacy-mc-lbdef.js:650-668` |

Data proyek dan kurasi ada di **KV**, bukan Notion. Pilot ini tidak memerlukan adapter Notion.

## Kontrak

```js
// ProjectCatalogReader — katalog proyek mentah (tanpa filter publikasi).
//   listProjects(): Promise<ProjectRecord[]>
//   Semantik adapter KV (harus identik dengan Fr hari ini):
//     1 get "projidx" (default [] bila tidak ada/rusak/gagal), lalu 1 get "proj:<id>" per id, diterbitkan paralel
//     dalam urutan indeks; baris yang tidak ada, rusak atau gagal dibaca dilewati; urutan hasil = urutan indeks.
//     Tidak pernah melempar error (perilaku toleran M()).
// LandingCurationReader — kurasi landing (entity group sendiri, juga dipakai programs dan editor admin).
//   listProjectOverrides(): Promise<Override[]>
//   Semantik adapter KV: 1 get logis "lp_proj", hasil `.items || []`, default [] (tidak ada/rusak/gagal).
// buildPublishedProjects({ catalog, curation, now, fe, mc24Pub }): Promise<LandingProject[]>
//   Orkestrasi pengganti isi mc26Proj: overrides dulu, lalu katalog (urutan baca sama dengan sekarang);
//   todayWib = new Date(now() + 7 * 36e5).toISOString().slice(0, 10); lalu projectLandingItems(...) tanpa perubahan.
```

- **Dependensi eksplisit**: `now` (jam, agar batas WIB dapat diuji), `fe` (trim dan batas panjang), `mc24Pub` (relawan atau publik), dan `readJson` (pembaca KV, yaitu `M` yang ada) untuk adapter KV.
- **Di luar repository**: cache landing (`Ia`, `landing_cache_v3`, HTTP 60 s) dan invalidasi. Keduanya tetap di jalur legacy, karena berada di fragmen 26/28 yang sedang dikerjakan SEC-06A.
- **`ProjectRecord`**: hanya field yang dipakai projection, yaitu:
  - `id`, `name`, `goal`, `status`, `lpStatus`, `lpShow`, `jenis`, `vol`, `recruit`, `start`, `end`, `deletedAt`;
  - `members` (hanya jumlahnya).
- **`Override`**: `key` (`"web:"+id`), `title`, `text`, `icon`, `link`.

### Kompatibilitas adapter D1 (masa depan, belum diimplementasikan)

- **Pembagian kerja**: query kasar di SQL (`deleted_at IS NULL`, `lp_show` bukan false). Regex status `batal|arsip`, derivasi status berbasis tanggal, urutan, dan batas 40 **tetap** di `projectLandingItems`.
- **Tipe data yang harus dipetakan eksplisit**:
  - `recruit` tri-state: undefined berarti true, jadi kolomnya nullable;
  - `jenis` dengan fallback `vol` legacy;
  - `lpStatus` string kosong;
  - tanggal sebagai string ISO yang dipotong 10 karakter;
  - `members` cukup sebagai jumlah.
- **Kurasi**: menjadi tabel `landing_override(project_id → project.id)`.
- **Prasyarat cutover**: satu penulis otoritatif `proj:*` (saat ini ada di fragmen 15, 16, 18, 28), backfill dan rekonsiliasi yang disetujui, serta invalidasi landing di setiap penulisan.

## Karakterisasi (tes wajib `alat-uji/published-projects/test-landing-projection.mjs`)

Tambahan MOD-02B pada suite wajib yang sudah ada (suite ke-27, tanpa perubahan registry):

| Skenario | Yang dikunci |
|---|---|
| Cold build, memory hit, snapshot hit | Urutan KV persis (lihat di bawah); memory hit = 0 operasi KV; snapshot hit = 3 config read + 1 `landing_cache_v3`, tanpa baca proyek atau kurasi, dan tanpa Notion |
| Katalog kosong | `projidx` dibaca 3×, tanpa baca baris, snapshot tetap ditulis |
| Baris gagal dibaca | `proj:b` gagal → hanya proyek itu yang hilang |
| Cacat D-1 | lihat di bawah |
| Batas WIB | 16:59:59Z → `segera`, 17:00:00Z → `berjalan` (start `2027-03-02T09:00+07:00`, dipotong ke `2027-03-02`) |

Yang sudah dikunci sebelumnya (tetap): allowlist field publik, override, urutan dan batas 40/12, missing/malformed/empty, invalidasi lewat `PUT /api/lpproj`. Untuk projection murni dan batas WIB fungsi: `test-project-landing-items.mjs`.

### Penggunaan resource yang terukur (mock lokal, 2 proyek, cache kosong)

- **Cold build seluruh landing**:
  - 16 KV get + 1 KV put; 0 delete atau list;
  - 8 request Notion, untuk bagian agenda, statistik, dan tim, **tidak** untuk daftar proyek.
- **Urutan KV yang mentah**:
  `kendali_db, admin_div, admin_remind, landing_cache_v3, landing_cfg, projidx, proj:a, proj:b, projidx, proj:a, proj:b, lp_proj, photos, projidx, proj:a, proj:b`, lalu `put landing_cache_v3`.
- **Atribusi ke projection**, dari urutan kode di `oo()`; ini kesimpulan dan bukan instrumentasi per fungsi:
  - kelompok `projidx, proj:*` terakhir adalah `mc26Proj`;
  - dua kelompok sebelumnya adalah agenda dan statistik;
  - `lp_proj` dibaca secara logis dua kali (`ys` dan `mc26Proj`), tetapi hanya satu yang sampai ke KV karena cache baca isolate 30 s.
- **Rumus baca katalog per cold build**: 3 × (1 + n) get, dengan n = jumlah proyek di indeks.

### Cacat yang tercatat (perilaku saat ini, bukan kebutuhan)

- **D-1**: kegagalan baca `projidx` tidak bisa dibedakan dari katalog kosong. Landing dengan `projects: []` disimpan sebagai snapshot KV bersama, sehingga isolate lain tetap menyajikan daftar kosong setelah gangguan selesai, sampai snapshot diinvalidasi atau kedaluwarsa (TTL 30 menit). Memperbaikinya adalah perubahan perilaku dan memerlukan persetujuan terpisah; assertion D-1 harus diubah bersama perbaikan itu.
- **D-2** (dari kode, belum diuji): logika daftar proyek terduplikasi di `Fr` (`14:784`), `Qr` (`23:740`), `Do` (`27:698`), dan versi strict di `15-mcpj-project-helpers.js:358`.
- **D-3** (dari urutan kode, belum dibuktikan): `mc26LpSet` menghapus snapshot sebelum proyek disimpan. Request yang bersamaan bisa menyimpan data lama.

## Dampak

- **Source aplikasi, manifest, `source-policy.mjs`, registry, workflow, pin**: tidak berubah.
- **Worker dan Notion**: tidak ada request, operasi KV, atau panggilan eksternal baru di Worker. Tes hanya memakai mock yang sudah ada.

## MOD-02C (berikutnya, perlu persetujuan)

1. Fragmen baru `src/legacy/24-published-projects-source.js` berisi dua adapter KV dan `buildPublishedProjects`.
2. `mc26Proj` menjadi wiring.
3. Allowlist export di `assembleFragment()`, bersama penyesuaian tesnya.
4. Pembaruan pin dengan persetujuan maintainer, berurutan dengan merge PR #109.

Penerimaan: urutan KV pada tes di atas tidak berubah sama sekali.

Rollback MOD-02B: revert PR. Yang terhapus hanya tes dan dokumen.
