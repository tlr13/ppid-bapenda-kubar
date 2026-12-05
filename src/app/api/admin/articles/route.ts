import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { articleCreateSchema } from "@/lib/validators";

const CMS_ROLES = [
  "SUPER_ADMIN",
  "ATASAN_PPID",
  "PPID_PELAKSANA",
  "BIDANG_PELAYANAN",
  "BIDANG_PENGOLAHAN_DATA",
  "SEKRETARIAT_PLID",
];

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 72) +
    "-" +
    Date.now().toString(36).slice(-4)
  );
}

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const articles = await prisma.article.findMany({
    orderBy: { publishedAt: "desc" },
  });

  return NextResponse.json({ articles });
}

export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, CMS_ROLES)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = articleCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data berita/agenda tidak valid." },
      { status: 400 }
    );
  }

  const created = await prisma.article.create({
    data: {
      title: parsed.data.title,
      slug: slugify(parsed.data.title),
      category: parsed.data.category,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      coverImage: parsed.data.coverImage || "/images/service-desk.jpg",
      isPublished: parsed.data.isPublished,
      publishedAt: new Date(),
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "CREATE_ARTICLE",
    entity: "ARTICLE",
    entityId: created.id,
    detail: { title: created.title, category: created.category },
  });

  return NextResponse.json({ article: created }, { status: 201 });
}
