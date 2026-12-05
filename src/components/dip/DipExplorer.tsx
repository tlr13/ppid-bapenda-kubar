"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Download, Search, ExternalLink, Database, LockKeyhole } from "lucide-react";

interface DocRow {
  id: string;
  dipNumber: string | null;
  title: string;
  category: string;
  sectionGroup: string;
  summary: string;
  ownerUnitText: string;
  bapendaUnitId: string | null;
  responsibleRole: string;
  creationPeriod: string;
  availableFormat: string;
  retentionPeriod: string;
  year: number;
  filePath: string | null;
  openDataPath: string | null;
  externalUrl: string | null;
  downloadCount: number;
}

interface UnitOption {
  id: string;
  shortName: string;
}

export default function DipExplorer({
  initialDocs,
  units,
  initialCategory = "ALL",
  dikCount,
}: {
  initialDocs: DocRow[];
  units: UnitOption[];
  initialCategory?: string;
  dikCount: number;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [unitId, setUnitId] = useState("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return initialDocs.filter((d) => {
      if (category !== "ALL" && d.category !== category) return false;
      if (unitId !== "ALL" && d.bapendaUnitId !== unitId) return false;
      if (query.trim()) {
        const hay = `${d.dipNumber ?? ""} ${d.title} ${d.summary} ${d.ownerUnitText}`.toLowerCase();
        if (!hay.includes(query.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [initialDocs, category, unitId, query]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <div className="tabs-row" style={{ marginBottom: "1rem" }}>
          {[
            { key: "ALL", label: `Semua Informasi (${initialDocs.length})` },
            {
              key: "BERKALA",
              label: `Berkala (${initialDocs.filter((d) => d.category === "BERKALA").length})`,
            },
            {
              key: "SETIAP_SAAT",
              label: `Setiap Saat (${initialDocs.filter((d) => d.category === "SETIAP_SAAT").length})`,
            },
            {
              key: "SERTA_MERTA",
              label: `Serta Merta (${initialDocs.filter((d) => d.category === "SERTA_MERTA").length})`,
            },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              className={`tab-btn ${category === t.key ? "active" : ""}`}
              onClick={() => setCategory(t.key)}
            >
              {t.label}
            </button>
          ))}
          <Link
            href="/informasi-publik/dikecualikan"
            className="tab-btn"
            style={{
              background: "var(--danger-100)",
              color: "var(--danger-700)",
              borderColor: "#fecdca",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
            }}
          >
            <LockKeyhole size={14} /> Dikecualikan ({dikCount} DIK Final)
          </Link>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="dip-search" className="form-label">
              Cari Judul / Ringkasan / Nomor DIP
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="dip-search"
                type="text"
                className="form-input"
                placeholder="Contoh: Renstra, Realisasi PAD, Perda 1/2024, SOP..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ paddingLeft: "2.3rem" }}
              />
              <Search
                size={16}
                color="var(--ink-500)"
                style={{ position: "absolute", left: "0.75rem", top: "0.8rem" }}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="dip-unit" className="form-label">
              Filter Unit / Bidang Penguasai (Perbup 31/2021)
            </label>
            <select
              id="dip-unit"
              className="form-select"
              value={unitId}
              onChange={(e) => setUnitId(e.target.value)}
            >
              <option value="ALL">Seluruh Bidang Bapenda</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tabel 7 Unsur Wajib DIP (Lampiran I PerKI No. 1/2021) */}
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Ringkasan Isi Informasi</th>
              <th>Unit Penguasai &amp; Penanggung Jawab</th>
              <th>Waktu / Bentuk / Retensi</th>
              <th>Klasifikasi</th>
              <th>Akses &amp; Unduh</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "2rem", color: "var(--ink-500)" }}>
                  Tidak ditemukan dokumen yang cocok dengan filter pencarian Anda.
                </td>
              </tr>
            ) : (
              filtered.map((doc, i) => (
                <tr key={doc.id}>
                  <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {doc.dipNumber || i + 1}
                  </td>
                  <td style={{ minWidth: 260 }}>
                    <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>{doc.title}</div>
                    <div style={{ fontSize: "0.82rem", color: "var(--ink-600)" }}>
                      {doc.summary}
                    </div>
                  </td>
                  <td style={{ minWidth: 190 }}>
                    <div style={{ fontWeight: 600, fontSize: "0.84rem" }}>{doc.ownerUnitText}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", marginTop: "0.2rem" }}>
                      PJ: {doc.responsibleRole}
                    </div>
                  </td>
                  <td style={{ minWidth: 170, fontSize: "0.8rem", color: "var(--ink-600)" }}>
                    <div><strong>Waktu:</strong> {doc.creationPeriod}</div>
                    <div><strong>Bentuk:</strong> {doc.availableFormat}</div>
                    <div><strong>Retensi:</strong> {doc.retentionPeriod}</div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        doc.category === "SERTA_MERTA"
                          ? "badge-gold"
                          : doc.category === "BERKALA"
                            ? "badge-brand"
                            : "badge-info"
                      }`}
                    >
                      {doc.category.replace("_", " ")}
                    </span>
                    <div style={{ fontSize: "0.74rem", color: "var(--ink-500)", marginTop: "0.35rem" }}>
                      Tahun {doc.year} • {doc.downloadCount} unduhan
                    </div>
                  </td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                      {doc.filePath ? (
                        <a
                          href={`/api/documents/${doc.id}/download`}
                          className="btn btn-primary btn-sm"
                        >
                          <Download size={14} /> Unduh PDF
                        </a>
                      ) : doc.externalUrl ? (
                        <a
                          href={`/api/documents/${doc.id}/download`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          <ExternalLink size={14} /> Buka Tautan
                        </a>
                      ) : (
                        <Link href="/layanan/permohonan" className="btn btn-outline btn-sm">
                          Mohon Salinan
                        </Link>
                      )}
                      {doc.openDataPath && (
                        <a
                          href={`/api/documents/${doc.id}/download?format=opendata`}
                          className="btn btn-outline btn-sm"
                          title="Format terbuka CSV/JSON sesuai SOP-05 Interoperabilitas Data"
                        >
                          <Database size={13} /> Open Data
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
