# Strategi pengujian dan regresi

Asesmen historis pada `c87465d` mencatat 16 unit lulus. Gate penuh mencatat 14 PASS, 1 FAIL pada A4, 0 NOT RUN dan P1 NOT APPLICABLE. Perbaikan A4 masuk melalui PR #91 dan tes tambahan melalui PR #97.

Pada `5837832`, GitHub Actions mencatat langkah unit arsitektur, gate penuh, dan suite fitur lulus. Kebijakan aktif mensyaratkan 15 tahap PASS, 0 FAIL, 0 NOT RUN, serta P1 NOT APPLICABLE. Inventaris berisi 22 suite. [Regresi development](https://github.com/megapangastuti/muamalah-circle-MIS-new/actions/runs/50243750625)

PR #100 juga lulus regresi serta eksperimen Linux, Windows, dan pembandingan hasilnya. Bukti berlaku pada tree yang dipromosikan. [Regresi PR #100](https://github.com/megapangastuti/muamalah-circle-MIS-new/actions/runs/50243800042) · [Verifikasi lintas platform](https://github.com/megapangastuti/muamalah-circle-MIS-new/actions/runs/50243800068)

Pada `9998640`, hanya sepuluh dokumen dari PR #101 yang berbeda terhadap baseline SEC-06. Regresi pascamerge lulus pada commit tersebut. PR #102 mempromosikan tree yang sama ke `main` pada `9336835` dengan regresi dan verifikasi lintas platform lulus. [Regresi development](https://github.com/megapangastuti/muamalah-circle-MIS-new/actions/runs/50419251554) · [Promosi main](https://github.com/megapangastuti/muamalah-circle-MIS-new/pull/102)

Asesmen SEC-06 selesai memakai fixture sintetis pada baseline `5837832`. Bukti rinci tetap di workspace privat. Karakterisasi eksperimental menjadi masukan untuk tes wajib setelah kontrak disepakati. Pengujian rilis dan UAT mengikuti proses terpisah.

Fase D1 memakai Wrangler lokal, binding lokal, fixture sintetis, dan direktori state terisolasi. Uji file SQL berversi dari database kosong dan versi sebelumnya. Jalankan pemeriksaan foreign key, idempotensi backfill, kontrak repository, keyset pagination, rencana query, stale-version conflict, atomic batch rollback, quota dan overload. Ukur `meta.rows_read`, `meta.rows_written`, ukuran, waktu, serta request KV dan Notion. Shadow read membandingkan hasil tersortir, field publik, dan kasus error sebelum perubahan sumber baca. Simulasikan kegagalan dan replay pasca-cutover sebelum writer berpindah. Gate H/A dan suite fitur tetap menjadi dasar perubahan kode. [Wrangler lokal](https://developers.cloudflare.com/d1/best-practices/local-development/) · [Migrasi SQL](https://developers.cloudflare.com/d1/reference/migrations/)
