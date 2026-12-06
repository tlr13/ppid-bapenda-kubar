import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { addWorkingDays } from "../src/lib/sla";
import {
  AGENCY_INFO,
  MAKLUMAT_6_UNSUR,
  MONEV_4_ASPEK_PERMENDAGRI,
  RENCANA_LAYANAN_2026,
  SOP_CATALOG,
} from "../src/lib/constants";

const prisma = new PrismaClient();

function getPublicFileSize(relPath?: string): number | null {
  if (!relPath) return null;
  try {
    const abs = path.resolve(process.cwd(), "storage", "public", relPath);
    return fs.statSync(abs).size;
  } catch {
    return null;
  }
}

async function main() {
  console.log("Memulai seeding database PPID Pelaksana Bapenda Kabupaten Kutai Barat...");

  // 1. 5 Unit Kerja Bapenda sesuai Perbup Kutai Barat Nomor 31 Tahun 2021
  const unitsData = [
    {
      code: "SEKRETARIAT",
      name: "Sekretariat Badan Pendapatan Daerah",
      shortName: "Sekretariat",
      headTitle: "Sekretaris Badan Pendapatan Daerah",
      description:
        "Merencanakan operasional, menyelia, dan melaporkan penyelenggaraan kesekretariatan, reformasi birokrasi, SPIP, serta pengelolaan informasi dan dokumentasi (Pasal 6 Perbup 31/2021).",
      subUnits: JSON.stringify([
        "Sub Bagian Umum & Kepegawaian",
        "Sub Bagian Perencanaan Program (Perencana)",
        "Sub Bagian Keuangan",
      ]),
    },
    {
      code: "PPSI",
      name: "Bidang Perencanaan, Pengembangan dan Sistem Informasi Pendapatan Daerah",
      shortName: "Bid. Perencanaan & SI",
      headTitle: "Kepala Bidang Perencanaan, Pengembangan dan Sistem Informasi",
      description:
        "Menyelenggarakan perencanaan dan pengembangan pendapatan daerah, pengelolaan sistem informasi perpajakan (SIMPAD, e-PBB, AP Sempekat), serta pengendalian PPID melalui website Bapenda (Pasal 10–13 Perbup 31/2021).",
      subUnits: JSON.stringify([
        "Sub Bidang Perencanaan dan Pengembangan Pendapatan Daerah",
        "Sub Bidang Pengelolaan Sistem Informasi Pendapatan Daerah",
        "Sub Bidang Data",
      ]),
    },
    {
      code: "NON_PBB",
      name: "Bidang Pengelolaan Pendapatan Daerah Non PBB-P2 dan Non BPHTB",
      shortName: "Bid. Non PBB-P2 & BPHTB",
      headTitle: "Kepala Bidang Pengelolaan Non PBB-P2 dan Non BPHTB",
      description:
        "Menyelenggarakan pengelolaan pajak self assessment (PBJT Hotel/Restoran/Hiburan/Parkir/Listrik, MBLB, Sarang Burung Walet), official assessment (Reklame, Air Tanah), serta Retribusi Daerah (Pasal 14–17 Perbup 31/2021).",
      subUnits: JSON.stringify([
        "Sub Bidang Pajak Self Assessment Non BPHTB",
        "Sub Bidang Pajak Official Assessment Non PBB-P2",
        "Sub Bidang Retribusi Daerah",
      ]),
    },
    {
      code: "PBB_BPHTB",
      name: "Bidang Pengelolaan PBB-P2 dan BPHTB",
      shortName: "Bid. PBB-P2 & BPHTB",
      headTitle: "Kepala Bidang Pengelolaan PBB-P2 dan BPHTB",
      description:
        "Menyelenggarakan pelayanan, pendataan, penetapan, dan penagihan Pajak Bumi dan Bangunan Perdesaan dan Perkotaan (PBB-P2) serta Bea Perolehan Hak atas Tanah dan Bangunan (BPHTB) (Pasal 18–21 Perbup 31/2021).",
      subUnits: JSON.stringify([
        "Sub Bidang Pelayanan dan Pendataan PBB-P2",
        "Sub Bidang Penetapan dan Penagihan PBB-P2",
        "Sub Bidang BPHTB",
      ]),
    },
    {
      code: "DALEV",
      name: "Bidang Pengendalian dan Evaluasi Pendapatan Daerah",
      shortName: "Bid. Pengendalian & Evaluasi",
      headTitle: "Kepala Bidang Pengendalian dan Evaluasi Pendapatan Daerah",
      description:
        "Menyelenggarakan penyuluhan dan pengaduan pajak daerah, pengawasan dan pemeriksaan wajib pajak, serta penindakan terhadap pelanggaran peraturan perpajakan daerah (Pasal 22–25 Perbup 31/2021).",
      subUnits: JSON.stringify([
        "Sub Bidang Penyuluhan dan Pengaduan",
        "Sub Bidang Pengawasan dan Pemeriksaan",
        "Sub Bidang Penindakan",
      ]),
    },
  ];

  const unitMap: Record<string, string> = {};
  for (const u of unitsData) {
    const saved = await prisma.bapendaUnit.upsert({
      where: { code: u.code },
      update: {},
      create: u,
    });
    unitMap[u.code] = saved.id;
  }

  // 2. Akun Petugas & Tim PPID Pelaksana (SK No. 800.1.1.3/494/BAPENDA/V/2026)
  const defaultPass = await bcrypt.hash("PpidKubar2026!", 10);
  const usersData = [
    {
      name: "Administrator Sistem PPID",
      nip: "-",
      position: "Super Admin Portal PPID Bapenda",
      email: "admin@bapenda.kutaibaratkab.go.id",
      passwordHash: defaultPass,
      role: "SUPER_ADMIN",
      ppidTeamGroup: "Administrator Sistem",
      bapendaUnitId: unitMap["PPSI"],
    },
    {
      name: "Iwan, SE., M.Si",
      nip: "19771218 200902 1 001",
      position: "Plt. Kepala Bapenda (Penanggung Jawab — Permendagri 2/2026 / Pengarah PPID)",
      email: "kepala@bapenda.kutaibaratkab.go.id",
      passwordHash: defaultPass,
      role: "ATASAN_PPID",
      ppidTeamGroup: "Penanggung Jawab Perangkat Daerah / Pengarah",
      bapendaUnitId: unitMap["SEKRETARIAT"],
    },
    {
      name: "Novelistina, S.Kom., M.Si",
      nip: "19791114 201001 2 017",
      position: "Sekretaris Badan Pendapatan Daerah (PPID Pelaksana)",
      email: "ppid@bapenda.kutaibaratkab.go.id",
      passwordHash: defaultPass,
      role: "PPID_PELAKSANA",
      ppidTeamGroup: "PPID Pelaksana",
      bapendaUnitId: unitMap["SEKRETARIAT"],
    },
    {
      name: "Margaretha, SE., M.Si",
      nip: null,
      position: "Tim Bidang Pelayanan Informasi & Dokumentasi",
      email: "pelayanan@bapenda.kutaibaratkab.go.id",
      passwordHash: defaultPass,
      role: "BIDANG_PELAYANAN",
      ppidTeamGroup: "Bidang Pelayanan Informasi dan Dokumentasi",
      bapendaUnitId: unitMap["NON_PBB"],
    },
    {
      name: "Yuni Astuti, SH., MH",
      nip: null,
      position: "Tim Bidang Pengolahan Data & Klasifikasi Informasi",
      email: "pengolahan@bapenda.kutaibaratkab.go.id",
      passwordHash: defaultPass,
      role: "BIDANG_PENGOLAHAN_DATA",
      ppidTeamGroup: "Bidang Pengolahan Data dan Klasifikasi Informasi",
      bapendaUnitId: unitMap["PPSI"],
    },
    {
      name: "Vera Sancty Octavia, SE",
      nip: null,
      position: "Tim Bidang Pengaduan & Fasilitasi Sengketa Informasi",
      email: "pengaduan@bapenda.kutaibaratkab.go.id",
      passwordHash: defaultPass,
      role: "BIDANG_PENGADUAN",
      ppidTeamGroup: "Bidang Pengaduan dan Fasilitasi Sengketa Informasi",
      bapendaUnitId: unitMap["DALEV"],
    },
    {
      name: "Rusmiati Toding, SP., MP",
      nip: null,
      position: "Sekretariat PLID Bapenda Kutai Barat",
      email: "sekretariat@bapenda.kutaibaratkab.go.id",
      passwordHash: defaultPass,
      role: "SEKRETARIAT_PLID",
      ppidTeamGroup: "Sekretariat PLID",
      bapendaUnitId: unitMap["SEKRETARIAT"],
    },
  ];

  let adminUserId = "";
  let ppidUserId = "";
  for (const usr of usersData) {
    const saved = await prisma.user.upsert({
      where: { email: usr.email },
      update: {},
      create: usr,
    });
    if (usr.role === "SUPER_ADMIN") adminUserId = saved.id;
    if (usr.role === "PPID_PELAKSANA") ppidUserId = saved.id;
  }

  // 3. Dokumen Informasi Publik (DIP Resmi 18 Mei 2026 + Laporan Bapenda + 10 SOP + Regulasi KIP & Pajak)
  const docsData = [
    // === A. 10 ITEM DIP RESMI BAPENDA 2026 (Ditetapkan 18 Mei 2026) ===
    {
      dipNumber: "A.1",
      title: "Profil Badan Pendapatan Daerah Kabupaten Kutai Barat (Tugas, Fungsi & Struktur Organisasi)",
      slug: "dip-01-profil-bapenda-kutai-barat",
      category: "BERKALA",
      sectionGroup: "KELEMBAGAAN_UMUM",
      summary:
        "Informasi profil kedudukan, alamat lengkap, tugas pokok, fungsi, dan bagan susunan organisasi Bapenda Kab. Kutai Barat sesuai Perbup No. 31 Tahun 2021.",
      ownerUnitText: "Sub Bagian Umum & Kepegawaian",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Sekretaris Badan",
      creationPeriod: "Setiap ada perubahan struktur — Sendawar",
      availableFormat: "Cetak & Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      filePath: "regulasi/Perbup_31_2021_SOTK_Bapenda.pdf",
      openDataPath: "opendata/dip-bapenda-kubar-2026.json",
    },
    {
      dipNumber: "A.2",
      title: "Visi, Misi, dan Rencana Strategis (Renstra) Bapenda 2025–2029",
      slug: "dip-02-visi-misi-renstra-bapenda-2025-2029",
      category: "BERKALA",
      sectionGroup: "KELEMBAGAAN_UMUM",
      summary:
        "Dokumen Visi, Misi, tujuan, sasaran strategis, serta arah kebijakan pengelolaan pendapatan daerah Kabupaten Kutai Barat periode 2025–2029.",
      ownerUnitText: "Perencana (Subbag Perencanaan Program)",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "5 Tahun Sekali — Sendawar",
      availableFormat: "Cetak & Digital",
      retentionPeriod: "5 Tahun",
      year: 2025,
      filePath: "regulasi/Daftar_Informasi_Publik_Bapenda_20260921.pdf",
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "A.3",
      title: "Rencana Kerja (Renja) Tahunan Bapenda & Perjanjian Kinerja (PERKIN) TA 2026",
      slug: "dip-03-renja-perkin-ta-2026",
      category: "BERKALA",
      sectionGroup: "KELEMBAGAAN_UMUM",
      summary:
        "Ringkasan program, kegiatan, target kinerja, jadwal pelaksanaan, dan Perjanjian Kinerja (PERKIN) Tahun Anggaran 2026 Badan Pendapatan Daerah Kabupaten Kutai Barat.",
      ownerUnitText: "Perencana (Subbag Perencanaan Program)",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Setiap Awal Tahun — Sendawar",
      availableFormat: "Cetak & Digital",
      retentionPeriod: "1 Tahun",
      year: 2026,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "B.4",
      title: "Laporan Akuntabilitas Kinerja Instansi Pemerintah (LAKIP / LKjIP) Bapenda",
      slug: "dip-04-lakip-lkjip-bapenda-2025",
      category: "BERKALA",
      sectionGroup: "KINERJA_KEUANGAN",
      summary:
        "Laporan capaian indikator kinerja utama (IKU), evaluasi sasaran strategis, dan akuntabilitas penyelenggaraan tugas Bapenda Kabupaten Kutai Barat.",
      ownerUnitText: "Perencana (Subbag Perencanaan Program)",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Tahunan — Sendawar",
      availableFormat: "Cetak & Digital",
      retentionPeriod: "5 Tahun",
      year: 2025,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "B.5",
      title: "Rencana Kerja dan Anggaran (RKA) & Dokumen Pelaksanaan Anggaran (DPA) Bapenda",
      slug: "dip-05-rka-dpa-bapenda-2026",
      category: "SETIAP_SAAT",
      sectionGroup: "KINERJA_KEUANGAN",
      summary:
        "Dokumen perencanaan dan pelaksanaan anggaran program/kegiatan serta rincian sumber dana pada Badan Pendapatan Daerah Kabupaten Kutai Barat.",
      ownerUnitText: "Perencana (Subbag Perencanaan Program)",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Tahunan — Sendawar",
      availableFormat: "Cetak & Digital",
      retentionPeriod: "5 Tahun",
      year: 2026,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "B.6",
      title: "Laporan Keuangan Tahunan Bapenda (Realisasi Anggaran)",
      slug: "dip-06-laporan-keuangan-realisasi-anggaran",
      category: "BERKALA",
      sectionGroup: "KINERJA_KEUANGAN",
      summary:
        "Ringkasan Laporan Realisasi Anggaran (LRA), Neraca, dan Catatan atas Laporan Keuangan (CaLK) Badan Pendapatan Daerah Kabupaten Kutai Barat.",
      ownerUnitText: "Perencana & Subbag Keuangan",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Tahunan — Sendawar",
      availableFormat: "Cetak & Digital",
      retentionPeriod: "10 Tahun",
      year: 2025,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "C.7",
      title: "Target dan Realisasi Pendapatan Asli Daerah (PAD) Kabupaten Kutai Barat",
      slug: "dip-07-target-realisasi-pad-kubar-2026",
      category: "BERKALA",
      sectionGroup: "SUBSTANTIF_PAJAK",
      summary:
        "Rekapitulasi target dan capaian realisasi penerimaan pajak daerah, retribusi daerah, serta sumber PAD sah lainnya per bulan dan per tahun di Kabupaten Kutai Barat.",
      ownerUnitText: "Bidang Perencanaan, Pengembangan dan Sistem Informasi Pendapatan Daerah",
      bapendaUnitId: unitMap["PPSI"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Bulanan / Tahunan — Sendawar",
      availableFormat: "Cetak & Digital (PDF/CSV/JSON)",
      retentionPeriod: "10 Tahun",
      year: 2026,
      openDataPath: "opendata/dip-bapenda-kubar-2026.csv",
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "C.8",
      title: "Kumpulan Peraturan Daerah (Perda) & Peraturan Bupati (Perbup) Pajak & Retribusi Daerah",
      slug: "dip-08-perda-perbup-pajak-retribusi-daerah",
      category: "SETIAP_SAAT",
      sectionGroup: "SUBSTANTIF_PAJAK",
      summary:
        "Daftar dan naskah Perda No. 1/2024 jo. Perda No. 3/2025 tentang Pajak Daerah & Retribusi Daerah beserta seluruh Perbup petunjuk pelaksanaan pemungutan pajak daerah.",
      ownerUnitText: "Bidang Perencanaan, Pengembangan dan Sistem Informasi Pendapatan Daerah",
      bapendaUnitId: unitMap["PPSI"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Sesuai tanggal pengundangan — Sendawar",
      availableFormat: "Cetak & Digital",
      retentionPeriod: "Selama berlaku",
      year: 2025,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "C.9",
      title: "Prosedur dan Alur Pelayanan Pendaftaran Pajak Daerah (PBB-P2, BPHTB, dan Pajak Daerah Lainnya)",
      slug: "dip-09-prosedur-alur-pelayanan-pajak-daerah",
      category: "SETIAP_SAAT",
      sectionGroup: "SUBSTANTIF_PAJAK",
      summary:
        "Panduan lengkap alur pendaftaran PBB-P2, syarat pembetulan/keberatan/penghapusan SPPT PBB-P2, serta alur dan persyaratan pengurusan validasi BPHTB.",
      ownerUnitText: "Bidang Pengelolaan PBB-P2 dan BPHTB",
      bapendaUnitId: unitMap["PBB_BPHTB"],
      responsibleRole: "Kepala Bidang",
      creationPeriod: "Setiap Saat / Update berkala — Sendawar",
      availableFormat: "Banner, Leaflet, Web",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/web/post-sub/alur-pengurusan-syarat-pengurusan-bphtb-bapenda",
    },
    {
      dipNumber: "C.10",
      title: "Pengumuman Keringanan / Penghapusan Denda Pajak (Insentif) & Jatuh Tempo PBB-P2 Tahun 2026",
      slug: "dip-10-pengumuman-insentif-jatuh-tempo-pbb-2026",
      category: "SERTA_MERTA",
      sectionGroup: "SUBSTANTIF_PAJAK",
      summary:
        "Dokumen pengumuman segera kebijakan keringanan/penghapusan sanksi administrasi denda pajak daerah (insentif wajib pajak) serta pemberitahuan resmi tanggal jatuh tempo PBB-P2 Tahun 2026.",
      ownerUnitText: "Bidang Pengendalian dan Evaluasi Pendapatan Daerah",
      bapendaUnitId: unitMap["DALEV"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Kondisional (Sesuai Kebijakan) — Sendawar",
      availableFormat: "Cetak & Digital",
      retentionPeriod: "2 Tahun",
      year: 2026,
      isUrgentBanner: true,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },

    // === B. DOKUMEN RESMI PPID BAPENDA 2026 (PDF ASLI DARI GOOGLE DRIVE) ===
    {
      dipNumber: "PPID.1",
      title: "Daftar Informasi Publik (DIP) Badan Pendapatan Daerah Kabupaten Kutai Barat Tahun 2026",
      slug: "dip-bapenda-kutai-barat-2026-resmi",
      category: "SETIAP_SAAT",
      sectionGroup: "KELEMBAGAAN_UMUM",
      summary:
        "Dokumen resmi Daftar Informasi Publik (DIP) Bapenda Kabupaten Kutai Barat yang ditetapkan tanggal 18 Mei 2026 oleh Plt. Kepala Badan sesuai Lampiran I PerKI No. 1 Tahun 2021.",
      ownerUnitText: "PPID Pelaksana Bapenda Kabupaten Kutai Barat",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "18 Mei 2026 — Sendawar",
      availableFormat: "Cetak & Digital (PDF/CSV/JSON)",
      retentionPeriod: "Selama berlaku (mutakhir 6 bulan)",
      year: 2026,
      filePath: "regulasi/Daftar_Informasi_Publik_Bapenda_20260921.pdf",
      openDataPath: "opendata/dip-bapenda-kubar-2026.csv",
    },
    {
      dipNumber: "PPID.2",
      title: "SK Kepala Bapenda Nomor 800.1.1.3/494/BAPENDA/V/2026 tentang Penetapan PPID Pelaksana Bapenda 2026",
      slug: "sk-ppid-pelaksana-bapenda-kubar-2026",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Keputusan Kepala Badan Pendapatan Daerah tanggal 04 Mei 2026 tentang Susunan Organisasi dan Tugas Tim PPID Pelaksana pada Bapenda Kabupaten Kutai Barat.",
      ownerUnitText: "Sekretariat PLID Bapenda",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "04 Mei 2026 — Sendawar",
      availableFormat: "Cetak & Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      filePath: "regulasi/SK_PPID_BAPENDA_KUBAR_2026.pdf",
    },
    {
      dipNumber: "PPID.3",
      title: "Penetapan PPID Utama Nomor 500.12.1/643/Diskominfo-UMUM/VI/2026 tentang Klasifikasi Informasi yang Dikecualikan (DIK)",
      slug: "sk-penetapan-dik-bapenda-2026",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Keputusan Ketua PPID Utama dan Lembar Pengujian Konsekuensi tanggal 25 Juni 2026 mengenai 7 klasifikasi Informasi yang Dikecualikan di lingkungan Bapenda Kutai Barat.",
      ownerUnitText: "Bidang Pengolahan Data & Klasifikasi Informasi",
      bapendaUnitId: unitMap["PPSI"],
      responsibleRole: "PPID Utama & Kepala Bapenda",
      creationPeriod: "25 Juni 2026 — Samarinda / Sendawar",
      availableFormat: "Cetak & Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      filePath: "regulasi/PENETAPAN_PPID_BAPENDA_2026.pdf",
    },
    {
      dipNumber: "PPID.4",
      title: "Berita Acara Uji Konsekuensi DIK Nomor 500.12.1/722/Diskominfo-UM/VI/2026",
      slug: "berita-acara-uji-konsekuensi-dik-2026",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Berita Acara resmi hasil pengujian konsekuensi bersama unsur Pemerintah, Akademisi Universitas Mulawarman, dan Praktisi KIP yang menyepakati 7 dari 8 usulan DIK Bapenda.",
      ownerUnitText: "Bidang Pengolahan Data & Klasifikasi Informasi",
      bapendaUnitId: unitMap["PPSI"],
      responsibleRole: "PPID Utama & PPID Pelaksana Bapenda",
      creationPeriod: "25 Juni 2026 — Sendawar",
      availableFormat: "Cetak & Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      filePath: "regulasi/Berita_Acara_Uji_Konsekuensi_DIK_2026.pdf",
    },
    {
      dipNumber: "LAP.1",
      title: "Laporan Survei Kepuasan Masyarakat (SKM) & Laporan Inovasi Pajak Daerah Bapenda",
      slug: "laporan-skm-inovasi-pajak-bapenda",
      category: "BERKALA",
      sectionGroup: "LAPORAN",
      summary:
        "Hasil pengukuran Indeks Kepuasan Masyarakat (IKM/SKM) serta laporan pelaksanaan inovasi pelayanan perpajakan daerah di lingkungan Bapenda Kabupaten Kutai Barat.",
      ownerUnitText: "Sekretariat & Bidang Pengendalian dan Evaluasi",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Kepala Bapenda",
      creationPeriod: "Semesteran / Tahunan — Sendawar",
      availableFormat: "Digital (PDF/Web)",
      retentionPeriod: "5 Tahun",
      year: 2026,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/web/post-sub/survei-kepuasan-masyarakat-skm-bapenda",
    },

    // === C. REGULASI KIP & SOTK (PDF ASLI DARI GOOGLE DRIVE) ===
    {
      dipNumber: "REG.1",
      title: "Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
      slug: "uu-nomor-14-tahun-2008-kip",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Landasan hukum nasional mengenai hak warga negara memperoleh informasi publik, kewajiban Badan Publik, klasifikasi informasi, keberatan, dan penyelesaian sengketa informasi.",
      ownerUnitText: "PPID Pelaksana Bapenda",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Pemerintah Republik Indonesia",
      creationPeriod: "30 April 2008 — Jakarta",
      availableFormat: "Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2008,
      filePath: "regulasi/UU_14_2008.pdf",
    },
    {
      dipNumber: "REG.1A",
      title: "Peraturan Menteri Dalam Negeri Nomor 2 Tahun 2026 tentang Pengelolaan Layanan Informasi Publik di Kemendagri, Pemda, dan Pemdes",
      slug: "permendagri-nomor-2-tahun-2026-ppid",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Pedoman nasional terbaru pengelolaan layanan informasi publik Pemda & Pemdes (berlaku 2 Februari 2026, MENCABUT Permendagri No. 3 Tahun 2017): mengatur struktur Penanggung Jawab & PPID Pelaksana, penerusan 3 HK/1 HK, syarat karya tulis ilmiah, Register 17 & 10 unsur, Pertanyaan Umum (FAQ), Rencana Layanan, dan Pemantauan Evaluasi 4 Aspek.",
      ownerUnitText: "PPID Pelaksana Bapenda",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Menteri Dalam Negeri Republik Indonesia",
      creationPeriod: "19 Januari 2026 (Berlaku 2 Februari 2026) — Jakarta",
      availableFormat: "Digital (PDF Resmi Kemendagri — 53 Halaman)",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      filePath: "regulasi/Permendagri_2_2026_PPID.pdf",
      externalUrl: "https://peraturan.bpk.go.id/Details/345979/permendagri-no-2-tahun-2026",
    },
    {
      dipNumber: "REG.2",
      title: "Peraturan Komisi Informasi Nomor 1 Tahun 2021 tentang Standar Layanan Informasi Publik (SLIP)",
      slug: "perki-nomor-1-tahun-2021-slip",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Standar operasional nasional layanan informasi publik mencakup klasifikasi DIP, aksesibilitas disabilitas, interoperabilitas data, pengujian konsekuensi, maklumat pelayanan, dan laporan tahunan.",
      ownerUnitText: "PPID Pelaksana Bapenda",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Komisi Informasi Pusat RI",
      creationPeriod: "2021 — Jakarta",
      availableFormat: "Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2021,
      filePath: "regulasi/PerKIP_1_2021_SLIP.pdf",
    },
    {
      dipNumber: "REG.3",
      title: "Peraturan Bupati Kutai Barat Nomor 14 Tahun 2015 tentang Pedoman Pelayanan Informasi dan Dokumentasi",
      slug: "perbup-kubar-14-tahun-2015-ppid",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Pedoman penyelenggaraan PPID Utama dan PPID Pembantu/Pelaksana, hak dan kewajiban Badan Publik, serta klasifikasi 4 kelompok informasi publik di lingkungan Pemkab Kutai Barat.",
      ownerUnitText: "Sekretariat PLID Bapenda",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "10 Februari 2015 — Sendawar",
      availableFormat: "Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2015,
      filePath: "regulasi/Perbup_14_2015_PPID_Kubar.pdf",
    },
    {
      dipNumber: "REG.4",
      title: "Peraturan Bupati Kutai Barat Nomor 31 Tahun 2021 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi Bapenda",
      slug: "perbup-kubar-31-tahun-2021-sotk-bapenda",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_KIP",
      summary:
        "Peraturan struktur organisasi, uraian tugas pokok, fungsi, dan tata kerja Kepala, Sekretariat, dan 4 Bidang pada Badan Pendapatan Daerah Kabupaten Kutai Barat.",
      ownerUnitText: "Sub Bagian Umum & Kepegawaian",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "30 Juni 2021 — Sendawar",
      availableFormat: "Digital (PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2021,
      filePath: "regulasi/Perbup_31_2021_SOTK_Bapenda.pdf",
    },

    // === D. REGULASI PERPAJAKAN & PENDAPATAN DAERAH KUTAI BARAT ===
    {
      dipNumber: "PJK.1",
      title: "Perda Kabupaten Kutai Barat Nomor 1 Tahun 2024 tentang Pajak Daerah dan Retribusi Daerah",
      slug: "perda-kubar-1-tahun-2024-pdrd",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Peraturan Daerah induk turunan UU HKPD No. 1/2022 yang mengatur jenis, objek, subjek, tarif, dan pemungutan Pajak Daerah serta Retribusi Daerah di Kabupaten Kutai Barat.",
      ownerUnitText: "Bidang Perencanaan, Pengembangan & SI Pendapatan Daerah",
      bapendaUnitId: unitMap["PPSI"],
      responsibleRole: "Bupati & DPRD Kutai Barat",
      creationPeriod: "2024 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2024,
      externalUrl: "https://peraturan.bpk.go.id/Download/354208/Perda%20Kubar%2001-2024%20TTG%20PAJAK%20DAERAH%20DAN%20RETRIBUSI%20DAERAH.pdf",
    },
    {
      dipNumber: "PJK.2",
      title: "Perda Kabupaten Kutai Barat Nomor 3 Tahun 2025 tentang Perubahan atas Perda No. 1/2024 (PDRD)",
      slug: "perda-kubar-3-tahun-2025-perubahan-pdrd",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Perubahan ketentuan Pajak Daerah dan Retribusi Daerah Kabupaten Kutai Barat untuk penyelarasan regulasi dan peningkatan kualitas tata kelola pendapatan daerah.",
      ownerUnitText: "Bidang Perencanaan, Pengembangan & SI Pendapatan Daerah",
      bapendaUnitId: unitMap["PPSI"],
      responsibleRole: "Bupati & DPRD Kutai Barat",
      creationPeriod: "2025 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2025,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/web/post-sub/2/peraturan-daerah-kabupaten-kutai-barat-nomor-3-tahun-2025-tentang-pbrubahan-atas-peraturan-daerah-nomor-1-tahun-2024-tentang-pajak-daerah-dan-retribusi-daerah-bapenda",
    },
    {
      dipNumber: "PJK.3",
      title: "Perbup Kutai Barat Nomor 7 Tahun 2025 tentang Petunjuk Pelaksanaan Pemungutan PBB-P2 dan BPHTB",
      slug: "perbup-kubar-7-tahun-2025-pbb-bphtb",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Petunjuk teknis pendaftaran, pendataan, penetapan NJOP/SPPT, pembayaran, pembetulan, dan keberatan PBB-P2 serta BPHTB di Kabupaten Kutai Barat.",
      ownerUnitText: "Bidang Pengelolaan PBB-P2 dan BPHTB",
      bapendaUnitId: unitMap["PBB_BPHTB"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "2025 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2025,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/web/post-sub/2/peraturan-bupati-kutai-barat-nomor-7-tahun-2025-tentang-petunjuk-pelaksanaan-pemungutan-pajak-bumi-dan-bangunan-perdesaan-dan-perkotaan-dan-bea-perolehan-hak-atas-tanah-dan-bangunan-bapenda",
    },
    {
      dipNumber: "PJK.4",
      title: "Perbup Kutai Barat Nomor 6 Tahun 2025 tentang Petunjuk Pelaksanaan Pemungutan Pajak Reklame",
      slug: "perbup-kubar-6-tahun-2025-pajak-reklame",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Tata cara penghitungan nilai sewa reklame, penetapan SKPD, pembayaran, dan pengawasan Pajak Reklame di Kabupaten Kutai Barat.",
      ownerUnitText: "Bidang Pengelolaan Non PBB-P2 dan Non BPHTB",
      bapendaUnitId: unitMap["NON_PBB"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "2025 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2025,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/web/post-sub/2/peraturan-bupati-kutai-barat-nomor-6-tahun-2025-tentang-petunjuk-pelaksanaan-pemungutan-pajak-reklame-bapenda",
    },
    {
      dipNumber: "PJK.5",
      title: "Perbup Kutai Barat Nomor 1 Tahun 2025 tentang Pembebasan BPHTB bagi Masyarakat Berpenghasilan Rendah (MBR)",
      slug: "perbup-kubar-1-tahun-2025-pembebasan-bphtb-mbr",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Kebijakan pembebasan BPHTB bagi masyarakat berpenghasilan rendah yang memenuhi kriteria untuk mendukung kepemilikan rumah layak huni di Kutai Barat.",
      ownerUnitText: "Bidang Pengelolaan PBB-P2 dan BPHTB",
      bapendaUnitId: unitMap["PBB_BPHTB"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "2025 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2025,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/web/post-sub/2/peraturan-bupati-kutai-barat-nomor-1-tahun-2025-tentang-pembebasan-bea-perolehan-hak-atas-tanah-dan-bangunan-bagi-masyarakat-berpenghasilan-rendah-bapenda",
    },
    {
      dipNumber: "PJK.6",
      title: "Perbup Kutai Barat Nomor 34 Tahun 2024 tentang Pemungutan PBJT, Pajak Sarang Burung Walet, dan Pajak Air Tanah",
      slug: "perbup-kubar-34-tahun-2024-pbjt-walet-air-tanah",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Petunjuk pelaksanaan pemungutan Pajak Barang dan Jasa Tertentu (makanan/minuman, perhotelan, tenaga listrik, parkir, kesenian & hiburan), Sarang Burung Walet, serta Air Tanah.",
      ownerUnitText: "Bidang Pengelolaan Non PBB-P2 dan Non BPHTB",
      bapendaUnitId: unitMap["NON_PBB"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "2024 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2024,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "PJK.7",
      title: "Perbup Kutai Barat Nomor 35 Tahun 2024 tentang Pemungutan Pajak MBLB serta Opsen Pajak MBLB",
      slug: "perbup-kubar-35-tahun-2024-pajak-mblb",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Petunjuk pelaksanaan pemungutan Pajak Mineral Bukan Logam dan Batuan serta Opsen Pajak MBLB di Kabupaten Kutai Barat.",
      ownerUnitText: "Bidang Pengelolaan Non PBB-P2 dan Non BPHTB",
      bapendaUnitId: unitMap["NON_PBB"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "2024 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2024,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "PJK.8",
      title: "Perbup Kutai Barat Nomor 4 Tahun 2020 tentang Petunjuk Pelaksanaan Sistem Online Pajak Daerah",
      slug: "perbup-kubar-4-tahun-2020-sistem-online-pajak",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Pengaturan pelaporan dan pembayaran pajak daerah berbasis elektronik (E-Pelayanan, AP SEMPEKAT, dan transaksi nontunai QRIS/Bankaltimtara).",
      ownerUnitText: "Bidang Perencanaan, Pengembangan & SI Pendapatan Daerah",
      bapendaUnitId: unitMap["PPSI"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "2020 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2020,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },
    {
      dipNumber: "PJK.9",
      title: "Perbup Kutai Barat Nomor 1 Tahun 2026 tentang Tata Cara Pemeriksaan dan Penagihan Pajak Daerah",
      slug: "perbup-kubar-1-tahun-2026-pemeriksaan-penagihan-pajak",
      category: "SETIAP_SAAT",
      sectionGroup: "REGULASI_PAJAK",
      summary:
        "Pedoman teknis pelaksanaan pemeriksaan wajib pajak, penagihan tunggakan pajak daerah, dan perlindungan kerahasiaan data pemeriksaan sesuai PMK No. 7/2025 & UU HKPD.",
      ownerUnitText: "Bidang Pengendalian dan Evaluasi Pendapatan Daerah",
      bapendaUnitId: unitMap["DALEV"],
      responsibleRole: "Bupati Kutai Barat",
      creationPeriod: "2026 — Sendawar",
      availableFormat: "Digital (Web/PDF)",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      externalUrl: "https://bapenda.kutaibaratkab.go.id/",
    },

    // === E. 10 SOP FORMAT TERBARU 2026 (PDF SIAP CETAK ASLI DARI GOOGLE DRIVE) ===
    ...SOP_CATALOG.map((sop) => ({
      dipNumber: sop.code,
      title: `${sop.code}: ${sop.title}`,
      slug: sop.slug,
      category: "SETIAP_SAAT",
      sectionGroup: "SOP",
      summary: sop.summary,
      ownerUnitText: "PPID Pelaksana Badan Pendapatan Daerah",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      responsibleRole: "Plt. Kepala Bapenda (Iwan, SE., M.Si)",
      creationPeriod: "25 November 2026 — Sendawar",
      availableFormat: "Cetak & Digital (PDF Siap Cetak)",
      retentionPeriod: "Selama berlaku",
      year: 2026,
      filePath: `sop/${sop.fileName}`,
      isUrgentBanner: false,
    })),
  ];

  for (const doc of docsData) {
    const fileSize = getPublicFileSize(doc.filePath);
    await prisma.publicDocument.upsert({
      where: { slug: doc.slug },
      update: {},
      create: {
        ...doc,
        fileSize,
      },
    });
  }

  // 4. 7 Informasi yang Dikecualikan (DIK Final 2026 — Penetapan 500.12.1/643 & BA 500.12.1/722)
  const dikDate = new Date("2026-06-25T00:00:00.000Z");
  const dikItems = [
    {
      itemNumber: 1,
      infoDescription:
        "Data detail identitas, omzet, dan laporan keuangan Wajib Pajak Badan/Perusahaan (Pajak Hotel, Restoran, Hiburan, dll.)",
      legalBasis:
        "UU No. 1 Tahun 2022 tentang HKPD Pasal 103 ayat (1)–(2); UU No. 14 Tahun 2008 tentang KIP Pasal 17 huruf b dan j.",
      consequenceOpen:
        "Terungkapnya rahasia perusahaan yang dapat dimanfaatkan oleh kompetitor, berpotensi merusak iklim persaingan usaha yang sehat, dan melanggar prinsip kerahasiaan jabatan terkait data finansial Wajib Pajak.",
      consequenceClosed:
        "Rahasia dagang dan kondisi finansial Wajib Pajak Badan terlindungi, sehingga menjaga iklim bisnis yang sehat dan mempertahankan kepercayaan publik terhadap sistem perpajakan daerah.",
      exclusionDuration: "Tidak Terbatas",
      ownerUnitText: "Bidang Pengelolaan Pendapatan Daerah Non PBB-P2 dan Non BPHTB",
      bapendaUnitId: unitMap["NON_PBB"],
      privateArchiveRef: "LEMARI-DIK-01 / SERVER-SIMPAD-TERENKRIPSI",
    },
    {
      itemNumber: 2,
      infoDescription:
        "Data kepemilikan objek pajak individu (Nama pemilik, alamat, nilai NJOP detail, nomor NOP PBB-P2 dan BPHTB)",
      legalBasis:
        "UU No. 1 Tahun 2022 tentang HKPD; UU No. 14 Tahun 2008 tentang KIP Pasal 17 huruf h; UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi Pasal 65.",
      consequenceOpen:
        "Mengancam hak privasi individu dan sangat berpotensi disalahgunakan untuk kejahatan (penipuan, pemalsuan identitas, atau penyalahgunaan data pribadi).",
      consequenceClosed:
        "Melindungi data pribadi Wajib Pajak individu dan mengamankan informasi berkaitan dengan hak pribadi secara hukum.",
      exclusionDuration: "Tidak Terbatas",
      ownerUnitText: "Bidang Pengelolaan PBB-P2 dan BPHTB",
      bapendaUnitId: unitMap["PBB_BPHTB"],
      privateArchiveRef: "LEMARI-DIK-02 / SERVER-EPBB-TERENKRIPSI",
    },
    {
      itemNumber: 3,
      infoDescription: "Dokumen pemeriksaan wajib pajak daerah",
      legalBasis: "UU No. 1 Tahun 2022 tentang HKPD Pasal 103 ayat (1).",
      consequenceOpen:
        "Dapat menghambat kelancaran proses pemeriksaan, memberikan celah bagi pihak terkait untuk memanipulasi/menghilangkan bukti, serta menimbulkan opini publik yang keliru sebelum ada ketetapan final.",
      consequenceClosed:
        "Proses penegakan aturan dan audit berjalan lancar, objektif, dan independen, serta melindungi asas praduga tak bersalah bagi Wajib Pajak yang sedang diperiksa.",
      exclusionDuration: "Tidak Terbatas",
      ownerUnitText: "Bidang Pengendalian dan Evaluasi Pendapatan Daerah",
      bapendaUnitId: unitMap["DALEV"],
      privateArchiveRef: "LEMARI-DIK-03 / ARSIP-PEMERIKSAAN-TERKUNCI",
    },
    {
      itemNumber: 4,
      infoDescription:
        "Dokumen penanganan kasus sengketa Pajak Daerah yang sedang dalam proses banding atau pengadilan",
      legalBasis:
        "UU No. 1 Tahun 2022 tentang HKPD; UU No. 14 Tahun 2008 tentang KIP Pasal 17 huruf h; UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi Pasal 65.",
      consequenceOpen:
        "Dapat mengganggu proses peradilan, memicu opini publik sebelum putusan berkekuatan hukum tetap, dan mengungkap data pribadi serta strategi hukum para pihak.",
      consequenceClosed:
        "Melindungi data pribadi, mengamankan hak pribadi, dan memastikan proses peradilan/banding berjalan independen, adil, dan objektif.",
      exclusionDuration: "Tidak Terbatas",
      ownerUnitText: "Bidang Pengendalian dan Evaluasi Pendapatan Daerah",
      bapendaUnitId: unitMap["DALEV"],
      privateArchiveRef: "LEMARI-DIK-04 / ARSIP-SENGKETA-PAJAK",
    },
    {
      itemNumber: 5,
      infoDescription:
        "Dokumen Penilaian Kinerja Pegawai (SKP) dan berkas pemeriksaan pelanggaran disiplin (LHP) ASN internal",
      legalBasis:
        "UU No. 14 Tahun 2008 tentang KIP Pasal 17 huruf h; UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi Pasal 65.",
      consequenceOpen:
        "Menimbulkan pencemaran nama baik, merusak privasi dan karier pegawai, menurunkan moral kerja internal, serta mengganggu kelancaran pembinaan kepegawaian.",
      consequenceClosed:
        "Melindungi data pribadi dan hak privasi pegawai ASN serta menjamin proses pembinaan dan penegakan disiplin berjalan objektif.",
      exclusionDuration: "Tidak Terbatas",
      ownerUnitText: "Sub Bagian Umum dan Kepegawaian (Sekretariat)",
      bapendaUnitId: unitMap["SEKRETARIAT"],
      privateArchiveRef: "LEMARI-DIK-05 / KEPEGAWAIAN-TERBATAS",
    },
    {
      itemNumber: 6,
      infoDescription:
        "Source code aplikasi perpajakan, password, username, serta arsitektur jaringan database server SIMPAD / e-PBB, AP Sempekat",
      legalBasis:
        "UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik (UU ITE) Pasal 30 dan Pasal 32.",
      consequenceOpen:
        "Infrastruktur teknologi Bapenda rentan terhadap peretasan (hacking) yang berujung pada kebocoran massal data warga, manipulasi pajak, dan kelumpuhan layanan publik.",
      consequenceClosed:
        "Melindungi dan menjamin keamanan sistem informasi (cyber security), mencegah akses ilegal, serta menjaga keberlangsungan layanan pajak daerah.",
      exclusionDuration: "Tidak Terbatas",
      ownerUnitText: "Bidang Perencanaan, Pengembangan dan Sistem Informasi Pendapatan Daerah",
      bapendaUnitId: unitMap["PPSI"],
      privateArchiveRef: "BRANKAS-TI-01 / AKSES-TERBATAS-PPSI",
    },
    {
      itemNumber: 7,
      infoDescription:
        "Username, password, hak akses administrator, arsitektur jaringan, topologi server, dan konfigurasi keamanan database Bapenda",
      legalBasis:
        "UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik (UU ITE) Pasal 30 dan Pasal 32.",
      consequenceOpen:
        "Memberikan celah bagi peretas untuk mengambil alih kendali penuh (administrator root) atas sistem yang memungkinkan perusakan database secara masif.",
      consequenceClosed:
        "Melindungi dan menjamin keamanan infrastruktur digital serta kredensial administrator demi keberlangsungan sistem pelayanan Bapenda.",
      exclusionDuration: "Tidak Terbatas",
      ownerUnitText: "Bidang Perencanaan, Pengembangan dan Sistem Informasi Pendapatan Daerah",
      bapendaUnitId: unitMap["PPSI"],
      privateArchiveRef: "BRANKAS-TI-02 / AKSES-TERBATAS-PPSI",
    },
  ];

  // Ensure exact 7 DIK records without duplicates
  const existingDikCount = await prisma.excludedInfo.count();
  if (existingDikCount === 0) {
    for (const d of dikItems) {
      await prisma.excludedInfo.create({
        data: {
          ...d,
          decreeNumber: AGENCY_INFO.decrees.dikDecreeNo,
          baNumber: AGENCY_INFO.decrees.dikBaNo,
          decreeDate: dikDate,
        },
      });
    }
  }

  // 5. Sampel Tiket Permohonan Informasi (SOP 01), Keberatan (SOP 02) & Sengketa (SOP 03)
  // Hanya diisi otomatis saat mode uji coba (NEXT_PUBLIC_TRIAL_MODE != "false") atau SEED_DEMO_DATA="true"
  const shouldSeedDemoData =
    process.env.SEED_DEMO_DATA === "true" ||
    (process.env.SEED_DEMO_DATA !== "false" &&
      process.env.NEXT_PUBLIC_TRIAL_MODE !== "false");

  const existingReqCount = await prisma.infoRequest.count();
  if (shouldSeedDemoData && existingReqCount === 0) {
    const req1Date = new Date("2026-10-12T02:15:00.000Z");
    const req1 = await prisma.infoRequest.create({
      data: {
        registrationNo: "PPID-BAPENDA/2026/0001",
        submissionChannel: "ONLINE_WEB",
        applicantType: "PERORANGAN",
        applicantName: "Andi Pratama Wijaya",
        identityType: "KTP",
        identityNumber: "6407061504920001",
        identityFilePath: "identities/sample-redacted.pdf",
        email: "andi.pratama@example.id",
        phone: "081255001122",
        address: "Jl. Sendawar Raya No. 18, Barong Tongkok, Kutai Barat",
        occupation: "Peneliti / Akademisi",
        requestedInfo:
          "Rekapitulasi Target dan Realisasi Pendapatan Asli Daerah (PAD) Kabupaten Kutai Barat Tahun 2024–2025 per jenis pajak daerah.",
        purpose: "Bahan penelitian tesis mengenai kemandirian fiskal daerah di Kalimantan Timur.",
        obtainMethod: "Mendapat Salinan",
        copyDelivery: "Unduh Portal",
        status: "SELESAI",
        assignedUnitId: unitMap["PPSI"],
        completenessDueAt: addWorkingDays(req1Date, 3),
        dueDate: addWorkingDays(req1Date, 10),
        decisionType: "DIKABULKAN_SEPENUHNYA",
        responseSummary:
          "Permohonan dikabulkan sepenuhnya. Rekapitulasi Target dan Realisasi PAD (agregat non-identitas wajib pajak) telah diserahkan dalam format PDF dan CSV.",
        completedAt: addWorkingDays(req1Date, 6),
        createdAt: req1Date,
        logs: {
          create: [
            {
              status: "DIAJUKAN",
              note: "Permohonan diterima melalui Portal PPID Bapenda dan tercatat dalam Buku Register Permintaan Informasi Publik.",
              actorName: "Sistem Portal PPID",
              createdAt: req1Date,
            },
            {
              status: "CEK_KELENGKAPAN",
              note: "Persyaratan administratif (KTP, rincian informasi, tujuan penggunaan) dinyatakan LENGKAP dalam 1 hari kerja.",
              actorName: "Margaretha, SE., M.Si (Bidang Pelayanan)",
              createdAt: addWorkingDays(req1Date, 1),
            },
            {
              status: "DIDISPOSISI_BIDANG",
              note: "Didisposisikan ke Bidang Perencanaan, Pengembangan & SI Pendapatan Daerah untuk penyiapan data agregat PAD.",
              actorName: "Novelistina, S.Kom., M.Si (PPID Pelaksana)",
              createdAt: addWorkingDays(req1Date, 2),
            },
            {
              status: "SELESAI",
              note: "Surat Pemberitahuan Tertulis (Lampiran VII) & dokumen rekapitulasi PAD telah diserahkan kepada Pemohon (6 hari kerja, sesuai SLA 10 HK).",
              actorName: "Novelistina, S.Kom., M.Si (PPID Pelaksana)",
              createdAt: addWorkingDays(req1Date, 6),
            },
          ],
        },
      },
    });

    const req2Date = new Date("2026-11-18T03:00:00.000Z");
    await prisma.infoRequest.create({
      data: {
        registrationNo: "PPID-BAPENDA/2026/0002",
        submissionChannel: "ONLINE_WEB",
        applicantType: "BADAN_HUKUM",
        applicantName: "Perkumpulan Pemerhati Tata Kelola Daerah Kaltim",
        identityType: "AKTA_BADAN_HUKUM",
        identityNumber: "AHU-0018291.AH.01.07",
        identityFilePath: "identities/sample-redacted.pdf",
        email: "sekretariat@tatakelola-kaltim.or.id",
        phone: "081347889900",
        address: "Jl. Gajah Mada No. 45, Melak, Kabupaten Kutai Barat",
        occupation: "Lembaga Swadaya Masyarakat",
        requestedInfo:
          "Salinan Perbup terbaru mengenai mekanisme pembebasan BPHTB bagi Masyarakat Berpenghasilan Rendah (MBR) beserta jumlah penerima manfaat agregat tahun 2025–2026.",
        purpose: "Monitoring kebijakan afirmasi perumahan bagi masyarakat berpenghasilan rendah.",
        obtainMethod: "Mendapat Salinan",
        copyDelivery: "Email",
        status: "DIDISPOSISI_BIDANG",
        assignedUnitId: unitMap["PBB_BPHTB"],
        completenessDueAt: addWorkingDays(req2Date, 3),
        dueDate: addWorkingDays(req2Date, 10),
        createdAt: req2Date,
        logs: {
          create: [
            {
              status: "DIAJUKAN",
              note: "Permohonan diregistrasi dan bukti penerimaan terkirim ke email pemohon.",
              actorName: "Sistem Portal PPID",
              createdAt: req2Date,
            },
            {
              status: "CEK_KELENGKAPAN",
              note: "Akta Pendirian & SK Kemenkumham terverifikasi lengkap.",
              actorName: "Margaretha, SE., M.Si (Bidang Pelayanan)",
              createdAt: addWorkingDays(req2Date, 1),
            },
            {
              status: "DIDISPOSISI_BIDANG",
              note: "Diteruskan ke Bidang Pengelolaan PBB-P2 dan BPHTB untuk rekapitulasi data agregat penerima pembebasan BPHTB MBR (tanpa memuat data pribadi individu sesuai DIK Butir 2).",
              actorName: "Novelistina, S.Kom., M.Si (PPID Pelaksana)",
              createdAt: addWorkingDays(req2Date, 2),
            },
          ],
        },
      },
    });

    const req3Date = new Date("2026-10-20T04:20:00.000Z");
    const req3 = await prisma.infoRequest.create({
      data: {
        registrationNo: "PPID-BAPENDA/2026/0003",
        submissionChannel: "DESK_TERTULIS",
        applicantType: "PERORANGAN",
        applicantName: "Budi Santoso",
        identityType: "KTP",
        identityNumber: "6407022108850004",
        identityFilePath: "identities/sample-redacted.pdf",
        email: "budi.santoso@example.id",
        phone: "085246112233",
        address: "Kampung Sekolaq Darat RT 04, Kabupaten Kutai Barat",
        occupation: "Wiraswasta",
        requestedInfo:
          "Daftar nama lengkap, alamat, dan rincian omzet bulanan seluruh Wajib Pajak Hotel dan Restoran di Kecamatan Barong Tongkok Tahun 2025.",
        purpose: "Analisis pasar rencana ekspansi usaha perhotelan.",
        obtainMethod: "Mendapat Salinan",
        copyDelivery: "Mengambil Langsung",
        status: "DITOLAK",
        assignedUnitId: unitMap["NON_PBB"],
        completenessDueAt: addWorkingDays(req3Date, 3),
        dueDate: addWorkingDays(req3Date, 10),
        decisionType: "DITOLAK",
        rejectionReason:
          "Informasi yang dimohon termasuk Informasi yang Dikecualikan (Butir 1 DIK Bapenda 2026: Data detail identitas, omzet, dan laporan keuangan Wajib Pajak Badan/Perusahaan) berdasarkan Pasal 103 ayat (1)–(2) UU No. 1/2022 tentang HKPD dan Pasal 17 huruf b & j UU No. 14/2008.",
        linkedDikDecreeNo: AGENCY_INFO.decrees.dikDecreeNo,
        responseSummary:
          "Permohonan ditolak secara tertulis dengan melampirkan SK Penetapan Klasifikasi DIK No. 500.12.1/643/Diskominfo-UMUM/VI/2026. Pemohon disarankan mengakses data realisasi pajak secara agregat per sektor.",
        completedAt: addWorkingDays(req3Date, 5),
        createdAt: req3Date,
        logs: {
          create: [
            {
              status: "DIAJUKAN",
              note: "Permohonan diterima di Desk Layanan PPID Bapenda Kutai Barat.",
              actorName: "Hartisyah Riana Dewi, SE",
              createdAt: req3Date,
            },
            {
              status: "DITOLAK",
              note: "Diterbitkan Surat Pemberitahuan Penolakan Tertulis disertai SK Penetapan DIK No. 500.12.1/643/Diskominfo-UMUM/VI/2026 (Butir 1 DIK).",
              actorName: "Novelistina, S.Kom., M.Si (PPID Pelaksana)",
              createdAt: addWorkingDays(req3Date, 5),
            },
          ],
        },
      },
    });

    // Sampel Keberatan (SOP 02) atas penolakan req3
    const objDate = new Date("2026-11-04T02:00:00.000Z");
    await prisma.objection.create({
      data: {
        objectionNo: "KBR-BAPENDA/2026/0001",
        infoRequestId: req3.id,
        relatedRegNo: req3.registrationNo,
        applicantName: req3.applicantName,
        email: req3.email,
        phone: req3.phone,
        address: req3.address,
        occupation: req3.occupation,
        reasonCode: "A",
        casePosition:
          "Pemohon mengajukan keberatan atas penolakan permintaan data omzet wajib pajak hotel/restoran dan memohon klarifikasi data agregat yang dapat dibuka.",
        status: "TELAAHAN_STAF",
        dueDate: addWorkingDays(objDate, 30),
        staffReviewNote:
          "Bidang Pengaduan & Fasilitasi Sengketa menyiapkan kronologi layanan, SK DIK 643/2026, serta alternatif penyajian data realisasi PBJT agregat per kecamatan untuk dibahas pada Rapat Koordinasi Atasan PPID.",
        linkedDikDecreeNo: AGENCY_INFO.decrees.dikDecreeNo,
        createdAt: objDate,
      },
    });

    // Sampel Log Akses DIK (SOP 07)
    const firstDik = await prisma.excludedInfo.findFirst({ where: { itemNumber: 1 } });
    if (firstDik && ppidUserId) {
      await prisma.dikAccessLog.create({
        data: {
          excludedInfoId: firstDik.id,
          userId: ppidUserId,
          purpose:
            "Verifikasi dasar hukum penolakan permohonan PPID-BAPENDA/2026/0003 dan penyusunan bahan telaahan keberatan KBR-BAPENDA/2026/0001.",
        },
      });
    }

    // Sampel Audit Log
    await prisma.auditLog.create({
      data: {
        userId: adminUserId || null,
        action: "SEED_INITIAL_DATA",
        entity: "SYSTEM",
        entityId: req1.id,
        detailJson: JSON.stringify({
          note: "Inisialisasi data awal PPID Pelaksana Bapenda Kutai Barat TA 2026 (10 DIP, 7 DIK, 10 SOP, 22 Regulasi)",
        }),
      },
    });
  }

  // 6. Sampel Survei Kepuasan Masyarakat (SKM — hanya untuk mode uji coba / SEED_DEMO_DATA=true)
  const existingSurveyCount = await prisma.satisfactionSurvey.count();
  if (shouldSeedDemoData && existingSurveyCount === 0) {
    await prisma.satisfactionSurvey.createMany({
      data: [
        {
          respondentName: "Andi Pratama Wijaya",
          serviceType: "PERMOHONAN_INFO",
          scoreClarity: 4,
          scoreProcedure: 4,
          scoreSpeed: 4,
          scoreCost: 4,
          scoreOfficer: 4,
          scoreFacility: 4,
          suggestion: "Pelayanan sangat cepat, dokumen realisasi PAD diberikan lengkap dalam 6 hari kerja secara gratis.",
        },
        {
          respondentName: "Siti Rahmawati",
          serviceType: "LAYANAN_DIP",
          scoreClarity: 4,
          scoreProcedure: 4,
          scoreSpeed: 4,
          scoreCost: 4,
          scoreOfficer: 3,
          scoreFacility: 4,
          suggestion: "Katalog Perbup PBB-P2 dan BPHTB sangat membantu wajib pajak memahami syarat pembebasan BPHTB MBR.",
        },
        {
          respondentName: "Yohanes D.",
          serviceType: "KONSULTASI_PAJAK",
          scoreClarity: 4,
          scoreProcedure: 3,
          scoreSpeed: 4,
          scoreCost: 4,
          scoreOfficer: 4,
          scoreFacility: 3,
          suggestion: "Fitur pembaca suara dan ukuran huruf sangat bermanfaat bagi orang tua kami.",
        },
        {
          respondentName: "Anonim",
          serviceType: "LAYANAN_DIP",
          scoreClarity: 4,
          scoreProcedure: 4,
          scoreSpeed: 3,
          scoreCost: 4,
          scoreOfficer: 4,
          scoreFacility: 4,
          suggestion: "Tingkatkan terus publikasi infografis PAD bulanan secara terbuka.",
        },
      ],
    });
  }

  // 7. Berita Terkini Aktual Bapenda & PPID Kutai Barat 2026
  const articlesData = [
    {
      title: "Evaluasi dan Monitoring Hasil Penilaian Keterbukaan Informasi Publik BAPENDA Kutai Barat Tahun 2026",
      slug: "evaluasi-monitoring-penilaian-kip-bapenda-kubar-2026",
      category: "BERITA_PPID",
      coverImage: "/images/service-desk.jpg",
      publishedAt: new Date("2026-11-23T08:00:00.000Z"),
      excerpt:
        "BAPENDA Kabupaten Kutai Barat menggelar rapat evaluasi dan monitoring hasil penilaian keterbukaan informasi publik melalui aplikasi E-Monev Tahun 2026 yang dipimpin langsung Sekretaris BAPENDA, Novelistina.",
      content:
        "SENDAWAR — Badan Pendapatan Daerah (BAPENDA) Kabupaten Kutai Barat menggelar rapat evaluasi dan monitoring hasil penilaian keterbukaan informasi publik melalui aplikasi E-Monev Tahun 2026 di Ruang Rapat Lantai 2 Kantor BAPENDA.\n\nKegiatan dipimpin langsung oleh Sekretaris BAPENDA selaku PPID Pelaksana, Novelistina, S.Kom., M.Si, dan dihadiri seluruh anggota Tim PPID Pelaksana sesuai SK Kepala Badan Nomor 800.1.1.3/494/BAPENDA/V/2026.\n\nEvaluasi ini bertujuan meninjau capaian standar layanan informasi publik, menyempurnakan 10 SOP layanan informasi, memperbarui katalog DIP & DIK, serta memperkuat digitalisasi layanan informasi agar masyarakat semakin percaya terhadap keterbukaan layanan informasi di BAPENDA Kabupaten Kutai Barat.",
    },
    {
      title: "Pemkab Kutai Barat & PPID Bapenda Perkuat Transparansi melalui Penetapan 7 DIK Hasil Uji Konsekuensi 2026",
      slug: "penetapan-7-dik-uji-konsekuensi-bapenda-2026",
      category: "BERITA_PPID",
      coverImage: "/images/hero-bapenda.jpg",
      publishedAt: new Date("2026-06-26T09:00:00.000Z"),
      excerpt:
        "Melalui Pengujian Konsekuensi bersama PPID Utama (Diskominfo), akademisi Universitas Mulawarman, dan praktisi KIP, disepakati 7 klasifikasi Informasi yang Dikecualikan Bapenda tahun 2026.",
      content:
        "SENDAWAR — Sebagai wujud komitmen pelaksanaan Pasal 17 dan Pasal 19 UU Nomor 14 Tahun 2008 serta PerKI Nomor 1 Tahun 2021, PPID Pelaksana BAPENDA Kabupaten Kutai Barat bersama PPID Utama Kabupaten Kutai Barat, unsur akademisi Universitas Mulawarman, dan praktisi KIP telah menyelesaikan Pengujian Konsekuensi Daftar Informasi yang Dikecualikan (DIK) Tahun 2026.\n\nDari 8 usulan awal, disepakati 7 informasi yang memenuhi syarat ketat pengecualian — meliputi perlindungan kerahasiaan data finansial Wajib Pajak sesuai Pasal 103 UU HKPD, pelindungan data pribadi individu sesuai UU PDP, serta keamanan sistem informasi SIMPAD, e-PBB, dan AP Sempekat.",
    },
    {
      title: "Sekretaris BAPENDA Kutai Barat Bahas Finalisasi Naskah Kerja Sama Mal Pelayanan Publik (MPP)",
      slug: "finalisasi-kerja-sama-mal-pelayanan-publik-bapenda-kubar",
      category: "BERITA_BAPENDA",
      coverImage: "/images/bisindo-service.jpg",
      publishedAt: new Date("2026-11-04T10:00:00.000Z"),
      excerpt:
        "BAPENDA Kutai Barat memperkuat integrasi layanan perpajakan daerah dan akses informasi publik yang ramah disabilitas melalui rencana kehadiran gerai pada Mal Pelayanan Publik.",
      content:
        "SENDAWAR — Sekretaris Badan Pendapatan Daerah Kabupaten Kutai Barat menerima kunjungan koordinasi pembahasan finalisasi naskah kerja sama penyelenggaraan layanan pada Mal Pelayanan Publik (MPP) Kabupaten Kutai Barat.\n\nKehadiran layanan Bapenda di MPP diharapkan semakin mempermudah masyarakat memperoleh layanan pendaftaran PBB-P2, validasi BPHTB, konsultasi pajak daerah, serta akses layanan informasi publik secara cepat, mudah, dan inklusif.",
    },
    {
      title: "BAPENDA Kutai Barat Ikuti KATALIS IV P2DD 2026 & Dorong Transaksi Pajak Nontunai via AP SEMPEKAT",
      slug: "bapenda-kubar-katalis-p2dd-2026-ap-sempekat",
      category: "BERITA_BAPENDA",
      coverImage: "/images/hero-bapenda.jpg",
      publishedAt: new Date("2026-11-23T06:00:00.000Z"),
      excerpt:
        "Percepatan dan Perluasan Digitalisasi Daerah (P2DD) terus diperkuat melalui pemanfaatan kanal pembayaran nontunai QRIS, E-Pelayanan, dan AP SEMPEKAT.",
      content:
        "SENDAWAR — Dalam rangka mendukung Percepatan dan Perluasan Digitalisasi Daerah (P2DD) 2026, BAPENDA Kabupaten Kutai Barat terus memperluas literasi pembayaran pajak daerah secara daring.\n\nMasyarakat dan pelaku usaha kini dapat mengakses regulasi Perda No. 1/2024 jo. Perda No. 3/2025, panduan pendaftaran PBB-P2/BPHTB, hingga layanan pembayaran elektronik melalui portal E-Pelayanan dan AP SEMPEKAT.",
    },
    {
      title: "Agenda Pemutakhiran Daftar Informasi Publik (DIP) Semester II Tahun 2026",
      slug: "agenda-pemutakhiran-dip-semester-2-2026",
      category: "AGENDA",
      coverImage: "/images/service-desk.jpg",
      publishedAt: new Date("2026-11-20T07:00:00.000Z"),
      excerpt:
        "Sesuai SOP-04 & Pasal 45(7) PerKI No. 1 Tahun 2021, seluruh 5 bidang di lingkungan Bapenda melaksanakan pemutakhiran inventarisasi DIP secara berkala setiap 6 bulan.",
      content:
        "Sesuai amanat SOP Penetapan dan Pemutakhiran DIP (SOP-04), Sekretariat PLID bersama Bidang Pengolahan Data & Klasifikasi Informasi mengoordinasikan inventarisasi pemutakhiran data informasi publik dari seluruh bidang di lingkungan Bapenda Kabupaten Kutai Barat untuk dikonsolidasikan ke PPID Utama Kabupaten Kutai Barat.",
    },
  ];

  for (const art of articlesData) {
    await prisma.article.upsert({
      where: { slug: art.slug },
      update: {},
      create: art,
    });
  }

  // 8. Lensa PPID (Foto, Video & Layanan BISINDO Ramah Disabilitas)
  const existingMedia = await prisma.mediaItem.count();
  if (existingMedia === 0) {
    await prisma.mediaItem.createMany({
      data: [
        {
          title: "Layanan Bahasa Isyarat Indonesia (BISINDO) — Tata Cara Permohonan Informasi PPID Bapenda",
          mediaType: "BISINDO",
          description:
            "Panduan visual ramah disabilitas mengenai hak memperoleh informasi publik, alur pengisian formulir, dan layanan pendampingan petugas Desk PPID Bapenda Kutai Barat (Pasal 24(4)–(5) PerKI 1/2021).",
          url: "/layanan/permohonan",
          thumbnail: "/images/bisindo-service.jpg",
        },
        {
          title: "Layanan Bahasa Isyarat Indonesia (BISINDO) — Maklumat Pelayanan & 4 Klasifikasi Informasi Publik",
          mediaType: "BISINDO",
          description:
            "Penjelasan aksesibel mengenai 6 unsur wajib Maklumat Pelayanan PPID Bapenda serta perbedaan Informasi Berkala, Setiap Saat, Serta Merta, dan 7 Informasi Dikecualikan.",
          url: "/profil#maklumat",
          thumbnail: "/images/bisindo-service.jpg",
        },
        {
          title: "Desk Layanan Informasi Publik & Konsultasi Pajak Bapenda Kutai Barat",
          mediaType: "FOTO",
          description:
            "Fasilitas meja layanan informasi publik yang dilengkapi jalur aksesibilitas, rak katalog DIP cetak, serta layanan pendampingan penyandang disabilitas di Komplek Perkantoran Pemkab Kutai Barat.",
          url: "/images/service-desk.jpg",
          thumbnail: "/images/service-desk.jpg",
        },
        {
          title: "Gedung Komplek Perkantoran Pemerintah Kabupaten Kutai Barat — Sendawar",
          mediaType: "FOTO",
          description:
            "Pusat penyelenggaraan pemerintahan dan pelayanan publik Badan Pendapatan Daerah Kabupaten Kutai Barat, Sendawar 75776.",
          url: "/images/hero-bapenda.jpg",
          thumbnail: "/images/hero-bapenda.jpg",
        },
        {
          title: "Sosialisasi Keterbukaan Informasi Publik & 10 SOP PPID Bapenda 2026",
          mediaType: "VIDEO",
          description:
            "Dokumentasi sosialisasi penerapan 10 Standar Operasional Prosedur (SOP) layanan informasi publik, tata cara keberatan 30 hari kerja, dan persiapan E-Monev KIP Provinsi Kaltim.",
          url: "/layanan/sop",
          thumbnail: "/images/service-desk.jpg",
        },
      ],
    });
  }

  // 9. Konfigurasi Situs (Profil, Maklumat 6 Unsur, Jadwal Pemutakhiran DIP & Meta Laporan Tahunan SOP 10)
  const configs = [
    {
      key: "agency_profile",
      valueJson: JSON.stringify({
        address: AGENCY_INFO.address,
        postalCode: AGENCY_INFO.postalCode,
        email: AGENCY_INFO.email,
        phone: AGENCY_INFO.phone,
        phoneDisplay: AGENCY_INFO.phoneDisplay,
        serviceHours: AGENCY_INFO.serviceHours,
        tagline: AGENCY_INFO.tagline,
        motto: AGENCY_INFO.motto,
      }),
    },
    {
      key: "maklumat_6_unsur",
      valueJson: JSON.stringify(MAKLUMAT_6_UNSUR),
    },
    {
      key: "dip_last_reviewed",
      valueJson: JSON.stringify({
        lastReviewedAt: "2026-05-18",
        nextReviewDueAt: "2026-11-18",
        decreeNote: "Ditetapkan oleh Plt. Kepala Bapenda (Iwan, SE., M.Si) tanggal 18 Mei 2026",
      }),
    },
    {
      key: "annual_report_meta",
      valueJson: JSON.stringify({
        year: 2026,
        deadline: "2027-03-31",
        budgetAllocationRp: 125000000,
        budgetRealizationRp: 108500000,
        ppidStaffCount: 16,
        facilitiesSummary:
          "1 Desk Layanan Informasi Publik ramah disabilitas, 2 Unit Komputer/Scanner, Papan Pengumuman, Portal Web PPID Bapenda, Aksesibilitas TTS & Kontras Tinggi, Ruang Rapat Koordinasi Lt. 2.",
        internalChallenges:
          "Optimalisasi pengumpulan bahan DIP lintas bidang tepat waktu dan peningkatan kompetensi teknis klasifikasi arsip digital.",
        externalChallenges:
          "Peningkatan literasi masyarakat membedakan informasi publik terbuka dan 7 klasifikasi data perpajakan yang dikecualikan UU HKPD/UU PDP.",
        recommendations:
          "Digitalisasi penuh register permohonan/keberatan melalui Portal PPID Bapenda, sosialisasi berkala ke kecamatan/kampung, dan pemutakhiran DIP rutin setiap 6 bulan.",
      }),
    },
    {
      key: "rencana_layanan_2026",
      valueJson: JSON.stringify(RENCANA_LAYANAN_2026),
    },
    {
      key: "monev_4_aspek_2026",
      valueJson: JSON.stringify(MONEV_4_ASPEK_PERMENDAGRI),
    },
  ];

  for (const cfg of configs) {
    await prisma.siteConfig.upsert({
      where: { key: cfg.key },
      update: {},
      create: cfg,
    });
  }

  // 10. Pertanyaan Umum / FAQ Resmi (Pasal 1 angka 21 & Pasal 13 ayat 5-6 Permendagri No. 2 Tahun 2026)
  const existingFaqCount = await prisma.faqItem.count();
  if (existingFaqCount === 0) {
    await prisma.faqItem.createMany({
      data: [
        {
          category: "LAYANAN_PPID",
          sortOrder: 1,
          question: "Apa dasar hukum terbaru layanan PPID Bapenda Kabupaten Kutai Barat tahun 2026?",
          answer:
            "Layanan informasi publik berpedoman pada UU No. 14 Tahun 2008 (UU KIP), PP No. 61 Tahun 2010, Permendagri Nomor 2 Tahun 2026 (berlaku 2 Februari 2026, mencabut Permendagri No. 3 Tahun 2017), PerKI No. 1 Tahun 2021 tentang SLIP, UU No. 27 Tahun 2022 (UU PDP), Perbup Kutai Barat No. 14/2015, Perbup No. 31/2021, serta SK Kepala Bapenda No. 800.1.1.3/494/BAPENDA/V/2026.",
          relatedUrl: "/regulasi",
        },
        {
          category: "LAYANAN_PPID",
          sortOrder: 2,
          question: "Bagaimana syarat & alur mengajukan Permohonan Informasi Publik secara daring?",
          answer:
            "Sesuai Pasal 9–18 Permendagri No. 2/2026: (1) Periksa dahulu Informasi Berkala & Pertanyaan Umum; (2) Isi Formulir Permohonan daring dengan NIK (Perorangan/Ketua Kelompok) atau Nomor Akta Kemenkumham (Badan Hukum) — scan identitas dapat dilampirkan untuk mempercepat verifikasi; (3) Lampirkan Surat Kuasa Khusus jika dikuasakan, atau Surat Pengantar Perguruan Tinggi / Surat Izin Penelitian jika untuk penulisan karya tulis ilmiah (Pasal 9 ayat 7). Nomor registrasi terbit Hari H, cek kelengkapan maks. 3 hari kerja, dan pemberitahuan tertulis maks. 10 hari kerja (dapat diperpanjang tertulis 1x maks. +7 hari kerja).",
          relatedUrl: "/layanan/permohonan",
        },
        {
          category: "LAYANAN_PPID",
          sortOrder: 3,
          question: "Apakah mahasiswa/peneliti perlu melampirkan surat khusus untuk meminta data penelitian?",
          answer:
            "Ya. Berdasarkan Pasal 9 ayat (7) Permendagri Nomor 2 Tahun 2026, Pemohon yang meminta Informasi Publik untuk tujuan penulisan karya tulis ilmiah/penelitian wajib melampirkan Surat Pengantar atau Surat Keterangan sedang menyelesaikan karya tulis ilmiah dari perguruan tinggi/lembaga pendidikan, atau Surat Izin Penelitian dari instansi berwenang.",
          relatedUrl: "/layanan/permohonan",
        },
        {
          category: "LAYANAN_PPID",
          sortOrder: 4,
          question: "Berapa biaya memperoleh informasi publik di PPID Bapenda Kutai Barat?",
          answer:
            "Pelayanan dan penyediaan salinan informasi publik dalam format elektronik (softcopy PDF/CSV/JSON) bersifat GRATIS (Rp 0). Biaya hanya dikenakan sesuai tarif riil fotokopi/pengiriman fisik apabila Pemohon secara khusus meminta salinan cetak (hardcopy) atau pengiriman via pos/kurir.",
          relatedUrl: "/profil#maklumat",
        },
        {
          category: "DIP_DIK",
          sortOrder: 5,
          question: "Mengapa data omzet atau rincian NJOP wajib pajak individu tidak dapat diberikan?",
          answer:
            "Berdasarkan Penetapan Klasifikasi DIK No. 500.12.1/643/Diskominfo-UMUM/VI/2026 dan Berita Acara Uji Konsekuensi No. 500.12.1/722/Diskominfo-UM/VI/2026 (25 Juni 2026), terdapat 7 kategori Informasi yang Dikecualikan Bapenda termasuk data omzet Wajib Pajak Badan dan rincian NOP/NJOP pribadi (Pasal 103 UU HKPD No. 1/2022 & UU PDP No. 27/2022). Namun, data realisasi pendapatan daerah secara agregat per sektor/kecamatan tetap terbuka dan tersedia di DIP.",
          relatedUrl: "/informasi-publik/dikecualikan",
        },
        {
          category: "KEBERATAN_SENGKETA",
          sortOrder: 6,
          question: "Apa yang dapat saya lakukan jika permohonan ditolak atau melebihi batas waktu?",
          answer:
            "Pemohon berhak mengajukan Keberatan tertulis paling lambat 30 hari kerja sejak alasan keberatan ditemukan (Pasal 22 Permendagri No. 2/2026). PPID Pelaksana meneruskan keberatan ke PPID/Atasan PPID paling lambat 1 hari kerja (Pasal 23 ayat 3), dan Atasan PPID wajib memberikan tanggapan tertulis maks. 30 hari kerja (Pasal 30). Khusus alasan non-pengecualian (B–G), keberatan dapat diselesaikan melalui musyawarah (Pasal 22 ayat 6). Jika tidak puas, sengketa dapat diajukan ke Komisi Informasi Provinsi Kaltim dalam 14 hari kerja.",
          relatedUrl: "/layanan/keberatan",
        },
        {
          category: "PAJAK_DAERAH",
          sortOrder: 7,
          question: "Di mana saya bisa melihat Perda Pajak Daerah terbaru, syarat pembebasan BPHTB MBR, dan layanan AP SEMPEKAT?",
          answer:
            "Seluruh produk hukum perpajakan daerah (Perda No. 1/2024 jo. Perda No. 3/2025, Perbup No. 7/2025 PBB-P2 & BPHTB, Perbup No. 1/2025 Pembebasan BPHTB MBR, Perbup No. 6/2025 Reklame) serta tautan langsung E-Pelayanan dan AP SEMPEKAT tersedia pada halaman Regulasi & Layanan Pajak.",
          relatedUrl: "/regulasi",
        },
        {
          category: "DISABILITAS",
          sortOrder: 8,
          question: "Fasilitas apa saja yang disediakan bagi penyandang disabilitas sesuai Pasal 42 Permendagri 2/2026?",
          answer:
            "Pada Portal PPID tersedia Widget Aksesibilitas (pembaca suara/Text-to-Speech Bahasa Indonesia, pembesaran huruf hingga 125%, mode kontras tinggi/negatif, dan font ramah baca) serta panduan visual BISINDO. Di Desk Layanan PPID Bapenda juga tersedia jalur landai, kursi prioritas, serta pendampingan pengisian formulir permohonan/keberatan secara lisan oleh petugas layanan.",
          relatedUrl: "/profil",
        },
      ],
    });
  }

  // 11. Sinkronisasi kolom baru Permendagri 2/2026 pada sampel tiket yang sudah ada
  const existingReqs = await prisma.infoRequest.findMany();
  for (const r of existingReqs) {
    if (!r.forwardingDueAt || !r.infoFormatHeld || !r.completenessNote) {
      await prisma.infoRequest.update({
        where: { id: r.id },
        data: {
          forwardingDueAt: r.forwardingDueAt ?? addWorkingDays(r.createdAt, 3),
          forwardedToPpidAt:
            r.forwardedToPpidAt ??
            (r.status !== "DIAJUKAN" ? addWorkingDays(r.createdAt, 1) : null),
          infoFormatHeld: r.infoFormatHeld ?? "Dokumen Digital (Softcopy PDF/CSV)",
          completenessNote:
            r.completenessNote ??
            (r.status !== "DIAJUKAN"
              ? "Lengkap — sesuai syarat Pasal 9 & Pasal 15 Permendagri 2/2026"
              : "Menunggu pemeriksaan kelengkapan (maks. 3 HK)"),
          writtenNoticeAt: r.writtenNoticeAt ?? r.completedAt ?? null,
        },
      });
    }
  }

  const existingObjs = await prisma.objection.findMany({ include: { infoRequest: true } });
  for (const o of existingObjs) {
    if (!o.forwardingDueAt || !o.requestedInfoSummary) {
      await prisma.objection.update({
        where: { id: o.id },
        data: {
          forwardingDueAt: o.forwardingDueAt ?? addWorkingDays(o.createdAt, 1),
          forwardedToPpidAt: o.forwardedToPpidAt ?? addWorkingDays(o.createdAt, 1),
          requestedInfoSummary:
            o.requestedInfoSummary ??
            o.infoRequest?.requestedInfo ??
            "Permintaan rincian data wajib pajak hotel dan restoran (termasuk DIK Butir 1).",
          purposeSummary:
            o.purposeSummary ??
            o.infoRequest?.purpose ??
            "Analisis pasar rencana ekspansi usaha.",
        },
      });
    }
  }

  console.log("Seeding selesai! Semua data resmi PPID Bapenda Kutai Barat 2026 (Permendagri 2/2026) telah tersimpan.");
}

main()
  .catch((e) => {
    console.error("Gagal seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
