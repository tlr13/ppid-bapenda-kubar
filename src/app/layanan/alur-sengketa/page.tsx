import React from "react";
import Link from "next/link";
import { ExternalLink, Scale, FileText, ShieldAlert, Megaphone } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import { AGENCY_INFO, OBJECTION_REASONS } from "@/lib/constants";

export const metadata = {
  title: "Alur Permohonan, Keberatan, Sengketa & Pengaduan",
};

export default function AlurSengketaPage() {
  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Layanan PPID</span>
            <span>/</span>
            <span>Alur Sengketa &amp; Pengaduan</span>
          </div>
          <h1>Tata Cara Permohonan, Keberatan, Penyelesaian Sengketa &amp; Pengaduan</h1>
          <p>
            Panduan lengkap hak masyarakat mulai dari pengajuan permohonan (SOP-01),
            keberatan kepada Atasan PPID (SOP-02), penyelesaian sengketa di Komisi
            Informasi Provinsi Kalimantan Timur (SOP-03), hingga kanal pengaduan SP4N-LAPOR!.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: "2rem" }}>
            <div className="card">
              <div className="icon-box" style={{ marginBottom: "0.75rem" }}>
                <FileText size={20} />
              </div>
              <span className="badge badge-brand" style={{ marginBottom: "0.5rem" }}>
                Tahap 1 • SOP-01
              </span>
              <h2 style={{ fontSize: "1.08rem", marginBottom: "0.5rem" }}>
                Permohonan Informasi (10 + 7 HK)
              </h2>
              <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.9rem" }}>
                Pemohon mengisi Formulir Lampiran VI + lampiran identitas. Tanda bukti
                terbit Hari H, verifikasi kelengkapan maks. 3 HK (perbaikan maks. 3 HK),
                keputusan tertulis maks. 10 HK dan dapat diperpanjang tertulis 1 kali maks. 7 HK.
              </p>
              <Link href="/layanan/permohonan" className="btn btn-primary btn-sm">
                Isi Form Permohonan
              </Link>
            </div>

            <div className="card">
              <div className="icon-box icon-box-gold" style={{ marginBottom: "0.75rem" }}>
                <ShieldAlert size={20} />
              </div>
              <span className="badge badge-gold" style={{ marginBottom: "0.5rem" }}>
                Tahap 2 • SOP-02
              </span>
              <h2 style={{ fontSize: "1.08rem", marginBottom: "0.5rem" }}>
                Keberatan Atasan PPID (30 HK)
              </h2>
              <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.9rem" }}>
                Apabila tidak puas atau tidak ditanggapi, Pemohon berhak mengajukan
                Keberatan (Lampiran X) dalam 30 HK sejak alasan ditemukan. Kepala Bapenda
                selaku Atasan PPID wajib menjawab tertulis maks. 30 HK sejak registrasi.
              </p>
              <Link href="/layanan/keberatan" className="btn btn-gold btn-sm">
                Isi Form Keberatan
              </Link>
            </div>

            <div className="card">
              <div className="icon-box" style={{ marginBottom: "0.75rem" }}>
                <Scale size={20} />
              </div>
              <span className="badge badge-info" style={{ marginBottom: "0.5rem" }}>
                Tahap 3 • SOP-03
              </span>
              <h2 style={{ fontSize: "1.08rem", marginBottom: "0.5rem" }}>
                Sengketa Komisi Informasi (14 / 100 HK)
              </h2>
              <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.9rem" }}>
                Jika Pemohon tetap tidak puas atas tanggapan Atasan PPID (atau lewat 30 HK),
                sengketa dapat diajukan ke <strong>Komisi Informasi Provinsi Kalimantan Timur</strong>{" "}
                dalam 14 HK (Mediasi/Ajudikasi maks. 100 HK; upaya hukum PTUN maks. 14 HK).
              </p>
              <a
                href="https://komisiinformasi.kaltimprov.go.id/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm"
              >
                Portal KI Prov. Kaltim <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* 7 Alasan Keberatan */}
          <div className="card" style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.18rem", marginBottom: "0.85rem" }}>
              7 Alasan Sah Pengajuan Keberatan (Pasal 35 ayat 1 UU No. 14/2008)
            </h2>
            <div style={{ display: "grid", gap: "0.55rem" }}>
              {OBJECTION_REASONS.map((r) => (
                <div
                  key={r.code}
                  style={{
                    padding: "0.7rem 0.9rem",
                    background: "var(--surface-subtle)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.88rem",
                  }}
                >
                  <strong>Huruf {r.code}:</strong> {r.label}
                </div>
              ))}
            </div>
          </div>

          {/* Kanal Pengaduan Penyalahgunaan Wewenang & Pelayanan */}
          <div className="card" style={{ background: "var(--brand-50)", borderColor: "var(--brand-700)" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start", flexWrap: "wrap", justifyContent: "space-between" }}>
              <div style={{ maxWidth: "66ch" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "var(--brand-800)", fontWeight: 700, marginBottom: "0.4rem" }}>
                  <Megaphone size={18} /> Kanal Pengaduan Penyalahgunaan Wewenang &amp; Aspirasi
                </div>
                <p style={{ fontSize: "0.9rem", color: "var(--ink-700)" }}>
                  Masyarakat yang menemukan dugaan penyalahgunaan wewenang, pungutan
                  tidak wajar, atau ketidaksesuaian layanan perpajakan daerah dapat
                  menyampaikan laporan melalui <strong>SP4N-LAPOR!</strong> nasional,
                  Bidang Pengendalian &amp; Evaluasi Bapenda (Sub Bidang Penyuluhan dan
                  Pengaduan), atau email resmi <strong>{AGENCY_INFO.email}</strong>.
                </p>
              </div>
              <a
                href={AGENCY_INFO.social.spanLapor}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Buka SP4N-LAPOR! <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
