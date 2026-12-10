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
  newest: sql`j.created_at DESC, j.id DESC`,
  oldest: sql`j.created_at ASC, j.id ASC`,
  budget_desc: sql`j.budget_max DESC NULLS LAST, j.created_at DESC`,
  budget_asc: sql`j.budget_min ASC NULLS LAST, j.created_at DESC`,
} as const

export async function getJobs(input: Partial<JobFilters> = {}): Promise<JobPage> {
  const f: JobFilters = { sort: 'newest', page: 1, ...input }
  const offset = (f.page - 1) * PAGE_SIZE

  const conditions: any[] = [sql`j.status = 'approved'`]
  if (f.q) conditions.push(sql`(j.title ILIKE ${'%' + f.q + '%'} OR j.description ILIKE ${'%' + f.q + '%'})`)
  if (f.category) conditions.push(sql`c.slug = ${f.category}`)
  if (f.jobType) conditions.push(sql`j.job_type = ${f.jobType}::job_type`)
  if (f.mode) conditions.push(sql`j.work_mode = ${f.mode}::work_mode`)
  if (f.city) conditions.push(sql`j.city = ${f.city}`)
  const whereSql = conditions.reduce((acc, c, i) => (i === 0 ? c : sql`${acc} AND ${c}`))

  const [countRows, rows] = await Promise.all([
    sql`
      SELECT COUNT(*)::int AS count
      FROM jobs j
      JOIN profiles p ON j.client_id = p.id
      LEFT JOIN categories c ON j.category_id = c.id
      WHERE ${whereSql}
    `,
    sql`
      SELECT
        j.id, j.slug, j.title, j.description, j.work_mode, j.job_type,
        j.budget_type, j.budget_min, j.budget_max, j.currency, j.city, j.created_at,
        j.client_id,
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

  const items: JobSummary[] = rows.map((r: any) => ({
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
    budget_min: Number(r.budget_min),
    budget_max: Number(r.budget_max),
    currency: r.currency,
    city: r.city,
    posted_at: new Date(r.created_at).toISOString(),
    skills: [],
    description_short: (r.description ?? '').slice(0, 160),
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

export async function getRecommendedJobs(categoryId: string) {
  const rows = await sql`
    SELECT
      j.id, j.slug, j.title, j.description, j.work_mode, j.job_type,
      j.budget_type, j.budget_min, j.budget_max, j.currency, j.city, j.created_at,
      j.client_id,
      p.full_name AS client_name, p.is_verified AS client_verified,
      c.name AS category_name
    FROM jobs j
    JOIN profiles p ON j.client_id = p.id
    JOIN categories c ON j.category_id = c.id
    WHERE j.status = 'approved' AND j.category_id = ${categoryId}
    ORDER BY j.created_at DESC
    LIMIT 3
  `

  return rows.map((r: any) => ({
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
    budget_min: Number(r.budget_min),
    budget_max: Number(r.budget_max),
    currency: r.currency,
    city: r.city,
    posted_at: new Date(r.created_at).toISOString(),
    skills: [],
    description_short: (r.description ?? '').slice(0, 160),
  })) as JobSummary[]
}
