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
      version: "MCFITUR-8b",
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
