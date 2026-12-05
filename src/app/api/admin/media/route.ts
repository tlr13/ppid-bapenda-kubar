import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { mediaCreateSchema } from "@/lib/validators";

const CMS_ROLES = [
  "SUPER_ADMIN",
  "ATASAN_PPID",
  "PPID_PELAKSANA",
  "BIDANG_PELAYANAN",
  "BIDANG_PENGOLAHAN_DATA",
  "SEKRETARIAT_PLID",
];

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.mediaItem.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, CMS_ROLES)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = mediaCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data galeri media tidak valid." },
      { status: 400 }
    );
  }

  const created = await prisma.mediaItem.create({
    data: {
      title: parsed.data.title,
      mediaType: parsed.data.mediaType,
      description: parsed.data.description || null,
      url: parsed.data.url,
      thumbnail:
        parsed.data.thumbnail ||
        (parsed.data.mediaType === "BISINDO"
          ? "/images/bisindo-service.jpg"
          : "/images/service-desk.jpg"),
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "CREATE_MEDIA_ITEM",
    entity: "MEDIA_ITEM",
    entityId: created.id,
    detail: { title: created.title, mediaType: created.mediaType },
  });

  return NextResponse.json({ item: created }, { status: 201 });
}
