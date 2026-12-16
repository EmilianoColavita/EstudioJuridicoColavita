import type { AreaSlug } from "./areas";
import { quienesSomos } from "./quienes-somos";
import type { Imagen } from "./site";

// Textos del Home.
// - Hero: versión abreviada del brief, acordada con Emiliano.
// - Servicios: textos del mockup de tarjetas que pasó Emiliano (reemplazan a los del brief).
// - Dr. Colavita: sale de quienes-somos.ts.
// - Cobertura: textos del mockup de Emiliano; antetítulo y texto basados en "Cobertura nacional" del brief.
export const home = {
  // TODO: revisar con el cliente (el brief no los define)
  seo: {
    title: "Estudio Jurídico Colavita | Abogados en La Plata",
    description:
      "Abogados en La Plata: accidentes de tránsito, derecho laboral y ART, civil y comercial, y ciudadanías italiana y española. Atendemos en todo el país.",
  },

  cobertura: {
    antetitulo: "Cobertura nacional",
    titulo: "Atendemos en todo el país",
    texto:
      "Desde nuestro estudio en La Plata brindamos asesoramiento legal especializado en todo el país.",
    lema: "Acompañamos a nuestros clientes en toda Argentina",
    sedeTexto: "La Plata",
    // Imagen generada con IA por Emiliano
    fondo: {
      src: "/images/fondo-edificio-tribunales.jpg",
      alt: "",
      width: 2048,
      height: 768,
    },
  },

  // Bio y especialidades: se editan en quienes-somos.ts (misma fuente que la página Quiénes somos)
  drColavita: {
    antetitulo: quienesSomos.antetitulo,
    parrafos: quienesSomos.parrafos,
    especialidadesTitulo: quienesSomos.especialidadesTitulo,
    especialidades: quienesSomos.especialidades,
    ctaTexto: "Conocé más sobre el Dr. Colavita",
    ctaHref: "/quienes-somos",
  },

  publicaciones: {
    titulo: "Artículos, jurisprudencia y publicaciones",
    ctaTexto: "Ver todas las publicaciones",
    maxArticulos: 3,
  },

  // Brief, sección 7
  instagram: {
    titulo: "Estamos en redes sociales",
    ctaTexto: "Ver perfil en Instagram",
  },

  hero: {
    texto:
      "Asesoramiento y representación legal integral, con dedicación, profesionalismo y transparencia. Desde La Plata y con alcance en todo el país: estés donde estés, tu caso queda en manos de especialistas.",
    ctaTexto: "Iniciá el análisis de tu caso hoy mismo",
  },

  // Fotos: Unsplash License (fuentes en docs/creditos-imagenes.md). Sin `imagen`, la banda muestra el ícono del área.
  servicios: {
    titulo: "Nuestros servicios principales",
    ctaTexto: "Leer más",
    items: [
      {
        slug: "accidentes-de-transito",
        titulo: "Siniestros",
        subtitulo: "Abogado de Accidentes de Tránsito en La Plata",
        texto: "Reclamos contra aseguradoras e indemnización por siniestros.",
        imagen: {
          src: "/images/areas/auto-chocado-ia-oscura.jpg",
          alt: "Auto con el frente dañado tras un choque en la calle",
          width: 1920,
          height: 1072,
        },
      },
      {
        slug: "derecho-civil-y-comercial",
        titulo: "Civil y Comercial",
        subtitulo: "Abogado Civil y Comercial en La Plata",
        texto:
          "Daños y perjuicios – Incumplimientos contractuales – Reclamos económicos.",
        imagen: {
          src: "/images/areas/derecho-civil-y-comercial.jpg",
          alt: "Martillo de juez de madera junto a un libro sobre un escritorio oscuro",
          width: 1600,
          height: 1067,
        },
      },
      {
        slug: "derecho-laboral",
        titulo: "Derecho Laboral y ART",
        subtitulo: "Abogado Laboral en La Plata",
        texto: "Reclamos a ART, por despido e indemnización laboral.",
        imagen: {
          src: "/images/areas/derecho-laboral.jpg",
          alt: "Trabajador con casco y protección auditiva en una obra en construcción",
          width: 1600,
          height: 1067,
        },
      },
      {
        slug: "ciudadanias-italiana-y-espanola",
        titulo: "Ciudadanía Española e Italiana",
        subtitulo: "Ciudadanía Española e Italiana en La Plata",
        texto: "Te acompañamos en el camino para obtener tu ciudadanía.",
        imagen: {
          src: "/images/areas/banderas-italia-espana-ia.jpg",
          alt: "Banderas de España e Italia flameando contra el cielo",
          width: 2048,
          height: 768,
        },
        // Corrido a la izquierda para que se vea la bandera de Italia completa
        encuadre: "25% center",
      },
    ] satisfies {
      slug: AreaSlug;
      titulo: string;
      subtitulo: string;
      texto: string;
      imagen?: Imagen;
      encuadre?: string;
    }[],
  },
};
