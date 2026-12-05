import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Endpoint publik Pertanyaan Umum / FAQ sesuai Pasal 1 angka 21 & Pasal 13 ayat (5)-(6)
 * Permendagri Nomor 2 Tahun 2026.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "";
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const items = await prisma.faqItem.findMany({
    where: {
      isPublished: true,
      ...(category && category !== "ALL" ? { category } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  const filtered = q
    ? items.filter(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
      )
    : items;

  return NextResponse.json({ faqs: filtered, total: filtered.length });
}
