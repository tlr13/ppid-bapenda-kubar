import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { disputeUpdateSchema } from "@/lib/validators";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (
    !canAccessRole(session, [
      "SUPER_ADMIN",
      "ATASAN_PPID",
      "PPID_PELAKSANA",
      "BIDANG_PENGADUAN",
    ])
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const existing = await prisma.disputeCase.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Perkara sengketa tidak ditemukan." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = disputeUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Pembaruan sengketa tidak valid." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const updated = await prisma.disputeCase.update({
    where: { id },
    data: {
      status: d.status ?? existing.status,
      hearingSchedule:
        d.hearingSchedule !== undefined ? d.hearingSchedule || null : existing.hearingSchedule,
      decisionSummary:
        d.decisionSummary !== undefined ? d.decisionSummary || null : existing.decisionSummary,
      addedToDip: d.addedToDip ?? existing.addedToDip,
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "UPDATE_DISPUTE_CASE",
    entity: "DISPUTE_CASE",
    entityId: id,
    detail: { disputeRegNo: existing.disputeRegNo, status: updated.status },
  });

  return NextResponse.json({ dispute: updated });
}
