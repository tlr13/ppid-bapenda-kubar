import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  canAccessRole,
  getCurrentSession,
  hashPassword,
  recordAuditLog,
  verifyPassword,
} from "@/lib/auth";
import { changePasswordSchema } from "@/lib/validators";

/** Ganti kata sandi sendiri bagi seluruh petugas/admin yang sedang login */
export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = changePasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Data kata sandi tidak valid." },
      { status: 400 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session!.userId },
  });
  if (!user || !user.isActive) {
    return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
  }

  const matches = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
  if (!matches) {
    return NextResponse.json(
      { error: "Kata sandi saat ini tidak sesuai." },
      { status: 400 }
    );
  }

  const newHash = await hashPassword(parsed.data.newPassword);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: newHash },
  });

  await recordAuditLog({
    userId: user.id,
    action: "CHANGE_OWN_PASSWORD",
    entity: "USER",
    entityId: user.id,
  });

  return NextResponse.json({ ok: true });
}
