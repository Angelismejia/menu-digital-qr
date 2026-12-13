# Candy Angelis · Menú Digital

Plantilla comercial de **menú digital con pedidos por WhatsApp** para restaurantes,
cafeterías, food trucks y picapollos. Pensada para venderse y reutilizarse:
un cliente nuevo se monta cambiando **un archivo de configuración** y las imágenes.

> **Demo en vivo:** **<https://menu-digital-qr.pages.dev>**
> *La Esquina del Sabor* — "Aquí se come bueno." Restaurante ficticio con 27
> productos de muestra y precios en RD$.

---

## 1. Qué incluye

| Área | Detalle |
| --- | --- |
| Portada | Hero editorial, cintillo animado, destacados, promo, bloque del local |
| Menú | 6 categorías, buscador sin tildes, navegación pegajosa, estado "agotado" |
| Producto | Hoja inferior en móvil / modal en escritorio, cantidad, notas especiales |
| Carrito | Persistencia en `localStorage`, barra flotante en móvil, estado vacío |
| Checkout | Comer aquí / Recoger / Delivery, validación, mensaje de WhatsApp formateado |
| QR | Generador, tarjeta imprimible de marca, descarga PNG en alta resolución |
| Comercial | Tres planes (Básico, Profesional, Premium) con banderas de funcionalidad |
| Técnico | React 19 + TypeScript 5.6 + Vite 6 + Tailwind CSS 4, sin backend ni APIs de pago |

Peso de la primera carga: **~106 KB de JavaScript y ~12 KB de CSS**, ya comprimidos
con gzip. El generador de QR (otros ~13 KB) se carga aparte, solo cuando el dueño
entra a esa página. Las cifras salen de `npm run build`, que las imprime al final.

---

## 2. Instalar y ejecutar

Requisitos: **Node.js 20 o superior**. El archivo `.node-version` fija la 24, que es
la que usan los hostings que lo leen; Wrangler 4 también pide 20 como mínimo.

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo → http://localhost:5173
npm run build      # compilar a /dist (verifica TypeScript antes)
npm run preview    # revisar el build de producción
npm run typecheck  # solo verificación de tipos
```

---

## 3. Crear el sitio de un cliente nuevo

Todo el contenido vive separado de la interfaz:

```
src/config/restaurant.config.ts   ← marca, contacto, horario, colores, QR, planes
src/config/features.ts            ← qué incluye cada plan comercial
src/data/menu.ts                  ← categorías y productos
public/img/brand/                 ← logo, portada del local, imagen para redes
public/img/products/              ← fotos de los platos
```

Receta rápida (15–20 minutos por cliente):

1. Copia el proyecto a una carpeta nueva.
2. Edita `src/config/restaurant.config.ts`: nombre, logotipo, eslogan, dirección,
   horario, redes, WhatsApp, colores y textos del hero.
3. Reemplaza `public/img/brand/logo.svg` y las fotos de `public/img/products/`.
4. Edita `src/data/menu.ts` con la carta real.
5. Pon `demoMode: false` y elige el `plan`.
6. Actualiza el `<title>`, la descripción y los datos estructurados de `index.html`.
7. `npm run build` y publica la carpeta `dist`.

### 3.1 Marca y colores

```ts
theme: {
  colors: {
    cream:    '#F8F1E5',  // fondo
    orange:   '#E94E24',  // acento principal
    mustard:  '#FFC83D',  // acento secundario / pegatinas
    charcoal: '#20201E',  // texto y superficies oscuras
    olive:    '#42633E',  // WhatsApp y bandas
  },
  fonts: {
    display: "'Anton', sans-serif",           // titulares
    heading: "'Barlow Condensed', sans-serif", // etiquetas y botones
    body:    "'DM Sans Variable', sans-serif", // texto
  },
  fontsHref: '', // vacío: las fuentes se auto-alojan
}
```

Los colores se inyectan como variables CSS (`--mw-orange`, `--mw-charcoal`…) desde
`src/lib/theme.ts`, y Tailwind los consume como `bg-orange`, `text-charcoal`, etc.
Cambiar la paleta no requiere tocar ni un componente.

**Las tipografías se auto-alojan.** No se carga nada de Google Fonts: la IP del
comensal no viaja a un tercero, el menú no depende de un dominio externo para verse
bien y la política de seguridad puede limitar las descargas al propio sitio. Los
archivos los trae Vite desde `node_modules`, con la versión fijada en el lockfile.

Para cambiar de tipografías, instálalas e impórtalas en `src/index.css`:

```bash
npm install @fontsource/oswald
```

```css
@import '@fontsource/oswald/latin-500.css';
```

Después ajusta la familia en `theme.fonts`. Ojo con los paquetes variables: su
familia se llama `'Nombre Variable'` (por eso el config dice `'DM Sans Variable'`).
Volver a Google Fonts obligaría a abrir la CSP del `index.html`.

El logotipo tipográfico se arma con `brand.wordmark.line1` y `line2`; el isotipo
circular es `public/img/brand/logo.svg` (se usa además como favicon y en la tarjeta QR).

### 3.2 WhatsApp

```ts
contact: {
  whatsapp: '18095550000',        // país + número, sin "+", espacios ni guiones
  whatsappDisplay: '(809) 555-0000',
  ...
},
demoMode: false,                  // true = solo muestra la vista previa del mensaje
```

- **República Dominicana:** `1` + `809/829/849` + los 7 dígitos.
  Ejemplo: `(809) 123-4567` → `18091234567`.
- Con `demoMode: true` el botón abre una **vista previa** del mensaje (ideal para
  enseñar la plantilla sin molestar a nadie). Con `false` abre `wa.me` con el pedido listo.
- El formato del mensaje se arma en `src/lib/whatsapp.ts` (`buildOrderMessage`).

### 3.3 Productos

```ts
{
  id: 'doble-criminal',                 // único, se usa como clave del carrito
  name: 'La Doble Criminal',
  description: 'Doble carne de 4 oz, doble queso cheddar…',
  price: 450,                           // número entero, sin símbolo
  categoryId: 'hamburguesas',           // debe existir en `categories`
  available: true,                      // false → se muestra como "Agotado hoy"
  popular: true,                        // etiqueta "Más pedido"
  featured: true,                       // aparece en el carrusel de destacados
  tag: 'La más pedida',                 // etiqueta libre (opcional)
  ...img('doble-criminal'),             // resuelve las dos imágenes
}
```

**Imágenes.** Guarda cada foto en dos tamaños dentro de `public/img/products`:
`<slug>-420.webp` (tarjetas) y `<slug>-840.webp` (detalle y pantallas retina).
Recorte 4:3, WebP de calidad ~72, entre 20 y 90 KB. El helper `img('slug')` arma
las rutas; el componente `SmartImage` se encarga del `srcSet`, la carga diferida,
la reserva de espacio y el respaldo si una imagen falla.

Las categorías se definen arriba, en el mismo archivo, y el orden del arreglo es el
orden en que aparecen en el menú.

### 3.4 Planes comerciales

`src/config/features.ts` define qué enciende cada plan:

| Funcionalidad | Básico | Profesional | Premium |
| --- | :---: | :---: | :---: |
| Menú digital y marca | ✓ | ✓ | ✓ |
| Código QR | ✓ | ✓ | ✓ |
| Bloque del local | ✓ | ✓ | ✓ |
| Categorías | ✓ | ✓ | ✓ |
| Buscador | — | ✓ | ✓ |
| Carrito | — | ✓ | ✓ |
| Pedidos por WhatsApp | — | ✓ | ✓ |
| Destacados | — | — | ✓ |
| Sección promocional | — | — | ✓ |

```ts
plan: 'professional',
featureOverrides: { featured: true },   // excepciones puntuales
```

### 3.5 Tu marca de agencia

```ts
agency: {
  name: 'Candy Angelis',
  fullName: 'Candy Angelis Mejía Soriano',
  credit: 'Diseñado y desarrollado por Candy Angelis Mejía Soriano',
  url: '',                 // tu WhatsApp, correo o sitio; vacío = texto sin enlace
  pitch: '¿Quieres un menú digital como este para tu negocio?',
  pitchCta: 'Hablemos',
}
```

Aparece en el pie de página y en una banda discreta antes del pie. Si vendes el sitio
a un cliente que no quiere el crédito, basta con vaciar `credit` y `pitch`.

---

## 4. Código QR

1. Abre `#/qr` en el sitio publicado (o el enlace "Código QR" del encabezado).
2. Confirma la dirección: por defecto usa el dominio actual; puedes escribir el
   definitivo antes de imprimir. También puedes fijarlo en `qr.menuUrl`.
3. **Descargar PNG** guarda el código a 1400 px (suficiente para imprenta).
4. **Imprimir tarjeta** manda a imprimir solo la tarjeta de marca (los controles se
   ocultan con `@media print`); desde ahí también puedes "Guardar como PDF".

Recomendaciones: imprime a media carta o A5, deja margen blanco alrededor y prueba el
código con dos teléfonos antes de mandar a imprimir el lote.

> **El QR depende del dominio.** Codifica una dirección concreta, así que al mover el
> menú a otro hosting o al dominio del cliente, los códigos ya impresos dejan de
> funcionar. Genéralo de nuevo —y vuelve a imprimirlo— después de cada mudanza. Para
> que no dependa de dónde se abra la página, fija la dirección definitiva en
> `qr.menuUrl`.

Los textos de la tarjeta se cambian en `qr.headline`, `qr.caption` y `qr.footnote`.

---

## 5. Publicar

El resultado es un sitio estático (`dist`): sirve cualquier hosting.

### Cloudflare Pages (recomendado)

Es el hosting de referencia de esta plantilla porque lee `public/_headers` y
convierte su contenido en cabeceras HTTP reales. Dos de ellas no se pueden
expresar en una etiqueta `<meta>` y solo existen aquí: `frame-ancestors`
(con `X-Frame-Options`), que impide incrustar el menú en otro sitio, y
`X-Content-Type-Options: nosniff`.

#### Desde la terminal (es lo que trae configurado)

El proyecto incluye `wrangler` y el archivo `wrangler.jsonc`, así que la
compilación se hace en tu máquina y se sube el resultado:

```bash
npx wrangler login                                               # una sola vez
npx wrangler pages project create menu-digital-qr \
  --production-branch main --force                               # solo la primera vez
npm run deploy                                                   # compila y publica
```

El `--force` del segundo comando es necesario: Wrangler 4 redirige `pages` a
la versión nueva de Pages (integrada en Workers), que espera un Worker y falla
con *Missing entry-point*. Con `--force` el proyecto se crea en Pages clásico,
que es el que sirve `_headers` tal cual. Hace falta una sola vez — una vez
creado el proyecto, `npm run deploy` ya no se redirige y no lleva `--force`.

La dirección sale del nombre del proyecto en `wrangler.jsonc`; si lo cambias,
cambia también `SITE_URL_FIJA` en `vite.config.ts` y las URL absolutas de
`index.html`, porque son las que se buscan y se sustituyen al compilar.

En un servidor de integración continua, en lugar de `wrangler login` define
`CLOUDFLARE_API_TOKEN` con un token con permiso *Cloudflare Pages: Edit*.

#### Conectando el repositorio

La alternativa es que compile Cloudflare en cada push:

1. En *Workers & Pages* → *Create* → *Pages* → *Connect to Git*, autoriza
   GitHub y elige el repositorio.
2. Configuración de compilación:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** la toma de `.node-version` (24).
   - **No definas `VITE_BASE`:** el sitio va en la raíz del dominio.
3. Si la dirección final no es `https://menu-digital-qr.pages.dev`, define la
   variable de entorno **`VITE_SITE_URL`** con la que sea, sin barra al final.
   De ahí salen la etiqueta canónica, la imagen de Open Graph y los datos
   estructurados de `index.html`; si no coincide, el enlace compartido muestra
   una imagen rota.
4. Agrega el dominio del cliente en *Custom domains* y actualiza
   `VITE_SITE_URL` para que coincida.

> El código QR de `#/qr` se genera a partir de la dirección desde la que se
> abre la página, así que cualquier QR impreso con un dominio anterior deja de
> funcionar: vuelve a generarlo tras cada cambio de dominio.

### Netlify / Vercel / hosting propio

- Netlify: build `npm run build`, publish `dist` (el archivo `public/_headers` ya
  trae las cabeceras de caché y seguridad).
- Vercel: framework *Vite*, output `dist`.
- Hosting tradicional: sube el contenido de `dist` por FTP. Si lo publicas dentro de
  un subdirectorio (`/menu/`), compila con `VITE_BASE=/menu/ npm run build`.
- GitHub Pages: funciona, pero **no aplica `public/_headers`** porque no deja
  definir cabeceras. El menú queda sin el bloqueo de incrustación ni `nosniff`.
  Si aun así lo usas, compila pasando el subdirectorio en `VITE_BASE`.

La navegación usa hash (`#/qr`), así que no hace falta configurar reescrituras.

---

## 6. Estructura del proyecto

```
src/
├─ components/
│  ├─ cart/        carrito, línea de producto, barra flotante, estado vacío
│  ├─ checkout/    formulario y vista previa de WhatsApp
│  ├─ home/        hero, destacados, promo, local
│  ├─ layout/      encabezado, pie, logotipo, contacto, banda de agencia
│  ├─ menu/        navegación, secciones, tarjetas, detalle, resultados
│  ├─ qr/          generador y tarjeta imprimible
│  └─ ui/          botón, hoja/modal, imagen, cantidad, pegatina, avisos, dibujos
├─ config/         configuración del cliente y planes
├─ data/           categorías y productos
├─ hooks/          carrito, localStorage, media queries, columnas, rutas, scroll
├─ lib/            precios, tema, totales, mensaje de WhatsApp, clases (`cn`)
└─ types/          interfaces del dominio
```

---

## 7. Decisiones técnicas

- **Sin backend ni base de datos:** los pedidos viajan por WhatsApp, el carrito vive
  en `localStorage`. Alojamiento gratuito o casi gratuito.
- **Sin librería de animación:** animaciones en CSS + `IntersectionObserver`, con
  soporte de `prefers-reduced-motion`.
- **Sin router:** enrutado por hash en 20 líneas; la página del QR se carga aparte.
- **Rejilla sin breakpoints:** el número de columnas lo decide el ancho disponible
  (`auto-fill` + `minmax`), no una lista de anchos de pantalla. Así la tarjeta nunca
  crece al encoger la ventana y el menú se adapta igual dentro de un contenedor
  estrecho que a pantalla completa. Está en la utilidad `menu-grid` de
  `src/index.css`.
- **Clases de Tailwind resueltas con `tailwind-merge`:** cuando dos clases del mismo
  grupo compiten, gana la última que se pasa y no la que Tailwind emita después en
  el CSS. Sin esto, un `className` de quien llama a un componente puede perder
  silenciosamente contra el que el componente trae por dentro.
- **Imágenes locales en WebP** en dos tamaños, con `srcSet`, `loading="lazy"`,
  dimensiones reservadas y respaldo si falla la descarga.
- **Accesibilidad:** foco visible, foco atrapado en los diálogos, cierre con `Esc`,
  etiquetas ARIA en español, textos alternativos y objetivos táctiles cómodos.
- **Seguridad:** el menú no carga nada de fuera, así que lo declara con una CSP
  estricta (`default-src 'self'`) que `vite.config.ts` inyecta al compilar. El precio
  del pedido sale siempre de la carta, nunca de lo guardado en el navegador, y el
  texto del cliente se sanea antes de armar el mensaje de WhatsApp para que no pueda
  falsificar líneas. En hostings que admiten cabeceras reales, `public/_headers`
  añade lo que una `<meta>` no puede expresar.

---

## 8. Licencia y créditos

- Código: propiedad de **Candy Angelis Mejía Soriano**. Úsalo y revéndelo en los proyectos de tus clientes.
- Fotografías de demostración: [Unsplash](https://unsplash.com/license) y
  [Pexels](https://www.pexels.com/license/), de uso comercial gratuito y sin
  atribución obligatoria. **Reemplázalas por fotos reales del restaurante** antes de
  publicar: venden mucho mejor y evitan cualquier duda de derechos.
- Tipografías: Anton, Barlow Condensed y DM Sans (SIL Open Font License).
- Iconos: [Lucide](https://lucide.dev) (licencia ISC).
- *La Esquina del Sabor*, su carta, sus precios y sus datos de contacto son ficticios
  y existen solo como demostración.
