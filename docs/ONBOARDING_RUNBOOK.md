# ONBOARDING RUNBOOK — 28 Relawan (MCFITUR-31, T6)

Status: **draf operasional, belum dijalankan**. Dokumen ini **tidak mengubah aplikasi**. Isinya hanya cara kerja yang aman memakai fitur yang sudah ada.
Dasar: kode build lokal T1–T5 + F15 + T2b + T2c dan MCFITUR-30. RC yang berlaku: `worker-v2-MCFITUR-31.js`, sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`. Riwayat: `e3ca1bba…` (T7A); bedanya hanya komentar header, kodenya sama. Semua nama menu di bawah dicek langsung di kode aplikasi.
Rilis MCFITUR-31 **belum disetujui untuk deploy**. Jalur rilis dipercepat dipilih (6 Des 2026):
- uji browser dan ponsel lokal ditunda (accepted risk);
- deploy hanya dengan persetujuan pemilik, lalu smoke test produksi (`docs/RELEASE_CHECKLIST.md` bagian F).

Mitigasi F3 di dokumen ini **tetap wajib**. Kalau onboarding berjalan di MCFITUR-30, lihat catatan "Bila masih MCFITUR-30" di bagian 2.

Pembaca:
- **Project Leader**: memutuskan, menerima eskalasi.
- **Koordinator / operator mutasi**: satu-satunya orang yang mengubah keanggotaan proyek.
- **Fasilitator onboarding**: mendampingi relawan, **tidak** mengubah data proyek.
- **Operator teknis**: memantau Cloudflare dan menangani eskalasi. Bagian khusus teknis ditandai 🛠️.

---

## 1. Ringkasan aturan emas (bacakan sebelum mulai)

1. **Satu proyek, satu operator, satu sesi.** Hanya satu Koordinator yang mengubah anggota, jabatan, divisi, hak akses, link undangan, atau pengaturan proyek. Lakukan dari satu tab browser saja.
2. **Tambahkan banyak anggota sekaligus.** Gunakan tombol **＋ Tambah anggota** di tab **Tim**. Satu klik "Tambahkan" bisa memuat banyak orang, dan itu jauh lebih aman daripada 28 orang bergabung sendiri-sendiri.
3. **Proyek "dikunci" selama penambahan anggota.** Selama anggota sedang ditambahkan, tidak ada yang menulis di proyek itu: tidak ada pesan forum, tugas, dokumen/link, atau ubah jabatan. Aktivitas normal baru dibuka setelah rekonsiliasi (bagian 7) selesai.
4. **Jangan pernah mengirim ulang** kalau muncul pesan *"Data sudah tersimpan, tetapi…"* atau *"Hasil belum bisa dipastikan…"*. Berhenti, periksa, catat.
5. **Daftar kosong bukan bukti data hilang.** Jangan membuat ulang proyek, akun, atau pendaftaran hanya karena sebuah daftar tampak kosong.
6. **Kalau ragu, berhenti dan eskalasi:** Koordinator → Operator teknis → Project Leader.

---

## 2. Keterbatasan teknis yang harus dipahami

| Hal | Penjelasan sederhana |
|---|---|
| Penyimpanan KV *eventually consistent* | Data proyek (anggota, forum, tugas, link undangan, peserta acara) disimpan di Cloudflare KV. Perubahan bisa butuh waktu (sampai sekitar 60 detik atau lebih) untuk terlihat sama di semua lokasi server. **Menunggu 1 menit atau lebih bukan jaminan** data sudah sama di semua tempat. |
| Perubahan proyek tidak atomik | Setiap perubahan proyek memakai pola baca → ubah → tulis **seluruh catatan proyek**. Anggota, forum, tugas, dokumen, hak akses, dan undangan ada dalam **satu catatan** yang sama. |
| Perubahan bersamaan bisa saling menimpa (**F3, belum diperbaiki**) | Kalau dua orang menulis ke proyek yang sama hampir bersamaan, misalnya Koordinator menambah anggota sementara relawan mengirim pesan forum atau bergabung lewat link, salah satu perubahan **bisa hilang tanpa pesan error**. T2b dan T2c **tidak** menambahkan transaksi atau penguncian. |
| Urutan satu per satu mengurangi risiko, tetapi tidak menjamin | Bekerja berurutan dari satu sesi mengurangi tabrakan, tetapi tidak menjamin konsistensi global. Karena itu **verifikasi** selalu wajib. |
| Batas tulis 1×/detik per kunci | KV membatasi tulis ke kunci yang sama (mis. satu proyek) sekitar 1 kali per detik. Kalau terlampaui, penulisan gagal dan aplikasi menampilkan pesan "penyimpanan sedang sibuk". |
| Kuota harian (Free Plan) | KV: 100.000 baca dan **1.000 tulis** per hari. Worker: 100.000 request per hari. Reset 07:00 WIB. Angka ini harus **diverifikasi ulang** saat persiapan rilis (bagian 10). |
| Tombol yang dinonaktifkan saat menyimpan ≠ anti-dobel di server | Tombol bisa mencegah klik ganda di satu tab, tetapi server **tidak** menolak kiriman yang sama dua kali. Kiriman ulang bisa membuat data ganda. |
| Daftar baca-saja bisa tampil kosong | Kalau KV gagal dibaca, beberapa daftar (daftar proyek, pendaftaran, permintaan akun/akses, laporan relawan, trash) bisa tampil kosong atau tidak lengkap. **Data belum tentu hilang.** |
| Daftar akun di-cache sampai sekitar 2 menit | Akun yang baru ditambahkan di **Struktur Komunitas** (Notion) bisa belum muncul di daftar pilihan **＋ Tambah anggota**, atau belum bisa login, sampai sekitar 2 menit di sebagian server. |
| Status online (presence) dimatikan sementara (MCFITUR-31) | Kartu "Sedang online" akan menampilkan *"Fitur status online dinonaktifkan sementara."* Notifikasi/badge, survei pekanan, dan peringatan Zoom **tetap berjalan**. |

**Bila onboarding masih berjalan di MCFITUR-30 (belum rilis):**
- Kegagalan simpan KV bisa tampil sebagai "berhasil" (F2).
- Indeks bisa tertimpa saat baca gagal (8b).
- Status online masih menulis ke KV dan memakan kuota tulis.

Akibatnya, verifikasi setelah setiap langkah menjadi **lebih penting lagi**, dan pemantauan kuota tulis wajib.

---

## 3. Fitur yang benar-benar ada (diverifikasi di kode)

| Kebutuhan | Fitur yang tersedia | Catatan penting |
|---|---|---|
| Membuat akun login relawan | Menu **Struktur Komunitas** → **＋ Tambah anggota** (Koordinator; PIC hanya bisa menambah Staff/Volunteer). Disimpan ke **Database Akses Website** di Notion. | Login hanya bisa untuk email yang **aktif** di database ini. Ada email sambutan. Cek duplikat memakai daftar ter-cache, jadi **kiriman ulang bisa membuat baris ganda**. |
| Menonaktifkan akun | Struktur Komunitas → klik nama → **Nonaktifkan** | — |
| Pendaftaran relawan publik | Formulir pendaftaran publik → Koordinator memutuskan di menu Pendaftaran (`#/pendaftaran`) | **Persetujuan tidak membuat akun login.** Persetujuan hanya mengubah status, mengirim email, dan (kalau relawan memilih program/proyek) menambahkannya ke proyek sebagai "Relawan". Akun login tetap harus ditambahkan di Struktur Komunitas. **Batas 5 pendaftaran per jaringan (IP) per hari.** |
| Menambah anggota ke proyek | Proyek → tab **Tim** → **＋ Tambah anggota** → centang beberapa orang, pilih jabatan per orang → **Tambahkan (langsung tergabung)** | **Satu kiriman untuk banyak orang.** Hanya menampilkan akun yang aktif dan belum tergabung. Orang yang tidak ditemukan atau tidak aktif di daftar akun akan **dilewati tanpa pesan**, jadi verifikasi wajib. |
| Anggota tanpa akun | Dalam dialog yang sama: **＋ Anggota manual (belum punya akun)** | Tidak ada cek duplikat. **Jangan dipakai** untuk relawan yang punya akun. |
| Ubah jabatan / divisi proyek / keluarkan | Tab **Tim**: pilihan jabatan per anggota, divisi proyek, tombol **Keluarkan** | Satu kiriman per perubahan. Lakukan satu per satu. |
| Daftar jabatan | Tab **Tim** → **⚙️ Atur jabatan / role** | Daftar jabatan bersama untuk semua proyek. Jangan diubah saat onboarding. |
| Hak akses per proyek | **🔐 Hak akses tim** (pengatur) dan **🔑 Ajukan hak akses** (anggota) | Disimpan di catatan proyek yang sama, jadi berlaku aturan "satu operator". |
| Link undangan proyek | Tombol **🔗 Bagikan & undang**: buat link, aktif/nonaktif, "perlu persetujuan", jabatan lewat link, ganti link, terima/tolak permintaan | Setiap relawan yang bergabung lewat link = satu tulis ke catatan proyek. Kalau banyak orang klik bersamaan, **berisiko saling menimpa**. "Ganti link" langsung mematikan link lama. |
| Fitur massal lain | **Tidak ada.** Tidak ada impor CSV, sinkronisasi roster, alat perbaikan, atau tombol "pulihkan anggota". | — |

---

## 4. Checklist sebelum onboarding

**A. Bisa disiapkan sekarang (offline, tanpa menyentuh production)**
- [ ] Roster 28 relawan diisi di **lembar internal tim** (bukan di repo). Isinya: nama atau kode, email Google untuk login, proyek tujuan, dan jabatan. Templat ada di bagian 6.
- [ ] Ditentukan **satu operator mutasi per proyek** beserta cadangannya (cadangan hanya bekerja kalau operator utama berhenti total).
- [ ] Ditentukan fasilitator yang mendampingi relawan (tanpa hak mengubah proyek).
- [ ] Operator teknis yang siaga ditentukan, dengan kontak dan jam siaga.
- [ ] Jalur eskalasi (bagian 9) dan aturan emas (bagian 1) dibagikan ke semua Koordinator.
- [ ] Koordinator membaca keterbatasan (bagian 2) dan tabel respons (bagian 7).
- [ ] Langkah rollback dibaca (bagian 12), termasuk batasannya.
- [ ] Diputuskan apakah relawan didaftarkan lewat **Struktur Komunitas** (disarankan) atau formulir publik. Kalau lewat formulir publik, ingat **batas 5 per jaringan per hari**: relawan harus mendaftar dari jaringan masing-masing (data seluler), **bukan** dari satu Wi-Fi lokasi onboarding.

**B. Butuh persetujuan terpisah (dilakukan di production oleh orang yang berwenang, BUKAN bagian T6)**
- [ ] Keputusan versi: MCFITUR-31 dirilis atau tetap MCFITUR-30 (persetujuan deploy eksplisit).
- [ ] Kalau dirilis: smoke test browser dan ponsel setelah deploy (bagian 12).
- [ ] Akun Koordinator/operator bisa login, dan levelnya benar.
- [ ] Proyek tujuan sudah ada, tidak di Sampah, dan Koordinator bisa membuka tab Tim.
- [ ] Jabatan yang dibutuhkan sudah ada di **⚙️ Atur jabatan / role** (disiapkan **sebelum** hari H).
- [ ] Akun relawan dibuat di Struktur Komunitas **sebelum** hari H, lalu diperiksa (nama, email, level Volunteer, aktif).
- [ ] Operator teknis memeriksa metrik Cloudflare hari itu (bagian 8): kuota tulis KV masih cukup jauh dari 1.000.
- [ ] Link undangan proyek yang tidak diperlukan dimatikan, supaya tidak ada yang bergabung sendiri saat penambahan anggota berlangsung.

---

## 5. Alur onboarding yang disarankan

### Pilihan utama: siapkan semuanya sebelum sesi
1. **H-1 atau lebih awal:** operator membuat akun 28 relawan di **Struktur Komunitas → ＋ Tambah anggota**, **satu per satu**. Setelah setiap simpan, pastikan nama itu muncul di daftar. Kalau muncul pesan "belum bisa dipastikan", **jangan simpan ulang**: cari dulu namanya (lihat bagian 7, E).
2. Tunggu beberapa menit, lalu muat ulang halaman (Ctrl/Cmd+Shift+R). Di setiap proyek tujuan, operator (satu orang, satu tab) membuka tab **Tim → ＋ Tambah anggota**. Centang **semua** relawan untuk proyek itu, pilih jabatan masing-masing, lalu klik **Tambahkan (langsung tergabung)** **sekali**.
   - Kalau ada nama yang belum muncul di daftar pilihan, jangan pakai "Anggota manual". Tambahkan orang itu dalam putaran berikutnya setelah muat ulang.
3. **Verifikasi** (bagian 6 dan 7): tutup dialog, muat ulang halaman, lalu cocokkan daftar **Tim proyek (N)** dengan roster.
4. Atur divisi proyek, jabatan khusus, dan hak akses, **satu perubahan per kali**. Setelah setiap perubahan, periksa hasilnya.
5. Rekonsiliasi akhir (bagian 6). Setelah cocok, baru "buka" proyek untuk aktivitas normal (forum, tugas).
6. Pada hari H, relawan cukup login dan melihat proyeknya. **Tidak ada penulisan keanggotaan** saat sesi berlangsung.

### Pilihan alternatif: penambahan terkendali saat sesi
Pakai cara ini hanya kalau pilihan utama tidak memungkinkan.
1. **Satu operator mutasi** dengan **satu sesi login, satu tab**. Fasilitator lain tidak mengubah proyek.
2. Umumkan bahwa proyek "terkunci": relawan **tidak** mengirim forum, tugas, atau link, dan **tidak** membuka link undangan sampai diberi tahu.
3. Matikan link undangan proyek (🔗 Bagikan & undang → nonaktif), kecuali memang dipakai dengan cara di langkah 7.
4. Kerjakan secara berurutan:
   - Pastikan akun relawan sudah ada (Struktur Komunitas), lalu muat ulang tab Tim.
   - Tambahkan **satu kelompok** (mis. 5–10 orang) dalam **satu** kiriman ＋ Tambah anggota.
   - Muat ulang dan cocokkan kelompok itu dengan roster, lalu centang kolom "Terverifikasi".
   - Beri jeda wajar (mis. ±30–60 detik) sebelum kelompok berikutnya. **Jeda ini hanya mengurangi risiko, tidak menjamin konsistensi.**
5. **Berhenti segera** kalau muncul hasil parsial, hasil tidak pasti, atau anggota yang tadinya ada tiba-tiba hilang (bagian 9).
6. Setelah semua kelompok selesai, lakukan rekonsiliasi akhir, jabatan, dan hak akses. Setelah itu baru buka aktivitas normal.
7. Kalau terpaksa memakai **link undangan**: aktifkan **"perlu persetujuan"**, minta relawan membuka link **bergiliran** (dipanggil satu per satu oleh fasilitator, bukan serentak). Operator lalu menerima permintaan satu per satu dan memeriksa hasilnya. **Jangan** meminta 28 relawan mengklik link pada saat yang sama.

**Jangan:** meminta relawan bergabung serentak; dua Koordinator mengedit proyek yang sama; menambah jeda buatan di aplikasi; mengubah jabatan/hak akses sambil menambah anggota.

---

## 6. Templat roster (diisi di lembar internal, jangan simpan data pribadi di repo)

Gunakan kode atau inisial di sini. Email dan nomor WA cukup ada di lembar internal tim yang aksesnya terbatas.

| No | Kode / nama relawan | Akun siap | Proyek tujuan | Jabatan yang diharapkan | Status penambahan | Keanggotaan terverifikasi | Hak akses terverifikasi | Catatan |
|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |
| 4 | | | | | | | | |
| 5 | | | | | | | | |
| 6 | | | | | | | | |
| 7 | | | | | | | | |
| 8 | | | | | | | | |
| 9 | | | | | | | | |
| 10 | | | | | | | | |
| 11 | | | | | | | | |
| 12 | | | | | | | | |
| 13 | | | | | | | | |
| 14 | | | | | | | | |
| 15 | | | | | | | | |
| 16 | | | | | | | | |
| 17 | | | | | | | | |
| 18 | | | | | | | | |
| 19 | | | | | | | | |
| 20 | | | | | | | | |
| 21 | | | | | | | | |
| 22 | | | | | | | | |
| 23 | | | | | | | | |
| 24 | | | | | | | | |
| 25 | | | | | | | | |
| 26 | | | | | | | | |
| 27 | | | | | | | | |
| 28 | | | | | | | | |

Nilai yang disarankan untuk kolom status:
- **Akun siap:** Ya / Belum / Dobel?
- **Status penambahan:** Belum / Dikirim / Parsial / Tidak pasti / Selesai
- **Terverifikasi:** ✓ / ✗ / Ragu

---

## 7. Panduan menghadapi respons aplikasi

Pesan di bawah adalah pesan yang ada di build MCFITUR-31 lokal. Di MCFITUR-30, sebagian kegagalan bisa tampil sebagai "berhasil".

| | Yang terlihat | Artinya | Berhenti? | Yang diperiksa | Aman diulang? | Eskalasi |
|---|---|---|---|---|---|---|
| **A. Berhasil** | Pesan hijau, mis. "Anggota ditambahkan ✓" | Server menerima perubahan | Tidak | Muat ulang dan cocokkan dengan roster (orang yang tidak ditemukan di daftar akun bisa **dilewati diam-diam**) | Tidak perlu diulang | Kalau hasil tidak cocok dengan roster |
| **B. Gagal total** | *"Data belum bisa dibaca … Tidak ada perubahan yang disimpan"*, *"Data tersimpan dalam format yang tidak dikenali…"*, atau *"Data belum tersimpan karena penyimpanan sedang sibuk…"*; tombol aktif lagi | Perubahan ini kemungkinan tidak tersimpan. Pesan "belum tersimpan" tetap berarti **periksa dulu** | Jeda; kalau terulang 2× → berhenti | Muat ulang. Periksa apakah perubahan sudah ada | Hanya **satu kali**, setelah dicek bahwa perubahan memang belum ada | Pesan "format tidak dikenali" → langsung eskalasi. Pesan sibuk berulang → eskalasi |
| **C. Parsial** | *"Data sudah tersimpan, tetapi belum tercatat lengkap…"*; tombol berubah jadi "Sudah tersimpan — jangan kirim ulang" | Sebagian sudah tersimpan | **Ya** | Muat ulang. Catat apa yang muncul dan apa yang tidak | **Tidak**, kecuali hapus/pulihkan proyek yang pesannya sendiri menyebut "aman diulang" | Ya, kalau data belum muncul setelah dicek ulang |
| **D. Berhasil dengan peringatan** | Pesan kuning, mis. *"Keputusan pendaftaran sudah tersimpan, tetapi relawan belum berhasil ditambahkan ke sebagian proyek…"* | Aksi utama tersimpan; ada bagian yang belum | Jeda untuk proyek itu | Buka proyek yang disebut, lalu cek tab Tim | **Jangan** ulangi aksi utama (mis. jangan setujui ulang). Lakukan bagian yang kurang secara manual (Tim → ＋ Tambah anggota) setelah dicek | Kalau penambahan manual juga gagal |
| **E. Tidak pasti** | *"Hasil belum bisa dipastikan karena koneksi terputus…"*; tombol "Periksa dulu sebelum mengirim ulang" | Bisa sudah tersimpan, bisa belum | **Ya** | Muat ulang. Cari datanya (anggota, akun, pendaftaran) | Hanya setelah **dipastikan belum ada**, dan bila ragu, tanya operator teknis | Ya, kalau setelah dicek masih ragu |
| **F. Daftar kosong / data hilang di tampilan baca** | Daftar proyek, pendaftaran, atau permintaan kosong atau berkurang | Bisa karena baca KV gagal sesaat, cache, atau keterlambatan antar-lokasi. **Bukan bukti data terhapus** | Jeda mutasi terkait | Tunggu beberapa menit lalu muat ulang. Bandingkan dengan perangkat atau akun lain | **Jangan** membuat ulang proyek, akun, atau pendaftaran | Kalau tetap kosong setelah beberapa kali cek, atau ada data yang **pasti** hilang |
| **G. Batas / kuota** | *"penyimpanan sedang sibuk atau kuota harian penuh"* berulang; *"Terlalu banyak pendaftaran dari jaringan ini hari ini"* | Batas tulis per detik, kuota harian, atau batas pendaftaran per IP | **Ya, semua mutasi** | Operator teknis memeriksa metrik | **Jangan** muat ulang atau kirim ulang berkali-kali | Langsung ke operator teknis |
| **H. Sesi berakhir** | *"Sesi berakhir, silakan masuk lagi"* / halaman depan muncul | Cookie kedaluwarsa (12 jam) atau akun dinonaktifkan | Ya, untuk aksi yang sedang berjalan | Login lagi. Periksa apakah aksi terakhir tersimpan **sebelum** mengulang | Ulangi hanya setelah dicek | Kalau akun yang seharusnya aktif tidak bisa login |

Aturan yang selalu berlaku:
- Jangan pernah mengirim ulang secara buta setelah respons parsial atau tidak pasti.
- Error 503 **tidak** selalu berarti tidak ada yang tersimpan.
- Daftar kosong bukan bukti data terhapus.
- Jangan menimpa data untuk "memperbaiki" indeks tanpa bukti yang sudah diverifikasi operator teknis.

---

## 8. Prosedur rekonsiliasi keanggotaan

Lakukan per proyek, oleh operator mutasi, setelah setiap kelompok dan sekali lagi di akhir.
1. **Ambil gambaran terbaru.** Tutup dialog dan muat ulang halaman (Ctrl/Cmd+Shift+R). Buka proyek → tab **Tim**. Catat angka **Tim proyek (N)**.
2. **Bandingkan dengan roster.** Untuk setiap baris roster, cari namanya di daftar Tim, lalu isi kolom "Keanggotaan terverifikasi" (✓/✗).
3. **Cari yang tidak seharusnya ada:**
   - nama ganda, misalnya akun yang sama tercatat dua kali, atau entri "manual" untuk orang yang punya akun;
   - orang yang tidak ada di roster;
   - jumlah N lebih kecil dari sebelumnya (**anggota lama hilang = tanda tulis bersamaan**, langsung berhenti, bagian 9).
4. **Bedakan "belum terlihat" dari "benar-benar hilang":**
   - Muat ulang lagi setelah beberapa menit.
   - Minta orang kedua (atau relawan yang bersangkutan, dari perangkatnya sendiri) membuka proyek. Kalau relawan bisa membuka dashboard proyek, berarti ia anggota.
   - Kalau dua pengecekan terpisah sama-sama menunjukkan nama itu tidak ada, anggap **benar-benar belum tergabung**.
   - Ingat: pembacaan yang berhasil sekalipun **tidak menjamin** semua lokasi server sudah sama.
5. **Periksa jabatan dan hak akses.** Jabatan per anggota harus sesuai roster. Periksa juga **🔐 Hak akses tim** untuk orang yang perlu hak khusus.
6. **Menambah ulang yang hilang.** Hanya untuk orang yang sudah dipastikan hilang (langkah 4), akunnya aktif, dan tidak ada aktivitas lain di proyek itu. Tambahkan lewat Tim → ＋ Tambah anggota, lalu ulangi langkah 1–5. Menambah orang yang ternyata sudah ada tidak membuat entri ganda untuk akun terdaftar, tetapi tetap harus dicek dulu.
7. **Hal yang tidak pasti** (anggota lama hilang, angka berubah-ubah, entri ganda): **jangan diperbaiki sendiri**. Eskalasi ke operator teknis.
8. **Verifikasi akhir.** Setelah semua ✓, minta 2–3 relawan sampel membuka proyek dari perangkat mereka. Lalu nyatakan proyek "terbuka" untuk aktivitas normal dan catat jamnya.

---

## 9. Kondisi berhenti dan eskalasi

Hentikan **semua perubahan** di proyek atau fitur terkait bila terjadi salah satu hal ini:
- data proyek atau anggota hilang secara tak terduga, terutama anggota **lama** yang tadinya ada;
- pesan "penyimpanan sibuk / kuota penuh" muncul berulang (≥2 kali dalam beberapa menit);
- hasil parsial (C) atau tidak pasti (E) saat mengubah data;
- akun atau pendaftaran ganda;
- hak akses tidak konsisten (orang bisa atau tidak bisa membuka hal yang tidak semestinya);
- batas laju atau kuota berulang (G);
- dugaan data rusak (pesan "format tidak dikenali");
- operator teknis melaporkan kuota KV harian menipis.

**Alur eskalasi:** Koordinator (berhenti dan mencatat) → **Operator teknis** (memeriksa metrik dan menilai) → **Project Leader** (memutuskan: lanjut, tunda, atau hari lain).

**Bukti yang dicatat (tanpa data pribadi atau rahasia):**
- jam (WIB);
- nama menu atau aksi;
- nama proyek atau kodenya;
- teks pesan yang muncul (salin persis);
- tangkapan layar yang memotong email/WA;
- angka Tim proyek (N) sebelum dan sesudah;
- nomor baris roster yang terdampak.

**Jangan mencatat atau mengirim:** cookie, token, PIN admin, isi kunci KV, email pribadi atau nomor WA di kanal publik.

---

## 10. 🛠️ Panduan pemantauan sumber daya (operator teknis)

Pemantauan dilakukan oleh operator yang berwenang di dasbor Cloudflare **saat onboarding**. T6 sendiri tidak membuka dasbor production.

| Metrik | Lokasi (Cloudflare) | Perhatikan |
|---|---|---|
| Request Worker | Workers → worker → Metrics | Lonjakan dibanding hari biasa; batas 100 ribu per hari |
| Error Worker | idem | Error tak tertangkap. **Catatan:** respons 503 yang ditangani aplikasi **tidak** dihitung sebagai error, jadi angka 0 error tidak membuktikan semua penyimpanan sukses. |
| CPU Worker | idem (median dan P99) | Batas 10 ms per request |
| Baca KV | KV → namespace → Metrics | Batas 100 ribu per hari |
| **Tulis KV** | idem | **Yang paling kritis: 1.000 per hari** |
| Hapus / list KV | idem | Batas 1.000 per hari masing-masing |
| Batas tulis per kunci | Log Worker (bila tersedia) / laporan pesan "sibuk" dari Koordinator | Berulang di satu proyek = tulis terlalu rapat |
| Respons 503 penyimpanan | Laporan Koordinator dan log Worker | Berulang = berhenti |
| Gagal login tak terduga | Laporan fasilitator | Akun baru belum ter-cache (±2 menit) vs akun nonaktif / email salah |

**Cara membaca angka:**
- **Kuota harian** (reset 07:00 WIB) berbeda dengan **pemakaian bulanan** (MTD, kumulatif). Angka MTD 2.500 tulis **bukan** 2.500 per hari.
- **Request per detik** adalah laju sesaat, bukan total harian.
- Grafik dasbor memakai **ember waktu teragregasi** (mis. per jam atau per hari, tergantung rentang). Pastikan ember yang dibaca sesuai.
- Angka di `docs/PROGRESS.md` dari tes **mock offline** hanya perbandingan antar-versi, **bukan** pengukuran production.
- Batas Free Plan dan sisa kuota akun **harus diverifikasi ulang** dari dokumentasi resmi dan dasbor saat persiapan rilis (T7). Dokumen ini tidak mengklaim sisa kuota production.

**Jadwal pemantauan yang disarankan:**
1. **Sebelum onboarding:** catat tulis/baca KV hari ini dan request Worker; pastikan masih ada ruang yang cukup.
2. **15 menit pertama:** cek tiap 5 menit (login, tulis KV, error).
3. **Selama penambahan anggota:** cek setelah setiap kelompok. Laporkan ke operator mutasi kalau tulis KV naik tajam.
4. **Saat selesai:** catat total hari itu.
5. **Setelah sesi:** pada hari berikutnya (setelah reset 07:00 WIB), catat angka harian final untuk evaluasi.

---

## 11. Panduan insiden dan pemulihan

Semua pemulihan di bawah **dilakukan lewat menu aplikasi yang ada**. **Jangan pernah mengedit KV production langsung** tanpa review teknis terpisah dan persetujuan eksplisit. Prosedur teknis yang lebih rinci ada di `docs/PROGRESS.md`, bagian T2 → "Prosedur pemulihan".

| Insiden | Respons operasional |
|---|---|
| Anggota proyek hilang | Berhenti → rekonsiliasi (bagian 8, langkah 4) → kalau dipastikan hilang dan proyek tenang, tambahkan ulang lewat Tim → ＋ Tambah anggota → verifikasi. Kalau yang hilang anggota **lama** atau beberapa orang sekaligus: eskalasi (kemungkinan tulis bersamaan). |
| Pembuatan proyek parsial | Pesan "Data sudah tersimpan, tetapi belum tercatat lengkap…". **Jangan buat proyek lagi** (akan dobel). Muat ulang beberapa saat kemudian. Kalau proyek tidak muncul di daftar, eskalasi. Operator teknis mengikuti prosedur T2. |
| Pendaftaran publik parsial | Pendaftar **tidak** mengisi ulang. Koordinator mengecek menu Pendaftaran setelah beberapa saat, lalu eskalasi kalau belum muncul. |
| Permintaan akun parsial | Sama: jangan kirim ulang, cek daftar, eskalasi. |
| Persetujuan hak akses halaman parsial | Pesan "Keputusan sudah tersimpan sebagai Disetujui…". **Jangan setujui ulang.** Terapkan hak akses manual lewat menu Hak Akses, lalu beri tahu anggota. |
| Ganti link undangan gagal | Di MCFITUR-31, link lama tetap berlaku kalau penyimpanan gagal (urutan tulis T2). Di MCFITUR-30 link lama bisa sudah mati, jadi periksa dulu. Cek ulang di 🔗 Bagikan & undang. Jangan ganti link berulang kali. |
| Hapus / pulihkan proyek gagal | Kalau pesannya menyebut "aman diulang", tekan **sekali** lagi setelah beberapa menit. Kalau tidak menyebut itu, periksa dulu daftar proyek dan Sampah. Hindari hapus/pulihkan selama onboarding. |
| Kuota KV habis | Hentikan semua mutasi. Aplikasi akan menolak penyimpanan sampai reset 07:00 WIB. Jangan coba berulang-ulang. Project Leader memutuskan apakah onboarding dilanjutkan besok. **Rollback kode tidak menambah kuota.** |
| Daftar tiba-tiba kosong | Jangan buat ulang apa pun. Tunggu, muat ulang, cek dari perangkat lain, lalu eskalasi kalau tetap kosong. |
| Sesi berakhir saat onboarding | Login lagi. Cek aksi terakhir sebelum mengulang. Scanner QR atau aksi tertunda dari sesi lama ditolak server (401), jadi tidak mencatat apa pun. |

**Tentang rollback:**
- Rollback kode (kembali ke MCFITUR-30 / `c70a08b2`) **bukan** solusi otomatis untuk setiap insiden.
- Rollback **tidak** mengembalikan data KV yang tertimpa atau hilang.
- Rollback **tidak** membatalkan email atau notifikasi yang sudah terkirim, dan **tidak** menambah kuota.
- Pertimbangkan rollback hanya kalau versi baru terbukti menyebabkan masalah, dan atas keputusan Project Leader bersama operator teknis.

---

## 12. Pembatasan sementara selama jendela onboarding

- Status online tetap **dimatikan** (MCFITUR-31).
- Jangan **ganti link undangan** proyek kecuali benar-benar perlu.
- Jangan **ganti token acara** (Hari H / pendaftaran acara) kecuali benar-benar perlu.
- Jangan **hapus atau pulihkan** proyek.
- Jangan ada perubahan bersamaan pada proyek yang sama: satu operator, satu tab.
- Jangan kirim berulang. Tunggu respons dan periksa hasilnya.
- Tidak ada operasi massal selain **＋ Tambah anggota** multi-pilih yang memang ada dan sudah diverifikasi di kode.
- Jangan ubah pengaturan eksperimental: Kendali, ⚙️ Atur jabatan, hak akses menu global, pengaturan landing.
- Forum, tugas, dan dokumen di proyek baru dibuka setelah rekonsiliasi keanggotaan selesai.

Pembatasan ini **tidak dipaksakan oleh aplikasi**. Semuanya bergantung pada disiplin tim.

---

## 13. Kesiapan rilis dan rollback

- **Release candidate yang diterima:** `worker-v2-MCFITUR-31.js`, sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0` (T7B). **Belum disetujui untuk production.**
  - Riwayat: build T2c `e3ca1bba144d378f5ca4257fc2fac9eff3ee9202c934c526d7b4eed77e1be67a`; hanya komentar header yang berbeda.
  - Jalur rilis dipercepat: uji browser dan ponsel lokal DEFERRED (accepted risk); smoke test produksi wajib segera setelah deploy (`docs/RELEASE_CHECKLIST.md` F4–F7).
- **Rollback:**
  - Cloudflare → Workers → Deployments → `c70a08b2` (MCFITUR-30). Harus diverifikasi ulang saat persiapan rilis.
  - Atau tempel ulang `worker-v2-MCFITUR-30.js` (sha256 `40b42e2b…`).
- **Batasan rollback:** tidak memulihkan data KV, tidak membatalkan efek eksternal (email, notifikasi), dan status online kembali menulis ke KV.
- **Gerbang wajib sebelum deploy:**
  - checklist rilis gabungan di `docs/PROGRESS.md`;
  - uji browser dan ponsel (checklist manual T3, T4, T5, T2c, termasuk QR scanner setelah sesi berakhir);
  - persetujuan deploy eksplisit;
  - smoke test production setelah deploy: login, Beranda, buka proyek, kirim 1 pesan forum di proyek uji lalu muat ulang, kartu "Sedang online" menampilkan teks nonaktif, logout dan login lagi.
- Dokumen ini tidak membuat kandidat rilis dan tidak menjalankan rollback.
