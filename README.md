<img width="1672" height="941" alt="image" src="https://github.com/user-attachments/assets/d282415a-3a19-4e50-9261-552bb432678e" />


# TANSTONE
### Quarries, Aggregate & Mineral Technologies

**Corporate Website · B2B Product Platform · Technical Resources**

[![Platform](https://img.shields.io/badge/Platform-Cloudflare%20Pages%20%2F%20Workers-F38020?logo=cloudflare&logoColor=white)](https://www.cloudflare.com/)
[![Runtime](https://img.shields.io/badge/Runtime-TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Framework](https://img.shields.io/badge/Framework-Hono-222222)](https://hono.dev/)
[![Database](https://img.shields.io/badge/Database-Cloudflare%20D1-F38020)](https://developers.cloudflare.com/d1/)
[![Storage](https://img.shields.io/badge/Storage-Cloudflare%20R2-F38020)](https://developers.cloudflare.com/r2/)

</div>

---

## 🏢 Overview

TANSTONE is an international quarrying, aggregates and mineral technologies company. This project delivers a premium corporate website and B2B digital platform that brings the company's profile, product catalog, technical knowledge, interactive tools and customer inquiry workflows together in one place.

The platform is designed to support customers and business partners across **Egypt, Tanzania and Uganda**, with a responsive experience and a clear path from product discovery to a formal quotation request.

## 📊 Platform at a Glance

| 🧩 Area | Included |
|---|---|
| Product catalog | 6 categories and 26 products |
| Technical resources | 12 technical articles and a document-library section |
| Interactive tools | Aggregate Finder and Volume / Tonnage Calculator |
| B2B inquiries | Multi-item Request a Quote form with optional attachments |
| Contact | Contact form and regional contact options for 3 countries |
| Administration | Protected dashboard for reviewing products, content, inquiries and quote requests |
| SEO | Sitemap, robots rules, canonical metadata, Open Graph and structured data |

## ✨ Key Features

- 🏢 **Corporate experience** — company profile, operations, quality, applications, values and contact information.
- 🪨 **Product discovery** — searchable and filterable catalog, category pages, product details and technical specifications.
- 📚 **Technical resources** — educational articles and a technical-document library.
- 🔎 **Aggregate Finder** — helps visitors explore aggregate options by application and size.
- 📐 **Volume Calculator** — supports volume and tonnage estimates using clearly identified general density references.
- 📝 **Request a Quote** — multi-line-item inquiry form with optional file attachments and a generated inquiry reference.
- 🌍 **Contact workflows** — database-backed contact submissions and regional WhatsApp entry points.
- 🛠️ **Admin dashboard** — authenticated access to overview data and management views for products, categories, articles, quote requests, inquiries and logo settings.
- 📱 **Responsive interface** — layouts verified across desktop, tablet and mobile viewport sizes.
- ⚡ **Performance and accessibility-minded motion** — reduced-motion preferences are respected, and page content remains available without JavaScript-driven reveal effects.

## 🧰 Technology Stack

The original project brief called for a Next.js / React and Supabase-Postgres architecture. Because the target hosting environment is Cloudflare Pages / Workers, the implementation uses the following Cloudflare-compatible stack:

| 🧱 Layer | Technology | Purpose |
|---|---|---|
| Application framework | Hono (JSX) | HTTP routing and server-rendered JSX |
| Language | TypeScript | Application code and type safety |
| Build tooling | Vite | Development and production builds |
| Database | Cloudflare D1 (SQLite) | Relational application data |
| Object storage | Cloudflare R2 | Quote attachments and uploaded branding assets |
| Edge platform | Cloudflare Pages / Workers | Hosting and server-side execution |

**Architecture note:** Cloudflare D1 and R2 are intentional substitutions for the originally requested Supabase/Postgres services. The project does not use Cloudflare KV.

## 🗺️ Site Map

| Route | Description |
|---|---|
| `/` | Homepage and company overview |
| `/about` | Company profile, mission, vision, values and HSE |
| `/products` | Searchable product catalog |
| `/products/:categorySlug` | Product category detail |
| `/products/item/:slug` | Individual product page and specifications |
| `/operations` | Quarry and operations overview |
| `/technologies` | Crushing, screening and equipment technology overview |
| `/quality` | Quality topics, standards references and technical resources |
| `/fleet` | Fleet and logistics overview |
| `/projects` | Applications and project case studies |
| `/resources` | Technical articles |
| `/resources/:slug` | Article detail |
| `/resources/documents` | Technical document library |
| `/resources/company-profile` | Company profile PDF landing page |
| `/tools/aggregate-finder` | Interactive aggregate finder |
| `/tools/volume-calculator` | Volume and tonnage calculator |
| `/request-a-quote` | Multi-line quotation request form |
| `/contact` | Contact details, regional teams and inquiry form |
| `/privacy-policy` | Privacy policy |
| `/terms-conditions` | Terms and conditions |
| `/admin/*` | Protected administration area |
| `/sitemap.xml` | XML sitemap |
| `/robots.txt` | Search engine crawling rules |

## 🗄️ Data & Storage

### Cloudflare D1

The initial database migration is defined in:

```text
migrations/0001_initial_schema.sql
```

The schema contains 19 tables covering:

- Company settings
- Product categories, products and specifications
- Material density references
- Applications and product/application mappings
- Quarry locations, equipment and fleet
- Projects and articles
- Technical documents
- Quote requests and quote-request items
- Customer inquiries
- Admin users and sessions
- Submission logs

### Cloudflare R2

R2 stores files such as:

- Quote-request attachments under `quote-attachments/`
- Uploaded branding assets under `branding/`

R2 assets are served through the application's `/assets/r2/*` route. Customer quote attachments are not exposed as public branding assets.

## 🛡️ Data Integrity

The platform follows a **no-invented-data policy**.

Quarry locations, equipment, fleet details and project case studies that have not yet been verified are kept unpublished or marked as pending confirmation. The interface communicates this status instead of presenting unverified information as fact.

Material density values are presented as general industry reference ranges, not as TANSTONE laboratory results. Only confirmed product specifications should be displayed as company-specific technical data.

## 🎨 Brand & UI

The site-wide brand palette (olive and amber, matching the official TANSTONE logo) is:

| Color | Hex | Usage |
|---|---|---|
| Olive | `#5B6B2E` | Primary brand color |
| Deep olive | `#232814` | Header/footer and dark surfaces |
| Amber | `#C98B1F` | Accent and highlights |
| Warm cream | `#F4F1E5` | Main light background |
| Ink | `#1F2412` | Body text |

Typography uses **Manrope** and **Inter**. The visual direction is premium industrial-corporate, with strong photography, clear typography and responsive layouts.

## 🚀 Getting Started

### Requirements

- Node.js and npm
- A Cloudflare account for remote deployment
- Wrangler CLI for Cloudflare development and deployment workflows

### Install dependencies

```bash
npm install
```

### Run locally

Use the development script defined in the repository's `package.json`:

```bash
npm run dev
```

The local application is configured for port `3000` in the documented sandbox preview environment. The actual command and any required local bindings should be confirmed against the checked-in `package.json` and Wrangler configuration.

### Database migrations

The initial schema is in `migrations/0001_initial_schema.sql`. For the production database, the project notes specify:

```bash
npx wrangler d1 migrations apply webapp-production
```

Apply migrations to the intended environment and verify the database binding before deploying. Do not run production migrations against an unintended database.

## 🔐 Administration

The administration area is available at:

```text
/admin/login
```

Admin access is protected by session-based authentication. The initial owner credential is delivered privately and should be changed immediately after first login. Never commit passwords, API keys, session secrets or other credentials to source control.

## 🔒 Security

The documented hardening work includes:

- Salted PBKDF2-SHA256 password hashing
- Constant-time password comparison
- Login lockout after repeated failed attempts
- Secure, HTTP-only session cookies
- Origin checks for admin state-changing requests
- HTML escaping for database values rendered in the admin area
- Security headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP, HSTS on HTTPS, a restricted CSP (`frame-ancestors`, `base-uri`, `object-src`, `form-action`) and `no-store`/`noindex` on `/admin/*`
- CSRF protection (host-matching Origin check) on all `/admin/*` state-changing requests, POST-only logout
- File-type allowlists, size limits and file-signature validation for uploads
- Sanitized upload filenames
- Honeypot fields, input length limits and per-IP rate limiting

Production note: apply `migrations/0002_rotate_admin_password.sql` with `npx wrangler d1 migrations apply webapp-production`, then change the owner password from **Admin → Settings**. Review the current source and Cloudflare environment configuration before production release. Security settings should be tested in the actual deployment environment.

## ⚡ Performance & Accessibility

- Lighthouse (local, mobile emulation): Accessibility **100**, Best Practices **100**, SEO **100**; Performance 80-98 depending on the page
- Non-blocking web fonts and icon CSS, preloaded hero image (LCP), compressed responsive-sized JPEGs, long-lived cache headers for static assets (`public/_headers`)
- Skip-to-content link, labelled form controls, valid heading order, WCAG AA colour contrast, visible focus rings, `prefers-reduced-motion` support

## 🔎 SEO & Quality Assurance

The platform includes:

- Per-page canonical URLs and metadata
- Open Graph and Twitter card metadata
- Organization, WebSite, ContactPage, Product, BreadcrumbList and Article JSON-LD
- `sitemap.xml` and `robots.txt`
- Admin and form-submit paths excluded from indexing
- Responsive checks across desktop, tablet and mobile widths
- Checks for broken images, HTTP errors, JavaScript errors and horizontal overflow

## 🧭 Deployment Status & Roadmap

**Live site:** https://project-9b793748.pages.dev (Cloudflare Pages, production branch `main`, D1 database `project-9b793748-production`).

> R2 is not bound yet: the Cloudflare API token has no R2 permission, so logo upload and quote-request attachments are disabled on the live site (everything else works). To enable them, create an R2 bucket, add `"r2_buckets": [{ "binding": "R2", "bucket_name": "<bucket>" }]` to `wrangler.jsonc` and redeploy.

The project notes describe a locally functional Cloudflare-compatible application using local D1 and R2 emulation. Public deployment remains subject to selecting and configuring the final Cloudflare hosting path.

Items identified for future work include:

- Full create, update and delete forms for additional admin-managed content types
- Email notifications for quote and contact submissions, once an email provider and API credentials are configured
- The approved company-profile PDF
- Verified quarry, equipment, fleet and project information
- Final deployment-target confirmation and production configuration

## 🌍 Contact & Regional Presence

TANSTONE's documented regional presence includes:

- Egypt
- Tanzania
- Uganda

**Head Office**

Office Number 116, 429 Mahando Street, Masaki  
P.O. Box 38568, Dar es Salaam, Tanzania

For current phone numbers, email addresses and business inquiries, use the contact information published on the official TANSTONE website.

---

<div align="center">

**TANSTONE**  
*Quarries, aggregate and mineral technologies*

Built for industrial expertise, product discovery and business partnerships.

---

**Website created by AI Developer Omar Abdeen**

</div>


## 🎞️ Motion Asset

A separate looping motion graphic is available at `assets/tanstone-motion.gif` (the README hero artwork is `assets/tanstone-readme-hero.png`). It is kept outside this README so the Markdown document remains text-only, as requested. You can use it in the website, presentations or social content.

## 🧩 Icon Style

Section icons use lightweight Unicode symbols so they render directly in GitHub Markdown without embedding image files. The visual direction follows TANSTONE's industrial identity: deep charcoal, olive accents and warm amber highlights.
