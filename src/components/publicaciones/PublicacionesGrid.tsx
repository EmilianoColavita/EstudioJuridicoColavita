import { publicaciones } from "@/content/publicaciones";
import { libro } from "@/content/publicaciones/libro";
import { getPosts } from "@/lib/publicaciones";
import { PublicacionCard } from "./PublicacionCard";

// Artículos (del más nuevo al más viejo) + el libro. La usan el Home y /publicaciones.
export async function PublicacionesGrid({
  maxArticulos,
  titulo,
}: {
  maxArticulos?: number;
  /** Nivel de los títulos de las tarjetas, según el encabezado que tengan arriba */
  titulo: "h2" | "h3";
}) {
  const posts = (await getPosts()).slice(0, maxArticulos);
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {posts.map((post) => (
        <li key={post.slug}>
          <PublicacionCard
            nivel={titulo}
            href={`/publicaciones/${post.slug}`}
            categoria={post.categoria}
            titulo={post.titulo}
            resumen={post.resumen}
            imagen={post.imagen}
            accion={publicaciones.leerArticulo}
          />
        </li>
      ))}
      <li>
        <PublicacionCard
          nivel={titulo}
          href={`/publicaciones/${libro.slug}`}
          categoria={libro.categoria}
          titulo={`${libro.titulo}: ${libro.subtitulo}`}
          resumen={libro.resumen}
          imagen={libro.tapa}
          accion={publicaciones.verLibro}
          formato="tapa"
        />
      </li>
    </ul>
  );
}
