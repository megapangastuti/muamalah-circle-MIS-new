# MCFITUR-57 — Akun Notion terisi otomatis untuk guest

Status: **Ready for Testing** di branch `feature/mcfitur-57-auto-akun-notion` (dari `origin/development` `e3c5166`). Belum di-commit, belum di-push, belum di-deploy.

## Masalah

Volunteer melihat pesan di Lembar Kerja / Task Board:

> Akun Anda belum cocok dengan akun Notion, jadi tugas Task Board yang di-assign belum terbaca.

Tugas Task Board dicocokkan lewat ID pengguna Notion (`notionId`), yang diambil oleh `Fa()` (`src/legacy/28-legacy-zs.js`):

1. kolom **Akun Notion** di database Akses Website; bila kosong
2. `userIdByEmail()` → `GET /users`.

**Akar masalah (terkonfirmasi):** `GET /users` di Notion API hanya mengembalikan **anggota workspace**, tanpa guest. Semua volunteer dan sebagian besar pengurus adalah guest, sehingga langkah 2 selalu gagal. Akibatnya Koordinator harus mengisi Akun Notion secara manual untuk setiap orang.

## Perubahan

| File | Perubahan |
|---|---|
| `src/legacy/28-legacy-zs.js` | `Fa()`: bila `/users` tidak menemukan ID dan akun bukan Koordinator, cari email di assignee Task Board (`mc57GuestIdByEmail`). Bila ID ditemukan (lewat `/users` atau Task Board) dan kolom Akun Notion kosong, isi otomatis (`mc57LinkAccount`) lalu hapus cache `access-list`. |
| `src/legacy/23-legacy-ls.js` | `Ba()` (cache `vol-notion`, 120 detik), yang sudah meng-query Task Board, juga menyimpan peta email→ID assignee ke cache memori `mc57-guest-ids`. Peta ini **hanya di server** dan tidak ikut dikirim ke browser. |
| `alat-uji/mcfitur57/test-auto-akun-notion.mjs` | Uji unit offline untuk logika baru (mock client, tanpa jaringan). |

Keputusan:

- **Tanpa query Notion tambahan:** pencarian guest memakai ulang query Task Board milik `Ba()`. Di jalur yang sudah memanggil `Ba()` tidak ada biaya tambahan (dashVol tetap 10 panggilan Notion).
- **Koordinator dilewati:** Koordinator adalah anggota workspace (ditemukan oleh `/users`). Melewatinya menjaga dashKoor tetap 19 panggilan Notion.
- **Tulis hanya bila kosong:** baris yang sudah punya Akun Notion tidak pernah ditimpa. Kegagalan tulis dicatat dengan `console.warn` dan tidak menggagalkan permintaan.
- Tidak ada perubahan skema Notion, ID database, atau format KV.

## Batasan

- Guest hanya bisa ditemukan otomatis bila **sudah pernah di-assign** minimal satu tugas di Task Board, karena ID guest tidak bisa dicari dari email lewat API publik Notion. Guest yang belum pernah di-assign tetap perlu diisi manual (menu Pengguna / database Akses Website).
- Email assignee hanya terbaca bila integrasi Notion punya kapabilitas *Read user information including email addresses*.
- Peta assignee berumur paling lama 120 detik. Bila cache `vol-notion` masih ada tetapi `mc57-guest-ids` sudah terhapus, pencarian dilewati sampai cache berikutnya dibuat.
- Guest dengan level Koordinator tidak ikut terhubung otomatis.

## Tes (macOS, Node v24.14.0, mock saja)

- `node alat-uji/mcfitur57/test-auto-akun-notion.mjs`: 7/7 PASS. Kasus yang diuji:
  - guest ditemukan dari Task Board lalu ditulis sekali;
  - akun yang sudah terhubung tidak diproses ulang;
  - anggota ditemukan lewat `/users` tanpa memuat Task Board;
  - Koordinator dilewati;
  - guest yang tidak ditemukan tidak memicu penulisan;
  - kegagalan tulis tetap mengembalikan ID.
- `node scripts/verify-all.mjs --track all`: **8 PASS / 7 FAIL (H1–H4, A4, A8, A9) / 1 NOT APPLICABLE**.
  - Hasil ini identik dengan baseline `development` tanpa perubahan, yaitu pola gzip OS di mesin ini (lihat entri PROGRESS sebelumnya).
  - A5 34/34 scenarios. A6 resource regression PASS: dashVol notion=10, dashKoor notion=19, tidak berubah.
- CI Linux belum dijalankan. Uji browser oleh pemilik belum dilakukan.

## Rollback

Kembalikan dua fragmen di atas (revert commit), atau pakai versi Worker sebelumnya lewat Cloudflare Deployments. Akun Notion yang sudah terisi otomatis tetap valid dan tidak perlu dihapus.
