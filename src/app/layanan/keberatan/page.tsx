"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Printer, ShieldAlert } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import { OBJECTION_REASONS } from "@/lib/constants";

interface ObjectionReceipt {
  objectionNo: string;
  relatedRegNo: string;
  applicantName: string;
  forwardingDueAt?: string | null;
  dueDate: string;
  createdAt: string;
}

export default function KeberatanPage() {
  const [relatedRegNo, setRelatedRegNo] = useState("");
  const [requestedInfoSummary, setRequestedInfoSummary] = useState("");
  const [purposeSummary, setPurposeSummary] = useState("");
  const [applicantName, setApplicantName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [occupation, setOccupation] = useState("");
  const [reasonCode, setReasonCode] = useState("A");
  const [casePosition, setCasePosition] = useState("");
  const [isRepresented, setIsRepresented] = useState(false);
  const [representativeInfo, setRepresentativeInfo] = useState("");
  const [poaFile, setPoaFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<ObjectionReceipt | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("relatedRegNo", relatedRegNo);
      if (requestedInfoSummary) fd.append("requestedInfoSummary", requestedInfoSummary);
      if (purposeSummary) fd.append("purposeSummary", purposeSummary);
      fd.append("applicantName", applicantName);
      fd.append("email", email);
      fd.append("phone", phone);
      fd.append("address", address);
      fd.append("occupation", occupation);
      fd.append("reasonCode", reasonCode);
      fd.append("casePosition", casePosition);
      fd.append("isRepresented", String(isRepresented));
      if (isRepresented) {
        fd.append("representativeInfo", representativeInfo);
        if (poaFile) fd.append("powerOfAttorneyFile", poaFile);
      }

      const res = await fetch("/api/objections", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim keberatan.");
      } else {
        setReceipt(data.objection);
      }
    } catch {
      setError("Terjadi gangguan jaringan saat mengirim keberatan.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Layanan PPID</span>
            <span>/</span>
            <span>Pengajuan Keberatan</span>
          </div>
          <h1>Formulir Pengajuan Keberatan Informasi Publik (Permendagri No. 2/2026)</h1>
          <p>
            Sesuai Pasal 22–30 Permendagri No. 2/2026 &amp; SOP-02: diajukan paling
            lambat 30 hari kerja sejak alasan keberatan ditemukan; PPID Pelaksana
            meneruskan ke PPID/Atasan PPID paling lambat <strong>1 hari kerja</strong>{" "}
            (Pasal 23 ayat 3), dan tanggapan tertulis diberikan paling lambat{" "}
            <strong>30 hari kerja</strong> sejak teregistrasi.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "900px" }}>
          {receipt ? (
            <div className="card" style={{ borderColor: "var(--brand-700)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <CheckCircle2 size={32} color="var(--success-700)" />
                <div>
                  <h2 style={{ fontSize: "1.3rem" }}>Tanda Bukti Penerimaan Pengajuan Keberatan</h2>
                  <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
                    Tercatat pada Register Keberatan 10 Unsur (Pasal 28 Permendagri 2/2026 &amp; SOP-02)
                  </p>
                </div>
              </div>
              <div className="alert alert-success" style={{ marginBottom: "1rem" }}>
                Nomor Registrasi Keberatan Anda:
                <div style={{ fontSize: "1.4rem", fontWeight: 800, marginTop: "0.35rem" }}>
                  {receipt.objectionNo}
                </div>
              </div>
              <div className="grid-2" style={{ marginBottom: "1.25rem", fontSize: "0.9rem" }}>
                <div><strong>Nomor Permohonan Terkait:</strong> {receipt.relatedRegNo}</div>
                <div><strong>Pemohon:</strong> {receipt.applicantName}</div>
                <div>
                  <strong>Batas Penerusan ke PPID/Atasan PPID (1 HK — Pasal 23 ayat 3):</strong>{" "}
                  {receipt.forwardingDueAt
                    ? new Date(receipt.forwardingDueAt).toLocaleDateString("id-ID")
                    : "Maks. 1 Hari Kerja"}
                </div>
                <div>
                  <strong>Batas Tanggapan Atasan PPID (30 HK):</strong>{" "}
                  {new Date(receipt.dueDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>
              <div className="no-print" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                  <Printer size={16} /> Cetak Bukti Keberatan
                </button>
                <Link href="/layanan/cek-status" className="btn btn-outline">
                  Lacak Status Keberatan
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="alert alert-info" style={{ marginBottom: "1.25rem" }}>
                <strong>Ketentuan Musyawarah (Pasal 22 ayat 6 Permendagri 2/2026):</strong>{" "}
                Pengajuan keberatan dengan alasan <strong>B s.d. G</strong> (non-pengecualian)
                dapat diselesaikan secara musyawarah oleh kedua belah pihak.
              </div>

              {error && (
                <div className="alert alert-danger" role="alert" style={{ marginBottom: "1.25rem" }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="card">
                <div className="form-grid" style={{ marginBottom: "1.5rem" }}>
                  <div className="form-field">
                    <label htmlFor="relatedRegNo" className="form-label">
                      Nomor Pendaftaran Permohonan Informasi{" "}
                      <span className="form-required">*</span>
                    </label>
                    <input
                      id="relatedRegNo"
                      required
                      className="form-input"
                      placeholder="Contoh: PPID-BAPENDA/2026/0003"
                      value={relatedRegNo}
                      onChange={(e) => setRelatedRegNo(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="applicantName" className="form-label">
                      Nama Pemohon Keberatan <span className="form-required">*</span>
                    </label>
                    <input
                      id="applicantName"
                      required
                      className="form-input"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="email" className="form-label">
                      Email <span className="form-required">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone" className="form-label">
                      Nomor Telepon / WhatsApp <span className="form-required">*</span>
                    </label>
                    <input
                      id="phone"
                      required
                      className="form-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="occupation" className="form-label">
                      Pekerjaan
                    </label>
                    <input
                      id="occupation"
                      className="form-input"
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="address" className="form-label">
                      Alamat Lengkap <span className="form-required">*</span>
                    </label>
                    <input
                      id="address"
                      required
                      className="form-input"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="requestedInfoSummary" className="form-label">
                      Informasi Publik yang Diminta (Pasal 28 ayat 3e — opsional jika tiket cocok)
                    </label>
                    <input
                      id="requestedInfoSummary"
                      className="form-input"
                      placeholder="Otomatis terisi dari nomor permohonan jika tersedia"
                      value={requestedInfoSummary}
                      onChange={(e) => setRequestedInfoSummary(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="purposeSummary" className="form-label">
                      Tujuan Penggunaan Informasi (Pasal 25 &amp; 28 ayat 3f)
                    </label>
                    <input
                      id="purposeSummary"
                      className="form-input"
                      placeholder="Tujuan penggunaan informasi publik"
                      value={purposeSummary}
                      onChange={(e) => setPurposeSummary(e.target.value)}
                    />
                  </div>

                  <div className="form-field full">
                    <label className="form-label">
                      Alasan Pengajuan Keberatan (Pasal 22 ayat 1 Permendagri 2/2026 &amp; Pasal 35 UU KIP){" "}
                      <span className="form-required">*</span>
                    </label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.25rem" }}>
                      {OBJECTION_REASONS.map((r) => (
                        <label
                          key={r.code}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.6rem",
                            padding: "0.65rem 0.85rem",
                            borderRadius: "var(--radius-sm)",
                            border:
                              reasonCode === r.code
                                ? "1px solid var(--brand-700)"
                                : "1px solid var(--border-light)",
                            background:
                              reasonCode === r.code
                                ? "var(--brand-50)"
                                : "var(--surface-card)",
                            fontSize: "0.86rem",
                            cursor: "pointer",
                          }}
                        >
                          <input
                            type="radio"
                            name="reasonCode"
                            value={r.code}
                            checked={reasonCode === r.code}
                            onChange={(e) => setReasonCode(e.target.value)}
                            style={{ marginTop: 3 }}
                          />
                          <span>
                            <strong>[{r.code}]</strong> {r.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-field full">
                    <label htmlFor="casePosition" className="form-label">
                      Kasus Posisi / Uraian Keberatan <span className="form-required">*</span>
                    </label>
                    <textarea
                      id="casePosition"
                      rows={4}
                      required
                      className="form-textarea"
                      placeholder="Jelaskan kronologi permohonan awal dan alasan keberatan Anda..."
                      value={casePosition}
                      onChange={(e) => setCasePosition(e.target.value)}
                    />
                  </div>

                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.88rem", fontWeight: 600 }}>
                      <input
                        type="checkbox"
                        checked={isRepresented}
                        onChange={(e) => setIsRepresented(e.target.checked)}
                      />
                      Keberatan dikuasakan (lampirkan identitas kuasa &amp; Surat Kuasa Khusus bermeterai)
                    </label>
                  </div>

                  {isRepresented && (
                    <>
                      <div className="form-field">
                        <label htmlFor="repInfo" className="form-label">
                          Nama &amp; Kontak Penerima Kuasa
                        </label>
                        <input
                          id="repInfo"
                          className="form-input"
                          value={representativeInfo}
                          onChange={(e) => setRepresentativeInfo(e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="poaObjFile" className="form-label">
                          Unggah Surat Kuasa Bermeterai (PDF/JPG/PNG)
                        </label>
                        <input
                          id="poaObjFile"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="form-input"
                          onChange={(e) => setPoaFile(e.target.files?.[0] || null)}
                        />
                      </div>
                    </>
                  )}
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button type="submit" className="btn btn-gold" disabled={submitting}>
                    <ShieldAlert size={17} />
                    {submitting ? "Meregistrasi Keberatan..." : "Kirim Pengajuan Keberatan"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
