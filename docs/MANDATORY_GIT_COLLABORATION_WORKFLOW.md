# Mandatory Git Collaboration Workflow

Developer yang bekerja mandiri dapat menjalankan langkah Git di bawah secara langsung dengan mengikuti aturan dan persetujuan yang sama; penggunaan AI tidak diwajibkan. Perintah pengembangan dan tes terbaru tersedia di `docs/DEVELOPER_GUIDE.md`. Contoh prompt Claude tetap berlaku bagi kontributor yang memilihnya.

## Panduan singkat (Bahasa Indonesia) — untuk kontributor yang memakai Claude CLI

Panduan ini untuk kontributor yang tidak terbiasa dengan Git. Anda cukup mengetik kalimat dalam kotak ke Claude CLI.
Claude **selalu meminta izin** sebelum mengubah apa pun di Git. Baca dulu ringkasannya, lalu setujui atau tolak.
Aturan rinci tetap ada di bagian 1–12 di bawah, dan aturan resmi ada di `CLAUDE.md` ("Git Collaboration Rules").

**Aturan emas:**
- satu tugas, satu branch;
- jangan pernah bekerja langsung di `main` atau `development`;
- jangan pernah menghapus pekerjaan yang belum disimpan.

**1. Cek kondisi folder kerja**
```
Cek branch dan status Git sekarang. Jangan ubah apa pun.
```
Bila ada perubahan yang belum di-commit, **berhenti**. Tanyakan ke rekan apakah itu pekerjaan miliknya.

**2. Ambil `development` terbaru**
```
Sinkronkan branch development dengan origin/development. Minta izin saya untuk setiap perintah Git.
```

**3. Buat branch tugas**
```
Buat branch baru dari development: feature/<nama-tugas-singkat>.
```
Awalan nama branch: `feature/`, `fix/`, `docs/`, `chore/`, `refactor/`, atau `perf/`.
Kabari rekan file atau menu mana yang akan Anda ubah (lihat "Mencegah bentrok" di bawah).

**4. Rencanakan, lalu kerjakan**
```
Ini permintaan saya: <jelaskan, sertakan kode [MC-xxx] bila ada>. Buat rencana dulu, jangan ubah file sebelum saya setujui.
```
- Perubahan **aplikasi** hanya di `src/legacy/`.
- Dokumentasi dan alat yang disetujui diubah di file masing-masing.
- Artefak lama (`worker-v2-*`, `dist/`) **tidak pernah** diedit.

**5. Coba aplikasi di komputer sendiri**
```
Jalankan node scripts/build.mjs, lalu npm --prefix alat-uji/local-dev run dev.
```
Buka `http://127.0.0.1:8787/__dev/` dan pilih identitas uji. Semua datanya fiktif. Matikan server dengan **Ctrl+C**.
Panduan lengkap: `alat-uji/local-dev/README.md`.

**6. Jalankan tes**
```
Jalankan npm --prefix alat-uji/local-dev run smoke, lalu node scripts/verify-all.mjs --track all. Laporkan hasil apa adanya.
```
Hasil wajib `verify-all`: semua tahap dalam `MANDATORY_STEPS` PASS, 0 FAIL, 0 NOT RUN, dan P1 NOT APPLICABLE sesudah G5, mengikuti `evaluateGateSteps()` di `scripts/source-policy.mjs`. Tes yang tidak dijalankan jangan ditulis PASS.

**7. Periksa file yang berubah**
```
Tunjukkan daftar file yang berubah dan ringkasan perubahannya.
```
Pastikan tidak ada file di luar tugas Anda.

**8. Commit dan push (dengan izin)**
```
Siapkan commit untuk file tugas ini saja, tunjukkan pesannya, lalu tunggu persetujuan saya. Setelah itu push branch ini.
```

**9. Buat Pull Request ke `development`**
```
Buat Pull Request dari branch ini ke development memakai template PR. Isi hasil tes apa adanya.
```
Base harus `development`, bukan `main`.

**10. Bila CI gagal**
```
CI di PR saya gagal. Baca hasilnya, jelaskan penyebabnya, dan usulkan perbaikan di branch yang sama.
```
- Jangan menutup PR.
- Jangan melemahkan atau menghapus tes.
- Jangan force push.

**11. Mereview PR milik rekan**
```
Bantu saya mereview PR #<nomor>: ringkas perubahannya, cek hasil CI, dan sebutkan risikonya. Jangan approve atau merge.
```
Sebelum merge, pastikan semua check wajib lulus pada commit terakhir, branch mutakhir terhadap base, dan percakapan review selesai. Gunakan **merge commit** dan ikuti kebijakan risiko di bawah.

### Review berdasarkan risiko

- **Risiko rendah** — dokumentasi biasa, perubahan UI lokal tanpa dampak keamanan atau data, tambahan tes yang memperkuat cakupan, atau ekstraksi fungsi murni dan helper terisolasi dengan bukti karakterisasi serta regresi. Manusia berwenang mengonfirmasi klasifikasi pada PR. Setelah semua syarat merge terpenuhi, tidak perlu approval independen untuk PR ke `development`.
- **Risiko tinggi** — autentikasi, otorisasi, kebijakan keamanan, data bisnis persisten, perilaku database dan KV, logika bisnis bersama, infrastruktur runtime, konfigurasi deployment, dan kebijakan gate regresi. Perlu review teknis dari manusia yang kompeten selain penulis pada SHA terakhir. Tahan merge bila reviewer yang kompeten belum tersedia. AI dapat membantu analisis. PR campuran memakai tingkat risiko tertinggi.
- **Auto-merge** — **dimatikan untuk seluruh repo** sejak 20 Des 2026 (`allow_auto_merge: false`). Semua merge dilakukan manual dan sengaja oleh manusia berwenang, setelah check wajib lulus pada commit terakhir.
- **Promosi ke `main`** — ajukan PR dari `development` dan merge manual dengan persetujuan eksplisit. Wajib lulus `verify-all (generated artifact)`, `experimental (linux)`, `experimental (windows)`, dan `compare platform evidence`. GitHub mewajibkan 1 approval dari akun yang berwenang selain penulis, termasuk approval atas push terakhir. Approval lama gugur saat ada push baru. Persyaratan review teknis untuk risiko tinggi tetap berlaku. Deploy produksi memerlukan izin terpisah melalui `docs/RELEASE_CHECKLIST.md` §H.
- **Tata kelola transisi (sejak 20 Des 2026)**
  - *Ditegakkan GitHub:* auto-merge mati; `main` wajib 1 approval dan approval push terakhir; kedua ruleset tetap mewajibkan 4 check (strict), percakapan selesai, merge commit, tanpa force push, tanpa hapus branch, tanpa bypass.
  - *Hanya prosedural:* `development` sementara 0 approval wajib karena reviewer independen yang kompeten belum selalu tersedia. Ini **tidak** menghapus kebijakan risiko di atas: perubahan risiko tinggi tetap perlu review teknis manusia yang kompeten, dan merge ditahan bila reviewer belum ada.
  - Approval pemilik fitur tidak otomatis berarti approval teknis. Cross-review AI bukan approval manusia independen.
  - Hanya penulis PR (atau identitas implementasi yang diizinkan eksplisit) yang push ke branch PR. Reviewer cukup berkomentar; push dari reviewer membuat approval push terakhir di `main` tidak bisa dipenuhi olehnya.
  - AI tidak boleh approve, merge, promosi, atau deploy, dan tidak mengaktifkan auto-merge. Deploy produksi perlu izin eksplisit owner.
  - Ditunda: approval wajib di `development`, CODEOWNERS, dan kredensial AI terpisah. Backup konfigurasi dan payload rollback: `E:/project/_backups/rulesets/2026-12-20-governance-transitional/` (di luar repo).
- **Transisi kebijakan sebelumnya** — PR yang memperkenalkan kebijakan risiko ini adalah perubahan risiko tinggi. Persetujuan kontributor lain yang berwenang dan izin merge eksplisit tetap diperlukan sesuai kebijakan sebelumnya. Terapkan kebijakan baru setelah PR tersebut di-merge.

**12. Setelah PR di-merge**
```
PR saya sudah di-merge. Sinkronkan development lokal dengan origin/development (minta izin), lalu cek statusnya.
```
Untuk tugas berikutnya, mulai lagi dari langkah 1.

**Mencegah bentrok (file bersama)**
- `docs/PROGRESS.md`: hanya **tambahkan** bagian baru bertanggal. Jangan menulis ulang entri lama.
- Registri divergensi (`alat-uji/mcfitur34/historical-only.json`), baseline sumber daya, dan registri known issue: hanya dengan persetujuan eksplisit developer.
- `src/legacy/manifest.json` dan fragmen besar `src/legacy/NN-*.js`: hanya **satu** tugas terbuka yang boleh mengubah fragmen yang sama atau urutan manifest. Umumkan dulu sebelum mulai.
- Bila terjadi konflik pada logika bisnis, urutan manifest, baseline historis, atau persetujuan divergensi: **berhenti dan tanyakan developer.** Jangan diselesaikan otomatis.
- Bila `development` sudah berubah, gabungkan `development` ke branch Anda (merge, dengan izin). Jangan rebase.

**Tidak pernah dilakukan:**
- push langsung ke `main` atau `development`;
- force push atau bypass admin;
- menghapus branch utama;
- deploy otomatis (deploy hanya lewat `docs/RELEASE_CHECKLIST.md` §H dengan izin pemilik);
- melewati blokir privasi.

Bila plugin privasi menolak sebuah perintah, jangan dicoba lewat cara lain. Laporkan, lalu jalankan sendiri hanya bila kebijakan privasi mengizinkan.

---

Act as a senior software engineer working in a collaborative GitHub repository with multiple developers.

This repository is actively maintained by multiple contributors. Other developers may introduce features, bug fixes, architectural refactoring, and performance improvements independently.

You must strictly follow the Git workflow below to prevent conflicting changes, accidental overwrites, and outdated implementations.

## 1. Mandatory Pre-Development Checks

Before implementing any new feature, bug fix, refactoring, optimization, or configuration change:

- Check the current Git branch.
- Check the working tree status.
- Identify any uncommitted or untracked changes.
- Verify the configured remote repository.
- Fetch the latest changes from the remote repository.

Run:

```bash
git branch --show-current
git status
git remote -v
git fetch origin --prune
```

If there are uncommitted changes, stop and report them to me before switching branches.

Never automatically discard, overwrite, stash, or reset existing changes without my explicit approval.

## 2. Always Synchronize the Development Branch

The `development` branch is the primary integration branch and the source of truth for all new development tasks.

Before starting a new task, switch to the `development` branch and synchronize it with the latest remote version.

```bash
git switch development
git pull --ff-only origin development
git status
git log -5 --oneline
```

Verify that:

- The working tree is clean.
- The local development branch matches `origin/development`.
- There are no unexpected local commits.
- There are no unresolved merge conflicts.

If synchronization fails, stop and explain the issue.

Do not force synchronization or automatically resolve divergent branches.

## 3. Review the Latest Codebase

After synchronizing the development branch:

- Read the latest `CLAUDE.md`.
- Review the README and relevant project documentation.
- Review recent commits and changes related to the requested task.
- Inspect the current architecture and implementation.
- Identify existing features, utilities, services, and reusable components.
- Check whether another developer has already implemented part of the requested functionality.

Do not rely solely on previous conversation context or outdated assumptions about the codebase.

Always use the latest repository state as the source of truth.

Do not reintroduce previously removed code, deprecated implementations, or outdated architectural patterns.

## 4. Create a New Branch for Every Independent Task

Never implement changes directly on `development`, `main`, or `master`.

Every independent development task must have its own branch created from the latest synchronized `development` branch.

Use the following naming conventions:

- `feature/<short-description>`
- `fix/<short-description>`
- `refactor/<short-description>`
- `perf/<short-description>`
- `docs/<short-description>`
- `test/<short-description>`
- `chore/<short-description>`

If a task or ticket ID is available, include it in the branch name.

Examples:

```bash
git switch -c feature/mcfitur-33-dashboard
git switch -c fix/mcfitur-34-login-validation
git switch -c refactor/mcfitur-35-worker-services
git switch -c perf/mcfitur-36-notion-cache
```

Verify the active branch before modifying any files:

```bash
git branch --show-current
git status
```

If the branch already exists, stop and ask whether to continue using the existing branch or create a new one.

For follow-up changes within the same approved task, continue using the existing task branch.

Do not create a new branch for every individual file modification.

## 5. Present an Implementation Plan

Before making changes, provide a concise report containing:

- Current branch.
- Latest development commit hash.
- Proposed new branch name.
- Relevant recent changes from other contributors.
- Current implementation findings.
- Proposed implementation approach.
- Files expected to be modified.
- Potential risks and conflicts.
- Testing and validation plan.

Wait for my approval before implementing the proposed changes.

## 6. Implementation Rules

During implementation:

- Keep changes limited to the approved task.
- Follow the latest project architecture and coding conventions.
- Preserve existing functionality and integrations.
- Reuse existing utilities and services whenever appropriate.
- Do not modify unrelated files.
- Do not overwrite another contributor's implementation.
- Do not perform unrelated refactoring.
- Do not introduce unnecessary dependencies.
- Do not modify production configuration without approval.
- Do not expose credentials, tokens, API keys, or environment variables.

If additional changes outside the approved scope are required, explain the reason and request approval first.

## 7. Testing and Validation

After implementation:

- Review all modified files.
- Inspect the Git diff.
- Check for unintended changes.
- Run relevant linting, type checking, tests, and build commands.
- Perform relevant smoke testing.
- Verify that existing functionality remains unaffected.
- Check for security and performance regressions.

Run:

```bash
git status
git diff --stat
git diff
git diff --check
```

Do not claim that testing has passed unless the tests were actually executed successfully.

Report any tests that could not be executed.

## 8. Check for New Development Changes

Before finalizing the task, fetch the remote repository again:

```bash
git fetch origin --prune
git log --oneline HEAD..origin/development
git diff --stat HEAD...origin/development
```

Check whether another contributor has updated the development branch while the current task was being implemented.

If new commits exist:

- Identify potentially conflicting changes.
- Review overlapping files and functionality.
- Explain whether synchronization is required.
- Propose a safe merge from `development` into the task branch.
- Request approval before performing synchronization.

Never automatically overwrite another developer's changes.

After synchronization, repeat all relevant tests and validation.

## 9. Commit Rules

Before creating a commit:

- Present the final implementation summary.
- Show the list of modified files.
- Report testing results.
- Propose a commit message.
- Wait for my explicit approval.

Use Conventional Commits:

```text
feat: add dashboard notification panel
fix: resolve login validation issue
refactor: extract worker services
perf: reduce redundant Notion API requests
docs: update project documentation
test: add authentication tests
chore: update development configuration
```

Keep commits focused, meaningful, and limited to the approved task.

Do not stage unrelated files.

Do not automatically commit changes without approval.

## 10. Push and Pull Request Rules

Only push the task branch after receiving explicit approval.

```bash
git push -u origin <task-branch>
```

Never push directly to:

- `development`
- `main`
- `master`

All changes must be integrated through a GitHub Pull Request.

Feature and maintenance pull requests target `development` from the task branch. Promotions target `main` from `development` and follow the manual promotion policy above.

Prepare a Pull Request description containing:

- Task objective.
- Summary of changes.
- Modified files or modules.
- Testing results.
- Potential risks.
- Breaking changes, if any.
- Deployment considerations, if any.

Get explicit authorization to create a pull request and to merge it manually. Auto-merge is disabled repository-wide; an authorized human merges deliberately after the required checks pass. Follow the risk-based review policy and the transitional governance above.

## 11. Strictly Prohibited Operations

Unless explicitly authorized, never perform:

- Direct commits to development, main, or master.
- Direct pushes to development, main, or master.
- Force pushes.
- `git reset --hard`.
- `git clean -fd`.
- Destructive Git operations.
- Automatic conflict resolution.
- Unauthorized branch deletion.
- Unauthorized merge or rebase.
- Unauthorized production deployment.
- Rewriting shared Git history.
- Discarding another contributor's changes.

If any Git operation fails, stop, investigate, and report the issue before proceeding.

## 12. Final Development Report

At the end of every task, provide:

1. Task summary.
2. Base development commit hash.
3. Current task branch.
4. Implementation summary.
5. Modified files.
6. Testing and validation results.
7. Potential risks or unresolved issues.
8. Latest development synchronization status.
9. Commit status.
10. Push status.
11. Pull Request status.
12. Recommended next action.

## Core Principle

Always follow this sequence:

Inspect → Fetch → Synchronize Development → Review Latest Code → Create Task Branch → Plan → Request Approval → Implement → Test → Review → Check Remote Changes → Commit Approval → Push Approval → Pull Request → Code Review → Merge.

Never skip the synchronization step, even if the previous development session was completed recently.

Treat this workflow as mandatory for every new independent development task.
