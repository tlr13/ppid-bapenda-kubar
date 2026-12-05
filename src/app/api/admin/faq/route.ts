import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { faqCreateSchema } from "@/lib/validators";

/** Admin CRUD Pertanyaan Umum (FAQ) — Pasal 1 angka 21 & Pasal 13 ayat 5-6 Permendagri 2/2026 */
export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const faqs = await prisma.faqItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({ faqs });
}

export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (
    !canAccessRole(session, [
      "SUPER_ADMIN",
      "ATASAN_PPID",
      "PPID_PELAKSANA",
      "SEKRETARIAT_PLID",
      "BIDANG_PELAYANAN",
      "BIDANG_PENGOLAHAN_DATA",
    ])
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = faqCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data Pertanyaan Umum tidak valid." },
      { status: 400 }
    );
  }

  const created = await prisma.faqItem.create({
    data: {
      category: parsed.data.category,
      question: parsed.data.question,
      answer: parsed.data.answer,
      relatedUrl: parsed.data.relatedUrl || null,
      sortOrder: parsed.data.sortOrder,
      isPublished: true,
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "CREATE_FAQ",
    entity: "FAQ_ITEM",
    entityId: created.id,
    detail: { question: created.question, category: created.category },
  });

  return NextResponse.json({ faq: created }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const session = await getCurrentSession();
  if (
    !canAccessRole(session, [
      "SUPER_ADMIN",
      "ATASAN_PPID",
      "PPID_PELAKSANA",
      "SEKRETARIAT_PLID",
    ])
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID FAQ wajib diisi." }, { status: 400 });
  }

  await prisma.faqItem.delete({ where: { id } }).catch(() => null);
  await recordAuditLog({
    userId: session!.userId,
    action: "DELETE_FAQ",
    entity: "FAQ_ITEM",
    entityId: id,
  });

  return NextResponse.json({ ok: true });
}
