import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { FondoLuz } from "@/components/ui/FondoLuz";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { site } from "@/content/site";
import { retraso } from "@/lib/animaciones";
import { RevealOnView } from "./RevealOnView";

// Invitación al Instagram del estudio. A propósito no trae publicaciones ni carga nada de Instagram.
export function InstagramBlock({
  id,
  contenido,
}: {
  id: string;
  contenido: { titulo: string; ctaTexto: string };
}) {
  return (
    <section
      aria-labelledby={id}
      className="relative isolate overflow-hidden border-t border-white/10 bg-navy py-16 text-white sm:py-24"
    >
      <FondoLuz luz="centro" />
      <Container>
        <RevealOnView className="flex flex-col items-center text-center">
          <span className="revelar mb-6 flex size-16 items-center justify-center rounded-2xl border border-gold/60 text-gold">
            <InstagramIcon className="size-8" />
          </span>
          <div className="revelar" style={retraso(150)}>
            <SectionTitle id={id} tone="dark">
              {contenido.titulo}
            </SectionTitle>
          </div>
          <a
            href={site.redes.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="revelar -mt-2 flex flex-col items-center gap-6"
            style={retraso(300)}
          >
            <span className="font-serif text-lg text-gold italic sm:text-xl">
              {site.redes.instagramUsuario}
            </span>
            <span className="inline-flex min-h-12 items-center rounded-full border border-gold px-7 text-sm font-semibold transition-colors hover:bg-gold hover:text-navy">
              {contenido.ctaTexto}
            </span>
          </a>
        </RevealOnView>
      </Container>
    </section>
  );
}
