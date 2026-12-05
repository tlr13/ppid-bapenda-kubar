import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { infoRequestSchema } from "@/lib/validators";
import { saveUploadedFile } from "@/lib/storage";
import { addWorkingDays, SLA_WORKING_DAYS } from "@/lib/sla";
import { getActiveHolidaySet } from "@/lib/holidays";
import { dispatchTicketNotification } from "@/lib/notify";
import { checkRateLimit } from "@/lib/rate-limit";

async function generateRegistrationNo(): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `PPID-BAPENDA/${year}/`;
  const count = await prisma.infoRequest.count({
    where: { registrationNo: { startsWith: prefix } },
  });
  return `${prefix}${String(count + 1).padStart(4, "0")}`;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`req:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan dalam waktu singkat. Coba lagi 1 menit." },
      { status: 429 }
    );
  }

  try {
    const formData = await request.formData();
    const raw = {
      submissionChannel: String(formData.get("submissionChannel") || "ONLINE_WEB"),
      applicantType: String(formData.get("applicantType") || "PERORANGAN"),
      applicantName: String(formData.get("applicantName") || ""),
      identityType: String(formData.get("identityType") || "KTP"),
      identityNumber: String(formData.get("identityNumber") || ""),
      isRepresented: formData.get("isRepresented") === "true",
      representativeName: String(formData.get("representativeName") || "") || null,
      powerOfAttorneyNo: String(formData.get("powerOfAttorneyNo") || "") || null,
      isAcademicResearch: formData.get("isAcademicResearch") === "true",
      needsAccessibility: formData.get("needsAccessibility") === "true",
      accessibilityNote: String(formData.get("accessibilityNote") || "") || null,
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      address: String(formData.get("address") || ""),
      occupation: String(formData.get("occupation") || "") || null,
      requestedInfo: String(formData.get("requestedInfo") || ""),
      purpose: String(formData.get("purpose") || ""),
      obtainMethod: String(formData.get("obtainMethod") || "Mendapat Salinan"),
      copyDelivery: String(formData.get("copyDelivery") || "Unduh Portal"),
    };

    const parsed = infoRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data formulir belum valid.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    // Pasal 9 ayat (4c, 5c, 6b) Permendagri No. 2/2026:
    // Pada Sistem Informasi Pengelolaan Layanan Informasi Publik daring, pengisian NIK/No. Akta sudah sah,
    // sedangkan unggah scan identitas sangat dianjurkan & wajib jika melalui saluran non-daring.
    let identityFilePath: string | null = null;
    const identityFile = formData.get("identityFile");
    if (identityFile instanceof File && identityFile.size > 0) {
      const savedIdentity = await saveUploadedFile({
        file: identityFile,
        scope: "private",
        folder: "identities",
      });
      identityFilePath = savedIdentity.relativePath;
    } else if (parsed.data.submissionChannel !== "ONLINE_WEB") {
      return NextResponse.json(
        {
          error:
            "Lampiran identitas (KTP / Suket / Akta Badan Hukum) wajib diunggah untuk permohonan non-daring.",
        },
        { status: 400 }
      );
    }

    let powerOfAttorneyPath: string | null = null;
    const poaFile = formData.get("powerOfAttorneyFile");
    if (parsed.data.isRepresented) {
      if (!(poaFile instanceof File) || poaFile.size === 0) {
        return NextResponse.json(
          {
            error:
              "Surat Kuasa Khusus wajib dilampirkan apabila permohonan dikuasakan (Pasal 9 ayat 8 Permendagri 2/2026).",
          },
          { status: 400 }
        );
      }
      const savedPoa = await saveUploadedFile({
        file: poaFile,
        scope: "private",
        folder: "identities",
      });
      powerOfAttorneyPath = savedPoa.relativePath;
    }

    // Pasal 9 ayat (7) Permendagri No. 2/2026: Tujuan Penulisan Karya Tulis Ilmiah / Penelitian
    let researchLetterPath: string | null = null;
    const researchFile = formData.get("researchLetterFile");
    if (parsed.data.isAcademicResearch) {
      if (!(researchFile instanceof File) || researchFile.size === 0) {
        return NextResponse.json(
          {
            error:
              "Sesuai Pasal 9 ayat (7) Permendagri No. 2/2026, permohonan untuk karya tulis ilmiah/penelitian wajib melampirkan Surat Pengantar Perguruan Tinggi atau Surat Izin Penelitian.",
          },
          { status: 400 }
        );
      }
      const savedResearch = await saveUploadedFile({
        file: researchFile,
        scope: "private",
        folder: "identities",
      });
      researchLetterPath = savedResearch.relativePath;
    }

    const now = new Date();
    const holidays = await getActiveHolidaySet();
    const registrationNo = await generateRegistrationNo();
    const forwardingDueAt = addWorkingDays(
      now,
      SLA_WORKING_DAYS.FORWARD_REQUEST_TO_PPID,
      holidays
    );
    const completenessDueAt = addWorkingDays(
      now,
      SLA_WORKING_DAYS.COMPLETENESS_CHECK,
      holidays
    );
    const dueDate = addWorkingDays(
      now,
      SLA_WORKING_DAYS.REQUEST_FULFILLMENT,
      holidays
    );

    const created = await prisma.infoRequest.create({
      data: {
        ...parsed.data,
        registrationNo,
        identityFilePath,
        powerOfAttorneyPath,
        researchLetterPath,
        status: "DIAJUKAN",
        forwardingDueAt,
        completenessDueAt,
        completenessNote: "Menunggu verifikasi kelengkapan & kewenangan (maks. 3 HK — Pasal 15 Permendagri 2/2026).",
        dueDate,
        logs: {
          create: {
            status: "DIAJUKAN",
            note: "Permohonan Informasi Publik diterima melalui Sistem Informasi Pengelolaan Layanan Informasi Publik PPID Bapenda (Permendagri No. 2/2026) dan tercatat pada Buku Register Permintaan (Hari H).",
            actorName: "Sistem Portal PPID",
            isPublic: true,
          },
        },
      },
      select: {
        id: true,
        registrationNo: true,
        applicantName: true,
        status: true,
        forwardingDueAt: true,
        completenessDueAt: true,
        dueDate: true,
        createdAt: true,
      },
    });

    await dispatchTicketNotification({
      event: "REQUEST_CREATED",
      ticketNo: created.registrationNo,
      applicantName: created.applicantName,
      applicantEmail: parsed.data.email,
      status: "DIAJUKAN",
      summary: `Permohonan informasi "${parsed.data.requestedInfo.slice(0, 140)}" telah tercatat. Penerusan ke PPID Pemda maks. 3 HK & pemberitahuan tertulis maks. 10 HK.`,
      dueDateIso: created.dueDate.toISOString(),
    });

    return NextResponse.json(
      {
        message: "Permohonan informasi berhasil teregistrasi sesuai Permendagri No. 2/2026.",
        ticket: created,
      },
      { status: 201 }
    );
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Gagal memproses permohonan informasi.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
