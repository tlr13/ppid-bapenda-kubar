import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { adminObjectionUpdateSchema } from "@/lib/validators";
import { dispatchTicketNotification } from "@/lib/notify";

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
    return NextResponse.json(
      {
        error:
          "Hanya Atasan PPID, PPID Pelaksana, atau Bidang Pengaduan & Fasilitasi Sengketa yang berwenang memproses keberatan.",
      },
      { status: 403 }
    );
  }

  const { id } = await context.params;
  const existing = await prisma.objection.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json(
      { error: "Tiket keberatan tidak ditemukan." },
      { status: 404 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = adminObjectionUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Pembaruan keberatan tidak valid." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const isFinal = [
    "SELESAI",
    "DITOLAK",
    "DIKABULKAN_SEPENUHNYA",
    "DIKABULKAN_SEBAGIAN",
  ].includes(d.status);

  const updated = await prisma.objection.update({
    where: { id },
    data: {
      status: d.status,
      staffReviewNote: d.staffReviewNote ?? existing.staffReviewNote,
      responseLetterNo: d.responseLetterNo ?? existing.responseLetterNo,
      responseNote: d.responseNote ?? existing.responseNote,
      applicantResponseNote:
        d.applicantResponseNote !== undefined
          ? d.applicantResponseNote
          : existing.applicantResponseNote,
      linkedDikDecreeNo: d.linkedDikDecreeNo ?? existing.linkedDikDecreeNo,
      forwardedToPpidAt:
        d.markForwardedToPpid && !existing.forwardedToPpidAt
          ? new Date()
          : existing.forwardedToPpidAt,
      respondedAt: isFinal ? existing.respondedAt ?? new Date() : existing.respondedAt,
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: `UPDATE_OBJECTION_${d.status}`,
    entity: "OBJECTION",
    entityId: id,
    detail: { objectionNo: existing.objectionNo, status: d.status },
  });

  await dispatchTicketNotification({
    event: "OBJECTION_UPDATED",
    ticketNo: existing.objectionNo,
    applicantName: existing.applicantName,
    applicantEmail: existing.email,
    status: d.status,
    summary: d.responseNote || d.staffReviewNote || `Status keberatan diperbarui menjadi ${d.status}.`,
    dueDateIso: existing.dueDate.toISOString(),
  });

  return NextResponse.json({ objection: updated });
}
