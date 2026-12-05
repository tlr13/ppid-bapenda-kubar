import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  canAccessRole,
  getCurrentSession,
  hashPassword,
  recordAuditLog,
} from "@/lib/auth";
import { adminUserUpdateSchema } from "@/lib/validators";

const MANAGER_ROLES = ["SUPER_ADMIN", "ATASAN_PPID", "PPID_PELAKSANA"];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session, MANAGER_ROLES)) {
    return NextResponse.json(
      { error: "Hanya Super Admin, Penanggung Jawab/Atasan PPID, atau PPID Pelaksana yang berwenang mengubah akun petugas." },
      { status: 403 }
    );
  }

  const { id } = await context.params;
  const existing = await prisma.user.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Akun petugas tidak ditemukan." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = adminUserUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Pembaruan akun tidak valid." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  if (id === session!.userId && d.isActive === false) {
    return NextResponse.json(
      { error: "Anda tidak dapat menonaktifkan akun yang sedang Anda gunakan sendiri." },
      { status: 400 }
    );
  }

  const updateData: Record<string, unknown> = {};
  if (d.name !== undefined) updateData.name = d.name;
  if (d.nip !== undefined) updateData.nip = d.nip || null;
  if (d.position !== undefined) updateData.position = d.position;
  if (d.role !== undefined) updateData.role = d.role;
  if (d.ppidTeamGroup !== undefined) updateData.ppidTeamGroup = d.ppidTeamGroup || null;
  if (d.bapendaUnitId !== undefined) updateData.bapendaUnitId = d.bapendaUnitId || null;
  if (d.isActive !== undefined) updateData.isActive = d.isActive;
  if (d.resetPassword && d.resetPassword.length >= 8) {
    updateData.passwordHash = await hashPassword(d.resetPassword);
  }

  const updated = await prisma.user.update({
    where: { id },
    data: updateData,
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
    action: d.resetPassword ? "RESET_USER_PASSWORD" : "UPDATE_USER_ACCOUNT",
    entity: "USER",
    entityId: id,
    detail: {
      email: existing.email,
      isActive: updated.isActive,
      role: updated.role,
      passwordReset: Boolean(d.resetPassword),
    },
  });

  return NextResponse.json({ user: updated });
}
