"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Mail,
  Phone,
  LogIn,
  Menu,
  X,
  Clock,
} from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";

const NAV_GROUPS = [
  {
    label: "Profil",
    items: [
      {
        title: "Profil PPID Bapenda",
        desc: "Gambaran umum, Visi-Misi & Tugas PPID",
        href: "/profil",
      },
      {
        title: "Tim PPID Pelaksana 2026",
        desc: "Susunan SK No. 800.1.1.3/494/BAPENDA/V/2026",
        href: "/profil#tim-ppid",
      },
      {
        title: "Struktur & SOTK Bapenda",
        desc: "5 Bidang sesuai Perbup Kubar No. 31/2021",
        href: "/profil#sotk",
      },
      {
        title: "Rencana Layanan Informasi 2026",
        desc: "Kebijakan, SDM & Sarpras (Pasal 44–46 Permendagri 2/2026)",
        href: "/profil#rencana-layanan",
      },
      {
        title: "Maklumat Pelayanan",
        desc: "6 Unsur Wajib (Pasal 43 Permendagri 2/2026 & SOP-09)",
        href: "/profil#maklumat",
      },
    ],
  },
  {
    label: "Informasi Publik",
    items: [
      {
        title: "Daftar Informasi Publik (DIP)",
        desc: "Katalog lengkap 7 unsur wajib + Open Data / Satu Data",
        href: "/informasi-publik",
      },
      {
        title: "Informasi Berkala",
        desc: "Profil, Renstra, LKjIP, Keuangan, Realisasi PAD",
        href: "/informasi-publik?kategori=BERKALA",
      },
      {
        title: "Informasi Setiap Saat",
        desc: "DIP, RKA/DPA, Perda/Perbup Pajak, 10 SOP",
        href: "/informasi-publik?kategori=SETIAP_SAAT",
      },
      {
        title: "Informasi Serta Merta",
        desc: "Insentif / penghapusan denda pajak & jatuh tempo",
        href: "/informasi-publik?kategori=SERTA_MERTA",
      },
      {
        title: "7 Informasi Dikecualikan (DIK)",
        desc: "Penetapan No. 500.12.1/643/Diskominfo-UMUM/VI/2026",
        href: "/informasi-publik/dikecualikan",
      },
    ],
  },
  {
    label: "Layanan PPID",
    items: [
      {
        title: "Pertanyaan Umum (FAQ)",
        desc: "Jawaban cepat resmi (Pasal 13 ayat 5 Permendagri 2/2026)",
        href: "/layanan/faq",
      },
      {
        title: "Form Permohonan Informasi",
        desc: "Permendagri 2/2026 & SOP-01 (SLA 3 HK / 10+7 HK)",
        href: "/layanan/permohonan",
      },
      {
        title: "Form Pengajuan Keberatan",
        desc: "7 Alasan UU KIP (Penerusan 1 HK • Tanggapan 30 HK)",
        href: "/layanan/keberatan",
      },
      {
        title: "Cek Status Tiket",
        desc: "Lacak progres permohonan & keberatan real-time",
        href: "/layanan/cek-status",
      },
      {
        title: "10 SOP Layanan PPID 2026",
        desc: "Standar Operasional Prosedur + Unduh PDF resmi",
        href: "/layanan/sop",
      },
      {
        title: "Alur Sengketa & Pengaduan",
        desc: "Komisi Informasi Kaltim & SP4N-LAPOR!",
        href: "/layanan/alur-sengketa",
      },
      {
        title: "Statistik, Evaluasi 4 Aspek & SKM",
        desc: "Evaluasi Permendagri 2/2026 & Survei Kepuasan",
        href: "/layanan/statistik",
      },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isTrial = process.env.NEXT_PUBLIC_TRIAL_MODE === "true";

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-group">
            <a href={`mailto:${AGENCY_INFO.email}`} className="topbar-item">
              <Mail size={14} aria-hidden="true" />
              <span>{AGENCY_INFO.email}</span>
            </a>
            <a href={`tel:${AGENCY_INFO.phone}`} className="topbar-item">
              <Phone size={14} aria-hidden="true" />
              <span>{AGENCY_INFO.phoneDisplay}</span>
            </a>
            <span className="topbar-item">
              <Clock size={14} aria-hidden="true" />
              <span>Senin–Kamis 08.00–16.00 | Jumat 08.00–11.30 WITA</span>
            </span>
          </div>
          <div className="topbar-group">
            {isTrial && (
              <span className="topbar-trial-tag">Mode Uji Coba Portal</span>
            )}
            <a
              href={AGENCY_INFO.social.ppidUtama}
              target="_blank"
              rel="noreferrer"
              className="topbar-item"
            >
              PPID Kabupaten Kubar
            </a>
            <a
              href={AGENCY_INFO.social.spanLapor}
              target="_blank"
              rel="noreferrer"
              className="topbar-item"
            >
              SP4N-LAPOR!
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container navbar-inner">
          <Link href="/" className="brand-link">
            <img
              src="/images/logo-kubar.png"
              alt="Logo Resmi Kabupaten Kutai Barat — Tanaa Purai Ngeriman"
              className="brand-logo"
            />
            <div>
              <div className="brand-text-title">PPID PELAKSANA BAPENDA</div>
              <div className="brand-text-sub">
                Kabupaten Kutai Barat • Tanaa Purai Ngeriman
              </div>
            </div>
          </Link>

          <nav className="nav-desktop" aria-label="Navigasi Utama">
            <Link
              href="/"
              className={`nav-link ${pathname === "/" ? "active" : ""}`}
            >
              Beranda
            </Link>

            {NAV_GROUPS.map((group) => {
              const isGroupActive =
                (group.label === "Profil" && pathname.startsWith("/profil")) ||
                (group.label === "Informasi Publik" &&
                  pathname.startsWith("/informasi-publik")) ||
                (group.label === "Layanan PPID" && pathname.startsWith("/layanan"));
              return (
                <div className="nav-item-wrap" key={group.label}>
                  <button
                    type="button"
                    className={`nav-trigger ${isGroupActive ? "active" : ""}`}
                    aria-haspopup="true"
                  >
                    {group.label}
                    <ChevronDown size={15} aria-hidden="true" />
                  </button>
                  <div className="nav-dropdown" role="menu">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="nav-dropdown-link"
                        role="menuitem"
                      >
                        <span className="nav-dropdown-title">{item.title}</span>
                        <span className="nav-dropdown-desc">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}

            <Link
              href="/regulasi"
              className={`nav-link ${pathname.startsWith("/regulasi") ? "active" : ""}`}
            >
              Regulasi &amp; Pajak
            </Link>
            <Link
              href="/berita"
              className={`nav-link ${pathname.startsWith("/berita") ? "active" : ""}`}
            >
              Berita &amp; Galeri
            </Link>
            <Link href="/admin/login" className="nav-login-btn">
              <LogIn size={15} aria-hidden="true" />
              Login Petugas
            </Link>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? "open" : ""}`}>
          <div className="mobile-nav-group">
            <div className="mobile-nav-list">
              <Link
                href="/"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Beranda
              </Link>
            </div>
          </div>
          {NAV_GROUPS.map((group) => (
            <div className="mobile-nav-group" key={group.label}>
              <div className="mobile-nav-heading">{group.label}</div>
              <div className="mobile-nav-list">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="mobile-nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="mobile-nav-group">
            <div className="mobile-nav-heading">Lainnya</div>
            <div className="mobile-nav-list">
              <Link
                href="/regulasi"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Regulasi &amp; Layanan Pajak
              </Link>
              <Link
                href="/berita"
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Berita &amp; Lensa PPID
              </Link>
              <Link
                href="/admin/login"
                className="btn btn-primary"
                style={{ marginTop: "0.5rem" }}
                onClick={() => setMobileOpen(false)}
              >
                <LogIn size={16} /> Login Petugas PPID
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
