import type { FC } from 'hono/jsx'
import type { Product } from '../types'

export const ProductCard: FC<{ product: Product }> = ({ product }) => {
  return (
    <div
      class="card product-item"
      data-name={product.name.toLowerCase()}
      data-size={(product.size_grading || '').toLowerCase()}
      data-category={product.category_slug || ''}
      data-available={product.is_available ? '1' : '0'}
    >
      <div class="card-media">
        <img src={product.image_url || '/static/assets/images/products/gravel-aggregate-pile.jpg'} alt={product.name} loading="lazy" />
      </div>
      <div class="card-body">
        <span class={product.is_available ? 'badge badge-available' : 'badge badge-unavailable'}>
          {product.is_available ? 'Available' : 'Subject to Confirmation'}
        </span>
        <h3 style="margin-top:12px">{product.name}</h3>
        {product.size_grading && <p style="font-size:.85rem;color:var(--bronze);font-weight:600;margin-bottom:6px">{product.size_grading}</p>}
        <p style="font-size:.9rem">{product.short_description}</p>
        <div class="btn-row">
          <a class="btn btn-outline btn-sm" href={`/products/item/${product.slug}`}>
            Product Details
          </a>
          <a class="btn btn-primary btn-sm" href={`/request-a-quote?product=${encodeURIComponent(product.name)}`}>
            Quote
          </a>
        </div>
      </div>
    </div>
  )
}
