import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FondoLuz } from "@/components/ui/FondoLuz";
import { GoldDivider } from "@/components/ui/GoldDivider";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <FondoLuz luz="centro" />
      <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 py-20 text-center">
        <p className="font-serif text-lg text-gold italic">Error 404</p>
        <h1 className="font-serif text-4xl leading-tight text-balance sm:text-5xl">
          No encontramos esta página
        </h1>
        <GoldDivider />
        <p className="text-lg text-white/80">
          Puede que la dirección haya cambiado o tenga un error.
        </p>
        <Button href="/" variant="outlineDark" className="mt-4">
          Volver al inicio
        </Button>
      </Container>
    </section>
  );
}
