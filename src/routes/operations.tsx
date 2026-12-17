import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getPublishedQuarryLocations } from '../db'

export const operationsRoute = new Hono<{ Bindings: Bindings }>()

const STAGES = [
  { icon: 'fa-solid fa-mountain', title: 'Quarry Operations', desc: 'Extraction and bench development at the quarry face, following planned extraction sequences.' },
  { icon: 'fa-solid fa-truck-ramp-box', title: 'Material Haulage', desc: 'Transport of extracted material from the quarry face to primary processing.' },
  { icon: 'fa-solid fa-gears', title: 'Primary Crushing', desc: 'Initial size reduction of raw quarried rock.' },
  { icon: 'fa-solid fa-filter', title: 'Secondary Crushing', desc: 'Further size reduction to approach target gradings.' },
  { icon: 'fa-solid fa-sliders', title: 'Screening & Sizing', desc: 'Vibrating screens separate material into graded size fractions.' },
  { icon: 'fa-solid fa-layer-group', title: 'Stockpile Management', desc: 'Graded materials are stockpiled by size and type ahead of dispatch.' },
  { icon: 'fa-solid fa-flask', title: 'Quality Checks', desc: 'Material checks applied at key points in the production process.' },
  { icon: 'fa-solid fa-truck', title: 'Loading & Dispatch', desc: 'Loading of confirmed orders for delivery or collection.' },
  { icon: 'fa-solid fa-route', title: 'Logistics Coordination', desc: 'Coordination of delivery scheduling with customer requirements.' },
  { icon: 'fa-solid fa-handshake', title: 'Supply Coordination', desc: 'Ongoing coordination with customers on supply volumes and timing.' }
]

operationsRoute.get('/', async (c) => {
  const db = c.env.DB
  const [logoUrl, locations] = await Promise.all([getLogoUrl(db), getPublishedQuarryLocations(db)])

  return c.html(
    <Layout title="Quarry & Operations" description="An overview of TANSTONE's quarrying and processing operations, from extraction to dispatch." canonical="/operations" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/quarries/quarry-rock-face.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Quarry &amp; Operations
          </div>
          <h1>Quarry &amp; Operations</h1>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <span class="eyebrow">Our Process</span>
          <h2>From Quarry Face to Dispatch</h2>
          <p class="lede">Our operations follow a structured sequence designed for consistent material quality and reliable supply.</p>
        </div>
        <div class="grid-4">
          {STAGES.map((s) => (
            <div>
              <div class="icon-circle">
                <i class={s.icon}></i>
              </div>
              <h3 style="font-size:1.05rem">{s.title}</h3>
              <p style="font-size:.9rem">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="grid-2">
          <div class="split-media">
            <img src="/static/assets/images/quarries/limestone-quarry-wall.jpg" alt="Quarry rock face" loading="lazy" />
          </div>
          <div class="split-media">
            <img src="/static/assets/images/quarries/quarry-face-2.jpg" alt="Quarry operation" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <span class="eyebrow">Operational Data</span>
          <h2>Quarry Locations</h2>
        </div>
        {locations.length > 0 ? (
          <table class="spec-table">
            {locations.map((l) => (
              <tr>
                <td>{l.name}</td>
                <td>
                  {l.region}, {l.country} — {l.description}
                </td>
              </tr>
            ))}
          </table>
        ) : (
          <div class="disclaimer-box">
            Specific quarry location and production data is pending confirmation and will be published here once
            verified. For current operational details relevant to your project, please{' '}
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
