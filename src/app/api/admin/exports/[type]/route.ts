import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { canAccessRole, getCurrentSession, maskIdentityNumber, recordAuditLog } from "@/lib/auth";
import { buildCsv } from "@/lib/csv";
import { countWorkingDaysBetween } from "@/lib/sla";
import { OBJECTION_REASONS } from "@/lib/constants";

function fmtDate(d: Date | null | undefined): string {
  if (!d) return "-";
  return d.toISOString().slice(0, 10);
}

/**
 * Ekspor CSV Register Resmi sesuai Permendagri No. 2 Tahun 2026 & E-Monev KIP:
 * - requests   : Register Permintaan Informasi Publik (17 unsur wajib Pasal 14 a-q Permendagri 2/2026)
 * - objections : Register Keberatan Informasi Publik (10 unsur wajib Pasal 28 ayat 3 a-j Permendagri 2/2026)
 * - dip        : Tabel Daftar Informasi Publik (7 unsur wajib Lampiran I PerKI 1/2021)
 * - disputes   : Buku Register Sengketa Informasi Publik (SOP-03)
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ type: string }> }
) {
  const session = await getCurrentSession();
  if (!canAccessRole(session)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { type } = await context.params;
  let csv = "";
  let filename = `ekspor-${type}.csv`;

  if (type === "requests") {
    const items = await prisma.infoRequest.findMany({
      include: { assignedUnit: true },
      orderBy: { createdAt: "asc" },
    });
    const headers = [
      "a. Nomor Pendaftaran Permintaan",
      "b. Tanggal Permintaan",
      "c. Nama Lengkap Pemohon / Kuasanya",
      "d. NIK / No. Pengesahan Badan Hukum (Masking UU PDP)",
      "e. Alamat Pemohon",
      "f. Nomor Telepon / Email Pemohon",
      "g. Nomor Surat Kuasa Khusus",
      "h. Rincian Informasi yang Diminta",
      "i. Tujuan Penggunaan Informasi",
      "j. Status Informasi & Keputusan",
      "k. Format Informasi yang Dikuasai",
      "l. Media Penyampaian Permintaan",
      "m. Alasan Penolakan (Sebagian/Seluruhnya & SK DIK)",
      "n. Hari & Tanggal Pemberitahuan Tertulis",
      "o. Hari & Tanggal Pemberian Informasi",
      "p. Biaya & Cara Pembayaran Salinan",
      "q. Catatan Kelengkapan Permintaan",
    ];
    const rows = items.map((r) => [
      r.registrationNo,
      fmtDate(r.createdAt),
      r.isRepresented && r.representativeName
        ? `${r.applicantName} (${r.applicantType}) — Kuasa: ${r.representativeName}`
        : `${r.applicantName} (${r.applicantType})`,
      `${r.identityType}: ${maskIdentityNumber(r.identityNumber)}`,
      r.address,
      `${r.phone} / ${r.email}`,
      r.isRepresented ? r.powerOfAttorneyNo || "Terlampir (Arsip Privat)" : "-",
      r.requestedInfo,
      r.isAcademicResearch ? `[Karya Tulis Ilmiah/Penelitian] ${r.purpose}` : r.purpose,
      `${r.status}${r.decisionType ? ` (${r.decisionType})` : ""} — ${r.assignedUnit?.shortName ?? "Sekretariat"}`,
      r.infoFormatHeld || `${r.obtainMethod} (${r.copyDelivery})`,
      r.submissionChannel,
      r.rejectionReason
        ? `${r.rejectionReason}${r.linkedDikDecreeNo ? ` [SK: ${r.linkedDikDecreeNo}]` : ""}`
        : "-",
      fmtDate(r.writtenNoticeAt ?? r.completedAt),
      r.completedAt
        ? `${fmtDate(r.completedAt)} (${Math.max(1, countWorkingDaysBetween(r.createdAt, r.completedAt))} HK)`
        : `Dalam Proses (Tenggat: ${fmtDate(r.extendedDueDate ?? r.dueDate)})`,
      r.copyCostRp > 0 ? `Rp ${r.copyCostRp} (Tunai/Transfer Resmi)` : "Rp 0 (Gratis — Softcopy/Portal)",
      r.completenessNote ||
        (r.forwardedToPpidAt
          ? `Lengkap; Diteruskan PPID Pemda: ${fmtDate(r.forwardedToPpidAt)}`
          : "Tercatat dalam register"),
    ]);
    csv = buildCsv(headers, rows);
    filename = "register-permintaan-informasi-permendagri-2-2026-bapenda-kubar.csv";
  } else if (type === "objections") {
    const items = await prisma.objection.findMany({
      include: { infoRequest: { select: { requestedInfo: true, purpose: true } } },
      orderBy: { createdAt: "asc" },
    });
    const headers = [
      "a. Nomor Registrasi Pengajuan Keberatan",
      "b. Tanggal Diterimanya Keberatan",
      "c. Identitas Lengkap Pemohon Keberatan / Kuasa",
      "d. Nomor Pendaftaran Permintaan Informasi",
      "e. Informasi Publik yang Diminta",
      "f. Tujuan Penggunaan Informasi",
      "g. Alasan Pengajuan Keberatan (Pasal 22 Permendagri 2/2026)",
      "h. Keputusan Atasan PPID",
      "i. Hari & Tanggal Pemberian Tanggapan Keberatan",
      "j. Tanggapan dari Pemohon Informasi Publik",
    ];
    const rows = items.map((o) => {
      const reason =
        OBJECTION_REASONS.find((r) => r.code === o.reasonCode)?.label || o.reasonCode;
      return [
        o.objectionNo,
        fmtDate(o.createdAt),
        `${o.applicantName} | ${o.address} (${o.phone} / ${o.email})${o.isRepresented && o.representativeInfo ? ` — Kuasa: ${o.representativeInfo}` : ""}`,
        o.relatedRegNo,
        o.requestedInfoSummary || o.infoRequest?.requestedInfo || o.casePosition,
        o.purposeSummary || o.infoRequest?.purpose || "-",
        `[${o.reasonCode}] ${reason}`,
        `${o.status}${o.responseLetterNo ? ` [No. ${o.responseLetterNo}]` : ""}: ${o.responseNote ?? "Dalam Proses (SLA 30 HK)"}`,
        o.respondedAt
          ? fmtDate(o.respondedAt)
          : `Tenggat: ${fmtDate(o.dueDate)} (Penerusan 1 HK: ${fmtDate(o.forwardedToPpidAt ?? o.forwardingDueAt)})`,
        o.applicantResponseNote || "-",
      ];
    });
    csv = buildCsv(headers, rows);
    filename = "register-keberatan-permendagri-2-2026-bapenda-kubar.csv";
  } else if (type === "dip") {
    const docs = await prisma.publicDocument.findMany({
      where: { isPublished: true },
      orderBy: [{ category: "asc" }, { dipNumber: "asc" }],
    });
    const headers = [
      "1. Nomor",
      "2. Ringkasan Isi Informasi",
      "3. Pejabat/Unit/Satker Penguasai Informasi",
      "4. Penanggung Jawab Pembuatan/Penerbitan",
      "5. Waktu dan Tempat Pembuatan",
      "6. Bentuk Informasi yang Tersedia",
      "7. Jangka Waktu Penyimpanan / Retensi Arsip",
      "Klasifikasi Informasi",
    ];
    const rows = docs.map((d, idx) => [
      d.dipNumber || String(idx + 1),
      `${d.title} — ${d.summary}`,
      d.ownerUnitText,
      d.responsibleRole,
      d.creationPeriod,
      d.availableFormat,
      d.retentionPeriod,
      d.category,
    ]);
    csv = buildCsv(headers, rows);
    filename = "daftar-informasi-publik-bapenda-kubar-2026.csv";
  } else if (type === "disputes") {
    const disputes = await prisma.disputeCase.findMany({
      include: { objection: true },
      orderBy: { createdAt: "asc" },
    });
    const headers = [
      "Nomor Register Sengketa KI",
      "Nomor Keberatan",
      "Nama Pemohon",
      "Komisi Informasi",
      "Ringkasan Pokok Sengketa",
      "Status",
      "Jadwal Sidang",
      "Amar Putusan",
      "Dimasukkan ke DIP",
    ];
    const rows = disputes.map((d) => [
      d.disputeRegNo,
      d.objection?.objectionNo ?? "-",
      d.applicantName,
      d.commissionName,
      d.summary,
      d.status,
      d.hearingSchedule ?? "-",
      d.decisionSummary ?? "-",
      d.addedToDip ? "Ya" : "Tidak",
    ]);
    csv = buildCsv(headers, rows);
    filename = "buku-register-sengketa-bapenda-kubar.csv";
  } else {
    return NextResponse.json({ error: "Jenis ekspor tidak dikenal." }, { status: 400 });
  }

  await recordAuditLog({
    userId: session!.userId,
    action: `EXPORT_CSV_${type.toUpperCase()}`,
    entity: "EXPORT",
    entityId: type,
  });

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
