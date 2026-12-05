import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { documentUpdateSchema } from "@/lib/validators";

const DOC_ROLES = [
  "SUPER_ADMIN",
  "ATASAN_PPID",
  "PPID_PELAKSANA",
  "BIDANG_PENGOLAHAN_DATA",
];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, DOC_ROLES)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const existing = await prisma.publicDocument.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Dokumen tidak ditemukan." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = documentUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Pembaruan dokumen DIP tidak valid." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const updated = await prisma.publicDocument.update({
    where: { id },
    data: {
      dipNumber: d.dipNumber !== undefined ? d.dipNumber || null : existing.dipNumber,
      title: d.title ?? existing.title,
      category: d.category ?? existing.category,
      sectionGroup: d.sectionGroup ?? existing.sectionGroup,
      summary: d.summary ?? existing.summary,
      ownerUnitText: d.ownerUnitText ?? existing.ownerUnitText,
      responsibleRole: d.responsibleRole ?? existing.responsibleRole,
      creationPeriod: d.creationPeriod ?? existing.creationPeriod,
      availableFormat: d.availableFormat ?? existing.availableFormat,
      retentionPeriod: d.retentionPeriod ?? existing.retentionPeriod,
      year: d.year ?? existing.year,
      externalUrl: d.externalUrl !== undefined ? d.externalUrl || null : existing.externalUrl,
      isUrgentBanner: d.isUrgentBanner ?? existing.isUrgentBanner,
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "UPDATE_PUBLIC_DOCUMENT",
    entity: "PUBLIC_DOCUMENT",
    entityId: id,
    detail: { title: updated.title, category: updated.category },
  });

  return NextResponse.json({ document: updated });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, DOC_ROLES)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const doc = await prisma.publicDocument.findUnique({ where: { id } });
  if (!doc) {
    return NextResponse.json({ error: "Dokumen tidak ditemukan." }, { status: 404 });
  }

  await prisma.publicDocument.delete({ where: { id } });
  await recordAuditLog({
    userId: session!.userId,
    action: "DELETE_PUBLIC_DOCUMENT",
    entity: "PUBLIC_DOCUMENT",
    entityId: id,
    detail: { title: doc.title },
  });

  return NextResponse.json({ deleted: true });
}
