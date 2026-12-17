import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { VolverAPublicaciones } from "@/components/publicaciones/VolverAPublicaciones";
import { CierreWhatsApp } from "@/components/sections/CierreWhatsApp";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsAppFloating } from "@/components/whatsapp/WhatsAppFloating";
import { publicaciones } from "@/content/publicaciones";
import { site } from "@/content/site";
import { retraso } from "@/lib/animaciones";
import { getPost, getPosts } from "@/lib/publicaciones";
import { abogadoId, estudioId, metadataPagina } from "@/lib/seo";

// Solo existen los artículos publicados: cualquier otra dirección da 404
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/publicaciones/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return metadataPagina({
    titulo: post.seo.title,
    descripcion: post.seo.description,
    ruta: `/publicaciones/${post.slug}`,
    imagen: post.slug,
    tipo: "article",
    tituloCompleto: true,
  });
}

export default async function ArticuloPage({
  params,
}: PageProps<"/publicaciones/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const { Contenido } = post;

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden bg-navy text-white">
          <Image
            src={post.imagen.src}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="hero-fondo -z-20 object-cover object-[50%_60%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/75 to-navy/50"
          />
          <Container className="py-10 sm:py-16">
            <div className="mx-auto flex max-w-3xl flex-col items-start">
              <VolverAPublicaciones />
              <p
                className="hero-entrada mt-10 text-xs font-semibold tracking-[0.16em] text-gold uppercase sm:mt-16"
                style={retraso(200)}
              >
                {post.categoria}
              </p>
              <h1 className="hero-barrido mt-3 font-serif text-4xl leading-tight text-balance sm:text-5xl">
                {post.titulo}
              </h1>
              <p
                className="hero-entrada mt-6 text-lg leading-relaxed text-white/85"
                style={retraso(700)}
              >
                {post.resumen}
              </p>
            </div>
          </Container>
        </header>

        {/*
          Cuerpo sobre navy, a continuación del encabezado (la foto se funde con el fondo).
          El primer párrafo va destacado y el último (la firma del abogado), en un recuadro dorado.
        */}
        <div className="relative isolate bg-navy text-white">
          <Container className="pt-10 pb-20 sm:pt-14 sm:pb-28">
            <div className="mx-auto max-w-3xl [&>h2:first-child+p]:text-xl [&>h2:first-child+p]:text-white/95 [&>p:last-child]:mt-14 [&>p:last-child]:mb-0 [&>p:last-child]:rounded-2xl [&>p:last-child]:border [&>p:last-child]:border-gold/40 [&>p:last-child]:bg-navy-soft/30 [&>p:last-child]:p-6 [&>p:last-child]:text-center [&>p:last-child]:text-balance">
              <Contenido />
            </div>
          </Container>
        </div>
      </article>

      <CierreWhatsApp
        ctaTexto={publicaciones.ctaTexto}
        mensaje={site.whatsapp.mensajeGenerico}
        area="general"
      />
      <WhatsAppFloating
        mensaje={site.whatsapp.mensajeGenerico}
        area="general"
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.titulo,
          description: post.resumen,
          image: new URL(post.imagen.src, site.url).toString(),
          mainEntityOfPage: new URL(
            `/publicaciones/${post.slug}`,
            site.url,
          ).toString(),
          inLanguage: "es-AR",
          ...(post.fecha && { datePublished: post.fecha }),
          author: {
            "@type": "Person",
            "@id": abogadoId,
            name: site.abogado.nombre,
            url: new URL("/quienes-somos", site.url).toString(),
          },
          publisher: {
            "@type": "LegalService",
            "@id": estudioId,
            name: site.nombre,
          },
        }}
      />
    </>
  );
}
