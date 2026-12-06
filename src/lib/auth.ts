import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

export const SESSION_COOKIE_NAME = "ppid_bapenda_session";

const FALLBACK_DEV_SECRET =
  "ppid-bapenda-kubar-fallback-dev-secret-change-in-production";
const PLACEHOLDER_ENV_SECRET =
  "ganti-dengan-string-acak-minimal-32-karakter-saat-produksi";

function getJwtSecret(): Uint8Array {
  const configured = process.env.JWT_SECRET?.trim() || "";
  const isStrictProduction =
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_TRIAL_MODE !== "true";

  if (isStrictProduction) {
    if (
      configured.length < 32 ||
      configured === FALLBACK_DEV_SECRET ||
      configured === PLACEHOLDER_ENV_SECRET
    ) {
      throw new Error(
        "Konfigurasi keamanan tidak valid: JWT_SECRET wajib diisi string acak minimal 32 karakter saat mode produksi (NEXT_PUBLIC_TRIAL_MODE=false)."
      );
    }
  }

  const secret = configured || FALLBACK_DEV_SECRET;
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
  bapendaUnitId: string | null;
  ppidTeamGroup: string | null;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(
  payload: SessionPayload
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(getJwtSecret());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (typeof payload.userId !== "string" || typeof payload.role !== "string") {
      return null;
    }
    return {
      userId: payload.userId,
      email: String(payload.email || ""),
      name: String(payload.name || ""),
      role: payload.role,
      bapendaUnitId:
        typeof payload.bapendaUnitId === "string"
          ? payload.bapendaUnitId
          : null,
      ppidTeamGroup:
        typeof payload.ppidTeamGroup === "string"
          ? payload.ppidTeamGroup
          : null,
    };
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export const ADMIN_MANAGEMENT_ROLES = new Set([
  "SUPER_ADMIN",
  "ATASAN_PPID",
  "PPID_PELAKSANA",
  "SEKRETARIAT_PLID",
  "BIDANG_PENGOLAHAN_DATA",
  "BIDANG_PELAYANAN",
  "BIDANG_PENGADUAN",
  "BIDANG_TEKNIS",
]);

export function canAccessRole(
  session: SessionPayload | null,
  allowedRoles?: string[]
): boolean {
  if (!session) return false;
  if (session.role === "SUPER_ADMIN") return true;
  if (!allowedRoles || allowedRoles.length === 0) {
    return ADMIN_MANAGEMENT_ROLES.has(session.role);
  }
  return allowedRoles.includes(session.role);
}

export async function recordAuditLog(params: {
  userId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  detail?: Record<string, unknown>;
  ipAddress?: string | null;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: params.userId ?? null,
        action: params.action,
        entity: params.entity,
        entityId: params.entityId ?? null,
        detailJson: params.detail ? JSON.stringify(params.detail) : null,
        ipAddress: params.ipAddress ?? null,
      },
    });
  } catch {
    // Audit log failures should not crash business flow
  }
}

export function maskIdentityNumber(idNum: string): string {
  const cleaned = idNum.trim();
  if (cleaned.length <= 4) return "****";
  return `${cleaned.slice(0, 4)}${"*".repeat(
    Math.max(4, cleaned.length - 8)
  )}${cleaned.slice(-4)}`;
}
