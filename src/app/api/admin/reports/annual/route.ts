import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession } from "@/lib/auth";
import { countWorkingDaysBetween } from "@/lib/sla";
import { AGENCY_INFO, MONEV_4_ASPEK_PERMENDAGRI, RENCANA_LAYANAN_2026 } from "@/lib/constants";

/**
 * Generator Laporan Layanan Informasi Publik Tahunan (Permendagri No. 2/2026 BAB VI-VII, SOP-10 & Pasal 56-58 PerKI No. 1/2021)
 * Menghasilkan: (1) Ringkasan Gambaran Umum, (2) Laporan Lengkap 6 Unsur Wajib, dan (3) Evaluasi 4 Aspek Permendagri 2/2026.
 */
export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [requests, objections, disputes, docs, dikCount, faqCount, surveys, metaCfg] =
    await Promise.all([
      prisma.infoRequest.findMany(),
      prisma.objection.findMany(),
      prisma.disputeCase.findMany(),
      prisma.publicDocument.findMany(),
      prisma.excludedInfo.count({ where: { status: "DIKECUALIKAN" } }),
      prisma.faqItem.count({ where: { isPublished: true } }),
      prisma.satisfactionSurvey.findMany(),
      prisma.siteConfig.findUnique({ where: { key: "annual_report_meta" } }),
    ]);

  const meta = metaCfg ? JSON.parse(metaCfg.valueJson) : {};
  const completed = requests.filter((r) => r.completedAt);
  const avgDays =
    completed.length > 0
      ? Number(
          (
            completed.reduce(
              (acc, r) =>
                acc + Math.max(1, countWorkingDaysBetween(r.createdAt, r.completedAt!)),
              0
            ) / completed.length
          ).toFixed(1)
        )
      : 0;

  let ikmScore = 0;
  if (surveys.length > 0) {
    const avg =
      surveys.reduce(
        (acc, s) =>
          acc +
          (s.scoreClarity +
            s.scoreProcedure +
            s.scoreSpeed +
            s.scoreCost +
            s.scoreOfficer +
            s.scoreFacility) /
            6,
        0
      ) / surveys.length;
    ikmScore = Number((avg * 25).toFixed(2));
  }

  const rejectionReasons = requests
    .filter((r) => r.status === "DITOLAK" || r.decisionType === "DITOLAK")
    .map((r) => ({
      registrationNo: r.registrationNo,
      reason: r.rejectionReason || "Sesuai ketentuan peraturan perundang-undangan",
      dikDecree: r.linkedDikDecreeNo,
    }));

  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    agency: AGENCY_INFO.agencyName,
    deadlineNote:
      "Wajib disampaikan kepada PPID Pemda (Diskominfo) & KI Provinsi Kaltim paling lambat 31 Maret tahun berikutnya (BAB VII Permendagri No. 2/2026 & Pasal 56 PerKI 1/2021).",
    meta,
    ringkasan: {
      totalDipPublished: docs.length,
      totalDikActive: dikCount,
      totalFaqPublished: faqCount,
      totalRequests: requests.length,
      grantedFull: requests.filter((r) => r.decisionType === "DIKABULKAN_SEPENUHNYA").length,
      grantedPartial: requests.filter((r) => r.decisionType === "DIKABULKAN_SEBAGIAN").length,
      rejected: rejectionReasons.length,
      inProgress: requests.filter(
        (r) => !["SELESAI", "DITOLAK", "TIDAK_DITINDAKLANJUTI"].includes(r.status)
      ).length,
      avgFulfillmentWorkingDays: avgDays,
      totalObjections: objections.length,
      totalDisputes: disputes.length,
      skmRespondents: surveys.length,
      ikmScore,
    },
    laporanLengkap6Unsur: {
      unsur1Kebijakan: `Penyelenggaraan layanan mengacu pada UU No. 14/2008, Permendagri Nomor 2 Tahun 2026 (mencabut Permendagri 3/2017), PerKI 1/2021, Perbup Kubar 14/2015, SK PPID Bapenda No. ${AGENCY_INFO.decrees.skPpidNo}, Penetapan 7 DIK No. ${AGENCY_INFO.decrees.dikDecreeNo}, serta 10 SOP Format Terbaru 2026.`,
      unsur2Pelaksanaan: {
        sdmCount: meta.ppidStaffCount ?? 16,
        facilities: meta.facilitiesSummary ?? "-",
        budgetAllocationRp: meta.budgetAllocationRp ?? 0,
        budgetRealizationRp: meta.budgetRealizationRp ?? 0,
      },
      unsur3RincianLayanan: {
        totalRequests: requests.length,
        avgFulfillmentWorkingDays: avgDays,
        rejectionReasons,
      },
      unsur4RincianSengketa: {
        totalObjections: objections.length,
        totalDisputes: disputes.length,
        disputeList: disputes,
      },
      unsur5Kendala: {
        internal: meta.internalChallenges ?? "-",
        external: meta.externalChallenges ?? "-",
      },
      unsur6Rekomendasi: meta.recommendations ?? "-",
    },
    monev4AspekPermendagri: MONEV_4_ASPEK_PERMENDAGRI,
    rencanaLayanan: RENCANA_LAYANAN_2026,
  });
}
