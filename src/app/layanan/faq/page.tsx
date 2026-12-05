"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, HelpCircle, Search, ArrowRight, FileText } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import { FAQ_CATEGORIES } from "@/lib/constants";

interface FaqRow {
  id: string;
  category: string;
  question: string;
  answer: string;
  relatedUrl: string | null;
}

export default function FaqPertanyaanUmumPage() {
  const [faqs, setFaqs] = useState<FaqRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("ALL");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/faq")
      .then((res) => (res.ok ? res.json() : { faqs: [] }))
      .then((data) => {
        if (!active) return;
        const rows = (data.faqs || []) as FaqRow[];
        setFaqs(rows);
        if (rows.length > 0) setOpenId(rows[0].id);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = faqs.filter((item) => {
    const catMatch = category === "ALL" || item.category === category;
    const q = query.trim().toLowerCase();
    const textMatch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return catMatch && textMatch;
  });

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Layanan PPID</span>
            <span>/</span>
            <span>Pertanyaan Umum (FAQ)</span>
          </div>
          <h1>Pertanyaan Umum (FAQ) Layanan Informasi Publik</h1>
          <p>
            Sesuai Pasal 1 angka 21 dan Pasal 13 ayat (5)–(6) Permendagri Nomor 2
            Tahun 2026: daftar pertanyaan yang sering diajukan beserta jawaban resmi
            PPID Pelaksana Bapenda Kutai Barat untuk mempercepat akses informasi
            sebelum mengajukan permohonan tertulis.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "960px" }}>
          <div className="alert alert-info" style={{ marginBottom: "1.5rem" }}>
            <strong>Tips Cepat (Pasal 13 ayat 5 Permendagri 2/2026):</strong>{" "}
            Periksa terlebih dahulu <strong>Informasi Berkala</strong> di{" "}
            <Link href="/informasi-publik" style={{ textDecoration: "underline", fontWeight: 700 }}>
              Katalog DIP
            </Link>{" "}
            dan daftar <strong>Pertanyaan Umum</strong> di bawah ini. Apabila informasi
            yang Anda cari belum tersedia, silakan ajukan permohonan resmi.
          </div>

          {/* Search & Category Filters */}
          <div className="card" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center", marginBottom: "1rem" }}>
              <div style={{ position: "relative", flex: "1 1 280px" }}>
                <Search
                  size={16}
                  style={{
                    position: "absolute",
                    left: "0.85rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--ink-500)",
                  }}
                />
                <input
                  type="search"
                  className="form-input"
                  style={{ paddingLeft: "2.4rem" }}
                  placeholder="Cari pertanyaan (misal: Permendagri 2/2026, penelitian, biaya, DIK, BPHTB)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <span className="badge badge-info">
                {filtered.length} Pertanyaan Tersedia
              </span>
            </div>

            <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className={`btn btn-sm ${category === "ALL" ? "btn-primary" : "btn-outline"}`}
                onClick={() => setCategory("ALL")}
              >
                Semua Kategori
              </button>
              {Object.entries(FAQ_CATEGORIES).map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  className={`btn btn-sm ${category === code ? "btn-primary" : "btn-outline"}`}
                  onClick={() => setCategory(code)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
              Memuat Pertanyaan Umum...
            </div>
          ) : filtered.length === 0 ? (
            <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
              <p style={{ color: "var(--ink-600)", marginBottom: "1rem" }}>
                Tidak ditemukan pertanyaan yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
              </p>
              <Link href="/layanan/permohonan" className="btn btn-primary btn-sm">
                <FileText size={15} /> Ajukan Permohonan Informasi Publik
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {filtered.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="card"
                    style={{
                      padding: 0,
                      overflow: "hidden",
                      borderColor: isOpen ? "var(--brand-700)" : undefined,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "1rem",
                        padding: "1.1rem 1.25rem",
                        background: isOpen ? "var(--brand-50)" : "transparent",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}>
                        <HelpCircle
                          size={19}
                          color="var(--brand-700)"
                          style={{ flexShrink: 0, marginTop: "0.1rem" }}
                        />
                        <div>
                          <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--gold-700)", marginBottom: "0.2rem" }}>
                            {FAQ_CATEGORIES[item.category] || item.category}
                          </div>
                          <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "var(--ink-900)" }}>
                            {item.question}
                          </div>
                        </div>
                      </div>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>

                    {isOpen && (
                      <div
                        style={{
                          padding: "1rem 1.25rem 1.25rem 3rem",
                          borderTop: "1px solid var(--border-light)",
                          fontSize: "0.92rem",
                          lineHeight: 1.7,
                          color: "var(--ink-700)",
                        }}
                      >
                        <p style={{ marginBottom: item.relatedUrl ? "0.85rem" : 0 }}>
                          {item.answer}
                        </p>
                        {item.relatedUrl && (
                          <Link href={item.relatedUrl} className="btn btn-outline btn-sm">
                            Buka Halaman Terkait <ArrowRight size={14} />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* CTA when answer is not in FAQ */}
          <div
            className="card"
            style={{
              marginTop: "2rem",
              background: "linear-gradient(135deg, var(--brand-900), var(--brand-700))",
              color: "#fff",
              border: "none",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <h2 style={{ fontSize: "1.2rem", color: "#fff", marginBottom: "0.3rem" }}>
                  Belum Menemukan Informasi yang Anda Butuhkan?
                </h2>
                <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.88)" }}>
                  Sesuai Pasal 13 ayat (6) Permendagri No. 2/2026, permintaan di luar
                  Informasi Berkala dan Pertanyaan Umum akan diregistrasi dan
                  diverifikasi resmi oleh PPID Pelaksana.
                </p>
              </div>
              <Link href="/layanan/permohonan" className="btn btn-gold">
                Ajukan Permohonan Informasi <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
