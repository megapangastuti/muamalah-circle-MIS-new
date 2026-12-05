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
  "H4sIADnwEGsC/8S9WXrbSLYw+F6rgFG+MlCCSEqybCdlir8ml522M30tD1Uls6wgAYkQQQAJgFKqRK6iX3sn/dB76Q30FvoMEYEACEpy5v2/rnvTAoGY48SZ4gyO4/b2bu1ZHlh5kYWjwt4dJXFeWKOeI7yg5yej2TSICygVtH6bBdnNSRAFoyLJHOF675cKnbZarVrB/SiCsgPvs+iNHPuvIk1t13vcu50G3XgWRV6WzIqga9ueL/LxMBGZz+9HYjSGIsG19V6kCy/rid7eCYwxvnBEv2/bbisL0kiMAqd9uvZyz34yaF/AYPacW3vN7tprYpru2p79Ep+jAh/38PECH5/YT+Dxt1lC75/g+79u/7RrL9zTYOB6k17mDYXZ4Xxu96FH+DV13FaeRmHhtL/l6234EYUwho635bamInVgBMFpZ+C2LpMwdnCYRfI5TYPsUOSB43q/1Jo157EBM4AXu6NI5Ln1W2AFvxdB7OfWcZYl2e2Ct+ZI9OSqePt5r/1vJ06K8Hw+y8VFMJ8Gj+fjMBNzMSvG8yi5gNV127siv4lH1vksHhVhElufaN9uF+5teO44QWsaFOPEh9H8/fiT7T7q9fjh9ki0RlEgMsfdLbKb2ywoZllsiWsRFtZ5gY24i/MwFlF0Y5RdLKDVoHWeBfl4Pt/PW0WQQ2HXlfVlzd0oKKyiZ9vUdtELWnHyJQyu93PY3a6TB3kOYz0BEIKJtS6C4k0RTB17Ovp+BaVEbru0fOv3l/we+GEhiy9GohiN1VrGPbFuz+31wst7MAGo6sTuLgw/X1s7EgUO6dpxN2AKLzd3gm01g7yVtopxEDtJb+/nk19/aaUig92lx5z2Njy/cRLXdeVxinpq0rIF6CzHzrzbolt25KXdaOF6UYsG6eDhhII+nKQigIG5HlYL/xPsbXU6OED1CZ4mwU0OoBkDyMCfKxHNAmzoYaNc1OCDB0sAwuMP8bwijHRrwOKNA+EHWd69tf+x8f4QTtKmvfBGWeADQghFlHftXEyDjSQLL8LYXtBec5t57wFbvAsb8aiEjLU1J2zJLk+hR3y7sZ/bg17uevWiD4WLHsD7pr2i6Y1jLDPAEhp2ALaTbNoPW8PEv+nxL1gY/AVn5yoJfatTbe4wieEkFxufbtIAGwMsCGhD4GK3L/Mktj3ZWG1zuFFXnpVd6MjBp7zX2d3N19fdWz468kQGCDR2W6Rh214XXqgGDPAcym3rybMNq/Ny073liohOPmTJNAToAFgBwPwUTgPAHE7iPe90GIqLMJ4Fi2KcJddU4bfAsd8mcTDJQyuE2WUxDjHI0lkxy1vWhyALJ7mwLgXORcRWBCBpTaJwYh0mQwE/L8IWLOmqsa2tne50Ot5OZwv+24b/nnpPt34atMJ4FM38IHcKWCYBXblNs4gqs4i8n6qzGGaBmJQogKoXLdwIODvl2XNuA0S8XdXVXg+G1LdPguwqyKw88EV8YeXhcDZpWZ9m8cXFDF4OYZ9F1jzdrv0xyFPoFspRG0Xoiwmu2lCMBJAfwj2qO1iPp51Nl5f8MSxSjwjjpxAQRdyioa2ttbkJMQEa0GZMK7+5a2s36tmz4Q/QXbVxJwHs2jDIxASIhQdziMQE9mgq8tmExmrTSB4VrWTi6vMqa8s2AQN8CrJL4YfWJMhFJMYihmo83LzliwIIlZeryahZeflC4sC4jnbGgtDOs+BpiXcet4gRINQsaFBhBTWHgJoDhZfD1pVEuOpMfMJK8qtqChGvqCHeq24BiLeQMBER8UdmRtVh9DrAo34ML5DMO4+Afgc4q6zIv4bFGEnc2pqqIVFzAHuqJ3hD8wMqpKeneKcWoEwYzXEU4C/H9sMr3IIWsQK/AAbt2UUioIq9HgCuKADNS5zSEx7yVfQVEGYLUAvwDIfjMPKdEJBieQwQpEPgNqbJFXIiAZ43BIv+82C7+xRIiiun/7jondo/w2569qtgCP++Fxn8u5/iv++DEP79eRbTvxG+v5jB",
  "vydBCv/+Oing31+SK/j3KADEXE7+gAggIqNHQm6YrdjNsKdYIrcVBfFFMd7b7HgFQRzukhP2RRdI9adOp0v/v955Dv8ylIawQL84heYvkDfdVYf71hc3XTuGRQb21vamsGhjoEnjJIOB3gC/YnwsYKH+BSita+/noWj/DGciK+BYKgACyAsAwT8C5PTr8BK42xZsTngRIxkfJzNoamvDBzoHLU8BzyBbq14gcAEn+C4ZiSiQc7VDf+PNke3Fat0PcwQ70aNzPp8L3CAbmSH7Y2qv/zKbwonFFWpux/X+3sMt1mtWgvf6879tPwt2sOabk19ltZJ13ey43tsclio4F7Oo6NrDjYtM3Nge/lv+GsLBjvEnPdgekNX4IsAX/ITrGUXJNb7hJ2whCGJuAh6gDeBLqAn4a3vpLEsj+s1P8CaMJ/Qb/toesBH4A/7AJmhAEuJOSAr6rSTFgnm/Bcyp78SwJq0Yz1CvJxTb+TY/DfutURIl2QAwmZwjIb1QHc/YgEpc82vFxe+2HR/gZJ7DGc9FOPeB5hSzy1k4z2e+GM/hDGZwyOajZAqsfRG4CjO7fWB41WJ02w4Ug+c8n8MDsCtQfTgNi3pxWiwonQVXYR4Cjx8TsZnPsgtAAMDvX4zrVeT6Q6UiAdw+BxITielQFHPGS2V5YFSoBi6yK1Hz2cs8BXJAyAe+Cf8isB7fFgt77/EtQuDiZRsL7J1JwL0KEHCrtUDkQcYGSFwRAfZ6fDtxRCuYijBiPtzeexlaSCQ20rH6jJvkyl6GQr3A7kLuWZZQ3RuYNYRh3ZbMZUCo4/PHdwb+D1rjJC+whZKLsP0svALqkiQXAH5u3/47PVlH+NruNldJRnlZIwC2uhjXiuQpoHM/HwcB4mTd6gm/6DbWgSo58g44H7NOFMLnFXWQ8zQ7eAW/AV2oScBAV8zhP0kybc2o6r/gcUUplCx5ML/wk1lMi63/vr6+/tZqe6V0pQTFhYSPfyF4gKQ6Loo073fnCAVF0gWojLrzv86/td12yPBYlYxZ3nb7xjGkN137r7b3D0HqBxcBT1jjLDhnMPoX0uEFAJ6A4wGg/X0YCUAmVhZEPZhRAuQxyBjGgvmcAMddWN9mW5s/PX/ZFiZU/UKYxguVqFxDzSDcZoA1WmFOf6EhkECEJGAlTxJM0+Km339SOR7nAphmew+67Ww+lfD8ZDe/DpH5BBRWgKQAeAjQjZ2TJsXu8g9iouyuWmLGhbv0bQrIO/yuiqsSpJYAHAhFYyiqNBOWLWvBGQxk48yE+N+REMpXMNqC5CT9WraLA0zOLVgJm+UVuw8U3u3CP8wTgWQOBz72+zYv7hbwLgf8CjZQ9Q6NIOKvjvYqWBqlGtrwpmFg+FI2AKyNkFXOwyjIl9fhH7AOrVkWebFEL7Krl8NsT/UGn3VFKK9aJPSlPpRQJ8GZcJhrIkkEJp7lGMjF95go+HJ9Ohbddvsaxhi0sZkS4PUp+3bE2iHj3HXgzD3bsh8K7dUhAY86mgyT38sFqkEoo31FrBBSn29uW/8UCli7q4oDHd37hFKJBmvqsDp7C2AcsZco8ChlszQUY7tfJSFimszwkDy+PcxNqtPNnHuZIbljsAyMULurKZsa8+NbdXYXsJyzQsSaznBb4Wj8HTlvCYFE2fR8wtY5oIbaDACnY7sXgZMRmtEzqBaDP9N0ibjuKn5s+cQlxH7afXnU+uWh69ZRUh/JJkO4B6fJ7TIR7WtqCqtZ0zrASLtGZ3LjqMaq1e7+2PRpnpI4XBDzIEq4VmTiW/tb+/Tf3/KXg3UXYP9JieU374f3TQT1J4bs9Z1Q+e01UNNuuCCM/pvjanHxbkFM7YApj00TX0QbwwuQG4BkQq+vP71/1zt7CTXU/KkIcE5h38Z+gTLbcFSzBBkiPxRRcmFbIgvFBhUEES8DRm9vqYWNMbwcbyOAwhLCw8vhrCgSvcwhTGJjWACzRfzUKAJektuNxBDX5dOsmKXyCO+8bHPtvZdt",
  "6KihtyHuWbCQn+nfM5ij8P3jK1iTd2Fe4CI7ALbhCLh0wKm3gFLljvR6xXyufrVoLEDX7dNyaAMb5WRYfBCK9LKjnqsiuxb1j3lxEwUtYKuzc2BtAWuGvo8iBUi/LTVwr3AXesehh9v35ccLwJ1KfJcAx5LwfR3ZC/19eQ0mwY1P0hA1Cb8QnR3nI5EGNk3SAMG3zE24twKY7qAPxwkXBUSHFu+TKOHIg29hLoZR4PcedTxRgTDziOUpfbEQedErHFoLNV3AYAALB2CxkQLTJLIb1ICvLnSRRD5yegCkvsgmNjLofFwRgIEfew98DEkpyLNsPbMXZ27XMYe5WRlmbXLzObbx61ukVnzmrkO6vBBTMY+SiQDBBk5eBK3lobX0wp9l+OJSgAgj4vkk8YP55cyfRfMUiDJINyEwk1PgkOcwISgBZePkW6sP/06TDNhLb8wiwUlQOKcSdXsGSvcUmvMUv+UpXsurMlYec0xeSUE94hc8yR54VWrvST5kYADCfxtspUJA9vl3e/09sPgtEKb9BO+ZikSi2e1nSljf8n5y4cBpYcnLe2dINkK1yvwelvpnXB3gyGHzANJ/m4Ug4PWfWBXggff23t80QQdIP/OiXtgaA2+KTYEQMMpCEqa9pIfY3UAW45Bpc+ZErkQWZ3SP1zM6tNUT4j4SvWd44yP5XGGyuZKczgDAwzidgSjvI0MPUqdFwjs8x/BMVxvM6QdSkgQA9RdWGygmKXaXqDVw7tdSvtDLA3B4++e7WmAT2ImAXytaoRpE2sZwxIKMGwxbxislEUuZBH+8bKtmq9NSXNR9Y8eF1aTbAmyVAj8V39gWVQKUiCQoGAFiiKoTpbvVFcMWDSybjWgkGXetzZ0O/k8SudpuNMowOAf+cMfS7b1kbY4apJKZrDSMwrGlBCguBCsIWyzVP/P56YAvZa9QRpTNPL69UsqgoC/HxeC5oPW/0joG2eRZeZeLDAxVqE6uKnfNqjwAYYlckmYqKWd311jpMO/JDeat1NjG3C01WFwqhBxsRIvv8mOfq8o5thGdm7PkroxJzucNkqqVA6BE9t5BEM2mlvAFL79mkZ8oDGCuC0uWEsNdoWKOeNT5nGDcmyr12pWh9N19GGAjVsPmUSSdz6d9W/3YiJA/JSIGnVcP8bRfdqh1n8/c7lXDwa7JSM2bunf3RlVBOVjaCJSlZAPLi0ci6MMWA4s2IqvK8VVSpiTfjUhTCrgP65YLPxghV2Xgh3VRBA+ZWefFXXOSaoDVHWKBrtkrvrAtOqtpFBjtVQUy2EQlVBqgcR4GkY8sEwlEcCTr3INkB8pzKqkgElzqH5GrJl5ra48aaFffxsYlqiXMQt2qxaM36qBwqwsFrBagcDl/wEC5xgCPb2fAKyTqHJds9EepbteWAAt5MYPKxiPoia6lpcbcApnxveL2aUwDYI1d4w5Rs4X0FdiN8g2OE/iMgNX2aW8vVZg6h9W5xc/daIE6+rLOLI0S4bu3eFkHkgDt8ClNHdd5gLcreA0AS47YsbzAm/b2CilvOAwB9nq9VW+qDTiuetXG4chR27tXa2tXbG6BN/6n+aAnfxrXzTDgRG8tb/+PD/iqYcC5d+Wu6qcCde4tDe297K+rEBF0RkSH1vrOYWusJpt69EgNnhqRDZaVedl8vWwej8RTXA0tHt62+K6qI9lDnweyW/ZNqHxtbQb/LwkFvN18Bgs+683WbeM60CsrSUTDhfgmDXW3Xak5moHYRxOZLbRwr1aX+ge+v6YWCaHKLX/rht653y0W5Sm5QS2hVHyj+lqR8wCEY5xX2APWrlWYCr0YFXpS66ivKEYIRoCqRsChwZkM4TzS45nrBa2h/DiUX4b8OpSvQ/k65Ne5fJ3L1zm/nsnXM/l6xq9TcRH08b3Ssvy1ja/aj29/cfgrc6ghKxHxJoAagr/mHbjdBuzUoNq8vm7xbUIrTwiTt8YPUluq7uo6fqz/Iw3Abi8MRo7B8zIk1VOflNJy/N+H",
  "YjS5yJJZTOLw8GLDXhdde8R/7FKImwhtJMUbDCxN0esQNtwtXipd4m55myhOiwFjLwWkQ4DIADXYIOYW30MQYW1SnlRguPLZxKR3tNK3Z0gekoiFrgiFrtrA1tZwPKoRbk0PNuHBRusAEFGoaNvj28sQcALdmjI0ANgnZI2AgiZ8QdVNFsT9Cb5Xv4B6dBMQUP9z0/9eOPyE74B6AfUJUbu0vr4IsS+kSNBsBB/o8cxAR+u91zldYVBxpXYtjyB8rRAqURmOqAxH6OEIYzi4Ofx7be0UBBvgdWNaVCDbBWo5Gsi2uucxm9JaRVguIZerUeZNRSYuMpGOS/10Wi52oZZYyCV+2U4JoqVCGs3LADd935Rylfq9Vfu9rZnwuHerK3Xt8Sbb71Ed+LlV/tyGn9v24pRHO9jVlyh6SYHpCQpgAHMLz9rey3w2RSXT3ktkQSpzsEihhhrPHFDfTTeMozAOlqaG9VDlJNvhkyv7IASw1HBjC2fMuhfJdz8pV9Vg0IoEPqxi2ZU2i/VpTNSW+HYSj+qd0ztmnowtKpKLi/KSQK9ZuVz1Vppnz42hwbLR1hBEnQm9u2NVJKHQRfX1D4hzyaxoXCH5TV75q9mi+h81zeVkea5LnRlqYykHhlehX1792C/HQPPkMBLfmFGaBXuK8mWObLakpWTIUZRY3FXEEc5FVs7MOLaNs0uiXArfCpgrXZzJecUV9BFX0AdhLpphRTlgzJlHURnAXrk8shCav+H1Je5OeZEkIYfwTWUC8hwpzfTG710xKxCWqeyqKTm5F9EleZFhkbw1CqLIUDgkvb0ICEAH6IE0WIWzDbI4I3fSRI3p/BW++c6vzR1ar72gQVUXBQf3HXkJ8xJU7gsghcnGSGS+vcyAAOT5robFb7PbzVdPD59qQDQglLSIICO9FpGYokFieTRFdRjI6w/x54OG4g9XDWTncHvxbfbquPPqjuEcqc6axoPdfQeE9fCFIamOOJ9PJY9MHXwPfSD+/hBwFTW3kMPm0ubQtzb39ysjPphNgMfidUOb1IkIi+XBDpNkMsULgq7UGAwRMZbzSNFKKbiWr0iU5sfUP5dPiA0S42IehKn+XfOVVh1Y7iE8n1r/NtvotJX0jNX7Nu3Z8+OtBawQ79/m84XdBEosbaOBiOz5JSnB5Fd8hbXolblMyEfQNMOpsZ96muH0wsqz0fKsRITOEBYKnkCBYRmAlyA9qm5wFuezNE0y0lc2YDbzuzok+wvrk5imIayUpWAENxcvuFvWgbgI4UMYh7Dx8Y2whkD/gAgOERT80GKzn8e3AQ/e+vb7wXOrwokHvBD3bspBpUXT3MZApvUbbyYAsGjpCj6oGxoiGBpGK9Ojx5Fj3AQ+9h3FFooeWlID345scAEL4aGNsfY96rfQbBjWvy+55Pkc7VBPby+69ucCTgawSDD3LpxB2wNqKGFo+7izAO6/ax8EeHsj7IXXUGOC5tJmtZ9eHXO1d3CMRGa9xQLWibiBBga7dK7fggRbtNJZPnYaWpwmcVgkZH1jNIu7Ts2+15+toxBtB9EOFU1Y7S93Ngsy72wC62g2un+4xY2eyI/W22Q6g/ZFDq3WdUB4L4gdwhu37EfOqG/L0XTlA09Zd89V26iQmQQ3NIaYWA/ono12FqXEjLM5qM7mA1pViqm1BgsK8F2gJXO5B+qNsXv7cr10cVgmwPT5qzAWQKF/oPGZQGeHxs14qz5C46ewCp79Af77YooUgfvgrq6Av4iLIKjs0dODQ+7ri/qKHhFkKkIGyLrlfX8KZx62WcAu6DbhqF6Iy1lt/Eeb3OaH8usI7XLg7D2gTRBuRFFdjx1u7yN+wbkJOGnIHq6ATSSdUOwVUpISROCl2eoOQCcTYR7rLBfoKYfW25VBNjaWJ2l1xvIwn/z6Acp+gAM9421rArbGFq+TbAIUYRRUZy5XsmJjupCW+G8f0CzxQ/Y60vNJkmRAJwQc7w+omzH72ZH9SB4IDqouW1uOAxEX",
  "MxOsUjnZynK8kABQLoRsQp3n1dsvJnmQb+AlcJBXwGBns6PAKoOKhYBx7mNhe9FtHNlDWpIAyg1JPNq8vMsTx8qAUYy5bz376ScTpsoS5CpSOjbky9TlqHDY0lyqhaT6RepuEEMGbt66AHgqUIu2Xr1eisXVBqqgpE0YFNTSBbSFPz2qUhLivIVPSvUP9SsvtXiYt/LZsG/DP3x3sFe56YN5050A4tplhihvlXIuFiIkUDP4GimDPfm5tPgiIi9Yn8OKCAMqyUEA7U+8D28O8UeeRMDHeieFOD8v3QU+AJWECoa/ACooZnmQAbG+CiLTkP9zxWTmLxb8z1zhfBzgdSa9r35B6SqCFgxbKlxPKcioCgDkvha78RnIt24Ov2sTQ+QHSsZdK0NIKdQN43GQhcUusjUbfjBKMrJW7MZJXDMEQ1feDeK7DbutvZfDvfczOOORGFuHYTaKAlQK854dJlOizzeAByV3U9FS4HaUA4YpGtCnFKc48bKMuX485Y3zJIH9JmQFvFQOnHsGJ8IPyOUPRsfsHg4KkBn8lqjvq8KP+KWFOnANy230XG6z57K99zaIZiLDoVbXv00b0LR/UxHG5k6wSFsqf9LqTkGJqjEdelcYxnTIv+L+V+zp3kMZskN4tt3R5nRmk+ZKBSIbjbXCCS8ff6vdXx5C2xb262kW3VOCmLrZREmf3EmCAlUA5+coGiz3AwgyBwY6t6R1HPcHLzXYmMtYHysepQ2QjtPKAtXWNwCiukdXECQG4elTtgTDvUbHkVjZRHNpZcQ1N89uTYVW6R6lXSqZhiNAwEFdiqp+NWQpAKggy4IsBXQyukFxZEO9YsmqgnXFFQwrs+tOKcYMDc+U8q1GzQtzVauzeNlmMDTeIJyWaJNc+Xi3SHqGZcACJbzr5hQdGKlbVgWhA9ttJTHZZJIfGNpFMppzDaM/4fsO0ResZrtlMxrTPawdaTxpNvU70EEvA8HLe43/vMJ/RrEph52EBqVEQw26EBoLjBOAyJEoJru5GuQyrFwq8whLu7lQX9rCl1100UAD1AI5NWgRlVrG7VSBlqfOIxDrC2VyEpj1le8G2mf2QndR61VfxoboSVkuBmt5HVvANK+Q50PjIteY+O8mi4Dumr/ZyJfQEx5OySvoewNHxtJANoKUdDl6IwPfQpgHuBEgxsSmEK1mJkZSe9f1yG91GrSiEKhPdmM2ALwD8hXcAuqmylZibuYMtUt5axLGPuuOclJ5nUHDAy/uQTvkeJerpQoMOvvEPE4XWSr9ACz00pjOJmgthMD7ZDeI8uBWXUx5SZU98nG/c22hs91xXZ9YpQS2JaqxStQLnkrfZJKSHv70oiqTNIFC+OxWtNo+Th7gT2sVDR2dUaioae7MeUeLoOFoSBTsLnZFg+GwvDunACzqSk/w1beKM1L1OaRVd8uL4uqRVp3pgBMIOedhBFQZNbxJq6g2Vwqduevuxk4EZxXDdyhn4dD1GIZISaI4aLXre70tuvw1vIvJl5tmU3rhJdoLW5Kn/m89ez2IUWn/+eMb4FBSYHTigsZAd2+r5/8IrUB49jBcPBwRAnrSkhSPoNyXx0S6qwGY+waY004D3YHdRPAmtenQ7ts1Na7dNWHBOBW+cSr88lTouBALb3sHgJWUB3dYissjlGtrcYyeoC92I8QKINtigBSEdxNL9iL0g98vYH2A6UAQg7EBMvRWggOMBHhnCsqCpVba8NPG3dWKsr40bfZXtgYzBARRdwFoSVYIsOvKnu5svbKCevkQyT9q03GaK+uSOVubKK/Csk1C0NK5AwZ4ga4ciO3zFuqt4eURayAdnPM5VAPEDRsq7QV+J8T8uIUk+leQEzLgQedzxOJEtF3vYw8I0LYrL5FKHAXCDKCRCnrMJ+iIix6yUiIYB+HFuOj+1El/V8zaE7QWCUTBXkGM2m589rU1GZcoyICw4L8b6NBPnOl+h6HZYs5rGuQUIGhuNPX1vpYs+G8D70VZ2nhQs4qd",
  "5ptV/qElUOCrLXQ2yKeSzYIDnd3Ie5TO00UZLKPmpXK2ez/UwWT0tUjd8YT6GSDoOZFA5oS2tR4XCd4ScUPMp3CNwf707+Z/EA6Ig0ZWvlq6epqwIAVt2gByEkR3Ff0Nxopc065iHpwGtklZs2663ilgugHQEQ5RhUGrPIysJH9iUUkTDpIE0H2MzgTSU/qETucHkYlp7oRkZggH7XGLAnSdBL/1nPJ5Pu+465u714AOk+tWPsqSKPqUALHuABtIxEWRxo8Ov1leOVRmbYTEOMJ3kGiAmHwN/WJcK08LoguXAYROIy8Z9IrdGplC7eGjqM+E5wI9uJT0a7vdprJ+WNLCCD14L0L4Kxt4DO+82O3iDaldVUHJEoXvwPcvCZWbz6cjZNEO8EY3QCemWjv3DoDWvTaI+ixoMFd2+RXZl7KAF3vF6dYAyvWpJF87yNIT35ENGHcH8ttRqL6xBl69P0icxIspBAteS5MfERSVZSOSbLhrWeFD4qg1w/YnIhex+vZ7+Q0NyIuNPBiKC6E7+yVRg0A3AQCAcKI+fS+rjsVkg7ZDfTvMVLU0S24CXSfycezqUxD74hwwRDkcX6+HmMz02+NAvUVzvfA/egSZHsFEXIbYjD6PyrDPvGRQExVpYvT5a+SYq1kOTurXZbFPvLEwnzTJRWTrabBOXZb6V7kopBRXI831Xg7Vu99yJ1Gd4dWkfP25fF3qrdXyRbp1fSkkP50Ya6HmqzoPdYv6SkR++hrqWuUVBn9zqiC2dFT6R1lt3YJcQyHq8GUXOS4vYEc4NIBaZQ08NxyZS68Aa7P7FxoCzoPAR+s/1dB/IkfPAgAn0jA6Hb3lF05sbh4rh2WZ/zbPwLW4KXfsn7rZCMYA52NDoO7c7jv8PUyQ+6DHmY8TrGLUChdBsQVqatxheCGvf386PlJCi7oLKKoCWcsy7D1R3TYdwrSsSWDJm8xS9faky2N6jcM7QOFe4NNHxHx4xLzp6FXoqx/XwrlFX8JxMg0o7I7ENV0T73gKcLolCHn6HHSNI+EhbHcZwj3Y6y5tuKfhtWuArqdgrltC3+KUMKvi1QG3EgsOQkVJ1BTF53kUp50B4NHNAc4GCQ7Qy9a1yEhUiix2Mxyhj/RvAeBrhFaQLKpb9dXBq/1SDfDe1H80xenZ2tnCMD0AsZ8/Hb5OZhkAuLa9e7m5icHHcB8LK8UgXV14t1O+ywEhXdDLF8bLJEPHY/UTdcVTux5567jhCkOPr/Sxx5+14EW310EwoRhLUYI72hhuiT89MNqSu1tdxDOlA8sDHqzyPwyyxFT0asNJdlVSbPUU+MEw7nZ2EwCOsLjptl5IRzu2IzA0xZvwHrdo4Vk15aZioCzbxeCeGC4EBcSnB+iPvWkOYm8/x1ho09kT+DeczKYWwIwYw9LPokiMQ/g5hBcT+D1u4SGDMoWlqaRFxNrah5NnjVEtHMZhqzrMihtSmOa104/vLLpMebjOVStYme6j0sz4CYfk7mbql0CkQDY652bcymUQdhnmB4hGYZ712BPchP5qeqjW7gEkUFRuAlCLinhnAzmIvAYJGwVgj80XKGQ9vv0IPHOtRVNEw01vrP4MqzduCct6K/TrZNS0V3+j3Pu1SYj1aXYhcrxQ8YMJHmGgHuz3L5oEKYW+mc/be4dclZUDfjeQd3VdCpFPcp7/lrt4wMUAW2Pp+tJGZuO++Ww97xxJcfG9DFoFAE4RIvGWlsjLvdMqiQAbEelr3lWzk6Or7e/S/BACtZFKK4earNYFKgnMEcV5c/tnP7h9ZHD1gaN6Wdw6TZFji5SqtP6TuydtEMm90oqHYlqUh6A6bfjRvKd03v6y6mbifxB20bTD2r/AU6uB9wEbzOzsnrIDWbWtpJ75cai9Czyf7W+irUBojYJUDXUpKAatikICFwJOf6dy+qv3vQX5Di7Bbltx8X0gq73NGs4ugB7uaWubivL55XBv/xI5NUu1UN7wKqsgC/6ZWSnejgOm0D65hrq6",
  "dp12ap+Q6ZFnH1Q9GhhEKQrEk+qcmKTU92zFLLb3d5ZmcTADrETVyglg6LH2+yAorHVrFvvEqlmHBAd46VufxZPF0rUgD5ithvpPVm0DYcY+WfGH8arVB2S1Ux/0IVbZCGOrbVHtDWAVy+G/Y7GOCDWRbtyIvGn9n1SO4F0QU7KxK0HkcBlETIuicnxoPGStWX4yQc2ZRkd3AEfjoapR3FXEkgnxBodx2PuEoeziC2vJPGFFdTyZlow3V555MSQrgAoiPwNB4wS50BSkj6/CQW2aiSBcb8fQEqEfkLqDMHQou4bNZ6+8dxs5T05LCxqT9gyeQKNra6GyD9VOVOgHycYuGH0GjYxANAiyYt+/hF2MC+RhHXsYnCcYR8u3vRUWM/WWNbdUxjIF2hTGwa6eMLM37qroQ4i4rIunKxgVWnBsoYohNZghI7KMDKNhBHtL7AmFHJa8Sb3YlYhscqFAZ5v1uKXiXDa0SNy6NZ2R0TJW0WVVhGU/pPOrrw/voGB6Umh1QCF8/FmAQUh8Ze+0NNWt7VedFfN8F1xDS34gfHRYumOWsqOHzA7jhi6sglZQhg/9gVkxX98wCc1orZhKA/t15841QOOdU/sgiZNnvfvws1ehRQ+d3Ao4ZIrYOKnS4A/nAnDC8YnumJQ+z+9hQ++bE8e6WL1JhiXGXw222jyPcQudGQK/H7dm6SiZlgtqvsGbyzd56TzT/QEVz/aLnxSm4Lt2jM1RlAe0Ze1HYzH1Z1GI8ucjpct5suraB1Uc9t4xxnZgMXRIyzBKRslEGXahqlRa8nsWRQDnHm/4uG5wWGRZU0Y3b1lvgNGaJFEyRUOw/bIJsg5zOJwLhoOibl0rxZmArBzmPA7oRXnRSAPPr8EwD4vA42DrU2QwZhEOQdpOteRkvTo09/WWKVnB3LSytDJBeKGNMCpuKnmxkSXXzSZ9TTwg2lVQLIY+3hj1SuMKe685LKGW4vOWKKpWCSWST661OZa06ZCmWGhVVwkVVsVFVBxG80lVqfAFykmos71vmj0YQFpfQ5YG3TtvvUpBBW/iam8qW1BKZrjy78JqfBqt65GzUVGA0r0nSsOHUZxXE8qv8N1QzL3JS+/9Cg3Vm3zHqpdeXg6wPKmwKDCZaz90G0oxlG6jSTWiiA4GT0WfGw6dqt5KB0Rzw7CSonfNgTmRCAJbJuNAmyoVqCs4gCTmU1iOAPKOgiurwMoYBLIAQYZjlaGfPI4MyFpbfvnbZqfjdjte2FxU0fda8d0Gv7e7Dtiucicm78lmC9rSe489SnCRJsHNomr4W3NPPo+C33cvZzkgz5sNaZnXJZZ8YxgU18DE7SopcFfqhIZJUSTTLmmFNFCwr6xVjVs9vBMWBGdW6NuVm/YLcSEiQH+I4OzuGYEHchHsBYhLuFBUyoQC5a1F/VVW8EpkzgbCg2ubcLOwihp0kObgrNEy0zwkakdrhyTd8GkTZN/XeLfbxciS/2XvNaGydAMbWiofmuW15fJZXYX9lcMxbHY4UrO7LAGMhYOuzSRc2h5mmeBw7xgIMaYoYO6tWMVMExVWUbCUqqKkcOPZEPir1uPbJaMpjLknqsSA74n2XlMdFO1ZfJOCovUe3SFMpw20Db4Y69JEfaXEN1E+WK3SiY4PEmdW4Uwg2p2uggDlx93SkpIlKGUi8DV2W3mSFY4Te7nb20swB9FpZ7ABDznpwWWOkGrAa3HnXdVyIDHBCiMfabb1dIfV3iBL+0FakvBds9VCE+aACfOXuCQPXnOIS3GxgZFcUiQ8Uwo/q8mEWE0XfslNzKdvREQL5nAkblT83eXEFN326X/+NZifrm8Mvvnf/G4f/32sXVE5Vq+q3tXN6Dg2GFflrluX6jXLyqsUr+g9Lk5lyJvmFoN44/MJtCivau5v093AO7GeXgPM/CHiS+a7shBjxKt+0DawPvJ7EmWs7nfdtr6+ObB3G6g0wW1VfqCYQXtGpBxly1lU0ZlJARDzdzd3YUgbjHw6dRov",
  "UfhqAQ/vxImAK7MAjgivbATMQDkYGgcjzCgCj52ogu7yTYfRJypQTbpo3Ew843sNQXKH6VRdKl4tMyRszcMaaz3ExfrvApFR6b57h36XjejHxTR6h43f33ap/xMVnwXFltTw/se8dqdaN2WqGEwZhlGnmwMytll13WgSOLQ+Qgt+aQiHV4Xlbc2S8y7dCb5M907wDqZZNAL8xkINIrtPiXWUWIiwgI4XoUilqq5lfR6KscV8Gco/eRiHnpUAr4GWMexxM01Z9ciyFN0V3gs49QDSatdYx4vaN/wl9aVKNwqoL4xuLFKJWm/iehjppT6xmek1K++2S+UdMuVm66WzwYfQ4xR8tv62tvahNH4LSk0eSdpt1IbJRFWBFLSZ6YduV2rFVsm68qAT/aZbSwpvyAe+pPNsPmRJmyULNvUCGDBLa20fLBUrR3uSjJspPmvELRoHuejrXbacE+AwAK3mKrXCe4zDkOVuq8YEHLB+FBfEA7yMy+YFktP/lUOPerf5OLk+kiJI91HHS+LDMaX2QWtXPF8Lw5Xh2ufgxUBayvDFce/0dtLl0DrsBo9znII0HlZcNY+0l+7CwwqacyR327q6r8kTk+sRY8l1iO8tSwKg2ouBl1MUwdL6XbK47q5oOOool0vFwL12tduvOtY+HFwCl7zUjgGQGLtNaYCsqKI/bC3fxlXDEiURuabd4TymdGNxyqe0aPQko3Eov7H2ku6No0A2ka8VMZGoJ2bl23symgTyobmB3rSWzIxn2jBLqDdE3hdVoTL4DPmB+OV+USxC8lIBBjppTdTxx8iAMqSa5DThIxm44dDW1hwfCjC/mnpXrs6yetVSfnP+fsF5ZShGbIDuByILVLKNdKkc/M+ragMELgJdEOAjEjcYQ02tjF/ojlEyHAm501r4UDSqcOpZKGb1aFI+x/HhWf2awwOcPq86+6u93gu3qiRZ4lI454ziGlLho/EZswxvkzxBgk7MttYANAU3kk4Kht9KQn5MAIuecJUDh+m54flcgA+tKINFYnB+REn0UrlWzXS7ae9RMp/PtH8WH4byujJxd2cNTlgqL8Cj1Kwc/F5kQmX6fOTDfwmitV1j6ElM8N+LvOpwgT4ROoQPZPWmCRZzIokesA/g2mx+DiMY2CrepTIs11BdekjQari7bx3fAzxsS3PnGtmz18tphb6nMrPaH/Y/Hb62Pcxh0L1lFN/1jdUr0AfkxrFPmJ/gg+uHKepns1locYYXIBSR4LsyNB5vKWKAN1vq2VHSU+re3sDBkV4AKsskDX8T5CheK168hywWe23IJaNR6lWbzx/JwKAPWD/fTJ7w55eQun3o4v2hFTMHvLkwBNBfc0VtS1ILDQenpdJwQPG0T5HmVXO/xG4/7sL7qJdzRF2/t9euZZzTHjIupkd+Q1YGkiInZrV/VxLeuY+r9Y7wqDQJZrjalqmUsuWDGbqY4zFPVGwtfsnnFSPa9Te7HfWWUQAXVzIZyIX2elWHSq9Q65YUMtZ/FSO5hgZwvHOvEheK/GWVIzTeKpn8U//sriRKTereulUciGZJFhY3fVLKql+u+jxMhknRvzuPEXZC5aqt/6Vi+qQ0zLKpigJ5hbpw9zyJgWtmR6XnnY5N6mPFFj2+reioa7EfDIYAu2JmOAjy8iJ9aSEbFtusuJQpbLHMYWENhIJqawbXY5m5l6joqmYUS6IorjD5hZXt23uSRZXLY9Rp6qjCfhIKyI37+8owiNmGfptFOe1hlaOojecFo3ThVu0cPLPeI2euJbhl4KBOHqm53tFJVZlQ7TCRHWLasBPFH67o0mDAZUaIktetzYcRcI2J2Ul/t8imcylbhCFCM09s5IrQTqNGdgh0C1V3IX1boeUyP4R/b2qIqrndvaqRB8VPU2k0q2HUaHllHLW/LFvwLOlKPpj2598du1Gwtz20rzNNaAJDge4P29t+59mzUWfn2YvzFy+2fnoqguFW5zlIxucdf+v5cMf2toMdVmHmwOpN",
  "BYiKEVpWEjUhcUyGdY/Q/QzotgwHhv5mTtyv5sSgSlDdkMwZf8oUkc1OzRGbbVe/ag+dMk6Xfc4hvpDZ71OdqoT4EhOe6ND+mF2TxKFRWOX58ctGzXzy8e1/OzC3X/BGmyxmkCsP9XwiHb6ZLaZcYPe8WxKfykBkVltyGsoWHHPickIdENSBfzV6w3VEpafbp3752fs7cKyq1U+orhCRvXBrpy+GKrGX64I6WFytHDT7MYhHIhaqF/3THL166RmyadfeB6JKwjGlGi+l/P6KfmTqp7In/aLal3q9ojcWxSXj0twXe+tlqif9s7oj6PAjLGfIX916f2SwPyXz+D6USqJgbE1IqnKrnS5bnRD0aGx/nwOtGZlo7wAeo1IV14ymFX7eexvC02oNHo5DaugAwFHw4XzEknePUFZf8pPeNYRAbq9l9ulFKvQoSDUJSDUGYrk997v+ovdROKqQF7q7pbnekGKdBcgWrtvtLLnObYNV//Xkk+3hkKENYs15XmHcpBct+fPfNCvuIyvuLwsvCQsvslRQvyACBqGOV9Fx8ramRn6Q/pjMxZeiNCr98UftFVLREEezbDaWKmKAhdgScZEFaCGsLE0MLfAySDAGAwIEbP6YKcjBAdppSuuZpvyApMtNYlbmPq0qc1VL1agxt+RmTYEfWFPZVuXqW8jCFohXiBqBb7pxjkIUzCWZutd6U5TqYcNqBDDkDFC9g5ITBoWge/JuyPfl6wX/9ZC9gZf4B97hH08JQPBaPcIn9ehJFhm+yif4qO7PAdNyNx1uuFM21tEVAWuT0gGX8757hz9nwfn08GClBScOk0nLSmu5QNoW/DkLvlJ1u2IoJyuMPJsGVDcj/aNjIkvvFaMxrf2axkCmF/caegbLli9ctR1UrF4W/8VXQPTuh8xbgz9t3mrYAq2cbc2y9Y9Ygn8IMm16vqIGhQrfuM5EqoKZ6y/4AjHnHoYvx7DkCkXCI/6Uvjb6t3HzoN8dGbAlX+l9lr+NtZBv+AHDmuMTjwBRlSnEVo3UQg6ybik0aFdjtzwxzJBCMkN6gpPzSwt/Wi7O5mgYD4XaeKjwqby69dXX1JvPOGbIHzbJkWixz5iwHZYgihD6Y9Y6uilt57WyOQlTMC3TBYHCzIdkOa7nzMa75ek33srzaLzRBlCrzeCMYoaaomOXDSnTR/zZENueIKEa474BrqMAbVua7ulZVuVlCNX3MvOM1Llc7ACSwPUKS4A1HT/uqAlsqVl5CcfebdG1dISVofV0lRtfTb1Ts7dtcKMzS+nT86eMa8O6cW34MOPa8GHGtaFpAmKtNuMjcw5ZYZV5rYIu0ZRAotH8uzTu1lNm+UbvCO6DMpdaLIn+l75pyUSy/6tXnQO8zkMFCUuZMrMm26Jwflm8gwgeIBEX5/dJxMtJ8iiHncqhSHIyD2N1jlp9v8g3lZy/j4HUUoJx9UZUZSc9wtMDLHKSg3RgcfAO6+fZFDiE+h3p0kD1GI+0K0hD3sdaBko5OKUOXerFVPXKm/jG01IdwQeugWybHIJUl3FvqkH7R7OmLo9Fn0ldJnPC+3RfzZpTUkU/fI4HWFwxp02zpPb+wBQr4/hj81vKf4wymoh7m57FSLa35WFg/DQKJnlvG+AtjFf54t5zII5CWoIJibF6IRqSkOLUpmz/Uc7qAYlJRV7JrRkqixdb5ohVjIe1Oh2sTD1dC+D6R1PKKmsaJdqucvio5Zy9+/BWF/VtUGBckwskgXKJdPpmXhW8AqhZVRxRGiaGSM9CQyOOLBvEeehZfhS1kMzqfM1LwVr/f9H1nLAGRB6j1ZoeQNxLmp4QIxSu0vSgobDU1sSrlD6k7Ymr2h4r7xX6dojvVL1Ii/dnmpfWVvptuqs9a9YXENLvFkyTZWuq8W7ez820kJiVXKG3blFesHE1ykVMqAG+8e2a8QHBAd7jH9mLvoDqqnSapwQ5Ih+UeTULnVspkbfWC5D7bxz7k7w4LojuTpp1VFFrGkIvZRaS",
  "tTWoygclnWGeFsMDy3I4po+0KJNmZm4XyLhuR55Ez0KlJnE+HFruAJPbYI4Nvk1SmrEcNWP5smYslpqxGm+BsaZuge+0Aq21uV3UA/iaEWldR5wGAEZ0zTSYz/HnoHc6cF2O0B/+KaPMMheEVeaBqNpk6kw4azrhEYnhckUxrPrn/ff77/ZfW4dvPh6+O7a+Hh+cvPl0jLyfh1niZvkMFW7IShTBBcBTy3obhRNrFheziYXoeDYRHnJnwO4ilmDmmbkt7L7BUlNUTn55RySXLp7kMofmxwSvdh+Wc2cp4c5qKfwPWKBFdQu0E0GKTLaTrBuh1RigX4eYmqQFOCYLMfyAzFd2GnrFoB5DEyBHpUS4Q1DRRLwpiIN1scH50h7fFmWyt2qUA7RLU7FhOUYaHxfDXEHebsYS9dQNC4wcXbERLzZukkXIqZ+MxmuZ9ZRfP38zTc+lUVlcjWCr04vppB91/7BmWWM5iR0TBdjW0h4q1DY7JepvsvNiey5YRTbgKcyA2ZS67w5bLSMJdHmJV6ABHjZabv7DW1SD6cKRcVr82qVcxdJdZVmN/xt5e9yhxx9ls+kQyXbp0EMRyfZMPCP2rLZmXGo6dH94tWQQzRQwYENdLOB6wrtduPXRfa74omi1uMwJIx6CMhvGj/yXDvQGA79/ahLAVnuDNeBlircloy9XAm1b/KUpax/i66VzfIcFu10q3sYAEUl200K1iOPKW/KOJaPbldzQKoT7p5Oa3cOYmsEuYG0mAnqke8Xcu4Weu9T/otHTVcXxI3twul4kQlLabNbd4hRtnu3W4rs9ui8KDBre/QkyTNGA6kmeFBkuo8FYeTDBkIPA/HWZt6aoMNK/DYPDeGVsGPlWuYgg78Tm8WmAMTcE01lgYujyHLZlFiGTbuyRdp7AJHeieCAVpvyPo+BZafewvbk9HI5Gnefn21vPO6PnL16c64AFWwuj648c8uYOusthxqoaf1S+N2jN+CIO1mRDKdFMVLLaqT+ZoBJvijOGdeF198MIuEjkQOmu2vQ+oHhCH94ctlQ0J/JVKcjym/xQApCcgI+ByqWL3qK8KcQBclj2FWlHfjCw1M6Ris2uBlT3E+TYTatNoXBYwRVGS5cXnqtuOc0oU9vuvfceytUqbynP0mNMiFkzB6syKdp7VDtvyl7C8wwECSMLr805TlQSddVFixNboi2ZftemRJx9LA+gsxxhv3GY7mJtVPynh452/7X1SrrarU2hbu/r8fHbNbTHI/1lr1NPTIl6ZRqudBJWkXh0EJ6tHXb551VfvhwuXXHdproL71HV0pe4Qkn2PmQJCDYBeiA6p0ADpfYDg/WzidK9R5VMlFos7eCIMOWIO0BzJMwsgG5kJ0FBWQYcEAfZjIlNd8g9QdovSUOZNsUjxzDeFcslZDF1acrKwT6TlUujssDARRPeiuCUouAUKuWO6+Sns15amj+9E4Cab4SNEhR8MiWotEwEAeMO0OU4yPneWWOP1WxO/fxhPC/LQNlo8mxES9NnIZKQyfHD7nS62m9yYq77U3eXo4IBLTFIQ82ZChH6k3VH/LADNtKgTJQB9tx1m6dWKuua1d7T8/sNwR6i+OZ1/d+h+GYKrLA7ECTA67CXEaLuJveglWpZaT328EGWanGtDKdnPV6tfPy7g8zWD4zlZyHveC3n65sD90fHhGp6Wy/itGFMmz91tzs/NKSjGWY+bFZY+zOOSrGks4Y+9rY7qBjAVMtS81wr8wzGwa0F/t6mdSmmq0r+BK1tejt3FdncgjJbd5Z4gWOqlqiq9x+wGB8iUeBRWHFLIb9WY01Wh/EfYAJtQin4hAiltMVdUODAyjfLYUzgh3i4XbvU46/uAjGhXcNaRifw5RH3sLZWFlE7wQbBBip6QIfXIE59HYsi309TRGiR5RDDC/z8TETuA1rA4hjhFSpFeJ3lPLxqcn7O91DGtB6tmtevXBjNT4EXTC2MFf7j4EB4rpKJDsd/rqGE5iFDQjag",
  "N54bFrLluQWpqKZuMlijqHWNaytScuRrs+6JWdlILVg9aR7f4VT2pGshGeEqKaI8Sp19kc3QK9vSRZ0P+pt0wT1YrubK0FRFME2DSHlwt6wD4rj9kAU4JEBDKM6V0Sf4IsR3aIyXz+jenvpv3ctKr1r1ZGQsejIx8ZS54MpepbbG+xw5vM3BuXAuDZemd6JGvs9pW8QnWU6shaOpyGcTYuK5CKyOuwKFsknyj176xYrJqtzzpQ+7x3zA1A7rouZdF3UPuZTTa2Nb8jIBnW4JtpSmukGsrfrdPghCSlzNorPl+MQpaI6LBes1zXnpjVkRbXdFVIpqbKQfyQ2Uki6H7gg/0O7KmNa1C7AfaSxFhStfASAbtG5KvX+qYU7Y+lad55p0uWLF0iBJo4BaQIGzpg7PlTo89a60Orym1E5NR2MJ11J3/KNzgHZZ+ZWimpqPkzLbWxaVq5C9OhDJFc1hqm+klR8LdjRtXYu+/XXfstfxEbO2TZPMgheKlpNTyMK+5xq7KCr32FN9jy09tfF2Wn2SV9XyU2XOKnXyVLcjk37yh2tRjppcT/Q9uSr4+JZm9OSO+3JWEL3SAXxlMO+lC/OV6vk74YmpGYez4PtFGIaTAkfDF43JVLhdpWsw8D75WtaQPtSf/S+WIZCcUkhP4N6z0HiJROCuoayye/usUIympuVoc+Df6F6NIj92KYcwYD3PihE48ArEVWZK0zBv6WG1ccBqcrUrfZrfV5ghuhD07K3aVD/nRcvaH0+F71mdF5tb2093nj1/gcy0cal/55LrbbV6PE4E4tILAdB0miXnsCvKwsEh2MYPJzKrDhqNsBDstlD3QPo1pahDjsST0ThR1NWcAYYJIZ8OjbWBlkLfMoyM1Iq2/ghZYEXbKisJDtpVW8jNlvWBLz5FvPbXzc7uVgtIPpxMFDvJelNM6f12y5I+QsBsIQtFOrxVRhQPN6NYZQvRpMRYYRNhurP8FaR7jF7AsQ7wWgwZKfeOW6ekpWQbviBDF0rFeLM6jDngu9p4dIqCgse8vqGXr7ftuotd4512tPc933FhJErhlurru6teuiI+ARKAASqw1C0cvvCmd5aHVVuqAu92r9bWaoYRRTGApSmv7oa9vaEKAtG7otxbAHjzOT0iiV5baxuEeQ6kWkZOG+reGJG73hR7O6v1dmpi98OTk1aQj0QaOFNA2oOzlUN51HEXtHAVYxhcv3SVMczVKguYBC1griiKw3tWvDPYyStxVX9K+sbl9SotSRJmA2igvO+c9pSQmryGlUGtPNsoyzlUdb4/eNf+X2oVXXdg2OUMy8tEFInRWce+y+gmqRrdAPqFV/hHvkGNChWa6jJS/9GVkeiguHyjpqTAuFuHck8JJfBF29Pzl1I+hG/lj0oOWY9ZGBwgh9SSNjyEvuAtP6i3RYGK+SDvTj3Nh0Mh/awgxQvjq7DAgg/cvWt0QcLP3Wsj3TRewyGxhpc8AGCCyu/MZsh8znK/v1Z3/OwvZ7r9awMK9K7j+9PNwdoa/qv9X9vfjtoXHgXCkdl8f1K85rV3MXCNwcpVhIFdyGfMeIu2TATdmxws5G5VvgT1ce829LtDfQPRb4U+mVg1QRXHRTzDoDklZC0+URAdDVcLbeJ15kGTXR2fUT88vAFKuoXxCh13fQlKtUHYs477NwwcCkj7zcmvMnCQ63EkxO6jTQ+RNswR/9DcVkMvoPRRFqby40o4xMAH3dsUiMU1IERomlReLfWCOtHQ+Oeg5IdgYLHwznuT2Bm7BlhhDfFtgcBVAGQDyxfQbX558SBvBe+8eliVcWl3CBMOsg0zKsXFFjs53JWCaEfqwGFPx8CJRJKhWr7A4EuMoYqdaLaZpDoEeyVYJJvvcJUl4WuVuIWtsTChKoJQKuCJNED1zLe11CE4wCoMwFBruc/2PsAPvAKku/Suim3HFXU9tihS7XFsyu+zLNKRg83M6fVCD7COoCATOlTeOAEcUFpIyKgg6dL8HhjokpPw",
  "4OA1Pjlbac9RFvqRQJSlFQOn1AJu3YxNKQO2DEvycOcISiLysNUrbQmUGZ9SMKnFuyuGoxRZARiUcAINvW0SFaSMcIdd8RLUnnNgD+liajHoQjt36T1qO2VsclxQimkpfhfwvLRpbDr3+DYIASmphXiD2LBce6ImeI27aIqrooaAl4/I4PTvDfjH15RmHUKPmRLGMa67fVdXavRra9Oys7TRZehzVefmhxPaqQnaI6rKC0OaS82gOmdoIneqtwhY7SVsW/K7RALMq/hYXIUXyGUDix+m5FHdus6AnHwCUuKU3Ag2DWRvHMR0X36DQTty2nhlteySgHNaQl7zSMzOvxRAP5YLyYTSb+Ii+RIG187tMBjDMAHpw7IlSTEGfhStpbo2oSOb3f8/GsJyaUqdAHmC8SMnqB3/hxQiXDEwLFP0MVY0CGqjQsWx/mcixQ39xfvfyADfy5GS+fiwZpNthgr7Us/hKW/BvaBHwT2ipbT0s9DH3AhBzaaWwzMaRrRsiZovxT7W3s5VJ3EFlmFPBg7/gSR63LEmzCpED2aVhYYCJ1kHHgszs0bIsCz7znlF7zR07M9khc0BKvHGf5bNQKY5PbXf44UDWrwhTr1W+UMmaLmNRt90HSGTnKig7GjwzepQPp3kdadDwbbsgXdqL4UAhi7M6L+kunE4igMLIh6r99HP0VK5bz1ZWidGdsktRl8bvZXDrAVx2uNLJv5QDba0t9sYJJjGjE6d6LxU8LxoxKw1Ehchj3iKpAgEWm1kp2rQdVWZaYYj3Erviw30TxgGeTJpq6g1bZ1YgO/jsKa0JMFyPB6da22tzLUGgzoKKwGWu2qewNapGrQGNGonY7WS63ExVPscbi5kSZm8jVLiWg7zgmsW53YWbrkqMuWwjUmTsB0j4yTUltd9DBKXQRzqILzUJXlVcso+LN6yPqPZxNg6R/NylcOv/XH/wHIqW0O52yRwuC3rg4hxpTgO1W6NMJAJntTwZTPSnPLoPwZ0S+bZP4cA3zJUFs0gAwjhrwzRqKUzXEnlDFApCcWZUch0cWtdDh+jHeLdJPd28usHY5XgF6zmB06rLaMmZ9ggfphNUaEPHeEPedlHDqu89QgnlIMR2vsUoLK6SKbDhKIyt6ktH239bog+aR8Lcq0gB1gGK+XVAY0O3MGuI9gAaD6nhw82ZWdjBxOFIvAWSF4tInowT6iamhxtucdUyASFct9Nb1o+fgwmsBPnnj4hgE+UGydsBHoc8TJoHs/DZcK7Y04bD2sihqQJL5lA3ENedP2s0hG+D9EfmPeAPiwF7pbl8boZYLugzKIwnUpgcfbj4KU2N8z6pHeGJ01VK64tCoPyjc/Sbr/Vqb417KhXzauqo2Gx3RkeKokSOFvyScAXRvsAD4Is1AEsXsOD0qPzB8ka6FkiXzXBYOs8Wu2aZmHuQjKMReigY0YbKo+YYDBVQ1+2cB7udeW2o/TlWRVT5jvsPzyGYqkvRsSxbPsWG3e/0kmyMike4/EkB1BoA25JMkahEl0UFMxKotCDznPr+PdRELUPT77QyuuDhbHHZ2NPF3xmvcG2qoV4w4cC8P1E7jsuPDUpiRUF0ZRJv4zGs1nBSARIuEesSpi/4kBs5hF9q8O0nSKOwLgnBQB4Libl6STgmUmPzibgqdUzt+dDQPYHSHgRxQMMoRGg3IafgQcUkdyblnUUDCkCXoaxB9EOQkLNJAv8UJ7fd5XzKhv4DJjPQxluZh0AVc4865cgEyNkEyI/gZ6THPdRTYKHQrQJWkdP4iwY44YD/tjHzt8CvXXenOy/tbZ3gE7s490R4OUQpX1AkqJQgPoZtxCJaVAIZHnKTecvEruo48t9ItTTBirkzTyULLurqerO/gtlkX2I7cNh+3D0qgof1LGqKoOxqUAUSH40wR2JEEsoGEZORMCe6fTfBGzwTNGuQMKG4jhVQvyaNnsAbLTgqW5QmoWSO4B5QhDqasThywoq8UWxYgSDRzoEVQl9ugRa",
  "JeMFfokPZZz0lN9zPj7P4AjZW0Hxk8wg8aJ8wri5qiczCUSNQdQ3gbvyClUWQESpIHQ1dWqmOpIfklBcGps475P3LpUBoPqaZJPzKLn2rDd5DoIKnI8I+JcMbedy9omucp7a47Icu7ZeWdoSiRI0AOg3eL0IeKKBkMOu34DcdjmjjdrniGgwh33E8cg+5csgY/UAZqZIIKqRNKqxTVrMC1/CqmERtpJhfixHML0AXJLJskAthgqusQlKYsDCxhKvhdSbRlxSc84DkRlsGqEi4jkiMeFEicq75VpchkN52rhKu8BSgBTe6gnoNBOFkDH7IzLigmVN6YhPZgXz6xQ2CQ47j7p2NnESajO6SEyIrMrdwFXhtQcQQpwRY1pLgbx1IW2GCf2e856jeRuDZXn08VxLiERIkICwvMvGrSDvM2M/3DWMN1nyoku36nfya/Jante3ypU3BiBwOTNLO05iOtQU0FLSAyR7qAbnFazn+KpLFWSJXhtbWcc0kq/OxCFxwdOsAXAZZPRSF+04NTX0+kHkBVkVHmZJbH3KwosL2A7O4YuKzSiZ+eeRyIj9ydVsSi6cRYJSAiwt5pk5L2fDQ8CFs8iXz7Plqlnsp860JsWMNlhGogAgh8VsA60/EBzpexeTqFwD9JCo2FZ5wsIlLzDDoHCM3Ai51xO9OHpzsP9p/93b/V9cCVp/KErj0YuFEmxooght5HNEvmyHTKKmYgI9Sp0CrA8u/caYnL8RS0+QOQ6mofphxmhc4a68xa7KdR1H3cXvZ3IMDc8dQ+nziA6QUmVVJ/0VOKvxLEdewjhODVl2VOhGykcmU/OwvTDGue85ucdqmaqzExGqDTJ5qHo7P77FgMoJeaN16WEIa70o44EtpeKSsZei+7JuJU36pz8cQqAMWWiZZ1TGD2A6PEniALhJvd3yvKjsPwyhTN9RCHhAQM5RlDUE4+Qz4vB5GYnROHCbdeyPb0NEmrC0/Tu9AKWKaJX7jb4h0+kGlXtfl9qPExXGc3U3lCpHtq2O/JRoDfqt/ieMSxGHKOP0RowoDbrp1wYsLcWuwARFjA4AWSEKFilgWMG2wtK8ukyNSGtWH/Hk6r7Bvv1i2e8Pv7/9YmvTwxTjrl5UUSOKa3gRlEpUEMJ5AU4J9TWqy+boPvo4/wEHyCrArbq0LJxAxoZoJRPPluHBPeNl3/6k01QqOsbsAe4OCiRrxAFFYW4oUrpZ2bBUPc/nMhKJdtOyXXexajQYsDtvXYfFmOwS9zrzedngzTtK2qXG2yXeHRNNyyyXxgSW2umfYXzK5q8LlkSXCshkqcoKT7oEywTVzNMB+TjrnrENpSrHQFwa5qu4K/e078osYMakFJVYmQZ7Zcwj1AhKCs6VwwL9CkhGm0ltt9QIsrq7dbZ6U8qFN/onBtZYcVWof3aIo+9KV339lWu5izOV7osmeU+a7x9N6k3sVA0dtuyGmU2uPGR7bohzQzanPLVwrD0sQCdAnmuHjrtrq7GrAw9Hw2CrFZZnZNbYr0ZZMoWsXNI60yYZNtOcHgdVr90/04dUX5zLy3tdWCLLPps5sykyc5B4aa+aV9ulepCv3/jGhhlYvmlqeOHv2Ui+cKjsanWCIDaVBm3SWqwU3Lv2rymibFSYIBj869df33/fPzz89fMvn76/OfL4xeG7N8cNv0+ODz8ef6pi3PqwaibyQSsPRsDjaFN54EjQdKVwIrzwguFS8Hc2JC9nLU1vDRCRzHc9q94X5J5RooUj7cNX6ss2r50qo1vez7W1R9JIaHn78lGScnaa0sbTvsA9hVnFvu3273GhfYOkFKCD7wRYInVYDDCSFgLaYtJb3h+9rtJLKgygllFIinOmrmsGr89Nk6zQQOh+xGjjKXmBiFWGutJgoi1mxbjN67Uh15LDES+dF7s2FwyAo2F6sUqAEg1+Gc03838HTr+eczkFLh5X8pzMnuXFjQ1ICioCtB2G2SiiNHGAqpdc/VvW4WwyS2XUC+ILS6bg",
  "jwdJ2HreUTwr067mrWxmH5bMh7gJI1SGvHZCotqYfZrxZddQcjiogvJKVYondRReqZ9zaYkAHtOauMoSrtLHS5XW641Nvk98Xd4mPugS1TOvGr2V4VOjYIgeL9jDFo3DrW7OShCpC9vIRV+KyFBo8nVpFePkEjOVceBgIUzZnKPMohHXXsfqWH/D/3vZpt+WI2k9rUfneavTwdTIbksaKilRVYmdz5dm8tCIOpQpAE2flb3P046yhsphANWEHrQIFeen+7LMZoToquB7h6KhMWBHBtLIn44ywqzHmiXY1TFVl2LNp2WP7tQoEazSPUnmDWXFUq/ZfdCyrw5CBKQCWO6j4UOtxZ4dbyqlPAlWzZyVGaZoZaybp1s7ZQCNTT8Ybr/wO53OcCcYBTudrSE6IUubuGsVlLMZqzZQAQ5+DcwhoPkkC/8T+BbeomSoJP/88Y1SwymfWaXuwcNjHYJAmESBe9fa3mOtGbRUb5+z8A8YbdbqS9vNVaZvDY4syskkZg8Dh21zbt8C11KNmJks62LaGVAfJCkrTPT97ObjLO7mC5lmgo6HqQdJWvkkTNN6jJom0ze0U5KFS0O3fHW9hNwY0eJqFKYhGoAvLLz7kRhCW5Pow916fItuLUgZgusyaAol5Bpme8sxtnlUPgha7oI5XL+Vz4gpLPPNNUTUvnPIwHIb9nYJcl+FHDj+PAdaiKvlWeWvhXUBDFNEVngqr680Lks4BfXSun/FfGi0xZsy7Sgj1tIiLu/txc6jjpe3RjOoHhefOHEOZ1lhnrBWeLO5MOqS3GqaUvJhaoKme5KyeJTHBbProPKJuck8JIKlbOwWdQPE0twQRpn/gLlh/kPmhgtMHLwf9tDoc1drQw8xF4/Ue17DSUmuW/94d/KPvooZBNNNoqvAMb65XWc/nM8dbCu4VtGFHMy8WWa5DXt+MpoBDMPgskAUwXEU4C9YTLLjx0SlrWq4Jj++zNFzSmnWUa8lLsXv7Sgc5u3fo/z3dqe1+aK1Q88tdL9rweFuXea2F8KyYcQlWjVRGS19C7Isyegjuzsc42/H/jDLCzhs8g6XgBT2bIqBcawPKAfkQku1IbBHWQyLDYvp6cmhOrQl4MzH/uE4jHyMpwnf90MjB/hNQWuDOmfRo/WXmmbb3lWrFfQp/L3K1VxNTSrcvqCjXoCwBqWSc6tA7SWdZLvPzjHzeYG20vhHi7rdwjVi2XZlXWHUFWyjrv62coC9wOl4mx0XIwPBtPq2ku8wbyi8MMtg8J+ukP0L1fHPJ7/+Au2hJBee4/BZt6hdkfuib/9TgPBBYfrtrijX6j85r9V9UCQIgIgEf/74Tn5leRd+OwFuO4AAA4Uo9wtPam2/oCSdODi4OTu1JLOCzpGDTQPWSSZG09wr1gLaklxhGFNvE5NHLHjMr/Ke6O21T23vW7w7kD5kUqwVrts/A6qof5beIHb7wnti20+AQp519ffdelTLgBPcEjDxouaAFHXI6OC0M9jFNVy3W/jFQ2A/iJKhc4opDI5fvbLX8xY69hI8UWI9fHiVa0DRAjs6wgy8WwSaro2epm1ocXcEXDTmrJwV5xsv0N9KguxCxTxlrIl4BbMVtmZFGOWw7MnkO4zFcY14XTnG69J7HenCIhHfi+R7Pg4CRHI4Wnc3OrUfjZIotwc9+Q6mWhJBJ/F88sK5Ho27lEYIUIPz9IXHz+J3Z7ODnmHG5Gc65/ns1B/0+6WH1/oW4ksXsxMbw2eokcOKvciTtXN2aNfHYnvT2NbTb9/a/b+dfht0B+jnY6Hyt2Ac/gpII7SDW4UIzTYwxt8rwUtPB7uIu0N48ICnhU3tPdrcVVsOp7R0XII1gbkhYW3vti9cXh/ptraqoFcr2Ld34Wh6Nu0Udhz1OrvRS6HSyUfr627JcZ1Gg924nwAoPrGfrK3B7/XNAf/qO8U6/vWwRlcW6ePgu/AhMd906Efeh9NFV9iFSzPlWjDe+Rwf7G+Z3XfUk9EZlFhbg168",
  "snqgYmN7et1c6nbB8OoUmF5SBrddW3MaauKj9Pmig5In0wBjlMt9T1zlNboUfPZtKO8Y29/wGOr8zzJNSJmcGjba4QMjWnjE0AVVw86//9//6/9uo+MhZvqMW/k4PIcCuFWKTMTqFEtN3znQ4mMVEMM8F6f1MXuRhPkBDr96l0lnF/ORAlL19fAEkqKD2fk5LIer0AK9tD2gnhF6EOaUZtPDwMcneEzyU/mAuZvxwOqRB/Jk0WnC036ZJ7An3m0mrtEz0A/Or0SEoejRU+CXV137Bv63MZ1u+D5gHTni18yCUPBBGd/Ns7NwNP6OiwnPMTkQwANHqsEHuiCCh+ksKsLv+j0FW/NKGuVR+CTPVtbe6Rj4gO+yvYFbclD/qlGs2wXMX+7HJLiBr4SobhdLqK8oUV+gs706iaSm9s9oDbiUs5W3Dw9L4wc4KLVMqWtr7X87ZFk4R0OLOQcPJjjUcJlrSN6N1tZeh5iCy+GUq3Q2TvNBL3LlyblFDNplhiTXDF9UicV4CmA3gCnWNNBwpm4Ro8x6CneeJhLz8gAwiO4Mb+NtOj6+notceBjMrCe9QmYGlv13Z+Mnr7UxkI66pY9ly+n3vvm32wvn29H8sevWCsDGenaLvHHKvjQMUG+wejdifhPk8yKbBfPN+f/zf/4f86ty7WaVuhWoovoziXXbpx6wA0acy5rL+UECgrqIK60RUCooSaEpibL/7cCcNr2thXvahlkv/3q6gAG6uymN4OzxbXq6PVhs4N+tQSsV/gkye86WZ3eA7ND7zeX3Z65Hwy/ZvQVgDQLPQW+2kOBgRQs9h1xjIoL8XEcP92jggd9dAojqVcQZOs4ofhNjzVXOAo4ovMBLdb9bGH0+QgBdDlAeCGaWADKrWUkxVq1Oz3H7G2IZbgxkmbSLDLr8/YVREIZ47XLaPdvLk6zgMn6YdTcRPwn+zXalKOQChbano+9Y9DslZTXVFGmP+OMU+SiHsh+dgIQnLgI0GXlTBFMnhmNsY5M2baFcM85UgTiShpC28A8NAoOcZqr7tMUP7A7PYvbtQnMLKKLhWCod56pjr8a6c1dF2VVhdlXIrtDBWfaz8CLq48wfUiD/wF30RRT1NjHh2HnaP1s7T5tD7uJnd7F2ftX8Gb9fMZvCjOocWSkZTTcxpPaCpGKtCoqQP585IHaDcJh6V0gMU/ZIQ35QR1wCIQ3DViRpfsoRigbe1HUHsjOrjofhZDiltJv2uFcPY4bILN7T3pUC0Uvo8z4KZIQuuVSI95IGAuiQ1mZXgTxCaY8FSTjflbdToDV9dWi0kdKQhgL0BQZyqaLxmvVcYjDHMHjijvnEq9rntYkoSkkil/+dIoJ6diTy4jsad6tXyxMi7M6wJIevUNtl75wH+Lq397qK/YB8qauNuQ/4t0AVsijml7CIYwqvlyhM/FpyV97hnc1JK8s5/p5fi0kxm7PlXL2d+XxlM+7uZb/5WPL6Mm5YuN3DFcUOy2IbWK65lP39u1xmWxeVR/m651x6hwiCsKiHOLCyrDJku5RyMeGC3bIcb5NRjF9QKclY9S7lYTjULNvrtTWpQHhdKhCAW5AaBPm3a5RhPEIcCNGkDfh3S/4rBePXbv81YcyLHkMGQTQ+cHP517AYOzBmm7aDWPAqFGNZEKv5oXtuHoByRRjyGFuVQKcDX+A/rTgB8XR9a2cr2EEQOu7tHVcDV5iU0HvdO3QuXe9ND6NNFM+7p4dlHI3Ljed/e/HsKbQD5QYeFtju1Epsd8wi0yQuxt3T17qLF+663dm0veqb7U17ACL979jfa89ob/1yXXfJJbDDepGyz4EXoR/uqd2B/9leZWSqyOJUrdhg9w1sy7g3VnjgWGO+L4qTu3aOvQu3skYKcL6srX3Z672BnYGHl/CwOViQGPxbtVXYV0BRgKKNnCat35Ap5b7e9apqMYXBgErj/pck23junxo/Bl0Qnd7pJFHDpe6r7asjMGR64PZrLxgaD3t778oBH7pu",
  "952J+apN6Lkc9f6RO1eepESIg0F2HYd+cJhEuYEoS2A9Ylz0BkSENyWGL4/AfH6lS7ypHQ8A59tZdgF0tNvxxuHFGPgW1GhfhPAwhdM/m3a3PHY3gYcoue5uexmZsHe3FwDrbxjPrDiZCpFcO2882aOc5nHvsl+TR/pveM7dN3JtuIZCM21y9lOoWLamMc+xiVUOT4+rRHkApPIqCX2r01/+1j2utKLx17HEX8dV/HVcCh39Y6WQAybh2Lt0a7zAYndMw3Rg+seucTReO29AdBfw97g8DLgS9nz+RZLA/mY3F/IdPdDLjc2u82UvF/D1y0v4A7877t+I+VrgycEboB4LYmMP1WLdI5UD/gNwCyNgm8SoQKM/4A3L0Dlra48Yyo7gnRlfgS7nzTSFlWpuGXqkdjm0KntNWsles3OoElLYOkuzzGGTlumaqGqlXxzhnaO5K+PNqovi9H8yW83ZrilXwHJ/WDTep+tkYSvuYO/IG0Y3Rb9VQweSB7Cv3M3IfFAlDzNCeyLybAoUbxlxMjDtMwcOXurzHNd+SvzxZRkRGOo2spD1mNi4bZc6F/dd0YMr43oXY0aK8yspNnnOsCFNBLKhks+SfyTjKjH5YR2TH9Yxee2FibBpyN1aAZis/CLXbeB6/wPESIY9sKUgYwIHewMr8BluIIJRwWs/s0eoTn+2YgOxCnyDrTg9NTlJW+UmYG9YckDRTCF6lGdiMianQXSWh88kJzWIAErjtizaaL0bB+2taOVWSzoNu1ujHfx+3bZYo+Xakt8euAOpSACmmMP/ViNf43m4xNOALiJSArlsgtnDe4Ndr7J8sBDlbSRxdKPj5WZlAF/C3Xudvv2LCCeWs886jn9hzHiyzxL85AcTUaCh7adZNost519cbp+/opWYay/Y0UW2RwU2oQY9bCNS1KYVyxGoV8EKM3pquDIt4RDDduQiowgDEmY4eEWYkmH2kpNyQ8RxDuxBcpYRaRwgkvhmgIznbJhVSLAjcGSWGT5udxq+ErdMnoIR5/ait8QXl+2pXEf6W6W9yteIwZnNX6PgGs/EvfB0KYGJV64ZnA4fjvqq1OCiNDCj7aEkQ1IDVToIFS1631Nf+jbGeL0KOP/i3ifc/SXzMqM9tOnKG9vjL7X23gJ7NLsjVvfKHO+Pb8c6LJN0NZAIu3yL/oSEzla1uMJQNgrOiy4nqjRqWtTFSMRf8aYNiNydIW+rpkvC95XDo8x37/vvcCmBnWEPSDYh52WoI24Y9T2mUcHvac+mGz913NjDnIwQ7EqogftsA6tt4oWvqs4xCrhy07ocA7bvP7mv2XCa1iMacJNPlmYt2z0h5df9LQPPqmYvvUrZCQIxnF31KnuLH+7s2WB4l62lscsf5/6WuL4lAl2D1tpxKEG+v3RKz5pZRPy4cZ0JjC9FP/QXfIFMNvzJ4DAdlTxZMS5JvSRypWy40GdlNMugRBfTqxc4u5I5K++ZFiZpNJvpm6Rm52CLSc3OwSFmrVqK3S7TR+4YWceLcQ37wSzwLc8ILTKq61bOLpNgiFOTGAOt+X7/9ZyIuV6LQyrtl5jssM44yL+MyBq+43qotJoO0LpUWJLDcLu/CC3HH0rVMHEJhb88r7Mmbwf4QrOEv7ivOlRlMyCw+9s2o029FvV8mClnJbtngV6On8rNlvKYEsBWzhYFsafVuGUBJjbFpWbdzqa346pVr63LI6WVXn5vg6j9yGlWsMhSwAc+qr1S90copnDahlWbwcaMaI/00LQANVE2mKbFTc0Hdxhe2Hs1EVZ2VSNhfbZlolhdxCKRe5dydE05+BJ6eyu/GgpVRu5Z2lFZGbru93RkwN8Gtifc3X2dXVhecfzW268Ebq5fTmjl/eVSW5et82Q0y6HUJd77nBAnglmyMRw6rC03y7Pyqj/dRRmz8Dyl5tbWnPqrMrY6AG71euKykg/ZM6QhtNGY4QW09yF2hFeRAc1msOilLKntKBG/ctfKkpJUxKYlpSOx8KW2",
  "mcSf9YZIEXVvQ0p80E3hC8aSf+uh5kYWqRbwqEBv0/Vy3iEzAqQU1ZaW1HxfWddb3Ye5onLTD9V9D11cVFWBuzyMlTr2w379wuRR4wWM0tDxIXRRQ7WpZrYwZgadLc1KvasvrFzApgWSiuh6S8brOthJvrwGcmXTetOBvbtnzyeBk3p0xZughRGFyDRbCO+pf11AfUYXp9J4oYSN0B14idka8HJ3tFdedKq9TsuEm0o5f0x7iFhX5rLB+wrAlwQU+ntJ/iho+mFjA7LAoG6m4L3pnb4mMkDFq7wENsdKytLc7hhhER++9Pa+1MnvsdQJo4JVYvcvErt/cVX8fb7S/Rw4y+pD0xTk2/W3DWuwLi09lFmMTfm5vVMO011vwCNV6pvFwCs3BvaBTLnRTg91IcSkaytuNl8/dm9vYMT1MKMG4AILvQS16l0FSP6ZA5BU4GtU2okvYwb1rtLGuwA1rz7C08JYskTHck2rhhBfMZVPaXb4z1xZlyrjiO+ObfL/HF8BZGd7PXOEXHtcZi/uiRoY5rDfbEiUq+vfohJLJN0zYz2+HO6xFbZD1pDsk6ni+ciIay3rgHyhUwzsOxUq6BYlWmPxgcNmmQHH6HUZO4m8fGTcE2jY8CjjAIQ0QQ76I93YUQdmeoSt8Gt7W/bvh5MgFlGILhexMpM6Y+c05L3yOuctHdXOTGPthdnlvf6iFODb6tj3JXUu0lLCZKkTb9BR/1EXOFel364mdMOz0ZgzFPeUuwRgP7ctdM5KQUShzfXwX48MlNt1BzUozh50KkQtemjgsKuQDljAVkPfQMN0jjFcQQOMAzYAOuWptz/JGjaf91O9O/UtGQAmYBldpT3O0a0ir5109h+hGRr0h82QTNO4XBEhXBa0g8QLvshddl16G8Jrz+/9K3cST50odzdcW/OlhlvShJm2tDJMqdRHnQRtdpoO+n0H//Su3HK40pVmRWQf9vh5fOtXGVztAtS1y2AgJE35VWUOByxAj0d0c0S80Vrln8SnZlRGTPBb0lLMOAqwLbCJC+xHWn+VlxfQ7lEoOMyqakEVKluQ+nWd5HbpOqQ61Sd/OHeSAuGLxN5jjLnCIfMJGy7J/YDiErmrX1V6b83I4W0mwUjmyYkvaHF1jhwy6wrQGqnjXfU6Zc6cgTblHsLr4cvKbHeH673NTkfh/HHpROcP28iBCwwov25zfMxihe8TnSffNB8aesN1bBdd69L13hgjrVzhX/YJ86ZsZg2cwrhF7jm5u7jBFCSpgiAJPI9vr9id7Mr0I5OU+My76tvkIouinzfVl/sj9nykcPTO1PV+A8YvMOngDZDK6mn2zBXexIFXndSaDg75qRkk9B+ShGJycU1FZS50MiKvM15x75ZvTZB9Jlmsu+XxrUl3m6OlP/VMS7Hujse3K91n3iyLus89Za/afSET5PzkmdbK8BNheBYJoBKevofpbm56hI66m1ueaczV3dxeeHlPmLbvwAkWa2vxKY9/gELBv50svBY3opirEHvOxMhCNdTRCFMZhdBVIgNbdbp0Ga2vguRLV96kc6gs3eFGfMp2zYPSwuS5ulM/LeZzRvAgUrK3Ci3ughw+BnWz0IOwarBdwrtKNQ9gL9CKncMo+jlsEgxdXORoxr0b9JBQFImf2NoJ4/SUX3h2meiBAh/z7VnY8odVe3w4XPa67zkyOD5CxM/JEBZiYve5jZ+Of1pYdtco8DGgA9hXfbzA7/UbdsB267LOwMWbD50hVY0Nk2ToOJV0/5Enafm1s8CglfT+Oggm0Y36tHOk+6jHTqbSBIZhTMUp4Hg1kDLftGCWNtXe5nP0ji+jKvNakTGETH9n92FhJ2UAZJmZbn+hgxzbA7pHVfXOOSyurKfi4aoFo3ryJdc7JQuGssTThfW6zBuLQaGwDB2TstDmgqNYQBsPiJo2yuAU5mSQoDzG7b2DIBOUL1DsWW3rSCYO/f/Ye/Puto0sD/T//hQw2kMDLYiSvCQdKhQPtXik",
  "WI7Vlu1khuFEoACJEBcwBCjFkfjd311qxULRTnrmvXPenJ6YAqoKtd666+/WsFx1ThYJKfWUR4W0tTPymgX5LNJ6MdZD4NzwTkOQCdxRgcZJtqG0GZGN2HMasIHL9rcvj9KXgZ53d3cSFilLyUkYZB4Y4l/lk1GLKPayJtkuR9jX4iAQmKwNhoB5cdVBLzuhjAfA2nxAdCuJHlsscRuSn03SzBYTZBwEFtZauAy1/dE2k5ouHSa0HUjYebRHdAThfvyznQJKUNMdlXjh0b5EcJt9QT8cs256G8+jRdxx58IuW9nLF6+369ZRwqes0U/xraqu1u7NPETqoFJ3UOQMGZxNey0UQhV/ujSstRgHFxdMtMQAm9bJumS4St6KDFHrrec2sTuO1BopiSJt76WW/JUqNQl2DSivotIdlbkNZP8hkjv1qlVRS5DjqlriVct+dfH3LSZnQDrCZQcbEmnrZMPLC6n9HlNeUhgieVQy34XXtD+uk31Wp+XeeW7m5V4lA4RRBP0hBMkqMGkhCtRazD9oXGqdvVZmf+e0C5gN1aL8hpbDEnTUUjNCtlrtfc49yE8xnhk7nAX3vbDfSprMlL5j16tlcJ9OD0i6beHqEwslppKVXX+XA7bF9LchyKW78TiLHVwAS98MHJDvM/MVh8DwEZMk9aOxYPOeYwxGEgX3wsJLAYa6QYaslLxM/bIWQSw0TjejHVnz6Cn0bQSZPnA2DVjv9yIZ7l4g8jUIvLmpzq3F+HJ+U+TR+ywh3Bn/hTC1DV6Avu9W5EUIjQwTaukps01hWX/XS6pmE1fkd4Sd1d0ypzCQPqD4+2rWcpkD2TrCPJRucHWLqhFVsx+wSrJ1b5ezCy0D6SfR0iDpbnGxkNVcf5lULhTvP5EBCMc+ArfPCHJVOD/K/EBSk0eI6yMG7DVX1cwHpDMdcIqVqkQN2Ayev9rZfnoPiy44qfN0ZkVQP7O9eUju2GShhMYkqjmj8CaxLmP8wmfX1hFULCrM4hrLyQsJrDHJMVBHTCJyy8h7UZ/14nKllqde+RS46oparrnAxuS5ggB8RhWG1dfPsq9CsrG6jN2UEg/205xL40PGbJX2khBPrO30rLxQz6pmkOuWemRM3FSUwZkozpH5zpwWmdKi2FMpGn1VV0XlYCp/qWx8K3svq5W6Ll7A4lorKsW0ZctstqpAYXAk033VyLCmkP1WrURPbUHeuZwutmLr8is1PT3+G8POjTbsBcO+FwdEIqF/P7YiRp/7uyWUKSxIKjIhwPi741WZWh2WepBLG4Ug+VNWPrhwUYuTol+SzsW4pA7FLNKi8NloeI/O8K96bkPfQJO4y8tmnQuG9jK99FH6le4hca17yEXgusH9HRAcjvWvNPxkRfOhtoIw6ZRGEN/Mm0fOHbEw/2XC/Afzg0g/9LFlyZWjYFIyJnx0K/LyYY1DkcLW+NQ+fElovfzlI+KjpQJeD6hTw8PRJqFQWJGYU6saGBQuISB+UjrUoswxkNqfDFwAfhld9A5B7MrjWhc9jAGCZljumEexSIn66lCh5R0jvrjtkCeaXulVqPhjtnJDURYPX4tmMUeE3aphAuqpSn03yC1LqHpYtNnzpjfsqDiaUnX1sMLErk2o8ymtX6APBtuTE2jrN6VWzlCtnJXNwfosym4FuQYBKR6gcXtvGJsQDIj/8asXd9zSfNFckhLQlDLIiEn4xkU77W5mnRfc2OYmFziTV7aITNsfVSh0oiwFbVGfjW4gRQCKDsYuSaCSf0HFuCMPOSt9+62805S/Ox1vbHugdFy3xVFdfnA/j39bJBj/X/xyQOx46XGnACHQ4r+BY5rmRmEmsh229QuAzgVbp4HrFpCKDF2rUFxlr5blxJqP24/YSirk7IrsweM0i/f2MQ/NYz7A8lgh4i8iTlMuFpXoEPYGP7LiApjaYc/gdJ3FdG3AqovsYojO3oQib+LP5DEYyNdwQrLFYJLkwioF6wm3JNpE4BI/jK/CxTj39D0J",
  "1fiLTbOfwVjYWPzdN15qQzjeX0WtKCBPnay1WLbfh54sbVpD4Z727zWYygzBVNTrWWFRG42ICJ6z6M14i+2qCxzNVXSBE202LFvdDwfH0rSlugPnmK7lOgMZtlYyj+EktyJKR4uRNcXkojr1LhqokkYjUcQkQmISlW1UKRunRBx4N2zfyzyZrXs+BO6ZeKDV5EE2pIBy+cZFJqjlcuZNlWjTDRBrGO/aYDy7Uc2dnv1Qbgke2o3gg2UwSMLPoe4I2n7gAbx+jaky6NyovqiXhd4Yz1V/BotRnqh29/Evx2xAtEkvRHOMjUsVzTaXy+AgbPfuR/HnljsyUySJxs08L8uAyylzliqlMjypMsLQpUqIhE8uehXlbUzyMw2dwwSHxJmucF4Pk5xgPjnxFfRUPegHPyOSnIAMFAnXgEZtwpl+P3M3CNlsni6mkSeUJqGITEX4ehGx6ibR5smha+AV/U7YVGw5u7C9XcPoGjE9b3Jtlgv9jjsA4h/HQEqoB4Rpr0eBrwdwQMRbM3UqvSNgUPkWxoY5t+gFq2MHm5/j8Ti9k8rLUPvy6kvzKLHg0NBXTeEhemJLgDSB/wZZ3goR4G+ewrnF4GJYmr7QZiGkG1Tuhr2wCRJQ1G/iKDo9vVtVAi9qBv8QVWnkFB9kDv0wyTiTF4zPLFicorcCNhsGvAnboQWyi4B0e7KzK5fCygoUz2bsqB+zWjgPpsiQYKUMIeDG7emGrPokwdRfWc4zLHvUAX7bRcU5FnYlmWmZheUyYUk0bGPBJ8DTtIEot+xWxbp5vE10k69kcc8sr8YLjBamyIb19blcAILHtGPvOxwtZUCCvUfzR73u8D9CY6/9u5elulhtWfDcjtJcptoW7tpig+jtVXYIFyT1KqZzR1tEGCOZOnZgZyFTgGm7MAfbYRISxWrpskA2sZhUXjdnOlMmlCIrT/A0Jg6VtTI50HYKbdUn9F8FRLED9h84Qcd+ggDFPY3Kf7oKzY1XoDAiLh/2mPT/yNvbu/n3yW6+seFTXX1SDsJe3jdPyxNrO1W1lcAWzL8/UMiA67aqtoduVPzYFkvwEy3BU8Q1I5CFGNdDj1M2APytmBwvae8lal54qX2EJK09lY0GNa+TSWgSX4Ld/CAQXJFy9B8ePLxz1YUCRAx/uEt6p3dLKXva2im1yA6/s3SMTNps1JW3d4CXbWBcas6VvF3ZZlu89JpOd7yYUypb43aTQFs6dah4IG4uK4G3lX2w6ZwXMmrLlJtRMgoHHDJKkZScDqNsOV4TVL8AgT+N72auGZ1HK4IRen6Zv33E4Fbwn+uGEotsEcwqLHAohC9M+9sCNlVYYX+bid33JVa4GWkrEJds+bgxbtHeW1iybsl2prI2AH+60KYxf7fk86JKwqZ/2pzdtBPi9mmebYH6R7T5JBo3LWkCozLJaNP3+ujHdEVAYXBaf4qBa5jE5CgIPOVvBPCTtYEz1rBtP6lQ+mACpF+/oNHRpoH51fKIgBZeoJqB7i1dH66uQnV96C1+BKsbxFJcaqod4jXrGipQD1mJsclnBW/KL3dBePm4C4JDx6DaxH640u7Pk6DztGZAE2qt2ai++LM2/xevX9Ta/EVKYyCTWVzvGVG1DJb1UN8haim+yEEgQ2DnR5wCdva7NcPgDeVsodmJc83WziZ85v/OhcKcRpOtl1O6cvLqKahEMykFrf+tGATNgWEYRFi9DTEtHO04vzpQHatSbsy3lEQIqwjzv6gJL426td8nl3LuAGfW4eq4OLr2U77gWSq4KDaBT2HG2a1Z0AFuBf8wmrFDhYvNEFerF65m0OQdzdAJHvGuvEp+bd6M9cBk6K75za1AkxlhOByr+QOKqAiEaVUCy5RgZP4kRAl1RVSxsRXg8iG3G07LLXhsBaRQKEw08YOA0HisMOkT9yT8ifRLUbgbddXCSY4uA5ymGWE4MDN9XWGBgSIzUW5x9mhdWuGIyLCJQl5SkbULtZ6PZDSry0pqZZtssf8e",
  "PxX5rbVmk1WayDHGxTxYqh3K9oEMHwLoI5OY5IvAEQln0MDGX7CUpJS4kL2OQYQWBqplievBVFTKe0H57HhS0l20891p84pwdWOJpqv5Bz+QL5FC2K8n7b1JPRcxMbgI1QqSiIpGanmJSRUvoVojarGyuSJHoaoShShVNcn3RJFvrPRbqWxv0qTzPGnygZ40BZ8Hv/hU1wKb6o9MTey9GXlS8Xn1OxxMiSC1cFSD2/ZEgaJPmgIopsO3NU6TBNzUP6UykUFKNciw9P6eBAPYAzNK0Qvnu6MaZz8auLRIx4XosOE8ltkVBvK135pp64F3600whOQ7+D+3WPPWG+h3XAsPe8e7iunNtr+JPyf0k9+L891oqE6JtajrlFyqh4diP6trqFGKeB0+JSZ/udDxL9VZsBcS1fYx3ICITYsTYZq0L/mZFEpLqaQF0gNKO7zTOu7f3Q3+2SKMAbI+oZVVjoaU1oLJEKAEYndKyAHhVfN7oqd0WQrVKd51DE7Adw4Lzt+8ZBO22vMifEgpguQR6FRpP6WuU3SQS1r4Asun97QjnjBSn91IOMFslVj7Z943xao8R1KOLyrCOCiKPZH05MrS1W3to4S/XkNU1G6lcoKf3h/BImDE1U84BnZn2queLbp/i5xdl3zbDR/EZ7LHiu4CzfpS2rqqH0LNLHpCyXKZzyt3ox4P4tn6eBAvjw7lPGo8B50sEd3TtKveMxTm+Rw7IgI4MvM+0cVgytrvEwI8mEbeoL03gMMJ8zDREeMR5mwI0rYKGb+C1oKojVFieIcsglS1TVDz1H10GAVafw23tCe1FsFMtYpXD2LZjxHQMrny0np9Q+RppcKVpFK/kb6AUSqgBl4f7YUVfF8AqSBkbuNW0QGU4yCC6leYfwMqe3TL+I2G0EDIp+jv4KpcGguZc4HNdZ5QT8Akj8Pc83k2YTJ+pAhpxE21m9ldNBow7QtfGtaehm1lqi8QUjsGlvxl8LAknWc2ZNU8/s3d+4dEwuG9Z8XKEjSDi37MwA/jE8blmi4m8RxkP4nVNY0/2xz7+5kB9JgLSjSSZqC81grkk6iLXCZKvmxJJ/F3S7mQ5nrYbZezaEzR4IBWh8p5QNggsrdDWbjFQrfjosOOlKq/fo5K7V58L39bE1ceDRkE2C2XYHlELUJ8KU88m+Lha0sLPXPq17e9tXeh9HQf9ITRTK25WfIv2CxCerIHnRc6VkbeQ8lt56UzA8mZgAvgDwOBL9E+WQrZE+nttAoVMXsUFVHMxue4LRLBVewU2hfmTIRSVYq+C4/Oh1NGm5KQtd7Z4eutn9J5tEVh7FtnSGfOEO4qcCbhKGs6O9vO2/2AEQUM2cVX94OY60q/F6m0uw5nLU7HWY51V6uDVoilEfE+i66CZpRe0n9k7DuHwc9mOf3nd4yDN5vE3DN2i0ZaIPzeViD8LpcFYZ4GSFKZJZBtOYfpZSZk+a0Chq2yc5xYhlYlNgVJO3x48OhvvMQywRdpWSGWnFJH/mohaNBtjOKX+0kmFwbaoH+bJUyTe8f6C9lJaSKFTR/CbRCStfzHcKJuXJcioplaxcKxkAvL9D2co9ljjkhLuT7XFKVilg9l3Tv6TDpJ585PwzDPurOZ/BA26QbPrJnf/qeY3mfYwIdQBpRCUenMWppBbA7YS8PW/SkuLYGosJh/BAk/g8Xwckxpwghpe9/nkdw7dF2M2jxDNhIwpf4RoHBWr2kaBxSiDptkDAziFIRR3CHQrhTY8RN4MMQxiJIM2vjcwjSxu3gmXhpnQnYC+gsTXH2viXbukigftr7B2nZvuS4lBir2dxP7Jgii/FQGrGIl9ij5rho0j43pU4vmTRkbiZook77pWnSvNFn2VNwsJuNwuMZUfLtdmgqu2+mA9FS1KvaHhsBthY+yEppzaFKFEv/Ajx/jIoocSal3ko5OU0I1FHY0NIHvydsIh4D/v8orjmB1tWvcfCKBI8kPlbECWE2+88pQj2KzhMhX5WBRcR+9",
  "B2KWEGIMp5xZcRsVgHXXRHF0iCG1sBzh5x4eQMJIxD9+oBzkEi1XPqQtoP48xsVxeMOqhxRtqv7iHxU4i0/vvbDRkAb7Ttjq3S8FqHZiQxmasIzf51dpmosew7KmY5yGtqutWUh6N8Nxcj1tzZPrYU4Jq0WfBntynQtSMq/nNUZC772fbevdoNYO/sNftoATjWl/1J+yBO06T+8KMXm0gdTGsZd9SHoOc1UQlSKTyMdjUmcBwQRycBc63iRBTuO5M0BgYr8Qhid8TBSlD8cmpQdBiMbIYotD8094fSCKPYmFo4Sy3wIJE4dVnE1WpRmJzw4Z/woVV0GuVarT9vYuiI35HG47K/GwwqpJvEvvWa9AuvrPAhCliHD4/7BLMM0xC+xON0CEUw7WdOL7Lr7HbXKQwvU/zdvjzs/e2CcsUSAFromZRVuC0a3MGj8jT74borWfAtBQoEWXd88lgoc+3EHVWxJcUYxB6VgIpORgm+XKCXzSRwlTz4zImbnTaHjlOvmcppqzvwaYtDGoa5h3HDWOTqZT4KbybnQDazTNUZeHbiewCjGmqw7g7pfnkdK8iUPr9X7Jfjnv/8P//hdxLrf83k6fv7ykf2QGxzG6zbyt2EoOjkt4OMToNYcMQctcR2IaYBljsYwBX8JWGXGnm6WYDlmlxHVsluJt1KreWaoUbSWZa6Nyj8miFTsdU9Gqs3We49lasVViTmjyJJbrxrBDmYaUhJuyr1Kb6DzNtkaj1Itdu0A76YhzmtRepy3K06a6/mMBnkSzgHCOMSw2zdHpArbzr95FtSdMIUZnV3oN7oaWOxs5513UevqfoCuyAcyLLDEpbIGhJWd6RyNzPNmWPO9NPE0y5biERfGBVo1hrm67DFU2vqNa0S7HohH9PdGGLCE/TvIEOtbiv1ZxelMaDoLiJEZCBPE38vic5ktIAhlba42S6smTHVW20Pg4RQkDe0M/gLtG7DEKs5Dt8lY5i5EqhNQ6/g2TJR5g4yKVgqzCx+YsBFEgCWkl8G9nJh9YVQo9wijKeTJjkUT+tlYx0OqWkvJ9RUxrV3hF1kQ/8I4yOvM0ZM8j4RmJIye0DOOZIz0t5ebCOqbTJY4B3R1FfDU/RJumDtAo7izx2Si8ysVnz2IKrWaIXvlczb/8bDZDMKl5NkxmVh3zuSq7GGRJlLzRnXDP+ZHRsULhswWQTKPgILxGTnRGj79kHQ7TEaY5X7kMBPOvkYg+x/gD6MJ2OYzlAu5T6dRaQSzKPLSKO1Cm9ceZaFu7JYnTSYRxbazeekSzJasI8Edy0o6k32pZ78VpjT/LrjLsRlqdMSQVdjGkrymZULRpC58I+xW6aOCf0lrkV8uMdvtAaUBklRTMwT8dEWypRgR74S6GPZHHfoUDgbEWzKceMjqnaNETzhwyQp4opo9HZTLACHr0+pBfmn4Om486KalN5AyTKIqn7MOBHb+ibVV/P9QqRBI1Z/9eur/OqOQYHtEvaWeCr9YzFfwR/gJ90yP32iweh6MMqKWk8l9xu61xqRV6oa4xdUmtuNdm691o4iJjPhT2Ef1wgHmL56K7IvN3cbZINHvu3ISTivlCfgyGQ1vuvfztNJwYzyp96auvxvcxiMVZSPcsxwT8hZekeTeucbH9/xeauNDYYX8d/reKrJnxaZouVO+4U6khcP47TScO3DrODnqELaZaTUwkzeCUdeuC3JHdvsjMEP+4EEz2KdC7ObpsYezqNexc+aawb5/eo4zZ/3ctQSqm/8mquacIvfXYCWVPNyIdvpSjoHpfwk7oT30RQ0GL9L/HTEguoPB9CdZbcB5k/sD0VCgMkr1a0VFnJMNHlNven7k80Xfw/2u3p3BSs+5PuH7GSeH21JjVqGcZpL+7VXu5cOT4E6MYE5oJdMo3xh/yBvvie+YvPKbTNTACENN7iiFeCU4GOrova4DRz2F0YzpB5EgaGF4yCtbKjEkaxwM4hXAUFk1H+NAKt1U442jcjBRcBqZ+I+dV",
  "8vehsP0J3nYzGXYEjAxFKfGWF5FKzRpk9f+1QH2KS66JxreA6xBWfPc8R0jwcEz/NaSxcVPLStp1BhW9WJW5cr/C80fw7oFVn8gUhuaRVOIXSfW4Kaio/SEFXm6RIPK0idp7Efst6bpCO0xQyvLEmG6NcE7SDlJGNsC08ND40M8C6gDs3vu0DnUgqkUd8IMFJfx+DfOMghLM524BQ+BtQfsHlXzGDGg0Fpgsx5vJdKM16j8anaF8xSZkXVcOzA1+OH/3Y5PzGCdXn70YF9fH2P5IQXsLH+0G7ujPBBpg4XxLr9xyIBeCF1eCECwIhOBCBjlQwPxSOXhjPiPsckf4c/LNhL8dd4NfSfdOhb3tBzAh6IsO4xDpWaVF4Rbh8m8DhuZGrzLS3mRDAXRAAZW4Gh/fn55TuMIZMKiT7DF87khgHyht6XvLY0HgGoXaJ5V/bojhkDfBkouI67aIZ5S0hwXfFUYSUmnCr9p7V70dmdKKf3LSK/l405WRhFfBXXDd903co6sC5NF1565lO2/CzsYPXsfe3LszHEjrHRfRwDMMruA7Q8qApzGD/tsb+mtABomOFdLd7bLBqNdzz6QYHEqnWoRFlkJ8KH3K4dkR39Eh3834RF/GIewVrjditmDfC6Wvc79PHmYc0FwKvPbvp4wW3yurk8OCOhm/UFQbhLbaAIucssogZA0BPvkgr33sFknQuNk2MMCaxWE8FMj8vYATsa8fYyncV9SqEI+hWfrF7dpK3bBpqX2pvwWRN2xaal6aNK27DZtKkduXdG/Y1rHpuwXOeqWy9ul94sEKV4iWP3tDM3ydxlctVsqi8gEVPTdlTCxgCJdcoCRFcrGCvGmVZQnSLEeiJpUhbXCktMP1jtlDK3hfHzCgvf0+OuNINDg7rN/YhAaKiuWhTRlCTQ2eu+ZuPDMVNH/x/jvTG2+mt9yZ3mszY5fZ+pRQeOLgq2q9SNhUuhNrL0plxyN7sU47Inbl2f/rNlnFOVm10czzU7PP9CZjrUTHJnVqu9Dy1on5QFPoV99vqeofSYoy1QmhjgJQ+9Jqv0LewY0mBCLcaMZBUzg2PyMZpxMlHvFsEtMeTmmLWa+Fv1Gp2qYnEDIw2Aa3NDZjCke4reRffQRFW7W1yG/Snlm36OODSDri0VzuRLcCw2vd3Kxf789T5chT47+jGGTmuJDTGBq+gHiXD8nfT+Qo5YdD6eKGb/lUA1fkbsjnPkHTGBWwnHQ+Ez5B8hXubHYRW9a49ohCtJqyUDE9qsqK+u/xLqIuhOUuVPsUacGrAAsBe5Qla8z94Usm0OsFQ+Trhn6QGvhbxsUwDwewubr7bvDbArqAO7Pl/kv+dAlfizG0JOVT8LGOzlwxj5PJYDHPYgl5pR5s4RmFXU0kCD6mKCl91dzOQWSfky/ZzB84dlXsTRbH1Z8CBHjFZhUwTeb2JLzsocLi0cuHBza0sGOGJm5MeasJPnleVUekpGGP1+rtx3KQiQNl9lFBQVV10cCFss6FeDPlSGEicOYDX4khdH3TK4O0ssu/6qr4sypx8C4HxwK7rAXYIQqwiGgjpaEriRvkXbf3rgU0zpD9yQhhCCQDKJknU5U39K5tTaWc+t3FRgWYbXgpPfgIwwjljaHOOD1I51E8xyyF6bx1G869TQoVe7697e8OwsvRNQGXGW9ewYtKsP3CdzcxsH34woK9cN5YkWdOFg/C6xDTzF+pjQZVaPXuVhsDrWANiXK9EDcpSRhKy6yCUWgSpmke2y6xP4U3yUC4Cw6ScejAJshlWBoHIgBZodC28jYub2EZxPKYNlZpsJ7e31lgSxqY9RGdVmRUYtUWe1aIOS5gtK7jgGlhykY6pE947TofGEOjoD97vJsiXlBgdWA6olzH/a3ZWgU2bWQCX3EfXyDgEf5diTJ0sYRTVQ8n1WgUSA264NYHgqtMbKTpDi8v8T7L5NVz197b+p+dzZ3ezvP+FifUuvP94GpFaQ+Kv9zefoB/XtE/z3fg",
  "n1ebvq5fecb/N08zxlTu/5MwrwycKcdT2FQ+neHi7q/WTmMLq0Bs0VQpiDIbDQjZIUpy+G52BTsV1XBXGImhPbWKNgGrLJsESKN1CL88/A+Q/TvP3/j2Hy++iV+h99/J+Tvh+qeTmO0Ap1u0P4iTD9+SBMhLZ5iYDK6QkoWgnoxJW5o55Yjhnin6ZoUcySxyMu7oZjHH6XHoeRxt7XHGBJ2UYhQ7P1AZlVTLhrQoLBXbOsPRYroP5BlHR/gVUTxIMOUEjYv3qfMRhZu3CGP9puhBgvXfkBH6MCH2h/1YvNEcYaBheoayIdiczn5IIVJrk8xV+GMIGxLBpSLtgeK4Vuvx1yQLK7D7ENNho/3sL8pNwwTYSgU7QMLOmDaKxuc4RA31VsxZie7VZgB3WB/AHVaCYyjKJlmTK0yFJyoFqmDfwB81LsUrix/8EpL196tXl999F5q06u9XV1f/jK++lOfAa4ZxZeU1U0GUVqK2YDpjcaxJyOowi8L3fIsg9/h5PVvbcis2dQ2Wd3xbJIQWi9OdYSjJjXKjnCHsTjJKOuvY2QvhuJJuGZb29dkWRZqbsxvp5CxuTBQhrshkiVRiNdo2G7pFYmkg63CtjylWhkFqhgiTaLFgRizoJnrBIfZhPE9GGdrGB4grNL2hCCugMoTkwzM1iU1urvnXUBh7Y62iK3Ep7UFVaN7NIsuTq8+blxxA0YLVu4w3B3F+F8dTCtzDtNG7WJbkwRb+Z5cE7U0yX7UwTIENBITBuyR4jrAansPshsxK/Q1mpXYoPBDRE4tYRx558GXLvz1q3gbywgyZ1hBGa1SrtYoryMmn92NhrBkGV2yqCavih0ybytU6NhWd5oH8OYClf3gY4pSFphj68PDMOmhkNJdRzdpfQ+ggZETRM0q4cEWCRmeNDsuyX9DvnaXzmupwALG0CRWXEPW/lAW2s1LNy2UqFGvJJB4TvpvRVBO2cJJ7F3+7UPqW/TQdxxhSpdQJwnqGRrKh768A9dBYbF+U0uOb2pQeOKXhn83FYWudZiJAq2wkJRJYZSll4Iq2wp+HOcDAriaK5WZo15DigdisjTFVQ/0KLZkVSS+kLkCFY6FoyzUFjAdQKY8UCd6VwgGJDEDph4fCc8UBNBpP7kRIjYOA+IsxMJIyfzDI7HMpZZOPHNybZHBAF49wJu6oGTEaEQjUIxEGQMbh3Td4O2xTDI5O22EZxpUEW5PDGqdaQDkHCf5KooB0G62hGg79HUTxJWUKbhnjDOTlfLdc+gEMTislcoX7L2RJ0gKxh4pwi0FuWjob+8FMJQG4RkP4ddkQfiUyVEubyy05jLDcA8u/ewvs2Xnu3frBbdF/AnbE/bDOf+JK+0+4wa2c1dopJf5x/dkUMldLxETdSs1YrTtFIOSu1q3UlIlQMTnZt5InUoFmKJHAY/7RFNJLIOQGeCF+ifJKHhFv6De/E8tYEEhhLemLOnGDXqw7XKy7+sVSGdkp76Liv3G9JoSHVD6Mb7zJXzj/9E30c+ChfbDZfXQAFJKANawhDmtYHtbEHtaAhkUMJ45oACMafO3eayqmKBj4wZ3tuDPwd++ER02CYZM8SCjGDxN6hPk8JEl4KxwRLQ+aitmcC0GkynvmjqdMAL9Kr5mqXfDYkRWxmvkYPSu6ERwAx3Cu3grpibJXbpHx9TXntXYazv4ig/syy5xD9FtIZxPK2LglEl8/SNOBzr/ODZyJhNrBlkitzY/fYmL5CYjOIbyZqD8eBvM0jC7DLBfFZAl6Cf+Ff/iN2XOzz/0ShHrkSfEv1F5LWT5fjOA2gAmK28AApHdKcxW197ZERg2ZOD5q3oQDivtAP51ycSOZR1WVvJ1LXi8KFsjreZw2PgpmcTobxy27yVl774nswkNF2zPVNrp4lR498SKGNpEz1Gjw4pbr69I801BSL0ZFcQx2pcxrhRl4EmvJOcJGk8LfAqCbEL14zGYBSjQVog4RNpjRbFQF5dJoRE1GEfMDZTW7mqeT",
  "I2E5Y33keMxuQrDyNPfQXC9iL7qI0s/1fbShebAiRdCgdH69Cbd9RjAdiw77kpXBmsNbtIoL1e1syAxaJBBPIuFnzCr2QVh8YXljiVyuxbpkAhLggXNjRy2r4vt3/wTof/fg+dI5F0dCEwWJ/n8oIrdURmASSqUvLHT+/MP7j28+fHzvvHn39uOPJx+656RO0HmBdc4wEHX180BkVRUetckIBN4Bu8uuC9xfzyhz0sM/m7cuG8ZxXhB17O9QifXlm66e6cARiUiBvGK+Ue8cm8r8gsxTOwuwT2uw23EHc2zaXvGxkmtFpoWiZIRlhIAay4OTkn+o/4j06Cp0FSErPhrYR90kKeyxQivHYnhxrxxPUjuev6irjIT6Qju8R0qsWbQjSfgEfbvFeya5lFT21rgwZlWFn9SUroKZIUMpdhme1asVkaqMBVHsy2ycL15/K/ItypycmhyhyrEaujSkPHCq1wI13CF0TItalRA/GTL2FhfltrAo6BqsX9pvCp/iwJPZY9oMmDEiLM9U5p26DBnYtWkl3G1BxXAaAtGtSmtgbIapsfH8laqClUoldQcScDi5oxmRuo+g/HNSgHr83hciB4PsqOBQ+MYUm62l7iDYLfpGXvqVmKazAnXQ63BbHkjTisXgUAqZExvkAnFtHMoE6d1RFmfOTzxyxyOn2pajuuRbq2ylFZDJlt5iZrQdhBdnwPHuJSVZc583nWO83o7h9wtKN0NRJPy6H7xLOEeTRsX7Jfql+Uv2jy3SABSYz1/JSxw9OqXy4SM+2ZV+44of1RHLwGB+lTWPQDpIvMmAQ8sNXhIYOMp62fxQQMiGDu+1E+DOeu65CsU91LKYYQ6RTZwLGwjwaznMQbSAz3szENjbe7ONW5FnahsZs6rXCDCOb9PKt+ktbIYFFvgzvMyLLtyw0nwnOZi3KTA0KU6ayN4u51vlE1LR67MF7rUxOjnN4en8JiQOx9wlMjUR7xP5l7VTiP8BHlIEwf8ZbsbI5EucbRJlzWxyeYaJn1VW30NkK4CFOJ/AyjpvF8CZYV8OsDVmZWK0oL0Np1CtNlOule8IE1cImBcFFoCZEapS5dYOTWaf+YrsI2ItaxKQsD/sSK1zbR6SL8/RUpfuhti3V3Ud6lLyVuzMdW1vpl/em8q8LN/s7KzMu0Mp0wn1OXskT0vWMbI5jreyf+xsb/ut7eV/lGtYwXWY4W4LLShOvrgOsy/KgJM+kv3mxevtukXHb+GdMcZ7Ia8dVfpVWWWqtPH/LJplMdsMnRC2bxazp4zy5Eo5+Qisa9ga8LQ244rEPHg0NQtRLpGcpTYdS03Ck/j2pgKmkvO8kBe2EVfsxTovNGNXc/QZiuHsuu13mlw6067AMx18LLKRSa5xVRTx1+SRiW+rE8kIWlDAmv0r08bEt1lpFsNFnrp776RziidzulAkqV+b2SW71PlgcpFFRlwkOWegqc0lExfqUroaXXdMfuDVdVEH5+6RTi6mg0TKurrSY85aYx86/iLckaO6arjuLrmjO12OG/nvNbPQqMDm+LYqQ0uEqd7EGQtugH6IDG8LDTM4a+e7EWcz4XKNBuzMmeSGhiBGPc7sDAvMjh+IJuVRLTX6dW3elNqRpeiYwRehDJX8rVQSndxRKiBfetU6hklhBA3xdoVXJwf0tDbtSmSmXWGzDu53I+kKbfVggoGKggMd1nOWwaBNAyKWsDMk3m9L/Nna2cXR2LlXOJDwlpYOdnhn4g2LiUomaAFvURE6BR18UCozlGVot3cG8GBzAAX5IW3qzpXkNjeH8he/ps3bEZNbaPpKJLRvFbZDfTfon7ocMFhLveOMBGLfm8zv7LGcKzNpm1b+13LSjavdnn9xyyvNQViZqUVch+zJlEyHsK/yXQqJiOJLkOwptGCKOYMUpyppMHGrw69N7rJfs69M2ArrpEhfZTPJi1jCQpKXMCycxMC+7O7ae3fqsuMSrl+TDqYqIczTe+O8ieQohfwwRoFiYpXi",
  "MbYaeNEtNiBK1bTSc88EQpKz5Yj4vL7dpYNDq8XKGmukbZGQuF/lDuRW8pfcS3lRmdKYuqJZL84bG3lRsbfVHrla/gc+FKe7c8HPvx/Y+5pdh4Ef9XnxRPGlyWUO5NhNrbspi3I3s0LSltkmJdSykbapXyqvdCXfXLW7ZkOg1pvoV4bdfMvaxTt15q/hzA8+n2Gh3l3/4eGeyex2gD0Adn63Ku360/trnrJG45pmEfa8eNJx05HKLPsuweAFB4vLuRbFVuS0Jh328s/lumHxr5DrRkvubzAxI8jmNULqngifmMDmWYRoWKAYVGszafi5Z+TFAgT4ytGpbexkNmYmGg+vACOHTbCi8i3caisy4eC1MwP6v/B8dQvcmFlpZvS5G/icifBK5UVxMwUOl/6tULqQAseom5mfWuAbmYg3viX0YOMvawp+S5SgEGBcJVBS9GnE+xUoZkER9lvCuUqkKTbXqi9cn3iO3ciH8RQxYtKmeOY32bKNnwM5g6Bn4w4lgN9+LUJwyLKk1GcI61zeDW4BayFrp6jD04AhguKnqLiCV3EnFhQx7bduU7hqt3fXAaeBDYC/H8FYe3r/Ly/zGKpI+5kHcYdvrOBeurFCZwPikltcWI1yqdzvRVtCLAvG6idciVW6ILdYU4IPUF39xz3GFaAdGPtQ0R8pfjQQ2M4JSTla6pW8P7Fp+Rv6dYZixyXHnBersM0WgzHwA2hr/AE2yoDbqH2JjQo/A7/S6c5yPYaL11Ac2dBdBDGUXGZkbXoErmt6vZgvsjIuV74ajEuARwm7scy1gm+ExRjmAgbLkFTQVxdzRolqVSlyZD0T0kunj3s8h4S9AJKp4BnXf6HNhQq8PQDm4G0KcjelSaFixWeqcJmf4GbLj8v7ksArJIaA2J72M07fwweAgSys4sVnPrNHVP4UE9WYUf5Uo/xUjeQNAtKoKFsqXXx0jz7gLX5sIqlO4unC0ZBy3k0yCvEq88snRjjoc/vqD6MUpWe9+OtCbnC/L+AGm1kBN/t4X1oqcBV8w/7ogs4jZFyijH2kCWxRKlkhpyIt7233rfzZO0bibAyYxIs9eKzSc7PSkNTuj9Z5YX+IlfNEqfxCvFAZzzYOIzT2OmQaoHHBQg6THGlOYSoEIaSGHe94EwhEFoKAB13c+NZvWs7M2spwA20K3DvVYNOO7LPUlv8neGG03c7JgdTFOHDoq76CanDEBFfBwKx/DYJWKjgZdAolnCro1dsCOFULnjCbp6a4Ye3gMojVPSfsay2W7fehJz8ShGh+JxA0vgbI31jgbmFsVM+gzP32TDJjKM6hSkOQ53esHsU9KXlEotJB7JdsflvoSx2T46B2AOx+ODiWHpWqo0t/F6E77hcIQ/hBHELqrDjDvvQ7VWqcsoWx2mvT/Ibyk75QXJTYqqYb8dN74GrnMfQgEmffmvAL9iVHlQe5AIFsMrRUBDjqW7ZYkqIA/UIL/srCH/21cnFcoIvjoh6eq8B1frRAuqomPkR7q7CbBnk7YbYPGM24eTk6Z+Y2a/dckj8QsnaOWTYQYVbofvrAMX6dvRbR6yjYRRCpIFIPBFWjHJymsoKUEuLDkrYFi3av2WxiH87j3JNNIAti1GfWqRTW4PfXMLVezheTQUbWSWWRnKef4xFpkuFflPXgKjfeq822py2xVOYwzuHw1JpiVlt1kbdJDLUOmXZRXZSvUBTlporIeFyp7JCKpHWMtaRMyrUaKb49NxRJNPdlRRJwhz3XvBJIJVPnXPbfXqn0XxBJ86gtWAgzEeykWw5Dt6StggG4rvPJmqEqNSEqj5qUa6JRKX7mq6zNqKGrMTwCca82NspOXKXTfDNL/ohbO99y0BnuPNa5b67jX/a4Kby+c4JJRx7867qprQablcGNBdMvnZ4Cz9+3dLBfP86X37yqHycx8vW2/l6R5e93OgwutHJAvD8daqAgYtgN/BnngUdt9qeWjrPOsG3q9KOtdH1zfYRqu3RZcAj4Ivt4",
  "rVn0csRuhtXmZZZFDfl4IS8ny148WN9UbBlybbVxvZRzOZqg+yZIN8fkhMwcSxai655MDLuOj4xgS62Q9jCKLkdFgjSOr/IWW4ftvG/CY6LsRfO3Gr1vJqCP+XcphO8e/kRjKI6v9WRnGdxqe+hA8hS7M1QKYGhMe1BhcGT+ADWRWAxdUJvYXF15mwlut4vQ2CK/NnfY5C+E5tq0VqnmCS5I2n2G4Yxgg4K79lVFgXp+qModFu4dEMmxN/bRxOfkDKuMCQVJtcM+sa8On0uf2NawKJiKMkigSf2Iv+HupYzN7xJvqN31V7nO3uH5vNL+QdUus5VWh0Ls8+bz2e8Y+czRz2tZJKSJ8W5L/kTCgnSlYKn4m+m5e0VLea2W8rRtrw7cCIJtPlRvpGQtGLXgrH36xFjERuMQ/vf9OOjKGo/stOCmbRzah4du1fKD/DVyLkfQ5bOOKww8Mqf2qbmHOm6S8RRxplGSnPHoIT9zLcyZ1Xaaugy1FOhuRrZT0DsNHpf9Brg/m84QySp3DIT6Fj0SEkjHHYbjK7Ofl58vx7FMUUq2EbZ/YDSFw4Hz+MVCu0LQKrRN0vJzl0mTIFRsAzPGiiNp7ewCndjknbSNbuWviJpfG2z6q/UMp9cWKepc1BwXNBmKT1iiTcEICrz5KbLbh7IhXPxnNaa/XeKL7mLE+Gt9u73tElEWvmgOShiHJGCuaQmtuYKvDcuwq23C7oYeC9qEW/YtVEo9bjpSE1+qE5Wrb/RYlXmMqBMoYQjbp43QXFl2HfmCwSxszOa6+dDDFurMgjO9niJ8NJnZayvqWJ7y0pR/U7qiCwl7UYCR5wHlFiHKHNU7sJoGSwxxqXFRkAdgBvc+yPUtEjn0ohgekZVxBru3wsbGfJNhfhuQszY8hEvRsvXdSnud4GJKdfCpriSDj1U1IctJc578s2zPk0JskAS9fvEat6KEgbXYU7A6g1IW0iYwRIz5N7RTWV4ZWg7pcEF4/TrWHegs1hzUpDYlQtfXqD537aznZcBkRPHv7668q+pLyN/Y8f/jRd8OwcWbISNN1NUK/RsTT46vt1tv3+EcB5+9C/4btd93GqZ+VWDuclk3PlwdStyKDkJLFbttzvev3qDKDEo7T9tATX7T0s2hPRSR2+DunvIynLb3TqW64hqZLoMI7Q7XMH1ejq7cNXJL3XX+5V0h/gJ21A8Gq2yeXGjptx5L1/OBD5zQ6RsBlQN9Cw32KrXrZp+Q5+Q+GUzow8PbvLfdtzq49DeohsChN6qIu8gK6MEPXKy0RlYZIS9HMxQcV9sgK1ICCcu5ZM2qTJDXtSbIa8MEKcdUZMCu6y2R1yVL5PW6lsiSCQaNtIWcKpTWZ3oNfx9v7jiR4CRtq4lYGPHOWhrxrLg4VEFZqlXxIvVYipLGXalLF65QWVZb81Sz6kL7v7fusGFnlRkHz3TJhoP8/nWdDee0zoZzbdhwThWwhGWHOSQ7jCwYTH0QDrgXeBL83bNG40yZYQ7tbSleBIdkhjl73Awz6FTcAYPH74BDqe9FbBr4S6xngDBerUN7HwTNZvOuc9i6X8LF0ZLfuzB8JMPlFl2FFyttMocSNaPaOkJGDnHTHOJNc1i2j5wK+wjlwGFtheQFxF8WKzDx0KHHl4gRkxBj3uy87yHnfQcmZN7NvW3O936aY8FJCB0CSrHz8CB/vgreURt2ZTOGbvOX6P7lsi6O7qc6Q47Aq8b01xKBFMZlIZK29U9f57FfYbKB3ffxw8FrmIH/ikFEwMi6+zwctEJ8Q1l2yOPEyN2I6APyNf7G9xdP75Pl5vYO/O8iyFNVO8WXX2cxgmG0rKHhxcQu8GiwIkwGQfe9+yRqocQaLOZj+AH/VZA215XOtR3zU7g+AWVhaikp4cfUIShwVvUGozhvCSmPwGxUs4iuSSUIYVNC7mgFADykzcLImcX3bxhPEwvw1dGy5TzxbT5C6p20MnG/8aSrVxjojg/oJSfJ0I9cPri2JGSNEjMP",
  "qdfs8aFSwHCRdBwPdREE0kQ98Dt4ygWWFC3Z61nJPjUYgEpvQVkHBPipLHD4fCmxTj9O4BrCIrAsiwFI73NdCpqBTi+cfXqMhYBdCy+h1XGUUrHn33z3jeAUf6RXzjm9w7KzNGMYTNZdHe4LXZdzRi8UyioXhtGT/GcOg+Fz5XMEkID7YRhPs+SKKoXzRTYi8FSu0P126XTRdwoRVblVkSNNFnm1vYNtiqdOFyg3dDznDs/jUYypn1SXj76BeZQPscQonZv9e6lfQ+fwVb//JTGmzjTFq2yaF82StIIahZYtkgTcxMhidAQ4Boa3OyZHpuWEPT/DVYd6vgPc/wIRXgkGde7gcYKfMPXpHN5znpJpMgcukYJRT867b5wXr5CpbVJItAH0pXAsWra4H69pjSsg6zreTyoPdLjXXNcyStLDT3Oot16saf67UpIz2C+BHIejCjjtopkShs21n+9vf+OcTGYIAlEFFF6yb/4+I3gAqvmt83EaLYbOWGRC8I5+v4zH/sqvyxvTvQMJKr1r0g7xfGHIetX9pzxHB3Eejpwt5+zwdSWKd73Nxdx4ZasHoVMmQJOUAGGaPwgZumSrwfyJShZg3JwlxsqREinbiqS6d42WcqulPMV2auL5rnFTAAncXwisFzibTM0+YEpa8eQzPSGrEfwVwiEVqEnXwSkjZJoRkTOM/Ht6f0o+6teGnnI1rEchI0VmTLHEP6j5IJQmp/mla3jQA3MDYw9BHBf+3NJr/nRVj4rxbleYkr2YEITMHeLS3mvzWqGrvnj0PX44DVKrnHgYtT0Ygo8vhO3ksL13SEBz0OFTX0XfHwZnUOpwwzvNvVO/c9YkirV51hS3s/yxKd74GL6/oE9+v9258DDXyea1v/QvWj971+g6ZTEowhR1wU4aOABiRGU6KX4M/cWHF8GkfV1AYgIOMZ3n0iNksPf2Y/dt97R77BycvD84PSKxfvhcrD/8kIacawP4mm8x5LrMp3wLovUGzhAlxpAdabniVMHTW68AtnSxq3jSgecDhz530nBXBmFM5WyP/eBU/5X6waEO3vuDOOQ/kC1+yaGzfyC/Frb+CJCjEqXOgVmW6/VHo3HeJI4FbSWHMRFmg4nRy3kevIPpPt94J5ftHS8brlr0WOPtr28ceZyzyiG++vcNkbeq7M1fPMRS4zjEbtv7IziHEn+oGu+CH+Dvdxs/9M772IWbdhcOlZu7/mbXO6MfwQE/i+Qz+BEct/9AlZvu7R/VfWu3vdV9bzRgqnmo/h7uqOJYvOJ60Rk+qVytncJq3bYikB3/oMEfVdZ4vqLGpzb+dl9s7mxvb2sezilx4f7GsVfmzYFtDmULz+0WKuYBm6h4HExDq9/FFBZ/YORN2L5fGilt/sCUNte+twh7adj+o0mC0MPDHyBOAUfPj/tt1I9zyrM/pFz5X+37d3AtYTKkXj84md7CF8Qf5FWOIQ/wh/GtHuynPnytkPxpESrt9rv2uez+HCToaaiJ2DzkZddrPg+DX2NY9Xm48Wss9jD8UJuYFPLviul3frA/8aT6G7jM+Fo+CZKw/QPD+uFjnNjnYlLn0P2Oq8bvtoxysHHmpBN4QbRXzApcm2Lm3N3/6iVhn2f2nmXQP5Tseo6qHJm7CEVQegA/YOO9UxCXUaiJ7x94WuXtKC9Rc4R/FCdRHPGNczGB58b8sSnj/qx1HXxsnQaYFrB1GAwIyPUsyBbz2XiRfWjdyJ+HrYMA1U6tE5A0w0HrKJjC/v3Q+kT/HrayMLgag9ze+q8ABKTuHQwxCqHypNVdLqW230BHvm7DtROQmu3vyDTgzeJ1g5vgoAhiuCLblnOF8BZWzq2n911mfY6DE2opH8LtfKIspqVMaM+E1vd4SWm4CvnVKlJy3ZQTsD29xxBZzooGv5cyQ5pMQWWmnoLrBcfZhvqc1EvzYDfEb4n+HwTHXCCC/h93nolSUxCeZZcPONtVqcsXeDpGcyA4xNEF96guzlrTIMtbeTCf",
  "tRZBPhjDcudzWGtmTY5hjK0JEDvhM32NbVB1JNda4penuauJ0VGZGB0Zu/Ao+AQDOdqIvOvmR/jNl4tFp46ITjXPZOOf2kcKrVgqc771d296n5Bs4T/t+2Ta2g7SRd7CODg4i0e8+5EZaTSoDJyMDWhI3BlH8s6wyr6SZaElLMwHRVaSx/BAonOO4s+ZdyMC/fHuIy+2Sfi7t4NK0gNaOpgP9fimd4T9COhf+AZGRp5UD15O5yciLZ90F33/pHck7A8PDy7rT9pexUNM+7hRHMTuaSnVQS2m0dcgCe1v1/k5kmbGgX3jNBygK6N1XTqfPxfpDrzuo06cCE1lcd81kchf5Lp5tMJ1ky05dUhNqwZz3QRyiPpBaIP4qQ37SeT66wyXOHqQM/+Sgdb64hKM99ePkS4Se5Di0b9xlOSjIa+uDfXzEAS8lUBNQvVXt4u5FceL4is4bLn/dbNS6pW9VVeOkNI5rEiyUEJIrAPK1NvXuc0cWhECdxugOoNhMc3hx9dQXnoVfp+ozEClhGWvtrd9lPsT64AY+AarKlO2M1lf7LtVoAJw8VVCiQzCOTmGKSpcfIu5jOy5wYczyuDE7kmij0N2oIIbmcn31jG6ES7/oyJV2zyM2JfLd6WLjjHJqFUQbRCAiOk/WfktuCIe+xhMl/4WTZf+DN4wyyIoAx0tTAyU94SN4kjcqq/gVvU3d/roPyifPQ9ekqqAKtUnBSmjH5RRSpXuE5W5xplu2j5FK451/U7eV3tXumWrNFJP7wtCyIlE5mFW5FNvp795BP/xhZIMHveLXCfC1wgsQ9Nx7VrohWEOtUJlQIf8k+mdcVHrf2XNlfR7MKdjNSWwgVQ/qBnGrM6jYTKXU3DlIUvBS7q58xzZsVvMAARcy5NtM0W74vGExcYnd2t0Wz2r5xwqtLrrw57d1KCeycTUATTrkLwUkAUhKCKimT4gefM3f6kw0uoc+2++yK/fDENjxNuD9t6B9AAph57JIspHBdXI6PzWbh9UuZccrBfPrpSqNyUAsRvtGH/Q7u7mhKt10D6QfTtu7/WOSZo8ZqEf/qWpxIc8l/gTzmNffN5xa/G0csLTCnLhd29/5lhMC6mP2eMeRbobG/tpgkHs2vrnb1zhJJAR/8bE/IBJxM/BF1ZgftxIZ8Cbgtch18aJt+tzDfhPedNrG6QWbEBMsQYolG85KoN9yhx80+5aJWypXIs+LIMek1Kaq3dOBHd+IhXT8sfmiVZq7Uqxo3fm9VwM0iROOrwji6r83wIkkb4p7J6g4gvuxESIswnQ6WMMjdTCxjEKG12t3fVvNtq6c8eic8eyc/LHpngTHLA6w8iVvu8dmzmY7QTotAf95QqILCxDO1SzQ3aSahR4cTzcgc7PnvhlZHuuKMzdptJClKstLsj3jW8k0+ZU119E/2oozwBu8UuNbnZsUYljua2qqMTxelTi6T0cLm00l/mx52JNjfymJZPRF6hVOJU573KZvfyNotjyUX26efKWeLwYO008Xo7Ow6q06Wq6DN8cQ9ficpbyX3Cxt4JnxptsMRAv8d0zvy6DOBEgXlyDAh0TBYKH7WObAg2BApWpj+ncIO/d7eCmva0IgNo1gjqdmNRpympUQZ+OWSl6InhjochxXdHWUftE0aVpGCxCHytvLEJx5uGHtj98ah/tbXeOWtuouT4C+WnzSKHsOd2N9qcA6EYWBkCecKMGn+CkfcIjBuXhZxbi776/LF2W1pGaSOuV8OHwNw6B3KHbDaJPclpbl7eE2w8U03/Q6j0T9McBjh55sLb7wq0FaVdsaFMf7md97LsLZ5/wl/Hku8EFkYKfWeswgDWWDwRtuOiDRIvFQYTd8IwAxi7qaYy/b/yOgRrPvF4VWtv1tyT3qPzYyWRAqMuzvWettRpguDf0iuluOx+SKBw5mWglII57lIWOSORFzVZsQuE1Y95/5F9YvMROmresurtuoga47r24tGDmuudHH3hiYS8EyLq6PmrJRPvm",
  "BXrry31OO+pdCHQ7JCgxfIf+++Zqkf3EXLKFWjK9QrLG6Ul3/+RUpnIp94XG8if6cgr1kzFnmTF7dFPbI5wX58ejD+9KHcICZBtCnToisswwuZi0ATFOy4z8ojGLMv4Lzz6HyApcN0kfD/0rtBKxKemLmjmUzVgzThYre5DiqxuyWt2QP7z70D119FI4h90fncI8qInbqG0VBOBp5AJDU6Aip8LZpejnxQTl4zxMyImKg6qRlDxyfEs9+JrjTFPWNvaHs2FO49edcaZq8oxjrl0+45liEJ2tRw+84fmmT708tWdHPx52z7ofuj/K7cn/s08Naizlqblp790084eHm2bER+dGH50bcXSgAP8Tib828GfpMJnaI3ufFVSnNoUuFogeK1CrfK3cvftH+6tngxRp/4bpEMqwqpnQCta6kdr61hUl6pW0lbNx/vH92enHc8c7PHp9cn7ywS93kHWdVZ/Vqs/KN0X96JrHvs5ls3D+PxQIKnEZBeqIxWi8/aBbcXakA6hxbvpCJNw2jOEHwXGFMfy6SSZS37/vshgFM4pTQB6kaCYhyoxw37dEL5CPtURfMW16+/kgxUt0zqP2ntEsCmZHlmCmg1mOWCpzyiGZUi/FpZRcxsGisFOP+AaUAuoJsLlFM98nYgN2gT88CexhvglR5TzPkuG6A5X746TMfy1127gp38TTMMHEFR4c58V8MUVv1JH64FpX8xtlqGJCKjSWfC0Ko7ZxMb6Ba6zhAGV443TfHJ+8d86O3p+8OzwqHgdRc+OmtKH9oGZDS5dix5vAXRHFKmGdX3ulwWaVltuldu26Iu85sVcPca9qVcANO4fcS1HjkAPoiAeilYf9fsO/Gg0l49ND8bvREO/93YMOsOdoZeZVufFbh5bjgyio3B9uLN+HG1JVsZW6d9NX7g9nwGvK/cWeATcbB9oRrFv5uujjcPHXSr0/Ct1khRgMVy8KL/8WabhSzD2U98tFlQSLJOCmXjdzo8+31IpoYUoGHt4IBc7WgDwfaInYUYW1iJ2LFVREEZyKisUwd6NIJOLmnZU4E1arUWXovFEAoyOwRTtwvFBgnZBxmrNyyLiUK9VHtU5YaMrU3KvptoOvGWYFKaHQXb142dp5uZTgRgfsD1Cn8TpQ6rGDx9VjB1o9dlBWj7HuS+ubCqaMouD96gsFb8Np5pQxQNlXxtjBTJSrtqQS1us1eT97Z6Ymr7pIt6jsUx47RXedpQzNtnyXqtLJU2gVO9xQGJVwE87TFvmU+7vDJMvT+WepkcL4u5ji05ClFFFVv/6KWeFcv1P4eyOeXsJF8PH9CSZdSKfAUmCEYSrDq2D9EKyO5Z6Ou2G9Q0zvJrmI96T/twnrTSHT9bDepyrikHkg+hcaHcI1vbu6ZXLottDGuZFrs8ngTuGFz65MZdo1lcdJbF/b2rQ7aQGY5eUKeVpZ/K2MSodrfWUfFQhMVWzb81fPV4a27dL30fFK9FsOFJ38gX+cuJ1TVf6f/oa7veO2SqU+m6VeUalNLOii9yiH4rl6wticJbabmhX5NE9x/Esf/8sQChwu4lfkSrdd83rIcPMlTikULRNOgEF6rV5PQW0HOq4ucPWdCH9UK/QCGXWOpSWip2tGtBWj1AIzqi0oBKixIHYmyW7vQF18B4L1OCAmg+loIKgkxb1JGij+4LuEigtL2QH7LeMj6FFAnM4I/sGAub4P7Epgz5Ol1FQTVafXhI7PZLfFChybWt6T9t6J1PEeaNvSSXCEJp+Su5dmfJzjDgoie9udY9TMHqMaF3/1W0h0yrrZ8kBqBSs1qIJsdVYhW51VyVY9V+sZ5OKZOgUyuMKKHEghGtcUBGhYPh9mHtcxwn+RHQSWvOcW9QcYqV2Q+IOSxB+soRXAvpICQHbTEva/sp8k2OsuakE8KAviwVriOgUcFSVz/gJL1vrnYVApb/dh/XelpFDQAbMz6sHGMet4z4o6YPt9gWwUtXLlzaOkGDgl50cf5EybamKa",
  "6NuqOb415hX1a25wiA1pZaNsztT0rtec1t25wZnsHaksRchXUZ8g9Ib4skKzILSJ/Yr2QSI2g0ODs6IK0lidbrtq7v6EGqJ30TVF8eVFv1qvgFoFpVNgnyEgqUsETxfKgqV/ERzhFH6hhqB3YSgHQrszwUlfSfsgpNcI+m5wg/OKzbCZXAne6jG6xxjPN276RXqnQnl5i3aXvoGy8zH2LqSArqJKdVKKZI6oZSoU0ckiR0QTXgSngfv7OPvdJfQD2Ybk1pwoWVDIpgRDEBAIBwiBcFAC25FJTfLfzaQm+JfFxSRjySNxXKksK/6yyk6x7FIpDbCquIjCQhRc3A7NrN8Fr290/kja3m0wwfxnRXBMhGKBK2xSZeuuwcwM8vavnlsdT1tMhTL9OvRqYNjqbPzA1rINP/99UsiQOUELfyk9pnIexjsvzBYjE5WkUD1d5IYTLnE5IDdhrobaKpNwugjHKlGujqjnF9WZNGtQjvLf10A5qsf6kVlTLAl9Hv/m7v1D+R7WRvIyTI8gI4Yz13SJ0jaDE22tAqm1+6IVMtYX+SvTlNlF2+FMZT4A6hs6ozRLp9eON0mypvPmp83t7R3ffbwDNnSToQVae1K4i9rxTQ/f7i517GR6Ff4G1wnnfnoT3gD5Bz4iwkTNozCq6TCvNYbUj3Xks1prHoJUROATdJFdTKatna3Nndq4AGv+6RPjwbjr7h0mCL48oQTnHmshiohQPORw1HX3qrO3rPWtffTKJrvlTPvaekKTUffJ/a/6JGyvSTL9kq0uNx5Vg9OGDycgN5AGAubnUkAdTUCK/2wv9PtZxTLWrqqgB+VN6QyTKEJ0STGE/XAOe52tgia62BpK0ZI61FRw2nrMgvPOXp3ekl0a8eRIzxqlAGL92CNIUUXA4rFCXKBxGmSwrP+hOhks7vvZdv37kf2e3LhC7nBBXWQri9YmWYfC47Rqo7L4STADHNWDzCvfwuMxV4SrmS5XysfGMFAgK6fzCHYcQpgH7ic4xdM8juduX5a0MKpvvyij0qqhqMQaXjrDnoVjv4bKCRn/Cyj7memzMA2r58tgsKWD715RGC0m+N0riaYVeX1LSG4VLD1fIBEMGwRuhHmLEamWylBirzCc6sx8a4+b1BysaH5kVlERIS44Pi6L+bhw1w3zfJa1trYiTJ3QvE7T63HcvEwnW7XppevXmhJC6fxPj6w4lNbKm60qjPb/Q7i4KmAWCzhOCDAZRagiu+Tvnudexg7AY+L/RJG0fYu+2O1byp0IdNkR/dVKxkl7b7JCxTpRCsAJcMjSh1rd235FVUHiKemi5AxlNfnnqmpPzGrUCAwIZISsCZezwRInHogewOY/394G+jodYTA7FNm3iiihYEKxixOKwnx42Pqf55s7L7a3H/7nxaYQESZS1UscA/Dl8e/5AWdTbbsV/IMrC+8XC9czAHJAyGJXjqiqu6+wuyjOvNh81X/AEPAH6L3Z6/KwSzNTN7CPhF/NQ+Koqy1c7RWjw9zbn8M5G8r1wDi3Z+UWo8vAlOpS71ZvK18np/J80yolaCmdphDuBsLgM64BabTik03FIpN/qWJvqniainZGf6adVfShAJ8Mp5lE61cF1oBDpSmQYGxFK0QgOEYKCnKBx9vGDLwtwP79crh1jWh/hPY2M60It+231L6wj0R9A6NjEAyh4GBj4Q1ZW0+h0RO7xujRGjQC4GnsHfQz3PG0u7JR6c2E3wxCe9i3jcYtCejPViGWZ8pLVcB1V5fGeMu9geWtJmtw3IdBpoCJO0IQTqRUaGX1XNoNbjDjjhKTZ6ssPGPZUCLqRjewEtMcB+K5gxhORYyxi0GEapCZihgx26ETU41cPJ8QbrFYiXyukjLsPQeKUq5FJebxJL3FABX6XIqjcOkPIB0F7FG8MG7rsEcnddij4vIZoJ/32KT7g7bZU5GXwrsnNMNLOaaw78L2ESYxhjRceOptZLz1JaSh8X5kvl/6In+bBHZYAJUVEo8o",
  "YiFmO5899wSh34RQJJRZu4N2jzvJNNrs2lD2YXsZ6DL7VhkFvThc9pdvvImCYy3ham4ZaqNKhFLpl5Ip3AH+kNAftHB49EtGJMGawMJq2R1K6D9kLxn3MRMmJfFUYT5mysIk3mjGEt7pP8RbxevBS/VbtmnyWtiw+beuH2etgcRgNSMH2ZCmEPfqktYNUSM5LIOyTgQoq9IgTk0NImnwNKadkEP5ZiNwuq2D808M5B23/632RMt8WITA3A0tReBs7xx4eky6DKJz28n0H8K7lqVN6V79/WBPdpcydmchsTHX4QAzbYJgcBPC9FIrRlQssqFkCGDOYIjehaIqN8tveZc3nTfpOJ3gp1gIh89wjRnqzaFiDD9AZhiEWBXPjNBpfY+uA3sGq/L9Fj3xyUV4BQBiISELpgBxtt06DlvK5Ji/0QYjVGlWN4zO1egra6WP18m4Gh8QmLlYQSheuU54eRnPgIdqos49wP8GzcvsVgeJShUKFEcS7FoxPZx90rxrPgLfLEewyau/qQB7g55lHJfGrTjouShekbH+FW430ivCD9bjjVh/9wMS8DluR5ORDF7Fr8jNWOaChupcXpobqg2u7Jj8hR9+ubmzAx/mt7gjD0GkE+p16sfXdKIPRJunZZ/Wm4+sZQnva72GsC7QxZW093oJGtX70mYiUqfDi89eUiA+ysJhOY7wHQsV7hU2t8rT/ibBzIt8fePGQecvNB54C+A2FK7zojfrdzrwX9stFbOoITfFxD9rL4qM4cJgCnv/s735XdDc7DNvaHCLTa/T/iW6f7H0fjl8eOr7hQIwg4HbFNzk2AaLWaDTZi6J66w9hX5rQsm37kzDYiG7cMuFVEp0xWWghQZndut/POjNTvB86fe2oL/lv14u/adb/u4EeZ/2xdP7Se9Ff7mJ/z7vN2dhdI64y97zwN0GEYWe75SfX/jBGKb14cHDf9r38mqdKafQWwsk2rhbaQDGHeDLq5VeyOwFEgZH37CinspMb1yw9MrEV6sFVeZeUnnjAvELdy5/yr5TfOnSip4VOGjTRZaZGqpG58EXTE3m8aDodvMVKyYei8vO95WPbCqxiRhkHREbo3YqJdyFwCLiwJaF6ICUJ2bBLez52cat8CG51T4k/pN2W8gWkkz6dZaycAz3jvP0PpIRevxkE49oS/xOR4wmmuos2+oe9PCx7BOfw8XGTPRVJIfd9pd8//pN40MX3w/me3bcW4s6gqQExg4TIBk3X6o5Awc3o5mAR/ap0XiiWn72uG6qRsEkr5br1N1jjieLR2jYuy7ceATjdSEpGBQ3bLT4VyFNDQzn/g2MR6QVeLIdYPLo6wQ/UU4KDbShzAVT2byOBZbr0Uoxd/Jn7wKDltXTwoLNmrQaclGA16HGVcaYAus4Q9ZxVmYd9XCQg5SlkcDVbLyf4GU5P/IPcSWs/q1Sg6Nhmi4b9Wg3bCN6fxRmw0GKUCO78qKAG0o/Vcjc20vnUD3FW5bSLWho7v2l8wHTs+2rArN5igdTl9k/WDpn/JCvv6QZDfjaG8O1N0Z4sWDcRPXFhuu4G2NGpSeHFITw1i0dIlB5CLwVpQc/htt48sVY4CUIcOyeMhzIjkos8Pe4hTjpDrJz4XST/uuo+Ww5YrwB5+mBf5JJjGcY8TzyxRg9xwLn/N1ZQGwG596iBgX2N0kEQx4Lcrmf3p1+/PHD0dF75+z9ux+ODiiYVEspa2J4V6b1/fsWTsPW0/sfgRsYLgYImsPrvLNtTsLxYrBGIl/yFMC8rQJPZhyktaDLYxN0GYX4sAS4jDi7K1GgJf96a7CuyhG3pBiErTW2+NlSJnO1hh3qJOw7wz1X8gtTUoTDJ5HxAQEYd7/CkcBPYOYuYkBCVE3oEyTP5RhqySOhAIXbe6mVp4ZAczFvob87XR+27oswz/YPasHduHfkgHRVm7p2rHNbrgQxo+2MCPJq0PLmm8mj9aeT8cJ4vnt9VDeeDyoz7CNDstcDMadmuBCUQNIv",
  "DPcrMyI//3b71epuciZHx8sQlMev7WuMro940Taxe2svgqxEEvWX5EE2K4uUm6vR5DDVYt1I4/kYU5nla4xOfGsVSBwWRw41jjCQ4lmZJWPW6y6cTyvB4yivKmcf6k6j0GF1rVRWIFMOk+XcpfNRNgPBRNDdwKHXnIztM94KUbIJH02up6IF2EmD8BLI+ttkir4q2jSNjV8vECr3WuTCSqYI/aRJOiNh/e3fioKnzo3zwcidjPhhYZVOQ14ZNpnk63+P7nwidPqieOxA4S2RfgnemAjGSq0scMD5WkVLuc0lZSXdOmc1R163Mn9tx5XAMftesQiXEBFCwuNFwNOHoWfTbwUQtx7+GbPuKtckk6k6eLgvXGCT3bLQ4QyK/L+8Eq9BjghLSyFQ+leshCghUg0TtP9fvxY6bktMT7MKl04Dx9E1z6fAvOKZMcCJjUT2pkhmb4o4exPOHPzmjEsiHVlk9TygEwMP6d8AJKt0nuSfZameez4CNhEWl55T6h2ZRU+1VNjgDw8UaSWoqmxaHcpGo6Zeo6HcSqPqc/G9LBAwEYxjPZwuPXl46PVByBqkuXpBZ5Jzr0Uq9ZMCwIuEm0/LkGDUwx9Jr6Y9fIIsXcwvY7Ms2mdM9unZ48rdTehdnk5aOwRa+nWZ6W8fS0z/BZnob8Mo+spE9EUueSC55GfKYQPZ4P2QhG14zVrEW5GQVuSc7YwlDYd9rPld1KK09xac6RV3ts+Mb2sc3GtZiPYGbGSRtm8Z3KfTA1JOtvDTP8SePDlL1rHcFrPhpkEq4rVoJuqjtSIt7kYDyv6XUGdJDoV9MIKNG9DeL3wZxGjrKCtx1ecG49CbBomilQF8bwJsQI6JTaFLp5zbVMqzS7YI6tZIXvUfYeI3eTWf3sN3sIKUhS/0TZwn45j537LsNqZahHhq0t88uWS6y7K0nbdekvCxRcLpjZCjBTNi01eK9S3joJpm0HGb5XnaJHTxgzyPEp6/O240jEkF+cqazqVfUmhkY1OhQZqLBCoJJYYkBR/C6yzI+dk4zmGzBlMjsTwUexN/RkVHp+NRSjlfeTX1GFeQUhShsmJBmlOBI17vcgh7v7cgPcWCPA/7hICS44p/ch8e6Mcb+ePM7cBnDBJm+iX2W70/qa84BFH9/N2Z05CqEKmrOIebbL4Y0ksSAAR3SQ9g+XGspEsYID8+Woj88pmBBrory46Gi2xB0E5OHk5mwLFGiSjjTMIMA7f5nyaGexSH7zKBQo9AmUkN2x2E84U28U0GKSYhR4LWFJnqZ+uqHGSep0UwK6scItQxLEyFw6JG4TDzvyTJU5bSHVHUPBguLlL3QKRype4B2upAkxsLpXOIfJU4ivxX8GNar2Co9IRvwbh00ZFjsCL6QcyEPgQ6b6sA9WmlfvJpxdHBCKI6gofrZ9606k5JeiGwIW3qpdtBitui33SyOvRlaPo/0cElHLd68ojpZ3iS0g4+QIahvzuuo50FEGA+A4hk6szkQbBuQDUXf5NyI3fy4QE+d5MOojgbncM6VOq+Kz4mqghbYuFj+rY18hPrL8qrhkyKj37pHG7+3AiywoKF711WfW9Fs5LIE3FIFK0vyuPW/WRI3Exrk8EcZXRtZNmC5h7Of2m++6V59iDI0VbC3oMLcdM0GrDHYLfJ61FIgou1rzvkOuovu8WKy25Re9mtdcsF6vKSB4n2bRB1zDNyNWspH4yr21YEfHuMGWPu+WHL05vb721jSlGx8d2lcb4ONJ10l63qM2iVEc5saD2xujmQ3fyBt2sQlnor3lB3U+MkWN8VH7gsfeCSPzC5hBqF67xwm4/HleYJcsneuiIHx4xMFAL1IUJJzYub4hXTqLy9lwsaVbziobQqTDN7v/SxKFLNP3PDHuwsnf8kj3HnEPsqL1h0xYDrMk/CmbwLrcSd3BWuIwqgQFC4L6kVugqFFmmwQC8kvLAzVAtJ0COHYulQSyTaFZ+kWlkcycqjsFlzc1IezxQmAaMOGXRk",
  "la6M/GvkwEfpZDGlaFSl3Bou0KunKYkBMV5883eeaYgZOLh4w8MdhaEJx1QHGQFtDQyRZtUoyYayPMYPSFPlxdIYkNwcwjFxp3NRxSDockhr8koWgbaVySbIfZZUsAq5IDMO/0HhJ6uYh4siWUaiHc1v12MgaNOvZCCUepLYiNxgI4InieQR8LjiN/06oZg0IbDwWg06W+CWrdjJUi2y+yuTAWo3SEqHHl6HQQwv7k3Psvfec9NKmytqcEHUoCNZ+zYsXRnyJUa9EaxK40p4RVfhwiSkHrpgZ5Bcb3w5GeEjk3AYXuXh3EHvGMnzwoTGeAGHlQcjStRubdqS9rSdtfdg6yWT+AMqDBBBbzYbJ7yGW7fTSESkbMLjTGxVt+CKt7baj4KvqQnUkXQuVvip0U5bzPYIyGnbeYM+H2MdCuII+vdcbnPdLPkOaPL42iRJeE4fUSNzzoL1UhjvA0lDcsq7T2NOrdCLrqPcMcMe62bI9mig2ZrGd6gsu1TKF3kzpJfZY8E39Q1mwzjOi02e48M/0+g4ieJSo/hwjUbNhihgutAOKnG/uBna17Ih3jOqCXM9LL1bYaDMFUqE2MU8S+etGRDbnJsmF9uP6Ek1pLNb4SM5WYzzZAZj4DAgeQrGaUgB10JJVzQyCUe5ypw7QPw2UWHO5m8uhxcNHPu7uZcFUy/z/bXSx7h74ihxOHZB+XwR3MyBnIpPEEfWE73vu0EoPGesR9a1IYhx3pyFc6CRJxEBWc3TFH6yrKZfmWBReBS5NXkjEUGTTY/be6iEKvjxB+JrmbqMsBnfbBe2xYpmDfXeuH0PZ67lGofNDejQqGd8WuApbnD9lLY7sLawXdVD2rv4DGe6Jfflsqd7ih0LUgN2YR+ZMndjHFzUQAlMi0gCdvg0ejOj20N1lDT8d2XU+4/sOeK8xxgv5xDkCXS31K68s0od9aFgJSUn2ipRcRA+LGaStubs/yYgEWe4JgiRlcNT9m61Ikgi2CFRXQTJoi6CJBLuVv7uG2+hwiVKDmMsmFzOY8RrqPYWUyaKWO4mOb0nUYBSbsvaUwF5A8vPE9fIDovsajbecCX/b8UeWG2gsUbs2EaDsk/GeJE2GiJtPR4yTz8P5LUa6CtVHc3kUcc0EdNgkRoklIq2mL7GmXFeUbOTWS7GfeLExnZiBqU3QvMRnkv0gdpNm8AIxSDtuXKC3SD2A/1YTECgZ9t8yz6gMOL7JXqfKuoSoTZaNQF9avFgYEf4FA7yluzydHeg/w/3FBYFywrnwsClC6gQYSPbKWwSojoph5qQnIcgN9S8Wt/iSkS4ElEJ70a7BIYlN0AxhUAjhylsr567jxY0YuHnKCGehxM4BZhR6hP+2QBZC33QVDZT6akWYp67kP3SdHwzyZcgi2HHF+Qh0UQn+HGCmq95vkDclRDlBKE/ngBtIo4tzsNkTHJb4J6MKJ4G2MVXOy+XSJKAS8YICJYoqZuseJ6meXKVQL8S8a1+QN5xMKyz8Bo94zBLFn79+4FwqHEO0Fa1mVAwSAtGA1exMLs1gKpOL7GDVA+zrqG+P53HW6hLmxgtodsbsrLcWLrIzdbYTc8DUgB/wW+fJmmE8zUOm44EM1KIKsCMjBIgNyiun50cSFndy/Lw6srHYS8sWdeDQr6a15tFtBiLEVRNqopxUZq7lrNACyCb2wKUV/BPoWwPnIXmh7BHpjKjSXB0Qvn+/NX+N87bxTjkqByVkYN9kpQmQms5tM8KrNMkBUEoxW0Fi/Ve7S5Sc8aZ8yGFe9syL6gBc0iRmCR7xNITUulP8EvC772HB3Yh60XJKB6j+DeCvdVyCA4bNg4uY4B/8eXZkIulnndp28MLDq0RT5UxZbCH3aQtUmVsJVdMGlrLARkRgbvYYwjOkbCQB85MmuibsKnZn0goe6gZ1IdMRAS3eQAa7B1ESxQOdF/ps1CBe3ITRojTrdf1IBxjKaUhss6suavEbkIyNwpnKtPGfLxQ069XN8vnixGQ",
  "bJj1c/ETPgBdSEQUG1JuhGl1uqMMlvuneJAledwSK44EZYFhWuTcIiVqnblQdXCKrJLcAzCfMCWwg2DrwnQI3SSVJYuUeYhaTmmRxFLQfMkmYTJQsMc5x21wzbo3zwBDykJnnIK86AeKxryGdo+2XzsfoVWrtckMvbzmiwSWAeMlpluij1tDdOnBmWCCSqFxUxo8A2LtMWpGtkDsopw9gMjvR20ROIZTx4PDxpo/pCMNisuA8fpwMFAzQ70V80S0kowReDLUYZTBTo1KOwKvHfROLd8bYc+AHnoi6smhk8Sy93OnEABFdOs8pE/Z1rwPsH232Jel6Rg3RuXuazAJQx6DyKEjvr31FsW1SQx7DcoY6+0b5+IUNRdz4ZgtA1+kcRPPALkzoIgG1Iw1W93LcK6GdIyTcCz/Ohd6HirCN5AIpYG9z/pe+UQoyP5M84GLo7VRU0LCTbmGTXUHA6Qv0sHdFed3spheLsgIK0bOC8QbGslzDDc+9nzMxK5FWP3ynqTLMBTXJX+cD5oojffIVVBQxtoleDNaxJxXmHVCLw+X+sB9Bk7vZpEIMgrMCVBCJ8TBcw+iBFcIrpMEBioV6gp2Vl+qQOAr7lS8apELs/aG+Ja8lymxrxwwfw5bEJ+it4SkCIf+miQm/tCM3MDiEV10my+AHgB3jpi21pf6gWKWkEmhO+AmnlKHmcER667JU/dGoOLtMXO0yBNxd2OdLI+BR503nX0kEHgXEUl+HzNcEl5QRJs1jzYGhtfhPs9jSU3P5MxX3i1ZiA7V0Nm5UK73gzmWUUPAQE/iX7EH/52m7CvgoaetFFLkyjChFLfP25izUomi+GexPEFcMpmPGCyucHNxgz/Bhsu6sxk+HnOTGIAaA83Aljns3+ehMh6cuFT5HsYTRTgq6ivqYmwYM9F0DIcXjs8o9Vc7O5hfwC9/VMwKCrvEeIzUMXh1uLMUFwdtJb6pm84PfGMb3ZnALCH9xHlGRXI4QzZOBYwgiQFeAZl6uGdP9rsfuqdvuj/CfNC9ISr4xBpBP4hM0cmUNL2h+CgR207jGCB0s3B6RrsRRY/D1YzWRQcu6xx3viDpI82YjjAAO4AdhCQ/AC5zniCLiSHOKpI9YB6XoqGIe0hn2Kt3Zw46AlS5nOwK9sniArEC+54IQcI4eVtEBGhfK15oTfeSfqDsJdCrr7PjYW9IK4TKqC3WPm2xummLFEw8AybrrRhobcSrsN7RfcOhatC5QxogXH7EVJkkOSIrGvv4iG6/hlfTy9hmWAuIoYII1oTac+QjCSq0NU/Ou2+cF6/UXSvvEwG6GTg652bgmIjfQTENWVCboChQmV5w7Np9EAcvwmekMy5sZL4AtfeKwRwLvkm946E+smVoleAvzZyZjQviTuZL4nyJSIM0G2MEoAwFYPIV0PEVk/+GDjdBM+nk3Ngd3uUj+VpQPt7u5hYMr2H6WSQ3PK3YAqxq8zGGoWBXjYw3d6Fpak/HvZC1L7GtdklQQ9bUlu/gd89ng1ny8ICvhvF4RhhCQeLLqhhNnbeT5m+LeP75nBCS0rnntrLLdBY7e05TWl/83fzhwcvbUXq5gAnOm6xKOxrH+BfpdhDclvG5fiRNqKwaJEJPczBMxpGXU+LlRzBunlVoGFX/bY0lMfWvXmiPOaF2fObDh6s+AyJDPKevWHp/ah6oRGyATQKbhZwfXAkh8CWK7iZTWv/v0zGZo9E6MEUz9BjTFE9RL5wUzMapTjwfFNfCBjluTuPfczGt58lgjH4FtaBnMmL6YzssuPyTqhe/ImPEujto+AuV8eFT0r6n4ydMfxg84hrcjwzL3IGnxBEn9Ax1NK7gLkQcafcVFOHNrcyI+EiSF/msC8+S6VUqHqDyyF3uFkzMd7HnGxgHodbg0i0P+/Bpk361w115JMg1Jh6PNwl0AYrEjYYXWwhRYXMxnSNg53cd97sNtyX/DuIViHJPZCk/kL8ajadNKJ9/pL+etNu3aRI5242G+oD5",
  "vtGQXXP9jvGhMIo8Fy9c8t/T5dv6g6Qkx3HylkRPnSelZ0aTiI8AImamt0aj8UMig5XvDSSbs9wkJ0YovQEyvakiBEIf/Xc+gMwG1GTrm/ilSsUQf7/TcelezsKb0G3F33+z3Yk3XKS/SU5sLD7ceflyu2N8Jd76ZtuHUjcgiXKZfU99rfKzjyNeG0jfOGa1d0oTFqDjMT3pNBPgPzP03Kq3zU9nZIdHaV9ymJw2Cp2woGtJe+9J0qQF6zx7zGyKxYD3RSRP5PykuIUyiKZZOoa/wqsJuiMNk7E0XcYSYsRwuINyODgHfdDxq+ge5PLGcpem1T6hWLuHB/fvWy4a79mOl0TybYVvHrZN3nmfkl5Cvn/o9WYcaNNXrzLQKDEd97CLaH3pXNSFGznwRSzhisr4286KtTrnH2x3+KLvL1e6BbbWCSIy5IyiKVdZVMQqlyy45vMCCgKiuiTNLE9nZ/MU7m9yJPH8wKZ8W7R81ZYraBid9JYSWIaMrZgfJ6Y0OdpEm0S2iTbBC8cy0YZFMiXJSbBOR5Ioa8G2UBYu+B72Kgfe0LuLC91bGsd2PraPLbkCbl4Ok5lAgAmJhxG0VHIv4Qo2YhBfJ1NkJExXErwkBCi0fVolvqJDH2CvX/qFypVNMvO2XU0FxKWKO96GClS3kOQhVFPictrbVhtQmkfNE66JldWAScQsb8BneDUVVoxWEzGcXXwJ69DNgWbC1yhQZgBHNv7dJQCbIHyMD7OPJfABt8Rvvdo/ksMwek9rhtYlq+/qqVtF0xYTQWLxrGonUOWD90gYoq5B2nW/kvysqCUUvQ8P+tE4vo3H6JRmuaQCy453v/0E7v912tLxj+anRYI/K+7RJPza6ZI0oUZsvK0nPKdotHDPqCDV+x1gw3ckA/jNS4odReV7VqoiaP9dPL6Ei00CR3y3rLY3Fj4nXPRVGgeN5IEFi+PZChf5cGucXiOYrbENdPqIb7rdJQwOc0cIWLXQ4p4FFVCEq46AYlG9+/w6yqZQUkrswm6+gvU2e6JLCcRMyd3lK1k0kKiQXyE67S/hNNojKkJyhlSjbqR1nKFNxevnpDg+6JAS9spwptRP4OcrO9rUhNZnum11rlPbu4qmjIuAmzJ6X9uQimEh4aCZJVEMB2YTAe6VeGB4jBJWC6mJpqN5OrUQEDmWYrAHW1/rRX+SGidS+1Y5Rzq8wTcNhBZr49fv9Ge8H4LLcRzOT9AV7jYce4JtRY54jkKD/qsNFF4Vw6tVrRrSF0rG9JkSM1KsET4aY3AwfWPnOTD0+hY+zAtpcig7jgjDw0A9BYHSaSJzAntcRtggsFve7t1ft9yPOQjJboCDxhSOsEkupcyHmENuAJKj8Gpwl0FFDaZ3RjWWTaFaifC5y/5uzI7qjUYuYMjKLWprttksi6TQrGFfE9EewDXFTygCcFWzks6ajXYPnnOjyrD6RnoVY6v1jcFyR/FcQDQZU3bwDbf3HsRp1Jl1MQYlCbmTXizj8+jHPop99Z9QXiKVs6Ct/PtsYsEPAIeQnS9m8dxqtxtNkimcujnBKqoRoFVpM4sREDOxPvFSLPsp2Z1kCV786rbQggIPk5Hd1X/KuRVvSQ/JWQl04Nq0rWalpwKzAneibI/4B/3bBypwOV5EceaFVvSJgU+YIT5hqAJUM1/Pg/hMR8YIyWAh3ppqLFx1y93IKMwUx5NRyAEMJSNWZ6mkapxvofm1ZlwlpWgYWef0gZFPjLnaF3OuiuOebpf39MqWjUhX3fQ3L/e5abiEPscj5308BlllWtjeK9udUU17bXfMRnnvIX5k8sf63eXyVrNHL8TuplfMiL0lA/R5CsdoXOh19W4MCexTt/pqZ1u2+tsixgR2WGCdlmY696fRyUM5dv2WxIVWsk6bpI2z5/KVohnkJsOuJoqq7bvrnGZW39n9PBTnWLyrIZN0n7IPjnEK4KE1h0Ao2aDGQ19kaH/BQvaYKxvDiFarY2I9rODpuvFWtqiMSJWb",
  "0vSyKvRvP5zmC2tvi69b/ROEy+iZaELSkFWbD1ihzTnvtMpdeBbPJxhyRbC0UBijDKt6tk5L0gzNjj98x64e71UcR4Pw0j7N3QNu8LV4KV2IKi6tM5fUp5r6Eg68JtYPD8CDzN7N/LU27ZQyj4f41rpGdxQ5HKfj0DnlgrBVrmNFGd+scy5m0uvIXmJNFPV76f1T94HSVM6TO5hwe2m+fWUek/dcwlHpLddu2wjdk80//+a778wjqEvgKuFV9A5ufjS24Rqk4vfHKSb6WGOm2KXS4gS+AQawdOjfiHImu9F5tPVhONqkDV25kY/DkdjC6FYITbc8sdlwKEkmXa/WGMa6H/KI//GNe7YzucSvd2ez8Wfv7RxzmptPfkrRGFYMsotMVdhR5mFrKPegP/BmOEDhAeNq4w65yifpIrOtRWwbfHjQoYKhknBXWu92LesdwcXR5zYpRC3I62LsSjBVpDj4AA2jQbOQTpSjyR5RlbMoyoPdE2xpEWk2SHR2irhCAKdOI+EybY+xtL7NU7aPFvRfakK0jTDHNihCqcmRZx/SWdslfDYTRrJX6ngf65KBNWs/2SEX86yNsZ7jczhEQHbQwnGSxxPPnVz+SlV+RaKFqXvcHVcabqQPPilNq6xVvEZE7jI/mFpmr4zgOmYJOrNI5zxXcfruUnKdsOWgpqUIhk5n1Gmry1lllwP4DuZy33aVvQlaXAZhcW93TQETjT0f35+eg5h7OTwDejnJPCsWtknweB7w135vp09gL0FsQsP8GayVOkUah4Mr77oGuwOidkp42gXsocX2m0rIwFHMfjgee0mL7OuGX6H2hys4QPjC8a7sNG47WJpR4VUIsU/v/0g8X4NfrAHvPLnbRFSmlTBUZJ56ei94qqp2VVuUTlJw4P9ciojwAd9J0gUCfWKrTF/FQHfxuVLYrPP/MPeu7W0bSdrw9/wKGPHKQAxRRzs2FYprS87EsZ14Y2eyM4o2AkWIhAkCHAKUrEj872+dutGNA0UlmXeeazIWcepzV1dXV933ecyyiVEz5AIq/5O3szJWe3rVjrmIX++VMBFXIYJNoz2CbWfSTArXWl1ac+dcExVLQxhv06X19qzAt7We+m2oY57i8vCbAK62GFHrIFYQmYL3BdVh0xm8E8Q2Tldwk4+zK4V4hCgRFmwXTkhYG1UqbSK+BU/AiC0/z86ziTKcUUz1XwStiQNlYrKEOIZNjufGC3arocAWp252cbZa3NnVKV4gGBUYUYV99Sb0rDuBailfvSkOEfgywWbEm3iB5kjoVU95ZfweM7GTBXBFR86+wlkJe4dhB4NuRjgAHuz4VX+Ic1MbwEkdqACtQgdopRjbaE5YN8CYfINK2oiJy42YOFWkLfcxLFX/0meO70IvVzFMuX+TWlFK8GRJ2EUiXmC52lGaRuSFJ9unaOUox3AZd2kWEf1ot3f2LT9BYsw5iE2J/vDmZ098WLU33xT3tJwIYmoMY+b6saRtGU0DIhU9+BZJPEfPS/KPM0JubBE9VAFUypePg2XiCRK8xeO4QIe/IQUbYZiyEypbXAdWvqbV59PmDO3kiGVZQ6tojLuEL6aR0oOGExVdjy261EILN1QjcqfofnlxcXGAS/4maNCjtIuAggcXGZoO0jF6Z7s2bA5jXTBeZxXv4vDOwzPuCXaBrp5jNoHs6JPnIZJtxStAMCLPwLmY1LXiD8OKX4cS94yj5ZcD3ECjkWm6VWTD8Jq1ZoI2tAHmlBHP7VZuItqZSULbdQ1XdRQ6LrKs5EESZMHQrzhgQfnQ9xvaGJQj6GDBVhZkU7gnUYPdZGkcpXI3ZdwbbQjQD2+GDRjKZ6sxJiwN/ckTWJOVQz2rNWwZe3jz0ouwI2hEMABFu28GhiWTmYi96jGw3vbMWIF2y81DgC6p9+BBHLjI6KP0Lhgs/bP3iwloQcpnBAFapIx0A6cpj2PI6+PKOEHCpqVc+qA2L4rA3dV54X4qkPuVLOGOkbiB7g9ZSLig",
  "pBx1QO3qM+ppXxBfcQTBPm+eIR2qu0f+2DlHT7jBXR/0lYlNYoqG+tMuxclR/CaSZNFdCb5Efpbl/ZE0SPfZZd0n7nO9VxMmmiOHZLBSS2HXR1766CMxfmDwKa6hgMKIKA/G7OjNOt1Ie5oMKSEJxqlbjSttSGtpIEOcgCgIYOYbJwOGVEA3r2byBbGWEo620g4OSx4N1WLnqhRFPBW0JNd0IlKqhCiMcmVJylHINIy+ep8sAuUHdFn7goe5r1b1qBp7DPO9PAd8N8Q4ZiVvcQkPhU6371abk6WHq0+rrH6Th/V1vQV44Ty+wFH4s5Hfa17MQwyywORgjBlzfVGQvzu0rJrzQr+hGly7WUushPfuyNl0jl+8fvsP5+i7V0dvnNc/cACwEZEkDN0ca9nVRZiM47lVhnAmYSo8SZW6YIQTc1xgiOk0KgjkpovAfKQiqEqf1cAnYCFEXzRBoGCM960ycI2bQU9Ha+7STuwrvVo3QFawztiCWYFeC9m4i0AVGMI4y0Bsz50P0Ixf7uzWqbab+O7swv9kdtQ6RUXtJpxHoZRWOrqtvDsdh6P7N77c2T7YVVdEdS8JqQWzu1Y7V5oMJDH6Vg0dAiZg/Szqm8vRH2sUCUaHXjUXmj/SPJJSWwO9aB60avD0G1rqHhV5I+PeGyTZOdTBbyunPK9QIr8Y4jCmAKy077ykmCaYmISfM0EXo3ovLv/z/OvG1HXfkBBRch6kh3kDpfCyBRhFxHkDMAru9Io2YJS0VyjCqbwNIyVFcJS85JJVha0qym00WhQmkPIYF+pVmYVwV35p7JNuTf2mtacxZT1YKR35LTnIAIEn8kvnEFwb64NeiDRMg1KsSwWv9ky4vEJN5pUgUkdSx0zJBTPlbk+oUG/H0Wem5saExhln/ES8WWuhO1HlVXkP9FK1KYqH9jcYtVOleI4YzQV6O/Ri40syYHyLPmY1+8KbsLrUly43IPPJ6KhtCnstNgUD8o8NVQjtGvrLLbZaniEbJUJTXcEQLTo5jItpGCQ9QQFFyvpOIVh6DGnrB1kvNyjtiw5GsqHcLdWyKW9cNzbGEVqLPU4DrvkHQesgVA3SEEKusyibJRG6zfVT4Vwwb56iWaZ7chosrIwfrMyZfzzoWcmbBZDaIORRZwqb0GRz7Iz3bNrBsrlx25GydzysJB5DOJAp2MddTrBIvZuxdpDqo3Gqh+j4oR8U3fLDj9xdFfepJYdDVW3lFQzu4SZM07Di81/R/tlqYHI3aLdbxVN4GSljADITcmKtxAf6W5gvYfqOjGGlbblNXNdh5PgEZngVit797e7SYeGLUUfOZRw6v7yo2Jv/YljDkmz6blxDaGtW/L6wF1drtXVaFOVieOGqFnsFA7T/s2e2nsuWWcaTSEeMJ0MHFmxKHTJICZ32Onms9dgSwwT13qZEJLCdNFxF7lEa40DLNeztjSqDqfB+TL0suOl0OjIjES5cqD8v5tn0VVrMY5hvmTEha5KCxhs8OOHJGKSKYRDjCyoFsYYYnfyWQuEuXfC4hHeZlKTNpkUDVxvYlww3OVXuH/6tCnn2TQPZc8k4YqiUUw6+IeZPijUa9A4HTNFBj/qukHqQYWnrkISHCKalszokZqp8z5cVXbJCq9OaSBkSE5oIOBpHuOEcQNkCGtjNxjHGRfxIcBfXGsRlTTgdywLWNPZqCiyNg0Uj9OPkstE2ss22kUXZi8y6VDZ4WSm4/UPoqRWGn58G0+AGBxMjadcojJbtxbeFYt44EWS4tSxHvlXqFQPcrs/K8T0TYTubqcHKn9WG/OA+Q36gh3y1/fjIhKbBuHc45mkwaJ0Gg0otGvgmq12wjtSSnYRzEW4yb5u92Qg3k7U3GcXF1dAhOdVzP0bzBQ1z3vexLJ1E5iGp400jPHQmpJPN9Dr02az1YkcQKXQa9nd6sZNh9IE0r7vXVlXK8yw5NL2E1AkOLSLVU2HK4Rh2k8W6qzcCJeAOUBbuKDmsIm18h1AYTYfQ",
  "DZs90H+tJXFjI1v3AFyxq4EO9oGRImbQoFDT8O7zaSVmaBP3xQrBU1n7c8Lz/aJtxNW53472lw5aolQQ+oYCyDCY4FqTS1kxgXzP2TUEm2oSgtJAm6s8uEE2M1J3liT7NQopB2HWBD+jhs/qlHaG1CLFREx9rLSUY4BVmTZh2w6++tHGBtlSiHRtZga8rNgY2Ha3mOEpByICoTJNbh0IREOTUABP8JAQgbnCtNWG1MzPuxa486F2lBQtVXdnHUT5zwIp0/iB0S1YyhNFfnA3njL328KtginXF3AbE7OCTKhBEwUqhfYobHeFli4ItohQcRS3EHyvBjqbHWxjSUVeV9VsORBTKLBoWUGNmTZiJ3qfQEeSZpCuvmmZz2GD/Uvhpcw4Vtn4BEO1vHo3hAcrWigpJ3BBf9EsuPQRLPl95M2MJMxQQXZ9ZScnbW347TfeQSMl596zHlIPhsI2KHrukhzaaPEJZgISwJXJk71nGO47kyrql9pBMXTM7HrrA+WgImG/XjpvcQIN0J1jFJswHA1Fshp4Enuh0tt943VcJY0KVG5WnWioexpayGYZtPtvaWUHK1A9O3Wzga2uRI2dp2UNoAvFYIImgn9pE9MUTUzTGhisWQBYb+sFUDet+r6l8/L8NZt2xIgDlZlVbYcwMm+mbbbDQZvBcIYGw4GNpnzDSLzd8bL3UwjDOCeH0ebdFFRgDINXs0f2iBBD7YwcEjtdpbkFoqNe9A4v2MZHCDFG0pQYf9tr2B+qxGdmUicX2gA2m6EjQiXTC37zqnd4JZmeYgO2GLJQUz4zbJgvPh59p4yYul0YG5gPZ4axBpPUNsck9IhEXMyPULFIj44xjo5x3QA5YAOkdNiliDKMWr2Edrn8a7r7kqyNl+Q6yo3RgZader5/Yw6DlrZBys+zFssxJNg105U2UmxHpsTXzSSjeb2GIfn3Ja5QNQTrqbbIDgjBetqAYD1oRLAe2wjW4xYw6oF2Z7nAXUkjGPVFAxj1wAaj1svxKlTqSptz8meNGNXjJozqDWprRoFraekLbOmLuoAq4arjGlx1xZq8SGxrcqOrGZorS/7HtIeei6McGZ4Ooh6Kz4S8cl2T2LESPMAeu24AT4psmEGTlUft5NHFhI9MXkl0guyhc+IOB+5jEJrCdozbZ8WY1Rdj6avnS8ftGi/8FM2yeaGeYwyi4+oYpj1VItd/nCnTU3BSnqjUDsyLeOqenlL5bOY4Vc0n+8zyTGCtG4LQSnVV572qvnsYPtwIl0oEmHOJywvKCBWnErIHBSGrtyrMBYceloXBMEIj0I4KoS7K+FGHDKD6NZXqSRk25lQQmykpjYmo0zreXZbQjVSJqyiaJNfqhSfHusHVCf+7GJ1hpMoCDmqVTb2oolrpPQIuLbOFAgqWKQG5UgedlMF0joUrTWVnwKsyo/IlcWbEBPgAInCbucesXJD6U0WHYfoU4eZatKCUJO5SdGtores9iHuMbsY3iIhP5wm7RpsElnpnDc/58/liioRbBtADbgApbhtN2+hWK1B4LXhFTb737Fpl8G3F2lijmE4ZYVq2Zdqfk5wu87BYiAdoYGOEEzQfKp5E2DRbh1DosNGVZ1wUs7y7tXV1ddXhXXMnz0juxoqa90+eBrS2FxM07rcxHT2zmI5qzvBomrd3zvG54YJU37YlA6Srz4owURaW6huw3DGTcb6YoqbQKfDtZivI2uUpzUktRTqOqe8nYbpGiWT7n//ZQoGIbimOIOavURakXb9HORzzW2Fx74PQHipf0Xop977dbutHBGFFv4k1yil5NRW1dWwOLzfT8NLk54UV9bTq9ApvjeazyvEh3iR7U7ZsAA2CpzD7yA90uIr5Fx3rmrh/o3tz/7bZ32uMfpeltSocRuRMaIaFKJodYvvj9nFkr1w6OhNptrlzy/S2BGsES65eT/s1IkD9qGs/OtOYAojoSD6H0LpmwsiVZ1IODy/Zo4BPzlBl8lu5eNchXFvHoTMcDsmV",
  "YTWzfatrMe+j6CxIO/Gxtz76XlhrRyls74if6lhISyXBb8YkfNK5ElbDd8vImpuT8LRbCa9ZBjdWPA0pwNLAwrKqmsHewL8Lvbjkl48w1XmR/xIXYyS9d/2SsT4JSI09+WGBPFH4KgEf7vr+Kbp2WCytZYLYz6V61d7ZZmRPBn1V4mYTqoDdzB6bICWUIO3oDDh8wO+IlmeRn0pcjqFGMF7BoQ1OQCqFnBvKmo+ujBq2W48BJFIVOHWkXR0Lu1pg0L/QcNM1sRkjyPhLBSTz7jTsVAaDwQNuceN+pmhSXWWLS3scD6PjKD+3OYO3yFOIqHhPjMY61SzC9nv2SyaBcKkRV7uYmL3X7lwN2e0JTbFvMMCb+P+B3pkbqN3WWGhtNTq9K3mH+ejur2DhvrZYsRs7J7dZi1u6hTukmaw81VzlNarn9L5Mzzz9r2sky9eqrIrFeRWHs9mWFcp2eVAbE7Jj8ptZ5D+XLPINLcjfBis4sFN5B1ui2kbmM7NZSrgQu6Q6jI5L8gGFXUnDFlZfV5s7eT2M7nid93jy9t/vSFz2c/L2UQFvh5VXeFjaDfsLGlrQi0Yx9zCfioraICx/pmW5kqBDt5qq2rK3dNhkVO2x3yPqMXjgV9KizeEf6nj8UjaRq3r/RA97ni2MH9swXfiRQgfrn/A1zJxTIw17kGDZq73CpPI3SZVuWDHNaQMTMcqjM5zs0vyDZFU0lMNbOzkFzaxT0IxPQTVBNRUo6ml/wo0N784W/q1s27AezPZ7ZEIwfw7iO4AZQgvEILYRCy/j6IrDK4aI7xZdbcLAMJyD4+FBUT6bhhRcpW+4hpXxN8SLRgtQklzf2OkFlES6RFVXDANmOB9RfSo4BlaI9ebfGe8EjnE5W/FltaHeYiCKQcy47N0sDetiGTEIbXZ7+zfPP1iLmFp7Js/JtNfHz3vu45jhGlLtP4NIgbVAQej+tJcqT5xMxfdCo6koa/FrHfYOh8I6Hvl9WjfpeA+uMzmFur39Hxx94o5FL/ra7GnmkXE0mkynIKk+jNONjQf2S+3hgEWWJWhgPbSPlG3tGz27QJ5ZR8TYTnpPBA9U0M7Q8uOJJQRCjotXepLmSxU71hR7ql9He/ghUq7yfuBccwSu+GYekmd+Ks2xmW/i5+jA0AS32mSJ2eXvcVOa6bOEIXRePXZPgDQaIQowTA/GMu7QKLTOBVWM7Mtp3x2HyUXDdt+mAIdOLo1ke3dg22YKwLYMlszq/n4NLhtcorNa1CnTICjrNadH0ZiM3y2VOuPs9KvodS/vUhglvkyn9ujR2A9Db+g3RIiWZcEmrvjmiRNKg9PIM+UzoiJ2DG+8uSeI8ZSmPqKF7Zigi6hIdFdByu9o32X95PbW+Npy95NoprrVBdZD1SH4JY2WjrwN+W+6lWQk+GHthOT9elISgbNmQi85tsJOZoU7In27sYHUBzpYFT2teBCsGW36bIUJoZECHZa/OQsXLjsD05f0ZB84OLYSWUM1qBBzW/OF3ZmUNKmCui9tb9g6u3fdDRa2UefhZDFjjpBKghb/eFaMQSz0G91QKzsjPffYFZApzzT9UAl0UO9xhYeislOizMoNEWnEHt6K2Z+ZmP3fDOZ3yiAeXMeyyBHYgCGOqpPBraLzP7wJQ/0eS9g7/GZV+NTQPAfOCNDeVBJAeMshMAcZfQgrCoa/LEELcNTZePmWNa90BHnjZfVDcqVj4NFBaZvDNP3lVshThzWPhzfxsuUAXc7LdeR4eXbbUPIVpMMBFXHHPs5tYx/+nxDpZNrUmqh3GDHbdZG9za6i+RFUzEPlRQQt96j91MfjXR+1oWoA0t/DJhVvhRpnnCrzDm+T6AdxFwMa4W+/DcIPSFWkfvZu/gXjI8hBz+u6KSi8wTlS1+D2HI+eYZTnIvf9IO/NeodSi5m4ILtKE5KDwT6b6m5vZ6KrD6m6B5xUqZdBSt6DovOv29vvP/z4A3yEqcYX1yrhSgOV0UXwjY8eQA/QBQZr",
  "okvyBnIbZbCVlKKwbcX4EN73fXSUnheeNwsufYycwivUXFGH6ufeDPRDRPSKjnCTN4+83Lv0/W75HhHY96utQKT3Ot+ZyINKUvLRZfNHl8rDq4tZ1kox8/3SZo3mGfTBAMHuQZMmYfEORBe06erG8E+58hg/1qLyWnIWkcdc5Zpu6rU0/wfhv2zP0SPcxxOnLQ25wBFTGY5dcd4wFWHsyTIaGNTXUtrnRLXVlCX04eE3GVmXVVquHIpOpMrfbPFzSnLK7XKmvnl4M+thBACk03c5GzlRKo9G5HNblPK7AtxhbQyKwSa2qkIv+ZnJBLXy3VoV/KhaF5yBtADq4QY3qgVVU45amQGi5gtd7EqK5PlqpkgD/a4U8US8LUWaAXYhaU5U0vxBDwTnBWmKe/8sU1TN2bgNqiyYIoV4cCzZWlRuXGyl/SwY9ojvRVghBwYDq6tdHQlgXd9XRyAlcI3zmE3g9JsiY90AgXEq31XfWZ7EHWKGW8GZ9CdOj0rojkGIDFSaUOKYPd8HNtvsXQdICJPTQOd+H+bZe+0UpRv1hKxuBWcCViezg2XETIJeWly3bRk2U44UNYWWwrOwEC/vWrhMTcyW7tAa7qnSxthfY/+w/lptEcBd6f5hS2iEWVQOLX14c9eKRhGkvUNQAWFlKkVU+aFWLI23z1ZaAeaQlIYmajv5rZbXZKGCW9OZazeH7TFktVxVVb1rA2EO7SZyqS9lRvh3MBq6ROpTYXPsULyl37+bLSlTK/CCDilrupnhQA+LY43kSt0rNXDUgmAZ7M0stbui+rCvabDwfNMdm5bChizU3WomcL+STT1FlOcNSerb1TRJ/rclWvaJebD7bezFQXPjBZHBxTUI7a0F6TYWAqty+RW5Qsp3GQU601uKQegHUx24T9ISmYbu0MJgqJjB/NM2eT4hpw8rlaCUF0FFygT6sKA6twN7uhDLPDrjlXGCrCQNasGUqiKDUwS3pBA2bgyKBaQwn15v4N8RYok3jln0Wxm8hPRFkcc9nA2s1g4m0uQ6hvL88s9GjAvvlGlxJtIfXJ5fD/OKzv8DZAgLiH83xqsMuk2EM2CHp2/FkfLnQThuCnM7M2cOfQcjdlqZOuX99WcBbEx8vQ+Nq/vQ2ESi+hZDQ6IgDgpfg10WiA2OIwK2x7Blu3EJ7H1zomlWBMjbIF4JxK+16wq3hhuI2y3xTTBBCKHNI7waMYTo5LquQeByEtdjdk6DBGZfIdBYZqvaPqUGiULpk2rPCWtKJmsAZg1CAcyCeYdqDAHmwCIXF3FIxM8XFwFO1KDEGJbgNkPN8ZEwO0oII4BYi9WRZMc5ovKhf+WnMOEoLVqjus5VOCkWgTNjtvbAyRf5IsWYb94ZCf4VQ2pSUF07Jtc3g0NC5WpqFHLeqMBzGWqbRRLPvPGm/nYn6NYXrbBGOuLQUPPviauFO0Xu2TuwtQRNS9mbj348Fn/X1zn8a+0p06o8b0acWhVAae6E1q6ReQAkkZWckFE3u5jN6mff5G2lI7v7FV+tPGoX0NLs7+PzxmYTHbdKNLhGCSowV2pxs4tRC5fX25lJWDAKrNrEiwNZaZJdN0w+UzHydxqEsubw+OzuyPh1m+HYmIW4qY4HCMQrWIiVKUtx62u0FB55U0vxFP/T7VT0vdTaMBjt081ghc3/7c1kbarvD+nGm4OqJCFzo/t1Jbj5FxTLsItlJ/kugeB9v5iicBdRzfc+mOJaXrMlPN2TwyS++I4ACracYTYhZwXE4fDQrcPv8s4obdsTteHJ3dFupCJChhF2Kx2ONTdQTqqk3RD8LVs+uOGxGSeLAmoope3QO6vL+B9EleOo8GajRx05DjWBGnIcHoBkbeGAQ30YEizaIgOHGAi6qB1ugLJj2t7J8YYgyrq2TV4fasAHHDNpH2/oFbI77Ojfss+S9QWeyC+5L+JdvoBfCi+unCXwzLiS5zRI4An9lXtKGHff8XYOrivBqb6y58wkSlRsbOoL8v1Z/YWc",
  "4VhCoBmQzooIneE5zqx+jrOQwMfKOUoYrecqMwWdY0wLr16Jv17XbUYc8PqUBjnMBGkdSRt08qhfxllr0BrLH8YIxM5Bf8YPZJdbvqvZoOh1fBxkPXGDLsv/jBjg/5y3C4WG2b4uVMe6s8tgusLXxbQj3WninJomToxTe03Hurx0SksbAC7ZYW/nycZG9k1vd6cNnZncZN5HjJ+wuSdKOor0WrqCzLwapJuNm3ttttx9xkXitXnYZPJEOqVNwQwjJCsSTtDk7ATDfi98xDw0g8KGbQTQXNVKUsqfqOuKwW/J0STGKzzNnA/klkm0EmjPRnM3WuD0jYqtvd1QqE5emmq92vS9wstnaBhUK24+ZczaCnP3S0ihYvtVnrel9VfV8A4KJhieuLPnUT7UDhdtZoM2x6KqJYmMLkfhLIwJwaZc2FudVXSVXsm7zodoRkP8Q0TeXLienzZ51DDMMI14ZxjNmsLJ6rmoz1QmbyL61PF2/KZc3muIGNRyja3nOnnZH08M4hPv+3hCsNG1TNvMy2crzcuV6S9qEQM5kujSDv1n4kkBcs6whg4tRwoW/0PbLFpbf/ylJNRgJJ0lXhFEZCCqf2caSafKvmRYSmltaLCULnoJ2wUve4eXbCQdlkbSKaIR+cGMDaVVQ02lgaqmmNk6pphpJKaY9wo8ijmlCVCqikCubB2/kMO83xETZYOJ4g4duWkyNWvJ6rkrW4dnPBwX606wJi15TaxvaxKuhvW2y3TXdPwDZVoxZZtLVsJAVQq39vxtLOV/bmPBGGcrNxPTqL6ZgGl1c9m2mZj2LtVmohVmZGqjylTVStpFLHCpaQFaUQMYcZXkZwWNemqjUQdl18Gj8sLCInmrrRV1xBaiRIpaHK3uQiZZ6Wml9fZZwhZuX6vbdYU6LU93GgANtJvq4zmSMpE4r8ivdC35ZZuSDSsrUmYk+IfnsYdUojGix2oTz0wrnX5p5y2lX3nQUbX1svwjK69XxqIp6K93uNIk1w5DcNg2azQKV8jCqiih97D/Ms9Nq9lRDF1r2G7EHYZFhxo1pdlGne9YfnWoSeaGD4/eYBBhOJmxcrVzanLqybW6vMqzp8mtt73GNLgajcCyM+IayoWxJQpZP/gDRlW1lMnRjKwasIVok8zn/EHF8iMHOluaHUObJ8NJDhMmkLM55zJ3SraEwz9spdLr5v0te8aSvJqrYYCICNgagzCeBCXxCIisZKFEF8zFP1EN7TfeXFRFePTHM3iBcR5QYgoyczxYQmGohkkrQ0SI71f61jZlBrDoIpoluYjFBR02kW0FnoYzuEySzp8o8B/RXv5wZn9KLfl/1nopevVqXaPBcJkjA22broHMAaJrZG26RoK6Rtaqa7TwUehVPtHWqT4rC7e3UUByDR7RX9EwRATBXfkl97WuklR1FZlI8EB+qQ0UDne4S38rek3Srtckd+k1as/XbHKMNzZib03X8arJcZqYYYyG2hLE5MDbwKUV+Ygs1Q6OJYRRCj6qHaaJ7csEXNWazSowKPWMcjo9CHsx40unvcP0ZPsUVtrQ74fdGH7Df0EFLmkthmHzoF+hG1U494p4GlgWfoMaGPWb6r6dB6XJ/tuG11KEg5ydEhlTJQ3yBkwVXLFTE1ElxYrXEFXylXAqKvw1ma3GS5HKCGAKFtARiMtTAzAFO8Da3ddQUUyqNfdxWsKe2HGxUBz/IDTDzPs6zLzwu6ERIt7XIeKFoq8Brb+ohaO+H+KAD3sY4QBCIEZSyFVDYw0ILVEHS2M5jcK4dxiLwqfx4Zh7TqUj+C/q4aEoPZIqGXYZOM7ZQPeCe2F0lSh0ZRIgVQuDyx0/VmP6HbcELupWEDw6h0xDEAcx/mIwFoIXJkcbGeBN4HUd4utlP2jYL2jy3jcCC4EeIRrwZe25UB35qgPLwU9DQt2uTIJSghjVVTgVlSVR5aAj+ytZ6PtNebRj+rXmI6O4kosa2031qArS1qQLVD2qKfPNpoQNPMSPdNii",
  "g3ut9b+KtDT5tFpyKOCFlYKD5sxKwcHJiNyI63IjIrkBhRG5oYeC4CVEsK50Kz2oERmiNpESGcYDPZk1TVaELygwzI5MHBOAoQRIECDIZU0sRQQnYB/h7ZWV0rqPbsa49zcPw6UiPlRLe4SCWzk6kOzKgCeMorLe5MA8530kGyt8G16DienQJwizm+AXnoo2/QgCoeKE4TaJFiKAKtRhIKSQele+6Tl02APFJYebGId6nCEtuoQ9XQUjX963I4xSb4SOu3jqXab7AGqBHm8wGQS02RW8N1OdqNU4nkRYZCXL3FN/Y0O/9CaCwb5A86/5Bhb0YzwMEasR9mxQwwU2Ddahp+pwe7sldHy3iCW3FXcKpPfCd9BybTbIgwXeNG5sDefhRXGblo1/S9ZbK5Hb2we6mO+Otr7L8gK77J5F39j4y5pt3V67tCLCCh0RVg7Hcmz5p8GUR10ZIDDqHY7YSCLqS0BR3e6mS5APIBAWM5h0CKEZgKxQ+BkXfL6Ar1z1CK1Nv9bPunQDO8rt666BjBZYZKnXKHhL9XrbXC9OIp+eGykkcvd8jpFRs25xMN7YgIpeGVl4o/YJNVbu6ZNPmxjba7GNXanWaAtPceAr+ou0xiNrzkGh4r7LXNok83mVmHxiu89IDgnvHbKC+fRfUovgfq2rJRCNX1jqkaUKGUZUrWHsZsNICygLYsrl6Ba0hTa/Lf2/5foGAIGKdBm1sq8ZMS4UnJxjaSPLHf1t7/Ctckdvko3+SnJmHRxT71rssrcUD/O2kuVx7/BYZ4kfuH4lYkal9jabhGbEzNvVETOi7hzzcfzbdWJnrKNeGEQwfBVtCMcNinqzv1QAcqps70VN1CedNhO9fPj8uVIt3h11HeN7S5RJCtWv91++XDr/zLIpfzktv2VXcXyE4qjp01c7CLJ7GVU+7eC9vJhH0Pzzxi/3nr9URf7x5Ydazj/Cxp0s1/DQyvvuQTK6U7IixMbdb60zgqsf8bwxytC8aPTvCsi643vfYpI3svv5p7fOT9GEzge0jrKSrlw645XqDPnadIKppP+OxuNdyQ+SReQa7Dz8Vd23Zs1oMF5i8bheQMRm+DsPcathA0qUB+STT/bZOK1zViAGaKZBYXQvnYuPtPI7+eTTMTzpkDAG2/2oFDrxH4UgftIGQSybTIoywGIhNXsLhm1WxsQ2LyraFyY72T7tI7fWEDq76MKCgCsM3sXxyydm7n3Aetm5qrFue8/32urWvG9uqZ2hAqxdT1MnTEB9Yq24V2rFKqq4PP/4tyElf6xmsaKKVdV33RpLcHSh62VhRa6HujzTysIqsGVLgLfU+H3NrCFKC3JqtjbCbM26ihigg01jWtxh7BB3xyZuradVD7Q8GlF034mh/rovyolIePKkiAYu6f7KkEMPSPUN3LLb6S6u+AFHp7unp2J+BP2+bn6kkLkr0/x4hZF8NfPjaJX5seztBiACNi5sFqgZtaEq4EMDUeFS0cKo01harK7uOlw1DpIjpK75ZR6bPHitbqBQOoJEaGXHFTRbEZIMhNBKYWtGIkZrRiKu5qxtinVXBafdhTbU6DXpwl6SaItmuWsNYBui1p+L1u9oKaOcEe+5U2SjURJ5amwEIxgquC2+8BTQsupow28N8r4ZQ26Wpxp+oT4g1zSOaNSX9fWTqKWMVZKSKGMUo6oHR1hqVSTsFr1DIaleKJLqRY2kOu2duN8TbrVi/KiaYoKmXUXAej/OT9aiMTw3A5XUMW4oBTmw9kKBy7sCDNZt0sGCVh0QMs1m8QQNvOjollNidcUpaFTWgrz3mxf1DbIT3K1F4vyKi3N1xFfc8YKktzBZWBctLKyRqHQLYWFdNIQIB1kv6jcEPDd04aJK6y17/EUwg6HhoY/NMPr844Uqz+Od29vnz/1N48nMesI7saQR0OogN/Uwws6/XzDyl1sEiQriqP+DF3FshkuuJND0IFqZ389dNrNLciQytsxfLl5Enw+1lNzYaBSU6uwZ",
  "Vh8p41PkWEGsXVmE1j2L5oTWD3w27NIXpXzTQc9YIhBVuRUJrW/a1IGpiIYy5oYdVkncXNhE8C1+WfAe/laupaxweOW2NXDMjWjgmNtKX6wnDXBxoDjNo5Siohaz0KRq7jhviCSc4OaI/psh5xAjnDm+l62M3sVfMydgtv0PpBH1K1O4e5nBErQd3Ch3me6iwgceYIgqiqnuojSM2GJ06TefYa70kFjtS1m6967ydJCerDk7QG1vFm3ODrM2D4eFrGro6DBrpuq7JKo+9WKgZJp/EPUrhwLkexmt8L3UKeqTi/JAodmXwviCaPEaXKHbPREu0RPhsu6JMBNPhIPo9nboGdge4iZuT0p9U09KbmpRBxTscCApyZTMz+dZkrxOi+zvcXTl3QyicXgZZ/MuaOdZVozxBKZ2BnNUMPPZesB1DDbeV+dCPfdxlJ7DyvzzT6/RQAx6dVp4iAWMHHVxB75PyeVPaOqcsIY/bZsShIlKHCpVdD/NcSGg0vAGCFJOpO2o9XtE1fAeWRggnzD1lcVBn6wL/SJ3rgdFCxPMap4zwB+dXr+ELUgEH9u2BPSwhIWnlaDgKpynaAzA9EB7kXJa0FVICKGMwqDqLSZ4VtwAmNF/RMsECCzjxHyma4X7NvWbF6ZdR+eLPFJD4bUKDzuwLLyLUxtWgOKF8HMmrTXaq6OxM5bGhiDuwPDN2tA+621QfkHCcK7EFQJvtrDF3xeBC7MwCDZJq8GN28ZGcTeUCJG7jFT4msntEgqVh7WmtkYsqVFquglLtx/JsNK8wU+3yWeGCM7REc9fA5tLwZ9Ca6JkVQhrfX2NrZv2Dt8gu6/RHsb60K3PrjoXNte6EbZJmkltMdSlpST8LfY4FEZkCOwvvsNfxi3YHByecTao0dVlRekFA3nf3oIyfNd70aW/PFsPhOVNYbM6/h20Gjo+7p+tBvG1CN6jS+UfzIhndBNKq+6WpMgEaSHaX5io50rSvB5abxTqucTOgUJKxI0uc8ezR4rbzCxfmhUQIjTthRY58J0WbPt1y2AteOBODIsMObB6j9bERiYbzaPg7D6voxPXma+z2vrmV1Y+rD8PtwKUwY2BZGVf08ijzazel0eX9sa8QFTROgguLFW8vp2H3pnZ+I6LeqH2tli6/S+++DkdErNVw3wfoJvphMMMGNFFe/YTmzZvOgv0huYggGkUkUcxKsOKcqNT0v8YKu/H18cv3qhXAhAoinUc0o+d49cvX3x88fbNix86Z8R8W4BWhYhqxhqe6jU89gpDVzp+9fbVx1dIXwGqzvdcbcX+IVrOY5MwSZ1TpkYppRhlC6ABDIRB2sFlAWqoF5CNjWuvvKvRyung01f0sUQ3rCYNXJaR5SkqV2lduSp04EpFuflbbAqAoudpRWYaYTR2DhKNk8aR4N3I3e7JKdKed+RSbaWJ8kHHdoe3tzlD1tPaXa6yZBIp415Kfk2iADBiXtqAiikfdqILBX+YORhCn3p1naCYcKSCYiRzjV3UvFDh3gnZqBgxaarwJ/jbHBeuT+i2T0uZN41hnA6jcJjEaRTwzUGUh7DgO0eIrwFvKmTxcBSi3jGPJsZ8WMgsWrEl+2It53O2O0kx74lyxPuuOxCOjqWWUN0ct5WzLIehgJ6J1SiRu5GL/gRmEf+uAxb9zauHq7QX5HvoWO+X1y/9xvxw86kxkvD3lrW9HJPXA48Sp1cZE3fY9isxSaBxGtGeduARPGOCm4rVe2/bPdzbxiEUF234t0+3YaWRIKPDHRzHbW/u7EJyuyvfeIYZ2m/YAUl31pONlM6Wg1AzjUNQefpVgkVUhMmdPVsNhCnQRXfUHu0Bg/h8Hs+kgdtiL1bnwiugmt8rcJHIqqIjxFaiH0ncTFFYAVl5h9ZNGuGOHS5WgzfCk2lzepGTjtJ4Weaq8+3lOoNV1bmhWutU5Souxu9geceSv1yExF6Oo0BJX3ymm65anP94hG11O9RgEsL15f+/4BfFWb069iUMSKR3",
  "E1ap5dQERSeGxcAfBdCDVjZ8aaru4BocXncfWDeVKOoKcgukIXcUoo6avpCY9tmVb8uJhnmXV/JcjQ94qH52BIcngGmAO/ooR6geGmQnNKjg/qkG64GmUjgeQxuuZ53NaTt4zz0jaQaJ50s3/ZJDWuj0zCyZqttD8k2eXohg5qqAtCtwMJ0yuWtYamir+cQKPlf7geYYLUjM7+VigptxepGBwt9BP8W0kE8tBjLtMZ32bn5Hpyoib1MKONF+arhtj6xO9EjbnEC/eQ/54+7UQUguZpucxaj0dhCIE3qUkzTmeS1lwrqsdkkeGnqRfBJUASRz4Rin7QVkeBV23V/GYZG/mM1g+4huODOCzXnx/rVmDp1S7jMU2DHsPboOXZM00jdxkOiEEhhOhMMWUUzzAPp3DJnhF108tMP79DkzrZJng+pRMr7Dy9nFRUK47AQOxAshUkzOHLR+dVwEQPWI5gEXoSOKhix66YkEihH4ANLHDYfEMYonqXgsgwxouDdH22iQ46g1HODZOEJu4lG/Q+IvL5D3jehwcaDhUafc2Bw74z1idDMLIGd7xzoaQLZEGyISXW1PPKu6I7RYrbYbcOPlKJjFdD4/x49i04a4KAjlX2MoNSDrVsFcS+tXmSotfoqCQZJWJsIG2NyD6G6g7UJRzXGRNedbuZ2OmgzJ0PYpRSbgR/6NvcPTC0RJc1c+Q0NyUjckRysNyWrh1w3KxldoPjYZV6zDWQ+jINNjkFBIx/dg58BMPqlY4RLTCjckK9wwyG5vh52LeTb9hdkyLf49NFJ+cP+cdQ5Na1GQBwjcJIaDvNlUNrRMZX20RN3xHrzCpqkzn0gjb2odUrX7Y1H99Vspo1bKguSvslWq1sjuMC9mpnmxzbaYVW2LshYmvjWYf4Eby+WBNi/BFDu1KCGT3mFiO4ykvUSnDa8H7d8SQVO70wjCfSY+izw+8oku59GFts/Klc5dpKOIx8ukd1KHllaQ0iDcXi5yENZ5DtvdyyjJZlOify4RphW2tGt+bjq9VsmRRlaEbTmMeNPAIrpqXpn2DqcdrjDH+NSfPyhfSNWJDk66V2kxj6Pca0aogA9PprR1CKYE1naKLdmbGm5djap0Nh+VHIgnlomHvFYGcIG/EJq3DGOYCo9hn81ZRsDBFDUV3NhMJeLg4c3b0JsKxrv4lk+rCHJy91OI1rX09lalb3tdlxbhIMGaxbrVMCIp4cbV1ipVeEyN57R5F2ONql/Y9q1F7fnfFUq3iwE/l4lqeA+hMqPuNJhE193/wdoGTFHaTZgTQGc/peictkYu0zeaeiBNoRxaBsEYzXgDo6LQN/3Nne6Ov+mNm277SwrSic1BlhmdCRPswbByvahcz/j0kKrDlTNf4MPQSrDtfQJaXxztLp0PxXwxwbNBPQNVFCuFnOIZ4WKuGJt14OmLCahAjixJHecNEs0TDZTSDZN4jLrhPIPqgxwQZu6O+AK+GA77rhyRBc6C/iUM9jRLw0kRX+C2Vhn6Sk8NLAI7XLByMWvfa2t4QCPHu30PYS88HNaO8JRBosEv5i6f03XZtSjzf7mt5FrYNjJRhVZLWXBW0ygpn2BqVEVzU7oKq+ZuOjk0Sw4Cy1FxqFRWuNHi9o6yjaaDXXe8LeyNMvfqxgh8R/osY/tOuxlG6ni3AaahdLAiuXe+tLIKK2ENjWoM/5PVUFil5F8tUrMe5IZJEcD4KhzOVJY53D2xH/i3X8tGxhWA0mkrIW/1mHCqZJkahYhdMGrDyzTeb2jLmdWQDcodz12KiX+0rCQLK8dfRNAq6/AnWoanDFHFMvb5q+dL53uWftUtkuG2sAa86uU6zKhvYRsE2/T6oDQGw2W1Ie/0n6hkopfMNTwNFo2lNkqzaC1NtXfNftXcHdKzDXyy6mBQi38oQVSEcZJXqwUTmbVhGLeLKRoMEZmJ1h4lIB3PEJs+jFV5bw1sYIoz2OZD6aKlsvAvF83qBDPgP5dl2mUlHdYK1MlpIUGt",
  "TDTiQW+6glaq3GGAwmgCBRBtUH2PIA6xwQBUkbFpzWgj6hxgvFTQlgvpdeYu5p/o5mFq4xad07REV0U+HwMD9VN7sqW1QDVI1BHd43jAOVz0Di/kELTM4tPQD8b6bNWatHigOmDhFqDZwUQRHBuqF8IEhhfQ+krZUZ46pLYoR1IDQ9Ai1mO3Utgeic6BCz46VaFuhOe7RNOnvE0fP9IOuZ+Gn9Ui8CjQAAo4RPCJH4AenLegJ0gF3aU6qoaW0R9a29MLX20OWUFSm0O5sjr1kwoPgB4L+x0Yingm7vpq0zbtNfW4OKZWWEgOQHWnQTI1nW/+GdvON795Z+INvc9LUSRL0VnANLRtMEWknEb2yjcbb17Nw5lsoaLAHcQjihtusJRFzcXun911jmKvGrPx3p7yIDccgVJ1TwhZxGHn5ZGyIJJH30VWZJbTjunzD8u3LYy62+ynE1mLtRlOW1JWR+XOMCp3htV1heJv27xwVoWgchb2jhN1dZ4cd3oaqRerQbEeIngkUV7Gdaetcd0Uv0jqTWM0N5aGFwb00mwOeMVwucMfbC360XKtsLTJZeNKIRDyER9R8rJ5+Ap/mx2rnDjxfpF1eaCoQ01pILksA5ikiaLOVSjpKst8U9Ljopjl3a2tqxBG9xbmIGTG+L3hWvXr8dYIJ1p55/+2twL36S6G998ZDMFFhQSr5aTCiIhaAR2uxTtopi/FERbZ9vw7D2Otk0/ZJSIidqsLXyV4YkXkhDFy2vacliNgdnGhB9HEgDV61F29ZeWP08MXasuchCPDAr80VcugRVqBKI9XWOeJQ/NRHdAf1550tve0fQzLouQH/5jTYkFvY+BHCUrGq3Ua5OIt98B7kIKuUTrNGY1CYYRY4GXfeR3KmRQtmkkGGVPVA6cAcTSLOVbzOuRL88Qy1PEbOt0JOs8lMXq4oYtb3nBIzMrguhEBN9Qd3XTJ56Zp31XapJGrHJR2jWem7cM6R/1WH6ImeIia1A9RcxUEUDr6kxXYcv1nu3BlrSb32jJoAEZi7UN1T38KErXwHuwEaed8MccT0Y8cdmGmk9aTSZtS2a6nUq70nySO0CBuaQaDLvohLyV5l7AdLi5sy14ZYFeFuVeGYx1kZxt9iD/Wjjxr8YubXkhEEmTTAnffZj37ntfZ0kxWmrxKAOi6nQ6tYHgIyj6gcuxLGLgMHBDP4G/M06ODKEEU8jCMuUABb7spgkBnx0qocui74gI6UNgFJoQNLAfHuPTCBAvE3RQaB2SjlCSHFlwU7IP313ANCmbaff3w8NtmMr6oL46P9+UKfGW2tcfGTmpg/76Fo5RcUREjvlCRiKrI7rJSaHpPOXtbtkI0E/73CB93QNmvV+kONO8XZbAblQL9cuE3ehxEw9VYIvrsU8N8RCvZeConpjY4SBN5IZVEmgsDrOEWrl65W+3R8sXGJmJKzC0Y2UU8kbFqBPm5DoaX404JD2t7Log9clREN6cYNxpDnTE2rtxu8GT8sJiFuPZQWKLQcW7C83hkwr7rWSbIhm8I2VDPSdgpUnFp86gs4VfZfAKtda7CxcRoblaIHyCzoOMN4oSiGQfRENaXiPw/TGGhYpnuB4P+lsRAiCKs2dPyLZtOH96kHM1rwLg/vMFTEuwsEia3t7H6IVLbbwJzT+7EcW/wJtU76644t5DxG7bf3VJ88T3KuWsDb9IDvYB0S3sTHmng6aAkx6bsLsZI5VGx+LRYA3ijCUdftSRPU3P4C3u0jPwppJPvfV0d+kMhc4z1r9bxb4wYfrc2yFUeBuWkOvBMmiD5Jx5tOirGy/b5YQzsIRtMamXaGoA2J6Huioanq9oFVrBwkNQEuqo5bFeuj+3ImSZ/43fI2DBZFLEyx7xA5zbP6HNuL1719G1fRbOt3cGyujfKNnlW7U698W7oRc2Qi6PWERYGPkW/xzqmXbLuuWqp79TCVURJ6wp7FTZWYPtZeYJV65Vfwk/xQIUy8PI6mGfh8DyEwbmhGWXy",
  "uNM4zZpXuRqsPKpj40W+yNUSbkxfOvEM6Rdi5zfys6KFgTABhaN1SiYHnjD0s5wsFsOe/s5dg601EbZWaEnDoqFtrUmNo/UboTErZWZ50E+H0y/RnWWMKOF99100RfJPUPc2UH+7ptrHjvfi6MhHGTfL8jAJnLfvv2cdD0OM4pDA+AmEq4CEEO1SUgzYt2+KmOwIKTTDH/FcGrHjvIwREuOaiYrFPQT0V8tngAqFYLFWd4STcTxX5bK6RkfxmmbUjbJMHedn7lxEEZdMtn7Oi3D4O6rOPA4KUvcpRaSXhkrMzew7BgGeNSvOVkbMmyENk5J0VZbxATZGx7EGIkdeafvvOJyY3aIrfuBQPDIBEfDmdqrlmLEw32dhb3BID8/PN9HZWiJ+zs/p4vCPEP1qC05z3ICyQQsB19OKrNjpOCwsiG13V12J6adv2H5sQqkWvr1Pw008mF/D092M2TRsLZ9AkU3J8LP7jNzv9Y5N+eCWh3ut5/K82qHHBBGvak9Y7TvBY2CCezSaVRi0rzZhEwVL07W9dOxa5ouRK8cD+LPRFPmfiwWgbY4EBMzUVtlFlFNr671sCxNIMz59gB23H1AwMNmXWDdHm8PDzm+/8WX//TybxnnUmUd5llxG3g3d7pZvLP2uYeLhPcSmJGWF8PGHEsBXjKMUBfxNmVAvIaNarl0/zUIdZFCszPJqpCcWmA4bbBXcR5OitbBtvIsVLEclvsq59wjbyjmp76dOH/kHQ3JEokwQd4Zz2NhQBSQPpLJ49tEf0i813cdOkDR72hBNAQFHqdF30nN0UQ35wMZN2kI+0K9WQj6GbSEfGYZ8DMmap9gQb9Ai0M06+EfiJUhowi36K/dEK4O78kvuK+UHHqif6guWAviFODox7wg6aGUdamvVwtBpdN2z7vtBZu5flbVr1rNuq0NdqKLn2y0eXPaMYc+6Ah2v0fFoc9fN/IOFmXxvFqjrnyGV18PeZR9pI7uzPqPM4EJS9KEGrHZC4fiHtMLiRBbVN7Smuac9pIRm5eguSmi/u+A+sH3+NjZiw4/QvF+WwnQRNAKTZz0D0+WeJtyFBeqibYGrUF3wk4OZskJgaeHXRbZIh27/2mNzj9r7VxA7cAWobu1ReaFwuOECVoDSVIdmuZoVgFYJsTMiL8qIg2PRuMFWcOWd7qpQ6K5V0oTMPC4GUbumJUh/WNqjr9G+SZ6BoTZcV1kCTaN2odYyeah0+5x4h0v7vYK86SCEYp//eH732zvJv4fN8UN/IwYADAEiIA/lHixG/e/xafCP2INvyb3i0hhCHAiw1G+SAyVGf+D72/X3zUiRy8uK9zoFKtTRbrS7ctGLq+7IFHnV6P+aloD39JJyWc6t+w/KB0mvSseMe3LlnfY2hNYD3QR1J1NbGTGvsmKhNtyGB/OV/ob4drl3NUq+RFc4PtA04MjllqCOm1o2vq6O41RtVkBriC5yGbWTM9+lnDThc1xmFxd2ik2HdGiYWJmmoT9eZqmd4It6apWwmUbXhXsA2qzn+HrZ5Ph6Wfp5rQdfgyY/5dRXWsyoxTqlCYXhCnTQmnGGh1A2YT4eZOiY+HfDxWu1d6ryNUur6IFNqNJ1H8FqSW3Umi+UZSFfx/+udAWoateqkPkKiENhmr60nGwum51sYsbgvCFB0TUmW8DrpX0LpGmXkHUiQ/hYxNKXeD4YreCUpjwFN5v0wQqfNMqbm9aMtOLGZ77DgPHw5NR3YZ76uuapb9k5sPr16Qit4WC34/Lh7czEJ2lc/Nc8vF0sayBtegm0q7YmOlvZznycuqqlMyOCCl+HNIKh1Vd0lrp+Eik2y9A8WYWlzAijORcSIaLu8g8eRLe3+tgWuYGktpQnqJZ1djnjTBaHbbix8U4p5VY5iZGodDQUuDkVjOQjf8QdrggVujYkLlJ9YXAyNVI8EVimKCZ10XZmnF5X67yaREmn1Te+c2uQMWOKXBKtIkf9AxUJA4PN0iQ6eELaGe1Kl+A0iSRE",
  "8WCNRmr010hmMBzaHb3ZsXtnGyn60iHiB6Hi48wWgySesKdY2LT2srvQ1p2uPm8pJKSKqvzw5idvRwvBUldiwjosMCpJCADQ6sj3n69EaQ2bWQuje/id8DYzSXvO/PHqTP5bWASdYTahwPSQXEJB5oWJ849s8XExiAj56Fx43xQDdEkb/fLFdy9+cH559fLD64+vnHc/v3j34u2L75yj1z8dvX3FBNIfM+c4s04J/K5T6uQUbI0uhOpI+3gOs4Y8TdHAahuknBFC8sUdFbosYOx2YBAjipJXdjMPyqWmQMGGq7aABVicd2ZjeJ6bLo1/j4dRptqn8vYlPsuX+BODudMoeT2k83RWOblp9fEztqzlLSnwyoUwJFQSV3DwLcEZzU4hyeyi3R28/XTmjTUIGniBzSOZ66JiNFWOe9fZooDv0R9g67+nQrgwkIBMSIiP3V4fS8P8fCTGVRspRbfkirM09EKhw2bqAfHNmoLgWySdMgPUtWBkqWp9KBbDOFNok+yeYoBP4heVZ/D/T+RYcrch+o8g1m7A9IRt82Q1OS926X2NVW2gJAZebYlNUpRYYiD9OBw7YVnWYoGQju6q9DrXhea9FeJbQxTW9+vrQnQcNBVJbKGFMpbmuMRrQf2494uXr7euNy5Z52EyDWd3rFkEhdYIV4rifsUqk9IqI3mYtqO8jhiQC2RAXocMSM36PqosAWpv9J2GlG0GnUU2kmhAB+PjRbLguBYNYJDV7cEqaqzcSW3JzMOJpiLKNGMDbF9Q5RJogSbjsuxJHdx8k26fNTljDDsS+8KbehnMsK33CFvCl9DMBneNswq+3J/s0tpSK/g0KuoiLh3vJhUI3SmsNOlok/90lCMenV5m59kEO6ncnsJyEOYkFjgWUyV24HBsBsq9yYIMdAUs8kVl7WteGM6nF+5hK2Y4MvvlpetFcIMxzu7EjGCm4GczqBl6fzFdTN0A49C7ghH4ZGfpLk8VUsIK/y/s2YxC2CWcL6sgYtkuPhigyUFuD28SWCTy8DIantC9U0QvhAzlyvDSeXjzwH5zY8N8s/+ovrAM41qHyO58raC5P70kzCKMb2hbENq0PjXl9fg1F8Q+Av0UMXke29Apgs2zhUrfiF+IWoSFx6BlNKNpQ04oD1J6v6+mKCzZ9L3+ELfiyhMs/j1OHTpyJxQf7bJKx/tMJk5DmZe98yZOesj1Jmtb9oa9m+UBtJMn5ngnu3DeeSJR3CBTi58/00cjwxOGvj/tqWMBfXTTdshjLKGLuud2KbybV04Yfd2h7PTfS1+X3VLU9v6rbNFLKsGOBvnI/Zu0uhAaUUwTBLj6e+6VcFboCB8kfmWejhagU23mIFpsgZEyyK0ZuTFQxOTNIT1JE9BtEPXEAb++Aq8ICU6X1uLKRi0vCTJIKPSyxztBgiTxycnOaZ1b4CyITS9u2N6dRBJ5t/Mc5P63Mfo5M83JyYl7hGdGmzEqaHR8tAnqjhu4x0SFbXlPfggx9HVw2JUXYzpaAa0nFnzRObqlpLD1LlOizQ5oIVtTcgDxYFdPiAUTHDhJ6HfE00p00WFMZOsyO9+/PgrIpUWewi1DJHeI/Qn3axcx4VRxBNfO/hKK/3oCgyDJUtCGiINiQnT2aLJBb8IUnUeZMFw8P4KyTkU8DUpEL8LKwjMg4oBHtxL5GCohNzEVAgT+BE9M2C8+F6RiHlMAqqPIawnRgbg+xZHVAP2aoDcpvZ1HIDcKA1C4y4tiTiw5WyWSK6VBYhwXSrwG2eWQrxBWbYE4pmMHw/HIUR53oVwsk5Ob4GLSBXU7V4w2udL2uCG2Cbz1IxSuylmopFT/US3xRoMY4ZkwMicoRjbqXfoG9pByvqaailSDF6x/GH1pFI46/ylymRufYynFixdKM8hKXDR29MGCQZ6n/umBF6u4Q8ZUQQNx0Zkt8rFnzR52esKKWCWnqSTN5gzwlJDoiFY3aOV9fEoDbIQEjAbwnGpBWjtmEc+OzT1sdCRFps+5",
  "6SwlDfLX9hFu9DJr68VKsVog9mHe3wVGTGWwoLgZVLBsiJ8Iem5DoJXNjKWDqrjpVGdOrFPmt6Gx/wS6OmhCtjYAttXAypLQCD5RpWpCaVnVJBqyBEbXRI/P8nUJVzsErRGu7GOtQxpwZA61rZCNe7jwAm0pguFWep8IQNRFAhui/HLkXMXDYtxzd7ddZxzFo3HBvy/j6Opl9rnnbjvbzv4z+M91QFKHmxx73nOh3hihC31C4iHpuV9+++3RzvbXLigY7rv9vc5TZ3e78+S7/d2/725/t7t/+Wy8s9PZO9rb63zt7O3CP7vPO7vOHry2D/+ebz6FL7Y3d3Y3n3T28c/Obs6/HLo43+vsQFmedJ45O/Dd153nDtxJnnS+hg++Ptrbd57CC5DmnrOPSe7DZ/CO8WN3P38GP3a39X+bfL25u30OOXf2Njs7m7uQJ/y313nyO9pU7AruHW9vUwWnTyGfnX2oBRZ7v/PsiC52nkAZdp5DjliEP1Top/T7OST2DH6pbGpl2T968e0TLss7/HD//AlksA0fPt+EFtuDKsCNBFoVG3T3iBsbi7f7FDtANzt9tvm88xSqvLeJXbT5DD974jw5eg7/7sEjLNUu5EFF3K+VZef510+Pd+/o+PNNaIRdKM0uJgV/96EsTzpPE0waS7j3NeZF2eztc2atvbIFQ/fwUfAx6t2EA1AWuu6HCNTlsaGKw+Yo/IRI5ItHQmkqIR8gN8/xlzaigoyInfliSgH9o5j9Umf8OSz0c5yCeazcbRNYHpxFDio5Jxij0OVkQJiiIwhMkQUqpxFoEtk0Vh6CBWaI68/rHERrxw34NPCdFODVJMsR83KKv+g7eg/Wb2gneH4M9QLJM8WPTk6DGSO15fSbrLH4iy2t+EuZRfE3rvp592YZoI86wg3AT2Wbulkug+9DOkC5gg1LhrTroCWTSXpjo/ztuR7sJy5A88bY6sV5NNycimbB1z75DsHrUX6glemHqEyfJ1E4f52COIK9g/ewk8w+xkhErRXsNLpyfv7p7QeCYXofYrU8fZrD4Ew+6MMhgxYQ3wwByt2A5J6DhEOA9mjYPWNfHvGPUG+TP52vPFFBsmpDMwc5dJxG1hxtile6w7RV4ivx3SrqO2fUBRGO0jzWZ+qgxi6uYA8UgioL2itmdp4NQoqYheFxjr7YSdd9S6+XCxY8WqSXoFFdxFBp14p8o8LqCvJLqOHCN7DjG5Ds7sI6i0e1ZoVpJAvSBQ5wLAsopkMqFG630Lu14y4PNFov7tM6ZEHvZJDPRZJd9Vw3+DmsgZ5ZXi6zEucfkc9gM6efbKbhpbLO40+bw3Ym8A/l3j40ng1gUg81n2CRzcSvAx6NMkT9wk1aPB05hJK6BT0A2+N0BGtaAgsetHBmMB/HcxixrvLbr9zXPg+GM/M3UFyjMHh4k6ua8EUZvf+lAm6zS1jetdpjk6wtPy2we97LK3S6pZMrmH2hUl+5efiRf9ifiOioFEBuHgoEpP2J0KdZX8i9Qz51qr5PxL7263RL969ca7MSQdocvsG7dlrGKZSdovng8Ng8qzI/J5Fof8i3+MiKzwqhPC0j6xwPsCUpUmLtpPjW4TtSb80eKlOzLVo4WBdz8mXiplBXpF2RTa9H2iWZkZ/ubWsTl+0fvsXT5/CLLzSnMIvcMp9xNM84Fxr/ZYlAslyC2OL8z5sVuy1+qdlmp2ajOkIjJbK7s739X26bi7+UpxpgrF6z7zh2+BN8G11HA3Ks4kKrS+Xy/6Z92ZcJW00foRQpD05Q3IS+w6UbTcsr1+5A0qyVcp4VqoT481AVBr0ICd9ZZAdkXi2PtlQmCAgpiZBuww58H6MOXflLy4zd2NANdKv2SN4KF8V4i/07Bb4GT+Z5FB9rT6+KxCmTGo2RondNiabw1o6XTqMgqyXLdccdi2tAnnS3tgZx0Umut0Yhntiog9NzFtd3+QdwIXagEH+jz80NW1hHt1Pz7IsVzQxr+ijSHhx0YUej",
  "4TFcQxwI3nfmu02PRgl5ePL91vWqHlDYUNx6YYvcKGxBYXEnLoGt0yGXEKNrEGActaTTEiyroI1uVL3yEM+BDpeV14E+SHZPSy6QelnQ1C+RKtkCcdi33cNtMzIut+FuV50mVC7NIcUMme5aq6Ulgv+2SGKECS1FOZ6X0MQCmdsudOGOA39w3abGLqfBHepMVVaGQwft96HyyKi8MInPJziuq1OK4aV2D1/kOVpwQAomYQxLY1Aixpp9yMdR+y/RbLxrHN1hTRYDhSU/iyj6mji3LW1I+Q7kYbEoXURVjLyxPxrGlALZW9gWJKcd5jkKaq/iNG+wAMN+YCxmXdTBQXXtlAizf07CNTkK2c0MO4zI4aVRdYdSYeCJe8fXMApowdM9CTPuxP1yi9qiT3bjOO3twBwil+gn8EMb1dEwTnPvJ7aNs7ncm8I07Tjbzzvb275peHfETM7Pd3fwOZmuJDfKA0Xgt6/Qyv3WDKrf0Nblj03YCJNIb4I4Yl+MhJy6stPp42EsstjqFIuL4plTJnFFwbGFbBmGAU6S1LZ1nezxzlKkkLr/XofCYsgpBcRChkaEqKQllvYypWOqvr6rLKnc3GzCHxjm6kDbZKVssNGwSvaMSqbvHqHxYAq7ToR4UUAtOJoniPESTWN14Z6yfPRO8iAJsmB4Smc9YWX4FIiE1zCoBYsu+kyskvmyAuoWn6uTJZahZQhyZsUfD6thtFa8QUYKFuxtjV3Pmse6UvyLLCtKOUaJ8Gx88mzp6LHOgxaKR+OaLajoGXZkjG55g0Y2vfHL65dW7cTSDumyC3mJmdNv3uLz/n9SAd/QY73Vutux2oqlAaR/FbqHjR7xorCXq8fKxQNWeFHa1Sbu37NwyNYQ1u1pXC4bP7EZTPTWyLRENa8Qpqa626Sq3ukTBgldTmu1JAxkQrKxalOviNqDnGdJNu9+efE02gv3cHOnnRZLsMWLDIZkHv8edXefzj4fCPYiev052862qgsJN1UThWWoD1XbVSwq8urCHr4ri5UlxvMpYYlw/vQbcsuSFfHBaw4nUULU5v7fM5S0yUCNope28XTCtlMQq8ViOliMeSStMS6w3KpV6PdfM7OU5eLf0xrKHqI1MU3PJe6rjYoWO7kGzgcYlIWhZuFbgfPuyPkYJpOcG1Idlda0sYRRprUnsOFSWB4J4oE7LHOO9Fpn3UmKa01VB4Jb9ZmL+vw9Z+s71CsKOa1jd1fLJ6KSFvrXuH9+cohipwZFjRfgrxsTYtZSQ4IuSV0BlXy6mLKRFTtq7amRRld52Q1XufvnpYRlT/v3tMNxzaMcqvt9BBuDclDzgtQ4Sd5l8LHsNAP4Ap6qGSEmFsGJoX0OUzIraubKXBFuDPKx1y4UOFuQ1bY2J1b3BUzZfy2iqDI5Rg3LQDEPzyfqhWLHbR7f9JajcT7gzd2W0X5fySeWz39P59rO/zTMySSwIe7nhNuEJ9mNfXu0mCXifSfhC6mTxwTEYRON2JEYtW79EAkqITNmqxcb94wEl8FNfF24VXzdq6vOXa76a5iddp+8fOq8WaSfoAKVwt+9/eSGs8dVcx/OkvA6mjfeLhVvLEuFRKihPy//IvEqGExsIW8YcmgnkR16W/1xp3E//e9JuHexvY1hpHO2E+rhWEHcfkZKH8Fhv2M6a2U4lgGljbY8XPXXnzfZ3L2/C3rjAWxCYzoGhY4PMbTt4HfY0Qyjz12Y3a8J/6dBXg3jfLKg4Iw8hTU5v8bdp86yPMXuVIy91tDdhOkwMc2lu/8pe6nVM9ijti5cVZmlKaERcHh2L5Lo88EonFF89EGYxKN0EyEY8i56s0Tzg0aCxXbrqPJpQZ8V5dMCv7cU9vpuHXu9en6DXd4aTa3c0t+9/uC0nQ42LBqmkV9SetdmCbtmr3U5osbwtHAUxuXSRo5pNteGxaES2cHQGB9W4G2BvygPzd0+P9y8CucI9cMX6DdLPuTxCVHLfEQzEfrPRWhURGdkIi/laDm3",
  "kaakOlZHVLFGS0Y72PpFokx20kbcPNb5WtPoY9ucmP12l4LrWyJyCRZC17QIBOw0Sk6lQRnkzvNVUMrsAAXNpiWgiGRMY/Nka8ebA6mp4oQQoA8vt2bz+JLUsTfRICbzKajtdAvbgI0k5duTCG0GaIc6/AASBUqGI3q0SMlTHmftrMVq3irY0X5jHdLjjXUUiOorckJfUf8vLtw7zjlWnsFLuElzOx6UonrvGcoMFfkHNbAP1tQef7bq/CQ7j8s1WK7atUMQM/ug2OKSMkZtdv+wSfKhbZgk31Or2/+fOdSXpesPHKivahaOuIqVor9G06ijanZfWhM2TY/L2v50dq0HImYDd5LFNO3ubG3Cmv3r5xfPQVSiT9JxWCCNDiyT3y6S5B9ROPf8ZW3TPbh2jn78KXJef3h1VJ2Rev6uN2vfqJ/VRsTAFpyIJl38GTrbwL5jfv2BQjey+YskUZHy1DEmG0/eO8x1uHxzWKSEUbLHit8AB4C6gVtGT2pfIGgg4d5+ef166OUa4SCZ/S0jiDVxLePTuI+Zd4OTNMMPXyISEwjToySG73+CehCC1uwxv/uPzaf7wSAah5cxCIzvQ8+HBWtRZLBU5VNokrG7VBQ42pXChgVoq5QiU+JKrWpLtHK0NiVxGmFsCzqsJR/gy3AUdaDyr0GD8dzp+W9kJAnKRsFrCVi5QWwqhZ/PBUXPJwQUIqpsdCSvl5hbBinhpY0O97b9A2niOn+2HIEGaXAzwxOdS+ZIClJmgocioTseyEPC02vrVNHjMYaJ0nudFtnf4+jKuxlAzSddl3U16I5gd3vbD64TJIfHfz7hPx/xn4sI429g8Z/FWxT4f16NVqWm/ZRnqaew/P43NtH+/jf2bpYmXsY1ORiKH+E7z+2Izgn9yWGhnkueh7Kw/TjIyS3OhW0FN5h/e4ujSoWMhm2QGNCu0JTj7CotIfwi8lxsSp+/VkkVyHoe5+WL6WhjwytUVHBzJkHUWaQZp6ffRbqtmwIER45B5d0OKDf+gVXmqKO+ieFddLZ8/WMvKhvsymwwfPwLaEA5klfLT4Wmo290T9yKH4sbuIheXu5dHsV8i827+BoecNGtYTihoAkRmu4psYlHve0KoAT6y/gHD2Lujttbr+41+lNWcI3gRw9nmHroKcAa2zuRlos4zbElpHubEz1owj4h6LPaCEC1wQ8qcwb0ai96vOP/VyiNB9+ZHPMhaNFBUx6cWi0TzHoZ7O1vw7+7z2A2mdQbZv8JFge5nqCHLEYGKMcvaMxQN2bUIBem2SKncrhBrHnZkIW5RSqjUMKi4p3/3UTSvYvC3yo6pGJtdp4Eefn8H5sormb4mHdg8BzGKfuLFqAK5hio2TvD89pZRJAw3vNtUNJ8BwYCLLv/8GAJ/mrn6XIYjdS9/4V7m7m6eYa4lW3Vgm7GemHn1HOlMAjdoB/rDXouIeXQfg/IjZg6EqS24LxolmvjmefuDskp+V1YjDvTOPV2AxHJw+gyPo/ex5+j5Cf0ab693fFpFhQgk3MdSn7zubv5/Pnz4Jr+LINM1hbIhhv1F2xo6AV1/R21bBByD/SKr2L4LRveFC5oGfqoqu3FwTb8j/4twzeptHPsbU8X/Pl2UHyVbu08jfZA1OW9F/N5eE2s294Nj+/uYhkw+OrnLqcAYhwe+18VUHz7Thpcfu561j0YDP5Xnb0nweV125N5JZXdx51nwci++Q28iIvBQYZLTdvyB7Iy/h0J1X1onVmIhDayrq2eEws9J2bc0U1z4iDpfO4t9KSY0aQIks61vvkPuAkzYbl27sbQxcQxLRwPZfSuknYtwi70kcSeBB2VETsdBppvhPwuMOQ3JxTGB7T46YpCjpuLzufgEvOFX9fBlIfI+HqWFd4suPQPpt/sPN0mnM/Lz497s63pV53t3QCurh/3LvnKx8vPX/U6MJzxgfoF79NXTZ2+/QReuKYXrttegDw/f7N9ewt/DgtfyvBVb3PHx0fX/Oj6MJVH",
  "1/RoGXUoDOo9JOmRzJifY0KYHfx/Du1Dub1//dUuPsaglg+0O1h0Rn13PhqE3u7+XrC7sx3sbH8ddJ4jlgLd3nm+E+zu7cKj/aDz5InvyuewTcDWxjm+gJVu8Y1aVQ8Wjx/76tGst3i8czArH87goXTFZS8/WZxC6+cns9NgYHbCJfTRFPsIemjaufYPBt/s7GKHwHwv5tkk4sKf1Qr+8Mbb2RxswcvQmjvPlj5yj2EYKAmW3k5QbSicCKCsX3JmvrwNdzD7Kd/hLGEMLXmpQc6BKC9epPGU4je+hW1n5A395fJg6Bli90Nik0WSar/d3dnfhuHag3UBZRah0afZFS0+uZ6QSS/ua2m1E3j5JixEsd/dgSXGXHcN4RZ9BXWn6xkkt7OZBHsEF529RbU9EgY9FzaDr49BjCff7GxsNFclBYHT+kRX739jBXPau+l0Oh+jAP6F9QTDbR7oZbuALYlaVFB0zzPBFiw9nH2rRq74O7uPPX6/I+9RfItsg9iX2f5Q3qZH+G6gvr9CFY9hiRUxr6dVv575UmAoak1p00sn2xKh+KXyXm56F2lmwiFSgtA75vu7tQ/MV8g1o/oC3lQQQNq2U2k3dAfpQrNZb085tTJgBRplSlwliqOSwDmSmGE4CHQjNh2gtCYAH6qALP44h80N2g7ybA46YhYMcbXMOhx/jVbYPIKtauj6mwjcUrvrH3AJyenBLCGTbUuCZ00OKHjoQz8QC6SWct/NsywlLBgxzzu831AGEVKT6ERjcxihIebhzfCrZ9vLac707/UUH9W84OPBIEMbJL3gjMNhPNdsUi1vO1nKh2VH3zofIgJYVu7HJXunUVv2byuxUWquPsq2r854+GUa/8qdp2KNb2ZkzWgcsXUQ64+GhI0N1Q4PjHawfffI4qDM3Yji80+PP16HfNM6w1QeeGELI3mJYtxBRwAcfwexnsyg/vLWNO93yMUBivxgR8QM+zw0mXrEM0JNZR2vs8676I1gjtlYZsN28NRvhLwxhi5+XMe4qIDZZmhLifovPf7hG+y6tQGwXx7z3X8IHFyN4yLaJFDv7mweYWhX1D4u/soh8BLxBfP7jANDwztBd9Ls4uTEZY8a2IqLYRedWE0/j8C6wqdsyw3k7+mpX44gczSdZKc9GUltJqOh36/ubI2hcqascs6JaUpGl1T39Kz9U7R3YJU3Nk5wtFGYSKB+7bqn2hiSoe0v8zvU/v/0+CtYnO7+7KZkaMiYhwFHtvsY4bceu4wAPGwPurfxUBt5OghHG3/+gMSpbN9meK+lgqTmo7+9rwWfYv/l0hEacx2MseX8BCL6ykSp5kloFNUyVL5AqFOf9iKMbf4tKFnrNOTqFplii9zdIOEatZ/a82XrV0J0yn/dGv665fUfRL9u+Sebv16dPv51C9lXtmAW5oVnVsfvm1cGHTJ90Pnq4VbgbiG8AYF++V3r2zUmpnYjV93Bn7NrNDVtKXDVeW3PkLk6IGTl7HjUPDv0x6ePVsyQAINwod3TMPkhK6KNDRHMeCrqaw2TL9eQ5/yeEdbLTfBqlxHJ7Mz85RnmL0c1/c4VEnKEs5kqBDtKl6WQ63ryL46Wzkuk1HEGIZ2J9J0VFNg6R53hGl2pDqLCIWwkuAOh6OLz0+8s5oku5jVqlFqSKLcgeMNgTWY7SZzTXy8kFSHH4cjx97AsF3pOiQb3rtwJOKjluP7J8BQybbxvabSwkmCgEqNP63c7KrrKr+aUNRwkSEcHw8NeoRUG9etw2y/hGAu1bmeKFgWm8WrDer/VNk7JWAjZNdt4Whaf8ci3/u/X4eOHMt1lt7bw/T5sI836D6ChYL/8wwKnJL7QrT+1mnGBmqx7e4t/EbedfzGrCtESbyNvxsLH85s4F4RJ2O1Cyvj6Qd7PtcHd3tZ101WdPWjo0b7O0NdGQT2ucesomwJ1DGpOmpNED3zSQtrmSXKf+VFORE1LSBR2Oo23OAQVtALrJUGC60AR4l7IKAmLc+PZ",
  "+qL222dLGEfymRRAJ9NUAnsK1wpRmb7LdX34lMchyzyVxjhMh0lkl+BU62QiQsVd4N/dYVYAo2aELLvx39BHVpa6l4yu+3f1ipWxijjVLo61fvg2Q2D3d6D/aMBo2qgHb/EWA6jwjWO8wTgqeKMsN85Aw8LzLqkg9X8p/vB4CBAa6I+4RdnY0P4EfEMJ2Z3tPt/o8p/H7sed59297e729uPtr+Ff1z9Un/q3tyGC9xU9UyOrJIx70+YM5AUaqpDNNuZhZCP0Ok4MWhnSMfRRvnWHyyDtxf2zv8DHH+dN3PkUpTE0rOfhEdk0rJBnuk3hD0g+3Hi/67KHMZ7nUNDeZFGkiDRYdb8iaETM3dr8GV4nGezw4uK623n2hAlaZlA2WJHiPof57b3YXxI1TvkE2lAYc3A3ht/IppR/BHGlG3zk0UM4PUTnI8PIMEbf/wmUHz6Hz6bZMDItcSYlDz+V8byFy4veArb7LBUIs6N9yOmCYr6/g7lDQZlTRjKLCbYRaX5dG5MWIwa3rajs7K6obOUL+OgvGDG2AUn29yqepuxvaE9m5IrzOJwRVhrv7Zs6l11yy/UEvftG88XMQI4iji6GhkXuY+ozgc4XkFvQfs6aY1KQaVZZO55oa4eerAVun3ii1RJAl9d6A+EgEs6nYX+oDdY4422jdXAzDK+7brpA/thzN8D+/ieyvrgvoFm2vg8nMINCd+l3lZZhB4L2HxYnojc1ZxOlmz9/QLxWUD/G62Tkb+6cWhRS2kNLmVniVBz0tjWtlWGgGay2Aekpih+1zcq5h5jNmZ5bAV0lGYIi4bVaIuQjxIl6nV5kxPG6yBdJI4ss4tE2eW+K1+pJxlKO81JS7lQxgaFGG1yCPrjY2LjskK/4jxegqxLxnx48ewbfpGkxHYTDUeQMNik0UtgmfdXEbdNRcWOvZmAyuZcEhFEFrVW4l2wGrPRxHtyB8ZX0YthZeDGdqyOJZbmo3Sh3MjrXLO0MfJIxJSY38u1o9+GQrPi4jQ+Gws+eHOtdJFkGjZ5s6hy3duhgW515nhivLbaePd1H9yXz3n/Rva29p7UHeGvrKdxd/NfT7VPkEhrAbsrYe10GU6jVpaXny3yanUxB0s/C4QdQdApvN3C3XXWYrStlublkARbcgCp+26CCFDukgMjFrvJkkCUF3qYHo4o22jQYaiQoDAYWTmcxoaHmcarYvh8pbj61FaZWOo9i1KU4561dn1wX1PgucAupLgu95JV3uqE+RMGDijmRaQrgfg1SaTYWq9lszAplhhqkqSK+l9AuivgSp+MkC/FAH1IIf78Wn2MjQq01ztIVd+UpAuNtYYJbOk8qBRu0+A5itSjrnDVtUDClKCPS0yr1WBBX3iNZktffe8cOP7OxA/VxA6NzfdN8l3VAPiNsnnYeeJBpf8SLgW9e9NwdhO/GGp6p7ciQcH/ZhZ9ioYoxrBQp0gZCVR/eID7/MPr5p9dH2XQGWaWFVyaJ5AUb+e+9q53t7W1ogiSP9DTPbJ+Ig0wZofxgWLNv8bj0l9rfk0exMnCa62xW+tZlOZoMxJVzNj5Fx6jh7e3QSF37Tqgsbm/f4/F0qKVzSdo1G1Pu1Nxo4IZ2MqckfQfKn6/9qbR1/HwegfSRmnouzBuktigNoYIdNxoXrra7IBErcvlubMT9uHtmj7jwZHa6PIMkzHmM47o6kHEM2lPmsz05PsIGZ8ZgWjtP2hgZZ5f2Rx+YMwkUMGa82Hve9mVaye6lVt3kyxclkeGBIvpQjVzgrMdhm9OYTL3IP8it8Zz/6cGKDnpqkIJIPwsSgySGHJ0KY2CqDuU7FR+eSXQ9xPPUYOHDq9iB7B04e6xlsOEmSDYnzG0ZLKizkXEBTVKv8vNwFrl9WA26+uYLqPLVTzRC+kNvp/rkbXRBDzZ3xDhV6LlBScuGutcrbm9ndefTchZ8hh0XZ7ziJRgOvmS28r30M70nZSpbr+7+ZDRdYDs3hTPY9A+PxnEyhJWhnG3H",
  "FScS5SSAJ1fVha+VpUxOH1tDAg5w8d6ksDQJSFsr+uxrA1EZfm/R3qU5DlRFQtQPJA9/Au1ragfFUhghg3KCMFCw5u0RsbRvaYFJYtsL2VxA871X5Os9LGcvEZm+FvN6VlUakKag547/NeSABBc9HFSR4s41KIMjKs5lvNU4ixN/uYU71M6n2egsSJU3rETGgkxGD1WmQriRhfOSNl3wyLZHN0QJoJm8ZG6ESZTgwuYHWd8mz4kv0BeIx0ZDe26m2XmWTWJuWDw5GrZUhtbNPsY6YAV6OxvYtjCmaHvEPZeovRKOPQJgVa8fOJDk/HpWIEwvDpMDZxafQ2tHm7BXkZ8HzgXMyPycdhKcQnkDOomrAnt5LxUf2kF4PhmRQ9XraTiKemcwbryHN1zaAGNj51Guuw/Wacd8wUePs3TFNLwrWLnytmA2skVY7xo5NCa1zj1z6PYH6EZ9IGOCQ5yx38vShKxdNeqXPE6EK1g1PjMFN2mS1PtGu5RDelkNbZNtb2Jte1cQ+SadCSglTA5+CQsE26ee7O0vnQ+VaHlzH5x0KOAiH0fD/kt1gGLcLDeeO9t+A/GzccJc0z7rkyhB31W7A0yLKJFYJeVs8qlzAngJzZtI1aIl/Atri/Ob8CmsPg2vqeuB6wY3IJY58KXC3txGEDjc+xrb+2fPRRY9LCtih8cED9WxoKRoXwSLVZx+ChcYo8tH96EigJ8KlahDlMCBwKcFKgrV2XA+ZYNhlE86wqg3Jgp6pNIJBNFZQ1nZVMwKZ6wWOjyMNbhVBwbdFy20SxUw1hoNFQkIzUV1bAcjW6N0Hv3LPfxKDxbhpjLSm33aJKOISs24D7Vw4E82Q/sgMyiy08QcJlXmCrVVmGsCxDn3s8vodyBBy7lUDo/SNWLFfEKWJTxddmbz7DqawBgSNz5cXykWrzoNpGZ/ug76JL9a+D08Vy8j0VeVXmMcoBIgRB2TMky/seB3MjRa9GM/IBqB+CCt0+Em/yX+ixrBvxbxPIKxGqesivXcvTqAaXsRLHxzj6FaKMrbv2+BGApe+kUudPEspk4k5fjvEXHwwDJ9n9L+kE1BIujj0nuW8CpUxQMx0Fa47WfCB9rE+MkkM4qRjphrB3NYnM5DEKCaYueeo4C7gISMIrm951Cgr16t3f6MxyeSbEYiTjMZNVabDZczBAftq4UBpjFT4DicfSfPFIwAp0+S/J5NcZyhg3ASN1ZzKA8rvK9vkDLmHmPoHa4raj5vCbpAc4YMxOmgNkNrVnwJq5adO6HuMGDEhI54sP2QSiDGLdOw/IyOhiRQnM6FhjEx3YDeEk/l4gV6ypRQIHDnWyhseh7BOHspmwPnGJe5bIbbN2RhMl7WqApyzhQ3EV7GoFRVDNlS3Dub0F6v3mvU2i1EroiRIKu5HTW+7RrdZOfxJgrHidk9uFkM51EoKeeTGOGHYXcO3+9WuuZdnHdgSOawUQ4c9E5DUAnavSLiW0Bwt1BvRI5ZEKeYTHwoo8rmnsV9BzMB49Dx9EzB4zQXfCpvqrLvrczVEmIMj4KbwwHZz3ru5g6ovbA1AWE6S0DF6bnZRUnArCF0wkEOA6SIDjCKiqLgns8+N8HTb9lR/1+syyrZ6ItJIFCMRI3GwsOXONraTFk1Qso3zK9VKn2rOYpRq6zRNcZEot5C11j0YjGv8Ja2iW2RaBZTollU5rMfB5+i84Ki9l6loO5HuYcHIOjliJzgaHKP5L5vMuwmwrDbEKvNNawxNjIRQd69ceWEY/MjNDNiycxm8BkFyGxhTLe7ZHbH7z/8+APGDSEy9MU1si/CNlqyTST624j5pohvMubAnmLiF2MYkA7W5RVaAL2sQ5bA21v3byEerhPKS6VPXFvpf2QeQtasOwezcIibue7uvmYDr+GH7j/DZ6ywPXteep+D0NG5ElMdFqXZtPN9+DssqVOYnshbNA5jYglca2MhGLX8dDQWN8YkuoJ1Q+keW8whSNaf1WPYHPxkCa4M4UdC",
  "nJn4NzTKdpCWM6mybC6XD3EIX+Q9+Xt7ezOLUyIjOs+gkrM8GiLdkAzRlwXtDD96Lr3dTAQqSS3N8QDDIfgMUwdGhjzuYD4Sd5NNIy/CMHgycPV6oV+yEb0qzM1k9eMg7kW0SX2NQouD9lUi9KN0kTnsbfejTj6jLXMc7PjdiAn/Qjy7K5PtRcFLjJz+J9qNrz36zj2Ok2gWChAninhXsQIfHcGuNs7xKNsAPHdyPHJDjIQg/ma73Br/T2wbPzVNqXeDpe2efbnF+gEeFSz7II17yA96hkTE3Twougk0ZNE7aX07IYxwfl/MDEe7wq4HMqcbohWCNYN+FVBcc7VOSCZAFa0XRHFZnqompbQuWJdwNX8iF40gzHkBdI3C7L/cXmIx3DfqIdaHP4w9twQV11DduwjV/YO+D+3puRqi3MQvf2MTAPObSIKZly8SIrlsS4gXEx2vI110+EDw3RvR3UGlwveLsjuPkjsGp7qlJxM6pEEHaqascZiPQQx+ueXCSnFyagT8DjHgF1LnE/KUTTF0JjCCdh92Rv7B4vY25ZIvejejLtwLGIPt5BSaFcnFB+jjLxMCu4RdrygmBCcdJVc+lsGkEIh8jMylBDmToSIizHveMFhgTD6jnyu7NGelDlTT8NK6qQMJFnXg8ww12SHGhS2bQM1TwX0adgrtN0EBCeig1LedLcRpST/WfhZsIAsPz8jpIIHi6+OiSPl5DHuHD4ZIFu4fZGVsZfLYNnsiyRNiJdbOzOA+mloVk9WoVwoJC0m9IjVUlWNCbzO+OSXv4icvn5G4gR+vsApxadmrlop6y6mnQgsFE8+zI46mrq8kMIvJQSXHzq7UbpHONIY9/VZM9yRnl9rK/RYlZf1gcrXvmV8d+amaV4vegwfxCYzt04M/0Q9c0pGv+4GH00gPJ2r8xR9t70Wlic+qZN1DnkhlqDjPO2bf87b+78tfZfb9uuWd/F//9LH/cIsVqEsQAY97uTcLZjih+y4ir3YlhhB2H4tIZuW0d3myg3HnRAetCe9ZcIx6hyM5eJz6wbhXYIDDvMh/iQvQGPXUdx9PYdZPURwoKYDS0X5XpIgfXPRgnMGXXfjstHTBH3cfGPeDK/KGgJVvGgz6UOEUxLePvhF61lHh4H0s3MbGgy1cyIpsmEnowIhHGDypJMJC7G3v8K0SYvIq+2GNcFmFfEbBDPXIIVmS/eZhhJcPby76DC3FnVh9h8ircG7ManMDHxeZAn+DXzjiphV3lo/khoNaAu4kiC6MspSR1lVjb1mZNC3OojT6FwOK8b1SFR51uK799pk9CmgIrTu/R/ea390y/bapvoT2d8077lIUiqRcWVH7MhFeOoSxRfA4D3B83956JmshLMTHGOIRfIhBa/sX4mOUab1JWtMK9YHGFVq0KFXrDnnWhA0H33RO4gaRdmBBTbTZgWV06qLS1vYYRsspwYe1vUCdccqH47Ef1THgaloG4Rc06x4nsa7g6LT7oPZSv2O9sSyVYfICcqAMBYKV1AqBsBLZDCleYEuH7e6VG1sRBoVOGOocJD2jph2ZhFZwW+mQICh296pofgracln8pSp+eu/iN+xZSKjSkZlInlTXjbrLP8g3NmDvkqPrk79km4EekThA9Yj00PXIAHM6986wNSSIULSoiAJsDwoObmPNBm0I/dLHBb01G+M5BxEsRpEEdDaqSnHpjOovoZX1aRVoip5N7mM87ODuHzY5fdGUbm+3MVL3DXLruKdlgADOV3ynAFmPQYTYnBHD8rzWq8btLfp5MnDIZvnGiwJTPXwa7fsEcqFv98rXAzM9j20SH7UqvyXPXNs+QXXv4oLgc2v6AVVVcw8ZidY78LuqSCGoVAn7OwihqDaqiXuUTcmkel0SWcGcR8lEdhy1DdeF5/21hhykAaxzf1nNHcZsRJjvzC2ugLDoEYIwF1Cf0K9CYTVsQvDLiDcD7u0t/3LVd6g2Y5iMhbnoud38HKanc+iQfYvwTw5ikKTx",
  "ajc6BaHGbnTqU5S1huNQbIRq4sAfozSGQW+0LRRceO9dv4wc/r9fZzevPhe4Ixz+9j6GkoIyMxv/f+y963rbRrIu/D9XAWG8ZSKGKMnHhDLFrYOdOLYTTeRM1loarQgUQREWSXAIQLJH4r1/deoTDiTtZO29f3wzzxOLQKPR6EN1VXXV+yaXi1avg/cm6cfkj/fpABl554t7tpDv0Vm7M2h8Nvj2n9m320XoI1TJPJm0zBH80x0CW2tupKJa/p9r23YBupuj+Ad4Np91GZfK7Jaf8lYckN7xfOeZZYewCvJ857l3qq6AlG4aRXHJIp6WO5CennPjtuO9DSViAuMQxV8y4qHzEmLhdn0nIflXcTK0xhhpEIRugMKdMd+a1WjQokEMs1MiDnPyRUxD3I/SXgr6MkW4Lah6KyQ0mnJIKEjYu6h7gL8Sk1krcREEfMn2MSmiuB1Ah2PsZyB5X3V5I1cVouQrbbBknI2iORhdDe3qcpRgOifmpk97fkQYfKysiqEjlo40CxqA2D5k8mXc9QtN1SgtZ9G9WBIysmh02FO7QVnPvGE0wCglfNFUKtY8aef2UCWwI+pOcXjLoB75tNj9NG3d8Sfm8on8WXOMINOtfnCXb6gNRQBfLLvFD3qVHoWJBm/9hDk+PV9AdlRnahU4s7Tf0yZP376uhteVXkyWPn9hBenYmR0lBVlPw9iahjFOQ1QVMIRHFEtQHEHS6BCeaXffjaFyJDz0vVFSrq4Cu6L86yvKnYpIU11a1Z3Sqqw64CkQNGAPjqP8Pcwb8kuxwWz8Xry0Mjx3GMPCtWX96aN/ZtsolcMB30M3L4gozycJWHS1CMD5F+adlOTAgOQACGeWAXvThiDCAkS7m4FeM8gVHSGfur5evbdr0xzM7QgtAzLYk0GGaZtgA1xlpMBm8IMNXYL/2Yu7mAfKDl5f5+ic3dHEFP/q81c74uz13jKDpDgEz9SDYdkr7NlOXp+SrTBtw8rv5DgbWD1n51iR/LScqkhLhZfOEYtmjLR92udKbBTMUMk3DBElgqtZ3mioWfzOqubXUPMpZWF7dLDtSffDezqcFUYdh/Mg+TcioqgTb8KG2NJRNbYuCvsyvIgf0S969QRDj/ASx9/x207TDBPA9cvALOqLWGN8gzN/0PcfzRDGkIUDfMxPHBWmYvy+f/X9wvM7VgF4TzrP1f2nR9/hfTUmT9SY+MEjeeacXCUZtrrsm/YczzS1E+w13a0mBqDnTpIn3x+q93D4oZ4l6k0K4Vk66AnSsL6Nx+k48t7xLe8E8Wt132COLVzIDAqb7qPZFfZRQZhfj2BFmg87X6jHnZOEUmvxyMB7a84S1Hw2xwuqKw8WHLWsC5/LG9z6EAZGkZ1qTlFdbe0RhPezw3Z6G8fX4896KR3rYVPEpO8xAZX5TFWXKkZSu7Wq+KFiK6XWInQzcpna9KfeIdObHiC9KX5X6ZuOni08ybHd9F4j/aj5ouppiVc+K8GXVo5KPOegpPrOYxgXzaGq35alM9NwKHH6y4kvYkHLjGe7L+DjkVD2JEYX5hWVwAlk3v904Ylar2KIqJFxPMCAZl0OgS5ey0VF3SqyZaO0CL5qjtKaOoctp+juF+IWRVHXQ6uY/+zQ9WxyaV3cxp98Q2QN3pM/1XUOiDQP9YZddZGL6Cnes4/T+J7uCbynf/A9tXx7ZM/S31skE/36A8ZicbH3qeXg+dRoe5fzYtLPbMqLbQpnhBdExJGwDabEjebKrKnBmKmK1mdXcvwZENDjHxiSQvn+u/svEagt6/llSmsJtBoQfzIRWcP8gyWtWKw5/srE8hIDNbPHiYWj+OOmn5VCR9pcSatrg2xmtm77DJSO8jtMwMzsw1pqhPoUNcSpz0w0uLSgZfG86BMRjwQmj6Prgthh3hxJxcTLM1sWH6Ts5DIhWpUGTQfQwUj/LHN/HQw7lKA6cI8B7F408IM4tgBSZl89LadYK/4nAvOr/SJCERR2+RJYpIiCw5p0",
  "7nF/7O9/SHPMd8ZhqJa4Ye7upJ0VEwyZAI0OSi9Wxg4ubc/j599/z7K+oUnHmjN9jRbREUucZX+2UaALNDQHvTRZlKzRlkE6jb+gHZ79bHoTzwcFmG1zfQBW08onr3eaxjGewzruI8/qynbKuxaNdDLfKD4tsOHHYDylYI04wfREm3mjz6OV6dpIaaXSU24jpbojbv+09QkdElT9np0BP7hhTz1pe3iK5QeDpvwZtZobFs1jxibIeg9XRQPhN0WDASi719jXr1/vHHofsEtHanmoXE2yQJfkqmS9C1bXkdnU5C98SL3j1EPLyBHSRlK0wbblB7N4XMyLEfHVilhTsU+odGH0E8pBj9FYRYpOEpTNFN3rL1hQfywGhaxukdaDOOfwqHKCEX4++1T1aB1GhO2lPK1oV2XXWXh3Fp13EkGC/YWiWDNQbNLpEQjmq7hDFC5ouMnQSd6y6luFgad/O6bt+4gcluqggWaAmF0BW3/HWWsQki/JLcQ2kxR6PYVCCc4rp5BYR5ubltUkT1wiWrcp7fg9BngUx8XiCCtGM0ahhsTiv3wcBOeY9nSH0Z7RZS5JN7UVgrIUmMN5R6uqq3bPnv2/wiUN4mCc3VAB2MI/gyFFu1Sw17hiSADx1oaz9TpqzdpEZgNDW8zHnRmmRS50TtnC6UGj2zcvSabdY0q9FBaT1vy9OU1fZ/a3OKVE8sGmbf0CzgkL2mJoSFR8v6AYcdYwLDWKavb3lVHCijypVBL7LmoHOkk1J7RemoTpQFqSdwg6BfHdjbzrNEunV6CO4FKiPBUSCvpzsH1t30LhVevIknh61uCU/4SHmOYL7akSjpJBfBxnl/j3cNbxWQ/cpiNTPxzedM6svjkPZ7DpxXnnzi3nFlqEsMYIKa5jhX8tSmsCrY31xxIUMg/hm7zWD6jsROPAhsYgFVPleQ3A2iLxic9cj4qsyJyhbzf12oM7mAeSG3aazhxsKAexQxAWtyQjEt8jj2kGN+cNn9UbSITXDg70xhrDwgOivCfwjHQGwVrgb0K+0YPED1E+qXzO2Q7yS8pTvj1QR6DYYnYcGn0iOT+jzHTa+lm1VXwlTpOxmcqHgu20+9J6kdVblTkh1rkzLR5WB+phXQ/ys5UWWR03lTIU4FfqI/ue3S3Ky6BDYgumOPvk4Ln8jtiX7qcoj4/I71OU33fKfdiJyl+ufAxSPIpXFGc3g5T+x4rKxY1Q0622aI6utjBKXNLz98v3t0Y+RVxXvBYKtIjDrt2ZP7iJrvxG8uPSOtKuDcmAqz7AwAFc8aUhhHwY5gwHSq8L7K4IEXq441P+McarqnL4dF1BQtuqzEsJm5Jj1RkYCrnbm7+3/NcJ5px+tIkckXIey3rGl+FlxYASTkfRrJCgZPF9tP3yWyV/rGk9XF+VF8S/+fOucZuvqCnXX7eu8Enx9SxbXGdaqrAwwsdqpRHfUoEHvTP+DYLp3KrDXYPY9vKQkMspuGvQUIoaDSX5Cg2lcDSUok5DidkBih44wSlf2sN/mL6NqsEJ0ylGJUf1HxWbj9JxfEn3hxaeQ/S7+300SmfZmcY9FLTG8x7rgMRDgqFKl/P4FqNlONI567b64QgDK1QFo3PjZxt294e8b8qJV+ghXwu+L25PPr8ZbG5O+Qh1VFMD3aAqKAedn0AUB6e9b+M+Ak9TJrn2+Z2jD/ADoQKegI1Z+OEAnsfkKBV6CFXkrb6TSb/fTRQHCH8TFSCqyBixHqJ53MpbI6T1A/UXdlCQ0hM5EqYWUUoVvPiUDZwTWr1Wq4Jem/PnLFekfjAIZ1102iL7o+WxZQfYBGUlEcqGfcJgVsca/QC9o9MYCSatkwf6aExCQSMK3bTlpzY3U/pva+PMP02iGfqZyeKCasR3YJ+e6N5u+rTz4P5+Y8lYCrALtfbfaTrR33h4CFsBJSr+F12uNnQbb0hE6IpRp2gLfEXaNx7tV7sL75cZCAbM0vnl8NTbBnMWWbtqXgW3v/BNEySZCC2k",
  "A+6aLPoc0RvGMkTz+FKfqnz/Sp0bKMSYTY8REemRSmfH4+gaRhFTHvEk1D9Op+iXp7icm64JXLyBVuH82VNxwdaxa78745mKC4pPVG+Cs8fn4ai8MNQaGIa3CIfHLutLv5e3bqurYRgEHfxv5cZtILw4s+stxu+IbJ1npCS4I0LzqD+OFREw/dB38AJ6kOGfOf65L3Lq5Tb8jb/fiu6sfqphoysP7sx3+HhbOl4Xf0/dTz992GREeF28pGfn8IELumdFRzyiemSIaKPWlXE1+MSc/uZmY44UVDZSlcvA3KJMjaa/g0oW39+PW0MTJkFfOtCxvCl3DEKVDIPeIfU+phF2/C162cAubeGtDDVcSTNCJ5aiWdc+EXBOhZLNyhdXjmHLy9dFL4paK4pY7bUCnNl1Z0bpovS63359p1eL3pr+w3pZXYHQ/wAaGcYqOX1UrpcHv7na0v3Q5wt2rRedC4yAkWBsafy8lcEqugoIwNN2vQ0jSoQnaNenhjKJKrKDQ6iWW8xzoaA77VedzsgLmCmUm0xiY4YCc/PgrjBNkZTtB3eYPjRcKch7Pr9MPLr0GZQtwfWUAoS4LHy+Pe6NdcOc4uT/4wQxVqiG6jTwPP5wsy4q4TvKD6p7ALUStw9Y+D9HSwNeVY7EwZ7mBVoKx+Fl+nKbpE89QLJAbrJ6gfiroq/P8G/2K3BgmwLcNGEyWSnehrSbdHpJPkhOMCaZPUQCA2zBoLuxQ4GiJeWNdNKhlvxZHlgpmQcfjn6UnMw7ytTHfN+mQekMmSVigVCNn1u+LdEQ0CGeo0M48Sjs/4mKTAX5fve5dVvOK7Xbvbuw4oNwfOo/3cAOYZST3otgp7rt7t+y6mc+FOsJiG+TlF2MWrb13QvCAPqJzSj+BDB2QQUaG6Qlsppe9vcxs7oPlXpq5+jvey1kTFbONxWiKNWVe864wAMnE3gbj/UEmgE2dusBjS00i9m7LS/K00k/HXsKVMaetPt7urD4EumHHFuyYx1tjmFyzQAilEjMp4/8mLIhp5cFubvgLRL4Q4FC9NmTeA6SE08q+RmGMIJ5rgY/syYFg3hPEV+pAa5oxZHg0z9xJPis6UiQB9Eoyo0nSgMT+fgFZ16zs91z0JY2N11lSS4bEPhlB2GinDd8QEllb2z/0gZ8yUddpeNBQzNRkW1qplZv12zh+Cva1tAsozg3NE7t/wpvcc0m2jp3nRpR+wWNB+JZfLXkXG9vOI4/kYrbUercTEJmweg8D6zgXwbBpSyQvp1G20fdvRQqC3rlYs0YXnQpKKVce/y1oJ7duGKa+sYJ43Qsjm7fgO3eNNcCJuGoJsZSPgFskG63D2b1pIXnbhM75SGbKozeGxBZY50UEJUcEVONN0fiU0kyVrGIlSEWNdgFmAuz7t3CStpMKfuaKifLtZWdjbupZFWC/vIOVDfEwgVdBm+dd6FMwGnSKQaSrkaru5wPBauOQ1aUfOejTuhJNMfRXp22vR8jlLYKfoy3APYBwrxlKAm1idiIT1SOhDhs4PgSS7TT6W7z1rEagQ7sj1piyBoEG8PEWoWYi9MZ2HozTKaDcoKAolBOMmWEng3AeC5wWRCMoqW39LZ2OejJvrbbGZQs0UJyQqGmsDgPNFeGs13NyD1t0oODRSOWJXnms7qgAaGtZM17Rly0NngRJ0TQ4/30k6it81TBgxIeuYZVum7NWI2FracVi2xKbb/YDSLVk3JEJXu+wOuRPNjepzOrmY6o4pY0J2Gvvr4GFJZrC8vHi+UiAEuUdIZsa5brjFAmv8Z1ljrWja4j/ioTJ9V9tczOWRsWzJi+xntf3yfX/VV9UmtGf02HNJjsf01vVJfK/zFYp9Nkgsa1CNJlmE4oeyuITohFnzYhOhl4+rBoQnQaIKJTYSE6zbpL7C2kkGaTK6wfEShx3RejzNqZbnBnyoPZ2c15933rgqTKmSNFjk5P2zFhkbduQHacd0QmXCDNBU6QSXd/IpyAjUYlJiSsMCZn",
  "YiqqPQW5fGgElI0Y/ovTUpOWMhdv0Fy8KZmLIfXaLsIRSVbDtAvLljIBTmP0g/8a9QnhBf3FPxX431O68j5BP8ybHIr/FE0Lpkh6Hffn8ud7EP2IZ3cAYzQmfDziUCqm/M8Y/zm4KjIYIXrXLCdeUPj7l+s85b9+Tm/UxeM44z/Pw5/z7t21MfY6/t92+s/jp8Oa7AO493j4fNiHexLiDlf63333fAc+QVAW4MqL6Onw8qkf0uDD78HOs2ffRX6oK4Jr8c6L/uPHUEbPEri4+zx69mLXX4TpFAGWLjCBDObpa9iB/zOO5tD3Ww/uBD2Y7rzH48lW8Gi3QmVSLkkcZUG12EV4GuO7onY0Hh9Hn3v6ITokco5TOprsTP+hi8ErkDIF2vLi2yfP42cBqIRvTn+R2pxqwvfuG3G0oulH1HBGONidau2KEAlfUeZdGqUFDNrjrUFyhUxaMGJFHlsXGgmSDDIVviqMQW1kjB7M/8fjX+RJQ/0YF5bCNcBmnMI0gTmP3/wGplnLn1z+AZf/wGeIw0hOjTnjl59U1xYBCCKm6GTN8nfEq3/5YmcHFhdFg1G5zc0NbsPmZivp8nk1U+zkhnLuh5bNJCfAA+oI2z05yDgziTO3aQvy7+9Ll07wwHIKf9H1IovnWNnb+PP9/ZTCBqC6wHXOuLbeWDn6S1cxam5VDPQqbyCG68dfTYFRV1+eDhDvHNnY0LX3JY8S0eC6nBov+3ZfiBefkIXXiQ0vmaGIEnomcyT0KdtE57GwFL26KphmPMK0FuKa46SNjGjmGETw/FxU6FE4rFqoZKCObAMVzbmkYqAO1zBQ+RTATMue73cqU3G1P/ySgCegP1y4UpyS+3ygqoL1tYJTKmqJeH//Nwwd27Z9fPqxB3fUPJRNGncH+2pUB5Y6QiAeyV4draVhkbfa6ZvmmOBsUgcUSOHBOjRYRRg6QcHL3Rm0JGH3x2b/2totWQg6HZHAKVRRMP1D4QhDIQTTRqPxGaHVg07Swil3d64wt/arcDcIR+1MdqWR2Z+21I/PINqeB//rBSIT6SpH8Es/NTRPPXr6OAg6iYoYK7Xjr33VC/UmXF/lF61TwS5U8BWPPUeIflqui3BAA2F3PGgKb/Izu4vPMQWnNAaLC6vp+VIyQ+xHIjQcpxii4HIbCgUh3/oMVZt7C3cczHE1Nb2L7Gq35msNpuOt/uhba4hgmlzgItNX8KPgQ0f2h1qcfQv2Dj3xEEap/NBt40NS2u4o3KZBYeCItuc7pJgQ+D+qKj4YDqNqTj8uFtyiaJnGwlMxEqtfvAtbW5edB3c/4ycoiYhnaErlXDgEIyNNMIKYZohehp2htCa/c0HRyu9x1lCQsnexYEFkyCwU8xku2hmiEirQMnMypdY570zo47PzoweE1WDHH+2KTaRH1IKvvZWQpFHUuuAow576zHrqp2mw2ESQ3Ia7elkY/XLr8bPHFfUSasnTFXUMV9ZxESI4DUGu3LaFbDzWxIfjFYR9OlxRApEzIZOw2SEMy+kgYWcfnvu0KIr8RM6Sommgef1m3ds2GbFZOEHZcMtou1lPIxqOa3GCYJdHwr0rTDFujKO+jeZTRhzjSmmbm6tN62V/vq838wvrkHDsxDnegq0XTnA5kDv3SibYkOLQbl1P7Du0d2dB6/bsqnsat94F6HKFH7bL9R1jYxnZxip5ja6pfJdjPqQ/LjkvscgI7x8vqr4vBvXDio+7O3vHL58+3jt+9EilQpzY8njvRIumE0seHyvPwEE3nbZOgvBj9/bsgPx5e+8eVVt7GY/HIGhOLCG00e3aErvnp/kILFLcwaHkAZ6S9kRLtbAs4CdKh4My8ia+hIbTaqUB2PxYYTa1egNvC1Hyk16dVJuk87j6+kfmua0nC28cXSXlQ3lBibNmzLtHvoKKU/GbZsNQY/2wYlfgXVgP7qi9+LODVjtSt5fpuLb/K3bN7ahhTGhWnh2fa6dzvzIufZNkoOZNZWBKLLEUY+JR",
  "mI8Bbxew7OeMh83RJw5X7LLel6575y7TE1ym4r4H9TbDyK871W+3ZyeaSvf3abB3YLBV38Gt7oFClj3u2lW8E/c/QgyZ5hyrU9Zj+vSTmiU8YPTPSt8PRriaqmP04E5PgxPHOP5r1B0d7fvgDj+Xmn1QrwqME2jhv6atA81LqnSCA30SME/gdjvK8/mioiEcNGgI7rIn/zuoAAe4jH+jt9XB7l6xNWlfim+2xuSp5kaM8snYma9zaOearFhYVDUWsaM40gwWRFuhzWxubpgfTg4aJjojxbwhWzcFa5iwqFIMGH+4jJf5lymUiVUcFtfSaKlaVzoXNRv7gzujNfsmRoj1G9YMMTQIJqAhcOabbSMDMapFHbqOdKjgsDtqQIq8RCDJ28bbN3j7qvF2TPffNd6HbxEUyuHm5hCBanDYMMT69NW7V0cffLXgj+1IHSx/TJ4gMECVWvRD0tLeoV7Vc+TY3Z0pBfq0xpFG/g7Cm1agoeFOurZVs2PbEi8s22W382RHWQ7HkpxLNk2zb6xjV5yvZ6Y+4q8lbw+8E82R3aCT660lt7YWu+hJZ+skoA9bQI+BypSAGqcP2ElddvyIWZ0fMUw0ZKB86Xtr8O2jeNB8jpccxWPDbk1zrtTAfRq3JICYKqCTxyvdzPgmaBwrqOXd5mayIcMBon+0jIKUNRPYzVaWIj3DLahARWW/DRT0oe0HfadbDc1xPaIJNzH82r5zOCepKunJPRWEfdl6yK6dM9tRdf4Qk3770DV9Ew1I/TntykkQdyZVph3Rn4RRlVAfXZDHpPtH68JkEaDQjZR8viDALAyhEOPwsAX6dRTAEmCxmpU87GBVqyILLkGbSIRCO2rDYIO8Nv55Nqr9R1DijkR3h8osSDx7v785RLpPfW4wiLPLeUIuMMZK1Ohe/5x+e8yZs8KVwYlO3vs3p2f/zP55ev7tA4L+Kj2hY9ZWPMUwjnuNTLPXgtW3/3t0jcxy6nSTNrA8sOKjtC1nXapuN1oJM7ycvHNH9Ts3DOQ4nXf+NhwOedOMajZNJ0zBACDoLZHD6/ffpRTisY1QXNfOp0RLt9n/iFqRtb3O7V9qr7I8lIRgGOdRrz2D774FSS7vP4GfaGrbHdSXj8IHdHlb13VrhpKg+GA3KyAfO4Fg/yRGszYqfZt+QgVweZiOeYXMdIPIIhdT3C9B3ZtVJ74FC31OT1WPumdzirW/ilvz1jRw+mY91iNNWlOJDotYgblwcF9cT69ND8zFv4Dv9wdhloqkuXXwMlh1RDofZtOtUbc4MI5oYYChb9BkzAFGvRebohIlqh2kTyyBn68fL7xDMBnRAaIGz0J/jDBU/D1h5tX5x5VGPUhyhk15Lfk3v2GmN2ddrjrRwXfCp4kJF4/3BQNsV+Xy/Ig5mXWudWt16FYiEwctFReuPd8ysUHTHP5Wfa/i+uNElowzxyi44cx02jkRvNpRe/9ANh1TCnuCCjGsRemi8+Qr3mSsh+HjK8+qa/pRDq3IkCxrKNDMl1HrgjpJ5bn62CWMTur3vvnmN7Uoy7NnkCD3KgHot2a80E0IG6/gGYY0Q5loGgjVUkwEbZg7pvJl2wYEwQI6+vDm+OCtKhLCjocRd4gCAPUn3vGbw4MPB+/eHvzcvgiQUilrXxbzeTzNP3BQCAZ9VAm5PiiHZj1fdGSfu9oqL5Fi1z6AE+DChGUcg+L94RUeS3/W8e4qLViiMB61xgZWQVlMU6sH5BNN7xK7BAdvoB53Kf3vE1VOrGM5xhjLMa7GclS6hiI7LH3lVYkBnlQKWxHx/T8fNLC7G+4+x8NtVev9/QYpIL3nO533UT5q097bsl8Ad4OtyguDbXTwhtmaykqLtZV7o4IE6+kg4ZhjV+vlEhIiu36QpsDSONaBpRpxTGc9YEg0B+nA1K8sMIqe0guL2IythUVwAaMCA1IJaGQueD7MZ4xLLFRLmtYbnm3Da7AJe7DqGRrCXntYIxJcyn7q/XRw/PvBO1hsvx0e",
  "/IgRqMvJj1dEnf6E+EG11JF8aGF4TK14S60dl1klm2P8dAZiTZwnCMVYEQnz33UvTb7kdT9FEwwmhB5vgRId1L4Wo1d8/bH4t/W2nN9W4WN9S4gxXrek9684Fy5RrRZz1DDxbCLJ69s2JYgg3SnFnPRIH7mGu/7uM1SB4hn/pRs9/YL+KSm5NcOvdFffHXh1mVXqlS8sc4oarbCenNMSGqzIZ5RnVsvOueJlr2RJ8kptEf4hCBsM6k6yoKkBWgu26EGxHVWVmhxbF99cBE0t/H8hyFNE27IwT5SE/6NhnmbHn/2f2vGdQEzGYx2wzBIHAYoZuIT/yBWUAFRooq7wjtjZcC6qpdgREC+oQ65IrOj9/fOdUK0SibA3t0NrguP7zS/1UjXJ4K6xyOie4HVvw7YY7p0/2g7UYcFNd3/7f0sq/k2AXCqOolPKSlRpHo3KocwZUFNmbTzIhO3cOhX93DJXxbkr/uUg9MkgWaIUhVq59ZWBInshpVpcx4ZgXJrXQ2QkUMiRwiZCvJMZn9qGBk9Gz5bQtvk7rgsgRDugw+ZAqC2LjmVlLHCyitY2Q61ttioCN6FgSzpYi7XeU9Z1jrevSCkR35qLErdDWHmw+p8/9h8pPLjdgIl2TLHvnGJ4V84Uu7s7vRiNGhNw+aakN1YcV5R83RgG+ldGrDTHhy68WXFdjLVrjD1deYPyqBwlLDP+EmVSP04Ay2f//c/p+bf/nPbulfNFX+HRUw4wHsQz+JwM812Lh/BfUOAmHqyIaDSBLQY5bxP4Cc2Ar82LURt10jAWKPNnO7sL79uTV7+i8nbwsyhz32qiVMQj+fa3n48Pfv7h4Odv/fDiW2P2fXsROl7KBPHNxOFhEKOVE2Rx0bFdW/Lg8cJxeUEhRPUPq64oqRBh66VLOtplpYupx/PexTcYEqUOwp/v7ATqHny832isfiyuDE4TeZVQBnBulWfTCBeaR5iB3VGAvS+iSYRhIEfJ/BJUVX14imwKG90uvt7apssAQMcDd6HolLg694kfYnSOnQqH4fS1JE6Kw6mnEwYmZBZkJW4luUo0pEHH/lkmOS04zc7VP/SWmrflUT5xoFwn6sFut1tglh0TzqJ605n1KJLy/r4IqUinCG8jvHpLywrtz/JbeWIk0xtYR+VXT/UrC37l5qb1bv4L6VFvo83NJG7dwB8BhrvGLbwWBHuz3oxeTXtKly52nAYXqr1wSzVZ1QszCxpfmLajIM66IgBdZzVZeqwRancmzzsNFan8miI6SlO17f1GKYdqfzKYkW+ZCLu/z5gGOieRtq+O2dAwbIhgozkFEQpgG7AsvRYdLpN0LpCUKiERAS1NMn7CMJYNWYeOgn8SZ3VaNpq+2SjHGGtWb7//IjW7Hoq3s7sz++Tt1IWa+/LGy3T22YKq9k4jkFHcB0Y3jWoeFIbSle5Zlcv6VgmRq3kx051voLm/qc+krkR97DBLjwWA7zgfMeYbe8LLRlvV838JCWCvfaGDl/v7GPm1/LTfmt1B6XxezDMTx20Nw6etW0x26Oy+gKEQwwFWFBhts4Xv0V43At0snnf9ne9Qfj5+7hh2ahWxSRetFS6NuAbqDWuNDwpWWS1RNWuyFJJDEQISkrNvTv+ZKF4tr7b3QzElMnm/fuB9D1paeAJTOqUVBsuoD7J5pEIB69M11QjXDK3njBovW9ADpl8+TjzHYdnNo6ZRqh8O59H+1/d/TWT631g+BEzncKHR8nEr2EYahB7KifqI0LEYQaCZDLoqBPZvahUHTANZqnK96gwqDMw69p6rg+aZjvm4wa3lsnVxZs9/g/uCB6v++QU+K3l9wut900vBcOr4f/PB5KkeWSuYFj/cuAkWBvgwYQxINYC6VutiX310Aa8o6BUL2JnSKc2RLgJNq0MA6Oy7onI6H53R4w//9vCcjICiSsoJtt4b2CZ4cuvtZlAgkp9YZIEOTi4awla4W4O9G9zC4f5BDiovCGb4fGyAjyGV0HhowY3L",
  "2ShG5QfZPUGChPz9JPLd45FpdJNcoSUPb09mQo+JmEUfoEY92u18FE9JSaK0yYzcsBltGCpnMggHrYpC9zMSPrLS1R+3DJQjOTko0hcTge24BwQ934vRtFoG1+rAsVo8NmuAss5t4AiNncpXQZt0EFODkNlFllKTPvyLQF3nNqarBmudC1arC9Ba7ucDVJwNnmu8oOw+Y2+aiBEEafuh5Sa2Ecqmdgmd5eH0XLxCJ/N0kmSUH9Q6s6hJ50QG1cPquv6jJAjraEvPOYUvA3WY0RLCcVdI9nCEK3lRMOhZ1wY1+XvU6ovHICByQqhg7ICecNwVExfuKao+FxclT4tcHbaDBHRvRrPZPL2JB4efdZGi/HyC4XylembVBMOeb+VXMT9LXnzEOA4hSwLd4+TNEcM04YGFgBTpcqh3RmCEIxzTO/NMlkfDobfp3aTjAtZ3TKhKuPrkMUPCMv0c7QnSEZ4B5mAlkIo7TkYM355J4B4+Ut/AppdJ9aZh/FbVBuvL234NoNXBuJh3PKp8W1ftXSoWsE35E3qYT9ofS2fJmwXjSTdYyoyttpjHnCw357m25z+aNSBBEHQPztwtR/WsQ35aDg39ChTe98jbc3VFvm3uImglMUnURHE+uBtr9KU+hw908I959JkjfMcVqkt4mbm8v7t2Rh2RbcCMJ/2Nm/v0GCFaZQJiZuGSAAAOAtCtHSv814s1dTStfvct9dtr1r0lUgvLj2GzGGO4llrydgRtq5rCSDYwgfZck3hQjwVIUBiIAYsRsBjSJe85bBEWUGx0/FrLwJdPIOgAxyZY8iktYuukx5KpCkLD6S4XUbYsgpJtsSIzN4vFUFDN9vff4UpfndpbYzjgtFC1cbi2RM7mlZdUJk7pJMMOMG42H0xksVrGBPozaVo6bVI0Hn/nxvvXruU8TceUhM12d+2AKJTomkNP20ggvKNk4NcdeiowlOa47Ad3g4WRknWB6uqBPtSO5dMteKKuD5Y9zEBoaAawy17J1aXPoHghNl1JaUm38HG06eQxa9FX05VVzwwrOcqSoNyUl4xahb//vvYL658g/gtxR+qerC86RVxhMUxNJ6iyGvXFUdei+SXK76p9yB/4r5INeITx7yA+ImMKrkKFYzTBx6pGlciVKfEpatqoa6sjPfzuDkuGHvdah4RHz0c2PP7UOpJm2sguky3sWYLRqa0V6xlF46GdasUgrCP1k89eeenj33QccRvPjyJkWQ0WzRuhK+JRA1/qXtHS3bMEvmh9tQGiaifi77iooALTPqMpRi2xi/sNPjaGdf5m2nvo1S4NhEDczw2zl8mqoFfigFxwU/VrypLcftEvUP6L33ShXneZ9oTzSb2U33OZyuVgcVG7UetZ2Aj05UyMi2VyTOzJY63vpeN4JA2xNGhNEK3m7cUScUW8ak/qVSWn5vmv6Ti26n64RJ7ZSx8aYCET1/QO9gBoJb1S1HQp5czqt++U9rf/wWXuo2ks52RUJ58O8amYYnRWSH46zivQR7Xqzv299bQTof1rPL2MplFj4O5c3ssQ2FIa3r/ll6oBkz2LsmTtiqR8taq3aGiP123RIfJIxHO3mkqssj0y8AEHPAE2N2vGqYGAzgzTV+o+2ORa/SdZS/XhtfuwEajc3Zva5eTF5Z5X2+eK6ktKZJzeZXRdzFzA5vKEx4NASrfVQQMlsel6LbTsRA8qGKuVIw+BDW7wZuyb1/0JE8FOxlvpohf40/axgrn03e2kvC4qjvwHd1Gky52KZG1CF+Rh1v47h6WAUNqSofI8hiO58i91xd1H997TXdIR2nrb9ksw01X/5ygZDBBnrI8JbQZFewNMnc3NjVafWeNAR3Dv4+WEs5OgmLlDG7w+Mh0RLrX5Ep3ScxOaj1H+UnVtYBdEtcb1OoF2I15O7pfTqOSxCha2QzleheJaqd24lGsrDzSpBGNBMEPKh9aFclsh2Ww/WGzLtsO+LdSH7BimX04/qBAmDOnRDcaHlrTYwE+8",
  "hRerACx2sU1apu1YTdh3vox8yWbn1Qh1D9riZzt6071JYfbshP+KWkHdp/MJ9wjjZ0bV+Jk+x88IXaR4BzRdpPpdiovv86fUxJITXk53xzoqH+Kh9Tiwvxgx7sOhfN/o0SOV+ve5hQAoC20SDkrfffFF3x2EK8IBNjenCIVGl5JB1papEFaQwnp3Jb4nKqFe9iG6ys7KuaDnPVUdkarBfFEDkbsUR79jXGvZn3s0aCn3bSQCZEt845iOEBhnbRwmq5y1nC66sjd6dT5cJzziMi2meWeHYiPU3+cYdhG3kUYmnHZbGTHLDspns9B8jI4l/Cc/nSqEARG9WU+OLPyOScrWSVYp7wHN3B+DGlzri2XIbeXzg2ffGUp7jBxGJEjlE4q1T4gsG6vDNjSYV9PO5CrMHdqLYq3XOttQnRJf04EZHYG3Njby0N+FwVQ7tY/xPicSvzVv5Wzv4D4sto7vtbShEfi224tKG18WNOR9dJ2BfjSWgLCd79s7OxgNxk/MeRP1NuWAk1LfqUk90vpD/7FuGPzElok14LSP7CTVQLSRqi3Eu5b9Y3n8csv+EXOp1OjHu06jR6DDjqHJ16y12m02BkzoP0HMODVo1HLbRPpFWT25Y/WYjhQTwNw+yMUGkMwORN2pwYNTPIu2H93LyUE2iSeIq3/NkcPKQvI7F8pwqplVuHtgrOjiIlisgbpXxx8tBM55j0dqOfyAvXSI6lUOu9p4AomZGBjXPtrQ9u1apNAw4XH2CHD+0e7CM6Z2Fl9Hc+JI0L7qh0vT8aTCZKpYxz2t4lbrWthqM2hJ9mjXJ+dJ9Zh/5tfk58lu5nrWsXOXVXYbVWNzMEIcIygP3Kqs9q4S8aUsTOQnJ0He83VnsUdIMfxK23t5BKqtkHpaJx0nltWuNu08mZh6L7yW/rEIRMpFDmCO6I84OkrtkF+OxncVtUh1DVR5nB7WA/Sz8gRLIPMQjZH1FP+uPEaXQ9nWNnbM8zAs1tP4y2hGudrh4/IOD/uHySJ7O0CWQ01qSLYtGx54OBEm9clUY2d/4qSqZB20/iSWpCq1TCWMjanMY6SIYb+vpW2xBPnTiUxMq17k8Ir6dCYi7HOTWbDH7f3oC9NZtKOkPpVENi82GuOyQVgfbEchttQq9mmtaoB2sTQ1QQqYRhgnS10zVibwiCOm/nV99ryolxlHTN2rjDPm/3qizFIUdJjTlfSYHKGLm9Jjpt1cpcdkTekxU0yPySwU9HH3jiZiZ8oTUixXmUNwVf5SUOd4QYZyc1PgoOATk6tpaxze6Xsdq5xUKYMEd+QvqbKEcu4q9PWpNWOGNn+nLagKARalgryOdDpsioZhWpMOK4kVhp41ZioTii2J1giLifMoGWf6WK4/3mL3BWr+xQR7XRTwIx3AQyeYIJb60VWUgIaJ53fiHwW9PQm9LEIdK/SKeZGDVhR68XUGnwq6HUwb+PfVp8t4vH10+g9QN+QdztlgLmCw2ljgRu4/DCxqFiibvxqD6jXNj0bJeLAHAzkYENs7emEwgK/ly7eEDJrdxrg+0haU9T5Oo0E8gM2ifKmLqjuzDLdVe2CPgq61GYbb7XaiebenxLttl3b2lyk6bCpBQb+OiU63i/JtEGUjCu7yJd/nB0zy0PFYpCToyAwY4ky7tMaIst3PLF4HPlLPdP7MuHd2liFsJjzwyAcFfczOO+Q0Pl9gVL7kewl96KudhfdrgioiUbtSQFDn7Mxuo1XyWF89h8qcmp7DfZk3xAVm1QX9fW0oVFGF+gBXvEOuCExh2HBxgZoyh0cLtKDxIhTA3m9RCipCa/lB+dUU2PwhQYK0XzFTS79aHoyjCSwi/jFJ5e9V2hnS57JfV7eKqNTE16vHx6eerTTp1fOF96MYOq9QgOAm47ZrAJ8DRgKGTma6fdcUN6h/JllWxPpXTBVR8qe6NBDiuZpeOd7B5JTpoCBO2FPOmHWbkKUzXdM8ztJifkltOSOuajMex9/ZVf3IXHY4B3RO",
  "CczRjMPJFD1vOCUcZ2ge1POpFQR7UwR5XyKqBDU0mrbyMIK9YR90Xt3PpPX6j7KQ0lagdhDcEzAEQH7G09YnxM9a8Uh5Sf7CS5LdYGN7BeK+Np4RhpP6BK+tgJnwU3paiuSE2Rrf32+smFAupFJeQbqH7rqrsj6c+cxn/FZfCuUKCUBYHIoN4sx/zX/555oP4swX6kCEY08zLM58D2f+e+ZrsYghoP36JeeLPQIt42x9n3xzsfHN8eU1XHPTs/xcu9xCrhKB42HylOvEJLrx5xDzGL/G5Zef96QK9b6qDP6DBlxDiFzhz7DiRNIDBSOPq2ALKXe9trLQZfxXbrgN1uRkK++rgC9rq/2Am2t5/zSWJZs8/KwyeeRXjV+7nLFlvQd5KvV5VUuzVh5cZ3GmsgEDTOZ6bCdzOcYNWC9H9bt/AQJiZDb9kHMLWBXoIxTKtX41Wvrj5KrImEGTnvFa1+k4nXS8n0G6hN4rJp98h/EIoceDH3o/RQgwAi87uM6TYQBm0SNDbj/JLXp7HmTe2v+GdwIz2aJLkHOZs8WDTvEOB6Hji4j39Yaf04bPdZScxTU7/Y+2u3gwRvlEAmWUTuIt9JNlVrarxFY3wChXQ5rrAiLJSfR8ZTSkFZltMMYwIKQ2fUL5HAiew9+nfRXmpcL8j8qR3PR1VtB0OXRa30fgucjosf8ZK0o+JRgH6WWByh7S5kV5LKpfi7DtQAfn87ef2WZNI6SWyB3TWzOvRVYwYHP4ntuX43iY86E1mWg2kHmoTRVS+ZwDsNxsRkhTRKuVGodJjdEMPfikuyLkfsbIM2C/kiffevT7+EllNs01ZaFMmTL8EZjqjHhESxsp+mCARuijvI69D3NQ2BQ4EUEZofdPs/kV44RKtoQ09rc5w4LLyqWl6VQhLoonjEoftC+CXktbRJgwR6xPUVCDLYQJ70EIw+2Xsa6OBVGJM1d3D77X7QBdQAs12/i6oFfhISGM8TYoLjnI3eajQT6101+rbS+HVCpHyysvcxAvVCniRt/YNRP3XVyTHvv4+fffa4lOKVUk0igUcH03UTRT2Dtv9dP2kT/hGA4ST+l+9gBbeZE0fLcs05FUGKtiR7YCd7JLeGDkzalKD5W7r/A3aS8Iym/5cMdVPY//5e9/q8/6a5xQ+F8L3caJ9kO8znTU8Sgj/TjOMBziKJreRF+AehNPk8xLLH+Qw56H/hObLcgNaET3jL//AbboppDHYj7GsF9oXuu3X98FylamIcHzAZwOsXc8BzWyqQqKejVgQPWFuNFIn4vZBFPGbgmaShPNl1WYd2JTvOl7OU3E3/+FUQ5BhmGrcAZ+hHXYb3yfQPPsH+ASbio0L2ZJBLvTr/RvUylNcLl/BFsANeNztE1zuPH1YI+A4bL/Gv5pKkIZpD4D4DSVmY0ofpWTF3Po8FlaF7662hvqSXSIrOzUZCDbo7cG8o4wNJZiYH/F/Xi0+bfdnb3TGBO36c8PSMaU4F78/xjwji0VG7yK2kLimIchbfrYFBfNlu+meCreGJADNpmslVCWgWWcSaWcU4foyyUf5hQ2nWmTD7PRcZkbx6WzYw36er/C4wXQ9z43bFiU1y9RQAK9A+3s2M0NZS50csXb6SDgEJoDb3ss9RGeD/vd2f1oP0b343p4fGUH5Insf+9bDznshmcLykBCINbBNwnDNqI5NZjfbBUzTE4tW8OXeJ40w/OhhPfIFdaVk0xgBRTKG+oDbfcui3mWzjuzNJnmglp6uPPc+41lM0oOFNCCbMBy2k5JwAK+rGemYgUBabIP2EqTj/T055hpa+aVmkTohpmqWCySXOfkT9BOFKebxoQ7/RpWCep6e2PRLEk1JkvYD2Oh1nOB0HG0dWHm3YQVcbeA65kep0F33xTCtnSKGfpIEavK5PO5w7iXWqsPLCgrFzgIU/iiecZOWzcn9j1yUFOnS+S+hYE10BhYvnp/aZmgmEDX+p6Er3UH3HXMYYFYGzAJdUCvFfXrB2c7",
  "56EqrTO2KNDJvbrgyTBIuJV7BAPH13Dpon4D6jMiFrZhPFAS49E/1EF/4/sRGJtzizuwDF/btWklAOwpqhfmIupramXKShzgShyUFVK7w8VwWK/PV891v8Zl8q+xfT5KOi5xv4kcr/CiR5xqUHEgELcljXLSrchEkNuD9M0gWPSYtri7q0l/JsFd7JjcE2U7L5ToSITsOMRzJXKMEzMtLdmugmlE5M1IDoDiGJne7+/rSovSs7m5zWW3E4YNm/B3BQofZsmzUiYcU3PIOVpbLEydAqO4PYqyFpcLNjf5jw39BfYV1nGCcNDwCnW/6MLlbY7NKX1Jb6ezPYijAXrU73PWN8tFdjuwVyXpvHz9cWe7n/bTvHz9Scc0AfeB3nPrwjy5HP1BOnTvRedZOMOmrUP5PsHjjR7YbzTXxK5tgWTICZMXbZVoFPidST01vFCs7zM2E+MA6Tjo1ZzqsxmfhU9KjOp9hiGhI3HPzrFxLR6bN8fNrylZQSWcj8Y66oLOOSvXya54cMfd9rAK0PmfEdmQujc1vN0UjMhhQrCXmwwxFZJFyWt8AhKhQLQ8MHxh6c/5kAeensfXkQp1twJJ9uI1DN1c2bnCo0nKyofUO049FHDKri3btJQ6LQYtCdBZQTnW7MR42S/t6+UtnZK+SQA6OLYskiXXqY3RNOPCMt973lsBNGo087HmJvChivm8MnoCp8tUyRufbGqO0ShPstVmdRmqttauFpN6lmbQLR6TeHs/FZMoLxvYHhHCE6lSaxL2QRkvYIFsFa1+oKnB/w53JCT4jlrUYSlByJKEJanFT0mMLAIrxv8bm6x01uIIQ8x7tsXelAlkMv3ymZbXtTUNVjXykY+JFuXdWqaGX9fAtYD5vWG0RbqI66mFqyQdEsyzOaW9zESjrbDBQOe6TMdLp2SVndV99/z/BNJqzklaJYOvxuy7IbMvR6sPLIybMMITbgsvnj/43A9vHMh467LjmUUvnagXFBvwPkKIxyC8KVt7MBvuJk3WXr/J2rtBa6/vorgqYvtROBx0hovurxF8BpiFA7BE89gbncmiVoSYxFSokxdms/MO7UEIp3NjrKiPwnJ4JOpP6/bsqPtRH0PCY0RoeGQTGn5U8EDqO666ckJ844C9UrwbtFepR1nn9iyjc7uQlZWOBNAgXearaT5PwHyWS7H8vNVoq62zj8jr/JFWZLAI34nC9+8p9kM4Cq8Ujc/GldbItMEDOu8Fh6pZgIcIKvHg7t1ClqBJQEAQVYxUkEAaftHrVklHPHbtpuOKKfTT6S8/tzMKGE6Gn1tXYO/olImzj+HReTr0hvpTg+Cjgz5KthIey+mK4RFDK2XUXYWIsI3KCLI3b1NkxEWtgXPMKLWqL2oM+JP2JIHum17Z4LNCBAYDwSSfzAEqG2mL3b+ynyoVIOiA6q4rE9EW2ni1jd2sqPketP/4g06sMLBjz/lFMJPhwebmQesEhn69BBgZuH9HXXIyiPtfhbjYBFZXQmAVgd4UO7T3XrxYhD+6NdRyX+F9lfSyCAdTBK1t3RVgk2NSRThKrkad3TAnlxr8gSfoxaTzOMzI3wZ/jNPbzhMMRRtEo86TRXDmYt06OWbnvd5TA0Z7GPHpTphTHJfDvYQm07T774i4ufL+H0MMiEdRxsf70HPGtA19vfwO03Qcw6CCwWOevYESHLeDsD3mOroB1DZMFonvawzruwVzDVt8cXhcikKMYulHbQzMjQey1jaG9/cIjtueprctiwBhaHEtvHzx7XfPn8bPFqD+Y3wNHuFiQAP+6z3C0yXUQbwXTBWFkUH4vcg2T5OaAOtVwBD3QOiz1xOlBSqk10JKP0in8Qu6W6kSb9EdVDnllXQDI/YHBd77oHIf6Doq3lLePz8Pb7BTUkzsE7ZjCrMaOWjKdAlp2dOcM4/VBS3vDOsmJRWStmJcFqVJY5yWadDb2O1MVeLoFLQw6FisQrjoUv/+nv7WXdQbtQleDgkrO3SLO8e6zn2y",
  "uVnAujRFqiX4nuqn3sbGqC0/+M40HYDVB1fVnNrclCo23CqyFBSMXvkeljZPWgzM6mKwZWbYyyc8l2AgTCtAeOBZ/qTbgt0XFv2YewJs2CT/7PcGU6hM/Qy24OfQ/Ly/l2Vr3gdD9z2sLJIaMcLuRfNYJZYMS6WCzti4G3q6Ks6cbaqC78qjvJz0s0NZXzCe7sLzm5o00k+MKk8Endqvg/+t94FUMAj7doLtqBtriHUhWZ0gpby+ShR3MjZIKQm/9b2T7v6Jnl7HGszrqnt2d92RdZ93nJUfJpdpRx0fP5bjY38R4gNGIsBDVZmgHjVqsjzH0iDvTM0a42swHzb0OtNypEW4TJgS5UoW3HCj61EyN296sfPMN/Fxx4h/RIvV/fD2tf2i+3urHXwP/mut0KlVh62DcJMDF0ruwrJ5hrW55jYnN27BjASx4x0gPBbm+w0N3hVYzewKIGwgBgdmKGA1T9rey0gFjojJMHxs5IVCRIpq0QacwOD+FmEGfVOCz1gPKCavxYmhtofM2RYqIpkapNe0muZgM4w1mUjqAAKajmOBVG88VLQGaobKpF5yT+V9vLG/xnOwE4Fm95nwt9X+1bn4QNTv1jVM9rlVjy2CCxPK4kCIvYMdJx8+9sOz2t02vG3x5aB+3+3jChvjCoOCRjHBwiTkQ/9YZgcqro+fP/WemK24bscN1ZTDArShwN1oOov0NPuqDT7UXQFb+FTfJdeo7R1oBljKs8cVgCXdJMRio2WqLvTk5DHmJK793+ZF3tGf0HjqrLYqVZ/Zu2rrk9tRY0iC7CmqOrXF1FaWc3KCpCM11Si+JKlQtrva+j4idZJ3wBSe/1U9PG9c3Ve4ihBjk/y2MC9VIPpJNBP9jjBBYW4R2jFringEQnOlH4/5igoYh4vqz3PmzW6dHYcn54HFnk1rcIIi4Hih1/WDuwxldE+Rsiqe75NlnM7OVGrGyRjpoybyaT64i/UFcZa4yF8VD1xG/U9f3fttDApPHnToGvVNL5pbl3RX9F5NUcdzYXaiaT8ihLQr6pxjvcGfgM4v+9dHsOidXSs86A7O4I/zHqgGned18FcgFmKRbvgndW77ugRWhXcoTlHi9o4xdQFZGI7b+WId1LSTCiQje8BPNN3CASva8Am/j8E2TzAHsQnchUeJfO71TPdMcFWBxuYxUW3ZP+hdNKPe0CcT4bBMO/jTdI4R5Ka+rQPEYbgiz8ezw1dm9nV4DDY39Zuff8mbQTZm5s2SB8IveWq9pIwKRA9YWslGVXva3NQCd//E6B5rtwwVB3p8X2UhobxmBaR+g3PbW0Xx0ZeUq/Eduxr/hVAhe+80hgopuGn3nUKIIWYT1x4L+9r3cWxXctweppdFBgWO0btwSnIOZN6vePwP+hzXKJqu+5ODRs8sVYAgTGwfp3XZjT6ddlfpDFNLDd2oLUIZIbAv8r56Hv7o+B2myitENkAL4TxOMDCVNYdj4pY+Lj1zXHpG8nZxG5Uv4KgIfHoMIsVBpPnRdlGM+XkDSTOpYdK2e6SVdQ199sSq7MYPM9UYU1s6j1dViMtMV4jlu2BmlurBxfQl9VD57sZuuZ7h4yW1gObfOqlinE8llESG+aC7f7ChLf3NTfxhXjx8HIT2r1WjbTcOM+tWfOTbqGVqx/IUW3VEo41YRlEJv8b1MTXBr+fnjLeyMXSDYm67w3LhhJDa37aGIQwSBt06iZvkc932H93qNiaDBmY0Vg87FmhTnEtgFcNSiUCqS+y0fKbm8zc3zd865OoKfaFXVV/okH2hYVSOIFreYTYlPH+A7jmwNIdyJrBeH8KXS2wJzPc/342cSLtmB35Vr9kN3oW+69sU978J9ZeKpK81iUmj2mLC7Jf0Q9/BC5gMBP/M8U8FPQh/ofqWjdJbhXrc8/H+QYYnZfAHaY54hb+aruHPE6O/y5VjbSGoC9pPb11iBR1/bmNTtlWzsL+dVHlQexLUcnMO7ablKxh6Aq2nVd1EeWp6GMm/",
  "hVAwYp+KGlSOnnuZD3TXMFYdHlknGm+xlZPZRmZAwBnug2pHQdsGK4B7sVLbu2pFT8CzvN1T1VEEJTMNGIcV0/VEe/l6VET7/Dr+lq8LauLslEbfs7vkoeqDdAxdcAPK9RYihuI50TTfuo2Tq1HeebGz49M5K71S2Xq9w5b54b4RysG9Gp9w3t1HZBvnDDskUMrmBnslAyPR3sDE9gYizx07+BoKBFpv3t0J7PbiVHPNHZ5v8C8uE+3VqQNLNAjTvOCZCooSyEpoiXq1/j4uZwZhoOqZoS08v7+P6ZBy2j2YgzHQTjL6t5UHvbwD1zNFwJV297eVb+Ie/gBBd48I/yryIA2wZ99MPePfGNvP/ncLN9J70TuDB+5zx03wvygiaRnqhaUcHoT5hHdc/3rPT7ItdpMbx1AycHnbVZDB6BlnOS1Zb1CkJiQBGct4gpQW4opFGNUvQoHHjZw1FtlrjG9TyFjjW9iWw5dQObd2y+qNzLqSquwO/sJlKt5OhBYz9S6BAYPlGpWXqzp63ah0Z02XW0/TOr+xD30WVbcoPoFnSDXAyrzQ8dJkproOizZVUz7riRyhcNEI6aYcbNxJtpyoeZHjW1bpBM7o6WaQU3GJRaiB9XOe/hljvoJl+tx7j67JBvtUv0QfKy0zO+tYu+SFY3khoi1LJzS+cmpUiYr3sPQ9rPaUPAvPZp88hsotA7gT3hA/xM5q7UdT9Gsp7u/y2AMwXLvdSKO06chg2ZXm6N7WNbjCXLxyJa/8iuEx+oSIJ4+kUdc/ZCq/nMIIUV0JJQUq9Cj3rITNdUwlqx5qkFIJJk04YVbKkOd94T/irmwUFWjbLXKFiasjYUz1iDx4LWV39zBznihIfV8231YeTmvqMiC52PWPdhdtl8+sRI7uHkGUCdqrbsM1DxhM3Nc4UZ/jxmSjfmZlrR7HKgLivSL+Ul0RL/xzzlO4QINOlMXEcXxU4gpM8MLfQRlXurQ+rDUHtI9efPvkefwMXSdvTn8RncPA74W7zy3V/B+VzT4SeNz7+0h5rtHTFAuw4bQLf10mhNKV0d8p/T3u5j2fUBJhzhPwoB+m3WjDVIHN3m9RqY6Uwn8xmroMk4lataCMG2JZOhc7bP3QCgQQ2eBwC1DKYyk0bzm5GASGbK7oQOBqFU+fP62pwqJJtJdBWHT/aJk+6q3GK+vkwrb7Apt6fPDm3X96Rz++Onq79eZn794TIC7vR/RLv5kminz32ZNnbulffvsAxRnlRBfGpWTRwM66q4K8udMOXi/0i09gZeKxEtIgrQx0fXD3H3FLY4mFGgjq/r6V9M4EvgwhWoLQ/1DA1NegmbP4mt/iL4VmbGry06MjBLJB45uPRN9Mr5Kpd5xcRrOoEXFMcDpd6cBdSJUkVMmAK9EojrzBq0yh5RBpa7b+4IgQA3PMBoUu3vbexiAzipGFfNmMmzbTD5a+5JDYCAYJs7ReR1PVcvNEE9xZeLPGVCG8yBM1cNxlTEiCUKG0SV8bXleeG/oIMGvLn3jMrqcJGAp+qUb1hJsCzfHzxxSHrllx6fBGzyhx0WM2DO1y2wTs95kPSvFQVWpuryQqqf96ZGkotZUPa7WC0gA8h4WEybZNP/6KOfT84MXCE8g7bgym8g+iWWM7FOSrtER+/mXz+cdo7C7Fa4zyHYMdZs+KSqN0Id0ufeUvadrRwcITd5cZvDVC+GvTWM4ktkQNucJoerbzFPG5wBxA5KxMwJtgxnynwsJhBSK3s3++NAFmHg2S1JeuYT2S8byc9BdUcECLykTThG5qaARyBfZ7vgppRuWSMmb6i5rUF5eMYq9YC1JzWItIALv3APGN055vPFmEomtvfaBzfhb42TfTjjdpAFt2d0DroV/wnHvSgHaMZm+qmGIUtC00CRWQBRYI9cZMFL0Y5Avjk+DObxHR9GsN0cGKLBPQDI1KMHvUEsTMmw4ygeW9WedmsVbOwv9ocoDTSF9SBWCnQKkpegrTFiuSDhgI+wIC",
  "yi6Wp5FPDAnE3kQfPLhMT/VHDqRiK9d5KRN32L0sK9MjQxyADxKR7gSD3t63/LaYD+FQ+Qse7e4NV2U5LzVAbkvmhzEs8KxGko/hdbN01grUseQinJTzHrAn+k15D6OmvAcK87tUmd/cBUoFO38It3t38hPzuDrHcWsS6gJByB2OyYH2mZ9REeCO+SGnBh1Q7m/L79Thu/xO+Wm9U+/kIe16UDH9K2+U/Qeuyl/qupb/eEv/kLuWUITb1i/TUpwzw7bVBUTwYf1287s9oSiegKqHgoQQIYyaqrRhX045sPbbtvWxULvz2zilbuV7xZhzXzcraT2oR207eop+49vWyGAamDX7RWioCO02RLDB28UCZVD5Yb8WD2EIZSuvISTputK3C05RQFgpS7Q0I7CijNH447mQNOubBjq/cs+GsywhgvthlDuork0nfKMyqMJPYxeOekLRtwREHStrFxkeLlMwgFMKQ0+VIyNl58UgLNB58eCuQBcF7RRqh0VciM7Fbvubx+1vnrQvwG6+MGatYM50lDeUiBa+MRYtOzY77IKtGLPqCp4WfGNsWMpaPHlzhI+5huzighIcxt2Lb1caoN9+803Tno3HSUQ8h8Eg9CftrAxu/s03D+6yhTzcYGF2vkHygcSyGsVkdG3HQFWz3OrD2hJjpWFnfFNnbm3XGVv8sGMobSG1kSR8QYW8iWNQyPhR90KqrlNKqC+YHK+l/q7tmPXsKe6kvKdkDPfGSmsEH4OHlL1heqPZcJBHjGFQ6sLlGr562lbfrQrq9HCcmXnPqLHY40E4LuMgRLAp3hmQiqjbIPlYW+CFa0lbk7Y9LvEzaAr6Pa5xBQV8iumLeHz+WoSNprN3GOCVEZrHk1lMWdtX82KmoSUilEdRBeus9M3/HltAhhWijD1mY69lddGwmeI8eznatay013E86EeX1wpv8uU23H45Y+oKVIShOek89AoYRPw5TKAbBZIOkUdxR0zGEaYnXxfw0TDQBuZMV+7kdqv8N9CsdYFN7+/0NCybdJrP07FpT38/oNR3mwJE46/phHnKkQctbFZHO+qcp1Rzfg3T/LBPxsx+E39bM7Fn1PMN+QPHMw/l47TBcqTSJEzHZNHnyBcuUBfDcdgnfzlUjfAdtUQ+amtqPSBc7hMYaE5ImcfkB2pt//ff/rnd2w4pshLm/RxNGp/4y+RLg/W4gEAyHSu4Stp31bfZLa+3CeFFGlcAhOk1LTeCLN5GOl8aWhzOa8ru/ggGL5pgCH83EW5b0hKS66Tt/TbNC5hMVHpGz32O5mEZzg0ujwu12hCSYAsJ2v8sZcNPFED9hbn+dPy7Ktf/A0MlyAKZpnkBSgRohJIfysJxfVy9t6AsXKXzBli9a7nL3otXuLi9be+wuMIgfTSKvde4wil2G0NfSdElNMttD9VU0K6iEVx6G1/GM8zagL/fRTCJPitfxtgcgSEZ+4oTrjU/yorNqfsqHXqvD+32GYutEjivYuP3OWWifH+fwdq+FFzOtFNLw1slv6r+I4z4zNTq4B84Grvh4/BJ+DR8ZvVjrbmvzi7pKGvMB6PPd54vCYNfs/WCJQ5DjUuzdkbL2nUcUPEXk5Ecx9n1PJnBfFpjQZU8hAP1rLWuEIK06z8t+b8PZqLQ5LiCYOfZ9kBs0FYm3Om9JlS+lV/wTkTWtgcKzgC90K10hrEG0bgRNFDEXKmVu22PzmdJGvKxMsEGPm4zyIl16Unbe8/QL5Ir9aWtl3BuvIDNgQU+j9SEMpBx5hu5gNdCKRrUzgdTiXne/b5Rns+yzvZ2iRf8i8APm3xW5c1omfOJ4ONx32M0iySsxWYjQyjv7mh6FAKq0JGv0NXnhCOnAm7HCNRmY3v9TIibrbHFLRrNg5dd8nXCMn3mc+rjznPfoslsqNgJV26qO5xSVHBS9iZBDXfjJm9S2uRNStC/kFYwE32tzdQDJdJO10na9K/y3MheA5fVnxrkQuR1R8f/aRYZrVB28lCkDZSS",
  "v6SMlgEdjOaTv+WerDK4I3/p6zxT6Qb/6cTAOpRsjuqqoS9sFdQAF4O6BWOBnAfdHRyLkPpvNwiz1lL4OFVusdA4lmXY+LHMWVIFLVgTGL7qwOCheSsVADaOlyMAPlqoYCacSn5dT+FUmhBHXQ7mv6URpkjBlRmfBv2S8u7xYH8L6SZqFWQX/rGzo5mMC5vJmOJFC4dmGFVWgmp2v2nW3Z9VvilYwvNuhX0Z9C/rbUphWvYeVQbf9OBOPam1kp5Vnb64rD5dCLM9KCZPP66mf5k/E/WELdIUlCBBPT8GY7jyaClqzq7Gooa2HrvCGe6SQx/CfQZ9H6AwcBO6lnQzx6tprnP1Er3jq0M8zgtTt9VWUxP7hvX8h+leVRLVTtl66oLfTMySepB9arPyO2Dqorn02beMYpigunSHkq3tT9G3lr83WpuXnekCVsSqDTMJhSsk9FRBZ82ckDMM53OXUTkfFD9ltirwbFWo2RD6zG2O6T3pn1oK+ErAVU2AchVeT4k4FZdspedk+TnmJOltkySZm6LBrNhlcUng+IVJvMnyYHnGRKF3i3Y+iqfEF2BSJ2qSJhRjxQzLzUrCH7O2zFdAb9Z/Ri2ZyEwJZgN7CbYEjrv+GqgwCG9kk/gUtXw9acFaRiN6Jou+44ez8rxmRehmo0twQZub9X03w4Fv6LJcr54bOaHpzJxJiTKQhDuBSSbTj1Hhdxj9zeng1me76WW3P22xup8n2M+Tmn6ONjc3iDrI8KyFoBhFSNAtjBbMeF26CAIc02gMGYlSCvyFRRE3diBRU9zOMzvR5fXYZaxuw5JHQAXxTt7f47UsGcRbeH4bRhqOOWrmIhFypjKxDfKMYS2ero6MTPxFPyQc1MYs2PZyneJKFkiGP6dXvofhaVuk8btPYCkyOXdfPbVIcbQ3CiGmJ9g5xGrU8luT6NPWbTLIRx3vu+c7s0+Bj0oHFIizzc1W0kVVifpgFBOhehVCnD4nHQ5RO6W8RfVFgaN6J6xiP9lhFRva55dLUwdAuQ/1H92pfKm+tdiLW4LVhPX9Qc3xdyimwt/1y+1yckKVAbJR/5noCIpgrK0PDfZ+LL8LWr0LDcTgyBjDV+mFaL5sUTvbxYSZXnurSb0eGmiQba0+WhLcNauMKyNCWO1bEDrpbQ3t3yjKRix3hfoPkWxwCSCW7sjJc7VeG9zfW/7LrvMMEvrodXQ5LXnAe+1RHI3zEa4j/m0zR93f49qK2uk1rbC/cVmCMikBnmNMLlPSi0YsQbYwkTfAqLoOiH1qEiHHbm/lmnQ2feulTMxjfpPT5mBHvKqgcSDMyyTK0L+GPoX4OtN0IEoHiVVYMCZhVfKRFjbkCxLVX4GkRf1IsrY3PeVJRS/8ib5PIDD1gsSVAh+KHOHc1dT281GSuRJT0+dIsP6zsg5QwbT+gXnfLBmK7m5HmBhsae6+cAp/4twpZngG28xnj+5d7+pxA8rrco8+LYaDFwd4NJbFI/R0glSFqT5hl/fKUHw12CwqDw/xwDG5zqIqr3ZFpcZDsIuXs9oMkBOkPcd6eDskmKOO4l7POZSJVXgdFQkKQRLN6JALz0eIPJ5mO82mrGTK8Xa9RQAVbirgg7sMVkPPH6T5VoqnGvhHPxpgLJeyDrAiUXCH4/hTZ1dbe5kdMt2U38IFJ9lV7YGHpahiYtvMsWlcrRFm+lQdHmBviS/NLw+CT0dGDnREfcfXqO2UI3IIFhfpqLJ0Q8dJUIfnPDAsP3j2QQdX2F7MvsuJgoTo2DycdUjrZM60vnYaPz18tfCOIvR3IykRc/7RNMa0FYbJLxOgu9RjqOirkpRXQofqXf+PPtR1jY7YMWY+YgIKJqOSP5NLo6q2+/2LErV5c3djjhNNV2omuuuLeTEy7ErwBoIabzEy9ab3U9pHD5CgkYbedVzQd+JfVwnT0zF+so7wC3UIW2iOW0IF4h3qjS/05slt9BmGD8ERb8imN1yjgT7mhVEm9zLMdMG2Ph3FcZ6R",
  "1NZg1obc0XuZ7Mvxpvf+zSnoYHpwDnlw4BJHak9ANRgpkznZp8nQANWj0yVLDheYpt5OaSnPOLFRlWTtDCdDDh0w7r2P8hFYGAVYF9AGSre83wm25fa3uzs7QWdn8b/Msl8xqGZ5Ux5nAirQoHfhpnOJXWJ9NnpaTPmDvOezYENqA/s64jlyXKgPcuECH5ImazgfablckqlUeSH3M2JzzVxxDAXoGNzJMmwGb7uN5lPjaVLPkrSdKxn2sj/fb3Rc1PkN3M57uM4GxHvkFih+lzEuygip6mSi4Ty7sgCpL5a72psq52Zhd2Nc1/QjkU/qt2DMFv3JSGgici28psWaM6dJ+v6i9rg+imFYakfjtBgMx6CTODC9R/MUqQoGReS9vEwH8f6Ot/u99y3+/+U2XfBaO48lVDhoe4xxdolPJXkRwk6LtQimPbwGzWzk4hYZhfK6Tk5TCNFVbzTANPeroBFibw0Z/uzFMxU88GtZKK3DHMnPOAA+BvxvDXE8Tq9QXHKXqiRCSqsIcfMCHaP4WKBoHVDUMDsX8IieQAnVhgcaC4H9WSkbOh4EpOfxwYeDw4PTV7xpPNZfeqC+1I4KgY0SGhahdJ8RSyL+TdEEyEKA83T6Oforts/vX71eeD/A5p5rjcsKe3AFRVInKNRFncv/XVCreqGX3wosNmpseqvEiVamQKkYiTIFkqTJxat1KRHTVQAvC2LLE6wFeTLKS07f9bx2BlzgSnUZDXmbnDaPv1PQAu5xpWQdWcg2Lq4NMVpX/WE2u5c6McksuJvQOieBK6g5ZNvpLGs4xOJzx87YsVVnV2D2jUsXRfoFPfVXR6n7IYlbBpF1BPACmXeqNX9upSgjULPGP9qT5GpOFnBPxOpJmuWwsZ/+/Z2HE14Flb3HclligU6qKwoFskPMEG6Vl+ksQZAJ2QcpMAt1GNGPCdaM98VJPFbyvA37k9WKq4hCU/1H0nKa3ExspT/Fhw4h/1snFVOt186uk9kM9i78Yr6mLlnsTNRv0pXw7Za1o4DGVDiwqVjvir6r5GJIn4dr8Fp3G3STKeP0k6oMO32xbV8h1WGxoocQytu0fHOTU0X5ZzdVlmvZEdEzfLPo3kDPTrom+VuwoFkft+oneKCqSVzr+nd0HZWN8P9yubhHX8DFvYyCu4E2OWMcti0Br6xu7Tvii3r+StPSvo2JW2jKTgxoZo4WjBMwB1/9qS5yz32d7KY76OUSJ8umN7N8IcKUzD3xw5j4kqnqKmf9f6JnV5xPdT3luVGZv7f8t6MiKzLbRPSDUuzmw7ViN2vUgQNLHaAQziOG1a04Amgrl31asnvcbbrjrbGztr0fiimF880wWntOBpYGkSFyV2Yjx8hQZD/hKkq05JWITT2c89sG9nC4YZOHF6Dn2dzh6JpnKIJx90X493H37O6m499854cg7DECZWt3d+vxd4JnTRGRRCnUUdxKUVZgPKpCIFHqXujpcCIsHmIKH+kCxAF8DT00S2fFDP3FffxohLTGF7+oe7Gazh3Yc6eEvG9CWvuYbXZd1BqflyUjHq7E16DYuh4q9ern7qtf0KtVfgWmbcCMyIoooVhJTMwL2eX9Wtu/bGTDAKMJbvwWLRlQCbwk+1a0wUC9/FndyxXXuWk/5eSC9XwbjUPo2CtyvGNmJH3m7weOdqkDtlF0o9GN6NGz5DrOmQES2SAi1YCndQ14l16lHljJE1z20AQE/MBMYRjmmN44SK+J8Jw8NfD7JhnEqfefafGh6MMefm4QF35VUeiy2Im3ZBZBY1u1pBjozZ/HKB0pGvfsXEWASwVn51buSTEVibzR2oh67RF6ske4wfxt2zd/g0wymk/cxRZZzuukPdpA/JFRsBe3i2k2SoZ5C/N+ojDKOwYbAunA66g4rAaXSVliA0v1OAgMYYcJ0U8tZ73j04dPh28I466zjXijXbWTWCc6PUmVopOyEkxe0m3FfIzU2v7vf87uXn3KcWoN/jhJLvMUFJ7ZKLlc",
  "tHodvDdJPyZ/vE8HyTCJ54t7lpz3GJG2M2h8Nvh2u4CROlO5RU8X/jmRVhJDavsqj/ptxiL2FBV94xfwKR88kXnyzNLCvh9Ou6TzmlDu/6Fv/GcGn0nAjDDn7kadCPH3W3HwqGU5XKatHK3XgPD0Ey1i4xTpWfT8s91GFvtIFGw/j58qGiAvfrmLWvMcj9Y+Rn4nfvl8p4ckHRMwQTB0Gy/tPn26Y7uh4u3nO+jn+RhNpIxzE4vjbUrkoPuLvdJmPaMVxTvJ5PIUQ5pb6uQYbQk86jbnDrylR1l+GsfTngZUcS5bXCqdHUwK4wYPx7C7Ox0QB9vEjhF08CV87IuUJboxp6O0GA/wKLvExPtH6+JlMrnysvll19+GjRsUbDqbHedd3/fIb9f1YVPxRgSnxX+LRnUDClkC63oLFPyraWeSDAbjeE/0rDmhb1HkCZp78GVq49rcNH9LhBZMyFO5Enr/SEhneg//oLeszC5KYDAXnLb04C5Z8JhgsK0EtCPxI/qHdZbIaYyhfTkrFlewm0360OIN7z3RC8Yg6OWp6DJiv5XeZEOPnb4oqSfYrmvYJ9FcKdUJe5ftcH1fwE08ZztK5pfjeAOa0Dcw+7AL4pvVG5e/y2bLzbql6QXmZ0vp1BFS6GIiHxifTxCJx0y91h0Gz2Ud2AEwmoF+OCeRg+7+Rnx/r6fhAI1zM/v2Y6TftQ7BHtzFm5vJfvc/xvY5kuUXoNClmXjkLX3zNh6DJhVvRX08SkbmysvTH/PJuJVVAuzoHelKX2h6Xafh7z7GiUdydff7ZwtDcZE6FBfJlNI40aYleRF/hJlwXYDRRXu18sbQ7Gp77NoaJKRGRORQclQ25Y4Xra+9iviiFIrssFwvcU7yyoqKPPWb2ExRv70db6H1i5SlP7GyYwIxyMgcJGTqoPWakyXbwlAE0NZg7iHDpok4MpHZy8OlHWyABHSgMR1Y0aRXeSblA1syWVVbLaDowTISL9QcZCpx7MJAp/Uz9ETPkje9NggqkDC7YP9jdINWJsSAzUDLcqyorGrA5mkpNiDEhF02yUAy64XD0OHIr4M/BQbLTwZbb44RKCmOrwfR544/TkHIhvTntEAPxKUf0gmBuvU5jubWPdQ8/wusyY5/AJbT9k9gFs1zUEQxJHjjzD/1Q/8fSOVhM97HZcNPEcS8FIPVxBDMUw//gw5d14m5X/bWlmNt91KwipL8c6f9nWC3Bu7pBhqUD+7eJwhH4DFuoc4Kdqm6MTKU9KCnhwuyMOvdqaNklpX8l3jNIwfPvvWGj1EfZTMqsy4Cl2AqRHYuMyIkWj9BrV1eTSl2FlvgvFzYQyuomUl2SGlD0RxZP6tV6LuK4tci8nT9mTKIJh+DMPUyLSJRwG6hQi2EJvYF6L5igivW7cco2wL1S8Tmk93vawkZoFD+KSdHce2WTUKQtLqXyT4lph69l+PLV9cp24/41zQFE+lNhuAxP6ftXTrGLKZJRI8c41lkw9uJNmD/EHdOxY+gnM/qo6z5MiXfvwTHODvPr61dKwiAe8/JbtGPYMRCVrvLPGX1xqqqMSG07nHSjmqneYk8+MtP5DFLlNkkaWdjp0MzQwkN2AsJ4ZDuXHnmw3mD+zZFtDnycbsQBGS1z0sHQ1/whQTkqqmGMAgixk1sxfc5lETOZ9a0mDisvqzF3gg04NiebKiZwQ6wtfJ7TPorLBb0ehSgpsLOXmSSSLbGcJCTEb0YGMQjfzaNhzTM32/4NIP7AHse001QxDA6la6QfnljN+hdfOmkxJT8E44i0EzmFCTCKRB+7+HyL4QtMgFNgBr+Xv9NYYMlwmMzjMlNVjuOJbWs+QDvTy9FxNs4uIrJQInnNFPXOVDFsB48HXUOUt2Po8Sr7C9dWM8Pdr0DdFpT9m15dcgz/yoSjOcsscTgtAAVxB7EPEEHvCMvegKh0N0t7eJgSgpM7DNb8uNGoyFbtj0Q3nQmSbfeOUiXpUNINSucVjY1Ta8dRA6fpVk0",
  "Rpu8qY04qse7i3IzDz4W5K6WGkw730qgELR/BsIyiRDwo9rcUn/m5Z5kHac8Qxoa+OTgWaWBFKFBj5m2/VeaTqBd7+M4h39+P1inF9cYa3Gk9vKo30UYB0TEbuzK42pL6REPNnlUhVRbT+M8puhV6c+/qK236fwaariMm5t4VB1ticQi37Rp4mscJyXbvn4+mqDpphYdHFVa9NqkqaoOo4T7Te3WppPUpRPvL5AheHr07LtF+fxCRD35kMWoXxZkREc0l2BMxhjLfIj4HiOCdWyguNdCUTzK9TtbTVDANw1f2KiwLf1y9ja4XgGUoS7lHX9eMRtsocfWpCGT/VxgctYw9W1o9RuYm2+0s0K4+yrIe+pxCgb19xnNAhFAGkvexn0K+cXqbEyBUp5ztZeh7cv2nb+oN58dP9EHtHKys/7W+SsFxm7K3tu0h4Kt7tfCnkwpNdY2mzgMZEosR93GIxh64g8so1I3lMNhWpPToNKFWsEqf4dVb8ht0Pka6gV4BKAspHDq5q6oRyjGXkjf4GnLjkJ3wp+sIURfM/aVTgPP7ASVgk6QCB7GXqq2k6JQsqEoBzNRGmJUCWXyHBKIZDrCncMOK561R5g+qKAU55hXhvDh1qlLUGvpXnGkVF8eyhUa97oxTnEKTzlBTtGaIU4KJoNkCHm2yaFNh+ETxmcAczlDn10W4xapj+A1sQqmiJFrTctQYZezLrg5RJXJx5EjlaNFNdkwB02N8hidYZXDjKjhJCMV/IDCSjjUcwIFC53HvcfsI5GQHgdtFee+idi66e7f1KRyqcOvGx2lVWDmYhCE+C8JvOBuZs24v4+ZnGO9WDnNYaLdTTftm2Xzh4vk9UXqJ84hPDBojo179HCdGFYOy8bA7JNoOqCzbQlUkigNAtqiOLpBwsfydnIPP6MfxrnLmQxyyraYORk1uywbYdgKpobHDUh5TG9MjJzc2LOfvuEDCbXw1U+Ll4gGaPKV63/SxqgSPhW2BcE/krNJGwyRwbnGM94FWbBaFExcWIFJG2P7kHZkvt/kgLCJW7h8mXdGGjWBVRcNMLrt4ZJpx5s/OwgXa0VbnuTY7OArZJFJkrZSTDg+7cAccjxcxOMsLo135UjqS4b9uz876vg3A1dv/zdBxPQ620zkJPd6D5dnmTBrkNk3JrhvBF84P5bNCjUf8PSmHEP74G6MGcMiSSel87hxb93pUcFnWDpDoj85RUrnaQPCBid4/HmiT9P0lJHzlxtXHv8OFxaLvVXi30lgxw0stZLtUdynLVajg/B3juuyXSZB+CwIoWP1dVQDAzvOtzBCC4kdmZQ62HvQ1r+6RfivSCs6M1BdEAfSaDfsNg6WJw8+XZI8SExAroas7b/vX79aVB0z4z4GSJPbl4O+WPkvF7uJKHEEdJp0kD6ixHnK7KmpsTRdrbKwjwz46Jv8Otc6XnJ5LDx9FOJIWASEghxR96no6W34zncUUmhI1hu/Ul60+utAX4Nyp2k6tcPrFyZUr+RBXvtzeV3WfJ32+zZ8Y403eOmQFm3x7Jpj7qXffCK+qtB7d/JT6Hin1v24hgnKDrLaj9LeafoWPGcm9oAlH6Xdc+9hFFZ906GNad0Ma3nT7X/F3qK8mGQDPrj7udUXeJLm/aC/hLNvnQ2iX2Lie3DXN7R4EkElRyL+o8NW36af9CvbSt/Q59VuIbgY9z8YQgKzjRCmUd9i3IT9IZy48cTlLDV//+C6mIoNQ+MCu8Co6GMcqgREcnZO6NERIYfIfma5ssX0eeZBDJdpezAH8qicBXtFATMYNUphGfhSrpjOI6v6ihHTeDRlC+kZ6YsYQjBrs83j5Nqoi2w0fGHGSm5O5HhvfFG/NXYmoW4fHkQ1ta9GWvX01S9ooTsTkivlQ/5OnwGbbzBxy/QFLAsRvGwQQ0H9Bb4floWRGKDVkzEbq0LyFXw5SwvC8iMld4F6hdIbnweG8OSL17Y5BsCFgnrZYsVKr9qDfcfmXyUV1hcC2JoP",
  "6hF7TeOJ+ZODkrpm9RsdgQV25/MVpxvNYR/23rvE1HR//7AS4sWA02QPqjSQAqy9Zs3nd7i/mE1bmFkySC8pArrGG0banB9izGfUQNQhYT/n9EVRlRvdAS3BBBgzteB91rzC1uwgfE85kDNJWxIZXYHBFhB8c+nEx2hGF+YRr1vR4kFzskY8TseRGyV+XUng8DYRUx9ZMHWNX4XG/WR3B7Em6JXv5JWIiKKyOQ7QHUB5mxgApjCUeVWbwPxMAhkpxyPoYOIqJmiiUhhNQlIIoKuTa8zt6CN2MsW3c1DjNcLQXLcRqEJlhaicBA5NQ9cEHfBgcAmjFW+S3E9ydv3vV7Mta1OZHf+wWt7bK2EFJP4I+olD/ZyRMTgDtV5x5rn6tfVU51wT0mfMSVTGmJA6t6LBBPFeZPXkmlsR5y/U5U4VECgJBnSZOYpPKD81rJHhVZihPjNvtfq8G2gOCEwcA3F4t6iwXEYsEmlZ4Qjul+4uPfl2gX3fXKfTWvhWBHpxyaTQip6SywWzNdEl402iT7xDEMSuiGh0PUtkMe638ZxpfbPk33Hn8c7sUxkRuL6Bqjb8li2Q+sVk2iFB+1i3nWgrZAbXfoPkkTkfoVQ6v0L+qVC3TycRqEImEhhbtV6bVcMUfXwdIDVrYRUKWZVyiG4Pparh8WcWX4GK4Zeh+tBtf/TaY6hqna9YwbSWyqUSq+puc9WndBnEyCCZey0Q2biQMlBLghXY11+C7tzIuwg/fQFtfqw3ULi4iuFtNSwzZqhpJOYQA7XbmL80iIY5HrY2gBgnKG0sAGNnLol/sjqVGpCNl1hlsGrzNB2vQeTlAi4UM0IR+n63clK43vOD9HbKNTz50hroH5x/IIGlMiF/3H3m/YgpX7XHkRcY+75SrIFyn/0JsSY0OaUx5Q9Cv6ZizuO/nUHFS/f3xBv7JyXVE5ci4C8UUSdm3nqn74+8Q9yLvGdyYL9Ws93VgQD+WUIR5f+3l+b/vxD/jy3EQffszBfHaugryJSOR5c8Ije8zpCICXOWGBrnLQEmBf55eObL1us+Kxf1nuS1PsQEno3PWXVKFaA9FPOiVIVcBB1SYyqJW9Q05OAajAuuBPNx4rlbB1/zWujWLsbJHCwuPKDJEH6JnyL91n3oYzHBHd/N7KQ3RNMiGkNZon/jH+fnYQGCLBzVyDFyEY+ZRt5ilN//KjWHIEY9SveAHXz0aHfRgLcPl8rrAq/JwvgyDYbw5Bs0mLQg2CAFM9w6G4a354EFNqzbMFyI0kGPgNIxrGIO334JD8jyVv+MINcyPrV9RA0r9RH9qBUepuWoicmw9/xUzxf/0TWC6xV52mufqbLnvZ6/hRkrpGHsth/v7DzyFyXRcxHOumc7IRF7aKLXKSln2Vn//P7+bszAsn7ItXb0HKT2Yt9xPEbJ5BACVjZshr6dseShpfNVUDeo73sfwGD0ihx17pbkUc0QIOSKkuADK+KUOH0YRxXEQBbNrdQrwkeyzbM2iJQcfYzzq2iaJ06shLpI1iz5HCNkXsyS1Zw9yycKL6nr+DKpnyfx57hPuog1U6ZtTLVpy60vXVDNGsCoqgLIq8TP9GUvcnuzRRyVM8yrj+ZJ1khAcpvOB5mv2VJgCDPVCrr1hfu71ZpxgtmWM07tbOQ/QbeH/fa5ejveqXm5s41/LXwTZsrAtJ5ycqkC4WsInV5zirmaja48mjSaPJzXIh//RH08Xf1TWtU/EsvMcoQg5ue6041znr5Cb3xP/DZrTrIJvbg0xyaSbvU/MsDfP5G8hcgFZ11HodK5kZSENRigYoOeptevdw69D4R2ZpwPjnpF8k9eSx6xspXe31d+MxCM5Kfb43LG8rYLZTEITyScTvYtc5xQH73f5gysJ/KRVVD+54mWkvgF2NSMQfmU3sZkUk2UUF+NKYrJIgekrWinYnlzOEnGycjLSMkwKDREHZhoDavtEYTq1NrUob8o09q5JodOM9g59MZAx8fER/KXf95r9Mai",
  "i1TggYpJMRHQ1D8zvdDgLU8v8sTWTa4P7sQwac1v5QlKZ3a8oC2JPVaoNQFsvGmWMgIjgSTm6qTImTfYrk88b/BP6tTUPmQo5zl+9WJFfHFChv9zEtjae8CaVGp8rST8DDIWVXxXGMrVpfaklGnDetz+3xNxFfYLMKHjLIM3oSi10b6TKaUuYppzBLra+M2AEOkRro2bKYekClYjb7N5onjIfTFKRCLIefTpKJ3nYAQhfA5W4py3lshFCaHpmorROntzLL9avx2xdRz46yQildUay2IiXE1OVK91vExpvSvXyyT69A82wZBQu+vvkDu56+8+Lo2HLsg7VKVb6SZM4SiLYElmCXlF9AEFQomE0lMyxWGKTfrECVo3bVfuea9BYDloQAx9qdjQPDu/JPTW3Bvh1zw6GUHVmaML4BZp3XN3ytoZNqOCC2+IzeQBaXvU5o/FVaQ+nvFv1VmRAG36hwc/Hvzs/f7q8PTNh1fe+98O3h+8O/jRO3rz69G7V367ujX/WWH6/BmuedoGyMCXXBNlVIllv0F0I6XUbX2AO4/jqa8fUs8slAtA6rVjNis5kyhSrWVikoSQv5fEqeUplorbsslBYfcLaoTvIBklOYVOUNCApi1R3glEceh4mOlzJSTvZGYRAvi2Jg/GiwGMGWM8SI2MMcvndCTGLUeHNyuwrI6uUOcS/f1QqvksigmfCqCGccAfkeyrfZXf06auoLaOIvTNTBIEPdxGl6Ngc7XUdoRs7uk8wNCCCOM5pC+1ho37S9Ny+xot+5216rCVMkC1Ip9vvSYSWlfK6BtLBf8gvczaV/QuEv7Y4Gx7IA7GbSKyrxNSJ6idKJi8OSGCq8WHz+iZwPi1EWPUYP4dMmESDnHdqwSiOECIE5y39IvKtaGBCsB4W27IgzdJfDukec238ziPZkqB0jqFQBoj9i7Ne92pOHnoEc1Dm2RmPv5/7L3rettGljb6v68CxrgVMgYhAjxTTemRpaRtR2l7Ird7JrYmAkWIhMVTeJBiS7yE/Wd/v/f+LmTf1HcJe72rDqgCQEl20jP7ME9iiiwU6rhq1Tov/+nt7gcx1A+7gw+78YfdO/ELI5J2vLnVPviGOrJNPK6jRakCo6ayKzaYQ3byl2UiKF2+3XQkZ8ZuXME8AelZYxnEDV1WnELYHjRmtS1iwyMA8LSwwwck2mIJOB58ISjyk0JYNOFdxJMvQCmFUAjxJSMJjXisLWSyQd2cvnOcmKeqS530rQRoImKECMjM5YIVoWNvLIhZSQTF14mXgbKNucJITpnFvZU0TCprow4Q3j33RvmZiy5cYeimFg8udwfnKmOdWSqDtqYI3SGkdOVlawlvlI3A6edZ0PhDLr8G7Dp+Qk4CTrkCiXeWT3ouCHtpW6Ll4pnrpasOqwgWoe2cRSRPGN3B/LSUpjZgazZPOBR7jradMtIgSDeSMmJwCcsOGeZbj0ETWACbmwi7zr4o8ta4otvhPjyfzY0s2SilhDJykXFvD6fQTWBpQBWIlIlTNZV9cH6ERFZ4F86JsJ45p1GfqLOwivjuEqHcRB+TvuDBfeguFmO2KJmv+2OAyUcRkSnhIJCriNZwRCRgVFZyG3MYWxRjv5dmOv6OI9SuIgQjHUYwyfyDOKa/zSazhaPpjVIzlJxBIQK7iTJ4i7NVXaz8GzQQzedfo3hgKfMU49jS50lOzZHv+ORr1R6MWV9OiRraalOSDLd0nqjXvqZjNmV5qOP7pq57/31zf5tcvZ1dbdFUX60Qs62we/HwXsrp5uZGVhNcc1HW58eNccSXS/EgxbNtoxRPHx6mqOdP49XvGOf31Hp/tmU1L+XDLSNVj+8dqqrE6/kFwyygnuUF4v6V0QmhF0mqu4WDh/AnM3AUZaDuj8F2dR3pO83MJ+RdW5CeyGAFfPze0i/bNy2rdUV0YXqWifLCD1n4Rs9YpMYlBs9P5cfGL61PRjw3W3t8JnWkfW8kdKQFgpE0/p/UsMYXvzy97bPy",
  "dOrLgGHQC3L8ngNXxspjmmcX6d9GWiV8/kXyTqioI4QoeEhy6UqNIie0lonLDp0fREBOsSU3kRHkQXDq2Xxf0vr5D7HxLMhNl0sCn+a4KjRKLUiylskMf90TKtZLt+xNYKb5Y6nvXZf3rrUDW1+7Qo96/Zzlsy9tmsp7/S1W0YN4zBbRI/o/Dfm/rfZ6LiofsPl0MlsvZXq906QPVSwasdPuiej7zznHY2nkjba8uL1L2KWoTqdEyHxZhwWveCOZoVLpVGx3djwRuoryPekqOXfAuKQy8KbmkxtpQK8k6vnGhUC7/GC6xlnpVjWm4L5ckGhE2AdfRLAK16chtca2bcRjeU4O2Ag+4ZjbK+/ictjlb/5AWMMvPXXmu2mZxgMyKz3zctwakdvU3UrmociDus5KQecomiMphavyatBWAJaX6/4kWUnvfoB0P2efv6eg/EKANfCG45vHjQ6Gd9krDb0TXunz9wKZPb092bhn596wfCBsLaxg1je9W+h5u7dSr969Vhp2UdljJTiVCjW5LGSdNBXyX1EmY1LCcJox7rC3P5Qd6Wi5z2ezcUxcjQetMr2OPzJ3s8cKVyrjv7IbqEWpCH9kyUSUTHTJF3WrFG/diTpdKDlz9aulW9hYdy9pEYUBdlnOn0uEoQDcX39byRLY5JVVImUukvbFNEe610UR286VAcxsX5L2jp9W78LoRLzExGZZmZ+ItoXlT1naoHCZMKnh1nGy0sbxy2ochpXiHba6fNzUimYhlS+0D0oNI7ZCLLun9QXdv7HCoXSdqhBETaqTChGwnemvTFNaTKVr4YddyWT5qJr5U0KNIcAHfKe/vgKGJIXYvVXMDo5BpM6FyQDxA/4mn2oeAaMcZgvVO5LP0McPFDsVS9Ldmrmkk/FUUszWY0Wf0nNNqpoVNh5IFXqKP/arGv/dKgqOqoEsUj9VvGBP0HDyqfihnzEJJx/xd/3EIOXkc6NE12KSTj7n7+rJZrP3A92mT6qe+2M8/cQYVxLgpiv6cJv3SHGSKdwDN0gGRdj9xFYf5FLIe0lpqHxQhsgHNMznAxqJfEAbGZP/9ap3a7gndd9j7ENZsJT3lkiqCb8l4VjmYoaTBJmuhbzIudJvOIv1CpNBjWgKpeJVMsVFDM24jBYpY5YYjU0/cc6OJJU7QU4ViTQyMtwZ9S/qsm8pKtqupwh8RUOQ7a2X66kTLVJ7DDhdSzghkuDMo+Z4tnIeA5HB2566zPFpTRt8hnT9pGGIlCdwSJOVaJoTNXPlXGlPcWzFOUxFcEixUoZ5BKcK13PQSUxkrk9xb5s5gbjykKVTSX4/9LINY5ymiEPRix0ZSL0VVZT9nnmn+CvBQEYCuG+2KwSWdG6iq9Va9oJSNSVaDPEV2WPEfItGay/vlHWj0iKYRccy3qLWFXFNXhcZoZGhaodqTuHGip2Gbytmfua9U9bChZOilz/CilWmtnkbLa+c5xwdwnNfsLeLcIztL5L4ks+eeOHxQ9i9Mrz/zLflVE2lsZ6qqkdgKvZHgCp0PwzUOJafosU3IuvMku6OFb26lO2ilpkHRwTus49WFibUKZEhqKiNK5qHe7bxJtPercsoqpLugFpMdkAcLtbzVEKIAzD9xNGklboVaEqObc1pFsRZ47zxRNZFg4uIQEqYg+/qsCP8xiJGlKNUML/jRP0lMvDqxVJI4SbqY9acbkorZNU0eZw6l6t8dubRlkZTomR4NiLX5Mc1LmoYJ0JwLnOIoYU163lLL08Pf3BqjbKYj0wQba+tjL/A2tf11YpOCb25vFSjsc+1ykCsDrg14qsIQEVrEE8T0x5RVLrglBdzQuSzhczQNWaBBg8Y8MXtJstpAtmG3GIxWTGIK5VhSZri7xQ7uskzy+g2Udsn7lWR0mtC8LdIzOkt1lNwiQoDwGdbBACVlRJmOpwfj3ZHM+uRAJG+ETKU2khRl9r0M4/dZ8VkBggOQeOglmKAyBUHuXO4hrOcLRMW6OixiZFzdayq",
  "FrGKOmsaK/Fuwmqdhj+bf7pZCGd1fm4c2CvWra1mu8LWJQuRQ2L3BshADftmQnEwTEu38MxLczy/1y9cxaxd4r0AUA2ZTbahmTDLlYUYY2jracdS9EqXGu6/5TzhJI/G6wwW2Hq+AtimQI+DYW3IOhX4QExZY4QlMs8xrbz2XlYDp7vhEBjC4QC0yyhSp1mOZ4bcFGK9Xj8/RQxT5EEivBVHE72wQ5kgDEceah8Jk8QgK8GZeTTm4+gTQ5XZkQIr4CDO+2ckxTC8uM12LGZcekYD7fWnNmV0exFNabocwllotXaEtkcnHde3mA5mrdOMq8MuZACqNJeyDZJFMSqdXXwE8zu4tXhG3kE9zi2004puiHnG7TxDdgiy4Aed/txcBiNzHGZIO05zn85WSDnDdJNcCxXZUMyH0G5XUAie81GkWacpxtTrykqcrvWJCvl4wixKTEZmDMb1sNbfOFecvLHlqus+7yWumKrZTR2GMm8Ji0omeajdd0a1TE2BlBYyBmkkJMPZzVUIPF0u8eZVZA6ZqjN9/Ca3m2pq+kYoXcUXhDOYhnO+F1dVGbApiDS5C2bE/q4dc4V/CFQBckTMRu3aN8diPKcEg9/ATI0u8DKNQeSfN+d/tJ2c83JXn4m56d3T12+05tjcch0T2VotsSO72T23CEReT2spC/afzRnTGPq0ZikdKNftWKvE041/I8nBHdmxhpzKF6+EmDuoBxmxUbdVPHn7MDmGkuINcSwrhI6LEJJhQRTFmtpQUIK5KSJRzmw7PyUQg8kpCU122izvl9qmzObwiVQwygyE2Jezzca7JnSpqClXQpYE2a5Alz9osBZ90hIaBBfRU4o+Ua9La/mu9C8EcfLjkfPMGQuAF0NI71zjVlItpGE2us4bTvyYllBzkg5QF0jmXfGaVccppUkLyu4mjeAwnZUiL/YSFcZh1Yv8VxIHTlnKHPknyDUjJShLWSb6OlBfxNNuciAjuNzdxf7k07GM5sKy0TG/+a9RaVkql+/uSrty0e8UPOwmwp4Kzw9c+dTlXHLIMHa78QYiFvLFBcS5yJvtrbnk42C5HvLvOXdSUoIvnTdx+e2HwbMP/u5wUjajFD0LPI6/date0GmL+hiiLO2VbEHagfqpkxZ+WD57uovkgs/O/wTzGvr79HZeKm98OAxuzr0VrctyjtFwqJkSQiqKby6rzlxkl/QmhiRebEe/Ny2VvVFvDAFUrz9lb7r+1Gc86t30Rjs719P3o7OdnfeuuBhPBTtszuTgPdd5VhplYsLs7PQ5egy9eODuFUVlgVKufEbX597AcsvrG0Y/L9RFz4mV+ogMRlu4s/PkvWsz++r02oPTyRcXvPPCOKlf7NpHWw+30qUKKpOLvYYKsysXab9UdLr1GMpT3/cvfUIJHn25EVrMN6y/TETYSegX6butcKRXlfkSv0z4xEoEt2UA05kKttXPDEO38oX9GyZbSpk37GFOE2wsIBrzer1i8Hh/dsYxX056tG2i8jGSiErS5rivcu5NBxjDG/+KgwWNynvHOzulGTfIf3pvS+eD/i6CTh378Jo7oBn2AhrjahRPxbswTeLZHPb2D6WPX1bKayVRNfIB0ijK3omUKqJDOs8GlGF+OCen8aqE70PM8eSsLHXQb7xD1kDfp+tFNqsK4QaCzMP9ngoAduAO+iLSo3RmXg+F4v8NjBN4DvhtvXEMjlWz4RJDqiuPqC5hc06tilwHcq0RTFI6wehdloraczu01daoW8K5iNN9gcwSHerE7OIORJe+jsS7t36kPve9mv2ZW95DWLTr0kjHLqViQjzZsFXrZSz0bBfq9Y8DoinPgHwL1InJZQZ1ElZIVYx/ZadOuVTSUpzzaYL+Ay8r5aOqhjKfPHAzCUT7jB9HjCsvGW4Y0wlUeHc30kiuNJnKI5ICZfq01q2Xu+Iolegs4Ry8XglUW1S90a2Vz/bUHWFC66WC0RtvCBh9ejt8FvBdcLM5N2IiQfGZghJT6tJu",
  "b5mMmVOmW4Ple1fCRpiF5RtPXck6S+HEUxcxRyOTd3L6uOxBQaEv/V9WuPTVlZ/0SjJDYHzgrxfC3Epdne+rlU5UuTy7rYWb3URcnu+rwBBWtuMHq/+tFKnMuJnwAp8/VfrjK3kU8ZN+ieOId8rqkM7lGU049t0jg1HAtON5tZUzuUmW2s0smSbZXJCPCQ3HumUzKfC2QHFyRmcimvyTEhKcxvqU9dfLT+XyrV2AZA1ebGDCe9DDj+DLV0JbozCAobNJtM7mHPwx4fK0q/lws9unXbxaWsVywASoe7FPXEJRdDfetcFsynETrqJS4ouGeL+tSH3WYEtX7KNX5oh96j6Tap8kvwr2IpznF8HdbmTPSSCVEkmHKnQeDThHs37E+UlThL2BMkufoaUknD0jAhrdtzJ8WrTfC6rVg6lPrOCo5B6OR9FkQDhNZCIVwpQF5KDTSASuFEkUOFYsR6YDvzMFqBJPOonx2HfLXWq2qVs9P40lDIuwBKo92YxTenobbf5c9p1X0YARiHSPMcLSOvNFMluwAI0F0BPIz5ezK/+83FW9PIebJTeV7cF3eJWQmJLOU00/FmEV4CU2ErcmBK0XhNdl3FEe7URK38Ys5BqJ8AXUrxfvN3Z21ML9ZKwR5w7oJyPhctJw5oRGFb68nF2tWV7AygueqAznQFz9APlkYb/tEXpM9E2kviEcRsVN+0SSXqkN6QIBU8uJ4ZQcCQP0MYd9lpaGOheSo5IfCb8MEZSMjcrpxsYIVjs7Kz2C1ZYRvFB+wEhDj0vgCkYtYyW4FVogZcs9SGUHHFmWOpmqvOUr5C238+NdVYTrd6YQVoH7f0nUgeKM292nt5zpexL9Rhef+Eo3FwG2B8T8Z31wCDr2e+3qgTtKXMBog75OElj0jWccT5vTaDIZjKijBEoihYmgZ/WRGkY5XhSXbTKlO5y/sT8SkRAwuiHMxCm4/QtiOiXkHShyLaZSVdhFbQDewftYfGF+BqTJ3d2TqXxFRcd8N5Zj0Ilj0NbdHXGfY3yd8ddZL3qSjudfEQvfDYNuteoSj2qvd2JGwUwz8fFCPC9xYK50MdJKte9CWWlRsiJ7MnOdluh0svkm6s16QRNTDt5s1JcRXNa9X0rpIgt/3ur38ub8O8QntoSSNlewgDWazfHhy5N/d45efHf0Q+X13986d8QUEglDn3RSX04hAHPN3OnzntHV+QMmvdKf+vuNo7DBG6kNhZe4eSks4l/d/W91WFrx+tPbf4tLrgQG15t67lsmLhW2mouE0NE0E4VF+Bhp4ZGqLiK6wL1S2jCkWiLlk+U/GJZr2yzrR4RC3jIdIRDAS0YAx8lFNI+2hxnkF8Sdt5RkyENhzB41GiC0N6lictf5IabLcA0l7g9aT79tVKlGU40sLdkyOrC5e+t8/B/DAUSY7l4gr1hRjq+kMhjTZTU7IBJlFctw/gacRsn4kyNkoa/Xq64zia6WyQQqtfXVeuyEAXxn/vHyOZqQDldwSWVX1qe3OOgbPE5F55JKXyHTOvtBrtKY5f0CD92nt4PNn+71FH16O988fpvCZhDIQ3qkAVGDNiw+QFk8fEq2WNiLQ3AkA78wSNIcBZemQ9v395lkWbJq0XAPzmSD2pbH76qCQcuN5Qm4W8z+RY15URa3Nidx+6pzF7Y6DRq/xAKp/7tgSBUxhWt2nVJZZRu9sBWc642FORyRwa575rnPZ+N4xNe3DE3hljdfPLra9zXnCPJmJqPUKPO03LZzyJWKXMeIvlnyqVbgQqTYRyTSFjSgOLVj/0L0fXDw+xFK87CF2M/C0IRncEwkzCCabx28pMPUWOTPPwy5aUJL4VmL0No6KF1Jj0uX/CFDQ8wZ4d1uwOXDZ3iL34i4yhvOqYATuosFQqzWgRBhI/SGE1/wAwK3tmKXCV2vab3dM2XHWejusSAqfuZa8YBZo2e51AxFCiRaKlFD57rKDQLJCocFTiHD+5xCchjrOJmz3ExH42GeYZ4iKck3",
  "9OUJxRX/O67t4+ON852y9IB92NbAGLJS5jymmTpVnMl+lFxpzvAgTeVJUxivlQllcpWIs3qgAFG1/9VgaCNmliwqzCx+FCHZrZHQ+VqLhPHrY9xyWGLCApT95/R1nIsdus03hpgKg3aVTgNzFeAdIWXYZEurPt1NLohogavMBSeJgyx90nvyRMHuzk7alxZAQvT3I0R+0l5XiELUwXk/9Ffe0IfEBDLvkXTf+EaKiOjK62kK9ewb77p8cByXrj1dRtw4nBEgUkVCKnnNC80R1dbZqKirPrJ1lpQ99FDZ+ErfD3m/mjEWR6Vy5nwbAIBkaO429678+e4jORj9yJ7fNHvZ0EgbkTvOkBxtS6djE+2gsqQsYLQer1W6D+8Gdtg3ZrLPYa9oxbyT3lCpKVhzoZZJsoPecSr7Z8Z3MSNUWDrZVaXfEhdc7lbBRop1nduBK5/e0kIc2xxFJpvGyUZgJcJtOsVTRsKimDNjCr7aFXPfxRRySShZQod9l/M+LBvg8GSi+OzD3rEQV2Vviu7xPhcWIurultti70eC6/xtwGCtB/yxt/9RjaX3UYrQe73DspRcvOktZ6VjTy2Md62ufuXLYly50gtiT+yDwFLlIm1l/TAw0PSO0JvoK4JZYtbSvVEKLa2eO9ymnjvf7F2WyjScAkkxy95dj84VbbAUDvO69OyV2dkpEXqplhl4i9uS+2c1peTMW5BI+YAG1n2vKSjPJFsMDaw1tPLOjhqEUuYM9UnCkSmWcdOAx4mScJ/YupnjHpynjCES4Gs5L7/I/lR0JN/gpPrjhH0MveNUR793/JDvXCZlqpEwFdu5Uboxgcd2dS5TnCu5tNTdfDYvAUIv1sgpm/ckE6u/xZPsBBeGuFFybmTHhSiIgewjXIlWXXkCPBzYrj4Ym7JY0eOMjEq6y02SKbOuHJNLyzeEv8SeOka34jbqHgu3nWN0IO4WwbKUPeYPutc+/5XjUOLP7LFLQaibP4GeAdRwM0l/KcchefTgNSS/Kn+1w969t+Gt/IkT0c1cjZ6ASbjtCOAUnaXCBnqS/pAddm83WNpD32h4Z+eJ9fvxqy7MloUQSW3AD6UTjw4162IM2kS70PC+JNPd1WwQfTJdaA7fHr1QPjS+7x9CHflmsyl3c6+Cjin0vXlDJ/hXDZofe8YNdqxuvaPe/hETJOqc7R6bV9vev8clSx54IgUeee+drjQug0UZtXzFlJZSVj6TUhTlaPD09uPmz+eeynr9nBgdDqPDlvMr5x+Hrhetyt73UUn5A32EP9DHvD/QifQH0uLj8awUlW85203v1Rj6Rq0D45SYB/7FTOlnkgNJph2kScHiZ73zP/1JDqwtQ63Gmubo0tgTQBIw0MFBdfPnP6FANMOHecWWR1hTfZOKW/J5cOTQUtDFbCh/N+deIsQF2TFIkcRbKYgQHXNNefvsUWsbQl+JPkeZ4Zv8SJeHqSpukIkn3mRyTa1WWcn7LyW3QKkhpV7us1Kc2u0gfHfZQ/LlsjftLfV9Me6lUmeO/ba32pYt6rJfmd3QE8cikRTISRn20uc6hgQbKq60nEXhgvEpq1hJz/VTIxGGn05IxI3TuhTmBuexiAanzX1T/zGqLLwjDMMmDiqUsKvHks+HOAAq8liarti/jwfrV4TToWC2Lvsszl3auYnVT44Em9HrUAOTJWSUa7HWdHLHB+4kLshoSlVvRjPBMa7lajophb4mTKESdqTLuPajFfCZnQ48OwV4ucpG8N0O2vClWXyVrakP28eIufeL6MqKfqZz+GaX1hIb9yup5Piyf+k+kAwkGzZfQZCxrs8hO3N2Hb5UhKvhco0LAUECWT8o/Se7UtkQEdmwTCIYXUvvHE9Y+gqfKFmbVWWaZd8W9KRf+XUNIwRkis2P7T1xv9HcE4JpTmyqRQVCBlf/fkOXFJHrCSeyWBITxWHs5biEubCQXE44xaV02xL8lpARHrhnRFq+ij5TL1BpO1ejKOGzwg6E8ydSI1o/",
  "5r5m4xk7oEldc7EuGoFLUs2rrKAiuU1X6wNEPTHYP8JnBARYf0+of52a0Dy7ku9eP8o6LJU7/CpY2TUMTBiGi621NveHpPl6icfb9Wo9f7TEgwUa9wsxZizEAC4p78385QWd6/Hb2bynvr+Ik+FoJSsPZGVIPAaa+l9rbI7E0sXU/6+g/Od0Aw340CubWfPXgfnjmeuwWemzueYDfiV6e5Clt9fCgGydT674xGxO+ZanZJo4cgp9ZGUFGRJ5vo1wH4CGm2sazs4p/7Z0rqgwmEdG5c3uxWwCm6HlebE7NMcCMMctXaO/N4Zpk07elCNqLD3G+l2ZmX4jrBhKdt76cprE/BMiBGSJpbkklngq09LDkyirFpfl25WVBHBJ7WTIB1BrcoEiKTiTGVWZf4nU3twkcK3zf/nlIvkpviSMSCRPvqxkLPh7IkrO5JoTPTZJlrFPGKf0PkdBl7337g8wMjaZWyNNZvnAeAVemSKHa2qNWqIe19NVt0psV1d/P5NT8JPl0YxWAblebAZ31YuZvCTaJ5eoE+byM2/grb15Nq8OLRFx93OhrGTLUXeT8qwzFVDb7Q70lasNKNZCf39PfvSC+I7n3ri3Ag18oIjYvWgbPZaP7tgggvjEdlHStAHbbTFJxuGOpwf32KupNkwXrzT9Jm54eFbIiOCGK3BZp4A+3974cbKU3iO4vrpsc0vwMifm4zpeKJm4iJ18nyJO7s1ShKx+8mTlwSJP+9C43urg/A0rjNED4sVNYfUO27lV/HJKpHFJq4HLvLNqsaiyYa9iuiLc3QVa/HfedX+0FdPVjlRMi4YU37kjw0y5wuieRiotY4iM8VK2DAPm8sywOSmHGvdrXOu5gdNTurtml0TN65DnivRXPJ37bPzM/TNXz49cq9TFOxemKlnd/Mbo5WYNnn+6u5sSR57OqOZ6tLJvJYi4cHeRu83TS188OH8N4kXMMS1OqdmFsndNHx8Kgwlp5RsQK0NTmaZcrwmuIsjsBC7U47XwItZg6nbP4Yg7HQ7XBeAnSEPm3bLgR+tcbMqURRrzcSTjg+Mk20zsAQpNjnQGpGMeF4IHUD3AOpJRZRmxQD5poeBeNfNK8Iu5zPw0o7RJzK8Ma6t7u3UNWx5usKi5jeHyYC5PHgzjVWlczlYTGI5Fu1vWUKq1dNLxQulwXirMaytM7fUcpXh49gjvjUJEozIFFxg0BOGcE1WsDsRBzSDVTLx4EzWL2NIxDA7mvmMS+k80Ev3mAfJSWtkw8pCbdkTLkwp6lFWMpkC3t8mxuVSDhD33pWxEuyTm27J2lLCAeY4PCvrRzbOwan+r7ZoxWoHb7m3sJlJB9wrkVHZTNgQmg4PzgsUADF32D1y9KMIHRfZ22Xf38yIX+c45RB34tilLmyLFmGR6f4gIOrfiFbJkiUmd3KhULnq5cgerqN+T5JMa53eNlCZYJZO0LR6t/LFhH0ogRDXyyHJn8iS9iCzUMjm8/GXFuhtGENWrhPISMo0X+GfuDXH3pS8xeBhvid+517jYk2QdsrOr9wkijLfxK3V6WelatJNGLfyyelit6OJJBp6rDqvroRhEtKa64/KtRXKyW4dJhcflPBn+K/FGMoLfYaqZiFg3/fefTk7jaHExehMhZlvGe0OE7KKLvfw+OOObkGhDqHJdMRfIB9PfMObUI5YKu9ms9949HCH6zGk85U9EYvgp6nPQUUSoeLXG5ymVnKU2v4uZ7YqSERl68Ec1zr47u3K7kUCILmbKvxK6qROQ0FNWeE7pHYPMJSI88m/i+Mq+B25YgiKeEAH7SdyYg+zVdXNVGcBqz4eVBXof+Nw5QKsLp0jR9cAf7P+1VD5wXU6VuHRNT7Kr0nNihwe0WF3d1EBTL6rF1DhBtquDESHrC7UrCA8+kPK6nr3H3h4T9Yb2n7lvq9Uu//8zwRzt19/fHh1Hn0rls8J7disdrZdFHvjlZlcXxb/NGSI3fNfo4uh6+EYs95OezG8iSVUieuhL",
  "6BRU3fxZYgJDpIgS4lSiIvImSsmbLgFkjpKWGwiN2kDo0jASBNmb9QbISh/BXxHhRmdzavX9ALBecQsdk8ACOaC3iLibTXn0BXCIbRpF40sFe9qlkBWdK/VTxY68ohHgOwHwyewmXhxFy5hTMxcasxpMGKiMSMpqMRQl70uQa6KILugjjuE+IiToO59XGkGG79l39CJNytHNQPqUqW+0t/K56barnpZzm6mNXpcb/VWs2nmOey0igpps1dnffzl1xNiY0wJNhnYkt7VlBRaYkWGNm64Cj4G5ITEH6oCYH9WDzFSYdgHG6Iv7OFcdMTXKqtA0gwP6ATHJxeVNUR4fXp4tC5KBxXsTCcm0XClnLHo32SKdTUiuitxhlmAY/tv3E6CyH8WebeHW9UugM5Rxq2KY7KEtfhJaCJO5Msa6bTDRJ6VC0OhUO8bmWS7BU0xtnmKa5SnGD/Fi4+KrI2W2BkXMlijsSXTpataIL5N72LBBMRtG0FYS4KZskFOMWDwu4cAntY3c8qP5sb8M4hVhoKWxGJPZAqG3l+sJOIj9n4j+TNIgiNSufGCu4dW14sL4qBA+F/IM6V4vPCHyqqb5IlbIijhP8Yo1TnXwpDJBNictj+9vb6ZeKm5Q2zyoNnXBg83qmoUtKwWtbFcxog+1ql7LtPmk6P4EHsf9J3qQupStHcy0951lZ0vvESO0vG9o/KasZL/70A7Qm8/hSEon0ZpQQZKz6Hfx+adbTL8im8kfGEz+4HEhGsS52P9Sdr+tEDst+KHAgHK74DJv4GuUistrC7udzcgpLLTofUWAIBp1MtCO1ZDdikfIzryvFXdQa+PG2MJqij1YxBcvB/cNBZUKeF7u+bKvh4Rm9IimE5NWSgdl88WR5oujB/liMVhNNO3sAO3+VYQjsK/SbRORQ5t8Am9oCxg0OeFabnLQvVq2MbsOrJGzY1TQc75NnL+NCjBvuWT69FZOiQgzzVeifV9FMCma/8E3XwKe9wOcEPPIVUqmD0t5pO6eqSWxVcojPMPXXoBHvB3IYELdeNO73ZRvr6OFszJMfJQuURt6WOqNn0qhqVaaesuH1EoiANyBOB7PkrJXpD96WD00LtAKzXKWMbBaGvSmxLLO5uPYW/ekrcceYYExVKu9gTLcOiUG5xQU9w/xp7u7f43ED5DfcJ2IERNpbdRVVflZqvREKzwImrYK07QUMWFe9/Zfy5gwp2W4u5b5HHrXvfdn3sQayKmGqVnZ6xc9eoJHexN9A10LF2fi0FxpjvA8FSLxkfFgANideBPhK7qXxi8xGy8kUct7o60d1RvBxg4+zP2MdA+X23pAsI/y3uXWljvfEbKEjdCxDPbGDV96y3XfUFII2yJzALrnm209iwAmZW9IAL93OVuURP1Th4jWm3Jp+H7VO9U+we5JlLD1BoJz0KOzHuLriLGeltPX3596r8+ogdd9BIzziQ1fJLADLvtLgnfiRtP5nadpTUWoQcm/nG7OxSRfF07SiLe9Se1jt8xRh7CjNT7ZvsYBrXFaVfR+srX3tKYewLE1gHxsKiN4lmcMypCjykHTITouGqdafjG2401qgzv1Je3LvuOHOHtS3vU6PTKvevuv9KqcKpHELef3675WdvDJlL6bb4AhVg+R8iHzFMysci7YeB8zJ9R8+Sj7zHjVe5F5aGrptpzFnZ1MGy+pDdBU3IAhnisbLUuG7DRlyMred72XBZ4YL4lmGKwv4lKJwLlMTT577VXLu6pqmSU/3jvqM1uv9FoIA7Vw6+6uWqZ3vWV0X20l91K1p1GvNAXhwhYTAxamLlVkLTWfAZ2pSSwwqjT9PxVEDaFpbmBJ3MujXqM3/r0nhyWh51XvsKQhxXklckHaRPD4urJKxnFqWPB6w+dXSWkg5XhFIA4Bn2xA2BbcIyN6BXHlJsdfG2SwN4hgJWcqTSf5SJfUOZ06Yccp8v0uI7PeMolgA7BG3kbDFHQpg57qqJQyR7FCApa1pk80EAqKu9/W",
  "lHpZdyvaVD2Yxp+ubUTBeS4Px+tFNw0lz17YJeU3rLKHplE4J+xVUyrSjKvKhuOiEVJasS+6TRmaxJjsjgyAnBghSlK7SvfZICoXayZXs9lYxASxXMJslyxOnTp2LPcwzoaiqtMDpd8aWP5iicyspnyoIVkU9Oh2Aly0I6x99l9IGtdWw91j0wHnemdYd9i2I1ottyaRZMEvqthWs8mFUlzmuddxn/jLU3aK17tOc1IEeUqPPy8lRT6rtDA4WB9tkfzs0t3fhZhI4u+tlreZ86leqHzcSAtLeW2/8XnxDliqeXBgo3QhTNWXhWNINR9MInzvkknd8SNWjXHJlrU52jw47xcb44zKKRvxa44qL8qpMvIPmBWcBLbM6idwQdB8wDPkkzjLiOW0TeQiJ/mdIQwMqzD++g6GNQ9NXXoRvtR7p1Bcdll/z2wbxzWZunDLnN/i8jCwXnyloqttme27QnBfRo8G9GVkUgTvdpeR9Mrc/Nm5ijlRh5GFpXQaT8Wynkb9crGv93b0QRcpO5U9vf33UoZ01OwFy2DpsaAlNW+gihVxqYlq9cCga1Nq9/5QEaywZVyGL/fjMjCrlcckp4Q+XwvjzTQciCtVpACBt4EKkNlX4h0phWcR9zqHu1iXpYr3g3sQft4eBVQni/JyMioRUe3eu0AIgfR414oWzbgOLleG82B6d3CRcEM5NR1QttNJqa1ZqlBTvLipPJtrZp5TyJVNa8HneCZNKyW9tiggzVw5Lg5uZVk53jO+UjKVw2OdmuhyJtVgp6ltoKTITYo9bwnoPkMF9VwZA5b1rsvB3y9bW8aSOFCTdvdlbsz7TeIfEHieFgs70062Szy/xG9FBPyF34pCOEzITbadJ5/tvMP2Fg+WgnNMvMZjjnHnu6rl5byIr2bMoXBsdo2UdbbZ7AmJCqXp0TherBz+rMyu1KTF7R58z3HGoAphj+W0my4fEm4Ux22hVtJz2LlIxuDg3EDKQeZJkbpJDG2qhybtDCU7RFT3a7o5GxixFL8rNVTmnDA8mS1VGhuOxT9lPbnUUAm5rDF5WnlwTf6SDvIiWX0ivMWh7rRr1RfihiK0wHr201TPfprXs59u1bPnlekcGuqwqkXUdAqWy3W8tPdBtl3e3NOMUpmIQbNuZKtf17OSXtn9xoGbqkPY4eNRXl8y3BC86hAk0w6IogHrgdNzz82pGJsik8s6S7nBe12sClgYeI7NRHYdycoQ/cqjFJr8v+yKp9labBmSkddvqwvrOo64+VBFNn7aL7qut72BkE6nMr7yUmE6VXVXzNoGATYY0+E/8gvya8ZX7giEKJ2A6J703Q/xdxezMSHQJS3YTwlMWJcyWupVPJ5N5sg/XpTp2AwQltB1vRbG+9fqltfyNjpWcO3eIkJLDYFy6m1u1HWQvzlVcm+jEuj+lCYkdGLWUFM9ilCgqoaJg3HIi0iv1yxMGqeO6kyDsTVGV1FjTIS9hnDHqrkxoEvd0AXaecEyh+6+fh2rSWu2mJVeeUm5KDm3PO/nm61RXfjcmyc+zVVIh/9qPZcnfMvRRg7x2WpE4F6s9pW5NisiB+u+Vj8ByyOKm0xjLBxOdOD2ckHmdb5q0+5+B8EowuILwVohBWdfDGyeJoN423646dOflN2bQe3JP09vo0jXO5U2RjlUbarXtcNgJAITZfVtZe+zGVLnVAdHQtR3EW7htSz7NS2zjdz2ENxD29NxLRUMhk9hPnrNKBkMYEp6urPzKg1LD/vC07u71zs7T9JStqnTgvrXsKPdM8eoI6F/9sxhzqaM2XTpwK4MvGHrFenAWUEmZghTIF+WgRyi1PRXl1jmv9km/1oqi3aU/bDGgOabJg6TKykwErKevOq9FhLjJOrtJ5EPJFXee60X2CjuPXlV9ohYXy+Q5lwY2LBT4hFnnlv1Xh24z5GoyMa6hFKK0bGLaPRW4H/HRrdbkg7EsYwX81o5B2aW5XW65bFY6D0l9d7W6GVftvlKtblalVIg",
  "uex7BsRMvAWtSumVKb0tiHiACAPRpnxeBhBmkiForbeI07JtWNCGn+mUBY6yZL//FZgZ4CW5kjTWLZFDtPx/IaNcyL/CJCG1ZpfFMGfvatN4WVjufiq5Nn2SGhGo5OrS0JtgaduowXPJHUii8u0P9JmGQCnyOE3SPce75c2uVCwJrfvT28QGis0W31qZQz5VBEprRJPB0O7A/WQciTB6btl76ktV/tHL3vWMrruq92ukDqQwxV9E8KnFSmWdajE99qrlg6ukEykGMEoKjghd90R0viEsHQ1Ze1RCm5mjyesH44DXvaqhAX4FDfC6vHVhXzHPm13NVw8u4utnz8SsbzefSuesLRrruC/24p4/sHhlL+/ZK3NHWX4NqPyQ6+7OzjSmK4mLksFSae68jGXFG/fg9nKu8mC53uV1l2uom+xtNFy+t4Jp/xB/OtOKQGjhEBhIbfz0IR+MaYEPxpqD0NAJEPvyM+LQmON8whYgtolIzHcn3da/ud5vJUImMcK5FMa8ii6pjXzIK6ZVhIwMGZIwn3sYnHsdfZHR6Y1MDiuyOumsN4JUEqKDL5Da0YgWa2JrVKtbDIGUBfx8W54LNah5dMXRhzkhpRqbzBuIZ4lOS6iyySBNgkgm6CCf/ZAzi4rZ+M5z4AOdNQDAXT/yHE7WN06mV8ifl9KJStN2hQAxbFFIjE5ofgp95hVnvAbq0so5qi1BCZpiriafiIjDgrNVo5NT8J1UrsTp6+Q8ZbzS+b5me3iZ46Udn/Nc0BRqC7JoKNE39aqX2Ihn74eSQD4qt4VuBzFa96aWaVWQRst/f8boHihrLFHW3li6hOyp22yQXmaEVJCgdrlLbRN+FbB7MLu8pAc999m4vLcUJha+70M7DxPaZdmbbvNcLwYawY/CD0FxQKxYU/pu5R4/8KdECSmPpt5SsYmD3v4TeO3Y8y6Qj8GDVjFjQlZ2Ey3AjynBmXKzVZyLJaVhfmGWisyhixaqHT3sFOCFZk8GSBEHVcHMOQx3ZCBHHJLi9wvfLLK0naWmsOZCM2NR4SzxNkczmK0qfU55kMYtUMjochz/1g00azQw0xFsV/Sg4mQ5tMVOtiOjEiIIt0UIeAfIZcQJvRige+4vfeL7CC8u4jFkMqCG4wUxoiItp3XAW/BSzLNMlnRWSgi22UreJ4AUuKtk7Es55cBRWrjgStQv/MdM3wDCWNo3QC1oAbuneXNxv43Lt1PrPqPV4lNPNI2RLGo4/RIPvbu7aJs9kLKS/VoXvq90CJsLh7C57RA2Vj6BWQfAOZY9yXj/zbX339zw/ptr77+5P9jv3ev+N9fuf/Os+9885/43f5z7HxwuYbTG7pbsbcnOluxrya6WffcsdRCcP+QgaJm2wwtv1rudXXVtv7esP5EEQMP1x/WwqTI6bOrd48J2zbVEm7TN2BLJeciJvV+deYPevMBbby699bx1r8CHjHj6CkG4I6UGpsBoea//TsEJrrr6FM63O/XMi5x65ludeub3OvXMv9CpZ/5op575Fzj1/Ldnzv8bPHMGX+2ZM/hqz5zB4zxzvtwv5x6vz23uOkqrmHHWSbVahfBtpJgpcvcl9EE7QKOpwG/X9hdBNit1xv9A/17qcoI84Nop1uXG4t/m3JWh27AOOr0WXausiKOsqwzn4I1UgT7729viWJBW6XSiCbTIINB+l99xXo/xz/M8fmjC7Pg/fnhlkCbZxIJ85xh+yKYP8l/6aW7EFa3AE6zYN8KYQ3B52k1Iexk/KxkOxlsbKPNNweEhs26vSoPEYi7DzfWBec0vOEpngferfaUg1DEnhdNp3qZpmrdpLs1bNnfcdPNnlfotNTaeitxv5111hd8DEstsWPwC1dj2WXIaoSLF2QqkKdFyhr6Mi5gWTQ2ZVjL3HEoYqm3Tptmj4S0Sy/1f7tqnCFJp5WIYvtgeaf95fn1qRErabjj6qfbpmONL3rfvcQ59Asq+eZxbnxpO3o3Pcvh7RMijx7nEZaMRqcFm",
  "AYhohWseQuP5dwVY1brfRHDAQje602ibG930Pjc6ZvBU6SrqExFOiNG9z7tu6Y3/k7zrZgXedYNC7zq41EnvunlvnHrXzXZ2SrbH3P3edfPe/CHvuuuv8a6b8BioguVWN4Bb3brQrW6APDLvz7zLx3nGpf5ro8d5xl0+7J8mPONutrZc7Bl3I9y2Cv0pUn+tIp83PQxexKybHBziptsd4qZf7RA3+mKHuCJvlK/2hRt9gS+c3fF/mhvc6DFucOutvmeH2Wem39jHzMOv8T07yrRhOzt4L3rrr3JNe9l7UeCa9qLYNe2F7Zr2HfX5aNe0d/dVznqmLaNeafmQZ9r6Hs+0KTdQ6Jm2LvZMgy9bxjVNL7g0Psi5NjqvUvbQvPHG13NDdnbKMrNXmcYM4NFJlF7pgqXlieOmXm+O9Hfb3tiu0Y7IkZtSnNL/znvVI6I8I5y9gkDo1UaZf6U+dNy57SEH7zjpG2Q7j22JRfsrmGJHmCNtsw+mSiLNsGUy+5d7HSjscL4qP7MlT2NOhJj/6MBVDleS+RIUi/Rn6heZEueEc1PiWh80Ah9En3puJdAQwN0uY9Z2TCUlVq11Ut3hfb5nGdPCQhe0x4wnMxzYE1ytVxiOIxaH0G7UH8t0Z2KIaYBIUcXt/g7ftgLr8HvNxWm5r+bJ0s0ad/87lPpvNn9hOIC3jemgwWXnnpuKZ98QlK41kk99PYazGU+1vMm1f+gZguyC5x89Q/TtiZYKqhl+W4eVj2XPnWgxMv1GVjKpWCt6+chztfea6x0dgPPbUvVlzuPqJbwXPFeHrZNBjoteprV8ZyL+73bfaQekc+9cGytD0/MdUMs7GBJtvmQXx9fsRhPd73OE50VORygv9jrCk8e6HWUlfJO84H0itICZ0uGIDaPhQqakeblwDynyeHo7nJYmXvKwbJpRYtTf7sK5jIf6SHE9dfL4SCOSKbMwqVyDeX0UHbjI3XBtZY5mcu9tMslw9lPm6vs5D6eMs0raJQiXbJ9cVtgpnLHeGD4j2c5ZAaEO5Gi2MjQQjx4RRNTZEXFZ0Yhsv5KC4SyjwvHo4vyA8rrmdCO+ye64uLSL7PMzWPTXP8JOn9n/P9hI/z7D/ON7TPKz5vfZ+T7SCt8OVHxv+PtfK7AJYyHh9g0Zx0MiL+2UTT/ALqZPA1g6hFvWV85ChoFjquFqtopEVtuuk9GxsnPCFNJCw9IsWwfBqGWl1H0+Uwl7Y9WRCtRsPdbSqpqGalWu1bPS6Kt9BzJYkM10C5CjpDBWwy0+A1/pMlBgh/5P8iIoaneLvKrAvB4QxLnes94FdA1s8y5gsdYf5VlQ7hoo+LzI9H9u+qneEyjr43q5Si4/VS6EDXUXVi4VOht7UqnVnxG+mzwmiNYX+bs6pW+eqSE+c8sZvCpJdH1JzL/EgaFQyXSaVTKdZpRM/2lOs9f/VU6zlses0uv8k/xleeo0kSdQt53/bu9ZgR0eaEWJ7i2nWSW3P83H4/v/h2+uRflvN1K1VdndoDr/zak6bEwyezAaDuR1D4bBOc0GrPmKuDfLgja+JODNhs1Oi6IWao+pL3AhzqwZLZeDdXu8a/H0D3AtlmZCxcOG2zU84SQtW4RE/9s/+JH+wZq1++d5Av/es3qcjJIVfAOVtYmQL6rTcxpPQVD6A9+R4q+ucJUxSEjPGROtkZKoXhpMR2QPXdwbHsY3DljevmZZ4P2YdVb9tSLqbDVDtb0ipU15sWekMFOVLpB5a9Wi87/8/7THpGFIW+A7mVOywneyyJFQeMlAv7nN9/BzyfY2LH+ho+HnErLdcpLz90qWeWY5XrK+w/JNVKyOthpNbJvRvdeE5ITVKD18rU1I6Uf52d+YyBG3t5zpJ+r/M9VbzV6evpZZt1SWraoXVMtwFPpRTCLqL533Sjjx0EAtlXTv1Pxle1P+yh6gZe26ak3TrCJdOl890pFVMnaOLy3HrPFKzcJ2n9bXOzuGbxs7tb6+u3u1s/PEKLa9Wl/J",
  "vUz7/rIun6h3abDd6WxV8sWTsuslkWJiU8fZXzOes6eFnrOnmz/c+1OL5xhwDCfQP9wB9KNwADW9X42k1+6zj9F/sdfnx4e9Pj9Kr8+PxV6fH4u8Pj/+t9fng16fH9nr8+N2r0+x/pvC7RQsiudEnsPHxHOEKE+Dw5726t22qquhXNOFzp66iPx5BA+t78YxkrQWnHVuZKBz2/4Sb20//m0uO/glNsDtl9juY+9jEUqB64zLCNaXZvcAqvLBduxT/q9ykp3/t5PsP9VJdvmQk+wSTrISiax6kb4dCDQFOSAoMpnFWWYi2/2wfLarcNzuf5Qm61FE9Obgjr7cTWb074N/F42opPx0NyEMToAdv6+K1GU7O/H74OwAH11VuPHmM+7czEfsunvZsZS1xK/qJSkVFB9E3cighJ5VW/Qpkd7ybxEhNY3pdVN7qWslCIgL4nzRmHzuJoPKy2PXu4URB6F0GNFOh67HX6drOC5euN6E7qWRevQpjhbGM5gn/8wONIfE3u6+iq6ixSqCqY8cSQxr5dXGk5lYkZJPDeQtvZsdyGi2pubDyiAZ4uqgK4JIbKNga3/+ImYFRIk4Xs/1QX3/4+Xz8y51PZkxOO8eTgcLAv675M2IWqA/Eb7PBnc/zggzx2oPp9F1MmQxA4DvcAgbHG80FUQbDrKcGbLXjU+pHmFm0KAvV/Gk5E4ufrmJfpnMBjFEw260Xs1ceVLlhouiTZp+7jC2ndtK0YE7xxB77jPa8B2RqNwFiUAlxEFQ43//6eURYl9MaXQqk2wsgHiK7JDj5DMtxd++P0K2wlVvRDhL7YgSOLsH7s0oWi3pa3d3d0kI4sB9lkgz5Ljv3t2Jmhgu0YSTGYeRXa3mS6pOFXz1tn8xm6Tv6yrRPCmuIk/iUcxLSuCRnnRQmxuz4GPUB/+NpMDus1zxM7fsdtNSJYywqnIhVwSj5P191btlcWv3luP+Knu277/bOG9RDs0RO4qtFrOu+/JzImIZR5N5xP7b0YQYuJGz0nWVKQaxsF0641dMxdmt1w7bG+f5IokvHfE41/4QWdfRfN+oZbTsOYRxoDclpuXKEcwfnMKlQvv7DfXMr9odc9JQ0TEP+KF+5ay+qFsCvWhldBvWvq86b9A0HtBL0YAddPNd47lwiZ/0CWLV0prdq7fZA1660sdX1Kzw7LPOUV+mcRRw/p4wxBJRrdff0Cc1OHFuogXw9Wo9HkejhH7S9hECWa3hwUj/v4gS5xZKy42MVF1/vuEskpPZECED4DYL0QkBcjRdJRGclzluNo1wsKbZ0FlG087bCH363Grp76v3EeH/v6+EmL/s8zrgkbTkPCJC/9unt7EQONAhZjh0N9+ee+mVeCAq174LN9KSFTZp6XOkioZJH5XIJTtQzTfoDVnWRUfzWSmtVaZu1JvzRTKD6JBdwp83aBdFAR0W7ks9T/siFo76+ZPo6PiY5iGAbZf2lO76CGvS/fZPT28ViuI31EWbtoMgB4Y0STZ4RGfy2xM6eRxDd9dZxJcIPEFTR5PyLRbwTHv7wkElJJZpKsUl53861124bF/Clu/fHtGuMwBCmHeFAdLDwHfYCfsEsLhwfsAzCKBUGIcf1xFipI+co2RxMab7R+1evbPhxVkvxoRe3NAXyX6Flh/dfIyomW9P44GQcF3JXr91lhHB02RNwAlIqdGLCGU+Iv5nmYxpugSnyVInOKdGRgA25LkFfHhE8I3XnM6noDMW530rINDV0SWk7yJiQrDCgVDopygiJoE6jBgL0FPqMl5Ko6FPEohxBrCZzEXwaRCAPsGJxIusNIgXVzhXRH4m0dxJrkb0d6HRRacWbiRne4hj9Sr6TH2imbVzNYqwx7Kzf0RfcnLPJa/19PYoBkydKeU4AcVURn0wISLjkUD35y0fvG7kjeLxvBt7dJHPYZ3bTTyiNgfL7or/dqdef52MB92lt4gvknlCd++yO/ZYDvI3urm6sx7d0rRQFf4kqkTHmviFUBNi",
  "VBCplQxEUhlv3XsoUbJmvEUA/SXd7oLixcVZupWlXaKGy+Wu+ZPdC3AwhprWPYF9saghbPyPe/tDYci/s3Osjf1l0d3dkC9jPMo7E0JfLw60qFXO+BqqxCF41hVV7u5ODuQX3QXtNX/r6hKqkz67iejBTcSlN0yhE+fDPNZ1b7o3yKY8iMtpfs9VNh7fkGCmwpuZdfaUenGh8CFGyjbAXwlP59L7oXdyxga3UscojD3FD6k7RPPQHQ43hj3TkNbqOmPK9PT2xOfr0nAnutct2koZHOXibZuPL5MYaS1FxoT9N3ySLcn1ZUT3Txo7l4/OX0BS7our7y+7/MNQPRA1TLcdW/M4c5gzJGNOtk1nfCZi6Eg5tujzLyBUiX+P2H7gJnr728p1FrMb6jtoCmF5cne3LF2zzl5VLgqluc20LjPHBQ2TEN9aD8Berf663x/HrhzNmwXsQh6OvG7/2BrbsSjAUahVh/Xv6bb+ASQWwv5MCK9PhxXxByqNuaHL2NKbCKokO5lHAzDxIjSAMKUoEVyWt2g3nOXosVYVw6xVxfDRVhVDM3zKA2oSHOcD9x+H0EUtE6KoYeDzt9lktpChZHBJSZiEJmgAzTNsV/nCol+EddZXhFqcH2aT9RSUSTnrc1sQKFbv0W8V4RcaNHHaxRLcRFiCk03GgK3alpZrprn2UOIhYbUdPcrQAFyP6uGBKDAZmCmM/1JkbpRXW3KDNArfecPBqFwNhMMFIsjyek554aF983OKy8fD05CfmPv8N93ul2xJyFsiDum/AaQyG0IXbIRVf0xbdbOtbRu7uyV6j3yt//XbtfU035PcUGCNrYlucH2xUEGEChrHN0Q7PmCFehP9yG9kLD2Zod9/rdOObrEajfvu/j/Avh/O584/4r5TGkdzGml52xsQKewf0tV0Bdtc9WqBKalC0+bqqxH/VUQ4ftTKwyTagmuj06jAGEj1cTSbf9LpU54jsMOYc4Uso9QbVoB4NmDUthwC8qizeHtfEt9ZIyEpiZuwak/civCrJAJtIjV8SoK1+4Fv4g+b3aE3hIOlRPKHMX3pl07KZe8S7y3gHpi+9G3p/X98+2F69qz84Vt60wV+DoCVXaPWL1TpF670C9dJuE5i1fkwFa8vqNS7kcpKHjRfnmWD8Los9UvJqjR/Xz0T1B1kXt+vEdKmLJSfakvLPkfFojkQZdcvzUydMFDkmesNUkXiiSZbj3snhv5tOvDe9JK4dFE6f29g7+ONe3aO94WOeu9EdPbmYFR64/H4js/khdZ1/8X1TgqUBNp9xnvypmx4gHJvmMe/ubp9WdBXsxpSR0N0JB8w+lK1aUV+iK5c7nlDZKtSW954A61sMMn04RZtCchLqS45UXLea2N18DxdU1HbXNNDgqCCeUvK1DskQhWgJaGxBwLNuylxf/khRe954t/8yzemftGfE4AQ6XwcX0br8arEurGXhA3EVaPRyWA9XmvtnvbNHG7V1IqJv9nZoXlCajxbr5gFepPVm8q4UAic6HqNqoyLLBGh3BAWhtrlWsE8lCJeS7a7LJDtekPbLEIpY25Kuk9GM7Y1RCpaprJ5f0bEnX+zSFbxW5pGiU+FvxrFU54cLZ0g3wGZwFBiejhY6EUzsP9YQezlJWUdRjGS8ao41eO0J1maq/gT+Blv2ZsKBnDe299VYqC7wTq+o1Uc0vCUIHxeJtg16q5EqjXjsTfurd4vz7yZ2SRLicxKA/Ppf5RSydAdCx3viO29WiTzZXInra3uICTij2WqWsmORrxrNKabMftec98sDuDeWTh90P2w+2F3V9SSjOxKhPai1U1jWxGRzZ6feLY5N7y1nTnUetPy4WIRffKTJf/lJso7O/jD+HC9GMNhTUWORDk3fc1NX0tuWHRxLeRHKeucDLqRnww8KZoQskFP2/SwhZGndq9LHUmj3zHiivCGuwdj9p9ddQU7raR33ZmuvHo/O+shjCKWwD3AT8Rcw8p3B0atgV1rwLVY+tZd",
  "a0OaBq32YtylqeH0cFxT6m+IvI7/sstSrwMO/g21Z8Rqz/NNCsXLHBTTFEu7QhCOvSVy8m4+W9JO3l0ng3h2t4jj8fIOynWCG6Yx7laj9aQ/jRINo3LdnokQHix7vLvbncSDJEqrqEUtH7hSOt8V0JVphZ5zMcLgsYRWq1RSGZKb5fuS6eVMitWJSlEY0BWiJhfmbZeCYFKCxh2HJSBS2E3TveJ2FDvuE3oTTBEnxFKGuizHl4I7uvhFgPtozDaeRr9KNsd8u7K549FBDqojykp6tr/vpW/SSDge7SBmQTdLA3ZkjzAPdnicxHAk42TkfIyniRIkEt/Wj26ikZRYLtdTRFs1rCF8V8rZ/i4FbSspaJv29vuz0hTh5Q2JW7zJCfGeDxDxWO7GU/+XXzhG8VuaVq8EoDJizJYSn67AZDiN42Uaym4JdbclHhv39sdaKrYsawf057PZOI6mIiqIckO5u3sSHyDyjW1bMe0Rco5R7rEUWgad2ZsKgIJSVoj8ZYGXud+gjfRWaoAlIU9bilgdQnK2lAEwbyL6KoVksNGq8eX3KyI/S3XbNeuedz/PZpMP/nq5q0Abx5gR34H7Mz1zfoxjbA+dgQl9++APZzOiE4qq/5Wf8AtU+yb6QAt4pzR+6dkx3tDAdAR+tSueHbivp6wgwm+JOQ7ct3QRzIn3uULUSTdV8lxlIoFGHN4k+nSABe5qZXkkUJ8IHEP0g4jJI2umleiJDIUwRbjH+X+Sbhp3cDoIOSyls5cjNw0U81r/rq72n6vWpxtfj3MSr4jSiOCAFyHkKiHpC7qAGRNjv4ksgBAa8urd0kH3f/3P//F/OOWDQ67f/TAtvf+w/HB69u1BmR5+mH6Y3j0t74JayDR9MO7ODmYwpBibPMq3JdB50eruOCEkAkVsUpZ88T+Uzublqezj6a7nmixO6YQAz3n/H8QJfXv3hvABZJ7ypzwAzstjWZDVI6pi4N9Bsp5CsaPeZW0pZ32UJf/rf/7v/5f++j/+t/Tr/ym+lj9MD8BuuWWlFSOa5RoB3Pf+YD1mfGCqXi9hJbAUGm2ax7e0hlAlRbDmG9xE42+l76TYA6WT7bqG/lbMXNbjOUt1qHwnozJL28jrPuUNC5WnobV8ervcnHsJqyOhVH56O4WxO8T7rhAT1qDuI6KWfa/Y3kMpoE9jYtU/YnwwJ3S9NexQFMIRXTynVdF6cmIh0eFaRMdENURCS/FRlykI9ZttCboSp3Ob5zJyfUuEbURZWkOA85zg7Ga2GOi6wcZRsNflt1BPV1OvD2wFqzw/0IAONI5oVauWqlPAIVEzlwlvs5GKVN7fE9a5Z5V9zt95T6lAIndC1Ohu4XxcD7UCPrlSUhe+fOj6Vgt7OIwg+ZteRAtlOkC7Poz6MOdvAGqSlYqk4UQXUMQOEqkCTUfPmsH1ZG3pBh+jedR6xj9Uj4iL4WE94ruVfTG9PzP4hSn4BcL0K6IuB4rwSGTAInGTTz2+3XF/518UAJRMrwmtybdvVbT7RNMrU6XOSwkXWVTeWx4I+qCEP1R8E5W7agDc8VTyI3gkiYuprYybagJjo4ipf5oCU1HWiRZfQJsrh1gSX3orm2IjEmmZm/iBnpb4XfZSYj0+MMl1wAIAKosJ3TxRv1anpICk/46pd11DHBmtTNP0vLipMqfMd37IUuDOHOhZku10VqG0726lysVhFtnbuWM2XZpHTK6zc50Qzl/NiD0Yqvj7WacbsBd0qAUNjp2SRJdJhCcaCl6tercuHbDFBALQiysEmbkQGP/it54bhK5zgfg1NddZ9Ny26+zuO3+ZRytCJD33xyB0Otf1ceiEmQcNp+aETtMunYRUVKlVapnKTb/WdoK233LqThhku2j5zTqeNltOWJXPv/GQVzC5jmm0CwjRWXXQc8Oq64ziZDha9dyG69AEaGA0fIz+N47CY7Vdd9rXQRDR8OG5Rf/Rt1EQmgWV8F1u0lUnCEd1MQ43WhCDUBnMbqZYOnNl",
  "GtdBPbMAQYderbScVoX+sxpYYNBWCw30km+B2nW4AcduYD03357gbVFL1LM3Lei8a8h1JKQ6MF8MGn691aK3/TYN1m8EDaftN8Jm5Df8Bq9JUPHbAVUaV2p+o10J/Wa7FQVOIJasEvhBp+VUxdOmg8fZlyt+vdkZo/F6hRsXIyyAuzaDXVOMtR9Nr1i6sX3T8Z7e9abY9XBr6/i70BVSeMTK+9Xgx6Atv8n+Y2JSvjHrtaOm0xTzwnpXL6q03jWng38vastaJXRqlU4Ofnw6HEEU+B0CbHwIWKv59E3uaZ8og/myAt0FYkJZgOXXq7QzNRpW67DhyGV16GwFjQu00m42K3Xa+w79q/tV2swqrXLQqNHShxX03gpo1+rNkPYhbFb8WkAfzRq2pkZlVB74tWZ4FPoBr4DfCmvYx5BOoEPQH0Y1mqDotsYHPZR7S98uAADVBgNCs0491OuVsJI71QSf9UiNvlppEazUc1ik43fo7Ddp2I2jNs2XZuR3aD4dAiaiHmlsDbVes9lVZUJXQHa1aLTX7THhHIz0XZhDAAG1dV0JGochtRkqIKU+6deLoKPhGn+D66CdFlTo2wuqZ1SpVhovwqo5JPZzyOCFVg4v/Fhz7JYrwbu62XUlGDWiulOXv+vyP/mrUh81sgOt2QMdVZp606piMdJfldrn7JgrEM0/YuABn5UwX9rOFf4/Yo7ZU54/+nLgdNoXUTLNonTZAW+13+m0/CBs6GFW6VQRMnMafquVFjp+o9EEQLXbh6IQYwYSbv+cx8xpD4GT7yFwCnqgc5vvIdjSAw5OVCformuEXCNskSlx6vlbuNHpoI90iR2/1ukAVbQauQu9Wq3RIGnoh2n1JiEuPllZwBAXTpUunKYBADSdBuGmTjM7FMIKoBeqfiNTu6ByE0CXLhRh22aLlisoapQIDJpmvV0/TJsF/msreEjiy4toGVswQRdcleBYUwyE68JRxSogDKT623pt1bdcWziTIORgehS69uUThkbHAUiVUdv8jX5zAACof5EdXjNDAuXOc9vpjMJM253IwvujSpink5qjegHxVC0srReWthWhdRGNL4jVXM0Wmesfa6vWEWtKS1fndQyt6x9CSue3gEmK30Lx2qeAV/tTKEkMoxYem9WwQ6gXtAswYFXRCBkqq6i8vb16vbh6fUv1dnH1dkqwXEjOxISbNm1dARbXhdbStg0QbfPS1nhp69bSmii+OlLnxVW9w2t86f4XjOFxy1hY3ty6G+0v2A00Y23HJF5EFvpgvDuqNE6ITM8dy06WM2lmOJNOFu/UxriC9F23nZGrqT0aRYtV5WKG2KjWFhHavg6auQHkEUPQepcjcGsobeTXrnVdkR2zL6DZH7F2TaKbA+IqGpWGHl18vZhNc9zVBFVBeTcrzUzVHB816QCJU8VKvnKGZ8JsGqKio6vyEsqEmFt4Y8FFBNUMqwZej2ljIl7s1gaz1ePauqeG3SKkF182PCKuiY3oGKR8g8h/J7gAaFEh/hWAeSsFZ9X3PFov48d1nqLXqkSvVYleGwK9drL16rJevaBeOoTfvnBriAzqqE22dozBSoLoOJpDNzGzGWSCVD+kWrRUwbjid8BJXRCdAraHPkN6KP42xsSjNSr1C3pQAcfnh/zZwPPMtTxp0mtEvxD3RiyV38kx/cQa1vhf4BTwDgEhvOu2fR+/aJi/K+HPasWU7YqInZe5TA1kK0iStnmV0sYvPuXFKITm6jnyIKhnxtO0x/OumaFdwgJoC/I0AZXmqYo2qhai66aBfiHfehyczMafGATns2S6guk7dhxdo3cnUCTJbAJxv4VCaCOJ9/ZbTYKHdrVOm1o3JEygQMMmIIA+T1DN4TfGXLmSqSyqiVc+P4gQqmpQ0+VqsWaxttpck7QsoD7bxdKxgOjh+nVWelRYSFVr17VczXwZE3oODkLTr2WhnFh9LB3+ZR4RAiduXxMWC4SmqLB1/X2yIJOobhQTg6FAL2Eo0UtV",
  "UnlqMRd081gXduA3miGdw7BpCrUcv01bWT0JwIM4bd8UiLEQjTa5Uz8JCRW0wRg1rHdbnTZV6eDubtfq4GzCetPgbf1Oo+m3avUXhKEDu5yYGXpwEvpVglD6yLZb4YbrfkjDq/nNZj07rgoG9jknvQ2DkYJyle+VliEeE/JY2uAnF7YjUEMth5wa74LOYUczgWGghY82DgszlST7g6t/PItsDEyPG9f1+/HddaW+5TCD1+STTOcQ37NXjoSJILSvHEUyxb+t4sU0GiNx7ZUtImk4tVHzulkM80H+PiX8VLtu3j+Pd+0MnpTXU/zJYkQJAprAT36t3rYkUn6zAw7FbzXkp0QtHQGyjlHXKa5bUXUfQkFqhS4TupLzAqSGdQkoxvgh6XsrJ8Kog1HIvFbAOnZeFLFqtcLS1guJWzD0ZYYubRFdndmTnKASYga7SpY1b43rTv06qNq7/XPuILT85jWE74eBTwPzm3KSdR8M/4h2Qg90kmWEt3FKtWJOCfg5xyhhAI1RAY0RjgrqEl7LVw4KGw5ahS3jBOpGGHYWcYVAJ5kO18lyFC+yMESV39VMdUMlGFVCs8AJrms5IRN2aNTOH8DaKKeOCuikarl+FWTidRDkMGRQK5xLNUqlgW2nam64hFQbviVZdjmOhuZE6RZoLCHVrNM/Ojh0+4X8nf69qy0xyQrVIV4prLTpX138/pzBZZJ6lsQz33KhwGiy04mFRNogTokltYThBKlAxxcQ6NdwoUCcXwG9W23RBPygXqNLJKxD19Cgs0kLJt+mEfsdpy6E6QzLIHChGsQNCNWUFPzWoTkBAd0gIrfGRDRUIzh21kDkLymtvmSfoMxhDatZ7V2WR275HYsea3boIj3pYHR+5zB9merRcHNMeVCzN1TR1WI0lato2o9sVprWpJrn3YvGVbMHRpczEQWstPHDx4zsApd6QGseOgW4BZKn6yJ6unodFgm1rpv21LK6jAkoYVARtF/pwgVOByRwUH1hbEUg9FxgimguBCVNa6YdUMSNF/UMCm1kUGjN3DnAU4fWh0gi0MnG6tIDWqEXQVYYKimKYXK5MghjgSLbbhEWrW8hjEPojXNoA/z+dStzm7eyVEmOniaYbke29qlaaRzWfSJ4U9ViOzIL6IxWGk7mJUce6+F41o+/TBYAQUXEwqigrk8bDpOTK6yE2ZdDVqQotddwEQ3WbGZFBLolXyG6za8D3PxOaCJsKPbALdXaJ7j4WHFgng6cBKKtQzqhHb/aNihY7HW7Fo4Jb7VweqttGwzotSxpG4YasjNScbpX6JA2NREKfe51Rd4k33ijaGoRoSDegndN+xTbJzJPuAQ5XUHmDIdF4nIa2b39XBfca2olAlal0YwjDT10L7XpyrwAu0ENAJb8dpP1WRXQj9DcN/HPPD+0zqgfnrRSpSuWBEmjFhlCL4DwNNQDwCjrdM1eVEDNsJwEGI0omhNQEBlWj608aO9Q48Knq4XgvsKkUJ3+jFicwlcBrAgwLiBH4nCaNBFrbYl+BWIKxvQgLBCqMAOQkwFBE8QWDxc+eCtGb4ISQ2stuhlbEOK0NJQ0HerVb7Ud/hB9A521GRljiXH14aASeAPOfk7haTmKrmJLfBCAJeHDKLSEMAuoFDDKzETz6bdrYu/abf4wdKF1YOQqrpI2Hqg3cIvXxiEMMvARNYhjdPhDbHqLeAp6pzX26y0/tM9Wne7oBjG0WXHUBHwO2g7yCiFhKxDUxyAImtmh5yrXR4rhZxir6BWzoY3QLoCiDhxSb6IlH2MgeG4cghlupHQM+q3BQAHcTKXmQDyHVayIXeYdhrUCjkSYeTlkoKiy7CJgbWlVUjJjomSKNLnAVpAFdegg+dhWfFS1sUe1fUHnif7HA9owtEYkFe1HtYU7MZLP2uoM1nhn6HmHrWqyB0dIr8PsqkPWGbRVOcHdbL0Yjm2xFRj+vK0RSvOFmAiYa5qMiYZg64MNCOonLCfDqaMfDn+atAt0rO2w",
  "/S7MsyPE1tmtOmxBZLbKzVWyjdKYmnjzXTrHjJoWEo3rSjvLN9QzfEMBh2MSMX6rCihrhO1xi/Flx0KRDWwVQQM/MQgiyCuqWX1pls+XRG0yiYbxlzN2i09Fdk4dcet3iqycJixFqQAOm+LTQp60RXTnNrW9XTLtz37DkmalKaGWioZMDjZYutKAcQ7aC3KWgX4dxyoI+OF18wEd13WlCZxWb1Saftskz+kw0ymuvyDMVLeIhRbM1oJAmbRcxZ8qnFzNJkUEZLUygAQ9noDOwBSUOcGoZv6uECwFGduV4KEKGdBmqOZjAxK2DrO4eiQRoyQCCdALxL5sQIFtbeELbSz+XCbjcc+VMU2PZuPZQkx/TDgTZlE0d80U1qTMM7C5wjArG5UacKUAb0vmMXhIlbO1YlaXs7WiUtG3iysCBoezqSmdD0E1wCSmpeaNaAcZ3jBovmvZdFROHtWZECRXX9T5D+5v3OuNhiV0xdY1XhB9FFrFwH6Nk7qkaGgISX8RLT7Z2gEiOOpOUMCENfO2VW1wGXmLtfp12gOhhP563M+gOroPQWERusJxkKRLQ429IXVUOPuNQy3ngIT9gpEcLh1Bs1AFv8UtiDtP0DGFopUCoWeojWQhKc1Y5REbra3/IBiiK7cOMz3LJpAuQnyAZ2xhRK2ggKQObDNCnCmQsI7dQbXFH2M0UlEtEXrg8Cis3bVMFCY1SYgp5a1jPtryBIrvZl7IxMKzotK2InCkYmorzg8MnI8feaRvqmcCgvLULpTWWnL9mC11VCGMOJqNt2psm6l+2clwyTjiReMLtwkYid/JjaWmxzLkFJ8mYHTovskJwLNigG1yfRbkCt0B7qNWVtUTCKzSkUhFCcMkzcA+E/cok5qGMqnY9ATm7a1K2++AAmhlzHtBYleZjdV22+ixMh+vbdsY3Ke1LL+Xl/WEtqwnC19fNJaMEKNAg0Er21GKBwxb0gLmmLOCj6wwh9iqo5BRtLjiGi+C9gUQTRUYkdgkYDZtrpbb24YHNCM+ctJYbu+IeBeIKnECYCH8Ljuk4uutVaz5o92ZV+aJLcnDHQIb7zoReMxg1DpgzwP60YIxJPVM5EfHNEv1wyoN4ajDdUOuyzcAWsCXamSIee7VsVRNHcskHkSWLXrLZ3qOGQPCdKb23SH2Ajj/pC4YZoMybdoaFxaq+e0xGN4w2wbeDU9AdnWkCMCWmYPl8QO+PLIcSE08JMZU6i+sW66lgLdo1i2edaPI4OoaUlMlnpnEw4jDLmeQOEw4Kw06L5A11K/zZsABc/c069TwlnYWUgUF7/F0bZJPkooJq0V4xNlab4udYba1tmlmCDAUyQMqYm1ce8sBUYcwWhFMNGgPP6BTHSohwyS5yFgwh7aJ9HXLsOcl8HvXiCyj6Z8L8EP1OpTC+6oU3l9XwoeUqB2TyMS8kovKNVyf3Yz8o+U3qwEzV3XiuA0LfOIGWdLbaYNgJiYyaFvK7Bodqmq7BR08/CPyIm0QL4QyW/WjAGw9HUaWbNZaTDwSkIZVyMSqDUjFan6Hab9aA9Zg0HNA28E/Q7/VAvFUazIzCGlBAZUuafQUfDHp2TRZzRaVi9kwa1sftK5zrj4NnzUooC39woctCME6+WdNgoyaD/eOSt6WCA/bkKnV8886TODVtj7rQChW0GgIOpMFifnR8LMWP8tNQ9x21+EDd0eWAmjlcEgYFCGRttiEpoU5Z7OsVb+h7XM68j+BCDqVjjxJ0/hmOY/mtr6pzmKTrGYnI+F90d6u8xY64Al9zaoJOkIhBvuyYusotmittAvs+9ujSqPIFLt9jRfeNZXGCq5U7PCR81GBqdlX6Oqv6RbMbXCBDXhYZAIeFlmAh9oA3LHUCLVWm+6TZthMRYiQYVTr4nNM+KMKg8ZqYMuoqoTnwR347Rrkce1Wai8D6wf4OEEe2uIKphyqzXxFtfk5u3Y5M4c/bsJfYeRuGHc2nPaoUVAahC9yZrxc3nyhLH7m0cWVkEKZ",
  "9zvOsa37rI5bFUt6AhLGUmwyq1UbV1oZj4gqFTnmqzXHNGAUlEgrf1fjanuXRe0TQsUOW41ViaSCPZQlZsFFQqRu1c95Qk5aLMcNWw7E3kqtMY/Y/znDHdWU1KX5oNTFxkEt9SL0OF/yZvvxch7rPS0fCsJHvGit7ZHQ1IdKYx8uWftXFf9f0JUopCLNOl0frXpTfqXPNu5Mv16jk0P0Fp2ehvgVwAcINmb0rw38DwuCZiMU3/hpFLCDLz40DdrkRpvtEbaveUGHusEKTr/RYFkGexfhOz7rRyH8esBWVPkm9etNIV10lFTVnUfTeFwZx5crEefR/Z22M50CExeIdyBRFdbTCpiQoXecmKIo3Ih1CC5oVkQQE0mFj9STlNi2eoc/WLEJD9mW6dfVxvVNSIzKcZM3LDZH6ulqY9VIW6/AYvWpMp/Bptn2M/ahyfTZjTMcw+6rAk1DTu5UKzCwpeu70O8BmoPC2mGB7wt4VRBYIZ1duulB1fodLc7twC6D2F26C9vNChS9BBk1FrbxN2IBau0LaDCFqpg1hy3WGtRPWOWa7y0QrrB+rcYv0pc6FNAh6yU7bZYf0xNwcxUheQpZY1njby+CLB5hYTa1Rk1cUFvcJN5iy42AjR/aYAGFQQyQDX2FN11Ye9cq4KRqFwFMPPiDNeJ11h85UNTWsMM1iMbwj41xqJr44N1HXSptOPiBl1EZ8q+GNlahC/8iGWdU80QYw9U2MFXzRAWzdqBDdDV1DO09FC1161IFtME2CMpAIpDDzJ0KQSkUN7VGjWtZ1ypIzU7rc15lxT6PcrQZto6JRqJiw2vLLI8QDw59h/nTjtZi0hloigVjX1/xIZ6Ass/X57VFuAGDT66zvmJUsyxKhFCS1rwuP+WkmLIIDK9ogCp8qU/a7HLhd4IIqCIVvDaJ4w6BLMOWpVAKxLv5PtCBbw5QLYnEd/Oc5yrxFwVyWzrstiUOA2urwxLXtmUORcMglqMOGwlbM2ICjNB8mI0yFctkgGy0YtkKBcLSFIJ5S1vipB1XK3WThBZ8rukIrHF8Mq3MLi/dh2cO9w86pw90Sixm3maAecWcCQzt6nXwR6ylFEvPx9EnqWwzFR0wTgnZMgWKOTihqOrrYZbPJ2o8v+HtnOUqNHXvCpiL9rXhXQsHYShLjYJK/V37Z9378sHAFWZADHplES+JDomkk4JB/tZGefuiAJdt8ICZdC1vR0IcQAWYRBF2C1pFm4GDf16W26R1y7CbQTNjSdZ4yPW16XQMI1WpIKxm/Nebtoi9KUTs9VTEHha7aNBM1p8/jzMKbjgeEJLtWDKRJtj8Vt2wFAvYkACRkvDZcAwzLFTEKxD/wROMPglZsxZffCo7s5pQyHf8Jg6w2SebLRb0ydxZrs/ASfus3NtppSa+EwZtsu16M7AijjTb+WmKLiuZaXKXFaPLytZ5ik5P6sKlo2npc4t6rDpFPQaVtMf7O5RzVOhsEQ2SWWWFxCy2OSm0eHQLH0HkCjIDklUmLIKsXObHFj9pRU2Ib/lD7nXbaRVJrcJ7DAYgQQMB075gLOhzGIIg4KbqeT0CC+s6EfzqHf5Q0BPQZVrEf+bY1Ukb1xotHSzYFGZ0FyLHZeXiJuOvSveQENywDWoFF22rIT5UTA/esBb8cJx2EZJp5CUnrE5KG66wdMhuuNJkqyE0nLdnYx+0F7VriYMW8TyOVpbIE4RdHcrEQs8+2BHYYTByIYFgkFPh9yv1gtET7rQx+Qt5ayzW44z5NOt56UADOAGa5omHdxLbHdkPKxy15oRmT2ekxVDNQG0eojG9VZFvWk/53Z9z1m0spWC7rJwmIWAhZNGjtjSdKHgJbL4Q+SojqGV0nUWfEAOaepC63xwTyYt4OqYahBmLd8EDxjxZieXnAiMq2tqWbY/0op0xR2oVeGzUMySD1CYu4W2fsTUIYA3XhmwFbE7LZ1/CTsgBPoIlKOYaJNqw5f85bxz51S/DkgvXXZ4AKPY3GYUX",
  "WCpq32lV2GaIPR5aKhAFHXqa3bSyjBH0K3PqWznhcFjgjpLzTg0LDkorK4fO3+utAv20Vn484BiVERSATYX+QHoyi8llhE6BbCUoCr4GA66QDrQPlq+mWskYKdNZqoFWtINw0S3YgaimGrItZoXAmdiwJv6pC6IJCQ590C0pwr6kL/N7aGAsHBF8y9IedG+YWmDZioA2HEToGmohDFWHXR07Nb0CK3j9LDPBrkLeCGLmM9Joq9eKkBeOIVbyQ5s8g91rQJOptm3r4Jp4IQz9msleKPveMb3kW864zPBd+40g22+deyDezmSLdTPZDlTX2UEFLFHNTkBKQt+FWT8ia0WE9D2zEUL26rN7TiPbDcabHVVFjhdRd+yp8Hrl1zEQAt46dd3I9lyXE+zYa6ta4l6yO1JRvdidiD3MzkMKl7Pqls+P9VJcjpCILI3sYGn54UrDBlKsuWpBqU4snGUHhkBC1eCopVSJCFKIDxhvWJQ/Y7c6WxhDshoyrUBMM2Q6gbIJxjY3YCmAI4ubsc2m4JBXOJnAV58fjjOxHM3mc8QM6kfDbNQgQulN0ztf6nIy0PQOZpeVet4/sTkqDoFj0BhtHcZOj+NCOgmY8m2xK2Fg2huZ29YpqmA6vIL0rjZGUNk02YOjbimksKLtEdFptuV6h029YQnWxM7Way9gtiBxUDKcRqv1IrbFtQ4kagSW7NTfbB8aiJStrv3GtRkHTgQjC+1gZxccHawOoOp0QDZ1WLJrmiDjEryowwuOAaZFlQMovGEv26q2K1BCRFlWroaPsJ2nHXEHK+HvcpwM4sWyMpotks8zYrxZ7Z4zjVKWmTLWUX2LpWft3lq6sfABA4m21drWaro9aYgaSkudcJvjdu2hehk71LDYMkMOr52xD6o/FCiqbVs6LCcE+kqEaakc6jmVXiOj0isy8LNiDVHz82hxlfFZRoC0FoOlIXOSvp3VJmFY4gRrfAraVsAAQvWdZnjSZhq7U2sab4sm2whqgrdEC1awgU6zhgAI3AMqmqbaDdlia8zv8cEMrJ7xfv2EK4omLAFiHdPB51gM2sl2XxHd55y9qiCY81oI4vPq+UiQret8FNugrbil5XwxW68s+xv266wWGL5WLxrC5tZv00rViZAuiL6DJWFvJuhf4CbEhregp0AF+5AjNHz4OrRFdBlE5oR/FtONNXZqgvcTqzDrQjnmt3OMBqETp6nNdVga66DXToUjzdTgWlXnRuuSnOFOQHRU6vwdRibsXgzFjBJOLH9dRwsjLNLv0KUV3F9IjpCNuhEC7REupF2nhalpsGuwS0wNMvpmC04zAQcrxacOc8H+pUFzTIi+Scx6o5lpJOzQ5Krs+NaqcaAMkCbZlmipWKTbbsECqc3mbnWrJaJfWggQAueXJpxu6EYSDbGTT5hCdAcOZCdNRCwEdV4Ncu1U0A51A1uooNYpaAXDwYXU6hD7HUDK0sotD82MzkZVTJ3IsVajkW+Jl4h1tcq+YbmKV6PZ8mI2z1kBFBySorK8e3LdsLKBb6XBuEkP6ILwPY3MS9fKT8wgFIA8DQtJzTOukourTxVYariZkI21F42sbcuD9FBRKM1acRyKb7xVlJHHy1DI9GniRVB/tr2TGE1rqxvUuE2UAAzj6BPilBCt1sNmGkIYxDJCgVbwUVCFJTIFVHLrS9xKRPa03xnCrPmouMy0k5wYapmJ1sbW5Xn/CKgO6dSwK1J1BN2k7YQOwMcBJZRB15SpiWJCPsxrA7LxV0JLvcUqHlb2nAjrSjqsDn/o+Mg0HGVytVpEy1EmkGcxSd1hIv1CUJOhcCW/qAR8VGT8rNxpab6rX7DgSNqMEZ4XdLAp8tjutxNICqf1kN+OVZFnFU85QqncoQIXsRYCVkspHFMiVWFh0tpuyw+xpvgIarqjJJoOx3ElGse20zFbGcKlokJksnmcCNjbYB8BEcbRqzN5nNnHvBOqiG9/fxi81WI2H32ymazOi7pFqqvg0M2iwKpB",
  "pip7EL/IgYQ0NiwKLkTsz7ugdcGhhqFu8BH4qQOaKQSD2m5wdH3EjUfwujqvaoEnjdWOaEa3Ao2DaiZQ7QRFDbVhOnjdymJ7ZXuwnv/B4ZxoEOxrCBuw9gNmyDU7AMp6aQvAgw6LZUMjhgvRJC865m+nfr1d3ifMfRUXjuZT38Ot0e0beao1DLRbAB3opuKn0eAyG364YMDNBwfcyY03Y6eTaRUWFO1Wnu8HpjP0E/C0asnF5Tx/WYk07LbCEEix3rYNRVogeepw0bPNMkGzsLlYyO7zVaW22hbYzmSrLMckGpHIHbCV8LQImFbGANdyBBYuOC8a+ehUQFedF7LDm2g8jlcZCGu9q2fE/g3bumEUZCOd180IVKJOzh81tBvNx2EroHEa2UYk5N4QQmdhtMlHwMe6lgm+UR/LKFWW1hmxBmogYfFh2LW1IPLFBzjQDhRynYCpUSZGdTTy2hgPuIqRXgHvVcTLNZ+j2bUUtfpbJi4HXsoZ5zVVBEfxzudonom3VDeFey02QKyNO5DRE66zY/0RT9ccC3UIgu4dGpPn8MOmXQmiQnBTlY7PFjehnQyjiWQYY7RVybaFOBpiihvvM/K0IIdsteF27ai0HsqJF/iw/v676vf01GLOPJUj6xD5sqx4v/pRG4/MW1w/afBLMpCzKm4c1za6MzvKsyfG+L1+LEzNVPl3dgm6ODxCFxk3F90/J/nKhCz1ZJYwemImrlHvHB/jHcu4XTdXx6M0PJ0qb/I0Gbuqss7336HMdA8V69zppOssNRZp+wG3z+GS0sIwLRQxlLw0JRG3QveDKqrz4FOCV634kbHiKiBj+rCePpR5cdLeeXnhyPZ/E/duy21ba4Pg/X4KGHFkIAIhkjqaMsmRJTtxLDvatpP8O4p2BIoQCRMEGAKUrE2xqm/mn4up6b7b0zXVF/0AfTU1NdVV0zUPkxfoV5jvsE4AQUlO8k/vHYvAwsLCOnzrO63vIEo2DwgQTAsc1dAWVdaJK9SU1lW5yLGhZm5LzpwqekGTSfECxLI393CYQlGlG23IxTDKmoW1MxdpU0xuHAwkBGzCvQpnodp4zoOQ0frFsh3U1RSVuEj5fMWT3fqRXnCpHlZQ8uIpTSbZ4+jt0VgYH2OOX4F7g8FKeG6rdxq7XJ5oQN6mqhSCVE/QXmGFCjO0XafFMAwkaACN58+XS6l6g6ujRYKa5QYtNYWQ0n2jdjH7jQailwSnJAaqwhf0LgXf0BNEAC0i5erXCUaIQ9CQSjWl26VaTWqTCal6/elzPcEVqm1R7YB3Xjl4jNo1Td1IMXib6iWNe4wpNeWHn+p3tAebmjsCBnQwUh/Z3mMEZiIozlzIEQpk4c4WFWIvNS5YKtp8QSMyMkLIaW4cybrFQR4ZgzQVIuobNL3hjVFiAK9RvsNoQzpty/Z3t432jUN6NVbComhuoRoCKFGvMKOhp/eFsSRRPNYrccjTqCNy637tMoDpqMcSPexpGmUGKldQXecBGR7x6lFTPpLYoQH3wDKoDu3xvjdt6hVWp22l1f6q1YM9PTphiyhRjKYp6F2tUSkDlPITV1NorFHhGFN27+WugYEEwiT0wYvIkSn0ZxiJk2AmerS9qaeNYsurXfqCBy7cGnQbjEwMmzW1qJuEUYph4dRM02s6RovqKH/GnL+njF4oLY/ecoSHUF/MHX++XS/c7xC7ZN7vFO53tw71QD/p0RzJiZdUjICZka/IQib5gR1zA2gg2jwykJQMw6I/sMPTSI5WCmHtHvBolPJVj/0lE8tycFSFy5nMxzO91i9pupTfot5Le/xp8nLS255AzcxFpygWdaqYkEx2a7Mp0Y6IA6fQ2cvqB5s88PJ8bDKjSV7tqg0gCAaUGwfaivnADUXgjlPdrCOl1gjWdLYVb+wy/jSyMMj529yufrB1SAMhUzlVGTgM1TGK16TnnNE95flg+Nh+vkMLE9xo3EEwj2EoNThs8vCFD7sub1aWb9ePmHM0ce1TYjvU",
  "LGy+eL6Kz+OJe0jN7ea2YLrGGrA3GcHReZhaLObciuf9CnhfCClCJPDRG2qTORwdzl1+96XB714ZBGvzcIdlFdS5iS38dJtBX/PuW7tL0LT5dMcg3fRk4U2CNqbGbNu22+58m58GZ93zZ9nVwLpAjrJtRxep9XgeLmzrKgqvn6ef2jbJzlvwn1SOJ7guFhCfdBSWVeVcWpOaCYx9IIpQQwV4sG0z2jOLMUetKg+AI60No34/hDIgcKHdeTynni6ebUBPO+ct2/YGaXvj7z9nXzmYi3syf/GJEtX2fzmJLvIUMO9kGF0sbk9/+4//82//8V9/+0///rd//X9++z/+82///L/PXPHGOP0Y/fIm7UeXUThd3P73//ofbn/7d//byrbcr1z43MbMu0wwL/0/sEO3t/ijs3RDG5waWzxZt8X8wz0lC34MQ/IBkwK8eRYysiC0Bp4VJZNZjvmC4/ACfv3roNab9XpxCNfxxLMATuGK/172iAOGqzwNMvwFag4CEFTze0F/gHUuIiCemIHYByyY4bf80ZXtDVMWqLefo1Dal7v10LxBuWUqb7aQRsqbJt0svFGK418CGkwwU1MXj+fDFFfszwGj5p8GRMX8Ogqi9lVW5EvMZD4XyXz76cVsDJ3yYb8GefhhGoY/BvEonMIWepv2w5eUb9l//813P/7y4cW/fPDmwQXQjByftaJ2J4K17oc/BPEsFLnSu8ZrL18df3jx7peDw8MXJx9ayw/ev351snD9BFYbHzruQvXyhvPbzqNLJ/B/+SX6B6azJy/PLHceJ67LA9jnh+1H9X2Z5ZnGtw/vPYpkJbihrXT63//b/7p+9nO24efYjNF5F1OLjzEPcpg5tt/LAaJ6szwHrOlCJ3TFtjlitS3Mxr+ixPZe5AMjCTOLA/OjBLMEPw8v02nolOb8HUinMHRxdwjSDkzHLIhfToMBVnMmgcOY0IVWZQ76hRrTb//lf/ntv/wrfLj7ucPiGYvby4t4Wj9rt9vEewFvtf+w8auO/FvMQNyVvCxsZZE+ojghMgG22UEaujNIGR5yCQ8ikXf7MnHy08YZP00UtKwYLWd2z2Fu/DhMBvnQ3ZcJv0Ocrc2+jZRmEiQKa0AR7ErofuLiRoRHgNtF5XhQUd2C0uU38Naz4xCHvP/nTWuG06e33GNCDPdtOB5y2A58bI5ahS8y2NA8hvjir7NwevOesH06dWxAQUADxgNbNmNV7NvECV29n71obQ16EiVJOP3mw5vjNkxC5HrYJ5is4yjL/aDfd3DSasjPuybyoJGUenEQx7AFkuCqNgAUOrEioBl4BwQQCQpgTaIrv9bEJZCXsDZOiSQFmbzKe/TcdlUW9LDdURnmV6PTsBKdul4us9Ij2Ck8uO9unP72z//3t3/+19/++X/99s//9ts//88ztbsFHaH1N3d6zrnjCxWWEtfnOkv954JLUrXzkUFZ6irxEQPPib0UeLBzYLdGqZO6i3PXQBkWYQl3PzHhWTw+HEZx38k82AQLY12vV65rwLgt8FHZhtJUaYEAMEOCrFDCsbg1IfCzV28fxC3AOMj4VK3hiqUSmwXAG5FVYbHytTWY0e5v//q/www+FiueF1bZvG3n1UuiGiA8nP+plKiYKYesH6IYMXFOY38f9eDBAHajsW4fYd3U7LrzR8sreHur+tJL+zfGJr9A9R/02gFuCrmvBBbNdm9vnVXb2wosH+rhZgbhw89A+LE6WIS7N4pD/IvXBClYBZ4inm2BIE7nAgB6iBom8DUDih6niHyWP/kFqlA9+mRSAyBcBXi9IuD1TMA79X0/9OnLuEjZmX8ZJQD/7U5GC/zhZoJEY3NtLVsCoxKrI6ngvFrN29xtoGD1acXZTbPxYov0CKXAGqwV2ayTmJUgj5xUcA37+WlytrZW2sW/A8iwHaLti+o5B4AeoAor6FvDRnHCgW8MPaau7oqXB0KWIAQ/rF59OiuAR/3oqupJCyQcxw+nUyQ9rgA1aGu4",
  "CddZSFBfy6Oc5Js86GWC64K7Adzquywc6BtCYf44BTlWtoX0aDC0eigWoUoQuhQHsJp4n07HpMZjASkLpsBJdKgqSEdZHk7oeja2QP76gswWcO3wDhbogkGfPhKOJ/kNfD4aVMxlaPCPZsUu8jt0uBHiTBPJ9QhBuwtEiy/z9qOGAMcPadsBQjDnsnx6MweMoPDB4oK4tIApUxqHIB1OE8eWm90LgArsJ+G19WbGmozvejCaK8DLolXABth03ZuGsN5ZfpBEY6oIQDUOnQ8poiM/5bc0QMqLF3GIP96c1hixTgvayma9HCgAXC4ko/c+bZ/ORy2bVtb2aCVa9rez/iy28tkgyEACjZK8ZX+YxVFmZYAIR4B91qyPIeAzzxpHmW8dhRngM2uSwhJNrdfBxwjW7dvZGM9rxi0QPIGz4v0uvrPw8Juo3szVNz/ALhoEsTWexUG09F4fdpYNpISe3tKbt7l4g/p5mw/EuxsRE5kAUOc4dPlbfdhZtLDyc0eqQIxPNAYjC8ZWL8iDjGT77I7OyEZv+7PwFphGaCAvfX1t7dFGcDELkspeTaZROo3yG9WrEy7AaadvnuIk5aQyYkWDfQb07iKeAUp1uEPwiQ1qp/IL8nXR/ntxWxqQqAUt/Z0vH1c21kt7qV6w53hXBJJ3AB6w9G2rQWZP1s+fnu9a78M+zC0UNvn+dTqexOEog5LN5Z7wKKEn9LHKbrBWW/YCD1CtDWsUAuwF+HnZmaMQqGxsTUJgdz4GqFmZjWZT/J2GlyGwDxnwy7BR4f/JUj+m0cXwFzq1hK7otm/pvPYWZn80jSZZdCvehxL8WGV3masQ3T2GG+htHIwn0VR999SeTZFc8Snz8hIvzrzrpL3xd2c2HcC2vh1Gg+HtOOxHs/FtnF7foqZ9ANuCZvoWDSSC4S0QQSy/7UVBFriwolph8pFUEcCne0CpzyT/DGwfYKT3YY5SSSK5eH7WR077fSqrzkBYuiTe0Zm0O49yfxhkzkSCfN8fOxPXZNQn+HrfH+HU0nx0Z62ZED/rXgMkd5Z9RBPEhV6158BETDyYhwuYbIrBYduLfdGM2jvAQE78lJ5nt7cwHD9LAUWO253rhJdjzK0iq3kla7bVO3IgFS/ANLAEMu+Hl60rsYjmONbWZkJ07jS63Ht4zgSNwLDv4483wreAgVxIUUXNX1/NX1/O3zAU92J/88UjhT5dL25nxvuhBhjRhuulhRqPKqoILcM8y/utxLsYAleUtEC+yYdovZcuNLP7gcFlviBwIQFPAELx5Uy+HC/aBGKRl2NPnL438ybeFZC2v8J1eMpdOPPmPKEznqqJdwliR+tK04nbW7qhDQ/8dMXuxLSfYR7BrCtsLDehGCdR0Gga9s2GF3L054/nCbADE5wkIOA+rLMn108sHSyc6/qoqXRA9lj8xaL/PZ5n+j0E1H4ZUD050RXvxgJouufPGHNkUmOCQjkaPmUWTobdeZbNxuNgetN5ncbpGBBHlCQ3geWkgH1SEFpcRqq6SdSxiFeeAa8n28WhoOr1Jg7hI8F0ECWtnckntN+qTz7ZonnAGRF8AnD4mpUH414whMt+ZL0l9bdvPQdeZggFozRLkRMAFD9rYsQUIgMWLEUwgb/TLBoDB+o/24AeFLpBLN5gGpEWKZYzWAkVfLsw50+0tyHmjE4VFueLILtJLiwFrm9SyXmhVucXB2g7jkT0UXTYXp9KNO29c5quN7+O+oI1QuwDoNueA4RNg9bpGQoH83E47iFwwy0xfKdQxUvO2sF1EOXWyTQFXigEZjp2Tj845/3exuP5W0TgaT991XcX3QxYznHQbpy7Hj6PriJcwQyqBf4ovFlsANkf4fycgyhB/CPygo7uBOzqIYiroh+2txluF2saPXTdM8mFjt15aCidfoSCooIxA8GHOyfwCghqgAzHJaYNd3LgwypGgyQMYbyT29uq2pMwBfqOdJPryv0okWqXfu98V9Tx+m0TO1d8gtsEzAii",
  "7Kz92B+HPp0XT7HWa8AZpaITeIeKUHjwYQ1ehzdQTgvgTdrO2Ot5Q1TwFGCWxBSxHQk2AXanTg/hkW/N2myFZ02iCzTqo352cInF4hDIX+IXxKt0jmTRyPhdVP1ZaDxXm0za9uP5CBYMz2RIPUL3lyC2APxD6UbHwq5cCn7DKihfLwFXwOqOA+w4V4vDqzBWaljZ/XO9xW5vn6xu43kYo+zVDyxkltM8sBiKRXNPxP58PB/DnKbdAayaFwAJFUN3cbc+nhPSKyEmeGco3qY9LS73TcA9f4abw0QkthX1ATov7Y5ArM/SWD4HwkQSY4ZrFnVIooHxRnT3Pgomgbp7DTeJulMsOKBAZobVI+I1+W4jjdVHq9GbeIrY/q9EIOIlAmHbEtcVJS5FsUBmI5IIv39ICltoLeU5QgqDUSygxj73nnApb/QnilBh59PuxEk9+yiiziHKJ7utvyFP348mURwNrTFynBPoER6TXkajIIugcwSkHpCseGYdQAWrF2UB1h1E02hsRcllCm1ZPw6DPDuYTODJNBwFvk1wYvQA2I9lNKC5IcQCskTiDw94ldwnzEksodlc//Np70mYIMTPYMgfAd33DDqpCbGmu/gN3ObQ2YlAe574sV/B1PTgXUGNgJSidILT2gthk8AsWumU5haKgPoCrc8ACK0bnm/6LExRkSia5FBCJe2gVSAaEKWEcQa1bBJHsAELVYIaYYxZ98kzVuUI/CQO2mQ91A0ypsovszDvmHbH1gFQGAs/BiA7VYiCW+g8YVQQAflK3hPpefCnQEyAJeqwRYUlSPsIuZdi6xW8R1CbwkAf9hnSEnaew2Ws2pWv6soW/KuBJILLbgNaQa6HV1a/JHkW+osTAniNCe9V+8KxvwD85e6fhM6VR2TI9aDw1BjqmQ2cM4guVcV+Clw9UBpSRh2Hit3w8P5NgKor1+tNnSujVVqrpUZ1abFN4KW8DBgds0EQopJs1htHeZtZLwD0+RhtHa5A5jwKL4NZnDtSxdTDUfJk+OZ0waf2Xzs971HdJX6KBQoic1lr6F32W5eL9rsA5iVz9/shEPHQGp7GzBqcicavQSrZfyMHMZmctYiGou3Xldb8fYT+XQVT61AwPs716WH7o4/vwKh9eO32FsvOULJxWeT76FNXXKUqG7TnhHBaVz798nNvAowQ9lcyRlnr+jQ9Q6zjMTZqfdf7GF7k/iVwiC+SHGhI5oiiUNxeuxK/Oacfz2CmPxJL4y68Y8Fe/iPBefCG3oC048dra48GihfL5Ont/MY5/yDxCiFZwK8nrw4B6x0vxB60SGW+CVxoDMxkP8iGgC5/dVyPP/TSKXGHR6QVeAlwewTTtX/ko3Er8G02r5Ttffv+u7d+BgMBvH554wxMwf/0o3d4BqL/pRqq6370SX2X/RjlQ4dUHi0bQFE1DK/IKT8Ro1/NL2fnHrC9+TDtt+yT795/sD3cYa0jWLUbYPzFXLAoI8QVGDyM+MQHoomEtCsmb20NXmAOBxZiOOshtg9Gs0QIP5aTR/1gxESsr6ih2wJRQjUmsLJnwRfsQRr37Tummcd4AGzrL78El/DRD9DifuGODuK8g7W1A+cEll5w9LTQQ184o3h2OJ1C47SXGu7CENxp94YkhovtJQR0LbKTpB4aqoL+MjGNDEoKIgKe7WQe/EnOTBXDqc3YHi0Kp2kczyamJksoM1CIAImsSBxWCmZA3vZTkwV8PP/esV/K9wCO0KWnZT3rMYOHbTSeNq0CsyILhYZ3Q2p+Zblm+EQBK0nlHas55Q1pG8UN6vIAzXd86xANEgFciAxpwZloNm6LBFXJyAblqPeLrVmSz0ZyPwJN9y0t3QshGrlsELx7wQC5jGdRUf5/thHBZ5/P8pmgfVBxOutar+NohLNRIosdXysfKmSV/JI9lkyR/B75xJBG+pKNBCzjmKCypHLq2hI5I4EWskv/YbKLgJ/PEF3oZWs8y+F7nQ+0d3FSi2vkl2SXP8IwLbMH",
  "BZaleSfPch+7YjbKUk8vuBjZndcgWwVx9FAeRbxLng6CX6nkVM7LXEgTeIN0Nb+RE4PxheiVrpeLYvqgLma2AcBs/hpWVhgMfCA3HcUP3If6SVViYP/vAfnjSXtLaEyAK/AFZLOxpmYNYCAI5rN2Zyap/ML1bgzUIvZmP2JNlqYbwNcILDxDLDxbxsJL4yGcXNZRBYbJYhHlO4CwXWWBk7dhTylCz/sK+57haYXUKZAiJW53YlYMgPSduYqleJ6mcQiEig3GBLW7vX0Udv1pel02IPsxB2oA5R5RHoGI9xNmedoR/97eigKMhvghGofpLCcdVJY7CQheooPOnPThGYs+1DW4YbHwOoDLa0AUgAmQp9zcrgO7Q6o7wXh8nbdPDUNpZTS9Z1w/XdhnXpzzWSy/FqCKOiSmBRiW0ME/fpJeO+56c7sZbjN3Qiq+dn0/etZo7kfr68UzEP3i9x8OYT5gGeHiJczI38JgCkRcFr1JE2Bi3FqEZxj7AXOOOWyKV++/e08skeOqY45dYOikrdjC+ylHk1z1tWDdrtUbH+r1Fv33E2yWPD1Gv60Qn4vG7Khfe3VkA9Tjh9H3JxnY3g10qmUnMxCg0QkM1eE/YSAvG3oIs+u9Dtunp3Z6BeIlGU2AODuYTYHEfYCSEUjsZPRCpupn3qk9IU8yZBuPeBdAtV4QoWmMdJDDakB9L/HN9/hrNkVuK1gD+hiRQf5JgBY0UAd1BD9CPTRQNp1isfY0+EgeM6LyO7y1joMJGeKXfGt/T/2rNAa6G5KDxA/y2ux32QPv7MxLaZHOEe/0YUYXglURB8NYnCYI/+9giYBlwj3TPZcaefPh4kug6zj6axz9OYu/gU8YKUoy8yVZtgDxfxoBxYcRsaJ7v4RETgqK7gBh0rHHSAlR/Dqt4/GeKAV8huU2QIcsyqmAICJpD9T+OaYd8P274/fktnESTINx5szHrRBZvqg7RwOSaNGaL/A+R0YR2+jOc1k2WJgSwJF3AhIA8ozHZ+7J7e2xz7Kcc+Tuw9qTUQMedw3b9hcbaBAqPOe69voxbAG5ixb7nxy3oA00SKUynmGy3Hk2bHSUHwZAxiRFZdkBuo5EAaoh4PmzCRAw9TXU6PCe6OOkf0ito9RCuwlcaygfKooAxICWhNQz6IjrwzYZAsMJMJjmKVppIIDkETBxIwBNeLE3GwX7ViA/b/WASU5YL4ZHuLMxMqrld6V1QwNYlElRi4AjRzoe9z4hc/TO2XSVxlSdL0rqaU7puI1uIo/nUddeg+ptez0iwEKufkl5Dpy6VpUz0u5zCaz3kaTJJOjO2nMoaxHJAOzRQuRhe4QgWowfQByXW66ld5/tjdJ02o8SdLdp2a/1DXq9tDMkREr1ByD6aHaag2g9YD02dBPvXe+qfb+IPWOy6ZwOvGOUsPG3W/zAUbtzpFo+dgWlbIlKfIdGXGPdMSC70K2BIrup6/Xar0P9Ke/oTJOmE3gR1mXaz04HZ0LKtk6K6vDgms2YHs8HuAwSaXfRyy8hvhn1kpUW2UeaOy42iFxRkWEt8MaoHBCQ1SNe+0Sw5Cg53PEWVhQHCo/nJz5vkLU1eQWYQTzv2ozdULSTT91qHZ3i+NPcOQGhgN6jbp342UU6DalTZF1S2BLVXG82ltq8cJqztAJCNDC+cEt66rzE/BKe1SKFN2xPDPAbcBc6dU3TN0GMBwYXd2IBO1XIETnwYSClWXGvBj/GAQFLWqpar5al01yscuc54gq5rGwdo1Y+mdgCD4xJdgOkT5A3QPGNrRu0oDYgAQ2BKuwKMxshiMGrP+U4Mc82+CVTqkKQospK5HpYvw+D0WzygJ4jyi52FZeHUe4oHc8SlMxVx6RmvXKEsLikQOWB4iUMNioPVvA0CL4DBeefN+6VUiYaBQBSCADimejQDXyXVtHqoao/1ofmAR7joLYJyU6ELuMgxEf2QvICGdC/PIjhBzVdkvkoP2TGRLAkYr5LfRXH/ugV22rAhJcq",
  "PZ6fIr63T0yFjUEPXK2cL20wUnGJlbwO7M73gpiNQmswnU2sHw+KSnnjkzGa/vJkna8ScmG/JAlPK1ykwPeEwBe8Js0mzujAOHCCWeYHxhmUIrmIakQ/Vh6SPJ47WowgMtEOfRL2Hbtm8856O0OBy/WOKsQExPZ1ELtYMqBnrndSKYjsfrW5A5KIdwAYcpWsgBvV+9g+6B7VTgptturSdsXELoBVAICitL+SPJRC4FQSiwHQNdQ5dE6ordCaIhi3rAaD7CZM0tHCInxxH304QQPAvuSMeLWIt0rSeJnHsU5gcYMRf8+aoKKGuF80vBsNQSBnnsmRb2A/PGsyG81iq7mJGQZ/fPXc3Qc2bkxndVWMlfqaeA/TzdXxPd8kJY/nB93yzF4A6OU2k8ePsDD1rv0N9i5KAOw+8jzQXKrHExrOI3IuJyZ+EOHJ5+zjzOJHttZkMeEpKq/IK9Tq1QbTMIQd8BL3SUlVdb5wnYI5kt4iRY6CDL/pby0d2R3FBhMOzNjYCUhtNusHw6p5cx7PnzsCQo2v+EGu4bVRJ4Nkg4qqjo2XpnMcWuRFXYRUNAwPrqTpw1CYPkjlIptcBMqK5E7ohY9KUt09P0kzRPh4At2yvsBHwLuPFtBJPpQmlT8syk1AbIXNHIbZhE1wa68XOMGWLbC4wLwjefJnCnogdeC3iwKDvbiDhAjsLj6+MOxoiScaI6819pEt7M9CKTYWsPwFeuO2roKpU6tNw75rd4w3FlYcXkPvpLGccsizSwBZtZJD4+TcEL5ShBn8ymnDq3vNM0mhh8DlLlWFAfVrQJ7XG4siS4rlS8uPTZQhQJcBEJjziC2wyzxU/RpQ+FlpSMzdGm2qjbuSw6XKismlO8nnGjfA6uqKJrdr1HHNKS6Nm9aajGCwvuBzqS+S1eWbZX4Z3yZusrhqlbPOvg53zf9yS0vGd4iojLe4zSX7IN4IsJIzBfuE0xmL44kHt/ZEA1evCCoFl5OVSItEWT3dTt+QyQT/597eztEjm2zObHuF3AFSkrRK7C2qYP8RrLgQKaHhDLoA5BZ4SbdyT5R6LxRoQJ20JcTSSvZVD0qiq/5UQYI9fxYY7xJCtYbT8LKsR2Ghn+R9kgLugfhjtTcYVHuitBdm+Z3bhgRJrlaBu8QTQ4um9mZQCWYGl7Z6YpFNIVuolac3Quoqib/hQDKYdOp1esp6MPt9OJ4FpC00FBNQbmomCirSZU3oal2jfXamj/kHuIRX+FNeVcELs1WGlNxEx1mAy7s2nkddhUIfQKf7y8dn+OCqgAUlC7w03VpeKMwSxW2RR4DLstuvtkVGZUMKS9a2D4m9C8YBUsbmjr3RKbd+l8T4/XSWjx4gMWZLEqNAn8Rx5ijaozeEEupKlYVSuvPBoNL3voRgC6+Yyl98qYf2WaNVLwlFrt35Rulx739J0Gm7c1yg01UvlgXU1Xsg6MVh7Rp4a5g6ulFPUBuBK5Cj9hR+pnjZ+eLZBvzFq7ewmurmhEiRuClMhi7Vs2qUTWM88sxVyXGJBxHFep5U0WsQxqIsR2cdVXaI81qLSIxu7mzVnwIbzw83sP8bciyo9hIwg3wbUjYqw1+chPKEFY0BYWIwnJJhBQjgHWjLv2oze8aEkhUDmocB8Fp7k09WE63s1U4gWG2jZqun3agUaP386YhFfOyBj2iUmVJHOFg1Cp5VZb+qTddaZ52ZaIAYUqE4C6cVXCpOZKPJ77wJ8qEf9JDsiJdjYPTLbxubgNf2zjaI51xqo8iJsrUEc+Oy9eIwxH7SzZBodSGhwVmvqPxBD52sLhlkLIIZt6r9dJZXfgDKS9Un0xSks6xUW5RaGDEwSMQHt629+pfwei9NZpk10jAtsIJjtqseG90mo1m23ZKt0dfIeNQrdIuOxcoj3ra261+6PtuHADkEqY5tUMZhHA1hFYCMXqChCZFsIZ2THar/rDfVYCsNqoRUb/B00AW9n3udGjmpUAfYV6Ql6oml3cBTERQgLRMP",
  "t9HQ5ZDgGPgR6yBHOxe5ZspuxyG+EmqqkgP0sKS69MV+hPy2L3rbA+SOdkJkRBNCzZhkNeM0CN6jJvEsnW1/qHHsBD1kwy85at96jh+BKnhEWmyGvuzxLLLxLk8zm/SiY0wINLg4p1VDBsilvYVrrg+GApgo0UFpPTxDSxKAjo9BP1LbhsTV67CXRXnoL/nMiCOiS/PQfNBmLfavtssGEXT4fB1OD4MM1VjH4nkmn3tHWjN+0u48Gtze8qlB8UWtThy4UlmA/nnT3HFOvAP0WjmmYw4myl3nwDgz7XZrDbfmnJSLWvQKkeTuAXGUtRP64QeS7MIzeZQKz+Ul15FUFuqIS6girloHzL/WxIkDCBDlEqHzJ6piqv2PmJfjkZ0DNdV824k+I+qSDgR9j4l9U3L7bAoT06J8AcAsWmxxYdOWZSgyNynS7L5Jq4JkRJwgedESQ4RHMUKFsbZ28GyzCzLxwVnrAEQ/oIBIIfudkmbmepg+RCtzUpbJT8paGVN2OHmwtP3Hz5MEo1tQZMihlk+R1BP6GgomVTz0Bj4VBjh9/QXjVQ2ebWEC8KSqIdagSiVeqxgoCcAhEuJ3JAGCAqm1il9YfGmbMKUfdNp79a49jOxWsXQbSscRxTVI6exwI5LzY5WbPl8UxgV0P6z0B7I7dUMXac6EVEvdqZDav4TtXrum5Aet3XrdNt/VIaI+58PKZmLlCl6n0xHqvW9v65WLeCGp7sWNXEVW8G3an7VURjultTKemItVKL5vtQqtl5brIvrudwFi8c11+0tbtIvctKZSGpkBngBiYnGkPoEZoECiBumbxptO9NBCtxr4Hqb0KCMdDE+cCTG8KGI5xBy7tnfiUyWfyB4K2AbXYDzFQjIv4iqCNTUriCJ8XhRCdCViSyVrgRUPNYfJTDNzj/oNAX26LkUcLTyFEnx8IrhDVgQL3gy4OV1b8I/fUAV85XmRZ2SOUddXD87OhCIBTe6J/JhL/3h++AxgKwkHdusQVdqTNFPag4+LFrOQ9GTdZuukQ4EkeTuaKgM+4JUjbcnzeTlQJtRy9yzKj6SdFAAa42z1EW4Y6gSA3puKlebJUp8JrgZiGrPSV4wn932EdQUEbKJZPGN9ry0MiMBQrVFIBmLM49JnUPcS5TfvDUqyRHBw85SMk0m4NnYCZrSqUqNqW2XcWr5u74n3RvEdVj7lkD28G10jzo3gP04KxronFMtKxIURIa26RlCqPB0M4tCxxa4GUr5/6bBRL7OFaUJqoPalp1lB+MAQgx+pwrFZOGh3EjQcG/gcgJ85x4VstL9cF03LirW9nCwyxMBzSzgrnRnDJWWvOVRoKIdmpHdP3pYmarZtFqM/tfIcQgOROxtV1nG6BXxn/w06JwqjnuMz73XIGmi0JeKQk8fuaePMy7yoK7XTZGe0rJ1u4d6Sk3Md2MI9S9xUdWbQ1o2e4BJXNgrMuxnK4xTN8azXoTQcPNBGSSdn+wdra4+OOYDGx3bno2JaDwRaX1s7FhExqPUD07RX1Fm4iyR3hK+ULS0CtPXbVRQon0/bw3BPLfuE3Ejp3DkZ4AEkvME8L5oR0IYkc7mR8G94LZ2b2MpAtIb1PBblJrLB7y/Qu1c0Jk+HVzTIkjxuPCEBoy7Tt7S1kEWl6oxZuALNkj7aB9JxdTrupTE2WDAx6vi2BwSin7Xm2OGW9PqtHC2avlEE4CBWFStHYS8W1CpGrcccLJRvoYWAgBBPZd2j1Mm8gds6tQ+yLADiN3sCf6PRbAzEcxoMQbIENBkMQV4MgKcJoL8zDNUN/30DBBhXOVhYOtEDPjl/H0JDQf7IUkkGZEUgsOMgoz6CTBSNA2PdlYXlmxnUhW9ah5zoixUDqMCg0QIqHwCH7whDHXt9sG67hMX9c+rYB24ZLTyGFgVq6od9NvhA60xoPIHGb1jijulMG+R2OqEtLKbuGvnfjoJxZJHXnKg4TgeBdYCzAzJKn/3H+mzGM8IZEz49OsQ89e7H4HMm",
  "+lwcIgO5xWDB52dMMc7/co6BSy6iSQToGoRWjyJ8vqUdncM2w5QqYzxK1igDTWU0zqC7kr/FgKP3sWnoReCcrzaYMZYDt1mG5yJqBbvnrjt/7QzucdywjVOoDWk2YJf99dhlQ/hfvK3qCgAVOzMqJ4yXygnjGJ0wjpedMAaVThiu8hoVNtCIwm3yjLh2FVIV9pvH7c4xoHCX8esxRi5UeL6rEOO1uz9YWzOpwEBTAdEEVBsIKoA4XvvnHaUcElpGTQxEG17edhKoHQOuj7sYowaNbjJg075CFy2Ki0JXUkaOtYwcKxnZsddludxBfxE+/bkDHPo5GewKY6LPRxDn2sL6K308q3wLFGAHAo6gwyAZ/kXZ34ULtmqnXXMQD4NxfxZH+C2PVF/FLU6aTvyL2/2eXW4cM1vPoaXRzNzssH37QRZMsSKbGzEfuFYy02jRKAFITB+UCteJyBdGuq6ujIk5ql0oIn8SXYialAZk2YEi8ulAUVbCFGLVLhTwZdKbGR9u0Ier3BsiXx1Kup55kh2I42VmGuRp9l++Wj60bn31l/N18Sp7/6qX+RQzAbGDzv6aFsZVIjht0aU6PV5IphhRHFuM23zwithWajKRQFgfYRlucGFR5RUmN4jwBjD6UZQHAiMxQWQLSkTLwL0CwPrWt8E/AgBhglwg8sMAg60BOOUZXfxJKDsAeVydC8uwNtpmnobrLdUzD5PLtBA2abkEaYJQtML0JkKwMSZRo5P3iXT39QB76GjoKVrrSXvzQDMHf9aefzyPFnq/53q/J+Z+T4z9fl7a7yByDHiVgZOCLQ7re4PR+pgo4+nHDDigEZ8fIO8BmIAYNUQqCh+GCh+GGh+GAh+eox2bLF+41BdorRcMgM/5Cofw1UrORA7J1xzPuZ4OzFloHQKDRlIqoGVlwBualhD0RvZncDCFrYIV+oIzqd4lgARpEXkzXEa00H/SFsirtgCxMuVntmfdDfh2gfv5/5FjZVnhc0HhjwIAh4C0sip+lNEa91Ags6CIygpAk9wEmIjkfzC/qvHQgQg7oJ0qTVc4Di3JDnVrayLA4jkaxyY5++xrdzuxE4hAA0ecC+y3tpajClW/Deuy+BL95QNoY0oHb6a7HQXZFypi/ZLWqY1DPodddr871xkREkkbEyPKA0aWNXYuNJlPo96M1sSWdtoHhR0uAQ05IEKdCv0hi1cWPMi9O1BeYdFoCL9T+cYo5MUVKy1wAswhzoBJRP1zCmH8Tcih3UuOhIepQ2kSvpGx5KGijskCJINYeiE4XIbIeNsbcTpI/UmCUan9Xpz2HHcfmuc6aPQuIuIVsglQKJEoDt+RZLCPDAymvSClRuhEPmyAWZxjxIkp1DjIMOTI9++O0SlYcPzzb9BFZKG6qaHudVpF/frtXrszlebLPTIBdDHUm8OR3ubyNFTWcIXN/8bP2fqG610jsOLUDeCzRkTTY4xoeuk6IJyCiHrsioDhMhjosOtcM5gNZFRzb9A+dluD9Ta9IMnxQMXOX6p/vXBBeH/aRAc35UVwt1twP7gxHIEf5iR8ADhn41vY4NM8QFXbuI1T412SDhkIEGynDH3tMScPXOKpkINWkmgQvHCtaZpzyeXCtTs6VTGmDjpuNNXPnnW8x3/w7rhOPz/JvEJfXDwNms1dNBlTGbM5ZTb+iJRCm0bObLw2uiZ6sbVtbT6F/9zqfEXyK6VURZvmZzfr9Fn8kQmx9oxU3XsP+uwX9d5OuHVJFnCYqkg6bGD+pU/jOMG4d3k+aW1sXF9f+9ebfjodbDTr9TqmNirlX2rs1DHJ8mZDdwhKjC7hIzyoedYPLzM+sXmGGQ6D+Gv8ASGYrKB60DDmVN+uf8lZ1bfwYtq2d7e/xEPfPMUovRgGCr6LU5ROanR0B8O5pP/hcArVGuVqO5eNsEmjLnZA9ApPVIJpoVfsQfSpQd/8hEnv7+tLsLfbazSX+oIJ1wv1wp2Lze2Le/usm9sodu+OPpNThuz0jdl3",
  "6+YhQ6hf7gU7m/d2rb6zFWxur+4a7DXMXMF9ClMFHzsGdOC1qPd9EuUAeCibvJ8EF+F3yfdZaG7Zzbq1ZR1v71hwcQz/4Op4C29+WrGdBJTL7ZRCq1EOkOXXt5fTgeEwRE8IWjckuPLWWw3b4tuzaex80Ru40NBnvgRzU3gLkcseI5c9vam2twz00qjvblcPmltECHCXMuftlL6yvUNfwR9ZZWvPxCb1xtO7vgJ7w61CVn8hvxpna8+D/+rkEuI0trebePvUvG/U9za9xp4ogqdU0Nytk+MQCWjPKDWksBxHKc3Gnj+e45xuNGs79QWN4alGw4C4jSHAzYYy136GQZnN9/nl5ja8gY9qQXIxRNgeR/0+cP0WmQJcgpAXQ7WvQ0CDEfCyT5BXzKy3QPTepcACPkH2dhpdivoZZrmxmzCr7J9YyxDwkgEfqRUxsGUYGwCqQ2uDN98fvDk4PvjGOnz17vD4xbMN7Flnde83t7b//N7vbi33fqcItbz6y/1//+Ldh1cvX70++GAdnLx78f7VwftX9w5iq/GgJfgmjK+A07yAYRxMAYFD14HY1apnX8z09vZOExBt52iVEN+PeqiFI34VpfZ7O7vd/DeAF2TuyUJNsGjNne7OTmsPP8m12JQDxOYYGKTleVeAxVgZfZFVoH9jRGSQiKRBbaHNTdpDUARbkgmFfLYunjXFswdv/xUTR3jwz1zlraVV5mF/DHqU9+A20CZbgVK/BFr9Ip6vrT0SvKrxri2C3FSYC6rKwrqrWM/VFmB9XYcP+tVCrGRdxYRZO7tN5Fglsq5t1pn1q23uGaTUpKUwG1NkEZvFjcrEAOgbLQrC75+6CMiKroRGZMtoTUJXaR36IEkpB6ncnKvcnCRkTYkKTNhyRIa+rgatx/Pdne314Vebe4t/G1wuBtS82AyAuacx9dTOOi9G0b9/cZ9u7+Dicqpk4nLrFdh1w6yxvbeCzcE5XuZxditZHEP+qW0CN9WA3wayU9v829i2tq3jZpN4LODr4aYm7mr8rCar1sS7PxUW2wSz5p8KZ43Ne+BsiWA1ObS50HGdfPfqbRG0FCgRA4BcxFbjz8VPzWUqFKGrTMSuREt0RnVkr/FZUFzx6b1KinBVTQwajV0hKjxFbpCEhS0SNZuiSEGb2ABLWZm3S5i/IfHV06d/ylgeQu+iKnVvwTuuMPylrjbqzc0/FwDqSwBwh5ZZdk1kEF4KypfocKkYLC8oB8f7xbGr7Ads753TMDNIeDL+EirWSHsUt6VSVGBm0SanEcMjezyKvipYkxsKLTwK3k+WIqEanWF/Cu0sQOYoInoD6pE9PP0KB+k08liX7ZHG8IK11r71GriecUEJLaxbshmlEfKt78nMRWovB2hHObWck7dfu2xycxHmwWhDxEs8OXq5KuYoxiFABQf78/GwV/uuUfKFUuKSGgjJLU5bIqKULvVe+cTJhN3qY/mnHKh4ep0J9DV1YgmzWG91TzDeCQYYWN2XB4TexB6gzrTDswmzd0fkTuOVPlD5Q5xga8PSU3xf1E8dngUbwQAtbPFBJlgHlkNuKagq3iDLI/dBfcmGAXpbPg8GxNILQFhHUMJdpNu4I/TMylCpHHb9wywnq69CaCYvFfaIchW1TSLGH4/b46LlYIpB46QSeOUu82btc72NakpIMHKPrmN++BpAcw0j1pNSdYGK73NvwoY1hknemDS1r1Ck3h/72fSCssUFLRKyEeusfxrH+xcwhajxmeWXtT3PXg+Ti7Qffv/uFToCAe+R5E4fNcCMRMZ+P7zgBKwyonopA6Uw68QQL8lVkNnqsLfnM/nYbNbrXs8XjGyzudOEO5gqkazSsZtojdmfBtfUdWfs1T18gd5WL7peb7EvZ5E0/yUDozEFdB2vsAuSnedRTRwMr7VqIAGMYeiTUqIHvL88B7B5Hunb3tCXabP/wBIOfRqAQ+ZHBXzKZn3S5kjYG/XQ3sj+OqBMheGYcC7vAIwD3isZIi0q",
  "JqPhLhQU47autOwct6+jBEbnpyBNO3hM90svRg8fjuI6lsc00JdX/4iSETkFTWqziXLrSwgd2zIKOQCjmurrKbBIzvmzR1CCQZWtYT4GTCn+ku/sGF62JJTaBKZoz48mnYZlI8ViMERgevyMdnznf8KYjHMk0q2DLSvGoJqAIGBTcOqp+gI/R8Zfc1UE22POnhSNev3qep+hrhXM8nQfCBGs5k2rh/FC0YODvvJsg/tLbr3IoKB1OuVY6ZQi0wIWBrhyva163X3284aoBDiGHYJp8OeuZ0wToSKNQ67a87vNMiUytT3cUi386HtYO/mS7UliDvTGe4AZaLEZLjKa0DtxyTzYML9lfH+n8e35ISNuFQCowEj41kmlKa0c7b2mtMh8FAClbKH7h01+feuYztINamScqjvaJtekuR0Xj4sv0PdVtuWfCyPdK2FWq5eOTWvHGLFhfEZp4p2CfeYpm0MHpjl0IMyhz1bbbipEwDT1j6PT5dPXQbuDCPQ5HtACDjTwp+tdqvNY53R45s28OaKDllFpgQegVz5OuRi1gVXJPuHnBaDWSKW8JPyUBFfRAPlvSu+CQ1tbWy5z5pTusnV6ienKRM9VraxUhXfDtSfg2kBCBzrIm7sfxlmoDDnvIi4DJi5AVMRTtmtDIjN0vYEmLTO4kSSi3EkVZZhx6gecoWszJ9uczVq/ZqiUNGVN8krIXqNdn8qiF44nYYyAqZIiKfqjCVCvK7Oe2Qe9dJq/mE5B8ML8FQ+kP2W55xs8/uex5chkzTDEddRX/EZA3r/DdBzWKMNLhgnaCD1mMJuUKRrIcahroZNyxrQqWFtTBq7ZyhWh8MT7GfujvKVcVNQQ8tueTPF+0P8IgKeSG8M6Ysz0MOnbmCFGGrux+TO+DS1SkEHOK8Kpu2OQzQoFAdmGKDcYTEJqB4Ma5jOZ1MTIlka/6gWo+2PgLFX3Gk0Z1DzSk3QBiKViHnHSIneOQmMmc0tnbYyUHL8HmIPFRcbtFYCKY48vfsGm4NEvyCjYGDTQbtjCUmKR3d5G5a5eYqyWPiX1gPsX2MNjMoIJp45NcG57MbLTkpnW/cNXOR88zGqRus6xl4U+Zqv66JldgknJA1hd3a+ujSnZG5Lhmi8WeMAlpy9fgrHb2wszezoWYKBoynAuAIUWmqPflwX6QtAmirsb92oEOyJwCF9XSHw7JPGV3q5htJzhphF72gwxraySgd3Y7OjoTWa02ooATnaHY4niscUomGC8pKU40MMeB4JuGDkyORw0TI7aSW63eFvaVygOiU3VCwcYWz1xW/nqSrTzEpMY6bDTpu0/5asV27InONi4uBJpKdYzZWaoCLZLGSF17GWqJi3xS8GqYfMb+pK0MkwXdEhlPklZCT7zJuX8j1gLsPu45BmPxWMRam5yVvB8v9N5flZ2np9VOc9XxDScqlfv96Sf6WOZmTqWmeljmdmyJ/3sDk96/PzMdJ1f+XERrs6IbLkUbAr49FK0NKOBir22N6Ew5/0VIR2hc1/gU4rqSHwj6b4oIIoO16gPRwommSuCQBoeBLYZkawU/a4wch39rtSC9f5zI0QKRjgR5vcc4kyFzGNGAC3c1J5Sbj94sypK/hKQZJJdUFHXlnmD58JFRbAHpCGVxJaImca9li9VZB6gYNjna2tA/R9hx/pXMfUyqsQmvfAyxTM0QCfnBbTIWJhergxtxzHtRmgeaC8F/JeB9jC8nJESS+l42yLam+ROEp3+nDNdocknCrBdlR4LCCPlKnBidAxinwdMu3LaOHNNo9BcR+gtZZjMwpgH9XgeLIzYUsUIA1Crlos1UmgB3SioO+fLlSlIMj9elEJ6VgSpolcm6QRfkrHqYy/1+uw3/tDETzFH2hYzspzdSYbEnTqpMYg+YJ+rNOpb9dJASimf+qWBLOV7WiwNKbjI78/vWAwMP84wriYBwpLy86Et4Glh510IHM/nNlHUD4vm0hFGTCNvhxVJJFUoHw3WJ0nZ5Bq3",
  "nb0eeoFbzfpQQkfHLmVGylV2oUxkRtrPVzOKUA3jkJcYxVM9s2e46eVXqHXpYE3ZisRn2yDSeqvbwfl9aEONuxpKR9SMk5NaDSp7kZMApkIfSiWZrBysmmsE9jknU4qywxSQLUaXlyo51dA0HKdX4YqJw2nFTgB+NLhgyXSv6GQZN3+6L//L78qZQt4M74jmZLA7KXQ9giLnTHkd4vED0TZ11oQeZleUQU9YqatcKXEw5vS1RA1bxeBxngz5xlHxPenwImJ0eNYIw5XHAZBINNWfxTmb2U/L5NIzYjSIzNReIVFLj8cg+oX+MEPjKRPbk3Dci5LAzLZScfjT+cPJGqajYrKGflUqgz5h1v7KZA39hyYtWHWQMx1dpBNMWUvqhzwcZZ+VQW46In2qPpMqHEZV5aqZjpZy1ZBcjdNhxIGA2VhKCjSVsNgdt+31fuGUR3EiSvAo1kbfyHYk3GrRw9EDzNf3Zi4mulQiwUwt6HSkBALONDEhihgRGZtw0jNkqif+9TDtnlsr4+tsWfwGVHMLlAzflUFnVjRgBlzXlcvB1kvkMSoBwiymONCTFdzfbIGAfg4ovP/QqZiJqagQRlZEn32OQkWQ62jCLYvfRGWeu7LXT1b0WgVGoU36BKTKyFfJAQHf9mcwPWJ1nTmlx2j1OU3G+oyTaPCdR9Hi+uRkpJ7gjSdjwPVlPCr1WNx7AilBDXEFNcSVFDVcT3y8zh+qq2br6vX6gqPI4b64L3MMxoW2Blt2dZheUlugNqSoj4gubInPn1cEvI57sQxoa+glyrWuOJh6zNO2Kl+Phqq4nI1EY4LP73tzt769quMsErHDI30qSO7rfZeikk7TGeZKpH5uiCdfNep1F1bky4f3F738VLgzeyqQc+UoNl/WV4yiHAZ3Zf91bLQH94+O/aoBYudgdxVAvBYUtx8RcRzdOasClKt6VUqskksX+TszU1Sp2bZQ9teSnXK/z4VfO+ETZe0oYkRNHfVBA0dhNybRhcyZgM75Obu4G69BBeMVgbBzdsiXb7K/vuyB8TLVqnqdYrKqD7MnP5UxD2I0QaXlJuTxAMjGqwO82x0RyRWFX60kXBVIHbC7DDdvIlHFkZSBCupzzo6VcCeVn2ZSX9Z0Lic2QZJSQKtdu1fjXSRzniyY8GjcvNjQ94yOSkmP7tgX0HvWF5uRKWVjIs6YiOQr2dFSJMtiMMOK/hsJN1rA7Q3DaZQXB6F3MXwm10GxyxEz+9IHFc/agLsUHSvyvHe9FlwNDnWgQCNI2pfU0FL84Xvaqoy2VlmjIupaKYqbVgNQSAihApAJEtRG6C+lGygwO6V1FjoWlJe0RuVvKEzwkbYKJ4ifRVCiswdJrLWO5PE8cXQFzy7nsxDt+KzJFEL4Uj90F0R8bpX2i74voe3OPpiVPFvzPXd/mbaVgDKj+a5NBy8kPai+qeiI3Kvlt5Y7ZdT5zD4V+aPK/kjK4yzXL/YEs4mL5w9chtdaeOTW1f3qD6gqD/zGcaWkyd8jc6P45h1t5spPVtfplosVE76cMFGRBj5hmE1JOceSUlsaD1nTkIzbU4rOJQ8KhEzDWe13kXIsZSCZIUBOMpmqYuJdnclDEikNTID6isRJytv6Sossza26q7XMS9k+dMlK5p83Yz+iUFA+kW8ZFb3PubUsuQg0kqZVWhMWGpaXc2WnCia6p+dfvXv19uvXB+8P3lrPvz8+eAu/JU8yHQMlkjFQzr1zYrIpLIQiY3GJgCGcPJxLdZmPUDu4ZTKj4pxDbCd+JBm1c89gxJZYqZbJqHFMlbtYJvFMBPV5EKOkKhgv4R9KLLzMhJye/+Ur3Bsc3kVP7sOYAs+qoPCGsmmZLhdUT0sx+u8ksDWgrefeEnHp2uLoB40Djacq+TzvPQF5+xRPwvaqcbix3NiWWeW+5sroVwEHNiQfSuSCB30qcBNL6ipmk23dcqNn5eTyOgyI653/xdgHD4mQZFjsn9/RspCXSXFVMni70yIndVzX",
  "z4dhQqYKN46tlZuG/Q1Z2bhCJ8XarZJp5hsW1y2BP4xooaRCYXVt3fWE6aawOFwI04UXjEfIUkKoijMASQD4KrMONJAPMk7ZLSwh+CW4XewrDfA0Rw0wBd3rllrLllvzArdVqsVK6qXPSuOLx/4FjC9EK5UwgAV0XO8o4Bu4XNLU2boISE0aoD2m6usrEWTkEa5/18dPHWTyVEJpzdEes2yzwr2qpYktTx5DfdpfevU+k4YC8RQNczDvFVkzw5vQvudo/g1mymTpS7hHsJ4rXKkhU6dcWEmd1N8Zv8o4qQ/Nk3qJFzndhMjn4dFhkkhcIcOU9oJh6Vj/bhMUbKgmBmR3vg6SHCNlzhISLlclXC75HVwF4SeQg4C9wzg2mLCEmrCy4CYoG/jz5hNvFPcewDkS5tL5x1uEKJC7rGRfwpUfZe9nk3C6tsa30zCIqUAezxRPRH507NfDWQZUsODD9PvOTbbqC+vYhAJ5ZvKGQqJiGM1Zf4bZTROSC5yT735w5YGFhZGO0AJBricSW15mzyKi6VkqgJ8woRVHFvKNYkaXLLzAfEWYdzXDXC3BJOADlnE4DUcBw2vLikMyTRSJZEjO8aSo6cmgQjPfIhjHrCQA7wVQQ+BuCUiTMavFwY6GO2qI68BWBBShJ8k4PSpnSVmV9/4qEGcJzTKvFuhzALTOh5Zsb56kPxCuYdessP0CbRyj9nxhhPPJMJwPEEF+yXWi06SdqWTwBQ+321vjgVgCuyvKWpnYm4C4j4MI4zDZZ7e32N5Z+xRtBijIj7JXzNt41Fr+RLfeygqtP2019nlzfFpt37Ei1d2dSdyugpVJ3DwFfsJhu5TVDcN53p8X+grevRjdgwCeLIn1RYXjqsyIkcwlw6FScydDu4xazvYZsFDw45NZYoieNWhRbFhuOKfw2plbpe2CT4oMtXcoubLV+i1UYgU3rCYVAl9BSYXl3PPU60MPUgOiXh3a3Vqj1S8VNVqpCF9QGI/QtPGI0rLlGpBQPLbE8ZDrGh2E/8pSosPtUfyqVMWJpRumSCWf+8VDMsOkZeO29MHGbamp7ulN7zFwk50sWaqhHd8Kg0AgCWG3OstyL8aMe+8JJEVWDN3MqpdYwy50PP1IIEOV3WUVgRQTdhXICVP5Mkq0QyZrfIjUXDhSxT2tfeMy5VQUt7PC2WlxffeBvfUFnGjONkXYXJklwMNJTVVA/F91/IYYDRZ0eP2rwAyuT9YlJfKeqVauAldyAoQ6pHGbvK1gDKR5cD9vIxcLa25rHvmdikYomQQhghQ5UBWqkJJL0W6wuxHbVORBj1jxPO2nduvUFvTR9uxR8DGiC53x80zPQuCWW7Bb1D5G0g4+zuBN4PWwGI+lA7gA6oPcge2uO3nX3rDXhSolNxwvTv8e1P5Rrz39uXa2MYgwpLS2kK0jT8gux5kwHf/2/XdvMVkILHKlFXk/x46h3lbz/RJgvga4yNCGvh/cYGxpWIq/wVqRbRxGofUyoG1Zm+LOxR5OaNbCM/YWOUHTDGdI+Rx9fXtbd9cb8DBZX8e/mPTGaLayqf2V5uX93KPxZTRN0eUNtKJNxxUM/I3kpEcww48CP7m9lTEMg0m0MUMLyKWw5KMwnAC9ukKHbu9iGgK451EQZy07AyxVS6cRiRNDOoeBntr/UntzSJbrnk1elUle+3AzwcCmwWQCy0Ni0cbHDKSYBQc9L3WcRh7gTIvRBzxnGOK96FKyuMNYCeG2B8gov2GLCtujlwD01Uu6yvuccwWprB9mzMfPgZv9oIsr2dzmlQxYNnzAai0NWi65sYqSVzpK2nOxP1r2c7FRPOJcW/Yx87GvKUw4YnIKfxhBBzABp/1GXYuI3LYnYlrb36CVEqB3WS42NzQpd7nareyqxxvXmwJHnbfsd/hjrVkHg1D0ZxAht9SyX4srLJthUF4q4ysoI8wBJQKDKATSMsJ3n0xTZHhsD2ZsNgI81bLfiyvM9zlLkG+GoaCLsX0CkJxjlEjo",
  "Rb/Xsj+QpRI+6wFihWHAUujhYqh9gEUvSyfQ6HcnMIQTmFEaGibLwiAfUP3rNAWMbx1NMd2wN+Ea8C2+kFkGbe8yDPuIn1v2S3Fl/Sif0fxBl9UE0jXMYHQNC4VzyBfWgRQFYBOhyygsVy3ojyM8LHgdxmkcWMdcDH1F2DaOQWklUloJHZdBGQO17CWLNvxGQcSFFTcpME46mrfl0QhnXVzSEfRglgTowOd9l7bnSBRgslPrKLU9oSFs6aRRfO5lexgCK2fAxcjMAUpn6FhIfVHAJpXVMGnTdJJmAbqHiisY7uQj1Dz5Ft6LYMJaLCDAFX0AwALA+Tn+AD1J81mM6ssWJlXgS9sLCEgR6KCgrwK7w/KRn50tlvlj2gPyBcP+li9gIukEAmaRfqF30SjMMW8L/GgYAsgJw1F8o4czxrTKBFNxlIxwhhNKDoIhJexFOQ7tL2TQWJblP090L5lDkkcQhlD6nbaQewurau2laP8ywq1IsjvJvBlZ68O0ToJRwDGB9cOPAQm4QlzvkRFiiKyYjvmMkYiTj5QI20MH8wmr2yMh8Y/R3gXWDd6knCWX+HkfUBeL1Moik9PR8ka/Yf4UwCOwHEBHk8Bi40yAwsk0AnYWxKj7rB6rkqdnmE9P5G3bhd20S7BO+c83MWXBZl0XPMWCp7LgrHyQZOY8J+P4iZnzfMJ2kKWc51eLOxKaV+oNsnzZBhGVujQQkVqqbzKqk3ZnUmA3lzSeCkV0of31iWJi++6yZSIxGl38FhomlvUSeVEhgVFBrci/DBFZhjKc8emVNz5rTzBxgwhTDDyi6/Xa8ATVDPjTnsPT1pWgp3UPJSD8hdnEZFreNI1DJLPZrJe1Ts88ntYj6BaxWj3mOtbhK3Th9UiGytp0MDUOPjmiwJvwL3ze122Y1XQp1NU3LtxhZzo9+gGWgS/aXOwauaqG3iVmqyqJ/RMfx+C6Pfo9HQJ/qS6JvbzcH6+t9XwcIetbJu6iNLVmBoyjxHXRh4smcCImcPJ7J1Aa2BcTZeRSVQHtAiBd8eTWxCQj56smroHnYYm0PpU1XDJ3pDMuwUzDUL20ravALql3T4UhjTyhF5jIPmuJWhvGd2K30/bre7e35vJ0RE9gP72doTrMCV00OaWm2TYH83WYeO6u1pv0HknYHtAdIS3L16hNFKQ9+1vGjuqZ1y9NSUS5RoIbPTOwbt4MZoVWSB4cwZNHctJIaYbb/t/YxHKrvsqiTrJbjIBXW9Pdb1sZckR6Pk8dRtM/ZlyJvd7ZXtVrSehIOXu5stcKHhl6vsdlWDzjfi/lYFWVhZIVNTdYs/PHB3J4sGogmEyyNiVSJzK0rxyMefC+oSDfXXyWUWhSBYXq4PUuO1FKG/R01TiYz8jNLb1yIHf14T4wE66TifKaJA7jPgvP8mysNuW802N663B7oWUAZTGGKtblXud4bJcxFBbxgnArE/mzUcn2HM3oXZeOtAFr6JzbIsJMYfGhwkafjC0WX9qV+U/vnELZtAxYg5Gv9j/OgEe4vKldsGagRcJVrRfm14hOO9JT7rkDFH+ajkt5tPlBnrqLUqLRFUuQhcRO12gG9Gam2LxTc0Ur3gVhMQ5r1yDcYsAfvFFPsIDD7VAm0yED5bMNuMK7I4Hh+LaYGbm5R1MpasoOGa8yuwyEdagKPyg8p1+LYrb0xhLMiIpX3COK46MMjhX1NNmmFNgA5ZjJyVil7vkoOSWm6gxJIfxKi+EJ8xBVvuMl7CxqMo3nSKpDQeN7cgtKLd0Oa+t7ZG0xdb5LT3slju60cQZdqSh1Me2CaNAwy+CjYdd0VS7mPRdooJj3vKhhz1cltS7sDabymbE/os5yPm3BGi50+ufSuXc1R1ecPhhurUeutSwtQDFJC3Sy4HL+iaUpWJGwvJjzenW/mAXtIsIgXrT1Oa1VWzpfkbQyLmYdp/TAiwJSyUUoKtp05c1ddCOOgceb4dZW9oeHeNZLyWIuKE+j3ChV7r88WLnKk6CP",
  "ChX0sreaHMawU+Tu+ISXc1Vbe1+yBx7nXxvNQFilqN8knkqxdyhzG5E3IOJxn0I4EffHzTV5Dve+pCfM+/GTtTjft5pc/qFI8PRJs5BnMwwulYUjPFmkaFPoLS9PqoWcPcFQQTAxqP7BPLTQ1JCRINWCxzH2fBQmQYw1UAEzwMPPzJC0PTnADIO+JTecigt1bYACYK4pSeUMHSOhOx+hg1cA/hF9AHufQZN+2X33fsz9Wrk1TiRDJhRuJQeLWSWKMv0rrgM0OJJgPlP0XZofcAQECmk3Ul9ZmlO2CVN+aE1X4ll0dRMHkdoPfqE/1Gk02Xq8uWPrw95VzgmfQ4TeAggoEnGMZ4Lqrsx7i2LmpRRQlciNZHmh6PHcVEN17WdMdoYdMYRlAoTMCAsjihcpEpqJech5V2yGibYjMJQaCsFiBXUAaqBdIRhWYq36MsLCV6SK4cFv/U6kSRBW3QU6An20dGLbffAp6uTeU1RNEkuZ2Vdg3vNVh5dLOiGgWJPC4aU4PfuXvH16an+fAwjaHlzRQQXIucsnFagg04cVUGX5tAKryDMAShlaPgSwHFJmu1TTDL7jVejFsY5SjWONJd342RnWkUci0HupKLb1puKOcUVEhNLmnWyx+9L9e1io7xqNteg41WPVuYW1LAd2ZZSgz8YotMyJ4nGJ9+Io4TMC9l/kW9UhXW9E3DZOV3oRBbH1JuxHgSVO5yyHbgsN93uoh2Cdt2exrhsmTh6hVHxC6Pvx0E8q/IHYmDUSrX03NPFGBVaZI2AInfkbqTM3KqljAVVLrZRRiY4WbE+eMRzQGYNRIRBnVEv6f6MOnQRAFfPgp6Jalk5wYr87qXiGqn7sKer6T4Su31wWdS4m94JM7ivKjboTOuYpHVoVYU8es8FC6dM12m/qM6/Nlkeqkj6Nw3J9gu/hkctNOAIIiINrdNwhkJbprxlkrnDf4OuyFpVO6EXdggOwGU4TjGA+5Woee0QFY24GjaGwpfDXWZjhCdiMG8LT/ugf9AQvmL1lAH6fZgjNTg+aw6AKxvmHZx3gcZmBFtYsCeY0WfQ4AkwSiH2tLRE843CTeoAHm4w+zANOwi/K/kGekXKpeWLnVZ7YGehijSJPMj6gM0vzAJNAAHdj8RBTnlrSVFeBBiNKBZv6TBPL1bFmCbxFr54HST4TwDORR6FLJ51YUx52wuOl084zbOzrAHE/2m2ZWaDpXXKKUFmfjQc/GPCnr/GJNAP01BV1F5djSKeIxjV8/CJvz1UDrRJpMYiISQEUelcGLcb2MXaMCS4SQDQ0iHWkhRPLw2thznwRTM4W3q9p+7R0FIv9FAcrcD0MRrVglBFamhjnx7Y4QLbPtLUPmjKpE0Rxcnh6hvbBxFxwBguyt7SljXDBDmhFXf1UmkdQleDiIsyyw8tB1x9G/ZACTITtU83HEI92ti/4SLVMaOFNBxPGyukTIxGHyjgNSvDIInTL9qqnyVm3e5HTz+mZSyEd0bY01CZIAt7QiKrcYxBR8LTk2ebm2tpfE8XgJO0ON4Ta9c9saXdt7SarbEnZV5XfxWnq+qfCzqkcxK9oo0Zrk7vz0sTkfjZMryloV+6HnybQXHK2tkbXcPXsa8fFSJj9EFY0hM7sL73Pi6emMHFlgtGkXxyNasP1DBjBUKw/ADwZbJIkhUTg0F/mrlai7CXs6uQixAhp4qHeda53iqcfZ4Kv/D5tB+2OTJBk2IX9/YufNzbYHIwzmJ5udM82MA4QChF6i/xYCBtEtn9itDI3VjeQKuSo3XlkwMD3qRNR4FzXdVuBtq/6QUSJM7NmPGrgav2amuZwcstpK33H2IJra2QcV0QF+I5D5RoNSBDUO/TEFkZ9USZwJPRQ9KOuNhaNFeOrmn3S1TBcrWH9Z0Suzdt/zZ2wYMoXRI5bbkyuur2e62YXcjrE+v0VbQw7G3/v937ub/g5RqgK3C4izdbG3yeDQiEh0Vag1w6/qiy0jKVDnp8gzbNNhlMxfJpP",
  "VeymZikV3yh5P0baxMadcaTNEOAgqBooSPwAXeLjRgpoDhQ4N2dewlTe7pAf4DTPfozyoW7MVYAYaUBEQTrHeC6wB3IP43BmGJQUf2WDDmxyEMRkhjHaWIUPfLHBn9jAhXtUuWCwvgkF2Sp2k7/DnUGILxmsfGv6NC1B9d3g+XCrFk95eqyhW4jtLns7MEKtXVwOKhweAk2cojYMC9FJeJoz7ciJduD5ao49ZSQPGyww6EP3r0nrnjq73Rs8DP99Ice2G/WF9U0wAvYXtjdwrMlMGtgckH0Nst/owJIFH4vOJaStwmMDqWycoF2gX0g1L/Ke0xtSwcXqS3ZtOQmnMzbG6aGP5WgGn8FcMtIxB6vmrBaUXKBvYdoFckAW7i3obRXm0AFySh7N8oi7ArIDBtFnlxmzV3oUqpVlqd5Tfs7MSzO4QlPuknfMqqO4zgMVaxZg12XtGi8F6cK+DoQe3svZaIdK8wU9LilUVp/M/EsuWsm9RDQzVfpKjDFCfehbF2mMmiJU73wtPVfXGwvlLZDLIxrVraxgSlQZeREJCKq+OdVMkLPyKEdXeSqaYkGGjvN8dvj2BoSLUZBsoFUV6oYZbPqRSqZEGl423aI3MX7AKrskqXySx1OG/wnMgezTNL3W3VLaPqnnM8abilf7pZh0MMjs2l4Vv1OPM5WjHslRP55HTmokYcyAAtktFdZzsSFDhMiTDBFjDju2BABmQSl7H8Hp5y/7MmJc4Vgp9ajiAEDsf/IrY+W9WDHeoHFgRCyWa6R7uaTxlK0X8RUL6AXlo3KCX7IeFO70SpTh+yUr2NKKw3I/WTplKkRNpeMScyxPyquiTu/vPG0y0m+l0zHGVUW/fHtlNMFg1A8vlY8XbhTWTfzOXFDL8QaB7Quu0EWHU18N0dcQp74y5qDCNd879mGY5Iho20xDcjyYioGMGuQDw0FiZwVQAKAJhQ6fNzHmLmh6LKcfZENSr3olB0rW/xgelO+/O/GEEo2fuZ5V1KigolErf9jnUmkVZGIIMtukIaQItejCHcR0RMZ6BBnsGHtcUl4B3OeYTwsPyyZokxpFImWQSY4cNA3gDcHpWeCW/DFd3/p6xtam8LWydr2j7FbHmOIXJnUInYtxyviYsODxKkgqhoxhVyWxruXEJ7nyWUoKVpGA40Fc+zpwE7hqv3HOCcedFnD32blrhGt+pGLD6mjNSlk/cvdfO/mK9CrVrJVyEvn+g81eHHPkrVqJB5xQa3N34RWZrxvH/kYCK54eMvyWkkplmFQqW87dkVfljkI3LUHH9KEE8aoVeaQSnKR8eloiLofv3/sh5WOCb8jZgMdAcc6s8pzqGlOaXS9rP0r8EMZ7Uwi+iwkKK4PyZq7IdMNooujAJWP6ig+elQelIvs6yKvqrpyRuK5pVW6s6pKj+GFiiKcgAYRdVi/Apcm4396G1S6/0kcM3arIcRgBJHoI9110qMrbUkSpVG94ibBl7PrAlgO/jmoNZLwJxE7PFjD1p6KLyIyrxtB4IuN8ylq0MTRLt7e6kjlrXb9QrWsqFc+Qm/diFRQdpK04yN/wsSZqAYRI4Z5OWJCYsBLKZZvUhHQyujsT4CWwxG4l9GrxCZYAp4FdtL3+6jQxMvLGft9MFTNOp2ENOQdYcaTPQQ1ZHa9fkEOkJURR4OCNSYh1xOyFGbiBLIloHMyJ3N6KzqvT9tWOoaVX1wtvLgAXIOkXH1XRzZ6spu3EIpSFiyfrGMVfWMCsWyBBr9uiMTP4ewVhH+KZbNFMr7Uz+WTVLZnMsvNqhKgbv0OIvo3xSmZAQEqMj+R+yz1ZEHl6zjZd4n1mxJgIG3nEOE2CtPco1i6bXEgcCgh+AkR8yHSGBDBJXlZyMwAZd/jDL7vBI1wIowURnT34daPMZSiJxgyLZXzxomy3ymVo+SgCZ0mf8CvR0NjrVTWkPbjHwYhlhLESXcZSmund47bNPtfShmo1vFFIKozsP0Y9FEKBsL2xW/K2h2trq0jE",
  "VR7eWTiwaNYHwlGEt7itYYtPbBAzeDYBCxUQQhA27NpfBN0BVgt5Yh6ucB6Gpv9ICmMAlD5cciG5XCWq3Zm/pEqauZdlXpUJQHV7igkETBZ6FKrN93Am+s6EA6VMAwHyXksstYEApekh7GaMmrBYysjqBD5wrtOb9xR0HLg0TBJljB7VpO6q7F2c9UOE5em7gK5Xht5ncq7MOa2r9mRVkP/g6oxTDF25sJ8wRIL6ZLGvB3HsyInSPEcP0+Ut+7sLuPF6AEZXSk25gM+s7ggtKHRGJQao+L4v9kapAw/o6BDtS1d3dKjYIdwQwM7QvnPVOcz4jhlEsBCTOHZVmkFkQ+DP/qphFOMGXKq1um5fLgGJ6KXbNXu5f439JEyAzjt0PHZpVBhhLkL2VQ6hxrCqBjCar53xXTz8BvJX1Yw8p23MPeK6esx0DZcZ+vNvjK3CG2VRZu3PJWt/iaz9ZUVaPk7Eh1Bfmhy5Cr+eGUEcKkG/KojDw1Zn3O6M74jqcLW29mhszGuumTUA/qU+q48gpXvwR+ALZbDgfqLFjONzNRdB1vDj/0dqHH9g8iEjghfnOQkoIRxGkepjFCmTcw9lOj089Lon8tov/Hoxn94ythtwWrV7cqSdFxV0V0GNWl+lohNxs7AKQthSXh2ikkprrDPjeCGp5Kv6aPlM1V2K5ycsoNq2VC+M0byTVNAiUuNEqcRVuCaEBk7mekABKjxzmnUCh0iEuIsUeuHO3x+ejqfcw9x/D4pSJ5ZILs5y5DkhdL1O2vNrTKcZTCbIYF8NLGzgefqpbdeB321uwX+2dRnFMawCC9yHGOXZttABpcaQ2LbzKQaJeTYJcuA52/abRtNqBg3kly36f23P37Ea237jGB404+1aw988kM8b+A/KfxrD757fDOCfhf/oYW3Lb0L1ZlzzN2twuWn5e/5erek/xTtoRtdu4P+hoboPbW3527Udv3FBtRrQwnbN34Wf3Rq8zWX+Fv2FWtD4noV1G9Qm/oHOBjv+roX/uCOb0AH4LLe4hb3ZgqZgJNgIfB9exD9b2BgU73HFbfoM/LcDf4dwHzRoxDgr/i68gv8Xt0+tJjS0Lf7x3DX8BpTuWo0GdhH/cDmMz9q6gPHAsyb0Yc+Cfvg7QRNmGv/Jt3HMMCfUiviuxTN6QaNviHnFjm7+RBGsAAw6TzzYt3mAxlj3AgYmIUJ5aZqOwjKYcGmNU63bTVWAUf0vggkS3xnggUpwmmKOGPjgpm3d0F/RSmPPtkS6drqeQp1t7PlFNL3AYxu4b8CnLm74F0SWrfLjXX+bK+zgBdSACakGdDkuGqWenpt0ls964Z+5a5qb1i6AvwYIWDH8d9h4Csu9g7Ctf7LaLu2rp/72gXoDIAtasDYb+J9Y6214ISiVbCG4qJcEcAAwQWPWnv6bIejv4U7bDgrVsVelr9SoTV1U46Kf3jxFuIXd9AM0FG/7WwinNfFrwlsejfJ09KdioR3cC0PcuFcN2NSwN3CHPWVUQSgE9zNuW4t2DGCWxg9PYdtvWjtUimPBru74Tej+TrALL+9SA7wFt2CDbf0AKOKAtiP840XgLxdGN5yGQT/7U4eH2KMhNjJOeFPu5gYhSsRBsAS78G+HfhuIymqIJqDMasYNBCZYd3gMXca/hCm26LfB2AM+ATgJgGHTJ9izEBUJJIpYdQc/1UTkgRMKywxf4sZwgXfpGr8DDcLsAGKCOQaIhL+ItvaoNUTDFrWxY20SbtrBdmGia9TFGlWkycbVa1ADO/SXG4V6FiLkBk4IYek9/ARAGX4eVxlWt4YUgQqRetAgiSpgxU0a/B4QjM2MJovfh9vDHfgiYtc9/MXphnFdMILdwtEAfCBQwfzSS/hB/N3CbsUN2jsXNfoc/MOeyA8eNnYFUm7wzFLbDaJlDWh1l55tiX/4xW0a/FOosWUJarB9hevXINyPXUHcj1gEK+Ck46t4j7u3SbQDaRZc7EB3mtRL3sxNWjlejR2EIZyYBvW6",
  "Sb2Gfz+NEZRw2Bf4kN5EUgg/OPdbCIN7NEDqBsLbEOrSXOHS0dzgGxLKqE+iG0/N3XIJvGIv/ZOxwRZM3DZs1p0LJLXUT0QD8HcIwPcD9Pq4wcC7fdioEyhtW09pX2/SLzAKV9DZb3avtuiNJvz5prH1QwN+h7ACMQxqCwqMkRjxiF8WM9J1ObXdRS5sT6BAkJQuhqj3clRnS94MzefkNfDMwzyfZK2NjWuMyrmBkpZ8uDj3bJkfHbODy/Jj5IPPOF04U3VsUt3Y5hPPflVZLtqI8E3RVduLPPtv6ewDXQd6BMDw9uMQP8hoHd/hK1uVoQpr9AFLbJtqMoqkqnxp61KoLMu4tgQRrC6vbaPcs1+qUhvVZKXY2V7CeZcnGTlAgIiUgIiQGHrxfDn9pwoKDC9Z8K+G0QlsI73AT07q3p9dgAGVZBOZ0U55ZPdJ+/Y6OY0xb3JgatSkgiITPRcAZFMcOidb1XVvttx54r8+v+MlBaY5CUanZRoT9HHr2pxAWWROLo5HC6/fJLg5RBhvEGMw5XnLXncKQWWkzq1rC8PNLzZsdx1Ev/XAlN38fBqNHe1SvFU3PvQ17EJ1huLOgypxHdGNRSnnrQ7/1oae9UVVsSHThxxKLvR/od7jgZnODw9SJMKYFLllpbZhgBmWpdPhppDbo3IcxrCovCPLXxAmo7gPpeIY5VmznNV01cmR1J/tJ35BReol5kGSynAPxQJYjyM8q9+w0FIAizX8YXBwEG6vpmlS66fXaKcb+oCGQOSnjPNoaExxGNuw8FFFDEOpdciEmgEtlkuRz7FDIPgrITdRZ6cxrETsZ3k6wfBgwYAgyHG9vELlIlsRASGpO4WKKgGpqtqtjN+XsXReeGbI5pmO2bdwF3hw+GaWU8e+62Xh9ApNNdFhjs0dDpJoTA9fAt4N6cnXGKrf9VOurSMWyguxnN6c4AC7jtEZs1kvn4Yh6+dWflWpjVSrMP+iwec3r2Cyh+k4rM0mfa1JCirniBQp9LAEje1tLE1gl4p230c9zPXVrWwGvlTDk0u9YyTdvBeIQxNojdjrqkmkKYai51yabaD1mvN4vtT1hXsOrxQMCIIyLNKwPbngjrvwglWqfa36CjF45R9YT81aPAfonqsWljGaQF2EPg2MFaiVD9to96qHfmaYicR+enkJUH5CKEeksSIwkCe2UNa8vQWQwcDLaAD2Hs9h0P4eQwd9CMeTGJYKeLTZOMmMgxONqYCDMcwjsC+x2Rcz4C6d8WAEpm+EBkCbRi8Krcxlipql5nhonJiiYmj+JJ047n4KNLXycwvXwNnKcAaG/xxVGQDTh3EEzb2D+QcqxIoKSrUKROtZdNo469ZbDWA/KHZE0MscfFDDB2g/Ig2QH74Wa2tx5SYiE1d0EYjvRGdyvMBDJJ0tYiTKg87uGd16sm5PPuHMLBCrz/J2ff8OZIMpMj5E4xCYRWcGU4ORmMNcljxPvOZ2/Q/uDZloZPnYDP18/yFDvz60K+VgjD8RL89HKG9jRwMEMmbjS1R7a9rP67APfDP5QyxrwwunfcsB18ej2sUwhdbuChHU3H26bb2hMIjjHtpkB5Oga8QHqozONJaJDtVTeH7XaSm8kKNjojglHbWFo9vKDCFXUT9MSzlC0H6CzPzI0Z9K2OovTZArtZyf0nQMbIVwQ3wThshkSKnGZRs8ACw0KCcbRXKmHUO1CINTzMieDnpzSI68wdRas5TfB9k1GtEg/dL5vDzF/cwJ4ZSielaEb8nKabkQXatRmMjl6WHrR+X1qyfq26B/HcTqwQaFSmWj64LXsoxmGRtT43oW2duzG6Onkqt6Vohb5N6pMO1Iz10vKhNBGShZRwcYj0ybNUrDVKCjQENW1KVIAsvcGnKlGPFyhsHt9CnciE5xCRJds1uCHOueRX52MU3j+FWS08mlM++Fw+AqSqctOxunaT60vR6wcKOWTT4yNmz9MM7C+crBip0/gZ3/5IspJhUQwTIvAAr6fRBV",
  "rS+msNyl0ifu/qSLI4S5cNzWjWO/CRNMYTW0ArH2SxbdwsPFswnY8IRUew7ieZ92IfE+Aa/IAq6vsQdSF0rhRKmrK1AURlHsFkULs5JgH25vs4pSYufTdo5SNFPOe/mfBM3h4E/24DcwFuQS6zWoYcjsSU2MIW1DrejBTUYEFEzvyNLrQzoBgWMHyZmY3T5jddhENSAesxhH219bi9Ah8U77DfpA36VMAPHS2aNBnkuPit9C8i75So9JznNgrrpIk9FIsTcdFUTpv6VF97Kk3UFafBSQVyWdiSP6QRonjCTtqF97dWR782GKUbSbtX40wONGYACAmzMKcnjnJ8zabR9kUbDxbTCCPRLAJlGOliCMe7ZvI7vzi4NBbXYO6j/PXr6ov7QE6iLk3oNJC3pTtJxG7QxIX6v8ospxemSmc+2xBNjcxHJWL5jOWpxIhb41Uv7+bK4uzNs5GhPg2izIZxYhDxGV4zoYQQmHLKYAOr0OW55/hIfo08KZU6GJEMOCxGEvgrtZPFttXDe6Em5dTOhudP7VoG8EvpQOPIFMPMkhydTjH7Fnxj0GvwvYm08HHsJkkh75q4hH7oLjSXERAKW7sH589dxo50gQRTJHNFrHnvRu3lJmOry6vbVrhSB/Yjx46l16MdS5M9E4UxaR5aj++JJPwgnlCkko2e0Fmhl+ZKhhRxRcCKL+8DT4OCNnChADR8CrWVNYa7KOFOf2U9UzBBNabAITggm1uMofZTrjAKvZaJZF2oDSKbTv+uRtOONU0pRjfYoxbCxyARgjgwlyO3Ib0WU0MiNXJzcgoXycRSpUdRoHI18byaHc2bsphqi6jELKU842DCcEbNqgVK+MPTH7BG1aTjphLwhX+SGhyAuIPSALCkAZ42xgw5iuMzqULZh3vkEmgcfHQTWAEZgNra1t7HeUezBqRHqBtc0WqhS9UDR/T2bt+11mmEoidekcLq8/cyRisp48xDsGhjoNf7U7B9XgspRjiX0vxFsyvYq8LbliAGadv3aS+5wk5DeX8miwaRXKezL4/Gno85XsBS4TUGoyZ7oj/aNHHNyrfivwxZWXXgM0tnCi+PIDbseWwCxoXfWrQy4YJ+F0jEGCypNDUdswn6ww21LuNjP01ELI///Ye/P1tq0sX/T/fgoYcclABJGS51CheGTJiVW2E53ISU5KpY5AERIhggBNgJQdiS9yn+W+032Fu4Y9YiApJ9W3bn/dX3UsYtjY45rXb+W0pSkJ/xXaPJYkbAQ100QxXuVsBORsnIvQrEmVRBQrAaGcfaDm3rcqRWJ0ophh2aZisZgDbWY2l2yvJRQGkLJu0ayJMIEGYDNGf+M8gfwXTiZTaHnQMTGiD2OePYQ3mUaI9ygeYHzqw7hAAuFSWkNsZ3STFYSWFKTeAgQdpPLFLBe1c7AnLoE7m6Lf6jCsCkytOD3La30pbF7nlX2yqA5Yvl4yQK4i/xlwcBRNgOIguWPG0lDeHAHleGYM3re01pe7tMSWwXOXJU4iO7NPCiEBMsGkQ3IgSnZFN3To7u7Een3gD9Azhyo4eXU1L2EUjqY/cOaF4qjGrcN4znB45l0gppypwcOjlz0sAzaYTckws3DGcICWxKhLoM70VG6zs9PtM/L2mJd2DLdP3X4kWVztWZHvb2HIrMazg72YZrIwWDzA4P0PeEh05PXSupt2gDc0lo3sxk74QJZh8Zri3HdlHagMUUvkCU0HbFeEw9PtZlQ47FR/8KxcPczUhj+lXuLpgmH0AkaUmk2kWWMTREgNY/5AEMFPoefuJwRgJ8QOQzzokPTd66EZES26A2kDBb6WVTjZudz2bdpDuqNptmgPoot4EJ3X8zhBAzsPdoDahXmWdgaLRZn9DJjoaWxSglNS0jYicThFOJzZ/GaG/GZW5TcZcxj4SggaFCKG1O5LmvXQ1J8+DUw/PWkxksaJLWIff1ZgIlOBQVH2XMnypeNL9MUr3VLH13ew+lNaI7MygVGtmhTFSDat",
  "0yDk1wxyEApyEJDkaZADlPBAzH0VE6KCYFIBB7cKJSm+onK38CgIZ7FzFfYJ5hZ0pBlm35JiNAVacM0oDknIZF3LjbDQZOog7FhKZIJe4xgDafMzTHfSnEcDoaZRwYu1Bc95hbKvTZGhWzRnBFbB3Sb8Cq732jq35G6WuGzZezSXuT6k0RxgmC/2oYxuPplGrphwbsbGxG+Ugy3R/gc9uXIyldzOYdCCFzP0rUPSIBOvcxyA3goLmDC8wkIeDBMjUcqZbXvo+sqGoGPFQn87ZtQ9CYiHuNUth3qF6q7ISRNzWlkj1o3lMrVW4G7YIxeEiTZJlTrVT8LN8HOtwkIKHK06nO7ZMHDymAAqnAnqlKS8oxbhtv9MRr+hnryCP5M/k8WPE4bBIGJcaSYYmqOA5FaxtrKmc5UpNgZrqY4K61CVDCUhAMN3y4pNzLZZpvsXoXde6lf5tHFhhBKlW/TOfeQj8Qr9yOQqITDOe7MSMQ7cFz5rSpZ6I/v8ZeylQPZSVNlLXKfOLOScXtXPad1koK4wVktF+3dDnS2RYMkTpqpw/smJ2w6kZCqnjumKnrxdnrxzpaWUdEAp5eK8kNFNEByWbJHd6Dtl3mLQ8HOMtECjHjyX94QSsLGB8y2vlhDspe07SAwnCvz87gvXSzH9KNbxR07YUv6io0FJd6GMEZl2TIU5Dh8vBGoFQabP0MZIhcAV9iY3JRiYAONsOd+GIvxKRfPd3OCH8WaewZr+4FkdWSM66xXCN8Ei7HzzggrRLyU/Qi6WVIgoGya+sCLsMn1D+pkaI5CisdGzD8D0h9GgVAm4fp7UZAh2J4qmqzMoPslCC1VMj50ThOYYimnzW6sGZY0kLzDiY+94BhxgZNDTR51H91pV6CP708y52LtPXzhcBZcImqzO6KNldUutTE8zaCNsyFNMMbcyiLtRr3qnn30SCYwPIgR8q8aWScGeA8seeIRrJnbFxsYDzRWqO0Qva+8//kOiz5rOV0awFim81so6njTMi8US1nhRKQ9kUuFA4E9wqYM+52KBQEesJlLMRca8KVopyFGO0bLpRTaIfv7pCMNVshQdNrExaJggf9FWnW6ipkQ3OgVSy9iQ/YGQpEg7zUnraXBrY5NLmloet+92xMu8e+231ewInJSO3faMbRCEoFIikoJApkgg0yqBjKS+JHdCjDC9UmQmOGP15wnjyRl2bjinsi7C9ewqdOR7WDyCjIiw3GQva3EKuyj8aaCrq0snFIlltc3VI3hPpKrJHW5RoduFV0h+R7PE2X7R2t5GNwN/DfUEtMnxP+w/QuLCr7PeZHyvH0OHHI/vinqc8BGqlUGy5RV2ONDikBFzIDYnod1JA6oPvTgrR5D8HzNbUyqZz3aeEo2UPaEuuMFP3o7PDtZI5Ggq+yZ1e4ufM1hgaMEmFipASvoEvSJmYwXiyJxun2ERydZVkvVB6iYYlNOdMwxg5Uu7YUW5NTop110uC62/XG6pj5axa0kvbZkwX9pNR0obFdQQL8fi8fNaTIF0vEUObcZQQAQQNzg/EkAgNc2DdBJjTB/aaCVgCHudTGc77hzEdIzPNCZfIGD0rIxV+Hw2KSesTkExzlzUmjFxbGyobAVhyUUYEIzVpYtyBqsKAcGBp8IDuNQ+mBugDBb2XNVq9RerPGsoJenYBCerVUHEI3U4V2sgUJkHoDZzHSca5NxHjKSkVuSsI+b9URAaWoPUGHjTpKWjWEWpQjVjBWEtaiXPe8TilqMD8BhtESxPawabD50buyEw5sbgXXgKRuxTBvTK+LNHSi79ipeQ395rJlAoaj7yg1WfV+uLgfJRazIlT9VhdBnOksLjnGk1NPb71IcXIelc/NnY2RI5/t+yujJvrBn+LKNYK6RzFYxMwF0XF1u0lTAyBi9kk/yTFLBK4FhMTjuaq1bQsuztXAuXFX2ZKwfo1J8pP/j6xcJ5TWeg4t3m0GkBMFQNOfx2Uku6lsoQXgKbBc6hz9ykLEQgax3A",
  "iEMsL50jYD7/o3Bpk+gGQyAxBkRYqxT9bzn7sqyTBTDLYxnAd1CBy9FAPKU+McAuNkWa1WPkStUjQNrAZG85fwKu++eZyVWFm8SCT/878BO2ML6dZVRWFBgscgNYBcIPQTV+5xmIZjRpbSrZ6vEq0bKS5CUCPPHRxyDGbTueWMJfZaEEaZ9W9bkwrmcUCEMfRpeWpErSJ8Mr2C5D+HLhjGZLobBW8cQ6NndlgXDWCR61eJznvuCBV38RE2zzVrgPL7wymKFkhVWoRoMtRmU6oIWrJhjHWubYAOOorTJJ5N0WHLcQiFc7UUC978QB9bSDIfmBYQ7upHghG3VgrX586wYXWDsg6SRdl6QXN2CDRyfrPtgJxsB6YoyB7Qzg50JZgJA7H0+zcZxHGLZ6K4M8G8H34jmQ/ImZejJIrrb6V+6uhKaRgIQMRchJEOf/8R/n+FpD7Bs0gTE6XDE1TLIrkThIyWQqwdV+gah2fdRx1oNX4DTAWdqigDq3EyN8WXoBzKbjMjrC1jBKJkZEMvnxp154d+fBw0e42BFWWabqCx33bZZexlOkvi6VA14eb05z4mo0t8vghmjgROOR3fQsiiTRyKbepVHN4Z9p+ypw0XVOPZ3UwY5RfEAPzXcq9MkEtOPQpyclTwK6VFJffJFgtFVg03nnvAYXz3DFEFR2bWvtmuCF6sRcrg2IlmYa97okizdinD28heU37H0d1yRiEinvc5RrHlBHrrSUhxTFSumbmPhZJZmVJi5w5GSCENfvIgzWRIfdqIb5SskENoo+Ux5hMETqF8xgOyyCIbVxiZVg0WDymlBbMdbgsib5rw/7F13bHSAxfqBfwhpU+M6D8d3duFWEV3R84c7RD0g5fWquIqxia2OmlUAhYevvLrHflTo/qYe1Yt++GRFgdrnpLVixuteMvgW6JB9M16UwGcIIJxsb1heMxBdsxhtjwd8lH8VAhItZDrPxBHNkNNm+CDECuXu70EHIsiQLUb+g6ALvn8zyuzRLCVXpjlwzd9I0djfSUH8kXd6Ry7kdc/WPWJHPcwLfI2xY65KslaEZiIhHBTIGItJv4ShOeyXypThMLFlEgWwkamUjeIs7LHuQ+thI4NBFt9OW4yjfl9cxzrnTpkGWH+FAr05bjr18X16HR0gILt+ni/T+VVx6/RVfgnHig6B0XM+KEcXrCaYYtfgPWBVmjuYqfuJVBGYa01JWpjSWUxpqynza+X/+7//r7J/51w+p2o6eU8n6cQMIDg4qGW/SyOLfccv4hT0jSC9QAbI8ozq1xN1jsSzWnGJZmA88n+5bmhdfrmX5QYP1k3Il88WQL2INGj1M9yhFgZCKwsnhhNgFU7xwPyCMuGsmZX5K/3QcSTmE3OIdwnc/KyhGvRpCXg4QqWE/e4exCKMm7WetQHS7AWGT/8zB0xTJU4lPF2EnKi4tNOLA5dVKDErdx4QvtxKi3hgfVxdgU2q4HAAiU6/azsW9Yz7MaA9sGR8oCkzLkuDSZiVijOimcBgOhjG/RBHO6lUVHZlxIehKYEklir4cvaMDd/pkk4/IVk0xPeiI/f8scocrB6hTIPwXK4J3GpBl/38QUfPhLw2k+Z9YFRVXYUdGLI14RCqLujHT8fPj+4W0CCuRjH8I7bgHijYSYSbCt3E9q00L6YvzFHI3EeL7nFhKaVKRoSC4hxGW+S8Ppyn+wuiZJpv4/0TP/LeKngmnnHKo4mdMPqeqaCXKDspFe+JSlD48gGEYaM+EmZ4OZlHPReAIMgKwmXOazSZUhRCxGHtunG/RX2QlYHqH1AXJeCyiui1bCHxhkAFL2FKNLdzasHeZGcBtYniN3Sp5JaX464pc6+vZYAYEZrWNNaLiB1zeNkt72NRA/CAJZlOuGI4LxIi4Ba3EV6kSI0TdvyksFRVjkNaPwEEnhEvV5PHEoqcaBeaSQRdHD+Q4m8bF514YevqXz1+kaxwtDaOpjiTNsExadaW2CugyD5MmCQt2co5575Wn",
  "f8BX+Ci4OmsgjtnN2xBu33lk7hQ48sVnmQmKnnwaKedh5CFqmoKo8tuP9E59bQnlqpTnvLs3191j342d/1P3/Vc0z/r7Qq6S7SiXAgfQMnPAEugR3pV9U9ARcyNPV6jLc99Mbdl0P2xvd+h//wByc8XqOuIaCRwSaCFWrwoT5eDuzhiZlSWKerPxovEYZooTOgkI9B7VlsRetWDZPX/rydcvnz+NnmG2OD8TfsJnUuOZzRfymUw/sxN4yVbut8WdAQ7Ym6sr7ezrne3tYIY46ljUCF1m826+O/+2m+zON7uyyRljm8915v3Aiz01c1YnnjyHF1pFdnTyo5gWX4HFlEhPWioGmKSiGuPD25mco3NLcEqiy6Lz8HYAXVn8jRJiZB/mOssaf5ezrAfh546bzrAo1AWolCA6DjuI7T61Mqx//nCA6rjMflrH94KdRm6F/iPzWpHBJ91SvyfYaZRLiR7Bxz1vHox9VT3X3DUEahVhuFQ4VZtzbOwXJkmiAQWLr7bQfXZlUNqJQ1jfvh9c6o30OMAVNx7a5J2xNWxa25rcL7xKCoFbpvFzg8bPtf5bZRI0tVMsdV69jmXPkM3MBZtx8M8qVysvynDxt10COe5gAY6/GbCAI90XZg6KyqCSbUzGYumA4IfNS063z3rERKR2bHv+iPguKptP3lB0NY5NunobYyZqPAgKM+k0kH2EC/JPMgdJ5ofXDT5I9yRngnvyT7oOwnTEUaj8nBpVB7XuKruMsUwujrMT03ADrmgQy2JXsBhoxZX7Z52SISq+Mx/CsSiA1fJ8//3kxx9aOW34+PKzFzGuIi+kMMkJBzU70sjdqUA798QjOth2ndDQNYJCVS/PytEJYdVcbmXT0oDg6OeRp6NDVXOlzNqI4rVILdHR1dOSKUxOA/FNMnwhAqpeN6vOMEeMLbeMkdXkA7a2lhGLDE5SNGFrzKH4WTVfqZNlmF6oASnAiQZEmcGScUo+Zb3eXIVJIDLVRWk85tpTa8Mz5UOUVDCSpBGHSMQNluGHXsuYBr7yrimYU1SoEtY/KW46Hu1ofgJTbvwV0EL3RVjCgd0sQVfC4I2aUckjpgfGmAo5xqGogaXZOJs6QGv6mNxGI7maziaBxA3JQ9gMTQOqrivqI/mQ5lmbjCiQqXmJl2BAsClB2bLMkB304OcsdQv9QASXNNXSMH2XMiwTOsmRAO09sqAKBWNREwNyd/eoWcnRonH9FhGiMocEi1l8tKgxeS2z8r1WO8zxCK7DaHmUjcO6BLJ8GH0Cpl3y1KIp9H9dUWcusnE5RWxZH0Rm4ErIjXyIrGop5MY4G2aoIgg+xxMF4hPCLYAyUwOzUd+/e0ev5EM6MXvkMlEBTXXe3/eamZwhgOWSIpsmtlf5aYQkakD3SjGIyUfThmY0qPHDefd13dMG+aIqR9TJHHUyhSlPBJhziwXbg9k06Zw/vFUgxPAoHNVF+6s2lbTtkYzFiTooYp1L+cFBB1xg8DPgkZ77laAD/hKEMlENVKzIstqviBP5XjUqKpPSEZcnXEX1uCwC5d29nI1UPoY283f4NAjjlcTmDMw3GE1ZFY6Fa+3/1WY3Wu77ZyRKpLay7HwWSD5MPxGPDvYx7LjEIbQlEd8ozFFrFJo9x9OQt/VUt0n84JCn80ZclTAosk7Ka8vDpUNYyRI8/8D6u2ZvWKFSul2YkZWKVzXBnNRH+wrj47SLVUSRMo5nQLYo2WHAlJE21EgkQCTAlxAZ5Chd64WfIsR3xdSGaDpCo14Sms2UY11fD1TF11Au2A9cBXb3k+c3iVkaXk5IV8MdAf+xc7iQhZW/V94WuPvtZO8DTGeCXsFcAhOyUUQBGHLhZ3TwIBxTyxFhoeIyZ9OpitIyLLPjTFWE3wY+ezWN8kBYYbxJCNykzfGhbWlu8QO0vAQOkCCyjRHOE3tcBtkIxWsdGCqYFXtidCoL7H52JlGkZ9UviHRVFJAsRQ7/4jaCFbFYg1R4cp3CIsKUfvfd",
  "9is5n2jprYMpMr7O737Cz/7kPVZiprIrqShBmCcEmskZHeYrfMdcbBv2xrbdTq4FUKjGXFEyRmiBlcKTHGYsYsjFArfRqB0jtn1TmLEtbWAcWR0OSWGAOMgN3lO4Oh0JwCMjuLQR01RoTXBPozclK23B6Gm9V574yzBbsg3/CXUItiQ9g8Bq+gm8A0OfZCAvkregJ4y6x+Jih3DxSw/5NXFidicvRlu430vzOKIqb4bZR3wez0W+1325jWWE3Y557SlcG8cYYZdkhiFCWh/0o9JOJLZcf8++WRMZYPcYdsRkkvCMImAfnHRl8HnJfCZVtjU5oPjjVji3zB8p7Q1lGt9MqWizMndMhuZj0tzRD+WFWkua2SXe9nsvS/m+1qbYrL6w9XJhARQ1vVuS9sneE86KjOcF2dtBBqRxwUTM2q6lqglLTeL2oYmvXE2iRZtaMhc0VjrIW87bJCYAkVoSZFSz70f0V1Gm7dKkHTB5QXImEdTEL0tETGP0p+RvqzXJ4U45gOx3L2pdR2mcc2pkAlQthZNvd1Vcpy67Hbc6Dsyle+wHtzdYv5IimzEU/0zQSBHx24JV806BYIqVRoGNeD5Fxd2Kq1hzHORUpKvKW2s/SHSyc4s4rYTsjcVF8FJPnXk2T2l477aK2bgjpXQQX4TxFAPigBOFxs9kcn3Xn40KDNkoSCW8y5kayginRJA+MuvZKarn36KKYKoLkgFd4m782Qt7ZoV3LmWssDbFrmGXlxxIS04yPXp8dNBWmRioncGeugmv4z5tI4lsI9810TDV+B1v/+DAb8EiHtu79Mvbcj5YXUYwZNi7FsAuvS0GihW1lxQxLuFmVxREKrdux6OImbOOKGETfl1KtBDqqojPh/9iov/HWTyNBjVq40/Q9gCzF09gI0S5s/P06UvnzRo6rN3Fv+PhukcfbQpPR1O2ZVyHyUSRYEVSC78tDRIxhuSCJs2JkjWHHoPVhWZjZrgQpXvy+rESRmVDy/2xh0qUpqiG2XSGKajXYX0SzF8yQjmUpgE2pPDQAJ8/fbUo0bvl43tF6J2SNFJgSzILpzIaQUZjGTA/HJb1k2y8dhrWstTYO+y49pBuweHESJsSfoRdb10aVwQPMs6sBK8rIzpYm/aRsl99m1Mos1gVSQugi7B+yHnEAlGQQs+VkJcW4XC8+I/YyhX2xVy6UvwTmUjqDe3t5s8Q5qGoHHFe+jQKMQl7bIS1s5AXpTArbqjrHHggL4/k5VE2EF4d4fvhSz33K3eT/zQDDfxN1RDjhenv+arfpUrwNJcmziMczUfV6DhL5OAZQQ5KrWsyrZz199tVHwiD1Gk7gygfTeMJmuDLBjhe7asMaUq9Ae5NmMdiYzL+GvLaSQgaYg5a5pRoA4VsgcqYJK21bXGWrfA96vAlIs+0AkNkJalg4Pl7mCCFHrSyYbQo3ZcrSJUYZT2vqgn7Dexggl4pS+I3a5iQQQX04jIogD4SNUTWXcOMnSgzdinxMVGK5arsxwS28jzCVEr3lywBchNFU5IzJekVZNHtiCdRi0iEvRGh2vkvGJ2431MaCzbOd4WaZ6NuMmHSyUW2jxGVHUml5KqoYymvn0Qj9MlN47xy6xXahYawkyt3TAFo/6LuiTezMcj4G87xrJ9Q/GLliUM2oRR1946jKVKHUUgAAPKmJB7NyaVVOkJg3opfSfxBWOK3QEEwZPv47yIRtxKyfT0O0ycvXKXE3se9Gw4G9HaNwwbLBEh1SR4VeHaGXIKjsNiChTmufr2XaDWBE/WThHmr7Zz8ePwvkcKKSTJSx0ka6AyHUEnQ2t9fqDDndrVUSUPSN88K7TOZT/0GRZI38tdJVMAJG4pHPBiswl45gZkvnPczEHjxiQP8gP+XimnWFAAhpgDJ8sifHm4rCUw8s3zUR7AqMYb9iiEeY6b+BWh0YaovJeEoty69z9IYziSmtauHUswyaZTJ/oplpyQbe8iPX+0cgLiDN5aP8wMXMOF9Kky1S8XH",
  "yglnO7zwtHKqATxJ+fniWOViewhFhVMGQLeThwT3i3gfs5VRnBVLJSYRa1J8842oSWG+Vhtwf7/o+xV5m18AosJ4YTzYik8OOyFi41F3R+tKPuuP40K4i7gOYjl3cVfWRUtEoEgw6GbKJNFiuhwNfiRCnWMyHVX829h4YDzFbqSyt2epGu4KJ4n4/gzRM3hALXPEQYYOoVkJyWtSY8aud/tQjE9G/J57GaDcB1fwH3GFRKxOJipn8DXYrnAF/it+y7Ec4WV73OreCYmwnUFPOysLEbVkGHXN+/btA8zHN+6O6G4hNiV8F88mfxPdCOJwqgfextRn/VBADAAu0b/imrJXscOwxYShk2aF12Lq4OOkG6GwFyJh1w3mfkuQf18GQXq3HDllPcRfQhkFr58qieVM30VjGfTgJvcy/0xHyUv7joVdJnVTaUTinaSkToxgN+vCGm4Gd3OCbgY2w03QRzep+uhmwitXsjoKH5gyOUZUYsdzi7BPYdXK5+SW3GQ/eU90JabKPoU+hRhqy1be3Ao5rjozZI5YkKsXhG5F8Y9TLMLnpW37HkbO+p3tIFnykQfGRzY2dMCg+fe336OjV3QgwwBdU4CHD4+7e2OWsaHPc19GDmJqndBxgZicnhpTZUC8ERabjPgiSs9XhIeOoNnEn+I6X6Jf5LeD39+Z/ju6I9x3WDWB/wJJFT34CLp2H3dmkydI4yGJTebuVZyd4Z7TFlTZ8oqWnFrkEuVrSI1kyOVSZ+K/wg2GDYD88Rp4bJ1jUpqDI7jv7v3cV+y22RNZwyLRQupcPW0wkpKzELtle7LiCwnAefCyRg9I+gnNPvqeqnfnIbmZyCm1dEkf3qaLtvS76PxKKbgIdXqFhUuNANYDtLypQquojufxk++2GwbzjgJBB5Xgw9KYksX6/Wma0efPmmbU0PIbe1B2fC1WzjEyHIyJB4ne028LNjKXqrB/puZ/YEZQrjPxXECkYf80jhbE7xgYb/1IVVpklhZbWCm0Q7Xg/rQ/WMadlr3C540TqB3FfIZtR3FzNGljdkDYz2uDDsX4BgKbah6MGZlK0AV2r5Kxcb5wtYN5DsQn7rkoBM8jBdQy1sAhy3MWmMT0l4RBlmPOJoVZ/IL2kOlOtEWCcyPyIFz0YPBdDMGXktakWAjoJUHmtKOSf1pN5wgGYwmuX2HX/WBCtyUdURJSPOjMdXiaCNwPmAh3JEMOKDOgM68l5ZzWZt8rB/70XOmFh9kvskHm6mg3zdMDkXHRUbkXgchD6NxXNDCC7HUaQe9UiNxGaoEvouv1lcUZxtOpwLt5KfBuzoF3ZvQ/PgMriXIjKiAxeUiUKCGltHnXpjJ6IUhUoRYwSG3WJAZw+cq9MuOqxqk0R64IfoQ5zJgCG04MGCQJdTQ20mJKMhqBslBHYYhjTHjpW7eaZcS6bBc0vmJborvicIG8BBrD5w4me+9ez/Iivvy8dcEV0DuEqbbVj4obFB6kyXS82lo6RCba1/zAiFl4eAvL0a8RXYftvi20Kkq2sEOLy7EN0hdUSroreQ2WsI37LuuhrgXIIRC4qGGdlbAS6iQIDsusjMpOfzMou2QEF8NQlm3ceoroVnOsqeb5csPcu4TV2LByO8sW7hU8GlKU5WJpGSpXNIuuDp2k9Xzbb0gUaiL4Vf7dPO1sAhoj9MUoxAAHJRoZh6p0hOis19GysZlkRjlu46Dv49Pyeim3rW+knqkRP/uCJRETJ3j16iJfuCKSelZmt/oqMFqLNNfn374yk/QWTWu17LSpFNvacyZPLpZIdiSRZg3Pb6S4UrMpMf5+BkLDuLOzbWa5LItan1xjJWVpfedtUzaUNc45hToJD6Sq0UlAoK36UEEr4ShM+8CDYIKPUsn0byX2WWlr9rt7fU3C57UZikmYloD88IpC8uNMxPocRFVKbxp+JvGrgRqPqZ/9csY99NRBEl53dvqGHNAvbTYhQUiFZ/iMo+10ohVcsdKaoiJ0l/ccX2d2rbXU",
  "vpmkRddYl6Kcx351a4vUrL4WTs71DGZev+aIGQK0VXZYmXZX+OUm19I/31dplmJXDA3nPjBLWH450T1XWllpBomVrvKxx7GHIe0Tz2dTDLQ+5DJz9GFbdmKbw4IjHKWmv7LC3uR6gPVEzMG8QYCzupJ4q6gInzaK4lAnfQIHFutkksIhHQomVanJNJXmbTzrtlAeo1BuaAewEHX6wRCRa4zqeCqlQNnnkF+3ZYKBoSJAgwszt2D/w8EbaWVWsrzMJBCRf8AjPgPRtU2OjLBh9RUmulGZKff1IvRcWgcJcyCjm0D7IlDv9UcEnzWHdPj63esPr901eg/d37WpvDTVNRN65vMPb1+n3sTzdWB6uZ2VTTSKCvFYToZXY6DwRRXSpbau2hKRzF4o6ECyF3ZtKZDrqh3M7IDCC1gtLchIZyuIeV4OYp6XgpibZcC5GemwUuyQVpja5O86w2N7hK52GWQ65xjsnrQ3kuER6blKn+cY7WY5xoi2r0p0kloj45QhIpatrmrORJVVhpcUDOO1mu5Nx3LaZfjI3tsIY+SsNOyl5UAFlcItoy0J9MsOeSZDgiYE0/G9qIDqlfKMYHEiCunjc7CUIIjd2ZAuxZlonVNNLqBziy8hDaz2+Lf3ONWX/a0CtKiQ80dAL5Jn8MLVqlKdDA4vjvMrEoelWwKPYQ8kjhprLDx9M8xcS1lypIRQoxRVxALsJ+hCpl7kNzHEigpkRV33t8zA6wsE/y2Fq9GHGsLVPsyAnDizCYZ3BVyFPv0cIigfJdypAsqMgOV4FkQ/KVeEUqcRyXw7ou1L00k5hbTeUW3nJc2FFe3C9XfnrfwCCEXyIZt05d9vovhqWIhjdVHj3EaLyrjJud3vjiUKAumunN3ImYy7fTgibz3lfXYD+axP8LwNpwe3YMPRwU90+vqsDPGsDOvPitCVGMSKHVfQnS9kgLbDS2k/f4rrkeusxPbwWhPP037y3r0MFtK8vR6jqjF/W7xquV1GJmi0ZSM6c9ccABJ+NNZoM41QKOApygnWcCLzLzDPzC0cijV482ya3GegyML+IV77kmKB9zALaCMczktL7BNkTJdEoZzDaTwHynQQpvMwcKYzBNdNOXa2JPKLI07bTrNO/tlY3HpuQD2+w63v1X6QyV8J89HFoJ8o4SMziKGhJHZkDUbCFsZSZ9ezQoAvPpjbZV/Gxrf/jgHT7G2mb+DLXAICX66nJE0qhcg6R7gtvdsCAUI8vrubUzr6XFCxhcGb+0hv+vVKhwHoHE8rgMQV00kdCHFDtlBx6e4tT4tZlXFCk8c6zT2TYgRsq8yKaa9bb/gDm+drWmSjuYPnGKngZPjkhRVaHLJ8SnBJ9CyIzEbQniuAYTG2K84LQUuplZInFP8ODT9FjOXj2fCBOdtGfCSsBYdGcsU9HRUJv2VIIfxpRBPSL92nwNUxhHRLhA+6Z/6ZRmCsph/ESAhLkowYWE3MnpHoD8pBPGIfCKXbOXmUz0IsGdHHJJT7Voc+1Hgho6g+g0OqCDUZHOx5NVIuQks/axq71gEY5FFIiR7/Yn1mRULEusNTlu0VgfvSzuWuvc+PJYRIU94LO99Wz5oM4v4ZWElaVCPDQUirXETEY/R1lC6/y27qwr+XjcemF6+mcXRJocayAElTpocNtVLN1fj/PqxT1AkSWuySuM6iRvSl8txNom/RjYU4u2sIuXaIJUu6NsKGyaMIDpdIVJPES0ypYIFGBkUiDcMUc/xXXJPHEy7LP8Ud5akutCtGBlcKJ3GhnMTiDrmKC3IVV+p8m0zMhCnXlfq+W4lKvGS26uIF0yZ+atmKFGOlKp5B0VXq+Tr5xX45gSbt7j3QhCzPxhGjtEjtNxX0awlemp2fI9PvvzDlJm1KuUnXTrlJZSKNBu5Pl9ql/idTZg0R/cRS+UsRtPW5dv++GTP/9YVLYfyIUK8Vm/rstxqYen6zDN2UEoB5ugrnqEKFlxvt6mO7GWtLwTXpSO28FM6d14Vz",
  "50vDufNKOHdE4dySDss1XUGCm+CT0uVA43mZ5BrBqfdQXa6jRtVljUT+JWn6lsIgbPjtOjtiUx7rermrAlrSjCEuSzh/SRKqPR66JhKK2yu/c5+sVPs7cGX9r5Afrl7KZR8d6V/uKwyaS0gnQq0CKLyJkFVRCB7eooUubHTXxot1NIB/FzFzeeJQ9OUCZm2uAwY+1ls4Uu2aNlNzimpqTlFJzSmM1BzhfJVh7WUfbIrmkLRiDkEChQTIKC859QgF7QEmIvdaw3ga3t3Rj7u7xmrG+NQWroovzUJ2SbzmAsuiOq9YMiREqi2tUcsLAvnoA9r1nTdHP+2rnJicwH9lqVwZI/JGBXLt6XcYm6mGh8qPWx92BAhhSceHHpVrStLFcO7qr1pxdsLmqXpQDgtw9/bFIODdAWbv/yrq/r4/OjHyO6kgpRVvZG/3GDbklspXoE59EiUyiR50RVWuPWJAz5agtJrjojqbqsGEsLaWvpDPzBfwF5GcA8xfJXa7FaOJnv/MZkUPSA/dlJA6XKgIi5cYt8hkTaAk0mYN916FVyHW0wWtAmgOvphhvaQhkrSrSrslgKeeIHS5Edxt0xyiM8OPTIhzaQMxi0E2x3SbrJYm4tKYlEvXxGClSx/LLi3atTATBL7iYGQqxjuLbS5KuTgImXWRjSdJVEC/s8tL5BFLiaCUTCuuKdMpJWlbSF4ptfAMgx1hSQKU0iITCTsH8gJE5ASUAaAySCaOimgMSt3F73SyMGPs9MxVZbtlVlmOdTtys5jp1//82mtt9nz8g+ua7j3cwYPjWk+JZ+iJmJ6I7SeMoqioZpLr2JCGvMhA6Tiv7OKx088wxx6IZhKOZ4/gvzGoKgHpYxqpgYi3gAl1XCq/iNkPmHGB6AgnISyicfYJdekzgetciK1JgE2XMSbnynLfgrTJwyKQHEXdskCXQ8KaYxMEFA546zN+I0JMwTdaci03I73Nq6NEtBKqqdvtujgiV/iKcfRctATkUhEaXVOQJAgNZ2VoOSsXu5pJpoKT5lzrHitW3JI8zd8MVOw1SM5YTzRcxTce1S8YHmC07tKEOznnCCDxQEssHxqh6i3ruZFom+gERtrG9XrHx04eDIGEZ9PPnUjGMD/3A0yq61iJGJjpaU8AGoIwbb7Qs5C0wjS/iaayyL2X+LcrX3Lfh+Fl4JgDLyhaVdZ1v4aR9BFmMZGyALQfdVV/Hwvlq3SS8/JJDmoA/cWhhqVb7CqSQVKBjYIs71mgvxLvWIL+BqqFj64qqrrQVz+VWq1tFHTuuhYt8yHuxrxJrku6Vjcsl3kiHHP2XawNmnrobNTfQ/ane5srj13SzRvqEgw/YkEC+EKK+Cgi9mT40ZeouT+loDD0L54/v9h+9vzl5cuXj78Z9HfC5y9fPH4ZPn7x7OXTwVM3+BGe2okeG09dvHy5/fzp9ouL/vbL55ffPL94CdprjLU9rWK0BgE9RAJqXvnP7XbgPn/sGqUMssjUQL0UFGKjbk/eE22nTZV7NrdfwH/dTvv0j3+c3Z1ubp39c/DPQaeH/33YVrVb00666YpnsTZCJPUvRJVOksPwM/MmkNgp4SxivUnf7WC9OBFs7D0AtS3Ofwh/8ApgS8W33Rg9rUVX9TvW1YQ2PdlGj8qqdKiIDsjPp7FZckj/fWYI1LGdQa2L8Uhg7HivG3HFYfirjPkVzbeSeB45IIqgyPbs4DtHZD0Z9R8V3hdoYnpVmj+MUUnwKZgA+LQQ2V1X6TKUmnIRxYnnhVux334ePVWdhYnaebndO394W3z7fLtXbLpchc3t0FuXSZZNvaL9HBfYuQ7H7qZX/A0eBMa4iX/g82lB4FoL4FJXMYUT8Jd/T7vU5e6e7ivODfBm80JIRc4SyrATgwRtNMswydfVu/IjlbVCYia6/jvVbaLNatfngA7oafu59Np5eTkuyEQLH9aNybjpSqs8rl9TPGFmVxLjbVHH0Hr3wfZioUcyjWWXqL3TKIjPuvSyWJXb",
  "sCimnXOGRkNJNZLAZ2RAiBfueTAsxkkHvgsv+1TaxfogtwC0ix7Du3pGfrHqg1Fn5G74IYcfijbYhlekp+7eo+C8chXkDVqcBYP94acXKE/Y7Vi1OHfHcbrFOLzbpEjJdpc9VT5HfS40h0PEiPiBFxq5PmYH2l5jBqrvnf7nt2df97BQr98OzkHmLH0GI+EeqyhM2k5YI1UUU/7992j+AdjAk527O69yrYuMFhEagZeQ6+NWKdJW0fH9JFF1BM7438iMmjRr38Ca/zBDkyiXHWZIDj+oXIs4qRCFQK6rKTFRQpTuoQtC5d8NdYH6bGMjM/gtiiEgeOaeG15toXAwwfCVB/DIME4G0IaqyOhlhhS+RqqNw1WF0c5MOVDSWC93olIlwnJ19havPIxtY8NAfIVTF0E3TAzYSFtz6iYs7dZMWZB3gawUQerDtFSlGUmnAspVlL9Q7Kw+SxSMH6Q/tQxSO6aLAUsIICCgnfOAJcAu0CXsDdaeD54A3Zat/D0lMckFgXoOPPjXbDoCmTvGisfz+ArdNxsb7jFIl+9Bk77iW7w94foPFBPJEqy+EWRTarMdT4ZZGt3Fk3AA/8kGqt66bJrUJCwiXfjBlF8aI/GhOsCe64lUzK0xYr8I/KgEmvSp5gI8iFWrdGv6AZisB9tlLP+BNGH9PfV8vxhiAU2YNdyJU/inhxz+9XQKlx4dxk58jJ1vx8fhoOP0Mf5LamCDGFS3S4w2ETBJRTbuZ4kjCzWJq67wbY4i5x1oelPnZ6w+7opa0NQiRSPHI7QtYDpjH+s6Y8DyCKaVKl9Bi61HIJ+onrmv0K4dTSmYmX1AGKE6G6GzRYeotpzvZylpkgcwzHHkePvpYJrFg/YoG0+AYk19jkIRA6GOGL10PB6+3+L6V6znmMsti/0eR9NxTDqBhxzLvQKNEwmimF+j50eIBGrU9VXFfym4jvRWOLFUXZiHKObxB/2KuIKYoqoQu1oWrGGpDkckVDNjc5gbHHp/hVY16FY7v2ldI0BSfpFNQHtq62i05pfDwWf+0O0o+tyJFwaSDRyVNlyEBi+nUT5k5Oyi+3OcFi/3p9Pwc+sSVsSDZvsYIyM5yxbK05umQP07Xmm7IC91XbwahYXnPd2KBa3821Mf/oeEZi/HmO8pAiTtF962z9JuKvrEuqE4vSiJnsz6oM/GE1G8LAV+U/9szg/2I+8Wz+kvcR73k+jHNPmMlX3DySQRe+EEZieavoWZKNDVZc8FtNKgGMOdTgpkDlVG4BmzsFNDGNBdZjeIJKShRW3XJh65YJ2VslbrNFZs7nckru6Otj2VIxcukGpYm8pbujsICOkn2l5cjrjX8nAZ/Z45ub2alYiMdIS6uRMZSGKscOrRrll0opb8szL8QC7rLNWLWXqmZo6YjVemqXGKPkGjUoJF2tqzCMVEUQgK5AalAMhDT/7RWWNKyzNK82mMgsSSlfNbfqHnkmaAdtGOixM0mWRTSgfWAnak1j7koJXbne+e7TxdmETpzbGz4RxG+ajIJlyeL6rE4MrKIjhTu6ah8Rwx5F2jNUnNPI71xMjAOtueoL7k+udQYZ9Lqo+h7xhmq8vQYQfH4Wwyo0JfRPzbSTiB3hIT8ZhDBM7rwRX897t4Gl1mnwLBGXwFKBlOEkWEDaBnUDZnbEQHIs4lypx9yb/g47moUUNRaCCgMdwdoZNO0Lpp4MaXEofnQtizAyMo6dnZFkBU7NI0WocRlYsaUv5AxgUQHr/YfsbdczuxtR0R6vDwqXMIJC4bxYSFWGVJ4iVzs/Cb+9sCJPGVKCctODK00tcMG/aZCAanHhg1FisJ1BHIy0muUoKzabR1kSWUYzsbo6l+T3ovEOLjqrJKoGeI56oepZpIk5eTT7sYVrY1JBtnZ6f13LVqlPT3hAAh94vfEUUF0hnuiMevX0vu/G1sRIKA8JOQWDEjsaLtHMFxCBOjn/GefLEkEknhKhpxJQO5q+i7OLFwpIatb/vTdqmnhuQG",
  "csyPJ87O89bTTdFh/ggh4fIOp6u2IAf3dGHRvcq4ShLdkiGU3HNLh1Q3krfivMpJb+MZbYsj2hYnlMdVP00kajLAOnT/iOUm6jDV/55kk63ZRG5RkMTiJIStRHIlFZMSp6HjjBADgMZ0BWc9G9HRRhB82HvoA4GjZzgo6sU28fmWcxzmBUnKhjQoj8k1kD1oXIp49jH8lfSLvD0OL3480fHRfFjWqfBnUINHjWFQk0JU9yuifFX0AFrcgC6IF4GX7L0PeWzUc4ssqZygR6uCqkRr6Z5mOCZNbWjXzBI5lU2cuUEoUkXsazXl8t4SKFBNsBVqThiwZKwpkbBKZ0qYlMb6wlwqkFOqHId80owyNT++4weg+YrIWUEzJVCtmAc3kDkqOnoBM0reoz8HKKEbXITpRZR0hF8b9F6uF3iqlqpmasTFai6NEFAuqhMxiMcNK84j9M2vFtVvFsu/uJ7UW+oTTraaZizVjDNdEtpmKNdSzeJLz5L+rsoScpiPXB+PTZq5vjSrsCSoVEMUbFD9Q2nq7o6CZeDVJzs68sNwGrc0nmTwCWZoN0TJt9arF14WmLJRduqFCTzp0H+3spGIVOMP1sI4XYUTEhx2wyS+Sre42hB+JZru4gNbNyBidfA/0jzYZD98vL3NUZnyYBok19ZuWTCUIheR4/AKmIbpr8WKfFKo0zKbkOHKPF2hrayXosjb68mOyRGW0jKNbfFk59PeD6DHx6UwkEfmXn6yc1bytaG4bD3wqfzE7Wp9DHdbQFtNRQMYu6mnbIwLI1trMjXkdHwc1cctlE1E+e6Q9+RYNAMHzt6WUVfZUxn4Tdg0YQNSnKTIjnSDCGFEXNVOZNnY1tEPIjUfSHGLioPRMgHafkqc3oUqVYjnaDbGGBkczm7ckwfoFTnCyZ7fCVugpsPxOUA7qxcZUza2okND7WhsURot+dE2Ni7E760hxsnSVMY0la3wagu0NRc+Ys9kUbZKkkm6xVZ/BcYWrw79Mq3n4mPLQREWwhZcOiW1kYI6GopjsK/Srru1Y8dDnSg5iDN9nnxTOUBrt11q+lU0jUezQje9bxw0UXlPAx9AC2c40XZJYPNYyQiFV5+9W6qWJyzSqbJIQxv+1x4ucwzT/SuSsq9bL/2gHw1B586mHZjOLCuGLmZB8koOou7t0SAKO+5XL8Nvnr68dIMT1qbTK7j2+PL55eC5G/wUXVCk/xU995SuYSo1Xxk8f3r5DSfhOaL0KlyNtl+GOxG2N4wGsyQChvbVxTfh4x148kBELOG17T626AaUIpAP6dqzZ8+3n/XdRdm6e4RuGyuIB8vXcVCSiEhSkeODfvvh7U/pogc7qLtzbprqhEAytpv6FS6UPQq3OJrOHyGRrhz+XxSWpeqriHeZhAV6zj7if8ZAIoYd5UP2W0V2dPKjcIBr//cLfxGkGH2Uw8yMQwNImsJ0EXOKA3WBEHJMrZFnrZ6jAnpL2jiGnlGE94pWku5YBQCMKfc7P3XFWtA43LOejHRuuM9hA4Z7P8g4LAO9lMGga2I9iiZaJ6oYXzBUF2WfKdH3sqs+J2iv8wGOIn8uuOnK3rb2RSKVHt5Vd+9KIHFfyUilwHFrscZgUUWBVo7q51i/sYB7UkCCJKbClz02iXBhKJezef6jvnjqxVYRXpE+clmqoVmF+rosQ3YN5UDK1TcvtiYChvCqtoTnEpi2EjFNYL+LQj4IDuy4m688vIaiuRTIB/F1OLgJExTGoVc3sniPAFB+uqAyPjd1ZVqxMi6eFpQY+bhsbPR71eHkGg9ra+ui8/B2EJ32cZGBMjyPgDJI1J86iLLzRTCjvRa1ULc00HKAibXwdN7deXXbC2HQL5LZIMo9fs5HiR3e+Xh3p04DwxPAMX6X3UTTg5DAKI33PqLgP+kaNsBxd+YxPep3XZdiLWgSumoS/H63sv/4jsyLxjSSMWeyXXb3HlxaJ8bvnboeF24UGOYuIslyIOul6scNHB4xF7CHvKvyqSs1",
  "gZL/ZfPxyBJ3r+bisLpwl7RwgpUsTLy+y/Xw+m4a8PpuaICDxlQvszzen4JX09A9auEQD5MK3whZ6nQYXJ514xbRexn7uSVKxDNX9oOrrqc4AQWw/PzhwIMXt3aCHd9HBQwuHIafPX/zuf+3F8G7bu3jwbbxMDKV4LD7vdhix7jFYEN7+OO6u717/e3V7vXmpn+8abvVYQBboCYnDjB/RLoQs2C8uwPvdt/Ry2IHHaDZWoxxsfXwVhyKax8Uu8EJ8gPvceBuw8SdB2/0bjvq7iXeEe6nA38X+nFe24+HtwfwxGEPUZph3QUwkQUDBo8SouS1Rj98QxN8ZERrm/txGE9sGn4kigaW9+iRdRhqKM2RgUvSFOV9LkSEfT30azisCUyQv9u/D8DnyyX4nkpbG2cku1ZlVNWmUl53nqEOjCrLFinCQgUmkP8lGxKJHG50vCXW2o0HW0eHaJAgwcZNqNjK5ygESTIFRWoaX7gB4t79I0ujjgvtoQWGwVxWD2enKhav8dY24rSAEm1ZxZYXCIedRKUXmNMnnIxwQgUyQH/BghxhH/77NsRyGn+nohondOV9nIoMgetS6DS2OZS7swxz9fD2uFqy/OHtfm0heRY9GiHfG3COKsxZZgrva/Kp0IHLlPsKaGQ0JWq7X6aqNnYXnksDzFYRRNlCHS8zWh+voNmiRLfGzhmRnFcGxCGKLKjSsHsqpePAlkIDLfEGtsAYuOIfKSjilWwSX2AbVIj4PWWN4mVRSAj+JBSdVyHWEX5Lrclrsu3vYizJqxivLYrfdPdupCh+6avk01dZlkRhWqEQRdhPoi1hmqIf6g5eQCsa/DPFPwVKDE/Vt224IIXFS9yk9Bu4rUo2hws29cJm2rJJNC6qleIGphYRvbSJ6MVsmoMiSZ5o4iTFQMrIlxaaUxtuyI7dULv4+4fQE+LMKU/PWXBDfRpUO2mldZ/z6AcOOsiAG2DnhmKvb+7oKgyyxG91S2FHqVlsnYYN/+JMK9BmNB7BDp6TqVarhX0DnZDNuFJFJ8RZO7qdNullV0mjcisQLu1QIwn6uzeFFwF7z0BSyFE4MmwB42zd7wgTgG54nLEB59IXrLu7hjpqHLDTm+BqpWhTJ6rAe1s7m5fISnblp981K8ATsu0Fc9QNbdGd8KFNBk1FAKRNKWwsWwCkh4sXNWpjKOxy9uup0Hr2YecE7tEAzvvcw39D18cKSqKe4wHePZ5mg9kIgYXgEWUbcf1N+KnMIvxTWESMNp5tH2IbwihCH1EmEuOpwycLdi0TCZoyVRcfFMYT+Tg6t/GpEF3s9Iiym3AnlGkF3jgTFUzGQT8Ycg2TmjnRUvrYiIhlCOblUBX9xZfA3RdABPvhtKRSRFdiaVgZgokPJ6JElpK/kUnjn0B5qCAWHl+ajD7wcbwimU/gfo9+g9g1p6BaxCWfIx0Zm0VcFJMbVyq59NfI+qOxVvA42HcB8z3RygkLa5i+VwM6xFgVE8HQKlWyxzozW5emWJZ+3SAa5SDKXQxVKmJNh8tJiQfo9maaKjIQ23s1sk6EWIu/TuMi6j1aB1wCvmRi1zPDdbjKhImyaI4jtJy6EtqQrH4/pgvhvXny3YuFLG1JLJ+Q/epeRWYXMcLgSqRANPzL4AUDK7C+pg+xlGrxnnxuE3kyyVlEXmzFsY5DngdvypZIfshvbpfoaTXgWOztoE/k1Q+IIAeCBcI2Fe5KBgtHcwpbSTSMqMAm8nz11kfxEm0m8c7H0gu2LcV6HTeA8psaF6xJGaHPAyO7giy4FdUmmXAvxCDKkX1Rs8U4iMlmzCkVbDcGaj+O8wgTfrzT5UbkQN7+Ud22cYuQqzFo0Zm0OO+XLc77JYtz0f2xj8ABFD/6OgXOGeUewazdGObb/e7e6Q/ePsHc77PYdeZjkDrcgMvMPXm/65dAhyngrWt46+7u2hdW25JgGuTdWhKMZhUQoIH4KykbL6t6S2T7V78E0e5QHBDWQ6b78m9597ds9mHW",
  "RwIu/5J3PsSjD9mIih3SH/QpxeYCg+URG8CBok3+M59xflwrA3Dd6nSVSchGcq0ZnJ3RHkm6Jdv/Y2383xVwU97pPrKWfThJCYiqXqJMfaqyLLsRklo3gc5u2nzxNeWWLfEbDMo2f1jx/XX8Buo5P5ihDqXkisCQGOyZneB2Er3YX+EZ2F/XMzA3PANj/MD+mibh/RpDzb5lEgZa5u0H11o+Puju1zkW3nT3lzgWjrrqBFUdC790934RjoVfTMdC8Lqb6rO8hn9h3/Yv7P85/8Kblf6FN2X/woEcT7N/4Zda/8LD29fNrxagv37V/O76vgnYsBXfBF5b4ps4qvdNHPkmPPN1b6yWVxjULWfCELdk1vrY2zesetL0ucIfkKE/oLMfXFa24bU0XNpn93V377U8u0dVIwFsVO8oeO0bT0nq1Jt6KYzM2IFkWzGXgyuN7G2p9NDXZTIBU3FUmgrQz8Wl09dCP39du6vvY7BQhwxnT1gsDrQpV1gsju5nsdg3GpguM/susVgc1VgsuGOvlcXiDS3Bl5ooDv5iE0Vwg/tT7KtrrYbvGwnV/1B+TucaI2+k5+DaciNsGb+lD8IPrhtYD1DuBXo0YF8HB3pnIyUVm/a37t7E+w2EkCOrACGb7OHmjUe3sbop1R2TbW/tPEbqab9zCeT6PYos+vHgF+BakvwH7leDpxxJoGMUjDgEFaOgoxBUTAH8tfNN+M2Lp8Dh8rALXfsF9jocx+jTj5fQxb/9ItbsLEjD7pHsvxjxIOy+kUP+g0f1h4/ejt/8IAu7twvyqfCzfzjZJbzg6ysneOUa3pCmYPy7c+p6XMjcd8/8LDw9Oet69M/d3ba/uSPTfG86vwX9z50sDNKOEBJJpAbCQ2m4gxlMp/dHcALr88fmSbBNwZCzkDO6x+Enbwc9i2koh/RbK/VrD/dyjH08OQe+MDA3Ggew9uMYNtHVzPFMmcBfXU0MGUkSYZgPFcuR3RWVq76N5cnuhxejKyqiCBJCHsLaIUNtx9TD39ZhQA9vYTbqrPLsUELEtz16RnWh7LgNp+QdlehUSH/E2kRCeP+t1f/sCyPEIIRNgrLiINx0EYgDV86g4YuqmxUNJXLAIm7/4S2sXHsWYr3Ixd+wh+t88rwa8vjwNgsXu+VphB2LktbFN4MnFxH55Zrmkcgo9GWlnegVdOkGWbeBLZH/c3D7dPGwHViApg3VZDrrIO+PhNWAin9cgZQPajxaycr+hEXwTlPRUyBoZ91sucHzTY3BE95jzxlKjG+q/tzX9e9U/bm/KH8ukCPDoQvUZ3s3Db89gv9sbvp5eE+nLry/g+93X3MDgoIBQTiHha84dtOwzrP7m6bwQPqAxMPuAGo3C0H7CZu9u/CRbveXddy7aaj9u7+xvyhc18E7CBs8vHCj2cVrnlWv9CTpK5tCjnQ39W07dMQ+skhu4MF1fMY1xPbfxjn85r+TC/ivdgCnYZMHmDZw1QWch5rcHJpOm/3u0GOPBx/6664CXzkAOoSGAvTgHBgRQ9crIoYGyNf32RgBEvGDo/Ujho5Uv17rkw6qnffLGhFDR39FxNBRY8TQ0XoRQ68bIoaUmtoHbfS/MG6IVg6bg3W7BIn51PQ7H4RkmKm6qA+4FLmDZ2l973PZf224wEvOceU0N1zcygnO5g/fHoKy5vE45OZ4AxtsppXeN/Zek1WF3wRHvlKc38hC636puLC4f6TuI6pSaUileVp7Yoyp0GOXAzYjAfR8yMUxZ4INXPmvcTH0yDYJNF9pPwdCiXnq71533+k5glOlVOuGoMM3mLJDX+HJVna3Xnm2J/isNa0TVP3tmaSHfHuv6TiJxl1Rnc0zv0MdYqMqdOYKtnAKxJGFKyrpDrdGrnhO2VnFo9DhN3VGN7MB9Y5oQxpke9dLw0lY5X+DB/oN5q792bgSY6A51hxb/vWKEf6NIp1HXduF/bq7l3qvzcUWwkGlTn1YtRJqb9SbNb1RIIZ/RaCUbyx7RpNx",
  "TR6UXzKYnqjjkBR/ZOUphyuLz1tl53E/lCfX320Ip7huDKegrVMT5nBkhVOQ0YzCKd5UwimOgjmFUxwtDado/o4Ip3hTCac48rNyOMU9zPZmfMXr4JdV6sZu/bdQgYC3t3Y2j0TAXoOT4JBjK45RybE35nV377ocW7H/r4+tOF4dW3Fsx1Yc27EVx2vEVhzfL7bieHVsxbEdW3FcH1tBJrE1Yiv2rdiKg5U68/UXxVbgd3EGaC1y3cWm2Id9M/Yhk7EP+5XYh+u1Yh/WiPL4bxZwIMvk3dzcYBkehELJs3b4/KXG3Xzy9Pk3z/qDlzvfvLx8cdF/cvnixXqlCAex868INCBPoEX+xLrvLwk0eOwG2apIA6IuzZEG10Rs/ODQjDSwYwbQfZ21PkJPlsQMHH55zMC8JmYAu6OiBX4YIKJkEPu383DqJCrdUZqmQXMTFUa0HJChw0jUGMK8rphvCZILdx8UCPzryYcQNU9WZNYw0nyPmI0Eyitjc+a2eTlDY3Lqe/lpAgxFlgfKuHYQ6FTvGAUa3Zr4zFkXeuUzhnBmKG4NICRUi8O5mGZ5jvnWIP+Uhq6hs13cte5Co5YQ4f1m53DBlRQFREioCqFgTwmk2vGSGCv/iGu+jGJOVVVrxLa+0jgntYjzaVGGj3mO6DEO2U64DFYBo5wg/toFbFwEiHc+ZM5hRlJTJBxPgUzJhrvvYKSwAd4iv3DoTALtYHBtaCSJh9wIAaNggQH6iDUWSgUn/A0xXtlKyz68VUJYJX/Qv1DivXPlC1yWj80WIwUxUjEN5750vzBryIJBhXdR61tXbqmIwURVPSDtPFtSFZpwy4kFDeg7M11Pi/ufsoQ7Y/R063yTEby+yhZnnE9EWRSUjI0yKTOj7hat68yqZ12n7+/xY/LAmHboSmWpZUWtBTTJuaYjfUq8VpSS18umlhEKZ5LwWShSUR3Z29WNYaJwZMNy6maL7h6WAYGN0RLgCF3M5i4Ubb9IjQw2n85vmqWRa+Xa/zQwE8eJSiEEMu1kuGjUUspbo+izRclggt5GnzG3XIJpPX39cuG8x9MBHDYtZgSjoYgAF4q9iQcRhVXtxmsULJp+BKK0R7BahE0ITVvYCmE+GyHNwbNJB118rxA1heBsesxb/ZZzfHRg36+rB+5sMPCVRHYUkOqCviGOjiZxiL2vEa+Wl4RdWeTx0OrZGmVhrZI/vBi6MCxh4KpiANVqn7ScjM1Lf2LRn2q1H1j5FmbA86Fx+IJ0369dCHTNergTvcB/riiuTVnHcd5CxAZkQ5MMYSKdt+F1DO3/fTYGwb29srPr1y1Fo94WGWxWVTD9V9YwFRhRDQVN/9rKpX9h7dI+PilLfT0t8ce3spBu4MxGMy6EEV0imkweB1zRuo/mLcE+q5VPV/VXkZtJuepNUwkchWnH8HSHMe1eJ0uiYRm1rlxHhC03uuqjRVRJvNNXRInIf5fCWgympc9qQ4ktJVGjvE5UHGXmMpJirm5PsNqoUY0jk9VCh6EuFxo8QUD+cmHQQXdvIJgRULFC/Mm8FWM3NZfJdAwAb8Gfc/IvSZHN8bIJ8r0w8dUmrZV2MnZgKmmnSZCRpZotAWZQFmAG6wkwA70VVgkvlVLV7NxAAb2PqHBYzyOt4YefRRGVCLF4VdFqBu8n+B5zNhE/fldNt4ohT4OUyiSUKqutrsBRX4F2962XKAAzBVYu0bRI4GoL/MwGRC3uYMfeGEFdIV+iQHCN/l1VrpeCSJtL9sqqv3nnvffoVG2Es46oQ/kIxiZ3kSjvhnE8u1xN8tyQdmCPE/hXCY5NyT41gg/uUBZpokHvHCsZ6d9C10I4QNj0WLN8xvmffmDVr9HSIwYBdlnpQaR3Xcsyw1qWWbWWZSKqV/Jyzaey4AMWHjFUZioArw5uhMjttMMJ1eTowCw+cjWV+rqkK42yKuHpsKwakZCjiloYEUD/UmWYSeQoWq4B8yoOYujzTKrOMOotECr/vB68jmA8IPEc",
  "WIwC94SHoQcCkpMfF0jmQhpGiiFoBOjNBKopJOK8CC8vBeYkFyOCR0gMkeYAWwVnQNxhKIApZ6xnW51sNTI7JsS8TltwPbcqOiveMoctFqTmHlhBrokpfsIPWXWeWVIWxDo1BeKais9LiLhAzoRJ7JDYLTYTW28TrI6WcENm4EnH7SsHjGfUYfbdCh9Y1GmxUmfFI15Kmfkj5UMFlOhWFu9S2idOgyJWpNAKBX8mOWuNCcvZViYsbxZMNKOfy3QXmEtURxWO0YyLCIwJlGVydzfRZAd2Cz1FiU0ipHns393dwjhx5XwV1OjMe/Ep9BaGKJI5cq8tqfXdAGh1EWGgWHHXR+W4HQenXIn1DJqDR1ttfQGrLWDr2SU003Uz6jZ6DZNuYhSCVRkf8Dqxizst4N6R8Qn+xXrtdzCU0TQGueKO14K+Po0vhr+jhApfDAbYCLEPusdiNmjLoowr9EkbA2dsDPwSBjizeZ7gdsKxlNGoNLdLbPY24GIyasKV4U6j9hV2IaJG+gwbPWm0JRTd372IsZ33d2Q+n0EgTXNC50uMDsW9jA5R75zpqTjokel4FQioOdfSRfLFjwzEiH+g9BFXdAZBsuFc9uqG01cIco5H6iqVzJBIu/sDkASct9l4lqJSKAolgL6GW3qIdg0tK/xZuo/cpwW04i9sssxKWpqLMMZ5AyvBp5bYZ/6NDS+xJOh1hpdEG16SZYaXpGx4SdYzvFQkhYpe+yW2mYe3cCqZZ4PCdD0D6gZd1Vqgu/izNhtjiuBT78RHMHZaHDoqJub+j23nv9K2g8v+aMUGodAiUBjiBA7v9Lq+SDwaaFwxmbNpUlpGauJwihXw2s5BmM4RWx7YRQT/wSAvOb+2p3ZFv2jLHsPeSBXFNM45ovdXLFMoUn2BbYq+RFtRuJeZMVDfA2ecDdEVL8g1EjiVIcu71JkA+YP+3NPEtWg2cq1rsqKOH2oNBE1X0BHTkuUu/hvbsmj8kh/jCpRsW+5iuXUrNa1buWHdarBjsbDGoYlsysK/T1PLMnGGmuauYRdL/VoT1qHFb0mpoPVRtqmpN7A0CVqnc1xeOge65tRkhpwX+a2gMYaaYTBqw2DQkvYgu5sWfDJah9KKdSgPcs8P0rJ1CJglsMMG61DWZB1K0TqUlaxDgy+yDqV11qG0xjqU1luH0qXWobRsHYJtdBNOB52odxvDf1vxQHxSMLsAjzu8hv/0dIsLKm5qmIlKJ9i1JDdpOHIX9zIdDWhX9pStIyiJdrhR3E1+ylJUv8iGNEAb0qBqQ8qEDamks36XSkNQBepBb4GivAXczRjNz7en8RlWbSa96kfOnF80h8Mtz9gQwG1rxCDhAekLnJLl2oomN40BY/vjMA3RqgJ0X7zacfIYy8dT9WvgwLhO+JvZHt1rrc7GW54MKDr/bOGIDlBdFNPAxV8zrTxO8ygEt0Bt7CLD9MFKbL+NaofT+OnJDuhzq4XYRqS9p8uQ9sQAn4pYFnsgPLa6wJY1hpjNiqts7SEiBLw1RqoA8hXvITveaaJJZN71kiDzUbWuS3Mskq0kzinJMdGuC/sBLPCHhx9TBCdUTQmjBagKL/2F55seyObRdDADukPR9DU5X9DYICucqy3VnE4utB68wtOF6UvEwdGg+mRH+kgYNoH9Hma085JIygyIyUIKIvCaMsHrGK4ZssVZ1coGxLUvsAYK4epHqIGBouoac+Dxk++2CaZA3xTQAmJZV2ey4JhymW+zZYSjrEiKurwZlCZI5rgpo4IUxC0byF6tPaUk23xhNqaMByeJhY+oKa/knj7jAXB5l+gG4jUkBH0DwoiI8hN7v/yyPD30Mp9DfBsLombwcl5J1DMCF3lH2eE4ZH4yT9Hb0Ki+zm8EeF1xGrNFWoEVDSrJD1O2jNHTLzmcM7ZtkvOHgtx1H+gb/i6cboplRAEh0wJCJgQE08rUYUK18BXifVHGHypUVfnvgQ9iQAumbHcoGvrJd0+c9+KKKfshAs7W",
  "FSg57lmAIgAKCHFHxn0/PVw4h/IqHw7ZrJNh6RzZQh+EF2iBav3It5/tPBFVkPgjWCgCnhlFAxB1QDLKQ9G1nVfO+zAX5eVgd/fjnN6YRtwrqjrKz754egAdogvWIxch7HP94cfYbbomPg1nEh9D0zBCjMCTh+qH8UilRsFrrCf4yfObxAddF0doT8MdWWlme+H8JGr+7Y9mcBLh1reTvf1r9LpSEZmrWRpS8Vgu9CdMfx4pxwHoyJMDdMr8I8vGgdYnRe3AliNg5UrtDEM4+E4eYTkuLkimlpprlrUnNTF+UgpaS9QJR0920uhGxVv/ZFQ2rOhSFuvDN5E2oiinUu3QmB9y6Sot0mFbbk2Vh9QndYQa8q3Nn5bAt7BEykgPno8i+Q1vQoxn89IgVwf5FBjrWff7FNS0XGYZq7/NHdQFtU0Uds83NuQTyEnluXA3NgYcmHu+itSHI2QbBRqb6DdOEXujmDG+EhvUiNYPyp/lwoRrfLOm1FA4itPLzP6m3rzvKDAWn7BXFjoBfQDKk7/98hmo7Q2mFBClaZiPE767Or+4WugNG2eqUd/0B7xXGqI5NkUa/8TgeKnqv28SzJxqgZG/ICxP+6loJXANMuqeaR1Mdtq/3zZkWrm0b4913+hps2cSLmdPOUvDi4sMOPmK9DV+lpVSbTIirJ68J0B7DNfr8maE132hzVRp2RiFuD8kx1HLr6jczjQmLZT15icOX8ZKiSHfYCgf/P+quAfyKAmwicY9QCPBRTyIBq8+l2FIjB6j2U10UT2OmeYphnCAINohAYh/maBWjPeVtkTR7qXfCGm1jC+pl3yzOT2+OoaA8nHF4ayxjQKsHgXftAIzytSJ0wcrNPu8xixolomDvc1irS7WijVAI1VE/Qr1YhGbL+pTUplaNs3iA8NZH0hSbAo8aE05d7xvQyM5cz/y8hg0QeQMmHSL9TFnj+C/8WgGDDcPP8twKmKrY8FzR1XmzcLrKKIqu1xZHu24/hqZn78Cuc33JxNLK8U0IZ+WqUVShI6mYPKA1XqjhGo0SinNGKuI6JCSGneWY11i7jzsEPQGNkdhrGEwOHilJR2cKkPpfQgS6hjtZbUK6z1gx2jsG8odCVfwqpYa1SVOCVI/+Y9a0DHRMxFQEoM88GDHt0HB6mC71kKvEebIUh6tyuNA5vnjZM3aAc9XWjSeHTyWuLgsFMpa02YsCcye3Af+CrgnNGjInB3aMnk0YAsxVxAVM15nbGpKG2xAUUaacHkfFOVcLK/CSy6lxHyfymQYEO84Gabsnk2JYuen22f3i28vDe1Pb97jiLxGf8FmVlMpwkiZIpsbu5xfXwa3e9YMaKe3sqT6jxqOxtL5IsyWq8fr7/BVe35nB3S88BItpLRHRQpIx9k/OPjx5x8+iE3eLPuoSTNSR2mlrMTRuqobeppZyMnlXNeY29x6a1glpGz5aTRTdMRHgb2K99VZlbogH9SSrSqsmwPNAtM/h5a9TnzyIYVGOUmGjBT4VTyecA1e0eYglOytwDrVieOFY3SQMogqMOU4becXaEXIh1nhC1474WMkfVjM0HgGWmvsyzW22jeHOwvk49uHzO9eAb/70WSptNOYqr9tzFg2t1wGRGMflEhFke085aV7Tr5ibzqKHHj82LG3VWllyqiilbMu225Z3kGOziHt7homXEkTNOMI0MbRqFqs2MCHSUfgBaFJkt6JR5Zn2KxNE0gpEY0LthV8iCl4Rn3NEZaprS2uWc0+MEpqjkTk4O0CAxtzRgxBpdAvRZ1/Cj13HyaJ08fwESNtgMPNRLwKKY6K4ZLZYkFhkxke0FmSyGKr8FUU5jvZQtXgoQ5IvbKuCwccY1ja6Q09EdrxF/blgSiXHXq3ZJLouNL6oBqM07jnChOf+yEESTsW6yvLhIsN0MNS3miPq3+K7vXcxSkwaNkjXbn8g3eOPW+TJiUWLh4s4HcOW6TOvZtwNe0P0VSQFHaEIpBztDyMXRQY/4rFEJl5",
  "Ln4Z2Q7WbjKz2ZViQxBRhm5jKUVJd+9BfneXaMUo92X4WMyZD/dkzx8o+pot85ot68EgTzOHQ78bz0hqbDnCawolGxShihyuczzNnA/x2HlcOgHhuI/OSlKEIjIh9GHVJB8WWzD1zSUm+14b/4OYmLMGtz2SsU4qiqUTax6AkoVfE15qzYwq653jeudL1htosDlD+LPOwp+qxNeVbABnBUNEJL5AmVaTE0FgC+ympiJMua+qrbVJqlL+5AltUAKxbjN5jo2VwmnH8Mp756wjD8smT3Y+ustS1i0b+fXWBGaV2ZfM61LRk5xJrh+FB4QdKpXBlPfKKzdHYoVkyoQsCstHDAd5qefKCHhkQ22RFi9ktGRNGQ2flLFQVvL5PdK46mOi/oooKLVq0O4JEcmyY5DOBa+rhvCABVI8FxPVU810CSjDTk3PFL02stKTJegfZsK6+n5eS6iqxEO7nzTt+FmRDlpZTMtyaSSntEvkJjFSHlJfH02VnxVw4I0+kUpYraM0CVKapEJpzAz8oVW6XRIUy0UkCYgRxx7ECCYb0DI0I1VtJl+/fP60GbEK6zSkdb4QGvNN6O9Ga4TLE0/EX3trGO2kPaRkqgu0mW6FhS7tncswpho7Xfrn7XSt+1vkpFTtePwL+rDwCV2NrHPLAx1XBaurgFZiv6jHzaazvBRlC7sQtW0rjBoJqujYvQKhOXCg7VyHKO2l636pbGIXl4WVfY0e2OG7xNM/i0RFjIsdfUFwvtCHjej85WHVtBNKsdUVZT4pFeVK/gWICO/kWrP/ti4bGQupqfM3mE0ZlG0ncHfQ0UvFbl7gDwZnx59PtvF3H1Oe8ec38POJ/gm/SO/Mo3QQmxXV0P9poorZgbjEAMgrlJgQY5jE+aKCLpYtQxdbe4e+hy7H6+cb6BB+FbiP86M3cAwdh1mSf8q9co8zc0IuoT/TJXYqGZ0qvBf+l/bL3ksfOLHFiAZYo5+l+HcRNC8C4J8sxdpARFfK52zMywCR9TKCd3UgvKggAGrkF0A37NmCooxwX5aST0wGUzpPkC8wy2nLfKRaziMUbWIe5cAK6HZLzdxagfj/xXANQglYHs3OYAyKmxtIRAOQ7/JlEU9NT1J4UzNSHMU9+TrMW8By6lCoAZsofBXarWSdnLyzLJeVaqLkwkPLN/UrA4TjByUVxLNNL9vawaobLB9tkhVkp7fdoZ9fb/vLJKZsbweUw3W+kq0UvwQ0sGrsMruY5YSbl/81IfL5ihB5EUxTp2ILptdRZmUZ8w4T3zHnP+DOd+wpCZhmwFWRzi2exbP2hs8XvoE/W0LmFoHtYkyz7qAqmU66exOSTGEfSSuDlJNLQAluIOTuzvlJnNDZrpUoZ+jzhX84hk6KLzP4yoLdq8uOPvrA4yIayzlatBz2zCjFmxCk0DGWFuEMTdpDFE0Z1b51HmSjzqzniglx5nHoSNESuOZ7iuguYjSapRdR0nF/gGZiFzOgh1GKs3E72diYbWzcwORkNxS/KEThGYnC5w2i8MNbO4uHZNeVqTsL3xDPQ45WM22K1enAZsUl3DALJ28P9FO8X6BVmJabqJ/DxZbD/Kqjn+L9AzP7nmycuA5oxydF6fnT7zDrQIrpeHIM/WtVcoHSwkY2vsQtRvXmnSLIi04aTCedPCj6SScJimknC6bRJJsWb6Jw0BksujGSKCq3BSrhjDK0lMF2htUxT58ET4NnRhzOOPRggmC6QMsdt0bAReNiC+Yn6sdFZzuYYCAZGqPn3W0j83vsZJenLoPzH2PObIE2aNALD3EtUvPamfx+v6v8Q++6e967Fj1xd1dtxqfk+mDY7RsvvGuJAivfphSsq6sPvQsOge6/25x5h34ANPGy/r29Lr+4saGbQjNp5gc33UvjjdPKDL0TM9T8zSurBf0KjORJ41u7E4GM6Z2CQLu3n2MBlahAhMixbYHgdClQu88CkLUvYN/AO+5JmAwyJyRo4dwb+mfi8mw6SeDQe4PoEg5O",
  "4VOaFNWouQ5RwIaHb+TDx8LaFqZtVuco+VCj2oWyU/jWlXgLeys+PhrGU/1QY8/PyUwFndy82bwSF2EsRYZRhb4fzDe7dEsUK3H0zLiY6v3jh/13zv7J6w/OD68//Ihvu6rJuW4OA4cG2JwZbzzw3HfhBHFmMDmdD4VDc/0DDsvfTOAjP0/DmDYwyIQJSGNnwcTffFT2DTpphtwMnYQnUT4DKfvoZP+t8+RZx5gCIK9AZYfCHbgBoifN6ETtb05XmbDRFGgY/gvXMOF+lCXZ2HGNs8BwntcwJ2HiyzgNYKFyouiwT6NRlCJQdc+zM5F2sGAsiKdpWz1iBqsy4Z4pI/Kk20ckR7GRqQI87mL4RH9jY1g6NWpXD4NLdH1tXjLV2LoUZCSgypuNLcryAvz6pWy9VGNAfdX3T7fPgnF3RnQ4V1/vB0N4vb85gUcvskFEByu0rdawBY6zHC0Jb8McluQnORm+ibVsS8UwYcIcgvyXv4k6aF/N1rA79/r8zbqSJNhA1WuLV+MLbLR9lU3Cz3fZPLsbhGl493Ea53f5ELhm1I4ZiYRb3+y3rqG7uapN+d3Owu20RwgeYj6n7r96tpCAFE9eP1/UOWot/z6/rstk/ec/Tzb/mVORrDXiIkXv2Jz88LbfSrOeKmaEt9PM53DAfgt9bnwrbKUtcT9M/SXeZEfUlNQdxa8MZTsFnOs8HDGmA1MjzIdR24Zrd7qLSpy3sR5zCrTxJrL9Eu6qBWVTs8AOU7H6+f2A95wRbTsgEeE0xB9G3YP6voz9Gvdz416t0KYiDieOPPLof0PvC0jwW2xehJ3TBwkFJZ1+eCXERxAWQ1CHoc8iyIS8unqCsc+BaZtS7cPZQM/7LJQoqO1RlMzCqfDKfRvv7WztPN7Zdl7hR1+dHGG9vEBef7ztfJ8dh5+ti0+2nf/909EJXvMd6OIU4yqA39gDQ1jk8CIctWrmB08tCKoI4W/DBoiQUT1fdaE+22vnU0ago0ac1bT9nYhuexslWRKqfpZU3Uc6ikC8LR188qel0F5ikhjRH9iYstg30Gw7p2YGXA8Uqw7xgxFyuyXMgO8b5L9KLyWJBPUEOWfbeT8rEPGkiXTSdGfQCCKHoL/k0fJwWTKpfp9loIMbYalsh4dlZeVIxSVWPgXCcza1AxPNb6BsLYCW6UkrkLjxGBmZifAiYj4Y2XqTZWFTMsL06WJZaiH1aLKmo24C+jcaslRB4h0uLSyv64pxOCYQOqIp+kpjCgyftMbZgBD2UPsve/mwcWA00+JihmejNjsQM61kBNuLhXMiHudPUtQwnMX0OqRIQVHsF8nsivCtyZrhW1YXXVmZgGE5OKYLQTPwsvi1qI3xqqsi01B3izNyZZFnOG6kUBLwh6I3dG6wI2Ljcn+0t8ZhnyW/5aE3mpXTdICidOlMuU6ISrjLB8slvZOXlspJgYoNLOPVLEftL3cOUeXNJoi7LbGYDqfhZUPobnVvr0/18HiJrXdeW36Cgc/FLly9lHr70nqtNUTlr7of4/upvFCcqccmE1hFENuAfYWYpX6RXWQjcvERXxkglkTfUTKTonNSfM8NdWfC8abWt4gxkf+ipcWGFbT6wY5W+i9rXa/UlRI3qXpfQyPu8sGpC/xzZ3sbRV14FJnpNnNeM/0mF5JOUHQ9LPFQhuNHUYSpVjXugoyrmIsDLZSiMEp83rVRvvEFFhPRA9fcMMmTpZapybbzGthHgvaINskHpQ8YgujyL6RZqfkfspaeYLvRNFunRVLVzBb3kZ8hCSg1F6a6uWWmdkTc2tL29ulYple/CUE1xrgYmCMSO3aelYMkbFc5Re28hbkviW2cgjmI0YAQo9yHG4fSVIgw8YXHjFvPAiwKjX4AZyctsqF8wJLrUEQU17VcZ1xUcl1/TySKiO/yhlUAbuJxsXMZ4S6iJBGCboNOlzHXlDCGbiFXIZ8VTYWDVoNrYIiQs73aI2KFzVIXzFBtEXZWkQWxgxrB9dH9PxIB",
  "rT4CiUyshgfzH/CMBzTHvg7WXdzT9/OXhfJQRxtjeRRyEYq5ukDbGEtNaL8NBZObAnFul6EAvXWczTFMZxfBnpUcbccS4otaxqY9gnGQGHK2P7gOsSItnhbP7Ufw4QjrgAcFFv1JZeUfOem2sP6pEo5X+YY8iKe3SAA7FSIZENnqEIlzF4HxlDxC6hFJ/uzHxKFST9GPxVl5/+NQFsZYKhFMhIstQbBhPVqSC+ByCKQOkceChtTXIpdFrdwIFm6gsC1OZ8p1NgpmMq4KdofnnyGOQdZNLNR0HM/GxoP2f8KQTre3vjm7fbJw/nnSZhPHQDAs8sGVgF4/e+dE3rCa2On2GT1JcBQYfArfjQctqtSZDTtOafLPhR1+9y2QZhZklH9K+aVK9rOaMC5SzzrV8ahp826pZC7yg86g2dyy8M24Li2DVOK6VmMW6eEY8NcPp93TU5dFMBAOtGj2HV/CknSD7ELdOkRchWw0GxMiwqmbD6Oo0C/ug2IwmUbhgK/TEzDbkXriu0OZ8HU8jfIoJUkXHxOVQTlg9bvX2IHpeJbE3IXJ4FJ34dnCOT78jq4DZblSjT97dSAb/x5pLL86h89n8hGs+Of8QlfwHtcsV71/unBUuSoaG6sbqn1L7/Fsncd3z840IvhnEt7Ebgy7wrkaMoxt2AJiImq5CqnZ9XtyETptmG+c3+JunN9k08Ed/mcyzS5gQaGVO4w/+GdbnIIQXsT16YDKpeb9Lvp0ESV3F/nceIpXpNOeiHnHft5N0C4/AXJQmE/SinXa/0SKO35o3KFFgiYGl8ZFXJtO+z9pKax+8eLALVoC6xYvSkcsgBZ6b6Y2Ti+mOo4jLLpLSbmTCdAm6nl7ng5aV6R0bcHlvKUXq+jGPb12HVwK1QpGFMa9c1kvb4DqmmgGzuAYYzPTHvApDKuSTXD2T94Tx+docHeHFd8X552wdRP1f4mjG4SIDPIufol0+SBBwPgHMelLrCN95WocIRmXxlnq7LUQlU9Ryzm3Qgf/4aX+euVXrVaAmoat7CbFrOn3OHsPdhD7AK9MYSxAFXsy/hVBWqCnVdODMLQK+BRQlBhBS7aClNVoQhkVUE8LBjDPj5xmU4IUXtV5GkWkJbeFOsifI/mUoKxEJByTcOG17gsrAFozx9JF+wVGijpjPdp9WAQ0Q7rlQRb5a+XQbiX8P7wt5K9CRSEaBhgh8QvgJALppP2y09lecLg5Svu4rWBh4vGVk08v1K4Rd/D9MEEsQ4fyT0HZegkaeRRfDQv6u40roUgbqM5VExTGxT28HSw4+E3YguKSml9jtVlzU9aZabQm32DrAvWds1PRbmVPm4A1MAuSatpxXaIdINa0BtM5W/CCkCHh47s7eR1zfHO8IVN5ymUWUeBR2yCIjYBrJcZQrcXbj7jh0XfV+YPrVULzv+Nv4BzhH0DxR3E6IPz3eImE2Y+uEBH8vCYP2dH9XbeQKQc8fazJiSBbVFuYXZqqmdblPXOTeV3SM1XchaGKSvD70iL1D2Kkf4Tyxj8UbDjdwHw5qodLKTuDGH2xzJiBQtANDEZRNyoxn+UM6YSSJFLyI2L0VhW6OlsRCLvGBIzukfVN8rcRrPtwKiVCGAWOgYtyJr6/xtDW6H6j/Vj03cjrkPWxJUKfXxL1zZ0PzOQ2/KMjqibMjHSJUv13fSdwY1jC2xQkmWl8wYapP0LZxKSxidnyJmDHVNsoGtsooOvJoNrxorHjhb845Q10tpsIh3T5e5dbuqXLu7uMHtD66Qwrx4BQAlLewTBOBmjeo5CZgRUyQ8USEl952rFexce7u1ldMgrc8akIRdpCWmI+NaJ8arzq785KiS0TnacSDDa7k8WFCoVMGSfOBMVFP8+CYxEQiVEmZ6Mqc77Y1a+KEpJGrg32r7ssYUaoeQivS/qmaCmXLYl8RW6KTq/dmiwErAkrP1ZpcVTbIs5OuUV6EaMZcWXgjN1WINQ+TD2f8nfgroGTPBlmRaYxkukX1v0Q",
  "oMMyDmMWadb0LkTWBGTBkGxhNUN+G1YzOkVpEAt+uCjATr0+vIHyWsplGnquLicSl7xc8xChBECCWCC+4hY1iSzBlBpiQ1hIshD9GyDihH9QaYBL0BBRCwDZ+jNy7y15yXVg56C3DBjRMC5bWXTkrLC3PFKffwT6Mr4gDTFuW5VsLUr8u9M0GFc8zFy+tDQnpF8JfRyWKeA/f0+wIKsII427oPwBFwHV6XOEoHtTTAeHfzG6ux9e4CWRvDTPkhmcAdIFKUtxS8IyGzrde9wO3HbYdX8i5/ZPUQJfTqUEeXp71QkDFJM67ldt+DjIairuAiS7oOi4h2E+7GcYBrII7MfbhFBvvoSKML1kVQLGqPDqyzBMKgZjvP701QG/fizuVV7Ki+lsBD0339o/eMxvncibpdfEPBrfOXjGb/xECfcbzv4Vlsaofi7hsCvr3cNDMURxj15yTzgIagPtMohD7JqdziZ2C2JmT348hheO0bkGTJDmao3WSAe0R7PD7Vk+PWsKlzY44Q7YXXwpFkJ07pgTy9YYrt6sRnP7Yl2/EzedX4Xus6o1e3MbTWJKH/eQY2cxIo7SdcVma7VahJ3fw9jZKM8PLq96FHoLqqRQivg2X6MsRlJybD4ASieo1TdWobWou/cgMrC4O2hQfTCI9aUILlzFXiSkpAitZzBM7mAhohX1IN3NyBrZExrZJbaDpdZXzdAsrZ0YExLTXZwJKvNuClSGfcRjTPwBAnLCmEODeCTgruHaTxFWrWeRdoRnIwnpSSrOAxLvP9Ju2N1ri2o9MoqLjTuIbtwu1HvmTcY4bk+pdfMGXEGTEPXkDijD1RTW7E7Ge5pP4k2Y8iIbZG4wtmpAh9265M3Hzx4D45PMKGyBDPLzhwN6KsTsAvnD3zJ+f4YXn/t/e4HGr8Z0gwoDPtYu0FNY0jORGABHcRznVL/JO/3gIfUGpt/TYYyd2wVFtoCANMrbCJblStcrWf1v6Ubn9Ay2wxl6PKOWoJ556xLm9L3U88afP+CTtOsyfLEe7ZbRETqZhN1UuPuZAmEOgBV3OBcvEN86GsAFaIuVw8m1G0yAgeJL9O/CJ+XSg7XCPui4k0R0JNEdSeyOJBq/2TWKZpU7UyoFhUN1XhFnEn1KCaXADQglG15gtGwUmxg9GKlCeqY7BT+T4CLBDpDE1e3KJnpJBbmbN7ZxXW5T196UnX+knhwQnl9Dgk5Qgs59EFVhw4F8B59+ID+wsaHHu7Ehtpu+ZG28b7/31IbOhczPgOUeNap6DXs6sy+A9E9f3+JO3N1VvgQz+w38H+xAW+WQpc2qDyKNGnSigHdpbiQCXIacCECSZI3RSoH6OnML29d4ZL41ii9GaJyxJBgRVTjcQePTgiB/CW/w2wn+u0Dw3fP6mEwDcDG2QhShofxUZH78/vs8n/XPej97lWtcmkGP8bfUjHsI1U6CA4JGyrJWLpFL51u5hAGd54VlYeWrk2t5UZ0/xnB/N6UdHBtaNwwFK1+JXVe1IsQr1HCUapdDrIe1EOvndZbI+RZuBALfg623oD9wrzVD3M8R4V6D2tdEoVIj5TN6zrNXsVDDaPhO/RSeL8SI1gTCp8FPLzBoN2RSZ0YHi0siQDjUEPfn/IzVsj0VW4WYDAGDz/ZDdeJN87SthPAOL5kT/0/K5kTlzIRtZWOrU4VYpWnWQz6cS8bSRve+1Nkn14s2MyfzKnzAAgra/3DwRvoTBWUX2WsCWUbkchmhfsodCDRPJxoV6BEsaiBl9Nhw0etHZ0LRG33FF4LIRJ+H7bGiBav6SheELVbNsACKbnhyLTW4foFCUeksCFRG3ASWGQ7J1t/cknkrmBdU3bf7rBzOhNAuEwFMJjmBcM5Ct0FfjwPYt64Jq0mbjWwie/XuErHDN/WDW1Fp03GUQ0nMuSpketccdLxJMN8Nu+gqHChNMbBIZjcMbGD3n7wnbGAqyE1dKDnJC4kfqnbkhhiXoeF/hUsWCjkwoFQxoG4RJLSA",
  "3FM0B6atOH8fprCdpr1HtUGBrNBioBpD4X7zjR0LXWI/IXlisNqo1AvG3b2xxdL9YAbf5fw2ZNPjiJ8R1VftlMGNDXh5GgFZGPy/1L3bdtvYtTZ4n6eAEUcGfkOU5FMqVFHcsuRKuSy71LYr9SeKUgIFUIRJAigCkMqROEbf92Xf9pP06Kf5X6BfoedhHXEgKVcl2b2zR1kEFhawTvP4zTlNVn8wmCOIA30BIdI+qZHe3dFP8cESR3CILoU0mAWVfiJXd8sCK/gGM33PmGnBweZ6PGOMabGEB7FLgtEgshohMVM3J4PUkE6NVkwScHakHuHv1xL+m9Zs3mvqHE3iReaaOEpghKEnMlfJ3BwBWXP4d55cwqhjM+pSXFoG7iip4b9bmM56IYQp/NsqnFN4wlGyuJzFWjJpBotyQhPxsb0inyWl5zouBgZRXmyqBPFyKSsYqOYygDQ1coDI0NqJzkpJ1EkkjxV3I3WXM11JlUpXJ/jdSrit25LPkv2h+tTIPXmgIRcYB6yC1uqRxH33NdVS4btGsgKGQHcfTjSQHGjEhTAyiTqJoXA32G6hHbGR2tMeoBAWloXwB7H+fCxT/KL2S3MmEsHLqaQgRq6Rsfvc0IqDeeBmU3kPGDrcO4lvKHeDKG0ZjILREKUrZPzcUJm90Oillg/0e+Nt0o80Dm6Cq+Dk3G9wGRwGnoimZMWhWuOlIVyx7/1KCz7w68aWMLpyjXbMYi3rTv32nMrmdGKgN8gM+vTwm6Wjqn0aya9X+H2NPcPOLToBGmWPh0NS2hfMSv+aboS8NxJ5Up89UeWKwyJ5GbccrZ9yKgyRazVKnIJTXGwEe98kLzjsH0fsno1nRppfxdzwV+vJsRdQ0nOX0u4r6i5n7xnP3hi3ZWg89Um/UEhOKI2PJY7EfsUnGhOHmIy7QkxkMYCxkfpenr+hKn3Tl5V2RM2rsVZeXsoQYr8uUo9KaAeCKbq57TA5+rgxdnWNbURiPX+5SmkY95BlYjLNcY+i6yQBFnRZvWr5h9rBCzcM/zigDPwq3ugqxHgj3F1iAy6YR9X22Qa7jVTTtal6XwGVP5xVgvzKl8I8w1ctNtqBoq17wPVPxE8Hyd40zLu2YlHGudiH4omINTC2enlAI9vIY5y7mtY93tM1wsQGoTLSvN1wdsXVqyykmhZ8rTMBc4OPrmKs8DUIV/t1J/4ISweS0wLXPoqnYbnBnLMjBBQjmOMoXtSmGOHO1+GVqz8UflANoT3/Xrvn54qSUHaP4MmLwz1hrr+Mc/npLYv9s4xfBu5s+D5Mv4fL7g5JzpCpKp+L6W8hbwuzA9VGOZNMR5J2I+l2vFEl2vPVMTfj/SrcdbKx8qaYnhTpRxGtDIee4R9R3pEaw2d2ryF246XbZNvMz8Mv2J3i50XwP1MPxHFQD4IfQ8KH42bwgbgHeWIUfZK6A8+l1htux31RhWQJCoJhlp9YKsW8N9b1SoZjS2Hqi5sFsiR3+GC3LxUQuMG1Ta6nFiJ9ci+2rZL5CrYtkxHAyGXfMPxlXSuBKQ89tyF3Gs5NFAKVhMGlUUxZQJBiSyboOT9gVAUzJp2tQkgHEj4I2sw8LJOCgkYIQd1zg0dfJJKfWPK2UGH95YbVS4v4Ck42L6OET4n6SFx4Dnc2O2Us9xKBodE6DgdVO5jwKrp8lKMJL5B10PI4MZgb5WbD9XQmtoeYc31YJsHYyqzHRh46MhMzmd7E2H/1lHrjtjKreMN8SCoC/YmxWQt5UW32m8HBjdi+E79RrrQ7cZ+ixdMVgd3rcvxxIQBhcBMEjEpaG4sjsW0NB6C8wYujm9EScOTTKUXRY3oAtVwU4zRKZqEJeoWN/Qlr63HkUzWDrSyac3Wdmhqogw8NO93YzEFPGTismBgkGhNtjxt3PSnsGV3p08a0Tn4w8nz+b53gKXZh0Lyl4d25Qu9O2rvOZpKD+N78LB9c9co4nKPDClTg15hw6vzuDu+cD87OEZGDeWKuJLJtNLga",
  "HOz8YwYq490UPkD5T6/84W5/5zLbHtK9m3CazIx7e/0dI72XceNJ/2kwGXigN1LunppkBFJoQQ6E46FLRESehJPQu2IxWApJVxsnaD6pZWY2y++OcXygQ4jMq1aeI7JswFRfYUKjtrlteerBmWsX2cTUM/DDjBUVPcO6ejdn17AgKn+0Cp+AFYFbtRXp5gMoKjgftPwg/4StP1fkPhJ5IvGL61YiIOPZxsS3If+9eHakX69tkmtqDVl7U9mF8PRd1XQhESMFQjEm8pBRfrUKQHOJAW03SeCmryt5eA0HQtupLTE3bsgsn8W0A4Vn8zg4xfw43nFvkc1if3vknfJf/P5jIAjQhu8GqtnXT/wOUcgguTaYy5IV1OzK1ZQVjUOcPJxMw6CskyebVmSRAHYa8gyHZs2Ri6VlyqSlYUhX0VrCa/V8AmmGTTZR3yrK0qyaXeuNOI9XOI9XwVVPZCqG0yHRYp0z2RLgfl/DzvFLFWDVcVQM7aBTpVo1OYIggPRllWhdNTmIFhh7ipT4Af82CY1/3jFrV0xs7FoTXbJ4o6zWjUgq9W89W8eK8rqnr4/c4fZe/7R2aa+/WztuasDi6aDWywbHTzmYapxWKnONgsAGBZZGL8YQSuMppbgWRdRIDFciDZpsEJsPBLrnvMFYHSGcc26FeTwjK4TyiIDIYpiXMcdutkBLCzyOMQ8dRmqFy2zUizuW1Tqk70CU0fKl5fqigx1o65uDXgvbAocrMt/M7DZfb3abrzO7ze9ldpuvN7tZpgSH3oA2F8RxtEXaXG/DxXkuu5fmmVyW6xyVcFXZ8Gqdd5r05tKkF7xYbdSbK6PevNWoN9dGPfwh0ViSnutm9h3ZC9pum87+limCaV2Ud3dzjMtcUZZUm4rUQ8OXnviL04oNXaMcK/eHLeBfdd8i9auMk2T9IR5qGshrKjCfNjyaPWmy/jNZLkOVn54ScIm6M6LJe8XXUFOo0stqrR3d5tAX92FLhu/3rfyW+rc2vq3DhjVpyVRj1G85QJ1gyyY1Ysa06q/8BrbzEdPDwSYU7XtSdksRZ3jaIBBWUm+V+qk9q7eER2QCVyNIB20RIHGtZVxaU0XNN1QZ1AlcylGtreqymXumtmy1zSKqoZF5y8KFZKmpOJLTfh1uBuZF+lSIPhj4kCztqKd1m6X9uZGuOfjsqZ9Dl/Ze/QSwC1Wah+QW4IJglCUV1gQNLZi9biozddp9oJFLQW1GCLUZNaE2dZYsDUorWbJhZsKAl6Q4AU1V+4EFYFJ5JphDk5kAlz+8DB0ypiibwJYszORwLkQyf/Ub/UnTAfcnpgamBDukoswgjiDQnlfHwY/quZ3cdiNf5ubkhOkQT4SYJUw6YI7T7Rt35OAKwrFvoNNJfEndwGTbkhbkNVmZkbHNSXEvsvlHLNhFZPOk4dsXlRurrmxtJECQMclAClh52VpcD+0VdK4XY/sz7eoSYhu0lzhRXtFGfOQPcyApO4YB14iSrAlko1pJk9GXlDRZXSLjFA5FFsW1QhhiDHxPZW16y4uA6ELEElFMcjOAdvX7/kpytSgrqGTq+1e+IGvuuroXez1RzXvr93u7+0/kr1W1LFZ//Xus6AYaoNiOUZwbRWBqX5jCT/mFT778lW/YyAk7hsrtYOKpsup+q7R4qxfbM/ImKzL0iqamfRX4272+T5dHWnk4iKR6f/Bbi6ykFIfi6p2G0q6oq7IL/4a/wPLt7hoZw/TZoBQO4pG7u129B7s/B9MGwAROy6R1p88SjOHnL6sWs9qksWNwh2sq6pdtMEsr0km11QMRZLy9Hki7pd5KHzWnUiFMov39ucFdNXVXdMUi0gtya9cvGRrdaGOb7UiuE2hrSOtcjTCjm0xU9MWXmGuY8Yp+a87QGmnH5MntkIfOtZheS4GOzNDaf9TcNvkilsNAEiMtC5TMGc4Hy/+SDqx8HJtbyVaxD3E8RTdvpL+jpRtHALtFb+LBRoczzpSB117y9pZ9HdSSqXDb",
  "jZNXNMpFyzdKn7N460cpUHVMhto/8rmXn/1ln1w89nV/2W0L1HoYyT8X6zPWkYvrxYrUxYWsWXk9HvEUjYRdQ3nSHWu4LrlZlfyISVctgdJd1pO6GUba+6obghIox7LhiRqdu8Fc6xRwlkedZWInRplYtVBCdZayMeIl7eKwsp0KWp1XszKhUCpMRYCg34nf0FmYwOzgnGkX2qgT1y/ntT8RmH793jrM01QzxqhmjDuKxKLA5tcL9GCW+lFXgR4srCGSg427avVMMCXauJkLTQ+6vVJPS344DCvE9F5ow4M59HnkHfBWqYCg0rFjKR2WmmbOzg3Ozk0zA9qYU581HJFYQnelHrYLGkZLcDHXpCPrBfwMRJs5UCzEKoimMtcs62jdbipQETKFxIK/tKkh4gRUdUxZRhCsao7Low0ERhAOqs1wPhAJD/8gKgSP13BdaBK1tqNlsCcQCDbJC0QNv4C8SkOdGA++8ZLzUth0DnmCna/ZoHRfcbpiHIN4uE5OeSo3sro1yRFBniZVURVNNGDYXB6C/bUB9CijvgT9SdzTKVVT+hQq49hqGeO5M0brt9h5WO81DST6hc2fW07Iu3MUTit5im7CT8lIKvOFLHNK6AVl9xKyhGJ59fPCqLGVJwYzCLaGzwcuJxasJcy2JhW+XHyLyELoUMlcLh2vPcAstVNh7Tyheu/ShLnqkNHHi2PGf8uDpqoSWfEWacQQiSQi2JS4o+t71NedJ+fLjkQ9iA+x5mo+V0TzNY/+Ktl0NBTenb4sx4EibV9ArsQa8JlPs9IKzuMrfsOmblMUTRnsQ672lVlA4+7uYtPjJzLD8ZaRB3Ajz/FHVXsdhT/RkfAgO6DPl6FVTHGHmI0sO157rKddzh3nQ55zjWvR2NpVWLiV1MBASNJ55hIYXNej5hNYhHkSIButptUiINiELPOG9dSpRNzVJ2g6miJH6uZHCA2WTrK5hQrmGjsrUcGTBip41IoKHtVRwdWM9IysKjUKfpYwghibwd+2waeafVl8xa8zRPLBfIHJSGM2rsqpdWhuOxwY02ueTQRViMk8g9lUTmk1WWKitCKDVyf+cnPU9H0x0N8sHVOeMQeQzQyNuJoxAYVBVHIQI2OVRq2rlM3+VYZSBPAcvljK0oYiLEV9vHaztkx3I8j6byl+/70Dqq01W2kYmPibhQZZdxsefYF/1iTm7Mw9AhqgsgtJ2kDVlgOXYwLsiJ8AiIgFeVeMlwEvPUKHvpHWSZYqgMeaeF3o2sDd9p37wyF7zgky8IUis0Bm2D3Hwhq/d4fhAkIuoA97Pa3KxFmIlEM8FPict3FaOXYiIiblQkj4FEY34Wyf38VPTwg8yYJ6HmN+RvwVUeE78a6iiayUM0xFg+WLpRIjhogVxj7bow+ATpPZJJDITZ52tBPyy8yaISp5phag/iwKwwt2SLUn5vjuNoFLVqtA21lIdr5Qwlf5ZS/JnEp5Vj2y7AXOUZgfIcY0ms16/lBNqZH/RuBPWwqWcqeH+ElhQaAjXTwTuxIWPgrjq2cv0jle56rYMchf4ZRBryDXnZ/vr1LTvlo6zQRLsPdDtPVOUDa8wl0+j+dUBcRy/67yYFVEksitqggI1ai7aInWuLLZ4PjxXjNWUJOKfDWdyL8kfnADevl879nSQcDMOJmGRWKS+ryG1SY4Oq5Gqpo7355SGcNiCkqXWEzagbyNoDG604HM+PIcwKjf1R4/5se5vAQKM1Jr4TNJGUEVjJ8xCj09IRfN8AmO3L7FLK+GSCiDtRu5B65dZS6+lVDkvg3pFOKHd0vprPpjndYqoDhpDqsLkJXD34SXRNQY/I3/YKIc1jD6UtUIULHvs35PUR1jAuZiTS8LEV3HKl6Or4xcxPCX0fagM1PpFO1q8MEt3jdx0rh2m5Qbd7RuxfcNlxwi+EyII6X+UfjhcwkgvhocXPEs+RLO10xlOvVkG8JAiB8wATf8VzPfigmWXunz6y7HgqtTc2iw3OaRKWnH",
  "Ocq2xV+HjALwrTotN7S+mxR+ITCh/SZEpew4jJJWGpbdu8C0f0kdmI6aL/2xUtaLTXaU1IxXDQ01zHqhHGQpInd9bUjYepMZa/qaOhO00wWRI7zYEY5M+7XQm37pirPR7Zu2NGHLL12HAnXubwnwuWLDwY00HPyKvf2b7IkNCAtZIe+5Cb6romqG9rHfbguQr9KDjyGzj79qkbu7BbGn1u0PKOX1HWS2OywOlXQ4mVLaL4Gn4SXIBX+LU6lc1O2ls8hc2eWwRvlTii/GnND2uZG2ThklUvNgX3TJTGtysgjztlPUkPuBbYixbXdsboCN0DNqKys2rqF3ovCUNIp3ppCRBrBnexL4K6KbY6xTmuhDagffAcNyjXBUQdoC3tzn2q5wD9iRFhJaQlYUDyVuEkhmEuDm8l0pBjTKq9giu2QMLCU0fA/SocCBosuz8bmAM21aKIr2WhhFMujVqkdV97bfA3NpzU2Nm4oVz8MZ1Z0tKatDaoPUpGJV2FEXPT1v35KCRhqbOWMybE4qrShFir3JKp14O2t2Nr6Ty4bBmHtivh/hGWPy4EqtCamEV5jcwA8U0dhhfh5wcTSiHxz8g13jeax6j8QqqRmlJcDM6nINHt56c2ijszveYGgOBt1vAPf/3a9GXDDAC7hAIQ/ay1dLWbQSpTt2IXTU6Zo063TVwgOtsrWdVbpUD7A5V3bhXXoXZ/YcKi8rPLt0zy/W1vCC2TWfASF9QhGKE1EqjGejXghrrPwDN4MTHLP4DmKZlCgGXy0COtaVxDrmlqeDg7NToyTWabMk1tXgxjMCJemxE5Fq84SVkPWSeRrhRx0rMftESN9DmV3cxbSab7xxZ70r9PHCtLSXulJn/0qeV/hmQXF9Pls4CKS8vnByn6qdVcNgN+taaa/uCXp1T1q8ulZdK6kXtuh79STix0YS8feYOXxfZp3EEiE6l2ZPYisw7Zq/j5VaaKNMqtHTJ5isOG7dc+EY6IAq6hGuPoLcV4PvPd0D8t/IlIbc7Q0G6ZhBmQ85l1UJL/W/LCWbCqm7kBn4/rcUc6gbydGv3fMgLAa3xIP6pulPqO868B6B0hHMQbgwopvZ5KcjmxkCKdIemyZCouXksEimwCqYmYo6kG0h0hYqEEi6ELf7LoUmTcNFWdUDlOZcPkgZTHPhFFuQnFWgLENjIiYeiHgl2KDTChjFlhNxFTRkH4r5fZOVWDkWGCpKOTgDoVHVeh6iCLfN/zieYE5w9mO0kynWQVzJmWWwcSjacZb48BLBJO1cXxKxDZNiGiNFSDmhtIkLS04bkVGtBgE33KZwSLHq4CW7upV7WPiilBG41+2mwriwGfqneJYLIxlSna/3paGTG5G5U7TUhY8xd0OLCRMGfMYvPP/p7DsssoL/ohIC//4V/u/t2+Pjc5oHXB8O11eWU5kaBzuXgmR4aZh0ybXO3xLwOr5O0ZqIUjisGjSHgcOO4/wRQjDrC4v0H+kQoMGR+wcxEvMKLYAclxJxStYt8sbBYHCJu4ySAZ9X6Z3NW2RqmHAOtatJ1Y4cLghqo2zmEOrAlvgOQFKz6tTLswHMA482m/bGohJfz13qagiUGjEOkqAkk9sXBjXEnUENdWHQoW255fy68IW2yIXgokNI4iQgEu7/9Klrg/If3oI2L4q56siD7lR8KkPFl4SpP7yN/5VhD3E97EF2SoOUBeDkaATZbuYhdDcPl5AyZGWBdStj18QWWDe/P1g33xism68C6+ZtYN38nmDd/N8B1s1rYN38fmDdvA2sm38pWDfvAOvm9wDr5r8JWDf/QrBu3gHWze8B1o3/tWDdvAWsm/+HwbocDU7cxqCWBl3kmt6Jo/1EXQDfSuuCORbgsusqE/24NugEqTqEBCaja24icP1gPvjJ0/nBnBaAr1sLF7joiogaj5AbYBn1C0loxZ65NmiOJiHXmoT0jBeDvEv0U8oghodtqhFOF3b2RDuiQ3d2/+AhZW18piOHxCDkDuowKa63",
  "N3QZo768fLgIDin12W0LD7lgHZ4WaEMMNKiQHZBnCYr2GxqxDfW+pnKw6xDesrdeqZO4i7rOq0DfiVKAJ6gAT5oK8Pqvp4LPEhxOoozfdpZyPiEtgYd12Yqh8jdJJLDw+SanZjHmM+N+pLxV0p4txHusQryN/+mpt3YKbQJ/IMvA1kTCzkTUm4ZsEfh2ZTgjEnYrRvG6FqN4vdKns3kwZHc44783mLHxNmdckXDy/5d4xjUD+BeFNK5563+HqMZ/Z/BivD54caMv+3fEMf4HedzKAMiL7hgfIELAizpifOZdgT3Xkk/sv/Hmv318j+re1/zu14b6JKvzLQQ0EGJ6BkwIi8xtjgpKDVRQ3EAFVRoVVNVRQZWBCqoMVFBVRwXFMgBBgGeg0wdVD+sJ+/olvV6vopJbaEePdWSQeXMpCnLF9RxkqlFQhld9lX8M+6PmKv9fs3HF2aewQprxfWKwWOBeT89tucol6gboP/wix6CdvUKbDykGr6LUpMRsK+HIkF+3gcZfSTiPAPtYGn/VyDCpw6ECPIT88tW0nXAxG3BAS8AQKAQljf964JZhPWniVHITh5UrB1HVjcOSNhXTPALb5d7JGFZKLwYHtGaHMFzk/cAtBDKo2EyIKzXCN2DVELsgFva8MQEwVBhkyxZoDjj/7cbVhgFr5V6MHzNWqTLBYTYvmydYLAF6fkMQEMXNLpaSyKjDuR52wOfU8LWPm61/K5d78whvXD0stlBYpPOTcYB0/kpFaCnvph3X9KUnWQxygwNtrSVjpZQca6+qDY66p+x40rFC9/1EEpAMWald5v5yQF5lY7XuOUrCY9w3t0wXfi9u4Pc66aLE79W3VZ1EyEg6297860iGPQNHwBvLDlKB0Xi1ycZL3aTiJfmOIvS2ptqHCcw3MUkHyRqacHRBkJhg/EtwM19KHwS6j58w4XsPb2kfSl8G2StRSzB8FpsTBIV2/O9GDsR6GhDBjY78v+i0mq8kIKb1HgtcaW/VDnDm/b/HgE126dQ14OUzd0NbA2+xNcjL5TLIhG5W1RLcrcTUpASTqVAClXUK2gyCOSo/eSMLxH8G7/lbgzhr9eIEbKWR4HcmM/tWQX7u3xPTCbLrvTCUNnDHxFNWvymeMu9hG+XHS88qUZThOpjXx6hyTzazRgpnW+xday+lbYCooZZjMZb+w9s5+tyQIg3IiSR83wIn0GXPqHUXoY+u2d+3YV5JvOHzY7kn6p6oe7qfTLdTDeRQz1LZkjCZdf4IlIIgN31LM5j5YD7IDwa7Q1yFs/y8f4uROz95Hl10LfgEuds4Wh6Zp/Ed4qr/+LqHyEeiMd7OP/7+4fHfix10PJHzabSBGX0qXU/XtElqziFt4Ua3BP705m3Jq/9tFi3G+KwyZU1tV80Epn/SZcQaD9amk1Hmpv3Kiqna2hJl0AZCaaB6IlLlHTcwkX5grvpg3KdTSKUMxmzIyjz32MYrSgNWC+DdJrVIpbtQr2RmMb0zETAaA7EabO+ZZXfjdQ+jSUc9j9VQuUxmX8BJvTy4hnbXw3dkzgWm0s998wVwijvfUMu0dAZ9nQ/02+BR43X7zPsugRkRCXCSMp4zwgshVtYMDRFX6aUw89QBHBbxedd+sCemfkKdSL7oL/06wBP2Rh2KpErlhmzlHJj8GHjxeBEXE/JpCR4bNUvlRnapXCceGNhL3HNv3CAZrIFoBiWZ7MJGbdcI1qyttita7Lywx8W6pRLDuHH9ZB578mHfevo8SKnybVAMQsNfLp8TxegjhWqxa+amaPBre+5BpLEQIOrA9xkaVv3joDFMcleR2tY69isL2B+FI9wxx2xSIW9FONflYkVlj5fLZmZpqgb70SgtItGKMp0G9rQjk9DA43lWhHiMtw+PjmRMq8IqjiqQZcRFXd1CVhBEyBonogYqgBBYG81L7ClfVXpIVY59eJsMH63Fqi1m20AQlTRyaucGQeChIsacCLYbmdyKRiakTQskOfzyitAodtbq",
  "eVjz0YiyhjGOZ/Wiwt01FdMNa3iqBE12Lbr20onwDap2oix2++zoGZXQs3YkQ41hi+RiH0GL3+9QcMUnWcNOFb817ZgIw8QN19oex7dHhfNeir5xmeXWJBvdJ8TF1jaAG6SgIOlSuS+eYxc6P45OwQSiecJw3/ozx/Ta92qny4oOZKh3rJwIZu00VVgsClBWJ65z8TXIqMMLjfrKl+5F34Vpdpe1idYh9de1zDIR1UcW6VKwPzd0RR/r8qSsKV5sVxK2qsG4QVmvXyzIjTE3omXYrEZjPiQmtJnk2Q10c1UJWdc3fCkq6AjoAzSfyebyD10c2Zp84NKdNY+vu2oeR808BrlV87i6V83jlVnC19Q7/hUFfRcbFXeaoi6xOlCgiXRtLe8b2jiRaLPiItH64iLRuuIi0b2Ki0Qb1vSNNqjpG21W0zdS5T+i1vIf0aY1fS82QCfWYhCQl7p1lbGdVx4IS+WnMEqmjIXCVqB7xYuUpAJoeUNhLGzOqIc7mFWqOusWGexzaytrrVm1SfmnV0/UTpcfuGarM/JEfOywPkp1XKx9kOm9vJklYt2ebeyMNfUr1uBjFzNZaiMyAbIkDH7XMcAu64MJ8f1dV83X1fWI70uuzPKiGENG+3AD+UVVKSUHiFmZXcvuUq5/7v+L1xBbdqLqjaOtMfVK+yDshr3i+IiCNa+seaD5oSp38GjjifuoHg3b7EVflLV4+Wszs9G23bQoYYussZT166wzHK4vkcf1zUCiu5qUjb7bdo+sfykKXkYBfJ1rV728z/ZpqZy3mYhx0d9knexoKSNHJEU9KRzLm2xepZQ0zSNIjPMXOQn+5ku8cRlvUUFzwxLeucwNaSoEH4ygu02Lcyv9QLSXQxyW4WigRB/5sK7DhtoOrJHDxdfqMn6t0nZkVNqudKXtfLNK27b0KMqf5okXImaNLIlC9UXLkfnTsoeliRcHt6Qa9d2FAYjSYewzu1wRGWSaBi8MelP2rO/qskFdChg6zcpUCJfgAL3VFal6ru+vqI0UKXMbfvmK0kgPdkX49QdRQxM1TOT39QSiytWEBjRhB6vQ11Q1M47XbW5HC08mJQwHD8jilRQfKqAL+2rGvssQaYxB1uF0u4TRsTmtPfxaRF2HsKhvxRMOeRYDB3/AmQ6c34fTIryO6Y8oHhuLl2Jx3CgpwtEsjgZyo3Bz1x/2yKRdlNCxZRGnO7KycRhFnjtJoijGWk/xsDvamxIMWKQnnEFLh/67fRMu0qYr7JATFHIMp0654EwQvDstEH/LyBqExPlmWhXdIkow5ha3EtVnAlJrlebULhD/vt+PdcpxysNRM5mEqPQs/GDTkjDAuki6SI3Kuakb/gL9EPn+1UPP+CFRRdcSyh5JL0Ay0HvHWEFipWhYjbJLgjUIeUIknPDIJODvl7y079j9i7RZrC1o9GhAg375k/C3YTh+4gdJbepUz3r2SoOSwPDO63vRCrvoalkMDooVpbVRpUt9/JxmGzmWVLsMpiWagnltYHru8xBPhL9kTDDb+NOgOBdmc9A05klBsBrv7CN+4CXQh212a6fZX5L45rAga3qAdyXO7hzNyWmvgqm8u7tFH3khBX5pLiZEF493aytnLCp+kFUyNogGueWsE2bsXENyfRjjSXYTL45gWJ5/Liz3zvXQu+4Vk+yGjdQs/zwmn1oUm9f6u8v90nLLrc4HDPv3W3Uuc72TV4ptmOhynofm8Renpi1UFJ1/4RD4LiZXENAZSjKaV0gnjE7YV2/SDE0prKSdIk8CEA62xY4OjFDw5J9JOiWY6Zyj3jnZo0TrsKWwgFeKbxFOMAIcmc9Tk6IMx2NlVIEX1o3zGLLfESJdZtlsRAn0LQoVLi4nrRnL+DT/XIN0HKGzicAlEo4pMB0qFKAlaRx3NVZu+5skgr2BWO0u/JkO4bFv85q4B6fti2XmXKS6v5T3ezyGf/9iJOLQVdlrMLb7g1ZVlHY4nblKuc/bFUNJt4V6LTBvj13H",
  "fZyLMvDiB5eIt48fIn1EBzOJtON2+sYlSYpe7i+FFpFLLaJTJb1PoLeqqaxnc6jUi776HIRO8HCQ/PBfDzCklO6bOfHlXTsrvlRaYRxdBTfQ+CaaLEUddLUHROmNRy2jGYcIHzlIplVpEYlH8M1AFdz+xTrrSDid29HD4syL/ARrYRKVHTPIAtXPQGpF+iJzxYNrcX8s7xt+7ynI2cAw7cKgdMBQZIND+3ngPcixMK9mS6l2p+Y+SvoPru/uvGtKAcsnSzqyzacu/YPdvnkBt8C17+N8uSkGnfnLfT2QLCViMqgC/fGqYGllMvi5PQIrSrlehuh6kNULSuTGJ83NEOXn6GrTjETtNhFXWAu/3CRoGV7w9KnrKJyFKzjhOJwVsQjMhPP02thXwAUGDry+CjHyBuvd5lKe6yHpfonSpmpGIZkW/JvZAaaWobQ9GI9Waw0sBBlKz22BsXwZOuUj9tcFN2Gp5Sj1eFlxQmCHSrFyRGLlPNzGor3B3N8fwfYa9TDFAGoOChKQ+relBQhIQRFCTMFlMkBP2X5NJXqDKpGSnxyJOZiA3phPsjIr3OBp/NzfB+4Q9vjK3V0VB9Bd2Bt9fkeAFBCTKoX8u10uVe9wNVQSL6heQLDC3s9VvPj8gch9tjgE6Uxs2Hxy3k+z0pO/onPfEDtj2Kqx2pFwd+DuuVrmTqR8ZbbxRbqyupwFnwHtakpUPqEZj8UhR2MeEPIqjV7PQd0bXFQL+NKHt+I1ia+RUu7OVeD+4ckTBIv6F7gWGNF1A6cpu+n99BN27N8SrmOwu29dHiA86G1VUpzX9yOQOa+BONCxDIFyhIMFJzY/BBGM2nyzgAmnBnBzl2bdp+A1q9texl15StlAPTu4vZwkswhHDCczgKNWLmI+pHrFvqXUOVJLTvSZf3kklUJKJAVaOUjD+uyH6uz7+8kGJx4/U4ZcU4eqBHZniqoiBCVUHVtOQtVzXlLKImk3w9Ii8xyIAcWIXIVk0PBI2qP+rGAEkfweRUSyj1QjkDN9Q8JbE+TJ3W+EYm6NV2gLSIjPQqC+5+0o5/8gSM4ZwwKtQsrxgjbCPkuEFjcRcxbaWBKatgR+SdTHCQlgFvulTFIAP6x0hGg6eggq9uUkHiKuKy7hX9WviuwUGdDqmGVQ4mLPoJ+fvbRhSloa5wtm5+lTOJ31S0CHA3XggKS8wiHjacMsMJ5LfNcNQsVykaKKASk7gaR9T5+Cyo3Z/OA84hyYVO3pU47l1NfSZUAkQc3B5QwUD5gCP/jGI/og2QjsDviAHfRt3onMdjtJr8R3hyBwSFdsf0ckVSjuRsLhajZTTti+a9TUcHUCrpeUvbBRhgodsU6KKR4M/0a+8/D2nReudyqH65zKeQxtBMBsE8ey2b7Fmxxu4E0OKfxttSs5VK7ksNWVHHa5kk1Fst4lJ5yT+baOjpeCCvN1/7GroL6YZSgE1SCMFO4C4xL74gG6wcJ04Li+b8KcsBqWWlOyZhucAeURA05AltCgHKyGARaDA5AXCvQnk03l7s7wLVPZygfJ3d0DCV+5u8O30I4JkpopNqUvIPcJ3txPEZOJlZkE50GUbLI2+SXXcXq50ApFw2pcFpxNTg4dxhh3jBHk52xw8M7LcDfDFoR97fOoShnV3Rr/IOwMqmoc6OhTkfRn2QlXUzFmBKzadd6g+X5G7sELNUdk5EZjlvji1xEFgxeD2zkVC91bBjNTZcoGSGWLqRn47T0oetgag5jhQ5KrNI6LXpGBJKKDG9O7O1Z14W/jpXhiSRMqericFXQ+CTHEFX9juPngzKIhgSYugTrA56T+pDnZVDvMXTBfozAVDnqOGFdaYCYHc00o1GuDSFS6Wp7RGby+VucJrxAtauCJVhWszKWXs0Zdcp2XxTRjcJWna2BhYYSxEVtb+m8T9Pr1nz2Y0+qBReMyEB2jKqYTj1a/58zy0zxj0eJaxA0KI9FltSiyRR+T2pQIWOXEMCqQbfLcGj5w5pBh+7R+",
  "rWYDdZdoLwprh5hekskvEt2+eV9kFjWa4JwhgR4BY5fIH/FEveLndQ+FtjAV3yGa8rVmWzmFsjWcl6ff7JJbX99sPqa3uqp2ql42V7yIn2nYI7ADkUtubVnS640zyQlq/wrV7yKZGbVJV4MBTOuM3AA5iCigyXBSN07PUotFWTatLNq8APtqJbb/TWhEBkBjpN/LVRWSEAeHLKkUmsQFMehSMeiHt/T3otQGrpeeuISgDGR5aNx9Cjc8jMGKhi/5X7zbhz3m88qWinlq9UVeoyYX+O6SE2AML9ZikHkRRft7rOLeUughGsl70QA9my8hwXfj/o+fLJ0fs8UUNuhlLHzgBLvZlJ+Yrnp2gi83RKYeHQpkKoqQyGOFgPPY/YNrgkufHxuu+o8oGklQb8mSkmosEMiS2sF9lKlqyFOBF8YMCyXJZQaeVfr+s8Dw/rdBTPMuiGnWhJhWFsQ0+tUQ09+i6OPRy6XzkcRLuXLKuyMOvjBf9sez+Jf9q5AqE++D4HCVbqPkUfRxqeLFPt7fvllAA/xPWy0nRc1Qo0f2POkMeCcyXnc7wD3W3IkLNO8qHtLyoME+WhKSkUreKjxbWaJAWbqcokVNjgDFHNC6HU40wWI6pqlVSr7Nx3/w2Df1iYKuubn0TYnEx1wncEvnLRblHtsrC6pgjGk2y+YOmRn+zMktpBlSzrWdsnYD0N+XlA9lYIgwuRpVK63ztQ6aJRrjAcw6QFlw8HZQE5FaZkb5T0DVZMHBdaXDJWuBbWUbu1hEt0t0JLEDl4zszAfSLGVM/K/HceG0jQQCHqMtsGAksMIRpu7+CHMBc/oePsTxmCx3YrXuDc48XFIy0xtJ9zugWubESLKAQtD2JMZF6+/1/uhiUbwKFhi6895mb31ZQh55Cga4BM77uMgqIOxF4BzDdgf5E5Es8IsTvsjSiQF8UlHFOyKhHEdlv0L6gMlEKe9KlHAEUvgF3O6mxuOscBNKuNtrHhQpzgi9go694UaBbeqxzgO6g7TRIK2IIyz64MvngOA1nion+hkigvwE1opAG/CkbLXDJxgOCIriRCmKk3Lftsl/9Fw0OSf/hN0ZX7pSccEewx5eGt5S0B7+GVyG6Y8LmPx+2JN/BkmBfnW0p9Efy/4trAgpAEX/7Lz1kXlSYI4CNBIHk1LEFF6HA9aIuTyg/q5L3PztEC9xLQzysJz044CcAP2EnQHcJiErNdryvo/EC6D3sKc+khXscnAASjt1B4oE6EiCZICUEZJK+csClNu4j/IHqH1uEF5eZhVmD8LqoECHcbMVWZFgsFMBqwqkG1p/R6VXnTwrygTxNSJ7AnTDV7gWATDOkozYcH8+p/tvQFCZYv0EoPrTjDKWLOA2EP++e4QsYMc5fgvTsMjC6DIs4OpL+Sem/88W4RV+bJx+JrtkKD7RDRgVrXPIk4W8SPAG4wr67vsEpGt4K+VXCtDjz26Cvvu9bIz2cEx93Xc/ir90R6ABYNvDKNrOUh5ySHUp8I+p4x29f+u7wTTNbmZxJL4StnU4oQz2rzFTEls3sVxCOl3APtYzcIP2VLx1GqYYojBFKCaswCW8OINPhc8/oToSIi/Le9pD7jJIi8FtAvssxAA1meflm6+AssmLMKpkWmZTcfPpS+JU048gDQafs6qsRjHeevL85Qvhs/hrVn2Eq24wBkIxytSjVJf1G3ENugXyE0ayvtWfvsF++RJlhYLjn6R9Q185oWuv0Y50k2DoLN88fv7sm6XzP2EOYP2LMM/7Rm7nH/HaYZ7j0sxiOUYQcL8S3/pRXHaDnHTzuNBpsjBWSF6E3TMBIhiLmy+OjqWH5gNdh6l8TebetDgLz+/uFl54d+duY90bmGGgnqT+nVEFXYzqAtlZKOrnWKIE0VJw9ziBvwsqUCZU8/OgqC7F3Y/hZ0KjKQvreRAvFkBkztw/h1cUTjjaXgCXOV8GM+utMkBsBCyhMF8NQ8tm13EEbZS4b3QPYmq2oLvHCTDUhO1k",
  "wnwAb8kKoh2+VNfrNgovPIu5pNXZHrpZxJPC3mDc3YV/Y54wnYVnHkPvg+e7aG2/RRhofw82xjwp+yHQrWmJ0y08hKHhIfTOwu1/nvve2eH23859dBc+3HMePnGNJmc/bZ8/xjuOefUff7/ZCeLBASIXfshzhVUJXjENHuw92WVnoHwrpwcIhWh2EA9DZTmKQUcWPqd+6AevQ/zacEha+lC6PO7u1BVaSXRDigvfffj+Hejb+J5k/NkL6aqOxn66uwvqMy+7//jC8aZZhDMOj7PMOxzCZC79i2BR4JtRBM/GwN5UttZhSJ5aYCOxGI6bRNuvj0FzX3hygNSL72tnw2mIzgbgnYcLWElgbvQvWl4FgwwJ3bu1Zbwwo0wNrn8LxNwT7hgnG5+5UXaJuxFHBv+QPgT/wp6sZmjkdpHi4YXshq9fZgsgDud+8/WwkfQXwI+l+Bu5v2CkEc0DfA9eg4lHw5hbiyARkJptFTBijAKIFgjNKcwb5/qgOhf0xx/dfnO0NatdQzqur69e2q92fcM+tvMP8mAO+3/f+fvODnNften94c7fe16eXt19yuPh1d1NPMrvoD/f+/vw7qEvBXyj/cXXyfzKKRaXLPeFKPOFMxD4jDw0oIgSqO2Pu6Cr4k8hqD7H3yNYg3ixvQijpCrInrVD1UTteg3hF5RqwLH+Pbp9ttyG/z4R//3YHPLCe4n/GrvUSFLwYtfcrZeF7Uah3YsbNOHy0Ik4uWLrbBIrgptVahD70kdxdr6v93YBe9tJ1Cc9ee776ubZLMjO4XYtd1GBsA7ff1BqTNMMDfnZQG5XscGyB2qD3d3ZZyBD03/JeUlmvvJJlIY36MHOP7yffrq++ymJ7uD/0WnwOrrLYbgg10d3wOTj9K6IL2E27q5wjTAG63XkP5QbqfCNbdpqzC9RK9kWNgz6oe7gBcTxwz8LqqGLOmqBrANIJx6JKb0As2dNLBXw4S1ojtiI7ogoSugDf3J/KMtiVgS2OxXBjDiS8RpShUssahDBbA97Z9k5vShqvEg0i6kX0US90VZM+bXwLw5Th1MN2Zx2DMTtIGnV2ts0wnrlDxAUCEGFNgscmYzgImQFzFbhhfo9iBvU+5K+90KSwFZabH+PLjHTyKoVKm+id1aiIe/BTvt++QdsrIdiS8ntUvoyJ1cZpMoKKNe69M18RGi64M9M9WdubaUP+ATAB2NdGaPEDH+xPX393f2bCfCRbdJR+9BMbMUWiptSMoPgiUE8nu8y6YXnYBJhp6R+Nway31xSfk+NdyoDPyqk7+JWhfRvkqu+w5qCoeRk72KNtkcEA2mm16Hn/vkV6HrujlC2QAtkDW8ee3u7iE/bh/d4QOwYteDroqIJilJJBOof0oC7BNEehG9IRLqjhFyJ8u+fEAwifvfNWy7Iy0I7g+u4cNhcXuL7ySUMAh8Tf9FVGEtKWTPhelIcyV+wyg/2MN10gd3BP/jJmNCaUW4wnDPF09/FgqP/lWSqC/S441eR611+4tB1vP9yH+sLhpj3X48p0dZj1ydaIqEBHoruagzn6C2XP/zWTF3LC81pqkJWQQvSoJAcZzYoHodBhr4X2vLIFil5y4p8kVx4MYgGsHhxcblIyNxqH1hKHEeb7RUtsm4XPHmy65uhykEFHfECeZR1H4vNwckeyjPWd/lMYJ6rwc4/xJ56HRXDhxqGAgdRUCBpCMm3tiitVojMp0ZPWhIwsklf2HVNsxoaesihkWo3bUuJAW085tC8p8/gxSxtkN3KgHVdq5ytXsk7XzLVYY9vDl1hX6L13+FiTn8NvWuaOX57m5cxUvOa32/AVrpa9c2UekCmAOUssqvTfBNAr5HYO63XHWmfjGuGDrQWnldjXxUtYI4/BgZRzVsm4V86/sbQ+TMa44fBdo30+j6jNDY41XZFBWXYNfL77nfRX20Ev3Lrd+/79k1/vemGp6lQKlD3utf4YcdAahtBjgv752qKjU/Vs9n4KjTRXIE+cXdHP6V6",
  "u+ne7C5k0vg+uG3Odgkc3m3fyDu108IOb/y8iCrjJfMYvnfHOyzvjuECSNgK8Pcl342dYp/bWMZi1vn9UWl+vpBTOGetoUH5mwzJOhpUUQM3M2w7yU0COZmBWiAjAZ7c/Pj5vr/RaXKamrqUWj0KKMOQhBFIx4W/prZQY17QG1OoYkNsmxJHCI8EHJ+L3134jdy+jflQmtl9OeOqsaHYeu8RfUI3nzGgctiQf0sp/woUYuuw6OrdZUgE804mOZbWK0PuuENd6E7Y6e9QWvp8B8IG6NAGlvVeRLNriCo9cwv7wJUrV67T/U5X7dVfcPY1pPNVDewfkbuF44aLs+gcw5U5m0BEqoARzc+UEWTk6yyJnF2pHkTSTbZPzenrEKbm6gZGF3AcVQ8yMko85PetllGpG2LMBFIo2fSx29/dfbz7R/gvhdS+/vC9oCO1TuhM6X7E4yIJKB4nCRysBK5cKZovmcvU+sMdrbujvZyHiyI2xyCq6QXpwAO9xQxNe+tdnNW4Z7SkZM3nF0GovHsSQjjMDRDjtZxmX7Lpa/nK0ku86HHFhXdul5RPdAbyNjrHDItQhBYhvLoI50o3qAbAa/Of3EAkQqEstTy8ummnAvn7QaVgupjLKEUKg69xh7PBTKknF7cIySRtCHSIOL3MoviH96+P4CBmKQaow7f25eOkNCL5hu1Hz5wPcCg4iAy3VEw+Qv82w6HVRiPMBNP4cyHaGbqFb41xhGOE4anVg8F4KwYIf4oe5bHSfCMifGsGxwU+dSk0wltyc86Em7NgB2e2rEOLX9MBhLEEwvqn9GwMV0gw6hJDXRgXbHrK83AKU8IuM8rS4IpQBWX/+8kjLVQ5SklBF3jx57uvlsJSLKspukuHMfZFNUdwGwGzQUy/CN57e74Rz0dJWnnbMAQ4GxzUVDQJ4WDw792duTAhTePQWBmyM67pCvgxWxr+FsKhPjsPZuhsj8/4HefDISjBHrpj7sgZ49e+YZj10NE7R5/GL+E8n8XwRCbRypTR1R3u9UFN7QtyVgurb49hgoMrQpgueO5M5nNnTCWSZafNqk9q/td4IkSEAy+XLxeDPNpAt6mFCtyFnhGWQfCVmtouAchI+A/ecDZ8K92Goc+3hzmZSbrVQgt7ZVWIWQsQaSAnleL/jKH3M3si9OQbl5dBps5SMIMVDooASY9v2T7FbqkbABuHW4P70KSHnxlE9Flh16mFF8L2Oce3jqy3Nqol/2tiP9cEXbUd3Y/S+Or2zZvHr05efXwF9zl1fd/lOn3TWHnU28O2FJgMtnFWlW1W370nVPDZwMrQlm8EecHWuM260qJHXbX9MlXbD8l7RXbFavAKUVp8A7igLiah6eLrIoENj+xWEEbgfAnFszTKTQBJ3fn77dk/lueP/74UNKESOBHd4UmMVTjyxEmo59fHHBl4E35KRoquInX2WuYdjaO11OG46pw6PBFrMIQd5t++ARFAljCUUoAyoMquA/4+aT+tTIRMxQgZ+hjqDCjzg7yXTeVgxBLhcnYGSphZf3BoB4KLUL6lm3DEFWpehxjCroLrG7ux402Xhcdh437fE1F3L+MFYxtlRWm1M42yIVtbiXzQWHM5xrZCIkthcX23GJyduQnG6KoMYLVYVW9PhGr6BBYOZ6Nq3swW5hyFi6wqYizvQk0c7wkDyp9bj18DJ8zk408R0fEXuoL3FnE8U7f+9Er2/B4uF44ncSbcD0J/PlPjJy+fP3c+4E/He/1neP03L7kJqguyO0q8+DGeIh71U6g7w9K8DFHhZ6hykBzc3h+XzksR3lqGVQn/mF9xHuTkgUaP7Tx/djfPru/mz67RZzuv+Wsx7I9H3ofWeTRu3paxj0CCeDnqLoX3sReirGPFUv3kJW2FKj7ZcCwJgHn1jJJkwi2K2OW7zjUIRYLYNcQVELy16ODbMrQ09d/dCUtk2FPSB5/41PbGOqZYsCaXVi2Xn4k7Y/oC3zGpKA27ohM95wPstIoL5dJj",
  "cCuEO1R3XZwaeG4Wj5KJE1Wzqub3LcwhFIjd0D+HZ8aPc5CiMNOR9Az1JBLuUBhfBH5kz9C3zEZ+n1T1bDADApgU78J3oI/qprMe0O+PCch0/uM//o+nL+LnNc3MNO70zY6HLV9kZfx/7H7c/RPqeuhJiDCGlj0JREFhjgszQ9LB3lCc937tPgmcGA9WeNcULcq7W29zsYk3FAX/WYhg9lNtFi8rzInueFQ3VCwZukrJNCSsyIr4chp2uiX3frygfvwAGZMjLB6Ypw9R4TQWUWucUh3hlrkJpyXmuaD95f34+qXfYww5775JiGU4ZWVyhDpwzLuIkLeC4x99SMI8ZGLzmfPxzWFo04Re/4jTDouv/8Aoxs7QeS1T/m7D4liHxvytr2OGBo8216fAh/819FLGjtKxb5x0kBTJm2hcI9zX0heY8jZDzf29RGy5gVd0uIYKLZ3+CpfQxSoMuW1d+o5y8Esiet9ysDg8HP67hZC+r4M5O9TrLp9rdvbArEdN/8f8CxJCtY7mx8be37wC3iqTdVha65WRwU/oEztrP6+tON8KyyrJnCKERGBW9+GsgrofJs6n6irkJIqK+ROtCgT4lXI0BBog6m9Q7s8YWWhV+cMS6UxDuVD6fYd6JMjVBmtQM6uilihtqqKYXU21rhe0a7ih+aWCMG8DM94V73QwuegUpoc97ApRDKOdAgV80nuyu7s2oMYYrXrHPK4lB2GKu7GDYJ8Wz+l9yq92enl6FfDSOj2Qy9aZ2hkvrmzr7clGQGGXEFeLDwraJYAu11yVCkWu4XX/mkIw+FCifbSljODGE8R172shaJTdShUhZgG1lpXlnlUs+TXWrsbY5aFROrJ9fuZVCAsTTi6TxeUsBvpLM7azOf15I5DvuKZlo762vfZGCczuoYyTRVHWxoIxuyU9+jodZ8MetTkSLo7Oyqq0IWes5VJJgCRzRKrXF8v7jPEURAOURAVp6qp9C40uP7eEAp6StNGVfLBKKZwgcjkbl5JN5HW/60F6YQkbCT5vFEZJSzzghgO8j6s4WoTj0qX8HfVVSYpjvNlg4CKVjqzFgD04nqDdO4qo67qomy7LxyyHiRJq4K/edyX0dlnnDHitIynRfzxDEfm7xNzmMptou8q43hgGpKrLGrZrWMNUukEyhPyzIKiSlU+vIsVE5BUUrYhN+LU0gpQfkFT9Iaf7Q8VGPkD0rPUJuqNzBKonUnSCQW9H7BnFinfAO4WvS0A298XHqdC1PBDNZHbBPMg9P6jqlj7gFLfXXZa++SCp6ZhvvUfU3ZmWfc/74lA8CirmPqeDg1PhvQpG1rQFk0HFzKrdVUdPdrjqgvFAxadWvVDE4g1HD4jDZeRlemDNDXc0dKXkwrIYBXC6/RG5z0mT3NryJqLnr5/c3cm/D57Ds4dkOIJNCFqZsh4ZucjcvrZVSUOSMBrxRxmAhJG/tSU7h68GTZYFdkrgTm8o4xx0xj1DIRQfSnsDxteG1K8o24SY8CFaU6VpyOa8bn/CSvIpobSbHZ1iisqGdgl/wVFLHMlXcTf36S2mcgqXWFGeJ5jabsaKL2q7Ltpdxto6OzYMsHP1QVKhOxwcHLJCd+qzI0niI3EaRCyYy648km6ttTZswIKjwVBo2VHyoKDuml/tZnBL3fTburOcIObWCoh84jP4r/0M7vb+KGCRjFePacHZubGW+Gsi97x3yw9pq8XdHf2gnaQMGHkBS0SJ006xhgCIM0Z/GJAZ9m/xrrkhVEI1rCRrs7X+LRXrJInDPjG3phTSb2tC3dHjQjgQp/FW/OzXbuj2xGWlt3t4KzgrmvagyTKgwNOYwle1uaivzFD64K8ACSyDqy4XReXvv/Gugge7AUbJXaH5WgRQyQ1xgoEW6L84HuwaDulTdEjPfW3pPwTaqMHSlODO3ZGfvOM+bvGLJ35wS2b/m6XfN56lqFr9sCta4fLcBIr4wqIv/f3DXjYdHj9+3D/hKIyLh7faGvJpcPDJODxk",
  "A4GtskQPwOvQO/TRR8jG+EP/VvRwKC3x5F2h2dnzgxNpJ0UvtuRE93NDPLw9hi91pfVrJNwGgcxhdqLiDa4wxKz/9QhjKU7oUKj0XXjRyFbz4Fgc8WU8K2LnZ2BVn3EOQF4Q8b6gW3MRI6DxxttF4UxlmEVINjkrLkS+wGNfOiDmHMS1ygAVysK9HEs4sqsdhwI5/RotrIQ+q8PGSVf9L8xTo4yj8q7fBJH79UqV9VzN9ZAyDRkfieAkGafRGiqyaTwNhseYRhkKlcGLaNxTP4inqV+C96rfHyhwUP3kP1oDbUIZTKA8C1ZAwSAe4robZedEKCqi4dZV7PonEOdSgKwwSeEPZg11RySMMvumyMlVPRt1UcUrYMoXn413HGUjrNZ0lXS+iAoncJzu2ldFKOUt1MtE8XPxKvJa6hzbBA6A/6hYKlrLqCWs5KWXmFZ6EZvE0UrzAm4KaqRvtHQiYzXocDy8hd9NM/7wQkZEyLuKGNBPGQ7V/o6EefUQU0jjIXoVeuJSgLF5j106kkg5eIJFCzOEYe/ZLsdJcFDsWyaBbWde5VfLZtmifx0uvG1EYwS/v9x9+qcnI5/Lyx7uCmeXepvZL8cMmsXdjInNCq8ogsRIXCmGLbP/G9FGaSZjjVLRjkLGlmtjxjYrUmU76VQSE0VOrjciJzN3g+Ob9ASQc9jLblKuzdEW7EdZUuoRWM6uI5Q3bNmVBgmbWHmQKAES5RdjM78IGqoHrKobzcBVDlp9+gI6FgGr9LcdsPp89w/7DNPdHidl/xIT+WEudNoRMD+TpKjpf49Q43tEUa42ZQ+vQ7RAAeU6UAkHVAp+c5qoRIH8Shxnf28fRHERZbvbWSHQ5mup5GuYF+KqSkPB3rqxTsTlFF0YCnbnMB1QV1WZexUIxbRGbQFRiw99lYn+oWOUHTomM/OYEBlA28MADaYpVQTrQk9RmoMD0crETLWXUrN327P8F2dXkjb1xQRavmtkAeOSKdiOlPW2mEwxfadw4PpmW7RoDutBztbdTQKeFf2RzwkfgL5gW95zmQ3F5aBwK1j6Hl3JkPJm+UqcEHPmhIhvs4N7hK4+w4OPX3n4J0VzVfeydxn4SyMoaLUCjFv0TcHS6sTt/voaX5A10rvCaldzbpVskM1jc/hgg3Vbn/QSU2koPm4LCjKrxgbizuW8MIQdvlaURhcHLAo7H7EQeeKIPNK2APGlslbXy0XaD/fgkHN+GG/74j7lVx2IzLlWtytKq1qy9fKeicHQso28UybKaXLN9wsRefsgVEH2oQ6yX5sYAGXmBE7ptIYbrkFFGHY8uB1nsxkWRyiOOEsS0nIs4OJihQA8ryN974O64gb8HMyfuPdWPJe4bMyQ3WmCQXYJ2RWDpjDFjXox5WPG+PGTZAo6vcgIWVTTEJ+Nb2RDkSmSlArsd4bNrXv8zDhM1XdP0T41C+fYHvgFJk/6LkSHSMVfBr33RTabUH7Ga/SjCgN23+VfU8qbxIyqeAWNr+JIZJZCXE4ywtLyaXzzDc1OoaeTKja7QZWO5R0ExiGL4TpUPHPJPMes6+KN9MO6alyM6eWcg+qV+lvMBg9ZZakqMKeTTMxUTMIFtjhWlr4AKw7SFc6ND53Dos2Rq75NUiCsxY+UzCmiVU5QL4YzggZ8c4/8GRgVNtGbRIyZa0XEf+FJflOlnyrK+JSLBF20L/5iL4EjrKNqKuEFjcmkbLMF1wdzjXiAsyKYtaS0CH1fHKeZDsrb2krOinMsCHKGf5wPZv76jjS0G3NkdHf6wMN/k9SJffWGx67jPfmKbcNPd4F7+y69NOzRLtSpEfi3mXnAvsO5FsyXwhv0BHqqc6u9jhCoDSo2UFZPCDcHgw8yf3BgB0YUMBS7KC9wsIbOlTXsHLV0M63Vnqm07tnsnETCt2E56VEFFk9XdqcMRbv+/6CkAn9QiBGRydev2T20EotZKNuzVar0taXAseCat6eHbc0MKzJzfdVMD9u2L2YHu/Cfr/eG",
  "3ozGAIvyTfJLHHmYwPgPbn+BaVastLILr9i4sjAml7EhWDVlB1FYKudrw7cFSg76mKsoidPL+PAqLgKXfRU/FEno8I2C1HSz4Z+Bj8LxDNwr+gOa85XOB44SRO0H7mVSUgUheAKz6CEFxeiqZnuktgt+hP5E3Oy7+ApTh2vcE+/r7wkPjFayaVhQbjBRfH536bxXVxEpy9qrwtcePZd+QoU6JbQw+iRkG6ygiLSe7uhUd0Z2N0VmCYsrSncHOi+yo7nzlizGzXBgTJOriiV/A1/LiXPHGAXknp/XwbQ/kZRwDdretWLo4RBhlx5a6DAFuDEL9cTb5t7W1WzF3p3siU396ulSQbXxfL0lP88HwrB+vQPNvs4PGmjcwMk54R/OXOBQfjcl7RB6EZMiFmoaLGDsW4HCcI4IhgEzlF4VBJFF4OQNJxR1PA2dVWByzKGat6Q6ldJ3e95r6aXiBJaoFWyWIkoD2IXy0wIaqtlMicZ8L8Fy82DERMYsObsgMXW+VH5x+IE5LoeyuqpMhDvSbuyW0tTal41tsThsM337wqrpSsXtzOztiIDDbdabhMUE04PzBFHFbfexLla3KK26t7+HV3I4R0lRDmUzdSnpBG5wOwYZZMLFp9jFMAeZ16pcNpcxkFROq0QtcpxcVaAFSL9dsolzgdHYFIarXRfSi8896wCKZGN3xZssjUEYNKIZyC2hst7JxPWUcH4eq/x6Q7cvMs7PY/U9uK5+z3gKVv3Z7h6I/+bvp0MQgBbJtIAzSBmOsHLd+1enJ6//9tPh0dGrDx9+evPqr2SA2TJufXh19P7VR3UrSpyjWVZF4xmIgY53SKkcnTfxZ2fgSK9CIF/Al2V6JR+LsZJheo7ekQpPpzOKgbMxVBiuocW659aKMqZiG2CS2x6vNtUrsvPPGrlmfQwzLHUa2tkAp0vU48VHv0Fva61OMZm1O3e1VRy9EbJjWzKbwTtW5ZmRkfZIRAGtdeYZRwY/05fzMMFpyKb9B3sBNsBEubQl0NvLfy2xetMI/XjeZ0+7rSb03SqCJvN8v/8Zw3ZGvoyRMevGs39hg9l5483J31nzc5pjJu/lhR7ww9s1A6Z3+8sd+vfiVw/9Encgbz57/B59PAUMmRNRmwl05mwwEc1xixRXmy80vsk3dzzGTHBgyWhoUB0YHKXNRIw9HiwlmTD04H3soXN3RD0bHl6+YILW7StDtKDDiQka3wREl6KpCTSghAQRlIO8KZi0ltH+W+hhmfqWyVAJv/BL57H3HE4wUa6+MrPAatanwuxJqKpf1tF5verg6goVz3ePlly8GDrG/Mkx6fXuRylXuEZpiScvn+9iOQsj5NoNlCt2hoiTlN1XtSStj+Fm/EuOQPHDckXyzbqQPgLuOwUlNAXmxV6DZ7u77kHRi3rCFG70i/vdql3jmxU2UGKFb5f2CTm4uURLjQcHYx0HpWqNu86Og2xe189QHR5RkQ1xFucqdfBIJo1VCQAp15z16CFNusLJjuwMwJOOHlquu8TT+0ZxkGNVRgTr0nJAfDEsRaZz5JtpNXE8IxQaE629iWfZLIQ/TlAmdc06IePgJrgKTrrrhJx01QkZNxXBK0uhu7lXnZDNK4V0uGw2KhqidR/YFVE8DUuuHLCidpElEwqKJYp9kFj8RIvFILAiuRuOCswAONIZAKkyzzpraRQiys0ijY5HapERKTWrRE6E00U8TyqKMkWa11la4f6TZKp3auezfiOrY2w6XUp1PDCzxzenbULTdk3TNvk109awNtf32G9bPuTJi8M90OVmCHKmiDcQqDpKUVxv/yzTDQB1bttUQRvlMVX03+9wlfMdUiXFBHNKfJk9fo8KEgGhBg4h8+Xzo22rErQSrOYDLfq94Cqk2jYfqBsTJGkG7ReRwY32DaMA1UAyzQImuWJipR2C46XbJDpMjcLW3GrF8NEarLXQK7fT+Ga35uXe2939Q9OkBHT5m92XzZhdpb+u8KtufjapIjnNJPPn",
  "VWVPWBecWZCsNjgWtpEOY0w0gUzDHbrfyz/RGk0RkTWrIyIFRhWw1yQdri3C1kyxO6dQrygcI5VhKjcCSQwNulE2pQBrjMDIUsxmJHgolrMML0PQIL8XAP8+hYxew9mjsAZDGTx9dfTTD+9PSBWUpYrmFAta6I0lyUQdSWalghC7AC3b1m/LkICyK4igvqnL05SKwy0DweeDkG1XRUmmK5AouiXvuoyIhlSEi86Ht0JWnBM8dHlPVaNThLwnD5VqpFIheT+2WqVE6Iw4V0XZWUGrEFA4lWmynrBbpUGZBGfj8/ZQzAmFYk5gAebNUMzx2jyUawmEVRGMd8T9aECNElBI9Q9im6afVA9Mwpm55EzWA4d2MWx1NlMyN3U+ZJdkWKRrIiaCNr+4P8UYI9GduARdtGUb0FkG8PmeXGxCzbPtR0RWb0MHJnzvwIiLxiGN2mWhAhSGUV3WPai1Wg+BqKXp7nheZe0WKqN64dLI2O3310F2F6xo14OPFYXA06yjTCarDYuCJDwGUcesnzR0t9Bb/9i+SpqOpjs1MtRFhYLIa1AiYsoGHZLZIjBVy6+iCNJbYJu4lRpmFVSDbU7rhrkvKLQetvtnnQuCrR0iI8QM/p2Gbbkheg6Vo4P9p4QQi9Cz7R04GCX/pP565G1pL+UGc4khO4jmJNIyqilDfH/70p4IcRV4Gpmqu2BzoxbYnA1607WcLZTb1s9VVu6Lt+QT/qmnXOK1WuBx6hm32XzZNgQE5zgEY5LfzJXmeOuP6nXnGMQ90jm6tdA10njuixZ0nHzJf/FbujOE47v/i1++qpFdy3ZE+cv1Ereh88hJ9s0flwYuVTxmFAe3+m0l2O0inJjPEW8IZW+olTrR1ZOx1A+qEc+PsBySOi8CiPeoO+XZKWmCEdBhOjp8bvQSb6qfCcF+Cz56wCvC1elb3Hh158/9CgXWksQo2lDT0y7qNEupKq3y03CobGUoRvENPMksWU00jcMwuYaY1WGJe9oqZFFc0fBWJ53pn43ObenrpEv6OjGlr+AGa6GMNav6dcSXtfVmabbNRLHL+QpRrFsGmykZ7CQ4O+6QwU5IBjtpl8GO16XDsD+SyHOHwBhSmIX6VA4fO2nPyX6ispCccETQqCMn+8nanOzdcpwynrBNQH1kLR1Sj4GMsi5ckeFh34L2RQWaERahPIzmSYq2mCpNQBuSuXSEKUY7jaFLlXJM0mSqPqnc0RlXzMOwxZLRjMg7FaCxLrmNhTnmhoS1cUNYu7mvdHZTF8fGv14cGzfFMeHEuWrx7V60mkBQ4np4i/IUnwRfxOWpa0RNlHyGdNJ93LxFoST7ZjdKFrwKrObGdeWqIbCr6amBzXtiyXWC+B0PblQ4qHfIcQMYFop5nU6U74O6oyjR4HTwE5Ydr2NnjeqFXYmeLufjFlPY6oCDVuz8cS2gYXgfLD3JGcd1GL1tVpZlbY67QehNC4mdV+ClOFD3z+FCIaw6L7bMl2PnpvgxfAQvSKbVvAIuMAvnAZ5Y0CMdFGknwgN50Mg58h9JMsBZNZW1ty2JwIUvtvrYDU4bSTJhb94edoXOf+qKQD1USTLfeJ9WBaIeDZohomLh2x2V9YMhw0hxsvvytbRlZBJryc+/7eLn39rWFAwP/cRJKo8sbycQqSPpnN2XaSLFXlM023TtLk0PLsK5O6mC6cg+aXNkHzcd2XKaWv3Y5jQVpb8UCJYLOV1CFtLNilLP1GnXTJ1aM3UsXdzKISkZpYpObXq6T7Sn+9jwdNclRWmjblFw/YZwOD/bPR/2kHyCmHg2CcatXuDRUAmLF7LgU/vkjcR8oaR8qRz/V12zcmXOCicYNMRSrodrVpZ6goWlmq5gkCTnzA/gTVdCnvm11j0LuseiFQqShjg2y21t+apd1LpSotbValHrakNRyxayDtFgoAxjLPJ4Ks/VDmeb6TsIDsY2hGmfJItA5vTZkWlo+s6Tr6iN33P+DPyIzBBkRxBbyhmhdkV2CPS+",
  "sImtbuoasgvr4uvJsxqTfCHjpICV3QwNnZl0zxszCgym+hki2RbSCba82EwUmvj3V8J+o1rsf9p7sXRqpZvrFp/3yU34OSwlV9nB6AItkgpYmWcjKAPn+G3gIMg/cAgD5LMFZ0zz7NkqlP/bBHC3R24fTnFE4oeS7XecPCYO2RLB3Rq43fhkdXZWxB1f1aL+zLDjq43Cjq/MsOMV7V7BQRRyrhEWtsTTK65SZRG+ac+zkPhrsWdml/ys2W97zO+VEUslii+7q40nMuvyJkYTwh5pI4mOE/6NwoRn9ilQzqXuZ2vnBl1UaNgh3wF5+f8MImTdRkIKhSDC0hosfxr6xWobtGn5cR9fWSZnxVtl7ierBsUcU36kulq971Vn18CIrhZZlZ/f3eHP8wFscJ8TacylRJIP5sAQ57UM23d3GGjhPZjrZP8IB2VAi83MzPoKlT7yVJjA8BY7h6evBVExfZSu4wlvI/sZuQKhsCTzg9J8DIInLAZS6WqWLDj3LAlrPYeLVWDqLaBK6edQPPOZEaKwF6f70puJ6fFA1V5VuECG8XpE4XakNU8gyhdZGF2GRRnI/RE40WzW851po+BB78KvG3ZpPYqWuqKVX8dmb0zx8VT/sjjDCo3TElaWWNbTg1XllkdS87e0NryOHzExoOGtykw5Q6OVA+OJc52mgiWMiZIwoCOfUoShRRSObYT17Nqqok8a1QZEXfT+pK3UAK9TX5VlJ4O4bKlGZL7oik1srPtOdPzURNW4GFEXG1a2sIKy74Wrc8UXyNeKyRf/dILq15p1m5DzY9OHL5i58tdbEZkWOnUlLl+hUg1Cw6Iu7JgJy5MW2pPUsBHfIL3Q0V50qZCxd4y6B/3h9cIbBfo3/K8WeXJVyPjUhwRsZ+p5d6eK16h4FKDAvXkWhbPt0ZXTs1R14PX2XfEX6GkPYronJ6Q4d4PYp1KhSVrA9B5Gn0IMBUPaB5rLGNEP8RUGjz5ap/83064U6129wkdN3kb7o1q0Tox64FIRCvHuKxy7gfc9ld5s5HKY0tcgWiBDmSI1/Dx9fVQ3ejYK/qjUQFgXpThzKdlmMaFEWC5odZTIgirItt0nQTtIB+J2TyTiIUWwGJyppyjfm3CjA9FPwxmCkMYgvHsqBV8+OMi3tlZUic9938o9z688NUr1IpT2BIM+GUqLWP+WLP74Iu1N2tqa6eR5uVYomKxTW6CLQVV/7zdUCFHNTO8jy4X1byBDBR4VTgAnsiVbOd+o6g9fFvncCjMtWRkYXpIIHSc7mLFN5uXzh5zXTeRvW/Z3KCVg4zYnCoTbl6JgxR3lJWy042yFnCcN9+ZntMAzbCLRSAqFUREWBmlMJ1ZeKIA0PsYIjMT5IIYUOaNkFjL6ErYjnStVviPxbz9TLh+7bIcvhKdRPLilPNUIVjqTMXpPls5rcRE6FCzoPFjEM1j9VLZ78ewlxqXRNW6Gbz5fBhNOxdUrsmpxSdaPNONEHzlVL+BUIH35Fwn/wfcxlcAQWQxkQYsJhQvXg+5+FgXz4ISHW1shn6nix6SceG66reJEnL9QJS2Kb33CljBV2Iu38buUOgp+xCi+LwvOO9pbolnmczyVoXgs6+V0DfVF4R2J0LTKCRZLkLJB35QVbLklMGW5EmRwzkEuqTCV4zys8io1mol1wFaBHZGHThW68I4m3PH+8v3JD+8+vnr13jl9//13r44+rovPIxNK/unpi5F70LBO871f6uFsFGmWUKRZoiPN+HufvmgLMqtUMiLUDrBL34o5q+T+xPxDIGvvczP8KmuJHt4i7wMRroSJw/waf3E7oVHMb3gIJh6KF49C2W0kFOUnCdMj0nB5Qts6V32m0jF9/ATzsZidR3JF6m84c98gItbMN2qMyIf3tYVL/n7nOpsBAYsxEFKfRcbRO+8rlPbfy00SijpjKgjsDChe0oMtE9AffDYlLa8GBw84E2Uc/RiP/HMsXzjuxyKkdUy+63BaJmM3+Bn7BQZydiav",
  "uB/iSKgan5CnWiG1dC7oSqKJSwvF4Qo+kqw0SQ3eFwRFFeWB54/1vhevJUrCpX3+uPvcEf5ErLeTDSqjBGTVQqlgjnkD7wBBefzOq5Bp9fVV9zFeCajawmAUn1W9T5hBDxj4CAUkHkowGkxQoaEEurCVvoczPcB69l0ps5z807b49+kL1AeGsLG2SV7mmFO9HbAFRxxQu0eLbKbyriPedFvqGqCkLKpYSFrY1bPdR/0LCU7Ol+7FcqVCVSl4TV2VklrL9zGyO6WF9CUrkPicmkus1ZSHeVDr/rttyuHkcHaethfP6Q3XGt7TtpKPVuSW0rtHHk+hz1TiWPywmK3v4CnCnn8UJJgitDv77TIWAX9t9qVsQTgwrhNdQw3ZHfBqccM2jNDvOlOJaX24kgJqhZrN8EKDatW94UtP/EUBEHBWlszKnlIbfAxbwL/q/kXfiO7H4FkMzpWBRyFC6GmMKPhlRTj7yHkCeS5PxUWO16018pmMYoHQMBpKm4t48gSuyafwvgmhWjMrl9NteM9VzdQw3cbc0QdfJzowvJIZMQ4GX+0O3Uni9o1Lz+DSPEEVfQaSZA2pbzy8/ANy20Ty2tGBdU8Xv2n9VqAQeT7jxUMQOWi1KqnHVyx1j9GOYW6cy+Tn7fDaNUF1Yzrnj2UOj8fjHpIUlakpn5jNFPYulBf0hrNKR+pPEum5v1oRgXfwuPnA9lf2Tl5nZRBQ/lk8LvthVWY8L1GWxssd/IsgHUunrK4wSZcVABaaPpyJHTVA5Ba05lZKZJ3g53tw7EXNT2iZlIkUBtsMMtbwMWCO0csKI8ryw2eTqe7DghSTUYZ8wjTyQZsrSt+RzHvWyNg80zYYZjGTJIqIbpPTyyR9F6ugepzqzmi+QaI7ueEoe8MsI8ysEo7a6HEowZOYgxrtURt9EjXdJO+eluGp3Jb1PmDYr6KkXJ8sLRcnSHKfxzCVJB6I1HB2Tb16gjZ60THIJmV8r/SxebTyrbgTj/ckjrQlt6ydPk2G8UubetH7uab754PUKNtX9MYM2ka5b/gARIBrvy8uSslraF2V/Pi6yaOx8J/aRboXFBeHD3b71yxbwUW4ZdYOfFDd3XnXkm65j68V7UCiR1Y7Ts4sshNhgVlrUFrqrnxfKRkzS8nIW513QHRlvFzOdXk3ApzWyUdyZexBcWh1cjpx+nP8m0eNKRGUubJKPOOTDWhGblkvqdqaab38ASZPGSfzOEiDxHo6Wvn0dWI+HQUpnLP9NjXugtGGFNgBwkJVi3PSREwM0yOaHCD9CtC7Uc39ng4CMYkCaMeyF0FDRFI52ZUiKT2pgYmiChNRGdbQmRmXinjDELTyiaLVmKMDvescTJJXQJCnSHzFK4SGzU9/XMBg5Cvbq++VWTZD6aEz7y2mgqJUt+gR7uN/rCy4KArECxnZN8rgIM/7TXQbZbip4+Bwl86EV6UK8mbGm5xoZ2VmvKn4uDVy3uTLFZVt0KGlj2fVpBBVC32o7kUdqi7aoFxuy/VuBFFoRwwBfkgl/uda3SZVpx3L0iZy7XckrxWgps4Mvntf4QLttCQkkmaWmWvfpPy4uJsMqgOqUTIrViAdOdDzGetJ7NI5kAfHYALWBne8+quWfhPoaIknEt9rnwjtuxFv1v3ijqtqHjz2mLkr3FJVPZ7jHk6lY3HCGZ6AxT+QrzI8gWQI/v3yM+gIZO9n7UBdFnqB5Y1ax/0XhWTEiuNroMGpmiULqljbkrzCIue7QYnHJiWGmaxsLxRyykrT4nHXk2ygx+8/SYoSWODV1Sz25MkGzo6nh4KylhzMhQfBV0WI4MUeyANYE8hww2Nzk2ssis6PNdGAFdbeDqSV8EJaCXeAHJN8rkazKDBTDVrZ44vgln2afYGpZMwfAvzKSZxyFiP05kjqL/emhut94/kqBQxMh0cf0lrT2teTYAa0iV/WAqSJBxtLNk7Ntmmt6SjxCEiX9LK8LMRkK4P2D2TQVvWYz8ogxXyRXGdpp+/1",
  "Hvs7mIspZifjbHAw03SyJI8LehZTsnEXZBgvDQoqjd7wEUWQDPkTgExhSkP9EfA7lPDEWCCza+WgebUwQ4dR23k/3qAyb/4pfvpC1Oalrqg6O/dHXP6EGblm8X0yk8czLqvUxeCd8CpcoMgg9SYSC1Apspi8IF0U0lfGVNBwdPASUzLIjk0TrRWSDW220OcCyiQ8hz1LaNj6OrtrinO+w/qE0q5/vwKL+F8D0G1ViRMK+k53Hry2mqhchVYIP+KNtsBLnLZeow+uwzSh4RJ2Va1WH2bWz2ShPn5afqkyAVPlPrrH+bHZxluv2fe1IMUHTXvxSjYBDGGKajNBloRDpQ42EGP9LUYlP18ParDxoEwb9+oxfaTIFa5Di35D297fOrjVaRFbtsNHLvq844ByNF0kOWIM22MMrjJcRY4xeCLrxOLFZoHYle9Xr6aEJZ2VgeXEc0EIe+ML02VrecTO16kwozUvjNOo9jq4cu+XCRhmW8FOkZMRM7BgUmp2oATucVJWlEjJVQ4MEqxKA9f88LakYtrcRRPIXN4Hwdz99d+QVCwqk9dIhUmcyPxSmyy6trL0K7WAnYPVzzFYpq3y65pdq1XFGjtpo6BSpah9qLq+8mNvbm6k56zI5Jc2CiAjGeBWr6OhTmuGgXDI/0Yg6Thvj5xt5y/Sn4f6KsHh3P4jhm7mFfIcwaaGzkbYmmKuHbnzqWlX6+R5wi3ZkmfkP1lTlMuJdsT5WClPWcDQRhwYthbH+KctjzolyaOlEGpRLN3XheLSQZeIGoKstdzhVe0WTPcTvZFYXh6ksvhxIN/ZFVrfEoKNkJBvxbIJyUcUR9uioEkSTpTDiOXc1LfGR9Ju2oSCoExqx0jhzJRdMVJpV4xUgsFRqZrHBhCA5s99jPNnTNvhx6Nv5bxR6buE5BehYyAfgSv4j7hCNL6fMK0X14AQwxX4r26DwUCy9IW4SvwYLtK/UodBmgPXmPbwNW1raKwhzpYIlNK6RiM0CHQNsQIFrkAqpr5oTL2WvUEyBwVgcLuUAngyeBAGJUjhydDwcRtYBcNs3u+U1B2Pm/g1kZ0KsUluIS0NsbjQP3PhKYcmGFhI4L4msfsKax8gP8IytwgLgB6EU1L3wBegh+8pMRI0/348Fn99+3mEQvH5frmRvpBKfeHiGFWFSBRFMHJRKx1ASPeYc+aHw7eHJ4ffOkev3x+dvHJ+fPXyw+uPr6jF00OnAYeRN9qJMIUeU5lCmGPnJaKsUhTZowRhWYEzzWbZ3Pk6OXh1TelskgO21aI6ssUuJrkQVC7B2CystoDenxMMlZHVPRdLPf43VCnMKKDfWthJSZqZWdLMDKWZYac4s+Dk/L+JRIP7tf0TeS+3xPXzdjNi+ovuIYgT8i8cgnSnz79UbB5+mdws31t8qfw8vIcAbW9ySpwtD6njjQ2x1N9UIB3+Won0v0nB9ZeiQKriBaICO4iY4lJHrfULabdCsakuAcBevp11SQDZYCaFiqhLGMhQGIhIGFBhOsTeM5O9C4aT2YxaMJFMHB6L8WcNxp8ZjJ/ZeWay86Uh1OVKqIOJU2JJKmeudmUHcV8hgZWluAKPkZxnyy3VUoZP430pF4yshZHSQf8CtADByeo30ZWIsx9HutCmvLJEpp8UyFp2mLHUOArbjkGY29pCgPWwEV1lwdkIg93XgkqOgkrUYREFQaUGwL1OGIDL1sokKFuslenAizmSsMVmmSibZalqHruSVaaJuwT5IjH9QhecIN5FfoGtCZaiAH9DJRsr+2AOLwU5CI6B6ZxzvJr3Qkbg+j3no8G1o0QraEBWU1HDi+YcM6Tgx/Qu+s2vGmrIp/4C2/HS4lV0piFuiCL8FPaoGoJKjF/4PuNqjbnwmqqJ2LEPb99hcbUdcr90KyfBX2PPPe6aIrFTA/eHBac9cwNlwF//6rUmexSej7ss9H7f69K7yuUOu2lWd712+uUL/aDjiLiGAD9D+PyscR5qx4Hg47dmuI3Cizs9",
  "iawOfvEYgy4Ca0gt/QXjV+x4nTYIdTNjezlIhojhNQ4XHaeQX1Hafab1jyJ7Yo/siU54RuCZR3L8j87Ft6agP6cUFSsiTQZidmG12qOARjGQ7Bg5fSBQXtIK8UvDYyeqURYd2E5vFJ+VbaBa/2zvnDzRK1rsnmtMaNmJZ7JRQ+W9gEzdpiZEEJUKPNQKGBcgjacvjF4OMTxtVnOCWFjxshUBVR/EbwB9Kg1EUheavgZFkkPphBw9MhyrF1ImKKTlBmbK9fcL2G+F5TWbKwfbmZozCvliy07t4upHo7ZHo7ZHgbu5cLT67uMwIKC83wi++wudeDtg5L33lIvuxAEHQ5zBH62ZO+BoX2czKzAi6IqYODdYtHDj2a/9Ee4s+SUlFXoORGUWbbAxQP5ALPLBgRAAgF68o/gaIBlw2FMLo+63vm1VledfBOrhxZNdVdas/xT+dhCIuY+EZJsgLRLMAsoyZsfrP/mqXhWaqi4UyT/j/rMnnL9aICuFCDt5YlQ+Jmz6k4Ov81rE/3EdYYT1ZEzEpIRnegZ0EgSBb8lImxB+WD5KnkMzOJBirgiwyWnvR/HiKhQ5A/ODjrANwWAIIvCnXceMFNIJDC/U6fBisXBC1SkMeap9FR9AkwepTfxnRPyvt6ewv7EsHNH2GRyDmbGuj1TCcv2Vp+rDnJ0GpP0R+v4fCd6BESn4GBVIPH9ErzDRB/Chtc6D3GYsLTPi+lrhWMlTs62tbG1Q6gXKaIIqUznz4m2YQo+Lu7sUfxBwcE3wENGMtAyJ2lF8z0dOFSvQxDa9bn/dCo6QFlmueMLRS+AJc9hlLOd++P60s/9VXTKT6YKgbjJa9UUvni/leMV5af2i+zCOdEPGoThGJPYy1ULg1Y+2tqL1q3/fREMtjH1FLntJttDSuS1KzO/1Xsjy43yIT7JLLtSNBkeBdSpMrFN752tKaoPW0te6ytfJwccYM7i9z2axswWC777zXTZCJy6ZJ0mr/Ii7tU9tw2LqvCQS+fbIeffqR2rksV2TjJrOALUb/aGuLz6zFYXd/Eak7IaEUlBB9OVm1f0s/dgq8HehrQpv1X5werSwgvgIGrnDWh1WC0hFaK5FeWADVYLz4VFi4aAn9kNQ+evE3Efr4GHplE/giz9JSBiH6bVGtGPjc3qtKY/8E2uPmq1I4LEEGXGpATnSeCPdtGw+XTaf/q7+0qj5WNR8DGUn3u4gPqXo6pHb3/6GsOUjwmZ380vcoocRvKn2OUQr613Ii7U+PmT5KfziPuqi3HcLG/Z00UXtpElmoSA2FwGGwZp+FUN5E1B01y61J672z84x1245SOMbYHqlB32WcHAlgycIbYEwewbpcRhPQUA8ZYq3sew+mlzOMPEYfiyo7yi+YGUTTFiAfhu00qZUSEUUZTnWhSzQPVPNKZ3B4SXWcz3fCNVFayZQXeLF0jkFg2b7l6JN4iwD5esmUQi65nyzkvqk2qERcKobnVeWcTDwDnS4CEFty8bD9Bz5XYQAZ2c6ZbtV+G84x1SjB7fpmNK4dwG7LPs3AoJrxuY6nhimZ7sbUUyuGrm3dhyBEhKQ4hUGcYz3gt2sX0HA60TFPujd86BE04bYMvXdInfURRvySRIvSbVbOljWYFGEbRplv1hm9qIXz8NkpqLI2Byv+2TTv8RBNTjiisQ92HIWX8foZ3GV584dtgQM90VLhAAXPc7pgcWz+a8HiHOn+0MV+4ad8902QLDwEunVtik+hs21+bUQhL/W5cP7qbMMWR0MPgc+tH2ZzYpWRPiuhQhHMfBPz+WsOLMqXMjAMo0zMY+GhnS3+yI72P2KTLa45VsdNL+Q83FnbSrcV7ibWl1NtM+kr+kX/rW+v1OUC9rdf7/gOmoHZWEtZLFZ9u3uich6zo+TsCwO87x9Qm7CmqdJw8T/kz4nZolTdjAB2V3lW2Lyp3HkMIVvxeWZIzi2iRlnFwHuqZ4wEg5mCg+e6litwsKh18gS+epTxCj48iPaHFwF",
  "wec7HFyzgXxFkA30J/cEbQxmvpEuAV5CwyOxTQA8fRn64N3STuxbjQTMBH0e1nU1VCz9i7uvr1Mdwa9z/bDI6zvr/aKdab0S1sjzURemxHbsVGlrEvA3wS36w75H74Vb+K/40psQL9yEVkMQdh5kAvhhJlRKZsnEAYkD9suMs52ESiIxMyV1eg5n2nOoPXfVYKXjgbx0yx2UoDq8A1LuypbKWXeB4QZhFMWRyv4uuTEiqux9rpA0wn9wYcJ8KtN7Vq2A+fyzKWs2FAN6W4uouQJzr1H1pOewsQrOAMVe4RjEuLQwxO4sKx7OxtKwQxY5gkw3BPz5Hdw/JHm0Hh6n3sSFpznbH9roTbFWoVab4UCSlTQj3pACn4ReGYAAgP12hg2VvyJsCG3eLGgP3UMKWOu7erANAaAu7TX1X2kK3XuGPNiUiEo7rL5cyMuJgYVYo1OWReOhBlKyM5DYHKthkOm7yvKjvi1svIZvZCQX6m524ek9Dg/UF9/p/Qe3D+Wfy+5IqLu7jZIDi71spx1dzww72N/Hqqzy+jdpVxw5PssgDQoOXyoa+MZ1BEl6Ri/aQY8puy3RTGHAwxq4AcYdWo5J+hgiOU0H5b6KyypFjjzJZOEAlpZ6nKDTSHCesghuBeO5ODP2p9li6Z5fYIfMiILSDAIrw/u8LAxuebP09cUMnQ+4mbBjIzbJsAPYFPT//X/+D8sKu5Z0gtLdpmyng4NUKtsb6b7zy1Lpvh8FaKBQ2Js2rVcZ24h6eqUJB9ceCp/oaouSmxNGgAbZq1fL3Bgf+F0VVTMxU/+jVfL8hC0MHCAQM2aPA/fp7m5Nm0UrWjbpO29FpNR49jleOCGZENZL3x9D4D/t0neJt1qwd9tK7pbC+IeY9ReyWzTvhvBVHbfiElShSf3upiL8S+B0XbrDiO6t/HyM8jjm9JKnCK4N5xTrofNN6p9msslm+klxJUarBwWMnIQJhqmJMJHU0lvSX6m3HMdhhEbuTrQfCC8xZpkKlS4WiUc20cYWSbbAYbXPKoiI2UZb4mMCPCJpWfCIypDVLr9HA9Bk4w1gnyeMzoGzJARFTxui/I4gOjLdEKNUq9Nmf9nAtpKybQX9V+2mlHRjU0pKQokM2GqLIOtm01ZnDTZN2WgcrTUCbamcWXwDp7LM5qNs5ri2ldWtM/ZNVuFNjAUUcP93RamRORIj8zhQ7WlbPZv/XFUbgdm03Yj1YBfQQ5nnNJRZ2EW3aZcyWwxSqcyiXgt7G22+RZB1KWAFKmDZ/eQcOAFFh+bFeVpnPeIrQqMk6t5HFCn8K64xzYSL/IdEdArqAdfln+JOzsTicx9xqkmmgzewrVhucREmHVEH6CoSJ9Ch09WX8ZiBKBgXDQ4ElNQ3Qj0kd9c64f/6v/5PK84jQmksE9JYtBY+aXok2nwP2vcr0IjCA9zugXhqeiBac3GuWroiyy9aMnTCiGILZBLV0u6XlEdSui+SHulsehKpPoDvn0vxCi9igO8P82pOGY71k/EvCdUhJnEMsxy7FkvHwEfFxCkK0mDb7jlsaux7MEBcHBp/oq93h+637uOoj3g4/Btmb/tb0EG+fQxXN5TtCiXbsUWDxhM4lyCjlUipwhlLOcIngboqVc+j9RLJZuBwVbhdeo5km6hxYzjnlVHxjsq/mF322EHLvRQVghiRoEaJBrcSAU2gX85tjltDKOKUL1hpD32UO3VYy//63/9vasv9C6Sk9xEUrRmwbl9W2ttUstR8m4pBEEShlW/jbc3zIksiga3RFQhhM3raOQf4X8LJ3l9g+2hOMtY0wG3hr41bQCne4rtJa7yE8fbWAjsbx20SEynCgyOxpQqudSmYgnPPftKDN1mREYy3zlhkGhra7CoPzX+E/73FLEpChlL5l1aEfBLv+j2fUszfXJnJy6JBprgc0yHJMf6/4t5tuY0sTRe776dIZdWmkM0keJRKAguEdajqqpbUpSmqumeaYhcTyASZQgKJQiZIqUlEzNX2",
  "pSMcdji8YzvC4Qtf+d6+9qPUC/gV/J/WKQ8gqanuHTOtIjLXWrmO//qP399XZMpgFF1yib4iTQg2pJ7EwaH+TEZyraEcTOou9Uen/blqddg/opy9cLXBHnFpGTprXQbdIl+Unc4wvAioLG7FwWAn2Opc6L8VufWsnNC15E27ewYhlYFQKUOTThMtnbvok48z9govY9HgVhTnGpP2M9nRoU53cTEwiS56GvNgVeFOpTO3s6cnmUxREA6FOYA/1PWvb5jnObCw0Ywv8oXGfGOLHpr+NC6opql+g3FP8bsrixKRX+x99VQ6kADoouZpD2tbU2fEWYbLjuXgUKAqJXc9Gd7o3Sj8C1znnZ6a64DKK9UL3cIy932E3DEtz25veU1TwOPkVQYUSlzHbQzovF/rt+a78sBA9UlyH/RinNcNC4ocOqYFmuOKYeFybUjSZcWwML0Hk9TE3aZx0ZuHeEf0rKXF3zpi2JgbpmxuWFXZugpr6dgWpshaXgprOV1jW5iO3iSz5bP5PPtkM5WcHAS6tXwxPqesq2n/gaQMSYsf0GBQ5gtFbCJ1msr+0YMO+tej79bpoJuPxxsbD9JAa/F1nLwupNqYDTBTdRmWPYwewGxJZbAJf0ITmOVI2SUowVEQpqO8N+vCv5RWaZSveiUwob+rDOs56umT2M54cnNDSOlmDJj6BP8ne+fmJjrZOaUs3SjgZ6mCQXqwe2hPjj03MoQHOHT/CwpW50O/7Qc8CdwqcrKX/saGKgWP+DX0XPbV6NWr5NOfkIPApNywaj+PxufAgyK046RICrSrLP1Q+vZzPOxRytkIcV9nWn1oCmDxHmYdtSrl86LnCw+YyyyYt+gWAI3CQ7pZ0afPD7OIEpJzZ17zDw89a/0QKNTPoyjD2guo+Ir+TBaSBMWnuPgx1fuT9pTxw8s848ao9zB7mLdFu2OE6BT8cznPer5iMzWIVDbnAaj18zKnOzBrlffkmzAxqq9xOvt5kUx6/o8JjDklRapowVaHehneRcMCIeon+SymcbCHyLOvnmFmcnrmHYMEArccwsbzsnCZp9+8XHk45d4GZ9aiEmZtxJnnxf7q//t//gfM4MLPsdAoipU+jmW654QhKA9PTw/tHf4Kv/ECOab8vKOOboSd/gkIAwo9sMs0Vv7OCv5+jvqOmOH0TSHCOtK9//abFbmBAWlZeK/wlXccfarWmeYwnfmCstT7Ossm/P1Gv/BYEVmpWJSL5QQnRc3oiz2sdiyPLSWlWw+huJMFOebrQb14jFV/jOY5Alo8g5ukSKPaF7EvE0zRWOnpj+q595xzYeIEm5RwCaaEo6MOVzQPBZ6TuBmxrVypYukrvN8xWy/mcsNIJ2gG/oPiwGlwqKu8SoAVKSkpuqV9xUVYVpaeVkyXwTG11bVOjnFkwgwRLKvZKRDamtAYbTrAR9dfW4/zR+l63+zTzEpOGmSbOAvScQ4rw0kaSPMMJ2cRyczhAdWnYneHG/hlmcAaYMrK5koIyxUh2JTJ5sBd1s8bqy3QZ8+M8pHsHwJEeXaeqLNRq6cS8eqPvaRDIk9bqhBd2orEk1ID9dOqks1eUdK3SLrahsn5/dysFjxQ9UbZ55ubuIgmW3R3VOYY75RndKfQ9dA8BoQT3yoS4J8jTQMPDqj+a4IaV+8aq6vswda+esKHXeXiVfnSZRIJswOpZpbwoYrKyBDMPSSYOPQlsHFEOBsrAdtl1om6itzSBszyLF62fOgqX0yAkx8llRPwB4ri51g3qvg8mpVLdWakQf0xGpz9Gbs0rcHWgnd2ZS3eJguYujIi7DS9hXl5ag2NkyQeRiMzqc9eYBvfymOVB6JWb8EJa/Wnv3ok86ky2aK1/VKTXmek+paGn7/+l/9V1sE8xQqOBy3Tpcr1Y0KrbJLUUO/2K+m2BlRYkaamL4SgEfjDbbVvu6Ruq7+WXNz+9fUbmGegtTajVrRvY4WA0T5167Y17U646LD7WtkQrX5X01W/Yn6yKlRw",
  "KLPFfxNrnnQVI/rTrEjKaozk3ZJqPYZNhhwVkwf5vqTXqsT4qbh/yTmqPm7lSsV9jSAly8XyQnm22kmwalqvtqhGcuVhnbCR8tUHu55hUzHT14WHG+RcHGwJalhBljujkgSvYguLU8r+emG6j65X5MGFvC+FG+ohzjGD6zTqekojDhxqaF4TbIFohY14KermISqGXe5Xa3/X6+pEZTjZgvfp1D/6o3SwiD6ZvlX9aULWo6lKd0Ri06EUItFsc+214f80RUUyiWj29WSwwUYH/C/g1o5iLWPfDShN2T/cHX0PjH+OXyU1k7MHqptXaYtcg0vaF2GmW+TTpNM5KRHHnXEfKTcXrKofBAP7V09LPeuS240Wy+mwoORSKkqTMlejgCHRn5WTWD0yv8VJftNyVnnLWnnzaMOn0RwPAJo7VIJqsqakLHjxVtf7f4IXTpZKokXc/koUW0sJCEwf9aky8Yygj+DMNQT9SUl+UjaCPi5NWsPPn63W4dIbnfyEs+zt62wSxstqUtpe0zUfqxqshRwfSqztbxpfq0lp0pbKAfWDQw03orbOgM8hajT4SacMelSCZGXzGrlP/U5Lyeb9y2GnDKOgpx+oRUD3OH0SS8fsOIOD13AlqZ5Yd1KNWgjEmBNln/bRmS+opkNSoBOlm8UMkxyzV+PABwri+ZsdTMX6PAI+GM7Wr//1f/bgmExB8gTya+ANQERsOWloSPPO9+rBp7eEoz7aebFCGBP0FoskFLXdR1RRaDjLivLsHED95DxaTES5ZGI8XDsLpZXX+x+6IPnmywX8Lz5SsbCYmx7+9+V1qmPUu/kkRIhTwbIjlbt+Ny3O3fwpNRcUu6jJoEL6efzYNnWAOyE8UIeYoNBTiqrQ+wPFGlV6p+G7JD9tQyeliKSFvbWjbvFbOgtc1ify7oCJJ9yycRYtoPOv/lzt6OQyFOfjwGqnlh896RbJCG6GIqjSI/6iG5l89CMQSGDyvK9HeZywozQ2T7+sDswGaefBDs3NHDUpMDUtyeo+JVmGbtfPJX0bF9fQo6bnLnmTfbRNG4y5KMy50rInj4h1U5ZLL8WrAZkM0q+j+VaKhl6xnEeE9o6+Ruw+6/izG0dKfDlCH3iGvmUYeAt4yaXC94gVR3cNo4IyEpYdMn7LuVK6Q+U6EKmsEbJAZDMD3voSeJE0TooVp+qIKmHo6vq2Kb4mxEd0u/76n/9HjqOublTSc8rnrdiBaheQ5v8wHt+jA3RL3PLxPyMoGudotzYlHrZLfJPP7CNR3Uyft2qPgSRqnr3Kn6h1o336HUGGkLOd4dARS4SZeyvvQJW3fwvvmO3moNZJjvw6BbF5wqnCPYYcOcVjCLfC6GK4Hdu8UyZb+RwZtoqTG3WxsHzceAoxmzaBcjkZEG1kdtpbUGq8yKffzC4bM165sPqUDcdo/G3K5oxF+aMU6Nnc80yH1KfcHhlCeg9//kZfuhZRRBwJ7rtlfv0v/zuysd8sFjnCti6iyUW6cPZJ0k3wZeHOnSVFCizEPoHj4EEeAxmVFIVt5MFqVgfPNFD5SnDL1QUQty1SgvVmOWaS4p3wHGSciA1y5LyizlTtztARNVcXySLBCsB2Xyj30OGRBPcsVCL5Ei9tLCYiE/5J3b65+ePxD3+CzYfF0vEnhGTSuSn3Dnb0mt/t1mjPq6bM7yZ3WqKWigPRWXn15OmqybvUyKfIMn2udAp1kdFcI59mETsUvrQuO4waUJcgSamGE24QQl0xdaX7jeQg+G1gvNUHWtC81Wjxi9ZIf9IDZSLU0xjn2ijOLySIUMAiT94X4eHp5nZQ9eJQQIGucdOEWNhTVeBUFfWpIuDtRvGBJBVLdujUhsdmQEt0CNh1SCzoVZsduV2CCOi38/5MYBgqAe9C/AJRRgzwQNtlavLVUEYc4gU5E84EBAwsjEIubJSQK1+kyNyIrojcxETphJKvYPzjzeUQZLymumzNNO/kzgm90XKynHvwIotUNJ+lStNSNPWP",
  "g7klDhB+fz9RiXsmmnHTeXSgOb45sfIxSO+R1opxplMaESyzR6H4khYY50dpJR5aBpCHR67NA5mKWy5M5kJsoqxo8NbHdiqMOg1hUi6O+EvwB/xwU/l+RapBWTAuwEjc0P9pa62nVIunDd8LbyPflAsgFS5/FhZhFuantp9bcoLIh7Ahl/3Zg34fJRd1O+QZ8uN9/8Bfd1MIAJudP05CBxQkkSbLcCkrJXHZn4XLTfwW6z4kM3BBkBDCuGXBii773HUn5U5QzkABcXBvAPxfs6eZBB5CozF7ktiuZfCUMu18se07vmfkdFZp2Abp4KA1O8TpoBrhhCPL0a/NcnWLu7b35y3Np3bzTxpaz2qtkzeM0z4twerWq/E/4rypDwqQPHTXfWV0ZkxbJokc4PuGNfAJaGfDzvSVZGLz2whyw4XD0cKF3BhvmKyaa0JDAwP5xBA19BA4//Xf/08/CGGc79Jpki/LjqM4U+rh8KudHUluqknIfZEErikWs1yw6u7i1A8VtoDjYKfj3GOtnrsI5/0H2msvR6+9WCMMhOTmJlGX/MYJ45+a12n99WFnfnNzeXMzRfik7GR52r+GM9Wbh2Xvkjyypqtg5aDvNQaKWJxCNV5khtv6TsERmoeRjVdlv3B+0dQEnRmni2nHr21MujpgdyJUUOilQE9DupNYASibduBrnN1XGkGi1unrlRtg69oE6nG2TczFy6EFju2lDcxFPGxiLcKyn7Du/hx9TH0f8ZycGAsBlMm654t8OQ8CzMKRKs4pQ7yfmxt5Scjad2JGhMXiqdRhqxYLoTQpohuY01VuMyovkglMf5FcoI5GZeeNijKdWJ5smCk3lUgG5Y6GDAhSxkk0p4b+EM3KVGt/RAfCWgEnppZMW8yqiGAN5a1kgdzhEMMqgM+YYJYC1At1tYsWg1RdwD+F4N4QzBTj3nHcBe0l2kXkLQyME/BC4qKOQMPn6BuhmXhBh0AFh/frv/8f/P/06wXrHZEKBzq44h+QA7gGSmQo+nlD0OSxkHQY8DyXZLAmDayJF23JbPGZGS3W3hc1/TWROtFgk7ues9HwztfAHSkbMOWKWZPBFpXh+wcrXMKU3Zro2Vff7K48E5Btv9hbwdZlLY15fPAC2pDzoT3HqwEg92YwmaMW/vGVrI31QB8xebKGbbRSkig2LZWE8ZnkqWVWLeuSw/tKIVJmVtAovlUqxwZlUCNyt1EQvzRaTJogPDn6I6pZDgJAsqWfpHGwqmciFp6RZIZKE8NPlcjVijq+pt/g+kxEW8oIZ1scNXViKKrvEcapyDelkTUqmNtQPeDy0xSQN7Iz/w+92xqg+/PoucujCTRr1p2ks5gMc4V/h7aIStLa9FVGEXZSEyJZYEge6kDFbcybs5+xfyQOx1Xk77vrd6o6mXNmCThKIrvFvqm13ZudzIGJGvgb531/M5mh5eOnH79/gYdrBgS1Ug4B3wLN8jEJqrIkGWmEMsNEhMh2niewH4ix1IyTFRAJu5pcUlFREPd3DuOvFXrSYbzZfxLUgI4sbmGbu9EegZCLUi0O480nqDuxMh1fw7YAlrRaSMUvdaABYPrySe/Bbjgtzns6+8cKMyEHlh/tHP1ol11pT/UYGdEzxd8yjUFY6pV/KhhfF8XpWRgFh5fAa15aDMm8m08GZ1ia0lUk8aDZ4IRW2KNnHAFJiSqUrQm7mhYFCLBG6bqOIL2inctaE1ZFmwZcNTTbcXtrk/KhaHGMBFmbvhoJFn9GQp1wsGJjNAle6MGKz9WZFZGE75aYtECrQIh8z+8IoUv2iF//8/+igf3Pemft84u2bJkRtr8KUv9qZW90VDlqNwQgNiBZRBX8NidBuToHKePxUlJwSlORdSlMsEBHFWCktcyDyXZiDIQmQgg9yh26ZbwKer7cviD866joXEdFn63RBBUcjPpT5+ydxTPe7VM2K8wspfhoeqQvU4ou/d5RzjEjS+/KKE4ZXIsryL2YW5dv17MiKvD7jV4u",
  "3bNKvG4dHOG1YYmpT42oLzgHFujL3XOe1vxWtq6ixey/aTSpe4m6AaSsqV32MQhIaDzuBxSQK3I90E44gC1yfWuQ2dySiS/lZpgmi3RSRHw1NIWe2aSeetNC6IGEp3GIS9Wb19Tr+Ngk0AK+Y0lpSMedKUiQSfyCxefgGsa+o+9WWiscfIucGGXJovToX1lXsYRpSUp27tSO5hStMktWRNd6plwzxcX9/q05H+pcMLMBz1l9TUadGpyIliV13HvIEHgTdK0kvGHMs3iupUtWp5MB9lMEh76rWA4VaXfpJiew6isl6EqC+jSTi9ytjyF+NA9Anu8byGfBaBEjt4a26nRMVQIrnMZ6Aot7QilTzixlio8kUHJr2dK26E/OAhxA1m4Rgs3LGpy121dngLJ88rRmsRlYI2sH1rAmDft6pzmzB6Hmr2kw2CCnLm0bT/sk49GD3aGC75Q+skfXjH3h8zaR0eZoyMrrhiyaAIyKrCubtAvdOk84DCZYzh2d02/vo+ZEuOm76q6+asUMRSQEc6OEhip8TrvyVsg5aa7EDXSCLrSWL4JxOnC8MUK7TMFR+Ug0rFvV5OVDdwWvs/tI2/oDcdQGavJ2qcRaICV8v8texo0sXpNIs7riXoZjs/wC1tj6uSRy5mmbQ9ftRv60G5W32vbT7tXFJ9ei3yZpp5aA7VpqbpNHCwWYwQoHa+LUWt5FKlxn7zeO+CPj0NuGC3mXTfzN45VnMmiO0yypegP9NIuXF8LRWTtKaQKhFvkqY9Wuagp/kLQMW8uO4Oii8yJcRcUSq5BMTdmEQthX5+ewickAq/ajNqbKPLI+U2c2xF2niHZgJSwMJeeR6WwjyIvizNQG+7AsynT8aUvytJGScovTxx7dNUYg+Qi78tf/679HjoHnjWbCdpFzubSLxZGLP2F2rdo97N3HKzM8aoRvwZemE/wLg7DncJd3PxTAH0TzeZayGmEbHyAne/fEK4S38W8ROxUayk7xotpTB3gdHQN+Up7e3KDvi2F6VhVs7zrsKPlvOJYPPQVmAge2lKDjHiK+dCxfeOCTusYC0nh/8y2hEjg233qlJFm0qa1O5YgS8Zvk84xs65xeLDTTReFe8Q0Ao9dIRL+PLUzRRbHi1CFf6Jvmc318ZI6ojWa2AMhqz9fXIEiNyyjzhenRjyU7bJXbuVscih4Jnq47DkQbWFsGBE3li9L1lS8Io+t5lg87JxU3rlmIaFvhXnAaXuOR6/m1A4XuTv04H1GGke5okURl8g3LKh0/AkEo45RgP/34Wt6ynzP87hRQtxvnVzPcIf0zs9u3hMpufXn9B5g1OstnIbJhMAOd2l7DtkF+yydW2/zZIHyU7H+eqxWRE0sjaeZdTbJ2fcKixcnOKYXK6axsKIAWtCpFn+Z1Hi2KRKyEnG8T02tQ364NAApGuFZcecid+a2ytOEVUSGvTCuVrU4BpUi2QDgqWLxXICauowPt+7BjNZDFt2n8Jpr3r32/5534P+3sIv0y+AOezyGe/HIPXzZBDni+BTTAZfexbBPKgOfrsE0ueYAlG4EFPN+GE+DSj7B0E5aA5xsEAS76mIrW4QPgqcAAUND3lkGdwHoveQ4EnrUKyWpVBqEsmo0SqbRnVfqW30AHny/hcoet571Ex6d8jifEbmMu6LDcxr7VhsKNtQpPCTmWix5YRRlR1ipYHdAjq3DjUIDpQGxX0/xju3nzkjeE4ApgyVc8WRb8gecbmAMuQTNTwzjwJCOmFNo3hXgtGbCAX9JgBa3g//2/q1gF2CVGPZDij7hL8gwLEHYBvnzG/a0AF0BfNB4Bl+I+WyAF0CPCJODX+7IJXUAC2K4SUMylqNsGfABf21gDXEg62wQ0QN3SuAJc/LF0rAFUwPMNhgAX/goL1wAEoB8OXgCXfUKdrYAF4FlV2ABc7Ckf1kZgAE+D8VDZ3R3qqxMM2aGcURJeHvAWRIAArPAtr40DGwAdyOfyltakihHg+QYTgIvR2lQA",
  "AeArQ3lNi/KOcLdh9ixYF48CHaXUI6fUd46vhJTlHmDx59Jxq1MuigAXkj21FkLA8zVsAFei0TRgBiC1Y5wALsdHpAEhQPY2x/9z2Ud6cytUADi023pZqNSPQgUboACwsLkVfmy4FdyyKsafS6uDXgnwx4LOvfBj5V5wi9oH7UceUD1sn9qU7fMjn5zmCH0aPm0VLvpVdQtZwfg0Imvxf+ST0xB3v3JggOCi/WHcycI8nCllzpu+un+JbZj0M5TEKfdLnzCoggn8u+1vdtBj0KxPcJhkBYicwHdkGxuM9gUNgLhC6bKkmimvi1OzgviEhTQYToddEqkbw/6bkwlzNcNg2LfrDOBq2PI3JTAgV3nqfprPFdBgF+k2nMXO9snfnm39dWfr6en2eYjFVGDA7l6gsc/hw50O978G3mPpPEHwgk7kAXrDBpIhjz9+2jvx/7qzQzApfETRe8g/ZTasL5PJgF5q1sthn9Ihm0BqLFQOg6JfDvVUnVhXwqnJTpRhCh4omdsFFSYPen4xEQnNldRQ2edcT/5KtVHuAZsaIJaz1amiL/NcNOQDtOc52vo7zPNWdaL3dhTwA2oz/TcvYOWGwK9udoqB3/U3C0JoozxCw5NdfkwgsvJqdah3L/TvF52g+peNjV+sfq5WlV2u9jiFGgucm80dJxKODLx2zHP/IDEGckzQCVI40pLuskgWW6OLdC7FlqoZkpt1I1ujogDpV5ooylbBhGR9nFlU4qL6QNfGR45RoMsvr+uKuEOTvRoBOnWa60fzjx56ax0O8wWwrFuLKE6XRe/p06f6WW8XysRkDfcuo0Vna+v88c5O+MVO8iR6vBccIolHv5VZ3PtivD+Oxo8PR3mWL3pS+AkVfvLo0T6Cly4XBbya56ntNpYl45L8kdSDBcUlkesZ9nscTdPsU2+ZbgHDntO4QmALsjzUv1cy9t4Feqdc251K9sb7SbT674gZ7Bj0jEePYeDBtVT0htfK9w1Tda1W/qFeEfRj6oI4CezAi4s0iztFGayS1hUTyyHl7NArBvSs6xgW4TepdgiQzy7EHi7fvxTjrHJ5BFlKFL46+uETMCczD0puksFYgJ9LNiGT6m6a0L3tgchJjDsGnFK0hH+47HLO2A4lF2mwkaPvp9JXjPL5pzDn1yD4wSc32EbNfUT/duwKZ4bx3rX2oAuzMosu03MClYBPzonYDxqeda8WsIvfoehZAh25SGadfGJnLr0CUptfdYGQTecw68fUgzKZFDhVPR+ztfRuL7MSLItx373tHFBuhaf0Ffmk+ZtjWNhNH5V9uGIwQc9KoHqwsEnHB/E22iINIBBUvYpcB1u1p7Tvn6jGTqkIErZN//3M3zQuRYtkLFqBj0wuMA0aWj7ht0vHjpEx7Gia92WXYsqBnr+9uem/A1IiP32ZT7inOqZQPw7U9CawCazaBGR+WF4s8isvqUBhHr8oig7h7AgwsRA2J9/7fchb0Urbiq3hdSWd9aMVP/fm14I/vOPtEEXjFyiJXxMNueI6QI1sWvgVkBimVkKipL3847VLETEURVNN/OHtPoYnCvQYH+xw3Uub+GB3o8XWObaCw93dfxQn5+EX4/H4SbIL/92PR08PAtWHR9HB7o60M71uoKwWSYZtAFTri9E4eRKPdLe9iwN7Jh4rEmpIP/NcdDvgWLo7T5LpIU71VgmMaIGK994SeaMRbFMZkte9LK+tdjRlNrMqnfbyTH9fzRfT9z29KFMgHaoQT9xttNbZcN+V0wytsHifxjc3DzpxF9Eupjc3cRdpzM0NmmXpD+TIBLZXNiQwV2rPKjzOvikdzhX7otsk5oQjA9/PrvfC1bZOU1tI6ELQiPdcWFjXGFRkmJ/3M2R6vh4ujnzF7Gz/rUiQzJdkLpmdb6ecGLwIMCssD+HrpzuDMwujRrY32tguVogZg95Uc/PLis3RQNqWQYE2DFaerzCACWduUC8AO4p2ABqkDo4EZvDblfdnKE7Q3naNS3Eu",
  "49ZaRuyGubIr6LQxvNvuwNTuwDPowBvdgTzT+OIfKXdNSp34iF+Cv107HhR2nHHpzwYr9vHxRb6E3edyhALwe5kmV8+KKnZv3FcoMkKHieOL4WqFTWr2ramGfGU+HiPDjx/BPylN0THcg8CPI7v6PVzmHZiIn6+SbJRPk5+hEEdiiDJ2Bd/Ain3YxcD41PoUfSKVOXQo6eA/XeAHO8Hm3qO95BFy598f/yA73hJ2doIQpZe4O14kv6AkhVDncG0M6Bub/o2/CQ336FeItF0XLBIUuOBfFIlkHD17UDgnQNrtoeE1Qyj08E3TfyhUVAthr9RefrDTeimqEruV2xEHOocV1QvEt+DSOqh4h13APG9Fw3xZwsG52NjoXFicgFrHJUGuVwGjfv33/wmP3kNFW36hBqmtLTRVzL1uVGyVH0sPRNlDkEk6vzi33JKPof/rv/9Xf5N/CPFBniBAOQje/W8EU609au/V/79Az5v8Nr5dmK3+pyUmJu207kUEm/25mOX53xPcizvBkdlZNzfu4jdUTJIZZgwKFJSY3sd8fD6CoIiyL+70mxscEFbb38VP6V+PqxxGRDKYAf0KP3Y4IW3Ew6r0qmjpVejvqhju6xX6o4AwVz6LP0QY54ITCPzdGEg93E5++LDNLS2XTOjS1dbYGpK8GqJp3HgbFdMgreDL3u4hmgBYjtnboXAbYVEPVjpQGy0wJoM82uy/Qz3SBHhh2K4LchaR3KqE/h56pC0OTd561CYsp8upnf1vCltmCcx9gmB/qRfNM05Q71EI+YdkllKOVoNiY0dMWxjNAxB7dv2jt4scbk/C6qOQaRW90Jos1LHqkwV2vv9YD/j2bKOm0sejPzW4ZT608hJAoVPfTUsAApNb4GO1BO035/AULYcnFNJrEeb93z95fACkWW9Ce8t3c1w3lkj8eg6nP1hneP3hBYlskduHaH13VXH7dMjpNWe2L2cWGBbX5IlKj+40j6Nsa3juA0NDU7j3CG3spEEs0PVVj+KvCxYnJuqCPcQCOyGOTh92bLfyGaRglnR4vQrCXTgawaHIgMCLfoN+s68RWhLIYcfHYA22mKIBP4QLoTqj/0bJkW2/tB87u6xwTOjOtjzbcKa257DJXXw3Y9DV+QwqYHLaw0JPZcUTrpZjZUclWDFn3uDf8yF/mRSTMp8Th9SQnH2NN4nE8D3B9ikX/fmE42rEYZag9HJgBnyU9nceeZKdmCH24PhDk/Tu8csD72U6zPJJSqgJQ8QAQvsalVzOCpAy8kWpiz/bkaTTCsYrXk4QEK2nsE3pO+zNS/71pndwKti0xD4vcXIJnEwh7J0avuPEM5oQydWDF8FKyyy9ndYEM0jZZ/Mt8nzDr8EfcF892B3o4H+O8vd0bpl3CdKrGi3ejtUiDau5XhqWjBov9OfP/aakTvB/e3uMCZtwNFlhwBoYkq3BOakCaTA7Rye5GSXOQWgkTDGBkpRWCc8CF+sAxqqBE2q5GSurYI3ogpz6ODisJ+5rdH/wUnftTQ0TlgGRhftIu7VtCP5VSa7QQ7SKZORxxBfTMI0KlZK54eN4Gdhpvi1fqic8gWaj+72Hd8xx1XA7wVrB3WJOqr6aMXuafb5MeNrqfhm14Auw463DugFzUtRuwrt0nZJt61aL6DJRiAmtDnJnGrBTsvacyCZy3aIombHCwSAQgS/kEGEp2Uoc5WY91y4tZVja9y5NKn0A+NuGp7Ur260L09VczCmFw3eLmdyWrzqzVs8s5yZoQIeAwfWaxx8i5EF9Clm7UMBVWuiZMkoIpVCcnSuIIssXzqE54kys8nffhlVk+xrJLfWvi/6JXwXut5H47YQADrC7Mvyempt+XODtqoP5TsLkNB97/1oG5lEalvgsCYAhwPMYqfRLpUkPpLUMf2ODX29bm+pUpi39yX9ZMBACCgaWiXBjwwJH+Jeyk1imopubKBVZgmxYmgpK5Z6/mWrtknm00vDl3O45XPBaUFM5kDgNz4vx",
  "+YDMRoPuiXCE/JqfSUrdmjXtVKcGiuAQQPHiIr+qUGo8Hw/wXfJxDq1HpzBS/Bv++voP6NJ1WOF4vixcpAiZsLDsw2qlmCXzXxem+ZSmZR2O8xrgcqU83Ye/PbL+kBaS5CElCanbeI9osh3JbrSRBwcWK7Sn1EsXe81JD610wOReMklYBnohOKT04yXwTXv61qhK+QhNqk236OImYNmvcmAi0hmZMXxOjESvVWy2wq8UA47GT+9y3I+gNpL9lvHVpX9Wuxa4xIck4yTP5RLtvSBzdX1S/NmXHTIL0WT/caGi3+5wE1a9rF2IB8JlEhZj5lyN6zyvsQ9DWSRMWOA9s8ZoX3yRE29nsL9fmXAGCwa8pbjrx3JkHFaUlOlGdc9cVUJmwaNQS9CQw9JbUkbneoqZgE9OVwHmIcNUwOQBkPePcvEAgDOS8SX1Ba/ELZFtGBjPMDFIoHATobMScCFWyFvPLvIyBeoPeyDVZfIJbD/+E4n5Si+tdcBQJ29PjYoqQdwNDNnIxFATo7qoZ1AS+LsGjAEKFflscIbK3TrKhX/0LCM3RmsP9wQsgWtasc2CCtA4sodt7b/Rvt3aUjpMM0Hg4ZOHMLsIMaeDtI3mNwizQeNsq+UaOlJ3w173PcXUwO7e2/9231ONwF4FFntZGb0FQuB8w2JEoriTomVSE2V44BDlnzt+80lSUwD3rW9nYE7vkGAYezJWCYb1tohTBAGcClCGOw6G2SvJ38yzXeQcSsjEbYqudOh5aDEkZB+O1RpzfGSclnkWTUJYOlS9AZWm/UPULVg1UC8rG7C8rbyvRx8r0r2t0H0dkciCPcME9np5t10KeutX3hFZBl6cR8B4vJx9WRbL2c5IZI5+XxEDq2i68+VinmPuX4bTPbDCo4H2KES33Spg3Ju06JLTs/f2jxgNBmTdG+KZwesp5PgejXoINXGveMf5KI0ycVsVBbXlegA33sz7EMVXUAb6hNmyuw0Z7O86W/9mxYiQm55ISJb3QwOWgYq56uRz1O5GiLS+dgIx7FjN3l7TLKlZ2KCbWMUvqXgleRt6cZbdb7R6oC91Dm6C2YzWDotRK70+CLVAgpaoWK2NsC1JNCxVmvm4L3AzY2yCX9nCrRzBPy0s/hXRFu2z1hIgHypCOb43oKyOlyjaouNnGBZf1IU46+ZviqmBu70XhbQEvSSUc9mbdeUviXrH7QYP8T/yhFYFHtF/5RlFzzsQMijHcTS3RYqZaMA+0BTZZgyVUGfF7jBeXDtQnMgicf9aXVmYYYJUAKG+ens6/QQ8I9qs01BUZYeSkqG60sCPnb3gsBYF3MhWhSAhDVjwIhtnBzM5vRqYS5lc/9ArycmYjWJxenNTmGscOK7PSfGE6dJIoUdftVye2c2551ccnzmMZCWpY450TfFtV6gBs2RKF7SiZLiAMGNpM79PmWTMdUgTrph+uUjEZBPJZ4xhpn7Fohji8AcUfKN68knCBbk7HUn4hNYjlzk/CqBXDFyobzN76xkOAGNCRQoxIOQ4KQ+bBI429t3oEBowdcVIY3i4BvqlkuScnJjNgwnHHPaMU/VpDjNU6mzziAvQEsjrgxeeeoAvMXkaai3901PRshZhVk/EE00IJ6ewM/EUjZl4stWa24Dm0t75OSqEbm5ys/ML5e5igMdaE/vY81bXgSoRr1R6pnVifQP2X0tEM6mJGd4N+4FhzE1Jb5L4RJ3n05sbokDRJ54irG9kEAtdTd+97ZYOvR0FdYhNeAorWIBufK2LH8rnDACOwfVBp5xLHATi2rHWR+Vy9zfxNT9D6C5BAxL5BmWrwpKtsD5dBqp6bDEI3bhLzWEVKoTEPKjt/TXr+JgRlCtCU4U37VXj7eE+VXMtF5raNdhdvM5Q4Ks02sTCrWsZm6lkqqmMCT+m5csGQbn4PCm4quqnhW5rC/HUS9J/L/ghRlD4ItUC55ITLLmYpTo8sjgZgegVPxeMgtBTyy4vnpUsVHNpIwfrmXDmgLYs",
  "uoE1yaln97Fp3KapEWqVT9SJYJAEIYxyMd3G3GE8cbLQjc3yemNARt/hvFUtCbWhP2gYu1kcco0D3gkmIWoyjhiAMi4XtG+B54hMpu5F6OLu0z0NUqZUBZqAoufPPTLs7Sg6ZTJBaI7Xm+NPpufk4e1CRVgZ1uASsVOskeZ/bYo1Rwk2GDcDDRrrAbQfGL4Z2MbMBvMxN4+DmVYwNFqmbcGaeRGWyV5ta9TKQuAHh/GdVBPx/mMBSGuAJWtUmupy+rIZHiEy2R1ENLiHB+qEb3ujOxKAzxDn+eSb5DiN0vyjGj479I5kVX0SNOQL3RwYz1UR818mRYI+XaSWxqq29hqeKzlXZ6s/BFaO8y2w975EruHEvv3+hQoV7vqrdUIw9vSsfZqfJwv4xPKfIwZbWp2cr1ILzr5OfP5Z0jAtpk2De75FQ5knHPjqVG3QWunDRafKX62XmmN2HHKlZnQZXLZJzfP+UknNFqZcD6SKzokZ22ngh3MFKefKzmdKvNtGpnebL72zZjk6ms8X+WXSy0I+DL253IciG3e73WxwzVLz3JaaV5i/RovJeGBZwElxiibaylmVlvg9iCwXS0eiE73juuL3QU47tOh2PllLuGcOEc4nOJ2BTfdn+T3qzwjVvubIlMbsVEXuyxwBgD6Wr/wmj2btZVWX123bBwaFsI8ziO3or5/OztlFE3U1F1UPzeQWGD+thL74hzhMWtcx3w2R6vMKSbuS9bXMSwaEihqfjHWK8ES3eX+0WKPepbMPkSXKnoVps+/qIL3F/zQJeqznaCk0TIDHwWKi6ZnF/RNloS7zOAcZ9lPRP7Es8ldkkRfL9Rvs1Ae4Jfa/8uCPLQGOQY8ElAkTsn7Rs96DHQ7J1N4TU3TDSCoJIMiQbZVJGsos8sxuZlEvAnRboQesTOgF9CYRlkCHktQ9/ujUwAgsQ3ykYEY0bp6cuzimoZ/qaE9nN6fAEs3h0puVEsnUheVdfDomVPl8YaYO2cWESG2aLwspfJwOgSE9P0w3NpoXmUPzaJVd5ZVehtbkLtOZyy9Q0p/f4z3XViGRy4zWp8JtcGJAo19f187Cy2CmsZO4igWM3W2LHJSwgbt6Nyky55cXwLS4020Z5R6yVLH7qHoTYrewS+yMrXtVTT2gtlP1ua3jejaKFvUS3y2nESrF3i6H7AVdK/Eyn9BmbHoH8yGpJhCkvPZyClzMol7rzQuy5cvQEA9ZXdwfCsfF5A8dVKlSLDrcsfPixH+H11qUea+iDxTrT6bPBSUOCkunpKj73iZwJwLlI6QMyf8BxbZjkB5uMINCEaUqVKnE2JYQutBFdladSyj9YAZvYKPDv3aIyVEfDnaRL8pOJw6XhJMFBcgROUEBBVa7k2K0AqI2uY3OgjBv/U5nO14A+bsBfsWj4SXxDdmBnY7e3DzQg33zYvu7HEjzKUaQybNXmpe2gWTwzmQpDtduCRLoA5grRHwEZpZ86EklSPNix9DX5jWdJKXTMgxTxb0v570ixBkGpmi0SK56eVjC9sx6MmIWDML5qHSfDN5E5UWX4gU7mTzbdkr8fndnJ+gBrQaGvYcoUGFc9tKVFTN/4eSv/oDXQVPsGKr0PKBF8l+MccAjVkxHdLwiQ672HwPBSi3lLscWbEPRdi3hMVygOD1AubLownuBJdqUhWKwQGmC/D+bdIJOUFkCJ73iGrRFUYjsUr0OX52jz57urxTOkfpYU50hnFbt8bKncLrX1SAl55GLpHTbcGrqTVzbwZlkBHm08t4liziZRGVPlFBJN0b/NiwGe85CKi9iecwR6CGlwjzr+aYp4zoldt9S2l6jih9NthAtqrLWk61htMArzCjE4Y4clUf9JzsD/yL1e/LzAH5OU/SoznJLg8deZFJp9Z+QIKaK6HNOYHrOjtUtPYPtO59XE4bUU7PQyLHF5VyndolUFiEnL8v+0+cr8WDH8nh0dQ02sc8TohFNe2CNQ75GR+AFRsqg2t3GB0QcKFWMEGs3",
  "+wswmo2jh5MJQq1/tE535h5XMx9/5PXfMCOK7twO5cTQQCMqovPZyhMwHlIdY4PIolOygdu0e3/tUMHgDhkI6sfRUfKpeFCJWo/75HfTPxKvzIi9MHnyj5KBemzutSTYRJ3Xzt5jv+dUqtpKs9h1RMUJVr6tFh4le7ZSQhGZMA5qI8HsF/HNjKqsKcUMfSDHImQx4TaDa+mtfSFZciB6iHKFcp4hvwpX6K1MaaMjFHNZ3ApyZI+fPpXzgIAQGbAz3vEPb40DFANg6u+6ztgxykBVMTaPHVDpgeOm6zNV8g+rFuj94NCNsUGwSWaBlDyboTBDUO69bMXOvinnC1aL4jb6F/1ae79/EP/YkxPVkdBvPzFkP9SLKiVrx8DrwIQFVJYAx6Tcoxd7itIYKLDTexm9264QK1BPEIKOGN8OT4q3rZxrd627sOW2JqO4AOgJYKC3WJbpzHNvuK7MDfohMctrZsmA2aJ1WQP8M/+qMpwFh15mzxk57kzgS7jbUNY/ZmRt5uFFu+99h5bw79Sv46RMsPNUhFTFxobdbLq+OyfyGQwFpj6rkz6X5qX3p3mvc/K7W0P6Gm4KBl8/aHGvIw4QjTPuDZ+a6+JJA+x1NsxoX8E0FPW3l1HGpme5xNduWCxXuRLLpiuxNsaWcXi8iC2DedQ2mGeGJVgzIMND3GFUxMn5in8TO3CJ7Bu/C8QYzCrLxnVsGyM2b/EnA38hUWstAzesTdtauvxN6wTYTNHd+9vUKzQ3tXTmXXXZm3pi75mmE7DWt6TJYeKx+MSLJ4gkRnY9QYpy/yuy4NiuIIhVl9RcQfLVGt8N7dsPbMPQb3XfqBkR8fu2MrmWHqlmRazwbf5mppXN2Ji6/si97gvqTXCYIEOj77YB37l/TzpF0KNXdJXJ4yTqFCFxI2lcdPlWDuGGB5oP8u2DnTCK49fkZeeL1mIV9IT/SbBJHFwXaVQXaFRYmLEhjhOMKIcv7mBK2S7NUld0ykggZ4kf1FXlyHlcKw04eVq3MDL6Vtv2zEWO8cGW53VoBwgv8g9bwOtUnd7QhTG6gxVUGCty0Nb9UMlPFdYWgXhL/L64jc1TdFqlfOiGy3hb6zsnvOFozMod2nTDA2viXqsoB6lLFf92rlT0IMN8AnBLpwUa8vAHEQtMnXOB8ZsMIF1SHh2vSIol5tpRWhjL+duKbIEZmV8YLyV2v6JVd5gfKLaF5W7Nc3prYlPWELQl7Z7ZVkZMPd6giC1xsH7FNHEPlSh/KcYbHmkEesjNlwU3W1V/amszV0rFzvzlNSmKpkBRdvdCpSna3A1WKg0lUZuz351xyg7XutvqSOZ5dx6ErB0cbaTk336781zyJ1XGgdLt8FMlhd5tkjL5c7xT0SySeQXHhW3ZCg/UhUhaEhOA8k+3ADdlJy/ldLdYdo2XBgfcdmWDK8tM0T86MZm40RJTVKws5m1qv2WoGVx4k9e5BeLqlEN1ZRWDSsIDyhEN30GVMx3uaLH08Rcx9bsgrJxaJk7czm6wcM3ImXagOdUHRdkf9PsCVWMsoNhWEEhuBSNY3ic9+h1SizeknLKoe0PIryKyPRiG5dztXCdt8bm5nXAqb7A1px1M88EfqF1nMV5nrT7Zlo2XARTcyykh8Kiffnx9nESL0cVboOTTouMwCQqfaOAHJ7unrCBRPtwDy3kbvbtd99VZ/+hBcnMzM75dyec5bj8+eL7yGtDFtRBqvSJEmwV5Mi8Ycpl9ogXk3MOPdD2N2aBSh1PmSjx9ywyIivIO6JAPaOixTTX0PoB4CmsQcly/hIXC43yISA/wyQv0/xI/hYiBM8lnOuBPik/ckXcFrM7Qdfu2BdLfwu+5pPHZbs/y5DO8njW2hM3rxmOFIqE53Vkjp1usd3qu7BrMKT/D5Mx618x+c6dnTms/+y2dnmdinPYa/Z1n3Yh8G9XuhNOkdAQ6JGPF0kWt4Fv1Z89XIOJmItocrGfNIabyqd7M8beUjeH2iSJAfBnbfRyy",
  "J5dqbekUs4GZYcuNcCPtkkXaFnqOMPeBVmBUSnMi0G9qdf5yEZXFs/nceqTVXDqRaASEdRsZt1n3ysIUeP9SAKoNysDOdug/3vPvonrhfl1F2J1Ih0TMQPhExMlMABePXsrP2ohUOcc5mBpIDV7j0Ru0UQsRqjfBfujVBuYJKcsi8awGGim/aw3okrU2ikmaiYff0askushSu3rN41sq1JqZwrJdRmY08nNtS6qO6z9Oc5kyrZ/UhvIc6hm/+0btg0dHY53LecvJ+ByP85amxOH8FifzWdXJXNzJZ7e6k8/+SX7ksXIjn7lu5AKGtOHRBYggCPfyKI+VQ/nsjg7l/zH3beQtmty3DUNxVwfu2PHfJjgcm8Pt1FUv5itt7tszzffGY3JPDIw9ogO3Mjlxv+uccTvbeB3fzR2zUO6YGaYNNWNwfRFrg1Bo9qI3cVy/dUoYcvsuLC7vYYvCA75G7gStHsTVA/KPc8Guezn/M+VDOQBHTXtchMKHJPDwjNUEHuCZrrO6wGPkF2cnkQtpqDKsO+64dlSqPgHiOuv4xzanjXWS48auX6yzl6rZhAtLdnByClvdzifkKKRdVsWpKzj8kID0RMnhrolf7xV1Juq4jMZjILl/1lmgQnGUVJFcNzcdVU8EB6hmilNsKjntVPuuYIFHcacpmAiTC3FArwAqeYKUFPihvhb0O3+z09D7uWEBVd+CTb9LRlHVRNc/VGuNoTiYBzy2EGQ/dZaV1eLl1M5lOSfAGE9hRvONDVhc1GdJcjaOkQvzLjFf+iGxb/BUMWD6xVUETy12jdqzfptmLZYOqvyRJamNjQf6by5KDThP+rgg6FdLh/MiyeZ+mAtamPushvN/8Gx3xXlMSTS0qb0tJnrFMkaVFYVPCPwpXOyOTOh1RK85STDxFPtuBi2SItyJIiriPS/ZHFgngIkyVxYiyIjcB3CMylsXBfW3C+QXE8zUq3M4OFghaEOKAiLA5R00ztM50d8Kybw01JL4qsTVEt5KF9crv9ZFM1B/LOqGQGyzNkUOJqZRGQR5Sxwi8UpRM7uqqUmWttb/o2B3R+zOns3pu046mCr6Z4YX54cG5E8NlHovP1+WNXEN+OOtBqf1qYNf7BpNf+wqOYDu4OZmA32wLie2LJCjvYVeETxey6r9TjGbPwHNQ+9X+CgqOKJPnDf7yACJUOw4JZDlfm4r40XqAclDM78agKui+eMyXuIxg9OySOeofSnFu3XDYwZXmRTYlkDJiVVTFPmOxoZPKhmt5DOWUPYsGaYXlKFWSIDU4/NbQaKxArNJHYLYPRXVAU4XMdR08yEulGShRkDzld+SYHgNRGeBKu2UEN9qsKNqloXhoVPUYrJIR7bJIu2mIwSrJ9Zt74kfVB3uHqF+BIFN2ywgqdscORLe3KRdyv9cbW0UZaPO7s7Of/K2PErFo2OxDMWpf+JjC3rLS7URcCERBdOXpOLYlsoVbqhUfQR26BgzKKU7GnxlgsYK8vSvd7AoS9TA+QqPFPERE+DeIvpDeQZr/ZL4drNuLBXRbOBz67KmKCti6gIqWlFqccF1jgQ4B8VihJHmvBAYc4D/fYAfpCVSoefATWc9uiRkyUz0OrAXyLi0rTyiQND8zUgh77szR9i6g0FZ2wKPD3hD0Scon1DbB7KZ2yQWlsVw94FS6LAXnh254H56D/ORmB233rZlcANqski78Z3PHxPixwcr7we86zGWwCHDa8IemX1iWynUFeOpRKgN8yy5IDstZ+F0Gt1QFKsdD8meYUXRYa4qdzvC/84ltd1aq6CDqSaXJt8QVfTUlNBT01b0VH2TNphR2DT7Rt3JXlcR1kClOO8QMo9JtA2/QqSSJqaouDjFvE8achVpnnmbjvgtRx/S6ei51jLzEr3ozbuP9jukFeZdXNrv+IxbHSqd1wxELYYtXShfWGUChgzSL7OZ9RITi3e7Xd6w17B6PbUcuLwtpj5KWt5i6lORlij2NVzFrXarEmXAso4r",
  "mzq4shU+7GcJVBQPVwT9fcDeqgiGirLYK0JV9DluAqQyehm7WRiLfJqwEXFil+a0k078YyBZJbLJ/pN6xOLnW7+mJHxxELbfHOEXlv02ng87U4lR4BRTtzB8+8+eaAdSTmpqJ1tmJm+9LxPinpMBSXXd8mF9FWXAqQIh2mgEhyPjUJlOTZ3nK48tvvBU5Xtei5STTRqBcpIGoJx13lGujxTO5tB3Cf0doivLu0VXlpZKI1sf6VtX8ZFmfTDt+5vGgp1NHEXerK+2p+T8JBcqnOYAZJ+KURcJqdaYaMOuOhuSijs4nLWZWFsUv8rKJeYx5HNnsJcHd4N+jWMYGO7oqq8H+wpqOEy8QVpjMXgfAbcDjMiF2U/aB1hSI35AqYBbFhGDs5YeeuQGIoIBv5+mWMOJ6XU3DmFZYr+VLvd5RDCu6nlAPgHFpMC7CjrTUzAlPxCnVqzC63z2gvDLe5ShogMyPIfl6zkJFDSseeLsmTcRyKsWUvfMcUJHUZbSsYqKKcF8EpqWzh1veZduTanB7b998V4ErvfbnRPOyXq6GXQGvfeDmy+D7VSFf3nANiZA4h5IrMLGxgP8yQGExV/S8qLjz7b8YHA9SWdwac9xNED44l4UzuFfLAwXCb/U7/4EHVyZDk9SF+eUBhAaHQYlYHyNbOIQE1mep56KubujQqPIcDkJR+Q5OsoRyynKF94uAhuCjD7vEpAKfUEP8TDSL/Lmy5nBdiPtHDXDCJEC6sYOA9CYboRS4Tgpd8ic4JRXADSMhBoR7kZKwqnkPOjK6FmwHUVwdqxEOxa8yb0RUuuoHJSPTvONIu6wBiiOPhW1uNSv/KOvPEwUpiWVSoH9Hd9Tcs3R/s7ask/hGnq6vgiUeBfNYD1Qk1Z4HYERkWkJTDUtI90VovMn2gkFLfYdMEdDcipJEeueqEkLNAlPHScGbQAejVEyRNzVMpouTSyEf0/Y2bvpELgvUCK/AvoJAq8wwyCKvVWb2ggYpJ1WMDjbLFokMOPTqCDUGQNtSJt9gxF/BTrDgBEGekL+ISCk6nwjCLf2138u9ILOK6J/k1LJyRPVBBWxPgmV1lhqGtKstDRe2tAtTMemLxJyllZ9dQn+u4L98+h93ZRzR5Vn2O7G5vqvKeW+5hYKOHNJC+gpiBVpiIe/Z/ndfSq0UEJ+2gLvJ9KM3mNodVF/K9kLrQvi2qZzKOakSsPYlkM1C5TJbj1ousm71iqOD49oJ+Cxxr3J20BkFo1St8472LWC1zFH6poLtfZLNCtGcT7LPtlajNjSh7RkdbujZ7DDcOEXR/4R5To2G9MNJFrvt9LoGzNAebf/5XWDGfrsWUHZUpcP4d90spyGBFQ0QcpDJAHjexFKG3Wpxo08XYxAuv7dl9fx6gy1oMZPpwXZX0/aLW43iOZWh/lX22lUVUnopG18CNbnoo6VXl81t8QEsXTDdNACKNgjycdkBBMEVDHu+JjqGZgIEKBpC7rZstEuejdHz4qojJTCDVRwSJ5ikZDqrY1LUCfeWC7c/GOkxX9JFjDmdHhNiaRy4go+S+TD+AIvX1fDD3ekSnxB1YuEjGEE6G5U5xKJZGvS06off+YIJ3Vv/YoXxzlH6g2VIhiVOczK3epQrgjAELjmCbsEElUbYEOMKLep4D5RcEHQToqrQjej1IH3TCn3ihS2ED3puYRw8cvSsDNK7YrtAmOIrSBEU3Fzs7N6//HlV/hAk1PVON/YE/u69lkvJ/yIji1kaXpwdluSxNF8/4nSuGK04apGVtamaXQcdxaXpq0ynyQzbE1tFxHle2drgBGw43DvQdV44L9kNg/G9yqJgaReRYsi0kM9q3v99OpOP4qTM7gGmeYV9A2hHXosVx6cFtdhHbZq2kBU7kJQUpMRHpqtpjBspRmW2gFn9h7dGUXoiICiAw0XZJOB4frqUglKNRnMRZdkVZdqbPubpvvYDcM3vPzm9TfvvvF1tpQSfQzKmo+BGR9LMxrGHKkbmrxRBfdm",
  "WZLo+sOwSBaXGAFg3Cs48atKL+l1pxOWdThOfmNj1Hmo9L59/yryTx9S0rAHRv2ayewZudNtcXLpDUGwtRP1KsQcRe1//pmm4x1J8IfRnaPnGy91GEGZZsoKhd1z6VW6H2sws69WdpSxZnKE9mtSx09Z0O15c7XYDSKrlle7LtWoRO1Xpq7JCWzWMj03N+XhbACiPjrwhTNtJAx6sBeemz6Q90OZ4LXxXJg13Ia+vg+VYsNdLVts6I6hj6ig9fCvTPRnuCeU0n58FRPCWHVD8FOzI6yhsEJJljrFzFu36ggf3tEljL581KzqaF0A7qqzAjC5KU6uuvPQ4aGb8+Hp6KEgTx9ejy7SLEaENAy2BFGjhD3KLMJvg6NGK48KHwFSSwLktJq3Rv+Pxz/8CXG+igRxalScqWpB58RdkfiCfhjjtI+eXVV0jePC1nwZ9dHOyvt+Ns7J67TOEyGmm+49bynsc5fWCQePM4FgiPtPff58STJU2beQL5ez7S+vI3SzxG1y1pAKdhwg03O7NIPb3KQ1I95irOhncEsAeZvn7kvqFdoHocpVvoiF4OPJUmolzkOgFOUqS7ec6TMMtkRWJFmQz5eOp9NPyWqpH+vk8yXG2lECOwT4EmwUP423vn8Jh/ksLPqdcXhFFgGb2OFkbxXJSJ0Q5CCuVhVGjwpNUal4RGbfvbv/2wTSQM1hoLh3kcZxMiP+cRxU+Ki7ptWk1i5MXs0LNQTm1w92VxQBO9MMM6WYMTwRbbSsv3PYvmnwCyKE1h4DKwdSF3yWhgJM9GJJXvTPFsBUdfYOyNyXdXjW2bveRETeJYsrfWbUolusonwKy7UuisbseLjNfoSZAYm9SxLFd3Rd8TSh4MG46s52DFYIJ0JhU3E6zss8VJxTqPJLaWnlGKSQaI6aNrz5ODMHsc1dTylBmZ9Ha/IiZVxV1t7uKz0xvmTFI7/Gfh4STDFKuMLUbA8lGjWEixWoDzkaGT5LeHzisaq6vloWQ8zwy/PEY49GoxxmhJIp7DWvweSSQ6RJWciS1VgkK97Z3YkTLvPl9RgEWhBhykEBLy/DbHMz6G3/jdQBg9777ffb24ykBy8DwiixcUnw4a0yujcDXmgMFE5FyWCtFUOS6B/r/fY1SBdq0+vUUF4b3n6SZ/lUzEGoUreDiB6uatDVJbqYJFourR84es0zyyVlYvXk2TNciqF4+6TXP90OTnZOgxUGbBT1d4IltasG3sO8nxy2iwuh4zqc5huma3UbrvUt9wWrzd4hrmG5nHtwlqaY5hWIWBZNYf8rvN6nJarqOR0cyvXdBvXuPZW8a+NK2G/+HXaqGu5BWBCG3iJbpCSisWZVroBhPOuqe+XEXCtjzXFcrPzTM0TWOu+/xnqqVbpi4JLqCjF9HepXeF1Ybx68Xh2OGxinOSwOoublV8B/YNuvm93ycROVb7nwi2gOV3DSgaL84Hutg1qdd4ATWmGgtbxbzjHxLv89Qox2hKGCGSv1M2oMHpb5cnRB4og/zJYL/1TP1WvcxLW+vw6RtYQP7mJ4ddPgqEUyCNLY6kMLr5HtSC+B39pdcbdJNRb6IxDl4V+Urj6WiLwMv+JFdC6tiT8c/zq1FzWt9wPYiP7RVe3jgfFkp3qGqyvz8/MsYcZui+YiHGNiA7LZ5zjDZmPROrv7aqwX3S7Ie6WtJMxhuKQPaE6YXw3iTtCDtX+XTpN8WZKkm+Ochwc70Pyc68BUXtJf7SWnfXvLI5FPPjUkET7sXFEwAbBjZTGi6M6bG+Izy+gV1hh3R+Uigz9BRoJdeZGOS/iBoHL7sC4H8L9HuD42uNxV0N4EbFQqDovtVkHlwri+Y3CoDfqTgaVA8f0GpckxjaW4yDGVH6tO4tRWRTIbkRppQDQSq8M1cg86UgxTINafOC25Hy6D8CqdwXluKM1bab6mxBg+BXNxuVbYgoVjejFFseeWknj+p1o8Gvaf7hyOsiRafI+HHzZvZ5zC4U37sHH0I5q24daW",
  "nI9xXzDcgbKzH/wY0XJtsbGLJzUCsbejU197F7CZxraSpD8Mh18T9g68wsChYBXuJvuBhTaLCuxa7/SXFsk0v0zusQSNFaqr0FioYSEay7WtRVthvRwteiwWedonVybvCmGL4PGMrAzBnYT51W+GhD7BU4Lie7KxAZJ1YqUbwDcIQF2Rv6foxWfMi0m/Y6dUxtNmicWcN5kd9yi8i7SXJkiVjiw6nKRwAc6X82M42BVM9qr8jWhSIIIT8FHZEuqILo0V8nkNt8A1+3yeiRiyv5L8c9ioMNsrifyhjp2FIpL3zn5kiH+T2NtKbtsZKr8KtAB8eY3gM0ZwWAUgc6AQoOkRWkkw4uh8wBoLlBkWLAxR1t2LiizUPQvzSc9/TclLLarGPEDP/1M0K1PUxpZw59MMy1qmMZ3LJ3BnaPWKXseh40F0hmAMoq6LusVyilwZ3imonIi6QMdHi5ScLsxD5XVET87Cso8uxeJ89P7kffH7Oef5hb968L/Oyd/en55uBu9Pt9OAtoS4Vd7cJJWbK5z1t0GquorKm+kSeOZpdHEzT+AgzpfR7Ga+BJ5ZxJQS1XvbKZad3Yxg0peLG2R9yySa6iIDnxvze6okLFdK7UROO/LN9na4OvDtXMRXHlTo4a9eDh66GodlfLDjpROlFPgKtt33VFLnrJ7xUaAuNtaOVO2nLx/hpsWSunZThdFcfe4xVHhBnTUfvJvi/YvpGOiCBEqdkFuJLOjBDmmG4eaIunA6YIvipuG/LC0be94EazTmWofa6q/zVlJFLzD7ZbPHku5UzW1JjbtpLryOWt6gzQuJV8let1fsTpbK8jVX4+WxF0yqRbJuNecla/QXwKuh8xOFKqnIUPb+mSQjlm6f0URrhO6uLYc9DH5jdTB7qDTfJqTzBSqDjoOwWWA/JF29GvSL90RDeg1VSqL3VEmJ7zw7kXVHOTpdnf7ubNMtYUF2vNdlib78/v3p+9lgOw0pOx8yS5X765e6F3qbk3jUt3zK++RTjsb1Qd0tvdfoqi7O9pf9o0txVq96u8tdJ5qI6jx9jos6kOGU3dRjSbRLDvNWH8RhHqgZ/9FLTnZOKVoNyG7C17RVvMQkJ5hPoOgT9JfbyuAz3clPeyfrXcr9TYbVOT0Ns37Bg+icXKJf+SWFUylX/GBg/qbEB9jXvN+5DKd1v+wz5Zcd97+8vlxtTOE/U7i70CsbpMLf0GefATt00J2D7Aw7s9GT3wYTqjn0a3hiuHoRNq8eo8ZdPdiRbAGos7q04tAs76RLCU6EL6plpnWtB6fB7qVBBGykuNS9WxexphFbbg1GkLDKE1istoiBSztiAJc+q0UMTO8QMXB73AAI7U25mpaD5S3RBPHdogni1mgCOm22kS/v0HKEl1bkQKDoFC6wci2XX1iZJKb+JVa+1MHR5Kfn/rTOrjq5PY45MEniKmEJGYG+clklEgLtnQeH8/YohcumKAU81URppv1L9q9XRHIIolJn2EUd0vksSYSCMl3c2Bh2zxf5co4XTUzYrs6XPyPO4fK/QZwDIauJBRxJnIMdpoIdQvIsTxbsgEv+KgzFGqdUc8KZGgvlrs7e61aAhB0agcbADAaezs672kVoavTe7UDnQpJf4LGf6lQX1Z7Y6Jr3DrC4VAEWJ7QnTnuX/5AQi0sdYnEZXM+dEItL7Wnwpuhfr8LXhUoK8QDE4TfFSQR3aof+2wcBtJiOQP6kuIbtIp879t9q7rwgfEsZm5ytCZUOdiQ9Ck2cufgQJJLz1i2QeiA0Olsib0mtomuY9CrWo1tSrFifc9KstO5gEgXh/CESeyRI7FYzQCZ2d3aUy9okn5J/BmNDud5qbH9uF0Oc4BWcdxbBnMsc1h6jRScftigPWHfCOYuYwE4+nFpZLWniTwOL5EYEzKzdEPB939/1YQt0zOPJB5GpMQPdxoakY9nYiLpp8YI1NklMP9f7BL0FYTwgj6f78+ZV9vXLShxNxUOK/xLdXmrDWpQM440j",
  "9cMUKDVs7fQO7i2NHBE302S/PDDg5A+RGXU+Cg+cC2PXRMLxZYHTD6Oj3gPj9GCGBjf293FYZM9OEuf7lQCh9bgZctq2vRfoqU57hxTT7RzX/RCcYbRwZHA3cerpAsl+zavyfm1hQAyZ6iqNWfzLl9ewzWY6SojA4NTcEZNVSftcVHOsxXS01Z1rUoPRTVK4NIy8NtDcC8SCdUXKF7ewfXG9NQmYdG6qbjx8x1WUY0mO9KWws5tZ/hnyuWoqeSyLw4yR5rrhMtRjKAAFeYwDZiIkKcI6KI58vhDXdEakk8fJSCH9myZtpA6a/VE0+wsaMjCVORZ5u8jnAx/eo9fCMEOMze1Gp2b7kUBdxGZW5RaPgejm80yJjpjeLgamFc3VdwDVrvlAn1TaG/gG3AB9mvVr5q5Dz0ffZmBqzVcZjHZHXKDNCyp4Wo08l4bEz9oF6rYGyRzBxsYDmeb1TsTYzwpeqTTIiqN2jwOeJAoC05M0B64COCdGhjfOBgxtr5wLKviLatEHbpgi70GE067uoKbYEieCrIHhFEhpj7Do1c6Q1FQa5G673YGbFEzQmkVHGIlJ+Dg+8UdnK0uYsjNNEFFiWILWgGgoLe10Dcmwa3B+CiAh/cK+h5Hc9ZF42omS8Rw2f4+lniouW9Y3xO+khiMOb4LTQwR/43PYf7Dj5rhWjJ7TsQVwfWxNbjE6xMX3cS/r4n9CTAmJf8uxZ/S4QuNS4M8/ozAmZejvECVPaCJC6wVd82x0PmtlcYgBXPmnXldzlmdminIQBZ1b8m6NuS3EINGXiZe7rJIFBagH1X9gxmfP7W5jwAtb082xaFjbu8Acqsvs1uUOY+RE6KhRnFzjeiNjD51Zt745ry8bkmIRsBGYD6grvJS/BFLjnXVYOfnFxILS0Gssk7lETI1lfaZERLmM+98mh98mfcUKIqcEPNX1ZSx/hckAbqmNjS9Ttv1YuT/PUek5yfSMJW2qrvNlGic11k5Lz7fjku0+fYSA7ajcWrLfHf7ldV4mwLrAwnhIpQSTTPiWkxPfgTRDiLAOMTqCtIdwiQhni6Kxylg2POoxM6QyomhcHCU0M0YTJYoiyxlF0HAVAZDsei9BjiCJVLViuc2L7x58E+6RtERAAgUOD9J7QPzNhmcnEpbo70m0KJcc3j1ExTQq67XnY5egNNZnWMOMftwdSWGGic4aM7HhLDyrZqx0EjbxI5M2SXQFdI7s5l2OmMGInSwwoSSDIf/J2XmxnJ2H3tuoGEWSBsZTjwVpLdSx7IwSF+pTEJKZk+d3m1zQutjpgnIpc8IEAWtD7DZ25eRJpW5bU2hly7MVqjCBGC5hq1iPo08coj8kTEdpr1rqpQBt47waRY2rjoE6dT0ITpfWmQRdB5vF27xNH951tpEK2kATt5yArtd5Fw29d7n3MsdJUVHZgkTJNusYtvl8WXQDa35aURWsaAyzC1rDE466JoyoPbIEJrTDgW5ZDlQjkB3gRK3Boww3Rfp3+AK66nK4EoxJfX99ZPeRvfro9K8s88/Y0+dY++cq87w1taFlhGeMRNG6AXs8Gy2NxW2ez7dA2sI57ln+9LwpeQIoKxMQxWGe0ca+QMhP4g/pwEfoEux4ApOnUtc7bnEgbnMbrgz32QeM2+JMEzDcV9DadGmi9JMFjG2UDuDETzgvlF1BaFa5hDPuMUYtDMXdfdNk9olnbnvK4MtusgpZKjivU2CW0bf6mWra6itZgSqGSujua8uSqdfbtogPBTBOvXQM3tWXFeM2vCbEbqEYYi+Ek2+lzyI7csh5s3gYjn25sr0OOJcsYxx4372FuUNQyjJHR7dnyt0MJiT6QBjVDB1CWylkDPQPySwtcLvIrC3yMRp2hRhZH6slOlEgx6H/Ispyk91kW+U2marC9Swnh9UVTWcfyEGeh9yQTcVdvG/28VzNs/Tv1s3LD3gFmHod50VKCNdALSVt9DwvUNscovYPyTkcAhTI4EpJJ3LuqC7cJjHsH+gn",
  "TBecniK0uxx0DZhUGc5OgWOrqFKJT9kqyqQSGDEjq9Lmru30TpqJcqWBAFwvcgZgrFqKGpytm5G+7oA2ldzNPpTUgGtfFszZAXN8XfbLm5uzL7aZ4qMf1Iqy9nF61A2TOOo/hGsWFv10QCaJm5skzMjim/xG1l7V1BjWeDZKFGJbWnzLD6jxZEkRHrr550DyXkfznJCU1cu7WI+LU7QCZ8pwPEfz4pwyygxmvYzNxG4sfJvt92D3Fpa3hQmxrbpFg0G31Siayc6fh5dNRtGDXRTV5rZZFAeW18yil/cCUjvYrRlELXPlwa4bhTyH2VwHgIaxZCu0rs8tE+bBrpjaDSSIGDHh29A6qn3zZltjbL1U20ApweeNez5O6ikVPvtoTH4hzD+0kc7Rfb/j//wzpWYOZaCqUxuTX/pnQRhXAwth02+h/BMfkORHcU0/XIKIB2SsH1vi6F/SztwyWMVVgxWeniz7dF1pAo1OKyeeb9knNMZi4jqjzNHOOm+zs85rdtb4P2ZnTT/Hzoon7je2sxb3M7He36q6vK9VdfnZVlUiSA1WVXiOTgaptqsmp730njZVbsO1qvKzql01DSw4ugs3eXt3moIkzr6h1ytjSmgisPPzg73bsM53n6xMhvC3wGKcL5Ljf3ndngMr6uaTlpxW/AoE4ovlEIRVeAl/z0EILfzGHFdS4+zreQV/C/ioTwSOihEHJSYAFSQ3VF4A3ScZKDR54UILLytkfAYRsBhlDPlFVIyDhICGUGuctIOj7iUmTGd3W2MrgbkuVt600JwxPkJrCBtgkPhSejlLT+1VhqLODaVF+ACbEDj2kpCUWFCYJN6LLF/G4yxaJN6rP2spaRTFRPQOvVSnHldiTLJAVMb6p52cTwQ2VrsEn4hnlb2w8y2iR1ULdsJWgd2dnd6jHbZiN2cpaxuzbuKM1XLeG9y5MBqC6IOxolzlCbg3pmdKuqN8niYxorVQoeCsd9ZYSWugVHhdz2uojtIRSYZnZEmP00X5aXDGq4npiZ/tCGuh30q9qeR30vAhS9S/CNGYqyDCW4J1JfERCZ2lOhI92W9wteQLgVcfLo7+IrubN4ceHUhWlKXY3SIdtTdgP79IEBiI9nQshzj0xukiucKFAN6u9B4d7O+xVuiYAiy9r/HyPnr57N2z58+Ov/kZbu2vt+mRCl5vQkO0XeTgzCKOJS/uwzumP2A45jkSJaZgiX/0Opp9WJYo3U15ld1rSH1KLd3D23B3uHnY98DqC+QOL53eDuUSBLTKZXenRtFHQgVZ78Al8y6Bwwvjn1iddji8qsAxQTWxcYx13GAH5Lc6EMdV5MZqzrE3Nw9ORFIINZtvRYKRy3g7qDPFhrA3IpWssGYWGql4cdZBnbVXBaM0fQPSETJ+6IGGMS5dynzy6SpfTA4OQOKSvOFMd97hJO6h/wIKdt1ojslhXqBfRiexHdvSZsc2YF/v0GHYKFQZRLskjEC000jBGls7dTEk/gIPavhgYxWEg54dUR/uWNO/sg+XDfbqGCRpzKcBHOz3ZTIFAW/0MzKNUYGQqgj407/2/3Xrz/Bo61nh90qd10Tjr3Bnxwn2y9+O5qgT8sNrmN0Y5hUkvaLnFyAtbuWLlIRYFIyBoPWiFSOCmFifg51dxc+/S/XeUpOZdD8U+ayj/KHzSVBeoMkeWfZvkA4hppbQoz9EmApkilweRrHhfuqnoZ78gtj7jY0LYL7zxSflKn5cIlQF5YrCNKewYq43kTOD+Cprmr9Z8rGU2XPKcJBYpVjYcffwzY0rJPURJxr3xK1dLQO9NM8RRPL7HP75O/6TLeCfOf7zV/wHo7PCV/gXsHYhpf4VC4cvvkyYkv7Lrn7cLy0waoFTmkWXkqTuPEIdoX/6MDicbWyUXVwrZHuVvIDIOl0KnPLDGQxkdnsmHPtW55oUZ++2bFAqVpUAUDkkwG3+1Cq9D/O8dFlKfLIFDFmuRdz5EV9yFujKvBmZcNs/epEPWRtrkAfP",
  "VqvW0E9cXBXB+G0Q4mFdBbC3f/f/A/jd7j7lMgwA"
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
      version: "MCFITUR-8",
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
