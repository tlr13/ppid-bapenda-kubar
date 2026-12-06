import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AGENCY_INFO } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const isTrial = process.env.NEXT_PUBLIC_TRIAL_MODE === "true";

function resolveMetadataBase(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://ppid-bapenda.kutaibaratkab.go.id");
  try {
    return new URL(raw);
  } catch {
    return new URL("https://ppid-bapenda.kutaibaratkab.go.id");
  }
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: `${AGENCY_INFO.shortName} — ${AGENCY_INFO.agencyName}`,
    template: `%s | ${AGENCY_INFO.shortName}`,
  },
  description:
    "Portal Resmi Pejabat Pengelola Informasi dan Dokumentasi (PPID) Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat. Layanan Informasi Publik, Daftar Informasi Publik (DIP), Permohonan Informasi, Keberatan, dan 10 SOP Keterbukaan Informasi.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: `${AGENCY_INFO.shortName} — ${AGENCY_INFO.agencyName}`,
    title: `${AGENCY_INFO.shortName} — ${AGENCY_INFO.agencyName}`,
    description:
      "Portal Resmi Layanan Informasi Publik PPID Pelaksana Bapenda Kabupaten Kutai Barat (Permendagri No. 2/2026 & UU KIP).",
  },
  robots: isTrial
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
