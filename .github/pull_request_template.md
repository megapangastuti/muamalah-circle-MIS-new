## Tugas

- **ID tugas** (MCFITUR / T / [MC-xxx]):
- **Tujuan:**

## Ringkasan perubahan

-

**File / modul yang berubah:**

-

**Perubahan perilaku aplikasi** (tulis "tidak ada" bila tidak ada):

-

## Pengujian

Isi hanya dengan hasil yang **benar-benar dijalankan**. Tes yang tidak dijalankan ditulis "tidak dijalankan" beserta alasannya.

| Tes | Hasil |
|---|---|
| Uji lokal (`npm --prefix alat-uji/local-dev run dev` / `run smoke`) | |
| `node scripts/verify-all.mjs --track all` (wajib: 13 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE) | |
| Uji browser manual (bila ada perubahan tampilan) | |

## Risiko dan dampak

- **Keterbatasan yang diketahui:**
- **Dampak kuota** (Worker, KV, Notion, Google, Zoom), bila relevan:
- **Privasi dan keamanan:** tidak ada token, password, atau data pribadi asli dalam perubahan ini? Ada perubahan login atau hak akses?
- **Perlu deploy ke produksi?** Ya / Tidak. Deploy tetap manual, lewat `docs/RELEASE_CHECKLIST.md` §H dengan izin pemilik.

## Checklist reviewer

- [ ] Base branch `development` (atau `development` → `main` untuk integrasi).
- [ ] CI `verify-all (generated artifact)` hijau pada commit terakhir.
- [ ] Perubahan aplikasi hanya di `src/legacy/`. Tidak ada edit pada `dist/`, `worker-v2-*`, baseline, atau registri tanpa persetujuan.
- [ ] Tidak ada tes yang dilemahkan atau dihapus.
- [ ] Ringkasan dan daftar file sesuai dengan diff.
- [ ] Semua komentar sudah selesai.
