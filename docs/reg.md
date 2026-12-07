MCFITUR-36-P0A — Integrasi Regresi dan Verifikasi Final

Status: Ready for Testing. Stage A11 sudah menjadi stage wajib, dan verifikasi penuh kini menghasilkan 15 PASS, 0 FAIL, 0 NOT RUN, 1 NOT APPLICABLE (P1). Artifact aplikasi tetap byte-identik dengan implementasi P0A yang Anda setujui. Belum ada stage, commit, push, rilis, deploy, atau perubahan Cloudflare/Notion.

1. File yang berubah

Diubah (14 file):

- Aplikasi (tidak berubah sejak implementasi yang disetujui): src/legacy/03-notion-database-ids.js, 22-legacy-ms.js, 26-legacy-Ss.js.
- Kebijakan dan verifikasi: scripts/source-policy.mjs, scripts/verify-all.mjs, scripts/release.mjs (komentar saja), scripts/tests/transition.test.mjs.
- Local-dev: alat-uji/local-dev/dev.mjs, alat-uji/local-dev/smoke.mjs.
- Dokumentasi: docs/PROGRESS.md (hanya ditambah di akhir), docs/IMPLEMENTATION_PLAN.md, docs/RELEASE_CHECKLIST.md, docs/ENGINEERING-GATE-SOURCE-OF-TRUTH.md, docs/MANDATORY_GIT_COLLABORATION_WORKFLOW.md.

Baru (untracked): alat-uji/mcfitur36p0a/test-alert-recipients.mjs, alat-uji/mcfitur36p0a/evidence.mjs, alat-uji/mcfitur36p0a/.gitignore, docs/MCFITUR-36-P0A-RUNTIME-CONFIG.md.

Untracked yang bukan milik task ini: docs/prompts/MCFITUR-36-VISIBILITY-AWARE-POLLING.md.

2. Ringkasan integrasi A11

- A11 masuk MANDATORY_STEPS. Jumlah stage tidak di-hardcode, jadi release.mjs otomatis ikut mewajibkan A11.
- Step A11 di verify-all memakai pola evidence A10:
  - freshJson menolak hasil yang basi atau dari run lain;
  - validator di alat-uji/mcfitur36p0a/evidence.mjs memeriksa run ID, sha256 artifact, kelengkapan skenario dan cek, serta hasil mutasi.
- A11 tidak boleh NOT APPLICABLE. P1 tetap satu-satunya stage yang boleh NOT APPLICABLE.
- Tambahan kecil di verify-all:
  - folder alat-uji/mcfitur36p0a masuk fingerprint input harness;
  - variabel MC36_MUTANT dibersihkan dari environment, supaya nilai sisa di shell tidak mengganggu A11;
  - ekspektasi jumlah transition test naik dari 49 ke 50.

3. Hasil tes fokus (A11)
