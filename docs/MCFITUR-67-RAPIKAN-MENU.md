# MCFITUR-67 — Merapikan menu samping untuk semua peran [MC-NAV]

Status: **Ready for Testing** (belum di-commit, belum di-deploy). Branch `feature/mcfitur-67-rapikan-menu` dari `development` `83d7fe5`, berisi juga salinan MCFITUR-66 (pagination) yang belum di-commit di branch-nya sendiri.
Rencana disetujui pemilik 25 Des 2026 di thread proyek.

## Perubahan

- Urutan kategori pengurus: Kerja Saya, Rapat & Laporan, Divisi, Program & Keuangan, Anggota (Koordinator), File & Panduan, Bantuan, Pengelola Website (awalnya tertutup). Volunteer: Kerja Saya, Tim & Panduan, (Akses tambahan), Bantuan.
- Nama: Request Akun menjadi Pinjam Akun Komunitas (juga judul halaman), Panduan menjadi Panduan Website; Volunteer: Dashboard menjadi Beranda, Project menjadi Proyek.
- `mc67Menu` di `Fn` hanya mengubah kategori, urutan, ikon, dan nama. Hak akses, link, dan kode fitur tetap. Nama/ikon dari Pusat Kendali tetap menang.
- Kategori di Pusat Kendali dan /admin (Menu & Fitur, Hak Akses) disamakan; daftar kuncinya tidak berubah.
- Popup "Yang baru" dan label versi: MCFITUR-67.

## Dampak

Tidak ada request, KV, Notion, atau timer baru (dari kode).

## Pengujian (data contoh)

- `alat-uji/mcfitur67/test-menu-rapi.mjs --mutants`: semua cek lulus, 9/9 mutan terdeteksi, 10 profil peran.
- 32/32 suite fitur, tes unit 37/37.
- `verify-all` di Mac ini (Track H dan A dijalankan terpisah pada salinan): 8 PASS, 7 FAIL (H1, H2, H3, H4, A4, A8, A9). Tahap dan isi kegagalannya sama dengan MCFITUR-66.
- Suite mcfitur64 mendapat stub untuk fungsi menu baru; ceknya tidak diubah.
- Browser lokal: Koordinator (desktop) dan anggota relawan (375 px). PIC, Staff, Bendahara, Pembina hanya diuji lewat suite. Halaman /admin belum dibuka di browser. Belum: data asli, HP asli, CI hosted.

## Menunggu persetujuan pemilik

- Digest `Fn`: `a10aafae914415602f900253d3a89b7c1788529d9f1a5428e0e93c1e9acbf4f7`; pin esbuild; commit, push, PR; penggabungan dan pemasangan. MCFITUR-66 sebaiknya digabung lebih dulu.
- Suite 67 belum didaftarkan di `scripts/run-feature-suites.mjs`.

## Rollback

Deploy ulang versi Cloudflare sebelumnya. Tidak ada data yang perlu dikembalikan.

## Teks untuk Notion (belum dimasukkan)

- Riwayat Perubahan: "25 Des 2026 — MCFITUR-67: menu samping dirapikan per kategori untuk semua peran."
- Permintaan Fitur: "Rapikan menu semua peran"; Status **Siap Dites**; Menu Terkait "Lainnya"; Versi Rilis MCFITUR-67.
