import type { Context, MiddlewareHandler } from 'hono'

/** Escape untrusted text for safe insertion into HTML (text and quoted attributes). */
export function esc(value: unknown): string {
  return String(value ?? '').replace(/[&<>"'`]/g, (ch) => {
    switch (ch) {
      case '&': return '&amp;'
      case '<': return '&lt;'
      case '>': return '&gt;'
      case '"': return '&quot;'
      case "'": return '&#39;'
      default: return '&#96;'
    }
  })
}

/** Real client IP. Only trust the header set by Cloudflare's edge (X-Forwarded-For is client-controlled). */
export function clientIp(c: Context): string {
  return c.req.header('CF-Connecting-IP') || 'unknown'
}

/** Trim and cap the length of a user supplied form value. */
export function field(value: unknown, max = 500): string {
  return String(value ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max)
}

export function isEmail(v: string): boolean {
  return v.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(v)
}

/** Keep only safe characters for object-storage keys / file names. */
export function safeFileName(name: string): string {
  const base = String(name || 'file').split(/[\\/]/).pop() || 'file'
  const cleaned = base.replace(/[^A-Za-z0-9._-]/g, '_').replace(/\.{2,}/g, '.').slice(-80)
  return cleaned || 'file'
}

export const LOGO_TYPES: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif'
}
export const LOGO_MAX_BYTES = 2 * 1024 * 1024

export const ATTACHMENT_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
  'text/plain'
])
export const ATTACHMENT_MAX_BYTES = 8 * 1024 * 1024

/** Check the first bytes of an image so a renamed script/HTML file is rejected. */
export function sniffImage(buf: ArrayBuffer): string | null {
  const b = new Uint8Array(buf.slice(0, 12))
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png'
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg'
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return 'image/gif'
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45) return 'image/webp'
  return null
}

/** Only same-site paths or https URLs (blocks javascript:, data:, http:). */
export function safeLogoUrl(v: string): string | null {
  const u = v.trim()
  if (!u) return ''
  if (u.length > 500) return null
  if (u.startsWith('/') && !u.startsWith('//') && !/[\s"'<>\\]/.test(u)) return u
  try {
    const p = new URL(u)
    if (p.protocol === 'https:' && !/["'<>\s]/.test(u)) return p.toString()
  } catch {}
  return null
}

/** Defence-in-depth response headers for every response. */
export const securityHeaders: MiddlewareHandler = async (c, next) => {
  await next()
  const h = c.res.headers
  const proto = c.req.header('X-Forwarded-Proto') || new URL(c.req.url).protocol.replace(':', '')
  h.set('X-Content-Type-Options', 'nosniff')
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()')
  h.set('Cross-Origin-Resource-Policy', 'same-site')
  h.set('X-Permitted-Cross-Domain-Policies', 'none')
  h.set('X-DNS-Prefetch-Control', 'on')
  h.set('X-Frame-Options', 'SAMEORIGIN')
  h.set('Cross-Origin-Opener-Policy', 'same-origin')
  // Non-breaking CSP directives: stop clickjacking, <base> hijacking, plugins and cross-site form posts.
  h.set('Content-Security-Policy', "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'")
  if (proto === 'https') h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  const path = c.req.path
  if (path.startsWith('/admin')) {
    h.set('Cache-Control', 'no-store, private')
    h.set('X-Robots-Tag', 'noindex, nofollow')
  }
}
