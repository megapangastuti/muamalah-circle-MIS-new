# REC-02B — Paket persetujuan (USULAN, BELUM AKTIF)

> **Pembaruan 16-12-2026 (K2):** owner memilih K2, yaitu whitelist tidak pernah disalin. Fn kandidat sekarang
> **`b13ac06bba7239e7bf5f2a7c1f4d70367f427b7205dfcdfe85033d5f35b691ad` (1.328.868 byte)**. Kandidat `7e750e40…` di bawah
> sudah DIGANTIKAN. Status terbaru ada di bagian "Pembaruan K2" di akhir dokumen ini.

Disiapkan 15-12-2026 untuk integrasi PR #65 (MCFITUR-56). Tidak ada yang diaktifkan. Referensi persetujuan diisi oleh
approver, bukan oleh Claude. Rincian teknis: `docs/REC-02B-PR65-INTEGRATION.md`.

| ID | File | Isi | Diisi approver |
| --- | --- | --- | --- |
| AP-A | `AP-A-reviewedAssets-Fn.diff` | `alat-uji/mcfitur34/historical-only.json` `declaredDivergences[3]`: `reviewedAssets.Fn` `03ce2b76…` → `7e750e4002f11b70f897decae9bd0609f8c7c559dfbf50ec969f36035feeee61`; kalimat REC-02B ditambahkan di `reason`. `suite`/`pattern` dan 15 deklarasi lain tidak berubah | kolom `approval` sengaja `""`: tulis ulang ketiga referensi lama (`MCFITUR-36-PHASE-3-RECONSTRUCTION-OWNER-APPROVAL; REC-01-AP-01-OWNER-APPROVAL-2026-12-15 (Fn 836be894); REC-02A-AP-A-OWNER-APPROVAL-2026-12-15 (Fn 03ce2b76)`) lalu tambahkan referensi REC-02B AP-A |
| AP-B | `AP-B-callsites-manifest.PROPOSED.json` | 46 entri: 45 entri aktif REC-02A identik + 1 entri `T` POST `projects/${a}/acara` di `mc56Open>onsubmit` (`50e1b7356dcc…`); `candidateFn` → `7e750e40…` | `approval` entri 46 = `PENDING HUMAN APPROVAL (REC-02B AP-B)` → ganti dengan referensi persetujuan; ganti `note` dengan catatan ACTIVE; salin ke `alat-uji/rec01/proposal-d-callsites.json` |
| AP-C | (prosedur di bawah) | pin `EXPECTED.production` / `.experimental` di `scripts/experiments/esbuild/evidence.mjs` | angka hasil ukur owner + persetujuan |
| AP-D | `AP-D-feature-suite-runner.diff` | `scripts/run-feature-suites.mjs`: + `alat-uji/mcfitur56/test-salin-event.mjs` (14 suite lama tetap); unit test inventaris 14 → 15; komentar workflow. `MANDATORY_STEPS` (15 stage) tidak berubah | persetujuan owner |

`git apply --check` lulus untuk AP-A dan AP-D pada working tree integrasi (15-12-2026).

## Validasi pra-aktivasi (dijalankan Claude sebagai analisis, bukan suite tes)

- Delta identitas call site development (`03ce2b76…`) → kandidat (`7e750e40…`): **+1 / −0**, yaitu entri 46 di atas.
  Tidak ada identitas lama yang berubah (owner/guard/expression).
- `callSiteErrors(kandidat, referensi d8b5970, manifest aktif)` = `BINDING` (candidateFn) + `UNREVIEWED` (entri 46).
- `callSiteErrors(kandidat, referensi, AP-B usulan)` = hanya `APPROVAL: entry 50e1b7356dcc … has no human approval
  reference` (sesuai harapan sampai approver mengisi).

## AP-C — prosedur ukur (owner, PowerShell, root repo)

```powershell
node scripts/build.mjs
(Get-FileHash dist/worker.js -Algorithm SHA256).Hash.ToLower(); (Get-Item dist/worker.js).Length   # → production
node scripts/experiments/esbuild/build.mjs                                                         # → provenance.artifact.sha256 / .bytes = experimental
node --version                                                                                     # harus v24.14.0 (EXPECTED.node)
```

Isi `EXPECTED.production = { sha256, bytes }` dan `EXPECTED.experimental = { sha256, bytes }` dengan angka itu. Logika
verifikasi tidak diubah. Nilai lama (REC-02A): production `2ea8fa4e…` / 1.483.054, experimental `48998823…` / 1.424.443.

## Aktivasi (sesudah persetujuan tertulis)

```powershell
git apply docs/rec02b-approvals/AP-A-reviewedAssets-Fn.diff      # lalu isi kolom approval declaredDivergences[3]
Copy-Item docs/rec02b-approvals/AP-B-callsites-manifest.PROPOSED.json alat-uji/rec01/proposal-d-callsites.json   # lalu isi approval entri 46 + note ACTIVE
#   isi EXPECTED di scripts/experiments/esbuild/evidence.mjs (AP-C)
git apply docs/rec02b-approvals/AP-D-feature-suite-runner.diff
```

## Pembaruan K2 (16-12-2026)

Owner memilih K2 untuk P1: salin konfigurasi, bukan data pribadi. Whitelist dihapus dari fitur Salin Event (backend dan
dialog). Fn baru: `b13ac06bba7239e7bf5f2a7c1f4d70367f427b7205dfcdfe85033d5f35b691ad`, 1.328.868 byte (fragmen
`0cf5618b…`).

| ID | Status K2 |
| --- | --- |
| AP-A | Diff diperbarui: `reviewedAssets.Fn` → `b13ac06b…`; `reason` mencatat delta PR #65 + perubahan K2 (opsi whitelist dihapus dari `MC56_OPT`). `approval` tetap `""` untuk diisi approver (tiga referensi lama + REC-02B AP-A). `git apply --check` lulus |
| AP-B | `candidateFn` → `b13ac06b…`. Entri 46 diturunkan ulang dari Fn K2: identitas `50e1b7356dcc…` (kind, owner `mc56Open>onsubmit`, guard, expression, method, endpoint) **tidak berubah**. Delta identitas development → K2: **+1 / −0**. 45 entri lama identik. Validasi dengan usulan ini: hanya `APPROVAL` (menunggu referensi) |
| AP-C | Angka 15/16-12-2026 (produksi `5c1fe3e9…` / 1.486.480, eksperimental `068d4608…` / 1.427.494, untuk Fn `7e750e40…`) **SUPERSEDED**, jangan dipakai. Ukur ulang dengan prosedur di atas sesudah build kandidat K2 |
| AP-D | Tetap: runner 14 → 15 suite (+ MCFITUR-56). `git apply --check` lulus |

Bukti tes terfokus owner untuk kandidat lama `7e750e40…` (semua PASS) dicatat di `docs/PROGRESS.md` (entri
16-12-2026) dan hanya berlaku untuk kandidat itu. Kandidat K2 perlu diverifikasi ulang. Harapan suite MCFITUR-56:
`15/15 scenarios passed`.

## AKTIF — aktivasi owner 16-12-2026 (K2 final)

Owner memverifikasi kandidat K2 (identitas Fn PASS, build PASS, MCFITUR-56 15/15, MCFITUR-52 10/10, mutan terdeteksi,
validator aktif 42/2 dan usulan 43/1 sesuai harapan, build eksperimental PASS) dan menyetujui keempat paket. Referensi
persetujuan = pesan owner "REC-02B — Final K2 Approval Activation" (16-12-2026); tidak ada nomor tiket atau reviewer lain.

| ID | Status | Isi aktif |
| --- | --- | --- |
| AP-A | **AKTIF** | `reviewedAssets.Fn` = `b13ac06bba7239e7bf5f2a7c1f4d70367f427b7205dfcdfe85033d5f35b691ad`; `approval` += `REC-02B-AP-A-OWNER-APPROVAL-2026-12-16 (Fn b13ac06b, K2)` (tiga referensi lama tetap) |
| AP-B | **AKTIF** | `alat-uji/rec01/proposal-d-callsites.json` 46 entri; entri 46 `50e1b7356dcc…` `approval` = `REC-02B-AP-B-OWNER-APPROVAL-2026-12-16`; `candidateFn` = `b13ac06b…`. Harapan validator: 44 PASS / 0 FAIL |
| AP-C | **AKTIF** | `EXPECTED.production` = `713b1b6b1ed2a7d308ba9b3ca77aff0ca96a208ac76a08865ab766f13beab10a` / 1.486.762; `EXPECTED.experimental` = `3ed9e3534611955c97ac77eead8febe63e80fa951e3476b5b6121e0b45b62888` / 1.427.523 |
| AP-D | **AKTIF** | runner 15 suite (+ `alat-uji/mcfitur56/test-salin-event.mjs`); unit test inventaris 15; komentar `regression.yml` |

Usulan di folder ini (`AP-A-reviewedAssets-Fn.diff`, `AP-B-callsites-manifest.PROPOSED.json`, `AP-D-feature-suite-runner.diff`)
tetap disimpan sebagai jejak usulan dengan penanda pending aslinya.
