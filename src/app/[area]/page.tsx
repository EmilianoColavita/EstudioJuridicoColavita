import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { WhatsAppFloating } from "@/components/whatsapp/WhatsAppFloating";
import { areas, getArea } from "@/content/areas";
import { metadataPagina } from "@/lib/seo";

// Solo existen las áreas del registro: cualquier otra dirección da 404
export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[area]">): Promise<Metadata> {
  const area = getArea((await params).area);
  if (!area) return {};
  return metadataPagina({
    titulo: area.seo.title,
    descripcion: area.seo.description,
    ruta: `/${area.slug}`,
    imagen: area.slug,
  });
}

export default async function AreaPage({ params }: PageProps<"/[area]">) {
  const area = getArea((await params).area);
  if (!area) notFound();

  return (
    <>
      <SectionRenderer area={area} />
      <WhatsAppFloating mensaje={area.whatsappMensaje} area={area.slug} />
    </>
  );
}
