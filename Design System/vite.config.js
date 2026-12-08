import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { readFileSync, readdirSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  base: './',
  // The generated Nutbook library is available only in the local catalog.
  publicDir: mode === 'vercel' ? false : 'public',
  plugins: [tailwindcss(), mode === 'vercel' && {
    name: 'design-font-licenses',
    generateBundle() {
      const directory = new URL('./public/font-licenses/', import.meta.url)
      for (const name of readdirSync(directory)) {
        this.emitFile({ type: 'asset', fileName: 'font-licenses/' + name, source: readFileSync(new URL(name, directory)) })
      }
    },
  }],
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
}))

