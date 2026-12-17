// Centralized company & contact data — verbatim from the TANSTONE brief.
// Do NOT invent addresses, offices, dates, or figures beyond what is listed here.

export const COMPANY = {
  name: 'TANSTONE',
  descriptor: 'International Quarrying, Aggregates & Mineral Technologies',
  tagline: 'Engineering Materials. Reliable Supply. Stronger Foundations.',
  email: 'khaled.tolan@kemetworldwide.com',
  address: {
    office: 'Office number 116',
    street: '429 Mahando Street, Masaki',
    poBox: 'P.O. Box 38568',
    city: 'Dar es Salaam',
    country: 'Tanzania',
    countryCode: 'TZ'
  },
  keywords: [
    'quarry', 'aggregates', 'crushed stone', 'concrete aggregates', 'road base', 'asphalt aggregates',
    'sub-base materials', 'sand', 'mineral technologies', 'filtration media', 'construction materials',
    'TANSTONE', 'Tanzania', 'Dar es Salaam', 'Egypt', 'Uganda'
  ],
  mission:
    'To provide dependable construction material solutions through technical knowledge, operational discipline and customer-focused supply partnerships.',
  vision:
    'To become a trusted name in quarrying, aggregates and mineral technologies across our target markets.',
  values: [
    { name: 'Integrity', description: 'We act honestly and transparently in every transaction and relationship.' },
    { name: 'Quality', description: 'We hold our materials and processes to consistent, verifiable standards.' },
    { name: 'Reliability', description: 'We deliver on commitments and keep our customers informed at every stage.' },
    { name: 'Safety', description: 'We protect our people, partners and communities in every operation.' },
    { name: 'Transparency', description: 'We communicate openly about what we can confirm and what remains pending.' },
    { name: 'Innovation', description: 'We pursue better methods in processing, quality control and logistics.' },
    { name: 'Partnership', description: 'We build long-term supply relationships rooted in mutual trust.' }
  ]
}

export interface Contact {
  country: string
  code: string
  phone: string
  phoneHref: string
  whatsapp: string
  whatsappDigits: string
}

export const CONTACTS: Contact[] = [
  {
    country: 'Egypt',
    code: 'EG',
    phone: '+20 100 544 6096',
    phoneHref: 'tel:+201005446096',
    whatsapp: 'https://wa.me/201005446096',
    whatsappDigits: '201005446096'
  },
  {
    country: 'Tanzania',
    code: 'TZ',
    phone: '+255 787 257 222',
    phoneHref: 'tel:+255787257222',
    whatsapp: 'https://wa.me/255787257222',
    whatsappDigits: '255787257222'
  },
  {
    country: 'Uganda',
    code: 'UG',
    phone: '+256 700 706 545',
    phoneHref: 'tel:+256700706545',
    whatsapp: 'https://wa.me/256700706545',
    whatsappDigits: '256700706545'
  }
]

export interface NavChild {
  label: string
  href: string
}
export interface NavItem {
  label: string
  href: string
  children?: NavChild[]
}

export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'All Products', href: '/products' },
      { label: 'Concrete Aggregates', href: '/products/concrete-aggregates' },
      { label: 'Road & Asphalt Materials', href: '/products/road-asphalt' },
      { label: 'Sub-base & Earthworks', href: '/products/sub-base-earthworks' },
      { label: 'Sand & Fine Aggregates', href: '/products/sand-fine-aggregates' },
      { label: 'Rock & Mineral Materials', href: '/products/rock-mineral-materials' },
      { label: 'Filtration Materials', href: '/products/filtration-materials' }
    ]
  },
  {
    label: 'Operations',
    href: '/operations',
    children: [
      { label: 'Quarry & Operations', href: '/operations' },
      { label: 'Technologies', href: '/technologies' },
      { label: 'Quality Assurance', href: '/quality' },
      { label: 'Fleet & Logistics', href: '/fleet' }
    ]
  },
  { label: 'Projects', href: '/projects' },
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { label: 'Technical Articles', href: '/resources' },
      { label: 'Technical Documents', href: '/resources/documents' },
      { label: 'Aggregate Finder', href: '/tools/aggregate-finder' },
      { label: 'Volume Calculator', href: '/tools/volume-calculator' },
      { label: 'Company Profile', href: '/resources/company-profile' }
    ]
  },
  { label: 'Contact', href: '/contact' }
]

export const FOOTER_LINKS = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Quarry & Operations', href: '/operations' },
    { label: 'Technologies', href: '/technologies' },
    { label: 'Quality Assurance', href: '/quality' },
    { label: 'Projects', href: '/projects' }
  ],
  products: [
    { label: 'Concrete Aggregates', href: '/products/concrete-aggregates' },
    { label: 'Road & Asphalt Materials', href: '/products/road-asphalt' },
    { label: 'Sub-base & Earthworks', href: '/products/sub-base-earthworks' },
    { label: 'Sand & Fine Aggregates', href: '/products/sand-fine-aggregates' },
    { label: 'Rock & Mineral Materials', href: '/products/rock-mineral-materials' },
    { label: 'Filtration Materials', href: '/products/filtration-materials' }
  ],
  resources: [
    { label: 'Technical Articles', href: '/resources' },
    { label: 'Technical Documents', href: '/resources/documents' },
    { label: 'Aggregate Finder', href: '/tools/aggregate-finder' },
    { label: 'Volume Calculator', href: '/tools/volume-calculator' },
    { label: 'Request a Quote', href: '/request-a-quote' }
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-conditions' },
    { label: 'Contact Us', href: '/contact' }
  ]
}

export function whatsappLink(digits: string, message: string): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function productWhatsAppMessage(productName: string): string {
  return `Hello TANSTONE, I would like to request a quotation for ${productName}. Please share availability, pricing and delivery information.`
}

export function generalWhatsAppMessage(): string {
  return `Hello TANSTONE, I would like to request more information about your products and services.`
}

export function calculatorWhatsAppMessage(materialName: string, volume: string): string {
  return `Hello TANSTONE, based on the Volume Calculator I estimate I need approximately ${volume} of ${materialName}. Please advise on availability and a formal quotation.`
}

export function addressLines(): string[] {
  const a = COMPANY.address
  return [a.office, a.street, a.poBox, `${a.city}, ${a.country}`]
}

export function addressOneLine(): string {
  return addressLines().join(', ')
}

export function mapsLink(): string {
  const a = COMPANY.address
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.street}, ${a.city}, ${a.country}`)}`
}
