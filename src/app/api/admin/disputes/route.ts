import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { disputeCreateSchema } from "@/lib/validators";

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const disputes = await prisma.disputeCase.findMany({
    include: {
      objection: { select: { objectionNo: true, relatedRegNo: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ disputes });
}

export async function POST(request: NextRequest) {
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

  const body = await request.json().catch(() => null);
  const parsed = disputeCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data sengketa tidak valid." },
      { status: 400 }
    );
  }

  const created = await prisma.disputeCase.create({
    data: parsed.data,
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "CREATE_DISPUTE_CASE",
    entity: "DISPUTE_CASE",
    entityId: created.id,
    detail: { disputeRegNo: created.disputeRegNo },
  });

  return NextResponse.json({ dispute: created }, { status: 201 });
}
