import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getPublishedDocuments } from '../db'

export const qualityRoute = new Hono<{ Bindings: Bindings }>()

const TOPICS = [
  'Aggregate Gradation', 'Sieve Analysis', 'Particle Shape', 'Material Cleanliness',
  'Bulk Density', 'Specific Gravity', 'Water Absorption', 'Durability',
  'Los Angeles Abrasion', 'Flakiness Index', 'Fines Content', 'Laboratory Testing'
]

qualityRoute.get('/', async (c) => {
  const db = c.env.DB
  const [logoUrl, documents] = await Promise.all([getLogoUrl(db), getPublishedDocuments(db)])

  return c.html(
    <Layout title="Quality Assurance & Technical Standards" description="TANSTONE's approach to quality assurance, technical testing principles and documentation." canonical="/quality" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/quality-laboratory/scientist-experiment.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Quality
          </div>
          <h1>Quality Assurance &amp; Technical Standards</h1>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <span class="eyebrow">Quality Topics</span>
          <h2>Technical Properties We Pay Attention To</h2>
          <p class="lede">
            These are the material properties most relevant to construction performance across our product
            range.
          </p>
        </div>
        <div class="grid-4">
          {TOPICS.map((t) => (
            <div class="text-center" style="padding:24px 12px;border:1px solid var(--border);background:var(--white)">
              <div class="icon-circle" style="margin:0 auto 12px">
                <i class="fa-solid fa-vial"></i>
              </div>
              <span style="font-size:.88rem;font-weight:700;font-family:var(--font-primary)">{t}</span>
            </div>
          ))}
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="split">
          <div>
            <span class="eyebrow">Standards Reference</span>
            <h2>Specification &amp; Compliance Approach</h2>
            <p>
              Material requirements are confirmed against the applicable project Bill of Quantities (BOQ),
              national road authority standard, or relevant technical specification agreed with the customer.
            </p>
            <div class="disclaimer-box">
              TANSTONE does not publish ISO, national, or laboratory accreditation claims without verified
              supporting evidence. Where certification or specific test documentation is required for a project,
              please contact our team directly to confirm current status.
            </div>
          </div>
          <div class="split-media">
            <img src="/static/assets/images/quality-laboratory/sieve-analysis-1.jpg" alt="Sieve analysis testing" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <span class="eyebrow">Technical Document Library</span>
          <h2>Documents &amp; Data Sheets</h2>
        </div>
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
