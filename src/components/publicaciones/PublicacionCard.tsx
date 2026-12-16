import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Imagen } from "@/content/site";

/*
  Tarjeta del listado: imagen arriba, categoría, título y resumen. Toda la tarjeta es link.
  formato "tapa": la imagen es vertical (un libro), se muestra entera sobre su versión desenfocada.
*/
export function PublicacionCard({
  href,
  categoria,
  titulo,
  resumen,
  imagen,
  accion,
  formato = "foto",
  nivel: Titulo = "h2",
}: {
  href: string;
  categoria: string;
  titulo: string;
  resumen: string;
  imagen: Imagen;
  accion: string;
  formato?: "foto" | "tapa";
  nivel?: "h2" | "h3";
}) {
  const sizes = "(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw";
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/40 bg-navy-soft/30 transition-colors hover:border-gold"
    >
      <span className="relative isolate block aspect-[16/10] overflow-hidden border-b border-gold/30 bg-navy-deep">
        <Image
          src={imagen.src}
          alt=""
          fill
          sizes={sizes}
          className={`object-cover transition duration-700 ${
            formato === "tapa"
              ? "-z-10 scale-125 opacity-40 blur-xl"
              : "group-hover:scale-105"
          }`}
        />
        {formato === "tapa" && (
          <Image
            src={imagen.src}
            alt=""
            width={imagen.width}
            height={imagen.height}
            sizes="220px"
            quality={90}
            className="absolute inset-0 m-auto h-[88%] w-auto rounded-sm border border-white/15 transition duration-700 group-hover:scale-[1.03]"
          />
        )}
      </span>
      <div className="flex flex-1 flex-col gap-3 p-7">
        <span className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
          {categoria}
        </span>
        <Titulo className="font-serif text-2xl leading-snug text-balance">
          {titulo}
        </Titulo>
        <span className="leading-relaxed text-white/75">{resumen}</span>
        <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-medium text-gold">
          {accion}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
