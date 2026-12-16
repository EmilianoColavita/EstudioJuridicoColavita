import type { ComponentType } from "react";
import type { Imagen } from "../site";
import ViolacionIntimidadWhatsApp from "./violacion-a-la-intimidad-por-whatsapp.mdx";

export type Post = {
  slug: string;
  categoria: string;
  titulo: string;
  resumen: string;
  seo: { title: string; description: string };
  imagen: Imagen;
  /** Fecha ISO (AAAA-MM-DD). Opcional: sin fecha confirmada no se muestra ni se informa a Google. */
  fecha?: string;
  Contenido: ComponentType;
};

// Artículos, del más nuevo al más viejo. Para sumar uno: el .mdx en esta carpeta + su ficha acá.
// Las páginas no leen esto directo, sino getPosts() (lib/publicaciones.ts).
export const posts: Post[] = [
  {
    // Textos del brief, sección 8 (se corrigió la errata "circumstantial")
    slug: "violacion-a-la-intimidad-por-whatsapp",
    categoria: "Jurisprudencia",
    titulo: "Violación a la Intimidad por WhatsApp",
    resumen:
      "Caso paradigmático sobre derechos personalísimos en el mundo digital. Una demanda por acceso ilegítimo a conversaciones privadas llevó a una sentencia histórica sobre la protección de la intimidad.",
    // TODO paso 7: revisar title/description con el cliente (el brief no los define)
    seo: {
      title: "Violación a la intimidad por WhatsApp: fallo de Cámara",
      description:
        "Leer el WhatsApp Web que otra persona dejó abierto viola su intimidad. La Cámara revocó el fallo en parte y ordenó indemnizar el daño moral y psicológico.",
    },
    imagen: {
      src: "/images/publicaciones/notebook-entreabierta.jpg",
      alt: "Notebook entreabierta con el teclado iluminado en la oscuridad",
      width: 1024,
      height: 683,
    },
    // TODO: pedirle al cliente la fecha de la sentencia o de publicación
    Contenido: ViolacionIntimidadWhatsApp,
  },
];

// Textos de la página /publicaciones
export const publicaciones = {
  seo: {
    title: "Artículos, jurisprudencia y publicaciones",
    description:
      "Casos, sentencias y publicaciones del Dr. Francisco Valentín Colavita, abogado en La Plata. Estudio Jurídico Colavita.",
  },
  titulo: "Artículos, jurisprudencia y publicaciones",
  volver: "Publicaciones",
  leerArticulo: "Leer el artículo",
  verLibro: "Ver el libro",
  // TODO: el brief no define un CTA para estas páginas; se usa el del Home
  ctaTexto: "Iniciá el análisis de tu caso hoy mismo",
};
