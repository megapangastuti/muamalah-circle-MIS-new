# Proposal A — perubahan `scripts/tests/transition.test.mjs` (A9) — TIDAK AKTIF

Catatan privasi: plugin privasi menolak perintah Claude yang memproses salinan file ini secara terprogram, sehingga
`git diff` yang persis tidak dibuat oleh Claude. Hunk di bawah ditulis dari bagian file yang sudah dibaca sebelumnya
(baris T3.6b, sekitar baris 228–255 pada `b669ede`); maintainer menerapkannya secara manual dan membuat diff sendiri saat
review. Tidak ada asersi yang dihapus atau dilemahkan.

Revisi 2 (REC-01 release-blocker batch): logika yang diuji T3.6c kini juga diuji **secara nyata** di
`alat-uji/rec01/test-validator-proposals.mjs` (PA1–PA10, termasuk 16 bukti tidak valid), tanpa menyentuh file ini. Bukti
proposal A sekarang wajib memuat `harnessSha256` (64 hex). Bukti asli dari `rec01-vrep-behavior.mjs` sudah memuatnya,
sehingga hunk T3.6c di bawah tetap berlaku. Kasus "bukti tidak valid" sebaiknya ditambah satu: `harnessSha256` dihapus.

## 1. T3.6b — runner palsu hanya mengganti bukti T5-7b

Ganti baris:

```js
      const fake = output => () => ({ status:0, stdout:output });
```

dengan:

```js
      // REC-01: one runner serves both evidence subprocesses; the fake replaces only the T5-7b proof
      const fake = output => (cmd, args, o) => (/rel01-seen-behavior\.mjs$/.test(args[0]) ? { status:0, stdout:output } : spawnSync(cmd, args, o));
```

Alasan: setelah Proposal A, `evaluateEquivalents` juga menjalankan subprocess bukti T3-15 dengan runner yang sama.
Tanpa perubahan ini runner palsu T3.6b akan memberi bukti T5-7b ke validasi T3-15 dan kasus `fake(proof)` (harus lulus)
gagal. Semua kasus negatif T5-7b (`""`, `"{"`, `"{}"`, mutant tanpa bukti) tetap ditolak seperti sekarang.

## 2. T3.6c baru — sisipkan tepat sebelum `const presenceOn = Buffer.from(`

```js
  // T3.6c (REC-01): T3-15a/b behavioural evidence — the candidate passes; busy-guard, unlock and reachability
  // mutants of the remaining #vrf handler and missing, malformed, stale or mismatched evidence are rejected.
  {
    const f = path.join(ROOT, "dist", "worker.js");
    if (!fs.existsSync(f)) ok(false, "T3.6c REC-01 artifact required");
    else {
      const bytes = fs.readFileSync(f), base = bytes.toString("utf8").split("\n"), js = B.readBlob(base, "Fn");
      const H0 = 'c("#vrf").onsubmit=async b=>{', H1 = "}catch(w){mc31Fail(w,f)}}", GT = 'if(a==="laporan"||a==="kelola")return Ar(a,n,l,u);';
      const at = js.indexOf(H0), end = js.indexOf(H1, at), handler = at >= 0 && end > at ? js.slice(at, end + H1.length) : null;
      const once = (s) => js.split(s).length === 2;
      const mut = (name, edit) => { const l = base.slice(); B.writeBlob(l, "Fn", edit(js)); return mk("vrep-" + name, Buffer.from(l.join("\n"))); };
      const evalV = (file, runner = spawnSync) => AE.evaluateEquivalents(file, REG, [], runner).results["AE-CLIENT-PATCHES"];
      const ready = !!handler && once(H0) && once(GT) && handler.includes("if(mc31Busy(f))return;");
      const muts = ready ? {
        guard: mut("guard", (s) => s.replace(handler, handler.replace("if(mc31Busy(f))return;", ""))),
        unlock: mut("unlock", (s) => s.replace(handler, handler.replace("catch(w){mc31Fail(w,f)}", 'catch(w){y(w.message,"err"),K(f,!1)}'))),
        reachable: mut("reachable", (s) => s.replace(GT, 'if(a==="kelola")return Ar(a,n,l,u);')),
      } : {};
      const good = evalV(f), bad = Object.fromEntries(Object.entries(muts).map(([k, file]) => [k, evalV(file)]));
      const hash = sha(bytes), fnSha = sha(Buffer.from(js, "utf8"));
      const valid = { suite: "REC-01-T3-15", artifactSha256: hash, decodedFnSha256: fnSha, harnessDecodedSha256: fnSha, ok: true, passed: AE.VREP_REQUIRED, failed: [], postSites: 1 };
      const fakeV = (out) => (cmd, args, o) => (/rec01-vrep-behavior\.mjs$/.test(args[0]) ? { status: 0, stdout: out } : spawnSync(cmd, args, o));
      const invalid = ["", "{", "{}", { ...valid, artifactSha256: "0".repeat(64) }, { ...valid, decodedFnSha256: "0".repeat(64) }, { ...valid, ok: false },
        { ...valid, failed: ["M1"] }, { ...valid, passed: AE.VREP_REQUIRED.filter((x) => x !== "M2") }, { ...valid, postSites: 2 }, { ...valid, suite: "REL-01-T5-7b" }]
        .map((o) => evalV(f, fakeV(typeof o === "string" ? o : JSON.stringify(o))));
      ok(ready && good.ok && Object.keys(bad).length === 3 && Object.values(bad).every((x) => !x.ok && /T3-15/.test(x.info)) && invalid.every((x) => !x.ok) && evalV(f, fakeV(JSON.stringify(valid))).ok,
        "T3.6c actual T3-15 equivalent accepts the candidate and rejects guard / unlock / reachability mutants and missing, malformed, stale or mismatched evidence",
        JSON.stringify({ good, bad, invalid: invalid.map((x) => x.ok) }).slice(0, 1000));
    }
  }
```

Asumsi yang harus dicek reviewer: `B`, `mk`, `sha`, `REG`, `AE`, `spawnSync`, `ok` sudah tersedia di cakupan blok T3
(dipakai oleh T3.5/T3.6/T3.6b yang ada); `vrepProofErrors` gagal bila `fakeV` mengembalikan bukti valid tetapi sha
dihitung ulang berbeda — kasus `valid` memakai sha artefak dan Fn yang sama dengan evaluasi sehingga harus lulus.
Jumlah step A9 bertambah satu asersi (T3.6c); perubahan kebijakan gate tidak diperlukan (A9 tetap satu stage).
