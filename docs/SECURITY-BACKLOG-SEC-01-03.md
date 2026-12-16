# Security backlog SEC-01 s.d. SEC-03 — data pribadi di respons proyek

**Dicatat:** 16-12-2026, ditemukan saat pemeriksaan privasi P1 REC-02B (hanya membaca kode dan skema; tidak ada data
peserta asli yang diambil, ditampilkan, atau dicatat).
**Prioritas:** TINGGI — perlu ditinjau dan diputuskan owner **sebelum deployment produksi berikutnya**.
**Status:** TERBUKA. Tidak diperbaiki di REC-02B. Perbaikannya adalah perubahan kebijakan akses dan respons API, jadi
perlu persetujuan owner tersendiri (CLAUDE.md §15, §33).

Temuan ini **sudah ada sebelum REC-02B** (MCFITUR-51/52). REC-02B tidak menambah jalur baru: keputusan K2 justru
menghapus penyalinan whitelist antar-proyek.

## Endpoint terdampak

| Endpoint | Pemeriksaan akses saat ini | Data pribadi di respons |
| --- | --- | --- |
| `GET /api/projects/:id` | router `rs()`: setiap anggota proyek (peran apa pun) atau Koordinator | seluruh record proyek (`...c`), termasuk `acara.wl.list` mentah |
| `GET /api/projects/:id/acara` | sama (`rs()`); tidak ada cek kapabilitas tambahan | `cfg` = `c.acara` (termasuk `wl.list`) dan `regs` = seluruh pendaftar |

## SEC-01 — Whitelist mentah terlihat oleh anggota proyek biasa

- **Data:** `acara.wl = { on, list }`. `list` berisi maks. 2.000 email (huruf kecil) dan nomor WhatsApp (dinormalisasi
  `08…`) orang yang diundang, yang belum tentu anggota proyek atau relawan.
- **Dampak:** setiap anggota proyek, termasuk peran "Anggota" tanpa hak Kelola peserta, bisa membaca seluruh daftar.
- **Arah perbaikan (usulan):** kirim `wl.list` hanya kepada pengguna dengan Kelola peserta (atau pemimpin/Koordinator);
  untuk yang lain cukup `{ on, count }`. UI pengelolaan whitelist hanya ditampilkan ke pengelola.

## SEC-02 — Data pendaftar terlihat lewat respons proyek

- **Data:** setiap entri `regs` (`pjreg:<id>`) memuat `name`, `email`, `wa`, `gender`, `city`, status, presensi, dan
  `code` tiket. `code` dipakai sebagai kunci tiket/presensi, sehingga berfungsi seperti kredensial.
- **Dampak:** setiap anggota proyek bisa membaca semua data kontak pendaftar dan kode tiket mereka.
- **Arah perbaikan (usulan):** daftar lengkap hanya untuk pengguna dengan Kelola peserta (atau kapabilitas presensi yang
  disepakati); anggota lain mendapat statistik saja. Pertimbangkan tidak mengirim `code` kecuali ke pengelola.

## SEC-03 — Penyaringan respons per peran dan minimisasi data

- **Masalah umum:** respons proyek mengirim record mentah (`...c`) lalu frontend yang memilih apa yang ditampilkan.
  Pemeriksaan peran di frontend bukan kontrol akses (CLAUDE.md §15).
- **Arah perbaikan (usulan):** satu fungsi view per respons (pola yang sudah ada: `mcXView`, `mcPjRapatView`) yang
  menyaring field sensitif berdasarkan kapabilitas; tes regresi yang memastikan anggota biasa tidak menerima
  `wl.list`, `regs[].email`, `regs[].wa`, dan `regs[].code`.

## Langkah berikutnya (perlu persetujuan)

1. Owner memutuskan siapa yang boleh melihat whitelist dan data pendaftar (kebijakan akses).
2. Rencana implementasi kecil dan terpisah (cabang sendiri), termasuk dampak ke tampilan tab Event bagi anggota biasa.
3. Tes regresi + gate penuh sebelum deployment.
