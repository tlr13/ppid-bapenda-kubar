"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Printer, UploadCloud, Accessibility, Info } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";

interface TicketReceipt {
  registrationNo: string;
  applicantName: string;
  status: string;
  forwardingDueAt?: string | null;
  completenessDueAt: string;
  dueDate: string;
  createdAt: string;
}

export default function PermohonanPage() {
  const [applicantType, setApplicantType] = useState("PERORANGAN");
  const [applicantName, setApplicantName] = useState("");
  const [identityType, setIdentityType] = useState("KTP");
  const [identityNumber, setIdentityNumber] = useState("");
  const [identityFile, setIdentityFile] = useState<File | null>(null);
  const [isRepresented, setIsRepresented] = useState(false);
  const [representativeName, setRepresentativeName] = useState("");
  const [powerOfAttorneyNo, setPowerOfAttorneyNo] = useState("");
  const [poaFile, setPoaFile] = useState<File | null>(null);
  const [isAcademicResearch, setIsAcademicResearch] = useState(false);
  const [researchLetterFile, setResearchLetterFile] = useState<File | null>(null);
  const [needsAccessibility, setNeedsAccessibility] = useState(false);
  const [accessibilityNote, setAccessibilityNote] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [occupation, setOccupation] = useState("");
  const [requestedInfo, setRequestedInfo] = useState("");
  const [purpose, setPurpose] = useState("");
  const [obtainMethod, setObtainMethod] = useState("Mendapat Salinan");
  const [copyDelivery, setCopyDelivery] = useState("Unduh Portal");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<TicketReceipt | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (isAcademicResearch && !researchLetterFile) {
      setError(
        "Sesuai Pasal 9 ayat (7) Permendagri No. 2/2026, permohonan karya tulis ilmiah/penelitian wajib melampirkan Surat Pengantar Perguruan Tinggi atau Surat Izin Penelitian."
      );
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("applicantType", applicantType);
      fd.append("applicantName", applicantName);
      fd.append("identityType", identityType);
      fd.append("identityNumber", identityNumber);
      if (identityFile) fd.append("identityFile", identityFile);
      fd.append("isRepresented", String(isRepresented));
      if (isRepresented) {
        fd.append("representativeName", representativeName);
        if (powerOfAttorneyNo) fd.append("powerOfAttorneyNo", powerOfAttorneyNo);
        if (poaFile) fd.append("powerOfAttorneyFile", poaFile);
      }
      fd.append("isAcademicResearch", String(isAcademicResearch));
      if (isAcademicResearch && researchLetterFile) {
        fd.append("researchLetterFile", researchLetterFile);
      }
      fd.append("needsAccessibility", String(needsAccessibility));
      if (needsAccessibility) fd.append("accessibilityNote", accessibilityNote);
      fd.append("email", email);
      fd.append("phone", phone);
      fd.append("address", address);
      fd.append("occupation", occupation);
      fd.append("requestedInfo", requestedInfo);
      fd.append("purpose", purpose);
      fd.append("obtainMethod", obtainMethod);
      fd.append("copyDelivery", copyDelivery);

      const res = await fetch("/api/requests", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim permohonan informasi.");
      } else {
        setReceipt(data.ticket);
      }
    } catch {
      setError("Terjadi gangguan koneksi saat mengirim permohonan.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PublicShell>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Beranda</Link>
            <span>/</span>
            <span>Layanan PPID</span>
            <span>/</span>
            <span>Form Permohonan Informasi</span>
          </div>
          <h1>Formulir Permohonan Informasi Publik (Permendagri No. 2/2026)</h1>
          <p>
            Sesuai Pasal 9–18 Permendagri No. 2/2026 &amp; SOP-01: Tanda bukti &amp;
            nomor registrasi terbit Hari H, penerusan ke PPID Pemda &amp; cek
            kelengkapan maks. 3 hari kerja, dan pemberitahuan tertulis maks. 10 hari
            kerja (+ perpanjangan tertulis 1x maks. 7 HK).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: "920px" }}>
          {receipt ? (
            <div className="card" style={{ borderColor: "var(--brand-700)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <CheckCircle2 size={32} color="var(--success-700)" />
                <div>
                  <h2 style={{ fontSize: "1.35rem", color: "var(--brand-900)" }}>
                    Tanda Bukti Penerimaan Permohonan Informasi Publik
                  </h2>
                  <p style={{ fontSize: "0.86rem", color: "var(--ink-600)" }}>
                    PPID Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat (Pasal 13 Permendagri 2/2026)
                  </p>
                </div>
              </div>

              <div className="alert alert-success" style={{ marginBottom: "1.25rem" }}>
                Simpan <strong>Nomor Registrasi</strong> berikut untuk memantau
                status permohonan Anda di halaman <strong>Cek Status Tiket</strong>:
                <div
                  style={{
                    fontSize: "1.45rem",
                    fontWeight: 800,
                    marginTop: "0.45rem",
                    letterSpacing: "0.02em",
                  }}
                >
                  {receipt.registrationNo}
                </div>
              </div>

              <div className="grid-2" style={{ marginBottom: "1.25rem", fontSize: "0.9rem" }}>
                <div>
                  <strong>Nama Pemohon:</strong> {receipt.applicantName}
                </div>
                <div>
                  <strong>Tanggal Registrasi:</strong>{" "}
                  {new Date(receipt.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
                <div>
                  <strong>Batas Cek Kelengkapan &amp; Penerusan PPID (3 HK):</strong>{" "}
                  {new Date(receipt.completenessDueAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
                <div>
                  <strong>Estimasi Tenggat Pemberitahuan Tertulis (10 HK):</strong>{" "}
                  {new Date(receipt.dueDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>

              <div className="no-print" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => window.print()}
                >
                  <Printer size={16} /> Cetak / Simpan Bukti PDF
                </button>
                <Link href="/layanan/cek-status" className="btn btn-outline">
                  Lacak Status Sekarang
                </Link>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setReceipt(null)}
                >
                  Ajukan Permohonan Baru
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="alert alert-warning" style={{ marginBottom: "1rem" }}>
                <strong>Penapisan Awal (Pasal 13 ayat 5 Permendagri No. 2/2026):</strong>{" "}
                Sebelum mengajukan permohonan, silakan cek terlebih dahulu{" "}
                <Link href="/informasi-publik?kategori=BERKALA" style={{ textDecoration: "underline", fontWeight: 700 }}>
                  Informasi Berkala
                </Link>{" "}
                atau{" "}
                <Link href="/layanan/faq" style={{ textDecoration: "underline", fontWeight: 700 }}>
                  Pertanyaan Umum (FAQ)
                </Link>{" "}
                — barangkali dokumen/jawaban yang Anda cari sudah langsung tersedia!
              </div>

              <div className="alert alert-info" style={{ marginBottom: "1.5rem", display: "flex", gap: "0.7rem" }}>
                <Info size={19} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Kemudahan Daring &amp; UU PDP (Pasal 9 Permendagri 2/2026):</strong>{" "}
                  Pada formulir daring ini, pengisian <strong>NIK / No. Pengesahan Akta</strong>{" "}
                  sudah sah sebagai syarat identitas (unggah scan tetap sangat dianjurkan
                  untuk percepatan verifikasi dan disimpan aman di brankas privat UU PDP).
                  Akses &amp; salinan digital <strong>GRATIS (Rp 0)</strong>.
                </div>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert" style={{ marginBottom: "1.25rem" }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="card">
                <h2 style={{ fontSize: "1.15rem", marginBottom: "1rem", color: "var(--brand-900)" }}>
                  A. Identitas Pemohon (Pasal 9–11 Permendagri No. 2/2026 &amp; PerKI 1/2021)
                </h2>

                <div className="form-grid" style={{ marginBottom: "1.5rem" }}>
                  <div className="form-field">
                    <label htmlFor="applicantType" className="form-label">
                      Kategori Pemohon <span className="form-required">*</span>
                    </label>
                    <select
                      id="applicantType"
                      className="form-select"
                      value={applicantType}
                      onChange={(e) => setApplicantType(e.target.value)}
                    >
                      <option value="PERORANGAN">Perorangan</option>
                      <option value="KELOMPOK">Kelompok Orang / Masyarakat</option>
                      <option value="BADAN_HUKUM">Badan Hukum Indonesia</option>
                      <option value="LSM_ORMAS">LSM / Organisasi Masyarakat / Parpol</option>
                      <option value="BADAN_PUBLIK">Badan Publik Lainnya</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="applicantName" className="form-label">
                      Nama Lengkap / Nama Lembaga <span className="form-required">*</span>
                    </label>
                    <input
                      id="applicantName"
                      required
                      className="form-input"
                      placeholder="Sesuai KTP / Akta Pendirian"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="identityType" className="form-label">
                      Jenis Identitas <span className="form-required">*</span>
                    </label>
                    <select
                      id="identityType"
                      className="form-select"
                      value={identityType}
                      onChange={(e) => setIdentityType(e.target.value)}
                    >
                      <option value="KTP">KTP (Perorangan / Ketua Kelompok)</option>
                      <option value="SUKET">Surat Keterangan Kependudukan (Dukcapil)</option>
                      <option value="AKTA_BADAN_HUKUM">Akta Pendirian &amp; SK Kemenkumham</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="identityNumber" className="form-label">
                      Nomor Identitas (NIK / No. SK Pengesahan Akta) <span className="form-required">*</span>
                    </label>
                    <input
                      id="identityNumber"
                      required
                      className="form-input"
                      placeholder="16 digit NIK atau nomor pengesahan Kemenkumham"
                      value={identityNumber}
                      onChange={(e) => setIdentityNumber(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="email" className="form-label">
                      Alamat Email <span className="form-required">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone" className="form-label">
                      Nomor Telepon / WhatsApp <span className="form-required">*</span>
                    </label>
                    <input
                      id="phone"
                      required
                      className="form-input"
                      placeholder="08xxxxxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="occupation" className="form-label">
                      Pekerjaan / Profesi
                    </label>
                    <input
                      id="occupation"
                      className="form-input"
                      placeholder="Contoh: Mahasiswa/Peneliti, Wiraswasta, Wartawan"
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="identityFile" className="form-label">
                      Unggah Scan Identitas (Opsional daring — Pasal 9 ayat 4c–6b; PDF/JPG/PNG)
                    </label>
                    <input
                      id="identityFile"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="form-input"
                      onChange={(e) => setIdentityFile(e.target.files?.[0] || null)}
                    />
                  </div>

                  <div className="form-field full">
                    <label htmlFor="address" className="form-label">
                      Alamat Lengkap <span className="form-required">*</span>
                    </label>
                    <textarea
                      id="address"
                      rows={2}
                      required
                      className="form-textarea"
                      placeholder="Jalan, RT/RW, Kampung/Kelurahan, Kecamatan, Kabupaten/Kota"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>

                  {/* Opsi Dikuasakan (Pasal 9 ayat 8 & Pasal 14 huruf g) */}
                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.88rem" }}>
                      <input
                        type="checkbox"
                        checked={isRepresented}
                        onChange={(e) => setIsRepresented(e.target.checked)}
                      />
                      Permohonan ini dikuasakan kepada pihak lain (wajib lampirkan Surat Kuasa Khusus — Pasal 9 ayat 8)
                    </label>
                  </div>

                  {isRepresented && (
                    <>
                      <div className="form-field">
                        <label htmlFor="representativeName" className="form-label">
                          Nama Penerima Kuasa <span className="form-required">*</span>
                        </label>
                        <input
                          id="representativeName"
                          required
                          className="form-input"
                          value={representativeName}
                          onChange={(e) => setRepresentativeName(e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="powerOfAttorneyNo" className="form-label">
                          Nomor Surat Kuasa Khusus (Pasal 14 huruf g)
                        </label>
                        <input
                          id="powerOfAttorneyNo"
                          className="form-input"
                          placeholder="Contoh: 01/SKK/XI/2026"
                          value={powerOfAttorneyNo}
                          onChange={(e) => setPowerOfAttorneyNo(e.target.value)}
                        />
                      </div>
                      <div className="form-field full">
                        <label htmlFor="poaFile" className="form-label">
                          Unggah Surat Kuasa Khusus Bermeterai (PDF/JPG/PNG){" "}
                          <span className="form-required">*</span>
                        </label>
                        <input
                          id="poaFile"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          required
                          className="form-input"
                          onChange={(e) => setPoaFile(e.target.files?.[0] || null)}
                        />
                      </div>
                    </>
                  )}

                  {/* Opsi Tujuan Karya Tulis Ilmiah / Penelitian (Pasal 9 ayat 7 Permendagri 2/2026) */}
                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.88rem", color: "var(--gold-700)" }}>
                      <input
                        type="checkbox"
                        checked={isAcademicResearch}
                        onChange={(e) => setIsAcademicResearch(e.target.checked)}
                      />
                      Permohonan untuk tujuan Penulisan Karya Tulis Ilmiah / Penelitian (Pasal 9 ayat 7 Permendagri 2/2026)
                    </label>
                  </div>

                  {isAcademicResearch && (
                    <div className="form-field full">
                      <label htmlFor="researchLetterFile" className="form-label">
                        Unggah Surat Pengantar Perguruan Tinggi / Surat Izin Penelitian (PDF/JPG/PNG){" "}
                        <span className="form-required">*</span>
                      </label>
                      <input
                        id="researchLetterFile"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        required
                        className="form-input"
                        onChange={(e) => setResearchLetterFile(e.target.files?.[0] || null)}
                      />
                    </div>
                  )}

                  {/* Opsi Aksesibilitas Disabilitas (Pasal 42 Permendagri 2/2026 & SOP-01) */}
                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.88rem", color: "var(--brand-800)" }}>
                      <input
                        type="checkbox"
                        checked={needsAccessibility}
                        onChange={(e) => setNeedsAccessibility(e.target.checked)}
                      />
                      <Accessibility size={16} /> Saya membutuhkan layanan/format aksesibel bagi Penyandang Disabilitas (audio, visual/huruf besar, braille, atau pendampingan petugas — Pasal 42)
                    </label>
                  </div>

                  {needsAccessibility && (
                    <div className="form-field full">
                      <label htmlFor="accessibilityNote" className="form-label">
                        Keterangan Kebutuhan Aksesibilitas
                      </label>
                      <input
                        id="accessibilityNote"
                        className="form-input"
                        placeholder="Contoh: Mohon jawaban disertai ringkasan audio / huruf besar / pendampingan tatap muka"
                        value={accessibilityNote}
                        onChange={(e) => setAccessibilityNote(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                <h2 style={{ fontSize: "1.15rem", marginBottom: "1rem", color: "var(--brand-900)" }}>
                  B. Rincian Informasi yang Dimohon
                </h2>

                <div className="form-grid" style={{ marginBottom: "1.5rem" }}>
                  <div className="form-field full">
                    <label htmlFor="requestedInfo" className="form-label">
                      Rincian Informasi yang Dibutuhkan <span className="form-required">*</span>
                    </label>
                    <textarea
                      id="requestedInfo"
                      rows={4}
                      required
                      className="form-textarea"
                      placeholder="Sebutkan secara spesifik jenis dokumen/data, tahun anggaran, atau rincian informasi yang diminta..."
                      value={requestedInfo}
                      onChange={(e) => setRequestedInfo(e.target.value)}
                    />
                  </div>

                  <div className="form-field full">
                    <label htmlFor="purpose" className="form-label">
                      Tujuan Penggunaan Informasi <span className="form-required">*</span>
                    </label>
                    <textarea
                      id="purpose"
                      rows={2}
                      required
                      className="form-textarea"
                      placeholder="Contoh: Penelitian akademik, pengawasan masyarakat, referensi kebijakan, keperluan usaha..."
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="obtainMethod" className="form-label">
                      Cara Memperoleh Informasi <span className="form-required">*</span>
                    </label>
                    <select
                      id="obtainMethod"
                      className="form-select"
                      value={obtainMethod}
                      onChange={(e) => setObtainMethod(e.target.value)}
                    >
                      <option value="Mendapat Salinan">Mendapat Salinan Informasi (Softcopy/Hardcopy)</option>
                      <option value="Melihat">Melihat</option>
                      <option value="Membaca">Membaca</option>
                      <option value="Mendengarkan">Mendengarkan</option>
                      <option value="Mencatat">Mencatat</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="copyDelivery" className="form-label">
                      Cara Mendapatkan Salinan <span className="form-required">*</span>
                    </label>
                    <select
                      id="copyDelivery"
                      className="form-select"
                      value={copyDelivery}
                      onChange={(e) => setCopyDelivery(e.target.value)}
                    >
                      <option value="Unduh Portal">Unduh melalui Cek Status Portal (Gratis)</option>
                      <option value="Email">Kirim via Email (Gratis)</option>
                      <option value="Mengambil Langsung">Mengambil Langsung di Desk PPID Bapenda</option>
                      <option value="Pos">Pengiriman Pos (biaya kirim ditanggung pemohon)</option>
                      <option value="Kurir">Kurir (biaya kirim ditanggung pemohon)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    <UploadCloud size={17} />
                    {submitting ? "Meregistrasi Permohonan..." : "Kirim & Dapatkan Nomor Registrasi"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
