# Lingkungan pengembangan lokal MIS (T7B.2)

Folder ini menjalankan aplikasi MIS **di komputer Anda sendiri**, dengan **data contoh (fiktif)**.
Tidak ada data asli yang disentuh: tidak ada Notion asli, KV produksi, Google, Zoom, email asli, atau notifikasi asli.
Server hanya bisa dibuka dari komputer ini (`127.0.0.1`), tidak dari jaringan lain.

> **Jangan pernah** menghubungkan folder ini ke layanan produksi. Jangan menaruh token, password, kunci API, atau data
> asli siapa pun di folder ini. Lingkungan ini memang dibuat tanpa akses ke akun mana pun.

## 1. Persiapan (sekali saja)

Butuh Node.js (versi 24 sudah diuji). Jalankan semua perintah dari **folder utama repo** (`notion-setup`).

Kalau folder `alat-uji/local-dev/node_modules` belum ada (misalnya setelah clone baru), pasang alatnya **persis sesuai
lockfile**:

```
npm --prefix alat-uji/local-dev ci
```

`npm ci` tidak mengubah `package-lock.json`. Jangan memakai `npm install` atau `npm update` di folder ini tanpa persetujuan.

## 2. Menyalakan server lokal

```
node scripts/build.mjs
npm --prefix alat-uji/local-dev run dev
```

- Perintah pertama membuat `dist/worker.js` dari sumber (`src/legacy/`).
- Perintah kedua memeriksa artefak, menyalakan server, lalu menjalankan **pemeriksaan isolasi jaringan**.
  Aplikasi baru bisa dibuka setelah pemeriksaan itu lulus.
- Bila muncul `REFUSED … Cara memperbaiki: … node scripts/build.mjs`, berarti artefak belum ada atau sudah usang.
  Jalankan `node scripts/build.mjs`, lalu nyalakan lagi.
- Saat siap, terminal menampilkan `5/5 ready — open http://127.0.0.1:8787/__dev/`.

**Mematikan server:** klik jendela terminalnya, lalu tekan **Ctrl+C**.

## 3. Memilih identitas uji

Buka `http://127.0.0.1:8787/__dev/`, lalu klik **Masuk sebagai ini** pada salah satu identitas:

| Identitas | Untuk mencoba |
|---|---|
| Koordinator (admin) | semua menu dan semua proyek |
| Ketua proyek | mengelola tugas dan forum di Proyek Uji |
| Anggota proyek | anggota biasa di Proyek Uji |
| Relawan bukan anggota | terdaftar, tetapi **harus ditolak** di Proyek Uji |
| Tamu belum terdaftar | login **harus ditolak** |

- **Uji sesi kedaluwarsa:** gunakan bagian "Uji sesi kedaluwarsa" di halaman yang sama.
- **Keluar:** klik "Keluar dari identitas sekarang", lalu kembali ke `/__dev/` untuk masuk lagi.
- Tombol "Masuk dengan Google" di aplikasi diarahkan kembali ke halaman `/__dev/`. Di lingkungan lokal tidak ada login Google.

Login lokal memakai **alur login asli aplikasi**. Bedanya hanya satu: jawaban Google adalah tiruan. Pemeriksaan
daftar akses, sesi, dan hak akses tetap dikerjakan oleh aplikasi itu sendiri.

## 4. Mencoba perubahan

1. Ubah sumber di `src/legacy/`.
2. Matikan server (Ctrl+C).
3. Jalankan `node scripts/build.mjs`.
4. Nyalakan lagi: `npm --prefix alat-uji/local-dev run dev`.
5. Muat ulang halaman di browser.

Server menolak artefak yang lebih lama dari sumbernya, jadi Anda tidak bisa tanpa sengaja menguji versi lama.

## 5. Menjalankan pengujian

```
npm --prefix alat-uji/local-dev run smoke
node scripts/verify-all.mjs --track all
```

- `smoke` menguji keamanan lingkungan lokal dan aplikasi lokal. Data Anda di `.state` tidak disentuh, karena setiap tes
  memakai data sementara. Hasil yang diharapkan:
  - Fase 1: 85 PASS, 0 FAIL, 1 NOT VERIFIED;
  - Fase 2: 60 PASS, 0 FAIL, 1 NOT VERIFIED.
- `verify-all` adalah regresi utama proyek. Ikuti `MANDATORY_STEPS` dan `evaluateGateSteps()` di `scripts/source-policy.mjs`: setiap tahap wajib PASS, 0 FAIL, 0 NOT RUN, dan P1 NOT APPLICABLE setelah G5. Lihat `docs/DEVELOPER_GUIDE.md` untuk alias root dan batas penggunaan tes.

## 6. Menghapus data lokal (reset)

Matikan server dulu (Ctrl+C), lalu:

```
npm --prefix alat-uji/local-dev run reset
```

- Perintah ini hanya menghapus `alat-uji/local-dev/.state`, yaitu data contoh, perubahan lokal Anda, dan kunci sesi lokal.
- Saat server dinyalakan lagi, data contoh dibuat ulang.
- Reset menolak berjalan bila server masih menyala, atau bila `.state` berisi sesuatu yang tidak terduga
  (misalnya shortcut/junction).
- Tanpa reset, perubahan Anda (tugas, forum, dan lain-lain) **tetap tersimpan** saat server dinyalakan ulang.

### Membersihkan data browser

Reset tidak menghapus cookie di browser. Untuk benar-benar bersih:
- tutup profil browser khusus pengujian Anda; atau
- hapus data situs `127.0.0.1` lewat pengaturan browser (Cookies and site data).

## 7. Apa yang ditiru (mock) dan apa yang belum diuji

| Layanan | Di lingkungan lokal |
|---|---|
| Notion | Daftar akses berisi 4 orang fiktif. Penulisan ke Notion hanya **dijawab**, tidak disimpan. |
| Login Google | Tiruan. Tidak ada pertukaran OAuth asli. |
| Google Calendar | 2 acara fiktif. Tambah, ubah, dan hapus disimpan di memori mock (hilang saat server mati). |
| Google Drive | 3 berkas fiktif. Membuat berkas disimpan di memori mock. |
| Gmail | Email hanya **dihitung**, tidak pernah dikirim, dan isinya tidak disimpan. |
| Zoom | Deteksi paket akun dan rapat fiktif. Rapat baru hanya ada di memori mock. |
| Web Push | Hanya ke alamat tiruan dalam tes otomatis. Browser tidak bisa berlangganan, karena service worker dimatikan. |
| Repliz, Google Forms, layanan lain | **Diblokir.** |

Belum diuji otomatis:
- pembuatan acara Kalender dan rapat Zoom **lewat aplikasi**;
- DNS/UDP internal workerd (lihat bagian 8);
- tampilan di browser sungguhan. Ini harus dicoba manusia (bagian 9).

## 8. Batas keamanan browser

- Server menambahkan **Content-Security-Policy** yang ditegakkan. Browser hanya boleh memuat skrip, gaya, gambar, dan
  koneksi dari `127.0.0.1` sendiri. Frame, worker, dan form ke situs luar diblokir.
- Pengalihan aplikasi ke situs luar diganti dengan halaman "Tautan ke luar diblokir".
- **CSP tidak bisa menjamin semuanya.** Contohnya:
  - Anda masih bisa mengklik tautan biasa ke situs luar, atau mengetik alamat luar sendiri;
  - ekstensi browser bisa membuat permintaan sendiri.
- Bila ada bagian tampilan yang rusak karena sumber luar diblokir (misalnya ikon dari CDN atau video YouTube), catat
  bagian itu. Jangan menambahkan CDN luar agar tampilannya "jalan".
- Isolasi jaringan pada tingkat workerd (DNS/UDP internal) **belum terverifikasi**. Jadi lingkungan ini **tidak**
  diklaim terisolasi total.

**Gunakan profil browser khusus untuk pengujian**: tanpa ekstensi, tanpa login akun pribadi, dan bila memungkinkan dengan
akses internet yang dibatasi.

## 9. Uji manual di browser (untuk pemilik)

1. Nyalakan server (bagian 2), lalu buka `http://127.0.0.1:8787/__dev/` di profil browser khusus.
2. Masuk sebagai **Koordinator**: dashboard tampil, Proyek Uji dan Proyek Uji Kedua terlihat.
3. Masuk sebagai **Anggota proyek**: buka Proyek Uji, kirim pesan forum, ubah status tugas, isi survei pekanan.
4. Masuk sebagai **Relawan bukan anggota**: Proyek Uji tidak boleh bisa dibuka.
5. Coba **Tamu belum terdaftar**: login harus ditolak.
6. Coba **sesi kedaluwarsa**: aplikasi harus meminta masuk lagi.
7. Klik **Keluar**, lalu masuk lagi.
8. Catat setiap bagian tampilan yang rusak atau kosong, beserta nama menunya.
9. Matikan server dengan Ctrl+C.

## 10. Perbedaan dengan website asli (lapisan lokal)

- Hanya `127.0.0.1` yang dilayani. `localhost` dialihkan ke `127.0.0.1`.
- Halaman `/__dev/` dan login lokal hanya ada di sini, **tidak** ada di artefak aplikasi.
- `/auth/login`, `/auth/google-connect`, dan `/auth/callback` dari browser dialihkan ke `/__dev/`.
- CSP lokal **ditambahkan**. Header aplikasi sendiri tetap berlaku.
- Semua respons diberi `Cache-Control: no-store`, supaya tidak ada versi lama di cache setelah build ulang.
- `/sw.js` dijawab 404, sehingga tidak ada service worker dan tidak ada langganan push.
- Tugas terjadwal (cron) tidak pernah dijalankan.
- Tanggal kompatibilitas runtime lokal `2026-12-01`, tanpa flag. Nilai produksinya belum diketahui.
- Tidak ada PIN admin lokal, jadi halaman `/admin` (PIN) kemungkinan tidak bisa dipakai. Ini belum diuji.
