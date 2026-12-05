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
      version: "MCFITUR-7",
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
var mcAdminPage = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>Pusat Kendali \u00b7 Muamalah Circle</title>\n<link rel=\"icon\" href=\"/logo.png\">\n<style>\n:root{--g:#0D5C48;--g2:#0a4a3a;--bg:#F4F7F5;--card:#fff;--line:#E3EAE6;--tx:#16241F;--mu:#5B6B65;--warn:#B26508;--red:#B42318;--yel:#8f6a06}\n*{box-sizing:border-box}\nbody{margin:0;font:14px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;background:var(--bg);color:var(--tx)}\na{color:var(--g)}\nbutton,input,select,textarea{font:inherit}\n.hidden{display:none!important}\n/* login */\n#login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(160deg,#0D5C48,#0a3d31)}\n.lbox{background:#fff;border-radius:18px;padding:32px 28px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:center}\n.lbox img{width:64px;height:64px;border-radius:14px}\n.lbox h1{font-size:20px;margin:12px 0 4px}\n.lbox p{color:var(--mu);margin:0 0 18px;font-size:13px}\n.pin{width:100%;font-size:26px;letter-spacing:.4em;text-align:center;padding:12px;border:2px solid var(--line);border-radius:12px;outline:none}\n.pin:focus{border-color:var(--g)}\n.lerr{color:var(--red);font-size:13px;min-height:20px;margin:10px 0}\n/* layout */\nheader{background:var(--g);color:#fff;display:flex;align-items:center;gap:12px;padding:10px 18px;position:sticky;top:0;z-index:5}\nheader img{width:32px;height:32px;border-radius:8px}\nheader b{font-size:16px}\nheader .sp{flex:1}\nheader a,header button{color:#fff;background:rgba(255,255,255,.14);border:0;border-radius:8px;padding:6px 12px;text-decoration:none;cursor:pointer;font-size:13px}\n.wrap{display:flex;min-height:calc(100vh - 52px)}\nnav{width:230px;background:#fff;border-right:1px solid var(--line);padding:12px 8px;flex-shrink:0}\nnav .grp{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);padding:12px 10px 4px}\nnav a{display:block;padding:8px 10px;border-radius:8px;color:var(--tx);text-decoration:none}\nnav a.on{background:#E6F0EC;color:var(--g);font-weight:600}\nmain{flex:1;padding:22px;max-width:1150px;min-width:0}\nh1{font-size:22px;margin:0 0 4px}\n.lead{color:var(--mu);margin:0 0 16px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:16px}\n.card h3{margin:0;font-size:15px}\n.card-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px}\n.grid .card{margin:0}\ntable.t{width:100%;border-collapse:collapse}\n.t th,.t td{text-align:left;padding:8px;border-bottom:1px solid var(--line);vertical-align:top}\n.t th{font-size:12px;color:var(--mu);font-weight:600}\n.scroll{overflow-x:auto}\n.btn{background:#fff;border:1px solid #C9D6D0;border-radius:9px;padding:7px 14px;cursor:pointer;color:var(--tx)}\n.btn:hover{border-color:var(--g)}\n.btn-p{background:var(--g);border-color:var(--g);color:#fff}\n.btn-p:hover{background:var(--g2)}\n.btn-s{padding:4px 10px;font-size:12.5px}\n.btn[disabled]{opacity:.6;cursor:wait}\n.inp,textarea,select{width:100%;padding:8px 10px;border:1px solid #C9D6D0;border-radius:9px;background:#fff}\ntextarea{resize:vertical}\n.inp:focus,textarea:focus,select:focus{outline:2px solid #BFE0D3;border-color:var(--g)}\nlabel.f{display:block;margin:10px 0 4px;font-weight:600;font-size:13px}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.row>*{flex:1;min-width:120px}\n.acts{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}\n.badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:600}\n.b-green{background:#E3F4EC;color:#0D6B4A}.b-red{background:#FDECEA;color:var(--red)}.b-yellow{background:#FFF4D6;color:var(--yel)}.b-gray{background:#EEF1F0;color:var(--mu)}\n.help{background:#F0F6F3;border-left:3px solid var(--g);padding:10px 12px;border-radius:0 10px 10px 0;color:#2b3d36;margin:0 0 12px;font-size:13px}\n.warn{background:#FFF7E8;border-left:3px solid var(--warn);padding:10px 12px;border-radius:0 10px 10px 0;margin:10px 0;font-size:13px}\n.small{font-size:12.5px}.muted{color:var(--mu)}.faint{color:#8A9993}\n.empty{text-align:center;color:var(--mu);padding:24px}\n.sk{height:14px;background:linear-gradient(90deg,#eef2f0,#f7f9f8,#eef2f0);border-radius:6px;margin:10px 0;animation:sk 1.2s infinite}\n@keyframes sk{0%{opacity:.6}50%{opacity:1}100%{opacity:.6}}\ncode{background:#EEF1F0;padding:1px 5px;border-radius:5px;font-size:12px}\n#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#16241F;color:#fff;padding:10px 18px;border-radius:10px;z-index:50;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.2)}\n#toast.err{background:var(--red)}\n#modal{position:fixed;inset:0;background:rgba(10,30,24,.45);display:flex;align-items:flex-start;justify-content:center;padding:6vh 14px;z-index:40;overflow:auto}\n.mbox{background:#fff;border-radius:14px;max-width:620px;width:100%;padding:18px}\n.mbox h3{margin:0 0 10px}\n.sw{width:18px;height:18px;accent-color:var(--g)}\n.bar{display:flex;align-items:flex-end;gap:2px;height:90px;margin-top:8px}\n.bar div{flex:1;background:#8CC5B0;border-radius:3px 3px 0 0;min-height:2px}\n.mt{display:none}\n@media(max-width:820px){nav{position:fixed;left:-260px;top:52px;bottom:0;z-index:20;transition:left .2s;overflow:auto}nav.open{left:0;box-shadow:0 0 40px rgba(0,0,0,.2)}.mt{display:inline-block}main{padding:14px}}\n.fid{font:12px ui-monospace,Menlo,monospace;vertical-align:middle;margin-left:8px;padding:4px 10px;border-radius:999px;border:1px dashed #0e8a62;background:#f3faf6;color:#08553d;cursor:pointer}.fid:hover{background:#e2f3ea}\n</style>\n</head>\n<body>\n<div id=\"login\" class=\"hidden\">\n  <form class=\"lbox\" id=\"lform\" autocomplete=\"off\">\n    <img src=\"/logo.png\" alt=\"\">\n    <h1>Pusat Kendali</h1>\n    <p>Website MIS Muamalah Circle \u00b7 khusus admin</p>\n    <div id=\"lnote\"></div>\n    <input class=\"pin\" id=\"lpin\" type=\"password\" inputmode=\"numeric\" placeholder=\"\u2022\u2022\u2022\u2022\u2022\u2022\" autocomplete=\"current-password\" maxlength=\"64\" required>\n    <div class=\"lerr\" id=\"lerr\"></div>\n    <button class=\"btn btn-p\" style=\"width:100%;padding:11px\" id=\"lbtn\">Masuk</button>\n    <p style=\"margin:16px 0 0\"><a href=\"/\">\u2190 Kembali ke website</a></p>\n  </form>\n</div>\n<div id=\"app\" class=\"hidden\">\n  <header>\n    <button class=\"mt\" id=\"mt\">\u2630</button>\n    <img src=\"/logo.png\" alt=\"\"><b>Pusat Kendali</b><span class=\"small\" style=\"opacity:.8\">Muamalah Circle</span>\n    <span class=\"sp\"></span>\n    <a href=\"/\" target=\"_blank\" rel=\"noopener\">Buka website \u2197</a>\n    <button id=\"logout\">Keluar</button>\n  </header>\n  <div class=\"wrap\">\n    <nav id=\"nav\"></nav>\n    <main id=\"view\"></main>\n  </div>\n</div>\n<div id=\"toast\" class=\"hidden\"></div>\n<div id=\"modal\" class=\"hidden\"><div class=\"mbox\" id=\"mbox\"></div></div>\n<script>\n\"use strict\";\nconst FID={\"kondisi\": \"X01\", \"menu\": \"X02\", \"database\": \"X03\", \"cadangan\": \"X04\", \"pengguna\": \"X05\", \"akses\": \"X06\", \"divisi\": \"X07\", \"landing\": \"X08\", \"otomatis\": \"X09\", \"log\": \"X10\", \"statistik\": \"X11\", \"keamanan\": \"X12\"},HFID={\"#/\": \"U01\", \"#/kerja\": \"U02\", \"#/monitoring\": \"U03\", \"#/struktur\": \"U04\", \"#/leaderboard\": \"U05\", \"#/ringkasan\": \"U06\", \"#/divisi/admin-komunitas\": \"D01\", \"#/divisi/finance\": \"D02\", \"#/divisi/program\": \"D03\", \"#/divisi/media\": \"D04\", \"#/divisi/komunitas\": \"D05\", \"#/divisi/multimedia\": \"D06\", \"#/keuangan\": \"K01\", \"#/volunteer\": \"K02\", \"#/proyek\": \"K03\", \"#/repliz\": \"K04\", \"#/kegiatan\": \"K05\", \"#/akun\": \"A01\", \"#/pengajuan\": \"A02\", \"#/rapat\": \"A03\", \"#/laporan\": \"A04\", \"#/landing-admin\": \"A05\", \"#/pendaftaran\": \"A06\", \"#/hak-akses\": \"A07\", \"#/lihat-sebagai\": \"A08\", \"#/statistik\": \"A09\", \"#/kendali\": \"A10\", \"#/data\": \"F01\", \"#/sop\": \"F02\", \"#/workspace\": \"F03\", \"#/db\": \"F04\", \"#/page\": \"F05\", \"#/panduan\": \"B01\", \"#/akses-request\": \"B02\", \"#/feedback\": \"B03\", \"#/riwayat\": \"B04\", \"#/pengaturan\": \"B05\", \"#/v\": \"R01\", \"#/v/kerja\": \"R02\", \"#/v/project\": \"R03\", \"#/v/struktur\": \"R04\", \"#/v/laporan\": \"R05\", \"#/v/sop\": \"R06\", \"#/v/drive\": \"R07\", \"#/v/panduan\": \"R08\"};\nconst TABS=[\n [\"Tahap 1 \u00b7 Sistem\",[[\"kondisi\",\"\ud83e\ude7a\",\"Kondisi Sistem\"],[\"menu\",\"\ud83e\udded\",\"Menu & Fitur\"],[\"database\",\"\ud83d\uddc3\ufe0f\",\"Database\"],[\"cadangan\",\"\ud83d\udcbe\",\"Cadangan\"]]],\n [\"Tahap 2 \u00b7 Orang & Konten\",[[\"pengguna\",\"\ud83d\udc65\",\"Pengguna\"],[\"akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"divisi\",\"\ud83c\udfe2\",\"Divisi\"],[\"landing\",\"\ud83c\udf10\",\"Landing Page\"]]],\n [\"Tahap 3 \u00b7 Otomatis & Laporan\",[[\"otomatis\",\"\u23f0\",\"Email & Pengingat\"],[\"log\",\"\ud83d\udcdc\",\"Log Aktivitas\"],[\"statistik\",\"\ud83d\udcc8\",\"Statistik\"]]],\n [\"Akun\",[[\"keamanan\",\"\ud83d\udd11\",\"Keamanan & PIN\"]]]\n];\nconst KEYNAME={access_cfg:\"Hak akses menu\",kendali_db:\"Pengalihan database\",kendali_menu:\"Menu\",kendali_ops:\"Daftar operator\",kendali_cols:\"Patokan kolom\",landing_cfg:\"Landing page\",div_calendars:\"Kalender divisi\",notifcfg:\"Notifikasi\",vol_cfg:\"Pengaturan volunteer\",proj_tpl:\"Template proyek\",lp_ops:\"Operator landing page\",acc_ops:\"Operator akun komunitas\",fin_rek:\"Rekening keuangan\",admin_div:\"Data divisi\",admin_remind:\"Email & pengingat\"};\nconst $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst help=h=>`<div class=\"help\">${h}</div>`;\nconst sk=(n=3)=>Array.from({length:n},()=>'<div class=\"sk\"></div>').join(\"\");\nconst fmt=d=>{if(!d)return\"\";const x=new Date(d);return isNaN(x)?String(d):x.toLocaleString(\"id-ID\",{day:\"numeric\",month:\"short\",year:\"numeric\",hour:\"2-digit\",minute:\"2-digit\"})};\nconst today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);\nlet tt;function toast(m,err){const t=$(\"#toast\");t.textContent=m;t.className=err?\"err\":\"\";clearTimeout(tt);tt=setTimeout(()=>t.className=\"hidden\",3800)}\nfunction busy(b,on,label){if(!b)return;if(on){b.dataset.l=b.textContent;b.disabled=!0;b.textContent=label||\"Menyimpan\u2026\"}else{b.disabled=!1;b.dataset.l&&(b.textContent=b.dataset.l)}}\nfunction modal(title,html){$(\"#mbox\").innerHTML=`<h3>${title}</h3>${html}`;$(\"#modal\").classList.remove(\"hidden\");$$(\"[data-close]\",$(\"#mbox\")).forEach(b=>b.onclick=closeModal);return $(\"#mbox\")}\nfunction closeModal(){$(\"#modal\").classList.add(\"hidden\")}\n$(\"#modal\").onclick=e=>{e.target.id===\"modal\"&&closeModal()};\nasync function api(path,{method=\"GET\",body}={}){\n  const r=await fetch(\"/api/admin/\"+path,{method,credentials:\"same-origin\",headers:{\"Content-Type\":\"application/json\",\"X-MC\":\"1\"},body:body?JSON.stringify(body):void 0,cache:\"no-store\"});\n  const j=await r.json().catch(()=>({}));\n  if(r.status===401&&j.login){showLogin();throw new Error(j.error)}\n  if(!r.ok||j.error)throw new Error(j.error||(\"Gagal (\"+r.status+\")\"));\n  return j;\n}\nconst K=p=>api(\"k/\"+p), KP=(p,body,method=\"POST\")=>api(\"k/\"+p,{method,body});\n/* ---------- login ---------- */\nasync function boot(){\n  let s={};try{s=await api(\"session\")}catch(e){}\n  if(s.ok)return showApp();\n  showLogin(s);\n}\nfunction showLogin(s){\n  $(\"#app\").classList.add(\"hidden\");$(\"#login\").classList.remove(\"hidden\");\n  if(s&&s.configured===false)$(\"#lnote\").innerHTML=`<div class=\"warn\" style=\"text-align:left\">PIN admin belum dipasang. Minta pengelola Cloudflare menambahkan rahasia <code>ADMIN_PIN</code> (minimal 6 angka/huruf) di Worker website.</div>`;\n  setTimeout(()=>$(\"#lpin\").focus(),50);\n}\n$(\"#lform\").onsubmit=async e=>{e.preventDefault();const b=$(\"#lbtn\");busy(b,!0,\"Memeriksa\u2026\");$(\"#lerr\").textContent=\"\";\n  try{await api(\"login\",{method:\"POST\",body:{pin:$(\"#lpin\").value}});$(\"#lpin\").value=\"\";showApp()}catch(x){$(\"#lerr\").textContent=x.message}busy(b,!1)};\n$(\"#logout\").onclick=async()=>{try{await api(\"logout\",{method:\"POST\",body:{}})}catch{}location.reload()};\n$(\"#mt\").onclick=()=>$(\"#nav\").classList.toggle(\"open\");\nfunction showApp(){$(\"#login\").classList.add(\"hidden\");$(\"#app\").classList.remove(\"hidden\");route()}\nwindow.addEventListener(\"hashchange\",route);\n/* ---------- router ---------- */\nfunction hashParts(){const h=location.hash.replace(/^#\\/?/,\"\");const [p,qs]=h.split(\"?\");return{tab:p||\"kondisi\",q:new URLSearchParams(qs||\"\")}}\nasync function route(){\n  if($(\"#app\").classList.contains(\"hidden\"))return;\n  const {tab,q}=hashParts();\n  $(\"#nav\").innerHTML=TABS.map(([g,items])=>`<div class=\"grp\">${esc(g)}</div>`+items.map(([k,i,t])=>`<a href=\"#${k}\" class=\"${k===tab?\"on\":\"\"}\">${i} ${esc(t)}</a>`).join(\"\")).join(\"\");\n  $(\"#nav\").classList.remove(\"open\");\n  const v=$(\"#view\"),f=PAGES[tab]||PAGES.kondisi;\n  const meta=TABS.flatMap(x=>x[1]).find(x=>x[0]===tab)||TABS[0][1][0];\n  v.innerHTML=`<h1>${meta[1]} ${esc(meta[2])} <button type=\"button\" class=\"fid\" id=\"fid\" title=\"ID fitur halaman ini. Klik untuk menyalin ID + link, lalu tempel saat meminta revisi/perbaikan.\">\ud83d\udd17 MC-${FID[meta[0]]||\"X00\"}</button></h1><p class=\"lead\">${esc(LEADS[meta[0]]||\"\")}</p><div id=\"pg\">${sk(4)}</div>`;\n  $(\"#fid\").onclick=()=>{const t=\"[MC-\"+(FID[meta[0]]||\"X00\")+\"] Admin \u00b7 \"+meta[2]+\"\\n\"+location.origin+\"/admin#\"+meta[0];navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast(\"ID & link fitur disalin \u2713\")).catch(()=>prompt(\"Salin teks ini:\",t)):prompt(\"Salin teks ini:\",t)};\n  try{await f($(\"#pg\"),q)}catch(e){$(\"#pg\").innerHTML=`<div class=\"card warn\">\u26a0\ufe0f ${esc(e.message)} <button class=\"btn btn-s\" onclick=\"route()\">Coba lagi</button></div>`}\n}\nconst LEADS={\n kondisi:\"Cek apakah semua sambungan website sehat, dan lihat error terakhir.\",\n menu:\"Nyalakan/matikan menu, ganti nama dan ikon menu di website.\",\n database:\"Daftar semua database & halaman Notion yang dipakai website. Cek kesehatan atau alihkan ke database lain.\",\n cadangan:\"Setiap perubahan pengaturan otomatis dicadangkan. Pulihkan kapan saja, atau simpan ke file.\",\n pengguna:\"Tambah, ubah, aktifkan atau nonaktifkan anggota yang boleh masuk website (database Akses Website).\",\n akses:\"Atur menu mana yang boleh dibuka oleh setiap peran. Koordinator selalu bisa membuka semua menu.\",\n divisi:\"Ubah nama tampilan, ikon, dan folder Google Drive tiap divisi.\",\n landing:\"Ubah isi halaman depan website (muamalahcircle.my.id) tanpa kode.\",\n otomatis:\"Atur email otomatis, pengingat deadline, jam check-in, dan mode notifikasi.\",\n log:\"Catatan siapa melakukan apa di Pusat Kendali, error website, dan riwayat aktivitas anggota.\",\n statistik:\"Seberapa sering website dan tiap fitur dipakai anggota.\",\n keamanan:\"Ganti PIN admin dan atur operator Pusat Kendali di dalam dashboard.\"\n};\nconst PAGES={};\n/* ---------- TAHAP 1 ---------- */\nPAGES.kondisi=async el=>{\n  const e=await K(\"status\");\n  const ok=(t,n)=>`<span class=\"badge ${t?\"b-green\":\"b-red\"}\">${t?\"\u2713 \"+(n||\"Baik\"):\"\u2715 Bermasalah\"}</span>`;\n  el.innerHTML=`<div class=\"grid\">\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udd0c Sambungan</h3><button class=\"btn btn-s\" id=\"ref\">\ud83d\udd04 Segarkan data website</button></div>\n   <table class=\"t\"><tbody>\n   <tr><td>Notion</td><td>${ok(e.notion.ok,\"Tersambung\")}${e.notion.msg?`<div class=\"small muted\">${esc(e.notion.msg)}</div>`:\"\"}</td></tr>\n   <tr><td>Google (Drive, Kalender, Gmail)</td><td>${ok(e.google.connected,\"Tersambung\")}${e.google.account?`<div class=\"small muted\">${esc(e.google.account)}</div>`:\"\"}</td></tr>\n   <tr><td>Penyimpanan Cloudflare (KV)</td><td>${ok(e.kv,\"Aktif\")}</td></tr>\n   ${Object.entries(e.secrets).map(([k,v])=>`<tr><td class=\"small\">Rahasia <code>${esc(k)}</code></td><td>${v?ok(!0,\"Terpasang\"):'<span class=\"badge b-yellow\">Belum dipasang</span>'}</td></tr>`).join(\"\")}\n   </tbody></table>${help(\"<b>Segarkan data website</b> mengosongkan ingatan sementara website, supaya data terbaru dari Notion langsung terbaca. Aman ditekan kapan saja.\")}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udccb Ringkasan pengaturan</h3></div><table class=\"t\"><tbody>\n   <tr><td>Database yang dialihkan</td><td><b>${e.overrides}</b> <a class=\"small\" href=\"#database\">atur \u2192</a></td></tr>\n   <tr><td>Menu yang dinonaktifkan</td><td><b>${e.menuOff}</b> <a class=\"small\" href=\"#menu\">atur \u2192</a></td></tr>\n   <tr><td>Versi fitur</td><td>${esc(e.version)}</td></tr></tbody></table></div>\n  <div class=\"card\" style=\"grid-column:1/-1\"><div class=\"card-h\"><h3>\u26a0\ufe0f Error terakhir</h3></div>${e.errors.length?`<div style=\"max-height:320px;overflow:auto\"><table class=\"t\"><tbody>${e.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t||\"\"))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||x.error||JSON.stringify(x)).slice(0,240))}</div></td></tr>`).join(\"\")}</tbody></table></div>`:'<div class=\"empty small\">Tidak ada error tercatat \ud83c\udf89</div>'}</div></div>`;\n  $(\"#ref\").onclick=async ev=>{busy(ev.target,!0,\"Menyegarkan\u2026\");try{await KP(\"refresh\",{});toast(\"Data website disegarkan \u2713\")}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n};\nlet DIVS=null;async function divs(){return DIVS||(DIVS=(await api(\"div\")).items)}\nfunction menuCatalog(){const a=[[\"Utama\",\"#/\",\"\ud83c\udfe0\",\"Beranda\"],[\"Utama\",\"#/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Saya\"],[\"Utama\",\"#/monitoring\",\"\ud83d\udcca\",\"Monitoring Divisi\"],[\"Utama\",\"#/struktur\",\"\ud83e\udec2\",\"Struktur Komunitas\"],[\"Utama\",\"#/leaderboard\",\"\ud83c\udfc6\",\"Rapot & Apresiasi\"],[\"Utama\",\"#/ringkasan\",\"\ud83d\udcca\",\"Ringkasan Bulanan\"]];\n for(const d of DIVS||[])a.push([\"Divisi\",\"#/divisi/\"+d.key,d.over.icon||d.base.icon,d.over.name||d.base.name]);\n a.push([\"Kegiatan & Keuangan\",\"#/keuangan\",\"\ud83d\udcb0\",\"Keuangan\"],[\"Kegiatan & Keuangan\",\"#/volunteer\",\"\ud83d\ude4b\",\"Proyek Relawan\"],[\"Kegiatan & Keuangan\",\"#/proyek\",\"\ud83d\udcc1\",\"Proyek\"],[\"Kegiatan & Keuangan\",\"#/repliz\",\"\ud83d\udce3\",\"Repliz \u00b7 Media Sosial\"],[\"Administrasi\",\"#/akun\",\"\ud83d\udd10\",\"Request Akun\"],[\"Administrasi\",\"#/pengajuan\",\"\ud83d\udcd1\",\"Pengajuan\"],[\"Administrasi\",\"#/rapat\",\"\ud83d\udcc5\",\"Rapat & Agenda\"],[\"Administrasi\",\"#/laporan\",\"\ud83d\udcdd\",\"Laporan\"],[\"Administrasi\",\"#/landing-admin\",\"\ud83c\udf10\",\"Kelola Landing Page\"],[\"Administrasi\",\"#/pendaftaran\",\"\ud83d\ude4b\",\"Pendaftaran Anggota\"],[\"Administrasi\",\"#/hak-akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"Administrasi\",\"#/lihat-sebagai\",\"\ud83d\udc40\",\"Lihat sebagai\"],[\"Administrasi\",\"#/statistik\",\"\ud83d\udcc8\",\"Statistik Penggunaan\"],[\"Data & File\",\"#/data\",\"\ud83d\uddc2\ufe0f\",\"Pusat Data\"],[\"Data & File\",\"#/sop\",\"\ud83d\udcd0\",\"SOP & Panduan\"],[\"Data & File\",\"#/workspace\",\"\ud83d\udcc1\",\"Google Drive\"],[\"Bantuan\",\"#/panduan\",\"\ud83d\udcd8\",\"Panduan\"],[\"Bantuan\",\"#/akses-request\",\"\ud83d\udd10\",\"Permintaan / Pengajuan Akses\"],[\"Bantuan\",\"#/feedback\",\"\ud83d\udcac\",\"Feedback Website\"],[\"Bantuan\",\"#/riwayat\",\"\ud83d\udd75\ufe0f\",\"Riwayat Aktivitas\"],[\"Bantuan\",\"#/pengaturan\",\"\u2699\ufe0f\",\"Pengaturan\"],[\"Ruang Relawan\",\"#/v\",\"\ud83c\udfe0\",\"Dashboard Relawan\"],[\"Ruang Relawan\",\"#/v/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Relawan\"],[\"Ruang Relawan\",\"#/v/project\",\"\ud83d\udcbc\",\"Project Relawan\"],[\"Ruang Relawan\",\"#/v/struktur\",\"\ud83e\udec2\",\"Struktur Relawan\"],[\"Ruang Relawan\",\"#/v/laporan\",\"\ud83d\udcdd\",\"Laporan Relawan\"],[\"Ruang Relawan\",\"#/v/sop\",\"\ud83d\udcd0\",\"SOP & Panduan Kerja\"],[\"Ruang Relawan\",\"#/v/drive\",\"\ud83d\udcc1\",\"Google Drive Project\"],[\"Ruang Relawan\",\"#/v/panduan\",\"\ud83d\udcd8\",\"Panduan Pengisian\"]);return a}\nPAGES.menu=async el=>{\n  await divs();const cur=(await K(\"menu\")).items||{},cat=menuCatalog();let g=\"\";\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Aktif</b>: kalau dimatikan, menu hilang untuk semua anggota dan halamannya tidak bisa dibuka. Fiturnya tidak dihapus \u2014 nyalakan lagi untuk mengembalikan. <b>Nama</b> dan <b>Ikon</b>: kosongkan untuk memakai bawaan. Siapa boleh melihat menu per peran diatur di tab <a href='#akses'>Hak Akses Menu</a>.\")}\n  <form id=\"mf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th><th style=\"width:60px\">Aktif</th><th>Nama di menu</th><th style=\"width:90px\">Ikon</th></tr></thead><tbody>\n  ${cat.map(([gr,h,ico,t])=>{const d=cur[h]||{},head=gr!==g?`<tr><td colspan=\"4\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(gr)}</b></td></tr>`:\"\";g=gr;return head+`<tr data-h=\"${esc(h)}\"><td>${esc(ico)} ${esc(t)}<div class=\"small faint\">${HFID[h]?\"<b>MC-\"+HFID[h]+\"</b> \u00b7 \":\"\"}${esc(h)}</div></td><td><input class=\"sw\" type=\"checkbox\" data-on ${d.off?\"\":\"checked\"} ${h===\"#/\"?\"disabled\":\"\"}></td><td><input class=\"inp\" data-t maxlength=\"40\" placeholder=\"${esc(t)}\" value=\"${esc(d.t||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(ico)}\" value=\"${esc(d.ico||\"\")}\"></td></tr>`}).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"mreset\">Kembalikan semua ke bawaan</button><button class=\"btn btn-p\">Simpan menu</button></div></form></div>`;\n  const save=async items=>{await KP(\"menu\",{items},\"PUT\");toast(\"Menu disimpan \u2713 Berlaku saat anggota memuat ulang website.\")};\n  $(\"#mf\").onsubmit=async e=>{e.preventDefault();const items={};$$(\"tr[data-h]\",e.target).forEach(r=>{const off=!$(\"[data-on]\",r).checked,t=$(\"[data-t]\",r).value.trim(),ico=$(\"[data-i]\",r).value.trim();(off||t||ico)&&(items[r.dataset.h]={off,t,ico})});const b=$(\".btn-p\",e.target);busy(b,!0);try{await save(items)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#mreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua menu ke nama, ikon, dan status bawaan?\"))return;busy(e.target,!0);try{await save({});route()}catch(x){toast(x.message,1)}busy(e.target,!1)};\n};\nPAGES.database=async(el,q)=>{\n  const all=(await K(\"db\")).items,g=q.get(\"g\")||\"\",groups=[...new Set(all.map(i=>i.group))],list=all.filter(i=>!g||i.group===g);\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Cek kesehatan</b> memastikan database masih ada dan kolomnya lengkap. <b>Ganti</b> mengalihkan fitur ke database lain cukup dengan menempel link Notion. Database baru harus punya nama kolom yang sama dan sudah dibagikan ke integrasi website (Notion \u2192 \u2022\u2022\u2022 \u2192 Connections).\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"dg\" style=\"max-width:300px\"><option value=\"\">Semua kelompok (${all.length})</option>${groups.map(x=>`<option ${x===g?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\")}</select><button class=\"btn btn-p btn-s\" id=\"dcheck\" style=\"flex:0\">\ud83e\ude7a Cek kesehatan ${list.length} item</button><span class=\"small muted\">\ud83d\udd34 inti \u00b7 \ud83d\udfe1 terhubung \u00b7 \ud83d\udfe2 mandiri \u00b7 \ud83d\udcc4 halaman</span></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Kelompok</th><th>Kesehatan</th><th></th></tr></thead><tbody>\n  ${list.map(i=>`<tr data-id=\"${esc(i.id)}\"><td>${i.label} <b>${esc(i.name)}</b>${i.override?`<div class=\"small\"><span class=\"badge b-yellow\">Dialihkan</span> ke <b>${esc(i.override.title||i.override.id)}</b> <span class=\"faint\">oleh ${esc(i.override.by||\"\")}</span></div>`:\"\"}</td><td class=\"small\">${esc(i.group)}</td><td class=\"small\" data-hs><span class=\"faint\">belum dicek</span></td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-set>Ganti</button>${i.override?' <button class=\"btn btn-s\" data-reset>Bawaan</button>':\"\"}${i.kind===\"ds\"?' <button class=\"btn btn-s\" data-base title=\"Simpan daftar kolom saat ini sebagai patokan\">Patokan</button>':\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div></div>`;\n  $(\"#dg\").onchange=e=>location.hash=\"#database\"+(e.target.value?\"?g=\"+encodeURIComponent(e.target.value):\"\");\n  $(\"#dcheck\").onclick=async e=>{busy(e.target,!0,\"Mengecek\u2026\");const ids=list.map(i=>i.id);for(let s=0;s<ids.length;s+=8){const part=ids.slice(s,s+8);const res=await KP(\"db/check\",{ids:part}).catch(x=>({results:part.map(id=>({id,ok:!1,msg:x.message}))}));for(const p of res.results){const c=$(`tr[data-id=\"${p.id}\"] [data-hs]`,el);c&&(c.innerHTML=p.ok?`${p.trashed?'<span class=\"badge b-red\">Ada di Trash</span>':p.missing.length?`<span class=\"badge b-yellow\">Kolom hilang: ${esc(p.missing.join(\", \"))}</span>`:'<span class=\"badge b-green\">\u2713 Sehat</span>'} <span class=\"faint\">${esc(p.title)}${p.count?` \u00b7 ${p.count} kolom`:\"\"}</span>${p.url?` <a href=\"${esc(p.url)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}`:`<span class=\"badge b-red\">\u2715 ${esc(p.msg)}</span>`)}}busy(e.target,!1)};\n  $$(\"[data-set]\",el).forEach(b=>b.onclick=()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id),m=modal(`Ganti ${it.kind===\"ds\"?\"database\":\"halaman\"} \u00b7 ${esc(it.name)}`,`<form id=\"sf\">${help(`Tempel link ${it.kind===\"ds\"?\"database\":\"halaman\"} Notion yang baru. Semua fitur yang tadinya memakai <b>${esc(it.name)}</b> akan memakai yang baru. Pengaturan lama otomatis dicadangkan.`)}<label class=\"f\">Link Notion baru</label><input class=\"inp\" name=\"link\" required placeholder=\"https://www.notion.so/...\"><div id=\"sw\"></div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Ganti</button></div></form>`);let force=!1;\n   $(\"#sf\",m).onsubmit=async e=>{e.preventDefault();const bb=$(\".btn-p\",e.target);busy(bb,!0,\"Memeriksa\u2026\");try{const r=await KP(\"db/set\",{id:it.id,link:e.target.elements.link.value,force});if(r.needConfirm){force=!0;$(\"#sw\",m).innerHTML=`<div class=\"warn\">\u26a0\ufe0f Database <b>${esc(r.title)}</b> tidak punya kolom: <b>${esc(r.missing.join(\", \"))}</b>. Fitur yang memakai kolom itu bisa error. Tambahkan dulu kolomnya di Notion, atau klik <b>Tetap ganti</b> kalau yakin.</div>`;busy(bb,!1);bb.textContent=\"Tetap ganti\";return}closeModal();toast(`Dialihkan ke \"${r.title}\" \u2713`);route()}catch(x){busy(bb,!1);toast(x.message,1)}}});\n  $$(\"[data-reset]\",el).forEach(b=>b.onclick=async()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id);if(!confirm(`Kembalikan \"${it.name}\" ke database bawaan?`))return;busy(b,!0);try{await KP(\"db/reset\",{id:it.id});toast(\"Dikembalikan ke bawaan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n  $$(\"[data-base]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0);try{const r=await KP(\"db/baseline\",{id:b.closest(\"tr\").dataset.id});toast(`Patokan disimpan: ${r.count} kolom \u2713`)}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.cadangan=async el=>{\n  const e=await K(\"backup\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcbe Cadangan otomatis</h3><button class=\"btn btn-s\" id=\"snap\">\uff0b Buat cadangan sekarang</button></div>${help(\"Setiap kali pengaturan diubah, kondisi sebelumnya otomatis disimpan di sini (15 terakhir). Klik <b>Pulihkan</b> untuk kembali ke kondisi itu.\")}\n  ${e.snaps.length?`<table class=\"t\"><tbody>${e.snaps.map(s=>`<tr><td class=\"small\" style=\"white-space:nowrap\">${esc(fmt(s.at))}</td><td class=\"small\"><b>${esc(s.why||\"\")}</b><div class=\"faint\">oleh ${esc(s.by||\"\")}</div></td><td><button class=\"btn btn-s\" data-rs=\"${esc(s.id)}\">Pulihkan</button></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty small\">Belum ada cadangan.</div>'}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udce6 Simpan ke file</h3></div>${help(\"Unduh semua pengaturan website ke satu file, lalu simpan di Google Drive. Kalau perlu, unggah lagi di sini untuk memulihkan. Isi database Notion tidak ikut, hanya pengaturan. PIN admin tidak ikut.\")}\n  <button class=\"btn btn-p\" id=\"exp\">\u2b07\ufe0f Unduh file pengaturan</button><hr style=\"border:0;border-top:1px solid var(--line);margin:16px 0\"><label class=\"f\">Pulihkan dari file</label><input type=\"file\" id=\"file\" accept=\".json,application/json\"><div class=\"small muted\" style=\"margin-top:8px\">Yang tersimpan: ${e.keys.map(k=>esc(KEYNAME[k]||k)).join(\", \")}</div></div></div>`;\n  const restore=async body=>{if(!confirm(\"Pulihkan pengaturan? Pengaturan sekarang akan dicadangkan dulu.\"))return;try{await KP(\"backup/restore\",body);DIVS=null;toast(\"Pengaturan dipulihkan \u2713\");route()}catch(x){toast(x.message,1)}};\n  $$(\"[data-rs]\",el).forEach(b=>b.onclick=()=>restore({snapId:b.dataset.rs}));\n  $(\"#snap\").onclick=async ev=>{busy(ev.target,!0);try{await KP(\"backup/snap\",{why:\"Cadangan manual\"});toast(\"Cadangan dibuat \u2713\");route()}catch(x){busy(ev.target,!1);toast(x.message,1)}};\n  $(\"#exp\").onclick=async ev=>{busy(ev.target,!0,\"Menyiapkan\u2026\");try{const d=await K(\"backup/export\"),bl=new Blob([JSON.stringify(d,null,2)],{type:\"application/json\"}),a=document.createElement(\"a\");a.href=URL.createObjectURL(bl);a.download=`pengaturan-website-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n  $(\"#file\").onchange=async ev=>{const f=ev.target.files[0];if(!f)return;let d;try{d=JSON.parse(await f.text())}catch{return toast(\"File tidak bisa dibaca. Pastikan ini file pengaturan dari website.\",1)}await restore({file:d});ev.target.value=\"\"};\n};\n/* ---------- TAHAP 2 ---------- */\nPAGES.pengguna=async(el,q)=>{\n  const d=await api(\"users\"),f=q.get(\"f\")||\"aktif\",s=(q.get(\"s\")||\"\").toLowerCase();\n  let list=d.members.filter(m=>f===\"semua\"||(f===\"aktif\"?m.active:!m.active)).filter(m=>!s||(m.name+\" \"+m.email+\" \"+m.divisi+\" \"+m.level).toLowerCase().includes(s));\n  list.sort((a,b)=>String(a.divisi).localeCompare(String(b.divisi))||String(a.name).localeCompare(String(b.name)));\n  const cnt=k=>d.members.filter(m=>k===\"semua\"||(k===\"aktif\"?m.active:!m.active)).length;\n  el.innerHTML=`<div class=\"card\">${help(\"Data ini langsung tersimpan di database Notion <b>Akses Website</b>. Anggota yang <b>nonaktif</b> tidak bisa masuk website, tapi datanya tetap ada. Orang baru masuk memakai akun Google dengan email yang didaftarkan di sini.\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"uf\" style=\"max-width:200px\">${[[\"aktif\",\"Aktif\"],[\"nonaktif\",\"Nonaktif\"],[\"semua\",\"Semua\"]].map(([k,t])=>`<option value=\"${k}\" ${k===f?\"selected\":\"\"}>${t} (${cnt(k)})</option>`).join(\"\")}</select><input class=\"inp\" id=\"us\" placeholder=\"Cari nama, email, divisi\u2026\" value=\"${esc(s)}\"><button class=\"btn btn-p\" id=\"uadd\" style=\"flex:0;white-space:nowrap\">\uff0b Tambah anggota</button></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Level</th><th>Divisi</th><th>Status</th><th></th></tr></thead><tbody>\n  ${list.map(m=>`<tr><td><b>${esc(m.name)}</b><div class=\"small muted\">${esc(m.email)}</div>${m.jabatan?`<div class=\"small faint\">${esc(m.jabatan)}</div>`:\"\"}</td><td>${esc(m.level)}${(m.roles||[]).length?`<div class=\"small faint\">${esc(m.roles.join(\", \"))}</div>`:\"\"}</td><td class=\"small\">${esc(m.divisi)}</td><td>${m.active?'<span class=\"badge b-green\">Aktif</span>':'<span class=\"badge b-gray\">Nonaktif</span>'}</td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-ed=\"${esc(m.id)}\">Ubah</button> <button class=\"btn btn-s\" data-tg=\"${esc(m.id)}\">${m.active?\"Nonaktifkan\":\"Aktifkan\"}</button></td></tr>`).join(\"\")||'<tr><td colspan=\"5\" class=\"empty\">Tidak ada anggota.</td></tr>'}\n  </tbody></table></div></div>`;\n  const go=()=>location.hash=\"#pengguna?f=\"+$(\"#uf\").value+($(\"#us\").value?\"&s=\"+encodeURIComponent($(\"#us\").value):\"\");\n  $(\"#uf\").onchange=go;let t;$(\"#us\").oninput=()=>{clearTimeout(t);t=setTimeout(go,500)};\n  const opts=(arr,v)=>`<option value=\"\">\u2014</option>`+[...new Set([...arr,...(v&&!arr.includes(v)?[v]:[])])].map(x=>`<option ${x===v?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\");\n  const form=m=>{m=m||{active:!0,level:\"Staff\"};const md=modal(m.id?\"Ubah anggota\":\"Tambah anggota\",`<form id=\"uform\">\n   <label class=\"f\">Nama lengkap *</label><input class=\"inp\" name=\"Nama\" required value=\"${esc(m.name||\"\")}\">\n   <label class=\"f\">Email Google (untuk masuk website) *</label><input class=\"inp\" name=\"Email\" type=\"email\" required value=\"${esc(m.email||\"\")}\">\n   <div class=\"row\"><div><label class=\"f\">Level</label><select class=\"inp\" name=\"Level\">${opts(d.levels,m.level)}</select></div><div><label class=\"f\">Divisi</label><select class=\"inp\" name=\"Divisi\">${opts(d.divisions,m.divisi)}</select></div></div>\n   <label class=\"f\">Peran khusus</label><div class=\"row\" style=\"gap:14px\">${d.roles.map(r=>`<label class=\"small\" style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-role value=\"${esc(r)}\" ${(m.roles||[]).includes(r)?\"checked\":\"\"}> ${esc(r)}</label>`).join(\"\")||'<span class=\"small muted\">Tidak ada pilihan</span>'}</div>\n   <div class=\"row\"><div><label class=\"f\">Jabatan</label><input class=\"inp\" name=\"Jabatan\" value=\"${esc(m.jabatan||\"\")}\"></div><div><label class=\"f\">WhatsApp</label><input class=\"inp\" name=\"WhatsApp\" value=\"${esc(m.wa||\"\")}\"></div></div>\n   <label class=\"f\">Email akun Notion (kalau berbeda)</label><input class=\"inp\" name=\"Email Notion\" type=\"email\" value=\"${esc(m.notionEmail||\"\")}\">\n   <label class=\"f\">Jobdesk</label><textarea name=\"Jobdesk\" rows=\"2\">${esc(m.jobdesk||\"\")}</textarea>\n   <label class=\"small\" style=\"display:block;margin-top:10px\"><input type=\"checkbox\" class=\"sw\" name=\"Aktif\" ${m.active?\"checked\":\"\"}> Aktif (boleh masuk website)</label>\n   <div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Simpan</button></div></form>`);\n   $(\"#uform\",md).onsubmit=async e=>{e.preventDefault();const fm=e.target,v={};for(const k of[\"Nama\",\"Email\",\"Level\",\"Divisi\",\"Jabatan\",\"WhatsApp\",\"Email Notion\",\"Jobdesk\"])v[k]=fm.elements[k].value;v[\"Peran Khusus\"]=$$(\"[data-role]:checked\",fm).map(x=>x.value);v.Aktif=fm.elements.Aktif.checked;const b=$(\".btn-p\",fm);busy(b,!0);try{m.id?await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:v}}):await api(\"users\",{method:\"POST\",body:{values:v}});closeModal();toast(\"Data anggota disimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}}};\n  $(\"#uadd\").onclick=()=>form();\n  $$(\"[data-ed]\",el).forEach(b=>b.onclick=()=>form(d.members.find(m=>m.id===b.dataset.ed)));\n  $$(\"[data-tg]\",el).forEach(b=>b.onclick=async()=>{const m=d.members.find(x=>x.id===b.dataset.tg);if(!confirm(`${m.active?\"Nonaktifkan\":\"Aktifkan\"} ${m.name}?`))return;busy(b,!0);try{await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:{Aktif:!m.active}}});toast(\"Tersimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n};\nconst AK_CAT=[[\"Utama\",[[\"kerja\",\"Lembar Kerja Saya\"],[\"monitoring\",\"Monitoring Divisi\"],[\"struktur\",\"Struktur Komunitas (lihat)\"],[\"leaderboard\",\"Rapot & Apresiasi\"],[\"ringkasan\",\"Ringkasan Bulanan\"]]],[\"Divisi\",[[\"divisi\",\"Halaman divisi\"]]],[\"Data divisi (menu di dalam halaman divisi)\",[[\"divisi:todo\",\"To Do lama (dipindah ke Lembar Kerja)\"],[\"divisi:lintas\",\"Tugas lintas divisi\"],[\"divisi:konten\",\"Social Media Content (Media)\"],[\"divisi:db\",\"Jobdesk, Report & database divisi\"],[\"divisi:checkin\",\"Check-in tim\"],[\"divisi:notulensi\",\"Notulensi\"],[\"divisi:weekly\",\"Laporan Mingguan\"],[\"divisi:bulanan\",\"Laporan Bulanan\"],[\"divisi:berita\",\"Berita Acara\"],[\"divisi:agenda\",\"Kalender divisi\"],[\"divisi:files\",\"Google Drive divisi\"],[\"divisi:sop\",\"SOP divisi\"],[\"divisi:link\",\"Link Penting\"],[\"divisi:kegiatan\",\"Lembar kerja kegiatan\"],[\"divisi:page\",\"Halaman Notion divisi\"]]],[\"Kegiatan & Keuangan\",[[\"kegiatan\",\"Kegiatan\"],[\"keuangan\",\"Keuangan\"],[\"volunteer\",\"Proyek Relawan (menu pengurus)\"],[\"v\",\"Ruang Relawan\"],[\"proyek\",\"Proyek (internal, relawan, program)\"],[\"akun\",\"Request Akun\"],[\"repliz\",\"Repliz \u00b7 Media Sosial\"]]],[\"Administrasi\",[[\"pengajuan\",\"Pengajuan\"],[\"rapat\",\"Rapat & Agenda\"],[\"laporan\",\"Laporan\"],[\"landing-admin\",\"Kelola Landing Page\"]]],[\"Data & File\",[[\"data\",\"Pusat Data\"],[\"db\",\"Tabel database Notion\"],[\"page\",\"Halaman Notion\"],[\"sop\",\"SOP & Panduan\"],[\"workspace\",\"Google Drive\"]]],[\"Bantuan\",[[\"panduan\",\"Panduan website\"],[\"feedback\",\"Feedback Website\"]]]];\nconst AK_ROLES=[[\"PIC\",\"PIC Divisi\"],[\"Staff\",\"Staff Divisi\"],[\"Volunteer\",\"Volunteer\"],[\"Pembina\",\"Pembina\"],[\"Bendahara\",\"Bendahara\"]];\nconst AK_DEF={Volunteer:[\"monitoring\",\"struktur\",\"ringkasan\",\"divisi\",\"kajian\",\"kegiatan\",\"keuangan\",\"pengajuan\",\"rapat\",\"laporan\",\"data\",\"db\",\"page\",\"sop\",\"workspace\",\"landing-admin\"]};\nPAGES.akses=async el=>{\n  const a=await api(\"access\"),h=a.hide||{},hid=r=>[...(h[r]??AK_DEF[r]??[]),...(r===\"Staff\"&&(a.ver||0)<33?[\"volunteer\",\"v\"]:[])];\n  el.innerHTML=`<div class=\"card\">${help(\"Centang = menu tampil & bisa dibuka oleh peran itu. Koordinator selalu bisa membuka semua menu. Pengecualian <b>per orang</b> tetap diatur dari dashboard (menu Hak Akses Menu \u2192 per orang). Perubahan berlaku saat anggota memuat ulang website.\")}\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th>${AK_ROLES.map(([,t])=>`<th style=\"text-align:center\">${t}</th>`).join(\"\")}</tr></thead><tbody>\n  ${AK_CAT.map(([c,items])=>`<tr><td colspan=\"${AK_ROLES.length+1}\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(c)}</b></td></tr>`+items.map(([k,t])=>`<tr><td>${esc(t)}</td>${AK_ROLES.map(([r])=>`<td style=\"text-align:center\"><input type=\"checkbox\" class=\"sw\" data-r=\"${r}\" data-k=\"${esc(k)}\" ${hid(r).includes(k)?\"\":\"checked\"}></td>`).join(\"\")}</tr>`).join(\"\")).join(\"\")}\n  <tr><td class=\"small muted\">Hak Akses \u00b7 Lihat sebagai \u00b7 Statistik \u00b7 Pengaturan \u00b7 Riwayat Aktivitas</td>${AK_ROLES.map(()=>'<td style=\"text-align:center\" class=\"small faint\">Khusus Koordinator</td>').join(\"\")}</tr>\n  </tbody></table></div><div class=\"acts\"><button class=\"btn\" id=\"akdef\">Kembalikan bawaan</button><button class=\"btn btn-p\" id=\"aksave\">Simpan hak akses</button></div></div>`;\n  const save=async hide=>{await api(\"access\",{method:\"PUT\",body:{hide}});toast(\"Hak akses disimpan \u2713\")};\n  $(\"#aksave\").onclick=async e=>{const hide={};for(const[r]of AK_ROLES)hide[r]=$$(`input[data-r=\"${r}\"]`,el).filter(i=>!i.checked).map(i=>i.dataset.k);busy(e.target,!0);try{await save(hide)}catch(x){toast(x.message,1)}busy(e.target,!1)};\n  $(\"#akdef\").onclick=async e=>{if(!confirm(\"Kembalikan hak akses semua peran ke bawaan?\"))return;busy(e.target,!0);try{await save({Volunteer:AK_DEF.Volunteer});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\nPAGES.divisi=async el=>{\n  DIVS=null;const items=await divs();\n  el.innerHTML=`<div class=\"card\">${help(\"Kosongkan kolom untuk memakai bawaan. Mengganti <b>nama tampilan</b> tidak mengubah pilihan <b>Divisi</b> di Notion \u2014 data lama tetap terbaca. Folder Drive harus link <code>https://drive.google.com/\u2026</code>. Menambah divisi baru masih perlu bantuan Claude (struktur databasenya berbeda-beda).\")}\n  <form id=\"dvf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Divisi</th><th>Nama tampilan</th><th style=\"width:80px\">Ikon</th><th>Folder Google Drive</th></tr></thead><tbody>\n  ${items.map(d=>`<tr data-k=\"${esc(d.key)}\"><td>${esc(d.base.icon)} <b>${esc(d.base.name)}</b><div class=\"small faint\">${esc(d.key)}</div></td><td><input class=\"inp\" data-n maxlength=\"60\" placeholder=\"${esc(d.base.name)}\" value=\"${esc(d.over.name||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(d.base.icon)}\" value=\"${esc(d.over.icon||\"\")}\"></td><td><input class=\"inp\" data-d placeholder=\"${esc(d.base.drive||\"\")}\" value=\"${esc(d.over.drive||\"\")}\">${d.base.drive?`<a class=\"small\" href=\"${esc(d.over.drive||d.base.drive)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button class=\"btn btn-p\">Simpan divisi</button></div></form></div>`;\n  $(\"#dvf\").onsubmit=async e=>{e.preventDefault();const it={};$$(\"tr[data-k]\",e.target).forEach(r=>{const o={name:$(\"[data-n]\",r).value.trim(),icon:$(\"[data-i]\",r).value.trim(),drive:$(\"[data-d]\",r).value.trim()};if(o.drive&&!/^https:\\/\\/drive\\.google\\.com\\//.test(o.drive)){toast(\"Link Drive harus diawali https://drive.google.com/\",1);throw 0}(o.name||o.icon||o.drive)&&(it[r.dataset.k]=o)});const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"div\",{method:\"PUT\",body:{items:it}});DIVS=null;toast(\"Divisi disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nPAGES.landing=async el=>{\n  const d=await api(\"landing\"),c=d.cfg;\n  const prog=(p={})=>`<tr data-pr><td><input class=\"inp\" data-x=\"icon\" maxlength=\"8\" value=\"${esc(p.icon||\"\")}\" style=\"width:60px\"></td><td><input class=\"inp\" data-x=\"title\" value=\"${esc(p.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(p.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional) https://\u2026\" value=\"${esc(p.link||\"\")}\" style=\"margin-top:6px\"></td><td><select class=\"inp\" data-x=\"status\"><option value=\"berjalan\" ${p.status!==\"segera\"?\"selected\":\"\"}>Berjalan</option><option value=\"segera\" ${p.status===\"segera\"?\"selected\":\"\"}>Segera</option></select></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const news=(n={})=>`<tr data-nw><td><input class=\"inp\" data-x=\"date\" type=\"date\" value=\"${esc(n.date||\"\")}\"></td><td><input class=\"inp\" data-x=\"title\" placeholder=\"Judul\" value=\"${esc(n.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(n.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional)\" value=\"${esc(n.link||\"\")}\" style=\"margin-top:6px\"></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const SRC=[[\"events\",\"Otomatis: event terlaksana\"],[\"programs\",\"Otomatis: program berjalan\"],[\"pengurus\",\"Otomatis: pengurus & volunteer aktif\"],[\"members\",\"Otomatis: member (dari Sheet)\"],[\"videos\",\"Otomatis: video YouTube\"],[\"manual\",\"Angka manual\"]];\n  const SEC=[[\"pengurus\",\"Struktur pengurus\"],[\"jadwal\",\"Jadwal kegiatan\"],[\"kabar\",\"Kabar terbaru\"],[\"dokumentasi\",\"Foto dokumentasi\"],[\"video\",\"Video YouTube\"]];\n  el.innerHTML=`<form id=\"lf\">\n  <div class=\"card\">${help(`Perubahan langsung tampil di halaman depan setelah disimpan. Saat ini terbaca: <b>${d.photos}</b> foto, <b>${d.videos}</b> video, <b>${d.upcoming}</b> jadwal mendatang. <a href=\"/\" target=\"_blank\" rel=\"noopener\">Lihat landing page \u2197</a>`)}\n   <h3>\ud83e\uddb8 Bagian atas (hero)</h3>\n   <div class=\"row\"><div><label class=\"f\">Teks kecil di atas judul</label><input class=\"inp\" name=\"eyebrow\" value=\"${esc(c.hero.eyebrow)}\"></div><div><label class=\"f\">Judul</label><input class=\"inp\" name=\"title\" value=\"${esc(c.hero.title)}\"></div></div>\n   <label class=\"f\">Kata yang berganti-ganti (pisahkan koma)</label><input class=\"inp\" name=\"words\" value=\"${esc((c.hero.words||[]).join(\", \"))}\">\n   <label class=\"f\">Paragraf pembuka</label><textarea name=\"lead\" rows=\"3\">${esc(c.hero.lead)}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udd4c Tentang, visi & misi</h3>\n   <label class=\"f\">Tentang komunitas</label><textarea name=\"about\" rows=\"3\">${esc(c.about)}</textarea>\n   <label class=\"f\">Visi</label><input class=\"inp\" name=\"visi\" value=\"${esc(c.visi)}\">\n   <label class=\"f\">Misi (satu baris satu misi)</label><textarea name=\"misi\" rows=\"4\">${esc((c.misi||[]).join(\"\\n\"))}</textarea></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83c\udf93 Program</h3><button type=\"button\" class=\"btn btn-s\" id=\"addp\">\uff0b Program</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Ikon</th><th>Isi</th><th>Status</th><th></th></tr></thead><tbody id=\"pbody\">${(c.programs||[]).map(prog).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udd22 Angka statistik (4 kotak)</h3><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Label</th><th>Sumber angka</th><th>Angka manual</th></tr></thead><tbody>${[0,1,2,3].map(i=>{const s=(c.stats||[])[i]||{};return`<tr data-st><td><input class=\"inp\" data-x=\"label\" value=\"${esc(s.label||\"\")}\"></td><td><select class=\"inp\" data-x=\"source\">${SRC.map(([k,t])=>`<option value=\"${k}\" ${s.source===k?\"selected\":\"\"}>${t}</option>`).join(\"\")}</select></td><td><input class=\"inp\" data-x=\"value\" value=\"${esc(s.value||\"\")}\" placeholder=\"hanya untuk Angka manual\"></td></tr>`}).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcf0 Kabar terbaru</h3><button type=\"button\" class=\"btn btn-s\" id=\"addn\">\uff0b Kabar</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th style=\"width:150px\">Tanggal</th><th>Isi</th><th></th></tr></thead><tbody id=\"nbody\">${(c.news||[]).map(news).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udcde Kontak & tautan</h3>\n   <div class=\"row\"><div><label class=\"f\">Nomor WhatsApp (angka saja, 62\u2026)</label><input class=\"inp\" name=\"wa\" value=\"${esc(c.contact.whatsapp||\"\")}\"></div><div><label class=\"f\">Tulisan nomor WhatsApp</label><input class=\"inp\" name=\"waL\" value=\"${esc(c.contact.whatsappLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link Instagram</label><input class=\"inp\" name=\"ig\" value=\"${esc(c.contact.instagram||\"\")}\"></div><div><label class=\"f\">Tulisan Instagram</label><input class=\"inp\" name=\"igL\" value=\"${esc(c.contact.instagramLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link TikTok</label><input class=\"inp\" name=\"tt\" value=\"${esc(c.contact.tiktok||\"\")}\"></div><div><label class=\"f\">Link Threads</label><input class=\"inp\" name=\"th\" value=\"${esc(c.contact.threads||\"\")}\"></div><div><label class=\"f\">Link Facebook</label><input class=\"inp\" name=\"fb\" value=\"${esc(c.contact.facebook||\"\")}\"></div></div>\n   <label class=\"f\">Link tombol \"Gabung\"</label><input class=\"inp\" name=\"join\" value=\"${esc(c.join||\"\")}\"></div>\n  <div class=\"card\"><h3>\ud83c\udfac Media & data member</h3>\n   <div class=\"row\"><div><label class=\"f\">Kanal YouTube (@nama atau link)</label><input class=\"inp\" name=\"youtube\" value=\"${esc(c.youtube||\"\")}\"></div><div style=\"max-width:160px\"><label class=\"f\">Jumlah video</label><input class=\"inp\" name=\"maxVideos\" type=\"number\" min=\"0\" max=\"12\" value=\"${esc(c.maxVideos??6)}\"></div></div>\n   <label class=\"f\">Foto tambahan (link/ID Google Drive, satu per baris)</label><textarea name=\"extraPhotos\" rows=\"3\">${esc((c.extraPhotos||[]).join(\"\\n\"))}</textarea>\n   <div class=\"row\"><div><label class=\"f\">Link Google Sheet data member</label><input class=\"inp\" name=\"memberSheet\" value=\"${esc(c.memberSheet||\"\")}\"></div><div><label class=\"f\">Link Google Form pendaftaran member</label><input class=\"inp\" name=\"memberForm\" value=\"${esc(c.memberForm||\"\")}\"></div></div>\n   <label class=\"f\">Catatan internal (tidak tampil di website)</label><textarea name=\"internalNote\" rows=\"2\">${esc(c.internalNote||\"\")}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udc41\ufe0f Bagian yang ditampilkan</h3><div class=\"row\" style=\"gap:16px\">${SEC.map(([k,t])=>`<label style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-sec=\"${k}\" ${c.sections?.[k]!==!1?\"checked\":\"\"}> ${t}</label>`).join(\"\")}</div></div>\n  <div class=\"card\" style=\"position:sticky;bottom:10px;display:flex;gap:8px;justify-content:flex-end;box-shadow:0 6px 20px rgba(0,0,0,.08)\"><button type=\"button\" class=\"btn\" id=\"lreset\">Kembalikan isi bawaan</button><button class=\"btn btn-p\">\ud83d\udcbe Simpan landing page</button></div>\n  </form>`;\n  const bindDel=()=>$$(\"[data-del]\",el).forEach(b=>b.onclick=()=>b.closest(\"tr\").remove());bindDel();\n  $(\"#addp\").onclick=()=>{$(\"#pbody\").insertAdjacentHTML(\"beforeend\",prog({status:\"berjalan\"}));bindDel()};\n  $(\"#addn\").onclick=()=>{$(\"#nbody\").insertAdjacentHTML(\"beforeend\",news({date:today()}));bindDel()};\n  const rows=(sel)=>$$(sel,el).map(r=>{const o={};$$(\"[data-x]\",r).forEach(i=>o[i.dataset.x]=i.value.trim());return o});\n  const send=async cfg=>{await api(\"landing\",{method:\"PUT\",body:{cfg}});toast(\"Landing page disimpan \u2713\")};\n  $(\"#lf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,lines=v=>v.split(\"\\n\").map(s=>s.trim()).filter(Boolean);\n   const cfg={...c,hero:{eyebrow:f.eyebrow.value,title:f.title.value,words:f.words.value.split(\",\").map(s=>s.trim()).filter(Boolean),lead:f.lead.value},about:f.about.value,visi:f.visi.value,misi:lines(f.misi.value),programs:rows(\"[data-pr]\").filter(p=>p.title),stats:rows(\"[data-st]\"),news:rows(\"[data-nw]\").filter(n=>n.title),\n    contact:{whatsapp:f.wa.value,whatsappLabel:f.waL.value,instagram:f.ig.value,instagramLabel:f.igL.value,tiktok:f.tt.value,threads:f.th.value,facebook:f.fb.value},join:f.join.value,youtube:f.youtube.value,maxVideos:Number(f.maxVideos.value)||0,extraPhotos:lines(f.extraPhotos.value),memberSheet:f.memberSheet.value,memberForm:f.memberForm.value,internalNote:f.internalNote.value,\n    sections:Object.fromEntries($$(\"[data-sec]\",el).map(i=>[i.dataset.sec,i.checked]))};\n   const b=$(\".btn-p\",e.target);busy(b,!0);try{await send(cfg)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#lreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua isi landing page ke bawaan? (Kondisi sekarang otomatis dicadangkan.)\"))return;busy(e.target,!0);try{await send({...d.defaults});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\n/* ---------- TAHAP 3 ---------- */\nPAGES.otomatis=async el=>{\n  const d=await api(\"remind\"),c=d.cfg||{},on=k=>c[k]!==!1;\n  const sw=(k,t,desc)=>`<tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" data-k=\"${k}\" ${on(k)?\"checked\":\"\"}></td><td><b>${t}</b><div class=\"small muted\">${desc}</div></td></tr>`;\n  el.innerHTML=`${d.google?\"\":`<div class=\"warn\">\u26a0\ufe0f Akun Google komunitas belum terhubung, jadi email belum bisa terkirim (notifikasi di website tetap jalan). Hubungkan dari dashboard \u2192 Pengaturan.</div>`}\n  <form id=\"of\"><div class=\"grid\">\n  <div class=\"card\"><h3>\ud83d\udce7 Email otomatis harian</h3><table class=\"t\"><tbody>\n   ${sw(\"daily\",\"Pengingat harian (pagi)\",\"Tugas & agenda hari ini, H-3, yang terlambat, pengajuan yang menunggu, laporan bulanan.\")}\n   ${sw(\"apresiasi\",\"Apresiasi anggota\",\"Ucapan apresiasi otomatis untuk anggota berprestasi.\")}\n   ${sw(\"puncak\",\"Pengingat puncak kerja\",\"Peringatan beban tugas menumpuk.\")}\n   ${sw(\"ringkasan\",\"Ringkasan email\",\"Ringkasan notifikasi untuk yang memilih mode harian.\")}\n  </tbody></table></div>\n  <div class=\"card\"><h3>\u23f3 Pengingat deadline</h3><table class=\"t\"><tbody>\n   ${sw(\"h7\",\"H-7\",\"Email + notifikasi 7 hari sebelum deadline.\")}\n   ${sw(\"h2\",\"H-2\",\"Email + notifikasi 2 hari sebelum deadline.\")}\n   ${sw(\"h6\",\"6 jam sebelum deadline\",\"Hanya untuk tugas yang deadline-nya ada jamnya. Perlu jadwal tiap jam di Cloudflare (lihat panduan).\")}\n  </tbody></table>${help(\"Hari-H dan H-3 sudah termasuk di <b>Pengingat harian</b>. Berlaku untuk To Do divisi, Checklist kegiatan, dan Task Board relawan. Setiap tugas hanya diingatkan sekali per tahap.\")}</div>\n  <div class=\"card\"><h3>\ud83d\udd58 Batas jam check-in</h3><div class=\"row\"><div><label class=\"f\">Check-in masuk paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkIn\" value=\"${esc(c.checkIn||d.base.checkIn)}\"></div><div><label class=\"f\">Check-out paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkOut\" value=\"${esc(c.checkOut||d.base.checkOut)}\"></div></div><div class=\"small muted\" style=\"margin-top:6px\">Bawaan: ${esc(d.base.checkIn)} & ${esc(d.base.checkOut)} WIB. Lewat jam ini dianggap terlambat.</div></div>\n  <div class=\"card\"><h3>\ud83d\udd14 Mode notifikasi email</h3><select class=\"inp\" name=\"notif\">${d.notifModes.map(m=>`<option value=\"${m}\" ${m===d.notif?\"selected\":\"\"}>${{langsung:\"Langsung \u2014 email dikirim saat ada kejadian\",harian:\"Harian \u2014 dikumpulkan jadi 1 email ringkasan\",mati:\"Mati \u2014 hanya notifikasi di website\"}[m]||m}</option>`).join(\"\")}</select></div>\n  </div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-t=\"daily\">\ud83d\udc40 Uji pengingat harian</button><button type=\"button\" class=\"btn\" data-t=\"deadline\">\ud83d\udc40 Uji H-7/H-2</button><button type=\"button\" class=\"btn\" data-t=\"hour\">\ud83d\udc40 Uji 6 jam</button><button class=\"btn btn-p\">Simpan pengaturan</button></div></form>\n  <div id=\"otest\"></div>`;\n  $(\"#of\").onsubmit=async e=>{e.preventDefault();const f=e.target,b={checkIn:f.elements.checkIn.value,checkOut:f.elements.checkOut.value,notif:f.elements.notif.value};$$(\"[data-k]\",f).forEach(i=>b[i.dataset.k]=i.checked);const bb=$(\".btn-p\",f);busy(bb,!0);try{await api(\"remind\",{method:\"PUT\",body:b});toast(\"Pengaturan otomatis disimpan \u2713\")}catch(x){toast(x.message,1)}busy(bb,!1)};\n  $$(\"[data-t]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0,\"Menghitung\u2026\");try{const r=await api(\"remind/test\",{method:\"POST\",body:{kind:b.dataset.t}});$(\"#otest\").innerHTML=`<div class=\"card\"><h3>Hasil uji (tidak ada email yang dikirim)</h3>${r.skipped?`<p>${esc(r.skipped)}</p>`:`<p>Akan dikirim ke <b>${r.recipients}</b> orang${r.tasks!=null?` (${r.tasks} tugas)`:\"\"}.</p>${(r.preview||[]).length?`<table class=\"t\"><tbody>${r.preview.map(p=>`<tr><td class=\"small\">${esc(p.to)}</td><td class=\"small\">${esc(p.subject||(p.stage+\" \u00b7 \"+p.count+\" tugas\"))}</td></tr>`).join(\"\")}</tbody></table>`:\"\"}`}</div>`}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.log=async(el,q)=>{\n  const sub=q.get(\"v\")||\"admin\";\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px;flex-wrap:wrap\">${[[\"admin\",\"\ud83d\udd11 Log Pusat Kendali\"],[\"errors\",\"\u26a0\ufe0f Error website\"],[\"riwayat\",\"\ud83d\udd75\ufe0f Riwayat aktivitas anggota\"]].map(([k,t])=>`<a class=\"btn ${k===sub?\"btn-p\":\"\"}\" style=\"flex:0;white-space:nowrap;text-decoration:none\" href=\"#log?v=${k}\">${t}</a>`).join(\"\")}</div><div id=\"lg\">${sk(5)}</div>`;\n  const box=$(\"#lg\");\n  if(sub===\"riwayat\"){const r=await api(\"riwayat\");box.innerHTML=`<div class=\"card\">${r.msg?`<div class=\"warn\">${esc(r.msg)}</div>`:\"\"}${r.rows.length?`<table class=\"t\"><tbody>${r.rows.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td><b>${esc(x.title)}</b><div class=\"small faint\">${esc(x.info)}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada riwayat.</div>'}</div>`;return}\n  const d=await api(\"logs\");\n  if(sub===\"errors\"){box.innerHTML=`<div class=\"card\">${d.errors.length?`<table class=\"t\"><tbody>${d.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||\"\").slice(0,300))}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Tidak ada error tercatat \ud83c\udf89</div>'}</div>`;return}\n  box.innerHTML=`<div class=\"card\">${help(\"Semua tindakan di Pusat Kendali (masuk, PIN salah, simpan pengaturan) tercatat di sini beserta alamat IP-nya. 200 catatan terakhir.\")}${d.admin.length?`<table class=\"t\"><tbody>${d.admin.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td>${x.act===\"PIN salah\"?'<span class=\"badge b-red\">PIN salah</span>':esc(x.act)}</td><td class=\"small faint\">${esc(x.ip)}</td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada catatan.</div>'}</div>`;\n};\nPAGES.statistik=async(el,q)=>{\n  const days=q.get(\"d\")||\"30\",s=await api(\"stats?days=\"+days),max=Math.max(1,...s.perDay.map(p=>p.n));\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px\">${[\"7\",\"30\",\"90\"].map(d=>`<a class=\"btn ${d===days?\"btn-p\":\"\"}\" style=\"flex:0;text-decoration:none\" href=\"#statistik?d=${d}\">${d} hari</a>`).join(\"\")}<span class=\"small muted\">${esc(s.from)} s/d ${esc(s.to)}</span></div>\n  <div class=\"card\"><h3>\ud83d\udcca Kunjungan per hari</h3><div class=\"bar\">${s.perDay.map(p=>`<div title=\"${esc(p.d)}: ${p.n}\" style=\"height:${Math.round(p.n/max*100)}%\"></div>`).join(\"\")}</div><div class=\"small muted\" style=\"margin-top:6px\">Total ${s.perDay.reduce((a,p)=>a+p.n,0)} kunjungan halaman</div></div>\n  <div class=\"grid\"><div class=\"card\"><h3>\ud83e\udded Fitur paling sering dibuka</h3><table class=\"t\"><thead><tr><th>Fitur</th><th>Dibuka</th><th>Orang</th></tr></thead><tbody>${s.features.slice(0,25).map(f=>`<tr><td>${esc(f.key)}</td><td>${f.views}</td><td>${f.users}</td></tr>`).join(\"\")||'<tr><td colspan=\"3\" class=\"empty\">Belum ada data</td></tr>'}</tbody></table></div>\n  <div class=\"card\"><h3>\ud83d\udc65 Anggota</h3><div style=\"max-height:520px;overflow:auto\"><table class=\"t\"><thead><tr><th>Nama</th><th>Dibuka</th><th>Terakhir</th></tr></thead><tbody>${s.users.sort((a,b)=>b.views-a.views).map(u=>`<tr><td>${esc(u.name)}<div class=\"small faint\">${esc(u.level)} \u00b7 ${esc(u.divisi)}</div></td><td>${u.views}</td><td class=\"small\">${u.last?esc(u.last):'<span class=\"badge b-gray\">belum pernah</span>'}</td></tr>`).join(\"\")}</tbody></table></div></div></div>`;\n};\nPAGES.keamanan=async el=>{\n  const s=await api(\"session\"),st=await K(\"status\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><h3>\ud83d\udd11 Ganti PIN admin</h3>${help(s.pinSource===\"env\"?\"Sekarang PIN diambil dari rahasia <code>ADMIN_PIN</code> di Cloudflare. Setelah diganti di sini, PIN baru yang berlaku.\":\"PIN sudah diganti dari halaman ini. Kalau lupa PIN: hapus kunci <code>admin_pin</code> di Cloudflare KV, maka PIN kembali ke rahasia <code>ADMIN_PIN</code>.\")}\n  <form id=\"pf\"><label class=\"f\">PIN lama</label><input class=\"inp\" type=\"password\" name=\"old\" required autocomplete=\"current-password\"><label class=\"f\">PIN baru (minimal 6 karakter)</label><input class=\"inp\" type=\"password\" name=\"pin\" minlength=\"6\" required autocomplete=\"new-password\"><label class=\"f\">Ulangi PIN baru</label><input class=\"inp\" type=\"password\" name=\"pin2\" minlength=\"6\" required autocomplete=\"new-password\"><div class=\"acts\"><button class=\"btn btn-p\">Ganti PIN</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udc64 Operator Pusat Kendali di dashboard</h3>${help(\"Selain lewat /admin dengan PIN, orang di daftar ini juga bisa membuka Pusat Kendali dari dalam dashboard (menu Administrasi \u2192 Pusat Kendali) memakai akun Google mereka. Boleh dikosongkan.\")}\n  <form id=\"of2\"><textarea name=\"emails\" rows=\"3\" placeholder=\"email1@gmail.com, email2@gmail.com\">${esc(st.ops.stored.join(\", \"))}</textarea>${st.ops.fromEnv.length?`<div class=\"small muted\">Dari pengaturan Cloudflare: ${esc(st.ops.fromEnv.join(\", \"))}</div>`:\"\"}<div class=\"acts\"><button class=\"btn btn-p\">Simpan operator</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udee1\ufe0f Keamanan halaman ini</h3><ul class=\"small\" style=\"margin:0;padding-left:18px;line-height:1.8\"><li>Sesi login berlaku 8 jam, lalu harus memasukkan PIN lagi.</li><li>5\u00d7 PIN salah \u2192 dikunci 15 menit untuk perangkat itu.</li><li>Semua tindakan tercatat di <a href=\"#log\">Log Aktivitas</a>.</li><li>Jangan bagikan PIN lewat grup. Ganti PIN kalau ada pengurus yang keluar.</li></ul></div></div>`;\n  $(\"#pf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;if(f.pin.value!==f.pin2.value)return toast(\"PIN baru dan ulangannya tidak sama\",1);const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"pin\",{method:\"PUT\",body:{old:f.old.value,pin:f.pin.value}});e.target.reset();toast(\"PIN berhasil diganti \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#of2\").onsubmit=async e=>{e.preventDefault();const b=$(\".btn-p\",e.target);busy(b,!0);try{await KP(\"ops\",{emails:e.target.elements.emails.value.split(/[\\s,;]+/).filter(Boolean)},\"PUT\");toast(\"Daftar operator disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nboot();\n</script>\n</body>\n</html>\n";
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
