import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  canAccessRole,
  getCurrentSession,
  maskIdentityNumber,
  recordAuditLog,
} from "@/lib/auth";
import { addWorkingDays, evaluateSla, SLA_WORKING_DAYS } from "@/lib/sla";
import { getActiveHolidaySet } from "@/lib/holidays";
import { dispatchTicketNotification } from "@/lib/notify";
import { infoRequestSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const where: Record<string, unknown> = {};
  if (status && status !== "ALL") where.status = status;
  if (session!.role === "BIDANG_TEKNIS" && session!.bapendaUnitId) {
    where.assignedUnitId = session!.bapendaUnitId;
  }

  const [items, holidays] = await Promise.all([
    prisma.infoRequest.findMany({
      where,
      include: {
        assignedUnit: { select: { id: true, code: true, shortName: true, name: true } },
        logs: { orderBy: { createdAt: "desc" }, take: 3 },
      },
      orderBy: { createdAt: "desc" },
    }),
    getActiveHolidaySet(),
  ]);

  const enriched = items.map((r) => {
    const activeDue = r.extendedDueDate ?? r.dueDate;
    const isCompleted = [
      "SELESAI",
      "DITOLAK",
      "DIKABULKAN_SEPENUHNYA",
      "DIKABULKAN_SEBAGIAN",
      "TIDAK_DITINDAKLANJUTI",
    ].includes(r.status);
    return {
      ...r,
      identityNumberMasked: maskIdentityNumber(r.identityNumber),
      sla: evaluateSla(activeDue, isCompleted, new Date(), holidays),
      forwardingSla: r.forwardingDueAt
        ? evaluateSla(
            r.forwardingDueAt,
            Boolean(r.forwardedToPpidAt || isCompleted),
            new Date(),
            holidays
          )
        : null,
    };
  });

  return NextResponse.json({ requests: enriched });
}

/** Input manual Desk Layanan (permohonan langsung tertulis / lisan penyandang disabilitas per SOP-01 & Permendagri 2/2026) */
export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (
    !canAccessRole(session, [
      "SUPER_ADMIN",
      "ATASAN_PPID",
      "PPID_PELAKSANA",
      "BIDANG_PELAYANAN",
      "SEKRETARIAT_PLID",
    ])
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = infoRequestSchema.safeParse({
    ...body,
    submissionChannel: body?.submissionChannel || "DESK_LISAN_DISABILITAS",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data tidak valid." },
      { status: 400 }
    );
  }

  const now = new Date();
  const holidays = await getActiveHolidaySet();
  const year = now.getFullYear();
  const prefix = `PPID-BAPENDA/${year}/`;
  const count = await prisma.infoRequest.count({
    where: { registrationNo: { startsWith: prefix } },
  });
  const registrationNo = `${prefix}${String(count + 1).padStart(4, "0")}`;

  const created = await prisma.infoRequest.create({
    data: {
      ...parsed.data,
      registrationNo,
      identityFilePath: null,
      status: "DIAJUKAN",
      forwardingDueAt: addWorkingDays(now, SLA_WORKING_DAYS.FORWARD_REQUEST_TO_PPID, holidays),
      completenessDueAt: addWorkingDays(now, SLA_WORKING_DAYS.COMPLETENESS_CHECK, holidays),
      dueDate: addWorkingDays(now, SLA_WORKING_DAYS.REQUEST_FULFILLMENT, holidays),
      logs: {
        create: {
          status: "DIAJUKAN",
          note: `Dicatat melalui Desk Layanan PPID (${parsed.data.submissionChannel}) oleh petugas ${session!.name}.`,
          actorName: session!.name,
          isPublic: true,
        },
      },
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "CREATE_DESK_REQUEST",
    entity: "INFO_REQUEST",
    entityId: created.id,
    detail: { registrationNo, channel: parsed.data.submissionChannel },
  });

  void dispatchTicketNotification({
    event: "REQUEST_CREATED",
    ticketNo: created.registrationNo,
    applicantName: created.applicantName,
    applicantEmail: created.email,
    status: created.status,
    summary: `Permohonan Desk Layanan (${parsed.data.submissionChannel}) dicatat oleh ${session!.name}.`,
    dueDateIso: created.dueDate.toISOString(),
  });

  return NextResponse.json({ request: created }, { status: 201 });
}
