"use client";

import React, { useState } from "react";
import { KeyRound, UserPlus, CalendarDays, Save, Trash2, Plus, ShieldCheck } from "lucide-react";
import type { SessionPayload } from "@/lib/auth";

export interface TeamUserRow {
  id: string;
  name: string;
  nip: string | null;
  position: string;
  email: string;
  role: string;
  ppidTeamGroup: string | null;
  bapendaUnitId: string | null;
  isActive: boolean;
}

export interface HolidayItem {
  date: string;
  label: string;
}

export interface AnnualMetaConfig {
  year: number;
  deadline: string;
  budgetAllocationRp: number;
  budgetRealizationRp: number;
  ppidStaffCount: number;
  facilitiesSummary: string;
  internalChallenges: string;
  externalChallenges: string;
  recommendations: string;
}

export interface IntegrationStatus {
  supabaseStorageConfigured: boolean;
  resendEmailConfigured: boolean;
  webhookConfigured: boolean;
}

interface Props {
  session: SessionPayload;
  teamUsers: TeamUserRow[];
  units: { id: string; code: string; shortName: string; name: string }[];
  holidays: HolidayItem[];
  annualMeta: AnnualMetaConfig;
  integrations: IntegrationStatus;
  onNotify: (tone: "success" | "danger", text: string) => void;
  onRefresh: () => Promise<void>;
}

const ROLE_OPTIONS = [
  { value: "SUPER_ADMIN", label: "SUPER_ADMIN (Administrator Sistem)" },
  { value: "ATASAN_PPID", label: "ATASAN_PPID (Penanggung Jawab / Kepala Bapenda)" },
  { value: "PPID_PELAKSANA", label: "PPID_PELAKSANA (Sekretaris Bapenda)" },
  { value: "BIDANG_PELAYANAN", label: "BIDANG_PELAYANAN (Layanan & Dokumentasi)" },
  { value: "BIDANG_PENGOLAHAN_DATA", label: "BIDANG_PENGOLAHAN_DATA (DIP & Klasifikasi)" },
  { value: "BIDANG_PENGADUAN", label: "BIDANG_PENGADUAN (Keberatan & Sengketa)" },
  { value: "SEKRETARIAT_PLID", label: "SEKRETARIAT_PLID (Sekretariat PPID)" },
  { value: "BIDANG_TEKNIS", label: "BIDANG_TEKNIS (Bidang Penguasai Data)" },
];

export default function AdminSettingsTab({
  session,
  teamUsers,
  units,
  holidays,
  annualMeta,
  integrations,
  onNotify,
  onRefresh,
}: Props) {
  const canManage = ["SUPER_ADMIN", "ATASAN_PPID", "PPID_PELAKSANA"].includes(
    session.role
  );

  // 1. Ganti Kata Sandi Sendiri
  const [pwdForm, setPwdForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // 2. Tambah Petugas Baru (Rotasi ASN)
  const [newUser, setNewUser] = useState({
    name: "",
    nip: "",
    position: "",
    email: "",
    password: "",
    role: "BIDANG_PELAYANAN",
    ppidTeamGroup: "Bidang Pelayanan dan Dokumentasi Informasi",
    bapendaUnitId: "",
  });
  const [resetInputs, setResetInputs] = useState<Record<string, string>>({});

  // 3. Kalender Hari Libur Nasional Multi-Tahun
  const [holidayDraft, setHolidayDraft] = useState<HolidayItem[]>(holidays);
  const [newHoliday, setNewHoliday] = useState({ date: "", label: "" });

  // 4. Meta Laporan Tahunan (Anggaran, SDM, Sarpras, Kendala, Rekomendasi)
  const [metaForm, setMetaForm] = useState<AnnualMetaConfig>(annualMeta);

  async function handleChangeOwnPassword(e: React.FormEvent) {
    e.preventDefault();
    if (pwdForm.newPassword !== pwdForm.confirmPassword) {
      onNotify("danger", "Konfirmasi kata sandi baru tidak cocok.");
      return;
    }
    const res = await fetch("/api/admin/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentPassword: pwdForm.currentPassword,
        newPassword: pwdForm.newPassword,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal mengganti kata sandi.");
      return;
    }
    onNotify("success", "Kata sandi akun Anda berhasil diperbarui.");
    setPwdForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
  }

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newUser,
        bapendaUnitId: newUser.bapendaUnitId || null,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal menambah akun petugas.");
      return;
    }
    onNotify("success", `Akun petugas "${data.user.name}" (${data.user.email}) berhasil dibuat.`);
    setNewUser({
      name: "",
      nip: "",
      position: "",
      email: "",
      password: "",
      role: "BIDANG_PELAYANAN",
      ppidTeamGroup: "Bidang Pelayanan dan Dokumentasi Informasi",
      bapendaUnitId: "",
    });
    await onRefresh();
  }

  async function handleToggleUserActive(u: TeamUserRow) {
    const res = await fetch(`/api/admin/users/${u.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !u.isActive }),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal mengubah status akun.");
      return;
    }
    onNotify(
      "success",
      `Akun ${u.name} berhasil ${!u.isActive ? "diaktifkan kembali" : "dinonaktifkan"}.`
    );
    await onRefresh();
  }

  async function handleResetUserPassword(u: TeamUserRow) {
    const pwd = (resetInputs[u.id] || "").trim();
    if (pwd.length < 8) {
      onNotify("danger", "Masukkan kata sandi reset minimal 8 karakter (huruf & angka).");
      return;
    }
    const res = await fetch(`/api/admin/users/${u.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resetPassword: pwd }),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal mereset kata sandi.");
      return;
    }
    onNotify("success", `Kata sandi akun ${u.name} berhasil direset.`);
    setResetInputs((prev) => ({ ...prev, [u.id]: "" }));
  }

  function addHolidayLocal() {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(newHoliday.date) || newHoliday.label.trim().length < 2) {
      onNotify("danger", "Isi tanggal (YYYY-MM-DD) dan nama hari libur.");
      return;
    }
    const next = [
      ...holidayDraft.filter((h) => h.date !== newHoliday.date),
      { date: newHoliday.date, label: newHoliday.label.trim() },
    ].sort((a, b) => a.date.localeCompare(b.date));
    setHolidayDraft(next);
    setNewHoliday({ date: "", label: "" });
  }

  async function saveHolidaysToDb() {
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "national_holidays", value: holidayDraft }),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal menyimpan kalender hari libur.");
      return;
    }
    onNotify(
      "success",
      `Kalender Hari Libur Nasional (${holidayDraft.length} tanggal) tersimpan dan aktif pada mesin SLA.`
    );
    await onRefresh();
  }

  async function handleSaveAnnualMeta(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "annual_report_meta", value: metaForm }),
    });
    const data = await res.json();
    if (!res.ok) {
      onNotify("danger", data.error || "Gagal menyimpan pengaturan Laporan Tahunan.");
      return;
    }
    onNotify("success", "Data Anggaran, SDM, Sarpras & Rekomendasi Laporan Tahunan berhasil diperbarui.");
    await onRefresh();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <h1 style={{ fontSize: "1.5rem", marginBottom: "0.3rem" }}>
          Tim PPID, Keamanan Akun &amp; Pengaturan Operasional Jangka Panjang
        </h1>
        <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
          Ganti sandi pribadi, kelola mutasi/rotasi ASN Tim PPID, mutakhirkan kalender libur nasional multi-tahun, &amp; perbarui meta Laporan Tahunan.
        </p>
      </div>

      {/* Status Integrasi Cloud / Produksi */}
      <div className="card">
        <h2 style={{ fontSize: "1.02rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <ShieldCheck size={18} color="var(--brand-700)" /> Status Kesiapan Infrastruktur Produksi
        </h2>
        <div className="grid-3" style={{ gap: "0.75rem", fontSize: "0.82rem" }}>
          <div style={{ padding: "0.75rem", borderRadius: "var(--radius-sm)", background: "var(--surface-subtle)" }}>
            <div style={{ fontWeight: 700, marginBottom: "0.2rem" }}>Cloud Storage Permanen</div>
            <span className={`badge ${integrations.supabaseStorageConfigured ? "badge-success" : "badge-warning"}`}>
              {integrations.supabaseStorageConfigured ? "Supabase Storage Aktif" : "Mode Disk Lokal / VPS"}
            </span>
          </div>
          <div style={{ padding: "0.75rem", borderRadius: "var(--radius-sm)", background: "var(--surface-subtle)" }}>
            <div style={{ fontWeight: 700, marginBottom: "0.2rem" }}>Notifikasi Email Otomatis</div>
            <span className={`badge ${integrations.resendEmailConfigured ? "badge-success" : "badge-neutral"}`}>
              {integrations.resendEmailConfigured ? "Resend Email Aktif" : "Belum Dikonfigurasi (Opsional)"}
            </span>
          </div>
          <div style={{ padding: "0.75rem", borderRadius: "var(--radius-sm)", background: "var(--surface-subtle)" }}>
            <div style={{ fontWeight: 700, marginBottom: "0.2rem" }}>Webhook WA / Telegram</div>
            <span className={`badge ${integrations.webhookConfigured ? "badge-success" : "badge-neutral"}`}>
              {integrations.webhookConfigured ? "Webhook Aktif" : "Belum Dikonfigurasi (Opsional)"}
            </span>
          </div>
        </div>
      </div>

      {/* 1. Ganti Kata Sandi Akun Sendiri */}
      <form onSubmit={handleChangeOwnPassword} className="card">
        <h2 style={{ fontSize: "1.05rem", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <KeyRound size={17} color="var(--brand-700)" /> Ganti Kata Sandi Akun Saya ({session.email})
        </h2>
        <div className="form-grid" style={{ marginBottom: "0.9rem" }}>
          <div className="form-field">
            <label className="form-label">Kata Sandi Saat Ini *</label>
            <input
              type="password"
              required
              className="form-input"
              value={pwdForm.currentPassword}
              onChange={(e) => setPwdForm({ ...pwdForm, currentPassword: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Kata Sandi Baru (min. 8 karakter, huruf &amp; angka) *</label>
            <input
              type="password"
              required
              minLength={8}
              className="form-input"
              value={pwdForm.newPassword}
              onChange={(e) => setPwdForm({ ...pwdForm, newPassword: e.target.value })}
            />
          </div>
          <div className="form-field full">
            <label className="form-label">Konfirmasi Kata Sandi Baru *</label>
            <input
              type="password"
              required
              minLength={8}
              className="form-input"
              value={pwdForm.confirmPassword}
              onChange={(e) => setPwdForm({ ...pwdForm, confirmPassword: e.target.value })}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-sm">
          <Save size={14} /> Simpan Kata Sandi Baru
        </button>
      </form>

      {/* 2. Manajemen Akun Tim PPID (Rotasi ASN) */}
      <div className="card">
        <h2 style={{ fontSize: "1.05rem", marginBottom: "0.85rem", display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <UserPlus size={17} color="var(--brand-700)" /> Daftar &amp; Manajemen Akun Tim PPID (SK 494/2026)
        </h2>

        {canManage && (
          <form
            onSubmit={handleCreateUser}
            style={{
              padding: "1rem",
              background: "var(--surface-subtle)",
              borderRadius: "var(--radius-sm)",
              marginBottom: "1rem",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.7rem" }}>
              Tambah Petugas PPID Baru (Mutasi / Penambahan Tim)
            </div>
            <div className="form-grid" style={{ marginBottom: "0.85rem" }}>
              <div className="form-field">
                <label className="form-label">Nama Lengkap &amp; Gelar *</label>
                <input
                  required
                  className="form-input"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">NIP (Opsional)</label>
                <input
                  className="form-input"
                  value={newUser.nip}
                  onChange={(e) => setNewUser({ ...newUser, nip: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Jabatan Dinas *</label>
                <input
                  required
                  className="form-input"
                  value={newUser.position}
                  onChange={(e) => setNewUser({ ...newUser, position: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Email Dinas *</label>
                <input
                  type="email"
                  required
                  className="form-input"
                  placeholder="nama@bapenda.kutaibaratkab.go.id"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Kata Sandi Awal (min. 8 huruf+angka) *</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  className="form-input"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Peran RBAC *</label>
                <select
                  className="form-select"
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label className="form-label">Kelompok Tim PPID</label>
                <input
                  className="form-input"
                  value={newUser.ppidTeamGroup}
                  onChange={(e) => setNewUser({ ...newUser, ppidTeamGroup: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Bidang Bapenda (Khusus Bidang Teknis)</label>
                <select
                  className="form-select"
                  value={newUser.bapendaUnitId}
                  onChange={(e) => setNewUser({ ...newUser, bapendaUnitId: e.target.value })}
                >
                  <option value="">-- Lintas Bidang / Sekretariat --</option>
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.shortName} — {u.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} /> Tambah Akun Petugas
            </button>
          </form>
        )}

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama &amp; Jabatan</th>
                <th>Email Dinas</th>
                <th>Peran &amp; Status</th>
                {canManage && <th>Aksi Pengelolaan</th>}
              </tr>
            </thead>
            <tbody>
              {teamUsers.map((u) => (
                <tr key={u.id} style={{ opacity: u.isActive ? 1 : 0.6 }}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{u.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--ink-600)" }}>{u.position}</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--ink-500)" }}>{u.ppidTeamGroup}</div>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>{u.email}</td>
                  <td>
                    <span className="badge badge-brand">{u.role}</span>{" "}
                    <span className={`badge ${u.isActive ? "badge-success" : "badge-danger"}`}>
                      {u.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  {canManage && (
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                          <input
                            type="password"
                            className="form-input"
                            style={{ padding: "0.28rem 0.5rem", fontSize: "0.78rem", width: 150 }}
                            placeholder="Reset sandi baru..."
                            value={resetInputs[u.id] || ""}
                            onChange={(e) =>
                              setResetInputs((prev) => ({ ...prev, [u.id]: e.target.value }))
                            }
                          />
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleResetUserPassword(u)}
                          >
                            Reset
                          </button>
                          {u.id !== session.userId && (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{
                                color: u.isActive ? "var(--danger-700)" : "var(--success-700)",
                                borderColor: u.isActive ? "var(--danger-700)" : "var(--success-700)",
                              }}
                              onClick={() => handleToggleUserActive(u)}
                            >
                              {u.isActive ? "Nonaktifkan" : "Aktifkan"}
                            </button>
                          )}
                        </div>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Kalender Hari Libur Nasional Multi-Tahun */}
      {canManage && (
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.85rem" }}>
            <h2 style={{ fontSize: "1.05rem", display: "flex", alignItems: "center", gap: "0.45rem" }}>
              <CalendarDays size={17} color="var(--brand-700)" /> Kalender Hari Libur Nasional &amp; Cuti Bersama ({holidayDraft.length} tanggal)
            </h2>
            <button type="button" className="btn btn-primary btn-sm" onClick={saveHolidaysToDb}>
              <Save size={14} /> Simpan Kalender ke Mesin SLA
            </button>
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--ink-600)", marginBottom: "0.85rem" }}>
            Tambahkan tanggal SKB 3 Menteri tahun 2027, 2028, dst. agar perhitungan tenggat 1 HK / 3 HK / 10+7 HK / 30 HK selalu akurat lintas tahun tanpa mengubah kode.
          </p>

          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.85rem" }}>
            <input
              type="date"
              className="form-input"
              style={{ width: 170 }}
              value={newHoliday.date}
              onChange={(e) => setNewHoliday({ ...newHoliday, date: e.target.value })}
            />
            <input
              className="form-input"
              style={{ flex: 1, minWidth: 220 }}
              placeholder="Nama hari libur / cuti bersama (misal: Cuti Bersama Idulfitri 2028)"
              value={newHoliday.label}
              onChange={(e) => setNewHoliday({ ...newHoliday, label: e.target.value })}
            />
            <button type="button" className="btn btn-outline btn-sm" onClick={addHolidayLocal}>
              <Plus size={14} /> Tambah Tanggal
            </button>
          </div>

          <div style={{ maxHeight: 240, overflowY: "auto", border: "1px solid var(--border-light)", borderRadius: "var(--radius-sm)" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Keterangan Hari Libur</th>
                  <th>Hapus</th>
                </tr>
              </thead>
              <tbody>
                {holidayDraft.map((h) => (
                  <tr key={h.date}>
                    <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{h.date}</td>
                    <td>{h.label}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ color: "var(--danger-700)", borderColor: "var(--danger-700)" }}
                        onClick={() =>
                          setHolidayDraft((prev) => prev.filter((x) => x.date !== h.date))
                        }
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Pengaturan Meta Laporan Tahunan (Anggaran, Sarpras, Kendala, Rekomendasi) */}
      {canManage && (
        <form onSubmit={handleSaveAnnualMeta} className="card">
          <h2 style={{ fontSize: "1.05rem", marginBottom: "0.85rem" }}>
            Pengaturan Data Anggaran, Sarpras &amp; Narasi Laporan Tahunan (SOP-10)
          </h2>
          <div className="form-grid" style={{ marginBottom: "1rem" }}>
            <div className="form-field">
              <label className="form-label">Tahun Anggaran Laporan</label>
              <input
                type="number"
                className="form-input"
                value={metaForm.year}
                onChange={(e) => setMetaForm({ ...metaForm, year: Number(e.target.value) || 2026 })}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Jumlah SDM PPID (Personel)</label>
              <input
                type="number"
                className="form-input"
                value={metaForm.ppidStaffCount}
                onChange={(e) =>
                  setMetaForm({ ...metaForm, ppidStaffCount: Number(e.target.value) || 0 })
                }
              />
            </div>
            <div className="form-field">
              <label className="form-label">Pagu Anggaran PPID (Rp)</label>
              <input
                type="number"
                className="form-input"
                value={metaForm.budgetAllocationRp}
                onChange={(e) =>
                  setMetaForm({ ...metaForm, budgetAllocationRp: Number(e.target.value) || 0 })
                }
              />
            </div>
            <div className="form-field">
              <label className="form-label">Realisasi Anggaran PPID (Rp)</label>
              <input
                type="number"
                className="form-input"
                value={metaForm.budgetRealizationRp}
                onChange={(e) =>
                  setMetaForm({ ...metaForm, budgetRealizationRp: Number(e.target.value) || 0 })
                }
              />
            </div>
            <div className="form-field full">
              <label className="form-label">Ringkasan Sarana &amp; Prasarana Layanan</label>
              <textarea
                rows={2}
                className="form-textarea"
                value={metaForm.facilitiesSummary}
                onChange={(e) => setMetaForm({ ...metaForm, facilitiesSummary: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Kendala Internal</label>
              <textarea
                rows={2}
                className="form-textarea"
                value={metaForm.internalChallenges}
                onChange={(e) => setMetaForm({ ...metaForm, internalChallenges: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Kendala Eksternal</label>
              <textarea
                rows={2}
                className="form-textarea"
                value={metaForm.externalChallenges}
                onChange={(e) => setMetaForm({ ...metaForm, externalChallenges: e.target.value })}
              />
            </div>
            <div className="form-field full">
              <label className="form-label">Rekomendasi &amp; Rencana Tindak Lanjut</label>
              <textarea
                rows={2}
                className="form-textarea"
                value={metaForm.recommendations}
                onChange={(e) => setMetaForm({ ...metaForm, recommendations: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-sm">
            <Save size={14} /> Simpan Data Laporan Tahunan
          </button>
        </form>
      )}
    </div>
  );
}
