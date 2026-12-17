import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getPublishedEquipment } from '../db'

export const technologiesRoute = new Hono<{ Bindings: Bindings }>()

const PROCESSES = [
  { img: '/static/assets/images/crushing-screening/jaw-crusher.jpg', title: 'Primary Crushing', desc: 'Initial reduction of raw quarried rock into manageable sizes using primary crushing equipment.' },
  { img: '/static/assets/images/crushing-screening/cone-crusher.jpg', title: 'Secondary Crushing', desc: 'Further size reduction to bring material closer to target product gradings.' },
  { img: '/static/assets/images/crushing-screening/vibrating-screen-guide.jpg', title: 'Tertiary Crushing', desc: 'Fine crushing stages applied where finer gradings or shape improvement is required.' },
  { img: '/static/assets/images/crushing-screening/vibrating-screen-guide.jpg', title: 'Vibrating Screening', desc: 'Vibrating screens separate crushed material into distinct graded size fractions.' },
  { img: '/static/assets/images/products/crushed-stone-texture.jpg', title: 'Aggregate Separation', desc: 'Classification of material by size and type ahead of stockpiling.' },
  { img: '/static/assets/images/road-materials/crusher-run-pile.jpg', title: 'Conveyor Systems', desc: 'Conveyor systems move processed material between crushing, screening and stockpile stages.' },
  { img: '/static/assets/images/stockpiles/crushed-gravel-ground.jpg', title: 'Stockpiling', desc: 'Graded materials are stockpiled separately to preserve consistency and avoid cross-contamination.' },
  { img: '/static/assets/images/quality-laboratory/sieve-analysis-1.jpg', title: 'Quality Inspection', desc: 'Inspection checkpoints are applied at key stages of the production process.' }
]

technologiesRoute.get('/', async (c) => {
  const db = c.env.DB
  const [logoUrl, equipment] = await Promise.all([getLogoUrl(db), getPublishedEquipment(db)])

  return c.html(
    <Layout title="Crushing & Screening Technologies" description="An overview of TANSTONE's crushing, screening and aggregate processing stages." canonical="/technologies" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/crushing-screening/jaw-crusher.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Technologies
          </div>
          <h1>Crushing &amp; Screening Technologies</h1>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <span class="eyebrow">Processing Stages</span>
          <h2>How Raw Material Becomes Graded Product</h2>
        </div>
        <div class="grid-4">
          {PROCESSES.map((p) => (
            <div class="card">
              <div class="card-media">
                <img src={p.img} alt={p.title} loading="lazy" />
              </div>
              <div class="card-body">
                <h3 style="font-size:1.05rem">{p.title}</h3>
                <p style="font-size:.88rem">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="section-header">
          <span class="eyebrow">Equipment Profiles</span>
          <h2>Processing Equipment</h2>
        </div>
        {equipment.length > 0 ? (
          <div class="grid-3">
            {equipment.map((e) => (
              <div class="card">
                <div class="card-body">
                  <h3>{e.name}</h3>
                  <p>{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div class="disclaimer-box">
            TANSTONE does not publish specific equipment ownership or fleet details without confirmed, verified
            data. Equipment profiles will be published here once confirmed. For technical process questions,
            please{' '}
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
