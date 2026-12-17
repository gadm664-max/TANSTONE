import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getPublishedFleet } from '../db'

export const fleetRoute = new Hono<{ Bindings: Bindings }>()

fleetRoute.get('/', async (c) => {
  const db = c.env.DB
  const [logoUrl, fleet] = await Promise.all([getLogoUrl(db), getPublishedFleet(db)])

  return c.html(
    <Layout title="Fleet & Logistics" description="An overview of TANSTONE's approach to delivery logistics and fleet coordination." canonical="/fleet" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/fleet/tipper-trucks.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Fleet &amp; Logistics
          </div>
          <h1>Fleet &amp; Logistics</h1>
        </div>
      </section>

      <section class="section">
        <div class="split">
          <div>
            <span class="eyebrow">Delivery Coordination</span>
            <h2>Reliable Logistics From Stockpile to Site</h2>
            <p>
              Delivery of confirmed orders is coordinated according to project schedules, delivery location and
              available transport capacity. We work with customers to plan delivery timing that supports their
              project programme.
            </p>
            <p>
              We do not publish specific fleet size, vehicle counts or delivery guarantees without confirmed,
              verifiable data. Logistics arrangements, lead times and delivery capability are confirmed on a
              project-by-project basis during the quotation process.
            </p>
            <a class="btn btn-primary" href="/request-a-quote">
              Request a Quote
            </a>
          </div>
          <div class="split-media">
            <img src="/static/assets/images/fleet/tipper-trucks.jpg" alt="Delivery vehicle" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="section-header">
          <span class="eyebrow">Fleet Profile</span>
          <h2>Vehicles &amp; Capacity</h2>
        </div>
        {fleet.length > 0 ? (
          <div class="grid-3">
            {fleet.map((f) => (
              <div class="card">
                <div class="card-body">
                  <h3>{f.vehicle_type}</h3>
                  <p>{f.description}</p>
                  {f.capacity && (
                    <p style="font-size:.85rem;color:var(--bronze);font-weight:600">
                      Capacity: {f.capacity}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div class="disclaimer-box">
            Specific fleet composition and capacity details are pending confirmation. Delivery capability for
            your project is confirmed directly during the quotation process — please{' '}
            <a href="/request-a-quote" style="color:var(--bronze)">
              request a quote
            </a>{' '}
            or{' '}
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
