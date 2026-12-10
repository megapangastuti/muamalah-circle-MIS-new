# Usulan terpisah: validator referensi persetujuan

Tidak diaktifkan. `declarationErrors()` saat ini hanya mewajibkan string tidak kosong dan
menolak karakter `@`; teks placeholder tanpa `@` dapat diterima. Validator struktural
tidak memverifikasi identitas atau persetujuan manusia yang sebenarnya.

Usulan minimal untuk review tersendiri: setelah pemeriksaan string saat ini, tolak referensi
yang mengandung `<`, `>`, `PLACEHOLDER`, `TBD` atau `TODO` tanpa membedakan huruf besar,
dan tolak referensi kosong. Pertahankan referensi historis yang sah termasuk fixture
`transition-test-fixture`; jangan mewajibkan format ticket baru secara retrospektif.

Tes negatif pada infrastruktur `scripts/tests/transition.test.mjs`: setiap token di atas,
spasi saja, nilai bukan string, dan alamat email harus ditolak; referensi historis dan fixture
yang ada tetap diterima. Tes tidak boleh menggantikan review manusia dan tidak boleh membuat
validator menyimpulkan bahwa referensi yang sekadar berbentuk benar adalah persetujuan sah.
Perubahan menambah asersi A9 dan memerlukan pembaruan hitungan evidence yang direview.
