import type { Metadata } from "next";
import { PublicacionCard } from "@/components/publicaciones/PublicacionCard";
import { CierreWhatsApp } from "@/components/sections/CierreWhatsApp";
import { Container } from "@/components/ui/Container";
import { FondoLuz } from "@/components/ui/FondoLuz";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { WhatsAppFloating } from "@/components/whatsapp/WhatsAppFloating";
import { publicaciones } from "@/content/publicaciones";
import { libro } from "@/content/publicaciones/libro";
import { site } from "@/content/site";
import { retraso } from "@/lib/animaciones";
import { getPosts } from "@/lib/publicaciones";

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

export default async function PublicacionesPage() {
  const posts = await getPosts();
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

          <ul
            className="hero-entrada mt-12 grid gap-6 sm:mt-16 md:grid-cols-2"
            style={retraso(600)}
          >
            {posts.map((post) => (
              <li key={post.slug}>
                <PublicacionCard
                  href={`/publicaciones/${post.slug}`}
                  categoria={post.categoria}
                  titulo={post.titulo}
                  resumen={post.resumen}
                  imagen={post.imagen}
                  accion={publicaciones.leerArticulo}
                />
              </li>
            ))}
            <li>
              <PublicacionCard
                href={`/publicaciones/${libro.slug}`}
                categoria={libro.categoria}
                titulo={`${libro.titulo}: ${libro.subtitulo}`}
                resumen={libro.resumen}
                imagen={libro.tapa}
                accion={publicaciones.verLibro}
                formato="tapa"
              />
            </li>
          </ul>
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
