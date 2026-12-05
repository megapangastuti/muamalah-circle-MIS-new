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
export { Hc as default, dr as runReminders };
