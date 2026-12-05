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
    sopTask: "42a66c05-68f8-8181-9547-000bdbad6d34",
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
      for (let u of Pa.keys()) (!s || u.startsWith(s) || (s === "dash:" && u === "vol-notion")) && Pa.delete(u);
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
  "H4sIAKj2EGsC/+W9eY/jSJYn+P9+Cm4GAhleKbF4iZLckYHGzOxge4DFNroxWCyqEgtKJCWmU0eJlHtECv7dx56dzy6Sco+s3cFmd2W6SLtox7N3/t7j5XTqb/P5br2IHoNPUZas4+oJfkf0d56WyRZ+r9jv1WKRlvB7yX5v8iqr4XfOflerIk/g94L+jvNisYzhd0J/b+pqVebwO6a/q7xeVBUrT37WaV3U9PWpLVkPqzovIvGIdbJZrfJowx+xfsqsSOKCP8pY0+tNlW75I9Z7nVdpkcqK8KSsV9WKPHndN30FD+g/5MFmB7829baGnrrrpS62WoG++tbDF8ZJEkORw7WvSvJgUeZVDgOui+YIJVbFuljDnGxOl7K6wNCyakt7vdAa21WWpBv2k/dbkgLwOZv2Cp0mdU6Gwn+zItW6junQdpeiJP+qquNj0DbHqrjQR0117L/E6aKsdjOxTkH0mfwdJ+t0UQeLBf2x2aTLIiCr8flBa2xeVtXZ0eIi4i3SncJa5K3nuHm9RTLfA6MrVssiWrK22EoGGR1dTXZfvpFtdfuiPL3Ou8NjEAXx+VuQkP9ddpviSz4L8ngWZNksCKNclR0uuHiYkfc5vI/GWpq3O2iMFlw4S8crKA0fd+0eg5g0K3/SIccRfdI1ZbUpyDZI8ow8qE/HnmyVQ9N+f/y39toF/614Li59EfxHcexm3feurw7zazObF+dzW83Zg9l/VLtTFfz3f539+2lz6k+zjhSed9WlqZ+2p/Z0eXwpLl/YHiWDeq02zw3pBbrqDuTA75vj7rE49k3RNkVXlW9/uW1O38jQ/oAXbJ+S7frtbd8f2tnmVH6/HYrLrjk+Rk+bYvu8u5yux5J3stk9vNEirP3mj+oxzsIF+TZY8Pm+anb7/jEOF4u34oZHBzTk4QnGSDbb9nQp+uZ0fDyejtVb8bg/vVSXm/mS9FpdoNm3zbXvT8dZczxf+1lXtdW2n0Hp4lIVdCSPzXFPJqTnE8J/ve3j2T6Z7dPZPlPfpA80WTy1Vd+TKejOxRZmZB5GcXV4C+kZ176BPnl4C+lh197QJ+RNdyjaFs9NAnPzFh5Pr5fifKOEh3ZUPbJHb+G+KcvqeCub7twW3+mM/K/N4Xwi2+LYv4UbINmH5ihHHEUv+ydRendpyify17aab0mn5KA9bsm/qsvTrjiTlSHr8vu165v6+5z0fOjEW9dXQU/z9rQ7zUL495xM2PPttSn7/WMG+5sPgP7Ndw3f/7Qfa6so8vLwdD51DV3TS9WSxX2pnuq2+kY/9oluRnaA2fmMV+RfnM5kJRrYY1GTwaPhsQc38ek//aQ6KjbdqSVf9tQcu4pMW2yNehF95k8eyfgDUrwpg/5CDteZ7Ktj7/siQt4eAnVs5Ik7FN3zo0n2PkVRRChJ9BCci7Ik2wuqzLyltMbIkh7o91SP306XJ+NR9W3bXsvqDc3GpqpPl2rSdKzd0+H/YrQMt+LYHNgRPV/brgrIKeqCitCWOdmnp2sfNMe6OZJBvv3Lc/W9vhSHqgto0Rvp5UbnmIz08Nhti7b6Eq6Th6cTnL7++2O4eqOf1BxHdj38i9C8A3nSw+5vr4cj2YphXF8C8j/eCGngcroN7E169T3wAwEX/hNfqMcFbHTRJWxXumfnZXMh5Ac+nvUpD5iYdnq855uqfyXNO3Y+0Lq6JbudnXw8UL6CM/xowhb37utE7mt6gSVZOkviaBZHy1mYLh4cXfMDv4CrT5x49uNC/57HK/jRn87kzywC2maNlTWRRqgJ9oM3kYkWIjFyMfuUA0hT3GawjxE9pVXpz1fWMOFUycH4NkfDfgthw9Lr8DawoeVRU2Xm27Y5P0LFJ+dDNkxEIrSBnm9qE5F/yhgNLFvJgbN7IVczdy6OVXtzUHSNYotdCTMQJAbBhS5Fc9viUvIlAFYKDyJC6wXFgn2C5jbJnXMLtyYhWuQCPjzSUW/6I5nB066tcDfaQSGcxu6oj988Jfia",
  "IttUfh/cJfQGMO+YRD56jOW25kwJffxgzoj2MYT9wPMPHMv2eunIep1PDR0KuodYs5IDJXwLrDk7dWG86Gy+C08LZ2e0vc133wKYIO3Cg/+DT+YFYi+XxNfteOorzsvM4Qwl9uTlnsmzzsKCDsY5pWwg2thX8ARNYQqbgdDvS3+T/QPBYdyA3T+uSjlGzpHBeIOINzWvLhf71DJZSVLpVZEUSWYP/VO92K63C9HUa3E5OigAFQeNb2MSqH82mFT5IFo+Pd/cs2lPmK9F1ly3r1rj7LvvNb4jmTjxABfck3k9ktbY65u8IciR2z5/57RWu0rFJTT//lhc+5N1dMT6sSqe8yaXfcWXnRGmCXcmHPuMEhNysMrbGPGwqAT0teKEgjcSbGQzm/a0fdZOO91vJm3z8P2sNfL0iBn5mDZhbppcnglEZox2w2hVHdiZVpzP9XyuLlvCMon+bJ4bXZ/0b/tI2XX5DcyYPMTj8SuZCSNWJX71c9aQEvlj8TKH/XDGtEZbgojKuEGmn+zYmOe75+PJJVaR0QTFtF0SoSGuYYck9tRFxkoyyRkPO9dvC/hIi5HjwxLU3kkP3JSc1gvCZnvia02JOC1LP0t8kMkv0HphsYXeb4PyFmJnbfEqV+JVutJbnSRCtFUNjGDGuTh2V1P+AP7ku9eadXbNwf+iYTmDz86WvO7F7qNdUkIFVA9NGj8gSaTtzNy95kPcIJox69SbhGOEV5OEeF5T4V0dIPoF+mUd0QnBGgNjc4ozcCi4SMS+PppAZt9C0qn/QviDiGslkcKT6GnS0cowpwE3fbIy2VCqQi3X9GF5OZ3nddOS+oQiXy9f4FvFhSg4Ss/VQj63Ol7nhKfSFCP3MoCOPeAhrgYviNaD3jAdEde3+5tHjRHbIgirEFCNFWaT5fxF4sqkf6U/huElsjeoFthcGTyrPqbH+rS9du/nUUVrFsH4e5LGCy/VAKaR7j4QUhX1p38Bv/N/f5kvks8Pxvw7zwPrn7CG3bXtu5vdIXSzLdrtF5j44BcgCg9sFBGXRCPPhvHPt0Pt5ZEaWsKuwq4Qm4xSKCn6a4QgVxtGfI5528mrzXE2tdsumnjb2R2ye2xmPScP2rtuN6OBcHc53wwOwV5Pi2kQX7USR0RekS6mwWIxcuDkrh3s7X1ztq+RqbwEaiRoDrtZWLwUfSF1HEgvmuZOldpp8zuhyYQOEpEXJvhp6r09phAwLyWDXZH6VfwFhKr2xc1QgGPGg54Lq8YQa815Sn7+pSRIrwZFFeMkU8SXqyWYOj6A5XgL71fT6VOticEpJamJi2kztW++8/vAhjRF+8a1WrnUi63UpyYrdNGwH15lHZWi/ifVQiv17WLBZk7X29HtYOxYXk4czkeqBiC8kKFF48VC2I6dJo1Y+lk4tCu+9+dgXXmEfzk2geB8tMZvxmVA/okdNwLTpC4WM/G/MMH7ErdIFZGDOkjeuvzoZBPXMDPnYgdHtBgQjelHVsdyRP9MCVluT4qu2EuoNCl7NRYvH+CBxwmoalUudaYtNTZDIZqxZJzU9nI9bDrLpua6QxzKSlY7KJx2PCCthvKFzxZ5l9zcmphLda6K/ksyI7w4GeyXaBbXlwdoLR2ukdo1suEamV1jDuRyuBaUAL67FbUToIeiBfKxTT9F46S6Jmea1A20sah9hde+I1cjuT6oCtra9tyt4uE+JosrAOmPh0Edrbx6gMoiQYmNZ76/3auidhykRKotpQBD1Vish2Cf3nSZXWdrFtOODZM4+qK/TTAeQbkgbDetY4cb2lpLwyEug4sy7CKlYhJSJop18FJgs3YaTVKnJdXhCauqxXeB6uPmu0jptEn6zvmsFeKzPKLSGL9kk+HYUGjLead0mw7Spz3m5S5VyaYGz/2F0hbZjlPG4vpkPCjLYWZFnW/gTqHONlr/pIO+aSuHkJCcHdcEPZdK9vRZ8O8TNm0Nmmkl0Q4hjHfAMpIYUqfGjDklDY/8SIbPZycg/95O",
  "16a+Ywct9A201vluOgYn66zkHF7K1DbbV5y4s6A435/98AZlqqB53/RkoxiUYLogBbraUa23shRSZiFguuG3kNwp/XddJrC1nA66hXZiWXT7aooc7locPoIg3DQ7kxvVl8Vl5yzKXTVjrKEo3Byp8DREvRdIEAElme1psV6vdaV5YtJmclHYrkLaAayqOqkl25jWWZ2tDM+m/I2NHdtMlH5ec0/aMCFL44Ar0mhViB7iMt9kKZT8XrXk/rkZar+kTJR1Ls+iHIqS03rcVXrRsgL9IC+6LrI6TqAoIZpGk1VWySaLJE2SDZQ7N8dns+CyjmWD26TMM1rwejm3et9VXa3qjSi6KNNiDeYX6mepF1yQ6S0UT76oCvrpm8vpVZ+kOq7WapjLYkEGyqaz+H4z1iuqatl3nkcL+j2jEoIYRJXEQC02c0qap2r/CfddXbrT8Z4NnDu2yHuMx/K6EbY6rsRxHAYxzKARulJ04TucAQZ8lSw9CvuU/nsL5+hyKFr8cdEEsm+JrVgrPTKfA14PS9NQ5biVY9etjJUDAx4OzMZu6LXNG9pBZexr3aNVxwWl2p7Mzeglf4cuEZwqzpeGUOfvdxi8uEyt6bAzoW8XjoWR1joftDBXUFb0WHXdl5g6Bk8+bswL5J4zPTpe5gEvxku9qwcGu3gY8eIjbZRAli8OplW99Fk1hSeG4bjF/S6gfne4IcW2+8YxaQB3K/obOVXFpq3K325InyT28PEEjAO5e6qS9USo8W2K/sc+l29gez1S85KaffWp+IQZB8hwQDA+ZOVk2iwZQ3Q+ZDomnB4RjOzvy3QviA9aMFJbnl0hO8X82yNTz8JYAuaFPTpjmuY+c9sjTG7HmGXHHLpcp9Go+FQOEi9zcnnVOw3qtG5b0f11MybqPfYjw4uPNh5qNkN11tri3FWP4g+HGr4P+v0Nsdhg8DA5zem8/8Lg/fF2dphq4KgHfmZ8muXXvdBBX94c3UxqkCwRkZSKlk9JfzojJWOaR3zeLo9t0fVg9SCyVS/Fdt54RMtA5AMpedO3K37F9iGtjxe2qMt6w74jRAIZOgHIr4G5aW7b4qAED+msilT9lPOgxR6TJ1SA8N2gQXgUH24rjfrTqQW/ALeNcZR8OlVgvM1A2MrRHGeWSTwk/xYLyqxy6UqzD0HxnZPLuu+IaVZXYfIxHWdJV/cSt6VwLXI5DmDC5hDhVXd+0uN2v3xjsS8wezM5jzISBk/qoO/TR7wKNJ0O6fDjjgRAhRxaeLqp4N3coaa/RzOPm2uq1qHxz02FMS0X1te2Zap21sNjHPw1mMf89de22FStdY5NB1lUNggv1T8cXBctEoR7CCqa4AjEijMvDsITfflb//1c/brdV9tnMtm/PaCHsOin3x5mvA6PnOK/ZACV1z3lT9g+llOKMRakf17DslwqOhmClOlfT7ee/nH6M9HsD9ikqls2tYT5rn67IV5n+NJjAihTZoFehiyWwdwZVJfvS1E2YLvtTjFehrLoriETiSfTU/k9o1JXEAIe7uO+6L6wpaKPyW4fWINpDtWyB+ZaVWzhk/XmclrsXJ0ghvLcbJ9vyBGHOSLojjj3XSmaw72lQEB2TzUA6gRjWqCGzU2OVR3QGAIb5uDU7mL1OLUtqNq4Gx6rND4LkUvc5WC4odv2cCoJy7XZKTtP3XyrSh5/pntesfDiZep2G0zBb0tY7Bej3pe6HVCFqtVFWQWM5tCxuWNkltSNA+0X4UH2sg/mQUY9GI3NM+hzmEQjPmJqgJemgwGueCgdIZt8pCEZWoX4qfUqUjO89zh3msOSzp5PP8gMqjn/J8lUdlyO2zCWOh1E+Ca64SWlfdFAAxxdCKt7iz5LvUH0ht/C1N60yENkMYKvUfGHpGL4/DKF3YjX9JKsGbmN3iH7WXz588vXsnm5WU6iEyUd7B0sJVN6pRTH76/76lKJLh6P/Z6JOl9OJVDlUeLrkP1c7A5qXolTX+bHX5IHW6I6Q7whEvfI",
  "7zkT+Lq+Alo1yeVfmp6Y5YlbmavzpMrLcUuMw9HEJaNCl0FYnvqbwz09caqwJ2meldek1/7jXSHqF6gMkjBEMsJjxcY5WeEh69kR/fwlmYTBNp1qTz/PpYzsrO2bK1iLv94Upadr4K7t7yDlneZ68upSvVhNfaqjIksLux1SWAR8Fqs8iUr2nErlN+4WLpZfky/cGhJ5hoVf5ErsY9oim37XMaW8Dov6dDIiIyYAUfm9pnlRP4BYg3sYHKdLs/JWkO3us9tgJNdyEakxUP/W9+mEnyaZ34sDDUsxD5mDTe2bQ0X3Ap9SquVInJYy7J2M2Hb2QHNzNFhM0UdAbw07OMEgzrj4HZE+LDqJMXZSRYPsc9H9WALPxXFTHO8Q6lOfUO/yP2sLz1kZsVgaV3RuxLv4VgG6+zHMPXIUsyx52KeAKdyK7vn2cfW/Hrubuj5zNcDDdocHNpQQ6Ed51fd7ZoyDEVsoHuwXCpLF9F23fGSggudw53cfbp9nDe3EKf64+wEG5kSuy6678aOwcpi3zYu7rJOqtnSSuDvVLvML0j1VVBjvZ1SQUEDPDaHudL04/H0bPKRttavM4FzJ/o9OqDVZrLmgMZUY7LO4aKPIihuhhJNK5ioIx8LQ7keAtQMreDOC/XXfmKUoZng6ZyosnYoZ9Bq25RJRV4NPiFBdGtUX5K6rStTVpJ+lGQ4fOM8Br6v7UWuB4CDG81LXdib+PLV6De2CoaKUKEkX4x9XBTLwyCMUdZkE+Sro51w8JULtrrIDFuInbzy+GS3K6FHCsAH46MItGICvvcdw8WfBIGgzoVbwgqwFrB/qtuoTznS0A/lFp7azGTd65dILkXlzA6UQofPyqe2pXat+Vlo3JSGdTdtpoRYfUHutHIY+xhrr/QXd9UB9N4atJGa1v53O1fE3Wdnhm8fLb0+l4V4W11mdaK5H9jbQHZzCNTozIJFqmqk6iWLprlYt67yqtG3mmiVNPySbbg47pMPBhl0top+Xpmbgm9fyixox7k7n8velJAX9/jay7pqJK7JJLNnkb7g1vzuPskGr/d6fypObQ8e39qboKKdKbo3m+KxLN5MDIk31yT07XTso4y5Rhmc9GvaP9IaSjQYMZ05nDEaCKheRFWZuMiG0V/mwatvm3DVOJzG1kfPo5VWt7vXYXc+AXVeVfi2Whxp/qvN6VS+fxuMYxtyD8eK9hVvmjSl8NFfL5TKDp8ybUziO1vlmkcJj7rTKn5frZQqi/Vb4vfLnzCmLNQ6es/wx8y2jrYNTqXDPTZdVsYan3CtVdBrliw0dIXVr5U+3cbZdFfD0IvEHP5VZts0I17LZ0a/5f9S8mfQvrmpajH6et1xWkX9oOfa93oKbaluWtCCbAH/BOi03fIBkRnzlGAgsGyGZIm+xZZ3WK1qMzZm335wUXLOCZBK9xQoyNQtajMyqt1RZke9FvOHftm3RdX/5lVT7babYPvfjFD/W3a4jl6sY6mds2iZ4uEot+pj/VWL1bK3sTH8/uEVG1HzvGNyn/lR0OKSfWY4uCulDRC3C38KwsYq8WhJobuBax6B/jOv0sY4jsf4iWClyoV2Zhp6kexqSlLlmj449pKBYqrB0u4zyIk9EIRxshEopLjtjStPnqq2oq4s/9mjNQo+qipytKEgWn2ef6iU5Qiv5bLn4jO8uIQJFnyl+L/pYIlNTeEgBCem8bJEAs9LtOt3zrceB4XO5Kea0NzDXdOTgHyXu4BTXcY6OCOvijepdPCCufo62Cvo20nEQLjsOdqy+0SXhynGGJYA8uRgCrIRSnWKrNp4Z0hrMjbJpXU590Vdf0hxW74FMTPUCIflu+V27naOptjvaInKUs206tERAvrFXWJI4LMoRAPRjhDTsdGyC/MYLbWBDeAamCy/X5uLaFjTYFGAw0BL7McDahsyo5c88BQntvvUT/QwuoSgEXgtkSALiBjtIQXTjtWO2jrthuZhQP3XIqKvBUZcnwOWb0f+CjWeyohoZ",
  "yFgbHjPLBC8h0bfbFDVQn7vVv4W7a1MSXhubLweU4xm2QOv4TPk9c6x6HZxiVSwIj9MgUDyneZBbuAdpa3s6fx8XJwcDOO8xCUQmCxMZqO7XZn44HU9UWJrJv2zbks88D98T0Agj3KrAM28o7QctGPZeETC9+d0eXswrEsZCpk9D2nr7l0NVNkXwRfE15GOBs3m4jeIW2NgIDHXA40dRX95c3a1y1hvDyPTXtWEvGb8oGMM8EqhPzDMGI7M4HEK+zFkGAmQnlaU41+blAjmgJ0VPBB1WIMemOuKmeKOcuQbsXprsO7VYKw+phQM8zXt+BECcqd21UYO03WHh/TAIUIackc7CXTLjNr6Z8uHlsNZDS4kwuyWYj3D30bAJcgN62oaboW48A115HGF0mvek8HKYxIFkJ6a6NZS05MLkYEbSXpfxlBMaohA/vkt8PS0RRvZSRxPSYDyZ7kYESKVuwB3pBgNuNGaYivFVQAVcJ5Bi2Q2dd4m17gKJYHYFH6YMjI+QnsvOB8BCXhEx5qVqbxbHyF5age3JOCjFHdijkovT1c8rMTZn9Bkdgyfo07SH0Q8EBooTJFNssS6rBNki5nDemH4Z2jGifO9UkSbvuTcsHagZdoS90TxzyKN+B9jxzChqASV4jLmqyo8C4bAAONCoDFS4DLFEmTPg3hiebOCOSHBoghCwAK+/Y5rPe7Kxuz/L04K2PicVmokGc1neA7CMvRymWNMnucFRE5PRdejk8z1hNyENrRAHFS1vkjljQK30Cx6NP8NRMWxjUlK+JzB9HUUelSAK8eTmSf454b5oa9/ByCIHRHqu5iI8HYf1k1q7OGUCC3CkH8J8+Gf4CYvicIWkLDUsjYmEauWNsGTdobDCnO04/bUR8FdWdXFtewgHIbMJwXzH62Emfu1/0YMv6VXusp7Q1SHDbgryX9IC4e23j6Tfa0toD/ndqQ5k4yMjuQDeixF26AapYfKHdS9mNABANNaf+qJFUZB05yB1mQZiL2vtKLC4cxBLtZ+YoViN+7pxhEtuIVySUKTTpWc4eLbaSMOSYxcFqkAuFedtbn54DCBV+oWit+N38mDmJVyW0rRR+xVAy1y6Cch+8gaXKNeREWqhxTfKaG2Aniaj0Im+Mw+UHf2Gobbo+dMvC8L1MLZP9XQumsvEj0n1tlV9NnOIvdWPsUQO171dEj6X8LGBlXordrslOXy3B4RPfn0OSa5KJXvY/teirP77WQtEcMNUrQClqj/JYvGTISHq7f7baUqjFGA7EEmVVvd08O9kR5EeZi6FMjnjiRY8wZ/HGdUzZ6538zihL3PXyxV9tXLWy7jumsoNzfHrX1C2KTG/QZjyhFMBYXX2qDAS55IHVXNeVrA5CZXr3IVTV+GVp3DmKBwnnsLHXxau4jnQePIxpLjzA5OV9oEsYgkXJDuClErsUhBz5Wox1lsEN4IZRRObUc/HGeIjZ8Kh3K0DES3NlCZEe6gufvUY47/NNJdz3LF48vw79p1w47wlDEze55UO3yR9Lzyocj6nDAbx4/n4RHynvLBoVJljRhbi0wHqg0d627nPljK/BerQ2biYUvGbXwS4J5yRwvIiF6keyI2rAWKr2CvsK64AMmZh+QLaJPUbBczfO2jnDAkCfL5UNdkIoA6/bqtyfqCalseA/X64/WX2F5Ei7S9ckaK2up45EevvjJyKZEGqtmUAHrbTvAkVjkr/4kEUZ0loQEs56IO/8qYfYLXDCxBhfHb/nS7vmh/chA+FZcZwA94nUoUU60EnplVUJctw4vE8jUXTDCV9maC51w10tsCkvAlrniDNhxfK1LqZik0gH/2F2uBnMnbzNZhTFeLDwwfxcvIRLwCkczadqyzibRDk48cDhL1puEbiBiXo7BGCjbr+Npy4gJaDjsfccO8EatFyt/pS57Ce35N0h9UMr8dLpZvo3N4PmrqHaoAezEaCjSOKZsC7fanO4HJizAxLev2g+73ntlPmgWyyVn0lN91O",
  "zMSVmPgXpBWa5NcMzoQvevpzIGlg4NubiZQl6W24bZvtM3WKNRG5LJKLPa9yLjm4EmNkwgDkv76cIxiG7UJ2k+1exgj6xMFEfiXYbEaI3AIlFsijD4N/3UHMkJJkhJA9mQoK+XEopwm3br0rTZcTCtjUGKNOR1brABH0pjZcG85Y0LXpnf40/dRpA4WxQGyDGZxqAT1MCDYwgyl4srY40pWBuXsII+B/en4rlkju2mv2Ruf9pYNHSfUF0vVZn27ADCYAM+jAb/IMZ/Q79lV7RiiAo+YBIzyZVmfcyZANgWW+d9wnY+kmXQTLzpMqLEIceNlg5jPjxEoBU2M+1JegWKEV17jo0ULckinLt40WW8RRRKDAnSGYri+2PJ2sTKJOQH5dc71mmTs3sCtYmDAPERPxh/pL9vcBsq0pNiheuJDEtDwpLOTJmVRlsfg8Qzrwh6d7KxB5vZmbaRU8G40ixivAeDLlAfNo8Iu7pHEwFX/cTMSQ65q5jb8wEu49bJGcAgKeONGI2FC+IvVissIZed6Fy+AN3vdiL1jiNR9YKCHnOEKUFkTnXylSj33TZAwHUpEbHE/Pt8H2ebEh6xArC7a0OXPP+6DgYqAIKQFG62Ro5D6cz/Jlfixe7tjXPHtK70ieovawDZlKe4JMZx/PKGedBNZ27zeSx1PS29KcaNNdH5Ye1weuCpqGXabrjW4fyt7I0MiGoIVTG+xiNMurOcZBwdJ/bPRG7k/R6raVOhChEx3BWkTSW4Ck7LkDFZdZ4kwmmgyxurCAu76c24H27gWeDA1aTsZwRFmHYk/SoRVvErg+DWxgJKARKTv1xCSlIFT4wqfAsAbUlyllcDW1Nfv8OcQ6QhqAAQu75RKc2iA40Nqleh1dELE/tBBQl3MM36TIb8Q4NUZ0qVTJaAoaiiZQu5PQZM698ca9XGg2Dh49iHwpct1Vhnmw8RrdQfjWIM1pGlk4BCrtSXPkhxCLGytXiSlBym58vSHDodjzAx6Irj1scNuThD3NIJwh7mLIbol04FiVTV0Bww0RpOYgR81UlvCZnagc0bfrpf3yV3gTno+7h4AtePDXAE5W0RyD42nOLlikoUeb39DdG+Ir0t2roTH9/8zMfT6z8prPPFnSZ95E6NjV1dn3TWSoQwq9xBC0/uPcHP/1GMRhzgH9yBQTwUIGCfkTv6MzkRk6KmSIyqV1CZrhuNOoMcu0mi2oaVUz+7JB+g2/3JgcP7wtXNbaJAlpo9LmnIDplkh+8zmRD8mpeCSX9MqlqbIvZuTFIHSCpA2+QcXxYhVY2w96DlFk0WCkg5QC1s/tQx3wSghX0qMKTFyWK/VQR6xUb0T/Ybe9nNrWTG9D/6kiC/GyI4zuhRrXw+whYGmzTUtnRFOpRFZsD+0vkLM2KS4HCUPLiM8a3VDTw3oQI+PXzbkT1S7VOsl5CtQQHFK8eEfhFPh5QacwS7xaUSzgSd9y3j8E1ntyLdjmQFFeJpUUqUrXemhIMpT4CWXhM5Q1/lRn062seJA2R8vHm2SagOhaBv07dQ/bgfKDTLTDu5LU3BKOc4rzaxGXEboPrM2lC08rzxI451g7YTmvHnwqsyKJi8XaQ4YHDdtOoEj2tXf5NnD1LQ0l4ANapj6QiPN8tz91/c1OiRMPB7wuHnSV/GrCBl6KsMY7d6wap3d/xrX/C1mEhW27R4HEANn7dFdG6TGKZ2r/lJ2TwT1JAkrDMbbF8aVw5aUXUTx2BBfzieMNTEk9zZoCskS6h8yHsqXEuHRNXSGSMmd8vqOarD/jfec03LXT55vxs/5kysnTFNBcsgNqQqlWCx61mEUeWYH0Wn2vNtiMOQH1fGXqCHxU2LHfCl+y5yydJTERQaPlLEwXas/kVVqkQ0lWKWiX2BBa/Au1kX6B6IDZ4uV1tgB/QCNoOVr5cizGTDNPDXjOrKu0U8KjuaHWhuistNmqiPtt25wf4SQ+OR/aWgslXWfbvRhKCKYtxR+35/+T8MJkNrkZ",
  "gpDAVyIyd7K45hfXngknHWYLbLNAfCxt7IacHSNfblDwAXnC4OLw4E1vi/LDo66Wnpbkap/DFtwMMLODQEUVy6B4Wxa/aeRwXNAWnaCEDhUAzk9MvYFyTpG6vthVjrNbdGciDc8peYUYbzmYLDNMc0Kn21VtLQ6cnBmuvD5fqq66vFTztPSGTyJwczGugDk++SmlH8FB2Qbsk5otMLp6ewZZJ8giC63BHEh4SW6s5/XnKenf4xXqZ15e+V2VrDr8WFqAL4S2XjpXr5MgWWlMIDv4dU/nAnlNS+o/3bvEpYai9MXEDVHD3QEOkm+14vzzcNfwtGjVTbRtLtu2EpdQnQTM+gW/yZWafLZGB/Jk8KlOyyTfELYML/F/ulRFvw8WPolbfgNID74vSGIxp4uVCq5efdZ6+q/tqegDj2gv6AIV7NjIv3BAQ8rC0T2UzbJ4lkb0RnnQKdB/jEJ7aMXZV990CZ0L7mGU2cuboBlcRUZr9MuMxjQaSp3MhU6Be2uzicWYPe9jD2Tie6XuNUhahkha7+Ias0lnNhtG+1UAkq6MFDlNMc3HMBC96EyTrjEPqhUzHC4174oNk9GYvHXzYDUz2shClRMEjpRItyFTVjYdL4eAcCzHKTNynnT/gEY5hYWVw4bFRR6yapy2GOIS8r3j0Y7t/7WvqnZAJ6edBFr4lo8xA7SbGdXSvOXxlMLixFRbla6Lo6yax0cUDIu2v40Hqio5W3gskurPzfbZtAL5IGqc4VFeo6Ed2MpGqwdNMV4Xtt4sDTPC7aaU2/Uwt5y3TZy8bcx5W3BhdzjWIVjCzDAO5FI2K8r3Wqu1WKbEkSpPN36lEYsle6mKdoyfhNnRMCd4eQovRfULiIsij7bXTbMlg/yjqS5fwmQWEoYnmcUPor+w2wO6oTf6h6pvyLLepslsLM4f2d9AiUHd0O+SsI1jjL17qCuGfXtYfqKi4ym0hWMpLBBk3Bz7UCY4ts6UmCdbNBQUQ5zYDGfuYTjpR+go0IlpvGM476QwAPf7sjVidj/C5WlSgAEx1+90IHQTS6mP1NEXZA/+qy9ZjV19U6JgZUfuYHE58cvFHamuVpyGPFNXdx+mP5BNt4t7NgKpYIBP3+WN67rUfEKUbpBwRl8lSNn2jPzmXRdTPhRPNeD6AE1jtLfctWemoUJpSOB+r0gd6Q3Bd4mhDO3LyAHWttQ+xInvNmQMlu4yA/hu5/nLYRKtBUobphatpa5/9+ynBEdiJHdsriFzlxzLoPY6G9hJDCWJtxIy7Nx7E7sb9YGI2kz1oemaGyWyMCcVCHaHJ4psx3QVVEktTYY6xHvgghIVNkVoGJxeRdvNcXupDnAHHZ7ceDC+BDeqMVPy521/OTw8edwe7sq3oltP7g7V0k8YzRvxPlFO8GDQRCAWMQibLUaKFAK3IyAg9yJDTs+kRY+Cw2PYfRpStO+1UQt7Oxm7HcO8QjZxwjyxDU/6/Me1qm7v8CFmAUmayh6chPPP7L/rbLp38Z1NsSv4QubccxHykDvCd/O9q3FA/wf5ZhcHpBlKI9UJTao1oDRz6dmWiw7Pr3SEEONWVWD4VNiuHs/FtatKXdyDwepaF6fUdt5LVyTMProCjFYOl3HlEmwzu5ODCACmxsAjEp6Pf5xOB0KTJLFUNI6PHlnOTdvT02nzO6iD6wZI0IueLAydCnFFCJ8HfkqetEuXd8fXAzp1KKdWD7xYSMgH4eQm27xSneK9g1lPF9xKTr7el6RUqE9ovjoNdC/OoqrajNKd8cgLMQQjP8Q6eXnFaUhXGVgzByGpI4oyF+RUuRfRf1YR6oA74doz6jS9Ou5doZpBPiOZ24HekGlM/0g5pPDbTfjliajllXTJoAXOLzfltsli4D7j98dvN1VRK/DSlNVpmnibG+KtM6fYmdIPiDjXbCY52WVrF+81lHUeSC3ao3BA1A510IWBID3H3LJxBgws1HfU5aI6Di0AUfqtMXdERwxYnYMsYncO+afIH2TH",
  "GAlmib2TVndzPXcwBQr1WTBJhs6ca8vXur3h364txOV31sXG/IUWOpY5L39bRp9vluMvTTfFe4kiQG5xjyCK+DXE4A89ClXjRD3ZsVFW2pKl5ZrF5BlFXRhAFtMQRzP4v3DBFu7FL0pjIpYtbZ9qMWFssELh8eKRvZNh2XvlDvK1BCfNx17tIBOfnMIYOryC3Q7Ro05aBjIKlqlelHA+k7/dGGvDgQiiLr7lUzprDqplXfeOAFzFr7jR8lCXm5vhyvbnRIoD8ac4slPFaU7Zk9zvaUIbDDierBlnd38cT4JVamk0OXVERl0ANFN7dSzdIzSAyVDuJ3bp/0427KBL3diQdXo4TTULnd6hmc0kyi1yN0giC/Lsg2rZla2WXXjUsvABFH97TrM0OP1ncESBWyRd62h3elxbEk3wq1v5/Or8BtaYfgDEQDuWfb3QRkTtiXJYC6b1SIXmk8dRG37EgyxUxg6aOmwZbgt7yqqn+0zX2yh/7ggBqytycheWLzMTnbZN0Y4rzqVyh1Ug43Xj9AwzIErBPsZ5jN0UDv9Svy+kGLPX61ZgiLi1dakwZlMofWe4icN+/oCnL7VgCW1EKY8dYXO97JBpg25x0+XaMcdJrhhYdM58DuG23KRrhD1O6GxsU92YHcFAax4MhD0oZ8L0xi76w0wKKzNJ52f2KRwCTRf+Xapnhm7PZmgeS/XVTDlqjAB6W07xOvHR3JEoV8fYTgQ/JbK+2OAXw/75uiPGyN2pBhoCjv5NT6Pr8WCn8SY4rsfeh0oYEiEVWwsC38k2aHd311+qfrtHF7zSogotUoJVuzGFtXdCsaudRBWww9tB2f+4NTxRtnkFeMvwGkQcEpO7bLBaF1IsPtsRM/xDKgNoXVetJgJ1jr6HRTfiUhwehpOjxk3OXVGEAZZ9xK7zfrx4nnJRD0CIGPyQM/ebNiveSF1PXLteO2g4K8hNG5cDYZz1L2UrROfvZoMviVfhtj11VWnsdHhNocbhjwlZiuwaXwtnGiF42+tpqPWVnGT9WA3HfaN01Oh7uuumc107DNZXxn/oAv3KSHucuHLGyK8PWWoPqzfGRU7A6HTDNUbmzYpv3iX6zc/gUiw+eBU6HIz4K0jeqZUwmPVM6dc8nMRCgYwYSUpsKp8jLwzshKHzDR4IX2OxDdcaw39GA8eEDxUWAva50kNGnKneuVPPQNM8QEFM8t5BsOHHAbkw/WCNsiM+CXHBXHpslEAwVi44FdIXxbWcjtHAX+zGM0WLVdWJsFvvxJIljsI4uEJCBjI/vU814+LD+TwFHvQVdwKBQSiLKFgau57dqLSfsfTBHh9dytPTBv5ELIpMYVGkK707a3o4355FWswh3d6ANHvX5hbIYaQ+qTs1Ouiuo8hWaEiFb3hQ+HR7MMKRNWSFDIyUyOJufFxM6ggp1SKgIg6DGCcTDhYfTLijV4GrGRNeC6eaRtgYqpkQEIPVTxenwyVUVsu/Y32qT6uuAHOpm4vMZufK6gFo2cVlcPMNc6VDOXYMJwPKCkOPVt6ipRFmLD2o1OHeFuemJ338UbE2psKpcCeMpQnWdT8qkcUzwjD2E9JNjDhP8Ssda/C93mNjaQxhSFuAYdbiQLFiE/PiAiV5aAZGsB8nIj2mOuTMIB1xxsqKD0O48sujTFbGIUJRsUHIS1EqJDymGXhb1Ju6MIsE9Lee2IKd+jf+xkovYq64HX2Q5O+CXjPNnbR/7/fGkfbBFI9HfM105DRSvHoxuHckt5oGI0XBLY4XZzfKnUwRdm9FI6TjmR+ab18Io95ddhvu/bF9INfwZ44maXNJDnHevNPo6OVDMkvNuWs6857AQk9qHIatL1dinOD9W70MOJ/S4AleLGjMXIPk8QHc4wbvRm3qbDnaGbTuN/Mp5iwXdJsQ/OeP0FyJsk0bg/ws91HhRA9t1hKhUCvJRGqUmQBYYjwDeFWLAVUErb53JOhxTylGyn0Pwm4mp3DPuMwRWDwXdgWvvrHwpuFF",
  "ydRUvuu73N8GEE1Se/utUNq+TCgXxi74cs9WwzSm/e/FpQmaY/PTk5GAwBSbvd7VTs/lqS7XsSct21rMTttMt9qP09CRkyEQq0xyNKJgdoPK2jjO77L8T4UGEdM1QBSz4QwnrH4Q9jd3nIW2/VQiiChyZPsQbU1FjdcB9DYtaPF2rQ62lg9guO5G4Y0jmTvAxHRV3b0HuY2z/qqRv4GW7jfZlHHsqZhJCpTYBf/+NJIKmddKI9ntaa71IiTTDujypVRJhdniLbyc2or23X0ExDTRQUwprZMt3wfU+/5LS501k7swl1gO7XFfdF9olsDH7b7aPlcqRe/k+0k2pl8XE3IiWGyt6y5RzW9uHrhRJRY7LDtLbtlxCS+5vOwIA6qaQk69EjxR10y7RA1BHhE3M2BFkkwKGo40Ft2sXB8i10Lsc7Kh9WjGZZRhHgtFOvBFvBB2Ke2SXtBlcKEqISOWwam/mwfGRi6X+8GyOmhWcJrHx4PpZ5qkkTUCMCDnMuP7WKogrSbNjI4uH+d64vAdlnac9niqa8/6Rzyns1ZWpTJ/abpm07RAoQwgpEjJPqa6YCi/u/h+jesHEj2qnBnQ+LrYN9Yi+RJCnLd7rucP4iDhPgAF2YFU0ECciZ4twZPTgAHuhk03L8nYAZDX9Nagu7vfk5O427vISH8hhOR1DutgZcOs67xeUFDPsv2nYOpbInweRW51FgwphEF7kyy4UziYiR5oU1po9jsR6FfO6B7Z/FdHTOwHbrSVb/bIZmrmbqfY3MVr0vLOjOIrn9MiLY+9pZMxVRuCfsYJanF4F2uUXrj8eNDc7hcHOCJPME/eSdW1z4prRF+5VL9++TvxBmcp/QIehsVQi2CT5IEXnHce7XO9YWmtpomlRsi0a6Flk/jS01uPaBmypdvvwxpv7JSr7T8XP19eXubXs4OlzJ0Qbw7qnEecLeHnciADakgKtP3eptYD5NlLLnwpYKzFEKREW4bEdhvEwzMcgZzZdQag0VFDYUNuAHprWd5qNm0D3y/6r3l3kEYV6vDv0IIyRQSuoiPHYU9fpk6wKnClgdedFuMiUO9bhlzIEp90/UWlNxTOke/MNOUU0OWRHxD/WEJn3cBmBbtrIx7J9amVlcKeGQ9sEKHJELhaxrvI2oCOrh+lU3xZ9UXTdpRbNDwhSc1u3n9zeSR8RLXrEGJYPy4JRr5rXBY08o4yTKMGAPsecjHxaKKYWH4zHRoScz5FLh9npJ0GGBj+49ps79HgJl4NLm0poCltb7rDxmvVbk+Hak6HiPMJLBYveyON4oCbHxvqgHgmF8VgmilFUhIbzeatS1aJL3UgOL0T+oRr09mWlM4wtHtMNG9d1RJxOiRMBG9yhv6+oaY14XHlkrettKQsb/Gc8e5KEBCPKZ6K4OopMTYU3VDoKx0K4XNm8kFX7Vi9iNfjWawE7qIhdrj4MZpxIxQVRksEbJY0CVjtA5ptCtgxQp7Aew5GPMM/i3JX3bAkyD8ATwn2KnAdNpqtmjLFYkJupnQjAI/I4E+nlt17x/NMClLkh7nbsBileeO6eIyMJ1mfOBKmgFLCmb5KNGxDX35ryZFkx8PoqALMm0OSQc6JWIZLs9k4I2ilvpN5BeYOfx4vUnXqzk5podQqdyuH+XwkVxYavTuobNBtSYSOU8iN7qQ3wGgl9ZAcUHrSnGRAvGfcxqzQEB+MxskZnhlPAGVBYf3wUNHmOCE8Z5JIxMGwXj+e/ix3q/hQGADtZoiXbouAbtqbS4ptC7qJP5BTyrZ0xJFnn9Hu7nQ0yfxZ4XhjQVg3VVuG9bVt2USwJsiZ/WtAQxWKORAbh8Tp0r9ISDa06pwKMYRIDWlisi8k1C5eUHgt6XX7/F3E0UZP75BzJMKpH1RSX6f7l9kL3yTTXDg10FzUE8s9FhqiLeTfKPv8m2MptYzrv5euVb1bnSeXl7TXXXeT3AbNquCmSCsPK82mRf0MenYusHju8vNIXM6upi103DuIf9CY",
  "GwwvFpabd+U79cBmyWYBUUW3XRXb7fwMkC5TZ3qC3YxinYxQOCY82jo5GM8Wb8KPW9KcGXVFP8G11XKjmrlUmagvS6tMqgmDxYE3p+fbsDPLKuIlj6dh5QYtWF2A+n2bbqQf9n80ec62+OM7uYafxYfk7EO2z+PKUDl7pPBAcvmR9KFrR/bQiUpdK0WRcSy9x9D2HpcfwVWpnOtEcBYoc68Itnwii0hmeO5YbsXo83ZDsDP4+DifC7dem6mO77VTQBMaAtiobsQiv89UUchVGtJL08EAG2tSlXVS1Q5HVNogEoUZG2iDnWgto+WkqwMoRqqtcN8MOgiikkR8HgqzRyXb0xCCL0Pm+lStV8VyO/tUrhdpVqsJDzZIVswMYE6q0KNFu+JiO95vKkdqi091WiVFPm4dyoydGvFVpF0hEpf7SRxklW2dtvfB61p2RSNTrHsTqw/uk6CGiYPs8l2nzOVtsm141K0Vcy7eBOFL0Qbhqb7pmMXOSDYrw8iL23YUeyGK2TXJqlItlhSbWaJri1C7t8U7OFTT1YMPQDPzJzKNNBHz+psDjemCobPv4OztD0sZRvN20EJD3hOKYKhHpd1S8xdUGvOPoL+qrapt8kRmBBbdfhWq7Pt11dReYrOfhk7c7mqi6tqqZma3+Huy2Kx+8vvOqSaYLthsyMJdXLPkCCiHNYxEsaQr+opqpqxLiT0fdCgzcfl9DBnNKvz67E4n51gZN4Y4VTxRjfLzXEsjEzn166Znue17rp28qE7q2Hm/Q3dhY10h6bYUTvGrIi/ZJ5KSoOXGRUty19QiMPpTXGV1IYs+T1Y88RqHpuv0gZRVUolxfyripEgSaj8lHAsYKTHWVG7q2+2zr3gwTg/xaaPtHjoMyrdafPYxmpjIBepf2XtvINZ3eKhuJhqQt0NnX2McIenndX+6DQfsiGIIGZm/XLjz4tIlAXR5rHcmkuDc3OEJn2d66KEGGVZx0zS8m7lutxnnHQSqKJVMVdDuD8k7njks7i4pXvU+LJUPaMWt7ce11tvmH4TiTsO/AjOLyKFNb/YZRTt8COIU2LV1rl5DBopZuKYv6WmgZ2YowE3MyRLdSv+g+yQ8HtzqO5dmR7PQqAYC28pB3z4HlDjM6K+22lUghSEiiSEQ+LzhBWQWWjtYwXD20/eAx3VTWOtgJM/nxqfYHdKNUon3+ayFWq7YM93zcSnml+kMtTOiHjOTjCOAnRUiR+5m4dSzVx/Ji2GyGJZxjrRPIeJd31NC3PzEzaJqsA9lX8ctPWIRPh6iY0NDkRV6V+S7k5eOzQAcY60TOw8cuMNCqaAj27q9DfAjPhnh+exJouCo/G7fAugm3J1Opi80N7OQl6/F5ShffipWy4INDg67h78mp9yzQfycEzc5vAxIjcN2t7tuDE6TyYp5pQCUedVxMQ8E2rr7smPmf9RplQwR8i0SPQbh9ujJKan2s5Z4IHIwo7Zip6rjqrYtptizKrHGEe6dQHentpyJHLkG8L1GP10byqakisDgEJosEmXZ/XOTwHWC/Z56+bkoJRMnPyxaWxvJFdlC+9tPEh5XLr9Xt31aF56uHXjNU3cHK1ozU4MA38y+2QrRq6zq4tr2XtRROVMcsihg64G1zIppwAW/8v5Yhe2+enEg+CtRkhfxkVjFM3vl2CfXgWFNK2Ougbhn6qP4pwWiFkY2mEnqE7gajX4Ux0izQv4ZHCMM7W+EPyjm1bfzbzeLkeZFXImii3pbb+RccsAl/7qyLGl8QguBjpai4Iw0eVdY+mSPigFBi0aS6swufBNZZngQiDFPlOM5J60vuT/eJlko5ntz+yExM5kmETDG5QOcBWP+bbqdym7eIRnkP0IyYPdSA1jrDjcr8TJgcRKWiQ7fcrFo7bztJxHl3IrlZpWDkDxtDCNL/l4bC+oijdAQWS93Wl6s2hNsLUaFcZOLUeGdlhfeyuZm5zmkh9FcpAEln9+zjrcUOPwvk5XBr0purKyUZ4umGQ4W",
  "mUvkyLmW+15/HqcLLEsQzAZCAUKcdg3xzqdTdRAth4gdx9FHZGwnluYaNUmvxfGbkDXHLzitNCisusefiERKFWT9TwH9+zkga8r+poef7KOfniDCi+8ReQXR1qCRx+KFbxyOHUoNHYKMq2LkF3tMOB31tOsdsOGcZKK6z2rnoo63PaJh6jn8VORIPT+L8mgXziX+K9pnA35uH9ammA54H1OOtOd5c5ySYPVTnRKmI0fZVUm9QCYWdWULFaXuPXtuF0PhiwoNUsvd/QkKJbalI13RnXEeLlBq5fdloCT4EOQgsQWhwX4O2gRQcDlcoCkZTE6XGKAKDGqc5eXmQ1EZMjX+LY0iIlmu6zLd5A9ahyiFWYYSF2eZOx3FO5lJpCCK9ThgNJSvoORBMFHJw81py3VhXA42M5CgWmc8tXnZnaZ4L/EqFLreacQOkmRY3ZO7Ilg9ozue9HBV2OerKp7sIWF7m3lSypkRtKYxhAWVMYxpSn7MiRl2JZYkZdhfcyi4b1IrhDy+FtwUP4F6KaIV0jtTI2KIhok2ldmHfn5dHJr2uxPokC6qLrYsnrRwlYg3vLluNq2+yNWy3pRrm3tXxroJLoR278rgmGZ2chudzjB7u8jNFWeubN9y8Ja53Js8fZ7zMD4Zfp+7E91InYAIxjbmBD5Df0XH89wcy86KLiHcqiO81OlfvOK7Te6igbgme1dgfpguMI1IElc8If7V4QnpyQGcXKasMSKd5mECuX9J9bBl5mJ6Zlk4ZEhzi5PPorGds5AqGln4DH/SVTv9AYqwCfCgcozoTv4eDLjSaqLbg50SMZ6QrGTTyow+qFiqJUJ+w+PGQ9ZGOxUzVelFRXgVNEnDbRiM5Sw8nEoAgoTIq4laRNQan0fVBpsMR7CgMuSJ76aipDYYT+U35qj+tS02VTtZqjb3O2pjZJDG6vMgpX3VnnHFT5t0RT1FmrScwb80t9zhEDu0wwcB4y0edhGpiJyqqld1EmSLz0TkXVTbstb4IprtLWBUS0YuzMRTyBpC8V44/m9czFjRGD3LZpzNgxt8nmC0YPuypTlG4nhGBL7Zcj2jWVPJrNwmIcAzZTYpHnQvOzmb8OPW9ZfTcyU095ApnAdd0AAM9rFf2NgjR6KT9cODbFicviVa4CXvOGzF6wytf+YI70aWDZQpw0MiWMuo8wRRCJZjRwbPQZj4FGD+oGAURew5kTEENbxyxV6i2zByNYSnyDoDDMqeo/Nq3WPs6Ulbl/yzWIq/otpCGGFA08uRzbxMye7kOhVxJSdr73fxTSMAKSEyrS/6r6ScMY9jyWdSQQCtBvAqxzizrFYjBBWX1i//7nUByQEnzmFZL8h/CYuxXRFmEABE03K7zsy5ZGa0LBqaSwdNKKK8IgxObZ9/1uBijT/oUjm/Z5MmeVxNJmc1kUKrDf+Y5bbebs2PYQ3SzEH3fAyrRgmc8THsTQYIeFTY6d+zGfRTZTWEN4WG48Dig4/PFHrsq9HvJHJp1x48wTRBbxBuml2ACPMClVv4wCyMqvibDKoDblMVEYa8HJFPScATZ/joKG31MmTogwLXAYsRzrUy8Zb2RH3YxggXsLJIjXJXXyMAyyuPUMz7GoKNdkXNSjvbfWM0833oY1z6IFs1KyAy8t01XNtIGKgdN2wuHLQvTjU1D/WmGZ0nW6wRElzA/bG//kB4E3omna1PdAN317WFW89xd6YfJd8BEu1/hjVWss9iMUYcxIAPRfdME0n+BFbnx+ZAWKi/EqL0y7dDO/uc/mfyZ0D+PHa//rzv+/PjX//6+voavqbh6bL7a0IYBSj8c/DSVK//6fTt159p/t6M/P/PAeET2l9/hgH/HDDW89efN+QoPIufjBP99eckTOQjODXb4vzrz/TztMeQj1I8/5z+b2Rw56LfB+WvPx/WQUwu7zn9v5//yl7CwMhfPw0mxvz/9+cbW/LO2AJWdzy44SdZlOHTWGdTnBJ6RuHYjVQQPeinS2CzaEoE88Jx",
  "34mfNrQ3Vc/kL1w09HieW0zOBGbDEB1wI4M8B0tJdK+ygiXowTOyQA0vJEbJnmm5cZKQe7ti7QwqfxyzWLRkRQKlh3LLlbqU6NAjzcNkAftGYrM4cS011zxg/CDWkXIZOFjbyhZH9R3cniV9CplNkuozqM7YEZnVb+bkjunvnMkpULt2kA3vy/YFBuUkPRqnY/td861eaxPCAI74/N2G4BYFfozn3c1219XAe34JTai4iOo6D6eyunvT8Xr2Z3d9Sa77amKuMJM7UCiuOA8vS/dzpZCBl4oIR2ShUU8QtC5eN8ftpTqwjXJPChgOpHAXsGk8hr2QofSLmkvm1FnGn2iSd/7FX7r+wcflD2YKHszAZQD5j1gL30IIXGOwBjYGxxgw0LToX81YtmEud7JXeaONJ3VzsPWyGf0evjlyPpwbCIWuTue2woFe8cqyu5AjXY8CDogooXYj49E1JIPN/FBNi6pMphoEXVbleERnu3a5HZxPZLkOP8KXQPsohqMj7DYUmPwJBXfD1AYcEf9keDII5xNrdjJ36mfSAHi/2MBbPGEtkgPy7F0umf4kHTZzs7pHcT5BWT6LJBh6MEdp8hbC2IYyhzKnfpiPOBDTwsMNkaS8MpJWG8dyVNXH1XuczCyLBRikh79A+UXMc6W7W23ZYA9VWbTeZKFzpnygW3+uW1KThG+gebfVoSMTl0esg32Sde1omGQi5wBNwKlHQN8DYZXB2Gxz36Aqr7NqC/pHQiXXI5eXUJqJ8ySWH4YlFj2f1i9T5NLVLurIUohTLwbWR2r1kWaif6qlUzxhukCPVbX7oN/SelFn4r+gamdIcCt+OIAXfr3XL4pD8rStxORZGZg8DCT0VU9uMdAwJWwOT79JBD/7aKw/IwB8uCF1SHQt4EScJHbc6S2Bm2Q62/ebChj9oG1uTuV3FyKtK85NVnCkcSDbq/zw2sdrG4+JNuxYexPGIvlhMBZmOqBBrzg5vOG8oLPg02ZdRdvNA2VGekgL4NFuk9eX4vhs5QFyg8XYbu1MJN5o8QJjOBKiApOhEXiGNud2kAHwVRCqYiY5oPzNG3XY1oDEtSgzbnPAzMG7fdo9cykGMOTVjkuNe6+jsqOO66js+3zWYStc28p2yG43ez9LzF7bqFtTcERyPcX9OLQi72kQcEUUMjJSeffUfn5wp09JPPznlqz+HDSYN4cEZIVgWu6iKbUC0j+57TiLHJGaohOs5AJeg49eQ6VgYWFDKLmM6ZdaeY1XXCBecWFkpMgNDkNWMrnsN7IBu6p1JYmH5/faFSaqfky4ajNI7E7yHDnIsyWKqulNckrM8PfdZdnQazqVtFoJI5+fNHyg9YuTOw0f/x8zbGQf1OznwTrI4f/+p7Rr/L/09WybzfuPhNjRFo73porH966hu/JhXsNRXopjNz8DKoUlSArIWkJY4RYjN/X2CxDP4JeAQuUyLSrWbqfRuxNVaDiQGrXPnNQ+XWkZq118pvq4YLrn4cq4WFduG74fnYox1nrPw+mg9bKBHT8g8gDRgs6Yt0Fg5vH4Zg1s3YDfyDinSSixxTLy4F/y9lxc+klKb8ut22tswHrkSHUCN2jnRrdQRY7gdevAsrg8f1jeyUz8WROd0QQaEIB5zxyB8D2T5MEY0TWcLKck8ygSxkszuN2pgsb3faSamKpWpjUoZzuGQ2l+khML0BWYljAGTCzfUKQEXB5FRyUYEzucuegLspZHT3crl1cycGtUMIjyrEiJ4M70jgbZdodhMRfICn+DCNtWEHoL/TXgWx1P/RdqH6MyzM1GPI9rx62he2uWerPKv8xyEANlgigLbvcsB+Lp2sNEoNzkXF35xN9ACkMwXs2p/+VL8eGDmCa20sl18F4oZD+XY2zRhTDSGyu9miuKUGxQySRaQlgkW+OxWkpFIybQFb4eCGjqwWtf2wG4G365iPexeOuWnlfvh/llzQ4Hmw99gSMSfUDYQufYsAwxQl9dmlP5p5iHJtk643wS",
  "FTCCVTdzaricYLnB+yp2hDE6sV88bKJhGlfj0EGvuJaCv7KwqnCUy/otLJ6pRmzG/3Ckn5dldKwUXl7z+jAQ92nN7tWtgvJZrNKV7tbIG+EA4GLoQicn8/ZGohz9YJsLpnYZGdnlPTRlXS2qBPu/UeQZE0pFdWXLoZ7ospQHl6VSpWJ5uAyauu0rB/Z3ym+c1ByyNm0i5/MvdHKGtWy+avxDXfnVuQWCUGhCBj7usWIyKvZFmGR2agg7zMJctPY8707bpmg9AM+Y+xPR4awCuR1PIjAZ78905T7RdwQmi6u9wCd9IIBbR8w3xzghYtuAozVbYIE/5A8qXstHN2/gGC95z6oztbfWx/TgmffM7Zv/gyyPNij5uiccfnE+O5CSkkWZ5jk2QkAFQl36ghyjg13DvFEybmGK1lmazj6V22SZkf9utvFqtXowG/5O2K7rprKbJYKQWbZvnvvTMyvKlpCh+XaOz4jj2Kxek6ncnEQDeunVclknuALPHudQcNaEeXXn82S38nqt8tmiPnCA7aS9sJqwFxyylinyq+B/MfB7vfdFvUHnRa9DNQ/ggUaq8iuTAdjkPmjaT3PyRQ2xEjobFGmFAmOMfo95CghKo+hhGoMCKzCOD1o01wzKfR0q8c8IqDJjYF36BNgdbJ7MwZrxszRi+iutgKwqgbsPGXgqI7D05nEsFltXcmaDvzz8c6YFRzMGIrByckgr9b9gIa2sUz6Nbj9WV3aBS9Vv9294Rh0ak7K5sLjjRyYlquRvuCJfO7UgbDbZ3n4wEhV+2kPW0C3cZmCT3BKhdmY8K4vvOBieGmzCw3SVEgeEQC4SpPJECBmUacdMT4VhZfxwp9NdIVzaTWlZN+zsOD2wgQhjYcaYyQX4xw+yHrEFFrPiSaalOpj7dcn2aH5Fh0XfjM1WFm9eD7QnVmWhxbATuugVf5R7B29z2KgvIaw8pSdDxfD6Tt+QA6RgOZ26ykyEmA8L7ocJSroCVIymPhndlsYWR4BGWFMdCykP2troYBKx08WQlgZ92gcB6W1DC07/sDKgczPbYuBMAU2HNuCTsozcjMShoLemmcaLPGbxCDP4k8zRzaEvZm8gn+9YutS26sHHHOxa8KFhlFcHtlDq6F7P5+qyhUgve+BYo5HwrpVizgWHxArc7xCx4HlVpjpE0IkSMB23wUQDcl5FcQabeihefu32p9ffeID9HXk2PK3tm7JytebJwFHseNp4d1o5ocubf2Mcdbe9nNp23h2L87z/fq4evwXny+lbc2j679pWTsQkCAO3bIk1AeX60xVubDGEr2H1Uh17kc45Cqh3oNYlO9nsNhOhDk8fzKlq+/Op8YAD5Qw9oOE/4v4HhxLwKBKv5zj5q7DoqNfKN4F90aa4zB73RfflK+MRaFTag6PUTWlgB1sjwtf1sJnWJiur539ZVIty61K22i1quwUR2Q/tGy2trZuFeUODUPskTYf2yQe2R+TaHv1mDsnFBrIx35NfjMMqSS4ULr9wl31VPD7mHCMWt3az0CYHrlXjeM3MKZxviq4h0m0CGUoo32r5bY3BhWlgYYkEC8tHDZycZxe9fsX5kx8jJIEO4KnJIQ/wDZ+oKxfj6sVmBgHrEaLMGOvzoPH4M1+NXx4pUUA8k15RdyBicsD1zAUIcks/fEUy2/GX3KgQkrJ6BnbsPklNJWYCrOPB4x2IcyRFzMpEyp7O/fvyc7Kgovcl6DQVo2wcdGI1ve/DfQw4a4YysTe3IwcrwVX5aObSgaSdpFZvZ1q9Ow+DyiQxOINTY7tckVxlS4jmTunE6uZbVUrDg7BXk12jq7SjbVzF+TJ1Z7NOQXIa03NpomNxbA7MXZoM6F+POMFxKcGVCH34kuXU8kp28RinnESmOw/15MkZhItw58ltWyNMyf4d1j0pHVIqTFsBYDTJZJj5b+jUayyfXnsTnDWvBhN/UJRCkaDO0w2l6uF8IZqdeWUEOLBhUTCXf3muvteX4lB1AV2nW/RZ",
  "Wbfe+hOyBL996k+EwIEXCOP4SSNYH0juQKCPncn6UsdPGjzQtw6qdP9VPJpShfTzLlbfTAI3mMSBdaIZHvU0DayAy+XZj9uf6tXA7UgX9T7gDsgaDpuOsiqk6buTBfMWKPC9ibhaL+n78iTTIyMcAYdpDOyKTqfYT9t1mW4r0Vq4o/lyL5WRO5BpUlApT3JX7swFt38/nFCb5lXq2+MPyNViE3eD96UdMYxp2wKN0XS0pDlJ5JRDXYNUW2zBwKVEfz7LtKGBcNgsXDZXZs1z5UmA/mhokcM4A+/6EyhA7XEI5FNmQBBGGJd/Al1AjHlgz5W87VifU4gCiqPzi/zg1RJXNWuVuYMKNKRIc/Y2tGZCqEFapffn5jD5JzqrFzJLji1lpueGS8W1QzRHN21NlgaayHBGUnaG3ZtKOyEiw9KEaXB9Lxmvh0CYwTii87RMCn7QeW0P4cDeCKow2bZaIM+nVVEs14UqwogjZlKo1gKYExbd8xaef//x7mos7PN3pm64J3zNmUZVNiX1h06A9Xmc6EpzUut8nuYaLQZMygd6/h7L4mrsInzM58hKYcVga41rF7WB3AElcU5SA17gm4ZIbWITkMqH9wRarXSXkY9ITmwIX7GbIP4UUcBGGGHPPyxywfyRNizdfiJ20p6qi+U8LhYvIOA3l4Ka6A1R5YKJDG1Io+XrKJoKdYZM/APQIiJ6mRqDVnd4wmmmLAsRRefb9BNElaEr0+y0XqtJodf0jP38kzJbvQ9kwEL7hyGOL+EyN5ZQCYApjfcWASEvr8E8gI97kDH1UIhmE1GF9qRQTP24H54mGHR/hFxJ/lmsHbGEw4mf6QLu35HOPXGgtQztRtGV08dbvBL4YjerXnvaCdKhY95ranGnOslhjNcnfEmoxIr3c8D5t1cfzL89JSJoDPNfjOvPz83N++m/n8kH+zMQ0jjMpiezuuV1uuvOHaRjKtTtfI4T5FjRhRDbkVD2YbPmiPXLusjoWGr3x/oUZhO+rua6Pr7B7w9Ate5sTPqH9OySnG8Mla66/FTTb29h9TJvN0ybbFSgbwwFsANVCYqBke8OP0gjOih2er+aFmlXIjjet2EEMWyMHAdaqQerl/O17aogDnOmICSXxPx0Bf1s3RzJaFXD3clsuiaXVC6aXhULYO2RSou3fVsgrVa4WNCJJhMAuhA6W0YQS1yk6w1ikd3sPPsuZn1qG2Zs7X5zybvFDnLC2K6I9y2SaAeRcQ9iox46bxtT71L165Ymoym0r4U5kUyWtO/Sz9q2xeH8mDyhAvPTBViORwHaYF2rllbM7Fci+Ck1u1tsdFRluctRak5l+8LMfo6Z/fl3xjK78qFwmxOhQyzGqikrWJ3ZJ/gLlsnnQcn3hX7QXZZvbo5boguTeS+7vw0BhSgpP8ucFfg80j9u2OdhbTsrvBHeYqunllfoMJEdBUP5f6iixyqOy7sLTyZ31dpQ0AvbtxY+zDtNVZnL3iuGYSV6Z682JwxXM+w9cY+hG9omU4W8IRaWOXpRr+rBJFcrDyMnm99/MBX5UIinwRSgeBPh3KStyfaBjwrm8+Ox4JoR3yntG2KbFUokBuNSjCBnQqQXyXNWqy924+G6mViGc3vz+ITxYPuREKIRPyG2f3WGlx2bgZB/BfRppvcQizWJTYC+d0REqRBs8ntgwlIXVBRbH+R2iz0l1pIgaUDEljXd9Ik11QgiksrYqqZuZFkvHGpSnADWcIZIDc7SZst+mDVogGdVBPvOjJ2YOmkOJNvLqevSOGB/zHcu18FL5XR9FqQJXm8tojo9RjP7MXRfDMPrZ2go3kR5whwQie52t8wI9ZvtTUeKZI9fbHwwhxkGSk503YnDjLmUy//JBPB2hOuI267odiSXIWfDga8PgMvnjkhtwx/1MsghyQtD+UTNdaTOtvTJS9tyuLqmSc65BEOaM8Hf/75ZBsFPgtEnowp46y5pjJI+iL82EbjN2i6Mef7xSiyxAD2V9EGFFHbo",
  "qNn9LhWBJjPKJv5MFUAuuC8fgUsd+gBzZH6H2BVF2BPwCCPOdoqH688fu2YNCZTpSFnTLGP96I3vUosYbLS82FiTdsYa/QIbNLunJhB95gCij9U1WVz6iWAGuONEM5SY6inps01Z5eKis7Q4BRG9jSfod73eL54LIkW9CyEap/L1dzW/EJJ16Sr7Yg8EUIl5AyMGJEP9BpqHGichCDuNOvpcIJMPYIFbN6aV0RDKgndNIKHqiUxXlLvqZpE5dg2XzUtnYBnxmHgNhWKAysvhBYSBJNOkgqCyBdz7xUtBeMpwX3Tz8/7UnxyGaXOyFGq9BiJR1Vkd2w0GzcEFxEf/Pm1+J0MiLCPgu78gHDv2kfr6CVWe3YO2SuxqeZk/N1sAkBvVmllRDqvJUQ6ntlyyDNU0/AcC25nkbSNNiFeQMVC7hOS7y0Qg0Nzl/ea0lkw0kbnSKBv7lo0vEDO/aXYeOEMDdFrcTamec1JL97h4wKG1vCdjlkwYbnxF8Bpn5fKnQ+fwocsNIRF+wXKm3rt5RZb+VhaahL2TZJOwd+5WuGROQPnECWwi2v/nseJOhGU2CJh8la0dXUFZ9GFQBHe2dgo+oO0qrgjS6YuxWS3UFF6NEGErvi7xpldglcLTM/9sjUamdQZxhLwMIf2OQkJnjQq5kM1eJjuooPTgS396cBtJybOvANt6BqNrUCIVpWPM3OZGMeBADxWAx33RPb/PEdRrYYLbKKll69yx5FTTGBbDB5QVmSYtmkrvhV7d9gWd6CfmEgtf7nPUdLl24RMAowzBCyvgLbs8NXmxC6TNs0sldV6XuSxFXVTtYppTJy8K+9FbVOxn1eg7/F7htCC/GbSCccZpOPl4YDe6D2m0MpdGS7VN78Y7/cQi1aT7xJ1/dweJ6OFw/2REdRiW3/UsoSpWlIdjmbIq8/2M/bcePfLDSm2pdoLW0PUPD6g560+xekHremjfe8HVXnwCxjvh1SR7/DIvdgE3TGGjeOR1S+bU8glPoWxjEDT8Zf6PO90kU6/ZiLcVFHekudEMR9m7HPWsS93G7b/LV9OI9ynrLfo0k48Q7CV/PRIKzqgcTjb2TjOdoFosTQVvVPxx082XnlJ2IpiYoQiIRiwx0kGt/ORoUa/r5dhquiASfLwHDIp5X07K23unn954djFnWiSWmlybUN/dRgpc22G8VRdEmtwy9GLyCQpa9DNjiarioIVE870Az3XsgOSHIgf4cW5fRCKyj9zesX57y4YJz3b8p7kHZ25RiY1CCNm+dOYaT8eqfCUCihc5RMNXkJ1sPoJZLlqhMCiGX061LdeFBcRXMFb8YhAXdSV5uXdSZSB8i743XTf9OSU98Z7IXCJaFB6aAoibHJKTRXYRISVvNQaE/A7MtLNjgzMV61or4MSAx0IPrZP+jVxP+l02cfE0zqC8EGr+ISYac7x4FmnL01UWUuFzL+NK+9EFvqEzU+rWPb5Pdldb/v1YDq3Iq8rZ0SvV7auCl2Zn3nIjiYL1AL93ql3stH6W/zkfmeLSuQGOnrdrW3VKeWdDiLuz57zw2Oebravc1rvp9tR0ui1VNR3AHisuVeHI/+lSxsdxxDGOOf92n9V+yKPtZQx7SWoaB/tMLE+B4aEK8zBS2NpcrVSa0uVQNgC8SKPNdwxIQ2hj1BTEsKHfRMTrV3yc38LzPk2RpoGNi9oYnKz6XLKrbK9bBBMZKNE7Smq45GtlHNvTXTlRmKH769L+GPZ+hRq7OweG5bvtBTOYxKPfJTuZnDH/Bo1vRxaHJNOz9vy5HLyX3X0rxEBH5TdSDpgpJyMOMNnFRpHCgAUhKc437KFH/4nBxPG5ak9t4VbPqveWMvb8+/z36th094IbrtyuJoJIiY09Ux0MgcVd/phTV9/uR2cLQE1bn07eVBqiA9oc2M9imGe1/NJ0LEWDxaN9DiqnWQkbZ5cdPv7+b2Saik1blb8hD3rR2fEE4yGbrirFEp0vkIpeZNOiHtDFZcado2cI",
  "EFTQbnhH5IuZQJfwOUuPputgRJ3nG7ltyA36DIjIZASPxcupKd/MIZpja8/gjj0Ld/Tf54b62JPXm5bM2G7XVrPweJrT2uQpOU6zsHxhVcjXnueEkFQt/5vVZJnoxafNQEVOdhLtbMgvnCXB0DPJhVzrcMN53cVhoDIbjba3sTBg8dhtITeZlLtemq7ZQJrEGkTxoL+Qi644lmZqnqqyuXwIiUNjhuOd5lPAVeX4WZWA/pvqgTxuCHGOAjQn0PwneU+r5r15jgypzYoJxdkSPIKk3o3LGe3T8QxFaHCt2+WCk4qU58z5g7S0/RD/n3sIFGl3vrURLj5VabWploPAZ9McZJTwYJoANMmHD4VMqUf0GIhGcTQCjiAz8fu8xxEQQsHhTjtueYm4MUnquM7rdFqScsSmigFOOReYER0DW50FnxZ1vsnzB9WHAbtqVGuOz6RSHCVpvHn4CIqM7I7xTR9uaPPBYAMd1IyeUc3RUSgYRw4xqA3h+JIF6cK6mDMIvneNZrQ3fWxGxi/KXztHE8Bf5H7xv7y49UEGjbOH/TbYphm2Njg8F/kb8CBzT/uw550TLfDdM2bDbAlUCE8tuLg1sG9rz/JJfeMEP+xLzmTP8JPzh/JkrxzKZrM7dtPonfLbR5d6BZt6RwMfOPgDS6VHoS2xyzAih9hLMh8+LiynGfBsVF2KDPcURtazcvdsy3u34+Xmc1b9wefkbag9wrg3NWNYTewGphyD2UEoRRQGOpM5g5gXhIqV1HAZYGanoDK84VEw1ze2c3QkWa1YEB7PIjug7B0xfUa0KilMs2C/Emo8pxLBI5ML4AGod84tcAtT2SF3OKHLW5s1rFR5WD8FoCvF8YoSAI0rEaUq0aVGFBjdQ8mmZZ9jERnt+TxVwQljCVjUSAL1UzYlsF9cpggHcuio24AcjzCaYJ1o4tWJLrluQHzM0Pjri+zk6180HNb0Qe/u7Y1HIRD5brc/EZmV/wYSUxaX59s9iDDY20v4Vxjts5jysqjJzKXL3yb6g2rpGogwX0Z5PNKyUwkA9dIVzcwE+Y0D82OlOInvTRZv/pyub8Lx5dqBtZb6h7OTaj0QJSn0N0TvtadrL6KhSVNMeh33HbdPq6h/8KZim2eRU6zRgzTALhPQknbSmngFSWuUY3AcP/ElnlMfl86JBOeJq2T+TBIoJ+EfsHV8vcS2wwG1OIcGs2EEIg1bumZtAZ5rIJrFGK/AiT54StLpMHLM/T2uF3ESBP+l6arD5nr83jwXx+DvSRRnQfBMHpHDT/4b7Iu2IMQnaI5NcD321+fgULXNvuhdSeoETu0kSQt5BfD5YwKOnJvU4XAjQ1QjuT+6ihvh6uLQtN8fr838cDqeKHczk3/5wscu0lvLck3IqsOTM1YHexBSuHsYxh5M3uwQsKsenwGo3N28KMJuAGFIJLiuMhekie5sujZ0Y9DljP47+ItPTUUGdi2zyB2MNBJGPITHFetJL9j05naY0oGcetBd0VGEzbPhDV3VdSm3RZnV61gULZ5Nn+hlLfFJ1ptku5Ctbs96q0WdV7V+WOmFDt+MNVmc1pdVXVzbXo8a0IuDZspvuIecaOcs0jKwjhlbDM+aEcqDegjC7bNMkUpTv9I3cDrewyGtDAZJufrIdqUfg3E3Gtm6WXkLvXMqSPlywBukjuqsTuzAQ9Ejd0TupzgNf8o3ywJ8UWVtG2M8U99PRueW101tgCzOAPzE6oDOllDZqszSQEu0ZVlL3SV1v6z/5VO7AWB6kWbMBlax/aaMKoCN/X44U6zZMxtWQjfTp4rXzix/NL37nkkJMKX8NxUE7JCUSAQjijKa74YQ8TW1o14y2MzMJ5xX/YCMDA2e+5vtP+GDCtoUhKMibyzv1cyTmdQDGLGIZsB6L+vEdr6YfYpWi0VaPgzZLGn8Kxu+rZG0nDeg4KEynQG9QGb4AtNIeM4AqKG5bn9CMaseBVS24gICqVBfkbGF3bh2O2zeXTJ1xtLJO7cs",
  "XgQHno6+LwEcQ2xtymWRiwQIFmRG4csOVc3DMXR7jB7QywG7oXNzkLErt2RTPnmPw5OZBP0JCdtGB5yNPH5/JeIOWRb5kXg+F8Z8updIe+1ZKmfzafbu5Xr7Hy3o8oJxzwEA"
].join(""),
  Fn = [
  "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"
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
    g("Fitur jadwal kajian sudah dihapus dari website");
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
        l = s.filter((d) => d.props.Event === m || (d.props.Proyek || []).map(x).includes(x(r.id))),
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
          tahap: d.props.Tahap || "",
          bagian: d.props.Bagian || "",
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
  if (!1) try {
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
    if (m && l === "sop" && f === "GET") {
      let C = await n.query(q.sopTask, { all: !0 }).catch(() => ({ results: [] }));
      return y({
        items: C.results
          .map(J)
          .filter((A) => A.title && A.props.Nonaktif !== !0)
          .map((A) => ({
            id: A.id,
            title: A.title,
            paket: A.props.Paket || "Umum",
            tahap: A.props.Tahap || "",
            bagian: A.props.Bagian || "",
            hari: typeof A.props["Hari ke-"] == "number" ? A.props["Hari ke-"] : null,
            priority: A.props.Prioritas || "",
          })),
        start: P.start,
        end: P.end,
        existing: P.tasks.map((A) => oe(A.title)),
      });
    }
    if (m && (l === "tasks" || l === "sop") && !w && f === "POST") {
      let C = P.team.some((A) => A.active && A.email && _.includes(A.email));
      l === "sop"
        ? S || d("Ambil dari SOP hanya oleh Koordinator / PIC / Lead proyek")
        : S || C || d("Hanya tim proyek, Lead, PIC, atau Koordinator yang bisa menambah tugas");
      let A = await n.getDataSource(q.taskBoard),
        T = [];
      if (l === "tasks") {
        let L = String(k.title || "").trim().slice(0, 300);
        (L || g("Judul tugas wajib diisi"),
          T.push({
            title: L,
            tahap: k.tahap,
            bagian: k.bagian,
            deadline: k.deadline,
            priority: k.priority,
            note: k.note,
            assign: k.assign,
          }));
      } else {
        let L = Array.isArray(k.ids) ? k.ids.map(x) : [];
        L.length || g("Pilih minimal satu tugas dari SOP");
        let $ = /^\d{4}-\d{2}-\d{2}$/.test(k.base || "") ? k.base : P.start || "",
          O = (await n.query(q.sopTask, { all: !0 })).results.map(J).filter((B) => L.includes(x(B.id)));
        for (let B of O) {
          let G = B.props["Hari ke-"],
            H = "";
          if ($ && typeof G == "number") {
            let X = new Date($.slice(0, 10) + "T00:00:00Z");
            (X.setUTCDate(X.getUTCDate() + G), (H = X.toISOString().slice(0, 10)));
          }
          T.push({
            title: B.title,
            tahap: B.props.Tahap,
            bagian: B.props.Bagian,
            deadline: H,
            priority: B.props.Prioritas,
            note: B.props.Keterangan || "",
          });
        }
      }
      let L = new Set(P.tasks.map(($) => oe($.title))),
        $ = 0,
        O = [];
      for (let B of T.slice(0, 80)) {
        if (l === "sop" && L.has(oe(B.title))) continue;
        let G = {
          Name: B.title,
          Event: P.name,
          Proyek: [P.id],
          Status: Zi(A.properties, "Status", "Not started"),
        };
        (B.tahap && (G.Tahap = String(B.tahap)),
          B.bagian && (G.Bagian = String(B.bagian)),
          B.priority && (G["Skala Prioritas"] = String(B.priority)),
          B.note && (G.Keterangan = String(B.note).slice(0, 1500)));
        let H = String(B.deadline || "");
        /^\d{4}-\d{2}-\d{2}$/.test(H)
          ? (G.Deadline = H)
          : /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(H) && (G.Deadline = H + ":00+07:00");
        let X = (Array.isArray(B.assign) ? B.assign : [])
          .slice(0, 20)
          .map((N) => j.find((ue) => oe(ue.email) === oe(N) || oe(ue.name) === oe(N)))
          .filter((N) => N && N.notionId);
        (X.length && ((G.Assign = X.map((N) => N.notionId)), O.push(...X.map((N) => N.email))),
          await n.createPage(q.taskBoard, Z(A.properties, G)),
          $++);
      }
      return (
        n.clearCache("vol-notion"),
        O.length &&
          (await Q(e, O, {
            kind: "info",
            title: `\u{1F4CB} Tugas baru di proyek "${P.name}"`,
            body: `Ditugaskan oleh ${t.name}: ${T[0]?.title || ""}`.slice(0, 300),
            link: "#/proyek/n-" + x(P.id),
            exclude: t.email,
          })),
        y({ ok: !0, added: $, skipped: Math.min(T.length, 80) - $ })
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
          await mcKApply(e, !0);
          if (a.cron === "0 * * * *") return await mcDeadline(e, "hour").catch((r) => Va(e, "cron:deadline-jam", r.message));
          let rmc = (await M(e, "admin_remind", {})) || {},
            on = (k) => rmc[k] !== !1;
          let o = await xi(e, t, n).catch(() => null);
          (o && (await Li(e, t, n, s, o, () => ke(t), Q).catch(() => {})),
            a.cron === "0 0 * * *" || !a.cron
              ? (on("daily") && (await dr(e).catch((r) => console.error("reminder", r))),
                await mcDeadline(e, "daily").catch((r) => Va(e, "cron:deadline", r.message)),
                on("apresiasi") && (await Ni(e, t, { taskShape: fa, loadAccessList: ke, json: V, deny: ae, isK: te }, n, s).catch(
                  (r) => Va(e, "cron:apresiasi", r.message),
                )),
                on("puncak") && (await _s(e, t, { taskShape: fa, loadAccessList: ke, json: V, deny: ae, isK: te }).catch((r) =>
                  Va(e, "cron:puncak", r.message),
                )),
                on("ringkasan") && (await Qn(e).catch((r) => Va(e, "cron:ringkasan-email", r.message))))
              : await Oi(e, t, n).catch((r) => Va(e, "cron:backup", r.message)));
        };
      i.waitUntil(u());
    },
    async fetch(a, e, i) {
      e.MC_KV && !e.MC_KV.__mc && (e.MC_KV = Ui(e.MC_KV));
      try {
        await mcKApply(e);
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
  if (n === "/admin" || n.startsWith("/admin/") || n.startsWith("/api/admin/")) return await mcAdmin(a, e, i, o, r, n, t);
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
  if (y === "kendali") return await mcKApi(a, e, l, f, o, r, w);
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
      isOperator: !f.viewAs && (await mcKIsOp(e, l)),
      operatorUnset: l.level === "Koordinator" && !(await mcKOps(e)).list.length,
      menuCfg: (await M(e, "kendali_menu", {})).items || {},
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
  if (y === "sambutan" && a.method === "GET") return V(await mcSGet(e, o));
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
  if (!1)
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
    let { results: h } = { results: [] };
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
// ===== MCFITUR-6: Pusat Kendali (tahap 1) =====
var mcKD = [["42a66c05-68f8-808f-9a46-f9b3fdfdaff8", "Halaman induk MUAMALAH CIRCLE WEBSITE V.2", "Sistem Website", "🔴", "page"], ["42a66c05-68f8-81bb-9ace-000b18e88535", "Akses Website", "Sistem Website", "🔴", "ds"], ["42a66c05-68f8-810f-8632-f7ccb47347b4", "Halaman Koordinator", "Koordinator", "📄", "page"], ["42a66c05-68f8-81a7-88f0-c288586591a2", "Halaman divisi Admin Komunitas", "Divisi", "📄", "page"], ["42a66c05-68f8-81f6-b314-000bfb0730d3", "To Do Admin Komunitas", "Divisi", "🟡", "ds"], ["42a66c05-68f8-8149-807e-000ba567fbef", "Jobdesk Admin Komunitas", "Divisi", "🟢", "ds"], ["42a66c05-68f8-81ae-9077-000b04314b3d", "Report Admin Komunitas", "Divisi", "🟢", "ds"], ["42a66c05-68f8-8174-9210-000b629d08f7", "Bukti TF Dana Event", "Divisi", "🟢", "ds"], ["42a66c05-68f8-810f-a810-ddabb6521882", "Halaman divisi Finance", "Divisi", "📄", "page"], ["42a66c05-68f8-8177-8c90-000be0b861d7", "To Do Finance", "Divisi", "🟡", "ds"], ["42a66c05-68f8-81d1-860c-000b463b76af", "Jobdesk Finance", "Divisi", "🟢", "ds"], ["42a66c05-68f8-8179-8381-000be133f14f", "Report Finance", "Divisi", "🟢", "ds"], ["42a66c05-68f8-810b-ab0e-000b8c64d680", "Database Keuangan 1", "Divisi", "🟢", "ds"], ["42a66c05-68f8-8102-89da-000bc0cc8ade", "Database Keuangan 2", "Divisi", "🟢", "ds"], ["42a66c05-68f8-8103-a474-e42739503d52", "Halaman divisi Program", "Divisi", "📄", "page"], ["42a66c05-68f8-8111-8f52-000be6f08209", "To Do Program", "Divisi", "🟡", "ds"], ["42a66c05-68f8-81b5-9737-000b91c7ff75", "Jobdesk Program", "Divisi", "🟢", "ds"], ["42a66c05-68f8-81fa-a116-000ba4884078", "Report Program", "Divisi", "🟢", "ds"], ["42a66c05-68f8-81a2-9f98-d6c4490ac1ab", "Halaman divisi Media", "Divisi", "📄", "page"], ["42a66c05-68f8-81f5-bd7a-000b9fd8f0a8", "To Do Media", "Divisi", "🟡", "ds"], ["42a66c05-68f8-81bc-ad84-000b6349813c", "Jobdesk Media", "Divisi", "🟢", "ds"], ["42a66c05-68f8-8160-acf7-000bcd233b0f", "Report Media", "Divisi", "🟢", "ds"], ["42a66c05-68f8-81db-a5bc-c42e3e05895e", "Halaman divisi Komunitas", "Divisi", "📄", "page"], ["42a66c05-68f8-8162-a71d-000b2c77f758", "To Do Komunitas", "Divisi", "🟡", "ds"], ["42a66c05-68f8-8176-9233-000b4b818eb2", "Jobdesk Komunitas", "Divisi", "🟢", "ds"], ["42a66c05-68f8-81e9-b74a-000bf6d9ab3f", "Report Komunitas", "Divisi", "🟢", "ds"], ["42a66c05-68f8-816a-a097-e447b82a481b", "Halaman divisi Multimedia", "Divisi", "📄", "page"], ["42a66c05-68f8-8149-ad03-000b03eb5549", "To Do Multimedia", "Divisi", "🟡", "ds"], ["42a66c05-68f8-81c6-ad01-000b4e36c470", "Jobdesk Multimedia", "Divisi", "🟢", "ds"], ["42a66c05-68f8-81bb-a11f-000b5073f3f3", "Report Multimedia", "Divisi", "🟢", "ds"], ["42a66c05-68f8-8135-9a70-c2e8a9706782", "Jadwal Piket Multimedia", "Divisi", "📄", "page"], ["42a66c05-68f8-81d0-b358-f3a07a58f61c", "Playlist Kajian", "Divisi", "📄", "page"], ["42a66c05-68f8-810a-8c79-e956fe52c344", "Konten Website", "Divisi", "📄", "page"], ["42a66c05-68f8-8170-a1cc-000bce639622", "Panduan Dashboard", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-81e4-b7a5-cf022362e121", "Struktur Komunitas", "SOP & Database Umum", "📄", "page"], ["42a66c05-68f8-814f-a840-000b0b87f646", "Notulensi Rapat", "Laporan & Rapat", "🟢", "ds"], ["42a66c05-68f8-810a-8b44-000b6d8fb862", "Account (Akun Komunitas)", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-8199-9abe-000bebc59e5e", "Database Member", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-8167-8c3d-000be2bc1dc1", "Database Pemateri", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-81a4-a795-000bcb7a078b", "Database MC", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-8149-9b2f-000b8a5a532f", "Database Bank Soal", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-8162-a1c6-000ba89805da", "Database Link Penting", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-81d3-991d-000bd3b4168f", "Laporan Weekly", "Laporan & Rapat", "🟡", "ds"], ["42a66c05-68f8-819d-87a7-000bb056bd69", "Weekly Report Feedback", "Laporan & Rapat", "🟢", "ds"], ["42a66c05-68f8-81cf-b869-000bca9e4eb7", "Laporan Berita Acara", "Laporan & Rapat", "🟢", "ds"], ["42a66c05-68f8-81c8-827f-000b7ae611f5", "Daily Check In", "Laporan & Rapat", "🟡", "ds"], ["42a66c05-68f8-81e4-a82c-d5c661d18037", "Link File Database", "SOP & Database Umum", "📄", "page"], ["42a66c05-68f8-812b-8f2d-ec78450afe39", "Database Divisi (semua)", "SOP & Database Umum", "📄", "page"], ["42a66c05-68f8-8109-8331-d9eb06e43f67", "Form & Hasil Proposal & LPJ (lama)", "Pengajuan & Keuangan", "📄", "page"], ["42a66c05-68f8-815a-924e-f9af61af4c63", "SOP", "SOP & Database Umum", "📄", "page"], ["42a66c05-68f8-8196-be55-ff72399a939b", "S.O.P Event", "SOP & Database Umum", "📄", "page"], ["42a66c05-68f8-818a-9078-cf8924461f9c", "Arsip", "SOP & Database Umum", "📄", "page"], ["42a66c05-68f8-81f9-8672-c067ca278cb7", "Volunteer Project", "Volunteer", "📄", "page"], ["42a66c05-68f8-81f3-adc4-fe980e0e8eb8", "Amalah x Muamalah Circle", "Volunteer", "📄", "page"], ["42a66c05-68f8-8116-ac57-000b305f2e42", "Jurnal Keuangan", "Pengajuan & Keuangan", "🔴", "ds"], ["42a66c05-68f8-8116-bfb9-000bcb3236b5", "Kegiatan Program", "Program & Kegiatan", "🟡", "ds"], ["42a66c05-68f8-8150-8b47-000b4c2f9d32", "Checklist Kegiatan", "Program & Kegiatan", "🟡", "ds"], ["42a66c05-68f8-8131-8fc8-000b937cda40", "SOP Jobdesk Kajian", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-81c6-bac9-000befcc0f15", "SMC SOP", "SOP & Database Umum", "🟢", "ds"], ["42a66c05-68f8-812b-946b-d1e226e9b33f", "Smart Muamalah Class (SOP)", "Program & Kegiatan", "📄", "page"], ["42a66c05-68f8-815d-8798-f9d855b0640c", "Halaman 🙋 Volunteer", "Volunteer", "🔴", "page"], ["42a66c05-68f8-81d5-acba-000bb767b3e2", "Projects", "Volunteer", "🔴", "ds"], ["42a66c05-68f8-81ee-b5a6-000b310c0079", "Task Board", "Volunteer", "🔴", "ds"], ["42a66c05-68f8-8181-9547-000bdbad6d34", "SOP Tugas Proyek (Template)", "Volunteer", "🟡", "ds"], ["42a66c05-68f8-810d-85ff-000b5a4c36a8", "Team, Role & Jobdesk", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81e7-8fde-000b73414124", "Timeline & Milestone", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81ac-9441-000bb961c5c3", "Notulensi (MoM)", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81ee-8c20-000bc9ecb83d", "SOP & Workflow", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-818b-9374-000b6ffe3bdc", "Resources & Files", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81b3-848a-000b895cff7b", "Deliverables / Output", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81b6-a3fe-000bc5b0cb3d", "Konten Website", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81bf-b5c2-000be1de6948", "Issue / Kendala", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-8114-87bd-000b984987b8", "Evaluation & Closing", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81d9-a0d6-000b52eb9912", "Database Project", "Volunteer", "🟢", "ds"], ["42a66c05-68f8-81b4-b423-fca44224b230", "Panduan Volunteer", "Volunteer", "📄", "page"], ["42a66c05-68f8-81f8-9cdf-fb01dfdbf5f6", "Timeline Kegiatan", "Volunteer", "📄", "page"], ["42a66c05-68f8-8188-8d34-ca9abe50046b", "Daftar Project", "Volunteer", "📄", "page"], ["42a66c05-68f8-8190-bfeb-daf395407275", "SOP & Guideline", "Volunteer", "📄", "page"], ["42a66c05-68f8-81f8-a2a3-edbc7cf415b5", "Jadwal Kegiatan", "Volunteer", "📄", "page"], ["42a66c05-68f8-81b9-a5c7-ce1ba27a52fe", "Notulensi Volunteer", "Volunteer", "📄", "page"], ["42a66c05-68f8-81dd-ae66-d11c421eab34", "Link Penting Volunteer", "Volunteer", "📄", "page"], ["42a66c05-68f8-81ed-bd75-cb8099a29b6a", "FAQ & Kontak", "Volunteer", "📄", "page"], ["42a66c05-68f8-8153-b211-f6c02ace73ad", "Master Dashboard Project", "Volunteer", "📄", "page"], ["42a66c05-68f8-8144-b8cd-ecaad0fd19df", "Program Kerja", "Program & Kegiatan", "📄", "page"], ["42a66c05-68f8-81fc-bc13-da0b19b66297", "Kajian Muamalah", "Program & Kegiatan", "📄", "page"], ["42a66c05-68f8-816c-a975-fc3f026ab078", "Laporan Berita Acara Event", "Program & Kegiatan", "📄", "page"], ["42a66c05-68f8-8167-829a-db2384d64b65", "Content Request", "Program & Kegiatan", "📄", "page"], ["42a66c05-68f8-81e7-90a5-c770e726a0ba", "Bukti Transfer", "Pengajuan & Keuangan", "📄", "page"], ["42a66c05-68f8-8112-bc01-e5385e1ca3c0", "Dashboard Amalah ID", "Pengajuan & Keuangan", "📄", "page"], ["42a66c05-68f8-81d9-85f9-e4bd8bf598b1", "Monthly Report", "Koordinator", "📄", "page"], ["42a66c05-68f8-81c4-a2d9-e679e376232d", "Planning", "Koordinator", "📄", "page"], ["42a66c05-68f8-81a4-855f-e2d50e57c51c", "Ide, Saran & Kritik", "Koordinator", "📄", "page"], ["42a66c05-68f8-81cf-8240-e741e94a65d2", "Sistem Apresiasi Bulanan", "Koordinator", "📄", "page"], ["42a66c05-68f8-81ca-944b-f864dcddfc29", "Bahan Landing Page", "SOP & Database Umum", "📄", "page"], ["42a66c05-68f8-81dc-898e-000b31f977ab", "Feedback Website", "Sistem Website", "🟢", "ds"], ["42a66c05-68f8-811e-bcce-000beb8e60ba", "Riwayat Aktivitas", "Sistem Website", "🟢", "ds"], ["42a66c05-68f8-8131-860e-000b66a34c03", "Pengajuan Proposal", "Pengajuan & Keuangan", "🔴", "ds"], ["42a66c05-68f8-810b-8beb-000b055d9a3a", "Pengajuan LPJ", "Pengajuan & Keuangan", "🔴", "ds"], ["42a66c05-68f8-817e-a6fb-000b37ef9fc0", "Pengajuan Pembiayaan", "Pengajuan & Keuangan", "🔴", "ds"], ["42a66c05-68f8-81be-a2cd-000b24ae70e6", "Bukti Pembiayaan", "Pengajuan & Keuangan", "🔴", "ds"], ["42a66c05-68f8-8190-9ddb-000b26601d79", "Kalender Konten Media", "Divisi", "🟢", "ds"], ["42a66c05-68f8-818f-bb95-000be5444226", "Bank Aset Media", "Divisi", "🟢", "ds"]];

var mcKVar = [
  [() => ht, (v) => (ht = v)],
  [() => Pe, (v) => (Pe = v)],
  [() => bt, (v) => (bt = v)],
  [() => Ee, (v) => (Ee = v)],
  [() => qe, (v) => (qe = v)],
  [() => wt, (v) => (wt = v)],
  [() => $e, (v) => ($e = v)],
  [() => Ce, (v) => (Ce = v)],
  [() => be, (v) => (be = v)],
  [() => Za, (v) => (Za = v)],
  [() => yt, (v) => (yt = v)],
  [() => St, (v) => (St = v)],
  [() => Ne, (v) => (Ne = v)],
  [() => Pt, (v) => (Pt = v)],
  [() => rn, (v) => (rn = v)],
  [() => jt, (v) => (jt = v)],
  [() => We, (v) => (We = v)],
  [() => Ve, (v) => (Ve = v)],
  [() => ra, (v) => (ra = v)],
  [() => Ot, (v) => (Ot = v)],
  [() => tt, (v) => (tt = v)],
  [() => it, (v) => (it = v)],
];
var mcKRoots = () => [ee, ii, q, ln, Ue, me, xo, Lo, tr];
var mcKState = { at: 0, cur: {} };
var mcKCfgKeys = [
  "access_cfg",
  "kendali_db",
  "kendali_menu",
  "kendali_ops",
  "kendali_cols",
  "landing_cfg",
  "div_calendars",
  "notifcfg",
  "vol_cfg",
  "proj_tpl",
  "lp_ops",
  "acc_ops",
  "fin_rek",
];
function mcKReplace(a, b) {
  if (!a || !b || a === b) return;
  for (let [g, s] of mcKVar) g() === a && s(b);
  let seen = new Set(),
    w = (o) => {
      if (!o || typeof o != "object" || seen.has(o)) return;
      seen.add(o);
      for (let k of Object.keys(o)) {
        let v = o[k];
        typeof v == "string" ? v === a && (o[k] = b) : w(v);
      }
    };
  mcKRoots().forEach(w);
}
function mcKApplyMap(map) {
  let changed = !1,
    keys = new Set([...Object.keys(map || {}), ...Object.keys(mcKState.cur)]);
  for (let d of keys) {
    let t = (map && map[d] && map[d].id) || d,
      c = mcKState.cur[d] || d;
    c !== t && (mcKReplace(c, t), (mcKState.cur[d] = t), (changed = !0));
  }
  return (changed && Pa.clear(), changed);
}
async function mcKApply(e, force) {
  if (!e.MC_KV || (!force && Date.now() - mcKState.at < 3e4)) return;
  mcKState.at = Date.now();
  try {
    mcKApplyMap(await M(e, "kendali_db", {}));
    await mcAApply(e);
  } catch (i) {
    console.log("kendali apply gagal", String(i?.message || i).slice(0, 120));
  }
}
var mcKLow = (s) => String(s || "").trim().toLowerCase();
async function mcKOps(e) {
  let k = await M(e, "kendali_ops", { emails: [] }),
    env = String(e.OPERATOR_EMAILS || "") + "," + String(e.SUPER_ADMINS || ""),
    fromEnv = env.split(/[\s,;]+/).map(mcKLow).filter((s) => s.includes("@")),
    stored = (k.emails || []).map(mcKLow).filter((s) => s.includes("@"));
  return { list: [...new Set([...stored, ...fromEnv])], stored, fromEnv };
}
async function mcKIsOp(e, u) {
  if (!u) return !1;
  let { list } = await mcKOps(e);
  return list.includes(mcKLow(u.email));
}
async function mcKSnap(e, who, why) {
  let data = {};
  for (let k of mcKCfgKeys) {
    let v = await M(e, k, null);
    v !== null && (data[k] = v);
  }
  let list = await M(e, "kendali_snaps", []);
  return (
    list.unshift({ id: Date.now().toString(36), at: new Date().toISOString(), by: who, why, data }),
    await U(e, "kendali_snaps", list.slice(0, 15)),
    list[0].id
  );
}
async function mcKRestore(e, data) {
  for (let k of mcKCfgKeys)
    Object.prototype.hasOwnProperty.call(data, k) &&
      (data[k] === null ? await e.MC_KV.delete(k) : await U(e, k, data[k]));
  (Pa.clear(), await mcKApply(e, !0));
}
function mcKParseId(s) {
  s = String(s || "").trim();
  let u = s.split(/[?#]/)[0],
    all = u.match(/[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}|[0-9a-f]{32}/gi) || [];
  return all.length ? x(all[all.length - 1]) : "";
}
async function mcKInspect(n, id, kind) {
  try {
    if (kind === "page") {
      let p = await n.call("GET", `/pages/${x(id)}`);
      return { ok: !0, title: li(p) || "(tanpa judul)", cols: [], url: p.url || "", trashed: !!(p.in_trash || p.archived) };
    }
    let d = await n.call("GET", `/data_sources/${x(id)}`);
    return {
      ok: !0,
      title: li(d) || "(tanpa judul)",
      cols: Object.keys(d.properties || {}).sort(),
      url: `https://www.notion.so/${x(d.parent?.database_id || id).replace(/-/g, "")}`,
      trashed: !!(d.in_trash || d.archived),
    };
  } catch (i) {
    return {
      ok: !1,
      msg:
        i.status === 404
          ? "Tidak ditemukan atau belum dibagikan ke integrasi website (Notion → ••• → Connections)"
          : String(i.message || i).slice(0, 160),
    };
  }
}
async function mcKResolve(n, link, kind) {
  let id = mcKParseId(link);
  if (!id) return { error: "Link Notion tidak dikenali. Tempel link lengkap database/halaman dari Notion." };
  if (kind === "page") {
    let r = await mcKInspect(n, id, "page");
    return r.ok ? { id, info: r } : { error: r.msg };
  }
  try {
    let db = await n.call("GET", `/databases/${id}`),
      ds = db.data_sources || [];
    if (ds.length) {
      let r = await mcKInspect(n, ds[0].id, "ds");
      return r.ok
        ? { id: x(ds[0].id), info: r, multi: ds.length > 1 ? ds.map((d) => d.name).join(", ") : "" }
        : { error: r.msg };
    }
  } catch {}
  let r = await mcKInspect(n, id, "ds");
  return r.ok ? { id, info: r } : { error: r.msg };
}
async function mcKApi(a, e, l, f, n, g, w, adm) {
  let [, d, c2] = w,
    J2 = async () => a.json().catch(() => ({})),
    who = l.name || l.email,
    ops = await mcKOps(e);
  if (d === "claim" && a.method === "POST" && !adm) {
    if (ops.list.length) return V({ error: "Operator sudah ditentukan." }, 400);
    if (l.level !== "Koordinator") return V({ error: "Khusus Koordinator" }, 403);
    return (await U(e, "kendali_ops", { emails: [mcKLow(l.email)], by: who, at: new Date().toISOString() }), V({ ok: !0 }));
  }
  if (!adm && !ops.list.includes(mcKLow(l.email))) return V({ error: "Pusat Kendali khusus operator." }, 403);
  if (!adm && f.viewAs) return V({ error: "Kembali ke akun Anda sendiri dulu (matikan Lihat sebagai)." }, 403);
  if (!e.MC_KV) return V({ error: "Penyimpanan Cloudflare KV (MC_KV) belum terpasang." }, 500);
  await mcKApply(e, !0);
  if (d === "status" && a.method === "GET") {
    let nt = await mcKInspect(n, Pe, "ds"),
      over = await M(e, "kendali_db", {});
    return V({
      notion: { ok: nt.ok, msg: nt.msg || "", token: !!e.NOTION_TOKEN },
      google: {
        connected: await g.connected().catch(() => !1),
        account: (await M(e, "google_account", null))?.email || "",
      },
      kv: !0,
      secrets: {
        NOTION_TOKEN: !!e.NOTION_TOKEN,
        GOOGLE_CLIENT_ID: !!e.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_SECRET: !!e.GOOGLE_CLIENT_SECRET,
        SESSION_SECRET: !!e.SESSION_SECRET,
        PUBLIC_URL: !!e.PUBLIC_URL,
      },
      health: await M(e, "health", null),
      errors: ((await M(e, "errors", [])) || []).slice(0, 25),
      overrides: Object.keys(over || {}).length,
      menuOff: Object.values((await M(e, "kendali_menu", {})).items || {}).filter((v) => v.off).length,
      ops,
      version: "MCFITUR-9b",
    });
  }
  if (d === "refresh" && a.method === "POST") return (Pa.clear(), await mcKApply(e, !0), V({ ok: !0 }));
  if (d === "ops") {
    if (a.method === "PUT") {
      let b = await J2(),
        list = [...new Set((b.emails || []).map(mcKLow).filter((s) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)))].slice(0, 10);
      if (!adm && !list.length && !ops.fromEnv.length) return V({ error: "Minimal harus ada 1 operator." }, 400);
      if (!adm && !list.includes(mcKLow(l.email)) && !ops.fromEnv.includes(mcKLow(l.email)))
        return V({ error: "Email Anda sendiri tidak boleh dihapus dari daftar operator." }, 400);
      (await mcKSnap(e, who, "Ubah daftar operator"),
        await U(e, "kendali_ops", { emails: list, by: who, at: new Date().toISOString() }));
    }
    return V(await mcKOps(e));
  }
  if (d === "menu") {
    if (a.method === "PUT") {
      let b = await J2(),
        items = {};
      for (let [h, v] of Object.entries(b.items || {})) {
        if (!/^#\/[\w/-]{1,60}$/.test(h) || h === "#/kendali") continue;
        let o = {};
        (v.off && (o.off = !0),
          String(v.t || "").trim() && (o.t = String(v.t).trim().slice(0, 40)),
          String(v.ico || "").trim() && (o.ico = String(v.ico).trim().slice(0, 8)),
          Object.keys(o).length && (items[h] = o));
      }
      (await mcKSnap(e, who, "Ubah menu"),
        await U(e, "kendali_menu", { items, by: who, at: new Date().toISOString() }));
    }
    return V(await M(e, "kendali_menu", { items: {} }));
  }
  if (d === "db" && !c2 && a.method === "GET") {
    let over = await M(e, "kendali_db", {}),
      cols = await M(e, "kendali_cols", {});
    return V({
      items: mcKD.map(([id, name, group, label, kind]) => ({
        id,
        name,
        group,
        label,
        kind,
        current: over[id]?.id || id,
        override: over[id] || null,
        hasBase: !!cols[id],
      })),
    });
  }
  if (d === "db" && c2 === "check" && a.method === "POST") {
    let b = await J2(),
      over = await M(e, "kendali_db", {}),
      cols = await M(e, "kendali_cols", {}),
      dirty = !1,
      want = (b.ids || []).slice(0, 8),
      res = await Promise.all(
        want.map(async (id) => {
          let row = mcKD.find((z) => z[0] === id);
          if (!row) return { id, ok: !1, msg: "Tidak dikenal" };
          let cur = over[id]?.id || id,
            r = await mcKInspect(n, cur, row[4]),
            base = cols[id] || null,
            missing = r.ok && base && row[4] === "ds" ? base.filter((cn) => !r.cols.includes(cn)) : [];
          return (
            r.ok && !base && row[4] === "ds" && ((cols[id] = r.cols), (dirty = !0)),
            { id, ok: r.ok, msg: r.msg || "", title: r.title || "", count: (r.cols || []).length, missing, trashed: !!r.trashed, url: r.url || "" }
          );
        }),
      );
    return (dirty && (await U(e, "kendali_cols", cols)), V({ results: res }));
  }
  if (d === "db" && c2 === "baseline" && a.method === "POST") {
    let b = await J2(),
      row = mcKD.find((z) => z[0] === b.id);
    if (!row || row[4] !== "ds") return V({ error: "Database tidak dikenal" }, 400);
    let over = await M(e, "kendali_db", {}),
      r = await mcKInspect(n, over[b.id]?.id || b.id, "ds");
    if (!r.ok) return V({ error: r.msg }, 400);
    let cols = await M(e, "kendali_cols", {});
    return ((cols[b.id] = r.cols), await U(e, "kendali_cols", cols), V({ ok: !0, count: r.cols.length }));
  }
  if (d === "db" && c2 === "set" && a.method === "POST") {
    let b = await J2(),
      row = mcKD.find((z) => z[0] === b.id);
    if (!row) return V({ error: "Database tidak dikenal" }, 400);
    let r = await mcKResolve(n, b.link, row[4]);
    if (r.error) return V({ error: r.error }, 400);
    let over = await M(e, "kendali_db", {}),
      cols = await M(e, "kendali_cols", {}),
      base = cols[b.id];
    if (!base && row[4] === "ds") {
      let old = await mcKInspect(n, over[b.id]?.id || b.id, "ds");
      old.ok && ((base = old.cols), (cols[b.id] = base), await U(e, "kendali_cols", cols));
    }
    let missing = row[4] === "ds" && base ? base.filter((cn) => !r.info.cols.includes(cn)) : [];
    if (missing.length && !b.force)
      return V({ needConfirm: !0, missing, title: r.info.title, multi: r.multi || "" });
    return (
      await mcKSnap(e, who, `Ganti database "${row[1]}"`),
      r.id === b.id ? delete over[b.id] : (over[b.id] = { id: r.id, title: r.info.title, by: who, at: new Date().toISOString() }),
      await U(e, "kendali_db", over),
      await mcKApply(e, !0),
      V({ ok: !0, title: r.info.title, missing, multi: r.multi || "" })
    );
  }
  if (d === "db" && c2 === "reset" && a.method === "POST") {
    let b = await J2(),
      over = await M(e, "kendali_db", {});
    if (!over[b.id]) return V({ ok: !0 });
    let row = mcKD.find((z) => z[0] === b.id);
    return (
      await mcKSnap(e, who, `Kembalikan database "${row ? row[1] : b.id}" ke bawaan`),
      delete over[b.id],
      await U(e, "kendali_db", over),
      await mcKApply(e, !0),
      V({ ok: !0 })
    );
  }
  if (d === "backup" && !c2 && a.method === "GET") {
    let list = await M(e, "kendali_snaps", []);
    return V({ snaps: list.map((s) => ({ id: s.id, at: s.at, by: s.by, why: s.why, keys: Object.keys(s.data || {}) })), keys: mcKCfgKeys });
  }
  if (d === "backup" && c2 === "export" && a.method === "GET") {
    let data = {};
    for (let k of mcKCfgKeys) {
      let v = await M(e, k, null);
      v !== null && (data[k] = v);
    }
    return V({ app: "MIS Muamalah Circle", kind: "pengaturan", version: 1, at: new Date().toISOString(), by: who, data });
  }
  if (d === "backup" && c2 === "snap" && a.method === "POST") {
    let b = await J2();
    return V({ ok: !0, id: await mcKSnap(e, who, String(b.why || "Cadangan manual").slice(0, 80)) });
  }
  if (d === "backup" && c2 === "restore" && a.method === "POST") {
    let b = await J2(),
      data = null;
    if (b.snapId) data = ((await M(e, "kendali_snaps", [])).find((s) => s.id === b.snapId) || {}).data;
    else if (b.file && b.file.kind === "pengaturan" && b.file.data && typeof b.file.data == "object") data = b.file.data;
    if (!data) return V({ error: "Cadangan tidak ditemukan atau file tidak valid." }, 400);
    let clean = {};
    for (let k of mcKCfgKeys)
      k !== "kendali_snaps" && (clean[k] = Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null);
    if (adm ? !clean.kendali_ops : !clean.kendali_ops || !((clean.kendali_ops.emails || []).map(mcKLow).includes(mcKLow(l.email)) || ops.fromEnv.includes(mcKLow(l.email))))
      clean.kendali_ops = await M(e, "kendali_ops", { emails: adm ? [] : [mcKLow(l.email)] });
    return (await mcKSnap(e, who, "Sebelum memulihkan cadangan"), await mcKRestore(e, clean), V({ ok: !0, keys: Object.keys(clean) }));
  }
  return V({ error: "Alamat Pusat Kendali tidak ditemukan" }, 404);
}

// ===== MCFITUR-6b: Pusat Kendali mandiri di /admin (login PIN) =====
var mcAdminPage = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>Pusat Kendali \u00b7 Muamalah Circle</title>\n<link rel=\"icon\" href=\"/logo.png\">\n<style>\n:root{--g:#0D5C48;--g2:#0a4a3a;--bg:#F4F7F5;--card:#fff;--line:#E3EAE6;--tx:#16241F;--mu:#5B6B65;--warn:#B26508;--red:#B42318;--yel:#8f6a06}\n*{box-sizing:border-box}\nbody{margin:0;font:14px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;background:var(--bg);color:var(--tx)}\na{color:var(--g)}\nbutton,input,select,textarea{font:inherit}\n.hidden{display:none!important}\n/* login */\n#login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(160deg,#0D5C48,#0a3d31)}\n.lbox{background:#fff;border-radius:18px;padding:32px 28px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:center}\n.lbox img{width:64px;height:64px;border-radius:14px}\n.lbox h1{font-size:20px;margin:12px 0 4px}\n.lbox p{color:var(--mu);margin:0 0 18px;font-size:13px}\n.pin{width:100%;font-size:26px;letter-spacing:.4em;text-align:center;padding:12px;border:2px solid var(--line);border-radius:12px;outline:none}\n.pin:focus{border-color:var(--g)}\n.lerr{color:var(--red);font-size:13px;min-height:20px;margin:10px 0}\n/* layout */\nheader{background:var(--g);color:#fff;display:flex;align-items:center;gap:12px;padding:10px 18px;position:sticky;top:0;z-index:5}\nheader img{width:32px;height:32px;border-radius:8px}\nheader b{font-size:16px}\nheader .sp{flex:1}\nheader a,header button{color:#fff;background:rgba(255,255,255,.14);border:0;border-radius:8px;padding:6px 12px;text-decoration:none;cursor:pointer;font-size:13px}\n.wrap{display:flex;min-height:calc(100vh - 52px)}\nnav{width:230px;background:#fff;border-right:1px solid var(--line);padding:12px 8px;flex-shrink:0}\nnav .grp{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);padding:12px 10px 4px}\nnav a{display:block;padding:8px 10px;border-radius:8px;color:var(--tx);text-decoration:none}\nnav a.on{background:#E6F0EC;color:var(--g);font-weight:600}\nmain{flex:1;padding:22px;max-width:1150px;min-width:0}\nh1{font-size:22px;margin:0 0 4px}\n.lead{color:var(--mu);margin:0 0 16px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:16px}\n.card h3{margin:0;font-size:15px}\n.card-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px}\n.grid .card{margin:0}\ntable.t{width:100%;border-collapse:collapse}\n.t th,.t td{text-align:left;padding:8px;border-bottom:1px solid var(--line);vertical-align:top}\n.t th{font-size:12px;color:var(--mu);font-weight:600}\n.scroll{overflow-x:auto}\n.btn{background:#fff;border:1px solid #C9D6D0;border-radius:9px;padding:7px 14px;cursor:pointer;color:var(--tx)}\n.btn:hover{border-color:var(--g)}\n.btn-p{background:var(--g);border-color:var(--g);color:#fff}\n.btn-p:hover{background:var(--g2)}\n.btn-s{padding:4px 10px;font-size:12.5px}\n.btn[disabled]{opacity:.6;cursor:wait}\n.inp,textarea,select{width:100%;padding:8px 10px;border:1px solid #C9D6D0;border-radius:9px;background:#fff}\ntextarea{resize:vertical}\n.inp:focus,textarea:focus,select:focus{outline:2px solid #BFE0D3;border-color:var(--g)}\nlabel.f{display:block;margin:10px 0 4px;font-weight:600;font-size:13px}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.row>*{flex:1;min-width:120px}\n.acts{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}\n.badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:600}\n.b-green{background:#E3F4EC;color:#0D6B4A}.b-red{background:#FDECEA;color:var(--red)}.b-yellow{background:#FFF4D6;color:var(--yel)}.b-gray{background:#EEF1F0;color:var(--mu)}\n.help{background:#F0F6F3;border-left:3px solid var(--g);padding:10px 12px;border-radius:0 10px 10px 0;color:#2b3d36;margin:0 0 12px;font-size:13px}\n.warn{background:#FFF7E8;border-left:3px solid var(--warn);padding:10px 12px;border-radius:0 10px 10px 0;margin:10px 0;font-size:13px}\n.small{font-size:12.5px}.muted{color:var(--mu)}.faint{color:#8A9993}\n.empty{text-align:center;color:var(--mu);padding:24px}\n.sk{height:14px;background:linear-gradient(90deg,#eef2f0,#f7f9f8,#eef2f0);border-radius:6px;margin:10px 0;animation:sk 1.2s infinite}\n@keyframes sk{0%{opacity:.6}50%{opacity:1}100%{opacity:.6}}\ncode{background:#EEF1F0;padding:1px 5px;border-radius:5px;font-size:12px}\n#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#16241F;color:#fff;padding:10px 18px;border-radius:10px;z-index:50;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.2)}\n#toast.err{background:var(--red)}\n#modal{position:fixed;inset:0;background:rgba(10,30,24,.45);display:flex;align-items:flex-start;justify-content:center;padding:6vh 14px;z-index:40;overflow:auto}\n.mbox{background:#fff;border-radius:14px;max-width:620px;width:100%;padding:18px}\n.mbox h3{margin:0 0 10px}\n.sw{width:18px;height:18px;accent-color:var(--g)}\n.bar{display:flex;align-items:flex-end;gap:2px;height:90px;margin-top:8px}\n.bar div{flex:1;background:#8CC5B0;border-radius:3px 3px 0 0;min-height:2px}\n.mt{display:none}\n@media(max-width:820px){nav{position:fixed;left:-260px;top:52px;bottom:0;z-index:20;transition:left .2s;overflow:auto}nav.open{left:0;box-shadow:0 0 40px rgba(0,0,0,.2)}.mt{display:inline-block}main{padding:14px}}\n.fid{font:12px ui-monospace,Menlo,monospace;vertical-align:middle;margin-left:8px;padding:4px 10px;border-radius:999px;border:1px dashed #0e8a62;background:#f3faf6;color:#08553d;cursor:pointer}.fid:hover{background:#e2f3ea}\n</style>\n</head>\n<body>\n<div id=\"login\" class=\"hidden\">\n  <form class=\"lbox\" id=\"lform\" autocomplete=\"off\">\n    <img src=\"/logo.png\" alt=\"\">\n    <h1>Pusat Kendali</h1>\n    <p>Website MIS Muamalah Circle \u00b7 khusus admin</p>\n    <div id=\"lnote\"></div>\n    <input class=\"pin\" id=\"lpin\" type=\"password\" inputmode=\"numeric\" placeholder=\"\u2022\u2022\u2022\u2022\u2022\u2022\" autocomplete=\"current-password\" maxlength=\"64\" required>\n    <div class=\"lerr\" id=\"lerr\"></div>\n    <button class=\"btn btn-p\" style=\"width:100%;padding:11px\" id=\"lbtn\">Masuk</button>\n    <p style=\"margin:16px 0 0\"><a href=\"/\">\u2190 Kembali ke website</a></p>\n  </form>\n</div>\n<div id=\"app\" class=\"hidden\">\n  <header>\n    <button class=\"mt\" id=\"mt\">\u2630</button>\n    <img src=\"/logo.png\" alt=\"\"><b>Pusat Kendali</b><span class=\"small\" style=\"opacity:.8\">Muamalah Circle</span>\n    <span class=\"sp\"></span>\n    <a href=\"/\" target=\"_blank\" rel=\"noopener\">Buka website \u2197</a>\n    <button id=\"logout\">Keluar</button>\n  </header>\n  <div class=\"wrap\">\n    <nav id=\"nav\"></nav>\n    <main id=\"view\"></main>\n  </div>\n</div>\n<div id=\"toast\" class=\"hidden\"></div>\n<div id=\"modal\" class=\"hidden\"><div class=\"mbox\" id=\"mbox\"></div></div>\n<script>\n\"use strict\";\nconst FID={\"kondisi\": \"X01\", \"menu\": \"X02\", \"database\": \"X03\", \"cadangan\": \"X04\", \"pengguna\": \"X05\", \"akses\": \"X06\", \"divisi\": \"X07\", \"landing\": \"X08\", \"otomatis\": \"X09\", \"log\": \"X10\", \"statistik\": \"X11\", \"keamanan\": \"X12\", \"sambutan\": \"X13\"},HFID={\"#/\": \"U01\", \"#/kerja\": \"U02\", \"#/monitoring\": \"U03\", \"#/struktur\": \"U04\", \"#/leaderboard\": \"U05\", \"#/ringkasan\": \"U06\", \"#/divisi/admin-komunitas\": \"D01\", \"#/divisi/finance\": \"D02\", \"#/divisi/program\": \"D03\", \"#/divisi/media\": \"D04\", \"#/divisi/komunitas\": \"D05\", \"#/divisi/multimedia\": \"D06\", \"#/keuangan\": \"K01\", \"#/volunteer\": \"K02\", \"#/proyek\": \"K03\", \"#/repliz\": \"K04\", \"#/kegiatan\": \"K05\", \"#/akun\": \"A01\", \"#/pengajuan\": \"A02\", \"#/rapat\": \"A03\", \"#/laporan\": \"A04\", \"#/landing-admin\": \"A05\", \"#/pendaftaran\": \"A06\", \"#/hak-akses\": \"A07\", \"#/lihat-sebagai\": \"A08\", \"#/statistik\": \"A09\", \"#/kendali\": \"A10\", \"#/data\": \"F01\", \"#/sop\": \"F02\", \"#/workspace\": \"F03\", \"#/db\": \"F04\", \"#/page\": \"F05\", \"#/panduan\": \"B01\", \"#/akses-request\": \"B02\", \"#/feedback\": \"B03\", \"#/riwayat\": \"B04\", \"#/pengaturan\": \"B05\", \"#/v\": \"R01\", \"#/v/kerja\": \"R02\", \"#/v/project\": \"R03\", \"#/v/struktur\": \"R04\", \"#/v/laporan\": \"R05\", \"#/v/sop\": \"R06\", \"#/v/drive\": \"R07\", \"#/v/panduan\": \"R08\"};\nconst TABS=[\n [\"Tahap 1 \u00b7 Sistem\",[[\"kondisi\",\"\ud83e\ude7a\",\"Kondisi Sistem\"],[\"menu\",\"\ud83e\udded\",\"Menu & Fitur\"],[\"database\",\"\ud83d\uddc3\ufe0f\",\"Database\"],[\"cadangan\",\"\ud83d\udcbe\",\"Cadangan\"]]],\n [\"Tahap 2 \u00b7 Orang & Konten\",[[\"pengguna\",\"\ud83d\udc65\",\"Pengguna\"],[\"akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"divisi\",\"\ud83c\udfe2\",\"Divisi\"],[\"landing\",\"\ud83c\udf10\",\"Landing Page\"],[\"sambutan\",\"\ud83d\udcdc\",\"Sambutan, Visi & Misi\"]]],\n [\"Tahap 3 \u00b7 Otomatis & Laporan\",[[\"otomatis\",\"\u23f0\",\"Email & Pengingat\"],[\"log\",\"\ud83d\udcdc\",\"Log Aktivitas\"],[\"statistik\",\"\ud83d\udcc8\",\"Statistik\"]]],\n [\"Akun\",[[\"keamanan\",\"\ud83d\udd11\",\"Keamanan & PIN\"]]]\n];\nconst KEYNAME={access_cfg:\"Hak akses menu\",kendali_db:\"Pengalihan database\",kendali_menu:\"Menu\",kendali_ops:\"Daftar operator\",kendali_cols:\"Patokan kolom\",landing_cfg:\"Landing page\",div_calendars:\"Kalender divisi\",notifcfg:\"Notifikasi\",vol_cfg:\"Pengaturan volunteer\",proj_tpl:\"Template proyek\",lp_ops:\"Operator landing page\",acc_ops:\"Operator akun komunitas\",fin_rek:\"Rekening keuangan\",admin_div:\"Data divisi\",admin_remind:\"Email & pengingat\"};\nconst $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst help=h=>`<div class=\"help\">${h}</div>`;\nconst sk=(n=3)=>Array.from({length:n},()=>'<div class=\"sk\"></div>').join(\"\");\nconst fmt=d=>{if(!d)return\"\";const x=new Date(d);return isNaN(x)?String(d):x.toLocaleString(\"id-ID\",{day:\"numeric\",month:\"short\",year:\"numeric\",hour:\"2-digit\",minute:\"2-digit\"})};\nconst today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);\nlet tt;function toast(m,err){const t=$(\"#toast\");t.textContent=m;t.className=err?\"err\":\"\";clearTimeout(tt);tt=setTimeout(()=>t.className=\"hidden\",3800)}\nfunction busy(b,on,label){if(!b)return;if(on){b.dataset.l=b.textContent;b.disabled=!0;b.textContent=label||\"Menyimpan\u2026\"}else{b.disabled=!1;b.dataset.l&&(b.textContent=b.dataset.l)}}\nfunction modal(title,html){$(\"#mbox\").innerHTML=`<h3>${title}</h3>${html}`;$(\"#modal\").classList.remove(\"hidden\");$$(\"[data-close]\",$(\"#mbox\")).forEach(b=>b.onclick=closeModal);return $(\"#mbox\")}\nfunction closeModal(){$(\"#modal\").classList.add(\"hidden\")}\n$(\"#modal\").onclick=e=>{e.target.id===\"modal\"&&closeModal()};\nasync function api(path,{method=\"GET\",body}={}){\n  const r=await fetch(\"/api/admin/\"+path,{method,credentials:\"same-origin\",headers:{\"Content-Type\":\"application/json\",\"X-MC\":\"1\"},body:body?JSON.stringify(body):void 0,cache:\"no-store\"});\n  const j=await r.json().catch(()=>({}));\n  if(r.status===401&&j.login){showLogin();throw new Error(j.error)}\n  if(!r.ok||j.error)throw new Error(j.error||(\"Gagal (\"+r.status+\")\"));\n  return j;\n}\nconst K=p=>api(\"k/\"+p), KP=(p,body,method=\"POST\")=>api(\"k/\"+p,{method,body});\n/* ---------- login ---------- */\nasync function boot(){\n  let s={};try{s=await api(\"session\")}catch(e){}\n  if(s.ok)return showApp();\n  showLogin(s);\n}\nfunction showLogin(s){\n  $(\"#app\").classList.add(\"hidden\");$(\"#login\").classList.remove(\"hidden\");\n  if(s&&s.configured===false)$(\"#lnote\").innerHTML=`<div class=\"warn\" style=\"text-align:left\">PIN admin belum dipasang. Minta pengelola Cloudflare menambahkan rahasia <code>ADMIN_PIN</code> (minimal 6 angka/huruf) di Worker website.</div>`;\n  setTimeout(()=>$(\"#lpin\").focus(),50);\n}\n$(\"#lform\").onsubmit=async e=>{e.preventDefault();const b=$(\"#lbtn\");busy(b,!0,\"Memeriksa\u2026\");$(\"#lerr\").textContent=\"\";\n  try{await api(\"login\",{method:\"POST\",body:{pin:$(\"#lpin\").value}});$(\"#lpin\").value=\"\";showApp()}catch(x){$(\"#lerr\").textContent=x.message}busy(b,!1)};\n$(\"#logout\").onclick=async()=>{try{await api(\"logout\",{method:\"POST\",body:{}})}catch{}location.reload()};\n$(\"#mt\").onclick=()=>$(\"#nav\").classList.toggle(\"open\");\nfunction showApp(){$(\"#login\").classList.add(\"hidden\");$(\"#app\").classList.remove(\"hidden\");route()}\nwindow.addEventListener(\"hashchange\",route);\n/* ---------- router ---------- */\nfunction hashParts(){const h=location.hash.replace(/^#\\/?/,\"\");const [p,qs]=h.split(\"?\");return{tab:p||\"kondisi\",q:new URLSearchParams(qs||\"\")}}\nasync function route(){\n  if($(\"#app\").classList.contains(\"hidden\"))return;\n  const {tab,q}=hashParts();\n  $(\"#nav\").innerHTML=TABS.map(([g,items])=>`<div class=\"grp\">${esc(g)}</div>`+items.map(([k,i,t])=>`<a href=\"#${k}\" class=\"${k===tab?\"on\":\"\"}\">${i} ${esc(t)}</a>`).join(\"\")).join(\"\");\n  $(\"#nav\").classList.remove(\"open\");\n  const v=$(\"#view\"),f=PAGES[tab]||PAGES.kondisi;\n  const meta=TABS.flatMap(x=>x[1]).find(x=>x[0]===tab)||TABS[0][1][0];\n  v.innerHTML=`<h1>${meta[1]} ${esc(meta[2])} <button type=\"button\" class=\"fid\" id=\"fid\" title=\"ID fitur halaman ini. Klik untuk menyalin ID + link, lalu tempel saat meminta revisi/perbaikan.\">\ud83d\udd17 MC-${FID[meta[0]]||\"X00\"}</button></h1><p class=\"lead\">${esc(LEADS[meta[0]]||\"\")}</p><div id=\"pg\">${sk(4)}</div>`;\n  $(\"#fid\").onclick=()=>{const t=\"[MC-\"+(FID[meta[0]]||\"X00\")+\"] Admin \u00b7 \"+meta[2]+\"\\n\"+location.origin+\"/admin#\"+meta[0];navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast(\"ID & link fitur disalin \u2713\")).catch(()=>prompt(\"Salin teks ini:\",t)):prompt(\"Salin teks ini:\",t)};\n  try{await f($(\"#pg\"),q)}catch(e){$(\"#pg\").innerHTML=`<div class=\"card warn\">\u26a0\ufe0f ${esc(e.message)} <button class=\"btn btn-s\" onclick=\"route()\">Coba lagi</button></div>`}\n}\nconst LEADS={\n sambutan:\"Pop-up kata sambutan, visi, dan misi yang muncul di Beranda dashboard untuk semua pengurus.\",\n kondisi:\"Cek apakah semua sambungan website sehat, dan lihat error terakhir.\",\n menu:\"Nyalakan/matikan menu, ganti nama dan ikon menu di website.\",\n database:\"Daftar semua database & halaman Notion yang dipakai website. Cek kesehatan atau alihkan ke database lain.\",\n cadangan:\"Setiap perubahan pengaturan otomatis dicadangkan. Pulihkan kapan saja, atau simpan ke file.\",\n pengguna:\"Tambah, ubah, aktifkan atau nonaktifkan anggota yang boleh masuk website (database Akses Website).\",\n akses:\"Atur menu mana yang boleh dibuka oleh setiap peran. Koordinator selalu bisa membuka semua menu.\",\n divisi:\"Ubah nama tampilan, ikon, dan folder Google Drive tiap divisi.\",\n landing:\"Ubah isi halaman depan website (muamalahcircle.my.id) tanpa kode.\",\n otomatis:\"Atur email otomatis, pengingat deadline, jam check-in, dan mode notifikasi.\",\n log:\"Catatan siapa melakukan apa di Pusat Kendali, error website, dan riwayat aktivitas anggota.\",\n statistik:\"Seberapa sering website dan tiap fitur dipakai anggota.\",\n keamanan:\"Ganti PIN admin dan atur operator Pusat Kendali di dalam dashboard.\"\n};\nconst PAGES={};\n/* ---------- TAHAP 1 ---------- */\nPAGES.kondisi=async el=>{\n  const e=await K(\"status\");\n  const ok=(t,n)=>`<span class=\"badge ${t?\"b-green\":\"b-red\"}\">${t?\"\u2713 \"+(n||\"Baik\"):\"\u2715 Bermasalah\"}</span>`;\n  el.innerHTML=`<div class=\"grid\">\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udd0c Sambungan</h3><button class=\"btn btn-s\" id=\"ref\">\ud83d\udd04 Segarkan data website</button></div>\n   <table class=\"t\"><tbody>\n   <tr><td>Notion</td><td>${ok(e.notion.ok,\"Tersambung\")}${e.notion.msg?`<div class=\"small muted\">${esc(e.notion.msg)}</div>`:\"\"}</td></tr>\n   <tr><td>Google (Drive, Kalender, Gmail)</td><td>${ok(e.google.connected,\"Tersambung\")}${e.google.account?`<div class=\"small muted\">${esc(e.google.account)}</div>`:\"\"}</td></tr>\n   <tr><td>Penyimpanan Cloudflare (KV)</td><td>${ok(e.kv,\"Aktif\")}</td></tr>\n   ${Object.entries(e.secrets).map(([k,v])=>`<tr><td class=\"small\">Rahasia <code>${esc(k)}</code></td><td>${v?ok(!0,\"Terpasang\"):'<span class=\"badge b-yellow\">Belum dipasang</span>'}</td></tr>`).join(\"\")}\n   </tbody></table>${help(\"<b>Segarkan data website</b> mengosongkan ingatan sementara website, supaya data terbaru dari Notion langsung terbaca. Aman ditekan kapan saja.\")}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udccb Ringkasan pengaturan</h3></div><table class=\"t\"><tbody>\n   <tr><td>Database yang dialihkan</td><td><b>${e.overrides}</b> <a class=\"small\" href=\"#database\">atur \u2192</a></td></tr>\n   <tr><td>Menu yang dinonaktifkan</td><td><b>${e.menuOff}</b> <a class=\"small\" href=\"#menu\">atur \u2192</a></td></tr>\n   <tr><td>Versi fitur</td><td>${esc(e.version)}</td></tr></tbody></table></div>\n  <div class=\"card\" style=\"grid-column:1/-1\"><div class=\"card-h\"><h3>\u26a0\ufe0f Error terakhir</h3></div>${e.errors.length?`<div style=\"max-height:320px;overflow:auto\"><table class=\"t\"><tbody>${e.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t||\"\"))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||x.error||JSON.stringify(x)).slice(0,240))}</div></td></tr>`).join(\"\")}</tbody></table></div>`:'<div class=\"empty small\">Tidak ada error tercatat \ud83c\udf89</div>'}</div></div>`;\n  $(\"#ref\").onclick=async ev=>{busy(ev.target,!0,\"Menyegarkan\u2026\");try{await KP(\"refresh\",{});toast(\"Data website disegarkan \u2713\")}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n};\nlet DIVS=null;async function divs(){return DIVS||(DIVS=(await api(\"div\")).items)}\nfunction menuCatalog(){const a=[[\"Utama\",\"#/\",\"\ud83c\udfe0\",\"Beranda\"],[\"Utama\",\"#/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Saya\"],[\"Utama\",\"#/monitoring\",\"\ud83d\udcca\",\"Monitoring Divisi\"],[\"Utama\",\"#/struktur\",\"\ud83e\udec2\",\"Struktur Komunitas\"],[\"Utama\",\"#/leaderboard\",\"\ud83c\udfc6\",\"Rapot & Apresiasi\"],[\"Utama\",\"#/ringkasan\",\"\ud83d\udcca\",\"Ringkasan Bulanan\"]];\n for(const d of DIVS||[])a.push([\"Divisi\",\"#/divisi/\"+d.key,d.over.icon||d.base.icon,d.over.name||d.base.name]);\n a.push([\"Kegiatan & Keuangan\",\"#/keuangan\",\"\ud83d\udcb0\",\"Keuangan\"],[\"Kegiatan & Keuangan\",\"#/volunteer\",\"\ud83d\ude4b\",\"Proyek Relawan\"],[\"Kegiatan & Keuangan\",\"#/proyek\",\"\ud83d\udcc1\",\"Proyek\"],[\"Kegiatan & Keuangan\",\"#/repliz\",\"\ud83d\udce3\",\"Repliz \u00b7 Media Sosial\"],[\"Administrasi\",\"#/akun\",\"\ud83d\udd10\",\"Request Akun\"],[\"Administrasi\",\"#/pengajuan\",\"\ud83d\udcd1\",\"Pengajuan\"],[\"Administrasi\",\"#/rapat\",\"\ud83d\udcc5\",\"Rapat & Agenda\"],[\"Administrasi\",\"#/laporan\",\"\ud83d\udcdd\",\"Laporan\"],[\"Administrasi\",\"#/landing-admin\",\"\ud83c\udf10\",\"Kelola Landing Page\"],[\"Administrasi\",\"#/pendaftaran\",\"\ud83d\ude4b\",\"Pendaftaran Anggota\"],[\"Administrasi\",\"#/hak-akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"Administrasi\",\"#/lihat-sebagai\",\"\ud83d\udc40\",\"Lihat sebagai\"],[\"Administrasi\",\"#/statistik\",\"\ud83d\udcc8\",\"Statistik Penggunaan\"],[\"Data & File\",\"#/data\",\"\ud83d\uddc2\ufe0f\",\"Pusat Data\"],[\"Data & File\",\"#/sop\",\"\ud83d\udcd0\",\"SOP & Panduan\"],[\"Data & File\",\"#/workspace\",\"\ud83d\udcc1\",\"Google Drive\"],[\"Bantuan\",\"#/panduan\",\"\ud83d\udcd8\",\"Panduan\"],[\"Bantuan\",\"#/akses-request\",\"\ud83d\udd10\",\"Permintaan / Pengajuan Akses\"],[\"Bantuan\",\"#/feedback\",\"\ud83d\udcac\",\"Feedback Website\"],[\"Bantuan\",\"#/riwayat\",\"\ud83d\udd75\ufe0f\",\"Riwayat Aktivitas\"],[\"Bantuan\",\"#/pengaturan\",\"\u2699\ufe0f\",\"Pengaturan\"],[\"Ruang Relawan\",\"#/v\",\"\ud83c\udfe0\",\"Dashboard Relawan\"],[\"Ruang Relawan\",\"#/v/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Relawan\"],[\"Ruang Relawan\",\"#/v/project\",\"\ud83d\udcbc\",\"Project Relawan\"],[\"Ruang Relawan\",\"#/v/struktur\",\"\ud83e\udec2\",\"Struktur Relawan\"],[\"Ruang Relawan\",\"#/v/laporan\",\"\ud83d\udcdd\",\"Laporan Relawan\"],[\"Ruang Relawan\",\"#/v/sop\",\"\ud83d\udcd0\",\"SOP & Panduan Kerja\"],[\"Ruang Relawan\",\"#/v/drive\",\"\ud83d\udcc1\",\"Google Drive Project\"],[\"Ruang Relawan\",\"#/v/panduan\",\"\ud83d\udcd8\",\"Panduan Pengisian\"]);return a}\nPAGES.menu=async el=>{\n  await divs();const cur=(await K(\"menu\")).items||{},cat=menuCatalog();let g=\"\";\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Aktif</b>: kalau dimatikan, menu hilang untuk semua anggota dan halamannya tidak bisa dibuka. Fiturnya tidak dihapus \u2014 nyalakan lagi untuk mengembalikan. <b>Nama</b> dan <b>Ikon</b>: kosongkan untuk memakai bawaan. Siapa boleh melihat menu per peran diatur di tab <a href='#akses'>Hak Akses Menu</a>.\")}\n  <form id=\"mf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th><th style=\"width:60px\">Aktif</th><th>Nama di menu</th><th style=\"width:90px\">Ikon</th></tr></thead><tbody>\n  ${cat.map(([gr,h,ico,t])=>{const d=cur[h]||{},head=gr!==g?`<tr><td colspan=\"4\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(gr)}</b></td></tr>`:\"\";g=gr;return head+`<tr data-h=\"${esc(h)}\"><td>${esc(ico)} ${esc(t)}<div class=\"small faint\">${HFID[h]?\"<b>MC-\"+HFID[h]+\"</b> \u00b7 \":\"\"}${esc(h)}</div></td><td><input class=\"sw\" type=\"checkbox\" data-on ${d.off?\"\":\"checked\"} ${h===\"#/\"?\"disabled\":\"\"}></td><td><input class=\"inp\" data-t maxlength=\"40\" placeholder=\"${esc(t)}\" value=\"${esc(d.t||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(ico)}\" value=\"${esc(d.ico||\"\")}\"></td></tr>`}).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"mreset\">Kembalikan semua ke bawaan</button><button class=\"btn btn-p\">Simpan menu</button></div></form></div>`;\n  const save=async items=>{await KP(\"menu\",{items},\"PUT\");toast(\"Menu disimpan \u2713 Berlaku saat anggota memuat ulang website.\")};\n  $(\"#mf\").onsubmit=async e=>{e.preventDefault();const items={};$$(\"tr[data-h]\",e.target).forEach(r=>{const off=!$(\"[data-on]\",r).checked,t=$(\"[data-t]\",r).value.trim(),ico=$(\"[data-i]\",r).value.trim();(off||t||ico)&&(items[r.dataset.h]={off,t,ico})});const b=$(\".btn-p\",e.target);busy(b,!0);try{await save(items)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#mreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua menu ke nama, ikon, dan status bawaan?\"))return;busy(e.target,!0);try{await save({});route()}catch(x){toast(x.message,1)}busy(e.target,!1)};\n};\nPAGES.database=async(el,q)=>{\n  const all=(await K(\"db\")).items,g=q.get(\"g\")||\"\",groups=[...new Set(all.map(i=>i.group))],list=all.filter(i=>!g||i.group===g);\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Cek kesehatan</b> memastikan database masih ada dan kolomnya lengkap. <b>Ganti</b> mengalihkan fitur ke database lain cukup dengan menempel link Notion. Database baru harus punya nama kolom yang sama dan sudah dibagikan ke integrasi website (Notion \u2192 \u2022\u2022\u2022 \u2192 Connections).\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"dg\" style=\"max-width:300px\"><option value=\"\">Semua kelompok (${all.length})</option>${groups.map(x=>`<option ${x===g?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\")}</select><button class=\"btn btn-p btn-s\" id=\"dcheck\" style=\"flex:0\">\ud83e\ude7a Cek kesehatan ${list.length} item</button><span class=\"small muted\">\ud83d\udd34 inti \u00b7 \ud83d\udfe1 terhubung \u00b7 \ud83d\udfe2 mandiri \u00b7 \ud83d\udcc4 halaman</span></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Kelompok</th><th>Kesehatan</th><th></th></tr></thead><tbody>\n  ${list.map(i=>`<tr data-id=\"${esc(i.id)}\"><td>${i.label} <b>${esc(i.name)}</b>${i.override?`<div class=\"small\"><span class=\"badge b-yellow\">Dialihkan</span> ke <b>${esc(i.override.title||i.override.id)}</b> <span class=\"faint\">oleh ${esc(i.override.by||\"\")}</span></div>`:\"\"}</td><td class=\"small\">${esc(i.group)}</td><td class=\"small\" data-hs><span class=\"faint\">belum dicek</span></td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-set>Ganti</button>${i.override?' <button class=\"btn btn-s\" data-reset>Bawaan</button>':\"\"}${i.kind===\"ds\"?' <button class=\"btn btn-s\" data-base title=\"Simpan daftar kolom saat ini sebagai patokan\">Patokan</button>':\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div></div>`;\n  $(\"#dg\").onchange=e=>location.hash=\"#database\"+(e.target.value?\"?g=\"+encodeURIComponent(e.target.value):\"\");\n  $(\"#dcheck\").onclick=async e=>{busy(e.target,!0,\"Mengecek\u2026\");const ids=list.map(i=>i.id);for(let s=0;s<ids.length;s+=8){const part=ids.slice(s,s+8);const res=await KP(\"db/check\",{ids:part}).catch(x=>({results:part.map(id=>({id,ok:!1,msg:x.message}))}));for(const p of res.results){const c=$(`tr[data-id=\"${p.id}\"] [data-hs]`,el);c&&(c.innerHTML=p.ok?`${p.trashed?'<span class=\"badge b-red\">Ada di Trash</span>':p.missing.length?`<span class=\"badge b-yellow\">Kolom hilang: ${esc(p.missing.join(\", \"))}</span>`:'<span class=\"badge b-green\">\u2713 Sehat</span>'} <span class=\"faint\">${esc(p.title)}${p.count?` \u00b7 ${p.count} kolom`:\"\"}</span>${p.url?` <a href=\"${esc(p.url)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}`:`<span class=\"badge b-red\">\u2715 ${esc(p.msg)}</span>`)}}busy(e.target,!1)};\n  $$(\"[data-set]\",el).forEach(b=>b.onclick=()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id),m=modal(`Ganti ${it.kind===\"ds\"?\"database\":\"halaman\"} \u00b7 ${esc(it.name)}`,`<form id=\"sf\">${help(`Tempel link ${it.kind===\"ds\"?\"database\":\"halaman\"} Notion yang baru. Semua fitur yang tadinya memakai <b>${esc(it.name)}</b> akan memakai yang baru. Pengaturan lama otomatis dicadangkan.`)}<label class=\"f\">Link Notion baru</label><input class=\"inp\" name=\"link\" required placeholder=\"https://www.notion.so/...\"><div id=\"sw\"></div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Ganti</button></div></form>`);let force=!1;\n   $(\"#sf\",m).onsubmit=async e=>{e.preventDefault();const bb=$(\".btn-p\",e.target);busy(bb,!0,\"Memeriksa\u2026\");try{const r=await KP(\"db/set\",{id:it.id,link:e.target.elements.link.value,force});if(r.needConfirm){force=!0;$(\"#sw\",m).innerHTML=`<div class=\"warn\">\u26a0\ufe0f Database <b>${esc(r.title)}</b> tidak punya kolom: <b>${esc(r.missing.join(\", \"))}</b>. Fitur yang memakai kolom itu bisa error. Tambahkan dulu kolomnya di Notion, atau klik <b>Tetap ganti</b> kalau yakin.</div>`;busy(bb,!1);bb.textContent=\"Tetap ganti\";return}closeModal();toast(`Dialihkan ke \"${r.title}\" \u2713`);route()}catch(x){busy(bb,!1);toast(x.message,1)}}});\n  $$(\"[data-reset]\",el).forEach(b=>b.onclick=async()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id);if(!confirm(`Kembalikan \"${it.name}\" ke database bawaan?`))return;busy(b,!0);try{await KP(\"db/reset\",{id:it.id});toast(\"Dikembalikan ke bawaan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n  $$(\"[data-base]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0);try{const r=await KP(\"db/baseline\",{id:b.closest(\"tr\").dataset.id});toast(`Patokan disimpan: ${r.count} kolom \u2713`)}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.cadangan=async el=>{\n  const e=await K(\"backup\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcbe Cadangan otomatis</h3><button class=\"btn btn-s\" id=\"snap\">\uff0b Buat cadangan sekarang</button></div>${help(\"Setiap kali pengaturan diubah, kondisi sebelumnya otomatis disimpan di sini (15 terakhir). Klik <b>Pulihkan</b> untuk kembali ke kondisi itu.\")}\n  ${e.snaps.length?`<table class=\"t\"><tbody>${e.snaps.map(s=>`<tr><td class=\"small\" style=\"white-space:nowrap\">${esc(fmt(s.at))}</td><td class=\"small\"><b>${esc(s.why||\"\")}</b><div class=\"faint\">oleh ${esc(s.by||\"\")}</div></td><td><button class=\"btn btn-s\" data-rs=\"${esc(s.id)}\">Pulihkan</button></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty small\">Belum ada cadangan.</div>'}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udce6 Simpan ke file</h3></div>${help(\"Unduh semua pengaturan website ke satu file, lalu simpan di Google Drive. Kalau perlu, unggah lagi di sini untuk memulihkan. Isi database Notion tidak ikut, hanya pengaturan. PIN admin tidak ikut.\")}\n  <button class=\"btn btn-p\" id=\"exp\">\u2b07\ufe0f Unduh file pengaturan</button><hr style=\"border:0;border-top:1px solid var(--line);margin:16px 0\"><label class=\"f\">Pulihkan dari file</label><input type=\"file\" id=\"file\" accept=\".json,application/json\"><div class=\"small muted\" style=\"margin-top:8px\">Yang tersimpan: ${e.keys.map(k=>esc(KEYNAME[k]||k)).join(\", \")}</div></div></div>`;\n  const restore=async body=>{if(!confirm(\"Pulihkan pengaturan? Pengaturan sekarang akan dicadangkan dulu.\"))return;try{await KP(\"backup/restore\",body);DIVS=null;toast(\"Pengaturan dipulihkan \u2713\");route()}catch(x){toast(x.message,1)}};\n  $$(\"[data-rs]\",el).forEach(b=>b.onclick=()=>restore({snapId:b.dataset.rs}));\n  $(\"#snap\").onclick=async ev=>{busy(ev.target,!0);try{await KP(\"backup/snap\",{why:\"Cadangan manual\"});toast(\"Cadangan dibuat \u2713\");route()}catch(x){busy(ev.target,!1);toast(x.message,1)}};\n  $(\"#exp\").onclick=async ev=>{busy(ev.target,!0,\"Menyiapkan\u2026\");try{const d=await K(\"backup/export\"),bl=new Blob([JSON.stringify(d,null,2)],{type:\"application/json\"}),a=document.createElement(\"a\");a.href=URL.createObjectURL(bl);a.download=`pengaturan-website-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n  $(\"#file\").onchange=async ev=>{const f=ev.target.files[0];if(!f)return;let d;try{d=JSON.parse(await f.text())}catch{return toast(\"File tidak bisa dibaca. Pastikan ini file pengaturan dari website.\",1)}await restore({file:d});ev.target.value=\"\"};\n};\n/* ---------- TAHAP 2 ---------- */\nPAGES.pengguna=async(el,q)=>{\n  const d=await api(\"users\"),f=q.get(\"f\")||\"aktif\",s=(q.get(\"s\")||\"\").toLowerCase();\n  let list=d.members.filter(m=>f===\"semua\"||(f===\"aktif\"?m.active:!m.active)).filter(m=>!s||(m.name+\" \"+m.email+\" \"+m.divisi+\" \"+m.level).toLowerCase().includes(s));\n  list.sort((a,b)=>String(a.divisi).localeCompare(String(b.divisi))||String(a.name).localeCompare(String(b.name)));\n  const cnt=k=>d.members.filter(m=>k===\"semua\"||(k===\"aktif\"?m.active:!m.active)).length;\n  el.innerHTML=`<div class=\"card\">${help(\"Data ini langsung tersimpan di database Notion <b>Akses Website</b>. Anggota yang <b>nonaktif</b> tidak bisa masuk website, tapi datanya tetap ada. Orang baru masuk memakai akun Google dengan email yang didaftarkan di sini.\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"uf\" style=\"max-width:200px\">${[[\"aktif\",\"Aktif\"],[\"nonaktif\",\"Nonaktif\"],[\"semua\",\"Semua\"]].map(([k,t])=>`<option value=\"${k}\" ${k===f?\"selected\":\"\"}>${t} (${cnt(k)})</option>`).join(\"\")}</select><input class=\"inp\" id=\"us\" placeholder=\"Cari nama, email, divisi\u2026\" value=\"${esc(s)}\"><button class=\"btn btn-p\" id=\"uadd\" style=\"flex:0;white-space:nowrap\">\uff0b Tambah anggota</button></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Level</th><th>Divisi</th><th>Status</th><th></th></tr></thead><tbody>\n  ${list.map(m=>`<tr><td><b>${esc(m.name)}</b><div class=\"small muted\">${esc(m.email)}</div>${m.jabatan?`<div class=\"small faint\">${esc(m.jabatan)}</div>`:\"\"}</td><td>${esc(m.level)}${(m.roles||[]).length?`<div class=\"small faint\">${esc(m.roles.join(\", \"))}</div>`:\"\"}</td><td class=\"small\">${esc(m.divisi)}</td><td>${m.active?'<span class=\"badge b-green\">Aktif</span>':'<span class=\"badge b-gray\">Nonaktif</span>'}</td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-ed=\"${esc(m.id)}\">Ubah</button> <button class=\"btn btn-s\" data-tg=\"${esc(m.id)}\">${m.active?\"Nonaktifkan\":\"Aktifkan\"}</button></td></tr>`).join(\"\")||'<tr><td colspan=\"5\" class=\"empty\">Tidak ada anggota.</td></tr>'}\n  </tbody></table></div></div>`;\n  const go=()=>location.hash=\"#pengguna?f=\"+$(\"#uf\").value+($(\"#us\").value?\"&s=\"+encodeURIComponent($(\"#us\").value):\"\");\n  $(\"#uf\").onchange=go;let t;$(\"#us\").oninput=()=>{clearTimeout(t);t=setTimeout(go,500)};\n  const opts=(arr,v)=>`<option value=\"\">\u2014</option>`+[...new Set([...arr,...(v&&!arr.includes(v)?[v]:[])])].map(x=>`<option ${x===v?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\");\n  const form=m=>{m=m||{active:!0,level:\"Staff\"};const md=modal(m.id?\"Ubah anggota\":\"Tambah anggota\",`<form id=\"uform\">\n   <label class=\"f\">Nama lengkap *</label><input class=\"inp\" name=\"Nama\" required value=\"${esc(m.name||\"\")}\">\n   <label class=\"f\">Email Google (untuk masuk website) *</label><input class=\"inp\" name=\"Email\" type=\"email\" required value=\"${esc(m.email||\"\")}\">\n   <div class=\"row\"><div><label class=\"f\">Level</label><select class=\"inp\" name=\"Level\">${opts(d.levels,m.level)}</select></div><div><label class=\"f\">Divisi</label><select class=\"inp\" name=\"Divisi\">${opts(d.divisions,m.divisi)}</select></div></div>\n   <label class=\"f\">Peran khusus</label><div class=\"row\" style=\"gap:14px\">${d.roles.map(r=>`<label class=\"small\" style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-role value=\"${esc(r)}\" ${(m.roles||[]).includes(r)?\"checked\":\"\"}> ${esc(r)}</label>`).join(\"\")||'<span class=\"small muted\">Tidak ada pilihan</span>'}</div>\n   <div class=\"row\"><div><label class=\"f\">Jabatan</label><input class=\"inp\" name=\"Jabatan\" value=\"${esc(m.jabatan||\"\")}\"></div><div><label class=\"f\">WhatsApp</label><input class=\"inp\" name=\"WhatsApp\" value=\"${esc(m.wa||\"\")}\"></div></div>\n   <label class=\"f\">Email akun Notion (kalau berbeda)</label><input class=\"inp\" name=\"Email Notion\" type=\"email\" value=\"${esc(m.notionEmail||\"\")}\">\n   <label class=\"f\">Jobdesk</label><textarea name=\"Jobdesk\" rows=\"2\">${esc(m.jobdesk||\"\")}</textarea>\n   <label class=\"small\" style=\"display:block;margin-top:10px\"><input type=\"checkbox\" class=\"sw\" name=\"Aktif\" ${m.active?\"checked\":\"\"}> Aktif (boleh masuk website)</label>\n   <div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Simpan</button></div></form>`);\n   $(\"#uform\",md).onsubmit=async e=>{e.preventDefault();const fm=e.target,v={};for(const k of[\"Nama\",\"Email\",\"Level\",\"Divisi\",\"Jabatan\",\"WhatsApp\",\"Email Notion\",\"Jobdesk\"])v[k]=fm.elements[k].value;v[\"Peran Khusus\"]=$$(\"[data-role]:checked\",fm).map(x=>x.value);v.Aktif=fm.elements.Aktif.checked;const b=$(\".btn-p\",fm);busy(b,!0);try{m.id?await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:v}}):await api(\"users\",{method:\"POST\",body:{values:v}});closeModal();toast(\"Data anggota disimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}}};\n  $(\"#uadd\").onclick=()=>form();\n  $$(\"[data-ed]\",el).forEach(b=>b.onclick=()=>form(d.members.find(m=>m.id===b.dataset.ed)));\n  $$(\"[data-tg]\",el).forEach(b=>b.onclick=async()=>{const m=d.members.find(x=>x.id===b.dataset.tg);if(!confirm(`${m.active?\"Nonaktifkan\":\"Aktifkan\"} ${m.name}?`))return;busy(b,!0);try{await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:{Aktif:!m.active}}});toast(\"Tersimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n};\nconst AK_CAT=[[\"Utama\",[[\"kerja\",\"Lembar Kerja Saya\"],[\"monitoring\",\"Monitoring Divisi\"],[\"struktur\",\"Struktur Komunitas (lihat)\"],[\"leaderboard\",\"Rapot & Apresiasi\"],[\"ringkasan\",\"Ringkasan Bulanan\"]]],[\"Divisi\",[[\"divisi\",\"Halaman divisi\"]]],[\"Data divisi (menu di dalam halaman divisi)\",[[\"divisi:todo\",\"To Do lama (dipindah ke Lembar Kerja)\"],[\"divisi:lintas\",\"Tugas lintas divisi\"],[\"divisi:konten\",\"Social Media Content (Media)\"],[\"divisi:db\",\"Jobdesk, Report & database divisi\"],[\"divisi:checkin\",\"Check-in tim\"],[\"divisi:notulensi\",\"Notulensi\"],[\"divisi:weekly\",\"Laporan Mingguan\"],[\"divisi:bulanan\",\"Laporan Bulanan\"],[\"divisi:berita\",\"Berita Acara\"],[\"divisi:agenda\",\"Kalender divisi\"],[\"divisi:files\",\"Google Drive divisi\"],[\"divisi:sop\",\"SOP divisi\"],[\"divisi:link\",\"Link Penting\"],[\"divisi:kegiatan\",\"Lembar kerja kegiatan\"],[\"divisi:page\",\"Halaman Notion divisi\"]]],[\"Kegiatan & Keuangan\",[[\"kegiatan\",\"Kegiatan\"],[\"keuangan\",\"Keuangan\"],[\"volunteer\",\"Proyek Relawan (menu pengurus)\"],[\"v\",\"Ruang Relawan\"],[\"proyek\",\"Proyek (internal, relawan, program)\"],[\"akun\",\"Request Akun\"],[\"repliz\",\"Repliz \u00b7 Media Sosial\"]]],[\"Administrasi\",[[\"pengajuan\",\"Pengajuan\"],[\"rapat\",\"Rapat & Agenda\"],[\"laporan\",\"Laporan\"],[\"landing-admin\",\"Kelola Landing Page\"]]],[\"Data & File\",[[\"data\",\"Pusat Data\"],[\"db\",\"Tabel database Notion\"],[\"page\",\"Halaman Notion\"],[\"sop\",\"SOP & Panduan\"],[\"workspace\",\"Google Drive\"]]],[\"Bantuan\",[[\"panduan\",\"Panduan website\"],[\"feedback\",\"Feedback Website\"]]]];\nconst AK_ROLES=[[\"PIC\",\"PIC Divisi\"],[\"Staff\",\"Staff Divisi\"],[\"Volunteer\",\"Volunteer\"],[\"Pembina\",\"Pembina\"],[\"Bendahara\",\"Bendahara\"]];\nconst AK_DEF={Volunteer:[\"monitoring\",\"struktur\",\"ringkasan\",\"divisi\",\"kajian\",\"kegiatan\",\"keuangan\",\"pengajuan\",\"rapat\",\"laporan\",\"data\",\"db\",\"page\",\"sop\",\"workspace\",\"landing-admin\"]};\nPAGES.akses=async el=>{\n  const a=await api(\"access\"),h=a.hide||{},hid=r=>[...(h[r]??AK_DEF[r]??[]),...(r===\"Staff\"&&(a.ver||0)<33?[\"volunteer\",\"v\"]:[])];\n  el.innerHTML=`<div class=\"card\">${help(\"Centang = menu tampil & bisa dibuka oleh peran itu. Koordinator selalu bisa membuka semua menu. Pengecualian <b>per orang</b> tetap diatur dari dashboard (menu Hak Akses Menu \u2192 per orang). Perubahan berlaku saat anggota memuat ulang website.\")}\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th>${AK_ROLES.map(([,t])=>`<th style=\"text-align:center\">${t}</th>`).join(\"\")}</tr></thead><tbody>\n  ${AK_CAT.map(([c,items])=>`<tr><td colspan=\"${AK_ROLES.length+1}\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(c)}</b></td></tr>`+items.map(([k,t])=>`<tr><td>${esc(t)}</td>${AK_ROLES.map(([r])=>`<td style=\"text-align:center\"><input type=\"checkbox\" class=\"sw\" data-r=\"${r}\" data-k=\"${esc(k)}\" ${hid(r).includes(k)?\"\":\"checked\"}></td>`).join(\"\")}</tr>`).join(\"\")).join(\"\")}\n  <tr><td class=\"small muted\">Hak Akses \u00b7 Lihat sebagai \u00b7 Statistik \u00b7 Pengaturan \u00b7 Riwayat Aktivitas</td>${AK_ROLES.map(()=>'<td style=\"text-align:center\" class=\"small faint\">Khusus Koordinator</td>').join(\"\")}</tr>\n  </tbody></table></div><div class=\"acts\"><button class=\"btn\" id=\"akdef\">Kembalikan bawaan</button><button class=\"btn btn-p\" id=\"aksave\">Simpan hak akses</button></div></div>`;\n  const save=async hide=>{await api(\"access\",{method:\"PUT\",body:{hide}});toast(\"Hak akses disimpan \u2713\")};\n  $(\"#aksave\").onclick=async e=>{const hide={};for(const[r]of AK_ROLES)hide[r]=$$(`input[data-r=\"${r}\"]`,el).filter(i=>!i.checked).map(i=>i.dataset.k);busy(e.target,!0);try{await save(hide)}catch(x){toast(x.message,1)}busy(e.target,!1)};\n  $(\"#akdef\").onclick=async e=>{if(!confirm(\"Kembalikan hak akses semua peran ke bawaan?\"))return;busy(e.target,!0);try{await save({Volunteer:AK_DEF.Volunteer});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\nPAGES.divisi=async el=>{\n  DIVS=null;const items=await divs();\n  el.innerHTML=`<div class=\"card\">${help(\"Kosongkan kolom untuk memakai bawaan. Mengganti <b>nama tampilan</b> tidak mengubah pilihan <b>Divisi</b> di Notion \u2014 data lama tetap terbaca. Folder Drive harus link <code>https://drive.google.com/\u2026</code>. Menambah divisi baru masih perlu bantuan Claude (struktur databasenya berbeda-beda).\")}\n  <form id=\"dvf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Divisi</th><th>Nama tampilan</th><th style=\"width:80px\">Ikon</th><th>Folder Google Drive</th></tr></thead><tbody>\n  ${items.map(d=>`<tr data-k=\"${esc(d.key)}\"><td>${esc(d.base.icon)} <b>${esc(d.base.name)}</b><div class=\"small faint\">${esc(d.key)}</div></td><td><input class=\"inp\" data-n maxlength=\"60\" placeholder=\"${esc(d.base.name)}\" value=\"${esc(d.over.name||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(d.base.icon)}\" value=\"${esc(d.over.icon||\"\")}\"></td><td><input class=\"inp\" data-d placeholder=\"${esc(d.base.drive||\"\")}\" value=\"${esc(d.over.drive||\"\")}\">${d.base.drive?`<a class=\"small\" href=\"${esc(d.over.drive||d.base.drive)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button class=\"btn btn-p\">Simpan divisi</button></div></form></div>`;\n  $(\"#dvf\").onsubmit=async e=>{e.preventDefault();const it={};$$(\"tr[data-k]\",e.target).forEach(r=>{const o={name:$(\"[data-n]\",r).value.trim(),icon:$(\"[data-i]\",r).value.trim(),drive:$(\"[data-d]\",r).value.trim()};if(o.drive&&!/^https:\\/\\/drive\\.google\\.com\\//.test(o.drive)){toast(\"Link Drive harus diawali https://drive.google.com/\",1);throw 0}(o.name||o.icon||o.drive)&&(it[r.dataset.k]=o)});const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"div\",{method:\"PUT\",body:{items:it}});DIVS=null;toast(\"Divisi disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nPAGES.landing=async el=>{\n  const d=await api(\"landing\"),c=d.cfg;\n  const prog=(p={})=>`<tr data-pr><td><input class=\"inp\" data-x=\"icon\" maxlength=\"8\" value=\"${esc(p.icon||\"\")}\" style=\"width:60px\"></td><td><input class=\"inp\" data-x=\"title\" value=\"${esc(p.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(p.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional) https://\u2026\" value=\"${esc(p.link||\"\")}\" style=\"margin-top:6px\"></td><td><select class=\"inp\" data-x=\"status\"><option value=\"berjalan\" ${p.status!==\"segera\"?\"selected\":\"\"}>Berjalan</option><option value=\"segera\" ${p.status===\"segera\"?\"selected\":\"\"}>Segera</option></select></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const news=(n={})=>`<tr data-nw><td><input class=\"inp\" data-x=\"date\" type=\"date\" value=\"${esc(n.date||\"\")}\"></td><td><input class=\"inp\" data-x=\"title\" placeholder=\"Judul\" value=\"${esc(n.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(n.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional)\" value=\"${esc(n.link||\"\")}\" style=\"margin-top:6px\"></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const SRC=[[\"events\",\"Otomatis: event terlaksana\"],[\"programs\",\"Otomatis: program berjalan\"],[\"pengurus\",\"Otomatis: pengurus & volunteer aktif\"],[\"members\",\"Otomatis: member (dari Sheet)\"],[\"videos\",\"Otomatis: video YouTube\"],[\"manual\",\"Angka manual\"]];\n  const SEC=[[\"pengurus\",\"Struktur pengurus\"],[\"jadwal\",\"Jadwal kegiatan\"],[\"kabar\",\"Kabar terbaru\"],[\"dokumentasi\",\"Foto dokumentasi\"],[\"video\",\"Video YouTube\"]];\n  el.innerHTML=`<form id=\"lf\">\n  <div class=\"card\">${help(`Perubahan langsung tampil di halaman depan setelah disimpan. Saat ini terbaca: <b>${d.photos}</b> foto, <b>${d.videos}</b> video, <b>${d.upcoming}</b> jadwal mendatang. <a href=\"/\" target=\"_blank\" rel=\"noopener\">Lihat landing page \u2197</a>`)}\n   <h3>\ud83e\uddb8 Bagian atas (hero)</h3>\n   <div class=\"row\"><div><label class=\"f\">Teks kecil di atas judul</label><input class=\"inp\" name=\"eyebrow\" value=\"${esc(c.hero.eyebrow)}\"></div><div><label class=\"f\">Judul</label><input class=\"inp\" name=\"title\" value=\"${esc(c.hero.title)}\"></div></div>\n   <label class=\"f\">Kata yang berganti-ganti (pisahkan koma)</label><input class=\"inp\" name=\"words\" value=\"${esc((c.hero.words||[]).join(\", \"))}\">\n   <label class=\"f\">Paragraf pembuka</label><textarea name=\"lead\" rows=\"3\">${esc(c.hero.lead)}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udd4c Tentang, visi & misi</h3>\n   <label class=\"f\">Tentang komunitas</label><textarea name=\"about\" rows=\"3\">${esc(c.about)}</textarea>\n   <label class=\"f\">Visi</label><input class=\"inp\" name=\"visi\" value=\"${esc(c.visi)}\">\n   <label class=\"f\">Misi (satu baris satu misi)</label><textarea name=\"misi\" rows=\"4\">${esc((c.misi||[]).join(\"\\n\"))}</textarea></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83c\udf93 Program</h3><button type=\"button\" class=\"btn btn-s\" id=\"addp\">\uff0b Program</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Ikon</th><th>Isi</th><th>Status</th><th></th></tr></thead><tbody id=\"pbody\">${(c.programs||[]).map(prog).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udd22 Angka statistik (4 kotak)</h3><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Label</th><th>Sumber angka</th><th>Angka manual</th></tr></thead><tbody>${[0,1,2,3].map(i=>{const s=(c.stats||[])[i]||{};return`<tr data-st><td><input class=\"inp\" data-x=\"label\" value=\"${esc(s.label||\"\")}\"></td><td><select class=\"inp\" data-x=\"source\">${SRC.map(([k,t])=>`<option value=\"${k}\" ${s.source===k?\"selected\":\"\"}>${t}</option>`).join(\"\")}</select></td><td><input class=\"inp\" data-x=\"value\" value=\"${esc(s.value||\"\")}\" placeholder=\"hanya untuk Angka manual\"></td></tr>`}).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcf0 Kabar terbaru</h3><button type=\"button\" class=\"btn btn-s\" id=\"addn\">\uff0b Kabar</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th style=\"width:150px\">Tanggal</th><th>Isi</th><th></th></tr></thead><tbody id=\"nbody\">${(c.news||[]).map(news).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udcde Kontak & tautan</h3>\n   <div class=\"row\"><div><label class=\"f\">Nomor WhatsApp (angka saja, 62\u2026)</label><input class=\"inp\" name=\"wa\" value=\"${esc(c.contact.whatsapp||\"\")}\"></div><div><label class=\"f\">Tulisan nomor WhatsApp</label><input class=\"inp\" name=\"waL\" value=\"${esc(c.contact.whatsappLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link Instagram</label><input class=\"inp\" name=\"ig\" value=\"${esc(c.contact.instagram||\"\")}\"></div><div><label class=\"f\">Tulisan Instagram</label><input class=\"inp\" name=\"igL\" value=\"${esc(c.contact.instagramLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link TikTok</label><input class=\"inp\" name=\"tt\" value=\"${esc(c.contact.tiktok||\"\")}\"></div><div><label class=\"f\">Link Threads</label><input class=\"inp\" name=\"th\" value=\"${esc(c.contact.threads||\"\")}\"></div><div><label class=\"f\">Link Facebook</label><input class=\"inp\" name=\"fb\" value=\"${esc(c.contact.facebook||\"\")}\"></div></div>\n   <label class=\"f\">Link tombol \"Gabung\"</label><input class=\"inp\" name=\"join\" value=\"${esc(c.join||\"\")}\"></div>\n  <div class=\"card\"><h3>\ud83c\udfac Media & data member</h3>\n   <div class=\"row\"><div><label class=\"f\">Kanal YouTube (@nama atau link)</label><input class=\"inp\" name=\"youtube\" value=\"${esc(c.youtube||\"\")}\"></div><div style=\"max-width:160px\"><label class=\"f\">Jumlah video</label><input class=\"inp\" name=\"maxVideos\" type=\"number\" min=\"0\" max=\"12\" value=\"${esc(c.maxVideos??6)}\"></div></div>\n   <label class=\"f\">Foto tambahan (link/ID Google Drive, satu per baris)</label><textarea name=\"extraPhotos\" rows=\"3\">${esc((c.extraPhotos||[]).join(\"\\n\"))}</textarea>\n   <div class=\"row\"><div><label class=\"f\">Link Google Sheet data member</label><input class=\"inp\" name=\"memberSheet\" value=\"${esc(c.memberSheet||\"\")}\"></div><div><label class=\"f\">Link Google Form pendaftaran member</label><input class=\"inp\" name=\"memberForm\" value=\"${esc(c.memberForm||\"\")}\"></div></div>\n   <label class=\"f\">Catatan internal (tidak tampil di website)</label><textarea name=\"internalNote\" rows=\"2\">${esc(c.internalNote||\"\")}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udc41\ufe0f Bagian yang ditampilkan</h3><div class=\"row\" style=\"gap:16px\">${SEC.map(([k,t])=>`<label style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-sec=\"${k}\" ${c.sections?.[k]!==!1?\"checked\":\"\"}> ${t}</label>`).join(\"\")}</div></div>\n  <div class=\"card\" style=\"position:sticky;bottom:10px;display:flex;gap:8px;justify-content:flex-end;box-shadow:0 6px 20px rgba(0,0,0,.08)\"><button type=\"button\" class=\"btn\" id=\"lreset\">Kembalikan isi bawaan</button><button class=\"btn btn-p\">\ud83d\udcbe Simpan landing page</button></div>\n  </form>`;\n  const bindDel=()=>$$(\"[data-del]\",el).forEach(b=>b.onclick=()=>b.closest(\"tr\").remove());bindDel();\n  $(\"#addp\").onclick=()=>{$(\"#pbody\").insertAdjacentHTML(\"beforeend\",prog({status:\"berjalan\"}));bindDel()};\n  $(\"#addn\").onclick=()=>{$(\"#nbody\").insertAdjacentHTML(\"beforeend\",news({date:today()}));bindDel()};\n  const rows=(sel)=>$$(sel,el).map(r=>{const o={};$$(\"[data-x]\",r).forEach(i=>o[i.dataset.x]=i.value.trim());return o});\n  const send=async cfg=>{await api(\"landing\",{method:\"PUT\",body:{cfg}});toast(\"Landing page disimpan \u2713\")};\n  $(\"#lf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,lines=v=>v.split(\"\\n\").map(s=>s.trim()).filter(Boolean);\n   const cfg={...c,hero:{eyebrow:f.eyebrow.value,title:f.title.value,words:f.words.value.split(\",\").map(s=>s.trim()).filter(Boolean),lead:f.lead.value},about:f.about.value,visi:f.visi.value,misi:lines(f.misi.value),programs:rows(\"[data-pr]\").filter(p=>p.title),stats:rows(\"[data-st]\"),news:rows(\"[data-nw]\").filter(n=>n.title),\n    contact:{whatsapp:f.wa.value,whatsappLabel:f.waL.value,instagram:f.ig.value,instagramLabel:f.igL.value,tiktok:f.tt.value,threads:f.th.value,facebook:f.fb.value},join:f.join.value,youtube:f.youtube.value,maxVideos:Number(f.maxVideos.value)||0,extraPhotos:lines(f.extraPhotos.value),memberSheet:f.memberSheet.value,memberForm:f.memberForm.value,internalNote:f.internalNote.value,\n    sections:Object.fromEntries($$(\"[data-sec]\",el).map(i=>[i.dataset.sec,i.checked]))};\n   const b=$(\".btn-p\",e.target);busy(b,!0);try{await send(cfg)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#lreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua isi landing page ke bawaan? (Kondisi sekarang otomatis dicadangkan.)\"))return;busy(e.target,!0);try{await send({...d.defaults});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\n/* ---------- TAHAP 3 ---------- */\nPAGES.sambutan=async(el,q)=>{\n  const d=await api(\"sambutan\"+(q&&q.get(\"fresh\")?\"?fresh=1\":\"\")),n=d.notion||{salam:\"\",visi:\"\",misi:[]};\n  const src0=d.src, vals=src0===\"admin\"?d:n;\n  el.innerHTML=`<form id=\"sf\"><div class=\"grid\">\n  <div class=\"card\"><h3>\u2699\ufe0f Pengaturan pop-up</h3><table class=\"t\"><tbody>\n   <tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" name=\"on\" ${d.on?\"checked\":\"\"}></td><td><b>Tampilkan pop-up</b><div class=\"small muted\">Muncul di Beranda dashboard untuk semua pengurus. Walau dimatikan, isinya tetap bisa dibaca lewat strip <b>\ud83c\udf19 Sambutan, Visi & Misi</b> di Beranda dan menu nama (kanan atas). Pengurus juga bisa mencentang <i>Jangan tampilkan lagi</i>; pop-up akan muncul lagi kalau isinya diubah.</div></td></tr>\n  </tbody></table>\n  <label class=\"f\">Kapan pop-up muncul</label><select class=\"inp\" name=\"freq\">\n   <option value=\"harian\" ${d.freq===\"harian\"?\"selected\":\"\"}>Sekali sehari \u2014 saat pertama membuka Beranda tiap hari</option>\n   <option value=\"sesi\" ${d.freq===\"sesi\"?\"selected\":\"\"}>Setiap kali membuka website (per sesi browser)</option>\n   <option value=\"sekali\" ${d.freq===\"sekali\"?\"selected\":\"\"}>Sekali saja \u2014 muncul lagi hanya kalau isinya diubah</option>\n  </select>\n  <label class=\"f\">Judul pop-up</label><input class=\"inp\" name=\"title\" maxlength=\"80\" value=\"${esc(d.title||\"\")}\" placeholder=\"Sambutan, Visi & Misi\"></div>\n  <div class=\"card\"><h3>\ud83d\udcdd Sumber teks</h3>\n   <label style=\"display:block;margin:6px 0\"><input type=\"radio\" name=\"src\" value=\"notion\" ${src0!==\"admin\"?\"checked\":\"\"}> <b>Ambil dari halaman Notion</b> <span class=\"small muted\">\u2014 ubah teksnya langsung di Notion</span></label>\n   <label style=\"display:block;margin:6px 0\"><input type=\"radio\" name=\"src\" value=\"admin\" ${src0===\"admin\"?\"checked\":\"\"}> <b>Tulis di sini</b> <span class=\"small muted\">\u2014 teks di bawah dipakai, halaman Notion diabaikan</span></label>\n   <div class=\"small\" style=\"margin-top:8px\"><a href=\"${esc(d.notionUrl)}\" target=\"_blank\" rel=\"noopener\">\ud83d\udcc4 Buka halaman Notion \"Sambutan, Visi & Misi\" \u2197</a> \u00b7 <a href=\"#sambutan?fresh=1\">\ud83d\udd04 Muat ulang dari Notion</a></div>\n   ${d.notionErr?`<div class=\"warn\" style=\"margin-top:8px\">\u26a0\ufe0f Halaman Notion tidak bisa dibaca: ${esc(d.notionErr)}</div>`:\"\"}\n  </div></div>\n  <div class=\"card\" style=\"margin-top:14px\"><h3>\u270d\ufe0f Isi</h3><div id=\"snote\" class=\"small muted\" style=\"margin-bottom:8px\"></div>\n   <label class=\"f\">Kata sambutan <span class=\"small muted\">(pisahkan paragraf dengan 1 baris kosong)</span></label><textarea class=\"inp\" name=\"salam\" rows=\"12\">${esc(vals.salam||\"\")}</textarea>\n   <label class=\"f\">Visi</label><textarea class=\"inp\" name=\"visi\" rows=\"2\">${esc(vals.visi||\"\")}</textarea>\n   <label class=\"f\">Misi <span class=\"small muted\">(satu misi per baris, tanpa nomor)</span></label><textarea class=\"inp\" name=\"misi\" rows=\"5\">${esc((vals.misi||[]).join(\"\\n\"))}</textarea>\n  </div>\n  <div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"sprev\">\ud83d\udc40 Pratinjau</button><button class=\"btn btn-p\">Simpan</button></div></form>\n  ${d.at?`<p class=\"small faint\">Terakhir diubah ${esc(new Date(d.at).toLocaleString(\"id-ID\"))} oleh ${esc(d.by||\"-\")}</p>`:\"\"}`;\n  const f=$(\"#sf\"),tx=[\"salam\",\"visi\",\"misi\"].map(k=>f.elements[k]);\n  const sync=()=>{const ad=f.elements.src.value===\"admin\";tx.forEach(t=>{t.readOnly=!ad;t.style.background=ad?\"\":\"#f4f6f5\"});\n    if(!ad){f.elements.salam.value=n.salam||\"\";f.elements.visi.value=n.visi||\"\";f.elements.misi.value=(n.misi||[]).join(\"\\n\")}\n    $(\"#snote\").innerHTML=ad?\"Teks di bawah ini yang tampil di pop-up.\":\"Teks di bawah hanya tampilan dari Notion (tidak bisa diubah di sini). Untuk mengubah: buka halaman Notion, atau pilih <b>Tulis di sini</b>.\"};\n  $$(\"input[name=src]\",f).forEach(r=>r.onchange=sync);sync();\n  const body=()=>({on:f.elements.on.checked,freq:f.elements.freq.value,title:f.elements.title.value,src:f.elements.src.value,salam:f.elements.salam.value,visi:f.elements.visi.value,misi:f.elements.misi.value.split(\"\\n\")});\n  $(\"#sprev\").onclick=()=>{const b=body(),m=b.misi.map(s=>s.trim()).filter(Boolean),p=String(b.salam).split(/\\n{2,}/).filter(s=>s.trim()).map(s=>`<p>${esc(s).replace(/\\n/g,\"<br>\")}</p>`).join(\"\");\n    modal(\"\ud83d\udcdc \"+esc(b.title||\"Sambutan, Visi & Misi\"),`<div style=\"max-height:60vh;overflow:auto;line-height:1.6\">${p}${b.visi.trim()?`<div class=\"card\" style=\"background:#fff8e1\"><b>\ud83c\udf1f VISI</b><div style=\"font-size:17px;font-weight:700\">${esc(b.visi)}</div></div>`:\"\"}${m.length?`<div class=\"card\" style=\"background:#f3faf6\"><b>\ud83c\udfaf MISI</b><ol>${m.map(x=>`<li>${esc(x)}</li>`).join(\"\")}</ol></div>`:\"\"}</div><div class=\"acts\"><button class=\"btn\" data-close>Tutup</button></div>`)};\n  f.onsubmit=async e=>{e.preventDefault();const bt=$(\".btn-p\",f);busy(bt,!0);try{await api(\"sambutan\",{method:\"PUT\",body:body()});toast(\"Pop-up disimpan \u2713 Berlaku untuk semua pengurus.\");route()}catch(x){toast(x.message,!0)}finally{busy(bt,!1)}};\n};\nPAGES.otomatis=async el=>{\n  const d=await api(\"remind\"),c=d.cfg||{},on=k=>c[k]!==!1;\n  const sw=(k,t,desc)=>`<tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" data-k=\"${k}\" ${on(k)?\"checked\":\"\"}></td><td><b>${t}</b><div class=\"small muted\">${desc}</div></td></tr>`;\n  el.innerHTML=`${d.google?\"\":`<div class=\"warn\">\u26a0\ufe0f Akun Google komunitas belum terhubung, jadi email belum bisa terkirim (notifikasi di website tetap jalan). Hubungkan dari dashboard \u2192 Pengaturan.</div>`}\n  <form id=\"of\"><div class=\"grid\">\n  <div class=\"card\"><h3>\ud83d\udce7 Email otomatis harian</h3><table class=\"t\"><tbody>\n   ${sw(\"daily\",\"Pengingat harian (pagi)\",\"Tugas & agenda hari ini, H-3, yang terlambat, pengajuan yang menunggu, laporan bulanan.\")}\n   ${sw(\"apresiasi\",\"Apresiasi anggota\",\"Ucapan apresiasi otomatis untuk anggota berprestasi.\")}\n   ${sw(\"puncak\",\"Pengingat puncak kerja\",\"Peringatan beban tugas menumpuk.\")}\n   ${sw(\"ringkasan\",\"Ringkasan email\",\"Ringkasan notifikasi untuk yang memilih mode harian.\")}\n  </tbody></table></div>\n  <div class=\"card\"><h3>\u23f3 Pengingat deadline</h3><table class=\"t\"><tbody>\n   ${sw(\"h7\",\"H-7\",\"Email + notifikasi 7 hari sebelum deadline.\")}\n   ${sw(\"h2\",\"H-2\",\"Email + notifikasi 2 hari sebelum deadline.\")}\n   ${sw(\"h6\",\"6 jam sebelum deadline\",\"Hanya untuk tugas yang deadline-nya ada jamnya. Perlu jadwal tiap jam di Cloudflare (lihat panduan).\")}\n  </tbody></table>${help(\"Hari-H dan H-3 sudah termasuk di <b>Pengingat harian</b>. Berlaku untuk To Do divisi, Checklist kegiatan, dan Task Board relawan. Setiap tugas hanya diingatkan sekali per tahap.\")}</div>\n  <div class=\"card\"><h3>\ud83d\udd58 Batas jam check-in</h3><div class=\"row\"><div><label class=\"f\">Check-in masuk paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkIn\" value=\"${esc(c.checkIn||d.base.checkIn)}\"></div><div><label class=\"f\">Check-out paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkOut\" value=\"${esc(c.checkOut||d.base.checkOut)}\"></div></div><div class=\"small muted\" style=\"margin-top:6px\">Bawaan: ${esc(d.base.checkIn)} & ${esc(d.base.checkOut)} WIB. Lewat jam ini dianggap terlambat.</div></div>\n  <div class=\"card\"><h3>\ud83d\udd14 Mode notifikasi email</h3><select class=\"inp\" name=\"notif\">${d.notifModes.map(m=>`<option value=\"${m}\" ${m===d.notif?\"selected\":\"\"}>${{langsung:\"Langsung \u2014 email dikirim saat ada kejadian\",harian:\"Harian \u2014 dikumpulkan jadi 1 email ringkasan\",mati:\"Mati \u2014 hanya notifikasi di website\"}[m]||m}</option>`).join(\"\")}</select></div>\n  </div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-t=\"daily\">\ud83d\udc40 Uji pengingat harian</button><button type=\"button\" class=\"btn\" data-t=\"deadline\">\ud83d\udc40 Uji H-7/H-2</button><button type=\"button\" class=\"btn\" data-t=\"hour\">\ud83d\udc40 Uji 6 jam</button><button class=\"btn btn-p\">Simpan pengaturan</button></div></form>\n  <div id=\"otest\"></div>`;\n  $(\"#of\").onsubmit=async e=>{e.preventDefault();const f=e.target,b={checkIn:f.elements.checkIn.value,checkOut:f.elements.checkOut.value,notif:f.elements.notif.value};$$(\"[data-k]\",f).forEach(i=>b[i.dataset.k]=i.checked);const bb=$(\".btn-p\",f);busy(bb,!0);try{await api(\"remind\",{method:\"PUT\",body:b});toast(\"Pengaturan otomatis disimpan \u2713\")}catch(x){toast(x.message,1)}busy(bb,!1)};\n  $$(\"[data-t]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0,\"Menghitung\u2026\");try{const r=await api(\"remind/test\",{method:\"POST\",body:{kind:b.dataset.t}});$(\"#otest\").innerHTML=`<div class=\"card\"><h3>Hasil uji (tidak ada email yang dikirim)</h3>${r.skipped?`<p>${esc(r.skipped)}</p>`:`<p>Akan dikirim ke <b>${r.recipients}</b> orang${r.tasks!=null?` (${r.tasks} tugas)`:\"\"}.</p>${(r.preview||[]).length?`<table class=\"t\"><tbody>${r.preview.map(p=>`<tr><td class=\"small\">${esc(p.to)}</td><td class=\"small\">${esc(p.subject||(p.stage+\" \u00b7 \"+p.count+\" tugas\"))}</td></tr>`).join(\"\")}</tbody></table>`:\"\"}`}</div>`}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.log=async(el,q)=>{\n  const sub=q.get(\"v\")||\"admin\";\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px;flex-wrap:wrap\">${[[\"admin\",\"\ud83d\udd11 Log Pusat Kendali\"],[\"errors\",\"\u26a0\ufe0f Error website\"],[\"riwayat\",\"\ud83d\udd75\ufe0f Riwayat aktivitas anggota\"]].map(([k,t])=>`<a class=\"btn ${k===sub?\"btn-p\":\"\"}\" style=\"flex:0;white-space:nowrap;text-decoration:none\" href=\"#log?v=${k}\">${t}</a>`).join(\"\")}</div><div id=\"lg\">${sk(5)}</div>`;\n  const box=$(\"#lg\");\n  if(sub===\"riwayat\"){const r=await api(\"riwayat\");box.innerHTML=`<div class=\"card\">${r.msg?`<div class=\"warn\">${esc(r.msg)}</div>`:\"\"}${r.rows.length?`<table class=\"t\"><tbody>${r.rows.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td><b>${esc(x.title)}</b><div class=\"small faint\">${esc(x.info)}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada riwayat.</div>'}</div>`;return}\n  const d=await api(\"logs\");\n  if(sub===\"errors\"){box.innerHTML=`<div class=\"card\">${d.errors.length?`<table class=\"t\"><tbody>${d.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||\"\").slice(0,300))}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Tidak ada error tercatat \ud83c\udf89</div>'}</div>`;return}\n  box.innerHTML=`<div class=\"card\">${help(\"Semua tindakan di Pusat Kendali (masuk, PIN salah, simpan pengaturan) tercatat di sini beserta alamat IP-nya. 200 catatan terakhir.\")}${d.admin.length?`<table class=\"t\"><tbody>${d.admin.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td>${x.act===\"PIN salah\"?'<span class=\"badge b-red\">PIN salah</span>':esc(x.act)}</td><td class=\"small faint\">${esc(x.ip)}</td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada catatan.</div>'}</div>`;\n};\nPAGES.statistik=async(el,q)=>{\n  const days=q.get(\"d\")||\"30\",s=await api(\"stats?days=\"+days),max=Math.max(1,...s.perDay.map(p=>p.n));\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px\">${[\"7\",\"30\",\"90\"].map(d=>`<a class=\"btn ${d===days?\"btn-p\":\"\"}\" style=\"flex:0;text-decoration:none\" href=\"#statistik?d=${d}\">${d} hari</a>`).join(\"\")}<span class=\"small muted\">${esc(s.from)} s/d ${esc(s.to)}</span></div>\n  <div class=\"card\"><h3>\ud83d\udcca Kunjungan per hari</h3><div class=\"bar\">${s.perDay.map(p=>`<div title=\"${esc(p.d)}: ${p.n}\" style=\"height:${Math.round(p.n/max*100)}%\"></div>`).join(\"\")}</div><div class=\"small muted\" style=\"margin-top:6px\">Total ${s.perDay.reduce((a,p)=>a+p.n,0)} kunjungan halaman</div></div>\n  <div class=\"grid\"><div class=\"card\"><h3>\ud83e\udded Fitur paling sering dibuka</h3><table class=\"t\"><thead><tr><th>Fitur</th><th>Dibuka</th><th>Orang</th></tr></thead><tbody>${s.features.slice(0,25).map(f=>`<tr><td>${esc(f.key)}</td><td>${f.views}</td><td>${f.users}</td></tr>`).join(\"\")||'<tr><td colspan=\"3\" class=\"empty\">Belum ada data</td></tr>'}</tbody></table></div>\n  <div class=\"card\"><h3>\ud83d\udc65 Anggota</h3><div style=\"max-height:520px;overflow:auto\"><table class=\"t\"><thead><tr><th>Nama</th><th>Dibuka</th><th>Terakhir</th></tr></thead><tbody>${s.users.sort((a,b)=>b.views-a.views).map(u=>`<tr><td>${esc(u.name)}<div class=\"small faint\">${esc(u.level)} \u00b7 ${esc(u.divisi)}</div></td><td>${u.views}</td><td class=\"small\">${u.last?esc(u.last):'<span class=\"badge b-gray\">belum pernah</span>'}</td></tr>`).join(\"\")}</tbody></table></div></div></div>`;\n};\nPAGES.keamanan=async el=>{\n  const s=await api(\"session\"),st=await K(\"status\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><h3>\ud83d\udd11 Ganti PIN admin</h3>${help(s.pinSource===\"env\"?\"Sekarang PIN diambil dari rahasia <code>ADMIN_PIN</code> di Cloudflare. Setelah diganti di sini, PIN baru yang berlaku.\":\"PIN sudah diganti dari halaman ini. Kalau lupa PIN: hapus kunci <code>admin_pin</code> di Cloudflare KV, maka PIN kembali ke rahasia <code>ADMIN_PIN</code>.\")}\n  <form id=\"pf\"><label class=\"f\">PIN lama</label><input class=\"inp\" type=\"password\" name=\"old\" required autocomplete=\"current-password\"><label class=\"f\">PIN baru (minimal 6 karakter)</label><input class=\"inp\" type=\"password\" name=\"pin\" minlength=\"6\" required autocomplete=\"new-password\"><label class=\"f\">Ulangi PIN baru</label><input class=\"inp\" type=\"password\" name=\"pin2\" minlength=\"6\" required autocomplete=\"new-password\"><div class=\"acts\"><button class=\"btn btn-p\">Ganti PIN</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udc64 Operator Pusat Kendali di dashboard</h3>${help(\"Selain lewat /admin dengan PIN, orang di daftar ini juga bisa membuka Pusat Kendali dari dalam dashboard (menu Administrasi \u2192 Pusat Kendali) memakai akun Google mereka. Boleh dikosongkan.\")}\n  <form id=\"of2\"><textarea name=\"emails\" rows=\"3\" placeholder=\"email1@gmail.com, email2@gmail.com\">${esc(st.ops.stored.join(\", \"))}</textarea>${st.ops.fromEnv.length?`<div class=\"small muted\">Dari pengaturan Cloudflare: ${esc(st.ops.fromEnv.join(\", \"))}</div>`:\"\"}<div class=\"acts\"><button class=\"btn btn-p\">Simpan operator</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udee1\ufe0f Keamanan halaman ini</h3><ul class=\"small\" style=\"margin:0;padding-left:18px;line-height:1.8\"><li>Sesi login berlaku 8 jam, lalu harus memasukkan PIN lagi.</li><li>5\u00d7 PIN salah \u2192 dikunci 15 menit untuk perangkat itu.</li><li>Semua tindakan tercatat di <a href=\"#log\">Log Aktivitas</a>.</li><li>Jangan bagikan PIN lewat grup. Ganti PIN kalau ada pengurus yang keluar.</li></ul></div></div>`;\n  $(\"#pf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;if(f.pin.value!==f.pin2.value)return toast(\"PIN baru dan ulangannya tidak sama\",1);const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"pin\",{method:\"PUT\",body:{old:f.old.value,pin:f.pin.value}});e.target.reset();toast(\"PIN berhasil diganti \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#of2\").onsubmit=async e=>{e.preventDefault();const b=$(\".btn-p\",e.target);busy(b,!0);try{await KP(\"ops\",{emails:e.target.elements.emails.value.split(/[\\s,;]+/).filter(Boolean)},\"PUT\");toast(\"Daftar operator disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nboot();\n</script>\n</body>\n</html>\n";
mcKCfgKeys.push("admin_div", "admin_remind");
var mcAUser = { email: "admin-pin@pusat-kendali", name: "Admin (PIN)", level: "Koordinator", roles: [] };
var mcAEnc = new TextEncoder();
var mcABase = null;
function mcAInitBase() {
  mcABase ||= {
    si: si,
    ri: ri,
    div: ee.map((d) => ({ key: d.key, name: d.name, icon: d.icon, drive: d.drive, aliases: [...(d.aliases || [])] })),
  };
}
async function mcAApply(e) {
  mcAInitBase();
  let dv = (await M(e, "admin_div", {})) || {},
    rm = (await M(e, "admin_remind", {})) || {},
    it = dv.items || {};
  for (let d of ee) {
    let b = mcABase.div.find((z) => z.key === d.key);
    if (!b) continue;
    let o = it[d.key] || {};
    ((d.name = o.name || b.name),
      (d.icon = o.icon || b.icon),
      (d.drive = o.drive || b.drive),
      (d.aliases = [...new Set([...b.aliases, b.name, ...(o.name ? [o.name] : [])])]));
  }
  let hm = (v) => /^([01]\d|2[0-3]):[0-5]\d$/.test(String(v || ""));
  ((si = hm(rm.checkIn) ? rm.checkIn : mcABase.si), (ri = hm(rm.checkOut) ? rm.checkOut : mcABase.ri));
}
async function mcAHash(pin, salt) {
  let k = await crypto.subtle.importKey("raw", mcAEnc.encode(String(pin)), "PBKDF2", !1, ["deriveBits"]),
    b = await crypto.subtle.deriveBits(
      { name: "PBKDF2", hash: "SHA-256", salt: mcAEnc.encode(String(salt)), iterations: 1e5 },
      k,
      256,
    );
  return [...new Uint8Array(b)].map((z) => z.toString(16).padStart(2, "0")).join("");
}
function mcAEq(a, b) {
  ((a = String(a)), (b = String(b)));
  let r = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) r |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return r === 0;
}
async function mcAPinInfo(e) {
  let s = await M(e, "admin_pin", null);
  return s && s.hash ? { src: "kv", s } : e.ADMIN_PIN && String(e.ADMIN_PIN).length >= 6 ? { src: "env" } : { src: "" };
}
async function mcAPinOk(e, pin) {
  let p = await mcAPinInfo(e);
  if (!p.src || !pin) return !1;
  return p.src === "kv"
    ? mcAEq(await mcAHash(pin, p.s.salt), p.s.hash)
    : mcAEq(await mcAHash(pin, "mc-env"), await mcAHash(e.ADMIN_PIN, "mc-env"));
}
function mcACookie(a) {
  let m = (a.headers.get("Cookie") || "").match(/(?:^|;\s*)mc_admin=([A-Za-z0-9-]{20,100})/);
  return m ? m[1] : "";
}
async function mcASession(e, a) {
  let t = mcACookie(a);
  if (!t) return null;
  let s = await M(e, "admin_sess:" + t, null);
  return s && s.exp > Date.now() ? { ...s, token: t } : null;
}
async function mcALog(e, act, a) {
  try {
    let l = (await M(e, "admin_log", [])) || [];
    (l.unshift({
      at: new Date().toISOString(),
      act: String(act).slice(0, 200),
      ip: a?.headers.get("CF-Connecting-IP") || "",
    }),
      await U(e, "admin_log", l.slice(0, 200)));
  } catch {}
}
function mcAPageResp() {
  return new Response(mcAdminPage, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Frame-Options": "DENY",
      "Content-Security-Policy": "frame-ancestors 'none'",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
    },
  });
}
async function mcAdmin(a, e, i, o, r, n, t) {
  if (n === "/admin" || n === "/admin/") return a.method === "GET" ? mcAPageResp() : V({ error: "Metode tidak didukung" }, 405);
  if (!n.startsWith("/api/admin/")) return Response.redirect(t.origin + "/admin", 302);
  if (!e.MC_KV) return V({ error: "Penyimpanan Cloudflare KV (MC_KV) belum terpasang." }, 500);
  let p = n.slice(11).split("/").filter(Boolean),
    [d, c1, c2] = p,
    J2 = async () => a.json().catch(() => ({})),
    ip = a.headers.get("CF-Connecting-IP") || "x",
    https = t.protocol === "https:",
    ck = (v, age) =>
      `mc_admin=${v}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${https ? "; Secure" : ""}`;
  if (a.method !== "GET" && a.headers.get("X-MC") !== "1") return V({ error: "Permintaan ditolak" }, 403);
  if (d === "session" && a.method === "GET") {
    let s = await mcASession(e, a),
      pi = await mcAPinInfo(e);
    return V({ ok: !!s, configured: !!pi.src, pinSource: pi.src });
  }
  if (d === "login" && a.method === "POST") {
    let pi = await mcAPinInfo(e);
    if (!pi.src)
      return V({ error: "PIN admin belum dipasang. Tambahkan rahasia ADMIN_PIN (minimal 6 karakter) di Cloudflare." }, 400);
    let fk = "admin_fail:" + ip,
      fails = Number(await M(e, fk, 0)) || 0,
      hour = "admin_failall:" + new Date().toISOString().slice(0, 13),
      all = Number(await M(e, hour, 0)) || 0;
    if (fails >= 5) return V({ error: "Terlalu banyak PIN salah. Tunggu 15 menit lalu coba lagi." }, 429);
    if (all >= 30) return V({ error: "Halaman admin dikunci sementara karena banyak percobaan PIN salah. Coba lagi 1 jam lagi." }, 429);
    let b = await J2();
    if (!(await mcAPinOk(e, String(b.pin || "").trim()))) {
      (await U(e, fk, fails + 1, 900), await U(e, hour, all + 1, 3700), await mcALog(e, "PIN salah", a));
      return V({ error: `PIN salah. Sisa percobaan: ${Math.max(0, 4 - fails)}.` }, 401);
    }
    await e.MC_KV.delete(fk).catch(() => {});
    let tok = (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, ""),
      exp = Date.now() + 8 * 36e5;
    return (
      await U(e, "admin_sess:" + tok, { exp, ip, at: new Date().toISOString() }, 8 * 3600),
      await mcALog(e, "Masuk dengan PIN", a),
      new Response(JSON.stringify({ ok: !0 }), {
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Set-Cookie": ck(tok, 8 * 3600) },
      })
    );
  }
  let ses = await mcASession(e, a);
  if (d === "logout" && a.method === "POST") {
    ses && (await e.MC_KV.delete("admin_sess:" + ses.token).catch(() => {}), await mcALog(e, "Keluar", a));
    return new Response(JSON.stringify({ ok: !0 }), {
      headers: { "Content-Type": "application/json; charset=utf-8", "Set-Cookie": ck("x", 0) },
    });
  }
  if (!ses) return V({ error: "Sesi admin berakhir. Masukkan PIN lagi.", login: !0 }, 401);
  await mcKApply(e, !0);
  let who = mcAUser.name,
    snap = (why) => mcKSnap(e, who, why);
  if (d === "k") {
    let res = await mcKApi(a, e, mcAUser, {}, o, r, ["kendali", c1, c2], !0);
    return (a.method !== "GET" && res.status < 300 && (await mcALog(e, `Pusat Kendali: ${c1}${c2 ? "/" + c2 : ""}`, a)), res);
  }
  if (d === "pin" && a.method === "PUT") {
    let b = await J2(),
      nw = String(b.pin || "").trim();
    if (!(await mcAPinOk(e, String(b.old || "").trim()))) return V({ error: "PIN lama salah." }, 400);
    if (nw.length < 6 || nw.length > 64) return V({ error: "PIN baru minimal 6 karakter." }, 400);
    let salt = crypto.randomUUID();
    return (
      await U(e, "admin_pin", { salt, hash: await mcAHash(nw, salt), at: new Date().toISOString() }),
      await mcALog(e, "Ganti PIN", a),
      V({ ok: !0 })
    );
  }
  if (d === "users") {
    let D = await o.getDataSource(Pe),
      pr = D.properties || {},
      opt = (k, ty) => (pr[k]?.[ty]?.options || []).map((z) => z.name),
      clean = (v) => {
        let A = {};
        for (let k of ["Nama", "Email", "Level", "Divisi", "Jabatan", "Jobdesk", "WhatsApp", "Email Notion"])
          v[k] !== void 0 && pr[k] && (A[k] = String(v[k] ?? "").trim().slice(0, 300));
        return (
          v["Peran Khusus"] !== void 0 && pr["Peran Khusus"] && (A["Peran Khusus"] = (v["Peran Khusus"] || []).map(String).slice(0, 10)),
          v.Aktif !== void 0 && pr.Aktif && (A.Aktif = !!v.Aktif),
          A.Email !== void 0 && (A.Email = le(A.Email)),
          A["Email Notion"] !== void 0 && (A["Email Notion"] = le(A["Email Notion"])),
          A
        );
      };
    if (!c1 && a.method === "GET") {
      o.clearCache("access-list");
      return V({
        members: await ke(o),
        levels: opt("Level", "select"),
        divisions: opt("Divisi", "select"),
        roles: opt("Peran Khusus", "multi_select"),
      });
    }
    if (!c1 && a.method === "POST") {
      let b = await J2(),
        A = clean(b.values || {});
      if (!A.Nama) return V({ error: "Nama wajib diisi" }, 400);
      if (!we(A.Email)) return V({ error: "Email Google wajib diisi dengan benar" }, 400);
      if ((await ke(o)).some((z) => z.email === A.Email && z.active)) return V({ error: "Email ini sudah terdaftar dan aktif" }, 400);
      ((A.Level ||= "Staff"), A.Aktif === void 0 && (A.Aktif = !0));
      let pg = await o.createPage(Pe, Z(pr, A));
      return (o.clearCache("access-list"), await mcALog(e, `Tambah anggota ${A.Nama} (${A.Email})`, a), V({ ok: !0, id: pg.id }));
    }
    if (c1 && a.method === "PATCH") {
      let m = (await ke(o)).find((z) => x(z.id) === x(c1));
      if (!m) return V({ error: "Anggota tidak ditemukan" }, 404);
      let b = await J2(),
        A = clean(b.values || {});
      if (A.Email !== void 0 && !we(A.Email)) return V({ error: "Email tidak valid" }, 400);
      return (
        await o.updatePage(c1, Z(pr, A)),
        o.clearCache("access-list"),
        await mcALog(e, `Ubah anggota ${m.name} (${Object.keys(A).join(", ")})`, a),
        V({ ok: !0 })
      );
    }
  }
  if (d === "access") {
    if (a.method === "PUT") {
      let b = await J2(),
        h = {};
      for (let [k, v] of Object.entries(b.hide || {}))
        ["PIC", "Staff", "Volunteer", "Pembina", "Bendahara"].includes(k) &&
          (h[k] = (Array.isArray(v) ? v : []).map(String).slice(0, 80));
      let cur = (await M(e, "access_cfg", {})) || {};
      (await snap("Ubah hak akses menu per peran"),
        await U(e, "access_cfg", { ...cur, hide: h, ver: 37, by: who, at: new Date().toISOString() }),
        await mcALog(e, "Ubah hak akses menu", a));
    }
    return V((await M(e, "access_cfg", null)) || { hide: {} });
  }
  if (d === "div") {
    mcAInitBase();
    if (a.method === "PUT") {
      let b = await J2(),
        items = {};
      for (let [k, v] of Object.entries(b.items || {})) {
        if (!mcABase.div.some((z) => z.key === k)) continue;
        let w = {};
        (String(v.name || "").trim() && (w.name = String(v.name).trim().slice(0, 60)),
          String(v.icon || "").trim() && (w.icon = String(v.icon).trim().slice(0, 8)),
          /^https:\/\/drive\.google\.com\//.test(String(v.drive || "").trim()) && (w.drive = String(v.drive).trim().slice(0, 300)),
          Object.keys(w).length && (items[k] = w));
      }
      (await snap("Ubah data divisi"),
        await U(e, "admin_div", { items, by: who, at: new Date().toISOString() }),
        await mcAApply(e),
        Pa.clear(),
        await mcALog(e, "Ubah data divisi", a));
    }
    let cur = ((await M(e, "admin_div", {})) || {}).items || {};
    return V({ items: mcABase.div.map((b) => ({ key: b.key, base: { name: b.name, icon: b.icon, drive: b.drive }, over: cur[b.key] || {} })) });
  }
  if (d === "landing") {
    if (a.method === "PUT") {
      let b = await J2();
      (await snap("Ubah landing page"), await Ts(e, b.cfg || {}), await mcALog(e, "Ubah landing page", a));
    }
    let lp = await ot(e, o, { fresh: a.method === "PUT", google: r }).catch(() => null);
    return V({
      cfg: await Ci(e),
      defaults: Ki,
      photos: lp?.photos?.length || 0,
      videos: (lp?.videos || []).length,
      upcoming: (lp?.upcoming || []).length,
    });
  }
  if (d === "remind") {
    if (!c1 && a.method === "PUT") {
      let b = await J2(),
        hm = (v) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(String(v || "")) ? v : ""),
        cfg = {};
      for (let k of ["daily", "apresiasi", "puncak", "ringkasan", "h7", "h2", "h6"]) cfg[k] = b[k] !== !1;
      ((cfg.checkIn = hm(b.checkIn)), (cfg.checkOut = hm(b.checkOut)), (cfg.by = who), (cfg.at = new Date().toISOString()));
      (await snap("Ubah email & pengingat otomatis"), await U(e, "admin_remind", cfg));
      $t.includes(b.notif) && (await U(e, "notifcfg", { mode: b.notif, by: who, at: new Date().toISOString() }));
      (await mcAApply(e), await mcALog(e, "Ubah email & pengingat otomatis", a));
    }
    if (c1 === "test" && a.method === "POST") {
      let b = await J2();
      return V(
        b.kind === "daily"
          ? await dr(e, { dryRun: !0, force: !0 })
          : await mcDeadline(e, b.kind === "hour" ? "hour" : "daily", { dryRun: !0 }),
      );
    }
    let cfg = (await M(e, "admin_remind", {})) || {};
    return V({
      cfg,
      base: { checkIn: mcABase?.si || "09:00", checkOut: mcABase?.ri || "21:00" },
      notif: ((await M(e, "notifcfg", null)) || {}).mode || "langsung",
      notifModes: $t,
      google: await r.connected().catch(() => !1),
    });
  }
  if (d === "sambutan") {
    if (!c1 && a.method === "PUT") {
      let b = await J2(),
        s = (v, n) => String(v || "").replace(/\r/g, "").trim().slice(0, n),
        cfg = {
          on: b.on !== !1,
          freq: ["harian", "sekali", "sesi"].includes(b.freq) ? b.freq : "harian",
          src: b.src === "admin" ? "admin" : "notion",
          title: s(b.title, 80),
        };
      if (cfg.src === "admin") {
        ((cfg.salam = s(b.salam, 4000)),
          (cfg.visi = s(b.visi, 600)),
          (cfg.misi = (Array.isArray(b.misi) ? b.misi : String(b.misi || "").split("\n"))
            .map((z) => s(String(z).replace(/^\s*\d+[.)]\s*/, ""), 300))
            .filter(Boolean)
            .slice(0, 15)));
        if (!cfg.salam && !cfg.visi && !cfg.misi.length) return V({ error: "Isi minimal salah satu: sambutan, visi, atau misi" }, 400);
      }
      ((cfg.by = who), (cfg.at = new Date().toISOString()));
      (await snap("Ubah pop-up sambutan, visi & misi"),
        await U(e, "sambutan_cfg", cfg),
        await mcALog(e, "Ubah pop-up sambutan, visi & misi", a));
    }
    let cur = await mcSGet(e, o, t.searchParams.get("fresh") === "1"),
      nt = null,
      nerr = "";
    try { nt = await mcSNotion(o); } catch (x) { nerr = String((x && x.message) || x); }
    return V({ ...cur, notion: nt, notionErr: nerr });
  }
  if (d === "logs" && a.method === "GET")
    return V({
      admin: ((await M(e, "admin_log", [])) || []).slice(0, 200),
      errors: ((await M(e, "errors", [])) || []).slice(0, 50),
      health: await M(e, "health", null),
    });
  if (d === "stats" && a.method === "GET") return V(await Ls(e, t.searchParams.get("days"), await ke(o)));
  if (d === "riwayat" && a.method === "GET") {
    try {
      let rs = await o.call("POST", `/data_sources/${x(ra)}/query`, {
        page_size: 40,
        sorts: [{ timestamp: "created_time", direction: "descending" }],
      });
      return V({
        rows: (rs.results || []).map(J).map((z) => ({
          title: z.title,
          at: z.created_time || "",
          info: Object.entries(z.props || {})
            .filter(([, v]) => typeof v == "string" && v && v.length < 120)
            .slice(0, 4)
            .map(([k, v]) => k + ": " + v)
            .join(" \xB7 "),
        })),
      });
    } catch (er) {
      return V({ rows: [], msg: String(er.message || er).slice(0, 160) });
    }
  }
  return V({ error: "Alamat admin tidak ditemukan" }, 404);
}
async function mcDeadline(e, mode, { dryRun: dry = !1 } = {}) {
  let cfg = (await M(e, "admin_remind", {})) || {},
    on = (k) => cfg[k] !== !1,
    stages = mode === "hour" ? (on("h6") ? ["h6"] : []) : ["h7", "h2"].filter(on);
  if (!stages.length) return { skipped: "Pengingat ini sedang dimatikan" };
  let t = Dt(e),
    g = Da(e),
    s = (e.PUBLIC_URL || "").replace(/\/$/, "") || "https://website-mis",
    day = (h) => new Date(Date.now() + 7 * 36e5 + h * 864e5).toISOString().slice(0, 10),
    now = Date.now(),
    stageOf = (dl) => {
      let v = String(dl || "");
      if (!v) return null;
      if (mode === "hour") {
        if (v.length <= 10) return null;
        let ms = new Date(v).getTime() - now;
        return ms > 0 && ms <= 6 * 36e5 ? "h6" : null;
      }
      let dd = v.slice(0, 10);
      return dd === day(7) ? "h7" : dd === day(2) ? "h2" : null;
    },
    acc = await ke(t).catch(() => []),
    em = (h) =>
      acc.find((j) => j.notionId && j.notionId === h.id)?.email ||
      acc.find((j) => j.notionEmail && j.notionEmail === le(h.email))?.email ||
      h.email,
    jam = (v) =>
      String(v).length > 10 ? " " + new Date(new Date(v).getTime() + 7 * 36e5).toISOString().slice(11, 16) + " WIB" : "",
    items = [],
    add = (mail, name, st, it) => {
      if (((mail = le(mail)), !we(mail) || !st || !stages.includes(st))) return;
      items.push({ email: mail, name: name || acc.find((j) => j.email === mail)?.name || mail, stage: st, ...it });
    };
  for (let h of ee)
    try {
      let j = await ft(t, h);
      for (let v of j.tasks) {
        if (v.group === "done") continue;
        let st = stageOf(v.deadline);
        if (st)
          for (let _ of v.assignees || [])
            add(em(_), _.name, st, { key: v.id, title: v.title || "(tanpa judul)", meta: `Deadline ${String(v.deadline).slice(0, 10)}${jam(v.deadline)} \xB7 To Do ${h.name}` });
      }
    } catch {}
  try {
    let { results: h } = await t.query(be, { all: !0 });
    for (let j of h.map(J)) {
      if (j.props.Status === "Selesai" || !j.props["Email PIC"]) continue;
      let dl = j.props.Deadline?.start,
        st = stageOf(dl);
      st && add(j.props["Email PIC"], j.props.PIC, st, { key: j.id, title: j.title, meta: `Deadline ${String(dl).slice(0, 10)}${jam(dl)} \xB7 Checklist kegiatan` });
    }
  } catch {}
  try {
    let h = await t.getDataSource(q.taskBoard),
      { results: j } = await t.query(q.taskBoard, { all: !0 });
    for (let v of j.map(J)) {
      if (Ha(h.properties, "Status", v.props.Status) === "done") continue;
      let dl = v.props.Deadline?.start,
        st = stageOf(dl);
      if (st)
        for (let _ of v.props.Assign || [])
          add(em(_), _.name, st, { key: v.id, title: v.title, meta: `Deadline ${String(dl).slice(0, 10)}${jam(dl)} \xB7 Volunteer Project` });
    }
  } catch {}
  let lab = { h7: "7 hari lagi", h2: "2 hari lagi", h6: "kurang dari 6 jam lagi" },
    groups = new Map();
  for (let it of items) {
    let k = `dl:${it.stage}:${it.key}:${it.email}`;
    if (!dry && (await e.MC_KV?.get(k))) continue;
    let gk = it.email + "|" + it.stage;
    groups.has(gk) || groups.set(gk, { to: it.email, name: it.name, stage: it.stage, list: [], keys: [] });
    let G2 = groups.get(gk);
    G2.keys.includes(k) || (G2.keys.push(k), G2.list.push({ title: it.title, meta: it.meta, warn: it.stage !== "h7" }));
  }
  let grp = [...groups.values()];
  if (dry)
    return {
      mode,
      recipients: grp.length,
      tasks: items.length,
      preview: grp.slice(0, 8).map((z) => ({ to: z.to, stage: lab[z.stage], count: z.list.length })),
    };
  let google = await g.connected().catch(() => !1),
    mails = grp.map((z) =>
      ea(s, {
        to: z.to,
        greet: z.name,
        subject: `Pengingat deadline (${lab[z.stage]}): ${z.list.length} tugas`,
        heading: z.stage === "h6" ? "Deadline sebentar lagi" : "Pengingat deadline",
        intro: `Tugas berikut jatuh tempo ${lab[z.stage]}. Semoga Allah mudahkan.`,
        list: [{ section: `⏳ ${lab[z.stage]}`, color: z.stage === "h7" ? "#0D5C48" : "#B26508" }, ...z.list],
        cta: ["Buka Lembar Kerja", s + "/#/kerja"],
        why: "Pengingat deadline dikirim pada H-7, H-2, dan 6 jam sebelum deadline. Bisa diatur admin di Pusat Kendali.",
      }),
    ),
    res = google ? await Ze(g, e, mails) : { sent: 0, failed: [] };
  for (let z of grp) {
    let failed = google && res.failed.some((f) => f.to === z.to);
    if (failed) continue;
    await Q(e, z.to, {
      kind: "info",
      title: `⏳ ${z.list.length} tugas deadline ${lab[z.stage]}`,
      body: z.list.slice(0, 3).map((f) => f.title).join(" \xB7 "),
      link: "#/kerja",
    }).catch(() => {});
    for (let k of z.keys) await e.MC_KV?.put(k, "1", { expirationTtl: 10 * 86400 });
  }
  return { mode, recipients: grp.length, sent: res.sent, failed: res.failed.length, email: google };
}

/* ---- MCFITUR-8: pop-up Sambutan, Visi & Misi ---- */
var mcSPage = "42b66c05-68f8-8146-a6c4-d30fe16b4cfd";
mcKCfgKeys.push("sambutan_cfg");
function mcSHash(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
async function mcSNotion(o) {
  return o.cached("sambutan:notion", 300, async () => {
    let bl = await Re(o, mcSPage),
      sec = "",
      r = { salam: [], visi: [], misi: [] },
      pt = (b) => (b.text || []).map((s) => s.t || "").join("").trim();
    for (let b of bl) {
      if (/^heading_/.test(b.type)) {
        let h = pt(b).toLowerCase();
        sec = h.includes("misi") ? "misi" : h.includes("visi") ? "visi" : h.includes("sambutan") ? "salam" : "";
        continue;
      }
      if (!sec) continue;
      let t = pt(b);
      t && r[sec].push(t);
    }
    return { salam: r.salam.join("\n\n"), visi: r.visi.join("\n"), misi: r.misi };
  });
}
async function mcSGet(e, o, fresh) {
  let c = (await M(e, "sambutan_cfg", null)) || {},
    n = null,
    err = "";
  if (fresh) try { o.clearCache("sambutan:notion"); } catch {}
  if (c.src !== "admin")
    try { n = await mcSNotion(o); } catch (x) { err = String((x && x.message) || x); }
  let d = c.src === "admin" ? { salam: c.salam || "", visi: c.visi || "", misi: c.misi || [] } : n || { salam: "", visi: "", misi: [] },
    title = c.title || "Sambutan, Visi & Misi";
  return {
    on: c.on !== !1,
    freq: ["harian", "sekali", "sesi"].includes(c.freq) ? c.freq : "harian",
    src: c.src === "admin" ? "admin" : "notion",
    title,
    ...d,
    ver: mcSHash(JSON.stringify([title, d])),
    notionUrl: "https://www.notion.so/" + mcSPage.replace(/-/g, ""),
    by: c.by || "",
    at: c.at || "",
    err,
  };
}

export { Hc as default, dr as runReminders };
