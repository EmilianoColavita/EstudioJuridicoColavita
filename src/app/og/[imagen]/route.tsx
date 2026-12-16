import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { areas } from "@/content/areas";
import { publicaciones } from "@/content/publicaciones";
import { libro } from "@/content/publicaciones/libro";
import { site } from "@/content/site";
import { getPosts } from "@/lib/publicaciones";

/*
  Imagen que se ve al compartir cada página (WhatsApp, Facebook, Instagram): /og/<nombre>.png
  Se generan todas en el build. Sin foto de fondo a propósito: WhatsApp descarta las pesadas.
*/
export const dynamic = "force-static";
export const dynamicParams = false;

async function getImagenes(): Promise<Record<string, string>> {
  const posts = await getPosts();
  return {
    inicio: "Abogados en La Plata",
    ...Object.fromEntries(areas.map((a) => [a.slug, a.nombre])),
    "quienes-somos": site.abogado.nombre,
    publicaciones: publicaciones.titulo,
    ...Object.fromEntries(posts.map((p) => [p.slug, p.titulo])),
    [libro.slug]: `${libro.titulo}: ${libro.subtitulo}`,
  };
}

export async function generateStaticParams() {
  return Object.keys(await getImagenes()).map((n) => ({ imagen: `${n}.png` }));
}

// Mismos valores que los tokens de globals.css (acá no llega Tailwind)
const navy = "#1a1d2e";
const navySoft = "#2b2f47";
const gold = "#c5a059";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ imagen: string }> },
) {
  const nombre = (await params).imagen.replace(/\.png$/, "");
  const titulo = (await getImagenes())[nombre];
  // Solo se lee durante el build: que Next no copie el proyecto entero al servidor
  const leer = (...ruta: string[]) =>
    readFile(join(/* turbopackIgnore: true */ process.cwd(), ...ruta));
  const [playfair, inter, balanza] = await Promise.all([
    leer("src/assets/fonts/playfair-500.woff"),
    leer("src/assets/fonts/inter-400.woff"),
    leer("public", site.logoIcono.src),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 36,
        background: `linear-gradient(135deg, ${navySoft}, ${navy} 55%)`,
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          border: `2px solid ${gold}`,
          borderRadius: 20,
          padding: "0 70px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          width={153}
          height={130}
          src={`data:image/png;base64,${balanza.toString("base64")}`}
        />
        <div
          style={{
            marginTop: 30,
            fontFamily: "Playfair",
            fontSize: titulo.length > 34 ? 60 : 72,
            lineHeight: 1.2,
            color: "white",
            textWrap: "balance",
          }}
        >
          {titulo}
        </div>
        <div
          style={{
            width: 110,
            height: 2,
            margin: "32px 0 28px",
            background: gold,
          }}
        />
        <div
          style={{
            fontFamily: "Inter",
            fontSize: 26,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: gold,
          }}
        >
          {site.nombre}
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Playfair", data: playfair, weight: 500 },
        { name: "Inter", data: inter, weight: 400 },
      ],
    },
  );
}
