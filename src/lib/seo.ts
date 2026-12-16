import type { Metadata } from "next";
import { site } from "@/content/site";

const urlAbsoluta = (ruta: string) => new URL(ruta, site.url).toString();

/*
  Metadata completa de una página. Todas la usan: en Next, el openGraph de una página REEMPLAZA
  al del layout (no se mezclan), así que sitio, idioma e imagen se repiten acá.
  `imagen`: nombre de la imagen para compartir, generada en app/og/[imagen]/route.tsx.
*/
export function metadataPagina({
  titulo,
  descripcion,
  ruta,
  imagen,
  tipo = "website",
  tituloCompleto = false,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
  imagen: string;
  tipo?: "website" | "article" | "profile";
  /** true: el título va tal cual, sin agregarle el nombre del estudio */
  tituloCompleto?: boolean;
}): Metadata {
  const images = [
    { url: `/og/${imagen}.png`, width: 1200, height: 630, alt: titulo },
  ];
  return {
    title: tituloCompleto ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      title: titulo,
      description: descripcion,
      url: ruta,
      type: tipo,
      locale: "es_AR",
      siteName: site.nombre,
      images,
    },
    twitter: { card: "summary_large_image" },
  };
}

// Identificadores para que Google una los datos del estudio y del Dr. entre páginas
export const estudioId = `${site.url}/#estudio`;
export const abogadoId = `${site.url}/#abogado`;

// Ficha del estudio: va en todas las páginas (layout). Sin AggregateRating: Google no admite
// reseñas propias para negocios locales y puede penalizar.
export const estudioJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": estudioId,
  name: site.nombre,
  url: site.url,
  logo: urlAbsoluta(site.logo.src),
  image: urlAbsoluta("/og/inicio.png"),
  telephone: `+${site.whatsapp.numero}`,
  email: site.contacto.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "La Plata",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  // Centro de La Plata: el estudio no publica una dirección exacta
  geo: {
    "@type": "GeoCoordinates",
    latitude: -34.9214,
    longitude: -57.9545,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: site.contacto.abre,
    closes: site.contacto.cierra,
  },
  areaServed: [
    { "@type": "City", name: "La Plata" },
    { "@type": "Country", name: "Argentina" },
  ],
  hasMap: site.googlePerfilUrl,
  sameAs: [site.redes.instagram, site.redes.facebook],
  founder: { "@id": abogadoId, "@type": "Person", name: site.abogado.nombre },
};
