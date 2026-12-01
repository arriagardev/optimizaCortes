import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
const today = new Date().toISOString().slice(0, 10)

mkdirSync(dist, { recursive: true })

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : ['# Define VITE_SITE_URL para publicar sitemap.xml']),
  '',
].join('\n')

writeFileSync(join(dist, 'robots.txt'), robots)

if (!siteUrl) {
  console.log('[seo] VITE_SITE_URL no definido: robots.txt sin sitemap.')
  process.exit(0)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`

writeFileSync(join(dist, 'sitemap.xml'), sitemap)
console.log(`[seo] robots.txt y sitemap.xml generados para ${siteUrl}`)
