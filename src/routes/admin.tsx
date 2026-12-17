import { Hono } from 'hono'
import { csrf } from 'hono/csrf'
import { bodyLimit } from 'hono/body-limit'
import type { Bindings } from '../types'
import {
  verifyAdminCredentials,
  createAdminSession,
  getAdminBySession,
  destroySession,
  getAllProducts,
  getCategories,
  getPublishedArticles,
  getLogoUrl,
  setSetting,
  countRecent,
  logSubmission,
  hashPassword,
  checkPassword
} from '../db'
import { esc, clientIp, field, safeLogoUrl, sniffImage, LOGO_TYPES, LOGO_MAX_BYTES } from '../security'

export const adminRoute = new Hono<{ Bindings: Bindings }>()

const SESSION_COOKIE = 'tanstone_admin_session'
const LOGIN_MAX_FAILS = 5
const LOGIN_WINDOW_MIN = 15

function isHttps(c: { req: { url: string; header: (n: string) => string | undefined } }): boolean {
  return (c.req.header('X-Forwarded-Proto') || new URL(c.req.url).protocol.replace(':', '')) === 'https'
}
function sessionCookie(value: string, maxAge: number, secure: boolean): string {
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? '; Secure' : ''}`
}

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {}
  if (!header) return out
  header.split(';').forEach((pair) => {
    const idx = pair.indexOf('=')
    if (idx === -1) return
    const k = pair.slice(0, idx).trim()
    const v = pair.slice(idx + 1).trim()
    try { out[k] = decodeURIComponent(v) } catch { out[k] = v }
  })
  return out
}

function adminShell(active: string, inner: string, title = 'Admin Dashboard'): string {
  const navItems = [
    { href: '/admin', label: 'Overview', key: 'overview' },
    { href: '/admin/products', label: 'Products', key: 'products' },
    { href: '/admin/categories', label: 'Categories', key: 'categories' },
    { href: '/admin/articles', label: 'Articles', key: 'articles' },
    { href: '/admin/quotes', label: 'Quote Requests', key: 'quotes' },
    { href: '/admin/inquiries', label: 'Inquiries', key: 'inquiries' },
    { href: '/admin/settings', label: 'Settings (Logo)', key: 'settings' }
  ]
  const navHtml = navItems
    .map((n) => `<a href="${n.href}" class="${n.key === active ? 'active' : ''}">${n.label}</a>`)
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} | TANSTONE Admin</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<link href="/static/style.css" rel="stylesheet">
</head>
<body>
<div class="admin-shell">
  <aside class="admin-sidebar">
    <div class="logo admin-logo"><img src="/static/assets/images/branding/tanstone-logo-horizontal-light.png" alt="TANSTONE" style="height:44px;width:auto"/><span class="logo-sub" style="color:rgba(255,255,255,.6);margin-top:8px">Admin Panel</span></div>
    <nav>${navHtml}</nav>
    <form method="POST" action="/admin/logout" style="margin:20px 0 0"><button type="submit" style="display:block;width:100%;text-align:left;background:none;border:0;cursor:pointer;font:inherit;padding:11px 24px;font-size:.85rem;color:rgba(255,255,255,.6)"><i class="fa-solid fa-right-from-bracket"></i> Logout</button></form>
  </aside>
  <main class="admin-main">${inner}</main>
</div>
</body>
</html>`
}

function loginPage(error?: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin Login | TANSTONE</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link href="/static/style.css" rel="stylesheet">
</head>
<body>
<div class="login-shell">
  <div class="login-card">
    <div class="logo" style="margin-bottom:30px"><img src="/static/assets/images/branding/tanstone-logo-horizontal.png" alt="TANSTONE" style="height:52px;width:auto"/><span class="logo-sub" style="margin-top:8px">Admin Panel</span></div>
    ${error ? `<div class="alert-error" style="margin-bottom:20px">${error}</div>` : ''}
    <form method="POST" action="/admin/login">
      <div class="form-group"><label>Email</label><input type="email" name="email" required /></div>
      <div class="form-group"><label>Password</label><input type="password" name="password" required /></div>
      <button class="btn btn-primary btn-block" type="submit">Sign In</button>
    </form>
  </div>
</div>
</body>
</html>`
}

// ---------- Security middleware ----------
// CSRF: every state-changing admin request must come from this site's own origin.
adminRoute.use(
  '/*',
  csrf({
    origin: (origin, c) => {
      try {
        return new URL(origin).host === (c.req.header('host') || new URL(c.req.url).host)
      } catch {
        return false
      }
    }
  })
)
adminRoute.use('/login', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.text('Payload too large', 413) }))
adminRoute.use('/settings/logo', bodyLimit({ maxSize: LOGO_MAX_BYTES + 64 * 1024, onError: (c) => c.text('Payload too large', 413) }))
adminRoute.use('/settings/logo-url', bodyLimit({ maxSize: 8 * 1024, onError: (c) => c.text('Payload too large', 413) }))

// ---------- Auth middleware ----------
adminRoute.use('/*', async (c, next) => {
  const path = c.req.path
  if (path === '/admin/login' || path === '/admin/logout') {
    return next()
  }
  const cookies = parseCookies(c.req.header('Cookie'))
  const token = cookies[SESSION_COOKIE]
  const admin = token ? await getAdminBySession(c.env.DB, token) : null
  if (!admin) {
    return c.redirect('/admin/login')
  }
  await next()
})

// ---------- Login ----------
adminRoute.get('/login', async (c) => {
  return c.html(loginPage())
})

adminRoute.post('/login', async (c) => {
  const db = c.env.DB
  const ip = clientIp(c)
  // Brute-force protection: too many failures from this IP in the window => locked out.
  if ((await countRecent(db, ip, 'admin_login_fail', LOGIN_WINDOW_MIN)) >= LOGIN_MAX_FAILS) {
    c.header('Retry-After', String(LOGIN_WINDOW_MIN * 60))
    return c.html(loginPage(`Too many failed attempts. Please try again in ${LOGIN_WINDOW_MIN} minutes.`), 429)
  }
  const body = await c.req.parseBody()
  const email = field(body.email, 254).toLowerCase()
  const password = String(body.password || '').slice(0, 200)
  const admin = await verifyAdminCredentials(db, email, password)
  if (!admin) {
    await logSubmission(db, ip, 'admin_login_fail')
    return c.html(loginPage('Invalid email or password.'), 401)
  }
  const token = await createAdminSession(db, admin.id)
  c.header('Set-Cookie', sessionCookie(token, 259200, isHttps(c)))
  return c.redirect('/admin')
})

adminRoute.post('/logout', async (c) => {
  const cookies = parseCookies(c.req.header('Cookie'))
  const token = cookies[SESSION_COOKIE]
  if (token) await destroySession(c.env.DB, token)
  c.header('Set-Cookie', sessionCookie('', 0, isHttps(c)))
  return c.redirect('/admin/login')
})
adminRoute.get('/logout', (c) => c.redirect('/admin'))

// ---------- Overview ----------
adminRoute.get('/', async (c) => {
  const db = c.env.DB
  const [products, categories, articles] = await Promise.all([getAllProducts(db), getCategories(db), getPublishedArticles(db)])
  const quotesCount = await db.prepare('SELECT COUNT(*) as cnt FROM quote_requests').first<{ cnt: number }>()
  const inquiriesCount = await db.prepare('SELECT COUNT(*) as cnt FROM customer_inquiries').first<{ cnt: number }>()

  const inner = `
    <div class="admin-topbar"><h1 style="margin:0">Overview</h1></div>
    <div class="grid-4" style="margin-bottom:30px">
      <div class="admin-card"><h3 style="margin:0;font-size:2rem;color:var(--bronze)">${products.length}</h3><p>Products</p></div>
      <div class="admin-card"><h3 style="margin:0;font-size:2rem;color:var(--bronze)">${categories.length}</h3><p>Categories</p></div>
      <div class="admin-card"><h3 style="margin:0;font-size:2rem;color:var(--bronze)">${quotesCount?.cnt || 0}</h3><p>Quote Requests</p></div>
      <div class="admin-card"><h3 style="margin:0;font-size:2rem;color:var(--bronze)">${inquiriesCount?.cnt || 0}</h3><p>Inquiries</p></div>
    </div>
    <div class="admin-card">
      <h3>Published Articles</h3>
      <p>${articles.length} technical articles currently published.</p>
    </div>
  `
  return c.html(adminShell('overview', inner, 'Overview'))
})

// ---------- Products ----------
adminRoute.get('/products', async (c) => {
  const products = await getAllProducts(c.env.DB)
  const rows = products
    .map(
      (p) => `<tr>
      <td>${esc(p.name)}</td>
      <td>${esc(p.category_name)}</td>
      <td>${esc(p.size_grading || '—')}</td>
      <td>${p.is_available ? '<span class="badge badge-available">Available</span>' : '<span class="badge badge-unavailable">Pending</span>'}</td>
      <td class="admin-actions"><a href="/products/item/${encodeURIComponent(p.slug)}" target="_blank">View</a></td>
    </tr>`
    )
    .join('')
  const inner = `
    <div class="admin-topbar"><h1 style="margin:0">Products</h1></div>
    <div class="disclaimer-box">Product content is managed via the seed data / database layer. Full in-browser CRUD editing can be added on request — availability and specification flags already drive the public site's "available" vs "subject to confirmation" badges.</div>
    <table class="admin-table">
      <thead><tr><th>Name</th><th>Category</th><th>Size</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `
  return c.html(adminShell('products', inner, 'Products'))
})

// ---------- Categories ----------
adminRoute.get('/categories', async (c) => {
  const categories = await getCategories(c.env.DB)
  const rows = categories
    .map((cat) => `<tr><td>${esc(cat.name)}</td><td>${esc(cat.slug)}</td><td class="admin-actions"><a href="/products/${encodeURIComponent(cat.slug)}" target="_blank">View</a></td></tr>`)
    .join('')
  const inner = `
    <div class="admin-topbar"><h1 style="margin:0">Categories</h1></div>
    <table class="admin-table"><thead><tr><th>Name</th><th>Slug</th><th></th></tr></thead><tbody>${rows}</tbody></table>
  `
  return c.html(adminShell('categories', inner, 'Categories'))
})

// ---------- Articles ----------
adminRoute.get('/articles', async (c) => {
  const articles = await getPublishedArticles(c.env.DB)
  const rows = articles
    .map((a) => `<tr><td>${esc(a.title)}</td><td>${esc(a.category || '—')}</td><td class="admin-actions"><a href="/resources/${encodeURIComponent(a.slug)}" target="_blank">View</a></td></tr>`)
    .join('')
  const inner = `
    <div class="admin-topbar"><h1 style="margin:0">Technical Articles</h1></div>
    <table class="admin-table"><thead><tr><th>Title</th><th>Category</th><th></th></tr></thead><tbody>${rows}</tbody></table>
  `
  return c.html(adminShell('articles', inner, 'Articles'))
})

// ---------- Quote Requests ----------
adminRoute.get('/quotes', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM quote_requests ORDER BY created_at DESC LIMIT 100').all<any>()
  const rows = (results || [])
    .map(
      (q: any) => `<tr>
      <td>${esc(q.inquiry_number)}</td>
      <td>${esc(q.contact_name)}</td>
      <td>${esc(q.email)}</td>
      <td>${esc(q.country || '—')}</td>
      <td>${esc(q.status)}</td>
      <td>${esc(q.created_at)}</td>
    </tr>`
    )
    .join('')
  const inner = `
    <div class="admin-topbar"><h1 style="margin:0">Quote Requests</h1></div>
    <table class="admin-table"><thead><tr><th>Ref</th><th>Contact</th><th>Email</th><th>Country</th><th>Status</th><th>Date</th></tr></thead><tbody>${rows || '<tr><td colspan="6">No quote requests yet.</td></tr>'}</tbody></table>
  `
  return c.html(adminShell('quotes', inner, 'Quote Requests'))
})

// ---------- Inquiries ----------
adminRoute.get('/inquiries', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM customer_inquiries ORDER BY created_at DESC LIMIT 100').all<any>()
  const rows = (results || [])
    .map(
      (q: any) => `<tr>
      <td>${esc(q.inquiry_number)}</td>
      <td>${esc(q.name)}</td>
      <td>${esc(q.email)}</td>
      <td>${esc(q.subject || '—')}</td>
      <td>${esc(q.status)}</td>
      <td>${esc(q.created_at)}</td>
    </tr>`
    )
    .join('')
  const inner = `
    <div class="admin-topbar"><h1 style="margin:0">Customer Inquiries</h1></div>
    <table class="admin-table"><thead><tr><th>Ref</th><th>Name</th><th>Email</th><th>Subject</th><th>Status</th><th>Date</th></tr></thead><tbody>${rows || '<tr><td colspan="6">No inquiries yet.</td></tr>'}</tbody></table>
  `
  return c.html(adminShell('inquiries', inner, 'Inquiries'))
})

// ---------- Settings (Logo upload) ----------
adminRoute.get('/settings', async (c) => {
  const logoUrl = await getLogoUrl(c.env.DB)
  const saved = c.req.query('saved')
  const err = c.req.query('error')
  const inner = `
    ${err ? '<div class="alert-error" style="margin-bottom:24px">' + (err === 'url' ? 'Invalid logo URL. Use an https:// address or a path starting with /.' : 'Invalid file. Upload a PNG, JPG, WebP or GIF up to 2 MB.') + '</div>' : ''}
    <div class="admin-topbar"><h1 style="margin:0">Settings</h1></div>
    ${saved ? '<div class="alert-success" style="margin-bottom:24px">Logo updated successfully.</div>' : ''}
    ${c.req.query('pw') === 'ok' ? '<div class="alert-success" style="margin-bottom:24px">Password changed. Other sessions were signed out.</div>' : ''}
    ${c.req.query('pw') === 'bad' ? '<div class="alert-error" style="margin-bottom:24px">Could not change password. Check your current password; the new one must be at least 12 characters and match the confirmation.</div>' : ''}
    <div class="admin-card">
      <h3>Change Admin Password</h3>
      <form method="POST" action="/admin/settings/password" autocomplete="off">
        <div class="form-group"><label>Current password</label><input type="password" name="current" required autocomplete="current-password" /></div>
        <div class="form-group"><label>New password (min. 12 characters)</label><input type="password" name="next" required minlength="12" maxlength="200" autocomplete="new-password" /></div>
        <div class="form-group"><label>Confirm new password</label><input type="password" name="confirm" required minlength="12" maxlength="200" autocomplete="new-password" /></div>
        <button class="btn btn-primary" type="submit">Update Password</button>
      </form>
    </div>
    <div class="admin-card">
      <h3>Official Logo</h3>
      <p>Upload the official TANSTONE logo here. It will immediately replace the temporary text wordmark across the entire site (header, footer, admin panel) without any layout changes.</p>
      ${logoUrl ? `<img src="${esc(logoUrl)}" alt="Current logo" style="height:60px;margin-bottom:16px;background:#f0f0f0;padding:8px" />` : '<p style="color:var(--slate)"><em>No logo uploaded yet — the site is currently showing the text wordmark placeholder.</em></p>'}
      <form method="POST" action="/admin/settings/logo" enctype="multipart/form-data">
        <div class="form-group"><label>Logo File (PNG, SVG or JPG recommended)</label><input type="file" name="logo" accept="image/png,image/jpeg,image/webp,image/gif" required /></div>
        <button class="btn btn-primary" type="submit">Upload Logo</button>
      </form>
    </div>
    <div class="admin-card">
      <h3>Or Set Logo URL Directly</h3>
      <form method="POST" action="/admin/settings/logo-url">
        <div class="form-group"><label>Logo URL</label><input type="text" name="logo_url" value="${esc(logoUrl || '')}" placeholder="https://..." /></div>
        <button class="btn btn-outline" type="submit">Save URL</button>
      </form>
    </div>
  `
  return c.html(adminShell('settings', inner, 'Settings'))
})

adminRoute.post('/settings/logo', async (c) => {
  const body = await c.req.parseBody()
  const file = body.logo as File | undefined
  if (file && typeof file === 'object' && 'arrayBuffer' in file && file.size > 0) {
    const ext = LOGO_TYPES[file.type]
    if (!ext || file.size > LOGO_MAX_BYTES) {
      return c.redirect('/admin/settings?error=type')
    }
    const buf = await file.arrayBuffer()
    // Verify the real file signature, not just the client-declared type (blocks HTML/SVG/script uploads).
    const real = sniffImage(buf)
    if (!real || LOGO_TYPES[real] === undefined) {
      return c.redirect('/admin/settings?error=type')
    }
    if (!c.env.R2) return c.redirect('/admin/settings?error=type')
    const key = `branding/logo-${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${LOGO_TYPES[real]}`
    await c.env.R2.put(key, buf, { httpMetadata: { contentType: real } })
    await setSetting(c.env.DB, 'logo_url', `/assets/r2/${key}`)
  }
  return c.redirect('/admin/settings?saved=1')
})

adminRoute.use('/settings/password', bodyLimit({ maxSize: 8 * 1024, onError: (c) => c.text('Payload too large', 413) }))
adminRoute.post('/settings/password', async (c) => {
  const db = c.env.DB
  const token = parseCookies(c.req.header('Cookie'))[SESSION_COOKIE]
  const admin = token ? await getAdminBySession(db, token) : null
  if (!admin) return c.redirect('/admin/login')
  const ip = clientIp(c)
  if ((await countRecent(db, ip, 'admin_login_fail', LOGIN_WINDOW_MIN)) >= LOGIN_MAX_FAILS) return c.redirect('/admin/settings?pw=bad')
  const body = await c.req.parseBody()
  const current = String(body.current || '').slice(0, 200)
  const next = String(body.next || '').slice(0, 200)
  const confirm = String(body.confirm || '').slice(0, 200)
  if (!(await checkPassword(current, admin.password_hash))) {
    await logSubmission(db, ip, 'admin_login_fail')
    return c.redirect('/admin/settings?pw=bad')
  }
  if (next.length < 12 || next !== confirm || next === current) return c.redirect('/admin/settings?pw=bad')
  await db.prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?').bind(await hashPassword(next), admin.id).run()
  await db.prepare('DELETE FROM admin_sessions WHERE admin_user_id = ? AND token != ?').bind(admin.id, token).run()
  return c.redirect('/admin/settings?pw=ok')
})

adminRoute.post('/settings/logo-url', async (c) => {
  const body = await c.req.parseBody()
  const url = safeLogoUrl(String(body.logo_url || ''))
  if (url === null) return c.redirect('/admin/settings?error=url')
  await setSetting(c.env.DB, 'logo_url', url)
  return c.redirect('/admin/settings?saved=1')
})
