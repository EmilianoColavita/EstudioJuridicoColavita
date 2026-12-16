import type { MetadataRoute } from "next";
import { areas } from "@/content/areas";
import { libro } from "@/content/publicaciones/libro";
import { site } from "@/content/site";
import { getPosts } from "@/lib/publicaciones";

// Sin lastModified: solo sirve si es real, y Google ignora priority y changeFrequency.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rutas = [
    "",
    ...areas.map((a) => `/${a.slug}`),
    "/quienes-somos",
    "/publicaciones",
    ...(await getPosts()).map((p) => `/publicaciones/${p.slug}`),
    `/publicaciones/${libro.slug}`,
  ];
  return rutas.map((ruta) => ({ url: `${site.url}${ruta}` }));
}
