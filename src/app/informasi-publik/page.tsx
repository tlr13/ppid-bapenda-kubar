import React from "react";
import Link from "next/link";
import PublicShell from "@/components/layout/PublicShell";
import DipExplorer from "@/components/dip/DipExplorer";
import { prisma } from "@/lib/prisma";
import { AGENCY_INFO } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Daftar Informasi Publik (DIP) 2026",
};

export default async function InformasiPublikPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const sp = await searchParams;
  const initialCategory =
    sp.kategori && ["BERKALA", "SETIAP_SAAT", "SERTA_MERTA"].includes(sp.kategori.toUpperCase())
      ? sp.kategori.toUpperCase()
      : "ALL";

  const [docs, units, dikCount] = await Promise.all([
    prisma.publicDocument.findMany({
      where: { isPublished: true },
      orderBy: [{ year: "desc" }, { dipNumber: "asc" }],
    }),
    prisma.bapendaUnit.findMany({
      select: { id: true, shortName: true },
      orderBy: { code: "asc" },
    }),
    prisma.excludedInfo.count({ where: { status: "DIKECUALIKAN" } }),
  ]);

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Daftar Informasi Publik (DIP)</span>
          </div>
          <h1>Daftar Informasi Publik (DIP) Bapenda Kutai Barat</h1>
          <p>
            Disusun memuat 7 unsur wajib sesuai Lampiran I PerKI No. 1/2021, Pasal
            20(2)a Perbup Kutai Barat No. 14/2015, SOP-04 (pemutakhiran berkala 6
            bulan sekali), dan SOP-05 (kaidah Interoperabilitas Data). Ditetapkan{" "}
            {AGENCY_INFO.decrees.dipDate}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <DipExplorer
            initialDocs={docs}
            units={units}
            initialCategory={initialCategory}
            dikCount={dikCount}
          />
        </div>
      </section>
    </PublicShell>
  );
}
