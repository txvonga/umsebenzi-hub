import { sql } from '@/lib/db'
import type { FreelancerFilters } from '@/lib/search-params'
import type { FreelancerSummary } from '@/types'

const PAGE_SIZE = 12

export type FreelancerPage = {
  items: FreelancerSummary[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

const ORDER_BY = {
  recommended: sql`COALESCE(AVG(r.rating), 0) DESC, f.created_at DESC`,
  newest: sql`f.created_at DESC`,
  price_asc: sql`f.hourly_rate ASC NULLS LAST`,
  price_desc: sql`f.hourly_rate DESC NULLS LAST`,
} as const

export async function getFreelancers(
  input: Partial<FreelancerFilters> = {}
): Promise<FreelancerPage> {
  const f: FreelancerFilters = { skills: [], sort: 'recommended', page: 1, ...input }
  const offset = (f.page - 1) * PAGE_SIZE

  const conditions: any[] = [sql`f.status = 'approved'`]
  if (f.q)
    conditions.push(
      sql`(p.full_name ILIKE ${'%' + f.q + '%'} OR f.headline ILIKE ${'%' + f.q + '%'})`
    )
  if (f.category) conditions.push(sql`c.slug = ${f.category}`)
  if (f.city) conditions.push(sql`LOWER(COALESCE(f.city, p.city)) = LOWER(${f.city})`)
  if (f.availability) conditions.push(sql`f.availability = ${f.availability}::availability`)
  if (f.work_mode) conditions.push(sql`f.work_mode = ${f.work_mode}::work_mode`)
  if (f.skills.length) {
    conditions.push(sql`f.id IN (
      SELECT fs2.freelancer_id FROM freelancer_skills fs2
      JOIN skills s2 ON fs2.skill_id = s2.id
      WHERE s2.name = ANY(${f.skills}::text[])
    )`)
  }
  const whereSql = conditions.reduce((acc, c, i) => (i === 0 ? c : sql`${acc} AND ${c}`))

  const [countRows, rows] = await Promise.all([
    sql`
      SELECT COUNT(*)::int AS count
      FROM freelancer_profiles f
      JOIN profiles p ON f.user_id = p.id
      LEFT JOIN categories c ON f.category_id = c.id
      WHERE ${whereSql}
    `,
    sql`
      SELECT
        f.id, f.slug, f.headline, f.hourly_rate, f.monthly_rate, f.project_from,
        f.work_mode, f.currency, f.availability,
        p.full_name, COALESCE(f.city, p.city) AS city, p.avatar_url, p.is_verified,
        p.whatsapp_number,
        c.name AS category_name,
        COALESCE(AVG(r.rating), 0)::float AS rating,
        COUNT(r.id)::int AS reviews_count,
        COALESCE(ARRAY(
          SELECT s.name FROM freelancer_skills fs
          JOIN skills s ON fs.skill_id = s.id
          WHERE fs.freelancer_id = f.id
          ORDER BY s.name
        ), '{}'::text[]) AS skills
      FROM freelancer_profiles f
      JOIN profiles p ON f.user_id = p.id
      LEFT JOIN categories c ON f.category_id = c.id
      LEFT JOIN reviews r ON r.freelancer_id = p.id
      WHERE ${whereSql}
      GROUP BY f.id, p.id, c.id
      ORDER BY ${ORDER_BY[f.sort]}
      LIMIT ${PAGE_SIZE} OFFSET ${offset}
    `,
  ])

  const items: FreelancerSummary[] = rows.map((r: any) => ({
    id: r.id,
    slug: r.slug,
    full_name: r.full_name,
    headline: r.headline ?? '',
    avatar_url: r.avatar_url,
    city: r.city ?? 'Zimbabwe',
    category: r.category_name ?? 'Other',
    skills: r.skills ?? [],
    hourly_rate: r.hourly_rate != null ? Number(r.hourly_rate) : null,
    monthly_rate: r.monthly_rate != null ? Number(r.monthly_rate) : null,
    project_from: r.project_from != null ? Number(r.project_from) : null,
    work_mode: r.work_mode ?? null,
    currency: r.currency,
    availability: r.availability,
    is_verified: !!r.is_verified,
    rating: r.reviews_count > 0 ? Number(r.rating) : null,
    reviews_count: Number(r.reviews_count),
    whatsapp_number: r.whatsapp_number ?? '',
  }))

  const total = Number(countRows[0]?.count ?? 0)
  return {
    items,
    total,
    page: f.page,
    pageSize: PAGE_SIZE,
    hasMore: offset + PAGE_SIZE < total,
  }
}
