# TANSTONE — International Quarrying, Aggregates & Mineral Technologies

## Project Overview
- **Name**: TANSTONE Corporate & B2B Platform
- **Goal**: A complete, premium, European-style corporate website and B2B digital platform for TANSTONE, covering company information, a full product catalog (26 products across 6 categories), technical resources, interactive tools, a multi-line quote request system, and an admin dashboard.
- **Design**: Professional European industrial-corporate look with an **Olive + Amber** palette (olive `#5B6B2E` / deep olive `#232814`, amber `#C98B1F` / `#E3AE50`, warm paper `#F4F1E5`), Manrope + Inter typography, full-bleed sections, framed hero video.
- **Tech stack adaptation**: The original brief specified Next.js/React/Supabase-Postgres. Because this platform deploys exclusively to **Cloudflare Pages/Workers**, the equivalent stack was used instead: **Hono (JSX) + TypeScript + Vite + Cloudflare D1 (SQLite) + Cloudflare R2** (file storage for quote attachments and uploaded logo). No KV is used. This is a deliberate, documented substitution.

## Logo (transparent, high-contrast)
The official logo was cleaned: the old box/frame and semi-transparent edge were removed and the artwork is now fully transparent. Four files live in `public/static/assets/images/branding/`:
- `tanstone-logo.png` / `tanstone-logo-light.png` — stacked (mark + wordmark + tagline) for light / dark backgrounds
- `tanstone-logo-horizontal.png` / `tanstone-logo-horizontal-light.png` — mark + wordmark (header, mobile menu, admin)
The `Logo` component (`src/components/Logo.tsx`) picks the right colorway automatically. If an admin uploads a custom logo in `/admin/settings`, that file is used instead.

## Hero Video
`src/routes/home.tsx` renders a text-free, 21:9 framed hero video (`/static/assets/video/hero.mp4`, muted/looping/autoplay, with the quarry photo as poster + fallback). **Drop the clean video file at `public/static/assets/video/hero.mp4`** — no other change needed. The headline, buttons and stats sit below the video, so no text is ever burned over the footage.

## URLs (local sandbox preview)
- Preview: use `GetServiceUrl` on port 3000 for a public HTTPS link while the sandbox is active.
- Admin Dashboard: `/admin/login`
  - Admin login: `admin@tanstone.com` — the initial password is delivered to the owner privately. Change it right after first login from Admin > Settings.

## Site Map / Functional Entry Points
| Path | Description |
|---|---|
| `/` | Homepage — hero (quarry-at-sunset photo), categories, applications, operations, quality, values, resources, contact |
| `/about` | Company profile, mission/vision, values, HSE, customers |
| `/products` | Full catalog with live search/filter |
| `/products/:categorySlug` | Category detail (6 categories) |
| `/products/item/:slug` | Individual product page (26 products) with spec table, related products |
| `/operations` | Quarry & operations overview, quarry location data (pending confirmation) |
| `/technologies` | Crushing & screening stages, equipment profiles (pending confirmation) |
| `/quality` | Quality topics, standards reference, technical document library |
| `/fleet` | Fleet & logistics overview (pending confirmation) |
| `/projects` | Illustrative applications + confirmed project case studies (none published yet) |
| `/resources` | Technical articles listing (12 articles) |
| `/resources/:slug` | Article detail page |
| `/resources/documents` | Technical document library |
| `/resources/company-profile` | Company profile PDF download (pending) |
| `/tools/aggregate-finder` | Interactive product finder by application/size |
| `/tools/volume-calculator` | Volume/tonnage calculator with density reference table |
| `/request-a-quote` | Multi-line-item B2B quote request form (file upload, DB-backed, real inquiry number) |
| `/contact` | Contact form + 3 country cards (Egypt, Tanzania, Uganda) |
| `/privacy-policy`, `/terms-conditions` | Legal pages |
| `/admin/*` | Secure admin dashboard (login, overview, products, categories, articles, quote requests, inquiries, settings/logo) |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Data Architecture
- **Database**: Cloudflare D1 (SQLite) — `migrations/0001_initial_schema.sql` defines 19 tables: `company_settings`, `product_categories`, `products`, `product_specifications`, `material_density`, `applications`, `product_applications`, `quarry_locations`, `equipment`, `fleet`, `projects`, `articles`, `technical_documents`, `quote_requests`, `quote_request_items`, `customer_inquiries`, `admin_users`, `admin_sessions`, `submission_log`.
- **File Storage**: Cloudflare R2 — quote attachments (`quote-attachments/...`) and uploaded logo (`branding/...`), served via `/assets/r2/*`.
- **No-invented-data policy**: Quarry locations, equipment, fleet, and project case studies are seeded as *unpublished/pending* rows — the UI shows transparent "pending confirmation" disclaimer boxes instead of fabricated data. Material density figures are explicitly labeled as general industry reference ranges, not lab results.
- **Seed data**: `seed.sql` — 6 categories, **26 products** (reduced from 28 — see "Recent Changes" below), 8 applications, 12 full technical articles, 1 admin user, company contact settings, live logo URL.

## Brand Colors (Olive + Amber)
| Role | Hex | CSS variable |
|---|---|---|
| Olive (primary) | `#5B6B2E` | `--olive` |
| Dark / deep olive | `#343C1B` / `#232814` | `--olive-dark` / `--olive-deep` |
| Amber (accent) | `#C98B1F` | `--amber` |
| Light amber | `#E3AE50` | `--amber-light` |
| Amber text on light | `#8F5E0B` | `--amber-text` |
| Paper background | `#F4F1E5` | `--bg` |

## User Guide
- Browse products via `/products`, filter by name/category/availability.
- Use `/tools/aggregate-finder` or `/tools/volume-calculator` for pre-quote guidance (calculator links directly to WhatsApp or the quote form with pre-filled context).
- Submit `/request-a-quote` with one or more product lines + optional attachment; a real inquiry number (e.g. `QR-20261215-XXXXX`) is generated and stored in D1 — no fake "success" messages.
- Contact the team directly via phone/WhatsApp (Egypt, Tanzania, Uganda) — numbers are exactly as provided by the client, with dynamic pre-filled WhatsApp messages.
- Admins manage content at `/admin` (overview stats, products/categories/articles read views, quote requests & inquiries lists, and the logo upload tool).

## Recent Changes (this update)
1. **Official logo wired in** — replaced the temporary text wordmark with the client's real logo file, displayed inside a light "badge" container for guaranteed legibility on both light and dark backgrounds (header, footer, mobile nav).
2. **Top navigation reorganized** — consolidated the 9-item nav into a cleaner 6-item structure (Home, About Us, Products, **Operations** [grouping Quarry & Operations / Technologies / Quality / Fleet & Logistics as dropdown children], Projects, Resources, Contact), and removed the awkward `#quarry-dust` anchor-link workaround from the Products dropdown and category page.
3. **Homepage hero background replaced** — now uses the client-provided aerial quarry-at-sunset photograph instead of the previous placeholder hero image.
4. **Two product lines fully removed** — "Ready-Mix Aggregate Blend" (`ready-mix-aggregate-blend`) and "Concrete Blocks Aggregate" (`concrete-blocks-aggregate`) were removed from the catalog entirely, including all cross-references (product-application mappings, related-article product lists). Catalog is now 26 products.
5. **New 5-color brand palette applied** — `#681A29` maroon, `#F5F2EB` light background, `#77736D` stone gray, `#242424` black, `#B5A38B` sandy beige, replacing the previous palette site-wide (CSS variables, favicon, all hardcoded color references).

## Features Completed
- ✅ Full page set per spec (see site map above)
- ✅ Product catalog: 6 categories, 26 products, live filter/search
- ✅ 12 technical articles with full content
- ✅ Aggregate Finder + Volume Calculator (interactive, client-side JS)
- ✅ Request a Quote: multi-line items, file upload to R2, D1 insert, rate limiting, real inquiry number
- ✅ Contact form: D1-backed, rate limited, real inquiry number
- ✅ WhatsApp integration: floating widget (3 countries), per-product/calculator/general message templates
- ✅ Admin dashboard: cookie-session auth (SHA-256 hashed passwords), overview, products/categories/articles/quotes/inquiries views, logo upload (R2 + URL)
- ✅ SEO: sitemap.xml, robots.txt, canonical tags, Open Graph, JSON-LD (Organization, Product, BreadcrumbList, Article)
- ✅ Real, licensed CC/PD photography across all categories
- ✅ Official client logo live site-wide, clearly legible on all backgrounds
- ✅ Official 5-color brand palette applied consistently
- ✅ Strict no-invented-data handling: quarry locations, equipment, fleet, and projects show transparent "pending confirmation" states instead of fabricated figures

## Features Not Yet Implemented / Next Steps
- Full in-browser **CRUD editing** for products/categories/articles/quarry locations/equipment/fleet/projects/documents in the admin panel (currently read-only list views — the data layer and DB schema already support full CRUD; forms can be added incrementally).
- Email notification on quote/contact submission (currently stored in D1 only; wiring to an email API such as Resend/SendGrid can be added once an API key is provided).
- Company Profile PDF (placeholder page ready; needs the actual approved PDF file from the client).
- Equipment/fleet/quarry-location/project confirmed data — currently unpublished pending verified information from the client.
- **Deployment target (BYOK Cloudflare vs. Genspark-hosted) has not yet been decided** — please confirm which path you'd like before the site is deployed publicly.

## Deployment
- **Platform**: Cloudflare Pages/Workers (target not yet deployed — pending decision on BYOK vs. Genspark-hosted)
- **Status**: ✅ Fully functional locally (D1 local SQLite + R2 local emulation via Wrangler); all routes re-verified with `curl` (200 OK) after this update's changes (logo, palette, nav, hero, product removal).
- **Tech Stack**: Hono (JSX) + TypeScript + Vite + Cloudflare D1 + Cloudflare R2
- **Last Updated**: 2026-12-15 (redesign: olive/amber palette, transparent logo, framed hero video, responsive polish)


## Layout polish (latest)
- Narrow pages (quote form, article body, privacy/terms) are centered via `.section.narrow` / `.narrow-sm`.
- Privacy and Terms pages now have the standard page hero and a readable white content block.
- Product detail page: 2-column header (image + specs) and a description / technical-properties row; only confirmed specs are shown, pending values are summarised in one note.
- Value grid: the last odd item spans the full row (no empty cell).
- "Pending confirmation" boxes share one consistent amber info style.
- Verified no horizontal overflow at 1440 / 820 / 390 px.

## Head office, hero video, contact banner and SEO (latest)
- **Head office address** (single source of truth: `COMPANY.address` in `src/data/site.ts`): Office number 116, 429 Mahando Street, Masaki, P.O. Box 38568, Dar es Salaam, Tanzania. It appears in the footer, on the Contact page (with a Google Maps "Get Directions" button), and in the Organization JSON-LD.
- **Contact page**: new Head Office block with the supplied brand banner (`public/static/assets/images/hero/contact-banner.jpg`), then the regional team cards and the message form.
- **Hero video**: `public/static/assets/video/hero.webm` + `hero.mp4` (muted, looping, 7.6 s). The source clip had the TANSTONE wordmark animation baked in from about 7.8 s onward, so the clip was trimmed to 7.6 s (the footage before the text) with a short fade at both ends. The audio track was removed because the hero autoplays muted.
- **SEO**: per-page canonical URLs (absolute), meta keywords, robots, Open Graph and Twitter cards (default image = contact banner), `Organization` (address, phones, areaServed) and `WebSite` JSON-LD, `ContactPage` JSON-LD on /contact, a `sitemap.xml` with lastmod and priority, and `robots.txt` that blocks admin and form-submit endpoints.
- To add keywords for a page, pass `keywords={[...]}` to `<Layout>`; to hide a page from search engines, pass `noindex`.

## Update: Video end card, professional imagery, lively UI
- **Hero video** (`public/static/assets/video/hero.mp4` / `hero.webm`, 9.6s, muted loop): quarry footage cross-fades into an end card with the TANSTONE logo and tagline.
- **Home page imagery**: weak/low-res images replaced with high-quality frames from the brand video (`public/static/assets/images/site/*`): aerial quarry, crusher + conveyor, haul truck, crushed-stone macros. `seed.sql` category/article image paths updated (re-seed local DB with `npm run db:reset`; production DB needs the same image path update).
- **Contact page**: banner replaced with the new "Contact Us" banner (`images/hero/contact-banner.jpg`, also default OG image).
- **Lively interactions** (`public/static/app.js` + end of `style.css`): reveal-on-scroll with stagger, count-up stats, sticky header that shrinks/blurs on scroll, scroll-progress bar, back-to-top button, hero parallax, card/button/image hover effects, WhatsApp pulse. Respects `prefers-reduced-motion`; content is visible without JS (`.js` class fallback).
- **QA**: 18 URLs x 3 viewports (1440/820/390): no JS errors, no HTTP >= 400, no broken images, no horizontal overflow; contact + quote forms save to D1.

## Security & performance hardening
- **Admin auth**: passwords stored as salted PBKDF2-SHA256 (100k iterations); constant-time compare; login lockout after 5 failures / 15 min per IP; session cookie `HttpOnly; SameSite=Lax; Secure` (on HTTPS); logout via POST; password-change form (min. 12 chars, signs out other sessions).
- **CSRF**: Origin check on every `/admin/*` state-changing request (public contact/quote forms stay open on purpose).
- **XSS**: all DB values shown in the admin panel are HTML-escaped; logo URL accepts only `https://` or `/path`; response header `Content-Security-Policy` blocks framing/base-tag/form hijacking.
- **Uploads**: logo = PNG/JPG/WebP/GIF <= 2 MB with real file-signature check; quote attachments = allow-listed types <= 8 MB, sanitized names, forced download; `/assets/r2/*` serves only `branding/` images (customer uploads are never public).
- **Forms**: honeypot field, length caps, email validation, per-IP rate limit using the Cloudflare edge IP only.
- **Headers**: nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP/CORP, HSTS (HTTPS).
- **Production DB**: run `npx wrangler d1 migrations apply webapp-production` so `0002_rotate_admin_password.sql` replaces the old default credential and clears old sessions.
- **Performance**: JPEG images resized/recompressed (18.4 MB -> 11.2 MB), video `preload=metadata`, cache headers in `public/_headers`, lazy-loaded images.
- **Responsive QA**: 22 URLs x 6 viewports (1920/1440/1024/820/390/360): no JS errors, no HTTP >= 400, no broken images, no horizontal overflow.
