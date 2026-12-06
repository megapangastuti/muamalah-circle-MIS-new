I've finished the read-only inspection. Nothing was modified, installed, committed, or deployed. Below is the full assessment.

---

Asesmen Arsitektur & Engineering Pasca-Stabilisasi — MIS Muamalah Circle

Status: Analysis Completed → Waiting for Approval

Cara membaca rujukan:

- W:n = baris worker-v2-MCFITUR-31.js (salinan kerja, 16.790 baris).
- app.js = blob Fn hasil ekstraksi di alat-uji/mcfitur31/work/Fn.txt (dari v30).
- [T] = terkonfirmasi dari kode. [U] = hasil uji mock yang sudah tercatat di PROGRESS.md. [E] = estimasi. [H] = hipotesis yang perlu diukur.

---

1. Ringkasan eksekutif

1. Sumber kebenaran aplikasi saat ini adalah artefak build, bukan kode sumber. [T]
   - worker-v2-MCFITUR-31.js adalah keluaran bundler lama: nama minify (Fo, Zo, ke), export { Hc as default }, dan objek dependensi {json, deny, isK, …} yang dioper ke tiap handler (W:14068).
   - Sumber modular aslinya sudah tidak ada. MCFITUR-31 sendiri dibangun lewat patch teks (alat-uji/mcfitur31/build.js, replaceOnce).
   - Kabar baiknya: sambungan modul lama masih kelihatan. Ada sekitar 12 kelompok handler (os, ms, ss, ws, Rs, Es, Ps, zs, Hs, Qs, Fs, Go) yang menerima dependensi lewat parameter. Ini titik ekstraksi alami.
1. Penghambat utama modularisasi bukan ukuran file, tetapi state global yang dimutasi saat runtime. [T]
   - mcKApply → mcKReplace (W:15907–15971) menulis ulang variabel modul (ht, Pe, bt, Ee, …) lewat pasangan getter/setter, lalu menelusuri objek konfigurasi (ee, q, …) dan mengganti string ID di dalamnya.
   - mcAApply memutasi ee, si, dan ri (W:16276).
   - Binding hasil import di ES module bersifat read-only. Jadi pola ini harus diganti dengan registry konfigurasi sebelum modul bisa dipisah dengan aman.
1. Risiko kuota terbesar berikutnya adalah fan-out notifikasi forum, bukan presence. [T + E]
   - Setiap pesan forum memberi notifikasi ke semua anggota lain (rest, W:6236).
   - Q() memproses penerima satu per satu secara berurutan dengan pola baca-ubah-tulis notif:<email> (W:6386–6403), lalu menambah push (yi) dan email/digest (Xn) per penerima.
   - Proyek 28 orang: ≥27 tulis KV per pesan. Sekitar 37 pesan saja sudah menghabiskan batas gratis 1.000 tulis/hari.
   - Setelah kuota habis, penulisan strict T1 akan menolak simpan proyek (503). Data aman, tetapi aplikasi macet.
1. F3 tidak bisa diselesaikan dengan andal di atas KV saja. [T]
   - Satu dokumen proj:<id> menyimpan anggota, tugas, forum (≤300 pesan), rapat, acara, dan joinReq. Setiap mutasi menulis ulang seluruh dokumen (W:5713–5723, W:6230–6232).
   - Solusi yang benar butuh penulisan yang diserialkan (Durable Object) atau rekaman independen (Notion). Keduanya butuh persetujuan.
1. Rekomendasi arsitektur: modular monolith berbasis fitur, dengan Clean Architecture selektif (hanya untuk projects, access/auth, notifications).
   - Ini sebagian sejalan dengan preferensi Anda, tetapi tidak seragam di semua modul.
   - Tanpa framework, tanpa Hono. Tetap JavaScript + JSDoc dulu.
   - Hasil akhirnya tetap satu file yang bisa ditempel di Cloudflare.
1. Tugas pertama yang disarankan: identity build. Pecah artefak menjadi berkas sumber tanpa mengubah satu byte pun, lalu buktikan build menghasilkan sha256 yang identik dengan RC 6ef74713…. Tanpa dependensi baru dan tanpa perubahan alur deploy.

---

2. Asesmen arsitektur saat ini

2.0 Verifikasi repositori

┌─────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Item │ Temuan │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Lokasi repo │ notion-setup/ (bukan root folder proyek) │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Branch / HEAD │ refactor/structure @ 3e86fa3, sama dengan main dan development (merge PR #1 dan #2) │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Perubahan lokal │ hanya docs/POST_STABILIZATION_ASSESSMENT_PROMPT.md (untracked) │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Artefak di │ worker-v2-MCFITUR-31.js = 1.362.976 byte LF. Cocok dengan RC 6ef74713… di release notes │
│ index git │ │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Salinan kerja │ 1.379.766 byte, CRLF (git ls-files --eol → i/lf w/crlf). Tidak ada .gitattributes. Sha256 salinan kerja tidak sama │
│ │ dengan yang didokumentasikan │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Dependensi root │ tidak ada package.json, wrangler.\*, src/, public/, atau CI │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Tes │ alat-uji/mcfitur31/: 8 suite (±6.100 baris) dengan runner buatan sendiri, Node murni, tanpa dependensi │
├─────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Wrangler │ alat-uji/local-dev/: wrangler@4.171.0 ter-install. Script dev/smoke merujuk prepare.mjs/smoke.mjs yang tidak ada. │
│ tertunda │ Postinstall workerd belum diizinkan (menurut PROGRESS). Tidak dijalankan │
└─────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘

Dokumentasi yang bertentangan dengan repo [T]:

┌───────────────────────┬──────────────────────────────────────────────────────────┬───────────────────────────────────────────────────┐
│ Dokumen │ Isi dokumen │ Kenyataan di repo │
├───────────────────────┼──────────────────────────────────────────────────────────┼───────────────────────────────────────────────────┤
│ README │ "versi terbaru = MCFITUR-30", "tidak ada repo git" │ git ada, v31 sudah dirilis │
├───────────────────────┼──────────────────────────────────────────────────────────┼───────────────────────────────────────────────────┤
│ README │ merujuk alat-uji/tools.py, patch30.py, ui2xsrv.mjs, │ tidak ada │
│ │ alat-uji/README.md │ │
├───────────────────────┼──────────────────────────────────────────────────────────┼───────────────────────────────────────────────────┤
│ CLAUDE.md §24 │ artefak terakhir MCFITUR-19 │ sudah lewat (v31) │
├───────────────────────┼──────────────────────────────────────────────────────────┼───────────────────────────────────────────────────┤
│ CLAUDE.md §26 │ ada folder video-launching/ │ tidak ada │
├───────────────────────┼──────────────────────────────────────────────────────────┼───────────────────────────────────────────────────┤
│ RELEASE_NOTES / │ "belum di-deploy" │ tidak mencatat deploy maupun smoke test 15/0 yang │
│ PROGRESS │ │ Anda laporkan │
└───────────────────────┴──────────────────────────────────────────────────────────┴───────────────────────────────────────────────────┘

2.1 Peta area utama

Area: Entry point
Lokasi (W:): 13258–13314
Fungsi penting: Hc.fetch, Hc.scheduled
Data / efek samping: membungkus env.MC_KV dengan Ui() (memutasi env), mcKApply di setiap request
Kopling & risiko: global
Cakupan tes: baik (handler sungguhan)
Kesulitan: rendah
────────────────────────────────────────
Area: Router
Lokasi (W:): Fo 13454–13798; Zo 14066–15601
Fungsi penting: rantai if + delegasi "kembalikan null untuk lanjut"
Data / efek samping: —
Kopling & risiko: Zo ±1.540 baris; urutan cabang bermakna
Cakupan tes: menengah
Kesulitan: sedang
────────────────────────────────────────
Area: Aset frontend
Lokasi (W:): blob 3004–3305; Na 3922
Fungsi penting: gzip+base64 → teks per isolate
Data / efek samping: app.js 1,2 MB, CSS 119 KB, index.html 1 KB, Hn 74 KB (basis pengetahuan HIRA, W:5473)
Kopling & risiko: max-age=300, tanpa versi
Cakupan tes: baik (blob identik)
Kesulitan: sedang
────────────────────────────────────────
Area: Autentikasi
Lokasi (W:): 2957–3003, en 15668, callback 13582–13619
Fungsi penting: cookie HMAC 12 jam (Vn/Gn)
Data / efek samping: importKey di setiap verifikasi
Kopling & risiko: tanpa pencabutan sesi; dicek ulang lewat daftar akses
Cakupan tes: menengah
Kesulitan: tinggi (sensitif)
────────────────────────────────────────
Area: Otorisasi
Lokasi (W:): Ei 10250, ba 11065, Os 11073, te/Oa/rs/mcPjCan
Fungsi penting: peran, super admin, Lihat sebagai, akses per proyek
Data / efek samping: ke() = query Notion penuh, cache isolate 120 dtk (W:12954)
Kopling & risiko: tersebar di banyak handler
Cakupan tes: sebagian
Kesulitan: tinggi
────────────────────────────────────────
Area: CSRF
Lokasi (W:): W:13637
Fungsi penting: header X-MC: 1 wajib untuk non-GET
Data / efek samping: —
Kopling & risiko: baik
Cakupan tes: ada
Kesulitan: —
────────────────────────────────────────
Area: Notion client
Lokasi (W:): Dt 644–748
Fungsi penting: call/cached/query/createPage
Data / efek samping: cache Pa (Map global, ≤2.000 entri)
Kopling & risiko: retry juga untuk POST; tanpa timeout; tanpa koalesensi
Cakupan tes: sebagian
Kesulitan: sedang
────────────────────────────────────────
Area: KV
Lokasi (W:): Ui 11422; M/mc31MS/U 6283–6329
Fungsi penting: cache isolate 30 dtk, skip-write, mode strict
Data / efek samping: Ea, Ht global
Kopling & risiko: dipanggil langsung dari logika bisnis di mana-mana
Cakupan tes: baik (T1–T2c)
Kesulitan: sedang
────────────────────────────────────────
Area: Proyek (KV)
Lokasi (W:): mcPj* 3997–4955; os 5442–6261
Fungsi penting: anggota, tugas, forum, rapat, acara, QR, sertifikat
Data / efek samping: proj:<id> = satu dokumen
Kopling & risiko: F3; handler, aturan, dan persistensi bercampur
Cakupan tes: baik untuk jalur kritis
Kesulitan: sangat tinggi
────────────────────────────────────────
Area: Notifikasi
Lokasi (W:): Q 6386, ve 6415, yi 3535, Xn 3342, Ze 1108
Fungsi penting: KV, push, Gmail, digest
Data / efek samping: baca-ubah-tulis per penerima, berurutan
Kopling & risiko: fan-out tanpa batas
Cakupan tes: sebagian
Kesulitan: sedang
────────────────────────────────────────
Area: Google
Lokasi (W:): Da 2418–2893; OAuth pi/xn/Ln 2376–2412
Fungsi penting: Drive, Calendar, Gmail
Data / efek samping: token cache per instance Da, dan Da dibuat di setiap request
Kopling & risiko: refresh token berulang
Cakupan tes: minim
Kesulitan: sedang
────────────────────────────────────────
Area: Zoom
Lokasi (W:): mi/Mn/Nn/\_t 2894–2956; mc20* 6498–6795
Fungsi penting: S2S OAuth, CRUD meeting, sinkron
Data / efek samping: token diminta di setiap panggilan
Kopling & risiko: —
Cakupan tes: minim
Kesulitan: rendah–sedang
────────────────────────────────────────
Area: Cron
Lokasi (W:): Hc.scheduled 13259; mc19Hourly 5430; mc20Hourly 6741; mcDeadline 16629; dr 15672; Oi 10423; xi 10460
Fungsi penting: per jam, harian, cadangan (cron lain)
Data / efek samping: KV, Notion, Gmail, Zoom, Drive
Kopling & risiko: perilaku bergantung pada string cron
Cakupan tes: sebagian (T4/T2c)
Kesulitan: sedang
────────────────────────────────────────
Area: Admin /admin
Lokasi (W:): mcA* / mcAdmin 16269–16628
Fungsi penting: PIN PBKDF2 100k, sesi admin_sess: di KV, rate limit
Data / efek samping: halaman inline (W:16264)
Kopling & risiko: terpisah dengan baik
Cakupan tes: sedikit
Kesulitan: rendah–sedang
────────────────────────────────────────
Area: Pusat Kendali
Lokasi (W:): mcK* 15907–16268
Fungsi penting: override ID database, snapshot, operator
Data / efek samping: memutasi konstanta global
Kopling & risiko: penghambat modularisasi
Cakupan tes: sedikit
Kesulitan: tinggi
────────────────────────────────────────
Area: Publik
Lokasi (W:): /daftar Ss 9497; /acara 4754–4874; /sertifikat; /berkas mc28Page 9351; /s/ Ys 12598
Fungsi penting: pendaftaran, presensi QR, sertifikat
Data / efek samping: KV strict
Kopling & risiko: —
Cakupan tes: sebagian
Kesulitan: sedang
────────────────────────────────────────
Area: Audit aktivitas
Lokasi (W:): $i 10348
Fungsi penting: createPage Notion per mutasi + login
Data / efek samping: Notion write
Kopling & risiko: baris audit bisa ganda (retry POST)
Cakupan tes: minim
Kesulitan: rendah
────────────────────────────────────────
Area: Warisan
Lokasi (W:): Repliz 11462–11884; PostgreSQL 10479, 15545; proyek36 zs 11885
Fungsi penting: —
Data / efek samping: —
Kopling & risiko: kode mati / nonaktif
Cakupan tes: —
Kesulitan: rendah (setelah verifikasi)

---

3. Utang teknis yang terkonfirmasi (berdasarkan dampak)

┌─────┬──────────────────────────────────────────┬──────────────────────────────────────┬──────────────────────────────────────────────┐
│ # │ Temuan [T] │ Bukti │ Dampak praktis │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ │ Artefak build menjadi sumber kebenaran; │ │ Setiap perubahan bergantung pada pencocokan │
│ D1 │ perubahan dikerjakan lewat patch teks │ build.js replaceOnce; nama minify │ string tepat. Review diff sulit. Kolisi nama │
│ │ │ │ pernah terjadi (README, MCFITUR-14d) │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ │ │ mcKVar 15907, mcKRoots 15931, │ Modul tidak bisa memakai import konstanta. │
│ D2 │ Konfigurasi global dimutasi saat runtime │ mcAApply 16276 │ Perilaku bergantung pada urutan mcKApply. │
│ │ │ │ Sulit diuji │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ │ │ │ Lost update (F3). Payload membesar (≤300 │
│ D3 │ Dokumen agregat proyek tunggal di KV │ 5713–5723, 6230 │ pesan + semua tugas). Setiap pesan forum │
│ │ │ │ menulis ulang seluruh proyek │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ D4 │ Fan-out notifikasi sinkron dan berurutan │ Q 6386; chat 6237–6257 │ Kuota tulis KV, latensi respons, risiko │
│ │ │ │ batas subrequest │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ D5 │ Notion client me-retry metode │ Dt 657–664: POST di-retry saat 5xx │ Halaman Notion bisa ganda (pengajuan, tugas, │
│ │ non-idempoten │ atau error jaringan │ audit). Melanggar CLAUDE.md §13 │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ D6 │ Token Google dan Zoom tidak dipakai │ Da 2418–2446 (cache per closure); mi │ +1 baca KV dan +1 subrequest per operasi │
│ │ ulang lintas request │ 2897 │ Google; +1 subrequest per operasi Zoom │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ D7 │ Akses infrastruktur langsung dari │ e.MC_KV.get("access_cfg") di Fo │ Kebijakan strict/cache bisa terlewati; │
│ │ handler │ 13667–13710, dan banyak lagi │ logika tidak bisa diuji tanpa env │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ D8 │ Tes terikat pada nama internal minify │ export { Vn as **sign, Ea as **Ea, M │ Setiap rename atau ekstraksi mematahkan tes │
│ │ │ as \_\_M … } (test-t2c 119, dll.) │ walaupun perilaku sama │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ D9 │ Validasi input ad-hoc │ contoh chat 6212–6219 │ Tidak ada skema bentuk proj:\*. Migrasi │
│ │ (String(...).slice) tanpa kontrak data │ │ berisiko │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ D10 │ Kode warisan nonaktif (Repliz, │ 11462+, 10479, 15545 │ Beban baca dan permukaan serangan. Hapus │
│ │ PostgreSQL) │ │ hanya setelah verifikasi │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ │ Sinkronisasi dokumen dengan repo (§2.0) │ │ Checksum yang didokumentasikan tidak cocok │
│ D11 │ dan CRLF di salinan kerja │ git ls-files --eol │ dengan file di disk. Pemilik bisa menempel │
│ │ │ │ file yang berbeda dari yang diuji │
├─────┼──────────────────────────────────────────┼──────────────────────────────────────┼──────────────────────────────────────────────┤
│ │ Data sensitif di kode: alamat penerima │ │ Bukan secret, tetapi bercampur dengan │
│ D12 │ Koordinator tetap (konstanta Tt, F17), │ audit F17 │ konfigurasi. Tidak ditemukan token atau │
│ │ ID Drive dan Notion bawaan │ │ kunci API │
└─────┴──────────────────────────────────────────┴──────────────────────────────────────┴──────────────────────────────────────────────┘

Bukan masalah (sengaja tidak direkomendasikan):

- Ukuran file per se.
- Penamaan Bahasa Indonesia di domain (kode [MC-xxx] harus tetap).
- Rate limit PIN admin (sudah ada, W:16373–16382).
- CSRF (X-MC).

---

4. Diagram dependensi dan aliran data

4.1 Arsitektur sistem saat ini

mermaid
flowchart LR
B[Browser SPA\napp.js 1,2 MB] -->|/, /app.js, /app.css, logo| W
B -->|/api/_ + polling| W
P[Publik: /daftar /acara /berkas /s /sertifikat] --> W
CRON[Cron 0 _ \* \* _ / 0 0 _ \* \* / lainnya] --> W
subgraph W[Worker satu file: Hc]
F[Fo router] --> Z[Zo + ±12 grup handler]
F --> ADM[mcAdmin]
K[mcKApply: mutasi config global]
end
W --> KV[(MC_KV via Ui cache 30 dtk)]
W --> N[(Notion API, cache Pa per isolate)]
W --> G[Google OAuth/Drive/Gmail/Calendar]
W --> ZM[Zoom S2S]
W --> WP[Web Push endpoints]

4.2 Siklus HTTP request

mermaid
sequenceDiagram
participant C as Client
participant H as Hc.fetch
participant R as Fo
participant A as Auth (en/Ei/Os)
participant X as Handler (Fo inline / mcXX / Zo chain)
C->>H: request
H->>H: env.MC_KV = Ui(env.MC_KV) (mutasi env)
H->>H: mcKApply (≤3 baca KV / 30 dtk / isolate)
H->>R: Fo
R-->>C: aset statis / halaman publik / OAuth (tanpa sesi)
R->>A: cookie HMAC → daftar akses (Notion, cache 120 dtk) → viewAs
A->>X: dispatch berurutan (null = lanjut)
X-->>R: Response
R->>R: non-GET sukses → $i audit Notion (waitUntil)
H-->>C: atau catch → Va() tulis KV "errors" (5xx non-KV)

4.3 Autentikasi dan otorisasi

mermaid
flowchart TD
L[/auth/login/] --> GO[Google OAuth] --> CB[/auth/callback/]
CB -->|state cookie cocok| UI[userinfo Google]
UI --> NO[No(): cari email di Notion Akses Website]
NO -->|terdaftar| S[Set-Cookie HMAC exp 12 jam]
API[/api/*/] --> V{cookie valid?}
V -->|tidak| E401[401]
V -->|ya| CSRF{non-GET tanpa X-MC?} -->|ya| E400[400]
CSRF -->|tidak| ACT[Ei: masih aktif di daftar akses?]
ACT -->|tidak| E401b[401 + hapus cookie]
ACT -->|ya| VA[Os: X-View-As hanya super admin]
VA --> RO{viewAs & non-GET tanpa X-View-As-Edit?} -->|ya| E403[403]
RO --> H[Handler: te/ba/Oa/mcPjCan per fitur]

4.4 Baca/tulis Notion

mermaid
flowchart LR
H[Handler] --> C[Dt client]
C -->|cached key, TTL| PA[(Pa Map isolate)]
C -->|miss| F[fetch api.notion.com\nNotion-Version 2025-09-03]
F -->|429| RA[tunggu min(Retry-After,3 dtk) ≤3×]
F -->|5xx / network| RT[retry ≤2× termasuk POST ⚠]
H -->|tulis| CP[createPage / updatePage]
CP --> CC[clearCache prefix\nhanya isolate ini]

4.5 Baca/tulis KV

mermaid
flowchart LR
H[Handler] -->|M()| UI
H -->|mc31MS strict| UI
H -->|U(): put, strict melempar 503| UI
H -->|env.MC_KV.get/put langsung| UI
UI{Ui wrapper} -->|kunci strict| RAW[(KV asli, tanpa cache)]
UI -->|non-strict| EA[(Ea cache 30 dtk\nskip-write bila sama)] --> RAW

4.6 Startup frontend (ringkas, dari audit F11 dan T5)

mermaid
sequenceDiagram
participant B as Browser
B->>W: GET / (no-cache) → index.html
B->>W: GET /app.css, /app.js (max-age 300)
B->>W: GET /api/me
alt 401
B->>W: GET /api/public/landing (render landing)
else login
B->>W: GET /api/dashboard (untuk badge Pengajuan, F11)
B->>W: GET /api/mc19/ping setiap 60 dtk (±9 baca KV/ping [U])
B->>W: GET /api/notif setiap 120 dtk
B->>W: halaman proyek: Hari H 20 dtk, tanda baca forum 45 dtk
end

4.7 Mutasi proyek

mermaid
sequenceDiagram
participant U as User A
participant V as User B
participant W as Worker
participant K as KV proj:<id>
U->>W: POST chat / tasks / gabung
V->>W: POST gabung
W->>K: get proj:<id> (A)
W->>K: get proj:<id> (B)
W->>K: put seluruh dokumen (A)
W->>K: put seluruh dokumen (B) → perubahan A hilang (LWW)
W->>W: Q() ke semua anggota lain (berurutan)

4.8 Notifikasi

mermaid
flowchart TD
E[Event: chat/tugas/pengajuan] --> Q[Q per penerima, berurutan]
Q --> N[get+put notif:email]
Q --> P[yi: get push:, pushpref:\nECDH+AES-GCM+VAPID per langganan\nPOST endpoint]
Q --> X[Xn: preferensi email]
X -->|harian| D[get+put digest:email, get(+put) digestidx]
X -->|langsung| GM[Ze → mc30Off, mc30PersonOff,\ngoogle_account, token refresh, Gmail send]

4.9 Integrasi eksternal

mermaid
flowchart LR
W --> GT[Da per request → KV google_refresh_token → oauth2/token]
GT --> DR[Drive] & CAL[Calendar sendUpdates sesuai notifcfg] & GML[Gmail, gerbang mc30Off]
W --> ZT[mi setiap panggilan → zoom.us/oauth/token] --> ZA[api.zoom.us meetings]
W --> WP[Web Push VAPID]

4.10 Job terjadwal

mermaid
flowchart TD
S[scheduled] --> KA[mcKApply force]
KA --> HR{cron = 0 \* \* \* _?}
HR -->|ya| H1[mc19Hourly] --> H2[mc20Hourly sinkron Web↔Zoom↔Calendar] --> H3[mcDeadline hour] --> END[return]
HR -->|tidak| XI[xi health → KV health; Li]
XI --> DY{0 0 _ \* \* atau tanpa cron?}
DY -->|ya| D1[dr pengingat] --> D2[mcDeadline daily] --> D3[mcPjDaily] --> D4[Ni apresiasi] --> D5[_s puncak] --> D6[Qn digest email]
DY -->|tidak| BK[Oi cadangan bulanan ke Drive]

4.11 Temuan struktural

┌─────────────────────────────────┬───────────────────────────────────────────────────────────────────────────────────────────┬────────┐
│ Jenis │ Temuan │ Status │
├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────────────────────────┼────────┤
│ State global yang dapat berubah │ Pa, Ea, Ht, Gr, Jo/zo, mcKState, mc31KvFailAt, mc31InvOld, globalThis.**mcGConn, variabel │ [T] │
│ │ ID database, objek ee/q │ │
├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────────────────────────┼────────┤
│ Mutasi env │ env.MC_KV dibungkus, env.**origin, env.\_\_pg │ [T] │
├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────────────────────────┼────────┤
│ Dependensi tersembunyi │ Q() diam-diam membuat Da baru (Google) di Xn; Ze membaca notifcfg/nmail: │ [T] │
├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────────────────────────┼────────┤
│ Logika berulang │ JSON.parse(await e.MC_KV.get("access_cfg")) muncul 4× di Fo; normalisasi email │ [T] │
│ │ re/ye/Se/Ca/Is (5 varian) │ │
├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────────────────────────┼────────┤
│ Fungsi multi-tanggung-jawab │ os (±820 baris: proyek, hira, tugas, forum, gabung), ms (±1.460 baris: notif, check-in, │ [T] │
│ │ anggota, kajian, agenda, berita acara, feedback, tugas), Zo │ │
├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────────────────────────┼────────┤
│ Infrastruktur langsung dari │ hampir semua handler memanggil M/U/e.MC_KV/fetch │ [T] │
│ logika bisnis │ │ │
├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────────────────────────┼────────┤
│ Dependensi sirkular │ tidak bisa ditentukan dari bundle; secara fungsi ada siklus Notifikasi ↔ Google (Q → Xn → │ [H] │
│ │ Da) │ │
└─────────────────────────────────┴───────────────────────────────────────────────────────────────────────────────────────────┴────────┘

---

5. Kualitas kode dan maintainability

┌───────────────────┬──────────────────────────────────────────────────────────────────────┬───────────────────────────────────────────┐
│ Aspek │ Penilaian │ Dampak praktis │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Separation of │ Rendah. Handler mencampur parsing, otorisasi, aturan, persistensi, │ Perubahan kecil berisiko di banyak tempat │
│ concerns │ dan notifikasi (contoh chat 6211–6258) │ │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Arah dependensi │ Tidak ada; semua bisa memanggil semua │ Tidak ada batas yang bisa diuji │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Penamaan │ Server: nama minify + prefiks mcNN. Klien: sama │ Onboarding developer sangat lambat; grep │
│ │ │ wajib │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Kompleksitas │ 346 fungsi top-level; 3 blok >800 baris │ Review sulit, tetapi ukuran sendiri bukan │
│ │ │ masalah utama │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Error handling │ Sudah membaik di T1–T3 (kvFail, partial, 503). Masih ada banyak │ Kegagalan non-KV bisa hilang tanpa jejak │
│ │ .catch(() => {}) diam (contoh W:13383, W:13446) │ │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Validasi │ Ad-hoc per handler │ Kontrak data proyek tidak terdokumentasi │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Konfigurasi │ Campuran konstanta, env, dan KV override yang memutasi global │ Sulit diketahui nilai efektifnya │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Logging │ console.log ad-hoc + KV errors (baca-ubah-tulis kunci bersama) │ Observability terbatas; log errors bisa │
│ │ │ ikut menghabiskan kuota │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Testability │ Baik secara black-box (handler sungguhan + mock). Buruk secara unit │ Ekstraksi harus mengganti seam tes lebih │
│ │ (fungsi tidak diekspor, nama minify) │ dulu │
├───────────────────┼──────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────┤
│ Frontend │ app.js 3.256 baris, baris terpanjang 36 ribu karakter (sebagian │ Editing UI hanya lewat patch berlabel │
│ │ minify); CSS satu baris │ │
└───────────────────┴──────────────────────────────────────────────────────────────────────┴───────────────────────────────────────────┘

---

6. Alternatif arsitektur

┌────────────────────┬─────────────────────────┬──────────────────────────┬──────────────────────────────┬───────────────────────────┐
│ Kriteria │ A. Monolith 1 file yang │ B. Modular monolith per │ C. Modular + Clean │ D. Clean Architecture │
│ │ dirapikan │ fitur │ Architecture pragmatis │ ketat berlapis │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Maintainability │ rendah–sedang │ tinggi │ tinggi (bila selektif) │ sedang (seremoni tinggi) │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Kompleksitas │ rendah │ sedang │ sedang–tinggi │ tinggi │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Risiko migrasi │ rendah │ sedang │ sedang │ tinggi │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Testability │ rendah │ sedang–tinggi │ tinggi untuk modul inti │ tinggi │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Performa │ sama │ sama (satu bundle) │ sama; abstraksi tipis tanpa │ sedikit overhead + bundle │
│ │ │ │ biaya berarti │ lebih besar │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Kompatibilitas │ penuh │ penuh (esbuild → 1 file) │ penuh │ penuh │
│ Workers │ │ │ │ │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Notion │ apa adanya │ client terpusat │ repository untuk domain │ ORM-like yang tidak perlu │
│ │ │ │ Notion │ │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Developer │ buruk │ baik │ baik │ berat untuk 1 developer │
│ experience │ │ │ │ │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Deploy │ tempel manual │ tempel manual (hasil │ sama │ sama │
│ │ │ build 1 file) │ │ │
├────────────────────┼─────────────────────────┼──────────────────────────┼──────────────────────────────┼───────────────────────────┤
│ Cocok untuk tim │ jangka pendek saja │ ya │ ya, bila tidak diterapkan │ tidak │
│ kecil │ │ │ merata │ │
└────────────────────┴─────────────────────────┴──────────────────────────┴──────────────────────────────┴───────────────────────────┘

Rekomendasi: B sebagai struktur dasar, C hanya di 3 modul

1. Uniform C tidak sepadan. Sekitar 70% modul berbentuk "baca Notion → petakan → JSON" (kajian, berita acara, SOP, struktur, leaderboard). Empat lapisan untuk itu hanya menambah file tanpa mengurangi risiko.
2. C memberi nilai nyata di 3 tempat:
   - projects: agregat KV, aturan akses per proyek, F3, kandidat ganti penyimpanan;
   - access/auth: keamanan, perlu diuji terisolasi;
   - notifications: fan-out, kebijakan kanal, kuota.
     Di ketiganya, memisahkan aturan dari penyimpanan memungkinkan penggantian KV → Durable Object/Notion tanpa menyentuh handler.
3. D ditolak. Memaksa interface, DTO, dan use case per endpoint di atas kode yang belum punya batas modul akan menggandakan pekerjaan dan risiko.
4. A tidak cukup. Tidak menyelesaikan D1, D2, atau D8.

Framework: tidak perlu Hono.

- Router saat ini adalah rantai if yang perilakunya (urutan, fall-through null, error mapping di Hc.fetch) adalah kontrak tersirat.
- Router tabel sederhana (±60–100 baris, tanpa dependensi) cukup, dan bisa diperkenalkan nanti.

---

7. Arsitektur target

Prinsip:

- Satu bundle, satu export default.
- Konfigurasi lewat registry, bukan variabel global.
- Modul hanya boleh mengimpor platform/ dan shared/, serta API publik (index.js) modul lain.
- Tidak ada impor silang ke dalam struktur internal modul lain.

Aturan dependensi

http (router, middleware) → modules/_/http → modules/_/application → modules/_/domain
modules/_/infrastructure → platform/_ (notion, kv, google, zoom, push)
modules/_ boleh → shared/_, config/
domain/ tidak boleh mengimpor platform/, env, atau fetch
jobs/_ → modules/_/application (bukan langsung ke platform)
legacy/_ boleh dipanggil oleh http/router (strangler fallback); modul baru tidak boleh mengimpor legacy/

Lapisan per modul

┌────────────────────────────────────────────────────────────────────────────────────────┬─────────────────────────────────────────────┐
│ Modul │ Lapisan │
├────────────────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────┤
│ projects (anggota, tugas, forum, rapat, acara/QR, sertifikat) │ domain + application + infrastructure + │
│ │ http │
├────────────────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────┤
│ access (sesi, daftar akses, peran, viewAs, hak akses menu, aksesreq) │ application + infrastructure + http (aturan │
│ │ peran = domain kecil) │
├────────────────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────┤
│ notifications (KV, push, email, digest) │ application + infrastructure │
├────────────────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────┤
│ meetings (agenda, Zoom, Calendar sync mc20) │ service + adapter │
├────────────────────────────────────────────────────────────────────────────────────────┼─────────────────────────────────────────────┤
│ Lainnya: tasks-division, pengajuan, checkin, reports, landing, registration, kendali, │ flat: handlers.js + service.js (+ │
│ admin, drive, leaderboard, finance (ditahan, hanya dipindah) │ notion-mapping.js bila perlu) │
└────────────────────────────────────────────────────────────────────────────────────────┴─────────────────────────────────────────────┘

Contoh: projects

- http/projects.routes.js: parsing /api/projects/:id/:sub, panggil use case, mapping ke kontrak JSON yang sama persis.
- application/joinProject.js, postChatMessage.js: orkestrasi = load → aturan → save → notifications.enqueue(...).
- domain/project.js: canAccess(project, user) (dari rs/mcPjCan), addMember, appendChat (batas 300), validasi bentuk proj:\*.
- infrastructure/projectStore.kv.js: get/put dengan mc31MS/U strict. Satu-satunya tempat yang tahu kunci proj:, projidx, projinv:.
- Bila F3 disetujui: projectStore.do.js atau forumStore.notion.js menggantikan implementasi tanpa mengubah use case.

Contoh: access/auth

- middleware/session.js: en + Gn (cookie HMAC). Format cookie tidak berubah.
- middleware/csrf.js: cek X-MC.
- access/application/resolveUser.js: Ei + Os (viewAs, read-only guard).
- access/infrastructure/accessList.notion.js: ke + cache 120 dtk.
- access/domain/roles.js: te, ba, Oa, qt, mt, Mo.

Struktur folder yang diusulkan (belum dibuat)

notion-setup/
├── src/
│ ├── worker.js # export default { fetch, scheduled }, runReminders
│ ├── app/compose.js # bangun deps per request: config, notion, kv, google, zoom
│ ├── config/
│ │ ├── registry.js # pengganti mcKVar/mcKRoots: ID DB efektif + override kendali_db
│ │ ├── divisions.js # ee + mcKoor (data, bukan logika)
│ │ └── env.js # baca & validasi env (tanpa mutasi env)
│ ├── http/
│ │ ├── router.js # urutan dispatch = Fo/Zo hari ini
│ │ ├── errors.js # mapping error → JSON/teks (dari Hc.fetch)
│ │ └── middleware/{session,csrf,viewAs}.js
│ ├── platform/ # infrastruktur bersama, tanpa aturan bisnis
│ │ ├── notion/{client,props,pagination}.js
│ │ ├── kv/{store,strict,isolateCache}.js
│ │ ├── google/{oauth,token,drive,calendar,gmail}.js
│ │ ├── zoom/{token,meetings}.js
│ │ └── push/webpush.js
│ ├── modules/
│ │ ├── access/ projects/ notifications/ meetings/
│ │ ├── tasks-division/ pengajuan/ checkin/ reports/ landing/
│ │ ├── registration/ kendali/ admin/ drive/ leaderboard/ finance/
│ ├── jobs/{hourly,daily,backup,health}.js
│ ├── shared/{time-wib,email-normalize,ids,validate,http-json}.js
│ ├── assets/ # sumber frontend yang bisa dibaca (tanpa rewrite)
│ │ ├── index.html app.css app.js hira-kb.md logo.png
│ └── legacy/ # sisa fragmen artefak yang belum diekstrak (strangler)
├── scripts/{build.mjs,extract-artifact.mjs,verify-artifact.mjs}
├── tests/ # suite mcfitur31 dipindah + seam tes stabil
├── dist/worker.js # hasil build (git-ignored); salinan rilis = worker-v2-MCFITUR-<n>.js
└── docs/

src/assets di-embed kembali saat build (gzip+base64, seperti Fn) sampai Static Assets disetujui.

---

8. Fondasi engineering (minimum yang berguna)

┌─────────────┬────────────────────────────────────────────────────────────────────────────────────────┬───────────────────────────────┐
│ Komponen │ Rekomendasi │ Alasan │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ │ │ Paste-deploy tetap jalan; │
│ Build │ scripts/build.mjs (Node murni) menggabungkan fragmen → 1 file. Tahap berikut: esbuild │ esbuild sudah ada di dalam │
│ │ sebagai satu devDependency, saat modul memakai import/export │ local-dev sebagai dependensi │
│ │ │ wrangler │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Verifikasi │ verify-artifact.mjs: sha256, node --check, ekspor {default, runReminders}, ukuran, │ Menggantikan langkah manual │
│ artefak │ blob ter-parse │ T7 │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Line ending │ .gitattributes: \*.js text eol=lf (minimal untuk artefak worker) │ Menghapus selisih checksum │
│ │ │ D11 │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Tes │ Suite yang ada dipertahankan. Tambah seam tes stabil: build tes mengekspor \_\_test │ Hindari D8; tanpa dependensi │
│ │ berisi nama yang bermakna, bukan nama minify. Runner: tetap Node, tanpa Vitest dulu │ baru │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Unit test │ node:test bawaan Node untuk modul hasil ekstraksi │ Tanpa dependensi │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ │ Wrangler di alat-uji/local-dev sudah ter-install tetapi tidak lengkap │ │
│ Lokal │ (prepare.mjs/smoke.mjs tidak ada, postinstall workerd belum diizinkan). Selesaikan │ Perlu persetujuan; tidak │
│ │ T7B.2 sebagai tugas terpisah: KV lokal (--local), .dev.vars dummy, mock │ memblokir F0 │
│ │ Notion/Google/Zoom lewat fetch intercept, login uji (cookie HMAC dengan secret dummy) │ │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Format / │ Prettier dan ESLint hanya untuk src/ hasil ekstraksi, bukan reformat artefak │ Hindari diff raksasa │
│ lint │ │ │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Type check │ JSDoc + // @ts-check (TypeScript sebagai devDependency) setelah modul pertama │ Lihat §9 │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ │ │ Repo sudah di GitHub; gratis │
│ CI │ GitHub Actions minimal: build → verify → 8 suite (offline). Tanpa deploy │ untuk repo privat dalam batas │
│ │ │ menit │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Rilis │ npm run release -- 32 → worker-v2-MCFITUR-32.js + sha256 + catatan │ Menjaga konvensi MCFITUR dan │
│ │ │ alur tempel pemilik │
├─────────────┼────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────┤
│ Wrangler │ Bermanfaat nanti (Static Assets, Durable Objects, cron dalam kode). Mengubah alur │ CLAUDE.md §20 │
│ deploy │ pemilik, jadi keputusan terpisah │ │
└─────────────┴────────────────────────────────────────────────────────────────────────────────────────┴───────────────────────────────┘

Kompatibilitas deploy:

- Selama modul dibundel menjadi satu ES module dengan export default dan aset di-embed, keluarannya sama jenisnya dengan file hari ini dan tetap bisa ditempel.
- Yang tidak bisa ditempel: Workers Static Assets dan Durable Objects. Keduanya butuh wrangler deploy dan konfigurasi.

---

9. Strategi JavaScript / TypeScript

Urutan yang disarankan, satu perubahan per langkah:

1. Tetap JavaScript selama identity build dan ekstraksi awal. Perubahan bahasa + struktur sekaligus = diff yang tidak bisa direview.
2. JSDoc + @ts-check per modul yang sudah diekstrak, mulai dari platform/notion/client, platform/kv/store, dan modules/projects/domain. Tipe utama: User, Project, KvStrictError.
3. TypeScript hanya untuk modul inti, setelah batas modul stabil dan tes unit ada. esbuild sudah menangani .ts, jadi tanpa perubahan build.
4. Frontend tetap JavaScript. Ekstraksi file dulu, TypeScript paling akhir atau tidak sama sekali.

---

10. Integritas data dan konkurensi (F3)

Inventaris baca-ubah-tulis bersama [T]

┌─────────────────────────────┬────────────────────────────────┬──────────────────────┬───────────────────────────────────────────────┐
│ Kunci │ Isi │ Penulis bersamaan │ Risiko │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ proj:<id> │ anggota, tugas, forum, rapat, │ semua anggota proyek │ tinggi: lost update lintas sub-koleksi (pesan │
│ │ acara, joinReq, invite │ │ forum bisa menghapus anggota baru) │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ projidx, projtrash │ indeks proyek │ buat, hapus, │ sedang (sudah strict; urutan rekaman → │
│ │ │ pulihkan │ indeks) │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ notif:<email> │ 60 notifikasi │ beberapa event ke │ rendah–sedang │
│ │ │ orang yang sama │ │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ digestidx │ daftar penerima digest │ semua event email │ sedang (indeks bersama) │
│ │ │ harian │ │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ access_cfg │ hak akses menu + per user │ admin + keputusan │ rendah (jarang) │
│ │ │ aksesreq │ │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ pjread:<pid>, use:<hari>, │ penanda baca / statistik / log │ banyak │ rendah (non-kritis) │
│ errors, admin_log │ │ │ │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ mc20_synclock │ throttle sinkron │ cron vs manual │ KV bukan lock; hanya throttle │
├─────────────────────────────┼────────────────────────────────┼──────────────────────┼───────────────────────────────────────────────┤
│ Notion updatePage │ per properti │ — │ aman-relatif: hanya properti yang dikirim │
│ │ │ │ berubah │
└─────────────────────────────┴────────────────────────────────┴──────────────────────┴───────────────────────────────────────────────┘

Celah idempotensi [T]

- Notion createPage di-retry pada 5xx/jaringan (W:657–661) → halaman ganda.
- Zoom Mn tidak di-retry (baik), tetapi respons yang hilang menyisakan meeting yatim.
- Pencegah klik ganda T3 hanya di frontend; server tidak punya idempotency key.

Opsi solusi

Opsi: O1. Operasional (runbook T6, sekarang)
Kebenaran: tidak menjamin
Kuota: 0
Latensi: 0
Usaha: 0
Risiko migrasi: 0
Butuh persetujuan: sudah
────────────────────────────────────────
Opsi: O2. Baca segar tepat sebelum tulis + terapkan delta + verifikasi setelah tulis untuk gabung
Kebenaran: memperkecil jendela; tidak menjamin (KV eventual ±60 dtk antarlokasi)
Kuota: +1–2 baca per mutasi
Latensi: +20–50 ms
Usaha: 2–3 hari
Risiko migrasi: rendah
Butuh persetujuan: ya (perilaku)
────────────────────────────────────────
Opsi: O3. Pecah sub-koleksi: pjchat:<pid> dan pjmem:<pid> terpisah dari proj:<id> (baca gabungan, kompatibel mundur)
Kebenaran: menghapus lost update lintas sub-koleksi; LWW tetap ada di dalam satu sub-koleksi
Kuota: ±sama; pesan forum tidak lagi menulis ulang tugas dan anggota
Latensi: sama
Usaha: 4–6 hari
Risiko migrasi: sedang (format kunci baru)
Butuh persetujuan: ya (format kunci)
────────────────────────────────────────
Opsi: O4. Rekaman independen di Notion untuk data append (pesan forum, permintaan gabung)
Kebenaran: benar untuk create (tanpa LWW); edit per halaman
Kuota: Notion ±3 req/dtk; tulis KV turun
Latensi: +200–600 ms per tulis
Usaha: 1–2 minggu
Risiko migrasi: sedang–tinggi (skema Notion baru)
Butuh persetujuan: ya (skema + migrasi)
────────────────────────────────────────
Opsi: O5. Durable Object per proyek (tulis diserialkan)
Kebenaran: benar untuk seluruh agregat
Kuota: DO request + storage (perlu cek batas Free)
Latensi: rendah
Usaha: 1–2 minggu + perubahan deploy
Risiko migrasi: tinggi (infra baru, wrangler deploy)
Butuh persetujuan: ya (infra + deploy)
────────────────────────────────────────
Opsi: Lock di KV atau memori isolate
Kebenaran: salah, tidak menjamin apa pun
Kuota: —
Latensi: —
Usaha: —
Risiko migrasi: —
Butuh persetujuan: ditolak

Rekomendasi

1. Sekarang: tetap O1.
2. Segera: O3 sebagai langkah paling bernilai tanpa infrastruktur baru, karena menghapus kelas kerusakan terparah (forum menimpa anggota/tugas).
3. Putuskan O4 vs O5 bersamaan dengan keputusan alur deploy (§15):
   - bila alur tempel harus tetap → O4 (selaras dengan "Notion sumber utama");
   - bila wrangler deploy disetujui → O5 lebih tepat untuk agregat proyek.
4. Tambahkan perbaikan idempotensi Notion (jangan retry POST setelah request terkirim; retry hanya untuk error koneksi sebelum kirim, atau pakai idempotency key berbasis properti).

---

11. Peluang perbaikan performa

#: P1
Temuan: Fan-out forum ke semua anggota
Bukti: W:6236–6257, Q 6386
Akar masalah: notifikasi per penerima, berurutan, baca-ubah-tulis
Sumber daya: tulis KV, baca KV, subrequest, CPU (enkripsi push), latensi
Dampak: [E] ≥(M−1) tulis per pesan; proyek 28 orang ≈27–81 tulis
Usulan: Hanya @mention/balasan yang langsung; sisanya badge "pesan baru" dari pjread/ping, atau satu entri agregat per proyek. Perubahan
perilaku notifikasi → persetujuan
Risiko: sedang
Prasyarat: seam tes Q; persetujuan
Cara mengukur: mock: hitung put/get/fetch per pesan untuk M = 5/28/40
────────────────────────────────────────
#: P2
Temuan: Ping ±9 baca KV
Bukti: [U] T4/T5: 495 baca/user-jam
Akar masalah: mc19Badges/SCfg/ZoomPlan/SDue membaca banyak kunci; cache 30 dtk selalu kedaluwarsa pada interval 60 dtk
Sumber daya: baca KV
Dampak: [E] 43 user × 4 jam ≈ 85 ribu/hari, mendekati batas 100 ribu
Usulan: cache isolate lebih panjang untuk config non-sensitif (survei, Zoom plan); gabungkan baca
Risiko: rendah
Prasyarat: —
Cara mengukur: mock baseline
────────────────────────────────────────
#: P3
Temuan: Token Google per request
Bukti: Da 2418, dibuat di Fo 13460 dan Xn 3344
Akar masalah: cache di closure, bukan modul
Sumber daya: +1 baca KV + 1 subrequest per operasi
Dampak: sedang
Usulan: cache level modul sampai exp−60 dtk (draf F8 ada)
Risiko: rendah
Prasyarat: —
Cara mengukur: hitung panggilan oauth2/token di mock
────────────────────────────────────────
#: P4
Temuan: Token Zoom per panggilan
Bukti: mi 2897
Akar masalah: tanpa cache
Sumber daya: subrequest
Dampak: rendah (cron per jam)
Usulan: cache modul
Risiko: rendah
Prasyarat: —
Cara mengukur: sama
────────────────────────────────────────
#: P5
Temuan: Aset lewat Worker, max-age=300, tanpa versi
Bukti: W:13462–13476
Akar masalah: aset embedded
Sumber daya: request Worker, bandwidth 1,2 MB
Dampak: sedang
Usulan: URL ber-versi + immutable; Static Assets nanti
Risiko: rendah / sedang
Prasyarat: build
Cara mengukur: CF Analytics; jumlah request /app.js
────────────────────────────────────────
#: P6
Temuan: Isolate dingin: ke() query semua akses + dekompresi 490 KB
Bukti: W:12954, Na 3922
Akar masalah: cache per isolate
Sumber daya: Notion, CPU
Dampak: [H] lonjakan saat login massal
Usulan: cache akses ringkas di KV (TTL pendek) atau biarkan; ukur dulu
Risiko: sedang (otorisasi basi)
Prasyarat: data CPU P99
Cara mengukur: CF CPU P99, log cold start
────────────────────────────────────────
#: P7
Temuan: Tanpa koalesensi in-flight Notion
Bukti: cached 670–675
Akar masalah: cache-aside tanpa promise sharing
Sumber daya: Notion
Dampak: [H] stampede saat banyak user membuka dashboard bersamaan
Usulan: simpan Promise di Map
Risiko: rendah
Prasyarat: client terpusat
Cara mengukur: mock N request paralel
────────────────────────────────────────
#: P8
Temuan: /api/me membaca ±8 kunci (2× kendali_bid, 2× kendali_ops)
Bukti: W:13710–13779
Akar masalah: baca berulang
Sumber daya: baca KV
Dampak: rendah (sekali per boot)
Usulan: pakai ulang nilai dalam request
Risiko: rendah
Prasyarat: —
Cara mengukur: mock
────────────────────────────────────────
#: P9
Temuan: Polling Hari H 20 dtk / forum 45 dtk
Bukti: audit F6
Akar masalah: interval tetap
Sumber daya: Worker req
Dampak: sedang saat acara
Usulan: sudah diputuskan: interval tetap, jeda saat tab tersembunyi (T9 bersyarat)
Risiko: rendah
Prasyarat: persetujuan
Cara mengukur: fake clock
────────────────────────────────────────
#: P10
Temuan: Audit $i = 1 Notion createPage per mutasi
Bukti: W:10348, W:13790–13795
Akar masalah: audit sinkron ke Notion (waitUntil)
Sumber daya: Notion rate
Dampak: rendah–sedang
Usulan: pertahankan; hentikan retry POST (D5)
Risiko: rendah
Prasyarat: —
Cara mengukur: hitung
────────────────────────────────────────
#: P11
Temuan: Push: ECDH+HKDF+AES+VAPID per langganan per penerima
Bukti: Br 3480, Ur 3498
Akar masalah: kripto per pesan
Sumber daya: CPU (batas 10 ms Free)
Dampak: [H] bisa melewati CPU pada fan-out besar
Usulan: ukur; batasi fan-out (P1)
Risiko: —
Prasyarat: —
Cara mengukur: wrangler dev / CPU per invocation
────────────────────────────────────────
#: P12
Temuan: PIN admin PBKDF2 100k (2× pada jalur env)
Bukti: W:16293–16317
Akar masalah: biaya hash
Sumber daya: CPU
Dampak: [H] puluhan ms per percobaan
Usulan: ukur; jalur env bisa hash sekali
Risiko: rendah
Prasyarat: —
Cara mengukur: sama
────────────────────────────────────────
#: P13
Temuan: Payload proyek besar (≤300 pesan + semua tugas) ikut di polling
Bukti: W:6231, W:6258
Akar masalah: agregat tunggal
Sumber daya: bandwidth, CPU JSON
Dampak: [H]
Usulan: ikut O3
Risiko: —
Prasyarat: O3
Cara mengukur: ukur ukuran JSON di mock

Data terukur yang ada (milik pemilik, historis):

- KV ±49 ribu baca dan 2.500 tulis (bulan berjalan).
- Satu hari: tulis 702 (70%).
- CPU median 2 ms.
- Semua angka lain di atas adalah mock [U], pengamatan kode [T], atau estimasi [E].

---

12. Aset statis dan pemisahan frontend

┌──────────────────────────────────────────────┬─────────────────────────────────────────────────┬─────────────────────────────────────┐
│ Aset │ Butuh Worker? │ Catatan │
├──────────────────────────────────────────────┼─────────────────────────────────────────────────┼─────────────────────────────────────┤
│ /app.js, /app.css, /logo.png, favicon, │ tidak │ aman dijadikan statis (isinya │
│ /favicon.svg, /manifest.webmanifest │ │ publik hari ini) │
├──────────────────────────────────────────────┼─────────────────────────────────────────────────┼─────────────────────────────────────┤
│ / (index.html, 1 KB shell) │ tidak │ shell publik; data datang lewat │
│ │ │ /api/me │
├──────────────────────────────────────────────┼─────────────────────────────────────────────────┼─────────────────────────────────────┤
│ /sw.js │ tidak, tetapi header Service-Worker-Allowed: / │ lewat \_headers / konfigurasi aset │
│ │ dan no-cache harus dipertahankan │ │
├──────────────────────────────────────────────┼─────────────────────────────────────────────────┼─────────────────────────────────────┤
│ /privasi, /ketentuan │ tidak (HTML statis) │ — │
├──────────────────────────────────────────────┼─────────────────────────────────────────────────┼─────────────────────────────────────┤
│ /admin │ ya │ no-store + CSP; tetap dinamis │
├──────────────────────────────────────────────┼─────────────────────────────────────────────────┼─────────────────────────────────────┤
│ /berkas, /acara, /gabung, /sertifikat, │ ya │ berbasis token/KV/Drive │
│ /status-daftar, /s/, /media/foto │ │ │
├──────────────────────────────────────────────┼─────────────────────────────────────────────────┼─────────────────────────────────────┤
│ Hn (basis pengetahuan HIRA) │ jangan jadi aset publik │ dipakai server (W:5473); belum │
│ │ │ diverifikasi apakah boleh publik │
└──────────────────────────────────────────────┴─────────────────────────────────────────────────┴─────────────────────────────────────┘

Risiko:

- app.js berisi seluruh UI termasuk menu Koordinator. Hari ini juga publik (bisa diunduh tanpa login), jadi tidak ada perubahan paparan. Ini tetap perlu dicatat: otorisasi harus selalu di server.
- Static Assets membutuhkan wrangler deploy, sehingga tidak kompatibel dengan tempel manual.

Langkah yang aman:

1. Ekstrak blob ke src/assets/\* yang bisa dibaca.
2. Build tetap meng-embed (tanpa perubahan perilaku).
3. Versi URL + cache panjang (masih lewat Worker).
4. Static Assets hanya setelah keputusan alur deploy.

---

13. Strategi refactoring

Pendekatan: ekstraksi modul bertahap di dalam satu bundle, dengan strangler di tingkat route.

- Router baru mencoba modul baru lebih dulu, lalu jatuh ke legacy/ untuk route yang belum dipindah.
- Strangler Fig antar-layanan tidak relevan (tidak ada layanan kedua).

Aturan setiap fase:

- perilaku tetap;
- 8 suite + tes baru lulus;
- build menghasilkan 1 file yang lolos verifikasi;
- rollback = tempel artefak sebelumnya;
- persetujuan sebelum mulai.

Pilot yang disarankan:

1. F0 identity build. Bukan ekstraksi; nol perubahan kode. Membuktikan rantai build.
2. Pilot modul pertama: platform/push/webpush.js (Br, Rr, hi, es, Mt) atau halaman publik statis (/privasi, /ketentuan, manifest, sw.js). Alasannya:
   - fungsi murni atau respons statis;
   - tanpa state global, tanpa KV, tanpa Notion;
   - bisa diverifikasi byte-per-byte (respons) atau dengan vektor uji (kripto);
   - tidak menyentuh otorisasi.
     Halaman statis paling aman. Push lebih bernilai karena mulai menguji pola import/export dengan logika.
3. Setelah itu: registry konfigurasi (D2). Inilah prasyarat sebenarnya untuk modul yang menyentuh Notion.

Proyek dan auth terakhir.

---

14. Roadmap bertahap (tim kecil: 1 developer + Claude)

Prio: P0
Fase: R0 Sinkronisasi dokumen + EOL
Tujuan & lingkup tepat: .gitattributes LF; catat v31 ter-deploy, smoke 15/0, deployment id; perbaiki README/CLAUDE §24/§26
Dependensi: persetujuan
Usaha [E]: 0,5 hari
Risiko: rendah
Manfaat: sumber kebenaran jelas
Kriteria terima: sha salinan kerja = RC; dokumen konsisten
Tes: sha
Rollback: git revert
Dampak produksi: nol
────────────────────────────────────────
Prio: P0
Fase: F0 Identity build
Tujuan & lingkup tepat: fragmen sumber + build.mjs + verify-artifact.mjs; keluaran byte-identik
Dependensi: R0
Usaha [E]: 1–2 hari
Risiko: rendah
Manfaat: fondasi semua fase
Kriteria terima: sha = 6ef74713…; 8 suite lulus
Tes: 8 suite
Rollback: hapus src/
Dampak produksi: nol
────────────────────────────────────────
Prio: P0
Fase: M1 Ukur fan-out
Tujuan & lingkup tepat: tes mock jumlah KV/subrequest/CPU per pesan forum dan event lain
Dependensi: F0
Usaha [E]: 1 hari
Risiko: nol
Manfaat: data untuk keputusan
Kriteria terima: angka per M = 5/28/40
Tes: mock
Rollback: —
Dampak produksi: nol
────────────────────────────────────────
Prio: P1
Fase: N1 Notifikasi hemat kuota
Tujuan & lingkup tepat: sesuai keputusan dari M1 (mention-only/agregat/digest)
Dependensi: M1 + persetujuan
Usaha [E]: 2–3 hari
Risiko: sedang
Manfaat: tulis KV turun signifikan [E]
Kriteria terima: jumlah tulis per pesan ≤ target; badge tetap benar
Tes: mock + manual
Rollback: artefak lama
Dampak produksi: perubahan perilaku notifikasi
────────────────────────────────────────
Prio: P1
Fase: C1 Registry konfigurasi
Tujuan & lingkup tepat: ganti mcKVar/mcKRoots dengan config.get(...)
Dependensi: F0
Usaha [E]: 2–3 hari
Risiko: sedang
Manfaat: membuka ekstraksi
Kriteria terima: override kendali_db tetap jalan (tes baru)
Tes: suite + tes override
Rollback: artefak lama
Dampak produksi: nol
────────────────────────────────────────
Prio: P1
Fase: I1 Platform adapters
Tujuan & lingkup tepat: notion, kv, google, zoom, push diekstrak; cache token modul (F8/F10); Notion tanpa retry POST
Dependensi: C1 + esbuild disetujui
Usaha [E]: 3–5 hari
Risiko: sedang
Manfaat: D5, D6, P3, P4, P7
Kriteria terima: panggilan token per request ≤1 per jam [mock]
Tes: unit + suite
Rollback: artefak lama
Dampak produksi: perubahan retry → persetujuan
────────────────────────────────────────
Prio: P1
Fase: T1 Seam tes stabil
Tujuan & lingkup tepat: ekspor \_\_test bermakna; suite tidak memakai nama minify
Dependensi: F0
Usaha [E]: 1–2 hari
Risiko: rendah
Manfaat: D8
Kriteria terima: suite lulus pada build modular
Tes: —
Rollback: —
Dampak produksi: nol
────────────────────────────────────────
Prio: P1
Fase: K1 Keputusan F3 + spike
Tujuan & lingkup tepat: prototipe O3 (dan O4/O5 di kertas)
Dependensi: I1
Usaha [E]: 2–3 hari
Risiko: rendah
Manfaat: keputusan berbasis data
Kriteria terima: dokumen keputusan
Tes: mock 2 isolate
Rollback: —
Dampak produksi: nol
────────────────────────────────────────
Prio: P2
Fase: K2 Implementasi F3
Tujuan & lingkup tepat: O3 → (O4/O5 bila disetujui)
Dependensi: K1 + persetujuan
Usaha [E]: 4–10 hari
Risiko: sedang–tinggi
Manfaat: integritas proyek
Kriteria terima: uji konkuren mock: 0 kehilangan lintas sub-koleksi
Tes: 2 isolate
Rollback: baca kompatibel mundur
Dampak produksi: format kunci baru
────────────────────────────────────────
Prio: P2
Fase: M2 Modul fitur
Tujuan & lingkup tepat: urutan: landing/publik → notifications → meetings → divisi/pengajuan → projects → access
Dependensi: I1, T1
Usaha [E]: 3–6 minggu bertahap
Risiko: sedang
Manfaat: maintainability
Kriteria terima: per modul: suite lulus, kontrak JSON identik
Tes: contract tests
Rollback: per modul
Dampak produksi: nol
────────────────────────────────────────
Prio: P2
Fase: S1 Aset
Tujuan & lingkup tepat: ekstrak src/assets; URL ber-versi; (Static Assets bila deploy disetujui)
Dependensi: F0
Usaha [E]: 2–3 hari (+2 untuk Static Assets)
Risiko: rendah / sedang
Manfaat: P5
Kriteria terima: blob ter-dekompresi identik; UI sama
Tes: screenshot + suite
Rollback: artefak lama
Dampak produksi: cache klien
────────────────────────────────────────
Prio: P2
Fase: O1 Observability
Tujuan & lingkup tepat: log terstruktur tanpa PII; batasi tulis errors; counter KV di respons health operator
Dependensi: I1
Usaha [E]: 1–2 hari
Risiko: rendah
Manfaat: diagnosis
Kriteria terima: —
Tes: mock
Rollback: —
Dampak produksi: nol
────────────────────────────────────────
Prio: P2
Fase: Q1 CI
Tujuan & lingkup tepat: build + verify + suite di GitHub Actions
Dependensi: F0
Usaha [E]: 0,5–1 hari
Risiko: rendah
Manfaat: regresi otomatis
Kriteria terima: PR merah bila gagal
Tes: —
Rollback: —
Dampak produksi: nol
────────────────────────────────────────
Prio: P3
Fase: TS1
Tujuan & lingkup tepat: JSDoc + ts-check → TS modul inti
Dependensi: M2
Usaha [E]: berkelanjutan
Risiko: rendah
Manfaat: ketepatan
Kriteria terima: tsc --noEmit bersih
Tes: —
Rollback: —
Dampak produksi: nol
────────────────────────────────────────
Prio: P3
Fase: L1 Warisan
Tujuan & lingkup tepat: hapus Repliz/PostgreSQL setelah verifikasi pemilik
Dependensi: persetujuan
Usaha [E]: 1 hari
Risiko: rendah
Manfaat: permukaan berkurang
Kriteria terima: —
Tes: suite
Rollback: artefak lama
Dampak produksi: nol
────────────────────────────────────────
Prio: P3
Fase: SEC1
Tujuan & lingkup tepat: Tt ke konfigurasi; review privasi log; pencabutan sesi (opsional)
Dependensi: persetujuan
Usaha [E]: 1–2 hari
Risiko: rendah
Manfaat: —
Kriteria terima: —
Tes: —
Rollback: —
Dampak produksi: perilaku admin
────────────────────────────────────────
Prio: P3
Fase: W1 Wrangler deploy + staging
Tujuan & lingkup tepat: env kedua, KV terpisah, cron
Dependensi: keputusan pemilik
Usaha [E]: 2–3 hari
Risiko: sedang
Manfaat: dasar Static Assets/DO
Kriteria terima: —
Tes: smoke
Rollback: dashboard
Dampak produksi: alur deploy berubah

---

15. Backlog prioritas

1. P0: R0 (EOL + dokumen) → F0 (identity build) → M1 (ukur fan-out).
1. P1: T1 (seam tes) → C1 (registry config) → I1 (adapters + token cache + retry aman) → N1 (notifikasi hemat, butuh persetujuan) → K1 (spike F3).
1. P2: K2 → S1 → M2 (bertahap) → O1 → Q1.
1. P3: TS1, L1, SEC1, W1.

---

16. Estimasi usaha dan risiko

Estimasi kasar:

- Fondasi (P0 + T1 + C1): ±1,5–2 minggu kerja efektif.
- Modularisasi backend penuh: ±6–10 minggu bertahap, di sela pekerjaan fitur.

Risiko terbesar:

- Pergeseran perilaku halus saat memindah urutan dispatch Fo/Zo.
- Mutasi config global (C1).
- Format kunci baru untuk F3.
- Kelelahan reviewer akibat diff besar. Mitigasinya: identity build dan langkah kecil.

---

17. Tugas implementasi pertama yang direkomendasikan

F0: Identity build. Usulan prompt untuk Anda review (belum dijalankan):

MCFITUR-32 / F0 — Reproducible source layout & identity build (no behavior change)

Read CLAUDE.md, README.md, docs/PROGRESS.md, docs/RELEASE_NOTES_MCFITUR31.md first.
Work on a new branch from main (refactor/f0-identity-build). Do not deploy, do not touch Notion,
do not install dependencies, do not modify worker-v2-MCFITUR-\*.js files.

Objective: make the deployed artifact reproducible from editable source fragments, byte-for-byte.

Scope:

1. Add .gitattributes: `worker-v2-*.js text eol=lf` and `src/** text eol=lf`. Show the plan
   for re-checkout (git add --renormalize is NOT needed: index is already LF) and wait for approval
   before refreshing the working copy.
2. scripts/extract-artifact.mjs (Node built-ins only): read the LF content of
   worker-v2-MCFITUR-31.js from `git show HEAD:...` and split it at stable top-level boundaries into
   src/legacy/NN-<area>.js fragments (area names from the assessment §2.1 table). Blob arrays
   (Jn, zn, Fn, gi, Hn) go into their own fragments unchanged (still base64).
3. scripts/build.mjs: concatenate fragments in order → dist/worker.js (git-ignored).
4. scripts/verify-artifact.mjs: sha256, size, line count, `node --check`, export line equals
   `export { Hc as default, dr as runReminders };`, all gzip blobs decompress.
5. Acceptance: dist/worker.js sha256 == 6ef747134808b376ea00829387d606205c06d9924267cd8748d8733ff5ac6ab0,
   1.362.976 bytes; build deterministic (3 runs); the 8 existing suites still pass unchanged
   (666/0/23) and rc-guard isolation holds.
6. Do NOT rename, reformat, or edit any code in fragments. Fragments are the new editable source only
   after this phase is approved; until then worker-v2-MCFITUR-31.js stays authoritative.
7. Document in docs/PROGRESS.md (new section F0) and propose (not implement) F0b: readable
   src/assets/\* with decompressed-text identity check.

Rollback: delete src/, scripts/, dist/ and .gitattributes; no production impact.
Report using CLAUDE.md §30 format. Stop and wait for approval.

---

18. Keputusan yang membutuhkan persetujuan Anda

1. Arsitektur: B + C selektif (projects, access, notifications), bukan C seragam.
1. Menerima F0 sebagai tugas pertama, termasuk .gitattributes.
1. Kapan sumber fragmen menggantikan worker-v2-\*.js sebagai sumber kebenaran.
1. esbuild sebagai satu-satunya devDependency build (untuk I1 dan seterusnya).
1. Kebijakan notifikasi forum (N1): ini perubahan perilaku notifikasi.
1. Retry Notion untuk POST dihentikan (D5): ini perubahan perilaku saat Notion error.
1. F3: O3 (format kunci baru) dan arah jangka menengah O4 (Notion) vs O5 (Durable Object).
1. Alur deploy: tetap tempel manual, atau wrangler deploy (prasyarat Static Assets dan DO).
1. Menyelesaikan atau menghapus alat-uji/local-dev (T7B.2).
1. CI GitHub Actions (tanpa deploy).
1. Penghapusan kode Repliz/PostgreSQL setelah verifikasi pemilik.

---

19. Temuan yang masih belum pasti

┌───────────────────┬────────────────────────────────────────────────────────────────┬────────────────────────────────────────────────┐
│ Topik │ Yang belum diketahui │ Cara memastikan │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Kuota harian │ Tulis/baca KV per hari pasca-v31; sumber email "50%" │ Grafik KV harian di dashboard (7 hari) │
│ produksi │ │ │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ CPU │ P99, terutama untuk fan-out push (P11), PBKDF2 admin (P12), │ CF Metrics CPU P99; uji wrangler dev │
│ │ isolate dingin (P6) │ │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Batas subrequest │ Apakah fan-out forum + email + push bisa melewati 50 │ Hitung di mock (M1) │
│ │ subrequest/invocation (Free) │ │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Durable Objects │ Ketersediaan di plan Free akun ini dan kompatibilitas dengan │ Dokumentasi resmi + cek akun (tanpa membuat │
│ │ deploy dashboard │ sumber daya) │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Konsistensi KV │ Apakah semua pengguna lewat PoP yang sama │ Log cf-ray/colo (dengan persetujuan) │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Reproduksi gzip │ Apakah Jn/zn/Hn bisa dikemas ulang byte-identik dengan zlib │ Uji di F0b; bila tidak, cukup identitas teks │
│ │ Node │ hasil dekompresi │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Dependensi │ Tidak terlihat dari bundle │ Muncul saat ekstraksi (esbuild memberi │
│ sirkular │ │ peringatan) │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Isi Hn │ Apakah basis pengetahuan HIRA boleh publik │ Konfirmasi pemilik │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Wrangler lokal │ Apakah workerd jalan tanpa postinstall │ Saat T7B.2 disetujui │
├───────────────────┼────────────────────────────────────────────────────────────────┼────────────────────────────────────────────────┤
│ Status produksi │ Deploy v31 dan smoke 15/0 belum tercatat di repo │ Konfirmasi Anda + update dokumen (R0) │
└───────────────────┴────────────────────────────────────────────────────────────────┴────────────────────────────────────────────────┘

---

Hal di atas belum diimplementasikan. Saya menunggu persetujuan Anda untuk butir §18, terutama untuk memulai R0 + F0.

Kalau mau, saya bisa menerbitkan laporan ini sebagai halaman privat yang bisa Anda bagikan ke reviewer.
