"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  ShieldAlert,
  FolderOpen,
  LockKeyhole,
  FileSpreadsheet,
  Settings,
  LogOut,
  Download,
  ExternalLink,
  AlertTriangle,
  Plus,
  Printer,
  CheckCircle2,
  HelpCircle,
  Trash2,
  Newspaper,
  Edit3,
} from "lucide-react";
import type { SessionPayload } from "@/lib/auth";
import {
  AGENCY_INFO,
  DISPUTE_STATUS_LABELS,
  FAQ_CATEGORIES,
  OBJECTION_STATUS_LABELS,
  REQUEST_STATUS_LABELS,
} from "@/lib/constants";
import AdminContentTab, {
  type ArticleAdminRow,
  type MediaAdminRow,
} from "./AdminContentTab";
import AdminSettingsTab, {
  type AnnualMetaConfig,
  type HolidayItem,
  type IntegrationStatus,
  type TeamUserRow,
} from "./AdminSettingsTab";

type AdminTab =
  | "overview"
  | "requests"
  | "objections"
  | "dip"
  | "dik"
  | "faq"
  | "content"
  | "annual"
  | "settings";

interface UnitItem {
  id: string;
  code: string;
  shortName: string;
  name: string;
}

interface OverviewPayload {
  kpi: {
    totalRequests: number;
    openRequests: number;
    urgentSlaCount: number;
    totalObjections: number;
    openObjections: number;
    totalDisputes: number;
    totalDocuments: number;
    totalDik: number;
    totalSurveys: number;
    ikmScore: number;
  };
  urgentRequests: {
    id: string;
    registrationNo: string;
    applicantName: string;
    status: string;
    dueDate: string;
    sla: { health: string; label: string };
  }[];
  dipReview: { lastReviewedAt: string; nextReviewDueAt: string; decreeNote: string } | null;
  recentLogs: {
    id: string;
    action: string;
    entity: string;
    entityId: string | null;
    createdAt: string;
    user: { name: string; role: string } | null;
  }[];
  units: UnitItem[];
}

interface AdminRequestRow {
  id: string;
  registrationNo: string;
  submissionChannel: string;
  applicantType: string;
  applicantName: string;
  identityType: string;
  identityNumberMasked: string;
  identityFilePath: string | null;
  powerOfAttorneyNo: string | null;
  isAcademicResearch: boolean;
  researchLetterPath: string | null;
  infoFormatHeld: string | null;
  completenessNote: string | null;
  forwardingDueAt: string | null;
  forwardedToPpidAt: string | null;
  writtenNoticeAt: string | null;
  email: string;
  phone: string;
  address: string;
  requestedInfo: string;
  purpose: string;
  obtainMethod: string;
  copyDelivery: string;
  needsAccessibility: boolean;
  accessibilityNote: string | null;
  status: string;
  assignedUnitId: string | null;
  assignedUnit: { shortName: string; name: string } | null;
  dueDate: string;
  extendedDueDate: string | null;
  extensionReason: string | null;
  rejectionReason: string | null;
  linkedDikDecreeNo: string | null;
  isPartiallyRedacted: boolean;
  responseSummary: string | null;
  responseFilePath: string | null;
  createdAt: string;
  sla: { health: string; label: string };
  forwardingSla: { health: string; label: string } | null;
}

interface AdminObjectionRow {
  id: string;
  objectionNo: string;
  relatedRegNo: string;
  applicantName: string;
  reasonCode: string;
  reasonLabel: string;
  requestedInfoSummary: string | null;
  purposeSummary: string | null;
  casePosition: string;
  status: string;
  dueDate: string;
  forwardingDueAt: string | null;
  forwardedToPpidAt: string | null;
  staffReviewNote: string | null;
  responseLetterNo: string | null;
  responseNote: string | null;
  applicantResponseNote: string | null;
  linkedDikDecreeNo: string | null;
  sla: { health: string; label: string };
  forwardingSla: { health: string; label: string } | null;
}

interface FaqAdminRow {
  id: string;
  category: string;
  question: string;
  answer: string;
  relatedUrl: string | null;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
}

interface DisputeRow {
  id: string;
  disputeRegNo: string;
  applicantName: string;
  summary: string;
  status: string;
  commissionName: string;
  hearingSchedule: string | null;
  decisionSummary: string | null;
  addedToDip: boolean;
}

interface DocAdminRow {
  id: string;
  dipNumber: string | null;
  title: string;
  category: string;
  sectionGroup: string;
  summary: string;
  ownerUnitText: string;
  responsibleRole: string;
  creationPeriod: string;
  availableFormat: string;
  retentionPeriod: string;
  year: number;
  externalUrl: string | null;
  isUrgentBanner: boolean;
  downloadCount: number;
  filePath: string | null;
}

interface DikAdminRow {
  id: string;
  itemNumber: number;
  decreeNumber: string;
  infoDescription: string;
  legalBasis: string;
  exclusionDuration: string;
  ownerUnitText: string;
  privateArchiveRef: string | null;
  accessLogs: {
    id: string;
    purpose: string;
    accessedAt: string;
    user: { name: string; role: string };
  }[];
}

interface AnnualReportData {
  generatedAt: string;
  agency: string;
  deadlineNote: string;
  ringkasan: Record<string, number>;
  laporanLengkap6Unsur: {
    unsur1Kebijakan: string;
    unsur2Pelaksanaan: {
      sdmCount: number;
      facilities: string;
      budgetAllocationRp: number;
      budgetRealizationRp: number;
    };
    unsur3RincianLayanan: {
      totalRequests: number;
      avgFulfillmentWorkingDays: number;
      rejectionReasons: { registrationNo: string; reason: string; dikDecree: string | null }[];
    };
    unsur4RincianSengketa: { totalObjections: number; totalDisputes: number };
    unsur5Kendala: { internal: string; external: string };
    unsur6Rekomendasi: string;
  };
  monev4AspekPermendagri?: {
    no: number;
    aspect: string;
    legalRef: string;
    indicator: string;
    status: string;
  }[];
}

const DEFAULT_ANNUAL_META: AnnualMetaConfig = {
  year: 2026,
  deadline: "31 Maret 2027",
  budgetAllocationRp: 85000000,
  budgetRealizationRp: 68500000,
  ppidStaffCount: 16,
  facilitiesSummary:
    "Desk Pelayanan Informasi Publik Lt. 1 Bapenda Kutai Barat, komputer publik, papan pengumuman DIP, loket prioritas lansia/disabilitas, dan Portal Web PPID 24 Jam.",
  internalChallenges:
    "Percepatan konsolidasi data open-data berkala antar-bidang teknis pendapatan daerah serta pemutakhiran SOP tematik.",
  externalChallenges:
    "Masih adanya permohonan masyarakat terkait data rinci wajib pajak perorangan yang termasuk informasi dikecualikan sesuai UU KUP & UU HKPD.",
  recommendations:
    "Optimalisasi publikasi dataset terbuka CSV/JSON secara proaktif setiap triwulan dan peningkatan sosialisasi layanan informasi inklusif.",
};

export default function AdminWorkspace({ session }: { session: SessionPayload }) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [overview, setOverview] = useState<OverviewPayload | null>(null);
  const [requests, setRequests] = useState<AdminRequestRow[]>([]);
  const [objections, setObjections] = useState<AdminObjectionRow[]>([]);
  const [disputes, setDisputes] = useState<DisputeRow[]>([]);
  const [docs, setDocs] = useState<DocAdminRow[]>([]);
  const [dikItems, setDikItems] = useState<DikAdminRow[]>([]);
  const [faqs, setFaqs] = useState<FaqAdminRow[]>([]);
  const [articles, setArticles] = useState<ArticleAdminRow[]>([]);
  const [mediaItems, setMediaItems] = useState<MediaAdminRow[]>([]);
  const [annualReport, setAnnualReport] = useState<AnnualReportData | null>(null);
  const [teamUsers, setTeamUsers] = useState<TeamUserRow[]>([]);
  const [holidays, setHolidays] = useState<HolidayItem[]>([]);
  const [annualMeta, setAnnualMeta] = useState<AnnualMetaConfig>(DEFAULT_ANNUAL_META);
  const [integrations, setIntegrations] = useState<IntegrationStatus>({
    supabaseStorageConfigured: false,
    resendEmailConfigured: false,
    webhookConfigured: false,
  });

  const [selectedReq, setSelectedReq] = useState<AdminRequestRow | null>(null);
  const [reqUpdate, setReqUpdate] = useState({
    status: "CEK_KELENGKAPAN",
    assignedUnitId: "",
    note: "",
    extendSevenDays: false,
    extensionReason: "",
    rejectionReason: "",
    linkedDikDecreeNo: "",
    isPartiallyRedacted: false,
    responseSummary: "",
    infoFormatHeld: "Softcopy (PDF/CSV)",
    completenessNote: "",
    markForwardedToPpid: false,
  });
  const [respFile, setRespFile] = useState<File | null>(null);

  // Input manual Desk Layanan Offline / Lisan Penyandang Disabilitas (SOP-01)
  const [showDeskForm, setShowDeskForm] = useState(false);
  const [deskForm, setDeskForm] = useState({
    submissionChannel: "DESK_TERTULIS",
    applicantType: "PERORANGAN",
    applicantName: "",
    identityType: "KTP",
    identityNumber: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",
    requestedInfo: "",
    purpose: "",
    obtainMethod: "Mendapat Salinan",
    copyDelivery: "Mengambil Langsung",
    needsAccessibility: false,
    accessibilityNote: "",
  });

  const [selectedObj, setSelectedObj] = useState<AdminObjectionRow | null>(null);
  const [objUpdate, setObjUpdate] = useState({
    status: "TELAAHAN_STAF",
    staffReviewNote: "",
    responseLetterNo: "",
    responseNote: "",
    applicantResponseNote: "",
    linkedDikDecreeNo: "",
    markForwardedToPpid: false,
  });

  const [newFaq, setNewFaq] = useState({
    category: "LAYANAN_PPID",
    question: "",
    answer: "",
    relatedUrl: "",
    sortOrder: 9,
  });

  const [newDoc, setNewDoc] = useState({
    dipNumber: "",
    title: "",
    category: "BERKALA",
    sectionGroup: "SUBSTANTIF_PAJAK",
    summary: "",
    ownerUnitText: "Bidang Perencanaan, Pengembangan & SI Pendapatan Daerah",
    bapendaUnitId: "",
    responsibleRole: "Kepala Bapenda",
    creationPeriod: "2026 — Sendawar",
    availableFormat: "Cetak & Digital (PDF)",
    retentionPeriod: "5 Tahun",
    year: 2026,
    isUrgentBanner: false,
  });
  const [newDocPdf, setNewDocPdf] = useState<File | null>(null);
  const [newDocOpen, setNewDocOpen] = useState<File | null>(null);

  const [editingDoc, setEditingDoc] = useState<DocAdminRow | null>(null);
  const [docEdit, setDocEdit] = useState({
    dipNumber: "",
    title: "",
    category: "BERKALA",
    sectionGroup: "SUBSTANTIF_PAJAK",
    summary: "",
    ownerUnitText: "",
    responsibleRole: "",
    creationPeriod: "",
    availableFormat: "",
    retentionPeriod: "",
    year: 2026,
    externalUrl: "",
    isUrgentBanner: false,
  });
  const [confirmDeleteDocId, setConfirmDeleteDocId] = useState<string | null>(null);

  const [dikPurpose, setDikPurpose] = useState<Record<string, string>>({});
  const [newDispute, setNewDispute] = useState({
    disputeRegNo: "",
    applicantName: "",
    summary: "",
    hearingSchedule: "",
  });
  const [editingDispute, setEditingDispute] = useState<DisputeRow | null>(null);
  const [disputeEdit, setDisputeEdit] = useState({
    status: "REGISTRASI_KI",
    hearingSchedule: "",
    decisionSummary: "",
    addedToDip: false,
  });

  const [notice, setNotice] = useState<{ tone: "success" | "danger"; text: string } | null>(
    null
  );

  const fetchAdminBundle = useCallback(async () => {
    const [
      ovRes,
      reqRes,
      objRes,
      dispRes,
      docRes,
      dikRes,
      faqRes,
      artRes,
      medRes,
      annRes,
      setRes,
    ] = await Promise.all([
      fetch("/api/admin/overview"),
      fetch("/api/admin/requests"),
      fetch("/api/admin/objections"),
      fetch("/api/admin/disputes"),
      fetch("/api/admin/documents"),
      fetch("/api/admin/dik"),
      fetch("/api/admin/faq"),
      fetch("/api/admin/articles"),
      fetch("/api/admin/media"),
      fetch("/api/admin/reports/annual"),
      fetch("/api/admin/settings"),
    ]);

    const settingsPayload = setRes.ok
      ? ((await setRes.json()) as {
          users?: TeamUserRow[];
          configs?: Record<string, unknown>;
          integrations?: IntegrationStatus;
        })
      : null;

    return {
      overview: ovRes.ok ? ((await ovRes.json()) as OverviewPayload) : null,
      requests: reqRes.ok
        ? (((await reqRes.json()).requests || []) as AdminRequestRow[])
        : null,
      objections: objRes.ok
        ? (((await objRes.json()).objections || []) as AdminObjectionRow[])
        : null,
      disputes: dispRes.ok
        ? (((await dispRes.json()).disputes || []) as DisputeRow[])
        : null,
      docs: docRes.ok
        ? (((await docRes.json()).documents || []) as DocAdminRow[])
        : null,
      dikItems: dikRes.ok
        ? (((await dikRes.json()).items || []) as DikAdminRow[])
        : null,
      faqs: faqRes.ok
        ? (((await faqRes.json()).faqs || []) as FaqAdminRow[])
        : null,
      articles: artRes.ok
        ? (((await artRes.json()).articles || []) as ArticleAdminRow[])
        : null,
      mediaItems: medRes.ok
        ? (((await medRes.json()).items || []) as MediaAdminRow[])
        : null,
      annualReport: annRes.ok
        ? ((await annRes.json()) as AnnualReportData)
        : null,
      teamUsers: settingsPayload?.users ?? null,
      holidays: Array.isArray(settingsPayload?.configs?.national_holidays)
        ? (settingsPayload.configs.national_holidays as HolidayItem[])
        : null,
      annualMeta:
        settingsPayload?.configs?.annual_report_meta &&
        typeof settingsPayload.configs.annual_report_meta === "object"
          ? {
              ...DEFAULT_ANNUAL_META,
              ...(settingsPayload.configs.annual_report_meta as Partial<AnnualMetaConfig>),
            }
          : null,
      integrations: settingsPayload?.integrations ?? null,
    };
  }, []);

  const loadAll = useCallback(async () => {
    const data = await fetchAdminBundle();
    if (data.overview) setOverview(data.overview);
    if (data.requests) setRequests(data.requests);
    if (data.objections) setObjections(data.objections);
    if (data.disputes) setDisputes(data.disputes);
    if (data.docs) setDocs(data.docs);
    if (data.dikItems) setDikItems(data.dikItems);
    if (data.faqs) setFaqs(data.faqs);
    if (data.articles) setArticles(data.articles);
    if (data.mediaItems) setMediaItems(data.mediaItems);
    if (data.annualReport) setAnnualReport(data.annualReport);
    if (data.teamUsers) setTeamUsers(data.teamUsers);
    if (data.holidays) setHolidays(data.holidays);
    if (data.annualMeta) setAnnualMeta(data.annualMeta);
    if (data.integrations) setIntegrations(data.integrations);
  }, [fetchAdminBundle]);

  function triggerExport(type: "requests" | "objections" | "disputes" | "dip") {
    const link = document.createElement("a");
    link.href = `/api/admin/exports/${type}`;
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  useEffect(() => {
    let active = true;
    fetchAdminBundle()
      .then((data) => {
        if (!active) return;
        if (data.overview) setOverview(data.overview);
        if (data.requests) setRequests(data.requests);
        if (data.objections) setObjections(data.objections);
        if (data.disputes) setDisputes(data.disputes);
        if (data.docs) setDocs(data.docs);
        if (data.dikItems) setDikItems(data.dikItems);
        if (data.faqs) setFaqs(data.faqs);
        if (data.articles) setArticles(data.articles);
        if (data.mediaItems) setMediaItems(data.mediaItems);
        if (data.annualReport) setAnnualReport(data.annualReport);
        if (data.teamUsers) setTeamUsers(data.teamUsers);
        if (data.holidays) setHolidays(data.holidays);
        if (data.annualMeta) setAnnualMeta(data.annualMeta);
        if (data.integrations) setIntegrations(data.integrations);
      })
      .catch(() => {
        // ignore transient load error
      });
    return () => {
      active = false;
    };
  }, [fetchAdminBundle]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function openRequestEditor(r: AdminRequestRow) {
    setSelectedReq(r);
    setReqUpdate({
      status: r.status,
      assignedUnitId: r.assignedUnitId || "",
      note: "",
      extendSevenDays: false,
      extensionReason: r.extensionReason || "",
      rejectionReason: r.rejectionReason || "",
      linkedDikDecreeNo: r.linkedDikDecreeNo || AGENCY_INFO.decrees.dikDecreeNo,
      isPartiallyRedacted: r.isPartiallyRedacted,
      responseSummary: r.responseSummary || "",
      infoFormatHeld: r.infoFormatHeld || "Softcopy (PDF/CSV)",
      completenessNote: r.completenessNote || "",
      markForwardedToPpid: Boolean(r.forwardedToPpidAt),
    });
    setRespFile(null);
  }

  async function saveRequestUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedReq) return;
    setNotice(null);

    const fd = new FormData();
    fd.append("status", reqUpdate.status);
    fd.append("assignedUnitId", reqUpdate.assignedUnitId);
    fd.append("note", reqUpdate.note);
    fd.append("extendSevenDays", String(reqUpdate.extendSevenDays));
    fd.append("extensionReason", reqUpdate.extensionReason);
    fd.append("rejectionReason", reqUpdate.rejectionReason);
    fd.append(
      "linkedDikDecreeNo",
      reqUpdate.status === "DITOLAK" ? reqUpdate.linkedDikDecreeNo : ""
    );
    fd.append("isPartiallyRedacted", String(reqUpdate.isPartiallyRedacted));
    fd.append("responseSummary", reqUpdate.responseSummary);
    fd.append("infoFormatHeld", reqUpdate.infoFormatHeld);
    fd.append("completenessNote", reqUpdate.completenessNote);
    fd.append("markForwardedToPpid", String(reqUpdate.markForwardedToPpid));
    if (respFile) fd.append("responseFile", respFile);

    const res = await fetch(`/api/admin/requests/${selectedReq.id}`, {
      method: "PATCH",
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal memperbarui tiket." });
    } else {
      setNotice({
        tone: "success",
        text: `Tiket ${selectedReq.registrationNo} berhasil diperbarui ke status ${reqUpdate.status}.`,
      });
      setSelectedReq(null);
      await loadAll();
    }
  }

  async function saveObjectionUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedObj) return;
    setNotice(null);
    const res = await fetch(`/api/admin/objections/${selectedObj.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(objUpdate),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal memperbarui keberatan." });
    } else {
      setNotice({
        tone: "success",
        text: `Keberatan ${selectedObj.objectionNo} berhasil diperbarui.`,
      });
      setSelectedObj(null);
      await loadAll();
    }
  }

  async function handleCreateFaq(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);
    const res = await fetch("/api/admin/faq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newFaq),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal menambah Pertanyaan Umum (FAQ)." });
    } else {
      setNotice({
        tone: "success",
        text: "Pertanyaan Umum (FAQ) baru berhasil dipublikasikan di halaman /layanan/faq.",
      });
      setNewFaq({
        category: "LAYANAN_PPID",
        question: "",
        answer: "",
        relatedUrl: "",
        sortOrder: faqs.length + 2,
      });
      await loadAll();
    }
  }

  async function handleDeleteFaq(id: string) {
    setNotice(null);
    const res = await fetch(`/api/admin/faq?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setNotice({ tone: "danger", text: data.error || "Gagal menghapus FAQ." });
    } else {
      setNotice({ tone: "success", text: "Item Pertanyaan Umum (FAQ) berhasil dihapus." });
      await loadAll();
    }
  }

  async function handleCreateDoc(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);
    const fd = new FormData();
    Object.entries(newDoc).forEach(([k, v]) => fd.append(k, String(v)));
    if (newDocPdf) fd.append("file", newDocPdf);
    if (newDocOpen) fd.append("openDataFile", newDocOpen);

    const res = await fetch("/api/admin/documents", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal menambah dokumen DIP." });
    } else {
      setNotice({ tone: "success", text: `Dokumen DIP "${data.document.title}" berhasil dipublikasikan.` });
      setNewDoc((prev) => ({ ...prev, dipNumber: "", title: "", summary: "" }));
      setNewDocPdf(null);
      setNewDocOpen(null);
      await loadAll();
    }
  }

  async function handleLogDikAccess(dikId: string) {
    const purpose = (dikPurpose[dikId] || "").trim();
    if (purpose.length < 8) {
      setNotice({
        tone: "danger",
        text: "Tuliskan alasan/keperluan akses internal minimal 8 karakter (SOP-07).",
      });
      return;
    }
    const res = await fetch("/api/admin/dik", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ excludedInfoId: dikId, purpose }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal mencatat log akses DIK." });
    } else {
      setNotice({ tone: "success", text: "Riwayat akses internal DIK berhasil dicatat pada Log Akses DIK (SOP-07)." });
      setDikPurpose((p) => ({ ...p, [dikId]: "" }));
      await loadAll();
    }
  }

  async function handleCreateDispute(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/disputes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newDispute),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal mencatat sengketa." });
    } else {
      setNotice({ tone: "success", text: "Perkara sengketa dicatat pada Buku Register Sengketa (SOP-03)." });
      setNewDispute({ disputeRegNo: "", applicantName: "", summary: "", hearingSchedule: "" });
      await loadAll();
    }
  }

  async function handleCreateDeskRequest(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);
    const res = await fetch("/api/admin/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...deskForm,
        isRepresented: false,
        isAcademicResearch: false,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal mencatat permohonan desk offline." });
      return;
    }
    setNotice({
      tone: "success",
      text: `Permohonan Desk Layanan ${data.request.registrationNo} (${data.request.applicantName}) berhasil dicatat ke buku register.`,
    });
    setShowDeskForm(false);
    setDeskForm({
      submissionChannel: "DESK_TERTULIS",
      applicantType: "PERORANGAN",
      applicantName: "",
      identityType: "KTP",
      identityNumber: "",
      email: "",
      phone: "",
      address: "",
      occupation: "",
      requestedInfo: "",
      purpose: "",
      obtainMethod: "Mendapat Salinan",
      copyDelivery: "Mengambil Langsung",
      needsAccessibility: false,
      accessibilityNote: "",
    });
    await loadAll();
  }

  function openDisputeEditor(d: DisputeRow) {
    setEditingDispute(d);
    setDisputeEdit({
      status: d.status,
      hearingSchedule: d.hearingSchedule || "",
      decisionSummary: d.decisionSummary || "",
      addedToDip: d.addedToDip,
    });
  }

  async function handleUpdateDispute(e: React.FormEvent) {
    e.preventDefault();
    if (!editingDispute) return;
    setNotice(null);
    const res = await fetch(`/api/admin/disputes/${editingDispute.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(disputeEdit),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal memperbarui status sengketa." });
      return;
    }
    setNotice({
      tone: "success",
      text: `Perkara sengketa ${editingDispute.disputeRegNo} berhasil diperbarui.`,
    });
    setEditingDispute(null);
    await loadAll();
  }

  function openDocEditor(d: DocAdminRow) {
    setEditingDoc(d);
    setDocEdit({
      dipNumber: d.dipNumber || "",
      title: d.title,
      category: d.category,
      sectionGroup: d.sectionGroup,
      summary: d.summary,
      ownerUnitText: d.ownerUnitText,
      responsibleRole: d.responsibleRole,
      creationPeriod: d.creationPeriod,
      availableFormat: d.availableFormat,
      retentionPeriod: d.retentionPeriod,
      year: d.year,
      externalUrl: d.externalUrl || "",
      isUrgentBanner: d.isUrgentBanner,
    });
  }

  async function handleUpdateDoc(e: React.FormEvent) {
    e.preventDefault();
    if (!editingDoc) return;
    setNotice(null);
    const res = await fetch(`/api/admin/documents/${editingDoc.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...docEdit,
        dipNumber: docEdit.dipNumber || null,
        externalUrl: docEdit.externalUrl || null,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ tone: "danger", text: data.error || "Gagal memperbarui metadata dokumen DIP." });
      return;
    }
    setNotice({
      tone: "success",
      text: `Dokumen DIP "${data.document.title}" berhasil dimutakhirkan.`,
    });
    setEditingDoc(null);
    await loadAll();
  }

  async function handleDeleteDoc(d: DocAdminRow) {
    setNotice(null);
    const res = await fetch(`/api/admin/documents/${d.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setNotice({ tone: "danger", text: data.error || "Gagal menghapus dokumen DIP." });
      return;
    }
    setConfirmDeleteDocId(null);
    if (editingDoc?.id === d.id) setEditingDoc(null);
    setNotice({ tone: "success", text: `Dokumen DIP "${d.title}" berhasil dihapus dari katalog.` });
    await loadAll();
  }

  async function markDipReviewedToday() {
    const today = new Date().toISOString().slice(0, 10);
    const next6 = new Date();
    next6.setMonth(next6.getMonth() + 6);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: "dip_last_reviewed",
        value: {
          lastReviewedAt: today,
          nextReviewDueAt: next6.toISOString().slice(0, 10),
          decreeNote: `Dimutakhirkan oleh ${session.name} pada ${today} (SOP-04)`,
        },
      }),
    });
    if (res.ok) {
      setNotice({ tone: "success", text: "Jadwal pemutakhiran DIP 6 bulanan berhasil diperbarui." });
      await loadAll();
    }
  }

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className="admin-sidebar no-print">
        <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", paddingBottom: "0.9rem", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
          <img
            src="/images/logo-kubar.png"
            alt="Logo Kutai Barat"
            style={{ width: 38, height: 42, objectFit: "contain" }}
          />
          <div>
            <div style={{ fontWeight: 800, color: "#fff", fontSize: "0.92rem" }}>
              Admin PPID Bapenda
            </div>
            <div style={{ fontSize: "0.72rem", color: "#f3dc9a" }}>
              Kutai Barat • SK 494/2026
            </div>
          </div>
        </div>

        <div style={{ fontSize: "0.78rem", background: "rgba(255,255,255,0.07)", padding: "0.65rem 0.75rem", borderRadius: "var(--radius-sm)" }}>
          <div style={{ fontWeight: 700, color: "#fff" }}>{session.name}</div>
          <div style={{ color: "#b7d7c5", fontSize: "0.72rem" }}>
            {session.ppidTeamGroup || session.role}
          </div>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: "0.25rem", flex: 1 }}>
          {[
            { id: "overview", label: "Ringkasan & SLA", icon: LayoutDashboard },
            { id: "requests", label: `Permohonan (SOP-01) [${requests.length}]`, icon: FileText },
            { id: "objections", label: `Keberatan & Sengketa [${objections.length}]`, icon: ShieldAlert },
            { id: "dip", label: `Manajemen DIP (SOP-04/05)`, icon: FolderOpen },
            { id: "dik", label: `7 DIK & Log Akses (SOP-07)`, icon: LockKeyhole },
            { id: "faq", label: `Pertanyaan Umum (FAQ) [${faqs.length}]`, icon: HelpCircle },
            { id: "content", label: `Berita & Lensa [${articles.length}/${mediaItems.length}]`, icon: Newspaper },
            { id: "annual", label: "Laporan Tahunan & Monev", icon: FileSpreadsheet },
            { id: "settings", label: "Tim PPID & Pengaturan", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-btn ${tab === item.id ? "active" : ""}`}
                onClick={() => setTab(item.id as AdminTab)}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "0.85rem" }}>
          <Link href="/" className="admin-nav-btn">
            <ExternalLink size={16} /> Lihat Portal Publik
          </Link>
          <button type="button" className="admin-nav-btn" onClick={handleLogout} style={{ color: "#fda4af" }}>
            <LogOut size={16} /> Keluar Sesi
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {notice && (
          <div
            className={`alert ${notice.tone === "success" ? "alert-success" : "alert-danger"} no-print`}
            style={{ marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              style={{ border: "none", background: "none", cursor: "pointer", fontWeight: 700 }}
            >
              ×
            </button>
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && overview && (
          <div>
            <div className="section-header" style={{ marginBottom: "1.25rem" }}>
              <div>
                <h1 style={{ fontSize: "1.55rem" }}>Ringkasan Operasional PPID Bapenda</h1>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-600)" }}>
                  Pemantauan SLA Permendagri No. 2/2026 (Teruskan 3 HK / 1 HK, Jawaban 10+7 HK, Keberatan 30 HK) &amp; Ekspor Register.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => triggerExport("requests")}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={14} /> Register Permintaan (17 Unsur Pasal 14)
                </button>
                <button
                  type="button"
                  onClick={() => triggerExport("objections")}
                  className="btn btn-outline btn-sm"
                >
                  <Download size={14} /> Register Keberatan (10 Unsur Pasal 28)
                </button>
                <button
                  type="button"
                  onClick={() => triggerExport("dip")}
                  className="btn btn-outline btn-sm"
                >
                  <Download size={14} /> Tabel DIP (7 Kolom)
                </button>
              </div>
            </div>

            <div className="grid-4" style={{ marginBottom: "1.5rem" }}>
              <div className="card">
                <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--ink-500)" }}>PERMOHONAN AKTIF / TOTAL</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--brand-800)" }}>
                  {overview.kpi.openRequests} / {overview.kpi.totalRequests}
                </div>
                <div style={{ fontSize: "0.78rem", color: overview.kpi.urgentSlaCount > 0 ? "var(--danger-700)" : "var(--success-700)" }}>
                  {overview.kpi.urgentSlaCount} tiket mendekati/lewat SLA
                </div>
              </div>

              <div className="card">
                <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--ink-500)" }}>KEBERATAN / SENGKETA KI</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--gold-700)" }}>
                  {overview.kpi.totalObjections} / {overview.kpi.totalDisputes}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--ink-600)" }}>
                  {overview.kpi.openObjections} keberatan dalam proses (Teruskan 1 HK / Tanggapan 30 HK)
                </div>
              </div>

              <div className="card">
                <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--ink-500)" }}>DOKUMEN DIP &amp; DIK FINAL</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800 }}>
                  {overview.kpi.totalDocuments} / {overview.kpi.totalDik}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--ink-600)" }}>
                  7 DIK Penetapan No. 643/2026 • {faqs.length} FAQ aktif
                </div>
              </div>

              <div className="card">
                <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--ink-500)" }}>INDEKS KEPUASAN (IKM/SKM)</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--brand-700)" }}>
                  {overview.kpi.ikmScore}
                </div>
                <div style={{ fontSize: "0.78rem", color: "var(--ink-600)" }}>
                  {overview.kpi.totalSurveys} responden SKM (Pasal 71 ayat 1d)
                </div>
              </div>
            </div>

            {/* Pengingat Kepatuhan 10 SOP & Permendagri 2/2026 */}
            <div className="grid-2" style={{ marginBottom: "1.5rem" }}>
              <div className="card">
                <h2 style={{ fontSize: "1.02rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <AlertTriangle size={18} color="var(--warning-700)" /> Peringatan Kepatuhan Jadwal (Permendagri 2/2026 &amp; SOP)
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", fontSize: "0.85rem" }}>
                  <div className="alert alert-warning">
                    <strong>SOP-04 Pemutakhiran DIP (6 Bulan Sekali):</strong>{" "}
                    Terakhir dimutakhirkan: <strong>{overview.dipReview?.lastReviewedAt || "2026-05-18"}</strong> •
                    Jadwal berikutnya: <strong>{overview.dipReview?.nextReviewDueAt || "2026-11-18"}</strong>.
                    <div style={{ marginTop: "0.45rem" }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={markDipReviewedToday}>
                        <CheckCircle2 size={14} /> Tandai DIP Dimutakhirkan Hari Ini
                      </button>
                    </div>
                  </div>
                  <div className="alert alert-info">
                    <strong>SOP-10 &amp; BAB VII Permendagri 2/2026 — Laporan Tahunan &amp; Monev 4 Aspek:</strong>{" "}
                    Wajib disampaikan ke PPID Pemda (Diskominfo) &amp; KI Prov. Kaltim paling lambat{" "}
                    <strong>31 Maret</strong> tahun berikutnya (Ringkasan, Laporan 6 Unsur, &amp; Evaluasi 4 Aspek).
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 style={{ fontSize: "1.02rem", marginBottom: "0.75rem" }}>
                  Audit Log Aktivitas Terbaru
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.8rem" }}>
                  {overview.recentLogs.slice(0, 7).map((lg) => (
                    <div
                      key={lg.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "0.5rem",
                        paddingBottom: "0.45rem",
                        borderBottom: "1px solid var(--border-light)",
                      }}
                    >
                      <div>
                        <strong>{lg.action}</strong> ({lg.entity})
                        <div style={{ color: "var(--ink-500)", fontSize: "0.74rem" }}>
                          {lg.user?.name || "Sistem"}
                        </div>
                      </div>
                      <span style={{ color: "var(--ink-500)", whiteSpace: "nowrap" }}>
                        {new Date(lg.createdAt).toLocaleDateString("id-ID")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PERMOHONAN INFORMASI (SOP-01 & Permendagri 2/2026) */}
        {tab === "requests" && (
          <div>
            <div className="section-header" style={{ marginBottom: "1.25rem" }}>
              <div>
                <h1 style={{ fontSize: "1.5rem" }}>Meja Kerja Permohonan Informasi (SOP-01 &amp; Permendagri 2/2026)</h1>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
                  Penerusan ke PPID Pemda maks. 3 HK (Pasal 9 ayat 2), verifikasi kelengkapan 3 HK, disposisi 5 Bidang,
                  perpanjangan 1x +7 HK, dan jawaban tertulis 10 HK.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => setShowDeskForm((v) => !v)}
                  className="btn btn-primary btn-sm"
                >
                  <Plus size={14} /> {showDeskForm ? "Tutup Form Desk" : "Catat Permohonan Desk Offline"}
                </button>
                <button
                  type="button"
                  onClick={() => triggerExport("requests")}
                  className="btn btn-outline btn-sm"
                >
                  <Download size={14} /> Ekspor Register Permintaan (17 Unsur Pasal 14 CSV)
                </button>
              </div>
            </div>

            {showDeskForm && (
              <form
                onSubmit={handleCreateDeskRequest}
                className="card"
                style={{ marginBottom: "1.5rem", borderColor: "var(--brand-700)" }}
              >
                <h2 style={{ fontSize: "1.05rem", marginBottom: "0.85rem" }}>
                  Pencatatan Permohonan Langsung / Desk Offline &amp; Lisan Disabilitas (SOP-01)
                </h2>
                <div className="form-grid" style={{ marginBottom: "1rem" }}>
                  <div className="form-field">
                    <label className="form-label">Kanal Pencatatan *</label>
                    <select
                      className="form-select"
                      value={deskForm.submissionChannel}
                      onChange={(e) =>
                        setDeskForm({
                          ...deskForm,
                          submissionChannel: e.target.value,
                          needsAccessibility:
                            e.target.value === "DESK_LISAN_DISABILITAS"
                              ? true
                              : deskForm.needsAccessibility,
                        })
                      }
                    >
                      <option value="DESK_TERTULIS">Desk Layanan Langsung (Formulir Kertas)</option>
                      <option value="DESK_LISAN_DISABILITAS">Desk Lisan / Pendampingan Penyandang Disabilitas</option>
                      <option value="EMAIL">Surat Elektronik / Pos Dinas</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Kategori Pemohon *</label>
                    <select
                      className="form-select"
                      value={deskForm.applicantType}
                      onChange={(e) => setDeskForm({ ...deskForm, applicantType: e.target.value })}
                    >
                      <option value="PERORANGAN">Perorangan</option>
                      <option value="KELOMPOK">Kelompok Masyarakat</option>
                      <option value="BADAN_HUKUM">Badan Hukum</option>
                      <option value="LSM_ORMAS">LSM / Ormas</option>
                      <option value="BADAN_PUBLIK">Badan Publik</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Nama Lengkap Pemohon *</label>
                    <input
                      required
                      minLength={3}
                      className="form-input"
                      value={deskForm.applicantName}
                      onChange={(e) => setDeskForm({ ...deskForm, applicantName: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Jenis &amp; Nomor Identitas (NIK / Akta) *</label>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <select
                        className="form-select"
                        style={{ width: 120 }}
                        value={deskForm.identityType}
                        onChange={(e) => setDeskForm({ ...deskForm, identityType: e.target.value })}
                      >
                        <option value="KTP">KTP</option>
                        <option value="SUKET">SUKET</option>
                        <option value="AKTA_BADAN_HUKUM">Akta BH</option>
                      </select>
                      <input
                        required
                        minLength={8}
                        className="form-input"
                        placeholder="Nomor NIK 16 digit / Akta"
                        value={deskForm.identityNumber}
                        onChange={(e) => setDeskForm({ ...deskForm, identityNumber: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Email Pemohon (atau email desk untuk arsip) *</label>
                    <input
                      type="email"
                      required
                      className="form-input"
                      placeholder="pemohon@contoh.id"
                      value={deskForm.email}
                      onChange={(e) => setDeskForm({ ...deskForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Nomor Telepon / WhatsApp *</label>
                    <input
                      required
                      minLength={9}
                      className="form-input"
                      placeholder="0812xxxxxxxx"
                      value={deskForm.phone}
                      onChange={(e) => setDeskForm({ ...deskForm, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Alamat Lengkap (min. 10 karakter) *</label>
                    <input
                      required
                      minLength={10}
                      className="form-input"
                      value={deskForm.address}
                      onChange={(e) => setDeskForm({ ...deskForm, address: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Pekerjaan</label>
                    <input
                      className="form-input"
                      value={deskForm.occupation}
                      onChange={(e) => setDeskForm({ ...deskForm, occupation: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Rincian Informasi yang Dimohon (min. 15 karakter) *</label>
                    <textarea
                      required
                      minLength={15}
                      rows={2}
                      className="form-textarea"
                      value={deskForm.requestedInfo}
                      onChange={(e) => setDeskForm({ ...deskForm, requestedInfo: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Tujuan Penggunaan Informasi (min. 10 karakter) *</label>
                    <input
                      required
                      minLength={10}
                      className="form-input"
                      value={deskForm.purpose}
                      onChange={(e) => setDeskForm({ ...deskForm, purpose: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Cara Memperoleh Informasi</label>
                    <select
                      className="form-select"
                      value={deskForm.obtainMethod}
                      onChange={(e) => setDeskForm({ ...deskForm, obtainMethod: e.target.value })}
                    >
                      <option value="Mendapat Salinan">Mendapat Salinan</option>
                      <option value="Melihat">Melihat</option>
                      <option value="Membaca">Membaca</option>
                      <option value="Mendengarkan">Mendengarkan</option>
                      <option value="Mencatat">Mencatat</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Cara Mendapatkan Salinan</label>
                    <select
                      className="form-select"
                      value={deskForm.copyDelivery}
                      onChange={(e) => setDeskForm({ ...deskForm, copyDelivery: e.target.value })}
                    >
                      <option value="Mengambil Langsung">Mengambil Langsung di Desk</option>
                      <option value="Email">Email</option>
                      <option value="Unduh Portal">Unduh Portal</option>
                      <option value="Pos">Pos</option>
                      <option value="Kurir">Kurir</option>
                    </select>
                  </div>
                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.85rem" }}>
                      <input
                        type="checkbox"
                        checked={deskForm.needsAccessibility}
                        onChange={(e) =>
                          setDeskForm({ ...deskForm, needsAccessibility: e.target.checked })
                        }
                      />
                      Pemohon membutuhkan layanan aksesibilitas / pendampingan disabilitas (BISINDO / huruf besar / pembacaan lisan)
                    </label>
                  </div>
                  {deskForm.needsAccessibility && (
                    <div className="form-field full">
                      <label className="form-label">Catatan Kebutuhan Aksesibilitas</label>
                      <input
                        className="form-input"
                        placeholder="Contoh: Dibacakan petugas desk / pendampingan BISINDO"
                        value={deskForm.accessibilityNote}
                        onChange={(e) =>
                          setDeskForm({ ...deskForm, accessibilityNote: e.target.value })
                        }
                      />
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Plus size={14} /> Simpan &amp; Terbitkan Nomor Registrasi Desk
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setShowDeskForm(false)}
                  >
                    Batal
                  </button>
                </div>
              </form>
            )}

            {selectedReq && (
              <form onSubmit={saveRequestUpdate} className="card" style={{ marginBottom: "1.5rem", borderColor: "var(--brand-700)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <div>
                    <h2 style={{ fontSize: "1.12rem" }}>
                      Proses Tiket: {selectedReq.registrationNo} ({selectedReq.applicantName})
                    </h2>
                    <div style={{ fontSize: "0.8rem", color: "var(--ink-600)", display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
                      <span>
                        Identitas (UU PDP): {selectedReq.identityType} {selectedReq.identityNumberMasked}
                      </span>
                      <span>•</span>
                      {selectedReq.identityFilePath ? (
                        <a
                          href={`/api/private-files/${selectedReq.identityFilePath}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: "var(--brand-700)", fontWeight: 700, textDecoration: "underline" }}
                        >
                          Lihat Lampiran Identitas Privat
                        </a>
                      ) : (
                        <span>Identitas Daring (NIK/No. Akta — Pasal 9 ayat 4c–6b)</span>
                      )}
                      {selectedReq.powerOfAttorneyNo && (
                        <>
                          <span>•</span>
                          <span>No. Surat Kuasa: <strong>{selectedReq.powerOfAttorneyNo}</strong></span>
                        </>
                      )}
                      {selectedReq.isAcademicResearch && (
                        <>
                          <span>•</span>
                          <span className="badge badge-info">Karya Tulis Ilmiah / Penelitian (Pasal 9 ayat 7)</span>
                          {selectedReq.researchLetterPath && (
                            <a
                              href={`/api/private-files/${selectedReq.researchLetterPath}`}
                              target="_blank"
                              rel="noreferrer"
                              style={{ color: "var(--brand-700)", fontWeight: 700, textDecoration: "underline" }}
                            >
                              Lihat Surat Pengantar/Izin Penelitian
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedReq(null)}>
                    Tutup Panel
                  </button>
                </div>

                <div className="alert alert-info" style={{ marginBottom: "1rem" }}>
                  <strong>Rincian Dimohon:</strong> {selectedReq.requestedInfo}
                  <br />
                  <strong>Tujuan:</strong> {selectedReq.purpose}
                  {selectedReq.forwardingDueAt && (
                    <>
                      <br />
                      <strong>Batas Penerusan ke PPID Pemda (Pasal 9 ayat 2 — 3 HK):</strong>{" "}
                      {new Date(selectedReq.forwardingDueAt).toLocaleDateString("id-ID")} —{" "}
                      {selectedReq.forwardedToPpidAt
                        ? `Sudah diteruskan (${new Date(selectedReq.forwardedToPpidAt).toLocaleDateString("id-ID")})`
                        : selectedReq.forwardingSla?.label || "Menunggu penerusan"}
                    </>
                  )}
                  {selectedReq.needsAccessibility && (
                    <>
                      <br />
                      <strong>Kebutuhan Disabilitas:</strong> {selectedReq.accessibilityNote || "Membutuhkan layanan aksesibel"}
                    </>
                  )}
                </div>

                <div className="form-grid" style={{ marginBottom: "1rem" }}>
                  <div className="form-field">
                    <label className="form-label">Status Penanganan (SOP-01)</label>
                    <select
                      className="form-select"
                      value={reqUpdate.status}
                      onChange={(e) => setReqUpdate({ ...reqUpdate, status: e.target.value })}
                    >
                      {Object.entries(REQUEST_STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Disposisi ke Bidang Penguasai Data (Perbup 31/2021)</label>
                    <select
                      className="form-select"
                      value={reqUpdate.assignedUnitId}
                      onChange={(e) => setReqUpdate({ ...reqUpdate, assignedUnitId: e.target.value })}
                    >
                      <option value="">-- Sekretariat PPID --</option>
                      {overview?.units.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Bentuk Informasi yang Dikuasai (Pasal 14 huruf k)</label>
                    <select
                      className="form-select"
                      value={reqUpdate.infoFormatHeld}
                      onChange={(e) => setReqUpdate({ ...reqUpdate, infoFormatHeld: e.target.value })}
                    >
                      <option value="Softcopy (PDF/CSV)">Softcopy (PDF/CSV/Open Data)</option>
                      <option value="Hardcopy (Cetak)">Hardcopy (Cetak)</option>
                      <option value="Hardcopy & Softcopy">Hardcopy &amp; Softcopy</option>
                      <option value="Tidak Dikuasai Bapenda">Tidak Dikuasai Bapenda</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Keterangan Kelengkapan / Catatan Register (Pasal 14 huruf q)</label>
                    <input
                      className="form-input"
                      placeholder="Contoh: Lengkap; telah terverifikasi & dikoordinasikan ke PPID Pemda"
                      value={reqUpdate.completenessNote}
                      onChange={(e) => setReqUpdate({ ...reqUpdate, completenessNote: e.target.value })}
                    />
                  </div>

                  <div className="form-field full">
                    <label className="form-label">Catatan Progres Linimasa (Tampil di Cek Status) *</label>
                    <textarea
                      required
                      rows={2}
                      className="form-textarea"
                      placeholder="Contoh: Berkas lengkap, didisposisikan ke Bidang PPSI untuk penyiapan data agregat PAD..."
                      value={reqUpdate.note}
                      onChange={(e) => setReqUpdate({ ...reqUpdate, note: e.target.value })}
                    />
                  </div>

                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.86rem" }}>
                      <input
                        type="checkbox"
                        checked={reqUpdate.markForwardedToPpid}
                        disabled={Boolean(selectedReq.forwardedToPpidAt)}
                        onChange={(e) => setReqUpdate({ ...reqUpdate, markForwardedToPpid: e.target.checked })}
                      />
                      Tandai Sudah Diteruskan / Dikoordinasikan ke PPID Pemda (Pasal 9 ayat 2 Permendagri 2/2026 — SLA 3 HK)
                      {selectedReq.forwardedToPpidAt ? " [Tercatat]" : ""}
                    </label>
                  </div>

                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.86rem" }}>
                      <input
                        type="checkbox"
                        checked={reqUpdate.extendSevenDays}
                        disabled={Boolean(selectedReq.extendedDueDate)}
                        onChange={(e) => setReqUpdate({ ...reqUpdate, extendSevenDays: e.target.checked })}
                      />
                      Aktifkan Perpanjangan Waktu Tertulis +7 Hari Kerja (Pasal 18 ayat 7 Permendagri 2/2026 &amp; Pasal 36 PerKI 1/2021 — maks. 1 kali)
                      {selectedReq.extendedDueDate ? " [Sudah Pernah Diperpanjang]" : ""}
                    </label>
                  </div>

                  {reqUpdate.extendSevenDays && (
                    <div className="form-field full">
                      <label className="form-label">Alasan Tertulis Perpanjangan +7 HK *</label>
                      <input
                        className="form-input"
                        required
                        value={reqUpdate.extensionReason}
                        onChange={(e) => setReqUpdate({ ...reqUpdate, extensionReason: e.target.value })}
                      />
                    </div>
                  )}

                  {reqUpdate.status === "DITOLAK" && (
                    <>
                      <div className="form-field">
                        <label className="form-label">Nomor SK Penetapan DIK (jika karena DIK)</label>
                        <input
                          className="form-input"
                          value={reqUpdate.linkedDikDecreeNo}
                          onChange={(e) => setReqUpdate({ ...reqUpdate, linkedDikDecreeNo: e.target.value })}
                        />
                      </div>
                      <div className="form-field">
                        <label className="form-label">Alasan Penolakan Tertulis (Wajib Pasal 34) *</label>
                        <input
                          className="form-input"
                          required
                          value={reqUpdate.rejectionReason}
                          onChange={(e) => setReqUpdate({ ...reqUpdate, rejectionReason: e.target.value })}
                        />
                      </div>
                    </>
                  )}

                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.86rem" }}>
                      <input
                        type="checkbox"
                        checked={reqUpdate.isPartiallyRedacted}
                        onChange={(e) => setReqUpdate({ ...reqUpdate, isPartiallyRedacted: e.target.checked })}
                      />
                      Tandai dokumen memuat penghitaman/pengaburan sebagian informasi dikecualikan (Pasal 50 ayat 3 PerKI 1/2021)
                    </label>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Ringkasan Pemberitahuan Tertulis (Lampiran VII)</label>
                    <textarea
                      rows={2}
                      className="form-textarea"
                      value={reqUpdate.responseSummary}
                      onChange={(e) => setReqUpdate({ ...reqUpdate, responseSummary: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Unggah Berkas Jawaban Resmi (PDF/CSV/JSON)</label>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.png,.csv,.json"
                      className="form-input"
                      onChange={(e) => setRespFile(e.target.files?.[0] || null)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Simpan Pembaruan &amp; Catat Audit Log
                </button>
              </form>
            )}

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>No. Registrasi &amp; Tgl</th>
                    <th>Pemohon (NIK Masked)</th>
                    <th>Rincian Informasi</th>
                    <th>Bidang &amp; Status</th>
                    <th>SLA (10+7 HK / Teruskan 3 HK)</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((r) => (
                    <tr key={r.id}>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <div style={{ fontWeight: 700 }}>{r.registrationNo}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--ink-500)" }}>
                          {new Date(r.createdAt).toLocaleDateString("id-ID")}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{r.applicantName}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--ink-500)" }}>
                          {r.identityNumberMasked}
                          {r.needsAccessibility ? " • Disabilitas" : ""}
                          {r.isAcademicResearch ? " • Riset/Ilmiah" : ""}
                        </div>
                      </td>
                      <td style={{ fontSize: "0.82rem", maxWidth: 260 }}>
                        {r.requestedInfo.slice(0, 110)}
                        {r.requestedInfo.length > 110 ? "..." : ""}
                      </td>
                      <td>
                        <span className={`badge badge-${REQUEST_STATUS_LABELS[r.status]?.tone || "info"}`}>
                          {REQUEST_STATUS_LABELS[r.status]?.label || r.status}
                        </span>
                        <div style={{ fontSize: "0.75rem", color: "var(--ink-500)", marginTop: "0.25rem" }}>
                          {r.assignedUnit?.shortName || "Sekretariat"}
                        </div>
                      </td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <span
                          className={`badge ${
                            r.sla.health === "OVERDUE"
                              ? "badge-danger"
                              : r.sla.health === "WARNING"
                                ? "badge-warning"
                                : r.sla.health === "COMPLETED"
                                  ? "badge-success"
                                  : "badge-neutral"
                          }`}
                        >
                          {r.sla.label}
                        </span>
                        {r.forwardingSla && (
                          <div style={{ fontSize: "0.72rem", color: "var(--ink-500)", marginTop: "0.25rem" }}>
                            PPID 3 HK:{" "}
                            {r.forwardedToPpidAt ? "Diteruskan" : r.forwardingSla.label}
                          </div>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => openRequestEditor(r)}
                        >
                          Proses
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: KEBERATAN (SOP-02 & Permendagri 2/2026) & SENGKETA KI (SOP-03) */}
        {tab === "objections" && (
          <div>
            <div className="section-header" style={{ marginBottom: "1.25rem" }}>
              <div>
                <h1 style={{ fontSize: "1.5rem" }}>Penanganan Keberatan (SOP-02) &amp; Sengketa KI (SOP-03)</h1>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
                  PPID Pelaksana meneruskan keberatan maks. 1 HK (Pasal 23 ayat 3 Permendagri 2/2026) • Tanggapan tertulis Atasan PPID maks. 30 HK (Pasal 30).
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.45rem" }}>
                <button
                  type="button"
                  onClick={() => triggerExport("objections")}
                  className="btn btn-outline btn-sm"
                >
                  <Download size={14} /> Ekspor Register Keberatan (10 Unsur Pasal 28)
                </button>
                <button
                  type="button"
                  onClick={() => triggerExport("disputes")}
                  className="btn btn-outline btn-sm"
                >
                  <Download size={14} /> Ekspor Register Sengketa
                </button>
              </div>
            </div>

            {selectedObj && (
              <form onSubmit={saveObjectionUpdate} className="card" style={{ marginBottom: "1.5rem", borderColor: "var(--gold-600)" }}>
                <h2 style={{ fontSize: "1.1rem", marginBottom: "0.6rem" }}>
                  Tanggapi Keberatan: {selectedObj.objectionNo} ({selectedObj.applicantName})
                </h2>
                {(selectedObj.requestedInfoSummary || selectedObj.purposeSummary) && (
                  <div className="alert alert-info" style={{ marginBottom: "0.9rem", fontSize: "0.82rem" }}>
                    <strong>Informasi Diminta:</strong> {selectedObj.requestedInfoSummary || "-"}
                    <br />
                    <strong>Tujuan Penggunaan:</strong> {selectedObj.purposeSummary || "-"}
                    {selectedObj.forwardingDueAt && (
                      <>
                        <br />
                        <strong>SLA Penerusan ke PPID/Atasan PPID (Pasal 23 ayat 3 — 1 HK):</strong>{" "}
                        {new Date(selectedObj.forwardingDueAt).toLocaleDateString("id-ID")} —{" "}
                        {selectedObj.forwardedToPpidAt ? "Sudah diteruskan" : selectedObj.forwardingSla?.label || "Menunggu penerusan"}
                      </>
                    )}
                  </div>
                )}
                <div className="form-grid" style={{ marginBottom: "1rem" }}>
                  <div className="form-field">
                    <label className="form-label">Status Penanganan (SOP-02)</label>
                    <select
                      className="form-select"
                      value={objUpdate.status}
                      onChange={(e) => setObjUpdate({ ...objUpdate, status: e.target.value })}
                    >
                      {Object.entries(OBJECTION_STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Nomor Surat Tanggapan Atasan PPID</label>
                    <input
                      className="form-input"
                      placeholder="Contoh: 500.12/102/BAPENDA/XI/2026"
                      value={objUpdate.responseLetterNo}
                      onChange={(e) => setObjUpdate({ ...objUpdate, responseLetterNo: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.86rem" }}>
                      <input
                        type="checkbox"
                        checked={objUpdate.markForwardedToPpid}
                        disabled={Boolean(selectedObj.forwardedToPpidAt)}
                        onChange={(e) => setObjUpdate({ ...objUpdate, markForwardedToPpid: e.target.checked })}
                      />
                      Tandai Sudah Diteruskan ke PPID / Atasan PPID (Pasal 23 ayat 3 Permendagri 2/2026 — SLA 1 HK)
                      {selectedObj.forwardedToPpidAt ? " [Tercatat]" : ""}
                    </label>
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Telaahan Staf &amp; Kronologi / Musyawarah (Pasal 22 ayat 6)</label>
                    <textarea
                      rows={2}
                      className="form-textarea"
                      value={objUpdate.staffReviewNote}
                      onChange={(e) => setObjUpdate({ ...objUpdate, staffReviewNote: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Uraian Keputusan/Tanggapan Tertulis Atasan PPID (Pasal 30 Permendagri 2/2026)</label>
                    <textarea
                      rows={3}
                      className="form-textarea"
                      value={objUpdate.responseNote}
                      onChange={(e) => setObjUpdate({ ...objUpdate, responseNote: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Tanggapan Pemohon atas Keputusan Atasan PPID (Unsur j Pasal 28 ayat 3)</label>
                    <input
                      className="form-input"
                      placeholder="Contoh: Pemohon menerima tanggapan / mengajukan sengketa ke KI Kaltim"
                      value={objUpdate.applicantResponseNote}
                      onChange={(e) => setObjUpdate({ ...objUpdate, applicantResponseNote: e.target.value })}
                    />
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="submit" className="btn btn-primary btn-sm">Simpan Tanggapan</button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setSelectedObj(null)}>Batal</button>
                </div>
              </form>
            )}

            <div className="table-wrap" style={{ marginBottom: "2rem" }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>No. Keberatan &amp; Permohonan</th>
                    <th>Pemohon &amp; Alasan</th>
                    <th>Status &amp; SLA (1 HK / 30 HK)</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {objections.map((o) => (
                    <tr key={o.id}>
                      <td>
                        <div style={{ fontWeight: 700 }}>{o.objectionNo}</div>
                        <div style={{ fontSize: "0.76rem", color: "var(--ink-500)" }}>
                          Terkait: {o.relatedRegNo}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{o.applicantName}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--ink-600)" }}>
                          [{o.reasonCode}] {o.reasonLabel}
                        </div>
                      </td>
                      <td>
                        <span className={`badge badge-${OBJECTION_STATUS_LABELS[o.status]?.tone || "info"}`}>
                          {OBJECTION_STATUS_LABELS[o.status]?.label || o.status}
                        </span>
                        <div style={{ fontSize: "0.75rem", color: "var(--ink-500)", marginTop: "0.25rem" }}>
                          {o.sla.label}
                        </div>
                        {o.forwardingSla && (
                          <div style={{ fontSize: "0.72rem", color: "var(--ink-500)" }}>
                            Teruskan 1 HK: {o.forwardedToPpidAt ? "Tercatat" : o.forwardingSla.label}
                          </div>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-gold btn-sm"
                          onClick={() => {
                            setSelectedObj(o);
                            setObjUpdate({
                              status: o.status,
                              staffReviewNote: o.staffReviewNote || "",
                              responseLetterNo: o.responseLetterNo || "",
                              responseNote: o.responseNote || "",
                              applicantResponseNote: o.applicantResponseNote || "",
                              linkedDikDecreeNo: o.linkedDikDecreeNo || AGENCY_INFO.decrees.dikDecreeNo,
                              markForwardedToPpid: Boolean(o.forwardedToPpidAt),
                            });
                          }}
                        >
                          Proses Keberatan
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Buku Register Sengketa KI (SOP-03) */}
            <h2 style={{ fontSize: "1.18rem", marginBottom: "0.85rem" }}>
              Buku Register Sengketa Informasi Publik — KI Provinsi Kaltim (SOP-03)
            </h2>
            <form onSubmit={handleCreateDispute} className="card" style={{ marginBottom: "1rem" }}>
              <div className="form-grid" style={{ marginBottom: "0.85rem" }}>
                <div className="form-field">
                  <label className="form-label">Nomor Register Sengketa KI *</label>
                  <input
                    required
                    className="form-input"
                    placeholder="Contoh: 001/X/KI-KALTIM-PS/2026"
                    value={newDispute.disputeRegNo}
                    onChange={(e) => setNewDispute({ ...newDispute, disputeRegNo: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Nama Pemohon Sengketa *</label>
                  <input
                    required
                    className="form-input"
                    value={newDispute.applicantName}
                    onChange={(e) => setNewDispute({ ...newDispute, applicantName: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Ringkasan Pokok Sengketa *</label>
                  <input
                    required
                    className="form-input"
                    value={newDispute.summary}
                    onChange={(e) => setNewDispute({ ...newDispute, summary: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Jadwal Mediasi / Sidang Ajudikasi</label>
                  <input
                    className="form-input"
                    placeholder="Tanggal & lokasi sidang KI Kaltim"
                    value={newDispute.hearingSchedule}
                    onChange={(e) => setNewDispute({ ...newDispute, hearingSchedule: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} /> Catat Register Sengketa
              </button>
            </form>

            {editingDispute && (
              <form
                onSubmit={handleUpdateDispute}
                className="card"
                style={{ marginBottom: "1rem", borderColor: "var(--brand-700)" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <h3 style={{ fontSize: "1rem" }}>
                    Update Perkara Sengketa KI: {editingDispute.disputeRegNo} ({editingDispute.applicantName})
                  </h3>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setEditingDispute(null)}
                  >
                    Tutup
                  </button>
                </div>
                <div className="form-grid" style={{ marginBottom: "0.85rem" }}>
                  <div className="form-field">
                    <label className="form-label">Status Penyelesaian Sengketa *</label>
                    <select
                      className="form-select"
                      value={disputeEdit.status}
                      onChange={(e) => setDisputeEdit({ ...disputeEdit, status: e.target.value })}
                    >
                      {Object.entries(DISPUTE_STATUS_LABELS).map(([k, label]) => (
                        <option key={k} value={k}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Jadwal Mediasi / Sidang Ajudikasi</label>
                    <input
                      className="form-input"
                      value={disputeEdit.hearingSchedule}
                      onChange={(e) =>
                        setDisputeEdit({ ...disputeEdit, hearingSchedule: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Ringkasan Kesepakatan Mediasi / Amar Putusan KI</label>
                    <textarea
                      rows={2}
                      className="form-textarea"
                      placeholder="Tuliskan hasil mediasi atau amar putusan Komisi Informasi Prov. Kaltim..."
                      value={disputeEdit.decisionSummary}
                      onChange={(e) =>
                        setDisputeEdit({ ...disputeEdit, decisionSummary: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.85rem" }}>
                      <input
                        type="checkbox"
                        checked={disputeEdit.addedToDip}
                        onChange={(e) =>
                          setDisputeEdit({ ...disputeEdit, addedToDip: e.target.checked })
                        }
                      />
                      Informasi hasil putusan sengketa sudah ditambahkan ke Katalog DIP (SOP-03)
                    </label>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Simpan Pembaruan Sengketa
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setEditingDispute(null)}
                  >
                    Batal
                  </button>
                </div>
              </form>
            )}

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>No. Sengketa KI</th>
                    <th>Pemohon</th>
                    <th>Pokok Sengketa &amp; Putusan</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {disputes.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ textAlign: "center", color: "var(--ink-500)", padding: "1.5rem" }}>
                        Nihil — belum terdapat perkara sengketa informasi di Komisi Informasi Provinsi Kaltim.
                      </td>
                    </tr>
                  ) : (
                    disputes.map((d) => (
                      <tr key={d.id}>
                        <td style={{ fontWeight: 700 }}>{d.disputeRegNo}</td>
                        <td>{d.applicantName}</td>
                        <td style={{ fontSize: "0.84rem" }}>
                          <div>{d.summary}</div>
                          {d.hearingSchedule && (
                            <div style={{ fontSize: "0.75rem", color: "var(--ink-500)", marginTop: "0.2rem" }}>
                              Jadwal: {d.hearingSchedule}
                            </div>
                          )}
                          {d.decisionSummary && (
                            <div style={{ fontSize: "0.76rem", color: "var(--brand-800)", marginTop: "0.2rem" }}>
                              <strong>Putusan:</strong> {d.decisionSummary}
                            </div>
                          )}
                        </td>
                        <td>
                          <span className="badge badge-info">
                            {DISPUTE_STATUS_LABELS[d.status] || d.status}
                          </span>
                          {d.addedToDip && (
                            <div style={{ fontSize: "0.7rem", color: "var(--success-700)", marginTop: "0.2rem" }}>
                              Masuk DIP
                            </div>
                          )}
                        </td>
                        <td style={{ whiteSpace: "nowrap" }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => openDisputeEditor(d)}
                          >
                            <Edit3 size={13} /> Update
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: MANAJEMEN DIP (SOP-04 & SOP-05) */}
        {tab === "dip" && (
          <div>
            <div className="section-header" style={{ marginBottom: "1.25rem" }}>
              <div>
                <h1 style={{ fontSize: "1.5rem" }}>Manajemen Daftar Informasi Publik &amp; Open Data (SOP-04 &amp; 05)</h1>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
                  Tambah dokumen DIP dengan 7 unsur wajib Lampiran I PerKI 1/2021 + file PDF &amp; dataset terbuka CSV/JSON.
                </p>
              </div>
              <button
                type="button"
                onClick={() => triggerExport("dip")}
                className="btn btn-outline btn-sm"
              >
                <Download size={14} /> Ekspor Tabel DIP CSV
              </button>
            </div>

            <form onSubmit={handleCreateDoc} className="card" style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "0.9rem" }}>
                Tambah Dokumen / Pengumuman Informasi Publik Baru
              </h2>
              <div className="form-grid" style={{ marginBottom: "1rem" }}>
                <div className="form-field">
                  <label className="form-label">Nomor Urut DIP</label>
                  <input
                    className="form-input"
                    placeholder="Contoh: C.11"
                    value={newDoc.dipNumber}
                    onChange={(e) => setNewDoc({ ...newDoc, dipNumber: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Klasifikasi Informasi *</label>
                  <select
                    className="form-select"
                    value={newDoc.category}
                    onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value })}
                  >
                    <option value="BERKALA">Informasi Berkala</option>
                    <option value="SETIAP_SAAT">Informasi Setiap Saat</option>
                    <option value="SERTA_MERTA">Informasi Serta Merta (Tanpa Penundaan)</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label className="form-label">Judul Dokumen Informasi Publik *</label>
                  <input
                    required
                    className="form-input"
                    value={newDoc.title}
                    onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Ringkasan Isi Informasi (Unsur 2 Wajib) *</label>
                  <textarea
                    required
                    rows={2}
                    className="form-textarea"
                    value={newDoc.summary}
                    onChange={(e) => setNewDoc({ ...newDoc, summary: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Unit Penguasai Informasi (Unsur 3) *</label>
                  <input
                    required
                    className="form-input"
                    value={newDoc.ownerUnitText}
                    onChange={(e) => setNewDoc({ ...newDoc, ownerUnitText: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Penanggung Jawab Penerbitan (Unsur 4) *</label>
                  <input
                    required
                    className="form-input"
                    value={newDoc.responsibleRole}
                    onChange={(e) => setNewDoc({ ...newDoc, responsibleRole: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Waktu/Tempat Pembuatan (Unsur 5) *</label>
                  <input
                    required
                    className="form-input"
                    value={newDoc.creationPeriod}
                    onChange={(e) => setNewDoc({ ...newDoc, creationPeriod: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Retensi Arsip (Unsur 7) *</label>
                  <input
                    required
                    className="form-input"
                    value={newDoc.retentionPeriod}
                    onChange={(e) => setNewDoc({ ...newDoc, retentionPeriod: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Unggah Berkas PDF</label>
                  <input
                    type="file"
                    accept=".pdf"
                    className="form-input"
                    onChange={(e) => setNewDocPdf(e.target.files?.[0] || null)}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Unggah Open Data CSV/JSON (SOP-05)</label>
                  <input
                    type="file"
                    accept=".csv,.json"
                    className="form-input"
                    onChange={(e) => setNewDocOpen(e.target.files?.[0] || null)}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={15} /> Publikasikan ke Katalog DIP
              </button>
            </form>

            {editingDoc && (
              <form
                onSubmit={handleUpdateDoc}
                className="card"
                style={{ marginBottom: "1.5rem", borderColor: "var(--brand-700)" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.9rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <h2 style={{ fontSize: "1.05rem" }}>
                    Edit Dokumen DIP: {editingDoc.dipNumber ? `[${editingDoc.dipNumber}] ` : ""}{editingDoc.title}
                  </h2>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => setEditingDoc(null)}
                  >
                    Tutup Editor
                  </button>
                </div>
                <div className="form-grid" style={{ marginBottom: "1rem" }}>
                  <div className="form-field">
                    <label className="form-label">Nomor Urut DIP</label>
                    <input
                      className="form-input"
                      value={docEdit.dipNumber}
                      onChange={(e) => setDocEdit({ ...docEdit, dipNumber: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Klasifikasi Informasi *</label>
                    <select
                      className="form-select"
                      value={docEdit.category}
                      onChange={(e) => setDocEdit({ ...docEdit, category: e.target.value })}
                    >
                      <option value="BERKALA">Informasi Berkala</option>
                      <option value="SETIAP_SAAT">Informasi Setiap Saat</option>
                      <option value="SERTA_MERTA">Informasi Serta Merta</option>
                    </select>
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Judul Dokumen Informasi Publik *</label>
                    <input
                      required
                      className="form-input"
                      value={docEdit.title}
                      onChange={(e) => setDocEdit({ ...docEdit, title: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Ringkasan Isi Informasi *</label>
                    <textarea
                      required
                      rows={2}
                      className="form-textarea"
                      value={docEdit.summary}
                      onChange={(e) => setDocEdit({ ...docEdit, summary: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Unit Penguasai Informasi *</label>
                    <input
                      required
                      className="form-input"
                      value={docEdit.ownerUnitText}
                      onChange={(e) => setDocEdit({ ...docEdit, ownerUnitText: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Penanggung Jawab Penerbitan *</label>
                    <input
                      required
                      className="form-input"
                      value={docEdit.responsibleRole}
                      onChange={(e) => setDocEdit({ ...docEdit, responsibleRole: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Waktu/Tempat Pembuatan *</label>
                    <input
                      required
                      className="form-input"
                      value={docEdit.creationPeriod}
                      onChange={(e) => setDocEdit({ ...docEdit, creationPeriod: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Retensi Arsip *</label>
                    <input
                      required
                      className="form-input"
                      value={docEdit.retentionPeriod}
                      onChange={(e) => setDocEdit({ ...docEdit, retentionPeriod: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Tahun Terbit</label>
                    <input
                      type="number"
                      className="form-input"
                      value={docEdit.year}
                      onChange={(e) => setDocEdit({ ...docEdit, year: Number(e.target.value) || 2026 })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Tautan Eksternal (Opsional)</label>
                    <input
                      className="form-input"
                      placeholder="https://..."
                      value={docEdit.externalUrl}
                      onChange={(e) => setDocEdit({ ...docEdit, externalUrl: e.target.value })}
                    />
                  </div>
                  <div className="form-field full">
                    <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 600, fontSize: "0.86rem" }}>
                      <input
                        type="checkbox"
                        checked={docEdit.isUrgentBanner}
                        onChange={(e) => setDocEdit({ ...docEdit, isUrgentBanner: e.target.checked })}
                      />
                      Tampilkan sebagai Banner Pengumuman Serta Merta di Beranda
                    </label>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Simpan Perubahan DIP
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingDoc(null)}>
                    Batal
                  </button>
                </div>
              </form>
            )}

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Judul Dokumen</th>
                    <th>Klasifikasi</th>
                    <th>Unit Penguasai</th>
                    <th>Unduhan</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {docs.map((d) => (
                    <tr key={d.id}>
                      <td style={{ fontWeight: 700 }}>{d.dipNumber || "-"}</td>
                      <td style={{ fontWeight: 600 }}>{d.title}</td>
                      <td>
                        <span className="badge badge-brand">{d.category}</span>
                      </td>
                      <td style={{ fontSize: "0.82rem" }}>{d.ownerUnitText}</td>
                      <td>{d.downloadCount}x</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => openDocEditor(d)}
                          >
                            <Edit3 size={13} /> Edit
                          </button>
                          {confirmDeleteDocId === d.id ? (
                            <>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                style={{
                                  color: "#fff",
                                  background: "var(--danger-700)",
                                  borderColor: "var(--danger-700)",
                                }}
                                onClick={() => handleDeleteDoc(d)}
                              >
                                Yakin Hapus?
                              </button>
                              <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => setConfirmDeleteDocId(null)}
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{ color: "var(--danger-700)", borderColor: "var(--danger-700)" }}
                              onClick={() => setConfirmDeleteDocId(d.id)}
                            >
                              <Trash2 size={13} /> Hapus
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: 7 DIK & LOG AKSES INTERNAL (SOP-06 & SOP-07) */}
        {tab === "dik" && (
          <div>
            <h1 style={{ fontSize: "1.5rem", marginBottom: "0.35rem" }}>
              Register 7 Informasi Dikecualikan &amp; Log Akses Internal (SOP-06 &amp; SOP-07)
            </h1>
            <p style={{ fontSize: "0.85rem", color: "var(--ink-600)", marginBottom: "1.25rem" }}>
              Penetapan No. {AGENCY_INFO.decrees.dikDecreeNo} • Setiap peminjaman/akses internal
              arsip DIK wajib tercatat pada Log Akses DIK (Pasal 50 ayat 4 PerKI 1/2021).
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {dikItems.map((dik) => (
                <div key={dik.id} className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap", marginBottom: "0.6rem" }}>
                    <div>
                      <span className="badge badge-danger" style={{ marginBottom: "0.35rem" }}>
                        DIK Butir {dik.itemNumber} • {dik.exclusionDuration}
                      </span>
                      <h2 style={{ fontSize: "1.02rem" }}>{dik.infoDescription}</h2>
                    </div>
                    <span className="badge badge-neutral">
                      Lokasi Terbatas: {dik.privateArchiveRef || "Terkunci"}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "var(--ink-600)", marginBottom: "0.75rem" }}>
                    <strong>Dasar Hukum:</strong> {dik.legalBasis} • <strong>Penguasai:</strong> {dik.ownerUnitText}
                  </p>

                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.85rem", flexWrap: "wrap" }}>
                    <input
                      className="form-input"
                      style={{ flex: 1, minWidth: 220 }}
                      placeholder="Catat keperluan akses internal resmi (misal: Verifikasi Keberatan/Audit)..."
                      value={dikPurpose[dik.id] || ""}
                      onChange={(e) => setDikPurpose({ ...dikPurpose, [dik.id]: e.target.value })}
                    />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleLogDikAccess(dik.id)}
                    >
                      Catat Log Akses DIK
                    </button>
                  </div>

                  {dik.accessLogs.length > 0 && (
                    <div style={{ fontSize: "0.78rem", background: "var(--surface-subtle)", padding: "0.65rem 0.85rem", borderRadius: "var(--radius-sm)" }}>
                      <strong>Riwayat Akses Terakhir:</strong>
                      {dik.accessLogs.slice(0, 3).map((lg) => (
                        <div key={lg.id} style={{ marginTop: "0.25rem", color: "var(--ink-600)" }}>
                          • {new Date(lg.accessedAt).toLocaleDateString("id-ID")} —{" "}
                          <strong>{lg.user.name}</strong>: {lg.purpose}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: PERTANYAAN UMUM / FAQ (Pasal 1 angka 21 & Pasal 13 ayat 5-6 Permendagri 2/2026) */}
        {tab === "faq" && (
          <div>
            <div className="section-header" style={{ marginBottom: "1.25rem" }}>
              <div>
                <h1 style={{ fontSize: "1.5rem" }}>
                  Manajemen Pertanyaan Umum / FAQ (Permendagri No. 2/2026)
                </h1>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
                  Sesuai Pasal 1 angka 21 dan Pasal 13 ayat (5)–(6) Permendagri Nomor 2 Tahun 2026,
                  Pertanyaan Umum menjadi penapisan awal sebelum masyarakat mengajukan permohonan tertulis.
                </p>
              </div>
              <Link href="/layanan/faq" target="_blank" className="btn btn-outline btn-sm">
                <ExternalLink size={14} /> Lihat Halaman Publik FAQ
              </Link>
            </div>

            <form onSubmit={handleCreateFaq} className="card" style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "0.9rem" }}>
                Tambah Item Pertanyaan Umum (FAQ) Baru
              </h2>
              <div className="form-grid" style={{ marginBottom: "1rem" }}>
                <div className="form-field">
                  <label className="form-label">Kategori Pertanyaan Umum *</label>
                  <select
                    className="form-select"
                    value={newFaq.category}
                    onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                  >
                    {Object.entries(FAQ_CATEGORIES).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label">Urutan Tampil</label>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    className="form-input"
                    value={newFaq.sortOrder}
                    onChange={(e) => setNewFaq({ ...newFaq, sortOrder: Number(e.target.value) || 0 })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Pertanyaan (min. 10 karakter) *</label>
                  <input
                    required
                    minLength={10}
                    className="form-input"
                    placeholder="Contoh: Bagaimana syarat mengajukan permohonan informasi untuk penelitian skripsi?"
                    value={newFaq.question}
                    onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Jawaban Resmi PPID (min. 15 karakter) *</label>
                  <textarea
                    required
                    minLength={15}
                    rows={3}
                    className="form-textarea"
                    placeholder="Tuliskan jawaban lengkap dengan referensi pasal/SOP terkait..."
                    value={newFaq.answer}
                    onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">Tautan Rujukan Internal/Eksternal (Opsional)</label>
                  <input
                    className="form-input"
                    placeholder="Contoh: /layanan/permohonan atau /informasi-publik"
                    value={newFaq.relatedUrl}
                    onChange={(e) => setNewFaq({ ...newFaq, relatedUrl: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={15} /> Publikasikan ke Pertanyaan Umum (FAQ)
              </button>
            </form>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Urut</th>
                    <th>Kategori</th>
                    <th>Pertanyaan &amp; Jawaban</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {faqs.map((f) => (
                    <tr key={f.id}>
                      <td style={{ fontWeight: 700 }}>{f.sortOrder}</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <span className="badge badge-brand">
                          {FAQ_CATEGORIES[f.category] || f.category}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>{f.question}</div>
                        <div style={{ fontSize: "0.82rem", color: "var(--ink-600)" }}>{f.answer}</div>
                        {f.relatedUrl && (
                          <div style={{ fontSize: "0.75rem", color: "var(--brand-700)", marginTop: "0.2rem" }}>
                            Tautan: {f.relatedUrl}
                          </div>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          style={{ color: "var(--danger-700)", borderColor: "var(--danger-700)" }}
                          onClick={() => handleDeleteFaq(f.id)}
                        >
                          <Trash2 size={14} /> Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: GENERATOR LAPORAN TAHUNAN PPID & MONEV 4 ASPEK (SOP-10 & Permendagri 2/2026) */}
        {tab === "annual" && annualReport && (
          <div>
            <div className="section-header" style={{ marginBottom: "1.25rem" }}>
              <div>
                <h1 style={{ fontSize: "1.5rem" }}>
                  Generator Laporan Layanan Informasi Publik Tahunan &amp; Monev (SOP-10)
                </h1>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-600)" }}>
                  {annualReport.deadlineNote}
                </p>
              </div>
              <button type="button" className="btn btn-primary btn-sm no-print" onClick={() => window.print()}>
                <Printer size={15} /> Cetak / Simpan PDF Laporan
              </button>
            </div>

            <div className="card" style={{ marginBottom: "1.25rem" }}>
              <span className="badge badge-brand" style={{ marginBottom: "0.5rem" }}>
                Bentuk 1 • Pasal 58 PerKI 1/2021
              </span>
              <h2 style={{ fontSize: "1.18rem", marginBottom: "0.9rem" }}>
                Ringkasan Gambaran Umum Pelaksanaan Layanan Informasi Publik
              </h2>
              <div className="grid-4" style={{ gap: "0.85rem" }}>
                <div style={{ padding: "0.75rem", background: "var(--surface-subtle)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "0.74rem", color: "var(--ink-500)" }}>Dokumen DIP / DIK / FAQ</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800 }}>
                    {annualReport.ringkasan.totalDipPublished} / {annualReport.ringkasan.totalDikActive} /{" "}
                    {annualReport.ringkasan.totalFaqPublished ?? faqs.length}
                  </div>
                </div>
                <div style={{ padding: "0.75rem", background: "var(--surface-subtle)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "0.74rem", color: "var(--ink-500)" }}>Permohonan (Rata-rata HK)</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800 }}>
                    {annualReport.ringkasan.totalRequests} ({annualReport.ringkasan.avgFulfillmentWorkingDays} HK)
                  </div>
                </div>
                <div style={{ padding: "0.75rem", background: "var(--surface-subtle)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "0.74rem", color: "var(--ink-500)" }}>Keberatan / Sengketa KI</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800 }}>
                    {annualReport.ringkasan.totalObjections} / {annualReport.ringkasan.totalDisputes}
                  </div>
                </div>
                <div style={{ padding: "0.75rem", background: "var(--surface-subtle)", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "0.74rem", color: "var(--ink-500)" }}>Nilai IKM SKM</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800 }}>
                    {annualReport.ringkasan.ikmScore}
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ marginBottom: "1.25rem" }}>
              <span className="badge badge-gold" style={{ marginBottom: "0.5rem" }}>
                Bentuk 2 • 6 Unsur Wajib Pasal 56 ayat (4) PerKI 1/2021
              </span>
              <h2 style={{ fontSize: "1.18rem", marginBottom: "1rem" }}>
                Laporan Lengkap Layanan Informasi Publik — {annualReport.agency}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem", fontSize: "0.88rem" }}>
                <div>
                  <strong>1. Gambaran Umum Kebijakan Layanan:</strong>
                  <p style={{ color: "var(--ink-700)", marginTop: "0.2rem" }}>
                    {annualReport.laporanLengkap6Unsur.unsur1Kebijakan}
                  </p>
                </div>
                <div>
                  <strong>2. Gambaran Umum Pelaksanaan (SDM, Sarpras &amp; Anggaran):</strong>
                  <p style={{ color: "var(--ink-700)", marginTop: "0.2rem" }}>
                    SDM PPID: {annualReport.laporanLengkap6Unsur.unsur2Pelaksanaan.sdmCount} personel (SK 494/2026).
                    Sarana &amp; Prasarana: {annualReport.laporanLengkap6Unsur.unsur2Pelaksanaan.facilities} Anggaran: Rp{" "}
                    {annualReport.laporanLengkap6Unsur.unsur2Pelaksanaan.budgetAllocationRp.toLocaleString("id-ID")} (Realisasi: Rp{" "}
                    {annualReport.laporanLengkap6Unsur.unsur2Pelaksanaan.budgetRealizationRp.toLocaleString("id-ID")}).
                  </p>
                </div>
                <div>
                  <strong>3. Rincian Pelayanan Informasi &amp; Alasan Penolakan:</strong>
                  <p style={{ color: "var(--ink-700)", marginTop: "0.2rem" }}>
                    Total {annualReport.laporanLengkap6Unsur.unsur3RincianLayanan.totalRequests} permohonan dengan rata-rata{" "}
                    {annualReport.laporanLengkap6Unsur.unsur3RincianLayanan.avgFulfillmentWorkingDays} hari kerja.
                    {annualReport.laporanLengkap6Unsur.unsur3RincianLayanan.rejectionReasons.map((rj) => (
                      <span key={rj.registrationNo} style={{ display: "block", marginTop: "0.25rem" }}>
                        • Penolakan {rj.registrationNo}: {rj.reason}
                      </span>
                    ))}
                  </p>
                </div>
                <div>
                  <strong>4. Rincian Penyelesaian Keberatan &amp; Sengketa Informasi:</strong>
                  <p style={{ color: "var(--ink-700)", marginTop: "0.2rem" }}>
                    Tercatat {annualReport.laporanLengkap6Unsur.unsur4RincianSengketa.totalObjections} pengajuan keberatan dan{" "}
                    {annualReport.laporanLengkap6Unsur.unsur4RincianSengketa.totalDisputes} perkara sengketa KI.
                  </p>
                </div>
                <div>
                  <strong>5. Kendala Internal &amp; Eksternal:</strong>
                  <p style={{ color: "var(--ink-700)", marginTop: "0.2rem" }}>
                    Internal: {annualReport.laporanLengkap6Unsur.unsur5Kendala.internal}
                    <br />
                    Eksternal: {annualReport.laporanLengkap6Unsur.unsur5Kendala.external}
                  </p>
                </div>
                <div>
                  <strong>6. Rekomendasi &amp; Rencana Tindak Lanjut:</strong>
                  <p style={{ color: "var(--ink-700)", marginTop: "0.2rem" }}>
                    {annualReport.laporanLengkap6Unsur.unsur6Rekomendasi}
                  </p>
                </div>
              </div>
            </div>

            {annualReport.monev4AspekPermendagri && (
              <div className="card">
                <span className="badge badge-brand" style={{ marginBottom: "0.5rem" }}>
                  Bentuk 3 • BAB VII Pasal 70–71 Permendagri Nomor 2 Tahun 2026
                </span>
                <h2 style={{ fontSize: "1.18rem", marginBottom: "0.9rem" }}>
                  Pemantauan &amp; Evaluasi Mandiri 4 Aspek Kepatuhan PPID
                </h2>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>Aspek Pemantauan &amp; Evaluasi</th>
                        <th>Dasar Pasal</th>
                        <th>Indikator Capaian Bapenda Kutai Barat</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {annualReport.monev4AspekPermendagri.map((m) => (
                        <tr key={m.no}>
                          <td style={{ fontWeight: 700 }}>{m.no}</td>
                          <td style={{ fontWeight: 700 }}>{m.aspect}</td>
                          <td style={{ whiteSpace: "nowrap", fontSize: "0.82rem" }}>{m.legalRef}</td>
                          <td style={{ fontSize: "0.82rem", color: "var(--ink-700)" }}>{m.indicator}</td>
                          <td>
                            <span className={`badge ${m.status === "TERPENUHI" ? "badge-success" : "badge-info"}`}>
                              {m.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 7: CMS BERITA, AGENDA & GALERI LENSA PPID / BISINDO */}
        {tab === "content" && (
          <AdminContentTab
            articles={articles}
            mediaItems={mediaItems}
            onNotify={(tone, text) => setNotice({ tone, text })}
            onRefresh={loadAll}
          />
        )}

        {/* TAB 9: TIM PPID, KEAMANAN AKUN & PENGATURAN OPERASIONAL */}
        {tab === "settings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <AdminSettingsTab
              key={JSON.stringify({ holidays, annualMeta })}
              session={session}
              teamUsers={teamUsers}
              units={overview?.units || []}
              holidays={holidays}
              annualMeta={annualMeta}
              integrations={integrations}
              onNotify={(tone, text) => setNotice({ tone, text })}
              onRefresh={loadAll}
            />

            <div className="alert alert-info">
              <strong>Migrasi dari Uji Coba Gratis ke Server Permanen (.go.id):</strong>{" "}
              Seluruh kode aplikasi ini portabel. Lihat panduan lengkap di berkas{" "}
              <code>DEPLOYMENT.md</code> dan <code>docker-compose.yml</code> pada direktori proyek
              untuk memindahkan dari Vercel/Supabase gratis ke Server Diskominfo Kabupaten Kutai Barat
              atau VPS Indonesia tanpa mengubah kode aplikasi.
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
