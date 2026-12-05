import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const entry = (name) => fileURLToPath(new URL(name, import.meta.url));

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rolldownOptions: {
      input: {
        index: entry('index.html'),
        sobre_mi: entry('sobre_mi.html'),
        formacion_academica: entry('formacion_academica.html'),
        logros_habilidades: entry('logros_habilidades.html'),
        portafolio: entry('portafolio.html'),
      },
    },
  },
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
});
