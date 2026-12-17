import Image from "next/image";
import { AreasBands } from "@/components/sections/AreasBands";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { InstagramBlock } from "@/components/sections/InstagramBlock";
import { LawyerBlock } from "@/components/sections/LawyerBlock";
import { UltimasPublicaciones } from "@/components/sections/UltimasPublicaciones";
import { GoogleReviewsBadge } from "@/components/trust/GoogleReviewsBadge";
import { Container } from "@/components/ui/Container";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { WhatsAppFloating } from "@/components/whatsapp/WhatsAppFloating";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { metadataPagina } from "@/lib/seo";
import fondoCatedral from "../../public/images/background-catedral.jpg";

export const metadata = metadataPagina({
  titulo: home.seo.title,
  descripcion: home.seo.description,
  ruta: "/",
  imagen: "inicio",
  tituloCompleto: true,
});

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-gold/40 bg-navy text-white">
        {/*
          Equivalente optimizado a background-size: cover.
          - Celular/tablet: la foto ocupa todo y el texto va encima con un velo navy.
          - Escritorio (xl+): la foto arranca más a la derecha y se ancla a la derecha,
            así la Catedral queda siempre a la derecha del texto y nunca debajo.
        */}
        {/* .hero-fondo: arranca borrosa y se aclara mientras se escribe el título (ver globals.css) */}
        <div
          aria-hidden="true"
          className="hero-fondo absolute inset-0 -z-20 xl:left-[18%]"
        >
          <Image
            src={fondoCatedral}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            quality={90}
            sizes="(min-width: 1280px) 82vw, 100vw"
            placeholder="blur"
            className="object-cover object-[72%_center] xl:object-right"
          />
        </div>
        {/* Degradado oscuro: velo parejo en celular; en escritorio, solo del lado izquierdo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-navy/75 xl:bg-transparent xl:bg-linear-to-r xl:from-navy xl:from-20% xl:via-navy/60 xl:via-40% xl:to-transparent xl:to-60%"
        />

        <Container className="flex min-h-[32rem] flex-col justify-center py-16 sm:min-h-[36rem] lg:py-24">
          <div className="flex flex-col gap-6 xl:max-w-[32rem] 2xl:max-w-3xl">
            {/* Animación de entrada solo con CSS (ver .hero-* en globals.css) */}
            <h1 className="hero-barrido font-serif text-4xl leading-tight text-balance sm:text-5xl 2xl:text-6xl">
              {site.nombre}
            </h1>
            <GoldDivider className="hero-linea [--retraso:700ms]" />
            <p className="hero-entrada max-w-2xl text-lg leading-relaxed text-white/85 [--retraso:800ms]">
              {home.hero.texto}
            </p>
            <div className="hero-entrada pt-2 [--retraso:1000ms]">
              <WhatsAppButton
                mensaje={site.whatsapp.mensajeGenerico}
                area="general"
                ubicacion="hero"
                variant="dorado"
                className="w-full sm:w-auto"
              >
                {home.hero.ctaTexto}
              </WhatsAppButton>
            </div>
            <div className="hero-entrada flex justify-center [--retraso:1150ms] sm:justify-start">
              <GoogleReviewsBadge />
            </div>
          </div>
        </Container>
      </section>
      <AreasBands
        id="servicios"
        titulo={home.servicios.titulo}
        ctaTexto={home.servicios.ctaTexto}
        items={home.servicios.items}
      />
      <CoverageMap id="cobertura" contenido={home.cobertura} />
      <LawyerBlock id="dr-colavita" contenido={home.drColavita} />
      <UltimasPublicaciones id="publicaciones" contenido={home.publicaciones} />
      <InstagramBlock id="instagram" contenido={home.instagram} />
      <WhatsAppFloating
        mensaje={site.whatsapp.mensajeGenerico}
        area="general"
      />
    </>
  );
}
