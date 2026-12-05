import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession } from "@/lib/auth";
import { evaluateSla } from "@/lib/sla";
import { OBJECTION_REASONS } from "@/lib/constants";

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const list = await prisma.objection.findMany({
    include: {
      infoRequest: { select: { registrationNo: true, status: true, requestedInfo: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const enriched = list.map((o) => {
    const isCompleted = [
      "SELESAI",
      "DITOLAK",
      "DIKABULKAN_SEPENUHNYA",
      "DIKABULKAN_SEBAGIAN",
    ].includes(o.status);
    return {
      ...o,
      reasonLabel:
        OBJECTION_REASONS.find((r) => r.code === o.reasonCode)?.label || o.reasonCode,
      sla: evaluateSla(o.dueDate, isCompleted),
      forwardingSla: o.forwardingDueAt
        ? evaluateSla(o.forwardingDueAt, Boolean(o.forwardedToPpidAt || isCompleted))
        : null,
    };
  });

  return NextResponse.json({ objections: enriched });
}
