import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.excludedInfo.findMany({
    orderBy: { itemNumber: "asc" },
    include: {
      bapendaUnit: { select: { shortName: true, name: true } },
      accessLogs: {
        orderBy: { accessedAt: "desc" },
        take: 10,
        include: { user: { select: { name: true, role: true } } },
      },
    },
  });

  return NextResponse.json({ items });
}

/** Catat riwayat akses internal dokumen DIK sesuai SOP-07 Pendokumentasian Informasi Dikecualikan */
export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (
    !canAccessRole(session, [
      "SUPER_ADMIN",
      "ATASAN_PPID",
      "PPID_PELAKSANA",
      "BIDANG_PENGOLAHAN_DATA",
      "BIDANG_PENGADUAN",
    ])
  ) {
    return NextResponse.json(
      {
        error:
          "Akses terbatas (SOP-07). Hanya pejabat berwenang yang dapat mencatat akses arsip DIK.",
      },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const excludedInfoId = String(body?.excludedInfoId || "");
  const purpose = String(body?.purpose || "").trim();

  if (!excludedInfoId || purpose.length < 8) {
    return NextResponse.json(
      { error: "ID DIK dan tujuan akses resmi (minimal 8 karakter) wajib diisi." },
      { status: 400 }
    );
  }

  const log = await prisma.dikAccessLog.create({
    data: {
      excludedInfoId,
      userId: session!.userId,
      purpose,
    },
    include: { user: { select: { name: true, role: true } } },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "LOG_DIK_ACCESS",
    entity: "EXCLUDED_INFO",
    entityId: excludedInfoId,
    detail: { purpose },
  });

  return NextResponse.json({ log }, { status: 201 });
}
