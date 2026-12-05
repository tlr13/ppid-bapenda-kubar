import { z } from "zod";

export const infoRequestSchema = z
  .object({
    submissionChannel: z
      .enum(["ONLINE_WEB", "DESK_TERTULIS", "DESK_LISAN_DISABILITAS", "EMAIL"])
      .default("ONLINE_WEB"),
    applicantType: z.enum([
      "PERORANGAN",
      "KELOMPOK",
      "BADAN_HUKUM",
      "LSM_ORMAS",
      "BADAN_PUBLIK",
    ]),
    applicantName: z
      .string()
      .trim()
      .min(3, "Nama pemohon wajib diisi minimal 3 karakter")
      .max(150),
    identityType: z.enum(["KTP", "SUKET", "AKTA_BADAN_HUKUM"]).default("KTP"),
    identityNumber: z
      .string()
      .trim()
      .min(8, "Nomor identitas (NIK / Akta) minimal 8 karakter")
      .max(40),
    isRepresented: z.boolean().default(false),
    representativeName: z.string().trim().max(150).optional().nullable(),
    powerOfAttorneyNo: z.string().trim().max(120).optional().nullable(),
    isAcademicResearch: z.boolean().default(false),
    needsAccessibility: z.boolean().default(false),
    accessibilityNote: z.string().trim().max(300).optional().nullable(),
    email: z.string().trim().email("Format alamat email tidak valid"),
    phone: z
      .string()
      .trim()
      .min(9, "Nomor telepon/WhatsApp minimal 9 digit")
      .max(25),
    address: z
      .string()
      .trim()
      .min(10, "Alamat lengkap wajib diisi minimal 10 karakter")
      .max(400),
    occupation: z.string().trim().max(100).optional().nullable(),
    requestedInfo: z
      .string()
      .trim()
      .min(15, "Rincian informasi yang dimohon wajib dijelaskan minimal 15 karakter")
      .max(2000),
    purpose: z
      .string()
      .trim()
      .min(10, "Tujuan penggunaan informasi wajib diisi minimal 10 karakter")
      .max(1000),
    obtainMethod: z.enum([
      "Melihat",
      "Membaca",
      "Mendengarkan",
      "Mencatat",
      "Mendapat Salinan",
    ]),
    copyDelivery: z.enum([
      "Unduh Portal",
      "Email",
      "Mengambil Langsung",
      "Pos",
      "Kurir",
    ]),
  })
  .refine(
    (data) =>
      !data.isRepresented ||
      (data.representativeName && data.representativeName.trim().length >= 3),
    {
      message: "Nama penerima kuasa wajib diisi apabila permohonan dikuasakan",
      path: ["representativeName"],
    }
  );

export const objectionSchema = z.object({
  relatedRegNo: z
    .string()
    .trim()
    .min(5, "Nomor pendaftaran permohonan informasi wajib diisi")
    .max(60),
  requestedInfoSummary: z.string().trim().max(1500).optional().nullable(),
  purposeSummary: z.string().trim().max(1000).optional().nullable(),
  applicantName: z
    .string()
    .trim()
    .min(3, "Nama pemohon keberatan minimal 3 karakter")
    .max(150),
  email: z.string().trim().email("Format alamat email tidak valid"),
  phone: z.string().trim().min(9, "Nomor telepon/WA minimal 9 digit").max(25),
  address: z.string().trim().min(10, "Alamat lengkap wajib diisi").max(400),
  occupation: z.string().trim().max(100).optional().nullable(),
  isRepresented: z.boolean().default(false),
  representativeInfo: z.string().trim().max(300).optional().nullable(),
  reasonCode: z.enum(["A", "B", "C", "D", "E", "F", "G"], {
    message: "Pilih salah satu dari 7 alasan keberatan sesuai Pasal 22(1) Permendagri 2/2026 & Pasal 35(1) UU KIP",
  }),
  casePosition: z
    .string()
    .trim()
    .min(15, "Kasus posisi / uraian keberatan wajib dijelaskan minimal 15 karakter")
    .max(2000),
});

export const statusCheckSchema = z.object({
  ticketNo: z.string().trim().min(5, "Masukkan Nomor Registrasi tiket").max(60),
  verifier: z
    .string()
    .trim()
    .min(4, "Masukkan email atau 4 digit terakhir NIK/Identitas Anda")
    .max(150),
});

export const surveySchema = z.object({
  respondentName: z.string().trim().max(120).optional().nullable(),
  serviceType: z.enum([
    "PERMOHONAN_INFO",
    "KEBERATAN",
    "LAYANAN_DIP",
    "KONSULTASI_PAJAK",
  ]),
  scoreClarity: z.coerce.number().int().min(1).max(4),
  scoreProcedure: z.coerce.number().int().min(1).max(4),
  scoreSpeed: z.coerce.number().int().min(1).max(4),
  scoreCost: z.coerce.number().int().min(1).max(4),
  scoreOfficer: z.coerce.number().int().min(1).max(4),
  scoreFacility: z.coerce.number().int().min(1).max(4),
  suggestion: z.string().trim().max(1000).optional().nullable(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Format email tidak valid"),
  password: z.string().min(6, "Kata sandi minimal 6 karakter"),
});

export const adminRequestUpdateSchema = z
  .object({
    status: z.enum([
      "DIAJUKAN",
      "CEK_KELENGKAPAN",
      "TIDAK_LENGKAP",
      "TIDAK_DITINDAKLANJUTI",
      "DIDISPOSISI_BIDANG",
      "DIPERPANJANG",
      "DIKABULKAN_SEPENUHNYA",
      "DIKABULKAN_SEBAGIAN",
      "DITOLAK",
      "SELESAI",
    ]),
    assignedUnitId: z.string().optional().nullable(),
    note: z.string().trim().min(3, "Catatan progres wajib diisi").max(1500),
    isPublicNote: z.boolean().default(true),
    extendSevenDays: z.boolean().optional(),
    extensionReason: z.string().trim().max(500).optional().nullable(),
    decisionType: z
      .enum(["DIKABULKAN_SEPENUHNYA", "DIKABULKAN_SEBAGIAN", "DITOLAK"])
      .optional()
      .nullable(),
    rejectionReason: z.string().trim().max(1000).optional().nullable(),
    linkedDikDecreeNo: z.string().trim().max(120).optional().nullable(),
    isPartiallyRedacted: z.boolean().optional(),
    copyCostRp: z.coerce.number().int().min(0).optional(),
    responseSummary: z.string().trim().max(2000).optional().nullable(),
    infoFormatHeld: z.string().trim().max(120).optional().nullable(),
    completenessNote: z.string().trim().max(500).optional().nullable(),
    markForwardedToPpid: z.boolean().optional(),
    markWrittenNoticeSent: z.boolean().optional(),
  })
  .refine(
    (d) =>
      d.status !== "DITOLAK" ||
      (d.rejectionReason && d.rejectionReason.trim().length >= 5),
    {
      message:
        "Alasan penolakan tertulis wajib diisi apabila permohonan ditolak (Pasal 18 Permendagri 2/2026 & Pasal 34 PerKI 1/2021)",
      path: ["rejectionReason"],
    }
  )
  .refine(
    (d) =>
      !d.extendSevenDays ||
      (d.extensionReason && d.extensionReason.trim().length >= 5),
    {
      message: "Alasan perpanjangan +7 hari kerja wajib diisi secara tertulis",
      path: ["extensionReason"],
    }
  );

export const adminObjectionUpdateSchema = z
  .object({
    status: z.enum([
      "DIAJUKAN",
      "VERIFIKASI_BERKAS",
      "TELAAHAN_STAF",
      "RAPAT_KOORDINASI",
      "DIKABULKAN_SEPENUHNYA",
      "DIKABULKAN_SEBAGIAN",
      "DITOLAK",
      "SELESAI",
    ]),
    staffReviewNote: z.string().trim().max(2000).optional().nullable(),
    responseLetterNo: z.string().trim().max(120).optional().nullable(),
    responseNote: z.string().trim().max(2000).optional().nullable(),
    applicantResponseNote: z.string().trim().max(1500).optional().nullable(),
    linkedDikDecreeNo: z.string().trim().max(120).optional().nullable(),
    markForwardedToPpid: z.boolean().optional(),
  })
  .refine(
    (d) =>
      d.status !== "DITOLAK" ||
      (d.responseNote && d.responseNote.trim().length >= 5),
    {
      message: "Uraian tanggapan tertulis Atasan PPID wajib diisi saat menolak keberatan",
      path: ["responseNote"],
    }
  );

export const documentCreateSchema = z.object({
  dipNumber: z.string().trim().max(30).optional().nullable(),
  title: z.string().trim().min(5, "Judul informasi minimal 5 karakter").max(250),
  category: z.enum(["BERKALA", "SETIAP_SAAT", "SERTA_MERTA"]),
  sectionGroup: z.enum([
    "KELEMBAGAAN_UMUM",
    "KINERJA_KEUANGAN",
    "SUBSTANTIF_PAJAK",
    "REGULASI_KIP",
    "REGULASI_PAJAK",
    "SOP",
    "LAPORAN",
  ]),
  summary: z.string().trim().min(10, "Ringkasan isi informasi wajib diisi").max(1000),
  ownerUnitText: z.string().trim().min(3, "Unit penguasai informasi wajib diisi").max(200),
  bapendaUnitId: z.string().optional().nullable(),
  responsibleRole: z.string().trim().min(3, "Penanggung jawab penerbitan wajib diisi").max(150),
  creationPeriod: z.string().trim().min(2, "Waktu/tempat pembuatan wajib diisi").max(120),
  availableFormat: z.string().trim().min(3, "Bentuk informasi wajib diisi").max(120),
  retentionPeriod: z.string().trim().min(2, "Retensi arsip wajib diisi").max(100),
  year: z.coerce.number().int().min(2000).max(2100),
  externalUrl: z.string().trim().url().optional().nullable().or(z.literal("")),
  isUrgentBanner: z.boolean().default(false),
});

export const disputeCreateSchema = z.object({
  disputeRegNo: z.string().trim().min(4).max(80),
  objectionId: z.string().optional().nullable(),
  applicantName: z.string().trim().min(3).max(150),
  summary: z.string().trim().min(10).max(2000),
  status: z
    .enum([
      "REGISTRASI_KI",
      "MEDIASI",
      "AJUDIKASI_NONLITIGASI",
      "PUTUSAN_KI",
      "UPAYA_HUKUM_PTUN",
      "INKRACHT_SELESAI",
    ])
    .default("REGISTRASI_KI"),
  hearingSchedule: z.string().trim().max(250).optional().nullable(),
  decisionSummary: z.string().trim().max(2000).optional().nullable(),
  addedToDip: z.boolean().default(false),
});

export const faqCreateSchema = z.object({
  category: z
    .enum(["LAYANAN_PPID", "DIP_DIK", "PAJAK_DAERAH", "KEBERATAN_SENGKETA", "DISABILITAS"])
    .default("LAYANAN_PPID"),
  question: z.string().trim().min(8, "Pertanyaan minimal 8 karakter").max(400),
  answer: z.string().trim().min(15, "Jawaban minimal 15 karakter").max(3000),
  relatedUrl: z.string().trim().max(200).optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(10),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, "Kata sandi saat ini wajib diisi"),
  newPassword: z
    .string()
    .min(8, "Kata sandi baru minimal 8 karakter")
    .max(100)
    .refine(
      (v) => /[A-Za-z]/.test(v) && /\d/.test(v),
      "Kata sandi baru wajib mengandung huruf dan angka"
    ),
});

export const adminUserCreateSchema = z.object({
  name: z.string().trim().min(3, "Nama petugas minimal 3 karakter").max(150),
  nip: z.string().trim().max(40).optional().nullable(),
  position: z.string().trim().min(3, "Jabatan wajib diisi").max(180),
  email: z.string().trim().email("Format email dinas tidak valid"),
  password: z
    .string()
    .min(8, "Kata sandi awal minimal 8 karakter")
    .max(100)
    .refine(
      (v) => /[A-Za-z]/.test(v) && /\d/.test(v),
      "Kata sandi awal wajib mengandung huruf dan angka"
    ),
  role: z.enum([
    "SUPER_ADMIN",
    "ATASAN_PPID",
    "PPID_PELAKSANA",
    "BIDANG_PELAYANAN",
    "BIDANG_PENGOLAHAN_DATA",
    "BIDANG_PENGADUAN",
    "SEKRETARIAT_PLID",
    "BIDANG_TEKNIS",
  ]),
  ppidTeamGroup: z.string().trim().max(150).optional().nullable(),
  bapendaUnitId: z.string().optional().nullable(),
});

export const adminUserUpdateSchema = z.object({
  name: z.string().trim().min(3).max(150).optional(),
  nip: z.string().trim().max(40).optional().nullable(),
  position: z.string().trim().min(3).max(180).optional(),
  role: z
    .enum([
      "SUPER_ADMIN",
      "ATASAN_PPID",
      "PPID_PELAKSANA",
      "BIDANG_PELAYANAN",
      "BIDANG_PENGOLAHAN_DATA",
      "BIDANG_PENGADUAN",
      "SEKRETARIAT_PLID",
      "BIDANG_TEKNIS",
    ])
    .optional(),
  ppidTeamGroup: z.string().trim().max(150).optional().nullable(),
  bapendaUnitId: z.string().optional().nullable(),
  isActive: z.boolean().optional(),
  resetPassword: z
    .string()
    .min(8, "Kata sandi reset minimal 8 karakter")
    .max(100)
    .refine(
      (v) => /[A-Za-z]/.test(v) && /\d/.test(v),
      "Kata sandi reset wajib mengandung huruf dan angka"
    )
    .optional()
    .or(z.literal("")),
});

export const articleCreateSchema = z.object({
  title: z.string().trim().min(8, "Judul berita/agenda minimal 8 karakter").max(250),
  category: z.enum(["BERITA_PPID", "BERITA_BAPENDA", "AGENDA"]).default("BERITA_PPID"),
  excerpt: z.string().trim().min(15, "Ringkasan berita minimal 15 karakter").max(500),
  content: z.string().trim().min(30, "Isi berita minimal 30 karakter").max(12000),
  coverImage: z.string().trim().max(300).optional().nullable(),
  isPublished: z.boolean().default(true),
});

export const articleUpdateSchema = articleCreateSchema.partial();

export const mediaCreateSchema = z.object({
  title: z.string().trim().min(5, "Judul media minimal 5 karakter").max(220),
  mediaType: z.enum(["FOTO", "VIDEO", "BISINDO"]).default("FOTO"),
  description: z.string().trim().max(800).optional().nullable(),
  url: z.string().trim().min(1, "Tautan/path media wajib diisi").max(400),
  thumbnail: z.string().trim().max(400).optional().nullable(),
});

export const documentUpdateSchema = z.object({
  dipNumber: z.string().trim().max(30).optional().nullable(),
  title: z.string().trim().min(5).max(250).optional(),
  category: z.enum(["BERKALA", "SETIAP_SAAT", "SERTA_MERTA"]).optional(),
  sectionGroup: z
    .enum([
      "KELEMBAGAAN_UMUM",
      "KINERJA_KEUANGAN",
      "SUBSTANTIF_PAJAK",
      "REGULASI_KIP",
      "REGULASI_PAJAK",
      "SOP",
      "LAPORAN",
    ])
    .optional(),
  summary: z.string().trim().min(10).max(1000).optional(),
  ownerUnitText: z.string().trim().min(3).max(200).optional(),
  responsibleRole: z.string().trim().min(3).max(150).optional(),
  creationPeriod: z.string().trim().min(2).max(120).optional(),
  availableFormat: z.string().trim().min(3).max(120).optional(),
  retentionPeriod: z.string().trim().min(2).max(100).optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional(),
  externalUrl: z.string().trim().url().optional().nullable().or(z.literal("")),
  isUrgentBanner: z.boolean().optional(),
});

export const disputeUpdateSchema = z.object({
  status: z
    .enum([
      "REGISTRASI_KI",
      "MEDIASI",
      "AJUDIKASI_NONLITIGASI",
      "PUTUSAN_KI",
      "UPAYA_HUKUM_PTUN",
      "INKRACHT_SELESAI",
    ])
    .optional(),
  hearingSchedule: z.string().trim().max(250).optional().nullable(),
  decisionSummary: z.string().trim().max(2000).optional().nullable(),
  addedToDip: z.boolean().optional(),
});

export const holidaysConfigSchema = z.array(
  z.object({
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD"),
    label: z.string().trim().min(2).max(120),
  })
);

