import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, recordAuditLog } from "@/lib/auth";
import { adminRequestUpdateSchema } from "@/lib/validators";
import { addWorkingDays, evaluateSla, SLA_WORKING_DAYS } from "@/lib/sla";
import { getActiveHolidaySet } from "@/lib/holidays";
import { dispatchTicketNotification } from "@/lib/notify";
import { saveUploadedFile } from "@/lib/storage";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const record = await prisma.infoRequest.findUnique({
    where: { id },
    include: {
      assignedUnit: true,
      logs: { orderBy: { createdAt: "asc" } },
      objections: true,
    },
  });

  if (!record) {
    return NextResponse.json({ error: "Tiket tidak ditemukan." }, { status: 404 });
  }

  const activeDue = record.extendedDueDate ?? record.dueDate;
  const isCompleted = [
    "SELESAI",
    "DITOLAK",
    "DIKABULKAN_SEPENUHNYA",
    "DIKABULKAN_SEBAGIAN",
    "TIDAK_DITINDAKLANJUTI",
  ].includes(record.status);

  return NextResponse.json({
    request: {
      ...record,
      sla: evaluateSla(activeDue, isCompleted),
    },
  });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await prisma.infoRequest.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Tiket tidak ditemukan." }, { status: 404 });
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let body: Record<string, unknown>;
    let responseFilePath = existing.responseFilePath;

    if (contentType.includes("multipart/form-data")) {
      const fd = await request.formData();
      body = {
        status: String(fd.get("status") || existing.status),
        assignedUnitId: String(fd.get("assignedUnitId") || "") || null,
        note: String(fd.get("note") || ""),
        isPublicNote: fd.get("isPublicNote") !== "false",
        extendSevenDays: fd.get("extendSevenDays") === "true",
        extensionReason: String(fd.get("extensionReason") || "") || null,
        decisionType: String(fd.get("decisionType") || "") || null,
        rejectionReason: String(fd.get("rejectionReason") || "") || null,
        linkedDikDecreeNo: String(fd.get("linkedDikDecreeNo") || "") || null,
        isPartiallyRedacted: fd.get("isPartiallyRedacted") === "true",
        copyCostRp: Number(fd.get("copyCostRp") || 0),
        responseSummary: String(fd.get("responseSummary") || "") || null,
        infoFormatHeld: String(fd.get("infoFormatHeld") || "") || null,
        completenessNote: String(fd.get("completenessNote") || "") || null,
        markForwardedToPpid: fd.get("markForwardedToPpid") === "true",
        markWrittenNoticeSent: fd.get("markWrittenNoticeSent") === "true",
      };
      const respFile = fd.get("responseFile");
      if (respFile instanceof File && respFile.size > 0) {
        const saved = await saveUploadedFile({
          file: respFile,
          scope: "private",
          folder: "responses",
          allowOpenData: true,
        });
        responseFilePath = saved.relativePath;
      }
    } else {
      body = await request.json();
    }

    const parsed = adminRequestUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Pembaruan tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const now = new Date();
    const updateData: Record<string, unknown> = {
      status: d.status,
      assignedUnitId:
        d.assignedUnitId !== undefined ? d.assignedUnitId : existing.assignedUnitId,
      decisionType:
        d.decisionType !== undefined ? d.decisionType : existing.decisionType,
      rejectionReason:
        d.rejectionReason !== undefined ? d.rejectionReason : existing.rejectionReason,
      linkedDikDecreeNo:
        d.linkedDikDecreeNo !== undefined
          ? d.linkedDikDecreeNo
          : existing.linkedDikDecreeNo,
      isPartiallyRedacted:
        d.isPartiallyRedacted !== undefined
          ? d.isPartiallyRedacted
          : existing.isPartiallyRedacted,
      copyCostRp: d.copyCostRp !== undefined ? d.copyCostRp : existing.copyCostRp,
      responseSummary:
        d.responseSummary !== undefined ? d.responseSummary : existing.responseSummary,
      infoFormatHeld:
        d.infoFormatHeld !== undefined && d.infoFormatHeld
          ? d.infoFormatHeld
          : existing.infoFormatHeld,
      completenessNote:
        d.completenessNote !== undefined && d.completenessNote
          ? d.completenessNote
          : existing.completenessNote,
      responseFilePath,
    };

    if (d.markForwardedToPpid && !existing.forwardedToPpidAt) {
      updateData.forwardedToPpidAt = now;
    }

    if (d.markWrittenNoticeSent && !existing.writtenNoticeAt) {
      updateData.writtenNoticeAt = now;
    }

    const holidays = await getActiveHolidaySet();

    if (d.status === "TIDAK_LENGKAP" && !existing.correctionDueAt) {
      updateData.correctionDueAt = addWorkingDays(
        now,
        SLA_WORKING_DAYS.CORRECTION_DEADLINE,
        holidays
      );
    }

    // Perpanjangan +7 HK hanya boleh 1 kali (Pasal 18 ayat 7 Permendagri 2/2026 & Pasal 36 PerKI 1/2021)
    if (d.extendSevenDays || d.status === "DIPERPANJANG") {
      if (existing.extendedDueDate) {
        return NextResponse.json(
          {
            error:
              "Permohonan ini sudah pernah diperpanjang +7 hari kerja. Sesuai Pasal 18 ayat (7) Permendagri No. 2/2026 & Pasal 36 PerKI No. 1/2021, perpanjangan tidak dapat dilakukan lebih dari 1 kali.",
          },
          { status: 400 }
        );
      }
      updateData.extendedDueDate = addWorkingDays(
        existing.dueDate,
        SLA_WORKING_DAYS.REQUEST_EXTENSION,
        holidays
      );
      updateData.extensionReason = d.extensionReason || d.note;
      if (!existing.writtenNoticeAt) {
        updateData.writtenNoticeAt = now;
      }
    }

    if (
      ["SELESAI", "DITOLAK", "DIKABULKAN_SEPENUHNYA", "DIKABULKAN_SEBAGIAN"].includes(
        d.status
      )
    ) {
      updateData.completedAt = existing.completedAt ?? now;
      updateData.writtenNoticeAt = existing.writtenNoticeAt ?? now;
      if (
        ["DIKABULKAN_SEPENUHNYA", "DIKABULKAN_SEBAGIAN", "DITOLAK"].includes(d.status)
      ) {
        updateData.decisionType = d.status;
      }
    }

    const updated = await prisma.infoRequest.update({
      where: { id },
      data: {
        ...updateData,
        logs: {
          create: {
            status: d.status,
            note: d.note,
            actorName: `${session!.name} (${session!.ppidTeamGroup || session!.role})`,
            isPublic: d.isPublicNote,
          },
        },
      },
      include: {
        assignedUnit: true,
        logs: { orderBy: { createdAt: "asc" } },
      },
    });

    await recordAuditLog({
      userId: session!.userId,
      action: `UPDATE_REQUEST_${d.status}`,
      entity: "INFO_REQUEST",
      entityId: id,
      detail: {
        registrationNo: existing.registrationNo,
        status: d.status,
        assignedUnitId: d.assignedUnitId,
        extendSevenDays: d.extendSevenDays,
      },
    });

    await dispatchTicketNotification({
      event: "REQUEST_UPDATED",
      ticketNo: existing.registrationNo,
      applicantName: existing.applicantName,
      applicantEmail: existing.email,
      status: d.status,
      summary: d.responseSummary || d.note,
      dueDateIso: (updated.extendedDueDate ?? updated.dueDate).toISOString(),
    });

    return NextResponse.json({ request: updated });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Gagal memperbarui tiket.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
