import Image from "next/image";
import { Matricula } from "@/components/ui/Matricula";
import { site } from "@/content/site";

const { abogado } = site;

// Firma del Dr. en el cierre de las páginas: avatar redondo con borde dorado + nombre, títulos y matrículas.
export function LawyerCard() {
  return (
    <div className="flex items-center gap-4 text-left sm:gap-5">
      <span className="relative size-20 shrink-0 overflow-hidden rounded-full border-2 border-gold bg-navy-soft ring-4 ring-gold/15 sm:size-24">
        <Image
          src={abogado.avatar.src}
          alt={abogado.avatar.alt}
          fill
          sizes="96px"
          quality={90}
          className="object-cover"
        />
      </span>
      <p className="flex flex-col gap-0.5">
        <span className="font-serif text-xl text-white sm:text-2xl">
          {abogado.nombre}
        </span>
        <span className="text-sm text-white/75">{abogado.titulos}</span>
        <span className="font-serif text-sm text-gold italic">
          <Matricula />
        </span>
      </p>
    </div>
  );
}
