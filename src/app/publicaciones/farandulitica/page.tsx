import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, Download } from "lucide-react";
import { VolverAPublicaciones } from "@/components/publicaciones/VolverAPublicaciones";
import { CierreWhatsApp } from "@/components/sections/CierreWhatsApp";
import { Container } from "@/components/ui/Container";
import { FondoLuz } from "@/components/ui/FondoLuz";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsAppFloating } from "@/components/whatsapp/WhatsAppFloating";
import { publicaciones } from "@/content/publicaciones";
import { libro } from "@/content/publicaciones/libro";
import { site } from "@/content/site";
import { retraso } from "@/lib/animaciones";

const url = `/publicaciones/${libro.slug}`;

export const metadata: Metadata = {
  title: { absolute: libro.seo.title },
  description: libro.seo.description,
  alternates: { canonical: url },
  openGraph: {
    title: libro.seo.title,
    description: libro.seo.description,
    url,
    images: [libro.tapa.src],
  },
};

const boton =
  "inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-gold px-7 py-3 font-semibold transition";

export default function LibroPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white">
        <FondoLuz luz="izquierda" />
        <Container className="py-10 sm:py-16">
          <VolverAPublicaciones />
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[4fr_7fr] lg:gap-16">
            <Image
              src={libro.tapa.src}
              alt={libro.tapa.alt}
              width={libro.tapa.width}
              height={libro.tapa.height}
              priority
              quality={90}
              sizes="(min-width: 1024px) 380px, 288px"
              className="hero-entrada mx-auto w-full max-w-72 rounded-sm border border-white/15 lg:max-w-none"
              style={retraso(100)}
            />
            <div>
              <p
                className="hero-entrada text-xs font-semibold tracking-[0.16em] text-gold uppercase"
                style={retraso(300)}
              >
                {libro.categoria}
              </p>
              <h1 className="mt-3 font-serif">
                <span className="hero-barrido block text-4xl leading-tight sm:text-5xl lg:text-6xl">
                  {libro.titulo}
                </span>
                <span
                  className="hero-entrada mt-2 block text-xl text-gold italic sm:text-2xl"
                  style={retraso(700)}
                >
                  {libro.subtitulo}
                </span>
              </h1>
              <div
                className="hero-entrada mt-8 flex flex-col gap-4 leading-relaxed text-white/80"
                style={retraso(900)}
              >
                {libro.descripcion.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <blockquote
                className="hero-entrada mt-8 border-l-2 border-gold pl-5 font-serif text-lg leading-relaxed text-white/90 italic"
                style={retraso(1000)}
              >
                “{libro.cita}”
              </blockquote>
              <div
                className="hero-entrada mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
                style={retraso(1100)}
              >
                <a
                  href={libro.pdf.src}
                  target="_blank"
                  className={`${boton} bg-gold text-navy hover:brightness-110`}
                >
                  <BookOpen className="size-5" aria-hidden="true" />
                  {libro.pdf.leer}
                </a>
                <a
                  href={libro.pdf.src}
                  download
                  className={`${boton} text-gold hover:bg-gold hover:text-navy`}
                >
                  <Download className="size-5" aria-hidden="true" />
                  {libro.pdf.descargar}
                </a>
                <span className="text-center text-sm text-white/60 sm:ml-2">
                  {libro.pdf.detalle}
                </span>
              </div>
            </div>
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

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Book",
          name: `${libro.titulo}: ${libro.subtitulo}`,
          author: { "@type": "Person", name: site.abogado.nombre },
          datePublished: libro.anio,
          inLanguage: "es-AR",
          image: new URL(libro.tapa.src, site.url).toString(),
          url: new URL(url, site.url).toString(),
        }}
      />
    </>
  );
}
