import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// El mockup de Vercel no se bloquea acá sino con el header noindex (next.config.ts):
// Google tiene que poder entrar para leerlo.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
