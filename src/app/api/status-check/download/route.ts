import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { readStoredFile } from "@/lib/storage";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ticketNo = (searchParams.get("ticket") || "").trim().toUpperCase();
  const verifier = (searchParams.get("verifier") || "").trim().toLowerCase();

  if (!ticketNo || !verifier) {
    return NextResponse.json({ error: "Parameter tidak lengkap." }, { status: 400 });
  }

  const reqRecord = await prisma.infoRequest.findUnique({
    where: { registrationNo: ticketNo },
  });

  if (!reqRecord || !reqRecord.responseFilePath) {
    return NextResponse.json(
      { error: "Berkas jawaban belum tersedia." },
      { status: 404 }
    );
  }

  const emailMatch = reqRecord.email.toLowerCase() === verifier;
  const last4Match =
    verifier.length === 4 &&
    reqRecord.identityNumber.slice(-4).toLowerCase() === verifier;

  if (!emailMatch && !last4Match) {
    return NextResponse.json({ error: "Verifikasi gagal." }, { status: 403 });
  }

  const stored = await readStoredFile("private", reqRecord.responseFilePath);
  if (!stored) {
    return NextResponse.json(
      { error: "Berkas jawaban tidak ditemukan." },
      { status: 404 }
    );
  }

  return new NextResponse(new Uint8Array(stored.buffer), {
    status: 200,
    headers: {
      "Content-Type": stored.mime,
      "Content-Disposition": `attachment; filename="Jawaban-${ticketNo.replaceAll("/", "-")}-${stored.fileName}"`,
      "Cache-Control": "no-store, private",
    },
  });
}
