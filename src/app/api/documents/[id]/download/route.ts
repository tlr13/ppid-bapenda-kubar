import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { readStoredFile } from "@/lib/storage";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format"); // "opendata" or default pdf

  const doc = await prisma.publicDocument.findUnique({ where: { id } });
  if (!doc || !doc.isPublished) {
    return NextResponse.json(
      { error: "Dokumen tidak ditemukan." },
      { status: 404 }
    );
  }

  const targetRelPath =
    format === "opendata" && doc.openDataPath ? doc.openDataPath : doc.filePath;

  if (!targetRelPath) {
    if (doc.externalUrl) {
      await prisma.publicDocument.update({
        where: { id: doc.id },
        data: { downloadCount: { increment: 1 } },
      });
      return NextResponse.redirect(doc.externalUrl);
    }
    return NextResponse.json(
      { error: "Berkas unduhan belum tersedia untuk dokumen ini." },
      { status: 404 }
    );
  }

  const stored = await readStoredFile("public", targetRelPath);
  if (!stored) {
    return NextResponse.json(
      { error: "Berkas fisik dokumen tidak ditemukan di penyimpanan." },
      { status: 404 }
    );
  }

  await prisma.publicDocument.update({
    where: { id: doc.id },
    data: { downloadCount: { increment: 1 } },
  });

  const inline = searchParams.get("inline") === "1";
  const disposition = inline ? "inline" : "attachment";

  return new NextResponse(new Uint8Array(stored.buffer), {
    status: 200,
    headers: {
      "Content-Type": stored.mime,
      "Content-Disposition": `${disposition}; filename="${stored.fileName}"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}
