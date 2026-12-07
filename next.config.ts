import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel Hobby'de ayda 5K görsel dönüşümü var ve doldu; görseller zaten Supabase/Unsplash CDN'inden
    // geliyor, Vercel'in yeniden işlemesine gerek yok. Ana bilgisayar listesi yine de izinli kaynakları belgeler.
    unoptimized: true,
    remotePatterns: [
      // Supabase Storage — gerçek mekan görselleri buradan servis edilir.
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
      // Demo/seed görselleri. Üretim verisi geldiğinde kaldırılacak.
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      // Rehber (blog) kapak görselleri — Unsplash CDN.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // Güvenlik başlıkları. CSP, gerçek üçüncü taraf listesi netleşince eklenecek.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
        ],
      },
    ];
  },
};

export default nextConfig;
