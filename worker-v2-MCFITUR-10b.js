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
  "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"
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
var MC_LBDEF = ["PIC", "Staff", "Volunteer"];
function mcAcc38(c) {
  if (c && typeof c === "object" && (c.ver || 0) < 38 && c.hide && typeof c.hide === "object") {
    c = { ...c, hide: { ...c.hide } };
    for (const L of MC_LBDEF)
      Array.isArray(c.hide[L]) && !c.hide[L].includes("leaderboard") && (c.hide[L] = [...c.hide[L], "leaderboard"]);
  }
  return c;
}
function mcLBOkC(c, u) {
  if (!u || u.level === "Koordinator") return !0;
  c = mcAcc38(c || {}) || {};
  const p = c.user?.[String(u.email || "").toLowerCase()],
    today = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
  if ((p?.hide || []).includes("leaderboard")) return !1;
  if ((p?.show || []).includes("leaderboard") && !(p.exp?.leaderboard && p.exp.leaderboard < today)) return !0;
  const Ls = [u.level, ...((u.roles || []).includes("Bendahara") ? ["Bendahara"] : [])];
  return !Ls.some((L) => (c.hide?.[L] ?? (MC_LBDEF.includes(L) ? ["leaderboard"] : [])).includes("leaderboard"));
}
async function mcLBCfg(e) {
  try {
    return (e.MC_KV && JSON.parse((await e.MC_KV.get("access_cfg")) || "null")) || null;
  } catch {
    return null;
  }
}
async function mcLBOk(e, u) {
  return mcLBOkC(await mcLBCfg(e), u);
}
async function mcLBFilter(e, list) {
  const c = await mcLBCfg(e);
  return list.filter((u) => mcLBOkC(c, u));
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
    d = (await mcLBFilter(a, (await i.loadAccessList(e)).filter((c) => c.active && c.email))).map((c) => c.email),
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
    d = (await mcLBFilter(a, y.filter((c) => c.active && c.email))).map((c) => c.email),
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
    (await mcLBOk(e, t)) ||
      r.deny("Rapot & Apresiasi belum dibuka untuk akun Anda. Minta Koordinator / super admin menyalakannya di Hak Akses Menu.");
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
      return V(mcAcc38((e.MC_KV && JSON.parse((await e.MC_KV.get("access_cfg")) || "null")) || { hide: {} }));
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
      accessCfg: mcAcc38((e.MC_KV && JSON.parse((await e.MC_KV.get("access_cfg")) || "null")) || null),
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
      version: "MCFITUR-10b",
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
var mcAdminPage = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>Pusat Kendali \u00b7 Muamalah Circle</title>\n<link rel=\"icon\" href=\"/logo.png\">\n<style>\n:root{--g:#0D5C48;--g2:#0a4a3a;--bg:#F4F7F5;--card:#fff;--line:#E3EAE6;--tx:#16241F;--mu:#5B6B65;--warn:#B26508;--red:#B42318;--yel:#8f6a06}\n*{box-sizing:border-box}\nbody{margin:0;font:14px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;background:var(--bg);color:var(--tx)}\na{color:var(--g)}\nbutton,input,select,textarea{font:inherit}\n.hidden{display:none!important}\n/* login */\n#login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(160deg,#0D5C48,#0a3d31)}\n.lbox{background:#fff;border-radius:18px;padding:32px 28px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:center}\n.lbox img{width:64px;height:64px;border-radius:14px}\n.lbox h1{font-size:20px;margin:12px 0 4px}\n.lbox p{color:var(--mu);margin:0 0 18px;font-size:13px}\n.pin{width:100%;font-size:26px;letter-spacing:.4em;text-align:center;padding:12px;border:2px solid var(--line);border-radius:12px;outline:none}\n.pin:focus{border-color:var(--g)}\n.lerr{color:var(--red);font-size:13px;min-height:20px;margin:10px 0}\n/* layout */\nheader{background:var(--g);color:#fff;display:flex;align-items:center;gap:12px;padding:10px 18px;position:sticky;top:0;z-index:5}\nheader img{width:32px;height:32px;border-radius:8px}\nheader b{font-size:16px}\nheader .sp{flex:1}\nheader a,header button{color:#fff;background:rgba(255,255,255,.14);border:0;border-radius:8px;padding:6px 12px;text-decoration:none;cursor:pointer;font-size:13px}\n.wrap{display:flex;min-height:calc(100vh - 52px)}\nnav{width:230px;background:#fff;border-right:1px solid var(--line);padding:12px 8px;flex-shrink:0}\nnav .grp{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);padding:12px 10px 4px}\nnav a{display:block;padding:8px 10px;border-radius:8px;color:var(--tx);text-decoration:none}\nnav a.on{background:#E6F0EC;color:var(--g);font-weight:600}\nmain{flex:1;padding:22px;max-width:1150px;min-width:0}\nh1{font-size:22px;margin:0 0 4px}\n.lead{color:var(--mu);margin:0 0 16px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:16px}\n.card h3{margin:0;font-size:15px}\n.card-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px}\n.grid .card{margin:0}\ntable.t{width:100%;border-collapse:collapse}\n.t th,.t td{text-align:left;padding:8px;border-bottom:1px solid var(--line);vertical-align:top}\n.t th{font-size:12px;color:var(--mu);font-weight:600}\n.scroll{overflow-x:auto}\n.btn{background:#fff;border:1px solid #C9D6D0;border-radius:9px;padding:7px 14px;cursor:pointer;color:var(--tx)}\n.btn:hover{border-color:var(--g)}\n.btn-p{background:var(--g);border-color:var(--g);color:#fff}\n.btn-p:hover{background:var(--g2)}\n.btn-s{padding:4px 10px;font-size:12.5px}\n.btn[disabled]{opacity:.6;cursor:wait}\n.inp,textarea,select{width:100%;padding:8px 10px;border:1px solid #C9D6D0;border-radius:9px;background:#fff}\ntextarea{resize:vertical}\n.inp:focus,textarea:focus,select:focus{outline:2px solid #BFE0D3;border-color:var(--g)}\nlabel.f{display:block;margin:10px 0 4px;font-weight:600;font-size:13px}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.row>*{flex:1;min-width:120px}\n.acts{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}\n.badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:600}\n.b-green{background:#E3F4EC;color:#0D6B4A}.b-red{background:#FDECEA;color:var(--red)}.b-yellow{background:#FFF4D6;color:var(--yel)}.b-gray{background:#EEF1F0;color:var(--mu)}\n.help{background:#F0F6F3;border-left:3px solid var(--g);padding:10px 12px;border-radius:0 10px 10px 0;color:#2b3d36;margin:0 0 12px;font-size:13px}\n.warn{background:#FFF7E8;border-left:3px solid var(--warn);padding:10px 12px;border-radius:0 10px 10px 0;margin:10px 0;font-size:13px}\n.small{font-size:12.5px}.muted{color:var(--mu)}.faint{color:#8A9993}\n.empty{text-align:center;color:var(--mu);padding:24px}\n.sk{height:14px;background:linear-gradient(90deg,#eef2f0,#f7f9f8,#eef2f0);border-radius:6px;margin:10px 0;animation:sk 1.2s infinite}\n@keyframes sk{0%{opacity:.6}50%{opacity:1}100%{opacity:.6}}\ncode{background:#EEF1F0;padding:1px 5px;border-radius:5px;font-size:12px}\n#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#16241F;color:#fff;padding:10px 18px;border-radius:10px;z-index:50;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.2)}\n#toast.err{background:var(--red)}\n#modal{position:fixed;inset:0;background:rgba(10,30,24,.45);display:flex;align-items:flex-start;justify-content:center;padding:6vh 14px;z-index:40;overflow:auto}\n.mbox{background:#fff;border-radius:14px;max-width:620px;width:100%;padding:18px}\n.mbox h3{margin:0 0 10px}\n.sw{width:18px;height:18px;accent-color:var(--g)}\n.bar{display:flex;align-items:flex-end;gap:2px;height:90px;margin-top:8px}\n.bar div{flex:1;background:#8CC5B0;border-radius:3px 3px 0 0;min-height:2px}\n.mt{display:none}\n@media(max-width:820px){nav{position:fixed;left:-260px;top:52px;bottom:0;z-index:20;transition:left .2s;overflow:auto}nav.open{left:0;box-shadow:0 0 40px rgba(0,0,0,.2)}.mt{display:inline-block}main{padding:14px}}\n.fid{font:12px ui-monospace,Menlo,monospace;vertical-align:middle;margin-left:8px;padding:4px 10px;border-radius:999px;border:1px dashed #0e8a62;background:#f3faf6;color:#08553d;cursor:pointer}.fid:hover{background:#e2f3ea}\n</style>\n</head>\n<body>\n<div id=\"login\" class=\"hidden\">\n  <form class=\"lbox\" id=\"lform\" autocomplete=\"off\">\n    <img src=\"/logo.png\" alt=\"\">\n    <h1>Pusat Kendali</h1>\n    <p>Website MIS Muamalah Circle \u00b7 khusus admin</p>\n    <div id=\"lnote\"></div>\n    <input class=\"pin\" id=\"lpin\" type=\"password\" inputmode=\"numeric\" placeholder=\"\u2022\u2022\u2022\u2022\u2022\u2022\" autocomplete=\"current-password\" maxlength=\"64\" required>\n    <div class=\"lerr\" id=\"lerr\"></div>\n    <button class=\"btn btn-p\" style=\"width:100%;padding:11px\" id=\"lbtn\">Masuk</button>\n    <p style=\"margin:16px 0 0\"><a href=\"/\">\u2190 Kembali ke website</a></p>\n  </form>\n</div>\n<div id=\"app\" class=\"hidden\">\n  <header>\n    <button class=\"mt\" id=\"mt\">\u2630</button>\n    <img src=\"/logo.png\" alt=\"\"><b>Pusat Kendali</b><span class=\"small\" style=\"opacity:.8\">Muamalah Circle</span>\n    <span class=\"sp\"></span>\n    <a href=\"/\" target=\"_blank\" rel=\"noopener\">Buka website \u2197</a>\n    <button id=\"logout\">Keluar</button>\n  </header>\n  <div class=\"wrap\">\n    <nav id=\"nav\"></nav>\n    <main id=\"view\"></main>\n  </div>\n</div>\n<div id=\"toast\" class=\"hidden\"></div>\n<div id=\"modal\" class=\"hidden\"><div class=\"mbox\" id=\"mbox\"></div></div>\n<script>\n\"use strict\";\nconst FID={\"kondisi\": \"X01\", \"menu\": \"X02\", \"database\": \"X03\", \"cadangan\": \"X04\", \"pengguna\": \"X05\", \"akses\": \"X06\", \"divisi\": \"X07\", \"landing\": \"X08\", \"otomatis\": \"X09\", \"log\": \"X10\", \"statistik\": \"X11\", \"keamanan\": \"X12\", \"sambutan\": \"X13\"},HFID={\"#/\": \"U01\", \"#/kerja\": \"U02\", \"#/monitoring\": \"U03\", \"#/struktur\": \"U04\", \"#/leaderboard\": \"U05\", \"#/ringkasan\": \"U06\", \"#/divisi/admin-komunitas\": \"D01\", \"#/divisi/finance\": \"D02\", \"#/divisi/program\": \"D03\", \"#/divisi/media\": \"D04\", \"#/divisi/komunitas\": \"D05\", \"#/divisi/multimedia\": \"D06\", \"#/keuangan\": \"K01\", \"#/volunteer\": \"K02\", \"#/proyek\": \"K03\", \"#/repliz\": \"K04\", \"#/kegiatan\": \"K05\", \"#/akun\": \"A01\", \"#/pengajuan\": \"A02\", \"#/rapat\": \"A03\", \"#/laporan\": \"A04\", \"#/landing-admin\": \"A05\", \"#/pendaftaran\": \"A06\", \"#/hak-akses\": \"A07\", \"#/lihat-sebagai\": \"A08\", \"#/statistik\": \"A09\", \"#/kendali\": \"A10\", \"#/data\": \"F01\", \"#/sop\": \"F02\", \"#/workspace\": \"F03\", \"#/db\": \"F04\", \"#/page\": \"F05\", \"#/panduan\": \"B01\", \"#/akses-request\": \"B02\", \"#/feedback\": \"B03\", \"#/riwayat\": \"B04\", \"#/pengaturan\": \"B05\", \"#/v\": \"R01\", \"#/v/kerja\": \"R02\", \"#/v/project\": \"R03\", \"#/v/struktur\": \"R04\", \"#/v/laporan\": \"R05\", \"#/v/sop\": \"R06\", \"#/v/drive\": \"R07\", \"#/v/panduan\": \"R08\"};\nconst TABS=[\n [\"Tahap 1 \u00b7 Sistem\",[[\"kondisi\",\"\ud83e\ude7a\",\"Kondisi Sistem\"],[\"menu\",\"\ud83e\udded\",\"Menu & Fitur\"],[\"database\",\"\ud83d\uddc3\ufe0f\",\"Database\"],[\"cadangan\",\"\ud83d\udcbe\",\"Cadangan\"]]],\n [\"Tahap 2 \u00b7 Orang & Konten\",[[\"pengguna\",\"\ud83d\udc65\",\"Pengguna\"],[\"akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"divisi\",\"\ud83c\udfe2\",\"Divisi\"],[\"landing\",\"\ud83c\udf10\",\"Landing Page\"],[\"sambutan\",\"\ud83d\udcdc\",\"Sambutan, Visi & Misi\"]]],\n [\"Tahap 3 \u00b7 Otomatis & Laporan\",[[\"otomatis\",\"\u23f0\",\"Email & Pengingat\"],[\"log\",\"\ud83d\udcdc\",\"Log Aktivitas\"],[\"statistik\",\"\ud83d\udcc8\",\"Statistik\"]]],\n [\"Akun\",[[\"keamanan\",\"\ud83d\udd11\",\"Keamanan & PIN\"]]]\n];\nconst KEYNAME={access_cfg:\"Hak akses menu\",kendali_db:\"Pengalihan database\",kendali_menu:\"Menu\",kendali_ops:\"Daftar operator\",kendali_cols:\"Patokan kolom\",landing_cfg:\"Landing page\",div_calendars:\"Kalender divisi\",notifcfg:\"Notifikasi\",vol_cfg:\"Pengaturan volunteer\",proj_tpl:\"Template proyek\",lp_ops:\"Operator landing page\",acc_ops:\"Operator akun komunitas\",fin_rek:\"Rekening keuangan\",admin_div:\"Data divisi\",admin_remind:\"Email & pengingat\"};\nconst $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst help=h=>`<div class=\"help\">${h}</div>`;\nconst sk=(n=3)=>Array.from({length:n},()=>'<div class=\"sk\"></div>').join(\"\");\nconst fmt=d=>{if(!d)return\"\";const x=new Date(d);return isNaN(x)?String(d):x.toLocaleString(\"id-ID\",{day:\"numeric\",month:\"short\",year:\"numeric\",hour:\"2-digit\",minute:\"2-digit\"})};\nconst today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);\nlet tt;function toast(m,err){const t=$(\"#toast\");t.textContent=m;t.className=err?\"err\":\"\";clearTimeout(tt);tt=setTimeout(()=>t.className=\"hidden\",3800)}\nfunction busy(b,on,label){if(!b)return;if(on){b.dataset.l=b.textContent;b.disabled=!0;b.textContent=label||\"Menyimpan\u2026\"}else{b.disabled=!1;b.dataset.l&&(b.textContent=b.dataset.l)}}\nfunction modal(title,html){$(\"#mbox\").innerHTML=`<h3>${title}</h3>${html}`;$(\"#modal\").classList.remove(\"hidden\");$$(\"[data-close]\",$(\"#mbox\")).forEach(b=>b.onclick=closeModal);return $(\"#mbox\")}\nfunction closeModal(){$(\"#modal\").classList.add(\"hidden\")}\n$(\"#modal\").onclick=e=>{e.target.id===\"modal\"&&closeModal()};\nasync function api(path,{method=\"GET\",body}={}){\n  const r=await fetch(\"/api/admin/\"+path,{method,credentials:\"same-origin\",headers:{\"Content-Type\":\"application/json\",\"X-MC\":\"1\"},body:body?JSON.stringify(body):void 0,cache:\"no-store\"});\n  const j=await r.json().catch(()=>({}));\n  if(r.status===401&&j.login){showLogin();throw new Error(j.error)}\n  if(!r.ok||j.error)throw new Error(j.error||(\"Gagal (\"+r.status+\")\"));\n  return j;\n}\nconst K=p=>api(\"k/\"+p), KP=(p,body,method=\"POST\")=>api(\"k/\"+p,{method,body});\n/* ---------- login ---------- */\nasync function boot(){\n  let s={};try{s=await api(\"session\")}catch(e){}\n  if(s.ok)return showApp();\n  showLogin(s);\n}\nfunction showLogin(s){\n  $(\"#app\").classList.add(\"hidden\");$(\"#login\").classList.remove(\"hidden\");\n  if(s&&s.configured===false)$(\"#lnote\").innerHTML=`<div class=\"warn\" style=\"text-align:left\">PIN admin belum dipasang. Minta pengelola Cloudflare menambahkan rahasia <code>ADMIN_PIN</code> (minimal 6 angka/huruf) di Worker website.</div>`;\n  setTimeout(()=>$(\"#lpin\").focus(),50);\n}\n$(\"#lform\").onsubmit=async e=>{e.preventDefault();const b=$(\"#lbtn\");busy(b,!0,\"Memeriksa\u2026\");$(\"#lerr\").textContent=\"\";\n  try{await api(\"login\",{method:\"POST\",body:{pin:$(\"#lpin\").value}});$(\"#lpin\").value=\"\";showApp()}catch(x){$(\"#lerr\").textContent=x.message}busy(b,!1)};\n$(\"#logout\").onclick=async()=>{try{await api(\"logout\",{method:\"POST\",body:{}})}catch{}location.reload()};\n$(\"#mt\").onclick=()=>$(\"#nav\").classList.toggle(\"open\");\nfunction showApp(){$(\"#login\").classList.add(\"hidden\");$(\"#app\").classList.remove(\"hidden\");route()}\nwindow.addEventListener(\"hashchange\",route);\n/* ---------- router ---------- */\nfunction hashParts(){const h=location.hash.replace(/^#\\/?/,\"\");const [p,qs]=h.split(\"?\");return{tab:p||\"kondisi\",q:new URLSearchParams(qs||\"\")}}\nasync function route(){\n  if($(\"#app\").classList.contains(\"hidden\"))return;\n  const {tab,q}=hashParts();\n  $(\"#nav\").innerHTML=TABS.map(([g,items])=>`<div class=\"grp\">${esc(g)}</div>`+items.map(([k,i,t])=>`<a href=\"#${k}\" class=\"${k===tab?\"on\":\"\"}\">${i} ${esc(t)}</a>`).join(\"\")).join(\"\");\n  $(\"#nav\").classList.remove(\"open\");\n  const v=$(\"#view\"),f=PAGES[tab]||PAGES.kondisi;\n  const meta=TABS.flatMap(x=>x[1]).find(x=>x[0]===tab)||TABS[0][1][0];\n  v.innerHTML=`<h1>${meta[1]} ${esc(meta[2])} <button type=\"button\" class=\"fid\" id=\"fid\" title=\"ID fitur halaman ini. Klik untuk menyalin ID + link, lalu tempel saat meminta revisi/perbaikan.\">\ud83d\udd17 MC-${FID[meta[0]]||\"X00\"}</button></h1><p class=\"lead\">${esc(LEADS[meta[0]]||\"\")}</p><div id=\"pg\">${sk(4)}</div>`;\n  $(\"#fid\").onclick=()=>{const t=\"[MC-\"+(FID[meta[0]]||\"X00\")+\"] Admin \u00b7 \"+meta[2]+\"\\n\"+location.origin+\"/admin#\"+meta[0];navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast(\"ID & link fitur disalin \u2713\")).catch(()=>prompt(\"Salin teks ini:\",t)):prompt(\"Salin teks ini:\",t)};\n  try{await f($(\"#pg\"),q)}catch(e){$(\"#pg\").innerHTML=`<div class=\"card warn\">\u26a0\ufe0f ${esc(e.message)} <button class=\"btn btn-s\" onclick=\"route()\">Coba lagi</button></div>`}\n}\nconst LEADS={\n sambutan:\"Pop-up kata sambutan, visi, dan misi yang muncul di Beranda dashboard untuk semua pengurus.\",\n kondisi:\"Cek apakah semua sambungan website sehat, dan lihat error terakhir.\",\n menu:\"Nyalakan/matikan menu, ganti nama dan ikon menu di website.\",\n database:\"Daftar semua database & halaman Notion yang dipakai website. Cek kesehatan atau alihkan ke database lain.\",\n cadangan:\"Setiap perubahan pengaturan otomatis dicadangkan. Pulihkan kapan saja, atau simpan ke file.\",\n pengguna:\"Tambah, ubah, aktifkan atau nonaktifkan anggota yang boleh masuk website (database Akses Website).\",\n akses:\"Atur menu mana yang boleh dibuka oleh setiap peran. Koordinator selalu bisa membuka semua menu.\",\n divisi:\"Ubah nama tampilan, ikon, dan folder Google Drive tiap divisi.\",\n landing:\"Ubah isi halaman depan website (muamalahcircle.my.id) tanpa kode.\",\n otomatis:\"Atur email otomatis, pengingat deadline, jam check-in, dan mode notifikasi.\",\n log:\"Catatan siapa melakukan apa di Pusat Kendali, error website, dan riwayat aktivitas anggota.\",\n statistik:\"Seberapa sering website dan tiap fitur dipakai anggota.\",\n keamanan:\"Ganti PIN admin dan atur operator Pusat Kendali di dalam dashboard.\"\n};\nconst PAGES={};\n/* ---------- TAHAP 1 ---------- */\nPAGES.kondisi=async el=>{\n  const e=await K(\"status\");\n  const ok=(t,n)=>`<span class=\"badge ${t?\"b-green\":\"b-red\"}\">${t?\"\u2713 \"+(n||\"Baik\"):\"\u2715 Bermasalah\"}</span>`;\n  el.innerHTML=`<div class=\"grid\">\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udd0c Sambungan</h3><button class=\"btn btn-s\" id=\"ref\">\ud83d\udd04 Segarkan data website</button></div>\n   <table class=\"t\"><tbody>\n   <tr><td>Notion</td><td>${ok(e.notion.ok,\"Tersambung\")}${e.notion.msg?`<div class=\"small muted\">${esc(e.notion.msg)}</div>`:\"\"}</td></tr>\n   <tr><td>Google (Drive, Kalender, Gmail)</td><td>${ok(e.google.connected,\"Tersambung\")}${e.google.account?`<div class=\"small muted\">${esc(e.google.account)}</div>`:\"\"}</td></tr>\n   <tr><td>Penyimpanan Cloudflare (KV)</td><td>${ok(e.kv,\"Aktif\")}</td></tr>\n   ${Object.entries(e.secrets).map(([k,v])=>`<tr><td class=\"small\">Rahasia <code>${esc(k)}</code></td><td>${v?ok(!0,\"Terpasang\"):'<span class=\"badge b-yellow\">Belum dipasang</span>'}</td></tr>`).join(\"\")}\n   </tbody></table>${help(\"<b>Segarkan data website</b> mengosongkan ingatan sementara website, supaya data terbaru dari Notion langsung terbaca. Aman ditekan kapan saja.\")}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udccb Ringkasan pengaturan</h3></div><table class=\"t\"><tbody>\n   <tr><td>Database yang dialihkan</td><td><b>${e.overrides}</b> <a class=\"small\" href=\"#database\">atur \u2192</a></td></tr>\n   <tr><td>Menu yang dinonaktifkan</td><td><b>${e.menuOff}</b> <a class=\"small\" href=\"#menu\">atur \u2192</a></td></tr>\n   <tr><td>Versi fitur</td><td>${esc(e.version)}</td></tr></tbody></table></div>\n  <div class=\"card\" style=\"grid-column:1/-1\"><div class=\"card-h\"><h3>\u26a0\ufe0f Error terakhir</h3></div>${e.errors.length?`<div style=\"max-height:320px;overflow:auto\"><table class=\"t\"><tbody>${e.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t||\"\"))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||x.error||JSON.stringify(x)).slice(0,240))}</div></td></tr>`).join(\"\")}</tbody></table></div>`:'<div class=\"empty small\">Tidak ada error tercatat \ud83c\udf89</div>'}</div></div>`;\n  $(\"#ref\").onclick=async ev=>{busy(ev.target,!0,\"Menyegarkan\u2026\");try{await KP(\"refresh\",{});toast(\"Data website disegarkan \u2713\")}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n};\nlet DIVS=null;async function divs(){return DIVS||(DIVS=(await api(\"div\")).items)}\nfunction menuCatalog(){const a=[[\"Utama\",\"#/\",\"\ud83c\udfe0\",\"Beranda\"],[\"Utama\",\"#/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Saya\"],[\"Utama\",\"#/monitoring\",\"\ud83d\udcca\",\"Monitoring Divisi\"],[\"Utama\",\"#/struktur\",\"\ud83e\udec2\",\"Struktur Komunitas\"],[\"Utama\",\"#/leaderboard\",\"\ud83c\udfc6\",\"Rapot & Apresiasi\"],[\"Utama\",\"#/ringkasan\",\"\ud83d\udcca\",\"Ringkasan Bulanan\"]];\n for(const d of DIVS||[])a.push([\"Divisi\",\"#/divisi/\"+d.key,d.over.icon||d.base.icon,d.over.name||d.base.name]);\n a.push([\"Kegiatan & Keuangan\",\"#/keuangan\",\"\ud83d\udcb0\",\"Keuangan\"],[\"Kegiatan & Keuangan\",\"#/volunteer\",\"\ud83d\ude4b\",\"Proyek Relawan\"],[\"Kegiatan & Keuangan\",\"#/proyek\",\"\ud83d\udcc1\",\"Proyek\"],[\"Kegiatan & Keuangan\",\"#/repliz\",\"\ud83d\udce3\",\"Repliz \u00b7 Media Sosial\"],[\"Administrasi\",\"#/akun\",\"\ud83d\udd10\",\"Request Akun\"],[\"Administrasi\",\"#/pengajuan\",\"\ud83d\udcd1\",\"Pengajuan\"],[\"Administrasi\",\"#/rapat\",\"\ud83d\udcc5\",\"Rapat & Agenda\"],[\"Administrasi\",\"#/laporan\",\"\ud83d\udcdd\",\"Laporan\"],[\"Administrasi\",\"#/landing-admin\",\"\ud83c\udf10\",\"Kelola Landing Page\"],[\"Administrasi\",\"#/pendaftaran\",\"\ud83d\ude4b\",\"Pendaftaran Anggota\"],[\"Administrasi\",\"#/hak-akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"Administrasi\",\"#/lihat-sebagai\",\"\ud83d\udc40\",\"Lihat sebagai\"],[\"Administrasi\",\"#/statistik\",\"\ud83d\udcc8\",\"Statistik Penggunaan\"],[\"Data & File\",\"#/data\",\"\ud83d\uddc2\ufe0f\",\"Pusat Data\"],[\"Data & File\",\"#/sop\",\"\ud83d\udcd0\",\"SOP & Panduan\"],[\"Data & File\",\"#/workspace\",\"\ud83d\udcc1\",\"Google Drive\"],[\"Bantuan\",\"#/panduan\",\"\ud83d\udcd8\",\"Panduan\"],[\"Bantuan\",\"#/akses-request\",\"\ud83d\udd10\",\"Permintaan / Pengajuan Akses\"],[\"Bantuan\",\"#/feedback\",\"\ud83d\udcac\",\"Feedback Website\"],[\"Bantuan\",\"#/riwayat\",\"\ud83d\udd75\ufe0f\",\"Riwayat Aktivitas\"],[\"Bantuan\",\"#/pengaturan\",\"\u2699\ufe0f\",\"Pengaturan\"],[\"Ruang Relawan\",\"#/v\",\"\ud83c\udfe0\",\"Dashboard Relawan\"],[\"Ruang Relawan\",\"#/v/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Relawan\"],[\"Ruang Relawan\",\"#/v/project\",\"\ud83d\udcbc\",\"Project Relawan\"],[\"Ruang Relawan\",\"#/v/struktur\",\"\ud83e\udec2\",\"Struktur Relawan\"],[\"Ruang Relawan\",\"#/v/laporan\",\"\ud83d\udcdd\",\"Laporan Relawan\"],[\"Ruang Relawan\",\"#/v/sop\",\"\ud83d\udcd0\",\"SOP & Panduan Kerja\"],[\"Ruang Relawan\",\"#/v/drive\",\"\ud83d\udcc1\",\"Google Drive Project\"],[\"Ruang Relawan\",\"#/v/panduan\",\"\ud83d\udcd8\",\"Panduan Pengisian\"]);return a}\nPAGES.menu=async el=>{\n  await divs();const cur=(await K(\"menu\")).items||{},cat=menuCatalog();let g=\"\";\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Aktif</b>: kalau dimatikan, menu hilang untuk semua anggota dan halamannya tidak bisa dibuka. Fiturnya tidak dihapus \u2014 nyalakan lagi untuk mengembalikan. <b>Nama</b> dan <b>Ikon</b>: kosongkan untuk memakai bawaan. Siapa boleh melihat menu per peran diatur di tab <a href='#akses'>Hak Akses Menu</a>.\")}\n  <form id=\"mf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th><th style=\"width:60px\">Aktif</th><th>Nama di menu</th><th style=\"width:90px\">Ikon</th></tr></thead><tbody>\n  ${cat.map(([gr,h,ico,t])=>{const d=cur[h]||{},head=gr!==g?`<tr><td colspan=\"4\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(gr)}</b></td></tr>`:\"\";g=gr;return head+`<tr data-h=\"${esc(h)}\"><td>${esc(ico)} ${esc(t)}<div class=\"small faint\">${HFID[h]?\"<b>MC-\"+HFID[h]+\"</b> \u00b7 \":\"\"}${esc(h)}</div></td><td><input class=\"sw\" type=\"checkbox\" data-on ${d.off?\"\":\"checked\"} ${h===\"#/\"?\"disabled\":\"\"}></td><td><input class=\"inp\" data-t maxlength=\"40\" placeholder=\"${esc(t)}\" value=\"${esc(d.t||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(ico)}\" value=\"${esc(d.ico||\"\")}\"></td></tr>`}).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"mreset\">Kembalikan semua ke bawaan</button><button class=\"btn btn-p\">Simpan menu</button></div></form></div>`;\n  const save=async items=>{await KP(\"menu\",{items},\"PUT\");toast(\"Menu disimpan \u2713 Berlaku saat anggota memuat ulang website.\")};\n  $(\"#mf\").onsubmit=async e=>{e.preventDefault();const items={};$$(\"tr[data-h]\",e.target).forEach(r=>{const off=!$(\"[data-on]\",r).checked,t=$(\"[data-t]\",r).value.trim(),ico=$(\"[data-i]\",r).value.trim();(off||t||ico)&&(items[r.dataset.h]={off,t,ico})});const b=$(\".btn-p\",e.target);busy(b,!0);try{await save(items)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#mreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua menu ke nama, ikon, dan status bawaan?\"))return;busy(e.target,!0);try{await save({});route()}catch(x){toast(x.message,1)}busy(e.target,!1)};\n};\nPAGES.database=async(el,q)=>{\n  const all=(await K(\"db\")).items,g=q.get(\"g\")||\"\",groups=[...new Set(all.map(i=>i.group))],list=all.filter(i=>!g||i.group===g);\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Cek kesehatan</b> memastikan database masih ada dan kolomnya lengkap. <b>Ganti</b> mengalihkan fitur ke database lain cukup dengan menempel link Notion. Database baru harus punya nama kolom yang sama dan sudah dibagikan ke integrasi website (Notion \u2192 \u2022\u2022\u2022 \u2192 Connections).\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"dg\" style=\"max-width:300px\"><option value=\"\">Semua kelompok (${all.length})</option>${groups.map(x=>`<option ${x===g?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\")}</select><button class=\"btn btn-p btn-s\" id=\"dcheck\" style=\"flex:0\">\ud83e\ude7a Cek kesehatan ${list.length} item</button><span class=\"small muted\">\ud83d\udd34 inti \u00b7 \ud83d\udfe1 terhubung \u00b7 \ud83d\udfe2 mandiri \u00b7 \ud83d\udcc4 halaman</span></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Kelompok</th><th>Kesehatan</th><th></th></tr></thead><tbody>\n  ${list.map(i=>`<tr data-id=\"${esc(i.id)}\"><td>${i.label} <b>${esc(i.name)}</b>${i.override?`<div class=\"small\"><span class=\"badge b-yellow\">Dialihkan</span> ke <b>${esc(i.override.title||i.override.id)}</b> <span class=\"faint\">oleh ${esc(i.override.by||\"\")}</span></div>`:\"\"}</td><td class=\"small\">${esc(i.group)}</td><td class=\"small\" data-hs><span class=\"faint\">belum dicek</span></td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-set>Ganti</button>${i.override?' <button class=\"btn btn-s\" data-reset>Bawaan</button>':\"\"}${i.kind===\"ds\"?' <button class=\"btn btn-s\" data-base title=\"Simpan daftar kolom saat ini sebagai patokan\">Patokan</button>':\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div></div>`;\n  $(\"#dg\").onchange=e=>location.hash=\"#database\"+(e.target.value?\"?g=\"+encodeURIComponent(e.target.value):\"\");\n  $(\"#dcheck\").onclick=async e=>{busy(e.target,!0,\"Mengecek\u2026\");const ids=list.map(i=>i.id);for(let s=0;s<ids.length;s+=8){const part=ids.slice(s,s+8);const res=await KP(\"db/check\",{ids:part}).catch(x=>({results:part.map(id=>({id,ok:!1,msg:x.message}))}));for(const p of res.results){const c=$(`tr[data-id=\"${p.id}\"] [data-hs]`,el);c&&(c.innerHTML=p.ok?`${p.trashed?'<span class=\"badge b-red\">Ada di Trash</span>':p.missing.length?`<span class=\"badge b-yellow\">Kolom hilang: ${esc(p.missing.join(\", \"))}</span>`:'<span class=\"badge b-green\">\u2713 Sehat</span>'} <span class=\"faint\">${esc(p.title)}${p.count?` \u00b7 ${p.count} kolom`:\"\"}</span>${p.url?` <a href=\"${esc(p.url)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}`:`<span class=\"badge b-red\">\u2715 ${esc(p.msg)}</span>`)}}busy(e.target,!1)};\n  $$(\"[data-set]\",el).forEach(b=>b.onclick=()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id),m=modal(`Ganti ${it.kind===\"ds\"?\"database\":\"halaman\"} \u00b7 ${esc(it.name)}`,`<form id=\"sf\">${help(`Tempel link ${it.kind===\"ds\"?\"database\":\"halaman\"} Notion yang baru. Semua fitur yang tadinya memakai <b>${esc(it.name)}</b> akan memakai yang baru. Pengaturan lama otomatis dicadangkan.`)}<label class=\"f\">Link Notion baru</label><input class=\"inp\" name=\"link\" required placeholder=\"https://www.notion.so/...\"><div id=\"sw\"></div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Ganti</button></div></form>`);let force=!1;\n   $(\"#sf\",m).onsubmit=async e=>{e.preventDefault();const bb=$(\".btn-p\",e.target);busy(bb,!0,\"Memeriksa\u2026\");try{const r=await KP(\"db/set\",{id:it.id,link:e.target.elements.link.value,force});if(r.needConfirm){force=!0;$(\"#sw\",m).innerHTML=`<div class=\"warn\">\u26a0\ufe0f Database <b>${esc(r.title)}</b> tidak punya kolom: <b>${esc(r.missing.join(\", \"))}</b>. Fitur yang memakai kolom itu bisa error. Tambahkan dulu kolomnya di Notion, atau klik <b>Tetap ganti</b> kalau yakin.</div>`;busy(bb,!1);bb.textContent=\"Tetap ganti\";return}closeModal();toast(`Dialihkan ke \"${r.title}\" \u2713`);route()}catch(x){busy(bb,!1);toast(x.message,1)}}});\n  $$(\"[data-reset]\",el).forEach(b=>b.onclick=async()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id);if(!confirm(`Kembalikan \"${it.name}\" ke database bawaan?`))return;busy(b,!0);try{await KP(\"db/reset\",{id:it.id});toast(\"Dikembalikan ke bawaan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n  $$(\"[data-base]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0);try{const r=await KP(\"db/baseline\",{id:b.closest(\"tr\").dataset.id});toast(`Patokan disimpan: ${r.count} kolom \u2713`)}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.cadangan=async el=>{\n  const e=await K(\"backup\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcbe Cadangan otomatis</h3><button class=\"btn btn-s\" id=\"snap\">\uff0b Buat cadangan sekarang</button></div>${help(\"Setiap kali pengaturan diubah, kondisi sebelumnya otomatis disimpan di sini (15 terakhir). Klik <b>Pulihkan</b> untuk kembali ke kondisi itu.\")}\n  ${e.snaps.length?`<table class=\"t\"><tbody>${e.snaps.map(s=>`<tr><td class=\"small\" style=\"white-space:nowrap\">${esc(fmt(s.at))}</td><td class=\"small\"><b>${esc(s.why||\"\")}</b><div class=\"faint\">oleh ${esc(s.by||\"\")}</div></td><td><button class=\"btn btn-s\" data-rs=\"${esc(s.id)}\">Pulihkan</button></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty small\">Belum ada cadangan.</div>'}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udce6 Simpan ke file</h3></div>${help(\"Unduh semua pengaturan website ke satu file, lalu simpan di Google Drive. Kalau perlu, unggah lagi di sini untuk memulihkan. Isi database Notion tidak ikut, hanya pengaturan. PIN admin tidak ikut.\")}\n  <button class=\"btn btn-p\" id=\"exp\">\u2b07\ufe0f Unduh file pengaturan</button><hr style=\"border:0;border-top:1px solid var(--line);margin:16px 0\"><label class=\"f\">Pulihkan dari file</label><input type=\"file\" id=\"file\" accept=\".json,application/json\"><div class=\"small muted\" style=\"margin-top:8px\">Yang tersimpan: ${e.keys.map(k=>esc(KEYNAME[k]||k)).join(\", \")}</div></div></div>`;\n  const restore=async body=>{if(!confirm(\"Pulihkan pengaturan? Pengaturan sekarang akan dicadangkan dulu.\"))return;try{await KP(\"backup/restore\",body);DIVS=null;toast(\"Pengaturan dipulihkan \u2713\");route()}catch(x){toast(x.message,1)}};\n  $$(\"[data-rs]\",el).forEach(b=>b.onclick=()=>restore({snapId:b.dataset.rs}));\n  $(\"#snap\").onclick=async ev=>{busy(ev.target,!0);try{await KP(\"backup/snap\",{why:\"Cadangan manual\"});toast(\"Cadangan dibuat \u2713\");route()}catch(x){busy(ev.target,!1);toast(x.message,1)}};\n  $(\"#exp\").onclick=async ev=>{busy(ev.target,!0,\"Menyiapkan\u2026\");try{const d=await K(\"backup/export\"),bl=new Blob([JSON.stringify(d,null,2)],{type:\"application/json\"}),a=document.createElement(\"a\");a.href=URL.createObjectURL(bl);a.download=`pengaturan-website-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n  $(\"#file\").onchange=async ev=>{const f=ev.target.files[0];if(!f)return;let d;try{d=JSON.parse(await f.text())}catch{return toast(\"File tidak bisa dibaca. Pastikan ini file pengaturan dari website.\",1)}await restore({file:d});ev.target.value=\"\"};\n};\n/* ---------- TAHAP 2 ---------- */\nPAGES.pengguna=async(el,q)=>{\n  const d=await api(\"users\"),f=q.get(\"f\")||\"aktif\",s=(q.get(\"s\")||\"\").toLowerCase();\n  let list=d.members.filter(m=>f===\"semua\"||(f===\"aktif\"?m.active:!m.active)).filter(m=>!s||(m.name+\" \"+m.email+\" \"+m.divisi+\" \"+m.level).toLowerCase().includes(s));\n  list.sort((a,b)=>String(a.divisi).localeCompare(String(b.divisi))||String(a.name).localeCompare(String(b.name)));\n  const cnt=k=>d.members.filter(m=>k===\"semua\"||(k===\"aktif\"?m.active:!m.active)).length;\n  el.innerHTML=`<div class=\"card\">${help(\"Data ini langsung tersimpan di database Notion <b>Akses Website</b>. Anggota yang <b>nonaktif</b> tidak bisa masuk website, tapi datanya tetap ada. Orang baru masuk memakai akun Google dengan email yang didaftarkan di sini.\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"uf\" style=\"max-width:200px\">${[[\"aktif\",\"Aktif\"],[\"nonaktif\",\"Nonaktif\"],[\"semua\",\"Semua\"]].map(([k,t])=>`<option value=\"${k}\" ${k===f?\"selected\":\"\"}>${t} (${cnt(k)})</option>`).join(\"\")}</select><input class=\"inp\" id=\"us\" placeholder=\"Cari nama, email, divisi\u2026\" value=\"${esc(s)}\"><button class=\"btn btn-p\" id=\"uadd\" style=\"flex:0;white-space:nowrap\">\uff0b Tambah anggota</button></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Level</th><th>Divisi</th><th>Status</th><th></th></tr></thead><tbody>\n  ${list.map(m=>`<tr><td><b>${esc(m.name)}</b><div class=\"small muted\">${esc(m.email)}</div>${m.jabatan?`<div class=\"small faint\">${esc(m.jabatan)}</div>`:\"\"}</td><td>${esc(m.level)}${(m.roles||[]).length?`<div class=\"small faint\">${esc(m.roles.join(\", \"))}</div>`:\"\"}</td><td class=\"small\">${esc(m.divisi)}</td><td>${m.active?'<span class=\"badge b-green\">Aktif</span>':'<span class=\"badge b-gray\">Nonaktif</span>'}</td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-ed=\"${esc(m.id)}\">Ubah</button> <button class=\"btn btn-s\" data-tg=\"${esc(m.id)}\">${m.active?\"Nonaktifkan\":\"Aktifkan\"}</button></td></tr>`).join(\"\")||'<tr><td colspan=\"5\" class=\"empty\">Tidak ada anggota.</td></tr>'}\n  </tbody></table></div></div>`;\n  const go=()=>location.hash=\"#pengguna?f=\"+$(\"#uf\").value+($(\"#us\").value?\"&s=\"+encodeURIComponent($(\"#us\").value):\"\");\n  $(\"#uf\").onchange=go;let t;$(\"#us\").oninput=()=>{clearTimeout(t);t=setTimeout(go,500)};\n  const opts=(arr,v)=>`<option value=\"\">\u2014</option>`+[...new Set([...arr,...(v&&!arr.includes(v)?[v]:[])])].map(x=>`<option ${x===v?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\");\n  const form=m=>{m=m||{active:!0,level:\"Staff\"};const md=modal(m.id?\"Ubah anggota\":\"Tambah anggota\",`<form id=\"uform\">\n   <label class=\"f\">Nama lengkap *</label><input class=\"inp\" name=\"Nama\" required value=\"${esc(m.name||\"\")}\">\n   <label class=\"f\">Email Google (untuk masuk website) *</label><input class=\"inp\" name=\"Email\" type=\"email\" required value=\"${esc(m.email||\"\")}\">\n   <div class=\"row\"><div><label class=\"f\">Level</label><select class=\"inp\" name=\"Level\">${opts(d.levels,m.level)}</select></div><div><label class=\"f\">Divisi</label><select class=\"inp\" name=\"Divisi\">${opts(d.divisions,m.divisi)}</select></div></div>\n   <label class=\"f\">Peran khusus</label><div class=\"row\" style=\"gap:14px\">${d.roles.map(r=>`<label class=\"small\" style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-role value=\"${esc(r)}\" ${(m.roles||[]).includes(r)?\"checked\":\"\"}> ${esc(r)}</label>`).join(\"\")||'<span class=\"small muted\">Tidak ada pilihan</span>'}</div>\n   <div class=\"row\"><div><label class=\"f\">Jabatan</label><input class=\"inp\" name=\"Jabatan\" value=\"${esc(m.jabatan||\"\")}\"></div><div><label class=\"f\">WhatsApp</label><input class=\"inp\" name=\"WhatsApp\" value=\"${esc(m.wa||\"\")}\"></div></div>\n   <label class=\"f\">Email akun Notion (kalau berbeda)</label><input class=\"inp\" name=\"Email Notion\" type=\"email\" value=\"${esc(m.notionEmail||\"\")}\">\n   <label class=\"f\">Jobdesk</label><textarea name=\"Jobdesk\" rows=\"2\">${esc(m.jobdesk||\"\")}</textarea>\n   <label class=\"small\" style=\"display:block;margin-top:10px\"><input type=\"checkbox\" class=\"sw\" name=\"Aktif\" ${m.active?\"checked\":\"\"}> Aktif (boleh masuk website)</label>\n   <div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Simpan</button></div></form>`);\n   $(\"#uform\",md).onsubmit=async e=>{e.preventDefault();const fm=e.target,v={};for(const k of[\"Nama\",\"Email\",\"Level\",\"Divisi\",\"Jabatan\",\"WhatsApp\",\"Email Notion\",\"Jobdesk\"])v[k]=fm.elements[k].value;v[\"Peran Khusus\"]=$$(\"[data-role]:checked\",fm).map(x=>x.value);v.Aktif=fm.elements.Aktif.checked;const b=$(\".btn-p\",fm);busy(b,!0);try{m.id?await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:v}}):await api(\"users\",{method:\"POST\",body:{values:v}});closeModal();toast(\"Data anggota disimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}}};\n  $(\"#uadd\").onclick=()=>form();\n  $$(\"[data-ed]\",el).forEach(b=>b.onclick=()=>form(d.members.find(m=>m.id===b.dataset.ed)));\n  $$(\"[data-tg]\",el).forEach(b=>b.onclick=async()=>{const m=d.members.find(x=>x.id===b.dataset.tg);if(!confirm(`${m.active?\"Nonaktifkan\":\"Aktifkan\"} ${m.name}?`))return;busy(b,!0);try{await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:{Aktif:!m.active}}});toast(\"Tersimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n};\nconst AK_CAT=[[\"Utama\",[[\"kerja\",\"Lembar Kerja Saya\"],[\"monitoring\",\"Monitoring Divisi\"],[\"struktur\",\"Struktur Komunitas (lihat)\"],[\"leaderboard\",\"Rapot & Apresiasi\"],[\"ringkasan\",\"Ringkasan Bulanan\"]]],[\"Divisi\",[[\"divisi\",\"Halaman divisi\"]]],[\"Data divisi (menu di dalam halaman divisi)\",[[\"divisi:todo\",\"To Do lama (dipindah ke Lembar Kerja)\"],[\"divisi:lintas\",\"Tugas lintas divisi\"],[\"divisi:konten\",\"Social Media Content (Media)\"],[\"divisi:db\",\"Jobdesk, Report & database divisi\"],[\"divisi:checkin\",\"Check-in tim\"],[\"divisi:notulensi\",\"Notulensi\"],[\"divisi:weekly\",\"Laporan Mingguan\"],[\"divisi:bulanan\",\"Laporan Bulanan\"],[\"divisi:berita\",\"Berita Acara\"],[\"divisi:agenda\",\"Kalender divisi\"],[\"divisi:files\",\"Google Drive divisi\"],[\"divisi:sop\",\"SOP divisi\"],[\"divisi:link\",\"Link Penting\"],[\"divisi:kegiatan\",\"Lembar kerja kegiatan\"],[\"divisi:page\",\"Halaman Notion divisi\"]]],[\"Kegiatan & Keuangan\",[[\"kegiatan\",\"Kegiatan\"],[\"keuangan\",\"Keuangan\"],[\"volunteer\",\"Proyek Relawan (menu pengurus)\"],[\"v\",\"Ruang Relawan\"],[\"proyek\",\"Proyek (internal, relawan, program)\"],[\"akun\",\"Request Akun\"],[\"repliz\",\"Repliz \u00b7 Media Sosial\"]]],[\"Administrasi\",[[\"pengajuan\",\"Pengajuan\"],[\"rapat\",\"Rapat & Agenda\"],[\"laporan\",\"Laporan\"],[\"landing-admin\",\"Kelola Landing Page\"]]],[\"Data & File\",[[\"data\",\"Pusat Data\"],[\"db\",\"Tabel database Notion\"],[\"page\",\"Halaman Notion\"],[\"sop\",\"SOP & Panduan\"],[\"workspace\",\"Google Drive\"]]],[\"Bantuan\",[[\"panduan\",\"Panduan website\"],[\"feedback\",\"Feedback Website\"]]]];\nconst AK_ROLES=[[\"PIC\",\"PIC Divisi\"],[\"Staff\",\"Staff Divisi\"],[\"Volunteer\",\"Volunteer\"],[\"Pembina\",\"Pembina\"],[\"Bendahara\",\"Bendahara\"]];\nconst AK_DEF={PIC:[\"leaderboard\"],Staff:[\"leaderboard\"],Volunteer:[\"leaderboard\",\"monitoring\",\"struktur\",\"ringkasan\",\"divisi\",\"kajian\",\"kegiatan\",\"keuangan\",\"pengajuan\",\"rapat\",\"laporan\",\"data\",\"db\",\"page\",\"sop\",\"workspace\",\"landing-admin\"]};\nPAGES.akses=async el=>{\n  const a=await api(\"access\"),h=a.hide||{},hid=r=>[...(h[r]??AK_DEF[r]??[]),...(r===\"Staff\"&&(a.ver||0)<33?[\"volunteer\",\"v\"]:[])];\n  el.innerHTML=`<div class=\"card\">${help(\"Centang = menu tampil & bisa dibuka oleh peran itu. Koordinator selalu bisa membuka semua menu. Pengecualian <b>per orang</b> tetap diatur dari dashboard (menu Hak Akses Menu \u2192 per orang). Perubahan berlaku saat anggota memuat ulang website.\")}\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th>${AK_ROLES.map(([,t])=>`<th style=\"text-align:center\">${t}</th>`).join(\"\")}</tr></thead><tbody>\n  ${AK_CAT.map(([c,items])=>`<tr><td colspan=\"${AK_ROLES.length+1}\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(c)}</b></td></tr>`+items.map(([k,t])=>`<tr><td>${esc(t)}</td>${AK_ROLES.map(([r])=>`<td style=\"text-align:center\"><input type=\"checkbox\" class=\"sw\" data-r=\"${r}\" data-k=\"${esc(k)}\" ${hid(r).includes(k)?\"\":\"checked\"}></td>`).join(\"\")}</tr>`).join(\"\")).join(\"\")}\n  <tr><td class=\"small muted\">Hak Akses \u00b7 Lihat sebagai \u00b7 Statistik \u00b7 Pengaturan \u00b7 Riwayat Aktivitas</td>${AK_ROLES.map(()=>'<td style=\"text-align:center\" class=\"small faint\">Khusus Koordinator</td>').join(\"\")}</tr>\n  </tbody></table></div><div class=\"acts\"><button class=\"btn\" id=\"akdef\">Kembalikan bawaan</button><button class=\"btn btn-p\" id=\"aksave\">Simpan hak akses</button></div></div>`;\n  const save=async hide=>{await api(\"access\",{method:\"PUT\",body:{hide}});toast(\"Hak akses disimpan \u2713\")};\n  $(\"#aksave\").onclick=async e=>{const hide={};for(const[r]of AK_ROLES)hide[r]=$$(`input[data-r=\"${r}\"]`,el).filter(i=>!i.checked).map(i=>i.dataset.k);busy(e.target,!0);try{await save(hide)}catch(x){toast(x.message,1)}busy(e.target,!1)};\n  $(\"#akdef\").onclick=async e=>{if(!confirm(\"Kembalikan hak akses semua peran ke bawaan?\"))return;busy(e.target,!0);try{await save({Volunteer:AK_DEF.Volunteer});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\nPAGES.divisi=async el=>{\n  DIVS=null;const items=await divs();\n  el.innerHTML=`<div class=\"card\">${help(\"Kosongkan kolom untuk memakai bawaan. Mengganti <b>nama tampilan</b> tidak mengubah pilihan <b>Divisi</b> di Notion \u2014 data lama tetap terbaca. Folder Drive harus link <code>https://drive.google.com/\u2026</code>. Menambah divisi baru masih perlu bantuan Claude (struktur databasenya berbeda-beda).\")}\n  <form id=\"dvf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Divisi</th><th>Nama tampilan</th><th style=\"width:80px\">Ikon</th><th>Folder Google Drive</th></tr></thead><tbody>\n  ${items.map(d=>`<tr data-k=\"${esc(d.key)}\"><td>${esc(d.base.icon)} <b>${esc(d.base.name)}</b><div class=\"small faint\">${esc(d.key)}</div></td><td><input class=\"inp\" data-n maxlength=\"60\" placeholder=\"${esc(d.base.name)}\" value=\"${esc(d.over.name||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(d.base.icon)}\" value=\"${esc(d.over.icon||\"\")}\"></td><td><input class=\"inp\" data-d placeholder=\"${esc(d.base.drive||\"\")}\" value=\"${esc(d.over.drive||\"\")}\">${d.base.drive?`<a class=\"small\" href=\"${esc(d.over.drive||d.base.drive)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button class=\"btn btn-p\">Simpan divisi</button></div></form></div>`;\n  $(\"#dvf\").onsubmit=async e=>{e.preventDefault();const it={};$$(\"tr[data-k]\",e.target).forEach(r=>{const o={name:$(\"[data-n]\",r).value.trim(),icon:$(\"[data-i]\",r).value.trim(),drive:$(\"[data-d]\",r).value.trim()};if(o.drive&&!/^https:\\/\\/drive\\.google\\.com\\//.test(o.drive)){toast(\"Link Drive harus diawali https://drive.google.com/\",1);throw 0}(o.name||o.icon||o.drive)&&(it[r.dataset.k]=o)});const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"div\",{method:\"PUT\",body:{items:it}});DIVS=null;toast(\"Divisi disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nPAGES.landing=async el=>{\n  const d=await api(\"landing\"),c=d.cfg;\n  const prog=(p={})=>`<tr data-pr><td><input class=\"inp\" data-x=\"icon\" maxlength=\"8\" value=\"${esc(p.icon||\"\")}\" style=\"width:60px\"></td><td><input class=\"inp\" data-x=\"title\" value=\"${esc(p.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(p.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional) https://\u2026\" value=\"${esc(p.link||\"\")}\" style=\"margin-top:6px\"></td><td><select class=\"inp\" data-x=\"status\"><option value=\"berjalan\" ${p.status!==\"segera\"?\"selected\":\"\"}>Berjalan</option><option value=\"segera\" ${p.status===\"segera\"?\"selected\":\"\"}>Segera</option></select></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const news=(n={})=>`<tr data-nw><td><input class=\"inp\" data-x=\"date\" type=\"date\" value=\"${esc(n.date||\"\")}\"></td><td><input class=\"inp\" data-x=\"title\" placeholder=\"Judul\" value=\"${esc(n.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(n.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional)\" value=\"${esc(n.link||\"\")}\" style=\"margin-top:6px\"></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const SRC=[[\"events\",\"Otomatis: event terlaksana\"],[\"programs\",\"Otomatis: program berjalan\"],[\"pengurus\",\"Otomatis: pengurus & volunteer aktif\"],[\"members\",\"Otomatis: member (dari Sheet)\"],[\"videos\",\"Otomatis: video YouTube\"],[\"manual\",\"Angka manual\"]];\n  const SEC=[[\"pengurus\",\"Struktur pengurus\"],[\"jadwal\",\"Jadwal kegiatan\"],[\"kabar\",\"Kabar terbaru\"],[\"dokumentasi\",\"Foto dokumentasi\"],[\"video\",\"Video YouTube\"]];\n  el.innerHTML=`<form id=\"lf\">\n  <div class=\"card\">${help(`Perubahan langsung tampil di halaman depan setelah disimpan. Saat ini terbaca: <b>${d.photos}</b> foto, <b>${d.videos}</b> video, <b>${d.upcoming}</b> jadwal mendatang. <a href=\"/\" target=\"_blank\" rel=\"noopener\">Lihat landing page \u2197</a>`)}\n   <h3>\ud83e\uddb8 Bagian atas (hero)</h3>\n   <div class=\"row\"><div><label class=\"f\">Teks kecil di atas judul</label><input class=\"inp\" name=\"eyebrow\" value=\"${esc(c.hero.eyebrow)}\"></div><div><label class=\"f\">Judul</label><input class=\"inp\" name=\"title\" value=\"${esc(c.hero.title)}\"></div></div>\n   <label class=\"f\">Kata yang berganti-ganti (pisahkan koma)</label><input class=\"inp\" name=\"words\" value=\"${esc((c.hero.words||[]).join(\", \"))}\">\n   <label class=\"f\">Paragraf pembuka</label><textarea name=\"lead\" rows=\"3\">${esc(c.hero.lead)}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udd4c Tentang, visi & misi</h3>\n   <label class=\"f\">Tentang komunitas</label><textarea name=\"about\" rows=\"3\">${esc(c.about)}</textarea>\n   <label class=\"f\">Visi</label><input class=\"inp\" name=\"visi\" value=\"${esc(c.visi)}\">\n   <label class=\"f\">Misi (satu baris satu misi)</label><textarea name=\"misi\" rows=\"4\">${esc((c.misi||[]).join(\"\\n\"))}</textarea></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83c\udf93 Program</h3><button type=\"button\" class=\"btn btn-s\" id=\"addp\">\uff0b Program</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Ikon</th><th>Isi</th><th>Status</th><th></th></tr></thead><tbody id=\"pbody\">${(c.programs||[]).map(prog).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udd22 Angka statistik (4 kotak)</h3><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Label</th><th>Sumber angka</th><th>Angka manual</th></tr></thead><tbody>${[0,1,2,3].map(i=>{const s=(c.stats||[])[i]||{};return`<tr data-st><td><input class=\"inp\" data-x=\"label\" value=\"${esc(s.label||\"\")}\"></td><td><select class=\"inp\" data-x=\"source\">${SRC.map(([k,t])=>`<option value=\"${k}\" ${s.source===k?\"selected\":\"\"}>${t}</option>`).join(\"\")}</select></td><td><input class=\"inp\" data-x=\"value\" value=\"${esc(s.value||\"\")}\" placeholder=\"hanya untuk Angka manual\"></td></tr>`}).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcf0 Kabar terbaru</h3><button type=\"button\" class=\"btn btn-s\" id=\"addn\">\uff0b Kabar</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th style=\"width:150px\">Tanggal</th><th>Isi</th><th></th></tr></thead><tbody id=\"nbody\">${(c.news||[]).map(news).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udcde Kontak & tautan</h3>\n   <div class=\"row\"><div><label class=\"f\">Nomor WhatsApp (angka saja, 62\u2026)</label><input class=\"inp\" name=\"wa\" value=\"${esc(c.contact.whatsapp||\"\")}\"></div><div><label class=\"f\">Tulisan nomor WhatsApp</label><input class=\"inp\" name=\"waL\" value=\"${esc(c.contact.whatsappLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link Instagram</label><input class=\"inp\" name=\"ig\" value=\"${esc(c.contact.instagram||\"\")}\"></div><div><label class=\"f\">Tulisan Instagram</label><input class=\"inp\" name=\"igL\" value=\"${esc(c.contact.instagramLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link TikTok</label><input class=\"inp\" name=\"tt\" value=\"${esc(c.contact.tiktok||\"\")}\"></div><div><label class=\"f\">Link Threads</label><input class=\"inp\" name=\"th\" value=\"${esc(c.contact.threads||\"\")}\"></div><div><label class=\"f\">Link Facebook</label><input class=\"inp\" name=\"fb\" value=\"${esc(c.contact.facebook||\"\")}\"></div></div>\n   <label class=\"f\">Link tombol \"Gabung\"</label><input class=\"inp\" name=\"join\" value=\"${esc(c.join||\"\")}\"></div>\n  <div class=\"card\"><h3>\ud83c\udfac Media & data member</h3>\n   <div class=\"row\"><div><label class=\"f\">Kanal YouTube (@nama atau link)</label><input class=\"inp\" name=\"youtube\" value=\"${esc(c.youtube||\"\")}\"></div><div style=\"max-width:160px\"><label class=\"f\">Jumlah video</label><input class=\"inp\" name=\"maxVideos\" type=\"number\" min=\"0\" max=\"12\" value=\"${esc(c.maxVideos??6)}\"></div></div>\n   <label class=\"f\">Foto tambahan (link/ID Google Drive, satu per baris)</label><textarea name=\"extraPhotos\" rows=\"3\">${esc((c.extraPhotos||[]).join(\"\\n\"))}</textarea>\n   <div class=\"row\"><div><label class=\"f\">Link Google Sheet data member</label><input class=\"inp\" name=\"memberSheet\" value=\"${esc(c.memberSheet||\"\")}\"></div><div><label class=\"f\">Link Google Form pendaftaran member</label><input class=\"inp\" name=\"memberForm\" value=\"${esc(c.memberForm||\"\")}\"></div></div>\n   <label class=\"f\">Catatan internal (tidak tampil di website)</label><textarea name=\"internalNote\" rows=\"2\">${esc(c.internalNote||\"\")}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udc41\ufe0f Bagian yang ditampilkan</h3><div class=\"row\" style=\"gap:16px\">${SEC.map(([k,t])=>`<label style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-sec=\"${k}\" ${c.sections?.[k]!==!1?\"checked\":\"\"}> ${t}</label>`).join(\"\")}</div></div>\n  <div class=\"card\" style=\"position:sticky;bottom:10px;display:flex;gap:8px;justify-content:flex-end;box-shadow:0 6px 20px rgba(0,0,0,.08)\"><button type=\"button\" class=\"btn\" id=\"lreset\">Kembalikan isi bawaan</button><button class=\"btn btn-p\">\ud83d\udcbe Simpan landing page</button></div>\n  </form>`;\n  const bindDel=()=>$$(\"[data-del]\",el).forEach(b=>b.onclick=()=>b.closest(\"tr\").remove());bindDel();\n  $(\"#addp\").onclick=()=>{$(\"#pbody\").insertAdjacentHTML(\"beforeend\",prog({status:\"berjalan\"}));bindDel()};\n  $(\"#addn\").onclick=()=>{$(\"#nbody\").insertAdjacentHTML(\"beforeend\",news({date:today()}));bindDel()};\n  const rows=(sel)=>$$(sel,el).map(r=>{const o={};$$(\"[data-x]\",r).forEach(i=>o[i.dataset.x]=i.value.trim());return o});\n  const send=async cfg=>{await api(\"landing\",{method:\"PUT\",body:{cfg}});toast(\"Landing page disimpan \u2713\")};\n  $(\"#lf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,lines=v=>v.split(\"\\n\").map(s=>s.trim()).filter(Boolean);\n   const cfg={...c,hero:{eyebrow:f.eyebrow.value,title:f.title.value,words:f.words.value.split(\",\").map(s=>s.trim()).filter(Boolean),lead:f.lead.value},about:f.about.value,visi:f.visi.value,misi:lines(f.misi.value),programs:rows(\"[data-pr]\").filter(p=>p.title),stats:rows(\"[data-st]\"),news:rows(\"[data-nw]\").filter(n=>n.title),\n    contact:{whatsapp:f.wa.value,whatsappLabel:f.waL.value,instagram:f.ig.value,instagramLabel:f.igL.value,tiktok:f.tt.value,threads:f.th.value,facebook:f.fb.value},join:f.join.value,youtube:f.youtube.value,maxVideos:Number(f.maxVideos.value)||0,extraPhotos:lines(f.extraPhotos.value),memberSheet:f.memberSheet.value,memberForm:f.memberForm.value,internalNote:f.internalNote.value,\n    sections:Object.fromEntries($$(\"[data-sec]\",el).map(i=>[i.dataset.sec,i.checked]))};\n   const b=$(\".btn-p\",e.target);busy(b,!0);try{await send(cfg)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#lreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua isi landing page ke bawaan? (Kondisi sekarang otomatis dicadangkan.)\"))return;busy(e.target,!0);try{await send({...d.defaults});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\n/* ---------- TAHAP 3 ---------- */\nPAGES.sambutan=async(el,q)=>{\n  const d=await api(\"sambutan\"+(q&&q.get(\"fresh\")?\"?fresh=1\":\"\")),n=d.notion||{salam:\"\",visi:\"\",misi:[]};\n  const src0=d.src, vals=src0===\"admin\"?d:n;\n  el.innerHTML=`<form id=\"sf\"><div class=\"grid\">\n  <div class=\"card\"><h3>\u2699\ufe0f Pengaturan pop-up</h3><table class=\"t\"><tbody>\n   <tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" name=\"on\" ${d.on?\"checked\":\"\"}></td><td><b>Tampilkan pop-up</b><div class=\"small muted\">Muncul di Beranda dashboard untuk semua pengurus. Walau dimatikan, isinya tetap bisa dibaca lewat strip <b>\ud83c\udf19 Sambutan, Visi & Misi</b> di Beranda dan menu nama (kanan atas). Pengurus juga bisa mencentang <i>Jangan tampilkan lagi</i>; pop-up akan muncul lagi kalau isinya diubah.</div></td></tr>\n  </tbody></table>\n  <label class=\"f\">Kapan pop-up muncul</label><select class=\"inp\" name=\"freq\">\n   <option value=\"harian\" ${d.freq===\"harian\"?\"selected\":\"\"}>Sekali sehari \u2014 saat pertama membuka Beranda tiap hari</option>\n   <option value=\"sesi\" ${d.freq===\"sesi\"?\"selected\":\"\"}>Setiap kali membuka website (per sesi browser)</option>\n   <option value=\"sekali\" ${d.freq===\"sekali\"?\"selected\":\"\"}>Sekali saja \u2014 muncul lagi hanya kalau isinya diubah</option>\n  </select>\n  <label class=\"f\">Judul pop-up</label><input class=\"inp\" name=\"title\" maxlength=\"80\" value=\"${esc(d.title||\"\")}\" placeholder=\"Sambutan, Visi & Misi\"></div>\n  <div class=\"card\"><h3>\ud83d\udcdd Sumber teks</h3>\n   <label style=\"display:block;margin:6px 0\"><input type=\"radio\" name=\"src\" value=\"notion\" ${src0!==\"admin\"?\"checked\":\"\"}> <b>Ambil dari halaman Notion</b> <span class=\"small muted\">\u2014 ubah teksnya langsung di Notion</span></label>\n   <label style=\"display:block;margin:6px 0\"><input type=\"radio\" name=\"src\" value=\"admin\" ${src0===\"admin\"?\"checked\":\"\"}> <b>Tulis di sini</b> <span class=\"small muted\">\u2014 teks di bawah dipakai, halaman Notion diabaikan</span></label>\n   <div class=\"small\" style=\"margin-top:8px\"><a href=\"${esc(d.notionUrl)}\" target=\"_blank\" rel=\"noopener\">\ud83d\udcc4 Buka halaman Notion \"Sambutan, Visi & Misi\" \u2197</a> \u00b7 <a href=\"#sambutan?fresh=1\">\ud83d\udd04 Muat ulang dari Notion</a></div>\n   ${d.notionErr?`<div class=\"warn\" style=\"margin-top:8px\">\u26a0\ufe0f Halaman Notion tidak bisa dibaca: ${esc(d.notionErr)}</div>`:\"\"}\n  </div></div>\n  <div class=\"card\" style=\"margin-top:14px\"><h3>\u270d\ufe0f Isi</h3><div id=\"snote\" class=\"small muted\" style=\"margin-bottom:8px\"></div>\n   <label class=\"f\">Kata sambutan <span class=\"small muted\">(pisahkan paragraf dengan 1 baris kosong)</span></label><textarea class=\"inp\" name=\"salam\" rows=\"12\">${esc(vals.salam||\"\")}</textarea>\n   <label class=\"f\">Visi</label><textarea class=\"inp\" name=\"visi\" rows=\"2\">${esc(vals.visi||\"\")}</textarea>\n   <label class=\"f\">Misi <span class=\"small muted\">(satu misi per baris, tanpa nomor)</span></label><textarea class=\"inp\" name=\"misi\" rows=\"5\">${esc((vals.misi||[]).join(\"\\n\"))}</textarea>\n  </div>\n  <div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"sprev\">\ud83d\udc40 Pratinjau</button><button class=\"btn btn-p\">Simpan</button></div></form>\n  ${d.at?`<p class=\"small faint\">Terakhir diubah ${esc(new Date(d.at).toLocaleString(\"id-ID\"))} oleh ${esc(d.by||\"-\")}</p>`:\"\"}`;\n  const f=$(\"#sf\"),tx=[\"salam\",\"visi\",\"misi\"].map(k=>f.elements[k]);\n  const sync=()=>{const ad=f.elements.src.value===\"admin\";tx.forEach(t=>{t.readOnly=!ad;t.style.background=ad?\"\":\"#f4f6f5\"});\n    if(!ad){f.elements.salam.value=n.salam||\"\";f.elements.visi.value=n.visi||\"\";f.elements.misi.value=(n.misi||[]).join(\"\\n\")}\n    $(\"#snote\").innerHTML=ad?\"Teks di bawah ini yang tampil di pop-up.\":\"Teks di bawah hanya tampilan dari Notion (tidak bisa diubah di sini). Untuk mengubah: buka halaman Notion, atau pilih <b>Tulis di sini</b>.\"};\n  $$(\"input[name=src]\",f).forEach(r=>r.onchange=sync);sync();\n  const body=()=>({on:f.elements.on.checked,freq:f.elements.freq.value,title:f.elements.title.value,src:f.elements.src.value,salam:f.elements.salam.value,visi:f.elements.visi.value,misi:f.elements.misi.value.split(\"\\n\")});\n  $(\"#sprev\").onclick=()=>{const b=body(),m=b.misi.map(s=>s.trim()).filter(Boolean),p=String(b.salam).split(/\\n{2,}/).filter(s=>s.trim()).map(s=>`<p>${esc(s).replace(/\\n/g,\"<br>\")}</p>`).join(\"\");\n    modal(\"\ud83d\udcdc \"+esc(b.title||\"Sambutan, Visi & Misi\"),`<div style=\"max-height:60vh;overflow:auto;line-height:1.6\">${p}${b.visi.trim()?`<div class=\"card\" style=\"background:#fff8e1\"><b>\ud83c\udf1f VISI</b><div style=\"font-size:17px;font-weight:700\">${esc(b.visi)}</div></div>`:\"\"}${m.length?`<div class=\"card\" style=\"background:#f3faf6\"><b>\ud83c\udfaf MISI</b><ol>${m.map(x=>`<li>${esc(x)}</li>`).join(\"\")}</ol></div>`:\"\"}</div><div class=\"acts\"><button class=\"btn\" data-close>Tutup</button></div>`)};\n  f.onsubmit=async e=>{e.preventDefault();const bt=$(\".btn-p\",f);busy(bt,!0);try{await api(\"sambutan\",{method:\"PUT\",body:body()});toast(\"Pop-up disimpan \u2713 Berlaku untuk semua pengurus.\");route()}catch(x){toast(x.message,!0)}finally{busy(bt,!1)}};\n};\nPAGES.otomatis=async el=>{\n  const d=await api(\"remind\"),c=d.cfg||{},on=k=>c[k]!==!1;\n  const sw=(k,t,desc)=>`<tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" data-k=\"${k}\" ${on(k)?\"checked\":\"\"}></td><td><b>${t}</b><div class=\"small muted\">${desc}</div></td></tr>`;\n  el.innerHTML=`${d.google?\"\":`<div class=\"warn\">\u26a0\ufe0f Akun Google komunitas belum terhubung, jadi email belum bisa terkirim (notifikasi di website tetap jalan). Hubungkan dari dashboard \u2192 Pengaturan.</div>`}\n  <form id=\"of\"><div class=\"grid\">\n  <div class=\"card\"><h3>\ud83d\udce7 Email otomatis harian</h3><table class=\"t\"><tbody>\n   ${sw(\"daily\",\"Pengingat harian (pagi)\",\"Tugas & agenda hari ini, H-3, yang terlambat, pengajuan yang menunggu, laporan bulanan.\")}\n   ${sw(\"apresiasi\",\"Apresiasi anggota\",\"Ucapan apresiasi otomatis untuk anggota berprestasi.\")}\n   ${sw(\"puncak\",\"Pengingat puncak kerja\",\"Peringatan beban tugas menumpuk.\")}\n   ${sw(\"ringkasan\",\"Ringkasan email\",\"Ringkasan notifikasi untuk yang memilih mode harian.\")}\n  </tbody></table></div>\n  <div class=\"card\"><h3>\u23f3 Pengingat deadline</h3><table class=\"t\"><tbody>\n   ${sw(\"h7\",\"H-7\",\"Email + notifikasi 7 hari sebelum deadline.\")}\n   ${sw(\"h2\",\"H-2\",\"Email + notifikasi 2 hari sebelum deadline.\")}\n   ${sw(\"h6\",\"6 jam sebelum deadline\",\"Hanya untuk tugas yang deadline-nya ada jamnya. Perlu jadwal tiap jam di Cloudflare (lihat panduan).\")}\n  </tbody></table>${help(\"Hari-H dan H-3 sudah termasuk di <b>Pengingat harian</b>. Berlaku untuk To Do divisi, Checklist kegiatan, dan Task Board relawan. Setiap tugas hanya diingatkan sekali per tahap.\")}</div>\n  <div class=\"card\"><h3>\ud83d\udd58 Batas jam check-in</h3><div class=\"row\"><div><label class=\"f\">Check-in masuk paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkIn\" value=\"${esc(c.checkIn||d.base.checkIn)}\"></div><div><label class=\"f\">Check-out paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkOut\" value=\"${esc(c.checkOut||d.base.checkOut)}\"></div></div><div class=\"small muted\" style=\"margin-top:6px\">Bawaan: ${esc(d.base.checkIn)} & ${esc(d.base.checkOut)} WIB. Lewat jam ini dianggap terlambat.</div></div>\n  <div class=\"card\"><h3>\ud83d\udd14 Mode notifikasi email</h3><select class=\"inp\" name=\"notif\">${d.notifModes.map(m=>`<option value=\"${m}\" ${m===d.notif?\"selected\":\"\"}>${{langsung:\"Langsung \u2014 email dikirim saat ada kejadian\",harian:\"Harian \u2014 dikumpulkan jadi 1 email ringkasan\",mati:\"Mati \u2014 hanya notifikasi di website\"}[m]||m}</option>`).join(\"\")}</select></div>\n  </div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-t=\"daily\">\ud83d\udc40 Uji pengingat harian</button><button type=\"button\" class=\"btn\" data-t=\"deadline\">\ud83d\udc40 Uji H-7/H-2</button><button type=\"button\" class=\"btn\" data-t=\"hour\">\ud83d\udc40 Uji 6 jam</button><button class=\"btn btn-p\">Simpan pengaturan</button></div></form>\n  <div id=\"otest\"></div>`;\n  $(\"#of\").onsubmit=async e=>{e.preventDefault();const f=e.target,b={checkIn:f.elements.checkIn.value,checkOut:f.elements.checkOut.value,notif:f.elements.notif.value};$$(\"[data-k]\",f).forEach(i=>b[i.dataset.k]=i.checked);const bb=$(\".btn-p\",f);busy(bb,!0);try{await api(\"remind\",{method:\"PUT\",body:b});toast(\"Pengaturan otomatis disimpan \u2713\")}catch(x){toast(x.message,1)}busy(bb,!1)};\n  $$(\"[data-t]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0,\"Menghitung\u2026\");try{const r=await api(\"remind/test\",{method:\"POST\",body:{kind:b.dataset.t}});$(\"#otest\").innerHTML=`<div class=\"card\"><h3>Hasil uji (tidak ada email yang dikirim)</h3>${r.skipped?`<p>${esc(r.skipped)}</p>`:`<p>Akan dikirim ke <b>${r.recipients}</b> orang${r.tasks!=null?` (${r.tasks} tugas)`:\"\"}.</p>${(r.preview||[]).length?`<table class=\"t\"><tbody>${r.preview.map(p=>`<tr><td class=\"small\">${esc(p.to)}</td><td class=\"small\">${esc(p.subject||(p.stage+\" \u00b7 \"+p.count+\" tugas\"))}</td></tr>`).join(\"\")}</tbody></table>`:\"\"}`}</div>`}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.log=async(el,q)=>{\n  const sub=q.get(\"v\")||\"admin\";\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px;flex-wrap:wrap\">${[[\"admin\",\"\ud83d\udd11 Log Pusat Kendali\"],[\"errors\",\"\u26a0\ufe0f Error website\"],[\"riwayat\",\"\ud83d\udd75\ufe0f Riwayat aktivitas anggota\"]].map(([k,t])=>`<a class=\"btn ${k===sub?\"btn-p\":\"\"}\" style=\"flex:0;white-space:nowrap;text-decoration:none\" href=\"#log?v=${k}\">${t}</a>`).join(\"\")}</div><div id=\"lg\">${sk(5)}</div>`;\n  const box=$(\"#lg\");\n  if(sub===\"riwayat\"){const r=await api(\"riwayat\");box.innerHTML=`<div class=\"card\">${r.msg?`<div class=\"warn\">${esc(r.msg)}</div>`:\"\"}${r.rows.length?`<table class=\"t\"><tbody>${r.rows.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td><b>${esc(x.title)}</b><div class=\"small faint\">${esc(x.info)}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada riwayat.</div>'}</div>`;return}\n  const d=await api(\"logs\");\n  if(sub===\"errors\"){box.innerHTML=`<div class=\"card\">${d.errors.length?`<table class=\"t\"><tbody>${d.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||\"\").slice(0,300))}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Tidak ada error tercatat \ud83c\udf89</div>'}</div>`;return}\n  box.innerHTML=`<div class=\"card\">${help(\"Semua tindakan di Pusat Kendali (masuk, PIN salah, simpan pengaturan) tercatat di sini beserta alamat IP-nya. 200 catatan terakhir.\")}${d.admin.length?`<table class=\"t\"><tbody>${d.admin.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td>${x.act===\"PIN salah\"?'<span class=\"badge b-red\">PIN salah</span>':esc(x.act)}</td><td class=\"small faint\">${esc(x.ip)}</td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada catatan.</div>'}</div>`;\n};\nPAGES.statistik=async(el,q)=>{\n  const days=q.get(\"d\")||\"30\",s=await api(\"stats?days=\"+days),max=Math.max(1,...s.perDay.map(p=>p.n));\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px\">${[\"7\",\"30\",\"90\"].map(d=>`<a class=\"btn ${d===days?\"btn-p\":\"\"}\" style=\"flex:0;text-decoration:none\" href=\"#statistik?d=${d}\">${d} hari</a>`).join(\"\")}<span class=\"small muted\">${esc(s.from)} s/d ${esc(s.to)}</span></div>\n  <div class=\"card\"><h3>\ud83d\udcca Kunjungan per hari</h3><div class=\"bar\">${s.perDay.map(p=>`<div title=\"${esc(p.d)}: ${p.n}\" style=\"height:${Math.round(p.n/max*100)}%\"></div>`).join(\"\")}</div><div class=\"small muted\" style=\"margin-top:6px\">Total ${s.perDay.reduce((a,p)=>a+p.n,0)} kunjungan halaman</div></div>\n  <div class=\"grid\"><div class=\"card\"><h3>\ud83e\udded Fitur paling sering dibuka</h3><table class=\"t\"><thead><tr><th>Fitur</th><th>Dibuka</th><th>Orang</th></tr></thead><tbody>${s.features.slice(0,25).map(f=>`<tr><td>${esc(f.key)}</td><td>${f.views}</td><td>${f.users}</td></tr>`).join(\"\")||'<tr><td colspan=\"3\" class=\"empty\">Belum ada data</td></tr>'}</tbody></table></div>\n  <div class=\"card\"><h3>\ud83d\udc65 Anggota</h3><div style=\"max-height:520px;overflow:auto\"><table class=\"t\"><thead><tr><th>Nama</th><th>Dibuka</th><th>Terakhir</th></tr></thead><tbody>${s.users.sort((a,b)=>b.views-a.views).map(u=>`<tr><td>${esc(u.name)}<div class=\"small faint\">${esc(u.level)} \u00b7 ${esc(u.divisi)}</div></td><td>${u.views}</td><td class=\"small\">${u.last?esc(u.last):'<span class=\"badge b-gray\">belum pernah</span>'}</td></tr>`).join(\"\")}</tbody></table></div></div></div>`;\n};\nPAGES.keamanan=async el=>{\n  const s=await api(\"session\"),st=await K(\"status\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><h3>\ud83d\udd11 Ganti PIN admin</h3>${help(s.pinSource===\"env\"?\"Sekarang PIN diambil dari rahasia <code>ADMIN_PIN</code> di Cloudflare. Setelah diganti di sini, PIN baru yang berlaku.\":\"PIN sudah diganti dari halaman ini. Kalau lupa PIN: hapus kunci <code>admin_pin</code> di Cloudflare KV, maka PIN kembali ke rahasia <code>ADMIN_PIN</code>.\")}\n  <form id=\"pf\"><label class=\"f\">PIN lama</label><input class=\"inp\" type=\"password\" name=\"old\" required autocomplete=\"current-password\"><label class=\"f\">PIN baru (minimal 6 karakter)</label><input class=\"inp\" type=\"password\" name=\"pin\" minlength=\"6\" required autocomplete=\"new-password\"><label class=\"f\">Ulangi PIN baru</label><input class=\"inp\" type=\"password\" name=\"pin2\" minlength=\"6\" required autocomplete=\"new-password\"><div class=\"acts\"><button class=\"btn btn-p\">Ganti PIN</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udc64 Operator Pusat Kendali di dashboard</h3>${help(\"Selain lewat /admin dengan PIN, orang di daftar ini juga bisa membuka Pusat Kendali dari dalam dashboard (menu Administrasi \u2192 Pusat Kendali) memakai akun Google mereka. Boleh dikosongkan.\")}\n  <form id=\"of2\"><textarea name=\"emails\" rows=\"3\" placeholder=\"email1@gmail.com, email2@gmail.com\">${esc(st.ops.stored.join(\", \"))}</textarea>${st.ops.fromEnv.length?`<div class=\"small muted\">Dari pengaturan Cloudflare: ${esc(st.ops.fromEnv.join(\", \"))}</div>`:\"\"}<div class=\"acts\"><button class=\"btn btn-p\">Simpan operator</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udee1\ufe0f Keamanan halaman ini</h3><ul class=\"small\" style=\"margin:0;padding-left:18px;line-height:1.8\"><li>Sesi login berlaku 8 jam, lalu harus memasukkan PIN lagi.</li><li>5\u00d7 PIN salah \u2192 dikunci 15 menit untuk perangkat itu.</li><li>Semua tindakan tercatat di <a href=\"#log\">Log Aktivitas</a>.</li><li>Jangan bagikan PIN lewat grup. Ganti PIN kalau ada pengurus yang keluar.</li></ul></div></div>`;\n  $(\"#pf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;if(f.pin.value!==f.pin2.value)return toast(\"PIN baru dan ulangannya tidak sama\",1);const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"pin\",{method:\"PUT\",body:{old:f.old.value,pin:f.pin.value}});e.target.reset();toast(\"PIN berhasil diganti \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#of2\").onsubmit=async e=>{e.preventDefault();const b=$(\".btn-p\",e.target);busy(b,!0);try{await KP(\"ops\",{emails:e.target.elements.emails.value.split(/[\\s,;]+/).filter(Boolean)},\"PUT\");toast(\"Daftar operator disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nboot();\n</script>\n</body>\n</html>\n";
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
        await U(e, "access_cfg", { ...cur, hide: h, ver: 38, by: who, at: new Date().toISOString() }),
        await mcALog(e, "Ubah hak akses menu", a));
    }
    return V(mcAcc38((await M(e, "access_cfg", null)) || { hide: {} }));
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
