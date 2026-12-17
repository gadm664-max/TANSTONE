import type { FC } from 'hono/jsx'
import { Logo } from './Logo'
import { NAV } from '../data/site'

export const Header: FC<{ logoUrl?: string }> = ({ logoUrl }) => {
  return (
    <header class="site-header">
      <div class="header-inner">
        <a href="/" aria-label="TANSTONE home" class="brand">
          <Logo logoUrl={logoUrl} />
        </a>
        <nav aria-label="Main navigation">
          <ul class="main-nav">
            {NAV.map((item) => (
              <li>
                <a class="nav-link" href={item.href}>
                  {item.label}
                </a>
                {item.children && (
                  <ul class="nav-dropdown">
                    {item.children.map((child) => (
                      <li>
                        <a href={child.href}>{child.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div class="header-actions">
          <a class="btn btn-primary btn-sm" href="/request-a-quote">
            Request a Quote
          </a>
          <button class="hamburger" id="hamburgerBtn" aria-label="Open menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <div class="mobile-nav" id="mobileNav">
        <div class="mobile-nav-header">
          <Logo logoUrl={logoUrl} />
          <button class="mobile-nav-close" id="mobileNavClose" aria-label="Close menu">
            &times;
          </button>
        </div>
        <ul>
          {NAV.map((item) => (
            <li>
              <a class="mobile-nav-link" href={item.href}>
                {item.label}
              </a>
              {item.children && (
                <div class="nav-dropdown-mobile">
                  {item.children.map((child) => (
                    <a href={child.href}>{child.label}</a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <a class="btn btn-primary btn-block" href="/request-a-quote" style="margin-top:20px">
          Request a Quote
        </a>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
          (function(){
            var btn = document.getElementById('hamburgerBtn');
            var close = document.getElementById('mobileNavClose');
            var nav = document.getElementById('mobileNav');
            if (btn) btn.addEventListener('click', function(){ nav.classList.add('open'); document.body.style.overflow='hidden'; });
            if (close) close.addEventListener('click', function(){ nav.classList.remove('open'); document.body.style.overflow=''; });
          })();
        `
        }}
      ></script>
    </header>
  )
}
