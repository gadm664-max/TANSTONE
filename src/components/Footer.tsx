import type { FC } from 'hono/jsx'
import { Logo } from './Logo'
import { COMPANY, CONTACTS, FOOTER_LINKS, addressLines, mapsLink } from '../data/site'

export const Footer: FC<{ logoUrl?: string }> = ({ logoUrl }) => {
  const year = new Date().getFullYear()
  return (
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div>
            <Logo logoUrl={logoUrl} variant="light" layout="stacked" />
            <p style="margin-top:20px;max-width:280px;font-size:.88rem">{COMPANY.descriptor}</p>
            <address class="footer-contact-item footer-address">
              <strong>Head Office</strong>
              <a href={mapsLink()} target="_blank" rel="noopener noreferrer">
                {addressLines().map((l) => (
                  <span>{l}</span>
                ))}
              </a>
            </address>
            {CONTACTS.map((c) => (
              <div class="footer-contact-item">
                <strong>{c.country}</strong>
                <a href={c.phoneHref}>{c.phone}</a>
              </div>
            ))}
            <div class="footer-contact-item">
              <strong>Email</strong>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {FOOTER_LINKS.company.map((l) => (
                <li>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              {FOOTER_LINKS.products.map((l) => (
                <li>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              {FOOTER_LINKS.resources.map((l) => (
                <li>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              {FOOTER_LINKS.legal.map((l) => (
                <li>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; {year} TANSTONE. All rights reserved.</span>
          <span>International Quarrying, Aggregates &amp; Mineral Technologies</span>
        </div>
      </div>
    </footer>
  )
}
