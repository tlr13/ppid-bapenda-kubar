/**
 * Kalkulator SLA Hari Kerja sesuai UU No. 14 Tahun 2008,
 * Permendagri No. 2 Tahun 2026 (mencabut Permendagri No. 3/2017),
 * PerKI No. 1 Tahun 2021 (SLIP), dan 10 SOP PPID Pelaksana Bapenda Kutai Barat.
 *
 * Batas waktu resmi:
 * - Penerusan permohonan dari PPID Pelaksana ke PPID Pemda (Pasal 9 ayat 2 Permendagri 2/2026): maks. 3 hari kerja
 * - Penerusan keberatan dari PPID Pelaksana ke PPID/Atasan PPID (Pasal 23 ayat 3 Permendagri 2/2026): maks. 1 hari kerja
 * - Cek kelengkapan berkas permohonan (Pasal 15 Permendagri 2/2026 & SOP 01): maks. 3 hari kerja
 * - Perbaikan berkas tidak lengkap (Pasal 16 Permendagri 2/2026 / Lampiran IX): maks. 3 hari kerja
 * - Disposisi & penyiapan bahan bidang terkait (SOP 01): maks. 5 hari kerja
 * - Pemberitahuan tertulis & pemenuhan permohonan (Pasal 18 Permendagri 2/2026 & SOP 01): maks. 10 hari kerja
 * - Perpanjangan tertulis (sekali saja, Pasal 18 ayat 7 Permendagri 2/2026 & Pasal 36 PerKI 1/2021): maks. +7 hari kerja
 * - Tanggapan tertulis Atasan PPID atas Keberatan (Pasal 30 Permendagri 2/2026 & SOP 02): maks. 30 hari kerja
 * - Pengajuan sengketa ke KI Kaltim / PTUN (SOP 03): maks. 14 hari kerja
 * - Proses Mediasi & Ajudikasi KI (SOP 03): maks. 100 hari kerja
 * - Evaluasi pra-berakhir jangka waktu DIK (SOP 06 & 07): 30 hari kerja sebelum berakhir
 */

export const SLA_WORKING_DAYS = {
  FORWARD_REQUEST_TO_PPID: 3,
  FORWARD_OBJECTION_TO_PPID: 1,
  COMPLETENESS_CHECK: 3,
  CORRECTION_DEADLINE: 3,
  UNIT_DISPOSITION: 5,
  REQUEST_FULFILLMENT: 10,
  REQUEST_EXTENSION: 7,
  OBJECTION_RESPONSE: 30,
  DISPUTE_FILING: 14,
  DISPUTE_ADJUDICATION: 100,
  DIK_PRE_EXPIRY_ALERT: 30,
} as const;

/** Daftar Hari Libur Nasional Indonesia (format YYYY-MM-DD) yang dilewati dalam perhitungan hari kerja */
export const DEFAULT_INDONESIA_HOLIDAYS: ReadonlySet<string> = new Set([
  // 2026
  "2026-01-01",
  "2026-01-16",
  "2026-02-17",
  "2026-03-19",
  "2026-03-20",
  "2026-03-21",
  "2026-04-03",
  "2026-05-01",
  "2026-05-14",
  "2026-05-27",
  "2026-05-31",
  "2026-06-01",
  "2026-06-16",
  "2026-08-17",
  "2026-08-25",
  "2026-12-25",
  // 2027
  "2027-01-01",
  "2027-02-06",
  "2027-03-09",
  "2027-03-10",
  "2027-03-26",
  "2027-05-01",
  "2027-05-06",
  "2027-05-16",
  "2027-05-20",
  "2027-06-01",
  "2027-08-17",
  "2027-12-25",
]);

function toIsoDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function isWorkingDay(
  date: Date,
  holidays: ReadonlySet<string> = DEFAULT_INDONESIA_HOLIDAYS
): boolean {
  const dow = date.getDay();
  if (dow === 0 || dow === 6) return false; // Minggu = 0, Sabtu = 6
  return !holidays.has(toIsoDateKey(date));
}

export function addWorkingDays(
  startDate: Date,
  workingDays: number,
  holidays: ReadonlySet<string> = DEFAULT_INDONESIA_HOLIDAYS
): Date {
  const result = new Date(startDate.getTime());
  if (workingDays === 0) return result;
  const step = workingDays > 0 ? 1 : -1;
  let remaining = Math.abs(workingDays);

  while (remaining > 0) {
    result.setDate(result.getDate() + step);
    if (isWorkingDay(result, holidays)) {
      remaining -= 1;
    }
  }
  return result;
}

export function countWorkingDaysBetween(
  fromDate: Date,
  toDate: Date,
  holidays: ReadonlySet<string> = DEFAULT_INDONESIA_HOLIDAYS
): number {
  const start = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const end = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
  if (start.getTime() === end.getTime()) return 0;

  const forward = end > start;
  const cursor = new Date(start.getTime());
  let count = 0;

  while (forward ? cursor < end : cursor > end) {
    cursor.setDate(cursor.getDate() + (forward ? 1 : -1));
    if (isWorkingDay(cursor, holidays)) {
      count += forward ? 1 : -1;
    }
  }
  return count;
}

export type SlaHealth = "ON_TRACK" | "WARNING" | "OVERDUE" | "COMPLETED";

export interface SlaSummary {
  health: SlaHealth;
  remainingWorkingDays: number;
  label: string;
}

export function evaluateSla(
  dueDate: Date,
  isCompleted = false,
  now: Date = new Date(),
  holidays: ReadonlySet<string> = DEFAULT_INDONESIA_HOLIDAYS
): SlaSummary {
  if (isCompleted) {
    return {
      health: "COMPLETED",
      remainingWorkingDays: 0,
      label: "Selesai",
    };
  }

  const remaining = countWorkingDaysBetween(now, dueDate, holidays);
  if (remaining < 0) {
    return {
      health: "OVERDUE",
      remainingWorkingDays: remaining,
      label: `Terlambat ${Math.abs(remaining)} hari kerja`,
    };
  }
  if (remaining <= 2) {
    return {
      health: "WARNING",
      remainingWorkingDays: remaining,
      label:
        remaining === 0
          ? "Jatuh tempo hari ini"
          : `Sisa ${remaining} hari kerja`,
    };
  }
  return {
    health: "ON_TRACK",
    remainingWorkingDays: remaining,
    label: `Sisa ${remaining} hari kerja`,
  };
}
