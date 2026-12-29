import type { MetadataRoute } from "next";
import { SITE } from "../lib/site.ts";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — ${SITE.tagline}`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0d0708",
    theme_color: "#C11D1F",
    lang: "es",
    icons: [
      {
        src: "/images/nyuk-hub-logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
