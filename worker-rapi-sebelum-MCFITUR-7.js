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
    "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",
  ].join(""),
  Fn = [
  "H4sIAI6hEGsC/8S9WXrbSLYw+F6rgFG+MlCCSEqybCdkir8ml522M30tD1Uls6wgAYkQQYAJgFKqRK6iX3sn/dB76Q30FvoMEYEACEpy5v2/rnvTAoGY48SZ4gyO43b3bu1ZHlp5kUXDwt4dpkleWMOuI7ywG6TD2SRMCigVtn6bhdnNSRiHwyLNHOF675cKnbZarVrB/TiGsn3vs+gOHfuvYjq1Xe9x93YS+sksjr0snRWhb9teIPLRIBVZwO+HYjiCIuG19V5MF17WFd29ExhjcuGIXs+23VYWTmMxDJ326drLPftJv30Bg9lzbu0127fXxGS6a3v2S3yOC3zcw8cLfHxiP4HH32YpvX+C7/+6/dOuvXBPw77rjbuZNxBmh/O53YMe4dfEcVv5NI4Kp/0tX2/DjziCMXS8Lbc1EVMHRhCedvpu6zKNEgeHWaSfp9MwOxR56LjeL7VmzXlswAzgxe4wFnlu/RZa4e9FmAS5dZxlaXa74K05El25Kt5+3m3/20nSIjqfz3JxEc4n4eP5KMrEXMyK0TxOL2B13fauyG+SoXU+S4ZFlCbWJ9q324V7G507TtiahMUoDWA0fz/+ZLuPul1+uD0SrWEcisxxd4vs5jYLi1mWWOJaRIV1XmAj7uI8SkQc3xhlFwtoNWydZ2E+ms/381YR5lDYdWV9WXM3Dgur6No2tV10w1aSfonC6/0cdtd38jDPYawnAEIwsdZFWLwpwoljT4bfr6CUyG2Xlm/9/pLfwyAqZPHFUBTDkVrLpCvW7bm9Xnh5FyYAVZ3E3YXh52trR6LAIV077gZM4eXmTritZpC3pq1iFCZO2t37+eTXX1pTkcHu0mNOexud3zip67ryOMVdNWnZAnSWY2febeGXHXlTP164XtyiQTp4OKFgACepCGFgrofVov+Ee1udDg5QfYKncXiTA2gmADLw50rEsxAbetgoFzX44MESgPD4IzyvCCN+DVi8USiCMMv9W/sfG+8P4SRt2gtvmIUBIIRIxLlv52ISbqRZdBEl9oL2mtvMuw/Y4l3YiEclZKytOVFLdnkKPeLbjf3c7ndz16sXfShcdAHeN+0VTW8cY5k+ltCwA7CdZpNe1BqkwU2Xf8HC4C84O1dpFFidanOHaQInudj4dDMNsTHAgoA2BC52+zJPE9uTjdU2hxt15VnZhY4cfMq7nd3dfH3dveWjI09kiEBjt8U0atvrwovUgAGeI7ltXXm2YXVebrq3XBHRyYcsnUQAHQArAJifokkImMNJveedDkNxESWzcFGMsvSaKvwWOvbbNAnHeWRFMLsswSGG2XRWzPKW9SHMonEurEuBcxGJFQNIWuM4GluH6UDAz4uoBUu6amxra6c7nY6309mC/7bhv6fe062f+q0oGcazIMydApZJQFdu0yziyixi76fqLAZZKMYlCqDqRQs3As5Oefac2xARr6+62uvCkHr2SZhdhZmVh4FILqw8GszGLevTLLm4mMHLAeyzyJqn69sfw3wK3UI5aqOIAjHGVRuIoQDyQ7hHdQfr8bSz6fKSP4ZF6hJh/BQBokhaNLS1tTY3IcZAA9qMaeU3d23tRj17NvwBuqs27iSEXRuEmRgDsfBgDrEYwx5NRD4b01htGsmjopWOXX1eZW3ZJmCAT2F2KYLIGoe5iMVIJFCNh5u3AlEAofJyNRk1Ky9fSByY1NHOSBDaeRY+LfHO4xYxAoSaBQ0qqqDmCFBzqPBy1LqSCFediU9YSX5VTSHiFTXEe+UXgHgLCRMxEX9kZlQdRq99POrH8ALJvPMI6HeIs8qK/GtUjJDEra2pGhI1h7CneoI3ND+gQnp6indqAcqE0RzHIf5y7CC6wi1oESvwC2DQrl2kAqrY6yHgigLQvMQpXeEhX0VfAWG2ALUAz3A4iuLAiQAplscAQToCbmOSXiEnEuJ5Q7DoPQ+3/adAUlw5/cdF99T+GXbTs1+FA/j3vcjg3/0p/vs+jODfn2cJ/Rvj+4sZ",
  "/HsSTuHfX8cF/PtLegX/HoWAmMvJHxABRGT0SMgNsxW7GXUVS+S24jC5KEZ7mx2vIIjDXXKinvCBVH/qdHz6//XOc/iXoTSCBfrFKTR/gbzprjrct4G48e0EFhnYW9ubwKKNgCaN0gwGegP8ivGxgIX6F6A0397PI9H+Gc5EVsCxVAAEkBcCgn8EyOnXwSVwty3YnOgiQTI+SmfQ1NZGAHQOWp4AnkG2Vr1A4AJO8F06FHEo52pHwcabI9tL1Lof5gh2okvnfD4XuEE2MkP2x6m9/stsAicWV6i5Hdf7exe3WK9ZCd7rz/+2/SzcwZpvTn6V1UrWdbPjem9zWKrwXMziwrcHGxeZuLE9/Lf8NYCDneBPerA9IKvJRYgv+AnXM47Ta3zDT9hCGCbcBDxAG8CXUBPw1/ams2wa029+gjdRMqbf8Nf2gI3AH/AHNkEDkhB3QlLYa6VTLJj3WsCcBk4Ca9JK8Ax1u0KxnW/z06jXGqZxmvUBk8k5EtKL1PFMDKjENb9WXPxu2wkATuY5nPFcRPMAaE4xu5xF83wWiNEczmAGh2w+TCfA2hehqzCz2wOGVy2G33agGDzn+RwegF2B6oNJVNSL02JB6Sy8ivIIePyEiM18ll0AAgB+/2JUryLXHyoVKeD2OZCYWEwGopgzXirLA6NCNXCRXYmaz17mUyAHhHzgmwguQuvxbbGw9x7fIgQuXraxwN6ZBNyrEAG3WgtEHmRsgMQVMWCvx7djR7TCiYhi5sPtvZeRhURiYzpSn3GTXNnLQKgX2F3EPcsSqnsDs0YwrNuSuQwJdXz++M7A/2FrlOYFtlByEXaQRVdAXdL0AsDP7dl/pyfrCF/bfnOVdJiXNUJgq4tRrUg+BXQe5KMwRJysWz3hF35jHaiSI++A8zHrxBF8XlEHOU+zg1fwG9CFmgQMdMUc/pOmk9aMqv4LHleUQsmSB/MLP5nFtNj67+vr62+ttldKV0pQXEj4+BeCB0iqo6KY5j1/jlBQpD5AZezP/zr/1nbbEcNjVTJmedvtGceQ3vj2X23vH4LUDy4CnrBGWXjOYPQvpMMLADwBxwNA+/sgFoBMrCyMuzCjFMhjmDGMhfM5AY67sL7NtjZ/ev6yLUyo+oUwjRcpUbmGmkG4zQBrtKKc/kJDIIEIScBKniScTIubXu9J5XicC2Ca7T3otrP5VMLzk938OkLmE1BYAZIC4CFAN3ZOmhTb5x/ERNm+WmLGhbv0bQLIO/quiqsSpJYAHAhFEyiqNBOWLWvBGQxl48yEBN+REMpXMNqC5CT9WraLA0zPLVgJm+UVuwcU3vXhH+aJQDKHA58EPZsXdwt4lwN+BRuoeodGEPFXR3sVLo1SDW1w0zAwfCkbANZGyCrnURzmy+vwD1iH1iyLvUSiF9nVy0G2p3qDz7oilFctEvpSH0qok+BMOMw1kSQCE89yBOTie0IUfLk+HQu/3b6GMYZtbKYEeH3Kvh2xdsg4dx04c8+27IdCe3VIwKMOx4P093KBahDKaF8RK4TU55vb1j+FAlZ/VXGgo3ufUCrRYE0dVmdvAYwj9hIFHqVsNo3EyO5VSYiYpDM8JI9vD3OT6viZcy8zJHcMloERqr+asqkxP75VZ3cByzkrRKLpDLcVDUffkfOWEEiUTc8nap0DaqjNAHA6tnsROhmhGT2DajH4M5kuEdddxY8tn7iU2E+7J49arzx0fh0l9ZBsMoR7cJpcn4loT1NTWM2a1gFG6hudyY2jGqtW2/+x6dM8JXG4IOZBlHCtyMS39rf26b+/5S/76y7A/pMSy2/eD++bCOpPDNnrO6Hy22ugpn60IIz+m+NqcfFuQUztgCmPTdJAxBuDC5AbgGRCr68/vX/XPXsJNdT8qQhwTlHPxn6BMttwVLMUGaIgEnF6YVsii8QGFQQRLwNGb2+phY0RvBxtI4DCEsLDy8GsKFK9zBFMYmNQALNF/NQwBl6S243FANfl06yYTeUR3nnZ5tp7L9vQ",
  "UUNvA9yzcCE/079nMEcRBMdXsCbvorzARXYAbKMhcOmAU28Bpcod6XaL+Vz9atFYgK7bp+XQ+jbKybD4IBTpZUc9V0V2Leof8+ImDlvAVmfnwNoC1oyCAEUKkH5bauBe4S70jkMPt+/LjxeAO5X4LgGOJeH7OrIX+vvyGozDm4CkIWoSfiE6O86HYhraNEkDBN8yN+HeCmC6wx4cJ1wUEB1avE+ihCMPvkW5GMRh0H3U8UQFwswjlk/pi4XIi17h0Fqo6QIGA1g4AIuNKTBNIrtBDfjqQhdpHCCnB0AaiGxsI4POxxUBGPix98DHkJSCPMvWM3tx5vqOOczNyjBrk5vPsY1f3yK14jN3HdHlhZiIeZyOBQg2cPJiaC2PrKUXwSzDF5cCRBiRzMdpEM4vZ8Esnk+BKIN0EwEzOQEOeQ4TghJQNkm/tXrw7yTNgL30RiwSnISFcypRt2egdE+hOU/xW57itbwqY+Uxx+SVFNQjfsGT7IFXpfae5EP6BiD8t8FWKgRkn3+3198Di98CYTpI8Z6pSCWa3X6mhPUt7ycXDpwWlry8e4ZkI1KrzO9hqX/G1QGOHDYPIP23WQQCXu+JVQEeeG/v/U0TdID0My/uRq0R8KbYFAgBwywiYdpLu4jdDWQxipg2Z07sSmRxRvd4XaNDWz0h7iPRe4Y3PpLPFSabK8npDAA8SqYzEOUDZOhB6rRIeIfnBJ7paoM5/VBKkgCgwcJqA8Ukxe4StQbO/VrKF3p5AA5v/3xXC2wCOxHwa0UrVINI2wiOWJhxg1HLeKUkYimT4I+XbdVsdVqKi7pv7LiwmnRbgK2mwE8lN7ZFlQAlIgkKh4AY4upE6W51xbBFA8tmIxpJR761udPB/0kiV9uNRhkG58Af7li6vZeszVGDVDKTNY3iaGQpAYoLwQrCFkv1z3x+2udL2SuUEWUzj2+vlDIo7MlxMXguaP2vtI5BNnlW3uUiA0MVqpOryl2zKg9AWCKXpJlKytndNVY6zHtyg3krNbYxd0sNFpcKIQcb0eK7/NjjqnKObUTn5iy5K2OS83mDpGrlACixvXcQxrOJJQLBy69Z5CcKA5jrwpKlxHBXqJgjHnU+Jxj3Jkq9dmUofXcfBtiI1bB5FEnn80nPVj82YuRPiYhB59VDPOmVHWrd5zPXv2o42DUZqXlT9+7eqCooh0sbgbKUbGB58UgEfdhiYNFGZFU5vkrKlOS7EWlKAfdh3XLhByPkqgz8sC6K8CEz67y4a05SDbC6Qyzgm73iC9uiszqNQ6O9qkAGm6iESgM0zqMwDpBlIoEIjmSde5DsQHlOJRVEgkv9I3LVxGtt7VED7erZ2LhEtYRZqFu1ePRGHRRudaGA1QIULucPGCjXGODx7Qx4hVSd45KN/ijV7doSYCEvZlDZeAQ90bW01JhbIDO+V9w+jakPrLFr3CFqtpC+ArtRvsFxAp8Rstp+2t2bKkydw+rc4mc/XqCOvqwzm8apCNxbvKwDSYB2+JSmjuvcx9sVvAaAJUfsWF7gTbp7hZQ3HIYAe73eqjfRBhxX3WrjcOSo7d2rtbUrNrfAG//TvN+VP43rZhhwqreWt//HB3zVMODcu3JX9VOBOveWhvZe9ucrRASdEdGhtb5z2BqryaYePVKDp0Zkg2VlXrZAL5vHI/EUV0OLh7ctgavqSPYw4IHsln0TKl9bm8H/S0IBbzefwYLPurN127gO9MpKEtFwIb5JQ92tLzVHMxD7aCKzhRbu1epS/8D319QiEVS55W9+5J0HfrEoT8kNagml4hvV14qchyAc47yiLrB2rcJU6CWo0JNaR31FMUQwAlQ1BA4NzmQE55Eez1wvbA3kx4H8MuDXkXwdydcRv87l61y+zvn1TL6eydczfj0VF2EP3ysty1/b+Kr9+PYXh78yhxqxEhFvAqgh+GvegdttwE4Nqs3r6xbfJrTylDB5a/QgtaXqrq7jx/o/0gDs9sJg5Bg8LyNSPfVIKS3H/30g",
  "huOLLJ0lJA4PLjbsdeHbQ/5jl0LcWGgjKd5gYGmKboew4W7xUukSd8vbRHFa9Bl7KSAdAESGqMEGMbf4HoEIa5PypALDlc8mJr2jlZ49Q/KQxix0xSh01Qa2tobjUY1wa3qwKQ82XgeAiCNF2x7fXkaAE+jWlKEBwD4lawQUNOELqm6yMOmN8b36BdTDT0FA/c9N73vh8BO+A+oF1CdC7dL6+iLCvpAiQbMxfKDHMwMdrXdf53SFQcWV2rU8gvC1QqhEZTiiMhyhhyOM4eDm8O+1tVMQbIDXTWhRgWwXqOVoINvqnsdsSmsVYbmEXK5GmXcqMnGRiemo1E9Py8Uu1BILucQv21OCaKmQRvMywE3fN6VcpX5v1X5vayY86d7qSr492mT7PaoDP7fKn9vwc9tenPJo+7v6EkUvKTA9YQEMYG7hWdt7mc8mqGTae4ksSGUOFinUUOOZA+q78aMkjpJwaWpYD1VOsh0+ubIPQgBLDTe2cMase5F+D9JyVQ0GrUjhwyqWXWmzWJ/GRG2JbyfxqN45vWPmydiiIr24KC8J9JqVy1VvpXn23BgaLBttDUDUGdO7O1ZFEgpdVF//gDiXzorGFZLf5JW/mi2q/1HTXE6W57rUmaE2lnJgdBUF5dWP/XIENE8OIw2MGU2zcE9RvsyRzZa0lAw5ihKLu4o4wrnIypkZx7ZxdmmcS+FbAXOlizM5r6SCPpIK+iDMRTOsKAeMOfMoKgPYK5dHFkLzN7y+xN0pL5Ik5BC+qUxAniOlmd743RezAmGZyq6akpN7MV2SFxkWyVvDMI4NhUPa3YuBAHSAHkiDVTjbIIszcidN1IjOXxGY74La3KH12gsaVHVRcHDfkZcwL0HlvgBSGG8MRRbYywwIQF7galj8NrvdfPX08KkGRANCSYsIMtJrEYsJGiSWR1NUh4G8/gB/PmgowWDVQHYOtxffZq+OO6/uGM6R6qxpPNjdd0BYD18YkuqI8/lU8sjUwfcoAOIfDABXUXMLOWwubQ59a3N/vzLig9kYeCxeN7RJHYuoWB7sIE3HE7wg8KXGYICIsZzHFK2Uwmv5ikRpfpwG5/IJsUFqXMyDMNW7a77SqgPLPYTnU+vfZhudtpKesXrPpj17fry1gBXi/dt8vrCbQImlbTQQkT2/JCWY/IqvsBa9MpcJ+QiaZjQx9lNPM5pcWHk2XJ6ViNEZwkLBEygwLAPwEqRH1Q3Oknw2naYZ6SsbMJv5XR2S/YX1SUymEayUpWAENxcvuFvWgbiI4EOURLDxyY2wBkD/gAgOEBSCyGKzn8e3IQ/e+vb7wXOrwomHvBD3bspBpUXT3MZApvUbbyYAsGjTFXyQHxkiGBpGK9Ojx7Fj3AQ+DhzFFoouWlID345scAEL4aGNsfY96rXQbBjWvye55Pkc7VBPby98+3MBJwNYJJi7D2fQ9oAaShjaPu4sgPv37YMQb2+EvfAaaozRXNqs9tOrY672Do6RyKy3WMA6ETfQQH+XzvVbkGCL1nSWj5yGFidpEhUpWd8YzeKuU7Pv9WfrKELbQbRDRRNW+8udzYLMOxvDOpqN7h9ucaMn8qP1Np3MoH2RQ6t1HRDeC2KH8MYt+5Ez6tlyNL584Cnr7rlqGxUy4/CGxpAQ6wHds9HOopSYcTYH1dl8QKtKMbHWYEEBvgu0ZC73QL0xdm9frpcuDssEmD5/FSUCKPQPND4T6OzQuBlv1Udo/BRWwbM/wH9fTJEidB/c1RXwF0kRhpU9enpwyH19UV/RI4JMRcgAWbe8H0zgzMM2C9gF3SYc1QtxOauN/2iT2/xQfh2iXQ6cvQe0CcKNKKrrscPtfcQvODcBJw3ZwxWwiaQTir1CSlKCCLw0W90B6GQizGOd5QI95dB6uzLIxsbydFqdsTzMJ79+gLIf4EDPeNuagK2xxes0GwNFGIbVmcuVrNiYLqQl/tsHNEv8kL2O9HycphnQCQHH+wPqZsx+dmQ/kgeCg6rL1pbjQCTF",
  "zASrqZxsZTleSAAoF0I2oc7z6u0X4zzMN/ASOMwrYLCz2VFglUHFQsA497GwvfAbR/aQliSAckMSjzYv7/LEsTJgFGPuW89++smEqbIEuYqUjg35MnU5Khy2NJdqIal+kbobxJChm7cuAJ4K1KKtV6+XEnG1gSooaRMGBbV0AW3hT4+qlIQ4b+GTUv1D/cpLLR7mrXw26NnwD98d7FVu+mDedCeAuHaZIcpbpZyLhQgJ1Ay+hspgT34uLb6IyAvW57AiwoBKchBA+xPvw5tD/JGnMfCx3kkhzs9Ld4EPQCWhguEvgAqKWR5mQKyvwtg05P9cMZn5iwX/M1c4H4V4nUnvq19QuoqhBcOWCtdTCjKqAgB5oMVufAbyrZvD79rEEPmBknHXyhBSCvlRMgqzqNhFtmYjCIdpRtaKfpImNUMwdOXdIL7bsNvaeznYez+DMx6LkXUYZcM4RKUw79lhOiH6fAN4UHI3FS0Fbkc5YJiiAX1KcYoTL8uY68dT3jhPU9hvQlbAS+XAuWdwIoKQXP5gdMzu4aAAmcFvifq+KvyIX1qoA9ew3EbP5TZ7Ltt7b8N4JjIcanX927QBTfs3EVFi7gSLtKXyZ1rdKShRNaZD7wrDmA75V9z/ij3deyhDdgjPtjvanM5s0lypUGTDkVY44eXjb7X7y0No28J+Pc2ie0oQUzebKOmTO0lYoArg/BxFg+V+AEHmwEDnlrSO4/7gpQYbcxnrY8WjtAHS8bSyQLX1DYGo7tEVBIlBePqULcFgr9FxJFE20VxaGXHNzbNbU6FVukdpl0pOoyEg4LAuRVW/GrIUAFSYZWE2BXQyvEFxZEO9YsmqgnXFFQwrs+tOKcYMDc+U8q1GzQtzVauzeNlmMDTeIJyWaJNc+Xi3SHqGZcACJbzr5hQdGKpbVgWhfdttpQnZZJIfGNpFMppzDaM/EQQO0ResZrtlMxrTPawdaTxpNvU70EEvA8HLe43/vMJ/hokph51EBqVEQw26EBoJjBOAyJEoJru5GuQyqlwq8whLu7lIX9rCl1100UAD1AI5NWgRlVrG7VSBlqfOIxDrC2VyEpr1le8G2md2I3dR61VfxkboSVkuBmt5HVvANK+Q50PjIteY+O8mi4Dumr/ZyJfQEx5OySvoewNHxtJANoKUdDl6IwPfQpgHuBEgxsSmEK1mJkZSe9f1yG91ErbiCKhPdmM2ALwD8hXcAuqmylYSbuYMtUt5axwlAeuOclJ5nUHDfS/pQjvkeJerpQoNOvvEPE4X2VT6AVjopTGZjdFaCIH3yW4Y5+Gtupjy0ip7FOB+59pCZ7vjugGxSilsS1xjlagXPJWBySSlXfzpxVUmaQyF8NmtaLUDnDzAn9YqGjo6o1BR09yZ844XYcPRkCjYXeyKBsNheXdOAVjUlZ7gq28VZ6Tqc0ir7pYXxdUjrTrTAScQcs6jGKgyanjTVlFtrhQ6c9fdTZwYziqG71DOwpHrMQyRkkRx0GrX97pbdPlreBeTLzfNpvTCS7UXtiRPvd+69nqYoNL+88c3wKFMgdFJChoD3b2tnv8jtALh2cNw8XDECOhpS1I8gvJAHhPprgZgHhhgTjsNdAd2E8Gb1KYDu2fX1Li2b8KCcSoC41QE5anQcSEW3vYOACspD+6wFJdHKNfW4hg9QV/sxogVQLbFACkI7yaW7MboB79fwPoA04EgBmMDZOitBAcYCfDOFJQFS6204aeNu6sVZX1p2uyvbA1mCAii7gLQkqwQYNeVPd3ZemUF9fIhkn/UpuM0V9Ylc7Y2UV6FZZuEoKVzBwzwAl05ENvnLdRbw8sj1kA6OOdzqAaIGzZU2gv8Toj5cQtJ9K8gJ2TAg87niMWJaLvexy4QoG1XXiKVOAqEGUAjFfSYj9ERFz1kpUQwCqOLUeH/1Jn+rpi1J2gtEoqCvYIYtd0E7GtrMi5xmAFhwX830KGfONP9DkOzxZzXJMwpQNDcaOrrfS1Z8N8G3ouytPGgZhU7",
  "zTer/ENLoMBXW+hskE8kmwUHOruR9yidp4syWEbNS+Vs936og8noa5G64wn100fQc2KBzAltaz0uErwl4oaYT+Eag/3p3c3/IBwQB42sfLV09TRhQQratAHkJIzvKvobjBW5pl3FPDgNbJOyZt10vVPAdH2gIxyiCoNWeRhZSf7EopImHKQpoPsEnQmkp/QJnc4PIhOT3InIzBAO2uMWBeg6CX/rOuXzfN5x1zd3rwEdptetfJilcfwpBWLdATaQiIsijR8dfrO8cqjM2oiIcYTvINEAMfkaBcWoVp4WRBcuAwidxl7a7xa7NTKF2sNHcY8JzwV6cCnp13b9prJBVNLCGD14LyL4Kxt4DO+8xPXxhtSuqqBkiSJw4PuXlMrN55MhsmgHeKMbohNTrZ17B0DrXhtEfRY0mCu7/IrsS1nAS7zidKsP5XpUkq8dZOlx4MgGjLsD+e0oUt9YA6/eH6RO6iUUggWvpcmPCIrKsjFJNty1rPAhddSaYftjkYtEffu9/IYG5MVGHg7EhdCd/ZKqQaCbAABANFafvpdVR2K8Qduhvh1mqto0S29CXScOcOzqU5gE4hwwRDmcQK+HGM/02+NQvUVzveg/egSZHsFYXEbYjD6PyrDPvGRQExXT1Ojz19gxV7McnNSvy2KfeGNhPtM0F7Gtp8E6dVnqX+WikFJcjTTXezlQ737LnVR1hleT8vXn8nWpt1bLF+vW9aWQ/HRirIWar+o80i3qKxH56Wuka5VXGPzNqYLY0lHpHWW1dQtzDYWow5dd5Li8gB3h0ABqlTXw3HBkLr0CrM3uXWgIOA/DAK3/VEP/iR09CwCcWMPoZPiWXziJuXmsHJZl/ts8A9fiptyxf+pmYxgDnI8Ngbpzu+fw9yhF7oMeZwFOsIpRK1wExRaoqXEH0YW8/v3p+EgJLeouoKgKZC3LsPdEddtkANOyxqElbzJL1dsTn8f0God3gMK9wKePiPnwiHnXwrlF98FROgkp0o5EL76JajwFK34JNZ4Gfd84BR6Cs89A7cH2+rTHngZR34BWT4GZXwLc4pSQqWLPAZ0S1w1yREnHNJEHggL0sHUtMhKFYovdCIfoA/1bCPgYoREkh+pWfHXw6r4U89+b+o2mODxbO1sYhgcg8vOnw9fpLAMA1rZ1Lzc3MbgY7lNhTTEIlw/vdsp3OSCcC3r5wniZZuhYrH6iLnhi1yNrHTdcUejxlT70+LMWnOj2OgzHFEMpTnH7GsMp8acHRlNyd6uLeKZ0XHnIg1X+hWGWmopcbRjJrkiKbZ4Avxclfmc3BUiIihu/9UI60rGdgKEJ3oT3uEULz6opLxWDZNkuBu/EcCAoAD49QH/rTXMQe/s5xjqbzJ7Av9F4NrEAZsQIln4Wx2IUwc8BvBjD71ELDxGUKSxNBS0ixtY+nCxrhGrfKIla1WFW3IyiaV473fjOosuSh+tUtQKV6ToqxYyfcCLubqZ+yUMKYqNzbsatXPZgl1F+gGgS5lmPLcFN6K+mB2pNzy+BoqLpRy0pIpkN5BDyGiRsFIAqNl+gEPX49iPwxLUWTREMN72x+jOs3rglLMut0J+T0dJe/Y1y39cmH9an2YXI8cIkCMd4hIE6sF+/aBKUFHpmPm7vHXJNVg7420DO1XUpRD7Oef5b7uIBin+2ttL1pQ3Mxn3z2XreOZLi4HsZlAoAnCJA4i0skY97p1VifDYS0te4q2YnR1fb36X5IQRqI5RWDjVZbQtUEJgfiuPm9s5+cPvIoOoDR+2yuHWaIscOKVVlvSd3T9qgiHullQ7FrCgPQXXa8KN5T+m8/WXVzcP/IOyi6Ya1f4GnVgPvAzaY2dU9ZeexaltJ/fLjUHsXeD7b30RbgMgahlM11KWgF7QqCglcCDj9ncrpr97nFuQbuAS7bcWl94CsdjdrOLsAerinrWkqyuWXg739S+TELNVCeYOrrH4s+GdmTfH2GzCF9rk11NG167JT+4RMizz7oOqxwCBKUR6e",
  "VOfEJKW+Zytmsb2/szSLgxlgJapWTgBDi7Xfh2FhrVuzJCC+zDokOMBL3fosniyWrv14wGwV1HuyahsIM/bISj9KVq0+IKud+qAPscpGlFhti2pvAF9YDv8di21EqIl040bkTev/pHIE74KYkmddCSKHyyBiWgyV40PjIGvNCtIxasY0OroDOBoPVY3iriKWTIg3OEzD3icMVZdcWEvmByuq48m0ZDy58syLAd3yVxD5mffJsfmDy/GrI7qE/KtRw+Qfx8KJWmRCn5PvuuYTJzNpCMsRAqZ7T1Rw37sb/Eqefl+Fo8tI1OR6O4b+CT2M1O2GoZ3ZNaxJu+WN3tB5clra5phUr/8EGl1bi5TlqXbPQg9LNqPBuDZovgRCSZgV+8ElwE9S4GAdexCepxihK7C9FbY49ZY1n1ZGSQWqGCXhrp4wM1buqrhGiDKti6crWCTaamyhips1gCMLtIyG40EMUEWMEQUzllxRvdiViG1yzkA3nvWkpSJoNrRIcoIloQCr6LIqdnMQEebQF5N30E49KbRnoOBAwSzE8CaBsqRamurW9qvOinm+C6+hpSAUAbpC3TFL2dFDZocRSRdWQSsoA5P+wKxYomiYhGbxVkylgfG7c+caoPHOqX2QZNGz3n342atQwYdObgUcMi1unFRpSohzATjhyEd3TEqf5/ewoffNiaNorN4kw8bjrwZDb57HpIVuEmHQS1qz6TCdlAtqvsE70Td56Zbj/4DyaPvFTwpT8C0+Rv0oygPasvbjkZgEszhCyfeR0hI9WXWhhMoVe+8Yo0awADygZRimw3SsTMZQCSt9BDyLYotzjzd8XDc44LKsKeOmt6w3wOKN0zidoInZftkE2Z05HCgGA01Rt641xZmAlB7lPA7oRfnnSNPRr+Egj4rQ4zDuE2RtZjEOQVplteRkvTo09/SWKSnF3LSytDJueKHNOyoOMHmxkaXXzcaCTdwnWmxQlIce3kV1S7MNe6854KHWH+QtUVTtHUokn15rQy9pLSKNvNBerxKErIqLqDiM5pOqUuFIlPtRZ3vfNKgwgLS+hiyHunfep5UiEt7x1d5UtqCUCXHl30XVyDd3cQ9SkYjxoVcTSuQeDJXgm7yMC1ChoXqT71j10n/MAWZrKiwKeebaD92GUgCme25Syiiig2FZ0ZuHg7Kqt9K10dwwrKToXXPITySCwBDKCNOmMgfqCg5NiZkalmOLvKOwzSpkM4aXLECE4iho6IGPIwOy1pZf/rbZ6bh+x4uaiyr6Xiu+2+BRd9cB21WOysRUNtvmln6B7KuCizQObxZVk+Ka4/N5HP6+eznLAXnebEibP5+EgY1BWFwDE7er5M9dqY0apEWRTnzSR2mgYC9cqxoRe3AnLAjO2dCzK3f4F+JCxID+EMHZ/hmBB3IR7F+IS7hQVMqEAuUHRv1VVvBKZM4GwoNrm3CzsIoadJDO4qzR5tM8JGpHa4dkuhHQJsi+r/HW2MeYlf9l7zWhsukGNrRUPjLLa5vos7ry/CsHetjscAxod1kCGAkHnaZJrLU9zF/BgeQxxGJC8cXcW7GKmSYqrOJrKSVJSeFGswHwV63Ht0vmWBjNT1SJAd9A7b2mOqhUYMFRiqjWe3S0MN1B0Or4YqRLE/WVsuZYeXe1Svc8Pkics4VzjGhHvQoClB93SxtNlqCU8cHXxG3laVY4TuLlbncvxexGp53+BjzkpIGX2UeqobTFnbdgyyHKBKuqAqTZ1tMdVriDFB+E05KE75qtFpowh0yYvyQlefCag2eKiw2METNFwjOhwLaaTIjVdOGX3MR8+i5GtGAOR+JGRfZdTnnht0//86/+/HR9o/8t+Bb4Pfz3sXZy5SjAqrqvm9ERcjBiy133PdULnpWXOF7RfVycymA6zS2GycbnE2hRXhLd36a7sYkmpnoNMKeISC6Z78oijD6v+kGrw/rI70nBsbrfddv6+ubA3m2g0gS3VfmBohHtGTF4lJVoUUVnJgVAzO9v",
  "7sKQNhj5dOo0XqLw1QIe3rYTAVcGBxxrXlkfmCF4MOgOxq5RBB47UQXd5TsWo09U3Zp00bgTecY3KoLkDtNdu1T5Wmaw2ZrvNtZ6iPP23wUio9Ix+A7NMpvnj4pJ/A4bv7/tUvMoKt4Qii2p4f2Pee02t24kVTHFMkyuTjf7ZMaz6qLTJHBo14S+AdLEDi8py3uiJbdguo18Od07wdufZtEI8BsLNYjsPqXWUWohwgI6XkRiKpWELevzQIws5stQ/smjJPKsFHgNtLlhX57JlJWeLEvRLeW9gFMPTa12jbXLqPfDX1JTq7SygPqi+MYiZaz1JqkHqF7qE5uZXLPacLtUGyJTbrZeujF8iDxO7mfrb2trH0qzurDU5JGk3UZtmEyBFUpBm5l+6HalVmyVrCsPOtFvui+lwIl84Es6z4ZJlrSGsmBTL4ABs7S++MFSsXLhJ8m4meKzLt6icZDzv95lyzkBDgPQaq6SNrzHCA9Z7rZqTMAB60dxQTzAy7hsXig5/V85qKl3m4/S6yMpgviPOl6aHI4oaRDa0eL5WhhOEtcBh0UG0lIGRk66p7djn4P2sIM9znEC0nhUcQI90v6/Cw8raM6RHHnr6r4mH0+uR4wl1yG+tywJgGov+l5O8QlLu3rJ4rq7ouGoo1wuFQP3Wuxuv+pY+3BwCVzyUjsGQGLsNiUYsuKK/rC1fA9YDXiUxuT0dodbmtKNJVM+pUWjjxqNQ3mktZd0bxxfsol8rYi2RD0xK9/ek3EqkA/NDfSmtWRmpNSGWUK9AfK+qAqVYW3IwyQo94uiHJL/CzDQaWusjj/GHJTB2iSnCR/JdA6HtrbmBFCA+dWpd+Xq/K1XLeWRF+wXnLGGos+G6NggslCl8ZgulYP/eVVtgMBFoAsCfETiBmOoqZXxC91uSoYjJUddCx+KRhVOPb/FrB6nKuAIQTyrX3N4gNPnVWd/tdd94VaVJEtcCmezUVzDVARo1sYsw9s0T5GgE7OtNQBNYZOk+4PhEZOShxTAoidc5Rpi+oR4ARfgQyvKMJQY9h9REr1UTlsz3e60+yidz2fa84sPQ3lRmrq7swb3LpVx4NHUrBz+XmRC5RB9FMB/KaK1XWPoaULw34296nCBPhE6hA9kT6cJFnMiqR5wAODabNgOI+jbKpKmYc3GUF36XtBquLtvncADPGxLQ+oa2bPXy2lFgadyvtof9j8dvrY9zI7g3zKK9wNj9Qr0Lrlx7BPmJ/jgBtEU9bPZLLI4dwwQiljwXRmapbcUMcCbLfXsKOlp6t7ewMGR/gUqfyUNfxPkKF4rXryHLBb7g8glo1HqVZvPH8mQow9Yv8BMy/Dnl5C6feji/aEVMwe8uTAE0F9zRW1LUgsNh6el0rBPkbpPkeZVs8okbi/x4X3czTlWb9Dda9dy2WnfGxcTL78h+wZJkVOz2r8rqfTcx9V6R3hUmgQzXG3LVErZ8sEMisyRnscqahe/5POKsfJ6m35HvWUUwMWVTAZyob1e1aHSK9S6pYXMIlDFSK6hARzt3KvEhSJ/WeVijbdKJv/UO7srPVOTurdujweiWZpFxU2PlLLql6s+D9JBWvTuzpCEnVC5aut/qRhdKQ2zbKqiQF6hLtw9TxPgmtkF6nmnY5P6WLFFj28rOupaVAmDIcCumBkOw7y8SF9ayIbFNisu5SBbLHNYWAOhoNqawfVYZlYnKrqqGcWSKIorTH5hZfv2nmRR5fIYdZo6qrCfhAJy4/6+MgxitqHfZlFO+27lKGrjecH4X7hVOwfPrPfImWsJbhk4qJNHaq53dFJVJlQ7TGWHmJDsRPGHK7o0GHCZa6LkdWvzYQRcY2J2pr9bZE26lIfCEKGZJzayUGh3VCPvBDqcqruQnq3Qcpl5Irg36UTV0O9e1ciDIrOpBJ3VAG20vDJC21+WbYeWdCUfTMv3747dKNjbHlr2mSY0oaFADwbt7aDz7Nmws/PsxfmLF1s/PRXhYKvzHCTj806w9Xyw",
  "Y3vb4Q6rMHNg9SYCRMUYbTqJmpA4JgPGx+jYBnRbBhpDTzYn6VWzbVAlqG5I5ow/ZfLJZnfpmA3Gq1+1708ZAcw+5+BhyOz3qE5VQnyJqVR00gDM20ni0DCq8vz4ZaNmuPn49r8dmNsveKNNFjPIlUd6PrEODM22Wi6we94tiU9liDOrLTkNZYWO2XY5VQ8I6sC/Gr3hOqLS0+1Rv/zs/R04VtXqJ1RXiNheuLXTl0CVxMt1QR2GrlYOmv0YJkORCNWL/mmOXr30DNnUt/eBqJJwTEnMSym/t6IfmVSq7Em/qPalXq/ojUVxybg098V+gJnqSf+s7gi6EgnLGfBXt94fuQpMyDC/B6XSOBxZY5Kq3Gqny1YnBD0a29/nmmvGPNo7gMe4VMU1o2mFn/feRvC0WoOH45AaOgBwFHw407Hk3WOU1Zc8sHcNIZDba5l9erEKagpSTQpSjYFYbs8DP1h0PwpHFfIid7c01xtQFLUQ2cJ1u52l17ltsOq/nnyyPRwytEGsOc8rSpr0oiV//ptmxQNkxYNl4SVl4UWWCusXRMAg1PEqumTe1tTID9Ifk6H6UvxHpT/+qP1RKhrieJbNRlJFDLCQWCIpshBtk5WliaEFXgYJxmBAgIDNHzEFOThAC1FpPdOUeZB0uWnCytynVWWuaqkaj+aWHLgppARrKtuqXH0LWdgC8QpRI/BNN85RhIK5JFP3Wm+KUj1sWI0AhpwBqndQcsJwE3RP7kd8X75e8F8P2Rt4iX/gHf7xlAAEr9UjfFKPnmSR4at8go/q/hwwLXfT4YY7ZWMdXRGwNikdcDnvu3f4cxacTw8PVlpw4jCZtKy0lgulbcGfs+ArVbcrhnKywsizaUB1M9I/OiayMV8xGtPar2kMZHpxr6FnuGz5wlXbYcXqZfFffAVE737IvDX80+athi3QytnWLFv/iA36hzDTRu8ralAQ8o3rTExVmHT9BV8g5tzDwOgY8FyhSHjEn9LLR/82bh70uyMDtuQrvc/yt7EW8g0/YMB0fOIRIKoyhdiqkVrE4dsthQbtalSYJ4YZUkRmSE9wckHpW0DLxXkiDeOhSBsPFQGVV7e++pp68xlHI/nDJjkSLfYYE7ajEkQRQn/MWkc3pe28VjYnYQqmZTo/UAD7iCzH9ZzZeLc8/cZbeR6NN9oAarUZnFHMUFN07LIhZfqIPxui5hMkVKPnN8B1HKJtS9M9PcuqvAyR+l7mtJE6l4sdQBK4XlEJsKbLyR01gS01Ky/h2LstupaOsDK0nqxyIKypd2r2tg0OfGYpfXr+lHFtVDeujR5mXBs9zLg2Mk1ArNVmfGTOISusMq9V0CWaUlM0mn+Xxt16yizf6B3BfVDmUosl0f8yMC2ZSPZ/9apzgNd5qCBhKVPm7GRbFM5ci3cQ4QMk4uL8Pol4Of0eZcdT2RlJTuZhrM5+q+8X+aaSMwMykFpKMK7eiKq8p0d4eoBFTnOQDiwOC2L9PJsAh1C/I10aqB7jkXYFacgoWcttKQen1KFLvZiqXnkT33haqiP4wDWQbZNDkOoy7k01aP9oPtblsegzqctkTnSf7qtZc0qq6IfP8QCLK+a0aZbU3h+YYmUcf2x+S5mVUUYTSXfTsxjJdrc8DLk/jcNx3t0GeIuSVV7A9xyIo4iWYExirF6IhvSmOLUJ23+Us3pAylORV7J2RsrixZbZZxXjYa1ONCuTWtdCw/7RZLXKmkaJtqscPmrZbO8+vNVFfRsWGDHlAkmgXCKdGJpXBa8AalYVR5TgiSHSs9DQiGPWhkkeeVYQxy0kszoT9FIY2P9fdD0nrAGRx2i1pgcQ95KmJ8LYh6s0PWgoLLU1ySqlD2l7kqq2x8q7hb4d4jtVL9bi/ZnmpbWVfpvuas+a9QWE9P2CabJsTTXu573cTDiJ+c4VevOL8oKNq1GWY0IN8I1v14wPCA7wHv/IXvQFlK8SdZ4S5Ii8X2bsLHTWplTeWi9A7r9x7E/y4rggujtu",
  "1lHFrUkEvZT5TdbWoCoflOkMM8AYHliWw9GCpEWZNDNzfSDjuh15Ej0LlZrE+XDQugNMm4PZO/g2SWnGctSM5cuasURqxmq8BUaxugW+0wq11uZ2UQ8NbMa6dR1xGgIY0TVTfz7Hn/3uad91OfZ/9KeMMsssE1aZYaJqk6lz7KzpVEokhssVxYDtn/ff77/bf20dvvl4+O7Y+np8cPLm0zHyfh7mn5vlM1S4IStRhBcATy3rbRyNrVlSzMYWouPZWHjInQG7i1iCmWfmtrD7BktNUTn55R2RXLpknMvsnB9TvNp9WDafpVQ+q6XwP2CBFtct0E4EKTLZTrJuhFZjgH4dYNKTFuCYLMLABzIT2mnkFf16dE6AHJVs4Q5BRRPxpvAR1sUGZ2J7fFuUaeSq8RXQLk1FneXoa3xcDHMFebuZSNRTNywwsn8lRiTapEkWoXACZDRey9mnIgrwN9P0XBqVJdXYuDpxmU4nUvcPa5Y1ltPjMVGAbS3toSJts1Oi/iY7L7bnglVkA57CDMVNSQHvsNUy0kuXl3gFGuBho+XmP7xFNRgfjozT4tcuZUGW7irLavzfyNvjDj3+MJtNBki2S4ceCny2Z+IZsWe1NeNS06EHg6slg2imgCEb6mIB1xPe7cKtj+5zxRdFq8VlthnxEJTZMH7kv3QIORj4/VOTALbaG6wBL1OkLxnXuRLC2+IvTfkAEV8vneM7LNjtUvE2AohIs5sWqkUcV96SdywZN6/khlYh3D+dLu0extQMswFrMxbQI8fG8G6hZ5/6XzR6uqoIgWQPTteLREhKm826W5yizbPdWmS5R/fFn0HDuz9BhikOUT19lCLDZRwaKw/HGMwQmD+feWuKRyP92zAsjVdGpZFvlYsI8k5sHj8NMeaGYDoLTAxdnsO2zGJk0o090s4TmD5PFA+kwpRZchg+K+0etje3B4PhsPP8fHvreWf4/MWLcx2wYGthdP2Rg+3cQXc5wFlV44/K9watGV/EwZpsKCWaiUpWO/WnY1TiTXDGsC687kEUAxeJHCjdVZveBxTJ6MObw5aKI0W+KgVZfpMfSgiSE/AxULl00VuUN4U4QA74viKhyQ+GtNo5UlHf1YDqfoIcNWq1KRQOK7zCOOzywnPVLacZ32rbvffeQ7la5S3lWXqMqTZr5mBVJkV7j2rnTdlLdJ6BIGHk97U5e4pKz666aHHKTLQl0+/alOKzh+UBdJZj9zcO012sDYv/dNHR7r+2XklXu7UJ1O1+PT5+u4b2eKS/7HbqKS9Rr0zDlU7CKhKPDsKztcMu/7zqy5fDpSuu21R34T2qWvoSVyjJ3ocsBcEmRA9E5xRooNR+YBoANlG696iSiZKMM4QjwmQmbh/NkTBnAbqRnYQF5S9wQBxkMyY23SH3BGm/JA1l2hTpHAOEVyyXkMXUpSnfB/tMVi6NygJ9F014K4LTFAWnSCl3XCc/nXWnpfnTOwGo+UbYKEHBJ1OCmpYpJmDcIbochznfO2vssZrNqZ8/jCRmGSgbTZ6NOG36LMQSMjly2Z1OV/tNTsx1f2p/OR4Z0BKDNNScqRChP1l3xA87YCMNykQZ2s9dt3lqpbKuWe09Ob/fEOwhim9e1/8dim+mwAq7A0ECvA57GSPqbnIPWqmWldZjDx9kqRbXynB61uPVyse/O8hs/cBYfhbyjtdyvr45cH90TKimt/UiThrGtPmTv935oSEdzTCnYrPCOphxVIolnTX0sbfdQcUAJnGWmudamWcwDm4tDPY2rUsxWVXyJ2ht09u5q8jmFpTZurPECxxTtURVvf+AxfgQiwKPwopbCvm1GuWyOoz/ABNoE0rBJ0QopS3ugkIWVr5ZDmOCIMLD7dqlHn91F4gJ7RrWMjqBL4+4h7W1sojaCTYINlDRAzq8BnHq60gU+f50iggtthxieIGfn4nYfUALWBxjy0KlGK+znIdXTc/P+R7KmNajVfP6lQuj+SnwglMLo5D/ODgQnqvkuMPx",
  "n2sooXnIYJQN6I3nhoVseW5BKqqpmwzWKG5d49qKKTnytVn3xKxsrBasno6P73Aqe+JbSEa4yhRRHiXlvshm6JVt6aLOB/1NuuAeLFdzZWiqIpxMw1h5cLesA+K4g4gFOCRAAyjOldEn+CLCd2iMl8/o3p76b93LSq9a9XRoLHo6NvGUueDKXqW2xvscs7zNwblwLg2XpneiRr7PaVvEJ1lOooWjichnY2LiuQisjrsChbJJ8o9e+iWKyarc800fdo/5gKkd1kXNuy7qHnIpp9fGtuRlAjrdEmwpTXWDWFv1u30QhJS4mkVnywmIU9AcFwvWa5rz0huzIs7viqgU1dhIP5J1aEq6HLoj/EC7K6Np1y7AfqSxKSpc+QoA2aB1U+r9Uw1zKti36jzXpMsVKzYN02kcUgsocNbU4blSh0+9K60Orym1p6ajsYRrqTv+0TlAu6z8mqKamo+TMttbFpWrkL06EMkVzWGib6SVHwt2NGldi579dd+y1/ER88FN0syCF4qWk1PIwr7nGrsoKvfYE32PLT218XZafZJX1fJTZc4qKfNEtyPTifKHa1GOmlxP9D25Kvj4lmb05I77clYQvdKhg2UY8aUL85Xq+TvhiakZh7Pg+0UYhjMFjoYvGtOJcH2lazDwPvla1pA+1J/9L5YhkJxSSE/g3rPIeIlE4K6hrLJ7+6xQjKam5Whz4N/oXo0iP/qUnRiwnmclCBx4BeIqM6VJlLf0sNo4YDW52pU+ze8rzBBdCLr2Vm2qn/OiZe2PJiLwrM6Lza3tpzvPnr9AZtq41L9zyfW2Wl0eJwJx6YUAaHqapeewK8rCwSHYxg8nMl8PGo2wEOy2UPdA+jWlqEOOxJPROFHU1ZwBhgkhnw6NtYGWQt8yjIzUirb+CFlgRdsqKwkO2lVbyM2W9YEvPkWy9tfNzu5WC0g+nEwUO8l6U0zo/XbLkj5CwGwhC0U6vFVGFA83o1hlC9GkxFhhE2G6s/wVpHuMXsCxDvBaDBkp945bp7SlZBu+IEMXSsV4szqMOeC72nh0ioKCx7y+oZevt+26i13jnXa0D7zAcWEkSuE21dd3V93pivgESAD6qMBSt3D4wpvcWR5WbakKvNu9WlurGUYURR+Wpry6G3T3BioIRPeKsnoB4M3n9Igkem2tbRDmOZBqGTltoHtjRO56E+ztrNbbqYndD09OWmE+FNPQmQDS7p+tHMqjjrughasYw+D6TVcZw1ytsoBJ0QLmiqI4vGfFO4OdvBJX9Sekb1xer9KSJGU2gAbK+84JVQmpyWtYGdTKs42ynJ1VZxKEd+3/pVbRdfuGXc6gvExEkRiddey7jG7SqtENoF94hX/kG9SoUKGJLiP1H76MRAfF5Rs1JQXGfh3KPSWUwBdtT89fSvkQvpU/KtlpPWZhcIAcUkva8BD6grf8oN4WBSrmw9yfeJoPh0L6WUGKFyVXUYEFH7h71+iChJ/9ayORNV7DIbGGlzwAYILK78xmyEzRcr+/Vnf87C9nuv1rAwr0ruP7083+2hr+q/1f29+O2hceBcKReYJ/UrzmtXfRd43BylWEgV3IZ8yli7ZMBN2bHCzkblW+BPVR9zYK/IG+gei1ooBMrJqgiuMinmHQnBKyFp8oiI6Gq4U28TrzoElfx2fUDw9vgNJ9YbxCx11fglJtEPas4/4NA4cC0n5z8qsMHOR6HAnRf7TpIdKGOeIfmttq6AWUPsyiqfy4Eg4x8IF/OwVicQ0IEZomlVdLvaBONDT+OSj5IRhYLLzz7jhxRq4BVlhDfFsgcBUA2cDyhXSbX148yFvBO68eVuV62h3AhMNsw4xKcbHFTg53JT/akTpw2NMRcCKxZKiWLzD4EmOgYieabaZTHYK9EiySzXe4ypLwtUrcwtZYmFAVQSgV8EQaoHpO3VrSEhxgFQZgqLWsa3sf4AdeAdJduq9i23FFXY8tilR7HJvy+yyLdeRgMyd7vdADrCMoyIQOlTdKAQeUFhIy",
  "Ksh0aX4PDHTJ6X9w8BqfnK205ygL/UggytKKgZN5AbduxqaUAVsGJXm4cwQlEXnY6pW2BMqMTymY1OLdFcNRiqwADEo4gYbeNokKUka4w654CWrPObCHdDG1GHShnbv0HrWdMjY5KSh5tRS/C3he2jQ2nXt8G0aAlNRCvEFsWK49URO8xl00xVVRQ8DLR2RwevcG/ONrSrMOocdMCeMY192+qys1+rW1SdnZtNFl6HNV5xZEY9qpMdojqsoLQ5qbmkF1ztBE7lRvEbDaS9i25HeJBJhX8Ym4ii6QywYWP5qSR3XrOgNy8glIiVNyI9i0TPSD1W4waEdOG6+sll0ScE5LyGseidn5lwLox3Ihmar6TVKkX6Lw2rkdhCMYJiB9WLY0LUbAj6K1lG8TOrLZ/f+jISyXptQpkCcYP3KC2vF/QCHCFQPDMkUPY0WDoDYsVBzrf6ZS3NBfvP+NDPC9HCmZjw9qNtlmqLAv9eyh8hbcC7sU3CNeSng/iwLMjRDWbGo5PKNhRMuWqPlS7GPt7Vx1EldgGXVl4PAfSN/HHWvCrEL0YPJaaCh00nXgsU47ffhns+8u+855Rfc0cuzPZIXNASrxxn+WzUCmOT213+OFA1q8IU69VvlDxmi5jUbfdB0hk5yooOxo8M3qUD6d5HWnQ8G27L53ai+FAIYuzOi/pLpxOIoDCyIeq/fRz9FSKXY9WVqnXHbJLUZfG72Vw6wFcdrjSyb+UA22tLfbGCSYxoxOnei8VPC8aMSsNRIXEY94gqQIBFptZKdq0HVVmWmGI9xK74sN9E8YhHk6bquoNW2dWIDv47CmtCTBcjweneVtrczyBoM6iioBln01T2DrVA1aAxq1k7FayfW4GKp9DjcXsqRMG0fJeC2HecE1i7NGC7dcFZnZ2MakSdiOkesSasvrPgaJyzCJdBBe6pK8KjlZIBZvWZ/RbGJknaN5ucoe2P64f2A5la2hrHESONyW9UEkuFIch2q3RhjIBE9q+LIZaU559B9DuiXz7J8jgG8ZKotmkAGE8FeGaNTSGa6kcgaolITizChkuri1LoeP0Q7xbpJ7O/n1g7FK8AtW8wMn7JZRkzNsED/MJqjQh47wh7zsI4dV3nqEE8r+CO19ClFZXaSTQUpRmdvUVoC2fjdEn7SPBblWkAMsg5Xy6oBG+25/1xFsADSf08MHm7KzsYOJQhF4CySvFhE9mCdUTU2OttxjKmSCQrnvpjctHz8GE9iJc0+fEMAnyo0TNgI9jngZNI/n4TLh3TEnpIc1EQPShJdMIO4hL7p+VokQ30foD8x7QB+WAnfL8njdDLBdUE5TmE4lsDj7cfBSmxtmfdI7w5OmqhXXFoVB+cZnabff6oziGnbUq+ZV1dGw2O4MD5VECZyn+STkC6N9gAdBFuoAFq/hQenR+YNkDfQska8aY7B1Hq12TbMwayIZxiJ00DGjDZVHTDCYqqEvWzgP9ny57Sh9eVbFlPkO+w+PoVjqixFxLNu+Jcbdr3SSrEyKx3g8zgEU2oBb0oxRqEQXBQWzkij0oPPcOv59GMbtw5MvtPL6YGHs8dnI0wWfWW+wrWoh3vCBAHw/lvuOC09NSmJFQTRl0i+j8WxWMBIBEu4RqxLlrzgQm3lE3+owbaeIIzDuSQEAnotxeToJeGbSo7MJeGr1zO35EJL9ARJeRPEAQ2gEKLfhZ+ABRSz3pmUdhQOKgJdh7EG0g5BQM87CIJLn913lvMoGPgPm81CGm1kHQJUzz/olzMQQ2YQ4SKHnNMd9VJPgoRBtgtbRkzgLR7jhgD/2sfO3QG+dNyf7b63tHaAT+3h3BHg5QmkfkKQoFKB+xi1EYhoWAlmectP5i8Qu6vhynwj1tIEKeTMPJcvuaqq6s/9CWWQfYvtw2D4cvarCB3WsqspgbCoQBZIfTXCHIsISCoaRExGwZzrxOAEbPFO0K5CwoThOlRC/ps0eABst+FQ3KM1CyR3APCEIdTXi8GUFlfiiWDGC",
  "wSMdgqqEPl0CrZLxAr/EhzJO+pTfcz4+z+AI2VtB8ZPMIPGifMK4uaonMwlEjUHUN4G78gpVFkBEqSB0NXVqpjqSH5JQXBqbOO/T9y6VAaD6mmbj8zi99qw3eQ6CCpyPGPiXDG3ncvaJrnKe2uOyHLu2XlnaEokSNADoN3i9CHiigZDDrt+A3HY5o43a54hoMId9xPHIPuXLIGN1AWYmSCCqkTSqsU1azAtfwqphEbaSYX4sRzC9AFySybJALQYKrrEJSmLAwsYSr4XUm0ZcUnPOA5EZbBqhIuI5YjHmRInKu+VaXEYDedq4SrvAUoAU3uoJ6DQThZAx+2My4oJlndIRH88K5tcpbBIcdh517WziJNRm+EhMiKzK3cBV4bUHEEKckWBaS4G8dSFthgn9nvOeo3kbg2V59PFcS4hESJCAsLzLxq0g7zNjP9w1jDdZ8qJLt+p38mvyWp7Xt8qVNwYgcDkzSztJEzrUFNBS0gMke6gG5xWs5/iqSxVkiV4bW1nHNJKvzsQhccHTrAFwGWT0UhftOCk29PpB5AVZFR5maWJ9yqKLC9gOzuGLis04nQXnsciI/cnVbEounEWCUgIsLeaZOS9nw0PAhbPIl8+z5apZ7KfOtGaKGW2wjEQBQA6L2QZafyA40ncfk6hcA/SQqNhWecKiJS8ww6BwhNwIudcTvTh6c7D/af/d2/1fXAlafyhK49GLhRJsaKIIbeRzRL5sh0yiJmIMPUqdAqwPLv3GiJy/EUuPkTkOJ5H6YcZoXOGuvMWuynUdR93F72dyDI3OHUPp84gOkFJlVSf9FTir0SxHXsI4Tg1ZdlToRspHJlPzsL0wxrnvOrnHapmqsxMRqg0yeah6Oz++xYDKKXmj+fQwgLVelPHAllJxydhL8X1Zt9Im/dMfDiFQhiy0zDMq4wcwHR6nSQjcpN5ueV5U9h+GUKbvKAQ8ICDnMM4agnHyGXH4vAzFcBS6zTr2x7cRIk1Y2t6dXoBSRbTK/UbfkOl0g8q9z6f2k1SF8VzdDaXKkW2rIz8hWoN+q/+JklLEIco4uRFDSoNu+rUBS0uxKzBBEaMDQFaIgsUUMKxgW2FpXl2mRqQ1q494fHXfYN9+sez3h9/ffrG16eEU465eVFEjimt4ETSVqCCC8wKcEuprVJfN0X30cf4DDpBVgFt1aVk4oYwN0UrHni3Dg3vGy579SaepVHSM2QPcHRRI1ogDiqPcUKT4WdmwVD3P5zISiXbTsl13sWo0GLA7b11HxYjsEvc683nZ4M07StqlxusT746JpmWWS2MCS+30zjA+ZfPXBUuiSwVkslRlhSddgmWCaubpgHyc+WdsQ6nKMRCXhvkq7so97bsyC5gxKUUlVqbBXhnzCDWCkoJz5ahAvwKS0WZS2y01gqzubp2t3pRy4Y3+iYE1VlwV6p0d4uh96aqvv3Itd3Gm0n3RJO9J8/2jSb2Jnaqhw5bdMLPxlYdszw1xbsjmlKcWjrWHBegEyHPt0HF3bTV2deDhaBhstcLyjMwa+9UoS6aQlUtaZ9okw2aa0+Og6rV7Z/qQ6otzeXmvC0tk2WMzZzZFZg4SL+1V82q7VA/y9ZvA2DADyzdNDS/8PRvJFw6VXa1OEMQm0qBNWouVgrtv/zpFlI0KEwSDf/366/vv+4eHv37+5dP3N0cevzh89+a44ffJ8eHH409VjFsfVs1EPmzl4RB4HG0qDxwJmq4UTowXXjBcCv7OhuTlrKXprQEikvmuZ9X7gtwzSrRwpAP4Sn3Z5rVTZXTL+7m29kgaCS1vXz5Mp5ydprTxtC9wT2FWSWC7vXtcaN8gKQXo4DsBlkgdFgOMpIWAtpj0lvdHr6v0kgoDqGUUkuKcqeuawetz0yQrNBC6HzHaeEpeIGKVoa40mGiLWTFq83ptyLXkcMRL58WuzQUD4GiYXqwSoESDX0bzzfzfgdOv51yeAhePK3lOZs/y4sYGJAUVAdoOo2wYU5o4QNVLrv4t63A2",
  "nk1l1AviC0um4I8HSdh63lE8K9Ou5q1sZh+WzIe4CSNUhrx2QqLamH2a8aVvKDkcVEF5pSrFkzoKr9TPubREAI/TmrjKEq7Sx0uV1uuNTb5PfF3eJj7oEtUzrxq9leFT43CAHi/YwxaNw61uzkoQqQvbyEVfithQaPJ1aRXj5BIzlXHgYCFM2ZyjzKIR117H6lh/w/972abfliNpPa1H53mr08HUyG5LGiopUVWJnc+XZvLQiDqUKQBNn5W9z9OOsobKYQDVhB60CBXnp/uyzGaE6Krge4eioTFgRwbSyJ+OMsKsx5ol2NVxqi7Fmk/LHt2pUSJYpXuSzBvKiqVe03/Qsq8OQgSkAljuo8FDrcWeHW8qpTwJVs2clRmmaGWsm6dbO2UAjc0gHGy/CDqdzmAnHIY7na0BOiFLm7hrFZSzGas2UAEOfg3MIaD5NIv+EwYW3qJkqCT//PGNUsMpn1ml7sHDYx2CQJjGoXvX2t5jrRm2VG+fs+gPGG3W6kvbzVWmbw2OLMrJJGEPA4dtc27fAtdSjZiZLuti2hlQHyQpK0z0g+zm4yzx84VMM0HHw9SDpK18HE2n9Rg1TaZvaKckC5eGbvnqeim5MaLF1TCaRmgAvrDw7kdiCG1Nog936/EturUgZQivy6AplJBrkO0tx9jmUQUgaLkL5nCDVj4jprDMN9cQUfvOIQPLbdjbpch9FXLg+PMcaCGulmeVvxbWBTBMMVnhqby+0rgs5RTUS+v+FfOh0RZvyrSjjFhLi7i8u5c4jzpe3hrOoHpSfOLEOZxlhXnCWuHN5sKoS3KraUrJh6kJmu5JyuJRHhfMroPKJ+Ym84gIlrKxW9QNEEtzQxhl/gPmhvkPmRsuMHHwftRFo89drQ09xFw8Uu95DSclvW79493JP3oqZhBMN42vQsf45vrOfjSfO9hWeK2iCzmYebPMcht1g3Q4AxiGwWWhKMLjOMRfsJhkx4+JSlvVcE1Bcpmj55TSrKNeS1yK39txNMjbv8f57+1Oa/NFa4eeW+h+14LD3brMbS+CZcOIS7RqojJa+hZmWZrRR3Z3OMbfjv1hlhdw2OQdLgEp7NkEA+NYH1AOyIWWaiNgj7IEFhsW09OTQ3VoS8CZT4LDURQHGE8Tvu9HRg7wm4LWBnXOokvrLzXNtr2rVivsUfh7lau5mppUuD1BR70AYQ1KpedWgdpLOsl2j51j5vMCbaXxjxZ1/cI1Ytn6sq4w6gq2UVd/WznAXuh0vM2Oi5GBYFo9W8l3mDcUXphlMPiPL2T/QnX888mvv0B7KMlF5zh81i1qV+Se6Nn/FCB8UJh+2xflWv0n57W6D4oEARCR4M8f38mvLO/CbyfEbQcQYKAQ5X7hSa3tF5SkEwcHN2enlnRW0DlysGnAOunYaJp7xVpAW9IrDGPqbWLyiAWP+VXeFd299qntfUt2+9KHTIq1wnV7Z0AV9c/SG8RuX3hPbPsJUMgzX3/frUe1DDnBLQETL2oOSFGHjA5PO/1dXMN1u4VfPAT2gzgdOKeYwuD41St7PW+hYy/BEyXWw4dXuQYULbCjI0zfu0Wg8W30NG1Di7tD4KIxZ+WsON94gf5WEmQXKuYpY03EK5itsDUrojiHZU/H32EsjmvE68oxXpfe61gXFqn4XqTf81EYIpLD0bq78an9aJjGud3vyncw1ZIIOqkXkBfO9XDkUxohQA3O0xceP4vfnc0OeoYZk5/pnOez06Df65UeXutbiC9dzE5sDJ+hRg4r8WJP1s7ZoV0fi+1NY1tPv31r9/52+q3v99HPx0Llb8E4/BWQRmgHtwoRmm1gjL9Xgpee9ncRd0fw4AFPC5vafbS5q7YcTmnpuARrAnNDwtrebV+4vD7SbW1VQa9WsGfvwtH0bNop7Djudnbjl0Klk4/X192S4zqN+7tJLwVQfGI/WVuD3+ubff7Vc4p1/OthDV8W6eHgffiQmm869CPvwemiK+zCpZlyLRjvfI4P9rfM7jnq",
  "yegMSqytQS9eWT1UsbE9vW4udbtgeHUKTC8pg9uurTkNNfFR+nzRQcnTSYgxyuW+p67yGl0KPvs2kneM7W94DHX+Z5kmpExODRvt8IERLTxi6IKqYeff/+//9X+30fEQM30mrXwUnUMB3CpFJhJ1iqWm7xxo8bEKiGGei9P6mL1Ywnwfh1+9y6Szi/lIAakGengCSdHB7PwclsNVaIFe2h5Qzxg9CHNKs+lh4OMTPCb5qXzA3M14YPXIQ3my6DThab/MU9gT7zYT1+gZGITnVyLGUPToKfDLK9++gf9tTCYbQQBYR474NbMgFHxQxnfz7Cwajr7jYsJzQg4E8MCRavCBLojgYTKLi+i7fk/B1rySRnkUPsmzlbX3dAR8wHfZXt8tOah/1SjW7QLmL/djHN7AV0JUt4sl1FeUqC/U2V6dVFJT+2e0BlzK2crbh4el8QMclFqm1LW19r8dsiyco6HFnIMHExxquMw1JO/Ga2uvI0zB5XDKVTobp3m/G7vy5NwiBvWZIck1wxdXYjGeAtj1YYo1DTScqVvEKLOuwp2nqcS8PAAMojvD23ibjk+g5yIXHgYz60qvkJmBZf/d2fjJa230paNu6WPZcnrdb8Ht9sL5djR/7Lq1ArCxnt0ib5yyLw0D1Bus3o2Y34T5vMhm4Xxz/v/8n//H/Kpcu1mlbgWqqP5MYt32qQfsgBHnsuZyfpCCoC6SSmsElApKptCURNn/dmBOm97Wwj1tw6yXfz1dwADd3SmN4Ozx7fR0u7/YwL9b/dZUBCfI7Dlbnt0BskPvN5ffn7keDb9k9xaANQg8+93ZQoKDFS/0HHKNiQjycx093KOBh4G/BBDVq4gzdJxR/CbGmqucBRxRdIGX6oFfGH0+QgBdDlAeCmaWADKrWUkxVq1Oz3H7G2IZbgxkmamPDLr8/YVREIZ49Tntnu3laVZwmSDK/E3ET4J/s10pCrlAoe3J8DsW/U5JWU01xbRL/PEU+SiHsh+dgIQnLkI0GXlThBMngWNsY5M2baFcM85UgTiShjBt4R8aBAY5zVT30xY/sDs8i9m3C80toIiGY6l0nKuOvRrrzl0VZVeF2VUhu0IHZ9nPwoupj7NgQIH8Q3fRE3Hc3cSEY+fT3tna+bQ55C5+dhdr51fNn/H7FbMpzKjOkZWS0XRTQ2ovSCrWqqAY+fOZA2I3CIdT7wqJ4ZQ90pAf1BGXQEjDsBXpND/lCEV9b+K6fdmZVcfDcDKcUtqddrlXD2OGyCzek+6VAtFL6PM+CmSELrlUiPeSBgLokNZmV4E8QmmXBUk435W3E6A1PXVotJHSgIYC9AUGcqmi8Zr1XGIwRzB44o75xKva57WJKEpJIlfwnSKCenYs8uI7GnerV8sTIuzOsCSHr1DbZfecB/i6u/e6iv2AfKmrjXkA+LdAFbIo5pewiCMKr5cqTPxaclfe4Z3NSSvLOf6eX4txMZuz5Vy9nfl8ZTPu7mWv+Vjy+jJuWLj+4Ypih2WxDSzXXMr+/l0us62LyqN83XUuvUMEQVjUQxxYWVYZsl1KuZhwwW5ZjrfJKMYvqJRkrLqX8jAcapbt9dqaVCC8LhUIwC1IDYL86xtlGI8QB0I0aQP+3ZL/SsH4tdt7TRjzosuQQRCND9xc/jUqRg6M2abtIBa8CsVYFsRqfvDPzQNQrghDHmOrEuh04Av8p5WkIJ6ub+1shTsIQsfdveNq4AqTEnqvu4fOpeu96WK0ieK5f3pYxtG43Hj+txfPnkI7UK7vYYHtTq3EdscsMkmTYuSfvtZdvHDX7c6m7VXfbG/afRDpf8f+XntGe+uX67pLLoEd1ouUffa9GP1wT+0O/M/2KiNTRRanasX6u29gW0bdkcIDxxrzfVGc3LVz7F24lTVSgPNlbe3LXvcN7Aw8vISHzf6CxODfqq3CvgKKAhRt5DRp/YZMKff1rltViykMBlQa978k2cZz79T40fdBdHqnk0QNlrqvtq+OwIDpgdurvWBo",
  "POzuvSsHfOi6/jsT81Wb0HM56v4jd648SYkQB4PsOoqC8DCNcwNRlsB6xLjoDYgIb0oMXx6B+fxKl3hTOx4Azrez7ALoqN/xRtHFCPgW1GhfRPAwgdM/m/hbHrubwEOcXvvbXkYm7P72AmD9DeOZFSdTIZJr540ne5TTPO5e9mrySO8Nz9l/I9eGayg00yZnP4WKZWsa8xybWOXw9LhKlPtAKq/SKLA6veVv/nGlFY2/jiX+Oq7ir+NS6OgdK4UcMAnH3qVb4wUWuyMapgPTP3aNo/HaeQOiu4C/x+VhwJWw5/MvkgT2Nv1cyHf0QC83Nn3ny14u4OuXl/AHfnfcvxHztcCTgzdAXRbERh6qxfwjlQP+A3ALQ2CbxLBAoz/gDcvQOWtrjxjKjuCdGV+BLufNNIWVam4ZeqR2ObQqe820kr1m51AlpLB1lmaZw2ZapmuiqpV+cYR3juaujDerLoqn/5PZas52TbkClvvDovE+XScLW3EHe0feMLop+q0aOpA8gAPlbkbmgyp5mBHaE5FnU6B4y4iTgWmfOXDwUp/nuPYT4o8vy4jAULeRhazHxMZtu9S5uO+KHlwZ17sEM1KcX0mxyXMGDWkikA2VfJb8IxlXickP65j8sI7Jay9MhE1D9msFYLLyi1y3vuv9DxAjGfbAloKMCRzsDazAZ7CBCEYFr/3MHqE6/dmKDcQq8A224vTU5CRtlZuAvWHJAUUzhehRnonxiJwG0VkePpOc1CACKI3bsmij9W4ctLeilVst6TTsbo128Pt122KNlmtLfrvv9qUiAZhiDv9bjXyN5+ESTwO6iEgJ5LIJZg/vDXa9yvLBQpS3kSbxjY6Xm5UBfAl373V69i8iGlvOPus4/oUx48k+S/BTEI5FgYa2n2bZLLGcf3G5ff6KVmKuvWBHF9keFdiEGvSwjUhRm1YsR6BeBSvM6KnhyrSEAwzbkYuMIgxImOHgFdGUDLOXnJQbIo5zYA+Ss4xI4wCRxDcDZDxnw6xCgh2BI7PM8HG70/CVuGXyFIw5txe9Jb64bE/lOtLfKu1VvsYMzmz+GofXeCbuhadLCUy8cs3gdPhw1FelBhelgRltDyUZkhqo0kGoaNH7rvrSszHG61XI+Rf3PuHuL5mXGe2hTVfe2B5/qbX3Ftij2R2xulfmeH98O9JhmaSrgUTY5Vv0JyR0tqrFFYaycXhe+Jyo0qhpURdDkXzFmzYgcneGvK2aLokgUA6PMt99ELzDpQR2hj0g2YScl6GOuGHU95hGhb9Puzbd+Knjxh7mZIRgV0IN3GcbWG0TL3xVdY5RwJWb1uUYsH3vyX3NRpNpPaIBN/lkaday3RNSft3fMvCsavbSq5SdIBDD2VWvsrf44c6eDYZ32Voau/xx7m+J61si0DVorR2HEuR7S6f0rJlFxI8b15nA+FL0Q3/BF8hkw58MDtNRyZMVo5LUSyJXyoYLfVaGswxK+JhevcDZlcxZec+0MEmj2UzPJDU7B1tManYODjFr1VLsdpk+csfIOl6MatgPZoFveUZokVFdt3J2mQRDnJrEGGjN9/uv50TM9VocUumgxGSHdcZB/mVE1vAd10Ol1XSA1k2FJTkM1/9FaDn+UKqGiUsoguV5nTV5O8AXmiX8xX3VoSqbAYHd37YZbeq1qOfDnHJWsnsW6OXoqdxsKY8pAWzlbFEQe1qNWxZiYlNcatbtbHo7rlr12ro8Ulrp5fc2iNqPnGYFiywFfOCj2it1f4RiCqdtWLUZbMyI9kgPTQtQE2XDybS4qfngDqILe68mwsquaiSsx7ZMFKuLWCRy71KOrlMOvoTe3sqvhkKVkXuWdlRWhq77XR0Z8Le+7Ql3d19nF5ZXHL919yuBm+uXE1p5f7nU1mXrPB3Ocih1ifc+J8SJYJZsDIcOa8vN8qy86k93UcYsPJ9Sc2trTv1VGVsdALd6PXFZyYfsGdIQ2mjM8ALa+5A4wqvIgGYzWPRSltR2lIhfuWtlSUkq",
  "YtOS0pFY+FLbTOLPekOkiLq3ISU+6KbwBWPJv3VRcyOLVAt4VKC76Xo575AZAVKKaktLar6vrOut7sNcUbnph+q+hy4uqqrAXR7GSh37Ya9+YfKo8QJGaej4ELqoodpUM1sYM4POlmal3tUXVi5g0wJJRXS9JeN1HewkX14DubJpvenA3t2z5+PQmXp0xZuihRGFyDRbiO6pf11AfUYXp9J4oYSNyO17qdka8HJ3tFdedKq9npYJN5Vy/pj2ELGuzGWD9xWALwko9PeS/FHQ9MPGBmSBft1MwXvTPX1NZICKV3kJbI6VlKW53THCIj586e59qZPfY6kTRgWrxO5fJHb/4qr4+3yl+zl0ltWHpinIt+tvG1Z/XVp6KLMYm/Jze6ccprvegEeq1DeLvlduDOwDmXKjnR7qQohJ11bcbL5+7N7ewIjrYUYNwAUWeglq1bsKkPwzByCpwNewtBNfxgzqXaWNdyFqXgOEp4WxZKmO5TqtGkJ8xVQ+pdnhP3NlXaqMI747tsn/c3wFkJ3t9cwRcu1xmb2kK2pgmMN+syFRrq5/i0oskemeGevx5WCPrbAdsoZkn0wVz0dGXGtZB+QLPcXAvhOhgm5RojUWHzhslhlwjF6XsZPIy0fGPYGGDY8yDkBIE+SgP9KNHXVgpkfYCr+2t2X/QTQOExFH6HKRKDOpM3ZOQ94rr3Pe0lHtzDTWXphd3usvSgG+rY59X1LnYlpKmCx14g066j/qAueq9NvVhG54NhpzhuKecpcA7Oe2hc5ZUxBRaHM9/NcjA+V23UENirMHnQpRix4aOOwqpAMWsNXQN9AwnWMMV9AA44ANgE556u1PsobN5/1U7059S/qACVhGV2mPc3SryGsnnf1HaIYG/WEzJNM0LldECJcF7SDxgi92l12X3kbw2gu6/8qd1FMnyt2N1tYCqeGWNGGmLa0MUyr1USdBm51O+72eg3+6V245XOlKsyKyD3v8PL4NqgyudgHy7TIYCElTQVWZwwEL0OMR3RwRb7RW+SfxqRmWEROClrQUM44CbAts4gL7kdZf5eUFtHsUCQ6zqlpQhcoWpH5dJ7ldug6pTvXJH86dpED4IrX3GGOucMh8woZLcj+guETu6leV3lszcnibSTCSeXKSC1pcnSOHzLpCtEbqeFfdTpkzp69NuQfwevCyMtvdwXp3s9NROH9UOtEFgzZy4AIDyq/bHB+zWOH7ROcpMM2HBt5gHdtF17rpeneEkVau8C/7hHkTNrMGTmHUIvec3F3cYAqSqYIgCTyPb6/YnezK9COTlPjMu+rZ5CKLop830Zf7Q/Z8pHD0zsT1fgPGLzTp4A2Qyupp9swV3sSBV53Umg4O+akZJPQfkoRicnFNRWUudDIirzNeSfeWb02QfSZZzN/y+NbE3+Zo6U8901LM3/H4dsV/5s2y2H/uKXtV/4VMkPOTZ1orw0+E4VksgEp4+h7G39z0CB35m1ueaczlb24vvLwrTNt34ASLtbXklMffR6Hg304WXYsbUcxViD1nbGShGuhohFMZhdBVIgNbdbp0Ga2vguRLV96kc6gs3eFGcsp2zf3SwuS5ulM/LeZzRvAgUrK3Ci3ughw++nWz0IOoarBdwrtKNQ9gL9CKncMoBjlsEgxdXORoxr0bdpFQFGmQ2toJ4/SUX3h2meiBAh/z7VnUCgZVe3w4XPZ64DkyOD5CxM/pABZibPe4jZ+Of1pYtm8U+BjSAeypPl7g9/oNO2C7dVmn7+LNh86QqsaGSTJ0nEq6/8jTafm1s8CglfT+OgzH8Y36tHOk+6jHTqbSBIZRQsUp4Hg1kDLftGCWNtXe5nP0ji+jKvNakTGETH9n92Bhx2UAZJmZbn+hgxzbfbpHVfXOOSyurKfi4aoFo3ryJdc7JQuGssTThfW6zBuLQaGwDB2TstDmgqNYQBsPiJo2zOAU5mSQoDzG7b2DMBOUL1DsWe3/j703727byPJA/+9PAaM9NNCCKMlL0qFC",
  "8VCLR4rlWG3ZTmYYTgQKkAhxAUOAUhyJ3/3dpVYsFO2kZ947583piSmgqlDrrbv+rnMoEofWsFx1ThYJKfWUR4W0tTPymgX5LNJ6MdZD4NzwTkOQCdxRgcZJtqG0GZGN2HMasIHL9rcvj9KXgZ53d3cSFilLyUkYZB4Y4l/lk1GLKPayJtkuR9jX4iAQmKwNhoB5cdVBLzuhjAfA2nxAdCuJHlsscRuSn03SzBYTZBwEFtZauAy1/dE2k5ouHSa0HUjYebRHdAThfvyznQJKUNMdlXjh0b5EcJt9QT8cs256G8+jRdxx58IuW9nLF6+369ZRwqes0U/xraqu1u7NPETqoFJ3UOQMGZxNey0UQhV/ujSstRgHFxdMtMQAm9bJumS4St6KDFHrrec2sTuO1BopiSJt76WW/JUqNQl2DSivotIdlbkNZP8hkjv1qlVRS5DjqlriVct+dfH3LSZnQDrCZQcbEmnrZMPLC6n9HlNeUhgieVQy34XXtD+uk31Wp+XeeW7m5V4lA4RRBP0hBMkqMGkhCtRazD9oXGqdvVZmf+e0C5gN1aL8hpbDEnTUUjNCtlrtfc49yE8xnhk7nAX3vbDfSprMlL5j16tlcJ9OD0i6beHqEwslppKVXX+XA7bF9LchyKW78TiLHVwAS98MHJDvM/MVh8DwEZMk9aOxYPOeYwxGEgX3wsJLAYa6QYaslLxM/bIWQSw0TjejHVnz6Cn0bQSZPnA2DVjv9yIZ7l4g8jUIvLmpzq3F+HJ+U+TR+ywh3Bn/hTC1DV6Avu9W5EUIjQwTaukps01hWX/XS6pmE1fkd4Sd1d0ypzCQPqD4+2rWcpkD2TrCPJRucHWLqhFVsx+wSrJ1b5ezCy0D6SfR0iDpbnGxkNVcf5lULhTvP5EBCMc+ArfPCHJVOD/K/EBSk0eI6yMG7DVX1cwHpDMdcIqVqkQN2Ayev9rZfnoPiy44qfN0ZkVQP7O9eUju2GShhMYkqjmj8CaxLmP8wmfX1hFULCrM4hrLyQsJrDHJMVBHTCJyy8h7UZ/14nKllqde+RS46oparrnAxuS5ggB8RhWG1dfPsq9CsrG6jN2UEg/205xL40PGbJX2khBPrO30rLxQz6pmkOuWemRM3FSUwZkozpH5zpwWmdKi2FMpGn1VV0XlYCp/qWx8K3svq5W6Ll7A4lorKsW0ZctstqpAYXAk033VyLCmkP1WrURPbUHeuZwutmLr8is1PT3+G8POjTbsBcO+FwdEIqF/P7YiRp/7uyWUKSxIKjIhwPi741WZWh2WepBLG4Ug+VNWPrhwUYuTol+SzsW4pA7FLNKi8NloeI/O8K96bkPfQJO4y8tmnQuG9jK99FH6le4hca17yEXgusH9HRAcjvWvNPxkRfOhtoIw6ZRGEN/Mm0fOHbEw/2XC/Afzg0g/9LFlyZWjYFIyJnx0K/LyYY1DkcLW+NQ+fElovfzlI+KjpQJeD6hTw8PRJqFQWJGYU6saGBQuISB+UjrUoswxkNqfDFwAfhld9A5B7MrjWhc9jAGCZljumEexSIn66lCh5R0jvrjtkCeaXulVqPhjtnJDURYPX4tmMUeE3aphAuqpSn03yC1LqHpYtNnzpjfsqDiaUnX1sMLErk2o8ymtX6APBtuTE2jrN6VWzlCtnJXNwfosym4FuQYBKR6gcXtvGJsQDIj/8asXd9zSfNFckhLQlDLIiEn4xkU77W5mnRfc2OYmFziTV7aITNsfVSh0oiwFbVGfjW4gRQCKDsYuSaCSf0HFuCMPOSt9+62805S/Ox1vbHugdFy3xVFdfnA/j39bJBj/X/xyQOx46XGnACHQ4r+BY5rmRmEmsh229QuAzgVbp4HrFpCKDF2rUFxlr5blxJqP24/YSirk7IrsweM0i/f2MQ/NYz7A8lgh4i8iTlMuFpXoEPYGP7LiApjaYc/gdJ3FdG3AqovsYojO3oQib+LP5DEYyNdwQrLFYJLkwioF6wm3JNpE4BI/",
  "jK/CxTj39D0J1fiLTbOfwVjYWPzdN15qQzjeX0WtKCBPnay1WLbfh54sbVpD4Z727zWYygzBVNTrWWFRG42ICJ6z6M14i+2qCxzNVXSBE202LFvdDwfH0rSlugPnmK7lOgMZtlYyj+EktyJKR4uRNcXkojr1LhqokkYjUcQkQmISlW1UKRunRBx4N2zfyzyZrXs+BO6ZeKDV5EE2pIBy+cZFJqjlcuZNlWjTDRBrGO/aYDy7Uc2dnv1Qbgke2o3gg2UwSMLPoe4I2n7gAbx+jaky6NyovqiXhd4Yz1V/BotRnqh29/Evx2xAtEkvRHOMjUsVzTaXy+AgbPfuR/HnljsyUySJxs08L8uAyylzliqlMjypMsLQpUqIhE8uehXlbUzyMw2dwwSHxJmucF4Pk5xgPjnxFfRUPegHPyOSnIAMFAnXgEZtwpl+P3M3CNlsni6mkSeUJqGITEX4ehGx6ibR5smha+AV/U7YVGw5u7C9XcPoGjE9b3Jtlgv9jjsA4h/HQEqoB4Rpr0eBrwdwQMRbM3UqvSNgUPkWxoY5t+gFq2MHm5/j8Ti9k8rLUPvy6kvzKLHg0NBXTeEhemJLgDSB/wZZ3goR4G+ewrnF4GJYmr7QZiGkG1Tuhr2wCRJQ1G/iKDo9vVtVAi9qBv8QVWnkFB9kDv0wyTiTF4zPLFicorcCNhsGvAnboQWyi4B0e7KzK5fCygoUz2bsqB+zWjgPpsiQYKUMIeDG7emGrPokwdRfWc4zLHvUAX7bRcU5FnYlmWmZheUyYUk0bGPBJ8DTtIEot+xWxbp5vE10k69kcc8sr8YLjBamyIb19blcAILHtGPvOxwtZUCCvUfzR73u8D9CY6/9u5elulhtWfDcjtJcptoW7tpig+jtVXYIFyT1KqZzR1tEGCOZOnZgZyFTgGm7MAfbYRISxWrpskA2sZhUXjdnOlMmlCIrT/A0Jg6VtTI50HYKbdUn9F8FRLED9h84Qcd+ggDFPY3Kf7oKzY1XoDAiLh/2mPT/yNvbu/n3yW6+seFTXX1SDsJe3jdPyxNrO1W1lcAWzL8/UMiA67aqtoduVPzYFkvwEy3BU8Q1I5CFGNdDj1M2APytmBwvae8lal54qX2EJK09lY0GNa+TSWgSX4Ld/CAQXJFy9B8ePLxz1YUCRAx/uEt6p3dLKXva2im1yA6/s3SMTNps1JW3d4CXbWBcas6VvF3ZZlu89JpOd7yYUypb43aTQFs6dah4IG4uK4G3lX2w6ZwXMmrLlJtRMgoHHDJKkZScDqNsOV4TVL8AgT+N72auGZ1HK4IRen6Zv33E4Fbwn+uGEotsEcwqLHAohC9M+9sCNlVYYX+bid33JVa4GWkrEJds+bgxbtHeW1iybsl2prI2AH+60KYxf7fk86JKwqZ/2pzdtBPi9mmebYH6R7T5JBo3LWkCozLJaNP3+ujHdEVAYXBaf4qBa5jE5CgIPOVvBPCTtYEz1rBtP6lQ+mACpF+/oNHRpoH51fKIgBZeoJqB7i1dH66uQnV96C1+BKsbxFJcaqod4jXrGipQD1mJsclnBW/KL3dBePm4C4JDx6DaxH640u7Pk6DztGZAE2qt2ai++LM2/xevX9Ta/EVKYyCTWVzvGVG1DJb1UN8haim+yEEgQ2DnR5wCdva7NcPgDeVsodmJc83WziZ85v/OhcKcRpOtl1O6cvLqKahEMykFrf+tGATNgWEYRFi9DTEtHO04vzpQHatSbsy3lEQIqwjzv6gJL426td8nl3LuAGfW4eq4OLr2U77gWSq4KDaBT2HG2a1Z0AFuBf8wmrFDhYvNEFerF65m0OQdzdAJHvGuvEp+bd6M9cBk6K75za1AkxlhOByr+QOKqAiEaVUCy5RgZP4kRAl1RVSxsRXg8iG3G07LLXhsBaRQKEw08YOA0HisMOkT9yT8ifRLUbgbddXCSY4uA5ymGWE4MDN9XWGBgSIzUW5x9mhdWuGIyLCJQl5SkbULtZ6PZDSr",
  "y0pqZZtssf8ePxX5rbVmk1WayDHGxTxYqh3K9oEMHwLoI5OY5IvAEQln0MDGX7CUpJS4kL2OQYQWBqplievBVFTKe0H57HhS0l20891p84pwdWOJpqv5Bz+QL5FC2K8n7b1JPRcxMbgI1QqSiIpGanmJSRUvoVojarGyuSJHoaoShShVNcn3RJFvrPRbqWxv0qTzPGnygZ40BZ8Hv/hU1wKb6o9MTey9GXlS8Xn1OxxMiSC1cFSD2/ZEgaJPmgIopsO3NU6TBNzUP6UykUFKNciw9P6eBAPYAzNK0Qvnu6MaZz8auLRIx4XosOE8ltkVBvK135pp64F3600whOQ7+D+3WPPWG+h3XAsPe8e7iunNtr+JPyf0k9+L891oqE6JtajrlFyqh4diP6trqFGKeB0+JSZ/udDxL9VZsBcS1fYx3ICITYsTYZq0L/mZFEpLqaQF0gNKO7zTOu7f3Q3+2SKMAbI+oZVVjoaU1oLJEKAEYndKyAHhVfN7oqd0WQrVKd51DE7Adw4Lzt+8ZBO22vMifEgpguQR6FRpP6WuU3SQS1r4Asun97QjnjBSn91IOMFslVj7Z943xao8R1KOLyrCOCiKPZH05MrS1W3to4S/XkNU1G6lcoKf3h/BImDE1U84BnZn2queLbp/i5xdl3zbDR/EZ7LHiu4CzfpS2rqqH0LNLHpCyXKZzyt3ox4P4tn6eBAvjw7lPGo8B50sEd3TtKveMxTm+Rw7IgI4MvM+0cVgytrvEwI8mEbeoL03gMMJ8zDREeMR5mwI0rYKGb+C1oKojVFieIcsglS1TVDz1H10GAVafw23tCe1FsFMtYpXD2LZjxHQMrny0np9Q+RppcKVpFK/kb6AUSqgBl4f7YUVfF8AqSBkbuNW0QGU4yCC6leYfwMqe3TL+I2G0EDIp+jv4KpcGguZc4HNdZ5QT8Akj8Pc83k2YTJ+pAhpxE21m9ldNBow7QtfGtaehm1lqi8QUjsGlvxl8LAknWc2ZNU8/s3d+4dEwuG9Z8XKEjSDi37MwA/jE8blmi4m8RxkP4nVNY0/2xz7+5kB9JgLSjSSZqC81grkk6iLXCZKvmxJJ/F3S7mQ5nrYbZezaEzR4IBWh8p5QNggsrdDWbjFQrfjosOOlKq/fo5K7V58L39bE1ceDRkE2C2XYHlELUJ8KU88m+Lha0sLPXPq17e9tXeh9HQf9ITRTK25WfIv2CxCerIHnRc6VkbeQ8lt56UzA8mZgAvgDwOBL9E+WQrZE+nttAoVMXsUFVHMxue4LRLBVewU2hfmTIRSVYq+C4/Oh1NGm5KQtd7Z4eutn9J5tEVh7FtnSGfOEO4qcCbhKGs6O9vO2/2AEQUM2cVX94OY60q/F6m0uw5nLU7HWY51V6uDVoilEfE+i66CZpRe0n9k7DuHwc9mOf3nd4yDN5vE3DN2i0ZaIPzeViD8LpcFYZ4GSFKZJZBtOYfpZSZk+a0Chq2yc5xYhlYlNgVJO3x48OhvvMQywRdpWSGWnFJH/mohaNBtjOKX+0kmFwbaoH+bJUyTe8f6C9lJaSKFTR/CbRCStfzHcKJuXJcioplaxcKxkAvL9D2co9ljjkhLuT7XFKVilg9l3Tv6TDpJ585PwzDPurOZ/BA26QbPrJnf/qeY3mfYwIdQBpRCUenMWppBbA7YS8PW/SkuLYGosJh/BAk/g8Xwckxpwghpe9/nkdw7dF2M2jxDNhIwpf4RoHBWr2kaBxSiDptkDAziFIRR3CHQrhTY8RN4MMQxiJIM2vjcwjSxu3gmXhpnQnYC+gsTXH2viXbukigftr7B2nZvuS4lBir2dxP7Jgii/FQGrGIl9ij5rho0j43pU4vmTRkbiZook77pWnSvNFn2VNwsJuNwuMZUfLtdmgqu2+mA9FS1KvaHhsBthY+yEppzaFKFEv/Ajx/jIoocSal3ko5OU0I1FHY0NIHvydsIh4D/v8orjmB1tWvcfCKBI8kPlbECWE2+88pQj2Kz",
  "hMhX5WBRcR+9B2KWEGIMp5xZcRsVgHXXRHF0iCG1sBzh5x4eQMJIxD9+oBzkEi1XPqQtoP48xsVxeMOqhxRtqv7iHxU4i0/vvbDRkAb7Ttjq3S8FqHZiQxmasIzf51dpmosew7KmY5yGtqutWUh6N8Nxcj1tzZPrYU4Jq0WfBntynQtSMq/nNUZC772fbevdoNYO/sNftoATjWl/1J+yBO06T+8KMXm0gdTGsZd9SHoOc1UQlSKTyMdjUmcBwQRycBc63iRBTuO5M0BgYr8Qhid8TBSlD8cmpQdBiMbIYotD8094fSCKPYmFo4Sy3wIJE4dVnE1WpRmJzw4Z/woVV0GuVarT9vYuiI35HG47K/GwwqpJvEvvWa9AuvrPAhCliHD4/7BLMM0xC+xON0CEUw7WdOL7Lr7HbXKQwvU/zdvjzs/e2CcsUSAFromZRVuC0a3MGj8jT74borWfAtBQoEWXd88lgoc+3EHVWxJcUYxB6VgIpORgm+XKCXzSRwlTz4zImbnTaHjlOvmcppqzvwaYtDGoa5h3HDWOTqZT4KbybnQDazTNUZeHbiewCjGmqw7g7pfnkdK8iUPr9X7Jfjnv/8P//hdxLrf83k6fv7ykf2QGxzG6zbyt2EoOjkt4OMToNYcMQctcR2IaYBljsYwBX8JWGXGnm6WYDlmlxHVsluJt1KreWaoUbSWZa6Nyj8miFTsdU9Gqs3We49lasVViTmjyJJbrxrBDmYaUhJuyr1Kb6DzNtkaj1Itdu0A76YhzmtRepy3K06a6/mMBnkSzgHCOMSw2zdHpArbzr95FtSdMIUZnV3oN7oaWOxs5513UevqfoCuyAcyLLDEpbIGhJWd6RyNzPNmWPO9NPE0y5biERfGBVo1hrm67DFU2vqNa0S7HohH9PdGGLCE/TvIEOtbiv1ZxelMaDoLiJEZCBPE38vic5ktIAhlba42S6smTHVW20Pg4RQkDe0M/gLtG7DEKs5Dt8lY5i5EqhNQ6/g2TJR5g4yKVgqzCx+YsBFEgCWkl8G9nJh9YVQo9wijKeTJjkUT+tlYx0OqWkvJ9RUxrV3hF1kQ/8I4yOvM0ZM8j4RmJIye0DOOZIz0t5ebCOqbTJY4B3R1FfDU/RJumDtAo7izx2Si8ysVnz2IKrWaIXvlczb/8bDZDMKl5NkxmVh3zuSq7GGRJlLzRnXDP+ZHRsULhswWQTKPgILxGTnRGj79kHQ7TEaY5X7kMBPOvkYg+x/gD6MJ2OYzlAu5T6dRaQSzKPLSKO1Cm9ceZaFu7JYnTSYRxbazeekSzJasI8Edy0o6k32pZ78VpjT/LrjLsRlqdMSQVdjGkrymZULRpC58I+xW6aOCf0lrkV8uMdvtAaUBklRTMwT8dEWypRgR74S6GPZHHfoUDgbEWzKceMjqnaNETzhwyQp4opo9HZTLACHr0+pBfmn4Om486KalN5AyTKIqn7MOBHb+ibVV/P9QqRBI1Z/9eur/OqOQYHtEvaWeCr9YzFfwR/gJ90yP32iweh6MMqKWk8l9xu61xqRV6oa4xdUmtuNdm691o4iJjPhT2Ef1wgHmL56K7IvN3cbZINHvu3ISTivlCfgyGQ1vuvfztNJwYzyp96auvxvcxiMVZSPcsxwT8hZekeTeucbH9/xeauNDYYX8d/reKrJnxaZouVO+4U6khcP47TScO3DrODnqELaZaTUwkzeCUdeuC3JHdvsjMEP+4EEz2KdC7ObpsYezqNexc+aawb5/eo4zZ/3ctQSqm/8mquacIvfXYCWVPNyIdvpSjoHpfwk7oT30RQ0GL9L/HTEguoPB9CdZbcB5k/sD0VCgMkr1a0VFnJMNHlNven7k80Xfw/2u3p3BSs+5PuH7GSeH21JjVqGcZpL+7VXu5cOT4E6MYE5oJdMo3xh/yBvvie+YvPKbTNTACENN7iiFeCU4GOrova4DRz2F0YzpB5EgaGF4yCtbKjEkaxwM4hXAUFk1H+NAKt1U442jc",
  "jBRcBqZ+I+dV8vehsP0J3nYzGXYEjAxFKfGWF5FKzRpk9f+1QH2KS66JxreA6xBWfPc8R0jwcEz/NaSxcVPLStp1BhW9WJW5cr/C80fw7oFVn8gUhuaRVOIXSfW4Kaio/SEFXm6RIPK0idp7Efst6bpCO0xQyvLEmG6NcE7SDlJGNsC08ND40M8C6gDs3vu0DnUgqkUd8IMFJfx+DfOMghLM524BQ+BtQfsHlXzGDGg0Fpgsx5vJdKM16j8anaF8xSZkXVcOzA1+OH/3Y5PzGCdXn70YF9fH2P5IQXsLH+0G7ujPBBpg4XxLr9xyIBeCF1eCECwIhOBCBjlQwPxSOXhjPiPsckf4c/LNhL8dd4NfSfdOhb3tBzAh6IsO4xDpWaVF4Rbh8m8DhuZGrzLS3mRDAXRAAZW4Gh/fn55TuMIZMKiT7DF87khgHyht6XvLY0HgGoXaJ5V/bojhkDfBkouI67aIZ5S0hwXfFUYSUmnCr9p7V70dmdKKf3LSK/l405WRhFfBXXDd903co6sC5NF1565lO2/CzsYPXsfe3LszHEjrHRfRwDMMruA7Q8qApzGD/tsb+mtABomOFdLd7bLBqNdzz6QYHEqnWoRFlkJ8KH3K4dkR39Eh3834RF/GIewVrjditmDfC6Wvc79PHmYc0FwKvPbvp4wW3yurk8OCOhm/UFQbhLbaAIucssogZA0BPvkgr33sFknQuNk2MMCaxWE8FMj8vYATsa8fYyncV9SqEI+hWfrF7dpK3bBpqX2pvwWRN2xaal6aNK27DZtKkduXdG/Y1rHpuwXOeqWy9ul94sEKV4iWP3tDM3ydxlctVsqi8gEVPTdlTCxgCJdcoCRFcrGCvGmVZQnSLEeiJpUhbXCktMP1jtlDK3hfHzCgvf0+OuNINDg7rN/YhAaKiuWhTRlCTQ2eu+ZuPDMVNH/x/jvTG2+mt9yZ3mszY5fZ+pRQeOLgq2q9SNhUuhNrL0plxyN7sU47Inbl2f/rNlnFOVm10czzU7PP9CZjrUTHJnVqu9Dy1on5QFPoV99vqeofSYoy1QmhjgJQ+9Jqv0LewY0mBCLcaMZBUzg2PyMZpxMlHvFsEtMeTmmLWa+Fv1Gp2qYnEDIw2Aa3NDZjCke4reRffQRFW7W1yG/Snlm36OODSDri0VzuRLcCw2vd3Kxf789T5chT47+jGGTmuJDTGBq+gHiXD8nfT+Qo5YdD6eKGb/lUA1fkbsjnPkHTGBWwnHQ+Ez5B8hXubHYRW9a49ohCtJqyUDE9qsqK+u/xLqIuhOUuVPsUacGrAAsBe5Qla8z94Usm0OsFQ+Trhn6QGvhbxsUwDwewubr7bvDbArqAO7Pl/kv+dAlfizG0JOVT8LGOzlwxj5PJYDHPYgl5pR5s4RmFXU0kCD6mKCl91dzOQWSfky/ZzB84dlXsTRbH1Z8CBHjFZhUwTeb2JLzsocLi0cuHBza0sGOGJm5MeasJPnleVUekpGGP1+rtx3KQiQNl9lFBQVV10cCFss6FeDPlSGEicOYDX4khdH3TK4O0ssu/6qr4sypx8C4HxwK7rAXYIQqwiGgjpaEriRvkXbf3rgU0zpD9yQhhCCQDKJknU5U39K5tTaWc+t3FRgWYbXgpPfgIwwjljaHOOD1I51E8xyyF6bx1G869TQoVe7697e8OwsvRNQGXGW9ewYtKsP3CdzcxsH34woK9cN5YkWdOFg/C6xDTzF+pjQZVaPXuVhsDrWANiXK9EDcpSRhKy6yCUWgSpmke2y6xP4U3yUC4Cw6ScejAJshlWBoHIgBZodC28jYub2EZxPKYNlZpsJ7e31lgSxqY9RGdVmRUYtUWe1aIOS5gtK7jgGlhykY6pE947TofGEOjoD97vJsiXlBgdWA6olzH/a3ZWgU2bWQCX3EfXyDgEf5diTJ0sYRTVQ8n1WgUSA264NYHgqtMbKTpDi8v8T7L5NVz197b+p+dzZ3ezvP+FifUuvP94GpFaQ+Kv9ze",
  "foB/XtE/z3fgn1ebvq5fecb/N08zxlTu/5MwrwycKcdT2FQ+neHi7q/WTmMLq0Bs0VQpiDIbDQjZIUpy+G52BTsV1XBXGImhPbWKNgGrLJsESKN1CL88/A+Q/TvP3/j2Hy++iV+h99/J+Tvh+qeTmO0Ap1u0P4iTD9+SBMhLZ5iYDK6QkoWgnoxJW5o55Yjhnin6ZoUcySxyMu7oZjHH6XHoeRxt7XHGBJ2UYhQ7P1AZlVTLhrQoLBXbOsPRYroP5BlHR/gVUTxIMOUEjYv3qfMRhZu3CGP9puhBgvXfkBH6MCH2h/1YvNEcYaBheoayIdiczn5IIVJrk8xV+GMIGxLBpSLtgeK4Vuvx1yQLK7D7ENNho/3sL8pNwwTYSgU7QMLOmDaKxuc4RA31VsxZie7VZgB3WB/AHVaCYyjKJlmTK0yFJyoFqmDfwB81LsUrix/8EpL196tXl999F5q06u9XV1f/jK++lOfAa4ZxZeU1U0GUVqK2YDpjcaxJyOowi8L3fIsg9/h5PVvbcis2dQ2Wd3xbJIQWi9OdYSjJjXKjnCHsTjJKOuvY2QvhuJJuGZb29dkWRZqbsxvp5CxuTBQhrshkiVRiNdo2G7pFYmkg63CtjylWhkFqhgiTaLFgRizoJnrBIfZhPE9GGdrGB4grNL2hCCugMoTkwzM1iU1urvnXUBh7Y62iK3Ep7UFVaN7NIsuTq8+blxxA0YLVu4w3B3F+F8dTCtzDtNG7WJbkwRb+Z5cE7U0yX7UwTIENBITBuyR4jrAansPshsxK/Q1mpXYoPBDRE4tYRx558GXLvz1q3gbywgyZ1hBGa1SrtYoryMmn92NhrBkGV2yqCavih0ybytU6NhWd5oH8OYClf3gY4pSFphj68PDMOmhkNJdRzdpfQ+ggZETRM0q4cEWCRmeNDsuyX9DvnaXzmupwALG0CRWXEPW/lAW2s1LNy2UqFGvJJB4TvpvRVBO2cJJ7F3+7UPqW/TQdxxhSpdQJwnqGRrKh768A9dBYbF+U0uOb2pQeOKXhn83FYWudZiJAq2wkJRJYZSll4Iq2wp+HOcDAriaK5WZo15DigdisjTFVQ/0KLZkVSS+kLkCFY6FoyzUFjAdQKY8UCd6VwgGJDEDph4fCc8UBNBpP7kRIjYOA+IsxMJIyfzDI7HMpZZOPHNybZHBAF49wJu6oGTEaEQjUIxEGQMbh3Td4O2xTDI5O22EZxpUEW5PDGqdaQDkHCf5KooB0G62hGg79HUTxJWUKbhnjDOTlfLdc+gEMTislcoX7L2RJ0gKxh4pwi0FuWjob+8FMJQG4RkP4ddkQfiUyVEubyy05jLDcA8u/ewvs2Xnu3frBbdF/AnbE/bDOf+JK+0+4wa2c1dopJf5x/dkUMldLxETdSs1YrTtFIOSu1q3UlIlQMTnZt5InUoFmKJHAY/7RFNJLIOQGeCF+ifJKHhFv6De/E8tYEEhhLemLOnGDXqw7XKy7+sVSGdkp76Liv3G9JoSHVD6Mb7zJXzj/9E30c+ChfbDZfXQAFJKANawhDmtYHtbEHtaAhkUMJ45oACMafO3eayqmKBj4wZ3tuDPwd++ER02CYZM8SCjGDxN6hPk8JEl4KxwRLQ+aitmcC0GkynvmjqdMAL9Kr5mqXfDYkRWxmvkYPSu6ERwAx3Cu3grpibJXbpHx9TXntXYazv4ig/syy5xD9FtIZxPK2LglEl8/SNOBzr/ODZyJhNrBlkitzY/fYmL5CYjOIbyZqD8eBvM0jC7DLBfFZAl6Cf+Ff/iN2XOzz/0ShHrkSfEv1F5LWT5fjOA2gAmK28AApHdKcxW197ZERg2ZOD5q3oQDivtAP51ycSOZR1WVvJ1LXi8KFsjreZw2PgpmcTobxy27yVl774nswkNF2zPVNrp4lR498SKGNpEz1Gjw4pbr69I801BSL0ZFcQx2pcxrhRl4EmvJOcJGk8LfAqCbEL14zGYBSjQVog4RNpjRbFQF5dJoRE1G",
  "EfMDZTW7mqeTI2E5Y33keMxuQrDyNPfQXC9iL7qI0s/1fbShebAiRdCgdH69Cbd9RjAdiw77kpXBmsNbtIoL1e1syAxaJBBPIuFnzCr2QVh8YXljiVyuxbpkAhLggXNjRy2r4vt3/wTof/fg+dI5F0dCEwWJ/n8oIrdURmASSqUvLHT+/MP7j28+fHzvvHn39uOPJx+656RO0HmBdc4wEHX180BkVRUetckIBN4Bu8uuC9xfzyhz0sM/m7cuG8ZxXhB17O9QifXlm66e6cARiUiBvGK+Ue8cm8r8gsxTOwuwT2uw23EHc2zaXvGxkmtFpoWiZIRlhIAay4OTkn+o/4j06Cp0FSErPhrYR90kKeyxQivHYnhxrxxPUjuev6irjIT6Qju8R0qsWbQjSfgEfbvFeya5lFT21rgwZlWFn9SUroKZIUMpdhme1asVkaqMBVHsy2ycL15/K/ItypycmhyhyrEaujSkPHCq1wI13CF0TItalRA/GTL2FhfltrAo6BqsX9pvCp/iwJPZY9oMmDEiLM9U5p26DBnYtWkl3G1BxXAaAtGtSmtgbIapsfH8laqClUoldQcScDi5oxmRuo+g/HNSgHr83hciB4PsqOBQ+MYUm62l7iDYLfpGXvqVmKazAnXQ63BbHkjTisXgUAqZExvkAnFtHMoE6d1RFmfOTzxyxyOn2pajuuRbq2ylFZDJlt5iZrQdhBdnwPHuJSVZc583nWO83o7h9wtKN0NRJPy6H7xLOEeTRsX7Jfql+Uv2jy3SABSYz1/JSxw9OqXy4SM+2ZV+44of1RHLwGB+lTWPQDpIvMmAQ8sNXhIYOMp62fxQQMiGDu+1E+DOeu65CsU91LKYYQ6RTZwLGwjwaznMQbSAz3szENjbe7ONW5FnahsZs6rXCDCOb9PKt+ktbIYFFvgzvMyLLtyw0nwnOZi3KTA0KU6ayN4u51vlE1LR67MF7rUxOjnN4en8JiQOx9wlMjUR7xP5l7VTiP8BHlIEwf8ZbsbI5EucbRJlzWxyeYaJn1VW30NkK4CFOJ/AyjpvF8CZYV8OsDVmZWK0oL0Np1CtNlOule8IE1cImBcFFoCZEapS5dYOTWaf+YrsI2ItaxKQsD/sSK1zbR6SL8/RUpfuhti3V3Ud6lLyVuzMdW1vpl/em8q8LN/s7KzMu0Mp0wn1OXskT0vWMbI5jreyf+xsb/ut7eV/lGtYwXWY4W4LLShOvrgOsy/KgJM+kv3mxevtukXHb+GdMcZ7Ia8dVfpVWWWqtPH/LJplMdsMnRC2bxazp4zy5Eo5+Qisa9ga8LQ244rEPHg0NQtRLpGcpTYdS03Ck/j2pgKmkvO8kBe2EVfsxTovNGNXc/QZiuHsuu13mlw6067AMx18LLKRSa5xVRTx1+SRiW+rE8kIWlDAmv0r08bEt1lpFsNFnrp776RziidzulAkqV+b2SW71PlgcpFFRlwkOWegqc0lExfqUroaXXdMfuDVdVEH5+6RTi6mg0TKurrSY85aYx86/iLckaO6arjuLrmjO12OG/nvNbPQqMDm+LYqQ0uEqd7EGQtugH6IDG8LDTM4a+e7EWcz4XKNBuzMmeSGhiBGPc7sDAvMjh+IJuVRLTX6dW3elNqRpeiYwRehDJX8rVQSndxRKiBfetU6hklhBA3xdoVXJwf0tDbtSmSmXWGzDu53I+kKbfVggoGKggMd1nOWwaBNAyKWsDMk3m9L/Nna2cXR2LlXOJDwlpYOdnhn4g2LiUomaAFvURE6BR18UCozlGVot3cG8GBzAAX5IW3qzpXkNjeH8he/ps3bEZNbaPpKJLRvFbZDfTfon7ocMFhLveOMBGLfm8zv7LGcKzNpm1b+13LSjavdnn9xyyvNQViZqUVch+zJlEyHsK/yXQqJiOJLkOwptGCKOYMUpyppMHGrw69N7rJfs69M2ArrpEhfZTPJi1jCQpKXMCycxMC+7O7ae3fqsuMSrl+TDqYqIczTe+O8ieQo",
  "hfwwRoFiYpXiMbYaeNEtNiBK1bTSc88EQpKz5Yj4vL7dpYNDq8XKGmukbZGQuF/lDuRW8pfcS3lRmdKYuqJZL84bG3lRsbfVHrla/gc+FKe7c8HPvx/Y+5pdh4Ef9XnxRPGlyWUO5NhNrbspi3I3s0LSltkmJdSykbapXyqvdCXfXLW7ZkOg1pvoV4bdfMvaxTt15q/hzA8+n2Gh3l3/4eGeyex2gD0Adn63Ku360/trnrJG45pmEfa8eNJx05HKLPsuweAFB4vLuRbFVuS0Jh328s/lumHxr5DrRkvubzAxI8jmNULqngifmMDmWYRoWKAYVGszafi5Z+TFAgT4ytGpbexkNmYmGg+vACOHTbCi8i3caisy4eC1MwP6v/B8dQvcmFlpZvS5G/icifBK5UVxMwUOl/6tULqQAseom5mfWuAbmYg3viX0YOMvawp+S5SgEGBcJVBS9GnE+xUoZkER9lvCuUqkKTbXqi9cn3iO3ciH8RQxYtKmeOY32bKNnwM5g6Bn4w4lgN9+LUJwyLKk1GcI61zeDW4BayFrp6jD04AhguKnqLiCV3EnFhQx7bduU7hqt3fXAaeBDYC/H8FYe3r/Ly/zGKpI+5kHcYdvrOBeurFCZwPikltcWI1yqdzvRVtCLAvG6idciVW6ILdYU4IPUF39xz3GFaAdGPtQ0R8pfjQQ2M4JSTla6pW8P7Fp+Rv6dYZixyXHnBersM0WgzHwA2hr/AE2yoDbqH2JjQo/A7/S6c5yPYaL11Ac2dBdBDGUXGZkbXoErmt6vZgvsjIuV74ajEuARwm7scy1gm+ExRjmAgbLkFTQVxdzRolqVSlyZD0T0kunj3s8h4S9AJKp4BnXf6HNhQq8PQDm4G0KcjelSaFixWeqcJmf4GbLj8v7ksArJIaA2J72M07fwweAgSys4sVnPrNHVP4UE9WYUf5Uo/xUjeQNAtKoKFsqXXx0jz7gLX5sIqlO4unC0ZBy3k0yCvEq88snRjjoc/vqD6MUpWe9+OtCbnC/L+AGm1kBN/t4X1oqcBV8w/7ogs4jZFyijH2kCWxRKlkhpyIt7233rfzZO0bibAyYxIs9eKzSc7PSkNTuj9Z5YX+IlfNEqfxCvFAZzzYOIzT2OmQaoHHBQg6THGlOYSoEIaSGHe94EwhEFoKAB13c+NZvWs7M2spwA20K3DvVYNOO7LPUlv8neGG03c7JgdTFOHDoq76CanDEBFfBwKx/DYJWKjgZdAolnCro1dsCOFULnjCbp6a4Ye3gMojVPSfsay2W7fehJz8ShGh+JxA0vgbI31jgbmFsVM+gzP32TDJjKM6hSkOQ53esHsU9KXlEotJB7JdsflvoSx2T46B2AOx+ODiWHpWqo0t/F6E77hcIQ/hBHELqrDjDvvQ7VWqcsoWx2mvT/Ibyk75QXJTYqqYb8dN74GrnMfQgEmffmvAL9iVHlQe5AIFsMrRUBDjqW7ZYkqIA/UIL/srCH/21cnFcoIvjoh6eq8B1frRAuqomPkR7q7CbBnk7YbYPGM24eTk6Z+Y2a/dckj8QsnaOWTYQYVbofvrAMX6dvRbR6yjYRRCpIFIPBFWjHJymsoKUEuLDkrYFi3av2WxiH87j3JNNIAti1GfWqRTW4PfXMLVezheTQUbWSWWRnKef4xFpkuFflPXgKjfeq822py2xVOYwzuHw1JpiVlt1kbdJDLUOmXZRXZSvUBTlporIeFyp7JCKpHWMtaRMyrUaKb49NxRJNPdlRRJwhz3XvBJIJVPnXPbfXqn0XxBJ86gtWAgzEeykWw5Dt6StggG4rvPJmqEqNSEqj5qUa6JRKX7mq6zNqKGrMTwCca82NspOXKXTfDNL/ohbO99y0BnuPNa5b67jX/a4Kby+c4JJRx7867qprQablcGNBdMvnZ4Cz9+3dLBfP86X37yqHycx8vW2/l6R5e93OgwutHJAvD8daqAgYtgN/BnngUdt9qeWjrPOsG3q9KOtdH1zfYRq",
  "u3RZcAj4Ivt4rVn0csRuhtXmZZZFDfl4IS8ny148WN9UbBlybbVxvZRzOZqg+yZIN8fkhMwcSxai655MDLuOj4xgS62Q9jCKLkdFgjSOr/IWW4ftvG/CY6LsRfO3Gr1vJqCP+XcphO8e/kRjKI6v9WRnGdxqe+hA8hS7M1QKYGhMe1BhcGT+ADWRWAxdUJvYXF15mwlut4vQ2CK/NnfY5C+E5tq0VqnmCS5I2n2G4Yxgg4K79lVFgXp+qModFu4dEMmxN/bRxOfkDKuMCQVJtcM+sa8On0uf2NawKJiKMkigSf2Iv+HupYzN7xJvqN31V7nO3uH5vNL+QdUus5VWh0Ls8+bz2e8Y+czRz2tZJKSJ8W5L/kTCgnSlYKn4m+m5e0VLea2W8rRtrw7cCIJtPlRvpGQtGLXgrH36xFjERuMQ/vf9OOjKGo/stOCmbRzah4du1fKD/DVyLkfQ5bOOKww8Mqf2qbmHOm6S8RRxplGSnPHoIT9zLcyZ1Xaaugy1FOhuRrZT0DsNHpf9Brg/m84QySp3DIT6Fj0SEkjHHYbjK7Ofl58vx7FMUUq2EbZ/YDSFw4Hz+MVCu0LQKrRN0vJzl0mTIFRsAzPGiiNp7ewCndjknbSNbuWviJpfG2z6q/UMp9cWKepc1BwXNBmKT1iiTcEICrz5KbLbh7IhXPxnNaa/XeKL7mLE+Gt9u73tElEWvmgOShiHJGCuaQmtuYKvDcuwq23C7oYeC9qEW/YtVEo9bjpSE1+qE5Wrb/RYlXmMqBMoYQjbp43QXFl2HfmCwSxszOa6+dDDFurMgjO9niJ8NJnZayvqWJ7y0pR/U7qiCwl7UYCR5wHlFiHKHNU7sJoGSwxxqXFRkAdgBvc+yPUtEjn0ohgekZVxBru3wsbGfJNhfhuQszY8hEvRsvXdSnud4GJKdfCpriSDj1U1IctJc578s2zPk0JskAS9fvEat6KEgbXYU7A6g1IW0iYwRIz5N7RTWV4ZWg7pcEF4/TrWHegs1hzUpDYlQtfXqD537aznZcBkRPHv7668q+pLyN/Y8f/jRd8OwcWbISNN1NUK/RsTT46vt1tv3+EcB5+9C/4btd93GqZ+VWDuclk3PlwdStyKDkJLFbttzvev3qDKDEo7T9tATX7T0s2hPRSR2+DunvIynLb3TqW64hqZLoMI7Q7XMH1ejq7cNXJL3XX+5V0h/gJ21A8Gq2yeXGjptx5L1/OBD5zQ6RsBlQN9Cw32KrXrZp+Q5+Q+GUzow8PbvLfdtzq49DeohsChN6qIu8gK6MEPXKy0RlYZIS9HMxQcV9sgK1ICCcu5ZM2qTJDXtSbIa8MEKcdUZMCu6y2R1yVL5PW6lsiSCQaNtIWcKpTWZ3oNfx9v7jiR4CRtq4lYGPHOWhrxrLg4VEFZqlXxIvVYipLGXalLF65QWVZb81Sz6kL7v7fusGFnlRkHz3TJhoP8/nWdDee0zoZzbdhwThWwhGWHOSQ7jCwYTH0QDrgXeBL83bNG40yZYQ7tbSleBIdkhjl73Awz6FTcAYPH74BDqe9FbBr4S6xngDBerUN7HwTNZvOuc9i6X8LF0ZLfuzB8JMPlFl2FFyttMocSNaPaOkJGDnHTHOJNc1i2j5wK+wjlwGFtheQFxF8WKzDx0KHHl4gRkxBj3uy87yHnfQcmZN7NvW3O936aY8FJCB0CSrHz8CB/vgreURt2ZTOGbvOX6P7lsi6O7qc6Q47Aq8b01xKBFMZlIZK29U9f57FfYbKB3ffxw8FrmIH/ikFEwMi6+zwctEJ8Q1l2yOPEyN2I6APyNf7G9xdP75Pl5vYO/O8iyFNVO8WXX2cxgmG0rKHhxcQu8GiwIkwGQfe9+yRqocQaLOZj+AH/VZA215XOtR3zU7g+AWVhaikp4cfUIShwVvUGozhvCSmPwGxUs4iuSSUIYVNC7mgFADykzcLImcX3bxhPEwvw1dGy5TzxbT5C6p20MnG/8aSrVxjojg/oJSfJ0I9c",
  "Pri2JGSNEjMPqdfs8aFSwHCRdBwPdREE0kQ98Dt4ygWWFC3Z61nJPjUYgEpvQVkHBPipLHD4fCmxTj9O4BrCIrAsiwFI73NdCpqBTi+cfXqMhYBdCy+h1XGUUrHn33z3jeAUf6RXzjm9w7KzNGMYTNZdHe4LXZdzRi8UyioXhtGT/GcOg+Fz5XMEkID7YRhPs+SKKoXzRTYi8FSu0P126XTRdwoRVblVkSNNFnm1vYNtiqdOFyg3dDznDs/jUYypn1SXj76BeZQPscQonZv9e6lfQ+fwVb//JTGmzjTFq2yaF82StIIahZYtkgTcxMhidAQ4Boa3OyZHpuWEPT/DVYd6vgPc/wIRXgkGde7gcYKfMPXpHN5znpJpMgcukYJRT867b5wXr5CpbVJItAH0pXAsWra4H69pjSsg6zreTyoPdLjXXNcyStLDT3Oot16saf67UpIz2C+BHIejCjjtopkShs21n+9vf+OcTGYIAlEFFF6yb/4+I3gAqvmt83EaLYbOWGRC8I5+v4zH/sqvyxvTvQMJKr1r0g7xfGHIetX9pzxHB3Eejpwt5+zwdSWKd73Nxdx4ZasHoVMmQJOUAGGaPwgZumSrwfyJShZg3JwlxsqREinbiqS6d42WcqulPMV2auL5rnFTAAncXwisFzibTM0+YEpa8eQzPSGrEfwVwiEVqEnXwSkjZJoRkTOM/Ht6f0o+6teGnnI1rEchI0VmTLHEP6j5IJQmp/mla3jQA3MDYw9BHBf+3NJr/nRVj4rxbleYkr2YEITMHeLS3mvzWqGrvnj0PX44DVKrnHgYtT0Ygo8vhO3ksL13SEBz0OFTX0XfHwZnUOpwwzvNvVO/c9YkirV51hS3s/yxKd74GL6/oE9+v9258DDXyea1v/QvWj971+g6ZTEowhR1wU4aOABiRGU6KX4M/cWHF8GkfV1AYgIOMZ3n0iNksPf2Y/dt97R77BycvD84PSKxfvhcrD/8kIacawP4mm8x5LrMp3wLovUGzhAlxpAdabniVMHTW68AtnSxq3jSgecDhz530nBXBmFM5WyP/eBU/5X6waEO3vuDOOQ/kC1+yaGzfyC/Frb+CJCjEqXOgVmW6/VHo3HeJI4FbSWHMRFmg4nRy3kevIPpPt94J5ftHS8brlr0WOPtr28ceZyzyiG++vcNkbeq7M1fPMRS4zjEbtv7IziHEn+oGu+CH+Dvdxs/9M772IWbdhcOlZu7/mbXO6MfwQE/i+Qz+BEct/9AlZvu7R/VfWu3vdV9bzRgqnmo/h7uqOJYvOJ60Rk+qVytncJq3bYikB3/oMEfVdZ4vqLGpzb+dl9s7mxvb2sezilx4f7GsVfmzYFtDmULz+0WKuYBm6h4HExDq9/FFBZ/YORN2L5fGilt/sCUNte+twh7adj+o0mC0MPDHyBOAUfPj/tt1I9zyrM/pFz5X+37d3AtYTKkXj84md7CF8Qf5FWOIQ/wh/GtHuynPnytkPxpESrt9rv2uez+HCToaaiJ2DzkZddrPg+DX2NY9Xm48Wss9jD8UJuYFPLviul3frA/8aT6G7jM+Fo+CZKw/QPD+uFjnNjnYlLn0P2Oq8bvtoxysHHmpBN4QbRXzApcm2Lm3N3/6iVhn2f2nmXQP5Tseo6qHJm7CEVQegA/YOO9UxCXUaiJ7x94WuXtKC9Rc4R/FCdRHPGNczGB58b8sSnj/qx1HXxsnQaYFrB1GAwIyPUsyBbz2XiRfWjdyJ+HrYMA1U6tE5A0w0HrKJjC/v3Q+kT/HrayMLgag9ze+q8ABKTuHQwxCqHypNVdLqW230BHvm7DtROQmu3vyDTgzeJ1g5vgoAhiuCLblnOF8BZWzq2n911mfY6DE2opH8LtfKIspqVMaM+E1vd4SWm4CvnVKlJy3ZQTsD29xxBZzooGv5cyQ5pMQWWmnoLrBcfZhvqc1EvzYDfEb4n+HwTHXCCC/h93nolSUxCeZZcPONtVqcsXeDpGcyA4xNEF96gu",
  "zlrTIMtbeTCftRZBPhjDcudzWGtmTY5hjK0JEDvhM32NbVB1JNda4penuauJ0VGZGB0Zu/Ao+AQDOdqIvOvmR/jNl4tFp46ITjXPZOOf2kcKrVgqc771d296n5Bs4T/t+2Ta2g7SRd7CODg4i0e8+5EZaTSoDJyMDWhI3BlH8s6wyr6SZaElLMwHRVaSx/BAonOO4s+ZdyMC/fHuIy+2Sfi7t4NK0gNaOpgP9fimd4T9COhf+AZGRp5UD15O5yciLZ90F33/pHck7A8PDy7rT9pexUNM+7hRHMTuaSnVQS2m0dcgCe1v1/k5kmbGgX3jNBygK6N1XTqfPxfpDrzuo06cCE1lcd81kchf5Lp5tMJ1ky05dUhNqwZz3QRyiPpBaIP4qQ37SeT66wyXOHqQM/+Sgdb64hKM99ePkS4Se5Di0b9xlOSjIa+uDfXzEAS8lUBNQvVXt4u5FceL4is4bLn/dbNS6pW9VVeOkNI5rEiyUEJIrAPK1NvXuc0cWhECdxugOoNhMc3hx9dQXnoVfp+ozEClhGWvtrd9lPsT64AY+AarKlO2M1lf7LtVoAJw8VVCiQzCOTmGKSpcfIu5jOy5wYczyuDE7kmij0N2oIIbmcn31jG6ES7/oyJV2zyM2JfLd6WLjjHJqFUQbRCAiOk/WfktuCIe+xhMl/4WTZf+DN4wyyIoAx0tTAyU94SN4kjcqq/gVvU3d/roPyifPQ9ekqqAKtUnBSmjH5RRSpXuE5W5xplu2j5FK451/U7eV3tXumWrNFJP7wtCyIlE5mFW5FNvp795BP/xhZIMHveLXCfC1wgsQ9Nx7VrohWEOtUJlQIf8k+mdcVHrf2XNlfR7MKdjNSWwgVQ/qBnGrM6jYTKXU3DlIUvBS7q58xzZsVvMAARcy5NtM0W74vGExcYnd2t0Wz2r5xwqtLrrw57d1KCeycTUATTrkLwUkAUhKCKimT4gefM3f6kw0uoc+2++yK/fDENjxNuD9t6B9AAph57JIspHBdXI6PzWbh9UuZccrBfPrpSqNyUAsRvtGH/Q7u7mhKt10D6QfTtu7/WOSZo8ZqEf/qWpxIc8l/gTzmNffN5xa/G0csLTCnLhd29/5lhMC6mP2eMeRbobG/tpgkHs2vrnb1zhJJAR/8bE/IBJxM/BF1ZgftxIZ8Cbgtch18aJt+tzDfhPedNrG6QWbEBMsQYolG85KoN9yhx80+5aJWypXIs+LIMek1Kaq3dOBHd+IhXT8sfmiVZq7Uqxo3fm9VwM0iROOrwji6r83wIkkb4p7J6g4gvuxESIswnQ6WMMjdTCxjEKG12t3fVvNtq6c8eic8eyc/LHpngTHLA6w8iVvu8dmzmY7QTotAf95QqILCxDO1SzQ3aSahR4cTzcgc7PnvhlZHuuKMzdptJClKstLsj3jW8k0+ZU119E/2oozwBu8UuNbnZsUYljua2qqMTxelTi6T0cLm00l/mx52JNjfymJZPRF6hVOJU573KZvfyNotjyUX26efKWeLwYO008Xo7Ow6q06Wq6DN8cQ9ficpbyX3Cxt4JnxptsMRAv8d0zvy6DOBEgXlyDAh0TBYKH7WObAg2BApWpj+ncIO/d7eCmva0IgNo1gjqdmNRpympUQZ+OWSl6InhjochxXdHWUftE0aVpGCxCHytvLEJx5uGHtj98ah/tbXeOWtuouT4C+WnzSKHsOd2N9qcA6EYWBkCecKMGn+CkfcIjBuXhZxbi776/LF2W1pGaSOuV8OHwNw6B3KHbDaJPclpbl7eE2w8U03/Q6j0T9McBjh55sLb7wq0FaVdsaFMf7md97LsLZ5/wl/Hku8EFkYKfWeswgDWWDwRtuOiDRIvFQYTd8IwAxi7qaYy/b/yOgRrPvF4VWtv1tyT3qPzYyWRAqMuzvWettRpguDf0iuluOx+SKBw5mWglII57lIWOSORFzVZsQuE1Y95/5F9YvMROmresurtuoga47r24tGDmuudHH3hiYS8E",
  "yLq6PmrJRPvmBXrry31OO+pdCHQ7JCgxfIf+++Zqkf3EXLKFWjK9QrLG6Ul3/+RUpnIp94XG8if6cgr1kzFnmTF7dFPbI5wX58ejD+9KHcICZBtCnToisswwuZi0ATFOy4z8ojGLMv4Lzz6HyApcN0kfD/0rtBKxKemLmjmUzVgzThYre5DiqxuyWt2QP7z70D119FI4h90fncI8qInbqG0VBOBp5AJDU6Aip8LZpejnxQTl4zxMyImKg6qRlDxyfEs9+JrjTFPWNvaHs2FO49edcaZq8oxjrl0+45liEJ2tRw+84fmmT708tWdHPx52z7ofuj/K7cn/s08Naizlqblp790084eHm2bER+dGH50bcXSgAP8Tib828GfpMJnaI3ufFVSnNoUuFogeK1CrfK3cvftH+6tngxRp/4bpEMqwqpnQCta6kdr61hUl6pW0lbNx/vH92enHc8c7PHp9cn7ywS93kHWdVZ/Vqs/KN0X96JrHvs5ls3D+PxQIKnEZBeqIxWi8/aBbcXakA6hxbvpCJNw2jOEHwXGFMfy6SSZS37/vshgFM4pTQB6kaCYhyoxw37dEL5CPtURfMW16+/kgxUt0zqP2ntEsCmZHlmCmg1mOWCpzyiGZUi/FpZRcxsGisFOP+AaUAuoJsLlFM98nYgN2gT88CexhvglR5TzPkuG6A5X746TMfy1127gp38TTMMHEFR4c58V8MUVv1JH64FpX8xtlqGJCKjSWfC0Ko7ZxMb6Ba6zhAGV443TfHJ+8d86O3p+8OzwqHgdRc+OmtKH9oGZDS5dix5vAXRHFKmGdX3ulwWaVltuldu26Iu85sVcPca9qVcANO4fcS1HjkAPoiAeilYf9fsO/Gg0l49ND8bvREO/93YMOsOdoZeZVufFbh5bjgyio3B9uLN+HG1JVsZW6d9NX7g9nwGvK/cWeATcbB9oRrFv5uujjcPHXSr0/Ct1khRgMVy8KL/8WabhSzD2U98tFlQSLJOCmXjdzo8+31IpoYUoGHt4IBc7WgDwfaInYUYW1iJ2LFVREEZyKisUwd6NIJOLmnZU4E1arUWXovFEAoyOwRTtwvFBgnZBxmrNyyLiUK9VHtU5YaMrU3KvptoOvGWYFKaHQXb142dp5uZTgRgfsD1Cn8TpQ6rGDx9VjB1o9dlBWj7HuS+ubCqaMouD96gsFb8Np5pQxQNlXxtjBTJSrtqQS1us1eT97Z6Ymr7pIt6jsUx47RXedpQzNtnyXqtLJU2gVO9xQGJVwE87TFvmU+7vDJMvT+WepkcL4u5ji05ClFFFVv/6KWeFcv1P4eyOeXsJF8PH9CSZdSKfAUmCEYSrDq2D9EKyO5Z6Ou2G9Q0zvJrmI96T/twnrTSHT9bDepyrikHkg+hcaHcI1vbu6ZXLottDGuZFrs8ngTuGFz65MZdo1lcdJbF/b2rQ7aQGY5eUKeVpZ/K2MSodrfWUfFQhMVWzb81fPV4a27dL30fFK9FsOFJ38gX+cuJ1TVf6f/oa7veO2SqU+m6VeUalNLOii9yiH4rl6wticJbabmhX5NE9x/Esf/8sQChwu4lfkSrdd83rIcPMlTikULRNOgEF6rV5PQW0HOq4ucPWdCH9UK/QCGXWOpSWip2tGtBWj1AIzqi0oBKixIHYmyW7vQF18B4L1OCAmg+loIKgkxb1JGij+4LuEigtL2QH7LeMj6FFAnM4I/sGAub4P7Epgz5Ol1FQTVafXhI7PZLfFChybWt6T9t6J1PEeaNvSSXCEJp+Su5dmfJzjDgoie9udY9TMHqMaF3/1W0h0yrrZ8kBqBSs1qIJsdVYhW51VyVY9V+sZ5OKZOgUyuMKKHEghGtcUBGhYPh9mHtcxwn+RHQSWvOcW9QcYqV2Q+IOSxB+soRXAvpICQHbTEva/sp8k2OsuakE8KAviwVriOgUcFSVz/gJL1vrnYVApb/dh/XelpFDQAbMz6sHGMet4z4o6YPt9gWwUtXLlzaOkGDgl",
  "50cf5EybamKa6NuqOb415hX1a25wiA1pZaNsztT0rtec1t25wZnsHaksRchXUZ8g9Ib4skKzILSJ/Yr2QSI2g0ODs6IK0lidbrtq7v6EGqJ30TVF8eVFv1qvgFoFpVNgnyEgqUsETxfKgqV/ERzhFH6hhqB3YSgHQrszwUlfSfsgpNcI+m5wg/OKzbCZXAne6jG6xxjPN276RXqnQnl5i3aXvoGy8zH2LqSArqJKdVKKZI6oZSoU0ckiR0QTXgSngfv7OPvdJfQD2Ybk1pwoWVDIpgRDEBAIBwiBcFAC25FJTfLfzaQm+JfFxSRjySNxXKksK/6yyk6x7FIpDbCquIjCQhRc3A7NrN8Fr290/kja3m0wwfxnRXBMhGKBK2xSZeuuwcwM8vavnlsdT1tMhTL9OvRqYNjqbPzA1rINP/99UsiQOUELfyk9pnIexjsvzBYjE5WkUD1d5IYTLnE5IDdhrobaKpNwugjHKlGujqjnF9WZNGtQjvLf10A5qsf6kVlTLAl9Hv/m7v1D+R7WRvIyTI8gI4Yz13SJ0jaDE22tAqm1+6IVMtYX+SvTlNlF2+FMZT4A6hs6ozRLp9eON0mypvPmp83t7R3ffbwDNnSToQVae1K4i9rxTQ/f7i517GR6Ff4G1wnnfnoT3gD5Bz4iwkTNozCq6TCvNYbUj3Xks1prHoJUROATdJFdTKatna3Nndq4AGv+6RPjwbjr7h0mCL48oQTnHmshiohQPORw1HX3qrO3rPWtffTKJrvlTPvaekKTUffJ/a/6JGyvSTL9kq0uNx5Vg9OGDycgN5AGAubnUkAdTUCK/2wv9PtZxTLWrqqgB+VN6QyTKEJ0STGE/XAOe52tgia62BpK0ZI61FRw2nrMgvPOXp3ekl0a8eRIzxqlAGL92CNIUUXA4rFCXKBxGmSwrP+hOhks7vvZdv37kf2e3LhC7nBBXWQri9YmWYfC47Rqo7L4STADHNWDzCvfwuMxV4SrmS5XysfGMFAgK6fzCHYcQpgH7ic4xdM8juduX5a0MKpvvyij0qqhqMQaXjrDnoVjv4bKCRn/Cyj7memzMA2r58tgsKWD715RGC0m+N0riaYVeX1LSG4VLD1fIBEMGwRuhHmLEamWylBirzCc6sx8a4+b1BysaH5kVlERIS44Pi6L+bhw1w3zfJa1trYiTJ3QvE7T63HcvEwnW7XppevXmhJC6fxPj6w4lNbKm60qjPb/Q7i4KmAWCzhOCDAZRagiu+Tvnudexg7AY+L/RJG0fYu+2O1byp0IdNkR/dVKxkl7b7JCxTpRCsAJcMjSh1rd235FVUHiKemi5AxlNfnnqmpPzGrUCAwIZISsCZezwRInHogewOY/394G+jodYTA7FNm3iiihYEKxixOKwnx42Pqf55s7L7a3H/7nxaYQESZS1UscA/Dl8e/5AWdTbbsV/IMrC+8XC9czAHJAyGJXjqiqu6+wuyjOvNh81X/AEPAH6L3Z6/KwSzNTN7CPhF/NQ+Koqy1c7RWjw9zbn8M5G8r1wDi3Z+UWo8vAlOpS71ZvK18np/J80yolaCmdphDuBsLgM64BabTik03FIpN/qWJvqniainZGf6adVfShAJ8Mp5lE61cF1oBDpSmQYGxFK0QgOEYKCnKBx9vGDLwtwP79crh1jWh/hPY2M60It+231L6wj0R9A6NjEAyh4GBj4Q1ZW0+h0RO7xujRGjQC4GnsHfQz3PG0u7JR6c2E3wxCe9i3jcYtCejPViGWZ8pLVcB1V5fGeMu9geWtJmtw3IdBpoCJO0IQTqRUaGX1XNoNbjDjjhKTZ6ssPGPZUCLqRjewEtMcB+K5gxhORYyxi0GEapCZihgx26ETU41cPJ8QbrFYiXyukjLsPQeKUq5FJebxJL3FABX6XIqjcOkPIB0F7FG8MG7rsEcnddij4vIZoJ/32KT7g7bZU5GXwrsnNMNLOaaw78L2ESYxhjRceOptZLz1JaSh8X5kvl/6In+b",
  "BHZYAJUVEo8oYiFmO5899wSh34RQJJRZu4N2jzvJNNrs2lD2YXsZ6DL7VhkFvThc9pdvvImCYy3ham4ZaqNKhFLpl5Ip3AH+kNAftHB49EtGJMGawMJq2R1K6D9kLxn3MRMmJfFUYT5mysIk3mjGEt7pP8RbxevBS/VbtmnyWtiw+beuH2etgcRgNSMH2ZCmEPfqktYNUSM5LIOyTgQoq9IgTk0NImnwNKadkEP5ZiNwuq2D808M5B23/632RMt8WITA3A0tReBs7xx4eky6DKJz28n0H8K7lqVN6V79/WBPdpcydmchsTHX4QAzbYJgcBPC9FIrRlQssqFkCGDOYIjehaIqN8tveZc3nTfpOJ3gp1gIh89wjRnqzaFiDD9AZhiEWBXPjNBpfY+uA3sGq/L9Fj3xyUV4BQBiISELpgBxtt06DlvK5Ji/0QYjVGlWN4zO1egra6WP18m4Gh8QmLlYQSheuU54eRnPgIdqos49wP8GzcvsVgeJShUKFEcS7FoxPZx90rxrPgLfLEewyau/qQB7g55lHJfGrTjouShekbH+FW430ivCD9bjjVh/9wMS8DluR5ORDF7Fr8jNWOaChupcXpobqg2u7Jj8hR9+ubmzAx/mt7gjD0GkE+p16sfXdKIPRJunZZ/Wm4+sZQnva72GsC7QxZW093oJGtX70mYiUqfDi89eUiA+ysJhOY7wHQsV7hU2t8rT/ibBzIt8fePGQecvNB54C+A2FK7zojfrdzrwX9stFbOoITfFxD9rL4qM4cJgCnv/s735XdDc7DNvaHCLTa/T/iW6f7H0fjl8eOr7hQIwg4HbFNzk2AaLWaDTZi6J66w9hX5rQsm37kzDYiG7cMuFVEp0xWWghQZndut/POjNTvB86fe2oL/lv14u/adb/u4EeZ/2xdP7Se9Ff7mJ/z7vN2dhdI64y97zwN0GEYWe75SfX/jBGKb14cHDf9r38mqdKafQWwsk2rhbaQDGHeDLq5VeyOwFEgZH37CinspMb1yw9MrEV6sFVeZeUnnjAvELdy5/yr5TfOnSip4VOGjTRZaZGqpG58EXTE3m8aDodvMVKyYei8vO95WPbCqxiRhkHREbo3YqJdyFwCLiwJaF6ICUJ2bBLez52cat8CG51T4k/pN2W8gWkkz6dZaycAz3jvP0PpIRevxkE49oS/xOR4wmmuos2+oe9PCx7BOfw8XGTPRVJIfd9pd8//pN40MX3w/me3bcW4s6gqQExg4TIBk3X6o5Awc3o5mAR/ap0XiiWn72uG6qRsEkr5br1N1jjieLR2jYuy7ceATjdSEpGBQ3bLT4VyFNDQzn/g2MR6QVeLIdYPLo6wQ/UU4KDbShzAVT2byOBZbr0Uoxd/Jn7wKDltXTwoLNmrQaclGA16HGVcaYAus4Q9ZxVmYd9XCQg5SlkcDVbLyf4GU5P/IPcSWs/q1Sg6Nhmi4b9Wg3bCN6fxRmw0GKUCO78qKAG0o/Vcjc20vnUD3FW5bSLWho7v2l8wHTs+2rArN5igdTl9k/WDpn/JCvv6QZDfjaG8O1N0Z4sWDcRPXFhuu4G2NGpSeHFITw1i0dIlB5CLwVpQc/htt48sVY4CUIcOyeMhzIjkos8Pe4hTjpDrJz4XST/uuo+Ww5YrwB5+mBf5JJjGcY8TzyxRg9xwLn/N1ZQGwG596iBgX2N0kEQx4Lcrmf3p1+/PHD0dF75+z9ux+ODiiYVEspa2J4V6b1/fsWTsPW0/sfgRsYLgYImsPrvLNtTsLxYrBGIl/yFMC8rQJPZhyktaDLYxN0GYX4sAS4jDi7K1GgJf96a7CuyhG3pBiErTW2+NlSJnO1hh3qJOw7wz1X8gtTUoTDJ5HxAQEYd7/CkcBPYOYuYkBCVE3oEyTP5RhqySOhAIXbe6mVp4ZAczFvob87XR+27oswz/YPasHduHfkgHRVm7p2rHNbrgQxo+2MCPJq0PLmm8mj9aeT8cJ4vnt9VDeeDyoz7CNDstcD",
  "MadmuBCUQNIvDPcrMyI//3b71epuciZHx8sQlMev7WuMro940Taxe2svgqxEEvWX5EE2K4uUm6vR5DDVYt1I4/kYU5nla4xOfGsVSBwWRw41jjCQ4lmZJWPW6y6cTyvB4yivKmcf6k6j0GF1rVRWIFMOk+XcpfNRNgPBRNDdwKHXnIztM94KUbIJH02up6IF2EmD8BLI+ttkir4q2jSNjV8vECr3WuTCSqYI/aRJOiNh/e3fioKnzo3zwcidjPhhYZVOQ14ZNpnk63+P7nwidPqieOxA4S2RfgnemAjGSq0scMD5WkVLuc0lZSXdOmc1R163Mn9tx5XAMftesQiXEBFCwuNFwNOHoWfTbwUQtx7+GbPuKtckk6k6eLgvXGCT3bLQ4QyK/L+8Eq9BjghLSyFQ+leshCghUg0TtP9fvxY6bktMT7MKl04Dx9E1z6fAvOKZMcCJjUT2pkhmb4o4exPOHPzmjEsiHVlk9TygEwMP6d8AJKt0nuSfZameez4CNhEWl55T6h2ZRU+1VNjgDw8UaSWoqmxaHcpGo6Zeo6HcSqPqc/G9LBAwEYxjPZwuPXl46PVByBqkuXpBZ5Jzr0Uq9ZMCwIuEm0/LkGDUwx9Jr6Y9fIIsXcwvY7Ms2mdM9unZ48rdTehdnk5aOwRa+nWZ6W8fS0z/BZnob8Mo+spE9EUueSC55GfKYQPZ4P2QhG14zVrEW5GQVuSc7YwlDYd9rPld1KK09xac6RV3ts+Mb2sc3GtZiPYGbGSRtm8Z3KfTA1JOtvDTP8SePDlL1rHcFrPhpkEq4rVoJuqjtSIt7kYDyv6XUGdJDoV9MIKNG9DeL3wZxGjrKCtx1ecG49CbBomilQF8bwJsQI6JTaFLp5zbVMqzS7YI6tZIXvUfYeI3eTWf3sN3sIKUhS/0TZwn45j537LsNqZahHhq0t88uWS6y7K0nbdekvCxRcLpjZCjBTNi01eK9S3joJpm0HGb5XnaJHTxgzyPEp6/O240jEkF+cqazqVfUmhkY1OhQZqLBCoJJYYkBR/C6yzI+dk4zmGzBlMjsTwUexN/RkVHp+NRSjlfeTX1GFeQUhShsmJBmlOBI17vcgh7v7cgPcWCPA/7hICS44p/ch8e6Mcb+ePM7cBnDBJm+iX2W70/qa84BFH9/N2Z05CqEKmrOIebbL4Y0ksSAAR3SQ9g+XGspEsYID8+Woj88pmBBrory46Gi2xB0E5OHk5mwLFGiSjjTMIMA7f5nyaGexSH7zKBQo9AmUkN2x2E84U28U0GKSYhR4LWFJnqZ+uqHGSep0UwK6scItQxLEyFw6JG4TDzvyTJU5bSHVHUPBguLlL3QKRype4B2upAkxsLpXOIfJU4ivxX8GNar2Co9IRvwbh00ZFjsCL6QcyEPgQ6b6sA9WmlfvJpxdHBCKI6gofrZ9606k5JeiGwIW3qpdtBitui33SyOvRlaPo/0cElHLd68ojpZ3iS0g4+QIahvzuuo50FEGA+A4hk6szkQbBuQDUXf5NyI3fy4QE+d5MOojgbncM6VOq+Kz4mqghbYuFj+rY18hPrL8qrhkyKj37pHG7+3AiywoKF711WfW9Fs5LIE3FIFK0vyuPW/WRI3Exrk8EcZXRtZNmC5h7Of2m++6V59iDI0VbC3oMLcdM0GrDHYLfJ61FIgou1rzvkOuovu8WKy25Re9mtdcsF6vKSB4n2bRB1zDNyNWspH4yr21YEfHuMGWPu+WHL05vb721jSlGx8d2lcb4ONJ10l63qM2iVEc5saD2xujmQ3fyBt2sQlnor3lB3U+MkWN8VH7gsfeCSPzC5hBqF67xwm4/HleYJcsneuiIHx4xMFAL1IUJJzYub4hXTqLy9lwsaVbziobQqTDN7v/SxKFLNP3PDHuwsnf8kj3HnEPsqL1h0xYDrMk/CmbwLrcSd3BWuIwqgQFC4L6kVugqFFmmwQC8kvLAzVAtJ0COHYulQSyTaFZ+kWlkcycqjsFlzc1Ie",
  "zxQmAaMOGXRkla6M/GvkwEfpZDGlaFSl3Bou0KunKYkBMV5883eeaYgZOLh4w8MdhaEJx1QHGQFtDQyRZtUoyYayPMYPSFPlxdIYkNwcwjFxp3NRxSDockhr8koWgbaVySbIfZZUsAq5IDMO/0HhJ6uYh4siWUaiHc1v12MgaNOvZCCUepLYiNxgI4InieQR8LjiN/06oZg0IbDwWg06W+CWrdjJUi2y+yuTAWo3SEqHHl6HQQwv7k3Psvfec9NKmytqcEHUoCNZ+zYsXRnyJUa9EaxK40p4RVfhwiSkHrpgZ5Bcb3w5GeEjk3AYXuXh3EHvGMnzwoTGeAGHlQcjStRubdqS9rSdtfdg6yWT+AMqDBBBbzYbJ7yGW7fTSESkbMLjTGxVt+CKt7baj4KvqQnUkXQuVvip0U5bzPYIyGnbeYM+H2MdCuII+vdcbnPdLPkOaPL42iRJeE4fUSNzzoL1UhjvA0lDcsq7T2NOrdCLrqPcMcMe62bI9mig2ZrGd6gsu1TKF3kzpJfZY8E39Q1mwzjOi02e48M/0+g4ieJSo/hwjUbNhihgutAOKnG/uBna17Ih3jOqCXM9LL1bYaDMFUqE2MU8S+etGRDbnJsmF9uP6Ek1pLNb4SM5WYzzZAZj4DAgeQrGaUgB10JJVzQyCUe5ypw7QPw2UWHO5m8uhxcNHPu7uZcFUy/z/bXSx7h74ihxOHZB+XwR3MyBnIpPEEfWE73vu0EoPGesR9a1IYhx3pyFc6CRJxEBWc3TFH6yrKZfmWBReBS5NXkjEUGTTY/be6iEKvjxB+JrmbqMsBnfbBe2xYpmDfXeuH0PZ67lGofNDejQqGd8WuApbnD9lLY7sLawXdVD2rv4DGe6Jfflsqd7ih0LUgN2YR+ZMndjHFzUQAlMi0gCdvg0ejOj20N1lDT8d2XU+4/sOeK8xxgv5xDkCXS31K68s0od9aFgJSUn2ipRcRA+LGaStubs/yYgEWe4JgiRlcNT9m61Ikgi2CFRXQTJoi6CJBLuVv7uG2+hwiVKDmMsmFzOY8RrqPYWUyaKWO4mOb0nUYBSbsvaUwF5A8vPE9fIDovsajbecCX/b8UeWG2gsUbs2EaDsk/GeJE2GiJtPR4yTz8P5LUa6CtVHc3kUcc0EdNgkRoklIq2mL7GmXFeUbOTWS7GfeLExnZiBqU3QvMRnkv0gdpNm8AIxSDtuXKC3SD2A/1YTECgZ9t8yz6gMOL7JXqfKuoSoTZaNQF9avFgYEf4FA7yluzydHeg/w/3FBYFywrnwsClC6gQYSPbKWwSojoph5qQnIcgN9S8Wt/iSkS4ElEJ70a7BIYlN0AxhUAjhylsr567jxY0YuHnKCGehxM4BZhR6hP+2QBZC33QVDZT6akWYp67kP3SdHwzyZcgi2HHF+Qh0UQn+HGCmq95vkDclRDlBKE/ngBtIo4tzsNkTHJb4J6MKJ4G2MVXOy+XSJKAS8YICJYoqZuseJ6meXKVQL8S8a1+QN5xMKyz8Bo94zBLFn79+4FwqHEO0Fa1mVAwSAtGA1exMLs1gKpOL7GDVA+zrqG+P53HW6hLmxgtodsbsrLcWLrIzdbYTc8DUgB/wW+fJmmE8zUOm44EM1KIKsCMjBIgNyiun50cSFndy/Lw6srHYS8sWdeDQr6a15tFtBiLEVRNqopxUZq7lrNACyCb2wKUV/BPoWwPnIXmh7BHpjKjSXB0Qvn+/NX+N87bxTjkqByVkYN9kpQmQms5tM8KrNMkBUEoxW0Fi/Ve7S5Sc8aZ8yGFe9syL6gBc0iRmCR7xNITUulP8EvC772HB3Yh60XJKB6j+DeCvdVyCA4bNg4uY4B/8eXZkIulnndp28MLDq0RT5UxZbCH3aQtUmVsJVdMGlrLARkRgbvYYwjOkbCQB85MmuibsKnZn0goe6gZ1IdMRAS3eQAa7B1ESxQOdF/ps1CBe3ITRojTrdf1IBxjKaUhss6suavEbkIyNwpnKtPGfLxQ",
  "069XN8vnixGQbJj1c/ETPgBdSEQUG1JuhGl1uqMMlvuneJAledwSK44EZYFhWuTcIiVqnblQdXCKrJLcAzCfMCWwg2DrwnQI3SSVJYuUeYhaTmmRxFLQfMkmYTJQsMc5x21wzbo3zwBDykJnnIK86AeKxryGdo+2XzsfoVWrtckMvbzmiwSWAeMlpluij1tDdOnBmWCCSqFxUxo8A2LtMWpGtkDsopw9gMjvR20ROIZTx4PDxpo/pCMNisuA8fpwMFAzQ70V80S0kowReDLUYZTBTo1KOwKvHfROLd8bYc+AHnoi6smhk8Sy93OnEABFdOs8pE/Z1rwPsH232Jel6Rg3RuXuazAJQx6DyKEjvr31FsW1SQx7DcoY6+0b5+IUNRdz4ZgtA1+kcRPPALkzoIgG1Iw1W93LcK6GdIyTcCz/Ohd6HirCN5AIpYG9z/pe+UQoyP5M84GLo7VRU0LCTbmGTXUHA6Qv0sHdFed3spheLsgIK0bOC8QbGslzDDc+9nzMxK5FWP3ynqTLMBTXJX+cD5oojffIVVBQxtoleDNaxJxXmHVCLw+X+sB9Bk7vZpEIMgrMCVBCJ8TBcw+iBFcIrpMEBioV6gp2Vl+qQOAr7lS8apELs/aG+Ja8lymxrxwwfw5bEJ+it4SkCIf+miQm/tCM3MDiEV10my+AHgB3jpi21pf6gWKWkEmhO+AmnlKHmcER667JU/dGoOLtMXO0yBNxd2OdLI+BR503nX0kEHgXEUl+HzNcEl5QRJs1jzYGhtfhPs9jSU3P5MxX3i1ZiA7V0Nm5UK73gzmWUUPAQE/iX7EH/52m7CvgoaetFFLkyjChFLfP25izUomi+GexPEFcMpmPGCyucHNxgz/Bhsu6sxk+HnOTGIAaA83Aljns3+ehMh6cuFT5HsYTRTgq6ivqYmwYM9F0DIcXjs8o9Vc7O5hfwC9/VMwKCrvEeIzUMXh1uLMUFwdtJb6pm84PfGMb3ZnALCH9xHlGRXI4QzZOBYwgiQFeAZl6uGdP9rsfuqdvuj/CfNC9ISr4xBpBP4hM0cmUNL2h+CgR207jGCB0s3B6RrsRRY/D1YzWRQcu6xx3viDpI82YjjAAO4AdhCQ/AC5zniCLiSHOKpI9YB6XoqGIe0hn2Kt3Zw46AlS5nOwK9sniArEC+54IQcI4eVtEBGhfK15oTfeSfqDsJdCrr7PjYW9IK4TKqC3WPm2xummLFEw8AybrrRhobcSrsN7RfcOhatC5QxogXH7EVJkkOSIrGvv4iG6/hlfTy9hmWAuIoYII1oTac+QjCSq0NU/Ou2+cF6/UXSvvEwG6GTg652bgmIjfQTENWVCboChQmV5w7Np9EAcvwmekMy5sZL4AtfeKwRwLvkm946E+smVoleAvzZyZjQviTuZL4nyJSIM0G2MEoAwFYPIV0PEVk/+GDjdBM+nk3Ngd3uUj+VpQPt7u5hYMr2H6WSQ3PK3YAqxq8zGGoWBXjYw3d6Fpak/HvZC1L7GtdklQQ9bUlu/gd89ng1ny8ICvhvF4RhhCQeLLqhhNnbeT5m+LeP75nBCS0rnntrLLdBY7e05TWl/83fzhwcvbUXq5gAnOm6xKOxrH+BfpdhDclvG5fiRNqKwaJEJPczBMxpGXU+LlRzBunlVoGFX/bY0lMfWvXmiPOaF2fObDh6s+AyJDPKevWHp/ah6oRGyATQKbhZwfXAkh8CWK7iZTWv/v0zGZo9E6MEUz9BjTFE9RL5wUzMapTjwfFNfCBjluTuPfczGt58lgjH4FtaBnMmL6YzssuPyTqhe/ImPEujto+AuV8eFT0r6n4ydMfxg84hrcjwzL3IGnxBEn9Ax1NK7gLkQcafcVFOHNrcyI+EiSF/msC8+S6VUqHqDyyF3uFkzMd7HnGxgHodbg0i0P+/Bpk361w115JMg1Jh6PNwl0AYrEjYYXWwhRYXMxnSNg53cd97sNtyX/DuIViHJPZCk/kL8ajadNKJ9/pL+etNu3",
  "aRI5242G+oD5vtGQXXP9jvGhMIo8Fy9c8t/T5dv6g6Qkx3HylkRPnSelZ0aTiI8AImamt0aj8UMig5XvDSSbs9wkJ0YovQEyvakiBEIf/Xc+gMwG1GTrm/ilSsUQf7/TcelezsKb0G3F33+z3Yk3XKS/SU5sLD7ceflyu2N8Jd76ZtuHUjcgiXKZfU99rfKzjyNeG0jfOGa1d0oTFqDjMT3pNBPgPzP03Kq3zU9nZIdHaV9ymJw2Cp2woGtJe+9J0qQF6zx7zGyKxYD3RSRP5PykuIUyiKZZOoa/wqsJuiMNk7E0XcYSYsRwuINyODgHfdDxq+ge5PLGcpem1T6hWLuHB/fvWy4a79mOl0TybYVvHrZN3nmfkl5Cvn/o9WYcaNNXrzLQKDEd97CLaH3pXNSFGznwRSzhisr4286KtTrnH2x3+KLvL1e6BbbWCSIy5IyiKVdZVMQqlyy45vMCCgKiuiTNLE9nZ/MU7m9yJPH8wKZ8W7R81ZYraBid9JYSWIaMrZgfJ6Y0OdpEm0S2iTbBC8cy0YZFMiXJSbBOR5Ioa8G2UBYu+B72Kgfe0LuLC91bGsd2PraPLbkCbl4Ok5lAgAmJhxG0VHIv4Qo2YhBfJ1NkJExXErwkBCi0fVolvqJDH2CvX/qFypVNMvO2XU0FxKWKO96GClS3kOQhVFPictrbVhtQmkfNE66JldWAScQsb8BneDUVVoxWEzGcXXwJ69DNgWbC1yhQZgBHNv7dJQCbIHyMD7OPJfABt8Rvvdo/ksMwek9rhtYlq+/qqVtF0xYTQWLxrGonUOWD90gYoq5B2nW/kvysqCUUvQ8P+tE4vo3H6JRmuaQCy453v/0E7v912tLxj+anRYI/K+7RJPza6ZI0oUZsvK0nPKdotHDPqCDV+x1gw3ckA/jNS4odReV7VqoiaP9dPL6Ei00CR3y3rLY3Fj4nXPRVGgeN5IEFi+PZChf5cGucXiOYrbENdPqIb7rdJQwOc0cIWLXQ4p4FFVCEq46AYlG9+/w6yqZQUkrswm6+gvU2e6JLCcRMyd3lK1k0kKiQXyE67S/hNNojKkJyhlSjbqR1nKFNxevnpDg+6JAS9spwptRP4OcrO9rUhNZnum11rlPbu4qmjIuAmzJ6X9uQimEh4aCZJVEMB2YTAe6VeGB4jBJWC6mJpqN5OrUQEDmWYrAHW1/rRX+SGidS+1Y5Rzq8wTcNhBZr49fv9Ge8H4LLcRzOT9AV7jYce4JtRY54jkKD/qsNFF4Vw6tVrRrSF0rG9JkSM1KsET4aY3AwfWPnOTD0+hY+zAtpcig7jgjDw0A9BYHSaSJzAntcRtggsFve7t1ft9yPOQjJboCDxhSOsEkupcyHmENuAJKj8Gpwl0FFDaZ3RjWWTaFaifC5y/5uzI7qjUYuYMjKLWprttksi6TQrGFfE9EewDXFTygCcFWzks6ajXYPnnOjyrD6RnoVY6v1jcFyR/FcQDQZU3bwDbf3HsRp1Jl1MQYlCbmTXizj8+jHPop99Z9QXiKVs6Ct/PtsYsEPAIeQnS9m8dxqtxtNkimcujnBKqoRoFVpM4sREDOxPvFSLPsp2Z1kCV786rbQggIPk5Hd1X/KuRVvSQ/JWQl04Nq0rWalpwKzAneibI/4B/3bBypwOV5EceaFVvSJgU+YIT5hqAJUM1/Pg/hMR8YIyWAh3ppqLFx1y93IKMwUx5NRyAEMJSNWZ6mkapxvofm1ZlwlpWgYWef0gZFPjLnaF3OuiuOebpf39MqWjUhX3fQ3L/e5abiEPscj5308BlllWtjeK9udUU17bXfMRnnvIX5k8sf63eXyVrNHL8TuplfMiL0lA/R5CsdoXOh19W4MCexTt/pqZ1u2+tsixgR2WGCdlmY696fRyUM5dv2WxIVWsk6bpI2z5/KVohnkJsOuJoqq7bvrnGZW39n9PBTnWLyrIZN0n7IPjnEK4KE1h0Ao2aDGQ19kaH/BQvaYKxvDiFarY2I9rODp",
  "uvFWtqiMSJWb0vSyKvRvP5zmC2tvi69b/ROEy+iZaELSkFWbD1ihzTnvtMpdeBbPJxhyRbC0UBijDKt6tk5L0gzNjj98x64e71UcR4Pw0j7N3QNu8LV4KV2IKi6tM5fUp5r6Eg68JtYPD8CDzN7N/LU27ZQyj4f41rpGdxQ5HKfj0DnlgrBVrmNFGd+scy5m0uvIXmJNFPV76f1T94HSVM6TO5hwe2m+fWUek/dcwlHpLddu2wjdk80//+a778wjqEvgKuFV9A5ufjS24Rqk4vfHKSb6WGOm2KXS4gS+AQawdOjfiHImu9F5tPVhONqkDV25kY/DkdjC6FYITbc8sdlwKEkmXa/WGMa6H/KI//GNe7YzucSvd2ez8Wfv7RxzmptPfkrRGFYMsotMVdhR5mFrKPegP/BmOEDhAeNq4w65yifpIrOtRWwbfHjQoYKhknBXWu92LesdwcXR5zYpRC3I62LsSjBVpDj4AA2jQbOQTpSjyR5RlbMoyoPdE2xpEWk2SHR2irhCAKdOI+EybY+xtL7NU7aPFvRfakK0jTDHNihCqcmRZx/SWdslfDYTRrJX6ngf65KBNWs/2SEX86yNsZ7jczhEQHbQwnGSxxPPnVz+SlV+RaKFqXvcHVcabqQPPilNq6xVvEZE7jI/mFpmr4zgOmYJOrNI5zxXcfruUnKdsOWgpqUIhk5n1Gmry1lllwP4DuZy33aVvQlaXAZhcW93TQETjT0f35+eg5h7OTwDejnJPCsWtknweB7w135vp09gL0FsQsP8GayVOkUah4Mr77oGuwOidkp42gXsocX2m0rIwFHMfjgee0mL7OuGX6H2hys4QPjC8a7sNG47WJpR4VUIsU/v/0g8X4NfrAHvPLnbRFSmlTBUZJ56ei94qqp2VVuUTlJw4P9ciojwAd9J0gUCfWKrTF/FQPf/h7l3bW/bSNKGv+dXwIhXBmKIOtqxqVBcW3Imju3EGzuTnVG0EShCJEwQ4BCgZEXif3/r1I1uHCgqybzzXJOxiFOfu7q6uuq+Jbta2KxzHrNsYtQMuYDK/+TtrIzVnl61Yy7i13slTMRViGDTaI9g25k0k8K1VpfW3DnXRMXSEMbbdGm9PSvwba2nfhvqmKe4PPwmgKstRtQ6iBVEpuB9QXXYdAbvBLGN0xXc5OPsSiEeIUqEBduFExLWRpVKm4hvwRMwYsvPs/NsogxnFFP9F0Fr4kCZmCwhjmGT47nxgt1qKLDFqZtdnK0Wd3Z1ihcIRgVGVGFfvQk9606gWspXb4pDBL5MsBnxJl6gORJ61VNeGb/HTOxkAVzRkbOvcFbC3mHYwaCbEQ6ABzt+1R/i3NQGcFIHKkCr0AFaKcY2mhPWDTAm36CSNmLiciMmThVpy30MS9W/9Jnju9DLVQxT7t+kVpQSPFkSdpGIF1iudpSmEXnhyfYpWjnKMVzGXZpFRD/a7Z19y0+QGHMOYlOiP7z52RMfVu3NN8U9LSeCmBrDmLl+LGlbRtOASEUPvkUSz9HzkvzjjJAbW0QPVQCV8uXjYJl4ggRv8Tgu0OFvSMFGGKbshMoW14GVr2n1+bQ5Qzs5YlnW0Coa4y7hi2mk9KDhREXXY4sutdDCDdWI3Cm6X15cXBzgkr8JGvQo7SKg4MFFhqaDdIze2a4Nm8NYF4zXWcW7OLzz8Ix7gl2gq+eYTSA7+uR5iGRb8QoQjMgzcC4mda34w7Di16HEPeNo+eUAN9BoZJpuFdkwvGatmaANbYA5ZcRzu5WbiHZmktB2XcNVHYWOiywreZAEWTD0Kw5YUD70/YY2BuUIOliwlQXZFO5J1GA3WRpHqdxNGfdGGwL0w5thA4by2WqMCUtDf/IE1mTlUM9qDVvGHt689CLsCBoRDEDR7puBYclkJmKvegystz0zVqDdcvMQoEvqPXgQBy4y+ii9CwZL/+z9YgJakPIZQYAWKSPdwGnK4xjy+rgyTpCwaSmXPqjNiyJwd3VeuJ8K5H4lS7hj",
  "JG6g+0MWEi4oKUcdULv6jHraF8RXHEGwz5tnSIfq7pE/ds7RE25w1wd9ZWKTmKKh/rRLcXIUv4kkWXRXgi+Rn2V5fyQN0n12WfeJ+1zv1YSJ5sghGazUUtj1kZc++kiMHxh8imsooDAiyoMxO3qzTjfSniZDSkiCcepW40ob0loayBAnIAoCmPnGyYAhFdDNq5l8QaylhKOttIPDkkdDtdi5KkURTwUtyTWdiJQqIQqjXFmSchQyDaOv3ieLQPkBXda+4GHuq1U9qsYew3wvzwHfDTGOWclbXMJDodPtu9XmZOnh6tMqq9/kYX1dbwFeOI8vcBT+bOT3mhfzEIMsMDkYY8ZcXxTk7w4tq+a80G+oBtdu1hIr4b07cjad4xev3/7DOfru1dEb5/UPHABsRCQJQzfHWnZ1ESbjeG6VIZxJmApPUqUuGOHEHBcYYjqNCgK56SIwH6kIqtJnNfAJWAjRF00QKBjjfasMXONm0NPRmru0E/tKr9YNkBWsM7ZgVqDXQjbuIlAFhjDOMhDbc+cDNOOXO7t1qu0mvju78D+ZHbVOUVG7CedRKKWVjm4r707H4ej+jS93tg921RVR3UtCasHsrtXOlSYDSYy+VUOHgAlYP4v65nL0xxpFgtGhV82F5o80j6TU1kAvmgetGjz9hpa6R0XeyLj3Bkl2DnXw28opzyuUyC+GOIwpACvtOy8ppgkmJuHnTNDFqN6Ly/88/7oxdd03JESUnAfpYd5AKbxsAUYRcd4AjII7vaINGCXtFYpwKm/DSEkRHCUvuWRVYauKchuNFoUJpDzGhXpVZiHclV8a+6RbU79p7WlMWQ9WSkd+Sw4yQOCJ/NI5BNfG+qAXIg3ToBTrUsGrPRMur1CTeSWI1JHUMVNywUy52xMq1Ntx9JmpuTGhccYZPxFv1lroTlR5Vd4DvVRtiuKh/Q1G7VQpniNGc4HeDr3Y+JIMGN+ij1nNvvAmrC71pcsNyHwyOmqbwl6LTcGA/GNDFUK7hv5yi62WZ8hGidBUVzBEi04O42IaBklPUECRsr5TCJYeQ9r6QdbLDUr7ooORbCh3S7VsyhvXjY1xhNZij9OAa/5B0DoIVYM0hJDrLMpmSYRuc/1UOBfMm6dolumenAYLK+MHK3PmHw96VvJmAaQ2CHnUmcImNNkcO+M9m3awbG7cdqTsHQ8riccQDmQK9nGXEyxS72asHaT6aJzqITp+6AdFt/zwI3dXxX1qyeFQVVt5BYN7uAnTNKz4/Fe0f7YamNwN2u1W8RReRsoYgMyEnFgr8YH+FuZLmL4jY1hpW24T13UYOT6BGV6Fond/u7t0WPhi1JFzGYfOLy8q9ua/GNawJJu+G9cQ2poVvy/sxdVabZ0WRbkYXriqxV7BAO3/7Jmt57JllvEk0hHjydCBBZtShwxSQqe9Th5rPbbEMEG9tykRCWwnDVeRe5TGONByDXt7o8pgKrwfUy8LbjqdjsxIhAsX6s+LeTZ9lRbzGOZbZkzImqSg8QYPTngyBqliGMT4gkpBrCFGJ7+lULhLFzwu4V0mJWmzadHA1Qb2JcNNTpX7h3+rQp5900D2XDKOGCrllINviPmTYo0GvcMBU3TQo74rpB5kWNo6JOEhgmnprA6JmSrf82VFl6zQ6rQmUobEhCYCjsYRbjgHULaABnazcYxxET8S3MW1BnFZE07HsoA1jb2aAkvjYNEI/Ti5bLSNbLNtZFH2IrMulQ1eVgpu/xB6aoXh56fBNLjBwcRI2jUKo2V78W2hmDdOBBluLcuRb5V6xQC367NyfM9E2M5marDyZ7UhP7jPkB/oIV9tPz4yoWkw7h2OeRoMWqfBoFKLBr7JahesI7VkJ+FchJvM22ZvNsLNZO1NRnFxNXRITvXcj9F8QcOc930sSyeReUjqeNMID50J6WQzvQ59Nmu92BFECp2G/Z1e7GQYfSDN6+61VZXyPEsOTS8hdYJDi0j1VJhyOIbdZLHu6o1ACbgDlIU7Sg6r",
  "SBvfIRRG0yF0w2YP9F9rSdzYyNY9AFfsaqCDfWCkiBk0KNQ0vPt8WokZ2sR9sULwVNb+nPB8v2gbcXXut6P9pYOWKBWEvqEAMgwmuNbkUlZMIN9zdg3BppqEoDTQ5ioPbpDNjNSdJcl+jULKQZg1wc+o4bM6pZ0htUgxEVMfKy3lGGBVpk3YtoOvfrSxQbYUIl2bmQEvKzYGtt0tZnjKgYhAqEyTWwcC0dAkFMATPCREYK4wbbUhNfPzrgXufKgdJUVL1d1ZB1H+s0DKNH5gdAuW8kSRH9yNp8z9tnCrYMr1BdzGxKwgE2rQRIFKoT0K212hpQuCLSJUHMUtBN+rgc5mB9tYUpHXVTVbDsQUCixaVlBjpo3Yid4n0JGkGaSrb1rmc9hg/1J4KTOOVTY+wVAtr94N4cGKFkrKCVzQXzQLLn0ES34feTMjCTNUkF1f2clJWxt++4130EjJufesh9SDobANip67JIc2WnyCmYAEcGXyZO8ZhvvOpIr6pXZQDB0zu976QDmoSNivl85bnEADdOcYxSYMR0ORrAaexF6o9HbfeB1XSaMClZtVJxrqnoYWslkG7f5bWtnBClTPTt1sYKsrUWPnaVkD6EIxmKCJ4F/axDRFE9O0BgZrFgDW23oB1E2rvm/pvDx/zaYdMeJAZWZV2yGMzJtpm+1w0GYwnKHBcGCjKd8wEm93vOz9FMIwzslhtHk3BRUYw+DV7JE9IsRQOyOHxE5XaW6B6KgXvcMLtvERQoyRNCXG3/Ya9ocq8ZmZ1MmFNoDNZuiIUMn0gt+86h1eSaan2IAthizUlM8MG+aLj0ffKSOmbhfGBubDmWGswSS1zTEJPSIRF/MjVCzSo2OMo2NcN0AO2AApHXYpogyjVi+hXS7/mu6+JGvjJbmOcmN0oGWnnu/fmMOgpW2Q8vOsxXIMCXbNdKWNFNuRKfF1M8loXq9hSP59iStUDcF6qi2yA0KwnjYgWA8aEazHNoL1uAWMeqDdWS5wV9IIRn3RAEY9sMGo9XK8CpW60uac/FkjRvW4CaN6g9qaUeBaWvoCW/qiLqBKuOq4BlddsSYvEtua3OhqhubKkv8x7aHn4ihHhqeDqIfiMyGvXNckdqwED7DHrhvAkyIbZtBk5VE7eXQx4SOTVxKdIHvonLjDgfsYhKawHeP2WTFm9cVY+ur50nG7xgs/RbNsXqjnGIPouDqGaU+VyPUfZ8r0FJyUJyq1A/Minrqnp1Q+mzlOVfPJPrM8E1jrhiC0Ul3Vea+q7x6GDzfCpRIB5lzi8oIyQsWphOxBQcjqrQpzwaGHZWEwjNAItKNCqIsyftQhA6h+TaV6UoaNORXEZkpKYyLqtI53lyV0I1XiKoomybV64cmxbnB1wv8uRmcYqbKAg1plUy+qqFZ6j4BLy2yhgIJlSkCu1EEnZTCdY+FKU9kZ8KrMqHxJnBkxAT6ACNxm7jErF6T+VNFhmD5FuLkWLSglibsU3Rpa63oP4h6jm/ENIuLTecKu0SaBpd5Zw3P+fL6YIuGWAfSAG0CK20bTNrrVChReC15Rk+89u1YZfFuxNtYoplNGmJZtmfbnJKfLPCwW4gEa2BjhBM2HiicRNs3WIRQ6bHTlGRfFLO9ubV1dXXV419zJM5K7saLm/ZOnAa3txQSN+21MR88spqOaMzya5u2dc3xuuCDVt23JAOnqsyJMlIWl+gYsd8xknC+mqCl0Cny72QqydnlKc1JLkY5j6vtJmK5RItn+53+2UCCiW4ojiPlrlAVp1+9RDsf8Vljc+yC0h8pXtF7KvW+32/oRQVjRb2KNckpeTUVtHZvDy800vDT5eWFFPa06vcJbo/mscnyIN8nelC0bQIPgKcw+8gMdrmL+Rce6Ju7f6N7cv2329xqj32VprQqHETkTmmEhimaH2P64fRzZK5eOzkSabe7cMr0twRrBkqvX036NCFA/6tqPzjSmACI6ks8htK6ZMHLlmZTDw0v2KOCTM1SZ/FYu3nUI",
  "19Zx6AyHQ3JlWM1s3+pazPsoOgvSTnzsrY++F9baUQrbO+KnOhbSUknwmzEJn3SuhNXw3TKy5uYkPO1WwmuWwY0VT0MKsDSwsKyqZrA38O9CLy755SNMdV7kv8TFGEnvXb9krE8CUmNPflggTxS+SsCHu75/iq4dFktrmSD2c6letXe2GdmTQV+VuNmEKmA3s8cmSAklSDs6Aw4f8Dui5VnkpxKXY6gRjFdwaIMTkEoh54ay5qMro4bt1mMAiVQFTh1pV8fCrhYY9C803HRNbMYIMv5SAcm8Ow07lcFg8IBb3LifKZpUV9ni0h7Hw+g4ys9tzuAt8hQiKt4To7FONYuw/Z79kkkgXGrE1S4mZu+1O1dDdntCU+wbDPAm/n+gd+YGarc1FlpbjU7vSt5hPrr7K1i4ry1W7MbOyW3W4pZu4Q5pJitPNVd5jeo5vS/TM0//6xrJ8rUqq2JxXsXhbLZlhbJdHtTGhOyY/GYW+c8li3xDC/K3wQoO7FTewZaotpH5zGyWEi7ELqkOo+OSfEBhV9KwhdXX1eZOXg+jO17nPZ68/fc7Epf9nLx9VMDbYeUVHpZ2w/6Chhb0olHMPcynoqI2CMufaVmuJOjQraaqtuwtHTYZVXvs94h6DB74lbRoc/iHOh6/lE3kqt4/0cOeZwvjxzZMF36k0MH6J3wNM+fUSMMeJFj2aq8wqfxNUqUbVkxz2sBEjPLoDCe7NP8gWRUN5fDWTk5BM+sUNONTUE1QTQWKetqfcGPDu7OFfyvbNqwHs/0emRDMn4P4DmCG0AIxiG3Ewss4uuLwiiHiu0VXmzAwDOfgeHhQlM+mIQVX6RuuYWX8DfGi0QKUJNc3dnoBJZEuUdUVw4AZzkdUnwqOgRVivfl3xjuBY1zOVnxZbai3GIhiEDMuezdLw7pYRgxCm93e/s3zD9YiptaeyXMy7fXx8577OGa4hlT7zyBSYC1QELo/7aXKEydT8b3QaCrKWvxah73DobCOR36f1k063oPrTE6hbm//B0efuGPRi742e5p5ZByNJtMpSKoP43Rj44H9Uns4YJFlCRpYD+0jZVv7Rs8ukGfWETG2k94TwQMVtDO0/HhiCYGQ4+KVnqT5UsWONcWe6tfRHn6IlKu8HzjXHIErvpmH5JmfSnNs5pv4OTowNMGtNllidvl73JRm+ixhCJ1Xj90TII1GiAIM04OxjDs0Cq1zQRUj+3Lad8dhctGw3bcpwKGTSyPZ3h3YtpkCsC2DJbO6v1+DywaX6KwWdco0CMp6zelRNCbjd0ulzjg7/Sp63cu7FEaJL9OpPXo09sPQG/oNEaJlWbCJK7554oTS4DTyTPmMqIgdwxtv7gliPKWpj2hhOyboIioS3VWQ8jvad1k/ub01vrbc/SSaqW51gfVQdQh+SaOlI29D/ptuJRkJflg7IXm/npRE4KyZ0EuOrbCTWeGOSN9ubCD1gQ5WRU8rHgRrRps+W2FCaKRAh+VvzsKFy87A9CU92QcOjq1E1lANKsTc1nxhdyYlTaqg7kvbG7bO7l13g4Vt1Hk4WcyYI6SSoMU/nhVjEAv9RjfUys5Izz12BWTKM00/VAId1Htc4aGo7JQos3JDRBqxh7di9mcmZv83g/mdMogH17EscgQ2YIij6mRwq+j8D2/CUL/HEvYOv1kVPjU0z4EzArQ3lQQQ3nIIzEFGH8KKguEvS9ACHHU2Xr5lzSsdQd54Wf2QXOkYeHRQ2uYwTX+5FfLUYc3j4U28bDlAl/NyHTlent02lHwF6XBARdyxj3Pb2If/J0Q6mTa1JuodRsx2XWRvs6tofgQV81B5EUHLPWo/9fF410dtqBqA9PewScVbocYZp8q8w9sk+kHcxYBG+Ntvg/ADUhWpn72bf8H4CHLQ87puCgpvcI7UNbg9x6NnGOW5yH0/yHuz3qHUYiYuyK7ShORgsM+mutvbmejqQ6ruASdV6mWQkveg6Pzr9vb7Dz/+AB9hqvHFtUq40kBldBF8",
  "46MH0AN0gcGa6JK8gdxGGWwlpShsWzE+hPd9Hx2l54XnzYJLHyOn8Ao1V9Sh+rk3A/0QEb2iI9zkzSMv9y59v1u+RwT2/WorEOm9zncm8qCSlHx02fzRpfLw6mKWtVLMfL+0WaN5Bn0wQLB70KRJWLwD0QVturox/FOuPMaPtai8lpxF5DFXuaabei3N/0H4L9tz9Aj38cRpS0MucMRUhmNXnDdMRRh7sowGBvW1lPY5UW01ZQl9ePhNRtZllZYrh6ITqfI3W/yckpxyu5ypbx7ezHoYAQDp9F3ORk6UyqMR+dwWpfyuAHdYG4NisImtqtBLfmYyQa18t1YFP6rWBWcgLYB6uMGNakHVlKNWZoCo+UIXu5Iieb6aKdJAvytFPBFvS5FmgF1ImhOVNH/QA8F5QZri3j/LFFVzNm6DKgumSCEeHEu2FpUbF1tpPwuGPeJ7EVbIgcHA6mpXRwJY1/fVEUgJXOM8ZhM4/abIWDdAYJzKd9V3lidxh5jhVnAm/YnToxK6YxAiA5UmlDhmz/eBzTZ71wESwuQ00Lnfh3n2XjtF6UY9IatbwZmA1cnsYBkxk6CXFtdtW4bNlCNFTaGl8CwsxMu7Fi5TE7OlO7SGe6q0MfbX2D+sv1ZbBHBXun/YEhphFpVDSx/e3LWiUQRp7xBUQFiZShFVfqgVS+Pts5VWgDkkpaGJ2k5+q+U1Wajg1nTm2s1hewxZLVdVVe/aQJhDu4lc6kuZEf4djIYukfpU2Bw7FG/p9+9mS8rUCrygQ8qabmY40MPiWCO5UvdKDRy1IFgGezNL7a6oPuxrGiw833THpqWwIQt1t5oJ3K9kU08R5XlDkvp2NU2S/22Jln1iHux+G3tx0Nx4QWRwcQ1Ce2tBuo2FwKpcfkWukPJdRoHO9JZiEPrBVAfuk7REpqE7tDAYKmYw/7RNnk/I6cNKJSjlRVCRMoE+LKjO7cCeLsQyj854ZZwgK0mDWjClqsjgFMEtKYSNG4NiASnMp9cb+HeEWOKNYxb9VgYvIX1R5HEPZwOrtYOJNLmOoTy//LMR48I7ZVqcifQHl+fXw7yi8/8AGcIC4t+N8SqDbhPhDNjh6VtxpPx5EI6bwtzOzJlD38GInVamTnl//VkAGxNf70Pj6j40NpGovsXQkCiIg8LXYJcFYoPjiIDtMWzZblwCe9+caJoVAfI2iFcC8WvtusKt4Qbidkt8E0wQQmjzCK9GDCE6ua5rELicxPWYndMggdlXCDSW2aq2T6lBolD6pNpzwpqSyRqAWYNQALNg3qEaQ4A5sMjFRRwS8fPFRYATNSgxhiW4zVBzfCTMjhLCCCDWYnUk2XGOqHzoX/kpTDhKi9aornMVTopF4MyYrT1w8kW+SDHmm3dGgn/FkJoUVNeOyfXN4JBQuZoahZw3KvBchtpmkcQzb7ypv90JuvVFK6yRjjg01Px74mrhTpF79g5sLUHTUvbmox+Pxd/1dQ7/WnvKtCrPmxGnVgVQmjuhtWtkHgBJZCUnZNTNLmaz+tk3eVvpyO5+xVcrj9oFtDT7+/i8sdlEx60SDa5RggrMlVrc7GLUwuX1dmYSFowCqzbx4kBWmmTXDZPPVIz8nQahrDk8Prs7Mn7dZjg2ZiFuquMBAvEKFmJlylLc+hothUfe1FI8xf90OxV9L7U2DEb7dDNYYfN/ezNZm+r7Q7rx5qAqScjc6H5dCW7+BcUy7GLZSb5LIHjfL6Yo3EVU870PpriW12wJT/fkMIkvviOAgi1nmE3IWQFxODx06/C7vDNK2/ZEbXhyd7QbqYiQYYTdSodjzQ2UkyppNwR/y5YPbnhsxsmigBpKaTv0zuoy/gdR5TgqvNnoUUeOQ02ghhyHByBZWzjgUB+GBIu2yMAhBoIuaocboOyYtndyvCGIsq5tk9eHGvABx0zaxxt6hewOO/q37LNkfYEn8kvui3iXL+CXwosrZwk8M67kOQ0SeEJ/5Z4Sxt13vJ2D60pwqq/sOTOJEhUb",
  "m/qCfH9WfyFnOJYQaAaksyJCZ3iOM6uf4ywk8LFyjhJG67nKTEHnGNPCq1fir9d1mxEHvD6lQQ4zQVpH0gadPOqXcdYatMbyhzECsXPQn/ED2eWW72o2KHodHwdZT9ygy/I/Iwb4P+ftQqFhtq8L1bHu7DKYrvB1Me1Id5o4p6aJE+PUXtOxLi+d0tIGgEt22Nt5srGRfdPb3WlDZyY3mfcR4yds7omSjiK9lq4gM68G6Wbj5l6bLXefcZF4bR42mTyRTmlTMMMIyYqEEzQ5O8Gw3wsfMQ/NoLBhGwE0V7WSlPIn6rpi8FtyNInxCk8z5wO5ZRKtBNqz0dyNFjh9o2JrbzcUqpOXplqvNn2v8PIZGgbViptPGbO2wtz9ElKo2H6V521p/VU1vIOCCYYn7ux5lA+1w0Wb2aDNsahqSSKjy1E4C2NCsCkX9lZnFV2lV/Ku8yGa0RD/EJE3F67np00eNQwzTCPeGUazpnCyei7qM5XJm4g+dbwdvymX9xoiBrVcY+u5Tl72xxOD+MT7Pp4QbHQt0zbz8tlK83Jl+otaxECOJLq0Q/+ZeFKAnDOsoUPLkYLF/9A2i9bWH38pCTUYSWeJVwQRGYjq35lG0qmyLxmWUlobGiyli17CdsHL3uElG0mHpZF0imhEfjBjQ2nVUFNpoKopZraOKWYaiSnmvQKPYk5pApSqIpArW8cv5DDvd8RE2WCiuENHbppMzVqyeu7K1uEZD8fFuhOsSUteE+vbmoSrYb3tMt01Hf9AmVZM2eaSlTBQlcKtPX8bS/mf21gwxtnKzcQ0qm8mYFrdXLZtJqa9S7WZaIUZmdqoMlW1knYRC1xqWoBW1ABGXCX5WUGjntpo1EHZdfCovLCwSN5qa0UdsYUokaIWR6u7kElWelppvX2WsIXb1+p2XaFOy9OdBkAD7ab6eI6kTCTOK/IrXUt+2aZkw8qKlBkJ/uF57CGVaIzosdrEM9NKp1/aeUvpVx50VG29LP/IyuuVsWgK+usdrjTJtcMQHLbNGo3CFbKwKkroPey/zHPTanYUQ9cathtxh2HRoUZNabZR5zuWXx1qkrnhw6M3GEQYTmasXO2cmpx6cq0ur/LsaXLrba8xDa5GI7DsjLiGcmFsiULWD/6AUVUtZXI0I6sGbCHaJPM5f1Cx/MiBzpZmx9DmyXCSw4QJ5GzOucydki3h8A9bqfS6eX/LnrEkr+ZqGCAiArbGIIwnQUk8AiIrWSjRBXPxT1RD+403F1URHv3xDF5gnAeUmILMHA+WUBiqYdLKEBHi+5W+tU2ZASy6iGZJLmJxQYdNZFuBp+EMLpOk8ycK/Ee0lz+c2Z9SS/6ftV6KXr1a12gwXObIQNumayBzgOgaWZuukaCukbXqGi18FHqVT7R1qs/Kwu1tFJBcg0f0VzQMEUFwV37Jfa2rJFVdRSYSPJBfagOFwx3u0t+KXpO06zXJXXqN2vM1mxzjjY3YW9N1vGpynCZmGKOhtgQxOfA2cGlFPiJLtYNjCWGUgo9qh2li+zIBV7VmswoMSj2jnE4Pwl7M+NJp7zA92T6FlTb0+2E3ht/wX1CBS1qLYdg86FfoRhXOvSKeBpaF36AGRv2mum/nQWmy/7bhtRThIGenRMZUSYO8AVMFV+zURFRJseI1RJV8JZyKCn9NZqvxUqQyApiCBXQE4vLUAEzBDrB29zVUFJNqzX2clrAndlwsFMc/CM0w874OMy/8bmiEiPd1iHih6GtA6y9q4ajvhzjgwx5GOIAQiJEUctXQWANCS9TB0lhOozDuHcai8Gl8OOaeU+kI/ot6eChKj6RKhl0GjnM20L3gXhhdJQpdmQRI1cLgcseP1Zh+xy2Bi7oVBI/OIdMQxEGMvxiMheCFydFGBngTeF2H+HrZDxr2C5q8943AQqBHiAZ8WXsuVEe+6sBy8NOQULcrk6CUIEZ1FU5FZUlUOejI/koW+n5THu2Yfq35yCiu5KLGdlM9qoK0NekCVY9qynyz",
  "KWEDD/EjHbbo4F5r/a8iLU0+rZYcCnhhpeCgObNScHAyIjfiutyISG5AYURu6KEgeAkRrCvdSg9qRIaoTaREhvFAT2ZNkxXhCwoMsyMTxwRgKAESBAhyWRNLEcEJ2Ed4e2WltO6jmzHu/c3DcKmID9XSHqHgVo4OJLsy4AmjqKw3OTDPeR/JxgrfhtdgYjr0CcLsJviFp6JNP4JAqDhhuE2ihQigCnUYCCmk3pVveg4d9kBxyeEmxqEeZ0iLLmFPV8HIl/ftCKPUG6HjLp56l+k+gFqgxxtMBgFtdgXvzVQnajWOJxEWWcky99Tf2NAvvYlgsC/Q/Gu+gQX9GA9DxGqEPRvUcIFNg3XoqTrc3m4JHd8tYsltxZ0C6b3wHbRcmw3yYIE3jRtbw3l4UdymZePfkvXWSuT29oEu5rujre+yvMAuu2fRNzb+smZbt9curYiwQkeElcOxHFv+aTDlUVcGCIx6hyM2koj6ElBUt7vpEuQDCITFDCYdQmgGICsUfsYFny/gK1c9QmvTr/WzLt3AjnL7umsgowUWWeo1Ct5Svd4214uTyKfnRgqJ3D2fY2TUrFscjDc2oKJXRhbeqH1CjZV7+uTTJsb2WmxjV6o12sJTHPiK/iKt8ciac1CouO8ylzbJfF4lJp/Y7jOSQ8J7h6xgPv2X1CK4X+tqCUTjF5Z6ZKlChhFVaxi72TDSAsqCmHI5ugVtoc1vS/9vub4BQKAiXUat7GtGjAsFJ+dY2shyR3/bO3yr3NGbZKO/kpxZB8fUuxa77C3Fw7ytZHncOzzWWeIHrl+JmFGpvc0moRkx83Z1xIyoO8d8HP92ndgZ66gXBhEMX0UbwnGDot7sLxWAnCrbe1ET9UmnzUQvHz5/rlSLd0ddx/jeEmWSQvXr/Zcvl84/s2zKX07Lb9lVHB+hOGr69NUOguxeRpVPO3gvL+YRNP+88cu95y9VkX98+aGW84+wcSfLNTy08r57kIzulKwIsXH3W+uM4OpHPG+MMjQvGv27ArLu+N63mOSN7H7+6a3zUzSh8wGto6ykK5fOeKU6Q742nWAq6b+j8XhX8oNkEbkGOw9/VfetWTMajJdYPK4XELEZ/s5D3GrYgBLlAfnkk302TuucFYgBmmlQGN1L5+IjrfxOPvl0DE86JIzBdj8qhU78RyGIn7RBEMsmk6IMsFhIzd6CYZuVMbHNi4r2hclOtk/7yK01hM4uurAg4AqDd3H88omZex+wXnauaqzb3vO9tro175tbameoAGvX09QJE1CfWCvulVqxiiouzz/+bUjJH6tZrKhiVfVdt8YSHF3oellYkeuhLs+0srAKbNkS4C01fl8za4jSgpyarY0wW7OuIgboYNOYFncYO8TdsYlb62nVAy2PRhTdd2Kov+6LciISnjwpooFLur8y5NADUn0Dt+x2uosrfsDR6e7pqZgfQb+vmx8pZO7KND9eYSRfzfw4WmV+LHu7AYiAjQubBWpGbagK+NBAVLhUtDDqNJYWq6u7DleNg+QIqWt+mccmD16rGyiUjiARWtlxBc1WhCQDIbRS2JqRiNGakYirOWubYt1VwWl3oQ01ek26sJck2qJZ7loD2Iao9eei9TtayihnxHvuFNlolESeGhvBCIYKbosvPAW0rDra8FuDvG/GkJvlqYZfqA/INY0jGvVlff0kailjlaQkyhjFqOrBEZZaFQm7Re9QSKoXiqR6USOpTnsn7veEW60YP6qmmKBpVxGw3o/zk7VoDM/NQCV1jBtKQQ6svVDg8q4Ag3WbdLCgVQeETLNZPEEDLzq65ZRYXXEKGpW1IO/95kV9g+wEd2uROL/i4lwd8RV3vCDpLUwW1kULC2skKt1CWFgXDSHCQdaL+g0Bzw1duKjSessefxHMYGh46GMzjD7/eKHK83jn9vb5c3/TeDKznvBOLGkEtDrITT2MsPPvF4z85RZBooI46v/gRRyb4ZIrCTQ9iFbm93OXzeySHImMLfOXixfR50Mt",
  "JTc2GgWlOnuG1UfK+BQ5VhBrVxahdc+iOaH1A58Nu/RFKd900DOWCERVbkVC65s2dWAqoqGMuWGHVRI3FzYRfItfFryHv5VrKSscXrltDRxzIxo45rbSF+tJA1wcKE7zKKWoqMUsNKmaO84bIgknuDmi/2bIOcQIZ47vZSujd/HXzAmYbf8DaUT9yhTuXmawBG0HN8pdpruo8IEHGKKKYqq7KA0jthhd+s1nmCs9JFb7Upbuvas8HaQna84OUNubRZuzw6zNw2Ehqxo6OsyaqfouiapPvRgomeYfRP3KoQD5XkYrfC91ivrkojxQaPalML4gWrwGV+h2T4RL9ES4rHsizMQT4SC6vR16BraHuInbk1Lf1JOSm1rUAQU7HEhKMiXz83mWJK/TIvt7HF15N4NoHF7G2bwL2nmWFWM8gamdwRwVzHy2HnAdg4331blQz30cpeewMv/802s0EINenRYeYgEjR13cge9TcvkTmjonrOFP26YEYaISh0oV3U9zXAioNLwBgpQTaTtq/R5RNbxHFgbIJ0x9ZXHQJ+tCv8id60HRwgSzmucM8Een1y9hCxLBx7YtAT0sYeFpJSi4CucpGgMwPdBepJwWdBUSQiijMKh6iwmeFTcAZvQf0TIBAss4MZ/pWuG+Tf3mhWnX0fkij9RQeK3Cww4sC+/i1IYVoHgh/JxJa4326mjsjKWxIYg7MHyzNrTPehuUX5AwnCtxhcCbLWzx90XgwiwMgk3SanDjtrFR3A0lQuQuIxW+ZnK7hELlYa2prRFLapSabsLS7UcyrDRv8NNt8pkhgnN0xPPXwOZS8KfQmihZFcJaX19j66a9wzfI7mu0h7E+dOuzq86FzbVuhG2SZlJbDHVpKQl/iz0OhREZAvuL7/CXcQs2B4dnnA1qdHVZUXrBQN63t6AM3/VedOkvz9YDYXlT2KyOfwetho6P+2erQXwtgvfoUvkHM+IZ3YTSqrslKTJBWoj2FybquZI0r4fWG4V6LrFzoJAScaPL3PHskeI2M8uXZgWECE17oUUOfKcF237dMlgLHrgTwyJDDqzeozWxkclG8yg4u8/r6MR15uustr75lZUP68/DrQBlcGMgWdnXNPJoM6v35dGlvTEvEFW0DoILSxWvb+ehd2Y2vuOiXqi9LZZu/4svfk6HxGzVMN8H6GY64TADRnTRnv3Eps2bzgK9oTkIYBpF5FGMyrCi3OiU9D+Gyvvx9fGLN+qVAASKYh2H9GPn+PXLFx9fvH3z4ofOGTHfFqBVIaKasYaneg2PvcLQlY5fvX318RXSV4Cq8z1XW7F/iJbz2CRMUueUqVFKKUbZAmgAA2GQdnBZgBrqBWRj49or72q0cjr49BV9LNENq0kDl2VkeYrKVVpXrgoduFJRbv4WmwKg6HlakZlGGI2dg0TjpHEkeDdyt3tyirTnHblUW2mifNCx3eHtbc6Q9bR2l6ssmUTKuJeSX5MoAIyYlzagYsqHnehCwR9mDobQp15dJygmHKmgGMlcYxc1L1S4d0I2KkZMmir8Cf42x4XrE7rt01LmTWMYp8MoHCZxGgV8cxDlISz4zhHia8CbClk8HIWod8yjiTEfFjKLVmzJvljL+ZztTlLMe6Ic8b7rDoSjY6klVDfHbeUsy2EooGdiNUrkbuSiP4FZxL/rgEV/8+rhKu0F+R461vvl9Uu/MT/cfGqMJPy9ZW0vx+T1wKPE6VXGxB22/UpMEmicRrSnHXgEz5jgpmL13tt2D/e2cQjFRRv+7dNtWGkkyOhwB8dx25s7u5Dc7so3nmGG9ht2QNKd9WQjpbPlINRM4xBUnn6VYBEVYXJnz1YDYQp00R21R3vAID6fxzNp4LbYi9W58Aqo5vcKXCSyqugIsZXoRxI3UxRWQFbeoXWTRrhjh4vV4I3wZNqcXuSkozRelrnqfHu5zmBVdW6o1jpVuYqL8TtY3rHkLxchsZfjKFDSF5/ppqsW5z8eYVvdDjWYhHB9+f8v+EVx",
  "Vq+OfQkDEundhFVqOTVB0YlhMfBHAfSglQ1fmqo7uAaH190H1k0lirqC3AJpyB2FqKOmLySmfXbl23KiYd7llTxX4wMeqp8dweEJYBrgjj7KEaqHBtkJDSq4f6rBeqCpFI7H0IbrWWdz2g7ec89ImkHi+dJNv+SQFjo9M0um6vaQfJOnFyKYuSog7QocTKdM7hqWGtpqPrGCz9V+oDlGCxLze7mY4GacXmSg8HfQTzEt5FOLgUx7TKe9m9/RqYrI25QCTrSfGm7bI6sTPdI2J9Bv3kP+uDt1EJKL2SZnMSq9HQTihB7lJI15XkuZsC6rXZKHhl4knwRVAMlcOMZpewEZXoVd95dxWOQvZjPYPqIbzoxgc168f62ZQ6eU+wwFdgx7j65D1ySN9E0cJDqhBIYT4bBFFNM8gP4dQ2b4RRcP7fA+fc5Mq+TZoHqUjO/wcnZxkRAuO4ED8UKIFJMzB61fHRcBUD2iecBF6IiiIYteeiKBYgQ+gPRxwyFxjOJJKh7LIAMa7s3RNhrkOGoNB3g2jpCbeNTvkPjLC+R9IzpcHGh41Ck3NsfOeI8Y3cwCyNnesY4GkC3RhohEV9sTz6ruCC1Wq+0G3Hg5CmYxnc/P8aPYtCEuCkL51xhKDci6VTDX0vpVpkqLn6JgkKSVibABNvcguhtou1BUc1xkzflWbqejJkMytH1KkQn4kX9j7/D0AlHS3JXP0JCc1A3J0UpDslr4dYOy8RWaj03GFetw1sMoyPQYJBTS8T3YOTCTTypWuMS0wg3JCjcMstvbYedink1/YbZMi38PjZQf3D9nnUPTWhTkAQI3ieEgbzaVDS1TWR8tUXe8B6+waerMJ9LIm1qHVO3+WFR//VbKqJWyIPmrbJWqNbI7zIuZaV5ssy1mVduirIWJbw3mX+DGcnmgzUswxU4tSsikd5jYDiNpL9Fpw+tB+7dE0NTuNIJwn4nPIo+PfKLLeXSh7bNypXMX6Sji8TLpndShpRWkNAi3l4schHWew3b3Mkqy2ZTon0uEaYUt7Zqfm06vVXKkkRVhWw4j3jSwiK6aV6a9w2mHK8wxPvXnD8oXUnWig5PuVVrM4yj3mhEq4MOTKW0dgimBtZ1iS/amhltXoyqdzUclB+KJZeIhr5UBXOAvhOYtwximwmPYZ3OWEXAwRU0FNzZTiTh4ePM29KaC8S6+5dMqgpzc/RSidS29vVXp217XpUU4SLBmsW41jEhKuHG1tUoVHlPjOW3exVij6he2fWtRe/53hdLtYsDPZaIa3kOozKg7DSbRdfd/sLYBU5R2E+YE0NlPKTqnrZHL9I2mHkhTKIeWQTBGM97AqCj0TX9zp7vjb3rjptv+koJ0YnOQZUZnwgR7MKxcLyrXMz49pOpw5cwX+DC0Emx7n4DWF0e7S+dDMV9M8GxQz0AVxUohp3hGuJgrxmYdePpiAiqQI0tSx3mDRPNEA6V0wyQeo244z6D6IAeEmbsjvoAvhsO+K0dkgbOgfwmDPc3ScFLEF7itVYa+0lMDi8AOF6xczNr32hoe0Mjxbt9D2AsPh7UjPGWQaPCLucvndF12Lcr8X24ruRa2jUxUodVSFpzVNErKJ5gaVdHclK7CqrmbTg7NkoPAclQcKpUVbrS4vaNso+lg1x1vC3ujzL26MQLfkT7L2L7TboaROt5tgGkoHaxI7p0vrazCSlhDoxrD/2Q1FFYp+VeL1KwHuWFSBDC+CoczlWUOd0/sB/7t17KRcQWgdNpKyFs9JpwqWaZGIWIXjNrwMo33G9pyZjVkg3LHc5di4h8tK8nCyvEXEbTKOvyJluEpQ1SxjH3+6vnS+Z6lX3WLZLgtrAGverkOM+pb2AbBNr0+KI3BcFltyDv9JyqZ6CVzDU+DRWOpjdIsWktT7V2zXzV3h/RsA5+sOhjU4h9KEBVhnOTVasFEZm0Yxu1iigZDRGaitUcJSMczxKYPY1XeWwMbmOIMtvlQumipLPzLRbM6wQz4z2WZdllJ",
  "h7UCdXJaSFArE4140JuuoJUqdxigMJpAAUQbVN8jiENsMABVZGxaM9qIOgcYLxW05UJ6nbmL+Se6eZjauEXnNC3RVZHPx8BA/dSebGktUA0SdUT3OB5wDhe9wws5BC2z+DT0g7E+W7UmLR6oDli4BWh2MFEEx4bqhTCB4QW0vlJ2lKcOqS3KkdTAELSI9ditFLZHonPggo9OVagb4fku0fQpb9PHj7RD7qfhZ7UIPAo0gAIOEXziB6AH5y3oCVJBd6mOqqFl9IfW9vTCV5tDVpDU5lCurE79pMIDoMfCfgeGIp6Ju77atE17TT0ujqkVFpIDUN1pkExN55t/xrbzzW/emXhD7/NSFMlSdBYwDW0bTBEpp5G98s3Gm1fzcCZbqChwB/GI4oYbLGVRc7H7Z3edo9irxmy8t6c8yA1HoFTdE0IWcdh5eaQsiOTRd5EVmeW0Y/r8w/JtC6PuNvvpRNZibYbTlpTVUbkzjMqdYXVdofjbNi+cVSGonIW940RdnSfHnZ5G6sVqUKyHCB5JlJdx3WlrXDfFL5J60xjNjaXhhQG9NJsDXjFc7vAHW4t+tFwrLG1y2bhSCIR8xEeUvGwevsLfZscqJ068X2RdHijqUFMaSC7LACZpoqhzFUq6yjLflPS4KGZ5d2vrKoTRvYU5CJkxfm+4Vv16vDXCiVbe+b/trcB9uovh/XcGQ3BRIcFqOakwIqJWQIdr8Q6a6UtxhEW2Pf/Ow1jr5FN2iYiI3erCVwmeWBE5YYyctj2n5QiYXVzoQTQxYI0edVdvWfnj9PCF2jIn4ciwwC9N1TJokVYgyuMV1nni0HxUB/THtSed7T1tH8OyKPnBP+a0WNDbGPhRgpLxap0GuXjLPfAepKBrlE5zRqNQGCEWeNl3XodyJkWLZpJBxlT1wClAHM1ijtW8DvnSPLEMdfyGTneCznNJjB5u6OKWNxwSszK4bkTADXVHN13yuWnad5U2aeQqB6Vd45lp+7DOUb/Vh6gJHqIm9UPUXAUBlI7+ZAW2XP/ZLlxZq8m9tgwagJFY+1Dd05+CRC28BztB2jlfzPFE9COHXZjppPVk0qZUtuuplCv9J4kjNIhbmsGgi37IS0neJWyHiwvbslcG2FVh7pXhWAfZ2UYf4o+1I89a/OKmFxKRBNm0wN23Wc++53W2NJOVJq8SALpup0MrGB6Csg+oHPsSBi4DB8Qz+Bvz9OggShCFPAxjLlDA226KINDZsRKqHPquuIAOFHaBCWEDy8ExLr0wwQJxN4XGAdkoJcmhBRcF++D9NVyDgpl2Xz88/LaZjC/qi+PjfbkCX5lt7bGxkxrYv2/hKCVXVMSIL1Qkoiqyu6wUmt5Tzt6WrRDNhP89wscdUPbrVboDzftFGexGpUC/XPiNHgfRcDWWiD771DAf0Uo2nsqJqQ0O0kReSCWR5sIAa7iFq1fuVnu0fLGxiZgScwtGdhFPZKwaQX6ug+HluFPCw9qeC2KPHBXRzSnGjcZQZ4yNK7cbPBk/LGYhrj0Ulih0nJvwPB6ZsO96lgmy4RtCNtRzEnaKVFzaPCpL+FU2n0BrnatwMTGamxXiB8gs6HiDOKFoxkE0hPUlIv8PU1ioWKb7waC/JTEQoghr9rR8y6bThzcpR/MaMO4Pb/CUBDuLhMntbax+iNT2m8Dckztx3Bu8SfXOuivOLWT8hu13txRffI9y7trAm/RALyDd0t6ERxp4OijJsSm7izFSeVQsPi3WAN5owtFXLcnT1Bz+wh4tI38K6eR7X1eH/lDIHGP9q3X8GyOG360NcpWHQTmpDjyTJkj+iUebjorxsn1+GAN7yAaTWpm2BqDNSai7ouHpqnaBFSwcJDWBrmoO25XrYztypsnf+B0yNkwWRazMMS/Quc0z+pzbi1c9fdtX0Wxrd7Cs7o2yTZ5Vu1NvvBt6UTPk4qh1hIWBT9HvsY5pl6x7rlrqO7VwFVHSusJehY0V2H5WnmDVeuWX8FM8UKEMvLwO5lk4",
  "PA9hcG5oRpk87jROs+ZVrgYrj+rYeJEvcrWEG9OXTjxD+oXY+Y38rGhhIExA4WidksmBJwz9LCeLxbCnv3PXYGtNhK0VWtKwaGhba1LjaP1GaMxKmVke9NPh9Et0ZxkjSnjffRdNkfwT1L0N1N+uqfax4704OvJRxs2yPEwC5+3771nHwxCjOCQwfgLhKiAhRLuUFAP27ZsiJjtCCs3wRzyXRuw4L2OExLhmomJxDwH91fIZoEIhWKzVHeFkHM9Vuayu0VG8phl1oyxTx/mZOxdRxCWTrZ/zIhz+jqozj4OC1H1KEemloRJzM/uOQYBnzYqzlRHzZkjDpCRdlWV8gI3RcayByJFX2v47Didmt+iKHzgUj0xABLy5nWo5ZizM91nYGxzSw/PzTXS2loif83O6OPwjRL/agtMcN6Bs0ELA9bQiK3Y6DgsLYtvdVVdi+ukbth+bUKqFb+/TcBMP5tfwdDdjNg1byydQZFMy/Ow+I/d7vWNTPrjl4V7ruTyvdugxQcSr2hNW+07wGJjgHo1mFQbtq03YRMHSdG0vHbuW+WLkyvEA/mw0Rf7nYgFomyMBATO1VXYR5dTaei/bwgTSjE8fYMftBxQMTPYl1s3R5vCw89tvfNl/P8+mcR515lGeJZeRd0O3u+UbS79rmHh4D7EpSVkhfPyhBPAV4yhFAX9TJtRLyKiWa9dPs1AHGRQrs7wa6YkFpsMGWwX30aRoLWwb72IFy1GJr3LuPcK2ck7q+6nTR/7BkByRKBPEneEcNjZUAckDqSyeffSH9EtN97ETJM2eNkRTQMBRavSd9BxdVEM+sHGTtpAP9KuVkI9hW8hHhiEfQ7LmKTbEG7QIdLMO/pF4CRKacIv+yj3RyuCu/JL7SvmBB+qn+oKlAH4hjk7MO4IOWlmH2lq1MHQaXfes+36QmftXZe2a9azb6lAXquj5dosHlz1j2LOuQMdrdDza3HUz/2BhJt+bBer6Z0jl9bB32UfayO6szygzuJAUfagBq51QOP4hrbA4kUX1Da1p7mkPKaFZObqLEtrvLrgPbJ+/jY3Y8CM075elMF0EjcDkWc/AdLmnCXdhgbpoW+AqVBf85GCmrBBYWvh1kS3Sodu/9tjco/b+FcQOXAGqW3tUXigcbriAFaA01aFZrmYFoFVC7IzIizLi4Fg0brAVXHmnuyoUumuVNCEzj4tB1K5pCdIflvboa7RvkmdgqA3XVZZA06hdqLVMHirdPife4dJ+ryBvOgih2Oc/nt/99k7y72Fz/NDfiAEAQ4AIyEO5B4tR/3t8Gvwj9uBbcq+4NIYQBwIs9ZvkQInRH/j+dv19M1Lk8rLivU6BCnW0G+2uXPTiqjsyRV41+r+mJeA9vaRclnPr/oPyQdKr0jHjnlx5p70NofVAN0HdydRWRsyrrFioDbfhwXylvyG+Xe5djZIv0RWODzQNOHK5JajjppaNr6vjOFWbFdAaootcRu3kzHcpJ034HJfZxYWdYtMhHRomVqZp6I+XWWon+KKeWiVsptF14R6ANus5vl42Ob5eln5e68HXoMlPOfWVFjNqsU5pQmG4Ah20ZpzhIZRNmI8HGTom/t1w8Vrtnap8zdIqemATqnTdR7BaUhu15gtlWcjX8b8rXQGq2rUqZL4C4lCYpi8tJ5vLZiebmDE4b0hQdI3JFvB6ad8CadolZJ3IED4WsfQlng9GKzilKU/BzSZ9sMInjfLmpjUjrbjxme8wYDw8OfVdmKe+rnnqW3YOrH59OkJrONjtuHx4OzPxSRoX/zUPbxfLGkibXgLtqq2Jzla2Mx+nrmrpzIigwtchjWBo9RWdpa6fRIrNMjRPVmEpM8JozoVEiKi7/IMH0e2tPrZFbiCpLeUJqmWdXc44k8VhG25svFNKuVVOYiQqHQ0Fbk4FI/nIH3GHK0KFrg2Ji1RfGJxMjRRPBJYpikldtJ0Zp9fVOq8mUdJp9Y3v3BpkzJgil0SryFH/QEXCwGCzNIkOnpB2",
  "RrvSJThNIglRPFijkRr9NZIZDId2R2927N7ZRoq+dIj4Qaj4OLPFIIkn7CkWNq297C60daerz1sKCamiKj+8+cnb0UKw1JWYsA4LjEoSAgC0OvL95ytRWsNm1sLoHn4nvM1M0p4zf7w6k/8WFkFnmE0oMD0kl1CQeWHi/CNbfFwMIkI+OhfeN8UAXdJGv3zx3YsfnF9evfzw+uMr593PL969ePviO+fo9U9Hb18xgfTHzDnOrFMCv+uUOjkFW6MLoTrSPp7DrCFPUzSw2gYpZ4SQfHFHhS4LGLsdGMSIouSV3cyDcqkpULDhqi1gARbnndkYnuemS+Pf42GUqfapvH2Jz/Il/sRg7jRKXg/pPJ1VTm5affyMLWt5Swq8ciEMCZXEFRx8S3BGs1NIMrtodwdvP515Yw2CBl5g80jmuqgYTZXj3nW2KOB79AfY+u+pEC4MJCATEuJjt9fH0jA/H4lx1UZK0S254iwNvVDosJl6QHyzpiD4FkmnzAB1LRhZqlofisUwzhTaJLunGOCT+EXlGfz/EzmW3G2I/iOItRswPWHbPFlNzotdel9jVRsoiYFXW2KTFCWWGEg/DsdOWJa1WCCko7sqvc51oXlvhfjWEIX1/fq6EB0HTUUSW2ihjKU5LvFaUD/u/eLl663rjUvWeZhMw9kdaxZBoTXClaK4X7HKpLTKSB6m7SivIwbkAhmQ1yEDUrO+jypLgNobfachZZtBZ5GNJBrQwfh4kSw4rkUDGGR1e7CKGit3Ulsy83CiqYgyzdgA2xdUuQRaoMm4LHtSBzffpNtnTc4Yw47EvvCmXgYzbOs9wpbwJTSzwV3jrIIv9ye7tLbUCj6NirqIS8e7SQVCdworTTra5D8d5YhHp5fZeTbBTiq3p7AchDmJBY7FVIkdOBybgXJvsiADXQGLfFFZ+5oXhvPphXvYihmOzH556XoR3GCMszsxI5gp+NkMaobeX0wXUzfAOPSuYAQ+2Vm6y1OFlLDC/wt7NqMQdgnnyyqIWLaLDwZocpDbw5sEFok8vIyGJ3TvFNELIUO5Mrx0Ht48sN/c2DDf7D+qLyzDuNYhsjtfK2juTy8JswjjG9oWhDatT015PX7NBbGPQD9FTJ7HNnSKYPNsodI34heiFmHhMWgZzWjakBPKg5Te76spCks2fa8/xK248gSLf49Th47cCcVHu6zS8T6TidNQ5mXvvImTHnK9ydqWvWHvZnkA7eSJOd7JLpx3nkgUN8jU4ufP9NHI8ISh70976lhAH920HfIYS+ii7rldCu/mlRNGX3coO/330tdltxS1vf8qW/SSSrCjQT5y/yatLoRGFNMEAa7+nnslnBU6wgeJX5mnowXoVJs5iBZbYKQMcmtGbgwUMXlzSE/SBHQbRD1xwK+vwCtCgtOltbiyUctLggwSCr3s8U6QIEl8crJzWucWOAti04sbtncnkUTe7TwHuf9tjH7OTHNycuIe4ZnRZowKGh0fbYK64wbuMVFhW96TH0IMfR0cduXFmI5WQOuJBV90jm4pKWy9y5RoswNayNaUHEA82NUTYsEEB04S+h3xtBJddBgT2brMzvevjwJyaZGncMsQyR1if8L92kVMOFUcwbWzv4Tiv57AIEiyFLQh4qCYEJ09mmzQmzBF51EmDBfPj6CsUxFPgxLRi7Cy8AyIOODRrUQ+hkrITUyFAIE/wRMT9ovPBamYxxSA6ijyWkJ0IK5PcWQ1QL8m6E1Kb+cRyI3CABTu8qKYE0vOVonkSmmQGMeFEq9BdjnkK4RVWyCO6djBcDxylMddKBfL5OQmuJh0Qd3OFaNNrrQ9bohtAm/9CIWrchYqKdV/VEu80SBGeCaMzAmKkY16l76BPaScr6mmItXgBesfRl8ahaPOf4pc5sbnWErx4oXSDLISF40dfbBgkOepf3rgxSrukDFV0EBcdGaLfOxZs4ednrAiVslpKkmzOQM8JSQ6otUNWnkfn9IAGyEBowE8p1qQ1o5ZxLNj",
  "cw8bHUmR6XNuOktJg/y1fYQbvczaerFSrBaIfZj3d4ERUxksKG4GFSwb4ieCntsQaGUzY+mgKm461ZkT65T5bWjsP4GuDpqQrQ2AbTWwsiQ0gk9UqZpQWlY1iYYsgdE10eOzfF3C1Q5Ba4Qr+1jrkAYcmUNtK2TjHi68QFuKYLiV3icCEHWRwIYovxw5V/GwGPfc3W3XGUfxaFzw78s4unqZfe652862s/8M/nMdkNThJsee91yoN0boQp+QeEh67pfffnu0s/21CwqG+25/r/PU2d3uPPluf/fvu9vf7e5fPhvv7HT2jvb2Ol87e7vwz+7zzq6zB6/tw7/nm0/hi+3Nnd3NJ519/LOzm/Mvhy7O9zo7UJYnnWfODnz3dee5A3eSJ52v4YOvj/b2nafwAqS55+xjkvvwGbxj/Njdz5/Bj91t/d8mX2/ubp9Dzp29zc7O5i7kCf/tdZ78jjYVu4J7x9vbVMHpU8hnZx9qgcXe7zw7ooudJ1CGneeQIxbhDxX6Kf1+Dok9g18qm1pZ9o9efPuEy/IOP9w/fwIZbMOHzzehxfagCnAjgVbFBt094sbG4u0+xQ7QzU6fbT7vPIUq721iF20+w8+eOE+OnsO/e/AIS7ULeVAR92tl2Xn+9dPj3Ts6/nwTGmEXSrOLScHffSjLk87TBJPGEu59jXlRNnv7nFlrr2zB0D18FHyMejfhAJSFrvshAnV5bKjisDkKPyES+eKRUJpKyAfIzXP8pY2oICNiZ76YUkD/KGa/1Bl/Dgv9HKdgHit32wSWB2eRg0rOCcYodDkZEKboCAJTZIHKaQSaRDaNlYdggRni+vM6B9HacQM+DXwnBXg1yXLEvJziL/qO3oP1G9oJnh9DvUDyTPGjk9NgxkhtOf0mayz+Yksr/lJmUfyNq37evVkG6KOOcAPwU9mmbpbL4PuQDlCuYMOSIe06aMlkkt7YKH97rgf7iQvQvDG2enEeDTenolnwtU++Q/B6lB9oZfohKtPnSRTOX6cgjmDv4D3sJLOPMRJRawU7ja6cn396+4FgmN6HWC1Pn+YwOJMP+nDIoAXEN0OAcjcguecg4RCgPRp2z9iXR/wj1NvkT+crT1SQrNrQzEEOHaeRNUeb4pXuMG2V+Ep8t4r6zhl1QYSjNI/1mTqosYsr2AOFoMqC9oqZnWeDkCJmYXicoy920nXf0uvlggWPFuklaFQXMVTatSLfqLC6gvwSarjwDez4BiS7u7DO4lGtWWEayYJ0gQMcywKK6ZAKhdst9G7tuMsDjdaL+7QOWdA7GeRzkWRXPdcNfg5roGeWl8usxPlH5DPYzOknm2l4qazz+NPmsJ0J/EO5tw+NZwOY1EPNJ1hkM/HrgEejDFG/cJMWT0cOoaRuQQ/A9jgdwZqWwIIHLZwZzMfxHEasq/z2K/e1z4PhzPwNFNcoDB7e5KomfFFG73+pgNvsEpZ3rfbYJGvLTwvsnvfyCp1u6eQKZl+o1FduHn7kH/YnIjoqBZCbhwIBaX8i9GnWF3LvkE+dqu8Tsa/9Ot3S/SvX2qxEkDaHb/CunZZxCmWnaD44PDbPqszPSSTaH/ItPrLis0IoT8vIOscDbEmKlFg7Kb51+I7UW7OHytRsixYO1sWcfJm4KdQVaVdk0+uRdklm5Kd729rEZfuHb/H0OfziC80pzCK3zGcczTPOhcZ/WSKQLJcgtjj/82bFbotfarbZqdmojtBIiezubG//l9vm4i/lqQYYq9fsO44d/gTfRtfRgByruNDqUrn8v2lf9mXCVtNHKEXKgxMUN6HvcOlG0/LKtTuQNGulnGeFKiH+PFSFQS9CwncW2QGZV8ujLZUJAkJKIqTbsAPfx6hDV/7SMmM3NnQD3ao9krfCRTHeYv9Oga/Bk3kexcfa06siccqkRmOk6F1Toim8teOl0yjIasly3XHH4hqQJ92trUFcdJLrrVGIJzbq4PScxfVd/gFciB0oxN/oc3PDFtbR7dQ8+2JFM8Oa",
  "Poq0Bwdd2NFoeAzXEAeC9535btOjUUIenny/db2qBxQ2FLde2CI3CltQWNyJS2DrdMglxOgaBBhHLem0BMsqaKMbVa88xHOgw2XldaAPkt3TkgukXhY09UukSrZAHPZt93DbjIzLbbjbVacJlUtzSDFDprvWammJ4L8tkhhhQktRjuclNLFA5rYLXbjjwB9ct6mxy2lwhzpTlZXh0EH7fag8MiovTOLzCY7r6pRieKndwxd5jhYckIJJGMPSGJSIsWYf8nHU/ks0G+8aR3dYk8VAYcnPIoq+Js5tSxtSvgN5WCxKF1EVI2/sj4YxpUD2FrYFyWmHeY6C2qs4zRsswLAfGItZF3VwUF07JcLsn5NwTY5CdjPDDiNyeGlU3aFUGHji3vE1jAJa8HRPwow7cb/corbok904Tns7MIfIJfoJ/NBGdTSM09z7iW3jbC73pjBNO8728872tm8a3h0xk/Pz3R18TqYryY3yQBH47Su0cr81g+o3tHX5YxM2wiTSmyCO2BcjIaeu7HT6eBiLLLY6xeKieOaUSVxRcGwhW4ZhgJMktW1dJ3u8sxQppO6/16GwGHJKAbGQoREhKmmJpb1M6Ziqr+8qSyo3N5vwB4a5OtA2WSkbbDSskj2jkum7R2g8mMKuEyFeFFALjuYJYrxE01hduKcsH72TPEiCLBie0llPWBk+BSLhNQxqwaKLPhOrZL6sgLrF5+pkiWVoGYKcWfHHw2oYrRVvkJGCBXtbY9ez5rGuFP8iy4pSjlEiPBufPFs6eqzzoIXi0bhmCyp6hh0Zo1veoJFNb/zy+qVVO7G0Q7rsQl5i5vSbt/i8/59UwDf0WG+17nastmJpAOlfhe5ho0e8KOzl6rFy8YAVXpR2tYn79ywcsjWEdXsal8vGT2wGE701Mi1RzSuEqanuNqmqd/qEQUKX01otCQOZkGys2tQrovYg51mSzbtfXjyN9sI93Nxpp8USbPEigyGZx79H3d2ns88Hgr2IXn/OtrOt6kLCTdVEYRnqQ9V2FYuKvLqwh+/KYmWJ8XxKWCKcP/2G3LJkRXzwmsNJlBC1uf/3DCVtMlCj6KVtPJ2w7RTEarGYDhZjHklrjAsst2oV+v3XzCxlufj3tIayh2hNTNNziftqo6LFTq6B8wEGZWGoWfhW4Lw7cj6GySTnhlRHpTVtLGGUae0JbLgUlkeCeOAOy5wjvdZZd5LiWlPVgeBWfeaiPn/P2foO9YpCTuvY3dXyiaikhf417p+fHKLYqUFR4wX468aEmLXUkKBLUldAJZ8upmxkxY5ae2qk0VVedsNV7v55KWHZ0/497XBc8yiH6n4fwcagHNS8IDVOkncZfCw7zQC+gKdqRoiJRXBiaJ/DlMyKmrkyV4Qbg3zstQsFzhZkta3NidV9AVP2X4soqkyOUcMyUMzD84l6odhxm8c3veVonA94c7dltN9X8onl89/TubbzPw1zMglsiPs54TbhSXZj3x4tZol430n4QurkMQFx2EQjdiRGrVs/RIJKyIzZ6sXGPSPBZXATXxduFV/36qpzl6v+Gman3ScvnzpvFuknqECl8HdvP7nh7HHV3IezJLyO5o23S8Uby1IhEWroz8u/SLwKBhNbyBuGHNpJZIfeVn/cadxP/3sS7l1sb2MY6ZzthHo4VhC3n5HSR3DY75jOWhmOZUBpoy0PV/315002d+/vgt54AJvQmI5BoeNDDG07+B12NMPocxdm92vC/2mQV8M4nywoOCNPYU3Or3H3qbMsT7E7FWOvNXQ3YTpMTHPp7n/KXmr1DPaorQtXVWZpSmgEHJ7diyT6fDAKZxQffRAm8SjdRAiGvIveLNH8oJFgsd06qnxa0GdF+bTA7y2Fvb5bx16vnt9gl7dGUyu39HevPzhtp4MNi4Zp5JeU3rVZwq7Za12OqDE8LRyFcbm0kWOazbVhcahEdjA0xocVeFvgL8pDc7fPDzevwjlC/fAF+s2SD3l8QtQyH9FMhP5zERoV",
  "0RmZyEs5Ws5tpCmpjtURVazRktEOtn6RKJOdtBE3j3W+1jT62DYnZr/dpeD6lohcgoXQNS0CATuNklNpUAa583wVlDI7QEGzaQkoIhnT2DzZ2vHmQGqqOCEE6MPLrdk8viR17E00iMl8Cmo73cI2YCNJ+fYkQpsB2qEOP4BEgZLhiB4tUvKUx1k7a7Gatwp2tN9Yh/R4Yx0FovqKnNBX1P+LC/eOc46VZ/ASbtLcjgelqN57hjJDRf5BDeyDNbXHn606P8nO43INlqt27RDEzD4otrikjFGb3T9sknxoGybJ99Tq9v9nDvVl6foDB+qrmoUjrmKl6K/RNOqomt2X1oRN0+Oytj+dXeuBiNnAnWQxTbs7W5uwZv/6+cVzEJXok3QcFkijA8vkt4sk+UcUzj1/Wdt0D66dox9/ipzXH14dVWeknr/rzdo36me1ETGwBSeiSRd/hs42sO+YX3+g0I1s/iJJVKQ8dYzJxpP3DnMdLt8cFilhlOyx4jfAAaBu4JbRk9oXCBpIuLdfXr8eerlGOEhmf8sIYk1cy/g07mPm3eAkzfDDl4jEBML0KInh+5+gHoSgNXvM7/5j8+l+MIjG4WUMAuP70PNhwVoUGSxV+RSaZOwuFQWOdqWwYQHaKqXIlLhSq9oSrRytTUmcRhjbgg5ryQf4MhxFHaj8a9BgPHd6/hsZSYKyUfBaAlZuEJtK4edzQdHzCQGFiCobHcnrJeaWQUp4aaPDvW3/QJq4zp8tR6BBGtzM8ETnkjmSgpSZ4KFI6I4H8pDw9No6VfR4jGGi9F6nRfb3OLrybgZQ80nXZV0NuiPY3d72g+sEyeHxn0/4z0f85yLC+BtY/GfxFgX+n1ejValpP+VZ6iksv/+NTbS//429m6WJl3FNDobiR/jOczuic0J/clio55LnoSxsPw5ycotzYVvBDebf3uKoUiGjYRskBrQrNOU4u0pLCL+IPBeb0uevVVIFsp7HefliOtrY8AoVFdycSRB1FmnG6el3kW7rpgDBkWNQebcDyo1/YJU56qhvYngXnS1f/9iLyga7MhsMH/8CGlCO5NXyU6Hp6BvdE7fix+IGLqKXl3uXRzHfYvMuvoYHXHRrGE4oaEKEpntKbOJRb7sCKIH+Mv7Bg5i74/bWq3uN/pQVXCP40cMZph56CrDG9k6k5SJOc2wJ6d7mRA+asE8I+qw2AlBt8IPKnAG92ose7/j/FUrjwXcmx3wIWnTQlAenVssEs14Ge/vb8O/uM5hNJvWG2X+CxUGuJ+ghi5EByvELGjPUjRk1yIVptsipHG4Qa142ZGFukcoolLCoeOd/N5F076Lwt4oOqVibnSdBXj7/xyaKqxk+5h0YPIdxyv6iBaiCOQZq9s7wvHYWESSM93wblDTfgYEAy+4/PFiCv9p5uhxGI3Xvf+HeZq5uniFuZVu1oJuxXtg59VwpDEI36Md6g55LSDm03wNyI6aOBKktOC+a5dp45rm7Q3JKfhcW4840Tr3dQETyMLqMz6P38eco+Ql9mm9vd3yaBQXI5FyHkt987m4+f/48uKY/yyCTtQWy4Ub9BRsaekFdf0ctG4TcA73iqxh+y4Y3hQtahj6qantxsA3/o3/L8E0q7Rx729MFf74dFF+lWztPoz0QdXnvxXweXhPrtnfD47u7WAYMvvq5yymAGIfH/lcFFN++kwaXn7uedQ8Gg/9VZ+9JcHnd9mReSWX3cedZMLJvfgMv4mJwkOFS07b8gayMf0dCdR9aZxYioY2sa6vnxELPiRl3dNOcOEg6n3sLPSlmNCmCpHOtb/4DbsJMWK6duzF0MXFMC8dDGb2rpF2LsAt9JLEnQUdlxE6HgeYbIb8LDPnNCYXxAS1+uqKQ4+ai8zm4xHzh13Uw5SEyvp5lhTcLLv2D6Tc7T7cJ5/Py8+PebGv6VWd7N4Cr68e9S77y8fLzV70ODGd8oH7B+/RVU6dvP4EXrumF67YXIM/P32zf3sKfw8KXMnzV29zx",
  "8dE1P7o+TOXRNT1aRh0Kg3oPSXokM+bnmBBmB/+fQ/tQbu9ff7WLjzGo5QPtDhadUd+djwaht7u/F+zubAc7218HneeIpUC3d57vBLt7u/BoP+g8eeK78jlsE7C1cY4vYKVbfKNW1YPF48e+ejTrLR7vHMzKhzN4KF1x2ctPFqfQ+vnJ7DQYmJ1wCX00xT6CHpp2rv2DwTc7u9ghMN+LeTaJuPBntYI/vPF2Ngdb8DK05s6zpY/cYxgGSoKltxNUGwonAijrl5yZL2/DHcx+ync4SxhDS15qkHMgyosXaTyl+I1vYdsZeUN/uTwYeobY/ZDYZJGk2m93d/a3Ybj2YF1AmUVo9Gl2RYtPridk0ov7WlrtBF6+CQtR7Hd3YIkx111DuEVfQd3pegbJ7WwmwR7BRWdvUW2PhEHPhc3g62MQ48k3OxsbzVVJQeC0PtHV+99YwZz2bjqdzscogH9hPcFwmwd62S5gS6IWFRTd80ywBUsPZ9+qkSv+zu5jj9/vyHsU3yLbIPZltj+Ut+kRvhuo769QxWNYYkXM62nVr2e+FBiKWlPa9NLJtkQofqm8l5veRZqZcIiUIPSO+f5u7QPzFXLNqL6ANxUEkLbtVNoN3UG60GzW21NOrQxYgUaZEleJ4qgkcI4kZhgOAt2ITQcorQnAhyogiz/OYXODtoM8m4OOmAVDXC2zDsdfoxU2j2CrGrr+JgK31O76B1xCcnowS8hk25LgWZMDCh760A/EAqml3HfzLEsJC0bM8w7vN5RBhNQkOtHYHEZoiHl4M/zq2fZymjP9ez3FRzUv+HgwyNAGSS8443AYzzWbVMvbTpbyYdnRt86HiACWlftxyd5p1Jb920pslJqrj7LtqzMefpnGv3LnqVjjmxlZMxpHbB3E+qMhYWNDtcMDox1s3z2yOChzN6L4/NPjj9ch37TOMJUHXtjCSF6iGHfQEQDH30GsJzOov7w1zfsdcnGAIj/YETHDPg9Nph7xjFBTWcfrrPMueiOYYzaW2bAdPPUbIW+MoYsf1zEuKmC2GdpSov5Lj3/4BrtubQDsl8d89x8CB1fjuIg2CdS7O5tHGNoVtY+Lv3IIvER8wfw+48DQ8E7QnTS7ODlx2aMGtuJi2EUnVtPPI7Cu8CnbcgP5e3rqlyPIHE0n2WlPRlKbyWjo96s7W2OonCmrnHNimpLRJdU9PWv/FO0dWOWNjRMcbRQmEqhfu+6pNoZkaPvL/A61/z89/goWp7s/uykZGjLmYcCR7T5G+K3HLiMAD9uD7m081EaeDsLRxp8/IHEq27cZ3mupIKn56G/va8Gn2H+5dITGXAdjbDk/gYi+MlGqeRIaRbUMlS8Q6tSnvQhjm38LStY6Dbm6RabYInc3SLhG7af2fNn6lRCd8l+3hr9uef0H0a9b/snmr1enj3/dQvaVLZiFeeGZ1fH75pVBh0wfdL56uBW4WwhvQKBfftf6do2Jqd3IVXfw5+waTU1bClx1XtszZK4OCFk5Ox41zw798emjFTMkwCBcaPc0TH7IimhjQwQznor6WsPkyzXkOb9nhPVyE7zaZUQyOzN/eYb5y1FNv3OFhBzhbKYKwY7SZSnkup78i6Ol8xIpdZxBSGcifWcFBbbOUWe4Rleqg6hwCBsJ7kAouvj89DuLeaKLeY0apZYkyi0I3jBYk9lOEuf01wtJRchxOHL8PSzLhZ5TosG9K3cCDmo5rn8yPIVMG+9bGi2sJBioxOjT+t2Oiq7yqzllDQcJ0tHB8LBXaIVB/Trc9ks4xkKt25miRYFpvNqw3m+1jVMyFkJ2zTaelsVnPPKt//t1+PihTHfZrS18vw/bSLP+A2go2C//sMApiS9060+tZlygJuve3uJfxG3nX8yqQrTE28ibsfDx/CbOBWESdruQMr5+kPdzbXC3t3XddFVnDxp6tK8z9LVRUI9r3DrKpkAdg5qT5iTRA5+0kLZ5ktxnfpQTUdMSEoWdTuMtDkEFrcB6SZDgOlCE",
  "uBcySsLi3Hi2vqj99tkSxpF8JgXQyTSVwJ7CtUJUpu9yXR8+5XHIMk+lMQ7TYRLZJTjVOpmIUHEX+Hd3mBXAqBkhy278N/SRlaXuJaPr/l29YmWsIk61i2OtH77NENj9Heg/GjCaNurBW7zFACp84xhvMI4K3ijLjTPQsPC8SypI/V+KPzweAoQG+iNuUTY2tD8B31BCdme7zze6/Oex+3HneXdvu7u9/Xj7a/jX9Q/Vp/7tbYjgfUXP1MgqCePetDkDeYGGKmSzjXkY2Qi9jhODVoZ0DH2Ub93hMkh7cf/sL/Dxx3kTdz5FaQwN63l4RDYNK+SZblP4A5IPN97vuuxhjOc5FLQ3WRQpIg1W3a8IGhFztzZ/htdJBju8uLjudp49YYKWGZQNVqS4z2F+ey/2l0SNUz6BNhTGHNyN4TeyKeUfQVzpBh959BBOD9H5yDAyjNH3fwLlh8/hs2k2jExLnEnJw09lPG/h8qK3gO0+SwXC7GgfcrqgmO/vYO5QUOaUkcxigm1Eml/XxqTFiMFtKyo7uysqW/kCPvoLRoxtQJL9vYqnKfsb2pMZueI8DmeElcZ7+6bOZZfccj1B777RfDEzkKOIo4uhYZH7mPpMoPMF5Ba0n7PmmBRkmlXWjifa2qEna4HbJ55otQTQ5bXeQDiIhPNp2B9qgzXOeNtoHdwMw+uumy6QP/bcDbC//4msL+4LaJat78MJzKDQXfpdpWXYgaD9h8WJ6E3N2UTp5s8fEK8V1I/xOhn5mzunFoWU9tBSZpY4FQe9bU1rZRhoBqttQHqK4kdts3LuIWZzpudWQFdJhqBIeK2WCPkIcaJepxcZcbwu8kXSyCKLeLRN3pvitXqSsZTjvJSUO1VMYKjRBpegDy42Ni475Cv+4wXoqkT8pwfPnsE3aVpMB+FwFDmDTQqNFLZJXzVx23RU3NirGZhM7iUBYVRBaxXuJZsBK32cB3dgfCW9GHYWXkzn6khiWS5qN8qdjM41SzsDn2RMicmNfDvafTgkKz5u44Oh8LMnx3oXSZZBoyebOsetHTrYVmeeJ8Zri61nT/fRfcm89190b2vvae0B3tp6CncX//V0+xS5hAawmzL2XpfBFGp1aen5Mp9mJ1OQ9LNw+AEUncLbDdxtVx1m60pZbi5ZgAU3oIrfNqggxQ4pIHKxqzwZZEmBt+nBqKKNNg2GGgkKg4GF01lMaKh5nCq270eKm09thamVzqMYdSnOeWvXJ9cFNb4L3EKqy0IveeWdbqgPUfCgYk5kmgK4X4NUmo3FajYbs0KZoQZpqojvJbSLIr7E6TjJQjzQhxTC36/F59iIUGuNs3TFXXmKwHhbmOCWzpNKwQYtvoNYLco6Z00bFEwpyoj0tEo9FsSV90iW5PX33rHDz2zsQH3cwOhc3zTfZR2Qzwibp50HHmTaH/Fi4JsXPXcH4buxhmdqOzIk3F924adYqGIMK0WKtIFQ1Yc3iM8/jH7+6fVRNp1BVmnhlUkiecFG/nvvamd7exuaIMkjPc0z2yfiIFNGKD8Y1uxbPC79pfb35FGsDJzmOpuVvnVZjiYDceWcjU/RMWp4ezs0Ute+EyqL29v3eDwdaulcknbNxpQ7NTcauKGdzClJ34Hy52t/Km0dP59HIH2kpp4L8wapLUpDqGDHjcaFq+0uSMSKXL4bG3E/7p7ZIy48mZ0uzyAJcx7juK4OZByD9pT5bE+Oj7DBmTGY1s6TNkbG2aX90QfmTAIFjBkv9p63fZlWsnupVTf58kVJZHigiD5UIxc463HY5jQmUy/yD3JrPOd/erCig54apCDSz4LEIIkhR6fCGJiqQ/lOxYdnEl0P8Tw1WPjwKnYgewfOHmsZbLgJks0Jc1sGC+psZFxAk9Sr/DycRW4fVoOuvvkCqnz1E42Q/tDbqT55G13Qg80dMU4Vem5Q0rKh7vWK29tZ3fm0nAWfYcfFGa94CYaDL5mtfC/9TO9JmcrWq7s/GU0X2M5N4Qw2/cOj",
  "cZwMYWUoZ9txxYlEOQngyVV14WtlKZPTx9aQgANcvDcpLE0C0taKPvvaQFSG31u0d2mOA1WREPUDycOfQPua2kGxFEbIoJwgDBSseXtELO1bWmCS2PZCNhfQfO8V+XoPy9lLRKavxbyeVZUGpCnoueN/DTkgwUUPB1WkuHMNyuCIinMZbzXO4sRfbuEOtfNpNjoLUuUNK5GxIJPRQ5WpEG5k4bykTRc8su3RDVECaCYvmRthEiW4sPlB1rfJc+IL9AXisdHQnptpdp5lk5gbFk+Ohi2VoXWzj7EOWIHezga2LYwp2h5xzyVqr4RjjwBY1esHDiQ5v54VCNOLw+TAmcXn0NrRJuxV5OeBcwEzMj+nnQSnUN6ATuKqwF7eS8WHdhCeT0bkUPV6Go6i3hmMG+/hDZc2wNjYeZTr7oN12jFf8NHjLF0xDe8KVq68LZiNbBHWu0YOjUmtc88cuv0BulEfyJjgEGfs97I0IWtXjfoljxPhClaNz0zBTZok9b7RLuWQXlZD22Tbm1jb3hVEvklnAkoJk4NfwgLB9qkne/tL50MlWt7cBycdCrjIx9Gw/1IdoBg3y43nzrbfQPxsnDDXtM/6JErQd9XuANMiSiRWSTmbfOqcAF5C8yZStWgJ/8La4vwmfAqrT8Nr6nrgusENiGUOfKmwN7cRBA73vsb2/tlzkUUPy4rY4THBQ3UsKCnaF8FiFaefwgXG6PLRfagI4KdCJeoQJXAg8GmBikJ1NpxP2WAY5ZOOMOqNiYIeqXQCQXTWUFY2FbPCGauFDg9jDW7VgUH3RQvtUgWMtUZDRQJCc1Ed28HI1iidR/9yD7/Sg0W4qYz0Zp82ySiiUjPuQy0c+JPN0D7IDIrsNDGHSZW5Qm0V5poAcc797DL6HUjQci6Vw6N0jVgxn5BlCU+Xndk8u44mMIbEjQ/XV4rFq04DqdmfroM+ya8Wfg/P1ctI9FWl1xgHqAQIUcekDNNvLPidDI0W/dgPiEYgPkjrdLjJf4n/okbwr0U8j2CsximrYj13rw5g2l4EC9/cY6gWivL271sghoKXfpELXTyLqRNJOf57RBw8sEzfp7Q/ZFOQCPq49J4lvApV8UAMtBVu+5nwgTYxfjLJjGKkI+bawRwWp/MQBKim2LnnKOAuICGjSG7vORToq1drtz/j8Ykkm5GI00xGjdVmw+UMwUH7amGAacwUOA5n38kzBSPA6ZMkv2dTHGfoIJzEjdUcysMK7+sbpIy5xxh6h+uKms9bgi7QnCEDcTqozdCaFV/CqmXnTqg7DBgxoSMebD+kEohxyzQsP6OjIQkUp3OhYUxMN6C3xFO5eIGeMiUUCNz5Fgqbnkcwzl7K5sA5xmUum+H2DVmYjJc1qoKcM8VNhJcxKFUVQ7YU984mtNer9xq1dguRK2IkyGpuR41vu0Y32Xm8icJxYnYPbhbDeRRKyvkkRvhh2J3D97uVrnkX5x0YkjlslAMHvdMQVIJ2r4j4FhDcLdQbkWMWxCkmEx/KqLK5Z3HfwUzAOHQ8PVPwOM0Fn8qbqux7K3O1hBjDo+DmcED2s567uQNqL2xNQJjOElBxem52URIwawidcJDDACmiA4yioii457PPTfD0W3bU/xfrsko2+mISCBQjUaOx8PAljrY2U1aNkPIN82uVSt9qjmLUKmt0jTGRqLfQNRa9WMwrvKVtYlskmsWUaBaV+ezHwafovKCovVcpqPtR7uEBCHo5Iic4mtwjue+bDLuJMOw2xGpzDWuMjUxEkHdvXDnh2PwIzYxYMrMZfEYBMlsY0+0umd3x+w8//oBxQ4gMfXGN7IuwjZZsE4n+NmK+KeKbjDmwp5j4xRgGpIN1eYUWQC/rkCXw9tb9W4iH64TyUukT11b6H5mHkDXrzsEsHOJmrru7r9nAa/ih+8/wGStsz56X3ucgdHSuxFSHRWk27Xwf/g5L6hSmJ/IWjcOYWALX2lgIRi0/HY3FjTGJrmDdULrHFnMIkvVn9Rg2",
  "Bz9ZgitD+JEQZyb+DY2yHaTlTKosm8vlQxzCF3lP/t7e3szilMiIzjOo5CyPhkg3JEP0ZUE7w4+eS283E4FKUktzPMBwCD7D1IGRIY87mI/E3WTTyIswDJ4MXL1e6JdsRK8KczNZ/TiIexFtUl+j0OKgfZUI/ShdZA572/2ok89oyxwHO343YsK/EM/uymR7UfASI6f/iXbja4++c4/jJJqFAsSJIt5VrMBHR7CrjXM8yjYAz50cj9wQIyGIv9kut8b/E9vGT01T6t1gabtnX26xfoBHBcs+SOMe8oOeIRFxNw+KbgINWfROWt9OCCOc3xczw9GusOuBzOmGaIVgzaBfBRTXXK0TkglQResFUVyWp6pJKa0L1iVczZ/IRSMIc14AXaMw+y+3l1gM9416iPXhD2PPLUHFNVT3LkJ1/6DvQ3t6roYoN/HL39gEwPwmkmDm5YuESC7bEuLFRMfrSBcdPhB890Z0d1Cp8P2i7M6j5I7BqW7pyYQOadCBmilrHOZjEINfbrmwUpycGgG/Qwz4hdT5hDxlUwydCYyg3YedkX+wuL1NueSL3s2oC/cCxmA7OYVmRXLxAfr4y4TALmHXK4oJwUlHyZWPZTApBCIfI3MpQc5kqIgI8543DBYYk8/o58ouzVmpA9U0vLRu6kCCRR34PENNdohxYcsmUPNUcJ+GnUL7TVBAAjoo9W1nC3Fa0o+1nwUbyMLDM3I6SKD4+rgoUn4ew97hgyGShfsHWRlbmTy2zZ5I8oRYibUzM7iPplbFZDXqlULCQlKvSA1V5ZjQ24xvTsm7+MnLZyRu4McrrEJcWvaqpaLecuqp0ELBxPPsiKOp6ysJzGJyUMmxsyu1W6QzjWFPvxXTPcnZpbZyv0VJWT+YXO175ldHfqrm1aL34EF8AmP79OBP9AOXdOTrfuDhNNLDiRp/8Ufbe1Fp4rMqWfeQJ1IZKs7zjtn3vK3/+/JXmX2/bnkn/9c/few/3GIF6hJEwONe7s2CGU7ovovIq12JIYTdxyKSWTntXZ7sYNw50UFrwnsWHKPe4UgOHqd+MO4VGOAwL/Jf4gI0Rj313cdTmPVTFAdKCqB0tN8VKeIHFz0YZ/BlFz47LV3wx90Hxv3girwhYOWbBoM+VDgF8e2jb4SedVQ4eB8Lt7HxYAsXsiIbZhI6MOIRBk8qibAQe9s7fKuEmLzKflgjXFYhn1EwQz1ySJZkv3kY4eXDm4s+Q0txJ1bfIfIqnBuz2tzAx0WmwN/gF464acWd5SO54aCWgDsJogujLGWkddXYW1YmTYuzKI3+xYBifK9UhUcdrmu/fWaPAhpC687v0b3md7dMv22qL6H9XfOOuxSFIilXVtS+TISXDmFsETzOAxzft7eeyVoIC/ExhngEH2LQ2v6F+BhlWm+S1rRCfaBxhRYtStW6Q541YcPBN52TuEGkHVhQE212YBmduqi0tT2G0XJK8GFtL1BnnPLheOxHdQy4mpZB+AXNusdJrCs4Ou0+qL3U71hvLEtlmLyAHChDgWAltUIgrEQ2Q4oX2NJhu3vlxlaEQaEThjoHSc+oaUcmoRXcVjokCIrdvSqan4K2XBZ/qYqf3rv4DXsWEqp0ZCaSJ9V1o+7yD/KNDdi75Oj65C/ZZqBHJA5QPSI9dD0ywJzOvTNsDQkiFC0qogDbg4KD21izQRtCv/RxQW/NxnjOQQSLUSQBnY2qUlw6o/pLaGV9WgWaomeT+xgPO7j7h01OXzSl29ttjNR9g9w67mkZIIDzFd8pQNZjECE2Z8SwPK/1qnF7i36eDByyWb7xosBUD59G+z6BXOjbvfL1wEzPY5vER63Kb8kz17ZPUN27uCD43Jp+QFXV3ENGovUO/K4qUggqVcL+DkIoqo1q4h5lUzKpXpdEVjDnUTKRHUdtw3XheX+tIQdpAOvcX1ZzhzEbEeY7c4srICx6hCDMBdQn9KtQWA2bEPwy4s2Ae3vLv1z1HarNGCZjYS56bjc/h+npHDpk",
  "3yL8k4MYJGm82o1OQaixG536FGWt4TgUG6GaOPDHKI1h0BttCwUX3nvXLyOH/+/X2c2rzwXuCIe/vY+hpP8fe++63raRrAv/z1VAGG+ZiCHqYFtOKFPcOtiJYzvRRM5kraXRikARFGGRBIcAJHsk3vtXpz7hQMpO1t77xzfzPLEINBqNPlRXVVe9Lygzs1FyuWj1Onhvkn5M/nifDpCRd764Zwv5Hp21W4PGZ4Nv/5l9u1mEPkKVzJNJyxzBP9sisLXmRiqq5f+5tm0WoLs5in+AZ/NZl3GpzG75KW/FAekdu1vPLTuEVZDdrV3vVF0BKd00iuKSRTwtdyA9PefGbcd7G0rEBMYhir9kxEPnJcTC7fpOQvKv4mRojTHSIAjdAIU7Y741q9GgRYMYZqdEHObki5iGuB+lvRT0ZYpwW1D1VkhoNOWQUJCwd1H3AH8lJrNW4iII+JLtY1JEcTuADsfYz0DyvuryRq4qRMlX2mDJOBtFczC6GtrV5SjBdE7MTZ/2/Igw+FhZFUNHLB1pFjQAsX3I5Mu46xeaqlFazqJ7sSRkZNHosKd2g7KeecNogFFK+KKpVKx50s7toUpgR9Sd4vCWQT3yabH7adq640/M5RP5s+YYQaZb/eguX1MbigC+WHaLH/QqPQoTDd76CXN8er6A7KjO1CpwZmm/p02evn1dDa8rvZgsff7CCtKxMztKCrKehrE1DWOchqgqYAiPKJagOIKk0SE80+6+G0PlSHjoe6OkXF0FdkX511eUOxWRprq0qjulVVl1wFMgaMAeHEf5e5g35Jdig9n4vXhpZXjuMIaFa8v60yf/zDZRKocDvoduXhBRnk8SsOhqEYDzL8w7KcmBAckBEM4sA/amDUGEBYh2NwO9ZpArOkI+dX29em/XpjmY2xFaBmSwJ4MM0zbBBrjKSIHN4AcbugT/sxd3MQ+UHby+ztE5u6OJKf7V3Vdb4uz13jKDpDgEz9SDYdkr7NlOXp+SrTBtw8rv5DgbWD1n51iR/LScqkhLhZfOEYtmjLR92udKbBTMUMk3DBElgqtZ3mioWfzOqubXUPMpZWF7dLDtSffDezqcFUYdh/Mg+TcioqgTb8KG2NBRNbYuCvsyvIgf0S969RRDj/ASx9/x207TDBPA9cvALOqLWGN8gzN/0PefzBDGkIUDfMxPHBWmYvy+f/X9wvM7VgF4TzrP1f1nR9/hfTUmT9WY+METeeacXCUZtrrsm/YczzS1E+w13a0mBqDnTpKn3x+q93D4oZ4l6k0K4Vk66CnSsL6Nx+k48t7xLe8E8Wt132COLVzIDAqb7qPZFfZRQZhfT2BFmg87X6jHnZOEUmvxyMB7a84S1Hw2xwuqKw8WHLWsC5/LG9z6EAZGkZ1qTlFdbe0RhPezw3Z6G8fX4896KR3rYVPEpO8xAZX5TFWXKkZSu7Wq+KFiK6XWInQzcpna9KfeIdObHiC9KX5X6ZuOni88ybFd914j/aj5ouppiVc+K8GXVo5KPOegpPrOYxgXzaGq35alM9NwKHH6y4kvYkHLjOfbL+DjkVD2JEYX5hWVwAlk3v9s4Ylar2KIqJFxPMCAZl0OgS5ey0VF3SqyZa20CL5qjtKaOoctp+juF+IWRVHXQ6uY/+zQ9WxyaV3cxJ98Q2QN3pM/1XUOiDQP9YZddZGL6Cnes4/T+J7uCbynf/A9tXx7ZM/S3xskE/36A8ZicbH3qeXg+dRoe5fzYtLPbMqLTQpnhBdExJGwCabEjebKrKnBmKmK1mdbcvwZENDjHxiSQvn+2/svEagt6/llSmsJtBoQfzIRWcP8gyWtWKw5/srE8hIDNbPHiYWj+OOmn5VCR9pcSatrg2xmtm77DJSO8jtMwMzsw1pqhPoUNcSpz0w0uLSgZfG86BMRjwQmj6Prgthh3hxJxcTLM1sWH6Ts5DIhWpUGTQfQwUj/LHP/IRh2KEF14B4D2L1o4AdxbAGkzL56Vk6xVvxPBOZX+0WEIijs",
  "8iWwSBEFhzXp3OP+2N//kOaY74zDUC1xw9zdSTsrJhgyARodlF6sjB1c2p6d3e+/Z1nf0KRjzZn+gBbREUucZX+2UaALNDQHvTRZlDygLYN0Gn9BOzz72fQmng8KMNvm+gCsppVPX281jWM8h3XcR57Vle2Udy0a6WS+UXxaYMOPwXhKwRpxgumJNvNGn0cr07WR0kqlp9xGSnVH3P5p6xM6JKj6PTsDfnDDnnrS9vAUyw8GTfkzajU3LJodxibIeo9XRQPhN0WDASi719jXr19vHXofsEtHanmoXE2yQJfkqmS9C1bXkdnU5C98SL3j1EPLyBHSRlK0wbblB7N4XMyLEfHVilhTsU+odGH0E8pBj9FYRYpOEpTNFN3rL1hQfywGhaxukdaDOOfwqHKCEX4++1T1aB1GhO2lPK1oV2XXWXh3Fp13EkGC/YWiWDNQbNLpEQjmq7hDFC5ouMnQSd6y6luFgad/O6bt+4gcluqggWaAmF0BW3/HWWsQki/JLcQ2kxR6PYVCCc4rp5BYR+vrltUkT1wiWrcp7fg9BngUx8XiCCtGM0ahhsTiv9wJgnNMe7rDaM/oMpekm9oKQVkKzOG8o1XVVbtnz/5f4ZIGcTDObqgAbOGfwZCiXSrYa1wxJIB4a8PZeh21Zm0is4GhLebjzgzTIhc6p2zh9KDR7ZuXJNPuMaVeCotJa/7enKavM/tbnFIi+WDTtn4B54QFbTE0JCq+X1CMOGsYlhpFNfv7yihhRZ5UKol9F7UDnaSaE1ovTcJ0IC3JOwSdgvjuRt51mqXTK1BHcClRngoJBf052L62b6HwqnVkSTw9a3DKf8JDTPOF9lQJR8kgPo6zS/x7OOv4rAdu0pGpHw5vOmdW35yHM9j04rxz55ZzCy1CWGOEFNexwr8WpTWB1sbDxxIUMg/hm7zWD6jsROPAhsYgFVPleQ3A2iLxic9cj4qsyJyhbzf12qM7mAeSG3aazhxsKAexQxAWNyQjEt8jj2kGN+cNn9UbSITXDg70xgOGhQdEeU/gGekMgrXA34R8oweJH6J8Uvmcsy3kl5SnfHugjkCxxew4NPpEcn5Gmem09bNqq/hKnCZjM5UPBdtp96X1Iqu3KnNCrHNnWjyuDtTjuh7kZystsjpuKmUowK/UR/Y9u1uUl0GHxBZMcfbJwXP5HbEv3U9RHh+R36cov++U+7ATlb9c+RikeBSvKM5uBin9jxWVixuhpltt0RxdbWCUuKTn75fvb4x8iriueC0UaBGHXbszf3ATXfmN5MeldaRdG5IBV32AgQO44ktDCPk4zBkOlF4X2F0RIvRwx6f8Y4xXVeXw6bqChLZVmZcSNiXHqjMwFHK3N39v+a8TzDn9aBM5IuU8lvWML8PLigElnI6iWSFByeL7aPvlt0r+WNN6uL4qL4h/8+dd4zZfUVOuv25d4ZPi61m2uM60VGFhhI/VSiO+pQIPemf8GwTTuVWHuwax7eUhIZdTcNegoRQ1GkryFRpK4WgoRZ2GErMDFD1wglO+tIf/MH0bVYMTplOMSo7qPyo2H6Xj+JLuDy08h+h39/tolM6yM417KGiN5z3WAYmHBEOVLufxLUbLcKRz1m31wxEGVqgKRufGzzbs7g9535QTr9BDvhZ8X9yefH4zWF+f8hHqqKYGukFVUA46P4EoDk5738Z9BJ6mTHLt8ztHH+AHQgU8ARuz8MMBPI/JUSr0EKrIW30nk36/mygOEP4mKkBUkTFiPUTzuJW3RkjrB+ov7KAgpSdyJEwtopQqePEpGzgntHqtVgW9NufPWa5I/WAQzrrotEX2R8tjyw6wCcpKIpQN+4TBrI41+gF6R6cxEkxaJw/00ZiEgkYUumnLT62vp/Tf1tqZf5pEM/Qzk8UF1YjvwD490b3d9Gnnwf392pKxFGAXau2/03Siv/HwELYCSlT8L7pcbegm3pCI0BWjTtEW+Iq0bzzar7YX3i8zEAyYpfPL4am3CeYssnbVvApu",
  "f+GbJkgyEVpIB9w1WfQ5ojeMZYjm8aU+Vfn+lTo3UIgx6x4jItIjlc6Ox9E1jCKmPOJJqH+cTtEvT3E5N10TuHgDrcL5s6figq1j1353xjMVFxSfqN4EZzvn4ai8MNQaGIa3CIfHLutLv5e3bqurYRgEHfxv5cZtILw4s+sNxu+IbJ1npCS4I0LzqD+OFREw/dB38AJ6kOGfOf65L3Lq5Sb8jb/fiu6sfqphoyuP7sx3+HhbOl4Xf0/dTz992GREeF28pGfn8IELumdFRzyhemSIaKPWlXE1+MSc/uZmY44UVDZSlcvA3KJMjaa/g0oW39+PW0MTJkFfOtCxvCl3DEKVDIPeIfU+phF2/A162cAubeGtDDVcSTNCJ5aiWdc+EXBOhZLNyhdXjmHLy9dFL4paK4pY7bUCnNl1Z0bpovS63359p1eL3pr+w3pZXYHQ/wAaGcYqOX1UrpcHv7na0v3Q5wt2rRedC4yAkWBsafy8lcEqugoIwNN2vQ0jSoQnaNdnhjKJKrKDQ6iWW8xzoaA77VedzsgLmCmUm0xiY4YCc/PorjBNkZTtR3eYPjRcKch7Pr9MPLr0GZQtwfWUAoS4LHy+Pe6NdcOc4uT/4wQxVqiG6jTwPP5wsy4q4TvKD6p7ALUStw9Y+O+ipQGvKkfiYE/zAi2F4/AyfblJ0qceIFkgN1m9QPxV0ddn+Df7FTiwTQFumjCZrBRvQ9pNOr0kHyQnGJPMHiKBAbZg0F3bokDRkvJGOulQS/4sD6yUzIMPRz9KTuYdZepjvm/ToHSGzBKxQKjGzy3flmgI6BDP0SGceBT2/1RFpoJ8v/vcui3nldrt3l5Y8UE4PvWfbmCHMMpJ70WwU912929Z9TMfivUExLdJyi5GLdv67gVhAP3EZhR/Ahi7oAKNDdISWU0v+/uYWd2HSj21c/T3vRYyJivnmwpRlOrKPWdc4IGTCbyJx3oCzQAbu/WAxhaaxezdlhfl6aSfjj0FKmNP2v09XVh8ifRDji3ZsY42xzC5ZgARSiTm00d+TNmQ08uC3F3wFgn8oUAh+uxJPAfJiSeV/AxDGME8V4OfWZOCQbyniK/UAFe04kjw2Z84EnzedCTIg2gU5cYTpYGJfPyCM6/Z2fY5aEvr666yJJcNCPyygzBRzhs+oKSyN7Z/aQO+5KOu0vGgoZmoyDY1U6u3D2zh+Cva1tAsozg3NE7t/wpv8YFNtHXuOjWi9gsaD8Sz+GrJud7ecBx/IhW3o9S5mYTMgtF5HljBvwyCS1kgfTuNto+6eylUFvTKxQNjeNGloJRy7fHXgnp244pp6hsnjNOxOLp9A7Z701wLmISjmhhL+QSwQbrdPpjVkxaeu03slIdsqjB6b0BkjXVSQFRyREw13hyJTyXJWMUiVoZY1GAXYC7MuncLK2kzpexrqpws11Z2Nu6mklUJ+ss7UN0QCxd0Gbx13oUyAadJpxhIuhqt7nI+FKw6DllR8p2POqEn0RxHe3Xa9n6MUNoq+DHeAtgHCPOWoSTUJmIjPlE5EuKwgeNLLNFOp7vNW8dqBDqwP2qJIWsQbAwTaxViLk5nYOvNMJkOygkCikI5yZQRejYA47nAZUEwipbe0tvY5qAn+9p2Z1CyRAvJCYWawuI80FwZznY1I/e0SQ8OFo1YluSZz+qCBoS2kjXvGXHR2uBFnBBBj/fTT6K2zlMFD0p45BpW6bo1YzUWtp5WLLIptf1iN4hUT8oRlez5Aq9H8mBzn86sZjqiilvSnIS9+voDoLBcW1g+XiwXAViipDNkW7NcZ4Qy+TWus9SxbnQd8VeZOKnuq2V2zoNhwYzpa7z39X1y3V/VJ7Vm9Nd0SIPJ/tf0RnWp/B+DdTpNJmhciyBdhumEsreC6IRY9GkTopOBpw+LJkSnASI6FRai06y7xN5CCmk2ucL6EYES130xyqyd6QZ3pjyYnd2cd9+3LkiqnDlS5Oj0tB0TFnnrBmTHeUdkwgXSXOAEmXT3J8IJ",
  "2GhUYkLCCmNyJqai2lOQy4dGQNmI4b84LTVpKXPxBs3Fm5K5GFKvbSMckWQ1TLuwbCkT4DRGP/ivUZ8QXtBf/FOB/z2lK+8T9MO8yaH4T9G0YIqk13F/Ln++B9GPeHYHMEZjwscjDqViyv+M8Z+DqyKDEaJ3zXLiBYW/f7nOU/7r5/RGXTyOM/7zPPw5795dG2Ov4/9tq78bPxvWZB/AvZ3h7rAP9yTEHa70v/tudws+QVAW4MqL6Nnw8pkf0uDD78HW8+ffRX6oK4Jr8daL/s4OlNGzBC5u70bPX2z7izCdIsDSBSaQwTx9DTvwf8bRHPp+49GdoAfTnfd4PNkKnmxXqEzKJYmjLKgWuwhPY3xX1I7G4+Poc08/RIdEznFKR5Od6T90MXgFUqZAW158+3Q3fh6ASvjm9BepzakmfO++EUcrmn5EDWeEg92p1q4IkfAVZd6lUVrAoO1sDJIrZNKCESvy2LrQSJBkkKnwVWEMaiNj9GD+Px7/Ik8a6se4sBSuATbjFKYJzHn85jcwzVr+5PIPuPwHPkMcRnJqzBm//KS6tghAEDFFJ2uWvyNe/csXW1uwuCgajMqtr69xG9bXW0mXz6uZYic3lHM/tGwmOQEeUEfY7slBxplJnLlNW5B/f1+6dIIHllP4i64XWTzHyt7Gn+/vpxQ2ANUFrnPGtfXGytFfuopRc6tioFd5AzFcP/5qCoy6+vJ0gHjnyMaGrr0veZSIBh/KqfGyb/eFePEJWfghseElMxRRQs9kjoQ+ZZvoPBaWoldXBdOMR5jWQlxznLSREc0cgwien4sKPQqHVQuVDNSRbaCiOZdUDNThAwxUPgUw07Ln+53KVFztD78k4AnoDxeuFKfkPh+oqmB9reCUiloi3t//DUPHNm0fn37s0R01D2WTxt3BvhrVgaWOEIhHsldHD9KwyFvt9E1zTHA2qQMKpPBgHRqsIgydoODl7gxakrD7Y7N/bW2XLASdjkjgFKoomP6hcIShEIJpo9H4jNDqQSdp4ZS7O1eYW/tVuB2Eo3Ymu9LI7E8b6sdnEG27wf96gchEusoR/NJPDc1TT57tBEEnURFjpXb8ta96od6E66v8oodUsA0VfMVjuwjRT8t1EQ5oIOyOB03hTX5md/E5puCUxmBxYTU9X0pmiP1IhIbjFEMUXG5DoSDkW5+hanNv4Y6DOa6mpneRXe3WfK3BdLzVH31rDRFMkwtcZPoKfhR86Mj+UIuzb8HeoacewiiVH7ptfEhK2x2F2zQoDBzRtrtFigmB/6Oq4oPhMKrm9ONiwS2KlmksPBUjsfrFu7Cxcdl5dPczfoKSiHiGplTOhUMwMtIEI4hphuhl2BlKa/I7FxSt/B5nDQUpexcLFkSGzEIxn+GinSEqoQItMydTap3zzoQ+Pjs/ekBYDXb80bbYRHpELfjaWwlJGkWtC44y7KnPrKd+mgaLdQTJbbirl4XRLzd2nu9U1EuoJU9X1DFcWcdFiOA0BLly2xay8VgTH45XEPbpcEUJRM6ETMJmhzAsp4OEnX147tOiKPITOUuKpoHm9Zt1b9tkxGbhBGXDLaPtZj2NaDiuxQmCXR4J964wxbgxjvo2mk8ZcYwrpW1urjatl/35vt7ML6xDwrET53gLtl44weVA7twrmWBDikO7dT2x79DenQWt27Or7mncehegyxV+2C7Xd4yNZWQbq+Q1uqbyXY75kP645LzEIiO8f7yo+r4Y1A8rPu5u7R2/fLazd/zkiUqFOLHl8d6JFk0nljw+Vp6Bg246bZ0E4cfu7dkB+fP23j2ptvYyHo9B0JxYQmit27Ulds9P8xFYpLiDQ8kDPCXtiZZqYVnAT5QOB2XkTXwJDafVSgOw+bHCbGr1Bt4WouSnvTqpNknncfX1T8xzG08X3ji6SsqH8oISZ82Yd098BRWn4jfNhqHG+nHFrsC7sB7cUXvxZwetdqRuL9Nxbf9X7JrbUcOY0Kw8Oz7XTud+ZVz6JslAzZvK",
  "wJRYYinGxKMwHwPeLmDZu4yHzdEnDlfsst6XrnvnLtMTXKbivgf1NsPIrzvVb7dnJ5pK9/dpsHdgsFXfwa3ugUKWPe7aVbwT9z9CDJnmHKtT1mP69JOaJTxg9M9K3w9GuJqqY/ToTk+DE8c4/mvUHR3t++gOP5eafVCvCowTaOG/pq0DzUuqdIIDfRIwT+B2O8rz+aKiIRw0aAjusif/O6gAB7iMf6O31cHuXrE1aV+KbzbG5KnmRozyydiZr3No5wNZsbCoaixiR3GkGSyItkKbWV9fMz+cHDRMdEaKeUO2bgrWMGFRpRgw/ngZL/MvUygTqzgsrqXRUrWudC5qNvZHd0Zr9k2MEOs3rBliaBBMQEPgzDfbRgZiVIs6dB3pUMFhd9SAFHmJQJK3jbdv8PZV4+2Y7r9rvA/fIiiUw/X1IQLV4LBhiPXpq3evjj74asEf25E6WP6YPEFggCq16Iekpb1DvarnyLG7O1MK9GmNI438HYQ3rUBDw510batmy7YlXli2y3bn6ZayHI4lOZdsmmbfWMeuOH+YmfqEv5a8PfBONEe2g06ut5bc2lrsoiedjZOAPmwBPQYqUwJqnD5gJ3XZ8SNmdX7EMNGQgfKl763Bt4/iQfM5XnIUjw27Nc25UgP3adySAGKqgE4er3Qz45ugcayglnfr68maDAeI/tEyClLWTGA3W1mK9Ay3oAIVlf02UNCHth/0nW41NMf1iCbcxPBr+87hnKSqpCf3VBD2Zesxu3bObEfV+WNM+u1D1/RNNCD157QrJ0HcmVSZdkR/EkZVQn10QR6T7h+tC5NFgEI3UvL5ggCzMIRCjMPDFujXUQBLgMVqVvKwg1Wtiiy4BG0iEQrtqA2DDfLa+OfZqPafQIk7Et0dKrMg8ez9/uYQ6T71ucEgzi7nCbnAGCtRo3v9c/rtMWfOClcGJzp579+cnv0z++fp+bePCPqr9ISOWVvxFMM47jUyzV4LVt/+79E1Msup003awPLAio/Stpx1qbrdaCXM8HLyzh3V79wwkON03vnbcDjkTTOq2TSdMAUDgKC3RA6v33+XUojHJkJxXTufEi3dZv8jakXW9jq3f6m9yvJQEoJhnEe99gy++xYkubz/BH6iqW13UF8+Ch/Q5W1d160ZSoLig92sgHzsBIL9kxjN2qj0bfoJFcDlYTrmFTLTDSKLXExxvwR1b1ad+BYs9Dk9VT3qns0p1v4qbs1b08Dpm4exHmnSmkp0WMQKzIWD++J6em16YC7+BXy/PwizVCTNrYOXwaoj0vkwm+4BdYsD44gWBhj6Bk3GHGDUe7EpKlGi2kH6xBL4+Xpn4R2CyYgOEDV4FvpjhKHi7wkzr84/rjTqQZIzbMpryb/5DTO9Oety1YkOvhM+TUy4eLwvGGDbKpfnR8zJrHOtW6tDtxKZOGipuHDt+YaJDZrm8LfqexXXHyeyZJw5RsENZ6bTzong1Y7a+wey6ZhS2BNUiGEtShedJ1/xJmM9DB9feVZd049yaEWGZFlDgWa+jFoX1Ekqz9XHLmF0Ur/3zTe/qUVZnj2DBLlXCUC/NeOFbkLYeAXPMKQZykTTQKiWYiJow9wxlS/bNiAIFtDRhzfHB29VkRB2PIy4QxQAqD/xjt8cHnw4ePf24Of2RYCUSln7spjP42n+gYNCMOijSsj1QTk06/miI/vc1VZ5iRS79gGcABcmLOMYFO8Pr/BY+rOOd1dpwRKF8aQ1NrAKymKaWj0gn2h6l9glOHgD9bhL6X+fqHJiHcsxxliOcTWWo9I1FNlh6SuvSgzwpFLYiojv//mgge3tcHsXD7dVrff3a6SA9Ha3Ou+jfNSmvbdlvwDuBhuVFwab6OANswcqKy3WVu6NChI8TAcJxxy7Wi+XkBDZ9YM0BZbGsQ4s1YhjOusBQ6I5SAemfmWBUfSUXljEZmwtLIILGBUYkEpAI3PB82E+Y1xioVrStN7wbBteg03Yg1XP0BD22sMakeBS9lPvp4Pj",
  "3w/ewWL77fDgR4xAXU5+vCLq9CfED6qljuRDC8NjasVbau24zCrZHOOnMxBr4jxBKMaKSJj/rntp8iWv+ymaYDAh9HgLlOig9rUYveLrj8W/rbfl/LYKH+tbQozxuiW9f8W5cIlqtZijholnE0le37YpQQTpTinmpEf6yDXc9befowoUz/gv3ejpF/RPScmtGX6lu/ruwKvLrFKvfGGZU9RohfXknJbQYEU+ozyzWnbOFS97JUuSV2qL8A9B2GBQd5IFTQ3QWrBFD4rtqKrU5Ni6+OYiaGrh/wtBniLaloV5oiT8Hw3zNDv+7P/Uju8EYjIe64BlljgIUMzAJfxHrqAEoEITdYV3xM6ac1EtxY6AeEEdckViRe/vd7dCtUokwt7cDq0Jju83v9RL1SSDu8Yio3uC170J22K4d/5kM1CHBTfd/c3/Lan4NwFyqTiKTikrUaV5NCqHMmdATZm18SATtnPrVPRzy1wV5674l4PQJ4NkiVIUauXWVwaK7IWUanEdG4JxaV4PkZFAIUcKmwjxTmZ8ahsaPBk9W0Lb5u+4LoAQ7YAOmwOhtiw6lpWxwMkqWtsMtbbZqgjchIIt6WAt1npPWdc53rwipUR8ay5K3BZh5cHq393xnyg8uO2AiXZMse+cYnhXzhS721u9GI0aE3D5pqQ3VhxXlHzdGAb6V0asNMeHLrxZcV2MtWuMPV15g/KoHCUsM/4SZVI/TgDLZ//9z+n5t/+c9u6V80Vf4dFTDjAexDP4nAzzXYvH8F9Q4CYerIhoNIEtBjlvE/gJzYCvzYtRG3XSMBYo8+db2wvv25NXv6LydvCzKHPfaqJUxCP59refjw9+/uHg52/98OJbY/Z9exE6XsoE8c3E4WEQo5UTZHHRsV1b8uDxwnF5QSFE9Q+rriipEGHrpUs62mWli6nH897FNxgSpQ7Cd7e2AnUPPt5vNFY/FlcGp4m8SigDOLfKs2mEC80jzMDuKMDeF9EkwjCQo2R+CaqqPjxFNoW1bhdfb23TZQCg44G7UHRKXJ37xA8xOsdOhcNw+loSJ8Xh1NMJAxMyC7ISt5JcJRrSoGP/LJOcFpxm5+ofekvN2/IonzhQrhP1YLfbLTDLjglnUb3pzHoUSXl/X4RUpFOEtxFevaVlhfZn+a08MZLpDayj8qun+pUFv3J93Xo3/4X0qLfR+noSt27gjwDDXeMWXguCvVlvRq+mPaVLFztOgwvVXrilmqzqhZkFjS9M21EQZ10RgK6zmiw91gi1O5PnnYaKVH5NER2lqdr2fqOUQ7U/GczIt0yE3d9nTAOdk0jbV8dsaBg2RLDRnIIIBbANWJZeiw6XSToXSEqVkIiAliYZP2EYy4asQ0fBP4mzOi0bTd9slGOMNau333+Rml0PxdvZ3pp98rbqQs19eeNlOvtsQVV7pxHIKO4Do5tGNQ8KQ+lK96zKZX2rhMjVvJjpzjfQ3N/UZ1JXoj62mKXHAsB3nI8Y84094WWjjer5v4QEsNe+0MHL/X2M/Fp+2m/N7qB0Pi/mmYnjtobh08YtJjt0tl/AUIjhACsKjLbZwvdorxuBbhbPu/7Wdyg/d3Ydw06tIjbpogeFSyOugXrDg8YHBauslqiaNVkKyaEIAQnJ2Ten/0wUr5ZX2/uhmBKZvF8/8L4HLS08gSmd0gqDZdQH2TxSoYD16ZpqhGuG1nNGjZct6AHTLx8nnuOw7OZR0yjVD4fzaP/r+78mMv1vLB8CpnO40Gj5uBVsIg1CD+VEfUToWIwg0EwGXRUC+ze1igOmgSxV+bDqDCoMzDr2nquD5pmO+bjBreWydXFmz3+D+4IHq/75BT4reX3C633TS8Fw6vh/88HkqR5ZK5gWP1y7CRYG+DBhDEg1gLpW62JffXQBryjoFQvYmdIpzZEuAk2rQwDo7LuicjofndHjj//2+JyMgKJKygm23hvYJnhy6+1mUCCSn1hkgQ5OLhrCVrhbg70b3MLh/kEOKi8IZvh8bICP",
  "IZXQeGjBjcvZKEblB9k9QYKE/P0k8t3jkWl0k1yhJQ9vT2ZCj4mYRR+gRj3a7XwUT0lJorTJjNywGW0YKmcyCAetikL3MxI+stLVH7cMlCM5OSjSFxOB7bgHBD3fi9G0WgbX6sCxWjw2DwBlndvAERo7la+CNukgpgYhs4sspSZ9/BeBus5tTFcN1joXrFYXoLXczweoOBs813hB2X3G3jQRIwjS9kPLTWwjlE3tEjrLw+m5eIVO5ukkySg/qHVmUZPOiQyqh9V1/SdJENbRlp5zCl8G6jCjJYTjrpDs4QhX8qJg0LOuDWry96jVF49BQOSEUMHYAT3huCsmLtxTVH0uLkqeFrk6bAcJ6N6MZrN5ehMPDj/rIkX5+QTD+Ur1zKoJhj3fyq9ifpa8+IhxHEKWBLrHyZsjhmnCAwsBKdLlUO+MwAhHOKZ35pksj4ZDb927SccFrO+YUJVw9cljhoRl+jnaE6QjPAPMwUogFXecjBi+PZPAPXykvoFNL5PqTcP4raoN1pe3/RpAq4NxMe94VPmmrtq7VCxg6/In9DCftO9IZ8mbBeNJN1jKjK22mMecLDfnubbnP5k1IEEQdA/O3A1H9axDfloODf0KFN73yNtzdUW+be4iaCUxSdREcT66G2v0pT6HD3Twj3n0mSN8xxWqS3iZuby//eCMOiLbgBlP+hs399kxQrTKBMTMwiUBABwEoFs7VvivFw/U0bT63bfUb69Z95ZILSw/hs1ijOFaasnbEbStagoj2cAE2nNN4kE9FiBBYSAGLEbAYkiXvOewRVhAsdHxay0DXz6BoAMcm2DJp7SIrZMeS6YqCA2nu1xE2bIISrbFiszcLBZDQTXb33+HK311am+N4YDTQtXG4doSOZtXXlKZOKWTDDvAuNl8MJHFahkT6M+kaem0SdHY+c6N969dy3majikJm+3u2gFRKNE1h562kUB4R8nArzv0VGAozXHZj+4GCyMl6wLV1QN9qB3LpxvwRF0fLHuYgdDQDGCXvZKrS59B8UJsupLSkm7g42jTyWPWoq+mK6ueGVZylCVBuSkvGbUKf/997RfWP0H8F+KO1D1ZX3SKuMJimJpOUGU16oujrkXzS5TfVfuQP/BfJRvwCOPfQXxExhRchQrHaII7qkaVyJUp8Slq2qhrqyM9/O4OS4Ye91qHhEfPRzY8/tQ6kmbayC6TDexZgtGprRXrGUXjoZ1qxSCsI/WTz1556ePfdBxxG8+PImRZDRbNG6Er4lEDX+pe0dLdswS+aH21AaJqJ+LvuKigAtM+oylGLbGL+w0+NoZ1/mbae+zVLg2EQNzPDbOXyaqgV+KAXHBT9WvKktx+0S9Q/ovfdKFed5n2hPNJvZTfc5nK5WBxUbtR61nYCPTlTIyLZXJM7Mljre+l43gkDbE0aE0QrebtxRJxRbxqT+tVJafm+a/pOLbqfrxEntlLHxpgIRPX9A72AGglvVLUdCnlzOq375T2t//BZe6jaSznZFQnnw7xqZhidFZIfjrOK9BHterO/b31tBOh/Ws8vYymUWPg7lzeyxDYUhrev+GXqgGTPYuy5MEVSflqVW/R0B4/tEWHyCMRz91qKrHK9sjABxzwBFhfrxmnBgI6M0xfqftgk2v1n+RBqg+v3ceNQOXu3tQuJy8u97zaPldUX1Ii4/Quo+ti5gI2lyc8HgRSuq0OGiiJTddroWUnelDBWK0ceQhscIM3Y9+87k+YCHYy3koXvcCfto8VzKXvbifldVFx5D+6iyJd7lQkaxO6IA+z9t85LAWE0pYMlecxHMmVf6kr7j66957uko7Q1tu2X4KZrvo/R8lggDhjfUxoMyjaa2DqrK+vtfrMGgc6gnsfLyecnQTFzB3a4PWR6Yhwqc2X6JSem9B8jPKXqmsDuyCqNa7XCbQb8XJyv5xGJY9VsLAdyvEqFNdK7calXFt5oEklGAuCGVI+tC6U2wrJZvvBYlO2HfZtoT5kxzD9cvpBhTBhSI9u",
  "MD60pMUGfuItvFgFYLGLbdIybcdqwr7zZeRLNjuvRqh71BY/29Gb7k0Ks2cr/FfUCuo+nU+4Rxg/M6rGz/Q5fkboIsU7oOki1e9SXHyfP6Umlpzwcrpb1lH5EA+tx4H9xYhxHw7l+0ZPnqjUv88tBEBZaJNwUPruiy/67iBcEQ6wvj5FKDS6lAyytkyFsIIU1rsr8T1RCfWyD9FVdlbOBT3vqeqIVA3mixqI3KU4+h3jWsv+3KNBS7lvIxEgG+Ibx3SEwDhr4zBZ5azldNGVvdGr8+E64RGXaTHNO1sUG6H+Psewi7iNNDLhtNvKiFl2UD6bheZjdCzhP/npVCEMiOjNenJk4XdMUrZOskp5D2jm/hjU4FpfLENuK58fPP/OUNpj5DAiQSqfUKx9QmTZWB22psG8mnYmV2Hu0F4Ua73W2YbqlPiaDszoCLy1tpaH/jYMptqpfYz3OZH4rXkrZ3sH92GxdXyvpQ2NwLfdXlTa+LKgIe+j6wz0o7EEhG19397awmgwfmLOm6i3LgeclPpOTeqR1h/6O7ph8BNbJtaA0z6yk1QD0UaqthDvWvaP5fHLLftHzKVSo3e2nUaPQIcdQ5OvWWu122wMmNB/iphxatCo5baJ9IuyenLH6jEdKSaAuX2Qiw0gmR2IulODB6d4Fm0/upeTg2wSTxBX/5ojh5WF5HculOFUM6tw98BY0cVFsHgA6l4df7QQOOc9Hqnl8AP20iGqVznsauMJJGZiYFz7aE3btw8ihYYJj7NHgPOPtheeMbWz+DqaE0eC9lU/XpqOJxUmU8U67mkVt1rXwlabQUuyR7s+OU+qx/wzvyY/T3Yz17OOnbusstuoGpuDEeIYQXngVmW1d5WIL2VhIj85CfKerzuLPUKK4Vfa3ssjUG2F1NM66TixrHa1aefJxNR74bX0j0UgUi5yAHNEf8TRUWqH/HI0vquoRaproMrj9LAeoJ+VJ1gCmYdojKyn+HflMbocyra2tmWeh2GxnsZfRjPK1Q4fl3d42D9MFtnbAbIcalJDsm3Z8MDDiTCpT6YaO/sTJ1UlD0HrT2JJqlLLVMLYmMo8RooY9vta2hZLkD+dyMS06kUOr6hPZyLCPjeZBXvc3o++MJ1FO0rqU0lk82KjMS4bhPXBdhRiS61in9aqBmgXS1MTpIBphHGy1DVjZQKPOGLqX9dnz4t6mXHE1L3KOGP+ryfKLEVBhzldSY/JEbq4KT1m2s1VekzWlB4zxfSYzEJBH3fvaCJ2pjwhxXKVOQRX5S8FdY4XZCjX1wUOCj4xuZq2xuGdvtexykmVMkhwR/6SKkso565CX59aM2Zo83fagqoQYFEqyOtIp8OmaBimNemwklhh6FljpjKh2JLoAWExcR4l40wfy/XHG+y+QM2/mGCviwJ+pAN46AQTxFI/uooS0DDx/E78o6C3J6GXRahjhV4xL3LQikIvvs7gU0G3g2kD/776dBmPN49O/wHqhrzDORvMBQxWGwvcyP3HgUXNAmXzV2NQvab50SgZD/ZgIAcDYntHLwwG8LV8+ZaQQbPbGNdH2oKy3sdpNIgHsFmUL3VRdWeW4bZqD+xR0LU2w3C73U407/aUeLft0s7+MkWHTSUo6Ncx0el2Ub4NomxEwV2+5Pv8gEkeOh6LlAQdmQFDnGmX1hhRtvuZxevAR+qZzp8Z987OMoTNhAee+KCgj9l5h5zG5wuMypd8L6EPfbW18H5NUEUkalcKCOqcndlttEoe66vnUJlT0y7cl3lDXGBWXdDf14ZCFVWoD3DFO+SKwBSGDRcXqClzeLRACxovQgHs/RaloCK0lh+UX02BzR8SJEj7FTO19KvlwTiawCLiH5NU/l6lnSF9Lvt1dauISk18vXp8fOrZSpNe7S68H8XQeYUCBDcZt10D+BwwEjB0MtPtu6a4Qf0zybIi1r9iqoiSP9WlgRDP1fTK8RYmp0wHBXHCnnLGrNuELJ3pmuZxlhbzS2rLGXFVm/E4/s6u",
  "6kfmssM5oHNKYI5mHE6m6HnDKeE4Q/Ognk+tINibIsj7ElElqKHRtJWHEewN+6Dz6n4mrdd/koWUtgK1g+CegCEA8jOetj4hftaKR8pL8hdekuwGG9srEPe18YwwnNQneG0FzISf0tNSJCfM1vj+fm3FhHIhlfIK0j10112V9eHMZz7jt/pSKFdIAMLiUGwQZ/5r/ss/13wQZ75QByIce5phceZ7OPPfM1+LRQwB7dcvOV/sEWgZZ+v75JuLjW+OLz/ANTc9y8+1yy3kKhE4HiZPuU5Moht/DjGP8Wtcfvl5T6pQ76vK4D9owDWEyBX+DCtOJD1QMPK4CjaQctdrKwtdxn/lhttgTU428r4K+LK22g+4uZb3T2NZssnDzyqTR37V+LXLGVvWe5CnUp9XtTRr5cF1FmcqGzDAZK4dO5nLMW7Aejmq3/0LEBAjs+mHnFvAqkAfoVCu9avR0h8nV0XGDJr0jNe6TsfppOP9DNIl9F4x+eQ7jEcIPR780PspQoAReNnBdZ4MAzCLnhhy+0lu0dvzIPPW/je8E5jJFl2CnMucLR50inc4CB1fRLyvN/ycNnyuo+Qsrtnpf7TdxYMxyicSKKN0Em+gnyyzsl0ltroBRrka0lwXEElOot2V0ZBWZLbBGMOAkNr0CeVzIHgOf5/2VZiXCvM/Kkdy09dZQdPl0Gl9H4HnIqPH/mesKPmUYByklwUqe0ibF+WxqH4twrYDHZzP335mmzWNkFoid0xvzbwWWcGAzeF7bl+O42HOh9ZkotlA5qE2VUjlcw7AcrMZIU0RrVZqHCY1RjP04JPuipD7GSPPgP1Knnzr0e/jp5XZNNeUhTJlyvBHYKoz4hEtbaTogwEaoY/yOvY+zEFhU+BEBGWE3j/N5leMEyrZEtLY3+YMCy4rl5amU4W4KJ4yKn3Qvgh6LW0RYcIcsT5FQQ22ECa8ByEMt1/GujoWRCXOXN0++F63A3QBLdRs4+uCXoWHhDDGm6C45CB3m48G+dROf622vRxSqRwtr7zMQbxQpYgbfW3bTNx3cU167M7u999riU4pVSTSKBTw4W6iaKawd97qp+0jf8IxHCSe0v3sAbbyImn4blmmI6kwVsWObAXuZJfwwMibU5UeKndf4W/SXhCU3/Lhjqt6Hv/L3/9Wn/XXOKHwvxa6jRPth3id6ajjUUb6cZxhOMRRNL2JvgD1Jp4mmZdY/iCHPQ/9JzZbkBvQiO4Zf/8DbNFNIY/FfIxhv9C81m+/vguUrUxDgucDOB1i73gOamRTFRT1asCA6gtxo5E+F7MJpozdEjSVJpovqzDvxKZ40/dymoi//wujHIIMw1bhDPwI67Df+D6B5tk/wCXcVGhezJIIdqdf6d+mUprgcv8ItgBqxudok+Zw4+vBHgHDZf81/NNUhDJIfQbAaSozG1H8Kicv5tDhs7QufHW1N9ST6BBZ2anJQLZH7wHIO8LQWIqB/RX349H637a39k5jTNymPz8gGVOCe/H/Y8A7tlRs8CpqC4ljHoa06WNTXDRbvpviqXhjQA7YZLJWQlkGlnEmlXJOHaIvl3yYU9h0pk0+zEbHZW4cl86ONejr/QqPF0Df+9ywYVFev0QBCfQOtLNjNzeUudDJFW+ng4BDaA687bHUR3g+7Hdn96P9GN2PD8PjKzsgT2T/e996zGE3PFtQBhICsQ6+SRi2Ec2pwfxmo5hhcmrZGr7E86QZng8lvEeusK6cZAIroFDeUB9ou3dZzLN03pmlyTQX1NLDrV3vN5bNKDlQQAuyActpOyUBC/iynpmKFQSkyT5gK00+0tOfY6atmVdqEqEbZqpisUhynZM/QTtRnG4aE+70a1glqOvtjUWzJNWYLGE/jIVazwVCx9HWhZl3E1bE3QKuZ3qcBt19Uwjb0ilm6CNFrCqTz+cO415qrT6woKxc4CBM4YvmGTtt3ZzY98hBTZ0ukfsWBtZAY2D56v2lZYJiAl3rexK+1h1w1zGHBWJtwCTU",
  "Ab1W1K8fnG2dh6q0ztiiQCf36oInwyDhVu4RDBxfw6WL+g2oz4hY2IbxQEmMR/9QB/2N70dgbM4t7sAyfG3XppUAsKeoXpiLqK+plSkrcYArcVBWSO0OF8PhYX2+eq77NS6Tf43t81HScYn7TeR4hRc94lSDigOBuC1plJNuRSaC3B6kbwbBose0xd1tTfozCe5ix+SeKNt5oURHImTHIZ4rkWOcmGlpyXYVTCMib0ZyABTHyPR+f19XWpSe9fVNLruZMGzYhL8rUPgwS56VMuGYmkPO0dpiYeoUGMXtUZS1uFywvs5/rOkvsK+wjhOEg4ZXqPtFFy5vcmxO6Ut6W53NQRwN0KN+n7O+WS6y3YG9Kknn5es7nc1+2k/z8vWnHdME3Ad6u9aFeXI5+oN06N6LzvNwhk17COX7BI83emC/0VwTu7YFkiEnTF60VaJR4Hcm9dTwQrG+z9hMjAOk46BXc6rPZnwWPikxqvcZhoSOxD07x8a1eGzeHDe/pmQFlXA+GuuoCzrnrFwnu+LRHXfb4ypA539GZEPq3tTwdlMwIocJwV6uM8RUSBYlr/EJSIQC0fLA8IWlP+dDHnh6Hl9HKtTdCiTZix9g6ObKzhUeTVJWPqTeceqhgFN2bdmmpdRpMWhJgM4KyrFmJ8bLfmlfL2/plPRNAtDBsWWRLLlObYymGReW+d7z3gqgUaOZjzU3gQ9VzOeV0RM4XaZK3vhkU3OMRnmSrTary1C1tXa1mNSzNINu8ZjE2/upmER52cD2iBCeSJVak7APyngBC2SjaPUDTQ3+d7gjIcF31KIOSwlCliQsSS1+SmJkEVgx/t/YZKWzFkcYYt6zLfamTCCT6ZfPtLyurWmwqpFPfEy0KO/WMjX8ugY+CJjfG0YbpIu4nlq4StIhwTybU9rLTDTaChsMdK7LdLx0SlbZWd13z/9PIK3mnKRVMvhqzL4bMvtytPrAwrgJIzzhtvDi+YPP/fDGgYy3LjueWfTSiXpBsQHvI4R4DMKbsrUHs+Fu0mTt9ZusvRu09vouiqsith+Fw0FnuOj+GsFngFk4AEs0j73RmSxqRYhJTIU6eWE2O+/QHoRwOjfGivooLIdHov60bs+Ouh/1MSQ8RoSGRzah4UcFD6S+46orJ8Q3DtgrxbtBe5V6lHVuzzI6twtZWelIAA3SZb6a5vMEzGe5FMvPW4222jr7iLzOH2lFBovwnSh8/55iP4Sj8ErR+KxdaY1MGzyg815wqJoFeIigEo/u3i1kCZoEBARRxUgFCaThF71ulXTEY9duOq6YQj+d/vJzO6OA4WT4uXUF9o5OmTj7GB6dp0NvqD81CD466KNkK+GxnK4YHjG0UkbdVYgIm6iMIHvzJkVGXNQaOMeMUqv6osaAP2lPEui+6ZUNPitEYDAQTPLJHKCykbbY/Sv7qVIBgg6o7royEW2hjVfb2M2Kmu9R+48/6MQKAzv2nF8EMxkerK8ftE5g6B+WACMD9++oS04Gcf+rEBebwOpKCKwi0Jtih/beixeL8Ee3hlruK7yvkl4W4WCKoLWtuwJsckyqCEfJ1aizHebkUoM/8AS9mHR2woz8bfDHOL3tPMVQtEE06jxdBGcu1q2TY3be6z0zYLSHEZ/uhDnFcTncS2gyTbv/joibK+//McSAeBRlfLwPPWdM29DXy+8wTccxDCoYPObZGyjBcTsI22OuoxtAbcNkkfi+xrC+WzDXsMUXh8elKMQoln7UxsDceCBrbW14f4/guO1petuyCBCGFtfCyxfffrf7LH6+APUf42vwCBcDGvBf7wmeLqEO4r1gqiiMDMLvRbZ5mtQEWK8ChrgHQp+9nigtUCG9FlL6QTqNX9DdSpV4i+6gyimvpBsYsT8o8N4HlftA11HxlvL++Xl4g52SYmKfsB1TmNXIQVOmS0jLnuaceawuaHlnWDcpqZC0FeOyKE0a47RMg97admeqEkenoIVBx2IVwkWX+vf39Lfuot6oTfBySFjZ",
  "oVvcOdZ17pP19QLWpSlSLcH3VD/11tZGbfnBd6bpAKw+uKrm1Pq6VLHmVpGloGD0yvewtHnSYmBWF4MNM8NePuW5BANhWgHCA8/yJ90W7L6w6MfcE2DDJvlnvzeYQmXqZ7ABP4fm5/29LFvzPhi672FlkdSIEXYvmscqsWRYKhV0xsbd0NNVceZsUxV8Vx7l5aSfHcr6gvF0F57f1KSRfmJUeSLo1H4d/O9hH0gFg7BvJ9iOurGGWBeS1QlSyuurRHEnY4OUkvBb3zvp7p/o6XWswbyuumd31x1Z93nHWflhcpl21PHxjhwf+4sQHzASAR6qygT1qFGT5TmWBnlnatYYX4P5sKbXmZYjLcJlwpQoV7Lghhtdj5K5edOLree+iY87RvwjWqzuh7ev7Rfd31vt4HvwX2uFTq06bB2Emxy4UHIXls0zrM01tzm5cQtmJIgt7wDhsTDfb2jwrsBqZlcAYQMxODBDAat50vZeRipwREyG4Y6RFwoRKapFG3ACg/sbhBn0TQk+42FAMXktTgy1PWTOtlARydQgvabVNAebYazJRFIHENB0HAukeuOhojVQM1Qm9ZJ7Ku/jjf0HPAc7EWh2nwl/W+1fnYsPRP1uXcNkn1v12CK4MKEsDoTYO9hx8uGOH57V7rbhbYsvB/X7bh9X2BhXGBQ0igkWJiEf+scyO1Bx3dl95j01W3HdjhuqKYcFaEOBu9F0Fulp9lUbfKi7Arbwqb5LrlHbO9AMsJRnOxWAJd0kxGKjZaou9OTkMeYkrv3f5kXe0Z/QeOqstipVn9m7auuT21FjSILsKao6tcXUVpZzcoKkIzXVKL4kqVC2u9r6PiJ1knfAFJ7/VT08b1zdV7iKEGOT/LYwL1Ug+kk0E/2OMEFhbhHaMWuKeARCc6Ufj/mKChiHi+rPc+bNbp0dhyfngcWeTWtwgiLgeKHX9aO7DGV0T5GyKp7vk2Wczs5UasbJGOmjJvJpPrqL9QVxlrjIXxUPXEb9T1/d+20MCk8edOga9U0vmluXdFf0Xk1Rx3NhdqJpPyKEtCvqnGO9wZ+Azi/710ew6J1dKzzoDs7gj/MeqAad3Tr4KxALsUg3/JM6t31dAqvCOxSnKHF7x5i6gCwMx+188RDUtJMKJCN7wE803cIBK9rwCb+PwTZPMAexCdyFR4l87vVM90xwVYHG5jFRbdk/6F00o97QJxPhsEw7+NN0jhHkpr6NA8RhuCLPx/PDV2b2dXgM1tf1m3e/5M0gGzPzZskD4Zc8s15SRgWiByytZK2qPa2va4G7f2J0jwe3DBUHenxfZSGhvGYFpH6Dc9tbRfHRl5Sr8R27Gv+FUCF77zSGCim4afedQoghZhPXHgv72vdxbFdy3B6ml0UGBY7Ru3BKcg5k3q94/A/6HNcomq77k4NGzyxVgCBMbB+nddmNPp12V+kMU0sNXastQhkhsC/yvnoe/uj4HabKK0Q2QAvhPE4wMJU1h2Pilj4uPXNcekbydnEblS/gqAh8egwixUGk+dF2UYz5eQNJM6lh0rZ7pJV1DX32xKrsxg8z1RhTWzqPV1WIy0xXiOW7YGaW6sHF9CX1UPnu2na5nuHOklpA82+dVDHOpxJKIsN80N0/WNOW/vo6/jAvHu4Eof1r1WjbjcPMuhUf+TZqmdqxPMVWHdFoI5ZRVMKvcX1MTfDr+TnjrawN3aCY2+6wXDghpPa3rWEIg4RBt07iJvlcN/0nt7qNyaCBGY3Vw44F2hTnEljFsFQikOoSOy2fqfn89XXztw65ukJf6FXVFzpkX2gYlSOIlneYTQnPH6B7DizNoZwJPKwP4csltgTm+5/vRk6kfWAHflWv2Q3ehr7r2xT3vwn1l4qkrzWJSaPaYMLsl/RD38ELmAwE/8zxTwU9CH+h+paN0luFetzz8f5Bhidl8AdpjniFv5qu4c8To7/LlWNtIagL2k9vXWIFHX9uYlM2VbOwv51UeVB7EtRycw7tpuUrGHoCradV",
  "3UR5anoYyb+BUDBin4oaVI6ee5kPdNcwVh0eWScab7GVk9lGZkDAGe6DakdB2wYrgHuxUtu7akVPwLO83VPVUQQlMw0YhxXT9UR7+XpURPv8Ov6Grwtq4uyURt+zu+Sx6oN0DF1wA8r1BiKG4jnRNN+4jZOrUd55sbXl0zkrvVLZer3DlvnhvhHKwb0an3De3UdkG+cMOyRQyuYGeyUDI9HewMT2BiLPHTv4GgoEWm/e3grs9uJUc80dnm/wLy4T7dWpA0s0CNO84JkKihLISmiJerX+Pi5nBmGg6pmhLTy/v4/pkHLaPZiDMdBOMvq3lQe9vAPXM0XAlXb3N5Vv4h7+AEF3jwj/KvIgDbBn30w9498Y28/+dws30nvRO4NH7nPHTfC/KCJpGeqFpRwehPmEd1z/es9Psg12kxvHUDJwedtVkMHoOWc5LVlvUKQmJAEZy3iClBbiikUY1S9CgceNnDUW2WuMb1PIWONb2JbDl1A5t3bL6o3MupKq7A7+wmUq3k6EFjP1LoEBg+UalZerOnpdq3RnTZdbT9M6v7EPfRZVtyg+gWdINcDKvNDx0mSmug6LNlVTPuuJHKFw0Qjpphxs3Em2nKh5keNbVukEzujpZpBTcYlFqIH1c57+GWO+gmW6671H12SDfapfoo+Vlpmddaxd8sKxvBDRlqUTGl85NapExXtY+h5We0qeheezTx5D5ZYB3AlviB9iZ7X2oyn6tRT3d3nsERiu3W6kUdp0ZLDsSnN0b+saXGEuXrmSV37F8Bh9QsSTR9Ko6x8ylV9OYYSoroSSAhV6lHtWwuY6ppJVDzVIqQSTJpwwK2XI877wH3FXNooKtO0GucLE1ZEwpnpEHryWsrt7mDlPFKS+L5tvKw+nNXUZkFzs+ifbi7bLZ1YiR3ePIMoE7VW34QMPGEzc1zhRn+PGZKN+ZmWtHscqAuK9Iv5SXREv/HPOU7hAg06UxcRxfFTiCkzwwt9BGVe6tD6sNQe0T158+3Q3fo6ukzenv4jOYeD3wu1dSzX/R2WzjwQe9/4+Up5r9DTFAmw47cJflwmhdGX0d0p/j7t5zyeURJjzBDzoh2k3WjNVYLP3W1SqI6XwX4ymLsNkolYtKOOGWJbOxQ5bP7QCAUQ2ONwClLIjheYtJxeDwJDNFR0IXK3i2e6zmiosmkR7GYRF94+W6aPearyyTi5suy+wqccHb979p3f046ujtxtvfvbuPQHi8n5Ev/SbaaLId58/fe6W/uW3D1CcUU50YVxKFg3srLsqyJs77eD1Qr/4BFYmHishDdLKQNdHd/8RtzSWWKiBoO7vW0nvTODLEKIlCP0PBUx9DZo5i6/5Lf5SaMamJj87OkIgGzS++Uj0zfQqmXrHyWU0ixoRxwSn05UO3IVUSUKVDLgSjeLIG7zKFFoOkfbA1h8cEWJgjtmg0MWb3tsYZEYxspAvm3HTZvrB0pccEhvBIGGW1utoqlpunmiCOwtvHjBVCC/yRA0cdxkTkiBUKG3S14bXleeGPgLM2vInHrPraQKGgl+qUT3hpkBz/PwxxaFrVlw6vNEzSlz0mA1Du9wmAft95oNSPFSVmtsriUrqvx5ZGkpt5cNaraA0AM9hIWGybdOPv2IO7R68WHgCeceNwVT+QTRrbIeCfJWWyM+/bD7/GI3dpXiNUb5jsMPsWVFplC6k26Wv/CVNOzpYeOLuMoP3gBD+2jSWM4ktUUOuMJqebz1DfC4wBxA5KxPwJpgx36mwcFiByO3sny9NgJlHgyT1pWtYj2Q8Lyf9BRUc0KIy0TShmxoagVyB/Z6vQppRuaSMmf6iJvXFJaPYKx4EqTmsRSSA3XuA+MZpzzeeLELRtbc+0Dk/C/zsm2nHmzSALbs7oPXQL3jOPWlAO0azN1VMMQraFpqECsgCC4R6YyaKXgzyhfFJcOe3iGj6tYboYEWWCWiGRiWYPWkJYuZNB5nA8t6sc7N4UM7C/2hygNNIX1IFYKdAqSl6CtMW",
  "K5IOGAj7AgLKLpankU8MCcTeRB88uExP9UcOpGIr13kpE3fYvSwr0yNDHIAPEpHuBIPe3rf8tpgP4VD5C55s7w1XZTkvNUBuS+aHMSzwrEaSj+F1s3TWCtSx5CKclPMesCf6TXkPo6a8Bwrzu1SZ39wFSgU7fwy3e3fyE/O4OsdxaxLqAkHIHY7JgfaZn1ER4I75IacGHVDub8vv1OG7/E75ab1T7+Qh7XpQMf0rb5T9B67KX+q6lv94S/+Qu5ZQhNvWL9NSnDPDttUFRPBh/Xbzuz2hKJ6AqoeChBAhjJqqtGFfTjmw9tu29bFQu/PbOKVu5XvFmHNfNytpPahHbTp6in7j29bIYBqYNftFaKgI7TZEsMHbxQJlUPlhvxYPYQhlK68hJOm60rcLTlFAWClLtDQjsKKM0fjjuZA065sGOr9yz4azLCGC+2GUO6iuTSd8ozKowk9jF456QtG3BEQdK2sXGR4uUzCAUwpDT5UjI2XnxSAs0Hnx6K5AFwXtFGqHRVyIzsV2+5ud9jdP2xdgN18Ys1YwZzrKG0pEC98Yi5Ydmx12wVaMWXUFTwu+MTYsZS2evDnCx1xDdnFBCQ7j7sW3Kw3Qb7/5pmnPxuMkIp7DYBD6k3ZWBjf/5ptHd9lCHm6wMDvfIPlAYlmNYjK6tmOgqllu9WFtibHSsDO+qTO3NuuMLX7YMZQ2kNpIEr6gQt7EMShk/KR7IVXXKSXUF0yO11J/13bMw+wp7qS8p2QM98ZKawQfg4eUvWF6o9lwkEeMYVDqwuUavnraVt+tCur0cJyZec+osdjjQTgu4yBEsCneGZCKqNsg+Vhb4IVrSVuTtj0u8TNoCvo9rnEFBXyK6Yt4fP5ahI2ms3cY4JURmseTWUxZ21fzYqahJSKUR1EF66z0zf8eW0CGFaKMPWZjr2V10bCZ4jx7Odq2rLTXcTzoR5fXCm/y5Sbcfjlj6gpUhKE56Tz0ChhE/DlMoBsFkg6RR3FHTMYRpidfF/DRMNAG5kxX7uR2q/w30Kx1gXXv7/Q0LJt0ms/TsWlPfz+g1HebAkTjr+mEecqRBy1sVkc76pynVHN+DdP8sE/GzH4Tf1szsWfU8w35A8czD+XjtMFypNIkTMdk0efIFy5QF8Nx2Cd/OVSN8B21RD5qa2o9IlzuExhoTkiZx+QHam3+99/+udnbDCmyEub9HE0an/jL5EuDh3EBgWQ6VnCVtO+qb7NbXm8Twos0rgAI02tabgRZvIl0vjS0OJzXlN39EQxeNMEQ/m4i3LakJSTXSdv7bZoXMJmo9Iye+xzNwzKcG1weF2q1ISTBBhK0/1nKhp8ogPoLc/3p+HdVrv8HhkqQBTJN8wKUCNAIJT+UhePDcfXegrJwlc4bYPWu5S57L17h4vY2vcPiCoP00Sj2XuMKp9htDH0lRZfQLDc9VFNBu4pGcOltfBnPMGsD/n4XwST6rHwZY3MEhmTsK064HvhRVmxO3Vfp0Ht9aLfPWGyVwHkVG7/PKRPl+/sM1val4HKmnVoa3ir5VfUfYcRnplYH/8DR2A53wqfhs/C51Y+15r46u6SjrDEfjO5u7S4Jg39g6wVLHIYal2btjJa16zig4i8mIzmOs+t5MoP59IAFVfIQDtSz1rpCCNKu/6zk/z6YiUKT4wqCnWfTA7FBW5lwp/eaUPlWfsE7EVmbHig4A/RCt9IZxhpE40bQQBFzpVZutz06nyVpyMfKBBu402aQE+vS07b3nqFfJFfqS1sv4dx4AZsDC3weqQllIOPMN3IBr4VSNKidD6YS87z7faM8n2Wdzc0SL/gXgR82+azKm9Ey5xPBx+O+x2gWSViLzUaGUN7d0vQoBFShI1+hq88JR04F3I4RqM3G9vqZEDdbY4tbNJoHL7vk64Rl+tzn1MetXd+iyWyo2AlXbqo7nFJUcFL2JkENd+Mmb1La5E1K0L+QVjATfa3N1AMl0k7XSdr0r/LcyF4Dl9WfGuRC5HVHx/9pFhmt",
  "UHbyUKQNlJK/pIyWAR2M5pO/5Z6sMrgjf+nrPFPpBv/pxMA6lGyO6qqhL2wV1AAXg7oFY4GcB90tHIuQ+m87CLPWUvg4VW6x0DiWZdj4scxZUgUtWBMYvurA4KF5KxUANo6XIwA+WqhgJpxKfl1P4VSaEEddDua/pRGmSMGVGZ8G/ZLy7vFgfwPpJmoVZBf+sbOlmYwLm8mY4kULh2YYVVaCana/adbdn1W+KVjC826FfRn0L+ttSmFa9h5VBt/06E49qbWSnlWdvrisPl0Isz0oJk8/rqZ/mT8T9YQN0hSUIEE9PwZjuPJoKWrOrsaihrYeu8IZ7pJDH8J9Bn0foDBwE7qWdDPHq2muc/USveOrQzzOC1O31VZTE/uG9fyH6V5VEtVO2Xrqgt9MzJJ6kH1qs/I7YOqiufTZt4ximKC6dIeSre1P0beWvzd6MC870wWsiFUbZhIKV0joqYLOmjkhZxjO5y6jcj4ofspsVeDZqlCzIfSZ2xzTe9I/tRTwlYCrmgDlKryeEnEqLtlKz8nyc8xJ0tsmSTI3RYNZscviksDxC5N4k+XB8oyJQu8W7XwUT4kvwKRO1CRNKMaKGZablYQ/Zm2Zr4DerP+MWjKRmRLMBvYSbAkcd/01UGEQ3sgm8Slq+XrSgrWMRvRMFn3HD2flec2K0M1al+CC1tfr+26GA9/QZblePTdyQtOZOZMSZSAJdwKTTKYfo8LvMPqb08Gtz3bTy25/2mJ1P0+wnyc1/Rytr68RdZDhWQtBMYqQoFsYLZjxunQRBDim0RgyEqUU+AuLIm7sQKKmuJ1ndqLL67HLWN2GJY+ACuKdvL/Ha1kyiDfw/DaMNBxz1MxFIuRMZWIb5BnDWjxdHRmZ+It+SDiojVmw6eU6xZUskAx/Tq98D8PTNkjjd5/AUmRybr96ZpHiaG8UQkxPsHOI1ajltybRp43bZJCPOt53u1uzT4GPSgcUiLP19VbSRVWJ+mAUE6F6FUKcPicdDlE7pbxF9UWBo3onrGI/3WIVG9rnl0tTB0C5D/Uf3al8qb612ItbgtWE9f1BzfG3KKbC3/bL7XJyQpUBslb/megIimCsrQ8N9n4svwtavQ0NxODIGMNX6YVovmxQO9vFhJlee6tJvR4baJBNrT5aEtw1q4wrI0JY7VsQOultDe3fKMpGLHeF+g+RbHAJIJbuyMlztV4b3N9b/suu8wwS+uh1dDktecB77VEcjfMRriP+bTNH3d/j2ora6TWtsL9xWYIyKQGeY0wuU9KLRixBtjCR18Coug6IfWoSIcdub+WadDZ966VMzGN+k9PmYEu8qqBxIMzLJMrQv4Y+hfg603QgSgeJVVgwJmFV8pEWNuQLEtVfgaRF/Uiyttc95UlFL/yJvk8gMPWCxJUCH4oc4dzV1PbzUZK5ElPT50iw/vOyDlDBtP6Bed8sGYrubkeYGGxp7r5wCn/i3ClmeAbbzGeP7l3vaqcB5XW5R58Ww8GLAzway+IRejpBqsJUn7DLe2UovhpsFpWHh3jgmFxnUZVXu6JS4yHYxctZbQbICdKeYz28HRLMUUdxr+ccysQqvI6KBIUgiWZ0yIXnI0QeT7OdZlNWMuV4u94ggAo3FfDRXQaroecP0nwjxVMN/KMfDTCWS1kHWJEouMNx/Kmzra29zA6Zbspv4YKT7Kr2wMNSVDGxbebYNK7WCDN9qg4PsLfEl+aXB8GnIyMHOqK+42vUdsoROQSLi3RUWbqh4ySow3MeGJYfPPuggytsL2bf5URBQnRsHs46pHUyZ1pfO42fHb5aeEcR+ruRlIg5/2gaY9oKw+SXCdBd6jFU9FVJyiuhQ/Wu/0cf6rpGR+wYMx8xAQWTUcmfyaVRVdv+/kWJ2ry5uzHHiaYrNRPd9cW8GBl2JXgDQY23GJl63fsp7aMHSNBIQ+86Lug78a+rhOnpGD9ZR/iFOoQtNMctoQLxDvXGF3rz5Db6DMOH4Ig3ZNMbrtFAH/PCKJN7GWa6",
  "YFufjuI4z0hqazBrQ+7ovUz25XjTe//mFHQwPTiHPDhwiSO1J6AajJTJnOzTZGiA6tHpkiWHC0xTb6u0lGec2KhKsnaGkyGHDhj33kf5CCyMAqwLaAOlW95vBZty+9vtra2gs7X4X2bZrxhUs7wpjzMBFWjQu3DTucQusT4bPS2m/EHe81mwIbWBfR3xHDku1Ae5cIEPSZM1nI+0XC7JVKq8kPsZsblmrjiGAnQM7mQZNoO33UbzqfE0qWdJ2s6VDHvZn+83Oi7q/AZu5z1+yAbEe+QGKH6XMS7KCKnqZKLhPLuyAKkvlrvamyrnZmF3Y1zX9CORT+q3YMwW/clIaCJyLbymxQNnTpP0/UXtcX0Uw7DUjsZpMRiOQSdxYHqP5ilSFQyKyHt5mQ7i/S1v+3vvW/z/y0264LW2diRUOGh7jHF2iU8leRHCTou1CKY9vAbNbOTiFhmF8rpOTlMI0VVvNMA096ugEWLvATL8+YvnKnjg17JQeghzJD/jAPgY8L8HiONxeoXikrtUJRFSWkWImxfoGMXHAkXrgKKG2bmAR/QESqg2PNBYCOzPStnQ8SAgPY8PPhwcHpy+4k1jR3/pgfpSOyoENkpoWITSfUYsifg3RRMgCwHO0+nn6K/YPr9/9Xrh/QCbe641LivswRUUSZ2gUBd1Lv93Qa3qhV5+K7DYqLHprRInWpkCpWIkyhRIkiYXr9alRExXAbwsiC1PsBbkySgvOX0f5rUz4AJXqstoyNvktNn5TkELuMeVknVkIdu4uDbEaF31h9nsXurEJLPgbkLrnASuoOaQbaazrOEQi88dO2PHVp1dgdk3Ll0U6Rf01F8dpe6HJG4ZRNYRwAtk3qnW/LmVooxAzRr/aE+SqzlZwD0RqydplsPGfvr3dx5OeBVU9h7LZYkFOqmuKBTIDjFDuFVeprMEQSZkH6TALNRhRD8mWDPeFyfxWMnzNuxPViuuIgpN9Z9Iy2lyM7GV/hQfOoT8b51UTLVeO7tOZjPYu/CL+Zq6ZLEzUb9JV8K3W9aOAhpT4cCmYr0r+q6SiyF9Hq7Ba91t0E2mjNNPqjLs9MWmfYVUh8WKHkIob9Py9XVOFeWf3VRZrmVHRM/wzaJ7Az076QPJ34IFzfq4VT/BA1VN4lrXv6PrqGyE/5fLxT36Ai7uZRTcDbTJGeOwbQh4ZXVr3xJf1O4rTUv7NiZuoSk7MaCZOVowTsAcfPWnusg993Wym26hl0ucLOvezPKFCFMy98QPY+JLpqqrnPX/iZ5dcT7V9ZTnRmX+3vLfjoqsyGwT0Q9KsZuPHxS7WaMOHFjqAIVwHjGsbsURQFu57NOS3eNu0x3vATtr2/uhmFI43wyjtedkYGkQGSJ3ZTZyjAxF9hOuokRLXonY1MM5v21gD4cbNnl4AXqezR2OrnmGIhh3X4R/H3fP7m46/s13fgjCHiNQNra3N3a+EzxriogkSqGO4laKsgLjURUCiVL3Qk+HE2HxEFP4SBcgDuBr6KFZOitm6C/u40cjpDW++EXdi9V07sCeOyXkfRPS2sdss+ui1vi8LBnxcCW+BsXW9VCpV++6r35Br1b5FZi2ATMiK6KEYiUxMS9kl/drbf+ykQ0DjCa48Vu0ZEAl8JLsW9EGA/Xy53UvV1znpv2UkwvW8200DqFjr8jxjpmR9Jm/HzjapQ7YRtGNRjeiR8+S6zhnBkhkg4hUA57VNeBdepV6YCVPcNlDExDwAzOFYZhjeuMgvSbCc/LUwO+bZBCn3n+mxYeiD3v4uUFc+FVFoctiJ96SWQSNbdWSYqA3fx6jdKRo3LNzFQEuFZydW7knxVQk8lprLeq1R+jJHuEG87dN3/wNMsloPnEXW2Q5r5P2aA3xR0bBXtwuptkoGeYtzPuJwijvGGwIpAOvo+KwGlwmZYkNLNVOEBjCDhOin1rOesenD58O3xDGXWcb8UbbaiexTnR6kipFJ2UlmLyk24r5GKm1+d//nN29+pTj1Br8cZJc",
  "5ikoPLNRcrlo9Tp4b5J+TP54nw6SYRLPF/csOe8xIm1r0Phs8O1mASN1pnKLni38cyKtJIbU9lUe9duMRewpKvrGL+BTPngi8+SZpYV9P5x2Sec1odz/Q9/4zww+k4AZYc7djToR4u+34uBJy3K4TFs5Wq8B4eknWsTGKdKz6Plnu40s9pEo2NyNnykaIC9+uY1a8xyP1j5Gfid+ubvVQ5KOCZggGLqNl7afPduy3VDx5u4W+nk+RhMp49zE4nibEjno/mKvtFnPpnY2F2/ZUZafxvG0pwFTnMsWV0pnC5O+uEHDMezezgfGwSaxXwQdPC/nY11avPH6evLyP8Zq4hLj5rAFQhcDRevkw208hp0s/gPBq6bmnKr0RNb4RIgnkXo1qoOTP1oXL5PJlZfNL7v+Jmz/oKbTCe847/q+R96/rg9bkzciUC7+W/SyG1DrEpAOG2AmXE07k2QwGMd7oq3NCcOL4lcOMvR/T4rH8N8EZGjoVQFTXPLXYHFRpiYlJJkLznl6dJcseEAxUlei4ZE1Ep3LOsXkNMa4wJy1kivYCid9aOia9564CWPYJeSp6DJip5feoUOPPcYo5icYwXsNmyzaOqU6YeOzvbXvC7iJh3RHyfxyHK9BE/oGox+2UHyzeuPyd9lUu5lYqqMIFOc+5VQiYA9YsK2WuVPMMBcQ7NenCObDGj7FSdxh/F3WgU0EAyLoh3OYOejur8X393qmD9C+NxN8P0YGX/scbVbjTqCIp5mjXU/ZeSPTcINbDoWvIwS3AMl/nVVi8x7dxVaqZKMbNb2uMw62d3C2kUje/v75wrBjpA47RjKlDFA0h0nUxB9hHlwXYK/RNq8cOTS32h57xQYJaSAR+aIcbU958kVhbK/izChFMTsE2Uv8mrycoiJP/SYiVFSNb8cbaDgj2+lPrCeZGA6yTwcJWUlo+OZoBOvI7eXh1A52QAI60pgOtGheqzyU8oEumbSqQRaQ9GAZyZctuCi2YaDT/hmaQoc6aFkm1mwGKpdjUmVVazZPS4ECIWbvsn0GYlwvAcYRR7Id/CmYWH4y2HhzjKhJcXw9iD53/HEKsjKkP6cFuiMu/ZCOC9Stz3E0t+6hGvpfYFp2/AMwozZ/AhtpnoNWivHBa2f+KQjpfyCvh39ucNrjshWo2GJeivVqAgrmqYf/Qe+u69HcL7tuy4G3eymYSEn+udP+ToBcA/eoA63LR3fvE8Qm8BjEsFF0e6wUPTtckLlZ71sdJbOs5MzEax55e/atN3yM+ihrUbN14bgEYCGyE5sRLtH6CTru8mpKgbTYAuflQiVagdBMskPKIYrmSAFarULfVXy/Fqun69yUQTTJGQSwl2mhh0JzA7VrYTexL0D3FRNcnm4/RtkG6GIiCJ9uf1/LzgCF8k85eY1P9Ub0j4R8Hu+JqBjEGql4L5N9ylI9ei9nma+uUzYm8a9pCvbSmwyRZH5O29t0pllMk4geOcaDyYa3E4fA/iHuhIosQXmi1UdV9hKJlHF2k19b21ZEAPeek+qiH8Hwhax233iG+4ZTVWN2aN3jpOTUTvMSk/CXH89jyihTS9JexR6IZroSGrAXEs8h3bnyAIiTCPdtvmhz/uN2IQjIap+XTom+4AsJ1VXzDmFERIzb0orvc/iJnM+saTERWn1Zi70RKLKxPdlQx4IdYGPl95hcWFgs6AIpQO2EvbrIJKvsAcNBHkd0aWBEj/zZNB7SMH+/4dMMCATsecw9QeHD6GG6Qi7mte2gd/GlkxLz8084pEDTmlPECOdD+L3Hy78QtsgEtn1q+Hv9N8UQltiPzTAmN1ntOJYUrebTvD+9FBF84+AqJoMjntNMfcjpKsb44FGpc6rqfhxlYWV/6cLaPdj2DtCDTam45dUhz/yrSDC4s0QZg9MCVBB7EPMEvfGOvOgJnkJ3u7SLg0UomLHPbcmPG43Gb9n0QHjTASXdeufAXpZOJNWscFrZ1DS9dhBGfJaC2YkGfFMbcVSPtxfl",
  "Zh58LMh3LTWYdr6VqCFo/wyEZRIh+ke1uaX+zMs9yTpOeYY0NPDpwfNKAylcgx4zbfuvNJ1Au97HcQ7//H7wkF58wFiLV7WXR/0uYjogPHZjVx5XW0qPeLDJoyqk2noa5zGFskp//kVtvU3n11DDZdzcxKPqaEtYFjmqTRNf4zgp2fb189FEUDe16OCo0qLXJmdVdRhl369rHzcdqy6deH+BDMGjpOffLcqHGSLqyaEsZvqyiCM6r7kEyzHGwOZDBPsYEcZjA9+9ForiXq7f2WoiBL5p+MJGhW3pl7P/wLXzUYa6/Hf8ecVssIHuW5OTTMZygZlaw9S3cdZvYG6+0e4HIfKrwPCpxyky1N9naAuEA2kseRv3Kf4Xq7MBBkpJz9VehrYv23f+ot58fvxUn9bKMc/Dt85fKUp2Xfbepj0UbHW/FgNlSnmyttnEMSFTojzqNp7H0BN/YBmVx6EcDtOaBAeVO9QKVjk3rHpDbkPFo4HnAcpCCqduIot6hALuhQEOnrbsKHQn/MkawpKnkZOuQHOkIAVjftluiWvMwxSvHsGMIrCRrxyRy5/9vVUEgc50tvJiCjq42tOPqkMy69lCSaGiHENF2Y9RJYLKc7gnkukI9yg7mnnWHmHWokJwnGM6G6KWW4c9Qa1NfcUBWn15KFcg4A8NrYpTeMqJrYoeGFml0DlIWpFPnFzhdAY/YVgIMMwzDHrJYtyM9cm/5nPBzDTy2GlpLaR21gU3dakyzTlgpXKiqaY1pr6pUR6j261yxhI1HLCkAltQWHmOek6gCKNjwPeY9CSy2ONYseLcN4FiN939m5oMMnXmdqODwwpMmAyCEP8l0RrczawZ9/cxc4I8LERPU6dox9ZN+2bZ/OEieX2R+olzCA8MmkPynjx+SOgsR4NjPPhJNB3QkbrER0lwCOF7UfjeIOFoADuniJ/RD+Pc5QQKOdxbzJxEnu1AnXkVzEiPW53yzd6Y0Dy5sWc/fcOHGGrhq58WHRIN0OQr1/+kjcEsfBhtC4J/JGeTNpg8g3MNo7wNsmC1KJi4aAaTNoYUItvJfL/J1WHzxXD5Mt2NNGoCqy4aYFDd4yXTjtUMdkUuHhTkeZJjs4OvkEUmN9vKbOGwuANzQPJ4EY+zuDTelWOsLxn27/7sqOPfjJe9+d+ETNPrbDJ/lNzrPV6e3MJkRWbfmOC+EXzh/Fg2K9R8wJOfcujuo7sxJiqLJJ2UzvDGvYdOjwosxNIZEv3JKVI6ixsQJDmh8s8TfRKnp4yc9Ny48vh3uLBY7K0S/07ePG5gqZXjj+I+bbHCHoS/cziZ7ZwJwudBCB2rr6PCGdjhxYURWsgnyVzYwd6jtv7VLcJ/RRpmZwaqC8JPGu2GHdTB8pzFZ0tyFomAyNXFtaX5/etXi6oLaNzHuGxyMHOsGZsZ5WI3EeWrgE6TDtInlK9PCUU1NZamq1UW9pEBH5qTB+lah2kuD8Gnj0L4Cov3UAAr6j4VfcoN3/mOIhkNt3vjV8qLVn8d6GtQ7jRNp3ZU/8JECJZ81Q/+XF6XNV+nPcwN31jjd146pEVbfMjmiHzpN5+IVyz03p38FDp+sId+XMMEZVdc7UdpPzh9C6ZuEmnBko/SjsD3MAqrvunQhtJuRtO86fa/Ym9R/lKyNh/d/dzqCypK837QX0IV+JANol8iAHx01zdsfBK4JYcv/pPDVt9mvfQr20rfsPbVbiG4GPc/GB4Es40QlFLfIvqE/SGcuGHM5eQ4f//gupiKDUPjArvAqOhj+KvEYXJSUOjRYSRH5n5mubLBrH3mQQy0aXswB/KonHx7RaE2GKxKIR34Uq6YTj6r+ooR03gIZgvpGemL8aAH0oBtHifFR11ko+ELE2Vyc/bHe+OL+q2xMwl1+/DIq6l9NdKqp69+QQvdmZBcKW/1d/q02XyDCZemL2BZiJhpgxgK6i/w/bAsjMQArZ7B2RAZkibhy6ldEJYfKbkL1CuU3rgbGJ6VL17b5sABFwrq",
  "ZYsVK71qD/Ydm3+VVHi4EMDWfFCP2GsafTNPD0rqmtVvdNgW2J3PV5xuNMeK2HvvElPT/f3jSogYu4PIHlTZJwVYe82aD7qEFgi4iATRpGUNmn11dsBQyVk3uL+fTVuYFjNILyl8u8Z7RzqhH2LAatTAMiKvOKd+iarE7g7iCmbvmAkK77NmJ7ZmC7GHylGoSdqSsO4Khrcg+JtLJ/76ehmjEq9boe5Bc6ZJPE7HkRvifl3JPvHWkRAAKTx1jV8FJf50ewuBMuiV7+SVCOeiUlEO0KlASaceSmQBc2TZYLIKMgmkpASVoINZt5hdiqplNAlJrYCuTq4xMaWPwM8UnM9BldeIoXPdRpQNldKiEio4OA4dHHQghcEwDLW8TrtHkvNRxX41VbQ2D9vxZyshsbkSE0HipaCfONjQGRkDklDrxWeSrl9bz3TCOMGUxpwBZkwSqXMjGkwQrEbWYK6JIXH+Ql3uVAGxlGAAmpmj+ITyq8MaGV6FGWpF81arz3uKJrDArDcQqneLCkVnxIKVlhWO4H7p7tKTeheV+M11Oq3FnkWUGpcJC23xKTumX+x8h44dbxJ94n2G8IFF0KOrXAKacdeO58xJnCX/jjs7W7NPZTjj+gaq2vBbNmDvKCbTDonrHd124tyQGVz7DZIE53yEUgz9CnOpggw/nUSgUJlIZGzVw9qsGsYwbPVo2qzLVfhvVb4kOk+UwofHtVl8BYqKX8YZxGOGo9ce42zrZMsKILdULpVYVXebqz6lyyBGBsnca4HIxoWUgXITrADu/hJo6kbSSPjpC+L0jt6G4eIqerrVmNKYXqdhpEMMFG9j8tUgGuZ4ONyAwJygtLHQl525JF7O6lRqgGVeYtvBqs3TdPwAFjIXLaKYEQTS99uVk82HPT9Ib6dcw9MvrYH+wfkHElgqE+bK7efej5ivVnt8eoFR9yvFGpgI2Z8Qa8LxUxpT/iD0jiraP/7bGVS8dH9PpLd/UlI9dfkN/kIRdWLmrXf6/sg7xL3Iey4BBg9qtrs6kH0gSyim/f/20vz/F+L/sYU46J6d+eKeDX2F99Lx6JJHzIzXGbJIYUIW4/q8JbSnwD8Pz3zZet1n5aLek7zWh5iQv/E5q06pArSHYl6UqpCLoENqQChxrpqGHFyDccGVYD5QPHfr4GteC53jxTiZg92GxzwZYkfxU6Tfug99LCa447tpqfSGaFpEYyhL3HX84/w8LECQhaMaOUaO5jEhz+eGUiLf/yo1h/BRPUo4gR189GR70UAWAJfK6wKvycL4Mg2GwPAbNJi0IMwjhZHcOhuGt+eBhZSs2zBciNJBj4DSMawCJt9+CYnJ8lb/jAjdMj61fUQNK/UR/agVHqblqInJsPf8VM8X/8k1IgMWedprn6my572ev+EHHZ80jO32ztbWE39REj0X4ax7thUSK4lmqZ2Scpad9c/v7+/GjIrrh1xrR89Bai/2HUd1lEwOYY9lw2bo2zlTHlo6X4XTg/q+9wEMRq/IUeduSSbXDNFNriiDP7AiZImQiEFgQQxk0dxK/iJwJ9s8a4NIydFTOb+KpnniRFyoi2TNkucyQtrILFlNOLR8ovCSuo4vk/p5En+O+6SLWDNl2sbUoLbc+tIF1awBjKoqgLxKvFVf9iK3N1tEsDlDUIBonmSN7Cm36XyQ+ZrqBYYwU62gW1+4v1utGSeY7Tnj1NJG8hZ0e9hvn6u3452alzvb+NdiT2FmD0zrKSe3KgTBhlDvB04xV7PRlUeTRpOHg7nk45+qj6erf0qr+kdimVmOEEyQ3seZbpyj9RV643si53ngJJvQi0tzbCLpYf8jA/z9U8mziFxk2YcoVDpxk5LGBgNUbNDT9Pr11qH3gaDajPPBUa9I/slrySNWttL7+8pvBoKR/HR7XM5Y3nahLAbhiWzZyb5ljhNkpffbnFEBRT6yCsr/PNVSEr8Am5oxoqDS25gJq4nP6qsBUTG55YC0Fe1ULG8OJ8k4GXkZKRkG",
  "Qod4DxOtYbU9wn+dWps69BdlejvX5OhqBjuH3hjoEJrIVP7yz3uN3lh0kQq2UTEpJoL4+memFxq85elFnti6yfXBnRgmsfqtPEEJ1Y4XtCWx0gpyJ4CNN81Sho8khMdcnTc58wbb9YnnDf5JnZraRxXlvMyvXqwIjk6w9n9OAlt7D1iTSo2vlYSfQcaiiu8KQ7m61J6UMm1Yj5v/eyKuwn4BJnScZfAmFKU2VHkypVRLzMGOQFcbvxkQnD5izXEz5ahVYYLkbTZPFIm6L0aJSAQ51T4dpfMcjCDE/sFKnFPbEjMqwUtdUzFaZ2+O5VfrtyO2jgP/IYlTZbXGspgIFJRT5WsdL1Na78r1Mok+/YNNMGQD7/pb5E7u+ts7pfHQBXmHqnQr3YQpHGURLMksIa+IPqBAHJRQekqmOEyxSZ8ITeum7co97zUILAfKiHE7FZWbZ+fDhN4D90b4NY9ORlB15ugCuEVa99ydsnaGzajgwhtiM3lA2h61+WNxFamPZ/BedVYkKKH+4cGPBz97v786PH3z4ZX3/reD9wfvDn70jt78evTuld+ubs1/VpjuPsc1T9sAGfiSG6OMKrHs14grpZRqro+B53E89fVD6pmFcgFIvXbkZyXHE0WqtUxMUhOSD5M4tTzFUnFbNjko7H5BjfAdJKMkpwAMCj3QnCvKO4E4Eh0PM5OuhKGezCyCL9/UzMd4MYAxm1IEj9TIALl8Tkdi3HJ0eLMCy+oYDXUu0d8PpZrPopjwqQBqGAf8Ecm+2lf5PW3qCmrrKELfzCRBxMZNdDkKsFhLbUdIRZ/OAwxQiDAqRPpSa9i4vzQtt6/Rst9Zqw5bKQNUK/L51mti0HWljL6xVPAP0susfUXvIuGPDc42B+Jg3MRPrxVSJ6idKIy/OcGZq8WHz+iZwOC7EWPkYL4g0ngSiHLdqwRfOUCQFZy39IvKtaGBCn35/2PvTdfbRrK0wf91FTDapSTTIESAO12UHlnKLNupLLtLLld32eoUKEIkLG7JTWlLvIT5M9/vme9C5qa+S5jznlgQAYCSnJnVPUs/maZIIPY4ceLsZ1++kBU3SXxzxXAtXq/iVTRXBJSmKWQ8ZgQOZrjXiwrg4So6iW6yTOHRf3q7/1EM9eP+4ON+/HH/TvzCiKQ1cG61D7+hjmxDkU20KFVgGlV2xQZzvFH+skwEpcu3mw5DzdiNC5gnID1rLIO4ocuK8x/bg8asdkWYeAQAnhV2+IBEWywBB7MvBEV+UwiLJryLYPgFKKUQCiG+ZCShEY+1hUw2qJvTd04S81R1qZO+lb1NRLgQ0aT5uWBF6NgbC2IWEhH9ddZooGxjrjC1U8Z17yQNk8raqAPEps/VKD9z0YUrzOXU4sFF8PBCpdszn8qIsylCdwgpXXvZUsKnZStw+kUWNH6Xy68Bu46/IqEC54uBxDvLJ70QhL20LdFy8cz10lWHVQS30NbSIgwpTPdgxFpK8zKwTZwnHKA9R1tgGTkcpDNKGTHAhGWHjFGux6AJLIDNTYRdZ48WeWtc0+1wH57PJnaWbJRSQhmJ1Li3h/P/JrA0oAJEysSpmso+OD9CIiu8IedEWM+cs6hP1FlYRXB6iVBuok9JX/DgPnQXizFblMzX/THA5JOICZVwBMtVRGs4IhIwKiu5jTmMHYqx30oznXzH4XVXESKpDiMYdv5OHNNfZpPZwtH0RqkZSs6gEIHdRBm8xam2Llf+DRqI5vNfo3hgKfMU49jR52lOzZHv+PTXqj0Ys76aEjW006YkGe7oPFHVfk3HbMryUMf3TV33/tvm/i65fje73qGpvl4halxh9+LlvZTTzc2NLCa45qKU1Y8b44gvl+JBine7RinePjxMUc6fxqvfMM7vqfX+bMdqXsmXO0aqXt87VFWI1/MrhllAPcsLxP0zoxNCL5JUdwsHD+FPZuB4lIG63wfb1XWY8jStoJB37UB6Iv0W8PEHS79s37Ss1hWhkeldJioNv2ThG71j",
  "kRo/MXh+en5i/NL6ZMSfs7XH51JH2vdGQkdaIBhJIxBKDWt8+dPT2z4rT6e+DHAGvSDHGzp0ZSA/pnn2kbtupFXCF18l74SKOkJIhYckl67UKHI2bpl17cj5QQQEFVtyExlBKQSnnk1WJm2ofxcbz4LEerkM9mmCrkKj1IIMcZm09pueULFeuWVvAjPNH0t9b1N+vtFucH3tUD3q9XOWz760aSo/7++wih7EY7aIHtH/ab6CXaXXc1H4kM2nk9l6KXMDniV9qGLRiJ0zUKQOeMEJKksjb7Sj4u4uYZeiOp0SIfN1HRZU8UYyvabSqdhO8XgjdBXle3JtcuKDcUmlD07NJ7fSDF9J1PONC4F2+cFck7PSrWpMwX25IEuKsA++jGAVrk9Dao1t24jH8pwcshF8wgHDV97l1bDL3/yBsIZfeurMd9NnGg9st2Xvc4lNUURrRG5TdyuZRCMP6jqlBp2jaI6MGq5KCkJbAVhervuTZCVjBACk+zn7/OcKyi8FWANvOL553OhgeFe90tA75ZW++CCQ2dPb0617fuENy4fC1sKKxH3Tu4Wet3sr9erdjdKwi8IeK8HpqVCTy4esk6aH/Fc8kzE0YTjNGHfYOxjKjnSc3hez2TgmrsaDVpmq449MPO2xwpWe8V/ZDdSi9Ah/5JOJeDLRT76qW6V4607U6cKTc1dXLd3Cxrp7RYsoDLDLcv78RBgKwIn2l5V8Apu8ssoCzY+kfTHNke518Yht58oAZrYvSXvHT6t3YXQiKjGxWVbmJ6JtYflTljYo/EyY1HDrOFlp4/hlNQ7DSlGHrS4fN7WiWUjlC+2DUsOIrRDL7ml9QfcvrHAobVIVgihJZVIhArYz/ZVpSoupdCn8sAuZLB8VM39KqDEE+IDv9NevgCFJIXZvFbODYxCpc2EyQPyCv8m3mkfAKIfZh6qO5DP08QPFTo8l6W7NXNLJeCspZuu1ok/pvSZVzQJbD6QKvcUfu6rGf7eKgqNiIIvUTxXM2BM0nHwrfuh3TMLJV/xdvzFIOfneeKJLMUkn3/N39Wa7ff4D3aZPqp77Yzz9zBhXEuCmQ/twl/dIcYYs3AM3yGRF2P3UVh/MhfI2SZOzJ6Wh8kEZIpnRMJ/MaCSSGalY9W9WvVvDPan7AWMfygdLeW+JjKDwWxLuaS5mOEmQplvIi5xrXcNZrFeYDEpEUygVr5MpLmJoxmV0Sxn5xGhs+pkTjiSp3AlyqkjkwJHh2ah/UZY9VFHQdmBFoC4agmxvvVxPnWiR2mPAdVvCCZEE5x41x7OV8xiI9OP21GWCUmva4DOkAykNQ+RrgUOaLETTnKiZKxdNe4pjKy5jKoJDfpgyzCM4z7meg87AIhOVinvbTGjEhYcsnUry+6GXbRjjNEUcCl/syEDqraig7PfcO8NfCQYynsB9s10hEKZzE12v1rIXPFVTosUQX5H6Rsy3aLT28k5ZNyotgll0LONDal0Rl+R1kRElGar2qOQUzrDYaXjIYubn3ntlLVw4Kar8CVasMi/Pu2h57bzgGBOe+5K9XYR7bX+RxFd89kSFxw9h/9rw/jNry6maSmM9VVWOwFTsjwBV6H4YqHEsP0eLb0TKnCXdHSuqupTtopSZxEcEGrSPVhYm1CmRgayojWuah3u+9SbT3q3LKKqS7oBaTHZAHC7W81RCiAMw/czRr5W6FWhKjm3NaR7EWeOk90TWRYPLiEBKmIPv6+AlXGMRI1ZSKpjfc6L+EumD9WIppHAT9TFrzpWlFbJqmjxOnYhWvjv3aEujKVEyPBuRKPPTGhc1jBMhOJcJ0NDCmvW8pVdnRz84tUZZzEdmt7bXVkZxYO3r+npFp4RqLq/UaOxzrdInqwNujfg6AlDRGsTTxLRHFIUuOeXGnBD5bCHTi41ZoMEDBnxxu8lymkC2IbdYTFYM4lqlh5Km+HvFjm7yzDK6TdT2iXtV5CObEPwtEnN6i/UUXKLCAPD8FgFLZaGEmQ7nx+P90cx6",
  "JUCkb4Q4pTZS1KU2/dxj91kxmQFCTNA4qKUYIHLNQfkcLuEsZ8uEBTp6bGLkXByrqkWsosyaxkq8m7Bap+HP5p9vFsLlnd8bB/aadWur2b6wdclC5JDYvQHSZ8O+mVAcDNPSLTz30gTVH3SF65i1S7wXAKohs8k2NBNmubYQYwxtPe1Yil7pUsP9t5wnnKHSqM5gga3nK4BtCvQ4GNaGrFOBD8SUNUZYIvMc08pr72U1cLobjoAhHA6Yu4widZrleGbIjiHW682LM8RcRRInwltxNNELO5TZzXDkofaRMEkMshKcmUdjPo4+M1SZHSmwAg7ipIVGWg7Di9tsx2LGpWc00F5/alNGt5fRlKbLIaeFVmtPaHt0xnR9i+ng2zpHujrsQgagnubyzUGyKEalU6OPYH4HtxbPSJqox7mDdlrRDTHPuJ1nyA5BFvygc7eby2CkvcMMacdp7tPZCslumG6Sa6HiI4r5ENrtCgrBcz6JHPE0xZh6XVlZ37U+USEfT5hFicnIdMe4Htb6Gye6kze2XHXd573EFVM1+6nDUKaWsKhkkofafW8Uy5QUSGkhY6ZGQjKc3VyFwNPlEjWvI3PIVJzp47e53VRT0zdC6Tq+JJzBNJzzvbiqyoBNQaTJXTAzDHTtyC38Q6AKkCNiNmrXvjkR4zkjGPwGZmp0gZdpDLwZ1vyPd5NzXu7qMzE31T1781Zrjs0t1zGcrdUSO7Kf3XOLQOT1tJayYP/ZnDGN+U9rltKBct1OtEo83fi3khzckx1ryKl89UqIuYN6kHEfdVvFk7cPk2MoKd4Sx7JCALoIIRkWRFGsqQ0FJZibIhLlzHbzUwIxmJyS0GSnzfJ+qW3KbA6fSAWjzECIfTnfbr0NoUtFTbkSsiTIdgW6/EGDteiTltAguIieUvSJqi6t5bvSvxDEyY/HzjNnLABeDCG9c41bSbWQhtnoOm85a2X6hJqTdIC6QDJ1RTWrjFNKkyyU3W0awWE6K0Ve7CUqjMOqF/mvJQ6cspQ58k+RG0dKUJbymejrUH0Rb7vJoYwDc3cX+5PPJzImDMtGx1zzX6PSslQu392V9uWi3yl42E+EPRXeH7ryrcuJ8pDb7HbrDUTs5stLiHOR9Ntb85NPg+V6yL/n3ElJCb500sfltx8Hzz76+8NJ2Yx19CzwOIrXraqg0yz1MUT5tFeyBWmH6qfOuPhx+ezpPjIjPrv4A8xr6O/T23mpvPXhMLi98Fa0Lss5RsOhZkoIzCi+uaw6c5Ea05sYknixHf3etFT2Rr0xBFC9/pS96fpTn/God9Mb7e1tph9G53t7H1xxMZ4JdticyeEHLvOsNMrEhNnb63P0GKp46D4visoCpVz5nK7P5wPLLa9vGP28VBc9J4LqI74YbeHe3pMPrs3sq9NrD05njlzwzgvjpH6xax9tPdxKlyqoTC6CGwrMrl3kJFMx7tZjKE9937/yCSV49OVGaDHfsv4yEcEroV+k77bCkaoq8yWuTPjESkW3YwDTmQrZ1c8MQ7fylf0bJltKmTfsYU4TbCwgGvN6s2Lw+HB+zjFfTnu0baLwCTKgStLmpK+y/U0HGMNb/5qDBY3Kz0/29kozbpD/9N6VLgb9fYSuOvHhNXdIM+wFFzL+N9eFaRLP5qh3cCR9/LJSXisDrJGJkEZR9k6lVBEd0nk2oAzzwzk5i1clfB9ijqfnZamDfusdsQb6Pl0vsm9VCDcQZB4d9FQYsUN30BfxIqUz83ooFP9vYZzAc8Bvq8YJOFbNhksMqa48orqEzTm1KnIzyLVGSErpBKN3WSpqL+wAWTtjdwnnIk5PBjJLdKizyos7EF36Op7v8/Uj9bkf1OzP3fJzBFfblEY6Aio9JsSTDVu1XsZCz3apqn8aEE15DuRboE5MrjKok7BCqmL8Mzt1yqWSluKczxP0H3hZKR9VJZT55GGa7lRhyTFjySljScAKYzqBCu/uRhrJlSZTeURSoEzf1rr1clccpRKdJZyD",
  "NyuBaouKN7q18vlzdUeY0HqlYPTGGwJGn94OnwV8F9xsL4yYSFB8pqDElLq021smY+aU6dZg+d61sBFmYfnWU1eyTqE48dRFzNHI5J2cvi57UFDoS/+nFS59deUnvZLMaBgf+uuFMLdSV+eHaqUTVa7Ob2vhdj8Rl+eHKjCElar5weJ/KUUqrW8mvMCXz5X++FoeRfykX+I4ok5ZHdK5PKMJR9B7ZDAKmHa8qLZyJjfJUruZcc5LO1HlY0LDsW7ZzGi8K1CcnNG5iEn/pITUqrE+Zf318nO5fGs/QLw6LzYw4T3o4Ufw5SuhrVEYwNDZJFpncwH+mHB52tV8uN0XCRqsx3LABKjPY5+4hKLobrxrg9k0lvlbE5npgffbivdnDbZ0zT56ZY77p+4zqfZJ8qtgL8JFfhHc3Ub2nLRSKZF0wEPn0YBzPOtHnCE1RdhbKLP0GVpKwtkzIqDRfSvDp0UHvaBaPZz6xAqOSu7ReBRNBoTTRJpUIUxZQA46jUT4S5GKgSPOcmQ68DtTgCrxpJMYr3233KVmm7rVi7NYwrAIS6Dak804pae30faPZd95HQ0YgUj3GCO4rTNfJLMFC9BYAD2B/Hw5u/Yvyl3Vywu4WXJT2R58h1cJiTTpPNX0axFWAV5iI3FrQtB6SXhdRi/l0U6k9G3MQq6RCF9A/XrxQWNvTy3cX4014gwE/WQkXE4azpzQqMKXV7PrNcsLWHnBE5XhHIirH9C5j2C/7RF6TPRNpL4hHEbFTftEmmCpDekCAVPLieGUHAkD9DEHj5aWhjp3k6OSNQm/DBGUjI3K6cbGCFZ7eys9gtWOEbxUfsA0AWj4kmsYtYyV4FZogZQt9yCVHXB8WupkqpKur5B03c7nd10Rrt+Zh7AKPPhTog4UJ/ruPr3lNOaT6Be6+MRXurkIsD0g5j/qg0PQcdBrVw/dUeICRhv0dZLAom8846jcnPaTyWDELiVQEolQBD2rj9QwyvGiuGyTKd3h/I39kYiEgNENYSZOAe5fEtMpIe9QkWsxPVUPuygNwDv8EIsvzM+ANLm7ezKVVVR0zPdjOQadfgZt3d0R9znG1xl/nfWiJ+l4/hUR9d0w6FarLvGo9nonZhTMNHMgL8SLEgfmShcjLVT7LpSFzMzoirlOn+j0t/km6s16QRNTDgFtlJcRXNa9n0rpIgt/3ur38ub8G8QntoSSNlewgDWazcnRq9N/d45ffnf8Q+XN3945d8QUEglDn3RSX00hAHPN3O3zntHVxQMmvdKf+vuto7DBW6kNhZe4eSks4p/dg291cFtR/entv8UlVwKD60099x0TlwpbzUW26miaicIifIy08EgVFxFd4F4pbRhSLZHyyfIfDMu1a5b1Y0Ih75iOEAjgFSOAk+Qymke7wwxyBXHnLSUZ8lAYs0eNBgjtbaqY3Hd+iOkyXEOJ+4PW0+8aVarRVCNLn+wYHdjc5+t8/B/DAUSY7l4iD1pRTrKkMhjTZTU7JBJlFcukAAacRsn4syNkoW/Wq64zia6XyQQqtfX1euyEAXxn/v7qBZqQDldwSWVX1qe3OOhbvE5F55JKXyHXO/tBrtLI5/0CD92nt4PtH+71FH16O98+fpvCZhDIQ3qsAVGDNiw+QFk8fEp2WNiLQ3AsA78wSNIcBZemA+T3D5hkWbJq0XAPzuSU2pV38LqCQcuN5Qm4O8z+RYl5Uda5Nied+1XnLmx1GjR+iQVS/3fBkCpiCtfsOqWyyjZ6YSs41xsLczgig1333HNfzMbxiK9vGZrCLW+/enS172vOMeTNTEapUeZpuV3nkAsVuY4RfbPkU63AhUixT0j8LWhAcWrH/qXo+/DwtyOU5lELsZ+FoQnP4IRImEE03zl4SYepscifvxty04SWwrMWobVzULqQHpd+8rsMDTFnhHe7AZcPn+EdfiPiKm84ZwJO6C4WCLFaB0KEjdBbTp/BLwjc2opdJnS9pvV2z5UdZ6G7x4Ko+JlrxQNmjZ7l",
  "UjMUiZRoqUQJnTErNwjEax8WOIUM73MKyWGsk2TOcjMdjYd5hnmKpCTf0JcnFFf8b7i2T062znfK0gP2YTsDY8hCmfOYZhZVcSb7UXKtOcPDNPUoTWG8ViaUyXUizuqhAkTV/q8GQxsxs2RRYWbxowjJ7oyEztdaJIxfH+OWwxITFqAcvKCv41zs0F2+McRUGLSrdBqYqwDvCCnDJlta9eluc0FEC1xlLjnVHGTpk96TJwp29/bSvrQAEqK/HyHyk/a6QhSiDs6Hob/yhj4kJpB5j6T7xjdSRERXXk9TqOffeJvy4Ulc2nj6GXHjcEaASBVpreQ1LzRHVFrntKKu+sguWlL20ENl4yt9P+T9asZYHJXKmfNtAABSqrm73Lvy57uPNAz0I3t+0xxoQyP5RO44Q3K0KymPTbSDypKygNF6vFZJQ7wb2GHfmClDh72iFfNOe0OlpmDNhVomyQ56J6nsnxnfxYxQYel0Xz39lrjgcrcKNlKs69wOXPn0lhbixOYoMjk5TrcCKxFu04miMhIWxZwZU/DVrpj7LqaQS2XJEjrsu5z3UdkAhycTxWcf9U6EuCp7U3RPDvhhIaLu7rgtnv9IcJ2/DRis9YA/9Q4+qbH0PkkReq93VJaSi7e95ax04qmF8Tbq6le+LMaVK70gnot9EFiqXKStrB8FBpreE3oTfUUwS8xaurdKoaXVc0e71HMX2+dXpTINp0BSzLJ316NzRRsshcO8Lj17Zfb2SoReqmUG3uK25P5ZTSk58w4kUj6kgXU/aArKM8kWQwNrDa28t6cGoZQ5Q32ScGSKZdw04HGiJNyntm7mpAfnKWOIBPhazssV2Z+KjuRbnFR/nLCPoXeS6uifnzzkO5dJvGqkXcV2bpVuTOCxfZ0RFedKLi11N5/NS4DQyzUy0+Y9ycTq7/AkO8WFIW6UnBvZSSEKYiD7BFeiVVeeAA8HtqsPxrYsVvQkI6OS7nKTZMqsK8fk0vIN4S/xXB2jW3EbdU+E284JOhB3i2BZyh7zB92Nz3/lOJT4M3vsUhDq5k+gZwA13EzSX8pxSB49eA3Jr8pf7ah37214K3/iRHQzV6MnYBJuOwI4RWepsIHepD9kh93bLZb2yDca3tt7Yv1+/KoLs2UhRFIb8EPp1KNDzboYgzbRLjS8L8l0fzUbRJ9NF5qjd8cvlQ+N7/tHUEe+3W7L3VxVzsdd5Hvzlk7wzxo0P/WMG+xE3XrHvYNjJkjUOds/Ma+25/8elyx54KkUeOS9d7rSuAwWZdTyNVNaSln5TEpRlKPB09tP2z9eeCp39gtidDiMDlvOr5y/H7letCp730cl5Q/0Cf5An/L+QKfSH0iLj8ezUlS+5Ww3vddj6Bu1DowTax76lzOln0kOJZl2mKYWi5/1Lv7wBzmwtgy1Gmuao0tjTwBJwECHh9XtH/+AB6IZPswrtjzCmuqbVNySL4Jjh5aCLmZD+bu98BIhLsiOQYok3klBhOiYS8rb5zm1tiX0lehzlBm+yY90eZiq4BaZeOJtJtfUapWVvP9UcguUGlLq5T4rxandDsJ3lz2kcC57095S3xfjXip15thvz1e7skVd9SuzG3rjWCSSAjkpw176XMaQYEPFlT5nUbhgfMoqVtIL/dZIhOGnExJx47QuhbnBeSyiwWlz39R/jAoL7wjDsImDCiXs6rHk8yEOgIo8liY99u/jwfoV4XQomK2rPotzl3aGY/WTI8Fm9DrUwGQJGeVarDWd3PGhO4kL8qJS0ZvRTHCMa7maTkqhrwlTqIQd6TKu/WgFfGYnFc9OAV6ushF8t4M2fG0uYGVr6sP2MWLu/TK6tqKf6UzA2aW1xMb9Sio5vupfuQ8kA8mGzVcQZKzrC8jOnH2HLxXharhc40JAkEDWD0r/ya5UNkRENiyTCEbX0jvHE5a+widKlmZVmWbZdwU96Vd+XsMIAflm82P7QNxvNPeEYJrTo2pRgZDB1b/f0iVF5HrCiSyWxERxGHs5",
  "LmEuLCSXE06UKd22BL8lZISH7jmRlq+jL9QLVNrO9ShK+KywA+H8idSI1k+4r9l4xg5oUtdcrItG4JJU8yoLqEhu09X6EFFPDPaP8BkBAdbfE+pfpyY0z67ku9ePsg5L5Q4/C1Z2DQMThuFia63t/SFpfr3E4916tZ4/WuLBAo37hRgzFmIAl5Sfz/zlJZ3r8bvZvKe+v4yT4WglCw9kYUg8Bpr6X2tsjvTUxdT/z6D853QDDfjQK5tZ89eh+eOZ67BZ6bO55gN+Jnp7kKW318KAbJ1PrvjEbE75lqdkmjhyCn1kZQUZEnm+i3AfgIabaxrOzkz/rnShqDCYR0bl7f7lbAKboeVFsTs0xwIwxy1do783hmmTTt6UI2osPcb6XZnffiusGEob624op6nQPyNCQJZYmktiiacyLT08ibJqcVm+XVlJAJfUToZ8ALUmFyiSgjOZl5X5l0jtzU0C1zr/p58uk7/GV4QRieTJPysZC/6BiJJzueZEj02SZewTxil9yFHQZe+D+wOMjE3m1kiTWT40qsArU2SCTa1RS9TjerrqVont6urv53IKfrI8ntEqINeLzeCuejGTl0T75BJ1wlx+5g28tTfP5tWhJSLufi6UlWw56m5TnnWmAmq73YG+crUBxVro7+/Jsl4Q3/HCG/dWoIEPFRH7PNpFj+WjOzaIID61XZQ0bcB2W0yScbjj6eE99mqqDdPFK02/iRsenhUyIrjhClzWiaQvdjd+kiyl9wiury7b3BK8zIn52MQLJRMXsZPvU8TJvVmKkNVPnqw8WORpHxrXWx1evGWFMXpAvLgprN5hO7eKX02JNC5pNXCZd1YtFhU27FVMV4S7u0CL/y667o+2YrrakYpp0ZDiO/dkmClXGN3TSKVlDJExXsqWYcD8PDNsTsqhxv0G13pu4PSW7q7ZFVHzOuS5Iv0VT+c+Gz9z/8jF8yPXKnVR59JUJaub3xi93KzBi893d1PiyNMZ1VyPVvadBBEX7i5yt3l6acXDizcgXsQc08cpNbtQ9q7p6yNhMCGtfANiZWgq05TrNcFVBJmdwIV6vBZexBpM3e4FHHGnw+G6APwEaci8Wxb8aJ2LTZmySGM+jmR8cJxkm4k9xEOTI50B6ZjHheABVA+wjmRUWUYskE/6UHCvmnkl+MVcZn6al9ok5leGtdW93bqGLQ83WNTc1nB5MJcnD4bxqjQuZ4sJDMei3R1rKNVaOnV5oXQ4LxXmtRWm9nqOUjw8e4T3RiGiUZmCCwwagnDOiSpWh+KgZpBqJl68iZpFbOkYBgdz3zEJ/ScaiX7zAHkprWwYechNO6blSQU9yipGU6C72+TYXKpBwp4HUjaiXRLzbVk7SljAPMeHBf3o5llYdbDTds0YrcBt9zZ2E6mgewVyKrspGwKTweFFwWIAhq76h65eFOGDInu76rsHeZGLrHMBUQe+bcvSpkgxJpneHyKCLqx4hSxZYlInNyqV0V6u3OEq6vck+aTG+V0jpQlWySRti0crf2zZhxIIUY08styZPEkvIgu1TDEvf1mx7oYRRPUqLb2ETKMC/8zVEHdfWonBw6glfueq8WNPknXIzq7qE0QYtfErdXpZ6VK0k0Yp/LJ6WK3o4kkGnqsOq+vhMYhoTXXH5VuL5GS3DpMKj8t5Mvxn4o1kBL+jVDMRsW76b389PYujxeXobYSYbRnvDRGyiy728ofgnG9Cog2hynXFXCAfTH/DmFOPWCrsZrPeB/dohOgzZ/GUPxGJ4a9Rn4OOIkLF6zU+z+jJeWrzu5jZrigZkaEHf1Tj7Luza7cbCYToYqb8K6GbOgEJPWWF55TqGGQuEeGRfxPH1/Y9cMMSFPGGCNjP4sYcZK+um+vKAFZ7Pqws0PvA584BWl04RYquB/7g4M+l8qHrcqrEpWt6kl2XXhA7PKDF6uqmBpp6US2mxgmyXR2MCFlfqF1BePCBlNf17AP29oSoN7T/zH1XrXb5/38QzNF+/e3d8Un0",
  "uVQ+L7xnd9LRelnkgV9u9/Wj+Jc5Q+SW7xr9ONoM34rlftKT+U0kqUpED30JnYKi2z9KTGCIFPGEOJWoiLyJUvKmSwCZo6TlBkKjNhC6NIwEQfZmvQGy0kfwV0S40dmcWv0wAKxX3ELHJLBADugtIu5mUx59ARxim0bR+ErBnnYpZEXnSv1UsSOvaQT4TgB8OruJF8fRMubUzIXGrAYTBiojkrJaDEXJ+xLkmiiiC/qIY3iACAn6zueVRpDhe/YdvUiTcnQzkD5l6hvtrXxvuu2qt+XcZmqj1+VWfxWrdpHjXouIoCZbdfYPXk0dMTbmtECToR3Jbe1YgQVmZFjjpqvAY2BuSMyBOiDmR/UgMxWmXYAx+uo+LlRHTI2yKjTN4IB+QEzy4/K2KI8PL8+OBcnA4r2JhGRarpQzFr2bbJHOJiRXRe4wSzAM/+37CVDZj2LPdnDruhLoDGXcqhgme2iLvwothMlcGWPdNZjos1IhaHSqHWPzLJfgKaY2TzHN8hTjh3ixcfHVkTJbgyJmSzzsSXTpataIL5N72LBBMRtG0FYS4KZskFOMWDwu4cAntY3c8qP5sT8N4hVhoKWxGJPZAqG3l+sJOIiDvxL9maRBEKld+cJcw+uN4sL4qBA+F/IM6V4vPCHyqqb5IlbIijhPUcUapzp4Upkgm5OWx/e3N1OVihvUNg+qTf3gwWZ1ycKWlYJWtqsY0YdaVdUybT4puj+Bx3H/iR6kLmVnBzPtfWfZ2VI9YoSW9w2Na8pCdt2HdoBqvoAjKZ1Ea0IFSc6i38Tnn+0w/YpsJn9gMPmDx4VoEOfi4GvZ/bZC7LTgRwIDyu2Cy7yBr/FUXF472O1sRk5hoUX1FQGCaNTJQDtWQ3YrXiE784FW3EGtjRtjB6sp9mARX74a3DcUFCrgebnnq74eEprRI5pOTFopHZTNF0eaL44e5IvFYDXRtLcHtPtnEY7Avkp3TUQObfIZvKEtYNDkhGu5yUH3atnG7DuwRs6OUUHPxS5x/i4qwLzlkunTWzklIsw0X4n2fRXBpGj+h998DXjeD3BCzCNXKZk+LOWRunumlsRWKY/wDF97CR7xdiCDCXXjbe92W77dRAtnZZj4KF2iNvSw1Bt/LYWmWmnqLR9SK4kAcIfieDxLyl6R/uhh9dC4QCs0y1nGwGpp0JsSyzqbj2Nv3ZO2Hs8JC4yhWu0NlOHWGTE4Z6C4f4g/3939ayR+gPyG60SMmEhro6wqyu9SpSda4UHQtFWYpqWICfOmd/BGxoQ5K8Pdtczn0Nv0Ppx7E2sgZxqmZmWvX/TqCV49n+gbaCNcnIlDc6U5wotUiMRHxoMBYHfiTYSv6PM0fonZeCGJWn4+2tlRvRFs7eDD3M9I93C1qwcE+yg/v9rZcuc7QpawETqRwd644Stvue4bSgphW2QOQPd8s6tnEcCk7A0J4J9fzRYlUf7MIaL1plwaflj1zrRPsHsaJWy9geAc9Oq8h/g6Yqxn5bT6hzPvzTk18KaPgHE+seGLBHbAZX9J8E7caDq/izStqQg1KPmXs+2FmOSbwkka8ba3qX3sjjnqEHa0xqe71zigNU6Lit5Pd/aeltQDOLEGkI9NZQTP8oxBGXJUOWg6RCdF41TLL8Z2sk1tcKe+pH3Zd/wIZ0/Ku96kR+Z17+C1XpUzJZK45fx+3TfKDj6Z0nezBhhi9RIpHzJvwcwq54Kt9ylzQs3Kx9l3RlXvZealqaXbcRb39jJtvKI2QFNxA4Z4rmy0LBmys5QhK3vf9V4VeGK8IpphsL6MSyUC5zI1+eyNVy3vq6Jllvx476nPbLnSGyEM1MKtu7tqmep6y+i+0krupUpPo15pCsKFLSYGLExdqshaaj4DOlOTWGBUafp/JogaQtPcwJK4l0dVoxr/3pPDktDzundU0pDivBa5IG0ieLyprJJxnBoWvNny+VVSGkg5XhOIQ8AnGxC2BffIiF5DXLnN8dcGGewNIljJmUrTST7SJXVO",
  "p07YcYp8v8vILLdMItgArJG30TAFXcqgpzoqpcxRrJCAZa3pEw2EB8Xd72pKVdbdijZVD6bxp2sbUXCey6PxetFNQ8mzF3ZJ+Q2r7KFpFM4Je9WUijTjqrDhuGiElFbsi25ThiYxJrsnAyAnRoiS1K7SfTaIysWaydVsNhYxQSyXMNsli1Onjh3LPYyzoaji9ELptwaWv1giM6spH2pIFgU9upsAF+0Ia5+Dl5LGtdVw99h0wLneGdYdtu2IVsudSSRZ8IsittVscqkUl3nuddwn/vKMneL1rtOcFEGe0uMvSkmRzyotDA7WJ1skP7tyD/YhJpL4e6flbeZ8qgqVT1tpYSmv7bc+L94hSzUPD22ULoSp+rJwDKnmg0mE710yqTt+xKoxLtmxNsfbB+f9cmucUTllI37NceVlOVVG/g6zgpPAjln9FVwQNB/wDPkszjJiOe0SuchJfmcIA8MqjL++g2HNQ1OXXoSv9N4pFJdd1t8y28ZJTaYu3DHnd7g8DKwXX6voajtm+74Q3JfRowF9GZkUwfv9ZSS9Mrd/dK5jTtRhZGEpncVTsaxnUb9c7Ou9G33QRcpOZU9v/72UIR01e8EyWHotaEnNG6jHirjURLV6YdC1KbV7f6gIVtgyLsOX+3EZmNXKY5JTQp+vhfFmGg7ElSpSgMDbQAXI7CvxjpTCs4h7ncNdrMtSjw+CexB+3h4FVCeL8nIyKhFR7d67QAiB9HjXihbNuA4uV4bzYHp38CPhhnJmOqDsppNSW7NUoaZ4cVN5NtfMPKeQK5vWgi/wTppWSnptUUCauXJcHNzKsnK8Z3ylZCqHxzo10eVMqsHOUttASZGbFHveEtB9hgLqvTIGLOtdl4O/X7a2jCVxoCbtHsjcmPebxD8g8DwrFnamneyWeH6N34oI+Au/FYVwmJCb7DpPPtt5h+0dHiwF55h4jccc4853VcvLeRFfz5hD4djsGinrbLPZExIVStOjcbxYOfxZmV2rSYvbPfie44xBFcIey2k3XT4k3CiO20KtpOewc5GMwcG5gZSDzJMidZMY2lQPTdoZSnaIqO43dHM2MGIpfldqqMw5YXgyW6o0thyLf8p6cqmhEnJZY/K08uCa/CUd5EWy+kx4i0Pdadeqr8QNRWiB9exnqZ79LK9nP9upZ88r0zk01FFVi6jpFCyX63hp74Nsu7y9pxmlMhGDZt3ITr+uZyW9sgeNQzdVh7DDx6O8vmS4IXjVIUimHRBFA9YDp+eem1MxNkUml3WWcoP3ulwVsDDwHJuJ7DqSlSH6lUcpNPl/2hdvs6XYMiQjr99VFtZ1HHHzoYJs/HRQdF3vqoGQTmcyvvJSYTpVdF/M2gYBNhjT4T/yC/JzxlfuGIQonYDonvTdD/F3l7MxIdAlLdhfE5iwLmW01Ot4PJvMkX+8KNOxGSAsoet6LYz3N+qW1/I2OlZw7d4hQksNgXLqbW7UdZC/OVVy76IS6P6UJiR0YtZQUz2KUKCihomDcciLSK83LEwap47qTIOxNUZXUWNMhL2BcMcquTWgS93QBdp5wTKH7oGujtWkNVvMSq+9pFyUnFue94vtzqgufO7NE5/mKqTDf72eyxO+42gjh/hsNSJwL1b7ylybFZGD9UCrn4DlEcVNpjEWDic6cHu5IPM6X7Vpd7+BYBRh8YVgrZCCsy8GNk+TQbxtP9z07V+V3ZtB7ck/T2+jSJc7kzZGOVRtqte1w2AkAhNl9W1l74sZUudMB0dC1HcRbuGNfPZz+sw2cnuO4B7ano5LqWAwfArz0WtGyWAAU9Kzvb3XaVh62Bee3d292dt7kj5lmzotqH8DO9rn5hh1JPQvnjnM2ZQxm346sAsDb9h6RTpwVpCJGcIUyMoykEOUmv7qJ5b5b7bJP5fKoh1lP6wxoFnTxGFyJQVGQtaT1703QmKcRL2DJPKBpMrP3+gFNh73nrwue0SsrxdIcy4MbNgp8Zgzz616rw/dF0hUZGNdQinF6NhF",
  "NHor8L9jo9sdSQfiWMaLeaOcAzPL8ibd8lgs9HMl9d7V6FVftvlatblalVIguep7BsRMvAWtSum1Kb0tiHiACAPRtnxRBhBmkiForbeI07JrWNCGn+uUBY6yZL+/CswMUEmuJI11R+QQLf9fyCgX8q8wSUit2eVjmLN3tWm8fFjufi65Nn2SGhGo5OrS0JtgadeowXPJHUii8u0P9JmGQCnyOE3SPUfd8nZfKpaE1v3pbWIDxXaHb63MIZ8qAqU1oslgaHfgfjKORBg9t+w99aUq//hVbzOj667q/RypAylM8RcRfGqxUlmnWkyPvWr54CrpRIoBjCcFR4SueyI63xKWjoasPSqhzczR5PWDccCbXtXQAL+GBnhd3rmwr5nnza7m6wcX8c2zZ2LWt9vPpQvWFo113Bd7cS8eWLyyl/fslbmjLL8GFH7IdXdvbxrTlcSPksFSae68jGXFW/fw9mqu8mC53tWmyyXUTfYuGi4/WMG0f4g/n2tFILRwCAykNn76kA/GtMAHY81BaOgEiH35B+LQmON8whYgtolIzHcn3da/uN4vJUImMcK5FMa8iq6ojXzIK6ZVhIwMGZIwn3sYnHsdfZHR6a1MDiuyOumsN4JUEqKDr5Da0YgWa2JrVKs7DIGUBfx8V54LNah5dM3RhzkhpRqbzBuId4lOS6iyySBNgkgm6CCf/ZAzi4rZ+M4L4AOdNQDAXT/2HE7WN06m18ifl9KJStN2jQAxbFFIjE5ofgp95jVnvAbq0so5Ki1BCZpiLibfiIjDgrNVo5NT8J1UrsTp6+Q8ZbzS+YFme3iZ46Udn/NC0BRqC7JoKNE39aqX2Ijn+Q8lgXxUbgvdDmK0Pp9aplVBGi3/wzmje6CssURZz8fSJeS5us0G6WVGSAUJapf71DbhVwG7h7OrK3rRc5+Ny8+XwsTC931o52FCuyx7012e68VAI/hR+CEoDogVa0rfrdzjB/6UKCHl0dRbKjZx0Dt4Aq8de94F8jF40CpmTMjKbqIF+DElOFNutopzsaQ0zC/MUpE5dNFCtaOHnQK80OzJACnioCqYuYDhjgzkiENSXL+wZpGl7Sw1hTUXmhmLCmeJtzmawWxV6XPKgzRugUJGV+P4l26gWaOBmY5gt6IHBSfLoS12sh0ZlRBBuC1CwDtALiNO6MUA3XN/6hPfR3hxEY8hkwE1HC+IERVpOa0D3oKXYp5lsqSzUkKwy1byPgGkwF0lY1/KKQeOp4ULrkT9wn/M9A0gjKV9A9SCFrB7mjcX99u4fDu17jNaLT71RNMYyaKG06/x0Lu7i3bZAykr2V/rwvcrHcLmwiFsbjuEjZVPYNYBcI5lTzLef3Pt/Tc3vP/m2vtv7g8Oeve6/821+9886/43z7n/zR/n/geHSxitsbsle1uysyX7WrKrZd89Tx0E5w85CFqm7fDCm/VuZ9dd2+8t608kAdBw/XE9bKqMDpt697iwXXMt0SZtM7ZEch5yYh9W596gNy/w1ptLbz1v3SvwISOevkIQ7kipgSkwWt7rv1NwgquuPoXz3U498yKnnvlOp575vU4986906pk/2qln/hVOPf/tmfP/Bs+cwa/2zBn8as+cweM8c77eL+cer89d7jpKq5hx1km1WoXwbaSYKXL3JfRBO0CjqcBv1/YXQTYrdcZ/R/9e6nKCPODaKdblxuJf5tyVoduwDjpVizYqK+Io6yrDOXgj9UCf/d1tcSxI6+l0ogm0yCDQfpPfcV6P8c/zPH5owuz4P354ZZAm2cSCfOcYfsimD/Kf+mluxBWtwBOs2DfCmENwedpNSHsZPysZDsY7GyjzTcHhIbNur0qDxGIuw831gXnNLzlKZ4H3q32lINQxJ4XTad6maZq3aS7NWzZ33HT7R5X6LTU2norcbxdddYXfAxLLbFj8AtXY7llyGqEixdkKpCnRcoa+jB8xLZoaMq1k7jk8Yai2TZtmj4a3SCz3f7lrnyJIpZWLYfhie6T95/n1",
  "qREpabvh6Kfap2OOL3nfvsc59Ako++Zxbn1qOHk3Psvh7xEhjx7nEpeNRqQGmwUgohU2PITGi+8KsKp1v4nggIVudGfRLje66X1udMzgqaerqE9EOCFG9z7vuqU3/k/yrpsVeNcNCr3r4FInvevmvXHqXTfb2yvZHnP3e9fNe/OHvOs2v8a7bsJjoAKWW90AbnXrQre6AfLIfDj3rh7nGZf6r40e5xl39bB/mvCMu9nZcrFn3I1w2yr0p0j9tYp83vQweBGzbnJwiJvudoib/mqHuNFXO8QVeaP8al+40Vf4wtkd/6e5wY0e4wa33ul7dpR9Z/qNfcq8/DW+Z8eZNmxnB+9lb/2rXNNe9V4WuKa9LHZNe2m7pn1HfT7aNe39fYWznmnLqFdaPuSZtr7HM23KDRR6pq2LPdPgy5ZxTdMLLo0Pcq6NzuuUPTRvvPFmbsjOzlhm9jrTmAE8OonSa/1gaXniuKnXmyP93XY3tm+0I3LkphSn9L/zXveIKM8IZ68hEHq9VeZfqQ8dd257yME7TvoG2c5jO2LR/gym2BHmSLvsg6mQSDNsmcz+6V4HCjucr8rPbMnTmBMh5j86dJXDlWS+BMUi/Zn6RabEOeHclLjWB43AB9HnnlsJNARwt8uYtR1TSYlVa51Ud3if71nGtLDQBe0x48kMB/YE1+sVhuOIxSG0G/XHMt2ZGGIaIFIUcbu/wbetwDr8XnNxWu7rebJ0s8bd/w6l/tvtnxgO4G1jOmjwswvPTcWzbwlK1xrJp74ew9mMp1re5to/8gxBdsH7T54h+vZESwXFDL+to8qnsudOtBiZfiMrmVSsFVU+9lztveZ6x4fg/HYUfZXzuHoF7wXP1WHrZJDjosq0lu9NxP/d/nvtgHThXWhjZWh6vgNqeQ9Dou3X7OJ4w2400f0+R3hf5HSE58VeR3jzWLejrIRvkhe8T4QWMPN0OGLDaLiQKWleLtxDijye3g6npYmXPCybZpQY9Xe7cC7joT5SXE6dPD7SiGTKLEwq12BeH48OXeRu2FiZo5nce5dMMpz9lLn6fs7DKeOsknYJwiXbJz8r7BTOWG8Nn5Fs56yAUAdyNFsZGohHjwgi6uyI+FnRiGy/koLhLKPC8ejH+QHldc3pRnyT3XFxaRfZ52ew6M+/h50+s/+/s5H+fYb5J/eY5GfN77PzfaQVvh2o+N7w9z9XYBPGQsLdGzKOh0Re2imbfoBdTJ8GsHQIt6yvnYUMA8dUw/VsFYmstl0no2Nl54QppIWGpVm2DIJRy0Kp+3ymEPbGKiMVqNlyrKVVJQ3VqlyrZ6XRr/YdyGBBNtMtQI6SwlgNd/gM/EqXgQI79H+SF0FRuzvkVQXm9YAgzvWe9S6ga2CXdwGLtX4vz4Jy10DBF0Wm/3PTT/WeQFmf1stVcvW5cilsqLuwcqnQ2XgulVr9GeG7yWOCaH2Vv6tT+uaZGuIzt5zBq5JE15fE/GscGAqVTGdZJdNZRsn0n+Y0u/mvcpq1PGaVXuef5C/LU6eJPIG67eI3e88K7PBAK0p0bznNKrn9WT4e3/8/fHMtyn+3kaqtyu4G1fkvTtVhY5LZg9FwIK97MAzOWTZgza+Ie7MsaONrAt5s2ey0KGqh9pj6ChfizJrRcjlYt8e7Fk9/B9diaSZUPGy4XcMTTtKyRUj0v/2DH+kfrFm7f54n8G89qyfJKFnBN1BZmwj5ojo9Z/EUBKU/8B0p/uoKVxmDhPScMdEaKYnqpcF0RPbQxb3hYXzjgOXta5YF3o9ZZ9WfK6LMTjNU2ytS2pQXe0YKM1XpApm3Vi06/8v/T3tMGoa0Bb6TOSUrfCeLHAmFlwz0m7t8D7+UbG/D8lc6Gn4pIdstJzn/oGSZ55bjJes7LN9Exepoq9HEthl9/oaQnLAapZdvtAkp/Sg/+wsTOeL2ljP9TP1/oXKr2auzNzLrlsqyVfWCahmOQj+KSUT9pfNBCSceGqilku6dmb9sb8qf2QO0rF1X",
  "rWmaRaRL5+tHOrJKxs7xpeWYNV6pWdjt0/pmb8/wbWOn1jd3d6/39p4Yj22v1tdyL9O+v67LJ6ouDbY7na1KvnhTdr0kUkxs6jj7c8Zz9qzQc/Zs+7t7f2rxHAOO4QT6uzuAfhIOoKb3q5H02n32Kfov9vr89LDX5yfp9fmp2OvzU5HX56f/9vp80OvzE3t9ftrt9SnWf1u4nYJF8ZzIc/iYeI4Q5WlweK69enet6moo13Shs6cuIn8ewUPru3GMJK0FZ50bGejctj/FO9uPf5nLDn6KDXD7Kbb7eP6pCKXAdcZlBOtLs3sAVflwN/Yp/1c5yc7/20n2n+oku3zISXYJJ1mJRFa9SN8OBJqCHBAUmcziLDOR7X9cPttXOG7/P0qT9SgienNwR1/uJjP699G/i0b0pPx0PyEMToAdf6iK1GV7e/GH4PwQH131cOvNZ9y5mY/YdZ9nx1LWEr+ql6RUUHwYdSODEnpWbdGnRHrLv0SE1DSm1009T10rQUBcEueLxuR7NxlUXp243i2MOAilw4h2OnQ9/jpdw3Hx0vUmdC+N1KvPcbQw3sE8+R/sQHNE7O3+6+g6WqwimPrIkcSwVl5tPZmJFSn51EDeUd3sQEazNTUfVgbJEFcHXRFEYhsPdvbnL2JWQJSI4/VcH9T331+9uOhS15MZg/P+0XSwIOC/S96OqAX6E+H7bHD344wwc6z2cBptkiGLGQB8R0PY4HijqSDacJDlzJC9bnxG5QgzgwZ9tYonJXdy+dNN9NNkNoghGnaj9WrmypMqN1w82qbp545i27mtFB26cwyx5z6jDd8TicpdkAj0hDgIavxvf311jNgXUxqdyiQbCyCeIjvkOPlCS/GX74+RrXDVGxHOUjuiBM7uoXszilZL+trd318Sgjh0nyXSDDnuu3d3oiSGSzThZMZhZFer+ZKKUwFf1fYvZ5O0vi4SzZPiIvIkHse8pAQe6UkHtbk1H3yK+uC/kRTYfZZ7/Mwtu930qRJGWEX5IRcEo+T9bdW7ZXFr95bj/ip7tu+/2zrv8ByaI3YUWy1mXffVl0TEMo4m84j9t6MJMXAjZ6XLKlMMYmG7dMavmYqzW68dtbfOi0USXznida79IbKuo/m+Ucpo2XMI40BvSkzLtSOYPziFS4X291vqmavaHXPSUNExD/ihfuWsvqpbAr1oZXQb1r6vOm/RNF5QpWjADrr5rvFeuMRP+gSxamnN7lVt9oCXrvTxNTUrPPusc9SXaRwFnH8gDLFEVOv1N/RJDU6cm2gBfL1aj8fRKKGftH2EQFZreDDS/y+jxLmF0nIrI1XXX2w5i+RkNkTIALjNQnRCgBxNV0kE52WOm00jHKxpNnSW0bTzLkKfPrda+tvqQ0T4/28rIeYv+7wOeCUtOY+J0P/26W0sBA50iBkO3e23F156JR6KwrXvwq20ZIVNWvoeqaJh0kdP5JIdquYbVEM+66Kj+ayUlipTN6rmfJHMIDpkl/AXDdpF8YAOC/el3qd9EQtH/fxBdHRyQvMQwLZPe0p3fYQ16X77h6e3CkVxDXXRpu0gyIEhTZINHtOZ/PaUTh7H0N13FvEVAk/Q1NGkrMUCnmnvQDiohMQyTaW45OIPF7oLl+1L2PL922PadQZACPOuMUB6GfgOO2GfAhYXzg94BwGUCuPw4zpCjPSRc5wsLsd0/6jdq3e2vDjrxZjQixv6Itmv0PKjm08RNfPtWTwQEq5r2eu3zjIieJqsCTgBKTWqiFDmI+J/lsmYpktwmix1gnNqZARgQ55bwIdHBN94zel8Cjpjcd63AgJdHV1C+i4iJgQrHAiFfo4iYhKow4ixAL2lLuOlNBr6LIEYZwCbyVwEnwYB6BOcSFRkpUG8uMa5IvIzieZOcj2ivwuNLjq1cCs52yMcq9fRF+oTzayd61GEPZad/T36mpN7IXmtp7fHMWDqXCnHCSimMuqDCREZjwS6P2/54HUjbxSP593Yo4t8DuvcbuIRtTlY",
  "dlf8tzv1+utkPOguvUV8mcwTunuX3bHHcpC/0M3VnfXolqaFqvAnUSU61sRPhJoQo4JIrWQgksp4695DiZI14y0C6C/pdhcULy7O0q182iVquFzumj/ZvQAHY6hp3VPYF4sSwsb/pHcwFIb8e3sn2thfPrq7G/JljFd5Z0Lo68WBFqXKGV9DlTgE77qiyN3d6aH8orugveZvXf2EyqTvbiJ6cRPx0xum0InzYR5r05s+H2RTHsTlNL/nKhuPb0gwU+HNzDp7Sr24UPgQI2Ub4K+Ep3Ppw9A7PWeDW6ljFMae4ofUHaJ56A6HW8OeaUhrtcmYMj29PfX5ujTcie51i7ZSBke5eNvm66skRlpLkTHh4C2fZEtyfRXR/ZPGzuWj8yeQlAfi6vvTPv8wVA9EDdNtx9Y8zhzmDMmYk23TGZ+JGDpSji36/BMIVeLfI7YfuIne/bJyncXshvoOmkJYntzdLUsb1tmrwkWhNHeZ1mXmuKBhEuJb6wHYq9Vf9/vj2JWjebuAXcjDkdftHztjOxYFOAq16rD+Pd3WP4DEQtifCeH16bAi/kClMTd0GTt6E0GVZCfzaAAmXoQGEKYUJYLL8g7thrMcPdaqYpi1qhg+2qpiaIZPeUBNguN86P79CLqoZUIUNQx8/jKbzBYylAwuKQmT0AQNoHmG7SpfWPSLsM76mlCL88Nssp6CMilnfW4LAsXqPfqlIvxCgyZOu1iCmwhLcLrNGLBV29JyzTTXHko8JKy2o0cZGoDrUT08EAUmAzOF8V+KzI3yaktukEbhO285GJWrgXC4QARZXs8pLzy0b35Ocfl4eBryG3Of/6Lb/ZotCXlLxCH9N4BUZkPogo2w6o9pq262tWtj93dE75HV+r9+u3ae5nuSGwqssTPRDa4vFiqIUEHj+IZoxwesUG+iH7lGxtKTGfqDNzrt6A6r0bjvHvwd7PvRfO78Pe47pXE0p5GWd9WASOHgiK6ma9jmqqoFpqQKTZurr0b8ZxHh+FErD5NoC66NTqMCYyDVx/Fs/lmnT3mBwA5jzhWyjFJvWAHi2YBRu3IIyKPO4u0DSXxnjYSkJG7Cqj1xK8Kvkgi0idTwKQnW/ke+iT9u94feEA6WEskfxfSlXzotl70r1FvAPTCt9G3pw398+3F6/qz88Vuq6QI/B8DKrlHqJyr0Exf6icskXCaxynyciuoLeurdSGUlD5ovz7JBeF2V+qVkVZp/qJ4L6g4yr+/XCGlTFspPtaVln6Ni0RyIsuuXZqZOGCjy3PUGqSLxVJOtJ71TQ/82HXhve0lcuixdfDCw98nWPb9AfaGjfn4qOnt7OCq99Xh8J+fyQuu6/+J6pwVKAu0+4z15WzY8QLk3zOPfXN2+fNBXsxpSR0N0JF8w+lKlaUV+iK5d7nlLZKtSW954A61sMMn04Q5tCchLqS45VXLejbE6eJ+uqShtrukRQVDBvCVl6h0RoQrQktDYA4Hm3ZS4v/yQog888W/+5RtTv+jPCUCIdD6Jr6L1eFVi3dgrwgbiqtHoZLAer7V2T/tmDndqasXE3+7t0TwhNZ6tV8wCvc3qTWVcKAROdL1GVcZFlohQbggLQ+3nWsE8lCJeS7a7LJDtekPbLEIpY25Kuk9GM7Y1RCpapmfz/oyIO/9mkazidzSNEp8KfzWKpzw5WjpBvgMygaHE9HCw0ItmYP++gtjLS8o6jGIk41VxqsdpT7I01/Fn8DPesjcVDOC8d7CvxEB3g3V8R6s4pOEpQfi8TLBrlF2JVGvGa2/cW31Ynnszs0mWEpmFBubb/yilkqE7FjreEdt7vUjmy+ROWlvdQUjEH8tUtZIdjahrNKabMftec98sDuDeWTh92P24/3F/X5SSjOxKhPai1U1jWxGRzZ6feLe9MLy1nTnUetPy0WIRffaTJf/lJsp7e/jD+HC9GMNhTUWOxHNuesNNbyQ3LLrYCPlRyjong27kJwNPiiaEbNDTNj1sYeSp3etSR9Lod4y4",
  "Irzh7uGY/WdXXcFOK+ldd6YLrz7MznsIo4glcA/xEzHXsPLdgVFqYJcacCmWvnXX2pCmQau9GHdpajg9HNeU+hsir+O/7LPU65CDf0PtGbHa82KbQvEyB8U0xdK+EIRjb4mcvJvPlrSTd5tkEM/uFnE8Xt5BuU5wwzTG3Wq0nvSnUaJhVK7bMxHCg2WPd3f7k3iQRGkRtajlQ1dK57sCujKt0Ht+jDB4LKHVKpVUhuRm+b5kejWTYnWiUhQGdIWoyYV525UgmJSgcc9hCYgUdtN0r7kdxY77hN4EU8QJsZShLsvxpeCOLn4R4D4as42n0a+SzTHfrmzueHSQg+qIspKe7R94aU0aCcejHcQs6GZpwJ7sEebBDo+TGI5knIycT/E0UYJE4tv60U00khLL5XqKaKuGNYTvSjnb36SgbSUFbdPeQX9WmiK8vCFxi7c5Id6LASIey9146v/0E8cofkfT6pUAVEaM2VLi0xWYDKdxvExD2S2h7rbEY+PewVhLxZZl7YD+YjYbx9FURAVRbih3d0/iQ0S+sW0rpj1CzjGeeyyFlkFnnk8FQEEpK0T+8oGXud+gjfRWaoAlIU9bilgdQnK2lAEwbyL6KoVksNGq8eX3MyI/S3XbhnXP+19ms8lHf73cV6CNY8yI79D9B71zfoxjbA+dgQl9++gPZzOiE4qK/5nfcAUqfRN9pAW8Uxq/9OwYNTQwHYNf7Yp3h+6bKSuI8FtijkP3HV0Ec+J9rhF10k2VPNeZSKARhzeJPh9igbtaWR4J1CcCxxD9IGLyyJJpIXojQyFMEe5x/p+km8YdnA5CDkvp7OXITQPFvNa/q4v956r16cbX45zEK6I0IjjgRQi5Skj6ki5gxsTYbyILIISGvHq/dNj9X//zf/wfTvnwiMt3P05LHz4uP56df3tYppcfpx+nd0/L+6AWMk0fjruzwxkMKcYmj/JtCXRetLo7SQiJQBGblCVf/Hels3l1Jvt4uu+5JotTOiXAcz78B3FC3969JXwAmaf8KQ+A8+pEPsjqEdVj4N9Bsp5CsaPqsraUsz7KJ//rf/7v/5f++j/+t/Tr/ym+lj9OD8FuuWWlFSOaZYMA7s9/Zz1mfGiqXq9gJbAUGm2ax7e0hlAlRbDmG9xE42+l76TYA6WT7bqG/lbMXJbjOUt1qKyTUZmlbeR1n/KGhcrT0Fo+vV1uL7yE1ZFQKj+9ncLYHeJ9V4gJa1D3EVHLvlds76EU0GcxseqfMD6YE7reGnYoCuGILl7Qqmg9ObGQ6HAtomOiGCKhpfioyxSE+s22BF2J07nNCxm5viXCNuJZWkKA85zg7Ga2GOiywdZRsNflWiini6nqA1vBKs8PNKADjSNa1aql6hRwSNTMVcLbbKQilff3hHXuWWWf8zfeU3ogkTshanS3cD6th1oBn1wrqQtfPnR9q4U9GkaQ/E0vo4UyHaBdH0Z9mPM3ADXJSkXScKJLKGIHiVSBpqNnzeB6srZ0g4/RPGo94++qR8TF8LAe8f3Kvpg+nBv8whT8AmH6FVGXA0V4JDJgkbjJpx7f7ri/8xUFACXTDaE1WftWRbtPNL0yVeq8lHCRj8rPl4eCPijhDz2+icpdNQDueCr5EbySxMXUVsZNNYGxVcTUP02BqSjrRIsvoM2VQyyJL72VTbERibTMTfxQT0v8LnspsR4fmuQ6YAEAlcWEbp6oX6tTUkDSf8fUuy4hjoxWpml6XtxUmVPmOz9kKXBnDvQsyXY6q1Dad3dS5eIwi+zt3DGbLs0jJtfZuU4I569nxB4MVfz9rNMN2As61IIGx05JosskwhMNBa9XvVuXDthiAgHo5TWCzFwKjH/5S88NQte5RPyamussem7bdfYPnD/NoxUhkp77YxA6nU19HDph5kXDqTmh07SfTkJ6VKlVapnCTb/WdoK233LqThhku2j5zTreNltOWJXvv/GQVzDZxDTaBYTorDrouWHVdUZxMhytem7DdWgCNDAaPkb/",
  "C0fhsdquO+1NEEQ0fHhu0X/0bRSE5oNK+D436aoThKO6GIcbLYhBqAxmN1MsnbkyjU1QzyxA0KGqlZbTqtB/VgMLDNpqoYFe8i1Quw434NgNrOdm7Qlqi1KinL1pQed9Q64jIdWBWTFo+PVWi2r7bRqs3wgaTttvhM3Ib/gNXpOg4rcDKjSu1PxGuxL6zXYrCpxALFkl8INOy6mKt00Hr7OVK3692Rmj8XqFGxcjLIC7NoNdU4y1H02vWbqxe9NRT+96U+x6uLN1/F3oAik8YuX9avBj0JbfZP8xMSnfmOXaUdNpinlhvauXVVrvmtPBv5e1Za0SOrVKJwc/Ph2OIAr8DgE2PgSs1Xz6Jve0T5TBfFmB7gIxoSzA8utV2pkaDat11HDksjp0toLGJVppN5uVOu19h/7V/SptZpVWOWjUaOnDCnpvBbRr9WZI+xA2K34toI9mDVtTo2f0PPBrzfA49ANeAb8V1rCPIZ1Ah6A/jGo0QdFtjQ96KPeWvl0CAKoNBoRmnXqo1ythJXeqCT7rkRp9tdIiWKnnsEjH79DZb9KwG8dtmi/NyO/QfDoETEQ90tgaar1ms+vKhK6A7GrRaDftMeEcjPR9mEMAAbW1qQSNo5DaDBWQUp/062XQ0XCNv8EmaKcPKvTtJZUzilQrjZdh1RwS+zlk8EIrhxd+rDl2y5Xgfd3suhKMGlHdqcvfdfmf/FWpjxrZgdbsgY4qTb1pVbEY6a9K7Ut2zBWI5h8x8IDPSph/2s49/H/EHLOnPH/05cDptC+iZJpF6bID3mq/02n5QdjQw6zSqSJk5jT8Vit96PiNRhMA1W4fiYcYM5Bw+x95zJz2EDj5HgKnoAc6t/kegh094OBEdYLuukbINcIWmSdOPX8LNzod9JEusePXOh2gilYjd6FXqzUaJA39KC3eJMTFJysLGOLCqdKF0zQAgKbTINzUaWaHQlgB9ELVb2RKFxRuAujShSJs22zRcgVFjRKBQdOst+tHabPAf20FD0l8dRktYwsm6IKrEhxrioFwXTiqWA8IA6n+dl5b9R3XFs4kCDmYHoWuffmEodFxAFJl1DZ/o98cAADqX2aH18yQQLnz3HY6ozDTdiey8P6oEubppOaoXkA8VQuf1gufthWhdRmNL4nVXM0Wmesfa6vWEWtKS1fndQyt6x9CSueXgEmKX0JR7XPAq/05lCSGUQqvzWLYIZQL2gUYsKpohAyVVfS8vbt4vbh4fUfxdnHxdkqwXErOxISbNm1dARbXD62lbRsg2ualrfHS1q2lNVF8daTOi6t6h9f40v0vGMPjlrHweXPnbrS/YjfQjLUdk3gRWeiD8e6o0jglMj13LDtZzqSZ4Uw6WbxTG+MK0nfdbkaupvZoFC1WlcsZYqNaW0RoexM0cwPII4ag9T5H4NbwtJFfu9amIjtmX0CzP2LtmkQ3B8RVNCoNPbp4s5hNc9zVBEVBeTcrzUzRHB816QCJU8FKvnCGZ8JsGqKgo4vyEsqEmDt4Y8FFBNUMqwZej2ljIl7s1gaz1ePauqeE3SKkF183PCKuiY3oGKR8g8h/J7gEaNFD/CsA81YKzqrvebRexo/rPEWvVYleqxK9NgR67WTL1WW5ekG5dAi/fOXWEBnUUZts7RiDlQTRcTSHbmJmM8gEqX5IpWipgnHF74CTuiQ6BWwPfYb0UvxtjIlHa1Tql/SiAo7PD/mzgfeZa3nSpGpEvxD3RiyV38kx/cQa1vhf4BTwDgEhvE3bvo9fNszflfAfasWU7YqInZe5TA1kK0iStnmV0sYvPufFKITm6jnyIKhnxtO0x/O+maFdwgJoC/I0AT3NUxVtFC1E100D/UK+9Tg4mY0/MwjOZ8l0BdN37Di6Ru9OoEiS2QTifguF0EYS7+23mgQP7WqdNrVuSJhAgYZNQAB9nqKYwzXGXLiSKSyKiSpfHkQIVTWo6XK1WLNYW22uSVoWUJ/tYulYQPRwfZOVHhU+pKK1TS1XMv+M",
  "CT0HB6Hp17JQTqw+lg7/Mq8IgRO3rwmLBUJTVNi6/j5ZkElUN4qJwVCglzCU6KUqqTy1mAu6eawLO/AbzZDOYdg0hVqO36atrJ4G4EGctm8KxFiIRpvcqZ+GhAraYIwaVt1Wp01FOri727U6OJuw3jR4W7/TaPqtWv0lYejAfk7MDL04Df0qQSh9ZNutcMN1P6Th1fxms54dVwUD+5KT3obBSEG5yvdKyxCPCXksbfCTC9sRqKGWQ06N90HnqKOZwDDQwkcbh4WZQpL9wdU/nkU2BqbXjU39fny3qdR3HGbwmnyS6Rzie/bKkTARhPaVo0im+JdVvJhGYySuvbZFJA2nNmpumsUwH+TvU8JPtU3z/nm8b2fwpLye4s8WI0oQ0AR+8mv1tiWR8psdcCh+qyE/JWrpCJB1jLJOcdmKKvsQClIrdJXQlZwXIDWsS0Axxg9J31s5EUYdjEKmWgHr2HlZxKrVCp+2XkrcgqEvM3Rpi+jqzJ7kBJUQM9hFsqx5a1x36pugau/2P3IHoeU3NxC+HwU+DcxvyknWfTD8I9oJPdBJlhHexSnVijkl4Occo4QBNEYFNEY4KihLeC1fOChsOGgVtowTqBth2FnEFQKdZDpcJ8tRvMjCEBV+XzPVDZVgVAnNB06wqeWETNihUTt/AGujnDoqoJOq5fpVkImbIMhhyKBWOJdqlEoD207V3HAJqTZ8S7LsahwNzYnSLdBYQqpZp390cOj2C/k7/XtfW2KSFSpDvFJYadO/uvj9JYPLJPUsiWe+5UKB0WSnEwuJtEGcEktqCcMJUoGOLyHQr+FCgTi/Anq32qIJ+EG9RpdIWIeuoUFnkxZM1qYR+x2nLoTpDMsgcKEaxA0I1ZQU/NahOQEB3SAit8ZENFQjOHbWQOQvKa2+Yp+gzGENq1ntXZZHbvkdix5rdugiPe1gdH7nKK1M5Wi4OaY8qNkbquhqMZrKdTTtRzYrTWtSzfPuReOq2QOjy5mIAlba+OFjRnaJSz2gNQ+dAtwCydOmiJ6ubsIiodamaU8tq8uYgBIGFUH7lS5c4HRAAgfVl8ZWBELPBaaI5kJQ0rRm2gFF3HhZz6DQRgaF1sydAzx1aH2IJAKdbKwuvaAVehlkhaGSohgmVyuDMBYosu0WYdH6DsI4hN44hzbA729amdu8laVKcvQ0wXQ7srVP1UrjqO4TwZuqFtuR+YDOaKXhZCo58lgPx7N+/HWyAAgqIhZGBXV92nCYnNzDSpitHLIiRam9hotosGYzKyLQLfkK0W1+HeDmd0ITYUOxB26p1j7FxceKA/N04CQQbR3SCe341bZBwWKv27VwTHirhdNbbdtgQNWypG0YasjOSMXpXqFD2tREKPS5m4q8Sb7xRtHUIkJBvAXvm/Yptk9knnAJcrqCzBkOi8TlNLJ7+9kU3GtqJQJWpdGMIw09dC+16cq8BLtBDQCW/HaT9VkV0I/Q3Dfxzzw/tM4oH562UqUrlgRJoxYZQi+A8DTUA8Ao63TNXlZAzbCcBBiNKJpTUBAZVo+tPGjvUOLSp6uF4L7CpFCd/oxYnMJXAawIMC4gR+JwmjQRa22JfgViCsb0IiwQqjADkJMBQRPEFg+XPngrRm+CEkNrLboZWxDitDSUNB3q1W+1Hf4QfQOdtRkZY4lx9eGgEngDzv6RwtNyFF3HlvggAEvCh1FoCWEWUClglJmJ5tNvl8Tetdv8YehC68DIVVwlbbxQNXCL18YhDDLwETWIY3T4Q2x6i3gKqtMa+/WWH9pnq053dIMY2qw4agI+B20HeYWQsBUI6mMQBM3s0HOF6yPF8DOMVfSK2dBGaBdAUQcOqTfRko8xEDw3jsAMN1I6Bv3WYKAAbqZScyCewypWxC7zDsNaAUcizFQOGSiqLLsIWFtalZTMmCiZIk0usBVkQR06SD62FR9VbexRbV/SeaL/8YI2DK0RSUX7UW3hTozku7Y6gzXeGXrfYaua7MER0uswu+qQdQZt9Zzg",
  "brZeDMe22AoMf97WCE/zDzERMNc0GRMNwdYHGxDUT1lOhlNHPxz+NGkX6FjbYft9mGdHiK2zW3XYgshslZurZBulMTVR8306x4yaFhKNTaWd5RvqGb6hgMMxiRi/VQWUNcL2uMX4smOhyAa2iqCB3xgEEeQV1ay+NMvnS6I2mUTD+OsZu8XnIjunjrj1O0VWThOWolQAh03xaSFP2iK6c5va3i6Z9me/YEmz0pRQS0VDJgcbLF1pwDgH7QU5y0C/jmMVBPxy03xAx7WpNIHT6o1K02+b5DkdZjrF9ZeEmeoWsdCC2VoQKJOW6/hzhZOr2aSIgKxWBpCgxxPQGZiCMicY1czfFYKlIGO7EjxUIAPaDNV8bEDC1mEWV48kYpREIAF6gdiXDSiwrS18oY3Fn6tkPO65Mqbp8Ww8W4jpjwlnwiyK5q6ZwpqUeQY2VxhmZaNSA64U4G3JPAYPqXJ2FszqcnYWVCr6dnFBwOBwNjWl8yGoBpjEtNS8Ee0gwxsGzfctm47KyaM6E4Lk6ss6/8H9jXu90bCErti6xkuij0LrMbBf47QuKRoaQtJfRIvPtnaACI66ExQwYc28bVUbXEbeYq2+SXsglNBfj/sZVEf3ISgsQlc4DpJ0aaixN6SOCme/caTlHJCwXzKSw6UjaBYq4Le4BXHnCTqmULRSIPQMtZEsJKUZqzxio7X1HwRDdOXWYaZn2QTSRYgP8IwtjKgVFJDUgW1GiDMFEtaxO6i2+GOMRiqqJUIPHB6FtbuWicKkJgkxpbx1zFc73kDx3cwLmVh4VvS0rQgcqZjaifMDA+fjRx7pm+qZgKA8tQultZZcP2ZLHVUII45m450a22aqX3YyXDKOeNH4wl0CRuJ3cmOp6bEMOcWnCRgdum9yAvCsGGCXXJ8FuUJ3gPuolVX1BAKrdCRSUcIwSTOwz8Q9yqSmoUwqNj2BeXur0vY7oABaGfNekNhVZmO13TZ6rMzHa9s2BvdpLcvv5WU9oS3rycLXV40lI8Qo0GDQynaU4gHDlrSAOeas4CMrzCG26jhkFC2uuMbLoH0JRFMFRiQ2CZhNm6vl9rbhAc2Ij5w0lts7Jt4FokqcAFgIv88Oqfh6axVr/mh35pV5YkvycIfAxrtOBB4zGLUO2POAfrRgDEk9E/nRMc1S/bBKQzjucNmQy/INgBbwpRoZYp57dSxVU8cyiQeRZYve8pmeY8aAMJ2pfXeIvQDOP60LhtmgTJu2xoWFan57DIY3zLaBuuEpyK6OFAHYMnOwPH7Al0eWA6mJl8SYSv2Fdcu1FPAWzbrFs24UGVxtIDVV4plJPIw47HIGicOEs9Kg8wJZQ32TNwMOmLunWaeGt7SzkCooeI+na5N8klRMWC3CI87OcjvsDLOttU0zQ4ChSB5QEWvj2lsOiDqC0YpgokF7+AGd6lAJGSbJZcaCObRNpDctw56XwO99I7KMpv9RgB+qm1AK76tSeL+phA8pUTsmkYl5JZeVDVyf3Yz8o+U3qwEzV3XiuA0LfOIGWdLbaYNgJiYyaFvK7Bodqmq7BR08/CPyIm0QL4QyW/XjAGw9HUaWbNZaTDwSkIZVyMSqDUjFan6Hab9aA9Zg0HNA28E/Q7/VAvFUazIzCGlBAZUuafQUfDHp2TRZzRaVy9kwa1sftDY5V5+GzxoU0JZ+4csWhGCd/LsmQUbNh3tHJW9LhJdtyNTq+XcdJvBqO991IBQraDQEncmCxPxo+F2L3+WmIW67TfjA3ZGlAFo5HBIGRUikLTahaWHO2Sxr1W9o+5yO/E8ggk6lI0/SNL5ZzqO5rW+qs9gkq9nJSHhftnfrvIUOeEJfs2qCjlCIwb6s2DqKLVor7QL7/vao0igyxW5vUOF9U2ms4ErFDh85HxWYmv0KXf2GbsHcBhfYgIdFJuBhkQV4qA3AHUuNUGu16T5phs1UhAgZRrUuPseEP6owaKwGtoyqSnge3IHfrkEe126l9jKwfoCPE+ShLS5gyqHa",
  "zFdUm1+ya5czc/j9JvwrjNwN486G0x41Cp4G4cucGS8/b75UFj/z6PJaSKHM+x3n2NZ9VsetiiU9AQljKTaZ1aqNK62MR0SVHjlm1ZpjGjAKSqSVv6txtb3PovYJoWKHrcaqRFLBHsoSs+AiIVK36uc8ISctluOGLQdib6XWmEfs/5zhjmpK6tJ8UOpi46CWqgg9ztfUbD9ezmPV0/KhIHxERWttj4WmPlQa+3DJ2r+q+P+SrkQhFWnW6fpo1ZvyK322cWf69RqdHKK36PQ0xK8APkCwMaN/beB/WBA0G6H4xm+jgB188aFp0CY32myPsH3NSzrUDVZw+o0GyzLYuwjf8Vk/DuHXA7aiyjepX28K6aKjpKruPJrG48o4vlqJOI/ub7Sd6RSYuEC8A4mqsJ5WwIQMvePEFEXhRqxDcEGzIoKYSCp8pJ6kxLbVO/zBik14yLZMv642rm9CYvQcN3nDYnOknq42Vo209QosVp8r8xlsmm0/Yx+aTJ/dOMMx7L4q0DTk5E61AgNbur4L/R6gOSgsHRb4voBXBYEV0tmlmx5Urd/R4twO7DKI3aW7sN2sQNFLkFFjYRt/Ixag1r6EBlOoillz2GKtQf2UVa753gLhCuvXalyRvtShgA5ZL9lps/yY3oCbqwjJU8gayxp/exlk8QgLs6k1auKS2uImUYstNwI2fmiDBRQGMUA29BXedGHtfauAk6pdBjDx4A/WiNdZf+RAUVvDDtcgGsM/NsahYuKDdx9l6WnDwQ9URmHIvxraWIUu/MtknFHNE2EMV9vAVM0TFczagQ7R1dQxtPdQtNStSxXQBtsgKAOJQA4zdyoEpVDc1Bo1LmVdqyA1O60veZUV+zzK0WbYOiYaiYoNN5ZZHiEeHPoO86cdrcWkM9AUC8a+vuJDvAFlny/Pa4twAwafXGd9xahmWZQIoSSteV1+ykkxZREYXtEAVfhSn7bZ5cLvBBFQRSp4bRLHHQJZhi1LoRSIuvk+0IFvDlAticR385znKvEXBXJbOuy2JQ4Da6vDEte2ZQ5FwyCWow4bCVszYgKM0HyYjTIVy2SAbLRi2QoFwtIUgnlLW+KkHVcrdZOEFnyu6QiscXwyrcyurtyHZw73DzqnD3RKLGbeZoB5xZwJDO3qJvg91lKKpefj6LNUtpmKDhinhGyZAsUcnFBU8fUwy+cTNZ7f8HbOchWauvcFzEV7Y3jXwkEYylLjQaX+vv0P3fvywcAVZkAMqrKIl0SHRNJJwSB/a6O8fVGAyzZ4wEy6lrcjIQ6gAkyiCLsFraLNwME/L8tt0rpl2M2gmbEkazzk+tp0OoaRqlQQVjP+601bxN4UIvZ6KmIPi100aCbrL1/GGQU3HA8IyXYsmUgTbH6rbliKBWxIgEhJ+Gw4hhkWCqIKxH/wBKNPQtasxRefys6sJhTyHb+JA2z2yWaLBX0yd5brM3DSPiv3dlqpie+EQZtsu94MrIgjzXZ+mqLLSmaa3GXF6LKyc56i09O6cOloWvrcoh6rTlGPQSXt8f4O5RwVOltEg2RWWSExi21OCi0e3cLHELmCzIBklQmLICuX+bHFb1pRE+Jb/pB73XZaRVKr8B6DAUjQQMC0LxkL+hyGIAi4qXpej8DCuk4Ev3qHPxT0BHSZFvGfOXZ10sa1RksHCzaFGd2FyHFZubzJ+KvSPSQEN2yDWsFF22qIDxXTgzesBT8cp12EZBp5yQmrk9KGKywdshuuNNlqCA3n7dnYB+1lbSNx0CKex9HKEnmCsKtDmVjo2Qc7AjsMRi4kEAxyKly/Ui8YPeFOG5O/lLfGYj3OmE+znpcONIAToGmeeHgnsd2R/bLCUWtOafZ0RloM1QzU5iEaU62KrGm95br/yFm3sZSC7bJymoSAhZBFr9rSdKKgEth8IfJVRlDLaJNFnxADmnqQut8cE8mLeDqmGoQZi/fBA8Y8WYnllwIjKtralm2P9LKdMUdqFXhs1DMkg9QmLuFtn7E1CGAN",
  "14ZsBWxOy2dfwk7IAT6CJSjmGiTasOX/R9448ldXhiUXrrs8AVDsbzIKL7FU1L7TqrDNEHs8tFQgCjr0NLtpZRkj6Ffm1LdywuGwwB0l550aFhyUVlYOnb/XWwX6aa38eMAxKiMoAJsK/YH0ZBaTywidAtlKUBR8DQZcIR1oHyxfTbWSMVKms1QDrWgH4aJbsANRTTVkW8wKgTOxYU38UxdEExIc+qBbUoR9SStzPTQwFo4IvmVpD7o3TC2wbEVAGw4idA21EIaqw66OnZpegRW8fpaZYFchbwQx8xlptNVrRcgLxxAr+aFNnsHuNaDJVNu2dXBNVAhDv2ayF8q+d0yVfMsZlxm+jd8Isv3WuQfi7Uy2WDeT7UB1nR1UwBLV7ASkJPR9mPUjslZESN8zGyFkrz675zSy3WC82VFV5HgRdceeCq9Xfh0DIeCtU9eNbM91OcGOvbaqJe4luyMV1YvdidjD7DykcDmrbvnyWC/F5QiJyNLIDpaWH640bCDFmqsWlOrEwll2YAgkVA2OW0qViCCF+IDxhkX5M3ars4UxJKsh0wrENEOmEyibYGxzA5YCOLK4GdtsCg55hZMJfPXl4TgTy9FsPkfMoH40zEYNIpTeNL3zpS4nA03vYXZZqef9E5uj4hA4Bo3R1mHs9DgupZOAKd8WuxIGpr2RuW2dogKmwytI72pjBJVNkz046pZCCivaHhGdZluud9jUG5ZgTexsvfYSZgsSByXDabRaL2JbXOtAokZgyU79zfaRgUjZ6tpvbMw4cCIYWWgHO7vk6GB1AFWnA7Kpw5Jd0wQZl+BlHV5wDDAtKhxA4Q172Va1XYESIsqycjV8hO087Yg7WAl/l+NkEC+WldFskXyZEePNavecaZSyzJSxjuo7LD1r95bSjYUPGEi0rdZ2FtPtSUPUUFrqhLsct2sPlcvYoYbFlhlyeO2MfVD9oUBRbdvSYTkh0FciTEvlUM+p9BoZlV6RgZ8Va4ian0eL64zPMgKktRgsDZmT9O2sNgnDEidY41PQtgIGEKrvNMPTNtPYnVrTqC2abCOoCWqJFqxgA51mDQEQuAcUNE21G7LF1pjr8cEMrJ5Rv37KBUUTlgCxjungcywG7WS7r4juc85eVRDMeS0E8Xn1fCTI1iYfxTZoK25pOV/M1ivL/ob9OqsFhq/Vy4awufXbtFJ1IqQLou9gSdibCfoXuAmx4S3oKVDBPuQIDR++Dm0RXQaROeGfxXRjjZ2a4P3EKsy6UI757RyjQejEaWpzHZbGOui1U+FIMzW4VtW50bokZ7gTEB2VOn+HkQm7F0Mxo4QTy5/X0cIIi/QbdGkF9xeSI2SjboRAe4QLaddpYWoa7BrsElODjL7ZgtNMwMFK8anDXLB/adAcE6JvErPeaGYaCTs0uSo7vrVqHCgDpEm2JVoqFum2W7BAarO5W91qieiXFgKEwPmlCacbupFEQ+zkE6YQ3YED2WkTEQtBnVeDXDsVtEPdwBYqqHUKWsFwcCG1OsR+B5CytHLLQzOjs1EVUydyrNVo5FviJWJdrbJvWK7i1Wi2vJzNc1YABYek6FnePbluWNnAt9Jg3KQHdEH4nkam0kb5iRmEApCnYSGpecZVcnn9uQJLDTcTsrH2spG1bXmQHioKpVkrjkPxjbeKMvJ4GQqZPk28COrPtncSo2ntdIMat4kSgGEcfUKcEqLVethMQwiDWEYo0Ao+CoqwRKaASm59jVuJyJ72G0OYNR8Vl5l2khNDLTPR2ti6PO8fAdUhnRp2RaqOoJu0ndAB+DighDLomjI1UUzIh3ltQDb+Smipt1jFw8qeU2FdSYfV4Q8dH5mGo0yuVotoOcoE8iwmqTtMpF8KajIUruSXlYCPioyflTstzff1SxYcSZsxwvOCDjZFHrv9dgJJ4bQe8tuxCvKs4ilHKJU7VOAi1kLAaimFY0qkKixMWrtt+SHWFB9BTXeURNPhOK5E49h2OmYrQ7hUVIhMNo8TAXsb",
  "7CMgwjh6dSaPM/uYd0IV8e3vD4O3Wszmo882k9V5WbdIdRUculkUWDXIFGUP4pc5kJDGhkXBhYj9eR+0LjnUMNQNPgI/dUAzhWBQ2w2Oro+48QheV+dVLfCksdoRzehWoHFQzQSqnaCooTZMBzetLLZXtgfr+e8czokGwb6GsAFrP2CGXLMDoKyXtgA86LBYNjRiuBBN8rJj/nbqm93yPmHuq7hwNJ/6Hu6Mbt/IU61hoN0C6EA3FT+NBpfZ8MMFA24+OOBObrwZO51Mq7CgaLfyfD8wnaGfgKdVSy4u5/nLSqRhtxWGQIr1tm0o0gLJU4eLnm2WCZqFzcVCdp+vKrXVrsB2JltlOSbRiETugJ2Ep0XAtDIGuJYjsHDBednIR6cCuuq8lB3eRONxvMpAWOt9PSP2b9jWDaMgG+m8bkagEmVy/qih3Wg+DlsBjdPINiIh94YQOgujTT4CPta1TPCN+lhGqbK0zog1UAMJiw/Drq0FkS8+wIF2oJDrBEyNMjGqo5HXxnjBRYz0CqhXEZVrPkezaylq9ZdMXA5UyhnnNVUER1HnSzTPxFuqm8K9Fhsg1sYdyOgJ19mx/oina46FOgRB946MyXP4YdOuBFEhuKlKx2eLm9BOhtFEMowx2qpk20IcDTHFrfcFeVqQQ7bacLt2VFoPz4kX+Lj+/rvq9/TWYs48lSPrCPmyrHi/+lUbr8xbXL9pcCUZyFk9bpzUtrozO8qzJ8b4vX4tTM3U8+/sJ+ji6BhdZNxcdP+c5CsTstSTWcLojZm4RtU5OUEdy7hdN1fHqzQ8nXre5GkydlXPOt9/h2eme6hY504nXWepsUjbD7h9DpeUPvy/iXu35battUHwfj8FjDgyEIEQSR1NmeTIkp04lh1t20n+HUU7AkWIhAkCDAFK1qZY1Tfzz8XUdN/t6Zrqi36Avpqamuqq6ZqHyQv0K8x3WCeAoCQn+af3jkVgYWFhHb71ndZ3aOpCjqHk6ZRE1ArQB1m0RZ3XDK+c8UNjxmVARv1wSz8UeXH012l60ZFNlGweECCYFjiqoS2qrBNXqCmtq3KRY0PN3JacOVX0giaT4gWIZW/u4TCFoko32pCLYZQ1C2tnLtKmmNw4GEgI2IR7Fc5CtfGcByGj9YtlO6irKSpxkfL5iie79SO94FI9rKDkxVOaTLLH0dujsTA+xhy/AvcGg5Xw3FbvNHa5PNGAvE1VKQSpnqC9wgoVZmi7TothGEjQABrPny+XUvUGV0eLBDXLDVpqCiGl+0btYvYbDUQvCU5JDFSFL+hdCr6hJ4gAWkTK1a8TjBCHoCGVakq3S7Wa1CYTUvX60+d6gitU26LaAe+8cvAYtWuaupFi8DbVSxr3GFNqyg8/1e9oDzY1dwQM6GCkPrK9xwjMRFCcuZAjFMjCnS0qxF5qXLBUtPmCRmRkhJDT3DiSdYuDPDIGaSpE1DdoesMbo8QAXqN8h9GGdNqW7e9uG+0bh/RqrIRF0dxCNQRQol5hRkNP7wtjSaJ4rFfikKdRR+TW/dplANNRjyV62NM0ygxUrqC6zgMyPOLVo6Z8JLFDA+6BZVAd2uN9b9rUK6xO20qr/VWrB3t6dMIWUaIYTVPQu1qjUgYo5SeuptBYo8Ixpuzey10DAwmESeiDF5EjU+jPMBInwUz0aHtTTxvFlle79AUPXLg16DYYmRg2a2pRNwmjFMPCqZmm13SMFtVR/ow5f08ZvVBaHr3lCA+hvpg7/ny7XrjfIXbJvN8p3O9uHeqBftKjOZITL6kYATMjX5GFTPIDO+YG0EC0eWQgKRmGRX9gh6eRHK0Uwto94NEo5ase+0smluXgqAqXM5mPZ3qtX9J0Kb9FvZf2+NPk5aS3PYGamYtOUSzqVDEhmezWZlOiHREHTqGzl9UPNnng5fnYZEaTvNpVG0AQDCg3DrQV84EbisAdp7pZR0qtEazpbCve2GX8aWRhkPO3uV39YOuQBkKmcqoycBiqYxSvSc85o3vK",
  "88Hwsf18hxYmuNG4g2Aew1BqcNjk4Qsfdl3erCzfrh8x52ji2qfEdqhZ2HzxfBWfxxP3kJrbzW3BdI01YG8ygqPzMLVYzLkVz/sV8L4QUoRI4KM31CZzODqcu/zuS4PfvTII1ubhDssqqHMTW/jpNoO+5t23dpegafPpjkG66cnCmwRtTI3Ztm233fk2Pw3OuufPsquBdYEcZduOLlLr8Txc2NZVFF4/Tz+1bZKdt+A/qRxPcF0sID7pKCyryrm0JjUTGPtAFKGGCvBg22a0ZxZjjlpVHgBHWhtG/X4IZUDgQrvzeE49XTzbgJ52zlu27Q3S9sbff86+cjAX92T+4hMlqu3/chJd5Clg3skwuljcnv72H//n3/7jv/72n/79b//6//z2f/zn3/75f5+54o1x+jH65U3ajy6jcLq4/e//9T/c/vbv/reVbblfufC5jZl3mWBe+n9gh25v8Udn6YY2ODW2eLJui/mHe0oW/BiG5AMmBXjzLGRkQWgNPCtKJrMc8wXH4QX8+tdBrTfr9eIQruOJZwGcwhX/vewRBwxXeRpk+AvUHAQgqOb3gv4A61xEQDwxA7EPWDDDb/mjK9sbpixQbz9HobQvd+uheYNyy1TebCGNlDdNull4oxTHvwQ0mGCmpi4ez4cprtifA0bNPw2Iivl1FETtq6zIl5jJfC6S+fbTi9kYOuXDfg3y8MM0DH8M4lE4hS30Nu2HLynfsv/+m+9+/OXDi3/54M2DC6AZOT5rRe1OBGvdD38I4lkocqV3jddevjr+8OLdLweHhy9OPrSWH7x//epk4foJrDY+dNyF6uUN57edR5dO4P/yS/QPTGdPXp5Z7jxOXJcHsM8P24/q+zLLM41vH957FMlKcENb6fS//7f/df3s52zDz7EZo/MuphYfYx7kMHNsv5cDRPVmeQ5Y04VO6Iptc8RqW5iNf0WJ7b3IB0YSZhYH5kcJZgl+Hl6m09Apzfk7kE5h6OLuEKQdmI5ZEL+cBgOs5kwChzGhC63KHPQLNabf/sv/8tt/+Vf4cPdzh8UzFreXF/G0ftZut4n3At5q/2HjVx35t5iBuCt5WdjKIn1EcUJkAmyzgzR0Z5AyPOQSHkQi7/Zl4uSnjTN+mihoWTFazuyew9z4cZgM8qG7LxN+hzhbm30bKc0kSBTWgCLYldD9xMWNCI8At4vK8aCiugWly2/grWfHIQ55/8+b1gynT2+5x4QY7ttwPOSwHfjYHLUKX2SwoXkM8cVfZ+H05j1h+3Tq2ICCgAaMB7ZsxqrYt4kTuno/e9HaGvQkSpJw+s2HN8dtmITI9bBPMFnHUZb7Qb/v4KTVkJ93TeRBIyn14iCOYQskwVVtACh0YkVAM/AOCCASFMCaRFd+rYlLIC9hbZwSSQoyeZX36LntqizoYbujMsyvRqdhJTp1vVxmpUewU3hw3904/e2f/+9v//yvv/3z//rtn//tt3/+n2dqdws6Qutv7vScc8cXKiwlrs91lvrPBZekaucjg7LUVeIjBp4TeynwYOfAbo1SJ3UX566BMizCEu5+YsKzeHw4jOK+k3mwCRbGul6vXNeAcVvgo7INpanSAgFghgRZoYRjcWtC4Gev3j6IW4BxkPGpWsMVSyU2C4A3IqvCYuVrazCj3d/+9X+HGXwsVjwvrLJ5286rl0Q1QHg4/1MpUTFTDlk/RDFi4pzG/j7qwYMB7EZj3T7CuqnZdeePllfw9lb1pZf2b4xNfoHqP+i1A9wUcl8JLJrt3t46q7a3FVg+1MPNDMKHn4HwY3WwCHdvFIf4F68JUrAKPEU82wJBnM4FAPQQNUzgawYUPU4R+Sx/8gtUoXr0yaQGQLgK8HpFwOuZgHfq+37o05dxkbIz/zJKAP7bnYwW+MPNBInG5tpatgRGJVZHUsF5tZq3udtAwerTirObZuPFFukRSoE1WCuyWScxK0EeOangGvbz0+Rsba20i38HkGE7RNsX1XMOAD1AFVbQt4aN4oQD",
  "3xh6TF3dFS8PhCxBCH5Yvfp0VgCP+tFV1ZMWSDiOH06nSHpcAWrQ1nATrrOQoL6WRznJN3nQywTXBXcDuNV3WTjQN4TC/HEKcqxsC+nRYGj1UCxClSB0KQ5gNfE+nY5JjccCUhZMgZPoUFWQjrI8nND1bGyB/PUFmS3g2uEdLNAFgz59JBxP8hv4fDSomMvQ4B/Nil3kd+hwI8SZJpLrEYJ2F4gWX+btRw0Bjh/StgOEYM5l+fRmDhhB4YPFBXFpAVOmNA5BOpwmji03uxcAFdhPwmvrzYw1Gd/1YDRXgJdFq4ANsOm6Nw1hvbP8IInGVBGAahw6H1JER37Kb2mAlBcv4hB/vDmtMWKdFrSVzXo5UAC4XEhG733aPp2PWjatrO3RSrTsb2f9WWzls0GQgQQaJXnL/jCLo8zKABGOAPusWR9DwGeeNY4y3zoKM8Bn1iSFJZpar4OPEazbt7MxnteMWyB4AmfF+118Z+HhN1G9matvfoBdNAhiazyLg2jpvT7sLBtICT29pTdvc/EG9fM2H4h3NyImMgGgznHo8rf6sLNoYeXnjlSBGJ9oDEYWjK1ekAcZyfbZHZ2Rjd72Z+EtMI3QQF76+trao43gYhYklb2aTKN0GuU3qlcnXIDTTt88xUnKSWXEigb7DOjdRTwDlOpwh+ATG9RO5Rfk66L99+K2NCBRC1r6O18+rmysl/ZSvWDP8a4IJO8APGDp21aDzJ6snz8937Xeh32YWyhs8v3rdDyJw1EGJZvLPeFRQk/oY5XdYK227AUeoFob1igE2Avw87IzRyFQ2diahMDufAxQszIbzab4Ow0vQ2AfMuCXYaPC/5Olfkyji+EvdGoJXdFt39J57S3M/mgaTbLoVrwPJfixyu4yVyG6eww30Ns4GE+iqfruqT2bIrniU+blJV6ceddJe+Pvzmw6gG19O4wGw9tx2I9m49s4vb5FTfsAtgXN9C0aSATDWyCCWH7bi4IscGFFtcLkI6kigE/3gFKfSf4Z2D7ASO/DHKWSRHLx/KyPnPb7VFadgbB0SbyjM2l3HuX+MMiciQT5vj92Jq7JqE/w9b4/wqml+ejOWjMhfta9BkjuLPuIJogLvWrPgYmYeDAPFzDZFIPDthf7ohm1d4CBnPgpPc9ub2E4fpYCihy3O9cJL8eYW0VW80rWbKt35EAqXoBpYAlk3g8vW1diEc1xrK3NhOjcaXS59/CcCRqBYd/HH2+EbwEDuZCiipq/vpq/vpy/YSjuxf7mi0cKfbpe3M6M90MNMKIN10sLNR5VVBFahnmW91uJdzEErihpgXyTD9F6L11oZvcDg8t8QeBCAp4AhOLLmXw5XrQJxCIvx544fW/mTbwrIG1/hevwlLtw5s15Qmc8VRPvEsSO1pWmE7e3dEMbHvjpit2JaT/DPIJZV9hYbkIxTqKg0TTsmw0v5OjPH88TYAcmOElAwH1YZ0+un1g6WDjX9VFT6YDssfiLRf97PM/0ewio/TKgenKiK96NBdB0z58x5sikxgSFcjR8yiycDLvzLJuNx8H0pvM6jdMxII4oSW4Cy0kB+6QgtLiMVHWTqGMRrzwDXk+2i0NB1etNHMJHgukgSlo7k09ov1WffLJF84AzIvgE4PA1Kw/GvWAIl/3Iekvqb996DrzMEApGaZYiJwAoftbEiClEBixYimACf6dZNAYO1H+2AT0odINYvME0Ii1SLGewEir4dmHOn2hvQ8wZnSoszhdBdpNcWApc36SS80Ktzi8O0HYcieij6LC9PpVo2nvnNF1vfh31BWuE2AdAtz0HCJsGrdMzFA7m43DcQ+CGW2L4TqGKl5y1g+sgyq2TaQq8UAjMdOycfnDO+72Nx/O3iMDTfvqq7y66GbCc46DdOHc9fB5dRbiCGVQL/FF4s9gAsj/C+TkHUYL4R+QFHd0J2NVDEFdFP2xvM9wu1jR66Lpnkgsdu/PQUDr9CAVFBWMGgg93TuAVENQAGY5LTBvu5MCHVYwG",
  "SRjCeCe3t1W1J2EK9B3pJteV+1Ei1S793vmuqOP12yZ2rvgEtwmYEUTZWfuxPw59Oi+eYq3XgDNKRSfwDhWh8ODDGrwOb6CcFsCbtJ2x1/OGqOApwCyJKWI7EmwC7E6dHsIj35q12QrPmkQXaNRH/ezgEovFIZC/xC+IV+kcyaKR8buo+rPQeK42mbTtx/MRLBieyZB6hO4vQWwB+IfSjY6FXbkU/IZVUL5eAq6A1R0H2HGuFodXYazUsLL753qL3d4+Wd3G8zBG2asfWMgsp3lgMRSL5p6I/fl4PoY5TbsDWDUvABIqhu7ibn08J6RXQkzwzlC8TXtaXO6bgHv+DDeHiUhsK+oDdF7aHYFYn6WxfA6EiSTGDNcs6pBEA+ON6O59FEwCdfcabhJ1p1hwQIHMDKtHxGvy3UYaq49WozfxFLH9X4lAxEsEwrYlritKXIpigcxGJBF+/5AUttBaynOEFAajWECNfe494VLe6E8UocLOp92Jk3r2UUSdQ5RPdlt/Q56+H02iOBpaY+Q4J9AjPCa9jEZBFkHnCEg9IFnxzDqAClYvygKsO4im0diKkssU2rJ+HAZ5djCZwJNpOAp8m+DE6AGwH8toQHNDiAVkicQfHvAquU+Yk1hCs7n+59PekzBBiJ/BkD8Cuu8ZdFITYk138Ru4zaGzE4H2PPFjv4Kp6cG7ghoBKUXpBKe1F8ImgVm00inNLRQB9QVanwEQWjc83/RZmKIiUTTJoYRK2kGrQDQgSgnjDGrZJI5gAxaqBDXCGLPuk2esyhH4SRy0yXqoG2RMlV9mYd4x7Y6tA6AwFn4MQHaqEAW30HnCqCAC8pW8J9Lz4E+BmABL1GGLCkuQ9hFyL8XWK3iPoDaFgT7sM6Ql7DyHy1i1K1/VlS34VwNJBJfdBrSCXA+vrH5J8iz0FycE8BoT3qv2hWN/AfjL3T8JnSuPyJDrQeGpMdQzGzhnEF2qiv0UuHqgNKSMOg4Vu+Hh/ZsAVVeu15s6V0artFZLjerSYpvAS3kZMDpmgyBEJdmsN47yNrNeAOjzMdo6XIHMeRReBrM4d6SKqYej5MnwzemCT+2/dnreo7pL/BQLFETmstbQu+y3LhftdwHMS+bu90Mg4qE1PI2ZNTgTjV+DVLL/Rg5iMjlrEQ1F268rrfn7CP27CqbWoWB8nOvTw/ZHH9+BUfvw2u0tlp2hZOOyyPfRp664SlU2aM8J4bSufPrl594EGCHsr2SMstb1aXqGWMdjbNT6rvcxvMj9S+AQXyQ50JDMEUWhuL12JX5zTj+ewUx/JJbGXXjHgr38R4Lz4A29AWnHj9fWHg0UL5bJ09v5jXP+QeIVQrKAX09eHQLWO16IPWiRynwTuNAYmMl+kA0BXf7quB5/6KVT4g6PSCvwEuD2CKZr/8hH41bg22xeKdv79v13b/0MBgJ4/fLGGZiC/+lH7/AMRP9LNVTX/eiT+i77McqHDqk8WjaAomoYXpFTfiJGv5pfzs49YHvzYdpv2Sffvf9ge7jDWkewajfA+Iu5YFFGiCsweBjxiQ9EEwlpV0ze2hq8wBwOLMRw1kNsH4xmiRB+LCeP+sGIiVhfUUO3BaKEakxgZc+CL9iDNO7bd0wzj/EA2NZffgku4aMfoMX9wh0dxHkHa2sHzgksveDoaaGHvnBG8exwOoXGaS813IUhuNPuDUkMF9tLCOhaZCdJPTRUBf1lYhoZlBREBDzbyTz4k5yZKoZTm7E9WhRO0zieTUxNllBmoBABElmROKwUzIC87acmC/h4/r1jv5TvARyhS0/LetZjBg/baDxtWgVmRRYKDe+G1PzKcs3wiQJWkso7VnPKG9I2ihvU5QGa7/jWIRokArgQGdKCM9Fs3BYJqpKRDcpR7xdbsySfjeR+BJruW1q6F0I0ctkgePeCAXIZz6Ki/P9sI4LPPp/lM0H7oOJ01rVex9EIZ6NEFju+Vj5UyCr5JXssmSL5PfKJIY30JRsJWMYxQWVJ5dS1",
  "JXJGAi1kl/7DZBcBP58hutDL1niWw/c6H2jv4qQW18gvyS5/hGFaZg8KLEvzTp7lPnbFbJSlnl5wMbI7r0G2CuLooTyKeJc8HQS/UsmpnJe5kCbwBulqfiMnBuML0StdLxfF9EFdzGwDgNn8NaysMBj4QG46ih+4D/WTqsTA/t8D8seT9pbQmABX4AvIZmNNzRrAQBDMZ+3OTFL5hevdGKhF7M1+xJosTTeArxFYeIZYeLaMhZfGQzi5rKMKDJPFIsp3AGG7ygInb8OeUoSe9xX2PcPTCqlTIEVK3O7ErBgA6TtzFUvxPE3jEAgVG4wJand7+yjs+tP0umxA9mMO1ADKPaI8AhHvJ8zytCP+vb0VBRgN8UM0DtNZTjqoLHcSELxEB5056cMzFn2oa3DDYuF1AJfXgCgAEyBPubldB3aHVHeC8fg6b58ahtLKaHrPuH66sM+8OOezWH4tQBV1SEwLMCyhg3/8JL123PXmdjPcZu6EVHzt+n70rNHcj9bXi2cg+sXvPxzCfMAywsVLmJG/hcEUiLgsepMmwMS4tQjPMPYD5hxz2BSv3n/3nlgix1XHHLvA0ElbsYX3U44mueprwbpdqzc+1Ost+u8n2Cx5eox+WyE+F43ZUb/26sgGqMcPo+9PMrC9G+hUy05mIECjExiqw3/CQF429BBm13sdtk9P7fQKxEsymgBxdjCbAon7ACUjkNjJ6IVM1c+8U3tCnmTINh7xLoBqvSBC0xjpIIfVgPpe4pvv8ddsitxWsAb0MSKD/JMALWigDuoIfoR6aKBsOsVi7WnwkTxmROV3eGsdBxMyxC/51v6e+ldpDHQ3JAeJH+S12e+yB97ZmZfSIp0j3unDjC4EqyIOhrE4TRD+38ESAcuEe6Z7LjXy5sPFl0DXcfTXOPpzFn8DnzBSlGTmS7JsAeL/NAKKDyNiRfd+CYmcFBTdAcKkY4+REqL4dVrH4z1RCvgMy22ADlmUUwFBRNIeqP1zTDvg+3fH78lt4ySYBuPMmY9bIbJ8UXeOBiTRojVf4H2OjCK20Z3nsmywMCWAI+8EJADkGY/P3JPb22OfZTnnyN2HtSejBjzuGrbtLzbQIFR4znXt9WPYAnIXLfY/OW5BG2iQSmU8w2S582zY6Cg/DICMSYrKsgN0HYkCVEPA82cTIGDqa6jR4T3Rx0n/kFpHqYV2E7jWUD5UFAGIAS0JqWfQEdeHbTIEhhNgMM1TtNJAAMkjYOJGAJrwYm82CvatQH7e6gGTnLBeDI9wZ2NkVMvvSuuGBrAok6IWAUeOdDzufULm6J2z6SqNqTpflNTTnNJxG91EHs+jrr0G1dv2ekSAhVz9kvIcOHWtKmek3ecSWO8jSZNJ0J2151DWIpIB2KOFyMP2CEG0GD+AOC63XEvvPtsbpem0HyXobtOyX+sb9HppZ0iIlOoPQPTR7DQH0XrAemzoJt673lX7fhF7xmTTOR14xyhh42+3+IGjdudItXzsCkrZEpX4Do24xrpjQHahWwNFdlPX67Vfh/pT3tGZJk0n8CKsy7SfnQ7OhJRtnRTV4cE1mzE9ng9wGSTS7qKXX0J8M+olKy2yjzR3XGwQuaIiw1rgjVE5ICCrR7z2iWDJUXK44y2sKA4UHs9PfN4ga2vyCjCDeN61GbuhaCefutU6OsXxp7lzAkIBvUfdOvGzi3QaUqfIuqSwJaq53mwstXnhNGdpBYRoYHzhlvTUeYn5JTyrRQpv2J4Y4DfgLnTqmqZvghgPDC7uxAJ2qpAjcuDDQEqz4l4NfowDApa0VLVeLUunuVjlznPEFXJZ2TpGrXwysQUeGJPsBkifIG+A4htbN2hBbUACGgJV2BVmNkIQg1d/ynFinm3wS6ZUhSBFlZXI9bB+Hwaj2eQBPUeUXewqLg+j3FE6niUomauOSc165QhhcUmBygPFSxhsVB6s4GkQfAcKzj9v3CulTDQKAKQQAMQz0aEb+C6totVDVX+sD80DPMZBbROSnQhd",
  "xkGIj+yF5AUyoH95EMMParok81F+yIyJYEnEfJf6Ko790Su21YAJL1V6PD9FfG+fmAobgx64Wjlf2mCk4hIreR3Yne8FMRuF1mA6m1g/HhSV8sYnYzT95ck6XyXkwn5JEp5WuEiB7wmBL3hNmk2c0YFx4ASzzA+MMyhFchHViH6sPCR5PHe0GEFkoh36JOw7ds3mnfV2hgKX6x1ViAmI7esgdrFkQM9c76RSENn9anMHJBHvADDkKlkBN6r3sX3QPaqdFNps1aXtioldAKsAAEVpfyV5KIXAqSQWA6BrqHPonFBboTVFMG5ZDQbZTZiko4VF+OI++nCCBoB9yRnxahFvlaTxMo9jncDiBiP+njVBRQ1xv2h4NxqCQM48kyPfwH541mQ2msVWcxMzDP746rm7D2zcmM7qqhgr9TXxHqabq+N7vklKHs8PuuWZvQDQy20mjx9hYepd+xvsXZQA2H3keaC5VI8nNJxH5FxOTPwgwpPP2ceZxY9srcliwlNUXpFXqNWrDaZhCDvgJe6TkqrqfOE6BXMkvUWKHAUZftPfWjqyO4oNJhyYsbETkNps1g+GVfPmPJ4/dwSEGl/xg1zDa6NOBskGFVUdGy9N5zi0yIu6CKloGB5cSdOHoTB9kMpFNrkIlBXJndALH5Wkunt+kmaI8PEEumV9gY+Adx8toJN8KE0qf1iUm4DYCps5DLMJm+DWXi9wgi1bYHGBeUfy5M8U9EDqwG8XBQZ7cQcJEdhdfHxh2NESTzRGXmvsI1vYn4VSbCxg+Qv0xm1dBVOnVpuGfdfuGG8srDi8ht5JYznlkGeXALJqJYfGybkhfKUIM/iV04ZX95pnkkIPgctdqgoD6teAPK83FkWWFMuXlh+bKEOALgMgMOcRW2CXeaj6NaDws9KQmLs12lQbdyWHS5UVk0t3ks81boDV1RVNbteo45pTXBo3rTUZwWB9wedSXySryzfL/DK+TdxkcdUqZ519He6a/+WWlozvEFEZb3GbS/ZBvBFgJWcK9gmnMxbHEw9u7YkGrl4RVAouJyuRFomyerqdviGTCf7Pvb2do0c22ZzZ9gq5A6QkaZXYW1TB/iNYcSFSQsMZdAHILfCSbuWeKPVeKNCAOmlLiKWV7KselERX/amCBHv+LDDeJYRqDafhZVmPwkI/yfskBdwD8cdqbzCo9kRpL8zyO7cNCZJcrQJ3iSeGFk3tzaASzAwubfXEIptCtlArT2+E1FUSf8OBZDDp1Ov0lPVg9vtwPAtIW2goJqDc1EwUVKTLmtDVukb77Ewf8w9wCa/wp7yqghdmqwwpuYmOswCXd208j7oKhT6ATveXj8/wwVUBC0oWeGm6tbxQmCWK2yKPAJdlt19ti4zKhhSWrG0fEnsXjAOkjM0de6NTbv0uifH76SwfPUBizJYkRoE+iePMUbRHbwgl1JUqC6V054NBpe99CcEWXjGVv/hSD+2zRqteEopcu/ON0uPe/5Kg03bnuECnq14sC6ir90DQi8PaNfDWMHV0o56gNgJXIEftKfxM8bLzxbMN+ItXb2E11c0JkSJxU5gMXapn1SibxnjkmauS4xIPIor1PKmi1yCMRVmOzjqq7BDntRaRGN3c2ao/BTaeH25g/zfkWFDtJWAG+TakbFSGvzgJ5QkrGgPCxGA4JcMKEMA70JZ/1Wb2jAklKwY0DwPgtfYmn6wmWtmrnUCw2kbNVk+7USnQ+vnTEYv42AMf0SgzpY5wsGoUPKvKflWbrrXOOjPRADGkQnEWTiu4VJzIRpPfeRPkQz/oIdkRL8fA6JffNjYBr+2dbRDPudRGkRNlawnmxmXrxWGI/aSbIdHqQkKDs15R+YMeOlldMshYBDNuVfvpLK/8AJSXqk+mKUhnWam2KLUwYmCQiA9uW3v1L+H1XprMMmukYVpgBcdsVz02uk1Gs2y7JVujr5HxqFfoFh2LlUe8bW3Xv3R9tg8BcghSHdugjMM4GsIqABm9QEMTItlCOic7",
  "VP9Zb6rBVhpUCane4OmgC3o/9zo1clKhDrCvSEvUE0u7gaciKEBaJh5uo6HLIcEx8CPWQY52LnLNlN2OQ3wl1FQlB+hhSXXpi/0I+W1f9LYHyB3thMiIJoSaMclqxmkQvEdN4lk62/5Q49gJesiGX3LUvvUcPwJV8Ii02Ax92eNZZONdnmY26UXHmBBocHFOq4YMkEt7C9dcHwwFMFGig9J6eIaWJAAdH4N+pLYNiavXYS+L8tBf8pkRR0SX5qH5oM1a7F9tlw0i6PD5OpweBhmqsY7F80w+9460Zvyk3Xk0uL3lU4Pii1qdOHClsgD986a545x4B+i1ckzHHEyUu86BcWba7dYabs05KRe16BUiyd0D4ihrJ/TDDyTZhWfyKBWey0uuI6ks1BGXUEVctQ6Yf62JEwcQIMolQudPVMVU+x8xL8cjOwdqqvm2E31G1CUdCPoeE/um5PbZFCamRfkCgFm02OLCpi3LUGRuUqTZfZNWBcmIOEHyoiWGCI9ihApjbe3g2WYXZOKDs9YBiH5AAZFC9jslzcz1MH2IVuakLJOflLUypuxw8mBp+4+fJwlGt6DIkEMtnyKpJ/Q1FEyqeOgNfCoMcPr6C8arGjzbwgTgSVVDrEGVSrxWMVASgEMkxO9IAgQFUmsVv7D40jZhSj/otPfqXXsY2a1i6TaUjiOKa5DS2eFGJOfHKjd9viiMC+h+WOkPZHfqhi7SnAmplrpTIbV/Cdu9dk3JD1q79bptvqtDRH3Oh5XNxMoVvE6nI9R7397WKxfxQlLdixu5iqzg27Q/a6mMdkprZTwxF6tQfN9qFVovLddF9N3vAsTim+v2l7ZoF7lpTaU0MgM8AcTE4kh9AjNAgUQN0jeNN53ooYVuNfA9TOlRRjoYnjgTYnhRxHKIOXZt78SnSj6RPRSwDa7BeIqFZF7EVQRralYQRfi8KIToSsSWStYCKx5qDpOZZuYe9RsC+nRdijhaeAol+PhEcIesCBa8GXBzurbgH7+hCvjK8yLPyByjrq8enJ0JRQKa3BP5MZf+8fzwGcBWEg7s1iGqtCdpprQHHxctZiHpybrN1kmHAknydjRVBnzAK0fakufzcqBMqOXuWZQfSTspADTG2eoj3DDUCQC9NxUrzZOlPhNcDcQ0ZqWvGE/u+wjrCgjYRLN4xvpeWxgQgaFao5AMxJjHpc+g7iXKb94blGSJ4ODmKRknk3Bt7ATMaFWlRtW2yri1fN3eE++N4jusfMohe3g3ukacG8F/nBSMdU8olpWICyNCWnWNoFR5OhjEoWOLXQ2kfP/SYaNeZgvThNRA7UtPs4LwgSEGP1KFY7Nw0O4kaDg28DkAP3OOC9lof7kumpYVa3s5WWSIgeeWcFY6M4ZLyl5zqNBQDs1I7568LU3UbNssRn9q5TmEBiJ3Nqqs43QL+M7+G3ROFEY9x2fe65A10GhLxCEnj93TxpmXeVFXaqfJzmhZO93CvSUn5zqwhXuWuKnqzKCtGz3BJa5sFJh3M5THKZrjWa9DaTh4oI2STs72D9bWHh1zAI2P7c5HxbQeCLS+tnYsImJQ6wemaa+os3AXSe4IXylbWgRo67erKFA+n7aH4Z5a9gm5kdK5czLAA0h4g3leNCOgDUnmciPh3/BaOjexlYFoDet5LMpNZIPfX6B3r2hMng6vaJAledx4QgJGXaZvaWshi0rVGbNwBZolfbQPpOPqdNxLY2ywYGLU8W0PCEQ/a82xwy3p9Vs5WjR9owjAQawqVo7CXiyoVYxajzlYKN9CCwEBIZ7Kukepk3kDt3VqH2RZAMRv9gT+RqPZGIjnNBiCZAloMhiCvBgATxNAf2cYqhv++wYIMK5ysLB0ogd8cv4+hIaC/JGlkgzIikBgx0FGfQSZKBoHxrorC8s3M6gL37QOOdEXKwZQgUGjBVQ+AA7fEYY69vpg3XYJi/vn1LEP3DJaeAwtCtTUD/ts8IHWmdB4Ao3fsMQd05k2yO10QltYTN01",
  "8r8dBePIIq85UXGcDgLrAGcHZJQ++4/12YxnhDMmfHp0iHnq3Y/B50z0uThEBnKLwYLPz5hinP/lHAOXXESTCNA1CK0eRfh8Szs6h22GKVXGeJSsUQaaymicQXclf4sBR+9j09CLwDlfbTBjLAduswzPRdQKds9dd/7aGdzjuGEbp1Ab0mzALvvrscuG8L94W9UVACp2ZlROGC+VE8YxOmEcLzthDCqdMFzlNSpsoBGF2+QZce0qpCrsN4/bnWNA4S7j12OMXKjwfFchxmt3f7C2ZlKBgaYCogmoNhBUAHG89s87SjkktIyaGIg2vLztJFA7BlwfdzFGDRrdZMCmfYUuWhQXha6kjBxrGTlWMrJjr8tyuYP+Inz6cwc49HMy2BXGRJ+PIM61hfVX+nhW+RYowA4EHEGHQTL8i7K/Cxds1U675iAeBuP+LI7wWx6pvopbnDSd+Be3+z273Dhmtp5DS6OZudlh+/aDLJhiRTY3Yj5wrWSm0aJRApCYPigVrhORL4x0XV0ZE3NUu1BE/iS6EDUpDciyA0Xk04GirIQpxKpdKODLpDczPtygD1e5N0S+OpR0PfMkOxDHy8w0yNPsv3y1fGjd+uov5+viVfb+VS/zKWYCYged/TUtjKtEcNqiS3V6vJBMMaI4thi3+eAVsa3UZCKBsD7CMtzgwqLKK0xuEOENYPSjKA8ERmKCyBaUiJaBewWA9a1vg38EAMIEuUDkhwEGWwNwyjO6+JNQdgDyuDoXlmFttM08DddbqmceJpdpIWzScgnSBKFohelNhGBjTKJGJ+8T6e7rAfbQ0dBTtNaT9uaBZg7+rD3/eB4t9H7P9X5PzP2eGPv9vLTfQeQY8CoDJwVbHNb3BqP1MVHG048ZcEAjPj9A3gMwATFqiFQUPgwVPgw1PgwFPjxHOzZZvnCpL9BaLxgAn/MVDuGrlZyJHJKvOZ5zPR2Ys9A6BAaNpFRAy8qANzQtIeiN7M/gYApbBSv0BWdSvUsACdIi8ma4jGih/6QtkFdtAWJlys9sz7ob8O0C9/P/I8fKssLngsIfBQAOAWllVfwoozXuoUBmQRGVFYAmuQkwEcn/YH5V46EDEXZAO1WarnAcWpId6tbWRIDFczSOTXL22dfudmInEIEGjjgX2G9tLUcVqn4b1mXxJfrLB9DGlA7eTHc7CrIvVMT6Ja1TG4d8DrvsfneuMyIkkjYmRpQHjCxr7FxoMp9GvRmtiS3ttA8KO1wCGnJAhDoV+kMWryx4kHt3oLzCotEQfqfyjVHIiytWWuAEmEOcAZOI+ucUwvibkEO7lxwJD1OH0iR8I2PJQ0UdkwVIBrH0QnC4DJHxtjfidJD6kwSjUvu9OO057j40z3XQ6F1ExCtkE6BQIlEcviPJYB8ZGEx7QUqN0Il82ACzOMeIE1OocZBhyJHv3x2jU7Dg+OffoIvIQnVTQ93rtIr69du9dmcqzZd7ZALoYqg3hyO9zeVpqKzhCpv/jZ+z9Q3Xu0ZgxakbwGeNiKbHGNH00nVAOAUR9dgVAcNlMNBh17lmMBvIqObeoH3stgbrbXpBkuOBip2/VP964YLw/rSJDm7Ki+But+B+cGM4Aj/MSfgAcM7Gt7DBp3mAqrZxG6fGuyQdMhAg2E4Z+tpjTh64xFMhB60k0SB44VrTNOeSy4Vrd3SqYkwddNxoqp8963iP/+DdcZ1+fpJ5hb64eBo0m7toMqYyZnPKbPwRKYU2jZzZeG10TfRia9vafAr/udX5iuRXSqmKNs3Pbtbps/gjE2LtGam69x702S/qvZ1w65Is4DBVkXTYwPxLn8ZxgnHv8nzS2ti4vr72rzf9dDrYaNbrdUxtVMq/1NipY5LlzYbuEJQYXcJHeFDzrB9eZnxi8wwzHAbx1/gDQjBZQfWgYcypvl3/krOqb+HFtG3vbn+Jh755ilF6MQwUfBenKJ3U6OgOhnNJ/8PhFKo1ytV2Lhthk0Zd7IDoFZ6oBNNCr9iD6FODvvkJ",
  "k97f15dgb7fXaC71BROuF+qFOxeb2xf39lk3t1Hs3h19JqcM2ekbs+/WzUOGUL/cC3Y27+1afWcr2Nxe3TXYa5i5gvsUpgo+dgzowGtR7/skygHwUDZ5Pwkuwu+S77PQ3LKbdWvLOt7eseDiGP7B1fEW3vy0YjsJKJfbKYVWoxwgy69vL6cDw2GInhC0bkhw5a23GrbFt2fT2PmiN3Choc98Ceam8BYilz1GLnt6U21vGeilUd/drh40t4gQ4C5lztspfWV7h76CP7LK1p6JTeqNp3d9BfaGW4Ws/kJ+Nc7Wngf/1cklxGlsbzfx9ql536jvbXqNPVEET6mguVsnxyES0J5RakhhOY5Smo09fzzHOd1o1nbqCxrDU42GAXEbQ4CbDWWu/QyDMpvv88vNbXgDH9WC5GKIsD2O+n3g+i0yBbgEIS+Gal+HgAYj4GWfIK+YWW+B6L1LgQV8guztNLoU9TPMcmM3YVbZP7GWIeAlAz5SK2JgyzA2AFSH1gZvvj94c3B88I11+Ord4fGLZxvYs87q3m9ubf/5vd/dWu79ThFqefWX+//+xbsPr16+en3wwTo4effi/auD96/uHcRW40FL8E0YXwGneQHDOJgCAoeuA7GrVc++mOnt7Z0mINrO0Sohvh/1UAtH/CpK7fd2drv5bwAvyNyThZpg0Zo73Z2d1h5+kmuxKQeIzTEwSMvzrgCLsTL6IqtA/8aIyCARSYPaQpubtIegCLYkEwr5bF08a4pnD97+KyaO8OCfucpbS6vMw/4Y9CjvwW2gTbYCpX4JtPpFPF9beyR4VeNdWwS5qTAXVJWFdVexnqstwPq6Dh/0q4VYybqKCbN2dpvIsUpkXdusM+tX29wzSKlJS2E2psgiNosblYkB0DdaFITfP3URkBVdCY3IltGahK7SOvRBklIOUrk5V7k5SciaEhWYsOWIDH1dDVqP57s72+vDrzb3Fv82uFwMqHmxGQBzT2PqqZ11Xoyif//iPt3ewcXlVMnE5dYrsOuGWWN7bwWbg3O8zOPsVrI4hvxT2wRuqgG/DWSntvm3sW1tW8fNJvFYwNfDTU3c1fhZTVatiXd/Kiy2CWbNPxXOGpv3wNkSwWpyaHOh4zr57tXbImgpUCIGALmIrcafi5+ay1QoQleZiF2JluiM6she47OguOLTe5UU4aqaGDQau0JUeIrcIAkLWyRqNkWRgjaxAZayMm+XMH9D4qunT/+UsTyE3kVV6t6Cd1xh+EtdbdSbm38uANSXAOAOLbPsmsggvBSUL9HhUjFYXlAOjveLY1fZD9jeO6dhZpDwZPwlVKyR9ihuS6WowMyiTU4jhkf2eBR9VbAmNxRaeBS8nyxFQjU6w/4U2lmAzFFE9AbUI3t4+hUO0mnksS7bI43hBWutfes1cD3jghJaWLdkM0oj5Fvfk5mL1F4O0I5yajknb7922eTmIsyD0YaIl3hy9HJVzFGMQ4AKDvbn42Gv9l2j5AulxCU1EJJbnLZERCld6r3yiZMJu9XH8k85UPH0OhPoa+rEEmax3uqeYLwTDDCwui8PCL2JPUCdaYdnE2bvjsidxit9oPKHOMHWhqWn+L6onzo8CzaCAVrY4oNMsA4sh9xSUFW8QZZH7oP6kg0D9LZ8HgyIpReAsI6ghLtIt3FH6JmVoVI57PqHWU5WX4XQTF4q7BHlKmqbRIw/HrfHRcvBFIPGSSXwyl3mzdrnehvVlJBg5B5dx/zwNYDmGkasJ6XqAhXf596EDWsMk7wxaWpfoUi9P/az6QVliwtaJGQj1ln/NI73L2AKUeMzyy9re569HiYXaT/8/t0rdAQC3iPJnT5qgBmJjP1+eMEJWGVE9VIGSmHWiSFekqsgs9Vhb89n8rHZrNe9ni8Y2WZzpwl3MFUiWaVjN9Easz8Nrqnrztire/gCva1edL3eYl/OImn+SwZGYwroOl5hFyQ7z6OaOBhea9VAAhjD0CelRA94f3kOYPM80re9oS/TZv+B",
  "JRz6NACHzI8K+JTN+qTNkbA36qG9kf11QJkKwzHhXN4BGAe8VzJEWlRMRsNdKCjGbV1p2TluX0cJjM5PQZp28Jjul16MHj4cxXUsj2mgL6/+ESUjcgqa1GYT5daXEDq2ZRRyAEY11ddTYJGc82ePoASDKlvDfAyYUvwl39kxvGxJKLUJTNGeH006DctGisVgiMD0+Bnt+M7/hDEZ50ikWwdbVoxBNQFBwKbg1FP1BX6OjL/mqgi2x5w9KRr1+tX1PkNdK5jl6T4QIljNm1YP44WiBwd95dkG95fcepFBQet0yrHSKUWmBSwMcOV6W/W6++znDVEJcAw7BNPgz13PmCZCRRqHXLXnd5tlSmRqe7ilWvjR97B28iXbk8Qc6I33ADPQYjNcZDShd+KSebBhfsv4/k7j2/NDRtwqAFCBkfCtk0pTWjnae01pkfkoAErZQvcPm/z61jGdpRvUyDhVd7RNrklzOy4eF1+g76tsyz8XRrpXwqxWLx2b1o4xYsP4jNLEOwX7zFM2hw5Mc+hAmEOfrbbdVIiAaeofR6fLp6+DdgcR6HM8oAUcaOBP17tU57HO6fDMm3lzRActo9ICD0CvfJxyMWoDq5J9ws8LQK2RSnlJ+CkJrqIB8t+U3gWHtra2XObMKd1l6/QS05WJnqtaWakK74ZrT8C1gYQOdJA3dz+Ms1AZct5FXAZMXICoiKds14ZEZuh6A01aZnAjSUS5kyrKMOPUDzhD12ZOtjmbtX7NUClpyprklZC9Rrs+lUUvHE/CGAFTJUVS9EcToF5XZj2zD3rpNH8xnYLghfkrHkh/ynLPN3j8z2PLkcmaYYjrqK/4jYC8f4fpOKxRhpcME7QResxgNilTNJDjUNdCJ+WMaVWwtqYMXLOVK0Lhifcz9kd5S7moqCHktz2Z4v2g/xEATyU3hnXEmOlh0rcxQ4w0dmPzZ3wbWqQgg5xXhFN3xyCbFQoCsg1RbjCYhNQOBjXMZzKpiZEtjX7VC1D3x8BZqu41mjKoeaQn6QIQS8U84qRF7hyFxkzmls7aGCk5fg8wB4uLjNsrABXHHl/8gk3Bo1+QUbAxaKDdsIWlxCK7vY3KXb3EWC19SuoB9y+wh8dkBBNOHZvg3PZiZKclM637h69yPniY1SJ1nWMvC33MVvXRM7sEk5IHsLq6X10bU7I3JMM1XyzwgEtOX74EY7e3F2b2dCzAQNGU4VwACi00R78vC/SFoE0Udzfu1Qh2ROAQvq6Q+HZI4iu9XcNoOcNNI/a0GWJaWSUDu7HZ0dGbzGi1FQGc7A7HEsVji1EwwXhJS3Gghz0OBN0wcmRyOGiYHLWT3G7xtrSvUBwSm6oXDjC2euK28tWVaOclJjHSYadN23/KVyu2ZU9wsHFxJdJSrGfKzFARbJcyQurYy1RNWuKXglXD5jf0JWllmC7okMp8krISfOZNyvkfsRZg93HJMx6LxyLU3OSs4Pl+p/P8rOw8P6tynq+IaThVr97vST/TxzIzdSwz08cys2VP+tkdnvT4+ZnpOr/y4yJcnRHZcinYFPDppWhpRgMVe21vQmHO+ytCOkLnvsCnFNWR+EbSfVFAFB2uUR+OFEwyVwSBNDwIbDMiWSn6XWHkOvpdqQXr/edGiBSMcCLM7znEmQqZx4wAWripPaXcfvBmVZT8JSDJJLugoq4t8wbPhYuKYA9IQyqJLREzjXstX6rIPEDBsM/X1oD6P8KO9a9i6mVUiU164WWKZ2iATs4LaJGxML1cGdqOY9qN0DzQXgr4LwPtYXg5IyWW0vG2RbQ3yZ0kOv05Z7pCk08UYLsqPRYQRspV4MToGMQ+D5h25bRx5ppGobmO0FvKMJmFMQ/q8TxYGLGlihEGoFYtF2uk0AK6UVB3zpcrU5BkfrwohfSsCFJFr0zSCb4kY9XHXur12W/8oYmfYo60LWZkObuTDIk7dVJjEH3APldp1LfqpYGUUj71SwNZyve0WBpScJHfn9+xGBh+nGFcTQKE",
  "JeXnQ1vA08LOuxA4ns9toqgfFs2lI4yYRt4OK5JIqlA+GqxPkrLJNW47ez30Area9aGEjo5dyoyUq+xCmciMtJ+vZhShGsYhLzGKp3pmz3DTy69Q69LBmrIVic+2QaT1VreD8/vQhhp3NZSOqBknJ7UaVPYiJwFMhT6USjJZOVg11wjsc06mFGWHKSBbjC4vVXKqoWk4Tq/CFROH04qdAPxocMGS6V7RyTJu/nRf/pfflTOFvBneEc3JYHdS6HoERc6Z8jrE4weibeqsCT3MriiDnrBSV7lS4mDM6WuJGraKweM8GfKNo+J70uFFxOjwrBGGK48DIJFoqj+Lczazn5bJpWfEaBCZqb1CopYej0H0C/1hhsZTJrYn4bgXJYGZbaXi8Kfzh5M1TEfFZA39qlQGfcKs/ZXJGvoPTVqw6iBnOrpIJ5iyltQPeTjKPiuD3HRE+lR9JlU4jKrKVTMdLeWqIbkap8OIAwGzsZQUaCphsTtu2+v9wimP4kSU4FGsjb6R7Ui41aKHoweYr+/NXEx0qUSCmVrQ6UgJBJxpYkIUMSIyNuGkZ8hUT/zrYdo9t1bG19my+A2o5hYoGb4rg86saMAMuK4rl4Otl8hjVAKEWUxxoCcruL/ZAgH9HFB4/6FTMRNTUSGMrIg++xyFiiDX0YRbFr+Jyjx3Za+frOi1CoxCm/QJSJWRr5IDAr7tz2B6xOo6c0qP0epzmoz1GSfR4DuPosX1yclIPcEbT8aA68t4VOqxuPcEUoIa4gpqiCsparie+HidP1RXzdbV6/UFR5HDfXFf5hiMC20NtuzqML2ktkBtSFEfEV3YEp8/rwh4HfdiGdDW0EuUa11xMPWYp21Vvh4NVXE5G4nGBJ/f9+ZufXtVx1kkYodH+lSQ3Nf7LkUlnaYzzJVI/dwQT75q1OsurMiXD+8vevmpcGf2VCDnylFsvqyvGEU5DO7K/uvYaA/uHx37VQPEzsHuKoB4LShuPyLiOLpzVgUoV/WqlFglly7yd2amqFKzbaHsryU75X6fC792wifK2lHEiJo66oMGjsJuTKILmTMBnfNzdnE3XoMKxisCYefskC/fZH992QPjZapV9TrFZFUfZk9+KmMexGiCSstNyOMBkI1XB3i3OyKSKwq/Wkm4KpA6YHcZbt5EooojKQMV1OecHSvhTio/zaS+rOlcTmyCJKWAVrt2r8a7SOY8WTDh0bh5saHvGR2Vkh7dsS+g96wvNiNTysZEnDERyVeyo6VIlsVghhX9NxJutIDbG4bTKC8OQu9i+Eyug2KXI2b2pQ8qnrUBdyk6VuR573otuBoc6kCBRpC0L6mhpfjD97RVGW2tskZF1LVSFDetBqCQEEIFIBMkqI3QX0o3UGB2SussdCwoL2mNyt9QmOAjbRVOED+LoERnD5JYax3J43ni6AqeXc5nIdrxWZMphPClfuguiPjcKu0XfV9C2519MCt5tuZ77v4ybSsBZUbzXZsOXkh6UH1T0RG5V8tvLXfKqPOZfSryR5X9kZTHWa5f7AlmExfPH7gMr7XwyK2r+9UfUFUe+I3jSkmTv0fmRvHNO9rMlZ+srtMtFysmfDlhoiINfMIwm5JyjiWltjQesqYhGbenFJ1LHhQImYaz2u8i5VjKQDJDgJxkMlXFxLs6k4ckUhqYAPUViZOUt/WVFlmaW3VXa5mXsn3okpXMP2/GfkShoHwi3zIqep9za1lyEWgkTau0Jiw0LC/nyk4VTHRPz7969+rt168P3h+8tZ5/f3zwFn5LnmQ6BkokY6Cce+fEZFNYCEXG4hIBQzh5OJfqMh+hdnDLZEbFOYfYTvxIMmrnnsGILbFSLZNR45gqd7FM4pkI6vMgRklVMF7CP5RYeJkJOT3/y1e4Nzi8i57chzEFnlVB4Q1l0zJdLqielmL030lga0Bbz70l4tK1xdEPGgcaT1Xyed57AvL2KZ6E7VXjcGO5sS2zyn3NldGvAg5sSD6UyAUP+lTgJpbUVcwm",
  "27rlRs/KyeV1GBDXO/+LsQ8eEiHJsNg/v6NlIS+T4qpk8HanRU7quK6fD8OETBVuHFsrNw37G7KycYVOirVbJdPMNyyuWwJ/GNFCSYXC6tq66wnTTWFxuBCmCy8Yj5ClhFAVZwCSAPBVZh1oIB9knLJbWELwS3C72Fca4GmOGmAKutcttZYtt+YFbqtUi5XUS5+VxheP/QsYX4hWKmEAC+i43lHAN3C5pKmzdRGQmjRAe0zV11ciyMgjXP+uj586yOSphNKaoz1m2WaFe1VLE1uePIb6tL/06n0mDQXiKRrmYN4rsmaGN6F9z9H8G8yUydKXcI9gPVe4UkOmTrmwkjqpvzN+lXFSH5on9RIvcroJkc/Do8MkkbhChintBcPSsf7dJijYUE0MyO58HSQ5RsqcJSRcrkq4XPI7uArCTyAHAXuHcWwwYQk1YWXBTVA28OfNJ94o7j2AcyTMpfOPtwhRIHdZyb6EKz/K3s8m4XRtjW+nYRBTgTyeKZ6I/OjYr4ezDKhgwYfp952bbNUX1rEJBfLM5A2FRMUwmrP+DLObJiQXOCff/eDKAwsLIx2hBYJcTyS2vMyeRUTTs1QAP2FCK44s5BvFjC5ZeIH5ijDvaoa5WoJJwAcs43AajgKG15YVh2SaKBLJkJzjSVHTk0GFZr5FMI5ZSQDeC6CGwN0SkCZjVouDHQ131BDXga0IKEJPknF6VM6Ssirv/VUgzhKaZV4t0OcAaJ0PLdnePEl/IFzDrllh+wXaOEbt+cII55NhOB8ggvyS60SnSTtTyeALHm63t8YDsQR2V5S1MrE3AXEfBxHGYbLPbm+xvbP2KdoMUJAfZa+Yt/GotfyJbr2VFVp/2mrs8+b4tNq+Y0WquzuTuF0FK5O4eQr8hMN2KasbhvO8Py/0Fbx7MboHATxZEuuLCsdVmREjmUuGQ6XmToZ2GbWc7TNgoeDHJ7PEED1r0KLYsNxwTuG1M7dK2wWfFBlq71ByZav1W6jECm5YTSoEvoKSCsu556nXhx6kBkS9OrS7tUarXypqtFIRvqAwHqFp4xGlZcs1IKF4bInjIdc1Ogj/laVEh9uj+FWpihNLN0yRSj73i4dkhknLxm3pg43bUlPd05veY+AmO1myVEM7vhUGgUASwm51luVejBn33hNIiqwYuplVL7GGXeh4+pFAhiq7yyoCKSbsKpATpvJllGiHTNb4EKm5cKSKe1r7xmXKqShuZ4Wz0+L67gN76ws40ZxtirC5MkuAh5OaqoD4v+r4DTEaLOjw+leBGVyfrEtK5D1TrVwFruQECHVI4zZ5W8EYSPPgft5GLhbW3NY88jsVjVAyCUIEKXKgKlQhJZei3WB3I7apyIMeseJ52k/t1qkt6KPt2aPgY0QXOuPnmZ6FwC23YLeofYykHXycwZvA62ExHksHcAHUB7kD21138q69Ya8LVUpuOF6c/j2o/aNee/pz7WxjEGFIaW0hW0eekF2OM2E6/u37795ishBY5Eor8n6OHUO9reb7JcB8DXCRoQ19P7jB2NKwFH+DtSLbOIxC62VA27I2xZ2LPZzQrIVn7C1ygqYZzpDyOfr69rburjfgYbK+jn8x6Y3RbGVT+yvNy/u5R+PLaJqiyxtoRZuOKxj4G8lJj2CGHwV+cnsrYxgGk2hjhhaQS2HJR2E4AXp1hQ7d3sU0BHDPoyDOWnYGWKqWTiMSJ4Z0DgM9tf+l9uaQLNc9m7wqk7z24WaCgU2DyQSWh8SijY8ZSDELDnpe6jiNPMCZFqMPeM4wxHvRpWRxh7ESwm0PkFF+wxYVtkcvAeirl3SV9znnClJZP8yYj58DN/tBF1eyuc0rGbBs+IDVWhq0XHJjFSWvdJS052J/tOznYqN4xLm27GPmY19TmHDE5BT+MIIOYAJO+426FhG5bU/EtLa/QSslQO+yXGxuaFLucrVb2VWPN643BY46b9nv8Mdasw4GoejPIEJuqWW/FldYNsOgvFTGV1BGmANKBAZR",
  "CKRlhO8+mabI8NgezNhsBHiqZb8XV5jvc5Yg3wxDQRdj+wQgOccokdCLfq9lfyBLJXzWA8QKw4Cl0MPFUPsAi16WTqDR705gCCcwozQ0TJaFQT6g+tdpChjfOppiumFvwjXgW3whswza3mUY9hE/t+yX4sr6UT6j+YMuqwmka5jB6BoWCueQL6wDKQrAJkKXUViuWtAfR3hY8DqM0ziwjrkY+oqwbRyD0kqktBI6LoMyBmrZSxZt+I2CiAsrblJgnHQ0b8ujEc66uKQj6MEsCdCBz/subc+RKMBkp9ZRantCQ9jSSaP43Mv2MARWzoCLkZkDlM7QsZD6ooBNKqth0qbpJM0CdA8VVzDcyUeoefItvBfBhLVYQIAr+gCABYDzc/wBepLmsxjVly1MqsCXthcQkCLQQUFfBXaH5SM/O1ss88e0B+QLhv0tX8BE0gkEzCL9Qu+iUZhj3hb40TAEkBOGo/hGD2eMaZUJpuIoGeEMJ5QcBENK2ItyHNpfyKCxLMt/nuheMockjyAMofQ7bSH3FlbV2kvR/mWEW5Fkd5J5M7LWh2mdBKOAYwLrhx8DEnCFuN4jI8QQWTEd8xkjEScfKRG2hw7mE1a3R0LiH6O9C6wbvEk5Sy7x8z6gLhaplUUmp6PljX7D/CmAR2A5gI4mgcXGmQCFk2kE7CyIUfdZPVYlT88wn57I27YLu2mXYJ3yn29iyoLNui54igVPZcFZ+SDJzHlOxvETM+f5hO0gSznPrxZ3JDSv1Btk+bINIip1aSAitVTfZFQn7c6kwG4uaTwViuhC++sTxcT23WXLRGI0uvgtNEws6yXyokICo4JakX8ZIrIMZTjj0ytvfNaeYOIGEaYYeETX67XhCaoZ8Kc9h6etK0FP6x5KQPgLs4nJtLxpGodIZrNZL2udnnk8rUfQLWK1esx1rMNX6MLrkQyVtelgahx8ckSBN+Ff+Lyv2zCr6VKoq29cuMPOdHr0AywDX7S52DVyVQ29S8xWVRL7Jz6OwXV79Hs6BP5SXRJ7ebk/Xlvr+ThC1rdM3EVpas0MGEeJ66IPF03gREzg5PdOoDSwLybKyKWqAtoFQLriya2JSUbOV01cA8/DEml9Kmu4ZO5IZ1yCmYahemlbV4FdUu+eCkMaeUIvMJF91hK1NozvxG6n7df3bm/N5emInsB+ejtDdZgTumhySk2zbQ7m6zDx3F2tN+k9krA9oDtCWpavUZsoSHv2t4wd1TOvX5qSiHKNBDd6ZmDdvBnMCq2QPDiCJ4/kpJHSDLf9v7GJ5VZ9lUWdZLcYAa+2prvftjLkiPR8njqMpn/MuBJ7vbO9qteS0JFy9nJlrxU8MvR8j8uweMb9XsrBqioLJStqbrBm548P5PBg1UAwmWRtSqROZGhfORjz4H1DQb67+Cyj0KQKCtXB6112opQ26OmqcTCfkZtbeuVA7urDfWAmXCcT5TVJHMZ9Fp7l2Vhtynmnx/TW4fZCywDKYgxVrMu9zvHYLmMoLOIF4VYm8mejku05mtG7Lh1pA9bQObdFhJnC4kOFjT4ZWyy+tCvzn945hbJpGbAGI1/tf5wBj3B5U7tgzUCLhKtaL8yvEZ12pKfccwco/jQdl/Jo84M8dRelRKMrliALiZ2u0QzozUyxeafmila8C8JiHNauQbjFgD94o55gAYfboUymQwbKZxtwhXdHAsPxbTEzcnOPplLUlB0yXmV2GQjrUBV+UHhOvxbFbOmNJZgRFa+4RxTHRxkcK+ppsk0psAHKMZOTsUrd81FySkzVGZJC+JUWwxPmIap8x0vYWdRkGs+RVIeCxvfkFpRauh3W1vfI2mLqfJee9koc3WnjDLpSUepi2gXRoGGWwUfDrumqXMx7LtBAMe95UcOer0pqXdgbTOUzY39EneV82oI1XOj0z6Vz72qOrjh9MNxaj1xrWVqAYpIW6GTB5fwTS1OwImF5Mef16n4xC9pFhEG8aOtzWqu2dL4iaWVczDpO6YEXBaSS",
  "i1BUtOnKm7voRhwDjzfDra3sDw/xrJeSxVxQnka5Uarcf3mwcpUnQR8VKuhlbzU5jGGnyN3xCS/nqrb2vmQPPM6/NpqBsEpRv0k8lWLvUOY2Im9AxOM+hXAi7o+ba/Ic7n1JT5j34ydrcb5vNbn8Q5Hg6ZNmIc9mGFwqC0d4skjRptBbXp5UCzl7gqGCYGJQ/YN5aKGpISNBqgWPY+z5KEyCGGugAmaAh5+ZIWl7coAZBn1LbjgVF+raAAXAXFOSyhk6RkJ3PkIHrwD8I/oA9j6DJv2y++79mPu1cmucSIZMKNxKDhazShRl+ldcB2hwJMF8pui7ND/gCAgU0m6kvrI0p2wTpvzQmq7Es+jqJg4itR/8Qn+o02iy9Xhzx9aHvaucEz6HCL0FEFAk4hjPBNVdmfcWxcxLKaAqkRvJ8kLR47mphuraz5jsDDtiCMsECJkRFkYUL1IkNBPzkPOu2AwTbUdgKDUUgsUK6gDUQLtCMKzEWvVlhIWvSBXDg9/6nUiTIKy6C3QE+mjpxLb74FPUyb2nqJokljKzr8C856sOL5d0QkCxJoXDS3F69i95+/TU/j4HELQ9uKKDCpBzl08qUEGmDyugyvJpBVaRZwCUMrR8CGA5pMx2qaYZfMer0ItjHaUaxxpLuvGzM6wjj0Sg91JRbOtNxR3jiogIpc072WL3pfv3sFDfNRpr0XGqx6pzC2tZDuzKKEGfjVFomRPF4xLvxVHCZwTsv8i3qkO63oi4bZyu9CIKYutN2I8CS5zOWQ7dFhru91APwTpvz2JdN0ycPEKp+ITQ9+Ohn1T4A7ExayRa+25o4o0KrDJHwBA68zdSZ25UUscCqpZaKaMSHS3YnjxjOKAzBqNCIM6olvT/Rh06CYAq5sFPRbUsneDEfndS8QxV/dhT1PWfCF2/uSzqXEzuBZncV5QbdSd0zFM6tCrCnjxmg4XSp2u039RnXpstj1QlfRqH5foE38Mjl5twBBAQB9fouEMgLdNfM8hc4b7B12UtKp3Qi7oFB2AznCYYwXzK1Tz2iArG3AwaQ2FL4a+zMMMTsBk3hKf90T/oCV4we8sA/D7NEJqdHjSHQRWM8w/POsDjMgMtrFkSzGmy6HEEmCQQ+1pbInjG4Sb1AA82GX2YB5yEX5T9gzwj5VLzxM6rPLEz0MUaRZ5kfEBnluYBJoEA7sbiIaY8taSprgINRpQKNvWZJparY80SeItePQ+SfCaAZyKPQpdOOrGmPOyEx0unnWfY2NcB4n602zKzQNO75BShsj4bD34w4E9f4xNpBuipK+ouLseQThGNa/j4Rd6eqwZaJdJiEBGTAij0rgxajO1j7BgTXCSAaGgQ60gLJ5aH18Kc+SKYnC28X9P2aekoFvspDlbgehiMasEoI7Q0Mc6PbXGAbJ9pax80ZVIniOLk8PQM7YOJueAMFmRvaUsb4YId0Iq6+qk0j6AqwcVFmGWHl4OuP4z6IQWYCNunmo8hHu1sX/CRapnQwpsOJoyV0ydGIg6VcRqU4JFF6JbtVU+Ts273Iqef0zOXQjqibWmoTZAEvKERVbnHIKLgacmzzc21tb8misFJ2h1uCLXrn9nS7traTVbZkrKvKr+L09T1T4WdUzmIX9FGjdYmd+elicn9bJheU9Cu3A8/TaC55Gxtja7h6tnXjouRMPshrGgIndlfep8XT01h4soEo0m/OBrVhusZMIKhWH8AeDLYJEkKicChv8xdrUTZS9jVyUWIEdLEQ73rXO8UTz/OBF/5fdoO2h2ZIMmwC/v7Fz9vbLA5GGcwPd3onm1gHCAUIvQW+bEQNohs/8RoZW6sbiBVyFG788iAge9TJ6LAua7rtgJtX/WDiBJnZs141MDV+jU1zeHkltNW+o6xBdfWyDiuiArwHYfKNRqQIKh36IktjPqiTOBI6KHoR11tLBorxlc1+6SrYbhaw/rPiFybt/+aO2HBlC+IHLfcmFx1ez3XzS7kdIj1+yvaGHY2/t7v/dzf",
  "8HOMUBW4XUSarY2/TwaFQkKirUCvHX5VWWgZS4c8P0GaZ5sMp2L4NJ+q2E3NUiq+UfJ+jLSJjTvjSJshwEFQNVCQ+AG6xMeNFNAcKHBuzryEqbzdIT/AaZ79GOVD3ZirADHSgIiCdI7xXGAP5B7G4cwwKCn+ygYd2OQgiMkMY7SxCh/4YoM/sYEL96hywWB9EwqyVewmf4c7gxBfMlj51vRpWoLqu8Hz4VYtnvL0WEO3ENtd9nZghFq7uBxUODwEmjhFbRgWopPwNGfakRPtwPPVHHvKSB42WGDQh+5fk9Y9dXa7N3gY/vtCjm036gvrm2AE7C9sb+BYk5k0sDkg+xpkv9GBJQs+Fp1LSFuFxwZS2ThBu0C/kGpe5D2nN6SCi9WX7NpyEk5nbIzTQx/L0Qw+g7lkpGMOVs1ZLSi5QN/CtAvkgCzcW9DbKsyhA+SUPJrlEXcFZAcMos8uM2av9ChUK8tSvaf8nJmXZnCFptwl75hVR3GdByrWLMCuy9o1XgrShX0dCD28l7PRDpXmC3pcUqisPpn5l1y0knuJaGaq9JUYY4T60Lcu0hg1Raje+Vp6rq43FspbIJdHNKpbWcGUqDLyIhIQVH1zqpkgZ+VRjq7yVDTFggwd5/ns8O0NCBejINlAqyrUDTPY9COVTIk0vGy6RW9i/IBVdklS+SSPpwz/E5gD2adpeq27pbR9Us9njDcVr/ZLMelgkNm1vSp+px5nKkc9kqN+PI+c1EjCmAEFslsqrOdiQ4YIkScZIsYcdmwJAMyCUvY+gtPPX/ZlxLjCsVLqUcUBgNj/5FfGynuxYrxB48CIWCzXSPdySeMpWy/iKxbQC8pH5QS/ZD0o3OmVKMP3S1awpRWH5X6ydMpUiJpKxyXmWJ6UV0Wd3t952mSk30qnY4yrin759spogsGoH14qHy/cKKyb+J25oJbjDQLbF1yhiw6nvhqiryFOfWXMQYVrvnfswzDJEdG2mYbkeDAVAxk1yAeGg8TOCqAAQBMKHT5vYsxd0PRYTj/IhqRe9UoOlKz/MTwo33934gklGj9zPauoUUFFo1b+sM+l0irIxBBktklDSBFq0YU7iOmIjPUIMtgx9rikvAK4zzGfFh6WTdAmNYpEyiCTHDloGsAbgtOzwC35Y7q+9fWMrU3ha2XtekfZrY4xxS9M6hA6F+OU8TFhweNVkFQMGcOuSmJdy4lPcuWzlBSsIgHHg7j2deAmcNV+45wTjjst4O6zc9cI1/xIxYbV0ZqVsn7k7r928hXpVapZK+Uk8v0Hm7045shbtRIPOKHW5u7CKzJfN479jQRWPD1k+C0llcowqVS2nLsjr8odhW5ago7pQwniVSvySCU4Sfn0tERcDt+/90PKxwTfkLMBj4HinFnlOdU1pjS7XtZ+lPghjPemEHwXExRWBuXNXJHphtFE0YFLxvQVHzwrD0pF9nWQV9VdOSNxXdOq3FjVJUfxw8QQT0ECCLusXoBLk3G/vQ2rXX6ljxi6VZHjMAJI9BDuu+hQlbeliFKp3vASYcvY9YEtB34d1RrIeBOInZ4tYOpPRReRGVeNofFExvmUtWhjaJZub3Ulc9a6fqFa11QqniE378UqKDpIW3GQv+FjTdQCCJHCPZ2wIDFhJZTLNqkJ6WR0dybAS2CJ3Uro1eITLAFOA7toe/3VaWJk5I39vpkqZpxOwxpyDrDiSJ+DGrI6Xr8gh0hLiKLAwRuTEOuI2QszcANZEtE4mBO5vRWdV6ftqx1DS6+uF95cAC5A0i8+qqKbPVlN24lFKAsXT9Yxir+wgFm3QIJet0VjZvD3CsI+xDPZoplea2fyyapbMpll59UIUTd+hxB9G+OVzICAlBgfyf2We7Ig8vScbbrE+8yIMRE28ohxmgRp71GsXTa5kDgUEPwEiPiQ6QwJYJK8rORmADLu8IdfdoNHuBBGCyI6e/DrRpnLUBKNGRbL+OJF2W6Vy9DyUQTOkj7hV6Khsderakh7cI+DEcsI",
  "YyW6jKU007vHbZt9rqUN1Wp4o5BUGNl/jHoohAJhe2O35G0P19ZWkYirPLyzcGDRrA+EowhvcVvDFp/YIGbwbAIWKiCEIGzYtb8IugOsFvLEPFzhPAxN/5EUxgAofbjkQnK5SlS7M39JlTRzL8u8KhOA6vYUEwiYLPQoVJvv4Uz0nQkHSpkGAuS9llhqAwFK00PYzRg1YbGUkdUJfOBcpzfvKeg4cGmYJMoYPapJ3VXZuzjrhwjL03cBXa8Mvc/kXJlzWlftyaog/8HVGacYunJhP2GIBPXJYl8P4tiRE6V5jh6my1v2dxdw4/UAjK6UmnIBn1ndEVpQ6IxKDFDxfV/sjVIHHtDRIdqXru7oULFDuCGAnaF956pzmPEdM4hgISZx7Ko0g8iGwJ/9VcMoxg24VGt13b5cAhLRS7dr9nL/GvtJmACdd+h47NKoMMJchOyrHEKNYVUNYDRfO+O7ePgN5K+qGXlO25h7xHX1mOkaLjP0598YW4U3yqLM2p9L1v4SWfvLirR8nIgPob40OXIVfj0zgjhUgn5VEIeHrc643RnfEdXham3t0diY11wzawD8S31WH0FK9+CPwBfKYMH9RIsZx+dqLoKs4cf/j9Q4/sDkQ0YEL85zElBCOIwi1ccoUibnHsp0enjodU/ktV/49WI+vWVsN+C0avfkSDsvKuiughq1vkpFJ+JmYRWEsKW8OkQlldZYZ8bxQlLJV/XR8pmquxTPT1hAtW2pXhijeSepoEWkxolSiatwTQgNnMz1gAJUeOY06wQOkQhxFyn0wp2/PzwdT7mHuf8eFKVOLJFcnOXIc0Loep2059eYTjOYTJDBvhpY2MDz9FPbrgO/29yC/2zrMopjWAUWuA8xyrNtoQNKjSGxbedTDBLzbBLkwHO27TeNptUMGsgvW/T/2p6/YzW2/cYxPGjG27WGv3kgnzfwH5T/NIbfPb8ZwD8L/9HD2pbfhOrNuOZv1uBy0/L3/L1a03+Kd9CMrt3A/0NDdR/a2vK3azt+44JqNaCF7Zq/Cz+7NXiby/wt+gu1oPE9C+s2qE38A50NdvxdC/9xRzahA/BZbnELe7MFTcFIsBH4PryIf7awMSje44rb9Bn4bwf+DuE+aNCIcVb8XXgF/y9un1pNaGhb/OO5a/gNKN21Gg3sIv7hchiftXUB44FnTejDngX98HeCJsw0/pNv45hhTqgV8V2LZ/SCRt8Q84od3fyJIlgBGHSeeLBv8wCNse4FDExChPLSNB2FZTDh0hqnWrebqgCj+l8EEyS+M8ADleA0xRwx8MFN27qhv6KVxp5tiXTtdD2FOtvY84toeoHHNnDfgE9d3PAviCxb5ce7/jZX2MELqAETUg3oclw0Sj09N+ksn/XCP3PXNDetXQB/DRCwYvjvsPEUlnsHYVv/ZLVd2ldP/e0D9QZAFrRgbTbwP7HW2/BCUCrZQnBRLwngAGCCxqw9/TdD0N/DnbYdFKpjr0pfqVGbuqjGRT+9eYpwC7vpB2go3va3EE5r4teEtzwa5enoT8VCO7gXhrhxrxqwqWFv4A57yqiCUAjuZ9y2Fu0YwCyNH57Ctt+0dqgUx4Jd3fGb0P2dYBde3qUGeAtuwQbb+gFQxAFtR/jHi8BfLoxuOA2DfvanDg+xR0NsZJzwptzNDUKUiINgCXbh3w79NhCV1RBNQJnVjBsITLDu8Bi6jH8JU2zRb4OxB3wCcBIAw6ZPsGchKhJIFLHqDn6qicgDJxSWGb7EjeEC79I1fgcahNkBxARzDBAJfxFt7VFriIYtamPH2iTctIPtwkTXqIs1qkiTjavXoAZ26C83CvUsRMgNnBDC0nv4CYAy/DyuMqxuDSkCFSL1oEESVcCKmzT4PSAYmxlNFr8Pt4c78EXErnv4i9MN47pgBLuFowH4QKCC+aWX8IP4u4Xdihu0dy5q9Dn4hz2RHzxs7Aqk3OCZpbYbRMsa0OouPdsS//CL2zT4p1BjyxLUYPsK169BuB+7",
  "grgfsQhWwEnHV/Eed2+TaAfSLLjYge40qZe8mZu0crwaOwhDODEN6nWTeg3/fhojKOGwL/AhvYmkEH5w7rcQBvdogNQNhLch1KW5wqWjucE3JJRRn0Q3npq75RJ4xV76J2ODLZi4bdisOxdIaqmfiAbg7xCA7wfo9XGDgXf7sFEnUNq2ntK+3qRfYBSuoLPf7F5t0RtN+PNNY+uHBvwOYQViGNQWFBgjMeIRvyxmpOtyaruLXNieQIEgKV0MUe/lqM6WvBmaz8lr4JmHeT7JWhsb1xiVcwMlLflwce7ZMj86ZgeX5cfIB59xunCm6tikurHNJ579qrJctBHhm6Krthd59t/S2Qe6DvQIgOHtxyF+kNE6vsNXtipDFdboA5bYNtVkFElV+dLWpVBZlnFtCSJYXV7bRrlnv1SlNqrJSrGzvYTzLk8ycoAAESkBESEx9OL5cvpPFRQYXrLgXw2jE9hGeoGfnNS9P7sAAyrJJjKjnfLI7pP27XVyGmPe5MDUqEkFRSZ6LgDIpjh0Traq695sufPEf31+x0sKTHMSjE7LNCbo49a1OYGyyJxcHI8WXr9JcHOIMN4gxmDK85a97hSCykidW9cWhptfbNjuOoh+64Epu/n5NBo72qV4q2586GvYheoMxZ0HVeI6ohuLUs5bHf6tDT3ri6piQ6YPOZRc6P9CvccDM50fHqRIhDEpcstKbcMAMyxLp8NNIbdH5TiMYVF5R5a/IExGcR9KxTHKs2Y5q+mqkyOpP9tP/IKK1EvMgySV4R6KBbAeR3hWv2GhpQAWa/jD4OAg3F5N06TWT6/RTjf0AQ2ByE8Z59HQmOIwtmHho4oYhlLrkAk1A1oslyKfY4dA8FdCbqLOTmNYidjP8nSC4cGCAUGQ43p5hcpFtiICQlJ3ChVVAlJVtVsZvy9j6bzwzJDNMx2zb+Eu8ODwzSynjn3Xy8LpFZpqosMcmzscJNGYHr4EvBvSk68xVL/rp1xbRyyUF2I5vTnBAXYdozNms14+DUPWz638qlIbqVZh/kWDz29ewWQP03FYm036WpMUVM4RKVLoYQka29tYmsAuFe2+j3qY66tb2Qx8qYYnl3rHSLp5LxCHJtAasddVk0hTDEXPuTTbQOs15/F8qesL9xxeKRgQBGVYpGF7csEdd+EFq1T7WvUVYvDKP7CemrV4DtA9Vy0sYzSBugh9GhgrUCsfttHuVQ/9zDATif308hKg/IRQjkhjRWAgT2yhrHl7CyCDgZfRAOw9nsOg/T2GDvoQjicxLBXwaLNxkhkHJxpTAQdjmEdgX2KzL2bAXTrjwQhM3wgNgDaNXhRamcsUNUvN8dA4MUXF0PxJOnHc/RRoauXnFq6Bs5XhDAz/OaoyAKYP4wiaewfzD1SIFRWUahWI1rPotHHWrbcawH5Q7Iiglzn4oIYP0H5EGiA/fC3W1uLKTUQmrugiEN+JzuR4gYdIOlvESJQHnd0zuvVk3Z58wplZIFaf5e36/h3IBlNkfIjGITCLzgymBiMxh7kseZ54ze36H9wbMtHI8rEZ+vn+Q4Z+fWhXysEYfyJeno9Q3saOBghkzMaXqPbWtJ/XYR/4ZvKHWNaGF077lgOuj0e1i2EKrd0VIqi5+3TbekNhEMc9tMkOJkHXiA9UGZ1pLBMdqqfw/K7TUnghR8dEcUo6agtHt5UZQq6ifpiWcoSg/QSZ+ZGjP5Ww1V+aIFdqOT+l6RjYCuGG+CYMkcmQUo3LNngAWGhQTjaK5Ew7hmoRBqeYkT0d9OaQHHmDqbVmKb8Psms0okH6pfN5eYr7mRPCKUX1rAjfkpXTciG6VqMwkcvTw9aPyutXT9S3Qf86iNWDDQqVykbXBa9lGc0yNqbG9Syyt2c3Rk8lV/WsELfIvVNh2pGeu15UJoIyULKODjAemTZrlIapQEeBhqyoS5EElrk15Eox4uUMg9vpU7gRneISJLpmtwQ51j2L/OximsbxqySnk0tn3guHwVWUTlt2Nk7T",
  "fGh7PWDhRi2bfGRs2PphnIXzlYMVO38CO//JF1NMKiCCZV4AFPT7IKpaX0xhuUulT9z9SRdHCHPhuK0bx34TJpjCamgFYu2XLLqFh4tnE7DhCan2HMTzPu1C4n0CXpEFXF9jD6QulMKJUldXoCiMotgtihZmJcE+3N5mFaXEzqftHKVoppz38j8JmsPBn+zBb2AsyCXWa1DDkNmTmhhD2oZa0YObjAgomN6RpdeHdAICxw6SMzG7fcbqsIlqQDxmMY62v7YWoUPinfYb9IG+S5kA4qWzR4M8lx4Vv4XkXfKVHpOc58BcdZEmo5FibzoqiNJ/S4vuZUm7g7T4KCCvSjoTR/SDNE4YSdpRv/bqyPbmwxSjaDdr/WiAx43AAAA3ZxTk8M5PmLXbPsiiYOPbYAR7JIBNohwtQRj3bN9GducXB4Pa7BzUf569fFF/aQnURci9B5MW9KZoOY3aGZC+VvlFleP0yEzn2mMJsLmJ5axeMJ21OJEKfWuk/P3ZXF2Yt3M0JsC1WZDPLEIeIirHdTCCEg5ZTAF0eh22PP8ID9GnhTOnQhMhhgWJw14Ed7N4ttq4bnQl3LqY0N3o/KtB3wh8KR14Apl4kkOSqcc/Ys+Mewx+F7A3nw48hMkkPfJXEY/cBceT4iIASndh/fjqudHOkSCKZI5otI496d28pcx0eHV7a9cKQf7EePDUu/RiqHNnonGmLCLLUf3xJZ+EE8oVklCy2ws0M/zIUMOOKLgQRP3hafBxRs4UIAaOgFezprDWZB0pzu2nqmcIJrTYBCYEE2pxlT/KdMYBVrPRLIu0AaVTaN/1ydtwxqmkKcf6FGPYWOQCMEYGE+R25Daiy2hkRq5ObkBC+TiLVKjqNA5GvjaSQ7mzd1MMUXUZhZSnnG0YTgjYtEGpXhl7YvYJ2rScdMJeEK7yQ0KRFxB7QBYUgDLG2cCGMV1ndChbMO98g0wCj4+DagAjMBtaW9vY7yj3YNSI9AJrmy1UKXqhaP6ezNr3u8wwlUTq0jlcXn/mSMRkPXmIdwwMdRr+ancOqsFlKccS+16It2R6FXlbcsUAzDp/7ST3OUnIby7l0WDTKpT3ZPD509DnK9kLXCag1GTOdEf6R484uFf9VuCLKy+9Bmhs4UT9f+y9+XrbVpYv+n8/BYy4ZCCCSMlzqFA8suTEKtuJTuQkJ6VSR6AIiRBBgCZAyo7EF7nPct/pvsJdwx4xkJST6lu3v+6vOhYxbOxxzeu3+M8PeBw7grJgdNVHj1IwjqPpGEGCypNDqG1YT1aEbal0mxlmauHOz2lLUxL+K7R5LEnYCGqmiWK8ytkIyNk4F6FZkyqJKFYCQjn7QM29b1WKxOhEMcOyTcViMQfazGwu2V5LKAwgZd2iWRNhAg3AZoz+xnkC+S+cTKbQ8qBjYkQfxjx7CG8yjRDvUTzA+NSHcYEEwqW0htjO6CYrCC0pSL0FCDpI5YtZLmrnYE9cAnc2Rb/VYVgVmFpxepbX+lLYvM4r+2RRHbB8vWSAXEX+M+DgKJoAxUFyx4ylobw5AsrxzBi8b2mtL3dpiS2D5y5LnER2Zp8UQgJkgkmH5ECU7Ipu6NDd3Yn1+sAfoGcOVXDy6mpewigcTX/gzAvFUY1bh/Gc4fDMu0BMOVODh0cve1gGbDCbkmFm4YzhAC2JUZdAnemp3GZnp9tn5O0xL+0Ybp+6/UiyuNqzIt/fwpBZjWcHezHNZGGweIDB+x/wkOjI66V1N+0Ab2gsG9mNnfCBLMPiNcW578o6UBmilsgTmg7YrgiHp9vNqHDYqf7gWbl6mKkNf0q9xNMFw+gFjCg1m0izxiaIkBrG/IEggp9Cz91PCMBOiB2GeNAh6bvXQzMiWnQH0gYKfC2rcLJzue3btId0R9Ns0R5EF/EgOq/ncYIGdh7sALUL8yztDBaLMvsZMNHT2KQEp6SkbUTicIpwOLP5zQz5zazKbzLmMPCVEDQoRAyp3Zc066GpP30amH560mIkjRNb",
  "xD7+rMBEpgKDouy5kuVLx5foi1e6pY6v72D1p7RGZmUCo1o1KYqRbFqnQcivGeQgFOQgIMnTIAco4YGY+yomRAXBpAIObhVKUnxF5W7hURDOYucq7BPMLehIM8y+JcVoCrTgmlEckpDJupYbYaHJ1EHYsZTIBL3GMQbS5meY7qQ5jwZCTaOCF2sLnvMKZV+bIkO3aM4IrIK7TfgVXO+1dW7J3Sxx2bL3aC5zfUijOcAwX+xDGd18Mo1cMeHcjI2J3ygHW6L9D3py5WQquZ3DoAUvZuhbh6RBJl7nOAC9FRYwYXiFhTwYJkailDPb9tD1lQ1Bx4qF/nbMqHsSEA9xq1sO9QrVXZGTJua0skasG8tlaq3A3bBHLggTbZIqdaqfhJvh51qFhRQ4WnU43bNh4OQxAVQ4E9QpSXlHLcJt/5mMfkM9eQV/Jn8mix8nDINBxLjSTDA0RwHJrWJtZU3nKlNsDNZSHRXWoSoZSkIAhu+WFZuYbbNM9y9C77zUr/Jp48IIJUq36J37yEfiFfqRyVVCYJz3ZiViHLgvfNaULPVG9vnL2EuB7KWospe4Tp1ZyDm9qp/TuslAXWGslor274Y6WyLBkidMVeH8kxO3HUjJVE4d0xU9ebs8eedKSynpgFLKxXkho5sgOCzZIrvRd8q8xaDh5xhpgUY9eC7vCSVgYwPnW14tIdhL23eQGE4U+PndF66XYvpRrOOPnLCl/EVHg5LuQhkjMu2YCnMcPl4I1AqCTJ+hjZEKgSvsTW5KMDABxtlyvg1F+JWK5ru5wQ/jzTyDNf3BszqyRnTWK4RvgkXY+eYFFaJfSn6EXCypEFE2THxhRdhl+ob0MzVGIEVjo2cfgOkPo0GpEnD9PKnJEOxOFE1XZ1B8koUWqpgeOycIzTEU0+a3Vg3KGkleYMTH3vEMOMDIoKePOo/utarQR/anmXOxd5++cLgKLhE0WZ3RR8vqllqZnmbQRtiQp5hibmUQd6Ne9U4/+yQSGB9ECPhWjS2Tgj0Hlj3wCNdM7IqNjQeaK1R3iF7W3n/8h0SfNZ2vjGAtUnitlXU8aZgXiyWs8aJSHsikwoHAn+BSB33OxQKBjlhNpJiLjHlTtFKQoxyjZdOLbBD9/NMRhqtkKTpsYmPQMEH+oq063URNiW50CqSWsSH7AyFJkXaak9bT4NbGJpc0tTxu3+2Il3n32m+r2RE4KR277RnbIAhBpUQkBYFMkUCmVQIZSX1J7oQYYXqlyExwxurPE8aTM+zccE5lXYTr2VXoyPeweAQZEWG5yV7W4hR2UfjTQFdXl04oEstqm6tH8J5IVZM73KJCtwuvkPyOZomz/aK1vY1uBv4a6glok+N/2H+ExIVfZ73J+F4/hg45Ht8V9TjhI1Qrg2TLK+xwoMUhI+ZAbE5Cu5MGVB96cVaOIPk/ZramVDKf7TwlGil7Ql1wg5+8HZ8drJHI0VT2Ter2Fj9nsMDQgk0sVICU9Al6RczGCsSROd0+wyKSrask64PUTTAopztnGMDKl3bDinJrdFKuu1wWWn+53FIfLWPXkl7aMmG+tJuOlDYqqCFejsXj57WYAul4ixzajKGACCBucH4kgEBqmgfpJMaYPrTRSsAQ9jqZznbcOYjpGJ9pTL5AwOhZGavw+WxSTlidgmKcuag1Y+LY2FDZCsKSizAgGKtLF+UMVhUCggNPhQdwqX0wN0AZLOy5qtXqL1Z51lBK0rEJTlargohH6nCu1kCgMg9AbeY6TjTIuY8YSUmtyFlHzPujIDS0Bqkx8KZJS0exilKFasYKwlrUSp73iMUtRwfgMdoiWJ7WDDYfOjd2Q2DMjcG78BSM2KcM6JXxZ4+UXPoVLyG/vddMoFDUfOQHqz6v1hcD5aPWZEqeqsPoMpwlhcc502po7PepDy9C0rn4s7GzJXL8v2V1Zd5YM/xZRrFWSOcqGJmAuy4utmgrYWQMXsgm+ScpYJXAsZicdjRXraBl2du5Fi4r+jJXDtCpP1N+",
  "8PWLhfOazkDFu82h0wJgqBpy+O2klnQtlSG8BDYLnEOfuUlZiEDWOoARh1heOkfAfP5H4dIm0Q2GQGIMiLBWKfrfcvZlWScLYJbHMoDvoAKXo4F4Sn1igF1sijSrx8iVqkeAtIHJ3nL+BFz3zzOTqwo3iQWf/nfgJ2xhfDvLqKwoMFjkBrAKhB+CavzOMxDNaNLaVLLV41WiZSXJSwR44qOPQYzbdjyxhL/KQgnSPq3qc2FczygQhj6MLi1JlaRPhlewXYbw5cIZzZZCYa3iiXVs7soC4awTPGrxOM99wQOv/iIm2OatcB9eeGUwQ8kKq1CNBluMynRAC1dNMI61zLEBxlFbZZLIuy04biEQr3aigHrfiQPqaQdD8gPDHNxJ8UI26sBa/fjWDS6wdkDSSbouSS9uwAaPTtZ9sBOMgfXEGAPbGcDPhbIAIXc+nmbjOI8wbPVWBnk2gu/FcyD5EzP1ZJBcbfWv3F0JTSMBCRmKkJMgzv/jP87xtYbYN2gCY3S4YmqYZFcicZCSyVSCq/0CUe36qOOsB6/AaYCztEUBdW4nRviy9AKYTcdldIStYZRMjIhk8uNPvfDuzoOHj3CxI6yyTNUXOu7bLL2Mp0h9XSoHvDzenObE1Whul8EN0cCJxiO76VkUSaKRTb1Lo5rDP9P2VeCi65x6OqmDHaP4gB6a71Tokwlox6FPT0qeBHSppL74IsFoq8Cm8855DS6e4YohqOza1to1wQvViblcGxAtzTTudUkWb8Q4e3gLy2/Y+zquScQkUt7nKNc8oI5caSkPKYqV0jcx8bNKMitNXODIyQQhrt9FGKyJDrtRDfOVkglsFH2mPMJgiNQvmMF2WARDauMSK8GiweQ1obZirMFlTfJfH/YvurY7QGL8QL+ENajwnQfju7txqwiv6PjCnaMfkHL61FxFWMXWxkwrgULC1t9dYr8rdX5SD2vFvn0zIsDsctNbsGJ1rxl9C3RJPpiuS2EyhBFONjasLxiJL9iMN8aCv0s+ioEIF7McZuMJ5shosn0RYgRy93ahg5BlSRaifkHRBd4/meV3aZYSqtIduWbupGnsbqSh/ki6vCOXczvm6h+xIp/nBL5H2LDWJVkrQzMQEY8KZAxEpN/CUZz2SuRLcZhYsogC2UjUykbwFndY9iD1sZHAoYtupy3HUb4vr2Occ6dNgyw/woFenbYce/m+vA6PkBBcvk8X6f2ruPT6K74E48QHQem4nhUjitcTTDFq8R+wKswczVX8xKsIzDSmpaxMaSynNNSU+bTz//zf/9fZP/OvH1K1HT2nkvXjBhAcHFQy3qSRxb/jlvELe0aQXqACZHlGdWqJu8diWaw5xbIwH3g+3bc0L75cy/KDBusn5UrmiyFfxBo0epjuUYoCIRWFk8MJsQumeOF+QBhx10zK/JT+6TiScgi5xTuE735WUIx6NYS8HCBSw372DmMRRk3az1qB6HYDwib/mYOnKZKnEp8uwk5UXFpoxIHLq5UYlLqPCV9uJUS9MT6uLsCm1HA5AESmXrWdi3vHfJjRHtgyPlAUmJYlwaXNSsQY0U3hMBwMY36JIpzVqyo6MuNC0JXAkkoUfTl6Rwfu9MkmH5GtmmJ60BH7/1nkDlcOUKdA+C9WBO80IMv+/yCi5sNfGkjzP7EqKq7CjoxYGvGIVBZ1Y6bj58f3C2kRViIZ/xDacQ8UbSTCTIRv43pWmxbSF+cp5G4ixPc5sZTSpCJDQXAPIyzzXx5OU/yF0TNNNvH/iZ75bxU9E0455VDFz5h8TlXRSpQdlIv2xKUofXgAwzDQngkzPR3Mop6LwBFkBGAz5zSbTagKIWIx9tw436K/yErA9A6pC5LxWER1W7YQ+MIgA5awpRpbuLVh7zIzgNvE8Bq7VfJKSvHXFbnW17PBDAjMahtrRMUPuLxtlvawqYH4QRLMplwxHBeIEXELWomvUiVGiLp/U1gqKsYgrR+Bg04Il6rJ44lFTzUKzCWDLo4eyHE2",
  "jYvPvTD09C+fv0jXOFoaRlMdSZphmbTqSm0V0GUeJk0SFuzkHPPeK0//gK/wUXB11kAcs5u3Idy+88jcKXDki88yExQ9+TRSzsPIQ9Q0BVHltx/pnfraEspVKc95d2+uu8e+Gzv/p+77r2ie9feFXCXbUS4FDqBl5oAl0CO8K/umoCPmRp6uUJfnvpnasul+2N7u0P/+AeTmitV1xDUSOCTQQqxeFSbKwd2dMTIrSxT1ZuNF4zHMFCd0EhDoPaotib1qwbJ7/taTr18+fxo9w2xxfib8hM+kxjObL+QzmX5mJ/CSrdxvizsDHLA3V1fa2dc729vBDHHUsagRuszm3Xx3/m032Z1vdmWTM8Y2n+vM+4EXe2rmrE48eQ4vtIrs6ORHMS2+AospkZ60VAwwSUU1xoe3MzlH55bglESXRefh7QC6svgbJcTIPsx1ljX+LmdZD8LPHTedYVGoC1ApQXQcdhDbfWplWP/84QDVcZn9tI7vBTuN3Ar9R+a1IoNPuqV+T7DTKJcSPYKPe948GPuqeq65awjUKsJwqXCqNufY2C9MkkQDChZfbaH77MqgtBOHsL59P7jUG+lxgCtuPLTJO2Nr2LS2NblfeJUUArdM4+cGjZ9r/bfKJGhqp1jqvHody54hm5kLNuPgn1WuVl6U4eJvuwRy3MECHH8zYAFHui/MHBSVQSXbmIzF0gHBD5uXnG6f9YiJSO3Y9vwR8V1UNp+8oehqHJt09TbGTNR4EBRm0mkg+wgX5J9kDpLMD68bfJDuSc4E9+SfdB2E6YijUPk5NaoOat1VdhljmVwcZyem4QZc0SCWxa5gMdCKK/fPOiVDVHxnPoRjUQCr5fn++8mPP7Ry2vDx5WcvYlxFXkhhkhMOanakkbtTgXbuiUd0sO06oaFrBIWqXp6VoxPCqrncyqalAcHRzyNPR4eq5kqZtRHFa5FaoqOrpyVTmJwG4ptk+EIEVL1uVp1hjhhbbhkjq8kHbG0tIxYZnKRowtaYQ/Gzar5SJ8swvVADUoATDYgygyXjlHzKer25CpNAZKqL0njMtafWhmfKhyipYCRJIw6RiBssww+9ljENfOVdUzCnqFAlrH9S3HQ82tH8BKbc+Cughe6LsIQDu1mCroTBGzWjkkdMD4wxFXKMQ1EDS7NxNnWA1vQxuY1GcjWdTQKJG5KHsBmaBlRdV9RH8iHNszYZUSBT8xIvwYBgU4KyZZkhO+jBz1nqFvqBCC5pqqVh+i5lWCZ0kiMB2ntkQRUKxqImBuTu7lGzkqNF4/otIkRlDgkWs/hoUWPyWmble612mOMRXIfR8igbh3UJZPkw+gRMu+SpRVPo/7qizlxk43KK2LI+iMzAlZAb+RBZ1VLIjXE2zFBFEHyOJwrEJ4RbAGWmBmajvn/3jl7Jh3Ri9shlogKa6ry/7zUzOUMAyyVFNk1sr/LTCEnUgO6VYhCTj6YNzWhQ44fz7uu6pw3yRVWOqJM56mQKU54IMOcWC7YHs2nSOX94q0CI4VE4qov2V20qadsjGYsTdVDEOpfyg4MOuMDgZ8AjPfcrQQf8JQhlohqoWJFltV8RJ/K9alRUJqUjLk+4iupxWQTKu3s5G6l8DG3m7/BpEMYric0ZmG8wmrIqHAvX2v+rzW603PfPSJRIbWXZ+SyQfJh+Ih4d7GPYcYlDaEsivlGYo9YoNHuOpyFv66luk/jBIU/njbgqYVBknZTXlodLh7CSJXj+gfV3zd6wQqV0uzAjKxWvaoI5qY/2FcbHaReriCJlHM+AbFGyw4ApI22okUiASIAvITLIUbrWCz9FiO+KqQ3RdIRGvSQ0mynHur4eqIqvoVywH7gK7O4nz28SszS8nJCuhjsC/mPncCELK3+vvC1w99vJ3geYzgS9grkEJmSjiAIw5MLP6OBBOKaWI8JCxWXOplMVpWVYZseZqgi/DXz2ahrlgbDCeJMQuEmb40Pb0tziB2h5CRwgQWQbI5wn9rgMshGK1zowVDAr",
  "9sToVBbY/exMokjPql8Q6aooIFmKHP7FbQQrYrEGqfDkOoVFhCn97rvtV3I+0dJbB1NkfJ3f/YSf/cl7rMRMZVdSUYIwTwg0kzM6zFf4jrnYNuyNbbudXAugUI25omSM0AIrhSc5zFjEkIsFbqNRO0Zs+6YwY1vawDiyOhySwgBxkBu8p3B1OhKAR0ZwaSOmqdCa4J5Gb0pW2oLR03qvPPGXYbZkG/4T6hBsSXoGgdX0E3gHhj7JQF4kb0FPGHWPxcUO4eKXHvJr4sTsTl6MtnC/l+ZxRFXeDLOP+Dyei3yv+3Ibywi7HfPaU7g2jjHCLskMQ4S0PuhHpZ1IbLn+nn2zJjLA7jHsiMkk4RlFwD446crg85L5TKpsa3JA8cetcG6ZP1LaG8o0vplS0WZl7pgMzcekuaMfygu1ljSzS7zt916W8n2tTbFZfWHr5cICKGp6tyTtk70nnBUZzwuyt4MMSOOCiZi1XUtVE5aaxO1DE1+5mkSLNrVkLmisdJC3nLdJTAAitSTIqGbfj+ivokzbpUk7YPKC5EwiqIlfloiYxuhPyd9Wa5LDnXIA2e9e1LqO0jjn1MgEqFoKJ9/uqrhOXXY7bnUcmEv32A9ub7B+JUU2Yyj+maCRIuK3BavmnQLBFCuNAhvxfIqKuxVXseY4yKlIV5W31n6Q6GTnFnFaCdkbi4vgpZ4682ye0vDebRWzcUdK6SC+COMpBsQBJwqNn8nk+q4/GxUYslGQSniXMzWUEU6JIH1k1rNTVM+/RRXBVBckA7rE3fizF/bMCu9cylhhbYpdwy4vOZCWnGR69PjooK0yMVA7gz11E17HfdpGEtlGvmuiYarxO97+wYHfgkU8tnfpl7flfLC6jGDIsHctgF16WwwUK2ovKWJcws2uKIhUbt2ORxEzZx1Rwib8upRoIdRVEZ8P/8VE/4+zeBoNatTGn6DtAWYvnsBGiHJn5+nTl86bNXRYu4t/x8N1jz7aFJ6OpmzLuA6TiSLBiqQWflsaJGIMyQVNmhMlaw49BqsLzcbMcCFK9+T1YyWMyoaW+2MPlShNUQ2z6QxTUK/D+iSYv2SEcihNA2xI4aEBPn/6alGid8vH94rQOyVppMCWZBZOZTSCjMYyYH44LOsn2XjtNKxlqbF32HHtId2Cw4mRNiX8CLveujSuCB5knFkJXldGdLA27SNlv/o2p1BmsSqSFkAXYf2Q84gFoiCFnishLy3C4XjxH7GVK+yLuXSl+CcykdQb2tvNnyHMQ1E54rz0aRRiEvbYCGtnIS9KYVbcUNc58EBeHsnLo2wgvDrC98OXeu5X7ib/aQYa+JuqIcYL09/zVb9LleBpLk2cRziaj6rRcZbIwTOCHJRa12RaOevvt6s+EAap03YGUT6axhM0wZcNcLzaVxnSlHoD3Jswj8XGZPw15LWTEDTEHLTMKdEGCtkClTFJWmvb4ixb4XvU4UtEnmkFhshKUsHA8/cwQQo9aGXDaFG6L1eQKjHKel5VE/Yb2MEEvVKWxG/WMCGDCujFZVAAfSRqiKy7hhk7UWbsUuJjohTLVdmPCWzleYSplO4vWQLkJoqmJGdK0ivIotsRT6IWkQh7I0K1818wOnG/pzQWbJzvCjXPRt1kwqSTi2wfIyo7kkrJVVHHUl4/iUbok5vGeeXWK7QLDWEnV+6YAtD+Rd0Tb2ZjkPE3nONZP6H4xcoTh2xCKeruHUdTpA6jkAAA5E1JPJqTS6t0hMC8Fb+S+IOwxG+BgmDI9vHfRSJuJWT7ehymT164Som9j3s3HAzo7RqHDZYJkOqSPCrw7Ay5BEdhsQULc1z9ei/RagIn6icJ81bbOfnx+F8ihRWTZKSOkzTQGQ6hkqC1v79QYc7taqmShqRvnhXaZzKf+g2KJG/kr5OogBM2FI94MFiFvXICM18472cg8OITB/gB/y8V06wpAEJMAZLlkT893FYSmHhm+aiPYFViDPsVQzzGTP0L0OjCVF9KwlFuXXqfpTGc",
  "SUxrVw+lmGXSKJP9FctOSTb2kB+/2jkAcQdvLB/nBy5gwvtUmGqXio+VE852eOFp5VQDeJLy88WxysX2EIoKpwyAbicPCe4X8T5mK6M4K5ZKTCLWpPjmG1GTwnytNuD+ftH3K/I2vwBEhfHCeLAVnxx2QsTGo+6O1pV81h/HhXAXcR3Ecu7irqyLlohAkWDQzZRJosV0ORr8SIQ6x2Q6qvi3sfHAeIrdSGVvz1I13BVOEvH9GaJn8IBa5oiDDB1CsxKS16TGjF3v9qEYn4z4PfcyQLkPruA/4gqJWJ1MVM7ga7Bd4Qr8V/yWYznCy/a41b0TEmE7g552VhYiaskw6pr37dsHmI9v3B3R3UJsSvgunk3+JroRxOFUD7yNqc/6oYAYAFyif8U1Za9ih2GLCUMnzQqvxdTBx0k3QmEvRMKuG8z9liD/vgyC9G45csp6iL+EMgpeP1USy5m+i8Yy6MFN7mX+mY6Sl/YdC7tM6qbSiMQ7SUmdGMFu1oU13Azu5gTdDGyGm6CPblL10c2EV65kdRQ+MGVyjKjEjucWYZ/CqpXPyS25yX7ynuhKTJV9Cn0KMdSWrby5FXJcdWbIHLEgVy8I3YriH6dYhM9L2/Y9jJz1O9tBsuQjD4yPbGzogEHz72+/R0ev6ECGAbqmAA8fHnf3xixjQ5/nvowcxNQ6oeMCMTk9NabKgHgjLDYZ8UWUnq8IDx1Bs4k/xXW+RL/Ibwe/vzP9d3RHuO+wagL/BZIqevARdO0+7swmT5DGQxKbzN2rODvDPactqLLlFS05tcglyteQGsmQy6XOxH+FGwwbAPnjNfDYOsekNAdHcN/d+7mv2G2zJ7KGRaKF1Ll62mAkJWchdsv2ZMUXEoDz4GWNHpD0E5p99D1V785DcjORU2rpkj68TRdt6XfR+ZVScBHq9AoLlxoBrAdoeVOFVlEdz+Mn3203DOYdBYIOKsGHpTEli/X70zSjz581zaih5Tf2oOz4WqycY2Q4GBMPEr2n3xZsZC5VYf9Mzf/AjKBcZ+K5gEjD/mkcLYjfMTDe+pGqtMgsLbawUmiHasH9aX+wjDste4XPGydQO4r5DNuO4uZo0sbsgLCf1wYdivENBDbVPBgzMpWgC+xeJWPjfOFqB/MciE/cc1EInkcKqGWsgUOW5ywwiekvCYMsx5xNCrP4Be0h051oiwTnRuRBuOjB4LsYgi8lrUmxENBLgsxpRyX/tJrOEQzGEly/wq77wYRuSzqiJKR40Jnr8DQRuB8wEe5IhhxQZkBnXkvKOa3NvlcO/Om50gsPs19kg8zV0W6apwci46Kjci8CkYfQua9oYATZ6zSC3qkQuY3UAl9E1+srizOMp1OBd/NS4N2cA+/M6H98BlYS5UZUQGLykChRQkpp865NZfRCkKhCLWCQ2qxJDODylXtlxlWNU2mOXBH8CHOYMQU2nBgwSBLqaGykxZRkNAJloY7CEMeY8NK3bjXLiHXZLmh8xbZEd8XhAnkJNIbPHUz23r2e5UV8+XnrgiugdwhTbasfFTcoPEiT6Xi1tXSITLSv+YERs/DwFpajXyO6Dtt9W2hVlGxhhxaXYxukL6iUdFfyGixhG/dd1kNdC5BDIHBRwzorYSXUSRAcllkZlZ3+ZlB2yQguhqEs27j1FNGt5lhTzfPlhrl3CauxYeV2li3cK3g0pCjLxdIyVK5oFl0dOknr+bbfkCjURPCr/Lt52tkENEboi1GIAQ5KNDIOVekI0Vmvo2VjM8mMctzGQd/Hp+X1Um5b30g9UyN+9gVLIiZO8OrVRb5wRST1rMxu9VVgtBZprs+/fWUm6S2a1mrZaVMptrXnTJ5cLJHsSCLNGp7fSHGlZlNi/P0MhIZxZ2fbzHJZFrU+ucZKytL6ztumbChrnHMKdRIeSFWjk4BAW/WhglbCUZj2gQfBBB+lkunfSuyz0tbsd/f6moTPazMUkzAtAfnhFYXkx5mI9TmIqpTeNPxM4lcDNR5TP/vljHvo",
  "qYMkvO7s9A05oF/abEKCkArP8BlH2+lEK7hipTVFRegu7zm+zuxaa6l9M0mLrrEuRTmP/erWFqlZfS2cnOsZzLx+zREzBGir7LAy7a7wy02upX++r9Isxa4YGs59YJaw/HKie660stIMEitd5WOPYw9D2ieez6YYaH3IZebow7bsxDaHBUc4Sk1/ZYW9yfUA64mYg3mDAGd1JfFWURE+bRTFoU76BA4s1skkhUM6FEyqUpNpKs3beNZtoTxGodzQDmAh6vSDISLXGNXxVEqBss8hv27LBANDRYAGF2Zuwf6HgzfSyqxkeZlJICL/gEd8BqJrmxwZYcPqK0x0ozJT7utF6Lm0DhLmQEY3gfZFoN7rjwg+aw7p8PW71x9eu2v0Hrq/a1N5aaprJvTM5x/evk69iefrwPRyOyubaBQV4rGcDK/GQOGLKqRLbV21JSKZvVDQgWQv7NpSINdVO5jZAYUXsFpakJHOVhDzvBzEPC8FMTfLgHMz0mGl2CGtMLXJ33WGx/YIXe0yyHTOMdg9aW8kwyPSc5U+zzHazXKMEW1flegktUbGKUNELFtd1ZyJKqsMLykYxms13ZuO5bTL8JG9txHGyFlp2EvLgQoqhVtGWxLolx3yTIYETQim43tRAdUr5RnB4kQU0sfnYClBELuzIV2KM9E6p5pcQOcWX0IaWO3xb+9xqi/7WwVoUSHnj4BeJM/ghatVpToZHF4c51ckDku3BB7DHkgcNdZYePpmmLmWsuRICaFGKaqIBdhP0IVMvchvYogVFciKuu5vmYHXFwj+WwpXow81hKt9mAE5cWYTDO8KuAp9+jlEUD5KuFMFlBkBy/EsiH5SrgilTiOS+XZE25emk3IKab2j2s5Lmgsr2oXr785b+QUQiuRDNunKv99E8dWwEMfqosa5jRaVcZNzu98dSxQE0l05u5EzGXf7cETeesr77AbyWZ/geRtOD27BhqODn+j09VkZ4lkZ1p8VoSsxiBU7rqA7X8gAbYeX0n7+FNcj11mJ7eG1Jp6n/eS9exkspHl7PUZVY/62eNVyu4xM0GjLRnTmrjkAJPxorNFmGqFQwFOUE6zhROZfYJ6ZWzgUa/Dm2TS5z0CRhf1DvPYlxQLvYRbQRjicl5bYJ8iYLolCOYfTeA6U6SBM52HgTGcIrpty7GxJ5BdHnLadZp38s7G49dyAenyHW9+r/SCTvxLmo4tBP1HCR2YQQ0NJ7MgajIQtjKXOrmeFAF98MLfLvoyNb/8dA6bZ20zfwJe5BAS+XE9JmlQKkXWOcFt6twUChHh8dzendPS5oGILgzf3kd7065UOA9A5nlYAiSumkzoQ4oZsoeLS3VueFrMq44Qmj3WaeybFCNhWmRXTXrfe8Ac2z9e0yEZzB88xUsHJ8MkLK7Q4ZPmU4JLoWRCZjaA9VwDDYmxXnBeCllIrJU8o/h0afooYy8ez4QNzto34SFgLDo3kins6KhJ+y5BC+NOIJqRfuk+Bq2MI6ZYIH3TP/DONwFhNP4iREJYkGTGwmpg9I9EflIN4xD4QSrdz8iifhVgyoo9JKPetDn2o8UJGUX0Gh1QRajI42PNqpFyEln7WNHatAzDIo5ASPf7F+syKhIh1h6cs2ysC96Wdy117nx9LCJGmvBd2vq2eNRnE/TOwkrSoRoaDkFa5iIjH6OsoXX6X3dSFfy8bj00vXk3j6JJCjWUBkqZMDxtqpZqr8f99WKeoEyS02CVxnUWN6EvluZtE36IbC3F21xBy7RBLlnRthA2TRxEcLpGoJomXmFLBAo0MikQahinm+K+4Jo8nXJZ/ijvKU11oV4wMrhRO4kI5icUdchUX5Cqu1Pk2mZgJU64r9X23EpV4yWzVxQumTfzUshUpxkpVPIOiq9TzdfKL/XICTdrde6AJWZ6NI0ZpkdpvKujXErw0Oz9Hpt9/YcpN2pRyk66dcpPKRBoN3J8utUv9T6bMGiL6iaXylyJo63Pt/n0zZv7rC5fC+BGhXis2",
  "9dlvNTD1/GYZuiklAPN0Fc5RhQovN9rVx3Yz1paCa9KR2nkpnDuvC+fOl4Zz55Vw7ojCuSUdlmu6ggQ3wSely4HG8zLJNYJT76G6XEeNqssaifxL0vQthUHY8Nt1dsSmPNb1clcFtKQZQ1yWcP6SJFR7PHRNJBS3V37nPlmp9nfgyvpfIT9cvZTLPjrSv9xXGDSXkE6EWgVQeBMhq6IQPLxFC13Y6K6NF+toAP8uYubyxKHoywXM2lwHDHyst3Ck2jVtpuYU1dScopKaUxipOcL5KsPayz7YFM0hacUcggQKCZBRXnLqEQraA0xE7rWG8TS8u6Mfd3eN1YzxqS1cFV+aheySeM0FlkV1XrFkSIhUW1qjlhcE8tEHtOs7b45+2lc5MTmB/8pSuTJG5I0K5NrT7zA2Uw0PlR+3PuwIEMKSjg89KteUpIvh3NVfteLshM1T9aAcFuDu7YtBwLsDzN7/VdT9fX90YuR3UkFKK97I3u4xbMgtla9AnfokSmQSPeiKqlx7xICeLUFpNcdFdTZVgwlhbS19IZ+ZL+AvIjkHmL9K7HYrRhM9/5nNih6QHropIXW4UBEWLzFukcmaQEmkzRruvQqvQqynC1oF0Bx8McN6SUMkaVeVdksATz1B6HIjuNumOURnhh+ZEOfSBmIWg2yO6TZZLU3EpTEpl66JwUqXPpZdWrRrYSYIfMXByFSMdxbbXJRycRAy6yIbT5KogH5nl5fII5YSQSmZVlxTplNK0raQvFJq4RkGO8KSBCilRSYSdg7kBYjICSgDQGWQTBwV0RiUuovf6WRhxtjpmavKdsusshzrduRmMdOv//m119rs+fgH1zXde7iDB8e1nhLP0BMxPRHbTxhFUVHNJNexIQ15kYHScV7ZxWOnn2GOPRDNJBzPHsF/Y1BVAtLHNFIDEW8BE+q4VH4Rsx8w4wLREU5CWETj7BPq0mcC17kQW5MAmy5jTM6V5b4FaZOHRSA5irplgS6HhDXHJggoHPDWZ/xGhJiCb7TkWm5GeptXR4loJVRTt9t1cUSu8BXj6LloCcilIjS6piBJEBrOytByVi52NZNMBSfNudY9Vqy4JXmavxmo2GuQnLGeaLiKbzyqXzA8wGjdpQl3cs4RQOKBllg+NELVW9ZzI9E20QmMtI3r9Y6PnTwYAgnPpp87kYxhfu4HmFTXsRIxMNPTngA0BGHafKFnIWmFaX4TTWWRey/xb1e+5L4Pw8vAMQdeULSqrOt+DSPpI8xiImUBaD/qqv4+FspX6STn5ZMc1AD6i0MNS7fYVSSDpAIbBVnes0B/Jd6xBP0NVAsfXVVUdaGvfiq1Wtso6Nx1LVrmQ9yNeZNcl3Stblgu80Q45uy7WBs09dDZqL+H7E/3Nlceu6SbN9QlGH7EggTwhRTxUUTsyfCjL1Fzf0pBYehfPH9+sf3s+cvLly8ffzPo74TPX754/DJ8/OLZy6eDp27wIzy1Ez02nrp4+XL7+dPtFxf97ZfPL795fvEStNcYa3taxWgNAnqIBNS88p/b7cB9/tg1ShlkkamBeikoxEbdnrwn2k6bKvdsbr+A/7qd9ukf/zi7O93cOvvn4J+DTg//+7CtaremnXTTFc9ibYRI6l+IKp0kh+Fn5k0gsVPCWcR6k77bwXpxItjYewBqW5z/EP7gFcCWim+7MXpai67qd6yrCW16so0elVXpUBEdkJ9PY7PkkP77zBCoYzuDWhfjkcDY8V434orD8FcZ8yuabyXxPHJAFEGR7dnBd47IejLqPyq8L9DE9Ko0fxijkuBTMAHwaSGyu67SZSg15SKKE88Lt2K//Tx6qjoLE7Xzcrt3/vC2+Pb5dq/YdLkKm9uhty6TLJt6Rfs5LrBzHY7dTa/4GzwIjHET/8Dn04LAtRbApa5iCifgL/+edqnL3T3dV5wb4M3mhZCKnCWUYScGCdpolmGSr6t35Ucqa4XETHT9d6rbRJvVrs8BHdDT9nPptfPyclyQiRY+rBuT",
  "cdOVVnlcv6Z4wsyuJMbboo6h9e6D7cVCj2Qayy5Re6dREJ916WWxKrdhUUw75wyNhpJqJIHPyIAQL9zzYFiMkw58F172qbSL9UFuAWgXPYZ39Yz8YtUHo87I3fBDDj8UbbANr0hP3b1HwXnlKsgbtDgLBvvDTy9QnrDbsWpx7o7jdItxeLdJkZLtLnuqfI76XGgOh4gR8QMvNHJ9zA60vcYMVN87/c9vz77uYaFevx2cg8xZ+gxGwj1WUZi0nbBGqiim/Pvv0fwDsIEnO3d3XuVaFxktIjQCLyHXx61SpK2i4/tJouoInPG/kRk1ada+gTX/YYYmUS47zJAcflC5FnFSIQqBXFdTYqKEKN1DF4TKvxvqAvXZxkZm8FsUQ0DwzD03vNpC4WCC4SsP4JFhnAygDVWR0csMKXyNVBuHqwqjnZlyoKSxXu5EpUqE5ersLV55GNvGhoH4Cqcugm6YGLCRtubUTVjarZmyIO8CWSmC1IdpqUozkk4FlKsof6HYWX2WKBg/SH9qGaR2TBcDlhBAQEA75wFLgF2gS9gbrD0fPAG6LVv5e0pikgsC9Rx48K/ZdAQyd4wVj+fxFbpvNjbcY5Au34MmfcW3eHvC9R8oJpIlWH0jyKbUZjueDLM0uosn4QD+kw1UvXXZNKlJWES68IMpvzRG4kN1gD3XE6mYW2PEfhH4UQk06VPNBXgQq1bp1vQDMFkPtstY/gNpwvp76vl+McQCmjBruBOn8E8POfzr6RQuPTqMnfgYO9+Oj8NBx+lj/JfUwAYxqG6XGG0iYJKKbNzPEkcWahJXXeHbHEXOO9D0ps7PWH3cFbWgqUWKRo5HaFvAdMY+1nXGgOURTCtVvoIWW49APlE9c1+hXTuaUjAz+4AwQnU2QmeLDlFtOd/PUtIkD2CY48jx9tPBNIsH7VE2ngDFmvochSIGQh0xeul4PHy/xfWvWM8xl1sW+z2OpuOYdAIPOZZ7BRonEkQxv0bPjxAJ1Kjrq4r/UnAd6a1wYqm6MA9RzOMP+hVxBTFFVSF2tSxYw1IdjkioZsbmMDc49P4KrWrQrXZ+07pGgKT8IpuA9tTW0WjNL4eDz/yh21H0uRMvDCQbOCptuAgNXk6jfMjI2UX35zgtXu5Pp+Hn1iWsiAfN9jFGRnKWLZSnN02B+ne80nZBXuq6eDUKC897uhULWvm3pz78DwnNXo4x31MESNovvG2fpd1U9Il1Q3F6URI9mfVBn40nonhZCvym/tmcH+xH3i2e01/iPO4n0Y9p8hkr+4aTSSL2wgnMTjR9CzNRoKvLngtopUExhjudFMgcqozAM2Zhp4YwoLvMbhBJSEOL2q5NPHLBOitlrdZprNjc70hc3R1teypHLlwg1bA2lbd0dxAQ0k+0vbgcca/l4TL6PXNyezUrERnpCHVzJzKQxFjh1KNds+hELflnZfiBXNZZqhez9EzNHDEbr0xT4xR9gkalBIu0tWcRiomiEBTIDUoBkIee/KOzxpSWZ5Tm0xgFiSUr57f8Qs8lzQDtoh0XJ2gyyaaUDqwF7EitfchBK7c73z3bebowidKbY2fDOYzyUZFNuDxfVInBlZVFcKZ2TUPjOWLIu0Zrkpp5HOuJkYF1tj1Bfcn1z6HCPpdUH0PfMcxWl6HDDo7D2WRGhb6I+LeTcAK9JSbiMYcInNeDK/jvd/E0usw+BYIz+ApQMpwkiggbQM+gbM7YiA5EnEuUOfuSf8HHc1GjhqLQQEBjuDtCJ52gddPAjS8lDs+FsGcHRlDSs7MtgKjYpWm0DiMqFzWk/IGMCyA8frH9jLvndmJrOyLU4eFT5xBIXDaKCQuxypLES+Zm4Tf3twVI4itRTlpwZGilrxk27DMRDE49MGosVhKoI5CXk1ylBGfTaOsiSyjHdjZGU/2e9F4gxMdVZZVAzxDPVT1KNZEmLyefdjGsbGtINs7OTuu5a9Uo6e8JAULuF78jigqkM9wRj1+/ltz529iIBAHhJyGxYkZi",
  "Rds5guMQJkY/4z35YkkkksJVNOJKBnJX0XdxYuFIDVvf9qftUk8NyQ3kmB9PnJ3nraebosP8EULC5R1OV21BDu7pwqJ7lXGVJLolQyi555YOqW4kb8V5lZPexjPaFke0LU4oj6t+mkjUZIB16P4Ry03UYar/PckmW7OJ3KIgicVJCFuJ5EoqJiVOQ8cZIQYAjekKzno2oqONIPiw99AHAkfPcFDUi23i8y3nOMwLkpQNaVAek2sge9C4FPHsY/gr6Rd5exxe/Hii46P5sKxT4c+gBo8aw6AmhajuV0T5qugBtLgBXRAvAi/Zex/y2KjnFllSOUGPVgVVidbSPc1wTJra0K6ZJXIqmzhzg1CkitjXasrlvSVQoJpgK9ScMGDJWFMiYZXOlDApjfWFuVQgp1Q5DvmkGWVqfnzHD0DzFZGzgmZKoFoxD24gc1R09AJmlLxHfw5QQje4CNOLKOkIvzbovVwv8FQtVc3UiIvVXBohoFxUJ2IQjxtWnEfom18tqt8sln9xPam31CecbDXNWKoZZ7oktM1QrqWaxZeeJf1dlSXkMB+5Ph6bNHN9aVZhSVCphijYoPqH0tTdHQXLwKtPdnTkh+E0bmk8yeATzNBuiJJvrVcvvCwwZaPs1AsTeNKh/25lIxGpxh+shXG6CickOOyGSXyVbnG1IfxKNN3FB7ZuQMTq4H+kebDJfvh4e5ujMuXBNEiurd2yYChFLiLH4RUwDdNfixX5pFCnZTYhw5V5ukJbWS9FkbfXkx2TIyylZRrb4snOp70fQI+PS2Egj8y9/GTnrORrQ3HZeuBT+Ynb1foY7raAtpqKBjB2U0/ZGBdGttZkasjp+Diqj1som4jy3SHvybFoBg6cvS2jrrKnMvCbsGnCBqQ4SZEd6QYRwoi4qp3IsrGtox9Eaj6Q4hYVB6NlArT9lDi9C1WqEM/RbIwxMjic3bgnD9ArcoSTPb8TtkBNh+NzgHZWLzKmbGxFh4ba0diiNFryo21sXIjfW0OMk6WpjGkqW+HVFmhrLnzEnsmibJUkk3SLrf4KjC1eHfplWs/Fx5aDIiyELbh0SmojBXU0FMdgX6Vdd2vHjoc6UXIQZ/o8+aZygNZuu9T0q2gaj2aFbnrfOGii8p4GPoAWznCi7ZLA5rGSEQqvPnu3VC1PWKRTZZGGNvyvPVzmGKb7VyRlX7de+kE/GoLOnU07MJ1ZVgxdzILklRxE3dujQRR23K9eht88fXnpBiesTadXcO3x5fPLwXM3+Cm6oEj/K3ruKV3DVGq+Mnj+9PIbTsJzROlVuBptvwx3ImxvGA1mSQQM7auLb8LHO/DkgYhYwmvbfWzRDShFIB/StWfPnm8/67uLsnX3CN02VhAPlq/joCQRkaQixwf99sPbn9JFD3ZQd+fcNNUJgWRsN/UrXCh7FG5xNJ0/QiJdOfy/KCxL1VcR7zIJC/ScfcT/jIFEDDvKh+y3iuzo5EfhANf+7xf+Ikgx+iiHmRmHBpA0heki5hQH6gIh5JhaI89aPUcF9Ja0cQw9owjvFa0k3bEKABhT7nd+6oq1oHG4Zz0Z6dxwn8MGDPd+kHFYBnopg0HXxHoUTbROVDG+YKguyj5Tou9lV31O0F7nAxxF/lxw05W9be2LRCo9vKvu3pVA4r6SkUqB49ZijcGiigKtHNXPsX5jAfekgARJTIUve2wS4cJQLmfz/Ed98dSLrSK8In3kslRDswr1dVmG7BrKgZSrb15sTQQM4VVtCc8lMG0lYprAfheFfBAc2HE3X3l4DUVzKZAP4utwcBMmKIxDr25k8R4BoPx0QWV8burKtGJlXDwtKDHycdnY6Peqw8k1HtbW1kXn4e0gOu3jIgNleB4BZZCoP3UQZeeLYEZ7LWqhbmmg5QATa+HpvLvz6rYXwqBfJLNBlHv8nI8SO7zz8e5OnQaGJ4Bj/C67iaYHIYFRGu99RMF/0jVsgOPuzGN61O+6LsVa0CR01ST4/W5l//EdmReNaSRj",
  "zmS77O49uLROjN87dT0u3CgwzF1EkuVA1kvVjxs4PGIuYA95V+VTV2oCJf/L5uORJe5ezcVhdeEuaeEEK1mYeH2X6+H13TTg9d3QAAeNqV5mebw/Ba+moXvUwiEeJhW+EbLU6TC4POvGLaL3MvZzS5SIZ67sB1ddT3ECCmD5+cOBBy9u7QQ7vo8KGFw4DD97/uZz/28vgnfd2seDbeNhZCrBYfd7scWOcYvBhvbwx3V3e/f626vd681N/3jTdqvDALZATU4cYP6IdCFmwXh3B97tvqOXxQ46QLO1GONi6+GtOBTXPih2gxPkB97jwN2GiTsP3ujddtTdS7wj3E8H/i7047y2Hw9vD+CJwx6iNMO6C2AiCwYMHiVEyWuNfviGJvjIiNY29+Mwntg0/EgUDSzv0SPrMNRQmiMDl6QpyvtciAj7eujXcFgTmCB/t38fgM+XS/A9lbY2zkh2rcqoqk2lvO48Qx0YVZYtUoSFCkwg/0s2JBI53Oh4S6y1Gw+2jg7RIEGCjZtQsZXPUQiSZAqK1DS+cAPEvftHlkYdF9pDCwyDuawezk5VLF7jrW3EaQEl2rKKLS8QDjuJSi8wp084GeGECmSA/oIFOcI+/PdtiOU0/k5FNU7oyvs4FRkC16XQaWxzKHdnGebq4e1xtWT5w9v92kLyLHo0Qr434BxVmLPMFN7X5FOhA5cp9xXQyGhK1Ha/TFVt7C48lwaYrSKIsoU6Xma0Pl5Bs0WJbo2dMyI5rwyIQxRZUKVh91RKx4EthQZa4g1sgTFwxT9SUMQr2SS+wDaoEPF7yhrFy6KQEPxJKDqvQqwj/JZak9dk29/FWJJXMV5bFL/p7t1IUfzSV8mnr7IsicK0QiGKsJ9EW8I0RT/UHbyAVjT4Z4p/CpQYnqpv23BBCouXuEnpN3BblWwOF2zqhc20ZZNoXFQrxQ1MLSJ6aRPRi9k0B0WSPNHESYqBlJEvLTSnNtyQHbuhdvH3D6EnxJlTnp6z4Ib6NKh20krrPufRDxx0kAE3wM4NxV7f3NFVGGSJ3+qWwo5Ss9g6DRv+xZlWoM1oPIIdPCdTrVYL+wY6IZtxpYpOiLN2dDtt0suukkblViBc2qFGEvR3bwovAvaegaSQo3Bk2ALG2brfESYA3fA4YwPOpS9Yd3cNddQ4YKc3wdVK0aZOVIH3tnY2L5GV7MpPv2tWgCdk2wvmqBvaojvhQ5sMmooASJtS2Fi2AEgPFy9q1MZQ2OXs11Oh9ezDzgncowGc97mH/4aujxWURD3HA7x7PM0GsxECC8Ejyjbi+pvwU5lF+KewiBhtPNs+xDaEUYQ+okwkxlOHTxbsWiYSNGWqLj4ojCfycXRu41MhutjpEWU34U4o0wq8cSYqmIyDfjDkGiY1c6Kl9LEREcsQzMuhKvqLL4G7L4AI9sNpSaWIrsTSsDIEEx9ORIksJX8jk8Y/gfJQQSw8vjQZfeDjeEUyn8D9Hv0GsWtOQbWISz5HOjI2i7goJjeuVHLpr5H1R2Ot4HGw7wLme6KVExbWMH2vBnSIsSomgqFVqmSPdWa2Lk2xLP26QTTKQZS7GKpUxJoOl5MSD9DtzTRVZCC292pknQixFn+dxkXUe7QOuAR8ycSuZ4brcJUJE2XRHEdoOXUltCFZ/X5MF8J78+S7FwtZ2pJYPiH71b2KzC5ihMGVSIFo+JfBCwZWYH1NH2Ip1eI9+dwm8mSSs4i82IpjHYc8D96ULZH8kN/cLtHTasCx2NtBn8irHxBBDgQLhG0q3JUMFo7mFLaSaBhRgU3k+eqtj+Il2kzinY+lF2xbivU6bgDlNzUuWJMyQp8HRnYFWXArqk0y4V6IQZQj+6Jmi3EQk82YUyrYbgzUfhznESb8eKfLjciBvP2jum3jFiFXY9CiM2lx3i9bnPdLFuei+2MfgQMofvR1Cpwzyj2CWbsxzLf73b3TH7x9grnfZ7HrzMcgdbgBl5l78n7XL4EOU8Bb1/DW3d21L6y2JcE0",
  "yLu1JBjNKiBAA/FXUjZeVvWWyPavfgmi3aE4IKyHTPfl3/Lub9nsw6yPBFz+Je98iEcfshEVO6Q/6FOKzQUGyyM2gANFm/xnPuP8uFYG4LrV6SqTkI3kWjM4O6M9knRLtv/H2vi/K+CmvNN9ZC37cJISEFW9RJn6VGVZdiMktW4Cnd20+eJryi1b4jcYlG3+sOL76/gN1HN+MEMdSskVgSEx2DM7we0kerG/wjOwv65nYG54Bsb4gf01TcL7NYaafcskDLTM2w+utXx80N2vcyy86e4vcSwcddUJqjoWfunu/SIcC7+YjoXgdTfVZ3kN/8K+7V/Y/3P+hTcr/Qtvyv6FAzmeZv/CL7X+hYe3r5tfLUB//ar53fV9E7BhK74JvLbEN3FU75s48k145uveWC2vMKhbzoQhbsms9bG3b1j1pOlzhT8gQ39AZz+4rGzDa2m4tM/u6+7ea3l2j6pGAtio3lHw2jeektSpN/VSGJmxA8m2Yi4HVxrZ21Lpoa/LZAKm4qg0FaCfi0unr4V+/rp2V9/HYKEOGc6esFgcaFOusFgc3c9isW80MF1m9l1isTiqsVhwx14ri8UbWoIvNVEc/MUmiuAG96fYV9daDd83Eqr/ofyczjVG3kjPwbXlRtgyfksfhB9cN7AeoNwL9GjAvg4O9M5GSio27W/dvYn3GwghR1YBQjbZw80bj25jdVOqOybb3tp5jNTTfucSyPV7FFn048EvwLUk+Q/crwZPOZJAxygYcQgqRkFHIaiYAvhr55vwmxdPgcPlYRe69gvsdTiO0acfL6GLf/tFrNlZkIbdI9l/MeJB2H0jh/wHj+oPH70dv/lBFnZvF+RT4Wf/cLJLeMHXV07wyjW8IU3B+Hfn1PW4kLnvnvlZeHpy1vXon7u7bX9zR6b53nR+C/qfO1kYpB0hJJJIDYSH0nAHM5hO74/gBNbnj82TYJuCIWchZ3SPw0/eDnoW01AO6bdW6tce7uUY+3hyDnxhYG40DmDtxzFsoquZ45kygb+6mhgykiTCMB8qliO7KypXfRvLk90PL0ZXVEQRJIQ8hLVDhtqOqYe/rcOAHt7CbNRZ5dmhhIhve/SM6kLZcRtOyTsq0amQ/oi1iYTw/lur/9kXRohBCJsEZcVBuOkiEAeunEHDF1U3KxpK5IBF3P7DW1i59izEepGLv2EP1/nkeTXk8eFtFi52y9MIOxYlrYtvBk8uIvLLNc0jkVHoy0o70Svo0g2ybgNbIv/n4Pbp4mE7sABNG6rJdNZB3h8JqwEV/7gCKR/UeLSSlf0Ji+CdpqKnQNDOutlyg+ebGoMnvMeeM5QY31T9ua/r36n6c39R/lwgR4ZDF6jP9m4afnsE/9nc9PPwnk5deH8H3+++5gYEBQOCcA4LX3HspmGdZ/c3TeGB9AGJh90B1G4WgvYTNnt34SPd7i/ruHfTUPt3f2N/Ubiug3cQNnh44Uazi9c8q17pSdJXNoUc6W7q23boiH1kkdzAg+v4jGuI7b+Nc/jNfycX8F/tAE7DJg8wbeCqCzgPNbk5NJ02+92hxx4PPvTXXQW+cgB0CA0F6ME5MCKGrldEDA2Qr++zMQIk4gdH60cMHal+vdYnHVQ775c1IoaO/oqIoaPGiKGj9SKGXjdEDCk1tQ/a6H9h3BCtHDYH63YJEvOp6Xc+CMkwU3VRH3ApcgfP0vre57L/2nCBl5zjymluuLiVE5zNH749BGXN43HIzfEGNthMK71v7L0mqwq/CY58pTi/kYXW/VJxYXH/SN1HVKXSkErztPbEGFOhxy4HbEYC6PmQi2POBBu48l/jYuiRbRJovtJ+DoQS89Tfve6+03MEp0qp1g1Bh28wZYe+wpOt7G698mxP8FlrWieo+tszSQ/59l7TcRKNu6I6m2d+hzrERlXozBVs4RSIIwtXVNIdbo1c8Zyys4pHocNv6oxuZgPqHdGGNMj2rpeGk7DK/wYP9BvMXfuzcSXGQHOsObb86xUj/BtF",
  "Oo+6tgv7dXcv9V6biy2Eg0qd+rBqJdTeqDdreqNADP+KQCnfWPaMJuOaPCi/ZDA9UcchKf7IylMOVxaft8rO434oT66/2xBOcd0YTkFbpybM4cgKpyCjGYVTvKmEUxwFcwqnOFoaTtH8HRFO8aYSTnHkZ+VwinuY7c34itfBL6vUjd36b6ECAW9v7WweiYC9BifBIcdWHKOSY2/M6+7edTm2Yv9fH1txvDq24tiOrTi2YyuO14itOL5fbMXx6tiKYzu24rg+toJMYmvEVuxbsRUHK3Xm6y+KrcDv4gzQWuS6i02xD/tm7EMmYx/2K7EP12vFPqwR5fHfLOBAlsm7ubnBMjwIhZJn7fD5S427+eTp82+e9Qcvd755efniov/k8sWL9UoRDmLnXxFoQJ5Ai/yJdd9fEmjw2A2yVZEGRF2aIw2uidj4waEZaWDHDKD7Omt9hJ4siRk4/PKYgXlNzAB2R0UL/DBARMkg9m/n4dRJVLqjNE2D5iYqjGg5IEOHkagxhHldMd8SJBfuPigQ+NeTDyFqnqzIrGGk+R4xGwmUV8bmzG3zcobG5NT38tMEGIosD5Rx7SDQqd4xCjS6NfGZsy70ymcM4cxQ3BpASKgWh3MxzfIc861B/ikNXUNnu7hr3YVGLSHC+83O4YIrKQqIkFAVQsGeEki14yUxVv4R13wZxZyqqtaIbX2lcU5qEefTogwf8xzRYxyynXAZrAJGOUH8tQvYuAgQ73zInMOMpKZIOJ4CmZINd9/BSGEDvEV+4dCZBNrB4NrQSBIPuRECRsECA/QRayyUCk74G2K8spWWfXirhLBK/qB/ocR758oXuCwfmy1GCmKkYhrOfel+YdaQBYMK76LWt67cUhGDiap6QNp5tqQqNOGWEwsa0Hdmup4W9z9lCXfG6OnW+SYjeH2VLc44n4iyKCgZG2VSZkbdLVrXmVXPuk7f3+PH5IEx7dCVylLLiloLaJJzTUf6lHitKCWvl00tIxTOJOGzUKSiOrK3qxvDROHIhuXUzRbdPSwDAhujJcARupjNXSjafpEaGWw+nd80SyPXyrX/aWAmjhOVQghk2slw0aillLdG0WeLksEEvY0+Y265BNN6+vrlwnmPpwM4bFrMCEZDEQEuFHsTDyIKq9qN1yhYNP0IRGmPYLUImxCatrAVwnw2QpqDZ5MOuvheIWoKwdn0mLf6Lef46MC+X1cP3Nlg4CuJ7Cgg1QV9QxwdTeIQe18jXi0vCbuyyOOh1bM1ysJaJX94MXRhWMLAVcUAqtU+aTkZm5f+xKI/1Wo/sPItzIDnQ+PwBem+X7sQ6Jr1cCd6gf9cUVybso7jvIWIDciGJhnCRDpvw+sY2v/7bAyCe3tlZ9evW4pGvS0y2KyqYPqvrGEqMKIaCpr+tZVL/8LapX18Upb6elrij29lId3AmY1mXAgjukQ0mTwOuKJ1H81bgn1WK5+u6q8iN5Ny1ZumEjgK047h6Q5j2r1OlkTDMmpduY4IW2501UeLqJJ4p6+IEpH/LoW1GExLn9WGEltKokZ5nag4ysxlJMVc3Z5gtVGjGkcmq4UOQ10uNHiCgPzlwqCD7t5AMCOgYoX4k3krxm5qLpPpGADegj/n5F+SIpvjZRPke2Hiq01aK+1k7MBU0k6TICNLNVsCzKAswAzWE2AGeiusEl4qparZuYECeh9R4bCeR1rDDz+LIioRYvGqotUM3k/wPeZsIn78rppuFUOeBimVSShVVltdgaO+Au3uWy9RAGYKrFyiaZHA1Rb4mQ2IWtzBjr0xgrpCvkSB4Br9u6pcLwWRNpfslVV/885779Gp2ghnHVGH8hGMTe4iUd4N43h2uZrkuSHtwB4n8K8SHJuSfWoEH9yhLNJEg945VjLSv4WuhXCAsOmxZvmM8z/9wKpfo6VHDALsstKDSO+6lmWGtSyzai3LRFSv5OWaT2XBByw8YqjMVABeHdwIkdtphxOqydGBWXzkair1dUlXGmVVwtNhWTUi",
  "IUcVtTAigP6lyjCTyFG0XAPmVRzE0OeZVJ1h1FsgVP55PXgdwXhA4jmwGAXuCQ9DDwQkJz8ukMyFNIwUQ9AI0JsJVFNIxHkRXl4KzEkuRgSPkBgizQG2Cs6AuMNQAFPOWM+2OtlqZHZMiHmdtuB6blV0VrxlDlssSM09sIJcE1P8hB+y6jyzpCyIdWoKxDUVn5cQcYGcCZPYIbFbbCa23iZYHS3hhszAk47bVw4Yz6jD7LsVPrCo02KlzopHvJQy80fKhwoo0a0s3qW0T5wGRaxIoRUK/kxy1hoTlrOtTFjeLJhoRj+X6S4wl6iOKhyjGRcRGBMoy+TubqLJDuwWeooSm0RI89i/u7uFceLK+Sqo0Zn34lPoLQxRJHPkXltS67sB0OoiwkCx4q6PynE7Dk65EusZNAePttr6AlZbwNazS2im62bUbfQaJt3EKASrMj7gdWIXd1rAvSPjE/yL9drvYCijaQxyxR2vBX19Gl8Mf0cJFb4YDLARYh90j8Vs0JZFGVfokzYGztgY+CUMcGbzPMHthGMpo1FpbpfY7G3AxWTUhCvDnUbtK+xCRI30GTZ60mhLKLq/exFjO+/vyHw+g0Ca5oTOlxgdinsZHaLeOdNTcdAj0/EqEFBzrqWL5IsfGYgR/0DpI67oDIJkw7ns1Q2nrxDkHI/UVSqZIZF29wcgCThvs/EsRaVQFEoAfQ239BDtGlpW+LN0H7lPC2jFX9hkmZW0NBdhjPMGVoJPLbHP/BsbXmJJ0OsML4k2vCTLDC9J2fCSrGd4qUgKFb32S2wzD2/hVDLPBoXpegbUDbqqtUB38WdtNsYUwafeiY9g7LQ4dFRMzP0f285/pW0Hl/3Rig1CoUWgMMQJHN7pdX2ReDTQuGIyZ9OktIzUxOEUK+C1nYMwnSO2PLCLCP6DQV5yfm1P7Yp+0ZY9hr2RKoppnHNE769YplCk+gLbFH2JtqJwLzNjoL4HzjgboitekGskcCpDlnepMwHyB/25p4lr0WzkWtdkRR0/1BoImq6gI6Yly138N7Zl0fglP8YVKNm23MVy61ZqWrdyw7rVYMdiYY1DE9mUhX+fppZl4gw1zV3DLpb6tSasQ4vfklJB66NsU1NvYGkStE7nuLx0DnTNqckMOS/yW0FjDDXDYNSGwaAl7UF2Ny34ZLQOpRXrUB7knh+kZesQMEtghw3WoazJOpSidSgrWYcGX2QdSuusQ2mNdSittw6lS61Dadk6BNvoJpwOOlHvNob/tuKB+KRgdgEed3gN/+npFhdU3NQwE5VOsGtJbtJw5C7uZToa0K7sKVtHUBLtcKO4m/yUpah+kQ1pgDakQdWGlAkbUkln/S6VhqAK1IPeAkV5C7ibMZqfb0/jM6zaTHrVj5w5v2gOh1uesSGA29aIQcID0hc4Jcu1FU1uGgPG9sdhGqJVBei+eLXj5DGWj6fq18CBcZ3wN7M9utdanY23PBlQdP7ZwhEdoLoopoGLv2ZaeZzmUQhugdrYRYbpg5XYfhvVDqfx05Md0OdWC7GNSHtPlyHtiQE+FbEs9kB4bHWBLWsMMZsVV9naQ0QIeGuMVAHkK95DdrzTRJPIvOslQeajal2X5lgkW0mcU5Jjol0X9gNY4A8PP6YITqiaEkYLUBVe+gvPNz2QzaPpYAZ0h6Lpa3K+oLFBVjhXW6o5nVxoPXiFpwvTl4iDo0H1yY70kTBsAvs9zGjnJZGUGRCThRRE4DVlgtcxXDNki7OqlQ2Ia19gDRTC1Y9QAwNF1TXmwOMn320TTIG+KaAFxLKuzmTBMeUy32bLCEdZkRR1eTMoTZDMcVNGBSmIWzaQvVp7Skm2+cJsTBkPThILH1FTXsk9fcYD4PIu0Q3Ea0gI+gaEERHlJ/Z++WV5euhlPof4NhZEzeDlvJKoZwQu8o6yw3HI/GSeorehUX2d3wjwuuI0Zou0AisaVJIfpmwZo6dfcjhnbNsk5w8Fues+0Df8XTjdFMuIAkKmBYRMCAim",
  "lanDhGrhK8T7oow/VKiq8t8DH8SAFkzZ7lA09JPvnjjvxRVT9kMEnK0rUHLcswBFABQQ4o6M+356uHAO5VU+HLJZJ8PSObKFPggv0ALV+pFvP9t5Iqog8UewUAQ8M4oGIOqAZJSHoms7r5z3YS7Ky8Hu7sc5vTGNuFdUdZSfffH0ADpEF6xHLkLY5/rDj7HbdE18Gs4kPoamYYQYgScP1Q/jkUqNgtdYT/CT5zeJD7oujtCehjuy0sz2wvlJ1PzbH83gJMKtbyd7+9fodaUiMlezNKTisVzoT5j+PFKOA9CRJwfolPlHlo0DrU+K2oEtR8DKldoZhnDwnTzCclxckEwtNdcsa09qYvykFLSWqBOOnuyk0Y2Kt/7JqGxY0aUs1odvIm1EUU6l2qExP+TSVVqkw7bcmioPqU/qCDXkW5s/LYFvYYmUkR48H0XyG96EGM/mpUGuDvIpMNaz7vcpqGm5zDJWf5s7qAtqmyjsnm9syCeQk8pz4W5sDDgw93wVqQ9HyDYKNDbRb5wi9kYxY3wlNqgRrR+UP8uFCdf4Zk2poXAUp5eZ/U29ed9RYCw+Ya8sdAL6AJQnf/vlM1DbG0wpIErTMB8nfHd1fnG10Bs2zlSjvukPeK80RHNsijT+icHxUtV/3ySYOdUCI39BWJ72U9FK4Bpk1D3TOpjstH+/bci0cmnfHuu+0dNmzyRczp5yloYXFxlw8hXpa/wsK6XaZERYPXlPgPYYrtflzQiv+0KbqdKyMQpxf0iOo5ZfUbmdaUxaKOvNTxy+jJUSQ77BUD74/1VxD+RREmATjXuARoKLeBANXn0uw5AYPUazm+iiehwzzVMM4QBBtEMCEP8yQa0Y7yttiaLdS78R0moZX1Iv+WZzenx1DAHl44rDWWMbBVg9Cr5pBWaUqROnD1Zo9nmNWdAsEwd7m8VaXawVa4BGqoj6FerFIjZf1KekMrVsmsUHhrM+kKTYFHjQmnLueN+GRnLmfuTlMWiCyBkw6RbrY84ewX/j0QwYbh5+luFUxFbHgueOqsybhddRRFV2ubI82nH9NTI/fwVym+9PJpZWimlCPi1Ti6QIHU3B5AGr9UYJ1WiUUpoxVhHRISU17izHusTcedgh6A1sjsJYw2Bw8EpLOjhVhtL7ECTUMdrLahXWe8CO0dg3lDsSruBVLTWqS5wSpH7yH7WgY6JnIqAkBnngwY5vg4LVwXathV4jzJGlPFqVx4HM88fJmrUDnq+0aDw7eCxxcVkolLWmzVgSmD25D/wVcE9o0JA5O7Rl8mjAFmKuICpmvM7Y1JQ22ICijDTh8j4oyrlYXoWXXEqJ+T6VyTAg3nEyTNk9mxLFzk+3z+4X314a2p/evMcReY3+gs2splKEkTJFNjd2Ob++DG73rBnQTm9lSfUfNRyNpfNFmC1Xj9ff4av2/M4O6HjhJVpIaY+KFJCOs39w8OPPP3wQm7xZ9lGTZqSO0kpZiaN1VTf0NLOQk8u5rjG3ufXWsEpI2fLTaKboiI8CexXvq7MqdUE+qCVbVVg3B5oFpn8OLXud+ORDCo1ykgwZKfCreDzhGryizUEo2VuBdaoTxwvH6CBlEFVgynHazi/QipAPs8IXvHbCx0j6sJih8Qy01tiXa2y1bw53FsjHtw+Z370CfvejyVJppzFVf9uYsWxuuQyIxj4okYoi23nKS/ecfMXedBQ58PixY2+r0sqUUUUrZ1223bK8gxydQ9rdNUy4kiZoxhGgjaNRtVixgQ+TjsALQpMkvROPLM+wWZsmkFIiGhdsK/gQU/CM+pojLFNbW1yzmn1glNQcicjB2wUGNuaMGIJKoV+KOv8Ueu4+TBKnj+EjRtoAh5uJeBVSHBXDJbPFgsImMzygsySRxVbhqyjMd7KFqsFDHZB6ZV0XDjjGsLTTG3oitOMv7MsDUS479G7JJNFxpfVBNRincc8VJj73QwiSdizWV5YJFxugh6W80R5X/xTd67mLU2DQske6cvkH7xx7",
  "3iZNSixcPFjA7xy2SJ17N+Fq2h+iqSAp7AhFIOdoeRi7KDD+FYshMvNc/DKyHazdZGazK8WGIKIM3cZSipLu3oP87i7RilHuy/CxmDMf7smeP1D0NVvmNVvWg0GeZg6HfjeekdTYcoTXFEo2KEIVOVzneJo5H+Kx87h0AsJxH52VpAhFZELow6pJPiy2YOqbS0z2vTb+BzExZw1ueyRjnVQUSyfWPAAlC78mvNSaGVXWO8f1zpesN9Bgc4bwZ52FP1WJryvZAM4KhohIfIEyrSYngsAW2E1NRZhyX1Vba5NUpfzJE9qgBGLdZvIcGyuF047hlffOWUcelk2e7Hx0l6WsWzby660JzCqzL5nXpaInOZNcPwoPCDtUKoMp75VXbo7ECsmUCVkUlo8YDvJSz5UR8MiG2iItXshoyZoyGj4pY6Gs5PN7pHHVx0T9FVFQatWg3RMikmXHIJ0LXlcN4QELpHguJqqnmukSUIadmp4pem1kpSdL0D/MhHX1/byWUFWJh3Y/adrxsyIdtLKYluXSSE5pl8hNYqQ8pL4+mio/K+DAG30ilbBaR2kSpDRJhdKYGfhDq3S7JCiWi0gSECOOPYgRTDagZWhGqtpMvn75/GkzYhXWaUjrfCE05pvQ343WCJcnnoi/9tYw2kl7SMlUF2gz3QoLXdo7l2FMNXa69M/b6Vr3t8hJqdrx+Bf0YeETuhpZ55YHOq4KVlcBrcR+UY+bTWd5KcoWdiFq21YYNRJU0bF7BUJz4EDbuQ5R2kvX/VLZxC4uCyv7Gj2ww3eJp38WiYoYFzv6guB8oQ8b0fnLw6ppJ5RiqyvKfFIqypX8CxAR3sm1Zv9tXTYyFlJT528wmzIo207g7qCjl4rdvMAfDM6OP59s4+8+pjzjz2/g5xP9E36R3plH6SA2K6qh/9NEFbMDcYkBkFcoMSHGMInzRQVdLFuGLrb2Dn0PXY7XzzfQIfwqcB/nR2/gGDoOsyT/lHvlHmfmhFxCf6ZL7FQyOlV4L/wv7Ze9lz5wYosRDbBGP0vx7yJoXgTAP1mKtYGIrpTP2ZiXASLrZQTv6kB4UUEA1MgvgG7YswVFGeG+LCWfmAymdJ4gX2CW05b5SLWcRyjaxDzKgRXQ7ZaaubUC8f+L4RqEErA8mp3BGBQ3N5CIBiDf5csinpqepPCmZqQ4invydZi3gOXUoVADNlH4KrRbyTo5eWdZLivVRMmFh5Zv6lcGCMcPSiqIZ5tetrWDVTdYPtokK8hOb7tDP7/e9pdJTNneDiiH63wlWyl+CWhg1dhldjHLCTcv/2tC5PMVIfIimKZOxRZMr6PMyjLmHSa+Y85/wJ3v2FMSMM2AqyKdWzyLZ+0Nny98A3+2hMwtAtvFmGbdQVUynXT3JiSZwj6SVgYpJ5eAEtxAyN2d85M4obNdK1HO0OcL/3AMnRRfZvCVBbtXlx199IHHRTSWc7RoOeyZUYo3IUihYywtwhmatIcomjKqfes8yEadWc8VE+LM49CRoiVwzfcU0V3EaDRLL6Kk4/4AzcQuZkAPoxRn43aysTHb2LiBycluKH5RiMIzEoXPG0Thh7d2Fg/JritTdxa+IZ6HHK1m2hSr04HNiku4YRZO3h7op3i/QKswLTdRP4eLLYf5VUc/xfsHZvY92ThxHdCOT4rS86ffYdaBFNPx5Bj616rkAqWFjWx8iVuM6s07RZAXnTSYTjp5UPSTThIU004WTKNJNi3eROGgM1h0YyRRVG4LVMIZZWgpg+0Mq2OePgmeBs+MOJxx6MEEwXSBljtujYCLxsUWzE/Uj4vOdjDBQDI0Rs+720bm99jJLk9dBuc/xpzZAm3QoBce4lqk5rUz+f1+V/mH3nX3vHcteuLurtqMT8n1wbDbN1541xIFVr5NKVhXVx96FxwC3X+3OfMO/QBo4mX9e3tdfnFjQzeFZtLMD266l8Ybp5UZeidmqPmbV1YL+hUYyZPGt3YnAhnTOwWBdm8/xwIqUYEIkWPb",
  "AsHpUqB2nwUga1/AvoF33JMwGWROSNDCuTf0z8Tl2XSSwKH3BtElHJzCpzQpqlFzHaKADQ/fyIePhbUtTNuszlHyoUa1C2Wn8K0r8Rb2Vnx8NIyn+qHGnp+TmQo6uXmzeSUuwliKDKMKfT+Yb3bplihW4uiZcTHV+8cP+++c/ZPXH5wfXn/4Ed92VZNz3RwGDg2wOTPeeOC578IJ4sxgcjofCofm+gcclr+ZwEd+noYxbWCQCROQxs6Cib/5qOwbdNIMuRk6CU+ifAZS9tHJ/lvnybOOMQVAXoHKDoU7cANET5rRidrfnK4yYaMp0DD8F65hwv0oS7Kx4xpngeE8r2FOwsSXcRrAQuVE0WGfRqMoRaDqnmdnIu1gwVgQT9O2esQMVmXCPVNG5Em3j0iOYiNTBXjcxfCJ/sbGsHRq1K4eBpfo+tq8ZKqxdSnISECVNxtblOUF+PVL2XqpxoD6qu+fbp8F4+6M6HCuvt4PhvB6f3MCj15kg4gOVmhbrWELHGc5WhLehjksyU9yMnwTa9mWimHChDkE+S9/E3XQvpqtYXfu9fmbdSVJsIGq1xavxhfYaPsqm4Sf77J5djcI0/Du4zTO7/IhcM2oHTMSCbe+2W9dQ3dzVZvyu52F22mPEDzEfE7df/VsIQEpnrx+vqhz1Fr+fX5dl8n6z3+ebP4zpyJZa8RFit6xOfnhbb+VZj1VzAhvp5nP4YD9Fvrc+FbYSlvifpj6S7zJjqgpqTuKXxnKdgo413k4YkwHpkaYD6O2DdfudBeVOG9jPeYUaONNZPsl3FULyqZmgR2mYvXz+wHvOSPadkAiwmmIP4y6B/V9Gfs17ufGvVqhTUUcThx55NH/ht4XkOC32LwIO6cPEgpKOv3wSoiPICyGoA5Dn0WQCXl19QRjnwPTNqXah7OBnvdZKFFQ26MomYVT4ZX7Nt7b2dp5vLPtvMKPvjo5wnp5gbz+eNv5PjsOP1sXn2w7//unoxO85jvQxSnGVQC/sQeGsMjhRThq1cwPnloQVBHC34YNECGjer7qQn22186njEBHjTirafs7Ed32NkqyJFT9LKm6j3QUgXhbOvjkT0uhvcQkMaI/sDFlsW+g2XZOzQy4HihWHeIHI+R2S5gB3zfIf5VeShIJ6glyzrbzflYg4kkT6aTpzqARRA5Bf8mj5eGyZFL9PstABzfCUtkOD8vKypGKS6x8CoTnbGoHJprfQNlaAC3Tk1YgceMxMjIT4UXEfDCy9SbLwqZkhOnTxbLUQurRZE1H3QT0bzRkqYLEO1xaWF7XFeNwTCB0RFP0lcYUGD5pjbMBIeyh9l/28mHjwGimxcUMz0ZtdiBmWskIthcL50Q8zp+kqGE4i+l1SJGCotgvktkV4VuTNcO3rC66sjIBw3JwTBeCZuBl8WtRG+NVV0Wmoe4WZ+TKIs9w3EihJOAPRW/o3GBHxMbl/mhvjcM+S37LQ280K6fpAEXp0plynRCVcJcPlkt6Jy8tlZMCFRtYxqtZjtpf7hyiyptNEHdbYjEdTsPLhtDd6t5en+rh8RJb77y2/AQDn4tduHop9fal9VpriMpfdT/G91N5oThTj00msIogtgH7CjFL/SK7yEbk4iO+MkAsib6jZCZF56T4nhvqzoTjTa1vEWMi/0VLiw0raPWDHa30X9a6XqkrJW5S9b6GRtzlg1MX+OfO9jaKuvAoMtNt5rxm+k0uJJ2g6HpY4qEMx4+iCFOtatwFGVcxFwdaKEVhlPi8a6N84wssJqIHrrlhkidLLVOTbec1sI8E7RFtkg9KHzAE0eVfSLNS8z9kLT3BdqNptk6LpKqZLe4jP0MSUGouTHVzy0ztiLi1pe3t07FMr34TgmqMcTEwRyR27DwrB0nYrnKK2nkLc18S2zgFcxCjASFGuQ83DqWpEGHiC48Zt54FWBQa/QDOTlpkQ/mAJdehiCiua7nOuKjkuv6eSBQR3+UNqwDcxONi5zLCXURJIgTdBp0uY64pYQzd",
  "Qq5CPiuaCgetBtfAECFne7VHxAqbpS6Yodoi7KwiC2IHNYLro/t/JAJafQQSmVgND+Y/4BkPaI59Hay7uKfv5y8L5aGONsbyKOQiFHN1gbYxlprQfhsKJjcF4twuQwF66zibY5jOLoI9KznajiXEF7WMTXsE4yAx5Gx/cB1iRVo8LZ7bj+DDEdYBDwos+pPKyj9y0m1h/VMlHK/yDXkQT2+RAHYqRDIgstUhEucuAuMpeYTUI5L82Y+JQ6Weoh+Ls/L+x6EsjLFUIpgIF1uCYMN6tCQXwOUQSB0ijwUNqa9FLotauREs3EBhW5zOlOtsFMxkXBXsDs8/QxyDrJtYqOk4no2NB+3/hCGdbm99c3b7ZOH886TNJo6BYFjkgysBvX72zom8YTWx0+0zepLgKDD4FL4bD1pUqTMbdpzS5J8LO/zuWyDNLMgo/5TyS5XsZzVhXKSedarjUdPm3VLJXOQHnUGzuWXhm3FdWgapxHWtxizSwzHgrx9Ou6enLotgIBxo0ew7voQl6QbZhbp1iLgK2Wg2JkSEUzcfRlGhX9wHxWAyjcIBX6cnYLYj9cR3hzLh63ga5VFKki4+JiqDcsDqd6+xA9PxLIm5C5PBpe7Cs4VzfPgdXQfKcqUaf/bqQDb+PdJYfnUOn8/kI1jxz/mFruA9rlmuev904ahyVTQ2VjdU+5be49k6j++enWlE8M8kvIndGHaFczVkGNuwBcRE1HIVUrPr9+QidNow3zi/xd04v8mmgzv8z2SaXcCCQit3GH/wz7Y4BSG8iOvTAZVLzftd9OkiSu4u8rnxFK9Ipz0R8479vJugXX4C5KAwn6QV67T/iRR3/NC4Q4sETQwujYu4Np32f9JSWP3ixYFbtATWLV6UjlgALfTeTG2cXkx1HEdYdJeScicToE3U8/Y8HbSuSOnagst5Sy9W0Y17eu06uBSqFYwojHvnsl7eANU10QycwTHGZqY94FMYViWb4OyfvCeOz9Hg7g4rvi/OO2HrJur/Ekc3CBEZ5F38EunyQYKA8Q9i0pdYR/rK1ThCMi6Ns9TZayEqn6KWc26FDv7DS/31yq9arQA1DVvZTYpZ0+9x9h7sIPYBXpnCWIAq9mT8K4K0QE+rpgdhaBXwKaAoMYKWbAUpq9GEMiqgnhYMYJ4fOc2mBCm8qvM0ikhLbgt1kD9H8ilBWYlIOCbhwmvdF1YAtGaOpYv2C4wUdcZ6tPuwCGiGdMuDLPLXyqHdSvh/eFvIX4WKQjQMMELiF8BJBNJJ+2Wns73gcHOU9nFbwcLE4ysnn16oXSPu4PthgliGDuWfgrL1EjTyKL4aFvR3G1dCkTZQnasmKIyLe3g7WHDwm7AFxSU1v8Zqs+amrDPTaE2+wdYF6jtnp6Ldyp42AWtgFiTVtOO6RDtArGkNpnO24AUhQ8LHd3fyOub45nhDpvKUyyyiwKO2QRAbAddKjKFai7cfccOj76rzB9erhOZ/x9/AOcI/gOKP4nRA+O/xEgmzH10hIvh5TR6yo/u7biFTDnj6WJMTQbaotjC7NFUzrct75ibzuqRnqrgLQxWV4PelReofxEj/COWNfyjYcLqB+XJUD5dSdgYx+mKZMQOFoBsYjKJuVGI+yxnSCSVJpORHxOitKnR1tiIQdo0JGN0j65vkbyNY9+FUSoQwChwDF+VMfH+Noa3R/Ub7sei7kdch62NLhD6/JOqbOx+YyW34R0dUTZgZ6RKl+u/6TuDGsIS3KUgy0/iCDVN/hLKJSWMTs+VNwI6ptlE0tlFA15NBteNFY8cLf3HKG+hsNxEO6fL3Lrd0S5d3dxk9oPXTGVaOAaEEpLyDYZwM0LxHITMDK2SGiiUkvvK0Y72Kj3d3s7pkFLjjUxGKtIW0xHxqRPnUeNXfnZUSWyY6TyUYbHYniwsVCpkyTpwJiot+ngXHIiASo0zORlXmfLGrXxUlJI1cG+xfd1nCjFDzEF6X9E3RUi5bEvmK3BSdXrs1WQhYE1Z+rNLi",
  "qLZFnJ1yi/QiRjPiysAZu61AqH2Yej7l78BdAyd5MsyKTGMk0y+s+yFAh2UcxizSrOldiKwJyIIh2cJqhvw2rGZ0itIgFvxwUYCden14A+W1lMs09FxdTiQuebnmIUIJgASxQHzFLWoSWYIpNcSGsJBkIfo3QMQJ/6DSAJegIaIWALL1Z+TeW/KS68DOQW8ZMKJhXLay6MhZYW95pD7/CPRlfEEaYty2KtlalPh3p2kwrniYuXxpaU5IvxL6OCxTwH/+nmBBVhFGGndB+QMuAqrT5whB96aYDg7/YnR3P7zASyJ5aZ4lMzgDpAtSluKWhGU2dLr3uB247bDr/kTO7Z+iBL6cSgny9PaqEwYoJnXcr9rwcZDVVNwFSHZB0XEPw3zYzzAMZBHYj7cJod58CRVhesmqBIxR4dWXYZhUDMZ4/emrA379WNyrvJQX09kIem6+tX/wmN86kTdLr4l5NL5z8Izf+IkS7jec/SssjVH9XMJhV9a7h4diiOIeveSecBDUBtplEIfYNTudTewWxMye/HgMLxyjcw2YIM3VGq2RDmiPZofbs3x61hQubXDCHbC7+FIshOjcMSeWrTFcvVmN5vbFun4nbjq/Ct1nVWv25jaaxJQ+7iHHzmJEHKXris3WarUIO7+HsbNRnh9cXvUo9BZUSaEU8W2+RlmMpOTYfACUTlCrb6xCa1F370FkYHF30KD6YBDrSxFcuIq9SEhJEVrPYJjcwUJEK+pBupuRNbInNLJLbAdLra+aoVlaOzEmJKa7OBNU5t0UqAz7iMeY+AME5IQxhwbxSMBdw7WfIqxazyLtCM9GEtKTVJwHJN5/pN2wu9cW1XpkFBcbdxDduF2o98ybjHHcnlLr5g24giYh6skdUIarKazZnYz3NJ/EmzDlRTbI3GBs1YAOu3XJm4+fPQbGJ5lR2AIZ5OcPB/RUiNkF8oe/Zfz+DC8+9//2Ao1fjekGFQZ8rF2gp7CkZyIxAI7iOM6pfpN3+sFD6g1Mv6fDGDu3C4psAQFplLcRLMuVrley+t/Sjc7pGWyHM/R4Ri1BPfPWJczpe6nnjT9/wCdp12X4Yj3aLaMjdDIJu6lw9zMFwhwAK+5wLl4gvnU0gAvQFiuHk2s3mAADxZfo34VPyqUHa4V90HEniehIojuS2B1JNH6zaxTNKnemVAoKh+q8Is4k+pQSSoEbEEo2vMBo2Sg2MXowUoX0THcKfibBRYIdIImr25VN9JIKcjdvbOO63KauvSk7/0g9OSA8v4YEnaAEnfsgqsKGA/kOPv1AfmBjQ493Y0NsN33J2njffu+pDZ0LmZ8Byz1qVPUa9nRmXwDpn76+xZ24u6t8CWb2G/g/2IG2yiFLm1UfRBo16EQB79LcSAS4DDkRgCTJGqOVAvV15ha2r/HIfGsUX4zQOGNJMCKqcLiDxqcFQf4S3uC3E/x3geC75/UxmQbgYmyFKEJD+anI/Pj993k+65/1fvYq17g0gx7jb6kZ9xCqnQQHBI2UZa1cIpfOt3IJAzrPC8vCylcn1/KiOn+M4f5uSjs4NrRuGApWvhK7rmpFiFeo4SjVLodYD2sh1s/rLJHzLdwIBL4HW29Bf+Bea4a4nyPCvQa1r4lCpUbKZ/ScZ69ioYbR8J36KTxfiBGtCYRPg59eYNBuyKTOjA4Wl0SAcKgh7s/5Gatleyq2CjEZAgaf7YfqxJvmaVsJ4R1eMif+n5TNicqZCdvKxlanCrFK06yHfDiXjKWN7n2ps0+uF21mTuZV+IAFFLT/4eCN9CcKyi6y1wSyjMjlMkL9lDsQaJ5ONCrQI1jUQMroseGi14/OhKI3+oovBJGJPg/bY0ULVvWVLghbrJphARTd8ORaanD9AoWi0lkQqIy4CSwzHJKtv7kl81YwL6i6b/dZOZwJoV0mAphMcgLhnIVug74eB7BvXRNWkzYb2UT26t0lYodv6ge3otKm4yiHkphzVcj0rjnoeJNgvht20VU4UJpiYJHMbhjY",
  "wO4/eU/YwFSQm7pQcpIXEj9U7cgNMS5Dw/8KlywUcmBAqWJA3SJIaAG5p2gOTFtx/j5MYTtNe49qgwJZocVANYbC/eYbOxa6xH5C8sRgtVGpF4z/X+rebbtt7FobvM9TwIgjA78hSvIpFaoobllypVyWXWrblfoTRSmBAijCJAEUAUjlSByj7/uyb/tJevTT/C/Qr9DzsI44kJSrkuze2aMsAgsLWKd5/Oacg4O5xdL9oIL3cnwbsul5zG1E9VU7ZHBrCx5exEAWIpPVHwzmCOJAX0CItE9qpHd39FN8sMQRHKJLIQ1mQaWfyNXdssAKvsFM3zNmWnCwuR7PGGNaLOFB7JJgNIisRkjM1M3JIDWkU6MVkwScHalH+Pu1hP+mNZv3mjpHk3iRuSaOEhhh6InMVTI3R0DWHP6dJ5cw6tiMuhSXloE7Smr47xams14IYQr/tgrnFJ5wlCwuZ7GWTJrBopzQRHxsr8hnSem5jouBQZQXmypBvFzKCgaquQwgTY0cIDK0dqKzUhJ1Esljxd1I3eVMV1Kl0tUJfrcSbuu25LNkf6g+NXJPHmjIBcYBq6C1eiRx331NtVT4rpGsgCHQ3YcTDSQHGnEhjEyiTmIo3A22W2hHbKT2tAcohIVlIfxBrD8fyxS/qP3SnIlE8HIqKYiRa2TsPje04mAeuNlU3gOGDvdO4hvK3SBKWwajYDRE6QoZPzdUZi80eqnlA/3eeJv0I42Dm+AqODn3G1wGh4EnoilZcajWeGkIV+x7v9KCD/y6sSWMrlyjHbNYy7pTvz2nsjmdGOgNMoM+Pfxm6ahqn0by6xV+X2PPsHOLToBG2ePhkJT2BbPSv6YbIe+NRJ7UZ09UueKwSF7GLUfrp5wKQ+RajRKn4BQXG8HeN8kLDvvHEbtn45mR5lcxN/zVenLsBZT03KW0+4q6y9l7xrM3xm0ZGk990i8UkhNK42OJI7Ff8YnGxCEm464QE1kMYGykvpfnb6hK3/RlpR1R82qslZeXMoTYr4vUoxLagWCKbm47TI4+boxdXWMbkVjPX65SGsY9ZJmYTHPco+g6SYAFXVavWv6hdvDCDcM/DigDv4o3ugox3gh3l9iAC+ZRtX22wW4j1XRtqt5XQOUPZ5Ugv/KlMM/wVYuNdqBo6x5w/RPx00GyNw3zrq1YlHEu9qF4ImINjK1eHtDINvIY566mdY/3dI0wsUGojDRvN5xdcfUqC6mmBV/rTMDc4KOrGCt8DcLVft2JP8LSgeS0wLWP4mlYbjDn7AgBxQjmOIoXtSlGuPN1eOXqD4UfVENoz7/X7vm5oiSU3SN48uJwT5jrL+NcfnrLYv8s45eBOxu+D9Pv4bK7Q5IzZKrK52L6W8jbwuxAtVHOJNORpN1Iuh1vVIn2fHXMzXi/CnedbKy8KaYnRfpRRCvDoWf4R5R3pMbwmd1riN146TbZNvPz8At2p/h5EfzP1ANxHNSD4MeQ8OG4GXwg7kGeGEWfpO7Ac6n1httxX1QhWYKCYJjlJ5ZKMe+Ndb2S4dhSmPriZoEsyR0+2O1LBQRucG2T66mFSJ/ci22rZL6CbctkBDBy2TcMf1nXSmDKQ89tyJ2GcxOFQCVhcGkUUxYQpNiSCXrODxhVwYxJZ6sQ0oGED4I2Mw/LpKCgEUJQ99zg0ReJ5CeWvC1UWH+5YfXSIr6Ck83LKOFToj4SF57Dnc1OGcu9RGBotI7DQdUOJryKLh/laMILZB20PE4M5ka52XA9nYntIeZcH5ZJMLYy67GRh47MxEymNzH2Xz2l3ritzCreMB+SikB/YmzWQl5Um/1mcHAjtu/Eb5Qr7U7cp2jxdEVg97ocf1wIQBjcBAGjktbG4khsW8MBKG/w4uhmtAQc+XRKUfSYHkAtF8U4jZJZaIJeYWN/wtp6HPlUzWAri+ZcXaemBurgQ8NONzZz0FMGDismBonGRNvjxl1PCntGV/q0Ma2TH4w8n/9bJ3iKXRg0b2l4d67Qu5P2rrOZ",
  "5CC+Nz/LB1e9Mg7n6LACFfg1Jpw6v7vDO+eDs3NE5GCemCuJbBsNrgYHO/+Ygcp4N4UPUP7TK3+429+5zLaHdO8mnCYz495ef8dI72XceNJ/GkwGHuiNlLunJhmBFFqQA+F46BIRkSfhJPSuWAyWQtLVxgmaT2qZmc3yu2McH+gQIvOqleeILBsw1VeY0KhtblueenDm2kU2MfUM/DBjRUXPsK7ezdk1LIjKH63CJ2BF4FZtRbr5AIoKzgctP8g/YevPFbmPRJ5I/OK6lQjIeLYx8W3Ify+eHenXa5vkmlpD1t5UdiE8fVc1XUjESIFQjIk8ZJRfrQLQXGJA200SuOnrSh5ew4HQdmpLzI0bMstnMe1A4dk8Dk4xP4533Ftks9jfHnmn/Be//xgIArThu4Fq9vUTv0MUMkiuDeayZAU1u3I1ZUXjECcPJ9MwKOvkyaYVWSSAnYY8w6FZc+RiaZkyaWkY0lW0lvBaPZ9AmmGTTdS3irI0q2bXeiPO4xXO41Vw1ROZiuF0SLRY50y2BLjf17Bz/FIFWHUcFUM76FSpVk2OIAggfVklWldNDqIFxp4iJX7Av01C4593zNoVExu71kSXLN4oq3Ujkkr9W8/WsaK87unrI3e4vdc/rV3a6+/WjpsasHg6qPWywfFTDqYap5XKXKMgsEGBpdGLMYTSeEoprkURNRLDlUiDJhvE5gOB7jlvMFZHCOecW2Eez8gKoTwiILIY5mXMsZst0NICj2PMQ4eRWuEyG/XijmW1Duk7EGW0fGm5vuhgB9r65qDXwrbA4YrMNzO7zdeb3ebrzG7ze5nd5uvNbpYpwaE3oM0FcRxtkTbX23BxnsvupXkml+U6RyVcVTa8WuedJr25NOkFL1Yb9ebKqDdvNerNtVEPf0g0lqTnupl9R/aCttums79limBaF+Xd3RzjMleUJdWmIvXQ8KUn/uK0YkPXKMfK/WEL+Ffdt0j9KuMkWX+Ih5oG8poKzKcNj2ZPmqz/TJbLUOWnpwRcou6MaPJe8TXUFKr0slprR7c59MV92JLh+30rv6X+rY1v67BhTVoy1Rj1Ww5QJ9iySY2YMa36K7+B7XzE9HCwCUX7npTdUsQZnjYIhJXUW6V+as/qLeERmcDVCNJBWwRIXGsZl9ZUUfMNVQZ1ApdyVGurumzmnqktW22ziGpoZN6ycCFZaiqO5LRfh5uBeZE+FaIPBj4kSzvqad1maX9upGsOPnvq59ClvVc/AexCleYhuQW4IBhlSYU1QUMLZq+bykyddh9o5FJQmxFCbUZNqE2dJUuD0kqWbJiZMOAlKU5AU9V+YAGYVJ4J5tBkJsDlDy9Dh4wpyiawJQszOZwLkcxf/UZ/0nTA/YmpgSnBDqkoM4gjCLTn1XHwo3puJ7fdyJe5OTlhOsQTIWYJkw6Y43T7xh05uIJw7BvodBJfUjcw2bakBXlNVmZkbHNS3Its/hELdhHZPGn49kXlxqorWxsJEGRMMpACVl62FtdDewWd68XY/ky7uoTYBu0lTpRXtBEf+cMcSMqOYcA1oiRrAtmoVtJk9CUlTVaXyDiFQ5FFca0QhhgD31NZm97yIiC6ELFEFJPcDKBd/b6/klwtygoqmfr+lS/Imruu7sVeT1Tz3vr93u7+E/lrVS2L1V//Hiu6gQYotmMU50YRmNoXpvBTfuGTL3/lGzZywo6hcjuYeKqsut8qLd7qxfaMvMmKDL2iqWlfBf52r+/T5ZFWHg4iqd4f/NYiKynFobh6p6G0K+qq7MK/4S+wfLu7RsYwfTYohYN45O5uV+/B7s/BtAEwgdMyad3pswRj+PnLqsWsNmnsGNzhmor6ZRvM0op0Um31QAQZb68H0m6pt9JHzalUCJNof39ucFdN3RVdsYj0gtza9UuGRjfa2GY7kusE2hrSOlcjzOgmExV98SXmGma8ot+aM7RG2jF5cjvkoXMtptdSoCMztPYfNbdNvojlMJDESMsCJXOG88Hyv6QDKx/H",
  "5layVexDHE/RzRvp72jpxhHAbtGbeLDR4YwzZeC1l7y9ZV8HtWQq3Hbj5BWNctHyjdLnLN76UQpUHZOh9o987uVnf9knF4993V922wK1Hkbyz8X6jHXk4nqxInVxIWtWXo9HPEUjYddQnnTHGq5LblYlP2LSVUugdJf1pG6Gkfa+6oagBMqxbHiiRuduMNc6BZzlUWeZ2IlRJlYtlFCdpWyMeEm7OKxsp4JW59WsTCiUClMRIOh34jd0FiYwOzhn2oU26sT1y3ntTwSmX7+3DvM01YwxqhnjjiKxKLD59QI9mKV+1FWgBwtriORg465aPRNMiTZu5kLTg26v1NOSHw7DCjG9F9rwYA59HnkHvFUqIKh07FhKh6WmmbNzg7Nz08yANubUZw1HJJbQXamH7YKG0RJczDXpyHoBPwPRZg4UC7EKoqnMNcs6WrebClSETCGx4C9taog4AVUdU5YRBKua4/JoA4ERhINqM5wPRMLDP4gKweM1XBeaRK3taBnsCQSCTfICUcMvIK/SUCfGg2+85LwUNp1DnmDnazYo3VecrhjHIB6uk1Oeyo2sbk1yRJCnSVVURRMNGDaXh2B/bQA9yqgvQX8S93RK1ZQ+hco4tlrGeO6M0fotdh7We00DiX5h8+eWE/LuHIXTSp6im/BTMpLKfCHLnBJ6Qdm9hCyhWF79vDBqbOWJwQyCreHzgcuJBWsJs61JhS8X3yKyEDpUMpdLx2sPMEvtVFg7T6jeuzRhrjpk9PHimPHf8qCpqkRWvEUaMUQiiQg2Je7o+h71defJ+bIjUQ/iQ6y5ms8V0XzNo79KNh0NhXenL8txoEjbF5ArsQZ85tOstILz+IrfsKnbFEVTBvuQq31lFtC4u7vY9PiJzHC8ZeQB3Mhz/FHVXkfhT3QkPMgO6PNlaBVT3CFmI8uO1x7raZdzx/mQ51zjWjS2dhUWbiU1MBCSdJ65BAbX9aj5BBZhngTIRqtptQgINiHLvGE9dSoRd/UJmo6myJG6+RFCg6WTbG6hgrnGzkpU8KSBCh61ooJHdVRwNSM9I6tKjYKfJYwgxmbwt23wqWZfFl/x6wyRfDBfYDLSmI2rcmodmtsOB8b0mmcTQRViMs9gNpVTWk2WmCityODVib/cHDV9Xwz0N0vHlGfMAWQzQyOuZkxAYRCVHMTIWKVR6ypls3+VoRQBPIcvlrK0oQhLUR+v3awt090Isv5bit9/74Bqa81WGgYm/mahQdbdhkdf4J81iTk7c4+ABqjsQpI2ULXlwOWYADviJwAiYkHeFeNlwEuP0KFvpHWSpQrgsSZeF7o2cLd95/5wyJ5zggx8ocgskBl2z7Gwxu/dYbiAkAvow15PqzJxFiLlEA8FPudtnFaOnYiISbkQEj6F0U042+d38dMTAk+yoJ7HmJ8Rf0VU+E68q2giK+UMU9Fg+WKpxIghYoWxz/boA6DTZDYJJHKTpx3thPwys2aISp6pBag/i8Lwgh1S7Yk5vrtN4JLVKtB2FpKdL5TwVX7ZSzKnUp5Vjyx7gXMU5keIMY1ms54/VFNq5L8R+NOWgqXc6SF+UlgQ6EgXz8SuhIWPwvjq2Yt0jte5KnYM8lc4ZdAryHXn5/ur1LSvlk4zwRLs/RBtvROUDa9wl8/jOVUBsdy/qzxYFZEkcqsqAkI16i5aojWubDY4frzXjBXUpCJfTSfyL4kf3IBePt97tnQQMDNOpmGRmKQ+r2G1CY6Oq5Gq5s63p1TGsJiC0iUWk3YgbyNojO50IDO+PAcw6ne1x4/5cS4vgcKM1Fr4TFJGUAXjZ4xCT0/IRTN8giO3bzHLqyESymDtRu6Ba1eZi28lFLlvQzqF+OHdUjqr/lintQooTprD6gJk5fA34SURNQZ/4z+YKIc1jL5UNQJU7Pus31NUx5iAuVjTy0JE17GKl+MrIxcx/GW0PejMVDpFuxp8cIv3TZw0rt0m5cYdrVvxfcMlhwg+E+JIqX8UfvhcAoivBgdXPEu+",
  "hPM1U5lOPdmGMBDiB0zADf/VzLdigqVX+vy6y7Hg6tQcGiy3eWRK2nGOsm3x1yGjAHyrTssNre8mhV8ITGi/CVEpOw6jpJWGZfcuMO1fUgemo+ZLf6yU9WKTHSU141VDQw2zXigHWYrIXV8bErbeZMaavqbOBO10QeQIL3aEI9N+LfSmX7ribHT7pi1N2PJL16FAnftbAnyu2HBwIw0Hv2Jv/yZ7YgPCQlbIe26C76qomqF97LfbAuSr9OBjyOzjr1rk7m5B7Kl1+wNKeX0Hme0Oi0MlHU6mlPZL4Gl4CXLB3+JUKhd1e+ksMld2OaxR/pTiizEntH1upK1TRonUPNgXXTLTmpwswrztFDXkfmAbYmzbHZsbYCP0jNrKio1r6J0oPCWN4p0pZKQB7NmeBP6K6OYY65Qm+pDawXfAsFwjHFWQtoA397m2K9wDdqSFhJaQFcVDiZsEkpkEuLl8V4oBjfIqtsguGQNLCQ3fg3QocKDo8mx8LuBMmxaKor0WRpEMerXqUdW97ffAXFpzU+OmYsXzcEZ1Z0vK6pDaIDWpWBV21EVPz9u3pKCRxmbOmAybk0orSpFib7JKJ97Omp2N7+SyYTDmnpjvR3jGmDy4UmtCKuEVJjfwA0U0dpifB1wcjegHB/9g13geq94jsUpqRmkJMLO6XIOHt94c2ujsjjcYmoNB9xvA/X/3qxEXDPACLlDIg/by1VIWrUTpjl0IHXW6Js06XbXwQKtsbWeVLtUDbM6VXXiX3sWZPYfKywrPLt3zi7U1vGB2zWdASJ9QhOJElArj2agXwhor/8DN4ATHLL6DWCYlisFXi4COdSWxjrnl6eDg7NQoiXXaLIl1NbjxjEBJeuxEpNo8YSVkvWSeRvhRx0rMPhHS91BmF3cxreYbb9xZ7wp9vDAt7aWu1Nm/kucVvllQXJ/PFg4CKa8vnNynamfVMNjNulbaq3uCXt2TFq+uVddK6oUt+l49ifixkUT8PWYO35dZJ7FEiM6l2ZPYCky75u9jpRbaKJNq9PQJJiuOW/dcOAY6oIp6hKuPIPfV4HtP94D8NzKlIXd7g0E6ZlDmQ85lVcJL/S9LyaZC6i5kBr7/LcUc6kZy9Gv3PAiLwS3xoL5p+hPquw68R6B0BHMQLozoZjb56chmhkCKtMemiZBoOTkskimwCmamog5kW4i0hQoEki7E7b5LoUnTcFFW9QClOZcPUgbTXDjFFiRnFSjL0JiIiQciXgk26LQCRrHlRFwFDdmHYn7fZCVWjgWGilIOzkBoVLWehyjCbfM/jieYE5z9GO1kinUQV3JmGWwcinacJT68RDBJO9eXRGzDpJjGSBFSTiht4sKS00ZkVKtBwA23KRxSrDp4ya5u5R4WvihlBO51u6kwLmyG/ime5cJIhlTn631p6ORGZO4ULXXhY8zd0GLChAGf8QvPfzr7Dous4L+ohMC/f4X/e/v2+Pic5gHXh8P1leVUpsbBzqUgGV4aJl1yrfO3BLyOr1O0JqIUDqsGzWHgsOM4f4QQzPrCIv1HOgRocOT+QYzEvEILIMelRJySdYu8cTAYXOIuo2TA51V6Z/MWmRomnEPtalK1I4cLgtoomzmEOrAlvgOQ1Kw69fJsAPPAo82mvbGoxNdzl7oaAqVGjIMkKMnk9oVBDXFnUENdGHRoW245vy58oS1yIbjoEJI4CYiE+z996tqg/Ie3oM2LYq468qA7FZ/KUPElYeoPb+N/ZdhDXA97kJ3SIGUBODkaQbabeQjdzcMlpAxZWWDdytg1sQXWze8P1s03Buvmq8C6eRtYN78nWDf/d4B18xpYN78fWDdvA+vmXwrWzTvAuvk9wLr5bwLWzb8QrJt3gHXze4B1438tWDdvAevm/2GwLkeDE7cxqKVBF7mmd+JoP1EXwLfSumCOBbjsuspEP64NOkGqDiGByeiamwhcP5gPfvJ0fjCnBeDr1sIFLroiosYj5AZYRv1CElqxZ64NmqNJyLUmIT3j",
  "xSDvEv2UMojhYZtqhNOFnT3RjujQnd0/eEhZG5/pyCExCLmDOkyK6+0NXcaoLy8fLoJDSn1228JDLliHpwXaEAMNKmQH5FmCov2GRmxDva+pHOw6hLfsrVfqJO6irvMq0HeiFOAJKsCTpgK8/uup4LMEh5Mo47edpZxPSEvgYV22Yqj8TRIJLHy+yalZjPnMuB8pb5W0ZwvxHqsQb+N/euqtnUKbwB/IMrA1kbAzEfWmIVsEvl0ZzoiE3YpRvK7FKF6v9OlsHgzZHc747w1mbLzNGVcknPz/JZ5xzQD+RSGNa9763yGq8d8ZvBivD17c6Mv+HXGM/0EetzIA8qI7xgeIEPCijhifeVdgz7XkE/tvvPlvH9+juvc1v/u1oT7J6nwLAQ2EmJ4BE8Iic5ujglIDFRQ3UEGVRgVVdVRQZaCCKgMVVNVRQbEMQBDgGej0QdXDesK+fkmv16uo5Bba0WMdGWTeXIqCXHE9B5lqFJThVV/lH8P+qLnK/9dsXHH2KayQZnyfGCwWuNfTc1uucom6AfoPv8gxaGev0OZDisGrKDUpMdtKODLk122g8VcSziPAPpbGXzUyTOpwqAAPIb98NW0nXMwGHNASMAQKQUnjvx64ZVhPmjiV3MRh5cpBVHXjsKRNxTSPwHa5dzKGldKLwQGt2SEMF3k/cAuBDCo2E+JKjfANWDXELoiFPW9MAAwVBtmyBZoDzn+7cbVhwFq5F+PHjFWqTHCYzcvmCRZLgJ7fEAREcbOLpSQy6nCuhx3wOTV87eNm69/K5d48whtXD4stFBbp/GQcIJ2/UhFayrtpxzV96UkWg9zgQFtryVgpJcfaq2qDo+4pO550rNB9P5EEJENWape5vxyQV9lYrXuOkvAY980t04Xfixv4vU66KPF79W1VJxEyks62N/86kmHPwBHwxrKDVGA0Xm2y8VI3qXhJvqMIva2p9mEC801M0kGyhiYcXRAkJhj/EtzMl9IHge7jJ0z43sNb2ofSl0H2StQSDJ/F5gRBoR3/u5EDsZ4GRHCjI/8vOq3mKwmIab3HAlfaW7UDnHn/7zFgk106dQ14+czd0NbAW2wN8nK5DDKhm1W1BHcrMTUpwWQqlEBlnYI2g2COyk/eyALxn8F7/tYgzlq9OAFbaST4ncnMvlWQn/v3xHSC7HovDKUN3DHxlNVviqfMe9hG+fHSs0oUZbgO5vUxqtyTzayRwtkWe9faS2kbIGqo5ViMpf/wdo4+N6RIA3IiCd+3wAl02TNq3UXoo2v2922YVxJv+PxY7om6J+qe7ifT7VQDOdSzVLYkTGadPwKlIMhN39IMZj6YD/KDwe4QV+EsP+/fYuTOT55HF10LPkHuNo6WR+ZpfIe46j++7iHykWiMt/OPv394/PdiBx1P5HwabWBGn0rX0zVtkppzSFu40S2BP715W/Lqf5tFizE+q0xZU9tVM4Hpn3QZscaDtelklLlpv7Jiqra2RBm0gVAaqJ6IVHnHDUykH5irPhj36RRSKYMxG7Iyzz228YrSgNUCeLdJLVLpLtQrmVlM70wEjMZArAbbe2bZ3Xjdw2jSUc9jNVQuk9kXcFIvD66h3fXwHZlzgan0c998AZzizjfUMi2dQV/nA/02eNR43T7zvktgRkQCnKSM54zwQoiVNUNDxFV6Kcw8dQCHRXzetR/siamfUCeSL/pLvw7whL1RhyKpUrkhWzkHJj8GXjxexMWEfFqCx0bNUrmRXSrXiQcG9hL33Bs3SAZrIJpBSSa7sFHbNYI1a6vtihY7L+xxsW6pxDBuXD+Zx5582LeePg9SqnwbFIPQ8JfL50Qx+kihWuyauSka/NqeexBpLASIOvB9hoZV/zhoDJPcVaS2tY79ygL2R+EId8wxm1TIWxHOdblYUdnj5bKZWZqqwX40SotItKJMp4E97cgkNPB4nhUhHuPtw6MjGdOqsIqjCmQZcVFXt5AVBBGyxomogQogBNZG8xJ7yleVHlKVYx/eJsNH",
  "a7Fqi9k2EEQljZzauUEQeKiIMSeC7UYmt6KRCWnTAkkOv7wiNIqdtXoe1nw0oqxhjONZvahwd03FdMManipBk12Lrr10InyDqp0oi90+O3pGJfSsHclQY9giudhH0OL3OxRc8UnWsFPFb007JsIwccO1tsfx7VHhvJeib1xmuTXJRvcJcbG1DeAGKShIulTui+fYhc6Po1MwgWieMNy3/swxvfa92umyogMZ6h0rJ4JZO00VFosClNWJ61x8DTLq8EKjvvKle9F3YZrdZW2idUj9dS2zTET1kUW6FOzPDV3Rx7o8KWuKF9uVhK1qMG5Q1usXC3JjzI1oGTar0ZgPiQltJnl2A91cVULW9Q1figo6AvoAzWeyufxDF0e2Jh+4dGfN4+uumsdRM49BbtU8ru5V83hllvA19Y5/RUHfxUbFnaaoS6wOFGgiXVvL+4Y2TiTarLhItL64SLSuuEh0r+Ii0YY1faMNavpGm9X0jVT5j6i1/Ee0aU3fiw3QibUYBOSlbl1lbOeVB8JS+SmMkiljobAV6F7xIiWpAFreUBgLmzPq4Q5mlarOukUG+9zaylprVm1S/unVE7XT5Qeu2eqMPBEfO6yPUh0Xax9kei9vZolYt2cbO2NN/Yo1+NjFTJbaiEyALAmD33UMsMv6YEJ8f9dV83V1PeL7kiuzvCjGkNE+3EB+UVVKyQFiVmbXsruU65/7/+I1xJadqHrjaGtMvdI+CLthrzg+omDNK2seaH6oyh082njiPqpHwzZ70RdlLV7+2sxstG03LUrYImssZf066wyH60vkcX0zkOiuJmWj77bdI+tfioKXUQBf59pVL++zfVoq520mYlz0N1knO1rKyBFJUU8Kx/Imm1cpJU3zCBLj/EVOgr/5Em9cxltU0NywhHcuc0OaCsEHI+hu0+LcSj8Q7eUQh2U4GijRRz6s67ChtgNr5HDxtbqMX6u0HRmVtitdaTvfrNK2LT2K8qd54oWIWSNLolB90XJk/rTsYWnixcEtqUZ9d2EAonQY+8wuV0QGmabBC4PelD3ru7psUJcChk6zMhXCJThAb3VFqp7r+ytqI0XK3IZfvqI00oNdEX79QdTQRA0T+X09gahyNaEBTdjBKvQ1Vc2M43Wb29HCk0kJw8EDsnglxYcK6MK+mrHvMkQaY5B1ON0uYXRsTmsPvxZR1yEs6lvxhEOexcDBH3CmA+f34bQIr2P6I4rHxuKlWBw3SopwNIujgdwo3Nz1hz0yaRcldGxZxOmOrGwcRpHnTpIoirHWUzzsjvamBAMW6Qln0NKh/27fhIu06Qo75ASFHMOpUy44EwTvTgvE3zKyBiFxvplWRbeIEoy5xa1E9ZmA1FqlObULxL/v92OdcpzycNRMJiEqPQs/2LQkDLAuki5So3Ju6oa/QD9Evn/10DN+SFTRtYSyR9ILkAz03jFWkFgpGlaj7JJgDUKeEAknPDIJ+PslL+07dv8ibRZrCxo9GtCgX/4k/G0Yjp/4QVKbOtWznr3SoCQwvPP6XrTCLrpaFoODYkVpbVTpUh8/p9lGjiXVLoNpiaZgXhuYnvs8xBPhLxkTzDb+NCjOhdkcNI15UhCsxjv7iB94CfRhm93aafaXJL45LMiaHuBdibM7R3Ny2qtgKu/ubtFHXkiBX5qLCdHF493ayhmLih9klYwNokFuOeuEGTvXkFwfxniS3cSLIxiW558Ly71zPfSue8Uku2EjNcs/j8mnFsXmtf7ucr+03HKr8wHD/v1Wnctc7+SVYhsmupznoXn8xalpCxVF5184BL6LyRUEdIaSjOYV0gmjE/bVmzRDUworaafIkwCEg22xowMjFDz5Z5JOCWY656h3TvYo0TpsKSzgleJbhBOMAEfm89SkKMPxWBlV4IV14zyG7HeESJdZNhtRAn2LQoWLy0lrxjI+zT/XIB1H6GwicImEYwpMhwoFaEkax12Nldv+JolgbyBWuwt/pkN47Nu8Ju7BaftimTkXqe4v",
  "5f0ej+HfvxiJOHRV9hqM7f6gVRWlHU5nrlLu83bFUNJtoV4LzNtj13Ef56IMvPjBJeLt44dIH9HBTCLtuJ2+cUmSopf7S6FF5FKL6FRJ7xPorWoq69kcKvWirz4HoRM8HCQ//NcDDCml+2ZOfHnXzoovlVYYR1fBDTS+iSZLUQdd7QFReuNRy2jGIcJHDpJpVVpE4hF8M1AFt3+xzjoSTud29LA48yI/wVqYRGXHDLJA9TOQWpG+yFzx4FrcH8v7ht97CnI2MEy7MCgdMBTZ4NB+HngPcizMq9lSqt2puY+S/oPruzvvmlLA8smSjmzzqUv/YLdvXsAtcO37OF9uikFn/nJfDyRLiZgMqkB/vCpYWpkMfm6PwIpSrpchuh5k9YISufFJczNE+Tm62jQjUbtNxBXWwi83CVqGFzx96joKZ+EKTjgOZ0UsAjPhPL029hVwgYEDr69CjLzBere5lOd6SLpforSpmlFIpgX/ZnaAqWUobQ/Go9VaAwtBhtJzW2AsX4ZO+Yj9dcFNWGo5Sj1eVpwQ2KFSrByRWDkPt7FobzD390ewvUY9TDGAmoOCBKT+bWkBAlJQhBBTcJkM0FO2X1OJ3qBKpOQnR2IOJqA35pOszAo3eBo/9/eBO4Q9vnJ3V8UBdBf2Rp/fESAFxKRKIf9ul0vVO1wNlcQLqhcQrLD3cxUvPn8gcp8tDkE6Exs2n5z306z05K/o3DfEzhi2aqx2JNwduHuulrkTKV+ZbXyRrqwuZ8FnQLuaEpVPaMZjccjRmAeEvEqj13NQ9wYX1QK+9OGteE3ia6SUu3MVuH948gTBov4FrgVGdN3Aacpuej/9hB37t4TrGOzuW5cHCA96W5UU5/X9CGTOayAOdCxDoBzhYMGJzQ9BBKM23yxgwqkB3NylWfcpeM3qtpdxV55SNlDPDm4vJ8kswhHDyQzgqJWLmA+pXrFvKXWO1JITfeZfHkmlkBJJgVYO0rA++6E6+/5+ssGJx8+UIdfUoSqB3ZmiqghBCVXHlpNQ9ZyXlLJI2s2wtMg8B2JAMSJXIRk0PJL2qD8rGEEkv0cRkewj1QjkTN+Q8NYEeXL3G6GYW+MV2gIS4rMQqO95O8r5PwiSc8awQKuQcrygjbDPEqHFTcSchTaWhKYtgV8S9XFCApjFfimTFMAPKx0hmo4egop9OYmHiOuKS/hX9asiO0UGtDpmGZS42DPo52cvbZiSlsb5gtl5+hROZ/0S0OFAHTggKa9wyHjaMAuM5xLfdYNQsVykqGJAyk4gad/Tp6ByYzY/OI84ByZVe/qUYzn1tXQZEElQc3A5A8UDpsAPvvGIPkg2ArsDPmAHfZt3IrPdTtIr8d0hCBzSFdvfEUkViruRcLiazZQTtu8aNTVcnYDrJWUvbJShQkesk2KKB8O/ke88vH3nheudyuE6p3IeQxsBMNvEsWy2b/Emhxt4k0MKf1vtSg6VKzlsdSWHXa5kU5Gsd8kJ52S+raPjpaDCfN1/7CqoL2YZCkE1CCOFu8C4xL54gG6wMB04ru+bMCeshqXWlKzZBmdAecSAE5AlNCgHq2GAxeAA5IUC/clkU7m7M3zLVLbyQXJ390DCV+7u8C20Y4KkZopN6QvIfYI391PEZGJlJsF5ECWbrE1+yXWcXi60QtGwGpcFZ5OTQ4cxxh1jBPk5Gxy88zLczbAFYV/7PKpSRnW3xj8IO4OqGgc6+lQk/Vl2wtVUjBkBq3adN2i+n5F78ELNERm50Zglvvh1RMHgxeB2TsVC95bBzFSZsgFS2WJqBn57D4oetsYgZviQ5CqN46JXZCCJ6ODG9O6OVV3423gpnljShIoeLmcFnU9CDHHF3xhuPjizaEigiUugDvA5qT9pTjbVDnMXzNcoTIWDniPGlRaYycFcEwr12iASla6WZ3QGr6/VecIrRIsaeKJVBStz6eWsUZdc52UxzRhc5ekaWFgYYWzE1pb+2wS9fv1nD+a0emDRuAxEx6iK6cSj1e85",
  "s/w0z1i0uBZxg8JIdFktimzRx6Q2JQJWOTGMCmSbPLeGD5w5ZNg+rV+r2UDdJdqLwtohppdk8otEt2/eF5lFjSY4Z0igR8DYJfJHPFGv+HndQ6EtTMV3iKZ8rdlWTqFsDefl6Te75NbXN5uP6a2uqp2ql80VL+JnGvYI7EDkkltblvR640xygtq/QvW7SGZGbdLVYADTOiM3QA4iCmgynNSN07PUYlGWTSuLNi/AvlqJ7X8TGpEB0Bjp93JVhSTEwSFLKoUmcUEMulQM+uEt/b0otYHrpScuISgDWR4ad5/CDQ9jsKLhS/4X7/Zhj/m8sqVinlp9kdeoyQW+u+QEGMOLtRhkXkTR/h6ruLcUeohG8l40QM/mS0jw3bj/4ydL58dsMYUNehkLHzjBbjblJ6arnp3gyw2RqUeHApmKIiTyWCHgPHb/4Jrg0ufHhqv+I4pGEtRbsqSkGgsEsqR2cB9lqhryVOCFMcNCSXKZgWeVvv8sMLz/bRDTvAtimjUhppUFMY1+NcT0tyj6ePRy6Xwk8VKunPLuiIMvzJf98Sz+Zf8qpMrE+yA4XKXbKHkUfVyqeLGP97dvFtAA/9NWy0lRM9TokT1POgPeiYzX3Q5wjzV34gLNu4qHtDxosI+WhGSkkrcKz1aWKFCWLqdoUZMjQDEHtG6HE02wmI5papWSb/PxHzz2TX2ioGtuLn1TIvEx1wnc0nmLRbnH9sqCKhhjms2yuUNmhj9zcgtphpRzbaes3QD09yXlQxkYIkyuRtVK63ytg2aJxngAsw5QFhy8HdREpJaZUf4TUDVZcHBd6XDJWmBb2cYuFtHtEh1J7MAlIzvzgTRLGRP/63FcOG0jgYDHaAssGAmscISpuz/CXMCcvocPcTwmy51YrXuDMw+XlMz0RtL9DqiWOTGSLKAQtD2JcdH6e70/ulgUr4IFhu68t9lbX5aQR56CAS6B8z4usgoIexE4x7DdQf5EJAv84oQvsnRiAJ9UVPGOSCjHUdmvkD5gMlHKuxIlHIEUfgG3u6nxOCvchBLu9poHRYozQq+gY2+4UWCbeqzzgO4gbTRIK+IIiz748jkgeI2nyol+hoggP4G1ItAGPClb7fAJhgOCojhRiuKk3Ldt8h89F03OyT9hd8aXrlRcsMewh5eGtxS0h38Gl2H64wImvx/25J9BUqBfHe1p9MeyfwsrQgpA0T87b31knhSYowCNxMGkFDGF1+GANWIuD6i/6xI3fzvES1wLgzwsJ/04ICdAP2FnALdJyEqNtrzvI/EC6D3sqY9kBbscHIDSTt2BIgE6kiAZIGWEpFL+sgDlNu6j/AFqnxuEl5dZhdmDsDoo0GHcbEVWJBjsVMCqAumG1t9R6VUnz4oyQXyNyJ4A3fAVrkUAjLMkIzbcn8/p/hsQVKZYPwGo/jSjjCULuA3Ev+8eIQvYcY7fwjQssjC6DAu4+lL+ien/s0V4hR8bp5/JLhmKT3QDRkXrHPJkIS8SvMG4gr77PgHpGt5K+ZUC9Pizm6Dvfi8boz0cU1/33Y/iL90RaADY9jCKtrOUhxxSXQr8Y+p4R+/f+m4wTbObWRyJr4RtHU4og/1rzJTE1k0sl5BOF7CP9QzcoD0Vb52GKYYoTBGKCStwCS/O4FPh80+ojoTIy/Ke9pC7DNJicJvAPgsxQE3mefnmK6Bs8iKMKpmW2VTcfPqSONX0I0iDweesKqtRjLeePH/5Qvgs/ppVH+GqG4yBUIwy9SjVZf1GXINugfyEkaxv9advsF++RFmh4Pgnad/QV07o2mu0I90kGDrLN4+fP/tm6fxPmANY/yLM876R2/lHvHaY57g0s1iOEQTcr8S3fhSX3SAn3TwudJosjBWSF2H3TIAIxuLmi6Nj6aH5QNdhKl+TuTctzsLzu7uFF97dudtY9wZmGKgnqX9nVEEXo7pAdhaK+jmWKEG0FNw9TuDvggqUCdX8PCiqS3H3Y/iZ0GjKwnoexIsFEJkz98/hFYUTjrYX",
  "wGXOl8HMeqsMEBsBSyjMV8PQstl1HEEbJe4b3YOYmi3o7nECDDVhO5kwH8BbsoJohy/V9bqNwgvPYi5pdbaHbhbxpLA3GHd34d+YJ0xn4ZnH0Pvg+S5a228RBtrfg40xT8p+CHRrWuJ0Cw9haHgIvbNw+5/nvnd2uP23cx/dhQ/3nIdPXKPJ2U/b54/xjmNe/cffb3aCeHCAyIUf8lxhVYJXTIMHe0922Rko38rpAUIhmh3Ew1BZjmLQkYXPqR/6wesQvzYckpY+lC6Puzt1hVYS3ZDiwncfvn8H+ja+Jxl/9kK6qqOxn+7ugvrMy+4/vnC8aRbhjMPjLPMOhzCZS/8iWBT4ZhTBszGwN5WtdRiSpxbYSCyG4ybR9utj0NwXnhwg9eL72tlwGqKzAXjn4QJWEpgb/YuWV8EgQ0L3bm0ZL8woU4Pr3wIx94Q7xsnGZ26UXeJuxJHBP6QPwb+wJ6sZGrldpHh4Ibvh65fZAojDud98PWwk/QXwYyn+Ru4vGGlE8wDfg9dg4tEw5tYiSASkZlsFjBijAKIFQnMK88a5PqjOBf3xR7ffHG3NateQjuvrq5f2q13fsI/t/IM8mMP+33f+vrPD3Fdten+48/eel6dXd5/yeHh1dxOP8jvoz/f+Prx76EsB32h/8XUyv3KKxSXLfSHKfOEMBD4jDw0oogRq++Mu6Kr4Uwiqz/H3CNYgXmwvwiipCrJn7VA1UbteQ/gFpRpwrH+Pbp8tt+G/T8R/PzaHvPBe4r/GLjWSFLzYNXfrZWG7UWj34gZNuDx0Ik6u2DqbxIrgZpUaxL70UZyd7+u9XcDedhL1SU+e+766eTYLsnO4XctdVCCsw/cflBrTNENDfjaQ21VssOyB2mB3d/YZyND0X3JekpmvfBKl4Q16sPMP76efru9+SqI7+H90GryO7nIYLsj10R0w+Ti9K+JLmI27K1wjjMF6HfkP5UYqfGObthrzS9RKtoUNg36oO3gBcfzwz4Jq6KKOWiDrANKJR2JKL8DsWRNLBXx4C5ojNqI7IooS+sCf3B/KspgVge1ORTAjjmS8hlThEosaRDDbw95Zdk4vihovEs1i6kU0UW+0FVN+LfyLw9ThVEM2px0DcTtIWrX2No2wXvkDBAVCUKHNAkcmI7gIWQGzVXihfg/iBvW+pO+9kCSwlRbb36NLzDSyaoXKm+idlWjIe7DTvl/+ARvrodhScruUvszJVQapsgLKtS59Mx8Rmi74M1P9mVtb6QM+AfDBWFfGKDHDX2xPX393/2YCfGSbdNQ+NBNbsYXippTMIHhiEI/nu0x64TmYRNgpqd+Ngew3l5TfU+OdysCPCum7uFUh/Zvkqu+wpmAoOdm7WKPtEcFAmul16Ll/fgW6nrsjlC3QAlnDm8fe3i7i0/bhPR4QO0Yt+LqoaIKiVBKB+oc04C5BtAfhGxKR7ighV6L8+ycEg4jfffOWC/Ky0M7gOi4cNpeX+H5yCYPAx8RfdBXGklLWTLieFEfyF6zygz1MN11gd/APfjImtGaUGwznTPH0d7Hg6H8lmeoCPe74VeR6l584dB3vv9zH+oIh5v3XY0q09dj1iZZIaICHorsawzl6y+UPvzVT1/JCc5qqkFXQgjQoJMeZDYrHYZCh74W2PLJFSt6yIl8kF14MogEsXlxcLhIyt9oHlhLH0WZ7RYus2wVPnuz6ZqhyUEFHvEAeZd3HYnNwsofyjPVdPhOY52qw8w+xp15HxfChhqHAQRQUSBpC8q0tSqsVIvOp0ZOWBIxs0hd2XdOshoYecmik2k3bUmJAG485NO/pM3gxSxtktzJgXdcqZ6tX8s6XTHXY45tDV9iXaP13uJjTX0PvmmaO397mZYzUvOb3G7CVrlZ9M6UekClAOYvs6jTfBNBrJPZO63VH2ifjmqEDrYXn1dhXRQuY44+BQVTzlkn4l46/MXT+jMb4YbBdI72+zyiNDU61XVFBGXaN/L77XfRXG8Gv3Prd+759019v",
  "uuFpKpQK1L3uNX7YMZDaRpDjwv65mmLjU/VsNr4KTTRXoE/c3dFPqd5uuje7C5k0vg9um7NdAod32zfyTu20sMMbPy+iynjJPIbv3fEOy7tjuAAStgL8fcl3Y6fY5zaWsZh1fn9Ump8v5BTOWWtoUP4mQ7KOBlXUwM0M205yk0BOZqAWyEiAJzc/fr7vb3SanKamLqVWjwLKMCRhBNJx4a+pLdSYF/TGFKrYENumxBHCIwHH5+J3F34jt29jPpRmdl/OuGpsKLbee0Sf0M1nDKgcNuTfUsq/AoXYOiy6encZEsG8k0mOpfXKkDvuUBe6E3b6O5SWPt+BsAE6tIFlvRfR7BqiSs/cwj5w5cqV63S/01V79RecfQ3pfFUD+0fkbuG44eIsOsdwZc4mEJEqYETzM2UEGfk6SyJnV6oHkXST7VNz+jqEqbm6gdEFHEfVg4yMEg/5fatlVOqGGDOBFEo2fez2d3cf7/4R/kshta8/fC/oSK0TOlO6H/G4SAKKx0kCByuBK1eK5kvmMrX+cEfr7mgv5+GiiM0xiGp6QTrwQG8xQ9PeehdnNe4ZLSlZ8/lFECrvnoQQDnMDxHgtp9mXbPpavrL0Ei96XHHhndsl5ROdgbyNzjHDIhShRQivLsK50g2qAfDa/Cc3EIlQKEstD69u2qlA/n5QKZgu5jJKkcLga9zhbDBT6snFLUIySRsCHSJOL7Mo/uH96yM4iFmKAerwrX35OCmNSL5h+9Ez5wMcCg4iwy0Vk4/Qv81waLXRCDPBNP5ciHaGbuFbYxzhGGF4avVgMN6KAcKfokd5rDTfiAjfmsFxgU9dCo3wltycM+HmLNjBmS3r0OLXdABhLIGw/ik9G8MVEoy6xFAXxgWbnvI8nMKUsMuMsjS4IlRB2f9+8kgLVY5SUtAFXvz57qulsBTLaoru0mGMfVHNEdxGwGwQ0y+C996eb8TzUZJW3jYMAc4GBzUVTUI4GPx7d2cuTEjTODRWhuyMa7oCfsyWhr+FcKjPzoMZOtvjM37H+XAISrCH7pg7csb4tW8YZj109M7Rp/FLOM9nMTyRSbQyZXR1h3t9UFP7gpzVwurbY5jg4IoQpgueO5P53BlTiWTZabPqk5r/NZ4IEeHAy+XLxSCPNtBtaqECd6FnhGUQfKWmtksAMhL+gzecDd9Kt2Ho8+1hTmaSbrXQwl5ZFWLWAkQayEml+D9j6P3Mngg9+cblZZCpsxTMYIWDIkDS41u2T7Fb6gbAxuHW4D406eFnBhF9Vth1auGFsH3O8a0j662Nasn/mtjPNUFXbUf3ozS+un3z5vGrk1cfX8F9Tl3fd7lO3zRWHvX2sC0FJoNtnFVlm9V37wkVfDawMrTlG0FesDVus6606FFXbb9M1fZD8l6RXbEavEKUFt8ALqiLSWi6+LpIYMMjuxWEEThfQvEsjXITQFJ3/n579o/l+eO/LwVNqARORHd4EmMVjjxxEur59TFHBt6En5KRoqtInb2WeUfjaC11OK46pw5PxBoMYYf5t29ABJAlDKUUoAyosuuAv0/aTysTIVMxQoY+hjoDyvwg72VTORixRLicnYESZtYfHNqB4CKUb+kmHHGFmtchhrCr4PrGbux402Xhcdi43/dE1N3LeMHYRllRWu1Mo2zI1lYiHzTWXI6xrZDIUlhc3y0GZ2dugjG6KgNYLVbV2xOhmj6BhcPZqJo3s4U5R+Eiq4oYy7tQE8d7woDy59bj18AJM/n4U0R0/IWu4L1FHM/UrT+9kj2/h8uF40mcCfeD0J/P1PjJy+fPnQ/40/Fe/xle/81LboLqguyOEi9+jKeIR/0U6s6wNC9DVPgZqhwkB7f3x6XzUoS3lmFVwj/mV5wHOXmg0WM7z5/dzbPru/mza/TZzmv+Wgz745H3oXUejZu3ZewjkCBejrpL4X3shSjrWLFUP3lJW6GKTzYcSwJgXj2jJJlwiyJ2+a5zDUKRIHYNcQUEby06+LYMLU39d3fCEhn2",
  "lPTBJz61vbGOKRasyaVVy+Vn4s6YvsB3TCpKw67oRM/5ADut4kK59BjcCuEO1V0Xpwaem8WjZOJE1ayq+X0LcwgFYjf0z+GZ8eMcpCjMdCQ9Qz2JhDsUxheBH9kz9C2zkd8nVT0bzIAAJsW78B3oo7rprAf0+2MCMp3/+I//4+mL+HlNMzONO32z42HLF1kZ/x+7H3f/hLoeehIijKFlTwJRUJjjwsyQdLA3FOe9X7tPAifGgxXeNUWL8u7W21xs4g1FwX8WIpj9VJvFywpzojse1Q0VS4auUjINCSuyIr6chp1uyb0fL6gfP0DG5AiLB+bpQ1Q4jUXUGqdUR7hlbsJpiXkuaH95P75+6fcYQ867bxJiGU5ZmRyhDhzzLiLkreD4Rx+SMA+Z2HzmfHxzGNo0odc/4rTD4us/MIqxM3Rey5S/27A41qExf+vrmKHBo831KfDhfw29lLGjdOwbJx0kRfImGtcI97X0Baa8zVBzfy8RW27gFR2uoUJLp7/CJXSxCkNuW5e+oxz8kojetxwsDg+H/24hpO/rYM4O9brL55qdPTDrUdP/Mf+ChFCto/mxsfc3r4C3ymQdltZ6ZWTwE/rEztrPayvOt8KySjKnCCERmNV9OKug7oeJ86m6CjmJomL+RKsCAX6lHA2BBoj6G5T7M0YWWlX+sEQ601AulH7foR4JcrXBGtTMqqglSpuqKGZXU63rBe0abmh+qSDM28CMd8U7HUwuOoXpYQ+7QhTDaKdAAZ/0nuzurg2oMUar3jGPa8lBmOJu7CDYp8Vzep/yq51enl4FvLROD+SydaZ2xosr23p7shFQ2CXE1eKDgnYJoMs1V6VCkWt43b+mEAw+lGgfbSkjuPEEcd37WggaZbdSRYhZQK1lZblnFUt+jbWrMXZ5aJSObJ+feRXCwoSTy2RxOYuB/tKM7WxOf94I5Duuadmor22vvVECs3so42RRlLWxYMxuSY++TsfZsEdtjoSLo7OyKm3IGWu5VBIgyRyR6vXF8j5jPAXRACVRQZq6at9Co8vPLaGApyRtdCUfrFIKJ4hczsalZBN53e96kF5YwkaCzxuFUdISD7jhAO/jKo4W4bh0KX9HfVWS4hhvNhi4SKUjazFgD44naPeOIuq6Luqmy/Ixy2GihBr4q/ddCb1d1jkDXutISvQfz1BE/i4xt7nMJtquMq43hgGp6rKG7RrWMJVukAwh/ywIqmTl06tIMRF5BUUrYhN+LY0g5QckVX/I6f5QsZEPED1rfYLu6ByB6okUnWDQ2xF7RrHiHfBO4esSkM198XEqdC0PRDOZXTAPcs8PqrqlDzjF7XWXpW8+SGo65lvvEXV3pmXf8744FI+CirnP6eDgVHivgpE1bcFkUDGzanfV0ZMdrrpgPFDxqVUvFLF4w9ED4nAZeZkeWHPDHQ1dKbmwLEYBnG5/RO5z0iS3tryJ6PnrJ3d38u+D5/DsIRmOYBOCVqasR0YuMrevbVXSkCSMRvxRBiBh5G9tyc7hq0GTZYGdErjTG8o4B51xz1AIxYfS3oDxtSH1K8o2ISZ8iNZUaRqyOa/bn7CSfEoo7WZHp5iisqFdwl9w1BJH8lXczX16i6mcwiVWlOcJprabseKL2q6Ldpexts6ODQPsXH2QVOgOBweHrNCd+uxIkvhInAYRC+ayK4+kW2utDRuw4GgwFFp2lDwoqLvmV7sZ3FI3/bbuLCeIubUCIp/4DP5rP4O7vT8KWCTj1WNacHZurCX+msg9793yQ9pqcXdHP2gnKQNGXsASUeK0U6whAOKM0R8GZIb9W7xrbgiVUA0rydpsrX9LxTpJ4rBPzK0phfTbmlB39LgQDsRpvBU/+7Ubuj1xWentHt4KzoqmPWiyDCjwNKbwVW0u6iszlD74K0ACy+Cqy0VR+ftvvKvgwW6AUXJXaL4WAVRyQ5xgoAX6L44Hu4ZD+hQd0nNfW/oPgTZqsDQluHN35CfvuI9b/OKJH9yS2f9m6feNZymq",
  "Vj/sila4PDeBIr6w6Et//7CXTYfHjx/3TzgK4+LhrbaGfBocfDIOD9lAYKss0QPwOvQOffQRsjH+0L8VPRxKSzx5V2h29vzgRNpJ0YstOdH93BAPb4/hS11p/RoJt0Egc5idqHiDKwwx6389wliKEzoUKn0XXjSy1Tw4Fkd8Gc+K2PkZWNVnnAOQF0S8L+jWXMQIaLzxdlE4UxlmEZJNzooLkS/w2JcOiDkHca0yQIWycC/HEo7sasehQE6/Rgsroc/qsHHSVf8L89Qo46i86zdB5H69UmU9V3M9pExDxkciOEnGabSGimwaT4PhMaZRhkJl8CIa99QP4mnql+C96vcHChxUP/mP1kCbUAYTKM+CFVAwiIe47kbZORGKimi4dRW7/gnEuRQgK0xS+INZQ90RCaPMvilyclXPRl1U8QqY8sVn4x1H2QirNV0lnS+iwgkcp7v2VRFKeQv1MlH8XLyKvJY6xzaBA+A/KpaK1jJqCSt56SWmlV7EJnG00ryAm4Ia6RstnchYDTocD2/hd9OMP7yQERHyriIG9FOGQ7W/I2FePcQU0niIXoWeuBRgbN5jl44kUg6eYNHCDGHYe7bLcRIcFPuWSWDbmVf51bJZtuhfhwtvG9EYwe8vd5/+6cnI5/Kyh7vC2aXeZvbLMYNmcTdjYrPCK4ogMRJXimHL7P9GtFGayVijVLSjkLHl2pixzYpU2U46lcREkZPrjcjJzN3g+CY9AeQc9rKblGtztAX7UZaUegSWs+sI5Q1bdqVBwiZWHiRKgET5xdjML4KG6gGr6kYzcJWDVp++gI5FwCr9bQesPt/9wz7DdLfHSdm/xER+mAuddgTMzyQpavrfI9T4HlGUq03Zw+sQLVBAuQ5UwgGVgt+cJipRIL8Sx9nf2wdRXETZ7nZWCLT5Wir5GuaFuKrSULC3bqwTcTlFF4aC3TlMB9RVVeZeBUIxrVFbQNTiQ19lon/oGGWHjsnMPCZEBtD2MECDaUoVwbrQU5Tm4EC0MjFT7aXU7N32LP/F2ZWkTX0xgZbvGlnAuGQKtiNlvS0mU0zfKRy4vtkWLZrDepCzdXeTgGdFf+RzwgegL9iW91xmQ3E5KNwKlr5HVzKkvFm+EifEnDkh4tvs4B6hq8/w4ONXHv5J0VzVvexdBv7SCAparQDjFn1TsLQ6cbu/vsYXZI30rrDa1ZxbJRtk89gcPthg3dYnvcRUGoqP24KCzKqxgbhzOS8MYYevFaXRxQGLws5HLESeOCKPtC1AfKms1fVykfbDPTjknB/G2764T/lVByJzrtXtitKqlmy9vGdiMLRsI++UiXKaXPP9QkTePghVkH2og+zXJgZAmTmBUzqt4YZrUBGGHQ9ux9lshsURiiPOkoS0HAu4uFghAM/rSN/7oK64AT8H8yfuvRXPJS4bM2R3mmCQXUJ2xaApTHGjXkz5mDF+/CSZgk4vMkIW1TTEZ+Mb2VBkiiSlAvudYXPrHj8zDlP13VO0T83CObYHfoHJk74L0SFS8ZdB732RzSaUn/Ea/ajCgN13+deU8iYxoypeQeOrOBKZpRCXk4ywtHwa33xDs1Po6aSKzW5QpWN5B4FxyGK4DhXPXDLPMeu6eCP9sK4aF2N6OeegeqX+FrPBQ1ZZqgrM6SQTMxWTcIEtjpWlL8CKg3SFc+ND57Boc+Sqb5MUCGvxIyVzimiVE9SL4YygAd/cI38GRoVN9CYRY+ZaEfFfeJLfVOmnijI+5SJBF+2Lv9hL4AjrqJpKeEFjMinbbMH1wVwjHuCsCGYtKS1C3xfHaaaD8ra2krPiHAuCnOEf54OZv74jDe3GHBndnT7w8N8kdWJfveGx63hPvmLb8NNd4N6+Sy8Ne7QLdWoE/m1mHrDvcK4F86XwBj2Bnurcaq8jBGqDig2U1RPCzcHgg8wfHNiBEQUMxS7KCxysoXNlDTtHLd1Ma7VnKq17NjsnkfBtWE56VIHF05XdKUPRrv8/KKnAHxRiRGTy9Wt2",
  "D63EYhbK9myVKn1tKXAsuObt6WFbM8OKzFxfNdPDtu2L2cEu/OfrvaE3ozHAonyT/BJHHiYw/oPbX2CaFSut7MIrNq4sjMllbAhWTdlBFJbK+drwbYGSgz7mKkri9DI+vIqLwGVfxQ9FEjp8oyA13Wz4Z+CjcDwD94r+gOZ8pfOBowRR+4F7mZRUQQiewCx6SEExuqrZHqntgh+hPxE3+y6+wtThGvfE+/p7wgOjlWwaFpQbTBSf310679VVRMqy9qrwtUfPpZ9QoU4JLYw+CdkGKygirac7OtWdkd1NkVnC4orS3YHOi+xo7rwli3EzHBjT5Kpiyd/A13Li3DFGAbnn53Uw7U8kJVyDtnetGHo4RNilhxY6TAFuzEI98ba5t3U1W7F3J3tiU796ulRQbTxfb8nP84EwrF/vQLOv84MGGjdwck74hzMXOJTfTUk7hF7EpIiFmgYLGPtWoDCcI4JhwAylVwVBZBE4ecMJRR1PQ2cVmBxzqOYtqU6l9N2e91p6qTiBJWoFm6WI0gB2ofy0gIZqNlOiMd9LsNw8GDGRMUvOLkhMnS+VXxx+YI7LoayuKhPhjrQbu6U0tfZlY1ssDttM376warpScTszezsi4HCb9SZhMcH04DxBVHHbfayL1S1Kq+7t7+GVHM5RUpRD2UxdSjqBG9yOQQaZcPEpdjHMQea1KpfNZQwkldMqUYscJ1cVaAHSb5ds4lxgNDaF4WrXhfTic886gCLZ2F3xJktjEAaNaAZyS6isdzJxPSWcn8cqv97Q7YuM8/NYfQ+uq98znoJVf7a7B+K/+fvpEASgRTIt4AxShiOsXPf+1enJ67/9dHh09OrDh5/evPorGWC2jFsfXh29f/VR3YoS52iWVdF4BmKg4x1SKkfnTfzZGTjSqxDIF/BlmV7Jx2KsZJieo3ekwtPpjGLgbAwVhmtose65taKMqdgGmOS2x6tN9Yrs/LNGrlkfwwxLnYZ2NsDpEvV48dFv0Ntaq1NMZu3OXW0VR2+E7NiWzGbwjlV5ZmSkPRJRQGudecaRwc/05TxMcBqyaf/BXoANMFEubQn09vJfS6zeNEI/nvfZ026rCX23iqDJPN/vf8awnZEvY2TMuvHsX9hgdt54c/J31vyc5pjJe3mhB/zwds2A6d3+cof+vfjVQ7/EHcibzx6/Rx9PAUPmRNRmAp05G0xEc9wixdXmC41v8s0djzETHFgyGhpUBwZHaTMRY48HS0kmDD14H3vo3B1Rz4aHly+YoHX7yhAt6HBigsY3AdGlaGoCDSghQQTlIG8KJq1ltP8WelimvmUyVMIv/NJ57D2HE0yUq6/MLLCa9akwexKq6pd1dF6vOri6QsXz3aMlFy+GjjF/ckx6vftRyhWuUVriycvnu1jOwgi5dgPlip0h4iRl91UtSetjuBn/kiNQ/LBckXyzLqSPgPtOQQlNgXmx1+DZ7q57UPSinjCFG/3ifrdq1/hmhQ2UWOHbpX1CDm4u0VLjwcFYx0GpWuOus+Mgm9f1M1SHR1RkQ5zFuUodPJJJY1UCQMo1Zz16SJOucLIjOwPwpKOHlusu8fS+URzkWJURwbq0HBBfDEuR6Rz5ZlpNHM8IhcZEa2/iWTYL4Y8TlElds07IOLgJroKT7johJ111QsZNRfDKUuhu7lUnZPNKIR0um42KhmjdB3ZFFE/DkisHrKhdZMmEgmKJYh8kFj/RYjEIrEjuhqMCMwCOdAZAqsyzzloahYhys0ij45FaZERKzSqRE+F0Ec+TiqJMkeZ1lla4/ySZ6p3a+azfyOoYm06XUh0PzOzxzWmb0LRd07RNfs20NazN9T3225YPefLicA90uRmCnCniDQSqjlIU19s/y3QDQJ3bNlXQRnlMFf33O1zlfIdUSTHBnBJfZo/fo4JEQKiBQ8h8+fxo26oErQSr+UCLfi+4Cqm2zQfqxgRJmkH7RWRwo33DKEA1kEyzgEmumFhph+B46TaJDlOjsDW3WjF8tAZr",
  "LfTK7TS+2a15ufd2d//QNCkBXf5m92UzZlfpryv8qpufTapITjPJ/HlV2RPWBWcWJKsNjoVtpMMYE00g03CH7vfyT7RGU0RkzeqISIFRBew1SYdri7A1U+zOKdQrCsdIZZjKjUASQ4NulE0pwBojMLIUsxkJHorlLMPLEDTI7wXAv08ho9dw9iiswVAGT18d/fTD+xNSBWWpojnFghZ6Y0kyUUeSWakgxC5Ay7b12zIkoOwKIqhv6vI0peJwy0Dw+SBk21VRkukKJIpuybsuI6IhFeGi8+GtkBXnBA9d3lPV6BQh78lDpRqpVEjej61WKRE6I85VUXZW0CoEFE5lmqwn7FZpUCbB2fi8PRRzQqGYE1iAeTMUc7w2D+VaAmFVBOMdcT8aUKMEFFL9g9im6SfVA5NwZi45k/XAoV0MW53NlMxNnQ/ZJRkW6ZqIiaDNL+5PMcZIdCcuQRdt2QZ0lgF8vicXm1DzbPsRkdXb0IEJ3zsw4qJxSKN2WagAhWFUl3UPaq3WQyBqabo7nldZu4XKqF64NDJ2+/11kN0FK9r14GNFIfA06yiTyWrDoiAJj0HUMesnDd0t9NY/tq+SpqPpTo0MdVGhIPIalIiYskGHZLYITNXyqyiC9BbYJm6lhlkF1WCb07ph7gsKrYft/lnngmBrh8gIMYN/p2FbboieQ+XoYP8pIcQi9Gx7Bw5GyT+pvx55W9pLucFcYsgOojmJtIxqyhDf3760J0JcBZ5Gpuou2NyoBTZng950LWcL5bb1c5WV++It+YR/6imXeK0WeJx6xm02X7YNAcE5DsGY5DdzpTne+qN63TkGcY90jm4tdI00nvuiBR0nX/Jf/JbuDOH47v/il69qZNeyHVH+cr3Ebeg8cpJ988elgUsVjxnFwa1+Wwl2uwgn5nPEG0LZG2qlTnT1ZCz1g2rE8yMsh6TOiwDiPepOeXZKmmAEdJiODp8bvcSb6mdCsN+Cjx7winB1+hY3Xt35c79CgbUkMYo21PS0izrNUqpKq/w0HCpbGYpRfANPMktWE03jMEyuIWZ1WOKetgpZFFc0vNVJZ/pno3Nb+jrpkr5OTOkruMFaKGPNqn4d8WVtvVmabTNR7HK+QhTrlsFmSgY7Cc6OO2SwE5LBTtplsON16TDsjyTy3CEwhhRmoT6Vw8dO2nOyn6gsJCccETTqyMl+sjYne7ccp4wnbBNQH1lLh9RjIKOsC1dkeNi3oH1RgWaERSgPo3mSoi2mShPQhmQuHWGK0U5j6FKlHJM0mapPKnd0xhXzMGyxZDQj8k4FaKxLbmNhjrkhYW3cENZu7iud3dTFsfGvF8fGTXFMOHGuWny7F60mEJS4Ht6iPMUnwRdxeeoaURMlnyGddB83b1Eoyb7ZjZIFrwKruXFduWoI7Gp6amDznlhynSB+x4MbFQ7qHXLcAIaFYl6nE+X7oO4oSjQ4HfyEZcfr2FmjemFXoqfL+bjFFLY64KAVO39cC2gY3gdLT3LGcR1Gb5uVZVmb424QetNCYucVeCkO1P1zuFAIq86LLfPl2LkpfgwfwQuSaTWvgAvMwnmAJxb0SAdF2onwQB40co78R5IMcFZNZe1tSyJw4YutPnaD00aSTNibt4ddofOfuiJQD1WSzDfep1WBqEeDZoioWPh2R2X9YMgwUpzsvnwtbRmZxFry82+7+Pm3tjUFw0M/cZLKI8vbCUTqSDpn92WaSLHXFM02XbtL04OLcO5OqmA6sk/aHNnHTUe2nKZWP7Y5TUXpLwWC5UJOl5CFdLOi1DN12jVTp9ZMHUsXt3JISkapolObnu4T7ek+NjzddUlR2qhbFFy/IRzOz3bPhz0knyAmnk2CcasXeDRUwuKFLPjUPnkjMV8oKV8qx/9V16xcmbPCCQYNsZTr4ZqVpZ5gYammKxgkyTnzA3jTlZBnfq11z4LusWiFgqQhjs1yW1u+ahe1rpSodbVa1LraUNSyhaxDNBgowxiLPJ7Kc7XD2Wb6DoKD",
  "sQ1h2ifJIpA5fXZkGpq+8+QrauP3nD8DPyIzBNkRxJZyRqhdkR0CvS9sYqubuobswrr4evKsxiRfyDgpYGU3Q0NnJt3zxowCg6l+hki2hXSCLS82E4Um/v2VsN+oFvuf9l4snVrp5rrF531yE34OS8lVdjC6QIukAlbm2QjKwDl+GzgI8g8cwgD5bMEZ0zx7tgrl/zYB3O2R24dTHJH4oWT7HSePiUO2RHC3Bm43PlmdnRVxx1e1qD8z7Phqo7DjKzPseEW7V3AQhZxrhIUt8fSKq1RZhG/a8ywk/lrsmdklP2v22x7ze2XEUoniy+5q44nMuryJ0YSwR9pIouOEf6Mw4Zl9CpRzqfvZ2rlBFxUadsh3QF7+P4MIWbeRkEIhiLC0Bsufhn6x2gZtWn7cx1eWyVnxVpn7yapBMceUH6muVu971dk1MKKrRVbl53d3+PN8ABvc50QacymR5IM5MMR5LcP23R0GWngP5jrZP8JBGdBiMzOzvkKljzwVJjC8xc7h6WtBVEwfpet4wtvIfkauQCgsyfygNB+D4AmLgVS6miULzj1LwlrP4WIVmHoLqFL6ORTPfGaEKOzF6b70ZmJ6PFC1VxUukGG8HlG4HWnNE4jyRRZGl2FRBnJ/BE40m/V8Z9ooeNC78OuGXVqPoqWuaOXXsdkbU3w81b8szrBC47SElSWW9fRgVbnlkdT8La0Nr+NHTAxoeKsyU87QaOXAeOJcp6lgCWOiJAzoyKcUYWgRhWMbYT27tqrok0a1AVEXvT9pKzXA69RXZdnJIC5bqhGZL7piExvrvhMdPzVRNS5G1MWGlS2soOx74epc8QXytWLyxT+doPq1Zt0m5PzY9OELZq789VZEpoVOXYnLV6hUg9CwqAs7ZsLypIX2JDVsxDdIL3S0F10qZOwdo+5Bf3i98EaB/g3/q0WeXBUyPvUhAduZet7dqeI1Kh4FKHBvnkXhbHt05fQsVR14vX1X/AV62oOY7skJKc7dIPapVGiSFjC9h9GnEEPBkPaB5jJG9EN8hcGjj9bp/820K8V6V6/wUZO30f6oFq0Tox64VIRCvPsKx27gfU+lNxu5HKb0NYgWyFCmSA0/T18f1Y2ejYI/KjUQ1kUpzlxKtllMKBGWC1odJbKgCrJt90nQDtKBuN0TiXhIESwGZ+opyvcm3OhA9NNwhiCkMQjvnkrBlw8O8q2tFVXic9+3cs/zK0+NUr0IpT3BoE+G0iLWvyWLP75Ie5O2tmY6eV6uFQom69QW6GJQ1d/7DRVCVDPT+8hyYf0byFCBR4UTwIlsyVbON6r6w5dFPrfCTEtWBoaXJELHyQ5mbJN5+fwh53UT+duW/R1KCdi4zYkC4falKFhxR3kJG+04WyHnScO9+Rkt8AybSDSSQmFUhIVBGtOJlRcKII2PMQIjcT6IIUXOKJmFjL6E7UjnSpXvSPzbz5TLxy7b4QvhaRQPbilPNYKVzmSM3pOl81pchA4FCzoPFvEMVj+V7V48e4lxaXSNm+Gbz5fBhFNx9YqsWlyS9SPNONFHTtULOBVIX/5Fwn/wfUwlMEQWA1nQYkLhwvWgu59FwTw44eHWVshnqvgxKSeem26rOBHnL1RJi+Jbn7AlTBX24m38LqWOgh8xiu/LgvOO9pZolvkcT2UoHst6OV1DfVF4RyI0rXKCxRKkbNA3ZQVbbglMWa4EGZxzkEsqTOU4D6u8So1mYh2wVWBH5KFThS68owl3vL98f/LDu4+vXr13Tt9//92ro4/r4vPIhJJ/evpi5B40rNN875d6OBtFmiUUaZboSDP+3qcv2oLMKpWMCLUD7NK3Ys4quT8x/xDI2vvcDL/KWqKHt8j7QIQrYeIwv8Zf3E5oFPMbHoKJh+LFo1B2GwlF+UnC9Ig0XJ7Qts5Vn6l0TB8/wXwsZueRXJH6G87cN4iINfONGiPy4X1t4ZK/37nOZkDAYgyE1GeRcfTO+wql/fdyk4SizpgKAjsDipf0YMsE9Aef",
  "TUnLq8HBA85EGUc/xiP/HMsXjvuxCGkdk+86nJbJ2A1+xn6BgZydySvuhzgSqsYn5KlWSC2dC7qSaOLSQnG4go8kK01Sg/cFQVFFeeD5Y73vxWuJknBpnz/uPneEPxHr7WSDyigBWbVQKphj3sA7QFAev/MqZFp9fdV9jFcCqrYwGMVnVe8TZtADBj5CAYmHEowGE1RoKIEubKXv4UwPsJ59V8osJ/+0Lf59+gL1gSFsrG2SlznmVG8HbMERB9Tu0SKbqbzriDfdlroGKCmLKhaSFnb1bPdR/0KCk/Ole7FcqVBVCl5TV6Wk1vJ9jOxOaSF9yQokPqfmEms15WEe1Lr/bptyODmcnaftxXN6w7WG97St5KMVuaX07pHHU+gzlTgWPyxm6zt4irDnHwUJpgjtzn67jEXAX5t9KVsQDozrRNdQQ3YHvFrcsA0j9LvOVGJaH66kgFqhZjO80KBadW/40hN/UQAEnJUls7Kn1AYfwxbwr7p/0Tei+zF4FoNzZeBRiBB6GiMKflkRzj5ynkCey1NxkeN1a418JqNYIDSMhtLmIp48gWvyKbxvQqjWzMrldBvec1UzNUy3MXf0wdeJDgyvZEaMg8FXu0N3krh949IzuDRPUEWfgSRZQ+obDy//gNw2kbx2dGDd08VvWr8VKESez3jxEEQOWq1K6vEVS91jtGOYG+cy+Xk7vHZNUN2YzvljmcPj8biHJEVlasonZjOFvQvlBb3hrNKR+pNEeu6vVkTgHTxuPrD9lb2T11kZBJR/Fo/LfliVGc9LlKXxcgf/IkjH0imrK0zSZQWAhaYPZ2JHDRC5Ba25lRJZJ/j5Hhx7UfMTWiZlIoXBNoOMNXwMmGP0ssKIsvzw2WSq+7AgxWSUIZ8wjXzQ5orSdyTznjUyNs+0DYZZzCSJIqLb5PQySd/FKqgep7ozmm+Q6E5uOMreMMsIM6uEozZ6HErwJOagRnvURp9ETTfJu6dleCq3Zb0PGParKCnXJ0vLxQmS3OcxTCWJByI1nF1Tr56gjV50DLJJGd8rfWwerXwr7sTjPYkjbckta6dPk2H80qZe9H6u6f75IDXK9hW9MYO2Ue4bPgAR4Nrvi4tS8hpaVyU/vm7yaCz8p3aR7gXFxeGD3f41y1ZwEW6ZtQMfVHd33rWkW+7ja0U7kOiR1Y6TM4vsRFhg1hqUlror31dKxsxSMvJW5x0QXRkvl3Nd3o0Ap3XykVwZe1AcWp2cTpz+HP/mUWNKBGWurBLP+GQDmpFb1kuqtmZaL3+AyVPGyTwO0iCxno5WPn2dmE9HQQrnbL9NjbtgtCEFdoCwUNXinDQRE8P0iCYHSL8C9G5Uc7+ng0BMogDasexF0BCRVE52pUhKT2pgoqjCRFSGNXRmxqUi3jAErXyiaDXm6EDvOgeT5BUQ5CkSX/EKoWHz0x8XMBj5yvbqe2WWzVB66Mx7i6mgKNUteoT7+B8rCy6KAvFCRvaNMjjI834T3UYZbuo4ONylM+FVqYK8mfEmJ9pZmRlvKj5ujZw3+XJFZRt0aOnjWTUpRNVCH6p7UYeqizYol9tyvRtBFNoRQ4AfUon/uVa3SdVpx7K0iVz7HclrBaipM4Pv3le4QDstCYmkmWXm2jcpPy7uJoPqgGqUzIoVSEcO9HzGehK7dA7kwTGYgLXBHa/+qqXfBDpa4onE99onQvtuxJt1v7jjqpoHjz1m7gq3VFWP57iHU+lYnHCGJ2DxD+SrDE8gGYJ/v/wMOgLZ+1k7UJeFXmB5o9Zx/0UhGbHi+BpocKpmyYIq1rYkr7DI+W5Q4rFJiWEmK9sLhZyy0rR43PUkG+jx+0+SogQWeHU1iz15soGz4+mhoKwlB3PhQfBVESJ4sQfyANYEMtzw2NzkGoui82NNNGCFtbcDaSW8kFbCHSDHJJ+r0SwKzFSDVvb4Irhln2ZfYCoZ84cAv3ISp5zFCL05kvrLvanhet94vkoBA9Ph0Ye01rT29SSYAW3il7UAaeLB",
  "xpKNU7NtWms6SjwC0iW9LC8LMdnKoP0DGbRVPeazMkgxXyTXWdrpe73H/g7mYorZyTgbHMw0nSzJ44KexZRs3AUZxkuDgkqjN3xEESRD/gQgU5jSUH8E/A4lPDEWyOxaOWheLczQYdR23o83qMybf4qfvhC1eakrqs7O/RGXP2FGrll8n8zk8YzLKnUxeCe8ChcoMki9icQCVIosJi9IF4X0lTEVNBwdvMSUDLJj00RrhWRDmy30uYAyCc9hzxIatr7O7prinO+wPqG069+vwCL+1wB0W1XihIK+050Hr60mKlehFcKPeKMt8BKnrdfog+swTWi4hF1Vq9WHmfUzWaiPn5ZfqkzAVLmP7nF+bLbx1mv2fS1I8UHTXrySTQBDmKLaTJAl4VCpgw3EWH+LUcnP14MabDwo08a9ekwfKXKF69Ci39C297cObnVaxJbt8JGLPu84oBxNF0mOGMP2GIOrDFeRYwyeyDqxeLFZIHbl+9WrKWFJZ2VgOfFcEMLe+MJ02VoesfN1KsxozQvjNKq9Dq7c+2UChtlWsFPkZMQMLJiUmh0ogXuclBUlUnKVA4MEq9LANT+8LamYNnfRBDKX90Ewd3/9NyQVi8rkNVJhEicyv9Qmi66tLP1KLWDnYPVzDJZpq/y6ZtdqVbHGTtooqFQpah+qrq/82JubG+k5KzL5pY0CyEgGuNXraKjTmmEgHPK/EUg6ztsjZ9v5i/Tnob5KcDi3/4ihm3mFPEewqaGzEbammGtH7nxq2tU6eZ5wS7bkGflP1hTlcqIdcT5WylMWMLQRB4atxTH+acujTknyaCmEWhRL93WhuHTQJaKGIGstd3hVuwXT/URvJJaXB6ksfhzId3aF1reEYCMk5FuxbELyEcXRtihokoQT5TBiOTf1rfGRtJs2oSAok9oxUjgzZVeMVNoVI5VgcFSq5rEBBKD5cx/j/BnTdvjx6Fs5b1T6LiH5RegYyEfgCv4jrhCN7ydM68U1IMRwBf6r22AwkCx9Ia4SP4aL9K/UYZDmwDWmPXxN2xoaa4izJQKltK7RCA0CXUOsQIErkIqpLxpTr2VvkMxBARjcLqUAngwehEEJUngyNHzcBlbBMJv3OyV1x+Mmfk1kp0JskltIS0MsLvTPXHjKoQkGFhK4r0nsvsLaB8iPsMwtwgKgB+GU1D3wBejhe0qMBM2/H4/FX99+HqFQfL5fbqQvpFJfuDhGVSESRRGMXNRKBxDSPeac+eHw7eHJ4bfO0ev3RyevnB9fvfzw+uMravH00GnAYeSNdiJMocdUphDm2HmJKKsURfYoQVhW4EyzWTZ3vk4OXl1TOpvkgG21qI5ssYtJLgSVSzA2C6stoPfnBENlZHXPxVKP/w1VCjMK6LcWdlKSZmaWNDNDaWbYKc4sODn/byLR4H5t/0Teyy1x/bzdjJj+onsI4oT8C4cg3enzLxWbh18mN8v3Fl8qPw/vIUDbm5wSZ8tD6nhjQyz1NxVIh79WIv1vUnD9pSiQqniBqMAOIqa41FFr/ULarVBsqksAsJdvZ10SQDaYSaEi6hIGMhQGIhIGVJgOsffMZO+C4WQ2oxZMJBOHx2L8WYPxZwbjZ3aemex8aQh1uRLqYOKUWJLKmatd2UHcV0hgZSmuwGMk59lyS7WU4dN4X8oFI2thpHTQvwAtQHCy+k10JeLsx5EutCmvLJHpJwWylh1mLDWOwrZjEOa2thBgPWxEV1lwNsJg97WgkqOgEnVYREFQqQFwrxMG4LK1MgnKFmtlOvBijiRssVkmymZZqprHrmSVaeIuQb5ITL/QBSeId5FfYGuCpSjA31DJxso+mMNLQQ6CY2A65xyv5r2QEbh+z/locO0o0QoakNVU1PCiOccMKfgxvYt+86uGGvKpv8B2vLR4FZ1piBuiCD+FPaqGoBLjF77PuFpjLrymaiJ27MPbd1hcbYfcL93KSfDX2HOPu6ZI7NTA/WHBac/cQBnw1796rckehefjLgu93/e6",
  "9K5yucNumtVdr51++UI/6DgiriHAzxA+P2uch9pxIPj4rRluo/DiTk8iq4NfPMagi8AaUkt/wfgVO16nDULdzNheDpIhYniNw0XHKeRXlHafaf2jyJ7YI3uiE54ReOaRHP+jc/GtKejPKUXFikiTgZhdWK32KKBRDCQ7Rk4fCJSXtEL80vDYiWqURQe20xvFZ2UbqNY/2zsnT/SKFrvnGhNaduKZbNRQeS8gU7epCRFEpQIPtQLGBUjj6Qujl0MMT5vVnCAWVrxsRUDVB/EbQJ9KA5HUhaavQZHkUDohR48Mx+qFlAkKabmBmXL9/QL2W2F5zebKwXam5oxCvtiyU7u4+tGo7dGo7VHgbi4crb77OAwIKO83gu/+QifeDhh57z3lojtxwMEQZ/BHa+YOONrX2cwKjAi6IibODRYt3Hj2a3+EO0t+SUmFngNRmUUbbAyQPxCLfHAgBACgF+8ovgZIBhz21MKo+61vW1Xl+ReBenjxZFeVNes/hb8dBGLuIyHZJkiLBLOAsozZ8fpPvqpXhaaqC0Xyz7j/7AnnrxbISiHCTp4YlY8Jm/7k4Ou8FvF/XEcYYT0ZEzEp4ZmeAZ0EQeBbMtImhB+Wj5Ln0AwOpJgrAmxy2vtRvLgKRc7A/KAjbEMwGIII/GnXMSOFdALDC3U6vFgsnFB1CkOeal/FB9DkQWoT/xkR/+vtKexvLAtHtH0Gx2BmrOsjlbBcf+Wp+jBnpwFpf4S+/0eCd2BECj5GBRLPH9ErTPQBfGit8yC3GUvLjLi+VjhW8tRsaytbG5R6gTKaoMpUzrx4G6bQ4+LuLsUfBBxcEzxENCMtQ6J2FN/zkVPFCjSxTa/bX7eCI6RFliuecPQSeMIcdhnLuR++P+3sf1WXzGS6IKibjFZ90YvnSzlecV5av+g+jCPdkHEojhGJvUy1EHj1o62taP3q3zfRUAtjX5HLXpIttHRuixLze70Xsvw4H+KT7JILdaPBUWCdChPr1N75mpLaoLX0ta7ydXLwMcYMbu+zWexsgeC773yXjdCJS+ZJ0io/4m7tU9uwmDoviUS+PXLevfqRGnls1ySjpjNA7UZ/qOuLz2xFYTe/ESm7IaEUVBB9uVl1P0s/tgr8XWirwlu1H5weLawgPoJG7rBWh9UCUhGaa1Ee2ECV4Hx4lFg46In9EFT+OjH30Tp4WDrlE/jiTxISxmF6rRHt2PicXmvKI//E2qNmKxJ4LEFGXGpAjjTeSDctm0+Xzae/q780aj4WNR9D2Ym3O4hPKbp65Pa3vyFs+Yiw2d38ErfoYQRvqn0O0cp6F/JirY8PWX4Kv7iPuij33cKGPV10UTtpklkoiM1FgGGwpl/FUN4EFN21S+2Jq/2zc8y1Ww7S+AaYXulBnyUcXMngCUJbIMyeQXocxlMQEE+Z4m0su48mlzNMPIYfC+o7ii9Y2QQTFqDfBq20KRVSEUVZjnUhC3TPVHNKZ3B4ifVczzdCddGaCVSXeLF0TsGg2f6laJM4y0D5ukkUgq4536ykPql2aASc6kbnlWUcDLwDHS5CUNuy8TA9R34XIcDZmU7ZbhX+G84x1ejBbTqmNO5dwC7L/o2A4JqxuY4nhunZ7kYUk6tG7q0dR6CEBKR4hUEc471gN+tXEPA6UbEPevc8KNG0IbZMfbfIHXXRhnySxEtS7ZYOljVYFGGbRtkvlpm96MXzMJmpKDI2x+s+2fQvcVANjrgicQ+2nMXXMfpZXOW5c4ctAcN90RIhwEWPc3pg8Wz+6wHi3On+UMW+Yed8tw0QLLxEerVtio9hc21+LQThr3X58H7qLENWB4PPgQ9tX2azohURvmshwlEM/NNzOSvOrAoXMrBM40zMo6Eh3e2+yA52vyKTLW75VgfNL+R83FmbCvcV7qZWVxPtM+lr+oV/re/vFOWCdvffL7iO2kFZWAtZbJZ9u3sisp7z4yQsi8M8b5+Qm7DmadIw8f+kz4lZ4pQdTEB2V/mWmPxpHDlM4Vtx",
  "eeYIjm1ixtlFgHuqJ4yEg5nCg6c6VquwcOg1skS++hQxCr78iDYHV0Hw+Q4H12wgXxFkA/3JPUEbg5lvpEuAl9DwSGwTAE9fhj54t7QT+1YjATNBn4d1XQ0VS//i7uvrVEfw61w/LPL6znq/aGdar4Q18nzUhSmxHTtV2poE/E1wi/6w79F74Rb+K770JsQLN6HVEISdB5kAfpgJlZJZMnFA4oD9MuNsJ6GSSMxMSZ2ew5n2HGrPXTVY6XggL91yByWoDu+AlLuypXLWXWC4QRhFcaSyv0tujIgqe58rJI3wH1yYMJ/K9J5VK2A+/2zKmg3FgN7WImquwNxrVD3pOWysgjNAsVc4BjEuLQyxO8uKh7OxNOyQRY4g0w0Bf34H9w9JHq2Hx6k3ceFpzvaHNnpTrFWo1WY4kGQlzYg3pMAnoVcGIABgv51hQ+WvCBtCmzcL2kP3kALW+q4ebEMAqEt7Tf1XmkL3niEPNiWi0g6rLxfycmJgIdbolGXReKiBlOwMJDbHahhk+q6y/KhvCxuv4RsZyYW6m114eo/DA/XFd3r/we1D+eeyOxLq7m6j5MBiL9tpR9czww7297Eqq7z+TdoVR47PMkiDgsOXiga+cR1Bkp7Ri3bQY8puSzRTGPCwBm6AcYeWY5I+hkhO00G5r+KySpEjTzJZOIClpR4n6DQSnKcsglvBeC7OjP1ptli65xfYITOioDSDwMrwPi8Lg1veLH19MUPnA24m7NiITTLsADYF/X//n//DssKuJZ2gdLcp2+ngIJXK9ka67/yyVLrvRwEaKBT2pk3rVcY2op5eacLBtYfCJ7raouTmhBGgQfbq1TI3xgd+V0XVTMzU/2iVPD9hCwMHCMSM2ePAfbq7W9Nm0YqWTfrOWxEpNZ59jhdOSCaE9dL3xxD4T7v0XeKtFuzdtpK7pTD+IWb9hewWzbshfFXHrbgEVWhSv7upCP8SOF2X7jCieys/H6M8jjm95CmCa8M5xXrofJP6p5lsspl+UlyJ0epBASMnYYJhaiJMJLX0lvRX6i3HcRihkbsT7QfCS4xZpkKli0XikU20sUWSLXBY7bMKImK20Zb4mACPSFoWPKIyZLXL79EANNl4A9jnCaNz4CwJQdHThii/I4iOTDfEKNXqtNlfNrCtpGxbQf9Vuykl3diUkpJQIgO22iLIutm01VmDTVM2GkdrjUBbKmcW38CpLLP5KJs5rm1ldeuMfZNVeBNjAQXc/11RamSOxMg8DlR72lbP5j9X1UZgNm03Yj3YBfRQ5jkNZRZ20W3apcwWg1Qqs6jXwt5Gm28RZF0KWIEKWHY/OQdOQNGheXGe1lmP+IrQKIm69xFFCv+Ka0wz4SL/IRGdgnrAdfmnuJMzsfjcR5xqkungDWwrlltchElH1AG6isQJdOh09WU8ZiAKxkWDAwEl9Y1QD8ndtU74v/6v/9OK84hQGsuENBathU+aHok234P2/Qo0ovAAt3sgnpoeiNZcnKuWrsjyi5YMnTCi2AKZRLW0+yXlkZTui6RHOpueRKoP4PvnUrzCixjg+8O8mlOGY/1k/EtCdYhJHMMsx67F0jHwUTFxioI02LZ7Dpsa+x4MEBeHxp/o692h+637OOojHg7/htnb/hZ0kG8fw9UNZbtCyXZs0aDxBM4lyGglUqpwxlKO8EmgrkrV82i9RLIZOFwVbpeeI9kmatwYznllVLyj8i9mlz120HIvRYUgRiSoUaLBrURAE+iXc5vj1hCKOOULVtpDH+VOHdbyv/73/5vacv8CKel9BEVrBqzbl5X2NpUsNd+mYhAEUWjl23hb87zIkkhga3QFQtiMnnbOAf6XcLL3F9g+mpOMNQ1wW/hr4xZQirf4btIaL2G8vbXAzsZxm8REivDgSGypgmtdCqbg3LOf9OBNVmQE4/3/ivu25rbRM837/AoY3SsTMURJtuzupkKxbLk76dhOPG13MjNqTQskIAkmCDAEKLUjsWquZi+3aqu2tnZr",
  "L7b2Yq/2B+zvyR/Yv7Dv6TvhQFJOJ1MzcVM4fAC+w/u9x+epbywKhoYmu8ah+XfZ/94gipLoUBp/aU3JJ+1dn/EqRfzmpQ1eFg8LvcuxHFI7xlCJKYNRdM1XDJVoQrAhdSQOjvRjMrJrjeRgUXetHzobzlWr4+ExcfbC1gZzxJVlmKx1HfTLYlH1euPwKqBrcSqORvvBbu9K/1bi1rM4oRvkTQePDUIqA6ESQ5OmiZaXuxpSjjO+FW7G4sGtOc41Ju0nqqNjTXdxNTJEFwONebCqaafyMpvV09NMuigIx6IcwA+1/esd5kUBKmyU80a+0JhvHNHD0J/GBdUy1W8J7il9d2VJIsqLva+fShcSgFzUOu1RY2pqRpxluOxZCQ4lulIKN5PhjZ6Nor/Adt4bqL4O6HrleqFdWPp+iJA7puV8c8trmgIdp6groHDFbdylgM6HjffWelcRGKg+IffBLMZ5M7CgxKETWqA+rgUWrteWJF3XAguzeyhJbdptGpeDeYh7xMAaWvxbVwybcMOMww2rulpXUy2d2MIMVctrUS1na2ILs8mbJF8+n8+zj7ZSyeQg8FrLk4tLYl1Nhw+EMiQtf48Bg6pYKGETqdVUDY8f9DC/HnO3zkb94uJiZ+dBGmgvvq6T1xepNvIRMlVXYTXA6gFkS6qCR/ATmkCWIxWXIIKjIEwnxSDvw79EqzQpVoMKlNBf1D7rBfrpk9hmPLm7I6R08w1IfYL/k7lzdxed7p8RSzca+FmqYJAeHBzZnWP3jXzCA/x0/zMqVudFv+cH3AncKmqy1/7OjroKDvFpeHOZV5NXr5KPv0MNAkm5YdR+nFxcgg6K0I7TMikxrrL0Q3m3H+PxgChnI8R9zbX70FyAlw+QddS6qZiXA190wEJ6wZzFtABoFA7Szoo5fX6YRURIzi/zmv/wMLPWD0FC/TiJMrx7ATe+op/JQkhQfKqLv6D7fqczZfzwusi4MXp76D3kbdHpGCEmBf9YzbOBr9RMDSKVzfkD1Ph5mfM60Gu185SbMDWur4s0/3GRTAf+dwl8c0qOVPGCrY70MLyPxiVC1E+LPKbv4AyR5188R2ZyOua9AwsEdjmEjedh4Wu++vrlysMu93aYWYuuMGMjyTwnT1b/7//+J2Rw4eN40SSKlT+ObboXhCEoB8/OjuwZ/gqfcYIaU3HZU0s3wpf+HgQDGj0wyzRW/v4Kfr9Af0fMcPrmIsI60m//zdcrSgMD0bLwXuEp7130sX7PrIDuLBbEUu9rlk34/Uaf8NgRWbuxrBbLKXaK6tGTx3jbOzlsOSnd+xCKO1lQYr7+qJNneOt30bxAQIvnsJOUadR4Ir7LFCkaa2/6nTruvWAuTOxgQwmXICUcLXXYovlT4DiZmxHHypUrlp7C8x3ZepHLDSudoBn4D5oDZ8GRvuVVAqpIRaTolvcVB2FZG3oaMX0NflPXvdbKMYlMyBDBtppNgdDVhMZo0wU++v619zF/lL7v6yfUs8JJg2oTsyC9K2BkmKSBPM+wchaR9BwuUL0qDva5gT8tExgDpKxsvwlhuSIEmzJsDvzK+njrbQvM2TNf+VTmDwGiPL9M1Npo3KeIePXDXtIikaMdt5Bc2o0kk1ID9dOoUsxeSdK3KLq6PpP5/VxWC/5QdUbF59ubuIqmu7R31PoY95TntKfQ9tD+DQgnvlsmoD9HWgYeHtL9rwlqXJ1rvV2xB1vz6kte7IqLV/GlSycSZgdKzSzhRRVVkRGYj1Fg4qcvQY0jwdl6E6hdZpzoVVFb2oFezuNlx4NuisUUNPlJUlsBv6Yqfq51oxtfRHm1VGtGGtQPo4+zH2NfTWOwu+CZXRuLt8kCuq6KCDtNT2EenkZDF0kSj6OJ6dTnJ9jGN3JY8UA07lswYa1+9BdPpT8Vky1G26+16HW+VO/S8Odf/vt/k3EwR/EGJ4OW5VJt+zGlVbZIarlv85a0qQFVVqSl6YkINAJ/2HT3pk1q0/1rxcXmp6+f",
  "wNwDnXczakX3NFYIGN1dt25a0+yEjQ5fXzsbotUvGr7qV6xP1o0KLmW29G9SzZO+UkS/z8ukqtdIbkeq9QwmGWpULB7k+UKvVavxU3X/wjmqHm5xpeK8RpCS5WJ5pTJbbRKshterq6qRUnnYJ2ysfPXAvmfUVGT6uvJwglxKgi1BDSvIcuerhOBVYmFxSuyvV+b1MfWKMrhQ96VyQ/2Jc2RwnUV9T3nEQUMNzWmCLRCvsDEvxd08Rsewq/1q7+96X524DKe7cD6d+ce/lRcso4/m3er5NCH70dRNWyKx6VIKsWj2+O615f/URWUyjaj3dWdwwEYX/C9g145ibWNvB5Sm4h/ujL4Hxj/Xr5KbyZkD9cmrvEVuwCUdijHTL4tZ0uudVojjzriPxM0Fo+oHwcj+a6CtnnXkdpPFcjYuiVxKVWkSczUaGFL9WVuJ9SXzc6zkNx1rlaesxZtHEz6N5rgAMNyhCKopmpKy4cVTXc//KW44WSpEizj9lSm2VhIQmD76U6XjGUEfwZkbCPrTivKkbAR9HJq0gZ+fr9bh0huf/JRZ9p5oNgmTZTWt7KzpRo5VA9ZClg8Ra/uPTK7VtDK0pbJA/eBIw42oqTPidYgeDT7Sq4IBXUG2sjmN2qc+p61kc/7luFeFUTDQB9QgYHqcXomVE3bMYeG1bEnqTaw9qSEtBGLMqbJPh5jMF9TpkBToROWymCHJMWc1jnyQIJ7/qIdUrC8i0INhbf3lf/wXD5bJDCxPEL8G3gBMxI6VhoE07/Jxs/h0Qznq0/2TFcKYYLZYJKWo3TmiSkLDWlaSZ/8Q7k8uo8VUnEumxsONsxCtvJ7/8ArCN18t4H/xsaqFRW56+N/nt6muUe8X0xAhTgXLjlzu+tysvHT5UxopKPalhkGF/PP4sD16AX4J0YF6pASFnnJUhd6vqdao9nYavkv4aVteUi4RWtiNL+pevuFlQcv6SNkd0PGEW3aRRQt4+Vd/qL/o9DqU5OPAaqfBj570y2QCO0MZ1OURP9GtTD7+DgQkKHneryZFnHCiNDZPf1kvkI/S3oN96ps5elKgazrI6j4mWYZp1y+Evo0v19Cj5s1d8SbzaI8mGGtRyLnSMSePSXVTkUsvxa0BlQzyr2P4Vi4NvXI5jwjtHXONOH3WyWc3iZR4coI58Ax9yzDwFvCSK4XvUSuO6RrGBWUsLLtkfMO6Ur5DlToQKdYIGSCKmYFufQ26SBon5YqpOqJaGbravm2JrwXxMe2uf/m3/8x11PWJSn5OebxVO1B/BZT5v7+4uMcL0C6x4eF/QFA05mi3JiUutms8U+T2kqhPpk8btWcgErXOXtdP1LjRPP0NQYZQsp3R0BFLhJV7i3egrtu/hXOsdnNR67RAfZ2K2DzRVGEfQ42c6jFEW2F0MZyOXdkp091ijgpbLcmNXrG0cty4C5FNm0C5HAZEG5md5hZcdbEoZl/n162MVy6sPrHhGI+/Ldmcb1H5KCVmNg8880LqUe4bGUF6j3z+1ly6DlNEEgnuO2X+8t//J6qxXy8WBcK2LqLpVbpw5knST/Bk6fadZUUKLMQTAsfBhXwBYlQoCrvEg9WsLp5pkfK14pabKxBuu+QEG+QFMknxTHgBNk7EATlKXlFrqrFn6Iqam6tkkeANoHZfqfTQ8bEU9ywUkXyFmzZeJiYT/qTXvrv77bvf/w4mH16WXnxESCbNTfn4cF+P+Xa7Rjevmgq/G+60RA0VF6Kz8+rLr1Zt2aXGPkWV6VOtU7gXFc019mkWcULhS2uzw6oBtQmSlWo04RYj1DVTV/q9URwEPw+Mt3pAB5q3+lp8ovWl3+sPZSE00BjnOijOJ6SIUMAiT38ow6OzR3tBPYtDAQW6wU1TYmF3VYldVTa7ioC3W80HslQs26HX+DwOA1qmQ8CpQxJBr8fsKO0STEC/W/dnAcNQCbgX4hNIMmKBB8YuU8NXQ4w4pAsyE84UDAy8GI1cmCgh33yVonIjviJKExOn",
  "E1q+gvGPO5cjkHGb6nM005yTPSf0Jsvpcu7BiSxS1XyWK01b0fR+XMwtdYDw97dTRdwz1Yqb5tGB5njnxJvfgfUeaa8YM53SF8Ewe1SKL7TA2D/KK/HQCoA8PHZjHqhUbNgwWQuxhbKSwbs/dUth9GmIknJ1zE+CH/CHS+X7BbkGZcD4Akbihvefdd71Fd3F3YbnRbeRZ8oGkIqWn4dlmIXFmZ3nlpwi8iFMyOUwfzAcouWidociQ3186B/663YKAWCz+eOkdEBBEmmxDJuychJXwzxcPsJnse9DmIFLgoQQxS0LVrTZF246Kb8EcQYKiIO7A+D/2jPNpPAQGo05k8ROLYOjxLTz2Z7v5J5R0lmtYRukg4vW7BKnw3qFE35ZgXltVqpb3LezPzc0n9rNf9nSetZonbJhnPZpCFYbt8a/JnlTLxQQeZiu+8r4zFi2TBNZwPcta+AV0K2GnestydTmdwnklg2Hq4VL2THesFg124SGBgbxiSVqmCFw+Zd//d9+EMJ3vk9nSbGseo7jTLmHwy/294XcVIuQ+yIJ3FItZrVg193VmR8qbAEnwU7XucfaPXcVzocPdNZegVl7sUYYCCnNTaou+YxTxj8zp9Pm6aPe/O7u+u5uhvBJ2enybHgLa2owD6vBNWVkzVbBykHfay0UsTSFer1IjtN6q+IIrcPIxKurX9i/GGqCl7lIF7Oe35iYtHXA7ESooNBLQZ6GtCexA1Am7cjXOLuvNIJE46VvV26BrRsTaNbZtikXL8cWOLaXtigX8bhNtQirYcK++0vMMfV9xHNyaiwEUCbrXy6K5TwIkIUjVZpThng/d3dykpC1t1JGRMXirtRlq5YKoTwp4huY01ZuKyonyRS6v0yu0Eej2HmjskqnViYbMuWmUsmg0tFQAUHJOI3m1NCvo7xKtfdHfCDsFXBqaim0xaqKGNZwvUUWyC8cYlkF6BlTZClAv1Bfp2gxSNUV/FMK7g3BTDHuHddd0FyiWUTZwqA4gS4kKeoINHyJuRFaiRd0CHRweH/51//F/09/nbDfEaVwoIsr/gYcwA1QIiPRL1uKJt+JSIcPnhdCBmtoYE29aAezxScyWqzdLxr+axJ14sGmdD1nouGer4E7Ug5gyhazhsEWneFPDlc4hCmnNdGxL74+WHmmINs+8XgFU5e9NObw4Qm0IetDZ47XC0DurWCyRi364ysZG+uAXmJyZI3aaFGSKDUtFcL4THhqWVXL+pTwvlKIlJlVNIpnlcuxxRnUitxtHMQvjReTOghXjn6IapaLAFBs6SNpHKyaTMSiM5LNUGti/LFWuVpzxzf8G3w/C9GOa0SzLY/bXmIsru8J1qnIM6WRNS6YTagesPlpCcgT2en/h96mBmj/PH7h6mgCzZr1p2keU2Cu9Ldoi6Qkjc1QMYpwkpoIyRJL8tAHKmlj3pzzjP1jSTiuI39v79+p+2QuWSXgKolsQ3xTe7sf9TIHJmrk71wO/UdJjpGP77/79gQXVw4CtXYdAr4FWuVjEVRXSTLyCGVGiQhR7bxMYD6QYqkVJ6sgEmY1paSioyAe7h/Fv1LoSUfxo+GXQQPoyNIW9vg1uisQCnGqxWH86Ev0nVhMx7cwLUAlrV+k6pd60AAofcV08OAgnJWXA83+sUIm5MDKo51jHu2yL+2pN0ZF9FzptyxjEJZ65Z8JxtdVeXYeRsHRNeia15ZCMu8X09E5Xk10FUk8ag84YRT2+DlXQBJRhYo14aumZQkGrHG6rhNIr2jmsteEXdGmAdcNzXHcwVpSPjQt3qFA1qGvVoHFj5FSJ/xYiTEaghc6sOJ1dW5VJOG5JZIWaBcIie/5lhC6FI/4y7/9Vw3sfz447+5fjGVLj3D8VZD6Vyt7oqPLUachgLAByyKq4bc5BOVqHaSMx0uk4ERTkfWpTLDERBVQpLXNg2Q7MRZCkyCENyocuWWyCga+7L5g/Ouq6EJXRZ+v8QSVXIz6fe/8vaUzbvcoWxVmlVJy",
  "ND3ylylHlz7vOOdYkaVzVRSnDK7FN8i+WFibb9+zKirw+a1ZLv3zWr1uExzhtVGJ6Z1aUV+wDyzQl+05Txt5K7s30SL/d60mdTdRt4CUPbXLIRYBiYzH+YAGcs2uB9kJC7DDru8sMptbNvG17AyzZJFOy4i3hrbSM1vU09t0CHoQ4Wkc4lAN5g33Oh42BFqgdyyJhvSiNwMLMolP2HwObuHb9/XeSmOFH99hJ0ZZsqg8+lfGVSJh2pKSmTuzqznFq8yWFcm1gbmuXeLifP/GrA+1LljZgOPsvqagTgNORNuSuu49ZAi8KaZWEt4w8ixeauuS3ekUgP0YwaLvK5VDVdpdu+QE1v3KCbqSoj6t5KJ262OJH/UDiOf7FvJZMFqkyK2RrZqOqS5gRdNYL2BxTihnyrnlTPFRBAq3lm1ti//kPMAPyLojQjB52YOzdvpqBigrJ097FtuBNbJuYA2r0/Bdt+oz+yNU/7V9DDbI1KVd39Pdybj0YHao4jvljxzQNmNv+DxN5GsLDGQVzUAWdQBWRTadTTqFbl0mHBYTLOeOz+nnz1FzKtz0XrVtrlqZo4mEYG5EaKjK53Qqb02ck+dK0kCnmEJr5SKYpAMnGyO0rym5Kh+FhrWrGl4+TFfwegdPdaw/kERtkCZvl8qsBVHC+7vMZZzIkjWJMqsv6WX4bVZewJpYP1+JmnnaldC1Ocif9qNqY2w/7d9cfXQj+l2WdmoZ2G6kZpM9WirADHY4WB2nxnIbq3BdvN8k4k9MQm8XLuQ2k/jrZyvPMGhepFlSzwb6Po+XV6LRWTNKeQLhLspVxlv7qin8g6xlmFp2BUcfkxdhKyqXeAvZ1MQmFMK8uryESUwBWDUfdTBV+pH9mZrZEGedEtqBRVgYCueRedlWkBelmakJ9mFZVunFx13haSMn5S7Txx5vWyOQ/ASz8i//5z+ixsD9Rj1hp8i5WtrV4tjFnzCzVs0ezu7jkRkft8K34EnzEvwXFmHPYS/vfyhBP4jm8yxlN8IeHkBNdnviFcLb+KeIkwqNZKd6UZ2pA7qOrgE/rc7u7jD3xSg9qxq2dxN2lPI3nMiH7gLTgSPbStB1DxFvOlYuPOhJfRMBad2/eZdQBI7tu14lJIu2tNVUjmgRv0k+Lci2LunFQjNdlO4W3wIweotC9NvYwhRdlCumDvlM7zSfmuMjfURttKsFIFYHvt4GwWpcRpkvSo8+LOywdW1nuzoU/SW4urb8EB1g7fggaKpYVG6ufEkYXS+yYtw7raVx5SGibYWPg7PwFpfcwG8sKEx3GsbFhBhG+pNFElXJ12yr9PwIDKGMKcG+/+61nOU8Z/i7V8K9/bi4yXGGDM/NbN8VKbv7+e2voddoLZ+HqIZBD/Qacw3bBvutmFpt82OD8Gny5NNSrUicWB5J0++qk3XqE15anu6fUamcZmVDA7SkUSmH1K/zaFEmEiVkvk2k16B3uzUAKFjhWkvloXTmtyrShltETbyyrFSxOgWUImyBsFTw8kGJmLiOD3To+83I5jeLXnBLxSEXvd8tEU29Rzif70BaQLdh5PLbKgEpNZv8iBXyP5Z5Ufw5wVDmfoAJzpjhf9ODP0FjxpTe7huThEipA1X/RD2x0rS4PyW9ABE4iosLX6hU4bYnB/go/Ze5/0jhKTgkcoaPNeLPqr1V2fFWoX+gEs9uV1E38ZiwQ3XY0oXQt8irdgYEMbjXFgJ0g4QqEKPIE+Hk4OBoBrsVJxo93t+3SBQPVzq7DKeNob1BReM3WJ46LWawmSYL0nAFEJ4ga0KPyu5DQ7aDc205W85syOIZTJllBrsRViimXjTPmFWHOU6JsJUcAzr13k7zsoAlRrNkeEA0hDBPqcCQ8rxUyKUT4dxRRZjn88kz/cGbIdLNTT8d/67Fl2QzdrXwTS2SnnvBT/UraL45i6fsWDyhZNia5fPoyS+/fHaYPNUSYmVP+X6B40ZGHa7hOvDkr601vH7xggmwKOxFtP511eX2",
  "6pDVa9bsUNbszk5NTmOWS39WwIa0O75ESi/qwsdPUTFAaTkt0V+nv+Kf8SvgC6alejm8YD/Er9OLHdutPQYlmEXGdQty7wCWRnB0k+aw2yA4E7FOvcZ6WLCNez5GmFjMo9YRRr0Ge9g/EaND5NDAHggNLMl4yxzHntqbwyR3i9LMLqRBmGoVcC4xNHZlzXxvAMPtK1Q4s+YNaA8v8pdJOQVlliDjWhhl1qjAknhAXD9EoAMqJgUDxctH9X9IVO4T8+RTTygVuC4Qlj80SeeevTz0XqbjrJimlOo5xsIF5CKgK5d5uZyjWqIvf74vTBmq9iheTrGKa6AKsuk57IKkoIB5O1gVHL9kRT1OrtMJldHY5EqO5QFbPYpc/fHjYhEni8G+Zq3d70TFI2Ku+S6Z6/g0+PEAKXVHOmORUxM9DYj3PkF51ZDFe7EapHEdoK5lyKjxUj/+0m9DooT/e/yYC9kTDoGXJsOU68haLKpaHmZ+iZZ9Tmh/WM+BuFiIpa8pevLATdCEb9XZnhsprswXXZEngiPaA7G5af/goe7bkxo6LAMhC/uRtsV3pGinIv/tGMEWMjKTeGMap1GpeCRaHq5IZrtoruyJ7g8ebgnM2bI7wVjB3mJWqt6aEfLVXl8mpr66HwwoPAFmvLVYd6BPysZOuM2r29yw890yuk5UmmenVX+uq4wFalC4ny5dW44YGFTyLmU+fiaLCK9SzEpHteNaD6/Cyt53qVPpAQ5DpD7a2LLde6G72i9zrsLPdy8zgNyvenmnOensBC0prfBxg/bvDzFPs9mFhvKvdDmoiENSE0tdqroKy4B3ZI54QBXpyKYCC9tAkl3qHxfDU7+ONmTDB9koRg4ajUK1OTM7/UWJu6vOQDgNk7PiwvvHKjCH0rDCY0kACgGux0hhRlYG0xChrUA/7+39C2N7DfY0t4KCB9WP/IcFZ2+iYUD7FQOD7exYGZ3/UPUSC2Xh7i5KxZZAJFUjBeXmgf8oVXqUdWilMVe43UvY4LUVqYAbGTvw5OJy1F/C1jjqn4pGyKf5mPAANChBzzSeYQSLAC4vr4qbmqTG9fEAzyU/zaH16Ay+FH/Dr1/9Gu3Qo5rG83npprdKh4XVEEYrRWjvf1yY5lPqlk/gkD/8OTnkD9s55NuRmi0OAyowmSZsA51I8TT98ZIo59WuUceywHpqX+Wdo10uCB8WgXzfZzRHOq0SyjSNFrt6NehLn4OVUmpKoFIMCiPvZxPTm4zYD0nGzBTVEkGowObqo3I0dzY7VBai6ZNnpX+89U5Ydw27ealUTCIqRu5sjevcxfgOY/9Yoyx5z61vtDe+yEkSMIAlr0wMxsIu6bjchfA6NkBdysp0U9Fy15WQWTnd1BI05Kj0LuUv0hcQ3y+IZOQvoFBtMTwu0F+MICFgL/Am9RmPxIZwPGbzcW47CiicRAi9BlqIFacf2Je8TEH6wxxI9TXFFKYf/0RhvtJDay2wLLlwukaFwjBZGONMmfjtYswTG5jUTn6uySCFi8oiH53/arxoSc31j59nVDdvzeGBZHjynVZClqQytn7Zw67232iHtM5oH6eZlA3wykNsAKyL05lllIXF9GRhNmrtbTVcY8fqfthKNyZKDVKwPvnmiacagbkKKvay9vVW5qTzDEsRieIe7HvWrgUHHKH8Y89vX0mqC/wan2C6BSsCvsmFYkXQ0yJOsXJxJtm97ndwbaChsIo1bJwtCVm4tfAwc0QsVmPMSR1xWhVZNA1h6ND1BlKa5g9Jt3baZkNhIGdbaJ3dlCkluvcUJIFjElm1WkzkJ8Nb42ze+JT3JJZBF+cvYBABpoyQwXKmMwqZ41/WzMA6BMB8uZgXSFjAGACHNpFXmqsytIN6ldubtOwTOKz39rcYwgax7o1xzeD2FHJQUpdqwp04V7x3xSSNMsEFlWQZUy36EXa83PsQxTdwDbwTUnz0W2h3tu2tf7ICWwQqKBbSlbXNNhMwVaC4V8zRuxshPMzaDsRc",
  "KdV7j9t6SfXCDu3EKuiqgqxyNvTiLLvf11qUUnoWYG1wtPazuNTWG4JRCyKIGDsbX9jFbAFDhZTJMC9wMmNApUE73qUR/N1y+V6RbNEYsevohlk83bcKXgd5yq6Uvhxz+Zq8j/bO3xYIhL19EIU0BIMklHU5yPvyS/EVwXSDg/gfOUKjAofov3KMUv6cvHeLnsiIYhYaMA+0RLYVQ80kuTWLpBgmYI3fqi0LYbHIBRDqrXegMbPgGMlmjZ1Vtx0qQnB3rYHveo+Do0bqUqtaFYKFNGLD6wLNrh7CT74amU2ZEOWxjM6h+UCzOL27K802DhrXp+BSIsYrOfToqRbUK8O7Dvwa4CvDba8E7+5Y36lYeCXVMU9mtEErSYYDCD2Wtuv7BH9ntkPqcKX0y0YiIRtFwWYCM80tFs0QRz+giKF6k4+S48Cv0xOUSoweucr5cQBvxdWWejezp57RADCRRawQg5yCnfKwzeDoUt+ND6EFCECCNEaHa5FfCtnv9NRMHkRJddQzxhfWGmao3NnmEF9AQyCnD088dQBPEl/VbBn5Z2fiZS3DrIkeGE0pub+04QPLVvjAbLVmN6C+tGd+gQ6hu7vCzPwyUDVzepfoRCO0+63pA1UmXqX8TOvM+paCxY40LHITc00avgfmXrUh9SXxqVrPZ3d3JIGij9xFeL+xQaySML33dkc69HSUUgkO4SmAA8WzqH3xY3mcydo3xQiY8XeNH4HFeOz1UQQ0/iM8zcew3khKGMS+QduqtGwrvJ82A3V7bCkI/bhPzeEtdBEK86Ax99eM4zOGfagZTTXddFBPEoT9VPW1bGhq1uDr4naGBl+t0TYVbl3L2EwNXq/2TfgwbV+2GMrlp1nBdVc/DXRXWyfMNYhKMh9kwutMocEVhKUiYakef1mcTMD0il9IYmXoqWGXE88rNqr5amMH655w+oCm7M5O2Wqnnt8nprHJUyPSqpiqFcGZnSIYZWPapNwJ47hqLC+ajYEYfY/9Vo8kND79Qcu3m8HB46g7QSdEbcERU1XF1wXdU+AFllOpfRFe8eCrx7qyaism8zWwwPtKThn4Kq3xenP8k+U52ji1/FYLFhY2ERsXljz/a3FhHSfY6KK9OtJED6D9wOjNoDZmdgWC2XmcQq+S67kyHQvWyouoTPZoW1+tIgR+cBRv5ZqIFWHjeUstVavTVF+nN5vxMZZTbWGiwT48Uit8z5tsKQA+wZznlW8Q/Vqt+acNUBl4O7JV9UrQeeq0cyD4e83Mf5mUCeZ0kVsab7W913Bc2bmaYucIVDkGiSIl2BOgfOzYt9+eeN+A5pdPkr6/WmcE45uer6HYThbwiOXfxwy2vDoFb6U1hkdX+Py9rGEaTFsGD3xLhrJOOPLVqtqhsdKLi1aVv1pvNcdtlMKwgm+X3YxuS2U1W4VwxEZ3ar7tLPDDucu5prnWlHm3h0rvHm96HQxr0Xy+KK6TQRbyYhjMZT8U27jf72ejW7aa57bVvELQPW0m44JlAyfFLprqKGfdWuLzYLJcLR2LTvyO6y6/T7nXkSW3i+lawZ07QriYYncGttzPi3vcnxMUTyORKY05qYp4krKkgmWEOZavfOFZu06Tm+dlPaWyaa/bsQ9MEmZCPzDbkQCHWH6Vr+aqnqGZbKg91E7oq79JwqS1HfPeEKl3XqFoV7a+tnkpgFBz41OwTgmeaFP2R0c06n2af4gsU/Y8TNtzV0fphvzTJBiwn6PjonFyiYxGiUoxy+PhqYpQV0VcgA37sRyeWhH5G4rIS+SaCbVhl3jyhYfM2pLtjhkJaBMmFP2iY4MH+yFK24HOnphhGkZSQ62iQLZ1TdJyDTLVW5csmpeA3FY8SgiuJLYwvE0iKoFOS29m/NGqgS+wAvGRyo3WxX6y7uKYPh3WHnOhuLM5BZVoDpteXknaex+Gd/HxHUHhFAvTdaguJiRq02JZysXv0jEopJdH6c5O+yCPE1jvCY2y67zSw9CJSDfLXX2BkAp/",
  "iftc1w2JbGY0PjVtg9GMjX99XTsLL4OexpfEUSzh2922KEEJG9g2u0mJOb+6Sstad1tBuYdsVRw8bXAg4/ab4mjF9lvV8ZLUdKoft31cTPBbv+I3y1mETrG3yzFnQTeueFlMaTK2nYP+EHwsRFZpnJyBFrNo3vXmhGL58mkI4qA27g+lk2Ly6x66VJmvfQEDeOorjuxX0QciBhoZruuwcq4Ud9/bBPZEkHzE+yWgZXDZXgzWwx3CPpVRupf2K1w3VS8OsKwk6qM6azHDP8jhDEx0+FejAx/sB8fDRFElx+GSinvgAkpETtBAgdHupb1lEGCpidtoHoRF53N6e/ECxN8d6CsefV4S31Ec2HnRu7sH+mPfnOz9pgDRDF+oj73SuvQb0I3SGUbBfGIGZSsOx24JFugD6CssUwVlVtHVvuN+8c9MnkyjX1OkVLdbDjRF8+1yPihD7GFQiiaL5GZQhBVMz2wgX8yGQTifVO6R0ZuouoIDSzDRMjm251zxy4P9/WAAshoU9gGWroRxNUhBW9EbwJVDuvEBtwPNHF1z6Xkgi+S/WOOAS6ycTWh5RUZcPXkGAiu1nLtcW7AHl3Z7Cd/BBordA5ILmY9O8IouZ6EELNCaoPzPNp+g/RxQQqN66uzuoSHaXgcKwzDTXz1ZITfX5SKaqYe13TOG1aozXh4rcJF1d5CT81hS12pP6PqchnsTx3Z0rnkTvffJIk6mUTUQJ1TSjzG/DS+DOWfBq5SxHGaMg5Dwu88HhoLRM6lTEvetpO01rvjJFBSi4rI21tPdcbTALcw4xGGPnFTHwy/3R/5V6g/kz0P4c5ZiRnVWWB48ziKTm1b/AQViqoQ+ExnQcU6s7ngzmL7zeR3lrIknR1+OLS7nGo8uUtCHDpjck69erCSDHa/Hpavv4BD7PCEZ0TYH1iTkY6aOQMxRcjtIBtXuHh4g4UD4diKsXcg6UDRbvx5WJhi1/vE635m7XE1//JbHf8d8UbR1OwTkNRWaUrWmnj9fecIbSK5jbBBVdEJI2uTd++ceXRhsAZvUXI6Ok080ctGXy3hIeTfDY8nKjDgLkzv/OBmpw2ZfS4JH6PPaf/zMHzg31WOlWewmomIHq9xWq4iWM1sJBU06jIvayDD7k+RmRnXVlGqGPlBiEaqYsJshMaC9IVl2IGaI8g3VPEN9FbbQjUppayIUa1ncCmpkz776StaDZod+9/u3JgGKq3b1c91k7BhtoLoZW8QOEsbISdP1WSrVydCQZevIrbHBCllWgZQ9m6ExQ/gzg2zFyb4pkxyoQXEb/aM+rbPfP0h+7OmpehGLvraxYih+qAdV0W/Wl4HXgw4LNC+1TbEqPWtoqc/uFfTu2kKsQj2hGj5mdmGmilPJtQfWXtixW1NQXJiN57yZeYtlleaeu8P1pW8wD4lVXtNLpgIfo8salYj1VwXLGhx5md1nlLgzhSfhbPOIhojzAEmHF+++9xuMhP9G/aVIFukSchVbzHGtoevtNZFPUCgQr7Up+lyZl95f5r0uKO9ujehr2SkYMeawI72ONEAMzrg7fGq2iy9bsDqycUbzCrqhbJ69jjIOPcsmvnbC4nW1LbFq2xIb39jxHR4PYsfHPO36mOdGJVjzQUaH2OKrSJPzlf4mceAK1Tc+F0gwmF2WrePY9Y3YvKWfjPyFVK11fLhRbbrG0tVvOjvAVoq2f9+2t8JwU8fLvK8Pe9ub2HOmbQWszS1pS5h4JjnxkgkibA5uJkhZPfmCIjh2KggiLieNVJBiKyZJUBvGfmf6RiOIiM+3nckNTMdGFLGmt/mPMu1sxsbU9kfpdZ/R2wRHCfFLqr1NGCL/nPTKYJAo8kh1OIl6ZUjaSBqXfd6VQ9jhQeaDfftgP4zi+DVl2fnitVgFA9F/EmwSP66PMqoPMioszbf1YATgiwp44j7i4Pepl/riU0YBmSd+0HSVo+ZxqzzglGndocjoXW3PMxs51gdbmdehXSC8KD7sgq5TT3rDFMZo",
  "iyioKFaUoK3fQyG2Uy41pRhjCi/vupI2Nk8xaZVIXIyW8bbx7ozSx9WYtT20bYcH1cTdVtEOUpsq/na2VMwgQxAk2KXTEgN5RPiKwgLx/q6wftPmMvbKpFwiQKDywljJ31ZlC/TI/MpkKXH6FY26o/zAZbt43UZw9o1o7Owh6GIaye0oI/KltDhiK/xYvxaauIdLlJ8U4w6PMgIz5ObLkpttsH2qaDPflEqc+fNbchTNQKIcPA6Vp+jRQbBS2Nkkbc5/ce7SyDXyIOoJO1t/hIwdLG2U5N98s/9CQB9r34HW7fhjDfd3k6VM+RzvVTWLwMUxM934o+3wQF+IYKmZApS/ewS4jVKlktXdEdk1WRpccNuXCa4iM+Xw+NTQh2AkpqxFWczZ1D7LtF048IaMgu9oMHidcamujGJQQ2kiYgt4DrqcaXFHi6WPf5FSfwDGypkV4sTp7BYLN4KcaQ+aU++gJPuD4VCgakwEFNsKAgGEMoblfThdtuBDacHJtKR7S8mvErID+AwrudvZTrrqcwsbJbNoiTUTvaw8oLGdxbiddeZkWzFeBlBwN6eEQKK+/+71uyRaTK7egiSflT1HSZBJ44/84PTgjB0kKod7ZCVvY3a3m76aD48fJHd3ucntSj4tcfvZ4YsVAqXxF1CclgI62gi1ThGizYIymcFMgo8XFKUsoliwhw/pexqzQfGdENw2rr5lBkJFZQf0KAc09DimGnofwDytkMCN6vqlLBQOF2NEeoBHXmH+l+QpKAY04s7kR0pO3LF3A6rO2E37blCZ/5V5zxV9n532LEc+IetZY0vYum58oVAktKabt2q65fqk59qsQSKcHBkl9KzJf/akZ+biyX/OpOdcgtNea75z3o8ot1HNTt9lKieTlPnlmxe+VT8H/nc8o33TEV0J1nl7iak8apA7+ZYyMTrY0/Hb7pOQPb1WY0urmAPMDJtpjBtplyLSttEDdvYy1w6M2tWMXv51454/XkVV+Xw+tw5pN5dGP49AsO6h4pb3byxMgR9e7l1inqKFMrC/F/rPHvvbuF74vW4ifJ1Il0TkYHzOQGBkKafHHb+UPxtfpK5zkoOpAc4459vfYIxahFCzCc5DrzcwT8hZFklmNchI+bvRgL6y0UY5TTPJ8Dt+lURXWWrf3sj4lhsazcxg2K4j8zXy59qW1D0NVuHjlynL+mnjU17AfSbvvtX74NHSWJdy3rEyPiXjvKMpSTjfkGSe15PMJZ0835hOnv+d8shjlUaeu2nkAoa049EGiCAI98ooj1VCeb5lQvlfl76NukVb+rZRKLZN4I6d/G2Cw7E13F7T9WKe0pW+nWu9N76g9MTAxCN6xCkKLb/vnXM7e7gdb5eOWap0zAyxzs03uLmIjY+4Vd4g9ps4qd/qWzjtu7S0vIcdDg94GqUTdGYQ1xfI3y4Fu5nl/Pe0D2UBHLfNcTEKH5LBwz3WMHiQ0ShrGjzGfnFmEqWQhpo3yU7HtatS9QqQ1FknP7Yd695B9I/dvFhnLtUpEErLdnCIEKzXLqaUKKRTViWpKzj6kID1RIi2t6SvD8qmEvWuii4uQOT+ociWeZVAZ4eSKKkque7ueuo+MRzgNnM51aZS0k793WN5p0ncaysm8noKYkFxbQlSUuCHelvQ5/xHvZa3nxsVUL1b8MjvU1BUNdH3j9RYYykOkpfEKvq5HB5/7C1ro8XD6fKEfja7mEGPFjs7MLjozxJEWa6RC4s+KV/6IKlvcFQpYPrETQRHLXWN2rP+Ns1aKh3c8lu2pHZ2HujffCk14BwZ4oBgXi0tzqskm/thIWhh7jFLEknA9vnBisHXyTS0pb1tJgp3ZEXlEwJ/Chu7YxN6PfFrTpMqnQpgdNBhKcKeKKYi7vMhPCxbeuwTQHTvlYUIMqH0AfxGla2LhvrbBeqLCdIL3KptwMEKwRhSFJAArrbwOM/mJH9rIvPaSEvSqxLXS7hRLq53fq2rZqD3saQbArHlXY6ccphr2GOe",
  "EkcovFL0zK4abpKl7fX/qSd57ZzOns3puTbCcwP9M8ON80ML8qcGSr1Xni/bmjgG/PDOgNN6voOTA+Ppj10nB8gdnNwcoA/WEXm0EXjCWxE8Xseo/UIpm9+DzMPsV3goOjiij0z2cWyARKh2nFDv+T33VPACCeUvMcyvPsB10fx2GS9xmcFqWaRz9L5Ukt26o6mBeelxLIEYFVRTQnZb0ftMLVIQKWXPknF6xfRDLALkPl6/NSQaqzCb3CGI3VNzHWB3kUJNOx/iQgl1BvykiuNWVoQ1EJ0lurRTQnxrwI6qXhaFh1ZRF3v5xA5ZpEhNnsOegarb4y/9oJ5w9xT9Iwhs2hUBSd3mhP0z7RNpRb21SZRNegf7+//B2/We7c9/CgzhmJY4zUf81IHe8lJNBBxIRMH0hQkF21IEJ0ZKNb/ALh1jBaVyvwZPmaKxFkZeCbFW6IHzFR4p4iMmoL1F9ENlBmv/kubdRd9YKqZZk34338S9251IgH1QLiZYac4DgTUH+N8H+EAaIlV6Dtp0NqBNQobMVK+DeoGKS9fIIwoE9V9ODnnf7TnC1h2NqsYUeHbIE4oeQUR9XQ/IcrdJvFgGo53OjrPw7MoF99GPH+/Ts53Evy5/ocENaNgi3cF3Xn8siJ8drrzf416PtQSOGF5T9sjqE8dK4V4JnkqF2pgYfDBOm2SgfruN7iiJ1Y2HVKeSRhEFfVXb2xH+d14yqOTaqKCDqSabJu8QdfTUlNBT0070VL2TtoRRODT7Ru3JXl8J1kDxsvQImcewg8BfIUpJU1NUXp35IKE15CrKPHM2nfBZrj6k1TFwo2XmJGbRm3M/2edQVphzcWWf4zVuvVDlnGYgagls6YuKhXVNwJBB+mSWWyeRDaXf7/OEvYXRG6jhwOHtCPUR00pHqE9VWqLZ17IVd8atKrQBqyaubOrgytb0sB+lUFEyXBH09wFnqyIYKtpirwhV0ee6CbDK6CRr26C+8VQti1nCQcSpffXOTqP+MRBWiWz65MtmxeKnR79mZHxxEbbfXuEXVsMunQ9fplajcHDI+KVrFb4nz7/UCaSvKBlSci0JxY2VvPW5TIh7TgEk9epWDuurKANNFQTRTis4HAWHqnRm7nmx8jjiC0f52g1IOdm0FSgnaQHKWZcd5eZIYW+O/RoX0+bqymq76srKcmlk6yt9ey3c1jBGo9nQf2Qi2NnUceTlQzU9x5z7TSlU2M0B2D61oK4hAyqtwK5aG3u8CoKjvCvE2uH4VVEuCY+hnpvDXB5tB/0ax/BhOKPruR6cK+gQiXfWYvA8Am0HFJErM590DrAQ+H1Aq4BbFhMjTirYRY88SgMRw4DPz1K8w6npdScOYVnieytf7ouIYFzV8YByAsppiXsVvMxAwZT8njS1chXeFvkJ4ZcPiKGiBzY8l+XrPgkUNKw54syZNxHYqxZSd+4koaMpm2Rl4omLKUE+CS1L5062vCu3ZtTg3r989oMYXD/s9U6j3T/v73519ijojQY/jO4+D/ZSVf7lgdqYgIh7ILUKOzsP8E8uICz/mFZXPT/f9YPRLdIsD/w5fg0IvngQhXP4Fy+GjYRP6nO/gxdcmReepi7OKX1AaHwYTw++APGGaiLsjWgdeqrmbkuHRpnhcBKOCBFRksopzheeLgIbgoo+zxKwCn1FYYuVfhES3xpsN/LOUTOMECmgbpwwAI3pRogKx6HcMWRP6noFQMNIqBHhbqRknCqSJ/l6NmwnEawdi2jHgje5N0JqE5UjwXfReqOYO+wBiqOPZaMu9Qv/+Av4gkWqLZXaBU/2fU/ZNcdP9tde+xVsQ1+tvwSueB/lMB7oSSu9nsCISLcE5jZtI20L0fk9s3rTYG+BOcrUoyli3ZM06YAmESZuPNQGPBqjZYi4q1U0W5paCP+esLPb+RD4XeCK4gbkJxi8ogyDKfZWTWpjYJB3WsHg7LFpkUCPz6KSUGcMtCFN9h1G/BXoDANGGOgO+ZuAkKr1jSDc",
  "Ol//hcgLWq+I/k1OJYcnqg0qYj0JlfZYahnS7rQ0WdrwWsWyMhsJJUurd3UF/vuS8/PofDOUs6XLM+xOY3Pz1xoUySWsuS5SZDAr0hAX/8DKu/tYaqOE8rQF3k+sGT3HMOqifivbC6MLktp2pIIlBbnSsLblSPUCdt1WHObIu9Zpjo+PaSbgsiZ2vUsLJUaj1K3LDnaj4E3MkabnQo39EsOKUVzk2UfbixFb/pAOVrctM4MdhQufOPGP30UwM83EdAuJ1uettObGjNDeHX5+2xKGPn8OJh6IgOVD+DedLmchARVNUfKQSMD6XoTSRl+qSSNPFxOwrn/x+W28OkcvqMnT6UD21522Ie0G0dyaMP9qOk3qLglN2iYkjdF1eknQ5XDNnJS9/s0CZuV75G6MlV9fNbeE5niH6WEEULBHkp+SCXQQSMW450+K+UdQIsCApimIiOIwNsZe3jLRs2Yqo6RwCxUckadUJJR6a+sS1Irvog8nL/5LioCxpsNjSiKViSt4LVEO4wluvq6HH/ZIRXxBt5cJBcMiRaDNrnOpRLI96Wk9jz9zjJNmtn4ti+OSK/UUJTY5c4QQe1NCuRIAY9Cap5wSSFJthA0xotwjBfeJhotQviqKbhveMyXuFbnYQvSk41LCxScro84otyu2C4ohtoIQTeXd3f7qh59efoEHtDhVjfOOPbW3a5/9cqKP6NpCtqZH55tIEifzJ18qjytWG64aYmUtTaOTuLO4Nm1VxTTJsTU1XcSUH5yvAUbAF2e+13jkv2Q1D77vVRKDSL2JFmWkP/W8mfWzFc14pnUFvUPohB4rlQe7xU1Yh6matgiVbQRKqi1/bLZOYdgpMyy3A/bsPV5nEmEiApoO9Llgm4yM1te0StCqQaLyPtmqrtTY8x+Z18fXMHrDy69ff/3+a1+zpVSYY1A1cgzM97E1o2HMUbphyBtdcG+WFZmuvx+XyeIaKwBMegUTvyp6Sa8/m7Ktw3XyOzuT3kPl9x36N5F/9pBIwx4Y92smvWfsTrfF6bU3BsOWAkni6lKIOUra//gjdcd7suCPoq2r51s3dfiCikjN9eu58ip9Emswsy9WdpWxVnJE9mtRx0fZ0B14czXYLSartlf7rtSoVe3Xuq4tCSzv6J67u+ooH4Gpjwl8Ya6DhMEA5sIL8w6U/VAluG28EGUNp6GmOVbw9bXRss2G/gW8IzpoPfyVif8M54Ry2l/cxIQwVp8QfNTMCOtT2KEkQ50i89ZGH+HDLVPC6MnH7a6OzgHgV3VGADo3xc5Vex4mPPQLXjw9/Smo04e3k6s0ixEhDYstwdSoYI6yivDz4KjRyKPDR4DUkgA1rfapYRNmJ6bOVLWgOXFXZL5gHsZFOsTMrjq6xrvS9nwZ99H+yvs2vygo67SpEyGmm357nlL4zn0aJ/x47AkEQ3zylc+Pr8iGqoYW8uUy3/v8NsI0S5wm5y1UsBcBKj2brRmc5obWjHSLCyU/gw0F5F2Zuy/prTA+CLfcFItYBD6uLOVWYh4C5ShXLN2yps+x2BJVkWRBOV+6nk4fpailPoziG+mNQfRHFRPYIcCXYKP4abz77UtYzOdhOexdhDcUEbCFHXb2bplM1ApBDeJmVVP06KIZOhWPKez7ePt/20AaqDksFPeu0jhOctIfL4KaHrUtrSa1dmV4Na/UJ7C+fniwogrYXCvMRDFjdCKaaNlw/6h70uATxAhtHAZVDqwueCx9CijRiyVl0T9fgFLVe3xI4b6sx73O2fWmInIbFld6zKTDt1hH+RSVa10VjZnxsJt9Bz0DFnufLIrf0HbF3YSGB+OqO9MxWCGcCJVNxelFURWh0pxCxS+lrZV3YIVEc/S04c7HzBykNvc95QRlfR6jyYuUcVXZe/tE+YnxJDse+TS+5xHBFKOFK0rN3liqUUPYWEH6UKKR0bNExycdq+7ra7AYIsMv9xN/ezSZFNAjRKbwuH0MptdcIk3OQrasLsSy4pndnzrlMp/f",
  "XoBBCyZMNSrh5HWYPXoUDPb+hdwBo8EPez/s7TGSHpwMCKPExiXBgxttdC8HXegCJJyqksG7VgxJov9Yn7evQbrQm96UhnLa6PbTIitmEg5Cl7pdRPRw1YCurjDFJNF2aXPB0WnuWb5SOlZ3nt3DlQSK904Hw7O94HT/LFhhwUbZPCdYUgfqwwfI+8lluzgQuq7Dab6lu1abcK037BfsNnuPuIbVcu7BWpohzSsIsSyawfxXeL1fVeiqZzo4tOv7Le7dezp519aVcN78e3yperkHYUEYeYtqkbKILrSqcgMK43lf7SunZlu50BrH1co/O0dkrcvha7xPtUpbDGxSfRGmr0N9CrcL68yD16ujixbFaQ6Dg6h5xQ3oH9j26/a0fJxE1Vu++CSawxac9OBSPvCt9kGtLnugCa2w0FrOLedIvMu/J4jRjjBU0GOVPkaNwcGqWE6uyBzxx9ly4Z/pvnqNk7jx7q9DVC3hgQdYXt32cdQiBQTp25qfFt6i2pFeg751sOLXJtdY6E/AlId/0br6qULkZfgrXkSX0prkw/FfZ/agps33ADVieHzTeHhgMtnpPqPVVcXlZZawYrdLfRFeILEBxewL7GEzsWic3Xl1oQfdvpDnSteV0Ifhkh6gNWE+NYp7wQDG/n06S4plRZZugX0eHu5D83O+B7rymn51Xzkb2lMehXzysYVE+Kh3Q8UEoI5V5YSqO+/uSM+sold4x0V/Ui0y+Ak2EszKq/Sigj8QVO4JjMsh/O8pjo8NLncTdDcBE5Uuh8F2b0HnwkVzxuCntvhPRpYDxfdbnCbv6FvKqwKp/Nh1Eqe2K5LViNRYA+KRWB2tsXswkWKcgrD+yLTkfrgMwps0h/XccjVPpfmaKy7gUdAX12uNLRg4lhczNHs2XInrf6bNo/Hwq/2jSZZEi29x8cPk7V2ksHjTIUwcfYi6bby7K+vjYigY7iDZOQ/+AtFybbOxjys1ArO3p6mvvSuYTBe2k2Q4Dse/IuwdOIWFQ8EqPEieBBbaLDqwG2+nn7RIZsV1co8haL2hPgqtF7UMROt1XWPRdbEejg4/Fps83Z0rnXeDsEVwOKcoQ7CVMb/62ZDQp7hK0HxPdnbAsk4sugE8gwDUNft7hll8JryYDHs2pTKuNsssZt5kTtyj8i7yXpoiVVqymHCSwgY4X87fwcKuYbLX7W9EkwITnICPqo5SR0xprInPW9gFbjnn81zMkCcr4Z/DRkXZXknlD73YeSgm+eD8O4b4N8TeFrltb6zyKjAC8Pktgs8Yw2EVgM2BRoCWRxglwYqjyxF7LNBmWLAxRKy7VzVbqH8eFtOB/5rISy2pxjrAwP9dlFcpemMr2POph2Us05jW5ZewZ2j3ih7HsZNBdI5gDOKui/rlcoZaGe4p6JyI+iDHJ4uUki7MQZV1REfOw2qIKcWSfPTD6Q/lL+fM8wu/BvC/3um//HB29ij44WwvDWhKSFrl3V1S27nCfLgHVtVNVN3NlqAzz6Kru3kCC3G+jPK7+RJ0ZjFTKnTv7aV4bX43gU5fLu5Q9a2SaKYvGfncmD9QV8JwpdRO5LQjz+xuh28HvZ0v8VUGFWb4q5Ojh67HYRkf7nvpVDkFvoBp9y1dqTmrc14K9Iqtd0fq7q9ePsVJi1fqu9tumMzV457BDSf0suaB2zneP5tdgFyQQqlTSiuRAT3cJ88w7BxRH1YHTFGcNPzL8rJx5k2wxmOufaid+TpvhSp6geyX7RlL+qUaaUvqu9v6wuup4Q26spB4lOxxe8XpZKkMX/ttPDz2gMltkYxbI3nJ+vor0NUw+YlKlVRlKGf/TJMJW7fPqaM1QnfftsMeBj+zO5gzVNp3E/L5gpTBxEGYLDAfkr4eDfqL50QLvYa6Sqr31JVS33l+KuOOdnS6OvvF+SP3Cguy4wd9LcmXX/5w9kM+2ktDYudDZam2f/2pmYXelSQeDa2c8iHllGNwfdRMSx+0pqpLsv318PhaktXr2e6y",
  "14knot5Pn5KiDmI45TT1WIh2KWHeegdJmAdpxj8Gyen+GVWrgdhNeJu2Lq+Q5AT5BMohQX+5rYw+MZ38bHC6PqXcf8SwOmdnYTYs+SN6p9eYV35N5VQqFT8Ymd9EfIDvWgx71+GsmZd9rvKy4+Hnt9ernRn8ZwZ7F2Zlg1X4M+bsM2CHLrpzkJ1hZrZm8ttgQo2Efg1PDFsvwuY1a9T4VQ/3hS0AfVbXVh2alZ10LcWJ8EQ1zDSuzeI0mL30EQEHKa71262rWNOILRuLEaSs8hQGq6ti4NquGMChzxoVA7MtKgY21w2A0d7G1bQcLTdUE8TbVRPEndUEtNrsIF/Ro+EIr63KgUDJKRxglVouf+HNZDENr/Hma10cTXl67p/W2lUrd8A1B4YkrlaWkBHoK1+rTEKQvfPgaN5dpXDdVqWAq5okzWx4zfn1SkiOwVTqjfvoQ7rMk0QkKMvFnZ1x/3JRLOe40cSE7eo8+RPqHK7/HeocCFlNIuAo4hzsMFXsEFJmebLgBFzKV2Eo1jilO6fM1FiqdHXOXrcKJOzSCAwGZvDhaX7Z1ylCM+P37gY6F5F8gst+pqku6m9io2veu8DiWhVYnNKcOBtc/01KLK51icV1cDt3SiyudabBm3J4uwpfl4oU4gGYw2/K0wj21B79dwgGaDmbgP1JdQ17ZTF34r917rwgfEuMTc7UhJsO94UehTrObHwIEsm8dQuUHgiNzpHIDdQq+g5Dr2Id2kCxYj3OoVnpnMFkCsL6QyT2SJDYrWZATBzs76uUtWkxo/wMxoZys9U4/txthjjFK9jvbII5mzmMPVaLTj/sEg9Yf8qcRSxgpx/OLFZL6vizwBK5EQEz6zQEPD/0D3yYAj1zePpBbGpkoNvZETqWnZ2on5Yn7LFJYvpzfU7QWzDGA8p4ur9uXldfP6/V0dQypPiX+PZSG9aiYhhv/FI/TEFSw9ROt0hvadWIuJm2+OWhASd/iMqo81A44GwYB6YSjjcL7H74Onp7UJwe5Bhw43wfR0X2bJI4368VCK3HzZDVtuedYKY6zR1yTHdrXPdDcIavhSWDs4mpp0sU+42syvu1hQUxFKqrNWbpL5/fwjTLdZUQgcGpviMlq0b7XNY51mJa2mrPNdRgtJOUrgyjrA0M94KwYF+RysUt7Vxcbw0Bk+am6sfj93yLSiwpUL6UNruZlZ8hj6tTyeO1+Jkxyly3XIbeGC6AC/kbR6xECCnCOiiOYr6Q1HRGpJPDyUQh/ZsmbaQO6v1JlP8RAxlIZY6XvF0U85EP5zFrYZwhxuZea1KzfUigLmLTq7KLxyB0i3mmTEekt4tBacVw9Rag2o0c6NNaeyPfgBtgTrM+zdp16PmY2wxKrXkqg9HuSwq0OUEXntUrz6UhybN2gbqtj2SNYGfngXTz+iRifM8aXqk0yI6j7owD7iQqAtOdNAetAjQnRoY3yQYMba+SC2r4i2rQR26ZIs9BhNOuz6C22hKngqxF4RRIaY+w6NXMEGoqDXK3153ATQ4maM2SI4zEJHocr/jj85VlTNlMEySUGJagsyAarpZ2+kZk2HcwPwWIkGFp78Mo7oYoPG2iZFyH7c9jq6eOy5YNjfA7beCIw5ng7AjB33gdDh/suxzXStFzXmwBWh9HkzuCDnH5bTzI+vifECkh8bcse0aPKzUuBf75BzTG5Br6HaLlCU1EGL2gbZ6DzuedKg4pgCv/zOtrzfLcdFEBpqCzS27XmNtCDBZ9lXiFqypZUID6o4YPzPfZfXvQWvDC0XSzLFrGdhuYQ7WZbRzuMEZNhJYa1cm1jjcq9vAy68a34PHlQFIsBjYC84F0hZPySyA13luLlckvphaUhh5j6cwlYmosmz0lJsp1PPwmOfomGSpVEDUl0Klur2P5FSYj2KV2dj5POfZjcX9eotNzmukeS7pcXZfLNE4aqp22njfjkh189RQB29G5teS8O/zl9V4moLrAwHgopQSTTPSW01PfgTRDiLAe",
  "KTqCtIdwiQhni6axYiwbHw9YGVKMKBoXRxnNjNFERFEUOaMKGr5FACT73kuwI8giVa1YafOSuwfPhH0krRCQQIHDg/UekH6z49lEwlL9PY0W1ZLLu8fomEZnvc587BOUxnqGNWT049cRCjMkOmtlYsNeeF5nrHQIm/iQoU0SXwGtI7t5VyNmMGKHBSYUMhjKn8wvy2V+GXpvo3ISCQ2Mpw4L0lqoa9kZJS7UqyCkMCf37x6loPXxpUviUmbCBAFrQ+w2TuXkTqXXtrrQYsuzHarQgVguYbtY30UfuUR/TJiO0l79qpcCtI39ahw1rjsG7mn6QbC7tM8k6DvYLN6jTf7wvjONVNEGhrhlBfS93vto7L0vvJcFdoqqyhYkSo5ZxzDN58uyH1j904mqYFVjmFnQWZ5w3DdlRN2VJdChPS50ywqQGoHMAKdqDQ5lOCnSP8MTMFWXy5Xgm9Tz11d2H9ujj0n/KjL/nDN93un8XBWet7o2tILwjJEoXjdQj/PJ0kTc5sV8F6wt7OOBlU/Pk5I7gFiZQCiOi4wm9hVCfpJ+SAs+wpRgJxOYMpX63ruOBOKutOHa5z7/gHVbzDQBn/sKWpstTZV+soBvm6QjWPFT5oWybxCZVS1hjXuMUQuf4s6+WZJ/5J7bmzH4sktWIUMF63UGyjLmVj9XTVvvSlGgWqASXve1FcnU421HxMcCGKdOOgHv+slacBtOE2K3SAyJF8LKt+izKI4cMm8Wf4YTX65Nr0PmkmWMA+83b6HvEJSyKjDR7blKN4MOiT4QRjVDh9BUChkD/UOSpyVOF+m1RXGBgV0RRtbDGkQnCuQ49E+irDDsJnuK22SmLm6ynBzVRzTNP1CCPH9yC5uKO3hfP8F1Nc/SP1s7Lx/gEWDp9a4oU0K4BmkptNHzokRvc4jePxTnsAjQIIMtJZ3KuqN7YTeJYf7Ae0J3weopQ/uVg74Bk6rC/Aw0tporlfSU3bJKaoUROUWVHh3YSe/kmahWGgjAzSJnAMZ6pKgl2bod6WsLtKlku/hQ0gCufVmyZgfK8W01rO7uzj/bY4mPeVArYu1jetQdQxz1V+GaheUwHVFI4u4uCTOK+CY/U7RXNXUBY5xPEoXYlpbf8AFqPFlShYdu/gWIvNfRvCAkZXVym+hxeYZR4EwFjucYXpwTo8woH2QcJnZr4btiv4cHG1TeDiXEjuqWLQHdzqBoJjN/Hl63BUUPD9BUm9thUfywohEWvb4XkNrhQSMgaoUrDw/cKuQ59OY6ADSsJVthdH1uhTAPDyTUbiBBJIgJz4bW0e1btMcaY+ukmgbKCT5vnfNx0qRU+OSlMf0TYf5hjHSO6fs9/8cfiZo5lA9VL7Uz/dPwPAjjemEhTPpdtH/iQ7L8qK7p99dg4oEYG8aWOfrHtDe3AlZxPWCFqyfLPt7WmsCg08qp51sOCY2xnLrJKHOMs8674qzzRpw1/uvirOmnxFlxxf3McdbyfiHW+0dVl/eNqi4/OapKAqklqgrHMckg1XHV5GyQ3jOmym24UVU+Vo+rpoEFR3flkrf3ZylY4pwbersyoYQ2ATu/PHy8Cev84MuVYQh/CyrG5SJ59w+vuzmwon4x7eC04lNgEF8tx2Cswkn4PQcjtPRbOa7kjvNfzWv4W6BHfSRwVKw4qJAAVJDc0HkBcp9soNDwwoUWXlbI+AxiYDHKGOqL6BgHCwEDodZ30gyO+tdImM7ptiZWAn1drrxZqTVjPITREA7AoPAlejnLT+3VPkWtG6JF+ACTEDT2ipCU2FCYJt5JVizjiyxaJN6rP2graRLFJPSOvFRTjyszJlkgKmPz0Q7nE4GNNTbBLyWzyh7Y+S7Jo3oEO+GowMH+/uDpPkex21nKur5ZN3HObjnvDc5c+BqC6INvRbvKE3BvpGdK+pNiniYxorXQRcH54Lz1Ju2BUuV1A6/ldrSOyDI8p0h6nC6qj6NzHk2kJ36+L6qFPiv3zYTfScOHLNH/IkJjrooI",
  "NxTrCvERGZ2VWhIDmW+wtRQLgVcfL47/KLObJ4f+OrCsiKXYnSI9NTdgPp8kCAxEczqWRRx6F+kiucGBAN2u8p4ePnnMXqF3VGDp/Qo37+OXz98/f/H83dc/wq79qz06pIrX29AQ7RQ5WLOIY8mD+3BL+gOGY56jUGIJlvjHr6P8w7JC627Go+xuQ+pRaugebsLd4eZh3oOqL5A7PHR6OlRLMNBqm91WjWKOhCqy3odN5n0Cixe+f2q9tKPh1Q2OKbqJTWKskwY7orzVkSSuojbWSI69u3twKpZCqNV8qxKMUsa7QZ2pNoSzEenKmmpmoZFKFmcT1FlnVTBK09dgHaHihxloWOPSJ+aTjzfFYnp4CBaX8Iaz3HmPnfgY8xfQsOtHcySHOcG8jF5iJ7al7YltoL5u8cIwUehmMO2SMALTTiMFa2zt1MWQ+CMcaOCDXagiHMzsiIawx5r3q4aw2eBbvQNLGvk0QIP9tkpmYOBNfkSlMSoRUhUBf4a3/j/u/gEO7T4v/UGleU00/gq/7EWC7+XvRXP0CfnhLfRuDP0Kll458EuwFneLRUpGLBrGINAG0YoRQUytz+H+gdLn36d6bqnOTPofyiLvqXzoYhpUVxiyR5X9a5RDiKkl8ujXEVKBzFDLwyo2nE/DNNSdX5J6v7NzBcp3sfioUsXfVQhVQVxRSHMKI+ZmEzk9iKeytv7Lk58q6T3nGi4Sq10W9tw5fHfnGklDxInGObHxVatAD80LBJH8toB//oz/ZAv4Z47//DP+g9VZ4Sv8BapdSNS/EuHwJZcJKek/7+vDw8oCoxY4pTy6FpK6ywh9hP7Zw+Ao39mp+jhWqPYqewGRdfpUOOWHOXxIvpkJx97V+U6qs3dbNigVq1oBqCwS0Da/77Tex0VRuSolHtkFhazQJu78mDc5C3Rl3o5MuOcfnxRj9sYa5MHz1aqz9BMHV1UwfhOEuFhXAcztX/x/UCQDCrEcDAA="
].join(""),
  gi = [
    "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",
  ].join(""),
  Wn = [].join(""),
  Hn = [
    "H4sIAAAAAAACA8S9224kSZoeeM+nMLDRHI9IZ0RmMrMOTlT3RJJZlSySmTEZzCrVLBZFi3BjhNE93EN+YDYbdVFXrRXmYrBqreZmgQUEqYEFdKHGXpQkzFXpTfIFZh9h9Z/MzD2C1dWakXZ60J2M8HA3t8N//P7v/4Wa6iJtdaGmZq1rXSx1ob4289o2Rl2ezdRlq9c61yt1YqtFblTUFk2bqY1Zt7ke7MmvbWFVaps2t7WiKyZFqtW9LpZqbvJ2rTamKvRKrc163upGvadnjNRZ1jZW5bpYZnqlUrN2f8Rqbqq2ahtdjPauykbn6r3OmlZlttKH8F/q2fMP3//+o8dqbQrbqFQXqjbrVhf3Wi0r3dh6tPcr9dbC7eriXsdKp1odqcasN7qh0elMFzRY3bRVsvcr9WSkXpeNLYtELsSbqlQ3WqV2oRvdqKhuU72C+8WqscVyqXN8N1NZtZ+1xcLuq8zIaw5gHE9H6ouyXOZGneRlmyaqbjf6XquywlmytVbDS123mUoNrgNdPYzxxfhOdN3aFPd2vdGFurG5gQedVvbOqNpUjXZzfKvT9zpXqVUnOjdFqisYxtGInn+T68q4V5Tb7/PL7KtoVdbwxwAfz5f5B9Oc4JuON7qu35dVKgPXa1iyX+39Sv11Wa5hGWt7oxtVbmpbFjpXkaz3R4PR3i9+oc5qqzY6M83eofrc5iZRn7fFsrbFvd47VNeprZvx+7LKTDW6ra8TNdNNe1jrpoWVxinAtdyYKm9pMWG8JoeZ8S87gufAL2qTt1W7cpsQnjGdvD59N3k9WqfXiQq2NX5ZV4vxdayuN+08t4vxdaLOy9SouoUFlzORmjuTlxtTwY5IdcbDSW1tiqZdDdydFmVxY5f0Jqf6ptGVOjvF7TXXteHNR2+U2o3OtPUj/cUv1DfwBW2/GvZPbfUGNnFq+ad7h2oGX6xNoddzvVLP/M3numpVhFs512vNI01tC9fpRsN4V3rT1oNk71CdTq4mLyazl+rD7/6VOpV7TLLa1CIlEpXSK8Aw5MSXuVmpvFzaQkVPn6mNKZZt1dYq1ZVVw1lTtVnTVuq8XLeFbXQ9HIzUBUwfTGxZpbbQTVnFanp2EqtZo29uYvVVmbdFY2B6p2Y9t4WGCf387PXk9clLdaBevJudvX45m6nTl1+9vHgzvXz5+grH/WVbwZ47Ny2Jt4hHPkjUvM1adUvfp2Zumw/f/z6rTGoblmK53sDxVBn/GB7p5mE2ejOaqpd3pmjwQbO1rppAYua6rvGLc7O0ugEhW5XLSq/9EPBsnazMIstt3fgLgzHy9GbyFfwiN+s5flbdajWcGRKxk4WutBqrVzDLr9RYzUxjYCT4xRDGLqKdNyien6Zcz8tc4aqrGjZFbTKd22OSeCsUpyh2UjvXCx2DpMeNRZKJNg/cfQrH/7alF92Utc5jdTH9khdM32td0E9etFljg09BZOE+D3bqvpuDfdpVTuLiLdamWFrUHbWtG7N2EmzjBoEbPKob3bR1jOJdF3Aoa9O0eIHTL7GqzJ2tbQy/Xmhb4Ue2WFhY+3K9KQtTxMqstc1VUTb2xma6toORemFSmJ+Ed7u8h85akd8qCqXB9Oy1yvXSslQNvplsNrWaLSq7afCKkVus3hvR6UptURY6a+xNhtKYVtppCTjmc9geOWzab3rSMTcgfjegs/2E26ZN9p6M1FM5Xyp6VzcjdfreqpOySKtSHSj8ZJJbNcnmuhokytZWZWVertVLnB1WATRVPANzk1vdxirXeasWpmhgOBMY+2jv6Ui9bis1Wevcarod3mj31aC8TKYurKnVlS6shv9uKpuQKET1O5waWOjzVVu3tfpMvQDVt4IToKJMV6bQIFfU57bQxcIMRuodyL65zeH3fGnh9HKubYFi94JV1hP14ft/rV6AghVFzxI7+vGPz8kUGcA8vmgzrVZNs6mT8fj9+/ejAi8b1eV4U5Wgtca2aAwaKmVRq4i2kOhQ2EF8441Z",
    "29xmClRgvdEwaJi3c/jskXpt3qvgRnAQX+u1SdR1YMhd7x2qSV2XC6sbk/o7JWpjc7vyH/Qtvr1DdXW/gbudFQ3YcDncCh8903cGl+TUqpWGvVnIQOAozeH9Gz2HzXNjly0NT43Vid7ouc1tY00dq42uG5uhiVHxaoPqeWt0qhZl0YB0fbdJdWPcn2cFGDryp1zc1qZStrgpqzU9yRaLvE1tseTdqNO0MjXormhjCrBtYqWXulJNu9S1KNxDXdd2WYjEW5SLMkP1GmzsQXcKnvFazFble7UBCSVzhf/ghVEzs6hMQ/v6pNzcj9TM2VLw4pVmHW42OlXRHMyGDHbiddEU3/4G/u/D93+4Hoz2nsvu4lnnfXL5bnI5uZi8Uidnb08uXqqvX76YnV2R9s5ggB++/7f0/yralLdlpjJdwF5rdD3Aq07KojAL2o/w9wJUSegP8EU3tlqP9mZoA9bt/FAGcuDFCYqWXK/xKDUlrEkdqpGOTSOH6ykeril6Ik6YgQHrjDg4ZU8eB8eMLSiy9+FaOXKprlejhbf+FuV6DCt72G5URGYV7YtMzBA6VqcW7o5uhuXTcVKuN21jVPQ1GqE8WfyHOlBTvTQ0YSeVgZ0a/JOuUhEaV8NZAzbCe9us1CuT5yV8nafDAZ6jFyC+Cr3Wibpe8zE8XOAxvPaLeGo2eXk/2iOnJSNdmGowz3EVwF/ZmKqxibqWuejdbfR6cjmZvD6djMiqrkepubseqRP0bfguaPzK1n4JNtGiTA3OD1hIZQXH9BVZDeQMgE1MTlWqVXTSVPmjCW33U5MbdIMOaeOizd6368k8RD8AHh6rWue2cNa6JeOd7xsr/N+TASsKNvhTGRxf9xU+89zPG+gAt+dh7/1CPdUjkucb8W5AfXylovf61s7ZEszKwmS1ZZWGO+9SdkmiZk1Z6aVRB846ZMvvq/6ugOVV15cn355/dR18RwIdzLrcgtfCu2b3NgChOjMNSDB6zAtbpO6PR2qSpvL0Qq8NynWYhq90ZfU8N/hp4kYRrdqqvVFzU+sK7SNbo4ALfi1qIhw4zeeYRCDO49xJNNKM6kCJa7jfP8UsLhpTmSKr7Ka2g72ffOnOC8ub1EoXKQvW4O1H6h0uWm0aqzdgDZFomOv3YLXSu4BaU5/xjxPSmlpFnUkaJOibRl/pvDUwKdev31ydvXn97dWb85evrxNygEX+4v71dkKEchtFNvxy9nI2g5/OXp68fXkFvzXNf5PJczPXtVrbwq51ro6eqkxXOmtMpfRCZ7Fa23qkrtcnh08fP/3ocG7rtc1hbj69OcqejkajaxXdkmMDcnUJqhQfNzm9PHv97cvLydnF7DrpGmSBk6WihU7p96gLa4PHicIMEI0Y7F2hsQ+C5rZdagV+t7rDWTK5zOKV+U2jIlD5har0StdWD2ROcQ7Rx3734uLs5Nt3by+uE5EybQOz7sJBMwOvXywD2QVyfF7qKh3JvmAhtr4f2fRaReIks8uGVhS/6IFqdNuQc8yae/iGoxDJUF3j9Hx7/ubN29Oz15OrN2/By6cPX7x8fTp5NXk78R9NX16+OHs9uVYRvO6AH+jcbJrijVmbymao51Te6uoBxxm2YU3TyqZFVq71aC+UVWLWyyMyXYxUdP3FmzdfXLz89uTi7OXrq2/PTq/Vgep9yJtMpRYs6tRvy6PRYO9Xalbq3J3NxGlaCOORTyKOjFxzzDKejOJ1GKYKfB1YPxcWkn2gIjoeMV8UY1RoAEe/FvtnrpfaioHUkRQSTEG/z6KOGfkZHV6eqEM1WSzKtmiGYDNV8L44JK/W2YdtTJXbFcShwIEKzkDHBDlCE+QitMXFkfvxj08eNPAXZVGXuSGDY7Sk6ViUaxRK25Y939KN0Rv0ZOyv1KYqb82iQcOBDQ6w9Kf8caBLeiFasPb7WscZ2XJX24DKrFASou0xEVdyMj1LyACCH06mZ2DgzEx1Zxes1C7svNLVPRxvtA/5XSgEOZme4UUv",
    "CxCivUskDvnQVXiAut9JdK3ve4NugRBAsdTNAMyUSxkyP2vSNis1zXUDDoGYX7te5w1eCesHvkW9qIwphjThX5hG1WCxmRTedrLZONW5Y9Jj9Q5ckLrdbMqqoRGL4EVjjdbwN+CxTNrUmgIU6/XL37BfFX5/UhaNhnXy/szOW5GVzk4yBTaCtQdH4VLXFsIFu+cFrYdKo/lAC942q7KyvzWpSsu1tuwIgElBfyfqeqf1qCLQPrC/SbDjMEWA9VX66JommIyHj0ZuPryZO4VYa71SerMJvQ4J6MAWvdWpVcMz3NVpi24LWNLD6EsLrqdp9EbtXxkMY+/HPROOTOdNC/dCK+FjtdKVHQ2Gex9DiNyawpkUfJIW+CHvhBwyAaD1G3KPvzZzGKt8fB0/5IX7Cf5S32mO+JSVXYZz/e7t2Z9rvnfvDVHMCk76u7dn/5jbjnXbrMYLnedzvcjgIYFYIQOd5opi2O6vGmX5aO+TjlkbWIDeg/pzzDsKPKqoY7yhpbFDK37mh7Z9gWjIz7ojhgAvO1iBUniGSuGknLNR5MT/n7lEIuR35HlITqPop3PeUVAgoeFAkebNDPiKukj1SOFeX7fFos3VcJ+CcBQPbkxFweP9YawWJnvAEFERPW+lKwkAkxOgDtQQ1cIQ4iAkYwadaXmO0/Kqnbfwd9HVBAde3Ds1pyKKLata3+rB3gQszhsLuYAW0k6rbj4rlhRWhd5tkMgSW0JdGtNQTHlLQWBwFCOapMzFygiNX5hz1HUYuqYIsZNA/r0mgco+76jsKS5YqNIlWHdT5qmpeC72e/piH4ec4duYKjQDjvoryrdd6br4i0bdmcreWJOqZmVrkDf7w4RGO0nvIJ6Zsg5UTal2KClQp7W+gbDnWWFVAcolZ0NWb3KaOcvRq+PwI6vovViuF6mtKD5w4rQPmH72t7YQed3YojUYrQpEgJ/phH+S6/Wm5e23sre6VaO9c6PWuuBAQWrJUPw1pwdVaiFaryJcunDTxZLNGL7D/TTEeR7+w9//jbusXNTj2cqYph7PcpuaejhIMOVct8USBthZOH7SWte2WB7S/6got0XGF2C8A0KXumjaNcafOBbGP3VpOYxE4PBdQD9R153H8Bfqw/f/JUim4F+cUPnuYvrldz5x8t1WJgUubvSqpX9hSObD979Xt23a5uAqwXMG17EkejBQJCkUGDdmuGg0YfYeM0XBa7u3UpE7ELG6bPPGrk1qddxN5Lnk3cDHAlMLWWo4Xjzjc9h0ay2TASZqavl5va0MiWw8JrQbMTPkEAbFctWXSDWnyO5AsFFwqXfE25z2MEon9IRxJw8hvrMm4TJUkHAiuQJTGQoNisPRmd2YCs1SyDBRViFv1wgBcK6nusUzzk6WkwOQKcesLFjmNeg58qjdBeQt99ybmLUiXOn8cqftJhfgyL5FhRhRKJ+8V/aVhk5Kn50OVdS31Ld0M6koNyL4aChRbqMW/DvI6J7LNbCSGDrAWWr0emPz8KS8RfF+4H7Q0TEfqUhwAwNyzWAXIrBAtpKX8U4b6yozzSaHwNdvy3I9guRz4H7hzwOtRMJnWL4vTDXW6doWQ38hh4UpvU8Wc2vzFN0BPyPgU5jqsCkP6V/sV8hFP8tXQ/E/Q6OKfVp1dhp7K8b9c8bW1bORutJzdRZ6CbCoBWvxttYrjYE23MF09WxRboy3CenPRLyIveu1MbDcyfsK8vvyF87KtThSbATCHsav1U1ZKY05mCHlNq/h30lldJrgv+j3qA1gEJNFY+/IgMaB0J9G3ZdtBXoNvYKHzcU/bSGKaaiu//rNm8tvJycnb96RXRjzR95S7H0ipqGPco72rnSx0bRvNm3BRgvZJeRoYKrVHenAPCFYxZubm9wW3WzHx7ifneft/FnlDDLwp6If//hUog4zCmhu9NJhQigT7oRUcJfMkGNTUkAtzHIZncJoDjG1b+oyU2N8HOr5MUZKYBobFV2V6rRkkRyrhYMqCB4h5vve",
    "OQkf87Tgfck28xlsfDyo7WK5bFVm0P9CRMMcvFQYwlPyw+BQ717/nxEfvqrscmkqAmfUsmn505q9ex8oP6nKQn5Ddh1Efa8fq8dqCP+BbV81jB3COcXJ2rRZm6vHj0ePH6t3VyfqM/X4Y/j312cvBnK8xrKBjkbq3a0VoMBDxmjPDr3AeFUArdGE9MEFzhARkLfqHJffL3zNQdTR3su+UexXIvL/BLRAHCwGvmGjV3qzAxiBgTvSis5qavBwEMBgUZWUMP9//6/f/R9omegKHnL37PHeobog5Mo5IlcQpYSvGX5K1ofs18auVdSYihyfwCQBuOFS1xDuVo+8rskwKcwW7SWYIqPOJK85vCbWGawjeUmIYKnKe5OJYcpYOwoabvArGQEhKwAiw8FpjjEyPFIXtrFafnPQDbijIbgLLMSWvPGIojdTyJe7Qxd1oT4//sD/eAHnldfixx8gf7rQ9NUgXCTQu8ci58VqoHmmdP24aZsW8iUQyBmpKWBligaxTm+mgeLOdNW0NE54l8kSdD5Y0WB5nGWr97rAwcG/GvjXCZj4FdxzphFGSAhFEhSkP6eG0Iv42c4NdPQpyktQdqScwXjA7P8/b03d0GecxadQWPd8uZlACw5eb12uysKvcLmB3DA5xx++/4MgjtDe86fRuudHoNggIBi7OHlMRjIe8lghVlQXssvE+yZVFLoFGEsA1I/KNEbE9a1O3Iuh+7ljACNYaUJe8trQJqxhjtkRutIrXbhMBb1oahuTEZjNTyZH6xOMtDcak8u2IkviIAg9SkCeU/kYAhpDfKCBbJXP9LcAdMORbGyB8yi+JApjirPWq7KJQaDQxmO3Un36WKWQHBs5CJvGRQH07bxljQp4ZUWZn5We2zqmiemMbi7zuntDfQLolkDBCfhxhAihA4j93tyQFEkIz7JbftF52CHF6Lcq8vLpQM0AhJPzNycMafnxB3Xl5B1+hfsCbd25qeBE0kHlcZBwpD0RXEKKjpf+BWUDyUQPLwPjfAL2C07hHIRH1qoD8nhItPPO5eQ6maRj/i43cKq/Xummnmw2cI4KU9l1ByqIJ9yNE7MNqCM4E4JuAPxN65oZ5wsg3kqd4DL7s4AZLHgDQgIi1ovebvfCfgz5a31r0fSdXZ7wrsATFjgegscEsZJhiIODyiy4dyI6U8aHkK5QEWTjv6Q4FeQk6I1//EG2A4E0o9mb6QA+lRjcsao1uokQXUIRgUEUkN6oRoMbXeEC1RAO+fEHyrDh5rgMRsHpMUaqi25DUBWuQ8v5cPhaF8tl2aCnf2XWmxzMbpDvEd1rkCBWkgwAyKDiOCB1DlbDlgZitCmOLICbDnqinmeUZH3Djz3mmx/ww/jUsmJa66LVOQQ+cbxux7RF70LakBDkkUv5p3CCOLexAXgGwZgRLzQVTPJYvTW5fg+6qWsnFLa4RTw0XEsmApYK0BOiK9rzcEucrhz8w9hZyrd6Tgfotpynps6O1VWZa580zQHjROAUk5e5dgOdykBlc6ZYEeFeQqAYNKEAJcSrKA6l4X+6LyIFAzRVgE8XZehuufsMfbQnO3ypIUpC54XsGf4HzxzgDSjxu+nsxuCYJC6oCCYl/opdA/oFakhSiKDVQKjDubqxeYNCMysbnWGWkAJUYoej5E1cLIrkfYlqxgfeYoR4xgRW8mae86DYZiAENBmaM73eaJlkSG291ysRG2TbT9vcUkKe78ZjoN9fVbpeuWGhSiWh/K6igNNgxzjCWFsX2vdrAqlS7EE3QYxRJs3fTYpXcC5wfgpWUwTkkPOvIvmHPB+VB68OQhcGsexONMOxSAA2UBGrAH1Mu9hvuTEoT9x2cCR5VGmwvN7HeQuwetlG7EinVuaKn925aLT32nszr6aAuDJ11pSbXSLO7Us8nIEfIW+OOOkDeeeBSq2+RfRDsXTYau89sda8NYWFciIUDYjkJY1E4Wgtxlrw1WC0N7nFSB7qOzz0jVm3bh3BpQLMxK/VlcGE",
    "Q3B1jBEdhqwfsOQo7nVv1nnBp6Za26LRqFcEhjZjaxgXmOQQg9s64iimVUMUNUivmgquBl4EOxPaQQ6D2dkpRZ6DGbvJ7W9daKSW8g9I9Os6B2gQ688NlRwluHHoMwyM0MedXDcZ4DzeuQGvYSDILlwgmraF3hD2BM1yDE0rrOLhyARVlJHcVBE47iMZzBcairpY0xxi7g/sh2NJSl1KFAMvgfM5dgLmvCREb8KCi3Yd782sLY7VC5jywDkTnzozasPJ+WMAt6cwYyY3tYbAzGSuLVvuswbsbECQHUiZSkIxgKxtQP+AmGkxQINvB/9CGawz9Odpd2rMu9dwqmlKH6nKvtf3gJIBU762pKJgl8IDUEaOa72et7wIsZpXpU4Xum5i+U2sTi9jrihhhxyMKgEdkJ3YyW8equu3L6cXZ3/97Wz6kiBibLPRPkXLDcw0Loeh+BvvLPLTAP72vgsr3tqNzxJBZNdWfh3RrqjL2up8sBcUQnKycpD8k+WtGeEk7zo5OXk5m317/vKba4qZyhxgAJI+j1A18liDJ7ISgoI0OEmDUZBd2J7LzwSWwaJ1/83GFHAAv5y9eb1PeYq0zFrctrWgwMB6BKi2eHXO6uTh/PgDuzEznLwEI7tcbwn7rXusY3RkY3c4YnVB+zZmKY2LOlKfl9W6zW3FGaIgY4RudDBKeAEaCqaKraAXfXEQ7RN8jwptOYIXgyNLtVwV7suicKGjhF8Jp3qXq+byw7yzscbMyao7q3lIiRc+mH2Dg0iFoixuDkgo8W0aSseEU/0KcG8gxBP1As3vXnkc2/kTiKz7vLQ62BX3ImkNGgocbTjurMjJlyZ3bRx+T1C/CAZBmsQhrKbuW/iL3naACKxbmYcxpuFAAOwe8yUlCcFS6A1/pM4RPQhr6+qjCjzfTkLOq/J9zXmirTN+lPTM01jVtsggxEvmHEgmnlgq8orVTdmU3n+iYArGlhATDLdO1L5LYgoIb1/0fPAwtgKk5JFyIV0zJ/JBQ4q8sPUxUvt8ry/Y4A4fgO4aD8zdPuk4gfIAdGVrk5pqpQudyJkPrDEx8ijyi9GnzhhjtHSOlc7bSj2Xiuxjhf8LkwYn/FiE8aZz01j+9ha/lFHyOSTVK2PgaNyXmCAMHAeOoLAbhCrPLyMmwyn7Rg+Df/Idk5/wPL8E04A/SnyZzrg3MaPe3zEXl1P2JYgEN3ZdcOGZ4E7dT5zc8oHT7kZgKxRsuS0zWUUI/L48UVc6z+oB5Z75TqAIwSLvxhWvjF6rA/W2BIwtOdZ4wZWuM/UC91vEpXoQuR3EksuHi/ZRxbmd3RM/WIPLZ7d/vILwHThN4HhBIAmEYajiOaQmtYWd2LqYwV7WRBxL0guIJIBacUInIbAoBiYxyQISPgIeARJpaqxeIMJ3rK5AfgycZ4CrB3sLkRhw5MkKSvhgbUsAQBuStRqr3OjUVHhuY5x9kSZ8Cng1B125SxE5HDiljzDCOaD3x6GL7GGLbLs6mkbLOnFdpqBoWXP6zUa6ZYMRNFaqLvO2y9cSa/ymc2P1CANPxW2b0WRwsiunkv5d4vZpEk4l7D98jhOW/anefr9gLE3ZwVL1YDceMe6OFgaYMagIxbgObSE6g+PwUiHgH+C95t5wE4q2e1nvHuWgd71fiA9FRWNYdQp1/Szi4+2QcSynLHaTETsMBOVSQtPozRQrzIiRAO8Sd4F27m6ey6NY2trCrz83JgXgZtxJJjBaGoNBTMngavS34udYOdRXfZLocnqI4z9yl/DW0QM1/YNuqBjnb/tBaD2TAutN/KgfdEgkYsAHXnaay02r6MLodHxSHuL/NnY9YM+wA/q681QDcIZmb6ZBeEV0Mxn8/eEmW7uDNbh7F3FgSXqM1JUFod2p6GcF08vcwYGktJdXGxjgJElw53ewfISxQYPFRcsl5nxTi0/IqOS9WOhCQ+K3gErNWP0Ss4AN1LWfUo3mAQZZUbJYFOBjBTPH/icChESXPlc3oISi",
    "swK2Xm3FUqSn8HxNDUey+e/LsoBiPefOkPmpIWTH5imjvUmdRS/wcAP3jGVfKKXYnbwWW6R31rznC8R1vjIVv+gAoigkE/Fno62lRWfBH3wWTxK15lfdLQ6fJDu9BlHIOcRmahclDg8lrEgGUedlHGbsX01hsnfcMunmmIhoArbPQ54L1c2EoVYVXb48PZv8tK8j/z5QV+XGLmrUx6wep6hxInAXaKEgYiiprkgg/Ke6MYMYtDhEyL/QuansscR2fbQD7NNzcoZgOkdsdRzgxqNxdYLZ6GMI98TV9vSCUEL9xT4HhkB3XYbBDUaf8LWQhhJYLMe+BJZYQO0J4Ddym6HpdhpoUXiHqyCvjhYtF0bsXzFgAZRI767wvP1RX4ri617CYNUc8KUeVYrjizqqZUwStPNuFKp2mquT63QRxenZySGFMzHyB+jRUZBWh73Jfga6arZuKjnfnQx1GICN2M6Lfwahy2BEbtaBjExOnsTzKNa3lT8PA/w5Ad7woGqXH9KoWvlFQUhgTvlrjCh5nKjt2qmTvK0SH93DcxUYdIIsgM9dNgVHCPsS43X7E85Ww3xm4sY5ebJ/2ctc77s6GYkQcMRvKyVFlpl7rEtlYoyOKGooCIMSbGoqOB4QCq5No16bplTR2Wxyro6eD0D4kLhRUa3ztESnX0RQos4BFPJCF1msXszOwOSY6vtY/dXbs1ms0roZhXc4R30Dri/a5ojallupDL4cr9uGszKh8TIYqVdo6QeUHLGn7OhBZ+4dUxY+qdGNkwHHnKzne4hrgWwYoTDlnUxbqk9/0E0toHPBWQAsv6hKm44z4gKoPGh8pOx0VRYG/M4beH1M0wTJdxYImVEX+l5X6l0jvgsaPih3bCZISHmiA9ZgIYfJdJOAgkRkxoe/+1vRffMA+3OgPvzt/6N+w3xoFK3WdI+AQkfCyW5DrkCWQ9oQYQwExWMfP5ajtAR4joo+fP+fEViOpZg0EYNOZAJm+IrMtRoMu+LeZmIcg38IG4J8O1fRSbc5hj9eTdWizdqNWHxw67ujJ3P0eAmKlji4Ed2GQEdrU0F+bOe09ObALA0ybZAVQY9DKweO7q1GvrL3uiq0eqRWtsFsR1ukEJncqSNdXqPrOYqGneS5K7eL1Zmzymr4o240BDdi9U3ZXrVzE6srm10BbJJ1p0ljNb8nzYv/8rdy2vgilPgSAoVKi7OTrqw/dqAgQAazIgoVCnB2mAaQPpKX31YpEphwRoeP30HM4OztBAyTcO0dvYmU5aMC39icAIxL+98RXw9i6tfwzG/fvIYg9/WT651m2dNPkr6RF+NYY79ggoPjg8t/EkSN3DrVFlQqD4ityuisbBtVASSYz4zeQHSEYGSSc5t3Lgxfnac6okcgtN9VPHFKGlN5saA2Y97IFFSk7U8BHQyG0H0kWQ+KDKLw8EjM+HEEHB2HkDMKY9mUFAzQoQ5zD1jYxsKF+7AZwP1eApvDUheNVfvd10PyGxrHh+//sN+RDGh8OEcRDUe26jtmzIFEHcRGJrNi24yoyYxgQ2MggooiSoKvRQM1ZtCHM0EpD2pBRxQGsvsNoSdI+XLaAbaYAKVjtUQOCRIznzms9IArwDwoF9F84RZy4lA+xTnid+QrCKYbOTkehLopzs7bQRCvasyAPDy1jwStNaAXE2QW2OU1U56VFOVcVu1GjaluM3blP3dPng52eLisKnHfOGa6A0+kFwS//U8gMNaVFxwe8UFvQfmBTHfJIhWJtwpmCIOPU1tnLdZ6y0I4XQj+BO0e2krsJz6S8wvf8wLjv9BJwQyKaVo9Bla6mckq08C6BhZHx2AlKFOsXrVrkAWnPvUUI0yLaNTwYZ+XFYKSacBRB4awK1s+cLfjPJBPsstiu6KeMEsMx9vJ2SvBeIIkgI8wjhgwOxFuhQbDUbxEaSz38lj8W/1ezxXiuUSXeURKlepaV7RvPSmmumLEt0QXSZp2xNumbEpcefkhcXTC1ltC3NLcoZCC",
    "Uiv8rdh1NBzZmws4zZOzn60iOlQ4gu8XpqbJma/FcZVS/KHQAwmRFMwWoyC4EMOPAE/L212aIeGPywJ363t2NQhzLiQvyKCyIbzzyNczjamYFaDEwLREwSeMToGZZCB1j/PJbBYUFELYJ9/LjQI0RoCwpjwbQAy05WrZYJMfu22K0oRAOBKZJ3XEYJeeOep4S/zQeDbcuxH/KwgQ2VkVhsca8q2i99piLhuUxyBRQDlLyVtOIMiLoQcLk06SMoMyXMBVUB012tMiRQXHeQ8/hHtAfvL+8KqMhQtmbqoV8L+JjbiEo0LTQvWBjcnA9wYvLYLoJLjezBTHdKkUElP1Rq8HvIfJyQbQGpn30RTwgdX9IFGoxUXkO/TVk0FAp8vZ+R4hGb1ogcjq6OmA0vR0DT1uWpXrsrbj2QaMyNoAuADKftwo0BYkL3r/G73vwrY1zQMklWBxx2QF7L9A2BG81n6soqOBo+wFdJFuJGZDRB3ot/DA/ZDhLAFMgPIUMybvyoi9gYg7MDbtdgQlHkTigBK8xWW6e/rxYLcx97FYEX/qrjIOqm4oBOHP6WMftK5FOnGdaHEfFGfiRmP4K/9SRftOnX34/g9BiT/Aver9gezC8A3nILzvHUAlCUdPUBk6bB1snWyXcRCTpouRnDVCnCFUgJKJ1zHGHnlYl24InVCUTZubAvSXTxjduBwBWR1hDf2mMhjNhSgxlnCzPnLYUbCM4CwxzDWI3YghzRYtSgFgNpuMRG/dGsBAgT+xc5k/AtgDD3ysNoy3VGPaiu5VSMah2dV/y4RSQvV2zQmt6rADpnzt7ugiS8OAlRINtxXANzxra0IeLNzL/zpCCw+qKXK1/5Zr4Sr6m2zLfa6BcOOCKAB5A47qQCpsB3Q0t18OIic08CIYOBdbZEYgrA4aS+axm8ajx6jXBscdkgUiZyJhKNpEUkIUTUKbnqDMCJ6RI0U7L4EMe2py/YD/EwkgHX/sd9qYKTqD8gW+AZ+lDldx31tBMgV0hGjHd9wXLqTvYBcJu92ti4N7olQkldPBWU795nvR2XyJQ70D/IyXiOvAebAeKEzeLxeNogHlVy6ACHefAKlwAfviBg45e8Mti8Y23dwiaPMFO0Q6Q+GHOfEddgH9kujxYfp7uLwpYDbgICccH3poSxMrAm0fdjBInnw9GYj0EKtFfM+6rdsCTZqwEpzpyFOr7p4+260CnidhsE6UBxaZB84TbipnNXRgAH7tXZog2A6AuS+LhQlYSHfe23OseL3eYdpL7Y6EN8SrsWRhJxVYGKprTEUxatWhGxgRsoErLoMcf2Akk/tAccQAcR0UvQcLPUj6ladblaM74NUJVjLjmYpIQUJM2Hl0Ur/8hOeqDoqXfaEs77pL3djeUDeVnevUr497qsdZP0BjG2wNejSxFCAicLNjLoaxGsqrwL/77zDkQQ5hlEOKasDxpZsvNYYjg4cGK0hySyaAHF8ovQXflQx1FmKxl7esA3YQp8UB6ZkzRmlLpmAP6dyOeOmY4hhp9gxUU5Fh74DG73Wu2TQEihT3ZuctzjGZeGQE//jH548f0zuMYUIc/uBrxxr94x+fjh4/foxfMxDDY+wh4CS5nP7U7j7ezxiGIcSaNkBKiMzoIiYgWu5/sRNm4kPx43edOojwIBC8E3VJ5340+qBc2P3cU2fzaHGrELknrTt9fojJwiuHYckMP2cYPGgIea5CDV8GPwRCBfsgi2RtVtiyYzeLtceTefUn2cBO2I3iTLJZeAlNwCbF4fr+28ae9QS7n0D2EHQFbWaVtjmjn7AIEFqilJDP3rmGCVTHNJJ/DwUOx24uBaoKsnOjf60iusFYXFNhJeDy+56/GlESA/Y/NHoAoUEXuvQtnbyIX8nTb5L/PsSnMXuAS3NzFIhQau5Tz/7TCWeiGkkeGBmus0Ymnax3d8deu/u8HAWIo24CB6NsnP/wr3+Ykc9Le0YSQrj6FLf3yaftOYP4vvCP7QL39AKz8dbb",
    "OiOAYrQpuK3IcgPmhc/xSdIJDgo8d4yM3BFv9ydPJRoeU5gKc0ueTfXCw/UCwAJX/2V+mXp7sEvMFSwaFf3fIkjHZbIgVrniorSrzlymYQokoYq1PyvwPYhZPMx23RHY6iBgR2qXWeWuXOxNRhEVnqUW3Qw082ad+9CVjssWkZxYbhFtuqHtwQjoqxCzwV+g5mPFIv4FeLxeQ1K4JyvrEnPK+EK4jAestFO/lThzVaFjS5sBy1VWtuKpwL1B23sDC0SVWpj1gqfjw2De6Lc4AOuKGTCiSvMTq4nrVUPBKR+2fC6cm7VVj8QkZx4OWEGOnznKJiCO6r4H5CDQQuaSWfTfNggx6azFsdqa4J2H+2mgzTjAFsaoDwI4u8PtI0CrrwExoM+dWyRvHks3le2YAwcat9hyO6e8h5UTeG+nFJxTMjKeA8aCdjDGfugP6m6cRwf7dQWRjK7xdwqAmCqC6wcCrMFvfCKC5RA8OdONWZYgXt5RHu6Us08EmeI/dmRB4g4ohq8/QJ43hE8AaGfgGZ4b8lsXZPuIZUslA2gpHsmmSFQAaY5qU7faql4xBn3p1OsgZuRzxEeJX5B2HV9WWEyNwImQyzqSZSDNLMhKcXtr59Z8InAKzAFvb864P2JRZwcgTmXSwerc+infufv72J1EVB2Mz3SVcOA8LFtEF3aC5AcdPoj+hiaTi2wd8Dkdhdrs3fTl22+RSH12zTVSwKc9GIW59ZSyTzc3jjob93txr4/pNxLhoVApYRbIFou3CkC5ar7HWINRxItuYvPsZMxHcO1XABUVVQp4XQ4UBa5uBIk9JbmyNpXJNNGqsaT7AqN56FwdhLSN+Akf2O31THYfMIBc5dA+KUMl+PDRYp6pWH1JYcTxW4Mcyp1+IvQrZMM5hESFXcc+AOIQ04CXQ7Tr+AWJ5hj7ajRaknk9Ey3uMD0S3lr+jamZqfSK6RA6eP4rLnIjuolYTQFmFrvYnEOo/XfKDhcspbPu7UlidHRyC1IJGiNY4/XOo/o4YbLSrskMzLBAvCqd+ho9rwgf3AncQSS9Z3yjUdMznthwBl/UiTG6xEeHMM01/nrCwT6N6SY4H4+8B+zoBx/5QBihHnqGPjQ/kC6HfauNGUeo8BdZ6kC2mbQVNngpC8tM388G1YQzEqDhg8lh77THIhjoPMzwiRsPiUSqM2b2krVm/wrQRnSVT5SBE1XZ2huywQXdPmhxSAGHEVFZHnxnwnuQcnfWDd0suM/arDH9AUMBDy3iWsVbSChxtNCjHBJ1Ah4wzznmC3EVuV69s2VGfZRMEnCaBoG0TZcMCmYZ0mdB6OkR924Y7dhx4JaSvdd7Vve2UT+0yWH1WYDmdMSJXSANA57I+XOsHFxkyc6gLESIGd9QsZulpYuYSCltKwowbky10cUteTs5s6cN4i2q/GBBxFiPXV6UqumEZkqmf9AN3xvJmbq0LG4+DKJzAGqXxHjyaQKQBCRQonxPp9wsJsgilU0rJn1ddYywmM3/u6AWqHtHIjShFoqNp7n5TGVE3gOEqATsGJ6WhRl2AiEkcUduSYSVTX2mbts1OO7DK7PWQ7lZN64qz6LVfavXOgVTfGYqbEu2i/onhpB6YesP3/+B8wqI0j4ICkyILOwzZ0LT3w+Gb0bqK5uaUkb4meAAxWDtuFaUaCNqG7jlDuIYpPTqLwsUaJVEo7L/ihHPmV7bfWda5OWyRCoGhx3aDU7c5G3tEIpXKyD3rGP1uV6YeVlmKkIgoS0yhpM/SG1DOe3BaNue6AWld6POu79JIN1tAFWR5ZpQ0uq//p0YzmCoicHxYCfRAP8DdcyaemXwDT9jq6bjfqc+acHKhHqeMBwDHm2bdtRDjvvWOuhKjh7w0nZVAbBVebxNntBFRXcrI8Y7HTtiFgutSWxpiHax/BK1+wbMpv3OpfsocXlq+j8J67HqFjkl0Cxl/UmWk5QxOQuWj6DcRkpXKQrifKSNA7Mj23ZDmbC3TFYBqOk71MLy",
    "SvsRp5FwjCh9oep/sO+L/oKSKV+vtR0n3a5JizZOC9Bg2ZDeUVcXUt+7ELbYl5yFC3IArnhz09ZoPAD8M83z0eCn4j/HIiIkb9Y9ISEM02VTSGl20qoYthijrxJxSIIjXMR7NAoCOBIM9NEbaidcLJfocIDptSB8KQZ/BkFMU37SQ5qjPnHga2KCR+ZBWFR0f0FO7YyRPPkE7cwS9kRloNiBOUwJ0fkE5rNYYBBIUUAJ4zZY5QJXcxQHwLsWjaQSTAyHfgByKEKCE004J69dSss9Z0Q3wNtxXzpPpPGeY0d0+/CaUMpTsITygy47g67MkDLR+B7BSyREweZCZXTjSMb09JPx00/HR4/HR08GcHZzSkrBTXAg2M6XSB+Qzvbp0ej5p5CZ8/gCmtkOts9UFqjloyfILh88mLHJIW5e7f8zAsxiVBGE6W3LQ9guedoBlVRH9HMhcZelFCwtc/Hih9IB6gjnA+WBloQ4ZxfbdbumMhleNOHxlZQk2r1QaLEMFym18MMsLD6OPID22cBzVYIZTWHeDWwGqjNwW+ZBNsonAGsKhGZf7h7sDHQgLQLQAwfyNlFvXH20oxzqhvAIikBE8hR6CX4fU7Kn1QgKTVSkBwHFvAuU7AjTudg70G0NgydKBjWaD3qdAHtgzqGgOYf0p4P8D4Mh9CMztOaG+gYDBqZGuQPUHWDpBuTS4Jhtqb+H7IzORa7Xh6cY1EgFHj0QDvX5D9w/4iL4oGMYieG0Hfcn6+TiEralw2RBLOUJnWJ/h+QYqUmqSXuTGOW8ksqx/ohXaTvig5HtXswH+MtGAKOj9nBkfrA1kvj0HOvmlGI687zMLIeEtVPNThaS+sYRoWLuJx/xaXP0F3bt+YfWa2cgMPoYhN+njHZCZm9s2M0uQgiuybjUAn5JlnsMfWVvbMbJ6piZS8HchNNC7EIR0Y9h9t3dB60O/oJe74DtQr2BmmtKA7HMjrGJLpqZIUiasyneBqLncZ0mFT7NsNmEGqtzbOOoxupL5P4W9gvHfSB2Ea2TudN5S5R2qaawIb1WZvDFhQXcl6n6dry4zJ0U+P1OefYRRAuQAUlBtMcp08ixYRxgQQI2G8VoAJAnfT3hkwrnAhQAFjoDpxvCyvzHrtdL57f+5lTtMHDhV7mDgJJ8NMadQql6Ig5qnBqSgvQWIvgT9W6B6xcE1rE1LYYUhjieIekmbsRA6mTAKRLRQfx7LMoIfwtnDz8Ub2wY7NsaNmysWhoB+BRrmAsXCDwgpQVRgQ3WwkYsKn6poLF0Q6GoGHUTGWV2jRE9h/RMSzZU8FFwIsA8GKmgsmWpURY9kqnBJXo1dUvC6FfP68BgUMFReDcTZSMdEFQQ8N4j9QXd3y82jocfdhiG0D2ghZunYJAo15um3MQyztSCIbIKbyLU1dI+2DI1l2sj7KpovjZz0BjvWPu7tcE6txC5Vjad9xcWfraxOzHRB/aASNNwu3S2mjNMoow5/7m0B3LS4ifxr3cbGc/x4TbHreEPO8fxY1eVH2Z4Q1AXB9XJlurfBvHeEBREw4eT3C5o1dl+rsWEYOGkwof6R5S+iwFJpzU9LSFrbyFJgOjRE9qrj56QeYkK/8O//Hfq8aejx48H3LLiEOKC0aMng9iRYjAxhaDUPvzLf68+efxLvoija2VBBIZUMINVkhvIFz168lhSO5R+ll/j4DLS0I+ey2D+vXr++JdEY4SlqthIy3JO+zy4PfbPk1dzL8EJOepi3GVyR/oyMTR9sw/AxbkFuKvha+o9tbW0iXzKYTZkyPMIBSFowUMrPJvcJWkJtC8BIUcclN5iHC5Wp1K1Be9CVnxMdNa08oQR8EV2AnX4mC/lBvNSDN8vtZOxB7RNMMEuZUSwjZ2vgJvJvwiHINzXZEmNmdMCIwb9E9AJVXliq0FYNScVVlDk0TIwIwQDbYzz4TpInLjbZiJ2XcZk4pjJBImRi7rNqbSefCzKgonBsrV7YwRYHCLKgs9C7BR5Q2Bf",
    "Lj3iW3mIAwyaIGxY/YvzS9zwWDLDrVqD2L4rzsSdDS0CgGrt9PPdsulZ4nmuZD6YxC5mJ/QgxPXEoYJwCmxvivydichymGgkJKAyDamD7fQYppJp33m5Q7nFQyG+G0cuV3S6Z1DxiRNZgJUnKBvxxjkqvifqS8zbgbn6VJ36is6MPKEjf2acB38AsX/KMzxT08qWFcWT3lVLUzTjV3a5GkMyol2PL8r3A3YUWwJNPFcvynnZcKNXa27GQbmW9A+QwM7GifRo6MYxWbSU5lz7sZ2bBrbhuVm0XBMy8fYD1x2DjqPv4ecn5XqTm8akatIMfUjLlyvQCEB7oCnle37J3m/ICqHrCLGnHWX0yjaIXa0bfI3Kcbt0OTCLMHGPkoF6JxIPm6Mdxa8dVocanuFjBVQt1UIhyiK1W1B6IX7A3wbYHyxAycs1sLeT5SmbUqo1REjT7QJJJnWhA8fmI6UPOQXgyOZfCRNxOO+BAYubuMOtxMFD11YX8y1jB2cD2fJeMKednRnCBzsMpoGFEKh+ImrVWVu5KgjqsCiM/XLQJ95hWItEHSTh+Ycnc3WZBCBw2jdBct+JWG9Bb0o4Kz5EJICxwEMZuuTOFbho6An6TAJ8SGKSGIqCa8hxu8LX/ZosHR8+luuGg1gkbWesHecS9U3T0TLAcTbGR46DhorszYPGj/tq5Jc/0+iKOaEhCsQVjyCdCxDzgDjDIhbEfsLGgvCzExgcOf1MzVHadHGl//Xv1JPHKnpL+MwnzlB4ilzAmxx0xxF0cXpOxd/UCCXYMh/+N5CW4XfSnwy+eRZ8032tsF+UDOYRBPwYtuntyB2flhCJuOKzwQFNQOFiSDDsoEa08Fttfug8snxCHzxRPakKtQZIgSs7b8iWW9hMKoR3ITZ8l9TF2LA/MZ56tBOeTtS0G+rcCmB3MAVLfut+wPpnBW3FDwmiqe6yrvOqHhFgIXTtezXK/qcUfazEGutm2EKDj5vikVxJOEiwq7QRs3DejqC+8i5ILLVo7vuQviF4M5LqgT0yeSZxSchaxBgJ8G563PPSdzvi1CaH+jEt+3yq5/0fgEsLuPoeYbbEAVLPi1W3CGniU/4OfePp6y9iMtHGXKAwPf1cSsJw8njVKNDicEnbfjFZvHrDBdxCV0zurpsyPJrAmLLbFjyCeu7ytuuHx4qtqgPfPYdSZJQ70lW7y/q7Tm3djMn8G93W1wHy92fYgTQMoULvRQbQm743cz1PaBNfv9ejtbmGGnEuGXROBTW+5iQGc+VCQWznBR1pK+v/BkBX0McTiklgIL44geJ5iCkdu20CzSbCmr1OjMzZp0EtJAVprt+b+eg9jAR6by7K9TX1nYEwCkVxpXuXGy7SNY3C2ByZ/Tp1gQ7uawYyOVFDSUqA1AtfGmq+4TkDV2Y16T9sKL6F+x13/WBoEsRnSEG5rdHzCl3es+cjUnBGfhxtAmPPob8//O5/H3/43e8HHBTjjYeqKVEQXia14aO5JCqxzbD/GriWzMZRrgdoFJygkS9+Qdi4t9W4SkhUx9BrYzrgYiBjcUXsLFWS6MTrFF7mGbj5xs6lGNKF5FeQc1C+d+OSNZ0Qxt2nh3FGXe0e5bHPHTwyBF8GCLBEyTuAcVcRYhWGNibljvR9iCrz5qbHXBbl2hYYrqvmpoa6OCqoRoN25J6eeFHYmSQsS+LfcEcqeoQPDzXAXJoCPr5vcuA4qaQNb1AQnq/zmgsMX/BGDPHlXFndf3V+Qb1AlqxpEIEROg7mGJPNd6Ccf1lZdfeRA/6gVIuOToVsxNYDkaRCrM7FK9yWQCKYzgoGzSqBTJh7FkqCN62wLTdhkVDqEjNSA1k3cYsqvdTrEQ2IklcMYktdmQ8xyac2B41DTU0ZHn90imy4ELDD5NUxQQDo/O9TyWsDbiMwKx4zJRN/61ZpnyLmrB1QC3WDGuIoSUn7FOszDhCPqnBQHVIvYa2Ci4JOmVF3Qut2zlghMugF/ezTdFysEBY5Iepi",
    "4JZ4bvBVfHIiJRzcpoWMy0rnsMEvWIhJSQGFH9KAiNSJ+tpQ1VLE2be2gqQe05C7gPWBr0rg966NBeaTJZsh3DYEBbrzUz2CDHcC8avs1udPxQSjJo2caJlDRKKjBLnod6sa1i/GP72G3xoY0lT40v7QxMQjDza7526RBnlw8NgZ28naNYidptz5RJmCMLWBBNyiujp3JdJaV1HPDy7KdVmpryeHGIRwl85t3rMKWfZ7Bbszoc+hZxwuz50bpjA5ZIaf6ss8xSX1xCoIT99QPozqYGlD+W3O9aUd/sHIT9TeoXpGjZ3otokaXrl5B4viBW0lJGUcIs8ESXb32hKcDDiTCYFOLh44h8WYfj9w98Mvh3QGPvztf1QYGCDVJy7gkCQNj4rTc7XegBIno1+En7j5LsJHUW6neyDMBxqI1TF1sJr3gnbIdbuBTsxjMDiZv7xTSehq+ZaO7Js7eKBpCR+iOCyp6HAN9214eTs5P3xtTmGSPwW2Zb3lSDirNrUZmGIPHd2Ef+3Otq8HKKk/Oh6XHFaLKEl7Wc9d07qiEEU4i8IQ/v3vA8i0I86kafM0W5oLITa+dVqHmidFJAMkRTuTE++aHQdWZN4qcVvpKMghpUMgUtgdhiHF0vHaoTsy+w2s0CH+977aCrFTwvTcB3VT6+e3DyZnEgtYi2wPaas6/kG3Q3KC+48EhTv1PRar3TCgKKyvB3pnlA9BMAZZsWkLUaF8QH3YdSdGeyeEbk8CycN1Vp4nLAxacGK0DpFaFGdMLQh+5Lk1hQZJFXtPvnYgkI6Pl4rFS0SxwB2TYRCGkvzgZOhC79Z5TzwVfw/qeInF8oIxITSqCzn2Gn7+0+s7GZSLfnVGl/hqabkQaeDlYk6Y+vS2Tjk/H2Y9KkYcQbcmrFtHwrMu+wOmyak+BgtmKMOJkipxgwsyuLFv7E1VbwDV6UQ1d6S2yKHOhLjwlOvohYGY7NCN4QauI+RZk/cm7BPwoF1ZQsgkwCUZU2d0ItWlJ7x0eJpT6lyKl9Wh3paqd/emCcuxj9iIIxyjDDXGXmt+myQPounJoA6vHWFjX5OTbmAhAPksLJuWVrZr/EWMkQSksmeyQRiGwBpMahsVXX/4/g9jEJ71OB3Dv+Hja+oLmenOo32stGtvBHRjbKKO1Btvz6AJQNQ5Yy9roHaXY6HutpSzjTmcBYigDdYhrIxpgqeQX88V9OgWxnwnSa1KYQkSbg9dE1h8CpfIOGu60w6P9DKKUopbbirjMOVT1xGl03nYR15YGa6d0yJRVKcGkAlYoLrEcOjJHeT+jK3z3QXw8PckCQcgN8jHitVb3UPcrWn0TWhEIwYO/UUINORGMx7yyn12XEA4EOfYlDEzyqPbnBjutYy9bPPGrjt9HtAUCKKHNWdFWOxyuH/XwQADkDAS0u4T8k6iTHjqffMj3MGJ/2ClSRJTA0LA8qGtCK+zZPw9hd+GcBTKaujwkn06J7DCwSbGLyUKsZvUCfccbVLavhRRxIM3WubmmgaBpxE6nMAX12wAYov1MNngRsgafsjUF/Sqw4CLW8L8hIhExwHVYCg3iG97zqDpjSO2pzgGsM35UyiQqkAEdc6owDx36szHWIviApjKVBVgFrqwBjGkUDPktqaofVUjN6+JHaMhyXX66T9GjQYEsUK9hVHOncRb2MF+bwZiXqzuILFL4gub2g+4ZW+voM1zHXz4/t/S/293Kjgpi8Is4JYhFzqpDulvKp1QO8B0PIbD4KghizNYYcH5G1KiqVPZPGQhiAviUOy/UOemACuVPs7MGiJUsMaY5oUaik7vAax7hKWFkO1L+I2PoKvvgnWHnfCd+kZT/CxvyQhjLru9Q7V/oosCUWLY4Q+z6KZW5Y0q2jyHeaYuqX9RFovcLrK/GABpecdPSuieDEGgSI74MbrxLbgDUlDP7rJuIWR7DkBluS53hKvSB6MJnVwqPJTNM1LfBZVNNIaACI8xvuRYg1EF1Ri1kK52nphaTXMW",
    "ckGJhQwRCne5qwiWrymV4I4ZjCkkltMbfag3WC62j2AD3sSOT8VA3XaBE9vfQsnWthYPUSRoZrb3atgmHHcHIylpVnG0MTGXAfLeT9ZhZW4qU69GuIdqeSGvdpEQGGKKBYXUeGiBS+IHljLldkbl0bJhHa4eNX+PLm8KXLq15uLXkJ8RJoxDIGu+iNISzz/x1zkgGryAgGz7E9iZsIjrhLyE0djv3DNCkjZYYhdrN2V+qpId9KEMPqeq5Iii3Kopl8hkCCehnR8ibtglPL3jRSTHeHAy9+JB5cXzxwyQ9/Y+/k0RrjM0isFhCCQpUXHDlJzVNjiOvKZ0CKkufwUcFGwJ6ffYYxetbc+0AQxBXrNKZuc//IuANQnDLXQP9BUePA0veXNhbVHE71qD80gamjqfgmRqm7Y+xP8eJFBpQX3YXEeMTjMu/OktR/jh6V97r3YB7cep+Cxk2LXcprG6M8BAzUvs+uOSRRFshJhdDTodnalwDc7hyRj1c5/EEiijducOJIntlFAJXHTV892Tx4AQccjbz7ymhnbwBLxNOwAMZIUMyucJhcR1BszAO1InTMUr8CsK7aTMbELq36VwtjyR4Phy+HNDNamYZydkF4QSpZ5+Gz0yDLrleeRl7MopILZiBTxfdWrFEGC6/wJE8NHRL/3gcddDwZoAktH8h/wFo/j8GJHYBTBznbgm0fC616f28z5gjT9aG7SCunA4NLJlAcYeJ82cEVSMy9ZTEK7ijuSdiCMZx/hxEDIYhn401DDI3+EonKswvOLCoCGHazbeyQ6jFmE48acCFD3ymXAs213JujXiW6isoOeklM9KaifM4vQi9d3QvGzLX8b+NHBBKBcxf9QLAahoZooP3/9+Bjk4rIrFWCiVdH0WBkPmtmrllFGkJGux99Zn7E/4aIq0MCEljss7GIWFVon6kkqjArNlEc4tJbZ3RWXGPigTRGJA9eJmx3613HSyKRudB8ffhT3Ir+1GZR5sIdrpIgeCWc7hAbQfKzH8GsChEuH/02GrDWHRrVa6Qad4DaUh1NYZzr4bpJN8FLevqfQqbzc6nA3+OIhKUZ7Z1x2kEA677PS2hSmsGsrwooFG+U3fo+VWbxA1hL0ICOYTJApY6yw1umOkSBGf0Osq4tDgIRsetTaQlnkhLOrzHX6Uw0S5Lz0nkXhpgirZwInGUreu5Pnwu39NiyiIXPgAKyg9z73UMBLoQNBRC7MReFgnckvF+uLyepgX5Cuw3KIzNuD2VttSLGq6b+aa023oHlt82X2UWsjEwMEHNwNoUjCsHMChkF+EcL8uwuC6M1fRtPH+7fjDf/g/446Pm4ZVfKiEr+ymprW8pbuglt97AihG1NyMOfKGVOjMON9HQtw8GcjTlgNjaG5He08DzjqyAJ0Ni3tw1aG9CqogJCrhMMRhd9st15XiOt7/7bm8oEnyVi1M9vPs8NHe0Uh9qaVN85LQC+gKBMSSvSFu9WIfko4YI10N2AmkoOFf0OF0SPQPIeQbX59aZz9jY4zRWxzWyDp2VsdeE28HUWe4yTGgSamLXUAudnD6vg1ksSCSiIBBoPDSNRTC2GKJZjHlkRrNnYy4QpjmH11id8yFsmZX2OZTjtpIbvTV4RHyUlb28FW8Kz4Xu4YRAX3l/9gQDcVlDoNRMr2xrlrPMY6Rz7FL0TLOCd1CJthO8O0EL334CijI1gGhuRBw9+yP4StWnUPp+CZxVp8LcWS/ZDHcIsMIpSsxET12AmG8QX+b9q0M1nUli7EP5PDI0y7gdvVgM5+8VtFaZ/VIQUPQ4bQDrhkiUTkTdolmV79ST1n/9eqDBiOhwuPT5PohcOi04a4NlBrtsJePPPtuRURu2NF0a9twcdXOgG+vHKsTUD6WzKfaGfk6AA6FCl8BS0GwmonC8MBT22hq3lI0WMWILsgYRcGaagyYDSYCFIwgfWFzV3YD30umoVcfN1Rj+AzbUWKWeUix3EGsnrEFVLuK9sjZ+zibBGvG",
    "+l3QXyFoOUZm3VxYm6BIg+y5O6CaijuxWEkB3ZRN6VwgdG2w5xDGbokHzdVEBgAmtCHQMg/ZvPp0XMlOLi0gUDtRVzrP6mNX9dOdjdEWcbSjZOuHRh55ekV5fDS7PIndM7jiaITBFQmFncPcCQUX2ck4R0x7f6Bq3BVeyDKvzWxVVg10cXAR87DhsPRCUB+xD8dW9bBPc4bo/95kwWecTnOtJYbscYUL5xIVX0K5wNeTL5BjDIksQRJz4YYPFVBw6Mtek54/iyYfK8hA4/db/Th2WrLVD1zvaSLCBxVHVi33PavoHxF9yI6KoJS6NRQyYM+mznyaIOOlW6Og2bGDoW5scYuGCCsVV7BHdVwXPMZTd0c3lfyijtGeQiWv/I1cLHsIy81Bcs8QOXQEs106C2yYQwRLget6RVRJgrNkamAydzm7ScBK+ik6CACrzLCPq2+3G9x0p2r+hMi9mHLpHwuR/7lqljHDjiUe87shoz+vKFSQYfvNQQKG6ozwPVEHkDAgs1MDJhTm5iv64SWR7/bQAyHtPTdOWugu7za+sLD2g2XoUQmMPeDW7YTO6FdKOU2YGQzsdbp4gBFZlbWp0eIDkEiiPE6N3ZTo4y5gHPX1f/TVlWvkNofQoq+bVge9IuBB7HuUu5FAm6ccc8eDmCSh8X17oXospNcb7Z0T6VVPzMZAHWbF1boSXine3FEYpCMiFzH6cYCYUxEYDTKeYMYWm6XuPR/R/uzQrydqeOYo1xkFPkQCUKH2nb2ZsjLaCBmvx4JnTLxL3ScIQ43L/+TZFi4fVBiMbx+esY/Y2Awk0C2plWBBhpQexchVh4x0Qi0Hhv6Isb8wVJEEDrGN4GC099EoZBsWWhfu4zAtN9AmeOe2ZgnkphoDzUKNimFz2kmBH8zVJbVh6SMpHlwKcWmo4orr60k+41GLg1J4sgkAsbFqxXTwlPi4jR+aN1c2uGYKRRD2fg9E++yDNZ32z/uDOCxOIlApFYjpWx36Ity13fHAI+lvNzG6cz53CsaPSUYYBNIWTM/zHtfvluNPlAlB5/pE2qPWmBv58Y/Pqcv6AMUWAYGx2Qm1kMyxI2UgN8NTw7hhujLILkYBDxbJWEgT1IPRrjxELJ3SYZlAkiO1OIrK4DYvAb8DMEf8izoHkgDGrPFPKABc6EDag6B8qOnqVWWXS1MpAxZOraITYFXmD3ldpBUrPuuxevKpGsJ/ruXLkYrOCqsWxMecQp+Fx08dIRvJ74VmWKMwEvjAPj7x+rF6LLelVhFhCebcYh/b0QB98fBUUOBgZxzBOdrwofTRBWgIBmE5DnGC48rC3BSn+R0SF/I3KP54qyAhwV+fTdHtywybbgFoBCMO15IBujybjSdVbTfju48Pnz5++tHhkyeHTz8Z/dZurin4841IU/JwmfSTQHmQNXdGLNtDHsAZEoRGD9iDr/01g1hZ7bdzZvIWGHZQD//4x6d0KohRPti0TmnWprbQuwV825WeU5m4sIehATkOm64405tfg0MkknIjh2rJebWAvYueLUz4RK2PLB4UaXecZM7xZwRTw+0xqDUGnpfYtZ6Mw5SEL9UDBxYH/z5IiDqWM5+nceGk08nV5MVk9hKndpvBVBY9qq3nCouJN4wRelLo1+mXgCJy+3ZRWIyEdRXtSr38zcLkGDI/eehQJerp86BOjtuJMW2Sy9AxSGgGXkntnJCks3XV2D9F2FPG6ptvvvnm8PLyGmuniLhZUrmi09a4qyInCAYSwnR0RUFX3rXBFbAP55FRORGbEFcF90799kEe+ZHv5leYSlYfE/S1WaECecQV/ARc5i22CjgUAjSA9NF6AD12/hWXTSG/cKWh6aJQeIPpTSmMFgGOOyumu20NXfwV2QEpGSTsgK4SzPfD8K/hoUsGXuRYomcwp46Di+2L8FUo3tggORd479KRk2ZduJ2cQfCFzqnGjgwKr3vbTaobjmqitSn1lMW9JtehEeX7GTkEIF6dVxzw8N6UORhk",
    "KE+peRTHgq/v/tkhlxFcoyIlR0keDbjsFqPra072M3ExTJvQPDqB9RPBaY9gwGOXaZ9ZwjOMkSdUuG6VOYj7U23QA4sB/6Y08ZaRgTKnzHOI6Y6crJH+nJJuAlUH7U7wAFIaHWF3GIpikkfeuWOaYAeRRV+oalcDcoFaoT5Ci1WKwREk+nCQmSeTJz5oVA1BVapp6fSmZ5wANjCgVs/dWEPtTyB5IUEyACHOGZhIYRECwTqD6T4WGBLl2zXEDWGHEad3a/OU8BkskzTsLlzg0PbGAps1lQt8+Nv/pKJTu9FwdgYOFnH37CmFcETyTsu6WVZm9lcXe79ivi1ps+WWj0huC9srFw02y/lX6pGDVvHboy0myujbd28vrkfY0ZMBReindKgoCsybcCMcatQNFtWe20UwBCHcwhH4wbvk3EYMYIDhUq8HNApYA7vATRxILlZ8c3AOlzYO4g1c59lBpkmn4t7709wwiMLWHiErdiVhhPn9ZPpBFwZaHZmaWV+NOJKiIi57YCVJsYydJxXinhCupiPqO+VsmdRvIai1pp8OgcRHN3Zuc9vcq5tcCz0umSvquihTc1t/u8DrrrmHZPdXcJKGUhWsrp8+fvrs8PGnh0+PrhGYQT2CCW3n84DoHuDZuHv2FDkqtFBapyhuCFYkeUE/fEfbq3SRqplZVIbF0nCSpjT4q/uN4a/wb5LBnf2IUPtEXW9oG9XJePxu9vJtMp3MZl+/eXv6l/JFOh8VdrlqbtrqfrS+H9k0ef7s6CkE6Nccd17YagEY6ijgEf51XefrMjWfVeaft7Yy3OVJAFWmSNsMBMJsdjFAgXzVnZKOgyRuRU/qU3nG6fZxZpcMRCFgXwgTPjwmDB1DO8nY8pFWAXNfyOFTa4sp06GPcUHOGWI3JOkusRmp4/Q9/wq96l+rV+gL8vR3Zz2w3rEqUwt8YGWxKm+XN/3sCSQCwmz6DJrd79YrI3+t9ARAk59rQDk2C9MTsZ9PAWWkJAh/FwEmneMi2B7GF3cmPvRyoGblAtphUNXnCdZ4Au0MReYau6ZvkEOHKGnkwFN8atU0G9h77ryOupuKdpyKqMMXrd2f/A352vUoNXderty0xXKHZIJ3K9eOymHWrstNmWKqyfBmDTWVt8snbbNSUy59JBs3t2giCB6bRUhZ2aWFKMhYt81qvNBkIUi9IT0cZsMjSsizQ7HN0MQDVKjOm6QPu/YnTxHeieCqILclgoj6wM83cJEUpLMWwJY2vnw3uZxcTF4dnpy9Pbl4efj1yxezs6uXh8+ePv/oo8Xj5x99cvPJJ48/fv7J4uMn5rmZf/L8ydGzj48+Cf0c1JVufV1+nMH4PCB5kKIHKX4QnowHR/enRiFVFCZXU9NoymV+HQQh+OHoLN+2SItAVAR1yP+8hU9ga4lTc0jjjvCHaBZ261Y//iAH5McfAlayAwgU35sMPt1uw7ebRvaj/zmp+s/hfROmGgN7wuNnTrXN7xnzdwbuJP3zDfClf+7Leoqlxa7fMMwcbMnMl7Y7wCCnwJFsFd1M1xzAN6t7jYaKCGLoc8722tRVVCMROCL24x5XHzCdVkuojJliBPpe62J8DsmhdhVAiACu5EGzPKqnT/yopg4K6hq8BuEFKxyggiQFTC1jAV6EKFZAZDCI9TwAsTLeNHI0rGN1ivb/FDMaaowm6xUwMUIMfKQu0IAP0GZhJ4sQPsZ7nLP3/Y+7LBqUZ6Tmd7EP+0pKDLc4159tdVdmY5ALwz3nSoCUm1tCEDvmuk6mXkrrwz7dD8Rt3FscqL8COrbmHhVLVebeifF+dEcIutrtThPKBkVRm6nK2N/a1GpzdPSXS/g1iJdusEeRa+9QuowwQPlLFVr22MWmdoUCiPTMt5MJV8Ah/D78i3+HIXYrxbwR2oYIb+o0MpWeoS7c2Ynvg15mygQPTQcLALpOHaDZl6j9k3KNJ/PeFzvuk0Phs3sxdapydfdh6hOSrOq0REujaFfcgeq97Lx/",
    "+Pu/ETpOZtwgjvIi6JkMwpKAW3SrC0DeuRb0lESruZY02FI+NYjkh0IwEFI2EN3pI7XJSypLIvYO4ZvClA18H46hZIAXQiOE95SSYN0Sht+pd7DkKwoq+2aG5JdHTbiTu70u8W6+SB6rRWUtT4mIA+nuaMY8rQTtOT/W2PPhcgqMGwzTuORU0YF4Rd2IPEou5BZ1e69zRRSm6ZlxNyQK6XDU0ER50YAK1/UuQnUUlqe2tC8F6deJqHKqmk33YwAVJf2OpBiIxUZmYE/Dl+4d+KMeqcmB/Mn5fbQHom6jsHWrjwls6nukUsSXm6ZSwRiXUV1Vul7JG4CFIpk0AWB1G358+N3/DZxeFOhkbJaEuGkxOjfkmB7TmPEIgpZVmetmSt0+QFUEbTM5VtpZZSJc8tw5hIg4NTe6zRtp3etz8HgwQmbwIOE443qZ3VTkPlz0J8jFO7Tk+M3IkcIJS5ec87E7+2PhLEONE7SZ//Bv/sAvyDzAwJDmSgeIaxm/DgXQR76pS96q/atuknSnHfb8/z877DUV0rGoThyxAonojIJRFZG57JDtFDt32ZRegW9C8H6PBvcg/IOA0R9jKFJ80AVnH7s7Er48vLBDo3klqVNOoPxUSQm686j6HPQiyAgR9EFcdOksOnb/wmPtSBOEjU2KZIa+baUwJtET4K47aE59W3VU/SzsuKHe/ql7WSxe//D9H/ZpK+7vHPn07GQ/qM8RjLDvKRcNwKBDPBg1f01ISxDaImy+63qzy3UhMY8j7clLCuu5lqR9phrH5OLyEC2DE7GdKkbxOM4XBxWMXDcbcJwPv5ycfj25UKdn715MXg1979RdJhEOnOMvFmVKgCmJ8Gtu7SPGVQdRs4WJ5d8M4i1efgc2E/hKoMh2NjOQffWOW/yFSoQTeZ00HwmvWJms3iAi1q6xAmy26+ZkUTh7LnZEgwxRZ/K/Do85RvHpGVBGiRnF8cmM01VglpytkUr61HZPFgiZbvtJGg0n+V2lUgjo2dmRoJf/fBDLODd5fx7CVphTbMtEbdBQjvURgSTNUntrciRyS3y7UOoOes9nLYCBgf9FuUx/7YGHTOFUg010LD0S1GedE0mYK3dDeFVoo5g57goZG2JVR0gWEzhRpFHP/dpRg5l3V5PLSaxOz746m53FIBYGQUcR6P4YKCQ2BD/8m/9EfBt05yAg14PVMfshIlm4nXvQnn132/VYqg1b6UMnnhw5KAS9j270HWjcAb8SGqUB02KgJ1DIuR92AEIuyiSt27hdJ78MQ5pr+a30Mrc9WkfV1PPjoATf4mNwfk/dr0MHkgIybUFWopSs4618U4kQFMmuCVN+Qq2X6ziAvhLFV3/8wfG1yMn68QfB8lEXefiAfeXYh/rYieb5jhiCnAiW+sBhqY879fxdqPyx+hxqlxYmce3sCe58c0P6iUSKTNM+R54gKLwPxHfkn7GyltLSWK0xD4fC4VHIYEfiUWztHWQDHPn9aV6LRDqXozHaB5FzuAy95QYzeVOuDCzg4TCH2HIONVCs3gBeDNTxmxez8QXuZXoeVZi+NRm++QFkkAy2nsPago1hbkPnd+3odH7M5i9Vefid2Amwy51QZaAVECDR2UVjgjnZdlyggeOMIS58j9Vl56yDqJ4NouMuNkOt4bjjC8y9DxyCeYfuDp+iTrmLx9RCWFE27JWFihbatj/+wJQWB75s0+9X2GgtABGxnllkh6QRetZCIkDjuNcenl+pK3oSD59GNIoaq0uLJtGYWqmOuUzUsaN++P4/qw/f/xcCfLs6Hq7J7RQLZ94o4sg5qulR0DvNkfNJ2Z9HqPuG9bFj8vT2SoiQ31Tljc2dEogGvZAjvGKrouFrrEXBew2DFqXs92aO3NOPCrlP5aGJ6tAZdgIP9Lt7HbCIe9a8kAC0RqeHynyoNMo9jOKF7iQQIqC3uCP1ZbgHA9tHuAiRNXmrDsXRaS87dHXEqWsk/d+iakjUFTMLoNjgogxsVe45eU7L",
    "rEXeBs5NUd0I/AtJukZ7v1JCL+WXdpu08B7eIutix3okpYifQcXOKek/TU8oDez6BIWCufdl6RQjddvrp5kcHRcRqn2x7XdnADH0gN5fZeo1YG930Bi6I4yv9z/Qb6Vfv9e3du6CjTQuX4iEiTgp0w9ro3tE2VQUSUW5ceetYqfhNpW907VFplYOXjMp8lyCnmjH2EVZMOA5Mxto4tWPEPe3ssvIU6pNsoyEneCIyiBRGjL7wPamqwZkMdJmHxJZgHiUnA3J2qpGVi2YlKPTmArefI1bv/jMNyLrNnbODLsvAUQHmi7m4IOlwXGBW0PIhsHbYaoa+dsHMVdeSdFaSJBNzNeeycX1rUUOtXMPlZOyNc+LTex5woeHNiUqFdxvUQ+gSmFNSO0Pkr1DyMkXZAZ8haL9kgT8dmncMOmyMnHc7MXk1eS1Sxz2EoowlOHnUHUXTNNQIo54c6zJ64Ry061n+Ja5HC/FH33W4V6j38oxkhsgVIrZuKoW6gkg2XT0mFHtOD4UcMOkV0/4l5LHnre1LUxd53quIlo+joc5eTaQ3i4VW0PpltmFT2K7JBML1G294TaPVBrW/1GTe5dIIruSYwye09+QCQb7fE21IUwIS0yhyDiOr4x4O64B5HAimF5bQNHO8SSCwRBQD688PjvtTRy1tyafAHiXl4hdGxIpANVfImURKsGdaFBHSwlXkz7hKvGNrqniAnMAsl2o0eS4w7m188YSBsb6xX1uKA7FF6LeqWMlvNfuQOQRzuqiXyRxFBRJ7EYudiFQD5crCCCk39QPt9uW5ghhOQhN4g6SBHchUC2UDIisKAxUPPGshGJBGgQcjQCrhxWLgIEnN/QVInY80mESTG3QE521SbCFECHImMWsa5x6ktFcKA4IQOSMWG9udvkjE78Jwh6ThPMQb9I9jYfJJAGFrkKq4Jk4rmsDdNhg2Zxaj9UQ7lxMzEnVcEIF8j7J4mo3Q4YL7Cy38/AOCVdKmDtk7BDVxikHVOrdtg2dwge4992Rj1afWnL0vwvIsamqHEC8cAw4moCmDXc1CcMFaP75q1VEvpDUY3K4m2IX0ExBfceAFlLjCfW/yMtiYQhTGtwbaOrYq5TIX5BSccHuBliExVoeb+C8NYiUZydBiFq7obKtMJl/1oH7UgD9XBhPOWmSPWiQoDgkryqRvnZdU7lvR0Xd2ivSmAMgtCM9LqWZ3WzUkD1FlIMnu6L8khLYRpd9B1hKmwTtgMkjfiQQCHB5ysokYRfgykBXFPK2mczLRS4oT4BTxOLSJxWOXSahm7nfjRUYXp6oQ3U6Obv4Rp28enlyrs5eD0Maq25Tw59IOoy7Ueixu1hizN/hwA566H/ODtguAee4R2nE0TcJYEaoBU/DdKXY6/RenZiiNI50ATX1HYWnKRox3k6YcZg7kxYZ8DckiFzWuP2JTDYLNK++xe1kWLPEQKW9J9hGCxp0L+z2nTrtRitcgEJcvwOxNv68KNuow8AYVjonIarRX/Idcwmm1muMMUfWsKmrHgcxrT6Hqoqw5JBJYXKK6dNjwL7zXPup7XBS0sOZ9mvL5+vm43dc8F2IpnAhCF+qBccdfZVB3HMeOWxx4DgEXLZoHNaYeYyhFKeJcYRtPWrAdkvPhC5FwNBtCt8Fmi8IlCLFlNjWnF2eIMCAxDlvgEGyKwpAF3+nLssCqgOwHgoma9izUYcuqso7K7iHSM2BBCND+xQoKySsh70xIK44fvNi5khEJCIoeyIW03rURcZKfTQ02QnFB+8G8EpdRBmng4O4jmGF/gTtGYiVR67lKm8z3qpYXE52+83NoEuBxSIGj3gngJgEscRpVd6aBWV0Ze19UP872WxjFVYr+gv64AI8skkvGKi+o9xhiOJjAQMtSIKILKnBh7poDGJvz5xoIBtGF4cpWUZd9MeadXaGZcUUfN6KX2Ks26A6hhEedxKafdZdLkqUEDrXasP7/S+nZy8mV5OL88nr/xWxzPTaYTvkQAgJ",
    "446IROb8IKNby5dbFuO6x1vHPcH1HNhb1sSRFBq0Q2cAvxXMmgM2CJ8LFi4fdvRcVyd2NCBIb6S114VtrEZM1s0N0wK6PdGphhtABIyQay63EeKefMNy3x4aPta26SnWqKPfZYxh97fhIFTzrKS7r9P7kvn7grVx93Uqnl4ZhodyDH95rDrYru6QvjYmy++HWO7A7anF978si2aV36u3ZlNWTXeehHoKFfx+70qAEYwCAi03hUTfmJnDI9+2/MnzD9///umTQWhUAtyvE+faRnLyIB2IKrgisJ/DS8OAj7+PS+KCVT6h2Bjk2Uh8CYb6O8A6QdzP9vrg+Q546zLViFggOx7KzojhEYHkIE+DBI7g2sXg6CSowXKBlQwAUXgwDtS0rRHTDHqUx8EARhfogUA58HqAMwa1jofgfcFFBApfCdZM3oz7R+yQP+g7jP0J7wujiCS2l0eHBD2bOTRcd1TOXy7QOOHS2F/8wlPnBKKVqYKE9QULQe6gPeeLUGccIGOtcL13s/ySpGuTnjKKA70ce77XwAijjny59uiLLsIvAOFOFouyLYBlxXvY8e5cP6X5g0HCvgak4I4SlzA5zpZLzKerky1HxhN5BcpOoS5/IRLjpOMidmR5rC5AH02FKkWO/UHHjh4EoE0BJjpbrt9kPPZ9671dwT4o4inGDK+gfovuh8Qre3Ozy3ljX40nw1NdyhMGcQjyV2eMKaWmoMj5X9Y6R6fY6nsddh0VdvQDlW3lj3luw6mACuKOXeLbrWxbKNGG/gHxxf9mwOJlMayCIQxwn7bG1nULMAeT2ztTYU3cIO7zjuJM3AXTHXReoZGGU8qIETTVHtqOfA0EV0N8y9DDUTo//zlQFQS17DmKyzs/XyjFfq4xB58G/oP/IiKWcQEpVMSZ8ECol/UU0Xl95h8uFRvdz7DHz2DkBj924f6N69eDL/FACmzb34kDdrNObqzryYTwa0+Lj+HJsJhg90v2iF9Q+BRNuwpCqSF7hjB9oF7yzRgpaxTUUHNhCZFwoD6hTnC4CRkFc6jr2i5DEMxw6wQPYwfO44pujCVRRaPwQ4hIgeBsvdELE3RCkZJAyswyMQDeiPx7jLp1VI13LR1LeU8eoOLB6ipcT9aGYSzL9Y7fCrztAF4G3QE7bFqxIxoaQ6xrfOmKb3wwYmvCkt0oVo7zCPqf1oGwpFSHII/clpHSndiLjtF2gKYPRAi8Vz4rwxB+Phgm7mVD5bk7WoBdFwBByig29HQ7VM//yjOphwgG0Uqzq7fvzq/evVXnby7fvT67mswwBMX+yp9UlUKm6pTa7M1URcCECeG9DqRsW6Fua5jdmlPK7FAUE8/g7thAotbB5G6RVOa7PPRjxYTyrLu49VN46YwTwBOOACIE5RVBi9GroS+CzEDkCt48B6TjiX11+OSZqsepevXo40Ho/Hc3Quz1Qdzz92GPiHZgXocxthaFaLkuxrdtBZkvcok9FPtL+vjdul3HUCvdqhfUvfu1qYCmb6bztIyhRBqede4KC0AuAO9Jjhb1elOZFaz9TawmIC3OAU51Npucq6Png+OQ4SZWC6ifHE9PP2dDhTYfftlFM7HSSnxGqqvhvdp/UNVXpi7baoFdBwN1H3NXWmcLeNruw7Ah+pRFWKwupl/GdKLYsHnRZo0NPgEQAJ7C7kHz+pvoRvyRnIoSD53TpMvrr9mY/OlkgkRXXFgl+ZlRle2wSZildoS2+BfkeljDcmPYYx+OCaImYZwE96djBIOpdU5Vv5IHSafDo+1qMwiJzMADIk6CInxyKVIrjdujPip6gN/ixoscEpphHqmlnRd8gbL0zRTJINC99b7M7M30WIwg4ROESynF1Umd/MPf/w3cKAySQws7ZLcRUhYX8zxWaL/LxeWiHhNp03iW29TU48+xvyP/vF8mJbcVUR7E6Ud7QDwPSJ6ANX6M/rq5JyuaNFDIVb5wzi+3DhGi9l/8AtpJOlhCUOucmXWbWobQ731pMwpm",
    "EsHNzjTwT7Hl/GxiPJ9lDmFH5IUye8KBZxdx1t6IRohq3PlZbv9JvlKKC5F6A6wab2/53Rurs9NDwudTStoTWKRWXdfVYryAfsVLTH0TR409DChpVHRdbKCLdt3oPOdL8CPoBY8XAgnIJXZwmlPprUrBsoa+auOTXLepCRYxQ0ZIYlV068Bl9LAfDYCFgr5uB6ou87aGqqHrL968+eLi5bcnF2cvX199e3bqum/Z2l4njn7mSBXlSH3ivuVgAMsEbLkRNLV10T0307Qy/nQk6royqa3Movm2rey3wAuim8XqOhHGBzBxgS2hrOxvTarkavXu7Vk9ZKMWAPq2VtfCAPDh+z8ELA5d5oRrYYteoieztpQusITsBzQwPddn4Blr68J1PdQAAmX2CUBJ0+IYoveHCbsnoIgBM2CYgv4h9+lAeiqRa0T3/qkeb8NEnbn2DLIqh0NuyoDtL1148QHuhEgW9wku7nOUgkLB4cEs2236qHJzOEGXxKTqqhwGhyfYQOT1IAgN9wlTlKGD8JAjIs1TfmsLNXxrdKpagOox4yk+wRaLvEW8D95w6B4pfalw9najP+TSlWBFYCaFbkcmBAip4BwN9zOT6rx9r6ta7w85e9aHmXS7huKzz79Slyffnn/lHrdBCM6uZz3VTKpyhxQ9Jue9fY03uB4EiQNJGuw77AnJgA/f/8E9SPbHFkRqB14lYU6yfkrB11UEfLmuA+ufgi6xTqQFvOQwlasXo1oRtGUw/c71swEBCLwHV5Il8rWAs4IkAWjSJxDRJkjTaLuVFi7WJTyd14kf1V0sNJaQNSlRJyZTR6JF8AvklBQYj95s6FPK+04Wjb3TjUnlletFuTESqcX2R32uAUfKhgkOwHHwrb/AKyfTM5dTPnxZgLXqT+nRAEfj1mjV24buwufgdBp8Jcd3AMZTQ1KVW60xMeUwqGnqNONwFijKHSzAoAkKyWT9Qz+m0blNfD199+Li7IRZzN7d2p6t1Gu1S4eVGQyB7F86Di+ZxzCzAM56/vgxvdAYa5+hQtA7FzxWbnLgptY1//MUzHmZ2UpdL9Lith4tfPBmUa6vVbRp60Znmm/K3XiI8Z8gLCezr8L4Bxuao72hSHMstg2j8NjV1xWkB0YuWC1iVQoxLn99TKaO+zQ0Kz3THKUd92/hkOZ6n3l2HQ/D/zdoCQE+wRc0q6cFALS5g+ViJAEA",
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
      version: "MCFITUR-6b",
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
var mcAdminPage = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>Pusat Kendali \u00b7 Muamalah Circle</title>\n<link rel=\"icon\" href=\"/logo.png\">\n<style>\n:root{--g:#0D5C48;--g2:#0a4a3a;--bg:#F4F7F5;--card:#fff;--line:#E3EAE6;--tx:#16241F;--mu:#5B6B65;--warn:#B26508;--red:#B42318;--yel:#8f6a06}\n*{box-sizing:border-box}\nbody{margin:0;font:14px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;background:var(--bg);color:var(--tx)}\na{color:var(--g)}\nbutton,input,select,textarea{font:inherit}\n.hidden{display:none!important}\n/* login */\n#login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(160deg,#0D5C48,#0a3d31)}\n.lbox{background:#fff;border-radius:18px;padding:32px 28px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:center}\n.lbox img{width:64px;height:64px;border-radius:14px}\n.lbox h1{font-size:20px;margin:12px 0 4px}\n.lbox p{color:var(--mu);margin:0 0 18px;font-size:13px}\n.pin{width:100%;font-size:26px;letter-spacing:.4em;text-align:center;padding:12px;border:2px solid var(--line);border-radius:12px;outline:none}\n.pin:focus{border-color:var(--g)}\n.lerr{color:var(--red);font-size:13px;min-height:20px;margin:10px 0}\n/* layout */\nheader{background:var(--g);color:#fff;display:flex;align-items:center;gap:12px;padding:10px 18px;position:sticky;top:0;z-index:5}\nheader img{width:32px;height:32px;border-radius:8px}\nheader b{font-size:16px}\nheader .sp{flex:1}\nheader a,header button{color:#fff;background:rgba(255,255,255,.14);border:0;border-radius:8px;padding:6px 12px;text-decoration:none;cursor:pointer;font-size:13px}\n.wrap{display:flex;min-height:calc(100vh - 52px)}\nnav{width:230px;background:#fff;border-right:1px solid var(--line);padding:12px 8px;flex-shrink:0}\nnav .grp{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);padding:12px 10px 4px}\nnav a{display:block;padding:8px 10px;border-radius:8px;color:var(--tx);text-decoration:none}\nnav a.on{background:#E6F0EC;color:var(--g);font-weight:600}\nmain{flex:1;padding:22px;max-width:1150px;min-width:0}\nh1{font-size:22px;margin:0 0 4px}\n.lead{color:var(--mu);margin:0 0 16px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:16px}\n.card h3{margin:0;font-size:15px}\n.card-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px}\n.grid .card{margin:0}\ntable.t{width:100%;border-collapse:collapse}\n.t th,.t td{text-align:left;padding:8px;border-bottom:1px solid var(--line);vertical-align:top}\n.t th{font-size:12px;color:var(--mu);font-weight:600}\n.scroll{overflow-x:auto}\n.btn{background:#fff;border:1px solid #C9D6D0;border-radius:9px;padding:7px 14px;cursor:pointer;color:var(--tx)}\n.btn:hover{border-color:var(--g)}\n.btn-p{background:var(--g);border-color:var(--g);color:#fff}\n.btn-p:hover{background:var(--g2)}\n.btn-s{padding:4px 10px;font-size:12.5px}\n.btn[disabled]{opacity:.6;cursor:wait}\n.inp,textarea,select{width:100%;padding:8px 10px;border:1px solid #C9D6D0;border-radius:9px;background:#fff}\ntextarea{resize:vertical}\n.inp:focus,textarea:focus,select:focus{outline:2px solid #BFE0D3;border-color:var(--g)}\nlabel.f{display:block;margin:10px 0 4px;font-weight:600;font-size:13px}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.row>*{flex:1;min-width:120px}\n.acts{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}\n.badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:600}\n.b-green{background:#E3F4EC;color:#0D6B4A}.b-red{background:#FDECEA;color:var(--red)}.b-yellow{background:#FFF4D6;color:var(--yel)}.b-gray{background:#EEF1F0;color:var(--mu)}\n.help{background:#F0F6F3;border-left:3px solid var(--g);padding:10px 12px;border-radius:0 10px 10px 0;color:#2b3d36;margin:0 0 12px;font-size:13px}\n.warn{background:#FFF7E8;border-left:3px solid var(--warn);padding:10px 12px;border-radius:0 10px 10px 0;margin:10px 0;font-size:13px}\n.small{font-size:12.5px}.muted{color:var(--mu)}.faint{color:#8A9993}\n.empty{text-align:center;color:var(--mu);padding:24px}\n.sk{height:14px;background:linear-gradient(90deg,#eef2f0,#f7f9f8,#eef2f0);border-radius:6px;margin:10px 0;animation:sk 1.2s infinite}\n@keyframes sk{0%{opacity:.6}50%{opacity:1}100%{opacity:.6}}\ncode{background:#EEF1F0;padding:1px 5px;border-radius:5px;font-size:12px}\n#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#16241F;color:#fff;padding:10px 18px;border-radius:10px;z-index:50;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.2)}\n#toast.err{background:var(--red)}\n#modal{position:fixed;inset:0;background:rgba(10,30,24,.45);display:flex;align-items:flex-start;justify-content:center;padding:6vh 14px;z-index:40;overflow:auto}\n.mbox{background:#fff;border-radius:14px;max-width:620px;width:100%;padding:18px}\n.mbox h3{margin:0 0 10px}\n.sw{width:18px;height:18px;accent-color:var(--g)}\n.bar{display:flex;align-items:flex-end;gap:2px;height:90px;margin-top:8px}\n.bar div{flex:1;background:#8CC5B0;border-radius:3px 3px 0 0;min-height:2px}\n.mt{display:none}\n@media(max-width:820px){nav{position:fixed;left:-260px;top:52px;bottom:0;z-index:20;transition:left .2s;overflow:auto}nav.open{left:0;box-shadow:0 0 40px rgba(0,0,0,.2)}.mt{display:inline-block}main{padding:14px}}\n</style>\n</head>\n<body>\n<div id=\"login\" class=\"hidden\">\n  <form class=\"lbox\" id=\"lform\" autocomplete=\"off\">\n    <img src=\"/logo.png\" alt=\"\">\n    <h1>Pusat Kendali</h1>\n    <p>Website MIS Muamalah Circle \u00b7 khusus admin</p>\n    <div id=\"lnote\"></div>\n    <input class=\"pin\" id=\"lpin\" type=\"password\" inputmode=\"numeric\" placeholder=\"\u2022\u2022\u2022\u2022\u2022\u2022\" autocomplete=\"current-password\" maxlength=\"64\" required>\n    <div class=\"lerr\" id=\"lerr\"></div>\n    <button class=\"btn btn-p\" style=\"width:100%;padding:11px\" id=\"lbtn\">Masuk</button>\n    <p style=\"margin:16px 0 0\"><a href=\"/\">\u2190 Kembali ke website</a></p>\n  </form>\n</div>\n<div id=\"app\" class=\"hidden\">\n  <header>\n    <button class=\"mt\" id=\"mt\">\u2630</button>\n    <img src=\"/logo.png\" alt=\"\"><b>Pusat Kendali</b><span class=\"small\" style=\"opacity:.8\">Muamalah Circle</span>\n    <span class=\"sp\"></span>\n    <a href=\"/\" target=\"_blank\" rel=\"noopener\">Buka website \u2197</a>\n    <button id=\"logout\">Keluar</button>\n  </header>\n  <div class=\"wrap\">\n    <nav id=\"nav\"></nav>\n    <main id=\"view\"></main>\n  </div>\n</div>\n<div id=\"toast\" class=\"hidden\"></div>\n<div id=\"modal\" class=\"hidden\"><div class=\"mbox\" id=\"mbox\"></div></div>\n<script>\n\"use strict\";\nconst TABS=[\n [\"Tahap 1 \u00b7 Sistem\",[[\"kondisi\",\"\ud83e\ude7a\",\"Kondisi Sistem\"],[\"menu\",\"\ud83e\udded\",\"Menu & Fitur\"],[\"database\",\"\ud83d\uddc3\ufe0f\",\"Database\"],[\"cadangan\",\"\ud83d\udcbe\",\"Cadangan\"]]],\n [\"Tahap 2 \u00b7 Orang & Konten\",[[\"pengguna\",\"\ud83d\udc65\",\"Pengguna\"],[\"akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"divisi\",\"\ud83c\udfe2\",\"Divisi\"],[\"landing\",\"\ud83c\udf10\",\"Landing Page\"]]],\n [\"Tahap 3 \u00b7 Otomatis & Laporan\",[[\"otomatis\",\"\u23f0\",\"Email & Pengingat\"],[\"log\",\"\ud83d\udcdc\",\"Log Aktivitas\"],[\"statistik\",\"\ud83d\udcc8\",\"Statistik\"]]],\n [\"Akun\",[[\"keamanan\",\"\ud83d\udd11\",\"Keamanan & PIN\"]]]\n];\nconst KEYNAME={access_cfg:\"Hak akses menu\",kendali_db:\"Pengalihan database\",kendali_menu:\"Menu\",kendali_ops:\"Daftar operator\",kendali_cols:\"Patokan kolom\",landing_cfg:\"Landing page\",div_calendars:\"Kalender divisi\",notifcfg:\"Notifikasi\",vol_cfg:\"Pengaturan volunteer\",proj_tpl:\"Template proyek\",lp_ops:\"Operator landing page\",acc_ops:\"Operator akun komunitas\",fin_rek:\"Rekening keuangan\",admin_div:\"Data divisi\",admin_remind:\"Email & pengingat\"};\nconst $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst help=h=>`<div class=\"help\">${h}</div>`;\nconst sk=(n=3)=>Array.from({length:n},()=>'<div class=\"sk\"></div>').join(\"\");\nconst fmt=d=>{if(!d)return\"\";const x=new Date(d);return isNaN(x)?String(d):x.toLocaleString(\"id-ID\",{day:\"numeric\",month:\"short\",year:\"numeric\",hour:\"2-digit\",minute:\"2-digit\"})};\nconst today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);\nlet tt;function toast(m,err){const t=$(\"#toast\");t.textContent=m;t.className=err?\"err\":\"\";clearTimeout(tt);tt=setTimeout(()=>t.className=\"hidden\",3800)}\nfunction busy(b,on,label){if(!b)return;if(on){b.dataset.l=b.textContent;b.disabled=!0;b.textContent=label||\"Menyimpan\u2026\"}else{b.disabled=!1;b.dataset.l&&(b.textContent=b.dataset.l)}}\nfunction modal(title,html){$(\"#mbox\").innerHTML=`<h3>${title}</h3>${html}`;$(\"#modal\").classList.remove(\"hidden\");$$(\"[data-close]\",$(\"#mbox\")).forEach(b=>b.onclick=closeModal);return $(\"#mbox\")}\nfunction closeModal(){$(\"#modal\").classList.add(\"hidden\")}\n$(\"#modal\").onclick=e=>{e.target.id===\"modal\"&&closeModal()};\nasync function api(path,{method=\"GET\",body}={}){\n  const r=await fetch(\"/api/admin/\"+path,{method,credentials:\"same-origin\",headers:{\"Content-Type\":\"application/json\",\"X-MC\":\"1\"},body:body?JSON.stringify(body):void 0,cache:\"no-store\"});\n  const j=await r.json().catch(()=>({}));\n  if(r.status===401&&j.login){showLogin();throw new Error(j.error)}\n  if(!r.ok||j.error)throw new Error(j.error||(\"Gagal (\"+r.status+\")\"));\n  return j;\n}\nconst K=p=>api(\"k/\"+p), KP=(p,body,method=\"POST\")=>api(\"k/\"+p,{method,body});\n/* ---------- login ---------- */\nasync function boot(){\n  let s={};try{s=await api(\"session\")}catch(e){}\n  if(s.ok)return showApp();\n  showLogin(s);\n}\nfunction showLogin(s){\n  $(\"#app\").classList.add(\"hidden\");$(\"#login\").classList.remove(\"hidden\");\n  if(s&&s.configured===false)$(\"#lnote\").innerHTML=`<div class=\"warn\" style=\"text-align:left\">PIN admin belum dipasang. Minta pengelola Cloudflare menambahkan rahasia <code>ADMIN_PIN</code> (minimal 6 angka/huruf) di Worker website.</div>`;\n  setTimeout(()=>$(\"#lpin\").focus(),50);\n}\n$(\"#lform\").onsubmit=async e=>{e.preventDefault();const b=$(\"#lbtn\");busy(b,!0,\"Memeriksa\u2026\");$(\"#lerr\").textContent=\"\";\n  try{await api(\"login\",{method:\"POST\",body:{pin:$(\"#lpin\").value}});$(\"#lpin\").value=\"\";showApp()}catch(x){$(\"#lerr\").textContent=x.message}busy(b,!1)};\n$(\"#logout\").onclick=async()=>{try{await api(\"logout\",{method:\"POST\",body:{}})}catch{}location.reload()};\n$(\"#mt\").onclick=()=>$(\"#nav\").classList.toggle(\"open\");\nfunction showApp(){$(\"#login\").classList.add(\"hidden\");$(\"#app\").classList.remove(\"hidden\");route()}\nwindow.addEventListener(\"hashchange\",route);\n/* ---------- router ---------- */\nfunction hashParts(){const h=location.hash.replace(/^#\\/?/,\"\");const [p,qs]=h.split(\"?\");return{tab:p||\"kondisi\",q:new URLSearchParams(qs||\"\")}}\nasync function route(){\n  if($(\"#app\").classList.contains(\"hidden\"))return;\n  const {tab,q}=hashParts();\n  $(\"#nav\").innerHTML=TABS.map(([g,items])=>`<div class=\"grp\">${esc(g)}</div>`+items.map(([k,i,t])=>`<a href=\"#${k}\" class=\"${k===tab?\"on\":\"\"}\">${i} ${esc(t)}</a>`).join(\"\")).join(\"\");\n  $(\"#nav\").classList.remove(\"open\");\n  const v=$(\"#view\"),f=PAGES[tab]||PAGES.kondisi;\n  const meta=TABS.flatMap(x=>x[1]).find(x=>x[0]===tab)||TABS[0][1][0];\n  v.innerHTML=`<h1>${meta[1]} ${esc(meta[2])}</h1><p class=\"lead\">${esc(LEADS[meta[0]]||\"\")}</p><div id=\"pg\">${sk(4)}</div>`;\n  try{await f($(\"#pg\"),q)}catch(e){$(\"#pg\").innerHTML=`<div class=\"card warn\">\u26a0\ufe0f ${esc(e.message)} <button class=\"btn btn-s\" onclick=\"route()\">Coba lagi</button></div>`}\n}\nconst LEADS={\n kondisi:\"Cek apakah semua sambungan website sehat, dan lihat error terakhir.\",\n menu:\"Nyalakan/matikan menu, ganti nama dan ikon menu di website.\",\n database:\"Daftar semua database & halaman Notion yang dipakai website. Cek kesehatan atau alihkan ke database lain.\",\n cadangan:\"Setiap perubahan pengaturan otomatis dicadangkan. Pulihkan kapan saja, atau simpan ke file.\",\n pengguna:\"Tambah, ubah, aktifkan atau nonaktifkan anggota yang boleh masuk website (database Akses Website).\",\n akses:\"Atur menu mana yang boleh dibuka oleh setiap peran. Koordinator selalu bisa membuka semua menu.\",\n divisi:\"Ubah nama tampilan, ikon, dan folder Google Drive tiap divisi.\",\n landing:\"Ubah isi halaman depan website (muamalahcircle.my.id) tanpa kode.\",\n otomatis:\"Atur email otomatis, pengingat deadline, jam check-in, dan mode notifikasi.\",\n log:\"Catatan siapa melakukan apa di Pusat Kendali, error website, dan riwayat aktivitas anggota.\",\n statistik:\"Seberapa sering website dan tiap fitur dipakai anggota.\",\n keamanan:\"Ganti PIN admin dan atur operator Pusat Kendali di dalam dashboard.\"\n};\nconst PAGES={};\n/* ---------- TAHAP 1 ---------- */\nPAGES.kondisi=async el=>{\n  const e=await K(\"status\");\n  const ok=(t,n)=>`<span class=\"badge ${t?\"b-green\":\"b-red\"}\">${t?\"\u2713 \"+(n||\"Baik\"):\"\u2715 Bermasalah\"}</span>`;\n  el.innerHTML=`<div class=\"grid\">\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udd0c Sambungan</h3><button class=\"btn btn-s\" id=\"ref\">\ud83d\udd04 Segarkan data website</button></div>\n   <table class=\"t\"><tbody>\n   <tr><td>Notion</td><td>${ok(e.notion.ok,\"Tersambung\")}${e.notion.msg?`<div class=\"small muted\">${esc(e.notion.msg)}</div>`:\"\"}</td></tr>\n   <tr><td>Google (Drive, Kalender, Gmail)</td><td>${ok(e.google.connected,\"Tersambung\")}${e.google.account?`<div class=\"small muted\">${esc(e.google.account)}</div>`:\"\"}</td></tr>\n   <tr><td>Penyimpanan Cloudflare (KV)</td><td>${ok(e.kv,\"Aktif\")}</td></tr>\n   ${Object.entries(e.secrets).map(([k,v])=>`<tr><td class=\"small\">Rahasia <code>${esc(k)}</code></td><td>${v?ok(!0,\"Terpasang\"):'<span class=\"badge b-yellow\">Belum dipasang</span>'}</td></tr>`).join(\"\")}\n   </tbody></table>${help(\"<b>Segarkan data website</b> mengosongkan ingatan sementara website, supaya data terbaru dari Notion langsung terbaca. Aman ditekan kapan saja.\")}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udccb Ringkasan pengaturan</h3></div><table class=\"t\"><tbody>\n   <tr><td>Database yang dialihkan</td><td><b>${e.overrides}</b> <a class=\"small\" href=\"#database\">atur \u2192</a></td></tr>\n   <tr><td>Menu yang dinonaktifkan</td><td><b>${e.menuOff}</b> <a class=\"small\" href=\"#menu\">atur \u2192</a></td></tr>\n   <tr><td>Versi fitur</td><td>${esc(e.version)}</td></tr></tbody></table></div>\n  <div class=\"card\" style=\"grid-column:1/-1\"><div class=\"card-h\"><h3>\u26a0\ufe0f Error terakhir</h3></div>${e.errors.length?`<div style=\"max-height:320px;overflow:auto\"><table class=\"t\"><tbody>${e.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t||\"\"))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||x.error||JSON.stringify(x)).slice(0,240))}</div></td></tr>`).join(\"\")}</tbody></table></div>`:'<div class=\"empty small\">Tidak ada error tercatat \ud83c\udf89</div>'}</div></div>`;\n  $(\"#ref\").onclick=async ev=>{busy(ev.target,!0,\"Menyegarkan\u2026\");try{await KP(\"refresh\",{});toast(\"Data website disegarkan \u2713\")}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n};\nlet DIVS=null;async function divs(){return DIVS||(DIVS=(await api(\"div\")).items)}\nfunction menuCatalog(){const a=[[\"Utama\",\"#/\",\"\ud83c\udfe0\",\"Beranda\"],[\"Utama\",\"#/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Saya\"],[\"Utama\",\"#/monitoring\",\"\ud83d\udcca\",\"Monitoring Divisi\"],[\"Utama\",\"#/struktur\",\"\ud83e\udec2\",\"Struktur Komunitas\"],[\"Utama\",\"#/leaderboard\",\"\ud83c\udfc6\",\"Rapot & Apresiasi\"],[\"Utama\",\"#/ringkasan\",\"\ud83d\udcca\",\"Ringkasan Bulanan\"]];\n for(const d of DIVS||[])a.push([\"Divisi\",\"#/divisi/\"+d.key,d.over.icon||d.base.icon,d.over.name||d.base.name]);\n a.push([\"Kegiatan & Keuangan\",\"#/keuangan\",\"\ud83d\udcb0\",\"Keuangan\"],[\"Kegiatan & Keuangan\",\"#/volunteer\",\"\ud83d\ude4b\",\"Proyek Relawan\"],[\"Kegiatan & Keuangan\",\"#/proyek\",\"\ud83d\udcc1\",\"Proyek\"],[\"Kegiatan & Keuangan\",\"#/repliz\",\"\ud83d\udce3\",\"Repliz \u00b7 Media Sosial\"],[\"Administrasi\",\"#/akun\",\"\ud83d\udd10\",\"Request Akun\"],[\"Administrasi\",\"#/pengajuan\",\"\ud83d\udcd1\",\"Pengajuan\"],[\"Administrasi\",\"#/rapat\",\"\ud83d\udcc5\",\"Rapat & Agenda\"],[\"Administrasi\",\"#/laporan\",\"\ud83d\udcdd\",\"Laporan\"],[\"Administrasi\",\"#/landing-admin\",\"\ud83c\udf10\",\"Kelola Landing Page\"],[\"Administrasi\",\"#/pendaftaran\",\"\ud83d\ude4b\",\"Pendaftaran Anggota\"],[\"Administrasi\",\"#/hak-akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"Administrasi\",\"#/lihat-sebagai\",\"\ud83d\udc40\",\"Lihat sebagai\"],[\"Administrasi\",\"#/statistik\",\"\ud83d\udcc8\",\"Statistik Penggunaan\"],[\"Data & File\",\"#/data\",\"\ud83d\uddc2\ufe0f\",\"Pusat Data\"],[\"Data & File\",\"#/sop\",\"\ud83d\udcd0\",\"SOP & Panduan\"],[\"Data & File\",\"#/workspace\",\"\ud83d\udcc1\",\"Google Drive\"],[\"Bantuan\",\"#/panduan\",\"\ud83d\udcd8\",\"Panduan\"],[\"Bantuan\",\"#/akses-request\",\"\ud83d\udd10\",\"Permintaan / Pengajuan Akses\"],[\"Bantuan\",\"#/feedback\",\"\ud83d\udcac\",\"Feedback Website\"],[\"Bantuan\",\"#/riwayat\",\"\ud83d\udd75\ufe0f\",\"Riwayat Aktivitas\"],[\"Bantuan\",\"#/pengaturan\",\"\u2699\ufe0f\",\"Pengaturan\"],[\"Ruang Relawan\",\"#/v\",\"\ud83c\udfe0\",\"Dashboard Relawan\"],[\"Ruang Relawan\",\"#/v/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Relawan\"],[\"Ruang Relawan\",\"#/v/project\",\"\ud83d\udcbc\",\"Project Relawan\"],[\"Ruang Relawan\",\"#/v/struktur\",\"\ud83e\udec2\",\"Struktur Relawan\"],[\"Ruang Relawan\",\"#/v/laporan\",\"\ud83d\udcdd\",\"Laporan Relawan\"],[\"Ruang Relawan\",\"#/v/sop\",\"\ud83d\udcd0\",\"SOP & Panduan Kerja\"],[\"Ruang Relawan\",\"#/v/drive\",\"\ud83d\udcc1\",\"Google Drive Project\"],[\"Ruang Relawan\",\"#/v/panduan\",\"\ud83d\udcd8\",\"Panduan Pengisian\"]);return a}\nPAGES.menu=async el=>{\n  await divs();const cur=(await K(\"menu\")).items||{},cat=menuCatalog();let g=\"\";\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Aktif</b>: kalau dimatikan, menu hilang untuk semua anggota dan halamannya tidak bisa dibuka. Fiturnya tidak dihapus \u2014 nyalakan lagi untuk mengembalikan. <b>Nama</b> dan <b>Ikon</b>: kosongkan untuk memakai bawaan. Siapa boleh melihat menu per peran diatur di tab <a href='#akses'>Hak Akses Menu</a>.\")}\n  <form id=\"mf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th><th style=\"width:60px\">Aktif</th><th>Nama di menu</th><th style=\"width:90px\">Ikon</th></tr></thead><tbody>\n  ${cat.map(([gr,h,ico,t])=>{const d=cur[h]||{},head=gr!==g?`<tr><td colspan=\"4\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(gr)}</b></td></tr>`:\"\";g=gr;return head+`<tr data-h=\"${esc(h)}\"><td>${esc(ico)} ${esc(t)}<div class=\"small faint\">${esc(h)}</div></td><td><input class=\"sw\" type=\"checkbox\" data-on ${d.off?\"\":\"checked\"} ${h===\"#/\"?\"disabled\":\"\"}></td><td><input class=\"inp\" data-t maxlength=\"40\" placeholder=\"${esc(t)}\" value=\"${esc(d.t||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(ico)}\" value=\"${esc(d.ico||\"\")}\"></td></tr>`}).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"mreset\">Kembalikan semua ke bawaan</button><button class=\"btn btn-p\">Simpan menu</button></div></form></div>`;\n  const save=async items=>{await KP(\"menu\",{items},\"PUT\");toast(\"Menu disimpan \u2713 Berlaku saat anggota memuat ulang website.\")};\n  $(\"#mf\").onsubmit=async e=>{e.preventDefault();const items={};$$(\"tr[data-h]\",e.target).forEach(r=>{const off=!$(\"[data-on]\",r).checked,t=$(\"[data-t]\",r).value.trim(),ico=$(\"[data-i]\",r).value.trim();(off||t||ico)&&(items[r.dataset.h]={off,t,ico})});const b=$(\".btn-p\",e.target);busy(b,!0);try{await save(items)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#mreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua menu ke nama, ikon, dan status bawaan?\"))return;busy(e.target,!0);try{await save({});route()}catch(x){toast(x.message,1)}busy(e.target,!1)};\n};\nPAGES.database=async(el,q)=>{\n  const all=(await K(\"db\")).items,g=q.get(\"g\")||\"\",groups=[...new Set(all.map(i=>i.group))],list=all.filter(i=>!g||i.group===g);\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Cek kesehatan</b> memastikan database masih ada dan kolomnya lengkap. <b>Ganti</b> mengalihkan fitur ke database lain cukup dengan menempel link Notion. Database baru harus punya nama kolom yang sama dan sudah dibagikan ke integrasi website (Notion \u2192 \u2022\u2022\u2022 \u2192 Connections).\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"dg\" style=\"max-width:300px\"><option value=\"\">Semua kelompok (${all.length})</option>${groups.map(x=>`<option ${x===g?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\")}</select><button class=\"btn btn-p btn-s\" id=\"dcheck\" style=\"flex:0\">\ud83e\ude7a Cek kesehatan ${list.length} item</button><span class=\"small muted\">\ud83d\udd34 inti \u00b7 \ud83d\udfe1 terhubung \u00b7 \ud83d\udfe2 mandiri \u00b7 \ud83d\udcc4 halaman</span></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Kelompok</th><th>Kesehatan</th><th></th></tr></thead><tbody>\n  ${list.map(i=>`<tr data-id=\"${esc(i.id)}\"><td>${i.label} <b>${esc(i.name)}</b>${i.override?`<div class=\"small\"><span class=\"badge b-yellow\">Dialihkan</span> ke <b>${esc(i.override.title||i.override.id)}</b> <span class=\"faint\">oleh ${esc(i.override.by||\"\")}</span></div>`:\"\"}</td><td class=\"small\">${esc(i.group)}</td><td class=\"small\" data-hs><span class=\"faint\">belum dicek</span></td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-set>Ganti</button>${i.override?' <button class=\"btn btn-s\" data-reset>Bawaan</button>':\"\"}${i.kind===\"ds\"?' <button class=\"btn btn-s\" data-base title=\"Simpan daftar kolom saat ini sebagai patokan\">Patokan</button>':\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div></div>`;\n  $(\"#dg\").onchange=e=>location.hash=\"#database\"+(e.target.value?\"?g=\"+encodeURIComponent(e.target.value):\"\");\n  $(\"#dcheck\").onclick=async e=>{busy(e.target,!0,\"Mengecek\u2026\");const ids=list.map(i=>i.id);for(let s=0;s<ids.length;s+=8){const part=ids.slice(s,s+8);const res=await KP(\"db/check\",{ids:part}).catch(x=>({results:part.map(id=>({id,ok:!1,msg:x.message}))}));for(const p of res.results){const c=$(`tr[data-id=\"${p.id}\"] [data-hs]`,el);c&&(c.innerHTML=p.ok?`${p.trashed?'<span class=\"badge b-red\">Ada di Trash</span>':p.missing.length?`<span class=\"badge b-yellow\">Kolom hilang: ${esc(p.missing.join(\", \"))}</span>`:'<span class=\"badge b-green\">\u2713 Sehat</span>'} <span class=\"faint\">${esc(p.title)}${p.count?` \u00b7 ${p.count} kolom`:\"\"}</span>${p.url?` <a href=\"${esc(p.url)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}`:`<span class=\"badge b-red\">\u2715 ${esc(p.msg)}</span>`)}}busy(e.target,!1)};\n  $$(\"[data-set]\",el).forEach(b=>b.onclick=()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id),m=modal(`Ganti ${it.kind===\"ds\"?\"database\":\"halaman\"} \u00b7 ${esc(it.name)}`,`<form id=\"sf\">${help(`Tempel link ${it.kind===\"ds\"?\"database\":\"halaman\"} Notion yang baru. Semua fitur yang tadinya memakai <b>${esc(it.name)}</b> akan memakai yang baru. Pengaturan lama otomatis dicadangkan.`)}<label class=\"f\">Link Notion baru</label><input class=\"inp\" name=\"link\" required placeholder=\"https://www.notion.so/...\"><div id=\"sw\"></div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Ganti</button></div></form>`);let force=!1;\n   $(\"#sf\",m).onsubmit=async e=>{e.preventDefault();const bb=$(\".btn-p\",e.target);busy(bb,!0,\"Memeriksa\u2026\");try{const r=await KP(\"db/set\",{id:it.id,link:e.target.elements.link.value,force});if(r.needConfirm){force=!0;$(\"#sw\",m).innerHTML=`<div class=\"warn\">\u26a0\ufe0f Database <b>${esc(r.title)}</b> tidak punya kolom: <b>${esc(r.missing.join(\", \"))}</b>. Fitur yang memakai kolom itu bisa error. Tambahkan dulu kolomnya di Notion, atau klik <b>Tetap ganti</b> kalau yakin.</div>`;busy(bb,!1);bb.textContent=\"Tetap ganti\";return}closeModal();toast(`Dialihkan ke \"${r.title}\" \u2713`);route()}catch(x){busy(bb,!1);toast(x.message,1)}}});\n  $$(\"[data-reset]\",el).forEach(b=>b.onclick=async()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id);if(!confirm(`Kembalikan \"${it.name}\" ke database bawaan?`))return;busy(b,!0);try{await KP(\"db/reset\",{id:it.id});toast(\"Dikembalikan ke bawaan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n  $$(\"[data-base]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0);try{const r=await KP(\"db/baseline\",{id:b.closest(\"tr\").dataset.id});toast(`Patokan disimpan: ${r.count} kolom \u2713`)}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.cadangan=async el=>{\n  const e=await K(\"backup\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcbe Cadangan otomatis</h3><button class=\"btn btn-s\" id=\"snap\">\uff0b Buat cadangan sekarang</button></div>${help(\"Setiap kali pengaturan diubah, kondisi sebelumnya otomatis disimpan di sini (15 terakhir). Klik <b>Pulihkan</b> untuk kembali ke kondisi itu.\")}\n  ${e.snaps.length?`<table class=\"t\"><tbody>${e.snaps.map(s=>`<tr><td class=\"small\" style=\"white-space:nowrap\">${esc(fmt(s.at))}</td><td class=\"small\"><b>${esc(s.why||\"\")}</b><div class=\"faint\">oleh ${esc(s.by||\"\")}</div></td><td><button class=\"btn btn-s\" data-rs=\"${esc(s.id)}\">Pulihkan</button></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty small\">Belum ada cadangan.</div>'}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udce6 Simpan ke file</h3></div>${help(\"Unduh semua pengaturan website ke satu file, lalu simpan di Google Drive. Kalau perlu, unggah lagi di sini untuk memulihkan. Isi database Notion tidak ikut, hanya pengaturan. PIN admin tidak ikut.\")}\n  <button class=\"btn btn-p\" id=\"exp\">\u2b07\ufe0f Unduh file pengaturan</button><hr style=\"border:0;border-top:1px solid var(--line);margin:16px 0\"><label class=\"f\">Pulihkan dari file</label><input type=\"file\" id=\"file\" accept=\".json,application/json\"><div class=\"small muted\" style=\"margin-top:8px\">Yang tersimpan: ${e.keys.map(k=>esc(KEYNAME[k]||k)).join(\", \")}</div></div></div>`;\n  const restore=async body=>{if(!confirm(\"Pulihkan pengaturan? Pengaturan sekarang akan dicadangkan dulu.\"))return;try{await KP(\"backup/restore\",body);DIVS=null;toast(\"Pengaturan dipulihkan \u2713\");route()}catch(x){toast(x.message,1)}};\n  $$(\"[data-rs]\",el).forEach(b=>b.onclick=()=>restore({snapId:b.dataset.rs}));\n  $(\"#snap\").onclick=async ev=>{busy(ev.target,!0);try{await KP(\"backup/snap\",{why:\"Cadangan manual\"});toast(\"Cadangan dibuat \u2713\");route()}catch(x){busy(ev.target,!1);toast(x.message,1)}};\n  $(\"#exp\").onclick=async ev=>{busy(ev.target,!0,\"Menyiapkan\u2026\");try{const d=await K(\"backup/export\"),bl=new Blob([JSON.stringify(d,null,2)],{type:\"application/json\"}),a=document.createElement(\"a\");a.href=URL.createObjectURL(bl);a.download=`pengaturan-website-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n  $(\"#file\").onchange=async ev=>{const f=ev.target.files[0];if(!f)return;let d;try{d=JSON.parse(await f.text())}catch{return toast(\"File tidak bisa dibaca. Pastikan ini file pengaturan dari website.\",1)}await restore({file:d});ev.target.value=\"\"};\n};\n/* ---------- TAHAP 2 ---------- */\nPAGES.pengguna=async(el,q)=>{\n  const d=await api(\"users\"),f=q.get(\"f\")||\"aktif\",s=(q.get(\"s\")||\"\").toLowerCase();\n  let list=d.members.filter(m=>f===\"semua\"||(f===\"aktif\"?m.active:!m.active)).filter(m=>!s||(m.name+\" \"+m.email+\" \"+m.divisi+\" \"+m.level).toLowerCase().includes(s));\n  list.sort((a,b)=>String(a.divisi).localeCompare(String(b.divisi))||String(a.name).localeCompare(String(b.name)));\n  const cnt=k=>d.members.filter(m=>k===\"semua\"||(k===\"aktif\"?m.active:!m.active)).length;\n  el.innerHTML=`<div class=\"card\">${help(\"Data ini langsung tersimpan di database Notion <b>Akses Website</b>. Anggota yang <b>nonaktif</b> tidak bisa masuk website, tapi datanya tetap ada. Orang baru masuk memakai akun Google dengan email yang didaftarkan di sini.\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"uf\" style=\"max-width:200px\">${[[\"aktif\",\"Aktif\"],[\"nonaktif\",\"Nonaktif\"],[\"semua\",\"Semua\"]].map(([k,t])=>`<option value=\"${k}\" ${k===f?\"selected\":\"\"}>${t} (${cnt(k)})</option>`).join(\"\")}</select><input class=\"inp\" id=\"us\" placeholder=\"Cari nama, email, divisi\u2026\" value=\"${esc(s)}\"><button class=\"btn btn-p\" id=\"uadd\" style=\"flex:0;white-space:nowrap\">\uff0b Tambah anggota</button></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Level</th><th>Divisi</th><th>Status</th><th></th></tr></thead><tbody>\n  ${list.map(m=>`<tr><td><b>${esc(m.name)}</b><div class=\"small muted\">${esc(m.email)}</div>${m.jabatan?`<div class=\"small faint\">${esc(m.jabatan)}</div>`:\"\"}</td><td>${esc(m.level)}${(m.roles||[]).length?`<div class=\"small faint\">${esc(m.roles.join(\", \"))}</div>`:\"\"}</td><td class=\"small\">${esc(m.divisi)}</td><td>${m.active?'<span class=\"badge b-green\">Aktif</span>':'<span class=\"badge b-gray\">Nonaktif</span>'}</td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-ed=\"${esc(m.id)}\">Ubah</button> <button class=\"btn btn-s\" data-tg=\"${esc(m.id)}\">${m.active?\"Nonaktifkan\":\"Aktifkan\"}</button></td></tr>`).join(\"\")||'<tr><td colspan=\"5\" class=\"empty\">Tidak ada anggota.</td></tr>'}\n  </tbody></table></div></div>`;\n  const go=()=>location.hash=\"#pengguna?f=\"+$(\"#uf\").value+($(\"#us\").value?\"&s=\"+encodeURIComponent($(\"#us\").value):\"\");\n  $(\"#uf\").onchange=go;let t;$(\"#us\").oninput=()=>{clearTimeout(t);t=setTimeout(go,500)};\n  const opts=(arr,v)=>`<option value=\"\">\u2014</option>`+[...new Set([...arr,...(v&&!arr.includes(v)?[v]:[])])].map(x=>`<option ${x===v?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\");\n  const form=m=>{m=m||{active:!0,level:\"Staff\"};const md=modal(m.id?\"Ubah anggota\":\"Tambah anggota\",`<form id=\"uform\">\n   <label class=\"f\">Nama lengkap *</label><input class=\"inp\" name=\"Nama\" required value=\"${esc(m.name||\"\")}\">\n   <label class=\"f\">Email Google (untuk masuk website) *</label><input class=\"inp\" name=\"Email\" type=\"email\" required value=\"${esc(m.email||\"\")}\">\n   <div class=\"row\"><div><label class=\"f\">Level</label><select class=\"inp\" name=\"Level\">${opts(d.levels,m.level)}</select></div><div><label class=\"f\">Divisi</label><select class=\"inp\" name=\"Divisi\">${opts(d.divisions,m.divisi)}</select></div></div>\n   <label class=\"f\">Peran khusus</label><div class=\"row\" style=\"gap:14px\">${d.roles.map(r=>`<label class=\"small\" style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-role value=\"${esc(r)}\" ${(m.roles||[]).includes(r)?\"checked\":\"\"}> ${esc(r)}</label>`).join(\"\")||'<span class=\"small muted\">Tidak ada pilihan</span>'}</div>\n   <div class=\"row\"><div><label class=\"f\">Jabatan</label><input class=\"inp\" name=\"Jabatan\" value=\"${esc(m.jabatan||\"\")}\"></div><div><label class=\"f\">WhatsApp</label><input class=\"inp\" name=\"WhatsApp\" value=\"${esc(m.wa||\"\")}\"></div></div>\n   <label class=\"f\">Email akun Notion (kalau berbeda)</label><input class=\"inp\" name=\"Email Notion\" type=\"email\" value=\"${esc(m.notionEmail||\"\")}\">\n   <label class=\"f\">Jobdesk</label><textarea name=\"Jobdesk\" rows=\"2\">${esc(m.jobdesk||\"\")}</textarea>\n   <label class=\"small\" style=\"display:block;margin-top:10px\"><input type=\"checkbox\" class=\"sw\" name=\"Aktif\" ${m.active?\"checked\":\"\"}> Aktif (boleh masuk website)</label>\n   <div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Simpan</button></div></form>`);\n   $(\"#uform\",md).onsubmit=async e=>{e.preventDefault();const fm=e.target,v={};for(const k of[\"Nama\",\"Email\",\"Level\",\"Divisi\",\"Jabatan\",\"WhatsApp\",\"Email Notion\",\"Jobdesk\"])v[k]=fm.elements[k].value;v[\"Peran Khusus\"]=$$(\"[data-role]:checked\",fm).map(x=>x.value);v.Aktif=fm.elements.Aktif.checked;const b=$(\".btn-p\",fm);busy(b,!0);try{m.id?await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:v}}):await api(\"users\",{method:\"POST\",body:{values:v}});closeModal();toast(\"Data anggota disimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}}};\n  $(\"#uadd\").onclick=()=>form();\n  $$(\"[data-ed]\",el).forEach(b=>b.onclick=()=>form(d.members.find(m=>m.id===b.dataset.ed)));\n  $$(\"[data-tg]\",el).forEach(b=>b.onclick=async()=>{const m=d.members.find(x=>x.id===b.dataset.tg);if(!confirm(`${m.active?\"Nonaktifkan\":\"Aktifkan\"} ${m.name}?`))return;busy(b,!0);try{await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:{Aktif:!m.active}}});toast(\"Tersimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n};\nconst AK_CAT=[[\"Utama\",[[\"kerja\",\"Lembar Kerja Saya\"],[\"monitoring\",\"Monitoring Divisi\"],[\"struktur\",\"Struktur Komunitas (lihat)\"],[\"leaderboard\",\"Rapot & Apresiasi\"],[\"ringkasan\",\"Ringkasan Bulanan\"]]],[\"Divisi\",[[\"divisi\",\"Halaman divisi\"]]],[\"Data divisi (menu di dalam halaman divisi)\",[[\"divisi:todo\",\"To Do lama (dipindah ke Lembar Kerja)\"],[\"divisi:lintas\",\"Tugas lintas divisi\"],[\"divisi:konten\",\"Social Media Content (Media)\"],[\"divisi:db\",\"Jobdesk, Report & database divisi\"],[\"divisi:checkin\",\"Check-in tim\"],[\"divisi:notulensi\",\"Notulensi\"],[\"divisi:weekly\",\"Laporan Mingguan\"],[\"divisi:bulanan\",\"Laporan Bulanan\"],[\"divisi:berita\",\"Berita Acara\"],[\"divisi:agenda\",\"Kalender divisi\"],[\"divisi:files\",\"Google Drive divisi\"],[\"divisi:sop\",\"SOP divisi\"],[\"divisi:link\",\"Link Penting\"],[\"divisi:kegiatan\",\"Lembar kerja kegiatan\"],[\"divisi:page\",\"Halaman Notion divisi\"]]],[\"Kegiatan & Keuangan\",[[\"kegiatan\",\"Kegiatan\"],[\"keuangan\",\"Keuangan\"],[\"volunteer\",\"Proyek Relawan (menu pengurus)\"],[\"v\",\"Ruang Relawan\"],[\"proyek\",\"Proyek (internal, relawan, program)\"],[\"akun\",\"Request Akun\"],[\"repliz\",\"Repliz \u00b7 Media Sosial\"]]],[\"Administrasi\",[[\"pengajuan\",\"Pengajuan\"],[\"rapat\",\"Rapat & Agenda\"],[\"laporan\",\"Laporan\"],[\"landing-admin\",\"Kelola Landing Page\"]]],[\"Data & File\",[[\"data\",\"Pusat Data\"],[\"db\",\"Tabel database Notion\"],[\"page\",\"Halaman Notion\"],[\"sop\",\"SOP & Panduan\"],[\"workspace\",\"Google Drive\"]]],[\"Bantuan\",[[\"panduan\",\"Panduan website\"],[\"feedback\",\"Feedback Website\"]]]];\nconst AK_ROLES=[[\"PIC\",\"PIC Divisi\"],[\"Staff\",\"Staff Divisi\"],[\"Volunteer\",\"Volunteer\"],[\"Pembina\",\"Pembina\"],[\"Bendahara\",\"Bendahara\"]];\nconst AK_DEF={Volunteer:[\"monitoring\",\"struktur\",\"ringkasan\",\"divisi\",\"kajian\",\"kegiatan\",\"keuangan\",\"pengajuan\",\"rapat\",\"laporan\",\"data\",\"db\",\"page\",\"sop\",\"workspace\",\"landing-admin\"]};\nPAGES.akses=async el=>{\n  const a=await api(\"access\"),h=a.hide||{},hid=r=>[...(h[r]??AK_DEF[r]??[]),...(r===\"Staff\"&&(a.ver||0)<33?[\"volunteer\",\"v\"]:[])];\n  el.innerHTML=`<div class=\"card\">${help(\"Centang = menu tampil & bisa dibuka oleh peran itu. Koordinator selalu bisa membuka semua menu. Pengecualian <b>per orang</b> tetap diatur dari dashboard (menu Hak Akses Menu \u2192 per orang). Perubahan berlaku saat anggota memuat ulang website.\")}\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th>${AK_ROLES.map(([,t])=>`<th style=\"text-align:center\">${t}</th>`).join(\"\")}</tr></thead><tbody>\n  ${AK_CAT.map(([c,items])=>`<tr><td colspan=\"${AK_ROLES.length+1}\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(c)}</b></td></tr>`+items.map(([k,t])=>`<tr><td>${esc(t)}</td>${AK_ROLES.map(([r])=>`<td style=\"text-align:center\"><input type=\"checkbox\" class=\"sw\" data-r=\"${r}\" data-k=\"${esc(k)}\" ${hid(r).includes(k)?\"\":\"checked\"}></td>`).join(\"\")}</tr>`).join(\"\")).join(\"\")}\n  <tr><td class=\"small muted\">Hak Akses \u00b7 Lihat sebagai \u00b7 Statistik \u00b7 Pengaturan \u00b7 Riwayat Aktivitas</td>${AK_ROLES.map(()=>'<td style=\"text-align:center\" class=\"small faint\">Khusus Koordinator</td>').join(\"\")}</tr>\n  </tbody></table></div><div class=\"acts\"><button class=\"btn\" id=\"akdef\">Kembalikan bawaan</button><button class=\"btn btn-p\" id=\"aksave\">Simpan hak akses</button></div></div>`;\n  const save=async hide=>{await api(\"access\",{method:\"PUT\",body:{hide}});toast(\"Hak akses disimpan \u2713\")};\n  $(\"#aksave\").onclick=async e=>{const hide={};for(const[r]of AK_ROLES)hide[r]=$$(`input[data-r=\"${r}\"]`,el).filter(i=>!i.checked).map(i=>i.dataset.k);busy(e.target,!0);try{await save(hide)}catch(x){toast(x.message,1)}busy(e.target,!1)};\n  $(\"#akdef\").onclick=async e=>{if(!confirm(\"Kembalikan hak akses semua peran ke bawaan?\"))return;busy(e.target,!0);try{await save({Volunteer:AK_DEF.Volunteer});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\nPAGES.divisi=async el=>{\n  DIVS=null;const items=await divs();\n  el.innerHTML=`<div class=\"card\">${help(\"Kosongkan kolom untuk memakai bawaan. Mengganti <b>nama tampilan</b> tidak mengubah pilihan <b>Divisi</b> di Notion \u2014 data lama tetap terbaca. Folder Drive harus link <code>https://drive.google.com/\u2026</code>. Menambah divisi baru masih perlu bantuan Claude (struktur databasenya berbeda-beda).\")}\n  <form id=\"dvf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Divisi</th><th>Nama tampilan</th><th style=\"width:80px\">Ikon</th><th>Folder Google Drive</th></tr></thead><tbody>\n  ${items.map(d=>`<tr data-k=\"${esc(d.key)}\"><td>${esc(d.base.icon)} <b>${esc(d.base.name)}</b><div class=\"small faint\">${esc(d.key)}</div></td><td><input class=\"inp\" data-n maxlength=\"60\" placeholder=\"${esc(d.base.name)}\" value=\"${esc(d.over.name||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(d.base.icon)}\" value=\"${esc(d.over.icon||\"\")}\"></td><td><input class=\"inp\" data-d placeholder=\"${esc(d.base.drive||\"\")}\" value=\"${esc(d.over.drive||\"\")}\">${d.base.drive?`<a class=\"small\" href=\"${esc(d.over.drive||d.base.drive)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button class=\"btn btn-p\">Simpan divisi</button></div></form></div>`;\n  $(\"#dvf\").onsubmit=async e=>{e.preventDefault();const it={};$$(\"tr[data-k]\",e.target).forEach(r=>{const o={name:$(\"[data-n]\",r).value.trim(),icon:$(\"[data-i]\",r).value.trim(),drive:$(\"[data-d]\",r).value.trim()};if(o.drive&&!/^https:\\/\\/drive\\.google\\.com\\//.test(o.drive)){toast(\"Link Drive harus diawali https://drive.google.com/\",1);throw 0}(o.name||o.icon||o.drive)&&(it[r.dataset.k]=o)});const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"div\",{method:\"PUT\",body:{items:it}});DIVS=null;toast(\"Divisi disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nPAGES.landing=async el=>{\n  const d=await api(\"landing\"),c=d.cfg;\n  const prog=(p={})=>`<tr data-pr><td><input class=\"inp\" data-x=\"icon\" maxlength=\"8\" value=\"${esc(p.icon||\"\")}\" style=\"width:60px\"></td><td><input class=\"inp\" data-x=\"title\" value=\"${esc(p.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(p.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional) https://\u2026\" value=\"${esc(p.link||\"\")}\" style=\"margin-top:6px\"></td><td><select class=\"inp\" data-x=\"status\"><option value=\"berjalan\" ${p.status!==\"segera\"?\"selected\":\"\"}>Berjalan</option><option value=\"segera\" ${p.status===\"segera\"?\"selected\":\"\"}>Segera</option></select></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const news=(n={})=>`<tr data-nw><td><input class=\"inp\" data-x=\"date\" type=\"date\" value=\"${esc(n.date||\"\")}\"></td><td><input class=\"inp\" data-x=\"title\" placeholder=\"Judul\" value=\"${esc(n.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(n.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional)\" value=\"${esc(n.link||\"\")}\" style=\"margin-top:6px\"></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const SRC=[[\"events\",\"Otomatis: event terlaksana\"],[\"programs\",\"Otomatis: program berjalan\"],[\"pengurus\",\"Otomatis: pengurus & volunteer aktif\"],[\"members\",\"Otomatis: member (dari Sheet)\"],[\"videos\",\"Otomatis: video YouTube\"],[\"manual\",\"Angka manual\"]];\n  const SEC=[[\"pengurus\",\"Struktur pengurus\"],[\"jadwal\",\"Jadwal kegiatan\"],[\"kabar\",\"Kabar terbaru\"],[\"dokumentasi\",\"Foto dokumentasi\"],[\"video\",\"Video YouTube\"]];\n  el.innerHTML=`<form id=\"lf\">\n  <div class=\"card\">${help(`Perubahan langsung tampil di halaman depan setelah disimpan. Saat ini terbaca: <b>${d.photos}</b> foto, <b>${d.videos}</b> video, <b>${d.upcoming}</b> jadwal mendatang. <a href=\"/\" target=\"_blank\" rel=\"noopener\">Lihat landing page \u2197</a>`)}\n   <h3>\ud83e\uddb8 Bagian atas (hero)</h3>\n   <div class=\"row\"><div><label class=\"f\">Teks kecil di atas judul</label><input class=\"inp\" name=\"eyebrow\" value=\"${esc(c.hero.eyebrow)}\"></div><div><label class=\"f\">Judul</label><input class=\"inp\" name=\"title\" value=\"${esc(c.hero.title)}\"></div></div>\n   <label class=\"f\">Kata yang berganti-ganti (pisahkan koma)</label><input class=\"inp\" name=\"words\" value=\"${esc((c.hero.words||[]).join(\", \"))}\">\n   <label class=\"f\">Paragraf pembuka</label><textarea name=\"lead\" rows=\"3\">${esc(c.hero.lead)}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udd4c Tentang, visi & misi</h3>\n   <label class=\"f\">Tentang komunitas</label><textarea name=\"about\" rows=\"3\">${esc(c.about)}</textarea>\n   <label class=\"f\">Visi</label><input class=\"inp\" name=\"visi\" value=\"${esc(c.visi)}\">\n   <label class=\"f\">Misi (satu baris satu misi)</label><textarea name=\"misi\" rows=\"4\">${esc((c.misi||[]).join(\"\\n\"))}</textarea></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83c\udf93 Program</h3><button type=\"button\" class=\"btn btn-s\" id=\"addp\">\uff0b Program</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Ikon</th><th>Isi</th><th>Status</th><th></th></tr></thead><tbody id=\"pbody\">${(c.programs||[]).map(prog).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udd22 Angka statistik (4 kotak)</h3><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Label</th><th>Sumber angka</th><th>Angka manual</th></tr></thead><tbody>${[0,1,2,3].map(i=>{const s=(c.stats||[])[i]||{};return`<tr data-st><td><input class=\"inp\" data-x=\"label\" value=\"${esc(s.label||\"\")}\"></td><td><select class=\"inp\" data-x=\"source\">${SRC.map(([k,t])=>`<option value=\"${k}\" ${s.source===k?\"selected\":\"\"}>${t}</option>`).join(\"\")}</select></td><td><input class=\"inp\" data-x=\"value\" value=\"${esc(s.value||\"\")}\" placeholder=\"hanya untuk Angka manual\"></td></tr>`}).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcf0 Kabar terbaru</h3><button type=\"button\" class=\"btn btn-s\" id=\"addn\">\uff0b Kabar</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th style=\"width:150px\">Tanggal</th><th>Isi</th><th></th></tr></thead><tbody id=\"nbody\">${(c.news||[]).map(news).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udcde Kontak & tautan</h3>\n   <div class=\"row\"><div><label class=\"f\">Nomor WhatsApp (angka saja, 62\u2026)</label><input class=\"inp\" name=\"wa\" value=\"${esc(c.contact.whatsapp||\"\")}\"></div><div><label class=\"f\">Tulisan nomor WhatsApp</label><input class=\"inp\" name=\"waL\" value=\"${esc(c.contact.whatsappLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link Instagram</label><input class=\"inp\" name=\"ig\" value=\"${esc(c.contact.instagram||\"\")}\"></div><div><label class=\"f\">Tulisan Instagram</label><input class=\"inp\" name=\"igL\" value=\"${esc(c.contact.instagramLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link TikTok</label><input class=\"inp\" name=\"tt\" value=\"${esc(c.contact.tiktok||\"\")}\"></div><div><label class=\"f\">Link Threads</label><input class=\"inp\" name=\"th\" value=\"${esc(c.contact.threads||\"\")}\"></div><div><label class=\"f\">Link Facebook</label><input class=\"inp\" name=\"fb\" value=\"${esc(c.contact.facebook||\"\")}\"></div></div>\n   <label class=\"f\">Link tombol \"Gabung\"</label><input class=\"inp\" name=\"join\" value=\"${esc(c.join||\"\")}\"></div>\n  <div class=\"card\"><h3>\ud83c\udfac Media & data member</h3>\n   <div class=\"row\"><div><label class=\"f\">Kanal YouTube (@nama atau link)</label><input class=\"inp\" name=\"youtube\" value=\"${esc(c.youtube||\"\")}\"></div><div style=\"max-width:160px\"><label class=\"f\">Jumlah video</label><input class=\"inp\" name=\"maxVideos\" type=\"number\" min=\"0\" max=\"12\" value=\"${esc(c.maxVideos??6)}\"></div></div>\n   <label class=\"f\">Foto tambahan (link/ID Google Drive, satu per baris)</label><textarea name=\"extraPhotos\" rows=\"3\">${esc((c.extraPhotos||[]).join(\"\\n\"))}</textarea>\n   <div class=\"row\"><div><label class=\"f\">Link Google Sheet data member</label><input class=\"inp\" name=\"memberSheet\" value=\"${esc(c.memberSheet||\"\")}\"></div><div><label class=\"f\">Link Google Form pendaftaran member</label><input class=\"inp\" name=\"memberForm\" value=\"${esc(c.memberForm||\"\")}\"></div></div>\n   <label class=\"f\">Catatan internal (tidak tampil di website)</label><textarea name=\"internalNote\" rows=\"2\">${esc(c.internalNote||\"\")}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udc41\ufe0f Bagian yang ditampilkan</h3><div class=\"row\" style=\"gap:16px\">${SEC.map(([k,t])=>`<label style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-sec=\"${k}\" ${c.sections?.[k]!==!1?\"checked\":\"\"}> ${t}</label>`).join(\"\")}</div></div>\n  <div class=\"card\" style=\"position:sticky;bottom:10px;display:flex;gap:8px;justify-content:flex-end;box-shadow:0 6px 20px rgba(0,0,0,.08)\"><button type=\"button\" class=\"btn\" id=\"lreset\">Kembalikan isi bawaan</button><button class=\"btn btn-p\">\ud83d\udcbe Simpan landing page</button></div>\n  </form>`;\n  const bindDel=()=>$$(\"[data-del]\",el).forEach(b=>b.onclick=()=>b.closest(\"tr\").remove());bindDel();\n  $(\"#addp\").onclick=()=>{$(\"#pbody\").insertAdjacentHTML(\"beforeend\",prog({status:\"berjalan\"}));bindDel()};\n  $(\"#addn\").onclick=()=>{$(\"#nbody\").insertAdjacentHTML(\"beforeend\",news({date:today()}));bindDel()};\n  const rows=(sel)=>$$(sel,el).map(r=>{const o={};$$(\"[data-x]\",r).forEach(i=>o[i.dataset.x]=i.value.trim());return o});\n  const send=async cfg=>{await api(\"landing\",{method:\"PUT\",body:{cfg}});toast(\"Landing page disimpan \u2713\")};\n  $(\"#lf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,lines=v=>v.split(\"\\n\").map(s=>s.trim()).filter(Boolean);\n   const cfg={...c,hero:{eyebrow:f.eyebrow.value,title:f.title.value,words:f.words.value.split(\",\").map(s=>s.trim()).filter(Boolean),lead:f.lead.value},about:f.about.value,visi:f.visi.value,misi:lines(f.misi.value),programs:rows(\"[data-pr]\").filter(p=>p.title),stats:rows(\"[data-st]\"),news:rows(\"[data-nw]\").filter(n=>n.title),\n    contact:{whatsapp:f.wa.value,whatsappLabel:f.waL.value,instagram:f.ig.value,instagramLabel:f.igL.value,tiktok:f.tt.value,threads:f.th.value,facebook:f.fb.value},join:f.join.value,youtube:f.youtube.value,maxVideos:Number(f.maxVideos.value)||0,extraPhotos:lines(f.extraPhotos.value),memberSheet:f.memberSheet.value,memberForm:f.memberForm.value,internalNote:f.internalNote.value,\n    sections:Object.fromEntries($$(\"[data-sec]\",el).map(i=>[i.dataset.sec,i.checked]))};\n   const b=$(\".btn-p\",e.target);busy(b,!0);try{await send(cfg)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#lreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua isi landing page ke bawaan? (Kondisi sekarang otomatis dicadangkan.)\"))return;busy(e.target,!0);try{await send({...d.defaults});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\n/* ---------- TAHAP 3 ---------- */\nPAGES.otomatis=async el=>{\n  const d=await api(\"remind\"),c=d.cfg||{},on=k=>c[k]!==!1;\n  const sw=(k,t,desc)=>`<tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" data-k=\"${k}\" ${on(k)?\"checked\":\"\"}></td><td><b>${t}</b><div class=\"small muted\">${desc}</div></td></tr>`;\n  el.innerHTML=`${d.google?\"\":`<div class=\"warn\">\u26a0\ufe0f Akun Google komunitas belum terhubung, jadi email belum bisa terkirim (notifikasi di website tetap jalan). Hubungkan dari dashboard \u2192 Pengaturan.</div>`}\n  <form id=\"of\"><div class=\"grid\">\n  <div class=\"card\"><h3>\ud83d\udce7 Email otomatis harian</h3><table class=\"t\"><tbody>\n   ${sw(\"daily\",\"Pengingat harian (pagi)\",\"Tugas & agenda hari ini, H-3, yang terlambat, pengajuan yang menunggu, laporan bulanan.\")}\n   ${sw(\"apresiasi\",\"Apresiasi anggota\",\"Ucapan apresiasi otomatis untuk anggota berprestasi.\")}\n   ${sw(\"puncak\",\"Pengingat puncak kerja\",\"Peringatan beban tugas menumpuk.\")}\n   ${sw(\"ringkasan\",\"Ringkasan email\",\"Ringkasan notifikasi untuk yang memilih mode harian.\")}\n  </tbody></table></div>\n  <div class=\"card\"><h3>\u23f3 Pengingat deadline</h3><table class=\"t\"><tbody>\n   ${sw(\"h7\",\"H-7\",\"Email + notifikasi 7 hari sebelum deadline.\")}\n   ${sw(\"h2\",\"H-2\",\"Email + notifikasi 2 hari sebelum deadline.\")}\n   ${sw(\"h6\",\"6 jam sebelum deadline\",\"Hanya untuk tugas yang deadline-nya ada jamnya. Perlu jadwal tiap jam di Cloudflare (lihat panduan).\")}\n  </tbody></table>${help(\"Hari-H dan H-3 sudah termasuk di <b>Pengingat harian</b>. Berlaku untuk To Do divisi, Checklist kegiatan, dan Task Board relawan. Setiap tugas hanya diingatkan sekali per tahap.\")}</div>\n  <div class=\"card\"><h3>\ud83d\udd58 Batas jam check-in</h3><div class=\"row\"><div><label class=\"f\">Check-in masuk paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkIn\" value=\"${esc(c.checkIn||d.base.checkIn)}\"></div><div><label class=\"f\">Check-out paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkOut\" value=\"${esc(c.checkOut||d.base.checkOut)}\"></div></div><div class=\"small muted\" style=\"margin-top:6px\">Bawaan: ${esc(d.base.checkIn)} & ${esc(d.base.checkOut)} WIB. Lewat jam ini dianggap terlambat.</div></div>\n  <div class=\"card\"><h3>\ud83d\udd14 Mode notifikasi email</h3><select class=\"inp\" name=\"notif\">${d.notifModes.map(m=>`<option value=\"${m}\" ${m===d.notif?\"selected\":\"\"}>${{langsung:\"Langsung \u2014 email dikirim saat ada kejadian\",harian:\"Harian \u2014 dikumpulkan jadi 1 email ringkasan\",mati:\"Mati \u2014 hanya notifikasi di website\"}[m]||m}</option>`).join(\"\")}</select></div>\n  </div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-t=\"daily\">\ud83d\udc40 Uji pengingat harian</button><button type=\"button\" class=\"btn\" data-t=\"deadline\">\ud83d\udc40 Uji H-7/H-2</button><button type=\"button\" class=\"btn\" data-t=\"hour\">\ud83d\udc40 Uji 6 jam</button><button class=\"btn btn-p\">Simpan pengaturan</button></div></form>\n  <div id=\"otest\"></div>`;\n  $(\"#of\").onsubmit=async e=>{e.preventDefault();const f=e.target,b={checkIn:f.elements.checkIn.value,checkOut:f.elements.checkOut.value,notif:f.elements.notif.value};$$(\"[data-k]\",f).forEach(i=>b[i.dataset.k]=i.checked);const bb=$(\".btn-p\",f);busy(bb,!0);try{await api(\"remind\",{method:\"PUT\",body:b});toast(\"Pengaturan otomatis disimpan \u2713\")}catch(x){toast(x.message,1)}busy(bb,!1)};\n  $$(\"[data-t]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0,\"Menghitung\u2026\");try{const r=await api(\"remind/test\",{method:\"POST\",body:{kind:b.dataset.t}});$(\"#otest\").innerHTML=`<div class=\"card\"><h3>Hasil uji (tidak ada email yang dikirim)</h3>${r.skipped?`<p>${esc(r.skipped)}</p>`:`<p>Akan dikirim ke <b>${r.recipients}</b> orang${r.tasks!=null?` (${r.tasks} tugas)`:\"\"}.</p>${(r.preview||[]).length?`<table class=\"t\"><tbody>${r.preview.map(p=>`<tr><td class=\"small\">${esc(p.to)}</td><td class=\"small\">${esc(p.subject||(p.stage+\" \u00b7 \"+p.count+\" tugas\"))}</td></tr>`).join(\"\")}</tbody></table>`:\"\"}`}</div>`}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.log=async(el,q)=>{\n  const sub=q.get(\"v\")||\"admin\";\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px;flex-wrap:wrap\">${[[\"admin\",\"\ud83d\udd11 Log Pusat Kendali\"],[\"errors\",\"\u26a0\ufe0f Error website\"],[\"riwayat\",\"\ud83d\udd75\ufe0f Riwayat aktivitas anggota\"]].map(([k,t])=>`<a class=\"btn ${k===sub?\"btn-p\":\"\"}\" style=\"flex:0;white-space:nowrap;text-decoration:none\" href=\"#log?v=${k}\">${t}</a>`).join(\"\")}</div><div id=\"lg\">${sk(5)}</div>`;\n  const box=$(\"#lg\");\n  if(sub===\"riwayat\"){const r=await api(\"riwayat\");box.innerHTML=`<div class=\"card\">${r.msg?`<div class=\"warn\">${esc(r.msg)}</div>`:\"\"}${r.rows.length?`<table class=\"t\"><tbody>${r.rows.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td><b>${esc(x.title)}</b><div class=\"small faint\">${esc(x.info)}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada riwayat.</div>'}</div>`;return}\n  const d=await api(\"logs\");\n  if(sub===\"errors\"){box.innerHTML=`<div class=\"card\">${d.errors.length?`<table class=\"t\"><tbody>${d.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||\"\").slice(0,300))}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Tidak ada error tercatat \ud83c\udf89</div>'}</div>`;return}\n  box.innerHTML=`<div class=\"card\">${help(\"Semua tindakan di Pusat Kendali (masuk, PIN salah, simpan pengaturan) tercatat di sini beserta alamat IP-nya. 200 catatan terakhir.\")}${d.admin.length?`<table class=\"t\"><tbody>${d.admin.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td>${x.act===\"PIN salah\"?'<span class=\"badge b-red\">PIN salah</span>':esc(x.act)}</td><td class=\"small faint\">${esc(x.ip)}</td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada catatan.</div>'}</div>`;\n};\nPAGES.statistik=async(el,q)=>{\n  const days=q.get(\"d\")||\"30\",s=await api(\"stats?days=\"+days),max=Math.max(1,...s.perDay.map(p=>p.n));\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px\">${[\"7\",\"30\",\"90\"].map(d=>`<a class=\"btn ${d===days?\"btn-p\":\"\"}\" style=\"flex:0;text-decoration:none\" href=\"#statistik?d=${d}\">${d} hari</a>`).join(\"\")}<span class=\"small muted\">${esc(s.from)} s/d ${esc(s.to)}</span></div>\n  <div class=\"card\"><h3>\ud83d\udcca Kunjungan per hari</h3><div class=\"bar\">${s.perDay.map(p=>`<div title=\"${esc(p.d)}: ${p.n}\" style=\"height:${Math.round(p.n/max*100)}%\"></div>`).join(\"\")}</div><div class=\"small muted\" style=\"margin-top:6px\">Total ${s.perDay.reduce((a,p)=>a+p.n,0)} kunjungan halaman</div></div>\n  <div class=\"grid\"><div class=\"card\"><h3>\ud83e\udded Fitur paling sering dibuka</h3><table class=\"t\"><thead><tr><th>Fitur</th><th>Dibuka</th><th>Orang</th></tr></thead><tbody>${s.features.slice(0,25).map(f=>`<tr><td>${esc(f.key)}</td><td>${f.views}</td><td>${f.users}</td></tr>`).join(\"\")||'<tr><td colspan=\"3\" class=\"empty\">Belum ada data</td></tr>'}</tbody></table></div>\n  <div class=\"card\"><h3>\ud83d\udc65 Anggota</h3><div style=\"max-height:520px;overflow:auto\"><table class=\"t\"><thead><tr><th>Nama</th><th>Dibuka</th><th>Terakhir</th></tr></thead><tbody>${s.users.sort((a,b)=>b.views-a.views).map(u=>`<tr><td>${esc(u.name)}<div class=\"small faint\">${esc(u.level)} \u00b7 ${esc(u.divisi)}</div></td><td>${u.views}</td><td class=\"small\">${u.last?esc(u.last):'<span class=\"badge b-gray\">belum pernah</span>'}</td></tr>`).join(\"\")}</tbody></table></div></div></div>`;\n};\nPAGES.keamanan=async el=>{\n  const s=await api(\"session\"),st=await K(\"status\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><h3>\ud83d\udd11 Ganti PIN admin</h3>${help(s.pinSource===\"env\"?\"Sekarang PIN diambil dari rahasia <code>ADMIN_PIN</code> di Cloudflare. Setelah diganti di sini, PIN baru yang berlaku.\":\"PIN sudah diganti dari halaman ini. Kalau lupa PIN: hapus kunci <code>admin_pin</code> di Cloudflare KV, maka PIN kembali ke rahasia <code>ADMIN_PIN</code>.\")}\n  <form id=\"pf\"><label class=\"f\">PIN lama</label><input class=\"inp\" type=\"password\" name=\"old\" required autocomplete=\"current-password\"><label class=\"f\">PIN baru (minimal 6 karakter)</label><input class=\"inp\" type=\"password\" name=\"pin\" minlength=\"6\" required autocomplete=\"new-password\"><label class=\"f\">Ulangi PIN baru</label><input class=\"inp\" type=\"password\" name=\"pin2\" minlength=\"6\" required autocomplete=\"new-password\"><div class=\"acts\"><button class=\"btn btn-p\">Ganti PIN</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udc64 Operator Pusat Kendali di dashboard</h3>${help(\"Selain lewat /admin dengan PIN, orang di daftar ini juga bisa membuka Pusat Kendali dari dalam dashboard (menu Administrasi \u2192 Pusat Kendali) memakai akun Google mereka. Boleh dikosongkan.\")}\n  <form id=\"of2\"><textarea name=\"emails\" rows=\"3\" placeholder=\"email1@gmail.com, email2@gmail.com\">${esc(st.ops.stored.join(\", \"))}</textarea>${st.ops.fromEnv.length?`<div class=\"small muted\">Dari pengaturan Cloudflare: ${esc(st.ops.fromEnv.join(\", \"))}</div>`:\"\"}<div class=\"acts\"><button class=\"btn btn-p\">Simpan operator</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udee1\ufe0f Keamanan halaman ini</h3><ul class=\"small\" style=\"margin:0;padding-left:18px;line-height:1.8\"><li>Sesi login berlaku 8 jam, lalu harus memasukkan PIN lagi.</li><li>5\u00d7 PIN salah \u2192 dikunci 15 menit untuk perangkat itu.</li><li>Semua tindakan tercatat di <a href=\"#log\">Log Aktivitas</a>.</li><li>Jangan bagikan PIN lewat grup. Ganti PIN kalau ada pengurus yang keluar.</li></ul></div></div>`;\n  $(\"#pf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;if(f.pin.value!==f.pin2.value)return toast(\"PIN baru dan ulangannya tidak sama\",1);const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"pin\",{method:\"PUT\",body:{old:f.old.value,pin:f.pin.value}});e.target.reset();toast(\"PIN berhasil diganti \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#of2\").onsubmit=async e=>{e.preventDefault();const b=$(\".btn-p\",e.target);busy(b,!0);try{await KP(\"ops\",{emails:e.target.elements.emails.value.split(/[\\s,;]+/).filter(Boolean)},\"PUT\");toast(\"Daftar operator disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nboot();\n</script>\n</body>\n</html>\n";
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

export { Hc as default, dr as runReminders };
