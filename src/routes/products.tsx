import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { ProductCard } from '../components/ProductCard'
import {
  getAllProducts,
  getCategories,
  getCategoryBySlug,
  getProductsByCategory,
  getProductBySlug,
  getProductSpecs,
  getRelatedProducts,
  getLogoUrl
} from '../db'
import { whatsappLink, productWhatsAppMessage } from '../data/site'

export const productsRoute = new Hono<{ Bindings: Bindings }>()
export const productItemRoute = new Hono<{ Bindings: Bindings }>()

const SPEC_LABELS = [
  'Sieve Analysis',
  'Bulk Density',
  'Specific Gravity',
  'Water Absorption',
  'Los Angeles Abrasion',
  'Flakiness Index',
  'Fines Content',
  'Material Source',
  'Applicable Standard'
]

// ---------- Catalog overview ----------
productsRoute.get('/', async (c) => {
  const db = c.env.DB
  const [products, categories, logoUrl] = await Promise.all([getAllProducts(db), getCategories(db), getLogoUrl(db)])

  return c.html(
    <Layout title="Products Overview" description="Browse our full range of quarrying, aggregate and mineral technology products." canonical="/products" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/products/gravel-aggregate-pile.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Products
          </div>
          <h1>Product Overview</h1>
        </div>
      </section>

      <section class="section">
        <div class="grid-6" style="margin-bottom:60px">
          {categories.map((cat) => (
            <a href={`/products/${cat.slug}`} class="text-center" style="padding:18px 10px;border:1px solid var(--border);background:var(--white)">
              <div class="icon-circle" style="margin:0 auto 12px">
                <i class="fa-solid fa-layer-group"></i>
              </div>
              <span style="font-size:.8rem;font-weight:700;font-family:var(--font-primary)">{cat.name}</span>
            </a>
          ))}
        </div>

        <div class="filter-bar">
          <input type="text" id="searchInput" placeholder="Search products..." />
          <select id="categorySelect">
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option value={cat.slug}>{cat.name}</option>
            ))}
          </select>
          <div class="chip-row">
            <button class="chip active" data-avail="">
              All
            </button>
            <button class="chip" data-avail="1">
              Available
            </button>
          </div>
        </div>

        <div class="grid-3" id="productGrid">
          {products.map((p) => (
            <ProductCard product={p} />
          ))}
        </div>
      </section>

      <script
        dangerouslySetInnerHTML={{
          __html: `
          (function(){
            var search = document.getElementById('searchInput');
            var cat = document.getElementById('categorySelect');
            var chips = document.querySelectorAll('.chip');
            var items = document.querySelectorAll('.product-item');
            var availFilter = '';
            function apply(){
              var q = (search.value || '').toLowerCase();
              var c = cat.value;
              items.forEach(function(el){
                var matchesQ = !q || el.dataset.name.indexOf(q) > -1 || el.dataset.size.indexOf(q) > -1;
                var matchesC = !c || el.dataset.category === c;
                var matchesA = !availFilter || el.dataset.available === availFilter;
                el.style.display = (matchesQ && matchesC && matchesA) ? '' : 'none';
              });
            }
            search.addEventListener('input', apply);
            cat.addEventListener('change', apply);
            chips.forEach(function(chip){
              chip.addEventListener('click', function(){
                chips.forEach(function(ch){ ch.classList.remove('active'); });
                chip.classList.add('active');
                availFilter = chip.dataset.avail;
                apply();
              });
            });
          })();
        `
        }}
      ></script>
    </Layout>
  )
})

// ---------- Category detail ----------
productsRoute.get('/:categorySlug', async (c) => {
  const db = c.env.DB
  const slug = c.req.param('categorySlug')
  const [category, categories, logoUrl] = await Promise.all([getCategoryBySlug(db, slug), getCategories(db), getLogoUrl(db)])

  if (!category) {
    return c.notFound()
  }

  const products = await getProductsByCategory(db, category.id)

  return c.html(
    <Layout title={category.meta_title || category.name} description={category.meta_description || category.short_description || undefined} canonical={`/products/${category.slug}`} logoUrl={logoUrl}>
      <section class="page-hero" style={`background-image:url('${category.hero_image || '/static/assets/images/products/gravel-aggregate-pile.jpg'}')`}>
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / <a href="/products">Products</a> / {category.name}
          </div>
          <h1>{category.name}</h1>
        </div>
      </section>

      <section class="section">
        <div class="tab-bar">
          {categories.map((cat) => (
            <a href={`/products/${cat.slug}`} class={cat.slug === category.slug ? 'active' : ''}>
              {cat.name}
            </a>
          ))}
        </div>
        <p class="lede" style="margin-bottom:40px">
          {category.description}
        </p>
        <div class="grid-3">
          {products.map((p) => (
            <ProductCard product={p} />
          ))}
        </div>
        {products.length === 0 && <div class="disclaimer-box">No products are currently listed in this category. Please contact our team for availability.</div>}
      </section>
    </Layout>
  )
})

// ---------- Single product ----------
productItemRoute.get('/:slug', async (c) => {
  const db = c.env.DB
  const slug = c.req.param('slug')
  const product = await getProductBySlug(db, slug)
  if (!product) return c.notFound()

  const [specs, related, logoUrl] = await Promise.all([
    getProductSpecs(db, product.id),
    getRelatedProducts(db, product.category_id, product.id),
    getLogoUrl(db)
  ])
  const specMap = new Map(specs.map((s) => [s.label, s.value]))

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.short_description,
      category: product.category_name
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Products', item: '/products' },
        { '@type': 'ListItem', position: 2, name: product.category_name, item: `/products/${product.category_slug}` },
        { '@type': 'ListItem', position: 3, name: product.name }
      ]
    }
  ]

  return c.html(
    <Layout
      title={product.meta_title || product.name}
      description={product.meta_description || product.short_description || undefined}
      canonical={`/products/item/${product.slug}`}
      logoUrl={logoUrl}
      structuredData={structuredData}
    >
      <section class="section">
        <div class="breadcrumb" style="color:var(--slate);margin-bottom:24px">
          <a href="/" style="color:var(--slate)">
            Home
          </a>{' '}
          / <a href={`/products/${product.category_slug}`} style="color:var(--slate)">{product.category_name}</a> / {product.name}
        </div>
        <div class="split product-split">
          <div class="split-media">
            <img src={product.image_url || '/static/assets/images/products/gravel-aggregate-pile.jpg'} alt={product.name} />
          </div>
          <div>
            <span class={product.is_available ? 'badge badge-available' : 'badge badge-unavailable'}>
              {product.is_available ? 'Available' : 'Subject to Confirmation'}
            </span>
            <h1 style="margin-top:14px">{product.name}</h1>
            <table class="spec-table">
              <tr>
                <td>Size / Grading</td>
                <td>{product.size_grading || '—'}</td>
              </tr>
              <tr>
                <td>Material Type</td>
                <td>{product.material_type || '—'}</td>
              </tr>
            </table>
            <p>{product.short_description}</p>
            <div class="btn-row">
              <a class="btn btn-primary" href={`/request-a-quote?product=${encodeURIComponent(product.name)}`}>
                Request Quotation
              </a>
              <a class="btn btn-whatsapp" href={whatsappLink('201005446096', productWhatsAppMessage(product.name))} target="_blank" rel="noopener noreferrer">
                <i class="fab fa-whatsapp"></i> WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>

        <div class="product-detail-body">
          <div>
            <h2>Product Description</h2>
            <p>{product.full_description}</p>
          </div>
          <div>
            <h2>Technical Properties</h2>
            <table class="spec-table">
              {SPEC_LABELS.filter((label) => specMap.get(label)).map((label) => (
                <tr>
                  <td>{label}</td>
                  <td>{specMap.get(label)}</td>
                </tr>
              ))}
            </table>
            {SPEC_LABELS.some((label) => !specMap.get(label)) && (
              <p class="spec-pending">
                <i class="fa-solid fa-flask"></i> Remaining test values ({SPEC_LABELS.filter((l) => !specMap.get(l)).join(', ')}) are available upon request.
              </p>
            )}
            <div class="disclaimer-box">
              Figures above reflect confirmed data only. Where a specific test result is not listed, it is available
              upon request — see our{' '}
              <a href="/resources/documents" style="color:var(--bronze)">
                Technical Documents
              </a>{' '}
              library or contact our team directly.
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div style="margin-top:70px">
            <h2>Related Products</h2>
            <div class="grid-4">
              {related.map((p) => (
                <ProductCard product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </Layout>
  )
})
