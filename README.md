# Sinergia Jurídica Abogados — sitio web (demo)

Sitio estático en **Astro + Tailwind CSS**. One-page con anclas + una página por área de práctica (`/areas/[slug]`).

## Correrlo

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + build a /dist
npm run preview   # sirve /dist localmente
npm run og        # regenera public/og.png (imagen para redes)
```

Todos los datos del estudio (teléfono, dirección, email, áreas, equipo, horario) están en **`src/data/estudio.ts`**. Si cambiás algo ahí, se actualiza en todo el sitio: header, footer, contacto, páginas de área y JSON-LD.

## Deploy en Vercel

1. Subí el repo a GitHub e importalo en [vercel.com/new](https://vercel.com/new). Vercel detecta Astro solo (build: `npm run build`, output: `dist`).
2. En **Settings → Environment Variables** definí `SITE_URL` con el dominio final (ej.: `https://www.sinergiajuridicamdz.com.ar`). Se usa para canonical, Open Graph, sitemap y robots.txt.
3. `vercel.json` ya activa URLs limpias (`/areas/derecho-penal`, sin `.html`) y caché larga para los assets.

Alternativa por CLI: `npx vercel` (preview) y `npx vercel --prod`.

## TODO para validar con el estudio

| Tema | Dónde |
| --- | --- |
| **Dirección**: su web actual muestra dos distintas (Santa Cruz 226 en el contenido y Av. Pedro Molina 485 en el título de la página). Confirmar cuál es la vigente | `src/data/estudio.ts` (`direccion`) |
| **Código postal** (puse `M5500`) | `src/data/estudio.ts` |
| **Email**: `contacto@sinergiajuridicamdz.com.ar` es un placeholder. La idea es proponer un email con dominio propio en lugar de Gmail | `src/data/estudio.ts` (`email`) |
| **Horario de atención** (el actual es de ejemplo) | `src/data/estudio.ts` (`horario`) |
| **Foto profesional** de Mauro Nasello (hoy hay un avatar con iniciales) y **bio** validada | `src/data/estudio.ts` (`equipo`), `src/components/sections/Equipo.astro` |
| ¿Hay **más integrantes** en el equipo? | `src/data/estudio.ts` (`equipo`) |
| **Preguntas frecuentes**: validar preguntas y respuestas (sobre todo costos y atención online) | `src/components/sections/FAQ.astro` |
| **Textos de cada área** y lista de casos | `src/data/estudio.ts` (`areas`) |
| **Testimonios/reseñas**: no se incluyó nada inventado. Agregar solo testimonios reales y autorizados | `src/pages/index.astro` |
| **Dominio final** para canonical, OG y sitemap | `astro.config.mjs` / variable `SITE_URL` |

## Notas técnicas

- **Formulario de contacto**: no necesita backend. Arma un mensaje prellenado y abre `wa.me`.
- **Botón flotante de WhatsApp**: se oculta mientras los CTAs del hero están en pantalla, para no taparlos.
- **SEO**: title y description únicos por página, Open Graph y Twitter Cards, JSON-LD `LegalService` (y `BreadcrumbList` en las áreas), `sitemap-index.xml`, `robots.txt`, canonical y `lang="es-AR"`.
- **Accesibilidad**: skip link, foco visible, menú operable con teclado (Esc cierra), acordeón con `<details>` nativo y labels en todos los campos.
- **Animaciones**: reveal al hacer scroll, desactivado con `prefers-reduced-motion`. Sin JS, todo el contenido queda visible.
- **Diseño**: editorial, con el azul de marca del estudio (`#324158`, tomado de su web actual), blanco, su crema (`#f4f2ec`) y grises azulados; una sola tipografía (Outfit, self-hosted vía Fontsource) y planos diagonales en SVG en lugar de fotos (`src/components/Facets.astro`). Íconos de Lucide.
- Lighthouse mobile (local): 100 / 100 / 100 / 100 en home y páginas de área.
