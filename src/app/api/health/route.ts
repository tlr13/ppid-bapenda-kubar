import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const storageMode =
    process.env.SUPABASE_URL &&
    process.env.SUPABASE_SERVICE_ROLE_KEY &&
    process.env.SUPABASE_STORAGE_BUCKET
      ? "supabase"
      : "local";

  const trialMode = process.env.NEXT_PUBLIC_TRIAL_MODE === "true";

  try {
    await prisma.$queryRaw`SELECT 1`;
    const [documentsCount, usersCount] = await Promise.all([
      prisma.publicDocument.count(),
      prisma.user.count(),
    ]);

    return NextResponse.json(
      {
        status: "ok",
        database: "connected",
        seeded: usersCount > 0 && documentsCount > 0,
        counts: { documents: documentsCount, users: usersCount },
        storageMode,
        trialMode,
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch {
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
        storageMode,
        trialMode,
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
