import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl } from '../db'

export const legalRoute = new Hono<{ Bindings: Bindings }>()

legalRoute.get('/privacy-policy', async (c) => {
  const logoUrl = await getLogoUrl(c.env.DB)
  return c.html(
    <Layout title="Privacy Policy" description="TANSTONE Privacy Policy." canonical="/privacy-policy" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/hero/hero-quarry-sunset.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Privacy Policy
          </div>
          <h1>Privacy Policy</h1>
        </div>
      </section>
      <section class="section narrow-sm legal-body">
        <p>
          TANSTONE ("we", "us", "our") respects your privacy. This Privacy Policy explains how we collect, use
          and protect information submitted through this website, such as contact and quote request forms.
        </p>
        <h2>Information We Collect</h2>
        <p>
          We collect information you voluntarily provide via our contact, quote request and inquiry forms,
          including your name, company, email address, phone number, country and project details, as well as
          any files you choose to upload.
        </p>
        <h2>How We Use Information</h2>
        <p>
          Information submitted is used solely to respond to your inquiry, prepare quotations, and communicate
          with you regarding your request. We do not sell or rent personal information to third parties.
        </p>
        <h2>Data Storage</h2>
        <p>
          Submitted data is stored securely using Cloudflare's database and storage infrastructure and is
          retained only as long as necessary to fulfil the purpose for which it was collected.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy-related questions, please contact us at{' '}
          <a href="mailto:khaled.tolan@kemetworldwide.com" style="color:var(--bronze)">
            khaled.tolan@kemetworldwide.com
          </a>
          .
        </p>
      </section>
    </Layout>
  )
})

legalRoute.get('/terms-conditions', async (c) => {
  const logoUrl = await getLogoUrl(c.env.DB)
  return c.html(
    <Layout title="Terms & Conditions" description="TANSTONE Terms & Conditions." canonical="/terms-conditions" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/hero/hero-quarry-sunset.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Terms &amp; Conditions
          </div>
          <h1>Terms &amp; Conditions</h1>
        </div>
      </section>
      <section class="section narrow-sm legal-body">
        <p>
          These Terms &amp; Conditions govern your use of this website and any quotation or inquiry submitted
          through it.
        </p>
        <h2>Quotations</h2>
        <p>
          Submission of a quote request through this website does not constitute a binding order. All pricing,
          availability and delivery details are confirmed separately by our team following review of your
          request.
        </p>
        <h2>Product Information</h2>
        <p>
          Material descriptions and technical information on this website are provided for general guidance.
          Specific technical specifications, where not explicitly confirmed, are available upon request and
          should be verified before use in project design or procurement.
        </p>
        <h2>Limitation of Liability</h2>
        <p>
          TANSTONE makes reasonable efforts to ensure the accuracy of information published on this website but
          does not guarantee its completeness or applicability to any specific project without direct
          confirmation from our team.
        </p>
        <h2>Governing Terms</h2>
        <p>
          Specific commercial terms, delivery conditions and warranties are agreed directly between TANSTONE and
          the customer as part of the formal quotation and order process.
        </p>
      </section>
    </Layout>
  )
})
