import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // Chemins relatifs : le site fonctionne aussi dans un sous-dossier (GitHub Pages)
  base: './',
  plugins: [react(), tailwindcss()],
  // Écoute sur toutes les interfaces pour l'accès depuis le réseau local
  server: { host: true, port: 5173, strictPort: true },
  preview: { host: true, port: 4173, strictPort: true },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
