# REC-01 — Review artefak frontend (Fn) untuk persetujuan manusia

Status: **MENUNGGU REVIEW DAN PERSETUJUAN OWNER**. Dokumen ini adalah bahan review, bukan persetujuan. Claude tidak menyetujui
digest, divergence, atau pin apa pun.

## 1. Identitas

| Tahap | Commit | Fn terdekode (sha256) |
|---|---|---|
| Disetujui terakhir (`reviewedAssets.Fn`, MCFITUR-36-PHASE-3-RECONSTRUCTION-OWNER-APPROVAL) | `cc34fcd` (REL-01, dibawa PR #43) | `b3bfd8d05701d545ca0afd198e0136ecf609b636569b8a291597b7af9accf5aa` |
| Baseline `development` | `b669ede` (PR #62) | `3163cad5adfa879febdca8584d29cb49ff59f855b0d31913e887e2df6f5bf28c` |
| Kandidat REC-01 final | worktree `fix/rec-01-development-baseline` | `836be894fad43c7c2615c85cdbeb4b4665d144baab56b55c1b20386554233349` |
| Worker kandidat | `dist/worker.js` | `eb1f9fe9d8bb14dfee95ca078807d0a71e6d6dfa08e4794af3f46437ebff12fb`, 1.471.641 byte, 40 fragmen |

## 2. Cara review dibuat (dapat direproduksi, read-only)

`node alat-uji/rec01/fn-review.mjs --out tmp/rec01-fn-review` men-decode fragmen Fn di setiap commit lewat `git show`,
memecah app.js per pernyataan (setelah `;` dan `}`), lalu:
- menulis diff bersih per PR (`merge^1 → merge`) ke `tmp/rec01-fn-review/fn-diffs/`;
- mengatribusikan setiap pernyataan yang berubah ke commit non-merge;
- memeriksa setiap pernyataan fitur masih ada, atau diganti oleh commit sesudahnya.

Semua diff lengkap ada di folder keluaran itu. Diff tidak disalin ke repo karena ukurannya ±460 KB dan bisa dibuat ulang
secara deterministik.

**Hasil (dijalankan Claude 15-12-2026, exit 0):**
- Fn yang disetujui → development: **+2.043 / −271 pernyataan**.
- **Semuanya teratribusi** ke 14 commit fitur non-merge; **0 perubahan yang hanya berasal dari resolusi merge**.
- 21 pernyataan fitur sudah tidak ada lagi. Semuanya **diganti oleh commit fitur sesudahnya**, misalnya MCFITUR-43 direvisi
  oleh #52, dan menu event #61 oleh #62. **Tidak ada yang hilang tanpa penjelasan.**
- Untuk setiap PR, Fn hasil merge = Fn ujung branch PR (kecuali #57, lihat di bawah).

## 3. Perubahan per PR (efek bersih pada `development`)

| PR | Commit fitur | Fitur | Pernyataan | Catatan sensitif |
|---|---|---|---|---|
| #43/#45/#47/#49 | — | REL-01 (sudah disetujui), ARCH-02/02A, panduan kolaborasi | 0 | Fn tidak berubah |
| #51 | `d6d21bc` | MCFITUR-43 popup check-in/out harian wajib | +113/−7 | timer +1: loop DOM `setTimeout(go,1500)` menunggu survei `#mc19sv` tertutup, tanpa request; `localStorage` `mc43_ci` (email + tanggal + status, perangkat pengguna sendiri) |
| #52 | `c956529` | pengaturan popup check-in, aturan poin | +98/−35 | endpoint `kendali/checkin`; label peran di pengaturan |
| #53 | `5364d4c` | redesain halaman Feedback | +239/−49 | timer +2: debounce pencarian, fokus input |
| #54 | `8a688c3` | relawan per proyek di Struktur & "Lihat sebagai" | +326/−37 | `sessionStorage` `mc_viewas` (sudah ada sebelumnya), pengelompokan peran untuk tampilan; endpoint `projects` |
| #55 | `f9c2784` | MCFITUR-46 Kalender Kegiatan & Program Kerja (SPPA) | +457/−2 | **listener +4** (lokasi MCFITUR-46, proposal B); endpoint `mc46/sppa`; `isK` hanya mengatur tampilan field divisi |
| #56 | `2aed717` | perbaikan kirim feedback [MC-B03] | +2/−1 | — |
| #57 | `d472e6a` | MCFITUR-47 lembar kerja relawan | **merge korup** | Fn hasil merge #57 tidak bisa di-decode. Fiturnya masuk lewat #58, korupsinya diperbaiki #63 |
| #58 | `9e2b2c4` (+`d472e6a`) | MCFITUR-48 Drive proyek + isi MCFITUR-47 | +356/−111 (vs state terakhir yang bisa di-decode) | `writeGuard −2`: modal laporan lama `#vrep33` dihapus sengaja (T3-15, proposal A); rute relawan `#/v/kerja` |
| #63 | `19a82f3` | perbaikan semantik Fn rusak akibat merge #57/#58 | +2/−1 | menerapkan ulang perbaikan MC-B03 (#56) yang hilang karena merge #57/#58; perubahan bersihnya **identik** dengan diff #56 (hanya offset baris berbeda) |
| #59 | `bf3a8c7` | peserta rapat proyek (dikelompokkan, dapat dicari) | +79/−20 | — |
| #60 | `52f0f3c` | rapat proyek di halaman Rapat & Agenda relawan | +126/−3 | perubahan rute relawan (dari #57) |
| #61 | `34b5d4d` | tab Event proyek + halaman publik | +323/−27 | `innerHTML` bertambah (template HTML; nilai tampilan memakai `r()` escape yang sudah ada — perlu cek manual) |
| #62 | `98b6241`, `d24cc41` | aturan tiket, banner event di landing | +191/−11 | — |
| REC-01 | worktree | proteksi submit SPPA (`mc46Form`) | +5/−3 | lihat §5 |

## 4. Area keamanan dan sumber daya (gabungan Fn yang disetujui → kandidat)

| Area | Hasil |
|---|---|
| Sesi/autentikasi (`mc31Out`, `$.me=null`, `/api/me`, `auth/`) | **tidak berubah** (+0/−0) |
| Pemeriksaan peran di frontend | +75/−42. Semuanya untuk tampilan dan routing (misalnya `$.me.letter==="V"` → `#/v/kerja`, pengelompokan Koordinator/PIC/Staff/Volunteer). Otorisasi tetap di backend; backend SPPA tidak berubah aturannya (tes B11–B16) |
| Listener | +4 bersih: tepat empat lokasi MCFITUR-46. `contextmenu` Drive hanya berpindah posisi (teks identik dihapus lalu ditambah) |
| Timer | +3 `setTimeout` (§3 #51, #53); **tidak ada `setInterval` baru**; polling MCFITUR-36 tidak berubah |
| Storage | `localStorage` `mc43_ci` (baru, #51/#52); `sessionStorage` `mc_viewas` (#54) |
| Endpoint baru | `checkin/mine`, `kendali/checkin`, `mc25/mine`, `mc46/sppa`, `projects`, `tasks/mine` |
| Endpoint hilang | `vol/report` dari modal lama (#57). Handler dorman `#vrf` masih ada, tidak terjangkau; REC-01 tidak menghapusnya |
| Notifikasi | tidak ada perubahan pada polling notifikasi (`$.notifTimer` 12e4) maupun ping presence |

Yang perlu diperiksa manusia, karena tidak bisa dipastikan oleh alat:
1. Template HTML baru (#61, #62, #55) meng-escape semua data pengguna.
2. Data `mc43_ci` di `localStorage` (email pengguna sendiri) bisa diterima.
3. Loop `setTimeout(go,1500)` di #51 tidak berjalan tanpa akhir bila `#mc19sv` tidak pernah ditutup (hanya cek DOM, tanpa request).

## 5. Diff REC-01 (development → kandidat), lengkap

```diff
-  try{await T(ed?"mc46/sppa/"+encodeURIComponent(row.id):"mc46/sppa",{method:ed?"PATCH":"POST",body}
+ if(mc31Busy(btn))return;
+  try{const res=await T(ed?"mc46/sppa/"+encodeURIComponent(row.id):"mc46/sppa",{method:ed?"PATCH":"POST",body}
+ if(!res||res.ok!==!0||!res.program)throw mc31UnkErr();
-catch(err){K(btn,!1);
-y(err.message,"err")}
+catch(err){err&&err.data&&err.data.unknown===!0&&!err.partial&&(err.unknown=!0);
+mc31Fail(err,btn)}
```

Tidak ada perubahan Fn lain di REC-01. Backend REC-01 (fragmen 04 dan 24) bukan bagian digest Fn; ringkasannya ada di
`docs/REC-01-DEVELOPMENT-RECOVERY.md` §5.

## 6. Keputusan yang diminta dari owner

1. Menyetujui atau menolak digest Fn `836be894…` sebagai pengganti `b3bfd8d0…`, beserta isi §3–§5.
2. Bila setuju, owner menulis sendiri referensi persetujuannya di `docs/rec01-approvals/1-reviewedAssets-Fn.diff`
   (kolom `approval` sengaja kosong; tanpa diisi, deklarasi ditolak validator).

## 7. Pembaruan 15-12-2026: hasil cek tiga hal di §4

1. **Escape template (#55, #61, #62):** semua interpolasi data melewati `r()`/`k()` (escape `& < > " '`) dan `Z()`
   (whitelist skema URL). Angka dinormalisasi backend. Tidak ada XSS terverifikasi. Pemindaiannya heuristik, jadi review
   manusia tetap dianjurkan.
2. **`mc43_ci`:** dibaca hanya untuk email dan tanggal yang cocok, jadi pergantian akun aman. Tidak dihapus saat logout,
   sehingga email terakhir tertinggal di perangkat (risiko privasi rendah).
3. **Loop `setTimeout(go,1500)`:** berhenti setelah survei ditutup dan tidak mengirim request selama berjalan. Saat sesi
   berakhir, loop memanggil `pn(!1)` satu kali. Akibatnya bisa ada ≤1 `GET sambutan` dan TypeError di konsol (defect
   minor, terverifikasi statis). Rinciannya di `docs/REC-01-DEVELOPMENT-RECOVERY.md` §14.
