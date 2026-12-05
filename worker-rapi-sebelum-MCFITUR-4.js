// Website MIS Muamalah Circle — hasil build. Tempel seluruh isi file ini di editor Cloudflare Worker.

var nn = "2025-09-03",
  ht = "42a66c05-68f8-808f-9a46-f9b3fdfdaff8",
  Pe = "42a66c05-68f8-81bb-9ace-000b18e88535",
  Be = "1_7mOisn_f8OE2erb7t1HQNk1Can-8Q70",
  ti = "https://docs.google.com/spreadsheets/d/1cn05DK2JFsKG_WT8qw6bTGAolppk_c55_MP05eI0s1E/edit?usp=sharing",
  sn = "https://docs.google.com/spreadsheets/d/1MNgRZlykgQgabyqCv6FAwgm0JyItvkUJk5L9tIDK8ac/edit",
  bt = "42a66c05-68f8-810f-8632-f7ccb47347b4",
  ee = [
    {
      key: "admin-komunitas",
      name: "Admin Komunitas",
      icon: "\u{1F4F1}",
      aliases: ["Admin Komunitas"],
      page: "42a66c05-68f8-81a7-88f0-c288586591a2",
      drive: "https://drive.google.com/drive/folders/1MwkQYuIf-TwnRh6BoRPFFNyxn8h9z80W",
      todo: "42a66c05-68f8-81f6-b314-000bfb0730d3",
      jobdesk: "42a66c05-68f8-8149-807e-000ba567fbef",
      report: "42a66c05-68f8-81ae-9077-000b04314b3d",
      extra: [{ title: "Bukti TF Dana Event", ds: "42a66c05-68f8-8174-9210-000b629d08f7" }],
    },
    {
      key: "finance",
      name: "Finance & Business Development",
      icon: "\u{1F3E6}",
      aliases: ["Finance & Business Development", "Admin Keuangan", "Keuangan", "Bendahara"],
      page: "42a66c05-68f8-810f-a810-ddabb6521882",
      drive: "https://drive.google.com/drive/folders/125XMC75dkx3t2NQtBcpaaLHDH12lz8IE",
      todo: "42a66c05-68f8-8177-8c90-000be0b861d7",
      jobdesk: "42a66c05-68f8-81d1-860c-000b463b76af",
      report: "42a66c05-68f8-8179-8381-000be133f14f",
      extra: [
        { title: "Database Keuangan 1", ds: "42a66c05-68f8-810b-ab0e-000b8c64d680" },
        { title: "Database Keuangan 2", ds: "42a66c05-68f8-8102-89da-000bc0cc8ade" },
      ],
    },
    {
      key: "program",
      name: "Program",
      icon: "\u{1F468}\u{1F3FB}\u200D\u{1F4BB}",
      aliases: ["Program", "Divisi Program"],
      page: "42a66c05-68f8-8103-a474-e42739503d52",
      drive: "https://drive.google.com/drive/folders/1J1vuOTKSPdXIuMkiYbAYW1pyeBdon2_M",
      todo: "42a66c05-68f8-8111-8f52-000be6f08209",
      jobdesk: "42a66c05-68f8-81b5-9737-000b91c7ff75",
      report: "42a66c05-68f8-81fa-a116-000ba4884078",
      extra: [],
    },
    {
      key: "media",
      name: "Media",
      icon: "\u{1F3A8}",
      aliases: ["Media", "Divisi Media"],
      page: "42a66c05-68f8-81a2-9f98-d6c4490ac1ab",
      drive: "https://drive.google.com/drive/folders/1JxYSbTfKm5w_N3_3tBjGk8pHr8sDrdSQ",
      todo: "42a66c05-68f8-81f5-bd7a-000b9fd8f0a8",
      jobdesk: "42a66c05-68f8-81bc-ad84-000b6349813c",
      report: "42a66c05-68f8-8160-acf7-000bcd233b0f",
      extra: [],
    },
    {
      key: "komunitas",
      name: "Komunitas",
      icon: "\u{1F91D}",
      aliases: ["Komunitas", "Divisi Komunitas"],
      page: "42a66c05-68f8-81db-a5bc-c42e3e05895e",
      drive: "",
      todo: "42a66c05-68f8-8162-a71d-000b2c77f758",
      jobdesk: "42a66c05-68f8-8176-9233-000b4b818eb2",
      report: "42a66c05-68f8-81e9-b74a-000bf6d9ab3f",
      extra: [],
    },
    {
      key: "multimedia",
      name: "Multimedia",
      icon: "\u{1F3AC}",
      aliases: ["Multimedia", "Multimedia & Broadcasting"],
      page: "42a66c05-68f8-816a-a097-e447b82a481b",
      drive: "",
      todo: "42a66c05-68f8-8149-ad03-000b03eb5549",
      jobdesk: "42a66c05-68f8-81c6-ad01-000b4e36c470",
      report: "42a66c05-68f8-81bb-a11f-000b5073f3f3",
      extra: [],
      pages: [
        { title: "Jadwal Piket Multimedia", icon: "\u{1F4C5}", page: "42a66c05-68f8-8135-9a70-c2e8a9706782" },
        { title: "Playlist Kajian", icon: "\u{1F39E}\uFE0F", page: "42a66c05-68f8-81d0-b358-f3a07a58f61c" },
        { title: "Konten Website", icon: "\u{1F4F0}", page: "42a66c05-68f8-810a-8c79-e956fe52c344" },
      ],
    },
  ],
  ii = [
    {
      group: "Manajemen Komunitas",
      title: "Panduan Dashboard",
      icon: "\u{1F4D8}",
      ds: "42a66c05-68f8-8170-a1cc-000bce639622",
      roles: "KPSB",
    },
    {
      group: "Manajemen Komunitas",
      title: "Struktur Komunitas",
      icon: "\u{1FAC2}",
      page: "42a66c05-68f8-81e4-b7a5-cf022362e121",
      roles: "KPSB",
    },
    {
      group: "Manajemen Komunitas",
      title: "Notulensi Rapat",
      icon: "\u{1F4D2}",
      ds: "42a66c05-68f8-814f-a840-000b0b87f646",
      roles: "KPSB",
      write: "KP",
    },
    {
      group: "Manajemen Komunitas",
      title: "Account (Akun Komunitas)",
      icon: "\u{1F510}",
      ds: "42a66c05-68f8-810a-8b44-000b6d8fb862",
      roles: "K",
    },
    {
      group: "Manajemen Komunitas",
      title: "Akses Website (Login)",
      icon: "\u{1F6E1}\uFE0F",
      ds: Pe,
      roles: "K",
      write: "K",
    },
    {
      group: "Database",
      title: "Database Member",
      icon: "\u{1F465}",
      ds: "42a66c05-68f8-8199-9abe-000bebc59e5e",
      roles: "KP",
    },
    {
      group: "Database",
      title: "Database Pemateri",
      icon: "\u{1F3A4}",
      ds: "42a66c05-68f8-8167-8c3d-000be2bc1dc1",
      roles: "KP",
      write: "KP",
    },
    {
      group: "Database",
      title: "Database MC",
      icon: "\u{1F399}\uFE0F",
      ds: "42a66c05-68f8-81a4-a795-000bcb7a078b",
      roles: "KP",
      write: "KP",
    },
    {
      group: "Database",
      title: "Database Bank Soal",
      icon: "\u2753",
      ds: "42a66c05-68f8-8149-9b2f-000b8a5a532f",
      roles: "KP",
      write: "KP",
    },
    {
      group: "Database",
      title: "Database Link Penting",
      icon: "\u{1F517}",
      ds: "42a66c05-68f8-8162-a1c6-000ba89805da",
      roles: "KPSB",
      write: "KP",
    },
    {
      group: "Database",
      title: "Laporan Weekly",
      icon: "\u{1F5D3}\uFE0F",
      ds: "42a66c05-68f8-81d3-991d-000bd3b4168f",
      roles: "KP",
      write: "KP",
    },
    {
      group: "Database",
      title: "Weekly Report Feedback",
      icon: "\u{1F4AC}",
      ds: "42a66c05-68f8-819d-87a7-000bb056bd69",
      roles: "KP",
      write: "K",
    },
    {
      group: "Database",
      title: "Laporan Berita Acara",
      icon: "\u{1F4DD}",
      ds: "42a66c05-68f8-81cf-b869-000bca9e4eb7",
      roles: "KP",
      write: "KP",
    },
    {
      group: "Database",
      title: "Daily Check In",
      icon: "\u2705",
      ds: "42a66c05-68f8-81c8-827f-000b7ae611f5",
      roles: "KPS",
      write: "KPS",
    },
    {
      group: "Database",
      title: "Link File Database",
      icon: "\u{1F4C1}",
      page: "42a66c05-68f8-81e4-a82c-d5c661d18037",
      roles: "KPS",
    },
    {
      group: "Database",
      title: "Database Divisi (semua)",
      icon: "\u{1F5C2}\uFE0F",
      page: "42a66c05-68f8-812b-8f2d-ec78450afe39",
      roles: "K",
    },
    {
      group: "Database",
      title: "Form & Hasil Proposal & LPJ (lama)",
      icon: "\u{1F4D1}",
      page: "42a66c05-68f8-8109-8331-d9eb06e43f67",
      roles: "K",
    },
    {
      group: "SOP & Arsip",
      title: "SOP",
      icon: "\u{1F4D0}",
      page: "42a66c05-68f8-815a-924e-f9af61af4c63",
      roles: "KPSB",
    },
    {
      group: "SOP & Arsip",
      title: "S.O.P Event",
      icon: "\u{1F3AA}",
      page: "42a66c05-68f8-8196-be55-ff72399a939b",
      roles: "KPS",
    },
    {
      group: "SOP & Arsip",
      title: "Arsip",
      icon: "\u{1F5C4}\uFE0F",
      page: "42a66c05-68f8-818a-9078-cf8924461f9c",
      roles: "K",
    },
    {
      group: "Volunteer",
      title: "Volunteer Project",
      icon: "\u{1F4BC}",
      page: "42a66c05-68f8-81f9-8672-c067ca278cb7",
      roles: "KP",
    },
    {
      group: "Volunteer",
      title: "Amalah x Muamalah Circle",
      icon: "\u{1F932}",
      page: "42a66c05-68f8-81f3-adc4-fe980e0e8eb8",
      roles: "KP",
    },
    { group: "Koordinator", title: "Halaman Koordinator", icon: "\u{1F451}", page: bt, roles: "K" },
  ];
var Ee = "42a66c05-68f8-814f-a840-000b0b87f646",
  qe = "42a66c05-68f8-81c8-827f-000b7ae611f5",
  wt = "42a66c05-68f8-8162-a1c6-000ba89805da",
  sa = "Asia/Jakarta",
  $e = "42a66c05-68f8-8116-ac57-000b305f2e42",
  Ce = "42a66c05-68f8-8116-bfb9-000bcb3236b5",
  be = "42a66c05-68f8-8150-8b47-000b4c2f9d32",
  Za = "42a66c05-68f8-8170-a1cc-000bce639622",
  yt = "42a66c05-68f8-8131-8fc8-000b937cda40",
  St = "42a66c05-68f8-81c6-bac9-000befcc0f15",
  Ne = "42a66c05-68f8-81d3-991d-000bd3b4168f",
  Pt = "42a66c05-68f8-81e4-b7a5-cf022362e121",
  rn = "42a66c05-68f8-81f9-8672-c067ca278cb7",
  jt = "42a66c05-68f8-812b-946b-d1e226e9b33f",
  Fe = {
    "admin-komunitas": {
      notulensi: "Admin Komunitas",
      sop: ["Admin Komunitas"],
      link: ["Admin Komunitas"],
      weekly: ["Admin Komunitas"],
      checkin: ["Admin Komunitas"],
      checklist: "Admin Komunitas",
      jobdeskSop: [],
    },
    finance: {
      notulensi: "Finance & Business Development",
      sop: ["Admin Keuangan"],
      link: ["Bendahara"],
      weekly: ["Admin Keuangan"],
      checkin: ["Keuangan"],
      checklist: "Finance & Business Development",
      jobdeskSop: [],
    },
    program: {
      notulensi: "Program",
      sop: ["Divisi Program"],
      link: ["Program"],
      weekly: ["Program"],
      checkin: ["Program"],
      checklist: "Program",
      jobdeskSop: ["Program", "PIC", "Pemateri", "MC/Host", "Khusus"],
    },
    media: {
      notulensi: "Media",
      sop: ["Divisi Media"],
      link: ["Media"],
      weekly: ["Media"],
      checkin: ["Media"],
      checklist: "Media",
      jobdeskSop: ["Media"],
    },
    komunitas: {
      notulensi: "Komunitas",
      sop: ["Divisi Komunitas"],
      link: ["Komunitas"],
      weekly: ["Komunitas"],
      checkin: ["Komunitas"],
      checklist: "Komunitas",
      jobdeskSop: [],
    },
    multimedia: {
      notulensi: "Multimedia",
      sop: [],
      link: [],
      weekly: ["Multimedia"],
      checkin: [],
      checklist: "Multimedia",
      jobdeskSop: ["Livestreamer"],
    },
  },
  on = ["General", "Notulensi"],
  q = {
    hub: "42a66c05-68f8-815d-8798-f9d855b0640c",
    projects: "42a66c05-68f8-81d5-acba-000bb767b3e2",
    taskBoard: "42a66c05-68f8-81ee-b5a6-000b310c0079",
    dbs: [
      {
        key: "team",
        title: "Team, Role & Jobdesk",
        icon: "\u{1F465}",
        ds: "42a66c05-68f8-810d-85ff-000b5a4c36a8",
      },
      {
        key: "timeline",
        title: "Timeline & Milestone",
        icon: "\u{1F5D3}\uFE0F",
        ds: "42a66c05-68f8-81e7-8fde-000b73414124",
      },
      { key: "mom", title: "Notulensi (MoM)", icon: "\u{1F4D2}", ds: "42a66c05-68f8-81ac-9441-000bb961c5c3" },
      { key: "sop", title: "SOP & Workflow", icon: "\u{1F4D0}", ds: "42a66c05-68f8-81ee-8c20-000bc9ecb83d" },
      {
        key: "resources",
        title: "Resources & Files",
        icon: "\u{1F4C1}",
        ds: "42a66c05-68f8-818b-9374-000b6ffe3bdc",
      },
      {
        key: "deliverables",
        title: "Deliverables / Output",
        icon: "\u{1F4E6}",
        ds: "42a66c05-68f8-81b3-848a-000b895cff7b",
      },
      {
        key: "konten",
        title: "Konten Website",
        icon: "\u{1F4F0}",
        ds: "42a66c05-68f8-81b6-a3fe-000bc5b0cb3d",
      },
      {
        key: "issue",
        title: "Issue / Kendala",
        icon: "\u26A0\uFE0F",
        ds: "42a66c05-68f8-81bf-b5c2-000be1de6948",
      },
      {
        key: "evaluation",
        title: "Evaluation & Closing",
        icon: "\u{1F3C1}",
        ds: "42a66c05-68f8-8114-87bd-000b984987b8",
      },
      {
        key: "database",
        title: "Database Project",
        icon: "\u{1F5C2}\uFE0F",
        ds: "42a66c05-68f8-81d9-a0d6-000b52eb9912",
      },
    ],
    pages: [
      { title: "Volunteer Hub", icon: "\u{1F310}", page: "42a66c05-68f8-815d-8798-f9d855b0640c" },
      { title: "Panduan Volunteer", icon: "\u{1F4D8}", page: "42a66c05-68f8-81b4-b423-fca44224b230" },
      { title: "Timeline Kegiatan", icon: "\u{1F5D3}\uFE0F", page: "42a66c05-68f8-81f8-9cdf-fb01dfdbf5f6" },
      { title: "Daftar Project", icon: "\u{1F4BC}", page: "42a66c05-68f8-8188-8d34-ca9abe50046b" },
      { title: "SOP & Guideline", icon: "\u{1F4D0}", page: "42a66c05-68f8-8190-bfeb-daf395407275" },
      { title: "Jadwal Kegiatan", icon: "\u{1F4C5}", page: "42a66c05-68f8-81f8-a2a3-edbc7cf415b5" },
      { title: "Notulensi Volunteer", icon: "\u{1F4D2}", page: "42a66c05-68f8-81b9-a5c7-ce1ba27a52fe" },
      { title: "Link Penting", icon: "\u{1F517}", page: "42a66c05-68f8-81dd-ae66-d11c421eab34" },
      { title: "FAQ & Kontak", icon: "\u2753", page: "42a66c05-68f8-81ed-bd75-cb8099a29b6a" },
      { title: "Master Dashboard Project", icon: "\u{1F4BB}", page: "42a66c05-68f8-8153-b211-f6c02ace73ad" },
      { title: "Amalah x Muamalah Circle", icon: "\u{1F932}", page: "42a66c05-68f8-81f3-adc4-fe980e0e8eb8" },
    ],
  },
  ln = [
    {
      group: "SOP & Arsip",
      title: "SOP Jobdesk Kajian",
      icon: "\u{1F9E9}",
      ds: yt,
      roles: "KPS",
      write: "KP",
    },
    { group: "SOP & Arsip", title: "Smart Muamalah Class (SOP)", icon: "\u{1F4DA}", page: jt, roles: "KPS" },
    {
      group: "Program Kerja",
      title: "Program Kerja",
      icon: "\u{1F3AF}",
      page: "42a66c05-68f8-8144-b8cd-ecaad0fd19df",
      roles: "KP",
    },
    {
      group: "Program Kerja",
      title: "Kajian Muamalah",
      icon: "\u{1F4DA}",
      page: "42a66c05-68f8-81fc-bc13-da0b19b66297",
      roles: "KP",
    },
    {
      group: "Program Kerja",
      title: "Laporan Berita Acara Event",
      icon: "\u{1F4DD}",
      page: "42a66c05-68f8-816c-a975-fc3f026ab078",
      roles: "KP",
    },
    {
      group: "Program Kerja",
      title: "Content Request",
      icon: "\u{1F3A8}",
      page: "42a66c05-68f8-8167-829a-db2384d64b65",
      roles: "KP",
    },
    {
      group: "Keuangan",
      title: "Bukti Transfer",
      icon: "\u{1F4B8}",
      page: "42a66c05-68f8-81e7-90a5-c770e726a0ba",
      roles: "KP",
    },
    {
      group: "Keuangan",
      title: "Dashboard Amalah ID",
      icon: "\u{1F6CD}\uFE0F",
      page: "42a66c05-68f8-8112-bc01-e5385e1ca3c0",
      roles: "KP",
    },
    {
      group: "Koordinator",
      title: "Monthly Report",
      icon: "\u{1F4C8}",
      page: "42a66c05-68f8-81d9-85f9-e4bd8bf598b1",
      roles: "K",
    },
    {
      group: "Koordinator",
      title: "Planning",
      icon: "\u{1F9ED}",
      page: "42a66c05-68f8-81c4-a2d9-e679e376232d",
      roles: "K",
    },
    {
      group: "Koordinator",
      title: "Ide, Saran & Kritik",
      icon: "\u{1F4A1}",
      page: "42a66c05-68f8-81a4-855f-e2d50e57c51c",
      roles: "K",
    },
    {
      group: "Koordinator",
      title: "Sistem Apresiasi Bulanan",
      icon: "\u{1F3C5}",
      page: "42a66c05-68f8-81cf-8240-e741e94a65d2",
      roles: "K",
    },
  ],
  vt = [
    "1-1100 Kas",
    "1-1200 Bank",
    "1-1300 Piutang",
    "1-1400 Uang Muka Kegiatan",
    "1-1500 Perlengkapan",
    "1-2100 Peralatan",
    "1-2900 Akumulasi Penyusutan",
    "2-1100 Utang Usaha",
    "2-1200 Utang Lain-lain",
    "2-1300 Pendapatan Diterima di Muka",
    "3-1000 Aset Neto Tanpa Pembatasan",
    "3-2000 Aset Neto Dengan Pembatasan",
    "4-1100 Infaq dan Donasi",
    "4-1200 Pendaftaran Peserta",
    "4-1300 Sponsorship",
    "4-1400 Subsidi Bagian Pusat",
    "4-1500 Penjualan Produk Amalah",
    "4-1900 Pendapatan Lain-lain",
    "5-1100 Honor Pemateri",
    "5-1200 Konsumsi",
    "5-1300 Sewa Tempat dan Alat",
    "5-1400 Langganan Aplikasi",
    "5-1500 Publikasi dan Desain",
    "5-1600 Transportasi",
    "5-1700 Perlengkapan dan ATK",
    "5-1800 Biaya Administrasi Bank",
    "5-1900 Beban Lain-lain",
  ],
  xa = [
    ["1. Sebelum Acara", "Program", "Tentukan tema, judul & sasaran kegiatan", -14],
    ["1. Sebelum Acara", "Program", "Hubungi & konfirmasi pemateri", -12],
    ["1. Sebelum Acara", "Program", "Tentukan MC / moderator", -12],
    ["1. Sebelum Acara", "Program", "Susun TOR & rundown acara", -10],
    ["1. Sebelum Acara", "Program", "Ajukan proposal kegiatan di website (menu Pengajuan)", -10],
    ["1. Sebelum Acara", "Finance & Business Development", "Siapkan anggaran & honor pemateri", -7],
    ["1. Sebelum Acara", "Media", "Desain poster, caption & materi publikasi", -8],
    ["1. Sebelum Acara", "Media", "Publikasi di Instagram & kanal komunitas", -7],
    ["1. Sebelum Acara", "Admin Komunitas", "Buka pendaftaran & broadcast ke grup", -7],
    ["1. Sebelum Acara", "Komunitas", "Ajak anggota & mitra komunitas", -6],
    ["1. Sebelum Acara", "Multimedia", "Siapkan link Zoom / streaming & uji perangkat", -2],
    ["1. Sebelum Acara", "Program", "Kirim link, rundown & materi ke pemateri dan MC", -2],
    ["1. Sebelum Acara", "Admin Komunitas", "Kirim pengingat (reminder) ke peserta", -1],
    ["1. Sebelum Acara", "Program", "Gladi singkat bersama MC & operator", -1],
    ["2. Hari H", "Multimedia", "Buka room 30 menit sebelum acara & cek audio", 0],
    ["2. Hari H", "Program", "Jalankan rundown (MC & moderator)", 0],
    ["2. Hari H", "Admin Komunitas", "Absensi peserta & kelola chat", 0],
    ["2. Hari H", "Media", "Dokumentasi (foto / tangkapan layar)", 0],
    ["2. Hari H", "Multimedia", "Rekam sesi kegiatan", 0],
    ["3. Setelah Acara", "Media", "Unggah rekaman & dokumentasi ke Drive / media sosial", 2],
    ["3. Setelah Acara", "Admin Komunitas", "Kirim materi, rekaman & sertifikat ke peserta", 3],
    [
      "3. Setelah Acara",
      "Finance & Business Development",
      "Transfer honor pemateri & catat di Jurnal Keuangan",
      3,
    ],
    ["3. Setelah Acara", "Program", "Tulis notulensi & evaluasi kegiatan", 3],
    ["3. Setelah Acara", "Komunitas", "Follow up peserta & kumpulkan masukan", 5],
    ["3. Setelah Acara", "Program", "Kirim LPJ di website (menu Pengajuan \u2192 LPJ)", 7],
  ],
  ce = "42a66c05-68f8-81dd-bd8b-000becad2d56",
  We = "42a66c05-68f8-81cf-b869-000bca9e4eb7",
  Ya = {
    "Admin Komunitas": "admin-komunitas",
    "Admin Event": "admin-komunitas",
    Finance: "finance",
    Program: "program",
    Media: "media",
    Komunitas: "komunitas",
    Host: "program",
  },
  ni = "Monthly Report",
  Ue = {
    bahanPage: "42a66c05-68f8-81ca-944b-f864dcddfc29",
    about:
      "Sebuah komunitas belajar mu'amalah yang dirancang untuk menjadi rumah bagi para pelajar, praktisi, dan pelaku usaha yang ingin menjalani kehidupan ekonomi sesuai tuntunan Islam.",
    visi: "Menjadi Ekosistem Ekonomi Islam No.1 di Dunia",
    misi: [
      "Melahirkan kader dakwah muamalah maliyah yang profesional dan syar'i",
      "Menjadi komunitas yang terpercaya dan menjadi rujukan belajar muamalah se-Indonesia",
      "Menjadi komunitas yang dapat memberikan dampak yang luas kepada umat Islam di seluruh dunia",
    ],
    programs: [
      {
        icon: "\u{1F393}",
        title: "Smart Muamalah Class",
        text: "Kelas belajar fikih muamalah yang terstruktur, dari akad dasar hingga praktik bisnis syariah.",
      },
      {
        icon: "\u{1F54C}",
        title: "Kajian Muamalah",
        text: "Kajian tematik dan sistemik bersama para asatidz, online maupun offline.",
      },
      {
        icon: "\u{1F4BC}",
        title: "Muamalah Business Lab",
        text: "Ruang diskusi dan praktik bisnis sesuai syariah bagi para pelaku usaha.",
      },
      {
        icon: "\u{1F91D}",
        title: "MC Talks & Ramadhan Series",
        text: "Program bincang inspiratif dan rangkaian kajian spesial Ramadhan.",
      },
    ],
    photos: [
      "1KpIO4jbcuwMB6Riw4fOeu5ZEb83OG1Y0",
      "1bR0V5cAXohGUVDQZhRbzUP-6jXgGVDrl",
      "12OFKT7TIw8OsxWjUfP8Kw4brKhOX8Chf",
      "1Px0hxYoYBwGRK9JyelrBKu5i8YRvOXom",
      "1ySTBfZDSY0r7B7VncEmSCTHz6Hrpf86u",
      "1_MXvuB3kB1NBgkCLdbrnTJhQToczj1rh",
      "1STmomxipxvPKl-nFi8J4tepZtQKHeuRy",
      "1pKkv3lXNZVJnkfMSp6LmfqE8v6ajzCkn",
      "10z--0PPd1DFgWHfIcGRwbPf404xENKDL",
      "1FCr4ap2HWaZuZvOso_0EKgftaJLzczi9",
      "1wp8704iW7mRU0kuTPQRi4RHtyiX0L-L2",
      "1Ji8s7G17LJYA-ctVhI3RbF2DQcmAZPLy",
    ],
    youtube: "@muamalahbusinesslab",
    contact: {
      whatsapp: "6283176449615",
      whatsappLabel: "+62 831-7644-9615",
      instagram: "https://www.instagram.com/muamalahcircle",
      instagramLabel: "@muamalahcircle",
    },
    join: "http://bit.ly/gabungmuamalahcircle",
  },
  Ve = "42a66c05-68f8-81dc-898e-000b31f977ab",
  Tt = ["reizidiae33@gmail.com"],
  si = "09:00",
  ri = "21:00",
  ra = "42a66c05-68f8-811e-bcce-000beb8e60ba";
var mr = "https://api.notion.com/v1",
  oa = class extends Error {
    constructor(e, i) {
      (super(i?.message || `Notion error ${e}`), (this.status = e), (this.body = i));
    }
  },
  Pa = new Map();
function fr(a) {
  let e = Pa.get(a);
  if (e) {
    if (e.exp < Date.now()) {
      Pa.delete(a);
      return;
    }
    return e.val;
  }
}
function gr(a, e, i) {
  (Pa.size > 2e3 && Pa.clear(), Pa.set(a, { val: e, exp: Date.now() + i * 1e3 }));
}
function x(a) {
  let e = String(a || "")
    .replace(/[^0-9a-f]/gi, "")
    .toLowerCase();
  return e.length !== 32
    ? String(a || "")
    : `${e.slice(0, 8)}-${e.slice(8, 12)}-${e.slice(12, 16)}-${e.slice(16, 20)}-${e.slice(20)}`;
}
function Dt(a) {
  let e = a.NOTION_TOKEN;
  async function i(s, u, o, r = 0) {
    if (!e) throw new oa(500, { message: "NOTION_TOKEN belum diisi di Cloudflare" });
    if (s === "DELETE") throw new Error("Penghapusan data dinonaktifkan");
    let m;
    try {
      m = await fetch(mr + u, {
        method: s,
        headers: { Authorization: `Bearer ${e}`, "Notion-Version": nn, "Content-Type": "application/json" },
        body: o ? JSON.stringify(o) : void 0,
      });
    } catch {
      if (r < 2) return (await new Promise((y) => setTimeout(y, 400 * (r + 1))), i(s, u, o, r + 1));
      throw new oa(503, { message: "Notion tidak dapat dihubungi, coba lagi sebentar" });
    }
    if ([500, 502, 503, 504].includes(m.status) && r < 2)
      return (await new Promise((w) => setTimeout(w, 500 * (r + 1))), i(s, u, o, r + 1));
    if (m.status === 429 && r < 3) {
      let w = Number(m.headers.get("Retry-After") || 1);
      return (await new Promise((y) => setTimeout(y, Math.min(w, 3) * 1e3)), i(s, u, o, r + 1));
    }
    let l = await m.json().catch(() => ({}));
    if (!m.ok) throw new oa(m.status, l);
    return l;
  }
  async function t(s, u, o) {
    let r = fr(s);
    if (r !== void 0) return r;
    let m = await o();
    return (gr(s, m, u), m);
  }
  let n = {
    call: i,
    cached: t,
    clearCache: (s) => {
      for (let u of Pa.keys()) (!s || u.startsWith(s)) && Pa.delete(u);
    },
    getDataSource: (s) => t("ds:" + x(s), 300, () => i("GET", `/data_sources/${x(s)}`)),
    getDatabase: (s) => t("db:" + x(s), 300, () => i("GET", `/databases/${x(s)}`)),
    getPage: (s) => i("GET", `/pages/${x(s)}`),
    getBlock: (s) => t("blk:" + x(s), 600, () => i("GET", `/blocks/${x(s)}`)),
    async getChildren(s) {
      return t("children:" + x(s), 60, async () => {
        let u = [],
          o;
        for (let r = 0; r < 10; r++) {
          let m = o ? `?page_size=100&start_cursor=${o}` : "?page_size=100",
            l = await i("GET", `/blocks/${x(s)}/children${m}`);
          if ((u.push(...l.results), !l.has_more)) break;
          o = l.next_cursor;
        }
        return u;
      });
    },
    async query(s, { filter: u, sorts: o, pageSize: r = 100, cursor: m, all: l = !1 } = {}) {
      let w = [],
        y = m;
      for (let d = 0; d < (l ? 10 : 1); d++) {
        let g = { page_size: r };
        (u && (g.filter = u), o && (g.sorts = o), y && (g.start_cursor = y));
        let c = await i("POST", `/data_sources/${x(s)}/query`, g);
        if ((w.push(...c.results), (y = c.has_more ? c.next_cursor : null), !y)) break;
      }
      return { results: w, next_cursor: y };
    },
    createPage: (s, u, o) =>
      i("POST", "/pages", {
        parent: { type: "data_source_id", data_source_id: x(s) },
        properties: u,
        ...(o ? { children: o } : {}),
      }),
    appendChildren: async (s, u) => {
      let o = await i("PATCH", `/blocks/${x(s)}/children`, { children: u });
      return (n.clearCache("children:" + x(s)), o);
    },
    trashPage: (s, u = !0) => i("PATCH", `/pages/${x(s)}`, { in_trash: !!u }),
    addProperty: async (s, u, o) => {
      let r = await i("PATCH", `/data_sources/${x(s)}`, { properties: { [u]: o } });
      return (n.clearCache("ds:" + x(s)), r);
    },
    updatePage: (s, u) => i("PATCH", `/pages/${x(s)}`, { properties: u }),
    async listUsers() {
      return t("users", 600, async () => {
        let s = [],
          u;
        for (let o = 0; o < 5; o++) {
          let r = await i("GET", `/users?page_size=100${u ? "&start_cursor=" + u : ""}`);
          if ((s.push(...r.results), !r.has_more)) break;
          u = r.next_cursor;
        }
        return s;
      });
    },
    async userIdByEmail(s) {
      return (
        (await n.listUsers().catch(() => [])).find(
          (r) => r.type === "person" && r.person?.email?.toLowerCase() === String(s).toLowerCase(),
        )?.id || null
      );
    },
    search: (s) => i("POST", "/search", { query: s, page_size: 20 }),
  };
  return n;
}
function Oe(a) {
  return (a || []).map((e) => e.plain_text ?? e.text?.content ?? "").join("");
}
function dn(a) {
  if (!a) return null;
  switch (a.type) {
    case "title":
      return Oe(a.title);
    case "rich_text":
      return Oe(a.rich_text);
    case "number":
      return a.number;
    case "select":
      return a.select?.name ?? null;
    case "status":
      return a.status?.name ?? null;
    case "multi_select":
      return (a.multi_select || []).map((e) => e.name);
    case "date":
      return a.date ? { start: a.date.start, end: a.date.end } : null;
    case "checkbox":
      return !!a.checkbox;
    case "url":
      return a.url;
    case "email":
      return a.email;
    case "phone_number":
      return a.phone_number;
    case "people":
      return (a.people || []).map((e) => ({
        id: e.id,
        name: e.name || e.person?.email || "Pengguna",
        email: e.person?.email || null,
        avatar: e.avatar_url || null,
      }));
    case "files":
      return (a.files || []).map((e) => ({
        name: e.name,
        url: e.type === "external" ? e.external?.url : e.file?.url,
      }));
    case "relation":
      return (a.relation || []).map((e) => e.id);
    case "formula": {
      let e = a.formula || {};
      return e.type === "date"
        ? e.date
          ? { start: e.date.start, end: e.date.end }
          : null
        : (e[e.type] ?? null);
    }
    case "rollup": {
      let e = a.rollup || {};
      return e.type === "array"
        ? (e.array || []).map(dn).filter((i) => i !== null && i !== "")
        : e.type === "date"
          ? e.date
            ? { start: e.date.start, end: e.date.end }
            : null
          : (e[e.type] ?? null);
    }
    case "created_time":
      return a.created_time;
    case "last_edited_time":
      return a.last_edited_time;
    case "created_by":
    case "last_edited_by": {
      let e = a[a.type];
      return e ? { id: e.id, name: e.name || "Pengguna", email: e.person?.email || null } : null;
    }
    case "unique_id":
      return a.unique_id
        ? `${a.unique_id.prefix ? a.unique_id.prefix + "-" : ""}${a.unique_id.number}`
        : null;
    case "verification":
      return a.verification?.state || null;
    case "button":
      return null;
    default:
      return null;
  }
}
function J(a) {
  let e = {};
  for (let [t, n] of Object.entries(a.properties || {})) e[t] = dn(n);
  let i = "";
  for (let t of Object.values(a.properties || {})) t.type === "title" && (i = Oe(t.title));
  return {
    id: a.id,
    url: a.url,
    title: i,
    icon: a.icon?.emoji || null,
    created: a.created_time,
    edited: a.last_edited_time,
    props: e,
  };
}
function He(a) {
  let e = [];
  for (let [i, t] of Object.entries(a.properties || {})) {
    let n = { name: i, id: t.id, type: t.type };
    t.description && (n.description = t.description);
    let s = t[t.type]?.options;
    (Array.isArray(s) && (n.options = s.map((u) => ({ name: u.name, color: u.color }))),
      t.type === "number" && (n.format = t.number?.format),
      e.push(n));
  }
  return e;
}
function li(a) {
  if (!a) return "";
  if (Array.isArray(a.title)) return Oe(a.title);
  for (let e of Object.values(a.properties || {})) if (e?.type === "title") return Oe(e.title);
  return "";
}
var kr = new Set([
  "formula",
  "rollup",
  "created_time",
  "created_by",
  "last_edited_time",
  "last_edited_by",
  "unique_id",
  "button",
  "verification",
]);
function cn(a) {
  let e = String(a ?? ""),
    i = [];
  for (let t = 0; t < e.length; t += 1900) i.push({ type: "text", text: { content: e.slice(t, t + 1900) } });
  return i.slice(0, 90);
}
function Z(a, e) {
  let i = {};
  for (let [t, n] of Object.entries(e || {})) {
    let s = a[t];
    if (!s || kr.has(s.type) || n === void 0) continue;
    let u = n,
      o = s.id || t,
      r = u === null || u === "" || (Array.isArray(u) && u.length === 0);
    switch (s.type) {
      case "title":
        i[o] = { title: cn(u) };
        break;
      case "rich_text":
        i[o] = { rich_text: r ? [] : cn(u) };
        break;
      case "number": {
        let m = typeof u == "number" ? u : Number(String(u).replace(/[^0-9.-]/g, ""));
        i[o] = { number: r || Number.isNaN(m) ? null : m };
        break;
      }
      case "select":
        i[o] = { select: r ? null : { name: String(u) } };
        break;
      case "status":
        r || (i[o] = { status: { name: String(u) } });
        break;
      case "multi_select":
        i[o] = {
          multi_select: (Array.isArray(u) ? u : String(u).split(","))
            .map((m) => String(m).trim())
            .filter(Boolean)
            .map((m) => ({ name: m })),
        };
        break;
      case "date":
        r
          ? (i[o] = { date: null })
          : typeof u == "object"
            ? (i[o] = { date: { start: u.start, end: u.end || null } })
            : (i[o] = { date: { start: String(u) } });
        break;
      case "checkbox":
        i[o] = { checkbox: u === !0 || u === "true" || u === "on" || u === "1" };
        break;
      case "url":
        i[o] = { url: r ? null : String(u) };
        break;
      case "email":
        i[o] = { email: r ? null : String(u) };
        break;
      case "phone_number":
        i[o] = { phone_number: r ? null : String(u) };
        break;
      case "people":
        i[o] = {
          people: (Array.isArray(u) ? u : [u]).filter(Boolean).map((m) => ({ object: "user", id: m })),
        };
        break;
      case "relation":
        i[o] = { relation: (Array.isArray(u) ? u : [u]).filter(Boolean).map((m) => ({ id: x(m) })) };
        break;
      case "files":
        i[o] = {
          files: (Array.isArray(u) ? u : [u])
            .filter((m) => m && m.url)
            .map((m) => ({
              name: String(m.name || "file").slice(0, 90),
              type: "external",
              external: { url: m.url },
            })),
        };
        break;
      default:
        break;
    }
  }
  return i;
}
function oi(a) {
  return (a || []).map((e) => {
    let i = { t: e.plain_text ?? "" },
      t = e.annotations || {};
    if (
      (t.bold && (i.b = 1),
      t.italic && (i.i = 1),
      t.code && (i.c = 1),
      t.strikethrough && (i.s = 1),
      t.underline && (i.u = 1),
      e.href && (i.h = e.href),
      e.type === "mention")
    ) {
      let n = e.mention || {};
      (n.type === "page" && (i.page = n.page.id),
        n.type === "database" && (i.page = n.database.id),
        n.type === "user" && (i.user = 1));
    }
    return i;
  });
}
var hr = new Set([
  "toggle",
  "column_list",
  "column",
  "bulleted_list_item",
  "numbered_list_item",
  "to_do",
  "quote",
  "callout",
  "synced_block",
  "table",
  "heading_1",
  "heading_2",
  "heading_3",
]);
async function Re(a, e, i = 0, t = { left: 28 }) {
  if (i > 4) return [];
  t.left--;
  let n = await a.getChildren(e),
    s = [];
  for (let u of n) {
    let o = u[u.type] || {},
      r = { type: u.type, id: u.id };
    (o.rich_text && (r.text = oi(o.rich_text)),
      o.color && o.color !== "default" && (r.color = o.color),
      u.type === "to_do" && (r.checked = !!o.checked),
      u.type === "callout" && (r.icon = o.icon?.emoji || "\u{1F4A1}"),
      u.type === "child_page" && (r.title = o.title),
      u.type === "child_database" && (r.title = o.title),
      u.type === "link_to_page" && ((r.target = o.page_id || o.database_id), (r.targetType = o.type)),
      ["bookmark", "embed", "link_preview", "video", "file", "pdf", "image"].includes(u.type) &&
        ((r.url = o.url || o.external?.url || o.file?.url || null),
        o.caption && (r.caption = oi(o.caption)),
        o.name && (r.name = o.name)),
      u.type === "table_row" && (r.cells = (o.cells || []).map(oi)),
      u.type === "table" && (r.header = !!o.has_column_header),
      u.type === "column" && o.width_ratio && (r.ratio = o.width_ratio),
      u.type === "synced_block" && o.synced_from?.block_id
        ? t.left > 0
          ? (r.children = await Re(a, o.synced_from.block_id, i + 1, t).catch(() => []))
          : (r.lazy = o.synced_from.block_id)
        : u.has_children &&
          (hr.has(u.type) || u.type === "table") &&
          u.type !== "child_page" &&
          u.type !== "child_database" &&
          (t.left > 0 && i < 4
            ? (r.children = await Re(a, u.id, i + 1, t).catch(() => []))
            : (r.lazy = u.id)),
      s.push(r));
  }
  return s;
}
var je = (a) =>
    String(a ?? "").replace(
      /[&<>"']/g,
      (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e],
    ),
  we = (a) => /^[^\s@,;<>"()]+@[^\s@,;<>"()]+\.[^\s@,;<>"()]{2,}$/.test(String(a || ""));
function ea(a, e) {
  let i = e.tone === "warn" ? "#B26508" : "#0D5C48",
    t = (e.rows || []).filter((y) => y && y[1] !== "" && y[1] != null),
    n = t
      .map(
        ([y, d]) =>
          `<tr><td style="padding:5px 14px 5px 0;color:#5B6B65;font-size:13px;white-space:nowrap;vertical-align:top">${je(y)}</td><td style="padding:5px 0;font-size:14px;color:#16241F">${je(d)}</td></tr>`,
      )
      .join(""),
    s = (e.list || []).length
      ? `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;margin:6px 0 0">${e.list.map((y) => (y.section ? `<tr><td style="padding:16px 0 4px;font-size:12px;font-weight:bold;letter-spacing:.06em;text-transform:uppercase;color:${y.color || "#0D5C48"}">${je(y.section)}</td></tr>` : `<tr><td style="padding:10px 0;border-top:1px solid #EBF0ED"><div style="font-size:14px;font-weight:bold;color:${y.warn ? "#B26508" : "#16241F"}">${je(y.title)}</div><div style="font-size:12.5px;color:#5B6B65;margin-top:2px">${je(y.meta || "")}</div></td></tr>`)).join("")}</table>`
      : "",
    u =
      e.note && e.note.text
        ? `<div style="margin:18px 0 0;padding:12px 14px;border-left:3px solid ${e.note.warn ? "#B26508" : "#0D5C48"};background:#F6F8F7;border-radius:0 8px 8px 0"><div style="font-size:12px;color:#5B6B65;margin-bottom:4px">${je(e.note.label)}</div><div style="font-size:14px;color:#16241F;white-space:pre-wrap;line-height:1.5">${je(e.note.text)}</div></div>`
        : "",
    o = e.after
      ? `<p style="margin:16px 0 0;font-size:14px;line-height:1.55;color:#16241F">${je(e.after)}</p>`
      : "",
    r = e.cta || ["Buka website", a],
    m = `<div style="background:#F6F8F7;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#16241F">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #DDE5E1;border-radius:12px;overflow:hidden">
<div style="padding:16px 22px;border-bottom:1px solid #EBF0ED;background:linear-gradient(135deg,#0b6e4f,#16a571)"><img src="${je(a)}/logo.png" width="30" height="30" alt="" style="vertical-align:middle;background:#ffffff;border-radius:50%;padding:2px"> <span style="vertical-align:middle;font-weight:bold;color:#ffffff;font-size:15px">Muamalah Circle</span></div>
<div style="padding:22px 22px 26px">
${e.code ? `<p style="margin:0 0 6px;font-size:13px;font-weight:bold;color:${i}">${je(e.code)}</p>` : ""}
<h1 style="margin:0 0 14px;font-size:20px;line-height:1.3;color:#16241F">${je(e.heading)}</h1>
<p style="margin:0 0 6px;font-size:14px;color:#16241F">Assalamu'alaikum, ${je(e.greet)}.</p>
<p style="margin:0 0 16px;font-size:14px;line-height:1.55;color:#16241F">${je(e.intro)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${n}</table>
${s}${u}${o}
<p style="margin:22px 0 0"><a href="${je(r[1])}" style="display:inline-block;background:#0D5C48;color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:11px 18px;border-radius:8px">${je(r[0])}</a></p>
</div>
<div style="padding:14px 22px;border-top:1px solid #EBF0ED;font-size:12px;line-height:1.5;color:#5B6B65">Email ini dikirim otomatis oleh Website MIS Muamalah Circle. ${je(e.why || "")}</div>
</div></div>`,
    l = [
      `Assalamu'alaikum, ${e.greet}.`,
      "",
      e.heading,
      "",
      e.intro,
      "",
      ...t.map(([y, d]) => `${y}: ${d}`),
      ...(e.list || []).map((y) =>
        y.section
          ? `
== ${y.section} ==`
          : `- ${y.title}${y.meta ? " (" + y.meta + ")" : ""}`,
      ),
      ...(e.note && e.note.text ? ["", `${e.note.label}:`, e.note.text] : []),
      ...(e.after ? ["", e.after] : []),
      "",
      `${r[0]}: ${r[1]}`,
      "",
      "--",
      `Email otomatis dari Website MIS Muamalah Circle. ${e.why || ""}`,
    ].join(`
`),
    w = `${e.code ? `[${e.code}] ` : ""}${e.subject}`.replace(/\s+/g, " ").slice(0, 180);
  return { to: e.to, subject: w, html: m, text: l };
}
async function Ze(a, e, i) {
  let t = [];
  if (!i.length) return { sent: 0, failed: t };
  let n;
  try {
    n = (e.MC_KV ? JSON.parse((await e.MC_KV.get("google_account")) || "null") : null)?.email;
  } catch {}
  let s = 0,
    u = i.filter((o) => we(o.to));
  if (u.length > 3 && a.sendMailBatch) {
    let o = [];
    for (let r = 0; r < u.length; r += 40) {
      let m = u.slice(r, r + 40);
      try {
        let l = await a.sendMailBatch(m, n);
        m.forEach((w, y) =>
          l[y] ? s++ : t.push({ to: w.to, error: "Gmail menolak email ini", ref: w.ref }),
        );
      } catch {
        o.push(...m);
      }
    }
    if (((i = o), !o.length)) return { sent: s, failed: t };
  }
  for (let o of i)
    if (we(o.to))
      try {
        (await a.sendMail({ ...o, fromEmail: n }), s++);
      } catch (r) {
        t.push({ to: o.to, error: String(r.message || r).slice(0, 200), ref: o.ref });
      }
  return { sent: s, failed: t };
}
var de = [
    { key: "koordinator", label: "Koordinator", acc: "Acc Koordinator", note: "Catatan Koordinator" },
    { key: "bendahara", label: "Bendahara", acc: "Acc Bendahara", note: "Catatan Bendahara" },
    { key: "pembina", label: "Pembina", acc: "Acc Pembina", note: "Catatan Pembina" },
  ],
  me = {
    proposal: { ds: "42a66c05-68f8-8131-860e-000b66a34c03", label: "Proposal", folder: "Proposal", cair: !0 },
    lpj: { ds: "42a66c05-68f8-810b-8beb-000b055d9a3a", label: "LPJ", folder: "LPJ", done: "LPJ Diterima" },
    biaya: {
      ds: "42a66c05-68f8-817e-a6fb-000b37ef9fc0",
      label: "Pembiayaan",
      folder: "Pembiayaan",
      cair: !0,
    },
    bukti: {
      ds: "42a66c05-68f8-81be-a2cd-000b24ae70e6",
      label: "Bukti pembiayaan",
      folder: "Bukti Pembiayaan",
      done: "Bukti Diterima",
    },
  },
  Qa = {
    proposal: [
      { key: "fileProposal", label: "File proposal", linkProp: "Link Proposal", prefix: "Proposal" },
      { key: "fileRab", label: "File RAB", linkProp: "Link RAB", prefix: "RAB" },
      { key: "fileQuotation", label: "File quotation", linkProp: "Link Quotation", prefix: "Quotation" },
    ],
    lpj: [
      { key: "fileLpj", label: "File LPJ", linkProp: "Link LPJ", prefix: "LPJ" },
      {
        key: "fileKeuangan",
        label: "File laporan keuangan",
        linkProp: "Link Laporan Keuangan",
        prefix: "Laporan Keuangan",
      },
      {
        key: "fileReimburse",
        label: "File bukti reimburse",
        linkProp: "Link Reimburse",
        prefix: "Reimburse",
      },
    ],
    biaya: [{ key: "fileRab", label: "File RAB", linkProp: "Link RAB", prefix: "RAB" }],
    bukti: [
      {
        key: "fileRabRealisasi",
        label: "File RAB realisasi",
        linkProp: "Link RAB Realisasi",
        prefix: "RAB Realisasi",
      },
      {
        key: "fileReimburse",
        label: "File bukti pembayaran",
        linkProp: "Link Reimburse",
        prefix: "Bukti Pembayaran",
      },
    ],
  },
  qa = ["Siap Dicairkan", "Dana Dicairkan"],
  gn = ["Menunggu", "Disetujui", "Revisi", "Ditolak"],
  Le = {
    divisi: [
      "Koordinator",
      "Admin Komunitas",
      "Finance & Business Development",
      "Program",
      "Media",
      "Komunitas",
      "Multimedia",
      "Volunteer",
      "Lainnya",
    ],
    jenisPengajuan: ["Kegiatan", "Pembiayaan", "Kegiatan + Pembiayaan"],
    jenisKegiatan: [
      "Talkshow/Q&A",
      "Webinar/Kajian online",
      "Seminar/Kajian Offline",
      "Workshop",
      "Kajian",
      "Bedah akad",
      "Lainnya",
    ],
    level: ["Muamalah Circle", "Regional", "Provinsi", "Nasional", "Internasional"],
    jenisBiaya: [
      "Pembelian barang",
      "Langganan aplikasi/software",
      "Sewa alat atau tempat",
      "Jasa",
      "Lainnya",
    ],
    durUnits: ["hari", "minggu", "bulan", "tahun"],
  },
  kn = 1024 * 1024,
  br = 10 * kn,
  wr = 25 * kn,
  un = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  },
  he = class extends Error {
    constructor(e, i) {
      (super(i), (this.status = e));
    }
  },
  Me = (a) => new he(400, a),
  pn = (a) => {
    let e = String(a ?? ""),
      i = [];
    for (let t = 0; t < e.length && i.length < 90; t += 1900)
      i.push({ type: "text", text: { content: e.slice(t, t + 1900) } });
    return i;
  },
  R = {
    title: (a) => ({ title: pn(a) }),
    text: (a) => ({ rich_text: pn(a) }),
    select: (a) => ({ select: a ? { name: a } : null }),
    number: (a) => ({ number: a == null || a === "" || isNaN(a) ? null : Number(a) }),
    date: (a) => ({ date: a ? { start: a } : null }),
    url: (a) => ({ url: a || null }),
    email: (a) => ({ email: a || null }),
    phone: (a) => ({ phone_number: a || null }),
    relation: (a) => ({ relation: a ? [{ id: a }] : [] }),
  };
function yr(a) {
  let e = a.properties || {},
    i = (t) =>
      ((e[t] && (e[t].rich_text || e[t].title)) || [])
        .map((n) => n.plain_text || n.text?.content || "")
        .join("");
  return {
    pr: e,
    text: i,
    sel: (t) => e[t]?.select?.name || "",
    num: (t) => (typeof e[t]?.number == "number" ? e[t].number : null),
    date: (t) => e[t]?.date?.start || "",
    url: (t) => e[t]?.url || "",
    kode: () => {
      let t = e.Kode?.unique_id;
      return t && t.number != null ? `${t.prefix ? t.prefix + "-" : ""}${t.number}` : "";
    },
    approvals: () => {
      let t = {};
      for (let n of de) {
        let s = e[n.acc]?.select?.name || "";
        t[n.key] = { status: gn.includes(s) ? s : "Menunggu", catatan: i(n.note) };
      }
      return t;
    },
  };
}
function Sr(a, e, i) {
  return {
    kind: a,
    id: e.id,
    url: e.url || "",
    kode: i.kode(),
    email: i.pr.Email?.email || "",
    wa: i.pr["Nomor WhatsApp"]?.phone_number || "",
    divisi: i.sel("Divisi"),
    approvals: i.approvals(),
    riwayat: i.text("Riwayat"),
    folder: i.url("Folder Drive"),
    dibuat: e.created_time || "",
    diubah: e.last_edited_time || e.created_time || "",
  };
}
function _e(a, e) {
  let i = yr(e),
    t = Sr(a, e, i),
    n;
  if (a === "proposal")
    n = {
      ...t,
      judul: i.text("Judul Kegiatan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengaju"),
      jenisPengajuan: i.sel("Jenis Pengajuan"),
      jenisKegiatan: i.sel("Jenis Kegiatan"),
      level: i.sel("Level Kegiatan"),
      mulai: i.date("Tanggal Mulai"),
      selesai: i.date("Tanggal Selesai"),
      lokasi: i.text("Lokasi"),
      targetPeserta: i.num("Target Peserta"),
      jumlahPanitia: i.num("Jumlah Panitia"),
      deskripsi: i.text("Deskripsi Kegiatan"),
      anggaran: {
        pengeluaran: i.num("Total Pengeluaran Anggaran"),
        subsidiPusat: i.num("Subsidi Bagian Pusat"),
        subsidiKomunitas: i.num("Subsidi Komunitas"),
        sponsorship: i.num("Pemasukan Sponsorship"),
        pendaftaran: i.num("Pemasukan Pendaftaran Peserta"),
        danaDiajukan: i.num("Dana Diajukan"),
      },
      dokumen: {
        proposal: i.url("Link Proposal"),
        rab: i.url("Link RAB"),
        quotation: i.url("Link Quotation"),
      },
      cair: {
        status: i.sel("Status Pencairan") || "Belum Dicairkan",
        nominal: i.num("Nominal Dicairkan"),
        tanggal: i.date("Tanggal Pencairan"),
      },
    };
  else if (a === "lpj") {
    let s = i.pr.Proposal?.relation || [];
    n = {
      ...t,
      judul: i.text("Judul Kegiatan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengaju"),
      jenisKegiatan: i.sel("Jenis Kegiatan"),
      level: i.sel("Level Kegiatan"),
      proposalId: s[0]?.id || "",
      kodeProposal: i.text("Kode Proposal"),
      mulai: i.date("Realisasi Tanggal Mulai"),
      selesai: i.date("Realisasi Tanggal Selesai"),
      lokasi: i.text("Realisasi Lokasi"),
      peserta: i.num("Realisasi Jumlah Peserta"),
      panitia: i.num("Realisasi Jumlah Panitia"),
      durasi: i.text("Realisasi Durasi Materi"),
      ringkasan: i.text("Ringkasan & Evaluasi"),
      keuangan: {
        subsidiPusat: i.num("Realisasi Subsidi Bagian Pusat"),
        subsidiKomunitas: i.num("Realisasi Subsidi Komunitas"),
        sponsorship: i.num("Realisasi Pemasukan Sponsorship"),
        pendaftaran: i.num("Realisasi Pemasukan Pendaftaran Peserta"),
        pengeluaran: i.num("Realisasi Total Pengeluaran Anggaran"),
      },
      dokumen: {
        lpj: i.url("Link LPJ"),
        keuangan: i.url("Link Laporan Keuangan"),
        reimburse: i.url("Link Reimburse"),
      },
    };
  } else if (a === "biaya")
    n = {
      ...t,
      judul: i.text("Judul Pembiayaan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengaju"),
      jenis: i.sel("Jenis Pembiayaan"),
      tujuan: i.text("Latar Belakang & Tujuan"),
      komponen: mn(i.text("Rincian Komponen")),
      total: i.num("Total Biaya"),
      dokumen: { rab: i.url("Link RAB") },
      cair: {
        status: i.sel("Status Pencairan") || "Belum Dicairkan",
        nominal: i.num("Nominal Dicairkan"),
        tanggal: i.date("Tanggal Pencairan"),
      },
    };
  else {
    let s = i.pr.Pembiayaan?.relation || [];
    n = {
      ...t,
      judul: i.text("Judul Pembiayaan") || "(tanpa judul)",
      pengaju: i.text("Nama Pengirim"),
      jenis: i.sel("Jenis Pembiayaan"),
      biayaId: s[0]?.id || "",
      kodeBiaya: i.text("Kode Pembiayaan"),
      tanggal: i.date("Tanggal Pembelian"),
      komponen: mn(i.text("Rincian Realisasi")),
      total: i.num("Total Realisasi"),
      danaDicairkan: i.num("Dana Dicairkan"),
      keterangan: i.text("Keterangan"),
      dokumen: { rabRealisasi: i.url("Link RAB Realisasi"), reimburse: i.url("Link Reimburse") },
    };
  }
  return ((n.status = ci(n)), n);
}
var aa = (a) =>
    "Rp" +
    Math.round(Number(a) || 0)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, "."),
  hn = (a) =>
    a.map(
      (e, i) =>
        `${i + 1}. ${e.nama} | ${e.satuan ? `${e.durasi} ${e.satuan}` : "-"} | ${e.jumlah} x ${aa(e.harga)} = ${aa(e.total)}`,
    ).join(`
`),
  Pr =
    /^\d+\.\s+(.*?)\s+\|\s+(?:-|(\d+)\s+(hari|minggu|bulan|tahun))\s+\|\s+(\d+)\s+x\s+Rp([\d.]+)\s+=\s+Rp([\d.]+)\s*$/;
function mn(a) {
  let e = (i) => Number(String(i).replace(/\./g, ""));
  return String(a || "")
    .split(
      `
`,
    )
    .map((i) => i.trim())
    .filter(Boolean)
    .map((i) => {
      let t = i.match(Pr);
      return t
        ? {
            nama: t[1],
            durasi: t[2] ? Number(t[2]) : null,
            satuan: t[3] || "",
            jumlah: Number(t[4]),
            harga: e(t[5]),
            total: e(t[6]),
          }
        : { nama: i, durasi: null, satuan: "", jumlah: null, harga: null, total: null };
    });
}
var ja = (a) => String(a ?? "").replace(/\D/g, "");
function bn(a) {
  if (!Array.isArray(a)) return { items: [], bad: [], invalid: !0 };
  let e = [],
    i = [];
  return (
    a.slice(0, 30).forEach((t, n) => {
      t = t && typeof t == "object" ? t : {};
      let s = String(t.nama || "")
          .replace(/[|\r\n\t]+/g, " ")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 120),
        u = ja(t.harga);
      if (!s && !u) return;
      let o = Le.durUnits.includes(t.satuan) ? t.satuan : "",
        r = o ? parseInt(ja(t.durasi).slice(0, 4), 10) : null,
        m = parseInt(ja(t.jumlah).slice(0, 5), 10),
        l = u ? Number(u.slice(0, 13)) : NaN,
        w = m * l;
      if (!s || !(m >= 1) || !Number.isFinite(l) || (o && !(r >= 1)) || !(w <= 1e13)) return i.push(n + 1);
      e.push({ nama: s, durasi: r, satuan: o, jumlah: m, harga: l, total: w });
    }),
    { items: e, bad: i, invalid: !1 }
  );
}
function ci(a) {
  for (let e of de) {
    let i = a.approvals[e.key].status;
    if (i === "Ditolak") return "Ditolak";
    if (i === "Revisi") return "Perlu Revisi";
    if (i !== "Disetujui") return "Menunggu " + e.label;
  }
  return me[a.kind].done
    ? me[a.kind].done
    : a.cair.status === "Sudah Dicairkan"
      ? "Dana Dicairkan"
      : "Siap Dicairkan";
}
function jr(a, e) {
  let i = de.findIndex((t) => t.key === e);
  if (i < 0) return { ok: !1, reason: "Peran tidak dikenal." };
  if (ci(a) === "Dana Dicairkan") return { ok: !1, reason: "Dana sudah dicairkan, jadi keputusan dikunci." };
  for (let t = 0; t < i; t++) {
    let n = a.approvals[de[t].key].status;
    if (n !== "Disetujui")
      return {
        ok: !1,
        reason:
          n === "Menunggu"
            ? `Menunggu persetujuan ${de[t].label} lebih dulu.`
            : `${de[t].label} memberi status "${n}". Pengajuan berhenti di tahap itu sampai pengaju mengirim revisi dan ${de[t].label} menyetujuinya.`,
      };
  }
  for (let t = i + 1; t < de.length; t++)
    if (a.approvals[de[t].key].status !== "Menunggu")
      return { ok: !1, reason: `${de[t].label} sudah memberi keputusan, jadi keputusan Anda dikunci.` };
  return { ok: !0 };
}
function di() {
  let a = new Date(Date.now() + 252e5),
    e = (i) => String(i).padStart(2, "0");
  return `${a.getUTCFullYear()}-${e(a.getUTCMonth() + 1)}-${e(a.getUTCDate())} ${e(a.getUTCHours())}:${e(a.getUTCMinutes())} WIB`;
}
function Ge(a, e) {
  let i =
    (a
      ? a +
        `
`
      : "") + `${di()}  ${e}`;
  return (i.length > 18e3 && (i = i.slice(i.length - 18e3)), i);
}
function wn(a, e, i) {
  return !me[a.kind].cair || a.cair.status !== "Sudah Dicairkan" || ci(a) === "Dana Dicairkan"
    ? i
    : ((e["Status Pencairan"] = R.select("Belum Dicairkan")),
      (e["Nominal Dicairkan"] = R.number(null)),
      (e["Tanggal Pencairan"] = R.date(null)),
      Ge(
        i,
        'Sistem: Status Pencairan dikembalikan ke "Belum Dicairkan" karena belum semua tahap menyetujui.',
      ));
}
var vr = (a) => (a.riwayat.match(/mengirim revisi:/g) || []).length,
  Tr = (a) => a.status === "Perlu Revisi" || a.status === "Ditolak",
  la = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Dr = ee.map((a) => a.name).concat("Koordinator");
function Ta(a) {
  let e = [];
  return (
    a.level === "Koordinator" && e.push("koordinator"),
    (a.roles || []).includes("Bendahara") && e.push("bendahara"),
    (a.level === "Pembina" || (a.roles || []).includes("Pembina")) && e.push("pembina"),
    e
  );
}
function It(a, e) {
  return (la(e.email) && la(e.email) === la(a.email)) ||
    (a.level === "PIC" && a.divisi && la(e.divisi) === la(a.divisi))
    ? !0
    : a.level === "Koordinator" && !Dr.slice(0, -1).includes(e.divisi);
}
var yn = (a, e) =>
  Ta(a).length > 0 || It(a, e) || (a.divisi && la(e.divisi) === la(a.divisi) && a.level !== "Volunteer");
function Ar(a, e) {
  let i = String(a.name || "")
    .split(".")
    .pop()
    .toLowerCase();
  if (!un[i]) throw Me(`${e}: format .${i} tidak didukung. Gunakan PDF, Word, Excel, atau PowerPoint.`);
  if (a.size > br)
    throw Me(`${e} lebih dari 10 MB. Kecilkan ukurannya atau simpan di Drive lalu tempel link-nya.`);
  return {
    file: a,
    mime: un[i],
    cleanName: String(a.name)
      .replace(/[\\/:*?"<>|]+/g, " ")
      .slice(0, 120),
  };
}
function et(a, e) {
  let i = {},
    t = 0;
  for (let n of Qa[e]) {
    let s = a.get(n.key);
    s &&
      typeof s == "object" &&
      typeof s.arrayBuffer == "function" &&
      s.size > 0 &&
      ((i[n.key] = Ar(s, n.label)), (t += s.size));
  }
  if (t > wr) throw Me("Total ukuran file lebih dari 25 MB.");
  return i;
}
var Ir = (a) => (/^\d{4}/.test(a || "") ? String(a).slice(0, 4) : di().slice(0, 4)),
  Sn = (a) =>
    String(a || "")
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 120);
async function Kr(a, e, i) {
  let t = ee.find((s) => la(s.name) === la(i)),
    n = t && (String(t.drive || "").match(/folders\/([A-Za-z0-9_-]+)/) || [])[1];
  return n || a.findOrCreateFolder(Sn(i || "Lainnya"), e.DRIVE_ROOT_FOLDER_ID || Be);
}
async function Pn(a, e, i, t, n) {
  let { google: s, env: u } = a,
    o = {};
  if (!Object.keys(t).length) return o;
  let r = (String(i.folder || "").match(/\/folders\/([A-Za-z0-9_-]{10,})/) || [])[1];
  if (!r) {
    let m = await Kr(s, u, i.divisi),
      l = i.kode || String(i.id || "").slice(0, 8),
      w = i.kodeProposal || i.kodeBiaya || "",
      y = w
        ? `${l} (${w}) \u2013 ${i.judul} (${i.divisi || "-"})`
        : `${l} \u2013 ${i.judul} (${i.divisi || "-"})`,
      d = await s.folderUnder(m, ["Pengajuan", me[e].folder, Ir(i.mulai || i.tanggal || i.dibuat), Sn(y)]);
    ((r = d.id), (o["Folder Drive"] = R.url(d.url)));
  }
  for (let m of Qa[e]) {
    let l = t[m.key];
    if (!l) continue;
    let w = `${n ? `Revisi ${n} \u2013 ` : ""}${m.prefix} \u2013 ${l.cleanName}`,
      y = new File([await l.file.arrayBuffer()], w, { type: l.mime });
    try {
      let d = await s.upload(y, r);
      o[m.linkProp] = R.url(d.url);
    } catch (d) {
      throw new he(502, `${m.label} gagal disimpan ke Google Drive. ${d.message}`);
    }
  }
  return o;
}
var W = (a, e, i = 2e3) =>
    String(a.get(e) ?? "")
      .trim()
      .slice(0, i),
  va = (a) => /^\d{4}-\d{2}-\d{2}$/.test(a),
  xe = (a, e) => {
    let i = ja(a.get(e));
    if (!i) return null;
    let t = Number(i.slice(0, 13));
    return Number.isFinite(t) ? t : null;
  },
  At = (a, e, i) => {
    let t = ja(a.get(e)).slice(0, i);
    return t === "" ? null : Number(t);
  },
  ca = (a, e) => (a.includes(e) ? e : ""),
  Xa = (a, e) => {
    let i = a.get(e);
    return !!(i && typeof i == "object" && i.size > 0);
  };
function Kt(a) {
  let e = [];
  return (
    a.nama || e.push("nama"),
    (ja(a.wa).length < 9 || ja(a.wa).length > 15) && e.push("nomor WhatsApp"),
    we(a.email) || e.push("email"),
    e
  );
}
async function Ct(a, e, i, t) {
  let { notion: n } = a,
    s = await n.call("POST", "/pages", {
      parent: { type: "data_source_id", data_source_id: x(me[e].ds) },
      properties: i,
    }),
    u = _e(e, s);
  if (Object.keys(t).length)
    try {
      let o = await Pn(a, e, u, t, 0);
      u = _e(e, await n.call("PATCH", `/pages/${s.id}`, { properties: o }));
    } catch (o) {
      let r = `Sistem: file belum tersimpan ke Google Drive (${o.message}). Kirim file lewat menu revisi atau hubungi Koordinator.`;
      ((u = _e(
        e,
        await n.call("PATCH", `/pages/${s.id}`, { properties: { Riwayat: R.text(Ge(u.riwayat, r)) } }),
      )),
        a.warnings.push(r));
    }
  return u;
}
async function jn(a, e) {
  let { results: i } = await a.query(me[e].ds, {
    sorts: [{ timestamp: "created_time", direction: "descending" }],
    all: !0,
  });
  return i.filter((t) => !t.archived && !t.in_trash).map((t) => _e(e, t));
}
async function at(a, e, i) {
  let t = await a.getPage(e);
  if (x(t.parent?.data_source_id) !== x(me[i].ds)) throw new he(404, "Pengajuan tidak ditemukan.");
  return t;
}
async function vn(a, e) {
  let i = {
      nama: W(e, "nama", 120),
      email: W(e, "email", 120),
      wa: W(e, "wa", 20),
      divisi: ca(Le.divisi, W(e, "divisi")),
      judul: W(e, "judul", 200),
      jenisPengajuan: ca(Le.jenisPengajuan, W(e, "jenisPengajuan")),
      jenisKegiatan: ca(Le.jenisKegiatan, W(e, "jenisKegiatan")),
      level: ca(Le.level, W(e, "level")),
      mulai: W(e, "mulai", 10),
      selesai: W(e, "selesai", 10),
      lokasi: W(e, "lokasi", 200),
      deskripsi: W(e, "deskripsi", 3e3),
    },
    t = Kt(i);
  if (
    (i.divisi || t.push("divisi"),
    i.judul || t.push("judul"),
    i.jenisPengajuan || t.push("jenis pengajuan"),
    va(i.mulai) || t.push("tanggal mulai"),
    i.selesai && (!va(i.selesai) || i.selesai < i.mulai) && t.push("tanggal selesai"),
    i.deskripsi || t.push("deskripsi"),
    xe(e, "pengeluaran") === null && t.push("total pengeluaran"),
    xe(e, "danaDiajukan") === null && t.push("dana yang diajukan"),
    !Xa(e, "fileProposal") && !W(e, "linkProposal") && t.push("file proposal"),
    t.length)
  )
    throw Me("Periksa kembali: " + t.join(", ") + ".");
  let n = et(e, "proposal"),
    s = {
      "Judul Kegiatan": R.title(i.judul),
      "Nama Pengaju": R.text(i.nama),
      Email: R.email(i.email),
      "Nomor WhatsApp": R.phone(i.wa),
      Divisi: R.select(i.divisi),
      "Jenis Pengajuan": R.select(i.jenisPengajuan),
      "Jenis Kegiatan": R.select(i.jenisKegiatan),
      "Level Kegiatan": R.select(i.level),
      "Tanggal Mulai": R.date(i.mulai),
      "Tanggal Selesai": R.date(i.selesai),
      Lokasi: R.text(i.lokasi),
      "Target Peserta": R.number(At(e, "targetPeserta", 7)),
      "Jumlah Panitia": R.number(At(e, "jumlahPanitia", 5)),
      "Deskripsi Kegiatan": R.text(i.deskripsi),
      "Total Pengeluaran Anggaran": R.number(xe(e, "pengeluaran")),
      "Subsidi Bagian Pusat": R.number(xe(e, "subsidiPusat")),
      "Subsidi Komunitas": R.number(xe(e, "subsidiKomunitas")),
      "Pemasukan Sponsorship": R.number(xe(e, "sponsorship")),
      "Pemasukan Pendaftaran Peserta": R.number(xe(e, "pendaftaran")),
      "Dana Diajukan": R.number(xe(e, "danaDiajukan")),
      "Status Pencairan": R.select("Belum Dicairkan"),
      Riwayat: R.text(Ge("", `Pengajuan dikirim oleh ${i.nama} lewat website.`)),
    };
  for (let [o, r] of [
    ["linkProposal", "Link Proposal"],
    ["linkRab", "Link RAB"],
    ["linkQuotation", "Link Quotation"],
  ])
    W(e, o) && (s[r] = R.url(W(e, o, 500)));
  for (let o of de) s[o.acc] = R.select("Menunggu");
  let u = await Ct(a, "proposal", s, n);
  return (a.events.push({ type: "baru", item: u }), u);
}
async function Tn(a, e) {
  let { notion: i } = a,
    t = W(e, "proposalId", 40),
    n = t && t !== "lain",
    s = {
      nama: W(e, "nama", 120),
      email: W(e, "email", 120),
      wa: W(e, "wa", 20),
      judul: W(e, "judul", 200),
      divisi: ca(Le.divisi, W(e, "divisi")),
      jenisKegiatan: ca(Le.jenisKegiatan, W(e, "jenisKegiatan")),
      level: ca(Le.level, W(e, "level")),
      mulai: W(e, "mulai", 10),
      selesai: W(e, "selesai", 10),
      lokasi: W(e, "lokasi", 200),
      durasi: W(e, "durasi", 100),
      ringkasan: W(e, "ringkasan", 3e3),
    },
    u = Kt(s);
  if (
    (t || u.push("proposal kegiatan"),
    !n && t && (s.judul || u.push("judul kegiatan"), s.divisi || u.push("divisi")),
    va(s.mulai) || u.push("tanggal pelaksanaan"),
    s.selesai && (!va(s.selesai) || s.selesai < s.mulai) && u.push("tanggal selesai"),
    s.ringkasan || u.push("ringkasan & evaluasi"),
    xe(e, "pengeluaran") === null && u.push("total pengeluaran"),
    !Xa(e, "fileLpj") && !W(e, "linkLpj") && u.push("file LPJ"),
    u.length)
  )
    throw Me("Periksa kembali: " + u.join(", ") + ".");
  let o = et(e, "lpj"),
    r = null;
  if (n) {
    let w;
    try {
      w = await at(i, t, "proposal");
    } catch {
      throw Me("Proposal yang dipilih tidak ditemukan. Muat ulang halaman lalu pilih lagi.");
    }
    if (((r = _e("proposal", w)), !qa.includes(r.status)))
      throw new he(409, `Proposal ${r.kode} belum disetujui semua tahap, jadi LPJ-nya belum bisa dikirim.`);
    let d = (
      await i.query(me.lpj.ds, {
        filter: { property: "Proposal", relation: { contains: w.id } },
        pageSize: 5,
      })
    ).results.filter((g) => !g.archived && !g.in_trash);
    if (d.length)
      throw new he(
        409,
        `LPJ untuk ${r.kode} sudah dikirim (${_e("lpj", d[0]).kode || "tersimpan"}). Perbaikan dikirim lewat tombol revisi.`,
      );
    Object.assign(s, { judul: r.judul, divisi: r.divisi, jenisKegiatan: r.jenisKegiatan, level: r.level });
  }
  let m = {
    "Judul Kegiatan": R.title(s.judul),
    "Nama Pengaju": R.text(s.nama),
    Email: R.email(s.email),
    "Nomor WhatsApp": R.phone(s.wa),
    Divisi: R.select(s.divisi),
    "Jenis Kegiatan": R.select(s.jenisKegiatan),
    "Level Kegiatan": R.select(s.level),
    "Realisasi Tanggal Mulai": R.date(s.mulai),
    "Realisasi Tanggal Selesai": R.date(s.selesai),
    "Realisasi Lokasi": R.text(s.lokasi),
    "Realisasi Jumlah Peserta": R.number(At(e, "peserta", 7)),
    "Realisasi Jumlah Panitia": R.number(At(e, "panitia", 5)),
    "Realisasi Durasi Materi": R.text(s.durasi),
    "Ringkasan & Evaluasi": R.text(s.ringkasan),
    "Realisasi Subsidi Bagian Pusat": R.number(xe(e, "subsidiPusat")),
    "Realisasi Subsidi Komunitas": R.number(xe(e, "subsidiKomunitas")),
    "Realisasi Pemasukan Sponsorship": R.number(xe(e, "sponsorship")),
    "Realisasi Pemasukan Pendaftaran Peserta": R.number(xe(e, "pendaftaran")),
    "Realisasi Total Pengeluaran Anggaran": R.number(xe(e, "pengeluaran")),
    Riwayat: R.text(Ge("", `LPJ dikirim oleh ${s.nama}${r ? ` untuk proposal ${r.kode}` : ""}.`)),
  };
  for (let [w, y] of [
    ["linkLpj", "Link LPJ"],
    ["linkKeuangan", "Link Laporan Keuangan"],
    ["linkReimburse", "Link Reimburse"],
  ])
    W(e, w) && (m[y] = R.url(W(e, w, 500)));
  r && ((m.Proposal = R.relation(r.id)), (m["Kode Proposal"] = R.text(r.kode)));
  for (let w of de) m[w.acc] = R.select("Menunggu");
  let l = await Ct(a, "lpj", m, o);
  return (a.events.push({ type: "baru", item: l }), l);
}
async function Dn(a, e) {
  let i = {
      nama: W(e, "nama", 120),
      email: W(e, "email", 120),
      wa: W(e, "wa", 20),
      divisi: ca(Le.divisi, W(e, "divisi")),
      judul: W(e, "judul", 200),
      jenis: ca(Le.jenisBiaya, W(e, "jenis")),
      tujuan: W(e, "tujuan", 3e3),
    },
    t = Kt(i);
  (i.divisi || t.push("divisi"), i.judul || t.push("judul"), i.jenis || t.push("jenis pembiayaan"));
  let n;
  try {
    n = JSON.parse(W(e, "komponen", 3e4) || "[]");
  } catch {
    n = null;
  }
  let s = bn(n);
  if (
    (s.bad.length
      ? t.push(`komponen biaya baris ${s.bad.join(", ")} belum lengkap`)
      : (s.invalid || !s.items.length) && t.push("komponen biaya"),
    i.tujuan || t.push("latar belakang & tujuan"),
    !Xa(e, "fileRab") && !W(e, "linkRab") && t.push("file RAB"),
    t.length)
  )
    throw Me("Periksa kembali: " + t.join(", ") + ".");
  let u = et(e, "biaya"),
    o = s.items.reduce((l, w) => l + w.total, 0),
    r = {
      "Judul Pembiayaan": R.title(i.judul),
      "Nama Pengaju": R.text(i.nama),
      Email: R.email(i.email),
      "Nomor WhatsApp": R.phone(i.wa),
      Divisi: R.select(i.divisi),
      "Jenis Pembiayaan": R.select(i.jenis),
      "Rincian Komponen": R.text(hn(s.items)),
      "Total Biaya": R.number(o),
      "Latar Belakang & Tujuan": R.text(i.tujuan),
      "Status Pencairan": R.select("Belum Dicairkan"),
      Riwayat: R.text(
        Ge("", `Pengajuan pembiayaan dikirim oleh ${i.nama} (${s.items.length} komponen, total ${aa(o)}).`),
      ),
    };
  W(e, "linkRab") && (r["Link RAB"] = R.url(W(e, "linkRab", 500)));
  for (let l of de) r[l.acc] = R.select("Menunggu");
  let m = await Ct(a, "biaya", r, u);
  return (a.events.push({ type: "baru", item: m }), m);
}
async function An(a, e) {
  let { notion: i } = a,
    t = W(e, "biayaId", 40),
    n = {
      nama: W(e, "nama", 120),
      email: W(e, "email", 120),
      wa: W(e, "wa", 20),
      tanggal: W(e, "tanggal", 10),
      keterangan: W(e, "keterangan", 2e3),
    },
    s = Kt(n);
  (t || s.push("pembiayaan"), va(n.tanggal) || s.push("tanggal pembelian"));
  let u;
  try {
    u = JSON.parse(W(e, "komponen", 3e4) || "[]");
  } catch {
    u = null;
  }
  let o = bn(u);
  if (
    (o.bad.length
      ? s.push(`rincian realisasi baris ${o.bad.join(", ")} belum lengkap`)
      : (o.invalid || !o.items.length) && s.push("rincian realisasi"),
    !Xa(e, "fileRabRealisasi") && !W(e, "linkRabRealisasi") && s.push("file RAB realisasi"),
    !Xa(e, "fileReimburse") && !W(e, "linkReimburse") && s.push("file bukti pembayaran"),
    s.length)
  )
    throw Me("Periksa kembali: " + s.join(", ") + ".");
  let r = et(e, "bukti"),
    m;
  try {
    m = await at(i, t, "biaya");
  } catch {
    throw Me("Pengajuan pembiayaan yang dipilih tidak ditemukan. Muat ulang halaman lalu pilih lagi.");
  }
  let l = _e("biaya", m);
  if (!qa.includes(l.status))
    throw new he(409, `Pembiayaan ${l.kode} belum disetujui semua tahap, jadi buktinya belum bisa dikirim.`);
  let y = (
    await i.query(me.bukti.ds, {
      filter: { property: "Pembiayaan", relation: { contains: m.id } },
      pageSize: 5,
    })
  ).results.filter((b) => !b.archived && !b.in_trash);
  if (y.length)
    throw new he(
      409,
      `Bukti untuk ${l.kode} sudah dikirim (${_e("bukti", y[0]).kode || "tersimpan"}). Perbaikan dikirim lewat tombol revisi.`,
    );
  let d = o.items.reduce((b, f) => b + f.total, 0),
    g = {
      "Judul Pembiayaan": R.title(l.judul),
      Pembiayaan: R.relation(l.id),
      "Kode Pembiayaan": R.text(l.kode),
      "Nama Pengirim": R.text(n.nama),
      Email: R.email(n.email),
      "Nomor WhatsApp": R.phone(n.wa),
      Divisi: R.select(l.divisi),
      "Jenis Pembiayaan": R.select(l.jenis),
      "Tanggal Pembelian": R.date(n.tanggal),
      "Rincian Realisasi": R.text(hn(o.items)),
      "Total Realisasi": R.number(d),
      "Dana Dicairkan": R.number(l.cair.status === "Sudah Dicairkan" ? l.cair.nominal : null),
      Keterangan: R.text(n.keterangan),
      Riwayat: R.text(
        Ge("", `Bukti pembiayaan dikirim oleh ${n.nama} untuk ${l.kode} (realisasi ${aa(d)}).`),
      ),
    };
  for (let [b, f] of [
    ["linkRabRealisasi", "Link RAB Realisasi"],
    ["linkReimburse", "Link Reimburse"],
  ])
    W(e, b) && (g[f] = R.url(W(e, b, 500)));
  for (let b of de) g[b.acc] = R.select("Menunggu");
  let c = await Ct(a, "bukti", g, r);
  return (a.events.push({ type: "baru", item: c }), c);
}
async function In(a, e) {
  let { notion: i, u: t } = a,
    n = me[W(e, "kind", 10)] ? W(e, "kind", 10) : "proposal",
    s = await at(i, W(e, "id", 40), n),
    u = _e(n, s);
  if (!It(t, u))
    throw new he(
      403,
      `Revisi pengajuan divisi ${u.divisi || "-"} dikirim oleh pengaju, PIC divisi tersebut, atau Koordinator.`,
    );
  if (!Tr(u)) throw new he(409, "Pengajuan ini tidak sedang menunggu revisi.");
  let o = W(e, "catatan", 1500);
  if (!o) throw Me("Tuliskan apa saja yang diperbaiki.");
  let r = et(e, n),
    m = Qa[n].filter((d) => W(e, d.key.replace(/^file/, "link")));
  if (!Object.keys(r).length && !m.length)
    throw Me("Unggah minimal satu file hasil revisi (PDF, Excel, atau Word) atau tempel link-nya.");
  let l = await Pn(a, n, u, r, vr(u) + 1);
  for (let d of m) l[d.linkProp] = R.url(W(e, d.key.replace(/^file/, "link"), 500));
  for (let d of de)
    ["Revisi", "Ditolak"].includes(u.approvals[d.key].status) && (l[d.acc] = R.select("Menunggu"));
  let w = t.level === "PIC" || t.level === "Staff" ? `${t.name} (${t.divisi})` : t.name;
  l.Riwayat = R.text(Ge(wn(u, l, u.riwayat), `${w} mengirim revisi: ${o}`));
  let y = _e(n, await i.call("PATCH", `/pages/${s.id}`, { properties: l }));
  return (a.events.push({ type: "revisi", item: y, catatan: o, by: w }), y);
}
async function Kn(a, e) {
  let { notion: i, u: t } = a,
    n = Ta(t);
  if (!n.length) throw new he(403, "Akun Anda tidak memeriksa pengajuan.");
  let s = e.stage || n[0];
  if (!n.includes(s)) throw new he(403, "Anda tidak memeriksa tahap ini.");
  if (!gn.includes(e.decision)) throw Me("Keputusan tidak dikenal.");
  let u = String(e.catatan || "")
    .trim()
    .slice(0, 1500);
  if ((e.decision === "Revisi" || e.decision === "Ditolak") && !u)
    throw Me("Tulis deskripsi agar pengaju tahu alasan dan apa yang perlu dilakukan.");
  let o = me[e.kind] ? e.kind : "proposal",
    r = await at(i, e.id, o),
    m = _e(o, r),
    l = jr(m, s);
  if (!l.ok) throw new he(409, l.reason);
  let w = de.find((b) => b.key === s),
    y = `${w.label} (${t.name})`,
    d = e.decision === "Menunggu" ? `${y}: keputusan dibatalkan.` : `${y}: ${e.decision}.${u ? " " + u : ""}`,
    g = { [w.acc]: R.select(e.decision), [w.note]: R.text(u) };
  g.Riwayat = R.text(Ge(wn(m, g, m.riwayat), d));
  let c = _e(o, await i.call("PATCH", `/pages/${r.id}`, { properties: g }));
  return (
    a.events.push({
      type: "keputusan",
      item: c,
      stage: s,
      decision: e.decision,
      catatan: u,
      sebelumnya: m.approvals[s].status,
    }),
    c
  );
}
async function Cn(a, e) {
  let { notion: i, u: t } = a;
  if (!Ta(t).includes("bendahara")) throw new he(403, "Hanya Bendahara yang bisa mencairkan dana.");
  let n = e.kind === "biaya" ? "biaya" : "proposal",
    s = await at(i, e.id, n),
    u = _e(n, s),
    o;
  if (e.batal) {
    if (u.cair.status !== "Sudah Dicairkan") throw new he(409, "Pengajuan ini belum dicairkan.");
    o = {
      "Status Pencairan": R.select("Belum Dicairkan"),
      "Nominal Dicairkan": R.number(null),
      "Tanggal Pencairan": R.date(null),
      Riwayat: R.text(Ge(u.riwayat, `Bendahara (${t.name}): pencairan dibatalkan.`)),
    };
  } else {
    if (u.status !== "Siap Dicairkan")
      throw new he(409, "Pengajuan belum disetujui semua tahap atau sudah dicairkan.");
    let m = Number(e.nominal);
    if (!(m > 0) || m > 1e13) throw Me("Nominal harus lebih dari 0.");
    let l = va(String(e.tanggal || "")) ? e.tanggal : di().slice(0, 10),
      w = String(e.catatan || "")
        .trim()
        .slice(0, 500);
    if (
      ((o = {
        "Status Pencairan": R.select("Sudah Dicairkan"),
        "Nominal Dicairkan": R.number(m),
        "Tanggal Pencairan": R.date(l),
        Riwayat: R.text(
          Ge(
            u.riwayat,
            `Bendahara (${t.name}): dana dicairkan ${aa(m)} (tanggal transfer ${l}).${w ? " " + w : ""}`,
          ),
        ),
      }),
      e.jurnal && e.akunKas)
    ) {
      let y = `CAIR-${u.kode || u.id.slice(0, 6)}`,
        d = `Pencairan ${me[n].label.toLowerCase()} ${u.kode} \u2013 ${u.judul}`,
        g = (c, b, f) =>
          i.call("POST", "/pages", {
            parent: { type: "data_source_id", data_source_id: x($e) },
            properties: {
              Keterangan: R.title(d),
              Tanggal: R.date(l),
              "No Bukti": R.text(y),
              Akun: R.select(c),
              Debit: R.number(b),
              Kredit: R.number(f),
              Divisi: R.select(Le.divisi.includes(u.divisi) && u.divisi !== "Lainnya" ? u.divisi : "Umum"),
              Kegiatan: R.text(u.judul),
              Pembatasan: R.select("Tanpa Pembatasan"),
              "Kode Pengajuan": R.text(u.kode),
              "Dicatat Oleh": R.text(t.name),
            },
          });
      try {
        (await g(e.akunBeban || "1-1400 Uang Muka Kegiatan", m, null),
          await g(e.akunKas, null, m),
          (o.Riwayat = R.text(
            Ge(Oe(o.Riwayat.rich_text), `Sistem: tercatat di Jurnal Keuangan (No Bukti ${y}).`),
          )));
      } catch (c) {
        a.warnings.push("Jurnal keuangan belum tercatat: " + c.message);
      }
    }
  }
  let r = _e(n, await i.call("PATCH", `/pages/${s.id}`, { properties: o }));
  return (
    n === "biaya" && (await Cr(i, r)),
    a.events.push({
      type: e.batal ? "batalCair" : "cair",
      item: r,
      catatan: e.batal
        ? ""
        : String(e.catatan || "")
            .trim()
            .slice(0, 500),
    }),
    r
  );
}
async function Cr(a, e) {
  try {
    let i = await a.query(me.bukti.ds, {
        filter: { property: "Pembiayaan", relation: { contains: e.id } },
        pageSize: 5,
      }),
      t = e.cair.status === "Sudah Dicairkan" ? e.cair.nominal : null;
    for (let n of i.results)
      await a.call("PATCH", `/pages/${n.id}`, { properties: { "Dana Dicairkan": R.number(t) } });
  } catch {}
}
var fn = {
    proposal: {
      nama: "Proposal",
      obj: "proposal",
      laporan: "Setelah kegiatan selesai, kirim LPJ lewat website (menu Pengajuan \u2192 Ajukan LPJ).",
    },
    lpj: { nama: "LPJ", obj: "LPJ" },
    biaya: {
      nama: "Pengajuan pembiayaan",
      obj: "pengajuan pembiayaan",
      laporan:
        "Setelah barang atau layanan dibeli, kirim bukti pembiayaan lewat website (menu Pengajuan \u2192 Kirim bukti pembiayaan).",
    },
    bukti: { nama: "Bukti pembiayaan", obj: "bukti pembiayaan" },
  },
  _r = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ],
  Er = (a) =>
    va(a || "") ? `${Number(a.slice(8, 10))} ${_r[Number(a.slice(5, 7)) - 1]} ${a.slice(0, 4)}` : "";
function $r(a) {
  return a.kind === "proposal" && a.anggaran?.danaDiajukan != null
    ? ["Dana diajukan", aa(a.anggaran.danaDiajukan)]
    : a.kind === "biaya" && a.total != null
      ? ["Total biaya", aa(a.total)]
      : a.kind === "bukti" && a.total != null
        ? ["Total realisasi", aa(a.total)]
        : a.kind === "lpj" && a.keuangan?.pengeluaran != null
          ? ["Total pengeluaran", aa(a.keuangan.pengeluaran)]
          : null;
}
var Or = (a) => (a.length < 2 ? a[0] || "" : a.slice(0, -1).join(", ") + " dan " + a[a.length - 1]);
function ui(a, e, i) {
  let t = i.item,
    n = fn[t.kind] || fn.proposal,
    s = t.kode || "",
    u = `${a}/#/pengajuan/${t.kind}?open=${String(t.id).replace(/-/g, "")}`,
    o = [
      ["Kode", s],
      ["Judul", t.judul],
      ["Divisi", t.divisi || "-"],
    ];
  (t.kodeProposal && o.push(["Untuk proposal", t.kodeProposal]),
    t.kodeBiaya && o.push(["Untuk pembiayaan", t.kodeBiaya]));
  let r = [...o, ["Pengaju", t.pengaju], $r(t)].filter(Boolean),
    m = ["Status sekarang", t.status],
    l = [],
    w = (d) => {
      we(t.email) &&
        l.push({
          to: t.email,
          greet: t.pengaju || "Bapak/Ibu",
          rows: [...o, m],
          cta: ["Lihat status pengajuan", u],
          why: `Anda menerima email ini karena tercatat sebagai pengaju ${s}.`,
          ...d,
        });
    },
    y = (d, g) => {
      let c = de.find((b) => b.key === d);
      (e[d] || []).forEach((b) =>
        l.push({
          to: b,
          greet: c.label,
          rows: [...r, m],
          cta: ["Buka pengajuan", u],
          why: `Anda menerima email ini sebagai pemeriksa tahap ${c.label}.`,
          ...g,
        }),
      );
    };
  if (i.type === "baru")
    (w({
      subject: `${n.nama} diterima`,
      heading: `${n.nama} Anda sudah masuk`,
      intro: `Terima kasih. ${n.nama} berikut sudah tercatat dan sekarang menunggu pemeriksaan Koordinator. Anda akan menerima email setiap kali statusnya berubah.`,
    }),
      y("koordinator", {
        subject: `${n.nama} baru menunggu pemeriksaan Anda`,
        heading: `Ada ${n.obj} baru untuk diperiksa`,
        intro: `${t.pengaju || "Seorang pengaju"} mengirim ${n.obj} baru. Sebagai Koordinator, Anda memeriksa tahap pertama.`,
      }));
  else if (i.type === "keputusan") {
    let d = de.findIndex((f) => f.key === i.stage),
      g = de[d],
      c = de[d + 1],
      b = i.catatan ? { label: `Catatan ${g.label}`, text: i.catatan } : null;
    if (i.decision === "Disetujui") {
      let f = !!me[t.kind].cair;
      (w(
        c
          ? {
              subject: `Disetujui ${g.label}, lanjut ke ${c.label}`,
              heading: `Lolos tahap ${g.label}`,
              intro: `${n.nama} Anda sudah disetujui ${g.label} dan sekarang diperiksa ${c.label}.`,
              note: b,
            }
          : {
              subject: f
                ? "Disetujui semua tahap, menunggu pencairan dana"
                : `${n.nama} disetujui semua tahap`,
              heading: "Disetujui semua tahap",
              intro: f
                ? `Alhamdulillah, ${n.obj} Anda sudah disetujui Koordinator, Bendahara, dan Pembina. Bendahara akan mentransfer dana, dan Anda akan mendapat email saat dana dicairkan.`
                : `Alhamdulillah, ${n.obj} Anda sudah disetujui Koordinator, Bendahara, dan Pembina dan dinyatakan diterima.`,
              note: b,
            },
      ),
        c &&
          y(c.key, {
            subject: `Giliran Anda memeriksa: ${t.judul}`,
            heading: `${n.nama} menunggu keputusan ${c.label}`,
            intro: `${n.nama} ini sudah disetujui ${Or(de.slice(0, d + 1).map((k) => k.label))}. Sekarang giliran ${c.label} memeriksa.`,
            note: b,
          }),
        !c &&
          f &&
          y("bendahara", {
            subject: `Siap dicairkan: ${t.judul}`,
            heading: "Dana siap dicairkan",
            intro: `${n.nama} ini sudah disetujui semua tahap. Setelah dana ditransfer, tandai di website (menu Pengajuan, buka pengajuan ini, tombol Tandai sudah dicairkan).`,
            note: b,
          }));
    } else if (i.decision === "Revisi" || i.decision === "Ditolak") {
      let f = i.decision === "Revisi";
      (w({
        subject: f ? `Perlu revisi dari ${g.label}` : `Ditolak oleh ${g.label}`,
        tone: "warn",
        heading: f ? `${n.nama} Anda perlu direvisi` : `${n.nama} Anda ditolak`,
        intro: f
          ? `${g.label} meminta revisi. Pemeriksaan berhenti di tahap ini sampai revisi dikirim.`
          : `${g.label} menolak ${n.obj} ini. Bila ingin diajukan lagi, kirim perbaikannya sebagai revisi; pemeriksaan akan berlanjut dari tahap ${g.label}.`,
        note: b && { ...b, warn: !0 },
        after: `Cara mengirim revisi: buka website, menu Pengajuan, pilih ${s}, klik "Perbaiki & kirim revisi", tulis apa yang diperbaiki, lalu unggah file perbaikannya.`,
      }),
        de
          .slice(0, d)
          .forEach((k) =>
            y(k.key, {
              subject: `${f ? "Diminta revisi" : "Ditolak"} oleh ${g.label}: ${t.judul}`,
              tone: "warn",
              heading: `${n.nama} ${f ? "diminta revisi" : "ditolak"} di tahap ${g.label}`,
              intro: `${n.nama} yang sudah Anda setujui ${f ? "diminta revisi" : "ditolak"} oleh ${g.label}. Email ini hanya pemberitahuan; belum ada yang perlu Anda lakukan.`,
              note: b && { ...b, warn: !0 },
            }),
          ));
    } else
      i.decision === "Menunggu" &&
        i.sebelumnya &&
        i.sebelumnya !== "Menunggu" &&
        w({
          subject: `Keputusan ${g.label} dibatalkan`,
          heading: `Keputusan ${g.label} dibatalkan`,
          intro: `${g.label} membatalkan keputusan sebelumnya ("${i.sebelumnya}"). ${n.nama} Anda kembali menunggu keputusan ${g.label}.`,
        });
  } else if (i.type === "revisi") {
    let d = de.find((c) => t.approvals[c.key].status !== "Disetujui"),
      g = i.catatan ? { label: "Yang diperbaiki", text: i.catatan } : null;
    d &&
      (w({
        subject: `Revisi diterima, diperiksa ulang oleh ${d.label}`,
        heading: "Revisi sudah masuk",
        intro: `Revisi dari ${i.by} sudah diterima. ${d.label} akan memeriksa ulang.`,
        note: g,
      }),
      y(d.key, {
        subject: `Revisi masuk, mohon diperiksa ulang: ${t.judul}`,
        heading: "Revisi masuk",
        intro: `${i.by} sudah mengirim revisi untuk ${n.obj} ini. Pemeriksaan dilanjutkan dari tahap ${d.label}.`,
        note: g,
      }));
  } else
    i.type === "cair"
      ? w({
          subject: "Dana sudah dicairkan",
          heading: "Dana sudah dicairkan",
          intro: `Bendahara sudah mentransfer dana untuk ${n.obj} ini.`,
          rows: [...o, ["Nominal", aa(t.cair.nominal)], ["Tanggal transfer", Er(t.cair.tanggal)]],
          note: i.catatan ? { label: "Catatan Bendahara", text: i.catatan } : null,
          after: n.laporan,
        })
      : i.type === "batalCair" &&
        w({
          subject: "Pencairan dana dibatalkan",
          tone: "warn",
          heading: "Pencairan dana dibatalkan",
          intro: `Bendahara membatalkan tanda pencairan dana untuk ${n.obj} ini. Bila ada pertanyaan, hubungi Bendahara.`,
        });
  return l.map((d) => ({ ...ea(a, { ...d, code: s }), ref: { id: t.id, kind: t.kind } }));
}
async function _n(a, e) {
  let { notion: i, google: t, env: n, origin: s } = a;
  if (!a.events.length || !(await t.connected().catch(() => !1))) return;
  let u = a.events.flatMap((m) => ui(s, e, m)),
    o = await Ze(t, n, u),
    r = new Map();
  for (let m of o.failed) {
    let l = m.ref?.id;
    l &&
      (r.has(l) || r.set(l, { ref: m.ref, lines: [] }),
      r.get(l).lines.push(`email ke ${m.to} gagal (${m.error})`));
  }
  for (let { ref: m, lines: l } of r.values())
    try {
      let w = await i.getPage(m.id),
        y = _e(m.kind, w);
      await i.call("PATCH", `/pages/${m.id}`, {
        properties: {
          Riwayat: R.text(Ge(y.riwayat, `Sistem: notifikasi ${[...new Set(l)].slice(0, 4).join("; ")}.`)),
        },
      });
    } catch {}
}
var Lr = "https://accounts.google.com/o/oauth2/v2/auth",
  En = "https://oauth2.googleapis.com/token",
  $n = "openid email profile",
  On = [
    "openid",
    "email",
    "profile",
    "https://www.googleapis.com/auth/drive",
    "https://www.googleapis.com/auth/calendar.events",
    "https://www.googleapis.com/auth/calendar.readonly",
    "https://www.googleapis.com/auth/gmail.send",
  ].join(" ");
function pi(a, e, { state: i, scope: t, offline: n }) {
  let s = new URLSearchParams({
    client_id: a.GOOGLE_CLIENT_ID || "",
    redirect_uri: e + "/auth/callback",
    response_type: "code",
    scope: t,
    state: i,
    include_granted_scopes: "true",
  });
  return (
    n ? (s.set("access_type", "offline"), s.set("prompt", "consent")) : s.set("prompt", "select_account"),
    Lr + "?" + s.toString()
  );
}
async function xn(a, e, i) {
  let t = await fetch(En, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: i,
        client_id: a.GOOGLE_CLIENT_ID,
        client_secret: a.GOOGLE_CLIENT_SECRET,
        redirect_uri: e + "/auth/callback",
        grant_type: "authorization_code",
      }),
    }),
    n = await t.json();
  if (!t.ok) throw new Error("Google menolak login: " + (n.error_description || n.error));
  return n;
}
async function Ln(a) {
  let e = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: "Bearer " + a },
  });
  if (!e.ok) throw new Error("Gagal membaca profil Google");
  return e.json();
}
function ka(a) {
  let e = "";
  for (let i = 0; i < a.length; i += 32768) e += String.fromCharCode.apply(null, a.subarray(i, i + 32768));
  return btoa(e);
}
function Da(a) {
  let e = null,
    i = 0;
  async function t() {
    if (e && Date.now() < i - 6e4) return e;
    if (!a.MC_KV) throw new Error("KV 'MC_KV' belum dipasang di Cloudflare (lihat Panduan langkah 5)");
    let o = await a.MC_KV.get("google_refresh_token");
    if (!o)
      throw new Error(
        "Akun Google Komunitas belum dihubungkan. Koordinator: buka menu Pengaturan \u2192 Hubungkan Google.",
      );
    let r = await fetch(En, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: a.GOOGLE_CLIENT_ID,
          client_secret: a.GOOGLE_CLIENT_SECRET,
          refresh_token: o,
          grant_type: "refresh_token",
        }),
      }),
      m = await r.json();
    if (!r.ok)
      throw new Error(
        "Koneksi Google Komunitas kedaluwarsa. Koordinator: hubungkan ulang di menu Pengaturan. (" +
          (m.error || "") +
          ")",
      );
    return ((e = m.access_token), (i = Date.now() + (m.expires_in || 3600) * 1e3), e);
  }
  async function n(o, r = {}) {
    let m = await t(),
      l = await fetch(o, { ...r, headers: { Authorization: "Bearer " + m, ...(r.headers || {}) } });
    if (!l.ok) {
      let y = await l.text(),
        d = y;
      try {
        d = JSON.parse(y).error?.message || y;
      } catch {}
      throw new Error("Google: " + d);
    }
    return (l.headers.get("content-type") || "").includes("json") ? l.json() : l.text();
  }
  let s = () => a.DRIVE_ROOT_FOLDER_ID || Be;
  async function u(o, r) {
    let m = `folder:${r}:${o}`,
      l = a.MC_KV ? await a.MC_KV.get(m) : null;
    if (l) return l;
    let y = `name='${o.replace(/'/g, "\\'")}' and '${r}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`,
      g = (
        await n(
          "https://www.googleapis.com/drive/v3/files?" +
            new URLSearchParams({
              q: y,
              fields: "files(id,name)",
              supportsAllDrives: "true",
              includeItemsFromAllDrives: "true",
            }),
        )
      ).files?.[0]?.id;
    return (
      g ||
        (g = (
          await n("https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&fields=id", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: o, mimeType: "application/vnd.google-apps.folder", parents: [r] }),
          })
        ).id),
      a.MC_KV && (await a.MC_KV.put(m, g, { expirationTtl: 60 * 60 * 24 * 30 })),
      g
    );
  }
  return {
    token: t,
    accessToken: t,
    async connected() {
      if (!a.MC_KV) return !1;
      if (e && Date.now() < i - 6e4) return !0;
      let o = (globalThis.__mcGConn ||= { v: null, at: 0 });
      return (
        (o.v !== null && Date.now() - o.at < 3e5) ||
          ((o.v = !!(await a.MC_KV.get("google_refresh_token"))), (o.at = Date.now())),
        o.v
      );
    },
    async folderPath(o) {
      let r = await u("Website MIS", s());
      for (let m of o) r = await u(String(m).slice(0, 120), r);
      return { id: r, url: `https://drive.google.com/drive/folders/${r}` };
    },
    async driveSearch(o) {
      return n(
        `https://www.googleapis.com/drive/v3/files?${new URLSearchParams({ q: o, fields: "files(id,name,modifiedTime)", pageSize: "10", orderBy: "modifiedTime desc", supportsAllDrives: "true", includeItemsFromAllDrives: "true" })}`,
      );
    },
    async forms(o) {
      return n("https://forms.googleapis.com/v1/" + o);
    },
    async exportCsv(o) {
      let r = await t(),
        m = await fetch(
          `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(o)}/export?mimeType=text/csv`,
          { headers: { Authorization: "Bearer " + r } },
        );
      if (!m.ok) throw new Error("Spreadsheet tidak bisa dibaca (" + m.status + ")");
      return m.text();
    },
    async uploadSheet(o, r, m) {
      let l = await t(),
        w = "mcb" + crypto.randomUUID().replace(/-/g, ""),
        y = JSON.stringify({ name: o, mimeType: "application/vnd.google-apps.spreadsheet", parents: [m] }),
        d = `--${w}\r
Content-Type: application/json; charset=UTF-8\r
\r
${y}\r
--${w}\r
Content-Type: text/csv; charset=UTF-8\r
\r
${r}\r
--${w}--`,
        g = await fetch(
          "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink",
          {
            method: "POST",
            headers: { Authorization: "Bearer " + l, "Content-Type": "multipart/related; boundary=" + w },
            body: d,
          },
        );
      if (!g.ok) throw new Error("Drive menolak cadangan: " + (await g.text()).slice(0, 200));
      return g.json().catch(() => ({}));
    },
    async upload(o, r) {
      let m = await t(),
        l = await fetch(
          "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true&fields=id,name,webViewLink",
          {
            method: "POST",
            headers: {
              Authorization: "Bearer " + m,
              "Content-Type": "application/json; charset=UTF-8",
              "X-Upload-Content-Type": o.type || "application/octet-stream",
            },
            body: JSON.stringify({ name: o.name, parents: [r] }),
          },
        );
      if (!l.ok) throw new Error("Google Drive menolak unggahan: " + (await l.text()));
      let w = l.headers.get("Location"),
        y = await fetch(w, {
          method: "PUT",
          headers: { "Content-Type": o.type || "application/octet-stream" },
          body: await o.arrayBuffer(),
        });
      if (!y.ok) throw new Error("Unggah ke Drive gagal: " + (await y.text()));
      let d = await y.json();
      return { id: d.id, name: d.name, url: d.webViewLink || `https://drive.google.com/file/d/${d.id}/view` };
    },
    async fileMeta(o, r = "id,name,parents,mimeType") {
      return n(
        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(o)}?fields=${r}&supportsAllDrives=true`,
      );
    },
    async listFolder(o) {
      return n(
        "https://www.googleapis.com/drive/v3/files?" +
          new URLSearchParams({
            q: `'${o}' in parents and trashed=false`,
            fields:
              "files(id,name,mimeType,webViewLink,modifiedTime,iconLink,ownedByMe,shortcutDetails(targetId,targetMimeType),owners(displayName))",
            orderBy: "folder,name",
            pageSize: "200",
            supportsAllDrives: "true",
            includeItemsFromAllDrives: "true",
          }),
      );
    },
    findOrCreateFolder: u,
    rootFolder: s,
    async folderUnder(o, r) {
      let m = o;
      for (let l of r)
        m = await u(
          String(l)
            .replace(/[\\/:*?"<>|]+/g, " ")
            .trim()
            .slice(0, 120) || "-",
          m,
        );
      return { id: m, url: `https://drive.google.com/drive/folders/${m}` };
    },
    async createFile(o, r, m) {
      let l = {
        doc: "application/vnd.google-apps.document",
        sheet: "application/vnd.google-apps.spreadsheet",
        slide: "application/vnd.google-apps.presentation",
        form: "application/vnd.google-apps.form",
        folder: "application/vnd.google-apps.folder",
      }[r];
      if (!l) throw new Error("Jenis file tidak dikenal");
      let w = await n(
        "https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&fields=id,name,webViewLink,mimeType",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: String(o).slice(0, 200), mimeType: l, parents: [m] }),
        },
      );
      return { id: w.id, name: w.name, url: w.webViewLink, mimeType: w.mimeType };
    },
    async sendMailBatch(o, r) {
      let m = await t(),
        l = "mcbatch" + crypto.randomUUID().replace(/-/g, ""),
        w = o.map((c, b) =>
          [
            `--${l}`,
            "Content-Type: application/http",
            `Content-ID: <m${b}>`,
            "",
            "POST /gmail/v1/users/me/messages/send",
            "Content-Type: application/json",
            "",
            JSON.stringify({ raw: this.rawMail({ ...c, fromEmail: r }) }),
          ].join(`\r
`),
        ),
        y = await fetch("https://www.googleapis.com/batch/gmail/v1", {
          method: "POST",
          headers: { Authorization: "Bearer " + m, "Content-Type": "multipart/mixed; boundary=" + l },
          body:
            w.join(`\r
`) +
            `\r
--${l}--`,
        });
      if (!y.ok) throw new Error("Gmail batch " + y.status);
      let d = await y.text(),
        g = o.map(() => !1);
      for (let c of d.matchAll(/Content-ID:\s*<response-m(\d+)>[\s\S]*?HTTP\/1\.1 (\d{3})/gi))
        g[Number(c[1])] = c[2].startsWith("2");
      return (
        /Content-ID/i.test(d) ||
          [...d.matchAll(/HTTP\/1\.1 (\d{3})/g)]
            .map((b) => b[1])
            .forEach((b, f) => (g[f] = b.startsWith("2"))),
        g
      );
    },
    rawMail({ to: o, subject: r, html: m, text: l, fromName: w = "Muamalah Circle", fromEmail: y }) {
      let d = (b) => "=?UTF-8?B?" + ka(new TextEncoder().encode(b)) + "?=",
        g = "mc" + crypto.randomUUID().replace(/-/g, ""),
        c = [
          ...(y ? [`From: ${d(w)} <${y}>`] : []),
          `To: ${o}`,
          ...(y ? [`Reply-To: ${y}`, `List-Unsubscribe: <mailto:${y}?subject=Berhenti%20notifikasi>`] : []),
          `Subject: ${d(r)}`,
          "MIME-Version: 1.0",
          `Content-Type: multipart/alternative; boundary="${g}"`,
          "",
          `--${g}`,
          "Content-Type: text/plain; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(
            new TextEncoder().encode(
              l ||
                String(m || "")
                  .replace(/<style[\s\S]*?<\/style>/gi, "")
                  .replace(
                    /<br\s*\/?>/gi,
                    `
`,
                  )
                  .replace(
                    /<\/(p|div|tr|h\d)>/gi,
                    `
`,
                  )
                  .replace(/<[^>]+>/g, "")
                  .replace(/&nbsp;/g, " ")
                  .replace(
                    /\n{3,}/g,
                    `

`,
                  )
                  .trim(),
            ),
          ),
          `--${g}`,
          "Content-Type: text/html; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(new TextEncoder().encode(m || "")),
          `--${g}--`,
        ].join(`\r
`);
      return ka(new TextEncoder().encode(c)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    },
    async sendMail({ to: o, subject: r, html: m, text: l, fromName: w = "Muamalah Circle", fromEmail: y }) {
      let d = (f) => "=?UTF-8?B?" + ka(new TextEncoder().encode(f)) + "?=",
        g = "mc" + crypto.randomUUID().replace(/-/g, ""),
        c = [
          ...(y ? [`From: ${d(w)} <${y}>`] : []),
          `To: ${o}`,
          ...(y ? [`Reply-To: ${y}`, `List-Unsubscribe: <mailto:${y}?subject=Berhenti%20notifikasi>`] : []),
          `Subject: ${d(r)}`,
          "MIME-Version: 1.0",
          `Content-Type: multipart/alternative; boundary="${g}"`,
          "",
          `--${g}`,
          "Content-Type: text/plain; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(
            new TextEncoder().encode(
              l ||
                String(m || "")
                  .replace(/<style[\s\S]*?<\/style>/gi, "")
                  .replace(
                    /<br\s*\/?>/gi,
                    `
`,
                  )
                  .replace(
                    /<\/(p|div|tr|h\d)>/gi,
                    `
`,
                  )
                  .replace(/<[^>]+>/g, "")
                  .replace(/&nbsp;/g, " ")
                  .replace(
                    /\n{3,}/g,
                    `

`,
                  )
                  .trim(),
            ),
          ),
          `--${g}`,
          "Content-Type: text/html; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          ka(new TextEncoder().encode(m || "")),
          `--${g}--`,
        ].join(`\r
`),
        b = ka(new TextEncoder().encode(c)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      return n("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ raw: b }),
      });
    },
    calendarId: () => a.GOOGLE_CALENDAR_ID || "primary",
    async calendarList() {
      return (
        (await n("https://www.googleapis.com/calendar/v3/users/me/calendarList?maxResults=100")).items || []
      ).map((r) => ({
        id: r.id,
        summary: r.summaryOverride || r.summary || r.id,
        primary: !!r.primary,
        role: r.accessRole,
        color: r.backgroundColor || null,
      }));
    },
    async getEvent(o, r) {
      return n(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(o || this.calendarId())}/events/${encodeURIComponent(r)}`,
      );
    },
    async updateEvent(
      o,
      r,
      {
        title: m,
        description: l,
        location: w,
        startISO: y,
        endISO: d,
        allDay: g,
        startDate: c,
        endDate: b,
        attendees: f,
      },
    ) {
      let k = {};
      return (
        m !== void 0 && (k.summary = m),
        l !== void 0 && (k.description = l),
        w !== void 0 && (k.location = w),
        g
          ? ((k.start = { date: c, dateTime: null }), (k.end = { date: b || c, dateTime: null }))
          : y &&
            ((k.start = { dateTime: y, timeZone: sa, date: null }),
            (k.end = { dateTime: d, timeZone: sa, date: null })),
        f && (k.attendees = f.map((h) => ({ email: h }))),
        n(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(o || this.calendarId())}/events/${encodeURIComponent(r)}?sendUpdates=all`,
          { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(k) },
        )
      );
    },
    async deleteEvent(o, r) {
      let m = await t(),
        l = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(o || this.calendarId())}/events/${encodeURIComponent(r)}?sendUpdates=all`,
          { method: "DELETE", headers: { Authorization: "Bearer " + m } },
        );
      if (!l.ok && l.status !== 404 && l.status !== 410) {
        let w = await l.json().catch(() => ({}));
        throw new Error(w.error?.message || "Gagal menghapus jadwal (" + l.status + ")");
      }
      return !0;
    },
    async listEvents({ days: o = 30, max: r = 20, calendarId: m, past: l = 0, from: w, to: y } = {}) {
      let d = w ? new Date(w) : new Date(Date.now() - l * 864e5),
        g = y ? new Date(y) : new Date(d.getTime() + o * 864e5);
      return n(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(m || this.calendarId())}/events?` +
          new URLSearchParams({
            timeMin: d.toISOString(),
            timeMax: g.toISOString(),
            singleEvents: "true",
            orderBy: "startTime",
            maxResults: String(r),
            timeZone: sa,
          }),
      );
    },
    async createEvent({
      title: o,
      description: r,
      location: m,
      startISO: l,
      endISO: w,
      attendees: y,
      withMeet: d,
      calendarId: g,
      allDay: c,
      startDate: b,
      endDate: f,
    }) {
      let k = {
        summary: o,
        description: r,
        location: m,
        start: c ? { date: b } : { dateTime: l, timeZone: sa },
        end: c ? { date: f || b } : { dateTime: w, timeZone: sa },
        attendees: (y || []).map((h) => ({ email: h })),
        reminders: {
          useDefault: !1,
          overrides: [
            { method: "popup", minutes: 30 },
            { method: "email", minutes: 1440 },
          ],
        },
      };
      return (
        d &&
          (k.conferenceData = {
            createRequest: {
              requestId: crypto.randomUUID(),
              conferenceSolutionKey: { type: "hangoutsMeet" },
            },
          }),
        n(
          `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(g || this.calendarId())}/events?sendUpdates=all&conferenceDataVersion=1`,
          { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(k) },
        )
      );
    },
  };
}
function La(a) {
  return !!(a.ZOOM_ACCOUNT_ID && a.ZOOM_CLIENT_ID && a.ZOOM_CLIENT_SECRET);
}
async function mi(a) {
  let e = btoa(`${a.ZOOM_CLIENT_ID}:${a.ZOOM_CLIENT_SECRET}`),
    i = await fetch(
      `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${encodeURIComponent(a.ZOOM_ACCOUNT_ID)}`,
      { method: "POST", headers: { Authorization: "Basic " + e } },
    ),
    t = await i.json().catch(() => ({}));
  if (!i.ok) throw new Error("Zoom menolak kredensial: " + (t.reason || t.error || i.status));
  return t.access_token;
}
async function Mn(a, { topic: e, startLocal: i, duration: t, agenda: n }) {
  if (!La(a))
    throw new Error(
      "Zoom belum diatur. Koordinator: isi ZOOM_ACCOUNT_ID, ZOOM_CLIENT_ID, ZOOM_CLIENT_SECRET di Cloudflare.",
    );
  let s = await mi(a),
    u = a.ZOOM_USER || "me",
    o = await fetch(`https://api.zoom.us/v2/users/${encodeURIComponent(u)}/meetings`, {
      method: "POST",
      headers: { Authorization: "Bearer " + s, "Content-Type": "application/json" },
      body: JSON.stringify({
        topic: String(e).slice(0, 200),
        type: 2,
        start_time: i,
        timezone: sa,
        duration: Number(t) || 60,
        agenda: String(n || "").slice(0, 2e3),
        settings: { join_before_host: !1, waiting_room: !0, mute_upon_entry: !0, approval_type: 2 },
      }),
    }),
    r = await o.json().catch(() => ({}));
  if (!o.ok) throw new Error("Gagal membuat meeting Zoom: " + (r.message || o.status));
  return { id: r.id, join_url: r.join_url, password: r.password, start_url: r.start_url };
}
async function Nn(a, e) {
  if (!La(a) || !e) return !1;
  let i = await mi(a),
    t = await fetch(`https://api.zoom.us/v2/meetings/${encodeURIComponent(e)}?schedule_for_reminder=true`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + i },
    });
  if (!t.ok && t.status !== 404) throw new Error("Zoom: gagal membatalkan meeting (" + t.status + ")");
  return !0;
}
async function _t(a, e, { topic: i, startLocal: t, duration: n, agenda: s }) {
  if (!La(a) || !e) return !1;
  let u = await mi(a),
    o = { timezone: sa };
  (i && (o.topic = String(i).slice(0, 200)),
    t && (o.start_time = t),
    n && (o.duration = Number(n) || 60),
    s !== void 0 && (o.agenda = String(s || "").slice(0, 2e3)));
  let r = await fetch(`https://api.zoom.us/v2/meetings/${encodeURIComponent(e)}`, {
    method: "PATCH",
    headers: { Authorization: "Bearer " + u, "Content-Type": "application/json" },
    body: JSON.stringify(o),
  });
  if (!r.ok && r.status !== 204) throw new Error("Zoom: gagal mengubah jadwal (" + r.status + ")");
  return !0;
}
var Et = new TextEncoder();
function Rn(a) {
  let e = "",
    i = a instanceof Uint8Array ? a : new Uint8Array(a);
  for (let t = 0; t < i.length; t++) e += String.fromCharCode(i[t]);
  return btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function Bn(a) {
  let e = a.replace(/-/g, "+").replace(/_/g, "/"),
    i = atob(e + "===".slice((e.length + 3) % 4)),
    t = new Uint8Array(i.length);
  for (let n = 0; n < i.length; n++) t[n] = i.charCodeAt(n);
  return t;
}
async function Un(a) {
  if (!a || a.length < 16) throw new Error("SESSION_SECRET belum diisi (minimal 16 karakter)");
  return crypto.subtle.importKey("raw", Et.encode(a), { name: "HMAC", hash: "SHA-256" }, !1, [
    "sign",
    "verify",
  ]);
}
async function Vn(a, e) {
  let i = Rn(Et.encode(JSON.stringify(e))),
    t = await crypto.subtle.sign("HMAC", await Un(a), Et.encode(i));
  return i + "." + Rn(t);
}
async function Gn(a, e) {
  if (!e || !e.includes(".")) return null;
  let [i, t] = e.split(".");
  try {
    if (!(await crypto.subtle.verify("HMAC", await Un(a), Bn(t), Et.encode(i)))) return null;
    let s = JSON.parse(new TextDecoder().decode(Bn(i)));
    return s.exp && Date.now() > s.exp ? null : s;
  } catch {
    return null;
  }
}
function fi(a, e) {
  let i = a.headers.get("Cookie") || "";
  for (let t of i.split(/;\s*/)) {
    let n = t.indexOf("=");
    if (n > 0 && t.slice(0, n) === e) return decodeURIComponent(t.slice(n + 1));
  }
  return null;
}
function Ma(a, e, { maxAge: i = 60 * 60 * 12, secure: t = !0 } = {}) {
  return `${a}=${encodeURIComponent(e)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${i}${t ? "; Secure" : ""}`;
}
var Jn = [
    "H4sIAAAAAAACA51US27UQBDd5xRNI7EJHhsUQpRxD0hhA1IkpJygpl22K+mfusoz8o7TcAX2HIWToBlPEucnJFbdXZ/36V/9qolWxoSqF+9WR/VuUA5CZzQ1enWkVN0jNLuJUrVHAWV7yIxi9CBtcaZVOU8G8Gj0hnCbYhatbAyCQYzeUiO9aXBDFov94q2iQELgCrbg0Ly7hxISh6vLATw46NUFZetQ/f6lLqL3QyAZ1Rfgfh0hN3U5VT8R0SDbTEkohpmOK2JBr76GNmYPTOoSAlyjx6AShm7IA6tHxM9alB49Fja6mGfor6v1KZ609x2Owo3K6Iwmu9PRZ2yNLlvY7NaLFDqtdvtvNHnosNwHnjZDSg4LiYPti5eBHshMOSbMMhodu/M9+Exn6WIXFy+QpYw2hoBWbml6kcTnZdnGILzoYuwcQiJe2Oj/C4EFhOzUbnNkjpk6Cg+h/s1dWub3n1rw5Ebz3Q18/A1uIAscX0Hg823Xy+eTqlp+qKrlaVUtP1bV8qyq3jTEycFoeAtJT5JZRofcI8pzhubZw85DSgvLfKiuy9tnUq9jMx4AGtooavbHp6fQIWgdMBu9jlHuEk9Txe6U9KouG9rMqtLqEv0A8vie/vnxsy7THc9913x6K0kisLBWkAkKRxs0OkVHgg/46ukJKc72YPmadwVTeDI++a3L6Qf5C+pnFitSBAAA",
  ].join(""),
  zn = [
    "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",
  ].join(""),
  Fn = [
    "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",
  ].join(""),
  gi = [
    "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",
  ].join(""),
  Wn = [].join(""),
  Hn = [
    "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",
  ].join("");
var $t = ["langsung", "harian", "mati"];
async function Mr(a, e) {
  let i = await M(a, "nmail:" + e, null);
  if (i && $t.includes(i.mode)) return i.mode;
  let t = await M(a, "notifcfg", null);
  return t && $t.includes(t.mode) ? t.mode : "langsung";
}
var Zn = (a) => String(a.PUBLIC_URL || a.__origin || "").replace(/\/$/, ""),
  Yn = (a, e, i, t) =>
    ea(Zn(a), {
      to: e,
      greet: "Bapak/Ibu",
      subject: t ? `\u{1F514} Ringkasan notifikasi (${t.length}) \u2014 Muamalah Circle` : i.title,
      heading: t ? "Ringkasan notifikasi Anda" : i.title,
      intro: t ? "Berikut notifikasi website dalam 24 jam terakhir:" : i.body,
      rows: t
        ? t
            .slice(0, 25)
            .map((n) => [
              new Date(n.t).toLocaleString("id-ID", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Asia/Jakarta",
              }),
              n.title + (n.body ? " \u2014 " + n.body : ""),
            ])
        : void 0,
      cta: ["Buka website", Zn(a) + "/" + (t ? "#/" : i.link || "")],
      why: "Anda menerima email ini karena notifikasi email aktif. Ubah di website: menu akun \u2192 Notifikasi email.",
    });
async function Xn(a, e, i) {
  if (!a.MC_KV || i.__mailed) return;
  let t = Da(a);
  if (!(await t.connected().catch(() => !1))) return;
  let n = [];
  for (let s of e) {
    let u = await Mr(a, s);
    if (u !== "mati")
      if (u === "harian") {
        let o = await M(a, "digest:" + s, []);
        (o.push({
          t: new Date().toISOString(),
          title: String(i.title || "").slice(0, 160),
          body: String(i.body || "").slice(0, 200),
          link: i.link || "",
        }),
          await U(a, "digest:" + s, o.slice(-50), 7 * 86400));
        let r = await M(a, "digestidx", []);
        r.includes(s) || (await U(a, "digestidx", [...r, s].slice(-500), 7 * 86400));
      } else n.push(Yn(a, s, i));
  }
  n.length && (await Ze(t, a, n).catch(() => {}));
}
async function Qn(a) {
  let e = await M(a, "digestidx", []);
  if (!e.length) return { sent: 0 };
  let i = Da(a);
  if (!(await i.connected().catch(() => !1))) return { sent: 0 };
  let t = [];
  for (let n of e) {
    let s = await M(a, "digest:" + n, []);
    (s.length && t.push(Yn(a, n, null, s)), await a.MC_KV.delete?.("digest:" + n));
  }
  return (
    await U(a, "digestidx", [], 7 * 86400),
    t.length && (await Ze(i, a, t).catch(() => {})),
    { sent: t.length }
  );
}
async function qn(a, e, i, t) {
  let s = new URL(a.url).pathname.split("/").filter(Boolean).slice(1);
  if (s[0] !== "notif-email") return null;
  let u = (await M(e, "notifcfg", null))?.mode || "langsung";
  if (a.method === "GET") {
    let o = (await M(e, "nmail:" + i.email, null))?.mode || "ikut";
    return t.json({ mode: o, global: u, effective: o === "ikut" ? u : o });
  }
  if (a.method === "PUT") {
    let o = await a.json().catch(() => ({}));
    return s[1] === "global"
      ? (t.isK(i) || t.deny("Khusus Koordinator"),
        $t.includes(o.mode) || t.bad("Pilihan tidak dikenal"),
        await U(e, "notifcfg", { mode: o.mode, by: i.name, at: new Date().toISOString() }),
        t.json({ ok: !0, global: o.mode }))
      : ([...$t, "ikut"].includes(o.mode) || t.bad("Pilihan tidak dikenal"),
        o.mode === "ikut"
          ? await e.MC_KV.delete?.("nmail:" + i.email)
          : await U(e, "nmail:" + i.email, { mode: o.mode }),
        t.json({ ok: !0, mode: o.mode }));
  }
  return null;
}
var Ot = "42a66c05-68f8-810a-8b44-000b6d8fb862",
  tt = "42a66c05-68f8-8190-9ddb-000b26601d79",
  it = "42a66c05-68f8-818f-bb95-000be5444226";
var Se = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Nr = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  ki = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10),
  is = [
    { code: "1-1100 Kas", jenis: "Kas tunai", nama: "Kas tunai bendahara", no: "", an: "" },
    { code: "1-1200 Bank", jenis: "Bank", nama: "Rekening bank utama", no: "", an: "" },
  ];
async function bi(a) {
  let e = await M(a, "fin_rek", []),
    i = new Set();
  return [...is, ...e].filter((t) => t.code && !i.has(t.code) && i.add(t.code));
}
async function wi(a, e) {
  let i = (await bi(a)).map((t) => t.code);
  return [...new Set([...e, ...i])].sort((t, n) => t.localeCompare(n, "id", { numeric: !0 }));
}
var Aa = new TextEncoder(),
  Lt = (a) => {
    let e = "";
    for (let i of new Uint8Array(a)) e += String.fromCharCode(i);
    return btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  },
  es = (a) => (
    (a = String(a).replace(/-/g, "+").replace(/_/g, "/")),
    (a += "=".repeat((4 - (a.length % 4)) % 4)),
    Uint8Array.from(atob(a), (e) => e.charCodeAt(0))
  ),
  Mt = (...a) => {
    let e = new Uint8Array(a.reduce((t, n) => t + n.length, 0)),
      i = 0;
    for (let t of a) (e.set(t, i), (i += t.length));
    return e;
  };
async function as(a, e) {
  let i = await crypto.subtle.importKey("raw", a, { name: "HMAC", hash: "SHA-256" }, !1, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", i, e));
}
var hi = async (a, e, i, t) => (await as(await as(a, e), Mt(i, new Uint8Array([1])))).slice(0, t),
  xt = null;
async function ns(a) {
  if (xt) return xt;
  let e = a.MC_KV ? JSON.parse((await a.MC_KV.get("vapid")) || "null") : null;
  if (!e) {
    let t = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, !0, ["sign", "verify"]);
    ((e = {
      pub: Lt(await crypto.subtle.exportKey("raw", t.publicKey)),
      jwk: await crypto.subtle.exportKey("jwk", t.privateKey),
    }),
      a.MC_KV && (await a.MC_KV.put("vapid", JSON.stringify(e))));
  }
  let i = await crypto.subtle.importKey("jwk", e.jwk, { name: "ECDSA", namedCurve: "P-256" }, !1, ["sign"]);
  return ((xt = { pub: e.pub, key: i }), xt);
}
async function Rr(a, e) {
  let i = await ns(a),
    t = new URL(e).origin,
    n = (a.PUBLIC_URL || a.__origin || "https://muamalahcircle.org").replace(/\/$/, ""),
    s = Lt(Aa.encode(JSON.stringify({ typ: "JWT", alg: "ES256" }))),
    u = Lt(
      Aa.encode(
        JSON.stringify({
          aud: t,
          exp: Math.floor(Date.now() / 1e3) + 12 * 3600,
          sub: n.startsWith("http") ? n : "mailto:admin@example.com",
        }),
      ),
    ),
    o = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, i.key, Aa.encode(s + "." + u));
  return `vapid t=${s}.${u}.${Lt(o)}, k=${i.pub}`;
}
async function Br(a, e) {
  let i = es(a.keys.p256dh),
    t = es(a.keys.auth),
    n = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, !0, ["deriveBits"]),
    s = new Uint8Array(await crypto.subtle.exportKey("raw", n.publicKey)),
    u = await crypto.subtle.importKey("raw", i, { name: "ECDH", namedCurve: "P-256" }, !1, []),
    o = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: u }, n.privateKey, 256)),
    r = await hi(t, o, Mt(Aa.encode("WebPush: info\0"), i, s), 32),
    m = crypto.getRandomValues(new Uint8Array(16)),
    l = await hi(m, r, Aa.encode("Content-Encoding: aes128gcm\0"), 16),
    w = await hi(m, r, Aa.encode("Content-Encoding: nonce\0"), 12),
    y = await crypto.subtle.importKey("raw", l, "AES-GCM", !1, ["encrypt"]),
    d = new Uint8Array(
      await crypto.subtle.encrypt({ name: "AES-GCM", iv: w }, y, Mt(Aa.encode(e), new Uint8Array([2]))),
    ),
    g = new Uint8Array([0, 0, 16, 0]);
  return Mt(m, g, new Uint8Array([s.length]), s, d);
}
async function Ur(a, e, i) {
  let t = await Br(e, JSON.stringify(i));
  return (
    await fetch(e.endpoint, {
      method: "POST",
      headers: {
        Authorization: await Rr(a, e.endpoint),
        "Content-Encoding": "aes128gcm",
        "Content-Type": "application/octet-stream",
        TTL: "86400",
        Urgency: "high",
      },
      body: t,
    })
  ).status;
}
var ts = [
    ["tugas", "\u{1F9FE} Tugas & lembar kerja"],
    ["rapat", "\u{1F4C5} Rapat & agenda"],
    ["pengajuan", "\u{1F4C4} Pengajuan & proposal"],
    ["proyek", "\u{1F91D} Proyek"],
    ["laporan", "\u{1F4DD} Laporan & check-in"],
    ["akun", "\u{1F510} Request akun"],
    ["info", "\u{1F4E3} Info & pengumuman lain"],
  ],
  Vr = (a) =>
    ({
      tugas: "tugas",
      rapat: "rapat",
      agenda: "rapat",
      live: "rapat",
      pengajuan: "pengajuan",
      proyek: "proyek",
      laporan: "laporan",
      checkin: "laporan",
      akun: "akun",
    })[a] || "info";
async function yi(a, e, i) {
  if (!a.MC_KV || !e?.length) return;
  let t = (a.PUBLIC_URL || a.__origin || "").replace(/\/$/, ""),
    n = {
      title: String(i.title || "Muamalah Circle").slice(0, 120),
      body: String(i.body || "").slice(0, 240),
      url: (t || "") + "/" + (i.link || "#/"),
      tag: i.kind || "info",
    };
  await Promise.allSettled(
    e.map(async (s) => {
      let u = "push:" + Se(s),
        o = await M(a, u, []);
      if (!o.length) return;
      let r = await M(a, "pushpref:" + Se(s), null);
      if (r && (r.all === !1 || (r.off || []).includes(Vr(i.kind)))) return;
      let m = [];
      for (let l of o) {
        let w = await Ur(a, l, n).catch(() => 0);
        w !== 404 && w !== 410 && m.push(l);
      }
      m.length !== o.length && (await U(a, u, m, 400 * 86400));
    }),
  );
}
async function ss(a, e, i, t, n, s, u, o, r) {
  let [m, l, w] = o,
    { json: y, deny: d, bad: g, isK: c, loadAccessList: b } = r,
    f = a.method,
    k = f === "GET" ? {} : await a.json().catch(() => ({}));
  if (m === "push") {
    if (l === "key" && f === "GET") return y({ key: (await ns(e)).pub });
    let h = "push:" + Se(t.email);
    if (l === "sub" && f === "POST") {
      let j = k.sub;
      (!j?.endpoint || !j?.keys?.p256dh || !j?.keys?.auth) && g("Langganan notifikasi tidak valid");
      let v = (await M(e, h, [])).filter((E) => E.endpoint !== j.endpoint);
      return (
        v.push({
          endpoint: j.endpoint,
          keys: { p256dh: j.keys.p256dh, auth: j.keys.auth },
          ua: String(k.ua || "").slice(0, 80),
          at: new Date().toISOString(),
        }),
        await U(e, h, v.slice(-6), 400 * 86400),
        y({ ok: !0, devices: v.length })
      );
    }
    if (l === "sub" && f === "DELETE") {
      let j = (await M(e, h, [])).filter((v) => v.endpoint !== k.endpoint);
      return (await U(e, h, j, 400 * 86400), y({ ok: !0, devices: j.length }));
    }
    if (l === "status" && f === "GET") return y({ devices: (await M(e, h, [])).length });
    if (l === "prefs" && f === "GET") {
      let j = (await M(e, "pushpref:" + Se(t.email), null)) || { all: !0, off: [] };
      return y({ ...j, groups: ts, devices: (await M(e, h, [])).length });
    }
    if (l === "prefs" && f === "PUT") {
      let j = ts.map((E) => E[0]),
        v = {
          all: k.all !== !1,
          off: (Array.isArray(k.off) ? k.off : []).filter((E) => j.includes(E)),
          at: new Date().toISOString(),
        };
      return (await U(e, "pushpref:" + Se(t.email), v, 400 * 86400), y({ ok: !0, ...v }));
    }
    if (l === "test" && f === "POST")
      return (
        await yi(e, [t.email], {
          title: "\u{1F514} Notifikasi HP aktif",
          body: "Mulai sekarang notifikasi website Muamalah Circle juga muncul di perangkat ini.",
          link: "#/",
        }),
        y({ ok: !0 })
      );
  }
  if (m === "akun") {
    let h = await b(n),
      j = await M(e, "acc_ops", []),
      v = c(t) || j.includes(Se(t.email)),
      E = h.filter((P) => P.active && P.level === "Koordinator"),
      _ = async () =>
        (await Promise.all((await M(e, "accreqidx", [])).map((P) => M(e, "accreq:" + P, null)))).filter(
          Boolean,
        ),
      K = async () => {
        let { results: P } = await n.query(Ot, { all: !0 });
        return P.map(J)
          .map((p) => ({ id: p.id, name: p.title, url: p.url }))
          .sort((p, S) => p.name.localeCompare(S.name));
      },
      D = (P) => (P.status === "aktif" && P.sampai && P.sampai < ki() ? "kedaluwarsa" : P.status);
    if (!l && f === "GET") {
      let P = (await _()).map((S) => ({ ...S, status: D(S) })),
        p = P.filter((S) => Se(S.email) === Se(t.email));
      return y({
        accounts: await K(),
        mine: p,
        all: v ? P : [],
        isOp: v,
        isK: c(t),
        operators: v ? j.map((S) => ({ email: S, name: h.find((I) => I.email === S)?.name || S })) : [],
        members: c(t)
          ? h.filter((S) => S.active).map((S) => ({ email: S.email, name: S.name, divisi: S.divisi }))
          : [],
        koordinator: E.map((S) => ({ name: S.name, wa: S.wa || "" })),
        me: { name: t.name, email: t.email, level: t.level, divisi: t.divisi || t.level },
      });
    }
    if (!l && f === "POST") {
      let P = String(k.account || "").trim();
      P || g("Pilih akun yang ingin digunakan");
      let p = String(k.dari || ki()).slice(0, 10),
        S = String(k.sampai || "").slice(0, 10);
      ((!/^\d{4}-\d{2}-\d{2}$/.test(p) || !/^\d{4}-\d{2}-\d{2}$/.test(S)) &&
        g("Isi tanggal mulai dan selesai penggunaan"),
        S < p && g("Tanggal selesai harus setelah tanggal mulai"));
      let I = String(k.tujuan || "").trim();
      (I.length < 5 && g("Tuliskan tujuan penggunaan akun"),
        k.sudahHubungi || g("Centang konfirmasi bahwa Anda sudah/akan menghubungi Koordinator"));
      let C = {
        id: Nr(),
        email: t.email,
        name: t.name,
        level: t.level,
        divisi: t.divisi || t.level,
        account: P.slice(0, 100),
        dari: p,
        sampai: S,
        tujuan: I.slice(0, 1e3),
        status: "menunggu",
        created: new Date().toISOString(),
      };
      (await U(e, "accreq:" + C.id, C, 400 * 86400),
        await U(e, "accreqidx", [...(await M(e, "accreqidx", [])), C.id].slice(-500), 400 * 86400));
      let A = E.find((T) => T.wa)?.wa || "";
      return (
        await Q(e, [t.email], {
          kind: "akun",
          title: "\u{1F510} Request akun terkirim \u2014 silakan hubungi Koordinator",
          body: `Request akun ${C.account} (${C.dari} s/d ${C.sampai}) sudah tercatat. Silakan hubungi Koordinator${A ? " di WhatsApp " + A : ""} untuk izin penggunaan.`,
          link: "#/akun",
        }),
        await Q(
          e,
          E.map((T) => T.email),
          {
            kind: "akun",
            title: `\u{1F510} Request akun: ${C.account}`,
            body: `${t.name} (${C.divisi}) meminta akses ${C.account} ${C.dari} s/d ${C.sampai}. Tujuan: ${C.tujuan.slice(0, 120)}`,
            link: "#/akun",
            exclude: t.email,
          },
        ),
        y({ ok: !0, item: C, koordinator: E.map((T) => ({ name: T.name, wa: T.wa || "" })) })
      );
    }
    if (l && w === "detail" && f === "GET") {
      let P = await M(e, "accreq:" + l, null);
      (!P || Se(P.email) !== Se(t.email)) && d("Detail akun hanya untuk anggota yang mengajukan request ini");
      let p = D(P);
      (p !== "aktif" || (P.dari && P.dari > ki())) &&
        d(
          p === "dicabut"
            ? "Akses akun ini sudah dicabut"
            : p === "kedaluwarsa"
              ? "Masa penggunaan akun sudah berakhir"
              : "Akses akun belum aktif",
        );
      let { results: S } = await n.query(Ot, { all: !0 }),
        I = S.find((G) => Se(J(G).title) === Se(P.account));
      I || g("Data akun tidak ditemukan di database ACCOUNT Notion");
      let C = J(I),
        A = (G) =>
          G == null
            ? ""
            : Array.isArray(G)
              ? G.map((X) => (typeof X == "object" ? X.name || X.url || X.title || "" : X))
                  .filter(Boolean)
                  .join(", ")
              : typeof G == "object"
                ? G.start || G.name || G.url || ""
                : String(G),
        T = /pass|sandi|pin\b|kode|2fa|otp|secret|token|recovery|backup/i,
        L = Object.entries(C.props || {})
          .filter(([G]) => !/^(created|last edited|pemakai|pengguna aktif)/i.test(G))
          .map(([G, X]) => ({ k: G, v: A(X), secret: T.test(G) }))
          .filter((G) => G.v && G.v !== C.title),
        $ = await Re(n, I.id).catch(() => []),
        O = [],
        B = (G) => {
          for (let X of G || []) {
            let H = (X.text || [])
              .map((N) => N.t)
              .join("")
              .trim();
            (H &&
              !["child_page", "child_database", "link_to_page"].includes(X.type) &&
              O.push({ t: H, secret: T.test(H.split(/[:=]/)[0] || "") && /[:=]/.test(H) }),
              X.children && B(X.children));
          }
        };
      return (
        B($),
        (P.views = (P.views || 0) + 1),
        (P.lastView = new Date().toISOString()),
        await U(e, "accreq:" + P.id, P, 400 * 86400),
        new Response(
          JSON.stringify({
            account: C.title,
            fields: L,
            lines: O.slice(0, 60),
            sampai: P.sampai,
            dari: P.dari,
            viewer: { name: t.name, email: t.email },
            at: new Date().toISOString(),
          }),
          {
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-store, private",
              Pragma: "no-cache",
            },
          },
        )
      );
    }
    if (l && w === "dilihat" && f === "POST") {
      let P = await M(e, "accreq:" + l, null);
      return (
        P &&
          Se(P.email) === Se(t.email) &&
          ((P.popupSeen = new Date().toISOString()), await U(e, "accreq:" + P.id, P, 400 * 86400)),
        y({ ok: !0 })
      );
    }
    if (l && l !== "operator" && l !== "akun-baru" && f === "POST") {
      let P = await M(e, "accreq:" + l, null);
      P || g("Request tidak ditemukan");
      let p = w;
      return (
        p === "batal"
          ? ((Se(P.email) !== Se(t.email) || P.status !== "menunggu") &&
              d("Hanya request Anda yang masih menunggu yang bisa dibatalkan"),
            (P.status = "dibatalkan"))
          : p === "setujui" || p === "tolak"
            ? (c(t) || d("Persetujuan request akun hanya oleh Koordinator"),
              (P.status = p === "setujui" ? "aktif" : "ditolak"),
              p === "setujui" && ((P.grantedBy = t.name), (P.grantedAt = new Date().toISOString())),
              (P.decidedBy = t.name),
              (P.decidedAt = new Date().toISOString()),
              (P.note = String(k.note || "").slice(0, 500)),
              k.sampai && /^\d{4}-\d{2}-\d{2}$/.test(k.sampai) && (P.sampai = k.sampai),
              await Q(e, [P.email], {
                kind: "akun",
                title:
                  p === "setujui"
                    ? `\u2705 Request akun ${P.account} disetujui`
                    : `\u274C Request akun ${P.account} ditolak`,
                body:
                  p === "setujui"
                    ? `Disetujui oleh ${t.name} \u2014 akses aktif sampai ${P.sampai}. Buka menu Request Akun untuk melihat info akun.${P.note ? " Catatan: " + P.note : ""}`
                    : `Ditolak oleh ${t.name}.${P.note ? " Alasan: " + P.note : ""}`,
                link: "#/akun",
              }),
              p === "setujui" &&
                j.length &&
                (await Q(e, j, {
                  kind: "akun",
                  title: `\u{1F511} Berikan akses ${P.account} ke ${P.name}`,
                  body: `Request disetujui Koordinator. Masa pakai ${P.dari} s/d ${P.sampai}. Tandai "Akses diberikan" setelah selesai.`,
                  link: "#/akun",
                  exclude: t.email,
                })))
            : p === "aktif" || p === "cabut"
              ? (v || d("Khusus operator akun / Koordinator"),
                p === "aktif" &&
                  P.status !== "disetujui" &&
                  g("Request harus disetujui Koordinator terlebih dahulu"),
                (P.status = p === "aktif" ? "aktif" : "dicabut"),
                (P[p === "aktif" ? "grantedBy" : "revokedBy"] = t.name),
                (P[p === "aktif" ? "grantedAt" : "revokedAt"] = new Date().toISOString()),
                await Q(e, [P.email], {
                  kind: "akun",
                  title:
                    p === "aktif"
                      ? `\u{1F513} Akses ${P.account} sudah diberikan`
                      : `\u{1F512} Akses ${P.account} sudah dicabut`,
                  body:
                    p === "aktif"
                      ? `Akses berlaku sampai ${P.sampai}. Buka menu Request Akun \u2192 \u{1F510} Lihat info akun. Jaga kerahasiaan akun & gunakan sesuai tujuan.`
                      : "Masa penggunaan selesai. Terima kasih.",
                  link: "#/akun",
                }))
              : g("Tindakan tidak dikenal"),
        await U(e, "accreq:" + P.id, P, 400 * 86400),
        y({ ok: !0, item: { ...P, status: D(P) } })
      );
    }
    if (l === "operator" && f === "PUT") {
      c(t) || d("Operator akun ditentukan oleh Koordinator");
      let P = [...new Set((k.emails || []).map(Se).filter((p) => h.some((S) => S.email === p)))];
      return (await U(e, "acc_ops", P), y({ ok: !0, operators: P }));
    }
    if (l === "akun-baru" && f === "POST") {
      v || d("Khusus operator akun / Koordinator");
      let P = String(k.name || "").trim();
      P || g("Nama akun wajib diisi");
      let p = await n.getDataSource(Ot),
        S = Object.entries(p.properties).find(([, C]) => C.type === "title")?.[0] || "Name",
        I = await n.createPage(Ot, { [S]: { title: [{ text: { content: P.slice(0, 120) } }] } });
      return (n.clearCache?.(""), y({ ok: !0, account: { id: I.id, name: P, url: I.url } }));
    }
  }
  if (m === "fin") {
    let h = r.isFinance(t),
      j = r.finEditor(t);
    if ((h || d("Khusus divisi Finance & Business Development"), l === "rekening" && f === "GET"))
      return y({ items: await bi(e), canEdit: j });
    if (l === "rekening" && f === "PUT") {
      j || d("Perubahan rekening khusus PIC Finance / Koordinator");
      let v = (k.items || [])
        .map((E) => ({
          code: String(E.code || "")
            .trim()
            .slice(0, 60),
          jenis: String(E.jenis || "").slice(0, 40),
          nama: String(E.nama || "").slice(0, 80),
          no: String(E.no || "").slice(0, 40),
          an: String(E.an || "").slice(0, 80),
        }))
        .filter((E) => /^1-1[0-9]{3} \S/.test(E.code) && !is.some((_) => _.code === E.code));
      return (await U(e, "fin_rek", v), y({ ok: !0, items: await bi(e) }));
    }
    if (l === "koran" && f === "GET") {
      if (!(await s.connected().catch(() => !1))) return y({ connected: !1, files: [] });
      let v = (/folders\/([\w-]+)/.exec(r.financeDrive || "") || [])[1],
        E = /rekening|koran|mutasi|statement|e-?stat/i,
        _ = [],
        K = null;
      if (v) {
        let D = [{ id: v, path: "Finance & Business Development", draft: !1 }],
          P = 0;
        for (; D.length && P < 40;) {
          let p = D.shift();
          P++;
          let S = await s.listFolder(p.id).catch((I) => ((K = I.message), { files: [] }));
          for (let I of S.files || []) {
            if (I.mimeType === "application/vnd.google-apps.folder") {
              p.path.split(" / ").length < 5 &&
                D.push({ id: I.id, path: p.path + " / " + I.name, draft: p.draft || /draft/i.test(I.name) });
              continue;
            }
            (E.test(I.name) || (p.draft && E.test(p.path))) &&
              _.push({
                id: I.id,
                name: I.name,
                modifiedTime: I.modifiedTime,
                folder: p.path,
                shortcut: I.mimeType === "application/vnd.google-apps.shortcut",
                url: I.webViewLink || `https://drive.google.com/file/d/${I.id}/view`,
              });
          }
        }
      }
      if (!_.length) {
        let D = await s
          .driveSearch(
            "(name contains 'rekening koran' or name contains 'Rekening Koran' or name contains 'mutasi' or name contains 'e-statement') and trashed=false",
          )
          .catch((P) => ((K = K || P.message), { files: [] }));
        for (let P of D.files || [])
          _.push({ ...P, folder: "", url: `https://drive.google.com/file/d/${P.id}/view` });
      }
      return (
        _.sort((D, P) => String(P.modifiedTime).localeCompare(String(D.modifiedTime))),
        y({ connected: !0, files: _, error: K, folder: r.financeDrive || "" })
      );
    }
  }
  return null;
}
var Gr = {};
function Na(a, e) {
  return typeof e != "string" || !e.startsWith("H4sI")
    ? Promise.resolve(e)
    : (Gr[a] ||= new Response(
        new Blob([Uint8Array.from(atob(e), (i) => i.charCodeAt(0))])
          .stream()
          .pipeThrough(new DecompressionStream("gzip")),
      ).text());
}
var re = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Ra = () => new Date().toISOString(),
  nt = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function Rt(a, e, i) {
  for (let t of a) {
    let n = (t.attendees || []).map(re);
    !t.link ||
      !n.length ||
      i(e) ||
      t.canManage ||
      n.includes(re(e.email)) ||
      (e.notionEmail && n.includes(re(e.notionEmail))) ||
      ((t.link = null),
      /^https?:/.test(t.location || "") && (t.location = ""),
      (t.description = String(t.description || "")
        .replace(/https?:\/\/\S+/g, "[link khusus peserta]")
        .replace(/Passcode[^\n]*/gi, "")),
      t.meta && (t.meta.password = ""),
      (t.restricted = !0));
  }
  return a;
}
var Jr = /disetujui|siap dicairkan|dana dicairkan|lpj|bukti diterima|selesai/i;
var zr = [
  [
    "Inisiasi",
    [
      "Susun project charter: tujuan, sasaran terukur & ruang lingkup",
      "Tetapkan Project Lead & anggota tim",
      "Kick-off meeting tim",
    ],
  ],
  [
    "Perencanaan",
    [
      "Susun daftar tugas per fase & pembagian peran (RACI)",
      "Susun timeline & milestone",
      "Susun anggaran & kebutuhan sumber daya",
      "Identifikasi risiko & rencana mitigasi",
    ],
  ],
  ["Pelaksanaan", ["Publikasi & pendaftaran", "Pelaksanaan kegiatan", "Dokumentasi kegiatan"]],
  ["Monitoring", ["Weekly sync & laporan progres mingguan", "Review kualitas hasil kerja"]],
  [
    "Penutupan",
    [
      "Serah terima deliverables",
      "Laporan akhir / berita acara & LPJ",
      "Evaluasi / retrospektif & apresiasi tim",
    ],
  ],
];
async function Fr(a) {
  let e = await M(a, "projidx", []);
  return (await Promise.all(e.map((i) => M(a, "proj:" + i, null)))).filter(Boolean);
}
var rs = (a, e, i) => i(e) || a.members.some((t) => re(t.email) === re(e.email)),
  Nt = (a, e, i) =>
    i(e) ||
    re(a.owner) === re(e.email) ||
    a.members.some(
      (t) => re(t.email) === re(e.email) && /ketua|koordinator|pj|sekretaris/i.test(t.role || ""),
    );
async function os(a, e, i, t, n, s, u, o, r) {
  let [m, l, w, y] = o,
    d = a.method,
    g = { env: e, google: s, origin: u };
  if (m === "tasks" && l && w === "share-email" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = (Array.isArray(k.to) ? k.to : []).filter((j) => /@/.test(j)).slice(0, 30);
    return (
      h.length || r.bad("Belum ada email penerima"),
      await ve(g, h, {
        kind: "tugas",
        title: `\u{1F9FE} ${k.title || "Tugas"}`,
        body: `${t.name} membagikan tugas ini kepada Anda.${k.note ? " " + String(k.note).slice(0, 300) : ""}`,
        rows: [
          ["Tugas", k.title || "-"],
          ["Divisi", k.division || "-"],
          ["Deadline", k.deadline || "-"],
          ["Prioritas", k.priority || "-"],
          ["Dari", t.name],
        ],
        link: "#/kerja?open=" + String(l).replace(/-/g, ""),
        cta: "Buka tugas",
        exclude: t.email,
      }),
      r.json({ ok: !0, sent: h.length })
    );
  }
  if (m === "hira" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = String(k.q || "").slice(0, 800);
    h.trim() || r.bad("Tulis pertanyaan Anda");
    let j = (await Na("k", Hn)).split(/\n(?=## )/),
      v = re(h)
        .split(/[^a-z0-9]+/)
        .filter((I) => I.length > 2),
      E = (I) => v.reduce((C, A) => C + (re(I).split(A).length - 1), 0),
      _ = j
        .map((I) => [E(I), I])
        .filter(([I]) => I > 0)
        .sort((I, C) => C[0] - I[0])
        .slice(0, 4)
        .map(([, I]) => I.slice(0, 2500)),
      K = `${t.name} (${t.level}${t.divisi ? ", " + t.divisi : ""})`;
    if (e.AI && typeof e.AI.run == "function")
      try {
        let I = (Array.isArray(k.history) ? k.history : [])
            .slice(-6)
            .map((L) => ({
              role: L.role === "user" ? "user" : "assistant",
              content: String(L.content || "").slice(0, 600),
            })),
          C = `Kamu adalah HIRA, asisten ramah Website MIS Muamalah Circle (komunitas belajar muamalah). Jawab dalam bahasa Indonesia yang sopan, singkat, dan berupa langkah praktis (menu \u2192 tombol). Pengguna: ${K}. Gunakan HANYA informasi panduan berikut; bila tidak tahu, sarankan menu Panduan atau bertanya ke Koordinator. Jangan mengarang fitur.

PANDUAN:
${(_.length ? _ : j.slice(0, 3))
  .join(
    `

`,
  )
  .slice(0, 9e3)}`,
          A = await e.AI.run("@cf/meta/llama-3.1-8b-instruct", {
            messages: [{ role: "system", content: C }, ...I, { role: "user", content: h }],
            max_tokens: 600,
          }),
          T = A?.response || A?.result?.response;
        if (T) return r.json({ answer: T, mode: "ai" });
      } catch {}
    if (!_.length)
      return r.json({
        answer:
          "Maaf, HIRA belum menemukan jawabannya di panduan. Coba kata kunci lain (mis. *check-in*, *rapat*, *pengajuan*, *tugas*), buka menu **Panduan**, atau tanyakan ke Koordinator.",
        mode: "panduan",
      });
    let D = new Set([
        "cara",
        "bagaimana",
        "apa",
        "yang",
        "untuk",
        "dan",
        "saya",
        "bisa",
        "dengan",
        "di",
        "ke",
        "dari",
        "ini",
        "itu",
        "gimana",
        "mau",
      ]),
      P = v.filter((I) => !D.has(I)),
      p = [];
    for (let I of j) {
      let C = (I.match(/^## (.+)/m) || [])[1] || "";
      for (let A of I.split(`
`)) {
        if (A.startsWith("## ") || A.length < 25) continue;
        let T =
          P.reduce((L, $) => L + (re(A).includes($) ? 2 : 0), 0) +
          P.reduce((L, $) => L + (re(C).includes($) ? 1 : 0), 0);
        T > 0 && p.push([T, A.replace(/^- /, ""), C]);
      }
    }
    p.sort((I, C) => C[0] - I[0]);
    let S = p.slice(0, 4).map(([, I]) => "\u2022 " + I.replace(/^\d+\. /, "").slice(0, 380));
    return S.length
      ? r.json({
          answer:
            `Ini yang HIRA temukan di panduan website:

` +
            S.join(`

`) +
            `

Butuh langkah lebih rinci? Buka menu **Panduan** atau tanya lagi dengan kata kunci lain \u{1F642}`,
          mode: "panduan",
        })
      : r.json({
          answer:
            "Maaf, HIRA belum menemukan jawabannya di panduan. Coba kata kunci lain, buka menu **Panduan**, atau tanyakan ke Koordinator.",
          mode: "panduan",
        });
  }
  if (m !== "projects") return null;
  if (!l && d === "GET") {
    let k = await Fr(e);
    return r.json({
      items: k
        .filter((h) => rs(h, t, r.isK))
        .map((h) => ({
          ...h,
          chat: void 0,
          tasks: void 0,
          progress: h.tasks?.length
            ? Math.round((h.tasks.filter((j) => j.status === "Selesai").length / h.tasks.length) * 100)
            : 0,
          taskCount: h.tasks?.length || 0,
        })),
      canCreate: !0,
      isK: r.isK(t),
    });
  }
  if (!l && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = String(k.name || "")
        .trim()
        .slice(0, 120);
    (h || r.bad("Nama proyek wajib diisi"),
      r.isK(t) ||
        (k.proposalId ||
          r.bad(
            "Proyek gabungan memerlukan proposal yang sudah disetujui (ACC). Tanpa proposal, hanya Koordinator yang bisa membuat proyek.",
          ),
        Jr.test(k.proposalStatus || "") || r.bad("Proposal yang dipilih belum disetujui")));
    let j = await r.loadAccessList(n),
      v = [{ email: t.email, name: t.name, role: "Ketua / PJ", divisi: t.divisi || t.level }];
    for (let K of Array.isArray(k.members) ? k.members : []) {
      let D = j.find((P) => re(P.email) === re(K.email) && P.active);
      D && !v.some((P) => re(P.email) === re(D.email))
        ? v.push({
            email: D.email,
            name: D.name,
            role: String(K.role || "Anggota").slice(0, 40),
            divisi: D.divisi || D.level,
          })
        : !D &&
          K.manual &&
          String(K.name || "").trim() &&
          !v.some((P) => P.email && re(P.email) === re(K.email)) &&
          v.push({
            email: re(K.email || "") || "manual-" + nt() + "@luar",
            name: String(K.name).trim().slice(0, 80),
            role: String(K.role || "Anggota").slice(0, 40),
            divisi: String(K.divisi || "Luar / manual").slice(0, 60),
            manual: !0,
          });
    }
    let E = k.templateKind === "kegiatan" ? (await Si(e)).kegiatan : zr,
      _ = {
        id: nt(),
        name: h,
        goal: String(k.goal || "").slice(0, 1500),
        start: k.start || "",
        end: k.end || "",
        proposalId: k.proposalId || "",
        proposalTitle: String(k.proposalTitle || "").slice(0, 160),
        proposalCode: k.proposalCode || "",
        owner: t.email,
        ownerName: t.name,
        created: Ra(),
        status: "Berjalan",
        jenis: k.jenis === "relawan" ? "relawan" : "internal",
        vol: k.jenis === "relawan",
        links: [],
        members: v,
        tasks:
          k.template === !1
            ? []
            : E.flatMap(([K, D]) =>
                D.map((P) => ({
                  id: nt(),
                  title: P,
                  phase: K,
                  status: "Belum mulai",
                  assignee: "",
                  deadline: "",
                  priority: "",
                  created: Ra(),
                })),
              ),
        chat: [
          {
            at: Ra(),
            name: "Sistem",
            email: "",
            text: `Proyek "${h}" dibuat oleh ${t.name}. Selamat bekerja sama! \u{1F91D}`,
          },
        ],
      };
    return (
      await U(e, "proj:" + _.id, _),
      await U(e, "projidx", [...(await M(e, "projidx", [])), _.id]),
      await Q(
        e,
        v.map((K) => K.email).filter((K) => K !== t.email),
        {
          kind: "info",
          title: `\u{1F91D} Anda tergabung di proyek "${h}"`,
          body: `Ditambahkan oleh ${t.name}. Buka dashboard proyek untuk tugas & diskusi.`,
          link: "#/proyek/" + _.id,
        },
      ),
      r.json({ ok: !0, id: _.id })
    );
  }
  let c = await M(e, "proj:" + l, null);
  if (!c) throw new r.HttpError(404, "Proyek tidak ditemukan");
  rs(c, t, r.isK) ||
    r.deny(
      "Dashboard proyek ini hanya untuk panitia (anggota tim). Hubungi ketua proyek atau Koordinator bila perlu bergabung.",
    );
  let b = () => U(e, "proj:" + c.id, c),
    f = () => c.members.map((k) => k.email).filter((k) => re(k) !== re(t.email));
  if (!w && d === "GET") return r.json({ ...c, canEdit: Nt(c, t, r.isK), me: t.email });
  if (!w && d === "PATCH") {
    Nt(c, t, r.isK) || r.deny("Hanya ketua proyek / Koordinator");
    let k = await a.json().catch(() => ({}));
    for (let h of ["name", "goal", "start", "end", "status"])
      k[h] !== void 0 && (c[h] = String(k[h]).slice(0, h === "goal" ? 1500 : 120));
    return (
      Array.isArray(k.links) &&
        (c.links = k.links
          .filter((h) => /^https?:\/\//.test(h.url || ""))
          .slice(0, 30)
          .map((h) => ({ title: String(h.title || h.url).slice(0, 100), url: h.url }))),
      await b(),
      r.json({ ok: !0 })
    );
  }
  if (w === "members" && d === "POST") {
    Nt(c, t, r.isK) || r.deny("Hanya ketua proyek / Koordinator");
    let k = await a.json().catch(() => ({})),
      h = await r.loadAccessList(n),
      j = [];
    for (let v of Array.isArray(k.members) ? k.members : []) {
      let E = h.find((_) => re(_.email) === re(v.email) && _.active);
      E && !c.members.some((_) => re(_.email) === re(E.email))
        ? (c.members.push({
            email: E.email,
            name: E.name,
            role: String(v.role || "Anggota").slice(0, 40),
            divisi: E.divisi || E.level,
          }),
          j.push(E.email))
        : !E &&
          v.manual &&
          String(v.name || "").trim() &&
          c.members.push({
            email: re(v.email || "") || "manual-" + nt() + "@luar",
            name: String(v.name).trim().slice(0, 80),
            role: String(v.role || "Anggota").slice(0, 40),
            divisi: String(v.divisi || "Luar / manual").slice(0, 60),
            manual: !0,
          });
    }
    if (
      (Array.isArray(k.remove) &&
        (c.members = c.members.filter((v) => !k.remove.includes(v.email) || re(v.email) === re(c.owner))),
      Array.isArray(k.roles))
    )
      for (let v of k.roles) {
        let E = c.members.find((_) => _.email === v.email);
        E && (E.role = String(v.role || "Anggota").slice(0, 40));
      }
    return (
      await b(),
      j.length &&
        (await Q(e, j, {
          kind: "info",
          title: `\u{1F91D} Anda tergabung di proyek "${c.name}"`,
          body: `Ditambahkan oleh ${t.name}.`,
          link: "#/proyek/" + c.id,
        })),
      r.json({ ok: !0, members: c.members })
    );
  }
  if (w === "tasks" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = {
        id: nt(),
        title: String(k.title || "").slice(0, 160),
        phase: String(k.phase || "Pelaksanaan").slice(0, 40),
        status: "Belum mulai",
        assignee: k.assignee || "",
        deadline: k.deadline || "",
        priority: k.priority || "",
        note: String(k.note || "").slice(0, 1e3),
        created: Ra(),
        by: t.name,
      };
    return (
      h.title || r.bad("Judul tugas wajib diisi"),
      c.tasks.push(h),
      await b(),
      h.assignee &&
        re(h.assignee) !== re(t.email) &&
        (await Q(e, [h.assignee], {
          kind: "tugas",
          title: `\u{1F9FE} Tugas proyek "${c.name}": ${h.title}`,
          body: h.deadline ? "Deadline " + h.deadline : "",
          link: "#/proyek/" + c.id,
        })),
      r.json({ ok: !0, task: h })
    );
  }
  if (w === "tasks" && y && d === "PATCH") {
    let k = c.tasks.find((j) => j.id === y);
    k || r.bad("Tugas tidak ditemukan");
    let h = await a.json().catch(() => ({}));
    for (let j of ["title", "phase", "status", "assignee", "deadline", "priority", "note"])
      h[j] !== void 0 && (k[j] = String(h[j]).slice(0, j === "note" ? 1e3 : 160));
    return (
      k.status === "Selesai" && !k.completedAt && (k.completedAt = Ra()),
      await b(),
      r.json({ ok: !0, task: k })
    );
  }
  if (w === "tasks" && y && d === "DELETE")
    return (
      Nt(c, t, r.isK) || r.deny("Hanya ketua proyek / Koordinator"),
      (c.tasks = c.tasks.filter((k) => k.id !== y)),
      await b(),
      r.json({ ok: !0 })
    );
  if (w === "chat" && d === "POST") {
    let k = await a.json().catch(() => ({})),
      h = String(k.text || "")
        .trim()
        .slice(0, 2e3);
    return (
      h || r.bad("Tulis pesan terlebih dahulu"),
      c.chat.push({ at: Ra(), name: t.name, email: t.email, text: h }),
      (c.chat = c.chat.slice(-300)),
      await b(),
      await Q(e, f(), {
        kind: "info",
        title: `\u{1F4AC} ${t.name} di "${c.name}"`,
        body: h.slice(0, 160),
        link: "#/proyek/" + c.id + "?tab=forum",
      }),
      r.json({ ok: !0, chat: c.chat })
    );
  }
  return null;
}
var ye = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Te = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10),
  ua = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16).replace("T", " "),
  ps = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ],
  ha = (a) => `${ps[Number(a.slice(5, 7)) - 1]} ${a.slice(0, 4)}`;
async function M(a, e, i) {
  if (!a.MC_KV) return i;
  try {
    let t = await a.MC_KV.get(e);
    return t ? JSON.parse(t) : i;
  } catch {
    return i;
  }
}
async function U(a, e, i, t) {
  if (a.MC_KV)
    try {
      await a.MC_KV.put(e, JSON.stringify(i), t ? { expirationTtl: t } : void 0);
    } catch (n) {
      console.log("KV put gagal:", e, String((n && n.message) || n).slice(0, 120));
    }
}
async function Q(a, e, i) {
  if (!a.MC_KV) return;
  let t = [...new Set((Array.isArray(e) ? e : [e]).map(ye).filter(we))];
  for (let n of t) {
    if (i.exclude && ye(i.exclude) === n) continue;
    let s = "notif:" + n,
      u = await M(a, s, []);
    (u.unshift({
      id: crypto.randomUUID().slice(0, 8),
      t: new Date().toISOString(),
      kind: i.kind || "info",
      title: String(i.title || "").slice(0, 200),
      body: String(i.body || "").slice(0, 400),
      link: i.link || "",
      read: !1,
    }),
      await U(a, s, u.slice(0, 60), 60 * 86400));
  }
  (await yi(
    a,
    t.filter((n) => !(i.exclude && ye(i.exclude) === n)),
    i,
  ).catch(() => {}),
    await Xn(
      a,
      t.filter((n) => !(i.exclude && ye(i.exclude) === n)),
      i,
    ).catch(() => {}));
}
async function ve(a, e, i) {
  let { env: t, google: n, origin: s } = a;
  if ((await Q(t, e, { ...i, __mailed: !0 }).catch(() => {}), !(await n.connected().catch(() => !1)))) return;
  let o = [...new Set((Array.isArray(e) ? e : [e]).map(ye).filter(we))]
    .filter((r) => !i.exclude || ye(i.exclude) !== r)
    .map((r) =>
      ea(s, {
        to: r,
        greet: i.names?.[r] || "Bapak/Ibu",
        subject: i.title,
        heading: i.heading || i.title,
        intro: i.body,
        rows: i.rows,
        cta: [i.cta || "Buka website", s + "/" + (i.link || "")],
        why: "Anda menerima email ini dari Website MIS Muamalah Circle.",
      }),
    );
  await Ze(n, t, o).catch(() => {});
}
function Pi(a, e) {
  return a.filter((i) => i.active && i.level === "PIC" && pa(i.divisi) === e).map((i) => i.email);
}
var da = (a) => a.filter((e) => e.active && e.level === "Koordinator").map((e) => e.email);
function pa(a) {
  let e = ye(a);
  return ee.find((i) => ye(i.name) === e || i.aliases.some((t) => ye(t) === e))?.key || null;
}
var Ye = (a) => ee.find((e) => e.key === a)?.name || a;
async function Bt(a, e) {
  let i = await M(a, "div_calendars", {}),
    t = [];
  try {
    t = await e.calendarList();
  } catch {}
  let n = {};
  for (let s of ee)
    if (i[s.key]) n[s.key] = i[s.key];
    else {
      let u = [s.name, ...s.aliases].map(ye),
        o =
          t.find((r) => u.some((m) => ye(r.summary) === m || ye(r.summary).includes(m))) ||
          t.find(
            (r) =>
              ye(r.summary).includes(ye(s.name.split(" ")[0])) &&
              !/admin/.test(ye(r.summary)) == !/admin/.test(s.key),
          );
      o && (n[s.key] = o.id);
    }
  return (
    (n.koordinator =
      i.koordinator ||
      (e.calendarId() === "primary" ? t.find((s) => s.primary)?.id : null) ||
      e.calendarId()),
    { map: n, list: t, saved: i }
  );
}
function Ti(a, e, i) {
  return {
    id: a.id,
    calendarId: e,
    title: a.summary || "(tanpa judul)",
    start: a.start?.dateTime || a.start?.date,
    end: a.end?.dateTime || a.end?.date,
    allDay: !!a.start?.date,
    link:
      a.hangoutLink ||
      (String(a.location || "").startsWith("http") ? a.location : null) ||
      (String(a.description || "").match(
        /https:\/\/[^\s]*(zoom\.us|meet\.google\.com|call\.whatsapp\.com)\/[^\s]+/,
      ) || [])[0] ||
      null,
    location: a.location || "",
    description: a.description || "",
    htmlLink: a.htmlLink,
    attendees: (a.attendees || []).map((t) => t.email).filter(Boolean),
    fromWebsite: !!i || /Website MIS Muamalah Circle/.test(a.description || ""),
  };
}
async function ms(a, e, i, t, n, s, u, o, r) {
  let [m, l, w, y] = o,
    {
      json: d,
      deny: g,
      bad: c,
      isK: b,
      loadAccessList: f,
      canManageDivision: k,
      parseBody: h,
      myNotionId: j,
      HttpError: v,
    } = r,
    E = { env: e, google: s, origin: u },
    _ = a.method,
    K = r.roleLetter(t);
  if (m === "notif") {
    let D = "notif:" + t.email;
    if (_ === "GET") {
      let P = await M(e, D, []);
      return d({ items: P, unread: P.filter((p) => !p.read).length });
    }
    if (l === "read" && _ === "POST") {
      let P = await a.json().catch(() => ({})),
        p = await M(e, D, []),
        S = 0;
      for (let I of p) !I.read && (P.all || (P.ids || []).includes(I.id)) && ((I.read = !0), S++);
      return (S && (await U(e, D, p, 60 * 86400)), d({ ok: !0, unread: p.filter((I) => !I.read).length }));
    }
  }
  if (m === "checkin") {
    K === "B" && g("Check-in untuk pengurus dan volunteer");
    let D = i.searchParams.get("date") || Te(),
      P = "ci:" + D,
      p = await n.getDataSource(qe),
      S = (T) => {
        let L = (p.properties.Divisi?.select?.options || []).map((O) => O.name);
        return (
          (Fe[T]?.checkin || []).find((O) => L.includes(O)) ||
          (T === null && L.includes("KOORDINASI PIC") ? "KOORDINASI PIC" : null)
        );
      },
      I = async () => {
        let T = await f(n);
        if (t.level === "Koordinator") return [];
        if (t.level === "PIC") return da(T);
        let L = t.divKey ? Pi(T, t.divKey) : [];
        return L.length ? L : da(T);
      },
      C = async (T) => {
        let L = await f(n);
        if (T.level === "PIC" || T.level === "Koordinator" || !T.divKey)
          return (
            "Koordinator" +
            (da(L).length
              ? ` (${L.filter((O) => O.active && O.level === "Koordinator")
                  .map((O) => O.name)
                  .join(", ")})`
              : "")
          );
        let $ = L.filter((O) => O.active && O.level === "PIC" && pa(O.divisi) === T.divKey).map(
          (O) => O.name,
        );
        return $.length ? `PIC ${Ye(T.divKey)} (${$.join(", ")})` : "Koordinator";
      },
      A = (T) =>
        !T || T.email === t.email
          ? !1
          : b(t)
            ? !0
            : t.level === "PIC" && ["Staff", "Volunteer"].includes(T.level) && T.divKey === t.divKey;
    if (l === "today" && _ === "GET") {
      let L = (await M(e, "ci:" + Te(), [])).find((O) => O.email === t.email) || null,
        $ = null;
      return (
        L && ($ = J((await n.getPage(L.id).catch(() => null)) || { properties: {} })),
        d({
          date: Te(),
          mine: L,
          row: L ? $ : null,
          approver: await C({ level: t.level, divKey: t.divKey }),
          deadlines: { in: si, out: ri },
          divisi: t.divisi || "",
        })
      );
    }
    if (l === "today" && _ === "PATCH") {
      let T = await a.json().catch(() => ({})),
        L = await M(e, "ci:" + Te(), []),
        $ = L.find((B) => B.email === t.email);
      ($ || c("Anda belum check-in hari ini"),
        $.approvedBy && c("Laporan sudah disetujui, tidak bisa diubah lagi"));
      let O = {};
      T.tugas !== void 0 &&
        ((O["Nama Tugas"] = `${t.name} \u2014 ${String(T.tugas).trim()}`),
        ($.tugas = String(T.tugas).trim()));
      for (let B of ["rencana", "realisasi", "blocker"])
        T[B] !== void 0 && (O[B[0].toUpperCase() + B.slice(1)] = T[B]);
      if (Array.isArray(T.rencanaList)) {
        let B = T.rencanaList.map((G) => String(G || "").trim()).filter(Boolean);
        (($.ci = { rencana: B, target: T.target || "", pertanyaan: T.pertanyaan || "" }),
          ($.tugas = B[0] || $.tugas),
          (O["Nama Tugas"] = `${t.name} \u2014 ${$.tugas}`),
          (O.Rencana = cs($.ci)));
      }
      if (Array.isArray(T.checks) && T.checks.length && $.tout) {
        let B = T.checks.map((N) => ({ t: String(N.t || "").trim(), done: !!N.done })).filter((N) => N.t),
          G = (Array.isArray(T.extraDone) ? T.extraDone : [])
            .map((N) => String(N || "").trim())
            .filter(Boolean),
          X = B.length ? Math.round((B.filter((N) => N.done).length / B.length) * 100) : 0,
          H = B.filter((N) => !N.done).map((N) => "\u2022 " + N.t).join(`
`);
        (($.co = {
          selesai: [...B.filter((N) => N.done).map((N) => N.t), ...G],
          belum: [H, T.belum || ""].filter(Boolean).join(`
`),
          kendala: T.kendala || "",
          konsultasi: T.konsultasi || "",
          status: T.statusKerja || "",
          checks: B,
          extra: G,
          percent: X,
          evaluasi: String(T.evaluasi || "").slice(0, 1500),
          catatan: T.belum || "",
        }),
          ($.co.saran = ls($)),
          (O.Realisasi =
            ji($.co) +
            `

\u{1F4C8} Progres rencana: ${X}%` +
            ($.co.evaluasi
              ? `

\u{1F4DD} Evaluasi:
${$.co.evaluasi}`
              : "")),
          (O.Blocker = vi($.co)));
      } else
        Array.isArray(T.selesaiList) &&
          $.tout &&
          (($.co = {
            selesai: T.selesaiList.map((B) => String(B || "").trim()).filter(Boolean),
            belum: T.belum || "",
            kendala: T.kendala || "",
            konsultasi: T.konsultasi || "",
            status: T.statusKerja || "",
          }),
          (O.Realisasi = ji($.co)),
          (O.Blocker = vi($.co)));
      return (
        await n.updatePage($.id, Z(p.properties, O)),
        await U(e, "ci:" + Te(), L, 120 * 86400),
        d({ ok: !0 })
      );
    }
    if (l === "pending" && _ === "GET") {
      if (!["K", "P"].includes(K)) return d({ items: [], count: 0 });
      let T = [];
      for (let L = 0; L < 14; L++) {
        let $ = new Date(Date.now() + 252e5 - L * 864e5).toISOString().slice(0, 10),
          O = await M(e, "ci:" + $, []);
        for (let B of O) B.tout && !B.approvedBy && A(B) && T.push({ ...B, date: $ });
      }
      return d({ items: T, count: T.length });
    }
    if (!l && _ === "POST") {
      let T = await a.json().catch(() => ({})),
        L = await M(e, "ci:" + Te(), []);
      L.find((H) => H.email === t.email) && c("Anda sudah check-in hari ini. Lanjutkan dengan Check-out.");
      let $ = (Array.isArray(T.rencanaList) ? T.rencanaList : [])
        .map((H) => String(H || "").trim())
        .filter(Boolean);
      ($.length &&
        ((T.tugas = $[0]), (T.rencana = cs({ rencana: $, target: T.target, pertanyaan: T.pertanyaan }))),
        String(T.tugas || "").trim() || c("Isi minimal satu rencana pengerjaan"),
        String(T.rencana || "").trim() || c("Isi rencana hari ini"));
      let O = {
          "Nama Tugas": `${t.name} \u2014 ${String(T.tugas).trim()}`,
          Date: Te(),
          Rencana: T.rencana,
          Status: "Draft",
        },
        B = S(t.divKey);
      B && (O.Divisi = B);
      let G = await n.createPage(qe, Z(p.properties, O)),
        X = ua().slice(11);
      return (
        L.push({
          id: G.id,
          email: t.email,
          name: t.name,
          divKey: t.divKey,
          level: t.level,
          tin: X,
          tout: null,
          tugas: T.tugas,
          lateIn: X > si,
          ci: { rencana: $, target: T.target || "", pertanyaan: T.pertanyaan || "" },
        }),
        await U(
          e,
          "cirec:" + x(G.id),
          { email: t.email, name: t.name, divKey: t.divKey, level: t.level, date: Te() },
          120 * 86400,
        ),
        await U(e, "ci:" + Te(), L, 120 * 86400),
        await Q(e, await I(), {
          kind: "checkin",
          title: `\u2705 ${t.name} check-in`,
          body: `${T.tugas}
Rencana: ${T.rencana}`.slice(0, 300),
          link: "#/laporan?tab=checkin",
        }),
        d({ ok: !0, id: G.id })
      );
    }
    if (l === "out" && _ === "POST") {
      let T = await a.json().catch(() => ({})),
        L = await M(e, "ci:" + Te(), []),
        $ = L.find((G) => G.email === t.email);
      $ || c("Anda belum check-in hari ini");
      let O = (Array.isArray(T.selesaiList) ? T.selesaiList : [])
          .map((G) => String(G || "").trim())
          .filter(Boolean),
        B = (Array.isArray(T.checks) ? T.checks : [])
          .map((G) => ({ t: String(G.t || "").trim(), done: !!G.done }))
          .filter((G) => G.t);
      if (B.length) {
        let G = (Array.isArray(T.extraDone) ? T.extraDone : [])
          .map((H) => String(H || "").trim())
          .filter(Boolean);
        O = [...B.filter((H) => H.done).map((H) => H.t), ...G];
        let X = B.filter((H) => !H.done).map((H) => H.t);
        ((T.catatan = T.belum || ""),
          (T.belum = [
            X.map((H) => "\u2022 " + H).join(`
`),
            T.belum || "",
          ].filter(Boolean).join(`
`)),
          (T.percent = Math.round((B.filter((H) => H.done).length / B.length) * 100)));
      }
      if (O.length || T.statusKerja || B.length) {
        let G = T.percent ?? (O.length ? 100 : 0);
        (($.co = {
          selesai: O,
          belum: T.belum || "",
          kendala: T.kendala || "",
          konsultasi: T.konsultasi || "",
          status: T.statusKerja || "",
          checks: B,
          percent: G,
          evaluasi: String(T.evaluasi || "").slice(0, 1500),
          extra: (Array.isArray(T.extraDone) ? T.extraDone : [])
            .map((X) => String(X || "").trim())
            .filter(Boolean),
          catatan: T.catatan || "",
        }),
          ($.co.saran = ls({ ...$, co: $.co, tout: ua().slice(11) })),
          (T.realisasi =
            ji({ selesai: O, belum: T.belum, status: T.statusKerja }) +
            `

\u{1F4C8} Progres rencana: ${G}%` +
            ($.co.evaluasi
              ? `

\u{1F4DD} Evaluasi:
${$.co.evaluasi}`
              : "")),
          (T.blocker = vi({ kendala: T.kendala, konsultasi: T.konsultasi })));
      }
      return (
        (!String(T.realisasi || "").trim() ||
          ($.co && !O.length && !T.belum && !($.co.checks || []).length)) &&
          c("Isi pekerjaan yang sudah diselesaikan (atau yang belum selesai)"),
        await n.updatePage(
          $.id,
          Z(p.properties, { Realisasi: T.realisasi, Blocker: T.blocker || "", Status: "Submit" }),
        ),
        ($.tout = ua().slice(11)),
        ($.lateOut = $.tout > ri),
        await U(e, "ci:" + Te(), L, 120 * 86400),
        await Q(e, await I(), {
          kind: "checkin",
          title: `\u{1F3C1} ${t.name} check-out`,
          body: `Realisasi: ${T.realisasi}${
            T.blocker
              ? `
Kendala: ` + T.blocker
              : ""
          }`.slice(0, 300),
          link: "#/laporan?tab=checkin",
        }),
        d({ ok: !0 })
      );
    }
    if (l === "report" && _ === "GET") {
      ["K", "P"].includes(K) || g("Laporan check-in untuk PIC dan Koordinator");
      let T = (await f(n)).filter((z) => z.active && z.email && !["Pembina"].includes(z.level)),
        L = b(t) ? T : T.filter((z) => pa(z.divisi) === t.divKey || z.email === t.email),
        $ = await M(e, P, []),
        { results: O } = await n.query(qe, {
          filter: { property: p.properties.Date.id, date: { equals: D } },
          all: !0,
        }),
        B = new Map(O.map(J).map((z) => [x(z.id), z])),
        G = L.map((z) => {
          let F = $.find((Qe) => Qe.email === z.email),
            Ie = F ? B.get(x(F.id)) : null;
          return (
            F && B.delete(x(F.id)),
            {
              recId: F?.id || null,
              fb: F?.fb || 0,
              name: z.name,
              email: z.email,
              level: z.level,
              divisi: z.divisi,
              divKey: pa(z.divisi),
              tin: F?.tin || null,
              tout: F?.tout || null,
              row: Ie,
              ci: F?.ci || null,
              co: F?.co || null,
              lateIn: !!F?.lateIn,
              lateOut: !!F?.lateOut,
              approvedBy: F?.approvedBy || null,
              approvedAt: F?.approvedAt || null,
              canApprove: !!F?.tout && !F?.approvedBy && A(F),
              approverRole: ["PIC", "Koordinator"].includes(z.level) ? "Koordinator" : "PIC divisi",
            }
          );
        }),
        X = new Date(D + "T00:00:00Z"),
        H = new Date(X.getTime() - ((X.getUTCDay() + 6) % 7) * 864e5),
        N = [];
      for (let z = H.getTime(); z <= X.getTime(); z += 864e5)
        new Date(z).getUTCDay() !== 0 && N.push(new Date(z).toISOString().slice(0, 10));
      let ue = {};
      for (let z of N) ue[z] = z === D ? $ : await M(e, "ci:" + z, []);
      for (let z of G) {
        let F = N.map((Ke) => ue[Ke].find((Sa) => Sa.email === z.email) || null),
          Ie = F.filter(Boolean),
          Qe = Ie.map((Ke) => Ke.co?.percent).filter((Ke) => typeof Ke == "number");
        z.week = {
          days: N.map((Ke, Sa) => ({ d: Ke, in: !!F[Sa], out: !!F[Sa]?.tout, ok: !!F[Sa]?.approvedBy })),
          checkins: Ie.length,
          checkouts: Ie.filter((Ke) => Ke.tout).length,
          late: Ie.filter((Ke) => Ke.lateIn).length,
          avgPercent: Qe.length ? Math.round(Qe.reduce((Ke, Sa) => Ke + Sa, 0) / Qe.length) : null,
          expected: N.length - (D === Te() && !F[F.length - 1] ? 1 : 0),
        };
      }
      let na = (z) => G.filter((F) => F.level === z),
        pe = (z) => ({
          total: z.length,
          in: z.filter((F) => F.tin).length,
          out: z.filter((F) => F.tout).length,
          approved: z.filter((F) => F.approvedBy).length,
        }),
        kt = G.reduce((z, F) => z + F.week.checkins, 0),
        ei = G.reduce((z, F) => z + F.week.expected, 0),
        ur = {
          today: {
            ...pe(G),
            late: G.filter((z) => z.lateIn).length,
            avgPercent: (() => {
              let z = G.map((F) => F.co?.percent).filter((F) => typeof F == "number");
              return z.length ? Math.round(z.reduce((F, Ie) => F + Ie, 0) / z.length) : null;
            })(),
          },
          byLevel: {
            Koordinator: pe(na("Koordinator")),
            PIC: pe(na("PIC")),
            Staff: pe(na("Staff")),
            Volunteer: pe(na("Volunteer")),
          },
          week: { days: N, checkins: kt, expected: ei, rate: ei ? Math.round((kt / ei) * 100) : 0 },
        },
        ai = [];
      for (let z of G) {
        let F = z.week,
          Ie = [],
          Qe = F.expected - F.checkins;
        if (
          (F.expected >= 2 && Qe >= 2 && Ie.push(`belum check-in ${Qe} dari ${F.expected} hari pekan ini`),
          F.checkins >= 2 &&
            F.checkins - F.checkouts >= 2 &&
            Ie.push(`${F.checkins - F.checkouts}\xD7 lupa check-out`),
          F.late >= 2 && Ie.push(`${F.late}\xD7 check-in lewat 09.00`),
          F.avgPercent !== null &&
            F.avgPercent < 60 &&
            Ie.push(`rata-rata penyelesaian rencana ${F.avgPercent}%`),
          !Ie.length)
        )
          continue;
        let Ke =
          Qe >= 3
            ? "Hubungi secara personal (japri) untuk menanyakan kendala/kesibukan; sepakati target minimal check-in."
            : F.avgPercent !== null && F.avgPercent < 60
              ? "Bantu menyusun prioritas: maksimal 3 rencana utama per hari, pecah tugas besar menjadi langkah kecil."
              : F.late >= 2
                ? "Ingatkan batas check-in 09.00; aktifkan pengingat di HP."
                : "Ingatkan untuk menyelesaikan check-out sebelum 21.00.";
        ai.push({
          name: z.name,
          level: z.level,
          divisi: z.divisi,
          issues: Ie,
          saran: Ke,
          severity: Qe >= 3 ? 2 : 1,
        });
      }
      ai.sort((z, F) => F.severity - z.severity);
      let pr = G.filter(
        (z) =>
          z.week.checkins === z.week.expected && z.week.expected >= 2 && (z.week.avgPercent ?? 100) >= 80,
      ).map((z) => z.name);
      return d({
        date: D,
        people: G,
        summary: ur,
        recommendations: ai,
        stars: pr,
        others:
          b(t) || !t.divKey
            ? [...B.values()]
            : [...B.values()].filter((z) => (Fe[t.divKey]?.checkin || []).includes(z.props.Divisi)),
      });
    }
    if (l && w === "comments") {
      let T = await M(e, "cirec:" + x(l), null);
      if (!T)
        for (let B = 0; B < 14 && !T; B++) {
          let G = new Date(Date.now() + 252e5 - B * 864e5).toISOString().slice(0, 10),
            X = (await M(e, "ci:" + G, [])).find((H) => x(H.id) === x(l));
          X && (T = { ...X, date: G });
        }
      (T || c("Laporan tidak ditemukan"),
        b(t) ||
          T.email === t.email ||
          (t.level === "PIC" && t.divKey && t.divKey === T.divKey) ||
          g("Anda tidak bisa membuka feedback laporan ini"));
      let $ = "cifb:" + x(l),
        O = await M(e, $, []);
      if (_ === "GET")
        return d({ owner: { name: T.name, email: T.email, level: T.level, date: T.date }, items: O });
      if (_ === "POST") {
        let B = await a.json().catch(() => ({})),
          G = String(B.text || "")
            .trim()
            .slice(0, 1500);
        if (
          (G || c("Tulis feedback terlebih dahulu"),
          O.push({ at: new Date().toISOString(), name: t.name, email: t.email, role: t.level, text: G }),
          await U(e, $, O.slice(-100), 120 * 86400),
          T.date)
        ) {
          let H = await M(e, "ci:" + T.date, []),
            N = H.find((ue) => x(ue.id) === x(l));
          N && ((N.fb = O.length), await U(e, "ci:" + T.date, H, 120 * 86400));
        }
        let X = [...new Set([T.email, ...O.map((H) => H.email)])].filter((H) => H !== t.email);
        if (
          (!X.includes(T.email) && T.email !== t.email && X.push(T.email),
          T.email === t.email && !O.some((H) => H.email !== t.email))
        ) {
          let H = await f(n);
          X.push(...(T.level === "PIC" ? da(H) : Pi(H, T.divKey)));
        }
        return (
          await Q(e, [...new Set(X)], {
            kind: "checkin",
            title: `\u{1F4AC} Feedback laporan ${T.date || ""} dari ${t.name}`,
            body: G.slice(0, 200),
            link: T.email === t.email ? "#/laporan?tab=checkin" : "#/kerja?fb=" + x(l).replace(/-/g, ""),
          }),
          d({ ok: !0, items: O })
        );
      }
    }
    if (l && w === "approve" && _ === "POST") {
      ["K", "P"].includes(K) || g();
      let T = await a.json().catch(() => ({})),
        L = await M(e, P, []),
        $ = L.find((O) => x(O.id) === x(l));
      return (
        $ &&
          !A($) &&
          g(
            $.level === "PIC"
              ? "Laporan PIC disetujui oleh Koordinator"
              : "Laporan ini disetujui oleh PIC divisinya",
          ),
        !$ && !b(t) && g("Laporan tidak ditemukan"),
        await n.updatePage(l, Z(p.properties, { Status: "Approve" })),
        $ &&
          (($.approvedBy = t.name),
          ($.approvedAt = ua()),
          T.note && ($.approveNote = String(T.note).slice(0, 300)),
          await U(e, P, L, 120 * 86400),
          await Q(e, $.email, {
            kind: "checkin",
            title: "\u{1F44D} Laporan harian Anda disetujui",
            body: `Oleh ${t.name}${T.note ? ": " + T.note : ""}`,
            link: "#/kerja",
          })),
        d({ ok: !0 })
      );
    }
  }
  if (m === "anggota") {
    let D = await n.getDataSource(Pe),
      P = b(t),
      p = () => P;
    if (!l && _ === "GET") {
      let C = await f(n),
        A = ["K", "P"].includes(K);
      return d({
        members: C.map((T) => ({
          id: T.id,
          name: T.name,
          level: T.level,
          divisi: T.divisi,
          divKey: pa(T.divisi),
          jabatan: T.jabatan,
          jobdesk: T.jobdesk,
          roles: T.roles,
          active: T.active,
          email: A ? T.email : void 0,
          wa: A ? T.wa : void 0,
          canEdit: p(T),
          notionEmail: P ? T.notionEmail || "" : void 0,
          notionLinked: !!T.notionId,
        })),
        levels: (D.properties.Level?.select?.options || []).map((T) => T.name),
        divisions: (D.properties.Divisi?.select?.options || []).map((T) => T.name),
        roles: (D.properties["Peran Khusus"]?.multi_select?.options || []).map((T) => T.name),
        jobdeskDb: ee.map((T) => ({ key: T.key, name: T.name, ds: T.jobdesk })),
        canAdd: P,
        myDivision: t.divisi,
      });
    }
    let S = (C) => {
      let A = {};
      for (let T of [
        "Nama",
        "Email",
        "Level",
        "Divisi",
        "Jabatan",
        "Jobdesk",
        "WhatsApp",
        "Catatan",
        "Email Notion",
      ])
        C[T] !== void 0 && (A[T] = typeof C[T] == "string" ? C[T].trim() : C[T]);
      return (
        C["Peran Khusus"] !== void 0 && P && (A["Peran Khusus"] = C["Peran Khusus"]),
        C.Aktif !== void 0 && (A.Aktif = !!C.Aktif),
        A.Email !== void 0 && (A.Email = ye(A.Email)),
        A
      );
    };
    if (l === "notion-users" && _ === "GET") {
      P || g();
      let C = await n.listUsers().catch(() => []);
      return d({
        users: C.filter((A) => A.type === "person").map((A) => ({
          id: A.id,
          name: A.name || "",
          email: A.person?.email || "",
        })),
      });
    }
    let I = async (C, A) => {
      let T = Object.entries(D.properties).find(
          ([O, B]) => B.type === "people" && /akun notion/i.test(O),
        )?.[0],
        L = ye(A.notionEmail || A["Email Notion"] || "");
      if ((L && D.properties["Email Notion"] && (C["Email Notion"] = L), !T)) return null;
      let $ = String(A.notionUserId || "").trim();
      return (
        !$ && L && ($ = (await n.userIdByEmail(L)) || ""),
        A.notionUserId === "" && !L
          ? ((C[T] = []), "cleared")
          : $
            ? ((C[T] = [$]), "linked")
            : L
              ? "notfound"
              : null
      );
    };
    if (!l && _ === "POST") {
      let { values: C } = await h(a),
        A = S(C),
        T = await I(A, C);
      (A.Nama || c("Nama wajib diisi"),
        we(A.Email) || c("Email Google wajib diisi dengan benar"),
        (A.Level ||= "Staff"),
        P ||
          (t.level !== "PIC" && g(),
          ["Staff", "Volunteer"].includes(A.Level) || g("PIC hanya bisa menambah Staff atau Volunteer"),
          (A.Divisi = A.Level === "Volunteer" && A.Divisi === "Volunteer" ? "Volunteer" : t.divisi)),
        (await f(n)).some((O) => O.email === A.Email && O.active) && c("Email ini sudah terdaftar dan aktif"),
        A.Aktif === void 0 && (A.Aktif = !0));
      let $ = await n.createPage(Pe, Z(D.properties, A));
      return (
        n.clearCache("access-list"),
        T === "notfound"
          ? (await ve(E, A.Email, {
              kind: "info",
              title: "Selamat datang di Website MIS Muamalah Circle",
              body: `Akun Anda (${A.Level}${A.Divisi ? " \xB7 " + A.Divisi : ""}) sudah didaftarkan oleh ${t.name}. Masuk dengan akun Google ${A.Email}.`,
              link: "#/",
            }),
            d({ ok: !0, id: $.id, notion: "notfound" }))
          : (await ve(E, A.Email, {
              kind: "info",
              title: "Selamat datang di Website MIS Muamalah Circle",
              body: `Akun Anda (${A.Level}${A.Divisi ? " \xB7 " + A.Divisi : ""}) sudah didaftarkan oleh ${t.name}. Masuk dengan akun Google ${A.Email}.`,
              link: "#/",
            }),
            d({ ok: !0, id: $.id, notion: T }))
      );
    }
    if (l && _ === "PATCH") {
      let A = (await f(n)).find((O) => x(O.id) === x(l));
      if (!A) throw new v(404, "Anggota tidak ditemukan");
      p(A) || g("Anda tidak bisa mengubah data anggota ini");
      let { values: T } = await h(a),
        L = S(T),
        $ = P ? await I(L, T) : null;
      return (
        P ||
          (delete L.Divisi,
          L.Level &&
            !["Staff", "Volunteer"].includes(L.Level) &&
            g("PIC hanya bisa mengatur level Staff/Volunteer")),
        A.email === t.email && L.Aktif === !1 && c("Anda tidak bisa menonaktifkan akun sendiri"),
        await n.updatePage(l, Z(D.properties, L)),
        n.clearCache("access-list"),
        d({ ok: !0, notion: $ })
      );
    }
  }
  if (m === "kajian") {
    b(t) ||
      ["program", "multimedia", "media"].includes(t.divKey) ||
      g("Monitoring kajian untuk divisi Program, Media, Multimedia, dan Koordinator");
    let P = b(t) || (["program", "multimedia"].includes(t.divKey) && t.level === "PIC"),
      p = await n.getDataSource(ce),
      S = ["Admin Zoom", "Livestreamer", "Operator OBS"];
    if (!l && _ === "GET") {
      let I = p.properties["Tanggal Kajian"],
        { results: C } = await n.query(ce, {
          all: !0,
          sorts: I ? [{ property: I.id, direction: "descending" }] : void 0,
        }),
        A = await j(t, n).catch(() => null),
        T = P
          ? (await f(n))
              .filter((L) => L.active && L.notionId)
              .map((L) => ({ id: L.notionId, name: L.name, divisi: L.divisi }))
          : [];
      return d({
        rows: C.map(J),
        schema: He(p),
        canWrite: P,
        crew: T,
        crewProps: S.filter((L) => p.properties[L]),
        myId: A,
        isMultimedia: t.divKey === "multimedia",
        id: ce,
        url: `https://www.notion.so/${x(p.parent?.database_id || ce).replace(/-/g, "")}`,
      });
    }
    if (!l && _ === "POST") {
      P || g("Kajian baru ditambahkan oleh PIC Program/Multimedia atau Koordinator");
      let { values: I } = await h(a);
      I["Judul Kajian"] || c("Judul kajian wajib diisi");
      let C = await n.createPage(ce, Z(p.properties, I));
      return d({ ok: !0, row: J(C) });
    }
    if (l && _ === "PATCH") {
      let I = await n.getPage(l);
      x(I.parent?.data_source_id) !== x(ce) && g();
      let { values: C } = await h(a);
      if (!P) {
        let $ = await j(t, n);
        S.some((B) => (I.properties[B]?.people || []).some((G) => G.id === $)) ||
          g("Hanya PIC Program/Multimedia, Koordinator, atau petugas kajian ini");
        for (let B of Object.keys(C)) B !== "Status Piket Multimedia" && delete C[B];
      }
      let A = Object.fromEntries(S.map(($) => [$, (I.properties[$]?.people || []).map((O) => O.id)])),
        T = await n.updatePage(l, Z(p.properties, C)),
        L = S.flatMap(($) =>
          Array.isArray(C[$]) ? C[$].filter((O) => !A[$].includes(O)).map((O) => [$, O]) : [],
        );
      if (L.length) {
        let $ = await f(n),
          O = J(T);
        for (let [B, G] of L) {
          let X = $.find((H) => H.notionId === G);
          X &&
            (await ve(E, X.email, {
              kind: "tugas",
              title: `\u{1F39B}\uFE0F Piket ${B}: ${O.title}`,
              body: `Anda ditugaskan sebagai ${B} pada ${O.props["Tanggal Kajian"]?.start ? String(O.props["Tanggal Kajian"].start).slice(0, 16).replace("T", " ") : "kajian"}.`,
              rows: [
                ["Kajian", O.title],
                ["Tugas", B],
                ["Pemateri", O.props.Pemateri || "-"],
              ],
              link: "#/kerja",
              cta: "Buka Lembar Kerja",
              exclude: t.email,
            }));
        }
      }
      return d({ ok: !0, row: J(T) });
    }
  }
  if (m === "calendars") {
    if ((b(t) || g(), !(await s.connected().catch(() => !1)))) return d({ connected: !1, list: [], map: {} });
    if (_ === "GET") {
      let D = await Bt(e, s);
      return d({
        connected: !0,
        list: D.list,
        map: D.map,
        saved: D.saved,
        divisions: ee.map((P) => ({ key: P.key, name: P.name, icon: P.icon })),
      });
    }
    if (_ === "POST") {
      let D = await a.json().catch(() => ({})),
        P = {};
      for (let [p, S] of Object.entries(D.map || {}))
        S && (ee.some((I) => I.key === p) || p === "koordinator") && (P[p] = String(S));
      return (await U(e, "div_calendars", P), d({ ok: !0 }));
    }
  }
  if (m === "agenda") {
    let D =
      l && _ === "DELETE"
        ? l
        : i.searchParams.get("division") || (_ === "POST" ? null : t.divKey || "koordinator");
    if (!(await s.connected().catch(() => !1))) {
      if (_ === "GET") return d({ connected: !1, events: [] });
      c("Akun Google komunitas belum terhubung");
    }
    let { map: P } = await Bt(e, s);
    if (_ === "GET") {
      let p =
        D === "all"
          ? b(t)
            ? [...ee.map((A) => A.key), "koordinator"]
            : [t.divKey, "koordinator"].filter(Boolean)
          : [D];
      !b(t) &&
        p.some((A) => A !== t.divKey && A !== "koordinator") &&
        g("Agenda divisi lain tidak bisa dibuka");
      let S = new Set(),
        I = [],
        C = [];
      for (let A of p) {
        let T = P[A];
        if (!(!T || S.has(T))) {
          S.add(T);
          try {
            let L = i.searchParams.get("from"),
              $ = i.searchParams.get("to"),
              O = await s.listEvents(
                L && $
                  ? { calendarId: T, from: L, to: $, max: 250 }
                  : { calendarId: T, days: 60, max: 50, past: 1 },
              );
            for (let B of O.items || [])
              I.some((G) => G.id === B.id) ||
                I.push({
                  ...Ti(B, T),
                  division: A,
                  divisionName: A === "koordinator" ? "Umum / Koordinator" : Ye(A),
                });
          } catch (L) {
            C.push(`${A === "koordinator" ? "Kalender utama" : Ye(A)}: ${L.message}`);
          }
        }
      }
      return (
        I.sort((A, T) => String(A.start).localeCompare(String(T.start))),
        await Promise.all(
          I.map(async (A) => {
            let T = A.fromWebsite ? await M(e, "meet:" + A.id, null) : null;
            ((A.canManage =
              b(t) ||
              (T && T.by === t.email) ||
              (t.level === "PIC" && (A.division === t.divKey || (T && T.division === t.divKey)))),
              T &&
                A.canManage &&
                (A.meta = {
                  platform: T.platform,
                  password: T.password,
                  invitees: T.invitees || [],
                  agenda: T.agenda,
                  division: T.division,
                  notulensiId: T.notulensiId || null,
                  notulensiTrashed: T.notulensiTrashed || null,
                }));
          }),
        ),
        Rt(I, t, b),
        d({
          connected: !0,
          events: I,
          errors: C,
          calendars: Object.fromEntries(p.map((A) => [A, !!P[A]])),
          canManage: D === "all" ? b(t) || t.level === "PIC" : k(t, D) || b(t),
        })
      );
    }
    if (_ === "POST") {
      let p = await a.json().catch(() => ({})),
        S = p.division || t.divKey || "koordinator";
      b(t) ||
        (t.level === "PIC" && t.divKey === S) ||
        g("Agenda divisi dibuat oleh PIC divisi atau Koordinator");
      let I = P[S];
      (I ||
        c(
          `Kalender untuk ${Ye(S)} belum ditemukan. Koordinator: atur di Pengaturan \u2192 Kalender per divisi.`,
        ),
        (!p.title || !p.date) && c("Judul dan tanggal agenda wajib diisi"));
      let C;
      if (p.allDay || !p.time) {
        let A = new Date(p.date + "T00:00:00Z");
        (A.setUTCDate(A.getUTCDate() + 1),
          (C = await s.createEvent({
            calendarId: I,
            title: p.title,
            description:
              (p.description || "") +
              `

Dibuat lewat Website MIS Muamalah Circle oleh ${t.name}`,
            location: p.location || "",
            allDay: !0,
            startDate: p.date,
            endDate: A.toISOString().slice(0, 10),
            attendees: (p.attendees || []).filter(we),
          })));
      } else {
        let A = new Date(`${p.date}T${p.time}:00+07:00`),
          T = new Date(A.getTime() + (Number(p.duration) || 60) * 6e4),
          L = ($) => new Date($.getTime() + 7 * 36e5).toISOString().slice(0, 19);
        C = await s.createEvent({
          calendarId: I,
          title: p.title,
          description:
            (p.description || "") +
            `

Dibuat lewat Website MIS Muamalah Circle oleh ${t.name}`,
          location: p.location || "",
          startISO: L(A),
          endISO: L(T),
          attendees: (p.attendees || []).filter(we),
          withMeet: !!p.withMeet,
        });
      }
      return (
        await U(e, "meet:" + C.id, { calendarId: I, by: t.email, division: S, title: p.title }, 400 * 86400),
        (p.attendees || []).length &&
          (await Q(e, p.attendees, {
            kind: "agenda",
            title: `\u{1F4C5} Agenda ${Ye(S)}: ${p.title}`,
            body: `${p.date}${p.time ? " " + p.time + " WIB" : ""}`,
            link: "#/rapat",
            exclude: t.email,
          })),
        d({ ok: !0, event: Ti(C, I, !0) })
      );
    }
    if (_ === "PATCH") {
      let p = w,
        S = await M(e, "meet:" + p, null),
        I = S?.division || l,
        C = S?.calendarId || P[l] || s.calendarId();
      b(t) ||
        (S && S.by === t.email) ||
        (t.level === "PIC" && t.divKey === I) ||
        g("Hanya pembuat jadwal, PIC divisi, atau Koordinator yang bisa mengubah jadwal");
      let A = await ds(e, s, n, C, p, S, t, await a.json().catch(() => ({})));
      return d({ ok: !0, ...A });
    }
    if (_ === "DELETE") {
      let p = w,
        S = await M(e, "meet:" + p, null),
        I = S?.division || l,
        C = S?.calendarId || P[l] || s.calendarId();
      b(t) ||
        (S && S.by === t.email) ||
        (t.level === "PIC" && t.divKey === I) ||
        g("Hanya pembuat jadwal, PIC divisi, atau Koordinator yang bisa menghapus jadwal");
      let A = await us(e, s, n, C, p, S, t);
      return d({ ok: !0, ...A });
    }
  }
  if (m === "meetings" && l && _ === "PATCH") {
    let D = await M(e, "meet:" + l, null),
      P = i.searchParams.get("cal") || D?.calendarId || s.calendarId();
    b(t) ||
      (D && D.by === t.email) ||
      (t.level === "PIC" && D && (!D.division || D.division === t.divKey)) ||
      g("Hanya pembuat rapat, PIC terkait, atau Koordinator yang bisa mengubah rapat");
    let p = await ds(e, s, n, P, l, D, t, await a.json().catch(() => ({})));
    return d({ ok: !0, ...p });
  }
  if (m === "meetings" && l && _ === "DELETE") {
    let D = await M(e, "meet:" + l, null),
      P = i.searchParams.get("cal") || D?.calendarId || s.calendarId();
    b(t) ||
      (D && D.by === t.email) ||
      (t.level === "PIC" && D && (!D.division || D.division === t.divKey)) ||
      g("Hanya pembuat rapat, PIC terkait, atau Koordinator yang bisa menghapus rapat");
    let p = await us(e, s, n, P, l, D, t);
    return d({ ok: !0, ...p });
  }
  if (m === "berita-acara") {
    K === "B" && g();
    let D = await n.getDataSource(We),
      P = Object.entries(Ya)
        .filter(([, p]) => p === t.divKey)
        .map(([p]) => p);
    if (!l && _ === "GET") {
      let { results: p } = await n.query(We, {
          all: !0,
          sorts: [{ timestamp: "created_time", direction: "descending" }],
        }),
        S = p.map(J),
        I = await M(e, "ba:mine:" + t.email, []);
      return (
        b(t) ||
          (S = S.filter(
            (C) =>
              I.includes(x(C.id)) || (t.level === "PIC" && (C.props.Divisi || []).some((A) => P.includes(A))),
          )),
        d({
          rows: S,
          schema: He(D),
          divisiOptions: (D.properties.Divisi?.multi_select?.options || []).map((C) => C.name),
          kategoriOptions: (D.properties["Kategori Acara"]?.multi_select?.options || []).map((C) => C.name),
          scope: b(t) ? "all" : t.level === "PIC" ? "division" : "mine",
          mineIds: I.map((C) => String(C).replace(/-/g, "")),
        })
      );
    }
    if (!l && _ === "POST") {
      let p = await a.json().catch(() => ({}));
      (String(p.namaAcara || "").trim() || c("Nama acara wajib diisi"),
        /^\d{4}-\d{2}-\d{2}$/.test(p.tanggal || "") || c("Tanggal acara wajib diisi"),
        String(p.beritaAcara || "").trim() || c("Isi berita acara wajib diisi"));
      let S = (p.divisi || []).filter(($) => Ya[$]),
        I = await n.createPage(
          We,
          Z(D.properties, {
            "Question 1": `Berita Acara ${p.namaAcara} \u2014 ${t.name}`,
            "Nama Acara": p.namaAcara,
            "Nama PIC": p.namaPic || t.name,
            "Tanggal Acara": p.tanggal,
            Divisi: S,
            "Kategori Acara": (p.kategori || []).filter(Boolean),
            "Berita Acara": `${p.beritaAcara}

(dilaporkan oleh ${t.name} \xB7 ${t.jabatan || t.level})`,
            Saran: p.saran || "",
          }),
        ),
        C = await M(e, "ba:mine:" + t.email, []);
      (C.unshift(x(I.id)), await U(e, "ba:mine:" + t.email, C.slice(0, 200)));
      let A = await f(n),
        T = [...new Set(S.map(($) => Ya[$]))],
        L = [...da(A), ...T.flatMap(($) => Pi(A, $))];
      return (
        await ve(E, L, {
          kind: "laporan",
          title: `\u{1F4DD} Berita acara baru: ${p.namaAcara}`,
          body: `${t.name} mengirim berita acara ${p.namaAcara} (${p.tanggal}).`,
          rows: [
            ["Acara", p.namaAcara],
            ["Tanggal", p.tanggal],
            ["Divisi", S.join(", ") || "-"],
            ["Pelapor", t.name],
          ],
          link: "#/laporan?tab=berita",
          cta: "Baca berita acara",
          exclude: t.email,
        }),
        d({ ok: !0, id: I.id })
      );
    }
  }
  if (m === "berita-acara" && l && _ === "PATCH") {
    let D = await n.getDataSource(We),
      P = await M(e, "ba:mine:" + t.email, []);
    !b(t) && !P.includes(x(l)) && g("Berita acara hanya bisa diubah pengirimnya atau Koordinator");
    let p = await a.json().catch(() => ({})),
      S = {};
    return (
      p.namaAcara !== void 0 && (S["Nama Acara"] = p.namaAcara),
      p.namaPic !== void 0 && (S["Nama PIC"] = p.namaPic),
      p.tanggal && (S["Tanggal Acara"] = p.tanggal),
      p.divisi && (S.Divisi = p.divisi.filter((I) => Ya[I])),
      p.kategori && (S["Kategori Acara"] = p.kategori),
      p.beritaAcara !== void 0 && (S["Berita Acara"] = p.beritaAcara),
      p.saran !== void 0 && (S.Saran = p.saran),
      await n.updatePage(l, Z(D.properties, S)),
      d({ ok: !0 })
    );
  }
  if (m === "bulanan" && l && _ === "PATCH") {
    ["K", "P"].includes(K) || g();
    let D = await n.getDataSource(Ne),
      p = (await st(n, D)).find((C) => x(C.id) === x(l));
    (p || c("Laporan tidak ditemukan"),
      !b(t) && p.divKey !== t.divKey && g("Laporan bulanan divisi lain tidak bisa diubah"));
    let S = await a.json().catch(() => ({})),
      I = {};
    return (
      S.evaluasi !== void 0 && (I["Evaluasi Sepekan Sebelumnya"] = S.evaluasi),
      S.rencana !== void 0 && (I["Rencana Sepekan Kedepan (1)"] = S.rencana),
      S.pertanyaan !== void 0 && (I["Pertanyaan ke koordinator (Jika ada)"] = S.pertanyaan),
      await n.updatePage(l, Z(D.properties, I)),
      d({ ok: !0 })
    );
  }
  if (m === "feedback") {
    let D = await n.getDataSource(Ve);
    if (!l && _ === "GET") {
      let { results: P } = await n.query(Ve, {
        all: !0,
        sorts: [{ timestamp: "created_time", direction: "descending" }],
        ...(b(t)
          ? {}
          : { filter: { property: D.properties["Email Pengirim"].id, email: { equals: t.email } } }),
      });
      return d({ rows: P.map(J), schema: He(D), all: b(t), id: Ve });
    }
    if (!l && _ === "POST") {
      let P = await a.json().catch(() => ({}));
      (String(P.judul || "").trim() || c("Judul feedback wajib diisi"),
        String(P.deskripsi || "").trim() || c("Jelaskan feedback Anda"));
      let p = Math.max(0, Math.min(5, Number(P.penilaian) || 0)),
        S = await n.createPage(
          Ve,
          Z(D.properties, {
            Judul: String(P.judul).trim(),
            Kategori: P.kategori || "Lainnya",
            Prioritas: P.prioritas || "Sedang",
            Penilaian: p || null,
            "Halaman / Menu": P.halaman || "",
            Deskripsi: P.deskripsi,
            "Langkah / Kondisi": P.langkah || "",
            Lampiran: /^https?:\/\//.test(P.lampiran || "") ? P.lampiran : null,
            Pengirim: t.name,
            "Email Pengirim": t.email,
            Divisi: t.divisi || t.level,
            Status: "Baru",
          }),
        ),
        I = await f(n),
        C = [
          ...new Set(
            [...da(I), ...Tt, ...String(e.EMAIL_KOORDINATOR || "").split(/[\s,;]+/)].map(ye).filter(we),
          ),
        ];
      return (
        await ve(E, C, {
          kind: "info",
          title: `\u{1F4AC} Feedback website: ${String(P.judul).trim()}`,
          heading: "Feedback baru untuk Website MIS",
          body: `${t.name} (${t.jabatan || t.level}${t.divisi ? " \xB7 " + t.divisi : ""}) mengirim feedback.`,
          rows: [
            ["Kategori", P.kategori || "Lainnya"],
            ["Prioritas", P.prioritas || "Sedang"],
            ["Penilaian", p ? "\u2605".repeat(p) + "\u2606".repeat(5 - p) : "-"],
            ["Halaman", P.halaman || "-"],
            ["Isi", String(P.deskripsi).slice(0, 600)],
          ],
          link: "#/feedback",
          cta: "Buka feedback",
          exclude: t.email,
        }),
        d({ ok: !0, id: S.id })
      );
    }
    if (l && _ === "PATCH") {
      b(t) || g("Tanggapan feedback oleh Koordinator");
      let P = await a.json().catch(() => ({})),
        p = {};
      (P.status && (p.Status = P.status), P.tanggapan !== void 0 && (p.Tanggapan = P.tanggapan));
      let S = J(await n.updatePage(l, Z(D.properties, p)));
      return (
        S.props["Email Pengirim"] &&
          (await Q(e, S.props["Email Pengirim"], {
            kind: "info",
            title: `\u{1F4AC} Feedback Anda: ${S.props.Status || "ditanggapi"}`,
            body: `${S.title}${
              P.tanggapan
                ? `
` + P.tanggapan
                : ""
            }`,
            link: "#/feedback",
            exclude: t.email,
          })),
        d({ ok: !0 })
      );
    }
  }
  if (m === "prefs") {
    let D = "prefs:" + t.email;
    if (_ === "GET") return d(await M(e, D, { pins: [], collapsed: {} }));
    if (_ === "POST") {
      let P = await a.json().catch(() => ({})),
        p = await M(e, D, { pins: [], collapsed: {} });
      return (
        Array.isArray(P.pins) &&
          (p.pins = P.pins
            .slice(0, 30)
            .map((S) => ({
              href: String(S.href || "").slice(0, 200),
              t: String(S.t || "").slice(0, 60),
              ico: String(S.ico || "\u{1F4CC}").slice(0, 8),
              div: S.div ? String(S.div).slice(0, 40) : null,
            }))
            .filter((S) => S.href.startsWith("#/"))),
        P.collapsed &&
          typeof P.collapsed == "object" &&
          (p.collapsed = Object.fromEntries(
            Object.entries(P.collapsed)
              .slice(0, 40)
              .map(([S, I]) => [String(S).slice(0, 60), !!I]),
          )),
        await U(e, D, p),
        d(p)
      );
    }
  }
  if (m === "bulanan") {
    ["K", "P"].includes(K) || g("Laporan bulanan diisi PIC divisi dan dibaca Koordinator");
    let D = await n.getDataSource(Ne),
      P = /^\d{4}-\d{2}$/.test(i.searchParams.get("month") || "")
        ? i.searchParams.get("month")
        : Te().slice(0, 7);
    if (!l && _ === "GET") {
      let p = await st(n, D),
        S = p.filter((C) => C.month === P && (b(t) || C.divKey === t.divKey)),
        I = ee
          .filter((C) => b(t) || C.key === t.divKey)
          .map((C) => ({
            key: C.key,
            name: C.name,
            icon: C.icon,
            submitted: S.some((A) => A.divKey === C.key),
          }));
      return d({
        month: P,
        label: ha(P),
        rows: S,
        divisions: I,
        history: b(t) ? null : p.filter((C) => C.divKey === t.divKey).slice(0, 12),
      });
    }
    if (!l && _ === "POST") {
      let p = await a.json().catch(() => ({})),
        S = b(t) ? p.division : t.divKey;
      ee.some((O) => O.key === S) || c("Pilih divisi");
      let I = /^\d{4}-\d{2}$/.test(p.month || "") ? p.month : P;
      String(p.evaluasi || "").trim() || c("Isi capaian & evaluasi bulan ini");
      let C = (D.properties.Divisi?.multi_select?.options || []).map((O) => O.name),
        A = (Fe[S]?.weekly || []).filter((O) => C.includes(O)),
        T = [
          p.capaian
            ? `CAPAIAN PROGRAM:
` + p.capaian
            : "",
          `EVALUASI:
` + p.evaluasi,
          p.kendala
            ? `KENDALA:
` + p.kendala
            : "",
          p.angka
            ? `ANGKA PENTING:
` + p.angka
            : "",
          `
(dilaporkan oleh ${t.name} \xB7 ${Ye(S)})`,
        ].filter(Boolean).join(`

`),
        L = await n.createPage(
          Ne,
          Z(D.properties, {
            "Question 1": `${ni} ${ha(I)} \u2014 ${Ye(S)}`,
            Divisi: A,
            "Tanggal Laporan": Te(),
            "Evaluasi Sepekan Sebelumnya": T,
            "Rencana Sepekan Kedepan (1)": p.rencana || "",
            "Pertanyaan ke koordinator (Jika ada)": p.pertanyaan || "",
          }),
        ),
        $ = await f(n);
      return (
        await ve(E, da($), {
          kind: "laporan",
          title: `\u{1F4CA} Laporan bulanan ${Ye(S)} \u2014 ${ha(I)}`,
          body: `${t.name} mengirim laporan bulanan ${Ye(S)} untuk ${ha(I)}.`,
          rows: [
            ["Divisi", Ye(S)],
            ["Bulan", ha(I)],
            ["Pelapor", t.name],
          ],
          link: "#/laporan?tab=bulanan",
          cta: "Baca laporan",
          exclude: t.email,
        }),
        d({ ok: !0, id: L.id })
      );
    }
  }
  if (m === "tasks" && l && l !== "mine") {
    let D = await Di(n, l, t, r);
    if (w === "detail" && _ === "GET") {
      let P = await Re(n, l).catch(() => []),
        p = D.canManage ? (await f(n)).filter((C) => C.active && C.notionId) : [],
        S = D.canManage
          ? p
              .filter(
                (C) =>
                  !D.division ||
                  pa(C.divisi) === D.division ||
                  C.level === "Koordinator" ||
                  D.source !== "todo",
              )
              .map((C) => ({ name: C.name, email: C.email, id: C.notionId, divisi: C.divisi }))
          : [],
        { canTrash: I } = r;
      return d({
        id: D.page.id,
        url: D.page.url,
        row: J(D.page),
        schema: He(D.ds),
        canDelete: I ? I(t, D.ds.id) : !1,
        canSchema: r.canSchema ? r.canSchema(t, D.ds.id) : !1,
        dsId: D.ds.id,
        source: D.source,
        division: D.division,
        divisionName: D.division ? Ye(D.division) : D.source === "volunteer" ? "Volunteer" : "Kegiatan",
        canManage: D.canManage,
        canEdit: D.canEdit,
        editable: D.editable,
        peopleProp: D.peopleProp,
        people: S,
        blocks: P,
      });
    }
    if (w === "full" && _ === "PATCH") {
      D.canEdit || g("Tugas ini bukan milik Anda");
      let { values: P } = await h(a),
        p = {};
      for (let [A, T] of Object.entries(P || {})) D.editable.includes(A) && (p[A] = T);
      let S = [];
      if (D.canManage && P.__people && typeof P.__people == "object")
        for (let [A, T] of Object.entries(P.__people))
          D.ds.properties[A]?.type === "people" &&
            A !== D.peopleProp &&
            Array.isArray(T) &&
            (p[A] = T.map(String));
      if (D.canManage && D.peopleProp && Array.isArray(P.__assignees)) {
        let A = await f(n),
          T = (D.page.properties[D.peopleProp]?.people || []).map(($) => $.id),
          L = P.__assignees.map(($) => String($)).filter(Boolean);
        ((p[D.peopleProp] = L),
          (S = A.filter(($) => $.notionId && L.includes($.notionId) && !T.includes($.notionId))));
      }
      try {
        let A = r.taskShape(D.ds.properties),
          T = A.status && p[A.status],
          L = A.status && D.ds.properties[A.status];
        if (
          T &&
          A.completed &&
          !p[A.completed] &&
          !D.page.properties[A.completed]?.date?.start &&
          L?.type === "status"
        ) {
          let $ = (L.status.groups || []).find((O) =>
            (L.status.options || []).some((B) => B.name === T && O.option_ids.includes(B.id)),
          );
          $ &&
            /complete/i.test($.name) &&
            !/^delete$/i.test(T) &&
            (p[A.completed] = {
              start: new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16) + ":00+07:00",
            });
        }
      } catch {}
      let I = await n.updatePage(l, Z(D.ds.properties, p));
      (n.clearCache("dash:"), n.clearCache("lb:"));
      let C = J(I).title;
      return (
        S.length &&
          (await ve(
            E,
            S.map((A) => A.email),
            {
              kind: "tugas",
              title: `\u{1F9FE} Tugas baru untuk Anda: ${C}`,
              body: `${t.name} menugaskan Anda.`,
              rows: [
                ["Tugas", C],
                ["Dari", t.name],
              ],
              link: "#/kerja?open=" + x(l).replace(/-/g, ""),
              cta: "Buka tugas",
              exclude: t.email,
            },
          )),
        d({ ok: !0, row: J(I) })
      );
    }
    if (w === "note" && _ === "POST") {
      D.canEdit || g();
      let P = await a.json().catch(() => ({})),
        p = String(P.text || "").trim();
      return (
        p || c("Catatan kosong"),
        await n.appendChildren(l, [
          {
            object: "block",
            type: "callout",
            callout: {
              icon: { type: "emoji", emoji: "\u{1F4AC}" },
              rich_text: [
                {
                  type: "text",
                  text: {
                    content: `${t.name} \xB7 ${ua()} WIB
`,
                  },
                  annotations: { bold: !0 },
                },
                { type: "text", text: { content: p.slice(0, 1800) } },
              ],
            },
          },
        ]),
        d({ ok: !0 })
      );
    }
    if (w === "upload" && _ === "POST") {
      D.canEdit || g();
      let { files: P } = await h(a);
      (P.length || c("Pilih file terlebih dahulu"),
        (await s.connected().catch(() => !1)) || c("Akun Google komunitas belum terhubung"));
      let p = ee.find((L) => L.key === D.division),
        S =
          (p?.drive || "").match(/folders\/([A-Za-z0-9_-]+)/)?.[1] ||
          (await s.findOrCreateFolder(
            p ? p.name : D.source === "volunteer" ? "Volunteer" : "Program",
            e.DRIVE_ROOT_FOLDER_ID || Be,
          )),
        I = J(D.page).title || "Tugas",
        C = await s.folderUnder(S, ["Tugas", Te().slice(0, 7), I.slice(0, 80)]),
        A = [];
      for (let L of P)
        (L.file.size > 25 * 1024 * 1024 && c(`File "${L.file.name}" lebih dari 25 MB`),
          A.push({ ...(await s.upload(L.file, C.id)), name: L.file.name }));
      await n.appendChildren(l, [
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [
              {
                type: "text",
                text: { content: `\u{1F4CE} Lampiran dari ${t.name} (${ua()} WIB):` },
                annotations: { bold: !0 },
              },
            ],
          },
        },
        ...A.map((L) => ({
          object: "block",
          type: "bulleted_list_item",
          bulleted_list_item: {
            rich_text: [{ type: "text", text: { content: L.name, link: { url: L.url } } }],
          },
        })),
      ]);
      let T = Object.entries(D.ds.properties).find(([, L]) => L.type === "files")?.[0];
      if (T) {
        let L = (D.page.properties[T]?.files || [])
          .map((O) => ({ name: O.name, url: O.external?.url || O.file?.url }))
          .filter((O) => O.url && !O.url.includes("amazonaws"));
        (D.page.properties[T]?.files || []).some((O) => O.type === "file") ||
          (await n
            .updatePage(
              l,
              Z(D.ds.properties, { [T]: [...L, ...A.map((O) => ({ name: O.name, url: O.url }))] }),
            )
            .catch(() => {}));
      }
      return d({ ok: !0, files: A, folder: C.url });
    }
  }
  return null;
}
function ls(a) {
  let e = a.co || {},
    i = [],
    t = e.percent;
  return (
    typeof t == "number" &&
      (t >= 100
        ? i.push("Alhamdulillah, semua rencana hari ini selesai. Pertahankan ritme ini.")
        : t >= 60
          ? i.push(
              `Sebagian besar rencana selesai (${t}%). Jadikan pekerjaan yang belum selesai prioritas pertama besok.`,
            )
          : i.push(
              `Baru ${t}% rencana selesai. Coba batasi 3 rencana utama per hari dan pecah tugas besar menjadi langkah kecil.`,
            )),
    (a.ci?.rencana || []).length > 5 &&
      i.push("Rencana harian lebih dari 5 poin \u2014 fokuskan pada yang paling berdampak."),
    e.kendala &&
      !/^[-\s]*$/.test(e.kendala) &&
      i.push(
        "Ada kendala: diskusikan dengan PIC/Koordinator lewat tombol \u{1F4AC} Feedback agar segera dibantu.",
      ),
    e.konsultasi &&
      !/^[-\s]*$/.test(e.konsultasi) &&
      i.push("Ada hal yang ingin dikonsultasikan \u2014 atasan akan melihatnya di laporan Anda."),
    a.lateIn && i.push("Check-in lewat 09.00 \u2014 usahakan check-in lebih awal agar rencana terpantau."),
    a.tout && a.tout > "21:00" && i.push("Check-out lewat 21.00 \u2014 jaga waktu istirahat."),
    i
  );
}
var fs = (a) =>
  (a || []).filter(Boolean).map((e, i) => `${i + 1}. ${e}`).join(`
`) || "-";
function cs({ rencana: a, target: e, pertanyaan: i }) {
  return `\u{1F3AF} Rencana Pengerjaan:
${fs(a)}

\u{1F4CC} Target yang Ingin Dicapai:
${e || "-"}

\u{1F4AC} Pertanyaan/Kebutuhan Koordinasi:
${i || "-"}`;
}
function ji({ selesai: a, belum: e, status: i }) {
  return `\u2705 Pekerjaan yang Sudah Diselesaikan:
${fs(a)}

\u23F3 Pekerjaan yang Belum Selesai:
${e || "-"}

\u{1F4CA} Status Pekerjaan: ${i || "-"}`;
}
function vi({ kendala: a, konsultasi: e }) {
  return `\u{1F6A7} Kendala yang Dihadapi:
${a || "-"}

\u{1F4AC} Hal yang Ingin Dikonsultasikan:
${e || "-"}`;
}
async function Di(a, e, i, t) {
  let n = await a.getPage(e),
    s = x(n.parent?.data_source_id),
    u = await a.getDataSource(s),
    o = await t.myNotionId(i, a),
    r = new Set([
      "formula",
      "rollup",
      "created_time",
      "created_by",
      "last_edited_time",
      "last_edited_by",
      "unique_id",
      "button",
      "verification",
      "relation",
      "people",
      "files",
    ]),
    m = Object.entries(u.properties)
      .filter(([, g]) => !r.has(g.type))
      .map(([g]) => g);
  if (s === x(be)) {
    let g = [i.email, i.notionEmail]
        .filter(Boolean)
        .includes(String(n.properties["Email PIC"]?.email || "").toLowerCase()),
      c = t.isK(i) || i.level === "PIC";
    return {
      page: n,
      ds: u,
      source: "checklist",
      division: null,
      canManage: c,
      canEdit: c || g,
      editable: c ? m : ["Status", "Catatan", "Link Hasil"],
      peopleProp: null,
    };
  }
  if (s === x(q.taskBoard)) {
    let g = (n.properties.Assign?.people || []).some((b) => b.id === o),
      c = t.isK(i) || i.level === "PIC";
    return {
      page: n,
      ds: u,
      source: "volunteer",
      division: null,
      canManage: c,
      canEdit: c || g,
      editable: c ? m : ["Status", "Keterangan"],
      peopleProp: "Assign",
    };
  }
  if (s === x(ce)) {
    let g = ["Admin Zoom", "Livestreamer", "Operator OBS"].some((b) =>
        (n.properties[b]?.people || []).some((f) => f.id === o),
      ),
      c = t.isK(i) || (i.level === "PIC" && ["program", "multimedia"].includes(i.divKey));
    return (
      !c && !g && t.deny("Anda bukan petugas kajian ini"),
      {
        page: n,
        ds: u,
        source: "kajian",
        division: "multimedia",
        canManage: c,
        canEdit: !0,
        editable: c ? m : ["Status Piket Multimedia"],
        peopleProp: null,
      }
    );
  }
  let l = ee.find((g) => x(g.todo) === s);
  l || t.deny("Ini bukan tugas yang bisa dibuka dari sini");
  let w = t.taskShape(u.properties),
    y = (n.properties[w.assignee]?.people || []).some((g) => g.id === o),
    d = t.canManageDivision(i, l.key);
  return (
    !d && !y && t.deny("Tugas ini bukan milik Anda"),
    {
      page: n,
      ds: u,
      source: "todo",
      division: l.key,
      canManage: d,
      canEdit: !0,
      editable: d ? m : [w.status, w.note].filter(Boolean),
      peopleProp: w.assignee,
    }
  );
}
async function ds(a, e, i, t, n, s, u, o) {
  let r = { warnings: [] },
    m = await e.getEvent(t, n),
    l = String(o.title || m.summary || "").trim(),
    w = !!o.allDay || (!o.time && !!m.start?.date && !o.time),
    y = o.date || String(m.start?.dateTime || m.start?.date || "").slice(0, 10),
    d = { title: l };
  (o.location !== void 0 && (d.location = o.location),
    o.description !== void 0 &&
      (d.description =
        o.description +
        `

Diperbarui lewat Website MIS Muamalah Circle oleh ` +
        u.name));
  let g = null,
    c = Number(o.duration) || 60;
  if (w) {
    let k = new Date(y + "T00:00:00Z");
    (k.setUTCDate(k.getUTCDate() + 1),
      Object.assign(d, { allDay: !0, startDate: y, endDate: k.toISOString().slice(0, 10) }));
  } else {
    let k = o.time || new Date(new Date(m.start.dateTime).getTime() + 252e5).toISOString().slice(11, 16);
    g = `${y}T${k}:00`;
    let h = new Date(g + "+07:00");
    if (isNaN(h)) throw new Error("Tanggal/jam tidak valid");
    let j = (v) => new Date(v.getTime() + 7 * 36e5).toISOString().slice(0, 19);
    Object.assign(d, { startISO: j(h), endISO: j(new Date(h.getTime() + c * 6e4)) });
  }
  Array.isArray(o.attendees) && (d.attendees = o.attendees.filter(we));
  let b = await e.updateEvent(t, n, d);
  if (((r.calendar = !0), s?.zoomId && g))
    try {
      r.zoom = await _t(a, s.zoomId, { topic: l, startLocal: g, duration: c });
    } catch (k) {
      r.warnings.push(k.message);
    }
  if (s?.notulensiId)
    try {
      let k = await i.getDataSource(Ee),
        h = J(await i.getPage(s.notulensiId)),
        v = { [Object.entries(k.properties).find(([, E]) => E.type === "title")[0]]: `${l} \u2014 ${y}` };
      (k.properties.Keterangan &&
        (v.Keterangan =
          `JADWAL DIUBAH oleh ${u.name} (${ua()} WIB): ${y}${g ? " " + g.slice(11, 16) + " WIB" : ""}
` + (h.props.Keterangan || "")),
        await i.updatePage(s.notulensiId, Z(k.properties, v)),
        (r.notulensi = "diperbarui"));
    } catch (k) {
      r.warnings.push("Notulensi: " + k.message);
    }
  let f = d.attendees || (m.attendees || []).map((k) => k.email);
  return (
    s &&
      (Object.assign(s, { title: l, date: y, time: g ? g.slice(11, 16) : "", duration: c, attendees: f }),
      Array.isArray(o.invitees) && (s.invitees = o.invitees.slice(0, 80)),
      o.agenda !== void 0 && (s.agenda = o.agenda),
      await U(a, "meet:" + n, s, 400 * 86400)),
    await Q(a, f, {
      kind: "rapat",
      title: `\u{1F501} Jadwal diubah: ${l}`,
      body: `${y}${g ? " pukul " + g.slice(11, 16) + " WIB" : " (sepanjang hari)"} \xB7 oleh ${u.name}`,
      link: "#/rapat",
      exclude: u.email,
    }).catch(() => {}),
    (r.event = Ti(b, t, s)),
    r
  );
}
async function us(a, e, i, t, n, s, u) {
  let o = { warnings: [] };
  if ((await e.deleteEvent(t, n), (o.calendar = !0), s?.zoomId))
    try {
      o.zoom = await Nn(a, s.zoomId);
    } catch (r) {
      o.warnings.push(r.message);
    }
  if (s?.notulensiId)
    try {
      let r = await i.getDataSource(Ee),
        m = await i.getPage(s.notulensiId),
        l = J(m),
        w = Object.entries(r.properties).find(([, d]) => d.type === "title")[0],
        y = {};
      (/^\[DIBATALKAN\]/.test(l.title) || (y[w] = "[DIBATALKAN] " + l.title),
        r.properties.Keterangan &&
          (y.Keterangan =
            `DIBATALKAN oleh ${u.name} pada ${ua()} WIB.
` + (l.props.Keterangan || "")),
        await i.updatePage(s.notulensiId, Z(r.properties, y)),
        (o.notulensi = "ditandai dibatalkan"));
    } catch (r) {
      o.warnings.push("Notulensi: " + r.message);
    }
  return (
    s?.attendees?.length &&
      (await Q(a, s.attendees, {
        kind: "rapat",
        title: `\u274C Dibatalkan: ${s.title || "rapat"}`,
        body: `Dibatalkan oleh ${u.name}`,
        link: "#/rapat",
        exclude: u.email,
      }).catch(() => {})),
    a.MC_KV &&
      (await a.MC_KV.put("meet:" + n, JSON.stringify({ ...(s || {}), cancelled: ua() }), {
        expirationTtl: 30 * 86400,
      })),
    o
  );
}
async function st(a, e) {
  let i = Object.values(e.properties).find((n) => n.type === "title"),
    { results: t } = await a.query(Ne, {
      all: !0,
      filter: { property: i.id, title: { contains: ni } },
      sorts: [{ timestamp: "created_time", direction: "descending" }],
    });
  return t.map(J).map((n) => {
    let s = n.title.match(/Monthly Report (\S+) (\d{4})/),
      u = s ? ps.findIndex((l) => l === s[1]) : -1,
      o =
        u >= 0
          ? `${s[2]}-${String(u + 1).padStart(2, "0")}`
          : String(n.props["Tanggal Laporan"]?.start || n.created).slice(0, 7),
      r = (n.title.split(" \u2014 ")[1] || "").trim(),
      m =
        ee.find((l) => l.name === r)?.key ||
        ee.find((l) => (Fe[l.key]?.weekly || []).some((w) => (n.props.Divisi || []).includes(w)))?.key ||
        null;
    return { ...n, month: o, divKey: m };
  });
}
async function gs(a) {
  let e = await a.getDataSource(Ne),
    i = Te().slice(0, 7),
    t = await st(a, e);
  return {
    month: i,
    label: ha(i),
    missing: ee.filter((n) => !t.some((s) => s.month === i && s.divKey === n.key)).map((n) => n.key),
  };
}
var ne = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Wr = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  ks = () => new Date().toISOString();
async function bs(a, e, i) {
  if (!a.MC_KV || !e || !/^https:\/\//.test(i || "")) return;
  let t = await M(a, "photos", {});
  t[ne(e)] !== i && ((t[ne(e)] = i), await U(a, "photos", t));
}
async function hs(a, e, i) {
  let t = await M(a, "photos", {}),
    n = await e.listUsers().catch(() => []),
    s = Object.fromEntries(n.filter((r) => r.avatar_url).map((r) => [r.id, r.avatar_url])),
    u = Object.fromEntries(
      n.filter((r) => r.avatar_url && r.person?.email).map((r) => [ne(r.person.email), r.avatar_url]),
    ),
    o = {};
  for (let r of i) {
    let m = t[ne(r.email)] || (r.notionId && s[r.notionId]) || u[ne(r.notionEmail || r.email)] || "";
    m && (o[r.id] = m);
  }
  return o;
}
var Hr = {
  phases: [
    {
      key: "Inisiasi",
      goal: "Tujuan, ruang lingkup & tim jelas",
      out: [
        "Project charter (tujuan, sasaran terukur, ruang lingkup)",
        "Penetapan Project Lead & tim",
        "Kick-off meeting",
      ],
    },
    {
      key: "Perencanaan",
      goal: "Rencana kerja yang bisa dieksekusi",
      out: [
        "Work Breakdown (daftar tugas per fase)",
        "Timeline & milestone",
        "Pembagian peran (RACI)",
        "Anggaran & kebutuhan sumber daya",
        "Daftar risiko & mitigasi",
      ],
    },
    {
      key: "Pelaksanaan",
      goal: "Tugas dikerjakan sesuai rencana",
      out: [
        "Pengerjaan tugas sesuai PIC & deadline",
        "Bukti kerja (link file) di setiap tugas",
        "Koordinasi rutin di forum proyek",
      ],
    },
    {
      key: "Monitoring",
      goal: "Progres terpantau & kendala cepat ditangani",
      out: [
        "Laporan progres mingguan setiap Jumat",
        "Weekly sync 30 menit",
        "Eskalasi kendala ke Project Lead \u2264 24 jam",
      ],
    },
    {
      key: "Penutupan",
      goal: "Hasil diserahkan & pelajaran dicatat",
      out: [
        "Serah terima deliverables",
        "Laporan akhir & dokumentasi",
        "Evaluasi / retrospektif",
        "Apresiasi tim",
      ],
    },
  ],
  roles: [
    [
      "Project Lead",
      "Bertanggung jawab atas keberhasilan proyek, menyetujui rencana, memimpin weekly sync, menerima laporan.",
    ],
    [
      "Co-Lead / Koordinator Tim",
      "Membantu Lead, membagi tugas di timnya, memeriksa kualitas hasil (review).",
    ],
    [
      "Anggota / Volunteer",
      "Mengerjakan tugas sesuai PIC & deadline, mengunggah bukti kerja, mengisi laporan mingguan.",
    ],
    [
      "PIC / Koordinator Muamalah Circle",
      "Pembina proyek: memberi arahan, menyetujui anggaran, membuka akses akun & Drive.",
    ],
  ],
  status: [
    ["Belum mulai", "Tugas sudah direncanakan, belum dikerjakan."],
    ["Sedang dikerjakan", "Sedang dikerjakan oleh PIC tugas."],
    ["Review", "Selesai dikerjakan, menunggu pemeriksaan Lead/Co-Lead."],
    ["Selesai", "Sudah diperiksa & memenuhi Definition of Done."],
    ["Terkendala", "Tidak bisa lanjut \u2014 wajib tulis kendala & minta bantuan."],
  ],
  rules: [
    'Satu tugas = satu PIC, satu deadline, satu hasil yang jelas (judul diawali kata kerja, mis. "Desain poster pendaftaran").',
    "Definition of Done: hasil sesuai brief, sudah direview, dan link bukti/file final dilampirkan.",
    "Semua file proyek disimpan di Google Drive proyek dengan format nama: [Proyek]_[Jenis]_[Judul]_[YYYYMMDD].",
    "Laporan progres mingguan diisi setiap Jumat paling lambat 21.00 WIB.",
    "Kendala yang menghambat > 24 jam wajib dieskalasi ke Project Lead / PIC.",
    "Keputusan penting dicatat di notulensi / forum proyek agar seluruh tim tahu.",
  ],
};
async function Ba(a) {
  return a.cached("vol-notion", 120, async () => {
    let e = q.dbs.find((r) => r.key === "team")?.ds,
      [i, t, n] = await Promise.all([
        a.query(q.projects, { all: !0 }).catch(() => ({ results: [] })),
        e ? a.query(e, { all: !0 }).catch(() => ({ results: [] })) : { results: [] },
        a.query(q.taskBoard, { all: !0 }).catch(() => ({ results: [] })),
      ]),
      s = n.results.map(J),
      u = t.results.map(J),
      o = (r) => (r && typeof r == "object" && "start" in r, r);
    return i.results.map(J).map((r) => {
      let m = r.title,
        l = s.filter((d) => d.props.Event === m),
        w = l.filter((d) => /done|selesai/i.test(d.props.Status || "")).length,
        y = o(r.props.Periode) || {};
      return {
        id: r.id,
        source: "notion",
        name: m,
        status: r.props.Status || "",
        format: r.props.Format || "",
        start: String(y.start || "").slice(0, 10),
        end: String(y.end || "").slice(0, 10),
        lead: (r.props["Lead Project"] || []).map((d) => d.name || "").filter(Boolean),
        drive: r.props["Cloud Project"] || "",
        url: r.url,
        team: u
          .filter((d) => d.props.Event === m)
          .map((d) => ({
            id: d.id,
            name: d.title,
            email: String(d.props.Email || "").toLowerCase(),
            role: d.props.Role || "Anggota",
            active: d.props.Status !== "Non Active",
          })),
        tasks: l.map((d) => ({
          id: d.id,
          title: d.title,
          status: d.props.Status || "Not started",
          deadline: String(d.props.Deadline?.start || "").slice(0, 16),
          assignees: (d.props.Assign || []).map((g) => ({ id: g.id, name: g.name || "" })),
          priority: d.props["Skala Prioritas"] || "",
          link: d.props["Link GDrive"] || d.props.Link || "",
        })),
        total: l.length,
        done: w,
        percent: l.length ? Math.round((w / l.length) * 100) : 0,
      };
    });
  });
}
async function ws(a, e, i, t, n, s, u, o, r) {
  let [m, l, w] = o,
    { json: y, deny: d, bad: g, isK: c, loadAccessList: b } = r,
    f = a.method;
  if (m === "photos" && f === "GET") {
    let K = await b(n),
      D = await n.cached("photos-map", 300, () => hs(e, n, K)),
      P = {};
    for (let p of K) D[p.id] && p.name && (P[ne(p.name)] = D[p.id]);
    return y({ photos: D, byName: P });
  }
  if (m === "photos" && f === "PUT") {
    let K = await b(n),
      D = await a.json().catch(() => ({})),
      P = K.find((I) => I.id === D.id);
    (P || g("Anggota tidak ditemukan"),
      !c(t) && ne(P.email) !== ne(t.email) && d("Foto hanya bisa diatur oleh Koordinator atau pemilik akun"));
    let p = String(D.url || "").trim();
    p && !/^https:\/\//.test(p) && g("Link gambar harus diawali https://");
    let S = await M(e, "photos", {});
    return (
      p ? (S[ne(P.email)] = p) : delete S[ne(P.email)],
      await U(e, "photos", S),
      n.clearCache("photos-map"),
      y({ ok: !0 })
    );
  }
  if (m !== "vol") return null;
  let k = await b(n),
    h = await M(e, "vol_cfg", { struktur: [], drives: [], sops: [] }),
    j = (h.struktur || [])
      .filter((K) => /lead|ketua|koordinator/i.test(K.role || ""))
      .map((K) => ne(K.email)),
    v = c(t) || t.level === "PIC" || (t.roles || []).some((K) => /volunteer/i.test(K)),
    E = v || j.includes(ne(t.email)),
    _ = f === "GET" ? {} : await a.json().catch(() => ({}));
  if (!l && f === "GET") {
    let K = await n.cached("photos-map", 300, () => hs(e, n, k)),
      D = Object.fromEntries(k.map((N) => [N.email, N])),
      P = await M(e, "projidx", []),
      p = (await Promise.all(P.map((N) => M(e, "proj:" + N, null)))).filter(Boolean),
      S = (N) => (N.members || []).some((ue) => ne(ue.email) === ne(t.email)),
      I = Object.fromEntries(k.map((N) => [ne(N.email), N.level])),
      C = (N) =>
        N.vol || N.jenis === "relawan" || (N.members || []).some((ue) => I[ne(ue.email)] === "Volunteer"),
      A = p
        .filter((N) => (t.level === "Volunteer" ? S(N) : C(N) && (v || S(N) || t.level === "Pembina")))
        .map((N) => {
          let ue = N.tasks || [],
            na = ue.filter((pe) => /selesai/i.test(pe.status)).length;
          return {
            id: N.id,
            name: N.name,
            goal: N.goal,
            start: N.start,
            end: N.end,
            status: N.status,
            members: (N.members || []).map((pe) => ({
              name: pe.name,
              role: pe.role || "",
              photo: K[D[ne(pe.email)]?.id] || "",
            })),
            total: ue.length,
            done: na,
            percent: ue.length ? Math.round((na / ue.length) * 100) : 0,
            myTasks: ue
              .filter((pe) => ne(pe.assignee) === ne(t.email))
              .map((pe) => ({ ...pe, projectId: N.id, projectName: N.name })),
            isMember: S(N),
          };
        }),
      L = (await Promise.all((await M(e, "vrepidx", [])).slice(-200).map((N) => M(e, "vrep:" + N, null))))
        .filter(Boolean)
        .filter((N) => E || ne(N.email) === ne(t.email))
        .sort((N, ue) => String(ue.created).localeCompare(String(N.created))),
      $ = k
        .filter((N) => N.active && N.level !== "Volunteer")
        .map((N) => ({
          id: N.id,
          name: N.name,
          level: N.level,
          divisi: N.divisi,
          jabatan: N.jabatan,
          email: v ? N.email : void 0,
          photo: K[N.id] || "",
        })),
      O = k.filter((N) => N.active && N.level === "Volunteer"),
      B = (h.struktur || []).map((N) => {
        let ue = D[ne(N.email)];
        return {
          ...N,
          email: v ? N.email : void 0,
          name: N.name || ue?.name || N.email,
          photo: (ue && K[ue.id]) || "",
        };
      }),
      G = t.notionId || k.find((N) => ne(N.email) === ne(t.email))?.notionId || "",
      H = (await Ba(n).catch(() => []))
        .map((N) => {
          let ue = N.team.some((pe) => pe.email && [ne(t.email), ne(t.notionEmail)].includes(pe.email)),
            na = G && N.tasks.some((pe) => pe.assignees.some((kt) => kt.id === G));
          return {
            ...N,
            isMember: !!(ue || na),
            team: N.team.map((pe) => ({
              ...pe,
              email: v ? pe.email : void 0,
              photo: K[D[pe.email]?.id] || "",
            })),
          };
        })
        .filter((N) => v || t.level === "Pembina" || N.isMember);
    return y({
      notionProjects: H,
      me: { name: t.name, level: t.level, divisi: t.divisi, picture: t.picture || "" },
      isManager: v,
      isLead: E,
      projects: A,
      allProjects: v
        ? p.map((N) => ({
            id: N.id,
            name: N.name,
            vol: C(N),
            jenis: N.jenis || "internal",
            members: (N.members || []).length,
          }))
        : [],
      reports: L,
      pengurus: $,
      volStruktur: B,
      volunteers: O.map((N) => ({
        id: N.id,
        name: N.name,
        jabatan: N.jabatan,
        email: v ? N.email : void 0,
        photo: K[N.id] || "",
      })),
      drives: [
        ...(h.drives || []).filter((N) => v || !N.project || A.some((ue) => ue.id === N.project)),
        ...H.filter((N) => /^https:\/\/(drive|docs)\.google\.com\//.test(N.drive)).map((N) => ({
          title: "Drive " + N.name,
          url: N.drive,
          project: "",
          note: "Cloud Project (Notion)",
          auto: !0,
        })),
      ],
      sops: (h.sops || []).filter(
        (N) => v || !N.for || N.for === "all" || ne(N.for) === ne(t.divisi) || ne(N.for) === ne(t.email),
      ),
      standard: Hr,
    });
  }
  if (l === "cfg" && f === "PUT") {
    v || d("Pengaturan Ruang Volunteer oleh Koordinator / PIC");
    let K = (P, p, S) =>
        (Array.isArray(P) ? P : [])
          .slice(0, S)
          .map((I) =>
            Object.fromEntries(p.map((C) => [C, String(I?.[C] || "").slice(0, C === "content" ? 4e3 : 300)])),
          ),
      D = {
        struktur: K(_.struktur ?? h.struktur, ["email", "name", "role", "team"], 150).filter(
          (P) => P.email || P.name,
        ),
        drives: K(_.drives ?? h.drives, ["title", "url", "project", "note"], 60).filter((P) =>
          /^https:\/\/(drive|docs)\.google\.com\//.test(P.url),
        ),
        sops: K(_.sops ?? h.sops, ["title", "url", "content", "for"], 80).filter((P) => P.title),
      };
    return (await U(e, "vol_cfg", D), y({ ok: !0, cfg: D }));
  }
  if (l === "project" && w && f === "POST") {
    let K = await M(e, "proj:" + w, null);
    return (
      K || g("Proyek tidak ditemukan"),
      !c(t) && ne(K.owner) !== ne(t.email) && !v && d("Hanya pembuat proyek / Koordinator"),
      (K.vol = !!_.on),
      await U(e, "proj:" + K.id, K),
      K.vol &&
        (await Q(
          e,
          (K.members || []).map((D) => D.email),
          {
            kind: "proyek",
            title: `\u{1F91D} Proyek "${K.name}" masuk Volunteer Project`,
            body: "Lembar kerja & tugas Anda di proyek ini kini tampil di Ruang Volunteer.",
            link: "#/v/project",
            exclude: t.email,
          },
        )),
      y({ ok: !0, vol: K.vol })
    );
  }
  if (l === "report" && f === "POST") {
    let K = {
      id: Wr(),
      email: t.email,
      name: t.name,
      level: t.level,
      project: String(_.project || "").slice(0, 160),
      periode: String(_.periode || "").slice(0, 40),
      done: String(_.done || "").slice(0, 3e3),
      next: String(_.next || "").slice(0, 2e3),
      kendala: String(_.kendala || "").slice(0, 2e3),
      percent: Math.max(0, Math.min(100, Number(_.percent) || 0)),
      link: String(_.link || "").slice(0, 500),
      created: ks(),
    };
    (K.done.trim() || g('Isi bagian "yang sudah dikerjakan"'),
      await U(e, "vrep:" + K.id, K, 400 * 86400),
      await U(e, "vrepidx", [...(await M(e, "vrepidx", [])), K.id].slice(-500), 400 * 86400));
    let D = [
        ...new Set([
          ...j,
          ...k
            .filter((p) => p.active && (p.roles || []).some((S) => /volunteer/i.test(S)))
            .map((p) => p.email),
        ]),
      ],
      P = D.length ? D : k.filter((p) => p.active && p.level === "Koordinator").map((p) => p.email);
    return (
      await Q(e, P, {
        kind: "laporan",
        title: `\u{1F4DD} Laporan volunteer: ${t.name}`,
        body: `${K.project || "Volunteer"} \xB7 ${K.periode} \xB7 progres ${K.percent}%`,
        link: "#/v/laporan",
        exclude: t.email,
      }),
      y({ ok: !0, item: K })
    );
  }
  if (l === "report" && w && f === "PATCH") {
    let K = await M(e, "vrep:" + w, null);
    return (
      K || g("Laporan tidak ditemukan"),
      E || d("Tanggapan laporan oleh PIC / Project Lead"),
      (K.feedback = String(_.feedback || "").slice(0, 1500)),
      (K.feedbackBy = t.name),
      (K.feedbackAt = ks()),
      await U(e, "vrep:" + K.id, K, 400 * 86400),
      await Q(e, [K.email], {
        kind: "laporan",
        title: `\u{1F4AC} Tanggapan laporan dari ${t.name}`,
        body: K.feedback.slice(0, 200),
        link: "#/v/laporan",
      }),
      y({ ok: !0, item: K })
    );
  }
  return null;
}
var rt = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Ut = () => new Date().toISOString(),
  Zr = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  fe = (a, e) =>
    String(a ?? "")
      .trim()
      .slice(0, e),
  Yr = (() => {
    let a = [];
    for (let [e, i, t] of xa) {
      let n = e.replace(/^\d+\.\s*/, ""),
        s = a.find((u) => u[0] === n);
      (s || a.push((s = [n, []])), s[1].push(`${t} (${i})`));
    }
    return a;
  })();
async function Si(a) {
  let e = await M(a, "proj_tpl", null);
  return { kegiatan: e?.kegiatan?.length ? e.kegiatan : Yr, by: e?.by || "", at: e?.at || "" };
}
async function Xr(a) {
  return (await M(a, "lp_ops", [])).map(rt);
}
async function Vt(a, e, i) {
  return i(e) || (e.level === "PIC" && e.divKey === "multimedia") || (await Xr(a)).includes(rt(e.email));
}
async function Qr(a, e) {
  let i = await M(a, "projidx", []),
    t = (await Promise.all(i.map((s) => M(a, "proj:" + s, null)))).filter(Boolean),
    n = await Ba(e).catch(() => []);
  return [
    {
      key: "smc",
      title: "Smart Muamalah Class",
      text: "Kelas belajar fikih muamalah yang terstruktur, dari akad dasar hingga praktik bisnis syariah.",
      date: "",
      status: "berjalan",
      icon: "\u{1F393}",
      src: "Program (Database Kajian)",
    },
    ...t.map((s) => ({
      key: "web:" + s.id,
      title: s.name,
      text: fe(s.goal, 400),
      date: s.start || "",
      status: s.status === "Selesai" ? "selesai" : "berjalan",
      icon: s.jenis === "relawan" ? "\u{1F64B}" : "\u{1F91D}",
      src: "Proyek website",
    })),
    ...n.map((s) => ({
      key: "notion:" + s.id,
      title: s.name,
      text: s.format ? "Program " + s.format : "",
      date: s.start || "",
      status: /done|selesai/i.test(s.status)
        ? "selesai"
        : /progress|jalan/i.test(s.status)
          ? "berjalan"
          : "segera",
      icon: "\u{1F4D2}",
      src: "Proyek Notion",
    })),
  ];
}
async function ys(a) {
  return ((await M(a, "lp_proj", { items: [] })).items || [])
    .filter((i) => i.show && i.title)
    .sort(
      (i, t) =>
        (i.order ?? 99) - (t.order ?? 99) || String(i.date || "9").localeCompare(String(t.date || "9")),
    )
    .slice(0, 12)
    .map((i) => ({
      icon: fe(i.icon, 8) || "\u2728",
      title: fe(i.title, 80),
      text: fe(i.text, 400),
      status: i.status === "segera" ? "segera" : "berjalan",
      link: /^https?:\/\//.test(i.link || "") ? fe(i.link, 300) : "",
      date: fe(i.date, 10),
      fromProject: !0,
    }));
}
async function Ss(a, e, i, t) {
  let n = a.headers.get("CF-Connecting-IP") || "x",
    s = await a.json().catch(() => ({})),
    u = (f, k = 200) =>
      new Response(JSON.stringify(f), { status: k, headers: { "Content-Type": "application/json" } });
  if (s.website) return u({ ok: !0 });
  let o = "daftar_ip:" + n + ":" + new Date().toISOString().slice(0, 10),
    r = Number((await e.MC_KV?.get(o)) || 0);
  if (r >= 5)
    return u({ error: "Terlalu banyak pendaftaran dari jaringan ini hari ini. Coba lagi besok." }, 429);
  let m = rt(s.email),
    l = rt(s.notionEmail),
    w = fe(s.wa, 30).replace(/[^\d+]/g, ""),
    y = fe(s.name, 120),
    d = (f) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f);
  if (y.length < 3) return u({ error: "Nama lengkap wajib diisi" }, 400);
  if (!d(m)) return u({ error: "Email Google tidak valid" }, 400);
  if (!d(l)) return u({ error: "Email akun Notion wajib diisi dengan benar" }, 400);
  if (w.replace(/\D/g, "").length < 9) return u({ error: "Nomor WhatsApp wajib diisi dengan benar" }, 400);
  let g = s.as === "pengurus" ? "pengurus" : "relawan";
  if (
    (await Promise.all((await M(e, "daftaridx", [])).slice(-300).map((f) => M(e, "daftar:" + f, null))))
      .filter(Boolean)
      .some((f) => f.email === m && f.status === "Menunggu")
  )
    return u({ error: "Email ini sudah terdaftar dan sedang ditinjau Koordinator." }, 400);
  let b = {
    id: Zr(),
    as: g,
    name: y,
    email: m,
    notionEmail: l,
    wa: w,
    domisili: fe(s.domisili, 80),
    divisi: fe(s.divisi, 80),
    pekerjaan: fe(s.pekerjaan, 120),
    skill: fe(s.skill, 600),
    motivasi: fe(s.motivasi, 1200),
    status: "Menunggu",
    created: Ut(),
  };
  (await U(e, "daftar:" + b.id, b),
    await U(e, "daftaridx", [...(await M(e, "daftaridx", [])), b.id].slice(-500)),
    await e.MC_KV?.put(o, String(r + 1), { expirationTtl: 9e4 }));
  try {
    let k = (await t(i)).filter((h) => h.active && h.level === "Koordinator").map((h) => h.email);
    await Q(e, k, {
      kind: "akun",
      title: `\u{1F64B} Pendaftaran ${g} baru: ${y}`,
      body: `${m} \xB7 WA ${w}${b.divisi ? " \xB7 minat " + b.divisi : ""}`,
      link: "#/pendaftaran",
    });
  } catch {}
  return u({ ok: !0 });
}
async function Ps(a, e, i, t, n, s) {
  let [u, o, r] = n,
    { json: m, deny: l, bad: w, isK: y } = s,
    d = a.method,
    g = d === "GET" ? {} : await a.json().catch(() => ({}));
  if (u === "proj-tpl") {
    if (d === "GET") return m(await Si(e));
    if (d === "PUT") {
      !y(i) &&
        !(i.level === "PIC" && i.divKey === "program") &&
        l("Template SOP diatur Koordinator / PIC Program");
      let c = (Array.isArray(g.kegiatan) ? g.kegiatan : [])
        .map(([b, f]) => [
          fe(b, 40),
          (Array.isArray(f) ? f : [])
            .map((k) => fe(k, 160))
            .filter(Boolean)
            .slice(0, 40),
        ])
        .filter(([b, f]) => b && f.length)
        .slice(0, 8);
      return (
        c.length || w("Isi minimal satu tahap dengan satu tugas"),
        await U(e, "proj_tpl", { kegiatan: c, by: i.name, at: Ut() }),
        m({ ok: !0 })
      );
    }
  }
  if (u === "lpproj") {
    if (
      ((await Vt(e, i, y)) || l("Pengaturan program landing page oleh Koordinator / operator landing page"),
      d === "GET")
    ) {
      let c = await M(e, "lp_proj", { items: [] }),
        f = (await Qr(e, t)).map((k) => ({
          ...k,
          ...(c.items || []).find((h) => h.key === k.key),
          src: k.src,
          base: k.title,
        }));
      return m({ items: f, ops: y(i) ? await M(e, "lp_ops", []) : null, isK: y(i) });
    }
    if (d === "PUT") {
      let c = (Array.isArray(g.items) ? g.items : [])
        .slice(0, 80)
        .map((b, f) => ({
          key: fe(b.key, 80),
          show: !!b.show,
          order: Number(b.order ?? f),
          icon: fe(b.icon, 8),
          title: fe(b.title, 80),
          text: fe(b.text, 400),
          date: /^\d{4}-\d{2}-\d{2}$/.test(b.date || "") ? b.date : "",
          status: ["berjalan", "segera", "selesai"].includes(b.status) ? b.status : "berjalan",
          link: /^https?:\/\//.test(b.link || "") ? fe(b.link, 300) : "",
        }));
      return (
        await U(e, "lp_proj", { items: c, by: i.name, at: Ut() }),
        y(i) &&
          Array.isArray(g.ops) &&
          (await U(
            e,
            "lp_ops",
            g.ops
              .map(rt)
              .filter((b) => b.includes("@"))
              .slice(0, 20),
          )),
        await e.MC_KV?.delete("landing_cache_v2"),
        js(),
        m({ ok: !0 })
      );
    }
  }
  if (u === "daftar") {
    if ((y(i) || l("Pendaftaran anggota ditinjau Koordinator"), !o && d === "GET")) {
      let c = (
        await Promise.all((await M(e, "daftaridx", [])).slice(-300).map((b) => M(e, "daftar:" + b, null)))
      ).filter(Boolean);
      return m({ items: c.sort((b, f) => String(f.created).localeCompare(String(b.created))) });
    }
    if (o && r === "decide" && d === "POST") {
      let c = await M(e, "daftar:" + o, null);
      (c || w("Pendaftaran tidak ditemukan"),
        c.status !== "Menunggu" && w("Pendaftaran ini sudah diputuskan"));
      let b = fe(g.reason, 1e3);
      return (
        b.length < 5 && w(g.approve ? "Tulis alasan / catatan persetujuan" : "Tulis alasan penolakan"),
        Object.assign(c, {
          status: g.approve ? "Diterima" : "Ditolak",
          reason: b,
          decidedBy: i.name,
          decidedAt: Ut(),
        }),
        await U(e, "daftar:" + c.id, c),
        m({ ok: !0, item: c })
      );
    }
  }
  return null;
}
var Gt = "landing_cache_v2",
  ma = "landing_cfg",
  vs = 30 * 60,
  Ia = null;
function js() {
  Ia = null;
}
var Ki = {
  hero: {
    eyebrow: "Komunitas belajar mu'amalah",
    title: "Hidup berekonomi sesuai tuntunan Islam,",
    words: ["belajar bersama", "berbisnis syar'i", "bertumbuh berkah", "berdakwah muamalah"],
    lead: Ue.about,
  },
  about: Ue.about,
  visi: Ue.visi,
  misi: Ue.misi,
  programs: [
    {
      icon: "\u{1F393}",
      title: "Smart Muamalah Class",
      text: "Kelas belajar fikih muamalah yang terstruktur, dari akad dasar hingga praktik bisnis syariah.",
      status: "berjalan",
      link: "",
    },
    {
      icon: "\u{1F399}\uFE0F",
      title: "MC Talks",
      text: "Bincang inspiratif bersama praktisi dan asatidz seputar ekonomi & bisnis Islam.",
      status: "berjalan",
      link: "",
    },
    {
      icon: "\u{1F4BC}",
      title: "Muamalah Business Lab",
      text: "Ruang diskusi dan praktik bisnis sesuai syariah bagi pelaku usaha.",
      status: "segera",
      link: "",
    },
    {
      icon: "\u{1F319}",
      title: "Ramadhan Series",
      text: "Rangkaian kajian spesial bulan Ramadhan.",
      status: "segera",
      link: "",
    },
  ],
  stats: [
    { label: "Event terlaksana", source: "events", value: "" },
    { label: "Program berjalan", source: "programs", value: "" },
    { label: "Pengurus & volunteer aktif", source: "pengurus", value: "" },
    { label: "Video kajian di YouTube", source: "videos", value: "" },
  ],
  news: [],
  youtube: Ue.youtube,
  maxVideos: 6,
  memberSheet: "",
  memberForm: "",
  internalNote: "",
  extraPhotos: [],
  contact: Ue.contact,
  join: Ue.join,
  sections: { pengurus: !0, jadwal: !0, kabar: !0, dokumentasi: !0, video: !0 },
};
async function Ci(a) {
  let e = a.MC_KV ? JSON.parse((await a.MC_KV.get(ma)) || "{}") : {},
    i = Ki;
  return {
    ...i,
    ...e,
    hero: { ...i.hero, ...(e.hero || {}) },
    contact: { ...i.contact, ...(e.contact || {}) },
    sections: { ...i.sections, ...(e.sections || {}) },
    programs: Array.isArray(e.programs) ? e.programs : i.programs,
    stats: (Array.isArray(e.stats) && e.stats.length ? e.stats : i.stats).map((t) =>
      t.source === "members" && /^member (terdaftar|aktif)$/i.test(t.label) && !e.statsV19
        ? { ...t, source: "pengurus", label: "Pengurus & volunteer aktif" }
        : t,
    ),
    news: Array.isArray(e.news) ? e.news : i.news,
  };
}
async function Ts(a, e) {
  if (!a.MC_KV) throw new Error("KV belum dipasang");
  let i = (s, u = 300) => String(s ?? "").slice(0, u),
    t = JSON.parse((await a.MC_KV.get(ma)) || "{}"),
    n = {
      ...t,
      hero: {
        eyebrow: i(e.hero?.eyebrow, 80),
        title: i(e.hero?.title, 140),
        words: (e.hero?.words || [])
          .map((s) => i(s, 40))
          .filter(Boolean)
          .slice(0, 8),
        lead: i(e.hero?.lead, 600),
      },
      about: i(e.about, 1200),
      visi: i(e.visi, 300),
      misi: (e.misi || [])
        .map((s) => i(s, 300))
        .filter(Boolean)
        .slice(0, 10),
      programs: (e.programs || [])
        .slice(0, 12)
        .map((s) => ({
          icon: i(s.icon, 8) || "\u2728",
          title: i(s.title, 80),
          text: i(s.text, 400),
          status: s.status === "segera" ? "segera" : "berjalan",
          link: /^https?:\/\//.test(s.link || "") ? i(s.link, 300) : "",
        }))
        .filter((s) => s.title),
      stats: (e.stats || [])
        .slice(0, 4)
        .map((s) => ({
          label: i(s.label, 40),
          source: ["events", "programs", "members", "pengurus", "videos", "manual"].includes(s.source)
            ? s.source
            : "manual",
          value: i(s.value, 20),
        })),
      news: (e.news || [])
        .slice(0, 12)
        .map((s) => ({
          title: i(s.title, 120),
          text: i(s.text, 600),
          date: i(s.date, 10),
          link: /^https?:\/\//.test(s.link || "") ? i(s.link, 300) : "",
        }))
        .filter((s) => s.title),
      youtube: i(e.youtube, 200),
      maxVideos: Math.max(0, Math.min(12, Number(e.maxVideos) || 6)),
      memberSheet: i(e.memberSheet, 300),
      memberForm: i(e.memberForm, 300),
      internalNote: i(e.internalNote, 500),
      extraPhotos: (e.extraPhotos || [])
        .map((s) => i(s, 300))
        .filter(Boolean)
        .slice(0, 40),
      contact: {
        whatsapp: i(e.contact?.whatsapp, 20).replace(/\D/g, ""),
        whatsappLabel: i(e.contact?.whatsappLabel, 40),
        instagram: i(e.contact?.instagram, 200),
        instagramLabel: i(e.contact?.instagramLabel, 60),
        tiktok: i(e.contact?.tiktok, 200),
        threads: i(e.contact?.threads, 200),
        facebook: i(e.contact?.facebook, 200),
      },
      statsV19: !0,
      join: i(e.join, 300),
      sections: {
        pengurus: e.sections?.pengurus !== !1,
        jadwal: e.sections?.jadwal !== !1,
        kabar: e.sections?.kabar !== !1,
        dokumentasi: e.sections?.dokumentasi !== !1,
        video: e.sections?.video !== !1,
      },
    };
  return (
    n.youtube !== t.youtube && delete n.channelId,
    (n.memberSheet !== t.memberSheet || n.memberForm !== t.memberForm) &&
      (delete n.memberSheetAuto, delete n.memberSheetName, delete n.memberInfo),
    await a.MC_KV.put(ma, JSON.stringify(n)),
    await qr(a),
    n
  );
}
async function qr(a) {
  ((Ia = null),
    a.MC_KV?.delete
      ? await a.MC_KV.delete(Gt).catch(() => {})
      : a.MC_KV && (await a.MC_KV.put(Gt, "", { expirationTtl: 60 }).catch(() => {})));
}
var Ai = (a) =>
    [...String(a).matchAll(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([A-Za-z0-9_-]{20,})/g)].map(
      (e) => e[1],
    ),
  eo = (a) =>
    (String(a).match(/youtube\.com\/(@[A-Za-z0-9._-]+|channel\/UC[A-Za-z0-9_-]{22})/) || [])[1] || null;
var ao = (a) =>
  a
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
async function to(a, e) {
  let i = [],
    t = async (n, s) => {
      let u = await a.getChildren(n).catch(() => []);
      for (let o of u) {
        let r = o[o.type] || {};
        for (let m of r.rich_text || []) i.push(m.plain_text || "", m.href || "");
        (r.url && i.push(r.url), o.has_children && s < 2 && (await t(o.id, s + 1)));
      }
    };
  return (
    await t(e, 0),
    i.join(`
`)
  );
}
async function _i(a) {
  if (!a) return null;
  let e = String(a).match(/UC[A-Za-z0-9_-]{22}/);
  if (e) return e[0];
  let i = (String(a).match(/@[A-Za-z0-9._-]+/) || [])[0];
  if (!i) return null;
  let n = await (
    await fetch(`https://www.youtube.com/${i}?ucbcb=1`, {
      headers: {
        "Accept-Language": "id,en;q=0.8",
        Cookie: "CONSENT=YES+cb; SOCS=CAI",
        "User-Agent": "Mozilla/5.0 (compatible; MuamalahCircleMIS/1.0)",
      },
    })
  ).text();
  return (
    (n.match(/"(?:channelId|externalId)":"(UC[A-Za-z0-9_-]{22})"/) ||
      n.match(/channel\/(UC[A-Za-z0-9_-]{22})/) ||
      [])[1] || null
  );
}
async function Ii(a) {
  let e = await fetch(a);
  return e.ok
    ? [...(await e.text()).matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
        .map(([, t]) => ({
          id: (t.match(/<yt:videoId>([^<]+)/) || [])[1],
          title: ao((t.match(/<title>([^<]*)/) || [])[1] || ""),
          published: (t.match(/<published>([^<]+)/) || [])[1] || "",
          link: (t.match(/<link[^>]+href="([^"]+)"/) || [])[1] || "",
        }))
        .filter((t) => t.id && !/\/shorts\//.test(t.link))
    : [];
}
async function io(a) {
  if (!a) return [];
  let e = a.slice(2),
    [i, t] = await Promise.all([
      Ii(`https://www.youtube.com/feeds/videos.xml?playlist_id=UULF${e}`).catch(() => []),
      Ii(`https://www.youtube.com/feeds/videos.xml?playlist_id=UULV${e}`).catch(() => []),
    ]),
    n = [...i.map((u) => ({ ...u, kind: "video" })), ...t.map((u) => ({ ...u, kind: "live" }))];
  n.length ||
    (n = (await Ii(`https://www.youtube.com/feeds/videos.xml?channel_id=${a}`).catch(() => [])).map((u) => ({
      ...u,
      kind: "video",
    })));
  let s = new Set();
  return n
    .filter((u) => !s.has(u.id) && s.add(u.id))
    .sort((u, o) => String(o.published).localeCompare(String(u.published)));
}
function no(a) {
  let e = [],
    i = [],
    t = "",
    n = !1;
  for (let s = 0; s < a.length; s++) {
    let u = a[s];
    n
      ? u === '"' && a[s + 1] === '"'
        ? ((t += '"'), s++)
        : u === '"'
          ? (n = !1)
          : (t += u)
      : u === '"'
        ? (n = !0)
        : u === ","
          ? (i.push(t), (t = ""))
          : u ===
                `
` || u === "\r"
            ? (u === "\r" &&
                a[s + 1] ===
                  `
` &&
                s++,
              i.push(t),
              e.push(i),
              (i = []),
              (t = ""))
            : (t += u);
  }
  return ((t || i.length) && (i.push(t), e.push(i)), e.filter((s) => s.some((u) => String(u).trim())));
}
function so(a) {
  let e = no(a);
  if (e.length < 2) return { total: 0, active: 0 };
  let i = e[0].map((m) => String(m).toLowerCase()),
    t = i.findIndex((m) => /e-?mail/.test(m)),
    n = i.findIndex((m) => /whats|nomor|no\.? ?hp|telepon|phone|\bwa\b/.test(m)),
    s = i.findIndex((m) => /^status|aktif|keaktifan/.test(m)),
    u = new Set(),
    o = 0,
    r = 0;
  for (let m of e.slice(1)) {
    let l =
      (t >= 0 &&
        String(m[t] || "")
          .trim()
          .toLowerCase()) ||
      (n >= 0 &&
        String(m[n] || "")
          .replace(/\D/g, "")
          .replace(/^62/, "0")) ||
      m.join("|");
    if (u.has(l)) continue;
    (u.add(l), o++);
    let w = s >= 0 ? String(m[s] || "").toLowerCase() : "";
    (s < 0 || !w.trim() || (/aktif|ya|active|yes/.test(w) && !/tidak|non|keluar|nonaktif/.test(w))) && r++;
  }
  return { total: o, active: r };
}
async function ro(a, e, i) {
  if (!e || !(await e.connected().catch(() => !1))) return null;
  let t = (String(i.memberSheet || "").match(/[-\w]{25,}/) || [])[0] || i.memberSheetAuto || null,
    n = (String(i.memberForm || "").match(/\/forms\/d\/(?!e\/)([-\w]{25,})/) || [])[1];
  if (!i.memberSheet && n)
    try {
      let o = await e.forms("forms/" + n);
      if (o.linkedSheetId) t = o.linkedSheetId;
      else {
        let r = 0,
          m = "";
        for (let l = 0; l < 10; l++) {
          let w = await e.forms(`forms/${n}/responses?pageSize=5000${m ? "&pageToken=" + m : ""}`);
          if (((r += (w.responses || []).length), !w.nextPageToken)) break;
          m = w.nextPageToken;
        }
        return r;
      }
    } catch {}
  if (!t) {
    let o = await e
        .driveSearch(
          "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false and (name contains 'WAG' or name contains 'Join' or name contains 'join' or name contains 'Gabung') ",
        )
        .catch(() => ({ files: [] })),
      r = (o.files || []).find((m) => /muamalah/i.test(m.name)) || (o.files || [])[0];
    if (!r) return null;
    if (((t = r.id), a.MC_KV)) {
      let m = JSON.parse((await a.MC_KV.get(ma)) || "{}");
      await a.MC_KV.put(ma, JSON.stringify({ ...m, memberSheetAuto: t, memberSheetName: r.name }));
    }
  }
  let s = await e.exportCsv(t),
    u = so(s);
  if (a.MC_KV) {
    let o = JSON.parse((await a.MC_KV.get(ma)) || "{}");
    await a.MC_KV.put(ma, JSON.stringify({ ...o, memberInfo: { ...u, at: new Date().toISOString() } }));
  }
  return u.active;
}
async function oo(a, e, i) {
  let t = await Ci(a),
    n = [...Ue.photos],
    s = t.youtube || Ue.youtube;
  try {
    let b = await to(e, Ue.bahanPage),
      f = [...new Set(Ai(b))];
    (f.length && (n = f), t.youtube || (s = eo(b) || s));
  } catch {}
  n = [
    ...new Set([
      ...n,
      ...t.extraPhotos
        .flatMap((b) => (Ai(b).length ? Ai(b) : [b]))
        .filter((b) => /^[A-Za-z0-9_-]{20,}$/.test(b)),
    ]),
  ];
  let u = t.channelId || null,
    o = [];
  try {
    if (!u && ((u = await _i(s)), u && a.MC_KV)) {
      let b = JSON.parse((await a.MC_KV.get(ma)) || "{}");
      await a.MC_KV.put(ma, JSON.stringify({ ...b, channelId: u }));
    }
    o = await io(u);
  } catch {}
  let r = new Date(Date.now() + 7 * 36e5 - 3 * 36e5).toISOString().slice(0, 10),
    m = [],
    l = 0,
    w = new Set();
  try {
    let f = (await e.getDataSource(ce)).properties["Tanggal Kajian"],
      { results: k } = await e.query(ce, {
        all: !0,
        sorts: f ? [{ property: f.id, direction: "ascending" }] : void 0,
      });
    for (let h of k.map(J))
      if (h.props["Status Pelaksanaan"] === "Done") {
        l++;
        for (let j of h.props.Tema || []) w.add(j);
      } else
        String(h.props["Tanggal Kajian"]?.start || "") >= r &&
          m.push({
            title: h.title,
            date: h.props["Tanggal Kajian"]?.start || null,
            pemateri: h.props.Pemateri || "",
            tema: h.props.Tema || [],
            mode: h.props["Mode Kajian"] || [],
            lokasi: h.props.Lokasi || [],
            jenis: (h.props.Tema || []).includes("Smart Muamalah Class") ? "Smart Muamalah Class" : "Kajian",
          });
  } catch {}
  try {
    let { results: b } = await e.query(Ce, { all: !0 });
    for (let f of b.map(J))
      f.props.Status !== "Selesai" &&
        f.props.Status !== "Dibatalkan" &&
        String(f.props.Tanggal?.start || "") >= r &&
        (m.find(
          (h) =>
            h.title.toLowerCase() === f.title.toLowerCase() &&
            String(h.date).slice(0, 10) === String(f.props.Tanggal?.start).slice(0, 10),
        ) ||
          m.push({
            title: f.title,
            date: f.props.Tanggal?.start || null,
            pemateri: f.props.Pemateri || "",
            tema: f.props.Jenis ? [f.props.Jenis] : [],
            mode: [],
            lokasi: f.props["Platform / Lokasi"] ? [f.props["Platform / Lokasi"]] : [],
            jenis: f.props.Jenis || "Kegiatan",
          }));
  } catch {}
  m = m.sort((b, f) => String(b.date).localeCompare(String(f.date))).slice(0, 8);
  let y = null;
  t.stats.some((b) => b.source === "members") && (y = await ro(a, i, t).catch(() => null));
  let d = null;
  try {
    let { results: b } = await e.query(Pe, { all: !0 });
    d = b.map(J).filter((f) => f.props.Aktif !== !1 && String(f.props.Email || "").includes("@")).length;
  } catch {}
  let g = {
      events: l,
      programs: w.size || t.programs.filter((b) => b.status === "berjalan").length,
      programNames: [...w],
      members: y,
      pengurus: d,
      videos: o.length,
    },
    c = t.stats.map((b) => ({
      label: b.label,
      value: b.source === "manual" || b.value !== "" ? b.value : (g[b.source] ?? ""),
    }));
  return {
    at: new Date().toISOString(),
    hero: t.hero,
    about: t.about,
    visi: t.visi,
    misi: t.misi,
    programs: await (async () => {
      let b = await ys(a).catch(() => []),
        f = new Set(b.map((k) => k.title.toLowerCase()));
      return [...b, ...t.programs.filter((k) => !f.has(String(k.title).toLowerCase()))];
    })(),
    news: t.news.slice().sort((b, f) => String(f.date).localeCompare(String(b.date))),
    sections: t.sections,
    contact: t.contact,
    join: t.join,
    memberForm: /^https?:\/\//.test(t.memberForm || "") ? t.memberForm : "",
    internalNote: t.internalNote || "",
    youtube: {
      handle: String(s || "").startsWith("@") ? s : null,
      channelId: u,
      url: u ? `https://www.youtube.com/channel/${u}` : `https://www.youtube.com/${s || Ue.youtube}`,
    },
    photos: n.slice(0, 40),
    videos: o.slice(0, t.maxVideos),
    upcoming: m,
    stats: c,
    auto: g,
  };
}
async function ot(a, e, { fresh: i = !1, google: t = null } = {}) {
  if (!i && Ia && Date.now() - Ia.t < vs * 1e3) return Ia.v;
  if (!i && a.MC_KV) {
    let s = await a.MC_KV.get(Gt);
    if (s && s.length > 2) {
      let u = JSON.parse(s);
      return ((Ia = { t: Date.now(), v: u }), u);
    }
  }
  let n = await oo(a, e, t);
  return (
    (Ia = { t: Date.now(), v: n }),
    a.MC_KV && (await a.MC_KV.put(Gt, JSON.stringify(n), { expirationTtl: vs })),
    n
  );
}
async function Ds(a, e, i, t, n) {
  if (!(await ot(a, e, { google: i })).photos.includes(t))
    return new Response("Tidak ditemukan", { status: 404 });
  let u = typeof caches < "u" ? caches.default : null,
    o = new Request(`https://mc-cache.local/foto/${t}`);
  if (u) {
    let l = await u.match(o).catch(() => null);
    if (l) return l;
  }
  let r = null;
  try {
    let l = await i.fileMeta(t, "id,mimeType,thumbnailLink,size"),
      w = await i.accessToken();
    if (l.thumbnailLink) {
      let y = await fetch(l.thumbnailLink.replace(/=s\d+$/, "=s1400"), {
        headers: { Authorization: "Bearer " + w },
      });
      y.ok && (y.headers.get("Content-Type") || "").startsWith("image/") && (r = y);
    }
    if (!r && String(l.mimeType).startsWith("image/") && Number(l.size || 0) < 12e6) {
      let y = await fetch(`https://www.googleapis.com/drive/v3/files/${t}?alt=media`, {
        headers: { Authorization: "Bearer " + w },
      });
      y.ok && (r = y);
    }
  } catch {}
  if (!r)
    return Response.redirect(`https://drive.google.com/thumbnail?id=${encodeURIComponent(t)}&sz=w1400`, 302);
  let m = new Response(r.body, {
    headers: {
      "Content-Type": r.headers.get("Content-Type") || "image/jpeg",
      "Cache-Control": "public, max-age=604800",
    },
  });
  return (u && n?.waitUntil && n.waitUntil(u.put(o, m.clone()).catch(() => {})), m);
}
var Is = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  zt = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16).replace("T", " "),
  Jt = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
async function Ei(a, e, i, t) {
  let n = String(e.ADMIN_EMAILS || "")
      .split(",")
      .map(Is)
      .filter(Boolean),
    s;
  try {
    s = await i();
  } catch {
    return a;
  }
  let u = s.find((o) => o.email === a.email && o.active);
  return u
    ? {
        ...a,
        name: u.name || a.name,
        level: u.level,
        divisi: u.divisi,
        divKey: t(u.divisi)?.key || null,
        roles: u.roles,
        jabatan: u.jabatan,
        notionId: u.notionId || a.notionId || "",
        notionEmail: u.notionEmail || a.notionEmail || "",
      }
    : n.includes(a.email)
      ? a
      : null;
}
var As = {
    rows: "Database",
    db: "Database",
    tasks: "Tugas",
    divisions: "Tugas divisi",
    pengajuan: "Pengajuan",
    kegiatan: "Kegiatan",
    keuangan: "Keuangan",
    meetings: "Rapat",
    agenda: "Agenda",
    checkin: "Laporan harian",
    anggota: "Anggota",
    kajian: "Kajian",
    "berita-acara": "Berita acara",
    bulanan: "Laporan bulanan",
    feedback: "Feedback",
    calendars: "Pengaturan kalender",
    settings: "Pengaturan",
    drive: "Google Drive",
    upload: "Google Drive",
  },
  lo = new Set(["notif", "prefs", "me", "dashboard"]),
  co = (a) => /^[0-9a-f]{32}$|^[0-9a-f-]{36}$/i.test(String(a || ""));
function Ks(a, e) {
  let [i, t, n] = e;
  if (lo.has(i) || (i === "settings" && t === "refresh")) return null;
  let s = a === "DELETE" ? "Hapus" : a === "PATCH" ? "Ubah" : "Tambah",
    u = "";
  n === "restore"
    ? ((s = "Pulihkan"), (u = "Memulihkan data dari Trash"))
    : n === "approve"
      ? ((s = "Persetujuan"), (u = "Menyetujui laporan harian"))
      : i === "pengajuan" && t === "keputusan"
        ? ((s = "Persetujuan"), (u = "Memberi keputusan pengajuan"))
        : i === "pengajuan" && t === "cair"
          ? ((s = "Persetujuan"), (u = "Mencatat pencairan dana"))
          : i === "pengajuan" && t === "revisi"
            ? ((s = "Kirim"), (u = "Mengirim revisi pengajuan"))
            : i === "pengajuan"
              ? ((s = "Kirim"), (u = `Mengajukan ${t}`))
              : i === "checkin" && !t
                ? ((s = "Kirim"), (u = "Check-in harian"))
                : i === "checkin" && t === "out"
                  ? ((s = "Kirim"), (u = "Check-out harian"))
                  : i === "feedback" && a === "POST"
                    ? ((s = "Kirim"), (u = "Mengirim feedback website"))
                    : i === "db" && n === "property"
                      ? ((s = "Pengaturan"), (u = "Menambah kolom database"))
                      : i === "db" && n === "import"
                        ? (u = "Mengimpor data")
                        : i === "db" && n === "rows"
                          ? (u = "Menambah data")
                          : i === "divisions" && n === "tasks"
                            ? (u = `Menambah tugas ${t}`)
                            : i === "tasks" && n === "note"
                              ? (u = "Menambah catatan tugas")
                              : i === "tasks" && n === "upload"
                                ? (u = "Mengunggah lampiran tugas")
                                : i === "tasks"
                                  ? (u = "Mengubah tugas")
                                  : i === "settings" && t === "ops"
                                    ? ((s = "Pengaturan"), (u = "Menjalankan pemeriksaan / cadangan sistem"))
                                    : i === "settings" || i === "calendars"
                                      ? ((s = "Pengaturan"), (u = "Mengubah pengaturan"))
                                      : i === "drive" || i === "upload"
                                        ? (u = "Mengelola file Drive")
                                        : (u = `${s} ${As[i] || i}`);
  let o = [t, n].find(co) || null;
  return { jenis: s, aksi: u, menu: As[i] || i, target: o };
}
async function $i(a, e, i, t) {
  try {
    let n = await e.getDataSource(ra);
    await e.createPage(
      ra,
      Z(n.properties, {
        Aktivitas: t.aksi.slice(0, 180),
        Jenis: t.jenis,
        Menu: t.menu || "",
        Oleh: i?.name || "",
        Email: i?.email || null,
        Level: i?.level || "",
        Divisi: i?.divisi || "",
        Data: t.target ? `https://www.notion.so/${String(t.target).replace(/-/g, "")}` : null,
        Detail: (t.detail || "").slice(0, 1800),
      }),
    );
  } catch (n) {
    console.error("audit", n.message);
  }
}
function Ua() {
  return [
    ...ee.map((a) => ({ name: `To Do ${a.name}`, ds: a.todo })),
    ...ee.map((a) => ({ name: `Jobdesk ${a.name}`, ds: a.jobdesk })),
    { name: "Jurnal Keuangan", ds: $e },
    { name: "Kegiatan Program", ds: Ce },
    { name: "Checklist Kegiatan", ds: be },
    { name: "Database Kajian", ds: ce },
    { name: "Laporan Berita Acara", ds: We },
    { name: "Laporan Weekly & Monthly", ds: Ne },
    { name: "Daily Check In", ds: qe },
    { name: "Notulensi Rapat", ds: Ee },
    { name: "Akses Website", ds: Pe },
    { name: "Feedback Website", ds: Ve },
    { name: "Riwayat Aktivitas", ds: ra },
    { name: "Volunteer Task Board", ds: q.taskBoard },
    { name: "Volunteer Project", ds: q.projects },
  ];
}
var uo = (a) =>
    a == null
      ? ""
      : Array.isArray(a)
        ? a.map((e) => (typeof e == "object" ? e.name || e.url || e.id || "" : e)).join(", ")
        : typeof a == "object"
          ? a.start
            ? a.start + (a.end ? " \u2192 " + a.end : "")
            : a.name || a.url || JSON.stringify(a)
          : typeof a == "boolean"
            ? a
              ? "Ya"
              : "Tidak"
            : String(a),
  po = (a) => (/[",\n\r]/.test(a) ? `"${a.replace(/"/g, '""')}"` : a);
async function mo(a, e, i, t, n, s) {
  let u = await a.getDataSource(t.ds),
    { results: o } = await a.query(t.ds, { all: !0 }),
    r = o.map(J),
    m = Object.entries(u.properties).filter(([, g]) => !["button"].includes(g.type)),
    l = m.find(([, g]) => g.type === "title")?.[0],
    w = [l, ...m.map(([g]) => g).filter((g) => g !== l)].filter((g) => g !== void 0),
    y = [[...w.map((g) => g || "Judul"), "Dibuat", "Diubah", "Link Notion"]];
  for (let g of r)
    y.push([
      ...w.map((c) => (c === l ? g.title : uo(g.props[c]))),
      g.created || "",
      g.edited || "",
      g.url || "",
    ]);
  let d =
    "\uFEFF" +
    y.map((g) => g.map((c) => po(String(c ?? ""))).join(",")).join(`\r
`);
  return (await e.uploadSheet(`${t.name} \u2014 ${n}`, d, i), r.length);
}
async function Oi(a, e, i, { force: t = !1, batch: n = 7 } = {}) {
  if (!a.MC_KV) return { skipped: "KV belum dipasang" };
  if (!(await i.connected().catch(() => !1))) return { skipped: "Akun Google komunitas belum terhubung" };
  let s = Jt().slice(0, 7),
    u = "backup:" + s,
    o = JSON.parse((await a.MC_KV.get(u)) || "null");
  if (o?.finished && !t) return { month: s, finished: !0, folder: o.folderUrl, files: o.done.length };
  if (!o || (t && o.finished)) {
    let m = await i.folderPath(["Cadangan Bulanan", s + (t && o?.finished ? " (ulang " + Jt() + ")" : "")]);
    o = { folderId: m.id, folderUrl: m.url, done: [], errors: [], started: zt(), stamp: Jt() };
  }
  let r = Ua().filter((m) => !o.done.includes(m.name));
  for (let m of r.slice(0, n))
    try {
      let l = await mo(e, i, o.folderId, m, o.stamp);
      (o.done.push(m.name), (o.rows = (o.rows || 0) + l));
    } catch (l) {
      ((o.errors = [
        ...(o.errors || []).filter((w) => !w.startsWith(m.name)),
        `${m.name}: ${String(l.message).slice(0, 120)}`,
      ]),
        o.done.push(m.name));
    }
  return (
    (o.finished = o.done.length >= Ua().length),
    o.finished && (o.finishedAt = zt()),
    await a.MC_KV.put(u, JSON.stringify(o), { expirationTtl: 400 * 86400 }),
    {
      month: s,
      finished: o.finished,
      done: o.done.length,
      total: Ua().length,
      folder: o.folderUrl,
      errors: o.errors || [],
    }
  );
}
async function xi(a, e, i) {
  let t = [],
    n = (r, m, l) => t.push({ name: r, ok: m, msg: l });
  if (
    (n(
      "Cloudflare KV (MC_KV)",
      !!a.MC_KV,
      a.MC_KV ? "Terpasang" : "Belum dipasang \u2014 notifikasi, Google, dan check-in tidak bekerja",
    ),
    a.__pg)
  ) {
    let r = await a.__pg.status();
    n(
      "PostgreSQL",
      r.ok,
      r.ok
        ? `Terhubung (${r.ms} ms, ${r.rows} data${r.migration?.done ? ", migrasi KV selesai" : `, migrasi KV berjalan: ${r.migration?.copied || 0} tersalin`})`
        : "Gagal: " + r.error + " \u2014 website memakai KV cadangan sementara",
    );
  } else a.DATABASE_URL === "" && n("PostgreSQL", !1, "DATABASE_URL kosong");
  for (let r of ["NOTION_TOKEN", "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "SESSION_SECRET"])
    a[r] || n(r, !1, "Belum diisi di Cloudflare");
  try {
    (await e.call("GET", `/data_sources/${x(Pe)}`), n("Notion", !0, "Terhubung"));
  } catch (r) {
    n(
      "Notion",
      !1,
      "Gagal: " +
        String(r.message).slice(0, 160) +
        " \u2014 cek NOTION_TOKEN & akses integrasi ke halaman MUAMALAH CIRCLE WEBSITE",
    );
  }
  let s = !1;
  if (!(await i.connected().catch(() => !1))) n("Akun Google Komunitas", !1, "Belum terhubung");
  else
    try {
      (await i.token(), (s = !0), n("Akun Google Komunitas", !0, "Terhubung"));
    } catch (r) {
      n(
        "Akun Google Komunitas",
        !1,
        "Koneksi putus (" +
          String(r.message).slice(0, 120) +
          ") \u2014 Pengaturan \u2192 Hubungkan ulang Akun Google Komunitas",
      );
    }
  let u = t.every((r) => r.ok),
    o = { at: zt(), ok: u, checks: t, googleOk: s };
  return (a.MC_KV && (await a.MC_KV.put("health", JSON.stringify(o))), o);
}
async function Li(a, e, i, t, n, s, u) {
  if (n.ok || !a.MC_KV) return;
  let o =
    "health-alert:" +
    Jt() +
    ":" +
    n.checks
      .filter((y) => !y.ok)
      .map((y) => y.name)
      .join("|");
  if (await a.MC_KV.get(o)) return;
  await a.MC_KV.put(o, "1", { expirationTtl: 2 * 86400 });
  let m = (await s().catch(() => []))
      .filter((y) => y.active && y.level === "Koordinator")
      .map((y) => y.email),
    l = [...new Set([...m, ...Tt, ...String(a.EMAIL_KOORDINATOR || "").split(/[\s,;]+/)].map(Is).filter(we))],
    w = n.checks.filter((y) => !y.ok);
  (await u(a, m.length ? m : l, {
    kind: "info",
    title: "\u26A0\uFE0F Ada masalah koneksi website",
    body: w.map((y) => `${y.name}: ${y.msg}`).join(`
`),
    link: "#/pengaturan",
  }).catch(() => {}),
    n.googleOk &&
      (await Ze(
        i,
        a,
        l.map((y) =>
          ea(t, {
            to: y,
            greet: "Koordinator",
            subject: "\u26A0\uFE0F Peringatan: ada masalah koneksi Website MIS",
            heading: "Ada koneksi website yang bermasalah",
            intro:
              "Pemeriksaan otomatis menemukan masalah berikut. Mohon segera dicek agar website tetap berjalan normal.",
            list: w.map((d) => ({ title: d.name, meta: d.msg, warn: !0 })),
            cta: ["Buka Pengaturan", t + "/#/pengaturan"],
            why: "Email ini dikirim otomatis oleh pemeriksaan kesehatan harian website.",
          }),
        ),
      ).catch(() => {})));
}
async function Va(a, e, i) {
  if (a.MC_KV)
    try {
      let t = JSON.parse((await a.MC_KV.get("errors")) || "[]");
      (t.unshift({ at: zt(), path: String(e).slice(0, 120), msg: String(i).slice(0, 300) }),
        await a.MC_KV.put("errors", JSON.stringify(t.slice(0, 20)), { expirationTtl: 30 * 86400 }));
    } catch {}
}
var Ka = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  fo = { ringan: 1, sedang: 2, kompleks: 3 },
  go = {
    poin: 10,
    tepat: 5,
    telat: -2,
    lewat: -4,
    checkin: 1,
    checkinTepat: 1,
    checkout: 1,
    progres: 1,
    konsisten: 10,
    rajin: 5,
  };
function ko(a, e) {
  if (!a || a.type !== "status" || !e) return "todo";
  for (let i of a.status.groups || [])
    if (
      (a.status.options || [])
        .filter((n) => i.option_ids.includes(n.id))
        .map((n) => n.name)
        .includes(e)
    )
      return Ka(i.name).includes("complete") ? "done" : Ka(i.name).includes("progress") ? "progress" : "todo";
  return "todo";
}
var lt = () => new Date(Date.now() + 7 * 36e5),
  Ga = () => lt().toISOString().slice(0, 7),
  ho = (a = Ga()) => {
    let [e, i] = a.split("-").map(Number);
    return i === 1 ? `${e - 1}-12` : `${e}-${String(i - 1).padStart(2, "0")}`;
  };
async function Cs(a, e) {
  return a.cached("lb:tasks", 300, async () => {
    let i = [];
    return (
      await Promise.all(
        ee
          .filter((t) => t.todo)
          .map(async (t) => {
            try {
              let n = await a.getDataSource(t.todo),
                s = e.taskShape(n.properties),
                u = Object.keys(n.properties).find(
                  (l) => n.properties[l].type === "people" && /apresiasi/i.test(l),
                ),
                o = Object.keys(n.properties).find(
                  (l) => n.properties[l].type === "checkbox" && /kecualikan/i.test(l),
                ),
                r = Object.keys(n.properties).find(
                  (l) => n.properties[l].type === "date" && /acuan/i.test(l),
                ),
                { results: m } = await a.query(t.todo, { all: !0 });
              for (let l of m.map(J)) {
                let w = s.status ? l.props[s.status] : null;
                if (/^delete$/i.test(w || "") || (o && l.props[o] === !0)) continue;
                let y =
                  u && (l.props[u] || []).length ? l.props[u] : s.assignee ? l.props[s.assignee] || [] : [];
                i.push({
                  id: l.id,
                  title: l.title,
                  div: t.key,
                  group: ko(n.properties[s.status], w),
                  deadline: (r && l.props[r]?.start) || (s.deadline && l.props[s.deadline]?.start) || null,
                  completedAt: (s.completed && l.props[s.completed]?.start) || null,
                  bobot: fo[Ka(s.bobot ? l.props[s.bobot] : "")] || 1,
                  created: l.created,
                  edited: l.edited,
                  people: y.map((d) => ({ id: x(d.id), name: d.name, email: Ka(d.email) })),
                });
              }
            } catch {}
          }),
      ),
      i
    );
  });
}
function Mi(a) {
  return String(a.deadline || a.completedAt || a.created || "").slice(0, 7);
}
function Ft(a) {
  let e = String(a);
  return e.length <= 10 ? e + "T23:59:59+07:00" : e;
}
async function Wt(a, e, i, { month: t = Ga(), div: n = "" } = {}) {
  let [s, u] = await Promise.all([Cs(e, i), i.loadAccessList(e)]),
    o = u.filter((p) => p.active && p.email && p.level !== "Pembina"),
    r = new Map(o.filter((p) => p.notionId).map((p) => [x(p.notionId), p])),
    m = new Map(o.map((p) => [Ka(p.email), p])),
    l = new Map(),
    w = (p) => (
      l.has(p.email) ||
        l.set(p.email, {
          name: p.name,
          email: p.email,
          level: p.level,
          divisi: p.divisi,
          divKey: pa(p.divisi) || (p.level === "Koordinator" ? "koordinator" : ""),
          jabatan: p.jabatan || "",
          assigned: 0,
          done: 0,
          poin: 0,
          onTime: 0,
          late: 0,
          overdue: 0,
          open: 0,
          checkins: 0,
          checkouts: 0,
          ciOnTime: 0,
          highProg: 0,
          pctSum: 0,
          pctN: 0,
          divs: new Set(),
        }),
      l.get(p.email)
    );
  for (let p of o) (!n || pa(p.divisi) === n) && w(p);
  let y = new Date();
  for (let p of s)
    if (!(n && p.div !== n) && Mi(p) === t)
      for (let S of p.people) {
        let I = r.get(S.id) || m.get(S.email);
        if (!I) continue;
        let C = w(I);
        (C.divs.add(p.div),
          C.assigned++,
          p.group === "done"
            ? (C.done++,
              (C.poin += p.bobot),
              p.deadline && p.completedAt
                ? new Date(p.completedAt) <= new Date(Ft(p.deadline))
                  ? C.onTime++
                  : C.late++
                : p.deadline || C.onTime++)
            : (C.open++, p.deadline && new Date(Ft(p.deadline)) < y && C.overdue++));
      }
  let [d, g] = t.split("-").map(Number),
    c = new Date(Date.UTC(d, g, 0)).getUTCDate(),
    b = lt().toISOString().slice(0, 10),
    f = [];
  for (let p = 1; p <= c; p++) {
    let S = `${t}-${String(p).padStart(2, "0")}`;
    if (S > b) break;
    f.push(S);
  }
  let k = await Promise.all(f.map((p) => M(a, "ci:" + p, [])));
  for (let p of k)
    for (let S of p) {
      let I = l.get(Ka(S.email));
      I &&
        (I.checkins++,
        S.lateIn || I.ciOnTime++,
        S.tout && I.checkouts++,
        typeof S.co?.percent == "number" &&
          ((I.pctSum += S.co.percent), I.pctN++, S.co.percent >= 80 && I.highProg++));
    }
  let h = f.filter((p) => new Date(p + "T00:00:00Z").getUTCDay() !== 0).length,
    j = go,
    v = [...l.values()].map((p) => {
      let S = h ? Math.round((p.checkins / h) * 100) : null,
        I = p.checkins ? Math.round((p.checkouts / p.checkins) * 100) : null,
        C = p.checkins ? Math.round((p.ciOnTime / p.checkins) * 100) : null,
        A = p.pctN ? Math.round(p.pctSum / p.pctN) : null,
        T = {
          tugas: p.poin * j.poin,
          tepatWaktu: p.onTime * j.tepat,
          terlambat: p.late * j.telat,
          lewatDeadline: p.overdue * j.lewat,
          checkin: p.checkins * j.checkin + p.ciOnTime * j.checkinTepat,
          checkout: p.checkouts * j.checkout,
          progresHarian: p.highProg * j.progres,
          konsisten: S !== null && S >= 80 ? j.konsisten : S !== null && S >= 50 ? j.rajin : 0,
        },
        L = Math.max(
          0,
          Object.values(T).reduce((O, B) => O + B, 0),
        ),
        $ = T.tugas + T.tepatWaktu + T.terlambat + T.lewatDeadline;
      return {
        ...p,
        divs: [...p.divs],
        onTimeRate: p.done ? Math.round((p.onTime / Math.max(1, p.done)) * 100) : null,
        doneRate: p.assigned ? Math.round((p.done / p.assigned) * 100) : null,
        consistency: S,
        checkoutRate: I,
        ciOnTimeRate: C,
        avgProgress: A,
        workdays: h,
        parts: T,
        taskScore: $,
        activityScore: L - $,
        score: L,
      };
    });
  (v.sort(
    (p, S) =>
      S.score - p.score ||
      (S.onTimeRate ?? -1) - (p.onTimeRate ?? -1) ||
      S.done - p.done ||
      p.name.localeCompare(S.name),
  ),
    v.forEach((p, S) => (p.rank = S + 1)));
  let E = (p) => p.filter((S) => S.score > 0)[0] || null,
    _ = {
      overall: E(v),
      pic: E(v.filter((p) => p.level === "PIC")),
      staff: E(v.filter((p) => p.level === "Staff")),
      volunteer: E(v.filter((p) => p.level === "Volunteer")),
      ontime: v.filter((p) => p.done >= 2 && p.onTimeRate === 100).sort((p, S) => S.done - p.done)[0] || null,
      rajin:
        v
          .filter((p) => p.checkins >= 3)
          .sort(
            (p, S) =>
              (S.consistency || 0) - (p.consistency || 0) ||
              (S.ciOnTimeRate || 0) - (p.ciOnTimeRate || 0) ||
              S.checkouts - p.checkouts,
          )[0] || null,
    },
    K = {};
  if (!n)
    for (let p of ee) {
      let S = v.filter((C) => C.divKey === p.key || C.divs.includes(p.key)),
        I = E(S);
      I &&
        (K[p.key] = {
          name: p.name,
          best: { name: I.name, level: I.level, score: I.score, done: I.done, onTimeRate: I.onTimeRate },
        });
    }
  let D = {
      tasks: s.filter((p) => Mi(p) === t && (!n || p.div === n)).length,
      done: v.reduce((p, S) => p + S.done, 0),
      people: v.length,
    },
    P = o.find((p) => p.level === "Koordinator");
  return {
    month: t,
    label: ha(t),
    div: n,
    rows: v,
    awards: _,
    perDiv: K,
    totals: D,
    rule: j,
    final: t < Ga(),
    coordinator: P ? { name: P.name, jabatan: P.jabatan || "Koordinator Muamalah Circle" } : null,
  };
}
async function _s(a, e, i) {
  let t = lt(),
    n = t.getUTCFullYear(),
    s = t.getUTCMonth(),
    u = new Date(Date.UTC(n, s + 1, 0)).getUTCDate(),
    o = t.getUTCDate(),
    r = Ga(),
    m = o === u ? "peak:" + r : o === u - 2 ? "peak3:" + r : null;
  if (!m || (await M(a, m, null))) return { skipped: !0 };
  await U(a, m, { at: new Date().toISOString() }, 60 * 86400);
  let l = await Wt(a, e, i, { month: r }),
    w = l.rows
      .filter((c) => c.score > 0)
      .slice(0, 3)
      .map((c, b) => `${b + 1}. ${c.name} (${c.score})`)
      .join(" \xB7 "),
    d = (await i.loadAccessList(e)).filter((c) => c.active && c.email).map((c) => c.email),
    g = o === u;
  return (
    await Q(a, d, {
      kind: "info",
      title: g ? `\u{1F3C1} Hari ini puncak rapot ${l.label}!` : `\u23F3 3 hari lagi puncak rapot ${l.label}`,
      body: `${g ? "Rapot ditutup malam ini pukul 23.59 WIB dan poin direset ke nol besok (tanggal 1)." : "Selesaikan tugas tepat waktu & isi check-in/out untuk menambah poin."}${w ? " Teratas saat ini: " + w : ""}`,
      link: "#/leaderboard",
    }),
    { sent: m }
  );
}
async function Ni(a, e, i, t, n, { force: s = !1 } = {}) {
  let u = lt();
  if (!s && u.getUTCDate() !== 1) return { skipped: !0 };
  let o = ho(),
    r = "award:" + o;
  if (!s && (await M(a, r, null))) return { already: !0 };
  let m = await Wt(a, e, i, { month: o }),
    l = m.awards,
    w = [
      l.overall && ["Pengurus Teraktif", l.overall],
      l.pic && ["PIC Divisi Terbaik", l.pic],
      l.staff && ["Staff Teraktif", l.staff],
      l.ontime && ["Paling Tepat Waktu", l.ontime],
    ].filter(Boolean);
  if (
    (await U(
      a,
      r,
      {
        at: new Date().toISOString(),
        winners: w.map(([c, b]) => ({ title: c, name: b.name, email: b.email, score: b.score })),
      },
      400 * 86400,
    ),
    !w.length)
  )
    return { month: o, winners: [] };
  let y = await i.loadAccessList(e),
    d = y.filter((c) => c.active && c.email).map((c) => c.email),
    g = w.map(([c, b]) => `${c}: ${b.name}`).join(" \xB7 ");
  await Q(a, d, {
    kind: "info",
    title: `\u{1F3C6} Apresiasi ${m.label}`,
    body: g,
    link: `#/leaderboard?m=${o}`,
  });
  for (let [c, b] of w)
    await Q(a, [b.email], {
      kind: "info",
      title: `\u{1F389} Selamat! Anda terpilih sebagai ${c} ${m.label}`,
      body: "Lihat sertifikat apresiasi Anda di menu Rapot & Apresiasi.",
      link: `#/leaderboard?m=${o}&cert=${encodeURIComponent(b.email)}`,
    });
  return (
    t &&
      (await ve({ env: a, google: t, origin: n }, da(y), {
        kind: "info",
        title: `\u{1F3C6} Rapot & apresiasi ${m.label} siap`,
        body: "Pemenang apresiasi bulan lalu sudah dihitung otomatis. Buka website untuk mengunduh sertifikat dan mengirim pengumuman ke grup.",
        rows: w.map(([c, b]) => [c, `${b.name} (${b.score} poin)`]),
        link: `#/leaderboard?m=${o}`,
        cta: "Buka Rapot & Apresiasi",
      }).catch(() => {})),
    { month: o, winners: w.length }
  );
}
async function bo(a, e, i, t) {
  let [n, s, u] = await Promise.all([Wt(a, e, i, { month: t }), Cs(e, i), i.loadAccessList(e)]),
    [o, r] = t.split("-").map(Number),
    m = new Date(Date.UTC(o, r, 0)).getUTCDate(),
    l = lt().toISOString().slice(0, 10),
    w = [];
  for (let f = 1; f <= m; f++) {
    let k = `${t}-${String(f).padStart(2, "0")}`;
    k <= l && w.push(k);
  }
  let d = (
      await Promise.all(w.map((f) => M(a, "ci:" + f, []).then((k) => k.map((h) => ({ ...h, date: f })))))
    ).flat(),
    g = [];
  try {
    let f = await e.getDataSource(Ne);
    g = (await st(e, f)).filter((k) => k.month === t);
  } catch {}
  let c = new Date(),
    b = ee.map((f) => {
      let k = s.filter((S) => S.div === f.key && Mi(S) === t),
        h = n.rows.filter((S) => S.divKey === f.key),
        j = new Set(h.map((S) => S.email)),
        v = d.filter((S) => j.has(Ka(S.email)) || S.divKey === f.key),
        E = (S) =>
          S.slice(0, 12).map((I) => ({
            title: I.title,
            deadline: I.deadline,
            who: I.people.map((C) => C.name).join(", "),
          })),
        _ = v
          .filter((S) => S.co?.kendala && !/^[-\s]*$/.test(S.co.kendala))
          .map((S) => ({ name: S.name, date: S.date, text: String(S.co.kendala).slice(0, 300) })),
        K = v
          .filter((S) => S.co?.konsultasi && !/^[-\s]*$/.test(S.co.konsultasi))
          .map((S) => ({ name: S.name, date: S.date, text: String(S.co.konsultasi).slice(0, 300) })),
        D = v.map((S) => S.co?.percent).filter((S) => typeof S == "number"),
        P = g
          .filter((S) => S.divKey === f.key)
          .map((S) => ({
            title: S.title,
            url: S.url,
            props: Object.fromEntries(
              Object.entries(S.props)
                .filter(([, I]) => typeof I == "string" && I.trim())
                .slice(0, 8),
            ),
          })),
        p = h.filter((S) => S.score > 0).sort((S, I) => I.score - S.score)[0] || null;
      return {
        key: f.key,
        name: f.name,
        tasks: {
          total: k.length,
          done: k.filter((S) => S.group === "done").length,
          progress: k.filter((S) => S.group === "progress").length,
          overdue: k.filter((S) => S.group !== "done" && S.deadline && new Date(Ft(S.deadline)) < c).length,
        },
        doneList: E(k.filter((S) => S.group === "done")),
        progressList: E(k.filter((S) => S.group === "progress")),
        overdueList: E(k.filter((S) => S.group !== "done" && S.deadline && new Date(Ft(S.deadline)) < c)),
        checkin: {
          reports: v.length,
          checkouts: v.filter((S) => S.tout).length,
          avgProgress: D.length ? Math.round(D.reduce((S, I) => S + I, 0) / D.length) : null,
          members: h.length,
          avgConsistency: h.length
            ? Math.round(h.reduce((S, I) => S + (I.consistency || 0), 0) / h.length)
            : null,
        },
        kendala: _.slice(-10),
        konsultasi: K.slice(-6),
        monthlyReport: P,
        best: p ? { name: p.name, level: p.level, score: p.score } : null,
      };
    });
  return {
    month: t,
    label: n.label,
    final: n.final,
    awards: n.awards,
    totals: n.totals,
    divisions: b,
    coordinator: n.coordinator,
  };
}
async function Es(a, e, i, t, n, s, u, o, r) {
  let [m, l, w] = o,
    y = a.method;
  if (m === "ringkasan" && y === "GET") {
    r.isK(t) || t.level === "Pembina" || r.deny("Ringkasan bulanan untuk Koordinator & Pembina");
    let d = /^\d{4}-\d{2}$/.test(i.searchParams.get("m") || "") ? i.searchParams.get("m") : Ga();
    return r.json(await n.cached("ringkasan:" + d, 120, () => bo(e, n, r, d)));
  }
  if (m === "leaderboard" && y === "GET") {
    t.level === "Pembina" && r.isK(t);
    let d = /^\d{4}-\d{2}$/.test(i.searchParams.get("m") || "") ? i.searchParams.get("m") : Ga(),
      g = i.searchParams.get("div") || "",
      c = await Wt(e, n, r, { month: d, div: g }),
      b = await M(e, "award:" + d, null);
    return r.json({ ...c, announced: b });
  }
  if (m === "leaderboard" && l === "announce" && y === "POST") {
    r.isK(t) || r.deny("Khusus Koordinator");
    let d = await Ni(e, n, r, s, u, { force: !0 });
    return r.json(d);
  }
  if (m === "divisions" && l && w === "taskform") {
    let d = "taskform:" + l;
    if (y === "GET") return r.json(await M(e, d, { extra: [] }));
    if (y === "PUT") {
      !r.isK(t) && !(t.level === "PIC" && t.divKey === l) && r.deny("Khusus Koordinator & PIC divisi");
      let g = await a.json().catch(() => ({})),
        c = {
          extra: (Array.isArray(g.extra) ? g.extra : []).map(String).slice(0, 30),
          by: t.name,
          at: new Date().toISOString(),
        };
      return (await U(e, d, c, 3650 * 86400), r.json(c));
    }
  }
  return null;
}
var Ca = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  $s = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
function ba(a, e) {
  if (!a) return !1;
  let i = String(e.SUPER_ADMINS || "")
    .split(",")
    .map(Ca)
    .filter(Boolean);
  return a.level === "Koordinator" || i.includes(Ca(a.email));
}
async function Os(a, e, i, t, n, s) {
  let u = Ca(a.headers.get("X-View-As") || "");
  if (!u || u === Ca(i.email) || !ba(i, e)) return { u: i };
  let o = await t(),
    r = o.find((l) => Ca(l.email) === u && l.active);
  if (!r) return { u: i, viewAsError: "Anggota tidak ditemukan / tidak aktif" };
  let m = await n({ email: r.email, name: r.name, picture: "" }, e, () => Promise.resolve(o), s);
  return m ? { u: { ...m, viewAs: { by: i.email, byName: i.name } }, real: i } : { u: i };
}
async function xs(a, e, i) {
  let t = await a.json().catch(() => ({})),
    n = t && typeof t.views == "object" ? t.views : {},
    s = Object.entries(n)
      .filter(([l, w]) => /^[a-z0-9\-/:]{1,60}$/i.test(l) && Number(w) > 0)
      .slice(0, 60);
  if (!s.length) return { ok: !0 };
  let o = "use:" + (/^\d{4}-\d{2}-\d{2}$/.test(t.day || "") && t.day <= $s() ? t.day : $s()),
    r = await M(e, o, { r: {} }),
    m = i.level || "?";
  for (let [l, w] of s) {
    let y = Math.min(500, Math.round(Number(w))),
      d = (r.r[l] ||= { n: 0, u: {}, role: {} });
    ((d.n += y), (d.u[i.email] = (d.u[i.email] || 0) + y), (d.role[m] = (d.role[m] || 0) + y));
  }
  return (await U(e, o, r, 400 * 86400), { ok: !0 });
}
async function Ls(a, e, i) {
  let t = Math.max(1, Math.min(120, Number(e) || 30)),
    n = [];
  for (let w = 0; w < t; w++) n.push(new Date(Date.now() + 7 * 36e5 - w * 864e5).toISOString().slice(0, 10));
  let s = await Promise.all(n.map((w) => M(a, "use:" + w, null).then((y) => [w, y]))),
    u = {},
    o = {},
    r = {};
  for (let [w, y] of s)
    if (((r[w] = 0), !!y))
      for (let [d, g] of Object.entries(y.r || {})) {
        let c = (u[d] ||= { key: d, views: 0, users: new Set(), role: {}, last: "", days: new Set() });
        ((c.views += g.n), (r[w] += g.n), c.days.add(w), w > c.last && (c.last = w));
        for (let [b, f] of Object.entries(g.u || {})) {
          c.users.add(b);
          let k = (o[b] ||= { email: b, views: 0, last: "", feats: new Set() });
          ((k.views += f), k.feats.add(d.split("/")[0]), w > k.last && (k.last = w));
        }
        for (let [b, f] of Object.entries(g.role || {})) c.role[b] = (c.role[b] || 0) + f;
      }
  let m = new Map(i.map((w) => [Ca(w.email), w])),
    l = i.filter((w) => w.active && w.email);
  return {
    days: t,
    from: n[n.length - 1],
    to: n[0],
    perDay: n
      .slice()
      .reverse()
      .map((w) => ({ d: w, n: r[w] || 0 })),
    features: Object.values(u)
      .map((w) => ({
        key: w.key,
        views: w.views,
        users: w.users.size,
        role: w.role,
        last: w.last,
        activeDays: w.days.size,
      }))
      .sort((w, y) => y.views - w.views),
    users: l
      .map((w) => {
        let y = o[Ca(w.email)];
        return {
          name: w.name,
          email: w.email,
          level: w.level,
          divisi: w.divisi,
          views: y?.views || 0,
          last: y?.last || "",
          features: y ? y.feats.size : 0,
        };
      })
      .sort((w, y) => y.views - w.views),
    totals: {
      views: Object.values(r).reduce((w, y) => w + y, 0),
      activeUsers: Object.keys(o).filter((w) => m.has(w)).length,
      members: l.length,
    },
  };
}
var Ms = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  wo = (a) => /zoom\.us/i.test(`${a.location || ""} ${a.description || ""} ${a.hangoutLink || ""}`);
async function Ns(a, e, i, t) {
  if (!e || !(await e.connected().catch(() => !1))) return null;
  let n = await e
    .listEvents({ from: i.toISOString(), to: t.toISOString(), max: 50 })
    .catch(() => ({ items: [] }));
  for (let s of n.items || []) {
    if (s.status === "cancelled" || !wo(s)) continue;
    let u = (l) => (l && l.length > 10 && !/[zZ]|[+-]\d\d:?\d\d$/.test(l) ? l + "+07:00" : l),
      o = new Date(u(s.start?.dateTime) || s.start?.date),
      r = new Date(u(s.end?.dateTime) || s.end?.date);
    if (!(o < t && r > i)) continue;
    let m = await M(a, "meet:" + s.id, null);
    return {
      eventId: s.id,
      title: s.summary || m?.title || "Rapat",
      start: o.toISOString(),
      end: r.toISOString(),
      by: m?.by || s.creator?.email || "",
      byName: m?.byName || "",
      link: (s.location || "").match(/https?:\/\/\S*zoom\.us\S*/)?.[0] || "",
    };
  }
  return null;
}
async function Rs(a, e, i, t, n, s, u, o, r) {
  let [m, l, w] = o,
    y = a.method;
  if (m === "meetings" && l && w === "notulensi" && y === "POST") {
    let c = await M(e, "meet:" + l, null);
    (c || r.bad("Data rapat tidak ditemukan (rapat dibuat di luar website)"),
      r.isK(t) ||
        Ms(c.by) === t.email ||
        (t.level === "PIC" && c.division && c.division === t.divKey) ||
        r.deny("Hanya pembuat rapat, PIC divisinya, atau Koordinator"));
    let f = await a.json().catch(() => ({}));
    if (f.action === "remove")
      (c.notulensiId || r.bad("Rapat ini tidak punya notulensi"),
        await n.trashPage(c.notulensiId, !0),
        (c.notulensiTrashed = c.notulensiId),
        (c.notulensiId = null));
    else if (f.action === "restore")
      (c.notulensiTrashed || r.bad("Tidak ada notulensi untuk dipulihkan"),
        await n.trashPage(c.notulensiTrashed, !1),
        (c.notulensiId = c.notulensiTrashed),
        (c.notulensiTrashed = null));
    else if (f.action === "create") {
      c.notulensiId && r.bad("Notulensi sudah ada");
      let k = await n.getDataSource(Ee),
        j = {
          [Object.entries(k.properties).find(([, p]) => p.type === "title")[0]]:
            `${c.title} \u2014 ${c.date}`,
          Keterangan: `Jadwal: ${c.date} ${c.time} WIB (${c.duration} menit)${
            c.link
              ? `
Link: ` + c.link
              : ""
          }
Dibuat oleh: ${t.name}`,
        },
        v = c.division && ee.find((p) => p.key === c.division),
        E = v ? Fe[v.key]?.notulensi : null;
      E && k.properties["Divisi/Event"] && (j["Divisi/Event"] = [E]);
      let _ = {};
      for (let [p, S] of Object.entries(j)) {
        let I = k.properties[p];
        I &&
          (I.type === "title"
            ? (_[p] = { title: [{ text: { content: String(S).slice(0, 200) } }] })
            : I.type === "rich_text"
              ? (_[p] = { rich_text: [{ text: { content: String(S).slice(0, 1900) } }] })
              : I.type === "multi_select" && (_[p] = { multi_select: S.map((C) => ({ name: C })) }));
      }
      let K = (p) => ({
          object: "block",
          type: "paragraph",
          paragraph: { rich_text: [{ type: "text", text: { content: String(p).slice(0, 1900) } }] },
        }),
        D = (p) => ({
          object: "block",
          type: "heading_2",
          heading_2: { rich_text: [{ type: "text", text: { content: p } }] },
        }),
        P = await n.createPage(Ee, _, [
          D("Agenda"),
          K(c.agenda || "-"),
          D("Hasil Rapat"),
          K("(diisi notulen setelah rapat)"),
          D("Tindak Lanjut"),
          K("-"),
        ]);
      ((c.notulensiId = P.id), (c.notulensiTrashed = null));
    } else r.bad("Aksi tidak dikenal");
    return (
      await U(e, "meet:" + l, c, 400 * 86400),
      n.clearCache?.("db:"),
      r.json({
        ok: !0,
        notulensiId: c.notulensiId,
        notulensiTrashed: c.notulensiTrashed,
        url: c.notulensiId ? `https://www.notion.so/${String(c.notulensiId).replace(/-/g, "")}` : null,
      })
    );
  }
  if (m !== "breakout") return null;
  let d = { env: e, google: s, origin: u },
    g = async () => (await M(e, "brkidx", [])).slice(-200);
  if (!l && y === "GET") {
    let c = await g(),
      b = (await Promise.all(c.map((f) => M(e, "brk:" + f, null)))).filter(Boolean);
    return r.json({
      items: b.filter((f) => r.isK(t) || f.owner === t.email || f.requester === t.email).reverse(),
    });
  }
  if (!l && y === "POST") {
    ["Staff", "Volunteer", "Pembina"].includes(t.level) &&
      r.deny("Pengajuan rapat oleh Koordinator atau PIC");
    let c = await a.json().catch(() => ({})),
      b = await M(e, "meet:" + c.eventId, null),
      f = Ms(c.owner || b?.by);
    (!c.eventId || !f) && r.bad("Rapat pertama tidak ditemukan");
    let k = Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      h = {
        id: k,
        eventId: c.eventId,
        owner: f,
        ownerTitle: c.ownerTitle || b?.title || "Rapat",
        requester: t.email,
        requesterName: t.name,
        requesterDiv: t.divisi || t.level,
        title: String(c.title || "").slice(0, 120),
        date: c.date,
        time: c.time,
        duration: Number(c.duration) || 60,
        agenda: String(c.agenda || "").slice(0, 1500),
        attendees: (Array.isArray(c.attendees) ? c.attendees : []).filter((j) => /@/.test(j)).slice(0, 80),
        status: "pending",
        at: new Date().toISOString(),
      };
    return (
      await U(e, "brk:" + k, h, 120 * 86400),
      await U(e, "brkidx", [...(await g()), k], 120 * 86400),
      await ve(d, [f], {
        kind: "rapat",
        title: `\u{1F9E9} Permintaan breakout room dari ${t.name}`,
        body: `${t.name} ingin memakai link Zoom rapat "${h.ownerTitle}" sebagai breakout room untuk "${h.title}". Setujui atau tolak di menu Rapat & Agenda.`,
        rows: [
          ["Rapat Anda", h.ownerTitle],
          ["Diajukan untuk", h.title],
          ["Waktu", `${h.date} ${h.time} (${h.duration} menit)`],
          ["Dari", `${t.name} \xB7 ${h.requesterDiv}`],
        ],
        link: "#/rapat?brk=" + k,
        cta: "Tinjau permintaan",
      }).catch(() =>
        Q(e, [f], {
          kind: "rapat",
          title: `\u{1F9E9} Permintaan breakout room dari ${t.name}`,
          body: h.title,
          link: "#/rapat?brk=" + k,
        }),
      ),
      r.json({ ok: !0, id: k })
    );
  }
  if (l && w === "decide" && y === "POST") {
    let c = await M(e, "brk:" + l, null);
    (c || r.bad("Permintaan tidak ditemukan"),
      c.owner !== t.email &&
        !r.isK(t) &&
        r.deny("Hanya pembuat rapat pertama (atau Koordinator) yang bisa memutuskan"),
      c.status !== "pending" && r.bad("Permintaan ini sudah diputuskan"));
    let b = await a.json().catch(() => ({}));
    if (!b.approve)
      return (
        (c.status = "rejected"),
        (c.reason = String(b.reason || "").slice(0, 300)),
        (c.decidedBy = t.name),
        await U(e, "brk:" + l, c, 120 * 86400),
        await Q(e, [c.requester], {
          kind: "rapat",
          title: `\u274C Breakout room ditolak oleh ${t.name}`,
          body: `Untuk "${c.title}". ${c.reason ? "Alasan: " + c.reason + ". " : ""}Silakan pilih jadwal lain.`,
          link: "#/rapat",
        }),
        r.json({ ok: !0, rec: c })
      );
    let f = (await M(e, "meet:" + c.eventId, null)) || {},
      k = String(b.newTitle || `${c.ownerTitle} & ${c.title}`).slice(0, 150),
      h = new Date(`${f.date}T${f.time}:00+07:00`),
      j = new Date(`${c.date}T${c.time}:00+07:00`),
      v = new Date(h.getTime() + (Number(f.duration) || 60) * 6e4),
      E = new Date(j.getTime() + c.duration * 6e4),
      _ = E > v ? E : v,
      K = Math.round((_ - h) / 6e4),
      D = [...new Set([...(f.attendees || []), ...c.attendees, c.requester])],
      P = [];
    f.zoomId &&
      (await _t(e, f.zoomId, { topic: k, startLocal: `${f.date}T${f.time}:00`, duration: K }).catch((p) =>
        P.push("Zoom: " + p.message),
      ));
    try {
      let p = f.calendarId || s.calendarId(),
        I = `${(await s.getEvent(p, c.eventId).catch(() => null))?.description || ""}

\u{1F9E9} Breakout room: ${c.title} (${c.requesterName}, ${c.requesterDiv})${
          c.agenda
            ? `
Agenda: ` + c.agenda
            : ""
        }`;
      await s.updateEvent(p, c.eventId, {
        title: k,
        description: I,
        attendees: D,
        startISO: `${f.date}T${f.time}:00`,
        endISO: new Date(_.getTime() + 7 * 36e5).toISOString().slice(0, 19),
      });
    } catch (p) {
      P.push("Google Calendar: " + p.message);
    }
    return (
      await U(
        e,
        "meet:" + c.eventId,
        {
          ...f,
          title: k,
          duration: K,
          attendees: D,
          breakouts: [...(f.breakouts || []), { title: c.title, by: c.requesterName }],
        },
        400 * 86400,
      ),
      (c.status = "approved"),
      (c.newTitle = k),
      (c.decidedBy = t.name),
      await U(e, "brk:" + l, c, 120 * 86400),
      await Q(e, [c.requester], {
        kind: "rapat",
        title: `\u2705 Breakout room disetujui: ${k}`,
        body: "Gunakan link Zoom rapat yang sama; undangan Google Calendar sudah diperbarui.",
        link: "#/rapat",
      }),
      r.json({ ok: !0, rec: c, warnings: P, meeting: { title: k, duration: K, link: f.link || "" } })
    );
  }
  return null;
}
var Ea = new Map(),
  Ri = 3e4,
  _a = () => Date.now(),
  Bi = (a, e, i) => {
    Ea.size > 3e3 && Ea.clear();
    let t = Ea.get(a);
    Ea.set(a, { v: e, at: _a(), putAt: i ?? t?.putAt ?? 0 });
  },
  Ht = { hit: 0, miss: 0, skipWrite: 0, write: 0 };
function Ui(a) {
  return !a || a.__mc
    ? a
    : {
        __mc: !0,
        raw: a,
        async get(e, i) {
          let t = typeof i == "string" ? i : i?.type;
          if (t && t !== "text") return a.get(e, i);
          let n = Ea.get(e);
          if (n && _a() - n.at < Ri) return (Ht.hit++, n.v);
          Ht.miss++;
          let s = await a.get(e);
          return (Bi(e, s), s);
        },
        async put(e, i, t) {
          if (typeof i != "string") return a.put(e, i, t);
          let n = Ea.get(e);
          if (
            n &&
            n.v === i &&
            _a() - n.at < Ri * 20 &&
            (!t?.expirationTtl || (n.putAt && _a() - n.putAt < 36e5))
          ) {
            Ht.skipWrite++;
            return;
          }
          (await a.put(e, i, t), Ht.write++, Bi(e, i, _a()));
        },
        async delete(e) {
          let i = Ea.get(e);
          (i && i.v === null && _a() - i.at < Ri) || (await a.delete(e), Bi(e, null, _a()));
        },
        list: (e) => a.list(e),
        getWithMetadata: (e, i) => a.getWithMetadata(e, i),
      };
}
var ct = "https://api.repliz.com/public",
  yo = [
    ct + "/openapi.json",
    ct + "/docs/json",
    ct + "/docs-json",
    ct + "/swagger.json",
    "https://api.repliz.com/openapi.json",
    "https://api.repliz.com/docs-json",
    "https://api.repliz.com/docs/json",
  ],
  Ja = null,
  Vi = 0,
  So = (a) => !!(a.REPLIZ_ACCESS_KEY && a.REPLIZ_SECRET_KEY),
  Gs = (a) => "Basic " + btoa(`${String(a.REPLIZ_ACCESS_KEY).trim()}:${String(a.REPLIZ_SECRET_KEY).trim()}`),
  zi = (a, e) =>
    e(a) ||
    ["media", "admin-komunitas"].includes(a.divKey) ||
    (a.roles || []).some((i) => /media|sosmed|repliz/i.test(i)),
  Po = (a, e) =>
    e(a) ||
    a.divKey === "media" ||
    (a.divKey === "admin-komunitas" && a.level === "PIC") ||
    (a.roles || []).some((i) => /repliz/i.test(i)),
  jo = [
    [/^DELETE \/account\//],
    [
      /^(GET|POST|PUT) \/account\/(facebook|instagram|threads|youtube|linkedin|tiktok|shopee|twitter|whatsapp|telegram|pinterest)\//,
    ],
    [/^(POST|PUT|DELETE) \/account\/tag/],
    [/^(POST|PUT|DELETE) \/broadcast/],
    [/^DELETE \/content\//],
    [/^(POST|DELETE) \/oauth/],
    [/^(POST|PUT|DELETE) \/storage/],
    [/^(POST|PUT|DELETE) \/(automation|template|watcher|listener|knowledge)/],
    [/^PUT \/account\/[^/]+\/automation/],
    [/^(POST|PUT|DELETE) \/contact/],
    [/^POST \/chat\/[^/]+\/(message|pause|resume|action)/],
  ],
  Bs = (a, e) => jo.some(([i]) => i.test(a + " " + e));
async function Us(a, e, i, { query: t, body: n } = {}) {
  let s = new URL(ct + (i.startsWith("/") ? i : "/" + i));
  for (let [m, l] of Object.entries(t || {}))
    l === "" ||
      l === void 0 ||
      l === null ||
      (Array.isArray(l)
        ? l.filter((w) => w !== "" && w != null).forEach((w) => s.searchParams.append(m + "[]", String(w)))
        : s.searchParams.set(m, String(l)));
  let u = await fetch(s.toString(), {
      method: e,
      headers: {
        Authorization: Gs(a),
        Accept: "application/json",
        ...(n !== void 0 ? { "Content-Type": "application/json" } : {}),
      },
      body: n !== void 0 ? JSON.stringify(n) : void 0,
    }),
    o = await u.text(),
    r;
  try {
    r = o ? JSON.parse(o) : null;
  } catch {
    r = { raw: o.slice(0, 4e3) };
  }
  return { status: u.status, ok: u.ok, data: r };
}
var Y = (a, e = {}) => ({ type: a, ...e }),
  ge = (a, e, i = !1, t = "") => ({ name: a, in: "query", required: i, description: t, schema: e }),
  De = (a, e = "") => ({ name: a, in: "path", required: !0, description: e, schema: Y("string") }),
  ta = [
    ge("page", Y("number", { example: 1 }), !0, "Halaman, mulai dari 1"),
    ge("limit", Y("number", { example: 20 }), !0, "Jumlah per halaman (maks. 100)"),
  ],
  za = ge("accountIds", Y("array", { items: Y("string") }), !1, "Hanya akun tertentu (_id dari daftar akun)"),
  wa = ge("search", Y("string"), !1, "Cari teks"),
  vo = Y("array", {
    description: "Daftar media: [{type:'image'|'video', url:'https://...'}]",
    items: Y("object", {
      properties: {
        type: Y("string", { enum: ["image", "video", "document"] }),
        url: Y("string"),
        thumbnail: Y("string"),
      },
    }),
  }),
  Gi = {
    required: ["description", "type", "medias", "scheduleAt", "accountId"],
    properties: {
      accountId: Y("string", { description: "Akun tujuan (satu jadwal = satu akun)" }),
      type: Y("string", {
        enum: ["text", "image", "video", "reel", "album", "link", "story", "document"],
        description: "Jenis posting",
      }),
      title: Y("string", { description: "Judul (YouTube, Facebook video, TikTok foto, Pinterest)" }),
      description: Y("string", { description: "Caption / isi posting" }),
      topic: Y("string", { description: "Topik (khusus Threads)" }),
      medias: vo,
      meta: Y("object", {
        description: "Untuk jenis link: {url:'https://...'}",
        properties: { url: Y("string") },
      }),
      additionalInfo: Y("object", {
        description: "Opsi khusus platform (privacy YouTube, firstComment, dll.)",
      }),
      replies: Y("array", { description: "Utas lanjutan (Threads / X)", items: Y("object") }),
      scheduleAt: Y("string", { format: "date-time", description: "Waktu tayang" }),
      templateId: Y("string", { description: "ID template otomasi (opsional)" }),
    },
  },
  ie = (a, e, i, t = [], n = null, s = "") => ({
    method: a,
    path: e,
    summary: i,
    params: t,
    body: n,
    description: s,
  }),
  Vs = [
    ie("GET", "/me", "Profil akun Repliz"),
    ie("GET", "/me/addon", "Add-on akun"),
    ie("GET", "/account", "Daftar akun media sosial", [
      ...ta,
      ge(
        "types",
        Y("array", {
          items: Y("string", {
            enum: [
              "facebook",
              "instagram",
              "threads",
              "tiktok",
              "youtube",
              "linkedin",
              "shopee",
              "twitter",
              "whatsapp",
              "telegram",
              "pinterest",
            ],
          }),
        }),
      ),
      wa,
      ge("status", Y("string", { enum: ["connected", "disconnected"] })),
    ]),
    ie("GET", "/account/count", "Jumlah akun per platform"),
    ie("GET", "/account/tag", "Daftar tag akun"),
    ie("GET", "/account/{accountId}", "Detail akun", [De("accountId")]),
    ie("GET", "/account/{accountId}/statistic", "Statistik akun (followers, reach, views)", [
      De("accountId"),
    ]),
    ie("DELETE", "/account/{accountId}", "Putuskan & hapus akun", [De("accountId")]),
    ie("GET", "/schedule", "Daftar jadwal posting", [
      ...ta,
      za,
      ge("status", Y("string", { enum: ["pending", "process", "error", "success"] })),
      ge("fromDate", Y("string", { format: "date-time" })),
      ge("toDate", Y("string", { format: "date-time" })),
    ]),
    ie("POST", "/schedule", "Buat jadwal posting", [], Gi),
    ie("GET", "/schedule/{scheduleId}", "Detail jadwal", [De("scheduleId")]),
    ie("PUT", "/schedule/{scheduleId}", "Ubah jadwal", [De("scheduleId")], {
      ...Gi,
      required: Gi.required.filter((a) => a !== "accountId"),
    }),
    ie("DELETE", "/schedule/{scheduleId}", "Hapus jadwal", [De("scheduleId")]),
    ie("PUT", "/schedule/{scheduleId}/retry", "Ulangi jadwal yang gagal", [De("scheduleId")]),
    ie("GET", "/comment", "Kotak masuk komentar", [
      ...ta,
      ge("status", Y("string", { enum: ["pending", "resolved", "ignored"] })),
      ge("type", Y("string", { enum: ["comment", "mention"] })),
      za,
      wa,
    ]),
    ie("GET", "/comment/{commentId}", "Detail komentar", [De("commentId")]),
    ie("POST", "/comment/{commentId}", "Balas komentar", [De("commentId")], {
      required: ["text"],
      properties: { text: Y("string", { description: "Isi balasan" }) },
    }),
    ie("PUT", "/comment/{commentId}/status", "Ubah status komentar", [De("commentId")], {
      required: ["status"],
      properties: { status: Y("string", { enum: ["pending", "resolved", "ignored"] }) },
    }),
    ie("DELETE", "/comment/{commentId}", "Hapus komentar di platform", [De("commentId")]),
    ie("GET", "/content", "Postingan di platform", [
      ge("accountId", Y("string"), !0, "Akun"),
      ge("nextToken", Y("string")),
    ]),
    ie("GET", "/content/{contentId}/statistic", "Statistik postingan", [
      De("contentId"),
      ge("accountId", Y("string"), !0),
    ]),
    ie("GET", "/content/{contentId}/comment", "Komentar pada postingan", [
      De("contentId"),
      ge("accountId", Y("string"), !0),
      ge("nextToken", Y("string")),
    ]),
    ie("POST", "/content/{contentId}", "Komentari postingan", [De("contentId")], {
      required: ["accountId", "text"],
      properties: {
        accountId: Y("string"),
        text: Y("string"),
        commentId: Y("string", { description: "Isi bila membalas komentar tertentu" }),
      },
    }),
    ie("GET", "/contact", "Kontak (CRM ringan)", [
      ...ta,
      ge("stage", Y("string", { enum: ["new", "contacted", "interested", "won", "lost"] })),
      wa,
      za,
    ]),
    ie("GET", "/contact/count", "Jumlah kontak per tahap"),
    ie("GET", "/chat", "Daftar chat / DM", [
      ...ta,
      ge("status", Y("string", { enum: ["unread", "unreplied"] })),
      za,
      wa,
    ]),
    ie("GET", "/chat/{chatId}/message", "Isi chat", [De("chatId"), ...ta]),
    ie("GET", "/report", "Laporan otomasi", [
      ...ta,
      ge("type", Y("string", { enum: ["delete", "reply", "like", "message", "chat", "story", "mention"] })),
      ge("status", Y("string", { enum: ["error", "success"] })),
      za,
      wa,
    ]),
    ie("PUT", "/report/{reportId}/retry", "Ulangi otomasi yang gagal", [De("reportId")]),
    ie("GET", "/automation", "Daftar otomasi postingan", [...ta, za, wa]),
    ie("GET", "/template", "Template otomasi", [...ta, wa]),
    ie("GET", "/addon/link/metadata", "Pratinjau tautan", [ge("url", Y("string"), !0)]),
    ie("GET", "/storage/statistic", "Pemakaian penyimpanan"),
    ie("GET", "/storage/file", "File di penyimpanan Repliz", [...ta, wa]),
  ].map((a) => ({
    ...a,
    id: a.method + " " + a.path,
    group: a.path.split("/").filter(Boolean)[0],
    multipart: !1,
  }));
async function Ji(a) {
  if (Ja && Date.now() - Vi < 36e5) return Ja;
  let e = [a.REPLIZ_SPEC_URL, ...yo].filter(Boolean),
    i = null;
  for (let u of e)
    try {
      let o = await fetch(u, { headers: { Accept: "application/json", Authorization: Gs(a) } });
      if (!o.ok) continue;
      let r = await o.json();
      if (r && r.paths && (r.openapi || r.swagger)) {
        i = r;
        break;
      }
    } catch {}
  if (!i)
    return (
      (Ja = { title: "Repliz Public API", version: "bawaan", builtin: !0, endpoints: Vs }),
      (Vi = Date.now() - 3e6),
      Ja
    );
  let t = (u, o = 0) => {
      if (!u || o > 6) return u || {};
      if (u.$ref) {
        let m = u.$ref.replace(/^#\//, "").split("/"),
          l = i;
        for (let w of m) l = l?.[w];
        return t(l, o + 1);
      }
      if (u.allOf)
        return u.allOf
          .map((m) => t(m, o + 1))
          .reduce(
            (m, l) => ({
              ...m,
              ...l,
              properties: { ...(m.properties || {}), ...(l.properties || {}) },
              required: [...(m.required || []), ...(l.required || [])],
            }),
            {},
          );
      let r = { ...u };
      return (
        delete r.example,
        u.properties &&
          (r.properties = Object.fromEntries(Object.entries(u.properties).map(([m, l]) => [m, t(l, o + 1)]))),
        u.items && (r.items = t(u.items, o + 1)),
        r
      );
    },
    n = Object.fromEntries(Vs.map((u) => [u.id, u.summary])),
    s = [];
  for (let [u, o] of Object.entries(i.paths || {}))
    for (let [r, m] of Object.entries(o)) {
      if (!["get", "post", "put", "patch", "delete"].includes(r)) continue;
      let l = [...(o.parameters || []), ...(m.parameters || [])]
          .map((g) => t(g))
          .filter((g) => g.in !== "header")
          .map((g) => ({
            name: g.name,
            in: g.in,
            required: !!g.required,
            description: (g.description || "").slice(0, 240),
            schema: { ...t(g.schema || {}), example: g.schema?.example },
          })),
        w = t(m.requestBody?.content?.["application/json"]?.schema || null),
        y = u;
      y.startsWith("/public/") && (y = y.slice(7));
      let d = r.toUpperCase() + " " + y;
      s.push({
        id: d,
        method: r.toUpperCase(),
        path: y,
        group: (y.split("/").filter(Boolean)[0] || "").replace(/[{}]/g, ""),
        summary: n[d] || String(m.summary || m.operationId || "").replace(/^API /, ""),
        description: String(m.description || "")
          .trim()
          .split(
            `
`,
          )[0]
          .slice(0, 300),
        tag: (m.tags || [])[0] || "",
        params: l,
        body: w && w.properties ? { required: w.required || [], properties: w.properties } : null,
        multipart: !1,
      });
    }
  return (
    (Ja = { title: i.info?.title || "Repliz Public API", version: i.info?.version || "", endpoints: s }),
    (Vi = Date.now()),
    Ja
  );
}
async function Js(a, e, i, t, n, s) {
  let [u, o] = n;
  if (u !== "repliz") return null;
  let { json: r, deny: m, bad: l, isK: w } = s;
  (s.replizOk ? await s.replizOk(t) : zi(t, w)) ||
    m("Menu Repliz belum diizinkan untuk akun Anda. Hubungi Koordinator (Hak Akses Menu).");
  let y = Po(t, w),
    d = w(t);
  if (!So(e))
    return r({
      configured: !1,
      canWrite: y,
      isKoor: d,
      message:
        "Kunci Repliz belum dipasang. Tambahkan Secret REPLIZ_ACCESS_KEY & REPLIZ_SECRET_KEY di Cloudflare Worker \u2192 Settings \u2192 Variables and Secrets.",
    });
  if (o === "status" && a.method === "GET") {
    let g = await Us(e, "GET", "/me").catch((b) => ({ ok: !1, status: 0, data: { message: b.message } })),
      c = await Ji(e).catch(() => null);
    return r({
      configured: !0,
      canWrite: y,
      isKoor: d,
      ok: g.ok,
      status: g.status,
      me: g.data,
      spec: !!c,
      builtin: !!c?.builtin,
      endpoints: c ? c.endpoints.length : 0,
    });
  }
  if (o === "spec" && a.method === "GET") {
    let g = await Ji(e),
      c = g.endpoints.map((b) => ({ ...b, sensitive: Bs(b.method, b.path) }));
    return r({ configured: !0, canWrite: y, isKoor: d, spec: { ...g, endpoints: c } });
  }
  if (o === "call" && a.method === "POST") {
    let g = await a.json().catch(() => ({})),
      c = String(g.method || "GET").toUpperCase(),
      b = String(g.path || "");
    ((!/^\/[A-Za-z0-9_\-/.{}:%]*$/.test(b) || b.includes("..")) && l("Alamat endpoint tidak valid"),
      ["GET", "POST", "PUT", "PATCH", "DELETE"].includes(c) || l("Metode tidak valid"),
      c !== "GET" &&
        !y &&
        m(
          "Anda hanya bisa melihat data Repliz. Menjadwalkan/mengubah oleh Koordinator, divisi Media, atau PIC Admin Komunitas.",
        ));
    let k = (await Ji(e)).endpoints.find(
      (j) => j.method === c && new RegExp("^" + j.path.replace(/\{[^}]+\}/g, "[^/]+") + "$").test(b),
    );
    (k || l(`Endpoint ${c} ${b} tidak ada di dokumentasi Repliz`),
      Bs(c, k.path) &&
        !d &&
        m("Tindakan ini berisiko (akun/broadcast/otomasi/hapus di platform) \u2014 hanya Koordinator."));
    let h = await Us(e, c, b, {
      query: g.query,
      body: c === "GET" || c === "DELETE" ? void 0 : g.body || {},
    });
    return r({ status: h.status, ok: h.ok, data: h.data });
  }
  return null;
}
var oe = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  Zt = () => new Date().toISOString(),
  Fi = () => q.dbs.find((a) => a.key === "team")?.ds,
  To = "MUAMALAH CIRCLE WEBSITE \u203A VOLUNTEER PROJECT \u203A MC - Volunteer Project";
async function Do(a) {
  let e = await M(a, "projidx", []);
  return (await Promise.all(e.map((i) => M(a, "proj:" + i, null)))).filter(Boolean);
}
var Ao = (a, e) => (a.members || []).some((i) => oe(i.email) === oe(e.email)),
  Wi = (a, e, i) =>
    i(e) ||
    oe(a.owner) === oe(e.email) ||
    (a.members || []).some(
      (t) => oe(t.email) === oe(e.email) && /ketua|koordinator|pj|sekretaris/i.test(t.role || ""),
    ),
  Hi = (a, e, i) => i(e) || oe(a.owner) === oe(e.email);
function Zi(a, e, i) {
  let t = a?.[e],
    n = (t?.[t?.type]?.options || []).map((u) => u.name);
  if (!n.length) return i;
  let s = /selesai|done|complete/i.test(i)
    ? /done|complete|selesai/i
    : /jalan|progress|berjalan/i.test(i)
      ? /progress|jalan/i
      : /not started|belum|to-?do|ditunda/i;
  return n.find((u) => oe(u) === oe(i)) || n.find((u) => s.test(u)) || i;
}
async function zs(a, e, i, t, n, s, u) {
  let [o, r, m, l, w] = s;
  if (o !== "proyek36") return null;
  let { json: y, deny: d, bad: g, isK: c, loadAccessList: b } = u,
    f = a.method,
    k = f === "GET" ? {} : await a.json().catch(() => ({})),
    h = c(t) || t.level === "PIC" || (t.roles || []).some((K) => /volunteer/i.test(K)),
    j = await b(n),
    v = Object.fromEntries(j.map((K) => [oe(K.email), K.level])),
    E = (K) =>
      K.vol || K.jenis === "relawan" || (K.members || []).some((D) => v[oe(D.email)] === "Volunteer"),
    _ = [oe(t.email), oe(t.notionEmail)].filter(Boolean);
  if (!r && f === "GET") {
    let K = await Do(e),
      D = K.map((A) => {
        let T = A.tasks || [],
          L = T.filter(($) => /selesai/i.test($.status)).length;
        return {
          id: A.id,
          source: "web",
          name: A.name,
          goal: A.goal || "",
          status: A.status,
          jenis: E(A) ? "relawan" : "internal",
          start: A.start,
          end: A.end,
          proposalTitle: A.proposalTitle || "",
          notionUrl: A.notionUrl || "",
          notionId: A.notionId || "",
          drive: A.drive || "",
          ownerName: A.ownerName || "",
          members: (A.members || []).map(($) => ({ name: $.name, role: $.role || "" })),
          total: T.length,
          done: L,
          percent: T.length ? Math.round((L / T.length) * 100) : 0,
          canOpen: c(t) || Ao(A, t),
          canEdit: Wi(A, t, c),
          canDelete: Hi(A, t, c),
        };
      }),
      P = new Set(K.map((A) => A.notionId && x(A.notionId)).filter(Boolean)),
      p = t.notionId || j.find((A) => oe(A.email) === oe(t.email))?.notionId || "",
      S = (await Ba(n).catch(() => [])).map((A) => {
        let T = A.team.some((O) => O.email && _.includes(O.email)),
          L =
            A.team.some((O) => O.email && _.includes(O.email) && /lead|ketua/i.test(O.role)) ||
            A.lead.some((O) => oe(O) === oe(t.name)),
          $ = p && A.tasks.some((O) => O.assignees.some((B) => B.id === p));
        return {
          id: A.id,
          source: "notion",
          name: A.name,
          status: A.status,
          format: A.format,
          start: A.start,
          end: A.end,
          lead: A.lead,
          drive: A.drive,
          notionUrl: A.url,
          jenis: "relawan",
          linkedWeb: P.has(x(A.id)),
          members: A.team.filter((O) => O.active).map((O) => ({ name: O.name, role: O.role })),
          total: A.total,
          done: A.done,
          percent: A.percent,
          isMember: !!(T || $),
          canOpen: c(t) || !!(T || $),
          canEdit: c(t) || L,
          canDelete: c(t),
        };
      }),
      I = [];
    {
      let A = await M(e, "projtrash", []);
      I = (await Promise.all(A.map((T) => M(e, "proj:" + T, null))))
        .filter((T) => T && T.deletedAt && (c(t) || oe(T.owner) === oe(t.email)))
        .map((T) => ({ id: T.id, name: T.name, deletedAt: T.deletedAt, deletedBy: T.deletedBy || "" }));
    }
    let C = { status: [], format: [] };
    try {
      let A = await n.getDataSource(q.projects),
        T = (L) => (A.properties?.[L]?.[A.properties?.[L]?.type]?.options || []).map(($) => $.name);
      C = { status: T("Status"), format: T("Format") };
    } catch {}
    return y({
      web: D,
      notion: S,
      trash: I,
      opts: C,
      isK: c(t),
      isManager: h,
      canCreateNotion: h,
      notionLoc: To,
    });
  }
  if (r === "web" && m) {
    let K = await M(e, "proj:" + m, null);
    K || g("Proyek tidak ditemukan");
    let D = () => U(e, "proj:" + K.id, K);
    if (!l && f === "PATCH") {
      Wi(K, t, c) || d("Hanya ketua proyek / Koordinator yang bisa mengubah proyek");
      for (let P of ["name", "goal", "start", "end", "status"])
        k[P] !== void 0 && (K[P] = String(k[P]).slice(0, P === "goal" ? 1500 : 120));
      k.jenis !== void 0 &&
        ((K.jenis = k.jenis === "relawan" ? "relawan" : "internal"), (K.vol = K.jenis === "relawan"));
      for (let P of ["notionUrl", "drive"])
        if (k[P] !== void 0) {
          let p = String(k[P] || "").trim();
          (p && !/^https:\/\//.test(p) && g("Link harus diawali https://"),
            P === "notionUrl" &&
              p &&
              !/notion\.(so|site|com)\//.test(p) &&
              g("Lokasi Notion harus link halaman Notion (notion.so / notion.site)"),
            (K[P] = p.slice(0, 500)));
        }
      return (K.name || g("Nama proyek wajib diisi"), await D(), y({ ok: !0 }));
    }
    if (l === "delete" && f === "POST") {
      (Hi(K, t, c) || d("Hanya pembuat proyek / Koordinator yang bisa menghapus"),
        (K.deletedAt = Zt()),
        (K.deletedBy = t.name),
        await D(),
        await U(
          e,
          "projidx",
          (await M(e, "projidx", [])).filter((p) => p !== K.id),
        ));
      let P = await M(e, "projtrash", []);
      return (P.includes(K.id) || (await U(e, "projtrash", [...P, K.id].slice(-200))), y({ ok: !0 }));
    }
    if (l === "restore" && f === "POST") {
      (Hi(K, t, c) || d("Hanya pembuat proyek / Koordinator"),
        delete K.deletedAt,
        delete K.deletedBy,
        await D());
      let P = await M(e, "projidx", []);
      return (
        P.includes(K.id) || (await U(e, "projidx", [...P, K.id])),
        await U(
          e,
          "projtrash",
          (await M(e, "projtrash", [])).filter((p) => p !== K.id),
        ),
        y({ ok: !0 })
      );
    }
    if (l === "notion" && f === "POST") {
      ((!Wi(K, t, c) || !h) && d("Hubungkan ke Notion oleh Koordinator / PIC"),
        K.notionId && g("Proyek ini sudah terhubung ke Notion"));
      let P = await n.getDataSource(q.projects),
        p = {
          Name: K.name,
          Status: Zi(
            P.properties,
            "Status",
            K.status === "Selesai" ? "Done" : K.status === "Berjalan" ? "In progress" : "Not started",
          ),
        };
      (K.start && (p.Periode = { start: K.start, end: K.end || null }),
        K.drive && (p["Cloud Project"] = K.drive));
      let S = await n.createPage(q.projects, Z(P.properties, p));
      return (
        (K.notionId = S.id),
        (K.notionUrl = S.url || ""),
        await D(),
        n.clearCache("vol-notion"),
        y({ ok: !0, url: K.notionUrl })
      );
    }
    return null;
  }
  if (r === "notion") {
    let K = await n.getDataSource(q.projects),
      D = await Ba(n),
      P = m ? D.find((C) => x(C.id) === x(m)) : null;
    m && !P && l !== "restore" && g("Proyek Notion tidak ditemukan");
    let p =
        P &&
        (P.team.some((C) => C.email && _.includes(C.email) && /lead|ketua/i.test(C.role)) ||
          P.lead.some((C) => oe(C) === oe(t.name))),
      S = h || p,
      I = () => {
        let C = {};
        if (
          (k.name !== void 0 && (C.Name = String(k.name).trim().slice(0, 150)),
          k.status && (C.Status = Zi(K.properties, "Status", String(k.status))),
          k.format !== void 0 && (C.Format = String(k.format || "")),
          k.start !== void 0 && (C.Periode = k.start ? { start: k.start, end: k.end || null } : null),
          k.drive !== void 0)
        ) {
          let A = String(k.drive || "").trim();
          (A && !/^https:\/\//.test(A) && g("Link Drive harus diawali https://"), (C["Cloud Project"] = A));
        }
        return C;
      };
    if (!m && f === "POST") {
      h || d("Proyek baru di Notion dibuat oleh Koordinator / PIC");
      let C = I();
      (C.Name || g("Nama proyek wajib diisi"),
        C.Status || (C.Status = Zi(K.properties, "Status", "Not started")));
      let A = await n.createPage(q.projects, Z(K.properties, C));
      return (n.clearCache("vol-notion"), y({ ok: !0, id: A.id, url: A.url }));
    }
    if (m && !l && f === "PATCH") {
      S || d("Hanya Koordinator / PIC / Lead proyek yang bisa mengubah");
      let C = I();
      (C.Name === "" && g("Nama proyek wajib diisi"), await n.updatePage(P.id, Z(K.properties, C)));
      let A = 0;
      if (C.Name && C.Name !== P.name) {
        let T = Fi(),
          L = [];
        if (T) {
          let O = await n.getDataSource(T);
          for (let B of P.team) B.id && L.push([B.id, Z(O.properties, { Event: C.Name })]);
        }
        let $ = await n.getDataSource(q.taskBoard);
        for (let O of P.tasks) L.push([O.id, Z($.properties, { Event: C.Name })]);
        for (let [O, B] of L.slice(0, 120)) (await n.updatePage(O, B).catch(() => {}), A++);
      }
      return (n.clearCache("vol-notion"), y({ ok: !0, synced: A }));
    }
    if (m && l === "trash" && f === "POST")
      return (
        c(t) || d("Hapus proyek Notion hanya oleh Koordinator"),
        await n.trashPage(P.id, !0),
        n.clearCache("vol-notion"),
        y({ ok: !0, undo: P.id })
      );
    if (m && l === "restore" && f === "POST")
      return (
        c(t) || d("Hanya Koordinator"),
        await n.trashPage(m, !1),
        n.clearCache("vol-notion"),
        y({ ok: !0 })
      );
    if (m && l === "team" && !w && f === "POST") {
      S || d("Hanya Koordinator / PIC / Lead proyek yang bisa menambah anggota");
      let C = Fi();
      C || g("Database tim Notion belum diatur");
      let A = await n.getDataSource(C),
        T = Array.isArray(k.members) ? k.members : [k],
        L = [];
      for (let O of T.slice(0, 30)) {
        let B = oe(O.email),
          G = B ? j.find((N) => oe(N.email) === B) : null,
          X = String(O.name || G?.name || "")
            .trim()
            .slice(0, 120);
        if (
          (X || g("Nama anggota wajib diisi"),
          B && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(B) && g("Format email tidak valid: " + B),
          B && P.team.some((N) => N.email === B && N.active))
        )
          continue;
        let H = { Name: X, Event: P.name, Role: String(O.role || "Anggota").slice(0, 60), Status: "Active" };
        (B && (H.Email = B),
          O.wa && A.properties["Nomor WhatsApp"] && (H["Nomor WhatsApp"] = String(O.wa).slice(0, 30)),
          await n.createPage(C, Z(A.properties, H)),
          L.push({ name: X, email: B }));
      }
      n.clearCache("vol-notion");
      let $ = L.map((O) => O.email).filter((O) => O && j.some((B) => oe(B.email) === O));
      return (
        $.length &&
          (await Q(e, $, {
            kind: "info",
            title: `\u{1F64B} Anda tergabung di proyek "${P.name}"`,
            body: `Ditambahkan oleh ${t.name}. Lihat tugas & tim di menu Proyek.`,
            link: "#/proyek/n-" + x(P.id),
          })),
        y({ ok: !0, added: L })
      );
    }
    if (m && l === "team" && w && f === "PATCH") {
      S || d("Hanya Koordinator / PIC / Lead proyek");
      let C = P.team.find((L) => x(L.id || "") === x(w));
      C || g("Anggota tidak ditemukan di tim proyek ini");
      let A = await n.getDataSource(Fi()),
        T = {};
      return (
        k.role !== void 0 && (T.Role = String(k.role || "Anggota").slice(0, 60)),
        k.active !== void 0 && (T.Status = k.active ? "Active" : "Non Active"),
        await n.updatePage(C.id, Z(A.properties, T)),
        n.clearCache("vol-notion"),
        y({ ok: !0 })
      );
    }
  }
  return null;
}
var Io = ["lihat-sebagai", "statistik", "hak-akses", "pengaturan", "riwayat"];
async function Fs(a, e, i, t, n, s) {
  let [, u, o] = n,
    { json: r, isSuper: m, loadAccessList: l } = s,
    w = a.method,
    y = w === "GET" ? {} : await a.json().catch(() => ({})),
    d = m(t, e) && !i.viewAs,
    g = async () =>
      (
        await Promise.all((await M(e, "aksesreqidx", [])).slice(-300).map((c) => M(e, "aksesreq:" + c, null)))
      ).filter(Boolean);
  if (!u && w === "GET") {
    let c = (await g()).sort((f, k) => String(k.created).localeCompare(String(f.created))),
      b = c.filter((f) => oe(f.email) === oe(i.email));
    return r({
      isK: d,
      items: d ? c : b,
      mine: b,
      pending: d ? c.filter((f) => f.status === "Menunggu").length : 0,
    });
  }
  if (!u && w === "POST") {
    let c = String(y.key || "").slice(0, 60),
      b = String(y.label || c).slice(0, 120),
      f = String(y.purpose || "")
        .trim()
        .slice(0, 1500);
    if (!c || !/^[a-z0-9:_-]+$/i.test(c)) return r({ error: "Halaman tidak valid" }, 400);
    if (Io.includes(c)) return r({ error: "Halaman ini khusus Koordinator dan tidak bisa diajukan" }, 400);
    if (f.length < 10) return r({ error: "Jelaskan tujuan/alasan minimal 10 karakter" }, 400);
    if ((await g()).some((_) => oe(_.email) === oe(i.email) && _.key === c && _.status === "Menunggu"))
      return r({ error: "Pengajuan untuk halaman ini masih menunggu keputusan Koordinator" }, 400);
    let h = /^\d{4}-\d{2}-\d{2}$/.test(y.until || "") ? y.until : "",
      j = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        key: c,
        label: b,
        purpose: f,
        need: String(y.need || "").slice(0, 600),
        until: h,
        link: /^#\/[\w\-/?=&:%.]*$/.test(y.link || "") ? y.link : "",
        email: i.email,
        name: i.name,
        level: i.level,
        divisi: i.divisi || "",
        status: "Menunggu",
        created: Zt(),
      };
    (await U(e, "aksesreq:" + j.id, j),
      await U(e, "aksesreqidx", [...(await M(e, "aksesreqidx", [])), j.id].slice(-400)));
    let E = (await l(s.notion)).filter((_) => _.active && _.level === "Koordinator").map((_) => _.email);
    return (
      await Q(e, E, {
        kind: "akun",
        title: `\u{1F510} Pengajuan akses: ${b}`,
        body: `${i.name} (${i.level}${i.divisi ? " \xB7 " + i.divisi : ""}): ${f.slice(0, 140)}`,
        link: "#/akses-request",
      }),
      r({ ok: !0, item: j })
    );
  }
  if (u && o === "decide" && w === "POST") {
    if (!d) return r({ error: "Keputusan pengajuan akses khusus Koordinator" }, 403);
    let c = await M(e, "aksesreq:" + u, null);
    if (!c) return r({ error: "Pengajuan tidak ditemukan" }, 404);
    if (c.status !== "Menunggu") return r({ error: "Pengajuan ini sudah diputuskan" }, 400);
    let b = !!y.approve,
      f = String(y.reason || "")
        .trim()
        .slice(0, 1e3);
    if (f.length < 5)
      return r({ error: b ? "Tulis alasan / catatan persetujuan" : "Tulis alasan penolakan" }, 400);
    let k = y.until !== void 0 ? (/^\d{4}-\d{2}-\d{2}$/.test(y.until || "") ? y.until : "") : c.until;
    if (b) {
      let h = JSON.parse((await e.MC_KV.get("access_cfg")) || "{}");
      h.user = h.user || {};
      let j = oe(c.email),
        v = h.user[j] || { show: [], hide: [] };
      ((v.show = [...new Set([...(v.show || []), c.key])]),
        (v.hide = (v.hide || []).filter((E) => E !== c.key)),
        (v.exp = { ...(v.exp || {}) }),
        k ? (v.exp[c.key] = k) : delete v.exp[c.key],
        (v.by = t.name),
        (v.at = Zt()),
        (h.user[j] = v),
        await e.MC_KV.put("access_cfg", JSON.stringify(h)));
    }
    return (
      Object.assign(c, {
        status: b ? "Disetujui" : "Ditolak",
        reason: f,
        until: b ? k : c.until,
        decidedBy: t.name,
        decidedAt: Zt(),
      }),
      await U(e, "aksesreq:" + c.id, c),
      await Q(e, [c.email], {
        kind: "akun",
        title: b ? `\u2705 Akses "${c.label}" disetujui` : `\u274C Pengajuan akses "${c.label}" ditolak`,
        body: `${b ? "Alasan/catatan" : "Alasan"}: ${f}${b && k ? ` \xB7 berlaku s.d. ${k}` : ""}`,
        link: (b && c.link) || "#/akses-request",
      }),
      r({ ok: !0, item: c })
    );
  }
  return r({ error: "Tidak ditemukan" }, 404);
}
var $a = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  ut = () => new Date().toISOString(),
  Ae = (a) =>
    String(a ?? "").replace(
      /[&<>"']/g,
      (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e],
    ),
  Ko = () => {
    let a = new Uint8Array(18);
    return (crypto.getRandomValues(a), [...a].map((e) => e.toString(16).padStart(2, "0")).join(""));
  },
  Ws = (a) => a && (!a.exp || a.exp > ut()) && !a.revoked;
async function Hs(a, e, i, t, n, s, u) {
  let [o, r] = n;
  if (o !== "share") return null;
  let { json: m, deny: l, bad: w, isK: y } = s,
    d = a.method,
    g = "shareidx:" + $a(i.email);
  if (!r && d === "GET") {
    let c = await M(e, g, []),
      b = (await Promise.all(c.map((f) => M(e, "share:" + f, null))))
        .filter(Boolean)
        .map((f) => ({ ...f, url: u + "/s/" + f.token, active: Ws(f) }));
    return m({ items: b.sort((f, k) => String(k.created).localeCompare(String(f.created))) });
  }
  if (!r && d === "POST") {
    let c = await a.json().catch(() => ({})),
      b = c.kind === "ptask" ? "ptask" : "task",
      f = "";
    if (b === "task") {
      let j = await Di(t, String(c.id || ""), i, s);
      f = J(j.page).title;
    } else {
      let j = await M(e, "proj:" + String(c.pid || ""), null);
      (j || w("Proyek tidak ditemukan"),
        y(i) ||
          i.level === "Pembina" ||
          (j.members || []).some((E) => $a(E.email) === $a(i.email)) ||
          l("Anda bukan anggota proyek ini"));
      let v = (j.tasks || []).find((E) => E.id === c.id);
      (v || w("Tugas tidak ditemukan"), (f = v.title));
    }
    let k = Math.min(365, Math.max(0, Number(c.days ?? 30))),
      h = {
        token: Ko(),
        kind: b,
        id: String(c.id),
        pid: b === "ptask" ? String(c.pid) : "",
        title: String(f).slice(0, 160),
        allowNote: !!c.allowNote,
        label: String(c.label || "").slice(0, 80),
        by: i.email,
        byName: i.name,
        created: ut(),
        exp: k ? new Date(Date.now() + k * 864e5).toISOString() : "",
        views: 0,
      };
    return (
      await U(e, "share:" + h.token, h),
      await U(e, g, [...(await M(e, g, [])), h.token].slice(-200)),
      m({ ok: !0, item: { ...h, url: u + "/s/" + h.token } })
    );
  }
  if (r && d === "DELETE") {
    let c = await M(e, "share:" + r, null);
    return (
      c || w("Link tidak ditemukan"),
      $a(c.by) !== $a(i.email) && !y(i) && l("Hanya pembuat link / Koordinator yang bisa mencabut"),
      (c.revoked = ut()),
      await U(e, "share:" + r, c),
      m({ ok: !0 })
    );
  }
  return null;
}
function Co(a) {
  return a == null || a === ""
    ? ""
    : Array.isArray(a)
      ? a
          .map((e) => (typeof e == "object" ? e.name || e.title || e.url || "" : e))
          .filter(Boolean)
          .join(", ")
      : typeof a == "object"
        ? a.start
          ? String(a.start).slice(0, 16).replace("T", " ") +
            (a.end ? " \u2013 " + String(a.end).slice(0, 16).replace("T", " ") : "")
          : a.name || a.url || ""
        : String(a);
}
var _o = /^(created|last edited|completed at|audit|bobot|poin)/i;
async function Eo(a, e, i) {
  if (i.kind === "ptask") {
    let o = await M(a, "proj:" + i.pid, null),
      r = o?.tasks?.find((l) => l.id === i.id);
    if (!r) return null;
    let m = o.members.find((l) => $a(l.email) === $a(r.assignee))?.name || "";
    return {
      title: r.title,
      context: "Proyek: " + o.name,
      props: [
        ["Status", r.status],
        ["Tahap", r.phase],
        ["Ditugaskan ke", m],
        ["Deadline", r.deadline],
        ["Prioritas", r.priority],
      ].filter(([, l]) => l),
      note: r.note || "",
      blocks: [],
      notes: (r.shareNotes || []).slice(-30),
    };
  }
  let t = await e.getPage(i.id).catch(() => null);
  if (!t || t.in_trash || t.archived) return null;
  let n = J(t),
    s = await Re(e, i.id).catch(() => []),
    u = Object.entries(n.props || {})
      .filter(([o]) => !_o.test(o))
      .map(([o, r]) => [o, Co(r)])
      .filter(([, o]) => o && o !== n.title)
      .slice(0, 14);
  return { title: n.title, context: "", props: u, note: "", blocks: s, notes: [] };
}
function Zs(a) {
  let e = (i) =>
    (i || [])
      .map((t) => {
        let n = Ae(t.t);
        return (
          t.b && (n = `<b>${n}</b>`),
          t.i && (n = `<i>${n}</i>`),
          t.c && (n = `<code>${n}</code>`),
          t.h &&
            /^https?:\/\//.test(t.h) &&
            (n = `<a href="${Ae(t.h)}" target="_blank" rel="noopener">${n}</a>`),
          n
        );
      })
      .join("");
  return (a || [])
    .map((i) => {
      let t = i.children ? Zs(i.children) : "",
        n = e(i.text);
      switch (i.type) {
        case "heading_1":
        case "heading_2":
        case "heading_3":
          return `<h3>${n}</h3>${t}`;
        case "bulleted_list_item":
        case "numbered_list_item":
          return `<div class="li">\u2022 ${n}${t ? `<div class="sub">${t}</div>` : ""}</div>`;
        case "to_do":
          return `<div class="li">${i.checked ? "\u2611" : "\u2610"} ${n}</div>${t}`;
        case "quote":
        case "callout":
          return `<div class="call">${i.icon || ""} ${n}${t}</div>`;
        case "divider":
          return "<hr>";
        case "image":
          return i.url ? `<img src="${Ae(i.url)}" alt="">` : "";
        case "bookmark":
        case "embed":
        case "link_preview":
        case "file":
        case "pdf":
        case "video":
          return i.url
            ? `<p><a href="${Ae(i.url)}" target="_blank" rel="noopener">\u{1F517} ${Ae(i.name || i.url)}</a></p>`
            : "";
        case "child_page":
        case "child_database":
        case "link_to_page":
          return "";
        default:
          return n || t ? `<p>${n}</p>${t}` : "";
      }
    })
    .join("");
}
var dt = (
  a,
  e,
) => `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${Ae(a)} \xB7 Muamalah Circle</title>
<style>:root{--g:#0b6e4f;--gold:#b8860b;--ink:#10231b;--mut:#5b6b64;--line:#dfe9e4}*{box-sizing:border-box}body{margin:0;font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;background:#f4f8f6;color:var(--ink)}
.top{background:linear-gradient(135deg,#063d2c,#0b6e4f);color:#fff;padding:18px max(5vw,16px)}.top b{font-size:15px}.top span{opacity:.8;font-size:13px;display:block}
main{max-width:760px;margin:0 auto;padding:20px max(4vw,16px) 40px}.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;margin-bottom:14px}
h1{font-size:clamp(22px,4vw,30px);line-height:1.2;margin:0 0 4px}.ctx{color:var(--mut);font-size:14px}.kv{display:grid;grid-template-columns:minmax(110px,30%) 1fr;gap:8px 12px;margin-top:12px;font-size:15px}.kv div:nth-child(odd){color:var(--mut)}
h3{font-size:17px;margin:14px 0 6px}.li{margin:4px 0}.sub{padding-left:16px}.call{background:#f1f7f4;border-radius:10px;padding:10px;margin:8px 0}img{max-width:100%;border-radius:10px}a{color:var(--g)}
.note{border-left:3px solid var(--gold);padding:6px 10px;margin:8px 0;background:#fffaf0;border-radius:6px;font-size:15px}.note small{color:var(--mut)}
textarea,input{width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px;margin-top:6px}button{background:var(--g);color:#fff;border:0;border-radius:10px;padding:11px 18px;font:700 15px system-ui;margin-top:10px;cursor:pointer}
.foot{color:var(--mut);font-size:13px;text-align:center;margin-top:18px}.badge{display:inline-block;background:#fff3cd;color:#6b4e00;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700}</style></head><body>
<div class="top"><b>\u{1F517} Muamalah Circle \xB7 Tugas yang dibagikan</b><span>Link ini hanya membuka tugas di bawah \u2014 tidak memberi akses ke halaman lain.</span></div><main>${e}</main></body></html>`;
async function Ys(a, e, i, t) {
  let n = t.split("/")[2] || "",
    s = (l, w = 200) =>
      new Response(l, {
        status: w,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex",
        },
      });
  if (!/^[a-f0-9]{36}$/.test(n))
    return s(
      dt(
        "Link tidak valid",
        '<div class="card"><h1>Link tidak valid</h1><p>Periksa kembali link yang Anda terima.</p></div>',
      ),
      404,
    );
  let u = await M(e, "share:" + n, null);
  if (!Ws(u))
    return s(
      dt(
        "Link tidak berlaku",
        `<div class="card"><h1>Link tidak berlaku</h1><p>${u?.revoked ? "Link ini sudah dicabut oleh pembuatnya." : u ? "Masa berlaku link ini sudah habis." : "Link tidak ditemukan."} Minta link baru kepada pengurus yang membagikannya.</p></div>`,
      ),
      410,
    );
  if (a.method === "POST") {
    if (!u.allowNote)
      return s(dt("Tidak diizinkan", '<div class="card"><p>Link ini hanya untuk dilihat.</p></div>'), 403);
    let l = await a.formData().catch(() => null),
      w = String(l?.get("name") || "")
        .trim()
        .slice(0, 60),
      y = String(l?.get("text") || "")
        .trim()
        .slice(0, 1500);
    if (l?.get("website")) return Response.redirect(new URL("/s/" + n, a.url).toString(), 303);
    if (w.length >= 2 && y.length >= 2) {
      let d = ut();
      if (u.kind === "ptask") {
        let g = await M(e, "proj:" + u.pid, null),
          c = g?.tasks?.find((b) => b.id === u.id);
        c &&
          ((c.shareNotes = [...(c.shareNotes || []), { name: w, text: y, at: d }].slice(-50)),
          await U(e, "proj:" + g.id, g));
      } else
        await i
          .appendChildren(u.id, [
            {
              object: "block",
              type: "callout",
              callout: {
                icon: { emoji: "\u{1F517}" },
                rich_text: [
                  {
                    type: "text",
                    text: {
                      content: `Catatan via link berbagi \u2014 ${w} (${d.slice(0, 16).replace("T", " ")} UTC): ${y}`,
                    },
                  },
                ],
              },
            },
          ])
          .catch(() => {});
      await Q(e, [u.by], {
        kind: "tugas",
        title: `\u{1F517} Catatan baru di "${u.title}"`,
        body: `${w}: ${y.slice(0, 140)}`,
        link: u.kind === "ptask" ? "#/proyek/" + u.pid : "#/kerja",
      }).catch(() => {});
    }
    return Response.redirect(new URL("/s/" + n + "?ok=1", a.url).toString(), 303);
  }
  let o = await Eo(e, i, u).catch(() => null);
  if (!o)
    return s(
      dt(
        "Tugas tidak tersedia",
        '<div class="card"><h1>Tugas tidak tersedia</h1><p>Tugas ini sudah dihapus atau dipindahkan.</p></div>',
      ),
      404,
    );
  ((u.views = (u.views || 0) + 1), (u.lastView = ut()), await U(e, "share:" + n, u).catch(() => {}));
  let r = new URL(a.url).searchParams.get("ok"),
    m = `<div class="card"><h1>${Ae(o.title || u.title)}</h1><div class="ctx">${Ae(o.context)}${o.context ? " \xB7 " : ""}Dibagikan oleh ${Ae(u.byName)}${u.exp ? ` \xB7 berlaku s.d. ${Ae(u.exp.slice(0, 10))}` : ""}</div>
    <div class="kv">${o.props.map(([l, w]) => `<div>${Ae(l)}</div><div>${Ae(w)}</div>`).join("")}</div>${o.note ? `<h3>Catatan</h3><p>${Ae(o.note)}</p>` : ""}</div>
    ${o.blocks.length ? `<div class="card"><h3 style="margin-top:0">Detail tugas</h3>${Zs(o.blocks)}</div>` : ""}
    ${o.notes.length ? `<div class="card"><h3 style="margin-top:0">Catatan dari link berbagi</h3>${o.notes.map((l) => `<div class="note"><b>${Ae(l.name)}</b> <small>${Ae(String(l.at).slice(0, 16).replace("T", " "))}</small><br>${Ae(l.text)}</div>`).join("")}</div>` : ""}
    ${u.allowNote ? `<div class="card"><h3 style="margin-top:0">Kirim catatan / progres</h3>${r ? '<p class="badge">\u2713 Terkirim \u2014 terima kasih</p>' : ""}<form method="post"><input name="name" required minlength="2" placeholder="Nama Anda"><textarea name="text" rows="3" required minlength="2" placeholder="Progres, link hasil kerja, atau pertanyaan\u2026"></textarea><input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px"><button>Kirim ke pengurus</button></form></div>` : ""}
    <div class="foot">Muamalah Circle \xB7 <a href="/">muamalahcircle</a></div>`;
  return s(dt(o.title || u.title, m));
}
var Yi = /^(done|selesai|complete|completed|sudah|beres)/i,
  Xs = (a) =>
    (a || [])
      .map((e) => e.plain_text || "")
      .join("")
      .trim();
async function $o(a, e, i) {
  let t = "smcsop:" + x(i),
    n = await M(a, t, null);
  if (n && Date.now() - n.t < 18e4) return n.v;
  let s = await e.getChildren(i),
    u = [],
    o = "Checklist",
    r = async (y, d = 0) => {
      for (let g of y)
        if ((/^heading_/.test(g.type) && (o = Xs(g[g.type]?.rich_text) || o), g.type === "child_database"))
          try {
            let b = (await e.getDatabase(g.id)).data_sources?.[0]?.id;
            if (!b) continue;
            let f = await e.getDataSource(b),
              { results: k } = await e.query(b, { all: !0 }),
              h = f.properties || {},
              j = (S) => Object.entries(h).find(([, I]) => I.type === S)?.[0],
              v = j("checkbox"),
              E =
                j("status") ||
                Object.entries(h).find(([S, I]) => I.type === "select" && /status/i.test(S))?.[0],
              _ = j("people"),
              K = j("date"),
              D = Object.entries(h).find(([, S]) => S.type === "relation")?.[0],
              P = k.filter((S) => !S.in_trash && !S.archived).map(J),
              p = !!D && P.some((S) => (S.props[D] || []).some((I) => x(I.id || I) === x(i)));
            (p && (P = P.filter((S) => (S.props[D] || []).some((I) => x(I.id || I) === x(i)))),
              u.push({
                title: o,
                dbTitle:
                  Xs(g.child_database?.title ? [{ plain_text: g.child_database.title }] : []) ||
                  f.title?.[0]?.plain_text ||
                  "Checklist",
                dsId: b,
                related: p,
                doneProp: v || E || "",
                doneType: v ? "checkbox" : E ? h[E].type : "",
                doneValue:
                  (E && (h[E][h[E].type]?.options || []).map((S) => S.name).find((S) => Yi.test(S))) || "",
                rows: P.map((S) => ({
                  id: S.id,
                  title: S.title || "(tanpa judul)",
                  done: v ? !!S.props[v] : E ? Yi.test(String(S.props[E] || "")) : !1,
                  status: (E && S.props[E]) || "",
                  people: _ ? (S.props[_] || []).map((I) => I.name).filter(Boolean) : [],
                  deadline: (K && S.props[K]?.start) || "",
                })),
              }));
          } catch {}
        else
          g.has_children &&
            d < 2 &&
            ["column_list", "column", "toggle", "synced_block"].includes(g.type) &&
            (await r(await e.getChildren(g.id).catch(() => []), d + 1));
    };
  await r(s);
  let m = u.reduce((y, d) => y + d.rows.length, 0),
    l = u.reduce((y, d) => y + d.rows.filter((g) => g.done).length, 0),
    w = { sections: u, total: m, done: l, percent: m ? Math.round((l / m) * 100) : 0 };
  return (await U(a, t, { t: Date.now(), v: w }, 86400), w);
}
async function Qs(a, e, i, t, n, s) {
  let [u, o, r] = n;
  if (u !== "smc") return null;
  let { json: m, deny: l, bad: w, isK: y } = s,
    d =
      y(i) ||
      i.level === "PIC" ||
      (i.level === "Staff" && ["program", "media", "multimedia", "admin-komunitas"].includes(i.divKey));
  if (o && r === "sop" && a.method === "GET") return m({ ...(await $o(e, t, o)), canWrite: d });
  d ||
    l("Checklist SMC diubah oleh panitia (Koordinator, PIC, staff Program/Media/Multimedia/Admin Komunitas)");
  let g = await a.json().catch(() => ({}));
  if (o && r === "toggle" && a.method === "POST") {
    let c = await t.getDataSource(String(g.dsId || "")),
      b = String(g.prop || ""),
      f = c.properties?.[b];
    f || w("Kolom status checklist tidak ditemukan");
    let k =
      f.type === "checkbox"
        ? !!g.done
        : g.done
          ? String(g.doneValue || "Done")
          : (f[f.type]?.options || []).map((h) => h.name).find((h) => !Yi.test(h)) || "Not started";
    return (
      await t.updatePage(o, Z(c.properties, { [b]: k })),
      g.pageId && (await U(e, "smcsop:" + x(g.pageId), null, 60)),
      m({ ok: !0 })
    );
  }
  if (o && r === "add" && a.method === "POST") {
    let c = String(g.title || "")
      .trim()
      .slice(0, 160);
    c || w("Nama tugas wajib diisi");
    let b = await t.getDataSource(String(g.dsId || "")),
      f = Object.entries(b.properties).find(([, j]) => j.type === "title")?.[0],
      k = Object.entries(b.properties).find(([, j]) => j.type === "relation")?.[0],
      h = { [f]: c };
    return (
      k && g.related && (h[k] = [o]),
      await t.createPage(b.id || g.dsId, Z(b.properties, h)),
      await U(e, "smcsop:" + x(o), null, 60),
      m({ ok: !0 })
    );
  }
  return null;
}
var Qt = "mc_session",
  Xi = "mc_state",
  V = (a, e = 200, i = {}) =>
    new Response(JSON.stringify(a), {
      status: e,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...i },
    }),
  ze = class extends Error {
    constructor(e, i) {
      (super(i), (this.status = e));
    }
  },
  ae = (a = "Anda tidak punya akses ke data ini") => {
    throw new ze(403, a);
  },
  se = (a) => {
    throw new ze(400, a);
  };
function Oo() {
  return new Date(Date.now() + 252e5).toISOString().slice(0, 16).replace("T", " ");
}
function Qi(a = new Date()) {
  return new Date(a.getTime() + 252e5).toISOString().slice(0, 19) + "+07:00";
}
var le = (a) =>
    String(a || "")
      .trim()
      .toLowerCase(),
  pt = (a) => (String(a || "").match(/folders\/([A-Za-z0-9_-]+)/) || [])[1] || null;
function Xe(a) {
  let e = le(a);
  return (e && ee.find((i) => le(i.name) === e || i.aliases.some((t) => le(t) === e))) || null;
}
var ga = (a) => ee.find((e) => e.key === a) || null;
function Wa(a) {
  return { Koordinator: "K", PIC: "P", Staff: "S", Pembina: "B", Volunteer: "V" }[a.level] || "S";
}
var xo = [
    ...q.pages.map((a) => ({ group: "Volunteer", title: a.title, icon: a.icon, page: a.page, roles: "KPV" })),
    {
      group: "Volunteer",
      title: "Project Volunteer",
      icon: "\u{1F4BC}",
      ds: q.projects,
      roles: "KPV",
      write: "KP",
    },
    {
      group: "Volunteer",
      title: "Task Board Volunteer",
      icon: "\u{1F4CB}",
      ds: q.taskBoard,
      roles: "KPV",
      write: "KPV",
    },
    ...q.dbs.map((a) => ({
      group: "Volunteer",
      title: a.title,
      icon: a.icon,
      ds: a.ds,
      roles: "KPV",
      write: "KPV",
    })),
  ],
  Lo = [
    { group: "Database Website", title: "Jurnal Keuangan", icon: "\u{1F4D2}", ds: $e, roles: "K", write: "" },
    {
      group: "Database Website",
      title: "Kegiatan Program",
      icon: "\u{1F3AA}",
      ds: Ce,
      roles: "KP",
      write: "K",
    },
    {
      group: "Database Website",
      title: "Checklist Kegiatan",
      icon: "\u2611\uFE0F",
      ds: be,
      roles: "KP",
      write: "K",
    },
  ],
  tr = [
    ...ii
      .filter(
        (a) => !(a.page && q.pages.some((e) => x(e.page) === x(a.page))) && !(a.page && x(a.page) === x(bt)),
      )
      .map((a) => (x(a.ds || "") === x(Za) ? { ...a, write: "KP" } : a)),
    ...ln,
    ...xo,
    ...Lo,
    {
      group: "Program & Kajian",
      title: "Database Kajian",
      icon: "\u{1F54C}",
      ds: ce,
      roles: "K",
      write: "K",
    },
    {
      group: "Database Website",
      title: "Feedback Website",
      icon: "\u{1F4AC}",
      ds: Ve,
      roles: "K",
      write: "",
    },
    {
      group: "Database Website",
      title: "Riwayat Aktivitas",
      icon: "\u{1F575}\uFE0F",
      ds: ra,
      roles: "K",
      write: "",
    },
  ],
  te = (a) => a.level === "Koordinator",
  qt = (a) => (a.roles || []).includes("Bendahara"),
  Mo = (a) => a.level === "Pembina" || (a.roles || []).includes("Pembina"),
  ir = (a) => tr.filter((e) => e.roles.includes(Wa(a))),
  mt = (a) => te(a) || qt(a) || (a.divKey === "finance" && (a.level === "PIC" || a.level === "Staff"));
async function nr(a, e) {
  if (te(e)) return !0;
  let i = (a.MC_KV && JSON.parse((await a.MC_KV.get("access_cfg")) || "null")) || {},
    t = i.user?.[le(e.email)];
  return t?.hide?.includes("repliz")
    ? !1
    : t?.show?.includes("repliz")
      ? !0
      : [e.level, ...(qt(e) ? ["Bendahara"] : [])].some((s) => (i.hide?.[s] || []).includes("repliz"))
        ? !1
        : zi(e, te);
}
var qs = (a) => te(a) || qt(a) || (a.divKey === "finance" && a.level === "PIC"),
  Oa = (a, e) => te(a) || (a.level === "PIC" && a.divKey === e);
async function Fa(a, e) {
  if (a.notionId) return a.notionId;
  let i = (await ke(e).catch(() => [])).find((t) => t.email === a.email);
  return i?.notionId ? i.notionId : e.userIdByEmail(a.notionEmail || i?.notionEmail || a.email);
}
async function ke(a) {
  return a.cached("access-list", 120, async () => {
    let { results: e } = await a.query(Pe, { all: !0 });
    return e
      .map(J)
      .map((i) => ({
        name: i.props.Nama || "",
        email: le(i.props.Email),
        notionEmail: le(i.props["Email Notion"]),
        notionId: (i.props["Akun Notion"] || [])[0]?.id || "",
        level: i.props.Level || "Staff",
        divisi: i.props.Divisi || "",
        roles: i.props["Peran Khusus"] || [],
        jabatan: i.props.Jabatan || "",
        active: !!i.props.Aktif,
        id: i.id,
        jobdesk: i.props.Jobdesk || "",
        wa: i.props.WhatsApp || "",
      }));
  });
}
async function No(a, e, i, t) {
  let n = String(a.ADMIN_EMAILS || "")
      .split(",")
      .map(le)
      .filter(Boolean),
    s = null;
  try {
    s = (await ke(e)).find((r) => r.email === le(i) && r.active) || null;
  } catch (o) {
    if (!n.includes(le(i))) throw o;
  }
  if (
    (!s &&
      n.includes(le(i)) &&
      (s = {
        name: t.name,
        email: le(i),
        level: "Koordinator",
        divisi: "Koordinator",
        roles: [],
        jabatan: "Admin Website",
      }),
    !s)
  )
    return null;
  let u = Xe(s.divisi);
  return {
    email: le(i),
    notionEmail: s.notionEmail || "",
    notionId: s.notionId || "",
    name: s.name || t.name || i,
    picture: t.picture || "",
    level: s.level,
    divisi: s.divisi,
    divKey: u?.key || null,
    roles: s.roles,
    jabatan: s.jabatan,
  };
}
function Ro(a) {
  let e = new Set();
  for (let i of ir(a)) e.add(x(i.page || i.ds));
  if (a.level === "PIC" && a.divKey) {
    let i = ga(a.divKey);
    [i.page, i.todo, i.jobdesk, i.report, ...i.extra.map((t) => t.ds)].forEach((t) => t && e.add(x(t)));
  }
  if (a.level !== "PIC" && a.divKey) {
    let i = ga(a.divKey);
    [
      i.page,
      i.todo,
      i.jobdesk,
      i.report,
      ...i.extra.map((t) => t.ds),
      ...(i.pages || []).map((t) => t.page),
    ].forEach((t) => t && e.add(x(t)));
  }
  return (
    (a.level === "Volunteer" || a.level === "PIC") && e.add(x(rn)),
    (a.divKey === "program" || a.level === "PIC") && [jt, Ce, be, St].forEach((i) => e.add(x(i))),
    mt(a) && e.add(x($e)),
    a.divKey === "media" && [tt, it].forEach((i) => e.add(x(i))),
    ["program", "multimedia", "media"].includes(a.divKey) && e.add(x(ce)),
    e
  );
}
async function Bo(a, e, i) {
  let t = [],
    n = { id: x(e), kind: i };
  for (let s = 0; s < 8 && n; s++) {
    t.push(n.id);
    let u = "parent:" + n.id,
      o = await a.cached(u, 3600, async () => {
        let m = n.kind ? [n.kind] : ["page", "data_source", "database", "block"];
        for (let l of m)
          try {
            if (l === "page") return { parent: (await a.getPage(n.id)).parent, extra: [] };
            if (l === "data_source") return { parent: (await a.getDataSource(n.id)).parent, extra: [] };
            if (l === "database") {
              let w = await a.getDatabase(n.id);
              return { parent: w.parent, extra: (w.data_sources || []).map((y) => y.id) };
            }
            if (l === "block") return { parent: (await a.getBlock(n.id)).parent, extra: [] };
          } catch (w) {
            if (!(w instanceof oa)) throw w;
          }
        return null;
      });
    if (!o) break;
    o.extra.forEach((m) => t.push(x(m)));
    let r = o.parent || {};
    r.type === "page_id"
      ? (n = { id: x(r.page_id), kind: "page" })
      : r.type === "data_source_id"
        ? (n = { id: x(r.data_source_id), kind: "data_source" })
        : r.type === "database_id"
          ? (n = { id: x(r.database_id), kind: "database" })
          : r.type === "block_id"
            ? (n = { id: x(r.block_id), kind: "block" })
            : (n = null);
  }
  return t;
}
async function an(a, e, i, t) {
  if (te(a)) return;
  let n = Ro(a);
  n.has(x(i)) || (await Bo(e, i, t)).some((u) => n.has(u)) || ae();
}
function sr(a) {
  return [Pe, $e, ...Object.values(me).map((e) => e.ds)].map(x).includes(x(a));
}
function rr(a) {
  let e = x(a);
  return ee
    .filter((i) => [i.todo, i.jobdesk, i.report, ...i.extra.map((t) => t.ds)].map(x).includes(e))
    .map((i) => i.key);
}
function qi(a, e) {
  let i = x(e);
  return sr(i)
    ? !1
    : te(a)
      ? !0
      : a.level !== "PIC"
        ? !1
        : rr(i).includes(a.divKey) || i === x(be) || i === x(Ce)
          ? !0
          : i === x(ce)
            ? ["program", "multimedia"].includes(a.divKey)
            : !![q.taskBoard, q.projects, ...q.dbs.map((t) => t.ds)].map(x).includes(i);
}
function Yt(a, e) {
  let i = x(e);
  return sr(i) && !(te(a) && i === x(Pe))
    ? !1
    : te(a)
      ? !0
      : a.level === "PIC" &&
        (rr(i).includes(a.divKey) || (i === x(ce) && ["program", "multimedia"].includes(a.divKey)));
}
function ya(a, e) {
  let i = x(e);
  if (te(a) || ([tt, it].map(x).includes(i) && a.divKey === "media")) return !0;
  let t = tr.find((n) => n.ds && x(n.ds) === i);
  if (t && (t.write || "").includes(Wa(a))) return !0;
  if (a.level === "PIC" && a.divKey) {
    let n = ga(a.divKey);
    if (
      [n.todo, n.jobdesk, n.report, ...n.extra.map((s) => s.ds)].map(x).includes(i) ||
      (i === x(ce) && ["program", "multimedia"].includes(a.divKey))
    )
      return !0;
  }
  return !1;
}
async function Xt(a, e) {
  try {
    return await a.getDataSource(e);
  } catch (i) {
    if (!(i instanceof oa)) throw i;
    let n = (await a.getDatabase(e)).data_sources?.[0]?.id;
    if (!n) throw new ze(404, "Database tidak ditemukan");
    return a.getDataSource(n);
  }
}
function fa(a) {
  let e = Object.entries(a),
    i = (t, n) =>
      (e.find(([s, u]) => u.type === t && n.some((o) => le(s) === le(o))) ||
        e.find(([, s]) => s.type === t) ||
        [])[0] || null;
  return {
    title: i("title", ["Nama Tugas", "Name", "Task"]),
    assignee: i("people", ["Assigned To", "Assignee", "PIC"]),
    status:
      (e.find(([t, n]) => n.type === "status" && le(t) === "status") ||
        e.find(([, t]) => t.type === "status") ||
        [])[0] || null,
    priority:
      (e.find(([t, n]) => (n.type === "status" || n.type === "select") && le(t).includes("priority")) ||
        [])[0] || null,
    deadline: i("date", ["Deadline", "Due", "Tanggal"]),
    completed: (e.find(([t, n]) => n.type === "date" && le(t) === "completed at") || [])[0] || null,
    bobot: (e.find(([t, n]) => n.type === "select" && le(t).includes("bobot")) || [])[0] || null,
    note: (e.find(([t, n]) => n.type === "rich_text" && le(t) === "keterangan") || [])[0] || null,
  };
}
function Ha(a, e, i) {
  let t = a[e];
  if (!t || t.type !== "status" || !i) return "todo";
  for (let n of t.status.groups || [])
    if (
      (t.status.options || [])
        .filter((u) => n.option_ids.includes(u.id))
        .map((u) => u.name)
        .includes(i)
    ) {
      let u = le(n.name);
      return u.includes("complete") ? "done" : u.includes("progress") ? "progress" : "todo";
    }
  return "todo";
}
async function ft(a, e, i) {
  let t = await a.getDataSource(e.todo),
    n = fa(t.properties),
    { results: s } = await a.query(e.todo, {
      filter: i,
      sorts: n.deadline ? [{ property: n.deadline, direction: "ascending" }] : void 0,
      all: !i,
    }),
    u = t.properties[n.status]?.status?.options?.map((o) => o.name) || [];
  return {
    shape: n,
    statusOptions: u,
    tasks: s.map(J).map((o) => {
      let r = (n.deadline && o.props[n.deadline]?.start) || null,
        m = n.status ? o.props[n.status] : null,
        l = Ha(t.properties, n.status, m);
      return {
        id: o.id,
        url: o.url,
        title: o.title,
        status: m,
        group: l,
        priority: n.priority ? o.props[n.priority] : null,
        deadline: r,
        overdue: l !== "done" && r && new Date(r) < new Date(),
        assignees: n.assignee ? o.props[n.assignee] || [] : [],
        bobot: n.bobot ? o.props[n.bobot] : null,
        note: n.note ? o.props[n.note] : null,
        completedAt: (n.completed && o.props[n.completed]?.start) || null,
        edited: o.edited,
        created: o.created,
        division: e.key,
        divisionName: e.name,
      };
    }),
  };
}
function gt(a) {
  let e = { total: a.length, todo: 0, progress: 0, done: 0, overdue: 0 };
  for (let i of a) (e[i.group]++, i.overdue && e.overdue++);
  return e;
}
async function ia(a) {
  if ((a.headers.get("Content-Type") || "").includes("multipart/form-data")) {
    let t = await a.formData(),
      n = JSON.parse(t.get("values") || "{}"),
      s = [];
    for (let [u, o] of t.entries())
      u.startsWith("file:") &&
        typeof o == "object" &&
        o &&
        o.size > 0 &&
        s.push({ prop: u.slice(5), file: o });
    return {
      values: n,
      files: s,
      raw: Object.fromEntries([...t.entries()].filter(([, u]) => typeof u == "string")),
    };
  }
  let i = await a.json().catch(() => ({}));
  return { values: i.values || i, files: [], raw: i };
}
async function Uo(a, e, i) {
  if (!e.length) return { links: {}, folder: null };
  for (let s of e) s.file.size > 25 * 1024 * 1024 && se(`File "${s.file.name}" lebih dari 25 MB`);
  let t = await a.folderPath(i),
    n = {};
  for (let s of e) {
    let u = await a.upload(s.file, t.id);
    n[s.prop] = n[s.prop] ? n[s.prop] + " , " + u.url : u.url;
  }
  return { links: n, folder: t };
}
function er(a, e, i, t) {
  for (let [n, s] of Object.entries(i))
    if (a[n]?.type === "files") {
      let o = t.filter((r) => r.prop === n).map((r) => r.file.name);
      e[n] = s.split(" , ").map((r, m) => ({ name: o[m] || "file", url: r }));
    } else e[n] = s;
}
var Hc = {
    async scheduled(a, e, i) {
      e.MC_KV && !e.MC_KV.__mc && (e.MC_KV = Ui(e.MC_KV));
      let t = Dt(e),
        n = Da(e),
        s = (e.PUBLIC_URL || "").replace(/\/$/, ""),
        u = async () => {
          let o = await xi(e, t, n).catch(() => null);
          (o && (await Li(e, t, n, s, o, () => ke(t), Q).catch(() => {})),
            a.cron === "0 0 * * *" || !a.cron
              ? (await dr(e).catch((r) => console.error("reminder", r)),
                await Ni(e, t, { taskShape: fa, loadAccessList: ke, json: V, deny: ae, isK: te }, n, s).catch(
                  (r) => Va(e, "cron:apresiasi", r.message),
                ),
                await _s(e, t, { taskShape: fa, loadAccessList: ke, json: V, deny: ae, isK: te }).catch((r) =>
                  Va(e, "cron:puncak", r.message),
                ),
                await Qn(e).catch((r) => Va(e, "cron:ringkasan-email", r.message)))
              : await Oi(e, t, n).catch((r) => Va(e, "cron:backup", r.message)));
        };
      i.waitUntil(u());
    },
    async fetch(a, e, i) {
      e.MC_KV && !e.MC_KV.__mc && (e.MC_KV = Ui(e.MC_KV));
      try {
        return await Fo(a, e, i);
      } catch (t) {
        let n = t.status && t.status >= 400 && t.status < 600 ? t.status : 500,
          s =
            t instanceof oa
              ? t.status === 404
                ? Yo(t)
                : t.status === 429 || t.status >= 500
                  ? "Notion sedang sibuk. Tunggu beberapa detik lalu klik Coba lagi."
                  : "Notion: " + t.message
              : t.message || "Terjadi kesalahan";
        return (
          n >= 500 && (console.error(t), i?.waitUntil?.(Va(e, new URL(a.url).pathname, s))),
          new URL(a.url).pathname.startsWith("/api/")
            ? V({ error: s }, n === 401 ? 401 : n)
            : new Response(s, { status: n, headers: { "Content-Type": "text/plain; charset=utf-8" } })
        );
      }
    },
  },
  ar = (a) => Uint8Array.from(atob(a), (e) => e.charCodeAt(0)),
  Vo = `self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "Muamalah Circle", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Muamalah Circle", { body: d.body || "", icon: "/logo.png", badge: "/logo.png", tag: d.tag || undefined, renotify: !!d.tag, data: { url: d.url || "/" } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) if ("focus" in c) { c.navigate ? c.navigate(url) : null; return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
self.addEventListener("fetch", () => {});
`;
async function Go(a, e, i, t, n, s, u) {
  let [, o] = u,
    r = await ke(t),
    m = (l) => Xe(l.divisi)?.key || null;
  if (o === "pics" && a.method === "GET")
    return V({
      pics: Object.fromEntries(
        ee.map((l) => [
          l.key,
          r.filter((w) => w.active && w.level === "PIC" && m(w) === l.key).map((w) => w.name),
        ]),
      ),
    });
  if (o && o !== "request" && a.method === "GET") {
    let l = ga(o);
    if (!l) throw new ze(404, "Divisi tidak ditemukan");
    let w = new Set(r.filter((c) => c.active && m(c) === l.key && c.notionId).map((c) => c.notionId)),
      y = Object.fromEntries(r.filter((c) => c.notionId).map((c) => [c.notionId, c])),
      d = [],
      g = [];
    return (
      await Promise.all(
        ee.map(async (c) => {
          try {
            let b = await t.cached("crossdiv:" + c.key, 120, () => ft(t, c));
            for (let f of b.tasks) {
              let k = (f.assignees || []).map((v) => v.id),
                h = /📨 Request dari (.+?) \(([^)]+)\)/.exec(String(f.note || "")),
                j = h && [l.name, ...(l.aliases || [])].map(le).includes(le(h[2]));
              if (c.key === l.key && h && !j) {
                d.push({ ...f, fromDiv: `${h[2]} \xB7 request ${h[1]}`, fromKey: null });
                continue;
              }
              if (c.key !== l.key && j) {
                g.push({ ...f, toDivs: [c.name + " (request)"] });
                continue;
              }
              (c.key !== l.key &&
                k.some((v) => w.has(v)) &&
                d.push({ ...f, fromDiv: c.name, fromKey: c.key }),
                c.key === l.key &&
                  k.some((v) => !w.has(v)) &&
                  g.push({
                    ...f,
                    toDivs: [...new Set(k.filter((v) => !w.has(v)).map((v) => y[v]?.divisi || "Lainnya"))],
                  }));
            }
          } catch {}
        }),
      ),
      V({ incoming: d, outgoing: g })
    );
  }
  if (o === "request" && a.method === "POST") {
    let l = await a.json().catch(() => ({})),
      w = ga(l.divKey);
    w || se("Pilih divisi tujuan");
    let y = String(l.title || "").trim();
    y || se("Judul permintaan wajib diisi");
    let d = await t.getDataSource(w.todo),
      g = fa(d.properties),
      c = r.filter((p) => p.active && p.level === "PIC" && m(p) === w.key),
      b = [];
    for (let p of c) {
      let S = p.notionId || (await t.userIdByEmail(p.notionEmail || p.email).catch(() => null));
      S && b.push(S);
    }
    let f = i.divisi || i.level,
      k = l.forward && l.forward.title ? l.forward : null,
      j = `${
        k
          ? `\u27A1\uFE0F Lanjutan dari tugas "${String(k.title).slice(0, 150)}" (sudah selesai di ${f}).${
              k.link
                ? `
Hasil: ` + String(k.link).slice(0, 300)
                : ""
            }
`
          : ""
      }${String(l.brief || "").trim()}

\u{1F4E8} Request dari ${i.name} (${f}) melalui website.`.trim(),
      v = { [g.title]: y };
    (g.note && (v[g.note] = j.slice(0, 1900)),
      g.deadline && l.deadline && (v[g.deadline] = l.deadline),
      g.priority && l.priority && (v[g.priority] = l.priority),
      g.assignee && b.length && (v[g.assignee] = b));
    let E = await t.createPage(w.todo, Z(d.properties, v));
    (t.clearCache("dash:"), t.clearCache("crossdiv:"));
    let _ = c.map((p) => p.email),
      K = _.length ? [] : r.filter((p) => p.active && p.level === "Koordinator").map((p) => p.email),
      D = [...new Set([..._, ...K])],
      P = "#/divisi/" + w.key + "?tab=todo";
    return (
      D.length &&
        (await ve({ env: e, google: n, origin: s }, D, {
          kind: "tugas",
          title: k ? `\u27A1\uFE0F Diteruskan dari ${f}: ${y}` : `\u{1F4E8} Request dari ${f}: ${y}`,
          body: k
            ? `${i.name} (${f}) meneruskan hasil tugas "${k.title}" ke ${w.name}. Sudah masuk ke To Do ${w.name} \u2014 silakan PIC membagikannya ke anggota.`
            : `${i.name} (${f}) meminta bantuan divisi ${w.name}. Permintaan sudah masuk ke To Do ${w.name} \u2014 silakan PIC membagikannya ke anggota.`,
          rows: [
            ["Permintaan", y],
            ["Dari", `${i.name} \xB7 ${f}`],
            ["Untuk divisi", w.name],
            ["Deadline", l.deadline ? String(l.deadline).slice(0, 16).replace("T", " ") : "-"],
          ],
          link: P,
          cta: "Buka To Do",
          exclude: i.email,
        }).catch(() => {})),
      V({ ok: !0, row: J(E), notified: D.length, pics: c.map((p) => p.name) })
    );
  }
  return null;
}
var Jo = null,
  zo = null;
async function Fo(a, e, i) {
  let t = new URL(a.url),
    n = t.pathname,
    s = e.PUBLIC_URL ? e.PUBLIC_URL.replace(/\/$/, "") : t.origin,
    u = t.protocol === "https:",
    o = Dt(e),
    r = Da(e);
  if (a.method === "GET" && (n === "/" || n === "/index.html"))
    return new Response(await Na("h", Jn), {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
    });
  if (n === "/app.css")
    return new Response(await Na("c", zn), {
      headers: { "Content-Type": "text/css; charset=utf-8", "Cache-Control": "public, max-age=300" },
    });
  if (n === "/app.js")
    return new Response(await Na("j", Fn), {
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    });
  if (n === "/sw.js")
    return new Response(Vo, {
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-cache",
        "Service-Worker-Allowed": "/",
      },
    });
  if (n === "/manifest.webmanifest")
    return new Response(
      JSON.stringify({
        name: "Muamalah Circle MIS",
        short_name: "Muamalah Circle",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#0b6e4f",
        icons: [
          { src: "/logo.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/logo.png", sizes: "512x512", type: "image/png", purpose: "any" },
        ],
      }),
      { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "public, max-age=3600" } },
    );
  if (n === "/logo.png")
    return new Response((Jo ||= ar(gi)), {
      headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" },
    });
  if (n === "/favicon.png" || n === "/favicon.ico" || n === "/apple-touch-icon.png")
    return new Response((zo ||= ar(Wn || gi)), {
      headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" },
    });
  if (n === "/api/public/landing" && a.method === "GET") {
    let h = await ot(e, o, { google: r }).catch((j) => ({ error: j.message }));
    return V(h, 200, { "Cache-Control": "public, max-age=300" });
  }
  if (/^\/s\/[^/]+$/.test(n) && ["GET", "POST"].includes(a.method)) return Ys(a, e, o, n);
  if (n === "/api/public/daftar" && a.method === "POST") return Ss(a, e, o, ke);
  if (n.startsWith("/media/foto/")) return Ds(e, o, r, n.split("/").pop(), i);
  if (n === "/favicon.svg")
    return new Response(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b6e4f"/><stop offset="1" stop-color="#16a571"/></linearGradient><linearGradient id="y" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8860b"/><stop offset="1" stop-color="#f5d061"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><circle cx="32" cy="32" r="17" fill="none" stroke="url(#y)" stroke-width="5"/><circle cx="32" cy="32" r="6" fill="url(#y)"/></svg>',
      { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } },
    );
  if (n === "/privasi" || n === "/ketentuan") {
    let h = n === "/privasi",
      j = h ? "Kebijakan Privasi" : "Syarat Penggunaan",
      v = h
        ? `<p>Website MIS Muamalah Circle adalah aplikasi internal untuk pengurus dan volunteer komunitas Muamalah Circle. Halaman ini menjelaskan data apa yang kami gunakan dan bagaimana kami menjaganya.</p>
<h2>Data yang digunakan</h2><ul>
<li><b>Akun Google pengguna</b>: hanya nama, alamat email, dan foto profil, untuk login dan menentukan hak akses sesuai jabatan.</li>
<li><b>Data kerja komunitas</b>: tugas, notulensi, pengajuan, laporan, dan catatan keuangan yang disimpan di Notion milik Muamalah Circle.</li>
<li><b>Akun Google komunitas</b> (dihubungkan oleh Koordinator): Google Drive untuk menyimpan file kerja, Google Calendar untuk jadwal rapat, dan Gmail untuk mengirim email notifikasi dan pengingat kepada pengurus.</li></ul>
<h2>Penggunaan data</h2><p>Data hanya dipakai untuk keperluan kerja internal Muamalah Circle. Data tidak dijual, tidak dibagikan kepada pihak ketiga, dan tidak dipakai untuk iklan. Penggunaan data dari Google API mengikuti <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, termasuk ketentuan Limited Use.</p>
<h2>Penyimpanan & keamanan</h2><p>Website tidak menyimpan kata sandi. Login memakai akun Google. Kunci akses disimpan terenkripsi di Cloudflare. Sesi login berlaku maksimal 12 jam.</p>
<h2>Hak pengguna</h2><p>Pengguna dapat meminta akses dicabut atau datanya diperbaiki dengan menghubungi Koordinator, dan dapat mencabut izin aplikasi kapan saja di <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>.</p>`
        : `<p>Dengan menggunakan Website MIS Muamalah Circle, pengguna menyetujui ketentuan berikut.</p><ul>
<li>Website hanya untuk pengurus dan volunteer yang terdaftar oleh Koordinator Muamalah Circle.</li>
<li>Pengguna wajib menjaga kerahasiaan data komunitas dan menggunakannya hanya untuk keperluan kerja komunitas.</li>
<li>Hak akses mengikuti jabatan (Koordinator, PIC, Staff, Volunteer, Pembina) dan dapat diubah atau dicabut oleh Koordinator.</li>
<li>Data yang dimasukkan tersimpan di Notion dan Google Drive milik Muamalah Circle.</li>
<li>Website disediakan apa adanya untuk mendukung kerja komunitas.</li></ul>`;
    return new Response(
      `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${j} \xB7 Muamalah Circle</title><link rel="icon" href="/favicon.png" type="image/png">
<style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:0 auto;padding:40px 20px;line-height:1.65;color:#11221b;background:#fff}h1{color:#0b6e4f}h2{font-size:18px;margin-top:28px}a{color:#0b6e4f}.top{color:#b8860b;font-weight:700;letter-spacing:.08em;font-size:12px;text-transform:uppercase}</style></head>
<body><div class="top"><img src="/logo.png" alt="" width="44" height="44" style="vertical-align:middle;margin-right:8px">Muamalah Circle</div><h1>${j}</h1>${v}<p style="margin-top:32px;color:#5d6e66;font-size:14px">Kontak: muamalahcircle@gmail.com \xB7 <a href="/privasi">Kebijakan Privasi</a> \xB7 <a href="/ketentuan">Syarat Penggunaan</a> \xB7 <a href="/">Masuk ke website</a></p></body></html>`,
      { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" } },
    );
  }
  if (n === "/auth/login") {
    if (!e.GOOGLE_CLIENT_ID)
      return new Response("GOOGLE_CLIENT_ID belum diisi di Cloudflare. Lihat Panduan langkah 3.", {
        status: 500,
      });
    if (t.origin !== s) return Je(s + n);
    let h = crypto.randomUUID();
    return new Response(null, {
      status: 302,
      headers: {
        Location: pi(e, s, { state: "login:" + h, scope: $n }),
        "Set-Cookie": Ma(Xi, h, { maxAge: 600, secure: u }),
      },
    });
  }
  if (n === "/auth/logout")
    return new Response(null, {
      status: 302,
      headers: { Location: "/", "Set-Cookie": Ma(Qt, "", { maxAge: 0, secure: u }) },
    });
  if (n === "/auth/callback") {
    let h = t.searchParams.get("state") || "",
      [j, v] = h.split(":");
    if (!v || fi(a, Xi) !== v) return Je("/?error=state");
    if (t.searchParams.get("error")) return Je("/?error=cancel");
    let E = await xn(e, s, t.searchParams.get("code")),
      _ = await Ln(E.access_token);
    if (!_.email_verified) return Je("/?error=unverified");
    if (j === "connect") {
      let S = await en(a, e);
      return !S || !te(S)
        ? Je("/?error=forbidden")
        : E.refresh_token
          ? e.MC_KV
            ? (await e.MC_KV.put("google_refresh_token", E.refresh_token),
              (globalThis.__mcGConn = null),
              await e.MC_KV.put(
                "google_account",
                JSON.stringify({ email: _.email, name: _.name, at: Oo(), by: S.email, scope: E.scope || "" }),
              ),
              Je("/#/pengaturan?google=ok"))
            : Je("/#/pengaturan?google=nokv")
          : Je("/#/pengaturan?google=norefresh");
    }
    let K = await No(e, o, _.email, _);
    if (!K) return Je("/?error=notregistered&email=" + encodeURIComponent(_.email));
    let D = await Vn(e.SESSION_SECRET, { ...K, exp: Date.now() + 12 * 3600 * 1e3 }),
      P = bs(e, _.email, _.picture).catch(() => {});
    i?.waitUntil ? i.waitUntil(P) : await P;
    let p = $i(e, o, K, { jenis: "Masuk", aksi: "Masuk ke website", menu: "Login" });
    return (
      i?.waitUntil ? i.waitUntil(p) : await p,
      new Response(null, {
        status: 302,
        headers: { Location: "/#/", "Set-Cookie": Ma(Qt, D, { secure: u }) },
      })
    );
  }
  if (n === "/auth/google-connect") {
    if (t.origin !== s) return Je(s + n);
    let h = await en(a, e);
    if (!h || !te(h)) return Je("/?error=forbidden");
    let j = crypto.randomUUID();
    return new Response(null, {
      status: 302,
      headers: {
        Location: pi(e, s, { state: "connect:" + j, scope: On, offline: !0 }),
        "Set-Cookie": Ma(Xi, j, { maxAge: 600, secure: u }),
      },
    });
  }
  if (!n.startsWith("/api/")) return Je("/");
  e.__origin || (e.__origin = s);
  let m = await en(a, e);
  if (!m) return V({ error: "Silakan masuk terlebih dahulu" }, 401);
  if (a.method !== "GET" && a.headers.get("X-MC") !== "1") return V({ error: "Permintaan tidak valid" }, 400);
  let l = await Ei(m, e, () => ke(o), Xe);
  if (!l)
    return V({ error: "Akun Anda sudah tidak aktif. Hubungi Koordinator." }, 401, {
      "Set-Cookie": Ma(Qt, "", { maxAge: 0, secure: u }),
    });
  let w = n.split("/").filter(Boolean).slice(1),
    [y, d, g, c] = w;
  if (y === "usage" && a.method === "POST")
    return a.headers.get("X-View-As") ? V({ ok: !0, skipped: !0 }) : V(await xs(a, e, l));
  if (y === "usage" && a.method === "GET")
    return ba(l, e)
      ? V(await Ls(e, t.searchParams.get("days"), await ke(o)))
      : V({ error: "Khusus Koordinator / super admin" }, 403);
  let f = (await Os(a, e, l, () => ke(o), Ei, Xe)).u;
  if (f.viewAs && a.method !== "GET" && a.headers.get("X-View-As-Edit") !== "1")
    return V(
      {
        error:
          "Mode \u201CLihat sebagai\u201D hanya untuk melihat. Aktifkan \u201CBoleh mengubah\u201D atau kembali ke akun Anda.",
      },
      403,
    );
  if ((f.viewAs && a.headers.get("X-View-As-Edit") === "1" && (f.viewAs.edit = !0), y === "aksesreq"))
    return Fs(a, e, f, l, w, { json: V, isSuper: ba, loadAccessList: ke, notion: o });
  if (y === "access-cfg") {
    if (a.method === "GET")
      return V((e.MC_KV && JSON.parse((await e.MC_KV.get("access_cfg")) || "null")) || { hide: {} });
    if (!d && a.method === "PUT") {
      if (!ba(l, e)) return V({ error: "Khusus Koordinator / super admin" }, 403);
      let h = await a.json().catch(() => ({})),
        j = {};
      for (let [_, K] of Object.entries(h.hide || {}))
        ["PIC", "Staff", "Volunteer", "Pembina", "Bendahara"].includes(_) &&
          (j[_] = (Array.isArray(K) ? K : []).map(String).slice(0, 60));
      let v = JSON.parse((await e.MC_KV.get("access_cfg")) || "{}"),
        E = { ...v, hide: j, ver: Number(h.ver) || v.ver || 0, by: l.name, at: new Date().toISOString() };
      return (await e.MC_KV.put("access_cfg", JSON.stringify(E)), V(E));
    }
    if (d === "user" && a.method === "PUT") {
      if (!ba(l, e)) return V({ error: "Khusus Koordinator" }, 403);
      let h = await a.json().catch(() => ({})),
        j = String(h.email || "")
          .trim()
          .toLowerCase();
      if (!j.includes("@")) return V({ error: "Email anggota tidak valid" }, 400);
      let v = (D) => (Array.isArray(D) ? D : []).map(String).slice(0, 80),
        E = JSON.parse((await e.MC_KV.get("access_cfg")) || "{}");
      E.user = E.user || {};
      let _ = v(h.show),
        K = v(h.hide);
      return (
        _.length || K.length
          ? (E.user[j] = { show: _, hide: K, by: l.name, at: new Date().toISOString() })
          : delete E.user[j],
        await e.MC_KV.put("access_cfg", JSON.stringify(E)),
        V({ ok: !0, user: E.user[j] || null })
      );
    }
  }
  if (y === "me") {
    let h = ee
      .filter((j) => Oa(f, j.key) || f.divKey === j.key)
      .map((j) => ({ key: j.key, name: j.name, icon: j.icon, drive: j.drive, manage: Oa(f, j.key) }));
    return V({
      user: f,
      viewAs: f.viewAs || null,
      accessCfg: (e.MC_KV && JSON.parse((await e.MC_KV.get("access_cfg")) || "null")) || null,
      isSuper: !f.viewAs && ba(l, e),
      lpOp: await Vt(e, f, te).catch(() => !1),
      realSuper: ba(l, e),
      letter: Wa(f),
      isBendahara: qt(f),
      isPembina: Mo(f),
      isFinance: mt(f),
      stages: Ta(f),
      divisions: h,
      allDivisions: ee.map((j) => ({ key: j.key, name: j.name, icon: j.icon })),
      library: ir(f).map((j) => ({
        group: j.group,
        title: j.title,
        icon: j.icon,
        id: j.page || j.ds,
        kind: j.page ? "page" : "db",
      })),
      volunteer: { hub: q.hub, projects: q.projects, taskBoard: q.taskBoard, dbs: q.dbs, pages: q.pages },
      ids: {
        notulensi: Ee,
        sop: Za,
        sopJobdesk: yt,
        smcSop: St,
        linkPenting: wt,
        weekly: Ne,
        checkin: qe,
        kegiatan: Ce,
        checklist: be,
        jurnal: $e,
        kajian: ce,
        berita: We,
        feedback: Ve,
        audit: ra,
        struktur: Pt,
        smcPage: jt,
        access: Pe,
      },
      divisionTags: Fe,
      sopGeneral: on,
      accounts: mt(f) ? await wi(e, vt) : vt,
      hira: e.HIRA_ON === "1",
      repliz: await nr(e, f),
      lists: Le,
      links: {
        driveRoot: `https://drive.google.com/drive/folders/${e.DRIVE_ROOT_FOLDER_ID || Be}`,
        struktur: ti,
        volunteer: sn,
        notionRoot: `https://www.notion.so/${ht.replace(/-/g, "")}`,
        calendarEmbed:
          e.GOOGLE_CALENDAR_ID && e.GOOGLE_CALENDAR_ID !== "primary" ? e.GOOGLE_CALENDAR_ID : null,
      },
      features: { zoom: La(e), google: await r.connected().catch(() => !1) },
      health: te(f) && e.MC_KV ? JSON.parse((await e.MC_KV.get("health")) || "null") : null,
      lastSeen: await (async () => {
        if (!e.MC_KV || f.viewAs) return null;
        let j = await e.MC_KV.get("seen:" + f.email);
        return (
          (!j || Date.now() - new Date(j).getTime() > 6 * 36e5) &&
            (await e.MC_KV.put("seen:" + f.email, new Date().toISOString(), { expirationTtl: 400 * 86400 })),
          j
        );
      })(),
      rootPage: ht,
      koordinatorPage: bt,
    });
  }
  if (y === "dashboard") return V(await o.cached("dash:" + f.email, 45, () => Wo(f, o)));
  if (y === "page" && d && g === "blocks" && c && a.method === "GET")
    return (await an(f, o, d, "page"), V({ blocks: await Re(o, c) }));
  if (y === "page" && d && a.method === "GET") return Ho(f, o, d);
  let k = await Zo(a, e, t, f, o, r, s, w);
  if (a.method !== "GET" && k.status < 400) {
    let h = Ks(a.method, w);
    if (h) {
      let j = $i(e, o, f.viewAs ? { ...f, name: `${f.name} (diubah oleh ${f.viewAs.byName})` } : f, h);
      i?.waitUntil ? i.waitUntil(j) : await j;
    }
  }
  return k;
}
async function or(a, e, i, t = new Set()) {
  let n = [],
    s = {},
    u = [];
  await Promise.all(
    ee.map(async (o) => {
      let r = t.has(o.key);
      try {
        if (r) {
          let m = await ft(e, o);
          ((s[o.key] = m.statusOptions),
            i && n.push(...m.tasks.filter((l) => l.assignees.some((w) => w.id === i))),
            u.push({ key: o.key, name: o.name, icon: o.icon, ...gt(m.tasks) }));
        } else if (i) {
          let m = await e.getDataSource(o.todo),
            l = fa(m.properties);
          if (!l.assignee) return;
          let w = await ft(e, o, { property: l.assignee, people: { contains: i } });
          ((s[o.key] = w.statusOptions), n.push(...w.tasks));
        }
      } catch {
        r && u.push({ key: o.key, name: o.name, icon: o.icon, error: !0, ...gt([]) });
      }
    }),
  );
  try {
    let o = [...new Set([a.email, a.notionEmail].filter(Boolean))],
      { results: r } = await e.query(be, {
        filter:
          o.length > 1
            ? { or: o.map((l) => ({ property: "Email PIC", email: { equals: l } })) }
            : { property: "Email PIC", email: { equals: a.email } },
        all: !0,
      }),
      m = new Map();
    for (let l of r.map(J)) {
      let w = (l.props.Kegiatan || [])[0];
      w &&
        !m.has(w) &&
        m.set(
          w,
          e
            .getPage(w)
            .then((y) => J(y).title)
            .catch(() => "Kegiatan"),
        );
    }
    for (let l of r.map(J)) {
      let w = l.props.Status || "Belum",
        y = l.props.Deadline?.start || null,
        d = w === "Selesai" ? "done" : w === "Proses" ? "progress" : "todo",
        g = (l.props.Kegiatan || [])[0];
      n.push({
        id: l.id,
        url: l.url,
        title: l.title,
        status: w,
        group: d,
        priority: l.props.Tahap || null,
        deadline: y,
        overdue: d !== "done" && y && new Date(y + (y.length === 10 ? "T23:59:59+07:00" : "")) < new Date(),
        assignees: [],
        bobot: null,
        note: l.props.Catatan || null,
        completedAt: null,
        edited: l.edited,
        created: l.created,
        source: "checklist",
        division: "kegiatan",
        divisionName: "Kegiatan: " + (g ? await m.get(g) : "-"),
      });
    }
    s.kegiatan = ["Belum", "Proses", "Selesai"];
  } catch {}
  if (i)
    try {
      let o = await e.getDataSource(q.taskBoard),
        { results: r } = await e.query(q.taskBoard, {
          filter: { property: "Assign", people: { contains: i } },
          all: !0,
        });
      for (let m of r.map(J)) {
        let l = m.props.Status,
          w = Ha(o.properties, "Status", l),
          y = m.props.Deadline?.start || null;
        n.push({
          id: m.id,
          url: m.url,
          title: m.title,
          status: l,
          group: w,
          priority: m.props["Skala Prioritas"] || null,
          deadline: y,
          overdue: w !== "done" && y && new Date(y) < new Date(),
          assignees: m.props.Assign || [],
          bobot: m.props.Event || null,
          note: m.props.Keterangan || null,
          completedAt: null,
          edited: m.edited,
          created: m.created,
          source: "volunteer",
          division: "volunteer",
          divisionName: "Volunteer Project",
        });
      }
      s.volunteer = (o.properties.Status?.status?.options || []).map((m) => m.name);
    } catch {}
  if (i)
    try {
      let o = await e.getDataSource(ce),
        r = ["Admin Zoom", "Livestreamer", "Operator OBS"].filter((m) => o.properties[m]?.type === "people");
      if (r.length) {
        let { results: m } = await e.query(ce, {
          filter: { or: r.map((l) => ({ property: o.properties[l].id, people: { contains: i } })) },
          all: !0,
        });
        for (let l of m.map(J)) {
          if (l.props["Status Pelaksanaan"] === "Done" && l.props["Status Piket Multimedia"] === "Selesai")
            continue;
          let w = l.props["Status Piket Multimedia"] || "Belum Diatur",
            y = Ha(o.properties, "Status Piket Multimedia", w),
            d = l.props["Tanggal Kajian"]?.start || null,
            g = r.filter((c) => (l.props[c] || []).some((b) => b.id === i));
          n.push({
            id: l.id,
            url: l.url,
            title: `\u{1F39B}\uFE0F Piket ${g.join(" + ")}: ${l.title}`,
            status: w,
            group: y,
            priority: l.props["Kebutuhan Multimedia"] || null,
            deadline: d,
            overdue: y !== "done" && d && new Date(d) < new Date(),
            assignees: [],
            bobot: null,
            note: l.props.Pemateri ? "Pemateri: " + l.props.Pemateri : null,
            completedAt: null,
            edited: l.edited,
            created: l.created,
            source: "kajian",
            division: "kajian",
            divisionName: "Piket Multimedia (Kajian)",
          });
        }
        s.kajian = (o.properties["Status Piket Multimedia"]?.status?.options || []).map((l) => l.name);
      }
    } catch {}
  return (
    n.sort((o, r) => String(o.deadline || "9999").localeCompare(String(r.deadline || "9999"))),
    u.sort((o, r) => ee.findIndex((m) => m.key === o.key) - ee.findIndex((m) => m.key === r.key)),
    { mine: n, statusOptions: s, divisionSummaries: u }
  );
}
async function tn(a) {
  return a.cached("pengajuan-all", 20, async () => {
    let e = {};
    return (await Promise.all(Object.keys(me).map(async (i) => (e[i] = await jn(a, i).catch(() => [])))), e);
  });
}
async function Wo(a, e) {
  let i = { mine: null, divisions: [], waiting: [], pengajuanMine: 0 },
    t = await Fa(a, e),
    n = new Set(ee.filter((l) => Oa(a, l.key)).map((l) => l.key)),
    s = await or(a, e, t, n);
  i.divisions = s.divisionSummaries;
  let u = s.mine.filter((l) => l.group !== "done"),
    o = Date.now() + 3 * 864e5;
  i.mine = {
    ...gt(s.mine),
    linked: !!t,
    upcoming: u.slice(0, 6),
    recent: u
      .filter((l) => l.created && Date.now() - new Date(l.created).getTime() < 7 * 864e5)
      .sort((l, w) => String(w.created).localeCompare(String(l.created)))
      .slice(0, 6),
    dueSoon: u
      .filter(
        (l) =>
          l.deadline &&
          new Date(l.deadline.length === 10 ? l.deadline + "T23:59:59+07:00" : l.deadline).getTime() <= o,
      )
      .slice(0, 8),
  };
  let r = Ta(a),
    m = await tn(e);
  for (let [l, w] of Object.entries(m))
    for (let y of w) {
      let d = y.status,
        g = de.find((c) => d === "Menunggu " + c.label);
      (g &&
        r.includes(g.key) &&
        i.waiting.push({
          type: l,
          typeTitle: me[l].label,
          id: y.id,
          title: y.judul,
          kode: y.kode,
          at: g.label,
        }),
        d === "Siap Dicairkan" &&
          r.includes("bendahara") &&
          i.waiting.push({
            type: l,
            typeTitle: me[l].label,
            id: y.id,
            title: y.judul,
            kode: y.kode,
            at: "Pencairan",
          }),
        le(y.email) === a.email &&
          !["Dana Dicairkan", "LPJ Diterima", "Bukti Diterima", "Ditolak"].includes(d) &&
          i.pengajuanMine++);
    }
  return i;
}
async function Ho(a, e, i) {
  await an(a, e, i, "page");
  let t = "",
    n = null,
    s = `https://www.notion.so/${x(i).replace(/-/g, "")}`;
  try {
    let o = await e.getPage(i);
    ((t = li(o)), (n = o.icon?.emoji || null), (s = o.url || s));
  } catch {}
  let u = await Re(e, i);
  return V({ id: x(i), title: t, icon: n, url: s, blocks: u });
}
async function Zo(a, e, i, t, n, s, u, o) {
  let [r, m, l, w] = o,
    y = {
      json: V,
      deny: ae,
      bad: se,
      isK: te,
      loadAccessList: ke,
      canManageDivision: Oa,
      parseBody: ia,
      myNotionId: Fa,
      HttpError: ze,
      roleLetter: Wa,
      taskShape: fa,
      canTrash: qi,
      canSchema: Yt,
    };
  if (r === "projects" || r === "hira" || (r === "tasks" && l === "share-email")) {
    let d = await os(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "smc") {
    let d = await Qs(a, e, t, n, o, y);
    if (d) return d;
  }
  if (r === "share") {
    let d = await Hs(a, e, t, n, o, y, u);
    if (d) return d;
  }
  if (["proj-tpl", "lpproj", "daftar"].includes(r)) {
    let d = await Ps(a, e, t, n, o, y);
    if (d) return d;
  }
  if (r === "proyek36") {
    let d = await zs(a, e, i, t, n, o, y);
    if (d) return d;
  }
  if (r === "repliz") {
    let d = await Js(a, e, i, t, o, { ...y, replizOk: (g) => nr(e, g) });
    if (d) return d;
  }
  if (r === "photos" || r === "vol") {
    let d = await ws(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "push" || r === "akun" || r === "fin") {
    let d = await ss(a, e, i, t, n, s, u, o, {
      ...y,
      isFinance: mt,
      finEditor: qs,
      financeDrive: ga("finance")?.drive || "",
    });
    if (d) return d;
  }
  if (r === "cross") {
    let d = await Go(a, e, t, n, s, u, o);
    if (d) return d;
  }
  if (r === "notif-email") {
    let d = await qn(a, e, t, { json: V, deny: ae, bad: se, isK: te });
    if (d) return d;
  }
  if (r === "breakout" || (r === "meetings" && l === "notulensi")) {
    let d = await Rs(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "leaderboard" || r === "ringkasan" || (r === "divisions" && l === "taskform")) {
    let d = await Es(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (
    [
      "notif",
      "checkin",
      "anggota",
      "kajian",
      "calendars",
      "agenda",
      "berita-acara",
      "bulanan",
      "prefs",
      "feedback",
    ].includes(r) ||
    (r === "meetings" && m && ["DELETE", "PATCH"].includes(a.method)) ||
    (r === "tasks" && m && ["detail", "full", "note", "upload"].includes(l))
  ) {
    let d = await ms(a, e, i, t, n, s, u, o, y);
    if (d) return d;
  }
  if (r === "members" && a.method === "GET") {
    t.level === "Staff" && ae();
    let d = (await ke(n)).filter((g) => g.active && g.email);
    return V({
      members: d.map((g) => ({
        name: g.name,
        email: g.email,
        wa: g.wa || "",
        level: g.level,
        divisi: g.divisi,
        divKey: Xe(g.divisi)?.key || null,
      })),
    });
  }
  if (r === "landing-admin") {
    if (
      ((await Vt(e, t, te)) ||
        ae("Kelola landing page khusus Koordinator, PIC Multimedia & operator landing page"),
      a.method === "POST")
    ) {
      let c = await a.json().catch(() => ({}));
      await Ts(e, c.cfg || {});
    }
    let d = await ot(e, n, { fresh: a.method === "POST", google: s }).catch(() => null),
      g = await Ci(e);
    return V({
      cfg: g,
      defaults: Ki,
      auto: d?.auto || {},
      photos: d?.photos?.length || 0,
      videos: d?.videos || [],
      channelId: d?.youtube?.channelId || null,
      memberSheetName: g.memberSheetName || null,
      upcoming: d?.upcoming || [],
    });
  }
  if (r === "updates" && a.method === "GET") {
    let d = Wa(t);
    return V(
      await n.cached(`updates:${d}:${t.divKey || ""}`, 300, async () => {
        let g = new Date(Date.now() - 12096e5).toISOString(),
          c = [];
        ("KPSB".includes(d) &&
          c.push({
            ds: Ee,
            type: "Notulensi",
            ico: "\u{1F4D2}",
            href: (f) => "#/page/" + f.id.replace(/-/g, ""),
          }),
          "KPSB".includes(d) &&
            c.push({
              ds: Za,
              type: "SOP",
              ico: "\u{1F4D0}",
              href: (f) => "#/page/" + f.id.replace(/-/g, ""),
            }),
          "KPSB".includes(d) &&
            c.push({
              ds: wt,
              type: "Link Penting",
              ico: "\u{1F517}",
              href: (f) => f.props["Link "] || f.props.Link || "#/sop",
            }),
          "KP".includes(d) &&
            c.push({ ds: We, type: "Berita Acara", ico: "\u{1F4DD}", href: () => "#/laporan?tab=berita" }),
          d !== "B" &&
            c.push({
              ds: Ce,
              type: "Kegiatan",
              ico: "\u{1F3AA}",
              href: (f) => "#/kegiatan/" + f.id.replace(/-/g, ""),
            }),
          (te(t) || ["program", "multimedia", "media"].includes(t.divKey)) &&
            c.push({ ds: ce, type: "Kajian", ico: "\u{1F54C}", href: () => "#/kajian" }),
          te(t) && c.push({ ds: Ve, type: "Feedback", ico: "\u{1F4AC}", href: () => "#/feedback" }),
          ["K", "P", "V"].includes(d) &&
            c.push({
              ds: q.projects,
              type: "Project Volunteer",
              ico: "\u{1F4BC}",
              href: () => "#/volunteer?tab=projects",
            }));
        let b = [];
        return (
          await Promise.all(
            c.map(async (f) => {
              try {
                let { results: k } = await n.query(f.ds, {
                  filter: { timestamp: "created_time", created_time: { on_or_after: g } },
                  sorts: [{ timestamp: "created_time", direction: "descending" }],
                  pageSize: 8,
                });
                for (let h of k.map(J))
                  b.push({
                    type: f.type,
                    ico: f.ico,
                    title: h.title || "(tanpa judul)",
                    at: h.created,
                    href: f.href(h),
                  });
              } catch {}
            }),
          ),
          b.sort((f, k) => String(k.at).localeCompare(String(f.at))),
          { items: b.slice(0, 30) }
        );
      }),
    );
  }
  if (r === "about" && a.method === "GET") {
    let d = await n.cached("about", 600, () => Re(n, ht));
    return V({ blocks: d.filter((g) => g.type === "column_list") });
  }
  if (r === "db" && m && !l && a.method === "GET") {
    let d = await Xt(n, m);
    await an(t, n, d.id, "data_source");
    let g = He(d);
    if (i.searchParams.get("schema") === "1")
      return V({ id: d.id, title: Oe(d.title), schema: g, canWrite: ya(t, d.id), canSchema: Yt(t, d.id) });
    let c = g.find((D) => D.type === "title"),
      b = c?.name,
      f = i.searchParams.get("q"),
      k = [];
    f && c && k.push({ property: c.id, title: { contains: f } });
    let h = i.searchParams.get("fp"),
      j = (i.searchParams.get("fv") || "").split("|").filter(Boolean);
    if (h && j.length && d.properties[h]) {
      let D = d.properties[h].type,
        P = d.properties[h].id,
        p = (A) =>
          D === "multi_select"
            ? { property: P, multi_select: { contains: A } }
            : D === "status"
              ? { property: P, status: { equals: A } }
              : D === "select"
                ? { property: P, select: { equals: A } }
                : D === "rich_text"
                  ? { property: P, rich_text: { contains: A } }
                  : null,
        S = ["multi_select", "select", "status"].includes(D)
          ? (d.properties[h][D]?.options || []).map((A) => A.name)
          : null,
        I = S ? j.filter((A) => S.includes(A)) : j;
      if (!I.length)
        return V({
          id: d.id,
          title: Oe(d.title) || "Database",
          description: Oe(d.description),
          icon: d.icon?.emoji || null,
          schema: g,
          titleProp: b,
          rows: [],
          next_cursor: null,
          canWrite: ya(t, d.id),
          canEdit:
            ya(t, d.id) &&
            (!["Staff", "Volunteer", "Pembina"].includes(t.level) || [tt, it].map(x).includes(x(d.id))),
          url: `https://www.notion.so/${x(d.parent?.database_id || d.id).replace(/-/g, "")}`,
          note: `Belum ada data berlabel "${j.join(", ")}".`,
        });
      let C = I.map(p).filter(Boolean);
      C.length && k.push(C.length === 1 ? C[0] : { or: C });
    }
    let v = k.length === 0 ? void 0 : k.length === 1 ? k[0] : { and: k },
      E = i.searchParams.get("all") === "1",
      { results: _, next_cursor: K } = await n.query(d.id, {
        filter: v,
        all: E,
        cursor: i.searchParams.get("cursor") || void 0,
        sorts: [{ timestamp: "created_time", direction: "descending" }],
      });
    return V({
      id: d.id,
      title: Oe(d.title) || "Database",
      description: Oe(d.description),
      icon: d.icon?.emoji || null,
      schema: g,
      titleProp: b,
      rows: _.map(J),
      next_cursor: K,
      canWrite: ya(t, d.id),
      canEdit:
        ya(t, d.id) &&
        (!["Staff", "Volunteer", "Pembina"].includes(t.level) || [tt, it].map(x).includes(x(d.id))),
      canDelete: qi(t, d.id),
      canSchema: Yt(t, d.id),
      url: `https://www.notion.so/${x(d.parent?.database_id || d.id).replace(/-/g, "")}`,
    });
  }
  if (r === "db" && m && l === "rows" && a.method === "POST") {
    let d = await Xt(n, m);
    ya(t, d.id) || ae("Anda tidak punya izin menambah data di sini");
    let { values: g, files: c } = await ia(a);
    x(d.id) === x(qe) && !g.Status && (g.Status = "Submit");
    let b = await Uo(s, c, ["Unggahan", Oe(d.title) || "Database"]).catch((k) => {
      throw new ze(400, k.message);
    });
    er(d.properties, g, b.links, c);
    let f = await n.createPage(d.id, Z(d.properties, g));
    return V({ ok: !0, row: J(f) });
  }
  if (r === "db" && m && l === "import" && a.method === "POST") {
    let d = await Xt(n, m);
    (!ya(t, d.id) || ["Staff", "Volunteer", "Pembina"].includes(t.level)) &&
      ae("Impor data khusus Koordinator/PIC yang punya izin menulis");
    let g = await a.json().catch(() => ({})),
      c = Array.isArray(g.rows) ? g.rows.slice(0, 300) : [];
    c.length || se("Tidak ada baris untuk diimpor");
    let b = 0,
      f = [];
    for (let k = 0; k < c.length; k++)
      try {
        let h = Z(d.properties, c[k]);
        if (!Object.keys(h).length) throw new Error("tidak ada kolom yang cocok");
        (await n.createPage(d.id, h), b++);
      } catch (h) {
        f.push(`Baris ${k + 2}: ${h.message}`);
      }
    return V({ ok: b, failed: f.length, errors: f.slice(0, 20) });
  }
  if (r === "rows" && m && (a.method === "DELETE" || (l === "restore" && a.method === "POST"))) {
    let g = (await n.getPage(m).catch(() => null))?.parent?.data_source_id;
    return (
      (!g || !qi(t, g)) && ae("Anda tidak punya izin menghapus data ini"),
      await n.trashPage(m, a.method === "DELETE"),
      n.clearCache("dash:"),
      V({ ok: !0, restored: a.method !== "DELETE" })
    );
  }
  if (r === "db" && m && l === "property" && a.method === "POST") {
    let d = await Xt(n, m);
    Yt(t, d.id) || ae("Hanya Koordinator atau PIC divisi pemilik database yang bisa menambah kolom");
    let g = await a.json().catch(() => ({})),
      c = String(g.name || "")
        .trim()
        .slice(0, 80);
    (c || se("Nama kolom wajib diisi"), d.properties[c] && se("Kolom dengan nama itu sudah ada"));
    let b = (g.options || [])
        .map((k) => String(k).trim())
        .filter(Boolean)
        .slice(0, 40)
        .map((k) => ({ name: k.replace(/,/g, " ") })),
      f = {
        text: { rich_text: {} },
        number: { number: { format: "number" } },
        rupiah: { number: { format: "rupiah" } },
        date: { date: {} },
        checkbox: { checkbox: {} },
        url: { url: {} },
        email: { email: {} },
        phone: { phone_number: {} },
        people: { people: {} },
        files: { files: {} },
        select: { select: { options: b } },
        multi: { multi_select: { options: b } },
      }[g.type];
    return (f || se("Jenis kolom tidak dikenal"), await n.addProperty(d.id, c, f), V({ ok: !0 }));
  }
  if (r === "rows" && m && a.method === "PATCH") {
    ["Staff", "Pembina", "Volunteer"].includes(t.level) &&
      ae("Hanya Koordinator/PIC yang bisa mengubah data");
    let g = (await n.getPage(m)).parent?.data_source_id;
    ((!g || !ya(t, g)) && ae("Anda tidak punya izin mengubah data ini"),
      Object.values(me).some((k) => x(k.ds) === x(g)) && ae("Pengajuan diubah lewat menu Pengajuan"));
    let c = await n.getDataSource(g),
      { values: b } = await ia(a),
      f = await n.updatePage(m, Z(c.properties, b));
    return V({ ok: !0, row: J(f) });
  }
  if (r === "tasks" && m === "mine" && a.method === "GET") {
    let d = await Fa(t, n),
      g = await or(t, n, d);
    return V({ linked: !!d, tasks: g.mine, statusOptions: g.statusOptions });
  }
  if (r === "tasks" && m && a.method === "PATCH") {
    let d = await n.getPage(m),
      g = x(d.parent?.data_source_id),
      { values: c } = await ia(a),
      b = await Fa(t, n);
    if (g === x(be)) {
      let _ = await n.getDataSource(be),
        K = [t.email, t.notionEmail].filter(Boolean).includes(le(d.properties["Email PIC"]?.email));
      !te(t) && t.level !== "PIC" && !K && ae("Tugas ini bukan milik Anda");
      let D = {};
      if (
        (c.status && (D.Status = c.status),
        c.note !== void 0 && (D.Catatan = c.note),
        c.link !== void 0 && (D["Link Hasil"] = c.link),
        te(t) || t.level === "PIC")
      )
        for (let p of ["PIC", "Email PIC", "Deadline", "Tahap", "Divisi", "Tugas"])
          c[p] !== void 0 && (D[p] = c[p]);
      let P = await n.updatePage(m, Z(_.properties, D));
      return (n.clearCache("dash:"), V({ ok: !0, row: J(P) }));
    }
    if (g === x(ce)) {
      let _ = await n.getDataSource(ce),
        K = ["Admin Zoom", "Livestreamer", "Operator OBS"].some((p) =>
          (d.properties[p]?.people || []).some((S) => S.id === b),
        );
      !(te(t) || (t.level === "PIC" && ["program", "multimedia"].includes(t.divKey))) &&
        !K &&
        ae("Anda bukan petugas kajian ini");
      let P = await n.updatePage(m, Z(_.properties, c.status ? { "Status Piket Multimedia": c.status } : {}));
      return (n.clearCache("dash:"), V({ ok: !0, row: J(P) }));
    }
    if (g === x(q.taskBoard)) {
      let _ = await n.getDataSource(q.taskBoard),
        K = (d.properties.Assign?.people || []).some((p) => p.id === b);
      !te(t) && t.level !== "PIC" && !K && ae("Tugas ini bukan milik Anda");
      let D = {};
      (c.status && (D.Status = c.status), c.note !== void 0 && (D.Keterangan = c.note));
      let P = await n.updatePage(m, Z(_.properties, D));
      return (n.clearCache("dash:"), V({ ok: !0, row: J(P) }));
    }
    let f = ee.find((_) => x(_.todo) === g);
    f || ae("Ini bukan tugas yang bisa diubah dari sini");
    let k = await n.getDataSource(f.todo),
      h = fa(k.properties),
      j = (d.properties[h.assignee]?.people || []).some((_) => _.id === b);
    !Oa(t, f.key) && !j && ae("Tugas ini bukan milik Anda");
    let v = {};
    (c.status &&
      h.status &&
      ((v[h.status] = c.status),
      h.completed &&
        Ha(k.properties, h.status, c.status) === "done" &&
        (v[h.completed] = { start: c.completedAt || Qi() })),
      c.note !== void 0 && h.note && (v[h.note] = c.note),
      Oa(t, f.key) &&
        (c.deadline !== void 0 && h.deadline && (v[h.deadline] = c.deadline || null),
        c.priority && h.priority && (v[h.priority] = c.priority)));
    let E = await n.updatePage(m, Z(k.properties, v));
    return (n.clearCache("dash:"), V({ ok: !0, row: J(E) }));
  }
  if (r === "divisions" && m) {
    let d = ga(m);
    if (!d) throw new ze(404, "Divisi tidak ditemukan");
    let g = Oa(t, d.key);
    if (
      (!g &&
        t.divKey !== d.key &&
        ae("Halaman ini khusus anggota divisi tersebut, PIC divisi, & Koordinator"),
      l && !g && ae("Hanya PIC divisi & Koordinator"),
      !l && a.method === "GET")
    ) {
      let c = await ft(n, d),
        b = await n.getDataSource(d.todo),
        f = fa(b.properties),
        k = (await ke(n)).filter((h) => h.active && Xe(h.divisi)?.key === d.key);
      return V({
        key: d.key,
        name: d.name,
        icon: d.icon,
        page: d.page,
        drive: d.drive,
        driveId: pt(d.drive),
        tags: Fe[d.key] || {},
        dbs: [
          { title: "Jobdesk", id: d.jobdesk },
          { title: "Report", id: d.report },
          ...d.extra.map((h) => ({ title: h.title, id: h.ds })),
        ],
        todoId: d.todo,
        tasks: c.tasks,
        summary: gt(c.tasks),
        statusOptions: c.statusOptions,
        priorityOptions: f.priority
          ? (b.properties[f.priority][b.properties[f.priority].type]?.options || []).map((h) => h.name)
          : [],
        bobotOptions: f.bobot ? b.properties[f.bobot].select.options.map((h) => h.name) : [],
        members: k.map((h) => ({ name: h.name, email: h.email, level: h.level })),
        manage: g,
        pages: d.pages || [],
      });
    }
    if (l === "tasks" && a.method === "POST") {
      let c = await n.getDataSource(d.todo),
        b = fa(c.properties),
        { values: f, files: k } = await ia(a);
      f.title || se("Nama tugas wajib diisi");
      let h = [],
        j = [],
        v = await ke(n);
      for (let D of f.assignees || []) {
        let P = v.find((S) => S.email === le(D)),
          p = P?.notionId || (await n.userIdByEmail(P?.notionEmail || D));
        p ? h.push(p) : j.push(D);
      }
      let E = { [b.title]: f.title };
      for (let [D, P] of Object.entries(f.props || {}))
        c.properties[D] &&
          D !== b.title &&
          c.properties[D].type !== "people" &&
          c.properties[D].type !== "files" &&
          (E[D] = P);
      for (let [D, P] of Object.entries(f.people || {})) {
        if (c.properties[D]?.type !== "people" || D === b.assignee) continue;
        let p = [];
        for (let S of P || []) {
          let I = v.find((A) => A.email === le(S)),
            C = I?.notionId || (await n.userIdByEmail(I?.notionEmail || S));
          C && p.push(C);
        }
        p.length && (E[D] = p);
      }
      if (
        (b.assignee && h.length && (E[b.assignee] = h),
        b.deadline && f.deadline && (E[b.deadline] = f.deadline),
        b.priority && f.priority && (E[b.priority] = f.priority),
        b.bobot && f.bobot && (E[b.bobot] = f.bobot),
        b.note && f.note && (E[b.note] = f.note),
        b.status && f.status && (E[b.status] = f.status),
        k.length && (await s.connected().catch(() => !1)))
      ) {
        let D = pt(d.drive) || (await s.findOrCreateFolder(d.name, e.DRIVE_ROOT_FOLDER_ID || Be)),
          P = await s.folderUnder(D, [
            "Tugas",
            new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 7),
            String(f.title).slice(0, 80),
          ]),
          p = {};
        for (let I of k) {
          I.file.size > 25 * 1024 * 1024 && se(`File "${I.file.name}" lebih dari 25 MB`);
          let C = await s.upload(I.file, P.id);
          p[I.prop] = p[I.prop] ? p[I.prop] + " , " + C.url : C.url;
        }
        let S = {};
        (er(c.properties, S, p, k), Object.assign(E, S));
      }
      let _ = await n.createPage(d.todo, Z(c.properties, E));
      n.clearCache("dash:");
      let K = v.filter((D) => D.notionId && h.includes(D.notionId)).map((D) => D.email);
      return (
        K.length &&
          (await ve({ env: e, google: s, origin: u }, K, {
            kind: "tugas",
            title: `\u{1F9FE} Tugas baru: ${f.title}`,
            body: `${t.name} menugaskan Anda di ${d.name}.`,
            rows: [
              ["Tugas", f.title],
              ["Divisi", d.name],
              ["Deadline", f.deadline ? String(f.deadline).slice(0, 16).replace("T", " ") : "-"],
              ["Dari", t.name],
            ],
            link: "#/kerja?open=" + x(_.id).replace(/-/g, ""),
            cta: "Buka tugas",
            exclude: t.email,
          }).catch(() => {})),
        V({ ok: !0, row: J(_), missing: j })
      );
    }
  }
  if (r === "pengajuan") {
    let d = { env: e, notion: n, google: s, origin: u, u: t, events: [], warnings: [] },
      g = async (c) => {
        if ((n.clearCache("pengajuan-all"), n.clearCache("dash:"), d.events.length)) {
          let b = await cr(e, n);
          for (let f of d.events)
            try {
              for (let k of ui(u, b, f))
                await Q(e, k.to, {
                  __mailed: !0,
                  kind: "pengajuan",
                  title: k.subject,
                  body: f.item?.judul || "",
                  link: `#/pengajuan/${f.item?.kind || "proposal"}?open=${String(f.item?.id || "").replace(/-/g, "")}`,
                });
            } catch {}
          await _n(d, b).catch(() => {});
        }
        return V({ ...c, warnings: d.warnings });
      };
    try {
      if (!m && a.method === "GET") {
        let c = await tn(n),
          b = {};
        for (let [v, E] of Object.entries(c))
          b[v] = E.filter((_) => yn(t, _)).map((_) => ({ ..._, canRevise: It(t, _) }));
        let f = new Set(c.lpj.map((v) => v.proposalId).filter(Boolean)),
          k = new Set(c.bukti.map((v) => v.biayaId).filter(Boolean)),
          h = c.proposal
            .filter((v) => qa.includes(v.status) && !f.has(v.id))
            .map((v) => ({
              id: v.id,
              kode: v.kode,
              judul: v.judul,
              divisi: v.divisi,
              mulai: v.mulai,
              jenisKegiatan: v.jenisKegiatan,
              level: v.level,
              lokasi: v.lokasi,
            })),
          j = c.biaya
            .filter((v) => qa.includes(v.status) && !k.has(v.id))
            .map((v) => ({
              id: v.id,
              kode: v.kode,
              judul: v.judul,
              divisi: v.divisi,
              jenis: v.jenis,
              komponen: v.komponen.map(({ nama: E, durasi: _, satuan: K, jumlah: D }) => ({
                nama: E,
                durasi: _,
                satuan: K,
                jumlah: D,
              })),
              cair: v.cair,
            }));
        return V({
          items: b,
          readyProposals: h,
          readyBiaya: j,
          stages: Ta(t),
          lists: Le,
          slots: Qa,
          google: await s.connected().catch(() => !1),
        });
      }
      if (["proposal", "lpj", "biaya", "bukti"].includes(m) && !l && a.method === "POST") {
        let c = await a.formData(),
          b = { proposal: vn, lpj: Tn, biaya: Dn, bukti: An }[m],
          f = await b(d, c);
        return g({ ok: !0, item: f });
      }
      if (m === "revisi" && a.method === "POST") return g({ ok: !0, item: await In(d, await a.formData()) });
      if (m === "keputusan" && a.method === "POST") return g({ ok: !0, item: await Kn(d, await a.json()) });
      if (m === "cair" && a.method === "POST") return g({ ok: !0, item: await Cn(d, await a.json()) });
    } catch (c) {
      throw c instanceof he ? new ze(c.status, c.message) : c;
    }
  }
  if (r === "kegiatan") {
    let d = te(t) || t.level === "PIC";
    d || t.divKey === "program" || t.level === "Staff" || t.level === "Volunteer" || ae();
    let c = (await n.getDataSource(be)).properties,
      b = (await n.getDataSource(Ce)).properties,
      f = async (k) => {
        let { results: h } = await n.query(be, {
          filter: k ? { property: "Kegiatan", relation: { contains: k } } : void 0,
          all: !0,
        });
        return h.map(J);
      };
    if (!m && a.method === "GET") {
      let [k, h] = await Promise.all([
          n.query(Ce, { all: !0, sorts: [{ property: "Tanggal", direction: "descending" }] }),
          f(),
        ]),
        j = k.results.map(J).map((v) => {
          let E = h.filter((D) => (D.props.Kegiatan || []).map(x).includes(x(v.id))),
            _ = {};
          for (let D of E) {
            let P = D.props.Tahap || "Lainnya";
            ((_[P] ||= { total: 0, done: 0 }), _[P].total++, D.props.Status === "Selesai" && _[P].done++);
          }
          let K = E.filter(
            (D) =>
              D.props.Status !== "Selesai" &&
              D.props.Deadline?.start &&
              new Date(D.props.Deadline.start + "T23:59:59+07:00") < new Date(),
          ).length;
          return {
            ...v,
            total: E.length,
            done: E.filter((D) => D.props.Status === "Selesai").length,
            overdue: K,
            byPhase: _,
          };
        });
      return V({ events: j, schema: He({ properties: b }), canManage: d, template: xa });
    }
    if (m && !l && a.method === "GET") {
      let k = J(await n.getPage(m)),
        h = (await f(m)).sort(
          (v, E) =>
            String(v.props.Tahap).localeCompare(String(E.props.Tahap)) ||
            (v.props.Urutan ?? 999) - (E.props.Urutan ?? 999),
        ),
        j = d
          ? (await ke(n))
              .filter((v) => v.active && v.email)
              .map((v) => ({ name: v.name, email: v.email, divisi: v.divisi }))
          : [];
      return V({
        event: k,
        items: h,
        evSchema: He({ properties: b }),
        ckSchema: He({ properties: c }),
        canManage: d,
        members: j,
      });
    }
    if (!m && a.method === "POST") {
      d || ae("Kegiatan baru dibuat oleh Koordinator atau PIC");
      let { values: k } = await ia(a);
      k["Nama Kegiatan"] || se("Nama kegiatan wajib diisi");
      let h = String(k.Tanggal?.start || k.Tanggal || "").slice(0, 10);
      /^\d{4}-\d{2}-\d{2}$/.test(h) || se("Tanggal kegiatan wajib diisi");
      let j = k.useTemplate !== !1;
      if ((delete k.useTemplate, (k.Status ||= "Perencanaan"), await s.connected().catch(() => !1)))
        try {
          let _ = Xe(k["Divisi Penanggung Jawab"] || "Program"),
            K =
              pt(_?.drive) ||
              (await s.findOrCreateFolder(
                k["Divisi Penanggung Jawab"] || "Program",
                e.DRIVE_ROOT_FOLDER_ID || Be,
              )),
            D = await s.folderUnder(K, ["Kegiatan", h.slice(0, 4), `${h} ${k["Nama Kegiatan"]}`]);
          k["Folder Drive"] = D.url;
        } catch {}
      let v = await n.createPage(Ce, Z(b, k)),
        E = 0;
      if (j) {
        let _ = new Date(h + "T00:00:00Z");
        for (let K = 0; K < xa.length; K++) {
          let [D, P, p, S] = xa[K],
            I = new Date(_.getTime() + S * 864e5).toISOString().slice(0, 10);
          (await n.createPage(
            be,
            Z(c, {
              Tugas: p,
              Kegiatan: [v.id],
              Tahap: D,
              Divisi: P,
              Deadline: I,
              Status: "Belum",
              Urutan: K + 1,
            }),
          ),
            E++);
        }
      }
      return V({ ok: !0, event: J(v), created: E });
    }
    if (m && !l && a.method === "PATCH") {
      d || ae();
      let { values: k } = await ia(a),
        h = await n.updatePage(m, Z(b, k));
      return V({ ok: !0, event: J(h) });
    }
    if (m && l === "items" && a.method === "POST") {
      d || ae();
      let { values: k } = await ia(a);
      k.Tugas || se("Nama tugas wajib diisi");
      let h = await n.createPage(be, Z(c, { Status: "Belum", ...k, Kegiatan: [m] }));
      return V({ ok: !0, item: J(h) });
    }
  }
  if (r === "keuangan") {
    mt(t) || ae("Menu keuangan khusus Koordinator, Bendahara, dan divisi Finance");
    let d = await n.getDataSource($e),
      g = qs(t),
      c = await wi(e, vt);
    if (!m && a.method === "GET") {
      let { results: b } = await n.query($e, {
        all: !0,
        sorts: [{ property: "Tanggal", direction: "ascending" }],
      });
      return V({
        rows: b.map(J),
        accounts: c,
        canWrite: g,
        schema: He(d),
        url: `https://www.notion.so/${x(d.parent?.database_id || $e).replace(/-/g, "")}`,
      });
    }
    if ((m === "transaksi" || m === "import") && a.method === "POST") {
      g || ae("Pencatatan jurnal oleh divisi Finance atau Koordinator");
      let b = await a.json().catch(() => ({})),
        f = m === "import" ? b.transaksi || [] : [b];
      (f.length || se("Tidak ada transaksi"), f.length > 150 && se("Maksimal 150 transaksi sekali impor"));
      let k = f.map((j, v) => {
          let E = m === "import" ? `Transaksi ${j.noBukti || v + 1}: ` : "",
            _ = String(j.tanggal || "").slice(0, 10);
          /^\d{4}-\d{2}-\d{2}$/.test(_) || se(E + "tanggal tidak valid (format YYYY-MM-DD)");
          let K = (j.lines || [])
            .map((p) => ({
              akun: String(p.akun || "").trim(),
              debit: Number(p.debit) || 0,
              kredit: Number(p.kredit) || 0,
            }))
            .filter((p) => p.debit || p.kredit);
          K.length < 2 && se(E + "minimal 2 baris (debit dan kredit)");
          for (let p of K)
            (c.includes(p.akun) || se(E + `akun "${p.akun}" tidak ada di bagan akun`),
              (p.debit < 0 || p.kredit < 0 || (p.debit && p.kredit)) &&
                se(E + "setiap baris diisi debit ATAU kredit (tidak keduanya, tidak negatif)"));
          let D = K.reduce((p, S) => p + S.debit, 0),
            P = K.reduce((p, S) => p + S.kredit, 0);
          return (
            Math.round(D * 100) !== Math.round(P * 100) &&
              se(E + `tidak seimbang (debit ${D} \u2260 kredit ${P})`),
            String(j.keterangan || "").trim() || se(E + "keterangan wajib diisi"),
            { ...j, tanggal: _, lines: K }
          );
        }),
        h = 0;
      for (let j of k) {
        let v =
          j.noBukti || `JU-${j.tanggal.replace(/-/g, "")}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
        for (let E of j.lines)
          (await n.createPage(
            $e,
            Z(d.properties, {
              Keterangan: j.keterangan,
              Tanggal: j.tanggal,
              "No Bukti": v,
              Akun: E.akun,
              Debit: E.debit || null,
              Kredit: E.kredit || null,
              Divisi: j.divisi || "Umum",
              Kegiatan: j.kegiatan || "",
              Pembatasan: j.pembatasan || "Tanpa Pembatasan",
              "Link Bukti": j.linkBukti || null,
              "Kode Pengajuan": j.kodePengajuan || "",
              "Dicatat Oleh": t.name,
            }),
          ),
            h++);
      }
      return V({ ok: !0, transaksi: k.length, baris: h });
    }
  }
  if (r === "struktur" && a.method === "GET") {
    let d = await n.cached("struktur", 300, async () => {
        let c = await Re(n, Pt),
          b = [],
          f = (j) =>
            j.forEach((v) => {
              (v.type === "table" &&
                (v.children || []).forEach(
                  (E, _) =>
                    _ > 0 &&
                    b.push(
                      (E.cells || []).map((K) =>
                        K.map((D) => D.t)
                          .join("")
                          .trim(),
                      ),
                    ),
                ),
                v.children && v.type !== "table" && f(v.children));
            });
        f(c);
        let k = [],
          h = (j) =>
            j.forEach((v) => {
              ((v.text || []).forEach((E) => E.h && k.push(E.h)), v.children && h(v.children));
            });
        return (
          h(c),
          {
            rows: b.filter((j) => j[0]).map((j) => ({ nama: j[0], jabatan: j[1] || "", akun: j[2] || "" })),
            links: k,
          }
        );
      }),
      g = (await ke(n)).map((c) => ({
        name: c.name,
        level: c.level,
        divisi: c.divisi,
        jabatan: c.jabatan,
        active: c.active,
        email: te(t) || t.level === "PIC" ? c.email : void 0,
      }));
    return V({ ...d, access: g, sheet: ti, notion: `https://www.notion.so/${Pt.replace(/-/g, "")}` });
  }
  if (r === "volunteer" && a.method === "GET") {
    !["K", "P", "V"].includes(Wa(t)) && t.level !== "Staff" && ae();
    let d = await Fa(t, n),
      [g, c] = await Promise.all([
        n
          .query(q.projects, { all: !0 })
          .then((h) => h.results.map(J))
          .catch(() => []),
        n
          .query(q.taskBoard, { all: !0 })
          .then((h) => h.results.map(J))
          .catch(() => []),
      ]),
      b = await n.getDataSource(q.taskBoard).catch(() => null),
      f = (h) => (b ? Ha(b.properties, "Status", h) : "todo"),
      k = c.map((h) => ({
        ...h,
        group: f(h.props.Status),
        mine: d ? (h.props.Assign || []).some((j) => j.id === d) : !1,
      }));
    return V({
      projects: g,
      tasks: k,
      summary: gt(
        k.map((h) => ({
          group: h.group,
          overdue:
            h.group !== "done" && h.props.Deadline?.start && new Date(h.props.Deadline.start) < new Date(),
        })),
      ),
      linked: !!d,
      statusOptions: (b?.properties.Status?.status?.options || []).map((h) => h.name),
    });
  }
  if (r === "meetings" && a.method === "POST") {
    ["Staff", "Volunteer", "Pembina"].includes(t.level) && ae("Pembuatan rapat oleh Koordinator atau PIC");
    let { values: d } = await ia(a),
      {
        title: g,
        date: c,
        time: b,
        duration: f = 60,
        platform: k = "zoom",
        location: h = "",
        agenda: j = "",
        attendees: v = [],
        divisi: E = "",
        manualLink: _ = "",
      } = d,
      K = {
        zoom: "Zoom",
        meet: "Google Meet",
        wa: "WhatsApp Call",
        link: "Link lain",
        offline: "Offline / tatap muka",
      };
    (K[k] || se("Platform rapat tidak dikenal"),
      k === "link" && !/^https?:\/\//.test(_) && se("Tempel link rapat (diawali https://)"),
      _ && !/^https?:\/\//.test(_) && se("Link rapat harus diawali https://"),
      (!g || !c || !b) && se("Nama rapat, tanggal, dan jam wajib diisi"),
      ["zoom", "meet", "link", "wa"].includes(k) &&
        !(v || []).length &&
        !(d.invitees || []).length &&
        se("Pilih minimal satu peserta undangan. Link rapat hanya diberikan kepada peserta yang diundang."));
    let D = `${c}T${b.length === 5 ? b + ":00" : b}`,
      P = new Date(D + "+07:00");
    Number.isNaN(P.getTime()) && se("Format tanggal/jam tidak valid");
    let p = new Date(P.getTime() + Number(f) * 6e4),
      S = { warnings: [] },
      I = k === "wa" || k === "link" ? _ : "";
    if (k === "zoom") {
      let A = await Ns(e, s, P, p);
      if (A)
        return V(
          {
            error: `Jam ini sudah dipakai rapat Zoom \u201C${A.title}\u201D. Silakan cari jadwal lain atau ajukan breakout room ke pembuat rapat tersebut.`,
            conflict: A,
          },
          409,
        );
    }
    k === "zoom" &&
      ((S.zoom = await Mn(e, { topic: g, startLocal: D, duration: f, agenda: j })), (I = S.zoom.join_url));
    let C = [
      `Assalamu'alaikum warahmatullahi wabarakatuh.
Anda diundang dalam agenda Muamalah Circle berikut.`,
      j
        ? `\u{1F4DD} Agenda:
` + j.trim()
        : "",
      I
        ? `\u{1F4BB} ${K[k]}
Link ${K[k]}: ` +
          I +
          (S.zoom?.password
            ? `
Passcode: ${S.zoom.password}`
            : "")
        : k === "wa"
          ? "\u{1F4DE} WhatsApp Call \u2014 link dibagikan di grup WhatsApp"
          : "",
      h ? "\u{1F4CD} Lokasi: " + h : "",
      "Mohon hadir tepat waktu. Jazakumullahu khairan.",
      `Dibuat lewat Website MIS Muamalah Circle oleh ${t.name}`,
    ].filter(Boolean).join(`

`);
    if (await s.connected().catch(() => !1))
      try {
        let A = await s.createEvent({
          title: g,
          description: C,
          location: k === "offline" ? h : I || h,
          startISO: Qi(P).replace(/\+07:00$/, ""),
          endISO: Qi(p).replace(/\+07:00$/, ""),
          attendees: v.filter((T) => /@/.test(T)),
          withMeet: k === "meet",
        });
        ((S.calendar = { id: A.id, htmlLink: A.htmlLink, meet: A.hangoutLink || null }),
          k === "meet" && (I = A.hangoutLink || ""));
      } catch (A) {
        S.warnings.push("Google Calendar: " + A.message);
      }
    else S.warnings.push("Akun Google Komunitas belum terhubung, jadi undangan Calendar tidak dibuat.");
    if (d.notulensi !== !1)
      try {
        let A = await n.getDataSource(Ee),
          L = {
            [Object.entries(A.properties).find(([, H]) => H.type === "title")[0]]: `${g} \u2014 ${c}`,
            Keterangan: `Jadwal: ${c} ${b} WIB (${f} menit)
Platform: ${K[k]}${
              I
                ? `
Link: ` + I
                : ""
            }${
              h
                ? `
Lokasi: ` + h
                : ""
            }
Dibuat oleh: ${t.name}`,
          },
          $ = Fe[Xe(E)?.key]?.notulensi || E;
        $ && A.properties["Divisi/Event"] && (L["Divisi/Event"] = [$]);
        let O = (H) => ({
            object: "block",
            type: "paragraph",
            paragraph: { rich_text: [{ type: "text", text: { content: String(H).slice(0, 1900) } }] },
          }),
          B = (H) => ({
            object: "block",
            type: "heading_2",
            heading_2: { rich_text: [{ type: "text", text: { content: H } }] },
          }),
          G = [
            B("Informasi Rapat"),
            O(`Tanggal: ${c} pukul ${b} WIB \xB7 Durasi ${f} menit`),
            ...(I ? [O("Link: " + I)] : []),
            ...(v.length ? [O("Peserta: " + v.join(", "))] : []),
            B("Agenda"),
            O(j || "-"),
            B("Hasil Rapat"),
            O("(diisi notulen setelah rapat)"),
            B("Tindak Lanjut"),
            O("(diisi notulen setelah rapat)"),
          ],
          X = await n.createPage(Ee, Z(A.properties, L), G);
        S.notulensi = { id: X.id, url: X.url };
      } catch (A) {
        S.warnings.push("Notulensi Notion: " + A.message);
      }
    return (
      (S.link = I),
      (S.platform = K[k]),
      S.calendar?.id &&
        (await U(
          e,
          "meet:" + S.calendar.id,
          {
            calendarId: s.calendarId(),
            by: t.email,
            byName: t.name,
            division: Xe(E)?.key || null,
            title: g,
            date: c,
            time: b,
            duration: f,
            platform: k,
            location: h,
            agenda: j,
            link: I,
            password: S.zoom?.password || "",
            zoomId: S.zoom?.id || null,
            notulensiId: S.notulensi?.id || null,
            attendees: v,
            invitees: (d.invitees || []).slice(0, 80),
          },
          400 * 86400,
        ).catch(() => {})),
      v.length &&
        (await Q(e, v, {
          __mailed: !0,
          kind: "rapat",
          title: `\u{1F3A5} Undangan rapat: ${g}`,
          body: `${c} pukul ${b} WIB \xB7 ${K[k]}${
            I
              ? `
` + I
              : ""
          }`,
          link: "#/rapat",
          exclude: t.email,
        }).catch(() => {})),
      V(S)
    );
  }
  if (r === "calendar" && a.method === "GET") {
    if (!(await s.connected().catch(() => !1))) return V({ connected: !1, events: [] });
    try {
      let d = await s.listEvents({ days: 45, max: 25 });
      return V({
        connected: !0,
        events: Rt(
          (d.items || []).map((g) => ({
            id: g.id,
            title: g.summary || "(tanpa judul)",
            start: g.start?.dateTime || g.start?.date,
            end: g.end?.dateTime || g.end?.date,
            allDay: !!g.start?.date,
            link:
              g.hangoutLink ||
              (String(g.location || "").startsWith("http") ? g.location : null) ||
              (String(g.description || "").match(/https:\/\/[^\s]*zoom\.us\/[^\s]+/) || [])[0] ||
              null,
            attendees: (g.attendees || []).map((c) => c.email).filter(Boolean),
            location: g.location || "",
            htmlLink: g.htmlLink,
            calendarId: s.calendarId(),
            fromWebsite: /Website MIS Muamalah Circle/.test(g.description || ""),
          })),
          t,
          te,
        ),
        canDelete: te(t) || t.level === "PIC",
      });
    } catch (d) {
      return V({ connected: !0, events: [], error: d.message });
    }
  }
  if (r === "drive") {
    let d = ee
      .filter((f) => te(t) || t.divKey === f.key)
      .map((f) => ({ key: f.key, name: f.name, icon: f.icon, id: pt(f.drive), url: f.drive }));
    (te(t) && d.push({ key: "koordinator", name: "Koordinator", icon: "\u{1F451}", id: null, url: "" }),
      (t.level === "Volunteer" || te(t)) &&
        d.push({ key: "volunteer", name: "Volunteer", icon: "\u{1F4BC}", id: null, url: "" }));
    let g = await s.connected().catch(() => !1),
      c = async (f) => {
        let k = d.find((h) => h.key === f);
        if ((k || ae("Folder Drive divisi ini tidak bisa diakses"), k.id)) return k.id;
        if (!g) throw new ze(400, "Akun Google komunitas belum terhubung");
        return ((k.id = await s.findOrCreateFolder(k.name, e.DRIVE_ROOT_FOLDER_ID || Be)), k.id);
      },
      b = async (f, k) => {
        if (!k || k === f) return f;
        let h = k;
        for (let j = 0; j < 8; j++) {
          let E = ((await s.fileMeta(h)).parents || [])[0];
          if (!E) break;
          if (E === f) return k;
          h = E;
        }
        ae("Folder ini di luar Drive divisi Anda");
      };
    if (m === "folders" && a.method === "GET")
      return V({
        connected: g,
        folders: d.map(({ key: f, name: k, icon: h, url: j }) => ({ key: f, name: k, icon: h, url: j })),
      });
    if (!m && a.method === "GET") {
      if (!g) return V({ connected: !1, files: [] });
      let f = await c(i.searchParams.get("division")),
        k = await b(f, i.searchParams.get("folder")),
        h = await s.listFolder(k),
        j = k === f ? null : await s.fileMeta(k);
      return V({
        connected: !0,
        files: h.files || [],
        folderId: k,
        rootId: f,
        folderName: j?.name || null,
        parentId: j?.parents?.[0] || null,
        url: `https://drive.google.com/drive/folders/${k}`,
      });
    }
    if (m === "create" && a.method === "POST") {
      ["Pembina"].includes(t.level) && ae();
      let f = await a.json().catch(() => ({})),
        k = await c(f.division),
        h = await b(k, f.folder);
      String(f.name || "").trim() || se("Nama file wajib diisi");
      let j = await s.createFile(String(f.name).trim(), f.kind, h);
      return V({ ok: !0, file: j });
    }
  }
  if (r === "upload" && a.method === "POST") {
    let { raw: d, files: g } = await ia(a);
    g.length || se("Pilih file terlebih dahulu");
    for (let j of g) j.file.size > 25 * 1024 * 1024 && se(`File "${j.file.name}" lebih dari 25 MB`);
    let c = d.division || t.divKey || (t.level === "Volunteer" ? "volunteer" : ""),
      b = ga(c);
    !te(t) &&
      t.divKey !== c &&
      !(t.level === "Volunteer" && c === "volunteer") &&
      ae("Anda hanya bisa mengunggah ke Drive divisi sendiri");
    let f = pt(b?.drive);
    f ||
      (f = await s.findOrCreateFolder(
        b ? b.name : c === "volunteer" ? "Volunteer" : "Koordinator",
        e.DRIVE_ROOT_FOLDER_ID || Be,
      ));
    let k = f;
    if (d.folder && d.folder !== f) {
      let j = d.folder,
        v = !1;
      for (let E = 0; E < 8 && !v; E++) {
        let _ = ((await s.fileMeta(j)).parents || [])[0];
        if (!_) break;
        (_ === f && (v = !0), (j = _));
      }
      (v || ae("Folder di luar Drive divisi"), (k = d.folder));
    }
    let h = [];
    for (let j of g) h.push(await s.upload(j.file, k));
    return V({ ok: !0, files: h, folder: { id: k, url: `https://drive.google.com/drive/folders/${k}` } });
  }
  if (r === "search" && a.method === "GET") {
    let d = i.searchParams.get("q") || "";
    if (!te(t) || d.length < 2) return V({ results: [] });
    let g = await n.search(d);
    return V({
      results: (g.results || []).map((c) => ({
        id: c.id,
        kind: c.object === "page" ? "page" : "db",
        title: li(c) || "(tanpa judul)",
        icon: c.icon?.emoji || null,
      })),
    });
  }
  if (r === "settings" && !m && a.method === "GET") {
    te(t) || ae();
    let d = !1,
      g = "";
    try {
      (await n.getDataSource(Pe), (d = !0));
    } catch (h) {
      g = h.message;
    }
    let c = e.MC_KV ? JSON.parse((await e.MC_KV.get("google_account")) || "null") : null;
    n.clearCache("users");
    let b = { total: 0, withEmail: 0, error: "" };
    try {
      let h = (await n.listUsers()).filter((j) => j.type === "person");
      b = { total: h.length, withEmail: h.filter((j) => j.person?.email).length, error: "" };
    } catch (h) {
      b.error = h.message;
    }
    let f = t.notionEmail || t.email,
      k = await Fa(t, n).catch(() => null);
    return V({
      notion: { ok: d, message: g, users: b, myNotion: f, myLinked: !!k },
      kv: !!e.MC_KV,
      google: { connected: await s.connected().catch(() => !1), account: c, calendarId: s.calendarId() },
      zoom: La(e),
      secrets: {
        NOTION_TOKEN: !!e.NOTION_TOKEN,
        GOOGLE_CLIENT_ID: !!e.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_SECRET: !!e.GOOGLE_CLIENT_SECRET,
        SESSION_SECRET: !!e.SESSION_SECRET,
        PUBLIC_URL: !!e.PUBLIC_URL,
      },
      accessDb: "https://www.notion.so/42a66c0568f881bdbc99ed9ba504ec18",
      redirectUri: u + "/auth/callback",
    });
  }
  if (r === "settings" && m === "reminder" && a.method === "POST") {
    te(t) || ae();
    let d = await a.json().catch(() => ({}));
    return V(await dr(e, { dryRun: !!d.dryRun, force: !0 }));
  }
  if (r === "settings" && m === "landing") {
    if ((te(t) || ae(), a.method === "POST")) {
      let g = await a.json().catch(() => ({})),
        c = await M(e, "landing_cfg", {}),
        b = String(g.youtube || "").trim();
      if (b) {
        let f =
          (b.match(/UC[A-Za-z0-9_-]{22}/) || [])[0] ||
          (await _i((b.match(/@[A-Za-z0-9._-]+/) || [])[0]).catch(() => null));
        (f ||
          se(
            "Kanal YouTube tidak ditemukan. Tempel ID kanal (diawali UC\u2026) dari YouTube Studio \u2192 Setelan \u2192 Kanal \u2192 Setelan lanjutan.",
          ),
          (c.channelId = f));
      } else delete c.channelId;
      await U(e, "landing_cfg", c);
    }
    let d = await ot(e, n, { fresh: !0, google: s });
    return V({
      photos: d.photos.length,
      videos: d.videos.length,
      channelId: d.youtube.channelId,
      upcoming: d.upcoming.length,
      youtubeUrl: d.youtube.url,
    });
  }
  if (r === "settings" && m === "ops") {
    te(t) || ae();
    let d = e.MC_KV ? JSON.parse((await e.MC_KV.get("health")) || "null") : null,
      g = null;
    if (a.method === "POST") {
      let k = await a.json().catch(() => ({}));
      (k.action === "health" &&
        ((d = await xi(e, n, s)), await Li(e, n, s, u, d, () => ke(n), Q).catch(() => {})),
        k.action === "backup" && (g = await Oi(e, n, s, { force: !!k.force, batch: 6 })),
        k.action === "pgmigrate" && e.__pg && (await e.__pg.migrateStep(400)),
        k.action === "pgresync" && e.__pg && (await e.__pg.resyncDirty().catch(() => 0)));
    }
    let c = e.__pg ? await e.__pg.status() : e.DATABASE_URL ? { ok: !1, error: "Tidak aktif" } : null,
      b = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 7),
      f = e.MC_KV ? JSON.parse((await e.MC_KV.get("backup:" + b)) || "null") : null;
    return V({
      health: d,
      pg: c,
      backup:
        g ||
        (f
          ? {
              month: b,
              finished: !!f.finished,
              done: f.done.length,
              total: Ua().length,
              folder: f.folderUrl,
              errors: f.errors || [],
              finishedAt: f.finishedAt || null,
            }
          : { month: b, finished: !1, done: 0, total: Ua().length }),
      errors: e.MC_KV ? JSON.parse((await e.MC_KV.get("errors")) || "[]") : [],
      auditDs: ra,
    });
  }
  if (r === "settings" && m === "access-check") {
    te(t) || ae();
    let d = lr(),
      g = Math.max(0, Number(i.searchParams.get("offset")) || 0),
      c = d.slice(g, g + 12),
      b = await Promise.all(
        c.map(async (f) => {
          try {
            return (await n.call("GET", `/data_sources/${x(f.id)}`), { ...f, ok: !0 });
          } catch (k) {
            return {
              ...f,
              ok: !1,
              msg: k.status === 404 ? "Belum dibagikan ke integrasi" : String(k.message).slice(0, 120),
            };
          }
        }),
      );
    return V({
      results: b.map((f) => ({
        name: f.n,
        id: f.id,
        ok: f.ok,
        msg: f.msg || "",
        url: `https://www.notion.so/${x(f.id).replace(/-/g, "")}`,
      })),
      next: g + 12 < d.length ? g + 12 : null,
      total: d.length,
    });
  }
  if (r === "settings" && m === "refresh" && a.method === "POST")
    return (te(t) || ae(), n.clearCache(), V({ ok: !0 }));
  throw new ze(404, "Alamat API tidak ditemukan");
}
function lr() {
  let a = [
      ...ee.flatMap((i) => [
        { n: `To Do ${i.name}`, id: i.todo },
        { n: `Jobdesk ${i.name}`, id: i.jobdesk },
        { n: `Report ${i.name}`, id: i.report },
        ...i.extra.map((t) => ({ n: `${t.title} (${i.name})`, id: t.ds })),
      ]),
      { n: "Database Akses Website", id: Pe },
      { n: "Notulensi Rapat", id: Ee },
      { n: "Daily Check In", id: qe },
      { n: "SOP", id: Za },
      { n: "SOP Jobdesk Kajian", id: yt },
      { n: "SOP Smart Muamalah Class", id: St },
      { n: "Laporan Weekly/Monthly", id: Ne },
      { n: "Link Penting", id: wt },
      { n: "Jurnal Keuangan", id: $e },
      { n: "Kegiatan Program", id: Ce },
      { n: "Checklist Kegiatan", id: be },
      { n: "Database Kajian", id: ce },
      { n: "Laporan Berita Acara", id: We },
      { n: "Feedback Website", id: Ve },
      { n: "Riwayat Aktivitas", id: ra },
      { n: "Volunteer Project", id: q.projects },
      { n: "Volunteer Task Board", id: q.taskBoard },
      ...q.dbs.map((i) => ({ n: `Volunteer: ${i.title}`, id: i.ds })),
      ...Object.values(me).map((i) => ({ n: `Pengajuan ${i.label}`, id: i.ds })),
      ...ii.filter((i) => i.ds).map((i) => ({ n: i.title, id: i.ds })),
    ],
    e = new Set();
  return a.filter((i) => i.id && !e.has(x(i.id)) && e.add(x(i.id)));
}
function Yo(a) {
  let i = (String(a.body?.message || a.message || "").match(
      /[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}/i,
    ) || [])[0],
    t = i ? lr().find((s) => x(s.id) === x(i)) : null;
  return `Website belum diberi akses ke data Notion ${t ? `"${t.n}"` : "yang dibuka"}. Koordinator: buka database/halaman tersebut di Notion \u2192 \u2022\u2022\u2022 \u2192 Connections \u2192 tambahkan integrasi website. Lalu cek Pengaturan \u2192 Periksa akses database.${i ? " [ID: " + x(i) + "]" : ""}`;
}
async function cr(a, e) {
  let i = (await ke(e).catch(() => [])).filter((s) => s.active && s.email),
    t = (s) =>
      String(a[s] || "")
        .split(/[\s,;]+/)
        .map(le)
        .filter(we),
    n = (s) => [...new Set(s)].slice(0, 8);
  return {
    koordinator: n([
      ...i.filter((s) => s.level === "Koordinator").map((s) => s.email),
      ...t("EMAIL_KOORDINATOR"),
    ]),
    bendahara: n([
      ...i.filter((s) => (s.roles || []).includes("Bendahara")).map((s) => s.email),
      ...t("EMAIL_BENDAHARA"),
    ]),
    pembina: n([
      ...i.filter((s) => s.level === "Pembina" || (s.roles || []).includes("Pembina")).map((s) => s.email),
      ...t("EMAIL_PEMBINA"),
    ]),
  };
}
function Je(a) {
  return new Response(null, { status: 302, headers: { Location: a } });
}
async function en(a, e) {
  let i = fi(a, Qt);
  return i ? Gn(e.SESSION_SECRET, i) : null;
}
async function dr(a, { dryRun: e = !1, force: i = !1 } = {}) {
  let t = Dt(a),
    n = Da(a);
  if (!(await n.connected().catch(() => !1))) return { skipped: "Akun Google komunitas belum terhubung" };
  let s = (a.PUBLIC_URL || "").replace(/\/$/, "") || "https://website-mis",
    u = (h) => new Date(Date.now() + 7 * 36e5 + h * 864e5).toISOString().slice(0, 10),
    o = u(0),
    r = u(3),
    m = new Map(),
    l = (h, j, v, E) => {
      if (((h = le(h)), !we(h))) return;
      m.has(h) || m.set(h, { name: j || h, today: [], h3: [], late: [], act: [] });
      let _ = m.get(h);
      _[v].some((K) => K.key === E.key) || _[v].push(E);
    },
    w = (h) => {
      let j = String(h || "").slice(0, 10);
      return j ? (j === o ? "today" : j === r ? "h3" : j < o ? "late" : null) : null;
    },
    y = (h) =>
      String(h).length > 10
        ? new Date(new Date(h).getTime() + 7 * 36e5).toISOString().slice(11, 16) + " WIB"
        : "",
    d = await ke(t).catch(() => []),
    g = (h) => d.find((j) => j.email === le(h))?.name,
    c = (h) =>
      d.find((j) => j.notionId && j.notionId === h.id)?.email ||
      d.find((j) => j.notionEmail && j.notionEmail === le(h.email))?.email ||
      h.email;
  for (let h of ee)
    try {
      let j = await ft(t, h);
      for (let v of j.tasks) {
        if (v.group === "done") continue;
        let E = w(v.deadline);
        if (E)
          for (let _ of v.assignees)
            l(c(_), _.name, E, {
              key: v.id,
              title: v.title || "(tanpa judul)",
              meta: `${E === "late" ? "Terlambat sejak " + v.deadline.slice(0, 10) : E === "h3" ? "Deadline " + v.deadline.slice(0, 10) + (y(v.deadline) ? " " + y(v.deadline) : "") : "Deadline hari ini" + (y(v.deadline) ? " " + y(v.deadline) : "")} \xB7 To Do ${h.name}`,
              warn: E !== "h3",
              at: v.deadline,
            });
      }
    } catch {}
  try {
    let { results: h } = await t.query(be, { all: !0 });
    for (let j of h.map(J)) {
      if (j.props.Status === "Selesai" || !j.props["Email PIC"]) continue;
      let v = w(j.props.Deadline?.start);
      v &&
        l(j.props["Email PIC"], j.props.PIC, v, {
          key: j.id,
          title: j.title,
          meta: `${v === "late" ? "Terlambat" : v === "h3" ? "3 hari lagi" : "Hari ini"} \xB7 ${j.props.Tahap || ""} \xB7 checklist kegiatan`,
          warn: v !== "h3",
          at: j.props.Deadline?.start,
        });
    }
  } catch {}
  try {
    let h = await t.getDataSource(q.taskBoard),
      { results: j } = await t.query(q.taskBoard, { all: !0 });
    for (let v of j.map(J)) {
      if (Ha(h.properties, "Status", v.props.Status) === "done") continue;
      let E = w(v.props.Deadline?.start);
      if (E)
        for (let _ of v.props.Assign || [])
          l(c(_), _.name, E, {
            key: v.id,
            title: v.title,
            meta: `${E === "late" ? "Terlambat" : E === "h3" ? "3 hari lagi" : "Hari ini"} \xB7 Volunteer Project`,
            warn: E !== "h3",
            at: v.props.Deadline?.start,
          });
    }
  } catch {}
  try {
    let { results: h } = await t.query(ce, { all: !0 });
    for (let j of h.map(J)) {
      let v = j.props["Tanggal Kajian"]?.start,
        E = w(v);
      if (!(!E || E === "late" || j.props["Status Pelaksanaan"] === "Done"))
        for (let _ of ["Admin Zoom", "Livestreamer", "Operator OBS"])
          for (let K of j.props[_] || [])
            l(c(K), K.name, E, {
              key: j.id + _,
              title: `\u{1F39B}\uFE0F Piket ${_}: ${j.title}`,
              meta: `${E === "today" ? "Hari ini" : "3 hari lagi (" + v.slice(0, 10) + ")"}${y(v) ? " \xB7 " + y(v) : ""}${j.props.Pemateri ? " \xB7 Pemateri " + j.props.Pemateri : ""}`,
              warn: E === "today",
              at: v,
            });
    }
  } catch {}
  try {
    let { results: h } = await t.query(Ce, { all: !0 });
    for (let j of h.map(J)) {
      let v = j.props.Tanggal?.start,
        E = w(v);
      !E ||
        E === "late" ||
        ["Selesai", "Dibatalkan"].includes(j.props.Status) ||
        !j.props["Email PIC"] ||
        l(j.props["Email PIC"], j.props.PIC, E, {
          key: j.id,
          title: `\u{1F3AA} Kegiatan: ${j.title}`,
          meta: `${E === "today" ? "Hari ini" : "3 hari lagi (" + v.slice(0, 10) + ")"}${y(v) ? " \xB7 " + y(v) : ""}`,
          warn: E === "today",
          at: v,
        });
    }
  } catch {}
  try {
    let { map: h } = await Bt(a, n),
      j = [...new Set([n.calendarId(), ...Object.values(h)].filter(Boolean))],
      v = new Set(),
      E = new Date(o + "T00:00:00+07:00"),
      _ = new Date(r + "T23:59:59+07:00");
    for (let K of j) {
      let D = [];
      try {
        D =
          (await n.listEvents({ calendarId: K, from: E.toISOString(), to: _.toISOString(), max: 100 }))
            .items || [];
      } catch {
        continue;
      }
      let P = Object.entries(h).find(([, p]) => p === K)?.[0];
      for (let p of D) {
        if (p.status === "cancelled" || v.has(p.id)) continue;
        let S = p.start?.dateTime || p.start?.date || "",
          I = p.start?.date || new Date(new Date(S).getTime() + 7 * 36e5).toISOString().slice(0, 10),
          C = I === o ? "today" : I === r ? "h3" : null;
        if (!C) continue;
        v.add(p.id);
        let A =
            p.hangoutLink ||
            (String(p.location || "").startsWith("http") ? p.location : "") ||
            (String(p.description || "").match(/https:\/\/[^\s]*(zoom\.us|meet\.google\.com)\/[^\s]+/) ||
              [])[0] ||
            "",
          T = {
            key: p.id,
            title: `\u{1F4C5} ${p.summary || "(tanpa judul)"}`,
            meta: `${C === "today" ? "Hari ini" : "3 hari lagi (" + I + ")"} \xB7 ${p.start?.dateTime ? y(S) : "sepanjang hari"}${A ? " \xB7 " + A : ""}`,
            warn: !1,
            at: S,
          },
          L = (p.attendees || []).filter(($) => $.responseStatus !== "declined" && !$.resource);
        if (L.length) for (let $ of L) l($.email, g($.email), C, T);
        else if (P && P !== "koordinator")
          for (let $ of d.filter((O) => O.active && Xe(O.divisi)?.key === P)) l($.email, $.name, C, T);
      }
    }
  } catch {}
  try {
    let h = await cr(a, t),
      j = await tn(t);
    for (let [v, E] of Object.entries(j))
      for (let _ of E) {
        let K = de.find((p) => _.status === "Menunggu " + p.label),
          D = K ? K.key : _.status === "Siap Dicairkan" ? "bendahara" : null;
        if (!D) continue;
        let P = (Date.now() - new Date(_.diubah).getTime()) / 864e5;
        if (!(P < 2))
          for (let p of h[D] || [])
            l(p, g(p), "act", {
              key: _.id,
              title: `${me[v].label} ${_.kode}: ${_.judul}`,
              meta: `${_.status} sejak ${Math.floor(P)} hari`,
              warn: P > 5,
            });
      }
  } catch {}
  try {
    let h = Number(o.slice(8, 10));
    if (h >= 15 && h <= 21) {
      let j = await gs(t);
      for (let v of j.missing)
        for (let E of d.filter((_) => _.active && _.level === "PIC" && Xe(_.divisi)?.key === v))
          l(E.email, E.name, "act", {
            key: "monthly" + v,
            title: `Laporan bulanan ${ga(v).name} (${j.label}) belum dikirim`,
            meta: "Isi di menu Laporan \u2192 Laporan Bulanan",
            warn: h >= 19,
          });
    }
  } catch {}
  let b = (h, j) => String(h.at || "").localeCompare(String(j.at || "")),
    f = [];
  for (let [h, j] of m) {
    if (!i && a.MC_KV && (await a.MC_KV.get(`remind:${o}:${h}`))) continue;
    j.late = j.late.sort(b).slice(-5);
    let v = [];
    if (
      (j.today.length && v.push({ section: `\u{1F4CC} Hari ini \xB7 ${o}` }, ...j.today.sort(b)),
      j.h3.length && v.push({ section: `\u23F3 3 hari lagi \xB7 ${r}`, color: "#8f6a06" }, ...j.h3.sort(b)),
      j.late.length && v.push({ section: "\u26A0\uFE0F Sudah lewat deadline", color: "#B26508" }, ...j.late),
      j.act.length && v.push({ section: "\u270D\uFE0F Perlu tindakan Anda" }, ...j.act),
      !v.length)
    )
      continue;
    let E = [
      j.today.length && `${j.today.length} hari ini`,
      j.h3.length && `${j.h3.length} H-3`,
      j.late.length && `${j.late.length} terlambat`,
      j.act.length && `${j.act.length} perlu tindakan`,
    ].filter(Boolean);
    f.push(
      ea(s, {
        to: h,
        greet: j.name,
        subject: `Pengingat ${o}: ${E.join(" \xB7 ")}`,
        heading: j.today.length ? "Agenda & tugas hari ini" : "Pengingat kerja",
        intro:
          "Berikut agenda dan tugas Anda hari ini, serta yang jatuh tempo 3 hari lagi. Semoga Allah mudahkan.",
        list: v,
        cta: ["Buka Lembar Kerja", s + "/#/kerja"],
        why: "Pengingat dikirim pada H-3 dan pada hari-H setiap agenda/deadline. Anda tercatat sebagai PIC/peserta di Website MIS.",
      }),
    );
  }
  if (e)
    return { recipients: f.length, preview: f.slice(0, 5).map((h) => ({ to: h.to, subject: h.subject })) };
  let k = await Ze(n, a, f);
  if (a.MC_KV)
    for (let h of f)
      k.failed.some((j) => j.to === h.to) ||
        (await a.MC_KV.put(`remind:${o}:${h.to}`, "1", { expirationTtl: 3 * 86400 }));
  return { recipients: f.length, sent: k.sent, failed: k.failed.length };
}
export { Hc as default, dr as runReminders };
