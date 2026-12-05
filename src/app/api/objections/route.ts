import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { objectionSchema } from "@/lib/validators";
import { saveUploadedFile } from "@/lib/storage";
import { addWorkingDays, SLA_WORKING_DAYS } from "@/lib/sla";
import { getActiveHolidaySet } from "@/lib/holidays";
import { dispatchTicketNotification } from "@/lib/notify";
import { checkRateLimit } from "@/lib/rate-limit";

async function generateObjectionNo(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `KBR-BAPENDA/${year}/`;
  const count = await prisma.objection.count({
    where: { objectionNo: { startsWith: prefix } },
  });
  return `${prefix}${String(count + 1).padStart(4, "0")}`;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`obj:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pengiriman. Mohon tunggu sebentar." },
      { status: 429 }
    );
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let raw: Record<string, unknown>;
    let powerOfAttorneyPath: string | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      raw = {
        relatedRegNo: String(formData.get("relatedRegNo") || ""),
        requestedInfoSummary: String(formData.get("requestedInfoSummary") || "") || null,
        purposeSummary: String(formData.get("purposeSummary") || "") || null,
        applicantName: String(formData.get("applicantName") || ""),
        email: String(formData.get("email") || ""),
        phone: String(formData.get("phone") || ""),
        address: String(formData.get("address") || ""),
        occupation: String(formData.get("occupation") || "") || null,
        isRepresented: formData.get("isRepresented") === "true",
        representativeInfo: String(formData.get("representativeInfo") || "") || null,
        reasonCode: String(formData.get("reasonCode") || ""),
        casePosition: String(formData.get("casePosition") || ""),
      };
      const poaFile = formData.get("powerOfAttorneyFile");
      if (poaFile instanceof File && poaFile.size > 0) {
        const saved = await saveUploadedFile({
          file: poaFile,
          scope: "private",
          folder: "identities",
        });
        powerOfAttorneyPath = saved.relativePath;
      }
    } else {
      raw = await request.json();
    }

    const parsed = objectionSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data keberatan belum lengkap.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const linkedRequest = await prisma.infoRequest.findUnique({
      where: { registrationNo: parsed.data.relatedRegNo.toUpperCase() },
      select: { id: true, requestedInfo: true, purpose: true },
    });

    const now = new Date();
    const holidays = await getActiveHolidaySet();
    const objectionNo = await generateObjectionNo();
    const forwardingDueAt = addWorkingDays(
      now,
      SLA_WORKING_DAYS.FORWARD_OBJECTION_TO_PPID,
      holidays
    );
    const dueDate = addWorkingDays(
      now,
      SLA_WORKING_DAYS.OBJECTION_RESPONSE,
      holidays
    );

    const created = await prisma.objection.create({
      data: {
        ...parsed.data,
        relatedRegNo: parsed.data.relatedRegNo.toUpperCase(),
        infoRequestId: linkedRequest?.id ?? null,
        requestedInfoSummary:
          parsed.data.requestedInfoSummary || linkedRequest?.requestedInfo || null,
        purposeSummary:
          parsed.data.purposeSummary || linkedRequest?.purpose || null,
        powerOfAttorneyPath,
        objectionNo,
        status: "DIAJUKAN",
        forwardingDueAt,
        dueDate,
      },
      select: {
        id: true,
        objectionNo: true,
        relatedRegNo: true,
        applicantName: true,
        status: true,
        forwardingDueAt: true,
        dueDate: true,
        createdAt: true,
      },
    });

    await dispatchTicketNotification({
      event: "OBJECTION_CREATED",
      ticketNo: created.objectionNo,
      applicantName: created.applicantName,
      applicantEmail: parsed.data.email,
      status: "DIAJUKAN",
      summary: `Keberatan atas permohonan ${created.relatedRegNo} (Alasan ${parsed.data.reasonCode}) telah teregistrasi. Penerusan ke Atasan PPID maks. 1 HK & tanggapan tertulis maks. 30 HK.`,
      dueDateIso: created.dueDate.toISOString(),
    });

    return NextResponse.json(
      {
        message: "Pengajuan keberatan berhasil diregistrasi sesuai Permendagri No. 2/2026 (penerusan maks. 1 HK, tanggapan maks. 30 HK).",
        objection: created,
      },
      { status: 201 }
    );
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Gagal memproses pengajuan keberatan.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
