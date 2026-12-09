# Serah terima produksi

## Status dan identitas

**Dilaporkan pemilik:** rilis stabil berhasil di-deploy. Browser UAT akan dilakukan pemilik secara terpisah. Laporan ini tidak diperiksa langsung ke Cloudflare pada penyusunan dokumen.

**Fakta lokal yang diperiksa:** `worker-v2-MCFITUR-32.js` ditemukan di worktree rilis lokal `tmp/release-525a4eb/`; ukurannya 1.373.610 byte dan SHA-256 `2b72af786e9478d81f9da6d51f976bbda7c5ed06a15674908cbd11f0bf3ee28e`. File tersebut ditemukan sebagai untracked pada pemeriksaan sebelumnya; jangan menganggapnya sudah tercatat di Git atau terarsip aman hanya karena ada di `tmp/`.

**Belum diverifikasi:** ID versi Cloudflare yang aktif, ID rollback sebelumnya, dan kecocokan byte versi aktif dengan file lokal. Pemilik mengisi catatan rilis tanpa menyertakan secrets:

| Catatan pemilik | Nilai |
|---|---|
| Tanggal dan waktu deploy | Belum dicatat di sini |
| Cloudflare active version ID | Menunggu konfirmasi pemilik |
| Previous rollback version ID | Menunggu konfirmasi pemilik |
| Artefak/hash yang benar-benar digunakan | Menunggu konfirmasi pemilik |
| Hasil smoke dan browser UAT | Menunggu catatan pemilik |

`dist/worker.js`, snapshot immutable, dan versi yang benar-benar ter-deploy adalah tiga identitas berbeda. Status deploy tidak membuktikan identitas byte. Simpan snapshot dan catatan rilis melalui alur yang disetujui; jangan mengedit snapshot.

## Arsitektur dan konfigurasi

Cloudflare Workers menjalankan aplikasi; Notion adalah sumber utama data bisnis yang dikelola Notion, sedangkan Cloudflare KV menyimpan sesi, konfigurasi, cache dan data legacy termasuk proyek. Integrasi Google OAuth, Drive, Calendar, Gmail dan Zoom dipertahankan. Sumber pengembangan otoritatif adalah `src/legacy/`; build produksi menggabungkan fragmen menjadi satu Worker.

Pemilik memeriksa **nama saja**, tanpa membagikan nilai: binding KV `MC_KV`; konfigurasi `NOTION_TOKEN`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`, `PUBLIC_URL`; serta `MC_ALERT_EMAILS` untuk penerima feedback dan health alert pada versi yang memakainya. Fitur terkait dapat memakai `DRIVE_ROOT_FOLDER_ID`, `GOOGLE_CALENDAR_ID`, `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET`, `ZOOM_USER`, `ADMIN_PIN`, `SUPER_ADMINS`, `ADMIN_EMAILS`, `OPERATOR_EMAILS`, `EMAIL_KOORDINATOR`, dan `HIRA_ON`. Periksa juga cron, domain, routes dan compatibility date yang benar-benar terpasang. Daftar ini bukan instruksi untuk mengubah setting. Rincian prasyarat `MC_ALERT_EMAILS` dan persetujuan deploy ada di [checklist §H4](RELEASE_CHECKLIST.md).

## Monitoring dan UAT

Pemilik mencatat waktu, versi, hasil dan anomali tanpa data pribadi atau secret:

- Pantau Worker errors/5xx, operasi KV dan kuota di dashboard Cloudflare; bandingkan dengan pola yang diketahui.
- Periksa login, dashboard, akses proyek, forum, tugas, notifikasi, jadwal dan integrasi yang relevan sesuai alur yang disetujui; cek pesan gagal atau partial.
- Browser UAT terpisah: periksa navigasi, tampilan desktop/ponsel, login/logout dan kedaluwarsa sesi, izin proyek, forum/tugas, tab tersembunyi dan polling, serta halaman admin. Catat hasil dan perangkat; jangan menganggap simulasi otomatis sebagai UAT.
- Pemantauan dan tindakan pada data nyata dilakukan pemilik sesuai [runbook onboarding](ONBOARDING_RUNBOOK.md) dan [checklist rilis](RELEASE_CHECKLIST.md).

## Insiden dan rollback

Catat gejala, waktu, versi, dampak dan indikasi perubahan tanpa membagikan data sensitif. Untuk kegagalan kritis atau regresi otorisasi, ikuti keputusan dan eskalasi di [checklist rilis](RELEASE_CHECKLIST.md). Rollback dilakukan pemilik melalui Cloudflare Deployments ke ID yang dicatat sebelum deploy atau menggunakan snapshot `rollbackTo` pada catatan rilis. Rollback kode tidak memulihkan perubahan KV/Notion atau membatalkan email dan operasi integrasi. Jangan menghapus snapshot atau mengubah binding/secret/cron tanpa persetujuan.

## Risiko dan pekerjaan lanjutan

Konkurensi read-modify-write KV dapat menyebabkan lost update; partial notification dan kegagalan/duplikasi digest memiliki batasan yang tercatat. CH-01 telah diverifikasi dalam simulasi, tetapi pemeriksaan browser masih pending. Lihat `docs/MCFITUR-38-CONCURRENCY-ANALYSIS.md`, `alat-uji/mcfitur34/known-issues.json` dan `docs/PROGRESS.md`; reproduksi known issue bukan bukti kebenaran bisnis.

MCFITUR-41 dan 42A diterima menurut pemilik. MCFITUR-42B incomplete/blocked, 42C dan 42D ditunda, dan adopsi bundler produksi NO-GO. Checkpoint disimpan pada branch `test/mcfitur-42b-esbuild-regression`, commit `cfe4eceed38c2844381dbbe33b66742ec1c05bba`; lihat `scripts/experiments/esbuild/CHECKPOINT-HANDOVER.md` pada branch tersebut. Jangan menganggap file checkpoint ada di branch rilis atau development. Modularisasi berikutnya perlu dilakukan bertahap, sesuai persetujuan, dengan mempertahankan arsitektur dan alur rilis.
