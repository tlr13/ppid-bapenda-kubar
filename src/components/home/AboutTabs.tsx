"use client";

import React, { useState } from "react";
import { AGENCY_INFO, PPID_TEAM_SK_2026 } from "@/lib/constants";

export default function AboutTabs() {
  const [tab, setTab] = useState<"sambutan" | "visimisi" | "tugas">("sambutan");

  return (
    <div>
      <div className="tabs-row" role="tablist" aria-label="Sekilas Tentang PPID Bapenda">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "sambutan"}
          className={`tab-btn ${tab === "sambutan" ? "active" : ""}`}
          onClick={() => setTab("sambutan")}
        >
          Sambutan Pimpinan
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "visimisi"}
          className={`tab-btn ${tab === "visimisi" ? "active" : ""}`}
          onClick={() => setTab("visimisi")}
        >
          Visi &amp; Misi
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "tugas"}
          className={`tab-btn ${tab === "tugas" ? "active" : ""}`}
          onClick={() => setTab("tugas")}
        >
          Tugas &amp; 4 Bidang PPID
        </button>
      </div>

      {tab === "sambutan" && (
        <div className="card">
          <p style={{ color: "var(--ink-700)", marginBottom: "0.85rem", fontSize: "0.94rem" }}>
            Sejalan dengan semangat penyelenggaraan pemerintahan yang bersih,
            transparan, akuntabel, dan berorientasi pada pelayanan publik,
            Portal PPID Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat
            hadir menjembatani kebutuhan masyarakat terhadap informasi kebijakan,
            peraturan pajak daerah, retribusi daerah, serta pengelolaan pendapatan
            daerah.
          </p>
          <p style={{ color: "var(--ink-700)", marginBottom: "1rem", fontSize: "0.94rem" }}>
            Kami berkomitmen memenuhi hak masyarakat atas informasi publik secara
            cepat, tepat waktu, biaya ringan, dan ramah penyandang disabilitas
            untuk mewujudkan{" "}
            <strong>{AGENCY_INFO.motto}</strong>.
          </p>
          <div
            style={{
              paddingTop: "0.85rem",
              borderTop: "1px solid var(--border-light)",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.5rem",
            }}
          >
            <div>
              <div style={{ fontWeight: 800, color: "var(--brand-900)" }}>
                {AGENCY_INFO.leadership.pengarah.name}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--ink-500)" }}>
                {AGENCY_INFO.leadership.pengarah.title} • NIP. {AGENCY_INFO.leadership.pengarah.nip}
              </div>
            </div>
            <span className="badge badge-brand">Penanggung Jawab Perangkat Daerah</span>
          </div>
        </div>
      )}

      {tab === "visimisi" && (
        <div className="card">
          <h3 style={{ fontSize: "1.02rem", marginBottom: "0.45rem", color: "var(--brand-800)" }}>
            Visi Daerah &amp; Komitmen Layanan PPID
          </h3>
          <p style={{ fontSize: "0.93rem", color: "var(--ink-700)", marginBottom: "1rem" }}>
            Mewujudkan <strong>{AGENCY_INFO.motto}</strong> melalui tata kelola
            pelayanan informasi publik sesuai <strong>Permendagri No. 2 Tahun 2026</strong>{" "}
            secara transparan, akuntabel, cepat, tepat waktu, dan inklusif (
            <em>&ldquo;{AGENCY_INFO.tagline}&rdquo;</em>).
          </p>
          <h3 style={{ fontSize: "1.02rem", marginBottom: "0.45rem", color: "var(--brand-800)" }}>
            Misi Pelayanan Informasi Publik Bapenda
          </h3>
          <ul
            style={{
              margin: 0,
              paddingLeft: "1.2rem",
              color: "var(--ink-700)",
              fontSize: "0.9rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
            }}
          >
            <li>
              Menyediakan, mengumpulkan, mendokumentasikan, dan mengumumkan
              Daftar Informasi Publik (DIP) Bapenda secara akurat dan mutakhir
              minimal setiap 6 bulan (Pasal 7 &amp; 35 Permendagri 2/2026).
            </li>
            <li>
              Melaksanakan layanan permohonan informasi (10 + 7 hari kerja) dan
              keberatan (penerusan 1 HK, tanggapan 30 HK) dengan biaya ringan,
              cara sederhana, dan aksesibel bagi penyandang disabilitas (Pasal 42).
            </li>
            <li>
              Menjaga kerahasiaan 7 Informasi yang Dikecualikan berdasarkan Uji
              Konsekuensi, UU HKPD, UU PDP, dan UU ITE secara ketat dan terbatas.
            </li>
            <li>
              Mendorong digitalisasi layanan pendapatan daerah (E-Pelayanan, AP
              SEMPEKAT, Portal Satu Data) serta sinergi FKPPID bersama PPID Kabupaten Kutai Barat.
            </li>
          </ul>
        </div>
      )}

      {tab === "tugas" && (
        <div className="card">
          <p style={{ fontSize: "0.86rem", color: "var(--ink-600)", marginBottom: "0.9rem" }}>
            Berdasarkan <strong>Permendagri No. 2 Tahun 2026</strong> dan{" "}
            <strong>SK Kepala Bapenda No. {AGENCY_INFO.decrees.skPpidNo}</strong>{" "}
            tanggal {AGENCY_INFO.decrees.skPpidDate}, PPID Pelaksana (Sekretaris Bapenda:{" "}
            <strong>{AGENCY_INFO.leadership.ppidPelaksana.name}</strong>) didukung oleh 4 bidang:
          </p>
          <div style={{ display: "grid", gap: "0.65rem" }}>
            {PPID_TEAM_SK_2026.map((team) => (
              <div
                key={team.group}
                style={{
                  padding: "0.75rem 0.9rem",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--surface-subtle)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "var(--brand-900)" }}>
                  {team.group}
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--ink-600)", marginTop: "0.18rem" }}>
                  {team.duties}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
