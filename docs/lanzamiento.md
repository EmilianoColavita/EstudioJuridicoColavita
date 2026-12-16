# Lanzamiento: de la página vieja (Canva) al VPS con Dokploy

La página vieja sigue online hasta que el cliente confirme. Nada de esto la afecta hasta el paso 3.

## Situación actual (relevada el 16/12/2026)

- `colavitaestudiojuridico.com` es un sitio de Canva de **una sola página**. No tiene otras direcciones ni sitemap: **no hace falta ningún redirect 301** de URLs viejas.
- El DNS lo manejan los servidores `ns1/ns2/ns3.systemdns.com`. Es probable que el dominio se haya comprado desde Canva: **confirmar quién tiene el acceso antes de poner fecha**.
- El dominio no tiene registros de correo (MX): cambiar el DNS no afecta ningún mail. El estudio usa Gmail.
- El cambio de DNS puede tardar desde minutos hasta unas horas en verse en todos lados.

## 1. Antes: preparar el servidor

- [ ] En Dokploy, crear la aplicación desde el repo de GitHub, rama `main`, tipo de build **Dockerfile**.
- [ ] Puerto del contenedor: **3000**. No necesita variables de entorno ni base de datos.
- [ ] El build usa memoria: si el VPS tiene 1 GB, agregar swap o construir la imagen afuera.
- [ ] Desplegar y probar con el dominio provisorio de Dokploy. Ojo: ahí el sitio **no** está bloqueado para Google; no difundir ese link y borrarlo después del lanzamiento.

## 2. Antes: confirmar con el cliente

- [ ] Visto bueno general del sitio.
- [ ] Corregir el horario en el perfil de Google (figura hasta las 17; en el sitio, hasta las 18).
- [ ] Contenedor de Google Tag Manager creado y cargado en el sitio.

## 3. El día del cambio

- [ ] Anotar los registros DNS actuales, por si hay que volver atrás.
- [ ] En Dokploy, agregar `colavitaestudiojuridico.com` y `www.colavitaestudiojuridico.com` con HTTPS (Let's Encrypt), y redirigir `www` al dominio sin `www` (es la versión que usa todo el SEO).
- [ ] Apuntar el registro A del dominio y el de `www` a la IP del VPS.
- [ ] Verificar:
  - [ ] `https://colavitaestudiojuridico.com` abre el sitio nuevo con candado.
  - [ ] `http://` y `www.` redirigen ahí.
  - [ ] `/robots.txt` y `/sitemap.xml` abren.
  - [ ] Una dirección inventada da la página de error 404.
  - [ ] `curl -I https://colavitaestudiojuridico.com` **no** muestra `x-robots-tag: noindex`.
  - [ ] El botón de WhatsApp abre el chat con el mensaje correcto, desde un celular.
  - [ ] Al mandar el link por WhatsApp aparece la tarjeta azul y dorada.

**Volver atrás:** restaurar los registros DNS anotados. No dar de baja el sitio de Canva hasta que el nuevo lleve unos días estable.

## 4. Después

- [ ] Google Search Console: verificar el dominio, enviar `sitemap.xml` y pedir la indexación del Home y las 4 landings.
- [ ] Probar una landing en la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results).
- [ ] Cambiar el link del sitio web en el perfil de Google, si hiciera falta.
- [ ] Correr PageSpeed sobre el dominio real (en Vercel dio 99/100/100).
- [ ] Borrar el proyecto de Vercel.
- [ ] Recién ahí, activar las campañas de Google Ads.
