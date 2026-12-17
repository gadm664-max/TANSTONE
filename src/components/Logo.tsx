import type { FC } from 'hono/jsx'

export interface LogoProps {
  logoUrl?: string
  // 'dark'  = logo sits on a LIGHT background (dark wordmark)
  // 'light' = logo sits on a DARK background (light wordmark, amber tagline)
  variant?: 'light' | 'dark'
  // 'horizontal' = mark + wordmark (header), 'stacked' = mark + wordmark + tagline
  layout?: 'horizontal' | 'stacked'
  size?: 'default' | 'large'
}

const BASE = '/static/assets/images/branding/'
const DEFAULT_LOGO = BASE + 'tanstone-logo.png'

// Official TANSTONE logo, cleaned and made fully transparent (no box / frame).
// Two colorways are shipped so the wordmark is always crisp and high-contrast.
// If an admin uploads a custom logo (company_settings.logo_url differs from the
// default file) that custom file is used as-is.
export const Logo: FC<LogoProps> = ({ logoUrl, variant = 'dark', layout = 'horizontal', size = 'default' }) => {
  const isCustom = !!logoUrl && logoUrl !== DEFAULT_LOGO
  const light = variant === 'light'
  const src = isCustom
    ? (logoUrl as string)
    : BASE +
      (layout === 'stacked'
        ? light ? 'tanstone-logo-light.png' : 'tanstone-logo.png'
        : light ? 'tanstone-logo-horizontal-light.png' : 'tanstone-logo-horizontal.png')

  return (
    <span class={`logo-link logo-${layout}${size === 'large' ? ' logo-xl' : ''}`}>
      <img
        src={src}
        alt="TANSTONE — Quarries, Aggregate and Mineral Technologies"
        class={`logo-img logo-img-${layout}${size === 'large' ? ' logo-large' : ''}`}
      />
    </span>
  )
}
