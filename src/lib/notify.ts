/**
 * Modul Notifikasi Opsional (Email via Resend API & Webhook WA/Slack/Telegram).
 *
 * - Jika `RESEND_API_KEY` diisi: otomatis mengirim email bukti registrasi & pembaruan status ke pemohon,
 *   serta notifikasi tiket masuk baru ke `PPID_ALERT_EMAIL`.
 * - Jika `NOTIFY_WEBHOOK_URL` diisi: mengirim payload JSON ke gateway WhatsApp (Fonnte/Wablas/n8n) atau Telegram/Slack.
 * - Jika tidak dikonfigurasi (mode uji coba/lokal): tidak error dan tidak menghambat proses pendaftaran tiket.
 */

interface NotificationPayload {
  event:
    | "REQUEST_CREATED"
    | "REQUEST_UPDATED"
    | "OBJECTION_CREATED"
    | "OBJECTION_UPDATED";
  ticketNo: string;
  applicantName: string;
  applicantEmail?: string | null;
  status: string;
  summary: string;
  dueDateIso?: string;
}

async function sendResendEmail(params: {
  to: string;
  subject: string;
  html: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const from =
    process.env.MAIL_FROM ||
    "PPID Pelaksana Bapenda Kubar <noreply@bapenda.kutaibaratkab.go.id>";
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Non-blocking: kegagalan kirim email tidak boleh menggagalkan pencatatan tiket
  }
}

async function sendWebhook(payload: NotificationPayload) {
  const webhookUrl = process.env.NOTIFY_WEBHOOK_URL;
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "PPID-BAPENDA-KUBAR",
        timestamp: new Date().toISOString(),
        ...payload,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Non-blocking
  }
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function dispatchTicketNotification(
  payload: NotificationPayload
): Promise<void> {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://ppid-bapenda.kutaibaratkab.go.id";
  const trackUrl = `${siteUrl.replace(/\/$/, "")}/layanan/cek-status`;
  const dueText = payload.dueDateIso
    ? new Date(payload.dueDateIso).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";
  const safeName = escapeHtml(payload.applicantName);
  const safeTicket = escapeHtml(payload.ticketNo);
  const safeStatus = escapeHtml(payload.status);
  const safeSummary = escapeHtml(payload.summary);
  const safeDue = escapeHtml(dueText);

  const tasks: Promise<unknown>[] = [sendWebhook(payload)];

  if (payload.applicantEmail) {
    const subjectMap: Record<NotificationPayload["event"], string> = {
      REQUEST_CREATED: `[PPID Bapenda Kubar] Bukti Registrasi Permohonan ${payload.ticketNo}`,
      REQUEST_UPDATED: `[PPID Bapenda Kubar] Pembaruan Status Permohonan ${payload.ticketNo} (${payload.status})`,
      OBJECTION_CREATED: `[PPID Bapenda Kubar] Bukti Registrasi Keberatan ${payload.ticketNo}`,
      OBJECTION_UPDATED: `[PPID Bapenda Kubar] Pembaruan Tanggapan Keberatan ${payload.ticketNo} (${payload.status})`,
    };

    tasks.push(
      sendResendEmail({
        to: payload.applicantEmail,
        subject: subjectMap[payload.event],
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;color:#102119;line-height:1.5;">
            <div style="background:#0b5a32;color:#fff;padding:14px 18px;border-radius:8px 8px 0 0;">
              <strong>PPID Pelaksana Bapenda Kabupaten Kutai Barat</strong>
            </div>
            <div style="border:1px solid #d7e2dc;padding:18px;border-radius:0 0 8px 8px;">
              <p>Yth. <strong>${safeName}</strong>,</p>
              <p>Tercatat pembaruan layanan informasi publik Anda dengan rincian:</p>
              <ul>
                <li><strong>Nomor Registrasi:</strong> ${safeTicket}</li>
                <li><strong>Status:</strong> ${safeStatus}</li>
                <li><strong>Batas Waktu SLA:</strong> ${safeDue}</li>
              </ul>
              <p><strong>Keterangan:</strong> ${safeSummary}</p>
              <p>Pantau progres atau unduh berkas jawaban resmi melalui halaman <a href="${trackUrl}">${trackUrl}</a>.</p>
              <hr style="border:none;border-top:1px solid #e5ece8;margin:16px 0;" />
              <small style="color:#5a6e62;">Pesan otomatis sesuai Permendagri Nomor 2 Tahun 2026 &amp; UU No. 14/2008. Layanan informasi elektronik bersifat GRATIS.</small>
            </div>
          </div>
        `,
      })
    );
  }

  const alertEmail = process.env.PPID_ALERT_EMAIL;
  if (
    alertEmail &&
    (payload.event === "REQUEST_CREATED" || payload.event === "OBJECTION_CREATED")
  ) {
    tasks.push(
      sendResendEmail({
        to: alertEmail,
        subject: `[Tiket Masuk PPID] ${payload.ticketNo} — ${payload.applicantName}`,
        html: `
          <p><strong>Tiket layanan baru masuk di Portal PPID Bapenda Kutai Barat:</strong></p>
          <ul>
            <li>Nomor: <strong>${safeTicket}</strong></li>
            <li>Pemohon: ${safeName}</li>
            <li>Batas SLA: ${safeDue}</li>
            <li>Ringkasan: ${safeSummary}</li>
          </ul>
          <p>Segera tindak lanjuti pada Dasbor Admin (${siteUrl}/admin) sesuai tenggat penerusan 3 HK (permohonan) / 1 HK (keberatan).</p>
        `,
      })
    );
  }

  await Promise.allSettled(tasks);
}
