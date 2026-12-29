import Script from "next/script";
import { SITE } from "@/lib/site";

/**
 * Carga Google Analytics 4 únicamente cuando NEXT_PUBLIC_GA_MEASUREMENT_ID
 * tiene un ID válido (G-XXXXXXXXXX). Sin ID configurado no emite peticiones ni cookies.
 */
export function Analytics() {
  const gaId = SITE.gaMeasurementId;
  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
