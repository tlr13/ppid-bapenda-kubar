import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { statusCheckSchema } from "@/lib/validators";
import { evaluateSla } from "@/lib/sla";
import { checkRateLimit } from "@/lib/rate-limit";
import { OBJECTION_REASONS } from "@/lib/constants";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`track:${ip}`, 25, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan pencarian. Tunggu 1 menit." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = statusCheckSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Input pencarian tidak valid." },
      { status: 400 }
    );
  }

  const ticketNo = parsed.data.ticketNo.toUpperCase();
  const verifier = parsed.data.verifier.toLowerCase();

  // Cek di Permohonan Informasi terlebih dahulu
  const reqRecord = await prisma.infoRequest.findUnique({
    where: { registrationNo: ticketNo },
    include: {
      assignedUnit: { select: { name: true, shortName: true } },
      logs: {
        where: { isPublic: true },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (reqRecord) {
    const emailMatch = reqRecord.email.toLowerCase() === verifier;
    const last4Match =
      verifier.length === 4 &&
      reqRecord.identityNumber.slice(-4).toLowerCase() === verifier;

    if (!emailMatch && !last4Match) {
      return NextResponse.json(
        {
          error:
            "Verifikasi gagal. Pastikan alamat email atau 4 digit terakhir NIK/Identitas sesuai saat pendaftaran.",
        },
        { status: 403 }
      );
    }

    const activeDue = reqRecord.extendedDueDate ?? reqRecord.dueDate;
    const isCompleted = [
      "SELESAI",
      "DITOLAK",
      "DIKABULKAN_SEPENUHNYA",
      "DIKABULKAN_SEBAGIAN",
      "TIDAK_DITINDAKLANJUTI",
    ].includes(reqRecord.status);

    return NextResponse.json({
      type: "PERMOHONAN",
      ticket: {
        registrationNo: reqRecord.registrationNo,
        applicantName: reqRecord.applicantName,
        applicantType: reqRecord.applicantType,
        requestedInfo: reqRecord.requestedInfo,
        obtainMethod: reqRecord.obtainMethod,
        copyDelivery: reqRecord.copyDelivery,
        status: reqRecord.status,
        assignedUnit: reqRecord.assignedUnit?.name ?? "Sekretariat PPID Bapenda",
        createdAt: reqRecord.createdAt,
        completenessDueAt: reqRecord.completenessDueAt,
        correctionDueAt: reqRecord.correctionDueAt,
        dueDate: reqRecord.dueDate,
        extendedDueDate: reqRecord.extendedDueDate,
        extensionReason: reqRecord.extensionReason,
        decisionType: reqRecord.decisionType,
        rejectionReason: reqRecord.rejectionReason,
        linkedDikDecreeNo: reqRecord.linkedDikDecreeNo,
        isPartiallyRedacted: reqRecord.isPartiallyRedacted,
        copyCostRp: reqRecord.copyCostRp,
        responseSummary: reqRecord.responseSummary,
        hasResponseFile: Boolean(reqRecord.responseFilePath),
        completedAt: reqRecord.completedAt,
        sla: evaluateSla(activeDue, isCompleted),
        logs: reqRecord.logs,
      },
    });
  }

  // Cek di Keberatan
  const objRecord = await prisma.objection.findUnique({
    where: { objectionNo: ticketNo },
  });

  if (objRecord) {
    const emailMatch = objRecord.email.toLowerCase() === verifier;
    const phoneLast4 =
      verifier.length === 4 && objRecord.phone.slice(-4).toLowerCase() === verifier;

    if (!emailMatch && !phoneLast4) {
      return NextResponse.json(
        {
          error:
            "Verifikasi gagal. Masukkan email atau 4 digit terakhir nomor HP yang didaftarkan saat pengajuan keberatan.",
        },
        { status: 403 }
      );
    }

    const isCompleted = ["SELESAI", "DIKABULKAN_SEPENUHNYA", "DIKABULKAN_SEBAGIAN", "DITOLAK"].includes(
      objRecord.status
    );
    const reasonLabel =
      OBJECTION_REASONS.find((r) => r.code === objRecord.reasonCode)?.label ||
      objRecord.reasonCode;

    return NextResponse.json({
      type: "KEBERATAN",
      objection: {
        objectionNo: objRecord.objectionNo,
        relatedRegNo: objRecord.relatedRegNo,
        applicantName: objRecord.applicantName,
        reasonCode: objRecord.reasonCode,
        reasonLabel,
        casePosition: objRecord.casePosition,
        status: objRecord.status,
        createdAt: objRecord.createdAt,
        dueDate: objRecord.dueDate,
        responseLetterNo: objRecord.responseLetterNo,
        responseNote: objRecord.responseNote,
        linkedDikDecreeNo: objRecord.linkedDikDecreeNo,
        respondedAt: objRecord.respondedAt,
        sla: evaluateSla(objRecord.dueDate, isCompleted),
      },
    });
  }

  return NextResponse.json(
    {
      error:
        "Nomor registrasi tidak ditemukan. Periksa kembali format seperti PPID-BAPENDA/2026/0001 atau KBR-BAPENDA/2026/0001.",
    },
    { status: 404 }
  );
}
