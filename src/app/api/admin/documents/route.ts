import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { documentCreateSchema } from "@/lib/validators";
import { saveUploadedFile } from "@/lib/storage";

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70) +
    "-" +
    Date.now().toString(36)
  );
}

export async function GET() {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const documents = await prisma.publicDocument.findMany({
    include: { bapendaUnit: { select: { id: true, code: true, shortName: true } } },
    orderBy: [{ year: "desc" }, { publishedAt: "desc" }],
  });

  return NextResponse.json({ documents });
}

export async function POST(request: NextRequest) {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let raw: Record<string, unknown>;
    let filePath: string | null = null;
    let openDataPath: string | null = null;
    let fileSize: number | null = null;

    if (contentType.includes("multipart/form-data")) {
      const fd = await request.formData();
      raw = {
        dipNumber: String(fd.get("dipNumber") || "") || null,
        title: String(fd.get("title") || ""),
        category: String(fd.get("category") || "BERKALA"),
        sectionGroup: String(fd.get("sectionGroup") || "KELEMBAGAAN_UMUM"),
        summary: String(fd.get("summary") || ""),
        ownerUnitText: String(fd.get("ownerUnitText") || ""),
        bapendaUnitId: String(fd.get("bapendaUnitId") || "") || null,
        responsibleRole: String(fd.get("responsibleRole") || ""),
        creationPeriod: String(fd.get("creationPeriod") || ""),
        availableFormat: String(fd.get("availableFormat") || "Digital (PDF)"),
        retentionPeriod: String(fd.get("retentionPeriod") || "Selama berlaku"),
        year: Number(fd.get("year") || new Date().getFullYear()),
        externalUrl: String(fd.get("externalUrl") || "") || null,
        isUrgentBanner: fd.get("isUrgentBanner") === "true",
      };
      const pdfFile = fd.get("file");
      if (pdfFile instanceof File && pdfFile.size > 0) {
        const saved = await saveUploadedFile({
          file: pdfFile,
          scope: "public",
          folder: "dip",
        });
        filePath = saved.relativePath;
        fileSize = saved.size;
      }
      const openFile = fd.get("openDataFile");
      if (openFile instanceof File && openFile.size > 0) {
        const saved = await saveUploadedFile({
          file: openFile,
          scope: "public",
          folder: "opendata",
          allowOpenData: true,
        });
        openDataPath = saved.relativePath;
      }
    } else {
      raw = await request.json();
    }

    const parsed = documentCreateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data DIP belum lengkap." },
        { status: 400 }
      );
    }

    const created = await prisma.publicDocument.create({
      data: {
        ...parsed.data,
        externalUrl: parsed.data.externalUrl || null,
        slug: slugify(parsed.data.title),
        filePath,
        openDataPath,
        fileSize,
      },
    });

    await recordAuditLog({
      userId: session!.userId,
      action: "CREATE_PUBLIC_DOCUMENT",
      entity: "PUBLIC_DOCUMENT",
      entityId: created.id,
      detail: { title: created.title, category: created.category },
    });

    return NextResponse.json({ document: created }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Gagal menyimpan dokumen DIP.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
