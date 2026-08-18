# Hydrocell — Sitio informativo premium

Documentación completa del proyecto. Mantener actualizada con cada cambio.

## 1. Objetivo del proyecto

Rediseño total del frontend del sitio `hydrocellrespiratorio.now.site`
(Hydrocell S.A.S., Medellín — dispositivos de terapia con hidrógeno) hacia un
**sitio informativo de producto** (ya **no es ecommerce**): presenta la
información de los productos y dirige todas las conversiones a **WhatsApp**.

El lenguaje visual se basa en el **ADN de diseño de `piurify.com`** (estudiado
con `hallmark study`, modo URL): estética **modern-minimal / clínica** —
superficies blancas, mucho aire, bandas modulares, tarjetas planas con bordes
hairline, un solo acento. Se **conserva la marca turquesa/verde de Hydrocell**
(no el azul de piurify). Se extrae la **estructura**, no el contenido ni los
píxeles de la referencia.

Reglas de contenido:

- **No inventar contenido.** Todos los textos provienen del sitio original
  (extraídos del JSON de estado SSR embebido en el mirror HTTrack de
  `pagina_web_salud/`). No se inventan métricas, garantías, certificados,
  testimonios ni FAQs.
- Slugs de producto **preservados 1:1** (`/hidrogenador_agua`,
  `/spray_hidrogenador`, …) para no romper URLs indexadas. Las 12 fichas se
  mantienen como **páginas informativas** (no de compra).
- **CTAs solo a WhatsApp.** No hay carrito, precio ni pasarela. El único
  llamado a la acción es contactar por WhatsApp, con **mensaje contextual por
  producto/página** (`WhatsAppCta` + `whatsappLink(message)`).
- El botón flotante de WhatsApp es un requisito del negocio y siempre está
  visible.

## 2. Origen de los datos

- Fuente: `../pagina_web_salud/hydrocellrespiratorio.now.site/index.html`
  (mirror HTTrack de un sitio Angular SSR "now.site"). El contenido real vive
  en `<script id="server-landing-page-state">` como JSON.
- El sitio original tiene 20 subpáginas: 5 visibles (Inicio, Quiénes somos,
  Productos, Terapia con H++, Evidencia científica), 12 fichas de producto
  ocultas del menú, y **3 páginas basura de plantilla** ("Top Hair Salon",
  "Pricing" de peluquería en Cuidado personal / Filtración / Limpieza con
  ozono) que NO se migraron deliberadamente.
- **Hallazgo importante:** las imágenes originales (CloudFront
  `d264tuzfk424fk` y Azure blob `inigoappdata…/tempfilespace`) devuelven 404
  también en producción. El sitio vivo está mostrando imágenes rotas. Solo se
  recuperaron 2: la foto del técnico Hydrocell (usada en Quiénes somos /
  Sobre nosotros) y la miniatura del video de Vimeo.
- Por eso las imágenes actuales son **stock temporal** (Openverse/StockSnap,
  licencia CC0/comercial) descargadas a `public/images/`. Sustituir por
  fotografía real de producto cuando exista (mismos nombres de archivo).

## 3. Tech stack

- **Next.js 16 (App Router, Turbopack)** — SSG puro: las 22 rutas se
  prerenderizan como HTML estático.
- **React 19 + TypeScript** (estricto).
- **Tailwind CSS v4** — tokens de diseño en `@theme` dentro de
  `src/app/globals.css` (no hay `tailwind.config`).
- **Framer Motion** — animaciones sutiles (fade + slide-up, stagger).
- **lucide-react** — iconos. ⚠️ La v1.x ya **no incluye iconos de marcas**
  (Facebook/Instagram/WhatsApp son SVG inline en `footer.tsx` /
  `whatsapp-float.tsx`).
- **CVA + clsx + tailwind-merge** — variantes de componentes (patrón shadcn).
- Fuentes vía `next/font/google` (self-hosted, `display: swap`, cero CLS).

## 4. Identidad visual

### Paleta (definida en `globals.css` `@theme`)

| Token | Valor | Uso |
| --- | --- | --- |
| `primary-500` | `#33C4D6` | Turquesa de marca (logo) |
| `primary-600` | `#1EA4B8` | Botones/links (mejor contraste sobre blanco) |
| `secondary-400` | `#58C58A` | Verde agua de marca |
| `ink-900/700/500/400/300` | `#0B2027`… | Escala de texto |
| `mist-50/100/200` | `#F7FAFB`… | Fondos gris clarísimo y bordes |
| `primary-50/100…` | tintes | Fondos de sección, chips, iconos |

Reglas: **nunca oscuro, nunca saturado**, muchísimo blanco. Secciones alternan
`white` / `mist-50` / `primary-50` tenue.

**Estilo modern-minimal (ADN piurify):** superficies planas, **sin degradados
recargados**. Se eliminaron los degradados de hero, el texto con degradado y la
banda CTA arcoíris. El acento se aplica **sólido** (`primary-600`); las bandas
CTA usan `primary-800` sólido con un halo tenue de un solo color. Tarjetas con
**borde hairline** (`--color-line`) y sombra muy sutil (`--shadow-card`), no
sombras pesadas. Eyebrows tipo **píldora** (`<Eyebrow>` en `ui/section.tsx`).

### Tokens nuevos/relevantes (`globals.css` `@theme`)

- `--color-line` (#e2ebee): borde hairline semántico.
- `--radius-btn` = 10px, `--radius-card` = 18px (`rounded-card`).
- `--shadow-card` / `--shadow-card-hover` (planas) y `--shadow-cta`.

### Tipografía

- **Poppins** (`--font-display`, pesos 500/600/700): headings y wordmark.
- **Inter** (`--font-sans`): cuerpo. (Encajan con el rol *geometric-sans +
  grotesque* del ADN modern-minimal.)

### Botones / CTA

Cuadrados con **radio 10px** (`rounded-btn`), grandes (h-12 a h-16), semibold.
Ya **no hay** `ui/button.tsx` (era del carrito, se eliminó). El CTA único vive
en `ui/whatsapp-cta.tsx` (`WhatsAppCta` + `WhatsAppIcon`), con variantes
`primary` (turquesa de marca, abre WhatsApp), `onColor`, `outline`, `whatsapp`
(verde), `soft`. Nada de pills.

### Logo

El archivo original del logo también estaba en el CDN muerto. Se creó un
wordmark SVG inline (`layout/logo.tsx`): gota con degradado
turquesa→verde + "HYDROCELL". Sustituible por el logo real cuando se tenga el
archivo.

## 5. Estructura de carpetas

```
hydrocell-web/
├─ public/images/            # stock temporal + 2 fotos reales recuperadas
│  └─ products/<slug>.jpg    # imagen de card/PDP por producto
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx          # fuentes, metadata base, Navbar/Footer/WhatsApp
│  │  ├─ page.tsx            # Inicio
│  │  ├─ productos/page.tsx  # catálogo por categorías
│  │  ├─ [slug]/page.tsx     # PDP ×12 (generateStaticParams, dynamicParams=false)
│  │  ├─ quienes_somos/ · terapia_con_h/ · evidencia_cientifica/
│  │  ├─ not-found.tsx · sitemap.ts · robots.ts
│  │  └─ globals.css         # tokens @theme + focus/reduced-motion
│  ├─ components/
│  │  ├─ ui/       # section (Container/Section/SectionHeader/Eyebrow),
│  │  │            # whatsapp-cta (WhatsAppCta/WhatsAppIcon — CTA único),
│  │  │            # reveal (Reveal/RevealGroup/RevealItem), rich-text,
│  │  │            # video-embed (lazy), cta-banner
│  │  ├─ layout/   # navbar, footer, logo, whatsapp-float
│  │  ├─ product/  # product-card (informativa, sin carrito)
│  │  └─ trust/    # trust-bar
│  ├─ data/
│  │  ├─ site.ts     # WhatsApp, sedes/mapas, redes, nav, valores, evidencia, videos
│  │  └─ products.ts # 12 productos con textos originales verbatim
│  └─ lib/utils.ts   # cn()
└─ scripts/          # utilidades de verificación (puppeteer-core + Edge local):
                     # shots.js (screenshots), overflow-check.js (320→2560px),
                     # diag*.js (depuración de layout/animaciones)
```

## 6. Decisiones de diseño

- **Mobile first**: grids `1 → 2 → 4` columnas; menú móvil full-height con
  blur; botones full-width en móvil. Rango soportado 320px → 4K
  (`max-w-7xl` centra el contenido en pantallas grandes).
- **Sitio informativo (no ecommerce)**: `ProductCard` = imagen 4:3 + categoría
  + nombre + descripción + afordancia **"Ver información →"**; la card completa
  navega a la ficha (overlay `Link`). Sin carrito, sin precio, sin botón de
  compra.
- **Home tipo piurify**: hero plano → strip de confianza → **rejilla "Explora
  por categoría"** (3 categorías, enlazan a `/productos#<ancla>`) → filosofía →
  productos destacados → sobre nosotros → video → sede → banda CTA WhatsApp.
- **PDP (ficha informativa)**: breadcrumb, imagen sticky en desktop, **info box**
  con un único CTA **"Pedir información por WhatsApp"** (mensaje contextual con
  el nombre del producto), bullets de confianza, secciones de contenido
  alternando fondos, características en grid, tabla comparativa (jarra),
  video lazy, relacionados y banda CTA.
- **Confianza sin inventar**: la franja de confianza (`trust-bar.tsx`) y los
  bullets del buy box solo afirman hechos presentes en el sitio original:
  asesoría por WhatsApp, sede física en Laureles (Medellín), empresa 100%
  colombiana, sección propia de evidencia científica. **No** se inventaron
  garantías, plazos de envío ni certificados; el diseño deja espacio para
  añadirlos cuando el negocio los provea.
- **Textos originales intactos**: `rich-text.tsx` renderiza los textos tal
  cual (párrafos `\n\n` y viñetas `-`, `✓`, `✅`, `✱`, `➔` → lista con checks
  de marca).
- **Animaciones**: entrada al hacer scroll una sola vez, 0.55s, easing suave,
  stagger 50–80ms; hover con `-translate-y-1` + sombra. Todo respeta
  `prefers-reduced-motion`.

## 7. SEO

- `metadataBase` + title template `%s | Hydrocell`; description original del
  sitio conservada en la home/OG.
- Rutas antiguas de producto preservadas; páginas nuevas usan slugs derivados
  (`/productos`, `/quienes_somos`, `/terapia_con_h`, `/evidencia_cientifica`).
- `sitemap.xml` y `robots.txt` generados (`sitemap.ts` / `robots.ts`).
- H1 único por página con los headlines originales; jerarquía h1→h2→h3.
- `lang="es"`, OG locale `es_CO`.
- Pendiente: actualizar `site.url` en `src/data/site.ts` cuando exista el
  dominio definitivo (afecta canonical/sitemap/OG).

## 8. Performance

- SSG estático completo (22 rutas), sin JS de datos en runtime.
- `next/image` en todas las imágenes (AVIF/WebP, `sizes` responsivos,
  `priority` solo en hero/PDP above-the-fold).
- **Videos lazy**: `video-embed.tsx` solo carga miniatura; el iframe de
  YouTube/Vimeo se inyecta al hacer clic (ahorra ~1MB inicial).
- Mapas de Google como iframes con `loading="lazy"` (uno por sede).
- Fuentes self-hosted con `next/font` (sin peticiones a Google); Poppins
  limitada a 3 pesos.
- **Heros animados con CSS puro** (`animate-fade-up` en `globals.css`), no
  con framer-motion: el contenido above-the-fold es visible sin esperar la
  hidratación de JS (mejor LCP y funciona sin JavaScript). Framer Motion solo
  anima secciones bajo el fold (`whileInView`, once).
- Medición real (móvil 390px, servidor local, comprimido): **~366 KB** de
  transferencia inicial en la home (19 HTML + 212 JS + 9 CSS + 21 img + 80
  fuentes, 18 requests). El sitio original pesaba ~4.5 MB (−92%).

## 9. Accesibilidad

- Skip-link "Saltar al contenido", `focus-visible` global consistente,
  `aria-current` en navegación, `aria-label` en iconos/botones, iconos
  decorativos con `aria-hidden`.
- Menú móvil: `aria-expanded/controls`, bloqueo de scroll, cierre al navegar.
- `prefers-reduced-motion` desactiva animaciones y smooth-scroll.
- Contraste: texto `ink-900/700/500` sobre blanco/mist cumple AA; botones
  primarios usan `primary-600` (no el 500 de marca) para contraste con blanco.

## 10. Convenciones

- Componentes de servidor por defecto; `"use client"` solo donde hay estado
  (navbar, reveal, video, botones de carrito).
- Datos centralizados en `src/data/` — las páginas no contienen textos de
  producto hardcodeados (los de secciones fijas de página sí viven en la
  página correspondiente).
- Clases Tailwind con tokens del tema (`text-ink-500`, `bg-mist-50`,
  `rounded-btn`) — no colores sueltos.
- ⚠️ No editar archivos `.tsx` con PowerShell 5.1 (`Set-Content` corrompe
  UTF-8); usar siempre las herramientas de edición.

## 11. Cambios realizados (2026-07-14)

1. Extracción completa del contenido original desde el JSON SSR del mirror.
2. Scaffold Next 16 + TS + Tailwind 4; instalación de framer-motion,
   lucide-react, cva/clsx/tailwind-merge.
3. Sistema de diseño (tokens, botones 8px, fuentes Poppins/Inter).
4. Curaduría de imágenes stock (Openverse/StockSnap) tras confirmar que los
   CDNs originales están muertos; 2 fotos reales recuperadas.
5. Páginas: Inicio, Productos, 12 PDPs, Quiénes somos, Terapia con H₂,
   Evidencia científica, 404; sitemap/robots.
6. Componentes: navbar sticky con menú móvil, footer, WhatsApp flotante,
   cards ecommerce, buy box, CTA banner, tabla comparativa, video lazy,
   trust bar, reveals.
7. Verificación: build + ESLint limpios; sin overflow horizontal en 7 páginas
   × 5 anchos (320/390/768/1440/2560); screenshots móvil+desktop revisados;
   metadata/sitemap/robots comprobados; peso inicial medido (~366 KB).

## 11.b Rediseño informativo + ADN piurify (2026-07-15)

Estudio de `piurify.com` (`hallmark study`, modo URL) y rediseño completo hacia
sitio informativo con CTAs solo a WhatsApp:

1. **Ecommerce → informativo.** Eliminados `add-to-cart-button.tsx`,
   `buy-now-button.tsx` y `ui/button.tsx` (huérfano). `ProductCard` pasa a ser
   informativa ("Ver información →"). PDP: buy box → **info box** con un único
   CTA de WhatsApp contextual.
2. **CTA único.** Nuevo `ui/whatsapp-cta.tsx` (`WhatsAppCta` + `WhatsAppIcon`
   con glifo real de WhatsApp). `CtaBanner` acepta `message` contextual.
3. **Estilo modern-minimal (ADN piurify).** Tokens más planos en `globals.css`
   (`--color-line`, `--radius-card`, sombras sutiles, `--shadow-cta`); stamp
   Hallmark al inicio del CSS. Se quitaron degradados de hero, texto con
   degradado y la banda CTA arcoíris (ahora `primary-800` sólida).
4. **Estructura.** Nueva rejilla "Explora por categoría" en la home (enlaza a
   anclas por categoría en `/productos`). `Eyebrow` tipo píldora en
   `ui/section.tsx`. Heros de todas las páginas aplanados.
5. **Higiene.** Reemplazados `transition-all` por transiciones específicas;
   `rounded-3xl` → `rounded-card`; `border-mist-200` → `border-line`.
6. **Verificación.** `next build` OK (22 rutas SSG); ESLint limpio en `src/`
   (los errores restantes son de `scripts/` de diagnóstico, preexistentes).

## 11.c Tres sedes en el mapa (2026-08-17)

El negocio pasa de una sede a tres. Se generaliza todo lo que estaba atado a
una sola dirección:

1. **`data/site.ts` → `locations`.** Nuevo array de sedes (`id`, `name`,
   `city`, `address`, `mapQuery`) + helpers `mapEmbedSrc()` y `mapLinkHref()`.
   `site.address` ahora apunta a `locations[0].address` (sede principal), así
   que no hay direcciones duplicadas. Sedes actuales:
   - **Laureles – Estadio** — Cl. 34 #65c-1 (la de siempre).
   - **EDS Primax** — Cra. 47 #64a-125, Medellín.
   - **Itagüí** — Cra. 50A #45-46.
2. **Home (`app/page.tsx`).** La sección `#visitanos` pasa de un mapa único a
   una rejilla `1 → 3` columnas: una tarjeta por sede con su iframe de Google
   Maps (`loading="lazy"`), nombre, dirección y botón "Cómo llegar".
   Eyebrow "Nuestras sedes".
3. **Footer.** La columna "Visítanos" lista las tres sedes, cada una enlazada
   a Google Maps.
4. **Copy de confianza.** `trust/trust-bar.tsx` y la ficha de producto pasan a
   "Sedes físicas en Medellín e Itagüí".
5. **Geocodificación.** `mapQuery` admite coordenadas o texto libre. Se usan
   coordenadas donde el geocodificador de Google falla: para
   `Cra. 47 #64a-125` Google devuelve el barrio Andalucía, así que la sede
   Primax se fija a `6.2599,-75.5588` (Carrera 47 entre calles 64 y 65, la
   cuadra que corresponde a la nomenclatura). Laureles conserva sus
   coordenadas; Itagüí sí resuelve bien por dirección.
6. **Verificación.** `next build` OK (22 rutas SSG), ESLint limpio en `src/`,
   los 3 mapas cargan con pin en móvil (390px) y desktop (1440px), sin
   overflow horizontal de 320px a 2560px.

## 12. Pendientes

- [x] **Logo real** colocado (`public/images/logo.png`; `layout/logo.tsx` usa
      `next/image`). (2026-07-15)
- [~] Imágenes reales de producto: **10 de 12 ya son reales** (2026-07-15) →
      `hidrogenador_agua`, `careta_de_terapias_f`, `mascara_terapia`,
      `camara_fot_nica`, `spray_hidrogenador`, `ducha_terapeutica`,
      `gafas_t_rmicas_de_re`, `jarra_de_agua_alca`, `martillo_relajante`,
      `dispensadora_agua_hi`. **Faltan** fotos reales para 2:
      `hidrogenador_portati` y `filtro_purificador` (siguen con stock).
      Los PNG referencian `.png` en `products.ts`; **no** se fabrican fotos
      falsas de productos reales.
- [ ] Definir el destino de imágenes provistas sin producto asociado:
      **vaporizador facial** (`imagenes/vaporizador.png`) y botas de
      presoterapia — ¿nuevos productos? Y 2 videos (`.mp4`) por ubicar.
- [ ] Hero (`public/images/hero.jpg`) es **generado con IA** (OpenAI
      gpt-image-1): agua con hidrógeno abstracta, on-brand. Sustituible por
      fotografía real si se desea.
- [ ] Definir dominio final y actualizar `site.url`.
- [ ] Favicon/OG image de marca (hoy usa el favicon por defecto).
- [ ] Confirmar el número/mensaje de WhatsApp definitivos en `data/site.ts`.
- [ ] Confirmar el pin exacto de la sede **EDS Primax** (hoy fijado a
      `6.2599,-75.5588` desde la nomenclatura, porque Google geocodifica mal
      esa dirección) y los nombres públicos de las 3 sedes en `locations`.

> Nota: el carrito, la pasarela de pago y los precios **quedan fuera de
> alcance** — el sitio es informativo y convierte por WhatsApp.

## 13. Ideas futuras

- Testimonios reales de clientes (el original no tenía; la home tiene espacio
  entre "Sobre nosotros" y el video).
- FAQ por producto (acordeón) cuando el negocio provea las preguntas reales
  (no inventar).
- Búsqueda/filtros en catálogo si el número de productos crece.
- Schema.org `Product` + `LocalBusiness` (JSON-LD) para SEO.
- Blog/contenido educativo sobre hidrógeno molecular para SEO.
