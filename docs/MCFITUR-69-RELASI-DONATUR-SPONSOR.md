# MCFITUR-69 — Relasi Donatur & Sponsor [MC-K06]

Tanggal: 30 Desember 2026. Status: selesai diuji lokal; branch `feature/mcfitur-69-relasi-donatur-sponsor`; deploy dilakukan pemilik. Basis: `83d7fe5` + MCFITUR-66, 67, 68, digabung dengan MCFITUR-70 (semuanya masuk branch ini). Label versi website: MCFITUR-70.

## Hasil

- Menu baru **Relasi Donatur & Sponsor** (`#/relasi`) dengan dua tabel: Donatur dan Sponsor.
- Yang bisa membuka: semua yang lolos `isFinance` (Koordinator, Bendahara, PIC dan Staff Finance & Business Development). Hapus: sama, tanpa Staff.
- Kolom: nama lengkap owner, nama usaha, bidang usaha, logo (opsional), no. HP/WhatsApp, provinsi, kabupaten/kota, sumber, kelas CORe ISEC, status kontak, penanggung jawab.
- Sumber: Eksternal, AKBS (dengan kelas), atau pilihan baru yang ditambah dari form.
- Tombol Chat WA membuka `https://wa.me/<nomor>` tanpa pesan bawaan.
- Tabel dibagi per 10/25/50 baris di server, dengan pencarian ke semua halaman. Maksimal 3.000 data terbaru dimuat per tabel.
- Impor Excel/CSV: 20 baris per permintaan, maksimal 1.000 baris per file. Owner + usaha yang sudah ada dilewati.
- Ekspor Excel: setiap ekspor perlu izin sendiri dari akun Koordinator (keputusan pemilik, 30 Desember 2026). Izin berlaku untuk satu orang, satu tabel, satu kali. Koordinator juga harus mengajukan, tetapi boleh menyetujui permintaannya sendiri; semuanya tercatat.

## Penyimpanan

- Dua database Notion di halaman Pengajuan & Keuangan: "Database Donatur" dan "Database Sponsor". Dibuat sekali saat Koordinator menekan **Siapkan database** di website. Belum ada yang dibuat di Notion.
- KV: `mc69_db` (id database) dan `mc69_izin` (100 permintaan ekspor terakhir).

## Batas

- Orang yang bisa membuka tabel tetap bisa menyalin isinya secara manual, dan orang yang punya akses langsung ke database di Notion bisa mengekspor dari Notion.
- KV tidak langsung sinkron antar lokasi. Dua ekspor yang ditekan pada detik yang sama dengan izin yang sama secara teori bisa lolos dua-duanya.

## Pengujian

- `alat-uji/mcfitur69/test-relasi.mjs`: 86/86 pemeriksaan, 17/17 mutan terdeteksi.
- 30 suite wajib + mcfitur66 sampai 70: 35/35 lulus pada versi gabungan (dijalankan langsung satu per satu, karena `run-feature-suites.mjs` mensyaratkan `verify-all` lulus penuh). Tes unit 37/37.
- `mcfitur67/test-menu-rapi.mjs`: jumlah menu Pusat Kendali diubah dari 40 ke 41 karena ada satu menu baru.
- `verify-all`: 8 PASS, 7 FAIL (H1, H2, H3, H4, A4, A8, A9), tahap yang sama dengan salinan MCFITUR-68 yang dijalankan dengan cara yang sama. Keduanya dijalankan di salinan tanpa `.git`.
- Browser dengan data palsu (`alat-uji/mcfitur69/local-server.mjs`): tambah data, impor .xlsx, minta izin, setujui, unduh, tampilan komputer dan ponsel. Unggah logo hanya diuji di server tiruan. Belum diuji dengan Notion asli.

## Menunggu persetujuan pemilik

- Digest `Fn` `654db31141a1169ad91ca7885fed90a260f3fc2ed01e81e96015122aa905bab9`, titik panggilan baru di `Fn`, dan pin esbuild. Tidak ada registry yang diubah.
- Worker: 1.575.733 byte, sha256 `246452e9bd7510b432464871880650a7c425b8ed963bb68d0cbcbfd54cd050e6`.

## Rollback

Kembalikan deployment sebelumnya di Cloudflare. Database Notion dan dua kunci KV tidak dipakai fitur lain, jadi boleh dibiarkan.

## Remediasi PR #135 (1 Januari 2027)

Branch `fix/pr135-remediation` dari `772c900`; branch asli tidak diubah.

- **Izin ekspor terpakai ulang:** status "dipakai" hanya ada di satu daftar KV bersama. Penulisan lain pada saat yang sama bisa mengembalikannya menjadi "disetujui". Kini pemakaian juga dicatat di kunci sendiri, `mc69_pakai:<id izin>`, dan daftar yang tertimpa diperbaiki otomatis.
- **Dua ekspor bersamaan:** ditolak bila ditangani proses Worker yang sama. KV tidak punya tulis atomik, jadi dua proses berbeda dalam sekitar 60 detik secara teori masih bisa lolos. Penutupan penuh menunggu D1.
- **Tampilan database umum** kini ditolak untuk semua peran, bukan hanya Koordinator. Sebelumnya peran lain bisa membukanya bila halaman induknya di Notion terbuka untuk mereka.
- **Tes:** `--mutants` tidak pernah memuat mutan di Windows (path `C:\`), jadi hasilnya tidak berarti di sana. Sudah diperbaiki: 95/95 pemeriksaan, 21/21 mutan.
- **Dampak kuota:** +1 baca dan +1 tulis KV per ekspor; +1 baca KV per tampilan database umum untuk selain Koordinator.
- **Batas impor:** mendekati 3.000 baris, satu permintaan impor bisa mencapai batas 50 subrequest Workers Free (30 baca + 20 tulis).

Usulan 15 titik panggilan: `docs/mcfitur69-approvals/AP-B-callsite-proposal.json` (belum disetujui, belum diterapkan). Digest `Fn` tetap `654db311…`; Worker berubah menjadi 1.576.968 byte `aef7c875adb33056f8acf6904b3213f1cb1027774fa2ca53574028ce21e21431`.
