import { CierreWhatsApp } from "@/components/sections/CierreWhatsApp";
import { EspecialidadesGrid } from "@/components/sections/EspecialidadesGrid";
import { PerfilHero } from "@/components/sections/PerfilHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsAppFloating } from "@/components/whatsapp/WhatsAppFloating";
import { quienesSomos } from "@/content/quienes-somos";
import { site } from "@/content/site";
import { abogadoId, estudioId, metadataPagina } from "@/lib/seo";

export const metadata = metadataPagina({
  titulo: quienesSomos.seo.title,
  descripcion: quienesSomos.seo.description,
  ruta: "/quienes-somos",
  imagen: "quienes-somos",
  tipo: "profile",
  tituloCompleto: true,
});

// JSON-LD Person (CLAUDE.md): el titular del estudio, con su formación y el estudio donde trabaja
const personaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": abogadoId,
  name: site.abogado.nombre,
  jobTitle: "Abogado",
  description: quienesSomos.parrafos[0],
  image: new URL(site.abogado.foto.src, site.url).toString(),
  url: new URL("/quienes-somos", site.url).toString(),
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad Nacional de La Plata",
  },
  knowsAbout: quienesSomos.especialidades.map((e) => e.texto),
  worksFor: { "@type": "LegalService", "@id": estudioId, name: site.nombre },
};

export default function QuienesSomosPage() {
  return (
    <>
      <PerfilHero
        antetitulo={quienesSomos.antetitulo}
        parrafos={quienesSomos.parrafos}
      />
      <EspecialidadesGrid
        id="especialidades"
        titulo={quienesSomos.especialidadesTitulo}
        items={quienesSomos.especialidades}
      />
      <CierreWhatsApp
        ctaTexto={quienesSomos.ctaTexto}
        mensaje={site.whatsapp.mensajeGenerico}
        area="general"
      />
      <WhatsAppFloating
        mensaje={site.whatsapp.mensajeGenerico}
        area="general"
      />

      <JsonLd data={personaJsonLd} />
    </>
  );
}
