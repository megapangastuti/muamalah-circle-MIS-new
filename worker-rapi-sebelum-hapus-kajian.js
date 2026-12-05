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
