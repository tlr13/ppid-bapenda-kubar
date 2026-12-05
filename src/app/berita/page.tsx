import React from "react";
import Link from "next/link";
import PublicShell from "@/components/layout/PublicShell";
import LensaGallery from "@/components/home/LensaGallery";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Berita Terkini, Agenda & Lensa PPID",
};

export default async function BeritaPage() {
  const [articles, mediaItems] = await Promise.all([
    prisma.article.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: "desc" },
    }),
    prisma.mediaItem.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Berita, Agenda &amp; Lensa PPID</span>
          </div>
          <h1>Berita Terkini, Agenda &amp; Galeri Lensa PPID Bapenda</h1>
          <p>
            Publikasi kegiatan keterbukaan informasi publik, sosialisasi Perda
            Pajak Daerah, evaluasi E-Monev KIP, serta galeri layanan inklusif BISINDO.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "3rem" }}>
            {articles.map((art) => (
              <article
                key={art.id}
                id={art.slug}
                className="card berita-list-card"
              >
                <img
                  src={art.coverImage || "/images/hero-bapenda.jpg"}
                  alt={art.title}
                  style={{
                    width: "100%",
                    height: 200,
                    objectFit: "cover",
                    borderRadius: "var(--radius-sm)",
                  }}
                />
                <div>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                    <span className="badge badge-brand">
                      {art.category.replace("_", " ")}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--ink-500)" }}>
                      {new Date(art.publishedAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h2 style={{ fontSize: "1.22rem", marginBottom: "0.6rem" }}>{art.title}</h2>
                  <p style={{ fontSize: "0.92rem", color: "var(--ink-700)", whiteSpace: "pre-line" }}>
                    {art.content}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="section-header">
            <div>
              <div className="section-eyebrow">Galeri Media &amp; Inklusivitas</div>
              <h2 className="section-title">Lensa PPID &amp; Layanan BISINDO</h2>
            </div>
          </div>
          <LensaGallery items={mediaItems} />
        </div>
      </section>
    </PublicShell>
  );
}
