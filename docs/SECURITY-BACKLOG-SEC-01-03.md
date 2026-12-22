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

---

# Tambahan REC-02C (16-12-2026): SEC-04 s.d. SEC-06 — identitas dan otorisasi

**Dicatat:** 16-12-2026, ditemukan saat integrasi REC-02C (PR #67, MCFITUR-57). Sumbernya penelusuran kode dan tes offline dengan data sintetis. Tidak ada data asli yang diambil.

**Status bukti:** semua temuan di bawah **ditelusuri dari kode**. **Belum dikonfirmasi saat runtime** di produksi atau di lingkungan lokal dengan Notion asli.
- Suite MCFITUR-57 hanya membuktikan bahwa jalur guest REC-02C menolak SEC-04 dan SEC-05 (kasus `stale-session-email` dan `access-read-failure`).
- Suite itu juga menunjukkan bahwa pencabutan akses berlaku setelah cache diperbarui (`revoked-after-cache-refresh`).
- Suite itu **tidak** menguji jalur baseline lain.

**Status:** TERBUKA. Tidak diperbaiki di REC-02C. Perbaikannya mengubah perilaku autentikasi dan otorisasi, jadi perlu persetujuan owner tersendiri (CLAUDE.md §15, §33). Temuan ini sudah ada sebelum REC-02C (baseline `862bd87`).

## SEC-04 — Identitas session yang sudah usang (prioritas TINGGI, sementara)

- **Fungsi terdampak:** `Ei()` (`src/legacy/26-legacy-Ss.js` sekitar baris 757–784), yang membangun user di setiap request `/api` (`src/legacy/29-default-handler-Hc.js` sekitar baris 381), dan `Fa()` (`src/legacy/28-legacy-zs.js`), yang memakai `a.notionId` dan `a.notionEmail`.
- **Perilaku:** `notionId: u.notionId || a.notionId` dan `notionEmail: u.notionEmail || a.notionEmail`. Jika admin **mengosongkan** "Akun Notion" atau "Email Notion", nilai lama dari cookie session tetap dipakai sampai pengguna login ulang.
- **Risiko:**
  - ID Notion lama tetap menentukan kepemilikan tugas (`PATCH /api/tasks/:id`) dan daftar tugas;
  - email lama tetap dipakai `userIdByEmail()`, sehingga di jalur `/users` bisa cocok dengan akun **anggota workspace** milik orang lain.
- **Investigasi yang diusulkan:**
  - pastikan perilaku ini saat runtime dengan akun uji;
  - petakan semua pemakai `notionId` dan `notionEmail` dari session;
  - tentukan apakah nilai kosong di baris akses harus menghapus nilai session.
- **Kriteria penerimaan:**
  - setelah admin mengosongkan tautan dan cache daftar akses diperbarui, request berikutnya tidak lagi memakai ID atau email Notion lama;
  - ada tes regresi untuk `tasks/mine`, `PATCH tasks`, dan jalur `/users`.

## SEC-05 — Penanganan daftar akses yang fail-open (prioritas TINGGI, sementara)

- **Fungsi terdampak:** `Ei()`, yaitu `try { s = await i(); } catch { return a; }`.
- **Perilaku:** jika daftar akses (Notion) gagal dibaca, request memakai session apa adanya, termasuk level, divisi, peran, dan tautan Notion, tanpa memeriksa apakah akun masih aktif.
- **Risiko:** saat Notion gangguan atau terkena rate limit, akun yang sudah dinonaktifkan atau diturunkan levelnya tetap bisa memakai hak lamanya selama cookie session berlaku.
- **Investigasi yang diusulkan:**
  - tentukan kebijakan yang diinginkan owner: fail-closed penuh, fail-closed hanya untuk operasi tulis atau sensitif, atau memakai salinan terakhir yang diketahui dengan batas umur;
  - ukur dampaknya terhadap ketersediaan aplikasi saat Notion gangguan.
- **Kriteria penerimaan:**
  - perilaku saat daftar akses gagal dibaca terdokumentasi dan disetujui;
  - ada tes yang memastikan operasi sensitif tidak memakai hak dari session yang belum diverifikasi.

## SEC-06 — Cache otorisasi yang usang (prioritas SEDANG, sementara)

- **Fungsi terdampak:** `ke()` (cache memori isolate `access-list`, 120 detik), dipakai oleh `Ei()` dan `Fa()`.
- **Perilaku:** penonaktifan, penghapusan, perubahan level, atau perubahan tautan manual baru berlaku setelah cache isolate habis (≤120 detik per isolate). `clearCache("access-list")` hanya berlaku di isolate yang memanggilnya.
- **Risiko:** akun yang baru dicabut masih bisa beraksi selama ≤120 detik di isolate yang cache-nya masih hangat.
- **Investigasi yang diusulkan:**
  - tentukan apakah jendela 120 detik bisa diterima;
  - jika tidak, evaluasi TTL yang lebih pendek khusus untuk keputusan otorisasi, atau penanda pencabutan. Dampak resource (Notion dan KV) harus diukur sebelum memilih.
- **Kriteria penerimaan:**
  - jendela pencabutan maksimum terdokumentasi dan disetujui owner;
  - ada tes regresi yang membuktikan jendela itu ditepati.

## Ringkasan status SEC-01 s.d. SEC-06

| ID | Topik | Prioritas | Bukti | Status |
| --- | --- | --- | --- | --- |
| SEC-01 | Whitelist mentah ke anggota proyek | Tinggi | Penelusuran kode (REC-02B) | Terbuka |
| SEC-02 | Data pendaftar di respons proyek | Tinggi | Penelusuran kode (REC-02B) | Terbuka |
| SEC-03 | Penyaringan respons per peran | Tinggi | Penelusuran kode (REC-02B); REC-02C juga mencatat email co-assignee di `tasks[].assignees` | Terbuka |
| SEC-04 | Identitas session yang usang | Tinggi (sementara) | Penelusuran kode (REC-02C); dikonfirmasi tes offline SEC-04 (16-12-2026) | Diperbaiki di `development` lewat PR #81 (`docs/SEC-04-STALE-SESSION-IDENTITY.md`); belum dirilis resmi |
| SEC-05 | Daftar akses fail-open | Tinggi (sementara) | Penelusuran kode (REC-02C); REC-02D: mitigasi terbatas Staff Media; 16-12-2026 dikonfirmasi tes offline (mutan `gate-removed`) | Perbaikan opsi B di branch `fix/sec-05-access-list-fail-closed` — belum di-PR (`docs/SEC-05-ACCESS-LIST-FAIL-CLOSED.md`) |
| SEC-06 | Cache otorisasi yang usang | Sedang (sementara) | Penelusuran kode; jendela 120 detik dimodelkan di tes offline REC-02C; REC-02D: jendela yang sama berlaku untuk izin baru Staff Media | Perbaikan 30 detik (simpan/Koordinator) di branch `fix/sec-06-access-list-freshness`, menunggu persetujuan dan review (`docs/SEC-06-ACCESS-LIST-FRESHNESS.md`) |

**SEC-01 s.d. SEC-06 semuanya perlu direview sebelum deployment produksi berikutnya.** Tidak ada yang ditandai selesai.

**Batch usulan** (masing-masing butuh persetujuan owner, cabang, dan PR tersendiri):
- **SEC-A — identitas dan otorisasi:** SEC-04, SEC-05, SEC-06.
- **SEC-B — privasi data:** SEC-01, SEC-02, SEC-03.

# Tambahan REC-02D (16-12-2026): mitigasi SEC-05 terbatas dan risiko SEC-06 tersisa

- **Yang diterapkan (keputusan owner O-6):** penanda verifikasi per request `mcAclOk` (WeakSet, `src/legacy/26-legacy-Ss.js`). `Ei()` hanya menandai objek user yang dibangun dari daftar akses yang berhasil dibaca di request itu (segar atau entri cache isolate yang valid). Tidak ditandai pada fallback session lama (daftar akses gagal), fallback `ADMIN_EMAILS`, atau objek "Lihat sebagai". Penanda tidak bisa dikirim klien dan tidak tersimpan di session.
- **Cakupan:** hanya izin baru MCFITUR-58 (Staff Media mengubah kolom allowlist dan status baris Content: `mc58Staff()` dan guard `PATCH /api/rows`). Semua jalur otorisasi lain tetap seperti sebelumnya, termasuk fail-open SEC-05.
- **Bukti (offline, mock):** `alat-uji/mcfitur58/test-kalender-konten.mjs` kasus `stale-session-fallback` (daftar akses gagal + session mengklaim Media → 403 tanpa page read; `canEdit` false; klaim penanda dari cookie diabaikan), `verified-cache`, `revoked-or-moved`; mutan `marker-on-fallback`, `patch-guard-without-marker`, `staff-check-without-marker` terdeteksi.
- **Bukan penyelesaian SEC-05:** izin lama (baca, tambah, PIC/Koordinator) tetap memakai session apa adanya saat daftar akses gagal.
- **Risiko SEC-06 tersisa:** entri cache daftar akses yang valid (≤120 detik per isolate) dianggap terverifikasi, jadi anggota yang baru dikeluarkan dari Media masih bisa mengubah kolom allowlist Content selama jendela itu. Dampak dibatasi: tanpa hapus/pulihkan, tanpa Assignee/Nama Member, dan riwayat halaman Notion bisa mengembalikan perubahan.
- Status SEC-05 dan SEC-06 tetap **Terbuka**.

# Tambahan REC-02E (16-12-2026): backlog review PR #77 dan status proses

Sumber: review teknis PR #77 (REC-02D). Review ini **self-review oleh agen implementasi**, bukan review kontributor independen. Belum ada perbaikan; masing-masing butuh persetujuan owner, branch dan PR sendiri (cocok digabung dengan SEC-A).

| ID | Temuan | Lokasi | Prioritas | Status |
| --- | --- | --- | --- | --- |
| L1 | Staff Media terverifikasi yang mengirim `PATCH /api/rows/<id>` memicu `getPage` sebelum ditolak. Error Notion diteruskan apa adanya, sehingga ID yang tidak ada/tidak bisa diakses dibalas berbeda (mis. 404) dari halaman database lain (403); +1 request Notion per percobaan yang ditolak. Tidak ada isi halaman yang bocor; pola serupa sudah ada untuk PIC/Koordinator. Usulan: tangkap kegagalan `getPage` di jalur Staff dan ubah menjadi 403 dengan pesan yang sama. | `src/legacy/31-legacy-Zo.js` (guard PATCH rows) | Rendah | Terbuka |
| L2 | Simpan form lengkap oleh Staff Media dibandingkan dengan halaman yang dibaca ulang saat request; bila PIC/Koordinator mengubah kolom terbatas (mis. Nama Member, Assignee) setelah form dibuka, nilai lama di form dianggap perubahan dan seluruh simpan ditolak 403. Gagal tertutup (tidak ada kolom terbatas yang tertulis); dampak UX. Usulan: verifikasi di UAT; perubahan perilaku butuh persetujuan baru. | `src/legacy/28-legacy-zs.js` (`mc58Filter`) | Rendah | Terbuka |

**Status lain yang tetap berlaku:** SEC-01 s.d. SEC-06 **Terbuka**. Mitigasi SEC-05 (`mcAclOk`) hanya untuk izin baru Staff Media. Edit relasi Topics ditunda.

**Risiko proses (bukan celah aplikasi):** PR #77 dan #78 di-merge tanpa approval kontributor lain; ruleset `protect-integration-v2` (main + development) berstatus `enforcement: disabled` sejak 8 Des 2026 dan tidak ada proteksi branch klasik (diperiksa dengan izin admin). Pemulihan oleh pemilik repo masih tertunda. UAT browser dan verifikasi Notion asli belum dilakukan. **Deployment HOLD.**
