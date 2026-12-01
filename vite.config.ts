import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'

/**
 * Inyecta la URL pública del sitio (canonical, Open Graph y sitemap) cuando se
 * define `VITE_SITE_URL`. Sin dominio configurado se eliminan las etiquetas que
 * necesitan una URL absoluta, para no publicar metadatos rotos.
 */
function seoPlugin(): Plugin {
  return {
    name: 'optimiza-seo',
    transformIndexHtml(html) {
      const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
      const analyticsToken = (process.env.VITE_CF_ANALYTICS_TOKEN || '').trim()
      const analytics = analyticsToken
        ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${analyticsToken}"}'></script>`
        : ''
      const withAnalytics = html.replace('%ANALYTICS%', analytics)
      if (!siteUrl) {
        return withAnalytics.replace(/\n\s*<!-- seo:absolute:start -->[\s\S]*?<!-- seo:absolute:end -->/g, '')
      }
      return withAnalytics.replaceAll('%SITE_URL%', siteUrl)
    },
  }
}

export default defineConfig({
  // GitHub Pages sirve desde /optimizaCortes/; Cloudflare Pages y un dominio
  // propio sirven desde la raíz. El workflow de Pages define VITE_BASE.
  base: process.env.VITE_BASE || '/',
  plugins: [react(), seoPlugin()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.{test,spec}.ts?(x)'],
  },
})
