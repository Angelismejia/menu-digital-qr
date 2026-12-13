import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/* ============================================================
   POLÍTICA DE SEGURIDAD DE CONTENIDO
   El menú no necesita nada de fuera: el código, los estilos, las
   tipografías y las fotos salen del propio dominio. Al declararlo,
   un script inyectado por descuido — una analítica pegada a medias,
   un widget de terceros, contenido traído de un CMS — no se ejecuta.

   `data:` queda permitido en imágenes porque el QR y la imagen de
   respaldo se generan como data URI en el navegador.

   Solo se inyecta al compilar: el servidor de desarrollo crea
   etiquetas <style> para el refresco en caliente y una política
   estricta lo dejaría sin estilos.

   `frame-ancestors` y `X-Frame-Options` no funcionan en <meta>; para
   eso hace falta un hosting que permita cabeceras (ver public/_headers).
   ============================================================ */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "form-action 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  'upgrade-insecure-requests',
].join('; ');

/* ============================================================
   DIRECCIÓN PÚBLICA DEL SITIO
   index.html lleva URL absolutas que no pueden ser relativas:
   la etiqueta canónica, las imágenes de Open Graph y Twitter, y
   los datos estructurados. Si el menú cambia de dominio y se
   quedan apuntando al anterior, el enlace compartido muestra una
   imagen rota y los buscadores siguen señalando la dirección vieja.

   Por eso se reescriben al compilar a partir de VITE_SITE_URL, que
   se puede definir en el panel del hosting sin tocar el código.

   SITE_URL_FIJA es la dirección escrita a mano en index.html; es la
   que se busca y se sustituye. Si se cambia una, hay que cambiar la
   otra, porque si no la sustitución no encuentra nada y las URL se
   quedan como están.
   ============================================================ */
const SITE_URL_FIJA = 'https://menu-digital-qr.pages.dev';
const SITE_URL = (process.env.VITE_SITE_URL || SITE_URL_FIJA).replace(/\/+$/, '');

function securityHeaders(): Plugin {
  return {
    name: 'mw-security-headers',
    apply: 'build',
    transformIndexHtml(html) {
      return {
        html: html.split(SITE_URL_FIJA).join(SITE_URL),
        tags: [
          {
            tag: 'meta',
            attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
            injectTo: 'head-prepend',
          },
          {
            tag: 'meta',
            attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' },
            injectTo: 'head-prepend',
          },
        ],
      };
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), securityHeaders()],
  // Base de publicación. En local y en un dominio propio es '/'.
  // Para publicar en un subdirectorio (GitHub Pages) se define VITE_BASE
  // en el despliegue, p. ej. VITE_BASE=/menu-digital-qr/.
  base: process.env.VITE_BASE || '/',
  build: {
    target: 'es2020',
    cssTarget: 'safari15',
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        // El generador de QR solo lo usa el dueño: va en su propio chunk.
        manualChunks: {
          qrcode: ['qrcode'],
        },
      },
    },
  },
});
