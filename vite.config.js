import { defineConfig } from 'vite';
import { lwsaFallback } from './scripts/lwsa-fallback.js';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), lwsaFallback()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  optimizeDeps: { entries: ['index.html'] },
});
