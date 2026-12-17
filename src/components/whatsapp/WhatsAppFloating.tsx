"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { WhatsAppLink } from "./WhatsAppLink";

/*
  Solo en celular: en escritorio el CTA ya está visible en el hero.
  Va en cada página (no en el layout) porque el mensaje depende del área.
  Se esconde mientras hay un botón grande de WhatsApp en pantalla, para no taparlo ni repetirlo.
  Sin JS queda siempre visible.
*/
export function WhatsAppFloating({
  mensaje,
  area,
}: {
  mensaje: string;
  area: string;
}) {
  const [oculto, setOculto] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const enPantalla = new Set<Element>();
    const observer = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) enPantalla.add(e.target);
        else enPantalla.delete(e.target);
      }
      setOculto(enPantalla.size > 0);
    });
    document
      .querySelectorAll("[data-cta-whatsapp]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <WhatsAppLink
      mensaje={mensaje}
      area={area}
      ubicacion="flotante"
      aria-label="Escribinos por WhatsApp"
      className={`boton-relieve boton-verde fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full transition-[opacity,scale,visibility] duration-300 md:hidden ${
        oculto ? "invisible scale-75 opacity-0" : ""
      }`}
    >
      <WhatsAppIcon className="size-7" />
    </WhatsAppLink>
  );
}
