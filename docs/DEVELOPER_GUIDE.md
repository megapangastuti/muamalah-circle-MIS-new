# Panduan developer

Panduan ini untuk pekerjaan mandiri maupun dengan bantuan AI. Aturan kolaborasi, review dan persetujuan tetap berlaku: [Mandatory Git Collaboration Workflow](MANDATORY_GIT_COLLABORATION_WORKFLOW.md). Perintah di bawah dijalankan dari root repository; berlaku di PowerShell Windows dan shell lain yang mendukung Node/npm. Tidak diperlukan kredensial produksi untuk pengembangan lokal.

## Arsitektur dan persiapan

Backend adalah Cloudflare Worker monolit modular bertahap; Notion tetap sumber utama data bisnis yang dikelola Notion, dan binding KV `MC_KV` menyimpan sesi, konfigurasi, cache serta data legacy termasuk proyek. Integrasi Google OAuth, Drive, Calendar, Gmail dan Zoom dipertahankan. Sumber otoritatif pengembangan adalah `src/legacy/manifest.json` bagian `build` dan fragmen terurut di `src/legacy/`. `dist/worker.js` adalah artefak generated dengan provenance, bukan sumber untuk diedit. Snapshot `worker-v2-MCFITUR-<n>.js` immutable.

Gunakan Node.js 24; Node **24.14.0** adalah versi baseline yang sudah digunakan untuk pengujian lokal. CI produksi memilih Node 24, sedangkan CI eksperimen mengunci 24.14.0. Butuh Git dengan riwayat lengkap: Track H membaca tree historis tersemat. Root `package.json` tidak memiliki dependencies. Local-dev memakai lockfile `alat-uji/local-dev/package-lock.json` dan Wrangler 4.171.0.

Pada clone baru, dari repository yang diizinkan dan branch tugas yang benar:

```powershell
node --version
npm --version
git status --short --branch
npm --prefix alat-uji/local-dev ci
```

Perintah `npm ci` hanya untuk dependensi local-dev, memerlukan akses registry dan tidak mengubah lockfile. Jangan gunakan `npm install` atau `npm update` di folder itu tanpa persetujuan. Jangan buat `.env`, `.dev.vars`, token, data pribadi, atau binding produksi untuk local-dev. Lihat [panduan local-dev](../alat-uji/local-dev/README.md) untuk prasyarat dan batasan.

## Build dan aplikasi lokal

```powershell
npm run build
npm run dev
```

Build menghasilkan `dist/worker.js` dan `dist/worker.js.provenance.json`. Server hanya membuka loopback dan meminta preflight lokal sebelum aplikasi tersedia di `http://127.0.0.1:8787/__dev/`; gunakan identitas fiktif yang disediakan. Setelah mengubah sumber, hentikan server dengan Ctrl+C, jalankan build lagi, lalu mulai server kembali. Mock tidak mengirim email atau memakai Notion/Google/Zoom produksi. Guard bukan bukti isolasi OS lengkap: DNS/UDP internal workerd dan pemantauan egress kontinu tetap memiliki keterbatasan yang didokumentasikan.

Frontend `Fn` terkompresi: ikuti `docs/MCFITUR-36-P0B-FRONTEND-ASSET-TOOLING.md` dan `scripts/asset-fn.mjs`; jangan menyunting `dist` atau snapshot.

## Verifikasi

Setelah build, gunakan perintah berikut sesuai lingkup; jalankan secara berurutan karena beberapa suite menulis laporan pada lokasi yang sama:

| Perintah | Tujuan dan batas |
|---|---|
| `npm run smoke` | Smoke local-dev dan guard dengan data sintetis; bukan regresi penuh atau browser UAT. |
| `npm run test:quick` | Loop cepat `verify-all --quick`; beberapa tahap dilewati, bukan gate rilis. |
| `npm run test:functional` | Suite fungsi, otorisasi, forum dan polling; bukan gate penuh. |
| `npm run test:resources` | Membandingkan biaya operasi mock dengan baseline; bukan data penagihan Cloudflare. |
| `npm run test:known-issues` | Karakterisasi known issue; reproduksi bug bukan PASS kebenaran bisnis. |
| `npm run test:notifications` | Integritas notifikasi/digest/Gmail dengan mock. |
| `npm run verify:artifact` | Verifikasi artefak aktif dan provenance; menjalankan build determinisme di lokasi sementara. |
| `npm test` atau `npm run test:full` | Gate penuh `verify-all --track all`, termasuk build; wajib untuk perubahan sesuai kebijakan. |

`npm test` dan `test:full` menjalankan perintah yang sama. Suite individual memilih `dist/worker.js`; build dulu dan jangan mengubah file selama tes. Hasil individual bukan bukti kelayakan rilis. `verify-all --quick` melewati H3, H4, A8 dan A9. Untuk daftar suite lain lihat [harness MCFITUR-34](../alat-uji/mcfitur34/README.md).

Gate penuh dinilai menurut `MANDATORY_STEPS` dan `evaluateGateSteps()` di `scripts/source-policy.mjs`: semua tahap wajib PASS tepat sekali, 0 FAIL, 0 NOT RUN, dan setelah G5 hanya P1 NOT APPLICABLE. Jumlah tahap saat ini H1–H4 dan A1–A11, tetapi selalu periksa kebijakan saat rilis. Tidak ada hasil yang dijalankan berarti belum diverifikasi, bukan PASS.

Evidence utama: `alat-uji/mcfitur34/work/verify-all.json`; laporan fokus di direktori `work/` milik `mcfitur34`, `mcfitur35a`, `mcfitur36`, dan `mcfitur36p0a`. Direktori ini ignored dan dapat tertimpa oleh run berikutnya. Periksa run ID, waktu, commit, mode, identitas artefak, status dan exit code; laporan standalone bukan pengganti evidence gate penuh. Tes mock dan simulasi tidak membuktikan browser nyata, integrasi nyata, atau konsumsi produksi.

## Git dan rilis

Mulai dari working tree bersih dan `origin/development` terbaru, buat branch tugas, koordinasikan file bersama, review diff dan jalankan pemeriksaan sesuai lingkup. Gunakan PR ke `development`, CI dan review sesuai [workflow wajib](MANDATORY_GIT_COLLABORATION_WORKFLOW.md); jangan menghapus perubahan orang lain, force push, mengubah baseline/divergence atau menyelesaikan konflik aturan bisnis tanpa persetujuan. Jangan bekerja langsung di `main` atau `development`.

Pemeriksaan kelayakan saja, dari checkout rilis bersih setelah gate penuh berhasil pada commit yang sama:

```powershell
npm run release:check -- --id 33
```

`33` hanya contoh: gunakan ID yang valid dan lebih besar daripada snapshot terakhir. Perintah ini tidak membuat snapshot; ia tetap menolak evidence stale, checkout kotor, ID/artefak salah atau gate tidak lengkap. Pembuatan snapshot, PR rilis dan deploy adalah proses terpisah sesuai [checklist rilis §H](RELEASE_CHECKLIST.md), dengan persetujuan pemilik. Jangan menyambungkan local-dev ke produksi.

## Troubleshooting

- Artefak hilang atau stale: hentikan server, jalankan `npm run build`, dan coba lagi. Jangan edit `dist`.
- Local-dev tidak siap: periksa versi Node, instalasi lockfile lokal dan output preflight; jangan melewati guard. Lihat README local-dev.
- Suite gagal: catat ID, exit code, log dan evidence run yang tepat; jangan memperbarui baseline atau menghapus asersi untuk membuatnya lulus.
- Release check menolak: periksa checkout bersih, ID, full gate pada commit yang sama, provenance dan evidence. Jangan memakai `--quick` sebagai pengganti.
- Browser UAT dan verifikasi produksi dilakukan pemilik secara terpisah; jangan gunakan data atau kredensial asli untuk tes otomatis.
