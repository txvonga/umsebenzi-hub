import { sql } from '@/lib/db'
import type { JobFilters } from '@/lib/search-params'
import type { JobSummary } from '@/types'

const PAGE_SIZE = 12

export type JobPage = {
  items: JobSummary[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

const ORDER_BY = {
  newest: sql`j.created_at DESC`,
  oldest: sql`j.created_at ASC`,
  budget_desc: sql`j.budget_max DESC NULLS LAST`,
  budget_asc: sql`j.budget_min ASC NULLS LAST`,
} as const

type JobRow = {
  id: string
  slug: string
  title: string
  description_short: string | null
  work_mode: 'remote' | 'hybrid' | 'on_site'
  job_type:
    | 'freelance_project'
    | 'part_time'
    | 'full_time'
    | 'contract'
    | 'internship'
  budget_type: 'fixed' | 'hourly' | 'daily' | 'monthly'
  budget_min: number | null
  budget_max: number | null
  currency: 'USD' | 'ZiG'
  city: string | null
  created_at: string
  client_id: string
  client_name: string
  client_verified: boolean | null
  category_name: string | null
}

function mapRow(r: JobRow): JobSummary {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    client_id: r.client_id,
    client_name: r.client_name,
    client_verified: !!r.client_verified,
    category: r.category_name ?? 'Other',
    work_mode: r.work_mode,
    job_type: r.job_type,
    budget_type: r.budget_type,
    budget_min: r.budget_min != null ? Number(r.budget_min) : 0,
    budget_max: r.budget_max != null ? Number(r.budget_max) : 0,
    currency: r.currency,
    city: r.city,
    posted_at: new Date(r.created_at).toISOString(),
    skills: [],
    description_short: r.description_short ?? '',
  }
}

export async function getJobs(input: Partial<JobFilters> = {}): Promise<JobPage> {
  const f: JobFilters = { sort: 'newest', page: 1, ...input }
  const offset = (f.page - 1) * PAGE_SIZE

  const conditions: any[] = [sql`j.status = 'approved'`]
  if (f.q)
    conditions.push(
      sql`(j.title ILIKE ${'%' + f.q + '%'} OR j.description ILIKE ${'%' + f.q + '%'})`
    )
  if (f.category) conditions.push(sql`c.slug = ${f.category}`)
  if (f.city) conditions.push(sql`LOWER(j.city) = LOWER(${f.city})`)
  if (f.jobType) conditions.push(sql`j.job_type = ${f.jobType}::job_type`)
  if (f.mode) conditions.push(sql`j.work_mode = ${f.mode}::work_mode`)
  // NEW: budget_type filter (fixed / hourly / daily / monthly)
  if (f.budget_type) conditions.push(sql`j.budget_type = ${f.budget_type}::budget_type`)

  const whereSql = conditions.reduce((acc, c, i) => (i === 0 ? c : sql`${acc} AND ${c}`))

  const [countRows, rows] = await Promise.all([
    sql`
      SELECT COUNT(*)::int AS count
      FROM jobs j
      LEFT JOIN categories c ON j.category_id = c.id
      WHERE ${whereSql}
    `,
    sql`
      SELECT
        j.id, j.slug, j.title, j.description_short,
        j.work_mode, j.job_type, j.budget_type, j.budget_min, j.budget_max,
        j.currency, j.city, j.created_at, j.client_id,
        p.full_name AS client_name, p.is_verified AS client_verified,
        c.name AS category_name
      FROM jobs j
      JOIN profiles p ON j.client_id = p.id
      LEFT JOIN categories c ON j.category_id = c.id
      WHERE ${whereSql}
      ORDER BY ${ORDER_BY[f.sort]}
      LIMIT ${PAGE_SIZE} OFFSET ${offset}
    `,
  ])

  const items: JobSummary[] = (rows as JobRow[]).map(mapRow)
  const total = Number(countRows[0]?.count ?? 0)

  return {
    items,
    total,
    page: f.page,
    pageSize: PAGE_SIZE,
    hasMore: offset + PAGE_SIZE < total,
  }
}

export async function getRecommendedJobs(
  categoryId: string,
  limit: number = 3
): Promise<JobSummary[]> {
  if (!categoryId) return []

  const rows = await sql`
    SELECT
      j.id, j.slug, j.title, j.description_short,
      j.work_mode, j.job_type, j.budget_type, j.budget_min, j.budget_max,
      j.currency, j.city, j.created_at, j.client_id,
      p.full_name AS client_name, p.is_verified AS client_verified,
      c.name AS category_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    LEFT JOIN categories c ON j.category_id = c.id
    WHERE j.status = 'approved' AND j.category_id = ${categoryId}
    ORDER BY j.created_at DESC
    LIMIT ${limit}
  `

  return (rows as JobRow[]).map(mapRow)
}
