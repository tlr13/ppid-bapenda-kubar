import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  canAccessRole,
  getCurrentSession,
  hashPassword,
  recordAuditLog,
} from "@/lib/auth";
import { adminUserCreateSchema } from "@/lib/validators";

const MANAGER_ROLES = ["SUPER_ADMIN", "ATASAN_PPID", "PPID_PELAKSANA"];

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      nip: true,
      position: true,
      email: true,
      role: true,
      ppidTeamGroup: true,
      bapendaUnitId: true,
      isActive: true,
      createdAt: true,
      bapendaUnit: { select: { shortName: true, name: true } },
    },
    orderBy: [{ isActive: "desc" }, { role: "asc" }, { name: "asc" }],
  });

  return NextResponse.json({ users });
}

export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, MANAGER_ROLES)) {
    return NextResponse.json(
      { error: "Hanya Super Admin, Penanggung Jawab/Atasan PPID, atau PPID Pelaksana yang berwenang menambah akun petugas." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = adminUserCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data akun petugas tidak valid." },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.toLowerCase();
  const exists = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (exists) {
    return NextResponse.json(
      { error: "Email dinas tersebut sudah terdaftar pada sistem." },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const created = await prisma.user.create({
    data: {
      name: parsed.data.name,
      nip: parsed.data.nip || null,
      position: parsed.data.position,
      email: normalizedEmail,
      passwordHash,
      role: parsed.data.role,
      ppidTeamGroup: parsed.data.ppidTeamGroup || null,
      bapendaUnitId: parsed.data.bapendaUnitId || null,
      isActive: true,
    },
    select: {
      id: true,
      name: true,
      nip: true,
      position: true,
      email: true,
      role: true,
      ppidTeamGroup: true,
      bapendaUnitId: true,
      isActive: true,
    },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "CREATE_USER_ACCOUNT",
    entity: "USER",
    entityId: created.id,
    detail: { email: created.email, role: created.role },
  });

  return NextResponse.json({ user: created }, { status: 201 });
}
