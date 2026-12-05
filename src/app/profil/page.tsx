import React from "react";
import Link from "next/link";
import { Download, Users, Building2, Award, ShieldCheck } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import MaklumatReadAloudBtn from "@/components/profil/MaklumatReadAloudBtn";
import { prisma } from "@/lib/prisma";
import {
  AGENCY_INFO,
  MAKLUMAT_6_UNSUR,
  PERMENDAGRI_2026_HIERARCHY,
  PPID_TEAM_SK_2026,
  RENCANA_LAYANAN_2026,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Profil, Struktur Permendagri 2/2026, Rencana Layanan & Maklumat",
};

export default async function ProfilPage() {
  const [units, skDoc, sotkDoc, permendagriDoc] = await Promise.all([
    prisma.bapendaUnit.findMany({ orderBy: { code: "asc" } }),
    prisma.publicDocument.findUnique({
      where: { slug: "sk-ppid-pelaksana-bapenda-kubar-2026" },
      select: { id: true },
    }),
    prisma.publicDocument.findUnique({
      where: { slug: "perbup-kubar-31-tahun-2021-sotk-bapenda" },
      select: { id: true },
    }),
    prisma.publicDocument.findUnique({
      where: { slug: "permendagri-nomor-2-tahun-2026-ppid" },
      select: { id: true },
    }),
  ]);

  const maklumatSpeechText = `Maklumat Pelayanan PPID Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat. ${MAKLUMAT_6_UNSUR.statement}`;

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Profil PPID &amp; Kelembagaan</span>
          </div>
          <h1>Profil PPID Pelaksana Bapenda Kabupaten Kutai Barat</h1>
          <p>
            Berpedoman pada <strong>Permendagri Nomor 2 Tahun 2026</strong> (mencabut
            Permendagri No. 3/2017), SK Tim PPID Pelaksana No.{" "}
            {AGENCY_INFO.decrees.skPpidNo}, SOTK Bapenda ({AGENCY_INFO.decrees.perbupSotk}),
            Rencana Layanan Informasi Publik (Pasal 44–46), serta Maklumat Pelayanan 6
            Unsur Wajib (Pasal 43).
          </p>
        </div>
      </section>

      {/* Profil Pimpinan & Struktur Inti */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Nomenklatur Kelembagaan Permendagri No. 2/2026</div>
              <h2 className="section-title">Struktur Inti PPID Pelaksana Bapenda Tahun 2026</h2>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {permendagriDoc && (
                <a
                  href={`/api/documents/${permendagriDoc.id}/download`}
                  className="btn btn-outline btn-sm"
                >
                  <Download size={15} /> Permendagri 2/2026 (PDF)
                </a>
              )}
              {skDoc && (
                <a
                  href={`/api/documents/${skDoc.id}/download`}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={15} /> Unduh SK PPID 2026 (PDF)
                </a>
              )}
            </div>
          </div>

          <div className="grid-3" style={{ marginBottom: "1.75rem" }}>
            <div className="card">
              <span className="badge badge-neutral" style={{ marginBottom: "0.75rem" }}>
                PPID Kabupaten (Koordinator Pemda)
              </span>
              <h3 style={{ fontSize: "1.08rem", marginBottom: "0.3rem" }}>
                {AGENCY_INFO.leadership.pembina.name}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.5rem" }}>
                {AGENCY_INFO.leadership.pembina.title}
              </p>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-500)" }}>
                NIP. {AGENCY_INFO.leadership.pembina.nip}
              </div>
            </div>

            <div className="card" style={{ borderColor: "var(--brand-700)" }}>
              <span className="badge badge-brand" style={{ marginBottom: "0.75rem" }}>
                Penanggung Jawab Perangkat Daerah
              </span>
              <h3 style={{ fontSize: "1.08rem", marginBottom: "0.3rem" }}>
                {AGENCY_INFO.leadership.pengarah.name}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.5rem" }}>
                {AGENCY_INFO.leadership.pengarah.title} ({AGENCY_INFO.leadership.pengarah.rank})
              </p>
              <p style={{ fontSize: "0.8rem", color: "var(--ink-600)", marginBottom: "0.5rem" }}>
                {AGENCY_INFO.leadership.pengarah.bio}
              </p>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-500)" }}>
                NIP. {AGENCY_INFO.leadership.pengarah.nip}
              </div>
            </div>

            <div className="card">
              <span className="badge badge-gold" style={{ marginBottom: "0.75rem" }}>
                PPID Pelaksana Bapenda
              </span>
              <h3 style={{ fontSize: "1.08rem", marginBottom: "0.3rem" }}>
                {AGENCY_INFO.leadership.ppidPelaksana.name}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.5rem" }}>
                {AGENCY_INFO.leadership.ppidPelaksana.title} ({AGENCY_INFO.leadership.ppidPelaksana.rank})
              </p>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-500)" }}>
                NIP. {AGENCY_INFO.leadership.ppidPelaksana.nip}
              </div>
            </div>
          </div>

          {/* Bagan Kelembagaan Berjenjang Permendagri No. 2/2026 (BAB V) */}
          <div className="card" style={{ padding: "1.25rem" }}>
            <h3 style={{ fontSize: "1.06rem", marginBottom: "0.4rem" }}>
              Tata Kelola Berjenjang Lembaga Pengelola Informasi Publik Pemda (BAB V Permendagri No. 2/2026)
            </h3>
            <p style={{ fontSize: "0.84rem", color: "var(--ink-600)", marginBottom: "1rem" }}>
              Permendagri Nomor 2 Tahun 2026 menegaskan pembagian peran berjenjang mulai
              dari Kepala Daerah hingga Petugas Pelayanan serta koordinasi lintas perangkat
              daerah melalui <strong>Forum Koordinasi PPID (FKPPID)</strong>:
            </p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Jenjang</th>
                    <th>Kedudukan (Permendagri 2/2026)</th>
                    <th>Pejabat / Unit Pemkab Kutai Barat</th>
                    <th>Tugas &amp; Tanggung Jawab Pokok</th>
                  </tr>
                </thead>
                <tbody>
                  {PERMENDAGRI_2026_HIERARCHY.map((row) => (
                    <tr key={row.level}>
                      <td style={{ fontWeight: 700, textAlign: "center" }}>{row.level}</td>
                      <td style={{ fontWeight: 700, color: "var(--brand-900)" }}>{row.role}</td>
                      <td style={{ fontSize: "0.85rem", fontWeight: 600 }}>{row.incumbent}</td>
                      <td style={{ fontSize: "0.83rem", color: "var(--ink-600)" }}>{row.duty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Bidang Pendukung Tim PPID (SK 494/2026) */}
      <section id="tim-ppid" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Lampiran SK No. {AGENCY_INFO.decrees.skPpidNo}</div>
              <h2 className="section-title">Susunan 4 Bidang Pendukung Tim PPID Bapenda</h2>
            </div>
          </div>

          <div className="grid-2">
            {PPID_TEAM_SK_2026.map((group) => (
              <div key={group.group} className="card">
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.65rem" }}>
                  <div className="icon-box" style={{ width: 38, height: 38 }}>
                    <Users size={18} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.02rem" }}>{group.group}</h3>
                    <div style={{ fontSize: "0.8rem", color: "var(--brand-700)", fontWeight: 600 }}>
                      Koordinator: {group.coordinator}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.85rem" }}>
                  {group.duties}
                </p>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                  Anggota Tim:
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {group.members.map((m) => (
                    <span key={m} className="badge badge-neutral">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOTK 5 Unit Bapenda (Perbup 31/2021) */}
      <section id="sotk" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Peraturan Bupati Kutai Barat Nomor 31 Tahun 2021</div>
              <h2 className="section-title">Susunan Organisasi &amp; Unit Penguasai Informasi</h2>
              <p className="section-desc">
                Berdasarkan Pasal 4 Perbup No. 31/2021, Badan Pendapatan Daerah
                membantu Bupati melaksanakan fungsi penunjang urusan pemerintahan
                bidang keuangan sub bidang pendapatan daerah.
              </p>
            </div>
            {sotkDoc && (
              <a
                href={`/api/documents/${sotkDoc.id}/download`}
                className="btn btn-outline btn-sm"
              >
                <Download size={15} /> Unduh Perbup 31/2021 (PDF)
              </a>
            )}
          </div>

          <div className="grid-2">
            {units.map((u) => {
              const subList: string[] = u.subUnits ? JSON.parse(u.subUnits) : [];
              return (
                <div key={u.id} className="card">
                  <div style={{ display: "flex", gap: "0.7rem", alignItems: "flex-start", marginBottom: "0.6rem" }}>
                    <div className="icon-box icon-box-gold" style={{ width: 38, height: 38 }}>
                      <Building2 size={18} />
                    </div>
                    <div>
                      <span className="badge badge-neutral" style={{ marginBottom: "0.25rem" }}>
                        {u.code}
                      </span>
                      <h3 style={{ fontSize: "1rem" }}>{u.name}</h3>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.75rem" }}>
                    {u.description}
                  </p>
                  {subList.length > 0 && (
                    <ul style={{ margin: 0, paddingLeft: "1.15rem", fontSize: "0.83rem", color: "var(--ink-700)" }}>
                      {subList.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rencana Layanan Informasi Publik 2026 (BAB IV Pasal 44-46 Permendagri 2/2026) */}
      <section id="rencana-layanan" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">{RENCANA_LAYANAN_2026.legalBasis}</div>
              <h2 className="section-title">{RENCANA_LAYANAN_2026.title}</h2>
              <p className="section-desc">
                Permendagri No. 2 Tahun 2026 mewajibkan pengelolaan layanan informasi publik
                direncanakan secara sistematis meliputi kebijakan, penyediaan SDM, sarana
                elektronik &amp; nonelektronik, serta dukungan pendanaan APBD.
              </p>
            </div>
          </div>

          <div className="grid-2">
            {RENCANA_LAYANAN_2026.pillars.map((p) => (
              <div key={p.code} className="card">
                <span className="badge badge-brand" style={{ marginBottom: "0.55rem" }}>
                  Pilar {p.code}
                </span>
                <h3 style={{ fontSize: "1.02rem", marginBottom: "0.4rem" }}>{p.title}</h3>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", lineHeight: 1.65 }}>
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maklumat Pelayanan — 6 Unsur Wajib (Pasal 43 Permendagri 2/2026, SOP-09 & PerKI 1/2021) */}
      <section id="maklumat" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Pasal 43 Permendagri No. 2/2026 • SOP-09 • PerKI No. 1/2021</div>
              <h2 className="section-title">Maklumat Pelayanan Informasi Publik</h2>
            </div>
            <MaklumatReadAloudBtn text={maklumatSpeechText} />
          </div>

          <div
            className="card"
            style={{
              background: "var(--brand-50)",
              borderColor: "var(--brand-700)",
              marginBottom: "1.5rem",
            }}
          >
            <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <div className="icon-box">
                <Award size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: "1.08rem", color: "var(--brand-900)", marginBottom: "0.45rem" }}>
                  Pernyataan Kesanggupan Penyelenggaraan Layanan Informasi Publik
                </h3>
                <p style={{ fontSize: "0.98rem", color: "var(--ink-900)", lineHeight: 1.7 }}>
                  &ldquo;{MAKLUMAT_6_UNSUR.statement}&rdquo;
                </p>
                <div style={{ marginTop: "0.85rem", fontSize: "0.82rem", color: "var(--ink-600)" }}>
                  Penanggung Jawab Perangkat Daerah: <strong>{AGENCY_INFO.leadership.pengarah.name}</strong> (
                  {AGENCY_INFO.leadership.pengarah.title})
                </div>
              </div>
            </div>
          </div>

          <div className="grid-3">
            {MAKLUMAT_6_UNSUR.elements.map((el) => (
              <div key={el.no} className="card">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <ShieldCheck size={18} color="var(--brand-700)" />
                  <span className="badge badge-brand">Unsur {el.no}</span>
                </div>
                <h3 style={{ fontSize: "0.98rem", marginBottom: "0.4rem" }}>{el.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>{el.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
