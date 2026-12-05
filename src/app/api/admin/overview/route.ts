import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession } from "@/lib/auth";
import { evaluateSla } from "@/lib/sla";

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [requests, objections, disputes, docsCount, dikCount, surveys, recentLogs, configs, units] =
    await Promise.all([
      prisma.infoRequest.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.objection.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.disputeCase.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.publicDocument.count(),
      prisma.excludedInfo.count({ where: { status: "DIKECUALIKAN" } }),
      prisma.satisfactionSurvey.findMany(),
      prisma.auditLog.findMany({
        take: 15,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, role: true } } },
      }),
      prisma.siteConfig.findMany(),
      prisma.bapendaUnit.findMany({ orderBy: { code: "asc" } }),
    ]);

  const activeStatuses = new Set([
    "DIAJUKAN",
    "CEK_KELENGKAPAN",
    "TIDAK_LENGKAP",
    "DIDISPOSISI_BIDANG",
    "DIPERPANJANG",
  ]);

  const urgentRequests = requests
    .filter((r) => activeStatuses.has(r.status))
    .map((r) => ({
      id: r.id,
      registrationNo: r.registrationNo,
      applicantName: r.applicantName,
      status: r.status,
      dueDate: r.extendedDueDate ?? r.dueDate,
      sla: evaluateSla(r.extendedDueDate ?? r.dueDate, false),
    }))
    .filter((r) => r.sla.health === "WARNING" || r.sla.health === "OVERDUE");

  const activeObjections = objections.filter(
    (o) => !["SELESAI", "DITOLAK", "DIKABULKAN_SEPENUHNYA", "DIKABULKAN_SEBAGIAN"].includes(o.status)
  );

  const dipReviewCfg = configs.find((c) => c.key === "dip_last_reviewed");
  const dipReview = dipReviewCfg ? JSON.parse(dipReviewCfg.valueJson) : null;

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

  return NextResponse.json({
    session,
    kpi: {
      totalRequests: requests.length,
      openRequests: requests.filter((r) => activeStatuses.has(r.status)).length,
      urgentSlaCount: urgentRequests.length,
      totalObjections: objections.length,
      openObjections: activeObjections.length,
      totalDisputes: disputes.length,
      totalDocuments: docsCount,
      totalDik: dikCount,
      totalSurveys: surveys.length,
      ikmScore,
    },
    urgentRequests,
    dipReview,
    recentLogs,
    units,
  });
}
