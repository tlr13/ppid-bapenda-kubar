import { describe, it, expect } from "vitest";
import {
  addWorkingDays,
  countWorkingDaysBetween,
  evaluateSla,
  isWorkingDay,
  SLA_WORKING_DAYS,
} from "../sla";
import {
  adminRequestUpdateSchema,
  adminUserCreateSchema,
  articleCreateSchema,
  changePasswordSchema,
  faqCreateSchema,
  holidaysConfigSchema,
  infoRequestSchema,
  objectionSchema,
  surveySchema,
} from "../validators";
import { detectAllowedFileExtension, resolveSafePath } from "../storage";
import { buildCsv, escapeCsvCell } from "../csv";
import { createSessionToken, maskIdentityNumber } from "../auth";
import { answerChatbotQuery } from "../constants";

describe("SLA Working Days Calculator (UU KIP, Permendagri 2/2026, PerKI 1/2021, 10 SOP Bapenda)", () => {
  it("skips Saturday, Sunday, and configured Indonesian national holidays", () => {
    const friday = new Date(2026, 4, 15); // Jumat 15 Mei 2026
    const saturday = new Date(2026, 4, 16);
    const sunday = new Date(2026, 4, 17);
    const holidayIndependence = new Date(2026, 7, 17); // 17 Agustus 2026

    expect(isWorkingDay(friday)).toBe(true);
    expect(isWorkingDay(saturday)).toBe(false);
    expect(isWorkingDay(sunday)).toBe(false);
    expect(isWorkingDay(holidayIndependence)).toBe(false);
  });

  it("computes 3 HK completeness check and 10 HK + 7 HK fulfillment across weekends", () => {
    // Senin, 5 Oktober 2026 (tidak ada libur nasional di Oktober 2026)
    const start = new Date(2026, 9, 5);
    const checkDue = addWorkingDays(start, SLA_WORKING_DAYS.COMPLETENESS_CHECK);
    expect(checkDue.getFullYear()).toBe(2026);
    expect(checkDue.getMonth()).toBe(9);
    expect(checkDue.getDate()).toBe(8); // Kamis 8 Okt

    const due10 = addWorkingDays(start, SLA_WORKING_DAYS.REQUEST_FULFILLMENT);
    expect(due10.getDate()).toBe(19); // Senin 19 Okt (10 hari kerja)

    const extended17 = addWorkingDays(due10, SLA_WORKING_DAYS.REQUEST_EXTENSION);
    expect(extended17.getDate()).toBe(28); // Rabu 28 Okt (+7 hari kerja)
    expect(countWorkingDaysBetween(start, extended17)).toBe(17);
  });

  it("computes Permendagri 2/2026 forwarding SLAs (3 HK request Pasal 9(2) & 1 HK objection Pasal 23(3))", () => {
    const friday = new Date(2026, 9, 9); // Jumat 9 Okt 2026
    const forwardReqDue = addWorkingDays(friday, SLA_WORKING_DAYS.FORWARD_REQUEST_TO_PPID);
    expect(SLA_WORKING_DAYS.FORWARD_REQUEST_TO_PPID).toBe(3);
    expect(forwardReqDue.getDate()).toBe(14); // Rabu 14 Okt (skip Sabtu-Minggu)

    const forwardObjDue = addWorkingDays(friday, SLA_WORKING_DAYS.FORWARD_OBJECTION_TO_PPID);
    expect(SLA_WORKING_DAYS.FORWARD_OBJECTION_TO_PPID).toBe(1);
    expect(forwardObjDue.getDate()).toBe(12); // Senin 12 Okt (1 HK berikutnya)
  });

  it("supports custom multi-year national holiday sets managed by Admin", () => {
    // Senin, 14 Februari 2028; tambahkan Selasa 15 Feb 2028 sebagai cuti bersama kustom
    const customHolidays = new Set(["2028-02-15"]);
    const start = new Date(2028, 1, 14);
    const due1 = addWorkingDays(start, 1, customHolidays);
    expect(due1.getFullYear()).toBe(2028);
    expect(due1.getMonth()).toBe(1);
    expect(due1.getDate()).toBe(16); // Melompati 15 Feb 2028
  });

  it("computes 30 working days SLA for Atasan PPID objection response (SOP-02 & Pasal 30 Permendagri 2/2026)", () => {
    const start = new Date(2026, 9, 1); // Kamis 1 Okt 2026
    const due30 = addWorkingDays(start, SLA_WORKING_DAYS.OBJECTION_RESPONSE);
    expect(countWorkingDaysBetween(start, due30)).toBe(30);
  });

  it("classifies SLA health accurately (ON_TRACK, WARNING, OVERDUE, COMPLETED)", () => {
    const now = new Date(2026, 9, 12); // Senin 12 Okt
    const farDue = new Date(2026, 9, 22);
    const nearDue = new Date(2026, 9, 14);
    const pastDue = new Date(2026, 9, 8);

    expect(evaluateSla(farDue, false, now).health).toBe("ON_TRACK");
    expect(evaluateSla(nearDue, false, now).health).toBe("WARNING");
    expect(evaluateSla(pastDue, false, now).health).toBe("OVERDUE");
    expect(evaluateSla(pastDue, true, now).health).toBe("COMPLETED");
  });
});

describe("Zod Validation Schemas (Permendagri 2/2026, Lampiran VI, Lampiran X, FAQ, SKM, Admin Decisions)", () => {
  it("validates Lampiran VI request, powerOfAttorneyNo, isAcademicResearch, and requires representativeName when represented", () => {
    const base = {
      applicantType: "PERORANGAN",
      applicantName: "Siti Aminah",
      identityType: "KTP",
      identityNumber: "6407065501900002",
      isRepresented: true,
      representativeName: "",
      powerOfAttorneyNo: "SK-001/X/2026",
      isAcademicResearch: true,
      needsAccessibility: true,
      accessibilityNote: "Format teks besar",
      email: "siti@example.id",
      phone: "081234567890",
      address: "Jl. Sendawar Barat RT 02 Barong Tongkok",
      requestedInfo: "Salinan Perbup Kutai Barat Nomor 7 Tahun 2025 tentang PBB-P2 dan BPHTB",
      purpose: "Penelitian skripsi tentang efektivitas pemungutan PBB-P2",
      obtainMethod: "Mendapat Salinan",
      copyDelivery: "Unduh Portal",
    };

    const failRes = infoRequestSchema.safeParse(base);
    expect(failRes.success).toBe(false);

    const okRes = infoRequestSchema.safeParse({
      ...base,
      representativeName: "Ahmad Kuasa Hukum",
    });
    expect(okRes.success).toBe(true);
  });

  it("enforces 7 valid objection reasons (A-G) per Pasal 35(1) UU KIP & Pasal 22 Permendagri 2/2026", () => {
    const bad = objectionSchema.safeParse({
      relatedRegNo: "PPID-BAPENDA/2026/0003",
      applicantName: "Budi Santoso",
      email: "budi@example.id",
      phone: "085212345678",
      address: "Sekolaq Darat RT 04 Kutai Barat",
      reasonCode: "Z",
      casePosition: "Permohonan saya ditolak tanpa penjelasan yang memadai.",
    });
    expect(bad.success).toBe(false);

    const good = objectionSchema.safeParse({
      relatedRegNo: "PPID-BAPENDA/2026/0003",
      applicantName: "Budi Santoso",
      email: "budi@example.id",
      phone: "085212345678",
      address: "Sekolaq Darat RT 04 Kutai Barat",
      reasonCode: "A",
      requestedInfoSummary: "Realisasi PAD Kutai Barat TA 2025",
      purposeSummary: "Kajian akuntabilitas fiskal daerah",
      casePosition: "Keberatan atas penolakan berdasarkan pengecualian informasi.",
    });
    expect(good.success).toBe(true);
  });

  it("validates Pertanyaan Umum (FAQ) payload per Pasal 13(5)-(6) Permendagri 2/2026", () => {
    expect(
      faqCreateSchema.safeParse({
        category: "LAYANAN_PPID",
        question: "Apa itu FAQ?",
        answer: "Singkat",
      }).success
    ).toBe(false);

    expect(
      faqCreateSchema.safeParse({
        category: "LAYANAN_PPID",
        question: "Bagaimana syarat permohonan informasi untuk skripsi mahasiswa?",
        answer: "Sesuai Pasal 9 ayat (7) Permendagri 2/2026 wajib melampirkan Surat Pengantar Perguruan Tinggi.",
        relatedUrl: "/layanan/permohonan",
        sortOrder: 9,
      }).success
    ).toBe(true);
  });

  it("requires written rejectionReason when rejecting a request and extensionReason when extending +7 HK", () => {
    const rejectWithoutReason = adminRequestUpdateSchema.safeParse({
      status: "DITOLAK",
      note: "Ditolak",
      rejectionReason: "",
    });
    expect(rejectWithoutReason.success).toBe(false);

    const extendWithoutReason = adminRequestUpdateSchema.safeParse({
      status: "DIPERPANJANG",
      note: "Perpanjangan",
      extendSevenDays: true,
      extensionReason: "",
    });
    expect(extendWithoutReason.success).toBe(false);

    const validReject = adminRequestUpdateSchema.safeParse({
      status: "DITOLAK",
      note: "Ditolak berdasarkan DIK Butir 1",
      rejectionReason: "Termasuk DIK Butir 1 (Pasal 103 UU HKPD)",
      linkedDikDecreeNo: "500.12.1/643/Diskominfo-UMUM/VI/2026",
    });
    expect(validReject.success).toBe(true);
  });

  it("validates SKM survey scores strictly in range 1-4", () => {
    expect(
      surveySchema.safeParse({
        serviceType: "PERMOHONAN_INFO",
        scoreClarity: 5,
        scoreProcedure: 4,
        scoreSpeed: 4,
        scoreCost: 4,
        scoreOfficer: 4,
        scoreFacility: 4,
      }).success
    ).toBe(false);
  });

  it("enforces strong password rules, ASN user provisioning, CMS articles, and YYYY-MM-DD holiday calendar", () => {
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "old",
        newPassword: "passwordtanpaangka",
      }).success
    ).toBe(false);

    expect(
      changePasswordSchema.safeParse({
        currentPassword: "PpidKubar2026!",
        newPassword: "KubarBaru2027!",
      }).success
    ).toBe(true);

    expect(
      adminUserCreateSchema.safeParse({
        name: "Rina Lestari, S.AP",
        position: "Analis Layanan Informasi",
        email: "rina@bapenda.kutaibaratkab.go.id",
        password: "RinaKubar2027",
        role: "BIDANG_PELAYANAN",
      }).success
    ).toBe(true);

    expect(
      articleCreateSchema.safeParse({
        title: "Rapat Pemutakhiran DIP Semester I Tahun 2027",
        category: "AGENDA",
        excerpt: "Bapenda Kutai Barat menggelar rapat koordinasi pemutakhiran DIP lintas bidang.",
        content:
          "Pelaksanaan pemutakhiran Daftar Informasi Publik (DIP) dilakukan berkala setiap 6 bulan sesuai SOP-04 dan Permendagri 2/2026.",
        isPublished: true,
      }).success
    ).toBe(true);

    expect(
      holidaysConfigSchema.safeParse([{ date: "17-08-2028", label: "Format salah" }]).success
    ).toBe(false);

    expect(
      holidaysConfigSchema.safeParse([{ date: "2028-08-17", label: "Hari Kemerdekaan RI ke-83" }])
        .success
    ).toBe(true);
  });
});

describe("Security Controls: Storage Magic Bytes, Path Traversal, UU PDP Masking & CSV Guard", () => {
  it("detects valid PDF/PNG/JPEG magic bytes and rejects disguised scripts", () => {
    const pdfBuf = Buffer.from("%PDF-1.7 sample content");
    const pngBuf = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a]);
    const fakePdfScript = Buffer.from("<script>alert(1)</script>");

    expect(detectAllowedFileExtension(pdfBuf, "ktp.pdf")?.ext).toBe(".pdf");
    expect(detectAllowedFileExtension(pngBuf, "ktp.png")?.ext).toBe(".png");
    expect(detectAllowedFileExtension(fakePdfScript, "evil.pdf")).toBeNull();
  });

  it("blocks directory traversal attempts in resolveSafePath", () => {
    expect(resolveSafePath("private", "../../.env")).toBeNull();
    expect(resolveSafePath("public", "../private/identities/ktp.pdf")).toBeNull();
    expect(resolveSafePath("public", "sop/01_SOP.pdf")).not.toBeNull();
  });

  it("masks identity numbers per UU PDP and protects CSV cells from formula injection", () => {
    expect(maskIdentityNumber("6407061504920001")).toBe("6407********0001");
    expect(escapeCsvCell("=CMD|' /C calc'!A0")).toBe("'=CMD|' /C calc'!A0");
    const csv = buildCsv(["Col1", "Col2"], [["Aman", "+123"]]);
    expect(csv.startsWith("\uFEFFCol1,Col2")).toBe(true);
    expect(csv).toContain("'+123");
  });

  it("answers Bapenda Kutai Barat FAQ & Permendagri 2/2026 queries via Tanya PPID Bapenda", () => {
    const res = answerChatbotQuery("bagaimana cara ajukan permohonan informasi dan berapa lama?");
    expect(res.ctaHref).toBe("/layanan/permohonan");
    expect(res.answer).toContain("10 hari kerja");

    const p2026 = answerChatbotQuery("apa pembaruan permendagri nomor 2 tahun 2026?");
    expect(p2026.answer).toContain("Permendagri Nomor 2 Tahun 2026");
    expect(p2026.ctaHref).toBe("/regulasi");
  });

  it("enforces strong JWT_SECRET in strict production mode (NEXT_PUBLIC_TRIAL_MODE=false)", async () => {
    const env = process.env as Record<string, string | undefined>;
    const prevNodeEnv = env.NODE_ENV;
    const prevTrial = env.NEXT_PUBLIC_TRIAL_MODE;
    const prevSecret = env.JWT_SECRET;

    try {
      env.NODE_ENV = "production";
      env.NEXT_PUBLIC_TRIAL_MODE = "false";
      env.JWT_SECRET = "short-weak-secret";

      await expect(
        createSessionToken({
          userId: "u1",
          email: "admin@bapenda.kutaibaratkab.go.id",
          name: "Admin",
          role: "SUPER_ADMIN",
          bapendaUnitId: null,
          ppidTeamGroup: null,
        })
      ).rejects.toThrow(/JWT_SECRET/);

      env.JWT_SECRET = "a-very-strong-random-secret-key-for-ppid-bapenda-kubar-2026";
      const token = await createSessionToken({
        userId: "u1",
        email: "admin@bapenda.kutaibaratkab.go.id",
        name: "Admin",
        role: "SUPER_ADMIN",
        bapendaUnitId: null,
        ppidTeamGroup: null,
      });
      expect(token.split(".")).toHaveLength(3);
    } finally {
      env.NODE_ENV = prevNodeEnv;
      env.NEXT_PUBLIC_TRIAL_MODE = prevTrial;
      env.JWT_SECRET = prevSecret;
    }
  });
});
