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
var Ye = (a) => ee.find((e) => e.key === a)?.name || (a === "koordinator" ? "Koordinator" : a);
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
  let l = mcTodoDivs().find((g) => x(g.todo) === s);
  l || t.deny("Ini bukan tugas yang bisa dibuka dari sini");
  let w = t.taskShape(u.properties),
    y = (n.properties[w.assignee]?.people || []).some((g) => g.id === o),
    d = t.canManageDivision(i, l.key),
    mcUn = !!w.assignee && !(n.properties[w.assignee]?.people || []).length && i.divKey === l.key;
  return (
    !d && !y && !mcUn && t.deny("Tugas ini bukan milik Anda"),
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
        mcTodoDivs()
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
var ga = (a) => ee.find((e) => e.key === a) || (a === "koordinator" ? mcKoor : null);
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
const mcMedC = "dbc66c05-68f8-829d-b1a6-8728a27584d4", mcMedT = "1e266c05-68f8-82c8-8064-07cb086f96c8";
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
    a.divKey === "media" && [tt, it, mcMedC, mcMedT].forEach((i) => e.add(x(i))),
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
  if (te(a) || ([tt, it, mcMedC, mcMedT].map(x).includes(i) && a.divKey === "media")) return !0;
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
        [
          ...ee.map((l) => [
            l.key,
            r.filter((w) => w.active && w.level === "PIC" && m(w) === l.key).map((w) => w.name),
          ]),
          ["koordinator", r.filter((w) => w.active && w.level === "Koordinator").map((w) => w.name)],
        ],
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
      c = r.filter((p) => p.active && (w.key === "koordinator" ? p.level === "Koordinator" : p.level === "PIC" && m(p) === w.key)),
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
      P = w.key === "koordinator" ? "#/kerja" : "#/divisi/" + w.key + "?tab=todo";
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
      bidOn: (await M(e, "kendali_bid", { on: !0 })).on !== !1,
      bidAll: (await M(e, "kendali_bid", { on: !0 })).all === !0,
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
var mcKoor = {
  key: "koordinator",
  name: "Koordinator",
  icon: "\u{1F451}",
  aliases: ["Koordinator"],
  page: "42a66c05-68f8-810f-8632-f7ccb47347b4",
  drive: "",
  todo: "42b66c05-68f8-8105-9f50-000b2b52864f",
  jobdesk: null,
  report: null,
  extra: [],
};
var mcTodoDivs = () => [...ee, mcKoor];
async function mcMineExtra(u, n, nid) {
  const out = { mine: [], un: [], so: {} },
    isK = u.level === "Koordinator";
  if (nid)
    try {
      const s = await n.getDataSource(mcKoor.todo),
        f = fa(s.properties);
      if (f.assignee) {
        const r = await ft(n, mcKoor, { property: f.assignee, people: { contains: nid } });
        out.so.koordinator = r.statusOptions;
        out.mine.push(...r.tasks);
      }
    } catch {}
  const divs = isK ? [mcKoor, ...ee] : ee.filter((e) => e.key === u.divKey);
  await Promise.all(
    divs.map(async (dv) => {
      try {
        const s = await n.getDataSource(dv.todo),
          f = fa(s.properties);
        if (!f.assignee) return;
        const r = await ft(n, dv, { property: f.assignee, people: { is_empty: !0 } });
        out.so[dv.key] = r.statusOptions;
        out.un.push(...r.tasks.filter((t) => t.group !== "done").map((t) => ({ ...t, unassigned: !0 })));
      } catch {}
    }),
  );
  return out;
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
      g = await or(t, n, d),
      mx = await mcMineExtra(t, n, d).catch(() => ({ mine: [], un: [], so: {} }));
    return V({
      linked: !!d,
      tasks: [...g.mine, ...mx.mine],
      statusOptions: { ...mx.so, ...g.statusOptions },
      unassigned: mx.un,
    });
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
    let f = mcTodoDivs().find((_) => x(_.todo) === g);
    f || ae("Ini bukan tugas yang bisa diubah dari sini");
    let k = await n.getDataSource(f.todo),
      h = fa(k.properties),
      j = (d.properties[h.assignee]?.people || []).some((_) => _.id === b),
      mcUn = !!h.assignee && !(d.properties[h.assignee]?.people || []).length && t.divKey === f.key;
    !Oa(t, f.key) && !j && !mcUn && ae("Tugas ini bukan milik Anda");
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
        k = (await ke(n)).filter((h) => h.active && (d.key === "koordinator" ? h.level === "Koordinator" : Xe(h.divisi)?.key === d.key));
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
        ].filter((h) => h.id),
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
      { n: "Kalender Konten Media (database Content)", id: mcMedC },
      { n: "Topics Konten Media", id: mcMedT },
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
  for (let h of mcTodoDivs())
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
      version: "MCFITUR-12b",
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
  if (d === "bid") {
    if (a.method === "PUT") {
      let b = await J2(), p = await M(e, "kendali_bid", { on: !0 });
      (await mcKSnap(e, who, "Ubah kode board"),
        await U(e, "kendali_bid", {
          on: "on" in b ? b.on !== !1 : p.on !== !1,
          all: "all" in b ? b.all === !0 : p.all === !0,
          by: who,
          at: new Date().toISOString(),
        }));
    }
    return V(await M(e, "kendali_bid", { on: !0 }));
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
var mcAdminPage = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>Pusat Kendali \u00b7 Muamalah Circle</title>\n<link rel=\"icon\" href=\"/logo.png\">\n<style>\n:root{--g:#0D5C48;--g2:#0a4a3a;--bg:#F4F7F5;--card:#fff;--line:#E3EAE6;--tx:#16241F;--mu:#5B6B65;--warn:#B26508;--red:#B42318;--yel:#8f6a06}\n*{box-sizing:border-box}\nbody{margin:0;font:14px/1.5 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;background:var(--bg);color:var(--tx)}\na{color:var(--g)}\nbutton,input,select,textarea{font:inherit}\n.hidden{display:none!important}\n/* login */\n#login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(160deg,#0D5C48,#0a3d31)}\n.lbox{background:#fff;border-radius:18px;padding:32px 28px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:center}\n.lbox img{width:64px;height:64px;border-radius:14px}\n.lbox h1{font-size:20px;margin:12px 0 4px}\n.lbox p{color:var(--mu);margin:0 0 18px;font-size:13px}\n.pin{width:100%;font-size:26px;letter-spacing:.4em;text-align:center;padding:12px;border:2px solid var(--line);border-radius:12px;outline:none}\n.pin:focus{border-color:var(--g)}\n.lerr{color:var(--red);font-size:13px;min-height:20px;margin:10px 0}\n/* layout */\nheader{background:var(--g);color:#fff;display:flex;align-items:center;gap:12px;padding:10px 18px;position:sticky;top:0;z-index:5}\nheader img{width:32px;height:32px;border-radius:8px}\nheader b{font-size:16px}\nheader .sp{flex:1}\nheader a,header button{color:#fff;background:rgba(255,255,255,.14);border:0;border-radius:8px;padding:6px 12px;text-decoration:none;cursor:pointer;font-size:13px}\n.wrap{display:flex;min-height:calc(100vh - 52px)}\nnav{width:230px;background:#fff;border-right:1px solid var(--line);padding:12px 8px;flex-shrink:0}\nnav .grp{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);padding:12px 10px 4px}\nnav a{display:block;padding:8px 10px;border-radius:8px;color:var(--tx);text-decoration:none}\nnav a.on{background:#E6F0EC;color:var(--g);font-weight:600}\nmain{flex:1;padding:22px;max-width:1150px;min-width:0}\nh1{font-size:22px;margin:0 0 4px}\n.lead{color:var(--mu);margin:0 0 16px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:16px}\n.card h3{margin:0;font-size:15px}\n.card-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px}\n.grid .card{margin:0}\ntable.t{width:100%;border-collapse:collapse}\n.t th,.t td{text-align:left;padding:8px;border-bottom:1px solid var(--line);vertical-align:top}\n.t th{font-size:12px;color:var(--mu);font-weight:600}\n.scroll{overflow-x:auto}\n.btn{background:#fff;border:1px solid #C9D6D0;border-radius:9px;padding:7px 14px;cursor:pointer;color:var(--tx)}\n.btn:hover{border-color:var(--g)}\n.btn-p{background:var(--g);border-color:var(--g);color:#fff}\n.btn-p:hover{background:var(--g2)}\n.btn-s{padding:4px 10px;font-size:12.5px}\n.btn[disabled]{opacity:.6;cursor:wait}\n.inp,textarea,select{width:100%;padding:8px 10px;border:1px solid #C9D6D0;border-radius:9px;background:#fff}\ntextarea{resize:vertical}\n.inp:focus,textarea:focus,select:focus{outline:2px solid #BFE0D3;border-color:var(--g)}\nlabel.f{display:block;margin:10px 0 4px;font-weight:600;font-size:13px}\n.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.row>*{flex:1;min-width:120px}\n.acts{display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}\n.badge{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:600}\n.b-green{background:#E3F4EC;color:#0D6B4A}.b-red{background:#FDECEA;color:var(--red)}.b-yellow{background:#FFF4D6;color:var(--yel)}.b-gray{background:#EEF1F0;color:var(--mu)}\n.help{background:#F0F6F3;border-left:3px solid var(--g);padding:10px 12px;border-radius:0 10px 10px 0;color:#2b3d36;margin:0 0 12px;font-size:13px}\n.warn{background:#FFF7E8;border-left:3px solid var(--warn);padding:10px 12px;border-radius:0 10px 10px 0;margin:10px 0;font-size:13px}\n.small{font-size:12.5px}.muted{color:var(--mu)}.faint{color:#8A9993}\n.empty{text-align:center;color:var(--mu);padding:24px}\n.sk{height:14px;background:linear-gradient(90deg,#eef2f0,#f7f9f8,#eef2f0);border-radius:6px;margin:10px 0;animation:sk 1.2s infinite}\n@keyframes sk{0%{opacity:.6}50%{opacity:1}100%{opacity:.6}}\ncode{background:#EEF1F0;padding:1px 5px;border-radius:5px;font-size:12px}\n#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#16241F;color:#fff;padding:10px 18px;border-radius:10px;z-index:50;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.2)}\n#toast.err{background:var(--red)}\n#modal{position:fixed;inset:0;background:rgba(10,30,24,.45);display:flex;align-items:flex-start;justify-content:center;padding:6vh 14px;z-index:40;overflow:auto}\n.mbox{background:#fff;border-radius:14px;max-width:620px;width:100%;padding:18px}\n.mbox h3{margin:0 0 10px}\n.sw{width:18px;height:18px;accent-color:var(--g)}\n.bar{display:flex;align-items:flex-end;gap:2px;height:90px;margin-top:8px}\n.bar div{flex:1;background:#8CC5B0;border-radius:3px 3px 0 0;min-height:2px}\n.mt{display:none}\n@media(max-width:820px){nav{position:fixed;left:-260px;top:52px;bottom:0;z-index:20;transition:left .2s;overflow:auto}nav.open{left:0;box-shadow:0 0 40px rgba(0,0,0,.2)}.mt{display:inline-block}main{padding:14px}}\n.fid{font:12px ui-monospace,Menlo,monospace;vertical-align:middle;margin-left:8px;padding:4px 10px;border-radius:999px;border:1px dashed #0e8a62;background:#f3faf6;color:#08553d;cursor:pointer}.fid:hover{background:#e2f3ea}\n.bid-row{margin:-4px 0 10px;display:flex;gap:4px;align-items:center}.bid{font:500 10.5px/1 ui-monospace,Menlo,monospace;padding:3px 7px;border-radius:999px;border:1px dashed #9ccdb6;background:#f3faf6;color:#08553d;cursor:pointer;opacity:.8}.bid:hover{opacity:1;background:#e2f3ea}.bid-n{font:700 10px/1 system-ui,sans-serif;width:17px;height:17px;display:inline-grid;place-items:center;border-radius:5px;border:1px solid #c9d3ce;background:#fff;color:#111;text-decoration:none}\n</style>\n</head>\n<body>\n<div id=\"login\" class=\"hidden\">\n  <form class=\"lbox\" id=\"lform\" autocomplete=\"off\">\n    <img src=\"/logo.png\" alt=\"\">\n    <h1>Pusat Kendali</h1>\n    <p>Website MIS Muamalah Circle \u00b7 khusus admin</p>\n    <div id=\"lnote\"></div>\n    <input class=\"pin\" id=\"lpin\" type=\"password\" inputmode=\"numeric\" placeholder=\"\u2022\u2022\u2022\u2022\u2022\u2022\" autocomplete=\"current-password\" maxlength=\"64\" required>\n    <div class=\"lerr\" id=\"lerr\"></div>\n    <button class=\"btn btn-p\" style=\"width:100%;padding:11px\" id=\"lbtn\">Masuk</button>\n    <p style=\"margin:16px 0 0\"><a href=\"/\">\u2190 Kembali ke website</a></p>\n  </form>\n</div>\n<div id=\"app\" class=\"hidden\">\n  <header>\n    <button class=\"mt\" id=\"mt\">\u2630</button>\n    <img src=\"/logo.png\" alt=\"\"><b>Pusat Kendali</b><span class=\"small\" style=\"opacity:.8\">Muamalah Circle</span>\n    <span class=\"sp\"></span>\n    <a href=\"/\" target=\"_blank\" rel=\"noopener\">Buka website \u2197</a>\n    <button id=\"logout\">Keluar</button>\n  </header>\n  <div class=\"wrap\">\n    <nav id=\"nav\"></nav>\n    <main id=\"view\"></main>\n  </div>\n</div>\n<div id=\"toast\" class=\"hidden\"></div>\n<div id=\"modal\" class=\"hidden\"><div class=\"mbox\" id=\"mbox\"></div></div>\n<script>\n\"use strict\";\nconst FID={\"kondisi\": \"X01\", \"menu\": \"X02\", \"database\": \"X03\", \"cadangan\": \"X04\", \"pengguna\": \"X05\", \"akses\": \"X06\", \"divisi\": \"X07\", \"landing\": \"X08\", \"otomatis\": \"X09\", \"log\": \"X10\", \"statistik\": \"X11\", \"keamanan\": \"X12\", \"sambutan\": \"X13\"},HFID={\"#/\": \"U01\", \"#/kerja\": \"U02\", \"#/monitoring\": \"U03\", \"#/struktur\": \"U04\", \"#/leaderboard\": \"U05\", \"#/ringkasan\": \"U06\", \"#/divisi/admin-komunitas\": \"D01\", \"#/divisi/finance\": \"D02\", \"#/divisi/program\": \"D03\", \"#/divisi/media\": \"D04\", \"#/divisi/komunitas\": \"D05\", \"#/divisi/multimedia\": \"D06\", \"#/keuangan\": \"K01\", \"#/volunteer\": \"K02\", \"#/proyek\": \"K03\", \"#/repliz\": \"K04\", \"#/kegiatan\": \"K05\", \"#/akun\": \"A01\", \"#/pengajuan\": \"A02\", \"#/rapat\": \"A03\", \"#/laporan\": \"A04\", \"#/landing-admin\": \"A05\", \"#/pendaftaran\": \"A06\", \"#/hak-akses\": \"A07\", \"#/lihat-sebagai\": \"A08\", \"#/statistik\": \"A09\", \"#/kendali\": \"A10\", \"#/data\": \"F01\", \"#/sop\": \"F02\", \"#/workspace\": \"F03\", \"#/db\": \"F04\", \"#/page\": \"F05\", \"#/panduan\": \"B01\", \"#/akses-request\": \"B02\", \"#/feedback\": \"B03\", \"#/riwayat\": \"B04\", \"#/pengaturan\": \"B05\", \"#/v\": \"R01\", \"#/v/kerja\": \"R02\", \"#/v/project\": \"R03\", \"#/v/struktur\": \"R04\", \"#/v/laporan\": \"R05\", \"#/v/sop\": \"R06\", \"#/v/drive\": \"R07\", \"#/v/panduan\": \"R08\"};\nconst TABS=[\n [\"Tahap 1 \u00b7 Sistem\",[[\"kondisi\",\"\ud83e\ude7a\",\"Kondisi Sistem\"],[\"menu\",\"\ud83e\udded\",\"Menu & Fitur\"],[\"database\",\"\ud83d\uddc3\ufe0f\",\"Database\"],[\"cadangan\",\"\ud83d\udcbe\",\"Cadangan\"]]],\n [\"Tahap 2 \u00b7 Orang & Konten\",[[\"pengguna\",\"\ud83d\udc65\",\"Pengguna\"],[\"akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"divisi\",\"\ud83c\udfe2\",\"Divisi\"],[\"landing\",\"\ud83c\udf10\",\"Landing Page\"],[\"sambutan\",\"\ud83d\udcdc\",\"Sambutan, Visi & Misi\"]]],\n [\"Tahap 3 \u00b7 Otomatis & Laporan\",[[\"otomatis\",\"\u23f0\",\"Email & Pengingat\"],[\"log\",\"\ud83d\udcdc\",\"Log Aktivitas\"],[\"statistik\",\"\ud83d\udcc8\",\"Statistik\"]]],\n [\"Akun\",[[\"keamanan\",\"\ud83d\udd11\",\"Keamanan & PIN\"]]]\n];\nconst KEYNAME={access_cfg:\"Hak akses menu\",kendali_db:\"Pengalihan database\",kendali_menu:\"Menu\",kendali_ops:\"Daftar operator\",kendali_cols:\"Patokan kolom\",landing_cfg:\"Landing page\",div_calendars:\"Kalender divisi\",notifcfg:\"Notifikasi\",vol_cfg:\"Pengaturan volunteer\",proj_tpl:\"Template proyek\",lp_ops:\"Operator landing page\",acc_ops:\"Operator akun komunitas\",fin_rek:\"Rekening keuangan\",admin_div:\"Data divisi\",admin_remind:\"Email & pengingat\"};\nconst $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst help=h=>`<div class=\"help\">${h}</div>`;\nconst sk=(n=3)=>Array.from({length:n},()=>'<div class=\"sk\"></div>').join(\"\");\nconst fmt=d=>{if(!d)return\"\";const x=new Date(d);return isNaN(x)?String(d):x.toLocaleString(\"id-ID\",{day:\"numeric\",month:\"short\",year:\"numeric\",hour:\"2-digit\",minute:\"2-digit\"})};\nconst today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);\nlet tt;function toast(m,err){const t=$(\"#toast\");t.textContent=m;t.className=err?\"err\":\"\";clearTimeout(tt);tt=setTimeout(()=>t.className=\"hidden\",3800)}\nfunction busy(b,on,label){if(!b)return;if(on){b.dataset.l=b.textContent;b.disabled=!0;b.textContent=label||\"Menyimpan\u2026\"}else{b.disabled=!1;b.dataset.l&&(b.textContent=b.dataset.l)}}\nfunction modal(title,html){$(\"#mbox\").innerHTML=`<h3>${title}</h3>${html}`;$(\"#modal\").classList.remove(\"hidden\");$$(\"[data-close]\",$(\"#mbox\")).forEach(b=>b.onclick=closeModal);return $(\"#mbox\")}\nfunction closeModal(){$(\"#modal\").classList.add(\"hidden\")}\n$(\"#modal\").onclick=e=>{e.target.id===\"modal\"&&closeModal()};\nasync function api(path,{method=\"GET\",body}={}){\n  const r=await fetch(\"/api/admin/\"+path,{method,credentials:\"same-origin\",headers:{\"Content-Type\":\"application/json\",\"X-MC\":\"1\"},body:body?JSON.stringify(body):void 0,cache:\"no-store\"});\n  const j=await r.json().catch(()=>({}));\n  if(r.status===401&&j.login){showLogin();throw new Error(j.error)}\n  if(!r.ok||j.error)throw new Error(j.error||(\"Gagal (\"+r.status+\")\"));\n  return j;\n}\nconst K=p=>api(\"k/\"+p), KP=(p,body,method=\"POST\")=>api(\"k/\"+p,{method,body});\n/* ---------- login ---------- */\nasync function boot(){\n  let s={};try{s=await api(\"session\")}catch(e){}\n  if(s.ok)return showApp();\n  showLogin(s);\n}\nfunction showLogin(s){\n  $(\"#app\").classList.add(\"hidden\");$(\"#login\").classList.remove(\"hidden\");\n  if(s&&s.configured===false)$(\"#lnote\").innerHTML=`<div class=\"warn\" style=\"text-align:left\">PIN admin belum dipasang. Minta pengelola Cloudflare menambahkan rahasia <code>ADMIN_PIN</code> (minimal 6 angka/huruf) di Worker website.</div>`;\n  setTimeout(()=>$(\"#lpin\").focus(),50);\n}\n$(\"#lform\").onsubmit=async e=>{e.preventDefault();const b=$(\"#lbtn\");busy(b,!0,\"Memeriksa\u2026\");$(\"#lerr\").textContent=\"\";\n  try{await api(\"login\",{method:\"POST\",body:{pin:$(\"#lpin\").value}});$(\"#lpin\").value=\"\";showApp()}catch(x){$(\"#lerr\").textContent=x.message}busy(b,!1)};\n$(\"#logout\").onclick=async()=>{try{await api(\"logout\",{method:\"POST\",body:{}})}catch{}location.reload()};\n$(\"#mt\").onclick=()=>$(\"#nav\").classList.toggle(\"open\");\nfunction showApp(){$(\"#login\").classList.add(\"hidden\");$(\"#app\").classList.remove(\"hidden\");route()}\nwindow.addEventListener(\"hashchange\",route);\n/* ---------- router ---------- */\nfunction hashParts(){const h=location.hash.replace(/^#\\/?/,\"\");const [p,qs]=h.split(\"?\");return{tab:p||\"kondisi\",q:new URLSearchParams(qs||\"\")}}\nasync function route(){\n  if($(\"#app\").classList.contains(\"hidden\"))return;\n  const {tab,q}=hashParts();\n  $(\"#nav\").innerHTML=TABS.map(([g,items])=>`<div class=\"grp\">${esc(g)}</div>`+items.map(([k,i,t])=>`<a href=\"#${k}\" class=\"${k===tab?\"on\":\"\"}\">${i} ${esc(t)}</a>`).join(\"\")).join(\"\");\n  $(\"#nav\").classList.remove(\"open\");\n  const v=$(\"#view\"),f=PAGES[tab]||PAGES.kondisi;\n  const meta=TABS.flatMap(x=>x[1]).find(x=>x[0]===tab)||TABS[0][1][0];\n  v.innerHTML=`<h1>${meta[1]} ${esc(meta[2])} <button type=\"button\" class=\"fid\" id=\"fid\" title=\"ID fitur halaman ini. Klik untuk menyalin ID + link, lalu tempel saat meminta revisi/perbaikan.\">\ud83d\udd17 MC-${FID[meta[0]]||\"X00\"}</button></h1><p class=\"lead\">${esc(LEADS[meta[0]]||\"\")}</p><div id=\"pg\">${sk(4)}</div>`;\n  $(\"#fid\").onclick=()=>{const t=\"[MC-\"+(FID[meta[0]]||\"X00\")+\"] Admin \u00b7 \"+meta[2]+\"\\n\"+location.origin+\"/admin#\"+meta[0];navigator.clipboard?navigator.clipboard.writeText(t).then(()=>toast(\"ID & link fitur disalin \u2713\")).catch(()=>prompt(\"Salin teks ini:\",t)):prompt(\"Salin teks ini:\",t)};\n  abidWatch(meta[0]);try{await f($(\"#pg\"),q);abid(meta[0])}catch(e){$(\"#pg\").innerHTML=`<div class=\"card warn\">\u26a0\ufe0f ${esc(e.message)} <button class=\"btn btn-s\" onclick=\"route()\">Coba lagi</button></div>`}\n}\nconst LEADS={\n sambutan:\"Pop-up kata sambutan, visi, dan misi yang muncul di Beranda dashboard untuk semua pengurus.\",\n kondisi:\"Cek apakah semua sambungan website sehat, dan lihat error terakhir.\",\n menu:\"Nyalakan/matikan menu, ganti nama dan ikon menu di website.\",\n database:\"Daftar semua database & halaman Notion yang dipakai website. Cek kesehatan atau alihkan ke database lain.\",\n cadangan:\"Setiap perubahan pengaturan otomatis dicadangkan. Pulihkan kapan saja, atau simpan ke file.\",\n pengguna:\"Tambah, ubah, aktifkan atau nonaktifkan anggota yang boleh masuk website (database Akses Website).\",\n akses:\"Atur menu mana yang boleh dibuka oleh setiap peran. Koordinator selalu bisa membuka semua menu.\",\n divisi:\"Ubah nama tampilan, ikon, dan folder Google Drive tiap divisi.\",\n landing:\"Ubah isi halaman depan website (muamalahcircle.my.id) tanpa kode.\",\n otomatis:\"Atur email otomatis, pengingat deadline, jam check-in, dan mode notifikasi.\",\n log:\"Catatan siapa melakukan apa di Pusat Kendali, error website, dan riwayat aktivitas anggota.\",\n statistik:\"Seberapa sering website dan tiap fitur dipakai anggota.\",\n keamanan:\"Ganti PIN admin dan atur operator Pusat Kendali di dalam dashboard.\"\n};\nconst PAGES={};\n/* ---------- TAHAP 1 ---------- */\nPAGES.kondisi=async el=>{\n  const e=await K(\"status\");\n  const ok=(t,n)=>`<span class=\"badge ${t?\"b-green\":\"b-red\"}\">${t?\"\u2713 \"+(n||\"Baik\"):\"\u2715 Bermasalah\"}</span>`;\n  el.innerHTML=`<div class=\"grid\">\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udd0c Sambungan</h3><button class=\"btn btn-s\" id=\"ref\">\ud83d\udd04 Segarkan data website</button></div>\n   <table class=\"t\"><tbody>\n   <tr><td>Notion</td><td>${ok(e.notion.ok,\"Tersambung\")}${e.notion.msg?`<div class=\"small muted\">${esc(e.notion.msg)}</div>`:\"\"}</td></tr>\n   <tr><td>Google (Drive, Kalender, Gmail)</td><td>${ok(e.google.connected,\"Tersambung\")}${e.google.account?`<div class=\"small muted\">${esc(e.google.account)}</div>`:\"\"}</td></tr>\n   <tr><td>Penyimpanan Cloudflare (KV)</td><td>${ok(e.kv,\"Aktif\")}</td></tr>\n   ${Object.entries(e.secrets).map(([k,v])=>`<tr><td class=\"small\">Rahasia <code>${esc(k)}</code></td><td>${v?ok(!0,\"Terpasang\"):'<span class=\"badge b-yellow\">Belum dipasang</span>'}</td></tr>`).join(\"\")}\n   </tbody></table>${help(\"<b>Segarkan data website</b> mengosongkan ingatan sementara website, supaya data terbaru dari Notion langsung terbaca. Aman ditekan kapan saja.\")}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udccb Ringkasan pengaturan</h3></div><table class=\"t\"><tbody>\n   <tr><td>Database yang dialihkan</td><td><b>${e.overrides}</b> <a class=\"small\" href=\"#database\">atur \u2192</a></td></tr>\n   <tr><td>Menu yang dinonaktifkan</td><td><b>${e.menuOff}</b> <a class=\"small\" href=\"#menu\">atur \u2192</a></td></tr>\n   <tr><td>Versi fitur</td><td>${esc(e.version)}</td></tr></tbody></table></div>\n  <div class=\"card\" style=\"grid-column:1/-1\"><div class=\"card-h\"><h3>\u26a0\ufe0f Error terakhir</h3></div>${e.errors.length?`<div style=\"max-height:320px;overflow:auto\"><table class=\"t\"><tbody>${e.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t||\"\"))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||x.error||JSON.stringify(x)).slice(0,240))}</div></td></tr>`).join(\"\")}</tbody></table></div>`:'<div class=\"empty small\">Tidak ada error tercatat \ud83c\udf89</div>'}</div></div>`;\n  $(\"#ref\").onclick=async ev=>{busy(ev.target,!0,\"Menyegarkan\u2026\");try{await KP(\"refresh\",{});toast(\"Data website disegarkan \u2713\")}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n};\nlet DIVS=null;async function divs(){return DIVS||(DIVS=(await api(\"div\")).items)}\nfunction menuCatalog(){const a=[[\"Utama\",\"#/\",\"\ud83c\udfe0\",\"Beranda\"],[\"Utama\",\"#/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Saya\"],[\"Utama\",\"#/monitoring\",\"\ud83d\udcca\",\"Monitoring Divisi\"],[\"Utama\",\"#/struktur\",\"\ud83e\udec2\",\"Struktur Komunitas\"],[\"Utama\",\"#/leaderboard\",\"\ud83c\udfc6\",\"Rapot & Apresiasi\"],[\"Utama\",\"#/ringkasan\",\"\ud83d\udcca\",\"Ringkasan Bulanan\"]];\n for(const d of DIVS||[])a.push([\"Divisi\",\"#/divisi/\"+d.key,d.over.icon||d.base.icon,d.over.name||d.base.name]);\n a.push([\"Kegiatan & Keuangan\",\"#/keuangan\",\"\ud83d\udcb0\",\"Keuangan\"],[\"Kegiatan & Keuangan\",\"#/volunteer\",\"\ud83d\ude4b\",\"Proyek Relawan\"],[\"Kegiatan & Keuangan\",\"#/proyek\",\"\ud83d\udcc1\",\"Proyek\"],[\"Kegiatan & Keuangan\",\"#/repliz\",\"\ud83d\udce3\",\"Repliz \u00b7 Media Sosial\"],[\"Administrasi\",\"#/akun\",\"\ud83d\udd10\",\"Request Akun\"],[\"Administrasi\",\"#/pengajuan\",\"\ud83d\udcd1\",\"Pengajuan\"],[\"Administrasi\",\"#/rapat\",\"\ud83d\udcc5\",\"Rapat & Agenda\"],[\"Administrasi\",\"#/laporan\",\"\ud83d\udcdd\",\"Laporan\"],[\"Administrasi\",\"#/landing-admin\",\"\ud83c\udf10\",\"Kelola Landing Page\"],[\"Administrasi\",\"#/pendaftaran\",\"\ud83d\ude4b\",\"Pendaftaran Anggota\"],[\"Administrasi\",\"#/hak-akses\",\"\ud83d\udd10\",\"Hak Akses Menu\"],[\"Administrasi\",\"#/lihat-sebagai\",\"\ud83d\udc40\",\"Lihat sebagai\"],[\"Administrasi\",\"#/statistik\",\"\ud83d\udcc8\",\"Statistik Penggunaan\"],[\"Data & File\",\"#/data\",\"\ud83d\uddc2\ufe0f\",\"Pusat Data\"],[\"Data & File\",\"#/sop\",\"\ud83d\udcd0\",\"SOP & Panduan\"],[\"Data & File\",\"#/workspace\",\"\ud83d\udcc1\",\"Google Drive\"],[\"Bantuan\",\"#/panduan\",\"\ud83d\udcd8\",\"Panduan\"],[\"Bantuan\",\"#/akses-request\",\"\ud83d\udd10\",\"Permintaan / Pengajuan Akses\"],[\"Bantuan\",\"#/feedback\",\"\ud83d\udcac\",\"Feedback Website\"],[\"Bantuan\",\"#/riwayat\",\"\ud83d\udd75\ufe0f\",\"Riwayat Aktivitas\"],[\"Bantuan\",\"#/pengaturan\",\"\u2699\ufe0f\",\"Pengaturan\"],[\"Ruang Relawan\",\"#/v\",\"\ud83c\udfe0\",\"Dashboard Relawan\"],[\"Ruang Relawan\",\"#/v/kerja\",\"\ud83e\uddfe\",\"Lembar Kerja Relawan\"],[\"Ruang Relawan\",\"#/v/project\",\"\ud83d\udcbc\",\"Project Relawan\"],[\"Ruang Relawan\",\"#/v/struktur\",\"\ud83e\udec2\",\"Struktur Relawan\"],[\"Ruang Relawan\",\"#/v/laporan\",\"\ud83d\udcdd\",\"Laporan Relawan\"],[\"Ruang Relawan\",\"#/v/sop\",\"\ud83d\udcd0\",\"SOP & Panduan Kerja\"],[\"Ruang Relawan\",\"#/v/drive\",\"\ud83d\udcc1\",\"Google Drive Project\"],[\"Ruang Relawan\",\"#/v/panduan\",\"\ud83d\udcd8\",\"Panduan Pengisian\"]);return a}\nPAGES.menu=async el=>{\n  await divs();const cur=(await K(\"menu\")).items||{},cat=menuCatalog();let g=\"\";\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Aktif</b>: kalau dimatikan, menu hilang untuk semua anggota dan halamannya tidak bisa dibuka. Fiturnya tidak dihapus \u2014 nyalakan lagi untuk mengembalikan. <b>Nama</b> dan <b>Ikon</b>: kosongkan untuk memakai bawaan. Siapa boleh melihat menu per peran diatur di tab <a href='#akses'>Hak Akses Menu</a>.\")}\n  <form id=\"mf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th><th style=\"width:60px\">Aktif</th><th>Nama di menu</th><th style=\"width:90px\">Ikon</th></tr></thead><tbody>\n  ${cat.map(([gr,h,ico,t])=>{const d=cur[h]||{},head=gr!==g?`<tr><td colspan=\"4\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(gr)}</b></td></tr>`:\"\";g=gr;return head+`<tr data-h=\"${esc(h)}\"><td>${esc(ico)} ${esc(t)}<div class=\"small faint\">${HFID[h]?\"<b>MC-\"+HFID[h]+\"</b> \u00b7 \":\"\"}${esc(h)}</div></td><td><input class=\"sw\" type=\"checkbox\" data-on ${d.off?\"\":\"checked\"} ${h===\"#/\"?\"disabled\":\"\"}></td><td><input class=\"inp\" data-t maxlength=\"40\" placeholder=\"${esc(t)}\" value=\"${esc(d.t||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(ico)}\" value=\"${esc(d.ico||\"\")}\"></td></tr>`}).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"mreset\">Kembalikan semua ke bawaan</button><button class=\"btn btn-p\">Simpan menu</button></div></form></div>`;\n  const save=async items=>{await KP(\"menu\",{items},\"PUT\");toast(\"Menu disimpan \u2713 Berlaku saat anggota memuat ulang website.\")};\n  $(\"#mf\").onsubmit=async e=>{e.preventDefault();const items={};$$(\"tr[data-h]\",e.target).forEach(r=>{const off=!$(\"[data-on]\",r).checked,t=$(\"[data-t]\",r).value.trim(),ico=$(\"[data-i]\",r).value.trim();(off||t||ico)&&(items[r.dataset.h]={off,t,ico})});const b=$(\".btn-p\",e.target);busy(b,!0);try{await save(items)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#mreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua menu ke nama, ikon, dan status bawaan?\"))return;busy(e.target,!0);try{await save({});route()}catch(x){toast(x.message,1)}busy(e.target,!1)};\n};\nPAGES.database=async(el,q)=>{\n  const all=(await K(\"db\")).items,g=q.get(\"g\")||\"\",groups=[...new Set(all.map(i=>i.group))],list=all.filter(i=>!g||i.group===g);\n  el.innerHTML=`<div class=\"card\">${help(\"<b>Cek kesehatan</b> memastikan database masih ada dan kolomnya lengkap. <b>Ganti</b> mengalihkan fitur ke database lain cukup dengan menempel link Notion. Database baru harus punya nama kolom yang sama dan sudah dibagikan ke integrasi website (Notion \u2192 \u2022\u2022\u2022 \u2192 Connections).\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"dg\" style=\"max-width:300px\"><option value=\"\">Semua kelompok (${all.length})</option>${groups.map(x=>`<option ${x===g?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\")}</select><button class=\"btn btn-p btn-s\" id=\"dcheck\" style=\"flex:0\">\ud83e\ude7a Cek kesehatan ${list.length} item</button><span class=\"small muted\">\ud83d\udd34 inti \u00b7 \ud83d\udfe1 terhubung \u00b7 \ud83d\udfe2 mandiri \u00b7 \ud83d\udcc4 halaman</span></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Kelompok</th><th>Kesehatan</th><th></th></tr></thead><tbody>\n  ${list.map(i=>`<tr data-id=\"${esc(i.id)}\"><td>${i.label} <b>${esc(i.name)}</b>${i.override?`<div class=\"small\"><span class=\"badge b-yellow\">Dialihkan</span> ke <b>${esc(i.override.title||i.override.id)}</b> <span class=\"faint\">oleh ${esc(i.override.by||\"\")}</span></div>`:\"\"}</td><td class=\"small\">${esc(i.group)}</td><td class=\"small\" data-hs><span class=\"faint\">belum dicek</span></td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-set>Ganti</button>${i.override?' <button class=\"btn btn-s\" data-reset>Bawaan</button>':\"\"}${i.kind===\"ds\"?' <button class=\"btn btn-s\" data-base title=\"Simpan daftar kolom saat ini sebagai patokan\">Patokan</button>':\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div></div>`;\n  $(\"#dg\").onchange=e=>location.hash=\"#database\"+(e.target.value?\"?g=\"+encodeURIComponent(e.target.value):\"\");\n  $(\"#dcheck\").onclick=async e=>{busy(e.target,!0,\"Mengecek\u2026\");const ids=list.map(i=>i.id);for(let s=0;s<ids.length;s+=8){const part=ids.slice(s,s+8);const res=await KP(\"db/check\",{ids:part}).catch(x=>({results:part.map(id=>({id,ok:!1,msg:x.message}))}));for(const p of res.results){const c=$(`tr[data-id=\"${p.id}\"] [data-hs]`,el);c&&(c.innerHTML=p.ok?`${p.trashed?'<span class=\"badge b-red\">Ada di Trash</span>':p.missing.length?`<span class=\"badge b-yellow\">Kolom hilang: ${esc(p.missing.join(\", \"))}</span>`:'<span class=\"badge b-green\">\u2713 Sehat</span>'} <span class=\"faint\">${esc(p.title)}${p.count?` \u00b7 ${p.count} kolom`:\"\"}</span>${p.url?` <a href=\"${esc(p.url)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}`:`<span class=\"badge b-red\">\u2715 ${esc(p.msg)}</span>`)}}busy(e.target,!1)};\n  $$(\"[data-set]\",el).forEach(b=>b.onclick=()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id),m=modal(`Ganti ${it.kind===\"ds\"?\"database\":\"halaman\"} \u00b7 ${esc(it.name)}`,`<form id=\"sf\">${help(`Tempel link ${it.kind===\"ds\"?\"database\":\"halaman\"} Notion yang baru. Semua fitur yang tadinya memakai <b>${esc(it.name)}</b> akan memakai yang baru. Pengaturan lama otomatis dicadangkan.`)}<label class=\"f\">Link Notion baru</label><input class=\"inp\" name=\"link\" required placeholder=\"https://www.notion.so/...\"><div id=\"sw\"></div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Ganti</button></div></form>`);let force=!1;\n   $(\"#sf\",m).onsubmit=async e=>{e.preventDefault();const bb=$(\".btn-p\",e.target);busy(bb,!0,\"Memeriksa\u2026\");try{const r=await KP(\"db/set\",{id:it.id,link:e.target.elements.link.value,force});if(r.needConfirm){force=!0;$(\"#sw\",m).innerHTML=`<div class=\"warn\">\u26a0\ufe0f Database <b>${esc(r.title)}</b> tidak punya kolom: <b>${esc(r.missing.join(\", \"))}</b>. Fitur yang memakai kolom itu bisa error. Tambahkan dulu kolomnya di Notion, atau klik <b>Tetap ganti</b> kalau yakin.</div>`;busy(bb,!1);bb.textContent=\"Tetap ganti\";return}closeModal();toast(`Dialihkan ke \"${r.title}\" \u2713`);route()}catch(x){busy(bb,!1);toast(x.message,1)}}});\n  $$(\"[data-reset]\",el).forEach(b=>b.onclick=async()=>{const it=all.find(i=>i.id===b.closest(\"tr\").dataset.id);if(!confirm(`Kembalikan \"${it.name}\" ke database bawaan?`))return;busy(b,!0);try{await KP(\"db/reset\",{id:it.id});toast(\"Dikembalikan ke bawaan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n  $$(\"[data-base]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0);try{const r=await KP(\"db/baseline\",{id:b.closest(\"tr\").dataset.id});toast(`Patokan disimpan: ${r.count} kolom \u2713`)}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.cadangan=async el=>{\n  const e=await K(\"backup\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcbe Cadangan otomatis</h3><button class=\"btn btn-s\" id=\"snap\">\uff0b Buat cadangan sekarang</button></div>${help(\"Setiap kali pengaturan diubah, kondisi sebelumnya otomatis disimpan di sini (15 terakhir). Klik <b>Pulihkan</b> untuk kembali ke kondisi itu.\")}\n  ${e.snaps.length?`<table class=\"t\"><tbody>${e.snaps.map(s=>`<tr><td class=\"small\" style=\"white-space:nowrap\">${esc(fmt(s.at))}</td><td class=\"small\"><b>${esc(s.why||\"\")}</b><div class=\"faint\">oleh ${esc(s.by||\"\")}</div></td><td><button class=\"btn btn-s\" data-rs=\"${esc(s.id)}\">Pulihkan</button></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty small\">Belum ada cadangan.</div>'}</div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udce6 Simpan ke file</h3></div>${help(\"Unduh semua pengaturan website ke satu file, lalu simpan di Google Drive. Kalau perlu, unggah lagi di sini untuk memulihkan. Isi database Notion tidak ikut, hanya pengaturan. PIN admin tidak ikut.\")}\n  <button class=\"btn btn-p\" id=\"exp\">\u2b07\ufe0f Unduh file pengaturan</button><hr style=\"border:0;border-top:1px solid var(--line);margin:16px 0\"><label class=\"f\">Pulihkan dari file</label><input type=\"file\" id=\"file\" accept=\".json,application/json\"><div class=\"small muted\" style=\"margin-top:8px\">Yang tersimpan: ${e.keys.map(k=>esc(KEYNAME[k]||k)).join(\", \")}</div></div></div>`;\n  const restore=async body=>{if(!confirm(\"Pulihkan pengaturan? Pengaturan sekarang akan dicadangkan dulu.\"))return;try{await KP(\"backup/restore\",body);DIVS=null;toast(\"Pengaturan dipulihkan \u2713\");route()}catch(x){toast(x.message,1)}};\n  $$(\"[data-rs]\",el).forEach(b=>b.onclick=()=>restore({snapId:b.dataset.rs}));\n  $(\"#snap\").onclick=async ev=>{busy(ev.target,!0);try{await KP(\"backup/snap\",{why:\"Cadangan manual\"});toast(\"Cadangan dibuat \u2713\");route()}catch(x){busy(ev.target,!1);toast(x.message,1)}};\n  $(\"#exp\").onclick=async ev=>{busy(ev.target,!0,\"Menyiapkan\u2026\");try{const d=await K(\"backup/export\"),bl=new Blob([JSON.stringify(d,null,2)],{type:\"application/json\"}),a=document.createElement(\"a\");a.href=URL.createObjectURL(bl);a.download=`pengaturan-website-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}catch(x){toast(x.message,1)}busy(ev.target,!1)};\n  $(\"#file\").onchange=async ev=>{const f=ev.target.files[0];if(!f)return;let d;try{d=JSON.parse(await f.text())}catch{return toast(\"File tidak bisa dibaca. Pastikan ini file pengaturan dari website.\",1)}await restore({file:d});ev.target.value=\"\"};\n};\n/* ---------- TAHAP 2 ---------- */\nPAGES.pengguna=async(el,q)=>{\n  const d=await api(\"users\"),f=q.get(\"f\")||\"aktif\",s=(q.get(\"s\")||\"\").toLowerCase();\n  let list=d.members.filter(m=>f===\"semua\"||(f===\"aktif\"?m.active:!m.active)).filter(m=>!s||(m.name+\" \"+m.email+\" \"+m.divisi+\" \"+m.level).toLowerCase().includes(s));\n  list.sort((a,b)=>String(a.divisi).localeCompare(String(b.divisi))||String(a.name).localeCompare(String(b.name)));\n  const cnt=k=>d.members.filter(m=>k===\"semua\"||(k===\"aktif\"?m.active:!m.active)).length;\n  el.innerHTML=`<div class=\"card\">${help(\"Data ini langsung tersimpan di database Notion <b>Akses Website</b>. Anggota yang <b>nonaktif</b> tidak bisa masuk website, tapi datanya tetap ada. Orang baru masuk memakai akun Google dengan email yang didaftarkan di sini.\")}\n  <div class=\"row\" style=\"margin-bottom:10px\"><select class=\"inp\" id=\"uf\" style=\"max-width:200px\">${[[\"aktif\",\"Aktif\"],[\"nonaktif\",\"Nonaktif\"],[\"semua\",\"Semua\"]].map(([k,t])=>`<option value=\"${k}\" ${k===f?\"selected\":\"\"}>${t} (${cnt(k)})</option>`).join(\"\")}</select><input class=\"inp\" id=\"us\" placeholder=\"Cari nama, email, divisi\u2026\" value=\"${esc(s)}\"><button class=\"btn btn-p\" id=\"uadd\" style=\"flex:0;white-space:nowrap\">\uff0b Tambah anggota</button></div>\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Nama</th><th>Level</th><th>Divisi</th><th>Status</th><th></th></tr></thead><tbody>\n  ${list.map(m=>`<tr><td><b>${esc(m.name)}</b><div class=\"small muted\">${esc(m.email)}</div>${m.jabatan?`<div class=\"small faint\">${esc(m.jabatan)}</div>`:\"\"}</td><td>${esc(m.level)}${(m.roles||[]).length?`<div class=\"small faint\">${esc(m.roles.join(\", \"))}</div>`:\"\"}</td><td class=\"small\">${esc(m.divisi)}</td><td>${m.active?'<span class=\"badge b-green\">Aktif</span>':'<span class=\"badge b-gray\">Nonaktif</span>'}</td><td style=\"white-space:nowrap\"><button class=\"btn btn-s\" data-ed=\"${esc(m.id)}\">Ubah</button> <button class=\"btn btn-s\" data-tg=\"${esc(m.id)}\">${m.active?\"Nonaktifkan\":\"Aktifkan\"}</button></td></tr>`).join(\"\")||'<tr><td colspan=\"5\" class=\"empty\">Tidak ada anggota.</td></tr>'}\n  </tbody></table></div></div>`;\n  const go=()=>location.hash=\"#pengguna?f=\"+$(\"#uf\").value+($(\"#us\").value?\"&s=\"+encodeURIComponent($(\"#us\").value):\"\");\n  $(\"#uf\").onchange=go;let t;$(\"#us\").oninput=()=>{clearTimeout(t);t=setTimeout(go,500)};\n  const opts=(arr,v)=>`<option value=\"\">\u2014</option>`+[...new Set([...arr,...(v&&!arr.includes(v)?[v]:[])])].map(x=>`<option ${x===v?\"selected\":\"\"}>${esc(x)}</option>`).join(\"\");\n  const form=m=>{m=m||{active:!0,level:\"Staff\"};const md=modal(m.id?\"Ubah anggota\":\"Tambah anggota\",`<form id=\"uform\">\n   <label class=\"f\">Nama lengkap *</label><input class=\"inp\" name=\"Nama\" required value=\"${esc(m.name||\"\")}\">\n   <label class=\"f\">Email Google (untuk masuk website) *</label><input class=\"inp\" name=\"Email\" type=\"email\" required value=\"${esc(m.email||\"\")}\">\n   <div class=\"row\"><div><label class=\"f\">Level</label><select class=\"inp\" name=\"Level\">${opts(d.levels,m.level)}</select></div><div><label class=\"f\">Divisi</label><select class=\"inp\" name=\"Divisi\">${opts(d.divisions,m.divisi)}</select></div></div>\n   <label class=\"f\">Peran khusus</label><div class=\"row\" style=\"gap:14px\">${d.roles.map(r=>`<label class=\"small\" style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-role value=\"${esc(r)}\" ${(m.roles||[]).includes(r)?\"checked\":\"\"}> ${esc(r)}</label>`).join(\"\")||'<span class=\"small muted\">Tidak ada pilihan</span>'}</div>\n   <div class=\"row\"><div><label class=\"f\">Jabatan</label><input class=\"inp\" name=\"Jabatan\" value=\"${esc(m.jabatan||\"\")}\"></div><div><label class=\"f\">WhatsApp</label><input class=\"inp\" name=\"WhatsApp\" value=\"${esc(m.wa||\"\")}\"></div></div>\n   <label class=\"f\">Email akun Notion (kalau berbeda)</label><input class=\"inp\" name=\"Email Notion\" type=\"email\" value=\"${esc(m.notionEmail||\"\")}\">\n   <label class=\"f\">Jobdesk</label><textarea name=\"Jobdesk\" rows=\"2\">${esc(m.jobdesk||\"\")}</textarea>\n   <label class=\"small\" style=\"display:block;margin-top:10px\"><input type=\"checkbox\" class=\"sw\" name=\"Aktif\" ${m.active?\"checked\":\"\"}> Aktif (boleh masuk website)</label>\n   <div class=\"acts\"><button type=\"button\" class=\"btn\" data-close>Batal</button><button class=\"btn btn-p\">Simpan</button></div></form>`);\n   $(\"#uform\",md).onsubmit=async e=>{e.preventDefault();const fm=e.target,v={};for(const k of[\"Nama\",\"Email\",\"Level\",\"Divisi\",\"Jabatan\",\"WhatsApp\",\"Email Notion\",\"Jobdesk\"])v[k]=fm.elements[k].value;v[\"Peran Khusus\"]=$$(\"[data-role]:checked\",fm).map(x=>x.value);v.Aktif=fm.elements.Aktif.checked;const b=$(\".btn-p\",fm);busy(b,!0);try{m.id?await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:v}}):await api(\"users\",{method:\"POST\",body:{values:v}});closeModal();toast(\"Data anggota disimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}}};\n  $(\"#uadd\").onclick=()=>form();\n  $$(\"[data-ed]\",el).forEach(b=>b.onclick=()=>form(d.members.find(m=>m.id===b.dataset.ed)));\n  $$(\"[data-tg]\",el).forEach(b=>b.onclick=async()=>{const m=d.members.find(x=>x.id===b.dataset.tg);if(!confirm(`${m.active?\"Nonaktifkan\":\"Aktifkan\"} ${m.name}?`))return;busy(b,!0);try{await api(\"users/\"+m.id,{method:\"PATCH\",body:{values:{Aktif:!m.active}}});toast(\"Tersimpan \u2713\");route()}catch(x){busy(b,!1);toast(x.message,1)}});\n};\nconst AK_CAT=[[\"Utama\",[[\"kerja\",\"Lembar Kerja Saya\"],[\"monitoring\",\"Monitoring Divisi\"],[\"struktur\",\"Struktur Komunitas (lihat)\"],[\"leaderboard\",\"Rapot & Apresiasi\"],[\"ringkasan\",\"Ringkasan Bulanan\"]]],[\"Divisi\",[[\"divisi\",\"Halaman divisi\"]]],[\"Data divisi (menu di dalam halaman divisi)\",[[\"divisi:todo\",\"To Do lama (dipindah ke Lembar Kerja)\"],[\"divisi:lintas\",\"Tugas lintas divisi\"],[\"divisi:konten\",\"Social Media Content (Media)\"],[\"divisi:db\",\"Jobdesk, Report & database divisi\"],[\"divisi:checkin\",\"Check-in tim\"],[\"divisi:notulensi\",\"Notulensi\"],[\"divisi:weekly\",\"Laporan Mingguan\"],[\"divisi:bulanan\",\"Laporan Bulanan\"],[\"divisi:berita\",\"Berita Acara\"],[\"divisi:agenda\",\"Kalender divisi\"],[\"divisi:files\",\"Google Drive divisi\"],[\"divisi:sop\",\"SOP divisi\"],[\"divisi:link\",\"Link Penting\"],[\"divisi:kegiatan\",\"Lembar kerja kegiatan\"],[\"divisi:page\",\"Halaman Notion divisi\"]]],[\"Kegiatan & Keuangan\",[[\"kegiatan\",\"Kegiatan\"],[\"keuangan\",\"Keuangan\"],[\"volunteer\",\"Proyek Relawan (menu pengurus)\"],[\"v\",\"Ruang Relawan\"],[\"proyek\",\"Proyek (internal, relawan, program)\"],[\"akun\",\"Request Akun\"],[\"repliz\",\"Repliz \u00b7 Media Sosial\"]]],[\"Administrasi\",[[\"pengajuan\",\"Pengajuan\"],[\"rapat\",\"Rapat & Agenda\"],[\"laporan\",\"Laporan\"],[\"landing-admin\",\"Kelola Landing Page\"]]],[\"Data & File\",[[\"data\",\"Pusat Data\"],[\"db\",\"Tabel database Notion\"],[\"page\",\"Halaman Notion\"],[\"sop\",\"SOP & Panduan\"],[\"workspace\",\"Google Drive\"]]],[\"Bantuan\",[[\"panduan\",\"Panduan website\"],[\"feedback\",\"Feedback Website\"]]]];\nconst AK_ROLES=[[\"PIC\",\"PIC Divisi\"],[\"Staff\",\"Staff Divisi\"],[\"Volunteer\",\"Volunteer\"],[\"Pembina\",\"Pembina\"],[\"Bendahara\",\"Bendahara\"]];\nconst AK_DEF={PIC:[\"leaderboard\"],Staff:[\"leaderboard\"],Volunteer:[\"leaderboard\",\"monitoring\",\"struktur\",\"ringkasan\",\"divisi\",\"kajian\",\"kegiatan\",\"keuangan\",\"pengajuan\",\"rapat\",\"laporan\",\"data\",\"db\",\"page\",\"sop\",\"workspace\",\"landing-admin\"]};\nPAGES.akses=async el=>{\n  const a=await api(\"access\"),h=a.hide||{},hid=r=>[...(h[r]??AK_DEF[r]??[]),...(r===\"Staff\"&&(a.ver||0)<33?[\"volunteer\",\"v\"]:[])];\n  el.innerHTML=`<div class=\"card\">${help(\"Centang = menu tampil & bisa dibuka oleh peran itu. Koordinator selalu bisa membuka semua menu. Pengecualian <b>per orang</b> tetap diatur dari dashboard (menu Hak Akses Menu \u2192 per orang). Perubahan berlaku saat anggota memuat ulang website.\")}\n  <div class=\"scroll\"><table class=\"t\"><thead><tr><th>Menu</th>${AK_ROLES.map(([,t])=>`<th style=\"text-align:center\">${t}</th>`).join(\"\")}</tr></thead><tbody>\n  ${AK_CAT.map(([c,items])=>`<tr><td colspan=\"${AK_ROLES.length+1}\" class=\"small muted\" style=\"padding-top:14px\"><b>${esc(c)}</b></td></tr>`+items.map(([k,t])=>`<tr><td>${esc(t)}</td>${AK_ROLES.map(([r])=>`<td style=\"text-align:center\"><input type=\"checkbox\" class=\"sw\" data-r=\"${r}\" data-k=\"${esc(k)}\" ${hid(r).includes(k)?\"\":\"checked\"}></td>`).join(\"\")}</tr>`).join(\"\")).join(\"\")}\n  <tr><td class=\"small muted\">Hak Akses \u00b7 Lihat sebagai \u00b7 Statistik \u00b7 Pengaturan \u00b7 Riwayat Aktivitas</td>${AK_ROLES.map(()=>'<td style=\"text-align:center\" class=\"small faint\">Khusus Koordinator</td>').join(\"\")}</tr>\n  </tbody></table></div><div class=\"acts\"><button class=\"btn\" id=\"akdef\">Kembalikan bawaan</button><button class=\"btn btn-p\" id=\"aksave\">Simpan hak akses</button></div></div>`;\n  const save=async hide=>{await api(\"access\",{method:\"PUT\",body:{hide}});toast(\"Hak akses disimpan \u2713\")};\n  $(\"#aksave\").onclick=async e=>{const hide={};for(const[r]of AK_ROLES)hide[r]=$$(`input[data-r=\"${r}\"]`,el).filter(i=>!i.checked).map(i=>i.dataset.k);busy(e.target,!0);try{await save(hide)}catch(x){toast(x.message,1)}busy(e.target,!1)};\n  $(\"#akdef\").onclick=async e=>{if(!confirm(\"Kembalikan hak akses semua peran ke bawaan?\"))return;busy(e.target,!0);try{await save({Volunteer:AK_DEF.Volunteer});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\nPAGES.divisi=async el=>{\n  DIVS=null;const items=await divs();\n  el.innerHTML=`<div class=\"card\">${help(\"Kosongkan kolom untuk memakai bawaan. Mengganti <b>nama tampilan</b> tidak mengubah pilihan <b>Divisi</b> di Notion \u2014 data lama tetap terbaca. Folder Drive harus link <code>https://drive.google.com/\u2026</code>. Menambah divisi baru masih perlu bantuan Claude (struktur databasenya berbeda-beda).\")}\n  <form id=\"dvf\"><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Divisi</th><th>Nama tampilan</th><th style=\"width:80px\">Ikon</th><th>Folder Google Drive</th></tr></thead><tbody>\n  ${items.map(d=>`<tr data-k=\"${esc(d.key)}\"><td>${esc(d.base.icon)} <b>${esc(d.base.name)}</b><div class=\"small faint\">${esc(d.key)}</div></td><td><input class=\"inp\" data-n maxlength=\"60\" placeholder=\"${esc(d.base.name)}\" value=\"${esc(d.over.name||\"\")}\"></td><td><input class=\"inp\" data-i maxlength=\"8\" placeholder=\"${esc(d.base.icon)}\" value=\"${esc(d.over.icon||\"\")}\"></td><td><input class=\"inp\" data-d placeholder=\"${esc(d.base.drive||\"\")}\" value=\"${esc(d.over.drive||\"\")}\">${d.base.drive?`<a class=\"small\" href=\"${esc(d.over.drive||d.base.drive)}\" target=\"_blank\" rel=\"noopener\">buka \u2197</a>`:\"\"}</td></tr>`).join(\"\")}\n  </tbody></table></div><div class=\"acts\"><button class=\"btn btn-p\">Simpan divisi</button></div></form></div>`;\n  $(\"#dvf\").onsubmit=async e=>{e.preventDefault();const it={};$$(\"tr[data-k]\",e.target).forEach(r=>{const o={name:$(\"[data-n]\",r).value.trim(),icon:$(\"[data-i]\",r).value.trim(),drive:$(\"[data-d]\",r).value.trim()};if(o.drive&&!/^https:\\/\\/drive\\.google\\.com\\//.test(o.drive)){toast(\"Link Drive harus diawali https://drive.google.com/\",1);throw 0}(o.name||o.icon||o.drive)&&(it[r.dataset.k]=o)});const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"div\",{method:\"PUT\",body:{items:it}});DIVS=null;toast(\"Divisi disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nPAGES.landing=async el=>{\n  const d=await api(\"landing\"),c=d.cfg;\n  const prog=(p={})=>`<tr data-pr><td><input class=\"inp\" data-x=\"icon\" maxlength=\"8\" value=\"${esc(p.icon||\"\")}\" style=\"width:60px\"></td><td><input class=\"inp\" data-x=\"title\" value=\"${esc(p.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(p.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional) https://\u2026\" value=\"${esc(p.link||\"\")}\" style=\"margin-top:6px\"></td><td><select class=\"inp\" data-x=\"status\"><option value=\"berjalan\" ${p.status!==\"segera\"?\"selected\":\"\"}>Berjalan</option><option value=\"segera\" ${p.status===\"segera\"?\"selected\":\"\"}>Segera</option></select></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const news=(n={})=>`<tr data-nw><td><input class=\"inp\" data-x=\"date\" type=\"date\" value=\"${esc(n.date||\"\")}\"></td><td><input class=\"inp\" data-x=\"title\" placeholder=\"Judul\" value=\"${esc(n.title||\"\")}\"><textarea data-x=\"text\" rows=\"2\" style=\"margin-top:6px\">${esc(n.text||\"\")}</textarea><input class=\"inp\" data-x=\"link\" placeholder=\"Link (opsional)\" value=\"${esc(n.link||\"\")}\" style=\"margin-top:6px\"></td><td><button type=\"button\" class=\"btn btn-s\" data-del>\u2715</button></td></tr>`;\n  const SRC=[[\"events\",\"Otomatis: event terlaksana\"],[\"programs\",\"Otomatis: program berjalan\"],[\"pengurus\",\"Otomatis: pengurus & volunteer aktif\"],[\"members\",\"Otomatis: member (dari Sheet)\"],[\"videos\",\"Otomatis: video YouTube\"],[\"manual\",\"Angka manual\"]];\n  const SEC=[[\"pengurus\",\"Struktur pengurus\"],[\"jadwal\",\"Jadwal kegiatan\"],[\"kabar\",\"Kabar terbaru\"],[\"dokumentasi\",\"Foto dokumentasi\"],[\"video\",\"Video YouTube\"]];\n  el.innerHTML=`<form id=\"lf\">\n  <div class=\"card\">${help(`Perubahan langsung tampil di halaman depan setelah disimpan. Saat ini terbaca: <b>${d.photos}</b> foto, <b>${d.videos}</b> video, <b>${d.upcoming}</b> jadwal mendatang. <a href=\"/\" target=\"_blank\" rel=\"noopener\">Lihat landing page \u2197</a>`)}\n   <h3>\ud83e\uddb8 Bagian atas (hero)</h3>\n   <div class=\"row\"><div><label class=\"f\">Teks kecil di atas judul</label><input class=\"inp\" name=\"eyebrow\" value=\"${esc(c.hero.eyebrow)}\"></div><div><label class=\"f\">Judul</label><input class=\"inp\" name=\"title\" value=\"${esc(c.hero.title)}\"></div></div>\n   <label class=\"f\">Kata yang berganti-ganti (pisahkan koma)</label><input class=\"inp\" name=\"words\" value=\"${esc((c.hero.words||[]).join(\", \"))}\">\n   <label class=\"f\">Paragraf pembuka</label><textarea name=\"lead\" rows=\"3\">${esc(c.hero.lead)}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udd4c Tentang, visi & misi</h3>\n   <label class=\"f\">Tentang komunitas</label><textarea name=\"about\" rows=\"3\">${esc(c.about)}</textarea>\n   <label class=\"f\">Visi</label><input class=\"inp\" name=\"visi\" value=\"${esc(c.visi)}\">\n   <label class=\"f\">Misi (satu baris satu misi)</label><textarea name=\"misi\" rows=\"4\">${esc((c.misi||[]).join(\"\\n\"))}</textarea></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83c\udf93 Program</h3><button type=\"button\" class=\"btn btn-s\" id=\"addp\">\uff0b Program</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Ikon</th><th>Isi</th><th>Status</th><th></th></tr></thead><tbody id=\"pbody\">${(c.programs||[]).map(prog).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udd22 Angka statistik (4 kotak)</h3><div class=\"scroll\"><table class=\"t\"><thead><tr><th>Label</th><th>Sumber angka</th><th>Angka manual</th></tr></thead><tbody>${[0,1,2,3].map(i=>{const s=(c.stats||[])[i]||{};return`<tr data-st><td><input class=\"inp\" data-x=\"label\" value=\"${esc(s.label||\"\")}\"></td><td><select class=\"inp\" data-x=\"source\">${SRC.map(([k,t])=>`<option value=\"${k}\" ${s.source===k?\"selected\":\"\"}>${t}</option>`).join(\"\")}</select></td><td><input class=\"inp\" data-x=\"value\" value=\"${esc(s.value||\"\")}\" placeholder=\"hanya untuk Angka manual\"></td></tr>`}).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><div class=\"card-h\"><h3>\ud83d\udcf0 Kabar terbaru</h3><button type=\"button\" class=\"btn btn-s\" id=\"addn\">\uff0b Kabar</button></div><div class=\"scroll\"><table class=\"t\"><thead><tr><th style=\"width:150px\">Tanggal</th><th>Isi</th><th></th></tr></thead><tbody id=\"nbody\">${(c.news||[]).map(news).join(\"\")}</tbody></table></div></div>\n  <div class=\"card\"><h3>\ud83d\udcde Kontak & tautan</h3>\n   <div class=\"row\"><div><label class=\"f\">Nomor WhatsApp (angka saja, 62\u2026)</label><input class=\"inp\" name=\"wa\" value=\"${esc(c.contact.whatsapp||\"\")}\"></div><div><label class=\"f\">Tulisan nomor WhatsApp</label><input class=\"inp\" name=\"waL\" value=\"${esc(c.contact.whatsappLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link Instagram</label><input class=\"inp\" name=\"ig\" value=\"${esc(c.contact.instagram||\"\")}\"></div><div><label class=\"f\">Tulisan Instagram</label><input class=\"inp\" name=\"igL\" value=\"${esc(c.contact.instagramLabel||\"\")}\"></div></div>\n   <div class=\"row\"><div><label class=\"f\">Link TikTok</label><input class=\"inp\" name=\"tt\" value=\"${esc(c.contact.tiktok||\"\")}\"></div><div><label class=\"f\">Link Threads</label><input class=\"inp\" name=\"th\" value=\"${esc(c.contact.threads||\"\")}\"></div><div><label class=\"f\">Link Facebook</label><input class=\"inp\" name=\"fb\" value=\"${esc(c.contact.facebook||\"\")}\"></div></div>\n   <label class=\"f\">Link tombol \"Gabung\"</label><input class=\"inp\" name=\"join\" value=\"${esc(c.join||\"\")}\"></div>\n  <div class=\"card\"><h3>\ud83c\udfac Media & data member</h3>\n   <div class=\"row\"><div><label class=\"f\">Kanal YouTube (@nama atau link)</label><input class=\"inp\" name=\"youtube\" value=\"${esc(c.youtube||\"\")}\"></div><div style=\"max-width:160px\"><label class=\"f\">Jumlah video</label><input class=\"inp\" name=\"maxVideos\" type=\"number\" min=\"0\" max=\"12\" value=\"${esc(c.maxVideos??6)}\"></div></div>\n   <label class=\"f\">Foto tambahan (link/ID Google Drive, satu per baris)</label><textarea name=\"extraPhotos\" rows=\"3\">${esc((c.extraPhotos||[]).join(\"\\n\"))}</textarea>\n   <div class=\"row\"><div><label class=\"f\">Link Google Sheet data member</label><input class=\"inp\" name=\"memberSheet\" value=\"${esc(c.memberSheet||\"\")}\"></div><div><label class=\"f\">Link Google Form pendaftaran member</label><input class=\"inp\" name=\"memberForm\" value=\"${esc(c.memberForm||\"\")}\"></div></div>\n   <label class=\"f\">Catatan internal (tidak tampil di website)</label><textarea name=\"internalNote\" rows=\"2\">${esc(c.internalNote||\"\")}</textarea></div>\n  <div class=\"card\"><h3>\ud83d\udc41\ufe0f Bagian yang ditampilkan</h3><div class=\"row\" style=\"gap:16px\">${SEC.map(([k,t])=>`<label style=\"flex:0;white-space:nowrap\"><input type=\"checkbox\" class=\"sw\" data-sec=\"${k}\" ${c.sections?.[k]!==!1?\"checked\":\"\"}> ${t}</label>`).join(\"\")}</div></div>\n  <div class=\"card\" style=\"position:sticky;bottom:10px;display:flex;gap:8px;justify-content:flex-end;box-shadow:0 6px 20px rgba(0,0,0,.08)\"><button type=\"button\" class=\"btn\" id=\"lreset\">Kembalikan isi bawaan</button><button class=\"btn btn-p\">\ud83d\udcbe Simpan landing page</button></div>\n  </form>`;\n  const bindDel=()=>$$(\"[data-del]\",el).forEach(b=>b.onclick=()=>b.closest(\"tr\").remove());bindDel();\n  $(\"#addp\").onclick=()=>{$(\"#pbody\").insertAdjacentHTML(\"beforeend\",prog({status:\"berjalan\"}));bindDel()};\n  $(\"#addn\").onclick=()=>{$(\"#nbody\").insertAdjacentHTML(\"beforeend\",news({date:today()}));bindDel()};\n  const rows=(sel)=>$$(sel,el).map(r=>{const o={};$$(\"[data-x]\",r).forEach(i=>o[i.dataset.x]=i.value.trim());return o});\n  const send=async cfg=>{await api(\"landing\",{method:\"PUT\",body:{cfg}});toast(\"Landing page disimpan \u2713\")};\n  $(\"#lf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,lines=v=>v.split(\"\\n\").map(s=>s.trim()).filter(Boolean);\n   const cfg={...c,hero:{eyebrow:f.eyebrow.value,title:f.title.value,words:f.words.value.split(\",\").map(s=>s.trim()).filter(Boolean),lead:f.lead.value},about:f.about.value,visi:f.visi.value,misi:lines(f.misi.value),programs:rows(\"[data-pr]\").filter(p=>p.title),stats:rows(\"[data-st]\"),news:rows(\"[data-nw]\").filter(n=>n.title),\n    contact:{whatsapp:f.wa.value,whatsappLabel:f.waL.value,instagram:f.ig.value,instagramLabel:f.igL.value,tiktok:f.tt.value,threads:f.th.value,facebook:f.fb.value},join:f.join.value,youtube:f.youtube.value,maxVideos:Number(f.maxVideos.value)||0,extraPhotos:lines(f.extraPhotos.value),memberSheet:f.memberSheet.value,memberForm:f.memberForm.value,internalNote:f.internalNote.value,\n    sections:Object.fromEntries($$(\"[data-sec]\",el).map(i=>[i.dataset.sec,i.checked]))};\n   const b=$(\".btn-p\",e.target);busy(b,!0);try{await send(cfg)}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#lreset\").onclick=async e=>{if(!confirm(\"Kembalikan semua isi landing page ke bawaan? (Kondisi sekarang otomatis dicadangkan.)\"))return;busy(e.target,!0);try{await send({...d.defaults});route()}catch(x){busy(e.target,!1);toast(x.message,1)}};\n};\n/* ---------- TAHAP 3 ---------- */\nPAGES.sambutan=async(el,q)=>{\n  const d=await api(\"sambutan\"+(q&&q.get(\"fresh\")?\"?fresh=1\":\"\")),n=d.notion||{salam:\"\",visi:\"\",misi:[]};\n  const src0=d.src, vals=src0===\"admin\"?d:n;\n  el.innerHTML=`<form id=\"sf\"><div class=\"grid\">\n  <div class=\"card\"><h3>\u2699\ufe0f Pengaturan pop-up</h3><table class=\"t\"><tbody>\n   <tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" name=\"on\" ${d.on?\"checked\":\"\"}></td><td><b>Tampilkan pop-up</b><div class=\"small muted\">Muncul di Beranda dashboard untuk semua pengurus. Walau dimatikan, isinya tetap bisa dibaca lewat strip <b>\ud83c\udf19 Sambutan, Visi & Misi</b> di Beranda dan menu nama (kanan atas). Pengurus juga bisa mencentang <i>Jangan tampilkan lagi</i>; pop-up akan muncul lagi kalau isinya diubah.</div></td></tr>\n  </tbody></table>\n  <label class=\"f\">Kapan pop-up muncul</label><select class=\"inp\" name=\"freq\">\n   <option value=\"harian\" ${d.freq===\"harian\"?\"selected\":\"\"}>Sekali sehari \u2014 saat pertama membuka Beranda tiap hari</option>\n   <option value=\"sesi\" ${d.freq===\"sesi\"?\"selected\":\"\"}>Setiap kali membuka website (per sesi browser)</option>\n   <option value=\"sekali\" ${d.freq===\"sekali\"?\"selected\":\"\"}>Sekali saja \u2014 muncul lagi hanya kalau isinya diubah</option>\n  </select>\n  <label class=\"f\">Judul pop-up</label><input class=\"inp\" name=\"title\" maxlength=\"80\" value=\"${esc(d.title||\"\")}\" placeholder=\"Sambutan, Visi & Misi\"></div>\n  <div class=\"card\"><h3>\ud83d\udcdd Sumber teks</h3>\n   <label style=\"display:block;margin:6px 0\"><input type=\"radio\" name=\"src\" value=\"notion\" ${src0!==\"admin\"?\"checked\":\"\"}> <b>Ambil dari halaman Notion</b> <span class=\"small muted\">\u2014 ubah teksnya langsung di Notion</span></label>\n   <label style=\"display:block;margin:6px 0\"><input type=\"radio\" name=\"src\" value=\"admin\" ${src0===\"admin\"?\"checked\":\"\"}> <b>Tulis di sini</b> <span class=\"small muted\">\u2014 teks di bawah dipakai, halaman Notion diabaikan</span></label>\n   <div class=\"small\" style=\"margin-top:8px\"><a href=\"${esc(d.notionUrl)}\" target=\"_blank\" rel=\"noopener\">\ud83d\udcc4 Buka halaman Notion \"Sambutan, Visi & Misi\" \u2197</a> \u00b7 <a href=\"#sambutan?fresh=1\">\ud83d\udd04 Muat ulang dari Notion</a></div>\n   ${d.notionErr?`<div class=\"warn\" style=\"margin-top:8px\">\u26a0\ufe0f Halaman Notion tidak bisa dibaca: ${esc(d.notionErr)}</div>`:\"\"}\n  </div></div>\n  <div class=\"card\" style=\"margin-top:14px\"><h3>\u270d\ufe0f Isi</h3><div id=\"snote\" class=\"small muted\" style=\"margin-bottom:8px\"></div>\n   <label class=\"f\">Kata sambutan <span class=\"small muted\">(pisahkan paragraf dengan 1 baris kosong)</span></label><textarea class=\"inp\" name=\"salam\" rows=\"12\">${esc(vals.salam||\"\")}</textarea>\n   <label class=\"f\">Visi</label><textarea class=\"inp\" name=\"visi\" rows=\"2\">${esc(vals.visi||\"\")}</textarea>\n   <label class=\"f\">Misi <span class=\"small muted\">(satu misi per baris, tanpa nomor)</span></label><textarea class=\"inp\" name=\"misi\" rows=\"5\">${esc((vals.misi||[]).join(\"\\n\"))}</textarea>\n  </div>\n  <div class=\"acts\"><button type=\"button\" class=\"btn\" id=\"sprev\">\ud83d\udc40 Pratinjau</button><button class=\"btn btn-p\">Simpan</button></div></form>\n  ${d.at?`<p class=\"small faint\">Terakhir diubah ${esc(new Date(d.at).toLocaleString(\"id-ID\"))} oleh ${esc(d.by||\"-\")}</p>`:\"\"}`;\n  const f=$(\"#sf\"),tx=[\"salam\",\"visi\",\"misi\"].map(k=>f.elements[k]);\n  const sync=()=>{const ad=f.elements.src.value===\"admin\";tx.forEach(t=>{t.readOnly=!ad;t.style.background=ad?\"\":\"#f4f6f5\"});\n    if(!ad){f.elements.salam.value=n.salam||\"\";f.elements.visi.value=n.visi||\"\";f.elements.misi.value=(n.misi||[]).join(\"\\n\")}\n    $(\"#snote\").innerHTML=ad?\"Teks di bawah ini yang tampil di pop-up.\":\"Teks di bawah hanya tampilan dari Notion (tidak bisa diubah di sini). Untuk mengubah: buka halaman Notion, atau pilih <b>Tulis di sini</b>.\"};\n  $$(\"input[name=src]\",f).forEach(r=>r.onchange=sync);sync();\n  const body=()=>({on:f.elements.on.checked,freq:f.elements.freq.value,title:f.elements.title.value,src:f.elements.src.value,salam:f.elements.salam.value,visi:f.elements.visi.value,misi:f.elements.misi.value.split(\"\\n\")});\n  $(\"#sprev\").onclick=()=>{const b=body(),m=b.misi.map(s=>s.trim()).filter(Boolean),p=String(b.salam).split(/\\n{2,}/).filter(s=>s.trim()).map(s=>`<p>${esc(s).replace(/\\n/g,\"<br>\")}</p>`).join(\"\");\n    modal(\"\ud83d\udcdc \"+esc(b.title||\"Sambutan, Visi & Misi\"),`<div style=\"max-height:60vh;overflow:auto;line-height:1.6\">${p}${b.visi.trim()?`<div class=\"card\" style=\"background:#fff8e1\"><b>\ud83c\udf1f VISI</b><div style=\"font-size:17px;font-weight:700\">${esc(b.visi)}</div></div>`:\"\"}${m.length?`<div class=\"card\" style=\"background:#f3faf6\"><b>\ud83c\udfaf MISI</b><ol>${m.map(x=>`<li>${esc(x)}</li>`).join(\"\")}</ol></div>`:\"\"}</div><div class=\"acts\"><button class=\"btn\" data-close>Tutup</button></div>`)};\n  f.onsubmit=async e=>{e.preventDefault();const bt=$(\".btn-p\",f);busy(bt,!0);try{await api(\"sambutan\",{method:\"PUT\",body:body()});toast(\"Pop-up disimpan \u2713 Berlaku untuk semua pengurus.\");route()}catch(x){toast(x.message,!0)}finally{busy(bt,!1)}};\n};\nPAGES.otomatis=async el=>{\n  const d=await api(\"remind\"),c=d.cfg||{},on=k=>c[k]!==!1;\n  const sw=(k,t,desc)=>`<tr><td style=\"width:50px\"><input type=\"checkbox\" class=\"sw\" data-k=\"${k}\" ${on(k)?\"checked\":\"\"}></td><td><b>${t}</b><div class=\"small muted\">${desc}</div></td></tr>`;\n  el.innerHTML=`${d.google?\"\":`<div class=\"warn\">\u26a0\ufe0f Akun Google komunitas belum terhubung, jadi email belum bisa terkirim (notifikasi di website tetap jalan). Hubungkan dari dashboard \u2192 Pengaturan.</div>`}\n  <form id=\"of\"><div class=\"grid\">\n  <div class=\"card\"><h3>\ud83d\udce7 Email otomatis harian</h3><table class=\"t\"><tbody>\n   ${sw(\"daily\",\"Pengingat harian (pagi)\",\"Tugas & agenda hari ini, H-3, yang terlambat, pengajuan yang menunggu, laporan bulanan.\")}\n   ${sw(\"apresiasi\",\"Apresiasi anggota\",\"Ucapan apresiasi otomatis untuk anggota berprestasi.\")}\n   ${sw(\"puncak\",\"Pengingat puncak kerja\",\"Peringatan beban tugas menumpuk.\")}\n   ${sw(\"ringkasan\",\"Ringkasan email\",\"Ringkasan notifikasi untuk yang memilih mode harian.\")}\n  </tbody></table></div>\n  <div class=\"card\"><h3>\u23f3 Pengingat deadline</h3><table class=\"t\"><tbody>\n   ${sw(\"h7\",\"H-7\",\"Email + notifikasi 7 hari sebelum deadline.\")}\n   ${sw(\"h2\",\"H-2\",\"Email + notifikasi 2 hari sebelum deadline.\")}\n   ${sw(\"h6\",\"6 jam sebelum deadline\",\"Hanya untuk tugas yang deadline-nya ada jamnya. Perlu jadwal tiap jam di Cloudflare (lihat panduan).\")}\n  </tbody></table>${help(\"Hari-H dan H-3 sudah termasuk di <b>Pengingat harian</b>. Berlaku untuk To Do divisi, Checklist kegiatan, dan Task Board relawan. Setiap tugas hanya diingatkan sekali per tahap.\")}</div>\n  <div class=\"card\"><h3>\ud83d\udd58 Batas jam check-in</h3><div class=\"row\"><div><label class=\"f\">Check-in masuk paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkIn\" value=\"${esc(c.checkIn||d.base.checkIn)}\"></div><div><label class=\"f\">Check-out paling lambat</label><input class=\"inp\" type=\"time\" name=\"checkOut\" value=\"${esc(c.checkOut||d.base.checkOut)}\"></div></div><div class=\"small muted\" style=\"margin-top:6px\">Bawaan: ${esc(d.base.checkIn)} & ${esc(d.base.checkOut)} WIB. Lewat jam ini dianggap terlambat.</div></div>\n  <div class=\"card\"><h3>\ud83d\udd14 Mode notifikasi email</h3><select class=\"inp\" name=\"notif\">${d.notifModes.map(m=>`<option value=\"${m}\" ${m===d.notif?\"selected\":\"\"}>${{langsung:\"Langsung \u2014 email dikirim saat ada kejadian\",harian:\"Harian \u2014 dikumpulkan jadi 1 email ringkasan\",mati:\"Mati \u2014 hanya notifikasi di website\"}[m]||m}</option>`).join(\"\")}</select></div>\n  </div><div class=\"acts\"><button type=\"button\" class=\"btn\" data-t=\"daily\">\ud83d\udc40 Uji pengingat harian</button><button type=\"button\" class=\"btn\" data-t=\"deadline\">\ud83d\udc40 Uji H-7/H-2</button><button type=\"button\" class=\"btn\" data-t=\"hour\">\ud83d\udc40 Uji 6 jam</button><button class=\"btn btn-p\">Simpan pengaturan</button></div></form>\n  <div id=\"otest\"></div>`;\n  $(\"#of\").onsubmit=async e=>{e.preventDefault();const f=e.target,b={checkIn:f.elements.checkIn.value,checkOut:f.elements.checkOut.value,notif:f.elements.notif.value};$$(\"[data-k]\",f).forEach(i=>b[i.dataset.k]=i.checked);const bb=$(\".btn-p\",f);busy(bb,!0);try{await api(\"remind\",{method:\"PUT\",body:b});toast(\"Pengaturan otomatis disimpan \u2713\")}catch(x){toast(x.message,1)}busy(bb,!1)};\n  $$(\"[data-t]\",el).forEach(b=>b.onclick=async()=>{busy(b,!0,\"Menghitung\u2026\");try{const r=await api(\"remind/test\",{method:\"POST\",body:{kind:b.dataset.t}});$(\"#otest\").innerHTML=`<div class=\"card\"><h3>Hasil uji (tidak ada email yang dikirim)</h3>${r.skipped?`<p>${esc(r.skipped)}</p>`:`<p>Akan dikirim ke <b>${r.recipients}</b> orang${r.tasks!=null?` (${r.tasks} tugas)`:\"\"}.</p>${(r.preview||[]).length?`<table class=\"t\"><tbody>${r.preview.map(p=>`<tr><td class=\"small\">${esc(p.to)}</td><td class=\"small\">${esc(p.subject||(p.stage+\" \u00b7 \"+p.count+\" tugas\"))}</td></tr>`).join(\"\")}</tbody></table>`:\"\"}`}</div>`}catch(x){toast(x.message,1)}busy(b,!1)});\n};\nPAGES.log=async(el,q)=>{\n  const sub=q.get(\"v\")||\"admin\";\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px;flex-wrap:wrap\">${[[\"admin\",\"\ud83d\udd11 Log Pusat Kendali\"],[\"errors\",\"\u26a0\ufe0f Error website\"],[\"riwayat\",\"\ud83d\udd75\ufe0f Riwayat aktivitas anggota\"]].map(([k,t])=>`<a class=\"btn ${k===sub?\"btn-p\":\"\"}\" style=\"flex:0;white-space:nowrap;text-decoration:none\" href=\"#log?v=${k}\">${t}</a>`).join(\"\")}</div><div id=\"lg\">${sk(5)}</div>`;\n  const box=$(\"#lg\");\n  if(sub===\"riwayat\"){const r=await api(\"riwayat\");box.innerHTML=`<div class=\"card\">${r.msg?`<div class=\"warn\">${esc(r.msg)}</div>`:\"\"}${r.rows.length?`<table class=\"t\"><tbody>${r.rows.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td><b>${esc(x.title)}</b><div class=\"small faint\">${esc(x.info)}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada riwayat.</div>'}</div>`;return}\n  const d=await api(\"logs\");\n  if(sub===\"errors\"){box.innerHTML=`<div class=\"card\">${d.errors.length?`<table class=\"t\"><tbody>${d.errors.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at||x.t))}</td><td class=\"small\"><b>${esc(x.where||x.path||\"\")}</b><div>${esc(String(x.msg||x.message||\"\").slice(0,300))}</div></td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Tidak ada error tercatat \ud83c\udf89</div>'}</div>`;return}\n  box.innerHTML=`<div class=\"card\">${help(\"Semua tindakan di Pusat Kendali (masuk, PIN salah, simpan pengaturan) tercatat di sini beserta alamat IP-nya. 200 catatan terakhir.\")}${d.admin.length?`<table class=\"t\"><tbody>${d.admin.map(x=>`<tr><td class=\"small muted\" style=\"white-space:nowrap\">${esc(fmt(x.at))}</td><td>${x.act===\"PIN salah\"?'<span class=\"badge b-red\">PIN salah</span>':esc(x.act)}</td><td class=\"small faint\">${esc(x.ip)}</td></tr>`).join(\"\")}</tbody></table>`:'<div class=\"empty\">Belum ada catatan.</div>'}</div>`;\n};\nPAGES.statistik=async(el,q)=>{\n  const days=q.get(\"d\")||\"30\",s=await api(\"stats?days=\"+days),max=Math.max(1,...s.perDay.map(p=>p.n));\n  el.innerHTML=`<div class=\"row\" style=\"margin-bottom:12px\">${[\"7\",\"30\",\"90\"].map(d=>`<a class=\"btn ${d===days?\"btn-p\":\"\"}\" style=\"flex:0;text-decoration:none\" href=\"#statistik?d=${d}\">${d} hari</a>`).join(\"\")}<span class=\"small muted\">${esc(s.from)} s/d ${esc(s.to)}</span></div>\n  <div class=\"card\"><h3>\ud83d\udcca Kunjungan per hari</h3><div class=\"bar\">${s.perDay.map(p=>`<div title=\"${esc(p.d)}: ${p.n}\" style=\"height:${Math.round(p.n/max*100)}%\"></div>`).join(\"\")}</div><div class=\"small muted\" style=\"margin-top:6px\">Total ${s.perDay.reduce((a,p)=>a+p.n,0)} kunjungan halaman</div></div>\n  <div class=\"grid\"><div class=\"card\"><h3>\ud83e\udded Fitur paling sering dibuka</h3><table class=\"t\"><thead><tr><th>Fitur</th><th>Dibuka</th><th>Orang</th></tr></thead><tbody>${s.features.slice(0,25).map(f=>`<tr><td>${esc(f.key)}</td><td>${f.views}</td><td>${f.users}</td></tr>`).join(\"\")||'<tr><td colspan=\"3\" class=\"empty\">Belum ada data</td></tr>'}</tbody></table></div>\n  <div class=\"card\"><h3>\ud83d\udc65 Anggota</h3><div style=\"max-height:520px;overflow:auto\"><table class=\"t\"><thead><tr><th>Nama</th><th>Dibuka</th><th>Terakhir</th></tr></thead><tbody>${s.users.sort((a,b)=>b.views-a.views).map(u=>`<tr><td>${esc(u.name)}<div class=\"small faint\">${esc(u.level)} \u00b7 ${esc(u.divisi)}</div></td><td>${u.views}</td><td class=\"small\">${u.last?esc(u.last):'<span class=\"badge b-gray\">belum pernah</span>'}</td></tr>`).join(\"\")}</tbody></table></div></div></div>`;\n};\n/* ---------- MCFITUR-12: kode ID per board ---------- */\nconst ABN={pengguna:[\"42a66c0568f881bdbc99ed9ba504ec18\",\"Akses Website (Login)\"],akses:[\"42a66c0568f881bdbc99ed9ba504ec18\",\"Akses Website (Login)\"],divisi:[\"42a66c0568f881f78e13f72108714696\",\"Halaman Divisi (To Do/Jobdesk/Report)\"],landing:[\"42a66c0568f881ca944bf864dcddfc29\",\"Bahan Landing Page\"],sambutan:[\"42b66c0568f88146a6c4d30fe16b4cfd\",\"Sambutan, Visi & Misi\"],log:[\"42a66c0568f881c2a5e4cfd82a6b3f56\",\"Riwayat Aktivitas\"],menu:[\"42a66c0568f881b5aa57f7c38fbfcb10\",\"Peta Fitur\"],database:[\"42a66c0568f881b5aa57f7c38fbfcb10\",\"Peta Fitur (daftar database)\"],otomatis:[\"42a66c0568f881f78e13f72108714696\",\"To Do semua divisi\"]};\nfunction aslug(t){return String(t||\"\").split(/\\s[\u00b7|]\\s|\\s\u2014\\s/)[0].toLowerCase().normalize(\"NFKD\").replace(/[^a-z0-9& ]+/g,\" \").replace(/&/g,\" \").trim().split(/\\s+/).filter(w=>w&&!/^\\d+$/.test(w)).slice(0,5).join(\"-\").slice(0,32)||\"board\"}\nfunction abid(tab){try{const pg=$(\"#pg\");if(!pg)return;let nb=0;const base=\"MC-\"+(FID[tab]||\"X00\"),meta=TABS.flatMap(x=>x[1]).find(x=>x[0]===tab)||[\"\",\"\",\"\"],used={},nt=ABN[tab];\n pg.querySelectorAll(\".card\").forEach(el=>{if(el.parentElement.closest(\".card\"))return;const hd=el.querySelector(\":scope > .card-h\")||el.querySelector(\":scope > h3, :scope > h4\"),h=hd&&(hd.matches(\"h3,h4\")?hd:hd.querySelector(\"h3, h4\"));nb++;const title=h?h.textContent.trim():\"Bagian \"+nb;if(!title)return;let s=h?aslug(title):\"bagian-\"+nb;used[s]=(used[s]||0)+1;if(used[s]>1)s+=\"-\"+used[s];const id=base+\".\"+s;let rw=el.querySelector(\":scope > .bid-row\");if(rw&&rw.dataset.s===id)return;if(!rw){rw=document.createElement(\"div\");rw.className=\"bid-row\";hd?hd.after(rw):(el.prepend(rw),rw.style.margin=\"0 0 10px\")}rw.dataset.s=id;\n  const txt=\"[\"+id+\"] Admin \u00b7 \"+meta[2]+\" \u203a \"+title+\"\\nLink: \"+location.origin+\"/admin#\"+tab+(nt?\"\\nNotion (\"+nt[1]+\"): https://app.notion.com/p/\"+nt[0]:\"\");\n  rw.innerHTML=`<span class=\"bid\" role=\"button\" tabindex=\"0\" title=\"ID board \u2014 klik untuk menyalin ID + link\">\ud83d\udd17 <b>${esc(id.replace(/^MC-/,\"\"))}</b></span>${nt?`<a class=\"bid-n\" href=\"https://app.notion.com/p/${nt[0]}\" target=\"_blank\" rel=\"noopener\" title=\"Buka di Notion: ${esc(nt[1])}\">N</a>`:\"\"}`;\n  rw.querySelector(\".bid\").onclick=ev=>{ev.preventDefault();ev.stopPropagation();navigator.clipboard?navigator.clipboard.writeText(txt).then(()=>toast(\"ID board & link disalin \u2713\")).catch(()=>prompt(\"Salin teks ini:\",txt)):prompt(\"Salin teks ini:\",txt)}})}catch(e){console.warn(e)}}\nlet abidObs=null,abidT=0;\nfunction abidWatch(tab){abidObs&&abidObs.disconnect();const pg=$(\"#pg\");if(!pg)return;abidObs=new MutationObserver(ms=>{if(ms.every(m=>[...m.addedNodes,...m.removedNodes].every(n=>n.nodeType===1&&n.classList&&(n.classList.contains(\"bid-row\")||n.closest&&n.closest(\".bid-row\")))))return;clearTimeout(abidT);abidT=setTimeout(()=>abid(tab),200)});abidObs.observe(pg,{childList:!0,subtree:!0})}\nasync function bidCard(el){let st={on:!0};try{st=await K(\"bid\")}catch{}const ck=(id,v,t,s)=>`<label style=\"display:flex;gap:10px;align-items:flex-start;margin-top:10px\"><input type=\"checkbox\" id=\"${id}\" ${v?\"checked\":\"\"} style=\"margin-top:3px\"> <span><b>${t}</b><br><span class=\"small muted\">${s}</span></span></label>`;el.insertAdjacentHTML(\"afterbegin\",`<div class=\"card\" id=\"bidcard\"><div class=\"card-h\"><h3>\ud83d\udd17 Kode ID per board (dashboard)</h3></div>${help(\"Setiap board/kartu di dashboard (Leaderboard, Agenda terdekat, Tugas aktif saya, Laporan harian, board divisi di Lihat sebagai, dll.) diberi chip <b>\ud83d\udd17 kode</b> dan tombol <b>N</b> ke database Notion-nya. Klik chip untuk menyalin ID + link, lalu tempel saat meminta revisi. Ada <b>2 saklar terpisah</b>: satu untuk Koordinator & Super Admin, satu untuk member lain. Di halaman /admin ini chip selalu tampil.\")}${ck(\"bidon\",st.on!==!1,\"Tampilkan untuk Koordinator & Super Admin\",\"Koordinator, Super Admin, dan operator \u2014 termasuk saat memakai Lihat sebagai.\")}${ck(\"bidall\",st.all===!0,\"Tampilkan untuk semua member\",\"PIC, Staff, Pembina, dan Relawan (selain Koordinator & Super Admin).\")}<div class=\"small muted\" id=\"bidst\" style=\"margin-top:8px\">${st.at?\"Terakhir diubah \"+esc(fmt(st.at))+(st.by?\" oleh \"+esc(st.by):\"\"):\"\"}</div></div>`);\n const save=async(e,key,lbl)=>{const v=e.target.checked;try{const r=await KP(\"bid\",{[key]:v},\"PUT\");toast(lbl+(v?\" dinyalakan \u2713\":\" dimatikan \u2713\"));$(\"#bidst\").textContent=r.at?\"Terakhir diubah \"+fmt(r.at)+(r.by?\" oleh \"+r.by:\"\"):\"\"}catch(x){e.target.checked=!v;toast(x.message,!0)}};\n $(\"#bidon\").onchange=e=>save(e,\"on\",\"Kode board Koordinator & Super Admin\");$(\"#bidall\").onchange=e=>save(e,\"all\",\"Kode board semua member\")}\n{const _pm=PAGES.menu;PAGES.menu=async(el,q)=>{await _pm(el,q);await bidCard(el)}}\n\nPAGES.keamanan=async el=>{\n  const s=await api(\"session\"),st=await K(\"status\");\n  el.innerHTML=`<div class=\"grid\"><div class=\"card\"><h3>\ud83d\udd11 Ganti PIN admin</h3>${help(s.pinSource===\"env\"?\"Sekarang PIN diambil dari rahasia <code>ADMIN_PIN</code> di Cloudflare. Setelah diganti di sini, PIN baru yang berlaku.\":\"PIN sudah diganti dari halaman ini. Kalau lupa PIN: hapus kunci <code>admin_pin</code> di Cloudflare KV, maka PIN kembali ke rahasia <code>ADMIN_PIN</code>.\")}\n  <form id=\"pf\"><label class=\"f\">PIN lama</label><input class=\"inp\" type=\"password\" name=\"old\" required autocomplete=\"current-password\"><label class=\"f\">PIN baru (minimal 6 karakter)</label><input class=\"inp\" type=\"password\" name=\"pin\" minlength=\"6\" required autocomplete=\"new-password\"><label class=\"f\">Ulangi PIN baru</label><input class=\"inp\" type=\"password\" name=\"pin2\" minlength=\"6\" required autocomplete=\"new-password\"><div class=\"acts\"><button class=\"btn btn-p\">Ganti PIN</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udc64 Operator Pusat Kendali di dashboard</h3>${help(\"Selain lewat /admin dengan PIN, orang di daftar ini juga bisa membuka Pusat Kendali dari dalam dashboard (menu Administrasi \u2192 Pusat Kendali) memakai akun Google mereka. Boleh dikosongkan.\")}\n  <form id=\"of2\"><textarea name=\"emails\" rows=\"3\" placeholder=\"email1@gmail.com, email2@gmail.com\">${esc(st.ops.stored.join(\", \"))}</textarea>${st.ops.fromEnv.length?`<div class=\"small muted\">Dari pengaturan Cloudflare: ${esc(st.ops.fromEnv.join(\", \"))}</div>`:\"\"}<div class=\"acts\"><button class=\"btn btn-p\">Simpan operator</button></div></form></div>\n  <div class=\"card\"><h3>\ud83d\udee1\ufe0f Keamanan halaman ini</h3><ul class=\"small\" style=\"margin:0;padding-left:18px;line-height:1.8\"><li>Sesi login berlaku 8 jam, lalu harus memasukkan PIN lagi.</li><li>5\u00d7 PIN salah \u2192 dikunci 15 menit untuk perangkat itu.</li><li>Semua tindakan tercatat di <a href=\"#log\">Log Aktivitas</a>.</li><li>Jangan bagikan PIN lewat grup. Ganti PIN kalau ada pengurus yang keluar.</li></ul></div></div>`;\n  $(\"#pf\").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;if(f.pin.value!==f.pin2.value)return toast(\"PIN baru dan ulangannya tidak sama\",1);const b=$(\".btn-p\",e.target);busy(b,!0);try{await api(\"pin\",{method:\"PUT\",body:{old:f.old.value,pin:f.pin.value}});e.target.reset();toast(\"PIN berhasil diganti \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n  $(\"#of2\").onsubmit=async e=>{e.preventDefault();const b=$(\".btn-p\",e.target);busy(b,!0);try{await KP(\"ops\",{emails:e.target.elements.emails.value.split(/[\\s,;]+/).filter(Boolean)},\"PUT\");toast(\"Daftar operator disimpan \u2713\")}catch(x){toast(x.message,1)}busy(b,!1)};\n};\nboot();\n</script>\n</body>\n</html>\n";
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
  for (let h of mcTodoDivs())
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
