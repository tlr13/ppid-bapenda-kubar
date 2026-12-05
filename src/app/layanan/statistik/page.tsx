"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, CheckCircle2, Send, Star } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";

interface StatsData {
  dipByCategory: {
    BERKALA: number;
    SETIAP_SAAT: number;
    SERTA_MERTA: number;
    DIKECUALIKAN: number;
  };
  totalDocuments: number;
  totalDownloads: number;
  requests: {
    total: number;
    grantedFull: number;
    grantedPartial: number;
    rejected: number;
    inProgress: number;
    avgFulfillmentDays: number;
  };
  objections: { total: number; resolved: number };
  disputes: number;
  surveys: { total: number; ikmScore: number };
  units: { id: string; shortName: string; documentCount: number; requestCount: number }[];
}

export default function StatistikDanSurveiPage() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [respondentName, setRespondentName] = useState("");
  const [serviceType, setServiceType] = useState("PERMOHONAN_INFO");
  const [scores, setScores] = useState({
    scoreClarity: 4,
    scoreProcedure: 4,
    scoreSpeed: 4,
    scoreCost: 4,
    scoreOfficer: 4,
    scoreFacility: 4,
  });
  const [suggestion, setSuggestion] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState("");
  const [error, setError] = useState("");

  async function loadStats() {
    const res = await fetch("/api/stats");
    if (res.ok) {
      setStats(await res.json());
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setStats(data);
        }
      })
      .catch(() => {
        // ignore transient load error
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSurveySubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmittedMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/surveys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          respondentName,
          serviceType,
          ...scores,
          suggestion,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan survei.");
      } else {
        setSubmittedMsg(data.message);
        setRespondentName("");
        setSuggestion("");
        await loadStats();
      }
    } catch {
      setError("Gangguan koneksi saat mengirim survei.");
    } finally {
      setSubmitting(false);
    }
  }

  const maxDip = stats
    ? Math.max(
        1,
        stats.dipByCategory.BERKALA,
        stats.dipByCategory.SETIAP_SAAT,
        stats.dipByCategory.SERTA_MERTA,
        stats.dipByCategory.DIKECUALIKAN
      )
    : 1;

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Layanan PPID</span>
            <span>/</span>
            <span>Statistik &amp; Survei Kepuasan (SKM)</span>
          </div>
          <h1>Statistik Layanan Informasi Publik &amp; Survei Kepuasan (SKM)</h1>
          <p>
            Transparansi ringkasan akses informasi publik secara real-time sesuai
            Pasal 17 ayat (1) huruf e Perbup Kutai Barat No. 14/2015 serta sarana
            penilaian Indeks Kepuasan Masyarakat (IKM) layanan PPID Bapenda.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* KPI Grid */}
          <div className="grid-4" style={{ marginBottom: "1.75rem" }}>
            <div className="card">
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase" }}>
                Total Permohonan Informasi
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--brand-800)", marginTop: "0.25rem" }}>
                {stats?.requests.total ?? "—"}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--ink-600)" }}>
                Rata-rata pemenuhan: <strong>{stats?.requests.avgFulfillmentDays ?? 0} hari kerja</strong>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase" }}>
                Nilai IKM / SKM Layanan
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--gold-700)", marginTop: "0.25rem" }}>
                {stats?.surveys.ikmScore ?? "—"}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--ink-600)" }}>
                Dari <strong>{stats?.surveys.total ?? 0}</strong> responden (Skala 25–100)
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase" }}>
                Katalog Publik &amp; Unduhan
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--brand-800)", marginTop: "0.25rem" }}>
                {stats?.totalDocuments ?? "—"}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--ink-600)" }}>
                Total unduhan publik: <strong>{stats?.totalDownloads ?? 0}x</strong>
              </div>
            </div>

            <div className="card">
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase" }}>
                Keberatan &amp; Sengketa
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--ink-900)", marginTop: "0.25rem" }}>
                {stats?.objections.total ?? 0} / {stats?.disputes ?? 0}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--ink-600)" }}>
                Keberatan ({stats?.objections.resolved ?? 0} selesai) • Sengketa KI
              </div>
            </div>
          </div>

          {/* Visualisasi Infografis */}
          <div className="grid-2" style={{ marginBottom: "2.25rem" }}>
            <div className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <BarChart3 size={19} color="var(--brand-700)" />
                <h2 style={{ fontSize: "1.08rem" }}>Distribusi 4 Klasifikasi Informasi Publik</h2>
              </div>
              {stats && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  {[
                    { label: "Informasi Berkala", val: stats.dipByCategory.BERKALA, color: "var(--brand-700)" },
                    { label: "Informasi Setiap Saat", val: stats.dipByCategory.SETIAP_SAAT, color: "var(--info-700)" },
                    { label: "Informasi Serta Merta", val: stats.dipByCategory.SERTA_MERTA, color: "var(--gold-600)" },
                    { label: "Informasi Dikecualikan (DIK Final 2026)", val: stats.dipByCategory.DIKECUALIKAN, color: "var(--danger-700)" },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", fontWeight: 600, marginBottom: "0.3rem" }}>
                        <span>{bar.label}</span>
                        <span>{bar.val} item</span>
                      </div>
                      <div style={{ height: 11, background: "var(--surface-muted)", borderRadius: 999, overflow: "hidden" }}>
                        <div
                          style={{
                            width: `${Math.max(6, (bar.val / maxDip) * 100)}%`,
                            height: "100%",
                            background: bar.color,
                            borderRadius: 999,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card">
              <h2 style={{ fontSize: "1.08rem", marginBottom: "1rem" }}>
                Rincian Keputusan Permohonan Informasi &amp; Sebaran Per Bidang
              </h2>
              {stats && (
                <>
                  <div className="grid-2" style={{ gap: "0.75rem", marginBottom: "1rem" }}>
                    <div style={{ padding: "0.75rem", background: "var(--success-100)", borderRadius: "var(--radius-sm)" }}>
                      <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--success-700)" }}>Dikabulkan Penuh / Sebagian</div>
                      <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--success-700)" }}>
                        {stats.requests.grantedFull + stats.requests.grantedPartial}
                      </div>
                    </div>
                    <div style={{ padding: "0.75rem", background: "var(--danger-100)", borderRadius: "var(--radius-sm)" }}>
                      <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--danger-700)" }}>Ditolak Tertulis (DIK/Tidak Dikuasai)</div>
                      <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--danger-700)" }}>
                        {stats.requests.rejected}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.84rem" }}>
                    {stats.units.map((u) => (
                      <div
                        key={u.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: "0.45rem 0.65rem",
                          background: "var(--surface-subtle)",
                          borderRadius: "var(--radius-sm)",
                        }}
                      >
                        <span style={{ fontWeight: 600 }}>{u.shortName}</span>
                        <span style={{ color: "var(--ink-600)" }}>
                          {u.documentCount} dokumen • {u.requestCount} tiket
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Pemantauan & Evaluasi 4 Aspek (BAB VI Pasal 70-71 Permendagri No. 2 Tahun 2026) */}
          <div className="card" style={{ marginBottom: "2.25rem", borderColor: "var(--brand-700)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.9rem" }}>
              <div>
                <div style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--brand-700)", textTransform: "uppercase" }}>
                  BAB VI Pasal 70–71 Permendagri Nomor 2 Tahun 2026
                </div>
                <h2 style={{ fontSize: "1.18rem" }}>
                  Pemantauan &amp; Evaluasi Kinerja Layanan Informasi Publik (4 Aspek Wajib)
                </h2>
              </div>
              <span className="badge badge-success">Evaluasi Berkala Min. 1x / Tahun</span>
            </div>
            <div className="grid-2">
              {[
                {
                  no: 1,
                  aspect: "Kebijakan Layanan Informasi Publik",
                  ref: "Pasal 71(1) huruf a",
                  detail:
                    "10 SOP 2026, Maklumat Pelayanan 6 Unsur, Rencana Layanan 2026, DIP mutakhir 6 bulanan, dan 7 DIK Final hasil Uji Konsekuensi.",
                  badge: "Terpenuhi",
                },
                {
                  no: 2,
                  aspect: "Kelembagaan PPID",
                  ref: "Pasal 71(1) huruf b",
                  detail:
                    "Penanggung Jawab (Kepala Bapenda), PPID Pelaksana (Sekretaris), 4 Bidang Petugas Layanan (SK 494/2026), dan sinergi FKPPID.",
                  badge: "Terpenuhi",
                },
                {
                  no: 3,
                  aspect: "Pelaksanaan Pelayanan Informasi Publik",
                  ref: "Pasal 71(1) huruf c",
                  detail:
                    "SLA 3 HK / 10+7 HK / 30 HK, Penerusan 3 HK (permohonan) & 1 HK (keberatan), Register 17 & 10 unsur, Pertanyaan Umum (FAQ), Open Data, dan aksesibilitas disabilitas.",
                  badge: "Terpenuhi",
                },
                {
                  no: 4,
                  aspect: "Kepuasan Masyarakat (SKM / IKM)",
                  ref: "Pasal 71(1) huruf d",
                  detail: `Indeks Kepuasan Masyarakat berjalan: ${stats?.surveys.ikmScore ?? "—"} dari ${stats?.surveys.total ?? 0} responden (diukur berkelanjutan melalui formulir SKM di bawah).`,
                  badge: "Aktif Berjalan",
                },
              ].map((m) => (
                <div
                  key={m.no}
                  style={{
                    padding: "0.95rem 1rem",
                    background: "var(--surface-subtle)",
                    border: "1px solid var(--border-light)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--brand-900)" }}>
                      {m.no}. {m.aspect}
                    </span>
                    <span className="badge badge-success">{m.badge}</span>
                  </div>
                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--gold-700)", marginBottom: "0.3rem" }}>
                    {m.ref}
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "var(--ink-600)", margin: 0 }}>
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Formulir Survei Kepuasan Masyarakat (SKM) */}
          <div id="survei" className="card">
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.5rem" }}>
              <Star size={20} color="var(--gold-600)" />
              <h2 style={{ fontSize: "1.25rem" }}>
                Formulir Survei Kepuasan Masyarakat (SKM) Layanan PPID Bapenda
              </h2>
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--ink-600)", marginBottom: "1.25rem" }}>
              Berikan penilaian Anda dengan skala 1 (Tidak Baik) s.d. 4 (Sangat Baik)
              mengacu PermenPAN-RB No. 14 Tahun 2017 untuk membantu kami meningkatkan
              mutu layanan informasi publik.
            </p>

            {submittedMsg && (
              <div className="alert alert-success" style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <CheckCircle2 size={18} /> {submittedMsg}
              </div>
            )}
            {error && (
              <div className="alert alert-danger" style={{ marginBottom: "1rem" }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSurveySubmit}>
              <div className="form-grid" style={{ marginBottom: "1.25rem" }}>
                <div className="form-field">
                  <label htmlFor="respName" className="form-label">
                    Nama Responden (Opsional / Boleh Anonim)
                  </label>
                  <input
                    id="respName"
                    className="form-input"
                    placeholder="Kosongkan jika ingin anonim"
                    value={respondentName}
                    onChange={(e) => setRespondentName(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="svcType" className="form-label">
                    Jenis Layanan yang Dinilai
                  </label>
                  <select
                    id="svcType"
                    className="form-select"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                  >
                    <option value="PERMOHONAN_INFO">Layanan Permohonan Informasi Publik</option>
                    <option value="LAYANAN_DIP">Akses Daftar Informasi Publik (DIP) Website</option>
                    <option value="KEBERATAN">Layanan Pengajuan Keberatan</option>
                    <option value="KONSULTASI_PAJAK">Informasi &amp; Konsultasi Pajak Daerah</option>
                  </select>
                </div>

                {[
                  { key: "scoreClarity", label: "1. Kejelasan Persyaratan & Informasi Layanan" },
                  { key: "scoreProcedure", label: "2. Kemudahan Sistem, Mekanisme & Prosedur" },
                  { key: "scoreSpeed", label: "3. Ketepatan & Kecepatan Waktu Penyelesaian (SLA)" },
                  { key: "scoreCost", label: "4. Kewajaran Biaya / Tarif Layanan (Gratis Digital)" },
                  { key: "scoreOfficer", label: "5. Kompetensi & Keramahan Petugas PPID" },
                  { key: "scoreFacility", label: "6. Kualitas Sarana Portal & Aksesibilitas Disabilitas" },
                ].map((q) => (
                  <div className="form-field" key={q.key}>
                    <label htmlFor={q.key} className="form-label">
                      {q.label}
                    </label>
                    <select
                      id={q.key}
                      className="form-select"
                      value={scores[q.key as keyof typeof scores]}
                      onChange={(e) =>
                        setScores((prev) => ({
                          ...prev,
                          [q.key]: Number(e.target.value),
                        }))
                      }
                    >
                      <option value={4}>4 — Sangat Baik / Sangat Memuaskan</option>
                      <option value={3}>3 — Baik / Memuaskan</option>
                      <option value={2}>2 — Kurang Baik</option>
                      <option value={1}>1 — Tidak Baik</option>
                    </select>
                  </div>
                ))}

                <div className="form-field full">
                  <label htmlFor="suggestion" className="form-label">
                    Saran &amp; Masukan Perbaikan Layanan
                  </label>
                  <textarea
                    id="suggestion"
                    rows={3}
                    className="form-textarea"
                    placeholder="Tulis saran Anda bagi peningkatan kualitas layanan PPID Bapenda Kutai Barat..."
                    value={suggestion}
                    onChange={(e) => setSuggestion(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Send size={16} />
                {submitting ? "Mengirim Penilaian..." : "Kirim Survei Kepuasan"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
