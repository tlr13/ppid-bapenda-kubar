import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { articleUpdateSchema } from "@/lib/validators";

const CMS_ROLES = [
  "SUPER_ADMIN",
  "ATASAN_PPID",
  "PPID_PELAKSANA",
  "BIDANG_PELAYANAN",
  "BIDANG_PENGOLAHAN_DATA",
  "SEKRETARIAT_PLID",
];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, CMS_ROLES)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Berita tidak ditemukan." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = articleUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Pembaruan berita tidak valid." },
      { status: 400 }
    );
  }

  const updated = await prisma.article.update({
    where: { id },
    data: {
      title: parsed.data.title ?? existing.title,
      category: parsed.data.category ?? existing.category,
      excerpt: parsed.data.excerpt ?? existing.excerpt,
      content: parsed.data.content ?? existing.content,
      coverImage:
        parsed.data.coverImage !== undefined
          ? parsed.data.coverImage || "/images/service-desk.jpg"
          : existing.coverImage,
      isPublished: parsed.data.isPublished ?? existing.isPublished,
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "UPDATE_ARTICLE",
    entity: "ARTICLE",
    entityId: id,
    detail: { title: updated.title, isPublished: updated.isPublished },
  });

  return NextResponse.json({ article: updated });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, CMS_ROLES)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Berita tidak ditemukan." }, { status: 404 });
  }

  await prisma.article.delete({ where: { id } });
  await recordAuditLog({
    userId: session!.userId,
    action: "DELETE_ARTICLE",
    entity: "ARTICLE",
    entityId: id,
    detail: { title: existing.title },
  });

  return NextResponse.json({ deleted: true });
}
