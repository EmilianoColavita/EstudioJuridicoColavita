import type { Imagen } from "../site";

// Libro del Dr. (brief, sección 8). Se corrigió el nombre "Nicklas Luhman" → "Niklas Luhmann".
export const libro = {
  slug: "farandulitica",
  categoria: "Libro · 2016",
  anio: "2016",
  titulo: "Farandulítica",
  subtitulo: "Entretenimiento Político",
  autor: "Francisco Colavita",
  // Para la tarjeta del listado: primera parte de la descripción del brief
  resumen:
    "Un análisis profundo sobre la construcción de sentido de la política a través del entretenimiento televisivo en Argentina.",
  descripcion: [
    "Obra publicada en 2016 por Francisco Colavita, enmarcada en el periodismo narrativo argumentativo y la crónica contemporánea, que aporta al campo de las ciencias políticas y la comunicación social un análisis profundo sobre la construcción de sentido de la política a través del entretenimiento televisivo en Argentina.",
    "A lo largo de cuatro capítulos (“La Neo Televisión”, “Sobre la construcción de sentido”, “Sentidos en torno a la persuasión” y “Los sentidos del marketing político”), el libro examina el fenómeno de la espectacularización de la política desde la década de los noventa hasta las contiendas electorales de 2001, 2009 y 2015 en programas masivos como Videomatch, Showmatch y el segmento “Gran Cuñado”, articulando marcos teóricos de Umberto Eco, Antonio Gramsci, Chantal Mouffe, Niklas Luhmann y Eliseo Verón.",
  ],
  cita: "(...) la pantalla chica muta, se transforma a las demandas de su público y también lo hacen los políticos en sus prácticas cotidianas, y hoy se los puede ver, incluso, bailando en un programa de 30 puntos de rating.",
  seo: {
    title: "Farandulítica: Entretenimiento Político, de Francisco Colavita",
    description:
      "Leé o descargá el libro de Francisco Colavita sobre la política argentina y el entretenimiento televisivo, de los noventa a las elecciones de 2015.",
  },
  // Tapa extraída del PDF original
  tapa: {
    src: "/images/publicaciones/farandulitica-tapa.jpg",
    alt: "Tapa del libro Farandulítica: Entretenimiento Político, de Francisco Colavita, con un televisor antiguo",
    width: 581,
    height: 895,
  } satisfies Imagen,
  pdf: {
    src: "/docs/farandulitica.pdf",
    leer: "Leer online",
    descargar: "Descargar PDF",
    detalle: "PDF · 1,3 MB",
  },
};
