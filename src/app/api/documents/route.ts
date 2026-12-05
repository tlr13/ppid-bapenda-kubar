import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const section = searchParams.get("section");
  const unitId = searchParams.get("unitId");
  const year = searchParams.get("year");
  const q = searchParams.get("q")?.trim();

  const where: Record<string, unknown> = { isPublished: true };
  if (category && category !== "ALL") where.category = category;
  if (section && section !== "ALL") where.sectionGroup = section;
  if (unitId && unitId !== "ALL") where.bapendaUnitId = unitId;
  if (year && year !== "ALL") {
    const parsedYear = Number(year);
    if (!Number.isNaN(parsedYear)) where.year = parsedYear;
  }

  const allDocs = await prisma.publicDocument.findMany({
    where,
    include: {
      bapendaUnit: { select: { id: true, code: true, shortName: true, name: true } },
    },
    orderBy: [{ year: "desc" }, { dipNumber: "asc" }, { publishedAt: "desc" }],
  });

  const filtered = q
    ? allDocs.filter((doc) => {
        const hay = `${doc.title} ${doc.summary} ${doc.ownerUnitText} ${doc.dipNumber ?? ""}`.toLowerCase();
        return hay.includes(q.toLowerCase());
      })
    : allDocs;

  return NextResponse.json({ documents: filtered, total: filtered.length });
}
