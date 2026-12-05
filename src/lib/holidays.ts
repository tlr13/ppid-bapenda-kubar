import { prisma } from "@/lib/prisma";
import { DEFAULT_INDONESIA_HOLIDAYS } from "@/lib/sla";

export interface HolidayEntry {
  date: string; // YYYY-MM-DD
  label: string;
}

export const DEFAULT_HOLIDAY_ENTRIES: HolidayEntry[] = [
  { date: "2026-01-01", label: "Tahun Baru 2026 Masehi" },
  { date: "2026-01-16", label: "Isra Mikraj Nabi Muhammad SAW" },
  { date: "2026-02-17", label: "Tahun Baru Imlek 2577" },
  { date: "2026-03-19", label: "Hari Suci Nyepi 1948" },
  { date: "2026-03-20", label: "Idulfitri 1447 H (Hari ke-1)" },
  { date: "2026-03-21", label: "Idulfitri 1447 H (Hari ke-2)" },
  { date: "2026-04-03", label: "Wafat Yesus Kristus" },
  { date: "2026-05-01", label: "Hari Buruh Internasional" },
  { date: "2026-05-14", label: "Kenaikan Yesus Kristus" },
  { date: "2026-05-27", label: "Iduladha 1447 H" },
  { date: "2026-05-31", label: "Hari Raya Waisak 2570" },
  { date: "2026-06-01", label: "Hari Lahir Pancasila" },
  { date: "2026-06-16", label: "Tahun Baru Islam 1448 H" },
  { date: "2026-08-17", label: "Hari Kemerdekaan RI ke-81" },
  { date: "2026-08-25", label: "Maulid Nabi Muhammad SAW" },
  { date: "2026-12-25", label: "Hari Raya Natal" },
  { date: "2027-01-01", label: "Tahun Baru 2027 Masehi" },
  { date: "2027-02-06", label: "Tahun Baru Imlek 2578" },
  { date: "2027-03-09", label: "Idulfitri 1448 H (Hari ke-1)" },
  { date: "2027-03-10", label: "Idulfitri 1448 H (Hari ke-2)" },
  { date: "2027-03-26", label: "Wafat Yesus Kristus" },
  { date: "2027-05-01", label: "Hari Buruh Internasional" },
  { date: "2027-05-06", label: "Kenaikan Yesus Kristus" },
  { date: "2027-05-16", label: "Iduladha 1448 H" },
  { date: "2027-05-20", label: "Hari Raya Waisak 2571" },
  { date: "2027-06-01", label: "Hari Lahir Pancasila" },
  { date: "2027-08-17", label: "Hari Kemerdekaan RI ke-82" },
  { date: "2027-12-25", label: "Hari Raya Natal" },
];

/**
 * Mengambil gabungan Hari Libur Nasional bawaan + daftar kustom yang dikelola Admin di SiteConfig (`national_holidays`)
 * sehingga perhitungan SLA hari kerja tetap akurat lintas tahun (2026, 2027, 2028, dst.).
 */
export async function getActiveHolidaySet(): Promise<ReadonlySet<string>> {
  const combined = new Set<string>(DEFAULT_INDONESIA_HOLIDAYS);
  try {
    const cfg = await prisma.siteConfig.findUnique({
      where: { key: "national_holidays" },
    });
    if (cfg) {
      const parsed = JSON.parse(cfg.valueJson);
      if (Array.isArray(parsed)) {
        // Jika admin sudah menyimpan daftar di SiteConfig, gunakan daftar resmi tersebut
        const customSet = new Set<string>();
        for (const item of parsed) {
          if (item && typeof item.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date)) {
            customSet.add(item.date);
          }
        }
        if (customSet.size > 0) return customSet;
      }
    }
  } catch {
    // fallback ke default jika config belum tersedia
  }
  return combined;
}
