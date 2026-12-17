import { Hono } from 'hono'
import type { Bindings } from '../types'
import { Layout } from '../components/Layout'
import { getLogoUrl, getPublishedProjects } from '../db'

export const projectsRoute = new Hono<{ Bindings: Bindings }>()

projectsRoute.get('/', async (c) => {
  const db = c.env.DB
  const [logoUrl, projects] = await Promise.all([getLogoUrl(db), getPublishedProjects(db)])

  return c.html(
    <Layout title="Projects & Applications" description="Examples of how TANSTONE materials are applied across construction and infrastructure sectors." canonical="/projects" logoUrl={logoUrl}>
      <section class="page-hero" style="background-image:url('/static/assets/images/projects/highway-construction-aerial.jpg')">
        <div class="page-hero-content">
          <div class="breadcrumb">
            <a href="/">Home</a> / Projects
          </div>
          <h1>Projects &amp; Applications</h1>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <span class="eyebrow">Illustrative Applications</span>
          <h2>Where Our Materials Are Used</h2>
          <p class="lede">
            The images below illustrate general industry applications of the material types we supply. They are
            representative, general-industry photography rather than confirmed TANSTONE project case studies
            unless specifically noted.
          </p>
        </div>
        <div class="grid-3">
          {[
            { img: '/static/assets/images/applications/highway-construction.jpg', title: 'Road & Highway Construction', desc: 'Graded stone and crusher run materials support road base and sub-base construction.' },
            { img: '/static/assets/images/applications/concrete-mixer-site.jpg', title: 'Ready-Mix Concrete Production', desc: 'Aggregates and sand are core inputs for structural and ready-mix concrete.' },
            { img: '/static/assets/images/applications/asphalt-paving-wirtgen.jpg', title: 'Asphalt Paving', desc: 'Graded aggregate forms a key component of hot-mix asphalt production.' },
            { img: '/static/assets/images/applications/drainage-trench-gravel.jpg', title: 'Drainage Systems', desc: 'Free-draining aggregate supports land drainage and structural drainage applications.' },
            { img: '/static/assets/images/projects/roundabout-construction-aerial.jpg', title: 'Infrastructure Development', desc: 'Graded materials support broader civil infrastructure construction.' },
            { img: '/static/assets/images/projects/highway-construction-work.jpg', title: 'Earthworks & Foundations', desc: 'Fill and sub-base materials provide stable foundations for construction.' }
          ].map((item) => (
            <div class="card">
              <div class="card-media">
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
              <div class="card-body">
                <h3 style="font-size:1.05rem">{item.title}</h3>
                <p style="font-size:.9rem">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section class="section section-white section-border-top">
        <div class="section-header">
          <span class="eyebrow">Confirmed Projects</span>
          <h2>Project Case Studies</h2>
        </div>
        {projects.length > 0 ? (
          <div class="grid-3">
            {projects.map((p) => (
              <div class="card">
                <div class="card-media">
                  <img src={p.image_url || '/static/assets/images/projects/highway-construction-aerial.jpg'} alt={p.title || ''} loading="lazy" />
                </div>
                <div class="card-body">
                  <h3>{p.title}</h3>
                  <p style="font-size:.85rem;color:var(--bronze)">
                    {p.sector} &middot; {p.country}
                  </p>
                  <p>{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div class="disclaimer-box">
            No confirmed project case studies, client names, or testimonials are published at this time.
            TANSTONE does not publish project references without the client's explicit confirmation. Please{' '}
            <a href="/contact" style="color:var(--bronze)">
              contact our team
            </a>{' '}
            for references relevant to your sector.
          </div>
        )}
      </section>
    </Layout>
  )
})
