import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
// GTM-WWN7PLDZ está activo por defecto; también permite GA4 vía variable de entorno.
const hasGoogleTags = true;

const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  ...(isProd ? [] : ["'unsafe-eval'"]),
  ...(hasGoogleTags
    ? ["https://www.googletagmanager.com", "https://*.googletagmanager.com"]
    : []),
].join(" ");

const imgSrc = [
  "'self'",
  "data:",
  "blob:",
  ...(hasGoogleTags
    ? [
        "https://www.google-analytics.com",
        "https://*.google-analytics.com",
        "https://www.googletagmanager.com",
        "https://*.g.doubleclick.net",
      ]
    : []),
].join(" ");

const connectSrc = [
  "'self'",
  ...(hasGoogleTags
    ? [
        "https://www.google-analytics.com",
        "https://*.google-analytics.com",
        "https://analytics.google.com",
        "https://*.analytics.google.com",
        "https://www.googletagmanager.com",
        "https://*.googletagmanager.com",
        "https://*.g.doubleclick.net",
      ]
    : []),
].join(" ");

const frameSrc = hasGoogleTags
  ? ["'self'", "https://www.googletagmanager.com"].join(" ")
  : "'none'";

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
  `frame-src ${frameSrc}`,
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
    minimumCacheTTL: 31536000,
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
