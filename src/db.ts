import type {
  Product,
  ProductCategory,
  ProductSpecification,
  Application,
  Article,
  QuarryLocation,
  Equipment,
  FleetItem,
  ProjectItem,
  TechnicalDocument,
  MaterialDensity
} from './types'

// ---------- Company settings ----------
export async function getSetting(db: D1Database, key: string): Promise<string | null> {
  const row = await db.prepare('SELECT value FROM company_settings WHERE key = ?').bind(key).first<{ value: string }>()
  return row ? row.value : null
}

export async function getLogoUrl(db: D1Database): Promise<string | undefined> {
  const v = await getSetting(db, 'logo_url')
  return v && v.trim() !== '' ? v : undefined
}

export async function setSetting(db: D1Database, key: string, value: string): Promise<void> {
  await db
    .prepare('INSERT INTO company_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .bind(key, value)
    .run()
}

// ---------- Categories ----------
export async function getCategories(db: D1Database): Promise<ProductCategory[]> {
  const { results } = await db.prepare('SELECT * FROM product_categories ORDER BY sort_order ASC').all<ProductCategory>()
  return results || []
}

export async function getCategoryBySlug(db: D1Database, slug: string): Promise<ProductCategory | null> {
  return await db.prepare('SELECT * FROM product_categories WHERE slug = ?').bind(slug).first<ProductCategory>()
}

// ---------- Products ----------
export async function getAllProducts(db: D1Database): Promise<Product[]> {
  const { results } = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN product_categories c ON p.category_id = c.id
       ORDER BY p.sort_order ASC`
    )
    .all<Product>()
  return results || []
}

export async function getProductsByCategory(db: D1Database, categoryId: number): Promise<Product[]> {
  const { results } = await db
    .prepare('SELECT * FROM products WHERE category_id = ? ORDER BY sort_order ASC')
    .bind(categoryId)
    .all<Product>()
  return results || []
}

export async function getProductBySlug(db: D1Database, slug: string): Promise<Product | null> {
  return await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN product_categories c ON p.category_id = c.id
       WHERE p.slug = ?`
    )
    .bind(slug)
    .first<Product>()
}

export async function getProductSpecs(db: D1Database, productId: number): Promise<ProductSpecification[]> {
  const { results } = await db
    .prepare('SELECT * FROM product_specifications WHERE product_id = ? ORDER BY sort_order ASC')
    .bind(productId)
    .all<ProductSpecification>()
  return results || []
}

export async function getRelatedProducts(db: D1Database, categoryId: number, excludeId: number, limit = 4): Promise<Product[]> {
  const { results } = await db
    .prepare('SELECT * FROM products WHERE category_id = ? AND id != ? ORDER BY sort_order ASC LIMIT ?')
    .bind(categoryId, excludeId, limit)
    .all<Product>()
  return results || []
}

// ---------- Applications ----------
export async function getApplications(db: D1Database): Promise<Application[]> {
  const { results } = await db.prepare('SELECT * FROM applications ORDER BY sort_order ASC').all<Application>()
  return results || []
}

// ---------- Articles ----------
export async function getPublishedArticles(db: D1Database, limit?: number): Promise<Article[]> {
  const sql = `SELECT * FROM articles WHERE is_published = 1 ORDER BY published_at DESC${limit ? ' LIMIT ?' : ''}`
  const stmt = limit ? db.prepare(sql).bind(limit) : db.prepare(sql)
  const { results } = await stmt.all<Article>()
  return results || []
}

export async function getArticleBySlug(db: D1Database, slug: string): Promise<Article | null> {
  return await db.prepare('SELECT * FROM articles WHERE slug = ? AND is_published = 1').bind(slug).first<Article>()
}

// ---------- Quarry locations / Equipment / Fleet / Projects / Documents ----------
export async function getPublishedQuarryLocations(db: D1Database): Promise<QuarryLocation[]> {
  const { results } = await db.prepare('SELECT * FROM quarry_locations WHERE is_published = 1 ORDER BY sort_order ASC').all<QuarryLocation>()
  return results || []
}

export async function getPublishedEquipment(db: D1Database): Promise<Equipment[]> {
  const { results } = await db.prepare('SELECT * FROM equipment WHERE is_published = 1 ORDER BY sort_order ASC').all<Equipment>()
  return results || []
}

export async function getPublishedFleet(db: D1Database): Promise<FleetItem[]> {
  const { results } = await db.prepare('SELECT * FROM fleet WHERE is_published = 1 ORDER BY sort_order ASC').all<FleetItem>()
  return results || []
}

export async function getPublishedProjects(db: D1Database): Promise<ProjectItem[]> {
  const { results } = await db.prepare('SELECT * FROM projects WHERE is_published = 1 ORDER BY sort_order ASC').all<ProjectItem>()
  return results || []
}

export async function getPublishedDocuments(db: D1Database): Promise<TechnicalDocument[]> {
  const { results } = await db.prepare('SELECT * FROM technical_documents WHERE is_published = 1 ORDER BY sort_order ASC').all<TechnicalDocument>()
  return results || []
}

export async function getMaterialDensities(db: D1Database): Promise<MaterialDensity[]> {
  const { results } = await db.prepare('SELECT * FROM material_density WHERE is_published = 1 ORDER BY sort_order ASC').all<MaterialDensity>()
  return results || []
}

// ---------- Inquiry numbers ----------
export function generateInquiryNumber(prefix: string): string {
  const d = new Date()
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase()
  return `${prefix}-${ymd}-${rand}`
}

// ---------- Rate limiting ----------
export async function checkRateLimit(db: D1Database, ip: string, formType: string, maxPerDay = 10): Promise<boolean> {
  const row = await db
    .prepare(
      `SELECT COUNT(*) as cnt FROM submission_log
       WHERE ip_address = ? AND form_type = ? AND created_at > datetime('now', '-1 day')`
    )
    .bind(ip, formType)
    .first<{ cnt: number }>()
  return (row?.cnt || 0) < maxPerDay
}

export async function logSubmission(db: D1Database, ip: string, formType: string): Promise<void> {
  await db.prepare('INSERT INTO submission_log (ip_address, form_type) VALUES (?, ?)').bind(ip, formType).run()
}

// ---------- Admin auth ----------

const PBKDF2_ITERATIONS = 100000 // Cloudflare Workers maximum

function toHex(buf: ArrayBuffer | Uint8Array): string {
  return Array.from(buf instanceof Uint8Array ? buf : new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}
function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2)
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16)
  return out
}
async function pbkdf2(password: string, salt: Uint8Array, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256)
  return toHex(bits)
}
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let r = 0
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return r === 0
}

/** Format: pbkdf2$<iterations>$<salt hex>$<hash hex> — unique random salt per password. */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  return `pbkdf2$${PBKDF2_ITERATIONS}$${toHex(salt)}$${await pbkdf2(password, salt, PBKDF2_ITERATIONS)}`
}

export async function checkPassword(password: string, stored: string): Promise<boolean> {
  const parts = String(stored || '').split('$')
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false
  const iterations = parseInt(parts[1], 10)
  if (!iterations || iterations > PBKDF2_ITERATIONS) return false
  const candidate = await pbkdf2(password, fromHex(parts[2]), iterations)
  return timingSafeEqual(candidate, parts[3])
}

export async function verifyAdminCredentials(db: D1Database, email: string, password: string) {
  const user = await db.prepare('SELECT * FROM admin_users WHERE email = ?').bind(email.toLowerCase()).first<any>()
  // Always run one PBKDF2 derivation so response time does not reveal whether the account exists.
  const ok = await checkPassword(password, user?.password_hash || 'pbkdf2$100000$00000000000000000000000000000000$00')
  return user && ok ? user : null
}

export async function createAdminSession(db: D1Database, adminUserId: number): Promise<string> {
  await db.prepare("DELETE FROM admin_sessions WHERE expires_at <= datetime('now')").run()
  const token = crypto.randomUUID() + crypto.randomUUID().replace(/-/g, '')
  const expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 3) // 3 days
  await db
    .prepare('INSERT INTO admin_sessions (token, admin_user_id, expires_at) VALUES (?, ?, ?)')
    .bind(token, adminUserId, expires.toISOString())
    .run()
  return token
}

export async function getAdminBySession(db: D1Database, token: string) {
  const row = await db
    .prepare(
      `SELECT u.* FROM admin_sessions s JOIN admin_users u ON s.admin_user_id = u.id
       WHERE s.token = ? AND s.expires_at > datetime('now')`
    )
    .bind(token)
    .first<any>()
  return row
}

export async function destroySession(db: D1Database, token: string): Promise<void> {
  await db.prepare('DELETE FROM admin_sessions WHERE token = ?').bind(token).run()
}

// ---------- Generic windowed rate limit (e.g. admin login) ----------
export async function countRecent(db: D1Database, ip: string, formType: string, minutes: number): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) as cnt FROM submission_log WHERE ip_address = ? AND form_type = ? AND created_at > datetime('now', ?)`)
    .bind(ip, formType, `-${minutes} minutes`)
    .first<{ cnt: number }>()
  return row?.cnt || 0
}
