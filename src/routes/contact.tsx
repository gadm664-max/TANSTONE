import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, generateInquiryNumber, checkRateLimit, logSubmission } from '../db'
import { clientIp, field, isEmail } from '../security'
import { COMPANY, CONTACTS, whatsappLink, generalWhatsAppMessage, addressLines, mapsLink } from '../data/site'

export const contactRoute = new Hono<{ Bindings: Bindings }>()

contactRoute.get('/', async (c) => {
  const logoUrl = await getLogoUrl(c.env.DB)
  const success = c.req.query('success')
  const ref = c.req.query('ref')

  return c.html(
    <Layout
      title="Contact Us"
      description="Contact TANSTONE: head office at Office 116, 429 Mahando Street, Masaki, Dar es Salaam, Tanzania, with teams in Egypt, Tanzania and Uganda."
      canonical="/contact"
      logoUrl={logoUrl}
      keywords={['contact TANSTONE', 'quarry supplier Dar es Salaam', 'Masaki office', 'aggregates supplier Tanzania']}
      ogImage="/static/assets/images/hero/contact-banner.jpg"
      structuredData={[
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact TANSTONE',
          mainEntity: { '@id': `${new URL(c.req.url).origin}/#organization` }
        }
      ]}
    >
      <section class="page-hero" style="background-image:url('/static/assets/images/quarries/quarry-from-above.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Contact
          </div>
          <h1>Contact Us</h1>
        </div>
      </section>

      <section class="section contact-office">
        <div class="contact-office-grid">
          <div class="contact-office-info">
            <span class="eyebrow">Head Office</span>
            <h2>Visit TANSTONE in Dar es Salaam</h2>
            <address class="office-address">
              <span class="office-pin"><i class="fa-solid fa-location-dot"></i></span>
              <span>
                {addressLines().map((l, i) => (
                  <span class={i === 0 ? 'office-line office-line-main' : 'office-line'}>{l}</span>
                ))}
              </span>
            </address>
            <ul class="office-meta">
              <li>
                <i class="fa-solid fa-envelope"></i>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
              {CONTACTS.map((ct) => (
                <li>
                  <i class="fa-solid fa-phone"></i>
                  <span>{ct.country}:</span> <a href={ct.phoneHref}>{ct.phone}</a>
                </li>
              ))}
            </ul>
            <div class="btn-row">
              <a class="btn btn-primary" href={mapsLink()} target="_blank" rel="noopener noreferrer">
                <i class="fa-solid fa-diamond-turn-right"></i> Get Directions
              </a>
              <a class="btn btn-whatsapp" href={whatsappLink(CONTACTS[1].whatsappDigits, generalWhatsAppMessage())} target="_blank" rel="noopener noreferrer">
                <i class="fab fa-whatsapp"></i> WhatsApp
              </a>
            </div>
          </div>
          <figure class="contact-office-media">
            <img
              src="/static/assets/images/hero/contact-banner.jpg"
              alt="Contact TANSTONE - Office number 116, 429 Mahando Street, Masaki, P.O. Box 38568, Dar es Salaam, Tanzania. Offices in Egypt, Uganda and Tanzania."
              width="1024"
              height="576"
              loading="eager"
            />
          </figure>
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="section-header">
          <span class="eyebrow">Regional Teams</span>
          <h2>Reach Us in Egypt, Tanzania and Uganda</h2>
        </div>
        <div class="grid-3" style="margin-bottom:60px">
          {CONTACTS.map((ct) => (
            <div class="card" style="padding:28px">
              <div class="icon-circle">
                <i class="fa-solid fa-location-dot"></i>
              </div>
              <h3>{ct.country}</h3>
              <p>{ct.phone}</p>
              <div class="btn-row">
                <a class="btn btn-outline btn-sm" href={ct.phoneHref}>
                  Call
                </a>
                <a class="btn btn-whatsapp btn-sm" href={whatsappLink(ct.whatsappDigits, generalWhatsAppMessage())} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        <div class="split">
          <div>
            {success === '1' && ref ? (
              <div class="success-box">
                <i class="fa-solid fa-circle-check" style="font-size:2.2rem;color:var(--green)"></i>
                <h2 style="margin-top:16px">Thank You</h2>
                <p>Your message has been received. Our team will respond shortly.</p>
                <div class="ref-code">{ref}</div>
              </div>
            ) : (
              <form class="form-card" method="POST" action="/contact/submit">
                <div class="hp-field" aria-hidden="true"><label>Website<input type="text" name="website" tabindex={-1} autocomplete="off" /></label></div>
                <h3>Send Us a Message</h3>
                <div class="form-row">
                  <div class="form-group">
                    <label>
                      Full Name <span class="req">*</span>
                    </label>
                    <input type="text" name="name" required />
                  </div>
                  <div class="form-group">
                    <label>
                      Email <span class="req">*</span>
                    </label>
                    <input type="email" name="email" required />
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label>Phone</label>
                    <input type="text" name="phone" />
                  </div>
                  <div class="form-group">
                    <label>Country</label>
                    <input type="text" name="country" />
                  </div>
                </div>
                <div class="form-group">
                  <label>Subject</label>
                  <input type="text" name="subject" />
                </div>
                <div class="form-group">
                  <label>
                    Message <span class="req">*</span>
                  </label>
                  <textarea name="message" rows={5} required maxlength={4000}></textarea>
                </div>
                <button class="btn btn-primary btn-block" type="submit">
                  Send Message
                </button>
              </form>
            )}
          </div>
          <div class="split-media">
            <img src="/static/assets/images/quarries/quarry-rock-face.jpg" alt="TANSTONE operations" loading="lazy" />
          </div>
        </div>
      </section>
    </Layout>
  )
})

contactRoute.post('/submit', async (c) => {
  const db = c.env.DB
  const ip = clientIp(c)

  const allowed = await checkRateLimit(db, ip, 'contact', 10)
  if (!allowed) {
    return c.html(
      <Layout title="Contact Us" canonical="/contact">
        <section class="section" style="padding-top:140px">
          <div class="alert-error" style="max-width:560px;margin:0 auto">
            Too many submissions from your network today. Please try again later or contact us by phone/WhatsApp.
          </div>
        </section>
      </Layout>,
      429
    )
  }

  const body = await c.req.parseBody()
  // Honeypot: real visitors never fill this hidden field; bots usually do.
  if (field(body.website, 200)) return c.redirect('/contact?success=1')
  const name = field(body.name, 120)
  const email = field(body.email, 254)
  const message = field(body.message, 4000)
  if (!name || !isEmail(email) || !message) {
    return c.redirect('/contact')
  }

  const inquiryNumber = generateInquiryNumber('INQ')
  await db
    .prepare(
      `INSERT INTO customer_inquiries (inquiry_number, name, email, phone, country, subject, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(inquiryNumber, name, email, field(body.phone, 40), field(body.country, 80), field(body.subject, 200), message)
    .run()

  await logSubmission(db, ip, 'contact')

  return c.redirect(`/contact?success=1&ref=${inquiryNumber}`)
})
