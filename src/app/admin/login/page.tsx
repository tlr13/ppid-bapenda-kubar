"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, ArrowLeft, ShieldCheck } from "lucide-react";
import { AGENCY_INFO } from "@/lib/constants";

const TRIAL_ACCOUNTS = [
  { label: "Super Admin", email: "admin@bapenda.kutaibaratkab.go.id" },
  { label: "PPID Pelaksana (Sekretaris)", email: "ppid@bapenda.kutaibaratkab.go.id" },
  { label: "Atasan PPID (Plt. Kepala)", email: "kepala@bapenda.kutaibaratkab.go.id" },
  { label: "Bidang Pelayanan Info", email: "pelayanan@bapenda.kutaibaratkab.go.id" },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isTrial = process.env.NEXT_PUBLIC_TRIAL_MODE === "true";

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login gagal.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-shell">
      <div className="card login-card">
        <div style={{ textAlign: "center", marginBottom: "1.6rem" }}>
          <img
            src="/images/logo-kubar.png"
            alt="Logo Kabupaten Kutai Barat"
            style={{ width: 64, height: 70, objectFit: "contain", margin: "0 auto 0.85rem", filter: "drop-shadow(0 3px 6px rgba(8, 36, 21, 0.14))" }}
          />
          <h1 style={{ fontSize: "1.38rem", color: "var(--brand-900)" }}>
            Portal Petugas PPID Bapenda
          </h1>
          <p style={{ fontSize: "0.84rem", color: "var(--ink-600)", marginTop: "0.3rem" }}>
            {AGENCY_INFO.agencyName} • SK {AGENCY_INFO.decrees.skPpidNo}
          </p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert" style={{ marginBottom: "1rem" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="form-field">
            <label htmlFor="admin-email" className="form-label">
              Email Dinas Petugas
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              className="form-input"
              placeholder="nama@bapenda.kutaibaratkab.go.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="admin-pass" className="form-label">
              Kata Sandi
            </label>
            <input
              id="admin-pass"
              type="password"
              autoComplete="current-password"
              required
              className="form-input"
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            <LogIn size={17} aria-hidden="true" />
            {loading ? "Memverifikasi Sesi..." : "Masuk ke Dashboard PPID"}
          </button>
        </form>

        {isTrial && (
          <div
            style={{
              marginTop: "1.35rem",
              padding: "0.9rem",
              borderRadius: "var(--radius-sm)",
              background: "var(--brand-50)",
              border: "1px solid var(--border-light)",
              fontSize: "0.78rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontWeight: 700, color: "var(--brand-900)", marginBottom: "0.45rem" }}>
              <ShieldCheck size={15} /> Akun Uji Coba (Sandi: <code>PpidKubar2026!</code>)
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              {TRIAL_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  className="chat-chip"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword("PpidKubar2026!");
                  }}
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: "1.25rem", textAlign: "center" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.84rem",
              color: "var(--ink-600)",
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} /> Kembali ke Portal Publik
          </Link>
        </div>
      </div>
    </div>
  );
}
