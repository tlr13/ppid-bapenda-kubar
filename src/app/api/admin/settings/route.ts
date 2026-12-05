import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { DEFAULT_HOLIDAY_ENTRIES } from "@/lib/holidays";
import { holidaysConfigSchema } from "@/lib/validators";

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [configs, users] = await Promise.all([
    prisma.siteConfig.findMany(),
    prisma.user.findMany({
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
        bapendaUnit: { select: { shortName: true } },
      },
      orderBy: [{ isActive: "desc" }, { role: "asc" }],
    }),
  ]);

  const configMap: Record<string, unknown> = {};
  for (const c of configs) {
    configMap[c.key] = JSON.parse(c.valueJson);
  }
  if (!configMap.national_holidays) {
    configMap.national_holidays = DEFAULT_HOLIDAY_ENTRIES;
  }

  return NextResponse.json({
    configs: configMap,
    users,
    integrations: {
      supabaseStorageConfigured: Boolean(
        process.env.SUPABASE_URL &&
          process.env.SUPABASE_SERVICE_ROLE_KEY &&
          process.env.SUPABASE_STORAGE_BUCKET
      ),
      resendEmailConfigured: Boolean(process.env.RESEND_API_KEY),
      webhookConfigured: Boolean(process.env.NOTIFY_WEBHOOK_URL),
    },
  });
}

export async function PATCH(request: NextRequest) {
  const session = await getCurrentSession();
  if (
    !canAccessRole(session, ["SUPER_ADMIN", "ATASAN_PPID", "PPID_PELAKSANA"])
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const key = String(body?.key || "");
  const value = body?.value;

  const allowedKeys = new Set([
    "agency_profile",
    "maklumat_6_unsur",
    "dip_last_reviewed",
    "annual_report_meta",
    "national_holidays",
  ]);
  if (!allowedKeys.has(key) || value === undefined || value === null) {
    return NextResponse.json(
      { error: "Kunci konfigurasi atau nilai tidak valid." },
      { status: 400 }
    );
  }

  if (key === "national_holidays") {
    const parsed = holidaysConfigSchema.safeParse(value);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Daftar hari libur harus berupa array { date: YYYY-MM-DD, label }.",
        },
        { status: 400 }
      );
    }
  } else if (typeof value !== "object") {
    return NextResponse.json(
      { error: "Nilai konfigurasi harus berupa objek JSON." },
      { status: 400 }
    );
  }

  await prisma.siteConfig.upsert({
    where: { key },
    update: { valueJson: JSON.stringify(value) },
    create: { key, valueJson: JSON.stringify(value) },
  });

  await recordAuditLog({
    userId: session!.userId,
    action: "UPDATE_SITE_CONFIG",
    entity: "SITE_CONFIG",
    entityId: key,
  });

  return NextResponse.json({ ok: true });
}
