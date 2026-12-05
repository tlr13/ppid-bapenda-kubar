import React from "react";
import Link from "next/link";
import { Download, Eye, BookOpenCheck } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import { prisma } from "@/lib/prisma";
import { SOP_CATALOG } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "10 SOP Layanan Informasi Publik 2026",
};

export default async function SopPage() {
  const sopDocs = await prisma.publicDocument.findMany({
    where: { sectionGroup: "SOP", isPublished: true },
  });
  const docBySlug = new Map(sopDocs.map((d) => [d.slug, d]));

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Layanan PPID</span>
            <span>/</span>
            <span>10 SOP Layanan PPID 2026</span>
          </div>
          <h1>10 Standar Operasional Prosedur (SOP) PPID Bapenda 2026</h1>
          <p>
            Seluruh 10 dokumen SOP resmi Format Terbaru 2026 yang disahkan oleh
            Plt. Kepala Badan Pendapatan Daerah Kabupaten Kutai Barat (Iwan, SE.,
            M.Si) tersedia untuk dibaca langsung maupun diunduh dalam format PDF siap cetak.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {SOP_CATALOG.map((sop) => {
              const dbDoc = docBySlug.get(sop.slug);
              return (
                <article key={sop.code} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.65rem", flexWrap: "wrap" }}>
                      <span className="badge badge-brand">
                        <BookOpenCheck size={13} /> {sop.code}
                      </span>
                      <span className="badge badge-gold">{sop.sla}</span>
                    </div>
                    <h2 style={{ fontSize: "1.06rem", marginBottom: "0.45rem" }}>
                      {sop.title}
                    </h2>
                    <p style={{ fontSize: "0.86rem", color: "var(--ink-600)" }}>
                      {sop.summary}
                    </p>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", paddingTop: "0.75rem", borderTop: "1px solid var(--border-light)" }}>
                    <span style={{ fontSize: "0.78rem", color: "var(--ink-500)" }}>
                      PDF Siap Cetak • {dbDoc?.downloadCount ?? 0} unduhan
                    </span>
                    {dbDoc && (
                      <div style={{ display: "flex", gap: "0.45rem" }}>
                        <a
                          href={`/api/documents/${dbDoc.id}/download?inline=1`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          <Eye size={14} /> Pratinjau
                        </a>
                        <a
                          href={`/api/documents/${dbDoc.id}/download`}
                          className="btn btn-primary btn-sm"
                        >
                          <Download size={14} /> Unduh PDF
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
