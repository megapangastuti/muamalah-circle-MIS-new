# Proposal workflow CI eksperimen — belum diaktifkan

Dokumen untuk review, **bukan** workflow aktif. Membuat file di `.github/workflows/`, memasang dependency di CI, atau mengubah gate membutuhkan persetujuan terpisah. Job berikut bersifat manual (`workflow_dispatch`), tidak memakai rahasia atau akses produksi, tidak melakukan deploy, dan tidak menggantikan gate wajib. `npm ci` memasang tepat dependensi pada lockfile local-dev termasuk esbuild 0.28.2 dan binary workerd yang sesuai platform; perilaku install hooks dan ketersediaan binary pada runner harus divalidasi sebelum CI ini dianggap siap. Pin SHA action setelah review kebijakan supply chain. Gunakan hanya checkout/branch yang telah direview: job menjalankan kode dari checkout tersebut.

Rancangan file `.github/workflows/experimental-esbuild.yml` (jangan dibuat sebelum disetujui):

```yaml
name: Experimental esbuild compatibility
on:
  workflow_dispatch:
permissions:
  contents: read
jobs:
  evaluate:
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest]
    runs-on: ${{ matrix.os }}
    defaults:
      run:
        shell: pwsh
    steps:
      - uses: actions/checkout@v4
        with:
          persist-credentials: false
      - uses: actions/setup-node@v4
        with:
          node-version: 24.14.0
      - name: Install locked local test tools
        run: |
          npm ci --prefix alat-uji/local-dev
          if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
      - name: Remove only old experimental reports
        run: |
          $reports = @('tmp/esbuild-poc/phase3-differential.json', 'tmp/esbuild-poc/phase3-workerd.json')
          foreach ($report in $reports) { if (Test-Path -LiteralPath $report) { Remove-Item -LiteralPath $report } }
      - name: Build local production baseline and experimental bundle
        run: |
          node scripts/build.mjs
          if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
          node scripts/experiments/esbuild/build.mjs
          if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
      - name: Run synthetic compatibility checks
        run: |
          node scripts/experiments/esbuild/verify.mjs
          if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
          node scripts/experiments/esbuild/differential.mjs
          if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
          node scripts/experiments/esbuild/workerd.mjs
          if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
      - name: Write non-sensitive comparison metadata only
        run: |
          $diff = Get-Content -Raw tmp/esbuild-poc/phase3-differential.json | ConvertFrom-Json
          $runtime = Get-Content -Raw tmp/esbuild-poc/phase3-workerd.json | ConvertFrom-Json
          if ($diff.result -ne 'PASS' -or $diff.results.Count -ne 13 -or @($diff.results | Where-Object status -ne 'PASS').Count -ne 0) { throw 'Differential failed or incomplete' }
          if ($runtime.result -ne 'PASS' -or $runtime.preflight -ne 'PASS' -or $runtime.unexpectedApplicationEgress -ne 0) { throw 'Workerd failed' }
          $metadata = [ordered]@{
            sha256 = (Get-FileHash tmp/esbuild-poc/worker.mjs -Algorithm SHA256).Hash.ToLowerInvariant()
            bytes = (Get-Item tmp/esbuild-poc/worker.mjs).Length
            provenanceSha256 = (Get-FileHash tmp/esbuild-poc/provenance.json -Algorithm SHA256).Hash.ToLowerInvariant()
            differential = $diff.result
            scenarios = @($diff.results | ForEach-Object { "$($_.id):$($_.status)" })
            workerd = $runtime.result
            preflight = $runtime.preflight
            egress = $runtime.unexpectedApplicationEgress
            statuses = $runtime.statuses
          }
          New-Item -ItemType Directory -Force -Path ci-metadata | Out-Null
          $metadata | ConvertTo-Json -Depth 8 | Set-Content -Encoding utf8 ci-metadata/summary.json
      - uses: actions/upload-artifact@v4
        with:
          name: metadata-${{ matrix.os }}
          path: ci-metadata/summary.json
          if-no-files-found: error
          retention-days: 1
  compare:
    needs: evaluate
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          pattern: metadata-*
          path: ci-metadata
      - name: Compare Windows and Linux
        shell: pwsh
        run: |
          $a = Get-Content -Raw ci-metadata/metadata-ubuntu-latest/summary.json | ConvertFrom-Json
          $b = Get-Content -Raw ci-metadata/metadata-windows-latest/summary.json | ConvertFrom-Json
          foreach ($key in @('sha256', 'bytes', 'provenanceSha256', 'differential', 'workerd', 'preflight', 'egress')) {
            if ($a.$key -cne $b.$key) { throw "Platform mismatch: $key" }
          }
          if (($a.scenarios -join '|') -cne ($b.scenarios -join '|')) { throw 'Scenario results differ' }
          if (($a.statuses | ConvertTo-Json -Compress) -cne ($b.statuses | ConvertTo-Json -Compress)) { throw 'Runtime statuses differ' }
          Write-Host "MATCH: $($a.sha256), $($a.bytes) bytes"
```

Hanya `summary.json` yang diunggah; bundle, source Worker, fixture berisi data aplikasi, laporan lengkap, dan secrets tidak diunggah. Log otomatis CI juga harus direview agar tidak berisi data sensitif. `dist/worker.js` dibuat sementara di runner dari checkout, bukan diambil dari produksi. Guard sintetis, validasi input, pemeriksaan gate sebelum preflight, deny HTTP/TCP dan loopback tetap diwajibkan; kemungkinan DNS/UDP internal belum terjamin. Bila workerd tidak dapat berjalan di runner tertentu, job itu harus gagal atau secara eksplisit NOT VERIFIED; jangan ubahnya menjadi PASS. Bandingkan hash provenance selain byte bundle untuk mendeteksi perbedaan input/tool; kegagalan perbandingan perlu diteliti, bukan diabaikan. Workflow belum dijalankan, termasuk di Linux.
