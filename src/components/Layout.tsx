import type { FC } from 'hono/jsx'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppFloat } from './WhatsAppFloat'
import { getContext } from 'hono/context-storage'
import { COMPANY, CONTACTS, addressOneLine } from '../data/site'

export interface LayoutProps {
  title: string
  description?: string
  canonical?: string
  logoUrl?: string
  ogImage?: string
  keywords?: string[]
  noindex?: boolean
  structuredData?: object[]
  children?: any
}

const DEFAULT_OG_IMAGE = '/static/assets/images/hero/contact-banner.jpg'

function getOrigin(): string {
  try {
    return new URL(getContext().req.url).origin
  } catch {
    return ''
  }
}

function buildOrgSchemas(origin: string) {
  const a = COMPANY.address
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: COMPANY.name,
    alternateName: 'TANSTONE Quarries, Aggregates and Mineral Technologies',
    description: COMPANY.descriptor,
    url: `${origin}/`,
    logo: `${origin}/static/assets/images/branding/tanstone-logo.png`,
    image: `${origin}${DEFAULT_OG_IMAGE}`,
    email: COMPANY.email,
    telephone: CONTACTS[0].phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${a.office}, ${a.street}`,
      postOfficeBoxNumber: a.poBox.replace('P.O. Box ', ''),
      addressLocality: a.city,
      addressCountry: a.countryCode
    },
    areaServed: ['Egypt', 'Tanzania', 'Uganda'].map((n) => ({ '@type': 'Country', name: n })),
    contactPoint: CONTACTS.map((c) => ({
      '@type': 'ContactPoint',
      contactType: 'sales',
      areaServed: c.code,
      telephone: c.phone,
      email: COMPANY.email,
      availableLanguage: ['English', 'Arabic']
    }))
  }
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}/`,
    name: COMPANY.name,
    description: COMPANY.tagline,
    inLanguage: 'en',
    publisher: { '@id': `${origin}/#organization` }
  }
  return [organization, website]
}

export const Layout: FC<LayoutProps> = ({
  title,
  description,
  canonical,
  logoUrl,
  ogImage,
  keywords = [],
  noindex = false,
  structuredData = [],
  children
}) => {
  const fullTitle = title.includes('TANSTONE') ? title : `${title} | TANSTONE`
  const desc = description || COMPANY.tagline
  const origin = getOrigin()
  const abs = (u?: string) => (u ? (u.startsWith('http') ? u : `${origin}${u}`) : undefined)
  const canonicalUrl = abs(canonical)
  const image = abs(ogImage || DEFAULT_OG_IMAGE)
  const kw = Array.from(new Set([...keywords, ...COMPANY.keywords])).join(', ')
  const schemas = [...buildOrgSchemas(origin), ...structuredData]

  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{fullTitle}</title>
        <meta name="description" content={desc} />
        <meta name="keywords" content={kw} />
        <meta name="author" content={COMPANY.name} />
        <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'} />
        <meta name="theme-color" content="#343C1B" />
        <meta name="geo.region" content="TZ-02" />
        <meta name="geo.placename" content={`${COMPANY.address.city}, ${COMPANY.address.country}`} />
        <meta name="format-detection" content="telephone=yes" />
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />

        <meta property="og:site_name" content={COMPANY.name} />
        <meta property="og:locale" content="en_US" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="website" />
        {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
        {image && <meta property="og:image" content={image} />}
        {image && <meta property="og:image:alt" content={`${COMPANY.name} - ${COMPANY.descriptor}`} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={desc} />
        {image && <meta name="twitter:image" content={image} />}

        <link rel="icon" href="/static/favicon.svg" type="image/svg+xml" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"
          rel="stylesheet"
        />
        <link href="/static/style.css" rel="stylesheet" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__tsReady)document.documentElement.classList.remove('js')},4000);"
          }}
        ></script>

        {schemas.map((s) => (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}></script>
        ))}
      </head>
      <body>
        <Header logoUrl={logoUrl} />
        <main>{children}</main>
        <Footer logoUrl={logoUrl} />
        <WhatsAppFloat />
        <script src="/static/app.js" defer></script>
      </body>
    </html>
  )
}
