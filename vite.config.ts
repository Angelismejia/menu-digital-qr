import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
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
