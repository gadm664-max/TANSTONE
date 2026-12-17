import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getAllProducts, generateInquiryNumber, checkRateLimit, logSubmission, getProductBySlug } from '../db'
import { clientIp, field, isEmail, safeFileName, ATTACHMENT_TYPES, ATTACHMENT_MAX_BYTES } from '../security'

export const quoteRoute = new Hono<{ Bindings: Bindings }>()

quoteRoute.get('/', async (c) => {
  const db = c.env.DB
  const [logoUrl, products] = await Promise.all([getLogoUrl(db), getAllProducts(db)])
  const prefProduct = c.req.query('product') || ''

  return c.html(
    <Layout title="Request a Quote" description="Submit a quotation request to TANSTONE for one or more products." canonical="/request-a-quote" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/applications/concrete-mixer-site.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Request a Quote
          </div>
          <h1>Request a Quote</h1>
        </div>
      </section>

      <section class="section narrow">
        <form class="form-card" method="POST" action="/request-a-quote/submit" enctype="multipart/form-data">
          <div class="hp-field" aria-hidden="true"><label>Website<input type="text" name="website" tabindex={-1} autocomplete="off" /></label></div>
          <h3>Contact Information</h3>
          <div class="form-row">
            <div class="form-group">
              <label>Company Name</label>
              <input type="text" name="company_name" />
            </div>
            <div class="form-group">
              <label>
                Contact Name <span class="req">*</span>
              </label>
              <input type="text" name="contact_name" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>
                Email <span class="req">*</span>
              </label>
              <input type="email" name="email" required />
            </div>
            <div class="form-group">
              <label>Phone</label>
              <input type="text" name="phone" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Country</label>
              <input type="text" name="country" />
            </div>
            <div class="form-group">
              <label>Delivery Location</label>
              <input type="text" name="delivery_location" />
            </div>
          </div>
          <div class="form-group">
            <label>Project Type</label>
            <input type="text" name="project_type" placeholder="e.g. Road construction, Ready-mix plant" />
          </div>

          <h3 style="margin-top:34px">Requested Products</h3>
          <div id="lineItems">
            <div class="line-item-row">
              <div class="form-group" style="margin:0">
                <label>Product</label>
                <select name="product_name[]">
                  <option value="">Select a product</option>
                  {products.map((p) => (
                    <option value={p.name} selected={p.name === prefProduct}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div class="form-group" style="margin:0">
                <label>Quantity</label>
                <input type="text" name="quantity[]" placeholder="e.g. 100" />
              </div>
              <div class="form-group" style="margin:0">
                <label>Unit</label>
                <select name="unit[]">
                  <option value="tonnes">Tonnes</option>
                  <option value="m3">m³</option>
                  <option value="truckloads">Truckloads</option>
                </select>
              </div>
              <button type="button" class="remove-line" onclick="this.closest('.line-item-row').remove()">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
          <button type="button" id="addLineBtn" class="add-line-btn">
            + Add Another Product
          </button>

          <h3 style="margin-top:34px">Additional Information</h3>
          <div class="form-group">
            <label>Message / Notes</label>
            <textarea name="message" rows={4} maxlength={4000}></textarea>
          </div>
          <div class="form-group">
            <label>Attachment (BOQ, drawing, specification — optional)</label>
            <input type="file" name="attachment" accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.csv,.txt" />
            <small style="color:var(--slate)">PDF, image, Word, Excel or text file, up to 8 MB.</small>
          </div>

          <button class="btn btn-primary btn-block" type="submit">
            Submit Quote Request
          </button>
        </form>
      </section>

      <script
        dangerouslySetInnerHTML={{
          __html: `
          (function(){
            var template = document.querySelector('.line-item-row').cloneNode(true);
            document.getElementById('addLineBtn').addEventListener('click', function(){
              var row = template.cloneNode(true);
              row.querySelectorAll('select').forEach(function(s){ s.selectedIndex = 0; });
              row.querySelectorAll('input').forEach(function(i){ i.value = ''; });
              row.querySelector('.remove-line').addEventListener('click', function(){ row.remove(); });
              document.getElementById('lineItems').appendChild(row);
            });
          })();
        `
        }}
      ></script>
    </Layout>
  )
})

quoteRoute.get('/success', async (c) => {
  const logoUrl = await getLogoUrl(c.env.DB)
  const ref = c.req.query('ref') || ''
  return c.html(
    <Layout title="Quote Request Submitted" canonical="/request-a-quote/success" logoUrl={logoUrl}>
      <section class="section" style="padding-top:140px">
        <div class="success-box" style="max-width:560px;margin:0 auto">
          <i class="fa-solid fa-circle-check" style="font-size:2.4rem;color:var(--green)"></i>
          <h2 style="margin-top:20px">Quote Request Received</h2>
          <p>Thank you. Your request has been logged and our team will follow up with pricing and availability.</p>
          <div class="ref-code">{ref}</div>
          <p style="font-size:.85rem">Please reference this number in any follow-up communication.</p>
          <a class="btn btn-outline" href="/">
            Return Home
          </a>
        </div>
      </section>
    </Layout>
  )
})

quoteRoute.post('/submit', async (c) => {
  const db = c.env.DB
  const ip = clientIp(c)

  const allowed = await checkRateLimit(db, ip, 'quote', 10)
  if (!allowed) {
    return c.html(
      <Layout title="Request a Quote" canonical="/request-a-quote">
        <section class="section" style="padding-top:140px">
          <div class="alert-error" style="max-width:560px;margin:0 auto">
            Too many submissions from your network today. Please try again later or contact us by phone/WhatsApp.
          </div>
        </section>
      </Layout>,
      429
    )
  }

  const body = await c.req.parseBody({ all: true })
  if (field(body.website, 200)) return c.redirect('/request-a-quote/success?ref=QR-RECEIVED')
  const contactName = field(body.contact_name, 120)
  const email = field(body.email, 254)
  if (!contactName || !isEmail(email)) {
    return c.redirect('/request-a-quote')
  }

  const inquiryNumber = generateInquiryNumber('QR')

  let attachmentUrl: string | null = null
  const file = body.attachment as File | undefined
  if (file && typeof file === 'object' && 'arrayBuffer' in file && file.size > 0) {
    if (!c.env.R2 || file.size > ATTACHMENT_MAX_BYTES || !ATTACHMENT_TYPES.has(file.type)) {
      return c.redirect('/request-a-quote?error=attachment')
    }
    const key = `quote-attachments/${inquiryNumber}-${safeFileName(file.name)}`
    await c.env.R2.put(key, await file.arrayBuffer(), {
      httpMetadata: { contentType: file.type, contentDisposition: 'attachment' }
    })
    attachmentUrl = key
  }

  const result = await db
    .prepare(
      `INSERT INTO quote_requests (inquiry_number, company_name, contact_name, email, phone, country, delivery_location, project_type, message, attachment_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      inquiryNumber,
      field(body.company_name, 150),
      contactName,
      email,
      field(body.phone, 40),
      field(body.country, 80),
      field(body.delivery_location, 200),
      field(body.project_type, 120),
      field(body.message, 4000),
      attachmentUrl
    )
    .run()

  const quoteRequestId = result.meta.last_row_id

  const productNames = Array.isArray(body['product_name[]']) ? body['product_name[]'] : body['product_name[]'] ? [body['product_name[]']] : []
  const quantities = Array.isArray(body['quantity[]']) ? body['quantity[]'] : body['quantity[]'] ? [body['quantity[]']] : []
  const units = Array.isArray(body['unit[]']) ? body['unit[]'] : body['unit[]'] ? [body['unit[]']] : []

  for (let i = 0; i < Math.min(productNames.length, 30); i++) {
    const name = field(productNames[i], 200)
    if (!name) continue
    let productId: number | null = null
    const product = await db.prepare('SELECT id FROM products WHERE name = ?').bind(name).first<{ id: number }>()
    if (product) productId = product.id
    await db
      .prepare(
        `INSERT INTO quote_request_items (quote_request_id, product_id, product_name_snapshot, quantity, unit)
         VALUES (?, ?, ?, ?, ?)`
      )
      .bind(quoteRequestId, productId, name, field(quantities[i], 40), field(units[i], 20))
      .run()
  }

  await logSubmission(db, ip, 'quote')

  return c.redirect(`/request-a-quote/success?ref=${inquiryNumber}`)
})
