import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl } from '../db'
import { COMPANY } from '../data/site'

export const aboutRoute = new Hono<{ Bindings: Bindings }>()

aboutRoute.get('/', async (c) => {
  const logoUrl = await getLogoUrl(c.env.DB)
  return c.html(
    <Layout title="About TANSTONE" description="Learn about TANSTONE's focus, mission, vision and values in quarrying, aggregates and mineral technologies." canonical="/about" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/quarries/excavator-rocky-quarry.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / About Us
          </div>
          <h1>About TANSTONE</h1>
        </div>
      </section>

      <section class="section">
        <div class="split">
          <div>
            <span class="eyebrow">Who We Are</span>
            <h2>International Quarrying, Aggregates &amp; Mineral Technologies</h2>
            <p>
              TANSTONE is engaged in quarrying, aggregate processing and mineral technologies, supplying
              construction materials to contractors, concrete producers and infrastructure projects across our
              target markets.
            </p>
            <p>
              We combine technical knowledge of material properties with operational discipline across
              extraction, processing and logistics — building customer-focused supply partnerships rather than
              one-off transactions.
            </p>
          </div>
          <div class="split-media">
            <img src="/static/assets/images/quarries/glensanda-quarry.jpg" alt="Quarry operation overview" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="split reverse">
          <div class="split-media">
            <img src="/static/assets/images/crushing-screening/cone-crusher.jpg" alt="Crushing and screening equipment" loading="lazy" />
          </div>
          <div>
            <span class="eyebrow">Business Focus</span>
            <h2>From Quarry Face to Finished Product</h2>
            <p>
              Our business spans the extraction of raw rock material, crushing and screening into graded
              aggregates, and production of sand and mineral by-products for construction and industrial
              applications.
            </p>
            <p>
              We work with contractors, ready-mix concrete producers, road authorities and infrastructure
              developers, supplying materials subject to confirmed project specification and order confirmation.
            </p>
          </div>
        </div>
      </section>

      <section class="section section-dark">
        <div class="grid-2">
          <div class="card" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);padding:40px">
            <span class="eyebrow">Our Mission</span>
            <h2>Mission</h2>
            <p style="color:rgba(255,255,255,.75)">{COMPANY.mission}</p>
          </div>
          <div class="card" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);padding:40px">
            <span class="eyebrow">Our Vision</span>
            <h2>Vision</h2>
            <p style="color:rgba(255,255,255,.75)">{COMPANY.vision}</p>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <span class="eyebrow">Our Values</span>
          <h2>Principles That Guide Our Work</h2>
        </div>
        <div class="value-list">
          {COMPANY.values.map((v) => (
            <div class="value-item">
              <h3>{v.name}</h3>
              <p style="margin:0">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="split">
          <div>
            <span class="eyebrow">Health, Safety &amp; Environment</span>
            <h2>Protecting Our People and Communities</h2>
            <p>
              Safety is treated as a core operational priority across our quarrying and processing activities.
              We are committed to maintaining safe working practices for our teams, contractors and partners, and
              to operating with respect for the surrounding environment and community.
            </p>
            <p>
              Specific certifications or accreditations are referenced only where they have been formally
              confirmed and verified — please contact our team for current documentation relevant to your
              project.
            </p>
          </div>
          <div class="split-media">
            <img src="/static/assets/images/quality-laboratory/scientist-lab.jpg" alt="Quality and safety inspection" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="section section-tight">
        <div class="split reverse">
          <div class="split-media">
            <img src="/static/assets/images/team/construction-team-meeting.jpg" alt="Team coordination meeting" loading="lazy" />
          </div>
          <div>
            <span class="eyebrow">Our Customers &amp; Approach</span>
            <h2>A Partnership-Driven, International Approach</h2>
            <p>
              We work with customers across our target markets, bringing a consistent technical and
              operational approach to every relationship, regardless of project scale.
            </p>
            <a class="btn btn-primary" href="/contact">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
})
