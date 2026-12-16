import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 ile çalıştırıldığında site tamamen statik HTML olarak
 * `out/` klasörüne çıkarılır (paylaşılabilir önizleme / basit hosting için).
 * Normal (Vercel) dağıtımda bu değişkene gerek yoktur.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const, trailingSlash: true } : {}),
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStaticExport,
  },
  ...(isStaticExport
    ? {}
    : {
        headers: async () => [
          { source: "/:path*", headers: securityHeaders },
          {
            source: "/gorseller/:path*",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=2592000, stale-while-revalidate=86400",
              },
            ],
          },
        ],
      }),
};

export default nextConfig;
