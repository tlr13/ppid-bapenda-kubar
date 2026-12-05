import React from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Phone,
  FilePlus2,
  ShieldAlert,
  SearchCheck,
  Star,
  BookOpenCheck,
  FolderOpen,
  FileClock,
  BellRing,
  LockKeyhole,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import AboutTabs from "@/components/home/AboutTabs";
import LensaGallery from "@/components/home/LensaGallery";
import { prisma } from "@/lib/prisma";
import { AGENCY_INFO, DIP_CATEGORIES, RELATED_LINKS } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [docs, dikCount, requestCount, surveys, articles, mediaItems] =
    await Promise.all([
      prisma.publicDocument.findMany({ where: { isPublished: true } }),
      prisma.excludedInfo.count({ where: { status: "DIKECUALIKAN" } }),
      prisma.infoRequest.count(),
      prisma.satisfactionSurvey.findMany(),
      prisma.article.findMany({
        where: { isPublished: true },
        orderBy: { publishedAt: "desc" },
        take: 3,
      }),
      prisma.mediaItem.findMany({ orderBy: { createdAt: "desc" } }),
    ]);

  const urgentDoc = docs.find((d) => d.isUrgentBanner && d.category === "SERTA_MERTA");
  const dipCounts = {
    BERKALA: docs.filter((d) => d.category === "BERKALA").length,
    SETIAP_SAAT: docs.filter((d) => d.category === "SETIAP_SAAT").length,
    SERTA_MERTA: docs.filter((d) => d.category === "SERTA_MERTA").length,
    DIKECUALIKAN: dikCount,
  };

  let ikmScore = "96.88";
  if (surveys.length > 0) {
    const avg =
      surveys.reduce(
        (acc, s) =>
          acc +
          (s.scoreClarity +
            s.scoreProcedure +
            s.scoreSpeed +
            s.scoreCost +
            s.scoreOfficer +
            s.scoreFacility) /
            6,
        0
      ) / surveys.length;
    ikmScore = (avg * 25).toFixed(2);
  }

  return (
    <PublicShell>
      {/* Banner Informasi Serta Merta (SOP-08) */}
      {urgentDoc && (
        <div className="urgent-banner" role="region" aria-label="Pengumuman Serta Merta">
          <div className="container urgent-banner-inner">
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem 0.75rem", flex: 1, flexWrap: "wrap", minWidth: 0 }}>
              <span className="urgent-badge">
                <BellRing size={13} aria-hidden="true" /> Informasi Serta Merta
              </span>
              <span>{urgentDoc.title}</span>
            </div>
            <Link href="/informasi-publik?kategori=SERTA_MERTA" className="urgent-link">
              Lihat Detail Pengumuman →
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero-section">
        <img
          src="/images/hero-bapenda.jpg"
          alt="Komplek Perkantoran Pemerintah Kabupaten Kutai Barat"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />
        <div className="container hero-grid">
          <div>
            <div className="hero-kicker">
              <span className="live-dot" aria-hidden="true" />
              Pemerintah Kabupaten Kutai Barat • Badan Pendapatan Daerah
            </div>
            <h1 className="hero-title">
              Pusat Layanan Informasi Publik PPID Pelaksana Bapenda
            </h1>
            <p className="hero-subtitle">
              <strong>{AGENCY_INFO.tagline}</strong> Akses resmi Daftar Informasi
              Publik (DIP), layanan permohonan informasi &amp; keberatan secara
              daring, 10 SOP layanan 2026, serta regulasi pajak &amp; retribusi
              daerah Kabupaten Kutai Barat.
            </p>
            <p className="hero-motto">&ldquo;{AGENCY_INFO.motto}&rdquo;</p>
            <div className="hero-actions">
              <Link href="/layanan/permohonan" className="btn btn-gold">
                <FilePlus2 size={18} aria-hidden="true" /> Ajukan Permohonan Informasi
              </Link>
              <Link href="/layanan/cek-status" className="btn btn-outline-light">
                <SearchCheck size={18} aria-hidden="true" /> Cek Status Tiket
              </Link>
              <Link href="/layanan/faq" className="btn btn-outline-light">
                Pertanyaan Umum (FAQ)
              </Link>
            </div>
          </div>

          <div className="hero-metrics-panel" aria-label="Ringkasan Kinerja Transparansi PPID">
            <div className="hero-metrics-title">
              <span>Ringkasan Keterbukaan Informasi TA 2026</span>
              <span className="hero-sla-pill">Permendagri 2/2026</span>
            </div>
            <div className="hero-metrics-grid">
              <div className="hero-metric-box">
                <div className="hero-metric-value">{docs.length}</div>
                <div className="hero-metric-label">Dokumen Publik &amp; SOP</div>
              </div>
              <div className="hero-metric-box">
                <div className="hero-metric-value">{dikCount}</div>
                <div className="hero-metric-label">DIK Final Uji Konsekuensi</div>
              </div>
              <div className="hero-metric-box">
                <div className="hero-metric-value">{requestCount}</div>
                <div className="hero-metric-label">Permohonan Teregistrasi</div>
              </div>
              <div className="hero-metric-box">
                <div className="hero-metric-value">{ikmScore}</div>
                <div className="hero-metric-label">Indeks Kepuasan (IKM)</div>
              </div>
            </div>
            <div className="hero-sla-strip">
              <span>SLA Resmi:</span>
              <span className="hero-sla-pill">Teruskan 3 HK / 1 HK</span>
              <span className="hero-sla-pill">Jawaban 10 + 7 HK</span>
              <span className="hero-sla-pill">Keberatan 30 HK</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Info Strip Cards (Sekretariat, Jam Operasional, Hubungi Kami) */}
      <div className="container info-strip-wrap">
        <div className="info-strip-grid">
          <div className="info-strip-card">
            <div className="icon-box">
              <MapPin size={22} />
            </div>
            <div>
              <h2 className="info-card-title">Sekretariat PPID Bapenda</h2>
              <p className="info-card-text">
                {AGENCY_INFO.address}, Kode Pos {AGENCY_INFO.postalCode},{" "}
                {AGENCY_INFO.province}.
              </p>
            </div>
          </div>

          <div className="info-strip-card">
            <div className="icon-box icon-box-gold">
              <Clock size={22} />
            </div>
            <div>
              <h2 className="info-card-title">Jam Operasional Desk PPID</h2>
              <p className="info-card-text">
                {AGENCY_INFO.serviceHours.monThu}
                <br />
                {AGENCY_INFO.serviceHours.breakTime}
                <br />
                {AGENCY_INFO.serviceHours.friday}
              </p>
            </div>
          </div>

          <div className="info-strip-card">
            <div className="icon-box">
              <Phone size={22} />
            </div>
            <div>
              <h2 className="info-card-title">Hubungi &amp; Pengaduan</h2>
              <p className="info-card-text">
                Email: <strong>{AGENCY_INFO.email}</strong>
                <br />
                Telp/WA: <strong>{AGENCY_INFO.phoneDisplay}</strong>
                <br />
                Instagram: <strong>{AGENCY_INFO.social.instagramHandle}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Tombol Layanan Cepat */}
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Akses Cepat Layanan PPID</div>
              <h2 className="section-title">Layanan Informasi Publik Daring</h2>
              <p className="section-desc">
                Seluruh alur layanan mengacu pada Permendagri Nomor 2 Tahun 2026,
                PerKI No. 1 Tahun 2021 (SLIP), Perbup Kutai Barat No. 14 Tahun 2015,
                dan 10 SOP Format Terbaru 2026.
              </p>
            </div>
            <Link href="/layanan/faq" className="btn btn-outline btn-sm">
              Cek Pertanyaan Umum (FAQ) <ArrowRight size={15} />
            </Link>
          </div>

          <div className="shortcuts-grid">
            <Link href="/layanan/permohonan" className="shortcut-card">
              <div className="icon-box"><FilePlus2 size={21} /></div>
              <div className="shortcut-title">Permohonan Informasi</div>
              <p className="shortcut-sub">
                Isi Formulir Permohonan daring (termasuk keperluan riset/skripsi Pasal 9 ayat 7). Gratis &amp; teregistrasi Hari H.
              </p>
              <span className="shortcut-cta">Ajukan Sekarang <ArrowRight size={14} /></span>
            </Link>

            <Link href="/layanan/keberatan" className="shortcut-card">
              <div className="icon-box icon-box-gold"><ShieldAlert size={21} /></div>
              <div className="shortcut-title">Pengajuan Keberatan</div>
              <p className="shortcut-sub">
                Ajukan keberatan kepada Atasan PPID berdasarkan 7 alasan Pasal 35 UU KIP (diteruskan 1 HK, tanggapan 30 HK).
              </p>
              <span className="shortcut-cta">Isi Keberatan <ArrowRight size={14} /></span>
            </Link>

            <Link href="/layanan/cek-status" className="shortcut-card">
              <div className="icon-box"><SearchCheck size={21} /></div>
              <div className="shortcut-title">Cek Status Tiket</div>
              <p className="shortcut-sub">
                Pantau progres permohonan/keberatan, sisa hari kerja SLA, dan unduh jawaban resmi.
              </p>
              <span className="shortcut-cta">Lacak Tiket <ArrowRight size={14} /></span>
            </Link>

            <Link href="/layanan/sop" className="shortcut-card">
              <div className="icon-box icon-box-gold"><BookOpenCheck size={21} /></div>
              <div className="shortcut-title">10 SOP &amp; Maklumat</div>
              <p className="shortcut-sub">
                Pelajari &amp; unduh 10 dokumen SOP PPID Bapenda 2026 (PDF siap cetak) serta Maklumat Pelayanan.
              </p>
              <span className="shortcut-cta">Lihat 10 SOP <ArrowRight size={14} /></span>
            </Link>

            <Link href="/layanan/statistik" className="shortcut-card">
              <div className="icon-box"><Star size={21} /></div>
              <div className="shortcut-title">Survei SKM &amp; Statistik</div>
              <p className="shortcut-sub">
                Berikan penilaian kepuasan layanan &amp; tinjau infografis statistik keterbukaan informasi.
              </p>
              <span className="shortcut-cta">Buka Statistik <ArrowRight size={14} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Sekilas Tentang Kami */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Sekilas Tentang Kami</div>
              <h2 className="section-title">
                PPID Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat
              </h2>
            </div>
            <Link href="/profil" className="btn btn-outline btn-sm">
              Profil Lengkap &amp; SOTK <ArrowRight size={15} />
            </Link>
          </div>

          <div className="about-grid">
            <div className="about-image-frame">
              <img
                src="/images/service-desk.jpg"
                alt="Desk Layanan Informasi Publik PPID Bapenda Kabupaten Kutai Barat"
                style={{ width: "100%", height: "320px", objectFit: "cover" }}
              />
              <div className="about-image-caption">
                <strong>Desk Layanan Informasi Publik Bapenda Kutai Barat</strong> —
                Dilengkapi aksesibilitas penyandang disabilitas, rak katalog DIP
                cetak, dan layanan konsultasi pajak daerah.
              </div>
            </div>
            <AboutTabs />
          </div>
        </div>
      </section>

      {/* Daftar Informasi Publik — 4 Klasifikasi UU KIP */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Klasifikasi UU No. 14 Tahun 2008</div>
              <h2 className="section-title">Daftar Informasi Publik (DIP) &amp; DIK 2026</h2>
              <p className="section-desc">
                Ditetapkan tanggal {AGENCY_INFO.decrees.dipDate} (DIP) dan{" "}
                {AGENCY_INFO.decrees.dikDate} (Penetapan 7 DIK No.{" "}
                {AGENCY_INFO.decrees.dikDecreeNo}), dimutakhirkan berkala setiap 6 bulan.
              </p>
            </div>
            <Link href="/informasi-publik" className="btn btn-primary btn-sm">
              Cari di Katalog DIP <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-4">
            <Link
              href="/informasi-publik?kategori=BERKALA"
              className="card card-interactive dip-card"
            >
              <div>
                <div className="dip-count-row" style={{ marginBottom: "0.85rem" }}>
                  <div className="icon-box"><FolderOpen size={21} /></div>
                  <span className="dip-count">{dipCounts.BERKALA}</span>
                </div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "0.4rem" }}>
                  {DIP_CATEGORIES.BERKALA.label}
                </h3>
                <p style={{ fontSize: "0.83rem", color: "var(--ink-600)" }}>
                  {DIP_CATEGORIES.BERKALA.examples}
                </p>
              </div>
              <span className="shortcut-cta">Lihat Dokumen Berkala <ArrowRight size={14} /></span>
            </Link>

            <Link
              href="/informasi-publik?kategori=SETIAP_SAAT"
              className="card card-interactive dip-card"
            >
              <div>
                <div className="dip-count-row" style={{ marginBottom: "0.85rem" }}>
                  <div className="icon-box"><FileClock size={21} /></div>
                  <span className="dip-count">{dipCounts.SETIAP_SAAT}</span>
                </div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "0.4rem" }}>
                  {DIP_CATEGORIES.SETIAP_SAAT.label}
                </h3>
                <p style={{ fontSize: "0.83rem", color: "var(--ink-600)" }}>
                  {DIP_CATEGORIES.SETIAP_SAAT.examples}
                </p>
              </div>
              <span className="shortcut-cta">Lihat Setiap Saat <ArrowRight size={14} /></span>
            </Link>

            <Link
              href="/informasi-publik?kategori=SERTA_MERTA"
              className="card card-interactive dip-card"
            >
              <div>
                <div className="dip-count-row" style={{ marginBottom: "0.85rem" }}>
                  <div className="icon-box icon-box-gold"><BellRing size={21} /></div>
                  <span className="dip-count">{dipCounts.SERTA_MERTA}</span>
                </div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "0.4rem" }}>
                  {DIP_CATEGORIES.SERTA_MERTA.label}
                </h3>
                <p style={{ fontSize: "0.83rem", color: "var(--ink-600)" }}>
                  {DIP_CATEGORIES.SERTA_MERTA.examples}
                </p>
              </div>
              <span className="shortcut-cta">Lihat Serta Merta <ArrowRight size={14} /></span>
            </Link>

            <Link
              href="/informasi-publik/dikecualikan"
              className="card card-interactive dip-card"
            >
              <div>
                <div className="dip-count-row" style={{ marginBottom: "0.85rem" }}>
                  <div
                    className="icon-box"
                    style={{ background: "var(--danger-100)", color: "var(--danger-700)" }}
                  >
                    <LockKeyhole size={21} />
                  </div>
                  <span className="dip-count" style={{ color: "var(--danger-700)" }}>
                    {dipCounts.DIKECUALIKAN}
                  </span>
                </div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "0.4rem" }}>
                  {DIP_CATEGORIES.DIKECUALIKAN.label}
                </h3>
                <p style={{ fontSize: "0.83rem", color: "var(--ink-600)" }}>
                  {DIP_CATEGORIES.DIKECUALIKAN.examples}
                </p>
              </div>
              <span className="shortcut-cta" style={{ color: "var(--danger-700)" }}>
                Lihat 7 DIK Final 2026 <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Berita Terkini */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Publikasi &amp; Kegiatan</div>
              <h2 className="section-title">Berita Terkini PPID &amp; Bapenda</h2>
            </div>
            <Link href="/berita" className="btn btn-outline btn-sm">
              Lihat Semua Berita <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {articles.map((art) => (
              <article key={art.id} className="article-card">
                <div className="article-thumb-wrap">
                  <span className="badge badge-brand article-thumb-badge">
                    {art.category.replace("_", " ")}
                  </span>
                  <img
                    src={art.coverImage || "/images/hero-bapenda.jpg"}
                    alt={art.title}
                    className="article-thumb"
                  />
                </div>
                <div className="article-body">
                  <div className="article-meta">
                    <span>
                      {new Date(art.publishedAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="article-title">{art.title}</h3>
                  <p className="article-excerpt">{art.excerpt}</p>
                  <Link href={`/berita#${art.slug}`} className="shortcut-cta">
                    Baca Selengkapnya <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lensa PPID (Foto, Video, & BISINDO) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Dokumentasi &amp; Inklusivitas Disabilitas</div>
              <h2 className="section-title">Lensa PPID &amp; Layanan BISINDO</h2>
              <p className="section-desc">
                Dokumentasi layanan informasi publik dan konten ramah disabilitas
                (Bahasa Isyarat Indonesia / BISINDO) sesuai Pasal 24 PerKI No. 1/2021.
              </p>
            </div>
          </div>
          <LensaGallery items={mediaItems} />
        </div>
      </section>

      {/* Link Terkait */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Sinergi &amp; Layanan Terintegrasi</div>
              <h2 className="section-title">Link Terkait &amp; Aplikasi Layanan Pajak</h2>
            </div>
          </div>

          <div className="grid-4">
            {RELATED_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="card card-interactive"
                style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                  }}
                >
                  <span className="badge badge-neutral">{item.category}</span>
                  <ExternalLink size={14} color="var(--brand-700)" />
                </div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{item.name}</div>
                <p style={{ fontSize: "0.8rem", color: "var(--ink-600)" }}>
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
