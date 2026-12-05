import { NextResponse } from "next/server";
import { getCurrentSession, recordAuditLog, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function POST() {
  const session = await getCurrentSession();
  if (session) {
    await recordAuditLog({
      userId: session.userId,
      action: "LOGOUT",
      entity: "AUTH",
      entityId: session.userId,
    });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
