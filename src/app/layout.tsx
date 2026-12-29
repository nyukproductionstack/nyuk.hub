import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { LanguageProvider } from "@/lib/i18n";
import { Analytics, AnalyticsNoscript } from "@/components/Analytics";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// Fuentes locales OFL (public/fonts/)
const archivoBlack = localFont({
  src: "../../public/fonts/archivo-black/archivo-black-regular.woff2",
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

const anton = localFont({
  src: "../../public/fonts/anton/anton-regular.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const oswald = localFont({
  src: [
    { path: "../../public/fonts/oswald/oswald-500.woff2", weight: "500" },
    { path: "../../public/fonts/oswald/oswald-600.woff2", weight: "600" },
    { path: "../../public/fonts/oswald/oswald-700.woff2", weight: "700" },
  ],
  variable: "--font-oswald",
  display: "swap",
});

const bungee = localFont({
  src: "../../public/fonts/bungee/bungee-regular.woff2",
  weight: "400",
  variable: "--font-bungee",
  display: "swap",
});

const sedgwick = localFont({
  src: "../../public/fonts/sedgwick-ave-display/sedgwick-ave-display-regular.woff2",
  weight: "400",
  variable: "--font-sedgwick",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#C11D1F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  icons: {
    icon: [{ url: "/images/nyuk-hub-logo.png", type: "image/png" }],
    apple: "/images/nyuk-hub-logo.png",
  },
  title: {
    default: `${SITE.name} — Software, automatización e IA para empresas`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Creamos software a medida, plataformas web, apps móviles y automatizaciones con IA para escalar tu negocio. Agenda una llamada de 30 minutos.",
  keywords: [
    "software a medida",
    "desarrollo web",
    "automatización con IA",
    "agencia tecnológica",
    "apps móviles",
    "diseño UX/UI",
    "arquitectura cloud y APIs",
    "consultoría tecnológica",
    "nyuk.hub",
  ],
  openGraph: {
    type: "website",
    locale: SITE.locale,
    alternateLocale: ["en_US"],
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Software, automatización e IA para empresas`,
    description:
      "Creamos software a medida, plataformas web, apps móviles y automatizaciones con IA para escalar tu negocio. Agenda una llamada de 30 minutos.",
    images: [
      {
        url: "/images/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "nyuk.hub — Impulsa tu negocio al siguiente nivel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Software, automatización e IA para empresas`,
    description:
      "Creamos software a medida, plataformas web, apps móviles y automatizaciones con IA para escalar tu negocio.",
    images: ["/images/og-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(SITE.gscVerification || SITE.bingVerification
    ? {
        verification: {
          ...(SITE.gscVerification ? { google: SITE.gscVerification } : {}),
          ...(SITE.bingVerification
            ? { other: { "msvalidate.01": SITE.bingVerification } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${archivoBlack.variable} ${anton.variable} ${oswald.variable} ${bungee.variable} ${sedgwick.variable}`}
    >
      <body className="min-h-screen bg-red-canvas text-on-red antialiased selection:bg-paper selection:text-red-ink">
        <AnalyticsNoscript />
        <LanguageProvider>
          <MotionProvider>
            <a
              href="#contenido-principal"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-paper focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-red-ink focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              Saltar al contenido principal
            </a>
            <Navbar />
            <main id="contenido-principal" tabIndex={-1} className="relative z-10 focus:outline-none">
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
          </MotionProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
