"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SearchCheck, Download, Clock, ShieldAlert } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import {
  OBJECTION_STATUS_LABELS,
  REQUEST_STATUS_LABELS,
} from "@/lib/constants";

interface StatusResult {
  type: "PERMOHONAN" | "KEBERATAN";
  ticket?: {
    registrationNo: string;
    applicantName: string;
    applicantType: string;
    requestedInfo: string;
    obtainMethod: string;
    copyDelivery: string;
    status: string;
    assignedUnit: string;
    createdAt: string;
    dueDate: string;
    extendedDueDate: string | null;
    extensionReason: string | null;
    decisionType: string | null;
    rejectionReason: string | null;
    linkedDikDecreeNo: string | null;
    isPartiallyRedacted: boolean;
    copyCostRp: number;
    responseSummary: string | null;
    hasResponseFile: boolean;
    sla: { health: string; label: string };
    logs: { id: string; status: string; note: string; actorName: string; createdAt: string }[];
  };
  objection?: {
    objectionNo: string;
    relatedRegNo: string;
    applicantName: string;
    reasonCode: string;
    reasonLabel: string;
    casePosition: string;
    status: string;
    createdAt: string;
    dueDate: string;
    responseLetterNo: string | null;
    responseNote: string | null;
    linkedDikDecreeNo: string | null;
    sla: { health: string; label: string };
  };
}

export default function CekStatusPage() {
  const [ticketNo, setTicketNo] = useState("");
  const [verifier, setVerifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<StatusResult | null>(null);
  const isTrial = process.env.NEXT_PUBLIC_TRIAL_MODE === "true";

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch("/api/status-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketNo, verifier }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Tiket tidak ditemukan.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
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
            <span>Cek Status Tiket</span>
          </div>
          <h1>Cek Status Permohonan Informasi &amp; Pengajuan Keberatan</h1>
          <p>
            Masukkan Nomor Registrasi tiket dan alamat email (atau 4 digit terakhir
            NIK/HP) untuk melacak progres layanan secara aman sesuai UU PDP.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "880px" }}>
          <form onSubmit={handleSearch} className="card" style={{ marginBottom: "1.5rem" }}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="ticketNo" className="form-label">
                  Nomor Registrasi Tiket <span className="form-required">*</span>
                </label>
                <input
                  id="ticketNo"
                  required
                  className="form-input"
                  placeholder="PPID-BAPENDA/2026/0001 atau KBR-BAPENDA/2026/0001"
                  value={ticketNo}
                  onChange={(e) => setTicketNo(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="verifier" className="form-label">
                  Email atau 4 Digit Terakhir NIK/HP{" "}
                  <span className="form-required">*</span>
                </label>
                <input
                  id="verifier"
                  required
                  className="form-input"
                  placeholder="email@domain.com atau 0001"
                  value={verifier}
                  onChange={(e) => setVerifier(e.target.value)}
                />
              </div>
            </div>
            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "0.75rem",
              }}
            >
              {isTrial && (
                <div style={{ fontSize: "0.78rem", color: "var(--ink-500)" }}>
                  Contoh uji coba:{" "}
                  <button
                    type="button"
                    style={{ border: "none", background: "none", color: "var(--brand-700)", fontWeight: 700, cursor: "pointer", padding: 0 }}
                    onClick={() => {
                      setTicketNo("PPID-BAPENDA/2026/0001");
                      setVerifier("andi.pratama@example.id");
                    }}
                  >
                    PPID-BAPENDA/2026/0001
                  </button>{" "}
                  •{" "}
                  <button
                    type="button"
                    style={{ border: "none", background: "none", color: "var(--brand-700)", fontWeight: 700, cursor: "pointer", padding: 0 }}
                    onClick={() => {
                      setTicketNo("KBR-BAPENDA/2026/0001");
                      setVerifier("budi.santoso@example.id");
                    }}
                  >
                    KBR-BAPENDA/2026/0001
                  </button>
                </div>
              )}
              <button type="submit" className="btn btn-primary" disabled={loading}>
                <SearchCheck size={17} />
                {loading ? "Mencari..." : "Cek Status Tiket"}
              </button>
            </div>
          </form>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {result?.type === "PERMOHONAN" && result.ticket && (
            <div className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "1.25rem",
                  paddingBottom: "1rem",
                  borderBottom: "1px solid var(--border-light)",
                }}
              >
                <div>
                  <span className="badge badge-brand" style={{ marginBottom: "0.4rem" }}>
                    Permohonan Informasi (SOP-01)
                  </span>
                  <h2 style={{ fontSize: "1.35rem" }}>{result.ticket.registrationNo}</h2>
                  <p style={{ fontSize: "0.86rem", color: "var(--ink-600)" }}>
                    Pemohon: <strong>{result.ticket.applicantName}</strong> ({result.ticket.applicantType}) • Unit Penanggung Jawab:{" "}
                    <strong>{result.ticket.assignedUnit}</strong>
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.4rem" }}>
                  <span
                    className={`badge badge-${
                      REQUEST_STATUS_LABELS[result.ticket.status]?.tone || "info"
                    }`}
                  >
                    {REQUEST_STATUS_LABELS[result.ticket.status]?.label || result.ticket.status}
                  </span>
                  <span className="badge badge-neutral">
                    <Clock size={12} /> {result.ticket.sla.label}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase" }}>
                  Informasi yang Dimohon
                </div>
                <p style={{ marginTop: "0.25rem", fontSize: "0.94rem" }}>
                  {result.ticket.requestedInfo}
                </p>
              </div>

              {result.ticket.extensionReason && (
                <div className="alert alert-warning" style={{ marginBottom: "1rem" }}>
                  <strong>Perpanjangan Waktu Tertulis (+7 Hari Kerja):</strong>{" "}
                  {result.ticket.extensionReason} (Tenggat baru:{" "}
                  {new Date(result.ticket.extendedDueDate!).toLocaleDateString("id-ID")})
                </div>
              )}

              {result.ticket.responseSummary && (
                <div
                  className={`alert ${
                    result.ticket.status === "DITOLAK" ? "alert-danger" : "alert-success"
                  }`}
                  style={{ marginBottom: "1.25rem" }}
                >
                  <strong>Pemberitahuan Tertulis PPID Pelaksana (Lampiran VII):</strong>
                  <p style={{ marginTop: "0.3rem" }}>{result.ticket.responseSummary}</p>
                  {result.ticket.isPartiallyRedacted && (
                    <p style={{ marginTop: "0.35rem", fontSize: "0.82rem" }}>
                      Catatan: Dokumen diberikan dengan penghitaman/pengaburan sebagian
                      informasi yang dikecualikan sesuai Pasal 50 ayat (3) PerKI 1/2021.
                    </p>
                  )}
                  {result.ticket.linkedDikDecreeNo && (
                    <p style={{ marginTop: "0.35rem", fontSize: "0.82rem" }}>
                      Dasar Penolakan DIK: <strong>SK No. {result.ticket.linkedDikDecreeNo}</strong>.{" "}
                      <Link href="/informasi-publik/dikecualikan" style={{ textDecoration: "underline", fontWeight: 700 }}>
                        Lihat 7 DIK Final 2026
                      </Link>
                    </p>
                  )}
                  {result.ticket.hasResponseFile && (
                    <div style={{ marginTop: "0.75rem" }}>
                      <a
                        href={`/api/status-check/download?ticket=${encodeURIComponent(
                          result.ticket.registrationNo
                        )}&verifier=${encodeURIComponent(verifier)}`}
                        className="btn btn-primary btn-sm"
                      >
                        <Download size={14} /> Unduh Berkas Jawaban Resmi
                      </a>
                    </div>
                  )}
                </div>
              )}

              <h3 style={{ fontSize: "1rem", marginBottom: "0.9rem" }}>
                Linimasa Penanganan Permohonan
              </h3>
              <div className="timeline">
                {result.ticket.logs.map((log) => (
                  <div key={log.id} className="timeline-item">
                    <div style={{ fontSize: "0.76rem", color: "var(--ink-500)" }}>
                      {new Date(log.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}{" "}
                      • {log.actorName}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>
                      {REQUEST_STATUS_LABELS[log.status]?.label || log.status}
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>{log.note}</p>
                  </div>
                ))}
              </div>

              {result.ticket.status === "DITOLAK" && (
                <div style={{ marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid var(--border-light)" }}>
                  <Link href="/layanan/keberatan" className="btn btn-outline btn-sm">
                    <ShieldAlert size={15} /> Tidak Puas dengan Keputusan? Ajukan Keberatan (Maks. 30 HK)
                  </Link>
                </div>
              )}
            </div>
          )}

          {result?.type === "KEBERATAN" && result.objection && (
            <div className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "1rem",
                  paddingBottom: "1rem",
                  borderBottom: "1px solid var(--border-light)",
                }}
              >
                <div>
                  <span className="badge badge-gold" style={{ marginBottom: "0.4rem" }}>
                    Pengajuan Keberatan (SOP-02 • SLA 30 HK)
                  </span>
                  <h2 style={{ fontSize: "1.35rem" }}>{result.objection.objectionNo}</h2>
                  <p style={{ fontSize: "0.86rem", color: "var(--ink-600)" }}>
                    Terkait Permohonan: <strong>{result.objection.relatedRegNo}</strong> • Pemohon:{" "}
                    <strong>{result.objection.applicantName}</strong>
                  </p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.4rem" }}>
                  <span
                    className={`badge badge-${
                      OBJECTION_STATUS_LABELS[result.objection.status]?.tone || "info"
                    }`}
                  >
                    {OBJECTION_STATUS_LABELS[result.objection.status]?.label ||
                      result.objection.status}
                  </span>
                  <span className="badge badge-neutral">
                    <Clock size={12} /> {result.objection.sla.label}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: "1rem", fontSize: "0.9rem" }}>
                <strong>Alasan Keberatan [{result.objection.reasonCode}]:</strong>{" "}
                {result.objection.reasonLabel}
              </div>
              <div style={{ marginBottom: "1rem", fontSize: "0.9rem" }}>
                <strong>Kasus Posisi:</strong> {result.objection.casePosition}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--ink-600)", marginBottom: "1rem" }}>
                Tenggat Tanggapan Tertulis Atasan PPID (30 HK):{" "}
                <strong>
                  {new Date(result.objection.dueDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </strong>
              </div>

              {result.objection.responseNote && (
                <div className="alert alert-info">
                  <strong>
                    Surat Tanggapan Tertulis Atasan PPID
                    {result.objection.responseLetterNo
                      ? ` (No. ${result.objection.responseLetterNo})`
                      : ""}
                    :
                  </strong>
                  <p style={{ marginTop: "0.3rem" }}>{result.objection.responseNote}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
