import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Mengembalikan ringkasan publik 7 Informasi yang Dikecualikan (DIK 2026)
 * sesuai Penetapan No. 500.12.1/643/Diskominfo-UMUM/VI/2026 & SOP 07
 * TANPA mengungkapkan lokasi arsip internal atau substansi rahasia.
 */
export async function GET() {
  const items = await prisma.excludedInfo.findMany({
    where: { status: "DIKECUALIKAN" },
    orderBy: { itemNumber: "asc" },
    select: {
      id: true,
      itemNumber: true,
      decreeNumber: true,
      baNumber: true,
      decreeDate: true,
      infoDescription: true,
      legalBasis: true,
      consequenceOpen: true,
      consequenceClosed: true,
      exclusionDuration: true,
      ownerUnitText: true,
      status: true,
    },
  });
  return NextResponse.json({ items, total: items.length });
}
