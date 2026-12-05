import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { countWorkingDaysBetween } from "@/lib/sla";

export async function GET() {
  const [docs, dikCount, requests, objections, disputes, surveys, units] =
    await Promise.all([
      prisma.publicDocument.findMany({ where: { isPublished: true } }),
      prisma.excludedInfo.count({ where: { status: "DIKECUALIKAN" } }),
      prisma.infoRequest.findMany(),
      prisma.objection.findMany(),
      prisma.disputeCase.count(),
      prisma.satisfactionSurvey.findMany(),
      prisma.bapendaUnit.findMany({
        include: {
          _count: { select: { documents: true, assignments: true } },
        },
      }),
    ]);

  const dipByCategory = {
    BERKALA: docs.filter((d) => d.category === "BERKALA").length,
    SETIAP_SAAT: docs.filter((d) => d.category === "SETIAP_SAAT").length,
    SERTA_MERTA: docs.filter((d) => d.category === "SERTA_MERTA").length,
    DIKECUALIKAN: dikCount,
  };

  const totalDownloads = docs.reduce((s, d) => s + d.downloadCount, 0);

  const reqGrantedFull = requests.filter(
    (r) => r.decisionType === "DIKABULKAN_SEPENUHNYA" || r.status === "DIKABULKAN_SEPENUHNYA"
  ).length;
  const reqGrantedPartial = requests.filter(
    (r) => r.decisionType === "DIKABULKAN_SEBAGIAN" || r.status === "DIKABULKAN_SEBAGIAN"
  ).length;
  const reqRejected = requests.filter(
    (r) => r.decisionType === "DITOLAK" || r.status === "DITOLAK"
  ).length;
  const reqInProgress = requests.filter(
    (r) => !["SELESAI", "DITOLAK", "TIDAK_DITINDAKLANJUTI"].includes(r.status)
  ).length;

  const completedWithDates = requests.filter((r) => r.completedAt);
  const avgFulfillmentDays =
    completedWithDates.length > 0
      ? Number(
          (
            completedWithDates.reduce(
              (acc, r) =>
                acc +
                Math.max(1, countWorkingDaysBetween(r.createdAt, r.completedAt!)),
              0
            ) / completedWithDates.length
          ).toFixed(1)
        )
      : 0;

  let ikmScore = 0;
  if (surveys.length > 0) {
    const totalPoints = surveys.reduce(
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
    );
    ikmScore = Number(((totalPoints / surveys.length) * 25).toFixed(2));
  }

  return NextResponse.json({
    dipByCategory,
    totalDocuments: docs.length,
    totalDownloads,
    requests: {
      total: requests.length,
      grantedFull: reqGrantedFull,
      grantedPartial: reqGrantedPartial,
      rejected: reqRejected,
      inProgress: reqInProgress,
      avgFulfillmentDays,
    },
    objections: {
      total: objections.length,
      resolved: objections.filter((o) =>
        ["SELESAI", "DIKABULKAN_SEPENUHNYA", "DIKABULKAN_SEBAGIAN", "DITOLAK"].includes(
          o.status
        )
      ).length,
    },
    disputes,
    surveys: {
      total: surveys.length,
      ikmScore,
    },
    units: units.map((u) => ({
      id: u.id,
      code: u.code,
      shortName: u.shortName,
      name: u.name,
      documentCount: u._count.documents,
      requestCount: u._count.assignments,
    })),
  });
}
