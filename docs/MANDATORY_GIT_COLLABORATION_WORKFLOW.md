# Mandatory Git Collaboration Workflow

Developer yang bekerja mandiri dapat menjalankan langkah Git di bawah secara langsung dengan mengikuti aturan dan persetujuan yang sama; penggunaan AI tidak diwajibkan. Perintah pengembangan dan tes terbaru tersedia di `docs/DEVELOPER_GUIDE.md`. Contoh prompt Claude tetap berlaku bagi kontributor yang memilihnya.

## Panduan singkat (Bahasa Indonesia) — untuk kontributor yang memakai Claude CLI

Panduan ini untuk kontributor yang tidak terbiasa dengan Git. Anda cukup mengetik kalimat dalam kotak ke Claude CLI.
Pada sesi kontributor, Claude meminta izin sebelum mengubah Git. Pada sesi maintainer berlaku izin tetap (lihat "Review berdasarkan risiko").
Aturan resmi ada di `CLAUDE.md` ("Git Collaboration Rules"). Claude adalah satu-satunya AI yang dipakai; tidak perlu cross-review dengan AI lain.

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
Sinkronkan branch development dengan origin/development.
```

**3. Buat branch tugas**
```
Buat branch baru dari development: feature/<nama-tugas-singkat>.
```
Awalan nama branch: `feature/`, `fix/`, `docs/`, `chore/`, `refactor/`, atau `perf/`.
Kabari rekan file atau menu mana yang akan Anda ubah (lihat "Mencegah bentrok" di bawah).

**4. Rencanakan, lalu kerjakan**
```
Ini permintaan saya: <jelaskan, sertakan kode [MC-xxx] bila ada>. Tulis rencana singkat, lalu kerjakan sesuai lingkup ini.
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

**6. Jalankan tes yang terkait**
```
Jalankan tes yang terkait dengan file yang berubah. Laporkan hasil apa adanya.
```
Regresi penuh (`verify-all`) dijalankan GitHub Actions di PR, jadi tidak perlu diulang di komputer sendiri. Tes yang sudah lulus tidak diulang bila filenya tidak berubah. Tes yang tidak dijalankan jangan ditulis PASS.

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

| Tingkat | Contoh | Merge ke `development` |
|---|---|---|
| **Rendah** | dokumentasi, tampilan kosmetik, perubahan non-fungsional | setelah check wajib dan self-review lulus |
| **Sedang** | fitur biasa dan refactoring terbatas tanpa dampak keamanan, integritas data, atau build | setelah check wajib dan self-review lulus |
| **Tinggi** | login, hak akses, data pribadi, migrasi atau perilaku database/KV, operasi destruktif, alat build, integritas artefak, kebijakan keamanan, konfigurasi deploy | perlu review teknis manusia kompeten selain penulis pada commit terakhir **dan** izin merge maintainer |

PR campuran memakai tingkat tertinggi. Bila ragu, pilih tingkat yang lebih tinggi. Pengecualian review risiko tinggi hanya berlaku bila maintainer menuliskannya untuk kandidat tertentu. Self-review Claude bukan review manusia independen, dan persetujuan pemilik fitur tidak otomatis berarti persetujuan teknis.

**Persetujuan manual selalu diperlukan untuk:** merge risiko tinggi; pin artefak, digest, titik panggilan, divergensi, dan perubahan baseline; kebijakan keamanan, gate CI, atau ruleset; promosi ke `main` dan deploy produksi; operasi destruktif; perubahan di luar lingkup tugas. Keputusan yang berkaitan digabung dalam satu permintaan.

**Izin tetap (maintainer, 1 Januari 2027):** pada sesi yang dijalankan maintainer, Claude boleh melakukan fetch, pull, membuat branch dan worktree, mengubah file sesuai tugas, menjalankan tes terarah, commit, push ke branch tugasnya sendiri, membuat PR, memperbaiki CI, memperbarui dokumentasi progress, serta merge PR risiko rendah dan sedang ke `development` setelah semua check wajib dan self-review lulus. Sesi kontributor lain tetap meminta izin untuk langkah Git, dan merge dilakukan maintainer, sampai izin ini diperluas.

**Promosi ke `main`:** PR dari `development`, merge manual, 1 approval dari akun lain termasuk atas push terakhir (ditegakkan GitHub). Deploy produksi memerlukan izin terpisah lewat `docs/RELEASE_CHECKLIST.md` §H.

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

Aturan teknis lengkap (alur kerja, tingkat risiko, tes, dan larangan) hanya ditulis di `CLAUDE.md`, bagian "Git Collaboration Rules" dan §34, supaya tidak ada dua versi aturan.
