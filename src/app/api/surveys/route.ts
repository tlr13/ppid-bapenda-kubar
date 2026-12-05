import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { surveySchema } from "@/lib/validators";
import { checkRateLimit } from "@/lib/rate-limit";

export async function GET() {
  const surveys = await prisma.satisfactionSurvey.findMany({
    orderBy: { createdAt: "desc" },
  });
  const total = surveys.length;
  if (total === 0) {
    return NextResponse.json({
      total: 0,
      ikmScore: 0,
      grade: "-",
      averages: {
        clarity: 0,
        procedure: 0,
        speed: 0,
        cost: 0,
        officer: 0,
        facility: 0,
      },
    });
  }

  const sum = surveys.reduce(
    (acc, s) => ({
      clarity: acc.clarity + s.scoreClarity,
      procedure: acc.procedure + s.scoreProcedure,
      speed: acc.speed + s.scoreSpeed,
      cost: acc.cost + s.scoreCost,
      officer: acc.officer + s.scoreOfficer,
      facility: acc.facility + s.scoreFacility,
    }),
    { clarity: 0, procedure: 0, speed: 0, cost: 0, officer: 0, facility: 0 }
  );

  const avg = {
    clarity: Number((sum.clarity / total).toFixed(2)),
    procedure: Number((sum.procedure / total).toFixed(2)),
    speed: Number((sum.speed / total).toFixed(2)),
    cost: Number((sum.cost / total).toFixed(2)),
    officer: Number((sum.officer / total).toFixed(2)),
    facility: Number((sum.facility / total).toFixed(2)),
  };

  // Konversi IKM PermenPAN-RB No. 14/2017: rata-rata skala 1–4 dikali 25
  const meanAll =
    (avg.clarity +
      avg.procedure +
      avg.speed +
      avg.cost +
      avg.officer +
      avg.facility) /
    6;
  const ikmScore = Number((meanAll * 25).toFixed(2));
  const grade =
    ikmScore >= 88.31
      ? "A (Sangat Baik)"
      : ikmScore >= 76.61
        ? "B (Baik)"
        : ikmScore >= 65
          ? "C (Kurang Baik)"
          : "D (Tidak Baik)";

  return NextResponse.json({ total, ikmScore, grade, averages: avg });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`survey:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pengiriman survei dalam waktu singkat." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = surveySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Isian survei belum lengkap." },
      { status: 400 }
    );
  }

  const created = await prisma.satisfactionSurvey.create({
    data: {
      ...parsed.data,
      respondentName: parsed.data.respondentName || "Anonim",
    },
  });

  return NextResponse.json(
    { message: "Terima kasih! Survei Kepuasan Masyarakat Anda telah tercatat.", id: created.id },
    { status: 201 }
  );
}
