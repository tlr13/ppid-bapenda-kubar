import React from "react";
import Link from "next/link";
import { Download, ExternalLink, Landmark, Scale } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import { prisma } from "@/lib/prisma";
import { AGENCY_INFO } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Regulasi KIP & Produk Hukum Pajak Daerah Kutai Barat",
};

export default async function RegulasiPage() {
  const [kipRegs, taxRegs] = await Promise.all([
    prisma.publicDocument.findMany({
      where: { sectionGroup: "REGULASI_KIP", isPublished: true },
      orderBy: { year: "desc" },
    }),
    prisma.publicDocument.findMany({
      where: { sectionGroup: "REGULASI_PAJAK", isPublished: true },
      orderBy: { year: "desc" },
    }),
  ]);

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Regulasi &amp; Pajak Daerah</span>
          </div>
          <h1>Produk Hukum Keterbukaan Informasi &amp; Pajak Daerah Kutai Barat</h1>
          <p>
            Kumpulan dasar hukum penyelenggaraan PPID (<strong>Permendagri Nomor 2 Tahun 2026</strong>{" "}
            yang mencabut Permendagri 3/2017, UU KIP, PerKI 1/2021, Perbup 14/2015,
            Perbup 31/2021, SK PPID &amp; DIK 2026) serta Perda dan Perbup Pajak &amp;
            Retribusi Daerah Badan Pendapatan Daerah Kabupaten Kutai Barat.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Sorotan Regulasi Terbaru: Permendagri No. 2 Tahun 2026 */}
          <div className="alert alert-success" style={{ marginBottom: "1.5rem" }}>
            <strong>Pembaruan Dasar Hukum Nasional (Berlaku 2 Februari 2026):</strong>{" "}
            <strong>Permendagri Nomor 2 Tahun 2026</strong> tentang Pengelolaan Layanan
            Informasi Publik di Kemendagri, Pemerintah Daerah, dan Pemerintah Desa resmi{" "}
            <strong>mencabut Permendagri Nomor 3 Tahun 2017</strong>. Salinan resmi PDF
            (53 halaman) tersedia untuk diunduh langsung pada tabel bagian A di bawah ini.
          </div>

          {/* Layanan Online Bapenda */}
          <div className="grid-3" style={{ marginBottom: "2.25rem" }}>
            <a
              href={AGENCY_INFO.social.ePelayanan}
              target="_blank"
              rel="noreferrer"
              className="card card-interactive"
              style={{ borderColor: "var(--brand-700)" }}
            >
              <span className="badge badge-brand" style={{ marginBottom: "0.55rem" }}>
                Layanan Online Bapenda
              </span>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "0.35rem" }}>
                E-Pelayanan Pajak Daerah
              </h2>
              <p style={{ fontSize: "0.84rem", color: "var(--ink-600)", marginBottom: "0.75rem" }}>
                Akses layanan administrasi perpajakan daerah (PBB-P2, BPHTB, pendaftaran
                &amp; pembetulan objek pajak) secara daring.
              </p>
              <span className="shortcut-cta">
                Buka E-Pelayanan <ExternalLink size={14} />
              </span>
            </a>

            <a
              href={AGENCY_INFO.social.apSempekat}
              target="_blank"
              rel="noreferrer"
              className="card card-interactive"
            >
              <span className="badge badge-gold" style={{ marginBottom: "0.55rem" }}>
                Transaksi Nontunai P2DD
              </span>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "0.35rem" }}>
                Aplikasi AP SEMPEKAT
              </h2>
              <p style={{ fontSize: "0.84rem", color: "var(--ink-600)", marginBottom: "0.75rem" }}>
                Aplikasi pelaporan SPTPD &amp; pembayaran pajak daerah secara online
                terintegrasi Bankaltimtara dan QRIS.
              </p>
              <span className="shortcut-cta">
                Buka AP SEMPEKAT <ExternalLink size={14} />
              </span>
            </a>

            <a
              href={AGENCY_INFO.social.satuData}
              target="_blank"
              rel="noreferrer"
              className="card card-interactive"
            >
              <span className="badge badge-info" style={{ marginBottom: "0.55rem" }}>
                Interoperabilitas Pasal 6(3)d
              </span>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "0.35rem" }}>
                Portal Satu Data &amp; Open Data
              </h2>
              <p style={{ fontSize: "0.84rem", color: "var(--ink-600)", marginBottom: "0.75rem" }}>
                Kanal publikasi data terbuka &amp; statistik sektoral sesuai standar
                interoperabilitas Permendagri No. 2 Tahun 2026.
              </p>
              <span className="shortcut-cta">
                Kunjungi Portal Satu Data <ExternalLink size={14} />
              </span>
            </a>
          </div>

          {/* 1. Regulasi KIP & PPID */}
          <div style={{ marginBottom: "2.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "1rem" }}>
              <Scale size={20} color="var(--brand-700)" />
              <h2 style={{ fontSize: "1.35rem" }}>
                A. Dasar Hukum Keterbukaan Informasi Publik &amp; Kelembagaan PPID
              </h2>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tahun</th>
                    <th>Peraturan / Keputusan</th>
                    <th>Ringkasan Substansi</th>
                    <th>Unduh</th>
                  </tr>
                </thead>
                <tbody>
                  {kipRegs.map((doc) => (
                    <tr key={doc.id}>
                      <td style={{ fontWeight: 700 }}>{doc.year}</td>
                      <td style={{ fontWeight: 700, minWidth: 240 }}>
                        {doc.title}
                        {doc.slug === "permendagri-nomor-2-tahun-2026-ppid" && (
                          <div style={{ marginTop: "0.3rem" }}>
                            <span className="badge badge-success">
                              TERBARU • Mencabut Permendagri 3/2017
                            </span>
                          </div>
                        )}
                      </td>
                      <td style={{ fontSize: "0.84rem", color: "var(--ink-600)" }}>{doc.summary}</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <a href={`/api/documents/${doc.id}/download`} className="btn btn-primary btn-sm">
                          <Download size={14} /> PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Perda & Perbup Pajak Daerah */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "1rem" }}>
              <Landmark size={20} color="var(--gold-700)" />
              <h2 style={{ fontSize: "1.35rem" }}>
                B. Peraturan Daerah &amp; Peraturan Bupati Pajak dan Retribusi Daerah Kutai Barat
              </h2>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tahun</th>
                    <th>Nomor &amp; Judul Peraturan</th>
                    <th>Ringkasan &amp; Bidang Terkait</th>
                    <th>Akses</th>
                  </tr>
                </thead>
                <tbody>
                  {taxRegs.map((doc) => (
                    <tr key={doc.id}>
                      <td style={{ fontWeight: 700 }}>{doc.year}</td>
                      <td style={{ fontWeight: 700, minWidth: 250 }}>{doc.title}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--ink-600)" }}>
                        {doc.summary}
                        <div style={{ fontSize: "0.76rem", color: "var(--ink-500)", marginTop: "0.25rem" }}>
                          Unit: {doc.ownerUnitText}
                        </div>
                      </td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <a
                          href={`/api/documents/${doc.id}/download`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          <ExternalLink size={14} /> Buka
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
