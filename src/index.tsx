import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { contextStorage } from 'hono/context-storage'
import type { Bindings } from './types'
import { securityHeaders } from './security'

import { homeRoute } from './routes/home'
import { productsRoute, productItemRoute } from './routes/products'
import { aboutRoute } from './routes/about'
import { operationsRoute } from './routes/operations'
import { technologiesRoute } from './routes/technologies'
import { qualityRoute } from './routes/quality'
import { fleetRoute } from './routes/fleet'
import { projectsRoute } from './routes/projects'
import { resourcesRoute } from './routes/resources'
import { toolsRoute } from './routes/tools'
import { contactRoute } from './routes/contact'
import { quoteRoute } from './routes/quote'
import { legalRoute } from './routes/legal'
import { adminRoute } from './routes/admin'

const app = new Hono<{ Bindings: Bindings }>()

app.use('*', contextStorage())
app.use('*', securityHeaders)

// Static assets (images, CSS, favicon)
app.use('/static/*', serveStatic({ root: './public' }))

// R2-backed asset serving (e.g. uploaded logo)
app.get('/assets/r2/*', async (c) => {
  const key = decodeURIComponent(c.req.path.replace('/assets/r2/', ''))
  // Only the public branding folder is served. Customer uploads (quote attachments) must never be public.
  if (!/^branding\/[A-Za-z0-9._-]+$/.test(key)) return c.notFound()
  if (!c.env.R2) return c.notFound()
  const object = await c.env.R2.get(key)
  if (!object) return c.notFound()
  const type = object.httpMetadata?.contentType || ''
  if (!/^image\/(png|jpeg|webp|gif)$/.test(type)) return c.notFound()
  return new Response(object.body, {
    headers: {
      'Content-Type': type,
      'Content-Disposition': 'inline',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
      'Cache-Control': 'public, max-age=86400'
    }
  })
})

// SEO files
app.get('/robots.txt', (c) =>
  c.text(`User-agent: *
Allow: /
Disallow: /admin
Disallow: /request-a-quote/submit
Disallow: /contact/submit
Sitemap: ${new URL(c.req.url).origin}/sitemap.xml
`)
)

app.get('/sitemap.xml', async (c) => {
  const db = c.env.DB
  const origin = new URL(c.req.url).origin
  const staticPaths = [
    '/', '/about', '/products', '/operations', '/technologies', '/quality',
    '/fleet', '/projects', '/resources', '/resources/documents', '/resources/company-profile',
    '/tools/aggregate-finder', '/tools/volume-calculator', '/request-a-quote', '/contact',
    '/privacy-policy', '/terms-conditions'
  ]
  const categories = await db.prepare('SELECT slug FROM product_categories').all<{ slug: string }>()
  const products = await db.prepare('SELECT slug FROM products').all<{ slug: string }>()
  const articles = await db.prepare('SELECT slug FROM articles WHERE is_published = 1').all<{ slug: string }>()

  const prio = (u: string) => (u === '/' ? '1.0' : u.startsWith('/products') || u === '/request-a-quote' ? '0.9' : u === '/privacy-policy' || u === '/terms-conditions' ? '0.3' : '0.7')
  const today = new Date().toISOString().slice(0, 10)
  const urls = [
    ...staticPaths,
    ...(categories.results || []).map((r) => `/products/${r.slug}`),
    ...(products.results || []).map((r) => `/products/item/${r.slug}`),
    ...(articles.results || []).map((r) => `/resources/${r.slug}`)
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${origin}${u}</loc><lastmod>${today}</lastmod><priority>${prio(u)}</priority></url>`).join('\n')}
</urlset>`

  return c.body(xml, 200, { 'Content-Type': 'application/xml' })
})

// Route modules
app.route('/', homeRoute)
app.route('/about', aboutRoute)
app.route('/products/item', productItemRoute)
app.route('/products', productsRoute)
app.route('/operations', operationsRoute)
app.route('/technologies', technologiesRoute)
app.route('/quality', qualityRoute)
app.route('/fleet', fleetRoute)
app.route('/projects', projectsRoute)
app.route('/resources', resourcesRoute)
app.route('/tools', toolsRoute)
app.route('/contact', contactRoute)
app.route('/request-a-quote', quoteRoute)
app.route('/', legalRoute)
app.route('/admin', adminRoute)

export default app
