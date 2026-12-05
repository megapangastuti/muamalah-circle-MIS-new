#!/usr/bin/env python3
"""Ganti semua ID Notion lama di worker-asli.js dengan ID baru dari id-map.tsv.
Pakai:  python3 ganti-id.py [input.js] [output.js]
Menangani ID bergaris (xxxxxxxx-xxxx-...) dan tanpa garis (32 heksadesimal)."""
import re, sys
src = sys.argv[1] if len(sys.argv) > 1 else "worker-asli.js"
dst = sys.argv[2] if len(sys.argv) > 2 else "worker.js"
peta = {}
for baris in open("id-map.tsv", encoding="utf-8"):
    if baris.startswith("#") or not baris.strip():
        continue
    lama, baru = baris.split("\t")[:2]
    peta[lama.lower()] = baru.lower()
    peta[lama.replace("-", "").lower()] = baru.replace("-", "").lower()
kode = open(src, encoding="utf-8").read()
hitung = {}
def ganti(m):
    k = m.group(0).lower()
    if k in peta:
        hitung[k] = hitung.get(k, 0) + 1
        return peta[k]
    return m.group(0)
pola = re.compile(r"(?<![0-9a-fA-F])([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}|[0-9a-fA-F]{32})(?![0-9a-fA-F])")
hasil = pola.sub(ganti, kode)
open(dst, "w", encoding="utf-8").write(hasil)
sisa = sorted({m.group(0) for m in pola.finditer(hasil) if "68f8" in m.group(0) and not m.group(0).replace("-", "").startswith("42a66c05")})
print(f"Diganti: {sum(hitung.values())} kemunculan dari {len(hitung)} ID unik -> {dst}")
print("ID lama yang tersisa:", sisa if sisa else "tidak ada")
