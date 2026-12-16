import { Star } from "lucide-react";
import { GoogleIcon } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";

/*
  Link al perfil de Google con 5 estrellas fijas: el puntaje real era 5,0 en diciembre de 2026.
  Si baja, actualizar las estrellas. Sin cantidad de opiniones, para no mostrar un número viejo
  (leerlo en vivo requiere la API de Google, que pide tarjeta).
*/
export function GoogleReviewsBadge() {
  return (
    <a
      href={site.googlePerfilUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="5 estrellas en Google. Ver opiniones en Google"
      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-navy shadow-sm transition hover:shadow-md sm:gap-3"
    >
      <GoogleIcon className="size-5 shrink-0" />
      <span className="flex shrink-0 gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className="size-4 fill-gold text-gold"
            strokeWidth={1}
          />
        ))}
      </span>
      <span className="font-medium whitespace-nowrap">
        Ver opiniones en Google
      </span>
    </a>
  );
}
