export interface Bindings {
  DB: D1Database
  R2?: R2Bucket // optional: only present when an R2 bucket is bound
}

export interface ProductCategory {
  id: number
  slug: string
  name: string
  short_description: string | null
  description: string | null
  hero_image: string | null
  sort_order: number
  meta_title: string | null
  meta_description: string | null
}

export interface Product {
  id: number
  category_id: number
  slug: string
  name: string
  size_grading: string | null
  material_type: string | null
  short_description: string | null
  full_description: string | null
  image_url: string | null
  is_available: number
  sort_order: number
  meta_title: string | null
  meta_description: string | null
  category_slug?: string
  category_name?: string
}

export interface ProductSpecification {
  id: number
  product_id: number
  label: string
  value: string
  sort_order: number
}

export interface Application {
  id: number
  slug: string
  name: string
  icon: string | null
  description: string | null
  sort_order: number
}

export interface Article {
  id: number
  slug: string
  title: string
  excerpt: string | null
  content: string | null
  image_url: string | null
  category: string | null
  related_product_ids: string | null
  meta_title: string | null
  meta_description: string | null
  is_published: number
  published_at: string
  sort_order: number
}

export interface QuarryLocation {
  id: number
  name: string | null
  region: string | null
  country: string | null
  description: string | null
  status: string | null
  is_published: number
}

export interface Equipment {
  id: number
  category: string | null
  name: string | null
  description: string | null
  image_url: string | null
  is_published: number
}

export interface FleetItem {
  id: number
  vehicle_type: string | null
  description: string | null
  capacity: string | null
  image_url: string | null
  is_published: number
}

export interface ProjectItem {
  id: number
  title: string | null
  sector: string | null
  country: string | null
  description: string | null
  image_url: string | null
  is_published: number
}

export interface TechnicalDocument {
  id: number
  title: string
  description: string | null
  file_url: string | null
  category: string | null
  is_published: number
}

export interface MaterialDensity {
  id: number
  material_name: string
  bulk_density_kg_m3: number | null
  notes: string | null
  is_published: number
  sort_order: number
}
