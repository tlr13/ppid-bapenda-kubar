import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1rem" }}>
              <img
                src="/images/logo-kubar.png"
                alt="Logo Kabupaten Kutai Barat"
                style={{ width: 46, height: 50, objectFit: "contain" }}
              />
              <div>
                <div style={{ fontWeight: 800, color: "#fff", fontSize: "1rem" }}>
                  PPID Pelaksana Bapenda
                </div>
                <div style={{ fontSize: "0.8rem", color: "#f3dc9a" }}>
                  Kabupaten Kutai Barat • {AGENCY_INFO.emblemMotto}
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.86rem", lineHeight: 1.65, color: "#c5ded0", marginBottom: "0.85rem" }}>
              &ldquo;{AGENCY_INFO.tagline}&rdquo; — Melayani kebutuhan informasi publik secara
              cepat, tepat waktu, biaya ringan, cara sederhana, dan ramah penyandang disabilitas
              sesuai UU No. 14/2008, Permendagri No. 2/2026 &amp; PerKI No. 1/2021.
            </p>
            <div style={{ fontSize: "0.78rem", color: "#9dc2ae" }}>
              SK Penetapan PPID: {AGENCY_INFO.decrees.skPpidNo} ({AGENCY_INFO.decrees.skPpidDate})
            </div>
          </div>

          <div>
            <div className="footer-heading">Layanan Utama PPID</div>
            <ul className="footer-links">
              <li><Link href="/layanan/faq">Pertanyaan Umum (FAQ)</Link></li>
              <li><Link href="/layanan/permohonan">Form Permohonan Informasi</Link></li>
              <li><Link href="/layanan/keberatan">Form Pengajuan Keberatan</Link></li>
              <li><Link href="/layanan/cek-status">Cek Status Tiket</Link></li>
              <li><Link href="/layanan/sop">10 SOP Layanan PPID 2026</Link></li>
              <li><Link href="/layanan/statistik">Statistik, Evaluasi &amp; SKM</Link></li>
              <li><Link href="/layanan/alur-sengketa">Alur Penyelesaian Sengketa</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Informasi Publik &amp; Tautan</div>
            <ul className="footer-links">
              <li><Link href="/informasi-publik">Daftar Informasi Publik (DIP)</Link></li>
              <li><Link href="/informasi-publik/dikecualikan">7 Informasi Dikecualikan (DIK)</Link></li>
              <li><Link href="/regulasi">Regulasi (Permendagri 2/2026 &amp; Pajak)</Link></li>
              <li><Link href="/profil#rencana-layanan">Rencana Layanan Informasi 2026</Link></li>
              <li>
                <a href={AGENCY_INFO.social.satuData} target="_blank" rel="noreferrer">
                  Portal Satu Data (Pasal 6) <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={AGENCY_INFO.social.ppidUtama} target="_blank" rel="noreferrer">
                  PPID Kabupaten Kutai Barat <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={AGENCY_INFO.social.spanLapor} target="_blank" rel="noreferrer">
                  Kanal Pengaduan SP4N-LAPOR! <ExternalLink size={12} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Sekretariat PPID Bapenda</div>
            <ul className="footer-links" style={{ gap: "0.7rem" }}>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "flex-start" }}>
                <MapPin size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2, color: "#dca82a" }} />
                <span>{AGENCY_INFO.address}, Kode Pos {AGENCY_INFO.postalCode}</span>
              </li>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "center" }}>
                <Phone size={15} aria-hidden="true" style={{ flexShrink: 0, color: "#dca82a" }} />
                <a href={`tel:${AGENCY_INFO.phone}`}>{AGENCY_INFO.phoneDisplay}</a>
              </li>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "center" }}>
                <Mail size={15} aria-hidden="true" style={{ flexShrink: 0, color: "#dca82a" }} />
                <a href={`mailto:${AGENCY_INFO.email}`}>{AGENCY_INFO.email}</a>
              </li>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "flex-start" }}>
                <Clock size={15} aria-hidden="true" style={{ flexShrink: 0, marginTop: 3, color: "#dca82a" }} />
                <span>
                  {AGENCY_INFO.serviceHours.monThu}
                  <br />
                  {AGENCY_INFO.serviceHours.friday}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {AGENCY_INFO.agencyName}. Seluruh hak dilindungi.
          </span>
          <span>
            Motto Daerah: <em>{AGENCY_INFO.motto}</em>
          </span>
        </div>
      </div>
    </footer>
  );
}
