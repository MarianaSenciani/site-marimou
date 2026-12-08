import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom', 'framer-motion'],
    alias: {
      'cn': fileURLToPath(new URL('./src/lib/utils.js', import.meta.url)),
      '@': fileURLToPath(new URL('../src', import.meta.url)),
      '@ds': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: { postcss: { plugins: [] } },
  optimizeDeps: { entries: ['index.html'] },
  server: { host: '127.0.0.1', port: 5174, strictPort: true, fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
  preview: { host: '127.0.0.1', port: 4174, strictPort: true },
})

