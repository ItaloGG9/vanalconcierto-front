import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { readFileSync, writeFileSync } from 'node:fs'
import { faqHtml } from './src/utils/faq.js'
import { SITE_URL } from './src/utils/eventLink.js'

// Crea preguntas-frecuentes.html: la misma web con el título y las respuestas para Google
const faqPage = () => {
  let outDir
  return {
    name: 'faq-page',
    apply: 'build',
    enforce: 'post',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle: {
      order: 'post',
      sequential: true,
      handler() {
        writeFileSync(`${outDir}/preguntas-frecuentes.html`, faqHtml(readFileSync(`${outDir}/index.html`, 'utf8'), SITE_URL))
      }
    }
  }
}

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      // Las páginas se piden siempre al servidor; la copia guardada solo se usa sin conexión.
      // Así una actualización normal muestra la última versión publicada.
      workbox: {
        globPatterns: ['**/*.{js,css}'],
        navigateFallback: null,
        runtimeCaching: [{
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: { cacheName: 'paginas', expiration: { maxEntries: 30 } }
        }]
      },
      manifest: {
        name: 'VanAlConcierto',
        short_name: 'VanAlConcierto',
        description: 'Reserva tu van al concierto',
        theme_color: '#FFB800',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    }),
    faqPage()
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
        }
      }
    }
  }
})