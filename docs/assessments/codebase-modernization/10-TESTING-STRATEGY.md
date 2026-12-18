# Strategi pengujian dan regresi

Asesmen historis pada `c87465d` mencatat 16 unit lulus. Gate penuh mencatat 14 PASS, 1 FAIL pada A4, 0 NOT RUN dan P1 NOT APPLICABLE. Perbaikan A4 masuk melalui PR #91 dan tes tambahan melalui PR #97.

Pada `5837832`, GitHub Actions mencatat langkah unit arsitektur, gate penuh, dan suite fitur lulus. Kebijakan aktif mensyaratkan 15 tahap PASS, 0 FAIL, 0 NOT RUN, serta P1 NOT APPLICABLE. Inventaris berisi 22 suite. [Regresi development](https://github.com/megapangastuti/muamalah-circle-MIS-new/actions/runs/50243750625)

PR #100 juga lulus regresi serta eksperimen Linux, Windows, dan pembandingan hasilnya. Bukti berlaku pada tree yang dipromosikan. [Regresi PR #100](https://github.com/megapangastuti/muamalah-circle-MIS-new/actions/runs/50243800042) · [Verifikasi lintas platform](https://github.com/megapangastuti/muamalah-circle-MIS-new/actions/runs/50243800068)

Asesmen SEC-06 memakai fixture sintetis. Karakterisasi eksperimental menjadi masukan untuk tes wajib setelah kontrak disepakati. Pengujian rilis dan UAT mengikuti proses terpisah.
