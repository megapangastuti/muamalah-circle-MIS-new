# REC-01 — `scripts/tests/transition.test.mjs` revisi 3 (A + B + D) — TIDAK AKTIF

Revisi ini menggantikan bagian yang basi di `A-transition-test-hunks.md`. Bagian §1 (T3.6b) di file itu tetap berlaku
tanpa perubahan.

Claude tidak memproses `transition.test.mjs` secara terprogram (pembatasan privasi), sehingga hunk ini ditulis tangan.
Maintainer menerapkannya secara manual dan membuat `git diff` sendiri saat review.

Tidak ada asersi yang dihapus atau dilemahkan. Semua blok baru disisipkan tepat sebelum `const presenceOn = Buffer.from(`,
dengan urutan T3.6c → T3.6d → T3.6e. Diasumsikan nama-nama berikut sudah tersedia di cakupan blok T3 (dipakai
T3.5/T3.6/T3.6b): `B`, `mk`, `sha`, `REG`, `AE`, `spawnSync`, `ok`, `ROOT`, `path`, `fs`, dan `pathToFileURL`.

## 1. T3.6c — sama seperti `A-transition-test-hunks.md` §2, dengan dua koreksi

**(a)** Objek bukti `valid` wajib memuat `harnessSha256`. Ganti baris `const valid = …` dengan:

```js
      const valid = { suite: "REC-01-T3-15", artifactSha256: hash, decodedFnSha256: fnSha, harnessDecodedSha256: fnSha, harnessSha256: "f".repeat(64), ok: true, passed: AE.VREP_REQUIRED, failed: [], postSites: 1 };
```

**(b)** Tambahkan dua bukti tidak valid. Pada daftar `invalid`, sesudah `{ ...valid, suite: "REL-01-T5-7b" }`, sisipkan:

```js
        , { ...valid, harnessSha256: undefined }, { ...valid, harnessSha256: "XYZ" }
```

## 2. T3.6d — proposal B (lokasi listener MCFITUR-46)

```js
  // T3.6d (REC-01): AE-POLLING-LIFECYCLE accepts the candidate (exactly the four reviewed MCFITUR-46 listener sites) and
  // rejects a duplicated site, a removed site and the removal of the stale-response guard of the clash check.
  {
    const f = path.join(ROOT, "dist", "worker.js");
    if (!fs.existsSync(f)) ok(false, "T3.6d REC-01 artifact required");
    else {
      const base = fs.readFileSync(f, "utf8").split("\n"), js = B.readBlob(base, "Fn");
      // syntax-preserving mutants: S0 is a complete expression (duplicated with the comma operator); in S2 the
      // registration is turned into removeEventListener (one listener fewer, code still valid)
      const S0 = AE.MC46_SITES[0], S2 = AE.MC46_SITES[2], G = "if(my!==seq)return;";
      const once = (s) => js.split(s).length === 2;
      const mut = (name, edit) => { const l = base.slice(); B.writeBlob(l, "Fn", edit(js)); return mk("lsn-" + name, Buffer.from(l.join("\n"))); };
      const evalP = (file) => AE.evaluateEquivalents(file, REG, []).results["AE-POLLING-LIFECYCLE"];
      const ready = once(S0) && once(S2) && js.includes(G);
      const good = evalP(f);
      const bad = ready ? {
        duplicated: evalP(mut("dup", (s) => s.replace(S0, S0 + "," + S0))),
        removed: evalP(mut("rm", (s) => s.replace(S2, S2.replace("addEventListener(", "removeEventListener(")))),
        stale: evalP(mut("stale", (s) => s.split(G).join(""))),
      } : {};
      ok(ready && good.ok && Object.keys(bad).length === 3 && Object.values(bad).every((x) => !x.ok && /MCFITUR-46/.test(x.info)),
        "T3.6d MCFITUR-46 listener sites: candidate accepted; duplicated, removed and stale-guard mutants rejected",
        JSON.stringify({ good, bad }).slice(0, 1000));
    }
  }
```

## 3. T3.6e — proposal D (`AE-CLIENT-CALLSITES`)

Prasyarat: `alat-uji/rec01/proposal-d-callsites.json` adalah manifest yang **sudah disetujui manusia**. Tanpa manifest
itu, T3.6e gagal. Ini disengaja: aktivasi tanpa persetujuan tidak boleh lulus.

```js
  // T3.6e (REC-01): AE-CLIENT-CALLSITES accepts the candidate with the human-approved, candidate-bound manifest.
  // (1) digest binding, through the real equivalent: a changed Fn without a re-reviewed manifest is rejected with BINDING.
  // (2) call-site semantics, separately: the manifest is re-bound (test only) to each mutant's Fn digest so that only the
  //     semantic check can reject; every mutant must be rejected for its specific reason and without any BINDING error.
  // (3) manifest integrity: empty, unapproved, stale and digest-inconsistent manifests are rejected for their reason.
  {
    const f = path.join(ROOT, "dist", "worker.js"), mf = path.join(ROOT, "alat-uji", "rec01", "proposal-d-callsites.json");
    if (!fs.existsSync(f) || !fs.existsSync(mf)) ok(false, "T3.6e REC-01 artifact and approved call-site manifest required");
    else {
      const D = await import(pathToFileURL(path.join(ROOT, "alat-uji", "rec01", "proposal-d-callsites.mjs")).href);
      const base = fs.readFileSync(f, "utf8").split("\n"), js = B.readBlob(base, "Fn"), man = JSON.parse(fs.readFileSync(mf, "utf8"));
      const rFn = B.readBlob(fs.readFileSync(path.join(ROOT, REG.activeReference.file), "utf8").split("\n"), "Fn");
      const once = (a, b, s = js) => (s.split(a).length === 2 ? s.replace(a, b) : null);
      const evalC = (file) => AE.evaluateEquivalents(file, REG, []).results["AE-CLIENT-CALLSITES"];
      const good = evalC(f);
      // (1) binding — real equivalent, unbound mutant
      const lb = base.slice(); B.writeBlob(lb, "Fn", js + "\n;void 0;");
      const bound = evalC(mk("cs-bind", Buffer.from(lb.join("\n"))));
      const bindOk = !bound.ok && /BINDING: manifest\.candidateFn/.test(bound.info);
      // (2) semantics — re-bound manifest, specific reason, no BINDING error
      const KC = 'T("kendali/checkin",{fresh:!0})', rel = once(KC, "null");
      const sem = {
        interval: [js + "\n;setInterval(()=>0,1e3);", /^COUNT: setInterval\(/],
        intervalDuration: [once("setInterval(mc19Ping,6e4)", "setInterval(mc19Ping,6e3)"), /^UNREVIEWED: setInterval .*mc19Ping,6e3/],
        fetchEndpoint: [once('fetch("/api/public/daftar-opsi")', 'fetch("/api/public/daftar-opsi2")'), /^UNREVIEWED: fetch .*daftar-opsi2/],
        endpoint: [once(KC, 'T("kendali/checkout",{fresh:!0})'), /^UNREVIEWED: T .*"kendali\/checkout"/],
        method: [once('T("kendali/checkin",{method:"PUT"', 'T("kendali/checkin",{method:"POST"'), /^UNREVIEWED: T .*POST "kendali\/checkin"/],
        prefix: [once('T(`projects/${a}/acara`,{method:"POST",body:{newToken:!0}})', 'T(`projects/${a}/akses`,{method:"POST",body:{newToken:!0}})'), /^UNREVIEWED: T .*\/akses`/],
        relocated: [rel && once("function mcSData(){", "function mcSData(){void 0&&" + KC + ";", rel), /^UNREVIEWED: T .* in mcSData/],
      };
      const semRes = Object.fromEntries(Object.entries(sem).map(([k, [m, re]]) => {
        if (!m) return [k, "mutant not built"];
        const errs = D.callSiteErrors(m, rFn, { ...man, candidateFn: D.sha(m) });
        return [k, errs.some((e) => re.test(e)) && !errs.some((e) => /^BINDING:/.test(e)) ? true : errs.slice(0, 2).join(" | ") || "not rejected"];
      }));
      // (3) manifest integrity
      const e0 = man.sites[0];
      const badMan = {
        empty: [{ ...man, sites: [] }, /^ENTRY: .*missing or empty/],
        unapproved: [{ ...man, sites: [{ ...e0, approval: "" }, ...man.sites.slice(1)] }, /^APPROVAL: /],
        stale: [{ ...man, sites: [...man.sites, { ...e0, guard: e0.guard + "x", sha256: D.identity(e0.kind, e0.owner, e0.guard + "x", e0.expression) }] }, /^STALE: /],
        digest: [{ ...man, sites: [{ ...e0, expression: e0.expression + " " }, ...man.sites.slice(1)] }, /^ENTRY: .*digest does not match/],
      };
      const manRes = Object.fromEntries(Object.entries(badMan).map(([k, [m, re]]) => [k, D.callSiteErrors(js, rFn, m).some((e) => re.test(e))]));
      ok(good.ok && bindOk && Object.values(semRes).every((x) => x === true) && Object.values(manRes).every(Boolean),
        "T3.6e reviewed call sites: candidate accepted; unbound Fn change rejected (BINDING); interval / fetch / T same-count replacements, new interval, same-prefix and relocation rejected for their specific reason; empty, unapproved, stale and digest-inconsistent manifests rejected",
        JSON.stringify({ good, bound, semRes, manRes }).slice(0, 1000));
    }
  }
```

Catatan reviewer: T3.6e membaca snapshot reference (`REG.activeReference.file`) dengan cara yang sama seperti
`active-equivalents.mjs`. Snapshot itu ada di checkout dan di CI.

## 4. Jumlah PASS transition

Revisi 4 (koreksi review): struktur T3.6e berubah, tetapi tetap **satu** asersi, sehingga jumlahnya tidak berubah.
Ada tiga asersi baru (T3.6c, T3.6d, T3.6e), sehingga `TRANSITION_PASS` 53 → **56**. Lihat
`docs/rec01-approvals/3-transition-count.diff` (revisi 3). Ini perubahan kebijakan gate dan butuh persetujuan; catatan
lama "kebijakan gate tidak berubah" tidak berlaku lagi.
