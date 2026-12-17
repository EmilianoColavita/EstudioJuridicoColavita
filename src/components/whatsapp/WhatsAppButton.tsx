import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import type { UbicacionWhatsApp } from "@/lib/whatsapp";
import { WhatsAppLink } from "./WhatsAppLink";

const variantes = {
  // Texto navy sobre el verde: el blanco no llega al contraste mínimo
  verde: "boton-relieve boton-verde",
  // Variante de marca (en prueba): dorado con texto navy
  dorado: "boton-relieve boton-dorado",
};

export function WhatsAppButton({
  mensaje,
  area,
  ubicacion,
  children,
  variant = "verde",
  className = "",
}: {
  mensaje: string;
  area: string;
  ubicacion: UbicacionWhatsApp;
  children: React.ReactNode;
  variant?: keyof typeof variantes;
  className?: string;
}) {
  return (
    // after: hueco igual al del ícono, para que en celular (texto en 2 renglones) quede centrado
    <WhatsAppLink
      mensaje={mensaje}
      area={area}
      ubicacion={ubicacion}
      data-cta-whatsapp=""
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-6 py-3 text-center text-base font-semibold transition duration-300 max-[30rem]:gap-2 max-[30rem]:px-5 max-[30rem]:after:size-6 max-[30rem]:after:shrink-0 max-[30rem]:after:content-[""] ${variantes[variant]} ${className}`}
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="text-balance">{children}</span>
    </WhatsAppLink>
  );
}
