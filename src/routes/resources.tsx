import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getPublishedArticles, getArticleBySlug, getPublishedDocuments } from '../db'

export const resourcesRoute = new Hono<{ Bindings: Bindings }>()

// ---------- Article listing ----------
resourcesRoute.get('/', async (c) => {
  const db = c.env.DB
  const [logoUrl, articles] = await Promise.all([getLogoUrl(db), getPublishedArticles(db)])

  return c.html(
    <Layout title="Technical Resources" description="Technical articles on aggregates, road construction materials and quality testing." canonical="/resources" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/quality-laboratory/scientist-lab.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Resources
          </div>
          <h1>Technical Resources</h1>
        </div>
      </section>

      <section class="section">
        <div class="tab-bar">
          <a href="/resources" class="active">
            Articles
          </a>
          <a href="/resources/documents">Technical Documents</a>
          <a href="/tools/aggregate-finder">Aggregate Finder</a>
          <a href="/tools/volume-calculator">Volume Calculator</a>
          <a href="/resources/company-profile">Company Profile</a>
        </div>
        <div class="grid-3">
          {articles.map((a) => (
            <a class="card" href={`/resources/${a.slug}`}>
              <div class="card-media">
                <img src={a.image_url || '/static/assets/images/quality-laboratory/scientist-lab.jpg'} alt={a.title} loading="lazy" />
              </div>
              <div class="card-body">
                <span class="eyebrow" style="margin-bottom:8px">
                  {a.category}
                </span>
                <h3>{a.title}</h3>
                <p style="font-size:.9rem">{a.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </Layout>
  )
})

// ---------- Technical document library ----------
resourcesRoute.get('/documents', async (c) => {
  const db = c.env.DB
  const [logoUrl, documents] = await Promise.all([getLogoUrl(db), getPublishedDocuments(db)])

  return c.html(
    <Layout title="Technical Documents" description="Technical documents and data sheets available from TANSTONE." canonical="/resources/documents" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/quality-laboratory/sieve-analysis-1.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / <a href="/resources">Resources</a> / Documents
          </div>
          <h1>Technical Documents</h1>
        </div>
      </section>
      <section class="section">
        {documents.length > 0 ? (
          <div class="grid-3">
            {documents.map((d) => (
              <a class="card" href={d.file_url || '#'} target="_blank" rel="noopener noreferrer">
                <div class="card-body">
                  <i class="fa-solid fa-file-pdf" style="color:var(--bronze);font-size:1.6rem;margin-bottom:10px"></i>
                  <h3 style="font-size:1rem">{d.title}</h3>
                  <p style="font-size:.85rem">{d.description}</p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div class="disclaimer-box">
            No technical documents have been published yet. Specific data sheets and test reports are provided
            upon request for confirmed orders — please{' '}
            <a href="/contact" style="color:var(--bronze)">
              contact our team
            </a>
            .
          </div>
        )}
      </section>
    </Layout>
  )
})

// ---------- Company profile ----------
resourcesRoute.get('/company-profile', async (c) => {
  const logoUrl = await getLogoUrl(c.env.DB)
  return c.html(
    <Layout title="Company Profile" description="Download the TANSTONE company profile document." canonical="/resources/company-profile" logoUrl={logoUrl}>
      <section class="section" style="padding-top:140px">
        <div class="success-box" style="max-width:560px;margin:0 auto">
          <i class="fa-solid fa-file-pdf" style="font-size:2.4rem;color:var(--bronze)"></i>
          <h2 style="margin-top:20px">Company Profile</h2>
          <p>
            A downloadable TANSTONE company profile document will be made available here once finalized and
            approved by the company. In the meantime, please contact our team directly for an introduction to our
            business.
          </p>
          <a class="btn btn-primary" href="/contact">
            Contact Us
          </a>
        </div>
      </section>
    </Layout>
  )
})

// ---------- Article detail ----------
resourcesRoute.get('/:slug', async (c) => {
  const db = c.env.DB
  const slug = c.req.param('slug')
  const article = await getArticleBySlug(db, slug)
  if (!article) return c.notFound()
  const logoUrl = await getLogoUrl(db)

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.published_at
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Resources', item: '/resources' },
        { '@type': 'ListItem', position: 2, name: article.title }
      ]
    }
  ]

  return c.html(
    <Layout
      title={article.meta_title || article.title}
      description={article.meta_description || article.excerpt || undefined}
      canonical={`/resources/${article.slug}`}
      logoUrl={logoUrl}
      structuredData={structuredData}
    >
      <section class="page-hero" style={`background-image:url('${article.image_url || '/static/assets/images/quality-laboratory/scientist-lab.jpg'}')`}>
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / <a href="/resources">Resources</a> / {article.title}
          </div>
          <h1>{article.title}</h1>
        </div>
      </section>
      <section class="section narrow-sm">
        <div dangerouslySetInnerHTML={{ __html: article.content || '' }}></div>
        <div class="btn-row" style="margin-top:40px">
          <a class="btn btn-outline" href="/resources">
            &larr; Back to Resources
          </a>
          <a class="btn btn-primary" href="/request-a-quote">
            Request a Quote
          </a>
        </div>
      </section>
    </Layout>
  )
})
