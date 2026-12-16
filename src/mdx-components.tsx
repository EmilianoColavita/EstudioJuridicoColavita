import type { MDXComponents } from "mdx/types";

// Estilos de los artículos MDX: lectura larga, texto navy sobre crema.
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-14 mb-5 border-t border-gold/40 pt-10 font-serif text-2xl leading-snug text-balance text-navy first:mt-0 first:border-0 first:pt-0 sm:text-3xl">
      {children}
    </h2>
  ),
  p: ({ children }) => (
    <p className="my-5 text-lg leading-relaxed text-navy/85">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="my-6 flex list-disc flex-col gap-3 pl-6 text-lg leading-relaxed text-navy/85 marker:text-gold [&_p]:my-0">
      {children}
    </ul>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-navy">{children}</strong>
  ),
  a: ({ children, href }) => (
    <a href={href} className="text-gold-deep underline underline-offset-4">
      {children}
    </a>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
