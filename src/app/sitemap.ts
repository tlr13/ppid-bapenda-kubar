import type { MetadataRoute } from "next";

function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://ppid-bapenda.kutaibaratkab.go.id");
  return raw.replace(/\/$/, "");
}

const PUBLIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/profil", changeFrequency: "monthly", priority: 0.9 },
  { path: "/informasi-publik", changeFrequency: "weekly", priority: 0.95 },
  { path: "/informasi-publik/dikecualikan", changeFrequency: "monthly", priority: 0.8 },
  { path: "/layanan/permohonan", changeFrequency: "monthly", priority: 0.9 },
  { path: "/layanan/keberatan", changeFrequency: "monthly", priority: 0.85 },
  { path: "/layanan/cek-status", changeFrequency: "monthly", priority: 0.85 },
  { path: "/layanan/sop", changeFrequency: "monthly", priority: 0.85 },
  { path: "/layanan/faq", changeFrequency: "monthly", priority: 0.85 },
  { path: "/layanan/alur-sengketa", changeFrequency: "monthly", priority: 0.75 },
  { path: "/layanan/statistik", changeFrequency: "weekly", priority: 0.8 },
  { path: "/regulasi", changeFrequency: "monthly", priority: 0.85 },
  { path: "/berita", changeFrequency: "weekly", priority: 0.85 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return PUBLIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
