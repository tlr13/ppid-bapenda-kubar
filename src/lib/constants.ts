export const AGENCY_INFO = {
  shortName: "PPID Bapenda Kubar",
  fullName:
    "Pejabat Pengelola Informasi dan Dokumentasi (PPID) Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat",
  agencyName: "Badan Pendapatan Daerah Kabupaten Kutai Barat",
  governmentName: "Pemerintah Kabupaten Kutai Barat",
  tagline: "Informasi Publik, Hak Anda, Prioritas Kami.",
  motto: "Kutai Barat yang Semakin Sejahtera, Aman, Adil, Merata dan Beradat",
  emblemMotto: "Tanaa Purai Ngeriman",
  address:
    "Jalan Komplek Perkantoran Pemerintah Kabupaten Kutai Barat, Sendawar",
  postalCode: "75776",
  province: "Kalimantan Timur",
  email: "bapenda@kutaibaratkab.go.id",
  phone: "+6281350773952",
  phoneDisplay: "0813-5077-3952",
  serviceHours: {
    monThu: "Senin – Kamis: 08.00 – 16.00 WITA",
    breakTime: "Jam Istirahat: 12.00 – 13.00 WITA",
    friday: "Jumat: 08.00 – 11.30 WITA",
    closed: "Sabtu, Minggu & Hari Libur Nasional: Tutup",
  },
  social: {
    instagram: "https://www.instagram.com/bapendakutaibarat/",
    instagramHandle: "@bapendakutaibarat",
    facebook: "https://www.facebook.com/",
    facebookName: "Bapenda Kutai Barat",
    website: "https://bapenda.kutaibaratkab.go.id/",
    ppidUtama: "https://ppid.kutaibaratkab.go.id/",
    spanLapor: "https://www.lapor.go.id/",
    satuData: "https://satudata.kutaibaratkab.go.id/",
    ePelayanan: "https://bapenda.kutaibaratkab.go.id/web/post-sub/e-pelayanan-bapenda",
    apSempekat: "https://bapenda.kutaibaratkab.go.id/web/post-sub/ap-sempekat-bapenda",
  },
  decrees: {
    permendagriPpid: "Permendagri Nomor 2 Tahun 2026 (Berlaku 2 Februari 2026, mencabut Permendagri 3/2017)",
    skPpidNo: "800.1.1.3/494/BAPENDA/V/2026",
    skPpidDate: "04 Mei 2026",
    skBupatiNo: "800.05.067/K.361/2026",
    perbupPpid: "Peraturan Bupati Kutai Barat Nomor 14 Tahun 2015",
    perbupSotk: "Peraturan Bupati Kutai Barat Nomor 31 Tahun 2021",
    perbupTnd: "Peraturan Bupati Kutai Barat Nomor 3 Tahun 2024",
    dikDecreeNo: "500.12.1/643/Diskominfo-UMUM/VI/2026",
    dikBaNo: "500.12.1/722/Diskominfo-UM/VI/2026",
    dikDate: "25 Juni 2026",
    dipDate: "18 Mei 2026",
  },
  leadership: {
    pembinaDaerah: {
      role: "Pembina (Kepala Daerah — Permendagri 2/2026)",
      title: "Bupati Kabupaten Kutai Barat",
      name: "Bupati Kutai Barat",
    },
    atasanPpidDaerah: {
      role: "Atasan PPID Kabupaten (Permendagri 2/2026)",
      title: "Sekretaris Daerah Kabupaten Kutai Barat",
      name: "Sekretaris Daerah Kab. Kutai Barat",
    },
    pembina: {
      role: "PPID Kabupaten Kutai Barat (Koordinator / Pembina SK 494/2026)",
      title: "Kepala Dinas Komunikasi dan Informatika Kab. Kutai Barat",
      name: "Yuli Permata Mora, S.E., M.Si",
      nip: "19720726 200003 2 006",
    },
    pengarah: {
      role: "Penanggung Jawab Perangkat Daerah (Permendagri 2/2026) / Pengarah SK 494/2026",
      title: "Plt. Kepala Badan Pendapatan Daerah Kab. Kutai Barat",
      name: "Iwan, SE., M.Si",
      rank: "Pembina (IV/a)",
      nip: "19771218 200902 1 001",
      bio: "Menjabat sebagai Plt. Kepala Badan Pendapatan Daerah Kabupaten Kutai Barat sejak 12 Januari 2026. Berdasarkan Permendagri No. 2 Tahun 2026, Kepala Perangkat Daerah berkedudukan sebagai Penanggung Jawab pengelolaan informasi publik pada perangkat daerah.",
    },
    ppidPelaksana: {
      role: "PPID Pelaksana Perangkat Daerah (Permendagri 2/2026)",
      title: "Sekretaris Badan Pendapatan Daerah Kab. Kutai Barat",
      name: "Novelistina, S.Kom., M.Si",
      rank: "Pembina (IV/a)",
      nip: "19791114 201001 2 017",
    },
  },
  chatbotName: "Tanya PPID Bapenda",
} as const;

export const PERMENDAGRI_2026_HIERARCHY = [
  {
    level: 1,
    role: "Pembina",
    incumbent: "Bupati Kutai Barat (Kepala Daerah)",
    duty: "Menetapkan kebijakan umum dan Rencana Layanan Informasi Publik Pemerintah Daerah serta membina pelaksanaan keterbukaan informasi.",
  },
  {
    level: 2,
    role: "Atasan PPID",
    incumbent: "Sekretaris Daerah Kab. Kutai Barat",
    duty: "Atasan langsung PPID Pemda; memberikan tanggapan atas keberatan (maks. 30 HK), membentuk Tim Pertimbangan, serta mengoordinasikan FKPPID.",
  },
  {
    level: 3,
    role: "PPID (Tingkat Pemda) & Tim Pertimbangan",
    incumbent: "Kepala Diskominfo Kab. Kutai Barat (Yuli Permata Mora, S.E., M.Si)",
    duty: "Mengoordinasikan konsolidasi DIP, Pengujian Konsekuensi bersama Tim Pertimbangan, fasilitasi sengketa KI, dan pemantauan evaluasi tahunan.",
  },
  {
    level: 4,
    role: "Penanggung Jawab (Perangkat Daerah)",
    incumbent: "Plt. Kepala Bapenda Kab. Kutai Barat (Iwan, SE., M.Si)",
    duty: "Memimpin dan mengawasi pengelolaan informasi publik di Bapenda, menyetujui usulan DIP/DIK, serta menjamin ketersediaan sarana pelayanan.",
  },
  {
    level: 5,
    role: "PPID Pelaksana (Perangkat Daerah)",
    incumbent: "Sekretaris Bapenda Kab. Kutai Barat (Novelistina, S.Kom., M.Si)",
    duty: "Menjalankan operasional harian PPID Bapenda, meneruskan permohonan ke PPID Pemda (maks. 3 HK) & keberatan (maks. 1 HK), serta menyusun laporan tahunan.",
  },
  {
    level: 6,
    role: "Petugas Pelayanan Informasi Publik",
    incumbent: "4 Bidang Tim Pendukung & Sekretariat PLID Bapenda (SK 494/2026)",
    duty: "Mengadministrasikan register permohonan/keberatan, melayani Desk PPID (termasuk pendampingan penyandang disabilitas), dan memutakhirkan portal.",
  },
] as const;

export const RENCANA_LAYANAN_2026 = {
  title: "Rencana Layanan Informasi Publik Bapenda Kabupaten Kutai Barat Tahun 2026",
  legalBasis: "BAB IV Pasal 44–46 Permendagri Nomor 2 Tahun 2026",
  pillars: [
    {
      code: "A",
      title: "Kebijakan Layanan Informasi Publik",
      detail:
        "Penyelarasan 10 SOP Format Terbaru 2026, Maklumat Pelayanan 6 Unsur (Pasal 43), pemutakhiran DIP min. 6 bulan sekali, dan harmonisasi 7 DIK Final hasil Uji Konsekuensi.",
    },
    {
      code: "B",
      title: "Penyediaan Sumber Daya Manusia (SDM)",
      detail:
        "Penetapan Tim PPID Pelaksana melalui SK No. 800.1.1.3/494/BAPENDA/V/2026 (4 bidang + Sekretariat PLID), peningkatan kapasitas petugas layanan, serta partisipasi aktif dalam Forum Koordinasi PPID (FKPPID).",
    },
    {
      code: "C",
      title: "Sarana Layanan Elektronik & Nonelektronik",
      detail:
        "Elektronik: Portal PPID Bapenda, Open Data interoperabel (CSV/JSON), integrasi tautan Portal Satu Data, fitur aksesibilitas disabilitas/audio, dan asisten virtual. Nonelektronik: Desk Layanan PPID Bapenda ramah disabilitas (jalur landai, kursi prioritas, papan pengumuman).",
    },
    {
      code: "D",
      title: "Rencana Kerja, Evaluasi & Pendanaan (APBD)",
      detail:
        "Dukungan anggaran operasional layanan informasi publik pada DPA APBD Bapenda TA 2026, evaluasi mandiri 4 aspek minimal 1 kali setahun, Survei Kepuasan Masyarakat (SKM), dan penyampaian Laporan Tahunan sebelum 31 Maret.",
    },
  ],
} as const;

export const MONEV_4_ASPEK_PERMENDAGRI = [
  {
    no: 1,
    aspect: "Kebijakan Layanan Informasi Publik",
    legalRef: "Pasal 71 ayat (1) huruf a",
    indicator: "Tersedia 10 SOP 2026, Maklumat Pelayanan 6 unsur, Rencana Layanan, DIP mutakhir 6 bulanan, & 7 DIK Final teruji konsekuensi.",
    status: "TERPENUHI",
  },
  {
    no: 2,
    aspect: "Kelembagaan PPID",
    legalRef: "Pasal 71 ayat (1) huruf b",
    indicator: "SK Tim PPID Pelaksana 494/2026, pembagian peran Penanggung Jawab (Kepala Bapenda) – PPID Pelaksana (Sekretaris) – Petugas Layanan, serta koordinasi FKPPID.",
    status: "TERPENUHI",
  },
  {
    no: 3,
    aspect: "Pelaksanaan Pelayanan Informasi Publik",
    legalRef: "Pasal 71 ayat (1) huruf c",
    indicator: "Kepatuhan SLA (penerusan 3 HK/1 HK, cek 3 HK, jawaban 10+7 HK, keberatan 30 HK), Register 17 & 10 unsur, Pertanyaan Umum (FAQ), Open Data, dan aksesibilitas disabilitas.",
    status: "TERPENUHI",
  },
  {
    no: 4,
    aspect: "Kepuasan Masyarakat (SKM / IKM)",
    legalRef: "Pasal 71 ayat (1) huruf d",
    indicator: "Pengukuran Indeks Kepuasan Masyarakat secara berkala (minimal 1 kali setahun) melalui formulir SKM daring 6 unsur penilaian di Portal PPID.",
    status: "BERJALAN",
  },
] as const;

export const FAQ_CATEGORIES: Record<string, string> = {
  LAYANAN_PPID: "Layanan & Permohonan",
  DIP_DIK: "DIP & Informasi Dikecualikan",
  PAJAK_DAERAH: "Pajak & Retribusi Daerah",
  KEBERATAN_SENGKETA: "Keberatan & Sengketa KI",
  DISABILITAS: "Layanan Ramah Disabilitas",
};

export const DIP_CATEGORIES = {
  BERKALA: {
    code: "BERKALA",
    slug: "berkala",
    label: "Informasi Berkala",
    shortLabel: "Berkala",
    description:
      "Informasi yang wajib disediakan dan diumumkan secara berkala sekurang-kurangnya setiap 6 (enam) bulan sekali sesuai Pasal 7 Permendagri No. 2/2026, Pasal 18 PerKI No. 1/2021 & Pasal 17 Perbup No. 14/2015.",
    examples:
      "Profil Bapenda, Visi-Misi & Renstra 2025–2029, Renja, LKjIP/LAKIP, Laporan Keuangan, Target & Realisasi PAD, SKM, PERKIN.",
  },
  SETIAP_SAAT: {
    code: "SETIAP_SAAT",
    slug: "setiap-saat",
    label: "Informasi Setiap Saat",
    shortLabel: "Setiap Saat",
    description:
      "Informasi yang wajib tersedia setiap saat bagi masyarakat sesuai Pasal 3 Permendagri No. 2/2026, Pasal 21 PerKI No. 1/2021 & Pasal 20 Perbup No. 14/2015.",
    examples:
      "Daftar Informasi Publik (DIP), Rencana Layanan, RKA & DPA Bapenda, Perda & Perbup Pajak/Retribusi Daerah, Prosedur PBB-P2 & BPHTB, 10 SOP PPID, Maklumat Pelayanan.",
  },
  SERTA_MERTA: {
    code: "SERTA_MERTA",
    slug: "serta-merta",
    label: "Informasi Serta Merta",
    shortLabel: "Serta Merta",
    description:
      "Informasi mendesak yang wajib diumumkan segera tanpa penundaan sesuai Pasal 8 Permendagri No. 2/2026 (maks. 2 jam sesuai SOP 08) terkait kebijakan darurat, insentif pajak, atau gangguan layanan.",
    examples:
      "Pengumuman Keringanan/Penghapusan Denda Pajak (Insentif), Pemberitahuan Jatuh Tempo PBB-P2, Pengumuman Gangguan Sistem Pajak Online.",
  },
  DIKECUALIKAN: {
    code: "DIKECUALIKAN",
    slug: "dikecualikan",
    label: "Informasi Dikecualikan",
    shortLabel: "Dikecualikan",
    description:
      "Informasi bersifat ketat dan terbatas yang tidak dapat diakses publik berdasarkan Uji Konsekuensi resmi sesuai Pasal 17 UU No. 14/2008, Pasal 38–40 Permendagri No. 2/2026 & Penetapan No. 500.12.1/643/Diskominfo-UMUM/VI/2026.",
    examples:
      "7 Informasi Dikecualikan Bapenda (Data omzet WP Badan, NJOP/NOP individu, dokumen pemeriksaan & sengketa pajak, SKP/LHP ASN, kredensial/source code SIMPAD & AP Sempekat).",
  },
} as const;

export const OBJECTION_REASONS = [
  {
    code: "A",
    label:
      "Penolakan atas permohonan informasi berdasarkan alasan pengecualian sebagaimana dimaksud dalam Pasal 17 UU No. 14 Tahun 2008",
  },
  {
    code: "B",
    label:
      "Tidak disediakannya informasi berkala sebagaimana dimaksud dalam Pasal 9 UU No. 14 Tahun 2008",
  },
  {
    code: "C",
    label: "Tidak ditanggapinya permintaan informasi publik",
  },
  {
    code: "D",
    label:
      "Permintaan informasi ditanggapi tidak sebagaimana yang diminta",
  },
  {
    code: "E",
    label: "Tidak dipenuhinya permintaan informasi publik",
  },
  {
    code: "F",
    label: "Pengenaan biaya yang tidak wajar",
  },
  {
    code: "G",
    label:
      "Penyampaian informasi yang melebihi waktu yang diatur dalam UU No. 14 Tahun 2008 & Pasal 18 Permendagri No. 2/2026 (10 hari kerja + perpanjangan 7 hari kerja)",
  },
] as const;

export const REQUEST_STATUS_LABELS: Record<
  string,
  { label: string; tone: "neutral" | "info" | "warning" | "success" | "danger" }
> = {
  DIAJUKAN: { label: "Diajukan (Teregistrasi)", tone: "info" },
  CEK_KELENGKAPAN: { label: "Pemeriksaan Kelengkapan (Maks. 3 HK)", tone: "info" },
  TIDAK_LENGKAP: { label: "Berkas Tidak Lengkap (Perbaikan Maks. 3 HK)", tone: "warning" },
  TIDAK_DITINDAKLANJUTI: { label: "Tidak Ditindaklanjuti (Lewat Batas Perbaikan)", tone: "neutral" },
  DIDISPOSISI_BIDANG: { label: "Didisposisi ke Bidang Penguasai Data", tone: "info" },
  DIPERPANJANG: { label: "Diperpanjang Tertulis (+7 Hari Kerja)", tone: "warning" },
  DIKABULKAN_SEPENUHNYA: { label: "Dikabulkan Sepenuhnya", tone: "success" },
  DIKABULKAN_SEBAGIAN: { label: "Dikabulkan Sebagian (Penghitaman DIK)", tone: "success" },
  DITOLAK: { label: "Ditolak Tertulis", tone: "danger" },
  SELESAI: { label: "Selesai & Diserahkan", tone: "success" },
};

export const OBJECTION_STATUS_LABELS: Record<
  string,
  { label: string; tone: "neutral" | "info" | "warning" | "success" | "danger" }
> = {
  DIAJUKAN: { label: "Keberatan Teregistrasi", tone: "info" },
  VERIFIKASI_BERKAS: { label: "Verifikasi Berkas Keberatan", tone: "info" },
  TELAAHAN_STAF: { label: "Telaahan Staf & Kronologi (Maks. 10 HK)", tone: "info" },
  RAPAT_KOORDINASI: { label: "Rapat Koordinasi Atasan PPID (Maks. 10 HK)", tone: "warning" },
  DIKABULKAN_SEPENUHNYA: { label: "Keberatan Dikabulkan Sepenuhnya", tone: "success" },
  DIKABULKAN_SEBAGIAN: { label: "Keberatan Dikabulkan Sebagian", tone: "success" },
  DITOLAK: { label: "Keberatan Ditolak (Menguatkan PPID)", tone: "danger" },
  SELESAI: { label: "Tanggapan Tertulis Disampaikan", tone: "success" },
};

export const DISPUTE_STATUS_LABELS: Record<string, string> = {
  REGISTRASI_KI: "Registrasi Sengketa di KI Kaltim",
  MEDIASI: "Tahap Mediasi",
  AJUDIKASI_NONLITIGASI: "Ajudikasi Nonlitigasi (Maks. 100 HK)",
  PUTUSAN_KI: "Putusan Komisi Informasi",
  UPAYA_HUKUM_PTUN: "Upaya Hukum Keberatan ke PTUN (Maks. 14 HK)",
  INKRACHT_SELESAI: "Berkekuatan Hukum Tetap (Selesai)",
};

export const PPID_TEAM_SK_2026 = [
  {
    group: "Sekretariat PLID",
    coordinator: "Kasubbag Umum & Kepegawaian",
    duties:
      "Merencanakan, melaksanakan, mengoordinasikan, mengonsolidasikan, dan mengendalikan pengumpulan informasi, pendokumentasian, dan pelayanan informasi serta koordinasi FKPPID.",
    members: ["Rusmiati Toding, SP., MP"],
  },
  {
    group: "Bidang Pengolahan Data dan Klasifikasi Informasi",
    coordinator:
      "Kabid Perencanaan, Pengembangan dan Sistem Informasi Pendapatan Daerah",
    duties:
      "Mengolah dan memberi pelayanan konsultasi klasifikasi informasi dan dokumentasi, kompilasi DIP, interoperabilitas Satu Data, serta kajian awal Pengujian Konsekuensi DIK.",
    members: [
      "Yuni Astuti, SH., MH",
      "Yakin Masiku, ST., M.Si",
      "Victor Yosafat, S.Sos",
    ],
  },
  {
    group: "Bidang Pelayanan Informasi dan Dokumentasi (Petugas Pelayanan)",
    coordinator:
      "Kabid Pengelolaan Pendapatan Daerah Non PBB-P2 dan Non BPHTB",
    duties:
      "Menyimpan, mendokumentasikan, menyediakan, dan/atau memberikan pelayanan informasi kepada publik termasuk pelayanan ramah penyandang disabilitas dan pengelolaan Pertanyaan Umum (FAQ).",
    members: [
      "Margaretha, SE., M.Si",
      "Amelberga Hesti Susetyawati, SE., M.Si",
      "Vetronika Christina, SE., M.Si",
      "Hartisyah Riana Dewi, SE",
      "Fivolius Addi Setiawan, SE., M.Si",
      "Ludwina Kelly, S.Sos",
    ],
  },
  {
    group: "Bidang Pengaduan dan Fasilitasi Sengketa Informasi",
    coordinator: "Kabid Pengendalian dan Evaluasi Pendapatan Daerah",
    duties:
      "Menangani pengaduan, penerusan keberatan (maks. 1 HK), telaahan keberatan, musyawarah penyelesaian (Pasal 22 ayat 6), dan fasilitasi penyelesaian sengketa informasi publik di Komisi Informasi.",
    members: [
      "Vera Sancty Octavia, SE",
      "Renita, S.A.P",
      "Stephanus A., SE",
    ],
  },
] as const;

export const MAKLUMAT_6_UNSUR = {
  statement:
    "Dengan ini kami, Pejabat Pengelola Informasi dan Dokumentasi (PPID) Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat, menyatakan sanggup menyelenggarakan pelayanan informasi publik sesuai standar pelayanan yang telah ditetapkan secara cepat, tepat waktu, biaya ringan, cara sederhana, transparan, dan ramah penyandang disabilitas sesuai Permendagri Nomor 2 Tahun 2026 dan PerKI Nomor 1 Tahun 2021. Apabila tidak menepati janji ini, kami siap menerima sanksi sesuai peraturan perundang-undangan yang berlaku.",
  elements: [
    {
      no: 1,
      title: "Dasar Hukum",
      detail:
        "UU No. 14 Tahun 2008 (UU KIP), UU No. 25 Tahun 2009, PP No. 61 Tahun 2010, Permendagri Nomor 2 Tahun 2026 (mencabut Permendagri No. 3/2017), PerKI No. 1 Tahun 2021 (SLIP), Perbup Kutai Barat No. 14 Tahun 2015, Perbup No. 31 Tahun 2021, serta SK Kepala Bapenda No. 800.1.1.3/494/BAPENDA/V/2026.",
    },
    {
      no: 2,
      title: "Sistem, Mekanisme & Prosedur",
      detail:
        "Layanan informasi publik dapat diakses secara daring melalui Sistem Informasi Pengelolaan Layanan Informasi Publik (Portal PPID Bapenda), email resmi bapenda@kutaibaratkab.go.id, maupun datang langsung (termasuk pendampingan khusus bagi penyandang disabilitas) di Desk Layanan PPID Bapenda sesuai Permendagri No. 2/2026 dan 10 SOP 2026.",
    },
    {
      no: 3,
      title: "Jangka Waktu Penyelesaian (SLA)",
      detail:
        "Registrasi & tanda bukti Hari H; penerusan PPID Pelaksana ke PPID Pemda maks. 3 HK (keberatan maks. 1 HK); verifikasi kelengkapan maks. 3 HK; pemberitahuan tertulis maks. 10 HK sejak lengkap (perpanjangan tertulis 1 kali maks. +7 HK); tanggapan keberatan Atasan PPID maks. 30 HK.",
    },
    {
      no: 4,
      title: "Biaya / Tarif Layanan",
      detail:
        "Pelayanan informasi publik bersifat GRATIS (Rp 0) untuk akses dan salinan elektronik (softcopy). Apabila Pemohon meminta penggandaan cetak (hardcopy) atau pengiriman fisik, biaya riil penggandaan/pengiriman menjadi beban Pemohon sesuai standar biaya resmi.",
    },
    {
      no: 5,
      title: "Jaminan Pelayanan & Aksesibilitas",
      detail:
        "Menjamin keakuratan informasi, pelindungan data pribadi pemohon (UU PDP), keamanan 7 klasifikasi Informasi yang Dikecualikan, pemenuhan kaidah interoperabilitas Satu Data, serta aksesibilitas penyandang disabilitas (audio/TTS, visual kontras tinggi, pembesaran huruf, jalur & kursi prioritas).",
    },
    {
      no: 6,
      title: "Evaluasi Kinerja Pelaksana",
      detail:
        "Kinerja pengelolaan layanan informasi publik dipantau dan dievaluasi minimal 1 (satu) kali setahun pada 4 aspek (Kebijakan, Kelembagaan, Pelaksanaan Layanan, dan Kepuasan Masyarakat/SKM) sesuai Pasal 71 Permendagri No. 2/2026, pemutakhiran DIP setiap 6 bulan, serta Laporan Tahunan PPID paling lambat 31 Maret.",
    },
  ],
} as const;

export const SOP_CATALOG = [
  {
    code: "SOP-01",
    slug: "sop-01-pelayanan-permohonan-informasi-publik",
    title: "SOP Pelayanan Permohonan Informasi Publik",
    sla: "Cek 3 HK • Pemenuhan 10 HK (+7 HK)",
    summary:
      "Mengatur mekanisme permohonan tertulis (langsung/online/email) dan tidak tertulis/penyandang disabilitas, penerbitan nomor registrasi, Surat Keterangan Tidak Lengkap (Lampiran IX), disposisi bidang (5 HK), hingga Pemberitahuan Tertulis (Lampiran VII).",
    fileName: "01_SOP_Pelayanan_Permohonan_Informasi_Publik.pdf",
  },
  {
    code: "SOP-02",
    slug: "sop-02-penanganan-pengajuan-keberatan",
    title: "SOP Penanganan Pengajuan Keberatan Informasi Publik",
    sla: "Batas Ajuan 30 HK • Tanggapan Atasan PPID Maks. 30 HK",
    summary:
      "Mengatur pengajuan keberatan berdasarkan 7 alasan Pasal 35(1) UU KIP (Lampiran X), pencatatan Register Keberatan (9 unsur wajib), telaahan staf (10 HK), rapat koordinasi (10 HK), dan tanggapan tertulis Atasan PPID beserta lampiran SK DIK jika ditolak karena pengecualian.",
    fileName: "02_SOP_Penanganan_Pengajuan_Keberatan_Informasi_Publik.pdf",
  },
  {
    code: "SOP-03",
    slug: "sop-03-fasilitasi-penyelesaian-sengketa",
    title: "SOP Fasilitasi Penyelesaian Sengketa Informasi Publik",
    sla: "Ajuan KI 14 HK • Sidang KI Maks. 100 HK • PTUN 14 HK",
    summary:
      "Mengatur penyiapan Jawaban Termohon, penerbitan Surat Kuasa Khusus Atasan PPID, kehadiran pada Mediasi & Ajudikasi Nonlitigasi di Komisi Informasi Provinsi Kaltim, hingga pelaksanaan putusan berkekuatan hukum tetap dan pemutakhiran DIP.",
    fileName: "03_SOP_Fasilitasi_Penyelesaian_Sengketa_Informasi_Publik.pdf",
  },
  {
    code: "SOP-04",
    slug: "sop-04-penetapan-pemutakhiran-dip",
    title: "SOP Penetapan dan Pemutakhiran Daftar Informasi Publik (DIP)",
    sla: "Pemutakhiran Wajib Min. 6 Bulan Sekali",
    summary:
      "Mengatur inventarisasi informasi dari 5 bidang Bapenda dengan 7 unsur wajib DIP (Lampiran I PerKI 1/2021), klasifikasi Berkala/Serta Merta/Setiap Saat, pengesahan Penanggung Jawab (Kepala Bapenda), publikasi website, dan konsolidasi ke PPID Pemda (Diskominfo).",
    fileName: "04_SOP_Penetapan_dan_Pemutakhiran_Daftar_Informasi_Publik.pdf",
  },
  {
    code: "SOP-05",
    slug: "sop-05-pendokumentasian-informasi-publik",
    title: "SOP Pendokumentasian Informasi Publik",
    sla: "Kaidah Interoperabilitas Data & Backup Berkala",
    summary:
      "Mengatur penghimpunan dokumen DIP dalam bentuk digital (softcopy) dan cetak (hardcopy), verifikasi interoperabilitas data (format terbuka), pengindeksan katalog arsip, serta pencadangan data berkala.",
    fileName: "05_SOP_Pendokumentasian_Informasi_Publik.pdf",
  },
  {
    code: "SOP-06",
    slug: "sop-06-pengujian-konsekuensi",
    title: "SOP Pengujian Konsekuensi Informasi Publik",
    sla: "Uji Bersama Tim Independen • Evaluasi 30 HK Pra-Berakhir",
    summary:
      "Mengatur mekanisme pengujian konsekuensi secara saksama sebelum mengecualikan informasi, penghitaman sebagian (Pasal 50(3)), penandatanganan Berita Acara bersama unsur Pemerintah/Akademisi/Masyarakat, serta pengubahan status klasifikasi DIK.",
    fileName: "06_SOP_Pengujian_Konsekuensi_Informasi_Publik.pdf",
  },
  {
    code: "SOP-07",
    slug: "sop-07-pendokumentasian-informasi-dikecualikan",
    title: "SOP Pendokumentasian Informasi yang Dikecualikan (DIK)",
    sla: "Akses Terbatas Terenkripsi • Monitoring 6 Bulanan",
    summary:
      "Mengatur pelabelan rahasia, penghitaman/pengaburan dokumen dikecualikan sebagian, penyimpanan pada server/lemari berakses terbatas, pencatatan Log Akses DIK, dan publikasi ringkasan DIK tanpa membuka substansi rahasia.",
    fileName: "07_SOP_Pendokumentasian_Informasi_yang_Dikecualikan.pdf",
  },
  {
    code: "SOP-08",
    slug: "sop-08-pengumuman-informasi-publik",
    title: "SOP Pengumuman Informasi Publik",
    sla: "Berkala 6 Bulan • Serta Merta Tanpa Penundaan (Maks. 2 Jam)",
    summary:
      "Mengatur penyuntingan bahasa sederhana, pemenuhan aksesibilitas disabilitas (visual, audio/TTS, teks alternatif), penyebarluasan melalui website/papan pengumuman/media sosial/Satu Data, serta pendokumentasian bukti tayang.",
    fileName: "08_SOP_Pengumuman_Informasi_Publik.pdf",
  },
  {
    code: "SOP-09",
    slug: "sop-09-penyusunan-pengumuman-maklumat-pelayanan",
    title: "SOP Penyusunan dan Pengumuman Maklumat Pelayanan",
    sla: "6 Unsur Wajib PerKI 1/2021 • Evaluasi Tahunan",
    summary:
      "Mengatur penyusunan Maklumat Pelayanan memuat 6 unsur wajib Pasal 47(2) PerKI 1/2021 & Pasal 43 Permendagri 2/2026, produksi media fisik/digital ramah disabilitas, publikasi di ruang layanan & portal, serta evaluasi kinerja tahunan.",
    fileName: "09_SOP_Penyusunan_dan_Pengumuman_Maklumat_Pelayanan.pdf",
  },
  {
    code: "SOP-10",
    slug: "sop-10-penyusunan-laporan-layanan-informasi-publik",
    title: "SOP Penyusunan Laporan Layanan Informasi Publik",
    sla: "Terbit & Kirim ke KI Kaltim Paling Lambat 31 Maret",
    summary:
      "Mengatur rekapitulasi tahunan Register Permohonan, Keberatan, Sengketa, Sarpras, SDM, dan Anggaran PPID ke dalam 2 dokumen wajib (Ringkasan & Laporan Lengkap 6 unsur) serta Evaluasi 4 Aspek untuk dilaporkan ke PPID Pemda (Diskominfo) & KI Kaltim.",
    fileName: "10_SOP_Penyusunan_Laporan_Layanan_Informasi_Publik.pdf",
  },
] as const;

export const RELATED_LINKS = [
  {
    name: "Website Bapenda Kubar",
    category: "Instansi Induk",
    url: "https://bapenda.kutaibaratkab.go.id/",
    description: "Portal resmi Badan Pendapatan Daerah Kabupaten Kutai Barat",
  },
  {
    name: "PPID Kabupaten Kutai Barat",
    category: "PPID Pemda",
    url: "https://ppid.kutaibaratkab.go.id/",
    description: "Portal PPID Pemerintah Kabupaten Kutai Barat (Diskominfo — Permendagri 2/2026)",
  },
  {
    name: "E-Pelayanan Pajak",
    category: "Layanan Pajak",
    url: "https://bapenda.kutaibaratkab.go.id/web/post-sub/e-pelayanan-bapenda",
    description: "Layanan elektronik perpajakan daerah Bapenda Kutai Barat",
  },
  {
    name: "AP SEMPEKAT",
    category: "Layanan Pajak",
    url: "https://bapenda.kutaibaratkab.go.id/web/post-sub/ap-sempekat-bapenda",
    description: "Aplikasi Sistem Pembayaran & Pelaporan Pajak Daerah Online",
  },
  {
    name: "SP4N-LAPOR!",
    category: "Pengaduan",
    url: "https://www.lapor.go.id/",
    description: "Layanan Aspirasi dan Pengaduan Online Rakyat Nasional",
  },
  {
    name: "Portal Satu Data",
    category: "Satu Data (Pasal 6)",
    url: "https://satudata.kutaibaratkab.go.id/",
    description: "Portal Satu Data Indonesia / Satu Data Kutai Barat sesuai Pasal 6 ayat (3) huruf d Permendagri 2/2026",
  },
  {
    name: "Komisi Informasi Kaltim",
    category: "Pengawas KIP",
    url: "https://komisiinformasi.kaltimprov.go.id/",
    description: "Komisi Informasi Provinsi Kalimantan Timur (Monev & Sengketa)",
  },
  {
    name: "JDIH Kutai Barat",
    category: "Produk Hukum",
    url: "https://jdih.kutaibaratkab.go.id/",
    description: "Jaringan Dokumentasi dan Informasi Hukum Kabupaten Kutai Barat",
  },
] as const;

export const CHATBOT_KB = [
  {
    id: "permendagri-2026",
    topic: "Permendagri Nomor 2 Tahun 2026 & dasar hukum terbaru",
    keywords: [
      "permendagri",
      "2 tahun 2026",
      "2/2026",
      "3 tahun 2017",
      "dasar hukum",
      "aturan baru",
      "rencana layanan",
      "penanggung jawab",
      "fkppid",
      "faq",
      "pertanyaan umum",
    ],
    answer:
      "Portal PPID Pelaksana Bapenda Kutai Barat telah mengacu pada **Permendagri Nomor 2 Tahun 2026** (berlaku 2 Februari 2026, **mencabut Permendagri No. 3 Tahun 2017**):\n• Struktur Pemda berjenjang: Pembina (Bupati) → Atasan PPID (Sekda) → PPID Pemda (Diskominfo) & Tim Pertimbangan → **Penanggung Jawab** (Kepala Bapenda) → **PPID Pelaksana** (Sekretaris Bapenda) → Petugas Layanan.\n• Penerusan permohonan ke PPID Pemda maks. **3 HK** (Pasal 9 ayat 2) dan keberatan maks. **1 HK** (Pasal 23 ayat 3).\n• Dilengkapi **Pertanyaan Umum (FAQ)** resmi, syarat khusus **Karya Tulis Ilmiah/Penelitian** (Pasal 9 ayat 7), **Rencana Layanan** (Pasal 44–46), dan **Pemantauan & Evaluasi 4 Aspek** (Pasal 71).",
    ctaLabel: "Unduh Permendagri 2/2026 di Regulasi",
    ctaHref: "/regulasi",
  },
  {
    id: "permohonan",
    topic: "Cara mengajukan permohonan informasi (termasuk Penelitian)",
    keywords: [
      "cara",
      "ajukan",
      "permohonan",
      "minta",
      "informasi",
      "syarat",
      "formulir",
      "berapa hari",
      "lama",
      "biaya",
      "penelitian",
      "skripsi",
      "karya tulis",
      "mahasiswa",
    ],
    answer:
      "Untuk mengajukan Permohonan Informasi Publik (Pasal 9–18 **Permendagri No. 2/2026** & SOP-01):\n1. Periksa dulu **Informasi Berkala** & **Pertanyaan Umum (FAQ)** (Pasal 13 ayat 5).\n2. Isi **Form Permohonan Informasi** daring (isi NIK / No. Akta Kemenkumham; lampirkan **Surat Kuasa Khusus** jika dikuasakan, atau **Surat Pengantar PT / Izin Penelitian** jika untuk karya tulis ilmiah per Pasal 9 ayat 7).\n3. Nomor Registrasi terbit Hari H; penerusan ke PPID Pemda & cek kelengkapan maks. **3 hari kerja**; pemberitahuan tertulis maks. **10 hari kerja** sejak lengkap (perpanjangan 1 kali maks. **+7 HK**). Akses & salinan digital **GRATIS (Rp 0)**.",
    ctaLabel: "Isi Form Permohonan",
    ctaHref: "/layanan/permohonan",
  },
  {
    id: "cek-status",
    topic: "Cek status permohonan atau keberatan",
    keywords: [
      "cek",
      "status",
      "lacak",
      "tracking",
      "nomor",
      "registrasi",
      "tiket",
      "progres",
    ],
    answer:
      "Anda dapat memantau progres permohonan maupun keberatan secara real-time di halaman **Cek Status Tiket** menggunakan **Nomor Registrasi** (contoh: `PPID-BAPENDA/2026/0001` atau `KBR-BAPENDA/2026/0001`) beserta **4 digit terakhir NIK/Identitas atau alamat email** Anda untuk menjaga kerahasiaan data pribadi.",
    ctaLabel: "Buka Halaman Cek Status",
    ctaHref: "/layanan/cek-status",
  },
  {
    id: "keberatan",
    topic: "Cara & alasan pengajuan keberatan",
    keywords: [
      "keberatan",
      "tolak",
      "ditolak",
      "sengketa",
      "komisi informasi",
      "alasan",
      "tidak puas",
      "banding",
    ],
    answer:
      "Pemohon berhak mengajukan **Keberatan** paling lambat **30 hari kerja** berdasarkan **7 alasan Pasal 22 ayat (1) Permendagri No. 2/2026 & Pasal 35(1) UU KIP** (alasan B–G dapat diselesaikan secara musyawarah per Pasal 22 ayat 6). PPID Pelaksana meneruskan keberatan ke PPID/Atasan PPID paling lambat **1 hari kerja** (Pasal 23 ayat 3), dan Atasan PPID memberi tanggapan tertulis maks. **30 hari kerja** (Pasal 30). Jika masih tidak puas, Pemohon dapat mengajukan sengketa ke **Komisi Informasi Provinsi Kaltim** dalam **14 hari kerja**.",
    ctaLabel: "Ajukan Keberatan",
    ctaHref: "/layanan/keberatan",
  },
  {
    id: "dip-dik",
    topic: "Daftar Informasi Publik (DIP) & 7 DIK Bapenda",
    keywords: [
      "dip",
      "dik",
      "berkala",
      "setiap saat",
      "serta merta",
      "dikecualikan",
      "rahasia",
      "uji konsekuensi",
      "jenis informasi",
    ],
    answer:
      "Informasi Publik Bapenda Kutai Barat terbagi menjadi 4 klasifikasi (Pasal 3–4 Permendagri No. 2/2026):\n• **Berkala** (6 bulanan): Profil, Renstra 2025–2029, Renja, LKjIP, Laporan Keuangan, Target & Realisasi PAD, SKM.\n• **Setiap Saat**: DIP, Rencana Layanan, RKA/DPA, Perda & Perbup Pajak Daerah, Alur PBB-P2 & BPHTB, 10 SOP PPID.\n• **Serta Merta**: Pengumuman Keringanan/Penghapusan Denda Pajak & Jatuh Tempo PBB-P2.\n• **Dikecualikan (7 item sah sesuai Penetapan No. 500.12.1/643/Diskominfo-UMUM/VI/2026)**: Data omzet/keuangan Wajib Pajak Badan, data NJOP/NOP PBB individu, dokumen pemeriksaan & sengketa pajak, SKP/LHP ASN, serta source code/kredensial SIMPAD & AP Sempekat.",
    ctaLabel: "Jelajahi Katalog DIP & DIK",
    ctaHref: "/informasi-publik",
  },
  {
    id: "pajak",
    topic: "Peraturan & layanan Pajak Daerah (PBB-P2, BPHTB, AP SEMPEKAT)",
    keywords: [
      "pajak",
      "pbb",
      "bphtb",
      "reklame",
      "retribusi",
      "sempekat",
      "perda",
      "perbup",
      "denda",
      "insentif",
      "pad",
    ],
    answer:
      "Pengelolaan pajak & retribusi daerah di Kabupaten Kutai Barat mengacu pada **Perda No. 1 Tahun 2024 jo. Perda No. 3 Tahun 2025** serta Perbup pelaksanaannya (Perbup No. 7/2025 PBB-P2 & BPHTB, Perbup No. 6/2025 Reklame, Perbup No. 1/2025 Pembebasan BPHTB MBR, Perbup No. 34 & 35/2024, Perbup No. 4/2020 Sistem Online). Untuk layanan daring wajib pajak, Anda dapat mengakses **E-Pelayanan** & **AP SEMPEKAT** melalui menu **Regulasi & Layanan Pajak**.",
    ctaLabel: "Lihat Regulasi & Layanan Pajak",
    ctaHref: "/regulasi",
  },
  {
    id: "kontak",
    topic: "Kontak, alamat & jam layanan PPID Bapenda",
    keywords: [
      "kontak",
      "alamat",
      "jam",
      "buka",
      "operasional",
      "telepon",
      "wa",
      "whatsapp",
      "email",
      "lokasi",
      "kantor",
      "disabilitas",
    ],
    answer:
      "**Sekretariat PPID Pelaksana Bapenda Kabupaten Kutai Barat**\n• Alamat: Jl. Komplek Perkantoran Pemerintah Kabupaten Kutai Barat, Sendawar 75776\n• Jam Layanan: Senin–Kamis 08.00–16.00 WITA (Istirahat 12.00–13.00), Jumat 08.00–11.30 WITA\n• Email: bapenda@kutaibaratkab.go.id\n• Telepon/WA: 0813-5077-3952\n• Tersedia fasilitas **ramah penyandang disabilitas** (Pasal 42 Permendagri 2/2026: jalur landai, kursi prioritas, audio/TTS, pendampingan petugas) dan kanal **SP4N-LAPOR!**.",
    ctaLabel: "Lihat Profil & Kontak",
    ctaHref: "/profil",
  },
] as const;

export function answerChatbotQuery(query: string) {
  const normalized = query.toLowerCase().trim();
  let best: (typeof CHATBOT_KB)[number] = CHATBOT_KB[0];
  let bestScore = 0;

  for (const item of CHATBOT_KB) {
    let score = 0;
    for (const kw of item.keywords) {
      if (normalized.includes(kw)) score += kw.length > 5 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (bestScore === 0) {
    return {
      answer:
        "Maaf, saya belum menemukan jawaban spesifik atas pertanyaan tersebut. Anda dapat mengecek halaman **Pertanyaan Umum (FAQ)**, membuka **10 SOP PPID**, atau menghubungi Desk Layanan PPID Bapenda di `bapenda@kutaibaratkab.go.id` / `0813-5077-3952` untuk jawaban resmi dari petugas.",
      ctaLabel: "Buka Pertanyaan Umum (FAQ)",
      ctaHref: "/layanan/faq",
    };
  }

  return {
    answer: best.answer,
    ctaLabel: best.ctaLabel,
    ctaHref: best.ctaHref,
  };
}
