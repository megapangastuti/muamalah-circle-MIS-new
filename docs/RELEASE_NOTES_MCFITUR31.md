# RELEASE NOTES — MCFITUR-31

**MCFITUR-31: Release Candidate / Ready for Manual Testing.**
- **Belum siap produksi** dan **belum di-deploy**.
- Uji manual belum dijalankan.
- Notion belum diperbarui; drafnya ada di bagian 8.
- **Rilis dipercepat (T7B.4, 6 Des 2026):**
  - Uji browser dan ponsel lokal (T7B.2/T7B.3) **DEFERRED — ACCEPTED RISK**, dan **belum ada uji manual yang selesai**.
  - Deploy hanya dengan persetujuan eksplisit pemilik, diikuti smoke test produksi wajib (`RELEASE_CHECKLIST.md` F5). Smoke test **tidak setara** regresi manual penuh.
  - Risiko F3 tetap ada; mitigasi `ONBOARDING_RUNBOOK.md` wajib.

| | |
|---|---|
| Artefak | `notion-setup/worker-v2-MCFITUR-31.js` |
| sha256 (T7B, berlaku) | `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0` |
| Ukuran | 1.362.976 byte, 16.791 baris |
| RC sebelumnya (T7A) | `e3ca1bba144d378f5ca4257fc2fac9eff3ee9202c934c526d7b4eed77e1be67a`, 1.362.955 byte. Hanya baris 1 (komentar header) yang berbeda; baris 2–16.791 identik byte per byte |
| Perintah build | `node alat-uji/mcfitur31/build.js` (keluaran di folder temp OS). RC disalin dari build yang identik byte per byte (3× build, checksum sama). |
| Basis | `worker-v2-MCFITUR-30.js`, sha256 `40b42e2b1149f002bc14849233206198476524546d08f894232b1ae9930b4dc7` (tidak diubah) |
| Ekspor | `export { Hc as default, dr as runReminders };` (sama dengan v30) |
| Binding | `MC_KV` (KV, wajib) dan secrets/variabel yang sama dengan v30. Tidak ada binding, cron, atau secret baru. |
| Cara deploy | Tempel manual di Cloudflare → Edit code → Deploy, lalu hard refresh. Alur ini tidak berubah. |

Baris 1 file berisi komentar *"MCFITUR-31 — Release Candidate / Ready for Manual Testing (not production-ready)"*.
- Dikoreksi di T7B (disetujui) lewat `build.js`, bukan dengan mengedit artefak.
- Hanya build default (stage T2c) yang memakai label ini. Varian diagnostik T5 (`52c357dc…`) dan T2b (`b68a05af…`) tetap memakai label lama, jadi checksum keduanya tidak berubah.
- Riwayat: di T7A baris ini masih "MCFITUR-31 T2c intermediate build — NOT a release candidate".

## 1. Perbaikan yang disertakan

| Tugas | Isi | Yang dirasakan pengguna |
|---|---|---|
| **T1** (F2a) | Penulisan KV untuk data penting yang hanya ada di KV (`proj:`, `projidx`, `projinv:`, `projtrash`, `pjreg:`, `daftar:`/`daftaridx`, `accreq:`/`accreqidx`, `aksesreq:`/`aksesreqidx`, `vrep:`/`vrepidx`) tidak lagi gagal diam-diam. Gagal simpan menghasilkan 503 dengan pesan jelas. Pencatatan `errors` dilewati saat KV gagal. | Tidak ada lagi "berhasil" palsu. |
| **T2** (F2b) | Operasi multi-kunci punya urutan tulis yang aman: rekaman dulu, lalu indeks. Reset undangan membuat token baru lebih dulu. Hapus/pulihkan proyek aman diulang. Keputusan akses disimpan sebelum `access_cfg`. Notifikasi yang gagal tidak membatalkan keberhasilan. Kegagalan sebagian dilaporkan jujur dengan `partial:true` atau `warnings`. | Pesan "sudah tersimpan, tetapi…" dan larangan kirim ulang. |
| **F15** | Kegagalan tulis `seen:` tertangkap dan tidak menimbulkan error. | — |
| **T3** (F2c) | Frontend jujur soal hasil: partial, unknown (koneksi putus pada request non-GET), dan warnings. Tidak ada kirim ganda. Pesan penting tetap tampil sampai ditutup. Isian formulir dipertahankan. Halaman `/s/<kode>` menampilkan 503 bila gagal simpan. | Pesan tetap tampil, tombol terkunci saat hasil belum pasti. |
| **T4** (F1, opsi A) | Presence dimatikan (`MC31_PRESENCE = !1`): nol operasi KV `mc19_online`. Ping tetap berjalan (badge, survei, Zoom). Respons ping menambah `presenceOff: true`. | Kartu **Sedang online** menampilkan "Fitur status online dinonaktifkan sementara." |
| **T5** (F4) | Siklus sesi: 401 pertama menghentikan semua timer satu kali dan menampilkan landing satu kali. Respons basi dibuang. Ping tidak tumpang-tindih. Logout menghentikan polling. | Tidak ada request berulang setelah sesi berakhir. |
| **T2b + T2c** | Penulisan strict memakai pembacaan strict (`mc31MS`). Bila data tidak bisa dibaca atau formatnya rusak, perubahan dibatalkan (503) supaya data lama tidak tertimpa. Pembacaan indeks dipindah ke awal. **T2b hanya sah bersama T2c.** | "Data belum bisa dibaca… Tidak ada perubahan yang disimpan." |

### Pesan baru untuk pengguna (teks persis ada di `alat-uji/mcfitur31/build.js`)
- **STRICT**: "Data belum tersimpan karena penyimpanan sedang sibuk atau kuota harian penuh. Muat ulang halaman untuk memeriksa…"
- **PARTIAL**: "Data sudah tersimpan, tetapi belum tercatat lengkap di daftar… Jangan kirim ulang…"
- **DELETE/RESTORE PARTIAL**: "…Tekan Hapus/Pulihkan sekali lagi setelah beberapa menit (aman diulang)."
- **RESTORE_WARN**: "Proyek sudah dipulihkan. Catatan lama di Sampah belum terhapus; ini tidak memengaruhi proyek."
- **ACCESS_PARTIAL**: "Keputusan sudah tersimpan sebagai Disetujui, tetapi hak akses halaman belum berhasil diterapkan… Jangan setujui ulang…"
- **JOIN_WARN**: "Keputusan pendaftaran sudah tersimpan, tetapi relawan belum berhasil ditambahkan ke sebagian proyek…"
- **UNKNOWN**: "Hasil belum bisa dipastikan karena koneksi terputus atau jawaban server tidak terbaca…"
- **SHARE_FAIL** (`/s/`): "Catatan belum tersimpan… Salin catatan Anda di bawah…"
- **READ_FAIL / READ_BAD**: "Data belum bisa dibaca…" / "Data tersimpan dalam format yang tidak dikenali…"
- **PRESENCE_OFF**: "Fitur status online dinonaktifkan sementara."

## 2. Yang TIDAK disertakan (terverifikasi tidak ada di build)
- Presence lewat Cache API. Teks `mc-cache.local`/`caches.default` yang ada di build adalah kode lama v30 (jumlah kemunculan sama, 2 = 2), bukan patch Cache API.
- F5: interval notif 2 menit dan ping 60 detik tidak berubah.
- F6: Hari H 20 detik dan forum 45 detik tidak berubah.
- F7: aset tetap `max-age=300`, tanpa versi.
- F8: tidak ada cache token Google.
- F16 (`daftar_ip`), F17, F18 (token `acara:`): tidak diubah.
- Desain ulang F3 (kunci per anggota) tidak ada. Penanganan F3 hanya operasional (runbook).
- Guard opsional T5 tidak ada.
- Tidak ada timeout global (`AbortController`).
- Tidak ada migrasi data, format kunci KV baru, endpoint baru, interval/retry baru, atau infrastruktur baru.

## 3. Kompatibilitas
- Autentikasi, OAuth, dan sesi 12 jam tidak berubah. Aturan otorisasi juga tidak berubah.
- ID database Notion, skema, dan Notion-Version tidak berubah (himpunan UUID identik dengan v30).
- Host Google dan Zoom tidak berubah (jumlah dan himpunan URL sama).
- API: field tambahan saja (`partial`, `warnings`, `joinFailed`, `presenceOff`). Kode status 503 baru muncul hanya saat KV gagal.
- `app.js` v30 yang masih ter-cache (≤5 menit) tetap berfungsi dengan server baru.
- Blob `index.html`, `app.css`, dan aset lain identik dengan v30. Hanya `app.js` yang berubah.

## 4. Keterbatasan yang diketahui
- KV tetap *eventually consistent*. Edit bersamaan pada proyek yang sama tetap *last-write-wins* (F3); ditangani oleh runbook `docs/ONBOARDING_RUNBOOK.md`.
- Menunggu 1–2 menit **tidak menjamin** konsistensi.
- Daftar baca-saja bisa tampil kosong bila KV gagal dibaca (tanpa pesan khusus).
- Cache daftar akses 120 detik per isolate.
- Persetujuan pendaftaran tidak membuat akun login.
- Tes otomatis memakai KV/Notion/Google/Zoom tiruan. **Belum ada uji browser nyata, uji produksi, atau uji konsistensi antarlokasi Cloudflare.**
- Sisa kuota harian produksi belum diverifikasi (lihat `RELEASE_CHECKLIST.md` bagian D).

## 5. Pengujian otomatis (T7A, build final)
- `baseline.mjs` 17/17
- `test.mjs` 170 lulus / 0 gagal / 9 dilewati
- `test-t3.mjs` 111/0/3
- `test-t4.mjs` 77/0/2
- `test-t5.mjs` 83/0/3
- `test-t2b.mjs` 76/0/3
- `test-t2c.mjs` 111/0/3, ditambah 3 item MANUAL
- `f19-measure.mjs` OK
- `run-draft-isolated.mjs` 37/0 ×2, deterministik

Total **645 lulus, 0 gagal, 23 dilewati** (semuanya beralasan: lingkup ditunda, atau butuh browser/produksi). Detail ada di `docs/PROGRESS.md` bagian T7A.

**T7B (RC dengan header terkoreksi, `6ef74713…`):**
- Guard lama "tidak boleh ada RC di repo" diganti dengan guard isolasi bersama (`alat-uji/mcfitur31/rc-guard.mjs`, 4 cek per suite).
- Hasil per suite (lulus / gagal / dilewati):

  | Suite | Hasil |
  |---|---|
  | `baseline.mjs` | 20/20 |
  | `test.mjs` | 173 / 0 / 9 |
  | `test-t3.mjs` | 114 / 0 / 3 |
  | `test-t4.mjs` | 80 / 0 / 2 |
  | `test-t5.mjs` | 86 / 0 / 3 |
  | `test-t2b.mjs` | 79 / 0 / 3 |
  | `test-t2c.mjs` | 114 / 0 / 3 |
  | `f19-measure.mjs` | OK |
  | `run-draft-isolated.mjs` | 37/0 ×2, deterministik, isolasi 4/4 |

- Total **666 lulus, 0 gagal, 23 dilewati**: +3 per suite = 4 cek baru dikurangi 1 cek lama.
- Checksum dan mtime RC tidak berubah oleh suite mana pun, dan tidak ada sisa folder temp.

**Gerbang final T7B.4** (RC `6ef74713…`, 6 Des 2026): diulang dengan hasil identik.
- 666 lulus / 0 gagal / 23 dilewati, draf 37/0 ×2, isolasi 4/4 di 8 suite.
- 3 build identik dengan RC; `node --check` OK; `app.js` ter-parse.
- Varian T5/T2b tetap; v30 `40b42e2b…` tetap.

## 6. Rollback
1. Cloudflare → Workers → Deployments → `c70a08b2` → **Rollback**, atau tempel ulang `worker-v2-MCFITUR-30.js` → Deploy → hard refresh.
2. Tidak perlu migrasi. Format kunci KV sama, jadi data kompatibel dua arah.
3. Rollback **tidak** mengembalikan data KV yang sudah ditulis, dan **tidak** menarik notifikasi atau email yang sudah terkirim.
4. Setelah rollback, presence kembali menulis `mc19_online`.

## 7. Langkah rilis
Ikuti `docs/RELEASE_CHECKLIST.md`, gerbang G1–G11. Deploy **hanya** dengan persetujuan eksplisit.

Jalur dipercepat (T7B.4):
1. verifikasi produksi oleh pemilik (F1–F2);
2. commit Git atas persetujuan (F3);
3. go/no-go dan deploy manual (F4);
4. smoke test produksi (F5);
5. keputusan rollback (F6);
6. pemantauan (F7).

## 8. Draf pembaruan Notion (BELUM dilakukan)

### 8a. Peta Fitur (`42a66c0568f881b5aa57f7c38fbfcb10`) → tabel 🆕 Riwayat Perubahan, baris paling atas
| Versi | Tanggal | Ringkasan | Menu/lokasi | Status |
|---|---|---|---|---|
| MCFITUR-31 | 6 Des 2026 | Stabilisasi onboarding:<br>• simpan data penting tidak lagi gagal diam-diam;<br>• pesan jujur bila tersimpan sebagian atau hasil belum pasti;<br>• tidak ada kirim ganda;<br>• status "Sedang online" dinonaktifkan sementara (hemat kuota KV);<br>• polling berhenti saat sesi berakhir. | Beranda (kartu Sedang online), Proyek (Tim, Forum, Tugas, Bagikan & undang, Hapus/Pulihkan), Pendaftaran Anggota, Request Akun, Permintaan Akses, Proyek Relawan, link berbagi `/s/` | Siap Dites |

Bagian 📋 Daftar menu website: tidak ada menu baru atau tempat data baru, jadi tidak perlu diubah.

### 8b. Permintaan Fitur (`collection://42a66c05-68f8-81a5-bc84-000b85203f23`) → satu record baru
- **Judul Fitur:** MCFITUR-31 — Stabilisasi penyimpanan & sesi untuk onboarding relawan
- **Ringkasan:**
  - Data penting yang gagal disimpan kini dilaporkan; tidak ada lagi "berhasil" palsu.
  - Tersimpan sebagian dilaporkan jujur.
  - Kirim ganda dicegah.
  - Status online dinonaktifkan sementara.
  - Polling berhenti saat sesi berakhir.
- **Jenis:** Perbaikan (atau Bug, sesuai opsi yang ada di database)
- **Prioritas:** Tinggi
- **Status:** **Siap Dites**
- **Menu Terkait:** Program & Kajian; Volunteer; Koordinator; Login & Akses (pakai nilai yang sudah ada saja)
- **Untuk Siapa:** Semua pengguna (Koordinator, Staff, Volunteer)
- **ID Fitur:** MC-K03 (Proyek), MC-A06 (bila sesuai). Cocokkan dengan ID di Peta Fitur.
- **Link Halaman:** https://dashboard.muamalahcircle.my.id
- **Versi Rilis:** MCFITUR-31
- **Catatan Teknis:**
  - `worker-v2-MCFITUR-31.js`, sha256 `6ef74713…` (RC T7B; sebelumnya `e3ca1bba…`, beda hanya header)
  - Tugas T1, T2, T3, T4 (presence off), T5, F15, T2b+T2c
  - Rollback ke `c70a08b2` / MCFITUR-30
  - Tes otomatis 666/0 (T7B). Uji manual dan verifikasi kuota belum dilakukan.

Status diubah menjadi **Live** hanya setelah pemilik mengonfirmasi deploy produksi berhasil.

## 9. Adendum produksi (ditambahkan 6 Des 2026, MCFITUR-32 R0)

Bagian di atas adalah catatan rilis historis dan **tidak diubah**. Adendum ini mencatat fakta sesudahnya.

| | |
|---|---|
| Status | **Ter-deploy di production menurut laporan pemilik.** |
| Smoke test produksi | 15 lulus / 0 gagal (dilaporkan pemilik; rinciannya tidak tersimpan di repo) |
| Tanggal deploy | **tidak tercatat** |
| ID deployment / versi Cloudflare | **tidak tercatat** |
| Artefak di repo | `worker-v2-MCFITUR-31.js`, blob git = sha256 `6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0`, 1.362.976 byte (diverifikasi ulang 6 Des 2026) |
| Kesamaan artefak ter-deploy = artefak repo | **belum diverifikasi independen** (tidak ada akses ke Cloudflare) |
| Rollback | tetap: `worker-v2-MCFITUR-30.js` (sha256 `40b42e2b…`) atau Cloudflare → Deployments → versi MCFITUR-30 (`c70a08b2`, dicatat sebelum rilis) |
| Notion (Peta Fitur, Permintaan Fitur) | **belum diperbarui**; draf ada di bagian 8. Perubahan status ke *Live* adalah langkah terpisah. |
| Pemantauan pasca-deploy | belum ada laporan metrik KV/Worker sesudah deploy di repo |

Catatan line ending: sebelum 6 Des 2026 salinan kerja file ini dan artefak berformat CRLF karena `core.autocrlf=true` (konfigurasi Git sistem), sehingga sha256 di disk berbeda dari nilai di atas walaupun isinya sama. Sejak MCFITUR-32 R0, `.gitattributes` memaksa LF, dan salinan kerja artefak cocok dengan sha256 yang didokumentasikan.
