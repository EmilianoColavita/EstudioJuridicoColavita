import type { Metadata } from "next";
import { PublicacionesGrid } from "@/components/publicaciones/PublicacionesGrid";
import { CierreWhatsApp } from "@/components/sections/CierreWhatsApp";
import { Container } from "@/components/ui/Container";
import { FondoLuz } from "@/components/ui/FondoLuz";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { WhatsAppFloating } from "@/components/whatsapp/WhatsAppFloating";
import { publicaciones } from "@/content/publicaciones";
import { site } from "@/content/site";
import { retraso } from "@/lib/animaciones";

export const metadata: Metadata = {
  title: publicaciones.seo.title,
  description: publicaciones.seo.description,
  alternates: { canonical: "/publicaciones" },
  openGraph: {
    title: publicaciones.seo.title,
    description: publicaciones.seo.description,
    url: "/publicaciones",
  },
};

export default function PublicacionesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white">
        <FondoLuz luz="centro" />
        <Container className="py-14 sm:py-20">
          <div className="flex flex-col items-center gap-6 text-center">
            <h1 className="hero-barrido max-w-3xl font-serif text-4xl leading-tight text-balance sm:text-5xl">
              {publicaciones.titulo}
            </h1>
            <GoldDivider className="hero-linea" style={retraso(500)} />
          </div>

          <div className="hero-entrada mt-12 sm:mt-16" style={retraso(600)}>
            <PublicacionesGrid titulo="h2" />
          </div>
        </Container>
      </section>
      <CierreWhatsApp
        ctaTexto={publicaciones.ctaTexto}
        mensaje={site.whatsapp.mensajeGenerico}
        area="general"
      />
      <WhatsAppFloating
        mensaje={site.whatsapp.mensajeGenerico}
        area="general"
      />
    </>
  );
}
