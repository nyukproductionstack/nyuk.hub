import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const hasGa = /^G-[A-Z0-9]{6,12}$/i.test(
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? ""
);

const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  ...(isProd ? [] : ["'unsafe-eval'"]),
  ...(hasGa ? ["https://www.googletagmanager.com"] : []),
].join(" ");

const imgSrc = [
  "'self'",
  "data:",
  "blob:",
  ...(hasGa
    ? ["https://www.google-analytics.com", "https://region1.google-analytics.com"]
    : []),
].join(" ");

const connectSrc = [
  "'self'",
  ...(hasGa
    ? [
        "https://www.google-analytics.com",
        "https://region1.google-analytics.com",
        "https://www.googletagmanager.com",
      ]
    : []),
].join(" ");

const cspDirectives = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  `img-src ${imgSrc}`,
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  `script-src ${scriptSrc}`,
  `connect-src ${connectSrc}`,
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: cspDirectives },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  ...(isProd
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const publicCrossOriginHeaders = [
      { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
    ];
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Recursos públicos compartibles (OG/Twitter/favicon/assets) permiten embed cross-origin
      { source: "/images/(.*)", headers: publicCrossOriginHeaders },
      { source: "/icon.svg", headers: publicCrossOriginHeaders },
      { source: "/opengraph-image", headers: publicCrossOriginHeaders },
      { source: "/twitter-image", headers: publicCrossOriginHeaders },
      { source: "/llms.txt", headers: publicCrossOriginHeaders },
      { source: "/llms-full.txt", headers: publicCrossOriginHeaders },
      {
        source: "/.well-known/security.txt",
        headers: [
          ...publicCrossOriginHeaders,
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
        ],
      },
    ];
  },
};

export default nextConfig;
