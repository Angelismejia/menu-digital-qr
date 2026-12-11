import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Cambia `base` solo si publicas en un subdirectorio (p. ej. '/menu/').
  base: '/',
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
