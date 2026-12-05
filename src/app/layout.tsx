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

export const metadata: Metadata = {
  title: {
    default: `${AGENCY_INFO.shortName} — ${AGENCY_INFO.agencyName}`,
    template: `%s | ${AGENCY_INFO.shortName}`,
  },
  description:
    "Portal Resmi Pejabat Pengelola Informasi dan Dokumentasi (PPID) Pelaksana Badan Pendapatan Daerah Kabupaten Kutai Barat. Layanan Informasi Publik, Daftar Informasi Publik (DIP), Permohonan Informasi, Keberatan, dan 10 SOP Keterbukaan Informasi.",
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
