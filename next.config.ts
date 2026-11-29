import type { NextConfig } from "next";

/**
 * Security headers for every response. Deliberately no script-src CSP: a
 * strict one needs per-request nonces, which would force every page back to
 * dynamic rendering. These directives are safe with Google Analytics, the
 * Google Maps embeds and Supabase, and still block clickjacking, MIME
 * sniffing, <base> hijacking, plugins and off-site form posts.
 * HSTS is already sent by Vercel (max-age=63072000).
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
  },
];

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Gallery admin uploads: videos up to 50 MB go through a server action.
      bodySizeLimit: "60mb",
    },
  },
  async redirects() {
    return [
      {
        // The 20 MB original was replaced by a 1.4 MB re-encode. The gallery's
        // "brand film" row in the database still points at the old name.
        source: "/videos/hero-background.mp4",
        destination: "/videos/hero-v2.mp4",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Versioned file names (hero-v2.mp4): safe to cache for a year.
        // When replacing a video, give it a new name rather than overwriting.
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
