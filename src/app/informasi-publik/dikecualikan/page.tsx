import React from "react";
import Link from "next/link";
import { Download, LockKeyhole, ShieldAlert } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import { prisma } from "@/lib/prisma";
import { AGENCY_INFO } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Daftar Informasi yang Dikecualikan (DIK 2026)",
};

export default async function DikPage() {
  const [items, skDikDoc, baDoc] = await Promise.all([
    prisma.excludedInfo.findMany({
      where: { status: "DIKECUALIKAN" },
      orderBy: { itemNumber: "asc" },
    }),
    prisma.publicDocument.findUnique({
      where: { slug: "sk-penetapan-dik-bapenda-2026" },
      select: { id: true },
    }),
    prisma.publicDocument.findUnique({
      where: { slug: "berita-acara-uji-konsekuensi-dik-2026" },
      select: { id: true },
    }),
  ]);

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <Link href="/informasi-publik">Informasi Publik</Link>
            <span>/</span>
            <span>Informasi Dikecualikan (DIK 2026)</span>
          </div>
          <h1>Daftar Informasi yang Dikecualikan (DIK) Tahun 2026</h1>
          <p>
            Sesuai Penetapan PPID Kabupaten (Diskominfo) No.{" "}
            {AGENCY_INFO.decrees.dikDecreeNo} dan Berita Acara Uji Konsekuensi No.{" "}
            {AGENCY_INFO.decrees.dikBaNo} tanggal {AGENCY_INFO.decrees.dikDate} bersama
            Tim Pertimbangan (Pemerintah, Akademisi Universitas Mulawarman, dan Praktisi
            KIP) — disepakati 7 informasi dikecualikan secara ketat dan terbatas.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="alert alert-warning"
            style={{
              marginBottom: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div style={{ display: "flex", gap: "0.7rem", alignItems: "flex-start", maxWidth: "68ch" }}>
              <ShieldAlert size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Kepatuhan Pasal 17 &amp; 19 UU No. 14/2008 serta SOP-06 &amp; SOP-07:</strong>{" "}
                Halaman ini hanya menayangkan ringkasan klasifikasi, dasar hukum,
                serta konsekuensi dibuka/ditutup <strong>tanpa memuat substansi rahasia</strong>.
                Apabila dalam satu dokumen hanya sebagian informasi yang dikecualikan,
                PPID memberikan salinan bagian terbuka dengan penghitaman/pengaburan
                bagian rahasia (Pasal 50 ayat 3 PerKI 1/2021).
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {skDikDoc && (
                <a
                  href={`/api/documents/${skDikDoc.id}/download`}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={14} /> SK Penetapan DIK (PDF)
                </a>
              )}
              {baDoc && (
                <a
                  href={`/api/documents/${baDoc.id}/download`}
                  className="btn btn-outline btn-sm"
                >
                  <Download size={14} /> BA Uji Konsekuensi (PDF)
                </a>
              )}
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Informasi Tertentu yang Dikecualikan</th>
                  <th>Dasar Hukum Pengecualian</th>
                  <th>Konsekuensi Apabila Dibuka</th>
                  <th>Pertimbangan Apabila Ditutup</th>
                  <th>Jangka Waktu &amp; Unit</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 800 }}>
                      <span className="badge badge-danger">
                        <LockKeyhole size={12} /> {item.itemNumber}
                      </span>
                    </td>
                    <td style={{ fontWeight: 700, minWidth: 210 }}>
                      {item.infoDescription}
                    </td>
                    <td style={{ fontSize: "0.82rem", color: "var(--ink-700)", minWidth: 190 }}>
                      {item.legalBasis}
                    </td>
                    <td style={{ fontSize: "0.82rem", color: "var(--ink-600)", minWidth: 210 }}>
                      {item.consequenceOpen}
                    </td>
                    <td style={{ fontSize: "0.82rem", color: "var(--ink-600)", minWidth: 210 }}>
                      {item.consequenceClosed}
                    </td>
                    <td style={{ fontSize: "0.8rem", minWidth: 150 }}>
                      <div style={{ fontWeight: 700, color: "var(--danger-700)" }}>
                        {item.exclusionDuration}
                      </div>
                      <div style={{ color: "var(--ink-500)", marginTop: "0.25rem" }}>
                        {item.ownerUnitText}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
