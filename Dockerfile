# Imagen para Dokploy (o cualquier servidor con Docker). Usa output: "standalone" de next.config.ts.
#   docker build -t estudio-web . && docker run -p 3000:3000 estudio-web

FROM node:22-alpine AS base
WORKDIR /app

# 1. Dependencias: capa aparte para que se reutilice mientras no cambie el lockfile
FROM base AS deps
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# 2. Build: genera todas las páginas estáticas (necesita internet para bajar las fuentes de Google)
FROM deps AS build
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

# 3. Imagen final: solo el servidor y los archivos que sirve, sin código fuente ni herramientas
FROM base AS final
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
# --chown: el servidor corre sin root y tiene que poder guardar las imágenes optimizadas en .next/cache
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/robots.txt || exit 1
CMD ["node", "server.js"]
