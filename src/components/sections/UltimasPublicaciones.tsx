import { PublicacionesGrid } from "@/components/publicaciones/PublicacionesGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { retraso } from "@/lib/animaciones";
import { RevealOnView } from "./RevealOnView";

// Bloque del Home: últimos artículos + el libro, con link al listado completo.
export function UltimasPublicaciones({
  id,
  contenido,
}: {
  id: string;
  contenido: { titulo: string; ctaTexto: string; maxArticulos: number };
}) {
  return (
    <section
      aria-labelledby={id}
      className="border-t border-white/10 bg-navy py-16 text-white sm:py-24"
    >
      <Container>
        <RevealOnView>
          <div className="revelar">
            <SectionTitle id={id} tone="dark">
              {contenido.titulo}
            </SectionTitle>
          </div>
          <div className="revelar" style={retraso(200)}>
            <PublicacionesGrid
              maxArticulos={contenido.maxArticulos}
              titulo="h3"
            />
          </div>
          <div
            className="revelar mt-12 flex justify-center"
            style={retraso(400)}
          >
            <Button href="/publicaciones" variant="outlineDark">
              {contenido.ctaTexto}
            </Button>
          </div>
        </RevealOnView>
      </Container>
    </section>
  );
}
