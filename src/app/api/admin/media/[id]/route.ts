import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";

const CMS_ROLES = [
  "SUPER_ADMIN",
  "ATASAN_PPID",
  "PPID_PELAKSANA",
  "BIDANG_PELAYANAN",
  "BIDANG_PENGOLAHAN_DATA",
  "SEKRETARIAT_PLID",
];

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, CMS_ROLES)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const existing = await prisma.mediaItem.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Media tidak ditemukan." }, { status: 404 });
  }

  await prisma.mediaItem.delete({ where: { id } });
  await recordAuditLog({
    userId: session!.userId,
    action: "DELETE_MEDIA_ITEM",
    entity: "MEDIA_ITEM",
    entityId: id,
    detail: { title: existing.title },
  });

  return NextResponse.json({ deleted: true });
}
