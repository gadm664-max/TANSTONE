import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import {
  getCategories,
  getPublishedArticles,
  getLogoUrl
} from '../db'
import { COMPANY, CONTACTS, whatsappLink, generalWhatsAppMessage } from '../data/site'

export const homeRoute = new Hono<{ Bindings: Bindings }>()

const APPLICATION_ICONS: { icon: string; label: string }[] = [
  { icon: 'fa-solid fa-cubes', label: 'Ready-Mix Concrete' },
  { icon: 'fa-solid fa-road', label: 'Road Construction' },
  { icon: 'fa-solid fa-trowel', label: 'Asphalt Production' },
  { icon: 'fa-solid fa-building', label: 'Building Foundations' },
  { icon: 'fa-solid fa-border-all', label: 'Concrete Blocks' },
  { icon: 'fa-solid fa-road-circle-check', label: 'Paving' },
  { icon: 'fa-solid fa-water', label: 'Drainage' },
  { icon: 'fa-solid fa-industry', label: 'Infrastructure Development' }
]

homeRoute.get('/', async (c) => {
  const db = c.env.DB
  const [categories, articles, logoUrl] = await Promise.all([
    getCategories(db),
    getPublishedArticles(db, 3),
    getLogoUrl(db)
  ])

  return c.html(
    <Layout
      title="TANSTONE — International Quarrying, Aggregates & Mineral Technologies"
      description="TANSTONE supplies crushed aggregates, sand, road and asphalt materials, sub-base, rock and filtration media across Egypt, Tanzania and Uganda. Head office: Masaki, Dar es Salaam."
      canonical="/"
      keywords={['crushed aggregates supplier', 'quarry Tanzania', 'aggregates Egypt', 'aggregates Uganda', 'road base materials', 'concrete aggregates']}
      logoUrl={logoUrl}
    >
      {/* Hero video — clean, no text burned over the footage */}
      <section class="hero-video" aria-label="TANSTONE quarry operations">
        <div class="hero-video-frame">
          <div class="hero-video-fallback" style="background-image:url('/static/assets/images/hero/hero-quarry-sunset.jpg')"></div>
          <video
            class="hero-video-el"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
            poster="/static/assets/images/hero/hero-quarry-sunset.jpg"
            aria-hidden="true"
          >
            <source src="/static/assets/video/hero.webm" type="video/webm" />
            <source src="/static/assets/video/hero.mp4" type="video/mp4" />
          </video>
          <div class="hero-video-shade"></div>
        </div>
      </section>

      {/* Hero copy + key figures (separated from the video) */}
      <section class="hero-intro">
        <div class="hero-intro-inner">
          <div class="hero-intro-copy">
            <span class="eyebrow">TANSTONE &middot; {COMPANY.descriptor}</span>
            <h1>Engineering Materials for the Foundations of Progress.</h1>
            <p class="lede">
              TANSTONE supplies crushed aggregates, sand, road construction materials and mineral products to
              contractors, concrete producers and infrastructure projects, backed by technical knowledge and
              operational discipline.
            </p>
            <div class="btn-row">
              <a class="btn btn-amber" href="/products">
                Explore Products <i class="fa-solid fa-arrow-right"></i>
              </a>
              <a class="btn btn-outline" href="/request-a-quote">
                Request a Quote
              </a>
            </div>
            <div class="hero-tag">Quarrying &middot; Crushing &amp; Screening &middot; Aggregates &middot; Mineral Technologies</div>
          </div>
          <dl class="hero-stats">
            <div class="hero-stat"><dt data-count="6">6</dt><dd>Product Categories</dd></div>
            <div class="hero-stat"><dt data-count="26">26</dt><dd>Product Lines</dd></div>
            <div class="hero-stat"><dt data-count="3">3</dt><dd>Countries Served</dd></div>
            <div class="hero-stat"><dt>24/7</dt><dd>WhatsApp Support</dd></div>
          </dl>
        </div>
      </section>

      {/* Company Intro */}
      <section class="section">
        <div class="split">
          <div>
            <span class="eyebrow">Who We Are</span>
            <h2>Material Expertise. Industrial Focus. Reliable Partnerships.</h2>
            <p>
              TANSTONE operates across quarrying, aggregate processing and mineral technologies, serving
              construction, infrastructure and industrial customers with a disciplined, technically grounded
              approach to material supply.
            </p>
            <p>
              Our focus is on consistent material quality, transparent technical communication and dependable
              logistics — supporting partners who need confidence in what is delivered to site.
            </p>
            <a class="btn btn-outline" href="/about">
              Discover TANSTONE
            </a>
          </div>
          <div class="split-media reveal">
            <img src="/static/assets/images/site/quarry-aerial.jpg" alt="Aerial view of a terraced quarry at golden hour" width="1280" height="720" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section class="section section-white section-border-top">
        <div class="section-header center reveal">
          <span class="eyebrow">Product Range</span>
          <h2>Materials Across the Construction Value Chain</h2>
          <p class="lede" style="margin:0 auto">
            From concrete aggregates to filtration media, explore our product categories below.
          </p>
        </div>
        <div class="grid-3 stagger">
          {categories.map((cat) => (
            <a class="category-card" href={`/products/${cat.slug}`}>
              <img src={cat.hero_image || '/static/assets/images/products/gravel-aggregate-pile.jpg'} alt={cat.name} loading="lazy" />
              <div class="category-card-text">
                <h3>{cat.name}</h3>
                <span>
                  View Products <i class="fa-solid fa-arrow-right"></i>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section class="section section-dark">
        <div class="section-header center reveal">
          <span class="eyebrow">Applications</span>
          <h2>Materials Suited to a Wide Range of Uses</h2>
        </div>
        <div class="grid-4 stagger">
          {APPLICATION_ICONS.map((a) => (
            <div>
              <div class="icon-circle">
                <i class={a.icon}></i>
              </div>
              <h3 style="font-size:1.05rem">{a.label}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Operations */}
      <section class="section">
        <div class="split reverse">
          <div class="split-media reveal">
            <img src="/static/assets/images/site/crushing-conveyor.jpg" alt="Crusher and conveyor processing crushed stone" width="1280" height="720" loading="lazy" />
          </div>
          <div>
            <span class="eyebrow">Quarry &amp; Operations</span>
            <h2>Disciplined Processing From Quarry Face to Stockpile</h2>
            <ul style="margin:24px 0">
              {[
                'Quarry extraction and bench development',
                'Primary, secondary and tertiary crushing',
                'Vibrating screening and size separation',
                'Aggregate washing where applicable',
                'Stockpile management and quality checks',
                'Loading, dispatch and supply coordination'
              ].map((item) => (
                <li style="padding:10px 0;border-bottom:1px solid var(--border);display:flex;gap:10px;align-items:center">
                  <i class="fa-solid fa-check" style="color:var(--bronze)"></i> {item}
                </li>
              ))}
            </ul>
            <a class="btn btn-outline" href="/operations">
              View Operations
            </a>
          </div>
        </div>
      </section>

      {/* Quality */}
      <section class="section section-green">
        <div class="section-header center reveal">
          <span class="eyebrow" style="color:var(--amber-light)">
            Quality Assurance
          </span>
          <h2>Technical Discipline, Applied Consistently</h2>
          <p class="lede" style="margin:0 auto;color:rgba(255,255,255,.8)">
            We apply recognized testing principles and transparent documentation practices across our material
            supply process.
          </p>
        </div>
        <div class="text-center">
          <a class="btn btn-outline-light" href="/quality">
            Explore Quality Standards
          </a>
        </div>
      </section>

      {/* Why TANSTONE */}
      <section class="section">
        <div class="section-header reveal">
          <span class="eyebrow">Why TANSTONE</span>
          <h2>Built on Values That Guide Every Supply Relationship</h2>
        </div>
        <div class="value-list stagger">
          {COMPANY.values.map((v) => (
            <div class="value-item">
              <h3>{v.name}</h3>
              <p style="margin:0">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      {articles.length > 0 && (
        <section class="section section-white section-border-top">
          <div class="section-header reveal">
            <span class="eyebrow">Technical Resources</span>
            <h2>Latest Technical Articles</h2>
          </div>
          <div class="grid-3 stagger">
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
      )}

      {/* Contact Markets */}
      <section class="section section-dark">
        <div class="section-header center reveal">
          <span class="eyebrow">Our Markets</span>
          <h2>Reach Our Team Directly</h2>
        </div>
        <div class="grid-3">
          {CONTACTS.map((ct) => (
            <div class="card" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);padding:28px">
              <h3>{ct.country}</h3>
              <p>{ct.phone}</p>
              <div class="btn-row">
                <a class="btn btn-outline-light btn-sm" href={ct.phoneHref}>
                  Call
                </a>
                <a class="btn btn-whatsapp btn-sm" href={whatsappLink(ct.whatsappDigits, generalWhatsAppMessage())} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section class="section text-center">
        <h2>Ready to Discuss Your Material Requirements?</h2>
        <p class="lede" style="margin:0 auto 32px">
          Our team is ready to support your project with technical guidance and dependable supply.
        </p>
        <div class="btn-row" style="justify-content:center">
          <a class="btn btn-primary" href="/request-a-quote">
            Request a Quote
          </a>
          <a class="btn btn-outline" href={whatsappLink(CONTACTS[0].whatsappDigits, generalWhatsAppMessage())} target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </a>
        </div>
      </section>
    </Layout>
  )
})
