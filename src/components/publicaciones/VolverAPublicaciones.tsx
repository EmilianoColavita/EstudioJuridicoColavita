import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { publicaciones } from "@/content/publicaciones";

export function VolverAPublicaciones() {
  return (
    <Link
      href="/publicaciones"
      className="group inline-flex items-center gap-2 py-2 text-sm text-white/75 transition-colors hover:text-gold"
    >
      <ArrowLeft
        className="size-4 transition-transform group-hover:-translate-x-1"
        aria-hidden="true"
      />
      {publicaciones.volver}
    </Link>
  );
}
