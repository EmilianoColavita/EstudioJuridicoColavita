// Datos del estudio. Todo lo marcado con TODO es placeholder: reemplazar con los datos reales del Drive.

export type Imagen = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const site = {
  nombre: "Estudio Jurídico Colavita",
  url: "https://colavitaestudiojuridico.com",

  abogado: {
    nombre: "Dr. Francisco Valentín Colavita",
    cargo: "Titular y Director del Estudio",
    // Provincial (CALP) y federal (CFALP)
    matricula: "T° 68 F° 135 CALP · T° 203 F° 33 CFALP",
    titulos: "Abogado y Lic. en Comunicación Social (UNLP)",
    // Avatar cuadrado (recorte de la foto de portada), para la firma del cierre de las landings
    avatar: {
      src: "/images/dr-colavita-avatar-portada.webp",
      alt: "Dr. Francisco Valentín Colavita",
      width: 400,
      height: 400,
    } satisfies Imagen,
    // Foto de presentación elegida por el Dr. (bloque del Home y Quiénes somos)
    foto: {
      src: "/images/dr-colavita-portada.jpg",
      alt: "Dr. Francisco Valentín Colavita, abogado en La Plata",
      width: 1200,
      height: 1600,
    } satisfies Imagen,
  },

  whatsapp: {
    // Formato internacional sin "+" ni espacios
    numero: "5492213176370",
    visible: "221 317-6370",
    // TODO: el brief no define mensaje para el Home; confirmar con el cliente
    mensajeGenerico: "Hola Estudio Colavita, quiero hacer una consulta.",
  },

  contacto: {
    ciudad: "La Plata, Buenos Aires",
    horario: "Lunes a viernes de 8 a 18 hs",
    // Los mismos horarios, para los datos que lee Google (lib/seo.ts)
    abre: "08:00",
    cierra: "18:00",
    email: "colavita.estudiojuridico@gmail.com",
  },

  redes: {
    instagram: "https://www.instagram.com/colavita.estudiojuridico/",
    instagramUsuario: "@colavita.estudiojuridico",
    facebook:
      "https://www.facebook.com/p/Colavita-Estudio-Jur%C3%ADdico-100078057280815/",
  },

  // Perfil del estudio en Google (insignia de reseñas)
  googlePerfilUrl: "https://share.google/gpRbZRhLOrgF7HBrp",

  // Créditos que la licencia exige mostrar en el sitio (CC BY-SA). Detalle en docs/creditos-imagenes.md
  creditoPortada: {
    obra: "Plaza Moreno y Catedral de La Plata",
    obraUrl:
      "https://commons.wikimedia.org/wiki/File:La_Plata_-_Plaza_Moreno_-_20061207a.jpg",
    autor: "Barcex",
    licencia: "CC BY-SA 2.5",
    licenciaUrl: "https://creativecommons.org/licenses/by-sa/2.5/",
  },

  logo: {
    src: "/images/logo-colavita.png",
    alt: "Colavita, Estudio jurídico",
    width: 480,
    height: 360,
  } satisfies Imagen,

  // TODO: reemplazar por el SVG del logo cuando llegue
  logoIcono: {
    src: "/images/logo-balanza.png",
    alt: "",
    width: 200,
    height: 170,
  } satisfies Imagen,
};
