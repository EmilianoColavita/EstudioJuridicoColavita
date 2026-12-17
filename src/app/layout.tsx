import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { estudioJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  // Itálica real: el "Estudio jurídico" del logo la usa (sin esto el navegador la simula inclinando la normal)
  style: ["normal", "italic"],
  subsets: ["latin"],
});

// TODO paso 8: GTM
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nombre} | Abogados en La Plata`,
    template: `%s | ${site.nombre}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col font-sans">
        <Header />
        {/* overflow-x-clip: las fotos que entran desde el costado no ensanchan la página en celular */}
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <JsonLd data={estudioJsonLd} />
      </body>
    </html>
  );
}
