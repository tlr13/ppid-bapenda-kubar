import type { NextConfig } from "next";

const isTrialMode = process.env.NEXT_PUBLIC_TRIAL_MODE === "true";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_OUTPUT_STANDALONE === "true"
    ? { output: "standalone" as const }
    : {}),
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/api/documents/[id]/download": ["./storage/public/**/*"],
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];
    if (!isTrialMode) {
      securityHeaders.unshift({ key: "X-Frame-Options", value: "SAMEORIGIN" });
    }
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
