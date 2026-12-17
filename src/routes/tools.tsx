import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getAllProducts, getMaterialDensities } from '../db'

export const toolsRoute = new Hono<{ Bindings: Bindings }>()

// ---------- Aggregate Finder ----------
toolsRoute.get('/aggregate-finder', async (c) => {
  const db = c.env.DB
  const [logoUrl, products] = await Promise.all([getLogoUrl(db), getAllProducts(db)])

  return c.html(
    <Layout title="Aggregate Finder" description="Find the right TANSTONE aggregate product for your application." canonical="/tools/aggregate-finder" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/products/gravel-aggregate-pile.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / <a href="/resources">Resources</a> / Aggregate Finder
          </div>
          <h1>Aggregate Finder</h1>
        </div>
      </section>

      <section class="section">
        <p class="lede" style="margin-bottom:30px">
          Select your application and desired size to narrow down suitable products. This tool provides a
          starting point only — always confirm final selection against your project specification.
        </p>
        <div class="filter-bar">
          <select id="appSelect">
            <option value="">Any Application</option>
            <option value="concrete">Ready-Mix Concrete</option>
            <option value="road">Road Construction</option>
            <option value="drainage">Drainage</option>
            <option value="sand">Sand / Plastering</option>
          </select>
          <select id="sizeSelect">
            <option value="">Any Size</option>
            <option value="fine">Fine (&lt;5mm)</option>
            <option value="medium">Medium (5–20mm)</option>
            <option value="coarse">Coarse (20mm+)</option>
          </select>
        </div>
        <div class="grid-3" id="finderResults">
          {products.map((p) => (
            <div
              class="card finder-item"
              data-category={p.category_slug}
              data-size={(p.size_grading || '').toLowerCase()}
            >
              <div class="card-media">
                <img src={p.image_url || '/static/assets/images/products/gravel-aggregate-pile.jpg'} alt={p.name} loading="lazy" />
              </div>
              <div class="card-body">
                <h3 style="font-size:1.05rem">{p.name}</h3>
                <p style="font-size:.85rem;color:var(--bronze);font-weight:600">{p.size_grading}</p>
                <a class="btn btn-outline btn-sm" href={`/products/item/${p.slug}`}>
                  View Product
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <script
        dangerouslySetInnerHTML={{
          __html: `
          (function(){
            var appSelect = document.getElementById('appSelect');
            var sizeSelect = document.getElementById('sizeSelect');
            var items = document.querySelectorAll('.finder-item');
            var appCategoryMap = { concrete: 'concrete-aggregates', road: 'road-asphalt', drainage: 'filtration-materials', sand: 'sand-fine-aggregates' };
            function parseMax(str){
              var m = (str || '').match(/(\\d+)\\s*(?:mm)?\\s*(?:$|[^0-9])/g);
              var nums = (str || '').match(/\\d+/g);
              return nums ? Math.max.apply(null, nums.map(Number)) : null;
            }
            function matchesSize(sizeStr, bucket){
              var max = parseMax(sizeStr);
              if (max === null) return true;
              if (bucket === 'fine') return max < 5;
              if (bucket === 'medium') return max >= 5 && max <= 20;
              if (bucket === 'coarse') return max > 20;
              return true;
            }
            function apply(){
              var a = appSelect.value;
              var s = sizeSelect.value;
              items.forEach(function(el){
                var matchA = !a || el.dataset.category === appCategoryMap[a];
                var matchS = !s || matchesSize(el.dataset.size, s);
                el.style.display = (matchA && matchS) ? '' : 'none';
              });
            }
            appSelect.addEventListener('change', apply);
            sizeSelect.addEventListener('change', apply);
          })();
        `
        }}
      ></script>
    </Layout>
  )
})

// ---------- Volume Calculator ----------
toolsRoute.get('/volume-calculator', async (c) => {
  const db = c.env.DB
  const [logoUrl, densities] = await Promise.all([getLogoUrl(db), getMaterialDensities(db)])

  return c.html(
    <Layout title="Volume Calculator" description="Estimate the volume and tonnage of aggregate required for your project." canonical="/tools/volume-calculator" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/quality-laboratory/scientist-lab.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / <a href="/resources">Resources</a> / Volume Calculator
          </div>
          <h1>Volume Calculator</h1>
        </div>
      </section>

      <section class="section">
        <div class="split">
          <div class="form-card">
            <h3>Estimate Your Requirement</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Length (m)</label>
                <input type="number" id="calcLength" step="0.01" min="0" />
              </div>
              <div class="form-group">
                <label>Width (m)</label>
                <input type="number" id="calcWidth" step="0.01" min="0" />
              </div>
            </div>
            <div class="form-group">
              <label>Depth (m)</label>
              <input type="number" id="calcDepth" step="0.01" min="0" />
            </div>
            <div class="form-group">
              <label>Material</label>
              <select id="calcMaterial">
                {densities.map((d) => (
                  <option value={String(d.bulk_density_kg_m3)} data-name={d.material_name}>
                    {d.material_name}
                  </option>
                ))}
              </select>
            </div>
            <button class="btn btn-primary btn-block" id="calcBtn" type="button">
              Calculate
            </button>
            <div id="calcResult" style="margin-top:24px;display:none">
              <table class="spec-table">
                <tr>
                  <td>Estimated Volume</td>
                  <td id="resVolume">—</td>
                </tr>
                <tr>
                  <td>Estimated Weight</td>
                  <td id="resWeight">—</td>
                </tr>
              </table>
              <div class="btn-row" style="margin-top:14px">
                <a class="btn btn-whatsapp btn-sm" id="calcWaBtn" target="_blank" rel="noopener noreferrer">
                  <i class="fab fa-whatsapp"></i> Send via WhatsApp
                </a>
                <a class="btn btn-primary btn-sm" id="calcQuoteBtn" href="/request-a-quote">
                  Request a Quote
                </a>
              </div>
            </div>
            <div class="disclaimer-box">
              Density values are general industry reference ranges, not laboratory-tested results for a specific
              TANSTONE batch. Figures are provided for preliminary estimation only — always confirm final
              quantities with our team before ordering.
            </div>
          </div>

          <div>
            <h3>Reference Density Table</h3>
            <table class="spec-table">
              {densities.map((d) => (
                <tr>
                  <td>{d.material_name}</td>
                  <td>{d.bulk_density_kg_m3} kg/m³</td>
                </tr>
              ))}
            </table>
            <p style="font-size:.85rem">{densities[0]?.notes}</p>
          </div>
        </div>
      </section>

      <script
        dangerouslySetInnerHTML={{
          __html: `
          (function(){
            var btn = document.getElementById('calcBtn');
            btn.addEventListener('click', function(){
              var l = parseFloat(document.getElementById('calcLength').value) || 0;
              var w = parseFloat(document.getElementById('calcWidth').value) || 0;
              var d = parseFloat(document.getElementById('calcDepth').value) || 0;
              var matSelect = document.getElementById('calcMaterial');
              var density = parseFloat(matSelect.value) || 0;
              var matName = matSelect.options[matSelect.selectedIndex].dataset.name;
              var volume = l * w * d;
              var weightKg = volume * density;
              var weightTon = weightKg / 1000;
              document.getElementById('resVolume').textContent = volume.toFixed(2) + ' m³';
              document.getElementById('resWeight').textContent = weightTon.toFixed(2) + ' tonnes (approx.)';
              document.getElementById('calcResult').style.display = '';
              var msg = 'Hello TANSTONE, based on the Volume Calculator I estimate I need approximately ' + volume.toFixed(2) + ' m³ (approx. ' + weightTon.toFixed(2) + ' tonnes) of ' + matName + '. Please advise on availability and a formal quotation.';
              document.getElementById('calcWaBtn').href = 'https://wa.me/201005446096?text=' + encodeURIComponent(msg);
              document.getElementById('calcQuoteBtn').href = '/request-a-quote?product=' + encodeURIComponent(matName);
            });
          })();
        `
        }}
      ></script>
    </Layout>
  )
})
