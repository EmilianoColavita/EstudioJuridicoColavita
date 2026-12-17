import type { MDXComponents } from "mdx/types";

// Estilos de los artículos MDX: lectura larga, texto claro sobre navy como el resto del sitio.
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-16 mb-6 font-serif text-2xl leading-snug text-balance text-white before:mb-6 before:block before:h-px before:w-16 before:bg-gold before:content-[''] first:mt-0 sm:mt-20 sm:text-3xl">
      {children}
    </h2>
  ),
  p: ({ children }) => (
    <p className="my-5 text-lg leading-relaxed text-white/80">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="my-6 flex list-disc flex-col gap-3 pl-6 text-lg leading-relaxed text-white/80 marker:text-gold [&_p]:my-0">
      {children}
    </ul>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  a: ({ children, href }) => (
    <a href={href} className="text-gold underline underline-offset-4">
      {children}
    </a>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
