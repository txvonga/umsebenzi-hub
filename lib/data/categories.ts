import { cache } from 'react'
import { sql } from '@/lib/db'
import type { Category, IconName } from '@/types'

const ICON_MAP: Record<string, IconName> = {
  development: 'code',
  design: 'palette',
  'writing-and-translation': 'pen-tool',
  'marketing-and-social-media': 'megaphone',
  'video-and-photo': 'video',
  'virtual-assistance': 'user-check',
  'accounting-and-bookkeeping': 'calculator',
  'customer-support': 'headphones',
  'data-and-ai': 'database',
  'tutoring-and-teaching': 'book-open',
  other: 'grid',
}

export const getCategories = cache(async (): Promise<Category[]> => {
  const rows = await sql`
    SELECT c.slug, c.name, COUNT(f.id)::int AS count
    FROM categories c
    LEFT JOIN freelancer_profiles f
      ON f.category_id = c.id AND f.status = 'approved'
    GROUP BY c.id, c.slug, c.name
    ORDER BY c.name ASC
  `
  
  return rows.map((r: any) => ({
    slug: r.slug,
    name: r.name,
    icon: ICON_MAP[r.slug] ?? 'grid',
    count: Number(r.count),
  }))
})
